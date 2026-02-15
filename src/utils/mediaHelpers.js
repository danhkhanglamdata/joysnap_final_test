/**
 * Media Helper Utilities
 * Functions to detect and handle different media types
 */

/**
 * Check if a URL points to a video file based on extension
 * @param {string} url - Media URL
 * @returns {boolean} True if video, false otherwise
 */
export const isVideoUrl = (url) => {
    if (!url) return false;
    const videoExtensions = ['.mp4', '.webm', '.mov', '.avi', '.mkv', '.m4v'];
    const lowerUrl = url.toLowerCase();
    return videoExtensions.some(ext => lowerUrl.includes(ext));
};

/**
 * Check if a URL points to an image file based on extension
 * @param {string} url - Media URL
 * @returns {boolean} True if image, false otherwise
 */
export const isImageUrl = (url) => {
    if (!url) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext));
};

/**
 * Normalize comment data from API response to UI format
 * Handles video/image detection and formats data for MasonryCard component
 * @param {Object} item - Raw comment item from API
 * @param {number} index - Index for unique ID generation
 * @param {string} defaultAvatar - Default avatar URL
 * @returns {Object} Normalized comment object
 */
export const normalizeComment = (item, index, defaultAvatar) => {
    // Detect media type from URL extension
    const hasMedia = !!item.media;
    const isVideo = hasMedia && isVideoUrl(item.media);
    const isImage = hasMedia && isImageUrl(item.media);
    const hasMessage = !!item.message;

    // Determine comment type
    let type = 'text';
    if (hasMedia && hasMessage) {
        type = isVideo ? 'video_text' : 'image_text';
    } else if (hasMedia && !hasMessage) {
        type = isVideo ? 'video' : 'image';
    }

    return {
        id: `${item.userId}-${index}`,
        type: type,
        content: item.message,
        mediaUrl: item.media,
        thumbnailUrl: null, // Backend doesn't provide separate thumbnail
        user: {
            name: item.ownerName,
            avatar: item.avatar
                ? `https://pub-b027114f0fc04e6b93296e7f9917da86.r2.dev/shamo-files/${item.avatar}`
                : defaultAvatar
        },
        userId: item.userId,
        visibility: item.private ? 'host-only' : 'public',
        isMine: item.owner,
        createdDate: item.createdDate,
        anonymous: item.anonymous
    };
};
