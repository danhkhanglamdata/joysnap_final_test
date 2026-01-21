import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OfflineIndicator = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        };

        const handleOffline = () => {
            setIsOnline(false);
            setShowToast(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <AnimatePresence>
            {showToast && (
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-4 py-3 rounded-full shadow-lg flex items-center gap-2 ${isOnline
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-800 text-white'
                        }`}
                    style={{ paddingTop: 'max(1rem, calc(env(safe-area-inset-top) + 1rem))' }}
                >
                    {isOnline ? (
                        <>
                            <Wifi className="w-5 h-5" />
                            <span className="font-medium">Đã kết nối lại</span>
                        </>
                    ) : (
                        <>
                            <WifiOff className="w-5 h-5" />
                            <span className="font-medium">Không có kết nối</span>
                        </>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default OfflineIndicator;
