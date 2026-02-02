# Hướng Dẫn Cài Đặt Dependencies Mới

## 🎯 EventShareScreen Update - QR Code System

Màn hình EventShareScreen đã được cập nhật để sử dụng **qrcode.react** thay vì API bên thứ 3.

---

## 📦 Cài Đặt Package Bắt Buộc

### 1. Cài đặt qrcode.react

```bash
npm install qrcode.react
```

**Hoặc** nếu dùng yarn:

```bash
yarn add qrcode.react
```

### Thông tin package:
- **Package**: `qrcode.react`
- **Version**: Latest (^3.x.x)
- **Mục đích**: Generate QR code dạng SVG/Canvas native, không phụ thuộc API bên thứ 3
- **Ưu điểm**:
  - Không cần internet để generate QR
  - Render nhanh, SVG sắc nét
  - Support logo ở giữa QR code
  - Nhẹ, không tốn bundle size nhiều

---

## ✅ Kiểm Tra Cài Đặt

Sau khi cài đặt xong, kiểm tra trong `package.json`:

```json
{
  "dependencies": {
    "qrcode.react": "^3.1.0",
    // ... other dependencies
  }
}
```

---

## 🚀 Chạy Ứng Dụng

```bash
npm start
```

Hoặc:

```bash
npm run dev
```

---

## 📱 Tính Năng Mới Trong EventShareScreen

### 1. **QR Code Generation với qrcode.react**
- Generate QR code từ URL: `https://appJoysnap.com/join/{shortCode}`
- SVG native, sắc nét trên mọi kích thước màn hình
- Error correction level: **H (High - 30%)** - cho phép thêm logo sau này

### 2. **URL Format Mới**
- **Cũ**: `https://appJoysnap.com/gh/{shortCode}`
- **Mới**: `https://appJoysnap.com/join/{shortCode}` (rõ nghĩa hơn)
- Dynamic URL: Tự động detect `localhost` hoặc production domain

### 3. **Giao Diện Mới**
- ✅ Bỏ thumbnail event cover (theo yêu cầu)
- ✅ Layout đơn giản, focus vào QR code
- ✅ Responsive PWA mobile-first
- ✅ Thêm TabBar ở dưới cùng
- ✅ Gradient background (orange-50 to white)
- ✅ Instructions cards với emoji icons

### 4. **Chức Năng**
- ✅ Sao chép link (Copy to clipboard)
- ✅ Tải mã QR về máy (Download as PNG)
- ✅ Fallback clipboard cho browser cũ
- ✅ Visual feedback (Đã sao chép, animation)

---

## 🔧 Troubleshooting

### Lỗi: "Cannot find module 'qrcode.react'"

**Giải pháp:**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

### QR Code không hiển thị

**Kiểm tra:**
1. Đảm bảo đã import đúng: `import { QRCodeSVG } from 'qrcode.react';`
2. Check console browser xem có lỗi không
3. Đảm bảo `joinUrl` có giá trị hợp lệ

### TabBar không hiển thị

**Kiểm tra:**
1. Đảm bảo component TabBar tồn tại ở `src/components/TabBar.jsx`
2. Đảm bảo đã import Framer Motion: `npm install framer-motion`

---

## 📋 Các Bước Tiếp Theo (Backend)

### 1. **API Endpoint cần có:**

```java
// Spring Boot
@GetMapping("/api/events/by-shortcode/{shortCode}")
public ResponseEntity<?> getEventByShortCode(@PathVariable String shortCode) {
    // Trả về event data từ shortCode
}
```

### 2. **Database Schema:**

```sql
ALTER TABLE events ADD COLUMN short_code VARCHAR(20) UNIQUE NOT NULL;
CREATE INDEX idx_short_code ON events(short_code);
```

### 3. **Generate Short Code:**

Xem chi tiết trong file: `docs/QR_CODE_SYSTEM.md`

---

## 🎨 Customization

### Thêm Logo vào QR Code

Bỏ comment trong EventShareScreen.jsx:

```javascript
<QRCodeSVG
    value={joinUrl}
    size={280}
    level="H"
    imageSettings={{
        src: "/Joysnap-logo.png", // Đường dẫn logo
        x: undefined,
        y: undefined,
        height: 50,
        width: 50,
        excavate: true, // Đục lỗ QR để logo không bị đè
    }}
/>
```

### Đổi màu QR Code

```javascript
<QRCodeSVG
    value={joinUrl}
    size={280}
    bgColor="#ffffff"  // Màu nền
    fgColor="#ff5722"  // Màu QR code (đổi sang màu cam)
/>
```

---

## 📞 Support

Nếu gặp vấn đề, tham khảo:
- Documentation: `docs/QR_CODE_SYSTEM.md`
- GitHub Issues: [Link to your repo]
- Email: [Your email]

---

## ✨ Credits

- **qrcode.react**: https://github.com/zpao/qrcode.react
- **Approach by**: Gemini AI + Claude AI collaboration
- **Design**: Joysnap Team
