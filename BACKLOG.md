# BACKLOG — Bubble Tea Training App

## Status
App is functionally complete:
- multi-role system (trainee / manager / owner)
- SQLite persistence
- assignment + submission + review flow
- AI-generated exam drafts (v5 targeted variety)
- navigation and UX baseline complete

Next phase: QA → then implement backlog items below.

---

# 🔥 HIGH PRIORITY

## 1. AI Question Generation Refinement (v6)

### Problem
- Still not truly "weighted balanced"
- Some bias / incorrect distribution remains

### Goal
Improve AI to:
- reflect trainee weakness more accurately
- avoid subtle bias (e.g., over-favoring certain sugar/size)
- improve question quality consistency

### Scope
- refine backend scoring logic (NOT just prompt)
- improve pattern inference
- adjust weighting between:
  - weak areas
  - sugar patterns
  - size patterns
- improve recipe matching reliability

### DO NOT
- break answer safety (v3)
- allow AI to generate answer keys

---

## 2. Email Notification System

### Goal
Add email communication layer.

### Triggers
- Exam assigned → email trainee
- Exam submitted → email manager + owner
- Review completed → email trainee

### Requirements
- simple SMTP or email service (no overengineering)
- configurable sender email
- clear templates

### Notes
- emails should include:
  - trainee name
  - exam info
  - action link (if possible)

---

## 3. User Registration + Identity System

### Goal
Replace static users with real user creation.

### Requirements
- registration fields:
  - username
  - first name
  - last name
  - email
  - password
- default role = trainee
- owner can assign manager role

### Also includes:
- email stored for future communication

---

## 4. Owner Role Management

### Goal
Owner manages roles.

### Features
- list all users
- show:
  - trainees
  - managers
- promote trainee → manager
- demote manager → trainee

### Constraints
- only owner can do this
- no delete user required yet

---

# 🟡 MEDIUM PRIORITY

## 5. Trainee History + Report + PDF Export

### Goal
Make training data usable.

### Features
- trainee history page (already exists → enhance)
- performance summary
- export to PDF

### Include
- weak areas
- repeated mistakes
- exam history
- scores

---

## 6. Trainee Data Reset (with Action Log)

### Goal
Allow reset of trainee progress.

### Who
- manager
- owner

### Behavior
- reset:
  - submissions
  - history
  - weak areas
- log the action

---

## 7. Reset History (Owner Only)

### Goal
Owner visibility into resets.

### Features
- list all reset actions
- include:
  - who performed reset
  - which trainee
  - timestamp

---

## 8. AI Draft → Approval → Assignment Flow

### Problem
AI draft is currently display-only

### Goal
Complete AI workflow

### Flow
- manager generates draft
- manager/owner approves
- system converts draft → assignment
- assign to trainee

---

# 🟢 LOW PRIORITY

## 9. Trainee Progress Summary View

### Goal
Give trainee feedback

### Show
- weak areas
- progress over time
- what to improve

---

## 10. Identity Management Improvements

### Features
- change password
- update email
- initial owner account setup

### Requirements
- owner account created on first run
- all users can:
  - change password
  - update email

---

# 🧠 RULES FOR FUTURE DEVELOPMENT

- Each slice must be:
  - testable
  - visible
  - end-to-end

- Avoid:
  - micro-slices
  - invisible backend-only changes

- AI rules:
  - AI suggests
  - backend decides
  - data is source of truth

- MVP philosophy:
  - build working version first
  - refine later

---

# NEW BACKLOG — Post-Final-QA Fixes / Enhancements

## High Priority

### 1. New Users Should Start From Exam #1

**Problem**
- New users are currently starting from Exam #4 or later.

**Expected Behavior**
- Every new trainee should start from Exam #1.
- Exam numbering should be trainee-specific, not global.

**Requirement**
- Determine next exam number based on that trainee’s own history.
- If trainee has no history, next exam = Exam #1.

---

### 2. Self Email Update After Login

**Problem**
- Email works, but manager has invalid email.
- Since we are not verifying email, users may enter typos.

**Expected Behavior**
- Every logged-in user should be able to update their own email.

**Requirement**
- Add/confirm account settings page allows:
  - update own email
  - save changes
  - use updated email for future notifications

**Note**
- No email verification required for MVP.

---

### 3. Clean Database Reset for Full QA

**Goal**
Create a clean local QA database state.

**Requirement**
- Remove all records except preset owner account.
- Keep only:
  - owner user
  - owner login credentials
- Clear:
  - trainees
  - managers
  - assignments
  - submissions
  - reviews
  - AI drafts
  - reset logs
  - test users

**Purpose**
- Recreate accounts manually
- Assign roles manually
- Run full QA from clean state

---

## Medium / High Priority

### 4. Partial Approval for AI Draft Questions

