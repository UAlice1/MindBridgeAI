# 🧪 Testing Your Backend - Quick Guide

## ⚠️ Important: Database Setup Required

Your backend is ready, but you need to set up the database connection first.

## 🔧 Step 1: Get Your Neon Database

1. **Go to:** https://neon.tech
2. **Sign up** for a free account (if you don't have one)
3. **Create a new project** called "YourVoice"
4. **Copy the connection string** (it looks like: `postgresql://...`)

## 📝 Step 2: Update .env File

Open `.env` file and replace the DATABASE_URL with your new connection string:

```env
DATABASE_URL="postgresql://YOUR_NEW_CONNECTION_STRING_HERE"
```

## ✅ Step 3: Sync Database

Run these commands:

```bash
npm run db:push
npm run db:seed
```

This will:
- Create all 7 database tables
- Add test data (users, reports, professionals)

## 🚀 Step 4: Start Backend

```bash
npm run dev:backend
```

## 🧪 Step 5: Test

### Quick Test:
Visit: http://localhost:3001/health

### Try These Endpoints:

**1. Health Check**
```bash
curl http://localhost:3001/health
```

**2. Create User**
```bash
curl -X POST http://localhost:3001/api/users/get-or-create ^
  -H "Content-Type: application/json" ^
  -d "{\"anonymousHash\":\"YV-TEST123\"}"
```

**3. Login**
```bash
curl -X POST http://localhost:3001/api/professionals/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@yourvoice.rw\",\"password\":\"Password123!\"}"
```

**4. Get Stats**
```bash
curl http://localhost:3001/api/analytics/dashboard/stats
```

## 📱 Alternative: Use VS Code REST Client

1. Install "REST Client" extension in VS Code
2. Open `server/test-endpoints.http`
3. Click "Send Request" on any endpoint
4. View response below

## 🎯 Test Credentials

After running `npm run db:seed`:

```
Email: admin@yourvoice.rw
Email: counselor@mentalhealth.rw
Email: worker@socialcare.rw
Password (all): Password123!
```

## ❌ Current Status

**Database:** ⚠️ Not connected (need valid Neon URL)  
**Backend Code:** ✅ Ready  
**Documentation:** ✅ Complete  
**Test Data:** ⏳ Waiting for database  

## 🔄 Next Steps

1. ✅ Get Neon database connection string
2. ✅ Update DATABASE_URL in .env
3. ✅ Run `npm run db:push`
4. ✅ Run `npm run db:seed`
5. ✅ Run `npm run dev:backend`
6. ✅ Test endpoints

## 🆘 Need Help?

**Can't access Neon?**
- Try SQLite instead (simpler setup)
- Or use a local PostgreSQL

**Still stuck?**
- Check firewall settings
- Verify internet connection
- Try a different database provider

---

**Once database is connected, everything will work perfectly!** 🚀
