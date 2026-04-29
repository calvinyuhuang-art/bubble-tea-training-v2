# Codex Playbook — Bubble Tea Training v2

## Purpose
Track how we communicate with Codex and what works.

---

## Prompt 001 — Project Scaffold

### Goal
Create clean project foundation

### Prompt
Create a fresh project foundation in this folder for Bubble Tea Training v2.

Requirements:
- frontend: React + Vite
- backend: Express
- keep frontend and backend in separate folders
- create a clean structure for future role-based app development
- do not build features yet
- do not add database yet
- do not add auth yet
- just scaffold the project and explain the structure before making changes

### Result
- Codex proposed correct structure
- Approved and scaffolded

### Notes
- Good: asked for explanation before action
- Keep this pattern

---

## Prompt Pattern

### 1. Always define scope
- frontend only / backend only
- do NOT touch other parts

### 2. Always say what NOT to do
- prevents overbuilding

### 3. Ask for explanation BEFORE changes
- keeps control

---

## Observations

- Codex tends to:
  - assume missing requirements
  - overbuild if not constrained

- Best approach:
  - small slices
  - explicit boundaries

## Prompt 002 — Environment Setup

### Goal
Make frontend + backend run and connect

### Prompt
We need to make sure both frontend and backend can run locally.

Tasks:

1. Install dependencies:
- run npm install in both frontend and backend folders

2. Ensure backend runs:
- confirm server.js starts Express on port 3001
- confirm /health route works

3. Ensure frontend runs:
- confirm Vite dev server works on port 5173

4. Add a simple test in frontend:
- when App loads, call http://localhost:3001/health
- display the response on screen

5. Do NOT add any features
6. Do NOT modify project structure

Explain what you will do before running commands.

### Result
- frontend running on 5173
- backend running on 3001
- /health endpoint connected successfully

### Issues Encountered
- Port 3001 already in use (old process)
- Needed to kill existing process
- Codex attempted unnecessary dist cleanup

### Notes
- Approve process kill when expected
- Reject unrelated actions unless justified
- Codex may overreach (cleanup, rebuild, etc.)
- Always verify intention before approving

## Prompt 003 — Role-Based Login Shell

### Goal
Build the first real product feature: role-based login shell

### Prompt

We are starting the real app features now.

Build only the role-based login shell. Do not build exam logic yet.

Requirements:

Create a login page for three roles:
trainee
manager
owner
Keep it simple for now:
username input
password input
role selector
login button
No real auth backend yet.
Use mock login only for this slice.
After login, route user to a placeholder page based on role:
trainee -> trainee home
manager -> manager dashboard
owner -> owner dashboard
Add routing structure cleanly for future expansion.
Do not build actual exam, review, or admin features yet.

Explain the plan before making changes.


---

### What Happened
- Codex initially attempted to install `react-router-dom` before explaining
- Execution was stopped and redirected into planning mode
- Codex then produced a clean, structured implementation plan
- Plan included proper routing structure, role separation, and minimal scope
- After approval, implementation completed successfully

---

### Result
- Login page implemented
- Role-based routing working:
  - trainee → /trainee
  - manager → /manager
  - owner → /owner
- Clean routing structure added
- Mock session implemented using sessionStorage
- No unnecessary features added

---

### What Worked Well
- Forcing planning step produced high-quality architecture
- Explicit constraints prevented overbuilding
- Small slice scope kept implementation clean
- Codex followed instructions well after correction

---

### Lessons
- Codex can produce strong plans when forced into planning mode
- Dependency installation is often triggered prematurely
- Clear constraints + approval step = high-quality output

---

### Rule Reinforced
- Always require plan before execution
- Always review dependencies before approving install
- Keep slices small and focused

## Prompt 004 — Force Plan-Only Mode

### Goal
Stop Codex from executing before approval and force it into planning mode

### Prompt
Stop. Do not execute anything yet.

First, explain your full plan for implementing the login system:
- what files you will create or modify
- what dependencies are needed
- how routing will be structured

Wait for my approval before making any changes.

### What Happened
- Codex attempted to install react-router-dom before explaining
- Execution was interrupted
- Codex switched to planning mode and produced a structured plan

### Result
- Execution successfully paused
- Plan became reviewable before any changes

### Rule Reinforced
- Always interrupt if Codex starts executing early
- Always force plan-only mode before approving changes


## Prompt 005 — Approval With Constraints

### Goal
Approve the login slice while preserving boundaries and preventing drift

### Prompt
Approved with two adjustments:

1. Proceed with react-router-dom.
2. Use sessionStorage only as temporary mock session for this slice, not as long-term auth design.

Also:
- keep App.jsx thin
- keep placeholder pages minimal
- do not add extra features
- do not remove backend code; only replace frontend placeholder UI as needed

Proceed.

### What Happened
- Codex executed only after approval
- Implementation followed constraints closely

### Result
- Role-based login shell working
- Clean routing structure
- No unnecessary features added

### Rule Reinforced
- Approval is where constraints must be locked in
- Never approve without reinforcing boundaries

### Final Outcome
- react-router-dom added successfully
- App.jsx kept thin
- clean route structure implemented
- mock session limited to sessionStorage for this slice
- role redirects working correctly
- backend untouched
- lint passed
- build passed
- generated dist removed after verification

## Prompt 006 — Grounded Multi-Blank Exam Planning

### Goal
Implement the trainee multi-blank exam foundation using grounded sample data

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing the multi-blank trainee exam foundation.

Scope:
- frontend only
- do not touch backend
- do not add grading logic
- do not add AI
- do not add database
- do not over-engineer

Tasks:

1. Create sample exam question data based on the grounded pattern from bobapop_excel_seed_for_codex.md
- location: frontend/src/features/exam/data/questions.js
- each question should support multiple blanks
- each blank should include:
  - answer
  - category
- use a small set of sample questions only

2. Create:
- frontend/src/pages/trainee/ExamPage.jsx

3. Exam page requirements:
- show exam title as Exam #1
- show a timer in the top-right corner
- render multiple questions
- each question can have multiple input fields
- store answers as arrays per question
- keep layout simple and readable
- add Submit button
- on submit, log structured answers to console only

4. Routing:
- add route /trainee/exam
- from TraineeHome, add a Start Exam button

5. Do not add result scoring yet
6. Do not add manager review yet
7. Do not add backend calls yet

Before making changes, explain:
- what files you will create or modify
- what sample question structure you will use
- how you will handle timer and answer state

What Happened
Codex read the project context, playbook, and grounded seed file first
Codex produced a clean scoped plan
The plan stayed frontend-only and did not drift into grading, AI, or backend work
The seed file successfully grounded the sample questions
What Worked Well
Giving Codex structured source material reduced guessing
Asking it to align to PROJECT_CONTEXT.md and CODEX_PLAYBOOK.md reinforced behavior
Requiring plan-first continued to work well
Lesson
Codex performs better when given:
project rules
workflow rules
grounded data examples
Raw spreadsheets are less useful than a structured seed file
Rule Reinforced
For domain-specific features, give Codex a grounded seed file before implementation
Always require alignment to project context and playbook

```md
## Prompt 007 — Approval With Data Shape Adjustment

### Goal
Approve the multi-blank exam slice while tightening the sample question structure

### Prompt
Approved with one adjustment:

Use this sample question shape:
- id
- questionText
- drinkCondition
- blanks

Each blank should include:
- prompt
- answer
- category

So the page shows a real question text, while drinkCondition stays as metadata.

Everything else in your plan is approved.
Proceed.

What Happened
Codex’s plan was approved with a small structural refinement
The refinement improved the data model without changing slice scope
Codex implemented the feature successfully
Result
Multi-blank exam foundation is now working
Exam page exists
Timer is visible
Multi-input questions render
Trainee answer state is stored as arrays
Submit logs structured answers only
Routing from trainee home to exam works
What Worked Well
Approval prompt was used to improve shape, not reopen scope
Small data-model correction made the feature more future-ready
Codex stayed within boundaries after approval
Lesson
Approval is a good point to tighten data structure
Small schema changes early prevent awkward refactors later
Rule Reinforced
Use approval step to refine data shape when needed
Do not widen scope during approval

### Final Outcome
- questions.js created with grounded multi-blank structure
- ExamPage.jsx implemented
- exam title (Exam #1) displayed
- timer working (MM:SS)
- multiple inputs rendered per question
- answers stored as arrays per question id
- structured answers logged on submit
- /trainee/exam route added and protected
- Start Exam button added to TraineeHome
- minimal styles added, no overdesign
- lint passed
- build passed
- dist cleaned after build

## Prompt 008 — Frontend Grading Foundation Planning

### Goal
Implement frontend-only grading for the trainee exam, including per-blank evaluation, sub-scores, and weak area aggregation

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing the frontend-only grading foundation for the trainee exam.

Scope:
- frontend only
- do not touch backend
- do not add AI
- do not add database
- do not add manager review
- do not over-engineer

Tasks:

1. Add grading logic for the existing multi-blank exam flow
- evaluate each blank independently
- comparison can be simple normalized string comparison for now
- no advanced fuzzy matching yet

2. For each question, compute:
- perBlankResults
- subScore in the form "2/3"
- finalCorrect
Rule:
- if any blank is incorrect, finalCorrect = false

3. On submit, instead of only console logging, navigate to a simple trainee result page

Create:
- frontend/src/pages/trainee/ExamSubmissionPage.jsx

4. Submission page should show:
- Exam #1
- each question
- each blank prompt
- trainee answer
- correct answer
- whether each blank was correct
- sub-score per question

5. Also compute weak areas:
- based on incorrect blanks only
- aggregate by blank category
- show a simple weak area summary section on the submission page

6. Do NOT show:
- overall percent score
- pass/fail
- manager review controls
- AI comments

7. Keep routing clean:
- after submit from /trainee/exam, navigate to the submission page
- pass structured result data cleanly

Before making changes, explain:
- what files you will create or modify
- what grading data shape you will use
- how weak area aggregation will work

What Happened
Codex aligned to project context, playbook, and grounded seed again
Codex proposed a clean frontend-only grading plan
The plan kept grading isolated from backend and manager workflow
A small grading utility module was proposed to keep page components clean
What Worked Well
Reusing the same control pattern kept scope tight
Asking for grading data shape before execution was especially useful
Weak area aggregation stayed aligned to per-blank category logic
Lesson
For logic-heavy slices, ask Codex to describe the output data structure before coding
Utility extraction is good when it reduces page complexity without widening scope
Rule Reinforced
For business logic slices, require the result data shape in the planning step
Keep core logic separate from UI when the separation is small and useful

## Prompt 009 — Approval With Preliminary Auto-Check Note

### Goal
Approve the grading slice while keeping trainee-facing output aligned with manager-review-first workflow

### Prompt
Approved with one adjustment:

On the submission page, add a short note that this is a preliminary auto-check and final scoring comes after manager review.

Everything else in your plan is approved.
Proceed.

What Happened
Codex implemented the frontend grading slice successfully
The trainee submission page now shows structured per-blank auto-check results
The extra note prevented the page from implying final evaluation authority
Result
per-blank grading working
sub-score per question working
finalCorrect logic implemented
weak area summary aggregated by incorrect blank category
submission page added
frontend flow now moves from exam to submission result page
no overall score shown
no manager review added
no backend, AI, or database added
What Worked Well
Approval step was used to align UI wording with product philosophy
Codex stayed within frontend-only scope
Logic and presentation stayed separated cleanly
Lesson
Wording matters just as much as logic in workflow-heavy products
Approval prompts are a good place to enforce product meaning, not just technical constraints
Rule Reinforced
Use approval to align user-facing language with business workflow
Do not let early auto-check logic look like final authority

### Final Outcome
- grading.js added for frontend-only grading logic
- normalized string comparison implemented
- per-blank grading working
- subScore per question working
- finalCorrect implemented with any-wrong = incorrect
- weak area aggregation by incorrect blank category working
- ExamPage now grades locally on submit
- submission result passed through router state
- ExamSubmissionPage created
- preliminary auto-check note added
- protected route /trainee/exam/submission added
- minimal result styles added
- lint passed
- build passed
- dist cleaned after verification

## Prompt 010 — Manager Review + Override Planning

### Goal
Implement manager review system with per-blank override and live recalculation

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing the manager review and override system (frontend only).

Scope:
- frontend only
- do not touch backend
- do not add database
- do not add AI
- do not over-engineer

Context:
- trainee submission already produces graded result
- this result is NOT final
- manager review determines final correctness

Tasks:
1. Create manager review page
2. Show per-blank data
3. Add override controls
4. Recalculate results after override
5. Update weak areas based on final results
6. Add route /manager/review

Before making changes, explain:
- file changes
- override state
- recalculation logic

What Happened
Codex aligned with context and playbook again
Produced a clean, well-structured plan
Introduced override state without mutating original data
Proposed separation of logic (review.js) from UI
What Worked Well
Explicit context + previous slices made planning stronger
Reusing result data shape avoided duplication
Local override state design was clean and scalable
Lesson
For complex logic slices, separation of:
original data
override state
computed result
is critical
Rule Reinforced
Never mutate original submission data
Always layer override state on top

---

```md
## Prompt 011 — Approval With UX Clarification

### Goal
Approve manager review while reinforcing system vs manager authority

### Prompt
Approved with two adjustments:

1. Clearly label:
- Auto Check
- Final Decision (Manager)

2. Label weak areas section as:
"Final Weak Areas (after manager review)"

Everything else is approved. Proceed.
What Happened
Codex implemented manager review system with overrides
UI now clearly distinguishes system vs manager decision
Weak area section reflects final (post-override) logic
Result
ReviewPage created
per-blank override controls working
override state stored separately from original data
live recalculation working
sub-score updates after override
question finalCorrect updates correctly
weak areas recomputed from final incorrect blanks
route /manager/review added
manager entry point added from dashboard
no backend, AI, or persistence added
What Worked Well
Approval step enforced product philosophy in UI
Codex respected separation between auto-check and final decision
Recalculation logic stayed consistent with earlier grading slice
Lesson
UI wording is part of system correctness, not just presentation
Manager authority must be visible, not implied
Rule Reinforced
Always show system vs human decisions explicitly
Final system state must reflect human override, not auto-check

### Final Outcome
- ReviewPage.jsx created
- mockSubmission.js added using trainee submission result shape
- review.js added for override and recalculation logic
- Auto Check and Final Decision clearly separated in UI
- per-blank override controls working
- overridden label shown when manager changes system result
- question subScore recalculates after override
- question finalCorrect recalculates after override
- Final Weak Areas (after manager review) updates from final incorrect blanks only
- protected /manager/review route added
- Review Exam entry added to ManagerDashboard
- minimal review styles added
- lint passed
- build passed
- dist cleaned after verification

## Prompt 012 — Trainee History / Profile Planning

### Goal
Implement a manager-facing trainee profile with multi-round history, weak areas, repeated weak areas, and recipe mistake tracking

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing the trainee history/profile slice (frontend only).

Scope:
- frontend only
- do not touch backend
- do not add database
- do not add AI
- do not over-engineer

Context:
- we already have trainee exam, submission auto-check, and manager review
- now we want a trainee profile view that represents multi-round training over time

Tasks:
1. Create trainee profile page
2. Create mock multi-round history data
3. Show:
   - trainee info
   - round history
   - current weak areas
   - repeated weak areas
   - recipe mistake history
4. Add route /manager/trainee-profile
5. Add entry from ManagerDashboard

Before making changes, explain:
- file structure
- mock data shape
- representation of repeated weak areas and recipe mistake history

What Happened
Codex aligned to context, playbook, and seed again
Produced a structured plan without introducing analytics complexity
Proposed mock aggregated data instead of building a calculation engine
What Worked Well
Codex respected slice scope and avoided overbuilding
Using pre-aggregated mock data kept UI realistic but simple
Data shape stayed aligned with earlier grading and review slices
Lesson
For early slices, mock aggregation is better than building full computation pipelines
Data realism does not require full implementation complexity
Rule Reinforced
Use mock aggregated data when persistence layer does not exist yet
Do not prematurely build analytics or aggregation engines

---

```md
## Prompt 013 — Approval With Naming + Expectation Alignment

### Goal
Approve trainee history slice while aligning naming and expectations with product model

### Prompt
Approved with two adjustments:

1. Rename "Repeated Mistakes" to "Repeated Weak Areas" for clarity and alignment with earlier concepts.

2. Add a small note on the page:
"This view is based on accumulated mock training data. Final implementation will use actual trainee history."

Everything else in your plan is approved.
Proceed.
What Happened
Codex implemented trainee profile page with mock multi-round data
Naming updated to "Repeated Weak Areas"
Page includes expectation-setting note
Result
TraineeProfilePage.jsx created
mockTraineeProfile.js added with multi-round data
route /manager/trainee-profile added and protected
entry point added from ManagerDashboard
profile shows:
trainee info
round history
current weak areas
repeated weak areas
recipe mistake history
no backend, persistence, AI, or analytics engine added
What Worked Well
Approval step aligned naming with system vocabulary
Mock aggregation enabled realistic UI without complexity
Codex stayed within scope and reused established data patterns
Lesson
Naming consistency matters across slices
Mock data can simulate system maturity before backend exists
Rule Reinforced
Maintain consistent domain language (weak areas vs mistakes)
Use UI notes to clarify temporary/mock behavior

### Final Outcome
- mockTraineeProfile.js created with multi-round trainee data
- TraineeProfilePage.jsx created
- trainee profile header implemented
- mock-data expectation note added
- training status and current exam displayed
- round history (Exam #1, #2, #3) displayed
- current weak areas displayed
- "Repeated Weak Areas" implemented
- recipe mistake history with miss counts displayed
- protected /manager/trainee-profile route added
- entry point added from ManagerDashboard
- minimal profile/history styles added
- secondary action button style added
- lint passed
- build passed
- dist cleaned after verification

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing the assignment flow slice (frontend only).

Scope:
- frontend only
- do not touch backend
- do not add database
- do not add AI
- do not over-engineer

Context:
- we already have trainee exam, submission auto-check, manager review, and trainee history/profile
- now we want a simple operational assignment flow that connects manager and trainee views

Tasks:
1. Create mock assignment data
2. Create manager assignment page
3. Show assigned exam on trainee home
4. Pass assigned exam context into exam page
5. Add /manager/assign route
6. Add entry from ManagerDashboard

Before making changes, explain:
- files
- data shape
- context flow
What Happened
Codex aligned to system context and previous slices
Produced a clean assignment plan without introducing persistence
Used mock data as single source of truth for assignment
What Worked Well
Codex reused established data patterns instead of inventing new ones
Context passing via navigation state was simple and effective
Fallback behavior (no assignment → default exam) preserved system stability
Lesson
Assignment is orchestration, not a data-heavy feature
Passing context is sufficient before persistence exists
Rule Reinforced
Use navigation state for temporary context before backend exists
Keep assignment logic simple until persistence layer is introduced

---

```md
## Prompt 015 — Approval With Empty-State + Mock Clarity

