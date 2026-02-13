/**
 * fileUtils.js
 * Chứa các hàm tiện ích xử lý file, tạo thumbnail, v.v.
 */

/**
 * Tạo thumbnail cho video từ File object
 * @param {File} videoFile - File video source
 * @returns {Promise<string>} - URL của thumbnail (blob URL) hoặc URL gốc nếu lỗi
 */
export const generateVideoThumbnail = (videoFile) => {
    return new Promise((resolve) => {
        // Fallback timeout: Nếu sau 2s không tạo được thumbnail thì trả về icon mặc định hoặc URL gốc
        const timeoutId = setTimeout(() => {
            console.warn("Timeout generating video thumbnail");
            resolve(URL.createObjectURL(videoFile)); // Fallback to raw video URL (browser might show default player)
        }, 2000);

        const video = document.createElement('video');
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        // Cấu hình video element
        video.preload = 'metadata';
        video.muted = true;
        video.playsInline = true;
        // Quan trọng: Phải set src sau khi cấu hình
        video.src = URL.createObjectURL(videoFile);

        // Xử lý khi load được metadata (để biết duration)
        video.onloadedmetadata = () => {
            // Seek đến frame ngẫu nhiên hoặc giây thứ 1
            // Dùng Math.max(0.1...) để đảm bảo không seek về 0 nếu có lỗi
            let seekTime = Math.min(1.0, video.duration / 2);
            if (!isFinite(seekTime) || isNaN(seekTime)) {
                seekTime = 0.5;
            }
            video.currentTime = seekTime;
        };

        // Xử lý khi seek xong (đã có frame dữ liệu)
        video.onseeked = () => {
            try {
                // Đặt kích thước canvas bằng kích thước video
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                // Vẽ frame hiện tại lên canvas
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                // Convert canvas sang Blob/URL
                canvas.toBlob((blob) => {
                    if (blob) {
                        const thumbnailUrl = URL.createObjectURL(blob);
                        clearTimeout(timeoutId);
                        resolve(thumbnailUrl);
                    } else {
                        // Fallback nếu toBlob lỗi
                        clearTimeout(timeoutId);
                        resolve(URL.createObjectURL(videoFile));
                    }

                    // Dọn dẹp memory
                    // Không revoke src object của video ngay vì nó là blob của file gốc được truyền vào
                }, 'image/jpeg', 0.8);
            } catch (error) {
                console.error("Error drawing video frame:", error);
                clearTimeout(timeoutId);
                resolve(URL.createObjectURL(videoFile));
            }
        };

        // Xử lý lỗi
        video.onerror = (e) => {
            console.error("Error loading video for thumbnail:", e);
            clearTimeout(timeoutId);
            resolve(URL.createObjectURL(videoFile));
        };
    });
};

/**
 * Lật ảnh theo chiều ngang (Mirroring)
 * @param {File} file - File ảnh gốc
 * @returns {Promise<File>} - File ảnh đã lật
 */
export const flipImageFile = (file) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            canvas.width = img.width;
            canvas.height = img.height;

            // Flip horizontally
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(img, 0, 0);

            canvas.toBlob((blob) => {
                if (!blob) {
                    reject(new Error('Canvas to Blob failed'));
                    return;
                }
                const newFile = new File([blob], file.name, {
                    type: file.type,
                    lastModified: Date.now(),
                });
                URL.revokeObjectURL(url);
                resolve(newFile);
            }, file.type);
        };

        img.onerror = (err) => {
            URL.revokeObjectURL(url);
            reject(err);
        };

        img.src = url;
    });
};

/**
 * Xử lý ảnh giống Twitter: Convert JPEG + Resize thông minh
 * KHÔNG lật ảnh tự động - để native camera xử lý
 * @param {File} file - File ảnh gốc
 * @returns {Promise<File>} - File ảnh đã xử lý
 */
export const processImageFile = (file) => {
    return new Promise((resolve) => {
        // Nếu không phải ảnh hoặc là ảnh GIF, trả về luôn để giữ nguyên hiệu ứng động
        if (!file.type.startsWith('image/') || file.type === 'image/gif') {
            resolve(file);
            return;
        }

        const img = new Image();
        const url = URL.createObjectURL(file);

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // ===== RESIZE THÔNG MINH (Giống Twitter) =====
            // Nếu ảnh > 2048px thì thu nhỏ để upload nhanh hơn
            const MAX_SIZE = 2048;
            let width = img.naturalWidth;
            let height = img.naturalHeight;

            // Tính tỷ lệ resize (giữ nguyên aspect ratio)
            if (width > height) {
                if (width > MAX_SIZE) {
                    height = Math.round(height * (MAX_SIZE / width));
                    width = MAX_SIZE;
                }
            } else {
                if (height > MAX_SIZE) {
                    width = Math.round(width * (MAX_SIZE / height));
                    height = MAX_SIZE;
                }
            }

            canvas.width = width;
            canvas.height = height;

            // Vẽ ảnh (KHÔNG lật - giữ nguyên bản gốc)
            ctx.drawImage(img, 0, 0, width, height);

            // Xuất ra JPEG chuẩn với quality 90%
            canvas.toBlob((blob) => {
                if (!blob) {
                    // Fallback: Trả về file gốc nếu lỗi
                    URL.revokeObjectURL(url);
                    resolve(file);
                    return;
                }

                // Đổi tên file thành .jpg
                const fileName = file.name.replace(/\.[^.]+$/, '.jpg');
                const newFile = new File([blob], fileName, {
                    type: 'image/jpeg',
                    lastModified: Date.now(),
                });

                URL.revokeObjectURL(url);
                resolve(newFile);
            }, 'image/jpeg', 0.9); // Quality 90% (cân bằng giữa chất lượng và dung lượng)
        };

        img.onerror = () => {
            // Fallback: Trả về file gốc nếu lỗi
            URL.revokeObjectURL(url);
            resolve(file);
        };

        img.src = url;
    });
};
