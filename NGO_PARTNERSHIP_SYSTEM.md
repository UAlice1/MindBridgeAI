# 🤝 YourVoice NGO Partnership System

## Overview
Complete system for NGO partner onboarding, case management, and collaboration.

---

## 🎯 How NGOs Approach YourVoice

### 1. **Discovery & Interest**
NGOs learn about YourVoice through:
- **Rwanda Mental Health Associations**
- **Ministry of Health partnerships**
- **Direct outreach from YourVoice team**
- **Peer NGO recommendations**
- **YourVoice public website** with "Partner with Us" page

### 2. **Application Process**

#### Step 1: Online Application
NGOs visit: `https://yourvoice.rw/partners/apply`

**Application Form Collects:**
- Organization name & registration number
- Type (Hospital, NGO, Government Agency, Hotline)
- Services offered (crisis counseling, medical, legal, shelter, etc.)
- Coverage area (province, district, nationwide)
- Contact information (official email, phone, address)
- 24/7 availability status
- Languages supported
- Case types handled (GBV, suicide, abuse, mental health, etc.)
- Current capacity (how many cases per month)
- Professional staff qualifications
- References & verification documents

#### Step 2: YourVoice Team Review
- **Verification process**: Check Rwanda NGO registry, Ministry of Health accreditation
- **Background check**: Contact references, verify staff credentials
- **Capacity assessment**: Site visit if needed
- **Approval decision**: 7-14 days

#### Step 3: Onboarding
Once approved:
- **Partnership agreement signed** (MOU - Memorandum of Understanding)
- **NGO account created** in YourVoice system
- **Staff training session**: How to use the platform, data privacy, crisis protocols
- **Dashboard access granted**
- **Integration testing**: Test case referrals

#### Step 4: Go Live
- NGO added to live database
- Begins receiving case referrals
- Listed on user-facing app

---

## 🖥️ NGO Dashboard Features

### Landing Page After Login
```
╔════════════════════════════════════════════════════════════════╗
║  🏥 Isange One Stop Center — CHUK Dashboard                   ║
║  Welcome back, Dr. Uwase                                       ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  📊 Today's Overview                                           ║
║  ┌────────────┬────────────┬────────────┬────────────┐       ║
║  │ 🆕 New     │ 📋 Active  │ ⚠️ Urgent  │ ✅ This Week│      ║
║  │    5       │    12      │     2      │    23       │       ║
║  └────────────┴────────────┴────────────┴────────────┘       ║
║                                                                ║
║  ⚠️ URGENT CASES (Require Immediate Response)                 ║
║  ┌──────────────────────────────────────────────────────┐    ║
║  │ 🔴 RPT-20261203-ABC123                               │    ║
║  │ Type: CRISIS (Suicide risk)                          │    ║
║  │ Referred: 2 hours ago                                │    ║
║  │ User: YV-TEST001                                     │    ║
║  │ [View Details] [Accept Case] [Decline]              │    ║
║  └──────────────────────────────────────────────────────┘    ║
║  ┌──────────────────────────────────────────────────────┐    ║
║  │ 🟠 RPT-20261203-XYZ789                               │    ║
║  │ Type: GBV (Sexual assault)                           │    ║
║  │ Referred: 4 hours ago                                │    ║
║  │ Location: Nyarugenge                                 │    ║
║  │ [View Details] [Accept Case] [Decline]              │    ║
║  └──────────────────────────────────────────────────────┘    ║
║                                                                ║
║  📋 ACTIVE CASES                                               ║
║  ┌──────────────────────────────────────────────────────┐    ║
║  │ 🟢 RPT-20261201-DEF456                               │    ║
║  │ Type: MENTAL_HEALTH (Depression)                     │    ║
║  │ Accepted: 2 days ago                                 │    ║
║  │ Follow-up due: Today                                 │    ║
║  │ [Update Status] [Add Notes] [View Full Case]        │    ║
║  └──────────────────────────────────────────────────────┘    ║
║                                                                ║
║  Navigation: [All Cases] [Analytics] [My Profile] [Help]     ║
╚════════════════════════════════════════════════════════════════╝
```

