import { useState, useEffect } from 'react';

/**
 * useMediaQuery - Hook to detect media query match
 * @param {string} query - CSS media query string (e.g. '(min-width: 1024px)')
 * @returns {boolean} - True if matches
 */
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(query);
        if (media.matches !== matches) {
            setMatches(media.matches);
        }

        const listener = () => setMatches(media.matches);
        media.addEventListener('change', listener);

        return () => media.removeEventListener('change', listener);
    }, [matches, query]);

    return matches;
}
