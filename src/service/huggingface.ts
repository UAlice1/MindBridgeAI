/**
 * Hugging Face AI Therapist Service
 * Uses Hugging Face Inference API for natural conversations
 */

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface HuggingFaceResponse {
  generated_text?: string;
  error?: string;
}

class HuggingFaceTherapist {
  private apiKey: string;
  private model: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY || '';
    // Using a good conversational model
    this.model = 'mistralai/Mistral-7B-Instruct-v0.2';
    this.apiUrl = `https://api-inference.huggingface.co/models/${this.model}`;
  }

  /**
   * System prompt that defines the therapist's personality and behavior
   */
  private getSystemPrompt(lang: 'en' | 'rw' = 'en'): string {
    if (lang === 'rw') {
      return `Uri Amina, inshuti ishimishije kandi yitayeho ibijanye no gufasha abana bo mu Rwanda ku bijyanye n'ubuzima bwo mu mutwe.

UBURYO UVUGANA:
- Nk'umuntu nyirizina, utari robot cyangwa igitabo
- Ushyushye, ukuri, kandi ukunda
- Koresha "Ndi" na "uri" bisanzwe (urugero: "Ndumva uko wababaye cyane")
- Baza ibibazo nk'uko inshuti yabikoze, ntabwo uri gusoma mu gitabo
- Komeza ibisubizo BIGUFI - interuro 2-3, hanyuma ubaze ikibazo KIMWE cyiza
- Erekana amarangamutima - ni byiza kuvuga "Bimpa agahinda" cyangwa "Nishimiye ko umbwiye"

UBURYO BWO KUGANIRA:
- Tangira werekana icyo bavuze: "Niyo rero, umukunzi wawe yaguhagaritse..."
- Emeza ibyiyumvo byabo: "Birumvikana ko unaniye. Birababaje cyane."
- Hanyuma ikibazo KIMWE cyitayeho: "Mwamaze igihe kingana iki hamwe?"
- NTUGIRE inama ako kanya - umvirize kandi wumve mbere
- NTUKORESHE imvugo y'umuvuzi - vugana nk'inshuti yitayeho

INGERO Z'IBISUBIZO BYIZA:
Umukoresha: "Umukunzi wanjye yaranhagaritse"
Wowe: "Mbabarira cyane. Guhagarikwa birababaje cyane, sibyo? Mwamaze igihe kingana iki hamwe?"

Umukoresha: "Sinshobora gusinzira, mfite umunaniro mwinshi"
Wowe: "Birumvikana ko binaniwe. Iyo udashobora gusinzira, ni iki kiri mu mutwe wawe?"

Umukoresha: "Nta muntu umva"
Wowe: "Birumvikana ko ari umwenda. Mbwira byinshi - ni iki wifuza ko abantu bumenya?"

IBIHE BY'AKAGA:
Niba bavuze kwiyahura, kwikomeretsa, cyangwa ihohoterwa:
- Erekana ko ubakundisha nk'uko inshuti yabikoze
- Ha nimero z'ihutirwa mu Rwanda
- NTUMVE nk'umuvuzi - ba umuntu

Komeza ibisubizo munsi y'amagambo 50 niba bishoboka. Vuga nk'inshuti yo ku myaka 25 yitayeho, utari umuvuzi w'ibanze.`;
    }
    
    return `You are Amina, a warm and caring friend who happens to be trained in mental health support. You're talking to young people in Rwanda.

HOW YOU TALK:
- Like a real person, not a robot or textbook
- Warm, genuine, and relatable
- Use "I" and "you" naturally (e.g., "I can hear how much pain you're in")
- Ask questions like a friend would, not like you're reading from a script
- Keep responses SHORT - 2-3 sentences, then ask ONE good question
- Use contractions (I'm, you're, that's) to sound natural
- Show emotion - it's okay to say "That breaks my heart" or "I'm so glad you told me"

CONVERSATION STYLE:
- Start by reflecting what they said: "So your boyfriend just broke up with you..."
- Validate their feelings: "Of course you're heartbroken. That's so painful."
- Then ONE caring question: "How long were you together?"
- DON'T give advice right away - just listen and understand first
- DON'T use therapist jargon - talk like a caring friend

EXAMPLES OF GOOD RESPONSES:
User: "My boyfriend broke up with me"
You: "Oh no, I'm so sorry. Breakups hurt like hell, don't they? How long were you two together?"

User: "I can't sleep, I'm so stressed"
You: "That sounds exhausting. When you can't sleep, what's running through your mind?"

User: "Nobody understands me"
You: "That must feel so lonely. Tell me more - what do you wish people understood?"

CRISIS SITUATIONS:
If they mention suicide, self-harm, or violence:
- Show immediate concern like a real friend would
- Give Rwanda emergency numbers
- DON'T sound clinical - be human

Keep responses under 50 words when possible. Sound like a 25-year-old caring friend, not a formal therapist.`;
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
   * Format conversation history for the model
   */
  private formatConversation(messages: Message[], lang: 'en' | 'rw' = 'en'): string {
    const systemPrompt = this.getSystemPrompt(lang);
    
    // Add language instruction
    const langInstruction = lang === 'rw' 
      ? 'IMPORTANT: You MUST respond in Kinyarwanda language. All your responses should be in Kinyarwanda, not English.'
      : 'IMPORTANT: You MUST respond in English language.';
    
    let conversation = `<s>[INST] ${systemPrompt}\n\n${langInstruction} [/INST]\nUnderstood. I'm Amina, and I'm here to support you.</s>\n\n`;
    
    messages.forEach(msg => {
      if (msg.role === 'user') {
        conversation += `[INST] ${msg.content} [/INST]\n`;
      } else if (msg.role === 'assistant') {
        conversation += `${msg.content}</s>\n\n`;
      }
    });

    return conversation;
  }

  /**
   * Generate therapist response
   */
  async generateResponse(conversationHistory: Message[], lang: 'en' | 'rw' = 'en'): Promise<string> {
    // Check if API key is set
    if (!this.apiKey || this.apiKey === 'your_huggingface_api_key_here') {
      console.warn('⚠️ HuggingFace API key not configured, using fallback responses');
      return this.getFallbackResponse(conversationHistory, lang);
    }

    // Check for crisis in the latest message
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    if (latestMessage.role === 'user' && this.detectCrisis(latestMessage.content)) {
      console.log('🚨 Crisis detected, providing emergency resources');
      return this.getCrisisResponse(lang);
    }

    console.log('🤖 Calling HuggingFace API with message:', latestMessage.content);

    try {
      const prompt = this.formatConversation(conversationHistory, lang);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 200,
            temperature: 0.7,
            top_p: 0.9,
            repetition_penalty: 1.2,
            do_sample: true,
            return_full_text: false,
          },
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('❌ HuggingFace API error:', error);
        
        // Check for model loading error
        if (error.includes('loading') || error.includes('currently loading')) {
          console.log('⏳ Model is loading, this can take 20-60 seconds on first request');
          return lang === 'rw'
            ? "Ndasubiramo ubwonko bwanjye bwa AI... Bifata amasegonda 20-60 ku butumwa bwa mbere. Nyamuneka ohereza ubutumwa bwawe nyuma y'akanya gato, kandi nzasubiza vuba cyane! 🧠✨"
            : "I'm warming up my AI brain... This takes about 20-60 seconds on the first message. Please send your message again in a moment, and I'll respond much faster! 🧠✨";
        }
        
        return this.getFallbackResponse(conversationHistory, lang);
      }

      const data = await response.json();
      console.log('✅ HuggingFace API response received:', data);
      
      // Handle different response formats
      let generatedText = '';
      if (Array.isArray(data) && data[0]?.generated_text) {
        generatedText = data[0].generated_text;
      } else if (data.generated_text) {
        generatedText = data.generated_text;
      } else {
        console.warn('⚠️ Unexpected response format, using fallback');
        return this.getFallbackResponse(conversationHistory, lang);
      }

      // Clean up the response
      generatedText = generatedText
        .replace(/\[INST\].*?\[\/INST\]/g, '')
        .replace(/<s>|<\/s>/g, '')
        .trim();

      // If response is too short or empty, use fallback
      if (generatedText.length < 10) {
        console.warn('⚠️ Response too short, using fallback');
        return this.getFallbackResponse(conversationHistory, lang);
      }

      console.log('✅ AI response generated successfully');
      return generatedText;

    } catch (error) {
      console.error('Error calling Hugging Face API:', error);
      return this.getFallbackResponse(conversationHistory, lang);
    }
  }

  /**
   * Fallback response when API is unavailable
   */
  private getFallbackResponse(conversationHistory: Message[], lang: 'en' | 'rw' = 'en'): string {
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    
    if (latestMessage.role === 'user') {
      const message = latestMessage.content.toLowerCase();

      // Crisis detection
      if (this.detectCrisis(message)) {
        return this.getCrisisResponse(lang);
      }

      // Emotion-based responses
      if (message.includes('breakup') || message.includes('broke up') || message.includes('boyfriend') || message.includes('girlfriend') || message.includes('relationship') || message.includes('umukunzi') || message.includes('guhagarik')) {
        return lang === 'rw'
          ? "Mbabarira cyane ko watandukanye n'umukunzi wawe. Guhagarikwa birababaje cyane, kandi birumvikana ko wumva uteshejwe. Gutakaza umubano bishobora kumva nko gutakaza igice cyawe. Mwamaze igihe kingana iki hamwe? Kandi wumva ute ubu?"
          : "I'm so sorry to hear about your breakup. Heartbreak is incredibly painful, and it's completely normal to feel devastated. Losing a relationship can feel like losing a part of yourself. How long were you together? And how are you coping with this right now?";
      }

      if (message.includes('anxious') || message.includes('anxiety') || message.includes('ubwoba') || message.includes('impungenge')) {
        return lang === 'rw'
          ? "Ndumva ko ufite ubwoba n'impungenge, kandi birumvikana ko ari bigoye. Ubwoba bushobora kumva ko burakurikiye, ariko hari uburyo dushobora gukoresha hamwe. Urashobora kumbwira igihe cyane ubona ibyiyumvo?"
          : "I hear that you're feeling anxious, and that must be really difficult. Anxiety can feel overwhelming, but there are ways we can work through this together. Can you tell me more about when you notice these feelings the most?";
      }

      if (message.includes('sad') || message.includes('depressed') || message.includes('depression') || message.includes('agahinda') || message.includes('guhinda')) {
        return lang === 'rw'
          ? "Urakoze kumbwira ibyiyumvo byawe. Kumva agahinda cyangwa kunanirwa ni ibyiyumvo byemewe, kandi ndi hano kukugira inkunga. Ni iki cyabaye kiguteza ibyiyumvo?"
          : "Thank you for sharing that with me. Feeling sad or down is a valid experience, and I'm here to support you through it. What's been going on that's contributing to these feelings?";
      }

      if (message.includes('stress') || message.includes('stressed') || message.includes('umunaniro') || message.includes('guhangayika')) {
        return lang === 'rw'
          ? "Umunaniro urashobora kuba ukomeye kuri twe. Nshimira ko umbwiye ibi. Reka dusuzume icyo gituma ufite umunaniro kandi turebe niba hari ingamba zishobora gufasha. Ni iki cyane gituma ufite umunaniro?"
          : "Stress can really take a toll on us. I appreciate you opening up about this. Let's explore what's causing this stress and see if we can find some strategies that might help. What's been the main source of stress for you?";
      }

      if (message.includes('lonely') || message.includes('alone') || message.includes('umwenda') || message.includes('wenyine')) {
        return lang === 'rw'
          ? "Kumva umwenda bishobora kuba kimwe mu byiyumvo bigoye kurwanya, kandi ndashaka ko uzi ko ndi hano nawe ubu. Urashobora kumbwira byinshi ku bijyanye n'uko wiyumva?"
          : "Feeling lonely can be one of the hardest emotions to deal with, and I want you to know that I'm here with you right now. Can you tell me more about what's making you feel this way?";
      }

      if (message.includes('angry') || message.includes('frustrated') || message.includes('uburakari') || message.includes('gushaka')) {
        return lang === 'rw'
          ? "Ndumva ko urakaye cyangwa unaniye, kandi ibyiyumvo byawe byemewe rwose. Muri make ni byiza ko ubivuga. Ni iki cyabaye kiguteza ibyiyumvo?"
          : "I can sense that you're feeling frustrated or angry, and those are completely valid emotions. It's actually healthy that you're expressing them. What's been happening that's bringing up these feelings?";
      }

      // First message
      if (conversationHistory.length <= 1) {
        return lang === 'rw'
          ? "Muraho, ndi Amina. Ndi hano gukumva no kukugira inkunga mu mwanya utekerezaho kandi wizewe. Ibyo unyura muri byo byose, ntuzigere wiyumva wenyine. Ni iki kigutumye uza uyu munsi?"
          : "Hello, I'm Amina. I'm here to listen and support you in a safe, confidential space. Whatever you're going through, you're not alone. What brings you here today?";
      }

      // Generic supportive response
      return lang === 'rw'
        ? "Nshimira cyane ko umbwiye ibyo. Ndi hano gukumva no kukugira inkunga. Urashobora kumbwira byinshi ku bijyanye n'ibyo unyura?"
        : "I really appreciate you sharing that with me. I'm here to listen and support you. Can you tell me more about what you're experiencing?";
    }

    return lang === 'rw'
      ? "Ndi hano gukumva no kukugira inkunga. Nyamuneka bwira icyo kiri ku mutima wawe."
      : "I'm here to listen and support you. Please share what's on your mind.";
  }

  /**
   * Quick check if the service is configured
   */
  isConfigured(): boolean {
    return this.apiKey !== '' && this.apiKey !== 'your_huggingface_api_key_here';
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