### Goal
Approve assignment flow while ensuring UI completeness and expectation clarity

### Prompt
Approved with two adjustments:

1. On TraineeHome, handle the case where no assignment exists:
   show "No assigned exam yet."

2. On AssignmentPage, add a note:
   "This assignment is part of a mock flow and is not persisted."

Everything else in your plan is approved.
Proceed.
What Happened
Codex implemented assignment flow with mock data
Added empty state handling for trainee side
Added expectation note on manager assignment page
Result
mockAssignments.js created
AssignmentPage.jsx created
/manager/assign route added and protected
entry point added from ManagerDashboard
TraineeHome shows assigned exam when present
TraineeHome shows "No assigned exam yet" when none exists
Start Exam passes assigned exam context via navigation state
ExamPage reads assigned exam context and updates title
grading logic updated to accept dynamic exam metadata
fallback to default exam preserved
minimal assignment styles added
lint passed
build passed
dist cleaned after verification
What Worked Well
Context flow connected previously isolated features
Small adjustment to grading utility enabled flexible exam identity
Mock assignment stayed simple and did not introduce premature complexity
Lesson
UI must handle both assigned and unassigned states
Context passing can connect system flows before persistence exists
Rule Reinforced
Always define both presence and absence states for new features
Prefer simple context passing before introducing storage or backend

### Final Outcome
- mockAssignments.js created with one mock trainee assignment
- AssignmentPage.jsx created
- assignment page shows trainee, current exam, assigned exam, and status
- mock assignment note added
- mock assign button added
- TraineeHome shows assigned exam when present
- TraineeHome shows "No assigned exam yet." when no assignment exists
- Start Exam now passes assigned exam context into /trainee/exam
- ExamPage reads assigned exam context from router state
- ExamPage uses assigned exam title when available
- fallback to Exam #1 preserved
- grading.js updated to accept dynamic examId and examTitle
- protected /manager/assign route added
- Assign Exam entry added to ManagerDashboard
- assignment and trainee panel styles added
- lint passed
- build passed
- dist cleaned after verification

## Prompt 016 — Backend Slice 1 Planning

### Goal
Create the first backend submission storage API with temporary persistence

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are starting backend work for Bubble Tea Training v2.

This is Backend Slice 1: trainee submission storage API.

Scope:
- backend first
- frontend only if needed for minimal integration
- do not add database yet
- do not add real auth yet
- do not add AI
- do not over-engineer

Goal:
Create a simple backend API that can receive and store trainee exam submissions, then return them for manager use.

Tasks:
1. Create backend submission module
2. Add endpoints:
   - POST /api/submissions
   - GET /api/submissions
   - GET /api/submissions/:id
3. Align payload with current frontend submission shape
4. Use simple temporary storage
5. Keep backend structure clean and minimal

Before making changes, explain:
- file changes
- persistence approach
- submission payload shape
- whether frontend integration should happen now
What Happened
Codex proposed a small, disciplined backend plan
Recommended in-memory storage for the first slice
Kept auth, database, AI, and broader persistence out of scope
Suggested backend-only first
What Worked Well
In-memory storage was the right first choice
Payload shape stayed aligned with existing frontend flow
Scope control remained strong even when backend was introduced
Lesson
First backend slice should establish API contract, not full infrastructure
Temporary storage is acceptable when the goal is validating shape and flow
Rule Reinforced
Start backend with the smallest useful contract
Avoid database/auth/ORM until the flow itself is validated

```md
## Prompt 017 — Approval With Minimal End-to-End Integration

### Goal
Approve backend slice while forcing one real frontend-to-backend flow

### Prompt
Approved with one adjustment:

Proceed with in-memory backend storage as planned.

Additionally:
- integrate minimal frontend submission:
  - when trainee submits exam, POST to /api/submissions
  - keep existing local behavior as fallback if request fails

Do NOT:
- connect manager review to backend yet
- refactor frontend architecture
- add complex loading or error handling

Everything else in your plan is approved.
Proceed.
What Happened
Codex implemented backend submission API
Minimal frontend submission integration was added
Existing local flow remained as fallback
Manager review/history stayed mock and untouched
Result
backend submission module added
POST /api/submissions working
GET /api/submissions working
GET /api/submissions/:id working
in-memory storage implemented as temporary backend persistence
frontend exam submission now posts to backend
local fallback behavior preserved if backend request fails
no database, auth, AI, assignment persistence, or frontend-wide refactor added
What Worked Well
One real end-to-end flow was connected without widening scope
Fallback behavior reduced fragility
Backend and frontend remained aligned on submission shape
Lesson
Backend should not stay isolated for too long
Connecting one real flow early gives better validation than backend-only work
Minimal integration is often the best bridge between prototype and real system
Rule Reinforced
Connect one real frontend flow early when backend begins
Keep first integration narrow and reversible
Preserve fallback behavior during early backend adoption

### Final Outcome
- submission.store.js created with in-memory storage
- submission.service.js created for validation, id generation, and timestamps
- submission.routes.js created with:
  - POST /api/submissions
  - GET /api/submissions
  - GET /api/submissions/:id
- app.js updated to mount /api/submissions
- backend stores submission with:
  - id
  - traineeName
  - examId
  - examTitle
  - elapsedSeconds
  - questions
  - weakAreas
  - createdAt
- frontend ExamPage now POSTs submission to backend
- successful POST returns saved submission and is used in navigation
- fallback to local submission preserved if backend fails
- backend API verified with real requests
- lint passed
- build passed
- dist cleaned after verification

## Prompt 018 — Manager Backend Review Planning

### Goal
Connect manager review flow to real backend submissions while keeping overrides frontend-only

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing Backend Slice 2: manager review reads real submissions from backend.

Scope:
- backend is already storing trainee submissions
- manager review should now load real saved submissions
- do not add database
- do not add auth
- do not add AI
- do not persist overrides yet
- do not over-engineer

Goal:
Connect the manager review flow to real backend submissions while keeping override behavior frontend-only.

Tasks:
1. Add a simple frontend service for backend submissions if helpful
2. Update manager flow so manager can access real saved submissions from backend
3. Update ReviewPage.jsx to load a real submission from backend
4. Keep existing override behavior frontend-only
5. Add any small route(s) needed for listing/selecting a submission

Before making changes, explain:
- file changes
- route flow
- how ReviewPage gets selected backend submission
- fallback/mock behavior if backend is unavailable
What Happened
Codex proposed a simple and scalable review flow
Chose a submission list page before review instead of overloading ReviewPage
Kept overrides local-only and preserved mock fallback
Reused existing GET submission endpoints naturally
What Worked Well
Route flow stayed clean:
/manager/submissions
/manager/review/:submissionId
Existing review UI could be reused with minimal disruption
Backend fallback remained explicit and safe
Lesson
Selection/list page is often cleaner than embedding selectors inside detailed workflow pages
Real backend data can be adopted incrementally without rewriting the whole UI
Rule Reinforced
Introduce backend data through small route additions, not broad architectural rewrites
Keep detailed pages focused on one item, not browsing + detail + logic all at once

```md
## Prompt 019 — Approval With Data Source Visibility

### Goal
Approve manager backend review slice while making real vs mock data state explicit

### Prompt
Approved with two adjustments:

1. In ReviewPage, clearly show data source:
   - "Loaded from backend submission" when successful
   - "Using mock submission (backend unavailable)" when fallback is used

2. In SubmissionListPage, display submission id for each entry.

Everything else in your plan is approved.
Proceed.
What Happened
Codex connected manager review to backend submissions
Added submission list flow
Preserved mock fallback
Added explicit source labeling for review data
Result
submissionsApi.js added
SubmissionListPage.jsx created
/manager/submissions route added
/manager/review/:submissionId route added
ManagerDashboard review entry now routes to submission list
ReviewPage loads backend submission by id when available
ReviewPage falls back to mock submission safely when needed
existing override logic remains frontend-only
submission source is clearly labeled in UI
submission id displayed in list
backend review flow now uses real stored submissions
What Worked Well
Real backend data was introduced without breaking mock safety
Explicit source labeling improved clarity and debugging
Existing review logic remained reusable
Lesson
Backend fallback should be visible, not silent
Mock data remains useful even after real backend integration begins
Rule Reinforced
Always label real vs mock data in the UI
Preserve a safe fallback path while backend adoption is still partial

### Final Outcome
- submissionsApi.js created with:
  - listSubmissions()
  - getSubmissionById(id)
- SubmissionListPage.jsx created
- submission list loads from GET /api/submissions
- submission id displayed for each entry
- trainee name, exam title, and submitted timestamp shown
- Open Review button routes to /manager/review/:submissionId
- empty state shown when no submissions exist
- backend-unavailable fallback shown with Open Mock Review option
- ReviewPage now reads submissionId from route params
- ReviewPage loads real backend submission via GET /api/submissions/:id
- existing local override and recalculation behavior preserved
- overrides reset when a different submission is loaded
- ReviewPage clearly labels data source:
  - Loaded from backend submission
  - Using mock submission (backend unavailable)
- /manager/submissions route added
- /manager/review/:submissionId route added
- /manager/review kept as mock fallback
- ManagerDashboard review entry now routes to submission list
- submission list styles added
- data source label styling added
- frontend lint passed
- frontend build passed
- backend smoke test passed
- dist cleaned after verification

## Prompt 020 — Persist Manager Review Planning

### Goal
Persist manager-reviewed final results to backend while preserving original trainee submission data

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing Backend Slice 3: persist manager overrides and mark reviewed submissions as final.

Scope:
- backend + minimal frontend integration
- do not add database
- do not add auth
- do not add AI
- do not over-engineer

Context:
- trainee submissions are already stored in backend memory
- manager can already load real backend submissions
- manager overrides currently exist only in frontend state
- now we want reviewed/final results to be saved back to backend

Goal:
Allow manager review decisions to persist to backend and mark a submission as reviewed/final.

Tasks:
1. Extend backend submission storage shape to support review fields
2. Add PUT /api/submissions/:id/review
3. Keep storage in-memory
4. Preserve original submission data and final reviewed data separately
5. Add minimal frontend Save Review flow
6. Keep override computation frontend-local
7. Show reviewed status in UI where appropriate

Before making changes, explain:
- file changes
- backend review payload shape
- how original and final data are preserved
- minimal frontend save flow
What Happened
Codex proposed a narrow review-persistence slice
It preserved original submission data and stored final reviewed data separately
It kept override logic frontend-local and avoided re-implementing review logic on backend
It used a single focused PUT review endpoint
What Worked Well
Original vs final data model stayed clean
Backend remained small and in-memory
Review save flow stayed minimal and aligned with existing UI
Lesson
When human review changes system output, preserve both original and final states
Persistence slices should save workflow truth, not rebuild all business logic twice
Rule Reinforced
Preserve original submission and final reviewed result separately
Prefer narrow workflow endpoints over broad backend rewrites

```md
## Prompt 021 — Approval With Explicit State + Finality Messaging

### Goal
Approve persisted manager review while making workflow state explicit

### Prompt
Approved with two adjustments:

1. When creating a submission, initialize:
   reviewStatus: "pending"

2. After saving review in ReviewPage:
   show a clear message:
   "Final review saved. Further changes are not persisted."
   (override UI can remain but must not imply further saves)

Everything else in your plan is approved.
Proceed.
What Happened
Codex implemented review persistence to backend
Submission state now moves from pending to reviewed
ReviewPage can save manager-reviewed final result to backend
Finality messaging was added after save
Result
submission store updated to support review persistence
submission service updated to save reviewed/final result
PUT /api/submissions/:id/review added
new submissions initialize with reviewStatus: pending
reviewed submissions store:
reviewStatus
reviewedAt
reviewedSubmission
original submission data remains preserved
frontend Save Review flow added
ReviewPage can persist final reviewed result to backend
ReviewPage shows final review saved messaging
SubmissionListPage can show pending vs reviewed status
backend smoke test passed
frontend lint passed
frontend build passed
What Worked Well
Explicit workflow state improved clarity
Original vs final review separation supports future auditing
Minimal save flow added real persistence without broad refactor
Lesson
State transitions should be explicit, not inferred
Final workflow messaging matters when saved state becomes the source of truth
Rule Reinforced
Always use explicit status fields for workflow state
Distinguish original submission from final reviewed result
When persistence becomes real, show finality clearly in UI

### Final Outcome
- submission.store.js updated with submission update function
- submission.service.js updated to:
  - initialize new submissions with reviewStatus: "pending"
  - validate review payloads
  - save reviewed/final result
- submission.routes.js updated with:
  - PUT /api/submissions/:id/review
- backend review persistence now stores:
  - reviewStatus
  - reviewedAt
  - reviewedSubmission
- original trainee submission data remains unchanged
- submissionsApi.js updated with saveSubmissionReview
- ReviewPage now supports Save Review for backend-loaded submissions
- ReviewPage sends final reviewed result to backend
- Save Review disables after successful save
- finality message shown:
  - "Final review saved. Further changes are not persisted."
- mock reviews cannot be saved
- SubmissionListPage now shows review status
- save/status styling added
- backend smoke test passed
- frontend lint passed
- frontend build passed
- dist cleaned after verification

## Prompt 022 — Backend-Driven Trainee History Planning

### Goal
Replace mock trainee profile aggregates with backend-derived trainee history

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing Backend Slice 4: backend-driven trainee history/profile.

Scope:
- backend + minimal frontend integration
- do not add database
- do not add auth
- do not add AI
- do not over-engineer

Context:
- backend already stores trainee submissions
- backend already stores final manager-reviewed results separately
- trainee profile page currently uses mock aggregated data
- now we want trainee profile/history to be derived from real backend submissions

Goal:
Replace mock trainee profile data with real backend-derived trainee history.

Tasks:
1. Add backend support for trainee history/profile derived from stored submissions
2. Include:
   - traineeName
   - trainingStatus
   - currentExamNumber
   - roundHistory
   - currentWeakAreas
   - repeatedWeakAreas
   - recipeMistakeHistory
3. Use reviewedSubmission when reviewStatus is reviewed
4. Keep frontend fallback safe
5. Replace mock profile usage with backend-loaded data

Before making changes, explain:
- file changes
- backend endpoint shape
- how history uses original vs reviewed data
- how repeatedWeakAreas and recipeMistakeHistory are computed
- fallback behavior
What Happened
Codex proposed a single backend summary endpoint
Kept aggregation logic in backend rather than moving it into React
Correctly used reviewedSubmission as the effective source when available
Preserved mock fallback only for backend failure
What Worked Well
Dedicated summary endpoint kept frontend simple
Effective-submission pattern was clean and aligned with product rules
Backend-derived summary stayed close to existing profile page shape
Lesson
Aggregate views are often better served by backend summary endpoints than raw record fetching
Effective-data selection (reviewed vs original) should happen once in backend, not repeatedly in UI
Rule Reinforced
Keep aggregation logic centralized in backend
Use an effective data layer when final reviewed state exists

```md
## Prompt 023 — Approval With Explicit State + Severity Sorting

### Goal
Approve backend-driven trainee history while improving state clarity and usefulness

### Prompt
Approved with two adjustments:

1. In roundHistory, include both:
   - finalStatus (display)
   - reviewStatus (raw state)

2. In recipeMistakeHistory, sort results by missCount descending.

Everything else in your plan is approved.
Proceed.
What Happened
Codex implemented backend-driven trainee history/profile
Added explicit raw reviewStatus in round history
Sorted recipe mistake history by severity
Result
trainee-history backend service added
GET /api/trainees/:traineeName/history added
TraineeProfilePage now loads backend-derived history
backend summary uses reviewedSubmission when available
pending submissions fall back to original submission data
roundHistory is derived from real backend submissions
repeatedWeakAreas are aggregated across effective submissions
recipeMistakeHistory is aggregated from final incorrect questions and sorted by missCount descending
frontend fallback to mock profile remains only when backend is unavailable
backend history now drives real trainee profile view
What Worked Well
Backend derivation kept frontend replacement small
Explicit state fields improved long-term flexibility
Sorting by severity made recipe mistake history more useful immediately
Lesson
Derived summaries should be opinionated enough to be useful, not just technically correct
Backend can provide product-ready views without requiring a full analytics system
Rule Reinforced
Derive summaries in backend, not UI
Preserve both display fields and raw state fields when useful
Sort aggregates by practical importance when it adds value cheaply

