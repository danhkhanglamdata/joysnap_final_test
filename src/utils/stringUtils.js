/**
 * Utility functions for string manipulation
 */

/**
 * Removes Vietnamese accents from a string
 * @param {string} str - The string to remove accents from
 * @returns {string} The normalized string without accents
 */
export const removeVietnameseAccents = (str) => {
    if (!str) return '';

    return str
        .normalize('NFD')                     // Normalize to decomposed form
        .replace(/[\u0300-\u036f]/g, '')      // Remove combining accents
        .replace(/đ/g, 'd')                   // Handle special character đ
        .replace(/Đ/g, 'D')                   // Handle special character Đ
        .replace(/[^\x00-\x7F]/g, '');        // Final fallback for any remaining non-ASCII
};
