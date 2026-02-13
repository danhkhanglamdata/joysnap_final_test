import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';

const DesktopGuestHome = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">👋</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">Chào mừng đến với Joysnap!</h1>
            <p className="text-gray-500 max-w-md mb-8 text-lg">
                Đăng nhập để khám phá hàng ngàn khoảnh khắc thú vị và kết nối với bạn bè ngay hôm nay.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                <button
                    onClick={() => navigate('/login')}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#ff5722] hover:bg-[#f4511e] text-white px-8 py-3 rounded-full font-bold text-base transition-all shadow-lg shadow-orange-500/30"
                >
                    <LogIn className="w-5 h-5" />
                    Đăng nhập
                </button>
                <button
                    onClick={() => navigate('/register/1')}
                    className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-3 rounded-full font-bold text-base transition-all"
                >
                    <UserPlus className="w-5 h-5" />
                    Đăng ký
                </button>
            </div>
        </div>
    );
};

export default DesktopGuestHome;
