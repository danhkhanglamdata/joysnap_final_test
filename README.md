# joySnap - Make Your Memory Become Memorable

**joySnap** là một ứng dụng Web App Mobile (PWA) tập trung vào việc tạo và chia sẻ những khoảnh khắc, kỉ niệm đáng nhớ một cách dễ dàng và nhanh chóng. Dự án được thiết kế theo tư duy "Mobile First", mang lại trải nghiệm như một ứng dụng Native ngay trên trình duyệt.

## 📱 Loại hình dự án
- **Platform**: Web App Mobile (PWA).
- **Mục tiêu**: Tối ưu hóa trải nghiệm trên thiết bị di động, hỗ trợ cài đặt (Add to Home Screen) và sử dụng mượt mà như native app.

## 🛠️ Công nghệ sử dụng (Tech Stack)
- **Core**: ReactJS (Vite Template).
- **Language**: JavaScript (ES6+).
- **Styling**: TailwindCSS (Utility-first CSS).
- **Animations**: Framer Motion (swipe gestures, scroll animations).
- **Icons**: Lucide React.
- **PWA**: vite-plugin-pwa (Offline support, Installable).

## 🚀 Cài đặt và Chạy dự án

```bash
# Clone dự án
git clone <repository-url>
cd joysnap-app-version-claude

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
```

## 📂 Cấu trúc Components

```
src/components/
├── WelcomeScreen.jsx      # Màn hình chào mừng (Splash/Landing)
├── HomeScreen.jsx         # Màn hình chính (Timeline Events)
├── EventCard.jsx          # Card hiển thị event với scroll animations
├── EventDetailPage.jsx    # Trang chi tiết sự kiện (swipe gallery)
├── EventComments.jsx      # Masonry grid cho lời chia sẻ (40+ mock items)
├── CommentDetailView.jsx  # Lightbox xem chi tiết comment (swipe navigation)
├── CreateEvent.jsx        # Form tạo sự kiện
├── TabBar.jsx             # Navigation bar dưới cùng
├── RegistrationLayout.jsx # Layout cho flow đăng ký
├── StepName.jsx           # Bước nhập tên
├── StepEmail.jsx          # Bước nhập email
├── StepDOB.jsx            # Bước nhập ngày sinh
└── StepPassword.jsx       # Bước nhập mật khẩu
```

## ✨ Tính năng đã hoàn thành

### ✅ Home Screen
- Timeline events với scroll-driven animations
- Filter bar theo danh mục
- Tab Bar navigation

### ✅ Event Detail
- Image carousel với swipe support
- Thông tin sự kiện (tiêu đề, mô tả, địa điểm, thời gian)
- Nút chia sẻ cảm xúc

### ✅ Event Comments (Lời Chia Sẻ)
- **Masonry 3-column layout**
- Hỗ trợ: Text, Image, Video, GIF
- Hiệu ứng nổi (shadow) cho từng card
- Nút input chia sẻ mới (glassmorphism)

### ✅ Comment Detail View (Lightbox)
- Nền đen, media hiển thị to
- **Swipe trái/phải** để chuyển comment
- Counter hiển thị vị trí (VD: 5/40)
- Nút "Xem thêm" cho text dài
- Keyboard navigation (← → Esc)

## 🎨 Design System

- **Primary Color**: `#ff5722` (Deep Orange)
- **Background**: `#faf9f9` (Light Gray)
- **Card Shadow**: `0 2px 8px rgba(0,0,0,0.08)`
- **Border Radius**: `xl` (12px), `2xl` (16px)
- **Font**: System default

## 📝 License

MIT License - Dự án mã nguồn mở.
