# Joysnap - Nền Tảng Chia Sẻ Khoảnh Khắc Sự Kiện

Joysnap giải quyết bài toán "lưu giữ cảm xúc" tại các sự kiện. Thay vì chỉ chụp ảnh và lưu riêng lẻ, Joysnap cho phép mọi người tham gia sự kiện cùng chia sẻ hình ảnh, video và cảm xúc vào một "dòng thời gian chung" (timeline), tạo nên một cuốn album kỹ thuật số sống động và đầy ý nghĩa.

Dự án được xây dựng dưới dạng **Ứng Dụng Web Tiến Bộ (PWA)**, tập trung vào trải nghiệm người dùng di động (Mobile First), mượt mà và hiện đại.

---

## 🛠 Công Nghệ Sử Dụng

*   **Nền Tảng Cơ Bản**: ReactJS 19 (Vite 7)
*   **Giao Diện**: Tailwind CSS 3.4 (Framework utility-first)
*   **Hiệu Ứng Động**: Framer Motion 12 (Cho các hiệu ứng chuyển cảnh, vuốt, hiện thị thẻ mượt mà)
*   **Biểu Tượng**: Lucide React
*   **Điều Hướng**: React Router DOM v7
*   **PWA**: Vite PWA Plugin (Hỗ trợ cài đặt như ứng dụng gốc, hoạt động ngoại tuyến cơ bản)
*   **Tích Hợp GIF**: Giphy SDK (`@giphy/js-fetch-api`, `@giphy/react-components`)
*   **Mã QR**: html5-qrcode (quét), qrcode.react (tạo mã)
*   **Camera**: react-webcam (chụp ảnh/video trong ứng dụng)
*   **Xử Lý Ảnh**: heic2any (Chuyển đổi HEIC của iPhone sang JPEG), Canvas API (Resize, thumbnail, flip ảnh)
*   **Cử Chỉ**: Xử lý vuốt/chạm thủ công và tích hợp Framer Motion drag gestures

---

## 🚀 Luồng Sản Phẩm

Joysnap chia làm 2 luồng người dùng chính: **Người Tổ Chức** (Host) và **Khách Mời** (Guest).

### 1. Luồng Người Tổ Chức
Dành cho người muốn tổ chức sự kiện và mời bạn bè tham gia chia sẻ.

1.  **Màn Hình Chính (`HomeScreen`)**: Nhấn nút `+` (Tạo) ở thanh TabBar.
2.  **Tạo Sự Kiện (`CreateEvent`)**:
    *   Nhập thông tin: Tiêu đề, mô tả, chọn ảnh bìa, video giới thiệu.
    *   Cài đặt quyền riêng tư (Công khai/Riêng tư) và Thể loại.
    *   Tích hợp camera, chọn ảnh/video từ thư viện, hoặc chọn GIF.
3.  **Tạo Thiệp Cảm Ơn (`ThanksCard`)**:
    *   Sau khi tạo sự kiện, người tổ chức được chuyển ngay đến màn hình thiết kế thiệp cảm ơn.
    *   Chọn mẫu giao diện (hoa mai, tối giản...), viết lời cảm ơn (tối đa 200 ký tự).
    *   Thiệp này sẽ tự động hiện ra cho khách mời sau khi họ gửi lời chia sẻ.
4.  **Chia Sẻ Mã QR (`EventShareScreen` / `EventDetailCompleted`)**:
    *   Hiển thị mã QR và Link mời. Người tổ chức gửi cho bạn bè để họ tham gia.

### 2. Luồng Khách Mời
Dành cho người nhận được link hoặc mã QR và muốn tham gia "chung vui" **mà không cần đăng nhập**.

1.  **Tham Gia (`JoinEventScreen` / `ScanQRScreen`)**:
    *   Quét mã QR hoặc truy cập link chia sẻ từ `/join/:shortCode`.
    *   Nhập mã truy cập (nếu sự kiện riêng tư).
2.  **Trang Chủ Khách Mời (`GuestHomeScreen`)**:
    *   Màn hình chào mừng với trạng thái trống (chưa có sự kiện).
    *   Các hành động cần xác thực (Tạo Sự Kiện, Hồ Sơ) sẽ hiển thị Cửa Sổ Xác Thực.
    *   "Quét QR" hoạt động bình thường không cần đăng nhập.
3.  **Chi Tiết Sự Kiện (`GuestEventDetail`)**:
    *   Xem thông tin sự kiện, ảnh bìa, mô tả.
    *   Nhấn nút **"Chia sẻ ảnh & Cảm xúc của bạn"**.
