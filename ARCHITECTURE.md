# 🏛️ YourVoice Platform Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────┐         ┌──────────────────┐             │
│  │   React App      │         │   YourVoice      │             │
│  │   (MindBridge)   │         │   Sub-App        │             │
│  │                  │         │                  │             │
│  │  - Chat UI       │         │  - Public Pages  │             │
│  │  - Report Forms  │         │  - AI Chat       │             │
│  │  - Dashboard     │         │  - Staff Portal  │             │
│  └────────┬─────────┘         └────────┬─────────┘             │
│           │                            │                        │
│           └────────────┬───────────────┘                        │
│                        │                                        │
│                   HTTP/REST                                     │
│                        │                                        │
└────────────────────────┼────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER (Backend)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Express.js Server                            │  │
│  │              (TypeScript)                                 │  │
│  │              Port: 3001                                   │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                        │
│  ┌──────────────────────┴───────────────────────────────────┐  │
│  │                   Middleware                              │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │   CORS     │  │   Body     │  │   Error    │         │  │
│  │  │  Handler   │  │  Parser    │  │  Handler   │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                        │
│  ┌──────────────────────┴───────────────────────────────────┐  │
│  │                   API Routes                              │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │  /api/users              - User Management          │ │  │
│  │  │  /api/conversations      - Chat System              │ │  │
│  │  │  /api/reports            - Crisis Reports           │ │  │
│  │  │  /api/professionals      - Authentication           │ │  │
│  │  │  /api/analytics          - Statistics & Insights    │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                        │
│  ┌──────────────────────┴───────────────────────────────────┐  │
│  │                   Business Logic                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │  Zod       │  │  bcryptjs  │  │    JWT     │         │  │
│  │  │Validation  │  │  Password  │  │   Tokens   │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                         │                                        │
└─────────────────────────┼────────────────────────────────────────┘
                          │
                     Prisma ORM
                          │
                          ↓
┌─────────────────────────────────────────────────────────────────┐
│                     DATABASE LAYER                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           PostgreSQL (Neon Cloud)                         │  │
│  │                                                            │  │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐            │  │
│  │  │   users   │  │   conv.   │  │  reports  │            │  │
│  │  └───────────┘  └───────────┘  └───────────┘            │  │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐            │  │
│  │  │ messages  │  │  referr.  │  │   prof.   │            │  │
│  │  └───────────┘  └───────────┘  └───────────┘            │  │
│  │  ┌───────────┐                                            │  │
│  │  │ sessions  │                                            │  │
│  │  └───────────┘                                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Examples

### 1. User Submits Crisis Report

```
┌──────────┐    1. Submit      ┌──────────┐
│  React   │─────Report───────>│ Express  │
│  Client  │                   │   API    │
└──────────┘                   └────┬─────┘
                                    │
                            2. Validate (Zod)
                                    │
     ┌──────────────────────────────┘
     │
     ↓
┌────────────┐           3. Create Report
│  Prisma    │───────────────────────────>
│    ORM     │                             
└────┬───────┘           4. Generate ID
     │                      (RPT-XXXXX)
     ↓
┌────────────┐           5. Insert Data
│PostgreSQL  │<──────────────────────────
│  Database  │
└────┬───────┘
     │
     │                   6. Return Result
     ↓
┌──────────┐    7. Show        ┌──────────┐
│  React   │<────Success──────│ Express  │
│  Client  │                   │   API    │
└──────────┘                   └──────────┘
```

### 2. Professional Login

```
┌──────────┐    1. Login       ┌──────────┐
│Dashboard │────Credentials───>│   Auth   │
│   UI     │                   │   API    │
└──────────┘                   └────┬─────┘
                                    │
                            2. Find User
                                    │
     ┌──────────────────────────────┘
     │
     ↓
┌────────────┐           3. Verify Password
│  bcryptjs  │              (hash compare)
└────┬───────┘
     │
     │ ✓ Valid
     ↓
┌────────────┐           4. Generate JWT
│    JWT     │              (7-day expiry)
└────┬───────┘
     │
     │                   5. Return Token
     ↓
┌──────────┐    6. Store       ┌──────────┐
│Dashboard │<────Token────────│   Auth   │
│   UI     │                   │   API    │
└──────────┘                   └──────────┘
```

### 3. Fetching Dashboard Statistics

