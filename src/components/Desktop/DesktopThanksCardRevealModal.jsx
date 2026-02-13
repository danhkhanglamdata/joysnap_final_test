import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Sparkles } from 'lucide-react';
import { getThanksCardByEventId } from '../../services/eventService';

/**
 * DesktopThanksCardRevealModal - Modal showing the thanks card to guest participants on desktop.
 * Adapted from mobile ThanksCardReveal.jsx.
 */
const DesktopThanksCardRevealModal = ({ isOpen, onClose, eventId }) => {
    const [cardData, setCardData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCard = async () => {
            if (!isOpen || !eventId) return;

            try {
                setIsLoading(true);
                const data = await getThanksCardByEventId(eventId);
                if (data) {
                    setCardData(data);
                } else {
                    // No data found - possibly host hasn't created one
                    // We'll show a fallback or just close if it's strictly for reveal
                    setError('Không tìm thấy thiệp cảm ơn');
                }
            } catch (err) {
                console.error('Error fetching thanks card reveal:', err);
                setError('Không thể tải nội dung thiệp');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCard();
    }, [isOpen, eventId]);

    if (!isOpen) return null;

    const message = cardData?.content || '';
    const mediaUrl = cardData?.mediaUrl || null;
    const backgroundUrl = cardData?.backgroundUrl || '';

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative z-10 w-full max-w-xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col items-center"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-[60] backdrop-blur-sm"
                >
                    <X className="w-6 h-6" />
                </button>

                {isLoading ? (
                    <div className="py-32 flex flex-col items-center justify-center w-full bg-white">
                        <Loader2 className="w-12 h-12 text-[#ff5722] animate-spin mb-4" />
                        <p className="text-gray-500 font-bold text-lg">Đang mở quà của bạn...</p>
                    </div>
                ) : error ? (
                    <div className="py-24 px-8 text-center bg-white w-full">
                        <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="w-10 h-10 text-[#ff5722]" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Cảm ơn bạn đã tham gia!</h3>
                        <p className="text-gray-500 text-lg leading-relaxed mb-8">
                            Host rất trân trọng những khoảnh khắc bạn chia sẻ. Hãy cùng theo dõi sự kiện nhé!
                        </p>
                        <button
                            onClick={onClose}
                            className="bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold h-14 px-12 rounded-2xl shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all"
                        >
                            Đóng
                        </button>
                    </div>
                ) : (
                    <div className="w-full flex flex-col items-center bg-gray-50/30">
                        {/* Header Image/Banner */}
                        <div className="w-full h-32 bg-gradient-to-br from-[#ff5722] to-[#ff8a65] flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20">
                                <Sparkles className="absolute top-4 left-10 w-8 h-8 text-white rotate-12" />
                                <Sparkles className="absolute bottom-6 right-12 w-12 h-12 text-white -rotate-12" />
                            </div>
                            <h2 className="text-white text-xl font-bold uppercase tracking-wide relative z-10 px-8 text-center leading-tight">
                                Lời nhắn chủ sự kiện gửi đến bạn
                            </h2>
                        </div>

                        {/* Card Graphic Area */}
                        <div className="w-full px-8 py-10 flex flex-col items-center">
                            <div
                                className="relative rounded-[2.5rem] shadow-2xl transition-all duration-300 overflow-hidden bg-white w-full max-w-[360px]"
                                style={{ minHeight: mediaUrl ? 'auto' : '320px' }}
                            >
                                {/* Background Frame */}
                                {backgroundUrl && (
                                    <img
                                        src={backgroundUrl}
                                        alt="Background"
                                        className="absolute inset-0 w-full h-full pointer-events-none"
                                        style={{ objectFit: 'stretch', zIndex: 10 }}
                                    />
                                )}

                                {/* Content Container */}
                                <div className="relative z-20 flex flex-col p-8 w-full h-full">
                                    <div className="w-full h-full flex flex-col items-center justify-start bg-white/95 rounded-[1.5rem] overflow-hidden px-5 py-8 shadow-sm">
                                        {/* USER IMAGE SECTION */}
                                        {mediaUrl && (
                                            <div className="w-full mb-5 rounded-2xl overflow-hidden shadow-sm bg-gray-50 border border-gray-100 flex items-center justify-center aspect-[4/3]">
                                                <img
                                                    src={mediaUrl}
                                                    alt="Memory"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* MESSAGE SECTION */}
                                        <div className={`w-full flex-1 flex flex-col items-center justify-center ${mediaUrl ? 'min-h-[100px]' : 'min-h-[200px]'}`}>
                                            <p className={`text-center font-sans text-gray-900 leading-relaxed italic whitespace-pre-wrap ${mediaUrl ? 'text-sm font-medium' : 'text-xl font-bold'}`}>
                                                "{message}"
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-400 text-xs mt-8 font-bold uppercase tracking-[0.2em]">
                                Lưu lại kỷ niệm của bạn ❤️
                            </p>

                            <button
                                onClick={onClose}
                                className="mt-8 w-full max-w-sm py-4 bg-gradient-to-r from-[#ff5722] to-[#f4511e] text-white font-black text-lg rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/40 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all"
                            >
                                TIẾP TỤC
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default DesktopThanksCardRevealModal;
