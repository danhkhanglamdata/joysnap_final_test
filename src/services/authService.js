import apiClient from './apiClient';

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
 * Get current user profile
 * @returns {Promise<Object>} User profile data
 */
export const getCurrentUser = async () => {
    try {
        const response = await apiClient.get('/api/v1/users/me');

        if (response.success && response.data) {
            return response.data;
        } else {
            throw new Error('Failed to fetch user profile');
        }
    } catch (error) {
        console.error('Get current user error:', error);
        throw error;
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
