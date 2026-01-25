import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Loader2 } from 'lucide-react';
import { mockEvents } from '../../data/mockEvents';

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

    useEffect(() => {
        // Simulate API call to fetch event by shortCode
        const fetchEvent = async () => {
            await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay

            // TODO: Replace with real API call
            // const event = await api.getEventByShortCode(shortCode);

            // For now, simple mock lookup or fallback
            const foundEvent = mockEvents.find(e => e.shortCode === shortCode) || mockEvents[0];

            setEvent(foundEvent);
            setIsLoading(false);

            // If public, redirect immediately to guest detail
            if (foundEvent && foundEvent.privacy === 'public') {
                navigate(`/guest/event/${foundEvent.id}`, { state: { event: foundEvent } });
            }
        };

        fetchEvent();
    }, [shortCode, navigate]);

    const handleJoin = () => {
        if (event.accessCode && accessCode !== event.accessCode) {
            setError('Mã truy cập không đúng');
            return;
        }
        navigate(`/guest/event/${event.id}`, { state: { event } });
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
                            placeholder="Nhập mã truy cập (VD: A3B7)"
                            className="w-full px-4 py-3 text-center text-lg font-mono font-bold tracking-widest border border-gray-300 rounded-xl text-gray-900 focus:border-[#ff5722] focus:ring-2 focus:ring-orange-100 outline-none uppercase"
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
                </div>
            </motion.div>
        </div>
    );
};

export default JoinEventScreen;
