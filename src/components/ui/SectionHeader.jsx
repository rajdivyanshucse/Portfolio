export function SectionHeader({ index, label, title, subtitle, className = '' }) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        {index && <span>{index}</span>}
        {index && label && <span className="h-px w-6 bg-line-strong" aria-hidden="true" />}
        {label && <span>{label}</span>}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
