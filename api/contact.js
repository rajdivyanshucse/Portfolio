import { handleContactSubmission } from '../server/contactService.js';

const RECENT_REQUESTS = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (RECENT_REQUESTS.get(ip) || []).filter(
    (ts) => now - ts < WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS) {
    RECENT_REQUESTS.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  RECENT_REQUESTS.set(ip, timestamps);
  return false;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are supported.',
    });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  try {
    const result = await handleContactSubmission(req.body);
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error('Vercel contact handler error:', error?.message || error);
    return res.status(500).json({
      ok: false,
      code: 'SERVER_ERROR',
      message:
        'Unable to send message right now. Please reach out directly via rajdivyanshu.cse@gmail.com.',
    });
  }
}
