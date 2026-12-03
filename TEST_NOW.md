# ✅ Ready to Test - Quick Start Guide

**Status:** 🟢 All systems ready!  
**Time needed:** 5-10 minutes

---

## 🚦 Current Status

### ✅ All Systems Running

```
✅ Frontend:  http://localhost:5173  (Process #2)
✅ Backend:   http://localhost:3001  (Process #4)
✅ Database:  ./prisma/dev.db        (SQLite)
```

### ✅ Integration Complete

- ✅ App.tsx updated with integrated components
- ✅ No TypeScript errors
- ✅ Backend connection verified
- ✅ CORS configured properly
- ✅ API routes working

---

## 🧪 Test Plan (Step-by-Step)

### Test 1: Text Chat with Backend Saving (5 min)

**What to test:** Chat messages save to database

**Steps:**
1. Open browser: http://localhost:5173
2. You'll see the home screen with your anonymous ID
3. Click **"Start Chat"** or type a message and press Enter
4. **Look for these indicators:**
   - 🟢 **"Connected to Backend"** badge at the top
   - 📊 Message counter showing number of messages
   - 💾 "Saving..." indicator when you send a message

5. **Send a few messages:**
   - Type: "Hello, I need help"
   - Wait for AI response
   - Type: "I'm feeling stressed"
   - Wait for AI response

6. **Verify it's saving:**
   - Open a new terminal
   - Run: `npm run db:studio`
   - Browser opens Prisma Studio
   - Click on **"conversations"** table
   - You should see a new conversation!
   - Click on **"messages"** table
   - You should see your messages saved!

**Expected Results:**
- ✅ Chat works normally
- ✅ Green badge shows "Connected to Backend"
- ✅ Messages appear in database
- ✅ No console errors

---

### Test 2: Report Submission (3 min)

**What to test:** Reports save to database with tracking ID

**Steps:**
1. From the chat screen, click the **hamburger menu (☰)** at top-left
2. Click **"Submit Report"** or **"Report Issue"**
3. **Fill out the form:**
   - Case Type: Select "Mental Health"
   - Risk Level: Select "Medium"
   - Description: Type "This is a test report submission"
   - Province: Type "Kigali"
   - District: Type "Gasabo"
   - Leave "Submit anonymously" checked

4. Click **"Submit Report"** button

5. **Look for:**
   - ✅ Success message: "Report Submitted Successfully"
   - 🔑 Report ID displayed (e.g., **RPT-AF8B2**)
   - Green checkmark icon

6. **Verify in database:**
   - In Prisma Studio (still open from Test 1)
   - Click **"reports"** table
   - You should see your test report!
   - Check the reportId matches what was shown

**Expected Results:**
- ✅ Form submits without errors
- ✅ Report ID generated and displayed
- ✅ Report appears in database
- ✅ All fields saved correctly

---

### Test 3: Professional Dashboard (2 min)

**What to test:** Dashboard loads real data from database

**Steps:**
1. Click **"Done"** to go back to home screen
2. Click hamburger menu (☰)
3. Click **"Professional Dashboard"**
4. **Login screen appears:**
   - Email: `admin@yourvoice.rw`
   - Password: `Password123!`
   - Click "Login"

5. **Dashboard loads - look for:**
   - 📊 Statistics cards with real numbers:
     - Total Users (should be > 0)
     - Total Conversations (should show your test chat)
     - Total Reports (should show your test report)
   - 🟢 "Backend Connected" badge
   - 📋 List of reports below
   - Your test report should be visible in the list

6. **Try filtering:**
   - Click "Pending" button
   - Click "All" button
   - Reports list should update

7. **Try refresh:**
   - Click "Refresh" button
   - Data should reload from backend

**Expected Results:**
- ✅ Login works
- ✅ Real statistics displayed
- ✅ Your test report shows in list
- ✅ Filters work
- ✅ Refresh works

---

## 🔍 What to Look For

### Success Indicators ✅

**In the Browser:**
- Green "Connected to Backend" badges
- Message counters updating
- Save indicators appearing
- Success messages after submissions
- Real data in dashboard

