# 🚀 Deploy Your App Now - Quick Guide

## ✅ What You Need (5 minutes to set up)

1. **GitHub account** (free) - https://github.com
2. **Vercel account** (free) - https://vercel.com
3. **Render account** (free) - https://render.com

That's it! No credit card needed for free tiers.

---

## 📋 Deploy in 6 Steps (30 minutes total)

### Step 1: Push to GitHub (5 min)

```bash
# In your project folder
git init
git add .
git commit -m "Initial deployment"

# Create new repository on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/mindbridgeai.git
git branch -M main
git push -u origin main
```

**Don't have GitHub?**
1. Go to https://github.com
2. Sign up (free)
3. Click "New repository"
4. Name: `mindbridgeai`
5. Public or Private
6. Create!

---

### Step 2: Deploy Backend to Render (10 min)

**A. Sign up:**
- Go to: https://render.com
- Click "Get Started"
- Connect GitHub account

**B. Create Web Service:**
1. Dashboard → "New +" → "Web Service"
2. Connect repository: `mindbridgeai`
3. Settings:
   - Name: `mindbridgeai-backend`
   - Build Command: `npm install && npm run build:backend`
   - Start Command: `npm run start:backend`
4. Click "Advanced" → "Add Environment Variable"

**C. Add these environment variables:**
```
DATABASE_URL = postgresql://neondb_owner:npg_tQw6fqY3HGTa@ep-dark-mountain-bd3qiaxv-pooler.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require

JWT_SECRET = your-super-secret-key-12345

NODE_ENV = production

PORT = 3001

FRONTEND_URL = https://TEMP.vercel.app
```

