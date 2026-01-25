import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * ErrorFallback - UI hiển thị khi có lỗi
 * 
 * Fallback UI được hiển thị bởi ErrorBoundary khi component bị lỗi.
 * Cung cấp 2 options cho user:
 * 1. Thử lại (reset error boundary)
 * 2. Về trang chủ (navigate to home)
 * 
 * Props:
 * @param {Error} error - Error object
 * @param {Object} errorInfo - React error info với componentStack
 * @param {Function} resetError - Function để reset error boundary
 */
const ErrorFallback = ({ error, errorInfo, resetError }) => {
    const navigate = useNavigate();

    /**
     * Handle go home button
     * Reset error và navigate về home
     */
    const handleGoHome = () => {
        resetError();
        navigate('/home');
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center">
                {/* Error Icon */}
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertTriangle className="w-10 h-10 text-red-500" />
                </div>

                {/* Error Title */}
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Oops! Có lỗi xảy ra
                </h1>

                {/* Error Description */}
                <p className="text-gray-600 mb-8">
                    Đã có lỗi không mong muốn. Vui lòng thử lại hoặc quay về trang chủ.
                </p>

                {/* Error Details (only in development) */}
                {process.env.NODE_ENV === 'development' && error && (
                    <div className="mb-6 p-4 bg-red-50 rounded-xl text-left">
                        <p className="text-sm font-mono text-red-800 break-words mb-2">
                            <strong>Error:</strong> {error.toString()}
                        </p>
                        {errorInfo && errorInfo.componentStack && (
                            <details className="text-xs font-mono text-red-700">
                                <summary className="cursor-pointer font-semibold mb-1">
                                    Component Stack
                                </summary>
                                <pre className="whitespace-pre-wrap break-words">
                                    {errorInfo.componentStack}
                                </pre>
                            </details>
                        )}
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                    {/* Retry Button */}
                    <button
                        onClick={resetError}
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-900 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors"
                    >
                        <RefreshCw className="w-5 h-5" />
                        Thử lại
                    </button>

                    {/* Home Button */}
                    <button
                        onClick={handleGoHome}
                        className="flex-1 flex items-center justify-center gap-2 bg-[#ff5722] text-white py-3 rounded-full font-medium hover:bg-[#f4511e] transition-colors"
                    >
                        <Home className="w-5 h-5" />
                        Về trang chủ
                    </button>
                </div>

                {/* Help Text */}
                <p className="text-xs text-gray-500 mt-6">
                    Nếu lỗi vẫn tiếp tục, vui lòng liên hệ hỗ trợ
                </p>
            </div>
        </div>
    );
};

export default ErrorFallback;
