import { GraduationCap, MapPin, Terminal, Trophy } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const FOCUS_ICONS = [Terminal, Trophy, GraduationCap, MapPin];

export function About() {
  const { about, education } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="02"
            label="About Me"
            title={about.heading}
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Narrative Column */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-lg font-medium text-ink sm:text-xl sm:leading-relaxed' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Engineering Focus Grid */}
            <div className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {about.highlights.map((item, idx) => {
                const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="border border-line bg-surface-elevated p-4 transition-colors duration-200 hover:border-ink"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-2 font-display text-sm font-semibold text-ink sm:text-[15px]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Education Timeline Column */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="border border-line bg-surface-elevated p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Education Timeline
                </span>
                <span className="font-mono text-xs text-ink-secondary">IKG PTU</span>
              </div>

              <div className="relative space-y-8 pl-6 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-line-strong">
                {education.map((edu) => (
                  <div key={edu.degree} className="relative">
                    <span
                      className="absolute -left-6 top-1.5 h-2.5 w-2.5 border border-ink bg-surface"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {edu.period}
                      </span>
                      <span className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-ink">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-secondary">
                      {edu.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