(We'll update `FRONTEND_URL` later)

5. Click "Create Web Service"
6. Wait 5-10 minutes for build
7. **Copy your backend URL!** (like: `https://mindbridgeai-backend.onrender.com`)

---

### Step 3: Deploy Frontend to Vercel (10 min)

**A. Sign up:**
- Go to: https://vercel.com
- Click "Sign Up"
- Connect GitHub account

**B. Import Project:**
1. Dashboard → "Add New..." → "Project"
2. Import `mindbridgeai` repository
3. Framework: Vite (auto-detected)
4. Click "Environment Variables"

**C. Add these:**
```
VITE_GROQ_API_KEY = your_groq_api_key_here

VITE_HUGGINGFACE_API_KEY = your_huggingface_token_here

VITE_API_URL = https://YOUR-BACKEND-URL.onrender.com/api
```

**Replace `YOUR-BACKEND-URL` with the URL from Step 2!**

5. Click "Deploy"
6. Wait 2-3 minutes
7. **Copy your frontend URL!** (like: `https://mindbridgeai.vercel.app`)

---

### Step 4: Update Backend with Frontend URL (2 min)

1. Go back to Render dashboard
2. Find your backend service
3. Click "Environment"
4. Find `FRONTEND_URL`
5. Click "Edit"
6. Change to your Vercel URL: `https://mindbridgeai.vercel.app`
7. Click "Save Changes"

Backend will redeploy automatically (2-3 minutes).

---

### Step 5: Test Your Deployed App! (3 min)

**Test Backend:**
Visit: `https://your-backend.onrender.com/health`

Should show:
```json
{"status":"ok","timestamp":"...","service":"YourVoice API"}
```

**Test Frontend:**
1. Visit: `https://your-app.vercel.app`
2. Click "Start Anonymously"
3. Try AI chat
4. Send: "I feel stressed"
5. Check if AI responds!

**Check Console (F12):**
- Look for errors
- Verify API calls working

---

### Step 6: Share Your App! 🎉

Your app is now LIVE and accessible to anyone!

**URLs to share:**
- Main app: `https://your-app.vercel.app`
- Staff login: `https://your-app.vercel.app/staff/login`

---

## 🐛 Quick Troubleshooting

### Backend not responding?

**Check Render logs:**
1. Render dashboard → Your service → "Logs"
2. Look for errors

**Common issue:** First request takes 30 seconds (free tier wakes up from sleep)

**Fix:** Just wait 30 seconds, then try again. Or upgrade to paid ($7/month) for instant response.

---

### Frontend can't connect to backend?

**Check:**
1. Is `VITE_API_URL` correct in Vercel?
2. Does it end with `/api`?
3. Is backend URL correct?

**Fix:**
1. Vercel → Your project → Settings → Environment Variables
2. Update `VITE_API_URL`
3. Redeploy: Deployments → ⋯ → "Redeploy"

---

### AI not working?

**Check browser console (F12):**

**If you see:**
```
❌ MISSING API keys
```

**Fix:**
1. Vercel → Settings → Environment Variables
2. Make sure both AI keys are there
3. Redeploy

---

### CORS errors?

**Check backend logs for:**
```
CORS error: origin not allowed
```

**Fix:**
Add this to `server/index.ts`:
```typescript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-app.vercel.app',
    'https://*.vercel.app'
  ],
  credentials: true
}));
```

Then push to GitHub (auto-redeploys).

---

## 🔄 How to Update After Deployment

**It's automatic!**

```bash
# Make changes to your code
# Then:
git add .
git commit -m "Updated AI prompts"
git push

# Both Vercel and Render will auto-deploy!
# Wait 2-5 minutes
```

No manual deployment needed! 🎉

---

## 💰 Cost

**FREE tier includes:**
- ✅ Vercel: Unlimited deployments, 100GB bandwidth
- ✅ Render: 750 hours/month (enough for one app)
- ✅ Neon: 10GB database storage

**Only limitation:**
- Render backend sleeps after 15 min inactivity
- Takes ~30 seconds to wake up on first request
- Then responds instantly

**To fix sleep issue:** Upgrade Render to $7/month

---

## 📱 Mobile & Desktop

Your app works on:
- ✅ All mobile phones (iOS, Android)
- ✅ All tablets
- ✅ All desktop browsers
- ✅ Progressive Web App (can be installed)

---

## 🌐 Custom Domain (Optional)

Want `yourvoice.rw` instead of `mindbridgeai.vercel.app`?

1. Buy domain ($10-15/year)
2. Vercel → Settings → Domains → Add domain
3. Follow DNS instructions
4. Done!

---

## ✅ Deployment Checklist

Before you start:
- [ ] Code pushed to GitHub
- [ ] GitHub account created
- [ ] Render account created
- [ ] Vercel account created

Deploy backend:
- [ ] Created Render web service
- [ ] Added environment variables
- [ ] Backend deployed successfully
- [ ] Copied backend URL

Deploy frontend:
- [ ] Imported project to Vercel
- [ ] Added environment variables
- [ ] Used correct backend URL
- [ ] Frontend deployed successfully
- [ ] Copied frontend URL

Finalize:
- [ ] Updated backend FRONTEND_URL
- [ ] Tested backend health endpoint
- [ ] Tested frontend loads
- [ ] Tested AI chat works
- [ ] Checked for console errors

---

## 🎉 You're Live!

**Your mental health AI platform is now accessible worldwide!**

**Next steps:**
1. Test thoroughly
2. Share with beta users
3. Gather feedback
4. Iterate and improve

**URLs:**
- Production app: `https://your-app.vercel.app`
- Backend API: `https://your-backend.onrender.com`
- Database: Neon (already hosted)

---

## 📞 Need Help?

**Stuck on a step?** Tell me:
1. Which step you're on
2. What error you're seeing
3. Screenshot if possible

**Common questions:**
- "Can I use a different hosting service?" → Yes! See DEPLOYMENT_GUIDE.md
- "How much does it cost?" → FREE for basic usage
- "Can I add a custom domain?" → Yes! Vercel supports this
- "How do I update my app?" → Just push to GitHub!

---

**Ready to deploy?** Start with Step 1! 🚀
