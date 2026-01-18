import React from 'react';
import { ChevronLeft } from 'lucide-react';

const RegistrationLayout = ({
    step,
    totalSteps = 4,
    title = "Tạo Tài Khoản",
    onBack,
    children,
    backgroundImage = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop" // Placeholder dark moody image
}) => {
    return (
        <div className="relative min-h-screen w-full bg-background text-white overflow-hidden flex flex-col font-sans">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundImage}
                    alt="Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/95" />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between p-6 pt-12">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                    <ChevronLeft size={24} className="text-white" />
                </button>

                <div className="flex-1 flex flex-col items-end">
                    <h2 className="text-lg font-bold tracking-wide">{title}</h2>
                    <span className="text-xs text-gray-400 font-medium tracking-wider">Bước {step}/{totalSteps}</span>
                </div>
            </div>

            {/* Hero Title (Collateral style) */}
            <div className="relative z-10 px-6 mt-4 mb-8">
                <h1 className="text-4xl font-black tracking-[0.2em] text-white/90 uppercase opacity-90">
                    POPCORN
                </h1>
                <p className="text-[0.6rem] tracking-[0.3em] text-gray-400 mt-1 uppercase">
                    A NETFLIX ORIGINAL SERIES
                </p>
            </div>

            {/* Content Area */}
            <div className="relative z-10 flex-1 px-6 pb-8 flex flex-col">
                {children}
            </div>
        </div>
    );
};

export default RegistrationLayout;
