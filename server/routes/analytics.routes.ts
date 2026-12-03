import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';
import { SessionType, ConversationMode, Language } from '@prisma/client';

export const analyticsRoutes = Router();

// Schema validation
const createSessionLogSchema = z.object({
  userId: z.string().optional(),
  sessionType: z.enum(['CHAT', 'VOICE', 'REPORT_SUBMISSION', 'DASHBOARD_ACCESS']),
  mode: z.enum(['TEXT', 'VOICE']).optional(),
  language: z.enum(['EN', 'RW']),
  crisisDetected: z.boolean().default(false),
  emotionTags: z.array(z.string()).default([])
});

const endSessionLogSchema = z.object({
  duration: z.number().optional(),
  endedAt: z.date().optional()
});

// Create session log
analyticsRoutes.post('/sessions', asyncHandler(async (req, res) => {
  const data = createSessionLogSchema.parse(req.body);

  const sessionLog = await prisma.sessionLog.create({
    data: {
      userId: data.userId,
      sessionType: data.sessionType as SessionType,
      mode: data.mode as ConversationMode | undefined,
      language: data.language as Language,
      crisisDetected: data.crisisDetected,
      emotionTags: data.emotionTags
    }
  });

  res.status(201).json(sessionLog);
}));

// End session log
analyticsRoutes.patch('/sessions/:id/end', asyncHandler(async (req, res) => {
  const data = endSessionLogSchema.parse(req.body);

  const sessionLog = await prisma.sessionLog.update({
    where: { id: req.params.id },
    data: {
      endedAt: data.endedAt || new Date(),
      duration: data.duration
    }
  });

  res.json(sessionLog);
}));

// Get session logs
analyticsRoutes.get('/sessions', asyncHandler(async (req, res) => {
  const { 
    userId, 
    sessionType, 
    crisisDetected,
    startDate,
    endDate,
    limit = '50', 
    offset = '0' 
  } = req.query;

  const where: any = {};
  if (userId) where.userId = userId;
  if (sessionType) where.sessionType = sessionType;
  if (crisisDetected !== undefined) where.crisisDetected = crisisDetected === 'true';
  
  if (startDate || endDate) {
    where.startedAt = {};
    if (startDate) where.startedAt.gte = new Date(startDate as string);
    if (endDate) where.startedAt.lte = new Date(endDate as string);
  }

  const [sessions, total] = await Promise.all([
    prisma.sessionLog.findMany({
      where,
      orderBy: { startedAt: 'desc' },
      take: parseInt(limit as string),
      skip: parseInt(offset as string)
    }),
    prisma.sessionLog.count({ where })
  ]);

  res.json({
    sessions,
    total,
    limit: parseInt(limit as string),
    offset: parseInt(offset as string)
  });
}));

// Get dashboard statistics
analyticsRoutes.get('/dashboard/stats', asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  const dateFilter: any = {};
  if (startDate || endDate) {
    if (startDate) dateFilter.gte = new Date(startDate as string);
    if (endDate) dateFilter.lte = new Date(endDate as string);
  }

  const [
    totalUsers,
    totalConversations,
    totalReports,
    totalSessions,
    crisisSessions,
    reportsByRisk,
    reportsByStatus,
    sessionsByType,
    recentActivity
  ] = await Promise.all([
    // Total users
    prisma.user.count(),
    
    // Total conversations
    prisma.conversation.count({
      where: startDate || endDate ? { startedAt: dateFilter } : undefined
    }),
    
    // Total reports
    prisma.report.count({
      where: startDate || endDate ? { submittedAt: dateFilter } : undefined
    }),
    
    // Total sessions
    prisma.sessionLog.count({
      where: startDate || endDate ? { startedAt: dateFilter } : undefined
    }),
    
    // Crisis sessions
    prisma.sessionLog.count({
      where: {
        crisisDetected: true,
        ...(startDate || endDate ? { startedAt: dateFilter } : {})
      }
    }),
    
    // Reports by risk level
    prisma.report.groupBy({
      by: ['riskLevel'],
      _count: true,
      where: startDate || endDate ? { submittedAt: dateFilter } : undefined
    }),
    
    // Reports by status
    prisma.report.groupBy({
      by: ['status'],
      _count: true,
      where: startDate || endDate ? { submittedAt: dateFilter } : undefined
    }),
    
    // Sessions by type
    prisma.sessionLog.groupBy({
      by: ['sessionType'],
      _count: true,
      where: startDate || endDate ? { startedAt: dateFilter } : undefined
    }),
    
    // Recent activity
    prisma.sessionLog.findMany({
      take: 10,
      orderBy: { startedAt: 'desc' },
      include: {
        user: true
      }
    })
  ]);

  res.json({
    overview: {
      totalUsers,
      totalConversations,
      totalReports,
      totalSessions,
      crisisSessions,
      crisisRate: totalSessions > 0 ? (crisisSessions / totalSessions * 100).toFixed(2) : 0
    },
    reports: {
      byRiskLevel: reportsByRisk,
      byStatus: reportsByStatus
    },
    sessions: {
      byType: sessionsByType
    },
    recentActivity
  });
}));

// Get emotion trends
analyticsRoutes.get('/emotions/trends', asyncHandler(async (req, res) => {
  const { startDate, endDate, limit = '10' } = req.query;

  const dateFilter: any = {};
  if (startDate || endDate) {
    if (startDate) dateFilter.gte = new Date(startDate as string);
    if (endDate) dateFilter.lte = new Date(endDate as string);
  }

  const sessions = await prisma.sessionLog.findMany({
    where: {
      emotionTags: { isEmpty: false },
      ...(startDate || endDate ? { startedAt: dateFilter } : {})
    },
    select: {
      emotionTags: true,
      startedAt: true
    }
  });

  // Count emotion occurrences
  const emotionCounts: Record<string, number> = {};
  sessions.forEach(session => {
    session.emotionTags.forEach(emotion => {
      emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
    });
  });

  // Sort and limit
  const topEmotions = Object.entries(emotionCounts)
    .map(([emotion, count]) => ({ emotion, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, parseInt(limit as string));

  res.json(topEmotions);
}));

// Get language usage
analyticsRoutes.get('/languages/usage', asyncHandler(async (req, res) => {
  const languageStats = await prisma.sessionLog.groupBy({
    by: ['language'],
    _count: true
  });

  res.json(languageStats);
}));

// Get crisis detection rate over time
analyticsRoutes.get('/crisis/timeline', asyncHandler(async (req, res) => {
  const { days = '7' } = req.query;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days as string));

  const sessions = await prisma.sessionLog.findMany({
    where: {
      startedAt: { gte: startDate }
    },
    select: {
      crisisDetected: true,
      startedAt: true
    },
    orderBy: { startedAt: 'asc' }
  });

  // Group by date
  const timeline: Record<string, { total: number; crisis: number }> = {};
  sessions.forEach(session => {
    const date = session.startedAt.toISOString().split('T')[0];
    if (!timeline[date]) {
      timeline[date] = { total: 0, crisis: 0 };
    }
    timeline[date].total++;
    if (session.crisisDetected) {
      timeline[date].crisis++;
    }
  });

  const result = Object.entries(timeline).map(([date, data]) => ({
    date,
    total: data.total,
    crisis: data.crisis,
    crisisRate: ((data.crisis / data.total) * 100).toFixed(2)
  }));

  res.json(result);
}));
