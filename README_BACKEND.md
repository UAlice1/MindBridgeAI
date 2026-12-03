# 🏥 YourVoice Backend API

A complete REST API backend for the YourVoice mental health support platform, built with Express.js, TypeScript, Prisma ORM, and PostgreSQL (Neon).

## 🌟 Features

### Core Functionality
- ✅ **Anonymous User Management** - Privacy-focused user system with hash-based IDs
- ✅ **Conversation System** - Full chat management with message history
- ✅ **Crisis Reporting** - Secure report submission and tracking
- ✅ **Professional Dashboard** - Staff authentication and case management
- ✅ **NGO Referrals** - Multi-organization case referral system
- ✅ **Analytics & Insights** - Comprehensive tracking and statistics
- ✅ **Multi-language Support** - English and Kinyarwanda

### Technical Features
- 🔒 **JWT Authentication** - Secure professional login
- 🛡️ **Input Validation** - Zod schema validation
- 🚨 **Error Handling** - Comprehensive error middleware
- 📊 **Database ORM** - Prisma for type-safe queries
- 🔄 **CORS Support** - Frontend integration ready
- 📝 **TypeScript** - Full type safety
- 🎯 **RESTful Design** - Clean API architecture

## 🏗️ Architecture

```
┌─────────────────┐
│   React App     │  ← Frontend (Port 5173)
└────────┬────────┘
         │ HTTP/REST
         ↓
┌─────────────────┐
│  Express API    │  ← Backend (Port 3001)
│   (TypeScript)  │
└────────┬────────┘
         │ Prisma ORM
         ↓
┌─────────────────┐
│   PostgreSQL    │  ← Database (Neon)
│     (Neon)      │
└─────────────────┘
```

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Express.js** | Web framework |
| **TypeScript** | Type safety |
| **Prisma** | Database ORM |
| **PostgreSQL** | Database (Neon) |
| **Zod** | Schema validation |
| **bcryptjs** | Password hashing |
| **jsonwebtoken** | JWT auth |
| **CORS** | Cross-origin support |

## 🗄️ Database Schema

### Main Tables

**users**
- Anonymous user tracking with hash IDs
- Conversation and report history

**conversations**
- Chat session management
- Support for TEXT and VOICE modes
- Multi-language (EN/RW)

**messages**
- Individual chat messages
- Emotion tagging
- Role-based (USER/AI)

**reports**
- Crisis and case submissions
- Risk level classification
- Contact information (optional)
- Status tracking

**referrals**
- NGO case assignments
- Status management
- Notes and updates

**professionals**
- Staff authentication
- Role-based access
- Organization tracking

**session_logs**
- Analytics and metrics
- Crisis detection tracking
- Emotion trend analysis

## 🚀 API Modules

### 1. Users API (`/api/users`)
Manage anonymous user accounts

```typescript
POST   /api/users                    // Create user
POST   /api/users/get-or-create      // Get or create
GET    /api/users/:hash              // Get by hash
PATCH  /api/users/:id/active         // Update activity
```

### 2. Conversations API (`/api/conversations`)
Chat session management

```typescript
POST   /api/conversations                     // Start conversation
GET    /api/conversations/:id                 // Get conversation
GET    /api/conversations/user/:userId        // User's conversations
POST   /api/conversations/:id/messages        // Add message
GET    /api/conversations/:id/messages        // Get messages
PATCH  /api/conversations/:id/end             // End conversation
DELETE /api/conversations/:id                 // Delete conversation
```

### 3. Reports API (`/api/reports`)
Crisis and case reporting

```typescript
POST   /api/reports                           // Create report
GET    /api/reports                           // Get all (filtered)
GET    /api/reports/:id                       // Get by ID
GET    /api/reports/code/:reportId            // Get by code
PATCH  /api/reports/:id                       // Update report
POST   /api/reports/:id/referrals             // Create referral
PATCH  /api/reports/referrals/:id             // Update referral
GET    /api/reports/stats/overview            // Statistics
DELETE /api/reports/:id                       // Delete report
```

### 4. Professionals API (`/api/professionals`)
Staff authentication and management

```typescript
POST   /api/professionals/register            // Register staff
POST   /api/professionals/login               // Login
GET    /api/professionals                     // Get all
GET    /api/professionals/:id                 // Get by ID
PATCH  /api/professionals/:id                 // Update profile
POST   /api/professionals/:id/change-password // Change password
DELETE /api/professionals/:id                 // Delete account
```

### 5. Analytics API (`/api/analytics`)
Tracking and insights

```typescript
POST   /api/analytics/sessions                // Create session log
PATCH  /api/analytics/sessions/:id/end        // End session
GET    /api/analytics/sessions                // Get sessions
GET    /api/analytics/dashboard/stats         // Dashboard stats
GET    /api/analytics/emotions/trends         // Emotion trends
GET    /api/analytics/languages/usage         // Language stats
GET    /api/analytics/crisis/timeline         // Crisis timeline
```

## 📝 Example Usage

### Create a Report

