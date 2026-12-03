# Test Your AI - Quick Guide

## 🚀 Start Testing

Your AI is now fixed and ready to test! Follow these steps:

### Step 1: Open the App

The dev server should already be running at: http://localhost:5173/

If not, start it:
```bash
npm run dev
```

### Step 2: Open Browser Console

Press **F12** to open Developer Tools, then click the **Console** tab.

You'll see logs like:
- 💬 = User message sent
- 🤖 = AI service being called
- ✅ = Success
- ❌ = Error
- ⚠️ = Warning
- 🚫 = Off-topic detected

### Step 3: Test Mental Health Conversations

Go to the AI Chat page and try these:

**Test 1: Basic Emotion**
```
Type: "I feel sad and lonely"
Expected: AI should respond with empathy and ask follow-up questions
Console: 💬 → 🤖 → ✅
```

**Test 2: Relationship Issue**
```
Type: "My boyfriend broke up with me and I'm heartbroken"
Expected: AI should understand the breakup context and provide support
Console: 💬 → 🤖 → ✅
```

**Test 3: Stress/Anxiety**
```
Type: "I'm so stressed about school and can't sleep"
Expected: AI should acknowledge stress and offer coping strategies
Console: 💬 → 🤖 → ✅
```

**Test 4: Kinyarwanda (if you speak it)**
```
Type: "Ndi na agahinda kandi ndi wenyine"
Expected: AI should respond in Kinyarwanda
Console: 💬 → 🤖 → ✅
```

### Step 4: Test Off-Topic Detection

**Test 5: Programming Question**
```
Type: "how do I code in Python?"
Expected: "I'm sorry, but I'm specifically designed to help with mental health..."
Console: 🚫 Off-topic message detected
```

**Test 6: Math Question**
```
Type: "what is 5 + 5?"
Expected: Redirected to mental health focus
Console: 🚫 Off-topic message detected
```

### Step 5: Test Voice (Optional)

Go to "Talk to Amina" page:
1. Click microphone button
2. Allow microphone access
3. Say: "I'm feeling anxious"
4. AI should respond by voice

**Console logs:**
```
🎤 Voice input: I'm feeling anxious
🤖 Trying HuggingFace AI...
✅ Voice AI response: I hear that...
```

## 📊 What You Should See

### Good Response Example

**Browser Display:**
```
You: I broke up with my boyfriend
AI: I'm so sorry you're going through this breakup. 
    Heartbreak is incredibly painful, and it's completely 
    normal to feel devastated right now. How long were 
    you together, and when did this happen?
```

**Console:**
```
💬 Requesting AI response for: I broke up with my boyfriend
🤖 Trying HuggingFace AI...
🤖 Calling HuggingFace API with message: I broke up with my boyfriend
✅ HuggingFace API response received: {...}
✅ AI response generated successfully
✅ AI response received: I'm so sorry you're going through...
```

### First-Time HuggingFace Load

**You might see:**
```
⏳ HuggingFace model loading, trying Groq instead...
⚠️ HuggingFace failed, trying Groq...
🚀 Trying Groq AI...
✅ Groq response successful
```

This is **NORMAL** for the first request! HuggingFace models take 20-60 seconds to "wake up". After the first request, they're faster.

## ❌ Common Issues & Fixes

### Issue 1: "API_KEY_INVALID"

**Console shows:**
```
❌ Groq API error: API_KEY_INVALID
```

**Fix:**
1. Check `.env` file
2. Make sure API keys are correct
3. Restart dev server: `Ctrl+C` then `npm run dev`

### Issue 2: Rate Limit

**Console shows:**
```
❌ RATE_LIMITED:60
```

**Fix:**
Wait 1 minute. Free tiers have limits:
- HuggingFace: ~1000 requests/month
- Groq: ~30 requests/minute

### Issue 3: Generic Responses

**AI says:** "Thank you for telling me. What part of this feels heaviest right now?"

**This means:** All AI services failed, using basic fallback.

**Fix:**
1. Check browser console for errors
2. Verify both API keys in `.env`
3. Check internet connection
4. Try again in 1 minute

## ✅ Success Checklist

- [ ] AI responds to actual user input (not generic greetings)
- [ ] AI understands context (remembers what user said)
- [ ] AI asks relevant follow-up questions
- [ ] Off-topic questions are redirected politely
- [ ] Console logs show API calls working
- [ ] No red errors in console
- [ ] Voice mode also works (if testing voice)

## 🔧 If Still Not Working

1. **Check `.env` file has both keys:**
   ```
   VITE_GROQ_API_KEY=your_groq_api_key_here
   VITE_HUGGINGFACE_API_KEY=your_huggingface_token_here
   ```

2. **Restart dev server:**
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

3. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear "Cached images and files"
   - Reload page (Ctrl+R)

4. **Check console for specific errors:**
   - Take screenshot of console
   - Share error messages

## 📝 Report Back

After testing, let me know:
1. ✅ What works well
2. ❌ What doesn't work
3. 📸 Screenshots of console logs (if issues)
4. 💬 Example conversations you tried

---

**Ready to test!** Open http://localhost:5173/ and try the AI chat! 🚀
