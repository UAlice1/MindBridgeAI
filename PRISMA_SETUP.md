# 🗄️ Prisma + PostgreSQL (Neon) Setup Guide

## Overview

YourVoice AI now uses **Prisma ORM** with **PostgreSQL (Neon)** for persistent data storage.

**What This Adds:**
- ✅ Persistent user data (anonymous hashes)
- ✅ Conversation history storage
- ✅ Report and case management
- ✅ Professional user authentication
- ✅ NGO referral tracking
- ✅ Analytics and insights

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- `prisma` (dev dependency) - Database toolkit
- `@prisma/client` - Type-safe database client

### Step 2: Configure Database URL

Your Neon PostgreSQL connection string is already added to `.env.example`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
```

**Copy to your `.env` file:**
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

### Step 3: Generate Prisma Client

```bash
npx prisma generate
```

This creates the type-safe Prisma Client based on your schema.

### Step 4: Push Schema to Database

```bash
npx prisma db push
```

This creates all tables in your Neon database.

### Step 5: Verify Setup

```bash
npx prisma studio
```

This opens Prisma Studio - a visual database browser at `http://localhost:5555`

---

## 📊 Database Schema

### Tables Created

```
users                 → Anonymous user records
conversations         → Chat sessions
messages              → Individual messages
reports               → GBV/crisis reports
referrals             → NGO referrals
professionals         → Healthcare staff
session_logs          → Analytics data
```

### Entity Relationships

```
User
├─── Conversations (one-to-many)
│    └─── Messages (one-to-many)
└─── Reports (one-to-many)
     └─── Referrals (one-to-many)

Professional
└─── (Manages reports)
```

---

## 🔧 Prisma Commands

### Development

```bash
# Generate Prisma Client (after schema changes)
npx prisma generate

# Push schema changes to database
npx prisma db push

# Open Prisma Studio (visual editor)
npx prisma studio

# Format schema file
npx prisma format
```

### Database Inspection

```bash
# View database structure
npx prisma db pull

# Seed database with sample data
npx prisma db seed
```

### Production

```bash
# Run migrations (production-safe)
npx prisma migrate deploy

# Generate client for production
npx prisma generate
```

---

## 📁 Files Created

### Schema & Configuration
```
prisma/
└── schema.prisma          ← Database schema definition
```

### Database Client
```
src/lib/
└── prisma.ts             ← Prisma client singleton
```

### Database Services
```
src/service/
└── database.ts           ← All database operations
```

---

## 💻 Usage Examples

### 1. Create/Get User

```typescript
import { createOrGetUser } from './service/database'

const user = await createOrGetUser('YV-ABC123XYZ456')
console.log(user.id) // Database ID
console.log(user.anonymousHash) // YV-ABC123XYZ456
```

### 2. Save Conversation

```typescript
import { createConversation, saveMessage } from './service/database'

// Create conversation
const conversation = await createConversation(
  userId,
  'VOICE', // or 'TEXT'
  'EN' // or 'RW'
)

// Save messages
await saveMessage(
  conversation.id,
  'USER',
  "I'm feeling stressed",
  'stress',
  'EN'
)

await saveMessage(
  conversation.id,
  'AI',
  "I hear you. Tell me more...",
  'caring',
  'EN'
)
```

### 3. Create Report

```typescript
import { createReport, createReferral } from './service/database'

// Create GBV report
const report = await createReport({
  reportId: 'RPT-XYZ789',
  userId: user.id,
  caseType: 'GBV',
  riskLevel: 'HIGH',
  description: 'User reported domestic violence',
  isAnonymous: true,
  province: 'Kigali',
  district: 'Nyarugenge',
})

// Create referral to Isange
await createReferral(
  report.id,
  'isange-chuk',
  'Isange One Stop Center - CHUK',
  'Urgent case - requires immediate attention'
)
```

### 4. Get User History

```typescript
import { getUserConversations } from './service/database'

const conversations = await getUserConversations(userId, 10)

conversations.forEach(conv => {
  console.log(`${conv.mode} conversation from ${conv.startedAt}`)
  console.log(`Messages: ${conv.messageCount}`)
})
```

### 5. Analytics

```typescript
import { getAnalytics } from './service/database'

const analytics = await getAnalytics(
  new Date('2025-01-01'),
  new Date('2025-01-31')
)

console.log(`Total sessions: ${analytics.totalSessions}`)
console.log(`Crisis sessions: ${analytics.crisisSessions}`)
console.log(`Total reports: ${analytics.totalReports}`)
```

---

## 🔄 Integration with Existing Code

### Update anonymousAuth.ts

Add database persistence:

```typescript
import { createOrGetUser } from './database'

export async function getOrCreateAnonymousUser(): Promise<AnonymousUser> {
  // ... existing local storage code ...
  
  // Also save to database
  try {
    await createOrGetUser(newUser.hash)
  } catch (error) {
    console.warn('Could not sync to database:', error)
  }
  
  return newUser
}
```

