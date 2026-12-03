/**
 * Smart AI Service - tries multiple AI providers with fallback
 * Priority: HuggingFace (free) → Groq (fast) → Fallback responses
 */

import { huggingFaceTherapist, type Message as HFMessage } from './huggingface';
import { sendMessage, createChatSession, type ChatSession } from './groq';

interface SmartAIMessage {
  role: 'user' | 'assistant';
  content: string;
}

class SmartAI {
  private groqSessions: Map<string, ChatSession> = new Map();

  /**
   * Check if off-topic (not mental health related)
   */
  private isOffTopic(message: string): boolean {
    const lowerMessage = message.toLowerCase();
    
    // Off-topic keywords - things NOT related to mental health
    const offTopicKeywords = [
      // Programming/tech
      'code', 'programming', 'javascript', 'python', 'computer', 'software',
      'website', 'app development', 'algorithm', 'database',
      
      // Math/science
      'math', 'mathematics', 'physics', 'chemistry', 'biology',
      'calculate', 'equation', 'formula',
      
      // General knowledge
      'capital of', 'who is', 'what is the weather', 'recipe',
      'how to cook', 'sports score', 'movie', 'celebrity',
      
      // Shopping/commercial
      'buy', 'purchase', 'price', 'amazon', 'shopping',
    ];

    // Mental health related keywords - these ARE on-topic
    const mentalHealthKeywords = [
      'feel', 'feeling', 'emotion', 'sad', 'happy', 'angry', 'anxious',
      'stress', 'depressed', 'lonely', 'worried', 'scared', 'afraid',
      'help', 'support', 'talk', 'listen', 'therapy', 'therapist',
      'mental health', 'wellbeing', 'struggling', 'difficult', 'hard time',
      'relationship', 'family', 'friend', 'breakup', 'abuse',
      'suicide', 'self-harm', 'hurt', 'pain', 'suffering',
      // Kinyarwanda
      'agahinda', 'munaniro', 'ubwoba', 'gutinya', 'kwiheba',
      'ingorane', 'ibibazo', 'gufasha', 'ubuzima', 'imibabaro',
    ];

    // Check if it's clearly about mental health
    const hasMentalHealthKeywords = mentalHealthKeywords.some(kw => 
      lowerMessage.includes(kw)
    );

    // If it has mental health keywords, it's on-topic
    if (hasMentalHealthKeywords) {
      return false;
    }

    // Check if it has off-topic keywords
    const hasOffTopicKeywords = offTopicKeywords.some(kw => 
      lowerMessage.includes(kw)
    );

    return hasOffTopicKeywords;
  }

  /**
   * Get off-topic response
   */
  private getOffTopicResponse(lang: 'en' | 'rw' = 'en'): string {
    if (lang === 'rw') {
      return 'Mbabarira, ndi umufasha w\'ubuzima bwo mu mutwe kandi nshobora gufasha gusa mu bibazo by\'ibyiyumvo, umunaniro, agahinda, ubwoba, cyangwa ibibazo by\'imibano. Niba ufite ikibazo cy\'ubuzima bwo mu mutwe, nshishikajwe gufasha! 💙';
    }
    return 'I\'m sorry, but I\'m specifically designed to help with mental health and emotional wellbeing. I can support you with feelings, stress, relationships, anxiety, depression, and similar topics. If you\'re going through something emotionally difficult, I\'m here to listen and help! 💙';
  }

