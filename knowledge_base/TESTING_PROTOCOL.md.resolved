# ✅ TESTING PROTOCOL

**Purpose:** Standard testing workflows to ensure consistent quality before deployment  
**Last Updated:** 2026-02-08

---

## 🎯 Testing Philosophy

> **"Test early, test often, test systematically."**

### Core Principles:

1. **Test in isolation first** - Component works alone?
2. **Test integration second** - Component works with others?
3. **Test edge cases third** - What breaks it?
4. **Document bugs immediately** - Don't forget later

---

## 📋 Pre-Implementation Checklist

### Before writing ANY code:

```
[ ] Read requirements clearly
[ ] View reference files (if porting)
[ ] Check existing similar components
[ ] Understand data flow
[ ] Identify edge cases upfront
```

**Why test before coding?**
- Prevents rework
- Clearer requirements
- Better architecture decisions

---

## 🔧 During Development Checklist

### While coding (run every 15 minutes):

```
[ ] Code compiles (no red errors)
[ ] No console warnings
[ ] Component renders without crashing
[ ] Basic functionality works
[ ] Save and refresh browser
```

**Quick Test Command:**
```bash
# In terminal
npm run dev

# In browser
http://localhost:5173
Ctrl+Shift+R (hard refresh)
```

---

## ✅ Pre-Commit Comprehensive Checklist

### Phase 1: Functional Testing

#### Basic Functionality
```
[ ] All buttons clickable and work
[ ] All forms submit correctly
[ ] All links navigate to correct pages
[ ] All modals open and close
[ ] All data displays correctly
```

#### User Flows
```
[ ] Can complete primary user flow (e.g., create event → success)
[ ] Can complete secondary flows (e.g., cancel → goes back)
[ ] Can handle errors gracefully (e.g., invalid input → error message)
```

#### Data Persistence
```
[ ] Data saves to localStorage
[ ] Data persists after refresh
[ ] Data updates when changed
[ ] Data deletes when removed
```

#### Authentication Flows
```
[ ] Login works
[ ] Logout works
[ ] Protected routes redirect if not logged in
[ ] User data available via useAuth hook
```

---

### Phase 2: UI/UX Validation

#### Visual Design
```
[ ] Fonts correct (Inter, sizes match design)
[ ] Colors correct (orange #ff5722, grays match)
[ ] Spacing consistent (Tailwind classes)
[ ] Borders, shadows match design
[ ] Icons display correctly (Lucide icons)
```

#### Responsive Design
```
[ ] Mobile (375px): Works, no horizontal scroll
[ ] Tablet (768px): Layout adapts appropriately
[ ] Desktop (1024px): Full feature set visible
[ ] Large Desktop (1920px): No excessive white space
```

**Test breakpoints:**
```
375px  - iPhone SE
390px  - iPhone 12/13
768px  - iPad
1024px - Desktop
1440px - Large Desktop
1920px - Full HD
```

#### Hover States (Desktop only)
```
[ ] Buttons change on hover
[ ] Cards elevate/highlight on hover
[ ] Cursor changes to pointer for clickable items
[ ] Links underline or change color
```

#### Loading States
```
[ ] Spinner shows during async operations
[ ] Button shows "Loading..." or spinner
[ ] Skeleton screens (if applicable)
[ ] No flash of wrong content
```

#### Error States
```
[ ] Form validation errors display
[ ] Network errors show user-friendly message
[ ] Empty states show helpful message
[ ] 404 page (if route doesn't exist)
```

---

### Phase 3: Code Quality

#### Console Checks
```
[ ] No JavaScript errors (red)
[ ] No warnings (yellow)
[ ] No lingering console.logs
[ ] No React warnings (useEffect deps, keys, etc.)
```

**How to check:**
```
1. Open Chrome DevTools (F12)
2. Go to Console tab
3. Clear console (Ctrl+L)
4. Test all features
5. Check for errors/warnings
```

#### Code Review
```
[ ] No commented-out code
[ ] No TODO comments left unresolved
[ ] No debugging code (console.log, debugger)
[ ] All functions < 50 lines
[ ] All variables named clearly
[ ] No magic numbers (use constants)
```

#### Dependencies
```
[ ] All imports used
[ ] No circular dependencies
[ ] useEffect dependency arrays complete
[ ] No missing PropTypes warnings
```

---

### Phase 4: Performance

#### Load Time
```
[ ] Initial page load < 2 seconds
[ ] Navigation between pages instant
[ ] Images load progressively
[ ] No large bundle sizes
```

**Check bundle size:**
```bash
npm run build
ls -lh dist/assets
# Main JS should be < 500KB
```

#### Re-render Performance
```
[ ] Smooth scrolling
[ ] No stuttering during animations
[ ] Fast form input (no lag)
[ ] Smooth modal transitions
```

**Test for re-render issues:**
```javascript
// Add to component temporarily
useEffect(() => {
    console.log('Render count:', ++renderCount);
});

// If count increases rapidly → optimization needed
```

---

### Phase 5: Cross-Browser Testing

#### Browsers to Test
```
[ ] Chrome (primary)
[ ] Firefox
[ ] Safari (if on Mac)
[ ] Edge
```

**Minimum:** Test in Chrome, spot-check in one other browser.

#### Mobile Browsers
```
[ ] Chrome Mobile (Android)
[ ] Safari Mobile (iOS)
```

**Test using Chrome DevTools Device Toolbar (Ctrl+Shift+M)**

---

### Phase 6: Accessibility (Basic)

