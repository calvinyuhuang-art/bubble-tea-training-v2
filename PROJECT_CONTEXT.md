# Bubble Tea Training v2 — Project Context

## 1. Goal
Build a real training management system (not a quiz app)

## 2. Core Principles
- role-based system (trainee / manager / owner)
- manager is final authority (AI assist only)
- multi-round training with history
- adaptive training based on mistakes
- AI optional (can be fully turned off)

## 3. Key Decisions
- multi-blank questions
- per-blank grading + sub-score
- any blank wrong = question incorrect
- no score shown to trainee immediately
- timer required
- login required
- recipe-based mistake tracking

## 4. Architecture
- frontend: React + Vite
- backend: Express
- separated folders

## 5. Development Approach
- slice-based development
- Codex executes
- human defines requirements

## 6. Current Phase
- Project scaffold complete
- Frontend + backend connected and verified
- Starting role-based architecture
- Frontend role-based login shell is complete
- Routing exists for trainee, manager, and owner
- Mock session is temporary and uses sessionStorage only for current slice
- Backend remains unchanged from scaffold + health verification
- Multi-blank trainee exam foundation implemented on frontend
- Sample grounded question data added
- Timer and array-based answer state working
- No grading, backend, or AI added yet for exam flow
- Trainee exam page implemented with multi-blank question support
- Question structure grounded from recipe-based seed file
- Answers captured as arrays aligned with blank indices
- Timer implemented (frontend only)
- No grading or evaluation logic yet
- Frontend grading foundation implemented for trainee exam
- Per-blank grading, sub-score, and weak area aggregation working
- Submission page added as preliminary auto-check only
- Final scoring still belongs to manager review in later slices
- Local frontend grading utility added for multi-blank exams
- Submission flow now goes exam -> preliminary auto-check page
- Weak areas are currently derived from incorrect blank categories only
- Manager review and override are still pending and remain final authority

## Update `PROJECT_CONTEXT.md`

Add:

```md
- Manager review and override system implemented (frontend only)
- Per-blank override supported with live recalculation
- Final correctness now determined by manager decisions
- Weak areas derived from final (post-override) incorrect blanks
- System now has dual-layer evaluation: auto-check + manager override
- Manager review page implemented with per-blank override controls
- Manager decisions now determine final correctness for reviewed submissions
- Final weak areas are derived from post-review incorrect blanks
- Mock review data uses the same shape as trainee submission results

Add:

```md
- Trainee profile/history page implemented with mock multi-round data
- System now tracks training over time (frontend only)
- Repeated weak areas and recipe mistake history are represented using mock aggregated data
- No persistence or analytics engine implemented yet
- Trainee history/profile view now represents multi-round training progression
- System supports concept-level (weak areas) and recipe-level mistake tracking
- Mock aggregated data simulates long-term training without backend persistence

## Update `PROJECT_CONTEXT.md`

Add:

```md
- Assignment flow implemented connecting manager and trainee views
- Assigned exam context is passed via navigation state (frontend only)
- System now supports a full operational loop without backend persistence
- Assignment flow now connects manager and trainee workflows
- Assigned exam context is passed into the exam via router state
- Exam identity is now dynamic in frontend grading flow
- Fallback behavior remains in place when no assignment context exists

- Backend Slice 1 implemented for trainee submission storage
- Submission API now exists with temporary in-memory persistence
- Trainee exam submission posts to backend with local fallback
- Manager review and history still use mock data for now

- Backend submission API now stores trainee exam results (in-memory)
- Frontend submission flow is connected to backend with fallback behavior
- System now supports real submission persistence (temporary, non-durable)
- Backend and frontend share aligned submission data shape

```md
- Manager review now supports loading real backend submissions
- Submission list flow added for manager selection before review
- Review page supports both backend-loaded and mock fallback data
- Manager override remains frontend-only and is not yet persisted

- Manager review flow now supports real backend-loaded submissions
- Submission selection happens through a manager submission list page
- Review page can operate on backend data or explicit mock fallback
- Override logic remains local/frontend-only and is not yet persisted

- Manager review results now persist to backend in-memory storage
- Submission workflow state is explicit: pending -> reviewed
- Original trainee submission and final reviewed result are stored separately
- Review persistence is real; override computation remains frontend-local
- Backend now persists final manager-reviewed results in-memory
- Submission lifecycle is now:
  - pending at trainee submission
  - reviewed after manager save
