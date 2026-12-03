import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';

export const userRoutes = Router();

// Schema validation
const createUserSchema = z.object({
  anonymousHash: z.string().min(1)
});

// Create anonymous user
userRoutes.post('/', asyncHandler(async (req, res) => {
  const { anonymousHash } = createUserSchema.parse(req.body);

  const user = await prisma.user.create({
    data: { anonymousHash }
  });

  res.status(201).json(user);
}));

// Get user by anonymous hash
userRoutes.get('/:hash', asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { anonymousHash: req.params.hash },
    include: {
      conversations: {
        orderBy: { startedAt: 'desc' },
        take: 10
      },
      reports: {
        orderBy: { submittedAt: 'desc' },
        take: 5
      }
    }
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(user);
}));

// Get or create user
userRoutes.post('/get-or-create', asyncHandler(async (req, res) => {
  const { anonymousHash } = createUserSchema.parse(req.body);

  let user = await prisma.user.findUnique({
    where: { anonymousHash }
  });

  if (!user) {
    user = await prisma.user.create({
      data: { anonymousHash }
    });
  }

  res.json(user);
}));

// Update last active
userRoutes.patch('/:id/active', asyncHandler(async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { lastActive: new Date() }
  });

  res.json(user);
}));
