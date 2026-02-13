import React from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const LoginRequestModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl z-10 text-center"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-500" />
                </button>

                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    🔒
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">Đăng nhập để tiếp tục</h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                    Bạn cần có tài khoản để thực hiện hành động này. Hãy đăng nhập hoặc đăng ký ngay nhé!
                </p>

                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center justify-center gap-2 bg-[#ff5722] hover:bg-[#f4511e] text-white py-3.5 rounded-xl font-bold text-base transition-all shadow-lg shadow-orange-500/20"
                    >
                        <LogIn className="w-5 h-5" />
                        Đăng nhập
                    </button>
                    <button
                        onClick={() => navigate('/register/1')}
                        className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-200 py-3.5 rounded-xl font-bold text-base transition-all"
                    >
                        <UserPlus className="w-5 h-5" />
                        Tạo tài khoản mới
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginRequestModal;