```javascript
// Request
POST http://localhost:3001/api/reports
Content-Type: application/json

{
  "caseType": "MENTAL_HEALTH",
  "riskLevel": "MEDIUM",
  "description": "Experiencing depression, need help",
  "isAnonymous": true,
  "province": "Kigali",
  "district": "Gasabo"
}

// Response
{
  "id": "clx...",
  "reportId": "RPT-A1B2C3D4",
  "caseType": "MENTAL_HEALTH",
  "riskLevel": "MEDIUM",
  "status": "PENDING",
  "submittedAt": "2024-01-01T00:00:00.000Z"
}
```

### Professional Login

```javascript
// Request
POST http://localhost:3001/api/professionals/login
Content-Type: application/json

{
  "email": "counselor@example.com",
  "password": "SecurePass123"
}

// Response
{
  "professional": {
    "id": "...",
    "email": "counselor@example.com",
    "name": "Dr. Jane Smith",
    "role": "COUNSELOR"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Dashboard Statistics

```javascript
// Request
GET http://localhost:3001/api/analytics/dashboard/stats

// Response
{
  "overview": {
    "totalUsers": 500,
    "totalConversations": 1250,
    "totalReports": 150,
    "totalSessions": 1500,
    "crisisSessions": 75,
    "crisisRate": "5.00"
  },
  "reports": {
    "byRiskLevel": [...],
    "byStatus": [...]
  },
  "recentActivity": [...]
}
```

## 🔐 Security Features

1. **Password Hashing** - bcrypt with salt rounds
2. **JWT Authentication** - Secure token-based auth
3. **Input Validation** - Zod schema validation
4. **SQL Injection Protection** - Prisma parameterized queries
5. **CORS Configuration** - Origin whitelisting
6. **Error Sanitization** - No sensitive data in errors

## 📊 Data Privacy

- **Anonymous by Default** - Users identified by hash only
- **Optional Contact Info** - Users control data sharing
- **Secure Storage** - Encrypted connections
- **Report Codes** - Shareable without exposing IDs
- **Minimal Data Collection** - Only essential information

## 🛠️ Development

### Prerequisites
```bash
node --version  # v18+
npm --version   # v9+
```

### Setup
```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Start development server
npm run dev:backend
```

### Available Scripts

```bash
npm run dev:backend      # Start backend dev server
npm run dev:all          # Start frontend + backend
npm run build:backend    # Build backend for production
npm run start:backend    # Start production server
npm run db:generate      # Generate Prisma client
npm run db:push          # Sync database schema
npm run db:studio        # Open Prisma Studio
```

## 📁 File Structure

```
server/
├── index.ts                    # Server entry point
├── lib/
│   └── prisma.ts              # Database client
├── middleware/
│   └── errorHandler.ts        # Error handling
├── routes/
│   ├── user.routes.ts         # User endpoints
│   ├── conversation.routes.ts # Conversation endpoints
│   ├── report.routes.ts       # Report endpoints
│   ├── professional.routes.ts # Professional endpoints
│   └── analytics.routes.ts    # Analytics endpoints
└── test-endpoints.http        # API tests
```

## 🧪 Testing

### Manual Testing
Use the included `server/test-endpoints.http` file with REST Client extension in VS Code.

### Health Check
```bash
curl http://localhost:3001/health
```

### Test Sequence
1. Create user → 2. Start conversation → 3. Add messages → 4. Submit report → 5. Register professional → 6. Get statistics

## 🌐 Environment Variables

```env
# Database
DATABASE_URL="postgresql://..."

# Server
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173

# JWT
JWT_SECRET=your-secret-key

# AI (Optional)
VITE_GROQ_API_KEY=your-api-key
```

## 📈 Performance

- **Database Indexing** - Optimized queries
- **Connection Pooling** - Efficient DB connections
- **Pagination Support** - Large dataset handling
- **Query Optimization** - Prisma best practices
- **Error Handling** - Fast fail responses

## 🚀 Deployment

### Build
```bash
npm run build:backend
```

### Production Start
```bash
NODE_ENV=production npm run start:backend
```

### Recommended Platforms
- **Railway** - Easy deployment
- **Render** - Free tier available
- **Heroku** - Well documented
- **DigitalOcean** - Full control
- **AWS/Azure** - Enterprise scale

## 📚 Documentation

- **[API Documentation](./API_DOCUMENTATION.md)** - Complete API reference
- **[Testing Guide](./TESTING_GUIDE.md)** - Testing instructions
- **[Setup Guide](./SETUP_AND_RUN.md)** - Installation steps
- **[Test Endpoints](./server/test-endpoints.http)** - Ready-to-use tests

## 🤝 Contributing

1. Follow TypeScript best practices
2. Use Prisma for all database queries
3. Validate inputs with Zod
4. Handle errors properly
5. Document new endpoints
6. Test thoroughly

## 📄 License

This project is part of the YourVoice mental health platform.

## 🙏 Acknowledgments

Built for mental health support in Rwanda, supporting English and Kinyarwanda languages.

---

**Made with ❤️ for YourVoice AI**
