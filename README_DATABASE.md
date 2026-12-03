# 🗄️ Database Setup - Quick Start

## ⚡ 2-Minute Setup

Your database is **99% ready**. Just run these 2 commands:

```bash
# 1. Generate Prisma Client
npm run db:generate

# 2. Create database tables
npm run db:push
```

**Done!** Your PostgreSQL database is now live. 🎉

---

## 📋 What's Already Done

✅ Prisma schema created (7 tables)  
✅ Database functions written (20+ operations)  
✅ .env file configured with Neon connection  
✅ package.json updated with Prisma  
✅ All documentation complete  

---

## 🎯 Your 3-Step Checklist

### Step 1: Wait for npm install
If npm install is still running, let it finish. Otherwise:
```bash
npm install
```

### Step 2: Generate Prisma Client ⭐
```bash
npm run db:generate
```
Expected output: `✔ Generated Prisma Client`

### Step 3: Create Database Tables ⭐
```bash
npm run db:push
```
Expected output: `Your database is now in sync` + `7 tables created`

---

## ✅ Verify Everything Works

```bash
# Check setup status
npm run db:check

# View your database (opens browser)
npm run db:studio
```

---

## 📚 7 Database Tables Created

1. **users** - Anonymous user tracking (YV-XXXXX hashes)
2. **conversations** - Chat sessions (text/voice)
3. **messages** - Individual chat messages
4. **reports** - Crisis reports (RPT-XXXXX IDs)
5. **referrals** - NGO referrals for reports
6. **professionals** - Dashboard user accounts
7. **session_logs** - Analytics and tracking

---

## 💡 Database is Optional

Your app **works perfectly** without database integration:
- Uses LocalStorage for data
- Perfect for testing
- No setup required

Add database when you want:
- ✅ Multi-user support
- ✅ Persistent data storage
- ✅ Production deployment
- ✅ Analytics and reporting

---

## 🚨 Troubleshooting

### "Cannot find module '@prisma/client'"
Run: `npm run db:generate`

### "P1001: Can't reach database"
Check your `.env` file has DATABASE_URL

### npm install fails
```bash
npm cache clean --force
npm install --legacy-peer-deps
```

### Need more help?
Read: `NEXT_STEPS.md` (detailed guide)

---

## 🔧 Available Commands

```bash
npm run dev              # Start development server
npm run db:generate      # Generate Prisma Client
npm run db:push          # Update database schema
npm run db:studio        # Open database viewer
npm run db:check         # Check setup status
```

---

## 📖 Full Documentation

- **Start Here:** `NEXT_STEPS.md` ⭐
- **Complete Guide:** `DATABASE_SETUP_COMPLETE.md`
- **Quick Reference:** `DATABASE_QUICKSTART.md`
- **Detailed Setup:** `PRISMA_SETUP.md`

---

## 🎉 Summary

**What you have:**
- Complete PostgreSQL database (Neon)
- Prisma ORM with TypeScript
- 7 tables ready to use
- 20+ database functions
- Full documentation

**What to do:**
1. Run `npm run db:generate`
2. Run `npm run db:push`
3. Database is ready! 🚀

**That's it!** Two commands and you're done.

---

**Questions? Read `NEXT_STEPS.md` for detailed help.**
