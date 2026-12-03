# 🚀 Deployment Guide - Host Your Mental Health AI Platform

## Overview

Your app has 3 parts that need hosting:
1. **Frontend** (React/Vite) - The user interface
2. **Backend** (Node.js/Express) - API server
3. **Database** (PostgreSQL) - Already hosted on Neon ✅

---

## 🎯 Recommended Deployment Options

### Option 1: Vercel + Render (Best Free Option) ⭐

**Cost:** FREE  
**Difficulty:** Easy  
**Best for:** Getting started quickly

**What to host where:**
- **Frontend** → Vercel (free, fast)
- **Backend** → Render (free tier)
- **Database** → Neon (already set up) ✅

---

### Option 2: Netlify + Railway (Good Alternative)

**Cost:** FREE (with limits)  
**Difficulty:** Easy  
**Best for:** Alternative if Option 1 doesn't work

**What to host where:**
- **Frontend** → Netlify
- **Backend** → Railway
- **Database** → Neon ✅

---

### Option 3: All-in-One Solutions

**A. Render (Everything in one place)**
- Host frontend + backend + database
- FREE tier available
- Easy to manage

**B. Railway (Modern platform)**
- Host frontend + backend
- Use Neon for database
- $5/month credit included

**C. Heroku (Classic option)**
- Was free, now paid only
- $7/month minimum

---

## 📦 Step-by-Step: Deploy with Vercel + Render

This is the **easiest and FREE** option!

### Part 1: Prepare Your Code

#### 1. Create Production Build Script

Add to `package.json`:

```json
{
  "scripts": {
    "build": "tsc -b && vite build",
    "build:backend": "tsc -p tsconfig.server.json",
    "start:backend": "node dist/server/index.js"
  }
}
```

#### 2. Create Environment Files

**Create `.env.production`:**
```env
# Frontend environment variables for production
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_HUGGINGFACE_API_KEY=your_huggingface_token_here
VITE_API_URL=https://your-backend.onrender.com/api
```

**Create `server/.env.production`:**
```env
# Backend environment variables for production
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
JWT_SECRET=your-super-secret-jwt-key-change-this-12345
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-app.vercel.app
```

#### 3. Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit for deployment"

# Create GitHub repository and push
git remote add origin https://github.com/your-username/mindbridgeai.git
git branch -M main
git push -u origin main
```

---

### Part 2: Deploy Backend to Render

#### Step 1: Create Render Account
- Go to: https://render.com
- Sign up (free)
- Connect your GitHub account

#### Step 2: Create New Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name:** `mindbridgeai-backend`
   - **Region:** Choose closest to Rwanda (Europe/Frankfurt)
   - **Branch:** `main`
   - **Root Directory:** Leave empty
   - **Build Command:** `npm install && npm run build:backend`
   - **Start Command:** `npm run start:backend`
   - **Plan:** Free

#### Step 3: Add Environment Variables
In Render dashboard, add these:
```
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
JWT_SECRET=your-super-secret-jwt-key-12345
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-app.vercel.app
```

#### Step 4: Deploy!
- Click "Create Web Service"
- Wait 5-10 minutes for first build
- You'll get a URL like: `https://mindbridgeai-backend.onrender.com`

**Copy this URL!** You'll need it for frontend.

---

### Part 3: Deploy Frontend to Vercel

#### Step 1: Create Vercel Account
- Go to: https://vercel.com
- Sign up (free)
- Connect your GitHub account

#### Step 2: Import Project
1. Click "Add New..." → "Project"
2. Select your GitHub repository
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

#### Step 3: Add Environment Variables
In Vercel, add these:
```
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_HUGGINGFACE_API_KEY=your_huggingface_token_here
VITE_API_URL=https://mindbridgeai-backend.onrender.com/api
```

**Important:** Replace `mindbridgeai-backend.onrender.com` with your actual Render backend URL!

#### Step 4: Deploy!
- Click "Deploy"
- Wait 2-3 minutes
- You'll get a URL like: `https://mindbridgeai.vercel.app`

---

### Part 4: Update Backend with Frontend URL

Go back to Render dashboard:
1. Find your backend service
2. Environment → Edit
3. Update `FRONTEND_URL` to your Vercel URL
4. Save changes (will trigger redeploy)

---

## ✅ Verify Deployment

### Test Backend:
Visit: `https://your-backend.onrender.com/health`

Should show:
```json
{
  "status": "ok",
  "timestamp": "...",
  "service": "YourVoice API"
}
```

### Test Frontend:
1. Visit: `https://your-app.vercel.app`
2. Try AI chat
3. Check browser console for errors

---

## 🔧 Troubleshooting

### Backend Issues:

**Problem:** Backend crashes on Render

**Check logs:**
1. Go to Render dashboard
2. Click your service
3. Click "Logs"
4. Look for errors

**Common issues:**
- Missing environment variables
- Database connection issues
- Port binding (make sure to use `process.env.PORT`)

