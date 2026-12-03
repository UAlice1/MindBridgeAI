# NGO Management System - Workflow Diagrams

## 🔄 Complete System Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                     YourVoice NGO Management System                  │
└─────────────────────────────────────────────────────────────────────┘

┌────────────────┐                                      ┌──────────────┐
│   NGO Visits   │                                      │ Admin Visits │
│   Platform     │                                      │   Platform   │
└───────┬────────┘                                      └──────┬───────┘
        │                                                       │
        ▼                                                       ▼
┌────────────────┐                                      ┌──────────────┐
│ /ngo/register  │                                      │/admin/login  │
│                │                                      │              │
│ Fills form:    │                                      │ Email + Pass │
│ - Org details  │                                      └──────┬───────┘
│ - Contact info │                                             │
│ - Service areas│                                             ▼
│ - Coverage     │                                      ┌──────────────┐
│ - Credentials  │                                      │   JWT Token  │
└───────┬────────┘                                      │   Generated  │
        │                                               └──────┬───────┘
        ▼                                                      │
┌────────────────┐                                             ▼
│ POST /api/ngo/ │                                      ┌──────────────┐
│    register    │                                      │   Dashboard  │
└───────┬────────┘                                      │              │
        │                                               │ Stats:       │
        ▼                                               │ - Total NGOs │
┌────────────────┐         ┌──────────────┐           │ - Pending    │
│  Save to DB    │────────▶│ Create Admin │           │ - Approved   │
│ Status: PENDING│         │ Notification │           │ - Notifs     │
└───────┬────────┘         └──────────────┘           └──────┬───────┘
        │                                                      │
        ▼                                                      ▼
┌────────────────┐                                      ┌──────────────┐
│ Success Page   │                                      │  View NGOs   │
│                │                                      │              │
│ "Awaiting      │                                      │ Tabs:        │
│  Approval"     │                                      │ - Overview   │
└────────────────┘                                      │ - Pending    │
                                                        │ - All        │
                                                        │ - Notifs     │
                                                        └──────┬───────┘
                                                               │
                                                               ▼
                                                        ┌──────────────┐
                                                        │Click NGO Row │
                                                        └──────┬───────┘
                                                               │
                                                               ▼
                                                        ┌──────────────┐
                                                        │ NGO Details  │
                                                        │              │
                                                        │ - Full info  │
                                                        │ - Documents  │
                                                        │ - Staff      │
                                                        └──────┬───────┘
                                                               │
                                                               ▼
                                                        ┌──────────────┐
                                                        │ Admin Action │
                                                        └──────┬───────┘
                                                               │
                                    ┌──────────────────────────┴───────────────────────┐
                                    ▼                                                   ▼
                            ┌──────────────┐                                   ┌──────────────┐
                            │   APPROVE    │                                   │   REJECT     │
                            │              │                                   │              │
                            │ PUT /verify  │                                   │ PUT /verify  │
                            │ status:      │                                   │ status:      │
                            │ APPROVED     │                                   │ REJECTED     │
                            └──────┬───────┘                                   │ + reason     │
                                   │                                           └──────┬───────┘
                                   │                                                  │
                                   ▼                                                  ▼
                            ┌──────────────┐                                   ┌──────────────┐
                            │ Update DB:   │                                   │ Update DB:   │
                            │ - isActive   │                                   │ - isActive   │
                            │   = true     │                                   │   = false    │
                            │ - verifiedAt │                                   │ - rejection  │
                            │ - verifiedBy │                                   │   Reason     │
                            └──────┬───────┘                                   └──────────────┘
                                   │
                                   ▼
                            ┌──────────────┐
                            │ NGO Can Login│
                            │              │
                            │ POST /login  │
                            │              │
                            │ Email + Pass │
                            └──────┬───────┘
                                   │
                                   ▼
                            ┌──────────────┐
                            │ JWT Token    │
                            │ type: 'ngo'  │
                            └──────────────┘
