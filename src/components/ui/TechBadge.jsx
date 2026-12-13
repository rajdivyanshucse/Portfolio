export function TechBadge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors duration-200 hover:border-ink hover:text-ink ${className}`}
    >
      {children}
    </span>
  );
}
