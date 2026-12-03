# ⚡ Fly.io Quick Start - Deploy in 20 Minutes!

## ✅ What's Ready

I've prepared everything you need:
- ✅ `Dockerfile` - Build configuration
- ✅ `.dockerignore` - Files to exclude
- ✅ Updated `server/index.ts` - Serves frontend + backend
- ✅ Deployment guide - Complete instructions

---

## 🚀 Deploy Now (6 Steps)

### Step 1: Install Fly.io CLI (2 min)

**Windows PowerShell (Run as Administrator):**
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

**Verify:**
```bash
fly version
```

---

### Step 2: Sign Up (3 min)

```bash
fly auth signup
```

- Opens browser
- Enter email
- Verify email
- Add credit card (won't charge on free tier)

---

### Step 3: Initialize App (2 min)

```bash
fly launch
```

**Choose:**
- App name: `mindbridgeai` (or leave blank)
- Region: **Johannesburg, South Africa** (closest to Rwanda!)
- PostgreSQL? **No** (using Neon)
- Redis? **No**
- Deploy now? **No** (we'll set secrets first)

---

### Step 4: Set Secrets (3 min)

```bash
# Database
fly secrets set DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"

# JWT
fly secrets set JWT_SECRET="your-super-secret-key-12345"

# AI Keys
fly secrets set VITE_GROQ_API_KEY="your_groq_api_key_here"

fly secrets set VITE_HUGGINGFACE_API_KEY="your_huggingface_token_here"
```

---

### Step 5: Deploy! (8 min)

```bash
fly deploy
```

Wait while it:
- Builds Docker image
- Pushes to registry
- Creates VM
- Starts app

**First deploy takes ~8 minutes.**

---

### Step 6: Open Your App! (1 min)

```bash
fly open
```

**Your app is live!** 🎉

URL: `https://mindbridgeai.fly.dev`

---

## ✅ Test Your Deployment

### 1. Check Health:
```bash
fly status
```

### 2. Visit Health Endpoint:
`https://mindbridgeai.fly.dev/health`

Should show:
```json
{"status":"ok","timestamp":"...","service":"YourVoice API"}
```

### 3. Test Frontend:
- Visit: `https://mindbridgeai.fly.dev`
- Click "Start Anonymously"
- Try AI chat!

### 4. Check Logs:
```bash
fly logs
```

---

## 🔄 Update Your App

**Super simple:**

```bash
# Make changes to code
# Then:
fly deploy
```

That's it! No git needed!

---

## 💰 Free Tier

**What you get FREE:**
- ✅ 3 VMs (256MB each)
- ✅ 160GB transfer/month
- ✅ Automatic HTTPS
- ✅ Global CDN

**Your app uses: 1 VM** ✅

**Cost: $0/month** 🎉

---

## 🌍 Deploy Closer to Users

```bash
# Add more regions
fly regions add jnb  # Johannesburg (default)
fly regions add ams  # Amsterdam
fly regions add fra  # Frankfurt

# List regions
fly regions list
```

---

## 📊 Monitoring

**View logs:**
```bash
fly logs
```

**Live logs:**
```bash
fly logs -f
```

**Dashboard:**
```bash
fly dashboard
```

---

## 🐛 Troubleshooting

### App not starting?

**Check logs:**
```bash
fly logs
```

### Build failing?

**Test locally:**
```bash
docker build -t test .
docker run -p 8080:8080 test
```

### Need to SSH in?

```bash
fly ssh console
```

---

## 🆘 Common Issues

### Issue 1: "No healthy checks"

**Cause:** App not binding to 0.0.0.0:8080

**Check:** `server/index.ts` should have:
```typescript
app.listen(PORT, '0.0.0.0', () => {
  // ...
});
```

**Fix:** Already done! ✅

---

### Issue 2: Database connection failed

**Check secrets:**
```bash
fly secrets list
```

**Make sure DATABASE_URL is there!**

---

### Issue 3: Frontend 404

**Check:** Is `NODE_ENV=production` set?

**Check logs:**
```bash
fly logs | grep "Serving static"
```

---

## 🎉 You're Live!

**Your URLs:**
- App: `https://mindbridgeai.fly.dev`
- Health: `https://mindbridgeai.fly.dev/health`
- Staff: `https://mindbridgeai.fly.dev/staff/login`

**Share with users!** 🚀

---

## 📝 Useful Commands

```bash
fly status          # Check if running
fly logs            # View logs
fly logs -f         # Follow logs
fly ssh console     # SSH into VM
fly dashboard       # Open dashboard
fly open            # Open app in browser
fly apps list       # List your apps
fly regions list    # List all regions
fly scale count 2   # Add more VMs
```

---

## 🌐 Custom Domain (Optional)

```bash
# Add domain
fly certs add yourvoice.rw

# Check DNS settings
fly certs show yourvoice.rw
```

Then update DNS at your registrar.

---

## ✅ Deployment Checklist

Setup:
- [ ] Fly CLI installed
- [ ] Fly account created
- [ ] Credit card added

Deploy:
- [ ] `fly launch` completed
- [ ] Secrets set (DATABASE_URL, JWT_SECRET, API keys)
- [ ] `fly deploy` successful

Test:
- [ ] Health endpoint responds
- [ ] Frontend loads
- [ ] AI chat works
- [ ] No errors in logs

---

## 📖 Full Guide

**Need more details?** See: `DEPLOY_FLY_IO.md`

---

**Ready to deploy?** Run `fly launch` now! 🚀
