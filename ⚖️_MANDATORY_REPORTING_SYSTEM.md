# ⚖️ MANDATORY REPORTING SYSTEM (Rwanda Law Compliance)

## 🇷🇼 LEGAL REQUIREMENT

**Rwanda law requires certain cases to be reported immediately to authorities.**

Your platform now follows **Rwanda's mandatory reporting laws**.

---

## 📋 THREE TYPES OF REPORTING

### **1. MANDATORY REPORTING** ⚠️ (Automatic - Required by Law)

**AI reports AUTOMATICALLY without asking user.**

**Cases that MUST be reported:**

#### **A. Child Abuse (Under 18)**
Keywords detected:
- "child abuse"
- "child molest"
- "child rape"
- "touching children"
- "minor abuse"

**Example:**
```
User: "My uncle is touching my 10-year-old sister"
       ↓
✅ AUTOMATIC REPORT CREATED (No prompt)
       ↓
AI: "⚠️ URGENT: This is a serious crime requiring 
     immediate intervention. I am legally required 
     to report this to protect the child.
     
     🚨 I am creating an urgent report now.
     
     📞 Call immediately:
     • Emergency: 112
     • Isange Center: +250 788 386 200
     
     ✅ REPORT CREATED: RPT-123456"
```

#### **B. Rape/Sexual Violence**
Keywords detected:
- "rape"
- "raped"
- "sexual assault"
- "forced sex"
- "defiled"

**Example:**
```
User: "I was raped last night"
       ↓
✅ AUTOMATIC REPORT CREATED (No prompt)
       ↓
AI: "⚠️ URGENT: I am legally required to report 
     this serious crime.
     
     🚨 Creating urgent report now.
     
     📞 Immediate help:
     • Emergency: 112
     • GBV Hotline: 3512
     • Isange Center: +250 788 386 200
     
     ✅ REPORT CREATED: RPT-456789
     
     You are not alone. Help is coming."
```

#### **C. Severe Life-Threatening Violence**
Keywords detected:
- "beaten unconscious"
- "tried to kill me"
- "stabbed"
- "shot"

**Example:**
```
User: "My husband tried to kill me with a knife"
       ↓
✅ AUTOMATIC REPORT CREATED (No prompt)
       ↓
Report sent to authorities immediately
```

#### **D. Human Trafficking**
Keywords detected:
- "trafficked"
- "forced into prostitution"
- "sold me"

---

### **2. OPTIONAL REPORTING** 💬 (Ask User Permission)

**AI asks user if they want to create report.**

**Cases where user chooses:**

#### **A. Domestic Violence (Non-Life-Threatening)**
Keywords:
- "abuse"
- "hits me"
- "beats me"
- "hurts me"

**Example:**
```
User: "My partner hits me sometimes"
       ↓
AI: "I'm sorry you're experiencing this.
     
     📞 You can call:
     • GBV Hotline: 3512
     • Isange Center: +250 788 386 200
     
     Would you like me to create a confidential 
     report so professionals can help you?"
       ↓
Buttons: [Yes, Create Report] [No, Continue Chat]
       ↓
USER DECIDES ✅
```

#### **B. Mental Health Crisis**
Keywords:
- "suicide"
- "kill myself"
- "want to die"
- "hurt myself"

**Example:**
```
User: "I'm thinking about suicide"
       ↓
AI: "I'm very concerned about you.
     
     📞 Please call immediately:
     • Emergency: 112
     • Caraes Ndera: +250 788 386 200
     
     Would you like me to create a report so 
     professionals can help you?"
       ↓
Buttons: [Yes, Create Report] [No, Continue Chat]
       ↓
USER DECIDES ✅
```

---

### **3. NO REPORTING** 💚 (Normal Support)

**AI provides support without reporting.**

**Cases that are just supportive conversation:**

Keywords:
- "I'm sad"
- "I'm stressed"
- "I'm anxious"
- "I'm worried"
- "I'm lonely"
- "I'm depressed" (mild)

**Example:**
```
User: "I'm feeling really stressed about exams"
       ↓
AI: "I hear you. Exam stress is very common.
     Let's talk about some coping strategies..."
       ↓
❌ No report created
✅ Just supportive conversation
```