```
[ ] All images have alt text
[ ] All buttons have descriptive text (not just icons)
[ ] Form labels associated with inputs
[ ] Keyboard navigation works (Tab key)
[ ] Focus visible on keyboard navigation
```

**Quick keyboard test:**
```
1. Use only Tab/Shift+Tab to navigate
2. Press Enter to activate buttons
3. Ensure you can reach all interactive elements
```

---

## 🐛 Bug Reporting Workflow

### When you find a bug:

#### Step 1: Document Immediately
```
BUG TEMPLATE:

Title: [Brief description]

Steps to Reproduce:
1. Go to...
2. Click on...
3. See error

Expected Behavior:
[What should happen]

Actual Behavior:
[What actually happens]

Screenshot/Video:
[Attach if possible]

Console Errors:
[Copy paste from Chrome DevTools]

Environment:
- Browser: Chrome 120
- OS: Windows 11
- Screen size: 1920x1080
```

#### Step 2: Categorize
```
Severity:
[ ] Critical - App crashes, can't use
[ ] High - Major feature broken
[ ] Medium - Minor feature broken
[ ] Low - Cosmetic issue

Priority:
[ ] P0 - Fix immediately
[ ] P1 - Fix before deployment
[ ] P2 - Fix soon
[ ] P3 - Nice to have
```

#### Step 3: Add to TROUBLESHOOTING.md
```
If bug is common/recurring:
→ Add to TROUBLESHOOTING.md with solution
→ Add preventive measure to checklist
```

---

## 🔄 Regression Testing

### After fixing a bug:

```
[ ] Bug is fixed (verify exact steps to reproduce)
[ ] Related features still work
[ ] No new bugs introduced
[ ] Added preventive test to checklist
```

### When refactoring:

```
[ ] All existing tests still pass
[ ] No functionality broken
[ ] Performance same or better
[ ] No new console errors
```

---

## 📊 Feature Testing Checklist Template

### For each new feature:

```
FEATURE: [Name]

Functional Tests:
[ ] Happy path works (ideal user flow)
[ ] Edge case 1: [describe]
[ ] Edge case 2: [describe]
[ ] Error case: [describe]

UI Tests:
[ ] Mobile responsive
[ ] Desktop layout correct
[ ] Loading state shows
[ ] Error state shows

Integration Tests:
[ ] Works with existing features
[ ] Doesn't break other features
[ ] Data persists correctly

Performance:
[ ] No lag
[ ] No memory leaks
[ ] Fast load time
```

---

## 🎯 Quick Test Scenarios

### Desktop Event Detail Page:
```
[ ] Event displays with all info (title, date, location, description)
[ ] Images show (if event has images)
[ ] No images section hidden (if no images)
[ ] Comments display in masonry layout (3 columns)
[ ] Create comment form works
[ ] Anonymous checkbox works (if not host)
[ ] Visibility selector works (if not host)
[ ] Submit comment adds to list
[ ] Navigate back to home works
```

### Desktop Profile Page:
```
[ ] Avatar displays
[ ] Name displays
[ ] Username displays
[ ] "Chỉnh Sửa" button opens Edit Profile
[ ] Settings icon opens Settings
[ ] "Tạo sự kiện mới" opens Create Event modal
[ ] Event cards display in 2-column grid
[ ] Click event navigates to My Event Detail
```

### Desktop Edit Profile:
```
[ ] All fields pre-populate with user data
[ ] First/Last name editable
[ ] Username readonly (gray background)
[ ] Password readonly with eye toggle
[ ] DOB picker opens on click
[ ] DOB picker has day/month/year wheels
[ ] Avatar upload validates file type
[ ] Avatar upload validates file size (< 5MB)
[ ] Save button submits and updates localStorage
```

### Desktop Settings:
```
[ ] Profile button navigates to /profile
[ ] Reset Password button navigates to reset page
[ ] Language button shows "coming soon" toast
[ ] Terms button navigates to terms page
[ ] Policy button navigates to policy page
[ ] Feedback button navigates to feedback page
[ ] Logout button shows confirmation modal
[ ] Confirm logout logs out and navigates to /login
```

---

## 🛠️ Testing Tools

### Chrome DevTools Panels:

1. **Console** - Check for errors
2. **Network** - Check API calls, load times
3. **Performance** - Profile performance
4. **Lighthouse** - Overall quality score
5. **Device Toolbar** - Test responsive design

### React DevTools:

1. **Components** - Inspect component tree, props, state
2. **Profiler** - Identify re-render issues

---

## 📚 Definition of Done (DoD)

A feature is DONE when:

```
[ ] Code complete and pushed
[ ] All checklists above passed
[ ] No console errors/warnings
[ ] Responsive on all breakpoints
[ ] Works in Chrome + 1 other browser
[ ] Documentation updated (FEATURE_PARITY.md)
[ ] LEARNING_LOG.md updated if new learnings
[ ] Ready for user review
```

---

## 🎓 Learning from Testing

### After each testing session:

```
1. What bugs did you find?
2. Could you have caught them earlier?
3. Add preventive check to this protocol
4. Update TROUBLESHOOTING.md if recurring issue
```

### Quality Metrics to Track:

```
- Bugs found before vs after commit
- Time spent debugging vs testing
- Recurring bug types
- User-reported bugs
```

**Goal:** Find bugs BEFORE commit, not after!

---

## 🚀 Quick Test Commands

```bash
# Start dev server
npm run dev

# Build for production (check for build errors)
npm run build

# Preview production build
npm run preview

# Format code
npm run format

# Lint code (if configured)
npm run lint
```

---

**Last Updated:** 2026-02-08  
**Next Review:** After major feature launch  
**Maintained By:** Development Assistant
