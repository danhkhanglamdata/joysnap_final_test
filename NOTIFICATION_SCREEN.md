# Notification Screen Documentation

## Tổng quan
Màn hình Notification hiển thị tất cả thông báo về comment/share từ người dùng khác, được nhóm theo thời gian.

## Đường dẫn
- **Route**: `/notifications`
- **Điều hướng từ**: HomeScreen → Icon Bell (có badge số thông báo chưa đọc)

## Architecture

### 1. NotificationContext
File: `src/contexts/NotificationContext.jsx`

**State Management:**
```javascript
{
  notifications: Array<Notification>,
  unreadCount: number,
  markAsRead: (notificationId) => void,
  markAllAsRead: () => void,
  addNotification: (notification) => void
}
```

**Notification Object Structure:**
```javascript
{
  id: number,
  type: 'comment',
  eventId: number,
  eventTitle: string,
  user: {
    name: string,
    avatar: string (URL)
  },
  message: string,
  timestamp: string (ISO),
  isRead: boolean,
  commentPreview: string
}
```

**Persistence:**
- Lưu vào `localStorage.joysnap_notifications`
- Load khi app khởi động
- Update realtime khi có thay đổi

### 2. NotificationScreen Component
File: `src/components/NotificationScreen.jsx`

**Features:**

#### Nhóm thông báo theo thời gian
- **Hôm nay**: Notifications trong ngày hiện tại
- **Hôm qua**: Notifications của ngày hôm qua
- **Các ngày khác**: Grouped by date (DD/MM/YYYY)

#### Unread Badge
- Badge cam bên trái cho thông báo chưa đọc
- Tự động ẩn khi đã đánh dấu đã đọc

#### Auto Mark as Read
- Khi click vào notification → tự động đánh dấu đã đọc
- Cập nhật localStorage
- Update unread count

#### Empty State
- Hiển thị khi không có thông báo
- Icon bell với message thân thiện
- Design đẹp, consistent với app

#### Navigation
- Click notification → điều hướng đến EventComments
- Pass eventId và eventTitle qua state
- TabBar luôn hiển thị

### 3. HomeScreen Badge Integration
File: `src/components/HomeScreen.jsx`

**Badge trên Icon Bell:**
```jsx
{unreadCount > 0 && (
  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff5722]">
    {unreadCount > 9 ? '9+' : unreadCount}
  </span>
)}
```

