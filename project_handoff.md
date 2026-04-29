# PROJECT HANDOFF — Bubble Tea Training App

## 🚀 What This Project Is

A training system for bubble tea shops that:
- trains staff with recipe-based exams
- tracks mistakes and weak areas
- uses AI to generate targeted practice exams

---

## 🧠 Core System Design

### Roles
- Trainee → takes exams
- Manager → assigns + reviews
- Owner → oversees system

---

## 🔁 Core Flow

1. Manager assigns exam
2. Trainee takes exam
3. Trainee submits
4. Manager reviews
5. System updates trainee history
6. AI generates next exam based on weaknesses

---

## 🤖 AI SYSTEM (IMPORTANT)

### Evolution

- v1–v2: naive AI → wrong answers
- v3: backend answer control (critical fix)
- v4: balanced composition
- v5: targeted variety (current)

### Current Architecture

AI does NOT generate answers.

Pipeline:

1. Planning AI → decides exam composition
2. Backend → selects recipes/questions
3. AI → generates wording only
4. Backend → fills answers from source
5. Validation → rejects invalid drafts

### Key Rule

> AI is NOT trusted for correctness  
> Backend = source of truth

---

## 💾 Data System

- SQLite local database
- stored in:
  `backend/data/bubble-tea-training.db`

### Tables
- users
- assignments
- submissions

---

## 🧩 Key Features Implemented

- assignment lifecycle
- submission + review system
- trainee history aggregation
- AI-generated exam drafts
- multi-user system
- role-based navigation
- owner dashboard

---

## ⚙️ Development Method

### Slicing Strategy (IMPORTANT)

We DO NOT:
- build tiny backend-only slices
- build invisible changes

We DO:
- build feature-level slices
- each slice must be:
  - testable
  - visible in UI
  - end-to-end

### Example Good Slice
- "assignment → submission → completion flow"

### Example Bad Slice
- "add field to backend only"

---

## 🧠 Development Philosophy

- MVP first
- working > perfect
- refine after full system exists

- AI:
  - use for repetitive logic
  - do NOT pretend it's intelligent
  - guard with backend rules

---

## ⚠️ Known Issues

- AI generation still needs refinement (v6)
- no email system
- no user registration
- AI draft not assignable yet

---

## 🎯 Current Status

✔ Fully functional system  
✔ Demo-ready  
✔ Ready for QA phase  

---

## 🧪 NEXT STEP

Run FULL QA:

- break every flow
- test edge cases
- validate AI outputs
- identify bugs

Then return to backlog and implement next features.

---

## 🔥 Key Insight

This is NOT just an app.

It is:

> A structured training system with adaptive AI

---

## 🧭 How to Continue in New Window

1. Load:
   - PROJECT_HANDOFF.md
   - BACKLOG.md

2. Start with:
   - QA phase

3. Then pick ONE backlog item:
   - implement as a full slice

---

## 🧠 Final Rule

Do not rush features.

System quality > feature count.