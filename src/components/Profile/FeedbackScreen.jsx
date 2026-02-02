import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FeedbackScreen = () => {
    const navigate = useNavigate();
    const [feedback, setFeedback] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const MIN_LENGTH = 10;
    const MAX_LENGTH = 500;

    const handleSubmit = async () => {
        if (feedback.trim().length < MIN_LENGTH) {
            alert(`Vui lòng nhập ít nhất ${MIN_LENGTH} ký tự`);
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            // Save feedback to localStorage (mock)
            const feedbacks = JSON.parse(localStorage.getItem('Joysnap_feedbacks') || '[]');
            feedbacks.push({
                id: Date.now(),
                message: feedback,
                timestamp: new Date().toISOString(),
                user: JSON.parse(localStorage.getItem('Joysnap_user'))?.username || 'Anonymous'
            });
            localStorage.setItem('Joysnap_feedbacks', JSON.stringify(feedbacks));

            setIsSubmitting(false);
            setShowSuccess(true);

            // Auto close and navigate back after 2.5s
            setTimeout(() => {
                setShowSuccess(false);
                setTimeout(() => navigate(-1), 300);
            }, 2500);
        }, 800);
    };

    const isValid = feedback.trim().length >= MIN_LENGTH;

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* HEADER - Left Aligned */}
            <div className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center px-4 py-4" style={{ paddingTop: 'max(0.75rem, calc(env(safe-area-inset-top) + 0.75rem))' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all mr-3"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <h1 className="text-base font-bold text-gray-900">Góp Ý</h1>
            </div>

            {/* CONTENT - Simple Layout */}
            <div className="flex-1 flex flex-col px-4 py-6 pb-28">

                {/* INTRO TEXT - Simple Black Text */}
                <p className="text-gray-900 text-[15px] leading-relaxed mb-6">
                    Nếu bạn thấy có lỗi hoặc điều gì cần cải thiện, hãy góp ý cho chúng tôi. Joysnap sẽ luôn lắng nghe!
                </p>

                {/* TEXTAREA - Large Input */}
                <div className="flex-1 min-h-[300px]">
                    <textarea
                        value={feedback}
                        onChange={(e) => {
                            if (e.target.value.length <= MAX_LENGTH) {
                                setFeedback(e.target.value);
                            }
                        }}
                        placeholder="Nhập góp ý của bạn ở đây..."
                        className="w-full h-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff5722]/20 focus:border-[#ff5722] transition-all resize-none text-gray-900 text-[15px] leading-relaxed"
                    />
                </div>
            </div>

            {/* SUBMIT BUTTON - Fixed Bottom */}
            <div className="fixed bottom-0 left-0 right-0 px-4 pb-6 z-50" style={{ paddingBottom: 'max(1.5rem, calc(env(safe-area-inset-bottom) + 1.5rem))' }}>
                <button
                    onClick={handleSubmit}
                    disabled={!isValid || isSubmitting}
                    className="w-full bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white font-bold py-4 rounded-full transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Đang gửi...</span>
                        </>
                    ) : (
                        'Gửi Góp Ý'
                    )}
                </button>
            </div>

            {/* SUCCESS POPUP */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] px-4"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                            >
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </motion.div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                Cảm ơn bạn!
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Góp ý của bạn đã được gửi thành công.<br />
                                Chúng tôi sẽ xem xét và cải thiện!
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FeedbackScreen;