4.  **Gửi Chia Sẻ (`GuestSharePage`)**:
    *   Chọn chế độ danh tính: **Hồ Sơ** (Hiện tên) hoặc **Ẩn danh**.
    *   Chọn quyền riêng tư: **Mọi người thấy** hoặc **Chỉ người tạo khoảnh khắc thấy**.
    *   Đính kèm: Ảnh, Video, hoặc **GIF** (tích hợp Giphy).
    *   Viết lời nhắn với **xác thực trực tiếp** (không dùng cảnh báo trình duyệt).
    *   Nhấn **Gửi**.
5.  **Nhận Thiệp Cảm Ơn (`ThanksCardReveal`)**:
    *   Ngay lập tức, một thiệp cảm ơn (do người tổ chức thiết kế) sẽ hiện ra với hiệu ứng lật 3D đẹp mắt.
    *   Khách mời cảm thấy được trân trọng ngay sau khi tương tác.
6.  **Xem Dòng Thời Gian (`EventComments`)**:
    *   Sau khi đóng thiệp, khách mời được đưa vào trang danh sách bình luận/khoảnh khắc.
    *   Xem tất cả ảnh/video mọi người đã đăng dưới dạng **Lưới Masonry** (như Pinterest).

---

## 📂 Cấu Trúc Thư Mục

Dự án đã được **tái cấu trúc** để tổ chức theo tính năng (feature-based organization):

```
src/
├── components/
│   ├── Auth/           (9 tệp)  - Đăng nhập, Đăng ký, Màn hình chào, Modal xác thực
│   ├── Common/         (16 tệp) - TabBar, GifPicker, ScanQRScreen, CameraModal, LoadingScreen, ErrorBoundary, v.v.
│   ├── Event/          (11 tệp) - CreateEvent, EventDetailPage, ShareCommentPage, ThanksCard, EventComments, EventCard
│   ├── Guest/          (5 tệp)  - GuestHomeScreen, GuestEventDetail, GuestSharePage, JoinEventScreen
│   ├── Notification/   (3 tệp)  - NotificationScreen, CommentDetailScreen, CommentDetailView
│   └── Profile/        (8 tệp)  - ProfileScreen, SettingsScreen, EditProfileScreen, ChangePasswordScreen, TermsOfService, UserPolicy, v.v.
├── hooks/              (8 tệp)  - useCreateEvent, useShareComment, useAuth, useEvents, v.v.
├── contexts/           (4 tệp)  - AuthContext, EventContext, UIContext, NotificationContext
├── services/           - commentService (Backend giả lập LocalStorage)
├── data/               - mockEvents, mockComments (dữ liệu mẫu với hỗ trợ comment filtering)
├── utils/              - fileUtils, generateShortCode, generateAccessCode
└── App.jsx             - Cấu hình điều hướng với React.lazy code splitting
```

**Lợi Ích:**
- ✅ Dễ tìm kiếm và bảo trì
- ✅ Tách biệt logic theo tính năng
- ✅ Giảm sự phụ thuộc giữa các module

---

## 🌟 Tính Năng Nổi Bật

1.  **Quét QR Chuyên Nghiệp (Kiểu MoMo)**:
    *   Đèn flash/torch để quét trong môi trường thiếu sáng
    *   Rung phản hồi khi quét thành công
    *   Hoạt ảnh quét với đường laser di chuyển
    *   Hoạt ảnh thành công với dấu kiểm
    *   Sửa lỗi iOS video controls với thuộc tính playsinline
    *   Hỗ trợ chuyển đổi ảnh HEIC của iPhone
    *   Tải QR từ thư viện với tự động chuyển đổi
    *   Chế độ toàn màn hình với góc trang trí
    *   Cấu hình camera nâng cao (độ phân giải 1920x1080, lấy nét liên tục)

2.  **Camera Modal Thời Gian Thực**:
    *   Chuyển đổi camera trước/sau
    *   Chế độ giả lập cho phát triển/kiểm thử
    *   Xem trước thời gian thực trước khi chụp
    *   Hiệu ứng gương cho camera trước
    *   Xử lý lỗi cho quyền truy cập camera bị thiếu

3.  **Xử Lý Ảnh Kiểu Twitter**:
    *   Tự động chuyển đổi JPEG cho tất cả ảnh (bao gồm HEIC của iPhone)
    *   Tự động resize thông minh (tối đa 2048px) để tối ưu tốc độ tải lên
    *   Tạo thumbnail video
    *   Lật ảnh cho ảnh tự sướng được phản chiếu
    *   Ngăn chặn rò rỉ bộ nhớ với dọn dẹp URL đúng cách

