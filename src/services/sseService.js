/**
 * SSE Service - Handles real-time notifications via Server-Sent Events
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://84.247.147.193:8080';
const SSE_URL = `${BASE_URL}/api/v1/sse/subscribe`;

let controller = null;
let reconnectTimeout = null;
let retryCount = 0;
const MAX_RETRY_DELAY = 30000; // 30 seconds

/**
 * Subscribes to Server-Sent Events for notifications
 * @param {Function} onCommentReceived - Callback when a COMMENT event is received
 */
export const subscribeToNotifications = (onCommentReceived) => {
    // Clean up existing connection if any
    stopSubscription();

    const accessToken = localStorage.getItem('Joysnap_access_token');
    if (!accessToken) {
        // console.warn('SSE Service: No access token found, skipping subscription.');
        return;
    }

    controller = new AbortController();
    const signal = controller.signal;

    const connect = async () => {
        try {
            const response = await fetch(SSE_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Accept': 'text/event-stream',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({}), // Empty body as per screenshot "No parameters"
                signal
            });

            if (!response.ok) {
                throw new Error(`SSE connection failed: ${response.statusText}`);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            // Reset retry count on successful connection
            retryCount = 0;

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                // Split by double newline (standard SSE event separator)
                const parts = buffer.split('\n\n');
                buffer = parts.pop(); // Keep the last partial event in the buffer

                for (const part of parts) {
                    processSSEEvent(part, onCommentReceived);
                }
            }
        } catch (error) {
            if (error.name === 'AbortError') {
                // console.log('SSE Service: Connection aborted.');
                return;
            }

            console.error('SSE Service Error:', error);
            handleReconnect(onCommentReceived);
        }
    };

    connect();
};

/**
 * Processes a single SSE event block
 */
const processSSEEvent = (eventBlock, onCommentReceived) => {
    const lines = eventBlock.split('\n');
    let eventType = null;
    let eventData = null;

    for (const line of lines) {
        if (line.startsWith('event:')) {
            eventType = line.replace('event:', '').trim();
        } else if (line.startsWith('data:')) {
            eventData = line.replace('data:', '').trim();
        }
    }

    if (eventType === 'COMMENT' && eventData !== null) {
        const count = parseInt(eventData, 10);
        if (!isNaN(count)) {
            // console.log(`SSE Service: Received COMMENT count: ${count}`);
            onCommentReceived(count);
        }
    }
};

/**
 * Handles reconnection with exponential backoff
 */
const handleReconnect = (onCommentReceived) => {
    stopSubscription();

    const delay = Math.min(1000 * Math.pow(2, retryCount), MAX_RETRY_DELAY);
    retryCount++;

    // console.log(`SSE Service: Reconnecting in ${delay}ms... (Attempt ${retryCount})`);
    reconnectTimeout = setTimeout(() => {
        subscribeToNotifications(onCommentReceived);
    }, delay);
};

/**
 * Stops the current SSE subscription
 */
export const stopSubscription = () => {
    if (controller) {
        controller.abort();
        controller = null;
    }
    if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = null;
    }
};
