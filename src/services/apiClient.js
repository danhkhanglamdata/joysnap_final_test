import axios from 'axios';

/**
 * API Client with Axios Interceptors
 * 
 * Features:
 * - Automatically adds Authorization header with access token
 * - Handles token refresh on 401 errors
 * - Centralized error handling
 */

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://84.247.147.193:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Enable sending cookies (HttpOnly) for guest uploads
});

/**
 * Request Interceptor
 * Automatically adds Authorization header if access token exists
 */
apiClient.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('Joysnap_access_token');

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Variables for token refresh logic
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

/**
 * Response Interceptor
 * Handles common error cases and token refresh
 */
apiClient.interceptors.response.use(
    (response) => {
        // Return the data directly for successful responses
        return response.data;
    },
    async (error) => {
        const originalRequest = error.config;

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
            // Skip refresh for login requests - let the component handle wrong credentials
            if (originalRequest.url?.includes('/auth/login')) {
                return Promise.reject({
                    message: 'Thông tin đăng nhập không đúng, vui lòng thử lại!',
                    code: error.response?.data?.code || 'UNAUTHORIZED',
                    status: 401
                });
            }

            // Also skip for refresh-token requests to avoid infinite loops
            if (originalRequest.url?.includes('/auth/refresh-token')) {
                localStorage.removeItem('Joysnap_access_token');
                localStorage.removeItem('Joysnap_refresh_token');
                localStorage.removeItem('Joysnap_user');
                window.location.href = '/login';
                return Promise.reject(error);
            }

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        return apiClient(originalRequest);
                    })
                    .catch((err) => {
                        return Promise.reject(err);
                    });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = localStorage.getItem('Joysnap_refresh_token');

            if (!refreshToken) {
                isRefreshing = false;
                localStorage.removeItem('Joysnap_access_token');
                localStorage.removeItem('Joysnap_user');
                window.location.href = '/login';
                return Promise.reject(error);
            }

            try {
                // Call refresh token API
                // Note: using basic axois instance here to avoid interceptor loop if needed, 
                // but since we checked url above it's safe to use apiClient if we want.
                // However, the screenshot shows POST /api/v1/auth/refresh-token
                const response = await axios.post(`${apiClient.defaults.baseURL}/api/v1/auth/refresh-token`, {
                    refreshToken: refreshToken
                });

                if (response.data?.success && response.data?.data) {
                    const { accessToken, refreshToken: newRefreshToken } = response.data.data;

                    localStorage.setItem('Joysnap_access_token', accessToken);
                    if (newRefreshToken) {
                        localStorage.setItem('Joysnap_refresh_token', newRefreshToken);
                    }

                    processQueue(null, accessToken);
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                    return apiClient(originalRequest);
                } else {
                    throw new Error('Refresh token invalid');
                }
            } catch (refreshError) {
                processQueue(refreshError, null);
                localStorage.removeItem('Joysnap_access_token');
                localStorage.removeItem('Joysnap_refresh_token');
                localStorage.removeItem('Joysnap_user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        // Handle network errors
        if (!error.response) {
            console.error('Network error:', error.message);
            return Promise.reject({
                message: 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.',
                code: 'NETWORK_ERROR'
            });
        }

        // Return error with standardized format
        return Promise.reject({
            message: error.response?.data?.message || 'Đã có lỗi xảy ra',
            code: error.response?.data?.code || 'UNKNOWN_ERROR',
            status: error.response?.status
        });
    }
);

export default apiClient;
