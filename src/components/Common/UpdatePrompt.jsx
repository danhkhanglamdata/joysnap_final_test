import React from 'react';
import { RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRegisterSW } from 'virtual:pwa-register/react';

const UpdatePrompt = () => {
    const {
        offlineReady: [offlineReady, setOfflineReady],
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW({
        onRegistered(r) {
            // console.log('SW Registered:', r);
        },
        onRegisterError(error) {
            console.error('SW registration error', error);
        },
    });

    const handleUpdate = () => {
        updateServiceWorker(true);
    };

    const handleClose = () => {
        setOfflineReady(false);
        setNeedRefresh(false);
    };

    return (
        <AnimatePresence>
            {(offlineReady || needRefresh) && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed left-4 right-4 z-[100] bg-white rounded-2xl shadow-2xl border border-gray-100 p-4"
                    style={{
                        bottom: 'calc(80px + env(safe-area-inset-bottom))',
                        paddingBottom: '1rem'
                    }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <RefreshCw className="w-5 h-5 text-blue-600" />
                        </div>

                        <div className="flex-1">
                            <p className="font-medium text-gray-900">
                                {offlineReady ? 'App đã sẵn sàng offline' : 'Có phiên bản mới'}
                            </p>
                            <p className="text-sm text-gray-600">
                                {offlineReady
                                    ? 'Bạn có thể sử dụng app mà không cần internet'
                                    : 'Cập nhật để trải nghiệm tính năng mới'}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            {needRefresh && (
                                <button
                                    onClick={handleUpdate}
                                    className="px-4 py-2 bg-[#ff5722] text-white rounded-full text-sm font-medium hover:bg-[#f4511e] transition-colors"
                                >
                                    Cập nhật
                                </button>
                            )}
                            <button
                                onClick={handleClose}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default UpdatePrompt;
