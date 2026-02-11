# 🧠 DESKTOP DEVELOPMENT PLAYBOOK

**Version:** 1.0
**Last Updated:** 2026-02-08

---

## 🎯 CODING PRINCIPLES (CRITICAL)

**User Requirements for ALL Code:**

1. **Clean & Simple**
   - Ưu tiên giải pháp đơn giản nhất
   - Tránh over-engineering
   - Nếu có 2 cách: chọn cách ngắn gọn hơn

2. **Easy to Maintain**
   - Code phải dễ đọc, dễ hiểu
   - Comment chỉ khi cần thiết (code tự explain)
   - Consistent naming conventions

3. **Easy to Modify**
   - Tách logic thành functions nhỏ
   - Tránh repetition (DRY principle)
   - Reusable components

4. **Avoid Complex Code**
   - ❌ Không nested quá sâu
   - ❌ Không function quá dài (> 50 lines)
   - ❌ Không logic phức tạp không cần thiết
   - ✅ Keep it simple, stupid (KISS)

**Examples:**

```javascript
// ❌ BAD: Complex, hard to read
const x = a ? (b ? (c ? d : e) : f) : g;

// ✅ GOOD: Simple, clear
let result;
if (!a) result = g;
else if (!b) result = f;
else if (!c) result = e;
else result = d;

// Or even better: Extract to function with clear name
const result = getStatusBasedOnConditions(a, b, c);
```

---

## 📁 PROJECT STRUCTURE MAP

```
src/
├── components/
│   ├── Mobile/
│   │   └── MobileApp.jsx (692 lines - All mobile routes)
│   ├── Desktop/
│   │   ├── DesktopApp.jsx (Routes + Layout)
│   │   ├── Auth/ (4 files) - Login, Register, ForgotPassword
│   │   ├── Guest/ (3 files) - GuestLayout, GuestHome, GuestEventDetail
│   │   └── [Feature Components] - CreateEvent, EventDetail, etc.
│   ├── Event/ (11 files) - SHARED logic between Mobile/Desktop
│   ├── Profile/ (8 files) - Mobile only
│   ├── Notification/ (3 files) - Mobile only
│   └── Common/ (20+ files) - Reusable UI components
├── contexts/ - AuthContext, EventContext, UIContext
├── hooks/ - useAuth, useEvents, useCreateEvent, useShareComment
└── data/ - mockEvents, mockComments
```

---

## 🎯 PORT MOBILE → DESKTOP: DECISION TREE

```
Bắt đầu với Mobile component X
    ↓
1. Component này là gì?
    ├─ Full-Screen Page? 
    │   ├─ Profile/Settings → Desktop Modal (centered, max-w-2xl)
    │   ├─ Event Detail → Desktop Page (with Navbar)
    │   └─ Auth → Desktop Full Page (split-screen layout)
    │
    ├─ Form/Input Screen?
    │   ├─ Simple form → Desktop Modal
    │   ├─ Multi-step → Keep multi-step, adapt UI to 2-column
    │   └─ Comment/Share → Desktop Inline (trong EventDetail)
    │
    └─ List/Feed?
        ├─ Vertical list → Desktop 3-column Masonry
        ├─ Cards → Desktop Grid (2-3 columns)
        └─ Notifications → Desktop Dropdown + Modal

2. Layout strategy?
    ├─ Has TabBar? → Remove, use Navbar
    ├─ Full-width mobile? → Max-width container (max-w-4xl)
    └─ Stacked vertically? → 2-column grid

3. Navigation?
    ├─ Slide-up animation → Fade-in Modal
    ├─ Push route → Modal (keep same route but in modal)
    └─ Back button → Close modal hoặc navigate back
```

---

## 📋 CHECKLIST: Porting Any Mobile Feature

### **Phase 1: Analysis (5-10 phút)**
```
[ ] Đọc Mobile component (tên: [Component].jsx)
[ ] Xác định:
    [ ] Component type: Page | Form | List | Detail
    [ ] Dependencies: Hooks nào? Context nào?
    [ ] Routes: Path gì? Params gì?
    [ ] Props: Nhận props gì từ parent?
[ ] Check trong Event/ folder có logic reuse được không
```

