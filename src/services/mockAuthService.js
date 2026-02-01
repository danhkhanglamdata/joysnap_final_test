/**
 * Mock Auth Service
 * Simulates backend API calls for validation and authentication
 */

// Simulated database of existing users
const EXISTING_EMAILS = [
    'test@gmail.com',
    'admin@gmail.com',
    'joysnap@gmail.com',
    'user@gmail.com'
];

const EXISTING_USERNAMES = [
    'admin',
    'root',
    'bot',
    'user'
];

/**
 * Validate if email is available (not duplicate) and valid format
 * @param {string} email 
 * @returns {Promise<{isValid: boolean, message: string}>}
 */
export const validateEmailAvailability = async (email) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // 1. Check Format (Must check strict @gmail.com as requested)
            const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

            if (!email) {
                resolve({ isValid: false, message: '' });
                return;
            }

            if (!gmailRegex.test(email)) {
                resolve({ isValid: false, message: 'Email phải có định dạng @gmail.com' });
                return;
            }

            // 2. Check Duplication
            if (EXISTING_EMAILS.includes(email.toLowerCase())) {
                resolve({ isValid: false, message: 'Email này đã được sử dụng trong hệ thống' });
                return;
            }

            resolve({ isValid: true, message: 'Email hợp lệ' });
        }, 800); // Simulate network delay
    });
};

/**
 * Validate password strength
 * Rule: 8 chars minimum + contains both letters and numbers
 * @param {string} password 
 * @returns {{isValid: boolean, message: string}}
 */
export const validatePasswordStrength = (password) => {
    if (!password) return { isValid: false, message: '' };

    if (password.length < 8) {
        return { isValid: false, message: 'Mật khẩu phải có ít nhất 8 ký tự' };
    }

    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    if (!hasLetter || !hasNumber) {
        return { isValid: false, message: 'Mật khẩu phải chứa cả chữ và số' };
    }

    return { isValid: true, message: 'Mật khẩu mạnh' };
};

/**
 * Check if username is available
 * @param {string} username 
 * @returns {Promise<{isAvailable: boolean, message: string}>}
 */
export const checkUsernameAvailability = async (username) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (EXISTING_USERNAMES.includes(username.toLowerCase())) {
                resolve({ isAvailable: false, message: 'Tên đăng nhập đã tồn tại' });
            } else {
                resolve({ isAvailable: true, message: 'Tên đăng nhập hợp lệ' });
            }
        }, 500);
    });
};
