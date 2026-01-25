import React, { createContext, useState, useCallback } from 'react';

/**
 * EventContext - Quản lý events state và operations
 * 
 * Provides:
 * - events: Array of events
 * - selectedEvent: Currently selected event
 * - isLoading: Loading state
 * - fetchEvents: Fetch events from API
 * - createEvent: Create new event
 * - updateEvent: Update existing event
 * - deleteEvent: Delete event
 */
export const EventContext = createContext();

export const EventProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    /**
     * Fetch events from API
     * @param {Object} filters - Optional filters (category, date, etc.)
     */
    const fetchEvents = useCallback(async (filters = {}) => {
        setIsLoading(true);
        try {
            // TODO: Backend API call
            // const queryParams = new URLSearchParams(filters);
            // const response = await fetch(`/api/events?${queryParams}`);
            // const data = await response.json();
            // setEvents(data);

            // For now, return empty (will use mock data in components)
            // console.log('Fetching events with filters:', filters);

            return true;
        } catch (error) {
            console.error('Error fetching events:', error);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Create new event
     * @param {Object} eventData - Event data
     * @returns {Promise<Object|null>} Created event or null
     */
    const createEvent = useCallback(async (eventData) => {
        try {
            // TODO: Backend API call
            // const response = await fetch('/api/events', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(eventData)
            // });
            // const newEvent = await response.json();

            // Mock event creation
            const newEvent = {
                id: Date.now(),
                ...eventData,
                createdAt: new Date().toISOString(),
                author: 'Danh Khang', // From AuthContext
                participants: 1,
                comments: 0
            };

            setEvents(prev => [newEvent, ...prev]);
            return newEvent;
        } catch (error) {
            console.error('Error creating event:', error);
            return null;
        }
    }, []);

    /**
     * Update existing event
     * @param {number} eventId - Event ID
     * @param {Object} updates - Updated fields
     * @returns {Promise<boolean>} Success status
     */
    const updateEvent = useCallback(async (eventId, updates) => {
        try {
            // TODO: Backend API call
            // const response = await fetch(`/api/events/${eventId}`, {
            //   method: 'PATCH',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(updates)
            // });

            setEvents(prev =>
                prev.map(event =>
                    event.id === eventId ? { ...event, ...updates } : event
                )
            );

            if (selectedEvent?.id === eventId) {
                setSelectedEvent(prev => ({ ...prev, ...updates }));
            }

            return true;
        } catch (error) {
            console.error('Error updating event:', error);
            return false;
        }
    }, [selectedEvent]);

    /**
     * Delete event
     * @param {number} eventId - Event ID
     * @returns {Promise<boolean>} Success status
     */
    const deleteEvent = useCallback(async (eventId) => {
        try {
            // TODO: Backend API call
            // await fetch(`/api/events/${eventId}`, { method: 'DELETE' });

            setEvents(prev => prev.filter(event => event.id !== eventId));

            if (selectedEvent?.id === eventId) {
                setSelectedEvent(null);
            }

            return true;
        } catch (error) {
            console.error('Error deleting event:', error);
            return false;
        }
    }, [selectedEvent]);

    const value = {
        events,
        selectedEvent,
        isLoading,
        setSelectedEvent,
        fetchEvents,
        createEvent,
        updateEvent,
        deleteEvent
    };

    return (
        <EventContext.Provider value={value}>
            {children}
        </EventContext.Provider>
    );
};
