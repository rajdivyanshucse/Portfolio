import { ArrowUpRight, Lock } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { GitHubIcon } from '../ui/SocialIcons';
import { ProjectPreview } from './ProjectPreview';

export function Projects() {
  const { projects } = PORTFOLIO_CONFIG;

  return (
    <section id="projects" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="04"
            label="Selected Work"
            title="Selected Work."
            subtitle="Projects built to solve meaningful problems."
          />
        </Reveal>

        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="grid items-start gap-8 border-t border-line pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectPreview project={project} />
                </div>

                {/* Editorial Specification Column */}
                <Reveal
                  delay={0.08}
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    <span className="text-ink">PROJECT {project.number}</span>
                    <span className="h-px w-5 bg-line-strong" aria-hidden="true" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                    {project.overview}
                  </p>

                  {/* Structured Technical Breakdown */}
                  <dl className="mt-6 space-y-4 border-y border-line py-5 text-sm leading-relaxed">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        Problem
                      </dt>
                      <dd className="mt-1 text-ink-secondary">{project.problem}</dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        Solution
                      </dt>
                      <dd className="mt-1 text-ink-secondary">{project.solution}</dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        Technical Implementation
                      </dt>
                      <dd className="mt-1 text-ink-secondary">
                        {project.technicalImplementation}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        My Contribution
                      </dt>
                      <dd className="mt-1 text-ink-secondary">
                        {project.contribution}
                      </dd>
                    </div>
                  </dl>

                  {/* Tech Stack */}
                  <div className="mt-5">
                    <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      Technology Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <TechBadge key={tech}>{tech}</TechBadge>
                      ))}
                    </div>
                  </div>

                  {/* Honest Action Controls */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.liveUrl ? (
                      <Button
                        as="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="md"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    ) : (
                      <span
                        title="Placeholder: Configure liveUrl in src/config/portfolioData.js when deployed"
                        className="inline-flex items-center gap-2 rounded-sm border border-dashed border-line-strong bg-surface-elevated px-4 py-2.5 font-mono text-xs text-ink-muted"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.livePlaceholderText || 'Live Demo Not Yet Hosted'}</span>
                      </span>
                    )}

                    {project.githubUrl ? (
                      <Button
                        as="a"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="md"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </Button>
                    ) : (
                      <span
                        title="Placeholder: Configure githubUrl in src/config/portfolioData.js when public"
                        className="inline-flex items-center gap-2 rounded-sm border border-dashed border-line-strong bg-surface-elevated px-4 py-2.5 font-mono text-xs text-ink-muted"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{project.githubPlaceholderText || 'Repository Link Pending'}</span>
                      </span>
                    )}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
