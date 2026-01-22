# Settings Screen Documentation

## Tổng quan
Màn hình Settings được thiết kế theo UI/UX hiện đại với danh sách các button cùng style.

## Đường dẫn
- **Route**: `/settings`
- **Điều hướng từ**: ProfileScreen → Button Settings (icon bánh răng)

## Components

### SettingsScreen
File: `src/components/SettingsScreen.jsx`

**Features:**
1. **Header**: Tiêu đề "Settings" với nút back
2. **User Profile Button**: Hiển thị avatar, tên, username (điều hướng đến `/profile`)
3. **Settings Buttons**:
   - Đặt Lại Mật Khẩu
   - Language
   - Terms Of Service
   - User Policy
   - Feedback
4. **Logout Button**: Nút màu cam ở cuối

### SettingButton Component
Component tái sử dụng cho các button trong list.

**Props:**
- `onClick`: Function - Handler khi click
- `icon`: ReactNode - Icon hoặc image component
- `title`: String - Tiêu đề chính
- `subtitle`: String - Subtitle (optional, cho user profile)
- `hasChevron`: Boolean - Hiển thị mũi tên phải (default: true)

## Styling
- Background trắng (`bg-white`)
- Border giữa header và content (`border-gray-100`)
- Buttons với hover effect (`hover:bg-gray-50`)
- Logout button màu cam (`bg-[#ff5722]`)
- Responsive với padding safe area

## Luồng điều hướng

```
ProfileScreen (click Settings icon)
    ↓
SettingsScreen
    ↓
    ├─→ User Profile Button → ProfileScreen
    ├─→ Đặt Lại Mật Khẩu → (TODO: chưa implement)
    ├─→ Language → (TODO: chưa implement)
    ├─→ Terms Of Service → (TODO: chưa implement)
    ├─→ User Policy → (TODO: chưa implement)
    ├─→ Feedback → (TODO: chưa implement)
    └─→ Đăng Xuất → WelcomeScreen (sau confirm)
```

## Tích hợp với AuthContext

**Logout Flow:**
1. User click "Đăng Xuất"
2. Hiện confirm dialog: "Bạn có chắc muốn đăng xuất?"
3. Nếu confirm:
   - Gọi `logout()` từ AuthContext
   - Clear localStorage (`joysnap_user`)
   - Redirect đến `/welcome` với `replace: true`

## Screenshots Reference
- Header: Simple với back button và title center
- Buttons: Uniform style, icon bên trái, chevron bên phải
- User button: Avatar tròn, tên + username
- Logout: Full width, màu cam nổi bật

## TODO - Features chưa implement
- [ ] Reset Password Screen
- [ ] Language Selection Screen
- [ ] Terms of Service WebView/Modal
- [ ] User Policy WebView/Modal
- [ ] Feedback Form Screen
- [ ] Backend API integration cho logout
- [ ] Toast notification khi logout thành công

## Testing Checklist
- [x] Điều hướng từ ProfileScreen
- [x] Back button hoạt động
- [x] User Profile button điều hướng về Profile
- [x] Logout confirm dialog
- [x] Logout thành công redirect về Welcome
- [x] localStorage cleared sau logout
- [ ] Các button khác (chờ implement screen)

## Code Example

### Sử dụng trong ProfileScreen
```jsx
<button
    onClick={() => navigate('/settings')}
    className="w-10 h-10 rounded-full bg-gray-100..."
>
    <Settings className="w-5 h-5 text-gray-900" />
</button>
```

### Route trong App.jsx
```jsx
<Route
    path="/settings"
    element={<SettingsScreen />}
/>
```

### Custom SettingButton
```jsx
<SettingButton
    onClick={handleClick}
    icon={<Lock className="w-5 h-5 text-gray-700" />}
    title="Đặt Lại Mật Khẩu"
    hasChevron
/>
```

## Dependencies
- `react-router-dom`: Điều hướng
- `lucide-react`: Icons
- `useAuth` hook: Logout functionality
- AuthContext: User data và logout method

## Notes
- Tất cả buttons (trừ User Profile và Logout) hiện tại show alert "đang được phát triển"
- Design matching với các screen khác trong app (consistent UI)
- Safe area insets được handle cho iOS notch
- Responsive cho tất cả screen sizes
