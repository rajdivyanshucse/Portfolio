# Divyanshu Raj — Developer Portfolio

Monochromatic, responsive personal portfolio website for **Divyanshu Raj** (Full-Stack Developer & Computer Science Undergraduate at I.K. Gujral Punjab Technical University).

## Stack

- **Frontend:** React 19 (JSX), Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend / Contact API:** Node.js, Express.js, Nodemailer (with shared handler for Vercel Serverless `/api/contact`)

## Architecture

- `src/config/portfolioData.js` — Centralized configuration for personal details, social profiles, education, skills, projects, experience, achievements, certifications, and notes.
- `src/context/ThemeContext.jsx` + `index.html` — FOUC-free Dark/Light theme system defaulting to Dark Mode, respecting first-visit system preference, and persisting to `localStorage`.
- `src/components/sections/` — Modular sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Achievements`, `Notes`, `Resume`, `Contact`, `NotFound`).
- `public/resume.pdf` — Original resume PDF served directly and downloadable as `Divyanshu_Raj_Resume.pdf`.
- `server/contactService.js` — Shared validation, honeypot spam check, header sanitization, and Nodemailer SMTP dispatch.
- `server/index.js` — Local/standalone Express server (`GET /api/health`, `POST /api/contact`).
- `api/contact.js` — Vercel Serverless Function endpoint (`POST /api/contact`).

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start frontend dev server (http://localhost:5173)
npm run dev

# 3. Optional: Configure & run the local Express contact API (http://localhost:5000)
cp .env.example .env
npm run dev:api
```

## Contact Form Environment Variables

Configure these private environment variables in `.env` (local) or Vercel Project Settings (production). Never prefix secrets with `VITE_`.

- `PORT` — Express server port (default `5000`)
- `CLIENT_ORIGIN` — Allowed CORS origin for local Express server (default `http://localhost:5173`)
- `SMTP_HOST` — SMTP hostname (e.g., `smtp.gmail.com`)
- `SMTP_PORT` — SMTP port (`465` for SSL or `587` for STARTTLS)
- `SMTP_SECURE` — `true` for port `465`, `false` otherwise
- `SMTP_USER` — SMTP account username
- `SMTP_PASS` — SMTP password or app-specific password
- `CONTACT_RECEIVER_EMAIL` — Destination inbox (defaults to `rajdivyanshu.cse@gmail.com`)

When SMTP variables are omitted, `/api/contact` responds with `503 EMAIL_NOT_CONFIGURED` instead of faking delivery, and the UI surfaces a direct email fallback.

## Production Build & Vercel Deployment

```bash
npm run build
npm run preview
```

Deploy directly to Vercel using `vercel.json` (output directory `dist`, serverless function at `/api/contact`).
