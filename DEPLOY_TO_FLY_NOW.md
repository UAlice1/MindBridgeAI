# 🚀 Deploy MindBridgeAI to Fly.io - Complete Guide

## ✅ Pre-Deployment Checklist

Your app is now configured for Fly.io deployment! Here's what I've fixed:

- ✅ Updated `fly.toml` to use port 8080 (Fly.io standard)
- ✅ Optimized `Dockerfile` for production builds
- ✅ Fixed server port configuration
- ✅ Set up static file serving for SPA

---

## 📋 Prerequisites

1. **Fly.io Account**: Sign up at https://fly.io/app/sign-up
2. **Fly CLI Installed**: Follow instructions below
3. **Environment Variables Ready**: Have your `.env` file handy

---

## Step 1: Install Fly CLI

### Windows (PowerShell):
```powershell
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

**Important**: After installation, close and reopen your terminal!

### Verify Installation:
```bash
fly version
```

---

## Step 2: Authenticate with Fly.io

```bash
fly auth login
```

This will open your browser. Complete the authentication process.

---

## Step 3: Check Your Environment Variables

Before deploying, make sure you have these values from your `.env` file:

- `VITE_GROQ_API_KEY` - Your Groq API key
- `DATABASE_URL` - Your Neon PostgreSQL connection string
- `JWT_SECRET` - A secure random string
- (Optional) `VITE_HUGGINGFACE_API_KEY` - If using HuggingFace

---

## Step 4: Create Fly App (First Time Only)

```bash
fly apps create yourvoice-app
```

**Note**: The app name `yourvoice-app` is already configured in `fly.toml`. If this name is taken, choose a different one and update `fly.toml` accordingly.

---

## Step 5: Set Secrets (Environment Variables)

Run these commands one by one, replacing the placeholder values:

```bash
# Required: Groq API Key
fly secrets set VITE_GROQ_API_KEY="gsk_your_actual_groq_key_here"

# Required: Database URL (from Neon)
fly secrets set DATABASE_URL="postgresql://neondb_owner:your_password@your-host.neon.tech/neondb?sslmode=require"

# Required: JWT Secret (generate a strong random string)
fly secrets set JWT_SECRET="your-super-secure-random-jwt-secret-key"

# Optional: HuggingFace API Key (if using voice features)
fly secrets set VITE_HUGGINGFACE_API_KEY="hf_your_huggingface_token"

# Optional: OpenAI API Key (if using as alternative to Groq)
fly secrets set VITE_OPENAI_API_KEY="sk-your_openai_key"
```

### Verify Secrets:
```bash
fly secrets list
```

---

## Step 6: Configure Database (Neon PostgreSQL)

Make sure your Neon database is set up:

1. Go to https://neon.tech
2. Copy your connection string
3. It should already be set as `DATABASE_URL` in Step 5

The database schema will be initialized during deployment via Prisma.

---

## Step 7: Deploy! 🚀

```bash
fly deploy
```

This will:
- Build your Docker image
- Push to Fly.io
- Run database migrations
- Deploy your app
- Provide a live URL

**First deployment takes 3-5 minutes.**

---

## Step 8: Open Your App

```bash
fly open
```

Your app will be live at: `https://yourvoice-app.fly.dev`

---

## 🔧 Post-Deployment Commands

### View Logs:
```bash
fly logs
```

### Check App Status:
```bash
fly status
```

### View Real-time Logs:
```bash
fly logs -f
```

### SSH into Your App:
```bash
fly ssh console
```

### Open Dashboard:
```bash
fly dashboard
```

---

## 🔄 Updating Your App

After making code changes:

```bash
# 1. Commit your changes (optional but recommended)
git add .
git commit -m "Updated features"

# 2. Redeploy
fly deploy
```

---

## 🐛 Troubleshooting

### App Not Starting?
```bash
fly logs --app yourvoice-app
```

Look for error messages in the logs.

### Database Connection Issues?
Check that your `DATABASE_URL` secret is correctly set:
```bash
fly secrets list
```

If needed, update it:
```bash
fly secrets set DATABASE_URL="your_correct_connection_string"
```

### Build Failures?
Make sure all dependencies are in `package.json`:
```bash
npm install
```

Then redeploy:
```bash
fly deploy
```

### Need to Scale?
```bash
# View current scale
fly scale show

# Scale memory (if needed)
fly scale memory 2048

# Scale to multiple instances
fly scale count 2
```

---

## 💰 Pricing

**Free Tier Includes:**
- 3 shared-cpu-1x VMs with 256MB RAM each
- 160GB outbound data transfer
- No credit card required

Your app configuration uses:
- 1 VM with 1GB RAM (within free tier limits)

---

## 🔐 Security Notes

1. **Never commit `.env` to Git** - it's already in `.gitignore`
2. **Use strong JWT_SECRET** - generate a secure random string
3. **Rotate secrets regularly** - especially in production
4. **Monitor logs** - check for suspicious activity

---

## 📊 Monitoring & Analytics

### Check Health Endpoint:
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

---

## 🌍 Custom Domain (Optional)

To use your own domain:

```bash
# Add certificate
fly certs create yourdomain.com

# Add DNS records as instructed
# Then:
fly certs check yourdomain.com
```

---

## 🎉 Success!

Your MindBridgeAI app is now live on Fly.io!

**Your App URL**: `https://yourvoice-app.fly.dev`

### Next Steps:
1. Test all features on the live app
2. Share the URL with users
3. Monitor logs regularly
4. Set up backups for your database

---

## 📞 Need Help?

- Fly.io Docs: https://fly.io/docs
- Fly.io Community: https://community.fly.io
- Check logs: `fly logs -f`

---

## Quick Reference Card

```bash
# Deploy
fly deploy

# View logs
fly logs -f

# Check status
fly status

# Open app
fly open

# Update secrets
fly secrets set KEY="value"

# Scale
fly scale memory 2048

# SSH
fly ssh console
```

---

**Happy Deploying! 🚀**
