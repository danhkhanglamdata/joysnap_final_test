# 📦 COMPONENT REGISTRY

**Purpose:** Catalog all reusable components to avoid duplication and ensure consistency  
**Last Updated:** 2026-02-08

---

## 🎯 Quick Decision Tree

```
Need a component?
    ↓
STEP 1: Check this registry
    ├─ Component exists? → REUSE IT
    └─ Similar component exists? → EXTEND IT
    
STEP 2: If nothing similar exists
    ├─ Will this be used 3+ times? → CREATE NEW
    └─ One-time use? → INLINE in page
    
STEP 3: Before creating
    ├─ Check Common/ folder
    ├─ Check if Mobile version can adapt
    └─ Follow naming convention: [Platform][Purpose][Type]
```

---

## 📚 Component Catalog

### 🎨 Common/ Components (20+ files)

#### Buttons

**Button.jsx**
```javascript
// Usage
import Button from '../Common/Button';

<Button 
    variant="primary|secondary|outline|ghost"
    size="sm|md|lg"
    loading={boolean}
    disabled={boolean}
    onClick={handler}
>
    Click me
</Button>
```

**Props:**
- `variant`: Visual style
- `size`: Button size
- `loading`: Show spinner
- `disabled`: Disabled state
- `onClick`: Click handler

**When to use:**
- ✅ Standard button styling needed
- ✅ Loading state needed
- ❌ Custom complex button → Create specific component

---

#### Forms & Inputs

**Input.jsx**
```javascript
<Input
    type="text|email|password|number"
    label="Field Label"
    placeholder="Enter text..."
    value={value}
    onChange={handler}
    error={errorMessage}
    required={boolean}
/>
```

**Props:**
- `type`: Input type
- `label`: Field label
- `error`: Error message to display
- `required`: Show required indicator

**When to use:**
- ✅ Standard form fields
- ✅ Need validation styling
- ❌ Rich text editor → Use specialized library

---

**Textarea.jsx**
```javascript
<Textarea
    label="Description"
    placeholder="Enter details..."
    value={value}
    onChange={handler}
    rows={5}
    maxLength={500}
/>
```

---

**Select.jsx**
```javascript
<Select
    label="Category"
    options={[
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' }
    ]}
    value={selectedValue}
    onChange={handler}
/>
```

---

#### Modals & Overlays

**Modal.jsx** (Mobile-focused)
```javascript
<Modal
    isOpen={boolean}
    onClose={handler}
    title="Modal Title"
>
    <ModalContent>
        {/* Your content */}
    </ModalContent>
</Modal>
```

**Desktop Alternative:**
- Use custom Desktop modals (different animation pattern)
- See `DesktopCreateEventModal.jsx` for reference

---

**Spinner.jsx**
```javascript
<Spinner size="sm|md|lg" />
```

**When to use:**
- ✅ Loading states
- ✅ Async operations
- Position: Center of container

---

**Toast.jsx** (via useUI hook)
```javascript
const { showToast } = useUI();

showToast('Message text', 'success|error|info|warning');
```

**When to use:**
- ✅ User feedback
- ✅ Success/Error messages
- ❌ Long-form errors → Use Modal

---

#### Navigation

**TabBar.jsx** (Mobile Only)
```javascript
// Don't use in Desktop!
// Desktop uses DesktopNavbar instead
```

---

#### Cards

**Card.jsx**
```javascript
<Card
    shadow="sm|md|lg"
    padding="sm|md|lg"
    hoverable={boolean}
    onClick={handler}
>
    {children}
</Card>
```

**When to use:**
- ✅ Content containers
- ✅ Clickable cards
- ❌ Event cards → Use EventCard.jsx

---

### 🖥️ Desktop/ Components

#### Navigation

**DesktopNavbar.jsx**
```javascript
// Already integrated in DesktopApp.jsx
// Props: None (uses useAuth internally)
```

**Features:**
- Logo + Brand
- Home, Profile, Settings links
- Create Event button
- User avatar dropdown (future)

**Do NOT:**
- ❌ Import TabBar in Desktop
- ❌ Create separate navbar per page

---

#### Modals

