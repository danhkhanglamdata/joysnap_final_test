# JOYSNAP COLOR SYSTEM

> Hệ thống màu sắc chính thức cho ứng dụng Joysnap
>
> Phiên bản: 2.0 (Subtle Depth Edition)
>
> Cập nhật: 03/02/2026

---

## TRIẾT LÝ THIẾT KẾ

Joysnap sử dụng hệ màu **Trắng - Xám - Cam** làm nền tảng cốt lõi, kết hợp với kỹ thuật **Subtle Depth** (chiều sâu tinh tế) để tạo giao diện hiện đại, sống động mà vẫn giữ được sự tối giản và thanh lịch.

**3 nguyên tắc cốt lõi:**

1. **Tối giản** - Chỉ sử dụng 3 tone màu chính
2. **Chiều sâu** - Thêm gradient và glow để tạo cảm giác sống động
3. **Nhất quán** - Mọi component đều tuân theo cùng một hệ thống

---

## PHẦN 1: BẢNG MÀU CỐT LÕI

### 1.1. Màu chủ đạo (Primary Orange)

Màu cam là linh hồn của Joysnap, tượng trưng cho niềm vui và năng lượng tích cực.

**Màu chính:**
```
Tên: Primary
Mã hex: #ff5722
RGB: 255, 87, 34
Tailwind: bg-[#ff5722] hoặc text-[#ff5722]
Sử dụng: Button chính, link, icon active, accent chính
```

**Màu hover:**
```
Tên: Primary Hover
Mã hex: #f4511e
RGB: 244, 81, 30
Tailwind: hover:bg-[#f4511e]
Sử dụng: Trạng thái hover của button và link
```

**Màu gradient (mới):**
```
Tên: Primary Light
Mã hex: #ff7043
RGB: 255, 112, 67
Tailwind: to-[#ff7043]
Sử dụng: Điểm cuối của gradient, tạo chiều sâu cho button
```

**Màu nền nhạt:**
```
Tên: Primary Surface
Mã hex: #fff3e0 hoặc dùng orange-50
Tailwind: bg-orange-50
Sử dụng: Background nhẹ, badge, highlight, tag active
```

### 1.2. Màu trung tính (Neutral Gray)

Xám là màu nền tảng, tạo sự cân bằng và dễ đọc cho nội dung.

**Chữ chính (đậm nhất):**
```
Tên: Content Primary
Tailwind: text-gray-900
Sử dụng: Tiêu đề, heading, tên người dùng, nội dung quan trọng
Lưu ý: Đây là màu chữ mặc định cho mọi heading
```

**Chữ phụ:**
```
Tên: Content Secondary
Tailwind: text-gray-600
Sử dụng: Mô tả, nội dung phụ, body text
Lưu ý: Dùng cho đoạn văn, mô tả sự kiện
```

**Chữ mờ:**
```
Tên: Content Tertiary
Tailwind: text-gray-400
Sử dụng: Placeholder, timestamp, gợi ý, caption, metadata
Lưu ý: Dùng cho thông tin ít quan trọng
```

### 1.3. Màu nền (Background)

**Nền chính:**
```
Tên: Background
Tailwind: bg-white
Sử dụng: Nền màn hình chính, nền card
```

**Nền gradient (mới):**
```
Tên: Background Gradient
Tailwind: bg-gradient-to-b from-white to-gray-50
Sử dụng: Nền màn hình có chiều sâu, thay thế bg-white thuần
```

**Nền phụ:**
```
Tên: Surface
Tailwind: bg-gray-100
Sử dụng: Nền input, nền button icon, hover state, nền card phụ
```

### 1.4. Màu viền (Border)

**Viền chuẩn:**
```
Tên: Border
Tailwind: border-gray-200
Sử dụng: Tất cả viền card, viền input, divider, separator
Lưu ý: CHỈ dùng gray-200, không dùng màu khác
```

**Viền nhẹ:**
```
Tên: Border Light
Tailwind: border-gray-100
Sử dụng: Viền rất nhẹ, divider mờ
```