```

## 📋 Admin Dashboard Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  YourVoice Admin Portal                    [Create NGO] [Logout]    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌─────────┐│
│  │ Total NGOs   │  │ Pending      │  │ Approved     │  │ Notifs  ││
│  │      3       │  │      1 🟠    │  │      2 🟢    │  │   1 🔵  ││
│  └──────────────┘  └──────────────┘  └──────────────┘  └─────────┘│
│                                                                      │
│  ┌────┬─────────┬─────────┬────────────────┐                       │
│  │ Overview │ Pending NGOs │ All NGOs │ Notifications │            │
│  └────┴─────────┴─────────┴────────────────┘                       │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐│
│  │ 🔍 Search: [                                                 ] ││
│  ├────────────────────────────────────────────────────────────────┤│
│  │ Name           │ Reg #      │ Contact       │ Status  │ Action││
│  ├────────────────────────────────────────────────────────────────┤│
│  │ Hope Foundation│ NGO-2024-1 │ contact@...   │🟠Pending│  👁️  ││
│  │ Youth Center   │ NGO-2024-2 │ info@...      │🟢Approved│  👁️  ││
│  │ Crisis Support │ NGO-2024-3 │ support@...   │🔴Rejected│  👁️  ││
│  └────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────┘
```

## 🔍 NGO Detail View

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Back to Dashboard          [✅ Approve NGO] [❌ Reject NGO]       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Hope Foundation Rwanda                              🟠 PENDING      │
│  NGO-2024-001                                                        │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ 📧 contact@hopefoundation.rw    📍 KN 5 Ave, Nyarugenge     │  │
│  │ 📞 +250788123456                📅 Submitted: Dec 3, 2026    │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  Service Areas:                                                      │
│  [Mental Health] [Counseling] [Community Support]                   │
│                                                                      │
│  Coverage Provinces:                                                 │
│  [Kigali] [Eastern]                                                  │
│                                                                      │
│  Description:                                                        │
│  We provide mental health support and counseling services to        │
│  vulnerable communities across Rwanda...                             │
│                                                                      │
│  ┌─ Verification Documents ────────────────────────────────────┐   │
│  │ 📄 registration_certificate.pdf           [View]            │   │
│  │ 📄 tax_clearance_2024.pdf                [View]            │   │
│  └────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─ Staff Members ──────────────────────────────────────────────┐  │
│  │ 👤 John Doe - Director                                       │  │
│  │    john@hopefoundation.rw                                    │  │
│  │ 👤 Jane Smith - Counselor                                    │  │
│  │    jane@hopefoundation.rw                                    │  │
│  └────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

## 🔔 Notification Panel

```
┌─────────────────────────────────────────────────────────────────┐
│  Notifications                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🔔 New NGO Registration                            [🔗] [✓]    │
│     Hope Foundation Rwanda has registered                       │
│     3 minutes ago                                   [NEW] 🟣    │
│  ──────────────────────────────────────────────────────────────│
│  🔔 NGO Document Uploaded                           [🔗] [✓]    │
│     New REGISTRATION_CERTIFICATE uploaded                       │
│     1 hour ago                                                  │
│  ──────────────────────────────────────────────────────────────│
│  ✓ Crisis Report Submitted                                      │
│     High-priority report needs attention                        │
│     2 hours ago                                                 │
│  ──────────────────────────────────────────────────────────────│
└─────────────────────────────────────────────────────────────────┘
```

## 🏗️ Create NGO Modal

```
┌─────────────────────────────────────────────────────────────────┐
│  Create New NGO                                              [X] │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Organization Information                                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Organization Name: [                                    ]│  │
│  │ Registration #:    [                                    ]│  │
│  │ Description:       [                                    ]│  │
│  │                    [                                    ]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Contact Information                                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Email:    [                    ] Phone: [               ]│  │
│  │ Password: [                    ] Website: [             ]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Location                                                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Address:  [                                             ]│  │
│  │ Province: [Kigali ▼]           District: [             ]│  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Service Areas *                                                 │
│  [Mental Health] [GBV] [Counseling] [Legal Aid]                │
│  [Healthcare] [Education] [Community] [Crisis]                  │
│                                                                  │
│  Coverage Provinces *                                            │
│  [Kigali] [Eastern] [Northern] [Southern] [Western]            │
│                                                                  │
│  ────────────────────────────────────────────────────────────  │
│                                   [Cancel] [Create & Approve]   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Architecture

```
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │
       │ HTTP Request
       │
       ▼
