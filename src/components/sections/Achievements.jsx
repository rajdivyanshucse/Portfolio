import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export function Achievements() {
  const { achievements, certifications } = PORTFOLIO_CONFIG;

  return (
    <section id="achievements" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="06"
            label="Recognition"
            title="Milestones."
            subtitle="Competitive engineering milestones, algorithmic problem solving, and verified technical training."
          />
        </Reveal>

        {/* Two Prominent Architectural Achievement Blocks */}
        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.08}>
              <article className="group flex h-full flex-col justify-between border border-line bg-surface-elevated p-7 transition-colors duration-200 hover:border-ink sm:p-9">
                <div>
                  <div className="flex items-baseline justify-between border-b border-line pb-5">
                    <span className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">
                      {item.number}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                      {item.title}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {item.subtitle}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="mt-8 border-t border-line pt-5">
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-opacity hover:opacity-75"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Verified Certifications (Compact Presentation) */}
        <Reveal delay={0.14}>
          <div className="mt-12 border border-line bg-surface-elevated p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink">
                Verified Certifications
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">
                APNA COLLEGE
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between border border-line bg-surface p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      <span>CERT 0{idx + 1}</span>
                      <span>{cert.issuer}</span>
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold text-ink sm:text-lg">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {cert.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