### Update ChatScreen.tsx

Save messages to database:

```typescript
import { saveMessage } from '../service/database'

const handleSend = async (text: string) => {
  // ... existing code ...
  
  // Save to database
  if (conversationId) {
    await saveMessage(
      conversationId,
      'USER',
      text,
      detectedEmotion,
      detectedLang
    )
  }
}
```

### Update CaseSubmissionForm.tsx

Save reports to database:

```typescript
import { createReport, createReferral } from '../service/database'

const handleSubmit = async (formData) => {
  const report = await createReport({
    reportId: generateReportId(),
    caseType: formData.type,
    riskLevel: calculateRisk(formData),
    description: formData.description,
    // ... other fields
  })
  
  // Create referrals
  for (const ngo of recommendedNGOs) {
    await createReferral(report.id, ngo.id, ngo.name)
  }
}
```

---

## 🔒 Security Best Practices

### 1. Never Expose Database URL
✅ Database URL is in `.env` (not committed)
✅ Access only server-side (not in browser)

### 2. Anonymous User Protection
✅ User table only stores anonymous hash
✅ No PII (names, emails, phones) unless explicitly provided in reports

### 3. Professional Authentication
✅ Passwords hashed before storage
✅ Use bcrypt or argon2 for hashing
✅ Implement session management

### 4. Data Encryption
✅ Connection uses SSL (sslmode=require)
✅ Neon provides encryption at rest
✅ Consider encrypting sensitive report fields

---

## 📊 Database Management

### Backup Strategy

Neon provides automatic backups. For additional safety:

```bash
# Export database
npx prisma db export

# Manual backup (using pg_dump)
pg_dump $DATABASE_URL > backup.sql
```

### Monitor Database

Access Neon Dashboard:
- https://console.neon.tech
- View connection stats
- Monitor query performance
- Check storage usage

### Optimize Performance

```prisma
// Add indexes for frequently queried fields
@@index([userId])
@@index([status])
@@index([createdAt])
```

---

## 🐛 Troubleshooting

### "Cannot find module '@prisma/client'"

```bash
npx prisma generate
```

### "Database connection failed"

Check:
1. DATABASE_URL is correct in `.env`
2. Neon database is active
3. Internet connection is working
4. SSL is enabled

### "Table already exists" error

```bash
# Reset database (⚠️ deletes all data)
npx prisma db push --force-reset
```

### Schema changes not applying

```bash
npx prisma generate
npx prisma db push
# Restart dev server
```

---

## 📈 Scaling Considerations

### Current Setup (Free Tier)
- Neon Free Tier: 512 MB storage
- Suitable for: 1,000-10,000 users
- Connection pooling included

### When to Upgrade
- Storage > 400 MB
- Connection errors increase
- Need for higher performance

### Optimization Tips
1. Use connection pooling (already configured)
2. Add database indexes
3. Paginate large queries
4. Archive old data periodically

---

## 🔄 Migration Guide

### From LocalStorage to Database

```typescript
// 1. Export LocalStorage data
const localData = exportUserData() // from anonymousAuth.ts

// 2. Import to database
const parsed = JSON.parse(localData)

for (const conv of parsed.conversations) {
  const conversation = await createConversation(
    userId,
    'TEXT',
    'EN'
  )
  
  for (const msg of conv.messages) {
    await saveMessage(
      conversation.id,
      msg.role,
      msg.content,
      msg.emotion
    )
  }
}
```

---

## 🎯 Next Steps

### Immediate
1. ✅ Install dependencies: `npm install`
2. ✅ Configure `.env` file
3. ✅ Run `npx prisma generate`
4. ✅ Run `npx prisma db push`
5. ✅ Verify with `npx prisma studio`

### Short Term
1. ⏳ Integrate database calls into components
2. ⏳ Update anonymousAuth to use database
3. ⏳ Save conversations to database
4. ⏳ Implement report persistence

### Long Term
1. ⏳ Add professional authentication
2. ⏳ Build admin dashboard
3. ⏳ Implement analytics
4. ⏳ Set up automated backups

---

## 📞 Support

### Prisma Documentation
- https://www.prisma.io/docs

### Neon Documentation
- https://neon.tech/docs

### Common Issues
- Check PRISMA_SETUP.md (this file)
- Review schema.prisma comments
- Test queries in Prisma Studio

---

## ✅ Verification Checklist

After setup, verify:
- [ ] `npx prisma generate` runs without errors
- [ ] `npx prisma db push` creates tables
- [ ] `npx prisma studio` opens successfully
- [ ] Can see tables in Prisma Studio
- [ ] Can create test user record
- [ ] Database connection works from code

---

**🎉 Database setup complete! You now have persistent storage for YourVoice AI.**

**Next:** Integrate database operations into your components.
