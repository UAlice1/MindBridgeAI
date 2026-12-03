# 📋 Crisis Reporting System - Status & Improvements Needed

## 🔍 Current Status

### ✅ What's Working:
1. **Crisis Detection** - Automatically detects keywords
2. **Database Storage** - Reports saved to PostgreSQL
3. **Report ID Generation** - Creates RPT-XXXXXXX codes
4. **Backend API** - All endpoints functional
5. **NGO Referrals** - Basic referral creation

### ❌ What's NOT Good:
1. **User Experience is confusing**
2. **No clear confirmation flow**
3. **NGOs have no way to access reports**
4. **No follow-up system**
5. **Missing notifications**

---

## 🚨 Problems Identified

### Problem 1: Confusing User Flow
**Current:**
1. User mentions crisis keyword
2. Alert shows up
3. Report created... but then what?

**User thinks:**
- "Did my report actually go somewhere?"
- "Who will see this?"
- "When will someone help me?"

### Problem 2: NGO Access
**Current:**
- Reports stored in database
- NO WAY for NGOs to see them!
- No dashboard for professionals
- No notification system

**Result:**
- Reports just sit in database
- Nobody responds
- User gets no help

### Problem 3: No Follow-Up
**Current:**
- Report created
- User gets ID number
- Nothing happens after

**Missing:**
- Status updates
- Professional responses
- Case tracking
- Resolution confirmation

---

## ✅ What Needs to Be Built

### Phase 1: Improve User Experience (1-2 days)

#### 1.1 Better Crisis Alert UI
**Current:**
```
⚠️ Crisis detected
Report created: RPT-ABC123
```

**Should be:**
```
╔════════════════════════════════════════════════╗
║ 🫂 You're Not Alone - Help is Here            ║
╠════════════════════════════════════════════════╣
║                                                ║
║ I've created a confidential report and sent   ║
║ it to trained professionals who can help you. ║
║                                                ║
║ 📋 Your Report ID: RPT-ABC123                 ║
║                                                ║
║ ✅ What happens next:                         ║
║ • A professional will review this within 2hrs ║
║ • You may receive a follow-up message in-app  ║
║ • Your privacy is protected                   ║
║                                                ║
║ 📞 Need help NOW?                             ║
║ Emergency: 112                                 ║
║ Crisis Hotline: 3512                           ║
║ Caraes Ndera: +250 788 386 200               ║
║                                                ║
║ [Track My Report] [Get More Resources]        ║
╚════════════════════════════════════════════════╝
```

#### 1.2 Report Tracking Page
**URL:** `/reports/:reportId`

**Features:**
- Show report status (Pending, In Progress, Resolved)
- Timeline of updates
- Professional responses (if any)
- Next steps

**Example:**
```
╔════════════════════════════════════════════════╗
║ Report: RPT-ABC123                            ║
║ Status: ⏳ In Progress                        ║
╠════════════════════════════════════════════════╣
║                                                ║
║ Timeline:                                      ║
║ ✅ Dec 3, 10:00 AM - Report created           ║
║ ✅ Dec 3, 10:15 AM - Sent to Isange Center    ║
║ ✅ Dec 3, 11:00 AM - Assigned to counselor    ║
║ ⏳ Dec 3, 12:00 PM - Waiting for contact      ║
║                                                ║
║ Latest Update:                                 ║
║ "A professional has been assigned to your     ║
║  case and will reach out soon."               ║
║                                                ║
║ [Check for Updates] [Contact Support]         ║
╚════════════════════════════════════════════════╝
```

---

### Phase 2: NGO Dashboard (3-4 days)

#### 2.1 NGO Login Portal
**URL:** `/ngo/login`

**Features:**
- Secure authentication
- Role-based access
- Organization-specific view

#### 2.2 NGO Dashboard
**URL:** `/ngo/dashboard`

