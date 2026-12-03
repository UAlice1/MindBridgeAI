# ✅ Authentication System - Complete Guide

## 🔐 Authentication is Working!

The backend authentication is fully functional. Here's everything you need to know:

---

## 🎯 Two Authentication Systems

### 1. **Anonymous User Authentication** (For Regular Users)
- **Purpose**: Track conversations without collecting personal data
- **How it works**: Browser generates unique hash (YV-XXXXX)
- **Status**: ✅ Working
- **Storage**: localStorage + Database

### 2. **Professional Authentication** (For Staff/NGOs)
- **Purpose**: Secure login for case management
- **How it works**: Email + Password with JWT tokens
- **Status**: ✅ Working
- **Security**: bcrypt password hashing, 7-day JWT tokens

---

## 👤 Test Professional Accounts

**Database has been seeded with 4 test accounts:**

### Admin Account
```
Email: admin@yourvoice.rw
Password: Password123!
Role: ADMIN
Organization: YourVoice Platform
```

### Counselor Account  
```
Email: counselor@mentalhealth.rw
Password: Password123!
Role: COUNSELOR
Organization: Mental Health Rwanda
```

### Social Worker Account
```
Email: worker@socialcare.rw
Password: Password123!
Role: SOCIAL_WORKER
Organization: Rwanda Social Care
```

### Psychologist Account
```
Email: psychologist@health.rw
Password: Password123!
Role: PSYCHOLOGIST
Organization: Kigali Health Center
```

**All accounts use the same password**: `Password123!`

---

## 🧪 Test Authentication

### Test 1: Professional Login (Backend API)

**Using PowerShell:**
```powershell
$body = @{email='admin@yourvoice.rw'; password='Password123!'} | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:3001/api/professionals/login' -Method Post -Body $body -ContentType 'application/json'
```

**Using curl:**
```bash
curl -X POST http://localhost:3001/api/professionals/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@yourvoice.rw","password":"Password123!"}'
```

**Expected Response:**
```json
{
  "professional": {
    "id": "...",
    "email": "admin@yourvoice.rw",
    "name": "Admin User",
    "role": "ADMIN",
    "organization": "YourVoice Platform",
    "isActive": true,
    "createdAt": "...",
    "lastLogin": "..."
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Test 2: Professional Dashboard Login (Frontend)

1. **Open**: http://localhost:5173
2. **Click**: "Professional Dashboard" button
3. **Enter credentials**:
   - Email: `admin@yourvoice.rw`
   - Password: `Password123!`
4. **Click**: Login
5. **Result**: Should see dashboard with cases

---

## 🔧 What Might Be "Not Good"?

Let me address common authentication issues:

### Issue 1: Can't Login to Dashboard
**Symptoms:**
- Login form doesn't work
- Error message appears
- Nothing happens when clicking login

**Solutions:**

#### A. Check Backend is Running
```powershell
# Test health endpoint
Invoke-RestMethod -Uri 'http://localhost:3001/health'
```
Expected: `{"status":"ok",...}`

#### B. Check Database Connection
```powershell
# Check if professionals exist
Invoke-RestMethod -Uri 'http://localhost:3001/api/professionals'
```
Expected: Array of professionals

#### C. Verify CORS Settings
Check `server/index.ts`:
```typescript
cors({
  origin: 'http://localhost:5173',
  credentials: true
})
```

#### D. Check Browser Console
1. Press F12
2. Look for errors in Console tab
3. Check Network tab for failed requests

---

### Issue 2: Token Not Persisting
**Symptoms:**
- Login works but redirects back to login
- Dashboard shows but refreshes to login
- Token lost after page refresh

**Solution:** Check localStorage management

**Verify token storage:**
```javascript
// In browser console (F12)
localStorage.getItem('yourvoice_token')
```

Should return JWT token or null

**Fix:** Update token storage in login component

---

### Issue 3: "Invalid Credentials" Error
**Symptoms:**
- Correct email/password shows error
- Database has accounts but can't login

**Solutions:**

#### A. Reseed Database
```powershell
npm run db:seed
```

#### B. Check Password Format
Password must be: `Password123!` (exact case)

#### C. Verify Email Format
Email must be exact: `admin@yourvoice.rw`

---

### Issue 4: CORS Errors
**Symptoms:**
- Error: "Access-Control-Allow-Origin"
- Login request blocked
- Network error in console

**Solution:** Update CORS settings

**File:** `server/index.ts`
```typescript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

### Issue 5: JWT Secret Not Set
**Symptoms:**
- Error: "JWT must be provided"
- Token generation fails

**Solution:** Check `.env` file

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

If missing, add it and restart backend.

---

## 🎨 Frontend Login Component Issues

### Check if Login Form Exists

**Find the component:**
```
src/components/ProfessionalLogin.tsx
OR
src/yourvoice/pages/Staff.tsx
```

### Common Frontend Issues:

#### A. API URL Not Set
**Check:** `src/service/api/client.ts`
```typescript
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
```

#### B. Missing API Call
**Check:** Login button should call:
```typescript
const result = await professionalApi.login({
  email: email,
  password: password
});
```

#### C. Token Not Stored
After successful login:
```typescript
localStorage.setItem('yourvoice_token', result.token);
localStorage.setItem('yourvoice_professional', JSON.stringify(result.professional));
```

