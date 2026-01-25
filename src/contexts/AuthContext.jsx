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
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isGuest, setIsGuest] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('joysnap_user');
        const guestStatus = localStorage.getItem('joysnap_is_guest') === 'true';

        if (savedUser) {
            try {
                const userData = JSON.parse(savedUser);
                setUser(userData);
                setIsAuthenticated(true);
                setIsGuest(false);
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('joysnap_user');
            }
        } else if (guestStatus) {
            setIsGuest(true);
            setIsAuthenticated(false);
        }
        setIsLoading(false);
    }, []);

    /**
     * Login user
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise<boolean>} Success status
     */
    const login = async (email, password) => {
        try {
            // Mock user data for now
            const userData = {
                id: 1,
                email,
                name: 'Danh Khang',
                avatar: null,
                createdAt: new Date().toISOString()
            };

            setUser(userData);
            setIsAuthenticated(true);
            setIsGuest(false);
            localStorage.setItem('joysnap_user', JSON.stringify(userData));
            localStorage.removeItem('joysnap_is_guest');

            return true;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    };

    /**
     * Continue as guest
     */
    const loginAsGuest = () => {
        setIsGuest(true);
        setIsAuthenticated(false);
        setUser(null);
        localStorage.setItem('joysnap_is_guest', 'true');
        localStorage.removeItem('joysnap_user');
    };

    /**
     * Logout user
     */
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        setIsGuest(false);
        localStorage.removeItem('joysnap_user');
        localStorage.removeItem('joysnap_is_guest');
    };

    /**
     * Register new user
     * @param {Object} userData - User registration data
     * @returns {Promise<boolean>} Success status
     */
    const register = async (userData) => {
        try {
            // Mock user creation
            const newUser = {
                id: Date.now(),
                ...userData,
                createdAt: new Date().toISOString()
            };

            setUser(newUser);
            setIsAuthenticated(true);
            setIsGuest(false);
            localStorage.setItem('joysnap_user', JSON.stringify(newUser));
            localStorage.removeItem('joysnap_is_guest');

            return true;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    };

    const value = {
        user,
        isAuthenticated,
        isGuest,
        isLoading,
        login,
        loginAsGuest,
        logout,
        register
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
