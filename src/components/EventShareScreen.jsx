import React, { useState, useRef } from 'react';
import { ChevronLeft, Copy, Download, Check, HelpCircle, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import TabBar from './TabBar';

/**
 * EventShareScreen - Màn hình chia sẻ event với QR code
 *
 * UPDATED v2: Giao diện đơn giản hơn
 * - Nền trắng thống nhất, không tách card
 * - QR code nhỏ hơn để thấy được các button
 * - Instructions trong popup thay vì hiển thị trực tiếp
 * - Tất cả trên 1 màn hình không cần scroll
 */

const EventShareScreen = ({ eventData, onBack, onComplete, onHomeClick, onCreateEvent, onScanClick }) => {
    const [copied, setCopied] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);
    const qrRef = useRef(null);

    // Generate join URL
    const getJoinUrl = () => {
        const shortCode = eventData?.shortCode || 'ghashajds';
        const baseUrl = window.location.origin;
        return `${baseUrl}/join/${shortCode}`;
    };

    const joinUrl = getJoinUrl();
    const displayLink = joinUrl.replace('https://', '').replace('http://', '');

    // Copy link to clipboard
    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(joinUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            const textArea = document.createElement('textarea');
            textArea.value = joinUrl;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } catch (err) {
                console.error('Fallback copy failed:', err);
            }
            document.body.removeChild(textArea);
        }
    };

    // Download QR code as PNG
    const handleDownloadQR = () => {
        try {
            const svg = qrRef.current.querySelector('svg');
            if (!svg) return;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const svgData = new XMLSerializer().serializeToString(svg);
            const img = new Image();

            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);

                canvas.toBlob((blob) => {
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `joysnap-${eventData?.shortCode || 'event'}.png`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                });
            };

            img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
        } catch (error) {
            console.error('Error downloading QR code:', error);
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
                    <h1 className="text-lg font-bold text-gray-900">Chia Sẻ Event</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            {/* CONTENT - Nền trắng thống nhất, responsive */}
            <div className="flex-1 px-6 flex flex-col items-center justify-center pb-24">
                <div className="w-full max-w-sm flex flex-col items-center">

                    {/* Description */}
                    <div className="text-center mb-4">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Mời mọi người tham gia chia sẻ khoảnh khắc cùng bạn bằng mã QR hoặc link dưới đây
                        </p>
                    </div>

                    {/* QR CODE - Responsive size */}
                    <div
                        ref={qrRef}
                        className="mb-4 p-3 bg-white"
                    >
                        <QRCodeSVG
                            value={joinUrl}
                            size={180}
                            level="H"
                            includeMargin={false}
                            bgColor="#ffffff"
                            fgColor="#000000"
                        />
                    </div>

                    {/* Link Display - Compact */}
                    <div className="w-full mb-3 px-3 py-2.5 border border-gray-200 rounded-xl">
                        <p className="text-[#ff5722] text-xs font-medium text-center break-all leading-tight">
                            {displayLink}
                        </p>
                    </div>

                    {/* Action Buttons - Compact */}
                    <div className="flex gap-2.5 w-full mb-3">
                        <button
                            onClick={handleCopyLink}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-xl transition-all active:scale-95"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-4 h-4 text-green-600" />
                                    <span className="text-xs font-medium text-green-600">Đã sao chép</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="w-3.5 h-3.5 text-gray-700" />
                                    <span className="text-xs font-medium text-gray-700">Sao chép</span>
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleDownloadQR}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-xl transition-all active:scale-95"
                        >
                            <Download className="w-3.5 h-3.5 text-gray-700" />
                            <span className="text-xs font-medium text-gray-700">Tải mã</span>
                        </button>
                    </div>

                    {/* Hướng dẫn button - Compact */}
                    <button
                        onClick={() => setShowInstructions(true)}
                        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-xs mb-4 transition-colors"
                    >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Hướng dẫn sử dụng</span>
                    </button>

                    {/* Complete Button */}
                    <button
                        onClick={onComplete}
                        className="w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] active:bg-[#e64a19] text-white font-bold text-base rounded-full shadow-lg shadow-orange-500/30 transition-all active:scale-98"
                    >
                        Hoàn Tất
                    </button>
                </div>
            </div>

            {/* TAB BAR */}
            <TabBar
                onHomeClick={onHomeClick || onComplete}
                onCreateEvent={onCreateEvent}
                onScanClick={onScanClick}
                activeTab="share"
            />

            {/* POPUP HƯỚNG DẪN */}
            {showInstructions && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 relative animate-in fade-in zoom-in duration-200">
                        {/* Close button */}
                        <button
                            onClick={() => setShowInstructions(false)}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </button>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 mb-4 pr-8">
                            Hướng dẫn sử dụng
                        </h3>

                        {/* Instructions */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl">📱</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                        Quét bằng camera thường
                                    </h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">
                                        Mở camera điện thoại, quét mã QR sẽ thấy link và mở trong trình duyệt
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl">⚡</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                        Quét trong app joySnap
                                    </h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">
                                        Tự động chuyển vào event mà không cần mở trình duyệt
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl">🔗</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                        Chia sẻ link
                                    </h4>
                                    <p className="text-gray-600 text-xs leading-relaxed">
                                        Sao chép link và chia sẻ qua tin nhắn, mạng xã hội
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Close button at bottom */}
                        <button
                            onClick={() => setShowInstructions(false)}
                            className="mt-6 w-full py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white font-semibold rounded-xl transition-all"
                        >
                            Đã hiểu
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EventShareScreen;
