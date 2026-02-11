# 🔧 TROUBLESHOOTING GUIDE

**Purpose:** Quick solutions for common errors and debugging workflows  
**Last Updated:** 2026-02-08

---

## 🚨 Common Errors & Quick Fixes

### 🔴 Build Errors

#### Error: "Module not found"
```
Error: Cannot find module './DesktopXXX'
```

**Quick Fix:**
```bash
1. Check file path spelling
2. Check import statement
3. Verify file extension (.jsx not .js)
4. Clear cache: npm run dev (restart)
```

**Root Causes:**
- Typo in import path
- File renamed but import not updated
- Wrong file extension
- Case sensitivity (Windows vs production)

---

#### Error: "Unexpected token"
```
SyntaxError: Unexpected token '<'
```

**Quick Fix:**
```bash
1. Check for JSX outside React component
2. Check for missing return statement
3. Verify all JSX is in render/return
4. Check Babel config
```

**Example:**
```javascript
// ❌ BAD
const Component = () => {
    <div>Content</div> // Missing return!
};

// ✅ GOOD
const Component = () => {
    return <div>Content</div>;
};
```

---

#### Error: "Cannot read property of undefined"
```
TypeError: Cannot read property 'map' of undefined
```

**Quick Fix:**
```javascript
// ❌ BAD
{items.map(item => ...)}

// ✅ GOOD
{items?.map(item => ...)}
// or
{items && items.length > 0 && items.map(item => ...)}
```

---

### 🟠 Routing Errors

#### Error: "No routes matched"
```
No routes matched location "/profile/edit"
```

**Quick Fix:**
```bash
1. Check DesktopApp.jsx routes
2. Verify exact path spelling
3. Check parent routes (nested?)
4. Restart dev server
```

**Debugging:**
```javascript
// In DesktopApp.jsx, log all routes:
console.log('Registered routes:', routes.map(r => r.path));
```

---

#### Error: "useNavigate must be used within Router"
```
Error: useNavigate() may be used only in the context of a <Router> component
```

**Quick Fix:**
```javascript
// ❌ BAD: Component outside Router
<MyComponent />
<Router>...</Router>

// ✅ GOOD: Component inside Router
<Router>
    <MyComponent />
</Router>
```

---

#### Error: Nested routes not working
```
Parent path: /guest/*
Child path: /guest/event/:id → 404 Error
```

**Quick Fix:**
```javascript
// ❌ BAD: Duplicate parent path in child
<Route path="/guest/*" element={<Layout />}>
    <Route path="/guest/event/:id" /> {/* Wrong! */}
</Route>

// ✅ GOOD: Relative child paths
<Route path="/guest" element={<Layout />}>
    <Route path="event/:id" /> {/* Correct */}
</Route>
```

---

### 🟡 Dependency Errors

#### Error: "React Hook useEffect has missing dependencies"

**Quick Fix:**
```javascript
// ❌ BAD: Missing userId in deps
useEffect(() => {
    fetchUser(userId);
}, []); // Warning!

// ✅ GOOD: Include all dependencies
useEffect(() => {
    fetchUser(userId);
}, [userId]);

// ✅ GOOD: If intentional, use comment
useEffect(() => {
    fetchUser(userId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []); // Only run once on mount
```

---

#### Error: Infinite re-render loop
```
Error: Too many re-renders. React limits the number of renders...
```

**Quick Fix:**
```javascript
// ❌ BAD: Function called directly in render
<button onClick={handleClick()}>Click</button>

// ✅ GOOD: Function reference
<button onClick={handleClick}>Click</button>
// or
<button onClick={() => handleClick()}>Click</button>
```

---

### 🟢 Runtime Errors

#### Error: White screen, no error message

**Debugging Steps:**
```bash
1. Open Chrome DevTools Console
2. Check for JavaScript errors
3. Check Network tab for failed requests
4. Check localStorage for corrupt data
5. Clear localStorage: localStorage.clear()
6. Hard refresh: Ctrl+Shift+R
```

---

#### Error: "localStorage is not defined"
```
ReferenceError: localStorage is not defined
```

**Quick Fix:**
```javascript
// ❌ BAD: Direct access
const user = localStorage.getItem('user');

// ✅ GOOD: Check if available
const user = typeof window !== 'undefined' 
    ? localStorage.getItem('user')
    : null;

// Or use try-catch
try {
    const user = localStorage.getItem('user');
} catch (error) {
    console.error('localStorage not available');
}
```

---

#### Error: Context value is undefined
```
TypeError: Cannot destructure property 'user' of 'undefined'
```

**Quick Fix:**
```bash
1. Check Provider is wrapping component
2. Verify Provider order in DesktopApp.jsx
3. Check context export/import names
```

**Example:**
```javascript
// ✅ CORRECT Provider order
<AuthProvider>
    <EventProvider>  {/* Can use useAuth here */}
        <Component />
    </EventProvider>
</AuthProvider>
```

---

### 🔵 Performance Issues

#### Issue: Slow initial load

**Quick Fix:**
```bash
1. Check bundle size: npm run build && ls -lh dist/assets
2. Lazy load components:
   const Component = lazy(() => import('./Component'));
3. Optimize images (compress, WebP format)
4. Remove console.logs in production
```

---

#### Issue: Re-rendering too often

**Debugging:**
```javascript
// Add to component to track renders
useEffect(() => {
    console.log('Component rendered');
});

// Or use React DevTools Profiler
```

