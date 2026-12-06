import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-5 text-center">
          <img
            src="/images/nexxa-logo-dark.svg"
            alt="Nexxa"
            className="mb-8 h-auto w-36.5"
          />

          <h1 className="text-2xl font-bold text-ink">Something went wrong</h1>

          <p className="mt-3 max-w-100 text-sm leading-relaxed text-muted">
            An unexpected error occurred. Please reload the page and try again.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-11 cursor-pointer rounded bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-ink"
          >
            Reload page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
