# 🚀 Quick Database Setup

Run these commands in order:

```bash
# 1. Install Prisma dependencies
npm install prisma @prisma/client --save-dev

# 2. Generate Prisma Client
npx prisma generate

# 3. Push schema to database
npx prisma db push

# 4. Open Prisma Studio to verify
npx prisma studio
```

## ✅ Verification

After running the commands:
1. Prisma Studio should open at `http://localhost:5555`
2. You should see these tables:
   - users
   - conversations
   - messages
   - reports
   - referrals
   - professionals
   - session_logs

## 🎉 Done!

Your database is ready. See [PRISMA_SETUP.md](./PRISMA_SETUP.md) for detailed usage.
