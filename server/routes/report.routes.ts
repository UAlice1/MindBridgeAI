import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';
import { CaseType, RiskLevel, ReportStatus } from '@prisma/client';

export const reportRoutes = Router();

// Schema validation
const createReportSchema = z.object({
  userId: z.string().optional(),
  caseType: z.enum(['ABUSE', 'CRISIS', 'MENTAL_HEALTH', 'GBV', 'OTHER']),
  riskLevel: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  description: z.string().min(10),
  isAnonymous: z.boolean().default(true),
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email().optional(),
  province: z.string().optional(),
  district: z.string().optional(),
  aiSuggestions: z.string().optional() // JSON string
});

const updateReportSchema = z.object({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']).optional(),
  assignedTo: z.string().optional(),
  professionalNotes: z.string().optional(),
  responseMessage: z.string().optional()
});

const createReferralSchema = z.object({
  ngoId: z.string(),
  ngoName: z.string(),
  notes: z.string().optional()
});

// Generate unique report ID
function generateReportId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'RPT-';
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// Create report
reportRoutes.post('/', asyncHandler(async (req, res) => {
  const data = createReportSchema.parse(req.body);

  const reportId = generateReportId();

  const report = await prisma.report.create({
    data: {
      reportId,
      userId: data.userId,
      caseType: data.caseType as CaseType,
      riskLevel: data.riskLevel as RiskLevel,
      description: data.description,
      isAnonymous: data.isAnonymous,
      contactName: data.contactName,
      contactPhone: data.contactPhone,
      contactEmail: data.contactEmail,
      province: data.province,
      district: data.district,
      aiSuggestions: data.aiSuggestions
    }
  });

  res.status(201).json(report);
}));

// Get report by ID
reportRoutes.get('/:id', asyncHandler(async (req, res) => {
  const report = await prisma.report.findUnique({
    where: { id: req.params.id },
    include: {
      user: true,
      referrals: true,
      documents: true
    }
  });

  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }

  res.json(report);
}));

// Get report by report ID (RPT-XXXXX)
reportRoutes.get('/code/:reportId', asyncHandler(async (req, res) => {
  const report = await prisma.report.findUnique({
    where: { reportId: req.params.reportId },
    include: {
      referrals: true,
      documents: true
    }
  });

  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }

  res.json(report);
}));

// Get all reports with filters
reportRoutes.get('/', asyncHandler(async (req, res) => {
  const { 
    status, 
    riskLevel, 
    caseType,
    limit = '20', 
    offset = '0' 
  } = req.query;

  const where: any = {};
  if (status) where.status = status;
  if (riskLevel) where.riskLevel = riskLevel;
  if (caseType) where.caseType = caseType;

  const [reports, total] = await Promise.all([
    prisma.report.findMany({
      where,
      include: {
        user: true,
        referrals: true
      },
      orderBy: { submittedAt: 'desc' },
      take: parseInt(limit as string),
      skip: parseInt(offset as string)
    }),
    prisma.report.count({ where })
  ]);

  res.json({
    reports,
    total,
    limit: parseInt(limit as string),
    offset: parseInt(offset as string)
  });
}));

// Update report
reportRoutes.patch('/:id', asyncHandler(async (req, res) => {
  const data = updateReportSchema.parse(req.body);

  const updateData: any = { ...data };
  
  if (data.status === 'IN_PROGRESS' && data.assignedTo) {
    updateData.assignedAt = new Date();
  }
  
  if (data.status === 'RESOLVED' || data.status === 'CLOSED') {
    updateData.resolvedAt = new Date();
  }

  const report = await prisma.report.update({
    where: { id: req.params.id },
    data: updateData
  });

  res.json(report);
}));

// Create referral
reportRoutes.post('/:id/referrals', asyncHandler(async (req, res) => {
  const data = createReferralSchema.parse(req.body);

  const referral = await prisma.referral.create({
    data: {
      reportId: req.params.id,
      ngoId: data.ngoId,
      ngoName: data.ngoName,
      notes: data.notes
    }
  });

  res.status(201).json(referral);
}));