### **Phase 2: Create Desktop Component (15-30 phút)**
```
[ ] Tạo file: DesktopXXX.jsx (trong /Desktop hoặc /Desktop/[Subfolder])
[ ] Copy logic từ Mobile:
    [ ] All hooks (useAuth, useEvents, useState, etc.)
    [ ] Business logic (validate, submit, transform data)
    [ ] API calls (giữ nguyên 100%)
[ ] Adapt UI:
    [ ] Remove: TabBar imports
    [ ] Add: Desktop layout wrapper (Modal or Page)
    [ ] Update: className với Tailwind cho Desktop
    [ ] Resize: Images, spacing, font-size phù hợp Desktop
```

### **Phase 3: Routing & Integration (10 phút)**
```
[ ] Thêm route trong DesktopApp.jsx
[ ] Import component mới
[ ] Test navigation flow
[ ] Kiểm tra props passing
```

### **Phase 4: Testing & Polish (10-15 phút)**
```
[ ] Test UI trên nhiều screen size
[ ] Test tất cả interactions (click, hover, input)
[ ] Kiểm tra responsive breakpoints
[ ] Add hover states (desktop-specific)
```

---

## 🔧 CODE TEMPLATES

### **Template 1: Simple Desktop Modal Component**
```javascript
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useXXX } from '../../hooks/useXXX';

const DesktopXXXModal = ({ isOpen, onClose, ...props }) => {
    if (!isOpen) return null;

    // ✅ COPY từ Mobile: All hooks & logic
    const { data, handleSubmit } = useXXX();

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b">
                    <h2 className="text-xl font-bold">Title</h2>
                    <button onClick={onClose}>
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content - ADAPT từ Mobile */}
                <div className="p-6">
                    {/* Your form/content here */}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t bg-gray-50 flex gap-3 justify-end">
                    <button onClick={onClose}>Hủy</button>
                    <button onClick={handleSubmit}>Lưu</button>
                </div>
            </div>
        </div>
    );
};

export default DesktopXXXModal;
```

### **Template 2: Desktop Page with Navbar**
```javascript
import React from 'react';
import DesktopNavbar from './DesktopNavbar';
import { useXXX } from '../../hooks/useXXX';

const DesktopXXXPage = ({ showNavbar = true }) => {
    // ✅ COPY logic từ Mobile
    const { data } = useXXX();

    return (
        <div className="min-h-screen bg-[#faf9f9]">
            {showNavbar && <DesktopNavbar />}
            
            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* ADAPT UI từ Mobile */}
            </main>
        </div>
    );
};

export default DesktopXXXPage;
```

### **Template 3: Reuse Event/ Logic**
```javascript
// Mobile: Event/CreateEvent.jsx
import { useCreateEvent } from '../../hooks/useCreateEvent';

// Desktop: Copy hook usage EXACTLY
const { 
    title, setTitle,
    handleSubmit 
} = useCreateEvent(onSuccess, onCancel);

// ✅ Logic giống 100%
// ❌ KHÔNG copy UI, chỉ copy business logic
```

---

## ⚠️ COMMON MISTAKES & FIXES

### **Mistake 1: Copy cả TabBar**
```javascript
// ❌ SAI
import TabBar from '../Common/TabBar';
return (
    <div>
        {content}
        <TabBar /> {/* Desktop KHÔNG cần */}
    </div>
);

// ✅ ĐÚNG
// Desktop dùng DesktopNavbar thay thế
return (
    <div>
        <DesktopNavbar />
        {content}
    </div>
);
```

### **Mistake 2: Duplicate Logic thay vì Reuse**
```javascript
// ❌ SAI - Copy paste logic validation
const validateEmail = (email) => { ... }

// ✅ ĐÚNG - Reuse hook
import { useAuth } from '../../hooks/useAuth';
const { validateEmail } = useAuth();
```

