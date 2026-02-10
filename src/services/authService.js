import apiClient from './apiClient';
import { removeVietnameseAccents } from '../utils/stringUtils';

/**
 * Authentication Service
 * 
 * Handles all authentication-related API calls
 */

/**
 * Login user with username and password
 * @param {string} username - Username or email
 * @param {string} password - User password
 * @returns {Promise<Object>} User data and tokens
 */
export const login = async (username, password) => {
    try {
        const response = await apiClient.post('/api/v1/auth/login', {
            username,
            password
        });

        // Response format: { success, code, message, data: { tokenType, accessToken, refreshToken }, timestamp }
        if (response.success && response.data) {
            const { accessToken, refreshToken, tokenType } = response.data;

            // Store tokens in localStorage
            localStorage.setItem('Joysnap_access_token', accessToken);
            localStorage.setItem('Joysnap_refresh_token', refreshToken);
            localStorage.setItem('Joysnap_token_type', tokenType);

            return {
                success: true,
                tokens: {
                    accessToken,
                    refreshToken,
                    tokenType
                }
            };
        } else {
            throw new Error(response.message || 'Đăng nhập thất bại');
        }
    } catch (error) {
        console.error('Login error:', error);
        throw {
            message: error.message || 'Tên đăng nhập hoặc mật khẩu không đúng',
            code: error.code || 'LOGIN_FAILED'
        };
    }
};

/**
 * Logout user
 * Clears all authentication data from localStorage
 */
export const logout = () => {
    localStorage.removeItem('Joysnap_access_token');
    localStorage.removeItem('Joysnap_refresh_token');
    localStorage.removeItem('Joysnap_token_type');
    localStorage.removeItem('Joysnap_user');
    localStorage.removeItem('Joysnap_is_guest');
};


/**
 * Get user info (avatar, name, email, etc.)
 * @returns {Promise<Object>} User info data
 */
export const getUserInfo = async () => {
    try {
        const response = await apiClient.get('/api/v1/users/info');

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { id, username, email, firstName, lastName, avatarUrl }, timestamp }
            const userData = response.data;

            // Store in localStorage for quick access
            localStorage.setItem('Joysnap_user', JSON.stringify(userData));

            return userData;
        } else {
            throw new Error('Failed to fetch user info');
        }
    } catch (error) {
        console.error('Get user info error:', error);
        throw error;
    }
};

/**
 * Update user profile
 * @param {Object} userData - User data to update
 * @param {string} userData.firstName - First name
 * @param {string} userData.lastName - Last name
 * @param {string} userData.birthDate - Birth date in format YYYY-MM-DD
 * @returns {Promise<Object>} Updated user data
 */
export const updateUser = async (userData) => {
    try {
        const response = await apiClient.put('/api/v1/users', {
            firstName: userData.firstName,
            lastName: userData.lastName,
            birthDate: userData.birthDate
        });

        if (response.success && response.data) {
            // Update localStorage with new user data
            const currentUser = JSON.parse(localStorage.getItem('Joysnap_user') || '{}');
            const updatedUser = {
                ...currentUser,
                firstName: userData.firstName,
                lastName: userData.lastName,
                birthDate: userData.birthDate
            };
            localStorage.setItem('Joysnap_user', JSON.stringify(updatedUser));

            return response.data;
        } else {
            throw new Error('Failed to update user profile');
        }
    } catch (error) {
        console.error('Update user error:', error);
        throw error;
    }
};

/**
 * Update user avatar
 * @param {number} mediaId - ID of the uploaded media to set as avatar
 * @returns {Promise<Object>} Updated avatar information
 */
export const updateAvatar = async (mediaId) => {
    try {
        const response = await apiClient.patch('/api/v1/users/avatar', null, {
            params: { mediaId }
        });

        if (response.success && response.data) {
            // Update localStorage with new avatar data if available
            const currentUser = JSON.parse(localStorage.getItem('Joysnap_user') || '{}');
            const avatarUrl = response.data.avatarUrl || response.data.avatar;
            const updatedUser = {
                ...currentUser,
                avatar: avatarUrl,
                avatarUrl: avatarUrl
            };
            localStorage.setItem('Joysnap_user', JSON.stringify(updatedUser));

            return response.data;
        } else {
            throw new Error('Failed to update avatar');
        }
    } catch (error) {
        console.error('Update avatar error:', error);
        throw error;
    }
};

/**
 * Change user password
 * @param {string} oldPassword - Current password
 * @param {string} newPassword - New password
 * @returns {Promise<Object>} Response data
 */
export const changePassword = async (oldPassword, newPassword) => {
    try {
        const response = await apiClient.patch('/api/v1/auth/change-password', {
            oldPassword,
            newPassword
        });

        if (response.success) {
            return response;
        } else {
            throw new Error(response.message || 'Failed to change password');
        }
    } catch (error) {
        console.error('Change password error:', error);
        throw error;
    }
};

