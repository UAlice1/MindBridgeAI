import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ProfessionalRole } from '@prisma/client';

export const professionalRoutes = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Schema validation
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  role: z.enum(['COUNSELOR', 'SOCIAL_WORKER', 'PSYCHOLOGIST', 'ADMIN', 'NGO_STAFF']),
  organization: z.string().min(2),
  phone: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

// Register professional
professionalRoutes.post('/register', asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);

  // Check if email exists
  const existing = await prisma.professional.findUnique({
    where: { email: data.email }
  });

  if (existing) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // Create professional
  const professional = await prisma.professional.create({
    data: {
      email: data.email,
      passwordHash: hashedPassword,
      name: data.name,
      role: data.role as ProfessionalRole,
      organization: data.organization,
      phone: data.phone
    }
  });

  // Generate token
  const token = jwt.sign(
    { id: professional.id, email: professional.email, role: professional.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Remove password from response
  const { passwordHash, ...professionalData } = professional;

  res.status(201).json({
    professional: professionalData,
    token
  });
}));

// Login
professionalRoutes.post('/login', asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);

  // Find professional
  const professional = await prisma.professional.findUnique({
    where: { email: data.email }
  });

  if (!professional) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Check if active
  if (!professional.isActive) {
    return res.status(403).json({ error: 'Account is deactivated' });
  }

  // Verify password
  const validPassword = await bcrypt.compare(data.password, professional.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Update last login
  await prisma.professional.update({
    where: { id: professional.id },
    data: { lastLogin: new Date() }
  });

  // Generate token
  const token = jwt.sign(
    { id: professional.id, email: professional.email, role: professional.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Remove password from response
  const { passwordHash, ...professionalData } = professional;

  res.json({
    professional: professionalData,
    token
  });
}));

// Get professional by ID
professionalRoutes.get('/:id', asyncHandler(async (req, res) => {
  const professional = await prisma.professional.findUnique({
    where: { id: req.params.id }
  });

  if (!professional) {
    return res.status(404).json({ error: 'Professional not found' });
  }

  const { passwordHash, ...professionalData } = professional;
  res.json(professionalData);
}));

// Get all professionals
professionalRoutes.get('/', asyncHandler(async (req, res) => {
  const { role, isActive } = req.query;

  const where: any = {};
  if (role) where.role = role;
  if (isActive !== undefined) where.isActive = isActive === 'true';

  const professionals = await prisma.professional.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  });

  const sanitized = professionals.map(({ passwordHash, ...rest }) => rest);
  res.json(sanitized);
}));

// Update professional
professionalRoutes.patch('/:id', asyncHandler(async (req, res) => {
  const { name, phone, organization, isActive } = req.body;

  const updateData: any = {};
  if (name) updateData.name = name;
  if (phone !== undefined) updateData.phone = phone;
  if (organization) updateData.organization = organization;
  if (isActive !== undefined) updateData.isActive = isActive;

  const professional = await prisma.professional.update({
    where: { id: req.params.id },
    data: updateData
  });

  const { passwordHash, ...professionalData } = professional;
  res.json(professionalData);
}));

// Change password
professionalRoutes.post('/:id/change-password', asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = z.object({
    currentPassword: z.string(),
    newPassword: z.string().min(8)
  }).parse(req.body);

  const professional = await prisma.professional.findUnique({
    where: { id: req.params.id }
  });

  if (!professional) {
    return res.status(404).json({ error: 'Professional not found' });
  }

  // Verify current password
  const validPassword = await bcrypt.compare(currentPassword, professional.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ error: 'Current password is incorrect' });
  }

  // Hash new password
  const newHashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.professional.update({
    where: { id: req.params.id },
    data: { passwordHash: newHashedPassword }
  });

  res.json({ message: 'Password changed successfully' });
}));

// Delete professional
professionalRoutes.delete('/:id', asyncHandler(async (req, res) => {
  await prisma.professional.delete({
    where: { id: req.params.id }
  });

  res.json({ message: 'Professional deleted successfully' });
}));
