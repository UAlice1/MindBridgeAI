/**
 * API Services - Central Export
 * Import all API services from here
 */

export * from './client';

// Re-export specific APIs to avoid conflicts
export { authApi } from './auth.api';
export { conversationApi } from './conversation.api';
export { reportApi } from './report.api';
export { professionalApi } from './professional.api';
export { analyticsApi } from './analytics.api';

// Re-export types from auth.api
export type {
  AnonymousUser,
  Conversation,
  Message,
  Referral,
  LoginResponse,
} from './auth.api';

// Re-export types from professional.api
export type {
  LoginRequest,
  RegisterRequest,
  Professional,
  ProfessionalRole,
  LoginResponse as ProfessionalLoginResponse,
  UpdateProfileRequest,
  ChangePasswordRequest,
} from './professional.api';

// Re-export types from report.api
export type {
  CreateReportRequest,
  Report,
  CaseType,
  RiskLevel,
  ReportStatus,
} from './report.api';
