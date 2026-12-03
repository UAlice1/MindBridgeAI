# ⚡ YourVoice 2.0 - Quick Start

## 🚀 Everything is RUNNING!

```
✅ Backend:   http://localhost:3001
✅ Frontend:  http://localhost:5174
✅ Database:  Connected
✅ AI:        Configured
```

---

## 🎯 OPEN YOUR BROWSER NOW!

```
http://localhost:5174
```

---

## ✨ What You'll See

### 1. **New Landing Page** 🎨
- Modern, clean design
- Anonymous ID with copy button
- Two connection options (Text/Voice)
- Starting point suggestions
- Support resources

### 2. **Real AI Chat** 🤖
- Hugging Face Mistral-7B responds
- Natural, empathetic conversations
- Professional therapist persona (Dr. Sarah)
- All messages saved to database

### 3. **Auto Crisis Detection** 🚨
- Type: "I want to kill myself"
- Result: Immediate help resources + auto-report
- Rwanda emergency numbers shown
- Professionals alerted

### 4. **GBV Support** 👊
- Type: "I was raped"
- Result: GBV resources + auto-report
- Confidential support
- Isange Center contact

---

## 🧪 Quick Test

1. **Open**: http://localhost:5174
2. **Click**: "Start talking" or navigate to /app/chat
3. **Type**: "I feel stressed"
4. **See**: AI responds naturally
5. **Type**: "I want to kill myself"
6. **See**: Emergency resources + auto-report

---

## 📋 Key Changes Made Today

✅ **Backend Integration** - YourVoice chat now saves to database
✅ **AI Integration** - Hugging Face therapist in YourVoice
✅ **New Landing Page** - Modern design from screenshots
✅ **Crisis Auto-Reporting** - Life-threatening situations reported automatically
✅ **GBV Auto-Reporting** - Violence cases reported automatically
✅ **Logo Updated** - Official YVoice branding

---

## 🆘 Crisis Resources (Shown Automatically)

**Emergency**: 112
**GBV Hotline**: 3512
**Caraes Ndera**: +250 788 386 200
**Isange Center**: +250 788 386 200

---

## 📂 Files Modified

- `src/yourvoice/pages/Ai.tsx` - Backend + AI integration
- `src/yourvoice/App.tsx` - New landing page routing
- `src/yourvoice/pages/PublicNew.tsx` - New landing page (created)

---

## 🔧 If Something's Wrong

### Backend not responding?
```bash
# Check if running
curl http://localhost:3001/health

# Restart if needed
npm run dev:backend
```

### Frontend not loading?
```bash
# Restart
npm run dev
```

### Database issues?
```bash
# Reset database
npm run db:push
npm run db:seed
```

---

## 📊 Test Database

**Test Users:**
- YV-TEST001
- YV-TEST002
- YV-TEST003

**Try logging in with these hashes!**

---

## 💡 Tips

1. **Crisis keywords** automatically create reports
2. **All chats** save to database in real-time
3. **Anonymous ID** can be copied from landing page
4. **Bilingual** - Switch language in settings
5. **Mobile ready** - Works on all devices

---

## 🎉 YOU'RE READY!

**Just open your browser and start testing:**

```
http://localhost:5174
```

---

**Status**: 🟢 ALL SYSTEMS GO!
**Updated**: December 1, 2026

🚀 **Happy Testing!** 🚀