### Final Outcome
- trainee-history.service.js created to derive trainee history/profile from stored submissions
- trainee.routes.js created with:
  - GET /api/trainees/:traineeName/history
- app.js updated to mount /api/trainees
- backend history derivation now uses:
  - reviewedSubmission when reviewStatus is "reviewed"
  - original submission otherwise
- roundHistory derived from real backend submissions
- roundHistory includes both:
  - finalStatus (display)
  - reviewStatus (raw state)
- repeatedWeakAreas aggregated across effective submissions by category
- recipeMistakeHistory aggregated by drinkCondition from final incorrect questions
- recipeMistakeHistory sorted by missCount descending
- submissionsApi.js updated with getTraineeHistory(traineeName)
- TraineeProfilePage now loads backend-derived history for Mock Trainee
- TraineeProfilePage falls back to mockTraineeProfile only when backend is unavailable
- fallback note shown clearly when mock data is used
- history status styling added
- backend smoke test passed
- frontend lint passed
- frontend build passed
- dist cleaned after verification

## Prompt 024 — Assignment Persistence Planning

### Goal
Replace mock assignment flow with real backend assignment persistence

### Prompt
Before doing anything, read these files and align to them:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- bobapop_excel_seed_for_codex.md

Then explain your plan before making changes.

We are implementing Backend Slice 5: assignment persistence.

Scope:
- backend + minimal frontend integration
- do not add database
- do not add auth
- do not add AI
- do not over-engineer

Context:
- assignment flow currently exists only as mock frontend data
- trainee exam, backend submissions, manager review persistence, and backend-driven trainee history already exist
- now we want assignment to be stored and loaded from backend

Goal:
Replace mock assignment flow with real backend assignment persistence.

Tasks:
1. Add backend assignment storage using in-memory persistence
2. Add endpoints:
   - POST /api/assignments
   - GET /api/assignments
   - GET /api/assignments/:traineeName/current
3. Keep assignment shape simple
4. Update AssignmentPage to save to backend
5. Update TraineeHome to load current assignment from backend
6. Keep router-state assignment support only as fallback

Before making changes, explain:
- file changes
- assignment shape
- how current assignment is determined
- manager save flow
- trainee load flow
- fallback behavior
What Happened
Codex proposed a clean backend assignment model
Kept persistence in-memory only
Chose most-recent assignment as current active assignment
Replaced mock assignment usage with backend load/save flow
What Worked Well
Assignment stayed practical instead of becoming a scheduling system
Current-assignment logic was simple and operationally useful
Backend became the real source of truth while router state stayed as a safe bridge
Lesson
A workflow can become real without introducing full lifecycle complexity
“Latest record wins” is often enough for an MVP current-state model
Rule Reinforced
Keep assignment persistence small and explicit
Replace mocks intentionally rather than silently blending mock and real

