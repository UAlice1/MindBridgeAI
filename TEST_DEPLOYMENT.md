# 🧪 Testing Your Deployed App

## 🌐 Your Live App
**URL:** https://yourvoice-app.fly.dev/

---

## ✅ What to Test

### 1. **Homepage Loads**
- [ ] Visit https://yourvoice-app.fly.dev/
- [ ] Should see the YourVoice landing page
- [ ] Logo and design should load correctly

### 2. **Check API Keys (Console)**
- [ ] Open browser DevTools (F12)
- [ ] Go to Console tab
- [ ] Look for: `✅ VITE_GROQ_API_KEY loaded: gsk_CqwQxo...`
- [ ] Should NOT see: `❌ VITE_GROQ_API_KEY is missing!`

### 3. **Test AI Chat**
- [ ] Click "Get Started" or navigate to AI chat
- [ ] Sign up / Sign in (or use anonymous mode if enabled)
- [ ] Send a test message: "Hello, I'm feeling stressed"
- [ ] AI should respond (not show API key error)

### 4. **Test Authentication**
- [ ] Try signing up with new account
- [ ] Try logging in with existing account
- [ ] Check if JWT tokens work

### 5. **Test Database Connection**
- [ ] Check if conversations save
- [ ] Check if user data persists after logout/login

### 6. **Backend Health Check**
Visit: https://yourvoice-app.fly.dev/health

Should see:
```json
{
  "status": "ok",
  "timestamp": "2026-12-03T...",
  "service": "YourVoice API"
}
```

---

## 🐛 Common Issues & Fixes

### Issue: "Missing credentials" error
**Fix:** The API key wasn't included in build. Run deployment again.

### Issue: 404 on pages
**Fix:** Check server logs: `fly logs -a yourvoice-app`

### Issue: Database errors
**Fix:** Verify DATABASE_URL secret is set:
```bash
fly secrets list -a yourvoice-app
```

### Issue: App not loading
**Fix:** Check if machines are running:
```bash
fly status -a yourvoice-app
```

---

## 📊 Monitoring Commands

```bash
# View real-time logs
fly logs -a yourvoice-app

# Check app status
fly status -a yourvoice-app

# Check secrets (names only, not values)
fly secrets list -a yourvoice-app

# SSH into the machine
fly ssh console -a yourvoice-app

# Restart the app
fly apps restart yourvoice-app
```

---

## 🔄 Deploying New Changes

1. Make your code changes locally
2. Test locally: `npm run dev:all`
3. Deploy to Fly.io:
   ```bash
   deploy-now.bat
   ```
   OR
   ```bash
   fly deploy --build-arg VITE_GROQ_API_KEY="<GROQ_API_KEY>" --build-arg VITE_HUGGINGFACE_API_KEY="<HUGGINGFACE_API_KEY>" -a yourvoice-app
   ```

---

## 🎉 Your App is Live!

**Production URL:** https://yourvoice-app.fly.dev/

Share this link with:
- ✅ Users for testing
- ✅ Clients for demo
- ✅ Team members for feedback

**Note:** Fly.io free tier may auto-stop machines when idle. First visit after idle time may take 5-10 seconds to wake up.
