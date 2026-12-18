import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Escapes HTML special characters to prevent markup injection in email bodies.
 */
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Validates and normalizes incoming contact form payloads.
 */
export function validateContactPayload(body = {}) {
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  if (website) {
    return { ok: false, status: 400, code: 'SPAM_DETECTED', error: 'Spam check failed.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!email || !EMAIL_RE.test(email) || email.length > 160) {
    return { ok: false, status: 400, code: 'INVALID_EMAIL', error: 'Please provide a valid email address.' };
  }

  if (!message || message.length < 2 || message.length > 4000) {
    return { ok: false, status: 400, code: 'INVALID_MESSAGE', error: 'Message must be between 2 and 4000 characters.' };
  }

  if (name.length > 120) {
    return { ok: false, status: 400, code: 'INVALID_NAME', error: 'Name must be 120 characters or fewer.' };
  }

  return {
    ok: true,
    data: {
      name: name || 'Portfolio Visitor',
      email,
      message,
    },
  };
}

/**
 * Returns whether SMTP credentials are configured in environment variables.
 */
export function isSmtpConfigured() {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  return Boolean(user && pass && !pass.includes('your_16_char'));
}

/**
 * Sends a contact inquiry email to the configured portfolio owner inbox via Nodemailer.
 */
export async function sendContactEmail({ name, email, message }) {
  if (!isSmtpConfigured()) {
    const err = new Error('SMTP_USER / SMTP_PASS is not configured on the backend.');
    err.code = 'SMTP_NOT_CONFIGURED';
    err.status = 503;
    throw err;
  }

  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
  const smtpUser = process.env.SMTP_USER.trim();
  const smtpPass = process.env.SMTP_PASS.trim();
  const receiver = (process.env.CONTACT_RECEIVER_EMAIL || smtpUser).trim();

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');
  const sentAt = new Date().toISOString();

  const info = await transporter.sendMail({
    from: `"Portfolio Contact · ${name.replaceAll('"', '')}" <${smtpUser}>`,
    to: receiver,
    replyTo: email,
    subject: `[Portfolio Inquiry] New message from ${name} (${email})`,
    text: [
      'New message received from Ranjit Kumar Jaiswal Portfolio',
      '--------------------------------------------------------',
      `From: ${name} <${email}>`,
      `Sent At (UTC): ${sentAt}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0f1c; color: #e2e8f0; border: 1px solid #1e293b; border-radius: 10px; overflow: hidden;">
        <div style="padding: 18px 22px; background: #0f172a; border-bottom: 1px solid #1e293b;">
          <div style="font-size: 12px; color: #38bdf8; font-family: monospace; letter-spacing: 0.08em;">PORTFOLIO // CONTACT PACKET</div>
          <h2 style="margin: 6px 0 0; font-size: 18px; color: #f8fafc;">New Inquiry from ${safeName}</h2>
        </div>
        <div style="padding: 20px 22px; line-height: 1.6; font-size: 14px;">
          <p style="margin: 0 0 12px;">
            <strong style="color: #94a3b8;">Sender:</strong> ${safeName}<br />
            <strong style="color: #94a3b8;">Reply-To Email:</strong> <a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a><br />
            <strong style="color: #94a3b8;">Timestamp (UTC):</strong> ${sentAt}
          </p>
          <div style="margin-top: 14px; padding: 14px 16px; background: #060913; border: 1px solid #1e293b; border-radius: 6px; color: #f1f5f9;">
            ${safeMessage}
          </div>
        </div>
      </div>
    `,
  });

  return {
    messageId: info.messageId,
    receiver,
  };
}
