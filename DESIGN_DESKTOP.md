# Joysnap Desktop - Thiết Kế & Kiến Trúc

> Tài liệu mô tả chi tiết về chiến lược triển khai, kiến trúc và trải nghiệm người dùng cho phiên bản Desktop/Web của Joysnap.

---

## 1. Triết Lý Thiết Kế (Design Philosophy)

### 1.1. Mobile-First & Desktop-Optimized
*   **Core Logic**: Kế thừa 100% logic nghiệp vụ từ bản Mobile.
*   **UI Layer**: Được viết lại hoàn toàn để tận dụng không gian màn hình lớn.
*   **Experience**: Chuyển đổi từ trải nghiệm "Chạm & Vuốt" (Touch & Swipe) sang "Chuột & Phím" (Click & Type).

### 1.2. Nguyên Tắc "Parity" (Sự Tương Đồng)
*   Mọi tính năng có trên Mobile đều phải có trên Desktop (trừ các tính năng phần cứng đặc thù như QR Scan bằng Camera).
*   Người dùng chuyển đổi giữa 2 nền tảng phải cảm thấy quen thuộc, không cần học lại cách sử dụng.

---

## 2. Kiến Trúc Thư Mục (Directory Structure)

Cấu trúc thư mục được tách biệt để đảm bảo an toàn cho bản Mobile hiện tại:

```
src/components/
├── Mobile/       🔒 IMMUTABLE (Bản gốc)
├── Desktop/      🚧 ACTIVE (Bản Desktop)
│   ├── Auth/     (Wrapper Auth Screens)
│   ├── Common/   (Desktop-specific UI components)
│   ├── Event/    (Event Management Layouts)
│   ├── Guest/    (Guest Experience Layouts)
│   ├── Profile/  (Profile Management Layouts)
│   ├── DesktopApp.jsx  (Desktop Entry Point & Layout)
│   ├── DesktopNavbar.jsx
│   └── DesktopSidebar.jsx
```

---

## 3. Chiến Lược Giao Diện (Layout Strategy)

### 3.1. Navigation (Điều Hướng)
*   **Mobile**: Sử dụng `TabBar` dưới đáy màn hình.
*   **Desktop**:
    *   **Side Navigation**: Menu chính nằm bên trái (Sidebar) cố định.
    *   **Navbar**: Thanh công cụ phía trên chứa Logo, Search, và User Profile.

### 3.2. Hiển Thị Thông Tin (Information Display)
*   **Mobile**: Single Column (1 cột), cuộn dọc vô tận.
*   **Desktop**: Multi-column Grid (Lưới đa cột).
    *   **Left**: Navigation.
    *   **Center**: Nội dung chính (Feed, Event Detail).
    *   **Right**: Thông tin bổ sung (Gợi ý, Trending, Metadata).

### 3.3. Tương Tác (Interaction)
*   **Transitions**: Thay thế hiệu ứng chuyển trang (Slide) bằng Modal overlay hoặc thay đổi nội dung tại chỗ.
*   **Modal**: Sử dụng Modal (Dialog) cho các tác vụ phụ (Tạo sự kiện, Xem chi tiết ảnh) thay vì chuyển sang màn hình mới hoàn toàn giúp giữ ngữ cảnh (Context).
*   **Hover Effects**: Thêm hiệu ứng hover cho button, card, link để tăng tính tương tác (Mobile không có hover).

---

## 4. Luồng Khách Mời (Guest Flow) trên Desktop

Do đặc thù màn hình lớn, luồng Guest sẽ được điều chỉnh về Layout nhưng giữ nguyên Logic:

### 4.1. Kiến Trúc
Sử dụng mô hình **Wrapper Component**:
*   `DesktopGuestLayout`: Wrapper chung cho trang Guest (Header đơn giản, không Sidebar).
*   `DesktopGuestEventDetail`: Layout riêng hiển thị thông tin sự kiện và lưới ảnh Masonry 3-4 cột.

### 4.2. Khác Biệt
*   **Không cần App Shell**: Không hiển thị Sidebar hay các tính năng quản lý tài khoản.
*   **Tập trung vào Content**: Dành tối đa không gian cho Ảnh/Video của sự kiện.
*   **Tham gia**: Thay vì Quét QR, Guest nhập `ShortCode` hoặc click Link chia sẻ trực tiếp.

---

## 5. Ma Trận Tính Năng (Feature Matrix)

Bảng so sánh triển khai tính năng giữa Mobile và Desktop:

| Tính Năng | Mobile (PWA) | Desktop (Web) | Ghi Chú |
| :--- | :--- | :--- | :--- |
| **Login/Register** | Screen riêng | Modal hoặc Center Screen | |
| **Tạo Sự Kiện** | Screen riêng | Modal Popup | Giúp user không rời ngữ cảnh |
| **Upload Ảnh** | Camera/Gallery | File Dialog / Drag & Drop | Desktop hỗ trợ kéo thả |
| **Quét QR** | Camera tích hợp | ❌ Không hỗ trợ | Thay bằng nhập Code |
| **Xem Ảnh** | Vuốt (Swipe) | Click / Gallery View | |
| **Chia Sẻ** | QR Code & Native Share | Copy Link & QR Code Display | |
| **Guest View** | Mobile Layout | Responsive Grid Layout | |

---

## 6. Yêu Cầu Kỹ Thuật (Technical Requirements)

### 6.1. Reusability (Tái Sử Dụng)
*   **Strict**: BẮT BUỘC tái sử dụng toàn bộ `hooks/**`, `contexts/**`, `services/**`.
*   **Forbidden**: KHÔNG viết lại logic fetch data hay xử lý state, chỉ import và sử dụng.

### 6.2. Responsive
*   Desktop Layout thiết kế cho màn hình `md` (768px) trở lên.
*   Sử dụng Grid System của Tailwind (`grid-cols-12`).

### 6.3. Performance
*   Vẫn áp dụng Lazy Loading cho các Heavy Components.
*   Tối ưu hiển thị ảnh (Grid thay vì List) để tận dụng không gian nhưng cần chú ý số lượng ảnh load cùng lúc.
