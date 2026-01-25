/**
 * Flips an image file horizontally (mirror effect) using Canvas.
 * @param {File} file - The image file to flip
 * @returns {Promise<File>} - A Promise that resolves to the flipped File object
 */
export const flipImageFile = (file) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);

        img.onload = () => {
            // Create canvas
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Set canvas dimensions
            canvas.width = img.width;
            canvas.height = img.height;

            // Flip horizontally
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);

            // Draw image
            ctx.drawImage(img, 0, 0);

            // Convert back to File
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
            }, file.type, 1.0); // Keep quality high
        };

        img.onerror = (err) => {
            URL.revokeObjectURL(url);
            reject(err);
        };

        img.src = url;
    });
};