---

## 🔍 Debugging Steps

### Step 1: Check Backend Status
```powershell
# Health check
Invoke-RestMethod -Uri 'http://localhost:3001/health'

# Get professionals
Invoke-RestMethod -Uri 'http://localhost:3001/api/professionals'
```

### Step 2: Test Login API Directly
```powershell
$body = @{email='admin@yourvoice.rw'; password='Password123!'} | ConvertTo-Json
$result = Invoke-RestMethod -Uri 'http://localhost:3001/api/professionals/login' -Method Post -Body $body -ContentType 'application/json'
Write-Host "Token: $($result.token)"
```

### Step 3: Check Frontend API Client
1. Open browser console (F12)
2. Try login from UI
3. Watch Network tab for requests
4. Check if request is sent to correct URL
5. Verify request payload

### Step 4: Check Database
```powershell
# Open Prisma Studio
npm run db:studio
```
Then open http://localhost:5555 and check:
- `professional` table has 4 accounts
- Emails match test accounts
- `isActive` is true for all

---

## 📋 Authentication Flow

### Professional Login Flow:

```
1. User opens Professional Dashboard
   ↓
2. Login form shown
   ↓
3. User enters email + password
   ↓
4. Frontend sends POST to /api/professionals/login
   ↓
5. Backend verifies credentials
   ↓
6. Backend generates JWT token
   ↓
7. Frontend stores token in localStorage
   ↓
8. User redirected to dashboard
   ↓
9. Dashboard loads with token in header
```

### Anonymous User Flow:

```
1. User visits platform
   ↓
2. Browser checks for existing hash in localStorage
   ↓
3. If not found, generates new hash (YV-XXXXX)
   ↓
4. Stores hash locally
   ↓
5. Optional: Syncs to database
   ↓
6. User can chat/submit reports
```

---

## 🔐 Security Features

### Password Security:
- ✅ bcrypt hashing (salt rounds: 10)
- ✅ Minimum 8 characters required
- ✅ No passwords stored in plain text
- ✅ No passwords in logs

### Token Security:
- ✅ JWT with 7-day expiration
- ✅ Signed with secret key
- ✅ Includes user ID, email, role
- ✅ HttpOnly cookies possible (not implemented yet)

### API Security:
- ✅ CORS configured
- ✅ Input validation (Zod)
- ✅ SQL injection protection (Prisma)
- ✅ Error messages don't leak info

---

## ⚙️ Configuration

### Environment Variables (.env)
```env
# Backend
PORT=3001
NODE_ENV=development
DATABASE_URL="postgresql://..."
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FRONTEND_URL=http://localhost:5173

# Frontend
VITE_API_URL=http://localhost:3001/api
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_HUGGINGFACE_API_KEY=your_huggingface_token_here
```

---

## 🚀 Quick Fix Commands

### Reset Everything:
```powershell
# 1. Stop servers (Ctrl+C)

# 2. Reset database
npm run db:push

# 3. Seed database
npm run db:seed

# 4. Restart backend
npm run dev:backend

# 5. Restart frontend
npm run dev
```

### Test Login Again:
```powershell
# Test API
$body = @{email='admin@yourvoice.rw'; password='Password123!'} | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:3001/api/professionals/login' -Method Post -Body $body -ContentType 'application/json'

# If successful, test UI
# Open http://localhost:5173
# Click Professional Dashboard
# Login with admin@yourvoice.rw / Password123!
```

---

## 📝 Common Error Messages

### "Invalid credentials"
- **Cause**: Wrong email or password
- **Fix**: Use exact credentials from seed
- **Test**: Try `admin@yourvoice.rw` / `Password123!`

### "Account is deactivated"
- **Cause**: `isActive` is false in database
- **Fix**: Run `npm run db:seed` to reset

### "Email already registered" 
- **Cause**: Trying to register existing email
- **Fix**: Use login instead, or use different email

### "Professional not found"
- **Cause**: Database not seeded
- **Fix**: Run `npm run db:seed`

### Network error / Cannot reach API
- **Cause**: Backend not running
- **Fix**: Run `npm run dev:backend`

### CORS error
- **Cause**: Frontend URL not in CORS whitelist
- **Fix**: Check `server/index.ts` CORS config

---

## 🎯 Tell Me Specifically

**What authentication issue are you experiencing?**

Please describe:
1. **What are you trying to do?**
   - Login to professional dashboard?
   - Create new professional account?
   - Anonymous user login?

2. **What happens?**
   - Error message shown?
   - Nothing happens?
   - Redirects somewhere?

3. **Where does it happen?**
   - Frontend UI?
   - Backend API?
   - Database?

4. **What error do you see?**
   - Browser console error?
   - API error response?
   - Network error?

---

## ✅ Verification Checklist

Test each step and tell me which fails:

- [ ] Backend is running (http://localhost:3001/health works)
- [ ] Database is seeded (professionals exist)
- [ ] API login works (curl/PowerShell test succeeds)
- [ ] Frontend sends login request (check Network tab)
- [ ] Token is received (check response in Network tab)
- [ ] Token is stored (check localStorage)
- [ ] Dashboard loads with token (authenticated requests work)

---

**Let me know specifically what's not working and I'll fix it! 🔧**

