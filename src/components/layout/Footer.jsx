import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SocialIcon } from '../ui/SocialIcons';

export function Footer() {
  const { personal, navigation, socials } = PORTFOLIO_CONFIG;

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-surface py-14 sm:py-16">
      <Container>
        <div className="grid gap-10 border-b border-line pb-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-display text-base font-bold tracking-[0.14em] text-ink">
              {personal.name.toUpperCase()}
            </p>
            <p className="mt-1 font-mono text-xs tracking-[0.12em] text-ink-muted">
              {personal.title}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Building modern, scalable web applications and practical digital solutions
              from {personal.location}.
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="mt-4 inline-block font-mono text-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              {personal.email}
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#resume"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col justify-between md:col-span-3 md:items-end">
            <div className="w-full md:text-right">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Profiles
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5 md:justify-end">
                {socials.map((social) => {
                  const isExternal = social.id !== 'email';
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-surface-elevated text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                    >
                      <SocialIcon id={social.id} className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-8 inline-flex items-center gap-2 self-start rounded-sm border border-line bg-surface-elevated px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-ink hover:text-ink md:self-end"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© 2026 {personal.name}. All rights reserved.</p>
          <p>Monochrome Architectural System</p>
        </div>
      </Container>
    </footer>
  );
}
