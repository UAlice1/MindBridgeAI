import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { z } from 'zod';

const router = express.Router();

// ============================================
// VALIDATION SCHEMAS
// ============================================

const registerNGOSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10),
  password: z.string().min(8),
  registrationNumber: z.string(),
  description: z.string().min(20),
  serviceAreas: z.array(z.string()),
  coverageProvinces: z.array(z.string()),
  address: z.string(),
  province: z.string(),
  district: z.string(),
  website: z.string().optional(),
});

const loginNGOSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const updateNGOSchema = z.object({
  name: z.string().optional(),
  phone: z.string().optional(),
  description: z.string().optional(),
  serviceAreas: z.array(z.string()).optional(),
  coverageProvinces: z.array(z.string()).optional(),
  address: z.string().optional(),
  province: z.string().optional(),
  district: z.string().optional(),
  website: z.string().optional(),
});

// ============================================
// NGO REGISTRATION
// ============================================

router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const data = registerNGOSchema.parse(req.body);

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

    // Create NGO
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
        status: 'PENDING',
      },
    });

    // Create admin notification
    await prisma.adminNotification.create({
      data: {
        type: 'NGO_REGISTRATION',
        title: 'New NGO Registration',
        message: `${data.name} has registered and is awaiting verification`,
        relatedId: ngo.id,
      },
    });

    res.status(201).json({
      message: 'NGO registered successfully. Awaiting admin approval.',
      ngoId: ngo.id,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Invalid input', details: error.errors });
      return;
    }
    console.error('NGO registration error:', error);
    res.status(500).json({ error: 'Failed to register NGO' });
  }
});

// ============================================
// NGO LOGIN
// ============================================

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = loginNGOSchema.parse(req.body);

    // Find NGO
    const ngo = await prisma.nGO.findUnique({
      where: { email },
    });

    if (!ngo) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Check password
    const validPassword = await bcrypt.compare(password, ngo.passwordHash);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Check if approved
    if (ngo.status !== 'APPROVED') {
      res.status(403).json({ 
        error: 'NGO account is not approved yet',
        status: ngo.status 
      });
      return;
    }

    // Update last login
    await prisma.nGO.update({
      where: { id: ngo.id },
      data: { lastLogin: new Date() },
    });

    // Generate JWT
    const token = jwt.sign(
      { ngoId: ngo.id, email: ngo.email, type: 'ngo' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      ngo: {
        id: ngo.id,
        name: ngo.name,
        email: ngo.email,
        status: ngo.status,
      },
    });
  } catch (error) {
    console.error('NGO login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// ============================================
// GET NGO PROFILE
// ============================================

router.get('/profile/:id', async (req: Request, res: Response): Promise<void> => {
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
    console.error('Get NGO profile error:', error);
    res.status(500).json({ error: 'Failed to fetch NGO profile' });
  }
});

// ============================================
// UPDATE NGO PROFILE
// ============================================

router.put('/profile/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const data = updateNGOSchema.parse(req.body);

    const updateData: any = { ...data };
    
    if (data.serviceAreas) {
      updateData.serviceAreas = JSON.stringify(data.serviceAreas);
    }
    if (data.coverageProvinces) {
      updateData.coverageProvinces = JSON.stringify(data.coverageProvinces);
    }

    const ngo = await prisma.nGO.update({
      where: { id },
      data: updateData,
    });

    res.json({
      message: 'NGO profile updated successfully',
      ngo,
    });
  } catch (error) {
    console.error('Update NGO profile error:', error);
    res.status(500).json({ error: 'Failed to update NGO profile' });
  }
});

// ============================================
// UPLOAD NGO DOCUMENT
// ============================================

router.post('/documents/:ngoId', async (req: Request, res: Response): Promise<void> => {
  try {
    const { ngoId } = req.params;
    const { documentType, fileName, filePath, fileUrl, fileSize, mimeType } = req.body;

    const document = await prisma.nGODocument.create({
      data: {
        ngoId,
        documentType,
        fileName,
        filePath,
        fileUrl,
        fileSize,
        mimeType,
      },
    });

    // Create admin notification
    await prisma.adminNotification.create({
      data: {
        type: 'NGO_DOCUMENT_UPLOAD',
        title: 'NGO Document Uploaded',
        message: `New ${documentType} document uploaded for verification`,
        relatedId: ngoId,
      },
    });

    res.status(201).json({
      message: 'Document uploaded successfully',
      document,
    });
  } catch (error) {
    console.error('Upload document error:', error);
    res.status(500).json({ error: 'Failed to upload document' });
  }
});

// ============================================
// GET ALL APPROVED NGOs (PUBLIC)
// ============================================

router.get('/approved', async (req: Request, res: Response): Promise<void> => {
  try {
    const ngos = await prisma.nGO.findMany({
      where: { 
        status: 'APPROVED',
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        description: true,
        serviceAreas: true,
        coverageProvinces: true,
        province: true,
        district: true,
        phone: true,
        email: true,
        website: true,
      },
    });

    const formattedNGOs = ngos.map(ngo => ({
      ...ngo,
      serviceAreas: JSON.parse(ngo.serviceAreas),
      coverageProvinces: JSON.parse(ngo.coverageProvinces),
    }));

    res.json(formattedNGOs);
  } catch (error) {
    console.error('Get approved NGOs error:', error);
    res.status(500).json({ error: 'Failed to fetch NGOs' });
  }
});

export default router;
