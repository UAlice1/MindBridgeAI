/**
 * Report API Service
 * Handles crisis reports and NGO referrals
 */

import { apiClient } from './client';

export type CaseType = 'ABUSE' | 'CRISIS' | 'MENTAL_HEALTH' | 'GBV' | 'OTHER';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type ReportStatus = 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface Report {
  id: string;
  reportId: string;
  userId?: string;
  caseType: CaseType;
  riskLevel: RiskLevel;
  description: string;
  isAnonymous: boolean;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  province?: string;
  district?: string;
  status: ReportStatus;
  submittedAt: string;
  updatedAt: string;
  assignedTo?: string;
  assignedAt?: string;
  resolvedAt?: string;
  professionalNotes?: string;
  responseMessage?: string;
}

export interface Referral {
  id: string;
  reportId: string;
  ngoId: string;
  ngoName: string;
  status: string;
  referredAt: string;
  respondedAt?: string;
  notes?: string;
}

export interface CreateReportRequest {
  userId?: string;
  caseType: CaseType;
  riskLevel: RiskLevel;
  description: string;
  isAnonymous?: boolean;
  conversationId?: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  province?: string;
  district?: string;
}

export interface UpdateReportRequest {
  status?: ReportStatus;
  assignedTo?: string;
  professionalNotes?: string;
  responseMessage?: string;
}

export interface CreateReferralRequest {
  ngoId: string;
  ngoName: string;
  notes?: string;
}

export interface ReportFilters {
  status?: ReportStatus;
  riskLevel?: RiskLevel;
  caseType?: CaseType;
  limit?: number;
  offset?: number;
}

/**
 * Report API
 */
export const reportApi = {
  /**
   * Create a new report
   */
  async create(data: CreateReportRequest): Promise<Report> {
    return apiClient.post<Report>('/reports', data);
  },

  /**
   * Get report by ID
   */
  async getById(reportId: string): Promise<Report> {
    return apiClient.get<Report>(`/reports/${reportId}`);
  },

  /**
   * Get report by report code (RPT-XXXXX)
   */
  async getByCode(reportCode: string): Promise<Report> {
    return apiClient.get<Report>(`/reports/code/${reportCode}`);
  },

  /**
   * Get report by report ID (alias for getByCode)
   */
  async getByReportId(reportId: string): Promise<Report> {
    return this.getByCode(reportId);
  },

  /**
   * Get all reports with filters
   */
  async getAll(filters?: ReportFilters): Promise<{
    reports: Report[];
    total: number;
    limit: number;
    offset: number;
  }> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.riskLevel) params.append('riskLevel', filters.riskLevel);
    if (filters?.caseType) params.append('caseType', filters.caseType);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.offset) params.append('offset', filters.offset.toString());

    const query = params.toString();
    return apiClient.get<any>(`/reports${query ? '?' + query : ''}`);
  },

  /**
   * Update report
   */
  async update(reportId: string, data: UpdateReportRequest): Promise<Report> {
    return apiClient.patch<Report>(`/reports/${reportId}`, data);
  },

  /**
   * Create referral for report
   */
  async createReferral(reportId: string, data: CreateReferralRequest): Promise<Referral> {
    return apiClient.post<Referral>(`/reports/${reportId}/referrals`, data);
  },

  /**
   * Update referral status
   */
  async updateReferral(
    referralId: string,
    data: { status?: string; notes?: string }
  ): Promise<Referral> {
    return apiClient.patch<Referral>(`/reports/referrals/${referralId}`, data);
  },

  /**
   * Get report statistics
   */
  async getStats(): Promise<{
    totalReports: number;
    byStatus: any[];
    byRiskLevel: any[];
    byCaseType: any[];
  }> {
    return apiClient.get<any>('/reports/stats/overview');
  },

  /**
   * Delete report
   */
  async delete(reportId: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/reports/${reportId}`);
  }
};
