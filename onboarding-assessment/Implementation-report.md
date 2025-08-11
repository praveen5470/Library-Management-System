# Implementation Report

## Features Implemented
- Backend: Express server on port 4000 with a root `GET /` endpoint returning `Backend running`.
- CORS: Enabled via `cors` middleware allowing origin `http://localhost:5173`.
- Frontend: Vite + React app on port 5173 displaying a heading and the backend response.
- Data Fetching: Frontend fetches `http://localhost:4000/` on load and renders the response text.

## Tech Choices
- Express for a minimal HTTP server.
- CORS middleware for simplicity and correctness.
- Vite for fast React development with minimal configuration.

## Scripts
- Backend: `npm start` and `npm run dev` (with nodemon)
- Frontend: `npm run dev`, `npm run build`, `npm run preview`