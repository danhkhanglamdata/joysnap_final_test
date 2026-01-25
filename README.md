# JoySnap - Nền tảng Chia Sẻ Khoảnh Khắc Sự Kiện (Event Moments Sharing)

JoySnap giải quyết bài toán "lưu giữ cảm xúc" tại các sự kiện. Thay vì chỉ chụp ảnh và lưu riêng lẻ, JoySnap cho phép mọi người tham gia sự kiện cùng chia sẻ hình ảnh, video và cảm xúc vào một "dòng thời gian chung" (timeline), tạo nên một cuốn album kỹ thuật số sống động và đầy ý nghĩa.

Dự án được xây dựng dưới dạng **Web App (PWA)**, tập trung vào trải nghiệm người dùng di động (Mobile First), mượt mà và hiện đại.

---

## 🛠 Công Nghệ Sử Dụng (Tech Stack)

*   **Core**: ReactJS (Vite)
*   **Styling**: Tailwind CSS (Utility-first framework)
*   **Animations**: Framer Motion (Cho các hiệu ứng chuyển cảnh, swipe, card reveal mượt mà)
*   **Icons**: Lucide React
*   **Routing**: React Router DOM v6
*   **PWA**: Vite PWA Plugin (Hỗ trợ cài đặt như app native, hoạt động offline cơ bản)
*   **Gestures**: Xử lý vuốt/chạm thủ công và tích hợp Framer Motion drag gestures.

---

## � Luồng Sản Phẩm (User Flows)

JoySnap chia làm 2 luồng người dùng chính: **Host** (Người tổ chức) và **Guest** (Khách tham gia).

### 1. Luồng Host (Người Tạo Sự Kiện)
Dành cho người muốn tổ chức sự kiện và mời bạn bè tham gia chia sẻ.

1.  **Màn hình chính (`HomeScreen`)**: Nhấn nút `+` (Create) ở thanh TabBar.
2.  **Tạo Sự Kiện (`CreateEvent`)**:
    *   Nhập thông tin: Tiêu đề, mô tả, chọn ảnh cover, video giới thiệu.
    *   Cài đặt quyền riêng tư (Công khai/Riêng tư) và Thể loại.
3.  **Tạo Thiệp Cảm Ơn (`ThanksCard`)**:
    *   Sau khi tạo event, Host được chuyển ngay đến màn hình thiết kế thiệp cảm ơn.
    *   Chọn mẫu template (hoa mai, tối giản...), ghi lời nhắn cảm ơn.
    *   Thiệp này sẽ tự động hiện ra cho Guest sau khi họ gửi lời chia sẻ.
4.  **Chia Sẻ QR (`EventShareScreen` / `EventDetailCompleted`)**:
    *   Hiển thị mã QR và Link mời. Host gửi cho bạn bè để họ tham gia.

### 2. Luồng Guest (Khách Tham Gia)
Dành cho người nhận được link hoặc mã QR và muốn tham gia "chung vui".

1.  **Tham Gia (`JoinEventScreen` / `ScanQRScreen`)**:
    *   Quét mã QR hoặc truy cập link chia sẻ.
    *   Nhập mã Access Code (nếu sự kiện riêng tư).
2.  **Chi Tiết Sự Kiện (`GuestEventDetail`)**:
    *   Xem thông tin sự kiện, ảnh cover.
    *   Nhấn nút **"Chia sẻ ảnh & Cảm xúc của bạn"**.
3.  **Gửi Chia Sẻ (`GuestSharePage` / `ShareCommentPage`)**:
    *   Chọn chế độ danh tính: **Profile** (Hiện tên) hoặc **Ẩn danh**.
    *   Chọn quyền riêng tư: **Mọi người thấy** hoặc **Chỉ người tạo khoảnh khắc thấy**.
    *   Đính kèm: Ảnh, Video, hoặc **GIF** (tích hợp Giphy).
    *   Viết lời nhắn và nhấn **Gửi**.
4.  **Nhận Thiệp Cảm Ơn (`ThanksCardReveal`)**:
    *   Ngay lập tức, một thiệp cảm ơn (do Host thiết kế ở bước trên) sẽ hiện ra với hiệu ứng lật 3D đẹp mắt.
    *   Guest cảm thấy được trân trọng ngay sau khi tương tác.
5.  **Xem Dòng Thời Gian (`EventComments`)**:
    *   Sau khi đóng thiệp, Guest được đưa vào trang danh sách bình luận/khoảnh khắc.
    *   Xem tất cả ảnh/video mọi người đã đăng dưới dạng **Masonry Grid** (như Pinterest).

---

## 📂 Cấu Trúc Thư Mục (Folder Structure)

