import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const DesktopAuthLayout = ({ children, title, subtitle, showBack = true }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white flex">
            {/* LEFT SIDE: HERO IMAGE */}
            <div className="hidden lg:block w-1/2 relative bg-black">
                <img
                    src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1920&h=1080&auto=format&fit=crop"
                    alt="Social Connection"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-16 left-16 text-white max-w-lg">
                    <h1 className="text-5xl font-bold mb-6 leading-tight">Chia sẻ từng khoảnh khắc đáng nhớ.</h1>
                    <p className="text-xl text-gray-200 leading-relaxed">
                        Tham gia cộng đồng Joysnap để kết nối, chia sẻ và lưu giữ những kỷ niệm tuyệt vời cùng bạn bè và người thân.
                    </p>
                </div>
            </div>

            {/* RIGHT SIDE: CONTENT */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative">
                {showBack && (
                    <button
                        onClick={() => navigate('/guest')}
                        className="absolute top-8 left-8 sm:left-16 lg:left-24 xl:left-32 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-600" />
                    </button>
                )}

                <div className="max-w-md w-full mx-auto">
                    {title && (
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
                            {subtitle && <p className="text-gray-500">{subtitle}</p>}
                        </div>
                    )}
                    {children}
                </div>
            </div>
        </div>
    );
};

export default DesktopAuthLayout;