  /**
   * Generate smart AI response with fallback chain
   */
  async generateResponse(
    conversationHistory: SmartAIMessage[],
    sessionId: string = 'default',
    lang: 'en' | 'rw' = 'en'
  ): Promise<string> {
    
    // Check if the latest message is off-topic
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    if (latestMessage.role === 'user' && this.isOffTopic(latestMessage.content)) {
      console.log('🚫 Off-topic message detected, redirecting to mental health focus');
      return this.getOffTopicResponse(lang);
    }

    // Try HuggingFace first (free but can be slow on first load)
    if (huggingFaceTherapist.isConfigured()) {
      try {
        console.log('🤖 Trying HuggingFace AI...');
        const response = await huggingFaceTherapist.generateResponse(conversationHistory, lang);
        
        // Check if it's a "model loading" message
        if (response.includes('warming up') || response.includes('loading') || response.includes('Ndasubiramo')) {
          console.log('⏳ HuggingFace model loading, trying Groq instead...');
          throw new Error('MODEL_LOADING');
        }
        
        console.log('✅ HuggingFace response successful');
        return response;
      } catch (error) {
        console.warn('⚠️ HuggingFace failed, trying Groq...', error);
      }
    } else {
      console.log('⚠️ HuggingFace not configured');
    }

    // Try Groq as fallback (fast and reliable)
    try {
      console.log('🚀 Trying Groq AI...');
      
      // Get or create session
      let session = this.groqSessions.get(sessionId);
      if (!session) {
        session = createChatSession();
        this.groqSessions.set(sessionId, session);
      }

      // Convert message format and send
      const latestUserMessage = conversationHistory[conversationHistory.length - 1];
      if (latestUserMessage.role === 'user') {
        const response = await sendMessage(session, latestUserMessage.content, lang);
        console.log('✅ Groq response successful');
        return response;
      }
      
      throw new Error('No user message to process');
      
    } catch (error) {
      console.error('❌ Groq also failed:', error);
      
      // If it's an API key error, provide helpful message
      if (error instanceof Error && error.message === 'API_KEY_INVALID') {
        return lang === 'rw'
          ? 'Mbabarira, AI ntabwo yagenzuwe neza. Menya bagenzi ba tekiniki bavugishe na AI! 🔧'
          : 'Sorry, the AI is not configured properly. Please let the technical team know! 🔧';
      }
    }

    // Final fallback - contextual empathetic response
    console.log('⚠️ All AI services failed, using contextual fallback');
    
    // Get the user's latest message for fallback
    const userMessage = conversationHistory[conversationHistory.length - 1];
    if (userMessage.role === 'user') {
      const message = userMessage.content.toLowerCase();
      
      // Context-aware responses based on keywords
      if (message.includes('breakup') || message.includes('broke up') || message.includes('boyfriend') || message.includes('girlfriend')) {
        return lang === 'rw'
          ? "Mbabarira cyane ko watandukanye n'umukunzi wawe. Guhagarika umubano birababaje cyane. Ese mwamaze igihe kingana iki hamwe? Kandi wumva ute ubu?"
          : "I'm so sorry to hear about your breakup. Heartbreak is incredibly painful. How long were you together? And how are you feeling right now?";
      }
      
      if (message.includes('stress') || message.includes('stressed')) {
        return lang === 'rw'
          ? "Umunaniro urashobora kuba ukomeye. Ese ni iki cyane gituma ufite umunaniro?"
          : "Stress can be overwhelming. What's the main thing that's causing you stress right now?";
      }
      
      if (message.includes('sad') || message.includes('depressed') || message.includes('lonely')) {
        return lang === 'rw'
          ? "Mbabarira ko wumva agahinda. Ni byiza ko ubimbwiye. Ese ni iki cyane kikorora ubu?"
          : "I'm sorry you're feeling this way. Thank you for sharing with me. What's weighing on you most right now?";
      }
      
      if (message.includes('anxious') || message.includes('anxiety') || message.includes('worried')) {
        return lang === 'rw'
          ? "Ubwoba n'impungenge birashobora kuba bikomeye. Ese ni ryari ubona byanze kuruta?"
          : "Anxiety and worry can be really difficult. When do you notice these feelings the most?";
      }
      
      if (message.includes('angry') || message.includes('frustrated') || message.includes('upset')) {
        return lang === 'rw'
          ? "Ndumva ko ufite uburakari. Ni ibyiyumvo byemewe. Ese ni iki cyabaye?"
          : "I can sense you're feeling upset or angry. Those are valid emotions. What happened?";
      }
    }
    
    // Generic fallback if no specific context
    const fallbackResponses = {
      en: [
        "I'm here to listen. Can you tell me more about what's on your mind?",
        "Thank you for sharing that with me. How are you feeling about this?",
        "I hear you. Take your time - there's no rush. What else would you like to share?",
        "That sounds really difficult. I'm here to support you. How has this been affecting you?",
      ],
      rw: [
        "Ndi hano kugira ngo nkumve. Urashobora kumbwira byinshi ku byabaye?",
        "Urakoze kubimbwira. Ese wumva ute kuri ibi?",
        "Ndakumva. Fata umwanya wawe - nta kuba wihuta. Hari ikindi ushaka kuvuga?",
        "Birumvikana ko ari bigoye. Ndi hano kugufasha. Ibi byaguhindiye ute?",
      ],
    };

    const responses = fallbackResponses[lang];
    const index = conversationHistory.filter(m => m.role === 'user').length % responses.length;
    return responses[index];
  }

  /**
   * Get a greeting message
   */
  getGreeting(lang: 'en' | 'rw' = 'en'): string {
    return huggingFaceTherapist.getGreeting();
  }

  /**
   * Clear a session's history (for privacy)
   */
  clearSession(sessionId: string): void {
    this.groqSessions.delete(sessionId);
  }
}

// Export singleton instance
export const smartAI = new SmartAI();

// Export types
export type { SmartAIMessage };
