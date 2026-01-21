import { useContext } from 'react';
import { UIContext } from '../contexts/UIContext';

/**
 * useUI - Custom hook to access UIContext
 * 
 * Usage:
 * const { showToast, openModal, closeModal } = useUI();
 * 
 * @throws {Error} If used outside UIProvider
 * @returns {Object} UI context value
 */
export const useUI = () => {
    const context = useContext(UIContext);

    if (!context) {
        throw new Error('useUI must be used within UIProvider');
    }

    return context;
};
