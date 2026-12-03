/**
 * Professional API Service
 * Handles professional authentication and management
 */

import { apiClient } from './client';

export type ProfessionalRole = 'COUNSELOR' | 'SOCIAL_WORKER' | 'PSYCHOLOGIST' | 'ADMIN' | 'NGO_STAFF';

export interface Professional {
  id: string;
  email: string;
  name: string;
  role: ProfessionalRole;
  organization: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: ProfessionalRole;
  organization: string;
  phone?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  professional: Professional;
  token: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  organization?: string;
  isActive?: boolean;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

/**
 * Professional API
 */
export const professionalApi = {
  /**
   * Register new professional
   */
  async register(data: RegisterRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/professionals/register', data);
  },

  /**
   * Login professional
   */
  async login(data: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/professionals/login', data);
  },

  /**
   * Get professional by ID
   */
  async getById(professionalId: string): Promise<Professional> {
    return apiClient.get<Professional>(`/professionals/${professionalId}`);
  },

  /**
   * Get all professionals
   */
  async getAll(filters?: { role?: ProfessionalRole; isActive?: boolean }): Promise<Professional[]> {
    const params = new URLSearchParams();
    if (filters?.role) params.append('role', filters.role);
    if (filters?.isActive !== undefined) params.append('isActive', filters.isActive.toString());

    const query = params.toString();
    return apiClient.get<Professional[]>(`/professionals${query ? '?' + query : ''}`);
  },

  /**
   * Update professional profile
   */
  async update(professionalId: string, data: UpdateProfileRequest): Promise<Professional> {
    return apiClient.patch<Professional>(`/professionals/${professionalId}`, data);
  },

  /**
   * Change password
   */
  async changePassword(professionalId: string, data: ChangePasswordRequest): Promise<{ message: string }> {
    return apiClient.post<{ message: string }>(`/professionals/${professionalId}/change-password`, data);
  },

  /**
   * Delete professional
   */
  async delete(professionalId: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/professionals/${professionalId}`);
  }
};
