import { useState, useRef, useEffect } from 'react';
import { generateShortCode } from '../utils/generateShortCode';
import { generateAccessCode } from '../utils/generateAccessCode';
import { generateVideoThumbnail, processImageFile } from '../utils/fileUtils';
import { uploadMedia, createEvent, updateEvent, EVENT_TYPES } from '../services/eventService';

/**
 * useCreateEvent Hook
 * Handles logic for CreateEvent component
 */
export const useCreateEvent = (onEventCreated, onBack, initialData = null) => {
    // ============ STATE ============
    const [privacy, setPrivacy] = useState(initialData ? (initialData.isPrivate ? 'private' : 'public') : 'public');
    const [category, setCategory] = useState(initialData ? (initialData.eventType?.toLowerCase() || '') : '');
    const [title, setTitle] = useState(initialData?.name || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [selectedFiles, setSelectedFiles] = useState(() => {
        if (!initialData) return [];
        // Flatten images/videos from initialData into selectedFiles format
        const images = (initialData.medias || []).map(m => ({
            id: m.id,
            type: m.contentType?.includes('video') ? 'video' : 'image',
            preview: m.url,
            isExisting: true,
            mediaId: m.id
        }));
        return images;
    });

    // UI States
    const [showPrivacyDropdown, setShowPrivacyDropdown] = useState(false);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showMediaSheet, setShowMediaSheet] = useState(false);
    const [showDescriptionEditor, setShowDescriptionEditor] = useState(false);
    const [titleError, setTitleError] = useState('');
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // ============ HANDLERS ============

    /**
     * Handle File Selection - Twitter Style
     * Xử lý tất cả ảnh: JPEG conversion + Resize
     * @param {Event} event - File input event
     * @param {String} fileType - 'image' or 'video'
     */
    const handleFileSelect = async (event, fileType) => {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;

        // Validation logic
        if (fileType === 'image') {
            const currentImages = selectedFiles.filter(f => f.type === 'image');
            if (currentImages.length + files.length > 20) {
                alert('Chỉ được upload tối đa 20 ảnh!');
                return;
            }
            // Kiểm tra kích thước từng ảnh (tối đa 10MB)
            for (const file of files) {
                if (file.size > 10 * 1024 * 1024) {
                    alert(`Ảnh "${file.name}" quá lớn! Vui lòng chọn ảnh nhỏ hơn 10MB.`);
                    return;
                }
            }
        }

        if (fileType === 'video') {
            const currentVideos = selectedFiles.filter(f => f.type === 'video');
            if (currentVideos.length + files.length > 2) {
                alert('Chỉ được upload tối đa 2 video!');
                return;
            }
            // Kiểm tra kích thước từng video (tối đa 100MB)
            for (const file of files) {
                if (file.size > 100 * 1024 * 1024) {
                    alert(`Video "${file.name}" quá lớn! Vui lòng chọn video nhỏ hơn 100MB.`);
                    return;
                }
            }
        }

        // Process files (Convert HEIC → JPEG + Resize)
        const processedNewFiles = await Promise.all(
            files.map(async (file) => {
                let processedFile = file;
                let preview;
                let videoUrl = null;

                // ===== XỬ LÝ ẢNH: JPEG + RESIZE (Giống Twitter) =====
                if (fileType === 'image') {
                    processedFile = await processImageFile(file);
                }

                if (fileType === 'video') {
                    preview = await generateVideoThumbnail(processedFile);
                    videoUrl = URL.createObjectURL(processedFile);
                } else {
                    preview = URL.createObjectURL(processedFile);
                }

                const tempId = Date.now() + Math.random();

                return {
                    id: tempId,
                    file: processedFile,
                    type: fileType,
                    preview,
                    videoUrl,
                    name: processedFile.name,
                    size: processedFile.size,
                    isUploading: true,
                    mediaId: null
                };
            })
        );

        setSelectedFiles(prev => [...prev, ...processedNewFiles]);
        setShowMediaSheet(false);

        // Reset input value
        event.target.value = '';

        // ===== UPLOAD CHỖ NÀY LUÔN =====
        processedNewFiles.forEach(async (fileObj) => {
            try {
                const uploadResult = await uploadMedia([fileObj.file]);
                const mediaId = uploadResult.media[0].id;

                setSelectedFiles(prev => prev.map(f =>
                    f.id === fileObj.id ? { ...f, isUploading: false, mediaId } : f
                ));
            } catch (err) {
                console.error('Upload error for file:', fileObj.name, err);
                const errorMessage = err.message === 'Network Error'
                    ? 'Lỗi kết nối mạng'
                    : (err.status === 413 ? 'File quá lớn cho server' : 'Upload thất bại');

                setSelectedFiles(prev => prev.map(f =>
                    f.id === fileObj.id ? { ...f, isUploading: false, error: errorMessage } : f
                ));
            }
        });
    };

    /**
     * Remove file
     */
    const handleRemoveFile = (fileId) => {
        setSelectedFiles(prev => {
            const fileToRemove = prev.find(f => f.id === fileId);
            if (fileToRemove && !fileToRemove.isExisting) {
                URL.revokeObjectURL(fileToRemove.preview);
                if (fileToRemove.videoUrl) URL.revokeObjectURL(fileToRemove.videoUrl);
            }
            return prev.filter(f => f.id !== fileId);
        });
    };

    // Removed handleCapture - no longer using CameraModal

    /**
     * Submit Form
     */
    const handleSubmit = async () => {
        // Tránh double submit
        if (isSubmitting) return;

        // Validation
        setTitleError('');
        if (!title.trim()) {
            setTitleError('Vui lòng nhập tiêu đề để có thể tạo event');
            return;
        }

        setIsSubmitting(true);
        try {
            // Map category to EVENT_TYPE
            const categoryToEventType = {
                'family': EVENT_TYPES.FAMILY,
                'friends': EVENT_TYPES.FRIENDS,
                'work': EVENT_TYPES.WORK,
                'travel': EVENT_TYPES.TRAVEL,
                'individual': EVENT_TYPES.INDIVIDUAL,
                'entertainment': EVENT_TYPES.OTHER,
                'company': EVENT_TYPES.WORK,
                'birthday': EVENT_TYPES.OTHER,
                'other': EVENT_TYPES.OTHER
            };

            // Step 1: Collect mediaIds from already uploaded files
            const uploadingFiles = selectedFiles.filter(f => f.isUploading);
            if (uploadingFiles.length > 0) {
                alert('Vui lòng đợi quá trình upload ảnh/video hoàn tất!');
                return;
            }

            const errorFiles = selectedFiles.filter(f => f.error);
            if (errorFiles.length > 0) {
                alert('Có một số file bị lỗi upload. Vui lòng xóa chúng trước khi tiếp tục.');
                return;
            }

            const mediaIds = selectedFiles
                .filter(f => !f.isExisting && f.mediaId)
                .map(f => f.mediaId);

            // Step 2: Create or Update event
            const isEdit = !!initialData;
            const eventData = {
                name: title,
                description: description || '',
                isPrivate: privacy === 'private',
                eventType: categoryToEventType[category] || EVENT_TYPES.OTHER,
            };

            let result;
            if (isEdit) {
                // For edit, we need newMediaIds and removeMediaIds
                // initialData.medias contains the original ones
                const originalMediaIds = initialData.medias.map(m => m.id);
                const currentExistingIds = selectedFiles.filter(f => f.isExisting).map(f => f.mediaId);
                const removeMediaIds = originalMediaIds.filter(id => !currentExistingIds.includes(id));

                eventData.newMediaIds = mediaIds;
                eventData.removeMediaIds = removeMediaIds;

                result = await updateEvent(initialData.eventId || initialData.id, eventData);
            } else {
                eventData.mediaIds = mediaIds;
                result = await createEvent(eventData);
            }

            if (result.success) {
                console.log(isEdit ? 'Event updated successfully' : 'Event created successfully, ID:', result.eventId);
                if (onEventCreated) {
                    onEventCreated({
                        eventId: isEdit ? (initialData.eventId || initialData.id) : result.eventId,
                        isEdit
                    });
                } else if (onBack) {
                    onBack();
                }
            }
        } catch (error) {
            console.error('Submit error:', error);
            alert('Có lỗi xảy ra khi tạo event. Vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    /**
     * Cleanup Object URLs khi unmount để tránh memory leak.
     * Dùng ref để luôn có danh sách mới nhất mà không cần selectedFiles trong deps.
     */
    const selectedFilesRef = useRef(selectedFiles);
    useEffect(() => { selectedFilesRef.current = selectedFiles; }, [selectedFiles]);

    useEffect(() => {
        return () => {
            selectedFilesRef.current.forEach(file => {
                if (file.preview && file.preview.startsWith('blob:')) {
                    URL.revokeObjectURL(file.preview);
                }
                if (file.videoUrl && file.videoUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(file.videoUrl);
                }
            });
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps -- cleanup chỉ cần chạy khi unmount

    return {
        // State
        privacy, setPrivacy,
        category, setCategory,
        title, setTitle,
        description, setDescription,
        selectedFiles,

        // UI State Handlers
        showPrivacyDropdown, setShowPrivacyDropdown,
        showCategoryDropdown, setShowCategoryDropdown,
        showMediaSheet, setShowMediaSheet,
        showDescriptionEditor, setShowDescriptionEditor,
        titleError, setTitleError,
        isInputFocused, setIsInputFocused,

        // Action Handlers
        handleFileSelect,
        handleRemoveFile,
        handleSubmit,
        isSubmitting
    };
};
