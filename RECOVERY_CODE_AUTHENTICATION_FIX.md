# 🔐 Recovery Code Authentication - Issue & Fix

## 🎯 The Problem

You have **TWO different authentication systems** in your project that are **NOT connected**:

### System 1: Main App (Working ✅)
- **Location**: `src/components/`
- **Method**: Anonymous Hash (YV-XXXXX format)
- **Backend**: ✅ Connected to database
- **Status**: ✅ Fully functional

### System 2: YourVoice Sub-App (NOT Working ❌)
- **Location**: `src/yourvoice/pages/Public.tsx`
- **Method**: Recovery Code (PXBUH-LFFJX-2Z5HZ-GXZNX format)
- **Backend**: ❌ **NOT IMPLEMENTED** - Just UI mockup
- **Status**: ❌ **UI Only - No Real Authentication**

---

## 🚨 Current Issue

The recovery code screen you're seeing:
```
"Save your recovery code"
PXBUH-LFFJX-2Z5HZ-GXZNX
```

This is **NOT actually saving anything**! Look at the code:

### Current Implementation (Fake):

**File**: `src/yourvoice/lib/identity.ts`
```typescript
// UI preview only. In production the server issues the account 
// and stores only a salted hash of the code.

export const newRecoveryCode = () => 
  symbols(bytes(20)).replace(/(.{5})(?=.)/g, '$1-')
```

**File**: `src/yourvoice/pages/Public.tsx` (Join function)
```typescript
onClick={() => setCode(newRecoveryCode())} // Just generates random string
```

**File**: `src/yourvoice/pages/Public.tsx` (Login function)
```typescript
onSubmit={e => { 
  e.preventDefault(); 
  nav('/app') // ❌ JUST NAVIGATES - NO VERIFICATION!
}}
```

**Result**: 
- Recovery code is generated
- User "saves" it
- But **NOTHING is stored in database**
- When user tries to login with code → **IT DOESN'T VERIFY IT**
- Just navigates to app regardless of code entered

---

## 🤔 Why This Exists

This is a **UI prototype/mockup** from the YourVoice sub-app. It was designed to show how the system WOULD work, but the backend was never connected.

---

## ✅ Solutions

### Option 1: Use the Working System (Recommended)

**Use the Main App's anonymous hash system** which IS working:

1. **Remove** the YourVoice sub-app recovery code flow
2. **Use** the Main App's anonymous authentication
3. **Or** redirect YourVoice routes to Main App

**Advantages**:
- Already working ✅
- Database connected ✅
- Backend fully implemented ✅
- Just needs UI polish

---

### Option 2: Implement Recovery Code Backend (More Work)

**Connect the recovery code system to the database:**

#### Step 1: Add Backend API for Recovery Codes

**File**: `server/routes/auth.routes.ts`

```typescript
import crypto from 'crypto';

// Generate recovery code
authRoutes.post('/recovery-code/generate', asyncHandler(async (req, res) => {
  const { alias } = req.body;
  
  // Generate 20-character recovery code
  const recoveryCode = generateRecoveryCode(); // PXBUH-LFFJX-...
  
  // Hash the code for storage (never store plain text)
  const hashedCode = await bcrypt.hash(recoveryCode, 10);
  
  // Create user with hashed code
  const user = await prisma.user.create({
    data: {
      anonymousHash: alias, // Umucyo-A2B4 format
      recoveryCodeHash: hashedCode
    }
  });
  
  // Return code ONCE to user (they must save it)
  res.json({
    recoveryCode, // Send plain code once
    userId: user.id,
    alias: user.anonymousHash
  });
}));

// Login with recovery code
authRoutes.post('/recovery-code/login', asyncHandler(async (req, res) => {
  const { recoveryCode } = req.body;
  
  // Find ALL users (can't search by code since it's hashed)
  const users = await prisma.user.findMany();
  
  // Check each user's hashed code
  for (const user of users) {
    if (user.recoveryCodeHash) {
      const isValid = await bcrypt.compare(recoveryCode, user.recoveryCodeHash);
      
      if (isValid) {
        // Update last active
        await prisma.user.update({
          where: { id: user.id },
          data: { lastActive: new Date() }
        });
        
        // Return user data
        return res.json({
          success: true,
          user: {
            id: user.id,
            anonymousHash: user.anonymousHash
          }
        });
      }
    }
  }
  
  // No match found
  res.status(401).json({ error: 'Invalid recovery code' });
}));

function generateRecoveryCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(20);
  const symbols = Array.from(bytes, x => alphabet[x % 32]).join('');
  return symbols.replace(/(.{5})(?=.)/g, '$1-');
}
```

#### Step 2: Update Database Schema

**File**: `prisma/schema.prisma`

```prisma
model User {
  id                String   @id @default(cuid())
  anonymousHash     String   @unique
  recoveryCodeHash  String?  // Add this field
  createdAt         DateTime @default(now())
  lastActive        DateTime @default(now())
  
  conversations     Conversation[]
  reports           Report[]
  sessionLogs       SessionLog[]
}
```

Then run:
```bash
npm run db:push
```

#### Step 3: Update Frontend to Use API

**File**: `src/yourvoice/pages/Public.tsx`

