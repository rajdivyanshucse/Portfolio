import { Component } from 'react';
import { Container } from './Container';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Portfolio render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center bg-surface text-ink">
          <Container>
            <div className="mx-auto max-w-lg border border-line bg-surface-elevated p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                Application Error
              </p>
              <h1 className="mt-3 font-display text-2xl font-bold text-ink">
                Something went wrong.
              </h1>
              <p className="mt-2 text-sm text-ink-secondary">
                Please reload the page to restore the portfolio view.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 inline-flex items-center border border-ink bg-ink px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-transparent hover:text-ink"
              >
                Reload Page
              </button>
            </div>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