```
╔════════════════════════════════════════════════╗
║ 🏥 Isange One Stop Center - Dashboard        ║
╠════════════════════════════════════════════════╣
║                                                ║
║ Today's Cases:                                 ║
║ 🆕 New: 5    📋 Active: 12    ⚠️ Urgent: 2   ║
║                                                ║
║ ⚠️ URGENT CASES                               ║
║ ┌──────────────────────────────────────────┐ ║
║ │ 🔴 RPT-20261203-ABC123                   │ ║
║ │ Type: CRISIS (Suicide risk)              │ ║
║ │ Referred: 2 hours ago                    │ ║
║ │ [View] [Accept] [Decline]                │ ║
║ └──────────────────────────────────────────┘ ║
║                                                ║
║ 📋 ACTIVE CASES                               ║
║ ┌──────────────────────────────────────────┐ ║
║ │ 🟢 RPT-20261201-XYZ789                   │ ║
║ │ Type: GBV                                │ ║
║ │ Assigned: Dr. Uwase                      │ ║
║ │ [Update Status] [Add Notes]              │ ║
║ └──────────────────────────────────────────┘ ║
║                                                ║
║ [All Cases] [Analytics] [Settings]            ║
╚════════════════════════════════════════════════╝
```

#### 2.3 Case Detail View
**URL:** `/ngo/cases/:reportId`

```
╔════════════════════════════════════════════════╗
║ Case: RPT-20261203-ABC123                     ║
╠════════════════════════════════════════════════╣
║                                                ║
║ ⚠️ URGENT - Crisis (Suicide Risk)             ║
║                                                ║
║ User: Anonymous (YV-TEST001)                   ║
║ Location: Kigali, Nyarugenge                   ║
║ Submitted: Dec 3, 2026 10:00 AM               ║
║                                                ║
║ Description:                                   ║
║ "User expressed active suicidal ideation      ║
║  with plan. Needs immediate intervention."    ║
║                                                ║
║ Conversation Context: [View Full Chat]         ║
║                                                ║
║ ── Your Actions ──                             ║
║ ✅ Accept Case                                ║
║   Assign to: [Dr. Uwase ▼]                   ║
║   Response time: [Within 1 hour]              ║
║   [Confirm Accept]                             ║
║                                                ║
║ OR ❌ Decline Case                            ║
║   Reason: [At capacity ▼]                     ║
║   Refer to: [Other NGO ▼]                     ║
║   [Confirm Decline]                            ║
╚════════════════════════════════════════════════╝
```

---

### Phase 3: Notifications & Communication (2-3 days)

#### 3.1 Email Notifications
**When:** New urgent case

**To:** NGO registered email

**Subject:** [URGENT] New Case Referral: RPT-ABC123

**Body:**
```
Dear Isange CHUK Team,

A new URGENT case has been referred to your organization.

Case ID: RPT-20261203-ABC123
Type: CRISIS (Suicide Risk)
Risk Level: URGENT
Location: Kigali, Nyarugenge

⚠️ This case requires immediate attention.

Please log in to review: https://yourvoice.rw/ngo/cases/RPT-20261203-ABC123

Time-sensitive: Please respond within 1 hour.

— YourVoice Crisis Response Team
```

#### 3.2 SMS Alerts
**When:** Urgent cases only

**To:** NGO emergency number

**Message:**
```
URGENT: New crisis case RPT-ABC123 referred to your org. 
Suicide risk. Login: yourvoice.rw/ngo
```

#### 3.3 In-App Messaging
**Feature:** NGOs can send messages to anonymous users through platform

**How it works:**
1. NGO writes message in dashboard
2. YourVoice delivers to user in-app
3. User sees: "You have a message from Isange Center"
4. User can respond through app
5. Response goes back to NGO

**Privacy:** No phone/email exchanged, complete anonymity preserved

---

## 🔧 Technical Implementation

### Database Schema (Already Exists) ✅
```sql
-- Reports table
CREATE TABLE reports (
  id TEXT PRIMARY KEY,
  reportId TEXT UNIQUE,  -- RPT-XXXXX
  userId TEXT,
  caseType TEXT,  -- CRISIS, GBV, MENTAL_HEALTH
  riskLevel TEXT,  -- URGENT, HIGH, MEDIUM, LOW
  description TEXT,
  status TEXT,  -- PENDING, IN_PROGRESS, RESOLVED
  submittedAt TIMESTAMP,
  updatedAt TIMESTAMP
);

-- Referrals table
CREATE TABLE referrals (
  id TEXT PRIMARY KEY,
  reportId TEXT,
  ngoId TEXT,
  ngoName TEXT,
  status TEXT,  -- PENDING, CONTACTED, ACCEPTED, COMPLETED
  referredAt TIMESTAMP,
  respondedAt TIMESTAMP
);
```

