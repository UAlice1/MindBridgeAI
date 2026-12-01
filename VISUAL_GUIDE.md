# 🎨 YourVoice Backend - Visual Guide

## 🗺️ Quick Navigation Map

```
📂 MindBridgeAI Project
│
├─ 🚀 GETTING STARTED
│  │
│  ├─ Windows Users? → Double-click start.bat
│  ├─ Need quick start? → Read QUICK_START_README.md
│  └─ Want full guide? → Read START_HERE_BACKEND.md
│
├─ 📚 DOCUMENTATION
│  │
│  ├─ Setup help? → SETUP_AND_RUN.md
│  ├─ API details? → API_DOCUMENTATION.md
│  ├─ Testing guide? → TESTING_GUIDE.md
│  ├─ Architecture? → ARCHITECTURE.md
│  ├─ Overview? → BACKEND_COMPLETE.md
│  └─ Summary? → IMPLEMENTATION_SUMMARY.md
│
├─ 💻 BACKEND CODE
│  │
│  ├─ server/index.ts → Main server
│  ├─ server/routes/ → API endpoints
│  ├─ server/lib/ → Database client
│  └─ server/middleware/ → Error handling
│
├─ 🧪 TESTING
│  │
│  ├─ server/test-endpoints.http → API tests
│  ├─ server/seed.ts → Test data
│  └─ npm run db:studio → Database viewer
│
└─ ⚙️ CONFIGURATION
   │
   ├─ .env → Environment variables
   ├─ package.json → Dependencies
   ├─ prisma/schema.prisma → Database schema
   └─ tsconfig.server.json → TypeScript config
```

---

## 🔄 Development Workflow

```
┌─────────────────────────────────────────────────────────┐
│                   DEVELOPMENT CYCLE                      │
└─────────────────────────────────────────────────────────┘

1. START
   │
   ├─> npm install
   │   └─> Installs all packages
   │
   ├─> npm run db:generate
   │   └─> Creates Prisma client
   │
   ├─> npm run db:push
   │   └─> Syncs database schema
   │
   └─> npm run db:seed (optional)
       └─> Adds test data

2. DEVELOP
   │
   ├─> npm run dev:backend
   │   └─> Starts server on port 3001
   │
   ├─> Edit code in server/
   │   └─> Auto-reloads with tsx watch
   │
   └─> Test with server/test-endpoints.http
       └─> Click "Send Request" in VS Code

3. TEST
   │
   ├─> Test health endpoint
   │   └─> http://localhost:3001/health
   │
   ├─> Try API endpoints
   │   └─> Use REST Client or curl
   │
   └─> View database
       └─> npm run db:studio

4. INTEGRATE
   │
   ├─> Update frontend API calls
   │   └─> Point to http://localhost:3001/api
   │
   ├─> Test CORS
   │   └─> Verify FRONTEND_URL in .env
   │
   └─> Test full flow
       └─> Frontend ↔ Backend ↔ Database

5. DEPLOY
   │
   ├─> npm run build:backend
   │   └─> Compiles TypeScript
   │
   ├─> Set production env vars
   │   └─> DATABASE_URL, JWT_SECRET, etc.
   │
   └─> npm run start:backend
       └─> Runs production server
```

---

## 📊 Data Flow Visualization

### Creating a Report

```
USER ACTION                 FRONTEND                BACKEND                 DATABASE
    │                          │                      │                        │
    │ 1. Fill form            │                      │                        │
    │ ─────────────────────>  │                      │                        │
    │                          │                      │                        │
    │                          │ 2. POST /api/reports │                        │
    │                          │ ──────────────────> │                        │
    │                          │                      │                        │
    │                          │                      │ 3. Validate input      │
    │                          │                      │    (Zod)              │
    │                          │                      │                        │
    │                          │                      │ 4. Generate RPT-ID    │
    │                          │                      │                        │
    │                          │                      │ 5. INSERT report       │
    │                          │                      │ ────────────────────> │
    │                          │                      │                        │
    │                          │                      │ 6. Return record       │
    │                          │                      │ <──────────────────── │
    │                          │                      │                        │
    │                          │ 7. Response (201)    │                        │
    │                          │ <──────────────────  │                        │
    │                          │                      │                        │
    │ 8. Show success          │                      │                        │
    │ <─────────────────────  │                      │                        │
    │                          │                      │                        │
    ▼                          ▼                      ▼                        ▼
```

### Professional Login

```
USER ACTION                 FRONTEND                BACKEND                 DATABASE
    │                          │                      │                        │
    │ 1. Enter credentials    │                      │                        │
    │ ─────────────────────>  │                      │                        │
    │                          │                      │                        │
    │                          │ 2. POST /api/        │                        │
    │                          │    professionals/    │                        │
    │                          │    login             │                        │
    │                          │ ──────────────────> │                        │
    │                          │                      │                        │
    │                          │                      │ 3. Validate email      │
    │                          │                      │    (Zod)              │
    │                          │                      │                        │
    │                          │                      │ 4. Find professional   │
    │                          │                      │ ────────────────────> │
    │                          │                      │ <──────────────────── │
    │                          │                      │                        │
    │                          │                      │ 5. Verify password     │
    │                          │                      │    (bcrypt.compare)   │
    │                          │                      │                        │
    │                          │                      │ 6. Generate JWT        │
    │                          │                      │    (7-day expiry)     │
    │                          │                      │                        │
    │                          │ 7. Response (200)    │                        │
    │                          │    { token, user }   │                        │
    │                          │ <──────────────────  │                        │
    │                          │                      │                        │
    │ 8. Store token           │                      │                        │
    │ 9. Navigate to dashboard │                      │                        │
    │ <─────────────────────  │                      │                        │
    │                          │                      │                        │
    ▼                          ▼                      ▼                        ▼
```

