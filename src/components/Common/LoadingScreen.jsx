import React from 'react';

const LoadingScreen = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#ff5722] rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium animate-pulse">Đang tải...</p>
        </div>
    );
};

export default LoadingScreen;
