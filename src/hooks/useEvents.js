import { useContext } from 'react';
import { EventContext } from '../contexts/EventContext';

/**
 * useEvents - Custom hook to access EventContext
 * 
 * Usage:
 * const { events, createEvent, updateEvent, deleteEvent } = useEvents();
 * 
 * @throws {Error} If used outside EventProvider
 * @returns {Object} Event context value
 */
export const useEvents = () => {
    const context = useContext(EventContext);

    if (!context) {
        throw new Error('useEvents must be used within EventProvider');
    }

    return context;
};
