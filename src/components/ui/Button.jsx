import { forwardRef } from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-ink text-surface border border-ink hover:bg-transparent hover:text-ink',
  secondary:
    'bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-surface-elevated',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:text-ink hover:bg-surface-elevated',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm',
};

export const Button = forwardRef(function Button(
  {
    as = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
  },
  ref
) {
  const Component = as;
  const base =
    'inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-tight transition-all duration-200 ease-architectural focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

  return (
    <Component
      ref={ref}
      className={`${base} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
        SIZE_CLASSES[size] || SIZE_CLASSES.md
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});
