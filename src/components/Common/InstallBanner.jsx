import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';

const InstallBanner = () => {
    const { isInstallable, promptInstall } = useInstallPrompt();
    const [isDismissed, setIsDismissed] = useState(false);

    const handleInstall = async () => {
        const installed = await promptInstall();
        if (installed) {
            // console.log('App installed!');
        }
    };

    const handleDismiss = () => {
        setIsDismissed(true);
        localStorage.setItem('installBannerDismissed', Date.now().toString());
    };

    // Check if dismissed recently (within 7 days)
    const dismissedTime = localStorage.getItem('installBannerDismissed');
    if (dismissedTime) {
        const daysSinceDismissed = (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60 * 24);
        if (daysSinceDismissed < 7) return null;
    }

    if (!isInstallable || isDismissed) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed left-4 right-4 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4"
                style={{
                    bottom: 'calc(88px + env(safe-area-inset-bottom))',
                    paddingBottom: '1rem'
                }}
            >
                <button
                    onClick={handleDismiss}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                    <X className="w-4 h-4 text-gray-600" />
                </button>

                <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ff5722] to-[#f4511e] rounded-xl flex items-center justify-center flex-shrink-0">
                        <Download className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">
                            Cài đặt Joysnap
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">
                            Truy cập nhanh hơn, sử dụng offline, trải nghiệm như app native
                        </p>
                        <button
                            onClick={handleInstall}
                            className="w-full bg-[#ff5722] text-white py-2.5 rounded-full font-medium hover:bg-[#f4511e] transition-colors"
                        >
                            Cài đặt ngay
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default InstallBanner;
