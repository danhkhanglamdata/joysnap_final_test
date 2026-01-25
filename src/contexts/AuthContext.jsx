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
    const [isGuest, setIsGuest] = useState(false); // NEW: Guest state
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('joysnap_user');
        const savedGuest = localStorage.getItem('joysnap_is_guest'); // Check guest session

        if (savedUser) {
            try {
                const userData = JSON.parse(savedUser);
                setUser(userData);
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('joysnap_user');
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
        localStorage.setItem('joysnap_is_guest', 'true');
        localStorage.removeItem('joysnap_user');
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
                avatar: null,
                createdAt: new Date().toISOString()
            };

            setUser(userData);
            setIsAuthenticated(true);
            localStorage.setItem('joysnap_user', JSON.stringify(userData));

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
        localStorage.removeItem('joysnap_user');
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
                createdAt: new Date().toISOString()
            };

            setUser(newUser);
            setIsAuthenticated(true);
            localStorage.setItem('joysnap_user', JSON.stringify(newUser));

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
