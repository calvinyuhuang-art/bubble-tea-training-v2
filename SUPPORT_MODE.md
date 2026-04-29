# Support Mode

## Purpose

This project is frozen as a demo-ready MVP artifact. The goal is to preserve a stable training workflow that can be shown, tested, and lightly supported without drifting into new product development.

## Allowed Changes

- Documentation updates.
- Small bug fixes that preserve existing behavior.
- Demo setup improvements.
- Environment/configuration clarity.
- Test or lint fixes directly related to current MVP behavior.
- Safe copy changes that reduce confusion without changing workflow.

## Disallowed Changes

- New product features without a fresh approved slice.
- Backend schema rewrites or storage replacement.
- Assignment lifecycle changes such as revoke/cancel unless scoped separately.
- AI model or generation behavior changes during support-mode cleanup.
- Frontend redesigns or navigation rewrites.
- New dependencies unless there is a clear maintenance need.

## Handling Feature Requests

Capture feature requests in the backlog instead of implementing immediately. For each request, write the problem, expected behavior, risks, and boundaries. Only move from backlog to implementation when the request is approved as a focused slice with validation steps.

## Demo Safety Checklist

- Backend starts with `npm run dev`.
- Frontend starts with `npm run dev`.
- SQLite database exists or is initialized on startup.
- Owner login works.
- Demo users are created through the product flow.
- `VITE_API_BASE_URL` is empty/unset for single-ngrok frontend demo.
- ngrok points to frontend port `5173`.
- Core flow is checked before showing: assign, submit, review, profile.
- Optional AI/email settings are either configured or explained as unavailable.
