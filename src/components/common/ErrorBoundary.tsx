import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error): void {
    // Intentionally avoid logging sensitive user inputs or exposing stack traces
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#121A21] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-8 shadow-subtle text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#A53D3D]/10 text-[#A53D3D] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#52616B] dark:text-[#94A3B8] leading-relaxed">
              An unexpected display error occurred in your browser. Your locally saved tools and preferences remain safe.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 rounded-[10px] bg-[#347568] hover:bg-[#295C52] text-white text-sm font-semibold inline-flex items-center justify-center space-x-2 min-h-[44px] press-scale motion-standard"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="px-5 py-2.5 rounded-[10px] bg-white dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] text-sm font-semibold inline-flex items-center justify-center space-x-2 min-h-[44px] press-scale motion-standard"
              >
                <Home className="w-4 h-4" />
                <span>Go Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
