# Onboarding Assessment

This repository contains a production-ready onboarding assessment with a Node.js/Express backend and a Vite + React + Tailwind CSS frontend. It is designed to follow a Figma design system and be accessible, responsive, and maintainable.

## Project Structure

```
onboarding-assessment/
 ├── backend/
 ├── frontend/
 ├── Implementation-report.md
 ├── QA-report.md
 └── docker-compose.yml
```

## Prerequisites

- Node.js 18+ (LTS) or 20+
- npm 9+
- Optional: Docker + Docker Compose

## Environment Setup

- Backend environment is configured via `backend/.env` (see `backend/.env.example`).
- Frontend environment is configured via `frontend/.env` (see `frontend/.env.example`).

## Running Locally (without Docker)

1. Backend
   - Open a terminal in `onboarding-assessment/backend`
   - Copy env file: `cp .env.example .env`
   - Install deps: `npm install`
   - Start dev server: `npm run dev`
   - Server runs at `http://localhost:4000`

2. Frontend
   - Open another terminal in `onboarding-assessment/frontend`
   - Copy env file: `cp .env.example .env`
   - Install deps: `npm install`
   - Start dev server: `npm run dev`
   - App runs at `http://localhost:5173`

Note: The frontend dev server proxies API requests to the backend (configured in `vite.config.js`).

## Running with Docker Compose

From the project root (`onboarding-assessment/`):

```
docker-compose up --build
```

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

Stop with `Ctrl+C`, then optionally run `docker-compose down`.

## Scripts

- Backend
  - `npm run dev` — Nodemon development server
  - `npm start` — Production server
- Frontend
  - `npm run dev` — Vite development server on port 5173
  - `npm run build` — Production build
  - `npm run preview` — Preview production build

## API Endpoints

- `GET /` — Health check `{ message: "Backend running" }`
- `GET /api/data` — Returns static/demo payload for frontend display
- `POST /api/submit` — Validates and persists form data to a JSON file (in-memory at runtime with file backup)

## Accessibility & Quality

- Semantic HTML, keyboard navigable components, ARIA attributes where appropriate
- Responsive across mobile/tablet/desktop
- Tailwind CSS configuration aligns with a tokenized design system for easy theming

## Notes on Figma Parity

Without access to the exact Figma file, the Tailwind theme and components are implemented with clear design tokens (colors, typography, spacing) to make swapping to exact Figma values straightforward. See `frontend/tailwind.config.js` and `frontend/src/styles/tokens.css` comments for guidance.

## License

This project is provided for assessment and onboarding purposes.