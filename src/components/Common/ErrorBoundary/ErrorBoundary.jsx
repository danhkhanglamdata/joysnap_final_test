import React from 'react';
import ErrorFallback from './ErrorFallback';

/**
 * ErrorBoundary - Catch React component errors
 * 
 * Prevents entire app from crashing when a component throws an error.
 * Shows a fallback UI instead and logs error for debugging.
 * 
 * Usage:
 * <ErrorBoundary>
 *   <YourComponent />
 * </ErrorBoundary>
 * 
 * Features:
 * - Catches errors in child components
 * - Shows user-friendly error UI
 * - Allows user to retry or go home
 * - Logs errors for debugging
 * - Can integrate with error tracking services (Sentry, etc.)
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    /**
     * Update state when error is caught
     * This is called during render phase
     */
    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    /**
     * Log error details
     * This is called during commit phase
     */
    componentDidCatch(error, errorInfo) {
        // Log to console for development
        console.error('Error caught by ErrorBoundary:', error, errorInfo);

        // Save error details to state
        this.setState({
            error,
            errorInfo
        });

        // TODO: Send to error tracking service
        // Example with Sentry:
        // Sentry.captureException(error, { extra: errorInfo });

        // Example with custom API:
        // fetch('/api/errors/log', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({
        //     error: error.toString(),
        //     errorInfo: errorInfo.componentStack,
        //     timestamp: new Date().toISOString(),
        //     userAgent: navigator.userAgent
        //   })
        // });
    }

    /**
     * Reset error state to retry
     */
    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    render() {
        if (this.state.hasError) {
            // Show error fallback UI
            return (
                <ErrorFallback
                    error={this.state.error}
                    errorInfo={this.state.errorInfo}
                    resetError={this.handleReset}
                />
            );
        }

        // No error, render children normally
        return this.props.children;
    }
}

export default ErrorBoundary;