### **Mistake 3: Route bị conflict**
```javascript
// ❌ SAI - Desktop route trùng Mobile
<Route path="/event/create" element={<DesktopCreate />} />

// ✅ ĐÚNG - Tách riêng hoặc dùng layout wrapper
<Route path="/" element={<DesktopLayout />}>
    <Route path="event/create" element={<DesktopCreate />} />
</Route>
```

---

## 🎨 UI ADAPTATION RULES

### Mobile → Desktop Size Mapping

| Element | Mobile | Desktop | Rule |
|---------|--------|---------|------|
| Modal width | `w-full` | `max-w-2xl` ~ `max-w-4xl` | Centered |
| Font size | `text-base` | `text-base` ~ `text-lg` | Same or +1 |
| Padding | `p-4` | `p-6` ~ `p-8` | +2 levels |
| Image height | `h-[400px]` | `h-[500px]` | +100px |
| Button | `py-3` | `py-3.5` ~ `py-4` | +0.5 |
| Columns | 1 column | 2-3 columns | Grid/Masonry |

### Animation Changes
```javascript
// Mobile: Slide up
<motion.div initial={{ y: 100 }} animate={{ y: 0 }}>

// Desktop: Fade + Scale
<motion.div 
    initial={{ opacity: 0, scale: 0.95 }} 
    animate={{ opacity: 1, scale: 1 }}
>
```

---

## 🚀 QUICK START: Implement New Feature

### Example: "Add Profile Screen"

**1. Scan (30 seconds)**
```bash
# Đọc Mobile component
View: src/components/Profile/ProfileScreen.jsx
Note: Uses useAuth, has tabs, full-screen layout
```

**2. Decide (10 seconds)**
```
✓ Type: Profile Page
✓ Desktop approach: Modal (accessed from Navbar dropdown)
✓ Reuse: useAuth hook, profile data structure
✓ Adapt: Tabs → Sidebar, Full-screen → Modal
```

**3. Create (20 minutes)**
```javascript
// File: src/components/Desktop/DesktopProfileModal.jsx
// Copy all hooks from ProfileScreen.jsx
// Change layout from <TabLayout> to <Modal with Sidebar>
// Update styling for Desktop
```

**4. Route (2 minutes)**
```javascript
// DesktopApp.jsx
import DesktopProfileModal from './DesktopProfileModal';

// Add to component state
const [showProfile, setShowProfile] = useState(false);

// Trigger from Navbar
<DesktopNavbar onProfileClick={() => setShowProfile(true)} />
```

**5. Done ✅**

---

## 📊 FEATURE PORTING TIME ESTIMATES

| Feature Type | Analysis | Code | Test | Total |
|--------------|----------|------|------|-------|
| Simple Form (Login, Settings) | 5 min | 20 min | 10 min | **35 min** |
| Detail Page (Profile, Event) | 10 min | 30 min | 15 min | **55 min** |
| List View (Notifications) | 10 min | 25 min | 10 min | **45 min** |
| Complex Flow (Create Event) | 15 min | 45 min | 20 min | **80 min** |

---

## 🧩 REUSABLE PATTERNS

### Pattern A: "Modal Trigger from Navbar"
```javascript
// 1. Add state in parent
const [showModal, setShowModal] = useState(false);

// 2. Pass to Navbar
<DesktopNavbar onXClick={() => setShowModal(true)} />

// 3. Render modal
<DesktopXModal 
    isOpen={showModal} 
    onClose={() => setShowModal(false)} 
/>
```

### Pattern B: "Masonry Layout for Comments"
```javascript
// Reuse từ DesktopEventDetailPage
const columns = useMemo(() => {
    const cols = Array.from({ length: 3 }, () => []);
    items.forEach((item, i) => {
        cols[i % 3].push(item);
    });
    return cols;
}, [items]);

return (
    <div className="grid grid-cols-3 gap-4">
        {columns.map((col, i) => (
            <div key={i} className="flex flex-col gap-4">
                {col.map(item => <Card key={item.id} {...item} />)}
            </div>
        ))}
    </div>
);
```

---

## 🎓 LEARNING LOG