**In the Console (F12):**
```javascript
✅ Anonymous User: {id: "...", hash: "YV-..."}
✅ Conversation Created: {...}
✅ Message Saved: {...}
✅ Report submitted: RPT-...
```

**In Prisma Studio:**
- Conversations table has entries
- Messages table has your chat messages
- Reports table has your test report
- All data matches what you entered

### Error Indicators ❌

**Things that mean there's a problem:**
- ❌ No "Connected to Backend" badge
- ❌ Red errors in browser console
- ❌ "Failed to save" messages
- ❌ Empty database tables
- ❌ Dashboard shows all zeros

---

## 🐛 If Something Doesn't Work

### Problem: No "Connected to Backend" badge

**Solutions:**
```bash
# Check if backend is running
curl http://localhost:3001/health

# If not, start it:
npm run dev:backend

# Check browser console for CORS errors
# Should see: Access-Control-Allow-Origin: http://localhost:5173
```

### Problem: Messages sent but not saving

**Solutions:**
```bash
# Check backend terminal for errors
# Look for POST /api/conversations logs

# Verify database exists
dir prisma\dev.db

# If database missing, recreate:
npm run db:push
npm run seed
```

### Problem: Dashboard shows no data

**Solutions:**
```bash
# Run seed script to add test data
npm run seed

# Verify backend is returning data
curl http://localhost:3001/api/analytics/dashboard

# Check if login worked
# Look in Network tab (F12) for 200 responses
```

### Problem: Report submission fails

**Solutions:**
- Make sure you filled in the description (required field)
- Check browser console for specific error
- Verify backend is running
- Try submitting with minimal data first

---

## 📊 Database Exploration

### How to View All Data

```bash
# Open Prisma Studio
npm run db:studio

# Browser opens at http://localhost:5555
```

**Tables to Check:**

1. **users** - Your anonymous user(s)
   - Should have 1+ entry
   - Check anonymousHash (YV-...)

2. **conversations** - Your chat sessions
   - Should have 1+ entry for your test
   - Check startedAt timestamp
   - Check mode (TEXT)

3. **messages** - Individual chat messages
   - Should have several entries
   - Check role (USER vs AI)
   - Check content (your messages)

4. **reports** - Submitted reports
   - Should have your test report
   - Check reportId (RPT-...)
   - Check description

5. **professionals** - Staff accounts
   - Should have test accounts from seed
   - Used for dashboard login

---

## 🎯 Quick Verification Checklist

