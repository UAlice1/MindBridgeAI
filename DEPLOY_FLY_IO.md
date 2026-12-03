# 🚀 Deploy YourVoice to Fly.io

## Why Fly.io?
- Runs both frontend AND backend together
- Better for full-stack apps
- Free tier available
- Fast global deployment

---

## Step 1: Install Fly.io CLI

### On Windows:
```powershell
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

After installation, **close and reopen your terminal**.

---

## Step 2: Sign Up and Login

1. **Sign up** at: https://fly.io/app/sign-up
2. **Login** via CLI:
   ```bash
   fly auth login
   ```
   This will open your browser to authenticate.

---

## Step 3: Create Your App

```bash
fly apps create yourvoice-app
```

---

## Step 4: Set Environment Variables

Add all your secrets (API keys):

```bash
fly secrets set VITE_GROQ_API_KEY="YOUR_GROQ_API_KEY_HERE"

fly secrets set VITE_HUGGINGFACE_API_KEY="YOUR_HUGGINGFACE_TOKEN_HERE"

fly secrets set DATABASE_URL="YOUR_NEON_DATABASE_URL_HERE"

fly secrets set JWT_SECRET="my-super-secure-jwt-secret-key-2024"

fly secrets set NODE_ENV="production"

fly secrets set PORT="8080"
```

**Replace the placeholders with your actual values from the `.env` file!**

---

## Step 5: Deploy!

```bash
fly deploy
```

This will:
- Build your Docker image
- Deploy to Fly.io
- Give you a URL like: `https://yourvoice-app.fly.dev`

**Wait 3-5 minutes for the first deployment.**

---

## Step 6: Check Your App

```bash
fly open
```

This opens your deployed app in the browser!

---

## 🔧 Troubleshooting

### Check Logs:
```bash
fly logs
```

### Check Status:
```bash
fly status
```

### App Not Starting?
```bash
fly logs --app yourvoice-app
```

### Redeploy:
```bash
fly deploy
```

---

## 📊 Monitoring

**View your app dashboard:**
```bash
fly dashboard
```

Or visit: https://fly.io/dashboard

---

## 💰 Cost

- **Free tier**: 3 small VMs
- Your app should fit in the free tier
- No credit card required for free tier

---

## 🎉 You're Done!

Your app is live at: `https://yourvoice-app.fly.dev`

Share this URL with anyone!