### Case Detail View
```
╔════════════════════════════════════════════════════════════════╗
║  📄 Case: RPT-20261203-ABC123                                 ║
║  Status: PENDING YOUR RESPONSE                                 ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  ⚠️ URGENT — CRISIS (Suicide Risk)                            ║
║  Referred: December 3, 2026 at 10:15 AM                       ║
║  Time Elapsed: 2 hours 15 minutes                             ║
║                                                                ║
║  ── User Information ──                                        ║
║  Anonymous ID: YV-TEST001                                      ║
║  Contact: [User chose anonymous — no contact info]            ║
║  Location: Kigali, Nyarugenge District                        ║
║                                                                ║
║  ── Case Details ──                                            ║
║  Description:                                                  ║
║  "User expressed active suicidal ideation with plan.          ║
║   Mentioned feeling hopeless and isolated. Immediate          ║
║   intervention recommended."                                   ║
║                                                                ║
║  Risk Assessment: URGENT                                       ║
║  AI Confidence: High (95%)                                     ║
║  Keywords Detected: suicide, end my life, no hope             ║
║                                                                ║
║  ── Conversation Context ──                                    ║
║  [View full conversation transcript]                           ║
║                                                                ║
║  Last 3 messages:                                              ║
║  User: "I don't see the point anymore"                        ║
║  AI: "I'm very concerned about what you're sharing..."        ║
║  User: "I want to end my life"                                ║
║                                                                ║
║  ── Your Actions ──                                            ║
║  ┌────────────────────────────────────────────────────────┐  ║
║  │ ✅ Accept Case                                         │  ║
║  │ Assign to: [Dr. Uwase ▼]                              │  ║
║  │ Priority: [URGENT ▼]                                   │  ║
║  │ Expected response time: [Within 1 hour ▼]             │  ║
║  │                                                        │  ║
║  │ Internal Notes (not visible to user):                 │  ║
║  │ [______________________________________]               │  ║
║  │                                                        │  ║
║  │ [Confirm & Accept Case]                               │  ║
║  └────────────────────────────────────────────────────────┘  ║
║                                                                ║
║  OR                                                            ║
║                                                                ║
║  ┌────────────────────────────────────────────────────────┐  ║
║  │ ❌ Decline Case                                        │  ║
║  │ Reason: [At capacity / Outside expertise / Other ▼]   │  ║
║  │ Suggested referral: [Other NGO ▼]                     │  ║
║  │ [Confirm Decline]                                     │  ║
║  └────────────────────────────────────────────────────────┘  ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
```

### After Accepting a Case
```
╔════════════════════════════════════════════════════════════════╗
║  📄 Case: RPT-20261203-ABC123                                 ║
║  Status: IN PROGRESS — Assigned to Dr. Uwase                  ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  ✅ Case accepted on Dec 3, 2026 at 12:30 PM                  ║
║                                                                ║
║  ── Next Steps ──                                              ║
║  How will you contact this person?                            ║
║                                                                ║
║  ⚠️ User is ANONYMOUS — They did not provide contact info     ║
║                                                                ║
║  Option 1: Send In-App Message                                ║
║  ┌────────────────────────────────────────────────────────┐  ║
║  │ YourVoice will notify them in the app:                 │  ║
║  │                                                        │  ║
║  │ Your message:                                          │  ║
║  │ ┌────────────────────────────────────────────────┐    │  ║
║  │ │ Hello, I'm Dr. Uwase from Isange Center.      │    │  ║
║  │ │ I received your case and I'm here to help...  │    │  ║
║  │ └────────────────────────────────────────────────┘    │  ║
║  │                                                        │  ║
║  │ [Send Message]                                         │  ║
║  └────────────────────────────────────────────────────────┘  ║
║                                                                ║
║  Option 2: Mark for Follow-Up                                 ║
║  ┌────────────────────────────────────────────────────────┐  ║
║  │ Follow-up date: [Dec 4, 2026 ▼]                       │  ║
║  │ Follow-up method: [Phone call / In-person visit ▼]    │  ║
║  │ Notes: [______________________________]                │  ║
║  │ [Schedule Follow-Up]                                   │  ║
║  └────────────────────────────────────────────────────────┘  ║
║                                                                ║
║  ── Case Updates ──                                            ║
║  Timeline:                                                     ║
║  🔵 Dec 3, 12:30 PM — Case accepted by Dr. Uwase              ║
║  🔵 Dec 3, 10:15 AM — Referred to Isange CHUK                 ║
║  🔵 Dec 3, 10:00 AM — Report created (automatic)              ║
║                                                                ║
║  Add Status Update:                                            ║
║  ┌────────────────────────────────────────────────────────┐  ║
║  │ Status: [In Progress ▼]                                │  ║
║  │ Update: [________________________________]              │  ║
║  │         [________________________________]              │  ║
║  │ [Save Update]                                          │  ║
║  └────────────────────────────────────────────────────────┘  ║
║                                                                ║
║  ── Professional Notes (Internal Only) ──                     ║
║  [Add private notes here — not visible to user]               ║
║                                                                ║
║  [Mark Case Resolved] [Request More Info] [Transfer Case]    ║
╚════════════════════════════════════════════════════════════════╝
```

