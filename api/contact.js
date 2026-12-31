import nodemailer from 'nodemailer';

const field = (value) => (typeof value === 'string' ? value.trim() : '');
const json = (res, status, payload) => res.status(status).json(payload);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { success: false, message: 'Method not allowed.' });
  }

  const origin = req.headers.origin;
  const requestHost = req.headers.host;
  if (origin && requestHost) {
    try {
      if (new URL(origin).host.toLowerCase() !== requestHost.toLowerCase()) {
        return json(res, 403, { success: false, message: 'Request origin was not accepted.' });
      }
    } catch {
      return json(res, 403, { success: false, message: 'Request origin was not accepted.' });
    }
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (field(body._honey)) {
    return json(res, 200, { success: true });
  }

  const name = field(body.name);
  const email = field(body.email);
  const subject = field(body.subject).replace(/[\r\n]+/g, ' ').slice(0, 160);
  const message = field(body.message);

  if (
    !name || name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    !subject || subject.length > 160 ||
    message.length < 10 || message.length > 5000
  ) {
    return json(res, 400, { success: false, message: 'Please check the form fields and try again.' });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, EMAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !EMAIL_TO) {
    console.error('Contact mail is not configured: missing server environment variables.');
    return json(res, 503, { success: false, message: 'Email is temporarily unavailable. Please try again later.' });
  }

  const port = Number(SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('Contact mail is not configured: invalid SMTP port.');
    return json(res, 503, { success: false, message: 'Email is temporarily unavailable. Please try again later.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: SMTP_SECURE === 'true' || port === 465,
      requireTLS: port === 587,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: { name: 'Portfolio Contact Form', address: SMTP_USER },
      to: EMAIL_TO,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });

    return json(res, 200, { success: true });
  } catch (error) {
    console.error('Contact mail send failed:', error?.code || error?.name || 'unknown error');
    return json(res, 502, { success: false, message: 'Email could not be sent right now. Please try again later.' });
  }
}
