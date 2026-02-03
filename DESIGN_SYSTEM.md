# JOYSNAP DESIGN SYSTEM

> Tài liệu hướng dẫn thiết kế giao diện cho ứng dụng Joysnap
>
> Phiên bản: 1.0
>
> Cập nhật: 03/02/2026

---

## MỤC LỤC

1. [Bảng màu](#1-bảng-màu-color-palette)
2. [Kiểu chữ](#2-kiểu-chữ-typography)
3. [Khoảng cách](#3-khoảng-cách-spacing)
4. [Bo góc](#4-bo-góc-border-radius)
5. [Bóng đổ](#5-bóng-đổ-shadow)
6. [Components](#6-components)
7. [Cấu trúc trang](#7-cấu-trúc-trang)
8. [Tailwind Config](#8-tailwind-config)

---

## 1. BẢNG MÀU (COLOR PALETTE)

### 1.1. Màu chủ đạo (Primary)

| Tên | Mã màu | Class Tailwind | Sử dụng cho |
|-----|--------|----------------|-------------|
| Primary | `#ff5722` | `bg-[#ff5722]` hoặc `text-[#ff5722]` | Button chính, link, icon active, accent |
| Primary Hover | `#f4511e` | `hover:bg-[#f4511e]` | Trạng thái hover của button |
| Primary Light | `#fff3e0` hoặc `orange-50` | `bg-orange-50` | Nền nhẹ, badge, highlight |

### 1.2. Màu chữ (Text Colors)

| Tên | Class Tailwind | Sử dụng cho |
|-----|----------------|-------------|
| Text Primary | `text-gray-900` | Tiêu đề, nội dung chính, tên người dùng |
| Text Secondary | `text-gray-600` | Mô tả, nội dung phụ |
| Text Tertiary | `text-gray-400` | Placeholder, timestamp, gợi ý, caption |

### 1.3. Màu nền (Background Colors)

| Tên | Class Tailwind | Sử dụng cho |
|-----|----------------|-------------|
| Background | `bg-white` | Nền màn hình chính |
| Surface | `bg-gray-100` | Nền input, nền card nhẹ, hover state |

### 1.4. Màu viền (Border Colors)

| Tên | Class Tailwind | Sử dụng cho |
|-----|----------------|-------------|
| Border | `border-gray-200` | Tất cả viền: card, input, divider |

### 1.5. Màu chức năng (Semantic Colors)

| Tên | Class Tailwind | Sử dụng cho |
|-----|----------------|-------------|
| Success | `text-green-500` / `bg-green-500` | Thông báo thành công |
| Success Light | `bg-green-50` | Nền thông báo thành công |
| Error | `text-red-500` / `bg-red-500` | Thông báo lỗi |
| Error Light | `bg-red-50` | Nền thông báo lỗi |

### 1.6. Quy tắc sử dụng màu

**CHỈ sử dụng các màu sau:**

- Màu cam: `#ff5722` và `#f4511e`
- Màu xám cho chữ: `gray-900`, `gray-600`, `gray-400`
- Màu xám cho nền: `white`, `gray-100`
- Màu xám cho viền: `gray-200`
- Màu chức năng: `green-500`, `green-50`, `red-500`, `red-50`

**KHÔNG sử dụng:**
- `gray-300`, `gray-500`, `gray-700`, `gray-800`
- Các màu hex khác ngoài primary

---

## 2. KIỂU CHỮ (TYPOGRAPHY)

### 2.1. Font chữ

```
Font Family: Quicksand
Weights: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
```

### 2.2. Các kiểu chữ

| Tên | Class Tailwind | Kích thước | Sử dụng cho |
|-----|----------------|------------|-------------|
| Heading 1 | `text-xl font-bold text-gray-900` | 20px | Tiêu đề màn hình |
| Heading 2 | `text-lg font-bold text-gray-800` | 18px | Tiêu đề section |
| Heading 3 | `text-base font-semibold text-gray-900` | 16px | Tiêu đề card, tên user |
| Body | `text-sm text-gray-600` | 14px | Nội dung chính, mô tả |
| Body Medium | `text-sm font-medium text-gray-900` | 14px | Label, nhấn mạnh |
| Caption | `text-xs text-gray-400` | 12px | Timestamp, gợi ý, metadata |
| Button | `text-sm font-semibold` | 14px | Text trong button |

### 2.3. Ví dụ sử dụng

```jsx
// Tiêu đề màn hình
<h1 className="text-xl font-bold text-gray-900">Sự kiện của tôi</h1>

// Tiêu đề section
<h2 className="text-lg font-bold text-gray-800">Khoảnh khắc</h2>

// Tiêu đề card
<h3 className="text-base font-semibold text-gray-900">Sinh nhật Minh Anh</h3>

// Nội dung
<p className="text-sm text-gray-600">Mô tả nội dung ở đây...</p>

// Caption
<span className="text-xs text-gray-400">2 giờ trước</span>
```

---

## 3. KHOẢNG CÁCH (SPACING)

### 3.1. Đơn vị cơ sở

```
Base Unit: 4px
```

### 3.2. Thang khoảng cách

| Tên | Giá trị | Class Tailwind |
|-----|---------|----------------|
| Space 1 | 4px | `p-1`, `m-1`, `gap-1` |
| Space 2 | 8px | `p-2`, `m-2`, `gap-2` |
| Space 3 | 12px | `p-3`, `m-3`, `gap-3` |
| Space 4 | 16px | `p-4`, `m-4`, `gap-4` |
| Space 5 | 20px | `p-5`, `m-5`, `gap-5` |
| Space 6 | 24px | `p-6`, `m-6`, `gap-6` |
| Space 8 | 32px | `p-8`, `m-8`, `gap-8` |

### 3.3. Quy tắc áp dụng

| Thành phần | Class | Giá trị |
|------------|-------|---------|
| Padding màn hình (2 bên) | `px-4` | 16px |
| Khoảng cách giữa sections | `space-y-6` | 24px |
| Padding trong card | `p-4` | 16px |
| Gap giữa items trong card | `gap-3` | 12px |
| Gap giữa icon và text | `gap-2` | 8px |
| Padding header | `px-4 py-3` | 16px / 12px |

---

## 4. BO GÓC (BORDER RADIUS)

| Thành phần | Class Tailwind | Giá trị |
|------------|----------------|---------|
| Button chính | `rounded-full` | 9999px |
| Card | `rounded-xl` hoặc `rounded-2xl` | 12px / 16px |
| Input | `rounded-xl` | 12px |
| Avatar | `rounded-full` | 9999px |
| Tag / Badge | `rounded-full` | 9999px |
| Modal | `rounded-2xl` | 16px |

---

## 5. BÓNG ĐỔ (SHADOW)

| Thành phần | Class Tailwind |
|------------|----------------|
| Button chính | `shadow-lg shadow-orange-500/25` |
| Card nổi | `shadow-md` |
| Modal / Dropdown | `shadow-lg` |
| Nhẹ | `shadow-sm` |

---

## 6. COMPONENTS

### 6.1. Button chính (Primary Button)

```jsx
<button className="w-full py-3.5 bg-[#ff5722] hover:bg-[#f4511e] active:scale-[0.98] text-white text-sm font-semibold rounded-full shadow-lg shadow-orange-500/25 transition-all">
  Tạo sự kiện
</button>
```

**Giải thích:**
- `w-full` - Chiều rộng 100%
- `py-3.5` - Padding trên dưới 14px
- `bg-[#ff5722]` - Màu nền cam
- `hover:bg-[#f4511e]` - Màu khi hover
- `active:scale-[0.98]` - Thu nhỏ nhẹ khi nhấn
- `text-white text-sm font-semibold` - Chữ trắng, 14px, đậm
- `rounded-full` - Bo tròn hoàn toàn
- `shadow-lg shadow-orange-500/25` - Bóng cam nhẹ
- `transition-all` - Hiệu ứng mượt

### 6.2. Button phụ (Secondary Button)

```jsx
<button className="w-full py-3.5 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.98] text-gray-900 text-sm font-semibold rounded-full transition-all">
  Hủy bỏ
</button>
```

### 6.3. Button icon (Icon Button)

```jsx
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all">
  <ChevronLeft className="w-5 h-5 text-gray-900" />
</button>
```

### 6.4. Button loading

```jsx
<button disabled className="w-full py-3.5 bg-[#ff5722] opacity-70 text-white text-sm font-semibold rounded-full flex items-center justify-center gap-2">
  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
  Đang xử lý...
</button>
```

### 6.5. Input text

```jsx
<input
  type="text"
  placeholder="Nhập tiêu đề..."
  className="w-full px-4 py-3 bg-gray-100 border border-transparent focus:border-[#ff5722] focus:bg-white rounded-xl text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all"
/>
```

### 6.6. Input có lỗi

```jsx
<div>
  <input
    type="text"
    className="w-full px-4 py-3 bg-red-50 border border-red-500 rounded-xl text-sm text-gray-900 outline-none"
  />
  <p className="mt-1.5 text-xs text-red-500">Vui lòng nhập tiêu đề</p>
</div>
```

### 6.7. Textarea

```jsx
<textarea
  placeholder="Mô tả sự kiện..."
  rows={4}
  className="w-full px-4 py-3 bg-gray-100 border border-transparent focus:border-[#ff5722] focus:bg-white rounded-xl text-sm text-gray-900 placeholder:text-gray-400 outline-none resize-none transition-all"
/>
```

### 6.8. Card sự kiện

```jsx
<div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
  {/* Image */}
  <div className="aspect-[16/10] bg-gray-100">
    <img src="..." alt="..." className="w-full h-full object-cover" />
  </div>

  {/* Content */}
  <div className="p-4">
    <h3 className="text-base font-semibold text-gray-900">Sinh nhật Minh Anh</h3>
    <p className="mt-1 text-sm text-gray-600 line-clamp-2">Mô tả ngắn...</p>

    {/* Footer */}
    <div className="mt-3 flex items-center justify-between">
      <span className="text-xs text-gray-400">2 giờ trước</span>
      <span className="text-xs text-gray-400">12 khoảnh khắc</span>
    </div>
  </div>
</div>
```

### 6.9. Skeleton loading

```jsx
<div className="bg-white rounded-2xl border border-gray-200 overflow-hidden animate-pulse">
  {/* Image placeholder */}
  <div className="aspect-[16/10] bg-gray-200" />

  {/* Content placeholder */}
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

### 6.10. Header (Title ở giữa)

```jsx
<div
  className="sticky top-0 z-50 bg-white border-b border-gray-200"
  style={{ paddingTop: 'env(safe-area-inset-top)' }}
>
  <div className="flex items-center justify-between px-4 py-3">
    {/* Back button */}
    <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all">
      <ChevronLeft className="w-5 h-5 text-gray-900" />
    </button>

    {/* Title */}
    <h1 className="text-base font-bold text-gray-900">Tiêu đề</h1>

    {/* Spacer */}
    <div className="w-10" />
  </div>
</div>
```

### 6.11. Header (Title bên trái)

```jsx
<div
  className="sticky top-0 z-50 bg-white border-b border-gray-200"
  style={{ paddingTop: 'env(safe-area-inset-top)' }}
>
  <div className="flex items-center px-4 py-3 gap-3">
    {/* Back button */}
    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-all">
      <ChevronLeft className="w-5 h-5 text-gray-900" />
    </button>

    {/* Title */}
    <h1 className="text-base font-bold text-gray-900">Tiêu đề</h1>
  </div>
</div>
```

### 6.12. Tab Bar

```jsx
<nav
  className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200"
  style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
>
  <div className="flex items-center justify-around px-4 py-2">
    {/* Tab Active */}
    <button className="flex flex-col items-center gap-1 py-1">
      <Home className="w-6 h-6 text-[#ff5722]" />
      <span className="text-xs font-medium text-[#ff5722]">Trang chủ</span>
    </button>

    {/* Tab Inactive */}
    <button className="flex flex-col items-center gap-1 py-1">
      <PlusCircle className="w-6 h-6 text-gray-400" />
      <span className="text-xs font-medium text-gray-400">Tạo mới</span>
    </button>
  </div>
</nav>
```

### 6.13. Empty State

```jsx
<div className="flex flex-col items-center justify-center py-16 px-4">
  {/* Icon */}
  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
    <Camera className="w-10 h-10 text-gray-400" />
  </div>

  {/* Text */}
  <h3 className="mt-4 text-base font-semibold text-gray-900">Chưa có kỷ niệm nào</h3>
  <p className="mt-1 text-sm text-gray-600 text-center">
    Hãy tạo sự kiện đầu tiên để bắt đầu lưu giữ những khoảnh khắc đáng nhớ
  </p>

  {/* Action */}
  <button className="mt-6 px-6 py-3 bg-[#ff5722] hover:bg-[#f4511e] text-white text-sm font-semibold rounded-full">
    Tạo sự kiện
  </button>
</div>
```

### 6.14. Toast thông báo

```jsx
{/* Success */}
<div className="fixed bottom-24 left-4 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg">
  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
    <Check className="w-3 h-3 text-white" />
  </div>
  <span className="text-sm">Đã sao chép link!</span>
</div>

{/* Error */}
<div className="fixed bottom-24 left-4 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg">
  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
    <X className="w-3 h-3 text-white" />
  </div>
  <span className="text-sm">Đã xảy ra lỗi!</span>
</div>
```

### 6.15. Tag / Badge

```jsx
{/* Tag thường */}
<span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
  Sinh nhật
</span>

{/* Tag active */}
<span className="px-3 py-1.5 bg-orange-50 text-[#ff5722] text-xs font-medium rounded-full">
  Sinh nhật
</span>

{/* Notification badge */}
<span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff5722] text-white text-xs font-bold rounded-full flex items-center justify-center">
  3
</span>
```

### 6.16. Avatar

```jsx
{/* Small - 32px */}
<img src="..." alt="..." className="w-8 h-8 rounded-full object-cover" />

{/* Medium - 40px */}
<img src="..." alt="..." className="w-10 h-10 rounded-full object-cover" />

{/* Large - 64px */}
<img src="..." alt="..." className="w-16 h-16 rounded-full object-cover" />

{/* Có viền */}
<img src="..." alt="..." className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
```

### 6.17. List Item / Setting Item

```jsx
<button className="w-full flex items-center gap-3 p-4 bg-white hover:bg-gray-50 active:bg-gray-100 rounded-xl border border-gray-200 transition-all">
  {/* Icon */}
  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
    <Lock className="w-5 h-5 text-gray-600" />
  </div>

  {/* Content */}
  <div className="flex-1 text-left">
    <h3 className="text-sm font-semibold text-gray-900">Đặt lại mật khẩu</h3>
    <p className="text-xs text-gray-400 mt-0.5">Thay đổi mật khẩu đăng nhập</p>
  </div>

  {/* Chevron */}
  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
</button>
```

---

## 7. CẤU TRÚC TRANG

### 7.1. Layout chuẩn

```jsx
<div className="min-h-screen bg-white">
  {/* Header */}
  <header
    className="sticky top-0 z-50 bg-white border-b border-gray-200"
    style={{ paddingTop: 'env(safe-area-inset-top)' }}
  >
    {/* Header content */}
  </header>

  {/* Main Content */}
  <main className="px-4 py-6 space-y-6 pb-24">
    {/* Sections */}
  </main>

  {/* Tab Bar */}
  <nav
    className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200"
    style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
  >
    {/* Tab items */}
  </nav>
</div>
```

**Lưu ý quan trọng:**
- `pb-24` cho main content để không bị Tab Bar che
- Luôn có `safe-area-inset` cho header và tab bar
- `min-h-screen` để trang luôn full height

### 7.2. Grid layouts

```jsx
{/* 2 cột */}
<div className="grid grid-cols-2 gap-3">
  {/* Items */}
</div>

{/* 3 cột (cho ảnh) */}
<div className="grid grid-cols-3 gap-1">
  {/* Images */}
</div>
```

---

## 8. TAILWIND CONFIG

Thêm vào file `tailwind.config.js`:

```javascript
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff5722',
          hover: '#f4511e',
          light: '#fff3e0',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

Sau khi config, có thể sử dụng:
- `bg-primary` thay cho `bg-[#ff5722]`
- `hover:bg-primary-hover` thay cho `hover:bg-[#f4511e]`
- `bg-primary-light` thay cho `bg-orange-50`

---

## TÓM TẮT NHANH

```
COLORS
├── Primary: #ff5722, #f4511e
├── Text: gray-900, gray-600, gray-400
├── Border: gray-200
└── Background: white, gray-100

TYPOGRAPHY
├── Heading: text-xl font-bold hoặc text-base font-bold
├── Body: text-sm text-gray-600
└── Caption: text-xs text-gray-400

SPACING
├── Screen padding: px-4
├── Section gap: space-y-6
├── Card padding: p-4
└── Item gap: gap-3

RADIUS
├── Button: rounded-full
└── Card/Input: rounded-xl hoặc rounded-2xl

EFFECTS
├── Button press: active:scale-[0.98]
├── Icon press: active:scale-95
└── Primary shadow: shadow-lg shadow-orange-500/25
```

---

## CHECKLIST ÁP DỤNG

- [ ] Thay tất cả mã màu hex bằng class Tailwind chuẩn
- [ ] Chuẩn hóa gray: chỉ dùng 900, 600, 400, 200, 100
- [ ] Áp dụng typography scale nhất quán
- [ ] Sử dụng spacing chuẩn: px-4, space-y-6, p-4, gap-3
- [ ] Thêm active:scale cho tất cả button
- [ ] Thêm focus:border-[#ff5722] cho tất cả input
- [ ] Đảm bảo safe-area-inset cho header và tab bar
- [ ] Thêm skeleton loading cho các list
- [ ] Thêm empty state cho các trang trống

---

> **Joysnap Design System v1.0**
>
> Tài liệu này là kim chỉ nam cho việc thiết kế giao diện Joysnap.
> Mọi component mới cần tuân thủ các quy tắc trong tài liệu này.