┌──────────────┐
│   Routes     │
│ /api/ngo/*   │
│ /api/admin/* │
└──────┬───────┘
       │
       │ Express Middleware
       │
       ▼
┌──────────────┐
│ Auth Check   │
│ JWT Verify   │
└──────┬───────┘
       │
       │ Validated Request
       │
       ▼
┌──────────────┐
│ Controllers  │
│ ngo.routes   │
│ admin.routes │
└──────┬───────┘
       │
       │ Business Logic
       │
       ▼
┌──────────────┐
│ Prisma ORM   │
│ Database     │
│ Operations   │
└──────┬───────┘
       │
       │ SQL Queries
       │
       ▼
┌──────────────┐
│ SQLite DB    │
│ dev.db       │
└──────┬───────┘
       │
       │ Results
       │
       ▼
┌──────────────┐
│ JSON Response│
│ Back to      │
│ Browser      │
└──────────────┘
```

## 🎯 State Management Flow

```
NGO Registration Form State:
┌────────────────────────────────────┐
│ formData: {                        │
│   name: string                     │
│   email: string                    │
│   phone: string                    │
│   password: string                 │
│   registrationNumber: string       │
│   description: string              │
│   ...                              │
│ }                                  │
│                                    │
│ selectedServiceAreas: string[]     │
│ selectedProvinces: string[]        │
│                                    │
│ loading: boolean                   │
│ submitted: boolean                 │
└────────────────────────────────────┘
         │
         │ User fills form
         │
         ▼
┌────────────────────────────────────┐
│ handleSubmit()                     │
│ - Validate inputs                  │
│ - POST to /api/ngo/register        │
│ - Set loading = true               │
└────────────────────────────────────┘
         │
         │ API Response
         │
         ▼
┌────────────────────────────────────┐
│ Success: submitted = true          │
│ Show success page                  │
│                                    │
│ Error: Show toast                  │
│ Keep form open                     │
└────────────────────────────────────┘

Admin Dashboard State:
┌────────────────────────────────────┐
│ stats: {                           │
│   ngos: { total, pending,          │
│           approved, rejected }     │
│   notifications: { unread }        │
│   reports: { total }               │
│ }                                  │
│                                    │
│ activeTab: string                  │
└────────────────────────────────────┘
         │
         │ Fetch on mount
         │
         ▼
┌────────────────────────────────────┐
│ GET /api/admin/dashboard/stats     │
└────────────────────────────────────┘
         │
         │ Update stats
         │
         ▼
┌────────────────────────────────────┐
│ Display in dashboard cards         │
│ - Total NGOs                       │
│ - Pending (with badge)             │
│ - Approved                         │
│ - Notifications                    │
└────────────────────────────────────┘
```

## 📊 Database Relationships

```
┌──────────┐
│   User   │
│          │
│ id       │
│ hash     │
└────┬─────┘
     │
     │ 1:N
     │
     ▼
┌──────────┐
│  Report  │
│          │
│ id       │
│ userId   │───────┐
└──────────┘       │
                   │ 1:N
┌──────────┐       │
│   NGO    │       │
│          │       │
│ id       │       ▼
│ name     │  ┌──────────┐
│ email    │  │ Referral │
│ status   │  │          │
└────┬─────┘  │ reportId │
     │        │ ngoId    │
     │ 1:N    └──────────┘
     │
     ▼
┌──────────────┐
│ NGODocument  │
│              │
│ id           │
│ ngoId        │
│ docType      │
│ filePath     │
└──────────────┘
     │
     │ 1:N
     │
     ▼
┌──────────────┐
│  NGOStaff    │
│              │
│ id           │
│ ngoId        │
│ name         │
│ email        │
└──────────────┘

┌──────────┐
│  Admin   │
│          │
│ id       │
│ email    │
│ role     │
└────┬─────┘
     │
     │ 1:N
     │
     ▼
┌──────────────────┐
│ AdminNotification│
│                  │
│ id               │
│ type             │
│ message          │
│ relatedId        │
└──────────────────┘
```

This diagram shows the complete workflow from NGO registration through admin approval, with detailed UI mockups and data flow architecture!
