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
  private getSystemPrompt(): string {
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
  private getCrisisResponse(): string {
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
  private formatConversation(messages: Message[]): string {
    const systemPrompt = this.getSystemPrompt();
    
    let conversation = `<s>[INST] ${systemPrompt} [/INST]\nUnderstood. I'm Amina, and I'm here to support you.</s>\n\n`;
    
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
  async generateResponse(conversationHistory: Message[]): Promise<string> {
    // Check if API key is set
    if (!this.apiKey || this.apiKey === 'your_huggingface_api_key_here') {
      console.warn('⚠️ HuggingFace API key not configured, using fallback responses');
      return this.getFallbackResponse(conversationHistory);
    }

    // Check for crisis in the latest message
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    if (latestMessage.role === 'user' && this.detectCrisis(latestMessage.content)) {
      console.log('🚨 Crisis detected, providing emergency resources');
      return this.getCrisisResponse();
    }

    console.log('🤖 Calling HuggingFace API with message:', latestMessage.content);

    try {
      const prompt = this.formatConversation(conversationHistory);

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
          return "I'm warming up my AI brain... This takes about 20-60 seconds on the first message. Please send your message again in a moment, and I'll respond much faster! 🧠✨";
        }
        
        return this.getFallbackResponse(conversationHistory);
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
        return this.getFallbackResponse(conversationHistory);
      }

      // Clean up the response
      generatedText = generatedText
        .replace(/\[INST\].*?\[\/INST\]/g, '')
        .replace(/<s>|<\/s>/g, '')
        .trim();

      // If response is too short or empty, use fallback
      if (generatedText.length < 10) {
        console.warn('⚠️ Response too short, using fallback');
        return this.getFallbackResponse(conversationHistory);
      }

      console.log('✅ AI response generated successfully');
      return generatedText;

    } catch (error) {
      console.error('Error calling Hugging Face API:', error);
      return this.getFallbackResponse(conversationHistory);
    }
  }

  /**
   * Fallback response when API is unavailable
   */
  private getFallbackResponse(conversationHistory: Message[]): string {
    const latestMessage = conversationHistory[conversationHistory.length - 1];
    
    if (latestMessage.role === 'user') {
      const message = latestMessage.content.toLowerCase();

      // Crisis detection
      if (this.detectCrisis(message)) {
        return this.getCrisisResponse();
      }

      // Emotion-based responses
      if (message.includes('breakup') || message.includes('broke up') || message.includes('boyfriend') || message.includes('girlfriend') || message.includes('relationship')) {
        return "I'm so sorry to hear about your breakup. Heartbreak is incredibly painful, and it's completely normal to feel devastated. Losing a relationship can feel like losing a part of yourself. How long were you together? And how are you coping with this right now?";
      }

      if (message.includes('anxious') || message.includes('anxiety')) {
        return "I hear that you're feeling anxious, and that must be really difficult. Anxiety can feel overwhelming, but there are ways we can work through this together. Can you tell me more about when you notice these feelings the most?";
      }

      if (message.includes('sad') || message.includes('depressed') || message.includes('depression')) {
        return "Thank you for sharing that with me. Feeling sad or down is a valid experience, and I'm here to support you through it. What's been going on that's contributing to these feelings?";
      }

      if (message.includes('stress') || message.includes('stressed')) {
        return "Stress can really take a toll on us. I appreciate you opening up about this. Let's explore what's causing this stress and see if we can find some strategies that might help. What's been the main source of stress for you?";
      }

      if (message.includes('lonely') || message.includes('alone')) {
        return "Feeling lonely can be one of the hardest emotions to deal with, and I want you to know that I'm here with you right now. Can you tell me more about what's making you feel this way?";
      }

      if (message.includes('angry') || message.includes('frustrated')) {
        return "I can sense that you're feeling frustrated or angry, and those are completely valid emotions. It's actually healthy that you're expressing them. What's been happening that's bringing up these feelings?";
      }

      // First message
      if (conversationHistory.length <= 1) {
        return "Hello, I'm Amina. I'm here to listen and support you in a safe, confidential space. Whatever you're going through, you're not alone. What brings you here today?";
      }

      // Generic supportive response
      return "I really appreciate you sharing that with me. I'm here to listen and support you. Can you tell me more about what you're experiencing?";
    }

    return "I'm here to listen and support you. Please share what's on your mind.";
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
  getGreeting(): string {
    return "Hello! I'm Amina, your AI therapist. I'm here to provide a safe, confidential space where you can share your thoughts and feelings. Everything we discuss stays between us. How are you feeling today?";
  }
}

// Export singleton instance
export const huggingFaceTherapist = new HuggingFaceTherapist();

// Export type
export type { Message };