**DesktopCreateEventModal.jsx**
```javascript
<DesktopCreateEventModal
    isOpen={boolean}
    onClose={handler}
/>
```

**Pattern to follow for other Desktop modals:**
```javascript
const DesktopXXXModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl">
                {/* Content */}
            </div>
        </div>
    );
};
```

---

#### Comments

**DesktopCreateComment.jsx**
```javascript
<DesktopCreateComment
    eventId={number}
    isHost={boolean}  // Conditional UI
    onCommentCreated={handler}
/>
```

**Features:**
- Anonymous mode (if not host)
- Visibility settings (if not host)
- Image upload
- Text input with counter

**When to use:**
- ✅ Event detail pages
- ✅ Any comment creation flow

---

### 📱 Mobile/ Components

**Note:** Most Mobile components are NOT reused in Desktop.  
Desktop has separate implementations with adapted UX.

---

### 🎉 Event/ Components (Shared Logic)

#### EventCard.jsx
```javascript
<EventCard
    event={eventObject}
    onClick={handler}
    variant="mobile|desktop"
/>
```

**Props:**
- `event`: Event object with { id, title, date, location, image, participants }
- `onClick`: Click handler for navigation
- `variant`: Platform-specific styling

**Shared by:**
- Mobile: HomeScreen, ProfileScreen
- Desktop: DesktopHome, DesktopProfilePage

---

#### EventComments.jsx
```javascript
<EventComments
    comments={commentsArray}
    layout="vertical|masonry"
/>
```

**Props:**
- `comments`: Array of comment objects
- `layout`: Display style (masonry for Desktop, vertical for Mobile)

**Shared by:**
- Mobile: EventDetail
- Desktop: DesktopEventDetailPage, DesktopMyEventDetailPage

---

## 🆕 Component Creation Checklist

### Before creating new component:

```
[ ] Searched this registry
[ ] Checked Common/ folder
[ ] Checked if Mobile version exists
[ ] Component will be used 3+ times OR complex enough to isolate
[ ] Chosen appropriate location:
    [ ] Common/ - Shared UI elements (button, input)
    [ ] Desktop/ - Desktop-specific (navbar, large modals)
    [ ] Mobile/ - Mobile-specific (tabbar, bottom sheets)
    [ ] Event/ - Event domain logic (cards, comments)
```

### Naming Convention:

```
[Platform?][Domain?][Purpose][Type]

Examples:
✅ DesktopNavbar - Platform: Desktop, Type: Navbar
✅ DesktopCreateEventModal - Platform: Desktop, Purpose: CreateEvent, Type: Modal
✅ EventCard - Domain: Event, Type: Card
✅ Button - Generic, Type: Button

❌ Navbar - Too generic, which platform?
❌ Modal1 - Not descriptive
❌ EventComponent - "Component" is redundant
```

### File Structure:

```javascript
// ComponentName.jsx
import React from 'react';
import PropTypes from 'prop-types'; // Optional but recommended

/**
 * ComponentName - Brief description
 * 
 * @param {type} propName - Description
 * @returns {JSX.Element}
 */
const ComponentName = ({ prop1, prop2 }) => {
    // Logic
    
    return (
        // JSX
    );
};

ComponentName.propTypes = {
    prop1: PropTypes.string.isRequired,
    prop2: PropTypes.func
};

export default ComponentName;
```

---

## 🔄 When to REUSE vs CREATE

### ✅ REUSE existing component when:

- Component does 80%+ of what you need
- Only styling/size changes needed
- Logic is identical

**How to adapt:**
```javascript
// Option 1: Add prop for variant
<Button variant="desktop" />

// Option 2: Extend with className
<Button className="desktop-specific-class" />

// Option 3: Wrap in styled div
<div className="desktop-wrapper">
    <Button />
</div>
```

---

### 🆕 CREATE new component when:

- Behavior is fundamentally different
- Reusing would require 5+ conditional props
- Component is complex (>100 lines)

**Example:**
```javascript
// Mobile: Slide-up modal from bottom
// Desktop: Centered modal with backdrop blur
// → Create separate components: Modal.jsx vs DesktopModal.jsx
```