```
┌──────────┐    1. Request     ┌──────────┐
│Dashboard │────Stats──────────>│Analytics │
│   UI     │                   │   API    │
└──────────┘                   └────┬─────┘
                                    │
                            2. Query Database
                                    │
     ┌──────────────────────────────┘
     │
     ↓
┌────────────┐           3. Aggregate Data
│  Prisma    │           - Count reports
│   ORM      │           - Group by status
└────┬───────┘           - Calculate rates
     │
     ↓
┌────────────┐           4. Fetch Results
│PostgreSQL  │
└────┬───────┘
     │
     │                   5. Format Response
     ↓
┌──────────┐    6. Display     ┌──────────┐
│Dashboard │<────Stats────────│Analytics │
│   UI     │                   │   API    │
└──────────┘                   └──────────┘
```

---

## Technology Stack Details

### Frontend
```
┌─────────────────────────────────┐
│ React 19.2.5                    │
│ TypeScript 6.0.2                │
│ Vite 8.0.10                     │
│ Chakra UI 3.35.0                │
│ React Router 7.18.7             │
│ Framer Motion 12.38.0           │
└─────────────────────────────────┘
```

### Backend
```
┌─────────────────────────────────┐
│ Node.js 18+                     │
│ Express.js 4.19.2               │
│ TypeScript 6.0.2                │
│ Prisma ORM 6.8.0                │
│ Zod 3.23.8                      │
│ bcryptjs 2.4.3                  │
│ jsonwebtoken 9.0.2              │
│ CORS 2.8.5                      │
└─────────────────────────────────┘
```

### Database
```
┌─────────────────────────────────┐
│ PostgreSQL (Neon)               │
│ Connection Pooling              │
│ SSL/TLS Encryption              │
│ Cloud Hosted                    │
└─────────────────────────────────┘
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Layer 1: Transport Security                            │
│  ┌────────────────────────────────────────┐            │
│  │  • HTTPS/TLS Encryption                │            │
│  │  • Secure WebSocket (WSS)              │            │
│  └────────────────────────────────────────┘            │
│                                                          │
│  Layer 2: API Security                                  │
│  ┌────────────────────────────────────────┐            │
│  │  • CORS Whitelist                      │            │
│  │  • JWT Authentication                  │            │
│  │  • Request Validation (Zod)            │            │
│  │  • Rate Limiting                       │            │
│  └────────────────────────────────────────┘            │
│                                                          │
│  Layer 3: Data Security                                 │
│  ┌────────────────────────────────────────┐            │
│  │  • Password Hashing (bcrypt)           │            │
│  │  • SQL Injection Protection (Prisma)   │            │
│  │  • XSS Prevention                      │            │
│  │  • CSRF Protection                     │            │
│  └────────────────────────────────────────┘            │
│                                                          │
│  Layer 4: Database Security                             │
│  ┌────────────────────────────────────────┐            │
│  │  • Encrypted Connections               │            │
│  │  • Access Control                      │            │
│  │  • Parameterized Queries               │            │
│  │  • Regular Backups                     │            │
│  └────────────────────────────────────────┘            │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## Database Schema Overview

```
users                           conversations
┌─────────────────┐           ┌─────────────────┐
│ id              │───┐       │ id              │
│ anonymousHash   │   │   ┌──│ userId          │
│ createdAt       │   │   │   │ mode            │
│ lastActive      │   │   │   │ language        │
└─────────────────┘   │   │   │ startedAt       │
                      │   │   │ endedAt         │
reports               │   │   │ summary         │
┌─────────────────┐   │   │   └────────┬────────┘
│ id              │   │   │            │
│ reportId        │   │   │   messages │
│ userId          │───┘   │   ┌────────┴────────┐
│ caseType        │       │   │ id              │
│ riskLevel       │       │   │ conversationId  │
│ description     │       │   │ role            │
│ status          │       │   │ content         │
│ assignedTo      │       │   │ emotion         │
│ contactInfo     │       │   │ timestamp       │
└────────┬────────┘       │   └─────────────────┘
         │                │
referrals│                │
┌────────┴────────┐       │
│ id              │       │
│ reportId        │       │
│ ngoId           │       │
│ ngoName         │       │
│ status          │       │
└─────────────────┘       │
                          │
professionals             │
┌─────────────────┐       │
│ id              │       │
│ email           │       │
│ passwordHash    │       │
│ name            │       │
│ role            │       │
│ organization    │       │
└─────────────────┘       │
                          │
