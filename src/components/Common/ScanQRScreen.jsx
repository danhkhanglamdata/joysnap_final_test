import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Image as ImageIcon, AlertCircle, Zap, ZapOff, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import heic2any from 'heic2any';
import TabBar from './TabBar';
import { useAuth } from '../../hooks/useAuth';
import AuthRequiredModal from '../Auth/AuthRequiredModal';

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
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    // ============ STATE MANAGEMENT ============
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [error, setError] = useState('');
    const [cameraError, setCameraError] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [isTorchOn, setIsTorchOn] = useState(false);
    const [torchSupported, setTorchSupported] = useState(false);
    const [scanSuccess, setScanSuccess] = useState(false);
    const [isConverting, setIsConverting] = useState(false);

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
        // 1. HÀM FIX LỖI IOS VIDEO CONTROLS
        // Hàm này sẽ theo dõi DOM, khi nào thẻ <video> xuất hiện thì chèn thuộc tính vào ngay lập tức
        const fixIOSVideo = () => {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    mutation.addedNodes.forEach((node) => {
                        if (node.tagName === 'VIDEO') {
                            // BẮT BUỘC PHẢI CÓ CÁC THUỘC TÍNH NÀY CHO IOS
                            node.setAttribute('playsinline', 'true'); // Quan trọng nhất
                            node.setAttribute('webkit-playsinline', 'true');
                            node.setAttribute('muted', 'true');
                            node.setAttribute('autoplay', 'true');

                            // Xóa controls nếu có
                            node.removeAttribute('controls');
                        }
                    });
                });
            });

            const container = document.getElementById(qrCodeRegionId);
            if (container) {
                observer.observe(container, { childList: true, subtree: true });
            }
            return observer;
        };

        let observerInstance = null;

        const initScanner = async () => {
            try {
                // Kích hoạt observer trước khi start camera
                observerInstance = fixIOSVideo();

                html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

                // Enhanced camera configuration - Full screen mode
                // Tính toán kích thước vùng quét dựa trên viewport
                const viewportWidth = Math.min(window.innerWidth - 32, 500); // 32px padding, max 500px
                const qrBoxSize = Math.floor(viewportWidth * 0.85); // 85% viewport width

                const config = {
                    fps: 10, // 10 FPS đủ cho QR scanning
                    qrbox: { width: qrBoxSize, height: qrBoxSize }, // Vùng quét lớn hơn nhiều
                    aspectRatio: 1.0,
                    // Disable default UI (we have custom UI)
                    disableFlip: false,
                    videoConstraints: {
                        facingMode: "environment", // Camera sau
                        // Auto-focus for better scanning
                        focusMode: "continuous",
                        // Optimal resolution for QR scanning - Full HD
                        width: { ideal: 1920 },
                        height: { ideal: 1080 }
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

        // Gọi hàm init (Delay nhẹ 1 chút để DOM kịp mount)
        setTimeout(initScanner, 100);

        // ============ CLEANUP ============
        return () => {
            // Ngắt observer
            if (observerInstance) {
                observerInstance.disconnect();
            }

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
     * AUTO-CONVERTS HEIC/HEIF (iPhone) TO JPEG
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

        let fileToScan = file;

        try {
            // ============ HEIC/HEIF CONVERSION (iPhone Compatibility) ============
            const isHEIC = file.type === 'image/heic' ||
                file.type === 'image/heif' ||
                file.name.toLowerCase().endsWith('.heic') ||
                file.name.toLowerCase().endsWith('.heif');

            if (isHEIC) {
                setIsConverting(true);
                setError('Đang chuyển đổi ảnh HEIC từ iPhone...');

                try {
                    // Convert HEIC to JPEG
                    const convertedBlob = await heic2any({
                        blob: file,
                        toType: 'image/jpeg',
                        quality: 0.9
                    });

                    // heic2any can return array or single blob
                    const jpegBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;

                    // Create new File from converted blob
                    fileToScan = new File([jpegBlob], file.name.replace(/\.heic$/i, '.jpg'), {
                        type: 'image/jpeg',
                        lastModified: Date.now()
                    });

                    setError(''); // Clear converting message
                } catch (conversionError) {
                    console.error('HEIC conversion error:', conversionError);
                    setError('Không thể chuyển đổi ảnh HEIC. Vui lòng chụp lại bằng chế độ tương thích.');
                    setIsConverting(false);
                    setTimeout(() => setError(''), 4000);
                    return;
                } finally {
                    setIsConverting(false);
                }
            }

            // ============ SCAN QR CODE ============
            if (html5QrCodeRef.current) {
                const result = await html5QrCodeRef.current.scanFile(fileToScan, true);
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
            {/* Hide native iOS/Safari video controls & html5-qrcode overlays */}
            <style>{`
                /* Ẩn thanh điều khiển video mặc định trên iOS/Safari */
                #${qrCodeRegionId} video::-webkit-media-controls,
                #${qrCodeRegionId} video::-webkit-media-controls-start-playback-button {
                    display: none !important;
                    -webkit-appearance: none !important;
                }

                /* Ẩn các overlay mặc định của html5-qrcode */
                #${qrCodeRegionId} > div:first-child > div {
                    border: none !important;
                    display: none !important;
                }

                /* Ẩn tất cả các overlay khác từ html5-qrcode */
                #${qrCodeRegionId} > div:first-child > div > div {
                    display: none !important;
                }

                /* Ẩn toàn bộ wrapper nếu cần */
                #${qrCodeRegionId} > div {
                    display: none !important;
                }

                /* Chỉ hiển thị video */
                #${qrCodeRegionId} video {
                    display: block !important;
                    object-fit: cover !important;
                    border-radius: 24px;
                }

                /* Ẩn tất cả border và shadow của các element con */
                #${qrCodeRegionId} * {
                    border: none !important;
                    box-shadow: none !important;
                }
            `}</style>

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
                    <div className="text-center mb-3">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Quét mã QR để tham gia sự kiện và chia sẻ khoảnh khắc cùng mọi người
                        </p>
                    </div>

                    {/* ============ CAMERA SCANNER - FULL SCREEN MODE ============ */}
                    <div className="relative w-full mb-4" style={{ aspectRatio: '1/1', maxWidth: '300px' }}>
                        {/* Scanner Component */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden bg-black">
                            <div id={qrCodeRegionId} className="w-full h-full"></div>
                        </div>

                        {/* Corner decorations - Zalo/MoMo style - Lớn hơn và rõ hơn */}
                        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-[#ff5722] rounded-tl-2xl pointer-events-none"></div>
                        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-[#ff5722] rounded-tr-2xl pointer-events-none"></div>
                        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-[#ff5722] rounded-bl-2xl pointer-events-none"></div>
                        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-[#ff5722] rounded-br-2xl pointer-events-none"></div>

                        {/* Scanning animation line - Rộng hơn cho full screen */}
                        {isScanning && !scanSuccess && (
                            <motion.div
                                className="absolute left-[10%] right-[10%] h-1 bg-[#ff5722] shadow-lg shadow-orange-500/50 rounded-full"
                                animate={{
                                    top: ['15%', '85%', '15%']
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                        )}

                        {/* ============ TORCH BUTTON - Vị trí phù hợp với full screen ============ */}
                        {torchSupported && (
                            <button
                                onClick={toggleTorch}
                                className={`absolute bottom-8 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 z-30 ${isTorchOn
                                    ? 'bg-[#ff5722] shadow-lg shadow-orange-500/50'
                                    : 'bg-white/20 backdrop-blur-sm'
                                    }`}
                            >
                                {isTorchOn ? (
                                    <Zap className="w-7 h-7 text-white" fill="currentColor" />
                                ) : (
                                    <ZapOff className="w-7 h-7 text-white" />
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
                    <div className="w-full flex items-center gap-4 mb-3">
                        <div className="flex-1 h-px bg-gray-200"></div>
                        <span className="text-gray-400 text-xs font-medium">HOẶC</span>
                        <div className="flex-1 h-px bg-gray-200"></div>
                    </div>

                    {/* ============ UPLOAD BUTTON ============ */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isConverting}
                        className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl transition-all ${isConverting
                            ? 'bg-gray-200 cursor-not-allowed'
                            : 'bg-gray-100 hover:bg-gray-200 active:bg-gray-200 active:scale-98'
                            }`}
                    >
                        <ImageIcon className="w-6 h-6 text-gray-600" strokeWidth={2} />
                        <span className="text-gray-600 text-base font-medium">
                            {isConverting ? 'Đang xử lý...' : 'Chọn ảnh QR từ thư viện'}
                        </span>
                    </button>

                    {/* Hidden file input - Accepts all image formats including HEIC */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,.heic,.heif"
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

                </div>
            </div>

            {/* ============ TAB BAR ============ */}
            <TabBar
                activeTab="scan"
                onHomeClick={() => {
                    if (!isAuthenticated) {
                        navigate('/guest/home');
                    } else {
                        onHomeClick();
                    }
                }}
                onCreateEvent={() => {
                    if (!isAuthenticated) {
                        setShowAuthModal(true);
                    } else {
                        onCreateEvent();
                    }
                }}
                onScanClick={() => { }}
                onProfileClick={() => {
                    if (!isAuthenticated) {
                        setShowAuthModal(true);
                    } else {
                        navigate('/profile');
                    }
                }}
            />

            {/* Auth Modal for Guests */}
            <AuthRequiredModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
            />
        </div>
    );
};

export default ScanQRScreen;
