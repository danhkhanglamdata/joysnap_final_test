import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';

const OfflinePage = ({ onRetry }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <WifiOff className="w-10 h-10 text-gray-500" />
            </div>

            <h1 className="text-xl font-bold text-gray-900 mb-2">
                Không có kết nối mạng
            </h1>

            <p className="text-gray-600 mb-8 max-w-xs mx-auto">
                Vui lòng kiểm tra lại đường truyền internet của bạn để tiếp tục sử dụng joySnap.
            </p>

            <button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 bg-[#ff5722] text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-[#f4511e] transition-all active:scale-95"
            >
                <RefreshCw className="w-5 h-5" />
                Thử lại
            </button>
        </div>
    );
};

export default OfflinePage;
