# joySnap - Make Your Memory Become Memorable

**joySnap** là một ứng dụng Web App Mobile (PWA) tập trung vào việc tạo và chia sẻ những khoảnh khắc, kỉ niệm đáng nhớ một cách dễ dàng và nhanh chóng. Dự án được thiết kế theo tư duy "Mobile First", mang lại trải nghiệm như một ứng dụng Native ngay trên trình duyệt.

## 📱 Loại hình dự án
- **Platform**: Web App Mobile (PWA).
- **Mục tiêu**: Tối ưu hóa trải nghiệm trên thiết bị di động, hỗ trợ cài đặt (Add to Home Screen) và sử dụng mượt mà như native app.

## 🛠️ Công nghệ sử dụng (Tech Stack)
- **Core**: ReactJS (Vite Template).
- **Language**: JavaScript (ES6+).
- **Styling**: TailwindCSS (dễ dàng tùy biến, Utility-first).
- **Animations**: Framer Motion (cho các hiệu ứng chuyển động mượt mà, complex gestures).
- **Icons**: Lucide React.
- **PWA**: vite-plugin-pwa (Offline support, Installable).

## 🚀 Tính năng chính (Features)

### 1. Authentication (Xác thực)
- **Đăng ký / Đăng nhập**: Người dùng tạo tài khoản để quản lý các kỉ niệm cá nhân.
- Giao diện thân thiện, bảo mật.

### 2. Quản lý Sự kiện (Events)
- **Tạo sự kiện**: Người dùng có thể tạo một "Event" (tương tự bài đăng Facebook).
- **Nội dung**: Bao gồm Tiêu đề, Hình ảnh/Video, Mô tả, Thời gian, Địa điểm.
- **Chia sẻ**: Sau khi tạo, hệ thống sinh ra **Link chia sẻ** hoặc **Mã QR** (tương tự nhóm Zalo) để mời người khác tham gia.

### 3. Chi tiết Sự kiện (Event Detail)
- Xem thông tin chi tiết của một sự kiện.
- Hiệu ứng tương tác hấp dẫn (Scroll-driven animations).
- Danh sách người tham gia, bình luận (nếu có).

### 4. Truy cập nhanh & Khách (Guest Access)
- **Scan QR / Link Access**: Cho phép người dùng quét mã hoặc truy cập link để vào thẳng sự kiện dưới dạng Web App.
- **Không cần đăng nhập**: Hỗ trợ chế độ khách (Guest) để xem và chia sẻ khoảnh khắc vào sự kiện mà không bắt buộc phải có tài khoản ngay lập tức.

### 5. Hồ sơ cá nhân (Profile)
- Trang cá nhân của người dùng.
- Quản lý danh sách các sự kiện đã tạo và đã tham gia.

## 📂 Cấu trúc dự án
src/
├── components/   # Các thành phần giao diện tái sử dụng (Button, Card, Inputs...)
├── pages/        # Các màn hình chính (Home, Login, Profile...)
├── assets/       # Hình ảnh, icons, fonts
├── App.jsx       # Main Application Component
└── main.jsx      # Entry Point