session_logs              │
┌─────────────────┐       │
│ id              │       │
│ userId          │───────┘
│ sessionType     │
│ crisisDetected  │
│ emotionTags     │
│ duration        │
└─────────────────┘
```

---

## API Module Structure

```
server/
│
├── index.ts (Main Server)
│   │
│   ├─> Middleware Setup
│   │   ├─> CORS
│   │   ├─> Body Parser
│   │   └─> Error Handler
│   │
│   └─> Route Registration
│       │
│       ├─> /api/users
│       │   └─> user.routes.ts
│       │       ├─> POST /users
│       │       ├─> GET /users/:hash
│       │       └─> POST /users/get-or-create
│       │
│       ├─> /api/conversations
│       │   └─> conversation.routes.ts
│       │       ├─> POST /conversations
│       │       ├─> GET /conversations/:id
│       │       ├─> POST /conversations/:id/messages
│       │       └─> PATCH /conversations/:id/end
│       │
│       ├─> /api/reports
│       │   └─> report.routes.ts
│       │       ├─> POST /reports
│       │       ├─> GET /reports
│       │       ├─> PATCH /reports/:id
│       │       └─> POST /reports/:id/referrals
│       │
│       ├─> /api/professionals
│       │   └─> professional.routes.ts
│       │       ├─> POST /professionals/register
│       │       ├─> POST /professionals/login
│       │       └─> PATCH /professionals/:id
│       │
│       └─> /api/analytics
│           └─> analytics.routes.ts
│               ├─> POST /analytics/sessions
│               ├─> GET /analytics/dashboard/stats
│               └─> GET /analytics/emotions/trends
│
├── lib/
│   └── prisma.ts (Database Client)
│
└── middleware/
    └── errorHandler.ts (Error Handling)
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Production Setup                   │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │            CDN / Static Hosting             │    │
│  │         (Vercel, Netlify, etc.)            │    │
│  │                                             │    │
│  │          React App (Built)                  │    │
│  └───────────────────┬─────────────────────────┘    │
│                      │                               │
│                 API Calls                            │
│                      │                               │
│                      ↓                               │
│  ┌────────────────────────────────────────────┐    │
│  │          API Server Hosting                 │    │
│  │    (Railway, Render, Heroku, AWS)          │    │
│  │                                             │    │
│  │       Express.js Backend (Node)             │    │
│  └───────────────────┬─────────────────────────┘    │
│                      │                               │
│                 Prisma ORM                           │
│                      │                               │
│                      ↓                               │
│  ┌────────────────────────────────────────────┐    │
│  │          Database Hosting                   │    │
│  │              (Neon)                         │    │
│  │                                             │    │
│  │         PostgreSQL Database                 │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Performance Optimization

### Database Level
- ✅ Indexed columns for fast queries
- ✅ Connection pooling
- ✅ Query optimization with Prisma
- ✅ Pagination for large datasets

### API Level
- ✅ Async/await for non-blocking I/O
- ✅ Efficient route handlers
- ✅ Response compression
- ✅ Caching strategies

### Frontend Level
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Optimized bundle size
- ✅ Asset optimization

---

## Scalability Considerations

```
Current: Single Server
┌──────────────┐
│   Server     │
│  (3001)      │
└──────────────┘

Future: Load Balanced
┌──────────────┐
│Load Balancer │
└──────┬───────┘
       │
   ┌───┴───┐
   │       │
┌──▼──┐ ┌──▼──┐
│Server│ │Server│
│  #1  │ │  #2  │
└──────┘ └──────┘

Future: Microservices
┌─────────────┐
│   Gateway   │
└──────┬──────┘
       │
   ┌───┴────┬─────────┬──────────┐
   │        │         │          │
┌──▼──┐ ┌──▼──┐ ┌───▼──┐ ┌────▼───┐
│User │ │Chat │ │Report│ │Analytics│
│ Svc │ │ Svc │ │ Svc  │ │  Svc    │
└─────┘ └─────┘ └──────┘ └─────────┘
```

---

## Monitoring & Logging

```
┌─────────────────────────────────────┐
│         Application Level           │
│  - Request/Response logs            │
│  - Error tracking                   │
│  - Performance metrics              │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│         Database Level              │
│  - Query performance                │
│  - Connection pool stats            │
│  - Slow query logs                  │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│         Infrastructure              │
│  - Server health                    │
│  - CPU/Memory usage                 │
│  - Network traffic                  │
└─────────────────────────────────────┘
```

---

**Architecture designed for scalability, security, and maintainability! 🏗️**
