import { Check } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export function Experience() {
  const { experience, education } = PORTFOLIO_CONFIG;

  return (
    <section id="experience" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="05"
            label="Background"
            title="Experience."
            subtitle="Practical software engineering experience alongside foundational computer science education."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Internship Experience */}
          <div className="lg:col-span-7">
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Industry Experience
            </div>

            {experience.map((item) => (
              <Reveal key={item.company}>
                <article className="border border-line bg-surface-elevated p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        {item.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-ink-secondary">
                        {item.company}
                      </p>
                    </div>
                    {item.internId && (
                      <span className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
                        ID: {item.internId}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.description}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 border border-line bg-surface p-3 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-5">
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Education
            </div>

            {education.map((edu) => (
              <Reveal key={edu.degree} delay={0.08}>
                <article className="h-full border border-line bg-surface-elevated p-6 sm:p-8">
                  <div className="relative pl-6 before:absolute before:bottom-1 before:left-[5px] before:top-1.5 before:w-px before:bg-line-strong">
                    <div className="relative">
                      <span
                        className="absolute -left-6 top-1.5 h-2.5 w-2.5 border border-ink bg-ink"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        {edu.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-ink-secondary">
                        {edu.institution}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
