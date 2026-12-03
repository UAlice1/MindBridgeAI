# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig*.json ./

# Copy prisma schema BEFORE npm ci (needed for postinstall)
COPY prisma ./prisma

# Install ALL dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build frontend. NEVER pass API keys as build args: VITE_* vars are
# embedded in the public JS bundle. AI keys are runtime secrets
# (fly secrets set GROQ_API_KEY=...) read by the server only.
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Copy prisma schema BEFORE npm ci (needed for postinstall)
COPY --from=builder /app/prisma ./prisma

# Install ALL dependencies (we need dev dependencies for tsx to run TypeScript)
RUN npm ci

# Copy built frontend
COPY --from=builder /app/dist ./dist

# Copy server source files (will run with tsx)
COPY --from=builder /app/server ./server

# Expose port
EXPOSE 8080

# Set environment to production
ENV NODE_ENV=production
ENV PORT=8080

# Start backend using tsx (TypeScript execution)
CMD ["npx", "tsx", "server/index.ts"]
