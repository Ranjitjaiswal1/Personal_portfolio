import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { isSmtpConfigured, sendContactEmail, validateContactPayload } from './mailer.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

const rateBuckets = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'portfolio-contact-api',
    smtpConfigured: isSmtpConfigured(),
    receiver: process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER || 'ranjitjaiswal321@gmail.com',
  });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent. Please wait a few minutes before trying again.',
    });
  }

  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    return res.status(validation.status).json({
      ok: false,
      code: validation.code,
      error: validation.error,
    });
  }

  try {
    const result = await sendContactEmail(validation.data);
    return res.status(200).json({
      ok: true,
      messageId: result.messageId,
      message: `Email delivered to ${result.receiver}`,
    });
  } catch (err) {
    const status = err.status || 500;
    const code = err.code || 'MAIL_SEND_FAILED';
    console.error('[contact-api]', code, err.message);
    return res.status(status).json({
      ok: false,
      code,
      error: err.message || 'Failed to send email.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`[portfolio-backend] listening on http://localhost:${PORT} (smtp=${isSmtpConfigured() ? 'ready' : 'unconfigured'})`);
});
