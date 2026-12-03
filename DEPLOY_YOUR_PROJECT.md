# 🚀 Deploy YOUR YourVoice AI Project - Step by Step

## ✅ What You Have

Your project has **3 parts:**

```
1. Frontend (React + Vite)
   - Location: src/
   - Build output: dist/
   - Entry: src/main.tsx

2. Backend (Express + TypeScript)  
   - Location: server/
   - Entry: server/index.ts
   - API Routes: server/routes/

3. Database (PostgreSQL + Prisma)
   - Config: prisma/schema.prisma
   - Already hosted: Neon ✅
```

**You need to deploy parts 1 and 2!**

---

## 📦 Deployment Plan

```
Frontend → Vercel (FREE)
Backend → Railway (FREE)
Database → Neon (Already done! ✅)
```

---

## 🎯 STEP-BY-STEP DEPLOYMENT

### PREPARATION (5 minutes)

#### Step 0: Make Sure Everything Works Locally

```bash
# Test that everything runs
npm install
npm run dev:all

# Should open:
# Frontend: http://localhost:5173
# Backend: http://localhost:3001

# If both work, you're ready! ✅
```

---

## 🔥 PART 1: Deploy Frontend to Vercel (10 minutes)

### Step 1.1: Push Your Code to GitHub

```bash
# Open terminal in your project folder
cd c:\Users\hp\Desktop\MindBridgeAI

# Check git status
git status

# If not initialized, initialize git:
git init

# Add all files
git add .

# Commit
git commit -m "Ready for production deployment"

# Create a NEW repository on GitHub:
# 1. Go to https://github.com/new
# 2. Name: yourvoice-ai
# 3. Keep it Public
# 4. DON'T add README, .gitignore, or license (you already have them)
# 5. Click "Create repository"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/yourvoice-ai.git

# Push
git branch -M main
git push -u origin main
```

**✅ Your code is now on GitHub!**

### Step 1.2: Deploy to Vercel

**Option A: Using Vercel Website (Easiest)**

1. **Go to https://vercel.com**
   - Click "Sign Up"
   - Choose "Continue with GitHub"
   - Authorize Vercel

2. **Import Your Project**
   - Click "Add New..." → "Project"
   - You'll see your GitHub repos
   - Find "yourvoice-ai"
   - Click "Import"