---

## 📐 Component Composition Patterns

### Pattern 1: Compound Components

```javascript
// Parent component
export const Card = ({ children, ...props }) => (
    <div className="card" {...props}>{children}</div>
);

// Sub-components
Card.Header = ({ children }) => <div className="card-header">{children}</div>;
Card.Body = ({ children }) => <div className="card-body">{children}</div>;
Card.Footer = ({ children }) => <div className="card-footer">{children}</div>;

// Usage
<Card>
    <Card.Header>Title</Card.Header>
    <Card.Body>Content</Card.Body>
    <Card.Footer>Actions</Card.Footer>
</Card>
```

---

### Pattern 2: Render Props

```javascript
<DataFetcher url="/api/users">
    {({ data, loading, error }) => {
        if (loading) return <Spinner />;
        if (error) return <Error message={error} />;
        return <UserList users={data} />;
    }}
</DataFetcher>
```

---

### Pattern 3: Higher-Order Components (Use sparingly)

```javascript
const withAuth = (Component) => {
    return (props) => {
        const { user } = useAuth();
        if (!user) return <Navigate to="/login" />;
        return <Component {...props} user={user} />;
    };
};

const ProtectedPage = withAuth(ProfilePage);
```

**Note:** Prefer hooks over HOCs in modern React.

---

## 🎨 Styling Consistency

### Class Naming Patterns:

```javascript
// ✅ GOOD: Descriptive, consistent
className="btn-primary"
className="card-header"
className="text-gray-600"

// ❌ BAD: Inconsistent, vague
className="button1"
className="header"
className="txt"
```

### Tailwind Utility Classes:

```javascript
// Common patterns to reuse
const BUTTON_BASE = "px-4 py-2 rounded-lg font-semibold transition-all";
const BUTTON_PRIMARY = `${BUTTON_BASE} bg-orange-500 text-white hover:bg-orange-600`;
const BUTTON_SECONDARY = `${BUTTON_BASE} bg-gray-200 text-gray-800 hover:bg-gray-300`;

<button className={BUTTON_PRIMARY}>Save</button>
```

---

## 🔍 Component Search Guide

### "I need a button"
→ Use `Common/Button.jsx`

### "I need an input field"
→ Use `Common/Input.jsx`

### "I need a modal" (Desktop)
→ Copy pattern from `Desktop/DesktopCreateEventModal.jsx`

### "I need a modal" (Mobile)
→ Use `Common/Modal.jsx`

### "I need to display an event"
→ Use `Event/EventCard.jsx`

### "I need to show comments"
→ Use `Event/EventComments.jsx`

### "I need a navbar" (Desktop)
→ Already in `DesktopApp.jsx` as `DesktopNavbar`

### "I need navigation" (Mobile)
→ Already in `MobileApp.jsx` as `TabBar`

---

## 📊 Component Usage Statistics

| Component | Used In | Usage Count |
|-----------|---------|-------------|
| Button | Common, Forms, Modals | 50+ |
| Input | Login, Register, Profile | 30+ |
| EventCard | Home, Profile | 20+ |
| Modal | Various | 15+ |
| DesktopNavbar | All Desktop pages | 10+ |
| EventComments | Event details | 5+ |

---

## 🔧 Maintenance Guidelines

### When updating a component:

```
[ ] Check all usages (grep search)
[ ] Test in at least 2 different contexts
[ ] Ensure backward compatibility OR
[ ] Update ALL usages if breaking change
[ ] Document props changes
[ ] Update this registry
```

### Deprecation process:

```
1. Mark component as deprecated in comment
2. Add console.warn in component
3. List alternative component
4. Update this registry with [DEPRECATED] tag
5. After 2 weeks, remove component
```

---

## 📖 Further Reading

- **Desktop Patterns:** See `DESKTOP_PLAYBOOK.md`
- **Clean Code:** See `CLEAN_CODE_SKILL.md`
- **Project Structure:** See `PROJECT_MAP.md`

---

**Last Updated:** 2026-02-08  
**Next Review:** When adding 5+ new components  
**Maintained By:** Development Assistant
