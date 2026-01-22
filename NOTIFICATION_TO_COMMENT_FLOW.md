# Notification to Comment Detail Flow

## Tổng quan
Luồng điều hướng từ Notification Screen đến Comment Detail View để xem chi tiết comment cụ thể.

## Architecture Flow

```
HomeScreen (Bell Icon with Badge)
    ↓ Click Bell
NotificationScreen
    ↓ Click Notification Item
EventComments (with commentId in state)
    ↓ Auto-open CommentDetailView
CommentDetailView (Full screen lightbox with swipe)
```

## Implementation Details

### 1. NotificationContext Update

**File:** `src/contexts/NotificationContext.jsx`

**Added `commentId` field** to each notification object:
```javascript
{
  id: 1,
  type: 'comment',
  eventId: 1,
  eventTitle: 'Bảo Tàng Lịch Sử 1945',
  commentId: 1, // ← NEW: ID của comment trong MOCK_COMMENTS
  user: { ... },
  message: 'đã chia sẻ khoảnh khắc với bạn.',
  timestamp: '...',
  isRead: false,
  commentPreview: '...'
}
```

**Purpose:**
- Map notification to specific comment in EventComments
- Allow direct navigation to exact comment

### 2. NotificationScreen Navigation

**File:** `src/components/NotificationScreen.jsx`

**Updated `handleNotificationClick`:**
```javascript
const handleNotificationClick = (notification) => {
  // Mark as read
  if (!notification.isRead) {
    markAsRead(notification.id);
  }

  // Navigate with commentId
  navigate('/event/comments', {
    state: {
      eventId: notification.eventId,
      eventTitle: notification.eventTitle,
      commentId: notification.commentId, // ← Pass to EventComments
      fromNotification: true // ← Flag for auto-open
    }
  });
};
```

**What happens:**
1. Mark notification as read (update unreadCount)
2. Navigate to `/event/comments`
3. Pass `commentId` and `fromNotification` flag via state
4. EventComments will auto-open CommentDetailView

### 3. EventComments Auto-Open Logic

**File:** `src/components/EventComments.jsx`

**Added imports:**
```javascript
import { useLocation } from 'react-router-dom';
```

**Added auto-open effect:**
```javascript
const EventComments = ({ onBack }) => {
  const location = useLocation();
  const [selectedComment, setSelectedComment] = useState(null);

  // Auto-open comment detail view if commentId provided
  useEffect(() => {
    const { commentId, fromNotification } = location.state || {};

    if (fromNotification && commentId) {
      // Find comment by ID
      const comment = MOCK_COMMENTS.find(c => c.id === commentId);
      if (comment) {
        // Small delay to ensure UI is ready
        setTimeout(() => {
          setSelectedComment(comment);
        }, 100);
      }
    }
  }, [location]);

  // ... rest of component
};
```

**How it works:**
1. Check if `fromNotification` flag is true
2. Find comment by `commentId` in MOCK_COMMENTS
3. Wait 100ms for UI to render
4. Set `selectedComment` to trigger CommentDetailView
5. User sees full-screen comment detail immediately

### 4. Route Addition

**File:** `src/App.jsx`

**Added EventComments import:**
```javascript
import EventComments from './components/EventComments';
```

**Added route:**
```javascript
<Route
  path="/event/comments"
  element={
    <EventComments
      onBack={() => navigate(-1)}
    />
  }
/>
```

## User Experience Flow

### Step-by-Step:

1. **HomeScreen**
   - User sees Bell icon with orange badge "3"
   - Badge indicates 3 unread notifications

2. **Click Bell**
   - Navigate to `/notifications`
   - See NotificationScreen with grouped notifications
   - Today: 2 unread (orange bars)
   - Yesterday: 1 unread, 1 read

3. **Click Notification**
   - Example: "Minh Đức đã chia sẻ khoảnh khắc với bạn."
   - Notification marked as read instantly
   - Navigate to `/event/comments`

4. **EventComments Loads**
   - Shows masonry grid of all comments
   - Automatically finds comment with ID = 1
   - Opens CommentDetailView full screen

5. **CommentDetailView**
   - Full-screen black background
   - Shows comment media (if any)
   - Shows user name, timestamp, content
   - Can swipe left/right to see other comments
   - Can press back to close detail view

6. **Back Navigation**
   - Close detail view → EventComments masonry grid
   - Back again → NotificationScreen
   - Badge now shows "2" (decreased by 1)

## Mock Data Mapping

**Notification commentId → EventComments MOCK_COMMENTS id:**

