import React, { useState, useEffect, useRef } from 'react';
import { Home, PlusCircle, ScanLine, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const TabBar = ({ onCreateEvent, onHomeClick, onScanClick, onProfileClick, activeTab = 'home' }) => {
    const [isScrollingDown, setIsScrollingDown] = useState(false);
    const lastScrollY = useRef(0);

    // Native scroll listener with RAF throttling for better performance
    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;
                    const prevScrollY = lastScrollY.current;

                    // Only update state if significant scroll and not at top
                    if (currentScrollY > 50) {
                        if (currentScrollY > prevScrollY) {
                            setIsScrollingDown(true);
                        } else {
                            setIsScrollingDown(false);
                        }
                    } else {
                        setIsScrollingDown(false);
                    }

                    lastScrollY.current = currentScrollY;
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <motion.div
            // --- CẤU HÌNH HIỆU ỨNG (ANIMATION CONFIG) ---
            variants={{
                // Trạng thái khi đang cuộn LÊN (User muốn tương tác -> Hiển thị rõ)
                visible: {
                    opacity: 1,
                    y: 0,
                    backgroundColor: "rgba(255, 255, 255, 0.95)", // Nền trắng rõ (95%)
                    backdropFilter: "blur(12px)", // Độ mờ nền kính
                    scale: 1
                },
                // Trạng thái khi đang cuộn XUỐNG (User đang xem nội dung -> Làm mờ đi chút để đỡ vướng)
                dimmed: {
                    opacity: 0.3, // Mờ đi đáng kể
                    y: 10, // Dịch xuống nhẹ
                    backgroundColor: "rgba(255, 255, 255, 0.3)", // Nền trong suốt hơn
                    backdropFilter: "blur(4px)", // Giảm độ mờ kính
                    scale: 0.98 // Thu nhỏ nhẹ
                }
            }}
            initial="visible"
            animate={isScrollingDown ? "dimmed" : "visible"}
            transition={{ duration: 0.3, ease: "easeInOut" }} // Tốc độ chuyển đổi trạng thái

            // --- CẤU HÌNH VỊ TRÍ & STYLE CỐ ĐỊNH (LAYOUT CONFIG) ---
            className="fixed left-0 right-0 mx-auto z-50 flex justify-around items-center border border-gray-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
            style={{
                // Chiều rộng của thanh Tab (90% màn hình, tối đa 400px)
                width: '90%',
                maxWidth: '400px',

                // --- ĐIỀU CHỈNH KHOẢNG CÁCH ĐÁY (BOTTOM SPACING) ---
                // calc(20px + env(...)) nghĩa là: Cách đáy 20px + Khu vực an toàn của iPhone (Safe Area)
                // Bạn có thể tăng/giảm số 20px này để nâng/hạ vị trí thanh Tab
                bottom: 'calc(10px + env(safe-area-inset-bottom))',

                // Bo góc (Rounded)
                borderRadius: '24px', // Độ bo tròn các góc

                // Chiều cao thanh Tab
                height: '56px',
                padding: '0 16px' // Padding ngang bên trong
            }}
        >
            {/* --- CÁC ICON THÀNH PHẦN --- */}
            {/* Icon Home */}
            <button
                onClick={onHomeClick}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'home' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'
                    }`}
            >
                <Home
                    size={24}
                    fill={activeTab === 'home' ? 'currentColor' : 'none'}
                    strokeWidth={activeTab === 'home' ? 0 : 1.5}
                />
                {/* Dấu chấm chỉ báo đang active */}
                {activeTab === 'home' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>

            <button
                onClick={onCreateEvent}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'create' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'
                    }`}
            >
                <PlusCircle size={26} strokeWidth={1.5} />
                {/* Dấu chấm chỉ báo đang active */}
                {activeTab === 'create' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>

            <button
                onClick={onScanClick}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'scan' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'
                    }`}
            >
                <ScanLine size={26} strokeWidth={1.5} />
                {/* Dấu chấm chỉ báo đang active */}
                {activeTab === 'scan' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>

            <button
                onClick={onProfileClick}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'profile' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'
                    }`}
            >
                <Users
                    size={26}
                    strokeWidth={1.5}
                    fill={activeTab === 'profile' ? 'currentColor' : 'none'}
                />
                {/* Dấu chấm chỉ báo đang active */}
                {activeTab === 'profile' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>
        </motion.div>
    );
};

export default TabBar;
