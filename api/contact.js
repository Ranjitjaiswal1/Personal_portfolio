import { sendContactEmail, validateContactPayload } from '../server/mailer.js';

/**
 * Vercel Serverless Function handler for POST /api/contact.
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Method not allowed.' });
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
    return res.status(status).json({
      ok: false,
      code: err.code || 'MAIL_SEND_FAILED',
      error: err.message || 'Failed to send email.',
    });
  }
}