### Lesson 1: Auth State Management
**Học từ:** Guest vs User detection
**Key Insight:** 
- Dùng `AuthContext.user` để check login status
- Nhưng cần `isLoading` để tránh flash of wrong content
- Best practice: `if (isLoading) return <Spinner />`

### Lesson 2: Event Image Handling
**Học từ:** Event without images
**Key Insight:**
- Không hiển thị "Không có hình ảnh" placeholder
- Thay vào đó: Ẩn section `{images.length > 0 && <ImgSection />}`
- Push content lên trên ngay lập tức

### Lesson 3: Thanks Card Flow
**Học từ:** 3-step modal flow
**Key Insight:**
- State management: `step` variable to control flow
- Each step = full modal replacement (không stack)
- Pass `eventData` between steps via parent state

### Lesson 4: Profile Page Layout (NEW ✨)
**Học từ:** DesktopProfilePage implementation
**Key Insights:**
- **2-column pattern works perfectly** for Profile pages
  - Left: Sticky sidebar with user info (col-span-4)
  - Right: Scrollable content (col-span-8)
- **~~Stats summary is Desktop-exclusive enhancement~~** ❌ **USER FEEDBACK: BỎ STATS**
  - User không muốn hiển thị stats (chưa cần thiết)
  - Keep sidebar simple: Avatar + Name + Buttons only
- **Event grid: 2 columns optimal** (không phải 3)
  - Mobile: 1 column vertical list
  - Desktop: 2 columns grid với gap-5
  - Cards lớn hơn Mobile (h-[180px] vs h-[120px])
- **Avatar upload logic 100% reusable**
  - Copy exact validation, base64 conversion
  - Chỉ thay đổi UI size (w-32 h-32 vs w-16 h-16)
- **Navigation: Use state + props for modals**
  - "Tạo sự kiện mới" button → Open DesktopCreateEventModal
  - Pass showModal state from parent
  - Click event card → Navigate to My Event Detail (host view)

**Time taken:** ~25 minutes (Analysis 5 min + Code 15 min + Route 5 min)

### Lesson 5: Host vs Guest Event Detail (NEW ✨)
**User Requirements:**
- **My Event Detail (Host view)** ≠ Regular Event Detail
  - Host sees ALL comments (no anonymous mode)
  - Host's comments are ALWAYS public (no visibility toggle)
  - Display stats: Participants count, Comments count
  - Stats position: Inline with Category, Date, Author info
- **Comment creation differences:**
  - Guest/User view: Has Anonymous checkbox, Visibility settings
  - Host view: NO anonymous, NO visibility (always public)
- **Navigation pattern:**
  - From Profile → Click event → My Event Detail (route: `/event/my/:eventId`)
  - From Home → Click event → Regular Event Detail (route: `/event/:eventId`)


### Lesson 6: CRITICAL - Copy Exact Format (MISTAKES & LEARNINGS) ⚠️

**❌ SAI LẦM ĐÃ MẮC PHẢI:**

**Khi tạo My Event Detail Page lần 1:**
1. **Sai:** Tự ý dùng grid layout thay vì flex layout
   - User nói: "giống mẫu của DesktopEventDetailPage"
   - Tôi đã tạo: `grid grid-cols-2 sm:grid-cols-4 gap-4`
   - Đúng phải: `flex flex-wrap items-center gap-x-8 gap-y-4`

2. **Sai:** Thêm Host Badge không được yêu cầu
   - Tôi tự ý thêm: "Bạn là chủ sự kiện này. Tất cả bình luận..."
   - User feedback: "Không cần ghi chú này"

3. **Sai:** Thêm heading "Tất cả bình luận"
   - Tôi tự ý thêm `<h2>Tất cả bình luận ({comments.length})</h2>`
   - User feedback: "Bỏ đi dòng chữ tất cả bình luận"

4. **Sai:** Không xem kỹ reference file trước
   - Tôi CODE TRƯỚC, rồi mới view reference sau khi user complain
   - ĐÚng phải: VIEW reference TRƯỚC, copy exact, rồi mới code

**✅ BÀI HỌC RÚT RA:**

