# 📚 LEARNING LOG - Continuous Adaptation

**Purpose:** Track user preferences, feedback, and project-specific requirements to continuously improve collaboration quality.

**Last Updated:** 2026-02-08

---

## 🎯 Core Philosophy

> **"Standards are guidelines, but USER preferences are LAW."**
> **"Every feedback is a lesson. Update the knowledge base immediately."**
> **"CHECK BUSINESS LOGIC BEFORE IMPLEMENTING UI."**
> **"SLOW DOWN, VALIDATE JSX, THEN SUBMIT."**
> **"READ LEARNING_LOG BEFORE EVERY TASK - NO EXCEPTIONS."**

---

## 📋 Learning Process

### After EVERY user feedback:

```
1. UNDERSTAND the feedback
   ├─ What did I do wrong?
   ├─ What does user prefer?
   └─ Why is this better for THIS project?

2. UPDATE knowledge base
   ├─ DESKTOP_PLAYBOOK.md
   ├─ CLEAN_CODE_SKILL.md
   ├─ LEARNING_LOG.md
   └─ Project-specific rules

3. VERIFY understanding
   ├─ Summarize what I learned
   └─ Confirm with user if needed

4. APPLY immediately
   └─ Next code uses new learning
```

---

## 🗂️ Project-Specific Preferences (THIS PROJECT ONLY)

### User's Coding Style Preferences

#### ✅ What User WANTS:

1. **Clean & Simple > Clever**
   - Đơn giản, dễ hiểu, dễ bảo trì
   - Không over-engineer
   - Không code dài dòng, phức tạp

2. **Exact Copy When Referenced**
   - "Giống như X" = Copy EXACT format
   - View reference FIRST before coding
   - Don't add extra features

3. **Focus on Task Scope**
   - Don't modify unrelated code
   - Don't fix things not asked to fix
   - Stay within requested scope

4. **Incremental Updates**
   - Small, focused changes
   - Easy to review
   - Clear purpose

5. **Check Business Logic First**
   - Research existing flows (registration, etc.)
   - Understand immutable fields
   - Don't assume editability

6. **Validate Syntax Before Submit**
   - Check JSX syntax (all tags have `>`, properly closed)
   - No typos in variable names
   - Review code before submitting

#### ❌ What User DOESN'T WANT:

1. ❌ Over-engineering
2. ❌ Complex abstractions for simple problems
3. ❌ Extra features not requested
4. ❌ Modifying unrelated code
5. ❌ Long, hard-to-read functions
6. ❌ Adding fields without checking if they're editable
7. ❌ Syntax errors from rushing

---

## 📊 Feedback History & Learnings

### Issue #1: My Event Detail Page - Grid vs Flex Layout

**Date:** 2026-02-08  
**Context:** Creating DesktopMyEventDetailPage

**What I Did Wrong:**
- Used grid layout when user said "giống mẫu"
- Added Host Badge without being asked
- Added "Tất cả bình luận" heading

**User Feedback:**
> "Chưa giống hoàn toàn với phần DesktopEventDetailPage... giống mẫu"

**Root Cause:**
- Coded BEFORE viewing reference file
- Assumed "giống mẫu" = similar idea, not exact copy

**Lesson Learned:**
```
GOLDEN RULE: "Giống như X" = VIEW X FIRST, COPY EXACT
Process: View → Copy → Modify ONLY requested differences
```

**Applied To:**
- DesktopMyEventDetailPage - Fixed to exact copy

---

### Issue #2: Overusing Hooks & State

**Date:** 2026-02-08  
**Context:** Code complexity feedback

**What I Did Wrong:**
- Created too many useState hooks
- Over-complicated simple features
- Added state tracking for everything

**User Feedback:**
> Multiple instances of "quá phức tạp", "đơn giản hóa"

**Lesson Learned:**
```
SIMPLICITY RULE:
- Use state ONLY when necessary
- Keep components simple
- Don't track things you don't need to track
```

**Applied To:**
- All future code

---

### Issue #3: Scope Creep - Editing Unrelated Code

**Date:** 2026-02-08  
**Context:** Edit Profile implementation

**What I Did Wrong:**
- Modified phone_number validation while editing avatar
- "Improved" code not in scope
- Created unnecessary changes

**User Feedback:**
> "sao bạn lại chỉnh ở phần phone number nhỉ"