| Notification ID | Comment ID | Event | Comment Preview |
|-----------------|------------|-------|-----------------|
| 1 | 1 | Bảo Tàng Lịch Sử 1945 | "Sự kiện thật ý nghĩa..." |
| 2 | 3 | Giải Cứu Thế Giới 2026 | "Tuyệt vời quá!" |
| 3 | 5 | Bảo Tàng Lịch Sử 1945 | "Kỷ niệm đẹp!" |
| 4 | 7 | Kí Sự Họp Lớp | "Nhớ mãi khoảng thời gian..." |
| 5 | 2 | Giải Cứu Thế Giới 2026 | "Sự kiện ý nghĩa!" |
| 6 | 11 | Kí Sự Họp Lớp | "Thật tuyệt vời!" |

## Features

### ✅ Implemented
- Click notification → Auto-open specific comment
- Mark notification as read on click
- Smooth transition with 100ms delay
- Full CommentDetailView integration
- Swipe between comments from detail view
- Back navigation restores masonry grid
- Badge count updates in real-time

### 🔮 Future Enhancements
- Deep linking: `/event/comments?commentId=5`
- Scroll to comment in masonry grid (without opening detail)
- Highlight comment briefly after closing detail view
- Animation transition from notification → comment
- Backend API integration for real comments
- Push notifications → Direct to comment

## Code Examples

### Add Notification with commentId
```javascript
import { useNotifications } from '../hooks/useNotifications';

const { addNotification } = useNotifications();

// When user posts a comment
addNotification({
  type: 'comment',
  eventId: eventId,
  eventTitle: 'Event Name',
  commentId: newComment.id, // ID of newly created comment
  user: {
    name: commenterName,
    avatar: commenterAvatar
  },
  message: 'đã chia sẻ khoảnh khắc với bạn.',
  commentPreview: newComment.content
});
```

### Navigate to Specific Comment Programmatically
```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Direct navigation to comment
navigate('/event/comments', {
  state: {
    eventId: 5,
    eventTitle: 'My Event',
    commentId: 12,
    fromNotification: true
  }
});
```

## Testing Checklist

- [x] Click notification → Navigate to EventComments
- [x] CommentDetailView opens automatically
- [x] Correct comment displayed (match commentId)
- [x] Can swipe to next/previous comments
- [x] Back button closes detail view
- [x] Back again returns to NotificationScreen
- [x] Notification marked as read
- [x] Badge count decreases
- [x] 100ms delay prevents flicker
- [ ] Backend integration (TODO)
- [ ] Deep linking (TODO)

## Performance Notes

- **100ms delay**: Prevents CommentDetailView from rendering before EventComments masonry grid
- **useEffect dependency**: `[location]` ensures effect runs only when navigation state changes
- **findIndex**: O(n) lookup for comment by ID - acceptable for mock data (<100 comments)
- **Future**: Index comments by ID in a Map for O(1) lookup with large datasets

## Accessibility

- Semantic navigation flow
- Keyboard navigation in CommentDetailView (Arrow keys, Escape)
- Screen reader announces comment count
- Touch-friendly swipe gestures
- Safe area insets respected

## Related Files

```
src/
├── contexts/
│   └── NotificationContext.jsx      # Added commentId field
├── components/
│   ├── NotificationScreen.jsx       # Navigate with commentId
│   ├── EventComments.jsx            # Auto-open logic
│   └── CommentDetailView.jsx        # Full-screen viewer
└── App.jsx                           # Added /event/comments route
```

## Backend Integration Notes

When connecting to real API:

1. **Notification Object:**
```javascript
{
  id: string,
  type: 'comment',
  eventId: string,
  commentId: string, // ← Must match comment._id from database
  user: { ... },
  createdAt: timestamp
}
```

2. **API Endpoints:**
```
GET  /api/events/:eventId/comments          # Get all comments
GET  /api/events/:eventId/comments/:commentId  # Get specific comment
POST /api/notifications                     # Create notification
PATCH /api/notifications/:id/read           # Mark as read
```

3. **Real-time Updates:**
- WebSocket: Listen for new comments → Create notification
- Push API: Send push notification when offline
- Badge: Update count based on server response

## Troubleshooting

### Issue: CommentDetailView doesn't open
**Solution:** Check that:
1. `commentId` exists in location.state
2. `fromNotification` flag is true
3. Comment with matching ID exists in MOCK_COMMENTS
4. 100ms delay is sufficient (increase if needed)

### Issue: Wrong comment displayed
**Solution:** Verify:
1. Notification `commentId` matches comment `id` exactly
2. Comment IDs are unique
3. No duplicate IDs in MOCK_COMMENTS

### Issue: Back navigation stuck
**Solution:** Ensure:
1. `onBack={() => navigate(-1)}` is passed correctly
2. React Router history stack is intact
3. No nested routes interfering

## Summary

The notification-to-comment flow provides seamless navigation from notification list to specific comment detail view. Users can:
- See notification preview in list
- Click to jump directly to full comment
- Swipe through related comments
- Navigate back naturally
- Track read/unread status

This creates an intuitive, mobile-first experience similar to popular social apps.
