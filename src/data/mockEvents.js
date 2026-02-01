/**
 * Mock Data for Events
 * Shared across HomeScreen, EventDetail, and Guest Flow
 */
export const mockEvents = [
    // ============================================
    // 1. STANDARD & POPULAR EVENTS
    // ============================================
    {
        id: 1,
        date: '20',
        month: 'Thg 12',
        isNewMonth: true,
        title: 'Triển lãm Nghệ thuật Đương đại "Sắc Màu Cuộc Sống"',
        shortCode: 'ART2026',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1545989253-02cc26577f88?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1080&h=1350&auto=format&fit=crop', // Vertical
            'https://images.unsplash.com/photo-1501472312651-726afe11f499?q=80&w=1920&h=1080&auto=format&fit=crop'  // Horizontal
        ],
        image: 'https://images.unsplash.com/photo-1545989253-02cc26577f88?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Art Space HCM',
        active: false,
        elementId: 'evt-art',
        comments: 15,
        description: 'Triển lãm quy tụ hơn 50 tác phẩm sơn dầu độc đáo từ các họa sĩ trẻ trên toàn quốc. Không gian trưng bày được thiết kế theo phong cách tối giản, tận dụng ánh sáng tự nhiên để làm nổi bật vẻ đẹp của từng bức tranh. Vé vào cửa miễn phí cho học sinh sinh viên.'
    },
    {
        id: 2,
        date: '24',
        month: 'Thg 12',
        isNewMonth: false,
        title: 'Tiệc Giáng Sinh Ngoài Trời - Acoustic & BBQ',
        shortCode: 'XMAS26',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1080&h=1080&auto=format&fit=crop'
        ],
        videos: [
            'https://assets.mixkit.co/videos/preview/mixkit-friends-with-sparklers-at-a-party-3456-large.mp4',
            'https://assets.mixkit.co/videos/preview/mixkit-bonfire-burning-in-the-snow-4089-large.mp4'
        ],
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Nhóm Bạn Thân',
        active: false,
        elementId: 'evt-xmas',
        comments: 28,
        description: 'Một đêm Giáng sinh ấm cúng bên ánh lửa trại, thưởng thức BBQ nóng hổi và những giai điệu Acoustic nhẹ nhàng. Đừng quên mang theo quà để tham gia tiết mục đổi quà bí mật nhé! Dress code: Đỏ & Trắng.'
    },

    // ============================================
    // 2. EDGE CASES: VIDEO ONLY
    // ============================================
    {
        id: 3,
        date: '31',
        month: 'Thg 12',
        isNewMonth: false,
        title: 'Khoảnh khắc Đếm ngược Pháo hoa 2027 🎆',
        shortCode: 'NYE27',
        privacy: 'public',
        // Images RỖNG để test logic KHÔNG hiện ảnh ở Home
        images: [],
        videos: [
            'https://assets.mixkit.co/videos/preview/mixkit-fireworks-burst-in-the-night-sky-4234-large.mp4',
            'https://assets.mixkit.co/videos/preview/mixkit-cheering-crowd-watching-fireworks-4168-large.mp4'
        ],
        image: null,
        author: 'City News',
        active: false,
        elementId: 'evt-video-only',
        comments: 42,
        description: 'Video quay lại khoảnh khắc bắn pháo hoa tuyệt đẹp tại bến Bạch Đằng. Góc quay flycam cực đỉnh bao quát toàn cảnh thành phố.'
    },

    // ============================================
    // 3. EDGE CASES: LONG TEXT TITLE & DESCRIPTION
    // ============================================
    {
        id: 4,
        date: '05',
        month: 'Thg 01',
        isNewMonth: true,
        title: 'Hội thảo: Ứng dụng Trí tuệ Nhân tạo (AI) trong Y học và Chăm sóc Sức khỏe Cộng đồng - Những thách thức và cơ hội trong kỷ nguyên số hóa toàn cầu',
        shortCode: 'AI_MED',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1080&h=1080&auto=format&fit=crop',
        ],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1080&h=1080&auto=format&fit=crop',
        author: 'Dr. Strange',
        active: false,
        elementId: 'evt-long-title',
        description: 'Bài tham luận tập trung vào các vấn đề: 1. AI chẩn đoán hình ảnh. 2. Robot phẫu thuật từ xa. 3. Phân tích gen và y học cá thể hóa. Rất mong nhận được sự quan tâm của các y bác sĩ và sinh viên ngành Y. Đây là một cơ hội hiếm có để lắng nghe những chia sẻ từ các chuyên gia đầu ngành đến từ Harvard và Johns Hopkins.'
    },

    // ============================================
    // 4. GALLERY MODE (MANY IMAGES)
    // ============================================
    {
        id: 5,
        date: '12',
        month: 'Thg 01',
        isNewMonth: false,
        title: 'Wedding Album: T & H - Trăm năm hạnh phúc',
        shortCode: 'WED_TH',
        privacy: 'private',
        accessCode: 'LOVE',
        images: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511285560982-1351c4f63525?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520854221256-17451cc330e7?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Studio 1990',
        active: false,
        elementId: 'evt-gallery-wedding',
        description: 'Những khoảnh khắc đẹp nhất trong ngày trọng đại của Tú và Hương. Cảm ơn mọi người đã đến chung vui!'
    },

    // ============================================
    // 5. TEXT ONLY (NO MEDIA)
    // ============================================
    {
        id: 6,
        date: '15',
        month: 'Thg 01',
        isNewMonth: false,
        title: '✍️ GÓC TÂM SỰ: Chuyện nghề lập trình',
        shortCode: 'DEV_LOG',
        privacy: 'public',
        images: [],
        videos: [],
        image: null,
        author: 'Coder Cô Đơn',
        active: false,
        elementId: 'evt-text-only',
        description: 'Hôm nay mình muốn chia sẻ một chút về con đường trở thành Fullstack Developer. Không phải lúc nào cũng trải đầy hoa hồng như mọi người nghĩ đâu. Có những đêm thức trắng fix bug, có những lúc muốn bỏ cuộc vì công nghệ thay đổi quá nhanh... Nhưng rồi niềm đam mê lại kéo mình dậy.'
    },

    // ============================================
    // 6. SPECIAL TYPES
    // ============================================
    {
        id: 7,
        date: '22',
        month: 'Thg 01',
        isNewMonth: false,
        title: 'Team Building 2026 - Vượt qua thử thách',
        shortCode: 'TEAM26',
        privacy: 'organization',
        images: [
            'https://images.unsplash.com/photo-1528605105345-5344ea20e269?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        videos: [
            'https://assets.mixkit.co/videos/preview/mixkit-group-of-friends-running-happily-3947-large.mp4'
        ],
        image: 'https://images.unsplash.com/photo-1528605105345-5344ea20e269?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'HR Dept',
        active: false,
        elementId: 'evt-teambuilding',
        description: 'Chuyến đi 2 ngày 1 đêm tại Madagui. Mọi người đã cùng nhau vượt qua các trò chơi vận động liên hoàn, thi nấu ăn và đốt lửa trại.'
    },

    {
        id: 8,
        date: '30',
        month: 'Thg 01',
        isNewMonth: false,
        title: 'Coffee Talk: Khởi nghiệp 0 đồng',
        shortCode: 'STARTUP',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515168816178-54e16fb3e618?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Shark Hung',
        active: false,
        elementId: 'evt-startup',
        description: 'Buổi chia sẻ thân mật tại The Coffee House với sự tham gia của 20 founder trẻ.'
    },

    // ============================================
    // 7. TRAVEL SERIES
    // ============================================
    {
        id: 9,
        date: '02',
        month: 'Thg 02',
        isNewMonth: true,
        title: 'Hành trình Tây Bắc - Mùa hoa mận nở',
        shortCode: 'TRAVEL_nw',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1080&h=1350&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1920&h=1080&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Wanderlust',
        active: false,
        elementId: 'evt-travel',
        description: '3 ngày 2 đêm tại Mộc Châu. Săn mây Tà Xùa và check-in đồi chè trái tim.'
    },

    {
        id: 10,
        date: '14',
        month: 'Thg 02',
        isNewMonth: false,
        title: 'Valentine Đỏ',
        shortCode: 'LOVE26',
        privacy: 'private',
        images: [
            'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Anonymous',
        active: false,
        elementId: 'evt-val',
        description: 'Chỉ hai ta.'
    },
    // New test event for ShortCode Guest Flow
    {
        id: 'TEST_GUEST',
        date: '25',
        month: 'Thg 01',
        isNewMonth: false,
        title: 'Sự Kiện Test Khách',
        shortCode: 'X7K9M2',
        privacy: 'public',
        images: [
            'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Test Host',
        description: 'Sự kiện này dành cho việc kiểm thử tính năng khách mời.'
    },
    // Tiệc Sinh Nhật Bí Mật (Private Event Test Case)
    {
        id: 11,
        date: '18',
        month: 'Thg 11',
        isNewMonth: false,
        title: 'Tiệc Sinh Nhật Bí Mật',
        shortCode: 'SECRET',
        accessCode: '1234',
        privacy: 'private',
        images: [
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1080&h=1350&auto=format&fit=crop'
        ],
        image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1080&h=1350&auto=format&fit=crop',
        author: 'Bestie',
        active: false,
        elementId: 'event-7'
    },
    // ============================================
    // TEST CASE: TITLE ONLY + NO COMMENTS
    // ============================================
    {
        id: 999,
        date: '28',
        month: 'Thg 02',
        isNewMonth: false,
        title: 'Thông báo: Cuộc họp Team hàng tuần - Thứ 2 lúc 9h sáng',
        shortCode: 'MEET_999',
        privacy: 'public',
        images: [],
        videos: [],
        image: null,
        author: 'Admin',
        active: false,
        elementId: 'evt-no-media-no-comments',
        comments: 0,
        description: 'Họp giao ban tuần đầu tiên của tháng 3. Mọi người chuẩn bị báo cáo tiến độ công việc. Meeting link sẽ được gửi qua email.'
    }
];
