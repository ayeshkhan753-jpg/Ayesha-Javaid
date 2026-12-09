import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const CONTACT_RECIPIENT =
  process.env.CONTACT_TO_EMAIL?.trim() || 'ayeshajavaid301@gmail.com';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory rate limiter for contact endpoint
const rateLimitWindowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 10;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (ts) => now - ts < rateLimitWindowMs
  );
  if (timestamps.length >= maxRequestsPerWindow) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many inquiries submitted recently. Please wait a few minutes or email directly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({
        ok: false,
        message: 'Invalid request payload.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 180);
    const company = sanitizeText(body.company, 140);
    const projectType = sanitizeText(body.projectType, 120) || 'General Inquiry';
    const budget = sanitizeText(body.budget, 120) || 'Not specified';
    const description = sanitizeText(body.description, 3000);

    if (!fullName || fullName.length < 2) {
      res.status(400).json({
        ok: false,
        message: 'Please provide your full name.',
      });
      return;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      res.status(400).json({
        ok: false,
        message: 'Please provide a valid email address.',
      });
      return;
    }

    if (!description || description.length < 10) {
      res.status(400).json({
        ok: false,
        message: 'Please include a short project description (at least 10 characters).',
      });
      return;
    }

    const summaryText = [
      `Portfolio Inquiry for Ayesha Javaid`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      company ? `Company / Business: ${company}` : null,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      ``,
      `Project Description:`,
      description,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const subject = `Portfolio Inquiry: ${projectType} — ${fullName}`;
    const mailtoUrl = `mailto:${encodeURIComponent(CONTACT_RECIPIENT)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summaryText)}`;

    const resendApiKey = process.env.RESEND_API_KEY?.trim();

    if (!resendApiKey) {
      // Honest placeholder mode: do NOT pretend email was sent without credentials
      res.status(200).json({
        ok: true,
        delivered: false,
        configured: false,
        message:
          'Server email credentials (RESEND_API_KEY) are not configured yet. Your inquiry was validated—send it via your email app or copy the inquiry text below.',
        mailtoUrl,
        summaryText,
      });
      return;
    }

    try {
      const htmlBody = `
        <div style="font-family: Arial, sans-serif; color: #0B0B0D; line-height: 1.6;">
          <h2 style="margin-bottom: 12px;">New Portfolio Project Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${company ? `<p><strong>Company / Business:</strong> ${escapeHtml(company)}</p>` : ''}
          <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
          <p><strong>Estimated Budget:</strong> ${escapeHtml(budget)}</p>
          <hr style="border: 0; border-top: 1px solid #E6E6E8; margin: 16px 0;" />
          <p><strong>Project Description:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(description)}</p>
        </div>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [CONTACT_RECIPIENT],
          reply_to: email,
          subject,
          text: summaryText,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        res.status(502).json({
          ok: false,
          message:
            'The email provider rejected the delivery request. Please try emailing ayeshajavaid301@gmail.com directly.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        delivered: true,
        configured: true,
        message: `Thank you, ${fullName}. Your project inquiry has been delivered to Ayesha Javaid.`,
      });
    } catch {
      res.status(502).json({
        ok: false,
        message:
          'Unable to reach the email delivery service right now. Please reach out directly at ayeshajavaid301@gmail.com.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
