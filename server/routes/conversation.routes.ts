import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { prisma } from '../lib/prisma';
import { z } from 'zod';
import { ConversationMode, Language, MessageRole } from '@prisma/client';

export const conversationRoutes = Router();

// Schema validation
const createConversationSchema = z.object({
  userId: z.string(),
  mode: z.enum(['TEXT', 'VOICE']),
  language: z.enum(['EN', 'RW'])
});

const addMessageSchema = z.object({
  role: z.enum(['USER', 'AI']),
  content: z.string().min(1),
  emotion: z.string().optional(),
  language: z.enum(['EN', 'RW']).optional()
});

const endConversationSchema = z.object({
  summary: z.string().optional()
});

// Create new conversation
conversationRoutes.post('/', asyncHandler(async (req, res) => {
  const data = createConversationSchema.parse(req.body);

  const conversation = await prisma.conversation.create({
    data: {
      userId: data.userId,
      mode: data.mode as ConversationMode,
      language: data.language as Language
    }
  });

  res.status(201).json(conversation);
}));

// Get conversation by ID
conversationRoutes.get('/:id', asyncHandler(async (req, res) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id: req.params.id },
    include: {
      messages: {
        orderBy: { timestamp: 'asc' }
      },
      user: true
    }
  });

  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found' });
  }

  res.json(conversation);
}));

// Get user's conversations
conversationRoutes.get('/user/:userId', asyncHandler(async (req, res) => {
  const { limit = '10', offset = '0' } = req.query;

  const conversations = await prisma.conversation.findMany({
    where: { userId: req.params.userId },
    include: {
      messages: {
        orderBy: { timestamp: 'asc' },
        take: 1
      }
    },
    orderBy: { startedAt: 'desc' },
    take: parseInt(limit as string),
    skip: parseInt(offset as string)
  });

  res.json(conversations);
}));

// Add message to conversation
conversationRoutes.post('/:id/messages', asyncHandler(async (req, res) => {
  const data = addMessageSchema.parse(req.body);

  const message = await prisma.message.create({
    data: {
      conversationId: req.params.id,
      role: data.role as MessageRole,
      content: data.content,
      emotion: data.emotion,
      language: (data.language as Language) || 'EN'
    }
  });

  // Update message count
  await prisma.conversation.update({
    where: { id: req.params.id },
    data: {
      messageCount: { increment: 1 }
    }
  });

  res.status(201).json(message);
}));

// End conversation
conversationRoutes.patch('/:id/end', asyncHandler(async (req, res) => {
  const data = endConversationSchema.parse(req.body);

  const conversation = await prisma.conversation.update({
    where: { id: req.params.id },
    data: {
      endedAt: new Date(),
      summary: data.summary
    }
  });

  res.json(conversation);
}));

// Get conversation messages
conversationRoutes.get('/:id/messages', asyncHandler(async (req, res) => {
  const messages = await prisma.message.findMany({
    where: { conversationId: req.params.id },
    orderBy: { timestamp: 'asc' }
  });

  res.json(messages);
}));

// Delete conversation
conversationRoutes.delete('/:id', asyncHandler(async (req, res) => {
  await prisma.conversation.delete({
    where: { id: req.params.id }
  });

  res.json({ message: 'Conversation deleted successfully' });
}));
