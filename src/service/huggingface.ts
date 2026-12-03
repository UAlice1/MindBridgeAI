/**
 * Hugging Face AI Therapist Service
 * Uses Hugging Face Inference API for natural conversations
 */

import { API_BASE_URL } from './api/client';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface HuggingFaceResponse {
  generated_text?: string;
  error?: string;
}

class HuggingFaceTherapist {
  // The API key lives on the server. We assume it's configured until the
  // backend reports otherwise (status check or AI_NOT_CONFIGURED response).
  private configured = true;

  constructor() {
    if (typeof fetch !== 'undefined') {
      fetch(`${API_BASE_URL}/ai/status`)
        .then(r => (r.ok ? r.json() : null))
        .then(s => { if (s) this.configured = !!s.huggingface; })
        .catch(() => { /* backend unreachable; requests will fall back */ });
    }
  }

  /**
   * Check if message contains crisis keywords
   */
  private detectCrisis(message: string): boolean {
    const crisisKeywords = [
      'suicide', 'kill myself', 'end my life', 'want to die', 'better off dead',
      'no reason to live', 'self harm', 'hurt myself', 'end it all'
    ];

    const lowerMessage = message.toLowerCase();
    return crisisKeywords.some(keyword => lowerMessage.includes(keyword));
  }

  /**
   * Get crisis response with local resources
   */
  private getCrisisResponse(lang: 'en' | 'rw' = 'en'): string {
    if (lang === 'rw') {
      return `Ndagushaka cyane kubera ibyo umbwiye. Menya ko utari wenyine, kandi hari ubufasha buboneka ubu.

🆘 Ubufasha bw'Ihutirwa mu Rwanda:
• Serivisi z'Ihutirwa: 112
• Telefoni ya Polisi y'Ihohoterwa: 3512
• Ibitaro bya Caraes Ndera: +250 788 386 200
• Ikigo Isange One Stop (CHUK): +250 788 386 200

Nyamuneka hamagara imwe muri izo serivisi ako kanya. Urashaka ko nkufasha gushaka ubundi bufasha, cyangwa urashaka kuvugana ku bijyanye n'uko wiyumva?`;
    }
    
    return `I'm very concerned about what you're sharing with me. Please know that you're not alone, and there is help available right now.

🆘 Immediate Help in Rwanda:
• Emergency Services: 112
• Police GBV Hotline: 3512
• Caraes Ndera Hospital: +250 788 386 200
• Isange One Stop Center (CHUK): +250 788 386 200

Please reach out to one of these services immediately. Would you like me to help you find more resources, or would you prefer to talk about what's making you feel this way?`;
  }

