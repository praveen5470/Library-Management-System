# Onboarding Assessment

A minimal full-stack project with an Express backend and a Vite + React frontend.

## Structure

- `backend/`: Express server with CORS, listens on port 4000
- `frontend/`: Vite + React app, runs on port 5173

## Prerequisites
- Node.js 18+
- npm 9+

## Getting Started

### 1) Start the Backend (port 4000)

```bash
cd backend
npm install
npm start
```

Visit `http://localhost:4000` to verify it returns `Backend running`.

### 2) Start the Frontend (port 5173)

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. It will fetch from the backend root endpoint and display the response.

## Notes
- CORS is enabled on the backend for origin `http://localhost:5173`.
- If you change ports, update the origin in `backend/server.js` and the fetch URL in `frontend/src/App.jsx`.