---

## 🗂️ Database Schema Visual

```
┌──────────────────────────────────────────────────────────────────┐
│                     DATABASE STRUCTURE                            │
└──────────────────────────────────────────────────────────────────┘

USERS                           CONVERSATIONS
┌─────────────────┐            ┌─────────────────┐
│ • id            │───────┐    │ • id            │
│ • anonymousHash │       │    │ • userId        │◄───┐
│ • createdAt     │       │    │ • mode          │    │
│ • lastActive    │       │    │ • language      │    │
└─────────────────┘       │    │ • startedAt     │    │
                          │    │ • endedAt       │    │
                          │    │ • summary       │    │
PROFESSIONALS             │    └────────┬────────┘    │
┌─────────────────┐       │             │             │
│ • id            │       │    MESSAGES │             │
│ • email         │       │    ┌────────┴────────┐   │
│ • passwordHash  │       │    │ • id            │   │
│ • name          │       │    │ • conversationId│   │
│ • role          │       │    │ • role          │   │
│ • organization  │       │    │ • content       │   │
│ • isActive      │       │    │ • emotion       │   │
└────────┬────────┘       │    │ • timestamp     │   │
         │                │    └─────────────────┘   │
         │                │                           │
         │                │    REPORTS                │
         │                │    ┌─────────────────┐   │
         │                └───►│ • id            │   │
         │                     │ • reportId      │   │
         │                     │ • userId        │───┘
         │                     │ • caseType      │
         │                     │ • riskLevel     │
         │                     │ • description   │
         │                     │ • status        │
         └────────────────────►│ • assignedTo    │
                               │ • contactInfo   │
                               └────────┬────────┘
                                        │
                               REFERRALS│
                               ┌────────┴────────┐
                               │ • id            │
                               │ • reportId      │
                               │ • ngoId         │
                               │ • ngoName       │
                               │ • status        │
                               │ • notes         │
                               └─────────────────┘

SESSION_LOGS
┌─────────────────┐
│ • id            │
│ • userId        │
│ • sessionType   │
│ • crisisDetected│
│ • emotionTags   │
│ • duration      │
└─────────────────┘
```

---

## 🎯 API Endpoint Map

```
http://localhost:3001
│
├─ /health
│  └─ GET → Server status
│
└─ /api/
   │
   ├─ /users
   │  ├─ POST /users
   │  ├─ GET /users/:hash
   │  ├─ POST /users/get-or-create
   │  └─ PATCH /users/:id/active
   │
   ├─ /conversations
   │  ├─ POST /conversations
   │  ├─ GET /conversations/:id
   │  ├─ GET /conversations/user/:userId
   │  ├─ POST /conversations/:id/messages
   │  ├─ GET /conversations/:id/messages
   │  ├─ PATCH /conversations/:id/end
   │  └─ DELETE /conversations/:id
   │
   ├─ /reports
   │  ├─ POST /reports
   │  ├─ GET /reports
   │  ├─ GET /reports/:id
   │  ├─ GET /reports/code/:reportId
   │  ├─ PATCH /reports/:id
   │  ├─ POST /reports/:id/referrals
   │  ├─ PATCH /reports/referrals/:id
   │  ├─ GET /reports/stats/overview
   │  └─ DELETE /reports/:id
   │
   ├─ /professionals
   │  ├─ POST /professionals/register
   │  ├─ POST /professionals/login
   │  ├─ GET /professionals
   │  ├─ GET /professionals/:id
   │  ├─ PATCH /professionals/:id
   │  ├─ POST /professionals/:id/change-password
   │  └─ DELETE /professionals/:id
   │
   └─ /analytics
      ├─ POST /analytics/sessions
      ├─ PATCH /analytics/sessions/:id/end
      ├─ GET /analytics/sessions
      ├─ GET /analytics/dashboard/stats
      ├─ GET /analytics/emotions/trends
      ├─ GET /analytics/languages/usage
      └─ GET /analytics/crisis/timeline
```

---

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────────────────┐
│              AUTHENTICATION PROCESS                      │
└─────────────────────────────────────────────────────────┘

REGISTRATION                      LOGIN
     │                              │
     │ POST /register              │ POST /login
     ▼                              ▼
┌─────────┐                    ┌─────────┐
│ Validate│                    │ Validate│
│  Input  │                    │  Input  │
└────┬────┘                    └────┬────┘
     │                              │
     ▼                              ▼
