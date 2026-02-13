import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import LoginRequestModal from './LoginRequestModal';
import { useAuth } from '../../../hooks/useAuth'; // Import for Dev Switch

const DesktopGuestLayout = () => {
    const navigate = useNavigate();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const { login } = useAuth(); // For Dev Switch

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 relative">
            {/* Guest Navbar */}
            <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    {/* Logo - Triggers Login Popup */}
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setShowLoginModal(true)}>
                        <div className="w-8 h-8 rounded-lg bg-[#ff5722] flex items-center justify-center">
                            <span className="text-white font-bold text-xl">J</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight">Joysnap</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        {/* DEV SWITCH */}
                        <button
                            onClick={async () => {
                                await login('test@example.com', 'password');
                                navigate('/');
                            }}
                            className="bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-50 hover:opacity-100 mr-2"
                        >
                            🔄 Dev: User
                        </button>

                        <button
                            onClick={() => navigate('/login')}
                            className="text-sm font-semibold text-gray-600 hover:text-[#ff5722] transition-colors"
                        >
                            Đăng nhập
                        </button>
                        <button
                            onClick={() => navigate('/register/1')}
                            className="px-4 py-2 rounded-full bg-[#ff5722] text-white text-sm font-bold hover:bg-[#f4511e] transition-all shadow-md active:scale-95"
                        >
                            Đăng ký ngay
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 w-full">
                <Outlet />
            </main>

            {/* Simple Footer */}
            <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm text-gray-400">
                        &copy; 2026 Joysnap. Nền tảng chia sẻ khoảnh khắc sự kiện.
                    </p>
                </div>
            </footer>

            {/* Global Login Modal for Guest Actions */}
            <LoginRequestModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
            />
        </div>
    );
};

export default DesktopGuestLayout;
