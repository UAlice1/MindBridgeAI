/**
 * AI proxy routes.
 *
 * The Groq and HuggingFace API keys live ONLY on the server (GROQ_API_KEY,
 * HUGGINGFACE_API_KEY). The browser sends the conversation here; the server
 * adds the system prompt and calls the provider. Model, prompt and generation
 * parameters are fixed server-side so the keys can't be used as an open proxy.
 */
import { Router, Request, Response, NextFunction } from 'express';
import OpenAI from 'openai';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler';
import { getGroqSystemPrompt, getHuggingFaceSystemPrompt } from '../lib/prompts';

export const aiRoutes = Router();

// llama-3.3-70b-versatile was retired by Groq; override with GROQ_MODEL if needed.
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const HF_MODEL = 'mistralai/Mistral-7B-Instruct-v0.2';
const HF_URL = `https://api-inference.huggingface.co/models/${HF_MODEL}`;

// Accept the old VITE_ names too so existing local .env files keep working.
const groqKey = () => process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '';
const hfKey = () => {
  const k = process.env.HUGGINGFACE_API_KEY || process.env.VITE_HUGGINGFACE_API_KEY || '';
  return k === 'your_huggingface_api_key_here' ? '' : k;
};

let groqClient: OpenAI | null = null;
function getGroq(): OpenAI | null {
  const key = groqKey();
  if (!key) return null;
  if (!groqClient) {
    groqClient = new OpenAI({ apiKey: key, baseURL: 'https://api.groq.com/openai/v1' });
  }
  return groqClient;
}

// ── Simple in-memory rate limit (per IP) ──────────────────────────────────
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 20;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    }
    return next();
  }
  entry.count++;
  if (entry.count > MAX_REQUESTS) {
    const retryAfter = Math.ceil((entry.reset - now) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({ error: 'RATE_LIMITED', retryAfter });
  }
  next();
}

// ── Validation ────────────────────────────────────────────────────────────
const chatSchema = z.object({
  lang: z.enum(['en', 'rw']).default('en'),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(40),
});
type ChatMessage = { role: 'user' | 'assistant'; content: string };
const parseChat = (body: unknown) => {
  const { lang, messages } = chatSchema.parse(body);
  return { lang: lang as 'en' | 'rw', messages: messages as ChatMessage[] };
};

// ── Status ────────────────────────────────────────────────────────────────
aiRoutes.get('/status', (_req, res) => {
  res.json({ groq: !!groqKey(), huggingface: !!hfKey() });
});

// ── Groq chat ─────────────────────────────────────────────────────────────
aiRoutes.post('/chat', rateLimit, asyncHandler(async (req, res) => {
  const { lang, messages } = parseChat(req.body);
  const groq = getGroq();
  if (!groq) return res.status(503).json({ error: 'AI_NOT_CONFIGURED' });

  try {
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [{ role: 'system', content: getGroqSystemPrompt(lang) }, ...messages],
      max_tokens: 2048,  // Increased from 1024 for more detailed responses
      // gpt-oss is a reasoning model: keep reasoning short so replies stay fast
      ...(GROQ_MODEL.startsWith('openai/gpt-oss') ? { reasoning_effort: 'low' as const } : {}),
      temperature: 0.85,  // Slightly more creative (was 0.82)
      top_p: 0.95,
    });
    res.json({ reply: completion.choices[0]?.message?.content ?? '' });
  } catch (err: any) {
    const status = err?.status;
    console.error('Groq API error:', status, err?.message);
    if (status === 401 || status === 403) return res.status(502).json({ error: 'API_KEY_INVALID' });
    if (status === 429) {
      const retryAfter = parseInt(err?.headers?.['retry-after'] ?? '', 10) || 60;
      return res.status(429).json({ error: 'RATE_LIMITED', retryAfter });
    }
    res.status(502).json({ error: 'UPSTREAM_ERROR' });
  }
}));

// ── HuggingFace chat ──────────────────────────────────────────────────────
function formatMistralPrompt(messages: ChatMessage[], lang: 'en' | 'rw') {
  const langInstruction = lang === 'rw'
    ? 'IMPORTANT: You MUST respond in Kinyarwanda language. All your responses should be in Kinyarwanda, not English.'
    : 'IMPORTANT: You MUST respond in English language.';
  let prompt = `<s>[INST] ${getHuggingFaceSystemPrompt(lang)}\n\n${langInstruction} [/INST]\nUnderstood. I'm Amina, and I'm here to support you.</s>\n\n`;
  for (const m of messages) {
    prompt += m.role === 'user' ? `[INST] ${m.content} [/INST]\n` : `${m.content}</s>\n\n`;
  }
  return prompt;
}

aiRoutes.post('/huggingface', rateLimit, asyncHandler(async (req, res) => {
  const { lang, messages } = parseChat(req.body);
  const key = hfKey();
  if (!key) return res.status(503).json({ error: 'AI_NOT_CONFIGURED' });

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(HF_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputs: formatMistralPrompt(messages, lang),
        parameters: {
          max_new_tokens: 600,  // Increased from 200 for detailed, empathetic responses
          temperature: 0.8,     // Slightly more creative (was 0.7)
          top_p: 0.9,
          repetition_penalty: 1.15,  // Slightly lower to allow more natural repetition (was 1.2)
          do_sample: true,
          return_full_text: false,
        },
      }),
    });
  } catch (err: any) {
    console.error('HuggingFace request failed:', err?.cause?.code || err?.message);
    return res.status(502).json({ error: 'UPSTREAM_ERROR' });
  }

  if (!upstream.ok) {
    const text = await upstream.text();
    console.error('HuggingFace API error:', upstream.status, text.slice(0, 300));
    if (/loading/i.test(text)) return res.status(503).json({ error: 'MODEL_LOADING' });
    return res.status(502).json({ error: 'UPSTREAM_ERROR' });
  }

  const data: any = await upstream.json();
  const generated: string =
    (Array.isArray(data) ? data[0]?.generated_text : data?.generated_text) ?? '';
  const reply = generated
    .replace(/\[INST\].*?\[\/INST\]/g, '')
    .replace(/<s>|<\/s>/g, '')
    .trim();
  res.json({ reply });
}));
