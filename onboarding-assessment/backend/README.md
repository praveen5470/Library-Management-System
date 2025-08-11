# Backend (Express)

## Setup

1. Copy env file
```
cp .env.example .env
```

2. Install dependencies
```
npm install
```

3. Run dev server
```
npm run dev
```

Server will run at `http://localhost:4000` by default.

## Endpoints

- `GET /` — Health check `{ message: "Backend running" }`
- `GET /api/data` — Returns demo data for frontend
- `POST /api/submit` — Accepts and validates form data, persists to JSON