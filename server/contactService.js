import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function stripHeaderBreaks(value) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export function validateContactPayload(payload = {}) {
  const honeypot = sanitizeText(payload.website);
  if (honeypot.length > 0) {
    return { isSpam: true, errors: {}, data: null };
  }

  const name = stripHeaderBreaks(sanitizeText(payload.name));
  const email = stripHeaderBreaks(sanitizeText(payload.email));
  const subject = stripHeaderBreaks(sanitizeText(payload.subject));
  const message = sanitizeText(payload.message);

  const errors = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 2 || subject.length > 150) {
    errors.subject = 'Subject must be between 2 and 150 characters.';
  }

  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  return {
    isSpam: false,
    errors,
    data: Object.keys(errors).length === 0 ? { name, email, subject, message } : null,
  };
}

export async function handleContactSubmission(payload) {
  const { isSpam, errors, data } = validateContactPayload(payload);

  // Silently accept honeypot traps without sending email
  if (isSpam) {
    return {
      status: 200,
      body: { ok: true, message: 'Message received.' },
    };
  }

  if (!data) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please correct the highlighted fields.',
        errors,
      },
    };
  }

  if (!isEmailConfigured()) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Contact email service is not configured on the server yet. Please reach out directly via rajdivyanshu.cse@gmail.com.',
      },
    };
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const receiver =
    process.env.CONTACT_RECEIVER_EMAIL || 'rajdivyanshu.cse@gmail.com';

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: receiver,
    replyTo: `"${data.name}" <${data.email}>`,
    subject: `[Portfolio] ${data.subject}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      '',
      'Message:',
      data.message,
    ].join('\n'),
  });

  return {
    status: 200,
    body: {
      ok: true,
      message: 'Your message has been sent. Thank you for reaching out.',
    },
  };
}