### 1.5. Màu chức năng (Semantic)

**Thành công:**
```
Tên: Success
Tailwind: text-green-500 và bg-green-500
Sử dụng: Thông báo thành công, checkmark, trạng thái hoàn thành
```

**Nền thành công:**
```
Tên: Success Surface
Tailwind: bg-green-50
Sử dụng: Background cho thông báo thành công
```

**Lỗi:**
```
Tên: Error
Tailwind: text-red-500 và bg-red-500
Sử dụng: Thông báo lỗi, validation error, cảnh báo
```

**Nền lỗi:**
```
Tên: Error Surface
Tailwind: bg-red-50
Sử dụng: Background cho thông báo lỗi, input error state
```

---

## PHẦN 2: HIỆU ỨNG CHIỀU SÂU (SUBTLE DEPTH)

### 2.1. Gradient cho Button Primary

Thay vì màu cam flat, button chính sử dụng gradient nhẹ để tạo cảm giác nổi bật và hiện đại.

**Gradient chuẩn:**
```
Từ: #ff5722 (cam đậm)
Đến: #ff7043 (cam nhạt hơn)
Hướng: Trái sang phải (to-r)
Tailwind: bg-gradient-to-r from-[#ff5722] to-[#ff7043]
```

**Ví dụ áp dụng:**
```jsx
// Trước (flat)
className="bg-[#ff5722]"

// Sau (gradient)
className="bg-gradient-to-r from-[#ff5722] to-[#ff7043]"
```

### 2.2. Glow Effect cho Button

Thêm hiệu ứng phát sáng nhẹ xung quanh button để tạo cảm giác nổi bật.

**Shadow glow chuẩn:**
```
Tailwind: shadow-lg shadow-orange-500/25
Giải thích: shadow-lg là kích thước, shadow-orange-500/25 là màu cam với 25% opacity
```

**Shadow glow khi hover (mạnh hơn):**
```
Tailwind: hover:shadow-[0_0_20px_rgba(255,87,34,0.4)]
Giải thích: Glow lan rộng hơn với opacity 40%
```

**Ví dụ áp dụng:**
```jsx
// Button có glow
className="... shadow-lg shadow-orange-500/25 hover:shadow-[0_0_20px_rgba(255,87,34,0.4)]"
```

### 2.3. Gradient cho Background

Thay vì nền trắng thuần túy, sử dụng gradient rất nhẹ để tạo chiều sâu.

**Background gradient:**
```
Từ: white (trắng)
Đến: gray-50 (xám rất nhạt)
Hướng: Trên xuống dưới (to-b)
Tailwind: bg-gradient-to-b from-white to-gray-50
```

**Ví dụ áp dụng:**
```jsx
// Nền màn hình có chiều sâu
<div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
```

### 2.4. Card có Depth

Card sử dụng kết hợp shadow và border để tạo cảm giác nổi lên.

**Card chuẩn:**
```
Border: border border-gray-100
Shadow: shadow-sm
Background: bg-white
Tailwind: bg-white rounded-2xl border border-gray-100 shadow-sm
```

**Card nổi bật:**
```
Border: border border-gray-100
Shadow: shadow-md
Background: bg-white
Tailwind: bg-white rounded-2xl border border-gray-100 shadow-md
```

---

## PHẦN 3: QUY TẮC SỬ DỤNG CHI TIẾT

### 3.1. Quy tắc cho Text

**Tiêu đề màn hình:**
```
Class: text-xl font-bold text-gray-900
Hoặc: text-base font-bold text-gray-900
```

**Tiêu đề section:**
```
Class: text-lg font-bold text-gray-800
```

**Tiêu đề card:**
```
Class: text-base font-semibold text-gray-900
```

**Nội dung chính:**
```
Class: text-sm text-gray-600
```

**Caption và metadata:**
```
Class: text-xs text-gray-400
```

**Link và text nhấn mạnh:**
```
Class: text-[#ff5722] font-medium
```

