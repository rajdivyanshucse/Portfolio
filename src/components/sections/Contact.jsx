import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { SocialIcon } from '../ui/SocialIcons';
import { Reveal } from '../ui/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot anti-spam field
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 2) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const { personal, socials } = PORTFOLIO_CONFIG;
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const clientErrors = validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      let result = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setStatus({
          type: 'error',
          message:
            result.message ||
            `Unable to send message right now. You can email ${personal.email} directly.`,
        });
        return;
      }

      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setStatus({
        type: 'success',
        message:
          result.message || 'Your message has been sent. Thank you for reaching out.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Contact server is unreachable. Please email ${personal.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-2 w-full rounded-sm border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-ink focus:outline-none';

  return (
    <section id="contact" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="09"
            label="Contact"
            title="Let's Build Something Together."
            subtitle="Open to software engineering internships, full-stack development opportunities, and technical collaborations."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Channels Column */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="border border-line bg-surface-elevated p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Direct Channels
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">
                Connect with Divyanshu
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Based in {personal.location}. Reach out directly via email or explore my
                engineering profiles below.
              </p>

              <div className="mt-6 divide-y divide-line border-t border-line">
                {socials.map((social) => {
                  const isExternal = social.id !== 'email';
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-surface text-ink transition-colors group-hover:border-ink">
                          <SocialIcon id={social.id} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                            {social.label}
                          </span>
                          <span className="block truncate text-sm font-medium text-ink">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-line bg-surface-elevated p-6 sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`${inputBaseClass} ${
                      fieldErrors.name ? 'border-ink' : 'border-line'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-ink">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`${inputBaseClass} ${
                      fieldErrors.email ? 'border-ink' : 'border-line'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-ink">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship inquiry, collaboration, or project discussion"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className={`${inputBaseClass} ${
                    fieldErrors.subject ? 'border-ink' : 'border-line'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 font-mono text-[11px] text-ink">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share context about the opportunity or project..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`${inputBaseClass} resize-y ${
                    fieldErrors.message ? 'border-ink' : 'border-line'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-ink">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-2.5 border border-ink bg-surface p-3.5 text-xs leading-relaxed text-ink sm:text-sm"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                      aria-hidden="true"
                    />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </Button>

                <span className="font-mono text-[11px] text-ink-muted">
                  Validated via /api/contact
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
