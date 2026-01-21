import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

/**
 * useAuth - Custom hook to access AuthContext
 * 
 * Usage:
 * const { user, isAuthenticated, login, logout } = useAuth();
 * 
 * @throws {Error} If used outside AuthProvider
 * @returns {Object} Auth context value
 */
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
};