```typescript
import { useState } from 'react'
import { apiClient } from '../../service/api/client'

export function Join() {
  const { t, alias, setAlias } = useApp()
  const nav = useNavigate()
  const [code, setCode] = useState('')
  const [adult, setAdult] = useState('')
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const createAccount = async () => {
    setLoading(true)
    try {
      // Call backend to generate and store recovery code
      const response = await apiClient.post('/auth/recovery-code/generate', {
        alias: alias
      })
      
      // Backend returns the recovery code (user MUST save it)
      setCode(response.recoveryCode)
      
      // Store alias in localStorage
      localStorage.setItem('yourvoice_alias', alias)
      localStorage.setItem('yourvoice_user_id', response.userId)
    } catch (error) {
      console.error('Failed to create account:', error)
      alert('Failed to create account. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      {!code ? (
        <div className="card">
          {/* ... existing UI ... */}
          <button 
            className="btn-main mt-7 w-full" 
            disabled={!adult || loading} 
            onClick={createAccount}
          >
            {loading ? 'Creating...' : t('Create account', 'Fungura konti')}
          </button>
        </div>
      ) : (
        <div className="card">
          {/* ... existing save code UI ... */}
        </div>
      )}
    </div>
  )
}

export function Login() {
  const { t } = useApp()
  const nav = useNavigate()
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // Call backend to verify recovery code
      const response = await apiClient.post('/auth/recovery-code/login', {
        recoveryCode: code.replace(/[^A-Z0-9]/g, '') // Remove dashes
      })
      
      if (response.success) {
        // Store user data
        localStorage.setItem('yourvoice_alias', response.user.anonymousHash)
        localStorage.setItem('yourvoice_user_id', response.user.id)
        
        // Navigate to app
        nav('/app')
      }
    } catch (error: any) {
      setError(error.response?.data?.error || 'Invalid recovery code')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card mx-auto mt-6 max-w-xl max-sm:mx-4" onSubmit={handleLogin}>
      <h1 className="h1">{t('Welcome back', 'Murakaza neza')}</h1>
      <label className="label mt-6" htmlFor="code">
        {t('Recovery code', 'Kode yawe')}
      </label>
      <input 
        id="code" 
        className="field font-mono uppercase" 
        autoComplete="off" 
        value={code} 
        onChange={e => setCode(e.target.value)} 
        placeholder="XXXXX-XXXXX-XXXXX-XXXXX" 
      />
      {error && <p className="mt-2 text-red-600">{error}</p>}
      <button 
        className="btn-main mt-5 w-full" 
        disabled={loading || code.replace(/[^A-Z0-9]/g, '').length !== 20}
      >
        {loading ? 'Verifying...' : t('Enter', 'Injira')}
      </button>
      <p className="mt-4 text-soft">
        {t('Lost it?', 'Warayitaye?')} 
        <Link className="font-bold text-pine underline" to="/join">
          {t('Start a new account', 'Fungura konti nshya')}
        </Link>
      </p>
    </form>
  )
}
```

---

### Option 3: Simplify - Remove Recovery Code UI (Quick Fix)

**If you don't need this system**, just remove it:

1. **Redirect** `/join` → `/` (use main app)
2. **Redirect** `/login` → `/` (use main app)
3. **Keep** only the main app's anonymous hash system

**Benefits**:
- No confusion
- One authentication system
- Less maintenance

---

## 📊 Comparison

| Feature | Main App (Hash) | YourVoice (Recovery Code) |
|---------|-----------------|---------------------------|
| Format | YV-XXXXX | PXBUH-LFFJX-2Z5HZ-GXZNX |
| Backend | ✅ Working | ❌ Not implemented |
| Database | ✅ Connected | ❌ Not connected |
| Login works | ✅ Yes | ❌ No (just navigates) |
| Recommended | ✅ **Use this** | ⚠️ Needs implementation |

---

## 🎯 Recommended Action

### For Production: **Use Option 1** (Main App)

**Why?**
- Already working ✅
- Backend complete ✅
- Database connected ✅
- Just needs polish

**Steps**:
1. Remove YourVoice sub-app auth routes
2. Redirect to main app
3. Use anonymous hash system
4. Polish the UI

### For Learning: **Implement Option 2**

If you want to learn about recovery code systems:
- Implement the backend
- Connect to database
- Hash the codes properly
- Verify on login

---

## 🚨 Security Warning

**NEVER store recovery codes in plain text!**

The current mockup generates codes but doesn't store them. If you implement this:
- ✅ **DO**: Hash codes with bcrypt before storing
- ✅ **DO**: Send code to user only ONCE
- ✅ **DO**: User must save it (can't recover)
- ❌ **DON'T**: Store plain text codes
- ❌ **DON'T**: Allow code reset without verification

---

## 📝 Summary

**Your Question**: "Why this code?"

**Answer**: It's a **UI mockup that isn't connected to any backend**.

**What's Happening**:
1. User clicks "Create account"
2. Random code generated (client-side only)
3. User "saves" it
4. Code is **NOT stored anywhere**
5. When user tries to login → **Any code works** (or none)
6. Just navigates to app

**What Should Happen**:
1. User clicks "Create account"
2. Backend generates code
3. Backend hashes and stores code
4. User gets code ONCE (must save)
5. When user tries to login → **Backend verifies hash**
6. If valid → Navigate to app
7. If invalid → Show error

---

## ✅ Quick Fix for Now

**If you want it to work immediately:**

1. **Use the main app's authentication** (it works!)
2. **Disable the YourVoice sub-app** auth screens
3. **Or tell me** if you want me to implement Option 2 fully

---

**Which option do you want?** 

1. Use main app auth (quick, already works)
2. Implement recovery code backend (more work)
3. Remove recovery code UI entirely

Let me know and I'll implement it! 🔧