```md
## Prompt 025 — Approval With Explicit Assignment State + Source Visibility

### Goal
Approve assignment persistence while making workflow state and data source explicit

### Prompt
Approved with two adjustments:

1. Add top-level assignmentStatus field:
   assignmentStatus: "active"

2. In TraineeHome, clearly show data source:
   - "Loaded from assignment service" when successful
   - "Assignment service unavailable" when backend fails

Everything else in your plan is approved.
Proceed.
What Happened
Approval tightened assignment state and UI transparency
Explicit workflow state was added before implementation
Data-source labeling was required for trainee-side assignment loading
What Worked Well
Assignment status now follows the same explicit-state pattern as review status
Source labeling keeps backend vs unavailable states clear
Approval step again improved long-term system clarity without widening scope
Lesson
Workflow state patterns should stay consistent across slices
Data-source awareness is useful on trainee-facing pages too, not just manager pages
Rule Reinforced
Use explicit status fields for every workflow object
Label backend-loaded vs unavailable states clearly in the UI

## Prompt 026 — Assignment Completion + Submission Linkage

### Goal
Close the assignment workflow loop end-to-end

### Feature
When a trainee submits an assigned exam:
- submission is linked to assignment
- assignment is marked completed
- trainee no longer sees it as active

### Prompt Summary
Implemented the feature slice:
Assignment Completion + Submission Linkage

Required:
- assignmentStatus: active | completed
- completedAt
- completedSubmissionId
- assignmentId included in submission
- current assignment endpoint returns only active assignments
- trainee home updates after submission
- manager views show assignment linkage

### Result
- assignmentId now flows from assignment → trainee home → exam → submission
- backend saves assignmentId on submission
- backend marks assignment completed after submission
- completed assignment stores completedAt and completedSubmissionId
- current assignment endpoint now returns only active assignments
- trainee home shows "No assigned exam yet." after completing assigned exam
- manager submission list shows assignment linkage
- linked submission remains reviewable

### QA Result
Feature is working end-to-end.

### Lesson
A feature slice should close a user-visible workflow loop, not just add technical pieces.

### Rule Reinforced
- One slice = one testable feature
- Every slice should end with manual QA steps
- Link related workflow objects explicitly instead of relying on loose UI state

## Rule — Starter Prompt Is Not Project Context

PROJECT_STARTER_PROMPT.md is a global designer-process document.

It is used by the human + design agent to shape project workflow.

It should NOT be included in Codex project prompts by default.

Codex should usually read only project-local working files such as:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- requirement/design docs
- seed/sample data files

Do not ask Codex to read PROJECT_STARTER_PROMPT.md unless it has intentionally been copied into the repo.

### Final Outcome
- assignmentStatus now supports active/completed workflow
- completedAt and completedSubmissionId added
- current assignment endpoint returns only active assignments
- submission payload preserves assignmentId
- backend validates assignment is still active before linked submission
- successful linked submission marks assignment completed
- trainee home passes assignmentId and assignedExam into exam flow
- assigned exam submissions no longer fake local success if backend rejects linkage
- trainee home shows no assignment after completion
- submission list shows Assignment ID
- stale assigned exam resubmission fails safely
- frontend lint passed
- frontend build passed
- backend module loading passed

### QA Completed
Normal case:
- manager assigns Exam #4
- trainee sees active assignment
- trainee submits exam
- assignment disappears from trainee home
- manager submissions show Assignment ID

Edge case:
- stale assigned exam tab cannot submit again after assignment is completed

Failure case:
- backend unavailable shows assignment service unavailable
- assigned submission does not silently succeed without backend

## Prompt 027 — SQLite Persistence Planning

### Goal
Replace in-memory backend storage with local SQLite persistence suitable for client-machine deployment

### Feature
Persist assignments, submissions, reviewed submissions, assignment completion state, and backend-derived trainee history across backend restarts.

### Prompt Summary
Replace in-memory backend storage with SQLite persistence.

Requirements:
- use local SQLite database
- database path: backend/data/bubble-tea-training.db
- create tables if missing
- preserve current API behavior
- store nested objects as JSON text
- keep frontend behavior unchanged
- do not add auth, AI, ORM, users table, recipes table, or admin DB UI

### What Happened
- Codex recommended better-sqlite3
- Proposed storage-layer swap instead of frontend refactor
- Kept existing service/API contract mostly unchanged
- Used two tables:
  - assignments
  - submissions
- Preserved nested data using JSON text fields

### What Worked Well
- SQLite fits the client-machine deployment model
- Storage swap kept product behavior stable
- Existing API contract protected the frontend from unnecessary changes

### Lesson
- Add database only after workflow shape stabilizes
- Database slice should mostly replace storage, not redesign product behavior
- For local small-client deployment, SQLite is simpler than PostgreSQL/MySQL

### Rule Reinforced
- Choose infrastructure based on deployment reality
- Keep database introduction as a storage-layer swap when possible
- Preserve API behavior during persistence migration

## Prompt 028 — Approval With Local Data Safety

### Goal
Approve SQLite persistence while protecting local client data and documentation clarity

### Prompt
Approved with two additions:

1. Add backend/data/*.db to .gitignore so local client data is not committed.

2. Add a short README note explaining:
   - SQLite database location: backend/data/bubble-tea-training.db
   - this file stores local app data
   - deleting it resets local data

Everything else in your plan is approved.
Proceed.

After implementation, provide manual QA steps for:
- normal persistence
- restart persistence
- database reset behavior

What Happened
Codex implemented SQLite persistence
Local database file is now used instead of in-memory arrays
Local database file is protected from git commits
README documents database location and reset behavior
Result
better-sqlite3 added
backend/data/bubble-tea-training.db used for local persistence
database initialization added
assignments persisted in SQLite
submissions persisted in SQLite
reviewedSubmission persisted in SQLite
assignment completion state persisted in SQLite
trainee history now derives from persisted records
existing API behavior preserved
frontend did not require major refactor
local database ignored by git
README updated with local DB notes
What Worked Well
Storage-layer replacement avoided unnecessary UI changes
Existing feature flow continued working after database migration
Restart persistence verified the database choice
Lesson
Infrastructure changes should be validated through user workflows, not just technical tests
Local data safety needs explicit documentation
Rule Reinforced
Never commit client/local database files
Document where local data lives and how to reset it
Test persistence by restarting the backend

### Final Outcome
- SQLite persistence implemented using better-sqlite3
- database layer added:
  - backend/src/db/database.js
  - backend/src/db/init.js
- database initialized at server startup
- local database file:
  - backend/data/bubble-tea-training.db
- assignment.store.js migrated from in-memory to SQLite
- submission.store.js migrated from in-memory to SQLite
- nested objects stored as JSON text and parsed on read
- existing service layer unchanged (storage swap only)
- API contract preserved
- frontend required no major changes
- .gitignore updated to exclude *.db files
- README updated with local database notes and reset behavior
- persistence verified across backend restart
- database reset behavior verified by deleting DB file

### QA Completed
Normal case:
- assignment → submission → review → history works with persisted data

Restart case:
- all data persists after backend restart

Reset case:
- deleting DB resets app to clean state

### What Worked Well
- storage-layer swap avoided breaking existing features
- API contract stability protected frontend
- SQLite provided simple local persistence for client-machine deployment

### Lesson
- database migration should not change product behavior
- persistence must be validated through full user workflow, not just DB tests

### Rule Reinforced
- treat database introduction as infrastructure, not a feature redesign
- always test restart persistence and reset behavior

## Prompt 029 — Manager Dashboard Planning

### Goal
Provide a real operational dashboard for manager using backend-derived data

### Feature
Manager dashboard shows:
- trainee status
- active assignment
- pending review count
- reviewed count
- recent submissions
- quick actions

### Prompt Summary
Replace placeholder manager dashboard with backend-driven summary.

Requirements:
- add GET /api/manager/dashboard
- derive data from assignments + submissions
- include:
  - traineeName
  - activeAssignment
  - assignmentStatusSummary
  - pendingReviewCount
  - reviewedCount
  - recentSubmissions
  - currentTrainingStatus
- keep UI simple
- show backend-loaded or unavailable state
- do not add auth, multi-trainee, charts, or AI

### What Happened
- Codex introduced a backend summary endpoint
- Aggregated dashboard data from SQLite persistence
- Kept aggregation logic in backend, not frontend
- Replaced placeholder UI with real data-driven dashboard

### What Worked Well
- Summary endpoint simplified frontend logic
- Existing data model supported dashboard without schema changes
- Feature delivered visible product value without expanding scope

### Lesson
- Dashboards should use backend summary endpoints, not multiple frontend fetches
- Aggregation belongs in backend for consistency and reuse

### Rule Reinforced
- Build operational views as feature slices, not UI-only changes
- Prefer backend-computed summaries over frontend aggregation
## Prompt 030 — Approval With Forward-Compatible Shape

### Goal
Approve manager dashboard while preparing for future multi-trainee expansion

### Prompt
Approved with one addition:

Include traineeName in recentSubmissions even if current system uses only Mock Trainee.

Everything else approved.
Proceed.
### Final Outcome
- GET /api/manager/dashboard implemented
- manager-dashboard.service.js created
- manager.routes.js created and mounted
- dashboard aggregates data from SQLite-backed assignments and submissions
- activeAssignment derived from latest active assignment
- pendingReviewCount derived from submissions with reviewStatus !== reviewed
- reviewedCount derived from submissions with reviewStatus === reviewed
- recentSubmissions includes:
  - id
  - traineeName
  - examTitle
  - reviewStatus
  - createdAt
  - assignmentId
- ManagerDashboard.jsx now fetches real backend data
- dashboard shows:
  - trainee name
  - active assignment block or empty state
  - pending/reviewed counts
  - recent submissions list
  - quick action links
- backend-loaded label shown on success
- clear error message shown when backend unavailable
- no fake data fallback for dashboard
- frontend and backend integration verified

### QA Completed
Empty state:
- dashboard shows no assignment and zero counts

Assignment state:
- active assignment appears after assigning

Submission state:
- pending count increments
- recent submissions updates

Reviewed state:
- pending count decreases
- reviewed count increases

Failure state:
- backend unavailable message shown
- app does not crash

### What Worked Well
- Dashboard made system operational and visible
- Backend summary endpoint avoided multiple API calls
- SQLite persistence enabled real-time meaningful data

### Lesson
- Operational visibility dramatically improves perceived product value
- Feature slices should aim for user-facing clarity, not just backend correctness

### Rule Reinforced
- Always centralize aggregation in backend
- Avoid frontend stitching of multiple data sources

## Prompt 031 — Navigation / UX Flow Polish

### Goal
Improve user flow by adding clear navigation actions so users are not stranded on workflow pages

### Feature
Add "Back to..." navigation across key trainee and manager pages

### Prompt Summary
Add consistent navigation buttons across the app:

- Trainee exam page → Back to Trainee Home
- Trainee submission page → Back to Trainee Home
- Manager assignment page → Back to Manager Dashboard
- Manager submissions page → Back to Manager Dashboard
- Manager review page → Back to Submissions + Back to Manager Dashboard
- Manager trainee profile page → Back to Manager Dashboard

Constraints:
- frontend-only
- no backend changes
- no redesign
- no sidebar navigation
- reuse existing styles

### What Happened
- Codex modified key trainee and manager pages
- Added navigation buttons linking to existing routes
- Kept routing simple using existing paths
- Reused existing button styles for consistency

### What Worked Well
- Small slice with immediate UX impact
- No risk to backend or data integrity
- Improves usability across all workflows

### Lesson
- UX friction often comes from missing navigation, not missing features
- Small polish slices can significantly improve perceived product quality

### Rule Reinforced
- Not all slices need backend work
- Feature slices can be UX-only if they improve real usage
## Prompt 032 — Approval for UX Slice

### Goal
Approve navigation improvements without expanding scope

### Prompt
Approved.

Proceed exactly as planned.

After implementation, provide:
1. what changed
2. manual QA steps
3. any regression risks to check
### Final Outcome
- Back navigation added to trainee pages:
  - Exam page → Back to Trainee Home
  - Submission page → Back to Trainee Home

- Back navigation added to manager pages:
  - Assignment page → Back to Manager Dashboard
  - Submissions page → Back to Manager Dashboard
  - Review page:
    - Back to Submissions
    - Back to Manager Dashboard
  - Trainee profile page → Back to Manager Dashboard

- Navigation uses existing routes:
  - /trainee
  - /manager
  - /manager/submissions

- Styling reused existing button classes
- No backend changes made
- No data logic changed
- No feature logic changed

### QA Completed
- All pages display correct back navigation
- Buttons route to correct destinations
- Review page supports dual navigation paths
- UI remains visually consistent
- Existing flows (assign, submit, review) remain functional

### What Worked Well
- Fast slice with high usability improvement
- Reduced reliance on browser back button
- Made workflow completion more intuitive

### Lesson
- Navigation clarity is part of product completeness
- Every “end state page” should provide a clear next action

### Rule Reinforced
- Always check for “dead-end pages” after each feature
- Add explicit navigation rather than relying on browser behavior

## Prompt 033 — Actual Identity / Backend Login Planning

### Goal
Replace frontend-only mock login with backend-backed local identity using SQLite

### Feature
Users log in through backend-seeded local users:
- trainee
- manager
- owner

After login:
- session stores backend user object
- role routing still works
- trainee workflows use logged-in identity instead of hardcoded Mock Trainee where practical

### Prompt Summary
Implement local MVP identity:
- add SQLite users table
- seed local users
- add POST /api/auth/login
- update frontend login to call backend
- store safe user object in sessionStorage
- keep auth simple
- do not add JWT, signup, password reset, external auth, or full permission system

### What Happened
- Codex proposed a minimal backend identity layer
- Kept sessionStorage as browser session cache
- Avoided JWT and complex auth
- Planned to replace key trainee-side Mock Trainee usages
- Preserved current role-based routing behavior

### What Worked Well
- Scope stayed focused on identity source, not full security architecture
- Seeded users make local MVP testing easy
- Keeping displayName as Mock Trainee preserves compatibility with existing persisted test data

### Lesson
- Backend-backed identity can be introduced without full production auth
- For local MVP, simple seeded users are enough to validate real workflow identity

### Rule Reinforced
- Start identity with the smallest real backend source of truth
- Do not jump to JWT/full auth until deployment requirements demand it
## Prompt 034 — Approval With Naming Cleanup + Test Credentials

### Goal
Approve identity slice while improving clarity and local testability

### Prompt
Approved with two adjustments:

1. Rename mockAuth.js if practical to something like session.js or sessionStorageAuth.js, because after this slice it is no longer mock auth.

2. On the login page, display the seeded test credentials clearly for local MVP testing:
- trainee / trainee123
- manager / manager123
- owner / owner123

Everything else in your plan is approved.

After implementation, provide:
1. what changed
2. seeded login credentials
3. manual QA steps
4. any remaining hardcoded Mock Trainee areas
What Happened
Approval clarified that auth is no longer mock-only
Required visible seeded credentials for easier local testing
Kept implementation narrow and local-MVP focused
What Worked Well
Renaming mockAuth prevents conceptual drift
Showing credentials on login page removes testing friction
Approval improved product/testing clarity without expanding feature scope
Lesson
Naming matters when a mock system becomes real
Local MVPs should make test credentials visible and easy to use
Rule Reinforced
Rename files when their responsibility changes
Make local testing frictionless when using seeded data

### Final Outcome
- SQLite users table added and seeded in init.js
- Seeded users:
  - trainee / trainee123
  - manager / manager123
  - owner / owner123
- POST /api/auth/login implemented
- auth.service.js created
- auth.routes.js created and mounted
- login returns safe user object (no password)

Frontend:
- mockAuth replaced with sessionStorageAuth.js
- authApi.js created for backend login
- LoginPage now calls backend login
- seeded credentials displayed on login page
- session stored in sessionStorage
- role-based routing preserved

Identity integration:
- trainee identity now comes from logged-in user
- trainee home uses session identity
- exam submission uses logged-in trainee name
- trainee profile loads based on session identity

Behavior:
- invalid login shows clear error
- backend unavailable shows clear failure
- session persists across refresh
- logout clears session and redirects

### QA Completed
Login:
- valid credentials route correctly by role
- invalid credentials fail clearly
- backend failure shows error

Identity flow:
- trainee submission uses logged-in identity
- session persists across refresh
- logout works correctly

Regression:
- assignment flow still works
- submission flow still works
- review flow still works
- trainee profile still loads

### What Worked Well
- Minimal backend identity without overengineering
- sessionStorage remained simple but effective
- existing flows adapted without breaking

### Lesson
- identity can be introduced incrementally without full auth system
- replacing hardcoded identity should start from user-critical paths first

### Rule Reinforced
- do not introduce JWT/auth complexity until required
- keep identity local and simple for MVP
- replace hardcoded identity gradually, not all at once

## Prompt 035 — Multi-Trainee Support Planning

### Goal
Upgrade manager workflows from single hardcoded trainee to multiple seeded trainee users

### Feature
Manager can work with multiple trainees:
- multiple seeded trainee logins
- manager assignment page selects trainee
- trainee profile can load selected trainee
- manager dashboard aggregates across trainees
- submissions remain tied to real trainee identity

### Prompt Summary
Implement multi-trainee support without building full user management.

Requirements:
- seed additional trainee users
- add GET /api/users/trainees
- assignment page uses trainee selector
- profile supports ?traineeName=
- dashboard aggregates across all trainees
- keep scope small
- no signup, edit/delete users, owner user management, AI, or multi-store

### What Happened
- Codex proposed seed expansion for multiple trainees
- Planned a safe trainee-list endpoint
- Planned manager assignment selector
- Planned query-param trainee profile loading
- Planned dashboard aggregation across trainees
- Avoided full user management scope

### What Worked Well
- Slice expands real business usability without overbuilding
- Existing identity system supports multi-trainee naturally
- Query param profile selection keeps implementation simple
- Dashboard aggregation avoids pretending everything belongs to one trainee

### Lesson
- Multi-user support should begin with selection + separation, not full admin user management
- Expanding from one user to many should preserve current workflows first

### Rule Reinforced
- Add multi-user capability through seeded users and selection before building user-management UI
- Do not build create/edit/delete user flows until the core workflow proves useful
## Prompt 036 — Approval With Stable Identity Key

### Goal
Approve multi-trainee support while preventing displayName from becoming the long-term identity key

### Prompt
Approved with one adjustment:

In addition to displayName, also pass and store username when assigning and submitting.

Use:
- username as the stable identifier (internal)
- displayName for UI

For this slice, you can still keep traineeName = displayName for compatibility, but ensure username is available in the flow where practical.

Everything else is approved.

Proceed.

After implementation, provide:
1. what changed
2. manual QA steps
3. any remaining single-trainee assumptions
What Happened
Approval introduced stable identity thinking without expanding feature scope
username becomes internal identifier where practical
displayName remains UI-facing
traineeName remains compatible with existing flows for now
What Worked Well
Small identity-model correction prevents future data issues
Approval improved long-term architecture without slowing implementation
Lesson
Human-readable names should not be the only identity key
Stable identifiers should enter the data flow early, even if full refactor comes later
Rule Reinforced
Use stable identifiers internally
Use display names for UI
Preserve compatibility during migration

## Prompt 037 — Multi-Trainee Support Implementation

### Goal
Upgrade manager workflows from single hardcoded trainee to multiple seeded trainee users

### Feature
Manager can:
- select trainee when assigning
- view trainee-specific history
- see system-wide dashboard across trainees

System supports:
- multiple trainee identities
- separation of assignment, submission, and history per trainee

### Prompt Summary
Implemented multi-trainee support using:
- seeded SQLite users
- trainee list endpoint
- manager trainee selector
- query-param profile selection
- dashboard aggregation across trainees

### Final Outcome
Backend:
- additional seeded trainee users:
  - trainee2 / trainee2123 / Alex Trainee
  - trainee3 / trainee3123 / Jamie Trainee
- GET /api/users/trainees implemented
- assignments now store:
  - traineeUsername
  - traineeName
- submissions now store:
  - traineeUsername
  - traineeName
- assignment lookup and history support both username and displayName
- manager dashboard aggregates across all trainees

Frontend:
- manager assignment page uses trainee dropdown
- trainee profile supports ?traineeName=
- dashboard updated to show:
  - traineeCount
  - activeAssignmentCount
  - pending/reviewed counts
  - recent submissions across trainees
- trainee flow uses:
  - username internally
  - displayName for UI

### QA Completed
- multiple trainee logins work
- assignment per trainee works independently
- submissions correctly tied to trainee identity
- manager submission list shows correct trainee names
- trainee profile loads correct trainee data
- dashboard shows aggregated multi-trainee data
- regression flows all still working

### What Worked Well
- introduced stable identity (username) without breaking displayName-based flows
- avoided full user management complexity
- dashboard aggregation adapted cleanly to multi-user model

### Lesson
- multi-user systems should separate identity (username) from presentation (displayName)
- compatibility layers (supporting both) reduce migration risk
- expanding from single-user to multi-user should preserve existing workflows first

### Rule Reinforced
- introduce stable identifiers early
- keep UI labels separate from identity keys
- expand system capability without forcing full refactor

## Prompt 038 — Manager UX Upgrade Planning

### Goal
Improve manager usability for multi-trainee workflows

### Feature
Manager can:
- navigate by trainee easily
- click trainee names to open profile
- filter submissions by trainee
- clearly understand which trainee is being viewed

### Prompt Summary
Enhance manager UX without backend changes:

- dashboard:
  - trainee names in recent submissions become clickable
- submissions page:
  - trainee names clickable
  - add trainee filter dropdown
- profile page:
  - show selected trainee clearly
  - add navigation back to dashboard and submissions

Constraints:
- frontend-only
- no backend changes
- no redesign
- no advanced filtering
- reuse existing API endpoints

### What Happened
- Codex reused existing trainee list endpoint
- Built trainee navigation using query params
- Added frontend filtering logic on submissions
- Improved profile clarity and navigation

### What Worked Well
- No backend changes needed
- Query param pattern kept routing simple
- Filtering on frontend avoided unnecessary API complexity

### Lesson
- UX improvements often come from connecting existing data, not adding new systems
- Query params are powerful for simple state without heavy routing changes

### Rule Reinforced
- Prefer frontend filtering before adding backend endpoints
- Use URL state (query params) for lightweight navigation context
## Prompt 039 — Approval for Manager UX Slice

### Goal
Approve UX improvements without expanding scope

### Prompt
Approved.

Proceed exactly as planned.

After implementation, provide:
1. what changed
2. manual QA steps
3. any regression risks to check

### Final Outcome
- ManagerDashboard recent submission trainee names are now clickable
- Dashboard trainee links route to:
  - /manager/trainee-profile?traineeName=<name>
- SubmissionListPage trainee names are clickable
- SubmissionListPage now has trainee filter dropdown
- Filter options include:
  - All trainees
  - seeded trainees from backend
- Filtering is frontend-only using loaded submissions
- TraineeProfilePage heading clearly shows selected trainee
- TraineeProfilePage includes:
  - Back to Manager Dashboard
  - Back to Submissions
- inline trainee link styles added
- submissions filter styles added
- profile label styles added
- frontend lint passed
- frontend build passed

### QA Completed
- dashboard trainee links work
- submission list trainee links work
- trainee profile heading updates correctly
- trainee filter works
- All trainees restores full list
- profile navigation buttons work
- default profile behavior still works

### Regression Risks
- Profile fallback uses mock-shaped data, so selected trainee label must remain clear
- Submission filter currently matches traineeName; later should move to username if display names may duplicate
- Smaller screen layout should be checked for trainee link wrapping

## Prompt 040 — AI Next Exam Generator Planning

### Goal
Introduce AI-assisted exam generation based on trainee weak areas and history

### Feature
Manager can generate a draft next exam for a selected trainee using AI.

Characteristics:
- AI suggests, manager reviews
- no auto-assignment
- no persistence of generated content
- controlled via backend flag

### Prompt Summary
Add AI generation with strict scope:

- POST /api/ai/next-exam
- use trainee history as context
- output structured JSON draft:
  - examTitle
  - traineeName
  - targetWeakAreas
  - draftQuestions[]
- each question:
  - questionText
  - drinkCondition
  - blanks[]
- each blank:
  - prompt
  - answer
  - category

Constraints:
- backend-controlled (AI_ENABLED)
- safe fallback if disabled or no API key
- no DB schema changes
- no auto-assign
- no AI settings UI
- frontend only displays draft

### What Happened
- Codex designed a backend AI service module
- Introduced env-based AI enable/disable
- Used trainee history as generation context
- Built structured prompt with strict output contract
- Integrated AI trigger into trainee profile page

### What Worked Well
- AI introduced without disrupting core workflow
- Manager remains in control of training decisions
- Structured output aligns with existing question format

### Lesson
- AI should enhance decision-making, not replace it
- grounding AI with real domain data improves usefulness
- controlled rollout prevents system instability

### Rule Reinforced
- always gate AI behind a feature flag
- always provide non-AI fallback path
- always define strict output schema for AI
## Prompt 041 — Approval With JSON Validation Safeguard

### Goal
Ensure AI output does not break system reliability

### Prompt
Approved with one addition:

Add a strict JSON validation step on the backend before returning AI output.

If the AI response is not valid JSON or does not match the expected schema:
- do not pass it directly to frontend
- instead return:
  {
    aiEnabled: true,
    message: "AI response was invalid. Please try again."
  }

Everything else is approved.

Proceed.

After implementation, provide:
1. what changed
2. how to enable AI locally
3. manual QA steps
4. example AI output

### Final Outcome
- POST /api/ai/next-exam implemented
- backend AI route/service added
- openai SDK installed
- AI gated by:
  - AI_ENABLED
  - OPENAI_API_KEY
- AI context built from:
  - trainee history
  - weak areas
  - repeated weak areas
  - recipe mistake history
  - grounded question patterns
- strict JSON/schema validation added
- invalid AI response returns safe message only
- TraineeProfilePage now has Generate Next Exam Draft button
- AI draft display added and labeled:
  - AI-generated draft for manager review
- disabled/unavailable AI state handled safely
- README updated with AI env setup
- disabled-path backend smoke test passed
- frontend lint passed
- frontend build passed

### QA Status
Completed:
- AI disabled path
- missing/unavailable behavior
- frontend build/lint

Still needs local manual test:
- AI_ENABLED=true with real OPENAI_API_KEY
- verify live generated draft quality
- verify no auto-assignment or DB save occurs

### Lesson
- AI features need both technical QA and output-quality QA
- Passing build/tests is not enough for AI slices; live output must be reviewed

### Rule Reinforced
- AI slices are not complete until live generation is tested with real data
- Always separate safe-failure testing from output-quality testing

## Prompt 042 — AI Quality Control v2 Planning

### Goal
Improve AI next-exam generation so drafts are grounded, diverse, and not repetitive

### Feature
AI-generated draft exams should:
- use runtime seed grounding
- avoid repeated drink conditions
- avoid repeated question wording
- follow multi-blank structure
- fail safely if output quality is poor

### Prompt Summary
Upgrade AI next exam generation with:
- runtime loading of bobapop_excel_seed_for_codex.md
- structured seed examples passed into prompt
- stricter diversity rules
- duplicate detection
- quality validation
- one simple retry if output is too repetitive

### What Happened
- Codex proposed loading seed data at backend runtime
- Planned to use the seed file as real app grounding, not just developer context
- Added quality checks after schema validation
- Proposed one retry with stricter instruction if first output is repetitive

### What Worked Well
- Runtime grounding fixed the missing link between sample data and AI generation
- Quality validation prevents bad drafts from reaching the manager
- One retry balances quality improvement with complexity

### Lesson
- AI context files must be loaded by the app, not just read by the coding agent
- AI output needs both schema validation and quality validation
- Repetition is a product-quality failure, not just a prompt issue

### Rule Reinforced
- Ground AI with runtime data
- Validate AI output before display
- Block bad AI drafts instead of showing them
## Prompt 043 — Approval With Structured Seed Normalization

### Goal
Approve AI quality upgrade while improving prompt consistency

### Prompt
Approved with one refinement:

When extracting seed content, do NOT pass raw markdown directly.

Instead:
- normalize seed examples into structured JSON-like snippets before inserting into the prompt
- keep them concise (avoid long markdown text blocks)

This improves model consistency and reduces noise.

Everything else is approved.

Proceed.

After implementation, provide:
1. what changed
2. example of final prompt structure (sanitized)
3. manual QA results
4. before vs after AI output comparison
What Happened
Approval required structured seed normalization instead of raw markdown injection
This keeps the AI prompt cleaner and more consistent
The slice remains focused on AI quality, not new product workflow
What Worked Well
Structured examples teach the model format without encouraging markdown copying
Concise seed snippets reduce prompt noise
Approval improved AI reliability without expanding scope
Lesson
Prompt grounding should be structured, not dumped
Raw documents are useful for humans, but AI runtime context should be curated
Rule Reinforced
Convert source documents into structured runtime context
Avoid passing noisy raw markdown into model prompts
Keep AI grounding concise and schema-like

## Prompt 044 — AI v3 Planning (Planner + Controlled Generation)

### Goal
Fix incorrect AI-generated answers by separating planning, generation, and validation into a controlled pipeline

### Feature
AI is split into two roles:
- Planning AI → decides exam composition
- Wording AI → generates question text only

Backend handles:
- source selection (recipe bank / question bank)
- answer correctness
- validation

### Prompt Summary
Replace direct AI draft generation with a multi-stage pipeline:

1. Planning AI
   - input: trainee history, weak areas
   - output: structured exam plan (counts, categories, repeat vs new)

2. Backend source selection
   - repeatMistake → reuse from question bank
   - category/newRecipe → select from recipe bank
   - avoid duplicates
   - prioritize weak areas

3. Batched question generation
   - max 5 questions per AI call
   - AI receives only recipe metadata
   - AI generates:
     - questionText
     - blank selection
   - AI must NOT generate answers

4. Backend answer filling + validation
   - answers come only from recipe/question bank
   - validate:
     - drinkCondition exists
     - blank matches recipe component
     - answer equals source truth
     - no duplicates

5. Safe failure
   - reject invalid drafts
   - return safe message instead of bad data

Constraints:
- no DB changes
- no auto-assignment
- no question bank editing UI
- no recipe admin UI

### What Happened
- Codex redesigned AI flow into planner + executor architecture
- Introduced runtime loading of question bank and recipe bank seeds
- Implemented backend-driven source-of-truth answer filling
- Introduced batched AI calls for efficiency and consistency
- Added strict validation before returning draft

### What Worked Well
- Eliminated AI answer hallucination completely
- Reduced token usage by not sending full dataset to AI
- Improved scalability and maintainability
- Clean separation of responsibilities:
  - AI = planning + wording
  - backend = truth + validation

### Lesson
- AI should not own critical data like answer keys
- deterministic systems must guard correctness
- large prompts are a symptom of wrong architecture, not missing context

### Rule Reinforced
- AI suggests, system decides
- never trust AI for factual correctness when a source of truth exists
- separate planning, generation, and validation stages

## Prompt 045 — Approval of AI v3 Architecture

### Goal
Approve transition to planner + controlled generation pipeline

### Prompt
Approved.

Proceed exactly as planned.

After implementation, provide:
1. what changed
2. example plan output
3. example final draft (reused + generated)
4. confirmation that answers come from recipe/question bank
5. edge cases encountered

What Happened
Approval confirmed architectural shift from AI-driven generation to system-controlled pipeline
Emphasis placed on backend ownership of correctness
What Worked Well
No additional safeguards required beyond planned validation
Design already accounted for major AI failure modes
Lesson
correct system design reduces need for defensive patching later
Rule Reinforced
approve architecture, not just implementation

### Final Outcome
- AI v3 staged pipeline implemented
- seed-loader.js now runtime-loads:
  - bobapop_question_bank_seed_v2.md
  - bobapop_recipe_bank_seed_v1.md
- next-exam.service.js rebuilt into:
  - Stage A: AI planning only
  - Stage B: backend source selection
  - Stage C: batched AI wording generation, max 5 questions per batch
  - Stage D: backend answer filling and validation
- TraineeProfilePage displays planSummary
- plan-summary styles added

### Live Smoke Test Result
Planning AI returned a structured makeup plan using:
- repeatMistake
- category

Final draft included:
- reused question-bank items
- generated recipe-bank items

Answer source verified:
- reused questions keep question-bank answers
- generated recipe questions get answers from recipe.components[].amount
- AI does not provide trusted answer keys

### Validation Added
Drafts are rejected for:
- unknown drinkCondition
- duplicate drinkCondition
- duplicate questionText
- missing source records
- answer mismatch against source truth

### Edge Cases Fixed
- duplicate generic questionText from reused question bank records
- empty recipe fields matching too broadly
- Vite sandbox spawn EPERM handled during build

### QA Completed
- seed loader parse check passed
- AI service import check passed
- live AI smoke test passed
- frontend lint passed
- frontend build passed

### Lesson
- source selection needs quality rules too, not just AI validation
- question bank records may need unique wording or metadata later
- recipe-bank grounding successfully prevents incorrect answer keys

### Rule Reinforced
- answer keys must come from source truth, never AI
- validation must apply to both reused and generated questions
- AI architecture should fail closed, not fail open

## Prompt 046 — AI v4 Balanced Exam Composition Planning

### Goal
Improve AI-generated exam drafts so they have balanced size and sugar-level coverage

### Feature
AI-generated next exam drafts should avoid obvious imbalance, such as:
- mostly Large drinks
- mostly Medium drinks
- mostly 100 sugar
- too much repetition in size/sugar composition

### Prompt Summary
Upgrade AI v3 pipeline with composition balancing:

- planner prompt asks for mixed sizes and sugar levels
- backend source selection tracks:
  - sizeDistribution
  - sugarDistribution
  - drinkCondition uniqueness
  - weak-area fit
- validation rejects obvious imbalance when alternatives exist
- planSummary can display size/sugar distribution
- AI v3 answer validation remains unchanged

### What Happened
- Codex proposed strengthening both planner prompt and backend source selection
- Balance is enforced by backend, not only prompt wording
- Frontend change remains small: display size/sugar distribution when available

### What Worked Well
- This slice improves exam quality without weakening answer safety
- Balance rules are practical rather than overly rigid
- Backend remains responsible for final source selection quality

### Lesson
- Once correctness is solved, AI quality depends on composition rules
- Good training exams need coverage balance, not just valid questions

### Rule Reinforced
- Do not rely on prompt alone for quality
- Backend should enforce product-quality constraints where possible
- Balance rules should prevent bad output, not over-constrain useful variation
## Prompt 047 — Approval With Practical Balance Constraint

### Goal
Approve AI v4 while preventing over-strict composition rules

### Prompt
Approved.

Proceed exactly as planned.

One note:
Keep balance validation practical, not overly strict. The goal is to prevent obvious imbalance, not force perfect 5/5 or 2-per-sugar distribution every time.

After implementation, provide:
1. what changed
2. example planSummary with size/sugar distribution
3. example generated draft distribution
4. confirmation AI v3 answer validation still works
5. manual QA results
What Happened
Approval reinforced practical balance over perfect distribution
AI v4 remains focused on quality improvement, not a full difficulty engine
What Worked Well
Clear distinction between “balanced enough” and “mathematically perfect”
Keeps output useful and flexible for real training
Lesson
Product quality rules should be strong enough to prevent bad output, but flexible enough to avoid blocking good drafts
Rule Reinforced
Avoid over-validating when practical variation is acceptable
Quality gates should protect user experience, not create unnecessary failures

### Final Outcome
- AI v4 balanced composition implemented
- Planner prompt now requests Medium/Large and sugar-level balance
- Planning context includes available sizes and sugar levels from recipe bank
- Backend source selection now prefers underrepresented:
  - size
  - sugarLevel
- Practical balance validation added
- Safe balance failure message added:
  - "AI draft did not meet balance rules. Please try again."
- planSummary now includes:
  - sizeDistribution
  - sugarDistribution
- TraineeProfilePage displays size/sugar distribution
- plan summary styling added

### Live Smoke Test Result
10-question draft distribution:
- Medium: 4
- Large: 6
- Sugar levels:
  - 0: 2
  - 30: 2
  - 50: 2
  - 70: 2
  - 100: 2

### QA Completed
- seed loader parse check passed
  - 13 question records
  - 109 recipe records
- AI service import check passed
- frontend lint passed
- frontend build passed
- live AI v4 smoke test passed
- no auto-assignment added
- no DB draft save added

### What Worked Well
- Balanced source selection fixed the “Large 100 sugar” bias
- planSummary makes composition transparent to manager
- AI v3 answer safety remained intact

### Lesson
- AI quality improves when planner guidance and backend selection rules work together
- transparency in planSummary helps users trust generated drafts

### Rule Reinforced
- AI composition quality should be enforced by backend, not just prompt wording
- Always preserve answer safety when adding AI quality improvements

## Prompt 048 — AI v5 Targeted Variety Planning

### Goal
Improve AI-generated exam composition so it is weighted toward trainee weaknesses, not evenly distributed

### Feature
AI-generated next exam drafts should:
- prioritize weak patterns (size, sugar, category)
- maintain variety
- avoid artificial equal distribution

### Prompt Summary
Upgrade AI v4 balanced composition into targeted variety:

- planner prompt emphasizes:
  - do not force equal distribution
  - prioritize trainee weak patterns
  - keep variety but allow weighting
  - treat partial sweetness (70/50/30) as a meaningful cluster
  - treat edge sweetness (100/0) as separate

- backend source selection scoring updated to:
  - strongly weight:
    - recipe mistake history
    - weak categories
    - weak size patterns
    - weak sugar patterns
  - mildly penalize over-represented size/sugar
  - avoid forcing perfect balance

- composition validation updated to:
  - block extreme imbalance (all same size/sugar)
  - allow uneven but reasonable distributions
  - remove requirement for equal sugar coverage

- planSummary enhanced with:
  - sizeDistribution
  - sugarDistribution
  - targetedWeakPatterns

### What Happened
- Codex introduced pattern inference from trainee history:
  - size misses
  - sugar-level misses
  - grouped sweetness clusters
- Source selection now blends:
  - targeting score (primary)
  - variety score (secondary)
- Balanced composition from v4 evolved into targeted variety

### What Worked Well
- Removed artificial even distribution behavior
- Better alignment between exam content and trainee weaknesses
- Maintained AI v3 answer safety and validation

### Lesson
- Equal distribution is not the same as good training
- Effective training requires weighted focus with controlled variation

### Rule Reinforced
- prioritize trainee-specific patterns over generic balance
- enforce variety as a constraint, not a goal
- AI composition should reflect learning intent, not symmetry
## Prompt 049 — Approval With Targeted Variety Principle

### Goal
Approve AI v5 while reinforcing correct weighting behavior

### Prompt
Approved.

Proceed exactly as planned.

One important note:
Do not try to make distribution look random for its own sake. It should be trainee-weighted first, varied second, and never artificially equal unless the trainee history supports that.

After implementation, provide:
1. what changed
2. example targetedWeakPatterns
3. example size/sugar distribution
4. confirmation AI v3 answer safety still works
5. manual QA results
What Happened
Approval emphasized correct ordering of priorities:
trainee weakness
variety
avoid artificial balance
What Worked Well
Clear distinction between randomness and targeted variation
Prevents future regression into “perfect distribution” behavior
Lesson
randomness is not intelligence
targeted weighting produces better training outcomes
Rule Reinforced
trainee data drives composition
avoid cosmetic randomness
balance is a constraint, not the objective

### Final Outcome
- AI v5 targeted variety implemented
- Planner prompt now emphasizes:
  - trainee-weighted composition
  - no forced equal distribution
- Backend now infers weak patterns from trainee history:
  - size patterns (Medium vs Large)
  - sugar patterns (100, 70, 50, 30, 0)
  - grouped sweetness clusters:
    - partial sweetness: 70/50/30
    - edge sweetness: 100/0
  - weak blank categories (e.g., Ingredient Amount)

- Source selection scoring updated:
  - primary: weakness targeting
  - secondary: variety control
  - avoids both:
    - extreme concentration
    - artificial equal distribution

- Composition validation relaxed:
  - still blocks extreme imbalance
  - no longer pushes toward perfect 2/2/2/2/2 distribution

- Fixed shorthand recipe mapping:
  - drinkCondition now resolves to correct sugar-level recipe
  - prevents incorrect source-row mapping

- Frontend:
  - displays `targetedWeakPatterns`
  - retains sizeDistribution and sugarDistribution display

### Live Smoke Test Result
targetedWeakPatterns:
- partial sweetness
- 0
- 50
- Large size
- Medium size
- Ingredient Amount

10-question draft distribution:
- size:
  - Medium: 4
  - Large: 6
- sugar:
  - 50: 4
  - 70: 3
  - 0: 2
  - 30: 1

### QA Completed
- seed loader parse check passed
  - 13 question records
  - 109 recipe records
- AI service import check passed
- frontend lint passed
- frontend build passed
- live AI v5 smoke test passed
- no auto-assignment added
- no DB draft save added

### What Worked Well
- eliminated artificial equal distribution behavior
- improved alignment with trainee weakness patterns
- maintained strong answer correctness guarantees from v3
- composition now reflects training intent instead of symmetry

### Lesson
- training quality improves when composition reflects learning gaps
- equal distribution can reduce effectiveness if it ignores weakness patterns
- clustering (like partial sweetness) is more meaningful than treating all values independently

### Rule Reinforced
- prioritize trainee-specific patterns over generic balance
- use grouping (e.g., 70/50/30) to reflect real training concepts
- enforce variety as a guardrail, not a target

## Prompt 050 — Owner Control Panel MVP

### Goal
Complete the owner role with a read-only system control panel summarizing the local training system

### Feature
Owner dashboard shows:
- system overview
- users and roles
- trainee count
- assignment status summary
- submission/review summary
- AI availability
- database persistence info
- quick navigation links

### Prompt Summary
Add a backend summary endpoint and simple frontend dashboard:

Backend:
- GET /api/owner/summary
- returns:
  - users (total, byRole, traineeCount)
  - assignments (total, byStatus)
  - submissions (total, byReviewStatus)
  - ai (enabled, apiKeyConfigured)
  - database (persistenceType, path as relative)
  - systemOverview (persistenceType, generatedAt)

Frontend:
- replace OwnerDashboard placeholder with read-only panel
- display all summary sections
- add quick links:
  - Manager Dashboard
  - Manager Submissions
  - Trainee Profile (manager view)

Constraints:
- read-only only
- no user management
- no AI toggle UI
- no DB admin
- no charts

### What Happened
- Added owner-summary.service and owner.routes
- Mounted /api/owner in app
- Aggregated counts from SQLite-backed stores
- Exposed safe AI status (flags only)
- Exposed relative DB path (no absolute path)
- Implemented OwnerDashboard UI and styles
- Added ownerApi service

### What Worked Well
- Completes 3-role app structure
- Provides quick system visibility for local deployments
- Keeps scope tight (no admin complexity)

### Lesson
- role completeness matters for product readiness
- summaries are often enough for MVP admin needs

### Rule Reinforced
- admin/owner features should start read-only
- never expose secrets (e.g., API keys)
- prefer relative/safe paths over machine-specific details
## Prompt 051 — Approval With Safe Path Display

### Goal
Approve owner panel while preventing exposure of local machine paths

### Prompt
Approved with one adjustment:

For database path, show a safe relative path instead of full absolute machine path:
backend/data/bubble-tea-training.db

Everything else is approved.

After implementation, provide:
1. what changed
2. example owner summary response
3. manual QA steps
4. any regression risks
What Happened
Approval emphasized safe display of local database path
Ensured no sensitive environment data is exposed
What Worked Well
Simple safeguard avoids leaking local machine structure
Still provides useful info for deployment/debugging
Lesson
even local apps should avoid exposing unnecessary system details
Rule Reinforced
sanitize operational info in UI
expose capability, not secrets

### Final Outcome
- Owner Control Panel MVP implemented
- GET /api/owner/summary added
- owner summary service aggregates SQLite-backed:
  - users
  - assignments
  - submissions
  - AI status
  - database info
- ownerApi.js added
- OwnerDashboard.jsx replaced with read-only control panel
- responsive owner dashboard styles added
- database path shown safely as:
  - backend/data/bubble-tea-training.db
- no settings editor added
- no user management added
- no AI toggle UI added
- no DB admin added

### Example Summary Shape
- systemOverview includes persistenceType and generatedAt
- users includes total, byRole, traineeCount
- assignments includes total and byStatus
- submissions includes total and byReviewStatus
- ai includes enabled and apiKeyConfigured
- database includes persistenceType and relative path

### QA Completed
- backend owner summary returned expected data
- backend app import passed
- frontend lint passed
- frontend production build passed
- owner panel remains read-only

### Regression / Future Note
- Owner quick links currently point to manager pages, but role guard may block owner access
- Future slice should decide whether owner can access manager routes or needs owner-specific versions
- Counts depend on local SQLite data state

## Prompt 052 — Role Flow + Product Readiness Polish

### Goal
Improve overall app usability by fixing role navigation and bundling small related UX fixes

### Feature
- owner can access manager operational pages
- role guard supports multiple roles
- owner quick links work correctly
- manager pages show owner context when accessed by owner
- minor empty/fallback UX improvements

### Prompt Summary
Bundle related small improvements into one slice:

Routing:
- update RequireRole to accept allowedRoles array
- manager routes allow:
  - manager
  - owner
- trainee routes remain trainee-only
- owner routes remain owner-only

Owner navigation:
- fix OwnerDashboard quick links:
  - Manager Dashboard
  - Manager Submissions
  - Trainee Profile
  - Assignment page

UX:
- add small label on manager pages when accessed by owner:
  - "Viewing manager tools as owner"
- ensure empty states are present and not confusing

Constraints:
- frontend-only
- no permissions system
- no new backend endpoints
- no workflow changes

### What Happened
- Route guard updated to support multi-role access
- Owner can now access manager operational pages directly
- OwnerDashboard quick links fixed
- Small context label added for owner viewing manager tools
- Minor empty state polish reviewed and improved

### What Worked Well
- resolved owner role usability gap
- no need for duplicate pages or RBAC system
- minimal code change for high UX impact

### Lesson
- small navigation issues can block perceived product completeness
- role hierarchy can be handled simply without full permissions system

### Rule Reinforced
- bundle related small UX fixes into one slice
- prefer simple role hierarchy over premature RBAC
- keep polish slices focused and low-risk
## Prompt 053 — Approval for Role Flow Polish

### Goal
Approve bundled UX slice without over-engineering

### Prompt
Approved.

Proceed exactly as planned.

Keep this frontend-only unless you discover a real blocker.

After implementation, provide:
1. what changed
2. manual QA steps
3. any regression risks
What Happened
approval emphasized bundling and simplicity
ensured no unnecessary backend or permissions complexity
What Worked Well
clear scope boundary kept slice clean
prevented drift into RBAC or system redesign
Lesson
many product issues are solved with small, well-scoped fixes
resist turning polish into architecture work
Rule Reinforced
do not overbuild for simple role hierarchy
keep slices aligned to user-facing value

### Final Outcome
- AppRoutes now supports explicit allowed role lists
- manager routes allow:
  - manager
  - owner
- trainee routes remain trainee-only
- owner routes remain owner-only
- OwnerViewingNotice.jsx added
- owner context notice appears on:
  - Manager Dashboard
  - Submissions
  - Review
  - Trainee Profile
  - Assignment Page
- OwnerDashboard quick links updated:
  - Manager Dashboard
  - Manager Submissions
  - Trainee Profile
  - Assignment Page
- trainee profile empty states improved for:
  - no history
  - no weak areas
  - no repeated weak areas
  - no recipe mistakes
- owner viewing label styling added
- frontend lint passed
- frontend build passed

### QA Completed
- owner can access manager tools from owner dashboard
- owner sees “Viewing manager tools as owner”
- manager sees manager pages without owner label
- trainee routes still work
- trainee is safely blocked from manager/owner routes
- logout and redirects still work
- empty trainee profile states are readable

### Regression Risks
- owner can now perform manager actions because owner is treated as above manager
- no granular permissions layer yet
- stale session role may require logout/login to refresh

## Prompt 054 — Owner Navigation + Final Readiness Polish

### Goal
Fix owner navigation when accessing manager tools and improve final usability polish

### Feature
- owner can return to Owner Dashboard from manager pages
- navigation is role-aware (owner vs manager)
- existing manager workflow links are preserved
- small copy/UX inconsistencies fixed

### Prompt Summary
Bundle owner navigation fixes and light polish:

Navigation:
- detect role via session (owner vs manager)
- on manager operational pages:
  - owner sees: "Back to Owner Dashboard" → /owner
  - manager keeps existing links:
    - "Back to Manager Dashboard"
    - "Back to Submissions" where applicable

Pages updated:
- Manager Dashboard
- Assignment Page
- Submissions Page
- Review Page
- Trainee Profile Page

Rules:
- keep useful local workflow navigation:
  - Review keeps "Back to Submissions"
  - Trainee Profile keeps "Back to Submissions" if present
- add owner back link without removing existing useful links

Polish:
- fix outdated copy (e.g., remove "temporary memory" references; now SQLite)
- keep styling consistent with existing buttons

Constraints:
- frontend-only
- no routing refactor
- no backend changes
- no permissions system

### What Happened
- added role-aware back navigation on manager pages
- owner now has consistent path back to /owner
- preserved manager workflow links
- updated outdated copy related to persistence

### What Worked Well
- resolves navigation dead-ends for owner role
- minimal code change with high usability impact
- maintains existing workflows

### Lesson
- cross-role access requires symmetric navigation paths
- small navigation gaps can break user flow

### Rule Reinforced
- always provide a clear "way back" for cross-role navigation
- preserve local workflow navigation while adding global navigation
- bundle small UX fixes into a single slice
## Prompt 055 — Approval With Workflow Preservation

### Goal
Approve owner navigation fixes while preserving manager workflows

### Prompt
Approved.

Proceed exactly as planned.

One note:
Keep useful local workflow navigation where it helps, especially:
- Review page should still allow Back to Submissions
- Trainee Profile should still allow Back to Submissions if already present

But owner should always have a clear Back to Owner Dashboard option.

After implementation, provide:
1. what changed
2. manual QA steps
3. any regression risks
What Happened
approval emphasized preserving existing workflow navigation
ensured owner navigation does not replace useful local links
What Worked Well
avoids over-simplifying navigation
maintains usability for both roles
Lesson
adding navigation should not remove context-specific paths
users often need both “go back in flow” and “go back to home”
Rule Reinforced
global navigation + local workflow navigation should coexist

### Final Outcome
- OwnerDashboardBackLink.jsx added
- Back to Owner Dashboard appears for owner sessions only
- owner back navigation added to:
  - ManagerDashboard
  - AssignmentPage
  - SubmissionListPage
  - ReviewPage
  - TraineeProfilePage
- Review page still keeps Back to Submissions
- Trainee Profile still keeps Back to Submissions
- manager sessions do not see owner-dashboard link
- assignment copy updated from temporary memory to local SQLite training database
- frontend lint passed
- frontend build passed

### QA Completed
- owner sees Back to Owner Dashboard on manager pages
- owner can return to /owner from manager pages
- manager does not see owner-dashboard link
- manager local navigation still works
- review/profile local workflow navigation preserved

### Regression Risks
- owner navigation depends on sessionStorage role
- owner currently retains manager operational access

## Prompt 056 — QA Stabilization Slice (System Integrity First)

### Goal  
Fix critical workflow and data integrity issues discovered during QA before building new features

---

### Feature  
- enforce single active assignment per trainee  
- prevent invalid submissions from entering system  
- block duplicate submit and duplicate review actions  
- stabilize submission page on refresh  
- improve dev restart reliability  

---

### Prompt Summary  
Bundle core system integrity fixes into one slice:

**Assignment lifecycle:**
- enforce only one active assignment per trainee  
- when creating new assignment:
  - mark previous active assignments as `superseded`  
  - keep newest assignment as `active`  
- completed assignments remain `completed` and never resurface  

**Submission validation:**
- require:
  - examTitle  
  - traineeUsername (stable identity)  
  - non-empty questions array  
- each question must include:
  - id or questionId  
  - questionText or drinkCondition  
  - non-empty blanks or perBlankResults  

**Duplicate protection:**
- trainee exam:
  - add `isSubmitting` state  
  - disable submit button during save  
- manager review:
  - prevent duplicate save  
  - backend returns `409` if already reviewed  
  - do not overwrite `reviewedAt`  

**Submission page stability:**
- navigate with submissionId after save  
- load submission from backend if router state missing  
- fallback to clean message if load fails  

**Dev stability:**
- add minimal restart script or documentation  
- ensure backend restart QA is repeatable  

**Constraints:**
- no new product features  
- no AI changes  
- no role/identity system changes  
- no over-engineering  

---

### What Happened  
- QA findings were translated into a focused stabilization slice  
- plan targeted root causes instead of surface fixes  
- backend and frontend changes were coordinated  
- no drift into new features or AI logic  

---

### What Worked Well  
- combining multiple integrity fixes into one slice maintained momentum  
- backend validation + frontend guards created reliable behavior  
- assignment lifecycle fix removed core workflow inconsistency  
- submission validation protected downstream data quality  

---

### Lesson  
- system integrity issues are higher priority than feature gaps  
- bad data early will corrupt all future logic (history, AI, reporting)  
- workflow bugs are more dangerous than UI bugs  
- QA results should define slices, not backlog order  

---

### Rule Reinforced  
- always enforce single “active” state in core workflows  
- validate all backend inputs before accepting data  
- prevent duplicate user actions at both UI and API level  
- stabilize navigation paths for refresh/re-entry scenarios  
- run QA before expanding system capabilities  

---

### Final Outcome  
- assignment lifecycle is deterministic (no resurfacing old work)  
- invalid submissions are rejected at backend  
- duplicate submit and review actions are controlled  
- submission page survives refresh via ID-based loading  
- backend restart QA is now repeatable  

---

### QA Completed  
- multiple assignment creation correctly supersedes old ones  
- submission with empty questions is rejected (400)  
- duplicate review save returns 409 and does not overwrite timestamp  
- trainee submit button disables during save  
- submission page reloads correctly using submissionId  
- frontend lint passed  
- frontend build passed  

---

### Regression Risks  
- assignment status logic may affect dashboard counts (active vs superseded)  
- stricter submission validation may reject previously accepted edge-case payloads  
- submission page now depends on backend availability for reload  
- duplicate-action guards depend on frontend state correctness (`isSubmitting`)

## Prompt 057 — Approval With Stabilization Adjustments

### Goal  
Approve the QA stabilization slice with final implementation constraints

### Prompt  
Approved with three adjustments:

1. Use `traineeUsername` as the stable trainee identity for this slice.  
Do not introduce `traineeId` yet.

2. For superseded assignments:  
- status should be exactly `superseded`  
- completed assignments stay `completed`  
- only previous `active` assignments should be changed  

3. For duplicate review save:  
- backend should return `409`  
- do not overwrite `reviewedAt`  
- frontend should show the backend message clearly  

Everything else in your plan is approved.

Proceed with the QA Stabilization Slice.

After implementation, report:
- files changed  
- behavior changed  
- tests run  
- any issues or tradeoffs  

---

### What Happened  
- approval clarified identity model (`traineeUsername` over `traineeId`)  
- assignment lifecycle rules were explicitly locked  
- duplicate review behavior was strictly defined  

---

### What Worked Well  
- small targeted adjustments prevented data model drift  
- approval step aligned backend and frontend expectations  
- avoided introducing unnecessary identity changes mid-slice  

---

### Lesson  
- approval phase is critical for locking system invariants  
- identity decisions should not shift mid-implementation  
- small wording differences (e.g., status values) matter for system consistency  

---

### Rule Reinforced  
- approval must explicitly define critical data rules  
- never introduce new identity models inside unrelated slices  
- always standardize status values across workflows  
- backend response behavior (e.g., 409) must be predictable and enforced  

---

### Final Outcome  
- stabilization slice executed with clear constraints  
- assignment lifecycle and submission validation aligned with system model  
- review flow now has deterministic behavior  

### Final Outcome
- creating a new assignment now requires `traineeUsername`
- previous `active` assignments for the same trainee are marked exactly `superseded`
- completed assignments remain `completed`
- superseded assignments no longer reappear as current work
- backend rejects invalid submissions:
  - missing `traineeUsername`
  - empty `questions`
  - malformed question items
  - questions with no blank/result rows
- duplicate review save returns `409`
- `reviewedAt` is not overwritten
- frontend shows the backend duplicate-review message clearly
- trainee submit button disables while saving
- review save button disables while saving
- saved submission page supports `/trainee/exam/submission/:submissionId`
- submission page can reload from backend after refresh
- README includes minimal local restart QA notes

---

### Files Changed
- `backend/src/modules/assignments/assignment.service.js`
- `backend/src/modules/assignments/assignment.store.js`
- `backend/src/modules/submissions/submission.service.js`
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/pages/trainee/ExamPage.jsx`
- `frontend/src/pages/trainee/ExamSubmissionPage.jsx`
- `frontend/src/pages/manager/ReviewPage.jsx`
- `README.md`

