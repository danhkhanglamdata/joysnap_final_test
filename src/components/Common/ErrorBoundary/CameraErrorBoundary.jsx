import React from 'react';
import { Camera, Settings, RefreshCw } from 'lucide-react';

/**
 * CameraErrorFallback - Specific error UI for camera/QR scanner
 * 
 * Hiển thị khi có lỗi với camera (permission denied, not available, etc.)
 * Cung cấp hướng dẫn cụ thể để user fix lỗi camera.
 * 
 * Props:
 * @param {Error} error - Camera error object
 * @param {Function} resetError - Function để thử lại
 */
const CameraErrorFallback = ({ error, resetError }) => {
    /**
     * Detect error type và show appropriate message
     */
    const getErrorMessage = () => {
        const errorMsg = error?.message?.toLowerCase() || '';

        if (errorMsg.includes('permission') || errorMsg.includes('denied')) {
            return {
                title: 'Không có quyền truy cập camera',
                message: 'Vui lòng cho phép quyền truy cập camera trong cài đặt trình duyệt',
                showSettings: true
            };
        }

        if (errorMsg.includes('not found') || errorMsg.includes('unavailable')) {
            return {
                title: 'Không tìm thấy camera',
                message: 'Thiết bị của bạn không có camera hoặc camera đang được sử dụng bởi ứng dụng khác',
                showSettings: false
            };
        }

        // Generic camera error
        return {
            title: 'Không thể truy cập camera',
            message: 'Đã có lỗi khi khởi động camera. Vui lòng thử lại.',
            showSettings: false
        };
    };

    const errorInfo = getErrorMessage();

    /**
     * Open browser settings (best effort)
     * Note: Cannot directly open settings, only guide user
     */
    const handleOpenSettings = () => {
        alert(
            'Để bật quyền camera:\n\n' +
            '1. Nhấn vào biểu tượng khóa/thông tin bên trái thanh địa chỉ\n' +
            '2. Tìm "Camera" trong danh sách quyền\n' +
            '3. Chọn "Cho phép"\n' +
            '4. Tải lại trang'
        );
    };

    return (
        <div className="w-full h-full flex items-center justify-center p-6 bg-black/80 rounded-3xl">
            <div className="text-center max-w-sm">
                {/* Camera Icon */}
                <Camera className="w-16 h-16 text-white mx-auto mb-4 opacity-50" />

                {/* Error Title */}
                <h3 className="text-white font-bold text-lg mb-2">
                    {errorInfo.title}
                </h3>

                {/* Error Message */}
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                    {errorInfo.message}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                    {/* Settings Button (if applicable) */}
                    {errorInfo.showSettings && (
                        <button
                            onClick={handleOpenSettings}
                            className="flex items-center justify-center gap-2 bg-white text-gray-900 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
                        >
                            <Settings className="w-4 h-4" />
                            Hướng dẫn bật quyền
                        </button>
                    )}

                    {/* Retry Button */}
                    <button
                        onClick={resetError}
                        className="flex items-center justify-center gap-2 bg-[#ff5722] text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#f4511e] transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Thử lại
                    </button>
                </div>

                {/* Development Error Details */}
                {process.env.NODE_ENV === 'development' && error && (
                    <div className="mt-4 p-3 bg-red-900/50 rounded-lg">
                        <p className="text-xs font-mono text-red-200 break-words text-left">
                            {error.toString()}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CameraErrorFallback;
