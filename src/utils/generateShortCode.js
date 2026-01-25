/**
 * ShortCode Generator Utility
 * 
 * Generates unique, URL-safe identifiers for events.
 * These codes are used in URLs (e.g., /join/:shortCode) and QR codes.
 * 
 * Format: 6-character alphanumeric string (A-Z, 0-9)
 * 
 * @module utils/generateShortCode
 */

/**
 * Generate a random 6-character short code
 * 
 * @returns {string} 6-character alphanumeric code
 * 
 * @example
 * const code = generateShortCode();
 * console.log(code); // "X7K9M2"
 */
export const generateShortCode = () => {
    const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const LENGTH = 6;

    let result = '';
    for (let i = 0; i < LENGTH; i++) {
        result += CHARACTERS.charAt(Math.floor(Math.random() * CHARACTERS.length));
    }

    return result;
};