---

### QA Completed
- backend app import passed
- frontend lint passed
- frontend production build passed
- service-level workflow test passed:
  - first active assignment became `superseded`
  - newest assignment remained `active`
  - completing newest left no older current assignment
  - invalid submissions returned clean errors
  - first review saved
  - second review returned `409`
  - `reviewedAt` remained unchanged

---

### Issues / Tradeoffs
- updated backend behavior was tested through service modules because the already-running backend on port `3001` was an older process
- existing old active assignments without `traineeUsername` are not retroactively cleaned up
- stabilized behavior applies to new assignments created with stable `traineeUsername`

---

### What Worked Well
- QA findings became a focused stabilization slice instead of scattered fixes
- backend validation and frontend guards reinforced each other
- assignment lifecycle now has deterministic state behavior
- submission page refresh behavior is stronger without adding full history logic

---

### Lesson
- stabilization slices should fix root workflow rules, not just visible symptoms
- old data can remain a tradeoff if the MVP path is new-data correctness
- service-level tests are useful when local runtime process control is limited

---

### Rule Reinforced
- require stable identity before lifecycle logic
- only one active assignment should exist per trainee
- backend must reject structurally invalid data
- duplicate final actions should be blocked or explicitly handled
- refresh/re-entry paths matter once data is persisted
## Prompt 059 — Identity + Role Management Slice

