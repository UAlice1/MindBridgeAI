# 🚀 YourVoice AI - Complete Hosting Guide

**Let's get your platform online!**

This guide will walk you through hosting both the **frontend** (React app) and **backend** (Express API + Database).

---

## 📋 What You Need to Host

Your YourVoice AI has 3 parts:

1. **Frontend** (React app) - What users see
2. **Backend** (Express API) - Handles data
3. **Database** (PostgreSQL) - Stores conversations ✅ Already hosted on Neon!

---

## 🎯 Recommended Hosting Setup (FREE/Cheap)

| Component | Service | Cost | Why |
|-----------|---------|------|-----|
| Frontend | **Vercel** | FREE | Fast, easy, auto-deployments |
| Backend | **Railway** | FREE tier | Simple Express hosting |
| Database | **Neon** | FREE | ✅ Already set up! |

**Total Cost: $0/month** (with free tiers)

---

## 🚀 OPTION 1: Quick Deploy (Recommended for Beginners)

### Step 1: Deploy Frontend to Vercel (5 minutes)

#### 1.1 Prepare Your Code

```bash
# Make sure your code is clean
git status

# If you haven't initialized git yet:
git init
git add .
git commit -m "Ready for deployment"
```

#### 1.2 Push to GitHub

```bash
# Create a new repository on GitHub (https://github.com/new)
# Name it: yourvoice-ai

# Then push your code:
git remote add origin https://github.com/YOUR_USERNAME/yourvoice-ai.git
git branch -M main
git push -u origin main
```

#### 1.3 Deploy to Vercel

**Option A: Using Vercel Website (Easiest)**

1. Go to https://vercel.com
2. Click "Sign Up" (use GitHub account)
3. Click "New Project"
4. Import your `yourvoice-ai` repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add Environment Variables:
   - Click "Environment Variables"
   - Add: `VITE_GROQ_API_KEY` = `your_groq_api_key`
   - Add: `VITE_HUGGINGFACE_API_KEY` = `your_hf_key` (if using)
7. Click "Deploy"
8. Wait 2-3 minutes ✅ Done!

**Option B: Using Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name? yourvoice-ai
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add VITE_GROQ_API_KEY
# Paste your API key when prompted

# Deploy to production
vercel --prod
```

**Your frontend is now live!** 🎉

Example URL: `https://yourvoice-ai.vercel.app`

---

### Step 2: Deploy Backend to Railway (5 minutes)

#### 2.1 Prepare Backend Code

Create `server/package.json`:

```json
{
  "name": "yourvoice-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.19.2",
    "cors": "^2.8.5",
    "@prisma/client": "^6.8.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "zod": "^3.23.8",
    "dotenv": "^16.4.1"
  },
  "devDependencies": {
    "prisma": "^6.8.0"
  }
}
```

Create `server/.env.example`:

```env
DATABASE_URL="your_neon_database_url"
JWT_SECRET="your_secure_random_string"
PORT=3001
```

#### 2.2 Deploy to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Select your `yourvoice-ai` repository
6. Configure:
   - **Root Directory**: Leave empty (Railway will find server/)
   - **Build Command**: `cd server && npm install && npx prisma generate`
   - **Start Command**: `cd server && npm start`
7. Add Environment Variables:
   - `DATABASE_URL` = Your Neon connection string
   - `JWT_SECRET` = Any secure random string
   - `PORT` = 3001
8. Click "Deploy"

**Your backend is now live!** 🎉

Example URL: `https://yourvoice-api.up.railway.app`

#### 2.3 Update Frontend to Use Backend

Update your `.env` file (or Vercel environment variables):

```env
VITE_API_URL=https://yourvoice-api.up.railway.app
```

Redeploy frontend on Vercel for changes to take effect.

---

## 🌐 OPTION 2: Alternative Hosting Options

### Frontend Alternatives

#### **Netlify** (Also Free & Easy)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Follow prompts:
# - Publish directory? dist
# - Build command? npm run build
```

Add environment variables in Netlify dashboard:
- Site Settings → Environment Variables

#### **GitHub Pages** (Free, No Server)

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Update vite.config.ts:
base: '/yourvoice-ai/'

# Deploy
npm run deploy
```

