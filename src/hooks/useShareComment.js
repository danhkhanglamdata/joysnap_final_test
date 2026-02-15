import { useState, useEffect } from 'react';
import { generateVideoThumbnail, flipImageFile, processImageFile } from '../utils/fileUtils';
import { uploadMedia, createComment } from '../services/eventService';
import { isVideoUrl } from '../utils/mediaHelpers';

export const useShareComment = (eventData, navigate, isHost = false, editComment = null) => {
    // ============ STATE ============
    const [mode, setMode] = useState(editComment?.user?.name === 'Người ẩn danh' ? 'anonymous' : 'profile');
    const [visibility, setVisibility] = useState(editComment?.visibility || 'public');
    const [message, setMessage] = useState(editComment?.content || '');
    const [guestName, setGuestName] = useState(''); // Used by Desktop guest comment form
    const [error, setError] = useState('');

    // Updated Media State: mirrors CreateEvent file object structure
    // { file, type, preview, name, isUploading, mediaId, error, isExisting }
    const [mediaFile, setMediaFile] = useState(editComment?.mediaUrl ? {
        type: editComment.type.includes('gif') ? 'gif' : (editComment.type.includes('video') ? 'video' : 'image'),
        preview: editComment.mediaUrl,
        isExisting: true,
        isUploading: false,
        mediaId: null, // Logic note: Existing media doesn't need re-upload unless changed
    } : null);

    const [isFlipped, setIsFlipped] = useState(false);

    // UI States
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showGifPicker, setShowGifPicker] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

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

        // Reset input value to allow re-selecting same file
        e.target.value = '';

        if (file.size > 50 * 1024 * 1024) {
            alert('File quá lớn! Vui lòng chọn file nhỏ hơn 50MB');
            return;
        }

        let processedFile = file;

        // ===== XỬ LÝ ẢNH: JPEG + RESIZE (Giống Twitter) =====
        if (type === 'image') {
            try {
                processedFile = await processImageFile(file);
            } catch (err) {
                console.error("Image processing error:", err);
                // Fallback to original file if processing fails
            }
        }

        let preview;
        try {
            if (type === 'video') {
                preview = await generateVideoThumbnail(processedFile);
            } else {
                preview = URL.createObjectURL(processedFile);
            }
        } catch (err) {
            console.error("Preview generation error:", err);
            return;
        }

        // Initialize state with uploading flag
        const tempMediaFile = {
            file: processedFile,
            type,
            preview,
            name: processedFile.name,
            isUploading: true,  // Start uploading
            mediaId: null,
            error: null
        };

        setMediaFile(tempMediaFile);
        setIsFlipped(false);
        setShowMediaSheet(false);
        setError('');

        // ===== UPLOAD IMMEDIATELY (Async) =====
        try {
            const uploadResult = await uploadMedia([processedFile]);

            if (uploadResult.success && uploadResult.media.length > 0) {
                const mediaItem = uploadResult.media[0];
                // Update state with success – lưu cả serverUrl để dùng khi build commentData
                setMediaFile(prev => {
                    // Safety check: ensure we're updating the same file context
                    if (!prev || prev.preview !== preview) return prev;
                    return {
                        ...prev,
                        isUploading: false,
                        mediaId: mediaItem.id,
                        serverUrl: mediaItem.url,   // URL thật từ server
                        error: null
                    };
                });
            } else {
                throw new Error('Upload failed - No media returned');
            }
        } catch (err) {
            console.error('Upload error:', err);
            const errorMessage = err.message === 'Network Error'
                ? 'Lỗi kết nối mạng'
                : (err.status === 413 ? 'File quá lớn cho server' : 'Upload thất bại');

            // Update state with error
            setMediaFile(prev => {
                if (!prev || prev.preview !== preview) return prev;
                return {
                    ...prev,
                    isUploading: false,
                    error: errorMessage
                };
            });
        }
    };

    const handleGifSelect = async (gif, e) => {
        if (e) e.preventDefault();

        try {
            const gifUrl = gif.images.original.url;

            // Set temporary state for preview
            setMediaFile({
                type: 'gif',
                preview: gifUrl,
                id: gif.id,
                name: `giphy-${gif.id}.gif`,
                isUploading: true,
                mediaId: null,
                error: null
            });

            setShowGifPicker(false);
            setError('');

            // Fetch the GIF blob to upload to backend
            const response = await fetch(gifUrl);
            const blob = await response.blob();
            const file = new File([blob], `giphy-${gif.id}.gif`, { type: 'image/gif' });

            // Upload immediately like images
            const uploadResult = await uploadMedia([file]);

            if (uploadResult.success && uploadResult.media.length > 0) {
                setMediaFile(prev => ({
                    ...prev,
                    isUploading: false,
                    mediaId: uploadResult.media[0].id
                }));
            } else {
                throw new Error('Upload failed');
            }
        } catch (err) {
            console.error("GIF processing error:", err);
            setMediaFile(prev => ({
                ...prev,
                isUploading: false,
                error: 'Failed to process GIF'
            }));
            setError('Không thể tải GIF. Vui lòng thử lại.');
        }
    };

    const handleRemoveMedia = () => {
        if (mediaFile?.preview && !mediaFile.type.includes('gif') && !mediaFile.isExisting) {
            URL.revokeObjectURL(mediaFile.preview);
        }
        setMediaFile(null);
        setIsFlipped(false);
        setError('');
    };

    const handleSubmit = async () => {
        // Validation 1: Empty Content
        if (!mediaFile && !message.trim()) {
            setError('Bạn hãy nhập nội dung hoặc chọn hình ảnh/video nhé');
            return;
        }

        // Validation 2: Uploading in progress
        if (mediaFile?.isUploading) {
            alert('Vui lòng đợi quá trình upload ảnh/video hoàn tất!');
            return;
        }

        // Validation 3: Upload Error
        if (mediaFile?.error) {
            setError('File đính kèm bị lỗi. Vui lòng xóa và tải lại.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            let mediaId = mediaFile?.mediaId || null;

            // Handle Flip (If flipped, we need to upload the flipped version)
            // Note: Ideally flipping should re-trigger upload immediately like regular upload
            // but for now keeping this logic here as fallback or primary flow for flip
            if (mediaFile && mediaFile.type === 'image' && isFlipped && !mediaFile.isExisting) {
                try {
                    const flippedFile = await flipImageFile(mediaFile.file);
                    // Upload flipped version
                    const uploadResult = await uploadMedia([flippedFile]);
                    if (uploadResult.success && uploadResult.media.length > 0) {
                        mediaId = uploadResult.media[0].id;
                    }
                } catch (err) {
                    console.error("Error uploading flipped image:", err);
                    // Fallback to original mediaId if flip upload fails? 
                    // Or throw error? Let's proceed with original to avoid total block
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
                // Build comment data for UI (mock format aligned with backend response)
                // Detect video from URL using helper function
                const mediaUrl = mediaFile ? (mediaFile.serverUrl || mediaFile.preview) : null;
                const isVideo = mediaUrl && isVideoUrl(mediaUrl);
                const isGif = mediaFile?.type === 'gif';

                // Determine type based on media and message
                let commentType = 'text';
                if (mediaFile && message) {
                    commentType = isVideo ? 'video_text' : (isGif ? 'gif_text' : 'image_text');
                } else if (mediaFile && !message) {
                    commentType = isVideo ? 'video' : (isGif ? 'gif' : 'image');
                }

                const commentData = {
                    id: result.comment ? result.comment.id : (editComment ? editComment.id : Date.now()),
                    content: message,
                    type: commentType,
                    mediaUrl: mediaUrl,
                    thumbnailUrl: isVideo ? mediaFile.preview : null,
                    user: {
                        name: mode === 'anonymous' ? 'Người ẩn danh' : 'Tôi',
                        avatar: mode === 'anonymous' ? 'https://i.pravatar.cc/150?img=0' : 'https://i.pravatar.cc/150?img=99'
                    },
                    visibility,
                    isMine: true,
                    timestamp: editComment ? editComment.timestamp : new Date().toISOString()
                };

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
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        // State
        mode, setMode,
        visibility, setVisibility,
        message, setMessage,
        guestName, setGuestName,
        error, setError,
        mediaFile,
        isFlipped, setIsFlipped,
        isSubmitting,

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
