import React, { useState, useEffect, useRef } from 'react';
import { Home, ScanLine, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const GuestTabBar = ({ activeTab = 'home' }) => {
    const navigate = useNavigate();
    const [isScrollingDown, setIsScrollingDown] = useState(false);
    const lastScrollY = useRef(0);

    // Scroll effect (same as main TabBar)
    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;
                    const prevScrollY = lastScrollY.current;
                    if (currentScrollY > 50) {
                        setIsScrollingDown(currentScrollY > prevScrollY);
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
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.div
            variants={{
                visible: {
                    opacity: 1,
                    y: 0,
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(12px)",
                    scale: 1
                },
                dimmed: {
                    opacity: 0.3,
                    y: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(4px)",
                    scale: 0.98
                }
            }}
            initial="visible"
            animate={isScrollingDown ? "dimmed" : "visible"}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed left-0 right-0 mx-auto z-50 flex justify-around items-center border border-gray-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
            style={{
                width: '90%',
                maxWidth: '400px',
                bottom: 'calc(10px + env(safe-area-inset-bottom))',
                borderRadius: '24px',
                height: '56px',
                padding: '0 16px'
            }}
        >
            {/* 1. Home Tab */}
            <button
                onClick={() => navigate('/guest/home')}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'home' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'}`}
            >
                <Home
                    size={24}
                    fill={activeTab === 'home' ? 'currentColor' : 'none'}
                    strokeWidth={activeTab === 'home' ? 0 : 1.5}
                />
                {activeTab === 'home' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>

            {/* 2. Scan Tab (Join Event) */}
            <button
                onClick={() => navigate('/scan')}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'scan' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'}`}
            >
                <ScanLine size={26} strokeWidth={activeTab === 'scan' ? 2 : 1.5} />
                {activeTab === 'scan' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>

            {/* 3. Login Tab (Instead of Profile) */}
            <button
                onClick={() => navigate('/login')}
                className={`flex flex-col items-center justify-center w-10 h-10 transition-colors ${activeTab === 'login' ? 'text-[#ff5722]' : 'text-gray-400 hover:text-gray-600'}`}
            >
                <LogIn size={26} strokeWidth={1.5} />
                {activeTab === 'login' && !isScrollingDown && (
                    <motion.span
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-1 h-1 rounded-full bg-[#ff5722] mt-1 absolute bottom-2"
                    />
                )}
            </button>
        </motion.div>
    );
};

export default GuestTabBar;
