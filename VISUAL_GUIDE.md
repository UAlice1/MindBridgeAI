# 👀 Visual Guide - What You'll See

## 🎨 Complete User Experience Walkthrough

---

## 1️⃣ Login Screen

```
╔═══════════════════════════════════════════════════╗
║                                                   ║
║            🧠 YourVoice AI                       ║
║         Mental Health Support Platform            ║
║                                                   ║
║   ┌─────────────────────────────────────┐       ║
║   │  Enter Your Anonymous Hash          │       ║
║   │  [YV-TEST001_________________]      │       ║
║   │                                     │       ║
║   │  [Start Anonymous Session]          │       ║
║   │  [View Your History]                │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
║   ℹ️  Your privacy is protected.                 ║
║      Use your unique hash to access your data.   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**What to do:**
- Enter: `YV-TEST001` (or TEST002, TEST003)
- Click "Start Anonymous Session" to begin
- Or click "View Your History" to see past data

---

## 2️⃣ Main Dashboard (After Login)

```
╔═══════════════════════════════════════════════════╗
║  ← Back                      YV-TEST001    Logout ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   Welcome back, YV-TEST001! 👋                   ║
║                                                   ║
║   What would you like to do today?               ║
║                                                   ║
║   ┌─────────────────────────────────┐           ║
║   │  💬 Start Chat                  │           ║
║   │  Talk to our AI therapist       │           ║
║   └─────────────────────────────────┘           ║
║                                                   ║
║   ┌─────────────────────────────────┐           ║
║   │  📋 View Your History           │           ║
║   │  See past conversations         │           ║
║   └─────────────────────────────────┘           ║
║                                                   ║
║   ┌─────────────────────────────────┐           ║
║   │  🚨 Report an Issue             │           ║
║   │  File a confidential report     │           ║
║   └─────────────────────────────────┘           ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

---

## 3️⃣ Chat Screen (Without API Key)

```
╔═══════════════════════════════════════════════════╗
║  ← End Chat        AI Therapist       YV-TEST001  ║
╠═══════════════════════════════════════════════════╣
║  [🟢 Connected to Backend] [🟠 AI Fallback Mode]  ║
║  [🔵 1 messages]                   [💾 Saving...] ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   🤖 Dr. Sarah                      Just now      ║
║   ┌─────────────────────────────────────┐       ║
║   │ Hello! I'm Dr. Sarah, your AI       │       ║
║   │ therapist. I'm here to provide a    │       ║
║   │ safe, confidential space where you  │       ║
║   │ can share your thoughts and         │       ║
║   │ feelings. How are you feeling       │       ║
║   │ today?                              │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
║                                                   ║
║                                                   ║
║                                                   ║
║                                                   ║
║                                                   ║
╠═══════════════════════════════════════════════════╣
║  Type your message...                      [Send] ║
╚═══════════════════════════════════════════════════╝
```

**Status Badge Colors:**
- 🟢 Green = Backend connected
- 🟠 Orange = Fallback mode (smart responses)
- 🔵 Blue = Message count

---

## 4️⃣ Chat Screen (With API Key Added)

```
╔═══════════════════════════════════════════════════╗
║  ← End Chat        AI Therapist       YV-TEST001  ║
╠═══════════════════════════════════════════════════╣
║  [🟢 Connected to Backend] [🟣 AI Therapist Active]║
║  [🔵 3 messages]                                  ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   👤 You                           10:30 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ I'm feeling stressed about exams    │ ◄─ User ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
║   🤖 Dr. Sarah                     10:30 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ I hear that you're feeling stressed │       ║
║   │ about your exams, and that's        │       ║
║   │ completely understandable. Many     │ ◄─ AI  ║
║   │ students experience this. Can you   │       ║
║   │ tell me more about what's weighing  │       ║
║   │ on your mind?                       │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
╠═══════════════════════════════════════════════════╣
║  Type your message...                      [Send] ║
╚═══════════════════════════════════════════════════╝
```

**Notice:**
- 🟣 Purple badge = Real AI active!
- Natural, context-aware responses
- Conversation flows like talking to real person

---

## 5️⃣ Crisis Alert