**Features:**
- Hiển thị số thông báo chưa đọc (max 9+)
- Màu cam (#ff5722)
- Position absolute trên icon Bell
- Tự động ẩn khi unreadCount = 0

## UI/UX Design

### Header
- Title: "Thông Báo" (center)
- Back button (left)
- White background với border bottom

### Notification Item
```
┌─────────────────────────────────────┐
│ [Orange Bar] [Avatar] [Content]     │
│              User name + action     │
│              Event title            │
│              "Comment preview"      │
│              Timestamp              │
└─────────────────────────────────────┘
```

**Unread vs Read:**
- **Chưa đọc**: Orange bar (1px) bên trái, font bold
- **Đã đọc**: Không có bar, font normal, màu nhạt hơn

### Time Grouping
- Section headers: Uppercase, gray, small font
- "HÔM NAY" / "HÔM QUA" / "DD/MM/YYYY"
- Space giữa các sections

### Empty State
```
     [Bell Icon Illustration]

     Chưa có thông báo

     Bạn sẽ nhận được thông báo khi có người
     chia sẻ khoảnh khắc với bạn
```

## Luồng hoạt động

### User Flow
```
HomeScreen
  ↓ (click Bell icon with badge)
NotificationScreen
  ├─ Hôm nay
  │   ├─ [Unread] Minh Đức đã chia sẻ...
  │   └─ [Unread] Huyền Nê đã chia sẻ...
  ├─ Hôm qua
  │   ├─ [Read] Minh Đức đã chia sẻ...
  │   └─ [Unread] Huyền Nê đã chia sẻ...
  └─ 20/01/2026
      └─ [Read] Minh Đức đã chia sẻ...

  ↓ (click notification)
EventComments (with eventId, eventTitle)
```

### State Flow
```
1. User clicks Bell icon
   → Navigate to /notifications

2. NotificationScreen renders
   → Load notifications from Context
   → Group by time (today/yesterday/older)
   → Render with unread badges

3. User clicks notification
   → markAsRead(notificationId)
   → Update localStorage
   → Update unreadCount
   → Navigate to /event/comments with state

4. User goes back to HomeScreen
   → Badge updated (unreadCount decreased)
```

## Mock Data

**Default Mock Notifications:** 6 notifications
- 2 today (unread)
- 2 yesterday (1 unread, 1 read)
- 2 older (read)

**Mock Users:**
- Minh Đức: https://i.pravatar.cc/150?img=8
- Huyền Nê: https://i.pravatar.cc/150?img=5

**Event References:**
- Event ID: 1 → "Bảo Tàng Lịch Sử 1945"
- Event ID: 2 → "Giải Cứu Thế Giới 2026"
- Event ID: 3 → "Kí Sự Họp Lớp"

## Code Examples

### Access NotificationContext
```javascript
import { useNotifications } from '../hooks/useNotifications';

function MyComponent() {
  const { notifications, unreadCount, markAsRead } = useNotifications();

  // ...
}
```

### Add New Notification
```javascript
const { addNotification } = useNotifications();

addNotification({
  type: 'comment',
  eventId: 5,
  eventTitle: 'Event Name',
  user: {
    name: 'John Doe',
    avatar: 'https://...'
  },
  message: 'đã chia sẻ khoảnh khắc với bạn.',
  commentPreview: 'Comment text here...'
});
```

### Mark as Read
```javascript
const { markAsRead } = useNotifications();

// Mark single notification
markAsRead(notificationId);

// Mark all
markAllAsRead();
```

## Styling Classes

### Colors
- Orange badge: `bg-[#ff5722]`
- Text primary: `text-gray-900`
- Text secondary: `text-gray-600`
- Text muted: `text-gray-400`
- Border: `border-gray-100`

### Spacing
- Padding: `p-3` (notification item)
- Gap: `gap-3` (between elements)
- Margin bottom: `mb-6` (between sections)

### Hover Effects
- `hover:bg-gray-50` (notification item)
- `transition-all` (smooth transitions)

## Integration Points

### Required in App.jsx
```javascript
// 1. Import Provider
import { NotificationProvider } from './contexts/NotificationContext';

// 2. Wrap app
<NotificationProvider>
  {/* ... */}
</NotificationProvider>

// 3. Add route
<Route
  path="/notifications"
  element={
    <NotificationScreen
      onHomeClick={() => navigate('/home')}
      onCreateEvent={() => navigate('/event/create')}
      onScanClick={() => navigate('/scan')}
    />
  }
/>
```

### Required in HomeScreen
```javascript
import { useNotifications } from '../hooks/useNotifications';

// In component:
const { unreadCount } = useNotifications();

// On Bell button:
onClick={() => navigate('/notifications')}

// Badge JSX:
{unreadCount > 0 && (
  <span className="badge">
    {unreadCount > 9 ? '9+' : unreadCount}
  </span>
)}
```

## TODO - Future Features

### Backend Integration
- [ ] API endpoint: `GET /api/notifications`
- [ ] API endpoint: `PATCH /api/notifications/:id/read`
- [ ] WebSocket for real-time notifications
- [ ] Push notifications (PWA)

### UI Enhancements
- [ ] Pull to refresh
- [ ] Infinite scroll for older notifications
- [ ] Filter by type (comment/like/share)
- [ ] Mark all as read button
- [ ] Delete notification swipe action
- [ ] Notification settings page

### Features
- [ ] Like notifications
- [ ] Mention notifications
- [ ] Event invitation notifications
- [ ] System notifications (app updates, etc.)
- [ ] Notification sound/vibration preferences

## Testing Checklist

- [x] Notifications load from localStorage
- [x] Badge shows correct unread count on HomeScreen
- [x] Badge hides when unreadCount = 0
- [x] Click Bell icon → navigate to /notifications
- [x] Notifications grouped by time (today/yesterday/date)
- [x] Unread notifications show orange bar
- [x] Click notification → mark as read
- [x] Click notification → navigate to EventComments
- [x] Empty state shows when no notifications
- [x] TabBar always visible
- [x] Back button works
- [x] Timestamp formatting correct
- [ ] Backend API integration (TODO)
- [ ] Real-time updates (TODO)

## Performance Notes

- LocalStorage read/write operations are synchronous
- Consider IndexedDB for large notification lists (>1000)
- Notification grouping happens on render (client-side)
- No pagination yet (all notifications loaded at once)

## Accessibility

- Semantic HTML (button, header tags)
- Alt text for avatar images
- Readable contrast ratios
- Touch targets >= 44x44px
- Screen reader friendly

## Dependencies

- `react-router-dom`: Navigation
- `lucide-react`: Icons (ChevronLeft)
- `useNotifications` hook: Context access
- TabBar component: Bottom navigation
- localStorage: Data persistence

## File Structure
```
src/
├── contexts/
│   └── NotificationContext.jsx      # State management
├── hooks/
│   └── useNotifications.js          # Custom hook
├── components/
│   ├── NotificationScreen.jsx       # Main screen
│   └── HomeScreen.jsx               # Badge integration
└── App.jsx                           # Route + Provider
```
