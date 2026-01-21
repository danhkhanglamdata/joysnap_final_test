import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

/**
 * ThanksCardReveal - Hiệu ứng lật thiệp cảm ơn
 * Responsive layout đảm bảo buttons luôn hiển thị
 */
const ThanksCardReveal = ({ cardData, onClose }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsFlipped(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="h-screen flex flex-col bg-gradient-to-b from-red-50 to-orange-50 overflow-hidden">

            {/* HEADER - Fixed */}
            <div className="flex-shrink-0 bg-white/80 backdrop-blur-md border-b border-gray-100/50 z-50" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
                <div className="flex items-center justify-between px-4 py-3">
                    <button onClick={onClose} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Thiệp Của Bạn</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            {/* CONTENT - Flex grow, centered */}
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-4 overflow-hidden">

                {/* Flip Card - Responsive size */}
                <div
                    className="relative w-full max-w-[260px] cursor-pointer"
                    style={{ aspectRatio: '10/16', perspective: '1000px' }}
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    <motion.div
                        className="w-full h-full relative"
                        style={{ transformStyle: 'preserve-3d' }}
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* FRONT - Sử dụng template được chọn */}
                        <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl" style={{ backfaceVisibility: 'hidden' }}>
                            <img src={cardData?.template?.front || '/thankscard-front.png'} alt="Front" className="w-full h-full object-cover" />
                            <div className="absolute bottom-4 left-0 right-0 text-center">
                                <span className="text-white text-[10px] font-medium bg-black/30 px-2 py-1 rounded-full">
                                    Chạm để lật
                                </span>
                            </div>
                        </div>

                        {/* BACK - Sử dụng template được chọn */}
                        <div
                            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
                            style={{
                                backfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)',
                                backgroundImage: `url(${cardData?.template?.back || '/thankscard-template.png'})`,
                                backgroundSize: 'cover'
                            }}
                        >
                            <div className="absolute inset-0 flex flex-col items-center justify-start p-3 pt-5">
                                {/* Vùng ảnh - Luôn giữ nguyên chiều cao để text ở vị trí cố định */}
                                <div className="w-[80%] flex items-center justify-center" style={{ height: '28%', marginTop: '2px', marginBottom: '8px' }}>
                                    {cardData?.imagePreview ? (
                                        <div className="w-full h-full rounded-lg overflow-hidden shadow-md bg-white">
                                            <img src={cardData.imagePreview} alt="User" className="w-full h-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="w-full h-full"></div>
                                    )}
                                </div>

                                {/* Lời nhắn - Vị trí cố định */}
                                <div className="w-[80%] flex flex-col flex-1">
                                    <div className="w-full bg-transparent border border-gray-400/50 rounded-lg px-2.5 py-2">
                                        <p className="text-gray-800 text-[11px] leading-relaxed break-words">
                                            {cardData?.message || 'Cảm ơn bạn!'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <p className="text-gray-500 text-xs mt-4">
                    {isFlipped ? 'Chạm để xem mặt trước' : 'Đang lật thiệp...'}
                </p>
            </div>

            {/* FOOTER - Fixed */}
            <div className="flex-shrink-0 px-4 py-3 bg-white/80 backdrop-blur-sm border-t border-gray-100/50" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 16px)' }}>
                <button
                    onClick={onClose}
                    className="w-full py-3 bg-[#ff5722] text-white font-bold text-sm rounded-full shadow-md"
                >
                    Hoàn Tất
                </button>
            </div>

        </div>
    );
};

export default ThanksCardReveal;
