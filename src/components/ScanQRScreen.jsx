import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';
import TabBar from './TabBar';

/**
 * ScanQRScreen - Màn hình quét mã QR để tham gia event
 * Tính năng:
 * - Quét QR bằng camera (sử dụng html5-qrcode)
 * - Upload ảnh QR từ thư viện
 * - Hướng dẫn sử dụng
 */
const ScanQRScreen = ({ onBack, onScanSuccess, onHomeClick, onCreateEvent }) => {
    const [error, setError] = useState('');
    const [cameraError, setCameraError] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const fileInputRef = useRef(null);
    const html5QrCodeRef = useRef(null);
    const qrCodeRegionId = "qr-reader";

    // Initialize camera scanner
    useEffect(() => {
        const initScanner = async () => {
            try {
                html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

                const config = {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0
                };

                await html5QrCodeRef.current.start(
                    { facingMode: "environment" }, // Camera sau
                    config,
                    (decodedText) => {
                        // Success callback - QR code scanned
                        console.log('QR Code scanned:', decodedText);

                        // Stop scanner
                        if (html5QrCodeRef.current?.isScanning) {
                            html5QrCodeRef.current.stop().then(() => {
                                setIsScanning(false);
                            });
                        }

                        // TODO: Backend integration - Validate QR code
                        if (onScanSuccess) {
                            onScanSuccess(decodedText);
                        }
                    },
                    (errorMessage) => {
                        // Error callback - usually just "QR code not found"
                        // We don't show this to user as it's expected during scanning
                    }
                );

                setIsScanning(true);
                setCameraError('');
            } catch (err) {
                console.error('Camera initialization error:', err);
                setCameraError('Không thể truy cập camera. Vui lòng cho phép quyền truy cập camera.');
            }
        };

        initScanner();

        // Cleanup on unmount
        return () => {
            if (html5QrCodeRef.current?.isScanning) {
                html5QrCodeRef.current.stop().catch(err => {
                    console.error('Error stopping scanner:', err);
                });
            }
        };
    }, [onScanSuccess]);

    // Xử lý chọn ảnh từ thư viện
    const handleImageUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Kiểm tra file type
        if (!file.type.startsWith('image/')) {
            setError('Vui lòng chọn file ảnh hợp lệ');
            setTimeout(() => setError(''), 3000);
            return;
        }

        try {
            if (html5QrCodeRef.current) {
                const result = await html5QrCodeRef.current.scanFile(file, true);
                console.log('QR Code from image:', result);

                // TODO: Backend integration - Validate QR code
                if (onScanSuccess) {
                    onScanSuccess(result);
                }
            }
        } catch (err) {
            console.error('Error scanning image:', err);
            setError('Không tìm thấy mã QR trong ảnh. Vui lòng thử ảnh khác.');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* HEADER */}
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

            {/* CONTENT */}
            <div className="flex-1 px-4 py-6 flex flex-col items-center pb-24">
                <div className="w-full max-w-sm flex flex-col items-center">

                    {/* Hướng dẫn */}
                    <div className="text-center mb-4">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Quét mã QR để tham gia sự kiện và chia sẻ khoảnh khắc cùng mọi người
                        </p>
                    </div>

                    {/* Camera Scanner */}
                    <div className="relative w-full max-w-[280px] mb-6" style={{ aspectRatio: '1/1' }}>
                        {/* Scanner Component */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden bg-black">
                            <div id={qrCodeRegionId} className="w-full h-full"></div>
                        </div>

                        {/* Corner decorations */}
                        <div className="absolute top-3 left-3 w-6 h-6 border-t-4 border-l-4 border-[#ff5722] rounded-tl-xl pointer-events-none"></div>
                        <div className="absolute top-3 right-3 w-6 h-6 border-t-4 border-r-4 border-[#ff5722] rounded-tr-xl pointer-events-none"></div>
                        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-4 border-l-4 border-[#ff5722] rounded-bl-xl pointer-events-none"></div>
                        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-4 border-r-4 border-[#ff5722] rounded-br-xl pointer-events-none"></div>

                        {/* Camera Error Overlay */}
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

                    {/* Upload from gallery button - Giống Momo */}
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

                    {/* Error message */}
                    {error && (
                        <div className="w-full mt-4 flex items-center gap-2 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            <p className="text-red-600 text-sm font-medium">{error}</p>
                        </div>
                    )}

                    {/* Tips */}
                    <div className="w-full mt-6 bg-orange-50 border border-orange-100 px-4 py-3 rounded-xl">
                        <p className="text-orange-800 text-xs leading-relaxed">
                            💡 <span className="font-semibold">Mẹo:</span> Đảm bảo mã QR nằm trong khung và có đủ ánh sáng để quét tốt nhất
                        </p>
                    </div>
                </div>
            </div>

            {/* TAB BAR */}
            <TabBar
                activeTab="scan"
                onHomeClick={onHomeClick}
                onCreateEvent={onCreateEvent}
            />
        </div>
    );
};

export default ScanQRScreen;
