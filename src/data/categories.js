/**
 * Event Categories
 * Static data - không cần fetch từ API
 */
export const categories = [
    {
        id: 'all',
        name: 'All Event',
        icon: '🎉',
        color: '#ff5722'
    },
    {
        id: 'birthday',
        name: 'Birthday',
        icon: '🎂',
        color: '#e91e63'
    },
    {
        id: 'company',
        name: 'Company',
        icon: '🏢',
        color: '#2196f3'
    },
    {
        id: 'family',
        name: 'Family',
        icon: '👨‍👩‍👧‍👦',
        color: '#4caf50'
    },
    {
        id: 'travel',
        name: 'Du Lịch',
        icon: '✈️',
        color: '#00bcd4'
    },
    {
        id: 'food',
        name: 'Ăn Uống',
        icon: '🍔',
        color: '#ff9800'
    }
];

/**
 * Privacy options for events
 */
export const privacyOptions = [
    {
        value: 'public',
        label: 'Public',
        icon: '🌍',
        description: 'Ai cũng có thể xem'
    },
    {
        value: 'private',
        label: 'Private',
        icon: '🔒',
        description: 'Chỉ người được mời'
    },
    {
        value: 'only_me',
        label: 'Only Me',
        icon: '👤',
        description: 'Chỉ mình tôi'
    }
];

/**
 * Get category by ID
 * @param {string} id - Category ID
 * @returns {Object|null} Category object or null
 */
export const getCategoryById = (id) => {
    return categories.find(cat => cat.id === id) || null;
};

/**
 * Get privacy option by value
 * @param {string} value - Privacy value
 * @returns {Object|null} Privacy option or null
 */
export const getPrivacyOption = (value) => {
    return privacyOptions.find(opt => opt.value === value) || null;
};
