# 🤖 Quick AI Setup Guide

## Step-by-Step: Get Your AI Therapist Working

### **Option A: Use Groq (Recommended)**

#### Why Groq?
- ✅ **Fastest** responses (1-3 seconds)
- ✅ **Free tier** is very generous
- ✅ **Llama 3.3 70B** model (very smart)
- ✅ **Easy setup** (just 1 API key)

#### Steps:
1. **Go to:** https://console.groq.com
2. **Sign up** (use Google or Email)
3. **Click** "API Keys" in left sidebar
4. **Click** "Create API Key" button
5. **Copy** the key (looks like: `gsk_abc123...`)
6. **Open** `.env` file in your project
7. **Replace** this line:
   ```
   VITE_GROQ_API_KEY=your_groq_api_key_here
   ```
   With:
   ```
   VITE_GROQ_API_KEY=gsk_abc123your_actual_key
   ```
8. **Save** the file
9. **Restart** dev server:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```
10. **Test!** Go to chat and talk to AI

---

### **Option B: Use HuggingFace**

#### Why HuggingFace?
- ✅ **Free forever**
- ✅ **Many models** available
- ⚠️ Slower than Groq (5-10 seconds)
- ✅ **Good for testing**

#### Steps:
1. **Go to:** https://huggingface.co/settings/tokens
2. **Sign up** if you don't have account
3. **Click** "New token" button
4. **Name it:** "YourVoice" (any name works)
5. **Set permission:** Read (default)
6. **Click** "Generate token"
7. **Copy** the token (looks like: `hf_abc123...`)
8. **Open** `.env` file in your project
9. **Replace** this line:
   ```
   VITE_HUGGINGFACE_API_KEY=<HUGGINGFACE_API_KEY>
   ```
   With:
   ```
   VITE_HUGGINGFACE_API_KEY=hf_abc123your_actual_token
   ```
10. **Save** the file
11. **Restart** dev server:
    ```bash
    # Stop server (Ctrl+C)
    npm run dev
    ```
12. **Test!** Go to chat and talk to AI

---

### **Option C: Use Both (Best)**

You can set up both and the system will use whichever works:

```env
# In .env file:
VITE_GROQ_API_KEY=gsk_your_groq_key_here
VITE_HUGGINGFACE_API_KEY=hf_your_hf_token_here
```

The app will try Groq first (faster), fallback to HuggingFace if Groq fails.

---

## 🧪 How to Test

### **1. Test Text Chat:**
```
1. Open http://localhost:5173
2. Create account / Login
3. Click "Text Chat" or "Write to the AI"
4. Type: "Hello, how are you?"
5. Wait 1-3 seconds
6. AI should respond!
```

### **2. Test Voice Therapist:**
```
1. Click "Voice Therapist" or "Talk to Amina"
2. Click microphone button
3. Speak: "I feel stressed"
4. AI listens, then responds with voice
5. Avatar's mouth moves when speaking
```

---

## ❌ Troubleshooting

### "AI is not responding"
**Check:**
1. Did you add the API key to `.env`?
2. Did you restart the dev server?
3. Is the API key valid? (Try creating new one)
4. Check browser console (F12) for errors

### "Invalid API key" error
**Solution:**
1. Make sure you copied the FULL key
2. No extra spaces before/after the key
3. Key should start with `gsk_` (Groq) or `hf_` (HuggingFace)
4. Try generating a new key

### "Rate limit exceeded"
**Solution:**
1. Wait a few minutes
2. Free tiers have limits (usually generous)
3. Groq: 30 requests/minute (plenty!)
4. HuggingFace: varies by model

### "Network error"
**Check:**
1. Internet connection working?
2. Firewall not blocking requests?
3. Try different API (Groq vs HuggingFace)

---

## 💡 Pro Tips

### **For Groq:**
- Very fast (1-3 seconds)
- Best for real-time chat
- 30 req/min free tier
- Uses Llama 3.3 70B (smart!)

### **For HuggingFace:**
- Slower (5-10 seconds)
- Many models to choose from
- Unlimited requests (but rate limited)
- Good backup option

### **Best Practice:**
Set up BOTH! Use Groq as primary, HuggingFace as backup:
```typescript
// App tries Groq first
// If Groq fails → tries HuggingFace
// If both fail → shows error
```

---

## 🔐 Security Notes

### **Keep Your Keys Safe:**
- ❌ Never share API keys publicly
- ❌ Never commit `.env` to git (already in .gitignore)
- ❌ Never put keys in frontend code
- ✅ Only in `.env` file
- ✅ Restart server after changing

### **Free Tier Limits:**
- **Groq:** 30 requests/minute, 14,400/day
- **HuggingFace:** Varies by model
- For production, may need paid tier

---

## 📊 Comparison

| Feature | Groq | HuggingFace | OpenAI |
|---------|------|-------------|--------|
| **Speed** | ⚡ Fast (1-3s) | 🐢 Slow (5-10s) | ⚡ Fast (2-4s) |
| **Cost** | 🆓 Free | 🆓 Free | 💰 Paid |
| **Quality** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Setup** | ✅ Easy | ✅ Easy | ✅ Easy |
| **Limits** | 30/min | Varies | Pay per use |

**Recommendation:** Start with **Groq** (fastest & free!)

---

## 🎯 Final Checklist

Before testing, make sure:
- [ ] API key added to `.env` file
- [ ] No spaces or quotes around the key
- [ ] Dev server restarted
- [ ] `.env` file saved
- [ ] Browser refreshed
- [ ] Internet connection working

---

## 🆘 Need More Help?

### **Check these files:**
- `src/service/groq.ts` - Groq integration code
- `src/service/huggingface.ts` - HuggingFace integration
- `src/pages/Ai.tsx` - Chat component

### **Still not working?**
1. Open browser console (F12)
2. Go to "Console" tab
3. Look for red error messages
4. Share the error message for help

---

## 🎉 Success Looks Like:

```
You: "Hello, how are you?"
   ↓ (1-3 seconds)
AI: "Hello! I'm here to support you. 
     How are you feeling today?"
```

**Voice mode:**
```
You: [Speak] "I feel stressed"
   ↓ 
AI: [Avatar responds with voice]
    "I hear you're feeling stressed..."
```

---

**That's it! Now go get your API key and test! 🚀**

**Groq (fastest):** https://console.groq.com  
**HuggingFace (backup):** https://huggingface.co/settings/tokens

---

**Made with ❤️ for YourVoice AI**
