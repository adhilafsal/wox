import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './Button';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Production safety net preventing unrecoverable blank screens on unexpected runtime errors.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('WOX UI ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#16161D] text-[#F6F3F1] flex items-center justify-center px-6">
          <div className="max-w-lg text-center border border-[#2B2B36] bg-[#1E1E27] p-10">
            <p className="font-descriptor text-[0.68rem] text-[#E8B93A] mb-3">
              Unexpected Error
            </p>
            <h1 className="font-display text-3xl text-white">
              SOMETHING WENT WRONG.
            </h1>
            <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#F6F3F1]/72">
              Please refresh the page or return to the homepage to continue browsing WOX
              Lubricants.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Button
                variant="primary"
                size="sm"
                showArrow={false}
                onClick={() => window.location.reload()}
              >
                Reload Page
              </Button>
              <Button
                variant="ghostLight"
                size="sm"
                showArrow={false}
                onClick={() => {
                  this.setState({ hasError: false });
                  window.location.href = '/';
                }}
              >
                Go Home
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