### Goal  
Replace seeded/mock users with a real MVP identity system including registration, login, owner role control, and basic account management

---

### Feature  
- user registration with required identity fields  
- login using real user records  
- owner-controlled role management (trainee ↔ manager)  
- initial owner account enforcement  
- basic account settings (email + password update)  
- migration from plaintext password to hashed password  

---

### Prompt Summary  
Bundle identity and role system into one slice:

**User registration:**
- fields:
  - username
  - firstName
  - lastName
  - email
  - password  
- default role = `trainee`  
- enforce unique username  
- store email for future communication  
- store password as salted hash (not plaintext)  

**Login update:**
- login using username + password + role  
- reject role mismatch  
- return safe user object:
  - username
  - firstName
  - lastName
  - email
  - role  
- do not return password hash  

**Owner account:**
- ensure one owner exists on startup  
- document default owner credentials  
- prevent public creation of owner  

**Role management:**
- owner can:
  - promote trainee → manager  
  - demote manager → trainee  
- prevent removing/demoting last owner  
- backend enforces owner-only actions  

**Account settings:**
- update email  
- change password:
  - require current password  
  - validate new password  

**Migration:**
- add columns:
  - firstName
  - lastName
  - email
  - passwordHash  
- if plaintext password exists:
  - convert to salted hash on startup  
- stop using plaintext password for login  

**Compatibility:**
- preserve `traineeUsername` as stable identity key  
- existing assignment/submission/review flows must continue working  
- assignment page should use real trainee users  

**Constraints:**
- no email sending  
- no password reset flow  
- no JWT/auth middleware  
- no AI changes  
- no workflow refactor  
- keep MVP-simple  

---

### What Happened  
- identity system replaced seeded users with real registration flow  
- backend and frontend were aligned on user model  
- password storage migrated to secure hashing  
- role management introduced without changing core workflows  

---

### What Worked Well  
- combining registration, login, and role control into one slice kept system cohesive  
- migration approach avoided breaking existing data  
- preserving `traineeUsername` ensured compatibility with existing flows  
- minimal auth design kept implementation simple and fast  

---

### Lesson  
- identity systems should be introduced as a full slice, not partial features  
- migration strategy is critical when upgrading data models  
- security improvements (password hashing) can be added without overbuilding auth systems  
- compatibility with existing workflows must be preserved during structural upgrades  

---

### Rule Reinforced  
- never store plaintext passwords  
- always maintain a stable identity key across workflows  
- enforce role control in backend, not just frontend  
- combine related identity features into one slice  
- keep authentication MVP-simple before scaling complexity  

---

### Final Outcome  
- users can register and log in with real credentials  
- roles are enforced and manageable by owner  
- passwords are stored securely as salted hashes  
- system supports real users without breaking existing workflows  
- foundation ready for email system and external communication  

---

### QA Completed  
- user registration works  
- duplicate username rejected  
- login validates password and role  
- role promotion/demotion works  
- owner restrictions enforced  
- account settings update email and password  
- assignment flow works with registered trainees  
- submission still records `traineeUsername`  
- frontend lint passed  
- frontend build passed  

---

### Regression Risks  
- migration logic may fail for unexpected legacy user records  
- incorrect role enforcement could expose restricted endpoints  
- password hashing errors could block login  
- session storage still not production-grade (expected for MVP)  

### Final Outcome
- Identity + Role Management Slice completed
- registration added at `/register`
- new users default to `trainee`
- registration redirects to login; no auto-login
- login now verifies password hash and selected role
- safe user object returns only:
  - username
  - firstName
  - lastName
  - email
  - role
- owner user management added at `/owner/users`
- owner can promote trainee → manager
- owner can demote manager → trainee
- owner role cannot be changed from role management page
- backend verifies actor username belongs to owner before user listing or role updates
- account settings added at `/account`
- users can update email and change password
- existing workflows still use `traineeUsername`
- frontend derives display names from firstName + lastName

---

### Files Changed
Backend:
- `backend/src/db/init.js`
- `backend/src/modules/auth/auth.service.js`
- `backend/src/modules/auth/password.js`
- `backend/src/modules/users/user.service.js`
- `backend/src/routes/auth.routes.js`
- `backend/src/routes/user.routes.js`
- `backend/src/modules/ai/next-exam.service.js`

Frontend:
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/layouts/RoleLayout.jsx`
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/pages/RegisterPage.jsx`
- `frontend/src/pages/AccountSettingsPage.jsx`
- `frontend/src/pages/owner/OwnerDashboard.jsx`
- `frontend/src/pages/owner/OwnerUsersPage.jsx`
- `frontend/src/pages/trainee/TraineeHome.jsx`
- `frontend/src/pages/trainee/ExamPage.jsx`
- `frontend/src/pages/manager/AssignmentPage.jsx`
- `frontend/src/pages/manager/SubmissionListPage.jsx`
- `frontend/src/services/authApi.js`
- `frontend/src/services/managerApi.js`
- `frontend/src/services/userApi.js`
- `frontend/src/utils/userDisplayName.js`
- `frontend/src/styles/global.css`
- `README.md`

---

### Database Changes
- migrated `users` away from `displayName`
- added / uses:
  - `firstName`
  - `lastName`
  - `email`
  - `passwordHash`
- passwords stored as `salt:hash`
- existing plaintext passwords hashed once on startup
- plaintext values cleared
- verified `plaintextCount: 0`
- default owner remains:
  - username: `owner`
  - password: `owner123`

---

### QA Completed
- DB migration/import check passed
- backend app import passed
- identity service test passed:
  - register trainee
  - duplicate username rejected
  - valid login
  - wrong password rejected
  - wrong role rejected
  - owner list users
  - non-owner list rejected
  - promote/demote
  - owner role change blocked
  - update email
  - change password
  - old password rejected
  - new password works
- live HTTP smoke test on temporary port `3011` passed
- frontend lint passed
- frontend production build passed

---

### Issues / Tradeoffs
- local test users were created in SQLite during verification
- auth remains MVP-local
- no JWT/session middleware yet
- backend actor checks verify submitted actor username against DB role
- this is acceptable for local MVP but not production-grade authentication

---

### What Worked Well
- identity was implemented as one complete slice instead of scattered partial features
- migration preserved existing local users
- password hashing upgraded security without overbuilding auth
- `traineeUsername` remained stable, so assignment/submission workflows were not broken

---

### Lesson
- identity changes should preserve workflow keys
- password migration must be handled during startup, not manually
- role management needs backend enforcement even in MVP mode
- real users should come before email/reporting features

---

### Rule Reinforced
- never store plaintext passwords
- do not introduce new identity keys unless needed
- owner-only actions must be checked in backend
- registration should not create privileged roles
- MVP auth can stay simple, but its limits must be documented

## Prompt 060 — Email Notification Slice

### Goal  
Add simple email notifications for core workflow events without affecting system stability

---

### Feature  
- email notifications for:
  - exam assigned  
  - exam submitted  
  - review completed  
- recipient resolution based on user roles  
- SMTP-based email sending  
- graceful handling when email is not configured  

---

### Prompt Summary  
Bundle email notification logic into one slice:

**Email configuration:**
- use environment variables:
  - SMTP_HOST  
  - SMTP_PORT  
  - SMTP_USER  
  - SMTP_PASS  
  - SMTP_FROM  
- email is considered configured only if ALL fields exist  
- if missing:
  - skip sending  
  - log “email not configured”  
  - do not fail workflow  

**Email service:**
- create minimal service:
  - `sendEmail({ to, subject, text })`
  - `sendExamAssignedEmail(...)`
  - `sendExamSubmittedEmail(...)`
  - `sendReviewCompletedEmail(...)`
- use `nodemailer`  
- keep templates plain text  
- no template system  

**Triggers:**
- exam assigned:
  - after assignment DB write  
  - send to trainee  
- exam submitted:
  - after submission DB write  
  - send to managers + owners  
- review completed:
  - after review DB update  
  - send to trainee  

**Recipient logic:**
- trainee email from `traineeUsername` lookup  
- managers = users with role `manager`  
- owners = users with role `owner`  
- skip users with no email  
- deduplicate emails  

**Failure handling:**
- email failure does NOT break workflow  
- always catch errors  
- return/send status internally only  
- no API response change  

**Logging:**
- log:
  - event type (assigned/submitted/reviewed)  
  - recipient count  
  - status (sent/skipped/failed)  
- do NOT log:
  - SMTP credentials  
  - full email body  

**Constraints:**
- no frontend changes required  
- no notification preferences  
- no background jobs  
- no password reset email  
- no API shape changes  
- no AI changes  

---

### What Happened  
- email system added as backend side-effect  
- workflow triggers integrated after DB operations  
- SMTP-based sending introduced with safe fallback  
- no changes made to core API responses or workflows  

---

### What Worked Well  
- email added without impacting existing flows  
- backend-only implementation kept system stable  
- recipient logic reused existing user roles cleanly  
- logging provides visibility without overbuilding  

---

### Lesson  
- communication systems should be added after identity is stable  
- side-effect features must never break core workflows  
- minimal email systems are sufficient for MVP  
- always design for “not configured” state  

---

