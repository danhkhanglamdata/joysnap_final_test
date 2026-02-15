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
    // Use relative URLs when VITE_API_BASE_URL is empty (proxy mode)
    // Otherwise use absolute URL (direct mode)
    baseURL: import.meta.env.VITE_API_BASE_URL || '',
    timeout: 60000,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Enable sending cookies (HttpOnly) for guest uploads
});

/**
 * Utility function to extract a specific cookie value
 * Needed for cross-origin cookie handling
 */
const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
};

/**
 * Request Interceptor
 * Automatically adds Authorization header if access token exists
 * Manually adds UPLOAD_TOKEN cookie as header for guest users
 */
apiClient.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('Joysnap_access_token');

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        } else {
            // For guest users: Get UPLOAD_TOKEN from localStorage (stored after upload)
            // We use localStorage because cross-origin cookies are not accessible via document.cookie
            const uploadToken = localStorage.getItem('UPLOAD_TOKEN') || getCookie('UPLOAD_TOKEN');

            if (uploadToken) {
                // CRITICAL: Manually set Cookie header because cross-origin cookies may not auto-send
                // Backend expects: Cookie: UPLOAD_TOKEN=value
                if (!config.headers.Cookie) {
                    config.headers.Cookie = `UPLOAD_TOKEN=${uploadToken}`;
                } else {
                    config.headers.Cookie += `; UPLOAD_TOKEN=${uploadToken}`;
                }
                console.log('[API Client] Manually injecting Cookie header:', config.headers.Cookie);
            }
        }

        // Debug: Log cookie information for guest uploads
        if (!accessToken && (config.url?.includes('/upload') || config.url?.includes('/comments/create'))) {
            console.log('[API Client] Guest request to:', config.url);
            console.log('[API Client] All cookies in document:', document.cookie);
            console.log('[API Client] UPLOAD_TOKEN from localStorage:', localStorage.getItem('UPLOAD_TOKEN'));
            console.log('[API Client] UPLOAD_TOKEN from cookie:', getCookie('UPLOAD_TOKEN'));
            console.log('[API Client] Cookie header being sent:', config.headers.Cookie);
        }

        // Ensure withCredentials is always true (for receiving cookies)
        config.withCredentials = true;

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
        // CRITICAL: Extract uploadToken from upload response and store in localStorage
        // This is needed because cross-origin cookies may not be accessible
        if (response.config?.url?.includes('/upload')) {
            console.log('[API Client] Upload response received');
            console.log('[API Client] Response data:', response.data);

            // Method 1: Check if backend returns uploadToken in response body
            // Expected format: { success: true, data: [...], uploadToken: "xxx" }
            if (response.data?.uploadToken) {
                const uploadToken = response.data.uploadToken;
                localStorage.setItem('UPLOAD_TOKEN', uploadToken);
                console.log('[API Client] ✅ UPLOAD_TOKEN saved from response body:', uploadToken);
            }

            // Method 2: Fallback - check document.cookie (works if same-origin or CORS configured properly)
            const cookieToken = getCookie('UPLOAD_TOKEN');
            if (cookieToken) {
                localStorage.setItem('UPLOAD_TOKEN', cookieToken);
                console.log('[API Client] ✅ UPLOAD_TOKEN found in cookie:', cookieToken);
            }

            // Debug info
            if (!response.data?.uploadToken && !cookieToken) {
                console.log('[API Client] ⚠️ No UPLOAD_TOKEN found!');
                console.log('[API Client] Backend should return uploadToken in response body OR set cookie properly');
            }
        }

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
