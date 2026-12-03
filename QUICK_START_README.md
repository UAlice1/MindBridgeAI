# 🚀 YourVoice - Quick Start Guide

## ⚡ Fastest Way to Get Started

### Windows Users (Easiest)

**Double-click one of these files:**

1. **`start.bat`** - Backend only
2. **`start-all.bat`** - Frontend + Backend

That's it! 🎉

---

### Manual Start (All Platforms)

```bash
# Step 1: Install
npm install

# Step 2: Setup Database
npm run db:generate && npm run db:push

# Step 3: Add Test Data (Optional)
npm run db:seed

# Step 4: Start
npm run dev:all
```

---

## 🌐 URLs

After starting, open:

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:5173 |
| **Backend API** | http://localhost:3001 |
| **Health Check** | http://localhost:3001/health |
| **Database Studio** | http://localhost:5555 (run `npm run db:studio`) |

---

## 🧪 Test Login

```
📧 Email: admin@yourvoice.rw
🔑 Password: Password123!
```

More test accounts in `BACKEND_COMPLETE.md`

---

## 📚 Full Documentation

| File | Purpose |
|------|---------|
| **BACKEND_COMPLETE.md** | Complete overview & summary |
| **API_DOCUMENTATION.md** | All API endpoints |
| **TESTING_GUIDE.md** | Testing instructions |
| **SETUP_AND_RUN.md** | Detailed setup guide |
| **README_BACKEND.md** | Backend architecture |

---

## 🏗️ What You Have

✅ **Backend API** - Express + TypeScript + Prisma  
✅ **PostgreSQL Database** - Neon (cloud hosted)  
✅ **40+ API Endpoints** - Complete REST API  
✅ **JWT Authentication** - Secure login system  
✅ **Test Data** - Ready-to-use sample data  
✅ **Full Documentation** - Everything documented  

---

## 💡 Quick Commands

```bash
npm run dev:backend      # Backend only
npm run dev              # Frontend only
npm run dev:all          # Both together
npm run db:studio        # View database
npm run db:seed          # Add test data
```

---

## 🆘 Problems?

1. **Can't connect to database?**
   - Check `.env` file has correct `DATABASE_URL`

2. **Port already in use?**
   - Run: `npx kill-port 3001`

3. **Module errors?**
   - Run: `npm install && npm run db:generate`

---

## 📖 Need More Info?

👉 Read **BACKEND_COMPLETE.md** for complete details!

---

**Ready to go! 🎊**