### Rule Reinforced  
- side effects must never block primary workflow  
- always trigger notifications AFTER persistence  
- avoid modifying API contracts for non-critical features  
- deduplicate recipients to prevent spam  
- keep external integrations simple in MVP stage  

---

### Final Outcome  
- email notifications sent for:
  - exam assignment  
  - exam submission  
  - review completion  
- system works even if email is not configured  
- recipients correctly resolved from user roles  
- duplicate emails prevented  
- workflows remain unchanged and stable  

---

### QA Completed  
- assignment still succeeds with no SMTP config  
- submission still succeeds with no SMTP config  
- review still succeeds with no SMTP config  
- email service returns skipped when not configured  
- logs show correct event type and status  
- frontend lint passed  
- frontend build passed  

---

### Regression Risks  
- incorrect SMTP config may cause silent failures (expected, logged)  
- missing user email reduces notification coverage  
- multiple owners/managers increase email volume (deduplicated)  
- no retry mechanism for failed emails (acceptable for MVP)

### Final Outcome
- Email Notification Slice completed
- `nodemailer` installed in backend only
- SMTP config added:
  - `SMTP_HOST`
  - `SMTP_PORT`
  - `SMTP_USER`
  - `SMTP_PASS`
  - `SMTP_FROM`
- email is skipped if any SMTP config is missing
- workflow continues even when email is skipped or fails
- email side effects trigger only after DB persistence succeeds:
  - assignment created → trainee email
  - submission created → managers + owners email
  - review saved → trainee email
- recipients are filtered for non-empty email
- duplicate recipient emails are deduplicated
- existing API response shapes were not changed
- email errors are caught locally and do not throw upward

---

### Files Changed
- `backend/package.json`
- `backend/package-lock.json`
- `backend/src/config/env.js`
- `backend/src/modules/email/email.service.js`
- `backend/src/modules/users/user.service.js`
- `backend/src/modules/assignments/assignment.service.js`
- `backend/src/modules/submissions/submission.service.js`
- `README.md`

No frontend files changed.

---

### Dependency Added
- `nodemailer` installed in `backend` only

---

### QA Completed
- `npm install nodemailer` passed
- backend app import passed
- frontend lint passed
- frontend production build passed
- workflow test with SMTP unconfigured passed:
  - assignment persisted
  - submission persisted
  - review persisted
  - all email notifications skipped cleanly

---

### Example Logs
```text
email event=assigned recipients=1 status=skipped reason=not_configured
email event=submitted recipients=3 status=skipped reason=not_configured
email event=reviewed recipients=1 status=skipped reason=not_configured

## Prompt 061 — AI Draft Approval → Assignment Slice

### Goal  
Complete the AI exam workflow so manager/owner can generate, review, approve, and assign AI-generated exams to trainees

---

### Feature  
- AI draft persistence  
- draft validation and approval flow  
- assignment creation from approved AI draft  
- integration with existing assignment lifecycle  
- trainee exam uses assigned AI questions  

---

### Prompt Summary  
Bundle AI draft workflow into one slice:

**AI draft generation:**
- use existing AI generation (`next-exam`)
- persist validated draft into SQLite
- include:
  - draftId
  - title
  - generatedAt
  - generatedByUsername
  - traineeUsername
  - questions (JSON)
  - planSummary (JSON)
  - validationStatus
  - approvalStatus (`draft`)

**Draft validation:**
- must pass before:
  - approval  
  - assignment  
- rules:
  - non-empty questions  
  - valid recipe-backed answers  
  - valid blanks  
  - no duplicate drinkCondition  
  - no duplicate questionText  
- backend remains source of truth  

**Approval flow:**
- approve draft:
  - re-run validation  
  - set:
    - `approvalStatus = approved`
    - `approvedByUsername`
    - `approvedAt`
- block approval if validation fails  

**Assignment flow:**
- assign only if draft is approved  
- re-run validation before assignment  
- create assignment via existing `createAssignment`  
- store questions under:
  - `assignedExam.questions`
- mark draft:
  - `approvalStatus = assigned`
  - `assignedAssignmentId`  

**Status transitions:**
- allowed:
  - `draft → approved → assigned`
- disallowed:
  - `assigned → approved`
  - `approved → draft`

**Exam rendering:**
- trainee exam uses:
  - `assignedExam.questions` if present  
  - fallback to static questions otherwise  

**Compatibility:**
- preserve `traineeUsername` as identity  
- assignment lifecycle still supersedes old active assignment  
- submission and review flows unchanged  
- email side effects triggered naturally through assignment  

**Frontend flow:**
- generate draft  
- preview draft  
- approve draft  
- assign draft to trainee  
- display status labels:
  - AI Draft  
  - Backend Validated  
  - Approved  
  - Assigned  

**Constraints:**
- no draft editing  
- no draft history UI  
- no AI weighting refinement  
- no API redesign  
- no schema refactor beyond minimal additions  
- no weakening of answer validation rules  

---

### What Happened  
- AI draft moved from display-only to operational workflow  
- draft persistence introduced  
- approval step added before assignment  
- assignment system extended to support AI-generated questions  

---

### What Worked Well  
- reused existing assignment system instead of building a new path  
- preserved backend answer validation rules  
- minimal UI added to support full workflow  
- compatibility maintained with existing trainee and review flows  

---

### Lesson  
- AI features require explicit approval steps before execution  
- persistence is required to make AI outputs operational  
- reuse of existing systems reduces complexity and bugs  
- validation must run at every critical transition  

---

### Rule Reinforced  
- AI output must never be trusted without backend validation  
- approval is required before AI output becomes actionable  
- always reuse existing workflow systems when extending features  
- enforce strict state transitions to avoid inconsistent states  
- do not overbuild UI before workflow is complete  

---

### Final Outcome  
- AI draft can be generated, stored, approved, and assigned  
- approved drafts become real assignments  
- trainees receive AI-generated exams through normal workflow  
- system maintains full data integrity and validation  
- AI workflow is now fully integrated into training loop  

---

### QA Completed  
- AI draft generation works  
- draft is persisted with draftId  
- approval requires valid draft  
- invalid drafts are blocked  
- approved draft can be assigned  
- assignment created successfully with embedded questions  
- previous active assignment is superseded  
- trainee sees assigned AI exam  
- trainee submission works  
- manager review works  
- email side effect does not break workflow when SMTP missing  
- frontend lint passed  
- frontend build passed  

---

### Regression Risks  
- assignment size increases due to embedded question data  
- draft persistence introduces additional state management  
- incorrect validation could block valid drafts or allow invalid ones  
- AI-disabled environments limit end-to-end testing  

### Final Outcome
- AI Draft Approval → Assignment Slice completed
- AI generation now persists validated drafts
- generated drafts return:
  - `draftId`
  - `validationStatus`
  - `approvalStatus`
- draft approval API added
- approved draft assignment API added
- approved drafts become normal assignments through existing `createAssignment`
- AI questions are stored only under `assignedExam.questions`
- no existing assignment schema fields changed
- `ExamPage` uses `assignedExam.questions` when present
- static `examQuestions` remains fallback
- backend enforces strict status transition:
  - `draft -> approved -> assigned`
- approval and assignment both revalidate draft questions against recipe/question bank source truth
- assignment lifecycle rules and email side effects are preserved

---

### Files Changed
Backend:
- `backend/src/db/init.js`
- `backend/src/modules/ai/ai-draft.store.js`
- `backend/src/modules/ai/ai-draft.service.js`
- `backend/src/modules/ai/next-exam.service.js`
- `backend/src/modules/assignments/assignment.service.js`
- `backend/src/routes/ai.routes.js`

Frontend:
- `frontend/src/services/aiApi.js`
- `frontend/src/pages/manager/TraineeProfilePage.jsx`
- `frontend/src/pages/trainee/ExamPage.jsx`
- `frontend/src/styles/global.css`

---

### Database Changes
- added SQLite table `ai_drafts`
- stores JSON text fields for:
  - questions
  - planSummary
  - targetWeakAreas
- no assignment schema fields changed
- AI questions stored only under `assignedExam.questions`

---

### QA Completed
- backend app import check passed
- valid draft approval smoke test passed
- approved draft assignment smoke test passed
- assignment created with `assignedExam.questions`
- assignment lifecycle still leaves only one active assignment for trainee
- assigned draft cannot be approved again and returns `409`
- invalid/tampered answer draft rejected before approval
- empty question draft rejected before approval
- SMTP missing did not block assignment
- email skipped safely
- frontend lint passed
- frontend production build passed

---

### Issues / Tradeoffs
- live OpenAI generation was not exercised during verification
- verification used seeded source-bank-backed drafts
- persistence hook is attached after existing generation validation
- smoke-test draft/assignment rows were cleaned up after testing
- AI-disabled or no-network environments still require service-level testing

---

### What Worked Well
- AI draft workflow reused existing assignment path
- strict validation preserved answer safety
- assignment lifecycle and email side effects were kept intact
- storing questions under `assignedExam.questions` avoided schema disruption
- fallback to static questions preserved existing manual exam behavior

---

### Lesson
- AI output becomes useful only when connected to workflow
- approval must sit between generation and assignment
- AI persistence should stay simple until real usage demands history/audit features
- validation must happen at every transition, not just generation

---

### Rule Reinforced
- never trust AI-generated answers
- backend source of truth controls answer safety
- approved AI output must become normal workflow data, not a separate path
- status transitions must be enforced in backend
- avoid schema changes when embedded data solves the MVP need

### Final Outcome
- Reports, PDF Export + Reset History Slice completed
- trainee report now shows:
  - name
  - username
  - email
  - report generated time
- added `Print / Export PDF` using `window.print()`
- print CSS hides operational controls:
  - navigation
  - AI draft tools
  - reset controls
- managers and owners can reset trainee data
- reset requires confirmation
- reset supports optional reason
- reset hard-deletes trainee submissions
- reset marks trainee assignments exactly as `reset`
- current assignment lookup still returns only `active`
- reset assignments do not reappear as current work
- owner dashboard links to `/owner/reset-history`
- owner reset history page lists reset audit records

---

### Files Changed

Backend:
- `backend/src/db/init.js`
- `backend/src/modules/trainees/trainee-history.service.js`
- `backend/src/modules/submissions/submission.store.js`
- `backend/src/modules/assignments/assignment.store.js`
- `backend/src/modules/resets/reset-log.store.js`
- `backend/src/modules/resets/trainee-reset.service.js`
- `backend/src/routes/trainee.routes.js`
- `backend/src/routes/owner.routes.js`

Frontend:
- `frontend/src/pages/manager/TraineeProfilePage.jsx`
- `frontend/src/pages/owner/OwnerDashboard.jsx`
- `frontend/src/pages/owner/OwnerResetHistoryPage.jsx`
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/services/submissionsApi.js`
- `frontend/src/services/ownerApi.js`
- `frontend/src/styles/global.css`

---

### Database Changes
- added `reset_logs` table with:
  - resetId
  - trainee identity
  - actor username
  - actor role
  - reason
  - affected record summary JSON
  - timestamp
- no user accounts are deleted
- no recipe/question banks are deleted
- no AI source data is deleted
- no AI draft data is deleted

---

### QA Completed
- backend app import check passed
- frontend lint passed
- frontend production build passed
- service smoke test passed:
  - trainee reset attempt rejected with `403`
  - manager reset succeeded
  - affected submission count recorded before deletion
  - affected assignment count recorded
  - trainee history became empty after reset
  - current assignment no longer found
  - owner reset history returned log
  - manager reset history access rejected with `403`

---

### Reset Safety / Rollback
- reset runs inside a SQLite transaction
- transaction includes:
  - delete submissions
  - mark assignments `reset`
  - create reset log
- if log creation fails, reset rolls back
- matching is username-first
- legacy display-name fallback only touches rows where `traineeUsername` is missing
- avoids resetting another real trainee with the same display name

---

### Issues / Tradeoffs
- PDF export uses browser print, not generated PDF
- PDF formatting is readable but not pixel-perfect
- reset hard-deletes submissions by design for MVP
- manager can perform reset but cannot view global reset history
- owner has global reset history visibility

---

### What Worked Well
- reports, reset, and audit history were bundled into one operational slice
- reset behavior is atomic and auditable
- print-based PDF avoided unnecessary dependency
- owner audit visibility was added without expanding manager permissions
- username-first matching preserved identity safety

---

### Lesson
- reporting becomes more useful when paired with data reset and audit history
- destructive operations need audit logs from the start
- reset behavior must be atomic to avoid silent data loss
- browser print is good enough for MVP PDF export

---

### Rule Reinforced
- never reset user accounts when resetting training data
- destructive actions must require confirmation
- every reset must create an audit log
- reset + log must succeed or fail together
- owner audit visibility should be separate from manager operations
- prefer simple browser print before adding PDF dependencies

## Prompt 063 — Trainee Progress Summary Slice

### Goal
Provide a simple trainee-facing summary of progress and what to work on next, using existing data only.

### Prompt
Before doing anything, read and align to:
- PROJECT_CONTEXT.md
- CODEX_PLAYBOOK.md
- BACKLOG.md
- project_handoff.md

We are implementing the Trainee Progress Summary Slice.

Goal:
Give trainees a clear, simple view of:
- current weak areas
- recent performance
- what to focus on next

Scope:
- frontend-focused, backend only if a SMALL helper is needed
- use existing trainee history data
- do NOT build analytics system
- do NOT add charts
- do NOT change AI logic
- do NOT change assignment/submission/review logic
- do NOT change reports/PDF/reset systems
- keep MVP-simple and fast

---

## 1. Trainee Home Summary

Update trainee home page to include:

### Section: Current Status
- last exam result:
  - score if available
  - otherwise simple status (completed / pending review)
- pending review indicator if applicable

### Section: Weak Areas
- top weak areas (limit to 3–5)
- repeated weak areas if available
- if none, show simple “No major weak areas” message

### Section: What To Focus On
Derived ONLY from existing data:
- “Practice drinks: [top weak drinks]”
- “Review mistakes in: [top mistake categories]”

Rules:
- no new scoring logic
- no new calculations beyond simple sorting/filtering
- no AI involvement here

---

## 2. Data Usage (STRICT)

Use ONLY existing backend response:
- trainee history
- weak areas
- repeated weak areas
- mistake history

If needed:
- extend existing trainee history API SLIGHTLY
- do NOT create new module
- do NOT create new database table

---

## 3. Trainee Access

- trainee can see their own summary
- trainee cannot:
  - reset data
  - view reset history
  - access manager/owner controls

Ensure role-based UI still works correctly.

---

## 4. UI Rules

- simple sections (no tabs, no complex layout)
- readable lists only
- no charts, no graphs
- reuse existing styling
- keep vertical layout (stacked sections)

---

## 5. Edge Cases

Handle gracefully:
- no history → show “No training data yet”
- no weak areas → show positive message
- no completed exams → show “Start your first exam”

---

## 6. Testing

Frontend:
- lint
- build

Manual QA:
- login as trainee
- verify summary loads correctly
- verify weak areas displayed correctly
- verify suggestions match data
- verify empty states render correctly
- verify no manager/owner controls visible

---

## 7. IMPORTANT (Execution Rule)

Before making changes, explain your plan:
- files you will modify
- what data you will reuse
- any backend changes (must be minimal)
- UI structure

Wait for my approval before changing files.

---

## Final Constraint

This is a presentation slice only.

- do NOT build analytics
- do NOT add new backend systems
- do NOT over-engineer

Target implementation time:
~30–60 minutes

### Final Outcome
- Trainee Progress Summary Slice completed
- trainee home now loads existing trainee history using `sessionUser.username`
- added stacked summary sections:
  - Current Status
  - Weak Areas
  - What To Focus On
- suggestions derived only from existing data:
  - weak areas
  - repeated weak areas
  - recipe mistake history
  - latest round summary
- no backend changes
- no analytics system added
- no AI logic changes
- no manager/owner controls exposed

---

### Files Changed
- `frontend/src/pages/trainee/TraineeHome.jsx`
- `frontend/src/styles/global.css`

---

### QA Completed
- trainee home summary loads correctly
- weak areas displayed correctly
- suggestions derived from existing data only
- empty states handled:
  - no history
  - no weak areas
  - no practice drink data
- role-based UI remains correct (no manager/owner controls visible)
- frontend lint passed
- frontend production build passed

---

### Issues / Tradeoffs
- no trend or scoring system included (by design)
- suggestions are simple derived lists, not prioritized beyond basic sorting
- relies fully on existing history data quality

---

### What Worked Well
- pure presentation slice with zero backend impact
- reused existing data cleanly
- avoided analytics overbuild
- completed within intended time scope

---

### Lesson
- most valuable features are often presentation of existing data, not new systems
- strict scope control prevents unnecessary complexity
- simple summaries are enough for MVP guidance

---

### Rule Reinforced
- prefer reusing existing data over building new systems
- presentation slices must not introduce new logic layers
- keep trainee-facing UI simple and actionable
- enforce strict scope to prevent over-engineering```````````````

## Prompt 064 — Trainee-Specific Exam Numbering Slice

### Goal  
Ensure every trainee starts from Exam #1 and increments based on their own submission history

---

### Feature  
- trainee-specific exam numbering  
- remove global/static exam numbering  
- consistent numbering across manual and AI assignment  

---

### Prompt Summary  
Fix exam numbering by deriving it from trainee submission history:

**Core rule:**
- exam number is NOT stored on user profile  
- exam number is derived from submissions  

**Behavior:**
- no submissions → `Exam #1`
- existing submissions → `max(previous examNumber) + 1`

**Implementation:**
- make `createAssignment` the single source of truth  
- override incoming:
  - `assignedExam.examNumber`
  - `assignedExam.examTitle`
  - `currentExamNumber`