4.  **Băng Chuyền Vuốt Tương Tác**: Slide ảnh sự kiện hỗ trợ vuốt chạm cảm ứng mượt mà (dùng Framer Motion), thay thế cho cuộn snap cứng nhắc.

5.  **Bố Cục Masonry**: Hiển thị ảnh/video chia sẻ theo dạng lưới so le (tương tự Pinterest) tối ưu không gian hiển thị.

6.  **Kiểm Soát Quyền Riêng Tư**:
    *   Sự kiện: Công khai vs Riêng tư (cần Mã Truy Cập)
    *   Bình luận: Mọi người thấy vs Chỉ chủ sự kiện thấy
    *   Danh tính: Công khai danh tính vs Ẩn danh

7.  **Hỗ Trợ Đa Phương Tiện**: Hỗ trợ tải lên Ảnh, Video và chọn GIF từ thư viện Giphy.

8.  **Trải Nghiệm Thiệp Cảm Ơn**: Luồng cảm ơn tự động giúp tăng tương tác và thiện cảm giữa người tổ chức và khách mời.

9.  **Luồng Khách Mời (Không Cần Đăng Nhập)**: Khách tham gia có thể xem và chia sẻ mà không cần tạo tài khoản.

10. **Quản Lý Hồ Sơ & Sự Kiện**:
    *   Chỉnh sửa hồ sơ người dùng (với date picker wheel)
    *   Đổi mật khẩu
    *   Xóa và chỉnh sửa sự kiện
    *   Trang Điều Khoản Dịch Vụ và Chính Sách Người Dùng

11. **Tối Ưu Hóa Hiệu Suất**:
    *   **Tải Chậm (Lazy Loading)**: Các màn hình và component nặng (như GifPicker) chỉ tải khi cần thiết
    *   **Chia Nhỏ Mã (Code Splitting)**: Tách nhỏ bundle để tải trang nhanh hơn (30+ component lazy-loaded)
    *   **Quản Lý Bộ Nhớ**: Thu hồi Object URLs để tránh rò rỉ bộ nhớ
    *   **Tối Ưu Cuộn**: Native scroll listeners thay vì Framer Motion useScroll

12. **Tính Năng PWA**:
    *   Hỗ trợ ngoại tuyến với service worker
    *   Lời nhắc cài đặt (Thêm vào Màn hình chính)
    *   Thông báo cập nhật
    *   Chỉ báo ngoại tuyến

---

## ⚡ Tối Ưu Hóa Hiệu Suất

### Chiến Lược Chia Nhỏ Mã
- **Chia theo tuyến đường**: Mỗi route được lazy load riêng biệt
- **Chia theo component**: GifPicker được tách thành 2 tệp (wrapper + nội dung)
- **Import động**: Import khi cần thiết (theo yêu cầu)

### Quản Lý Bộ Nhớ
- Thu hồi Object URL trong `useCreateEvent` và `useShareComment`
- Dọn dẹp effects trong tất cả components
- Xóa event listener đúng cách

### Tối Ưu Render
- Native scroll listeners thay vì animation-based
- Memoization cho các component phức tạp
- Sử dụng key đúng cách trong danh sách

---

## 🔧 Custom Hooks

### Các Hook Cốt Lõi
1.  **`useCreateEvent.js`**: Logic form tạo sự kiện, xác thực tệp, tải lên (giả lập).
2.  **`useShareComment.js`**: Logic form chia sẻ, xử lý lật ảnh, chọn media, gửi.
3.  **`useAuth.js`**: Quản lý trạng thái xác thực.
4.  **`useEvents.js`**: Quản lý danh sách sự kiện.
5.  **`useNotifications.js`**: Hệ thống thông báo.
6.  **`useUI.js`**: Trạng thái UI toàn cục (modals, trạng thái loading).
7.  **`useInstallPrompt.js`**: Logic lời nhắc cài đặt PWA.
8.  **`useOnClickOutside.js`**: Utility hook cho phát hiện click bên ngoài.

---

## 📝 Ghi Chú Phát Triển

### Tích Hợp Backend
*   **Hiện Tại**: Dự án đang chạy **Frontend-Only** với cơ chế giả lập backend (Mock Service). Dữ liệu được lưu tạm ở `localStorage` để demo luồng hoạt động đầy đủ.
*   **Lớp Service**: Đã có `commentService.js` làm lớp trừu tượng, sẵn sàng thay thế bằng API calls thật.
*   **Stack Khuyến Nghị**: Firebase/Supabase cho thiết lập nhanh, hoặc Node.js + PostgreSQL cho production.

