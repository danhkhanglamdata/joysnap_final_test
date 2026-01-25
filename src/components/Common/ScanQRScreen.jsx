import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Image as ImageIcon, AlertCircle, Zap, ZapOff, CheckCircle } from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import TabBar from './TabBar';

/**
 * ScanQRScreen - Màn hình quét mã QR chuyên nghiệp (MoMo-style)
 * 
 * ENHANCED FEATURES:
 * ✅ Torch/Flash toggle - Bật/tắt đèn flash
 * ✅ Vibration feedback - Rung khi scan thành công
 * ✅ Auto-focus - Tự động lấy nét
 * ✅ Scanning animation - Hiệu ứng quét
 * ✅ Success animation - Hiệu ứng thành công
 * ✅ Better camera config - Cấu hình camera tối ưu
 * ✅ Upload from gallery - Chọn ảnh từ thư viện
 */
const ScanQRScreen = ({ onBack, onScanSuccess, onHomeClick, onCreateEvent }) => {
    // ============ STATE MANAGEMENT ============
    const [error, setError] = useState('');
    const [cameraError, setCameraError] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [isTorchOn, setIsTorchOn] = useState(false);
    const [torchSupported, setTorchSupported] = useState(false);
    const [scanSuccess, setScanSuccess] = useState(false);

    // ============ REFS ============
    const fileInputRef = useRef(null);
    const html5QrCodeRef = useRef(null);
    const videoTrackRef = useRef(null);
    const qrCodeRegionId = "qr-reader";

    // ============ TORCH/FLASH CONTROL ============
    /**
     * Toggle torch/flash on/off
     * Chỉ hoạt động trên devices hỗ trợ torch
     */
    const toggleTorch = async () => {
        if (!videoTrackRef.current || !torchSupported) return;

        try {
            const newTorchState = !isTorchOn;
            await videoTrackRef.current.applyConstraints({
                advanced: [{ torch: newTorchState }]
            });
            setIsTorchOn(newTorchState);
        } catch (err) {
            console.error('Error toggling torch:', err);
        }
    };

    // ============ VIBRATION FEEDBACK ============
    /**
     * Vibrate device on scan success
     * PWA-compatible vibration API
     */
    const vibrateOnSuccess = () => {
        if ('vibrate' in navigator) {
            // Pattern: vibrate 200ms
            navigator.vibrate(200);
        }
    };

    // ============ CAMERA INITIALIZATION ============
    useEffect(() => {
        const initScanner = async () => {
            try {
                html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

                // Enhanced camera configuration
                const config = {
                    fps: 10, // 10 FPS đủ cho QR scanning
                    qrbox: { width: 250, height: 250 }, // Scan box size
                    aspectRatio: 1.0,
                    // Disable default UI (we have custom UI)
                    disableFlip: false,
                    videoConstraints: {
                        facingMode: "environment", // Camera sau
                        // Auto-focus for better scanning
                        focusMode: "continuous",
                        // Optimal resolution for QR scanning
                        width: { ideal: 1280 },
                        height: { ideal: 720 }
                    }
                };

                await html5QrCodeRef.current.start(
                    { facingMode: "environment" },
                    config,
                    (decodedText) => {
                        // ============ SUCCESS CALLBACK ============
                        // console.log('QR Code scanned:', decodedText);

                        // Show success animation
                        setScanSuccess(true);

                        // Vibrate feedback
                        vibrateOnSuccess();

                        // Stop scanner
                        if (html5QrCodeRef.current?.isScanning) {
                            html5QrCodeRef.current.stop().then(() => {
                                setIsScanning(false);
                            });
                        }

                        // Delay callback để user thấy success animation
                        setTimeout(() => {
                            if (onScanSuccess) {
                                onScanSuccess(decodedText);
                            }
                        }, 500);
                    },
                    (errorMessage) => {
                        // Error callback - QR not found (expected during scanning)
                        // Don't show to user
                    }
                );

                setIsScanning(true);
                setCameraError('');

                // ============ CHECK TORCH SUPPORT ============
                // Get video track to check torch capability
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "environment" }
                });

                const videoTrack = stream.getVideoTracks()[0];
                videoTrackRef.current = videoTrack;

                // Check if torch is supported
                const capabilities = videoTrack.getCapabilities();
                if (capabilities.torch) {
                    setTorchSupported(true);
                }

            } catch (err) {
                console.error('Camera initialization error:', err);
                setCameraError('Không thể truy cập camera. Vui lòng cho phép quyền truy cập camera.');
            }
        };

        initScanner();

        // ============ CLEANUP ============
        return () => {
            if (html5QrCodeRef.current?.isScanning) {
                html5QrCodeRef.current.stop().catch(err => {
                    console.error('Error stopping scanner:', err);
                });
            }

            // Stop video track
            if (videoTrackRef.current) {
                videoTrackRef.current.stop();
            }
        };
    }, [onScanSuccess]);

    // ============ IMAGE UPLOAD HANDLER ============
    /**
     * Scan QR from uploaded image
     */
    const handleImageUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setError('Vui lòng chọn file ảnh hợp lệ');
            setTimeout(() => setError(''), 3000);
            return;
        }

        try {
            if (html5QrCodeRef.current) {
                const result = await html5QrCodeRef.current.scanFile(file, true);
                console.log('QR Code from image:', result);

                // Show success
                setScanSuccess(true);
                vibrateOnSuccess();

                // Callback
                setTimeout(() => {
                    if (onScanSuccess) {
                        onScanSuccess(result);
                    }
                }, 500);
            }
        } catch (err) {
            console.error('Error scanning image:', err);
            setError('Không tìm thấy mã QR trong ảnh. Vui lòng thử ảnh khác.');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* ============ HEADER ============ */}
            <div
                className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-100"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-between px-4 py-3">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all active:scale-95"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                    </button>
                    <h1 className="text-base font-bold text-gray-900">Quét Mã QR</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            {/* ============ CONTENT ============ */}
            <div className="flex-1 px-4 py-6 flex flex-col items-center pb-24">
                <div className="w-full max-w-sm flex flex-col items-center">

                    {/* Instructions */}
                    <div className="text-center mb-4">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Quét mã QR để tham gia sự kiện và chia sẻ khoảnh khắc cùng mọi người
                        </p>
                    </div>

                    {/* ============ CAMERA SCANNER ============ */}
                    <div className="relative w-full max-w-[280px] mb-6" style={{ aspectRatio: '1/1' }}>
                        {/* Scanner Component */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden bg-black">
                            <div id={qrCodeRegionId} className="w-full h-full"></div>
                        </div>

                        {/* Corner decorations - MoMo style */}
                        <div className="absolute top-3 left-3 w-6 h-6 border-t-4 border-l-4 border-[#ff5722] rounded-tl-xl pointer-events-none"></div>
                        <div className="absolute top-3 right-3 w-6 h-6 border-t-4 border-r-4 border-[#ff5722] rounded-tr-xl pointer-events-none"></div>
                        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-4 border-l-4 border-[#ff5722] rounded-bl-xl pointer-events-none"></div>
                        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-4 border-r-4 border-[#ff5722] rounded-br-xl pointer-events-none"></div>

                        {/* Scanning animation line */}
                        {isScanning && !scanSuccess && (
                            <motion.div
                                className="absolute left-0 right-0 h-0.5 bg-[#ff5722] shadow-lg shadow-orange-500/50"
                                animate={{
                                    top: ['20%', '80%', '20%']
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                            />
                        )}

                        {/* ============ TORCH BUTTON ============ */}
                        {torchSupported && (
                            <button
                                onClick={toggleTorch}
                                className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all active:scale-95 ${isTorchOn
                                    ? 'bg-[#ff5722] shadow-lg shadow-orange-500/50'
                                    : 'bg-white/20 backdrop-blur-sm'
                                    }`}
                            >
                                {isTorchOn ? (
                                    <Zap className="w-6 h-6 text-white" fill="currentColor" />
                                ) : (
                                    <ZapOff className="w-6 h-6 text-white" />
                                )}
                            </button>
                        )}

                        {/* ============ SUCCESS OVERLAY ============ */}
                        <AnimatePresence>
                            {scanSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-green-500/90 rounded-3xl flex items-center justify-center z-20"
                                >
                                    <div className="text-center">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.1, type: "spring" }}
                                        >
                                            <CheckCircle className="w-20 h-20 text-white mx-auto mb-2" />
                                        </motion.div>
                                        <p className="text-white text-lg font-bold">Quét thành công!</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ============ CAMERA ERROR OVERLAY ============ */}
                        {cameraError && (
                            <div className="absolute inset-0 bg-black/80 rounded-3xl flex items-center justify-center p-4 z-10">
                                <div className="text-center">
                                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                                    <p className="text-white text-sm">{cameraError}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Divider */}
                    <div className="w-full flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gray-200"></div>
                        <span className="text-gray-400 text-xs font-medium">HOẶC</span>
                        <div className="flex-1 h-px bg-gray-200"></div>
                    </div>

                    {/* ============ UPLOAD BUTTON ============ */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex items-center justify-center gap-3 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 px-6 py-4 rounded-xl transition-all active:scale-98"
                    >
                        <ImageIcon className="w-6 h-6 text-gray-700" strokeWidth={2} />
                        <span className="text-gray-700 text-base font-medium">Chọn ảnh từ thư viện</span>
                    </button>

                    {/* Hidden file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                    />

                    {/* ============ ERROR MESSAGE ============ */}
                    {error && (
                        <div className="w-full mt-4 flex items-center gap-2 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            <p className="text-red-600 text-sm font-medium">{error}</p>
                        </div>
                    )}

                    {/* ============ TIPS ============ */}
                    <div className="w-full mt-6 bg-orange-50 border border-orange-100 px-4 py-3 rounded-xl">
                        <p className="text-orange-800 text-xs leading-relaxed">
                            💡 <span className="font-semibold">Mẹo:</span> Đảm bảo mã QR nằm trong khung và có đủ ánh sáng.
                            {torchSupported && ' Bật đèn flash nếu thiếu sáng.'}
                        </p>
                    </div>
                </div>
            </div>

            {/* ============ TAB BAR ============ */}
            <TabBar
                activeTab="scan"
                onHomeClick={onHomeClick}
                onCreateEvent={onCreateEvent}
                onScanClick={() => { }}
                onProfileClick={() => window.location.href = '/profile'}
            />
        </div>
    );
};

export default ScanQRScreen;
