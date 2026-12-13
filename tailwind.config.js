/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mono: {
          black: '#000000',
          white: '#FFFFFF',
          dark: '#171717',
          charcoal: '#242424',
          medium: '#808080',
          light: '#D4D4D4',
          offwhite: '#F5F5F5',
        },
        surface: 'var(--bg-primary)',
        'surface-elevated': 'var(--bg-card)',
        'surface-muted': 'var(--bg-muted)',
        ink: 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
        'ink-muted': 'var(--text-muted)',
        line: 'var(--border-color)',
        'line-strong': 'var(--border-strong)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