### Khóa API
*   **Giphy**: Hiện dùng beta key công khai cho demo. **Cần thay bằng production key** khi triển khai.
*   **Giới Hạn Tốc Độ**: Beta key có giới hạn requests/ngày.

### Tải Lên Tệp
*   **Hiện Tại**: Tải lên giả lập với Object URLs (không lưu server)
*   **Cần Thiết**: Tích hợp lưu trữ đám mây (AWS S3, Cloudinary, Firebase Storage)
*   **Xác Thực**: Xác thực kích thước và loại tệp đã có sẵn trong `fileUtils.js`

### Mẫu Điều Hướng
*   **Điều Hướng Khách Mời**: Sử dụng **component TabBar chính** thay vì custom GuestTabBar
*   **Bảo Vệ Xác Thực**: 
    *   `GuestHomeScreen`: `AuthRequiredModal`
    *   `GuestEventDetail`: Lời nhắc `alert()` đơn giản
*   **Lý Do Thiết Kế**: Đảm bảo tính nhất quán UI giữa khách mời và người dùng đã xác thực

### Cập Nhật Xác Thực
*   **Lỗi Trực Tiếp**: `GuestSharePage` hiển thị thông báo xác thực trực tiếp (thay vì cảnh báo trình duyệt)
*   **Giới Hạn Ký Tự**: Thông điệp Thiệp Cảm Ơn giới hạn 200 ký tự
*   **Xác Thực Form**: Xác thực phía client trước khi gửi

---

## 🚀 Triển Khai

### Phát Triển Cục Bộ
```bash
npm install
npm run dev
```
Server chạy tại `http://localhost:5173` (hoặc `5174` nếu cổng bị trùng)

### Build Production
```bash
npm run build
npm run preview
```

### Triển Khai Vercel
Dự án đã được cấu hình sẵn cho Vercel:
- Build tự động từ Git push
- Tạo PWA manifest
- Service worker caching
- Hỗ trợ biến môi trường

---

## 📊 Trạng Thái Dự Án

| Tính Năng | Trạng Thái |
|---------|--------|
| Luồng Xác Thực | ✅ Hoàn Thành |
| Tạo Sự Kiện | ✅ Hoàn Thành |
| Luồng Khách Mời | ✅ Hoàn Thành |
| Thiệp Cảm Ơn | ✅ Hoàn Thành |
| Tạo/Quét Mã QR | ✅ Hoàn Thành |
| Quét QR Nâng Cao | ✅ Hoàn Thành |
| Camera Modal | ✅ Hoàn Thành |
| Chuyển Đổi HEIC | ✅ Hoàn Thành |
| Xử Lý Ảnh | ✅ Hoàn Thành |
| Tích Hợp GIF | ✅ Hoàn Thành |
| Bố Cục Masonry | ✅ Hoàn Thành |
| Quản Lý Hồ Sơ | ✅ Hoàn Thành |
| Xóa/Chỉnh Sửa Sự Kiện | ✅ Hoàn Thành |
| Trang Pháp Lý | ✅ Hoàn Thành |
| Tính Năng PWA | ✅ Hoàn Thành |
| Tối Ưu Hiệu Suất | ✅ Hoàn Thành |
| Bản Địa Hóa Tiếng Việt | ✅ Hoàn Thành |
| UI/UX Consistency | ✅ Hoàn Thành |
| Event Comments System | ✅ Hoàn Thành |
| Tích Hợp Backend | ⏳ Đang Chờ |
| Bộ Kiểm Thử | ⏳ Đang Chờ |

---

## 🔮 Lộ Trình Tương Lai

### Ưu Tiên Cao
- [ ] Tích hợp API Backend
- [ ] Xác thực thực (JWT/OAuth)
- [ ] Lưu trữ tệp đám mây
- [ ] Triển khai schema cơ sở dữ liệu

### Ưu Tiên Trung Bình
- [ ] Unit & Integration tests
- [ ] Tích hợp phân tích
- [ ] Thông báo email
- [ ] Chia sẻ mạng xã hội

### Ưu Tiên Thấp
- [ ] Tìm kiếm/lọc sự kiện
- [ ] Phản ứng/thích bình luận
- [ ] Hồ sơ người dùng với avatar
- [ ] Mở rộng danh mục sự kiện

---

## 📚 Tài Liệu

Tham khảo thêm:
- [Hướng Dẫn Cài Đặt](INSTALLATION_GUIDE.md)
- [Hệ Thống Thông Báo](NOTIFICATION_SCREEN.md)
- [Luồng Thông Báo đến Bình Luận](NOTIFICATION_TO_COMMENT_FLOW.md)
- [Màn Hình Cài Đặt](SETTINGS_SCREEN.md)