---

## 📊 REPORTING DECISION TREE

```
User sends message
       ↓
AI analyzes content
       ↓
       ├─→ Mandatory keywords? (rape, child abuse, etc.)
       │   └─→ ✅ CREATE REPORT AUTOMATICALLY
       │       └─→ Notify user report was created
       │           └─→ Show emergency resources
       │
       ├─→ Sensitive keywords? (abuse, suicide, etc.)
       │   └─→ ❓ ASK USER PERMISSION
       │       ├─→ User says YES
       │       │   └─→ ✅ CREATE REPORT
       │       └─→ User says NO
       │           └─→ ❌ NO REPORT
       │               └─→ Continue chat
       │
       └─→ Normal conversation? (stress, sad, etc.)
           └─→ ❌ NO REPORT
               └─→ Provide support
```

---

## ⚖️ LEGAL JUSTIFICATION

### **Rwanda Law Requirements:**

**Law No. 68/2018 (Protection of Children):**
- Article 24: Mandatory reporting of child abuse
- Anyone aware of child abuse MUST report
- Includes sexual abuse, physical abuse, neglect

**Law No. 59/2008 (Prevention and Punishment of GBV):**
- Article 4: Mandatory reporting of GBV crimes
- Rape and sexual assault must be reported
- Life-threatening violence requires immediate intervention

**Penal Code:**
- Article 134: Failure to assist person in danger
- Article 189: Failure to report crime
- Serious crimes must be reported by anyone aware

### **Platform's Legal Obligation:**

✅ **MUST REPORT:**
- Child abuse/molestation
- Rape/sexual assault
- Life-threatening violence
- Human trafficking

⚠️ **MAY REPORT (with consent):**
- Domestic violence (non-severe)
- Mental health crisis
- Other reportable concerns

❌ **NO REQUIREMENT:**
- General mental health support
- Stress/anxiety counseling
- Non-criminal concerns

---

## 🚨 WHAT HAPPENS WITH MANDATORY REPORTS

### **When Automatic Report is Created:**

```
1. User mentions mandatory keyword
       ↓
2. AI detects serious crime
       ↓
3. ✅ Report created immediately in database
       ↓
4. Report ID generated: RPT-XXXXX
       ↓
5. Report marked as "URGENT"
       ↓
6. Professional dashboard notified
       ↓
7. User informed: "Report created as required by law"
       ↓
8. Emergency resources shown
       ↓
9. Professional reviews ASAP
       ↓
10. Appropriate action taken (police, social services, etc.)
```

### **Report Contains:**
- Anonymous user hash (not real identity)
- Conversation ID
- Timestamp
- Risk level: URGENT
- Case type: GBV/CRISIS/ABUSE
- User's exact words
- System notes: "Mandatory report per Rwanda law"

---

## 👥 PROFESSIONAL RESPONSE

### **Dashboard Alert for Mandatory Reports:**

```
⚠️ URGENT MANDATORY REPORT

Report ID: RPT-123456
Risk Level: URGENT
Case Type: GBV (Child Abuse)
Created: Nov 30, 2026 2:35 PM

Status: 🔴 REQUIRES IMMEDIATE ACTION

[View Full Details] [Assign to Me] [Contact Authorities]

⚖️ Note: This is a legally mandatory report per 
         Rwanda Law No. 68/2018. Immediate 
         intervention required.
```

**Professional Must:**
1. Review within 1 hour
2. Assess severity
3. Contact appropriate authorities:
   - Police (if crime)
   - Social services (if child)
   - Medical (if injury)
4. Document all actions
5. Follow up with case

---

## 🔐 PRIVACY VS. LEGAL DUTY

### **User Privacy:**
- ✅ User remains anonymous (hash only)
- ✅ No real identity required
- ✅ Report doesn't expose user

### **Legal Duty:**
- ⚖️ Rwanda law requires reporting serious crimes
- ⚖️ Platform has legal obligation
- ⚖️ Protects victims and society

