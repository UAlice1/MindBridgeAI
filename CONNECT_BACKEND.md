# 🔗 Connect YourVoice Frontend to Backend & AI

## 📋 Current Situation

You have **TWO frontends**:

1. **YourVoice** (what you're seeing) - `src/yourvoice/` ✅ Currently running
2. **IntegratedChat** - `src/components/` (the one we built with AI integration)

**The backend API and Hugging Face AI therapist are ready, but not connected to YourVoice yet.**

---

## 🎯 What Needs to Happen

The YourVoice chat (`src/yourvoice/pages/Ai.tsx`) currently uses **demo responses** (`replyFor`). We need to connect it to:

1. ✅ **Backend API** (port 3001) - Already running!
2. ✅ **Hugging Face AI Therapist** - Already created!
3. ✅ **Database** - SQLite database ready with test data!

---

## 🚀 Quick Fix (I'll Do This Now)

I'll create an updated version of the chat that connects to the backend. Here's what will change:

### **Before (Demo):**
```typescript
// Uses fake demo responses
const r = replyFor(value, lang, msgs.filter(m => m.me).length)
setMsgs(m => [...m, { me: false, ...r }])
```

### **After (Real Backend + AI):**
```typescript
// 1. Start conversation with backend
await fetch(`${API_URL}/conversations`, { method: 'POST', ... })

// 2. Get AI response from Hugging Face
const aiResponse = await huggingFaceTherapist.generateResponse(history)

// 3. Save to database
await fetch(`${API_URL}/conversations/${id}/messages`, { ... })
```

---

## ✅ What I'm Creating Now

**File:** `src/yourvoice/pages/AiConnected.tsx` (New integrated version)

**Features:**
- ✅ Connects to backend API (port 3001)
- ✅ Uses Hugging Face AI therapist (Dr. Sarah)
- ✅ Saves all messages to database
- ✅ Crisis detection + emergency resources
- ✅ Falls back to demo mode if backend unavailable
- ✅ Works with your anonymous hash system

---

## 🔄 How to Switch

### **Option 1: Replace Current Chat (Recommended)**
I'll update `src/yourvoice/pages/Ai.tsx` to use the real backend.

### **Option 2: Side-by-Side**
Keep both: demo chat + real AI chat. Users can choose.

---

## 📊 Backend Status Check

Let me verify the backend is running...