**Data source:**
- use submissions for `traineeUsername`
- prefer stored `examNumber`
- fallback to parsing `examTitle` only if needed

**Frontend:**
- remove hardcoded exam numbers
- show generic label before assignment:
  - "Assign Next Exam"
- display backend result after assignment

**AI compatibility:**
- AI draft title remains unchanged
- final assigned exam number comes from backend assignment service

**Constraints:**
- no new database tables  
- no user-level exam counter  
- no changes to AI logic  
- no changes to reset logic  
- no over-engineering  

---

### What Happened  
- exam numbering moved from global/static to trainee-specific  
- numbering logic centralized in assignment service  
- manual and AI assignments now share consistent numbering  
- frontend no longer shows misleading hardcoded exam numbers  

---

### What Worked Well  
- using submission history ensured accuracy  
- centralized logic avoided duplication  
- reset behavior naturally resets exam numbering  
- minimal frontend changes prevented UI inconsistency  

---

### Lesson  
- derived state is more reliable than stored counters  
- assignment service should own final data correctness  
- global numbering assumptions break multi-user systems  

---

### Rule Reinforced  
- do not store derived counters when they can be computed  
- always tie user-specific data to user-specific history  
- backend must be the single source of truth for core logic  
- avoid frontend assumptions for critical data  

---

### Final Outcome  
- each trainee starts from Exam #1  
- exam numbers increment correctly per trainee  
- reset returns trainee to Exam #1 automatically  
- AI and manual assignments use consistent numbering  
- system behavior is predictable and correct  

---

### QA Completed  
- new trainee receives Exam #1  
- same trainee increments to Exam #2 after submission  
- different trainee starts at Exam #1  
- reset returns trainee to Exam #1  
- AI draft assignment uses correct numbering  
- manual assignment uses correct numbering  
- frontend lint passed  
- frontend build passed  

---

### Regression Risks  
- incorrect parsing if relying only on `examTitle`  
- missing `examNumber` field in older submissions  
- edge cases if submissions exist without proper numbering  ```````
### Final Outcome
- Trainee-specific exam numbering slice completed
- `createAssignment` is now the final authority for assignment exam number/title
- next exam number is derived from submissions for the specific `traineeUsername`
- no submissions means `Exam #1`
- same trainee increments based on their own history
- different trainees start independently from `Exam #1`
- incoming assignment values are overridden:
  - `assignedExam.examNumber`
  - `assignedExam.examTitle`
  - `currentExamNumber`
- manual assignment page no longer hardcodes `Exam #4`
- manual assignment page now shows generic “based on trainee history” text before backend assignment result
- AI draft assignment continues using existing flow and gets final numbering from `createAssignment`

---

### Files Changed
- `backend/src/modules/assignments/assignment.service.js`
- `frontend/src/pages/manager/AssignmentPage.jsx`

---

### QA Completed
- backend app import passed
- frontend lint passed
- frontend build passed
- service smoke test passed:
  - new trainee first assignment → `Exam #1`
  - same trainee after one submission → `Exam #2`
  - different new trainee → `Exam #1`
  - AI-style assignment payload → `Exam #1`
  - after trainee reset → `Exam #1`

---

### Issues / Tradeoffs
- current submissions do not have a dedicated DB `examNumber` column
- existing records mainly use `Exam #N` title parsing fallback
- helper is ready to prefer structured `examNumber` if it appears in submission objects later
- SMTP was configured locally, so test email side effects attempted to send and failed due sandbox/network access
- email failures were caught and did not block workflow

---

### What Worked Well
- numbering logic was centralized in `createAssignment`
- manual and AI assignments now share the same numbering behavior
- reset naturally returns trainee to `Exam #1`
- frontend no longer makes misleading exam number assumptions

---

### Lesson
- assignment service should own final assignment identity
- frontend should not hardcode business sequence numbers
- trainee-specific history is the correct source for trainee-specific progress
- derived numbering works well with reset behavior

---

### Rule Reinforced
- backend is source of truth for exam number/title
- use `traineeUsername` for trainee-specific workflow logic
- prefer structured fields when available, fallback carefully when needed
- email side effects must remain non-blocking

## Prompt 065 — Self Email Update Verification + Fix Slice

### Goal
Ensure every logged-in user can update their own email and future email notifications use the updated email

---

### Feature
- verify existing self email update flow
- add simple email format validation
- keep notification recipient lookup unchanged
- ensure updated email is saved and reflected in session

---

### Prompt Summary
Confirm and tighten self email update behavior:

**Current findings:**
- `/account` is already available to:
  - trainee
  - manager
  - owner
- account settings already allows logged-in user to update own email
- frontend already updates `sessionStorage` with backend-returned safe user
- backend already stores updated email in SQLite
- backend already enforces “self or owner only”
- email notifications already look up recipients from database at send time

**Main gap:**
- backend checks non-empty email only
- obvious invalid email like `bad-email` may be accepted

**Required fix:**
- trim email before validation/save
- reject empty email
- reject obvious invalid email format
- keep validation simple
- do not overbuild RFC-level email validation

**Scope constraints:**
- do NOT change notification email logic
- do NOT change account settings structure
- do NOT add email verification
- do NOT add password reset
- do NOT over-engineer

**Backend authority:**
- frontend validation is convenience only
- backend must enforce validation

**Session behavior:**
- keep existing flow:
  - backend returns safe user
  - frontend updates `sessionStorage`

**Notification behavior:**
- no changes needed
- updated emails should be used automatically because notification lookup uses SQLite

---

### What Happened
- existing email update flow was inspected before coding
- most required behavior was already present
- scope was narrowed to email validation only
- notification logic was intentionally left unchanged

---

### What Worked Well
- verification-first avoided rebuilding existing functionality
- database lookup design already supported updated notification emails
- small validation fix improved quality without expanding scope

---

### Lesson
- not every backlog item requires a full feature build
- inspect existing behavior before adding code
- notification systems should read recipient data from source of truth, not session state

---

### Rule Reinforced
- verify before building
- backend must enforce validation even if frontend also checks
- avoid changing working systems when the gap is small
- keep account management simple for MVP

---

### Approval Prompt
Approved with adjustments:

1. Keep scope minimal
- do NOT change notification email logic
- do NOT change account settings structure
- do NOT add email verification
- do NOT add password reset

2. Email validation
- add simple format validation only
- trim email before validation/save
- reject empty email
- reject obvious invalid format like `bad-email`
- do not overbuild with complex RFC validation

3. Backend remains authority
- frontend validation is only convenience
- backend must enforce validation

4. Session update
- keep existing behavior:
  - backend returns safe user
  - frontend updates `sessionStorage`

5. Testing
- verify updated manager/owner email appears in `listUsersByRoles`
- verify updated trainee email appears in `findUserByUsername`
- confirm notifications still use DB lookup

Everything else is approved.

Proceed with Self Email Update Verification + Fix Slice.

After implementation, report:
- files changed
- behavior changed
- tests run
- any tradeoffs

### Final Outcome
- Self Email Update Verification + Fix Slice completed
- account email update was confirmed to already exist for trainee, manager, and owner
- backend email validation added
- frontend lightweight email validation added
- whitespace around email is trimmed before validation/save
- invalid email like `bad-email` is rejected with:
  - `Enter a valid email address.`
- backend still rejects empty email
- backend still returns safe user after email update
- frontend still updates `sessionStorage` with backend-returned safe user
- notification logic was not changed
- future notifications use updated email from SQLite because recipient lookup uses DB data

---

### Files Changed
- `backend/src/modules/users/user.service.js`
- `frontend/src/pages/AccountSettingsPage.jsx`

---

### QA Completed
- backend app import passed
- backend smoke test passed:
  - updated trainee email
  - updated manager email
  - updated owner email
  - verified trainee email via `findUserByUsername`
  - verified manager/owner emails via `listUsersByRoles`
  - verified invalid email rejected
  - restored original emails after test
- frontend lint passed
- frontend production build passed

---

### Issues / Tradeoffs
- email validation is intentionally simple
- no full RFC email validation
- no email verification added
- no password reset added
- no notification logic changes
- no account settings structure changes

---

### What Worked Well
- verification-first confirmed most behavior already existed
- small validation fix improved data quality without rebuilding account settings
- leaving notification logic unchanged avoided unnecessary risk
- DB-based recipient lookup means updated emails naturally flow into notifications

---

### Lesson
- inspect existing functionality before building
- small validation fixes can close backlog items cleanly
- notification recipients should come from database source of truth

---

### Rule Reinforced
- backend validation is required even when frontend validates
- do not change working systems unless needed
- keep MVP account management simple
- avoid overbuilding email verification before real need

## Prompt 066 — Clean Database Reset for Full QA Slice

### Goal
Create a clean local QA database state that keeps only the preset owner account so full QA can start from a fresh system

---

### Feature
- local-only QA reset script
- clears test/application records
- preserves/recreates preset owner account
- no frontend UI
- no public reset endpoint

---

### Prompt Summary
Add a safe developer/QA script for resetting the local SQLite database.

**Command:**
- from `backend/`:
  - `npm run reset:qa`

**Script file:**
- `backend/scripts/reset-qa-db.js`

**Tables found:**
- `users`
- `assignments`
- `submissions`
- `ai_drafts`
- `reset_logs`

**Tables cleared:**
- `assignments`
- `submissions`
- `ai_drafts`
- `reset_logs`
- all users except owner

**Owner preservation/recreation:**
- leave exactly one user:
  - username: `owner`
  - role: `owner`
  - firstName: `Mock`
  - lastName: `Owner`
  - email: `owner@example.local`
  - password: `owner123`
- owner password stored only as hash
- plaintext password column set to `NULL`

**Safety rules:**
- no HTTP endpoint
- no frontend UI
- script only targets local SQLite database
- abort unless DB path ends with:
  - `backend/data/bubble-tea-training.db`
- do not delete DB file
- clear known app tables safely
- run reset inside transaction
- rollback if any step fails

**Output rules:**
- print before/after counts
- print final owner username only
- do NOT print password hash

**Constraints:**
- no product-facing reset control
- no changes to normal trainee reset behavior
- no identity/auth feature changes
- no AI/email/assignment/submission/review logic changes

---

### What Happened
- clean QA reset was designed as local tooling, not product functionality
- database reset was scoped to known app tables
- owner account is recreated with known QA credentials
- script safety checks prevent accidental reset of non-local DB

---

### What Worked Well
- keeping this as an npm script avoids exposing dangerous app functionality
- preserving only owner gives clean QA starting point
- transaction-based reset protects against partial cleanup
- using existing password hashing keeps identity behavior consistent

---

### Lesson
- QA tooling should be separate from product features
- clean database state is essential before full end-to-end QA
- destructive local tooling still needs safety checks
- known owner credentials simplify repeatable QA

---

### Rule Reinforced
- never expose full database reset through frontend
- never run destructive scripts without DB path safety check
- reset scripts should preserve required bootstrap accounts
- destructive operations should be transactional
- do not print secrets or password hashes

---

### Approval Prompt
Approved with adjustments:

1. Safety check
- abort unless DB path ends with:
  - `backend/data/bubble-tea-training.db`
- do not allow reset against any other database path

2. Owner reset behavior
- leave exactly one user:
  - username: `owner`
  - role: `owner`
  - firstName: `Mock`
  - lastName: `Owner`
  - email: `owner@example.local`
  - password: `owner123`
- store only hashed password
- set plaintext `password` column to `NULL`

3. Tables cleared
- clear:
  - assignments
  - submissions
  - ai_drafts
  - reset_logs
- delete all users except owner, then upsert/reset owner to known QA credentials

4. Transaction required
- all clearing + owner reset must run inside one transaction
- if any step fails, rollback

5. Output
- print before/after counts
- print final owner username only
- do NOT print password hash

Everything else is approved.

Proceed with Clean Database Reset for Full QA Slice.

After implementation, report:
- files changed
- command added
- tables cleared
- tests run
- any risks/tradeoffs

### Final Outcome
- Clean Database Reset for Full QA Slice completed
- added local QA reset script
- added backend npm command:
  - `npm run reset:qa`
- reset leaves exactly one preset owner account
- owner credentials remain:
  - username: `owner`
  - password: `owner123`
- owner plaintext password is set to `NULL`
- owner password is stored only as `passwordHash`
- startup seeding now only guarantees owner account
- trainee/manager seed accounts are no longer recreated after reset
- new QA accounts must be created through registration and owner role management

---

### Files Changed
- `backend/scripts/reset-qa-db.js`
- `backend/package.json`
- `backend/src/db/init.js`

---

### Tables Cleared
- `assignments`
- `submissions`
- `ai_drafts`
- `reset_logs`
- `users` except/reset to preset `owner`

---

### Safety Behavior
- script aborts unless DB path ends with:
  - `backend/data/bubble-tea-training.db`
- reset runs inside one SQLite transaction
- owner is reset to known QA credentials
- password hash is not printed
- final owner username only is printed

---

### QA Completed
- `npm run reset:qa` passed
- before reset:
  - users: 5
- after reset:
  - users: 1
  - assignments: 0
  - submissions: 0
  - ai_drafts: 0
  - reset_logs: 0
- verified owner login works with:
  - `owner / owner123`
- verified only owner remains after `initializeDatabase()`
- verified owner plaintext password is `NULL`
- verified owner password hash exists
- backend app import check passed

---

### Issues / Tradeoffs
- existing local QA/test data was cleared as intended
- default trainee/manager seed accounts no longer return on startup
- QA users must now be created manually through registration
- role assignment must be done through owner role management

---

### What Worked Well
- reset is local tooling, not product functionality
- clean database state survives backend restart
- owner bootstrap remains reliable
- removing trainee/manager seeds makes QA closer to real use

---

### Lesson
- clean QA state is only useful if startup seeding does not repopulate test users
- local tooling can be destructive if guarded correctly
- full QA should begin from owner-only state

---

### Rule Reinforced
- QA reset should not be exposed in UI
- destructive scripts need strict DB path checks
- bootstrap should create only required system owner
- test users should be created through real product flows

## Prompt 067 — AI Draft Partial Approval + Controlled Regeneration

### Goal
Allow manager to approve selected AI draft questions and regenerate only the missing ones, avoiding full regeneration loops

---

### Feature
- checkbox-based partial approval of AI draft questions
- regenerate only missing questions
- avoid duplicate questions during regeneration
- preserve valid questions across iterations

---

### Prompt Summary
Extend AI draft workflow to support controlled regeneration:

**Core behavior:**
- each draft question has a checkbox
- checked = keep
- unchecked = replace

**Regeneration:**
- total questions = 10
- if N selected → generate (10 - N)
- example:
  - 10 questions
  - 7 selected
  - regenerate → generate 3 new

**Avoid duplicates:**
- build avoid list from selected questions
- use:
  - `drinkCondition` (primary)
  - `questionText` (fallback)
- normalize keys (trim + lowercase)
- avoid list recomputed each regeneration (no accumulation)
- backend enforces no duplicate `drinkCondition`

**Draft update:**
- final draft = [kept + new]
- always rebuild full array (no in-place mutation)
- new questions inserted and selected by default
- kept questions remain selected

**Status control:**
- regeneration allowed only when:
  - `approvalStatus === "draft"`
- return `409` for approved/assigned drafts

---

### Backend Design
- `ai-draft.service.js`:
  - add partial regeneration function
- `next-exam.service.js`:
  - add helper to generate replacement questions with avoid list
- `ai.routes.js`:
  - add route:
    - `POST /api/ai/drafts/:draftId/regenerate`

**Logic:**
- load draft
- match selected keys
- compute missing count
- generate replacements
- merge kept + new
- validate full 10-question set
- persist updated draft

**Answer safety unchanged:**
- answers still derived from source-of-truth recipe data
- AI does not generate answers
- validation enforced before save

---

### Frontend Design
- add checkbox per draft question
- default: all checked
- after regeneration:
  - kept remain checked
  - new questions checked by default
- add:
  - `Regenerate Missing Questions` button
- show:
  - `N selected → (10 - N) will be generated`

**UX rules:**
- disable regenerate when:
  - 10 selected
  - no draft
  - request in progress
  - draft already approved/assigned

---

### What Happened
- AI draft workflow upgraded from full regeneration to partial regeneration
- manager can now keep valid questions and regenerate only missing ones
- avoid list introduced to reduce duplicate generation
- regeneration logic centralized in backend

---

### What Worked Well
- minimal extension of existing draft system
- reuse of source-truth validation kept system safe
- frontend checkbox model provided simple control
- avoid list recomputation prevented stale logic

---

### Lesson
- AI generation must be paired with human control
- partial regeneration avoids inefficient full-loop retries
- backend must enforce correctness; AI cannot be trusted for uniqueness

---

### Rule Reinforced
- never rely on AI alone for correctness or uniqueness
- recompute state from current selection instead of accumulating history
- always rebuild full data structure instead of mutating partial state
- enforce strict status control (`draft` vs `approved` vs `assigned`)
- keep control UI simple and predictable

---

### Approval Prompt
Approved with adjustments:

1. Selected key stability
- use `drinkCondition` as primary key
- fallback to `questionText`
- normalize before comparison

2. Default selection behavior
- all questions selected on load
- new questions selected after regeneration

3. Avoid list construction
- recompute from current selected set
- do not accumulate across regenerations

4. Duplicate protection
- backend enforces no duplicate `drinkCondition`

5. Missing count safety
- always produce exactly 10 questions
- retry or fail cleanly if generation is short

6. Status guard
- allow only when `approvalStatus === "draft"`
- return `409` otherwise

7. UX clarity
- show selected count
- disable regenerate when unnecessary

8. Array handling
- rebuild full question array each time

Everything else approved.

---

### Plan Reference
See implementation plan for details: :contentReference[oaicite:0]{index=0}