Your site will be at: `https://YOUR_USERNAME.github.io/yourvoice-ai/`

### Backend Alternatives

#### **Render** (Free Tier Available)

1. Go to https://render.com
2. New → Web Service
3. Connect GitHub repo
4. Configure:
   - **Environment**: Node
   - **Build Command**: `cd server && npm install && npx prisma generate`
   - **Start Command**: `cd server && npm start`
5. Add environment variables
6. Deploy

#### **Heroku** (Free tier discontinued, but still popular)

```bash
# Install Heroku CLI
npm i -g heroku

# Login
heroku login

# Create app
heroku create yourvoice-api

# Add buildpack
heroku buildpacks:add heroku/nodejs

# Set environment variables
heroku config:set DATABASE_URL="your_neon_url"
heroku config:set JWT_SECRET="your_secret"

# Deploy
git push heroku main
```

---

## 🔒 OPTION 3: Custom Server (Advanced)

### Requirements
- VPS (DigitalOcean, Linode, AWS EC2)
- Ubuntu 20.04+ recommended
- Root access

### Quick Setup Script

```bash
# SSH into your server
ssh root@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Nginx
sudo apt-get install nginx

# Install PM2 (process manager)
npm install -g pm2

# Clone your repo
git clone https://github.com/YOUR_USERNAME/yourvoice-ai.git
cd yourvoice-ai

# Install dependencies
npm install

# Build frontend
npm run build

# Setup backend
cd server
npm install
npx prisma generate

# Start backend with PM2
pm2 start index.js --name yourvoice-api
pm2 save
pm2 startup

# Configure Nginx for frontend
sudo nano /etc/nginx/sites-available/yourvoice

# Add this configuration:
```

```nginx
server {
    listen 80;
    server_name yourvoi ce.rw www.yourvoice.rw;
    
    # Frontend
    root /root/yourvoice-ai/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/yourvoice /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Install SSL certificate (Let's Encrypt)
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourvoice.rw -d www.yourvoice.rw
```

---

## 🎨 Custom Domain Setup

### Step 1: Buy a Domain

**Recommended Registrars:**
- **Namecheap** - $8-15/year
- **Google Domains** - $12/year
- **Rwanda domain (.rw)** - Contact RICTA Rwanda

**Suggested Names:**
- yourvoice.rw
- yourvoiceai.com
- mentalhealth-rw.org

### Step 2: Configure DNS

**For Vercel:**

Add these DNS records in your domain registrar:

```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

Then in Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Verify DNS configuration

**For Railway:**

```
Type    Name    Value
CNAME   api     [your-railway-url]
```

**Wait 5-60 minutes for DNS propagation**

---

## ✅ Post-Deployment Checklist

### After Frontend Deployment

- [ ] Visit your live URL
- [ ] Test text chat
- [ ] Test voice chat (allow microphone)
- [ ] Switch language (EN ↔ RW)
- [ ] Test on mobile device
- [ ] Check all navigation links
- [ ] Verify crisis detection works
- [ ] Check chat history saves

### After Backend Deployment

- [ ] Test API health: `https://your-api.com/health`
- [ ] Create a test user
- [ ] Save a conversation
- [ ] Submit a test report
- [ ] Verify database connection

### Security Checks

- [ ] HTTPS enabled (green padlock)
- [ ] API keys not exposed in browser
- [ ] CORS configured correctly
- [ ] No console errors
- [ ] Privacy policy accessible

---

## 📊 Monitoring Your App

### Free Monitoring Tools

**Uptime Monitoring:**
- UptimeRobot - https://uptimerobot.com (free)
- Pingdom - https://pingdom.com

**Error Tracking:**
- Sentry - https://sentry.io (free tier)
  ```bash
  npm install @sentry/react
  ```

**Analytics (Privacy-Friendly):**
- Plausible - https://plausible.io
- Simple Analytics - https://simpleanalytics.com

---

## 🐛 Troubleshooting

### "API Key Invalid" Error

**Problem:** Frontend can't connect to Groq API

**Solution:**
```bash
# Check environment variable is set
# In Vercel: Settings → Environment Variables
# Should see: VITE_GROQ_API_KEY = gsk_...

# If missing, add it and redeploy
vercel --prod
```

