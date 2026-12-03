/**
 * Anonymous Authentication API Service
 * Handles all anonymous user authentication and data retrieval
 */

import { apiClient } from './client';

export interface AnonymousUser {
  id: string;
  anonymousHash: string;
  createdAt: string;
  lastActive: string;
}

export interface Conversation {
  id: string;
  mode: 'TEXT' | 'VOICE';
  language: 'EN' | 'RW';
  startedAt: string;
  endedAt?: string;
  messageCount: number;
  messages: Message[];
  summary?: string;
}

export interface Message {
  id: string;
  role: 'USER' | 'AI';
  content: string;
  emotion?: string;
  timestamp: string;
}

export interface Report {
  id: string;
  reportId: string;
  caseType: string;
  riskLevel: string;
  status: string;
  submittedAt: string;
  referrals: Referral[];
}

export interface Referral {
  ngoName: string;
  status: string;
  referredAt: string;
}

export interface LoginResponse {
  success: boolean;
  user: AnonymousUser;
  history: {
    conversations: Conversation[];
    reports: Report[];
    conversationCount: number;
    reportCount: number;
  };
}

export interface VerifyResponse {
  exists: boolean;
  message?: string;
  user?: {
    anonymousHash: string;
    memberSince: string;
    conversationCount: number;
    reportCount: number;
  };
}

export interface HistoryResponse {
  user: {
    anonymousHash: string;
    memberSince: string;
    lastActive: string;
  };
  statistics: {
    totalConversations: number;
    totalReports: number;
    totalMessages: number;
  };
  conversations: Conversation[];
  reports: Report[];
}

/**
 * Anonymous Authentication API
 */
export const authApi = {
  /**
   * Login with anonymous hash
   * Creates new user if hash doesn't exist
   */
  async login(anonymousHash: string): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/auth/anonymous/login', {
      anonymousHash
    });
  },

  /**
   * Verify if hash exists (lightweight check)
   */
  async verify(anonymousHash: string): Promise<VerifyResponse> {
    return apiClient.post<VerifyResponse>('/auth/anonymous/verify', {
      anonymousHash
    });
  },

  /**
   * Get complete user history
   */
  async getHistory(anonymousHash: string): Promise<HistoryResponse> {
    return apiClient.get<HistoryResponse>(`/auth/anonymous/${anonymousHash}/history`);
  },

  /**
   * Get only conversations
   */
  async getConversations(anonymousHash: string, limit = 10, offset = 0): Promise<{ conversations: Conversation[] }> {
    return apiClient.get<{ conversations: Conversation[] }>(
      `/auth/anonymous/${anonymousHash}/conversations?limit=${limit}&offset=${offset}`
    );
  },

  /**
   * Get only reports
   */
  async getReports(anonymousHash: string): Promise<{ reports: Report[] }> {
    return apiClient.get<{ reports: Report[] }>(
      `/auth/anonymous/${anonymousHash}/reports`
    );
  },

  /**
   * Delete all user data (GDPR)
   */
  async deleteAllData(anonymousHash: string): Promise<{ success: boolean; message: string }> {
    return apiClient.delete<{ success: boolean; message: string }>(
      `/auth/anonymous/${anonymousHash}/data`
    );
  }
};
