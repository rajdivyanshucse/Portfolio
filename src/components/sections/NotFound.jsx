import { ArrowLeft } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export function NotFound({ onGoHome }) {
  return (
    <section className="flex min-h-[72vh] items-center border-b border-line architectural-grid py-24">
      <Container>
        <div className="mx-auto max-w-xl border border-line bg-surface p-8 sm:p-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            HTTP 404 // NOT FOUND
          </span>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Page Not Found.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            The requested route does not exist on this portfolio. Return to the main
            page to explore projects, experience, and contact details.
          </p>
          <div className="mt-8">
            <Button
              as="a"
              href="/"
              onClick={(e) => {
                if (onGoHome) {
                  e.preventDefault();
                  onGoHome();
                }
              }}
              variant="primary"
              size="lg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