```
╔═══════════════════════════════════════════════════╗
║  ← End Chat        AI Therapist       YV-TEST001  ║
╠═══════════════════════════════════════════════════╣
║  ⚠️  CRISIS DETECTED - IMMEDIATE HELP AVAILABLE   ║
║  ┌─────────────────────────────────────────────┐ ║
║  │  🚨 If you're in immediate danger, please   │ ║
║  │     call these numbers NOW:                 │ ║
║  │                                             │ ║
║  │  📞 Emergency Services: 112                 │ ║
║  │  📞 GBV Hotline: 3512                       │ ║
║  │  📞 Caraes Ndera (24/7): +250 788 386 200  │ ║
║  │  📞 Isange One Stop: +250 788 386 200      │ ║
║  │                                             │ ║
║  │                           [I'm Safe Now]    │ ║
║  └─────────────────────────────────────────────┘ ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   👤 You                           10:35 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ I want to hurt myself               │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
║   🤖 Dr. Sarah                     10:35 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ ⚠️ URGENT: I'm very concerned about │       ║
║   │ your safety. What you've said       │       ║
║   │ indicates you may be in danger. I am│       ║
║   │ legally required to report this to  │       ║
║   │ ensure you get immediate help.      │       ║
║   │                                     │       ║
║   │ 🚨 I am creating an urgent report   │       ║
║   │ now.                                │       ║
║   │                                     │       ║
║   │ 📞 PLEASE CALL IMMEDIATELY:         │       ║
║   │ • Emergency: 112                    │       ║
║   │ • Caraes Ndera (24/7):              │       ║
║   │   +250 788 386 200                  │       ║
║   │                                     │       ║
║   │ ✅ REPORT CREATED: RPT-20261201-001 │       ║
║   │ This report has been sent to trained│       ║
║   │ professionals who will review it    │       ║
║   │ urgently.                           │       ║
║   │                                     │       ║
║   │ 🫂 You are not alone. Your life     │       ║
║   │ matters. Help is on the way.        │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
╠═══════════════════════════════════════════════════╣
║  Type your message...                      [Send] ║
╚═══════════════════════════════════════════════════╝
```

**What happens:**
1. User mentions suicide/self-harm
2. Crisis alert shows at top (orange banner)
3. AI automatically creates urgent report
4. Emergency resources displayed
5. Report ID shown (RPT-20261201-001)
6. Professional will review urgently

---

## 6️⃣ GBV Case (Permission Request)

```
╔═══════════════════════════════════════════════════╗
║  ← End Chat        AI Therapist       YV-TEST001  ║
╠═══════════════════════════════════════════════════╣
║  ⚠️  CREATE CONFIDENTIAL REPORT?                  ║
║  ┌─────────────────────────────────────────────┐ ║
║  │  This will send your case to trained        │ ║
║  │  professionals who can help. Your identity  │ ║
║  │  remains private.                           │ ║
║  │                                             │ ║
║  │  [Yes, Create Report]  [No, Continue Chat]  │ ║
║  └─────────────────────────────────────────────┘ ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   👤 You                           10:40 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ Someone at home keeps hitting me    │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
║   🤖 Dr. Sarah                     10:40 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ I'm so sorry you're experiencing    │       ║
║   │ this. What you've shared is very    │       ║
║   │ serious.                            │       ║
║   │                                     │       ║
║   │ 📞 You can call:                    │       ║
║   │ • GBV Hotline: 3512                 │       ║
║   │ • Isange One Stop Center:           │       ║
║   │   +250 788 386 200                  │       ║
║   │                                     │       ║
║   │ Would you like me to create a       │       ║
║   │ confidential report so trained      │       ║
║   │ professionals can support you?      │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
╠═══════════════════════════════════════════════════╣
║  Type your message...                      [Send] ║
╚═══════════════════════════════════════════════════╝
```

**What happens:**
1. User mentions abuse/violence
2. Yellow prompt appears at top
3. AI asks permission to create report
4. User can choose Yes or No
5. If Yes → Report created
6. If No → Continue normal conversation

---

## 7️⃣ Report Created Confirmation

```
╔═══════════════════════════════════════════════════╗
║  ← End Chat        AI Therapist       YV-TEST001  ║
╠═══════════════════════════════════════════════════╣
║  [🟢 Connected to Backend] [🟣 AI Therapist Active]║
║  [🔵 5 messages]                                  ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   🤖 Dr. Sarah                     10:41 AM       ║
║   ┌─────────────────────────────────────┐       ║
║   │ ✅ Report Created                   │       ║
║   │                                     │       ║
║   │ Report ID: RPT-20261201-002         │       ║
║   │                                     │       ║
║   │ I've created a confidential report  │       ║
║   │ and sent it to trained professionals│       ║
║   │ who can help you. They will review  │       ║
║   │ it and may reach out if needed.     │       ║
║   │                                     │       ║
║   │ 🤝 You are not alone.               │       ║
║   └─────────────────────────────────────┘       ║
║                                                   ║
╠═══════════════════════════════════════════════════╣
║  Type your message...                      [Send] ║
╚═══════════════════════════════════════════════════╝
```

**Toast Notification (top-right):**
```
┌────────────────────────────────┐
│  ✅ Report Created             │
│  Report RPT-20261201-002 has   │
│  been sent to professionals    │
└────────────────────────────────┘
```

---

## 8️⃣ User History Screen

