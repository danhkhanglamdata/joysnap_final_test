import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Loader2, HelpCircle, X } from 'lucide-react';
import { getEventDetails } from '../../services/eventService';

/**
 * JoinEventScreen
 * Component for entering password to join a private event
 * 
 * @param {string} eventId - ID of the event to join
 * @param {string} eventName - Name of the event (for display)
 * @param {function} onJoinSuccess - Callback when join is successful
 * @param {function} onBack - Callback for back button
 */
const JoinEventScreen = ({ eventId, eventName, onJoinSuccess, onBack }) => {
    const [accessCode, setAccessCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [showInstructions, setShowInstructions] = useState(false);

    const handleJoin = async () => {
        if (!accessCode) {
            setError('Vui lòng nhập mã truy cập');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await getEventDetails(eventId, accessCode);
            if (response.success && response.event) {
                onJoinSuccess(response.event);
            }
        } catch (err) {
            console.error('Join event error:', err);
            // Handle error from BE: { success: false, code: "BAD_REQUEST", message: "Mật khẩu sự kiện không đúng." }
            setError(err.message || 'Mật khẩu sự kiện không đúng. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleJoin();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 relative"
            >
                {/* Back Button */}
                {onBack && (
                    <button
                        onClick={onBack}
                        className="absolute top-4 left-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-400" />
                    </button>
                )}

                <div className="text-center mb-6 pt-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-[#ff5722]" />
                    </div>
                    <h1 className="text-xl font-bold text-gray-900 mb-2">Sự Kiện Riêng Tư</h1>
                    <p className="text-sm text-gray-500">
                        Sự kiện <strong>"{eventName || 'này'}"</strong> yêu cầu mã truy cập để tham gia.
                    </p>
                </div>

                <div className="space-y-4">
                    <div>
                        <input
                            type="text"
                            value={accessCode}
                            onChange={(e) => {
                                setAccessCode(e.target.value);
                                setError('');
                            }}
                            onKeyDown={handleKeyPress}
                            placeholder="NHẬP MÃ TRUY CẬP"
                            className="w-full px-4 py-3 text-center text-lg font-mono font-bold tracking-widest border border-gray-600 bg-gray-900 rounded-xl text-white focus:border-[#ff5722] focus:ring-2 focus:ring-orange-500/20 outline-none uppercase placeholder:text-gray-400 placeholder:text-base placeholder:tracking-normal placeholder:font-sans transition-all"
                            disabled={isLoading}
                        />
                        {error && (
                            <p className="text-red-500 text-xs text-center mt-2">{error}</p>
                        )}
                    </div>

                    <button
                        onClick={handleJoin}
                        disabled={isLoading}
                        className="w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] disabled:bg-gray-400 active:scale-95 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <span>Tham Gia</span>
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>

                    <div className="flex justify-center mt-2">
                        <button
                            onClick={() => setShowInstructions(true)}
                            className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 text-xs py-2 px-3 transition-colors"
                        >
                            <HelpCircle className="w-4 h-4" />
                            <span>Hướng dẫn sử dụng</span>
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* POPUP HƯỚNG DẪN */}
            {showInstructions && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 relative animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => setShowInstructions(false)}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </button>

                        <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                            Hướng dẫn sử dụng
                        </h3>

                        <div className="space-y-4 mb-6">
                            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                                <p className="text-gray-700 text-sm leading-relaxed text-center font-medium">
                                    Đây là sự kiện riêng tư.<br />
                                    Vui lòng liên hệ với người tạo sự kiện để nhận mã truy cập.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setShowInstructions(false)}
                            className="w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold rounded-xl transition-all"
                        >
                            Đã hiểu
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JoinEventScreen;
