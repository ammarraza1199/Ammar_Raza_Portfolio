import { Component, type ErrorInfo, type ReactNode } from "react";
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { AlertCircle } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6">
          <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
          <h2 className="text-2xl font-display font-bold text-white mb-4">Something went wrong</h2>
          <p className="text-white/60 mb-8 max-w-md font-sans">
            An error occurred while loading this view. Please try refreshing or go back to home.
          </p>
          <Button as={Link} to="/">Back to Home</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