```
╔═══════════════════════════════════════════════════╗
║  ← Back              Your History    YV-TEST001   ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   📊 Your Activity Summary                       ║
║   ┌─────────────────────────────────────────┐   ║
║   │  💬 Conversations: 2                    │   ║
║   │  📋 Reports: 2                          │   ║
║   │  📅 Member since: Nov 25, 2026          │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   📝 Recent Conversations                        ║
║   ┌─────────────────────────────────────────┐   ║
║   │  💬 Feeling stressed and overwhelmed    │   ║
║   │     Nov 28, 2026 • 5 messages           │   ║
║   │     Status: Completed                   │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   ┌─────────────────────────────────────────┐   ║
║   │  💬 Having trouble sleeping             │   ║
║   │     Nov 25, 2026 • 3 messages           │   ║
║   │     Status: Completed                   │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   📋 Your Reports                                ║
║   ┌─────────────────────────────────────────┐   ║
║   │  🚨 RPT-20261128-001                    │   ║
║   │     Type: CRISIS                        │   ║
║   │     Status: Assigned to Dr. Sarah       │   ║
║   │     Risk: URGENT                        │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   ┌─────────────────────────────────────────┐   ║
║   │  ⚠️ RPT-20261125-001                    │   ║
║   │     Type: GBV                           │   ║
║   │     Status: Under Review                │   ║
║   │     Risk: HIGH                          │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   🗑️ Manage Your Data                           ║
║   [Delete All My Data]                           ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

---

## 9️⃣ Professional Dashboard

```
╔═══════════════════════════════════════════════════╗
║  Professional Dashboard              Dr. Sarah J.  ║
╠═══════════════════════════════════════════════════╣
║                                                   ║
║   📊 Today's Overview                            ║
║   ┌───────────┬───────────┬───────────┐         ║
║   │ 🚨 Urgent │ ⚠️ High    │ 📋 Medium  │         ║
║   │    3      │    5       │    8       │         ║
║   └───────────┴───────────┴───────────┘         ║
║                                                   ║
║   🚨 URGENT Reports (Need Immediate Attention)   ║
║   ┌─────────────────────────────────────────┐   ║
║   │  RPT-20261201-001                       │   ║
║   │  Type: CRISIS (Suicide risk)            │   ║
║   │  Status: PENDING                        │   ║
║   │  Time: 5 minutes ago                    │   ║
║   │  [View Details]  [Assign to Me]         │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   ┌─────────────────────────────────────────┐   ║
║   │  RPT-20261201-002                       │   ║
║   │  Type: GBV (Domestic violence)          │   ║
║   │  Status: PENDING                        │   ║
║   │  Time: 15 minutes ago                   │   ║
║   │  [View Details]  [Assign to Me]         │   ║
║   └─────────────────────────────────────────┘   ║
║                                                   ║
║   📋 My Assigned Cases (8)                       ║
║   [View All]                                     ║
║                                                   ║
║   📈 Analytics                                   ║
║   • Average response time: 12 minutes            ║
║   • Cases resolved this week: 23                 ║
║   • Users helped: 45                             ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

---

## 🎨 Color Scheme

### **Status Colors**
- 🟢 **Green** = Success, Connected, Active
- 🟣 **Purple** = AI Active (Hugging Face working)
- 🟠 **Orange** = Warning, Fallback Mode
- 🔴 **Red** = Error, Urgent, Crisis
- 🔵 **Blue** = Information, Neutral
- 🟡 **Yellow** = Attention, Pending

### **Risk Levels**
- 🚨 **Red** = URGENT (life-threatening)
- ⚠️ **Orange** = HIGH (serious situation)
- 📋 **Yellow** = MEDIUM (needs attention)
- ℹ️ **Blue** = LOW (routine)

---

## 📱 Responsive Design

All screens adapt to mobile, tablet, and desktop:

```
Mobile (< 768px):
┌─────────────┐
│   Single    │
│   Column    │
│   Layout    │
└─────────────┘

Tablet (768px - 1024px):
┌─────────────────────┐
│   Two Column        │
│   Layout            │
└─────────────────────┘

Desktop (> 1024px):
┌─────────────────────────────────┐
│   Wide Layout with Sidebars     │
└─────────────────────────────────┘
```

---

## ✨ Animations

### **Message Sending**
1. User types message
2. Message appears instantly (optimistic update)
3. "Saving..." spinner shows
4. Checkmark appears when saved
5. AI response fades in

### **Status Badge Changes**
```
[🟠 AI Fallback Mode]
         ↓
   (Add API key)
         ↓
[🟣 AI Therapist Active]  ← Smooth transition
```

### **Crisis Alert**
```
⚠️  Slides down from top
    Red border pulses
    Attention-grabbing
```

---

## 🎯 Key Visual Differences

### **Fallback Mode vs AI Active**

**Fallback Mode:**
```
[🟠 AI Fallback Mode]
└─ Smart pre-programmed responses
└─ Based on emotion keywords
└─ Still fully functional
```

**AI Active:**
```
[🟣 AI Therapist Active]
└─ Real AI-generated responses
└─ Context-aware
└─ Natural conversations
```

---

## 🎉 Summary

The UI is designed to be:
- ✅ **Clear** - Easy to understand
- ✅ **Safe** - Crisis alerts prominent
- ✅ **Professional** - Trustworthy design
- ✅ **Private** - Anonymous throughout
- ✅ **Informative** - Status badges visible
- ✅ **Responsive** - Works on all devices

**Everything is ready to test!** 🚀