3. **Configure Project**
   - **Project Name**: `yourvoice-ai`
   - **Framework Preset**: Vite (should auto-detect)
   - **Root Directory**: `./` (leave default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Add Environment Variables**
   
   Click "Environment Variables" and add these one by one:

   ```
   Name: VITE_GROQ_API_KEY
   Value: [Your Groq API key - should start with gsk_]
   Environment: Production
   ```

   If you have HuggingFace:
   ```
   Name: VITE_HUGGINGFACE_API_KEY
   Value: [Your HF key - should start with hf_]
   Environment: Production
   ```

5. **Deploy!**
   - Click "Deploy"
   - Wait 2-3 minutes ☕
   - You'll see build logs

6. **✅ Success!**
   
   You'll get a URL like:
   ```
   https://yourvoice-ai-xxxxx.vercel.app
   ```

   **Copy this URL! You'll need it later.**

---

## 🔥 PART 2: Deploy Backend to Railway (10 minutes)

### Step 2.1: Prepare Backend Configuration

Your backend is already configured! But let's verify:

#### Check your server/index.ts

It should use `process.env.PORT`:
```typescript
const PORT = process.env.PORT || 3001;
```

**✅ This is already correct in your project!**

### Step 2.2: Deploy to Railway

1. **Go to https://railway.app**
   - Click "Login"
   - Choose "Login with GitHub"
   - Authorize Railway

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Find "yourvoice-ai"
   - Click on it

3. **Railway will start deploying**
   - It automatically detects your project
   - Wait a moment...

4. **Configure the Deployment**

   Railway might deploy the whole project. We need to tell it to run the backend.

   - Click on your deployment
   - Go to **Settings** tab
   - Find **Build & Deploy** section

   **Set these:**
   
   **Root Directory**: `server` (if Railway allows, otherwise leave empty)
   
   **Build Command**:
   ```bash
   npm install && npx prisma generate && npm run build:backend
   ```
   
   **Start Command**:
   ```bash
   npm run start:backend
   ```

   Or if the above doesn't work, use:
   
   **Start Command**:
   ```bash
   node dist/server/index.js
   ```

5. **Add Environment Variables**

   - Go to **Variables** tab
   - Click "New Variable"
   - Add these one by one:

   ```
   DATABASE_URL = [Your Neon database URL]
   ```
   Get this from:
   - Neon Dashboard → Your project → Connection String
   - Should look like: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/yourvoice?sslmode=require`

   ```
   JWT_SECRET = [Any random string, like: my-super-secret-jwt-key-12345]
   ```

   ```
   PORT = 3001
   ```

   ```
   NODE_ENV = production
   ```

   ```
   GROQ_API_KEY = [Your Groq API key]
   ```

6. **Redeploy**
   - After adding variables, click "Redeploy"
   - Wait 2-3 minutes

7. **Get Your Backend URL**
   - Go to **Settings** tab
   - Find **Domains** section
   - You'll see a URL like: `https://yourvoice-api.up.railway.app`
   
   **Copy this URL!**

8. **Test Your Backend**
   
   Open in browser:
   ```
   https://yourvoice-api.up.railway.app/health
   ```
   
   Should return:
   ```json
   {
     "status": "ok",
     "timestamp": "2024-01-26T..."
   }
   ```

   **✅ Backend is live!**

---

## 🔗 PART 3: Connect Frontend to Backend (5 minutes)

### Step 3.1: Update Frontend Environment Variables

**Go back to Vercel:**

1. Open your Vercel dashboard
2. Click on "yourvoice-ai" project
3. Go to **Settings** → **Environment Variables**
4. Click "Add New"

   ```
   Name: VITE_API_URL
   Value: https://yourvoice-api.up.railway.app
   Environment: Production, Preview, Development
   ```

5. Click "Save"

### Step 3.2: Redeploy Frontend

1. Go to **Deployments** tab
2. Click on the latest deployment
3. Click ⋯ (three dots) → "Redeploy"
4. Wait 2 minutes

**✅ Frontend now connects to your backend!**

---

## ✅ PART 4: Test Everything (5 minutes)

### Step 4.1: Open Your Live Site

```
https://yourvoice-ai-xxxxx.vercel.app
```

### Step 4.2: Test All Features

**Quick Test Checklist:**

```
□ Page loads ✅
□ No console errors ✅
□ Language toggle works (EN ↔ RW) ✅
□ Click "AI chat" ✅
□ Type a message → AI responds ✅
□ Click "Voice Therapist" ✅
□ Allow microphone → Speak → AI responds ✅
□ Anonymous ID shows in sidebar ✅
□ Chat history saves ✅
□ Type "I need help" → Crisis alert shows ✅
```

### Step 4.3: Test on Mobile

- Open the URL on your phone
- Test chat
- Test voice (may need to allow microphone)

---

## 🎉 YOU'RE LIVE!

### Your Platform URLs:

```
🌐 Live Site:    https://yourvoice-ai-xxxxx.vercel.app
🔧 Backend API:  https://yourvoice-api.up.railway.app
💾 Database:     [Neon - already running]
📊 Admin:
   - Vercel: https://vercel.com/dashboard
   - Railway: https://railway.app/dashboard
```

---

## 📝 Important: Save These!

Create a document with:

```
PROJECT: YourVoice AI
DEPLOYED: [Today's date]

Frontend URL: https://yourvoice-ai-xxxxx.vercel.app
Backend URL: https://yourvoice-api.up.railway.app
GitHub Repo: https://github.com/YOUR_USERNAME/yourvoice-ai

Vercel Account: [your email]
Railway Account: [your email]
Neon Account: [your email]

Environment Variables:
- VITE_GROQ_API_KEY: [saved in Vercel]
- VITE_API_URL: [saved in Vercel]
- DATABASE_URL: [saved in Railway]
- JWT_SECRET: [saved in Railway]
```

---

## 🔄 How to Update Your Site

### When you make changes:

```bash
# 1. Make changes locally
# Edit your files...

# 2. Test locally
npm run dev:all

# 3. Commit changes
git add .
git commit -m "Updated feature X"

# 4. Push to GitHub
git push

# 5. Auto-deploy!
# Vercel and Railway automatically deploy
# Just wait 2-3 minutes
```

**That's it! Changes go live automatically.** ✅

---

## 🐛 Troubleshooting

### Frontend Issues

**Problem: "API Key Invalid"**
```
Solution:
1. Check Vercel environment variables
2. Make sure VITE_GROQ_API_KEY is set
3. Redeploy
```

**Problem: "Can't connect to backend"**
```
Solution:
1. Check VITE_API_URL is set in Vercel
2. Should be: https://yourvoice-api.up.railway.app
3. Redeploy
```

### Backend Issues

**Problem: Backend not responding**
```
Solution:
1. Check Railway logs (Railway dashboard → View Logs)
2. Check DATABASE_URL is correct
3. Check all environment variables are set
4. Redeploy
```

**Problem: Database connection failed**
```
Solution:
1. Check DATABASE_URL format
2. Should include: ?sslmode=require at end
3. Test in Railway logs
```

### Quick Fixes

```bash
# Redeploy frontend
# In Vercel dashboard → Deployments → Redeploy

# Redeploy backend  
# In Railway dashboard → Deployments → Redeploy

# Check logs
# Vercel: Dashboard → Deployment → View Function Logs
# Railway: Dashboard → View Logs
```

---

## 💰 Cost Summary

```
Vercel (Frontend):  $0/month ✅
Railway (Backend):  $0/month ✅
Neon (Database):    $0/month ✅
Domain (optional):  $12/year

TOTAL: $0/month (FREE!)
```

**When to upgrade:**
- 10,000+ users → ~$40/month
- Still very cheap!

---

## 🎯 Next Steps

### After Deployment:

1. **Share your platform!**
   ```
   Send this URL to friends:
   https://yourvoice-ai-xxxxx.vercel.app
   ```

2. **Set up monitoring** (optional)
   - UptimeRobot: https://uptimerobot.com
   - Monitor both URLs
   - Get email if site goes down

3. **Get a custom domain** (optional)
   - Buy: yourvoice.rw or yourvoiceai.com
   - Add to Vercel: Settings → Domains
   - Point DNS to Vercel

4. **Collect feedback**
   - Ask 5 people to try it
   - Fix any issues
   - Improve based on feedback

---

## 📊 Monitor Your Platform

### Check These Daily (First Week):

```
□ Site is loading (visit the URL)
□ No errors in Vercel logs
□ No errors in Railway logs
□ Backend responding (/health endpoint)
□ Users can chat with AI
```

### Where to Check:

**Vercel:**
- Dashboard → yourvoice-ai → Deployments
- Click deployment → View logs

**Railway:**
- Dashboard → yourvoice-api
- View Logs button

---

## 🎉 Congratulations!

**You just deployed a full-stack AI application!**

**What you achieved:**
- ✅ React frontend on Vercel
- ✅ Express backend on Railway
- ✅ PostgreSQL database on Neon
- ✅ AI integration with Groq
- ✅ Fully functional platform
- ✅ FREE hosting
- ✅ Production-ready

**Your platform can now help people 24/7!** 💚

---

## 📞 Need Help?

**If you get stuck:**

1. Check the error logs (Vercel/Railway dashboards)
2. Read the error message carefully
3. Google the error message
4. Ask in Discord:
   - Vercel Discord: https://vercel.com/discord
   - Railway Discord: https://discord.gg/railway

**Common issues and fixes are in the Troubleshooting section above.**

---

## ✅ Deployment Checklist

```
□ Code pushed to GitHub
□ Vercel account created
□ Frontend deployed to Vercel
□ Environment variables added to Vercel
□ Railway account created
□ Backend deployed to Railway
□ Environment variables added to Railway
□ Frontend connected to backend
□ Site tested and working
□ URLs documented
□ Monitoring set up (optional)
□ Shared with 5 people
```

---

**You're LIVE! Start helping people! 🚀💚**

**Platform Status: 🟢 ONLINE**
