# 🔧 Debug AI - Find Out Why Responses Are Hardcoded

## Problem

You're seeing hardcoded/generic responses instead of real AI responses.

## Solution: Use Debug Panel

I've created a debug panel to test each AI service individually.

### Step 1: Open Debug Panel

Go to: **http://localhost:5173/app/debug-ai**

You'll see a screen with 5 buttons:
1. Check Env Vars
2. Test HuggingFace
3. Test Groq
4. Test Smart AI
5. Test Off-Topic

### Step 2: Run Tests in Order

**Test 1: Check Env Vars**
- Click "Check Env Vars" button
- Look at the output

**Expected:**
```
VITE_GROQ_API_KEY: EXISTS (length: 56)
VITE_HUGGINGFACE_API_KEY: EXISTS (length: 37)
HuggingFace configured: ✅ YES
```

**If you see:**
```
VITE_GROQ_API_KEY: ❌ MISSING
VITE_HUGGINGFACE_API_KEY: ❌ MISSING
```

**This is the problem!** Environment variables are not being loaded by Vite.

**Fix:**
1. Stop dev server (Ctrl+C)
2. Check `.env` file is in root folder (not in src/)
3. Restart: `npm run dev`
4. Hard refresh browser: Ctrl+Shift+R

---

**Test 2: Test HuggingFace**
- Click "Test HuggingFace" button
- Wait 20-60 seconds (first time is slow)

**Expected:**
```
✅ HuggingFace Response: I hear that you're feeling sad...
```

**If you see:**
```
❌ HuggingFace Error: API_KEY_INVALID
```
Your HuggingFace API key is wrong.

**If you see:**
```
❌ HuggingFace Error: Model is loading
```
Wait 1 minute and try again.

---

**Test 3: Test Groq**
- Click "Test Groq" button
- Should be fast (< 2 seconds)

**Expected:**
```
✅ Groq Response: I understand that you're feeling sad...
```

**If you see:**
```
❌ Groq Error: API_KEY_INVALID
```
Your Groq API key is wrong.

**If you see:**
```
❌ Groq Error: RATE_LIMITED
```
You've made too many requests. Wait 1 minute.

---

**Test 4: Test Smart AI**
- Click "Test Smart AI" button
- This tests the full system

**Expected:**
```
✅ Smart AI Response: I'm so sorry to hear about your breakup...
```

**If you see generic response:**
```
✅ Smart AI Response: Thank you for telling me. What part of this feels heaviest right now?
```

This means all AI services are failing, so it's using the basic fallback.

---

**Test 5: Test Off-Topic**
- Click "Test Off-Topic" button

**Expected:**
```
Response: I'm sorry, but I'm specifically designed to help with mental health...
```

This confirms off-topic detection works.

---

## Most Likely Issues

### Issue 1: Environment Variables Not Loaded

**Symptoms:**
- "Check Env Vars" shows ❌ MISSING
- All tests fail

**Fix:**
1. Make sure `.env` file is in root folder: `C:\Users\hp\Desktop\MindBridgeAI\.env`
2. NOT in src folder
3. Stop dev server: Ctrl+C in terminal
4. Start again: `npm run dev`
5. Hard refresh browser: Ctrl+Shift+R
6. Try debug panel again

### Issue 2: Wrong API Keys

**Symptoms:**
- "Check Env Vars" shows EXISTS
- Tests show API_KEY_INVALID error

**Fix:**
1. Get new Groq key: https://console.groq.com
2. Get new HuggingFace key: https://huggingface.co/settings/tokens
3. Update `.env` file
4. Restart dev server

### Issue 3: All Services Failing

**Symptoms:**
- Both HuggingFace and Groq fail
- Smart AI returns generic response

**Possible causes:**
- Internet connection issue
- API services down
- Rate limits hit
- CORS/browser security blocking requests

**Check:**
1. Open browser console (F12)
2. Look for red errors
3. Look for CORS errors
4. Check network tab for failed requests

---

## Alternative Test: Direct API Test

If debug panel doesn't work, try direct API test:

1. Open: `test-api.html` in your browser
2. Click "Test Groq API"
3. Click "Test HuggingFace API"

This tests APIs directly without Vite/React.

**To open:**
```
# In Windows
start test-api.html
```

Or just double-click `test-api.html` in Windows Explorer.

---

## Share Results With Me

After running tests, tell me:

1. **What "Check Env Vars" showed:**
   - Are keys EXISTS or MISSING?

2. **What each test showed:**
   - HuggingFace: ✅ or ❌?
   - Groq: ✅ or ❌?
   - Smart AI: Real response or generic?

3. **Browser console (F12):**
   - Any red errors?
   - Take screenshot if possible

4. **What you see in regular AI chat:**
   - Generic responses like "Thank you for telling me..."
   - Or real AI responses that understand context?

---

## Quick Check

**Type this in AI chat:**
```
"My name is Alice and my boyfriend just broke up with me. I am heartbroken."
```

**Generic (Wrong):**
```
"Thank you for telling me. What part of this feels heaviest right now?"
```
❌ It's using fallback, not real AI

**Real AI (Correct):**
```
"Alice, I'm so sorry to hear about your breakup with your boyfriend. 
Heartbreak is incredibly painful and it's completely normal to feel 
devastated. How long were you together?"
```
✅ It understands your name, the breakup, and responds contextually

---

**Let me know what the debug panel shows!** 🔍
