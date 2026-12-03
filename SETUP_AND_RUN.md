# 🚀 Complete Setup and Run Guide

## What We've Built

✅ **Complete Backend API** with Express.js and TypeScript  
✅ **PostgreSQL Database** with Prisma ORM  
✅ **5 Main API Modules**: Users, Conversations, Reports, Professionals, Analytics  
✅ **Full CRUD Operations** for all entities  
✅ **Authentication** with JWT for professionals  
✅ **Error Handling** and input validation  
✅ **Comprehensive API Documentation**  

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **npm** (comes with Node.js)
3. **PostgreSQL Database** (Neon) - [Sign up free](https://neon.tech/)
4. **Code Editor** (VS Code recommended)

---

## 🛠️ Step-by-Step Setup

### Step 1: Check Node.js Installation

Open Command Prompt or PowerShell and run:
```bash
node --version
npm --version
```

If not installed, download from https://nodejs.org/

### Step 2: Navigate to Project Directory

```bash
cd c:\Users\hp\Desktop\MindBridgeAI
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs all packages including:
- Express, CORS, Zod
- Prisma ORM
- bcryptjs, jsonwebtoken
- TypeScript and types
- And more...

### Step 4: Configure Environment Variables

The `.env` file is already set up. You just need to:

1. **Add your Groq API key** (if using AI chat)
   - Get it from: https://console.groq.com
   - Replace `your_groq_api_key_here` in `.env`

2. **Verify Database URL**
   - Your Neon connection string is already in `.env`
   - Make sure it's correct

3. **(Optional) Update JWT_SECRET**
   - For production, change to a secure random string

### Step 5: Setup Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (creates all tables)
npm run db:push
```

Expected output:
```
✔ Generated Prisma Client
✔ Database is now in sync with Prisma schema
```

### Step 6: Verify Database

```bash
# Optional: Open Prisma Studio to view database
npm run db:studio
```

This opens http://localhost:5555 where you can see all your database tables.

---

## 🎯 Running the Application

### Option 1: Run Backend Only

```bash
npm run dev:backend
```

Output:
```
🚀 Server running on http://localhost:3001
📊 Health check: http://localhost:3001/health
🗄️  Database: Connected
```

### Option 2: Run Frontend & Backend Together

```bash
npm run dev:all
```

This runs both:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Option 3: Run in Separate Terminals

**Terminal 1 (Backend):**
```bash
npm run dev:backend
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

---

## 🧪 Testing the API

### Quick Health Check

Open browser or use curl:
```
http://localhost:3001/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "YourVoice API"
}
```

### Test with REST Client (VS Code)

1. Install **REST Client** extension in VS Code
2. Open `server/test-endpoints.http`
3. Click "Send Request" on any endpoint

### Test with Postman

Import the endpoints from `API_DOCUMENTATION.md` and test manually.

### Test with curl (Command Line)

```bash
# Health Check
curl http://localhost:3001/health

# Create User
curl -X POST http://localhost:3001/api/users -H "Content-Type: application/json" -d "{\"anonymousHash\": \"YV-TEST123\"}"

