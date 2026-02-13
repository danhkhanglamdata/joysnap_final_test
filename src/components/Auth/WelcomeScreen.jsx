import React, { useEffect } from 'react';

const WelcomeScreen = ({ onStart, onLogin, onGuest }) => {
    // Scroll to top khi component mount
    useEffect(() => {
        window.scrollTo(0, 0);
        // Ensure keyboard is dismissed on Welcome screen
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    }, []);
    return (
        <div className="relative min-h-screen bg-white text-gray-900 flex flex-col overflow-hidden">
            {/* Hero Illustration Area - Display Full Image */}
            <div className="relative w-full flex items-center justify-center pt-4">
                <img
                    src="/welcome-hero-landscape.png"
                    className="w-full object-contain"
                    alt="Chào mừng Tết 2026"
                />
            </div>

            {/* Content Area - Pushed Down */}
            <div className="flex-1 flex flex-col justify-start px-6 pb-32 pt-8 z-10">
                <div className="mb-6 text-center">
                    {/* Removed 'Joysnap app' subtitle */}
                    <h1 className="text-4xl font-extrabold leading-tight text-gray-900">
                        Quét QR<br />
                        <span className="text-[#ff5722]">Tết</span> sẻ chia
                    </h1>
                </div>

                <div className="space-y-4 w-full max-w-sm mx-auto">
                    <button
                        onClick={onStart}
                        className="w-full py-4 bg-[#ff5722] hover:bg-[#f4511e] active:scale-[0.98] transition-all rounded-full text-white font-extrabold text-base shadow-lg shadow-orange-500/20"
                    >
                        Tạo một tài khoản
                    </button>

                    <div className="flex flex-col items-center gap-3">
                        <button
                            onClick={onLogin}
                            className="text-gray-600 hover:text-gray-900 transition-colors font-bold text-base py-1"
                        >
                            Đăng nhập
                        </button>

                        <button
                            onClick={onGuest}
                            className="text-gray-400 hover:text-gray-600 transition-colors text-sm font-medium"
                        >
                            Bỏ qua (Tiếp tục với tư cách khách)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;
