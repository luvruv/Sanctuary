import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center p-gutter-xl">
          <div className="max-w-md w-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-xl shadow-md flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              A quiet hiccup in our universe
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Something unexpected happened while loading your memories. You can reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="self-start px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