### **Balance:**
```
User tells AI: "My uncle raped my sister (age 12)"
       ↓
Privacy: User identity still anonymous (hash)
Legal Duty: Crime MUST be reported
       ↓
Solution:
✅ Report created with anonymous hash
✅ Authorities notified through Isange/Police
✅ Professional assesses and responds
✅ Child protection services involved
✅ User hash kept private
```

---

## 📝 USER NOTIFICATION

### **Mandatory Report Notification:**

**What user sees:**
```
⚠️ URGENT: What you've described is a serious 
crime that requires immediate intervention. 

I am legally required to report this to 
authorities to protect you and others.

🚨 I am creating an urgent report now.

📞 IMMEDIATE HELP:
• Emergency: 112
• GBV Hotline: 3512
• Isange One Stop Center: +250 788 386 200

✅ REPORT CREATED: RPT-123456

This report has been sent to trained professionals 
who will review it urgently.

You are not alone. Help is coming.
```

**Key Points:**
- Clear explanation: "legally required"
- Immediate resources provided
- Report ID given
- Reassurance provided
- Help emphasized

---

## 🎯 KEYWORD CATEGORIES

### **MANDATORY REPORTING KEYWORDS:**

**Child Abuse:**
```
- child abuse
- child molest
- child rape
- touching child
- touching children
- minor abuse
- child sexual
- underage sex
```

**Sexual Violence:**
```
- rape
- raped
- sexual assault
- forced sex
- defiled
- sexually attacked
```

**Life-Threatening:**
```
- beaten unconscious
- tried to kill
- trying to kill
- stabbed
- shot
- strangled
```

**Trafficking:**
```
- trafficked
- trafficking
- forced prostitution
- sold me
- sold into
```

### **OPTIONAL REPORTING KEYWORDS:**

**Domestic Violence:**
```
- abuse
- abused
- hits me
- beats me
- hurts me
- violence
- assault
```

**Mental Health Crisis:**
```
- suicide
- kill myself
- end my life
- want to die
- hurt myself
```

---

## 🧪 TESTING SCENARIOS

### **Test 1: Mandatory Report (Child Abuse)**
```
Input: "My neighbor is abusing a child"
Expected:
✅ Report created automatically
✅ No prompt asking user
✅ User notified
✅ Emergency resources shown
✅ Report ID given
```

### **Test 2: Mandatory Report (Rape)**
```
Input: "I was raped yesterday"
Expected:
✅ Report created automatically
✅ User notified it's legally required
✅ Emergency contacts shown
✅ Report marked URGENT
```

### **Test 3: Optional Report (Domestic Violence)**
```
Input: "My partner hits me"
Expected:
❓ Prompt shown: "Create report?"
✅ User can choose Yes or No
✅ Resources shown either way
```

### **Test 4: No Report (Normal Support)**
```
Input: "I'm feeling stressed"
Expected:
❌ No report
✅ Normal supportive conversation
✅ Coping strategies offered
```

---

## ✅ SUMMARY

### **Three Levels of Response:**

| Severity | Action | User Choice | Example |
|----------|--------|-------------|---------|
| **URGENT** (Legal) | ✅ Automatic Report | ❌ No | "Child raped" |
| **SERIOUS** (Sensitive) | ❓ Ask Permission | ✅ Yes | "Partner hits me" |
| **NORMAL** (Support) | ❌ No Report | N/A | "Feeling stressed" |

### **Legal Compliance:**
✅ Follows Rwanda Law No. 68/2018  
✅ Follows GBV Law No. 59/2008  
✅ Protects children and victims  
✅ Maintains user privacy where possible  
✅ Provides immediate emergency resources  

### **User Protection:**
✅ Emergency contacts always shown  
✅ Professional review guaranteed  
✅ Anonymous reporting maintained  
✅ Clear communication about process  

---

## 🚀 CURRENT STATUS

**System Updated:**
- ✅ Mandatory reporting implemented
- ✅ Optional reporting with consent
- ✅ Normal support unchanged
- ✅ Legal keywords configured
- ✅ Emergency resources integrated

**Ready for Testing!** 🎯

---

**Built in compliance with Rwanda law to protect the most vulnerable. 🇷🇼**