- Final reviewed result is stored separately from original trainee auto-check result
- Review save is real backend persistence; subsequent edits are not persisted in current slice

- Trainee profile/history is now backend-driven instead of mock-driven
- Backend derives summary views from effective submission data (reviewedSubmission when available, original otherwise)
- Round history includes both display status and raw review workflow state
- Recipe mistake history is aggregated from real submission outcomes and sorted by severity

- Backend now derives trainee history/profile summaries from real stored submissions
- Effective submission logic is used for history: reviewedSubmission when available, original submission otherwise
- Trainee profile frontend now prefers real backend history with explicit mock fallback only on backend failure
- History aggregation now includes repeated weak areas and recipe mistake severity from real submission outcomes

```md
- Assignment persistence slice is in progress
- Goal: replace mock assignment flow with backend-backed current assignment state
- Assignment workflow should use explicit assignmentStatus and clear backend source labeling
- Assignment completion + submission linkage implemented
- Trainee submissions now preserve assignmentId when launched from an active assignment
- Backend marks linked assignments completed with completedAt and completedSubmissionId
- Current assignment endpoint now returns only active assignments
- Completed assignments no longer appear on trainee home as current work

- Assignment completion + submission linkage implemented
- Submissions now preserve assignmentId when started from an assigned exam
- Assignments transition from active to completed after linked submission
- Current assignment endpoint returns only active assignments
- PROJECT_STARTER_PROMPT.md is a global designer-process prompt and is not required inside this project repo
- Codex project prompts should reference project-local context files only
- Assignment completion + submission linkage is complete and QA-tested
- Backend now uses local SQLite persistence instead of in-memory storage
- Assignments, submissions, reviews, and trainee history survive backend restart
- SQLite database file lives at backend/data/bubble-tea-training.db for client-machine MVP deployment

- Backend persistence has moved from in-memory storage to SQLite
- Local database path: backend/data/bubble-tea-training.db
- Assignments, submissions, reviewed submissions, and assignment completion state now survive backend restart
- Trainee history is now derived from persisted SQLite records
- Local database files should not be committed and can be deleted to reset local data
- Backend persistence is now powered by SQLite (better-sqlite3)
- Database file: backend/data/bubble-tea-training.db
- Assignments, submissions, reviews, and history now persist across backend restarts
- Local database can be deleted to reset application state
- Storage layer replaced without changing API behavior or frontend flow
- Real manager dashboard is now backend-powered instead of placeholder-only
- Manager dashboard summary endpoint added for Mock Trainee operational overview
- Dashboard now shows active assignment state, review counts, recent submissions, and backend load status
- Manager dashboard is now backend-driven and displays real system state
- Dashboard uses aggregated data from assignments and submissions
- Provides operational visibility for assignment, submission, and review workflow
- Dashboard includes pending/reviewed counts and recent submissions
- Backend summary endpoint simplifies frontend data handling
- Manager dashboard is now backend-driven through GET /api/manager/dashboard
- Dashboard aggregates persisted SQLite assignments and submissions
- Dashboard shows live operational state: active assignment, pending reviews, reviewed count, and recent submissions
- Dashboard avoids silent mock fallback and clearly shows backend availability

- Navigation flow improved with explicit "Back to..." actions across trainee and manager pages
- Users no longer rely on browser back button to continue workflow
- Key workflow pages now provide clear return paths to home or dashboard
- Backend-backed local login is implemented using SQLite users table and /api/auth/login
- SessionStorage now caches backend-authenticated local user identity instead of mock-only auth
- Seeded local MVP users now exist for trainee, manager, and owner roles
- Trainee-side assignment load and submission flow now use logged-in identity instead of hardcoded Mock Trainee where practical
- Multi-trainee support is now enabled for manager workflows using seeded trainee users
- Additional trainee users are seeded in SQLite and exposed through GET /api/users/trainees
- Manager assignment page now supports selecting a trainee and passes username + displayName into assignment flow
- Submissions now store traineeUsername alongside traineeName for safer internal identity flow
- Manager dashboard now shows overall multi-trainee counts instead of assuming a single trainee
- Actual identity / backend login slice is in progress
- Goal: replace frontend-only mock login with backend-backed SQLite users
- Seeded local roles will be trainee, manager, and owner
- sessionStorage remains only a browser session cache, not the source of truth
- Backend-backed local identity is now implemented using SQLite users table
- Login uses POST /api/auth/login and returns a safe user object
- Frontend stores session in sessionStorage as a cache
- Trainee workflows now use logged-in identity instead of hardcoded Mock Trainee
- Remaining Mock Trainee usage exists in manager-facing flows and dashboard by design
- Auth is intentionally minimal (no JWT, no signup, no permissions system yet)

- Multi-trainee support slice is in progress
- Goal: move manager workflows from single Mock Trainee to multiple seeded trainee users
- username should be treated as stable internal identity where practical
- displayName remains user-facing label
- traineeName/displayName may remain for compatibility during this transition

- Multi-trainee support is now implemented
- Multiple seeded trainee users are supported
- Assignments, submissions, and history are now tied to traineeUsername (stable) and traineeName (UI)
- Manager can assign exams to specific trainees via selector
- Manager dashboard now aggregates across all trainees
- Trainee profile supports selection via query parameter
- System now supports real multi-user training workflows
- Manager UX improved for multi-trainee workflows
- Trainee names are now clickable across dashboard and submissions
- Manager can filter submissions by trainee
- Trainee profile clearly reflects selected trainee via query parameter
- Navigation between manager pages is improved

- Manager multi-trainee UX improved
- Dashboard and submissions now link trainee names to selected trainee profiles
- Submissions can be filtered by trainee on the frontend
- Profile page clearly shows selected trainee and has better manager navigation
- Known future improvement: move trainee filtering from displayName to username if duplicate names become possible
- AI next-exam generator is now available as an optional backend-managed feature
- AI availability is controlled by AI_ENABLED and OPENAI_API_KEY environment variables
- Manager can generate an AI draft next exam from the trainee profile page
- AI draft generation uses trainee history, weak areas, and recipe mistake history as context
- AI output is validated on the backend before reaching the frontend
- Invalid or unavailable AI responses now return clear safe messages instead of broken UI data

- AI next exam generator is in progress
- AI is backend-controlled via AI_ENABLED flag and API key
- AI generates draft exams based on trainee history and weak areas
- AI output is structured and validated before being returned
- AI remains manager-controlled and does not auto-assign exams

- AI next exam generator implemented behind AI_ENABLED and OPENAI_API_KEY
- AI generates manager-reviewed draft exams only; it does not auto-assign or persist drafts
- Backend validates AI JSON/schema before returning output
- Live AI output quality still needs local API-key testing
- AI next exam generator now loads normalized seed examples from the runtime seed file
- Backend prompt grounding no longer depends only on Codex having read the seed during development
- AI draft quality validation now rejects repetitive drafts before they reach the frontend
- One simple retry is used when the first AI draft is valid JSON but too repetitive

- AI Quality Control v2 is in progress
- Backend should load seed examples at runtime, not rely only on Codex reading the seed file
- Seed content should be normalized into concise structured examples before being inserted into AI prompts
- AI generation should reject repetitive drafts and return a safe message instead of displaying bad output

- AI v3 pipeline implemented: planner → backend source selection → batched wording AI → validation
- question bank and recipe bank are now runtime-loaded sources of truth
- AI no longer generates answer keys; backend fills answers from validated data
- generation uses small batches (max 5) to control cost and consistency
- system rejects invalid drafts instead of showing unsafe output

- AI v3 is implemented and live-tested
- AI now plans and writes wording, but backend owns answer correctness
- Source truth comes from runtime-loaded question bank and recipe bank files
- Backend validates final drafts before showing them to manager
- Known future improvement: question bank records may need more unique wording/metadata to avoid duplicate questionText issues

- AI v4 Balanced Exam Composition is in progress
- Goal: avoid AI-generated drafts that overuse one size or one sugar level
- Backend source selection should enforce practical balance across size and sugarLevel
- Balance validation should prevent obvious imbalance without requiring perfect distribution

- AI v4 balanced composition implemented
- Generated drafts now balance Medium/Large and sugar levels when available
- planSummary displays sizeDistribution and sugarDistribution
- Backend source selection now prevents obvious composition bias
- AI answer safety from v3 remains intact


Add this to `PROJECT_CONTEXT.md`:

```md
- AI v5 Targeted Variety implemented
- Exam composition is now weighted toward trainee weak patterns rather than evenly distributed
- Partial sweetness (70/50/30) can be emphasized when relevant
- Backend source selection prioritizes targeting first and variety second
- Balance validation still prevents extreme composition issues without forcing equal distribution

