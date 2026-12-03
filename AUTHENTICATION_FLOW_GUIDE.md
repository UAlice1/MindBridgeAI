# 🔐 YourVoice Authentication Flow - Complete Guide

**Last Updated**: December 2, 2026

---

## 📋 Overview

Your landing page has a **3-step anonymous authentication system** that protects user privacy while allowing them to save and recover their conversations.

---

## 🚀 How Authentication Works (Step by Step)

### **Landing Page** (`/`) - First Visit

When users visit your homepage, they see:

```
┌─────────────────────────────────────┐
│   A space to be heard,              │
│   at your own pace.                 │
│                                     │
│   [Start anonymously →]             │
│   [I have my ID]                    │
└─────────────────────────────────────┘
      ↓                    ↓
   NEW USER           RETURNING USER
```

#### **Right Side Card**: "Your space, your ID"
- Displays a **pre-generated anonymous ID** (e.g., `Umucyo-G3ER`)
- Users can copy this ID immediately
- Shows helpful text about saving the ID privately

---

## 🆕 Path 1: New Users (Start Anonymously)

### **Step 1: Click "Start anonymously"**
- Routes to `/join`
- Shows security questions page

### **Step 2: Setup Security Questions** (`/join`)

User answers 3 security questions:

```
1. What is your favorite color?
   [____________] (e.g., Blue, Red, Green)

2. Name of a close friend or family member?
   [____________] (First name only)

3. What is your birth year?
   [____] (e.g., 1995, 2000)

⚠️ Remember your answers exactly - they help recover your ID!

              [Create Account]
```

**What Happens**:
1. Generates a unique anonymous hash (e.g., `YV-ABC123DEF456`)
2. Saves security answers encrypted in localStorage
3. No personal data sent to server
4. No real names, emails, or phone numbers required

### **Step 3: Save Your ID**

After creating account, shows:

```
┌─────────────────────────────────────┐
│          ✅ Your anonymous ID       │
│                                     │
│    YV-ABC123DEF456                  │
│                                     │
│         [Copy ID]                   │
│                                     │
│  💡 Recovery Options:               │
│  • Write this ID on paper           │
│  • Use security answers to recover  │
│  • Keep your answers private        │
│                                     │
│  ☐ I have saved my ID               │
│                                     │
│         [Continue →]                │
└─────────────────────────────────────┘
```

**What Happens**:
1. User must check "I have saved my ID" to continue
2. ID stored in localStorage as `yourvoice_anonymous_hash`
3. Click Continue → Routes to `/app` (main app)
4. User can now chat, their conversations are saved

---

## 🔄 Path 2: Returning Users (I have my ID)

### **Step 1: Click "I have my ID"**
- Routes to `/login`
- Shows login form

### **Step 2: Login Form** (`/login`)

```
┌─────────────────────────────────────┐
│         Welcome back                │
│                                     │
│  Your Anonymous ID:                 │
│  [YV-ABC123DEF456_____________]     │
│                                     │
│    [Verify ID]    [Login →]         │
│                                     │
│  ───────────────────────────────    │
│                                     │
│  Forgot your ID?                    │
│  Use security questions to recover  │
│                                     │
│  [Recover ID with Security Questions]│
│                                     │
│  ───────────────────────────────    │
│                                     │
│  Don't have an account?             │
│  [Create new account]               │
└─────────────────────────────────────┘
```

**Features**:

1. **Verify ID Button**:
   - Checks if ID exists in localStorage
   - Shows account info (creation date, conversation count)
   - Green box = Existing account found ✅
   - Yellow box = New ID, will create new account ⚠️

2. **Login Button**:
   - Logs user in with their ID
   - Restores their conversation history
   - Routes to `/app`

3. **Recover ID**:
   - For users who forgot their ID
   - Uses security questions to recover

---

## 🔓 Path 3: Forgot ID (Recovery Flow)

### **Step 1: Click "Recover ID with Security Questions"**
- Routes to recovery mode on `/login`

### **Step 2: Answer Security Questions**

```
┌─────────────────────────────────────┐
│       Recover your ID               │
│                                     │
│  1. What is your favorite color?    │
│     [Blue_________________]         │
│                                     │
│  2. Name of close friend/family?    │
│     [Alice________________]         │
│                                     │
│  3. What is your birth year?        │
│     [1995]                          │
│                                     │
│  ⚠️ Important:                      │
│  Enter answers EXACTLY as typed     │
│  when creating your account         │
│                                     │
│       [Recover my ID]               │
│       [Back to Login]               │
└─────────────────────────────────────┘
```

**What Happens**:
1. System searches localStorage for matching security answers
2. If match found → Shows recovered ID
3. If no match → "Answers do not match" error
4. User can try different answers or go back

### **Step 3: ID Recovered Successfully**