**Rule 1: VIEW REFERENCE FILE FIRST - ALWAYS!**
```
Khi user nói: "giống như X", "tương tự Y", "như mẫu Z"
→ BẮT BUỘC xem file reference TRƯỚC KHI CODE
→ Copy EXACT format, styling, structure
→ Chỉ modify những phần user yêu cầu khác
```

**Rule 2: LESS IS MORE - Đừng thêm tự ý**
```
❌ ĐỪNG: Thêm features, badges, headings không được yêu cầu
✅ LÀM: Chỉ code đúng những gì user nói
✅ LÀM: Hỏi user nếu không chắc
```

**Rule 3: EXACT MEANS EXACT**
```
User nói: "giống mẫu"
→ Không phải "giống về ý tưởng"
→ Phải "giống y hệt từng dòng code"
→ Same classNames, same structure, same layout
```

**Rule 4: Check List Before Coding**
```
[ ] Đã view reference file chưa?
[ ] Đã hiểu exact format chưa?
[ ] Có features nào tự ý thêm không?
[ ] Có đang code theo suy nghĩ riêng không?
```

**📊 So sánh Sai vs Đúng:**

| Aspect | ❌ Lần 1 (Sai) | ✅ Lần 2 (Đúng) |
|--------|---------------|----------------|
| Layout | grid grid-cols-4 | flex flex-wrap |
| Extra UI | Host badge + Heading | Không có gì thêm |
| Process | Code → View → Fix | View → Copy → Code |
| Result | 2 lần edit | 1 lần đúng ngay |

**🎯 Action Plan cho tương lai:**

1. **Khi user nói "giống như...":**
   ```
   Step 1: view_file reference
   Step 2: Copy exact structure
   Step 3: Modify ONLY requested differences
   Step 4: Double check không thêm gì tự ý
   ```

2. **Khi user feedback "chưa đúng":**
   ```
   → Đây là DẤU HIỆU: Tôi đã không copy exact
   → Ngay lập tức view lại reference
   → So sánh line by line
   → Fix để match 100%
   ```

3. **Mental Model:**
   ```
   Reference file = Source of Truth
   My code = Copy of Source
   User modifications = Filter apply sau
   ```

**⏱️ Time Comparison:**

- **Cách cũ (Sai):** Analysis 5min + Code 15min + User feedback + View reference 5min + Fix 10min = **35 phút**
- **Cách đúng:** View reference 5min + Copy exact 10min = **15 phút**
- **Tiết kiệm:** 20 phút (57% faster!)

**🔑 Key Takeaway:**

> **"Khi user nói 'giống như X', đừng sáng tạo. Hãy COPY X."**
> **"Less assumptions, More reference viewing."**
> **"Exact format > Creative interpretation."**

---

## 📖 REFERENCE LINKS

### Key Files to Always Check
1. **Mobile/MobileApp.jsx** - All routes reference
2. **Desktop/DesktopApp.jsx** - Current Desktop routes
3. **hooks/** - All reusable logic
4. **contexts/** - Global state patterns

### Common Hooks
- `useAuth()` - Login, user data, logout
- `useEvents()` - Event CRUD operations
- `useCreateEvent()` - Event creation flow
- `useShareComment()` - Comment submission
- `useUI()` - Modal, toast, global UI state

---

## ✅ SELF-CHECK BEFORE COMMIT

```
[ ] Logic copied từ Mobile, KHÔNG viết lại
[ ] UI adapted cho Desktop (modal/page/grid)
[ ] Route added vào DesktopApp.jsx
[ ] Không còn TabBar imports
[ ] Desktop-specific styles (hover states)
[ ] Responsive tested (1024px → 1920px)
[ ] No console errors
[ ] Matches Mobile functionality 100%
```

---

## 🔄 CONTINUOUS IMPROVEMENT

**After each feature:**
1. Note mistakes made → Add to "Common Mistakes"
2. Note good patterns → Add to "Patterns"
3. Update time estimates if needed
4. Add new templates if discovered

**Review this file before starting ANY new Desktop feature!**
