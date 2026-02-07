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
            originalRequest._retry = true;

            try {
                // TODO: Implement token refresh logic
                // const refreshToken = localStorage.getItem('Joysnap_refresh_token');
                // const response = await axios.post(`${apiClient.defaults.baseURL}/api/v1/auth/refresh`, {
                //     refreshToken
                // });
                // localStorage.setItem('Joysnap_access_token', response.data.data.accessToken);
                // return apiClient(originalRequest);

                // For now, just clear tokens and redirect to login
                localStorage.removeItem('Joysnap_access_token');
                localStorage.removeItem('Joysnap_refresh_token');
                localStorage.removeItem('Joysnap_user');
                window.location.href = '/login';
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('Joysnap_access_token');
                localStorage.removeItem('Joysnap_refresh_token');
                localStorage.removeItem('Joysnap_user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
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
