'use client';

import { Component, ReactNode } from 'react';
import analytics from '@/lib/analytics';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Error Boundary component that catches React errors and tracks them to analytics
 * Provides a user-friendly fallback UI when errors occur
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Track to analytics
    analytics.error({
      errorMessage: error.message,
      errorStack: error.stack,
      errorType: 'react_error_boundary',
      componentName: this.extractComponentName(errorInfo.componentStack || undefined),
    });

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  private extractComponentName(componentStack?: string): string | undefined {
    if (!componentStack) return undefined;
    const match = componentStack.match(/at (\w+)/);
    return match ? match[1] : undefined;
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-screen flex items-center justify-center p-4" dir="rtl">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">😕</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              حدث خطأ غير متوقع
            </h1>
            <p className="text-gray-600 mb-6">
              نأسف للإزعاج. يرجى تحديث الصفحة أو العودة للرئيسية.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="bg-[#7DD6A5] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#5FC994] transition-colors"
              >
                تحديث الصفحة
              </button>
              <a
                href="/"
                className="inline-block border-2 border-[#286CAF] text-[#286CAF] px-6 py-3 rounded-xl font-bold hover:bg-[#286CAF] hover:text-white transition-colors"
              >
                الرئيسية
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
