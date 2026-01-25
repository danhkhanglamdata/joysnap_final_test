/**
 * Access Code Generator Utility
 * 
 * Generates random 4-character access codes for private events.
 * Format: Uppercase letters (A-Z) + Numbers (0-9)
 * 
 * Examples: "A3B7", "X9K2", "5M4P", "T1R8"
 * 
 * @module utils/generateAccessCode
 */

/**
 * Generate a random 4-character access code
 * Format: 2 uppercase letters + 2 numbers, in random order
 * 
 * @returns {string} 4-character code containing exactly 2 letters and 2 numbers
 * 
 * @example
 * const code = generateAccessCode();
 * console.log(code); // "A3B7", "5K2M", "T9R1", etc.
 */
export const generateAccessCode = () => {
    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const NUMBERS = '0123456789';

    // Generate 2 random letters
    const letter1 = LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));
    const letter2 = LETTERS.charAt(Math.floor(Math.random() * LETTERS.length));

    // Generate 2 random numbers
    const number1 = NUMBERS.charAt(Math.floor(Math.random() * NUMBERS.length));
    const number2 = NUMBERS.charAt(Math.floor(Math.random() * NUMBERS.length));

    // Combine into array and shuffle for random order
    const characters = [letter1, letter2, number1, number2];

    // Fisher-Yates shuffle algorithm
    for (let i = characters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [characters[i], characters[j]] = [characters[j], characters[i]];
    }

    // Join into final code
    return characters.join('');
};

/**
 * Validate if a string is a valid access code format
 * 
 * @param {string} code - Code to validate
 * @returns {boolean} True if code is valid format (4 chars, A-Z0-9 only)
 * 
 * @example
 * validateAccessCode("A3B7"); // true
 * validateAccessCode("abc7"); // false (lowercase)
 * validateAccessCode("A3");   // false (too short)
 */
export const validateAccessCode = (code) => {
    if (!code || typeof code !== 'string') return false;

    // Must be exactly 4 characters
    if (code.length !== 4) return false;

    // Must contain only uppercase letters and numbers
    const validPattern = /^[A-Z0-9]{4}$/;
    return validPattern.test(code);
};