### 3.2. Quy tắc cho Button

**Button Primary (Gradient + Glow):**
```jsx
<button className="
  w-full
  py-3.5
  bg-gradient-to-r from-[#ff5722] to-[#ff7043]
  hover:from-[#f4511e] hover:to-[#ff5722]
  active:scale-[0.98]
  text-white
  text-sm
  font-semibold
  rounded-full
  shadow-lg shadow-orange-500/25
  hover:shadow-[0_0_20px_rgba(255,87,34,0.4)]
  transition-all
">
  Tạo sự kiện
</button>
```

**Button Secondary (Outline):**
```jsx
<button className="
  w-full
  py-3.5
  bg-white
  border border-gray-200
  hover:bg-gray-50
  hover:border-gray-300
  active:scale-[0.98]
  text-gray-900
  text-sm
  font-semibold
  rounded-full
  transition-all
">
  Hủy bỏ
</button>
```

**Button Ghost (Text only):**
```jsx
<button className="
  py-2
  px-4
  text-sm
  font-medium
  text-gray-600
  hover:text-gray-900
  hover:bg-gray-100
  rounded-full
  transition-all
">
  Bỏ qua
</button>
```

**Button Icon:**
```jsx
<button className="
  w-10 h-10
  flex items-center justify-center
  rounded-full
  bg-gray-100
  hover:bg-gray-200
  active:scale-95
  transition-all
">
  <ChevronLeft className="w-5 h-5 text-gray-900" />
</button>
```

### 3.3. Quy tắc cho Input

**Input mặc định:**
```jsx
<input className="
  w-full
  px-4 py-3
  bg-gray-100
  border border-transparent
  focus:border-[#ff5722]
  focus:bg-white
  focus:shadow-[0_0_0_3px_rgba(255,87,34,0.1)]
  rounded-xl
  text-sm
  text-gray-900
  placeholder:text-gray-400
  outline-none
  transition-all
"/>
```

**Input có lỗi:**
```jsx
<input className="
  w-full
  px-4 py-3
  bg-red-50
  border border-red-500
  rounded-xl
  text-sm
  text-gray-900
  outline-none
"/>
<p className="mt-1.5 text-xs text-red-500">Thông báo lỗi</p>
```

**Input thành công:**
```jsx
<input className="
  w-full
  px-4 py-3
  bg-green-50
  border border-green-500
  rounded-xl
  text-sm
  text-gray-900
  outline-none
"/>
```

### 3.4. Quy tắc cho Card

**Card chuẩn:**
```jsx
<div className="
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  overflow-hidden
">
  {/* Content */}
</div>
```

**Card có hover effect:**
```jsx
<div className="
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  hover:shadow-md
  hover:border-gray-200
  transition-all
  cursor-pointer
  overflow-hidden
">
  {/* Content */}
</div>
```

### 3.5. Quy tắc cho Tag và Badge

**Tag mặc định:**
```jsx
<span className="
  px-3 py-1.5
  bg-gray-100
  text-gray-600
  text-xs
  font-medium
  rounded-full
">
  Sinh nhật
</span>
```

**Tag active:**
```jsx
<span className="
  px-3 py-1.5
  bg-orange-50
  text-[#ff5722]
  text-xs
  font-medium
  rounded-full
">
  Sinh nhật
</span>
```

**Notification badge:**
```jsx
<span className="
  absolute -top-1 -right-1
  min-w-5 h-5
  px-1.5
  bg-gradient-to-r from-[#ff5722] to-[#ff7043]
  text-white
  text-xs
  font-bold
  rounded-full
  flex items-center justify-center
  shadow-lg shadow-orange-500/30
">
  3
</span>
```

### 3.6. Quy tắc cho Header

**Header chuẩn:**
```jsx
<header
  className="
    sticky top-0 z-50
    bg-white/80
    backdrop-blur-md
    border-b border-gray-100
  "
  style={{ paddingTop: 'env(safe-area-inset-top)' }}
>
  {/* Content */}
</header>
```

