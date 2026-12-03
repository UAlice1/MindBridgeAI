# 🔧 Manual Prisma Installation Guide

## Issue

You encountered an npm error with the `effect` package. This is a common Windows file locking issue.

---

## ✅ Solution (Run in your terminal)

### Step 1: Clean Install

```bash
# In PowerShell, navigate to your project
cd C:\Users\hp\Desktop\MindBridgeAI

# Clean npm cache
npm cache clean --force

# Install dependencies (this may take 2-3 minutes)
npm install

# If it hangs, press Ctrl+C and try again
```

**Wait for installation to complete.** You should see "added X packages" message.

---

### Step 2: Verify Prisma is Installed

```bash
# Check if Prisma is in package.json
npm list prisma
```

**Expected output:**
```
MindBridgeAI@0.0.0
├─┬ @prisma/client@6.1.0
└── prisma@6.1.0
```

---

### Step 3: Generate Prisma Client

```bash
npx prisma generate
```

**Expected output:**
```
✔ Generated Prisma Client
```

---

### Step 4: Push Schema to Database

```bash
npx prisma db push
```

**Expected output:**
```
✔ Your database is now in sync with your Prisma schema
```

---

### Step 5: Verify Setup

```bash
npx prisma studio
```

**Expected:** Browser opens at http://localhost:5555 showing your database tables.

---

## 🐛 If Installation Still Fails

### Alternative 1: Install Prisma Directly

```bash
npm install prisma@6.1.0 --save-dev --legacy-peer-deps
npm install @prisma/client@6.1.0 --legacy-peer-deps
```

### Alternative 2: Delete node_modules manually

1. Close VSCode/any editors
2. Delete `node_modules` folder manually in File Explorer
3. Delete `package-lock.json`
4. Run `npm install` again

### Alternative 3: Use Yarn instead of npm

```bash
# Install Yarn globally (if not installed)
npm install -g yarn

# Install with Yarn
yarn install

# Generate Prisma
yarn prisma generate

# Push to database
yarn prisma db push
```

---

## 📋 Checklist

After successful installation:

- [ ] `npm install` completed without errors
- [ ] `npx prisma generate` works
- [ ] `npx prisma db push` creates tables
- [ ] `npx prisma studio` opens successfully
- [ ] Can see 7 tables in Prisma Studio

---

## ✅ Once Installed

You're ready to use the database! See:
- **DATABASE_QUICKSTART.md** - Quick usage guide
- **PRISMA_SETUP.md** - Complete documentation

---

## 💡 Tips

1. **Be patient** - First install can take 2-5 minutes
2. **Close other apps** - Frees up file handles
3. **Run as Administrator** - If permission issues
4. **Check antivirus** - May block file operations

---

## 🆘 Still Having Issues?

The database integration is **optional** for now. You can:

1. **Skip database** - App still works with LocalStorage
2. **Add later** - Set up database when ready
3. **Use alternative** - Try Yarn or pnpm

---

## 📞 Quick Reference

```bash
# Clean and retry
npm cache clean --force
npm install

# Generate client
npx prisma generate

# Create tables
npx prisma db push

# View database
npx prisma studio
```

---

**Once installation completes, you'll have a fully functional database!** 🎉
