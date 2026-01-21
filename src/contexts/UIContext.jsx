import React, { createContext, useState, useCallback } from 'react';

/**
 * UIContext - Quản lý UI state (toasts, modals, loading)
 * 
 * Provides:
 * - toasts: Array of toast notifications
 * - modals: Object of modal states
 * - isGlobalLoading: Global loading state
 * - showToast: Show toast notification
 * - openModal: Open modal
 * - closeModal: Close modal
 */
export const UIContext = createContext();

export const UIProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const [modals, setModals] = useState({});
    const [isGlobalLoading, setIsGlobalLoading] = useState(false);

    /**
     * Show toast notification
     * @param {string} message - Toast message
     * @param {string} type - Toast type ('success', 'error', 'info', 'warning')
     * @param {number} duration - Duration in ms (default: 3000)
     */
    const showToast = useCallback((message, type = 'info', duration = 3000) => {
        const id = Date.now();
        const toast = { id, message, type };

        setToasts(prev => [...prev, toast]);

        // Auto remove after duration
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, duration);

        return id;
    }, []);

    /**
     * Remove toast manually
     * @param {number} toastId - Toast ID to remove
     */
    const removeToast = useCallback((toastId) => {
        setToasts(prev => prev.filter(t => t.id !== toastId));
    }, []);

    /**
     * Open modal
     * @param {string} modalName - Modal identifier
     * @param {Object} data - Optional data to pass to modal
     */
    const openModal = useCallback((modalName, data = null) => {
        setModals(prev => ({
            ...prev,
            [modalName]: { isOpen: true, data }
        }));
    }, []);

    /**
     * Close modal
     * @param {string} modalName - Modal identifier
     */
    const closeModal = useCallback((modalName) => {
        setModals(prev => ({
            ...prev,
            [modalName]: { isOpen: false, data: null }
        }));
    }, []);

    /**
     * Close all modals
     */
    const closeAllModals = useCallback(() => {
        setModals({});
    }, []);

    const value = {
        toasts,
        modals,
        isGlobalLoading,
        setIsGlobalLoading,
        showToast,
        removeToast,
        openModal,
        closeModal,
        closeAllModals
    };

    return (
        <UIContext.Provider value={value}>
            {children}
        </UIContext.Provider>
    );
};