### 3.7. Quy tắc cho Tab Bar

**Tab Bar chuẩn:**
```jsx
<nav
  className="
    fixed bottom-0 left-0 right-0 z-50
    bg-white/80
    backdrop-blur-md
    border-t border-gray-100
  "
  style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
>
  {/* Tabs */}
</nav>
```

**Tab active:**
```jsx
<button className="flex flex-col items-center gap-1 py-1">
  <Home className="w-6 h-6 text-[#ff5722]" />
  <span className="text-xs font-medium text-[#ff5722]">Trang chủ</span>
</button>
```

**Tab inactive:**
```jsx
<button className="flex flex-col items-center gap-1 py-1">
  <PlusCircle className="w-6 h-6 text-gray-400" />
  <span className="text-xs font-medium text-gray-400">Tạo mới</span>
</button>
```

---

## PHẦN 4: DANH SÁCH MÀU ĐƯỢC PHÉP SỬ DỤNG

### 4.1. Màu ĐƯỢC PHÉP

**Màu cam (Primary):**
- #ff5722 - Màu chính
- #f4511e - Màu hover
- #ff7043 - Màu gradient end
- orange-50 hoặc #fff3e0 - Màu nền nhạt
- orange-500/25 - Shadow glow (25% opacity)
- orange-500/30 - Shadow glow mạnh (30% opacity)
- rgba(255,87,34,0.1) - Focus ring
- rgba(255,87,34,0.4) - Hover glow

**Màu xám (Neutral):**
- gray-900 - Text chính
- gray-800 - Text heading phụ
- gray-600 - Text secondary
- gray-400 - Text tertiary, placeholder
- gray-200 - Border chính
- gray-100 - Border nhẹ, surface
- gray-50 - Background gradient end
- white - Background chính

**Màu chức năng:**
- green-500 - Success
- green-50 - Success surface
- red-500 - Error
- red-50 - Error surface

### 4.2. Màu KHÔNG ĐƯỢC PHÉP

Tuyệt đối không sử dụng các màu sau:
- gray-300
- gray-500
- gray-700
- Bất kỳ màu blue, purple, pink, yellow nào
- Bất kỳ mã hex nào không có trong danh sách trên

---

## PHẦN 5: COMPONENT MẪU HOÀN CHỈNH

### 5.1. Button Primary hoàn chỉnh

```jsx
<button className="w-full py-3.5 bg-gradient-to-r from-[#ff5722] to-[#ff7043] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-500/25 hover:shadow-[0_0_20px_rgba(255,87,34,0.4)] transition-all">
  Tạo sự kiện
</button>
```

### 5.2. Button Secondary hoàn chỉnh

```jsx
<button className="w-full py-3.5 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] text-gray-900 text-sm font-semibold rounded-full transition-all">
  Hủy bỏ
</button>
```

### 5.3. Button Icon hoàn chỉnh

```jsx
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all">
  <ChevronLeft className="w-5 h-5 text-gray-900" />
</button>
```

### 5.4. Button Loading hoàn chỉnh

```jsx
<button disabled className="w-full py-3.5 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-70 text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-not-allowed">
  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
  Đang xử lý...
</button>
```

### 5.5. Input hoàn chỉnh

```jsx
<input
  type="text"
  placeholder="Nhập tiêu đề..."
  className="w-full px-4 py-3 bg-gray-100 border border-transparent focus:border-[#ff5722] focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,87,34,0.1)] rounded-xl text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all"
/>
```

### 5.6. Card hoàn chỉnh

```jsx
<div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all overflow-hidden">
  <div className="aspect-[16/10] bg-gray-100">
    <img src="..." alt="..." className="w-full h-full object-cover" />
  </div>
  <div className="p-4">
    <h3 className="text-base font-semibold text-gray-900">Tiêu đề</h3>
    <p className="mt-1 text-sm text-gray-600 line-clamp-2">Mô tả ngắn...</p>
    <div className="mt-3 flex items-center justify-between">
      <span className="text-xs text-gray-400">2 giờ trước</span>
      <span className="text-xs text-gray-400">12 khoảnh khắc</span>
    </div>
  </div>
</div>
```

