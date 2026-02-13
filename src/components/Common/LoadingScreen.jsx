import React, { useEffect } from 'react';

const LoadingScreen = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 1500); // 3 seconds

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-50 bg-white flex items-center justify-center overflow-hidden">
            {/* Background Frame - Mobile Optimized */}
            <img
                src="/tet-splash-mobile.png"
                className="absolute inset-0 w-full h-full object-cover z-0"
                alt="Tet Frame"
            />

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center justify-center -mt-10">
                {/* Logo - Reduced size to show more background */}
                <div className="w-48 h-48">
                    <img
                        src="/entry-logo.png"
                        className="w-full h-full object-contain"
                        alt="Joysnap Logo"
                    />
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
