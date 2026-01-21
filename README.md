# joySnap - Make Your Memory Become Memorable

**joySnap** là một ứng dụng Web App Mobile (PWA) tập trung vào việc tạo và chia sẻ những khoảnh khắc, kỉ niệm đáng nhớ một cách dễ dàng và nhanh chóng. Dự án được thiết kế theo tư duy "Mobile First", mang lại trải nghiệm như một ứng dụng Native ngay trên trình duyệt.

## 📱 Loại hình dự án
- **Platform**: Web App Mobile (PWA - Progressive Web App)
- **Mục tiêu**: Tối ưu hóa trải nghiệm trên thiết bị di động, hỗ trợ cài đặt (Add to Home Screen) và sử dụng mượt mà như native app.
- **Design Approach**: Mobile First, responsive container với max-width 448px (max-w-md)

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

| Công nghệ | Version | Mục đích |
|-----------|---------|----------|
| **React** | 19.2.0 | Core UI Framework |
| **Vite** | 7.2.4 | Build tool & Dev server |
| **TailwindCSS** | 3.4.17 | Utility-first CSS styling |
| **Framer Motion** | 12.26.2 | Animations & gestures |
| **Lucide React** | 0.562.0 | Icon library |
| **react-router-dom** | 7.12.0 | Routing (chưa sử dụng) |
| **qrcode.react** | 4.2.0 | Tạo QR Code |
| **@yudiel/react-qr-scanner** | - | Quét QR từ camera |
| **clsx + tailwind-merge** | - | Utility class merging |
| **vite-plugin-pwa** | 1.2.0 | PWA support |

---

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

# Preview production build
npm run preview

# Chạy lint
npm run lint
```

**Development Server**: Mặc định chạy tại `http://localhost:5173`

---

## 📁 Cấu trúc dự án

```
joysnap-app-version-claude/
├── public/                    # Static assets
├── src/
│   ├── assets/               # Hình ảnh, fonts
│   ├── components/           # 18 React components
│   │   ├── WelcomeScreen.jsx       # Màn hình chào mừng
│   │   ├── HomeScreen.jsx          # Timeline events chính
│   │   ├── EventCard.jsx           # Card event với scroll animations
│   │   ├── EventDetailPage.jsx     # Chi tiết event (swipe gallery)
│   │   ├── EventDetailCompleted.jsx# Detail sau khi tạo event
│   │   ├── EventComments.jsx       # Masonry grid bình luận
│   │   ├── CommentDetailView.jsx   # Lightbox xem comment
│   │   ├── CreateEvent.jsx         # Form tạo event (~45KB)
│   │   ├── ThanksCard.jsx          # Tạo thiệp cảm ơn
│   │   ├── ThanksCardReveal.jsx    # Hiệu ứng lật thiệp
│   │   ├── EventShareScreen.jsx    # Chia sẻ QR/Link
│   │   ├── ScanQRScreen.jsx        # Quét mã QR
│   │   ├── TabBar.jsx              # Navigation bar dưới
│   │   ├── RegistrationLayout.jsx  # Layout đăng ký
│   │   ├── StepEmail.jsx           # Bước nhập email
│   │   ├── StepName.jsx            # Bước nhập tên
│   │   ├── StepDOB.jsx             # Bước nhập ngày sinh
│   │   └── StepPassword.jsx        # Bước nhập mật khẩu
│   ├── App.jsx               # Main app + Navigation Stack
│   ├── App.css               # App-specific styles
│   ├── index.css             # Global styles + Tailwind
│   └── main.jsx              # Entry point
├── index.html                # HTML template
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
├── postcss.config.js         # PostCSS config
└── package.json              # Dependencies
```

---

## 🧭 Navigation System

### Navigation Stack Pattern
Dự án sử dụng **custom Navigation Stack** thay vì react-router-dom:

```javascript
// State lưu lịch sử màn hình
const [navigationStack, setNavigationStack] = useState([
  { screen: 'welcome', data: null }
]);

// Push màn hình mới
navigateTo(screen, data) → stack.push({ screen, data })

// Pop quay lại màn hình trước
navigateBack() → stack.pop()
```

### Các màn hình (10 screens)

| Screen | Component | Mô tả |
|--------|-----------|-------|
| `welcome` | WelcomeScreen | Splash screen chào mừng |
| `register` | RegistrationLayout + Steps | Flow đăng ký 4 bước |
| `home` | HomeScreen | Timeline events chính |
| `eventDetail` | EventDetailPage | Chi tiết event từ timeline |
| `createEvent` | CreateEvent | Tạo event mới |
| `thanksCard` | ThanksCard | Tạo thiệp cảm ơn |
| `thanksCardReveal` | ThanksCardReveal | Hiệu ứng lật thiệp |
| `eventShare` | EventShareScreen | Chia sẻ QR/Link |
| `eventDetailCompleted` | EventDetailCompleted | Chi tiết sau khi tạo xong |
| `scanQR` | ScanQRScreen | Quét QR tham gia event |

---

## ✨ Tính năng đã hoàn thành

### ✅ Authentication Flow
- Đăng ký 4 bước: Email → Tên → Ngày sinh → Mật khẩu
- UI wheel picker cho ngày sinh
- Progress indicator

