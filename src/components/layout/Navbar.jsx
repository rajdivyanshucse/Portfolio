import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../config/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { Container } from '../ui/Container';

export function Navbar({ activeSection }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { personal, navigation } = PORTFOLIO_CONFIG;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-[var(--nav-bg)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-[4.25rem]">
          {/* Left Identity */}
          <a
            href="/#home"
            className="group flex flex-col leading-none focus-visible:outline-none"
            aria-label="Divyanshu Raj — Home"
          >
            <span className="font-display text-sm font-bold tracking-[0.14em] text-ink transition-opacity group-hover:opacity-80 sm:text-[15px]">
              {personal.name.toUpperCase()}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.12em] text-ink-muted">
              {personal.title}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-ink"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-surface-elevated text-ink transition-colors duration-200 hover:border-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={personal.resume.publicPath}
              download={personal.resume.downloadFilename}
              className="hidden items-center gap-1.5 rounded-sm border border-ink bg-ink px-3.5 py-2 text-xs font-medium text-surface transition-all duration-200 hover:bg-transparent hover:text-ink sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-surface-elevated text-ink transition-colors duration-200 hover:border-ink lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-line bg-surface lg:hidden"
          >
            <Container className="py-5">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {navigation.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`/#${item.id}`}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between border-b border-line/60 py-3 text-sm font-medium transition-colors last:border-b-0 ${
                        isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-ink-muted">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
                <div className="pt-4">
                  <a
                    href={personal.resume.publicPath}
                    download={personal.resume.downloadFilename}
                    onClick={handleNavClick}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-transparent hover:text-ink"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
