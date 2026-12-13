import { ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

export function Notes() {
  const { notes } = PORTFOLIO_CONFIG;
  const hasPublishedArticles = Array.isArray(notes.articles) && notes.articles.length > 0;

  return (
    <section id="notes" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            index="07"
            label="Technical Writing"
            title={notes.heading}
            subtitle={notes.subtitle}
          />
        </Reveal>

        {hasPublishedArticles ? (
          <div className="divide-y divide-line border border-line bg-surface-elevated">
            {notes.articles.map((article) => (
              <a
                key={article.slug}
                href={article.url}
                className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-surface sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    {article.category} · {article.publishedAt}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">{article.summary}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
            ))}
          </div>
        ) : (
          <Reveal delay={0.06}>
            <div className="border border-line bg-surface-elevated">
              {/* Honest Empty-State Banner */}
              <div className="flex flex-col justify-between gap-4 border-b border-line p-6 sm:flex-row sm:items-center sm:px-8">
                <div className="flex items-start gap-3.5">
                  <FileText
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                      Publishing Soon
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {notes.statusMessage}
                    </p>
                  </div>
                </div>
                <span className="self-start border border-line bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted sm:self-center">
                  Drafting Queue
                </span>
              </div>

              {/* Structured Upcoming Topics Index */}
              <div className="divide-y divide-line">
                {notes.plannedTopics.map((topic, idx) => (
                  <div
                    key={topic.title}
                    className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center sm:px-8"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-ink-muted">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                          {topic.title}
                        </h3>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {topic.category}
                        </span>
                      </div>
                    </div>
                    <span className="self-start font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted sm:self-center">
                      {topic.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