┌─────────┐                    ┌─────────┐
│  Hash   │                    │  Find   │
│Password │                    │  User   │
└────┬────┘                    └────┬────┘
     │                              │
     ▼                              ▼
┌─────────┐                    ┌─────────┐
│ Create  │                    │ Verify  │
│  User   │                    │Password │
└────┬────┘                    └────┬────┘
     │                              │
     └──────────┬───────────────────┘
                │
                ▼
         ┌─────────────┐
         │ Generate JWT│
         │  (7 days)   │
         └──────┬──────┘
                │
                ▼
         ┌─────────────┐
         │   Return    │
         │ Token + User│
         └─────────────┘

AUTHENTICATED REQUESTS
     │
     ▼
┌──────────────────┐
│ Include token in │
│  Authorization   │
│    header        │
└────────┬─────────┘
         │
         ▼
┌─────────────────┐
│ Verify JWT      │
│ (future feature)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Process Request │
└─────────────────┘
```

---

## 📱 Testing Visual Guide

```
┌─────────────────────────────────────────────────────────┐
│                   TESTING METHODS                        │
└─────────────────────────────────────────────────────────┘

METHOD 1: REST Client (VS Code)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Install REST Client extension
2. Open: server/test-endpoints.http
3. Click "Send Request"
4. View response below

METHOD 2: curl (Command Line)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
curl http://localhost:3001/health
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"anonymousHash":"YV-TEST"}'

METHOD 3: Postman/Thunder Client
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Import API_DOCUMENTATION.md
2. Configure base URL
3. Send requests
4. View responses

METHOD 4: Browser
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Navigate to:
- http://localhost:3001/health
- http://localhost:3001/api/reports
(GET requests only)

METHOD 5: Prisma Studio
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
npm run db:studio
→ Opens http://localhost:5555
→ Visual database browser
→ Edit data directly
```

---

## 🚦 Status Indicators

```
┌─────────────────────────────────────────────────────────┐
│                 SYSTEM STATUS GUIDE                      │
└─────────────────────────────────────────────────────────┘

✅ GREEN - Working perfectly
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Server returns 200 OK
• Database connected
• All endpoints responding
• No errors in console

⚠️  YELLOW - Needs attention
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Slow response times
• Warning messages
• Non-critical errors
• Missing optional data

❌ RED - Not working
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Server won't start
• Database connection failed
• 500 errors
• Cannot access endpoints

🔄 BLUE - In progress
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Installing dependencies
• Building project
• Running migrations
• Seeding database
```

---

## 🎓 Learning Path Visual

```
┌─────────────────────────────────────────────────────────┐
│              RECOMMENDED LEARNING ORDER                  │
└─────────────────────────────────────────────────────────┘

BEGINNER PATH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Day 1: Setup & Basics
├─ 1. Read QUICK_START_README.md (5 min)
├─ 2. Run start.bat
├─ 3. Test /health endpoint
└─ 4. Try 3-5 simple API calls

Day 2: Understanding
├─ 5. Read BACKEND_COMPLETE.md (20 min)
├─ 6. Explore server/test-endpoints.http
├─ 7. Run npm run db:studio
└─ 8. View database tables

Day 3: Integration
├─ 9. Read API_DOCUMENTATION.md
├─ 10. Update frontend API calls
├─ 11. Test CORS settings
└─ 12. Test full user flow

DEVELOPER PATH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Phase 1: Architecture (1 hour)
├─ 1. Read ARCHITECTURE.md
├─ 2. Review database schema
├─ 3. Study API module structure
└─ 4. Understand data flow

Phase 2: Implementation (2 hours)
├─ 5. Read all route files
├─ 6. Study error handling
├─ 7. Review validation schemas
└─ 8. Understand auth flow

Phase 3: Testing (1 hour)
├─ 9. Read TESTING_GUIDE.md
├─ 10. Run all test endpoints
├─ 11. Test error cases
└─ 12. Verify edge cases

Phase 4: Deployment (varies)
├─ 13. Build production version
├─ 14. Configure environment
├─ 15. Deploy to platform
└─ 16. Test production setup
```

---

## 🎨 Color-Coded File Guide

```
📂 Project Files
│
├─ 🟢 GREEN - Start here first
│  ├─ START_HERE_BACKEND.md
│  ├─ QUICK_START_README.md
│  └─ start.bat
│
├─ 🔵 BLUE - Core documentation
│  ├─ BACKEND_COMPLETE.md
│  ├─ SETUP_AND_RUN.md
│  └─ API_DOCUMENTATION.md
│
├─ 🟡 YELLOW - Reference material
│  ├─ TESTING_GUIDE.md
│  ├─ README_BACKEND.md
│  ├─ ARCHITECTURE.md
│  └─ IMPLEMENTATION_SUMMARY.md
│
├─ 🟣 PURPLE - Code files
│  ├─ server/index.ts
│  ├─ server/routes/*.ts
│  └─ server/middleware/*.ts
│
└─ 🟠 ORANGE - Configuration
   ├─ .env
   ├─ package.json
   ├─ prisma/schema.prisma
   └─ tsconfig.server.json
```

---

**Visual guide complete! Use this for quick reference.** 🎨
