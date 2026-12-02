# 🚀 Deploy to Fly.io - Complete Guide

## Why Fly.io?

✅ **Easy** - Simple CLI deployment  
✅ **Fast** - Deploy in minutes  
✅ **Generous free tier** - 3 small VMs free  
✅ **Host everything** - Frontend + Backend together  
✅ **Global** - Deploy near your users (even Africa!)  
✅ **Automatic HTTPS** - SSL certificate included  

---

## 📋 Prerequisites

1. **Fly.io account** (free) - https://fly.io
2. **Credit card** (for verification, free tier won't charge)
3. **Flyctl CLI** installed

---

## Step 1: Install Fly.io CLI (5 min)

### On Windows (PowerShell):

```powershell
# Run PowerShell as Administrator
iwr https://fly.io/install.ps1 -useb | iex
```

### Verify installation:

```bash
fly version
```

Should show something like: `flyctl v0.x.x`

---

## Step 2: Sign Up & Login (3 min)

```bash
# Sign up (opens browser)
fly auth signup

# Or login if you already have account
fly auth login
```

**Follow browser prompts:**
- Enter email
- Verify email
- Add credit card (won't be charged on free tier)

---

## Step 3: Prepare Your App (10 min)

### A. Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig*.json ./

# Install ALL dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Build frontend and backend
RUN npm run build
RUN npm run build:backend

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy built files from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server
COPY --from=builder /app/prisma ./prisma

# Generate Prisma client
RUN npx prisma generate

# Expose port
EXPOSE 8080

# Start both frontend (static) and backend (API)
CMD ["npm", "run", "start:backend"]
```

### B. Create .dockerignore

Create `.dockerignore` in project root:

```
node_modules
.git
.env
.env.local
dist
*.log
.DS_Store
.vscode
```

### C. Update package.json scripts

Add/update these scripts in `package.json`:

```json
{
  "scripts": {
    "build": "tsc -b && vite build",
    "build:backend": "tsc -p tsconfig.server.json",
    "start:backend": "node dist/server/index.js",
    "preview": "vite preview"
  }
}
```

### D. Update server to serve static files

Update `server/index.ts`:

```typescript
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 8080;

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

app.use(express.json());

// API routes
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'YourVoice API'
  });
});

// Import your API routes here
// app.use('/api', yourApiRoutes);