### Before Testing
- [ ] Frontend running (http://localhost:5173)
- [ ] Backend running (http://localhost:3001/health responds)
- [ ] Database file exists (prisma/dev.db)
- [ ] Browser DevTools open (F12)

### During Testing
- [ ] Home screen loads with anonymous ID
- [ ] Text chat shows "Connected to Backend"
- [ ] Messages send and receive normally
- [ ] Save indicators appear
- [ ] Report form loads
- [ ] Report submits successfully
- [ ] Report ID displayed
- [ ] Dashboard login works
- [ ] Dashboard shows real numbers
- [ ] Dashboard shows report list

### After Testing
- [ ] Check Prisma Studio shows all data
- [ ] Check conversations table (1+ entry)
- [ ] Check messages table (several entries)
- [ ] Check reports table (your test report)
- [ ] No errors in browser console
- [ ] No errors in backend terminal

---

## 🎓 Test Scenarios

### Scenario 1: New User Journey

```
1. User opens app
   → Gets anonymous ID: YV-TEST001
   
2. User starts text chat
   → Sees "Connected to Backend" badge
   
3. User sends: "I'm feeling anxious"
   → Message appears instantly
   → "Saving..." shows briefly
   → Message saved to database
   
4. AI responds with empathy
   → Response saved to database
   
5. Conversation continues
   → Every message saved
   
6. User closes app
   → Data persists in database
   
7. User returns later
   → Can retrieve conversation history
```

### Scenario 2: Report Submission

```
1. User clicks "Submit Report"
   → Form appears
   
2. User fills: Mental Health, Medium risk
   → Description: "Need help with stress"
   
3. User clicks Submit
   → Report saved to backend
   → Report ID generated: RPT-AF8B2
   
4. Success message shows
   → User sees report ID
   
5. Report visible in database
   → Professional can see it
   → Status: PENDING
```

### Scenario 3: Professional Review

```
1. Professional opens dashboard
   → Sees login screen
   
2. Professional logs in
   → Dashboard loads with real data
   
3. Stats show:
   → 3 Users
   → 2 Conversations
   → 4 Reports
   
4. Professional sees report list
   → Filters: All, Pending, In Progress
   → Sees test reports
   
5. Professional can review cases
   → Real data from database
   → Can update status (future feature)
```

---

## 📸 Screenshots to Take

If you want to document your testing:

1. **Home screen** with anonymous ID visible
2. **Chat screen** with "Connected to Backend" badge
3. **Report success** screen showing Report ID
4. **Dashboard** with statistics cards
5. **Prisma Studio** showing conversations table
6. **Prisma Studio** showing messages table
7. **Prisma Studio** showing reports table

---

## ⏱️ Time Estimates

| Test | Time | Complexity |
|------|------|------------|
| Text Chat | 5 min | Easy |
| Report Submit | 3 min | Easy |
| Dashboard | 2 min | Easy |
| Database Check | 2 min | Easy |
| **Total** | **12 min** | **Easy** |

---

## 🎉 When Testing is Complete

### You'll Have Verified:

✅ **Frontend-Backend Integration**
- Chat messages save to database
- Reports submit and generate IDs
- Dashboard loads real data
- All API calls working

✅ **Data Persistence**
- Messages stored permanently
- Reports trackable by ID
- User history maintained
- Statistics accurate

✅ **User Experience**
- Fast response times
- Clear visual indicators
- Helpful feedback messages
- Smooth navigation

---

## 📝 Test Results Template

Use this to record your results:

```
TEST RESULTS - [Date/Time]

✅ Test 1: Text Chat
- Connected to Backend badge: [YES/NO]
- Messages saving: [YES/NO]
- Database verified: [YES/NO]
- Notes: 

✅ Test 2: Report Submission
- Form submitted: [YES/NO]
- Report ID received: [YES/NO]
- Database verified: [YES/NO]
- Report ID: [RPT-...]
- Notes:

✅ Test 3: Professional Dashboard
- Login successful: [YES/NO]
- Statistics loading: [YES/NO]
- Reports visible: [YES/NO]
- Filters working: [YES/NO]
- Notes:

OVERALL STATUS: [✅ PASS / ❌ FAIL]

Issues Found:
1. 
2. 

Additional Notes:

```

---

## 🚀 Next Steps After Testing

If everything works:
1. ✅ Mark integration as complete
2. ✅ Document any issues found
3. ✅ Plan next features
4. ✅ Consider deploying to production

If there are issues:
1. 🔍 Check the troubleshooting section
2. 📋 Document the specific error
3. 🔧 Follow the debugging steps
4. 🆘 Check backend terminal logs

---

## 💡 Pro Tips

**For Best Results:**
- Use Chrome or Edge for testing
- Keep DevTools open to watch console
- Keep backend terminal visible to see API logs
- Use Prisma Studio to verify each test
- Take screenshots if something doesn't work

**Common First-Time Issues:**
- Backend not running → Run `npm run dev:backend`
- Database not found → Run `npm run db:push`
- CORS error → Check VITE_API_URL in .env
- Login fails → Use correct credentials (admin@yourvoice.rw / Password123!)

---

## 🎯 Success Criteria

**All tests pass when:**
- ✅ Chat shows "Connected to Backend"
- ✅ Messages appear in database
- ✅ Reports get unique IDs
- ✅ Dashboard shows real numbers
- ✅ No console errors
- ✅ All API calls succeed (200 status)

**Integration is successful when:**
- ✅ Frontend can create conversations
- ✅ Frontend can save messages
- ✅ Frontend can submit reports
- ✅ Frontend can load dashboard data
- ✅ Data persists across sessions
- ✅ All three integrated components work

---

## 🏁 Ready to Start?

**Everything is set up and ready!**

Just follow the test plan above, step by step.

**Start here:** http://localhost:5173

**Good luck! 🎉**

---

**Last Updated:** November 30, 2026  
**Status:** ✅ Ready to Test  
**Expected Duration:** 10-15 minutes
