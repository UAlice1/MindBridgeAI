# 🎯 AI Scope Fix - Mental Health ONLY

## 🚨 Problem Identified

User pointed out: AI should **NOT** answer off-topic questions like "What is EdTech?". 

**Previous Behavior:**
```
User: "What is EdTech?"
AI: "EdTech is educational technology - apps and tools for learning..."
```
❌ This is wrong! AI is acting like a general knowledge assistant.

---

## ✅ New Behavior

AI should **ONLY focus on mental health** and **redirect** off-topic questions.

### Off-Topic Questions → Redirect

**Example 1:**
```
User: "What is EdTech?"
AI: "I'm here specifically for mental health and emotional support. 
     I can't help with topics like educational technology. But I'm 
     curious - what brought that up? Is school or studying causing 
     you stress?"
```

**Example 2:**
```
User: "Who is the president?"
AI: "I focus on mental health support, so I can't help with general 
     knowledge questions. But I'm wondering - what made you ask that? 
     Is something about current events affecting your mood?"
```

**Example 3:**
```
User: "What's the weather?"
AI: "I'm here for mental health support, not weather updates. But 
     is there a reason you're asking? Are you feeling isolated or 
     stuck indoors?"
```

### Mental Health Questions → Answer + Explore

**Example 1:**
```
User: "What is depression?"
AI: "Depression is a mental health condition that causes persistent 
     sadness and loss of interest in things you used to enjoy. Are you 
     asking because you think you might be experiencing it? What's been 
     going on?"
```

**Example 2:**
```
User: "How do I deal with anxiety?"
AI: "Anxiety can be managed through breathing exercises, talking about 
     it, and sometimes professional help. What kind of anxiety are you 
     experiencing? Tell me more about when you feel it."
```

---

## 🎯 Classification Logic

### OFF-TOPIC (Redirect):
- General knowledge: "What is X?", "Who is Y?", "Where is Z?"
- Technology: "What is EdTech?", "How does AI work?"
- Current events: "What happened today?", "Who won the game?"
- Science/Math: "What is photosynthesis?", "How do you solve X?"
- Entertainment: "What movie should I watch?", "What's the score?"

### MENTAL HEALTH (Answer + Explore):
- Emotions: depression, anxiety, sadness, anger, fear
- Relationships: breakup, conflict, loneliness
- Stress: work stress, school stress, life pressure
- Crisis: suicide, self-harm, abuse
- Coping: "How do I deal with...", "What helps with..."
- Wellbeing: sleep, mood, feelings

---

## 🔧 Technical Implementation

### 1. **System Prompt Updates** ✅
**File:** `server/lib/prompts.ts`

**Added:**
```typescript
CRITICAL RULE: You are a MENTAL HEALTH support AI ONLY.

**Off-topic questions:**
If someone asks about things NOT related to mental health 
(like "What is EdTech?"), politely redirect:

"I'm here specifically for mental health and emotional support. 
I can't help with [their topic], but I'm wondering - what made 
you think of that? Is there something on your mind emotionally?"
```

### 2. **Fallback Logic Updates** ✅
**File:** `src/service/huggingface.ts`

**Added:**
- Question detection
- Mental health keyword matching
- Off-topic question redirection
- Mental health question handling

**Logic Flow:**
```
1. Is it a question? → Yes/No
2. If Yes:
   a. Contains mental health keywords? → Answer + Explore
   b. No mental health keywords? → Redirect to mental health
3. If No: Continue with emotion detection
```

---

## 📋 Test Cases

### Test 1: Off-Topic Technology
**Input:** "What is EdTech?"  
**Expected:** "I'm here specifically for mental health and emotional support. I can't help with topics like educational technology. But I'm curious - what brought that up? Is school or studying causing you stress?"

### Test 2: Off-Topic General Knowledge
**Input:** "Who is the president of Rwanda?"  
**Expected:** "I focus on mental health support, so I can't help with general knowledge questions. But I'm wondering - what made you ask that? Is something about current events affecting your mood?"

### Test 3: Off-Topic Entertainment
**Input:** "What movie should I watch?"  
**Expected:** "I'm here for mental health support, not entertainment recommendations. But are you feeling bored or trying to distract yourself from something? Want to talk about what's on your mind?"

### Test 4: Mental Health Question
**Input:** "What is depression?"  
**Expected:** "Depression is a mental health condition that causes persistent sadness and loss of interest. Are you asking because you think you might be experiencing it? What's been going on?"

