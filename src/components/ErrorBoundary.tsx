import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface State {
  hasError: boolean;
  error: Error | null;
}

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Log to console in dev — in production you'd send to a service like Sentry
    console.error("[KKA ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-screen bg-luxury-black flex items-center justify-center p-8">
          <div className="max-w-md w-full glass rounded-[2.5rem] p-12 text-center space-y-8 border border-red-500/10">
            <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
              <AlertTriangle className="text-red-400 w-8 h-8" />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-display text-white">Neural Disruption Detected</h2>
              <p className="text-white/40 text-sm leading-relaxed">
                An unexpected error occurred in the KKA Intelligence Engine.
              </p>
              {this.state.error && (
                <p className="text-red-400/60 text-[10px] font-mono bg-black/40 p-3 rounded-xl text-left break-all">
                  {this.state.error.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={this.handleReset}
                className="w-full py-4 bg-gold-500 text-black rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all flex items-center justify-center gap-3"
              >
                <RefreshCw size={14} />
                Reinitialize System
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-4 glass border border-white/10 text-white/50 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:border-white/20 hover:text-white transition-all"
              >
                Hard Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