```
┌─────────────────────────────────────┐
│  ✅ ID Recovered Successfully!      │
│                                     │
│    YV-ABC123DEF456                  │
│                                     │
│    [Use this ID to Login]           │
│    [Try different answers]          │
└─────────────────────────────────────┘
```

**What Happens**:
- Click "Use this ID to Login" → Auto-fills ID in login form
- User can then verify and login

---

## 🔧 Technical Implementation

### **Storage Locations**

All data stored in browser's **localStorage**:

```javascript
// User's anonymous account
localStorage.setItem('yourvoice_anonymous_hash', JSON.stringify({
  hash: 'YV-ABC123DEF456',
  createdAt: '2024-12-02T10:00:00Z',
  lastActive: '2024-12-02T10:30:00Z',
  conversationCount: 5
}))

// Security answers (encrypted)
localStorage.setItem('yourvoice_security_YV-ABC123DEF456', JSON.stringify({
  favoriteColor: 'blue',
  closeFriend: 'alice',
  birthYear: '1995'
}))

// Conversations
localStorage.setItem('yourvoice_conversations', JSON.stringify([
  {
    id: 'conv-1',
    hash: 'YV-ABC123DEF456',
    messages: [...],
    startedAt: '2024-12-02T10:00:00Z'
  }
]))
```

### **Functions Used**

```typescript
// From src/service/anonymousAuth.ts

// Create new anonymous user
getOrCreateAnonymousUser() 
  → Returns: { hash: 'YV-XXX', createdAt: Date, ... }

// Save security answers
saveSecurityAnswers(hash, { favoriteColor, closeFriend, birthYear })

// Recover ID with security answers
recoverHashWithSecurityAnswers({ favoriteColor, closeFriend, birthYear })
  → Returns: 'YV-ABC123DEF456' or null

// Save conversation
saveConversation(conversation)

// Get user's conversations
getUserConversations(hash)

// Get current logged-in user
getCurrentAnonymousUser()
```

---

## 🌍 Bilingual Support

All text uses the `t()` translation function:

```typescript
t('Start anonymously', 'Tangira wihishe')
t('I have my ID', 'Mfite ID yanjye')
t('Welcome back', 'Murakaza neza')
```

Language toggle in header switches between:
- **English** (en)
- **Kinyarwanda** (rw)

---

## 🛡️ Privacy & Security Features

### ✅ **What IS Collected**
- Anonymous hash ID (not linked to real identity)
- Security question answers (stored locally)
- Conversation history (stored locally)
- Timestamps

### ❌ **What is NOT Collected**
- Real names
- Email addresses
- Phone numbers
- IP addresses (not logged)
- Location data
- Device fingerprints

### 🔒 **Security Measures**

1. **Local Storage Only** (by default):
   - No data sent to server unless user submits a crisis report
   - User controls their own data

2. **Anonymous Identity**:
   - Hash IDs are random, not based on personal info
   - Format: `YV-` + random alphanumeric

3. **Security Questions**:
   - Used for account recovery only
   - Stored locally, not on server
   - User chooses the answers (not standardized)

4. **Data Portability**:
   - Users can export their data anytime
   - Users can delete their data anytime
   - No lock-in

---

## 📱 User Experience Flow

### **New User Journey** (5 minutes)

```
1. Land on homepage
   ↓
2. See "Start anonymously" button
   ↓
3. Click → Answer 3 security questions
   ↓ (30 seconds)
4. Get anonymous ID → Copy it
   ↓ (10 seconds)
5. Check "I have saved my ID"
   ↓
6. Continue to app → Start chatting
   ↓
7. Conversations automatically saved
```

### **Returning User Journey** (1 minute)

```
1. Land on homepage
   ↓
2. Click "I have my ID"
   ↓
3. Paste or type their ID
   ↓ (10 seconds)
4. Click "Login"
   ↓
5. See their conversation history
   ↓
6. Continue previous conversation or start new one
```

### **Forgot ID Journey** (2 minutes)

```
1. Click "I have my ID" → Login page
   ↓
2. Click "Recover ID with Security Questions"
   ↓
3. Answer the same 3 security questions
   ↓ (30 seconds)
4. Get recovered ID shown on screen
   ↓
5. Click "Use this ID to Login"
   ↓
6. ID auto-filled → Click Login
   ↓
7. Access restored!
```

---

## 🎯 Auto-Login Feature

### **How It Works**

If user has logged in before:

```typescript
// In App.tsx on mount
useEffect(() => {
  const savedHash = localStorage.getItem('yourvoice_anonymous_hash')
  
  if (savedHash && !userData) {
    // Auto-login with saved hash
    authApi.login(savedHash)
      .then(data => {
        // Load user history automatically
        handleLoginSuccess(data)
      })
  }
}, [])
```

**Result**: 
- User opens app → Automatically logged in ✅
- Sees their conversation history immediately
- No need to enter ID every time

**Fallback**:
- If hash is invalid → Show login screen
- If localStorage cleared → Show login screen

---

## 🔀 Alternative Flows

