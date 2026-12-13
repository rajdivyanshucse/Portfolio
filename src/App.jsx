import { useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_CONFIG } from './config/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Notes } from './components/sections/Notes';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';
import { NotFound } from './components/sections/NotFound';

function isHomePath(pathname) {
  return pathname === '/' || pathname === '/index.html' || pathname === '';
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showHome = isHomePath(pathname);

  const sectionIds = useMemo(
    () => PORTFOLIO_CONFIG.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(showHome ? sectionIds : []);

  const handleGoHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-ink theme-transition">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:border focus:border-ink focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        {showHome ? (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Notes />
            <Resume />
            <Contact />
          </>
        ) : (
          <NotFound onGoHome={handleGoHome} />
        )}
      </main>
      <Footer />
    </div>
  );
}