**Fix:**
```typescript
// In server/index.ts
const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

---

### Frontend Issues:

**Problem:** API calls fail

**Check:**
1. Browser console (F12)
2. Network tab
3. Look for CORS errors

**Fix - Update backend CORS:**
```typescript
// In server/index.ts
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-app.vercel.app',
    'https://*.vercel.app'
  ],
  credentials: true
}));
```

---

### Database Issues:

**Problem:** Database connection fails

**Check:**
1. Is Neon database still active?
2. Is connection string correct?
3. Any IP restrictions?

**Neon should work from anywhere**, but check:
- Dashboard: https://console.neon.tech
- Database is not paused
- Connection pooling is enabled

---

## 💰 Cost Breakdown

### FREE Tier Limits:

**Vercel (Frontend):**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Custom domains
- ✅ Automatic SSL

**Render (Backend):**
- ✅ 750 hours/month (plenty for one app)
- ⚠️ Sleeps after 15 min inactivity (wakes up in ~30 seconds)
- ✅ 512MB RAM
- ✅ Automatic SSL

**Neon (Database):**
- ✅ 1 project free
- ✅ 10GB storage
- ✅ Pooled connections
- ⚠️ Project may pause after 7 days inactivity

**Total: FREE** ✅

### Paid Upgrades (Optional):

**To prevent backend sleep:**
- Render: $7/month (always on)

**More database storage:**
- Neon: $19/month (Pro plan)

**More bandwidth:**
- Vercel: $20/month (Pro plan)

---

## 🌐 Custom Domain (Optional)

### Add Your Own Domain:

1. **Buy domain** (Namecheap, GoDaddy, etc.) - $10-15/year

2. **Add to Vercel:**
   - Vercel Dashboard → Your Project → Settings → Domains
   - Add your domain: `yourvoice.rw`
   - Follow DNS instructions

3. **Update environment variables:**
   - Frontend `VITE_API_URL` stays the same
   - Backend `FRONTEND_URL` → your custom domain

---

## 📱 Progressive Web App (PWA)

Make your app installable on phones!

**Add to `vite.config.ts`:**
```typescript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'YourVoice Mental Health',
        short_name: 'YourVoice',
        description: 'Anonymous mental health support',
        theme_color: '#1e5b4f',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

---

## 🔐 Security Checklist Before Launch

- [ ] Change JWT_SECRET to strong random string
- [ ] API keys in environment variables (not in code)
- [ ] CORS configured properly
- [ ] HTTPS enabled (automatic on Vercel/Render)
- [ ] Rate limiting on backend endpoints
- [ ] Input validation on all forms
- [ ] XSS protection enabled
- [ ] SQL injection protection (Prisma handles this)

---

## 📊 Monitoring & Analytics

### Free Monitoring Tools:

**1. Render Dashboard**
- View logs
- Check uptime
- Monitor CPU/RAM

**2. Vercel Analytics**
- Free tier includes:
  - Page views
  - Load times
  - Web Vitals

**3. Neon Console**
- Database queries
- Storage usage
- Connection pool

---

## 🚀 Deployment Checklist

### Before Deploy:
- [ ] All environment variables documented
- [ ] GitHub repository created and pushed
- [ ] Database migrations run on Neon
- [ ] API keys valid and working
- [ ] CORS configured for production URLs
- [ ] Error handling in place
- [ ] Loading states for slow connections

### After Deploy:
- [ ] Backend health check works
- [ ] Frontend loads correctly
- [ ] AI chat works
- [ ] Database reads/writes work
- [ ] Staff dashboard accessible
- [ ] Mobile responsive
- [ ] Test on slow connection
- [ ] Test on mobile devices

---

## 📝 Quick Deploy Commands

```bash
# 1. Build locally to test
npm run build
npm run build:backend

# 2. Test production build locally
npm run preview

# 3. Push to GitHub
git add .
git commit -m "Ready for deployment"
git push

# 4. Deploy happens automatically!
# - Vercel deploys on push to main
# - Render deploys on push to main
```

---

## 🆘 Need Help?

**Common Questions:**

**Q: Backend is slow to respond**  
A: Render free tier sleeps after 15 min. First request takes 30 sec to wake up.  
Solution: Upgrade to paid tier ($7/month) or use Railway.

**Q: Can't connect to database**  
A: Check Neon console, verify connection string, ensure IP not blocked.

**Q: AI not working in production**  
A: Check browser console, verify API keys in Vercel env vars, check CORS.

**Q: How to update after deployment?**  
A: Just push to GitHub! Both Vercel and Render auto-deploy.

---

## 🎉 You're Ready!

**Follow these steps:**
1. Push code to GitHub
2. Deploy backend to Render
3. Deploy frontend to Vercel
4. Test everything works

**Your app will be live at:**
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`
- Database: Neon (already hosted)

**Total time: ~30 minutes**  
**Total cost: FREE** ✅

---

Need help with deployment? Let me know which step you're on!