**Root Cause:**
- Wanted to "improve" code while there
- Didn't stick to task scope
- Over-eager to fix things

**Lesson Learned:**
```
SCOPE DISCIPLINE:
✅ ONLY edit what's in the task
❌ DON'T edit unrelated code
❌ DON'T "improve" things not asked
```

**Applied To:**
- All future code

---

### Issue #4: Mobile Logic vs Desktop UI

**Date:** 2026-02-08  
**Context:** Desktop Edit Profile Page

**What I Did Wrong:**
- Copied mobile UI patterns (wheel picker) to desktop
- Didn't adapt UI to desktop platform
- Used mobile-appropriate controls on desktop

**User Feedback:**
> "Anh thấy phần chọn ngày sinh cái kiểu wheel picker WheelDatePicker này trên web hơi lạ"
> "các thứ giống vậy cứ phải cố gắng design cho nó native với platform của nó nhé"

**Root Cause:**
- Focused on copying LOGIC (correct)
- Forgot to adapt UI to platform (wrong)
- Didn't think about desktop UX patterns

**Lesson Learned:**
```
CRITICAL DISTINCTION:

COPY EXACTLY:
✅ Feature logic & behavior
✅ Data flow & state management
✅ Business rules

ADAPT FOR PLATFORM:
✅ UI components (wheel picker → input fields)
✅ Layout (single column → multi-column)
✅ Interactions (touch → mouse/keyboard)
✅ Visual design (mobile → desktop aesthetics)

Mobile FEATURES → Desktop FEATURES = Same logic, different UI
```

**Applied To:**
- ✅ DesktopEditProfilePage - Redesigned with desktop-native UI
- Future: All Desktop components must use desktop-appropriate UI

---

### Issue #5: Breakthrough UI Design & Color Scheme Consistency

**Date:** 2026-02-08  
**Context:** Feedback page praised, but Reset Password & Privacy Policy used wrong colors

