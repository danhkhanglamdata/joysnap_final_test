# 🗺️ PROJECT MAP - Architecture Overview

**Purpose:** Bird's eye view of entire project structure for quick navigation and understanding  
**Last Updated:** 2026-02-08

---

## 📁 File Structure

```
joysnap-testapp/
├── src/
│   ├── components/
│   │   ├── Mobile/              [MOBILE APP - 692 lines]
│   │   │   └── MobileApp.jsx    → All mobile routes & navigation
│   │   │
│   │   ├── Desktop/             [DESKTOP APP]
│   │   │   ├── DesktopApp.jsx   → Main routes & providers (164 lines)
│   │   │   ├── DesktopNavbar.jsx
│   │   │   ├── DesktopHome.jsx
│   │   │   ├── DesktopEventDetailPage.jsx
│   │   │   ├── DesktopMyEventDetailPage.jsx
│   │   │   ├── DesktopProfilePage.jsx
│   │   │   ├── DesktopEditProfilePage.jsx
│   │   │   ├── DesktopSettingsPage.jsx
│   │   │   ├── DesktopCreateEventModal.jsx
│   │   │   ├── DesktopCreateComment.jsx
│   │   │   │
│   │   │   ├── Auth/            [4 files]
│   │   │   │   ├── DesktopLogin.jsx
│   │   │   │   ├── DesktopRegister*.jsx (3 steps)
│   │   │   │   └── DesktopForgotPassword.jsx
│   │   │   │
│   │   │   └── Guest/           [3 files]
│   │   │       ├── DesktopGuestLayout.jsx
│   │   │       ├── DesktopGuestHome.jsx
│   │   │       └── DesktopGuestEventDetail.jsx
│   │   │
│   │   ├── Event/               [11 files - SHARED LOGIC]
│   │   │   ├── CreateEvent.jsx       → Mobile only
│   │   │   ├── EventCard.jsx         → Shared
│   │   │   ├── EventComments.jsx     → Shared
│   │   │   ├── EventDetail.jsx       → Mobile only
│   │   │   ├── ThanksCard.jsx        → Mobile only
│   │   │   └── [6 more...]
│   │   │
│   │   ├── Profile/             [8 files - MOBILE ONLY]
│   │   │   ├── ProfileScreen.jsx
│   │   │   ├── EditProfileScreen.jsx
│   │   │   ├── SettingsScreen.jsx
│   │   │   └── [5 more...]
│   │   │
│   │   ├── Notification/        [3 files - MOBILE ONLY]
│   │   │   ├── NotificationList.jsx
│   │   │   ├── NotificationItem.jsx
│   │   │   └── NotificationBadge.jsx
│   │   │
│   │   └── Common/              [20+ files - UI COMPONENTS]
│   │       ├── TabBar.jsx            → Mobile navigation
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── Modal.jsx
│   │       └── [16+ more...]
│   │
│   ├── contexts/                [STATE MANAGEMENT]
│   │   ├── AuthContext.jsx      → User authentication
│   │   ├── EventContext.jsx     → Event CRUD
│   │   ├── UIContext.jsx        → Modals, toasts
│   │   └── NotificationContext.jsx
│   │
│   ├── hooks/                   [BUSINESS LOGIC]
│   │   ├── useAuth.js           → Auth operations
│   │   ├── useEvents.js         → Event operations
│   │   ├── useCreateEvent.js    → Create event flow
│   │   ├── useShareComment.js   → Comment sharing
│   │   └── useUI.js             → UI state
│   │
│   ├── data/                    [MOCK DATA]
│   │   ├── mockEvents.js
│   │   └── mockComments.js
│   │
│   └── App.jsx                  → Platform detection (Mobile vs Desktop)
│
├── public/
│   └── logo/
│       └── default-avatar.png
│
└── [Config files]
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

---

## 🔗 Component Relationships

### Desktop App Flow

```
DesktopApp.jsx (Root)
├── Providers Wrapper
│   ├── AuthProvider
│   ├── EventProvider
│   ├── UIProvider
│   └── NotificationProvider
│
└── Routes
    ├── /login → DesktopLogin
    ├── /register/:step → DesktopRegisterWrapper
    ├── / → DesktopLayout
    │   ├── DesktopNavbar
    │   └── DesktopHome
    ├── /profile → DesktopProfilePage
    │   └── Modals: DesktopCreateEventModal
    ├── /profile/edit → DesktopEditProfilePage
    ├── /settings → DesktopSettingsPage
    ├── /event/:id → DesktopEventDetailPage
    ├── /event/my/:id → DesktopMyEventDetailPage
    └── /guest/* → DesktopGuestLayout
        ├── /guest → DesktopGuestHome
        └── /guest/event/:id → DesktopEventDetailPage
```

### Mobile App Flow

```
MobileApp.jsx (Root)
├── Same Providers
└── Routes
    ├── /login → Login
    ├── /register → Register
    ├── /home → HomeScreen
    ├── /profile → ProfileScreen
    ├── /notifications → NotificationList
    └── /event/:id → EventDetail
```

---

## 🔄 Data Flow

### Authentication Flow

```
User Action → useAuth Hook → AuthContext → localStorage
                                ↓
                          Update user state
                                ↓
                    Trigger re-render in all consumers
```

### Event Creation Flow

```
User fills form → useCreateEvent Hook
                        ↓
                  Validate inputs
                        ↓
                  EventContext.createEvent()
                        ↓
                  Save to localStorage
                        ↓
                  Navigate to event detail
```

### Comment Flow

```
User writes comment → useShareComment Hook
                            ↓
                    Validate (text, images)
                            ↓
                    EventContext.addComment()
                            ↓
                    Update event in localStorage
                            ↓
                    Show toast confirmation
```

---

## 🧩 Shared Components (Mobile ↔ Desktop)

### Fully Shared:
- ✅ `EventCard.jsx` - Same logic, different styling
- ✅ `EventComments.jsx` - Comment display logic
- ✅ All Context providers
- ✅ All Custom hooks

### Adapted (Separate files):
- 🔄 Home → `HomeScreen.jsx` (Mobile) vs `DesktopHome.jsx`
- 🔄 Profile → `ProfileScreen.jsx` (Mobile) vs `DesktopProfilePage.jsx`
- 🔄 Event Detail → `EventDetail.jsx` (Mobile) vs `DesktopEventDetailPage.jsx`
- 🔄 Create Event → `CreateEvent.jsx` (Mobile) vs `DesktopCreateEventModal.jsx`

### Mobile Only (Not ported yet):
- ❌ `ThanksCard.jsx`
- ❌ `NotificationList.jsx`
- ❌ Some Profile sub-screens

---

## 📦 Dependencies Map

### Critical Dependencies:

**DesktopNavbar depends on:**
- `useAuth` → User info, logout
- `useUI` → Toast notifications
- `useNavigate` → Routing

**DesktopEventDetailPage depends on:**
- `useAuth` → Check if user is logged in
- `useEvents` → Fetch event data
- `DesktopCreateComment` → Comment section
- `EventComments` → Display comments

**DesktopProfilePage depends on:**
- `useAuth` → User data
- `DesktopCreateEventModal` → Create event popup
- Mock data: `MOCK_MY_EVENTS`

---

## 🚨 Common Pitfalls by Area

### Desktop/
⚠️ **Don't import TabBar** - Desktop uses DesktopNavbar  
⚠️ **Check showNavbar prop** - Guest routes don't show navbar  
⚠️ **Modal vs Page** - Know when to use which

### Event/
⚠️ **Mobile-specific UI** - Some components have platform-specific styling  
⚠️ **Image handling** - Check `{images.length > 0 && ...}` pattern

### Contexts/
⚠️ **Provider order matters** - AuthProvider must wrap others  
⚠️ **localStorage sync** - Always update context AND localStorage together

### Hooks/
⚠️ **Dependency arrays** - Must include all used variables  
⚠️ **Cleanup functions** - Use in useEffect for subscriptions

---

## 🎯 Quick File Finder

**Need to:**

| Task | File to Edit | Related Files |
|------|-------------|---------------|
| Add new Desktop route | `Desktop/DesktopApp.jsx` | New component file |
| Add new Mobile route | `Mobile/MobileApp.jsx` | New component file |
| Modify auth logic | `contexts/AuthContext.jsx` | `hooks/useAuth.js` |
| Change event data structure | `contexts/EventContext.jsx` | All event components |
| Add UI component | `Common/[Component].jsx` | Import where needed |
| Change global styles | `index.css` or Tailwind config | - |
| Mock data for testing | `data/mockEvents.js` | - |

---

## 📐 Architecture Decisions

### Why separate Desktop/ and Mobile/?
- Different navigation patterns (Navbar vs TabBar)
- Different layouts (Grid vs Vertical scroll)
- Easier to maintain platform-specific code

### Why shared Event/ folder?
- Business logic is same (create, read, update, delete)
- Avoid duplication
- Single source of truth for event operations

### Why Context instead of Redux?
- Simpler for this project size
- Built-in React feature
- Easier to reason about data flow

### Why localStorage instead of API?
- Prototype/demo phase
- No backend yet
- Easy to migrate to API later (change only Context files)

---

## 🔧 Maintenance Guide

### When adding new feature:

1. **Check Mobile/** - Does Mobile version exist?
2. **Reuse hooks** - Don't duplicate business logic
3. **Follow patterns** - Use existing templates from PLAYBOOK
4. **Update this map** - Add new files to structure above

### When refactoring:

1. **Check dependencies** - What breaks if I change this?
2. **Update both platforms** - Mobile + Desktop if shared logic
3. **Test thoroughly** - Use TESTING_PROTOCOL

### When debugging:

1. **Check Context providers** - Are they in correct order?
2. **Check useEffect deps** - Missing dependencies?
3. **Check localStorage** - Is data persisting correctly?
4. **Check routing** - Correct path? Parameters passed?

---

## 📍 Quick Navigation Commands

**View file structure:**
```bash
list_dir c:\joysnap-testapp\src\components\Desktop
```

**Find component:**
```bash
find_by_name SearchDirectory:"c:\joysnap-testapp\src" Pattern:"DesktopEventDetail*"
```

**Search for usage:**
```bash
grep_search SearchPath:"c:\joysnap-testapp\src" Query:"useAuth"
```

---

**Last Updated:** 2026-02-08  
**Maintained By:** Development Assistant  
**Update Frequency:** After major structural changes
