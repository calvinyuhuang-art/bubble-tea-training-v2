# Changelog

## MVP Demo-Ready Version

This version packages the Bubble Tea Training App as a stable MVP artifact suitable for local demos and support-mode maintenance.

### Features Included

- Role-based local workflow for trainee, manager, and owner.
- Local registration and owner role management.
- Assignment creation and active-assignment tracking.
- Trainee exam taking and submission.
- Manager review with final decision authority.
- Trainee profile, history, weak areas, report view, and reset support.
- SQLite persistence for users, assignments, submissions, reviews, AI drafts, and reset logs.
- Optional AI next-exam draft generation with backend source-truth validation.
- AI draft approval, partial regeneration, manual question creation, and assignment.
- Optional SMTP email notification hooks.
- Owner dashboard, user management, and reset history.
- Vite dev proxy support for single frontend ngrok demo access.

### Support Notes

- This is not a production SaaS deployment.
- Core workflows should remain stable.
- New product work should be handled as separate approved slices.
