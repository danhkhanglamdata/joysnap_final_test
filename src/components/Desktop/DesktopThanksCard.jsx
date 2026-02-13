import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ImagePlus, X, Loader2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { getThanksCardBackgrounds, uploadMedia, createThanksCard } from '../../services/eventService';

/**
 * DesktopThanksCard - Màn hình tạo thiệp cảm ơn (Adapted for Desktop Modal)
 * Based on src/components/Event/ThanksCard.jsx
 * Uses REAL APIs: getThanksCardBackgrounds, uploadMedia, createThanksCard
 */
const DesktopThanksCard = ({ eventId: propEventId, onSubmit, onSkip, onBack }) => {
    const params = useParams();
    const eventId = propEventId || params.eventId;

    const [selectedImage, setSelectedImage] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [templates, setTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const MAX_CHARS = 200;
    const imageInputRef = useRef(null);

    // Fetch background templates from API on mount
    useEffect(() => {
        const fetchBackgrounds = async () => {
            try {
                const response = await getThanksCardBackgrounds();
                const apiTemplates = response.backgrounds.map((bg) => ({
                    id: bg.id.toString(),
                    name: bg.originalName.replace(/thankscard_|\.(png|jpg|jpeg)$/gi, '').replace(/_/g, ' '),
                    back: bg.url,
                    front: bg.url,
                    layout: 'dynamic'
                }));

                setTemplates(apiTemplates);
                if (apiTemplates.length > 0) {
                    setSelectedTemplate(apiTemplates[0]);
                }
            } catch (error) {
                console.error('Failed to fetch backgrounds:', error);
                setTemplates([]);
            } finally {
                setIsLoadingTemplates(false);
            }
        };

        fetchBackgrounds();
    }, []);

    const handleImageSelect = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (selectedImage) {
            setError('Chỉ được chọn 1 ảnh duy nhất!');
            setTimeout(() => setError(''), 2000);
            return;
        }

        const preview = URL.createObjectURL(file);
        setSelectedImage({
            file,
            preview,
            isUploading: true,
            mediaId: null
        });

        // Upload immediately (same pattern as Mobile ThanksCard)
        try {
            const uploadRes = await uploadMedia([file]);
            if (uploadRes.success && uploadRes.media.length > 0) {
                setSelectedImage(prev => prev ? {
                    ...prev,
                    isUploading: false,
                    mediaId: uploadRes.media[0].id
                } : null);
            }
        } catch (err) {
            console.error('Upload error:', err);
            setSelectedImage(prev => prev ? {
                ...prev,
                isUploading: false,
                error: 'Upload failed'
            } : null);
        }
    };

    const handleRemoveImage = () => {
        if (selectedImage) {
            URL.revokeObjectURL(selectedImage.preview);
            setSelectedImage(null);
        }
    };

    const handleSubmit = async () => {
        if (!message.trim()) {
            setError('Vui lòng nhập lời cảm ơn để gửi thiệp');
            return;
        }

        if (!eventId) {
            setError('Không tìm thấy event ID');
            return;
        }

        if (!selectedTemplate) {
            setError('Vui lòng chọn mẫu thiệp');
            return;
        }

        if (selectedImage?.isUploading) {
            setError('Vui lòng đợi quá trình upload ảnh hoàn tất!');
            return;
        }

        setIsSubmitting(true);
        try {
            let mediaId = selectedImage?.mediaId || null;

            const thanksCardData = {
                mediaId: mediaId,
                content: message,
                eventId: eventId,
                backgroundMediaId: isNaN(parseInt(selectedTemplate.id)) ? null : parseInt(selectedTemplate.id)
            };

            const result = await createThanksCard(thanksCardData);

            if (result.success) {
                document.activeElement?.blur();
                onSubmit && onSubmit({
                    thanksCard: result.thanksCard || result.data,
                    eventId: eventId
                });
            } else {
                setError(result.error || 'Không thể tạo thiệp. Vui lòng thử lại.');
            }
        } catch (err) {
            console.error('Create thanks card error:', err);
            setError('Không thể tạo thiệp. Vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const canSubmit = message.trim().length > 0 && !isSubmitting;

    const cardStyle = { minHeight: selectedImage ? 'auto' : '320px' };

    return (
        <div className="h-full w-full bg-white flex flex-col relative">
            {/* HEADER */}
            <div className="flex-shrink-0 border-b border-gray-100 bg-white">
                <div className="flex items-center justify-between px-6 py-4">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        <span className="font-semibold">Quay lại</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">Tạo Thiệp Cảm Ơn</h1>
                    <button
                        onClick={onSkip}
                        className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
                    >
                        Bỏ qua
                    </button>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col items-center">
                <p className="text-gray-500 text-[13px] mb-4 text-center px-4 leading-relaxed">
                    Thiệp cảm ơn sẽ được gửi tới người tham gia chia sẻ khoảnh khắc với bạn
                </p>

                {isLoadingTemplates ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-[#ff5722]" />
                    </div>
                ) : (
                    <div className="w-full max-w-sm flex flex-col items-center">
                        {/* CARD PREVIEW */}
                        {selectedTemplate && (
                            <div
                                className="relative w-[340px] rounded-3xl shadow-xl mb-4 transition-all duration-300"
                                style={cardStyle}
                            >
                                {/* Frame */}
                                <img
                                    src={selectedTemplate.back}
                                    alt="Card Template"
                                    className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
                                    style={{ objectFit: 'stretch', zIndex: 10 }}
                                />

                                {/* Content */}
                                <div className="relative w-full h-full z-20 flex flex-col p-8">
                                    <div className="w-full h-full flex flex-col items-center justify-start bg-white/95 rounded-2xl overflow-hidden px-4 py-4 shadow-sm">
                                        {/* Image */}
                                        {selectedImage && (
                                            <div className="w-full min-h-[128px] h-auto mb-4 rounded-xl overflow-hidden shadow-sm relative group bg-gray-50 border border-gray-100 flex items-center justify-center">
                                                <img
                                                    src={selectedImage.preview}
                                                    alt="Selected"
                                                    className="max-w-full h-auto object-contain"
                                                />
                                                {selectedImage.isUploading && (
                                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                                        <Loader2 className="w-6 h-6 text-white animate-spin" />
                                                    </div>
                                                )}
                                                <button
                                                    onClick={handleRemoveImage}
                                                    className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                                                >
                                                    <X className="w-3.5 h-3.5 text-white" />
                                                </button>
                                            </div>
                                        )}

                                        {/* Add image button */}
                                        {!selectedImage && (
                                            <div className="absolute top-8 right-8 z-30">
                                                <button
                                                    onClick={() => imageInputRef.current?.click()}
                                                    className="p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-md border border-gray-100"
                                                    title="Thêm ảnh"
                                                >
                                                    <ImagePlus className="w-4 h-4 text-orange-500" />
                                                </button>
                                            </div>
                                        )}

                                        {/* Message */}
                                        <div className="w-full flex-1 flex flex-col min-h-[150px]">
                                            <textarea
                                                value={message}
                                                onChange={(e) => {
                                                    const text = e.target.value;
                                                    if (text.length <= MAX_CHARS) setMessage(text);
                                                    if (e.target.scrollHeight > e.target.clientHeight) {
                                                        e.target.style.height = 'auto';
                                                        e.target.style.height = e.target.scrollHeight + 'px';
                                                    }
                                                }}
                                                onFocus={() => setIsInputFocused(true)}
                                                onBlur={() => setIsInputFocused(false)}
                                                placeholder="Viết lời chúc..."
                                                className={`w-full h-full bg-transparent text-center font-sans text-gray-900 placeholder-gray-400 resize-none focus:outline-none overflow-hidden ${selectedImage ? 'text-sm' : 'text-lg leading-relaxed'}`}
                                            />
                                        </div>
                                        <div className="w-full text-right mt-1 shrink-0">
                                            <span className={`text-[10px] ${message.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-400'}`}>
                                                {message.length}/{MAX_CHARS}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TEMPLATE SELECTOR */}
                        <div className="w-full mb-6">
                            <h3 className="text-xs font-semibold text-gray-500 mb-2.5 text-center">Chọn Mẫu Thiệp</h3>
                            <div className="flex gap-3 overflow-x-auto pb-4 justify-center px-4 scrollbar-hide">
                                {templates.map((template) => (
                                    <button
                                        key={template.id}
                                        onClick={() => setSelectedTemplate(template)}
                                        className={`flex-shrink-0 w-12 h-20 rounded-lg overflow-hidden border-2 transition-all relative ${selectedTemplate?.id === template.id
                                            ? 'border-[#ff5722] shadow-md ring-2 ring-orange-100 scale-105'
                                            : 'border-gray-200 hover:border-gray-300 opacity-80 hover:opacity-100'
                                            }`}
                                    >
                                        <img
                                            src={template.back}
                                            alt={template.name}
                                            className="absolute top-0 left-0 w-[300%] h-[300%] max-w-none object-cover object-left-top"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm font-medium mb-4">{error}</p>}

                        <button
                            onClick={handleSubmit}
                            disabled={!canSubmit}
                            className={`w-full max-w-[280px] py-3 font-bold text-base rounded-full shadow-lg transition-all transform hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-2 mb-4 ${canSubmit
                                ? 'bg-[#ff5722] hover:bg-[#f4511e] text-white shadow-orange-500/25'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                            {isSubmitting ? 'Đang gửi...' : 'Hoàn tất & Gửi'}
                        </button>
                    </div>
                )}
            </div>

            <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
            />
        </div>
    );
};

export default DesktopThanksCard;
