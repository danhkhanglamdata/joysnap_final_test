import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Loader2, HelpCircle, X } from 'lucide-react';
import { mockEvents } from '../../data/mockEvents';
import { AuthContext } from '../../contexts/AuthContext';

/**
 * JoinEventScreen
 * Entry point for Guest Flow via QR Code or Link
 * Path: /join/:shortCode
 */
const JoinEventScreen = () => {
    const { shortCode } = useParams();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [event, setEvent] = useState(null);
    const [accessCode, setAccessCode] = useState('');
    const [error, setError] = useState('');
    const [showInstructions, setShowInstructions] = useState(false);
    const { isAuthenticated } = useContext(AuthContext);

    useEffect(() => {
        // Simulate API call to fetch event by shortCode
        const fetchEvent = async () => {
            await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay

            // TODO: Replace with real API call
            // const event = await api.getEventByShortCode(shortCode);

            // For now, simple mock lookup or fallback
            const foundEvent = mockEvents.find(e => e.shortCode === shortCode);

            setEvent(foundEvent);
            setIsLoading(false);

            // If public, redirect immediately
            if (foundEvent && foundEvent.privacy === 'public') {
                if (isAuthenticated) {
                    navigate(`/event/${foundEvent.id}`, { state: { event: foundEvent } });
                } else {
                    navigate(`/guest/event/${foundEvent.id}`, { state: { event: foundEvent } });
                }
            }
        };

        fetchEvent();
    }, [shortCode, navigate, isAuthenticated]);

    const handleJoin = () => {
        if (event.accessCode && accessCode !== event.accessCode) {
            setError('Mã truy cập không đúng');
            return;
        }

        if (isAuthenticated) {
            navigate(`/event/${event.id}`, { state: { event } });
        } else {
            navigate(`/guest/event/${event.id}`, { state: { event } });
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#ff5722] animate-spin" />
            </div>
        );
    }

    if (!event) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-6 text-center">
                <p className="text-gray-500">
                    Không tìm thấy sự kiện. Vui lòng kiểm tra lại đường dẫn.
                </p>
            </div>
        );
    }

    // Only show this UI if event is private
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6"
            >
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-[#ff5722]" />
                    </div>
                    <h1 className="text-xl font-bold text-gray-900 mb-2">Sự Kiện Riêng Tư</h1>
                    <p className="text-sm text-gray-500">
                        Sự kiện <strong>"{event.title}"</strong> yêu cầu mã truy cập để tham gia.
                    </p>
                </div>

                <div className="space-y-4">
                    <div>
                        <input
                            type="text"
                            value={accessCode}
                            onChange={(e) => {
                                setAccessCode(e.target.value.toUpperCase());
                                setError('');
                            }}
                            placeholder="NHẬP MÃ TRUY CẬP"
                            className="w-full px-4 py-3 text-center text-lg font-mono font-bold tracking-widest border border-gray-600 bg-gray-800 rounded-xl text-white focus:border-[#ff5722] focus:ring-2 focus:ring-orange-500/20 outline-none uppercase placeholder:text-gray-500 placeholder:text-base placeholder:tracking-normal placeholder:font-sans transition-all"
                            maxLength={4}
                        />
                        {error && (
                            <p className="text-red-500 text-xs text-center mt-2">{error}</p>
                        )}
                    </div>

                    <button
                        onClick={handleJoin}
                        className="w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] active:scale-95 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                        <span>Tham Gia</span>
                        <ArrowRight className="w-5 h-5" />
                    </button>

                    {/* Hướng dẫn button - Centered & Styled */}
                    <div className="flex justify-center mt-2">
                        <button
                            onClick={() => setShowInstructions(true)}
                            className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-xs py-2 px-3 transition-colors"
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
                        {/* Close button */}
                        <button
                            onClick={() => setShowInstructions(false)}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </button>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                            Hướng dẫn sử dụng
                        </h3>

                        {/* Instructions Content - Simplified */}
                        <div className="space-y-4 mb-6">
                            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                                <p className="text-gray-700 text-sm leading-relaxed text-center font-medium">
                                    Đây là sự kiện riêng tư.<br />
                                    Vui lòng liên hệ với người tạo sự kiện để nhận mã truy cập.
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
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
