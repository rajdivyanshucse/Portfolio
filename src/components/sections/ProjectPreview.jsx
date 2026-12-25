import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function NeoVogueSchematic() {
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-3 gap-2.5">
        {['01 · Customer', '02 · Designer', '03 · Delivery'].map((role) => (
          <div
            key={role}
            className="border border-line bg-surface p-3 text-center font-mono text-[10px] uppercase tracking-wider text-ink-secondary"
          >
            {role}
          </div>
        ))}
      </div>
      <div className="relative border border-line bg-surface p-5">
        <div className="grid grid-cols-12 items-center gap-3">
          <div className="col-span-5 space-y-2">
            <div className="h-2 w-16 bg-ink" />
            <div className="h-2 w-full bg-line-strong" />
            <div className="h-2 w-4/5 bg-line" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="h-10 border border-line bg-surface-elevated" />
              <div className="h-10 border border-line bg-surface-elevated" />
            </div>
          </div>
          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <span className="h-px w-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rotate-45 border border-ink bg-surface" />
            <span className="h-px w-full bg-line-strong" />
          </div>
          <div className="col-span-5 space-y-2 border border-line bg-surface-elevated p-3">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-10 bg-ink-muted" />
              <span className="h-2 w-2 border border-ink" />
            </div>
            <div className="h-14 border border-dashed border-line-strong" />
            <div className="flex justify-between gap-2">
              <span className="h-2 w-1/2 bg-line-strong" />
              <span className="h-2 w-1/3 bg-ink" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillSetuSchematic() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-4 border border-line bg-surface p-3.5">
          <div className="mb-2.5 h-1.5 w-12 bg-ink" />
          <div className="space-y-2">
            <div className="h-1.5 w-full bg-line-strong" />
            <div className="h-1.5 w-3/4 bg-line" />
            <div className="h-1.5 w-5/6 bg-line-strong" />
          </div>
        </div>
        <div className="col-span-8 border border-line bg-surface p-3.5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Vector Taxonomy Alignment
            </span>
            <span className="h-2 w-2 bg-ink" />
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className={`h-3.5 border border-line ${
                  i % 5 === 0
                    ? 'bg-ink'
                    : i % 3 === 0
                      ? 'bg-line-strong'
                      : 'bg-surface-elevated'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {['Skill Graph', 'Gap Matrix', 'Roadmap'].map((layer, idx) => (
          <div
            key={layer}
            className="flex items-center justify-between border border-line bg-surface px-3 py-2.5"
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
              {layer}
            </span>
            <span className="font-mono text-[10px] text-ink-muted">L{idx + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfraSyncSchematic() {
  return (
    <div className="space-y-3">
      <div className="border border-line bg-surface p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-ink-muted">
          <span>SCHEDULE ↔ EXECUTION LINK</span>
          <span>GPS · PHOTO · TS</span>
        </div>
        <div className="space-y-2.5">
          {[
            { label: 'M-01', planned: 'w-full', actual: 'w-11/12' },
            { label: 'M-02', planned: 'w-4/5', actual: 'w-3/5' },
            { label: 'M-03', planned: 'w-3/5', actual: 'w-2/5' },
          ].map((row) => (
            <div key={row.label} className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-2 font-mono text-[10px] text-ink-secondary">
                {row.label}
              </span>
              <div className="col-span-10 space-y-1">
                <div className={`h-1.5 ${row.planned} bg-line-strong`} />
                <div className={`h-1.5 ${row.actual} bg-ink`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="border border-line bg-surface p-3">
          <div className="h-1.5 w-14 bg-ink-muted" />
          <div className="mt-2 h-8 border border-dashed border-line-strong" />
        </div>
        <div className="border border-line bg-surface p-3">
          <div className="h-1.5 w-16 bg-ink" />
          <div className="mt-2 flex items-end gap-1.5">
            <span className="h-4 w-full bg-line" />
            <span className="h-7 w-full bg-line-strong" />
            <span className="h-5 w-full bg-ink" />
            <span className="h-8 w-full bg-line-strong" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SchematicRenderer({ projectId }) {
  switch (projectId) {
    case 'neovogue':
      return <NeoVogueSchematic />;
    case 'skillsetu':
      return <SkillSetuSchematic />;
    case 'infrasync-ai':
    default:
      return <InfraSyncSchematic />;
  }
}

export function ProjectPreview({ project }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const { previewMeta, screenshots = [] } = project;
  const hasScreenshots = screenshots.length > 0;
  const currentShot = screenshots[activeIndex] || screenshots[0];

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border border-line bg-surface-elevated p-4 transition-colors duration-200 hover:border-line-strong sm:p-6"
    >
      {/* Top Frame Metadata Bar */}
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          {previewMeta.label}
        </span>
        <span className="font-mono text-[10px] text-ink-secondary">
          {project.number} // {previewMeta.code}
        </span>
      </div>

      {/* Preview Body: Real Monochrome Screenshot(s) OR CSS Architectural Schematic */}
      {hasScreenshots && currentShot ? (
        <div className="space-y-3">
          <div className="overflow-hidden border border-line bg-surface">
            <img
              src={currentShot.src}
              alt={currentShot.alt || `${project.name} interface preview`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-architectural group-hover:scale-[1.02]"
            />
          </div>

          {screenshots.length > 1 && (
            <div
              className="grid grid-cols-2 gap-2"
              role="tablist"
              aria-label={`${project.name} screenshots`}
            >
              {screenshots.map((shot, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                      isSelected
                        ? 'border-ink bg-surface text-ink'
                        : 'border-line bg-transparent text-ink-muted hover:border-line-strong hover:text-ink-secondary'
                    }`}
                  >
                    <span className="truncate">{shot.label}</span>
                    <span>0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="architectural-grid border border-line bg-surface-muted/40 p-4 sm:p-5">
          <SchematicRenderer projectId={project.id} />
        </div>
      )}

      {/* Bottom Architecture Summary */}
      <div className="mt-4 grid gap-2 border-t border-line pt-3 sm:grid-cols-2">
        {previewMeta.metrics.map((item) => (
          <div key={item.key} className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {item.key}
            </span>
            <span className="mt-0.5 block truncate font-mono text-xs text-ink-secondary">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
