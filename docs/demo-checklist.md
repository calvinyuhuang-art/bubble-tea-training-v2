# Demo Checklist

## Local Services

- Backend dependencies installed in `backend/`.
- Frontend dependencies installed in `frontend/`.
- Backend running from `backend/` with `npm run dev`.
- Frontend running from `frontend/` with `npm run dev`.
- Backend health check works at `http://localhost:3001/health`.
- Frontend loads at `http://localhost:5173`.

## Database

- SQLite database exists at `backend/data/bubble-tea-training.db` or initializes on backend startup.
- For a clean demo, run `npm run reset:qa` from `backend/`.
- Owner login exists: `owner / owner123`.

## Login And Roles

- Owner login works locally.
- Registration works for new demo users.
- Owner can promote a trainee to manager.
- Manager can access manager dashboard.
- Trainee can access trainee home.

## Core Workflow

- Manager can assign an exam to a trainee.
- Trainee sees active assignment.
- Trainee can complete and submit exam.
- Manager can review submission.
- Trainee profile shows updated history after review.

## Ngrok

- `frontend/.env` has `VITE_API_BASE_URL=` or the variable is unset.
- Backend still runs locally on port `3001`.
- Frontend still runs locally on port `5173`.
- ngrok runs against frontend only: `ngrok http 5173`.
- Remote ngrok URL loads the frontend.
- Remote login and API calls work through `/api` Vite proxy.

## Optional Services

- If AI demo is needed, backend has `AI_ENABLED=true` and `OPENAI_API_KEY` configured.
- If email demo is needed, SMTP environment variables are configured.
- If optional services are not configured, unavailable/skipped messages are expected.