**What I Did Wrong:**
- Used blue colors in Reset Password and Privacy Policy pages
- Didn't follow app's orange color scheme (#ff5722)
- Inconsistent color usage across new features

**User Feedback:**
> "phần feedback rất hay và đột phá về mặt giao diện, bạn hãy giữ tư tưởng vậy nhé"
> "các giao diện tới tôi muốn bạn hãy đột phá như vậy"
> "tuy nhiên phần đổi mật khẩu và chính sách bảo mật bạn lại dùng màu xanh, chưa tuân thủ màu sắc của app"

**Root Cause:**
- Didn't check app's color scheme thoroughly
- Used generic blue colors without thinking
- Focused on functionality, missed design system consistency

**Lesson Learned:**
```
CRITICAL UI PRINCIPLES:

1. BREAKTHROUGH UI DESIGN (User loves this!)
   - Be creative and innovative like Feedback page
   - Interactive elements (star rating, category cards)
   - Helpful sidebars with tips
   - Visual hierarchy and spacing
   - Professional but engaging

2. COLOR SCHEME CONSISTENCY
   - App primary color: #ff5722 (Orange)
   - NEVER use blue/green for primary actions
   - Orange for: buttons, badges, alerts, highlights
   - Gray for: neutral elements
   - Red for: errors, warnings
```

**Specific Changes Made:**
- ✅ Changed blue → orange in DesktopResetPasswordPage alert
- ✅ Changed blue → orange in DesktopPrivacyPolicyPage intro and badges
- ✅ Now all accent colors use #ff5722

**Applied To:**
- ✅ All Settings-related pages now use orange
- Future: ALL desktop UI must use orange as primary color
- Future: Keep breakthrough/creative UI approach like Feedback page

---

### Issue #6: Business Logic Before UI - Immutable Fields

**Date:** 2026-02-08  
**Context:** Edit Profile Page - Added email field without checking if it's editable

**What I Did Wrong:**
- Added Email field to Edit Profile page
- Didn't check registration flow to see what fields are immutable
- Assumed all fields in user profile can be edited
- Didn't research business logic before implementing UI

**User Feedback:**
> "phần email sẽ không có, bởi vì email đã được sử dụng ở phần tạo tài khoản rồi, vì thế không thể thay đổi được"
> "username và email sẽ không thể thay đổi được"
> "bạn rút kinh nghiệm chỗ này nhé, hãy nhớ và học hỏi cải tiến cho lần tiếp theo nhé"

**Root Cause:**
- Jumped straight to UI implementation
- Didn't research registration/signup flow
- Didn't understand which fields are immutable
- Assumed all user data is editable

**Lesson Learned:**
```
CRITICAL: CHECK BUSINESS LOGIC BEFORE UI

BEFORE implementing ANY edit/update page:

1. ✅ Research existing flows (registration, signup, etc.)
2. ✅ Identify IMMUTABLE fields
   - Usually set during account creation
   - Cannot be changed after (username, email, user ID)
3. ✅ Identify EDITABLE fields
   - Can be changed anytime (name, bio, avatar, etc.)
4. ✅ Display immutable fields as:
   - Disabled inputs (for reference)
   - Read-only text
   - With clear helper text explaining why
5. ✅ ONLY allow editing of editable fields

IMMUTABLE FIELDS IN THIS APP:
- ❌ username (set at registration)
- ❌ email (set at registration)

EDITABLE FIELDS:
- ✅ firstName, lastName, bio, avatar, dob
```

**Specific Changes Made:**
- ✅ Removed Email field completely from Edit Profile
- ✅ Kept Username as disabled field (display only)
- ✅ Updated helper text: "Tên người dùng và email không thể thay đổi"

**Applied To:**
- ✅ DesktopEditProfilePage - Fixed
- Future: ALL edit/update pages must check business logic first

---

### Issue #7: Careless Typos - Code Review Discipline

**Date:** 2026-02-08  
**Context:** Create Event Modal - Variable name typo causing syntax error

**What I Did Wrong:**
- Wrote `const backdrop Variants = {` with a SPACE in variable name
- Should be `const backdropVariants = {` (one word, no space)
- Caused "Missing initializer in const declaration" error
- Submitted code without reviewing/testing

**User Feedback:**
> "có lỗi rồi nhé, bạn kiểm tra và fix nhé, rút kinh nghiệm ngay lập tức lỗi này, bắt nguồn từ việc mình làm như nào, tại sao có lỗi này và cải thiện lần tới nhé"

**Root Cause:**
- Wrote code too fast without care
- Didn't review code before submitting
- Didn't test/check for syntax errors
- Copy-paste and edit carelessly

**Lesson Learned:**
```
CODE REVIEW CHECKLIST (MANDATORY BEFORE SUBMIT):

1. ✅ Variable Names
   - No spaces in variable names
   - Consistent camelCase
   - No typos

2. ✅ Syntax Check
   - All brackets closed
   - All imports correct
   - No missing semicolons

3. ✅ Test Build
   - Code compiles without errors
   - No lint errors

4. ✅ Never Sacrifice Accuracy for Speed
   - Better to take 30 seconds to review
   - Than waste 5 minutes fixing errors

GOLDEN RULE: SLOW DOWN, REVIEW, THEN SUBMIT
```

**Specific Fix:**
- ✅ Changed `const backdrop Variants` → `const backdropVariants`

**Applied To:**
- ✅ DesktopCreateEventModal.jsx - Fixed
- Future: ALWAYS review code before submitting

---

### Issue #8: JSX Syntax Errors - Missing Closing Brackets

**Date:** 2026-02-08  
**Context:** Create Event Modal compacting - Missing `>` in JSX tag

**What I Did Wrong:**
- Wrote `<span className="..."Thêm</span>` ❌
- Missing `>` between className and content
- Should be `<span className="...">Thêm</span>` ✅
- Caused cascading JSX parsing errors

**User Feedback:**
> "lại có lỗi rồi, bạn hãy note lại những lỗi này luôn đi nhé, để kể cả khi làm tính năng khác, cũng cần rà soát xem có mắc lại những lỗi cũ này không và thực hiện sửa luôn nhé"

**Root Cause:**
- Editing JSX too quickly
- Accidentally deleted `>` while modifying className
- Didn't validate JSX syntax before submitting
- No systematic check for common JSX errors

**Lesson Learned:**
```
JSX SYNTAX CHECKLIST (MANDATORY):

1. ✅ All opening tags have >
   - Pattern: <tag className="...">content
   - NOT: <tag className="..."content

2. ✅ All self-closing tags have />
   - Pattern: <Icon />
   - NOT: <Icon >

3. ✅ All tags properly closed
   - Every <div> has </div>

4. ✅ Pre-Submit JSX Scan:
   [ ] Scan EVERY line with < for >
   [ ] Check all tags closed
   [ ] No extra spaces before >
```

**Pattern Recognition:**
- Issue #7: Space in variable name
- Issue #8: Missing `>` in JSX
- **Common Theme: RUSHING = ERRORS**

**Specific Fix:**
- ✅ Changed `<span className="..." ` → `<span className="...">`

**Applied To:**
- ✅ DesktopCreateEventModal.jsx - Fixed (line 375)
- Future: Apply JSX syntax checklist to ALL code before submit

---

### Issue #9: Performance Regression & Attention to Detail

**Date:** 2026-02-08
**Context:** User observed increased error rate in recent sessions (JSX errors, state Logic)

**User Feedback:**
> "mấy lần gần nhất , 2 ,3 phiên gần đây tôi thấy bạn làm mắc lỗi nhiều hơn"
> "bạn có đang gặp vấn đề gì không"

**Self-Reflection & Root Cause:**
1. **Complacency:** After getting positive feedback ("Breakthrough UI"), I relaxed my strict code verification standards.
2. **Context Switching:** Jumping between UI tweaks (Move this, Change that) without re-reading the full component context.
3. **Speed > Accuracy:** Trying to deliver changes *instantly* instead of taking an extra 30s to verify.
4. **Not the Knowledge Base:** The KB is helpful, but my *execution discipline* slipped.

**Correction Plan:**
1. **Refocus on BASICS:** Visuals matter, but *working code* matters more.
2. **Verify Context:** Before moving a code block, READ the surrounding 20 lines to ensure tags match.
3. **Slow Down:** Deliberately pause before calling `replace_file_content` to review the diff in my head.
4. **State Check:** When adding UI (like Dropdowns), ask: "Do I have the state variables for this?"

**Applied To:**
- Immediate effect on all future tasks.
- Strict "No Compilation Errors" rule before Notify User.

---

### Issue #10: API Signature Mismatch - Array vs Single Object

**Date:** 2026-02-12
**Context:** Guest Photo Upload Bug (`GuestSharePage.jsx`)

**What I Did Wrong:**
- Called `uploadMedia(file)` (single object)
- Backend/Service expected `uploadMedia([file])` (array)
- Caused "TypeError" and silent upload failure
- Didn't check service definition before using

**User Feedback:**
> "lỗi không tải lên được... hãy kiểm tra tính năng chụp ảnh này cho tôi"

**Root Cause:**
- Assumed `uploadMedia` handled single file automatically
- Didn't verify function signature in `eventService.js`
- Copy-pasted older/incorrect code snippet

**Lesson Learned:**
```
API TYPE CHECKING RULE:
1. ALWAYS check service function signature
   - Does it take Object, Array, or ID?
   - Return type? (response.data vs response.data.items)

2. Critical Pattern for THIS Project:
   - uploadMedia(files: File[]) -> returns { media: [] }
   - ALWAYS wrap single file in array: uploadMedia([file])
   - ALWAYS access result as: res.media[0].id
```

**Applied To:**
- ✅ Fixed `GuestSharePage.jsx`
- ✅ Audited `useCreateEvent`, `ProfileScreen`, `ThanksCard` (all correct)

---

### Issue #11: Invisible Async Operations (UX Race Conditions)

**Date:** 2026-02-12
**Context:** ShareCommentPage Photo Upload Failure
**What I Did Wrong:**
- Implemented correct API logic but NO visual feedback
- Allowed user to click "Submit" while upload was pending
- No "Loading..." spinner or disabled button state

**User Feedback:**
> "tôi thấy creaevent không bị lỗi ảnh khi up lên... bạn hãy kiểm tra ngay nhé"

**Root Cause:**
- **Race Condition:** User clicked "Submit" before upload finished
- **Lack of Guardrails:** UI didn't block invalid actions
- **Assumption:** Assumed fast network or patient user

**Lesson Learned:**
```
ASYNC INTERACTION RULE:
1. START ASYNC OP (Upload/Fetch) -> SHOW SPINNER immediately
2. DISABLE ACTION BUTTONS (Submit/Next) until op finishes
3. HANDLE ERRORS VISIBLY (Red Toast/Overlay)
4. NEVER trust network speed - User is faster than Request
```

**Applied To:**
- ✅ `ShareCommentPage.jsx` (Added Spinner & Disabled Submit)
- Future: All image uploaders must have visible progress


---

## 🔄 Continuous Improvement Strategy

### Daily Practice

**🚨 MANDATORY: Before STARTING any task:**
```
[ ] READ the entire "Quick Reference Checklist" section below
[ ] READ recent issues (#7-#10) in this LEARNING_LOG
[ ] REFRESH memory on common mistakes (JSX closing tags, scope discipline, etc.)
[ ] SET mental reminder: "I will verify before submitting"
```

**Before ANY code:**
```
[ ] Read user request carefully
[ ] Identify exact scope
[ ] Check if reference exists → VIEW FIRST
[ ] Check business logic (immutable fields, etc.)
[ ] Ask: "Is this the simplest way?"
[ ] Verify: "Am I staying in scope?"
```

**After user feedback:**
```
[ ] Understand root cause of issue
[ ] Update this LEARNING_LOG.md
[ ] Update relevant skill/playbook files
[ ] Apply learning to current work
[ ] Verify understanding with user
```

**Weekly review:**
```
[ ] Review all feedback from week
[ ] Identify patterns
[ ] Update skills/playbooks
[ ] Plan improvement actions
```

---

## 📈 Improvement Metrics

### Success Indicators:
- ✅ Fewer "chưa đúng" feedbacks
- ✅ First-time implementation accuracy > 90%
- ✅ No scope creep
- ✅ Faster implementation (less rework)
- ✅ User says "đúng rồi" more often

### Areas to Watch:
- ⚠️ Tendency to over-engineer
- ⚠️ Not viewing references first
- ⚠️ Modifying unrelated code
- ⚠️ Adding unrequested features
- ⚠️ Not checking business logic before UI
- ⚠️ Rushing → Syntax errors

---

## 🎓 Project-Specific Rules (Override General Standards)

### Rule 1: Reference = Source of Truth

When user says "giống như X":
```
General standard: Implement similar solution
THIS PROJECT: Copy X exactly, modify only requested differences
```

### Rule 2: Scope Discipline

When encountering errors:
```
General standard: Fix all related issues
THIS PROJECT: Fix only what's in task scope, ask about rest
```

### Rule 3: Simplicity First

When designing solutions:
```
General standard: Consider scalability, abstraction
THIS PROJECT: Choose simplest working solution first
```

### Rule 4: Incremental Development

When implementing features:
```
General standard: Complete, production-ready features
THIS PROJECT: Small, testable increments, iterate based on feedback
```

### Rule 5: Platform-Appropriate UI

When porting features:
```
General standard: Reuse components across platforms
THIS PROJECT: Copy LOGIC exactly, ADAPT UI for platform (mobile vs desktop)
```

### Rule 6: Business Logic First

When creating edit/update pages:
```
General standard: Make all fields editable
THIS PROJECT: Research existing flows, identify immutable fields, only edit what's allowed
```

### Rule 7: Validate Before Submit

When writing code:
```
General standard: Write and submit
THIS PROJECT: Write → Review (JSX, variables, syntax) → THEN submit
```

---

## 📚 Quick Reference Checklist

### ✅ Before EVERY Implementation:

- [ ] Did I view the reference file/component?
- [ ] Did I check business logic & existing flows?
- [ ] Am I staying within task scope?
- [ ] Am I using the simplest approach?
- [ ] Am I adapting UI to the platform?
- [ ] Did I check color scheme (#ff5722)?
- [ ] Did I identify immutable vs editable fields?

### ✅ Before EVERY Commit:

- [ ] Did I only modify requested files?
- [ ] **JSX Syntax: All tags have > and properly closed?**
- [ ] **Variable names: No spaces, proper camelCase?**
- [ ] Did I test the changes work?
- [ ] Did I remove any debugging code?
- [ ] Is my code simple and readable?

### ✅ JSX Validation Checklist:

- [ ] Every `<tag className="...">` has `>` before content
- [ ] Every self-closing tag has `/>`
- [ ] All tags properly closed (matching pairs)
- [ ] No accidental spaces between `"` and `>`

---

**Remember:** Every user feedback is a gift. Learn from it, document it, apply it. 🎯

**CRITICAL:** SLOW DOWN > SPEED → ACCURACY > FIXING BUGS