### ✅ Home Screen  
- Timeline events với scroll-driven animations
- Filter bar theo danh mục (Memories, Birthdays...)
- Tab Bar navigation (Home, Create, Scan, Profile)
- Pull-to-refresh gesture

### ✅ Event Detail
- Image carousel với swipe gestures (Framer Motion)
- Thông tin event: tiêu đề, mô tả, địa điểm, thời gian
- Danh sách người tham gia
- Button xem Comments

### ✅ Event Comments (Lời Chia Sẻ)
- **Masonry 3-column layout** với 40+ mock items
- Hỗ trợ: Text, Image, Video, GIF
- Card design với shadow effects
- Input button với glassmorphism

### ✅ Comment Detail View (Lightbox)
- Full-screen overlay nền đen
- **Swipe trái/phải** để chuyển comment
- Counter hiển thị vị trí (VD: 5/40)
- Keyboard navigation (← → Esc)
- "Xem thêm" cho text dài

### ✅ Create Event
- Form tạo event với title, description
- Privacy selector (Public/Private)
- Category dropdown với 8 loại
- **Media upload**: Ảnh, Video với thumbnail preview
- Auto-generate video thumbnail
- Swipe-to-remove media
- Bottom sheet cho media options

### ✅ Thanks Card (Thiệp Cảm Ơn)
- Chọn template từ 4 mẫu có sẵn
- Upload ảnh cá nhân
- Nhập lời nhắn
- Preview real-time
- **Flip animation** khi xem thiệp (ThanksCardReveal)

### ✅ Event Share
- Generate QR Code (qrcode.react)
- Copy link to clipboard
- Download QR as PNG
- Instructions popup

### ✅ Scan QR
- Camera scanner (@yudiel/react-qr-scanner)
- Upload ảnh QR từ thư viện
- Error handling cho camera permissions

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#ff5722` / `#f94f1c` | Buttons, CTAs |
| Background | `#faf9f9` | App container |
| Surface Dark | `#09090b` | Outer wrapper |
| Card Shadow | `rgba(0,0,0,0.08)` | Subtle elevation |

### Typography
- **Font Family**: Inter, system-ui fallback
- **Font Smoothing**: `-webkit-font-smoothing: antialiased`

### Border Radius
- Cards: `rounded-xl` (12px) / `rounded-2xl` (16px)
- Buttons: `rounded-full`

### Animations (Tailwind)
- `animate-fade-in`: Fade + slide up
- `animate-slide-in`: Slide from right

---

## ⚠️ Đánh giá Technical (Frontend Review)

### ✅ Điểm mạnh

1. **Component Structure**: Components được chia nhỏ hợp lý, mỗi component có trách nhiệm rõ ràng
2. **Framer Motion Integration**: Sử dụng tốt cho gestures (swipe, drag) và animations
3. **Responsive Design**: Mobile-first với safe-area-inset support cho notch devices
4. **Code Documentation**: Comments tiếng Việt + JSDoc cho các hàm quan trọng
5. **Tailwind Usage**: Sử dụng hiệu quả utility classes
6. **Scroll Restoration**: Khôi phục scroll position khi back từ event detail

### ⚠️ Cần cải thiện

1. **Navigation Stack vs React Router**:
   - Hiện tại dùng custom stack, phù hợp cho prototype
   - Nên migrate sang react-router-dom (đã cài nhưng chưa dùng) để có URL routing, deep linking

2. **State Management**:
   - Tất cả state ở App.jsx, sẽ khó scale
   - Cân nhắc Context API hoặc Zustand cho global state

3. **Large Component Files**:
   - `CreateEvent.jsx` (~45KB) quá lớn
   - `EventComments.jsx` (~24KB) có mock data nên tách riêng
   - Nên split thành smaller components và data files

4. **Mock Data Separation**:
   - Mock data đang inline trong components
   - Nên tách ra `/data/` folder để dễ swap với API

5. **Error Boundaries**:
   - Chưa có Error Boundary components
   - Camera/QR errors cần handling tốt hơn

6. **Performance**:
   - EventComments với 40+ items có thể lag
   - Cân nhắc virtualization cho Masonry grid

7. **PWA Configuration**:
   - vite-plugin-pwa đã cài nhưng chưa configure
   - Cần thêm manifest.json, service worker

8. **TypeScript**:
   - Dự án dùng JavaScript, có @types nhưng chưa migrate
   - TypeScript sẽ giúp catch bugs sớm hơn

### 📋 TODO List

- [ ] Configure PWA manifest + service worker
- [ ] Split large components
- [ ] Tách mock data ra files riêng
- [ ] Implement react-router-dom cho deep linking
- [ ] Add Error Boundaries
- [ ] Add loading states cho async operations
- [ ] Implement actual backend API integration
- [ ] Add form validation (hiện chưa validate)
- [ ] Add unit tests

---

## 🔗 Backend Integration Notes

Component `CreateEvent.jsx` có hướng dẫn chi tiết về:
- API endpoint structure
- FormData format cho file upload
- Response format expected
- Database schema suggestion

Các TODO markers trong code đánh dấu nơi cần integrate backend.

---

## 📝 License

MIT License - Dự án mã nguồn mở.

---

## 👥 Contributors

- Frontend development: joySnap Team

---

*Last updated: 2026-01-21*