Dự án được tổ chức gọn gàng trong thư mục `src`:

*   **`components/`**: Chứa toàn bộ UI components.
    *   **`Auth/`**: Các màn hình đăng nhập, đăng ký (`LoginScreen`, `WelcomeScreen`...).
    *   **`Common/`**: Các component dùng chung.
        *   `TabBar.jsx`: Thanh điều hướng dưới cùng.
        *   `GifPicker.jsx` & `GifPickerContent.jsx`: Bộ chọn ảnh GIF (tách file để tối ưu performance/lazy load).
        *   `ScanQRScreen.jsx`: Màn hình quét QR camera.
        *   `CameraModal.jsx`: Modal chụp ảnh trực tiếp trên app.
    *   **`Event/`**: Các màn hình chính liên quan đến Sự Kiện (Host & Shared).
        *   `CreateEvent.jsx`: Form tạo sự kiện mới.
        *   `EventDetailPage.jsx`: Chi tiết sự kiện (dành cho Host/User đã login).
        *   `EventComments.jsx`: Trang hiển thị danh sách các khoảnh khắc (comments).
        *   `ShareCommentPage.jsx`: Form nhập liệu chia sẻ cảm xúc.
        *   `ThanksCard.jsx`: Màn hình Host tạo thiệp.
        *   `ThanksCardReveal.jsx`: Màn hình hiển thị/lật thiệp cảm ơn cho Guest.
    *   **`Guest/`**: Các màn hình dành riêng cho luồng khách vãng lai.
        *   `GuestEventDetail.jsx`: Giống `EventDetailPage` nhưng lược bỏ quyền sửa/xóa.
        *   `GuestSharePage.jsx`: Trang chia sẻ cho khách.
    *   **`Notification/`**:
        *   `CommentDetailView.jsx`: Màn hình xem chi tiết 1 bình luận (dạng Lightbox/TikTok scroll).
*   **`hooks/`**: Custom React Hooks để tách biệt logic khỏi UI.
    *   `useCreateEvent.js`: Logic form tạo sự kiện, validate file, upload (giả lập).
    *   `useShareComment.js`: Logic form chia sẻ, xử lý lật ảnh, chọn media, submit.
*   **`services/`**: Các services giả lập Backend.
    *   `commentService.js`: Giả lập lưu trữ comment vào LocalStorage để dữ liệu không bị mất khi refresh.
*   **`data/`**: Dữ liệu mẫu (Mock Data).
    *   `mockEvents.js`: Danh sách sự kiện mẫu.
    *   `mockComments.js`: Danh sách bình luận mẫu ban đầu.
*   **`utils/`**: Các hàm tiện ích.
    *   `fileUtils.js`: Xử lý tạo thumbnail video, flip ảnh...
    *   `generateShortCode.js`: Tạo mã ngắn cho URL sự kiện.

---

## 🌟 Tính Năng Nổi Bật (Key Features)

1.  **Interactive Swipe Carousel**: Slide ảnh sự kiện hỗ trợ vuốt chạm cảm ứng mượt mà (dùng Framer Motion), thay thế cho scroll snap cứng nhắc.
2.  **Masonry Layout**: Hiển thị ảnh/video chia sẻ theo dạng lưới so le (tương tự Pinterest) tối ưu không gian hiển thị.
3.  **Privacy Control**:
    *   Sự kiện: Công khai vs Riêng tư (cần Access Code).
    *   Bình luận: Mọi người thấy vs Chỉ chủ host thấy.
    *   Danh tính: Công khai danh tính vs Ẩn danh.
4.  **Rich Media Support**: Hỗ trợ upload Ảnh, Video và chọn GIF từ thư viện Giphy.
5.  **Thanks Card Experience**: Luồng cảm ơn tự động giúp tăng tương tác và thiện cảm giữa Host và Guest.
6.  **Performance Optimization**:
    *   **Lazy Loading**: Các màn hình và component nặng (như GifPicker) chỉ tải khi cần thiết.
    *   **Code Splitting**: Tách nhỏ bundle để tải trang nhanh hơn.

---

## 📝 Ghi Chú Phát Triển (Dev Notes)

*   **Backend**: Hiện tại dự án đang chạy **Frontend-Only** với cơ chế giả lập backend (Mock Service). Dữ liệu được lưu tạm ở `localStorage` để demo luồng hoạt động đầy đủ.
*   **GIF Integration**: Sử dụng Giphy SDK. Key beta công khai được sử dụng cho mục đích demo (Lưu ý: Rate limit có thể xảy ra).

---
*Tài liệu được cập nhật lần cuối: 25/01/2026*