---

## 📊 NGO Analytics Dashboard

```
╔════════════════════════════════════════════════════════════════╗
║  📊 Analytics & Impact — Isange CHUK                          ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  ── This Month (December 2026) ──                             ║
║  ┌─────────────┬─────────────┬─────────────┬─────────────┐  ║
║  │ Referred    │ Accepted    │ Resolved    │ Avg Response│  ║
║  │    45       │    42 (93%) │    38       │   2.5 hrs   │  ║
║  └─────────────┴─────────────┴─────────────┴─────────────┘  ║
║                                                                ║
║  ── Case Type Breakdown ──                                    ║
║  GBV:            18 cases (40%)  ████████████░░░░░           ║
║  Crisis:         12 cases (27%)  ████████░░░░░░░░░           ║
║  Mental Health:  10 cases (22%)  ███████░░░░░░░░░░           ║
║  Child Abuse:     5 cases (11%)  ███░░░░░░░░░░░░░░           ║
║                                                                ║
║  ── Performance Metrics ──                                    ║
║  Average response time:        2.5 hours                      ║
║  Cases resolved:               38 (84%)                       ║
║  User satisfaction:            4.6/5.0 ⭐⭐⭐⭐⭐             ║
║  Follow-up completion rate:    92%                            ║
║                                                                ║
║  ── User Feedback ──                                          ║
║  "They helped me when I had nowhere to turn" — YV-USER123    ║
║  "Professional and compassionate care" — YV-USER456           ║
║                                                                ║
║  [Download Full Report] [Export Data] [View Trends]          ║
╚════════════════════════════════════════════════════════════════╝
```

---

## 🔄 NGO-to-YourVoice Communication Flow

### 1. **Case Notification System**
When a new case is referred to an NGO:

**Notification Channels:**
- ✉️ **Email**: Sent to NGO's registered email
- 📱 **SMS**: Urgent cases trigger SMS alerts
- 🔔 **Dashboard**: Red notification badge
- 📞 **Phone call**: For URGENT risk level (optional)

**Email Template:**
```
Subject: [URGENT] New Case Referral: RPT-20261203-ABC123

Dear Isange CHUK Team,

A new URGENT case has been referred to your organization through YourVoice.

Case ID: RPT-20261203-ABC123
Type: CRISIS (Suicide Risk)
Risk Level: URGENT
Location: Kigali, Nyarugenge
Referred: December 3, 2026 at 10:15 AM

⚠️ This case requires immediate attention.

Please log in to review and respond:
https://yourvoice.rw/ngo/dashboard/cases/RPT-20261203-ABC123

Time-sensitive: Please respond within 1 hour.

— YourVoice Crisis Response Team
```

### 2. **In-App Messaging**
NGOs can send messages to anonymous users through the platform:

**How it works:**
1. NGO writes message in dashboard
2. YourVoice delivers message in-app to user
3. User sees: "You have a message from Isange Center"
4. User can respond through app
5. Response routed back to NGO dashboard

**Privacy Protected:**
- No phone numbers or emails exchanged
- All communication through YourVoice platform
- User remains anonymous unless they choose to share contact info

