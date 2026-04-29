# Lessons Learned

## MVP First

The project worked best when each slice delivered a visible end-to-end workflow. Small backend-only changes were less useful than slices that a trainee, manager, or owner could actually exercise in the browser.

## Using Codex Safely

Codex was most effective when prompts defined scope, files to inspect, what not to change, and required a plan before edits. Approval checkpoints helped prevent overbuilding and kept workflow rules intact.

## Manager Authority

AI and auto-check logic should assist, not decide. The backend owns answer correctness, and the manager owns final review decisions.

## API Centralization

Hardcoded service URLs became fragile once local, ngrok, and demo modes were needed. Centralizing `API_BASE_URL` made the frontend easier to move between same-origin proxy mode and explicit backend-origin mode.

## Ngrok And Proxy Approach

A single frontend ngrok tunnel is simpler for demos than exposing both frontend and backend. Vite serves the frontend and proxies `/api` requests to the local backend, so the remote browser stays on one origin.

## Avoiding Overbuilding

Support mode needs discipline. Feature requests should go to backlog first, especially changes to assignment lifecycle, AI behavior, auth, or database shape. Stabilizing the MVP is more valuable than quietly expanding it.
