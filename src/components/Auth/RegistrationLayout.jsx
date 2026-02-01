import React from 'react';
import { ChevronLeft } from 'lucide-react';

const RegistrationLayout = ({
    step,
    totalSteps = 4,
    title = "Tạo Tài Khoản",
    onBack,
    children
}) => {
    return (
        <div className="relative min-h-screen w-full bg-white text-gray-900 overflow-hidden flex flex-col font-sans">

            {/* Header */}
            <div className="relative z-10 flex items-center justify-center p-5 sm:p-6" style={{ paddingTop: 'max(2.5rem, calc(env(safe-area-inset-top) + 1.25rem))' }}>
                <button
                    onClick={onBack}
                    className="absolute left-5 sm:left-6 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>

                <div className="flex flex-col items-center">
                    <h2 className="text-lg sm:text-xl font-bold tracking-wide text-gray-900">{title}</h2>
                    <span className="text-[11px] sm:text-xs text-gray-400 font-medium tracking-wider">Bước {step}/{totalSteps}</span>
                </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 flex-1 px-5 sm:px-6 pb-6 flex flex-col mt-4">
                {children}
            </div>
        </div>
    );
};

export default RegistrationLayout;