### 5.7. Toast Success hoàn chỉnh

```jsx
<div className="fixed bottom-24 left-4 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg animate-slide-up">
  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
    <Check className="w-3 h-3 text-white" />
  </div>
  <span className="text-sm">Đã sao chép link!</span>
</div>
```

### 5.8. Toast Error hoàn chỉnh

```jsx
<div className="fixed bottom-24 left-4 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg animate-slide-up">
  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
    <X className="w-3 h-3 text-white" />
  </div>
  <span className="text-sm">Đã xảy ra lỗi!</span>
</div>
```

### 5.9. Empty State hoàn chỉnh

```jsx
<div className="flex flex-col items-center justify-center py-16 px-4">
  <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center">
    <Camera className="w-10 h-10 text-[#ff5722]" />
  </div>
  <h3 className="mt-4 text-base font-semibold text-gray-900">Chưa có kỷ niệm nào</h3>
  <p className="mt-1 text-sm text-gray-600 text-center">
    Hãy tạo sự kiện đầu tiên để bắt đầu lưu giữ những khoảnh khắc đáng nhớ
  </p>
  <button className="mt-6 px-6 py-3 bg-gradient-to-r from-[#ff5722] to-[#ff7043] hover:from-[#f4511e] hover:to-[#ff5722] text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-500/25 hover:shadow-[0_0_20px_rgba(255,87,34,0.4)] transition-all">
    Tạo sự kiện
  </button>
</div>
```

### 5.10. Skeleton Loading hoàn chỉnh

```jsx
<div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
  <div className="aspect-[16/10] bg-gray-200" />
  <div className="p-4">
    <div className="h-4 bg-gray-200 rounded-full w-3/4" />
    <div className="mt-2 h-3 bg-gray-200 rounded-full w-full" />
    <div className="mt-1 h-3 bg-gray-200 rounded-full w-2/3" />
    <div className="mt-3 flex justify-between">
      <div className="h-3 bg-gray-200 rounded-full w-16" />
      <div className="h-3 bg-gray-200 rounded-full w-20" />
    </div>
  </div>
</div>
```

### 5.11. Header hoàn chỉnh

```jsx
<header
  className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
  style={{ paddingTop: 'env(safe-area-inset-top)' }}
>
  <div className="flex items-center px-4 py-3 gap-3">
    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all">
      <ChevronLeft className="w-5 h-5 text-gray-900" />
    </button>
    <h1 className="text-base font-bold text-gray-900">Tiêu đề</h1>
  </div>
</header>
```

### 5.12. Tab Bar hoàn chỉnh

```jsx
<nav
  className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t border-gray-100"
  style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
>
  <div className="flex items-center justify-around px-4 py-2">
    <button className="flex flex-col items-center gap-1 py-1">
      <Home className="w-6 h-6 text-[#ff5722]" />
      <span className="text-xs font-medium text-[#ff5722]">Trang chủ</span>
    </button>
    <button className="flex flex-col items-center gap-1 py-1">
      <PlusCircle className="w-6 h-6 text-gray-400" />
      <span className="text-xs font-medium text-gray-400">Tạo mới</span>
    </button>
    <button className="flex flex-col items-center gap-1 py-1">
      <QrCode className="w-6 h-6 text-gray-400" />
      <span className="text-xs font-medium text-gray-400">Quét QR</span>
    </button>
    <button className="flex flex-col items-center gap-1 py-1">
      <User className="w-6 h-6 text-gray-400" />
      <span className="text-xs font-medium text-gray-400">Cá nhân</span>
    </button>
  </div>
</nav>
```

### 5.13. Page Layout hoàn chỉnh

