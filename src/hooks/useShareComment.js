import { useState, useEffect } from 'react';
import { generateVideoThumbnail, flipImageFile, processImageFile } from '../utils/fileUtils';
import { uploadMedia, createComment } from '../services/eventService';

export const useShareComment = (eventData, navigate, isHost = false, editComment = null) => {
    // ============ STATE ============
    const [mode, setMode] = useState(editComment?.user?.name === 'Người ẩn danh' ? 'anonymous' : 'profile');
    const [visibility, setVisibility] = useState(editComment?.visibility || 'public');
    const [message, setMessage] = useState(editComment?.content || '');
    const [error, setError] = useState('');
    const [mediaFile, setMediaFile] = useState(editComment?.mediaUrl ? {
        type: editComment.type.includes('gif') ? 'gif' : (editComment.type.includes('video') ? 'video' : 'image'),
        preview: editComment.mediaUrl,
        // Mocking file object mostly for preview, actual file content isn't recoverable from URL easily
        // We assume user removes and re-uploads if they want to change media
        isExisting: true
    } : null);
    const [isFlipped, setIsFlipped] = useState(false);

    // UI States
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showGifPicker, setShowGifPicker] = useState(false);

    /**
     * Cleanup Object URLs on unmount
     */
    useEffect(() => {
        return () => {
            // Only revoke if it's a blob url (newly uploaded)
            if (mediaFile?.preview && mediaFile.preview.startsWith('blob:')) {
                URL.revokeObjectURL(mediaFile.preview);
            }
        };
    }, [mediaFile]);


    // ============ HANDLERS ============

    const handleFileSelect = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        let processedFile = file;

        // ===== XỬ LÝ ẢNH: JPEG + RESIZE (Giống Twitter) =====
        if (type === 'image') {
            processedFile = await processImageFile(file);
        }

        let preview;
        if (type === 'video') {
            preview = await generateVideoThumbnail(processedFile);
        } else {
            preview = URL.createObjectURL(processedFile);
        }

        const tempMediaFile = {
            file: processedFile,
            type,
            preview,
            name: processedFile.name,
            isUploading: true,
            mediaId: null
        };

        setMediaFile(tempMediaFile);
        setIsFlipped(false);
        setShowMediaSheet(false);

        // Reset input value
        e.target.value = '';

        // ===== UPLOAD CHỖ NÀY LUÔN =====
        try {
            const uploadResult = await uploadMedia([processedFile]);
            if (uploadResult.success && uploadResult.media.length > 0) {
                setMediaFile(prev => ({
                    ...prev,
                    isUploading: false,
                    mediaId: uploadResult.media[0].id
                }));
            }
        } catch (err) {
            console.error('Upload error:', err);
            setMediaFile(prev => ({
                ...prev,
                isUploading: false,
                error: 'Upload failed'
            }));
        }
    };

    // Removed handleCapture - no longer using CameraModal

    const handleGifSelect = (gif) => {
        const gifUrl = gif.images.original.url;
        setMediaFile({
            type: 'gif',
            preview: gifUrl,
            id: gif.id,
            name: 'funny.gif'
        });
        setIsFlipped(false);
        setShowGifPicker(false);
    };

    const handleRemoveMedia = () => {
        if (mediaFile?.preview && !mediaFile.type.includes('gif') && !mediaFile.isExisting) {
            URL.revokeObjectURL(mediaFile.preview);
        }
        setMediaFile(null);
        setIsFlipped(false);
    };

    const handleSubmit = async () => {
        if (!mediaFile && !message.trim()) {
            setError('Bạn hãy nhập nội dung hoặc chọn hình ảnh/video nhé');
            return;
        }

        if (mediaFile?.isUploading) {
            alert('Vui lòng đợi quá trình upload ảnh/video hoàn tất!');
            return;
        }

        setError('');

        try {
            let mediaId = mediaFile?.mediaId || null;

            // Handle Flip (If flipped, we need to upload the flipped version)
            // Note: This is a backup in case the immediate upload of flipped version is missing
            if (mediaFile && mediaFile.type === 'image' && isFlipped && !mediaFile.isExisting) {
                try {
                    const flippedFile = await flipImageFile(mediaFile.file);
                    const uploadResult = await uploadMedia([flippedFile]);
                    if (uploadResult.success && uploadResult.media.length > 0) {
                        mediaId = uploadResult.media[0].id;
                    }
                } catch (err) {
                    console.error("Error uploading flipped image:", err);
                }
            }

            // Create comment via API
            const commentPayload = {
                content: message || '',
                eventId: eventData?.eventId || eventData?.id,
                isAnonymous: mode === 'anonymous',
                media: mediaId,
                isPrivate: visibility === 'host-only'
            };

            const result = await createComment(commentPayload);

            if (result.success) {
                // Build comment data for UI (mock format for now)
                const commentData = {
                    id: editComment ? editComment.id : Date.now(),
                    content: message,
                    type: mediaFile ? (mediaFile.type === 'video' ? 'video_text' : (mediaFile.type === 'gif' ? 'gif_text' : 'image_text')) : 'text',
                    mediaUrl: mediaFile ? mediaFile.preview : null,
                    user: {
                        name: mode === 'anonymous' ? 'Người ẩn danh' : 'Tôi',
                        avatar: mode === 'anonymous' ? 'https://i.pravatar.cc/150?img=0' : 'https://i.pravatar.cc/150?img=99'
                    },
                    visibility,
                    isMine: true,
                    timestamp: editComment ? editComment.timestamp : new Date().toISOString()
                };

                // Refine type if no text
                if (!message && mediaFile) {
                    commentData.type = mediaFile.type === 'video' ? 'video' : (mediaFile.type === 'gif' ? 'gif' : 'image');
                }

                // IF HOST OR EDITING -> SKIP THANKS REVEAL
                if (isHost || editComment) {
                    const eventId = eventData?.eventId || eventData?.id;
                    navigate(`/event/${eventId}/comments`, {
                        state: {
                            [editComment ? 'updatedComment' : 'newComment']: commentData,
                            event: eventData
                        },
                        replace: true
                    });
                    return;
                }

                // IF GUEST -> SHOW THANKS REVEAL
                const mockThanksCard = eventData?.thanksCard || {
                    template: {
                        id: 'hoamai',
                        name: 'Hoa Mai',
                        front: '/thankscard-front.png',
                        back: '/thankscard-template.png'
                    },
                    message: 'Cảm ơn bạn đã tham gia sự kiện và chia sẻ những khoảnh khắc tuyệt vời này! ❤️',
                    imagePreview: eventData?.authorAvatar || 'https://i.pravatar.cc/150?img=12'
                };

                // Navigate to Thanks Reveal first
                const targetId = eventData?.eventId || eventData?.id;
                navigate(`/event/${targetId}/thanks/reveal`, {
                    state: {
                        eventId: targetId,
                        eventData: eventData,
                        nextPath: `/event/${targetId}/comments`,
                        nextState: { newComment: commentData, event: eventData }
                    },
                    replace: true
                });
            }
        } catch (err) {
            console.error('Create comment error:', err);
            setError('Không thể tạo bình luận. Vui lòng thử lại.');
        }
    };

    return {
        // State
        mode, setMode,
        visibility, setVisibility,
        message, setMessage,
        error, setError,
        mediaFile,
        isFlipped, setIsFlipped,

        // UI State
        showMediaSheet, setShowMediaSheet,
        showGifPicker, setShowGifPicker,

        // Handlers
        handleFileSelect,
        handleGifSelect,
        handleRemoveMedia,
        handleSubmit
    };
};
