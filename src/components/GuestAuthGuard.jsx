import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, UserPlus, LogIn, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

/**
 * GuestAuthGuard - Component bảo vệ các tính năng yêu cầu đăng nhập
 * 
 * Hiển thị một Overlay/Modal khi người dùng là Khách (isGuest) cố gắng truy cập.
 * Cho phép người dùng chuyển hướng sang Đăng ký hoặc Đăng nhập.
 */
const GuestAuthGuard = ({ children, active = false, onSecondaryAction }) => {
    const { isGuest } = useAuth();
    const navigate = useNavigate();

    // Nếu không phải khách hoặc không kích hoạt guard, render nội dung bình thường
    if (!isGuest || !active) {
        return children;
    }

    return (
        <div className="relative w-full h-full">
            {/* Render nội dung mờ phía dưới để tạo sự tò mò */}
            <div className="filter blur-md pointer-events-none select-none opacity-40">
                {children}
            </div>

            {/* Auth Guard Overlay */}
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-[100] flex items-center justify-center px-6 bg-black/5 backdrop-blur-[2px]"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
                    >
                        {/* Biểu tượng khóa */}
                        <div className="bg-orange-50 py-8 flex justify-center">
                            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <Lock className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        {/* Nội dung thông báo */}
                        <div className="p-6 text-center">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">
                                Bạn cần đăng nhập
                            </h2>
                            <p className="text-sm text-gray-500 mb-8 px-4 leading-relaxed">
                                Để sử dụng tính năng này và có trải nghiệm tốt nhất, vui lòng đăng ký hoặc đăng nhập tài khoản của bạn.
                            </p>

                            <div className="space-y-3">
                                <button
                                    onClick={() => navigate('/register/1')}
                                    className="w-full py-3.5 bg-[#ff5722] text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    Đăng ký ngay
                                </button>

                                <button
                                    onClick={() => navigate('/')}
                                    className="w-full py-3.5 bg-gray-100 text-gray-900 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-200 active:scale-95 transition-all"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Đăng nhập
                                </button>

                                {onSecondaryAction && (
                                    <button
                                        onClick={onSecondaryAction}
                                        className="w-full py-3 text-gray-400 font-semibold text-xs uppercase tracking-widest hover:text-gray-600 transition-colors"
                                    >
                                        Để sau
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default GuestAuthGuard;