### 3. **Status Update Notifications**
When NGO updates case status, user is notified:
```
╔════════════════════════════════════════════════════════════════╗
║  💬 Update on Your Case (RPT-20261203-ABC123)                 ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  Isange Center has accepted your case and assigned it to      ║
║  a professional counselor.                                     ║
║                                                                ║
║  What happens next:                                            ║
║  You will be contacted within 1 hour. If you provided         ║
║  contact information, they will reach out directly.           ║
║                                                                ║
║  If you need immediate help, call: 112 (Emergency)            ║
║                                                                ║
║  [View Full Update] [Send Message to Isange]                  ║
╚════════════════════════════════════════════════════════════════╝
```

---

## 🔐 Data Privacy & Security

### For NGOs:
- **Encrypted access**: All data transmitted via HTTPS/TLS
- **Role-based permissions**: Only assigned counselors see full case details
- **Audit logs**: All actions tracked (who accessed what, when)
- **GDPR/Rwanda Data Protection compliance**: Automatic data retention policies

### For Users:
- **Anonymous by default**: Users can remain completely anonymous
- **Control over data**: Users choose what to share
- **No data sold**: NGO partnerships are service-based, not data-based
- **Right to deletion**: Users can request case deletion (after professional review)

---

## 🎓 NGO Training & Support

### Initial Training (2-hour session)
1. **Platform navigation**: Dashboard tour, case review process
2. **Crisis protocols**: How to handle urgent cases, escalation procedures
3. **Data privacy**: Legal obligations, user anonymity, confidentiality
4. **Communication best practices**: In-app messaging, status updates
5. **Reporting & analytics**: How to track impact

### Ongoing Support
- **24/7 Technical support**: Email, phone, WhatsApp
- **Quarterly check-ins**: YourVoice team reviews performance, addresses concerns
- **Resource library**: Crisis response guides, best practices, case studies
- **Peer network**: Connect with other partner NGOs
- **Annual conference**: Share learnings, improve system

---

## 📈 Success Metrics

### For YourVoice:
- Number of partner NGOs
- Case acceptance rate (target: >90%)
- Average response time (target: <2 hours for urgent)
- User satisfaction with NGO support

### For NGOs:
- Cases received vs. capacity
- Response time performance
- Resolution rate
- User feedback scores
- Impact stories

---

## 🚀 Implementation Roadmap

### Phase 1: NGO Portal MVP (2 weeks)
- [ ] NGO application form page
- [ ] Admin review/approval system
- [ ] Basic NGO dashboard (view cases, accept/decline)
- [ ] Email notifications

### Phase 2: Enhanced Features (3 weeks)
- [ ] In-app messaging between NGOs and users
- [ ] Advanced analytics dashboard
- [ ] Mobile-responsive NGO portal
- [ ] SMS alerts for urgent cases

### Phase 3: Scale & Optimize (4 weeks)
- [ ] AI-powered case routing (match to best NGO)
- [ ] Multi-language support (Kinyarwanda, French)
- [ ] Integration with Rwanda Health Management Information System (RHMIS)
- [ ] Automated follow-up reminders

---

## 💼 Business Model

### For NGOs:
**Free to join** — YourVoice charges no fees to partner NGOs

**Value to NGOs:**
- Access to people who need help but wouldn't reach out otherwise
- Streamlined case management
- Data insights to improve services
- Increased visibility and impact

### For YourVoice:
**Revenue sources:**
- Government grants (Ministry of Health)
- International donor funding (WHO, UN agencies)
- Corporate social responsibility partnerships
- Freemium model (basic free, premium analytics for NGOs - future)

---

## ✅ Next Steps

1. **Build NGO application page** (`/partners/apply`)
2. **Create NGO dashboard** (case list, details, actions)
3. **Implement notification system** (email, SMS, in-app)
4. **Add in-app messaging** (NGO ↔ User)
5. **Build admin panel** (approve/manage NGO partners)
6. **Create training materials** (video guides, documentation)
7. **Launch pilot** with 3-5 NGOs (Isange Centers, Caraes Ndera)
8. **Iterate based on feedback**
9. **Scale nationwide**

---

**Ready to build this? Let's start with Phase 1! 🚀**