// Serve static files from frontend build
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Serve index.html for all other routes (SPA support)
app.get('*', (req, res) => {
  // Don't serve index.html for API routes
  if (req.path.startsWith('/api') || req.path.startsWith('/health')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
```

---

## Step 4: Initialize Fly.io App (5 min)

```bash
# In your project directory
fly launch
```

**Interactive prompts:**

```
? Choose an app name (leave blank to generate one): mindbridgeai
? Choose a region for deployment: Johannesburg, South Africa (jnb)
? Would you like to set up a Postgresql database now? No
? Would you like to set up an Upstash Redis database now? No
? Would you like to deploy now? No
```

This creates `fly.toml` file.

---

## Step 5: Configure fly.toml

Edit the generated `fly.toml`:

```toml
app = "mindbridgeai"
primary_region = "jnb"  # Johannesburg - closest to Rwanda

[build]

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0
  processes = ["app"]

[[vm]]
  memory = '1gb'
  cpu_kind = 'shared'
  cpus = 1

[env]
  NODE_ENV = "production"
  PORT = "8080"
```

---

## Step 6: Set Environment Variables (5 min)

```bash
# Database
fly secrets set DATABASE_URL="postgresql://neondb_owner:npg_tQw6fqY3HGTa@ep-dark-mountain-bd3qiaxv-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

# JWT Secret
fly secrets set JWT_SECRET="your-super-secret-jwt-key-12345"

# AI API Keys
fly secrets set VITE_GROQ_API_KEY="your_groq_api_key_here"

fly secrets set VITE_HUGGINGFACE_API_KEY="your_huggingface_token_here"
```

**Verify secrets:**
```bash
fly secrets list
```

---

## Step 7: Deploy! (10 min)

```bash
fly deploy
```

**What happens:**
1. Builds Docker image
2. Pushes to Fly.io registry
3. Creates VM and deploys
4. Configures HTTPS
5. Starts your app

**Wait 5-10 minutes for first deployment.**

---

## Step 8: Check Deployment (2 min)

### View your app:
```bash
fly open
```

Opens your app in browser: `https://mindbridgeai.fly.dev`

### Check status:
```bash
fly status
```

### View logs:
```bash
fly logs
```

### Check health:
Visit: `https://mindbridgeai.fly.dev/health`

Should show:
```json
{
  "status": "ok",
  "timestamp": "...",
  "service": "YourVoice API"
}
```

---

## 🎉 Your App is Live!

**Access your app:**
- Main app: `https://mindbridgeai.fly.dev`
- Health check: `https://mindbridgeai.fly.dev/health`
- Staff login: `https://mindbridgeai.fly.dev/staff/login`

---

## 🔧 Useful Commands

### View running machines:
```bash
fly machines list
```

### SSH into your app:
```bash
fly ssh console
```

### View app info:
```bash
fly info
```

### Scale machines:
```bash
# Add more VMs
fly scale count 2

# Change VM size
fly scale vm shared-cpu-1x --memory 2048
```

### View metrics:
```bash
fly dashboard
```

Opens web dashboard in browser.

---

## 🔄 Update Your App

**It's super easy!**

```bash
# Make changes to your code
# Then:
git add .
git commit -m "Updated AI"

# Deploy
fly deploy
```

That's it! No git push needed, deploy directly.

---

## 💰 Fly.io Free Tier

**What you get FREE:**
- ✅ 3 shared-cpu-1x VMs (256MB RAM each)
- ✅ 160GB outbound data transfer/month
- ✅ Automatic HTTPS
- ✅ Global anycast network
- ✅ DDoS protection

**Your app uses: 1 VM** ✅ (well within free tier!)

**Pricing beyond free tier:**
- Additional VM: ~$5/month
- Additional 1GB storage: $0.15/month
- Additional transfer: $0.02/GB

**Estimated cost for your app: $0/month** (stays in free tier)

---

## 📊 Monitoring

### Check app health:
```bash
fly status
```

### Live logs:
```bash
fly logs
```

### Specific logs:
```bash
# Last 100 lines
fly logs --lines 100

# Follow logs (live)
fly logs -f
```

### Check metrics:
```bash
fly dashboard
```

---

## 🌍 Deploy to Multiple Regions

Deploy closer to your users!

```bash
# Add region
fly regions add jnb  # Johannesburg
fly regions add ams  # Amsterdam
fly regions add sin  # Singapore

# List regions
fly regions list

# Remove region
fly regions remove sin
```

---

## 🐛 Troubleshooting

### App not starting?

**Check logs:**
```bash
fly logs
```

**Common issues:**
- Port mismatch (must listen on 0.0.0.0:8080)
- Missing environment variables
- Build failed

**Fix port binding:**
```typescript
// server/index.ts
const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server on port ${PORT}`);
});
```

---

### Build failing?

**Check Docker build locally:**
```bash
docker build -t mindbridgeai .
docker run -p 8080:8080 mindbridgeai
```

**Common issues:**
- Missing dependencies in package.json
- Build script errors
- TypeScript errors

---

### Database connection failing?

**Check:**
1. Is DATABASE_URL secret set?
   ```bash
   fly secrets list
   ```

2. Can app reach Neon?
   ```bash
   fly ssh console
   # Inside VM:
   curl https://ep-dark-mountain-bd3qiaxv-pooler.c-8.us-east-2.aws.neon.tech
   ```

3. Run migrations:
   ```bash
   fly ssh console
   npx prisma db push
   ```

---

### AI not working?

**Check if API keys are set:**
```bash
fly secrets list
```

**Should see:**
- VITE_GROQ_API_KEY
- VITE_HUGGINGFACE_API_KEY

**If missing, add them:**
```bash
fly secrets set VITE_GROQ_API_KEY="your-key"
fly secrets set VITE_HUGGINGFACE_API_KEY="your-key"
```

---

## 🔐 Security

### Environment variables:
✅ Stored as encrypted secrets  
✅ Not visible in logs  
✅ Not in source code  

### HTTPS:
✅ Automatic SSL certificate  
✅ Force HTTPS enabled  
✅ HTTP redirects to HTTPS  

### Network:
✅ DDoS protection  
✅ Private networking available  
✅ Firewall rules supported  

---

## 🌐 Custom Domain

**Add your own domain:**

```bash
# Add domain
fly certs add yourvoice.rw