- AI v5 targeted variety implemented
- Exam composition now prioritizes trainee weak patterns instead of equal distribution
- Partial sweetness (70/50/30) treated as a meaningful training cluster
- Backend source selection prioritizes targeting first, variety second
- Shorthand drinkCondition mapping fixed to ensure correct recipe matching
- AI answer safety from v3 remains intact

- Owner Control Panel MVP implemented
- Added /api/owner/summary endpoint aggregating users, assignments, submissions, AI status, and database info
- Owner dashboard is read-only and shows system overview with quick links to manager flows
- Database path is displayed as a safe relative path

- Owner Control Panel MVP is complete
- Owner dashboard is read-only and summarizes users, assignments, submissions, AI status, and SQLite database info
- Known issue: owner quick links may be blocked by current role guard if they point to manager routes

- Role Flow + Product Readiness Polish implemented
- Owner can access manager operational pages through updated route guard
- Owner dashboard quick links now work correctly
- Manager pages show a small context label when accessed by owner
- Role navigation across trainee, manager, and owner is now consistent and complete

- Role flow polish complete
- Route guards now support multi-role access
- Owner can access manager operational pages
- OwnerViewingNotice clarifies when owner is viewing manager tools
- Trainee profile empty states improved

- Owner navigation polish complete
- Manager pages now show role-aware back navigation
- Owner can return to Owner Dashboard from any manager page
- Manager workflow navigation remains unchanged
- Persistence messaging updated to reflect SQLite storage