  /**
   * Generate therapist response (via our backend proxy)
   */
  async generateResponse(conversationHistory: Message[], lang: 'en' | 'rw' = 'en'): Promise<string> {
    if (!this.configured) {
      console.warn('⚠️ Hugging Face not configured, using fallback');
      return this.getFallbackResponse(conversationHistory, lang);
    }

    // Check for crisis in the latest message
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    if (latestMessage.role === 'user' && this.detectCrisis(latestMessage.content)) {
      console.log('🚨 Crisis detected in message');
      return this.getCrisisResponse(lang);
    }

    try {
      console.log(`📤 Calling Hugging Face API with ${conversationHistory.length} messages`);
      
      const response = await fetch(`${API_BASE_URL}/ai/huggingface`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          messages: conversationHistory
            .filter(m => m.role !== 'system')
            .slice(-40), // Last 40 messages for context
        }),
      });

      const data = await response.json().catch(() => ({} as { reply?: string; error?: string }));

      if (!response.ok) {
        console.error('❌ Hugging Face API error:', response.status, data.error);
        if (data.error === 'AI_NOT_CONFIGURED') {
          this.configured = false;
        } else if (data.error === 'MODEL_LOADING') {
          return lang === 'rw'
            ? "Ndasubiramo ubwonko bwanjye bwa AI... Bifata amasegonda 20-60 ku butumwa bwa mbere. Nyamuneka ohereza ubutumwa bwawe nyuma y'akanya gato, kandi nzasubiza vuba cyane! 🧠✨"
            : "I'm warming up my AI brain... This takes about 20-60 seconds on the first message. Please send your message again in a moment, and I'll respond much faster! 🧠✨";
        }
        return this.getFallbackResponse(conversationHistory, lang);
      }

      const generatedText = (data.reply ?? '').trim();
      console.log('✅ Hugging Face response:', generatedText.substring(0, 100) + '...');
      
      if (generatedText.length < 10) {
        console.warn('⚠️ Response too short, using fallback');
        return this.getFallbackResponse(conversationHistory, lang);
      }
      
      return generatedText;
    } catch (error) {
      console.error('❌ Error calling AI backend:', error);
      return this.getFallbackResponse(conversationHistory, lang);
    }
  }

  /**
   * Fallback response when API is unavailable - MORE NATURAL & CONTEXT-AWARE
   */
  private getFallbackResponse(conversationHistory: Message[], lang: 'en' | 'rw' = 'en'): string {
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    
    if (latestMessage.role === 'user') {
      const message = latestMessage.content.toLowerCase();

      // Crisis detection
      if (this.detectCrisis(message)) {
        return this.getCrisisResponse(lang);
      }

      // Check for QUESTIONS first (most important!)
      const isQuestion = message.includes('?') || 
                        message.includes('what is') || message.includes('what\'s') ||
                        message.includes('who is') || message.includes('how do') ||
                        message.includes('why') || message.includes('when') ||
                        message.includes('where') || message.includes('tell me about');

      // Check if question is about MENTAL HEALTH or OFF-TOPIC
      const mentalHealthKeywords = [
        'depression', 'anxiety', 'stress', 'sad', 'mental health', 'therapy',
        'counseling', 'emotion', 'feeling', 'mood', 'suicide', 'self-harm',
        'relationship', 'breakup', 'lonely', 'angry', 'worried', 'scared',
        'trauma', 'ptsd', 'grief', 'loss', 'cope', 'coping', 'wellbeing',
        'agahinda', 'ubwoba', 'umunaniro', 'kwiheba', 'impungenge'
      ];

      const isAboutMentalHealth = mentalHealthKeywords.some(keyword => 
        message.includes(keyword)
      );

      if (isQuestion && !isAboutMentalHealth) {
        // OFF-TOPIC QUESTION - Redirect to mental health
        return lang === 'rw'
          ? "Ndi hano gufasha mu bijyanye n'ubuzima bwo mu mutwe n'amarangamutima gusa. Sinshobora gufasha ku bindi bibazo. Ariko ndagushaka - ni iki cyatumye ubaza ibyo? Hari ikintu kiguhangayika mu mutwe?"
          : "I'm here specifically for mental health and emotional support. I can't help with other topics, but I'm curious - what made you ask that? Is something weighing on you emotionally?";
      }

      if (isQuestion && isAboutMentalHealth) {
        // MENTAL HEALTH QUESTION - Acknowledge and ask about their personal experience
        return lang === 'rw'
          ? "Ikibazo cyiza. Ariko mbere yo kugisubiza, nshaka kumva - ni iki gituma ubaza ibyo? Uri mu bihe byawe?"
          : "That's a good question about mental health. Before I answer, I want to understand - what made you ask? Are you going through something similar?";
      }

      // Check for simple "I am [emotion/state]"
      if (message.match(/^(i am|i'm|im)\s+\w+$/i)) {
        return lang === 'rw'
          ? "Ndumva. Urashobora kumbwira byinshi ku bijyanye n'uko wiyumva? Ni iki cyabaye?"
          : "I hear you. Can you tell me more about what's going on? What happened?";
      }

      // Emotion-based responses - MORE NATURAL
      if (message.includes('breakup') || message.includes('broke up') || message.includes('boyfriend') || message.includes('girlfriend') || message.includes('relationship') || message.includes('umukunzi') || message.includes('guhagarik')) {
        return lang === 'rw'
          ? "Yowe. Guhagarikwa birababaje cyane. Mbabarira rwose. Mwamaze igihe kingana iki hamwe?"
          : "Oh no. Breakups are brutal. I'm so sorry. How long were you two together?";
      }

      if (message.includes('anxious') || message.includes('anxiety') || message.includes('ubwoba') || message.includes('impungenge')) {
        return lang === 'rw'
          ? "Ubwoba buri goye cyane. Ni iki cyane bukubabaza ubu?"
          : "Anxiety is really tough. What's weighing on you most right now?";
      }

      if (message.includes('sad') || message.includes('depressed') || message.includes('depression') || message.includes('agahinda') || message.includes('guhinda')) {
        return lang === 'rw'
          ? "Mbabarira ko urababara. Ni iki cyabaye kiguteza agahinda?"
          : "I'm sorry you're hurting. What's been making you feel this way?";
      }

      if (message.includes('stress') || message.includes('stressed') || message.includes('umunaniro') || message.includes('guhangayika')) {
        return lang === 'rw'
          ? "Birumvikana ko ari byinshi. Ni iki cyane kiguhangayika?"
          : "That sounds like a lot. What's stressing you out the most?";
      }

      if (message.includes('sick') || message.includes('ill') || message.includes('unwell') || message.includes('indwara')) {
        return lang === 'rw'
          ? "Mbabarira ko utari kumyanya. Ni indwara y'umubiri cyangwa wumva uteshejwe mu mutwe?"
          : "I'm sorry you're not feeling well. Is it a physical illness, or are you emotionally drained?";
      }

      if (message.includes('lonely') || message.includes('alone') || message.includes('umwenda') || message.includes('wenyine')) {
        return lang === 'rw'
          ? "Kumva umwenda bigoye cyane. Ni iki cyatumye wumva gutya?"
          : "Feeling lonely is really hard. What made you feel this way?";
      }

      if (message.includes('angry') || message.includes('frustrated') || message.includes('uburakari') || message.includes('gushaka')) {
        return lang === 'rw'
          ? "Ndam  va ko uhangayitse. Ni iki cyabaye?"
          : "I can tell you're upset. What happened?";
      }

      if (message.includes('tired') || message.includes('exhausted') || message.includes('umunaniro') || message.includes('kunaniwe')) {
        return lang === 'rw'
          ? "Birumvikana ko unaniye. Ni iki cyane kikunanisha?"
          : "You sound exhausted. What's been draining you?";
      }

      // Work/school related
      if (message.includes('work') || message.includes('job') || message.includes('school') || message.includes('study') || message.includes('exam')) {
        return lang === 'rw'
          ? "Birumvikana. Ni iki cyane kiguhangayika ku kazi cyangwa mu ishuri?"
          : "I get it. What's been going on at work or school?";
      }

      // First message - keep warm but SHORT
      if (conversationHistory.length <= 1) {
        return lang === 'rw'
          ? "Muraho, ndi Amina. Ni iki kiri ku mutima wawe uyu munsi?"
          : "Hi, I'm Amina. What's on your mind today?";
      }

      // Generic supportive response - NATURAL, not robotic
      const genericResponses = lang === 'rw' 
        ? [
            "Ndumva. Mbwira byinshi ku bijyanye n'ibyo?",
            "Birumvikana. Ni iki cyabaye?",
            "Mbabarira ko unyura muri ibyo. Ni iki cyabaye?"
          ]
        : [
            "I hear you. Tell me more about that?",
            "That sounds tough. What's going on?",
            "I'm sorry you're going through this. What happened?"
          ];
      
      return genericResponses[Math.floor(Math.random() * genericResponses.length)];
    }

    return lang === 'rw'
      ? "Ni iki kiri ku mutima wawe?"
      : "What's on your mind?";
  }

  /**
   * Quick check if the service is configured
   */
  isConfigured(): boolean {
    return this.configured;
  }

  /**
   * Get a greeting message
   */
  getGreeting(lang: 'en' | 'rw' = 'en'): string {
    return lang === 'rw'
      ? "Muraho! Ndi Amina, umuvuzi wawe wa AI. Ndi hano gutanga umwanya utekerezaho kandi wizewe aho ushobora gusangira ibitekerezo n'ibyiyumvo byawe. Ibyo tuganiraho byose bisigara hagati yacu. Wumva ute uyu munsi?"
      : "Hello! I'm Amina, your AI therapist. I'm here to provide a safe, confidential space where you can share your thoughts and feelings. Everything we discuss stays between us. How are you feeling today?";
  }
}

// Export singleton instance
export const huggingFaceTherapist = new HuggingFaceTherapist();

// Export type
export type { Message };