# Check DNS instructions
fly certs show yourvoice.rw
```

**Update DNS:**
Add these records at your domain registrar:
```
Type: A
Name: @ (or yourvoice.rw)
Value: [IP from fly certs show]

Type: AAAA  
Name: @ (or yourvoice.rw)
Value: [IPv6 from fly certs show]
```

**Wait 5-60 minutes for DNS propagation.**

**Verify:**
```bash
fly certs check yourvoice.rw
```

---

## 📱 Progressive Web App

Your app automatically works as PWA on Fly.io!

**Users can:**
- Install to home screen
- Use offline
- Get push notifications (if implemented)

---

## 🔄 CI/CD with GitHub Actions

**Automate deployments!**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Fly.io

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: superfly/flyctl-actions/setup-flyctl@master
      
      - name: Deploy to Fly.io
        run: flyctl deploy --remote-only
        env:
          FLY_API_TOKEN: ${{ secrets.FLY_API_TOKEN }}
```

**Get API token:**
```bash
fly tokens create deploy
```

**Add to GitHub:**
1. GitHub repo → Settings → Secrets → New secret
2. Name: `FLY_API_TOKEN`
3. Value: [paste token]

**Now:** Every push to main auto-deploys! 🚀

---

## ✅ Deployment Checklist

**Before deploy:**
- [x] Dockerfile created
- [x] .dockerignore created
- [x] package.json scripts updated
- [x] Server serves static files
- [x] Server listens on 0.0.0.0:PORT
- [x] Fly.io CLI installed
- [x] Fly.io account created

**Deploy:**
- [x] `fly launch` (initialize)
- [x] Configure fly.toml
- [x] Set secrets (DATABASE_URL, JWT_SECRET, API keys)
- [x] `fly deploy` (deploy!)

**After deploy:**
- [x] Test health endpoint
- [x] Test frontend loads
- [x] Test AI chat works
- [x] Check logs for errors
- [x] Test on mobile

---

## 🆘 Need Help?

**Fly.io docs:**
- https://fly.io/docs

**Community:**
- https://community.fly.io

**Status:**
- https://status.fly.io

**Common commands:**
```bash
fly help                 # Show all commands
fly status              # App status
fly logs                # View logs
fly ssh console         # SSH into app
fly dashboard           # Open dashboard
fly scale count 1       # Scale to 1 VM
fly apps list           # List your apps
fly apps destroy        # Delete app
```

---

## 🎉 You're Done!

**Your app is deployed to Fly.io!**

**What you have:**
- ✅ Full-stack app (frontend + backend + database)
- ✅ Deployed to Johannesburg (close to Rwanda)
- ✅ Automatic HTTPS
- ✅ Free tier (3 VMs)
- ✅ Global CDN
- ✅ Easy updates (`fly deploy`)

**URLs:**
- App: `https://mindbridgeai.fly.dev`
- Health: `https://mindbridgeai.fly.dev/health`
- Dashboard: `https://fly.io/dashboard`

**Next steps:**
1. Test thoroughly
2. Add custom domain (optional)
3. Set up GitHub auto-deploy (optional)
4. Monitor with `fly logs`

---

**Ready to deploy?** Let me know if you need help with any step!