**Problem**
- AI generates 10 questions.
- If manager dislikes 1 question, regenerating all 10 can become endless.

**Expected Behavior**
- Manager can approve some questions from a draft.
- Example:
  - AI generates 10 questions
  - manager approves 7
  - manager requests 3 replacement questions
  - system generates only the missing 3

**Requirement**
- Add per-question approval state inside AI draft workflow.
- Manager can mark questions as:
  - approved
  - needs replacement
- Regeneration should preserve approved questions.
- New generation should only fill missing/rejected slots.
- Final draft can only be assigned when required question count is complete and validated.

**Important Rule**
- Backend answer safety still applies.
- AI cannot generate trusted answers.
- Replacement questions must pass same validation.

---

### 5. AI Draft Control — Partial Approval + Manual Question Builder

**Problem**
- AI generates 10 questions at once.
- If manager dislikes even 1 question, regenerating all can lead to inefficient loops.
- Manager needs finer control over:
  - keeping good questions
  - regenerating only missing ones
  - manually creating specific questions

---

**Expected Behavior**

Manager can:
1. Select (check) good questions from AI draft
2. Regenerate ONLY missing questions
3. Avoid duplicates from previously accepted questions
4. Manually create specific questions when needed

---

**Core Workflow**

### A. Draft Selection Logic

- Each drafted question has a checkbox
- Checked = "approved / keep"
- Unchecked = "replace / editable"

Example:
- AI generates 10 questions
- Manager checks 7
- Clicks "Regenerate"
- System generates ONLY 3 new questions

---

### B. Regeneration Rules

- Regeneration must:
  - preserve checked questions
  - only generate missing count
  - avoid duplicates from checked questions

- Every regeneration request includes:
  - list of drinks/questions to avoid
  - derived from ALL currently checked questions

- Avoid list grows over time:
  - first generation → empty
  - second generation → avoid previous selections
  - continues accumulating

---

### C. Dynamic Control Logic

- Manager can:
  - check/uncheck questions anytime
- System behavior:
  - checked count determines remaining slots

Example:
- 10 total required
- 7 checked → generate 3
- later 9 checked → only 1 slot left
- manual + AI generation must respect remaining slots

---

### D. Manual Question Creation

Each unchecked question has:
- button: `Manually Create`

Click leads to a **Manual Question Builder Page**

---

### E. Manual Question Builder Page

Manager can construct a question using structured inputs:

#### Step-by-step selection (dependent dropdowns)

1. Tea Category (dropdown)
2. Tea Name (filtered by category)
3. Size (dropdown)
4. Sweetness (dropdown)
5. Ice level if applicable
6. Test Area (multi-select listbox), examples:
   - tea base
   - milk amount
   - sugar level
   - toppings
   - temperature
   - etc.

Selections are:
- driven by recipe database
- dynamically filtered (like car selection: make → model → year)

---

### F. Manual Question Behavior

- Manager creates question → Save or Cancel
- After Save:
  - return to draft page
  - question is inserted into draft list
  - checkbox is pre-checked
- After Cancel:
  - return without changes

---

### G. Validation Rules

- Manual questions must pass same backend validation as AI:
  - recipe-backed answers only
  - valid blanks
  - no invalid combinations

---

### H. Assignment Readiness

- Draft can only be assigned when:
  - required number of questions is fully filled
  - all questions are validated
  - no missing slots

---

**Important Constraints**

- Do NOT allow AI or manual input to bypass backend answer validation
- Do NOT build full question editor yet
- Do NOT overcomplicate UI beyond necessary controls
- Keep draft model consistent with existing AI draft system

---

**Summary**

This feature turns AI draft into a **controlled generation system**:
- AI = generator
- Manager = curator
- Backend = validator

Result:
- no infinite regeneration loop
- precise control over exam composition


---

### 2. Start First Round With 10 Questions

**Problem**
- First exam round should now use 10 questions.

**Expected Behavior**
- Exam #1 should generate/assign 10 questions.

**Requirement**
- ensure first round / first assignment uses 10 questions consistently
- keep existing AI draft count at 10
- do not change grading/review logic

---

### 3. Remove Dummy Credentials From Login Page

**Problem**
- Login page still displays local test usernames/passwords.

**Expected Behavior**
- Remove dummy credentials from visible login UI.

**Requirement**
- remove seeded credential display
- keep owner seed account internally
- README can still document local owner credential if needed

---

### 4. Manual Create Polish / Continue Manual Create

**Problem**
- Manual create exists, but needs to be confirmed/polished as part of final QA.

**Expected Behavior**
- Manager can use `Manually Create` reliably for unchecked draft questions.

**Requirement**
- verify:
  - button only appears for unchecked questions
  - saved manual question becomes checked
  - cancel does nothing
  - no duplicate drink family allowed
  - approve guard still works