### Test 5: Mental Health Coping
**Input:** "How do I deal with anxiety?"  
**Expected:** "Anxiety can be managed through deep breathing, talking about it, and sometimes professional help. What kind of anxiety are you experiencing? Tell me more about when you feel it."

### Test 6: Ambiguous (Physical Sick)
**Input:** "I am sick"  
**Expected:** "I'm sorry you're not feeling well. Are you dealing with physical illness, or are you feeling emotionally exhausted? I'm here to support your mental and emotional health."

---

## 🎯 Redirect Phrases (Template)

### English:
```
"I'm here specifically for mental health and emotional support. 
I can't help with [topic], but I'm curious - what made you think 
of that? Is there something emotionally weighing on you?"
```

### Kinyarwanda:
```
"Ndi hano gufasha mu bijyanye n'ubuzima bwo mu mutwe n'amarangamutima 
gusa. Sinshobora gufasha ku [topic]. Ariko ndagushaka - ni iki 
cyatumye ubaza ibyo? Hari ikintu kiguhangayika mu mutwe?"
```

---

## 🔄 Before vs After

| Scenario | Before (Wrong ❌) | After (Correct ✅) |
|----------|------------------|-------------------|
| **"What is EdTech?"** | "EdTech is educational technology..." | "I'm here for mental health support, not general topics. What brought that up? Is school stressing you?" |
| **"Who is president?"** | "I'm here to listen. Tell me more." | "I focus on mental health, not general knowledge. What made you ask? Is something affecting your mood?" |
| **"What is depression?"** | "I'm here to listen. Tell me more." | "Depression is persistent sadness and loss of interest. Are you experiencing it? What's going on?" |
| **"I'm stressed"** | "Thank you for sharing. How are you feeling?" | "That sounds tough. What's stressing you out the most?" |

---

## 📊 Mental Health Keywords List

### Emotions:
- depression, anxiety, stress, sad, happy, angry, scared, worried
- agahinda, ubwoba, umunaniro, impungenge (Kinyarwanda)

### Mental Health Terms:
- mental health, therapy, counseling, psychiatrist, psychologist
- wellbeing, mindfulness, coping, resilience

### Crisis:
- suicide, self-harm, hurt myself, want to die, kill myself
- kwiyahura, kwikomeretsa (Kinyarwanda)

### Relationships:
- breakup, relationship, boyfriend, girlfriend, family, friend
- lonely, alone, isolated
- umukunzi, guhagarikwa (Kinyarwanda)

### Feelings:
- feeling, emotion, mood, heart, pain, hurt, loss, grief
- trauma, ptsd, flashback, nightmare

### Coping:
- "how do I deal with", "what helps with", "how to cope"
- "what should I do about", "can you help with"

---

## 🚀 Deployment

### Files Modified:
1. ✅ `server/lib/prompts.ts` - System prompts
2. ✅ `src/service/huggingface.ts` - Fallback logic

### Next Steps:
```bash
# Deploy to Fly.io
fly deploy --ha=false
```

### Expected Impact:
- ✅ AI stays focused on mental health
- ✅ Off-topic questions redirected gracefully
- ✅ Users guided back to emotional support
- ✅ No more answering random knowledge questions

---

## 💡 Why This Matters

### For Users:
- **Clear boundaries**: Know what the AI can and can't help with
- **Focused support**: Get mental health help, not Wikipedia
- **Better experience**: AI doesn't pretend to know everything

### For YourVoice:
- **Brand identity**: Clear positioning as mental health platform
- **Liability**: Don't give advice outside expertise
- **Quality**: Focus on doing ONE thing well

---

## 🎯 Edge Cases

### Case 1: Mental Health + Off-Topic
**Input:** "Can EdTech help with my depression?"  
**Response:** Focus on depression, ignore EdTech mention  
**Example:** "Let's talk about your depression. What's been going on that's making you feel this way?"

### Case 2: Physical + Emotional Illness
**Input:** "I am sick and stressed"  
**Response:** Acknowledge both, focus on emotional  
**Example:** "I'm sorry you're not feeling well physically and dealing with stress. The stress part I can definitely help with - what's been weighing on you?"

### Case 3: Vague Question
**Input:** "What should I do?"  
**Response:** Ask for context  
**Example:** "I want to help, but can you tell me more about what you're dealing with? What's on your mind?"

---

**Last Updated:** December 3, 2026  
**Status:** ✅ Fixed and Ready to Deploy  
**Priority:** HIGH - Deploy immediately

