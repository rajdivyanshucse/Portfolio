import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { SocialIcon } from '../ui/SocialIcons';
import { HeroVisual } from './HeroVisual';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Hero() {
  const { personal, socials } = PORTFOLIO_CONFIG;

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.25rem)] items-center border-b border-line architectural-grid"
    >
      {/* Soft radial fade over the grid so typography remains crystal-clear */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,var(--bg-primary)_32%,transparent_90%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={itemVariants} className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-ink" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-secondary">
                {personal.heroLabel}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            >
              {personal.heroGreeting}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 font-display text-2xl font-medium tracking-tight text-ink-secondary sm:text-3xl"
            >
              {personal.heroRole}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]"
            >
              {personal.intro}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button as="a" href="#projects" variant="primary" size="lg">
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                as="a"
                href={personal.resume.publicPath}
                download={personal.resume.downloadFilename}
                variant="secondary"
                size="lg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </Button>

              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <span>Get in Touch</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6"
            >
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Profiles
              </span>
              {socials.map((social) => {
                const isExternal = social.id !== 'email';
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${social.label}: ${social.handle}`}
                    title={social.label}
                    className="inline-flex h-10 items-center gap-2 rounded-sm border border-line bg-surface px-3 text-xs font-medium text-ink-secondary transition-all duration-200 hover:border-ink hover:text-ink"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                    <span className="hidden sm:inline">{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: Subtle Monochromatic Architecture Visual */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 flex items-center justify-between border-t border-line/60 pt-5 lg:mt-16"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            01 / 07 — INTRODUCTION
          </span>
        </motion.div>
      </Container>
    </section>
  );
}
