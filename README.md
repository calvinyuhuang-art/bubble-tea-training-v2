# Bubble Tea Training App

Bubble Tea Training App is a local MVP training management system for bubble tea teams. It supports trainee exams, manager review, assignment workflow, owner oversight, SQLite persistence, and optional AI-assisted next-exam draft generation. The system is intended as a demo-ready artifact and support-mode MVP, not as a production SaaS deployment.

## MVP Status

This repository is in MVP artifact / support mode. The core demo flow is complete and should be kept stable: register users, promote managers, assign exams, complete trainee submissions, review results, view trainee history, and optionally generate AI draft exams.

## Tech Stack

- Frontend: React, Vite, React Router, ESLint
- Backend: Node.js, Express, better-sqlite3
- Storage: local SQLite database
- Optional services: OpenAI API for draft generation, SMTP for email notifications
- Demo access: ngrok frontend tunnel with Vite dev proxy

## Project Structure

```text
bubble-tea-training-v2/
  frontend/   React + Vite client
  backend/    Express API server
  docs/       Demo and support documentation
```

## Local Setup

Install dependencies once in each app:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

The backend runs on `http://localhost:3001`.

Start the frontend:

```bash
cd frontend
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Environment Variables

Frontend:

```text
VITE_API_BASE_URL=
```

Leave `VITE_API_BASE_URL` empty or unset for local/ngrok dev so browser requests use relative `/api/...` paths and Vite proxies them to the backend. Set it only when intentionally calling a separate deployed backend origin.

Backend:

```text
PORT=3001
NODE_ENV=development
AI_ENABLED=false
OPENAI_API_KEY=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

AI and email are optional. Missing AI or SMTP configuration should not block the core demo workflow.

## Database

The local SQLite database is created automatically at:

```text
backend/data/bubble-tea-training.db
```

Database files are local runtime data and should not be committed. To create a clean QA/demo state, use:

```bash
cd backend
npm run reset:qa
```

The reset script preserves the preset owner account:

```text
owner / owner123
```

## Ngrok Demo Setup

Run the backend locally on port `3001` and the frontend locally on port `5173`. Then expose only the frontend through ngrok:

```bash
ngrok http 5173
```

Open the ngrok frontend URL in the remote browser. Frontend API calls to `/api/...` are handled by the Vite proxy and forwarded to `http://localhost:3001`.

For ngrok dev, keep `frontend/.env` as:

```text
VITE_API_BASE_URL=
```

or remove the variable entirely.

## Demo Walkthrough

1. Start backend and frontend.
2. Log in as `owner / owner123`.
3. Register trainee and manager users, then promote the manager from Owner Users.
4. As manager, assign an exam to a trainee.
5. As trainee, complete and submit the assigned exam.
6. As manager, review the submission and save final decisions.
7. Open the trainee profile to review history, weak areas, and report output.
8. Optionally enable AI and generate a manager-reviewed next-exam draft.

## Known Limitations

- MVP-local auth only; no JWT/session middleware.
- SQLite is local file storage, not a hosted multi-user database.
- AI generation requires valid backend environment configuration and network access.
- Email notifications require SMTP configuration and are skipped safely when unavailable.
- No assignment revoke/cancel workflow in this MVP.
- Ngrok demo mode is for demonstration, not production hosting.

## Support-Mode Rules

- Preserve the core demo flow.
- Prefer bug fixes, documentation, and configuration clarity.
- Avoid new features unless explicitly approved as a new slice.
- Do not rewrite architecture, replace storage, or change workflow lifecycle rules casually.
- Keep API paths and persisted data shape stable unless a migration is intentionally planned.

## Short Backlog

- Improve AI draft quality and weighting after more real QA examples.
- Add production-grade authentication if the project moves beyond local MVP.
- Add assignment revoke/cancel as a separate lifecycle slice if needed.
- Add richer trainee-facing progress summaries.
- Package a repeatable demo seed/reset process for non-developer operators.
