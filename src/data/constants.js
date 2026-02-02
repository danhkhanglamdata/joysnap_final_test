/**
 * Application Constants
 * Global constants used throughout the app
 */

// App Information
export const APP_NAME = 'Joysnap';
export const APP_TAGLINE = 'Make Your Memory Become Memorable';
export const APP_VERSION = '1.0.0';

// API Configuration
// Note: Vite uses import.meta.env instead of process.env
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Storage Keys
export const STORAGE_KEYS = {
    USER: 'Joysnap_user',
    AUTH_TOKEN: 'Joysnap_token',
    INSTALL_BANNER_DISMISSED: 'Joysnap_install_dismissed',
    THEME: 'Joysnap_theme'
};

// UI Constants
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm'];

export const TOAST_DURATION = 3000; // 3 seconds
export const INSTALL_BANNER_COOLDOWN = 7 * 24 * 60 * 60 * 1000; // 7 days

// Validation
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_EVENT_TITLE_LENGTH = 100;
export const MAX_EVENT_DESCRIPTION_LENGTH = 500;
export const MAX_THANKS_CARD_MESSAGE_LENGTH = 200;

// Pagination
export const EVENTS_PER_PAGE = 20;
export const COMMENTS_PER_PAGE = 30;

// Colors
export const COLORS = {
    PRIMARY: '#ff5722',
    SECONDARY: '#f4511e',
    SUCCESS: '#4caf50',
    ERROR: '#f44336',
    WARNING: '#ff9800',
    INFO: '#2196f3',
    BACKGROUND: '#faf9f9',
    DARK_BG: '#09090b'
};

// Routes
export const ROUTES = {
    HOME: '/home',
    WELCOME: '/',
    REGISTER: '/register',
    EVENT_DETAIL: '/event/:eventId',
    EVENT_CREATE: '/event/create',
    EVENT_THANKS: '/event/thanks',
    EVENT_SHARE: '/event/share',
    SCAN: '/scan'
};
