import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Camera, Image as ImageIcon, AlertCircle } from 'lucide-react';
import TabBar from './TabBar';

/**
 * ScanQRScreen - Màn hình quét mã QR để tham gia event
 * Tính năng:
 * - Quét QR bằng camera (placeholder - cần library như react-qr-reader)
 * - Upload ảnh QR từ thư viện
 * - Hướng dẫn sử dụng
 */
const ScanQRScreen = ({ onBack, onScanSuccess, onHomeClick, onCreateEvent }) => {
    const [isScanning, setIsScanning] = useState(true); // Bật camera ngay từ đầu
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    // TODO: Backend integration - Xử lý kết quả scan
    const handleScanResult = (result) => {
        console.log('QR Code scanned:', result);
        // Giả lập xử lý thành công
        if (onScanSuccess) {
            onScanSuccess(result);
        }
    };

    // Tự động bật camera khi component mount
    useEffect(() => {
        setIsScanning(true);
        // TODO: Implement camera scanning với library như react-qr-reader
        // Tạm thời giả lập sau 3s
        const timer = setTimeout(() => {
            const mockQRData = 'https://joysnap.app/join/abc123';
            handleScanResult(mockQRData);
            setIsScanning(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    // Xử lý chọn ảnh từ thư viện
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Kiểm tra file type
        if (!file.type.startsWith('image/')) {
            setError('Vui lòng chọn file ảnh hợp lệ');
            setTimeout(() => setError(''), 3000);
            return;
        }

        // TODO: Backend integration - Decode QR từ ảnh
        // Tạm thời giả lập thành công
        const mockQRData = 'https://joysnap.app/join/abc123';
        handleScanResult(mockQRData);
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
                    <div className="text-center mb-6">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Quét mã QR để tham gia sự kiện và chia sẻ khoảnh khắc cùng mọi người
                        </p>
                    </div>

                    {/* Camera Viewfinder - Khung quét QR */}
                    <div className="relative w-full max-w-[280px] mb-6" style={{ aspectRatio: '1/1' }}>
                        {/* Background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl"></div>

                        {/* Scanning frame */}
                        <div className="absolute inset-4 border-4 border-[#ff5722] rounded-2xl flex items-center justify-center">
                            {isScanning ? (
                                <div className="flex flex-col items-center gap-3">
                                    <div className="w-16 h-16 border-4 border-[#ff5722] border-t-transparent rounded-full animate-spin"></div>
                                    <p className="text-[#ff5722] text-sm font-medium">Đang quét...</p>
                                </div>
                            ) : (
                                <button
                                    onClick={handleStartCamera}
                                    className="flex flex-col items-center gap-3 hover:scale-105 transition-transform active:scale-95"
                                >
                                    <div className="w-20 h-20 bg-[#ff5722] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30">
                                        <Camera className="w-10 h-10 text-white" strokeWidth={2} />
                                    </div>
                                    <p className="text-gray-700 text-sm font-medium">Bấm để quét</p>
                                </button>
                            )}
                        </div>

                        {/* Corner decorations */}
                        <div className="absolute top-3 left-3 w-6 h-6 border-t-4 border-l-4 border-[#ff5722] rounded-tl-xl"></div>
                        <div className="absolute top-3 right-3 w-6 h-6 border-t-4 border-r-4 border-[#ff5722] rounded-tr-xl"></div>
                        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-4 border-l-4 border-[#ff5722] rounded-bl-xl"></div>
                        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-4 border-r-4 border-[#ff5722] rounded-br-xl"></div>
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
