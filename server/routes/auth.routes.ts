import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';

export const authRoutes = Router();

// Schema validation
const anonymousLoginSchema = z.object({
  anonymousHash: z.string().min(5, 'Hash must be at least 5 characters'),
});

const verifyHashSchema = z.object({
  anonymousHash: z.string().min(5),
});

/**
 * POST /api/auth/anonymous/login
 * Login with anonymous hash
 * Returns user data with conversation and report history
 */
authRoutes.post('/anonymous/login', asyncHandler(async (req, res) => {
  const { anonymousHash } = anonymousLoginSchema.parse(req.body);

  // Find or create user with this hash
  let user = await prisma.user.findUnique({
    where: { anonymousHash },
    include: {
      conversations: {
        orderBy: { startedAt: 'desc' },
        take: 20,
        include: {
          messages: {
            orderBy: { timestamp: 'asc' },
            take: 50
          }
        }
      },
      reports: {
        orderBy: { submittedAt: 'desc' },
        take: 10,
        include: {
          referrals: true
        }
      }
    }
  });

  // If user doesn't exist, create new one
  if (!user) {
    user = await prisma.user.create({
      data: { anonymousHash },
      include: {
        conversations: true,
        reports: true
      }
    });
  } else {
    // Update last active
    await prisma.user.update({
      where: { id: user.id },
      data: { lastActive: new Date() }
    });
  }

  // Return user with history
  res.json({
    success: true,
    user: {
      id: user.id,
      anonymousHash: user.anonymousHash,
      createdAt: user.createdAt,
      lastActive: user.lastActive
    },
    history: {
      conversations: user.conversations,
      reports: user.reports,
      conversationCount: user.conversations.length,
      reportCount: user.reports.length
    }
  });
}));

/**
 * POST /api/auth/anonymous/verify
 * Verify if hash exists (without returning sensitive data)
 */
authRoutes.post('/anonymous/verify', asyncHandler(async (req, res) => {
  const { anonymousHash } = verifyHashSchema.parse(req.body);

  const user = await prisma.user.findUnique({
    where: { anonymousHash },
    select: {
      id: true,
      anonymousHash: true,
      createdAt: true,
      _count: {
        select: {
          conversations: true,
          reports: true
        }
      }
    }
  });

  if (!user) {
    return res.json({
      exists: false,
      message: 'Hash not found. You can create a new account with this hash.'
    });
  }

  res.json({
    exists: true,
    user: {
      anonymousHash: user.anonymousHash,
      memberSince: user.createdAt,
      conversationCount: user._count.conversations,
      reportCount: user._count.reports
    }
  });
}));

/**
 * GET /api/auth/anonymous/:hash/history
 * Get user history by hash
 */
authRoutes.get('/anonymous/:hash/history', asyncHandler(async (req, res) => {
  const { hash } = req.params;

  const user = await prisma.user.findUnique({
    where: { anonymousHash: hash },
    include: {
      conversations: {
        orderBy: { startedAt: 'desc' },
        include: {
          messages: {
            orderBy: { timestamp: 'asc' }
          },
          _count: {
            select: { messages: true }
          }
        }
      },
      reports: {
        orderBy: { submittedAt: 'desc' },
        include: {
          referrals: {
            select: {
              ngoName: true,
              status: true,
              referredAt: true
            }
          }
        }
      }
    }
  });

  if (!user) {
    return res.status(404).json({
      error: 'User not found',
      message: 'No account exists with this hash'
    });
  }

  res.json({
    user: {
      anonymousHash: user.anonymousHash,
      memberSince: user.createdAt,
      lastActive: user.lastActive
    },
    statistics: {
      totalConversations: user.conversations.length,
      totalReports: user.reports.length,
      totalMessages: user.conversations.reduce((sum, conv) => sum + conv._count.messages, 0)
    },
    conversations: user.conversations.map(conv => ({
      id: conv.id,
      mode: conv.mode,
      language: conv.language,
      startedAt: conv.startedAt,
      endedAt: conv.endedAt,
      messageCount: conv._count.messages,
      messages: conv.messages,
      summary: conv.summary
    })),
    reports: user.reports.map(report => ({
      id: report.id,
      reportId: report.reportId,
      caseType: report.caseType,
      riskLevel: report.riskLevel,
      status: report.status,
      submittedAt: report.submittedAt,
      referrals: report.referrals
    }))
  });
}));

/**
 * GET /api/auth/anonymous/:hash/conversations
 * Get only conversations for a user
 */
authRoutes.get('/anonymous/:hash/conversations', asyncHandler(async (req, res) => {
  const { hash } = req.params;
  const { limit = '10', offset = '0' } = req.query;

  const user = await prisma.user.findUnique({
    where: { anonymousHash: hash },
    select: { id: true }
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const conversations = await prisma.conversation.findMany({
    where: { userId: user.id },
    include: {
      messages: {
        orderBy: { timestamp: 'asc' }
      }
    },
    orderBy: { startedAt: 'desc' },
    take: parseInt(limit as string),
    skip: parseInt(offset as string)
  });

  res.json({ conversations });
}));

/**
 * GET /api/auth/anonymous/:hash/reports
 * Get only reports for a user
 */
authRoutes.get('/anonymous/:hash/reports', asyncHandler(async (req, res) => {
  const { hash } = req.params;

  const user = await prisma.user.findUnique({
    where: { anonymousHash: hash },
    select: { id: true }
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const reports = await prisma.report.findMany({
    where: { userId: user.id },
    include: {
      referrals: true
    },
    orderBy: { submittedAt: 'desc' }
  });

  res.json({ reports });
}));

/**
 * DELETE /api/auth/anonymous/:hash/data
 * Delete all user data (GDPR compliance)
 */
authRoutes.delete('/anonymous/:hash/data', asyncHandler(async (req, res) => {
  const { hash } = req.params;

  const user = await prisma.user.findUnique({
    where: { anonymousHash: hash }
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Delete user (cascade will delete conversations, messages, reports)
  await prisma.user.delete({
    where: { id: user.id }
  });

  res.json({
    success: true,
    message: 'All your data has been permanently deleted'
  });
}));
