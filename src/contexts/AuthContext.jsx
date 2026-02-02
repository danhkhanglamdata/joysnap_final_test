import React, { createContext, useState, useEffect } from 'react';

/**
 * AuthContext - Quản lý authentication state
 * 
 * Provides:
 * - user: Current user object
 * - isAuthenticated: Boolean authentication status
 * - isLoading: Loading state during initialization
 * - login: Function to login user
 * - logout: Function to logout user
 * - register: Function to register new user
 */
// Default White Avatar (SVG Base64)
export const DEFAULT_AVATAR = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTEyIDEyQzE0Ljc2MTQgMTIgMTcgOS43NjE0MiAxNyA3QzE3IDQuMjM4NTggMTQuNzYxNCAyIDEyIDJDOTLjIzODU4IDIgNyA0LjIzODU4IDcgN0M3IDkuNzYxNDIgOS4yMzg1OCAxMiAxMiAxMloiIGZpbGw9IiNFNUU3RUIiLz4KPHBhdGggZD0iTTEyLjAwMDIgMTQuNUM2Ljk5MDE2IDE0LjUgMi45MTAxNiAxNy44NiAyLjkxMDE2IDIySDIxLjA5MDJDMjEuMDkwMiAxNy44NiAxNy4wMTAyIDE0LjUgMTIuMDAwMiAxNC41WiIgZmlsbD0iI0U1RTdFQiIvPgo8L3N2Zz4=";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isGuest, setIsGuest] = useState(false); // NEW: Guest state
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('Joysnap_user');
        const savedGuest = localStorage.getItem('Joysnap_is_guest'); // Check guest session

        if (savedUser) {
            try {
                const userData = JSON.parse(savedUser);
                // Ensure avatar has default
                if (!userData.avatar) {
                    userData.avatar = DEFAULT_AVATAR;
                }
                setUser(userData);
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('Joysnap_user');
            }
        } else if (savedGuest === 'true') {
            setIsGuest(true);
        }
        setIsLoading(false);
    }, []);

    /**
     * Login as Guest
     * Sets guest state and clears any existing user session
     */
    const loginAsGuest = () => {
        setIsGuest(true);
        setIsAuthenticated(false);
        setUser(null);
        localStorage.setItem('Joysnap_is_guest', 'true');
        localStorage.removeItem('Joysnap_user');
    };

    /**
     * Login user
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise<boolean>} Success status
     */
    const login = async (email, password) => {
        try {
            // TODO: Backend API call
            // const response = await fetch('/api/auth/login', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify({ email, password })
            // });
            // const userData = await response.json();

            // Mock user data for now
            const userData = {
                id: 1,
                email,
                name: 'Danh Khang',
                avatar: DEFAULT_AVATAR,
                createdAt: new Date().toISOString()
            };

            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('Joysnap_user', JSON.stringify(userData));

            return true;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    };

    /**
     * Logout user
     */
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('Joysnap_user');
    };

    /**
     * Register new user
     * @param {Object} userData - User registration data
     * @returns {Promise<boolean>} Success status
     */
    const register = async (userData) => {
        try {
            // TODO: Backend API call
            // const response = await fetch('/api/auth/register', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(userData)
            // });
            // const newUser = await response.json();

            // Mock user creation
            const newUser = {
                id: Date.now(),
                ...userData,
                avatar: DEFAULT_AVATAR,
                createdAt: new Date().toISOString()
            };

            setUser(newUser);
            setIsAuthenticated(true);
            localStorage.setItem('Joysnap_user', JSON.stringify(newUser));

            return true;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    };

    const value = {
        user,
        isAuthenticated,
        isGuest, // NEW
        isLoading,
        login,
        logout,
        loginAsGuest, // NEW
        register
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
