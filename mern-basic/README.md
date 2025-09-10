# Minimal MERN App - Notes (Basic)

## What this is
A tiny, ready-to-run MERN stack app:
- Backend: Node + Express + Mongoose (serves API + static frontend build)
- Frontend: React (Vite) — fetches `/api/notes` to list/create notes

## Quick local dev (two terminals)
Prereqs: Node >=16, npm, MongoDB (local or Atlas).

1. Backend
   ```
   cd backend
   npm install
   cp .env.example .env
   # edit .env to set MONGODB_URI if using Atlas; for local MongoDB the default works
   npm run dev     # requires nodemon (already in devDependencies)
   ```
2. Frontend
   ```
   cd frontend
   npm install
   npm run dev
   ```
Frontend dev runs on port 5173 and proxies `/api` to backend (localhost:5000) — open http://localhost:5173

## Build and run single-server (production-like)
```
# from repo root
cd frontend
npm install
npm run build
cd ../backend
npm install
# ensure .env MONGODB_URI is set (or use local mongodb)
npm start
```
Server will serve static frontend from `../frontend/dist` and run API on PORT (default 5000).

## Deploy notes
- Recommended single-host providers: Render, Railway (set build steps to build frontend first).
- Use MongoDB Atlas for remote DB: create cluster, create DB user, whitelist, copy connection string to `MONGODB_URI` in backend `.env`.
- Render example build command:
  ```
  cd frontend && npm ci && npm run build && cd ../backend && npm ci
  ```
  Start command:
  ```
  node server.js
  ```

## File tree
See the repo root for the full file tree. The simplest dev flow: run backend + frontend separately while developing; build frontend and run backend alone for deployment.

## License
MIT — use, modify, scale.