### "Cannot Connect to Database"

**Problem:** Backend can't reach Neon database

**Solution:**
```bash
# Check DATABASE_URL is correct
# In Railway: Variables tab
# Should be: postgresql://user:pass@host/db?sslmode=require

# Test connection:
npx prisma studio
```

### "Build Failed" on Vercel

**Problem:** Build errors during deployment

**Solution:**
```bash
# Test build locally first
npm run build

# If it works locally, check Vercel logs
# Common issues:
# - Missing dependencies in package.json
# - TypeScript errors
# - Environment variables not set
```

### "502 Bad Gateway" on Backend

**Problem:** Backend not responding

**Solution:**
```bash
# Check Railway logs
# Common issues:
# - Port not set correctly (should be from $PORT env variable)
# - Start command wrong
# - Dependencies not installed

# Update server/index.ts:
const PORT = process.env.PORT || 3001
```

---

## 💰 Cost Breakdown

### Free Tier Limits

**Vercel (Frontend):**
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ Custom domain
- ✅ HTTPS included
- ✅ **Cost: $0/month**

**Railway (Backend):**
- ✅ $5 free credit/month
- ✅ ~500 hours uptime
- ✅ Custom domain
- ✅ HTTPS included
- ✅ **Cost: $0/month** (stays within credit)

**Neon (Database):**
- ✅ 10 GB storage
- ✅ Unlimited databases
- ✅ Auto-scaling
- ✅ **Cost: $0/month**

**Domain (Optional):**
- 💵 $8-15/year (not free, but cheap)

**Total:** **$0-15/year** 🎉

### When You Need to Upgrade

**Vercel Pro** ($20/month) - If you get 100K+ visitors/month
**Railway Pro** ($20/month) - If backend needs to run 24/7
**Neon Scale** ($19/month) - If database grows beyond 10 GB

---

## 🚀 Quick Start: Deploy in 15 Minutes

### Speed Run (Absolute Fastest Way)

```bash
# 1. Push to GitHub (2 min)
git init
git add .
git commit -m "Deploy"
git remote add origin https://github.com/YOUR_USERNAME/yourvoice-ai.git
git push -u origin main

# 2. Deploy Frontend to Vercel (5 min)
npm i -g vercel
vercel login
vercel
vercel env add VITE_GROQ_API_KEY
# Paste your API key
vercel --prod

# 3. Deploy Backend to Railway (5 min)
# Go to railway.app
# Click "Deploy from GitHub"
# Select repo, add env variables, deploy

# 4. Test (3 min)
# Visit your Vercel URL
# Test text chat
# Done! ✅
```

**15 minutes total** - Your app is live!

---

## 📞 Need Help?

### If You Get Stuck

1. **Check the logs:**
   - Vercel: Project → Deployments → Click deployment → View logs
   - Railway: Project → Deployments → View logs

2. **Common issues:**
   - API key not set → Add in environment variables
   - Build fails → Run `npm run build` locally first
   - Database connection fails → Check DATABASE_URL format

3. **Ask for help:**
   - Vercel Discord: https://vercel.com/discord
   - Railway Discord: https://discord.gg/railway
   - Stack Overflow with error message

---

## 🎉 You're Ready to Launch!

### Final Steps:

1. ✅ Choose hosting option (Vercel + Railway recommended)
2. ✅ Deploy frontend (5 min)
3. ✅ Deploy backend (5 min)
4. ✅ Test everything (5 min)
5. ✅ Share with users!

### Share Your Platform:

- **Social Media:** "Introducing YourVoice AI - Anonymous mental health support for Rwanda 🇷🇼"
- **NGO Partners:** Send deployment URL and documentation
- **Universities:** Share with counseling centers
- **Health Ministry:** Present for official recognition

---

## 🌟 Success Metrics to Track

After deployment, monitor:
- Daily visitors
- Text vs Voice usage
- Crisis detections
- Language preference (EN vs RW)
- Average session duration
- Conversation completion rate

**Most important:** Lives helped and positive feedback 💚

---

**Ready to change lives? Let's deploy! 🚀**

**Need help deploying? Let me know which hosting option you want to use!**