**Quick Fixes:**
```javascript
// 1. Memoize expensive calculations
const result = useMemo(() => expensiveCalc(data), [data]);

// 2. Memoize callbacks
const handleClick = useCallback(() => {
    // handler
}, [deps]);

// 3. Memoize components
const MemoComponent = memo(Component);
```

---

## 🔍 Systematic Debugging Process

### Step 1: Identify Error Type
```
[ ] Build error (won't compile)
[ ] Runtime error (crashes after load)
[ ] Logic error (wrong behavior)
[ ] Performance issue (slow)
[ ] UI issue (wrong display)
```

### Step 2: Gather Information
```
[ ] Exact error message
[ ] Console logs
[ ] Network requests (if API involved)
[ ] localStorage state
[ ] Component state
[ ] Recent code changes
```

### Step 3: Isolate Issue
```
[ ] Can you reproduce consistently?
[ ] Does it happen in isolated component?
[ ] Does it happen on fresh browser?
[ ] Does it happen after clearing localStorage?
```

### Step 4: Form Hypothesis
```
What do you think is causing it?
- [ ] Missing import?
- [ ] Wrong prop type?
- [ ] Missing dependency?
- [ ] Data structure mismatch?
- [ ] State update issue?
```

### Step 5: Test Fix
```
[ ] Apply smallest possible fix
[ ] Test if error disappears
[ ] Test if behavior correct
[ ] Check no new errors introduced
```

### Step 6: Document
```
[ ] Add to this TROUBLESHOOTING.md
[ ] Update LEARNING_LOG.md if user feedback
[ ] Add preventive measure to checklist
```

---

## 🎯 Quick Diagnosis Flowchart

### Error appears immediately on load:
```
→ Build error or import error
  → Check Console for red errors
    → Fix import paths
    → Restart dev server
```

### Error appears when clicking button:
```
→ Event handler issue
  → Check onClick syntax
    → Function reference vs function call
    → Check function exists
```

### Error appears when navigating:
```
→ Routing issue
  → Check route exists in DesktopApp.jsx
    → Check path spelling
    → Check nested route structure
```

### Page loads but wrong data shown:
```
→ State/Context issue
  → Check Provider wrapping
    → Check useContext hook usage
    → Check localStorage data
```

### Performance slow:
```
→ Re-render issue
  → Add console.log to track renders
    → Add useMemo/useCallback
    → Check dependency arrays
```

---

## 🛡️ Preventive Measures

### Before Committing Code:

```
[ ] No console errors in Chrome DevTools
[ ] No console warnings
[ ] All features tested manually
[ ] No commented-out code
[ ] No debugging console.logs
[ ] ESLint warnings addressed
[ ] Code formatted (Prettier)
```

### When Adding New Feature:

```
[ ] Check if similar feature exists (reuse)
[ ] View dependencies (what breaks if I change X?)
[ ] Test in isolation first
[ ] Test integration with existing code
[ ] Update this TROUBLESHOOTING if new error type
```

### When Refactoring:

```
[ ] Identify all files that import changed code
[ ] Test each dependent file
[ ] Update imports if file renamed/moved
[ ] Check PropTypes if props changed
[ ] Verify Context consumers if Context changed
```

---

## 📚 Common Dependencies Issues

### Missing Packages:

```bash
# If import fails, install package
npm install framer-motion
npm install lucide-react
npm install react-router-dom
```

### Version Conflicts:

```bash
# Check versions
npm list react
npm list react-dom

# If mismatch, reinstall
npm install react@latest react-dom@latest
```

### Cache Issues:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Or use fresh install
npm ci
```

---

## 🔧 Development Tools

### Essential Chrome DevTools Panels:

1. **Console** - JavaScript errors, logs
2. **Network** - API calls, failed requests
3. **Elements** - Inspect DOM, computed styles
4. **React DevTools** - Component tree, props, state
5. **Application** - localStorage, sessionStorage

### Useful Console Commands:

```javascript
// Check localStorage
console.log(localStorage);
localStorage.clear(); // Clear all

// Check Context value
// (add to component temporarily)
const { user } = useAuth();
console.log('User:', user);

// Check re-renders
useEffect(() => {
    console.log('Render', new Date().getTime());
});
```

---

## 📖 Error Message Decoder

| Error Message | Likely Cause | Quick Fix |
|---------------|--------------|-----------|
| "Cannot read property 'X' of undefined" | Accessing prop/state before it's loaded | Add optional chaining `?.` |
| "X is not a function" | Wrong import or typo in function name | Check import statement |
| "Maximum update depth exceeded" | setState in render causing loop | Move setState to event handler/useEffect |
| "Objects are not valid as React child" | Rendering object instead of string | Use `JSON.stringify()` or extract property |
| "Each child should have unique key" | Missing `key` prop in `.map()` | Add `key={item.id}` |

---

## 🎓 Learning from Errors

### After fixing each error:

```
1. Ask: "How can I prevent this next time?"
2. Add preventive check to checklist
3. Update this doc with solution
4. If user reported: Update LEARNING_LOG.md
```

### Pattern Recognition:

```
If you see same error type 3+ times:
→ There's a systematic issue
→ Update CLEAN_CODE_SKILL.md with anti-pattern
→ Add linter rule if possible
→ Create template to avoid issue
```

---

**Last Updated:** 2026-02-08  
**Next Review:** After encountering new error types  
**Maintained By:** Development Assistant
