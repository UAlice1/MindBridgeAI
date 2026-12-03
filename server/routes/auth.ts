import express from 'express';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const router = express.Router();
const prisma = new PrismaClient();

// Generate anonymous user hash (YV-XXXXX format)
function generateAnonymousHash(): string {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `YV-${randomNum}`;
}

// Create or retrieve anonymous user
router.post('/anonymous', async (req, res) => {
  try {
    const { existingHash } = req.body;

    // If user provides existing hash, try to find them
    if (existingHash) {
      const user = await prisma.user.findUnique({
        where: { anonymousHash: existingHash }
      });

      if (user) {
        // Update last active
        await prisma.user.update({
          where: { id: user.id },
          data: { lastActive: new Date() }
        });

        return res.json({
          success: true,
          user: {
            id: user.id,
            anonymousHash: user.anonymousHash,
            createdAt: user.createdAt
          }
        });
      }
    }

    // Create new anonymous user
    let anonymousHash = generateAnonymousHash();
    
    // Ensure uniqueness
    let existingUser = await prisma.user.findUnique({
      where: { anonymousHash }
    });

    while (existingUser) {
      anonymousHash = generateAnonymousHash();
      existingUser = await prisma.user.findUnique({
        where: { anonymousHash }
      });
    }

    const newUser = await prisma.user.create({
      data: {
        anonymousHash,
      }
    });

    res.json({
      success: true,
      user: {
        id: newUser.id,
        anonymousHash: newUser.anonymousHash,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    console.error('Anonymous auth error:', error);
    res.status(500).json({ error: 'Failed to authenticate user' });
  }
});

// Verify anonymous hash
router.post('/verify', async (req, res) => {
  try {
    const { anonymousHash } = req.body;

    if (!anonymousHash) {
      return res.status(400).json({ error: 'Anonymous hash is required' });
    }

    const user = await prisma.user.findUnique({
      where: { anonymousHash }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        anonymousHash: user.anonymousHash,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({ error: 'Failed to verify user' });
  }
});

export default router;
