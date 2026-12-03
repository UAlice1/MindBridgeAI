import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { z } from 'zod';

const router = express.Router();

// ============================================
// VALIDATION SCHEMAS
// ============================================

const loginAdminSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const createNGOSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string(),
  password: z.string().min(8),
  registrationNumber: z.string(),
  description: z.string(),
  serviceAreas: z.array(z.string()),
  coverageProvinces: z.array(z.string()),
  address: z.string(),
  province: z.string(),
  district: z.string(),
  website: z.string().optional(),
});

const verifyNGOSchema = z.object({
  status: z.enum(['APPROVED', 'REJECTED']),
  rejectionReason: z.string().optional(),
});

// ============================================
// MIDDLEWARE: Verify Admin Token
// ============================================

const verifyAdmin = async (req: Request, res: Response, next: any) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      res.status(401).json({ error: 'No token provided' });
      return;
    }

    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET || 'your-secret-key'
    ) as any;

    if (decoded.type !== 'admin') {
      res.status(403).json({ error: 'Admin access required' });
      return;
    }

    req.body.adminId = decoded.adminId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ============================================
// ADMIN LOGIN
// ============================================

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = loginAdminSchema.parse(req.body);

    // Find admin
    const admin = await prisma.admin.findUnique({
      where: { email },
    });

    if (!admin) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Check password
    const validPassword = await bcrypt.compare(password, admin.passwordHash);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    if (!admin.isActive) {
      res.status(403).json({ error: 'Admin account is deactivated' });
      return;
    }

    // Update last login
    await prisma.admin.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    // Generate JWT
    const token = jwt.sign(
      { adminId: admin.id, email: admin.email, role: admin.role, type: 'admin' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '12h' }
    );

    res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ============================================
// GET ALL NGOs (ADMIN)
// ============================================

router.get('/ngos', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.query;

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const ngos = await prisma.nGO.findMany({
      where,
      include: {
        documents: true,
        staff: {
          where: { isActive: true },
        },
      },
      orderBy: { submittedAt: 'desc' },
    });

    const formattedNGOs = ngos.map(ngo => ({
      ...ngo,
      serviceAreas: JSON.parse(ngo.serviceAreas),
      coverageProvinces: JSON.parse(ngo.coverageProvinces),
    }));

    res.json(formattedNGOs);
  } catch (error) {
    console.error('Get NGOs error:', error);
    res.status(500).json({ error: 'Failed to fetch NGOs' });
  }
});

// ============================================
// GET NGO DETAILS (ADMIN)
// ============================================

router.get('/ngos/:id', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const ngo = await prisma.nGO.findUnique({
      where: { id },
      include: {
        documents: true,
        staff: true,
      },
    });

    if (!ngo) {
      res.status(404).json({ error: 'NGO not found' });
      return;
    }

    res.json({
      ...ngo,
      serviceAreas: JSON.parse(ngo.serviceAreas),
      coverageProvinces: JSON.parse(ngo.coverageProvinces),
    });
  } catch (error) {
    console.error('Get NGO details error:', error);
    res.status(500).json({ error: 'Failed to fetch NGO details' });
  }
});

// ============================================
// VERIFY NGO (APPROVE/REJECT)
// ============================================

router.put('/ngos/:id/verify', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = verifyNGOSchema.parse(req.body);
    const { adminId } = req.body;

    const updateData: any = {
      status,
      verifiedBy: adminId,
      verifiedAt: new Date(),
    };

    if (status === 'APPROVED') {
      updateData.isActive = true;
    } else if (status === 'REJECTED' && rejectionReason) {
      updateData.rejectionReason = rejectionReason;
      updateData.isActive = false;
    }

    const ngo = await prisma.nGO.update({
      where: { id },
      data: updateData,
    });

    res.json({
      message: `NGO ${status.toLowerCase()} successfully`,
      ngo: {
        id: ngo.id,
        name: ngo.name,
        status: ngo.status,
      },
    });
  } catch (error) {
    console.error('Verify NGO error:', error);
    res.status(500).json({ error: 'Failed to verify NGO' });
  }
});

// ============================================
// CREATE NGO (ADMIN)
// ============================================

router.post('/ngos/create', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const data = createNGOSchema.parse(req.body);
    const { adminId } = req.body;

    // Check if NGO already exists
    const existingNGO = await prisma.nGO.findFirst({
      where: {
        OR: [
          { email: data.email },
          { registrationNumber: data.registrationNumber }
        ]
      }
    });

    if (existingNGO) {
      res.status(400).json({ 
        error: 'NGO with this email or registration number already exists' 
      });
      return;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, 10);

    // Create NGO with auto-approval
    const ngo = await prisma.nGO.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        passwordHash,
        registrationNumber: data.registrationNumber,
        description: data.description,
        serviceAreas: JSON.stringify(data.serviceAreas),
        coverageProvinces: JSON.stringify(data.coverageProvinces),
        address: data.address,
        province: data.province,
        district: data.district,
        website: data.website,
        status: 'APPROVED',
        isActive: true,
        verifiedBy: adminId,
        verifiedAt: new Date(),
      },
    });

    res.status(201).json({
      message: 'NGO created and approved successfully',
      ngo: {
        id: ngo.id,
        name: ngo.name,
        email: ngo.email,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Invalid input', details: error.errors });
      return;
    }
    console.error('Create NGO error:', error);
    res.status(500).json({ error: 'Failed to create NGO' });
  }
});

// ============================================
// SUSPEND/ACTIVATE NGO
// ============================================

router.put('/ngos/:id/status', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const ngo = await prisma.nGO.update({
      where: { id },
      data: { isActive },
    });

    res.json({
      message: `NGO ${isActive ? 'activated' : 'suspended'} successfully`,
      ngo: {
        id: ngo.id,
        name: ngo.name,
        isActive: ngo.isActive,
      },
    });
  } catch (error) {
    console.error('Update NGO status error:', error);
    res.status(500).json({ error: 'Failed to update NGO status' });
  }
});

// ============================================
// GET ADMIN NOTIFICATIONS
// ============================================

router.get('/notifications', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { unreadOnly } = req.query;

    const where: any = {};
    if (unreadOnly === 'true') {
      where.isRead = false;
    }

    const notifications = await prisma.adminNotification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    res.json(notifications);
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

// ============================================
// MARK NOTIFICATION AS READ
// ============================================

router.put('/notifications/:id/read', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const notification = await prisma.adminNotification.update({
      where: { id },
      data: { 
        isRead: true,
        readAt: new Date(),
      },
    });

    res.json(notification);
  } catch (error) {
    console.error('Mark notification as read error:', error);
    res.status(500).json({ error: 'Failed to update notification' });
  }
});

// ============================================
// GET DASHBOARD STATS
// ============================================

router.get('/dashboard/stats', verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const [
      totalNGOs,
      pendingNGOs,
      approvedNGOs,
      rejectedNGOs,
      unreadNotifications,
      totalReports,
    ] = await Promise.all([
      prisma.nGO.count(),
      prisma.nGO.count({ where: { status: 'PENDING' } }),
      prisma.nGO.count({ where: { status: 'APPROVED' } }),
      prisma.nGO.count({ where: { status: 'REJECTED' } }),
      prisma.adminNotification.count({ where: { isRead: false } }),
      prisma.report.count(),
    ]);

    res.json({
      ngos: {
        total: totalNGOs,
        pending: pendingNGOs,
        approved: approvedNGOs,
        rejected: rejectedNGOs,
      },
      notifications: {
        unread: unreadNotifications,
      },
      reports: {
        total: totalReports,
      },
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

export default router;
