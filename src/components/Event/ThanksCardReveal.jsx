import React, { useState, useEffect } from 'react';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { useLocation, useParams } from 'react-router-dom';
import { getThanksCardByEventId } from '../../services/eventService';

/**
 * ThanksCardReveal - Màn hình hiển thị thiệp cảm ơn
 * UPDATED: Xóa hiệu ứng lật, hiển thị layout tĩnh co giãn theo content
 * UPDATED: Hỗ trợ cấu trúc API mới (mediaUrl, backgroundUrl, content)
 * UPDATED: Gọi API lấy dữ liệu thực tế từ backend
 */
const ThanksCardReveal = ({ cardData: initialCardData, onClose }) => {
    const params = useParams();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const eventIdFromQuery = queryParams.get('eventId');
    const eventIdFromState = location.state?.eventId;
    const finalEventId = params.eventId || eventIdFromQuery || eventIdFromState;

    // FORCE fetch from API, ignore initialCardData for real data display
    const [cardData, setCardData] = useState(null);
    const [isLoading, setIsLoading] = useState(!!finalEventId);
    const [error, setError] = useState(null);

    // Fetch card data if eventId is available
    useEffect(() => {
        const fetchCard = async () => {
            if (!finalEventId) return;

            try {
                setIsLoading(true);
                const data = await getThanksCardByEventId(finalEventId);
                if (data) {
                    setCardData(data);
                } else {
                    // Nếu không có dữ liệu thiệp -> Tự động bỏ qua màn này
                    onClose?.();
                }
            } catch (err) {
                console.error('Error fetching thanks card:', err);
                // Lỗi API cũng tự động bỏ qua để không làm gián đoạn trải nghiệm
                onClose?.();
            } finally {
                setIsLoading(false);
            }
        };

        fetchCard();
    }, [finalEventId, onClose]);

    // Format data fields - STRICTLY using API structure provided by USER
    // Response Data structure: { content, mediaUrl, backgroundUrl }
    const message = cardData?.content || '';
    const userImage = cardData?.mediaUrl || null;
    const backgroundUrl = cardData?.backgroundUrl || '';

    // Layout settings
    const cardStyle = {
        minHeight: userImage ? 'auto' : '320px',
        width: '90%',
        maxWidth: '340px'
    };

    if (isLoading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-white">
                <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Đang tải thiệp...</p>
            </div>
        );
    }

    if (error || (!cardData && !isLoading)) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                    <ChevronLeft className="w-8 h-8 rotate-180" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{error || 'Không có dữ liệu thiệp'}</h3>
                <button
                    onClick={onClose}
                    className="mt-4 px-6 py-2 bg-gray-100 text-gray-600 rounded-full font-medium active:scale-95 transition-all"
                >
                    Quay lại
                </button>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col bg-white overflow-hidden">
            {/* HEADER */}
            <div className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                <div className="flex items-center justify-between px-4 py-3">
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all active:scale-95"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Thiệp Của Bạn</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex-1 flex flex-col items-center py-8 px-4 overflow-y-auto bg-gray-50/30">
                <div
                    className="relative rounded-3xl shadow-2xl transition-all duration-300 overflow-hidden bg-white"
                    style={cardStyle}
                >
                    {/* Background Frame */}
                    {backgroundUrl && (
                        <img
                            src={backgroundUrl}
                            alt="Background"
                            className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
                            style={{ objectFit: 'stretch', zIndex: 10 }}
                        />
                    )}

                    {/* Content Container */}
                    <div className="relative z-20 flex flex-col p-6 sm:p-8 w-full h-full">
                        <div className="w-full h-full flex flex-col items-center justify-start bg-white/95 rounded-2xl overflow-hidden px-4 py-6 shadow-sm">
                            {/* IMAGE SECTION */}
                            {userImage && (
                                <div className="w-full min-h-[128px] h-auto mb-4 rounded-xl overflow-hidden shadow-sm bg-gray-50 border border-gray-100 flex items-center justify-center">
                                    <img
                                        src={userImage}
                                        alt="Shared"
                                        className="max-w-full h-auto object-contain"
                                    />
                                </div>
                            )}

                            {/* MESSAGE SECTION */}
                            <div className="w-full flex-1 flex flex-col items-center justify-center min-h-[180px]">
                                <p className={`text-center font-sans text-gray-900 leading-relaxed whitespace-pre-wrap ${userImage ? 'text-sm' : 'text-lg'}`}>
                                    {message}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="text-gray-400 text-xs mt-6 font-medium uppercase tracking-widest">
                    Lưu lại kỷ niệm của bạn
                </p>
            </div>

            {/* FOOTER */}
            <div className="px-4 py-4 bg-white border-t border-gray-100" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 16px)' }}>
                <button
                    onClick={onClose}
                    className="w-full py-4 bg-gradient-to-r from-[#ff5722] to-[#ff8a65] text-white font-bold text-lg rounded-full shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                >
                    Hoàn Tất
                </button>
            </div>
        </div>
    );
};

export default ThanksCardReveal;
