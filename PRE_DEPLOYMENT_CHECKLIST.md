# ✅ Pre-Deployment Checklist for Fly.io

## Status: Ready to Deploy! 🚀

### Configuration Files - ✅ ALL SET

| File | Status | Notes |
|------|--------|-------|
| `fly.toml` | ✅ Configured | Port 8080, region iad, 1GB RAM |
| `Dockerfile` | ✅ Optimized | Multi-stage build, production ready |
| `.dockerignore` | ✅ Ready | Excludes unnecessary files |
| `server/index.ts` | ✅ Fixed | Port 8080, static serving enabled |
| `package.json` | ✅ Ready | All build scripts configured |

---

## Required Steps Before Deployment

### 1. ✅ Fly CLI Installed
```bash
✓ Location: C:\Users\hp\.fly\bin\fly.exe
```

### 2. ⏳ Authentication
**Action needed:**
```bash
fly auth login
```

### 3. ⏳ Environment Variables Ready

Check your `.env` file has these:

**Required:**
- [ ] `VITE_GROQ_API_KEY` - Your Groq API key
- [ ] `DATABASE_URL` - Neon PostgreSQL connection string
- [ ] `JWT_SECRET` - Secure random string (32+ chars)

**Optional:**
- [ ] `VITE_HUGGINGFACE_API_KEY` - For voice features
- [ ] `VITE_OPENAI_API_KEY` - Alternative to Groq

### 4. ⏳ Set Secrets on Fly.io

**Easy way (PowerShell):**
```bash
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1
```

**Manual way:**
```bash
fly secrets set VITE_GROQ_API_KEY="your_key"
fly secrets set DATABASE_URL="your_db_url"
fly secrets set JWT_SECRET="your_secret"
```

**Verify:**
```bash
fly secrets list
```

### 5. ⏳ Create App (First Time)
```bash
fly apps create yourvoice-app
```

### 6. ⏳ Deploy
```bash
fly deploy
```

---

## Post-Deployment Verification

After deployment completes:

### 1. Check Health
```bash
curl https://yourvoice-app.fly.dev/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "...",
  "service": "YourVoice API"
}
```

### 2. View Logs
```bash
fly logs
```

Look for:
- ✅ `🚀 Server running on http://localhost:8080`
- ✅ `🗄️ Database: Connected`

### 3. Open App
```bash
fly open
```

Should open: `https://yourvoice-app.fly.dev`

### 4. Test Features
- [ ] Homepage loads
- [ ] Can create anonymous account
- [ ] Can login
- [ ] AI chat responds
- [ ] Navigation works
- [ ] Crisis resources accessible

---

## Common Deployment Issues & Fixes

### Issue: "app name already taken"
**Fix:**
```bash
# Try a different name
fly apps create mindbridge-ai-[random-number]

# Update fly.toml
# Change line 1 to: app = "your-new-name"
```

### Issue: Build fails
**Fix:**
```bash
# Ensure dependencies are installed
npm install

# Try deployment again
fly deploy
```

### Issue: Database connection fails
**Fix:**
```bash
# Verify DATABASE_URL is correct
fly secrets list

# Update if needed
fly secrets set DATABASE_URL="correct_url"
```

### Issue: App crashes on start
**Fix:**
```bash
# Check logs
fly logs

# Common causes:
# - Missing environment variable
# - Database connection issue
# - Port mismatch (should be 8080)
```

### Issue: Out of memory
**Fix:**
```bash
# Increase VM memory
fly scale memory 2048

# Or reduce memory usage in code
```

---

## Deployment Timeline

**Expected Duration:** 5-7 minutes

| Step | Duration | Action |
|------|----------|--------|
| Authentication | 1 min | `fly auth login` |
| Set secrets | 1 min | Run PowerShell script |
| Create app | 10 sec | `fly apps create` |
| **Deploy** | 3-5 min | `fly deploy` |
| Verification | 30 sec | Test health endpoint |

---

## Resource Usage

### Free Tier Limits:
- 3 VMs × 256MB RAM
- 160GB bandwidth/month
- Automatic sleep when idle

### Your Configuration:
- 1 VM × 1GB RAM
- Auto-sleep: Enabled
- Region: US East (IAD)

**Cost:** $0/month (within free tier)

---

## Security Checklist

- [x] `.env` file in `.gitignore`
- [x] Secrets managed via `fly secrets`
- [x] HTTPS enforced (fly.toml)
- [x] CORS configured
- [x] JWT authentication enabled
- [ ] Strong JWT_SECRET set (check yours!)
- [ ] Database has SSL enabled

---

## Files Created for You

| File | Purpose |
|------|---------|
| `DEPLOY_STEPS.md` | Step-by-step deployment guide |
| `DEPLOY_TO_FLY_NOW.md` | Comprehensive Fly.io guide |
| `Set-FlySecrets.ps1` | Automated secret setup |
| `deploy-fly.bat` | Automated deployment script |
| `PRE_DEPLOYMENT_CHECKLIST.md` | This file |

---

## Quick Deploy Commands

```bash
# Step 1: Login
fly auth login

# Step 2: Set secrets (automated)
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1

# Step 3: Deploy
fly deploy

# Step 4: Open app
fly open
```

---

## Ready to Deploy?

If all checkboxes above are marked, run:

```bash
fly auth login
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1
fly deploy
```

**Good luck! 🚀**

---

## Support

- 📖 Full guide: `DEPLOY_STEPS.md`
- 🔧 Troubleshooting: `DEPLOY_TO_FLY_NOW.md`
- 🌐 Fly.io Docs: https://fly.io/docs
- 💬 Community: https://community.fly.io

---

**Last Updated:** December 2, 2024  
**Configuration Status:** ✅ Ready  
**Next Action:** Run `fly auth login`