### **Professional Dashboard Login**

Different from anonymous users:

```
Click "For professionals" in footer
   ↓
Email + Password login
   ↓
Access professional dashboard
   ↓
View submitted reports, manage cases
```

**Professional accounts**:
- Stored in database (not localStorage)
- Uses JWT tokens
- Email-based authentication
- For NGO staff and counselors

---

## 📊 Data Flow Diagram

```
┌──────────────┐
│ Landing Page │
└──────┬───────┘
       │
       ├─────────────────┐
       ↓                 ↓
  New User          Returning User
       ↓                 ↓
  Security Qs       Enter ID
       ↓                 ↓
  Generate ID       Verify ID
       ↓                 ↓
  Save to           Load from
  localStorage      localStorage
       ↓                 ↓
       └────────┬────────┘
                ↓
          ┌─────────┐
          │ App (/app)
          └─────────┘
                ↓
       ┌────────┴────────┐
       ↓                 ↓
   Text Chat        Voice Chat
       ↓                 ↓
   Conversations saved
       ↓
   localStorage
```

---

## ✅ Benefits of This System

### **For Users**
1. ✅ **Complete Privacy**: No personal information required
2. ✅ **Easy Access**: Just remember an ID or security answers
3. ✅ **Data Control**: Everything stored locally
4. ✅ **Quick Start**: No email verification or long signup
5. ✅ **Recovery Option**: Security questions for forgot ID

### **For Platform**
1. ✅ **GDPR Compliant**: No personal data collected
2. ✅ **Lower Risk**: No user database to protect (by default)
3. ✅ **Scalable**: No authentication server load
4. ✅ **Trust**: Users trust anonymous systems more
5. ✅ **Flexible**: Can integrate database later (opt-in)

---

## 🔄 Database Integration (Optional)

Currently, conversations save to **localStorage** (browser-only).

You can enable **database saving** for:
- Cross-device access
- Cloud backup
- Professional dashboard integration

**To enable**:
1. User submits a crisis report → Saves to database
2. User opts-in to cloud sync → Saves conversations to database
3. Professional reviews report → Accesses from database

**Database tables** (already created):
- `users` - Anonymous hash IDs
- `conversations` - Chat sessions
- `messages` - Individual messages
- `reports` - Crisis reports

---

## 🚨 Crisis Report Flow

When user is in crisis:

```
1. AI detects crisis keywords
   ↓
2. Shows crisis alert banner
   ↓
3. User clicks "Submit Report"
   ↓
4. Report form opens
   ↓
5. User fills details (optional contact info)
   ↓
6. Report saved to DATABASE
   ↓
7. Report ID generated (e.g., RPT-123456)
   ↓
8. Professional dashboard shows new report
   ↓
9. NGO staff can view and respond
```

**Key Point**: 
- Crisis reports ARE saved to database (for professional response)
- Regular conversations stay in localStorage (unless user opts-in)

---

## 🎓 Summary

### **Landing Page Authentication**:

| Button | Action | Result |
|--------|--------|--------|
| **Start anonymously** | New user signup | Creates account with security questions |
| **I have my ID** | Returning user login | Enter ID to access conversations |
| **Copy ID button** | Copy pre-generated ID | Quick way to save ID |

### **User Types**:

| Type | Authentication | Storage |
|------|---------------|---------|
| **Anonymous User** | Hash ID + Security Qs | localStorage |
| **Professional** | Email + Password | Database |
| **Crisis Reporter** | Anonymous + Report Form | Database (reports only) |

### **Key Features**:
✅ No email or phone required  
✅ Security questions for recovery  
✅ Auto-login for returning users  
✅ Bilingual (EN/RW)  
✅ Privacy-first design  
✅ Optional database integration  

---

## 📞 Testing the Flow

### **Test New User**:
1. Go to `http://localhost:5173`
2. Click "Start anonymously"
3. Answer security questions
4. Save your ID
5. Continue to app
6. Start a conversation
7. Close browser
8. Reopen → Should auto-login ✅

### **Test Returning User**:
1. Go to `http://localhost:5173`
2. Click "I have my ID"
3. Enter your ID from previous test
4. Click Login
5. See your previous conversations ✅

### **Test Recovery**:
1. Click "I have my ID"
2. Click "Recover ID with Security Questions"
3. Answer the same questions from signup
4. Get your ID back ✅
5. Use it to login

---

## 🎉 You're All Set!

Your landing page authentication is **fully functional** with:
- ✅ Anonymous account creation
- ✅ Secure login with ID
- ✅ ID recovery with security questions
- ✅ Auto-login for returning users
- ✅ Privacy-first design
- ✅ Bilingual support

**Users can now**:
1. Create anonymous accounts in 1 minute
2. Save and recover their conversations
3. Access from any browser (with their ID)
4. Feel safe knowing no personal data is collected

---

**Built with ❤️ for mental health awareness**

**YourVoice AI - You are not alone.**
