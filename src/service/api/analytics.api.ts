/**
 * Analytics API Service
 * Handles analytics and statistics
 */

import { apiClient } from './client';

export interface DashboardStats {
  overview: {
    totalUsers: number;
    totalConversations: number;
    totalReports: number;
    totalSessions: number;
    crisisSessions: number;
    crisisRate: string;
  };
  reports: {
    byRiskLevel: Array<{ riskLevel: string; _count: number }>;
    byStatus: Array<{ status: string; _count: number }>;
  };
  sessions: {
    byType: Array<{ sessionType: string; _count: number }>;
  };
  recentActivity: any[];
}

export interface EmotionTrend {
  emotion: string;
  count: number;
}

export interface CrisisTimeline {
  date: string;
  total: number;
  crisis: number;
  crisisRate: string;
}

/**
 * Analytics API
 */
export const analyticsApi = {
  /**
   * Get dashboard statistics
   */
  async getDashboardStats(startDate?: string, endDate?: string): Promise<DashboardStats> {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const query = params.toString();
    return apiClient.get<DashboardStats>(`/analytics/dashboard/stats${query ? '?' + query : ''}`);
  },

  /**
   * Get emotion trends
   */
  async getEmotionTrends(
    startDate?: string,
    endDate?: string,
    limit = 10
  ): Promise<EmotionTrend[]> {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    params.append('limit', limit.toString());

    const query = params.toString();
    return apiClient.get<EmotionTrend[]>(`/analytics/emotions/trends${query ? '?' + query : ''}`);
  },

  /**
   * Get language usage statistics
   */
  async getLanguageUsage(): Promise<Array<{ language: string; _count: number }>> {
    return apiClient.get<any[]>('/analytics/languages/usage');
  },

  /**
   * Get crisis detection timeline
   */
  async getCrisisTimeline(days = 7): Promise<CrisisTimeline[]> {
    return apiClient.get<CrisisTimeline[]>(`/analytics/crisis/timeline?days=${days}`);
  }
};
