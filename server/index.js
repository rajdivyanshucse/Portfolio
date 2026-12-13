import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import {
  handleContactSubmission,
  isEmailConfigured,
} from './contactService.js';

const app = express();
const port = Number(process.env.PORT || 5000);
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(helmet());
app.use(
  cors({
    origin: clientOrigin,
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    ok: false,
    code: 'RATE_LIMITED',
    message: 'Too many requests. Please wait a few minutes before trying again.',
  },
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    emailConfigured: isEmailConfigured(),
  });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const result = await handleContactSubmission(req.body);
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error('Contact API error:', error?.message || error);
    return res.status(500).json({
      ok: false,
      code: 'SERVER_ERROR',
      message:
        'Unable to send message right now. Please reach out directly via rajdivyanshu.cse@gmail.com.',
    });
  }
});

app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`);
});