```jsx
<div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
  {/* Header */}
  <header
    className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    style={{ paddingTop: 'env(safe-area-inset-top)' }}
  >
    <div className="flex items-center px-4 py-3 gap-3">
      <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all">
        <ChevronLeft className="w-5 h-5 text-gray-900" />
      </button>
      <h1 className="text-base font-bold text-gray-900">Tiêu đề trang</h1>
    </div>
  </header>

  {/* Main Content */}
  <main className="px-4 py-6 space-y-6 pb-24">
    {/* Nội dung */}
  </main>

  {/* Tab Bar */}
  <nav
    className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t border-gray-100"
    style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
  >
    {/* Tabs */}
  </nav>
</div>
```

---

## PHẦN 6: TAILWIND CONFIG

Thêm vào file tailwind.config.js:

```javascript
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff5722',
          hover: '#f4511e',
          light: '#ff7043',
          surface: '#fff3e0',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(255, 87, 34, 0.4)',
        'glow-sm': '0 0 10px rgba(255, 87, 34, 0.3)',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

---

## PHẦN 7: TÓM TẮT NHANH

```
BẢNG MÀU CỐT LÕI
├── Primary: #ff5722, #f4511e, #ff7043, orange-50
├── Text: gray-900, gray-600, gray-400
├── Border: gray-200, gray-100
├── Background: white, gray-50, gray-100
└── Semantic: green-500, green-50, red-500, red-50

HIỆU ỨNG CHIỀU SÂU
├── Button gradient: from-[#ff5722] to-[#ff7043]
├── Button glow: shadow-lg shadow-orange-500/25
├── Button hover glow: hover:shadow-[0_0_20px_rgba(255,87,34,0.4)]
├── Background: bg-gradient-to-b from-white to-gray-50
├── Header/TabBar: bg-white/80 backdrop-blur-md
└── Card: border-gray-100 shadow-sm

HIỆU ỨNG TƯƠNG TÁC
├── Button press: active:scale-[0.98]
├── Icon press: active:scale-95
├── Input focus: focus:border-[#ff5722] focus:shadow-[0_0_0_3px_rgba(255,87,34,0.1)]
└── Card hover: hover:shadow-md hover:border-gray-200
```

---

## PHẦN 8: CHECKLIST ÁP DỤNG

### Thay đổi Button Primary:
- [ ] Thêm gradient: from-[#ff5722] to-[#ff7043]
- [ ] Thêm hover gradient: hover:from-[#f4511e] hover:to-[#ff5722]
- [ ] Thêm glow: shadow-lg shadow-orange-500/25
- [ ] Thêm hover glow: hover:shadow-[0_0_20px_rgba(255,87,34,0.4)]
- [ ] Thêm press effect: active:scale-[0.98]

### Thay đổi Input:
- [ ] Thêm focus ring: focus:shadow-[0_0_0_3px_rgba(255,87,34,0.1)]

### Thay đổi Card:
- [ ] Đổi border: border-gray-100
- [ ] Thêm shadow: shadow-sm
- [ ] Thêm hover: hover:shadow-md hover:border-gray-200

### Thay đổi Background:
- [ ] Màn hình chính: bg-gradient-to-b from-white to-gray-50
- [ ] Header: bg-white/80 backdrop-blur-md
- [ ] Tab Bar: bg-white/80 backdrop-blur-md

### Thay đổi Badge:
- [ ] Thêm gradient: bg-gradient-to-r from-[#ff5722] to-[#ff7043]
- [ ] Thêm shadow: shadow-lg shadow-orange-500/30

### Xóa màu không cần thiết:
- [ ] Xóa tất cả gray-300
- [ ] Xóa tất cả gray-500
- [ ] Xóa tất cả gray-700
- [ ] Xóa tất cả gray-800
- [ ] Xóa các mã hex không trong danh sách

---

> **Joysnap Color System v2.0**
>
> Hệ thống màu sắc này là tiêu chuẩn bắt buộc cho toàn bộ giao diện Joysnap.
> Mọi component mới phải tuân thủ nghiêm ngặt các quy tắc trong tài liệu này.
>
> Nguyên tắc vàng: **Trắng - Xám - Cam + Subtle Depth = Joysnap**
