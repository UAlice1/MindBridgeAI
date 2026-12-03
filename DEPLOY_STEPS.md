# 🚀 Deploy MindBridgeAI to Fly.io - Step by Step

## Current Status
✅ Fly CLI is installed  
✅ Configuration files ready  
✅ Dockerfile optimized  
⏳ Authentication needed  
⏳ Secrets to be set  
⏳ Ready to deploy  

---

## 🎯 Quick Start (3 Commands)

```bash
# 1. Login to Fly.io
fly auth login

# 2. Set secrets (run PowerShell script)
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1

# 3. Deploy!
fly deploy
```

---

## 📝 Detailed Steps

### Step 1: Authenticate with Fly.io

Open PowerShell/Command Prompt in this folder and run:

```bash
fly auth login
```

This will:
- Open your browser
- Ask you to sign in or sign up
- Authenticate your CLI

**Note:** If you don't have a Fly.io account, sign up at https://fly.io/app/sign-up (it's free!)

---

### Step 2: Verify Your .env File

Make sure your `.env` file has these values set:

```env
VITE_GROQ_API_KEY=gsk_xxxxxxxxxxxxx
DATABASE_URL=postgresql://neondb_owner:xxx@ep-xxx.neon.tech/neondb?sslmode=require
JWT_SECRET=your-secure-random-string-here
```

**Don't have these?**
- **Groq API Key**: Get from https://console.groq.com
- **Database URL**: Get from https://neon.tech
- **JWT Secret**: Generate a random string (at least 32 characters)

---

### Step 3: Set Secrets on Fly.io

#### Option A: Automated (PowerShell Script) - RECOMMENDED

```powershell
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1
```

This script will:
- Read your `.env` file
- Show you what it found (masked)
- Ask for confirmation
- Set all secrets on Fly.io automatically

#### Option B: Manual

Run these commands one by one (replace with your actual values):

```bash
fly secrets set VITE_GROQ_API_KEY="gsk_your_actual_key"
fly secrets set DATABASE_URL="postgresql://your_connection_string"
fly secrets set JWT_SECRET="your-jwt-secret"
```

**Optional secrets** (if you're using these features):
```bash
fly secrets set VITE_HUGGINGFACE_API_KEY="hf_your_token"
fly secrets set VITE_OPENAI_API_KEY="sk-your_key"
```

**Verify secrets were set:**
```bash
fly secrets list
```

---

### Step 4: Create Your App (First Time Only)

```bash
fly apps create yourvoice-app
```

**If the name is taken**, choose a different name and update `fly.toml`:
```bash
fly apps create mindbridge-ai-123
```

Then edit `fly.toml` and change the first line to:
```toml
app = "mindbridge-ai-123"
```

---

### Step 5: Deploy! 🚀

```bash
fly deploy
```

**What happens:**
1. Builds your Docker image (3-5 minutes first time)
2. Pushes to Fly.io
3. Runs database migrations
4. Starts your app
5. Gives you a live URL

**Watch the deployment:**
The terminal will show real-time progress. Wait for "✓ Deployment successful!"

---

### Step 6: Open Your App

```bash
fly open
```

Your app will open in the browser at: `https://yourvoice-app.fly.dev`

---

## ✅ Verify Deployment

### 1. Check Health Endpoint

```bash
curl https://yourvoice-app.fly.dev/health
```

Should return:
```json
{
  "status": "ok",
  "timestamp": "2024-12-02T...",
  "service": "YourVoice API"
}
```

### 2. View Logs

```bash
fly logs
```

Look for:
- `🚀 Server running on http://localhost:8080`
- `🗄️ Database: Connected`

### 3. Check Status

```bash
fly status
```

Should show:
- Status: `running`
- Health: `healthy`

---

## 🔄 Making Updates

After changing your code:

```bash
# 1. (Optional) Commit changes
git add .
git commit -m "Updated features"

# 2. Redeploy
fly deploy

# 3. Check logs
fly logs -f
```

---

## 🐛 Troubleshooting

### Deployment Failed?

**Check logs:**
```bash
fly logs --app yourvoice-app
```

**Common issues:**

1. **Build error**: Missing dependencies
   ```bash
   npm install
   fly deploy
   ```

2. **Database error**: Wrong DATABASE_URL
   ```bash
   fly secrets set DATABASE_URL="correct_url"
   fly deploy
   ```

3. **Port error**: Should be 8080 (already configured)

4. **Out of memory**: Increase VM memory
   ```bash
   fly scale memory 2048
   ```

### App Not Responding?

```bash
# Check if app is running
fly status

# Restart app
fly apps restart yourvoice-app

# View real-time logs
fly logs -f
```

### Need to Update a Secret?

```bash
fly secrets set KEY="new_value"
# App will automatically restart
```

### Want to Test Locally First?

```bash
# Build and test locally
npm run build
npm run build:backend
npm run start:backend
```

Then visit `http://localhost:8080`

---

## 📊 Monitoring

### Real-time Logs
```bash
fly logs -f
```

### App Dashboard
```bash
fly dashboard
```

Or visit: https://fly.io/dashboard/yourvoice-app

### SSH into App
```bash
fly ssh console
```

---

## 💰 Pricing

**Free Tier:**
- 3 shared-cpu-1x VMs (256MB RAM each)
- 160GB bandwidth/month
- Automatic sleep after inactivity

**Your Config:**
- 1 VM with 1GB RAM
- Auto-sleep enabled (saves resources)
- **Stays within free tier!**

---

## 🎉 Success Checklist

- [ ] Authenticated with Fly.io
- [ ] Secrets set (verified with `fly secrets list`)
- [ ] App created (`fly apps list`)
- [ ] Deployment successful
- [ ] Health endpoint returns OK
- [ ] App opens in browser
- [ ] Can create account and login
- [ ] AI chat works

---

## 🔗 Important URLs

- **Your App**: https://yourvoice-app.fly.dev
- **Fly Dashboard**: https://fly.io/dashboard
- **Fly Docs**: https://fly.io/docs
- **Community**: https://community.fly.io

---

## 📞 Quick Reference

```bash
# Deploy
fly deploy

# Logs
fly logs -f

# Status
fly status

# Open app
fly open

# Secrets
fly secrets list
fly secrets set KEY="value"

# Scale
fly scale memory 2048
fly scale count 2

# Restart
fly apps restart yourvoice-app

# SSH
fly ssh console

# Dashboard
fly dashboard
```

---

## 🎯 Next Steps After Deployment

1. **Test all features** on the live app
2. **Share the URL** with testers
3. **Monitor logs** for errors
4. **Set up custom domain** (optional)
5. **Configure backups** for database

---

## 🛟 Need Help?

**Check deployment guide:**
```bash
# Read the full guide
notepad DEPLOY_TO_FLY_NOW.md
```

**Get support:**
- Fly.io Community: https://community.fly.io
- Fly.io Docs: https://fly.io/docs
- Check logs: `fly logs -f`

---

**Ready to deploy? Start with Step 1!** 🚀
