import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, X } from 'lucide-react';
import { useOnClickOutside } from '../../hooks/useOnClickOutside'; // Assuming this hook exists or we create simple one

/**
 * AuthRequiredModal
 * Popup shown when Guest attempts to access Host-only features
 */
const AuthRequiredModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    // Simple backdrop click handler logic inline if hook doesn't exist
    // But for now using a backdrop div with onClick

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                                <Lock className="w-8 h-8 text-[#ff5722]" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                Bạn cần đăng nhập
                            </h3>

                            <p className="text-gray-500 mb-6 leading-relaxed">
                                Tính năng này chỉ dành cho thành viên chính thức. Vui lòng đăng nhập hoặc tạo tài khoản để tiếp tục nhé!
                            </p>

                            <div className="w-full space-y-3">
                                <button
                                    onClick={() => navigate('/register/1')}
                                    className="w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/30"
                                >
                                    Tạo tài khoản mới
                                </button>

                                <button
                                    onClick={() => navigate('/login')} // Corrected from '/' to '/login' for explicit login
                                    className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
                                >
                                    Đăng nhập ngay
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AuthRequiredModal;