/**
 * Get username suggestion based on full name
 * @param {string} fullName - User's full name
 * @returns {Promise<string>} Suggested username
 */
export const getUsernameSuggestion = async (fullName) => {
    try {
        const normalizedName = removeVietnameseAccents(fullName);
        const response = await apiClient.get('/api/v1/auth/username-suggestion', {
            params: { name: normalizedName }
        });

        if (response.success && response.data) {
            return response.data;
        } else {
            throw new Error('Failed to get username suggestion');
        }
    } catch (error) {
        console.error('Username suggestion error:', error);
        // Fallback to client-side generation if API fails
        const cleanName = removeVietnameseAccents(fullName)
            .replace(/[^a-zA-Z0-9]/g, "")
            .toLowerCase();
        return `${cleanName}${Math.floor(Math.random() * 900) + 100}`;
    }
};

/**
 * Register new user
 * @param {Object} userData - Registration data
 * @param {string} userData.firstName - First name
 * @param {string} userData.lastName - Last name
 * @param {string} userData.username - Username
 * @param {string} userData.password - Password
 * @param {string} userData.birthDate - Birth date in YYYY-MM-DD format
 * @returns {Promise<Object>} Registration result with userId
 */
export const register = async (userData) => {
    try {
        const response = await apiClient.post('/api/v1/auth/register', {
            firstName: userData.firstName,
            lastName: userData.lastName,
            username: userData.username,
            password: userData.password,
            birthDate: userData.birthDate
        });

        if (response.success && response.data) {
            // Response format: { success, code, message, data: { message, data: { id, username, ... } } }
            return {
                success: true,
                userId: response.data.data.id,
                userData: response.data.data
            };
        } else {
            throw new Error(response.message || 'Đăng ký thất bại');
        }
    } catch (error) {
        console.error('Registration error:', error);
        throw {
            message: error.message || 'Đăng ký thất bại. Vui lòng thử lại.',
            code: error.code || 'REGISTRATION_FAILED'
        };
    }
};

/**
 * Activate user account with email
 * @param {string} userId - User ID from registration
 * @param {string} email - User email
 * @returns {Promise<Object>} Activation result
 */
export const activateAccount = async (userId, email) => {
    try {
        const response = await apiClient.post('/api/v1/auth/activate-account', {
            userId,
            email
        });

        if (response.success) {
            return {
                success: true,
                message: response.message || 'Kích hoạt tài khoản thành công'
            };
        } else {
            throw new Error(response.message || 'Kích hoạt tài khoản thất bại');
        }
    } catch (error) {
        console.error('Account activation error:', error);
        throw {
            message: error.message || 'Kích hoạt tài khoản thất bại. Vui lòng thử lại.',
            code: error.code || 'ACTIVATION_FAILED'
        };
    }
};

/**
 * Refresh access token
 * @returns {Promise<Object>} New tokens
 */
export const refreshToken = async () => {
    try {
        const refreshToken = localStorage.getItem('Joysnap_refresh_token');

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await apiClient.post('/api/v1/auth/refresh', {
            refreshToken
        });

        if (response.success && response.data) {
            const { accessToken, refreshToken: newRefreshToken } = response.data;

            localStorage.setItem('Joysnap_access_token', accessToken);
            if (newRefreshToken) {
                localStorage.setItem('Joysnap_refresh_token', newRefreshToken);
            }

            return {
                success: true,
                accessToken,
                refreshToken: newRefreshToken
            };
        } else {
            throw new Error('Token refresh failed');
        }
    } catch (error) {
        console.error('Refresh token error:', error);
        // Clear all tokens on refresh failure
        logout();
        throw error;
    }
};

/**
 * Send OTP for forgot password
 * @param {string} email - User email
 * @returns {Promise<Object>} Response data
 */
export const sendOtp = async (email) => {
    try {
        const response = await apiClient.post('/api/v1/auth/send-otp', null, {
            params: { email }
        });
        return response;
    } catch (error) {
        console.error('Send OTP error:', error);
        throw error;
    }
};

/**
 * Verify OTP for forgot password
 * @param {string} email - User email
 * @param {string} otp - OTP code
 * @returns {Promise<Object>} Response data with verifyCode
 */
export const verifyOtp = async (email, otp) => {
    try {
        const response = await apiClient.post('/api/v1/auth/verify-otp', null, {
            params: { email, otp }
        });
        return response;
    } catch (error) {
        console.error('Verify OTP error:', error);
        throw error;
    }
};

/**
 * Change forgotten password
 * @param {string} verifyCode - Code received from verify-otp
 * @param {string} newPassword - New password
 * @param {string} email - User email
 * @returns {Promise<Object>} Response data
 */
export const changeForgotPassword = async (verifyCode, newPassword, email) => {
    try {
        const response = await apiClient.patch('/api/v1/auth/change-forgot-password', {
            verifyCode,
            newPassword,
            email
        });
        return response;
    } catch (error) {
        console.error('Change forgot password error:', error);
        throw error;
    }
};
