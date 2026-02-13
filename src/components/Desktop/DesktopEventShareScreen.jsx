import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Copy, Download, Check, HelpCircle, X, Loader2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { getEventDetails } from '../../services/eventService';

/**
 * DesktopEventShareScreen - Desktop version of Event Share screen
 * Shows QR code, link, and access code (for private events) after event creation
 * Adapted from mobile EventShareScreen.jsx for desktop modal
 */
const DesktopEventShareScreen = ({ eventData: initialEventData, onComplete, onBack }) => {
    const [eventData, setEventData] = useState(initialEventData);
    const [isLoading, setIsLoading] = useState(!initialEventData?.password && !initialEventData?.accessCode);
    const [copied, setCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);
    const qrRef = useRef(null);

    // Fetch event details on mount if we don't have the full data (like access code)
    useEffect(() => {
        const fetchDetails = async () => {
            if (!eventData?.eventId && !initialEventData?.eventId) return;
            const eventId = eventData?.eventId || initialEventData?.eventId;

            // If we already have the password/accessCode, no need to fetch
            if (eventData?.password || eventData?.accessCode) {
                setIsLoading(false);
                return;
            }

            try {
                const response = await getEventDetails(eventId);
                if (response.success) {
                    setEventData(response.event);
                }
            } catch (err) {
                console.error('Failed to fetch event details for share screen:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDetails();
    }, [initialEventData]);

    // Check if event is private (standardize to 'password' matching backend/mobile)
    const isPrivate = eventData?.isPrivate || eventData?.privacy === 'private';
    const accessCode = eventData?.password || eventData?.accessCode;

    // Generate join URL
    const getJoinUrl = () => {
        if (!eventData) return '';
        const baseUrl = window.location.origin;
        const shortCode = eventData?.eventId || eventData?.shortCode || 'NEW_EVENT';
        let url = `${baseUrl}/join/${shortCode}`;
        return url;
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
                    link.download = `Joysnap-${eventData?.shortCode || 'event'}.png`;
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

    // Copy access code to clipboard
    const handleCopyCode = async () => {
        if (!accessCode) return;

        try {
            await navigator.clipboard.writeText(accessCode);
            setCodeCopied(true);
            setTimeout(() => setCodeCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy code:', err);
            const textArea = document.createElement('textarea');
            textArea.value = accessCode;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                setCodeCopied(true);
                setTimeout(() => setCodeCopied(false), 2000);
            } catch (err) {
                console.error('Fallback copy failed:', err);
            }
            document.body.removeChild(textArea);
        }
    };


    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center bg-white min-h-[400px]">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-[#ff5722] animate-spin" />
                    <p className="text-gray-500 font-medium">Đang tải thông tin chia sẻ...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            {/* Header with Close Button */}
            <div className="flex-shrink-0 border-b border-gray-100 bg-white">
                <div className="flex items-center justify-center relative px-6 py-4">
                    <h1 className="text-xl font-bold text-gray-900">Chia Sẻ Sự Kiện</h1>
                    <button
                        onClick={onComplete}
                        className="absolute right-6 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center">
                <div className="max-w-md w-full flex flex-col items-center">
                    {/* QR CODE */}
                    <div
                        ref={qrRef}
                        className="mb-6 p-6 bg-white rounded-3xl shadow-sm border border-gray-100 flex justify-center"
                    >
                        <QRCodeSVG
                            value={joinUrl}
                            size={200}
                            level="H"
                            includeMargin={false}
                            bgColor="#ffffff"
                            fgColor="#000000"
                        />
                    </div>

                    {/* Link Display */}
                    <div className="w-full mb-6 px-4 py-4 border border-gray-200 rounded-2xl bg-gray-50 group hover:border-orange-200 transition-colors cursor-pointer" onClick={handleCopyLink}>
                        <p className="text-[#ff5722] text-sm font-bold text-center break-all">
                            {displayLink}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 w-full mb-6">
                        <button
                            onClick={handleCopyLink}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-200 rounded-2xl transition-all active:scale-95"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-5 h-5 text-green-600" />
                                    <span className="text-sm font-bold text-green-600">Đã sao chép</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="w-4 h-4 text-gray-600" />
                                    <span className="text-sm font-bold text-gray-600">Sao chép link</span>
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleDownloadQR}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-200 rounded-2xl transition-all active:scale-95"
                        >
                            <Download className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-bold text-gray-600">Tải mã QR</span>
                        </button>
                    </div>

                    {/* ACCESS CODE SECTION (if private) */}
                    {isPrivate && accessCode && (
                        <div className="w-full">
                            <div className="border border-orange-200 bg-orange-50/50 rounded-2xl p-6 text-center">
                                <p className="text-[#ff5722] text-xs font-bold mb-3 uppercase tracking-widest">
                                    Mã Sự Kiện Riêng Tư
                                </p>
                                <div className="flex items-center justify-center gap-4 mb-3">
                                    <span className="text-3xl font-black text-gray-900 tracking-[0.3em] font-mono">
                                        {accessCode}
                                    </span>
                                    <button
                                        onClick={handleCopyCode}
                                        className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all"
                                    >
                                        {codeCopied ? (
                                            <Check className="w-5 h-5 text-green-600" />
                                        ) : (
                                            <Copy className="w-5 h-5 text-gray-600" />
                                        )}
                                    </button>
                                </div>
                                <p className="text-gray-500 text-xs">
                                    Người tham gia cần nhập mã này sau khi quét QR
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DesktopEventShareScreen;
