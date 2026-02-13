import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircle, CheckCircle, AlertCircle, Info } from 'lucide-react';

/**
 * AlertModal - A mobile-style popup modal for alerts and notifications.
 * 
 * @param {boolean} isOpen - Whether the modal is visible
 * @param {string} type - 'success', 'error', 'warning', 'info'
 * @param {string} title - Optional title
 * @param {string} message - Message to display
 * @param {function} onClose - Called when clicking the action button or backdrop
 * @param {string} confirmText - Text for the button (default: 'OK')
 */
const AlertModal = ({
    isOpen,
    type = 'info',
    title,
    message,
    onClose,
    confirmText = 'Đồng ý'
}) => {
    if (!isOpen) return null;

    const iconMap = {
        success: <CheckCircle className="w-12 h-12 text-green-500" />,
        error: <XCircle className="w-12 h-12 text-red-500" />,
        warning: <AlertCircle className="w-12 h-12 text-orange-500" />,
        info: <Info className="w-12 h-12 text-blue-500" />
    };

    const colors = {
        success: 'bg-green-50',
        error: 'bg-red-50',
        warning: 'bg-orange-50',
        info: 'bg-blue-50'
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
                    >
                        <div className="p-8 flex flex-col items-center text-center">
                            <div className={`mb-4 p-3 rounded-full ${colors[type]}`}>
                                {iconMap[type]}
                            </div>

                            {title && (
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {title}
                                </h3>
                            )}

                            <p className="text-gray-600 font-medium leading-relaxed">
                                {message}
                            </p>

                            <button
                                onClick={onClose}
                                className={`mt-8 w-full py-3.5 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all
                                    ${type === 'error' ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-[#ff5722] hover:bg-[#f4511e] shadow-orange-200'}
                                `}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AlertModal;
