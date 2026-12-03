/**
 * Database Service
 * Handles all database operations for YourVoice AI
 */

import prisma from '../lib/prisma'
import type { ConversationMode, Language, MessageRole, CaseType, RiskLevel } from '@prisma/client'

// ============================================
// USER OPERATIONS
// ============================================

export async function createOrGetUser(anonymousHash: string) {
  try {
    const user = await prisma.user.upsert({
      where: { anonymousHash },
      update: { lastActive: new Date() },
      create: { anonymousHash },
    })
    return user
  } catch (error) {
    console.error('Error creating/getting user:', error)
    throw error
  }
}

export async function getUserByHash(anonymousHash: string) {
  try {
    return await prisma.user.findUnique({
      where: { anonymousHash },
      include: {
        conversations: {
          orderBy: { startedAt: 'desc' },
          take: 10, // Last 10 conversations
        },
      },
    })
  } catch (error) {
    console.error('Error getting user:', error)
    return null
  }
}

// ============================================
// CONVERSATION OPERATIONS
// ============================================

export async function createConversation(
  userId: string,
  mode: ConversationMode,
  language: Language
) {
  try {
    return await prisma.conversation.create({
      data: {
        userId,
        mode,
        language,
      },
    })
  } catch (error) {
    console.error('Error creating conversation:', error)
    throw error
  }
}

export async function saveMessage(
  conversationId: string,
  role: MessageRole,
  content: string,
  emotion?: string,
  language?: Language
) {
  try {
    const message = await prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        emotion,
        language: language || 'EN',
      },
    })

    // Update conversation message count
    await prisma.conversation.update({
      where: { id: conversationId },
      data: {
        messageCount: {
          increment: 1,
        },
      },
    })

    return message
  } catch (error) {
    console.error('Error saving message:', error)
    throw error
  }
}

export async function getConversationHistory(conversationId: string) {
  try {
    return await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        messages: {
          orderBy: { timestamp: 'asc' },
        },
      },
    })
  } catch (error) {
    console.error('Error getting conversation history:', error)
    return null
  }
}

export async function getUserConversations(userId: string, limit: number = 20) {
  try {
    return await prisma.conversation.findMany({
      where: { userId },
      orderBy: { startedAt: 'desc' },
      take: limit,
      include: {
        messages: {
          take: 1,
          orderBy: { timestamp: 'desc' },
        },
      },
    })
  } catch (error) {
    console.error('Error getting user conversations:', error)
    return []
  }
}

// ============================================
// REPORT OPERATIONS
// ============================================

export async function createReport(data: {
  reportId: string
  userId?: string
  caseType: CaseType
  riskLevel: RiskLevel
  description: string
  isAnonymous: boolean
  contactName?: string
  contactPhone?: string
  contactEmail?: string
  province?: string
  district?: string
}) {
  try {
    return await prisma.report.create({
      data,
    })
  } catch (error) {
    console.error('Error creating report:', error)
    throw error
  }
}

export async function getReportByReportId(reportId: string) {
  try {
    return await prisma.report.findUnique({
      where: { reportId },
      include: {
        referrals: true,
        user: {
          select: {
            anonymousHash: true,
            createdAt: true,
          },
        },
      },
    })
  } catch (error) {
    console.error('Error getting report:', error)
    return null
  }
}

export async function getAllReports(filters?: {
  status?: string
  riskLevel?: string
  limit?: number
}) {
  try {
    return await prisma.report.findMany({
      where: {
        ...(filters?.status && { status: filters.status as any }),
        ...(filters?.riskLevel && { riskLevel: filters.riskLevel as any }),
      },
      orderBy: { submittedAt: 'desc' },
      take: filters?.limit || 50,
      include: {
        referrals: true,
      },
    })
  } catch (error) {
    console.error('Error getting reports:', error)
    return []
  }
}

export async function updateReportStatus(
  reportId: string,
  status: string,
  professionalNotes?: string
) {
  try {
    return await prisma.report.update({
      where: { id: reportId },
      data: {
        status: status as any,
        professionalNotes,
        ...(status === 'RESOLVED' && { resolvedAt: new Date() }),
      },
    })
  } catch (error) {
    console.error('Error updating report status:', error)
    throw error
  }
}

// ============================================
// REFERRAL OPERATIONS
// ============================================

export async function createReferral(
  reportId: string,
  ngoId: string,
  ngoName: string,
  notes?: string
) {
  try {
    return await prisma.referral.create({
      data: {
        reportId,
        ngoId,
        ngoName,
        notes,
      },
    })
  } catch (error) {
    console.error('Error creating referral:', error)
    throw error
  }
}

export async function updateReferralStatus(referralId: string, status: string) {
  try {
    return await prisma.referral.update({
      where: { id: referralId },
      data: {
        status: status as any,
        ...(status !== 'PENDING' && { respondedAt: new Date() }),
      },
    })
  } catch (error) {
    console.error('Error updating referral status:', error)
    throw error
  }
}

// ============================================
// ANALYTICS OPERATIONS
// ============================================

export async function logSession(data: {
  userId?: string
  sessionType: string
  mode?: ConversationMode
  language: Language
  duration?: number
  crisisDetected?: boolean
  emotionTags?: string[]
}) {
  try {
    return await prisma.sessionLog.create({
      data: {
        ...data,
        sessionType: data.sessionType as any,
        endedAt: new Date(),
      },
    })
  } catch (error) {
    console.error('Error logging session:', error)
    // Don't throw - logging failures shouldn't break the app
  }
}

export async function getAnalytics(dateFrom: Date, dateTo: Date) {
  try {
    const totalSessions = await prisma.sessionLog.count({
      where: {
        startedAt: {
          gte: dateFrom,
          lte: dateTo,
        },
      },
    })

    const crisisSessions = await prisma.sessionLog.count({
      where: {
        startedAt: {
          gte: dateFrom,
          lte: dateTo,
        },
        crisisDetected: true,
      },
    })

    const totalReports = await prisma.report.count({
      where: {
        submittedAt: {
          gte: dateFrom,
          lte: dateTo,
        },
      },
    })

    const reportsByRisk = await prisma.report.groupBy({
      by: ['riskLevel'],
      _count: true,
      where: {
        submittedAt: {
          gte: dateFrom,
          lte: dateTo,
        },
      },
    })

    return {
      totalSessions,
      crisisSessions,
      totalReports,
      reportsByRisk,
    }
  } catch (error) {
    console.error('Error getting analytics:', error)
    return null
  }
}

// ============================================
// PROFESSIONAL OPERATIONS
// ============================================

export async function authenticateProfessional(email: string, passwordHash: string) {
  try {
    const professional = await prisma.professional.findUnique({
      where: { email },
    })

    if (!professional || professional.passwordHash !== passwordHash) {
      return null
    }

    // Update last login
    await prisma.professional.update({
      where: { id: professional.id },
      data: { lastLogin: new Date() },
    })

    return professional
  } catch (error) {
    console.error('Error authenticating professional:', error)
    return null
  }
}

export async function createProfessional(data: {
  email: string
  passwordHash: string
  name: string
  role: string
  organization: string
  phone?: string
}) {
  try {
    return await prisma.professional.create({
      data: {
        ...data,
        role: data.role as any,
      },
    })
  } catch (error) {
    console.error('Error creating professional:', error)
    throw error
  }
}
