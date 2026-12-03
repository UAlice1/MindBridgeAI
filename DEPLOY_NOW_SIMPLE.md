# 🚀 Deploy MindBridgeAI to Fly.io - 3 Commands

## Status: Configuration Complete ✅

Your app is **ready to deploy**! All configuration files have been optimized.

---

## Three Simple Steps

### 1️⃣ Login to Fly.io
```bash
fly auth login
```
*This opens your browser. Sign in or create a free account.*

---

### 2️⃣ Set Your Secrets
```powershell
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1
```
*This reads your .env file and sets all secrets automatically.*

---

### 3️⃣ Deploy!
```bash
fly deploy
```
*Wait 3-5 minutes. Your app will be live!*

---

## That's It! 🎉

After deployment:

**Open your app:**
```bash
fly open
```

**Your URL:**
```
https://yourvoice-app.fly.dev
```

---

## Need Help?

**View detailed guide:**
```bash
notepad DEPLOY_STEPS.md
```

**Check logs:**
```bash
fly logs -f
```

---

## What Was Fixed?

✅ Port configuration (8080)  
✅ Docker multi-stage build  
✅ Static file serving  
✅ Environment variables  
✅ Health endpoints  
✅ Auto-sleep for free tier  

---

## Quick Reference

| Command | Purpose |
|---------|---------|
| `fly deploy` | Deploy your app |
| `fly logs` | View logs |
| `fly open` | Open in browser |
| `fly status` | Check status |
| `fly secrets list` | View secrets |

---

## Ready?

Open PowerShell/Command Prompt in this folder and run:

```bash
fly auth login
powershell -ExecutionPolicy Bypass -File Set-FlySecrets.ps1
fly deploy
```

**Good luck! 🚀**