---

## 🎯 Cải Tiến Gần Đây

### Phiên Bản Mới Nhất (03/02/2026)

#### 1. **Chuẩn Hóa UI/UX Toàn Ứng Dụng**
- **Header Consistency**: Tất cả màn hình có cùng kích thước tiêu đề (`text-base`) và padding (`py-4`)
  - Cập nhật: ProfileScreen, SettingsScreen, NotificationScreen, EditProfileScreen, ChangePasswordScreen
  - Cập nhật: EventShareScreen, CreateEvent, EventDetailPage, TermsOfService, UserPolicy
- **Event Card Standardization**: Đồng bộ thiết kế event cards giữa ProfileScreen và HomeScreen
  - Footer layout chuẩn hóa (participant count, comment button)
  - Icon sizes đồng nhất (`w-3.5 h-3.5`)
  - Spacing nhất quán (`space-y-3`)

#### 2. **Event Comments System Improvements**
- **Empty State UI**: Thêm trạng thái trống với icon và message "Hãy là người chia sẻ đầu tiên"
- **Background Consistency**: Màu nền trắng đồng nhất cho toàn màn hình
- **Event-Specific Comments**: Mỗi sự kiện hiển thị đúng comments của riêng nó
  - Import centralized `getCommentsByEventId` từ mockComments.js
  - Fix undefined MOCK_COMMENTS errors
  - Proper comment filtering by eventId

#### 3. **Mock Data Enhancements**
- **Comment Counts**: Thêm trường `comments` với giá trị đa dạng cho tất cả events
- **Test Event**: Sự kiện test (ID 999) không có ảnh và 0 comments để test empty state
- **Bug Fixes**: 
  - Sửa lỗi duplicate key (event ID 7)
  - Chuẩn hóa cấu trúc mock data

#### 4. **Profile & Settings Fixes**
- **Date Picker**: Thêm WheelColumn component cho EditProfileScreen
  - Scroll wheel picker cho ngày/tháng/năm
  - Looping effect cho ngày và tháng
  - Fix undefined component error

### Phiên Bản Trước (02/02/2026)

#### 5. **Quét QR Chuyên Nghiệp**
- Đèn flash/torch cho quét trong điều kiện thiếu sáng
- Rung phản hồi khi quét thành công (Vibration API)
- Hoạt ảnh quét với đường laser di chuyển mượt mà
- Sửa lỗi thanh điều khiển video iOS/Safari
- Tải QR từ thư viện với hỗ trợ HEIC

#### 6. **Camera & Xử Lý Ảnh**
- Modal camera thời gian thực với chuyển đổi trước/sau
- Chuyển đổi HEIC của iPhone sang JPEG tự động
- Tối ưu ảnh kiểu Twitter (auto-resize 2048px)
- Tạo thumbnail video và lật ảnh selfie

#### 7. **Quản Lý Hồ Sơ & Sự Kiện**
- Chỉnh sửa thông tin hồ sơ người dùng
- Đổi mật khẩu với xác thực
- Xóa và chỉnh sửa sự kiện đã tạo
- Trang Điều Khoản Dịch Vụ và Chính Sách

#### 8. **Bản Địa Hóa**
- Hoàn thành tiếng Việt toàn ứng dụng
- Cập nhật logo và nhận diện thương hiệu
- Tinh chỉnh khoảng cách và tỉ lệ giao diện

### Cải Tiến Trước Đó
- **Tối Ưu Frontend** - Code splitting, lazy loading, sửa lỗi rò rỉ bộ nhớ
- **Tổ Chức Lại Component** - Cấu trúc thư mục theo tính năng
- **Trải Nghiệm Khách Mời** - Điều hướng liền mạch với bảo vệ xác thực
- **Tinh Chỉnh Hiệu Suất** - Native scroll, tối ưu re-render
- **Nâng Cao Xác Thực** - Lỗi trực tiếp, UX tốt hơn

---

## 🐛 Bug Fixes Log

### Latest Fixes (03/02/2026)
- ✅ Fixed duplicate event ID 7 (changed to ID 11)
- ✅ Fixed `MOCK_COMMENTS is not defined` error in EventComments
- ✅ Fixed `WheelColumn is not defined` error in EditProfileScreen
- ✅ Fixed event comments showing all comments instead of event-specific ones
- ✅ Fixed inconsistent header heights across screens
- ✅ Fixed inconsistent header text sizes

---

*Tài liệu được cập nhật lần cuối: 03/02/2026*  
*Phiên bản: 1.2.0 (Sẵn Sàng Production)*
