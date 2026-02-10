---
name: Clean Code Mastery
description: Enterprise-level clean code principles, patterns, and best practices for maintainable, scalable software development
---

# 🎯 Clean Code Mastery - Professional Skill Guide

**Level:** Senior Developer / Expert  
**Focus:** React, JavaScript, Enterprise Applications  
**Last Updated:** 2026-02-08

---

## 📖 Table of Contents

1. [Core Principles](#core-principles)
2. [SOLID Principles](#solid-principles)
3. [Naming Conventions](#naming-conventions)
4. [Function Design](#function-design)
5. [Component Architecture](#component-architecture)
6. [Anti-Patterns](#anti-patterns)
7. [Refactoring Strategies](#refactoring-strategies)
8. [Code Review Checklist](#code-review-checklist)
9. [React-Specific Best Practices](#react-specific-best-practices)

---

## 🎯 Core Principles

### 1. KISS (Keep It Simple, Stupid)

**Principle:** Simple solutions are easier to understand, maintain, and debug.

**Rules:**
- ✅ Choose the simplest solution that works
- ✅ Avoid clever tricks that sacrifice clarity
- ✅ Write code for humans first, computers second
- ❌ Don't over-engineer for future requirements

**Example:**

```javascript
// ❌ BAD: Over-engineered
class DataProcessor {
    constructor(strategy) {
        this.strategy = strategy;
    }
    
    process(data) {
        return this.strategy.execute(data);
    }
}

const processor = new DataProcessor(new UpperCaseStrategy());
const result = processor.process(text);

// ✅ GOOD: Simple and clear
function toUpperCase(text) {
    return text.toUpperCase();
}

const result = toUpperCase(text);
```

---

### 2. DRY (Don't Repeat Yourself)

**Principle:** Every piece of knowledge should have a single, authoritative representation.

**Rules:**
- ✅ Extract repeated logic into functions/components
- ✅ Use composition over duplication
- ✅ Create utility functions for common operations
- ❌ Don't copy-paste code

**Example:**

```javascript
// ❌ BAD: Repeated validation logic
function createUser(userData) {
    if (!userData.email || !userData.email.includes('@')) {
        throw new Error('Invalid email');
    }
    if (!userData.name || userData.name.length < 2) {
        throw new Error('Invalid name');
    }
    // ... create user
}

function updateUser(userId, userData) {
    if (!userData.email || !userData.email.includes('@')) {
        throw new Error('Invalid email');
    }
    if (!userData.name || userData.name.length < 2) {
        throw new Error('Invalid name');
    }
    // ... update user
}

// ✅ GOOD: Extract validation
function validateUser(userData) {
    if (!userData.email || !userData.email.includes('@')) {
        throw new Error('Invalid email');
    }
    if (!userData.name || userData.name.length < 2) {
        throw new Error('Invalid name');
    }
}

function createUser(userData) {
    validateUser(userData);
    // ... create user
}

function updateUser(userId, userData) {
    validateUser(userData);
    // ... update user
}
```

---

### 3. YAGNI (You Aren't Gonna Need It)

**Principle:** Don't add functionality until you need it.

**Rules:**
- ✅ Implement features when required, not in advance
- ✅ Remove unused code immediately
- ✅ Focus on current requirements
- ❌ Don't build "just in case" features

**Example:**

```javascript
// ❌ BAD: Premature abstraction
function UserManager() {
    // Features we don't need yet:
    this.exportToCSV = () => { /* complex logic */ };
    this.importFromJSON = () => { /* complex logic */ };
    this.syncWithCloud = () => { /* complex logic */ };
    
    // Actual requirement:
    this.getUser = (id) => { /* simple logic */ };
}

// ✅ GOOD: Build what you need now
function getUser(id) {
    return users.find(u => u.id === id);
}

// Add other features ONLY when required
```

---

### 4. Single Responsibility Principle (SRP)

**Principle:** A function/component should do ONE thing well.

**Rules:**
- ✅ Each function has one clear purpose
- ✅ Components have single responsibility
- ✅ Easy to name = good sign
- ❌ If function name has "and" = red flag

**Example:**

```javascript
// ❌ BAD: Multiple responsibilities
function processUserAndSendEmail(userData) {
    // Validate
    if (!userData.email) throw new Error('Invalid');
    
    // Create user
    const user = { ...userData, id: Date.now() };
    database.save(user);
    
    // Send email
    emailService.send({
        to: user.email,
        subject: 'Welcome',
        body: 'Thanks for joining!'
    });
    
    // Log analytics
    analytics.track('user_created', user.id);
    
    return user;
}

// ✅ GOOD: Separated responsibilities
function validateUserData(userData) {
    if (!userData.email) throw new Error('Invalid email');
    return true;
}

function createUser(userData) {
    validateUserData(userData);
    const user = { ...userData, id: Date.now() };
    database.save(user);
    return user;
}

function sendWelcomeEmail(user) {
    emailService.send({
        to: user.email,
        subject: 'Welcome',
        body: 'Thanks for joining!'
    });
}

function trackUserCreation(userId) {
    analytics.track('user_created', userId);
}

// Orchestrate
function registerUser(userData) {
    const user = createUser(userData);
    sendWelcomeEmail(user);
    trackUserCreation(user.id);
    return user;
}
```

---

## 🏗️ SOLID Principles

### S - Single Responsibility
*(Covered above)*

### O - Open/Closed Principle

**Principle:** Open for extension, closed for modification.

```javascript
// ❌ BAD: Must modify for new types
function calculateArea(shape) {
    if (shape.type === 'circle') {
        return Math.PI * shape.radius ** 2;
    } else if (shape.type === 'rectangle') {
        return shape.width * shape.height;
    }
    // Have to modify this function for triangle, pentagon, etc.
}

// ✅ GOOD: Extensible without modification
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
}

// Add new shapes without changing existing code
class Triangle {
    constructor(base, height) {
        this.base = base;
        this.height = height;
    }
    calculateArea() {
        return 0.5 * this.base * this.height;
    }
}
```

### L - Liskov Substitution

**Principle:** Subtypes must be substitutable for their base types.

```javascript
// ✅ GOOD: Proper abstraction
function processPayment(paymentMethod) {
    return paymentMethod.charge(); // Any payment method works
}

class CreditCard {
    charge() { /* implementation */ }
}

class PayPal {
    charge() { /* implementation */ }
}

class Crypto {
    charge() { /* implementation */ }
}
```

### I - Interface Segregation

**Principle:** Don't force clients to depend on interfaces they don't use.

```javascript
// ❌ BAD: Fat interface
const userService = {
    createUser: () => {},
    deleteUser: () => {},
    exportUsers: () => {},
    importUsers: () => {},
    analyzeUserBehavior: () => {},
    sendMarketingEmail: () => {},
    // Too many responsibilities!
};

// ✅ GOOD: Segregated interfaces
const userCRUD = {
    createUser: () => {},
    deleteUser: () => {},
    getUser: () => {},
    updateUser: () => {}
};

const userExport = {
    exportToCSV: () => {},
    exportToJSON: () => {}
};

const userAnalytics = {
    analyzeUserBehavior: () => {},
    generateReport: () => {}
};
```

### D - Dependency Inversion

**Principle:** Depend on abstractions, not concretions.

```javascript
// ❌ BAD: Tight coupling
class UserService {
    constructor() {
        this.database = new MySQLDatabase(); // Concrete dependency
    }
    
    saveUser(user) {
        this.database.insert('users', user);
    }
}

// ✅ GOOD: Dependency injection
class UserService {
    constructor(database) {
        this.database = database; // Abstract dependency
    }
    
    saveUser(user) {
        this.database.save(user);
    }
}

// Can inject any database
const service1 = new UserService(new MySQLDatabase());
const service2 = new UserService(new MongoDatabase());
const service3 = new UserService(new InMemoryDatabase());
```

---

## 📝 Naming Conventions

### Variables & Functions

**Rules:**
- ✅ Use descriptive, pronounceable names
- ✅ Reveal intent, not implementation
- ✅ Use searchable names
- ❌ Avoid single letters (except loops)
- ❌ Avoid abbreviations

```javascript
// ❌ BAD
const d = new Date();
const yyyymmdstr = format(d);
function calc(a, b) { return a + b; }
const u = getUser();

// ✅ GOOD
const currentDate = new Date();
const formattedDate = format(currentDate);
function calculateTotal(price, quantity) { return price * quantity; }
const authenticatedUser = getUser();
```

### Booleans

**Rules:**
- ✅ Prefix with `is`, `has`, `should`, `can`
- ✅ Make it a question

```javascript
// ❌ BAD
const loading = true;
const enabled = false;
const admin = user.role === 'admin';

// ✅ GOOD
const isLoading = true;
const isEnabled = false;
const isAdmin = user.role === 'admin';
const hasPermission = checkPermission(user);
const shouldRender = isVisible && hasData;
const canSubmit = isValid && !isSubmitting;
```

### Functions

**Rules:**
- ✅ Verbs for actions: `get`, `set`, `create`, `update`, `delete`, `fetch`, `validate`
- ✅ Descriptive but concise
- ✅ Consistent patterns

```javascript
// ❌ BAD
function data() { /* fetch user */ }
function thing(x) { /* validate email */ }

// ✅ GOOD
function getUserData() { /* fetch user */ }
function validateEmail(email) { /* validate email */ }
function createUser(userData) { /* create user */ }
function fetchEvents() { /* fetch events */ }
function handleSubmit() { /* handle form submission */ }
```

### Components (React)

**Rules:**
- ✅ PascalCase
- ✅ Noun/Noun Phrase
- ✅ Descriptive of what it renders

```javascript
// ❌ BAD
const button = () => {};
const usercard = () => {};
const ListComponent = () => {};

// ✅ GOOD
const Button = () => {};
const UserCard = () => {};
const EventList = () => {};
const DesktopNavigationBar = () => {};
```

---

## 🔧 Function Design

### Rule of 50

**Maximum 50 lines per function.** If longer → extract helper functions.

```javascript
// ❌ BAD: 150-line function
function processOrder(order) {
    // 30 lines of validation
    // 40 lines of calculation
    // 30 lines of database operations
    // 20 lines of notifications
    // 30 lines of logging
}

// ✅ GOOD: Broken into smaller functions
function processOrder(order) {
    validateOrder(order);
    const total = calculateOrderTotal(order);
    const savedOrder = saveOrder(order, total);
    sendOrderConfirmation(savedOrder);
    logOrderProcessing(savedOrder);
    return savedOrder;
}

function validateOrder(order) {
    // 30 lines - focused on validation
}

function calculateOrderTotal(order) {
    // 40 lines - focused on calculation
    return total;
}

// ... etc
```

### Function Parameters

**Rules:**
- ✅ Max 3 parameters ideal
- ✅ Use object for > 3 parameters
- ✅ Required params first, optional last
- ❌ Avoid boolean flags (split into 2 functions)

```javascript
// ❌ BAD: Too many parameters
function createUser(name, email, age, country, city, zip, phone, isActive) {
    // Hard to remember order
}

createUser('John', 'john@email.com', 30, 'US', 'NYC', '10001', '555-1234', true);

// ✅ GOOD: Object parameter
function createUser({ name, email, age, address, phone, isActive = true }) {
    // Clear, self-documenting
}

createUser({
    name: 'John',
    email: 'john@email.com',
    age: 30,
    address: { country: 'US', city: 'NYC', zip: '10001' },
    phone: '555-1234'
});
```

### Avoid Boolean Flags

```javascript
// ❌ BAD: Flag changes behavior
function saveUser(user, sendEmail) {
    database.save(user);
    if (sendEmail) {
        emailService.send(user.email);
    }
}

saveUser(user, true);
saveUser(user, false);

// ✅ GOOD: Separate functions
function saveUser(user) {
    database.save(user);
}

function saveUserAndNotify(user) {
    saveUser(user);
    emailService.send(user.email);
}

// Clear intent
saveUser(user);
saveUserAndNotify(user);
```

---

## 🏛️ Component Architecture (React)

### Smart vs Dumb Components

```javascript
// ❌ BAD: Mixed concerns
const UserProfile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetchUser().then(setUser).finally(() => setLoading(false));
    }, []);
    
    if (loading) return <Spinner />;
    
    return (
        <div className="profile">
            <img src={user.avatar} alt={user.name} className="rounded-full" />
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>
        </div>
    );
};

// ✅ GOOD: Separated concerns
// Smart Component (logic)
const UserProfileContainer = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetchUser().then(setUser).finally(() => setLoading(false));
    }, []);
    
    if (loading) return <Spinner />;
    
    return <UserProfileView user={user} />;
};

// Dumb Component (presentation)
const UserProfileView = ({ user }) => {
    return (
        <div className="profile">
            <UserAvatar src={user.avatar} alt={user.name} />
            <UserName name={user.name} />
            <UserEmail email={user.email} />
        </div>
    );
};

// Reusable primitives
const UserAvatar = ({ src, alt }) => (
    <img src={src} alt={alt} className="rounded-full w-20 h-20" />
);

const UserName = ({ name }) => (
    <h1 className="text-2xl font-bold">{name}</h1>
);

const UserEmail = ({ email }) => (
    <p className="text-gray-600">{email}</p>
);
```

### Custom Hooks for Logic Reuse

```javascript
// ✅ Extract business logic to custom hooks
function useUserData(userId) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        fetchUser(userId)
            .then(setUser)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [userId]);
    
    return { user, loading, error };
}

// Reuse anywhere
function UserProfile() {
    const { user, loading, error } = useUserData(userId);
    // ...
}

function UserSettings() {
    const { user, loading, error } = useUserData(userId);
    // ...
}
```

---

## ⚠️ Anti-Patterns to Avoid

### 1. Magic Numbers

```javascript
// ❌ BAD
if (user.age > 18) { /* adult logic */ }
setTimeout(callback, 3000);

// ✅ GOOD
const ADULT_AGE = 18;
const DEBOUNCE_DELAY_MS = 3000;

if (user.age > ADULT_AGE) { /* adult logic */ }
setTimeout(callback, DEBOUNCE_DELAY_MS);
```

### 2. Nested Ternaries

```javascript
// ❌ BAD
const status = user 
    ? user.isActive 
        ? user.isPremium 
            ? 'Premium Active'
            : 'Standard Active'
        : 'Inactive'
    : 'Guest';

// ✅ GOOD
function getUserStatus(user) {
    if (!user) return 'Guest';
    if (!user.isActive) return 'Inactive';
    return user.isPremium ? 'Premium Active' : 'Standard Active';
}

const status = getUserStatus(user);
```

### 3. God Components

```javascript
// ❌ BAD: 500-line component
const Dashboard = () => {
    // 50 lines of state
    // 100 lines of useEffect
    // 200 lines of event handlers
    // 150 lines of JSX
};

// ✅ GOOD: Composition
const Dashboard = () => {
    return (
        <DashboardLayout>
            <DashboardHeader />
            <DashboardStats />
            <DashboardCharts />
            <DashboardRecentActivity />
        </DashboardLayout>
    );
};
```

### 4. Prop Drilling

```javascript
// ❌ BAD: Passing through multiple levels
<GrandParent user={user}>
    <Parent user={user}>
        <Child user={user}>
            <GrandChild user={user} />
        </Child>
    </Parent>
</GrandParent>

// ✅ GOOD: Context API
const UserContext = createContext();

const GrandParent = ({ user }) => {
    return (
        <UserContext.Provider value={user}>
            <Parent />
        </UserContext.Provider>
    );
};

const GrandChild = () => {
    const user = useContext(UserContext);
    // Direct access
};
```

---

## 🔄 Refactoring Strategies

### Extract Method

```javascript
// BEFORE
function processPayment(order) {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;
    
    // ... payment logic
}

// AFTER
function processPayment(order) {
    const total = calculateOrderTotal(order);
    // ... payment logic
}

function calculateOrderTotal(order) {
    const subtotal = calculateSubtotal(order);
    const tax = calculateTax(subtotal);
    const shipping = calculateShipping(subtotal);
    return subtotal + tax + shipping;
}

function calculateSubtotal(order) {
    return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateTax(subtotal) {
    return subtotal * 0.1;
}

function calculateShipping(subtotal) {
    return subtotal > 100 ? 0 : 10;
}
```

### Replace Conditional with Polymorphism

```javascript
// BEFORE
function getAnimalSound(animal) {
    if (animal.type === 'dog') return 'Woof';
    if (animal.type === 'cat') return 'Meow';
    if (animal.type === 'cow') return 'Moo';
}

// AFTER
class Dog {
    makeSound() { return 'Woof'; }
}

class Cat {
    makeSound() { return 'Meow'; }
}

class Cow {
    makeSound() { return 'Moo'; }
}

const sound = animal.makeSound();
```

---

## ✅ Code Review Checklist

### Before Submitting

```
[ ] All functions < 50 lines
[ ] All variables have descriptive names
[ ] No magic numbers (use constants)
[ ] No nested ternaries
[ ] No duplicated logic
[ ] No commented-out code
[ ] Proper error handling
[ ] Console.logs removed
[ ] Components properly split (Smart/Dumb)
[ ] Custom hooks for reusable logic
[ ] PropTypes or TypeScript types defined
[ ] No prop drilling (use Context if needed)
[ ] Meaningful commit messages
```

### Questions to Ask

1. **Can this be simpler?**
2. **Is the name clear?**
3. **Does this function do ONE thing?**
4. **Is this logic duplicated elsewhere?**
5. **Will this be easy to modify later?**
6. **Would a junior developer understand this?**

---

## 🎨 React-Specific Best Practices

### 1. Component Organization

```javascript
// ✅ Consistent structure
const MyComponent = ({ prop1, prop2 }) => {
    // 1. Hooks
    const { user } = useAuth();
    const [state, setState] = useState(null);
    
    // 2. Derived state
    const isValid = useMemo(() => validate(state), [state]);
    
    // 3. Effects
    useEffect(() => {
        // side effects
    }, []);
    
    // 4. Event handlers
    const handleClick = useCallback(() => {
        // handler logic
    }, []);
    
    // 5. Early returns
    if (!user) return null;
    
    // 6. Render
    return (
        <div>
            {/* JSX */}
        </div>
    );
};
```

### 2. Avoid Inline Functions

```javascript
// ❌ BAD: New function on every render
<button onClick={() => handleClick(item.id)}>Click</button>

// ✅ GOOD: Memoized or curry pattern
const handleItemClick = useCallback((id) => {
    handleClick(id);
}, [handleClick]);

<button onClick={() => handleItemClick(item.id)}>Click</button>

// Or even better: dedicated component
<ClickableItem item={item} onClick={handleClick} />
```

### 3. Proper Dependency Arrays

```javascript
// ❌ BAD: Missing dependencies
useEffect(() => {
    fetchData(userId);
}, []); // userId not in deps!

// ✅ GOOD: All dependencies listed
useEffect(() => {
    fetchData(userId);
}, [userId]);
```

---

## 🎯 PROJECT-SPECIFIC ADAPTATIONS

> **Note:** This project has specific requirements that may deviate from general best practices. **User preferences override general standards.**

### This Project's Priorities:

1. **Exact Copy When Referenced**
   ```javascript
   // When user says: "giống như X"
   // General standard: Implement similar approach
   // THIS PROJECT: Copy X exactly, only modify requested differences
   
   // Process:
   // 1. View reference file FIRST
   // 2. Copy exact structure/format
   // 3. Modify ONLY what user explicitly requests
   ```

2. **Simple Over Scalable**
   ```javascript
   // General standard: Design for scalability
   // THIS PROJECT: Simplest working solution first
   
   // ❌ Don't build for future requirements
   // ✅ Build exactly what's needed now
   // ✅ Refactor when actually needed
   ```

3. **Scope Discipline**
   ```javascript
   // General standard: Fix related issues while in the area
   // THIS PROJECT: Fix ONLY what's in task scope
   
   // ❌ Don't modify unrelated code
   // ❌ Don't "improve" things not requested
   // ✅ Stay focused on the task
   ```

4. **Incremental Development**
   ```javascript
   // General standard: Complete, polished features
   // THIS PROJECT: Small, reviewable changes
   
   // ✅ One feature at a time
   // ✅ Easy to review changes
   // ✅ Quick iterations
   ```

### User Feedback Patterns:

**Common corrections:**
- "Chưa giống hoàn toàn" → View reference file FIRST
- "Có liên quan gì đến phần X" → Stayed outside scope
- "Đơn giản hơn" → Over-engineered the solution

**Success patterns:**
- View Mobile reference → Copy exact → Adapt layout = ✅
- Small focused changes = ✅
- Clear, simple code = ✅

### Adaptation Strategy:

```
BEFORE EVERY IMPLEMENTATION:
1. Read LEARNING_LOG.md - Check recent user feedback
2. Check project-specific rules
3. Verify approach matches user preferences
4. Ask if unsure, don't assume

AFTER USER FEEDBACK:
1. Understand what went wrong
2. Update LEARNING_LOG.md
3. Update relevant skill/playbook
4. Apply immediately to current work
```

---

## 📚 Summary: The Golden Rules

1. **KISS** - Simple > Clever
2. **DRY** - Extract duplicates
3. **YAGNI** - Build what you need now
4. **SRP** - One responsibility per function/component
5. **Meaningful names** - Code reads like prose
6. **Small functions** - Max 50 lines
7. **Composition** - Build complex from simple
8. **No magic** - Constants over literals
9. **Test early** - Write testable code
10. **Refactor often** - Improve continuously

---

## 🎯 Daily Practice

**Every time you write code, ask:**

1. Is this the simplest way?
2. Have I named this clearly?
3. Is this function < 50 lines?
4. Am I repeating myself?
5. Would I understand this in 6 months?

**If answer is "no" to any → Refactor immediately!**

---

**Remember:** Clean code is not about being perfect. It's about being **clear, simple, and maintainable**. Code is read 10x more than it's written. Write for the next developer (including future you).
