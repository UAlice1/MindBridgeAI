/**
 * Conversation API Service
 * Handles all conversation and message operations
 */

import { apiClient } from './client';

export interface Conversation {
  id: string;
  userId: string;
  mode: 'TEXT' | 'VOICE';
  language: 'EN' | 'RW';
  startedAt: string;
  endedAt?: string;
  messageCount: number;
  summary?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'USER' | 'AI';
  content: string;
  emotion?: string;
  timestamp: string;
  language: 'EN' | 'RW';
}

export interface CreateConversationRequest {
  userId: string;
  mode: 'TEXT' | 'VOICE';
  language: 'EN' | 'RW';
}

export interface AddMessageRequest {
  role: 'USER' | 'AI';
  content: string;
  emotion?: string;
  language?: 'EN' | 'RW';
}

export interface EndConversationRequest {
  summary?: string;
}

/**
 * Conversation API
 */
export const conversationApi = {
  /**
   * Create a new conversation
   */
  async create(data: CreateConversationRequest): Promise<Conversation> {
    return apiClient.post<Conversation>('/conversations', data);
  },

  /**
   * Get conversation by ID
   */
  async getById(conversationId: string): Promise<{ conversation: Conversation; messages: Message[] }> {
    const result = await apiClient.get<any>(`/conversations/${conversationId}`);
    return {
      conversation: result,
      messages: result.messages || []
    };
  },

  /**
   * Get user's conversations
   */
  async getByUser(userId: string, limit = 10, offset = 0): Promise<{ conversations: Conversation[] }> {
    return apiClient.get<{ conversations: Conversation[] }>(
      `/conversations/user/${userId}?limit=${limit}&offset=${offset}`
    );
  },

  /**
   * Add message to conversation
   */
  async addMessage(conversationId: string, data: AddMessageRequest): Promise<Message> {
    return apiClient.post<Message>(`/conversations/${conversationId}/messages`, data);
  },

  /**
   * End conversation
   */
  async end(conversationId: string, data?: EndConversationRequest): Promise<Conversation> {
    return apiClient.patch<Conversation>(`/conversations/${conversationId}/end`, data);
  },

  /**
   * Get conversation messages
   */
  async getMessages(conversationId: string): Promise<{ messages: Message[] }> {
    return apiClient.get<{ messages: Message[] }>(`/conversations/${conversationId}/messages`);
  },

  /**
   * Delete conversation
   */
  async delete(conversationId: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/conversations/${conversationId}`);
  }
};
