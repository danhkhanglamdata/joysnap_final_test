/**
 * Mock Events Data
 * TODO: Replace with API call to /api/events
 * 
 * This file contains sample event data for development and testing.
 * When backend is ready, replace with actual API calls.
 */

export const mockEvents = [
    {
        id: 1,
        date: '12',
        month: 'Nov',
        isNewMonth: true,
        title: 'Bảo Tàng Lịch Sử 1945',
        images: [
            // Portrait - 1080x1350 (4:5)
            'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1080&h=1350&auto=format&fit=crop',
            // Landscape - 1920x1080 (16:9)
            'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=1920&h=1080&auto=format&fit=crop',
            // Square - 1080x1080 (1:1)
            'https://images.unsplash.com/photo-1465101162946-4377e57745c3?q=80&w=1080&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Danh Khang',
        active: false
    },
    {
        id: 2,
        date: '23',
        month: 'Nov',
        isNewMonth: false,
        title: 'Giải Cứu Thế Giới 2026',
        images: [
            'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1080&h=1920&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2400&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Danh Khang',
        active: false
    },
    {
        id: 3,
        date: '28',
        month: 'Nov',
        isNewMonth: false,
        title: 'Kí Sự Họp Lớp - Kỷ niệm 10 năm ngày ra trường của tập thể lớp 12A3 siêu quậy và đáng nhớ nhất hệ mặt trời',
        images: [
            'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1080&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2400&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Lớp 12A3',
        active: false
    },
    {
        id: 4,
        date: '29',
        month: 'Dec',
        isNewMonth: false,
        title: 'Hội Yêu Rau Xanh',
        images: [
            'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1599553535973-776472b53641?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1080&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Team Green',
        active: false
    },
    {
        id: 5,
        date: '01',
        month: 'Dec',
        isNewMonth: true,
        title: 'Lễ Hội Mùa Thu',
        images: [
            'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1920&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1507608869274-2c3301a1e89b?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Ban Tổ Chức',
        active: false
    },
    {
        id: 6,
        date: '05',
        month: 'Dec',
        isNewMonth: false,
        title: 'Workshop Nhiếp Ảnh',
        images: [
            'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1080&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Photo Club',
        active: false
    },
    {
        id: 7,
        date: '10',
        month: 'Dec',
        isNewMonth: false,
        title: 'Trại Hè Sáng Tạo 2026',
        images: [
            'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1920&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Youth Team',
        active: false
    },
    {
        id: 8,
        date: '15',
        month: 'Dec',
        isNewMonth: false,
        title: 'Concert Nhạc Indie',
        images: [
            'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1080&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Music Lovers',
        active: false
    },
    {
        id: 9,
        date: '20',
        month: 'Dec',
        isNewMonth: false,
        title: 'Chuyến Đi Phượt Núi',
        images: [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1080&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Adventure Squad',
        active: false
    },
    {
        id: 10,
        date: '25',
        month: 'Dec',
        isNewMonth: false,
        title: 'Tiệc Giáng Sinh 2026',
        images: [
            'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?q=80&w=1920&h=1080&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Christmas Team',
        active: false
    },
    {
        id: 11,
        date: '28',
        month: 'Dec',
        isNewMonth: false,
        title: 'Họp Mặt Đầu Năm 2027',
        author: 'Office Team',
        active: false
    },
    {
        id: 12,
        date: '05',
        month: 'Jan',
        isNewMonth: true,
        title: 'Khóa Học Lập Trình Cơ Bản',
        author: 'Tech Academy',
        active: false
    },
    {
        id: 13,
        date: '08',
        month: 'Jan',
        isNewMonth: false,
        title: 'Buổi Chia Sẻ Kinh Nghiệm Làm Việc',
        author: 'Career Hub',
        active: false
    },
    {
        id: 14,
        date: '12',
        month: 'Jan',
        isNewMonth: false,
        title: 'Tổng Kết Dự Án Quý 4/2026',
        author: 'Project Manager',
        active: false
    },
    {
        id: 15,
        date: '15',
        month: 'Jan',
        isNewMonth: false,
        title: 'Cuộc Thi Sáng Tạo Nội Dung',
        author: 'Marketing Team',
        active: false
    },
    {
        id: 16,
        date: '18',
        month: 'Jan',
        isNewMonth: false,
        title: 'Triển Lãm Nghệ Thuật Đương Đại Việt Nam: Hành Trình Khám Phá Văn Hóa Truyền Thống Qua Góc Nhìn Hiện Đại Của Các Nghệ Sĩ Trẻ',
        author: 'Art Gallery',
        active: false
    }
];

/**
 * Get events by category
 * @param {string} category - Category filter ('all', 'birthday', 'company', 'family')
 * @returns {Array} Filtered events
 */
export const getEventsByCategory = (category) => {
    if (category === 'all') return mockEvents;
    // TODO: Add category field to events and filter
    return mockEvents;
};

/**
 * Get event by ID
 * @param {number} id - Event ID
 * @returns {Object|null} Event object or null
 */
export const getEventById = (id) => {
    return mockEvents.find(event => event.id === id) || null;
};