// Update referral status
reportRoutes.patch('/referrals/:referralId', asyncHandler(async (req, res) => {
  const { status, notes } = req.body;

  const updateData: any = {};
  if (status) {
    updateData.status = status;
    if (status !== 'PENDING') {
      updateData.respondedAt = new Date();
    }
  }
  if (notes !== undefined) updateData.notes = notes;

  const referral = await prisma.referral.update({
    where: { id: req.params.referralId },
    data: updateData
  });

  res.json(referral);
}));

// Delete report
reportRoutes.delete('/:id', asyncHandler(async (req, res) => {
  await prisma.report.delete({
    where: { id: req.params.id }
  });

  res.json({ message: 'Report deleted successfully' });
}));

// Get statistics
reportRoutes.get('/stats/overview', asyncHandler(async (req, res) => {
  const [
    totalReports,
    byStatus,
    byRiskLevel,
    byCaseType
  ] = await Promise.all([
    prisma.report.count(),
    prisma.report.groupBy({
      by: ['status'],
      _count: true
    }),
    prisma.report.groupBy({
      by: ['riskLevel'],
      _count: true
    }),
    prisma.report.groupBy({
      by: ['caseType'],
      _count: true
    })
  ]);

  res.json({
    totalReports,
    byStatus,
    byRiskLevel,
    byCaseType
  });
}));

// Upload document for report
reportRoutes.post('/:id/documents', asyncHandler(async (req, res) => {
  const { documentType, fileName, filePath, fileUrl, fileSize, mimeType, description } = req.body;

  const document = await prisma.reportDocument.create({
    data: {
      reportId: req.params.id,
      documentType,
      fileName,
      filePath,
      fileUrl,
      fileSize: parseInt(fileSize),
      mimeType,
      description
    }
  });

  res.status(201).json(document);
}));

// Get documents for a report
reportRoutes.get('/:id/documents', asyncHandler(async (req, res) => {
  const documents = await prisma.reportDocument.findMany({
    where: { reportId: req.params.id },
    orderBy: { uploadedAt: 'desc' }
  });

  res.json(documents);
}));

// Delete document
reportRoutes.delete('/documents/:documentId', asyncHandler(async (req, res) => {
  await prisma.reportDocument.delete({
    where: { id: req.params.documentId }
  });

  res.json({ message: 'Document deleted successfully' });
}));

// Update report with AI suggestions
reportRoutes.patch('/:id/ai-suggestions', asyncHandler(async (req, res) => {
  const { aiSuggestions } = req.body;

  const report = await prisma.report.update({
    where: { id: req.params.id },
    data: {
      aiSuggestions: JSON.stringify(aiSuggestions)
    }
  });

  res.json(report);
}));

// Add document to report
reportRoutes.post('/:id/documents', asyncHandler(async (req, res) => {
  const { documentType, fileName, filePath, fileUrl, fileSize, mimeType, description } = req.body;

  if (!documentType || !fileName || !filePath || !fileSize || !mimeType) {
    return res.status(400).json({ error: 'Missing required document fields' });
  }

  const document = await prisma.reportDocument.create({
    data: {
      reportId: req.params.id,
      documentType,
      fileName,
      filePath,
      fileUrl,
      fileSize: parseInt(fileSize),
      mimeType,
      description
    }
  });

  res.status(201).json(document);
}));

// Get documents for a report
reportRoutes.get('/:id/documents', asyncHandler(async (req, res) => {
  const documents = await prisma.reportDocument.findMany({
    where: { reportId: req.params.id },
    orderBy: { uploadedAt: 'desc' }
  });

  res.json(documents);
}));

// Delete document
reportRoutes.delete('/documents/:documentId', asyncHandler(async (req, res) => {
  await prisma.reportDocument.delete({
    where: { id: req.params.documentId }
  });

  res.json({ message: 'Document deleted successfully' });
}));