### API Endpoints (Already Exist) ✅
```typescript
POST   /api/reports              // Create report
GET    /api/reports/:id          // Get report
GET    /api/reports              // List all reports
PATCH  /api/reports/:id          // Update status
POST   /api/reports/:id/referrals  // Create referral
```

### What Needs to Be Built:

#### 1. NGO Authentication System
```typescript
// server/routes/ngo.routes.ts
POST   /api/ngo/register         // NGO signup
POST   /api/ngo/login            // NGO login
GET    /api/ngo/me               // Get NGO profile
```

#### 2. NGO Case Management API
```typescript
// server/routes/ngo.routes.ts
GET    /api/ngo/cases            // List cases for this NGO
GET    /api/ngo/cases/:id        // Get case details
PATCH  /api/ngo/cases/:id/accept // Accept case
PATCH  /api/ngo/cases/:id/decline // Decline case
POST   /api/ngo/cases/:id/notes  // Add professional notes
POST   /api/ngo/cases/:id/message // Send message to user
```

#### 3. User Notification API
```typescript
// server/routes/notification.routes.ts
POST   /api/notifications/email  // Send email
POST   /api/notifications/sms    // Send SMS
GET    /api/users/:id/notifications // Get user notifications
```

#### 4. Frontend Components
```
src/components/
├── ngo/
│   ├── NGOLogin.tsx           // NGO login page
│   ├── NGODashboard.tsx       // Main dashboard
│   ├── CaseList.tsx           // List of cases
│   ├── CaseDetail.tsx         // Case detail view
│   ├── CaseActions.tsx        // Accept/decline buttons
│   └── InAppMessaging.tsx     // Chat with users
├── user/
│   ├── ReportTracker.tsx      // Track report status
│   ├── ImprovedCrisisAlert.tsx // Better alert UI
│   └── ReportUpdates.tsx      // Show updates from NGOs
```

---

## 🚀 Implementation Priority

### Week 1 (High Priority):
1. ✅ Fix AI responses (DONE!)
2. ⏳ Improve crisis alert UI
3. ⏳ Add report tracking page
4. ⏳ Build NGO login system

### Week 2 (Medium Priority):
1. ⏳ NGO dashboard
2. ⏳ Case management UI
3. ⏳ Email notifications
4. ⏳ SMS alerts (optional)

### Week 3 (Nice to Have):
1. ⏳ In-app messaging
2. ⏳ Analytics dashboard
3. ⏳ NGO performance metrics
4. ⏳ User feedback system

---

## 📊 Success Metrics

### For Users:
- ✅ Clarity: User knows report was received
- ✅ Transparency: Can track report status
- ✅ Response time: Professional responds within 2 hours (urgent cases)
- ✅ Safety: Emergency contacts always visible

### For NGOs:
- ✅ Efficiency: All cases in one dashboard
- ✅ Prioritization: Urgent cases highlighted
- ✅ Communication: Can message users through app
- ✅ Tracking: Can update case status easily

---

## 🎯 Next Steps

### Option 1: Focus on AI & Reporting First
1. Deploy AI improvements (we just made)
2. Improve crisis alert UI
3. Add report tracking
4. THEN build NGO system

### Option 2: Build Complete NGO System
1. NGO application page
2. NGO dashboard
3. Case management
4. Notifications
5. In-app messaging

---

**Recommendation:** Start with **Option 1** - Fix user-facing issues first, then build NGO system properly.

**Why?** 
- Users need to see improvements immediately
- NGO system is complex and needs time
- Can test reporting flow before adding NGO features

---

**Last Updated:** December 3, 2026  
**Status:** Needs Improvement ⚠️  
**Priority:** HIGH 🔴

