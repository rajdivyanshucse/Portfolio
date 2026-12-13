import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';
import { Reveal } from '../ui/Reveal';

export function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const { skillCategories } = PORTFOLIO_CONFIG;

  const stackCategories = skillCategories.filter((cat) => cat.id !== 'core-cs');
  const coreCategory = skillCategories.find((cat) => cat.id === 'core-cs');

  return (
    <section id="skills" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="03"
            label="Technical Skills"
            title="Technologies I Work With."
            subtitle="Practical tools, languages, and core computer science foundations applied across full-stack engineering projects."
          />
        </Reveal>

        {/* Four Primary Technical Categories */}
        <div className="grid gap-5 md:grid-cols-2">
          {stackCategories.map((category, idx) => {
            const isActive = hoveredCategory === category.id;
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`h-full border p-6 transition-colors duration-200 sm:p-7 ${
                    isActive
                      ? 'border-ink bg-surface-elevated'
                      : 'border-line bg-surface-elevated/60 hover:border-line-strong'
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between border-b border-line pb-3.5">
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink">
                      {category.title}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((skill) => (
                      <TechBadge key={skill}>{skill}</TechBadge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Core Computer Science Foundation Strip */}
        {coreCategory && (
          <Reveal delay={0.2}>
            <div className="mt-5 border border-line bg-surface-elevated p-6 sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    Foundations
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink">
                    {coreCategory.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {coreCategory.items.map((topic) => (
                    <TechBadge key={topic}>{topic}</TechBadge>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