- Owner navigation polish complete
- OwnerDashboardBackLink appears on manager pages for owner sessions
- Manager local workflow navigation preserved
- Assignment page copy now reflects SQLite persistence

- QA Stabilization Slice completed
- Assignment lifecycle now enforces one active assignment per trainee using `traineeUsername`
- Previous active assignments are marked `superseded` when a new assignment is created
- Completed assignments remain completed and do not reappear as current work
- Backend now rejects structurally invalid submissions, including empty question arrays
- Trainee exam submit and manager review save now have duplicate-action protection
- Duplicate review save returns `409` and does not overwrite `reviewedAt`
- Submission result page now supports reload by submission ID
- README includes minimal local restart QA guidance

- Identity + Role Management Slice completed
- Users now register with username, firstName, lastName, email, and password
- New registered users default to trainee
- Passwords are stored as salted hashes using `salt:hash`
- Existing plaintext local passwords were migrated and cleared
- Login now uses real user records and verifies selected role
- Owner user management exists at `/owner/users`
- Owner can promote trainees to managers and demote managers to trainees
- Account settings exist at `/account` for email update and password change
- Existing workflow identity remains `traineeUsername`
- Auth remains MVP-local without JWT/session middleware


Also add to `PROJECT_CONTEXT.md`:

```md
- Email Notification Slice completed
- Backend now supports SMTP email configuration through environment variables
- Email notifications trigger after assignment creation, submission creation, and review save
- Assignment emails go to trainee
- Submission emails go to managers and owners
- Review completed emails go to trainee
- Email is skipped safely when SMTP config is missing
- Email failures do not block core workflows
- Recipient emails are filtered and deduplicated
- Existing API response shapes remain unchanged

- AI Draft Approval → Assignment Slice completed
- AI drafts are now persisted in SQLite through `ai_drafts`
- AI generation returns draftId, validationStatus, and approvalStatus
- Drafts can be approved and then assigned
- Backend enforces draft -> approved -> assigned state transition
- Approval and assignment both revalidate draft questions against source truth
- AI draft assignment uses existing createAssignment workflow
- Assigned AI questions are stored under assignedExam.questions
- Trainee ExamPage uses assignedExam.questions when present, otherwise falls back to static examQuestions
- Assignment lifecycle rules and email side effects are preserved
- Live OpenAI generation still needs manual QA with real API/network

- Reports, PDF Export + Reset History Slice completed
- Trainee reports now include identity details and report generated time
- Trainee report supports browser print / PDF export through `window.print()`
- Managers and owners can reset trainee training data with confirmation and optional reason
- Reset hard-deletes trainee submissions and marks trainee assignments as `reset`
- Current assignment lookup still returns only active assignments
- Reset actions are recorded in `reset_logs`
- Owner reset history page exists at `/owner/reset-history`
- Reset + audit log runs transactionally
- Reset does not delete user accounts, recipe/question banks, AI source data, or AI draft data