# Get Dashboard Stats
curl http://localhost:3001/api/analytics/dashboard/stats
```

---

## 📁 Project Structure

```
MindBridgeAI/
├── server/                     # Backend code
│   ├── index.ts               # Server entry point
│   ├── lib/                   # Shared libraries
│   │   └── prisma.ts         # Database client
│   ├── middleware/            # Express middleware
│   │   └── errorHandler.ts  # Error handling
│   ├── routes/               # API routes
│   │   ├── user.routes.ts
│   │   ├── conversation.routes.ts
│   │   ├── report.routes.ts
│   │   ├── professional.routes.ts
│   │   └── analytics.routes.ts
│   └── test-endpoints.http   # Test file
├── prisma/                    # Database
│   └── schema.prisma         # Database schema
├── src/                       # Frontend code (React)
├── .env                       # Environment variables
├── package.json              # Dependencies & scripts
├── tsconfig.server.json      # Backend TypeScript config
├── API_DOCUMENTATION.md      # Complete API docs
├── TESTING_GUIDE.md         # Testing instructions
└── SETUP_AND_RUN.md         # This file
```

---

## 🔑 API Endpoints Overview

### Users
- `POST /api/users` - Create user
- `GET /api/users/:hash` - Get user
- `POST /api/users/get-or-create` - Get or create user

### Conversations
- `POST /api/conversations` - Start conversation
- `GET /api/conversations/:id` - Get conversation
- `POST /api/conversations/:id/messages` - Add message
- `PATCH /api/conversations/:id/end` - End conversation

### Reports
- `POST /api/reports` - Create report
- `GET /api/reports` - Get all reports (with filters)
- `GET /api/reports/:id` - Get report by ID
- `GET /api/reports/code/:reportId` - Get by code (RPT-XXXXX)
- `PATCH /api/reports/:id` - Update report
- `POST /api/reports/:id/referrals` - Create referral

### Professionals
- `POST /api/professionals/register` - Register
- `POST /api/professionals/login` - Login
- `GET /api/professionals` - Get all professionals
- `PATCH /api/professionals/:id` - Update profile

### Analytics
- `POST /api/analytics/sessions` - Log session
- `GET /api/analytics/dashboard/stats` - Get statistics
- `GET /api/analytics/emotions/trends` - Emotion trends
- `GET /api/analytics/crisis/timeline` - Crisis timeline

---

## 📊 Database Tables

The database includes:

1. **users** - Anonymous user accounts
2. **conversations** - Chat sessions
3. **messages** - Chat messages
4. **reports** - Crisis/case reports
5. **referrals** - NGO referrals
6. **professionals** - Staff accounts
7. **session_logs** - Analytics data

---

## 🐛 Troubleshooting

### "Cannot connect to database"
- Check DATABASE_URL in `.env`
- Verify Neon database is active
- Run `npm run db:push`

### "Port 3001 already in use"
- Kill the process or change PORT in `.env`
```bash
npx kill-port 3001
```

### "Module not found"
```bash
npm install
npm run db:generate
```

### "Prisma Client not generated"
```bash
npm run db:generate
```

### CORS errors
- Ensure backend is running
- Check FRONTEND_URL in `.env`

---

## ✅ Testing Checklist

After setup, test these:

- [ ] Backend starts without errors
- [ ] Health endpoint responds
- [ ] Can create anonymous user
- [ ] Can start conversation
- [ ] Can add messages
- [ ] Can create report
- [ ] Can register professional
- [ ] Can login professional
- [ ] Can get dashboard stats
- [ ] Database visible in Prisma Studio

---

## 📚 Documentation Files

- **API_DOCUMENTATION.md** - Complete API reference
- **TESTING_GUIDE.md** - Detailed testing instructions
- **SETUP_AND_RUN.md** - This file
- **server/test-endpoints.http** - Ready-to-use test requests

---

## 🚀 Quick Start Commands

```bash
# Install everything
npm install

# Setup database
npm run db:generate && npm run db:push

# Run backend only
npm run dev:backend

# Run frontend + backend
npm run dev:all

# View database
npm run db:studio

# Build for production
npm run build:backend
```

---

## 🎉 You're Ready!

Your backend API is now fully set up and ready to use. 

**Next steps:**
1. Run the backend: `npm run dev:backend`
2. Test the health endpoint: http://localhost:3001/health
3. Try the test endpoints in `server/test-endpoints.http`
4. Read `API_DOCUMENTATION.md` for complete API reference
5. Integrate with your frontend

**Need help?** Check:
- API_DOCUMENTATION.md for endpoint details
- TESTING_GUIDE.md for testing instructions
- Server console for error messages
- Prisma Studio for database inspection

---

## 🎯 Production Deployment Tips

When deploying to production:

1. Set environment variables securely
2. Use strong JWT_SECRET
3. Enable HTTPS/SSL
4. Configure proper CORS origins
5. Set NODE_ENV=production
6. Use connection pooling for database
7. Add rate limiting
8. Enable logging and monitoring
9. Regular database backups
10. Security audits

---

Happy coding! 🎊
