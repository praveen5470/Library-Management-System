# QA Report

## Manual Test Plan
1. Backend starts:
   - Steps: `cd backend && npm install && npm start`
   - Expected: Console shows `Backend running on http://localhost:4000` and visiting `http://localhost:4000` returns `Backend running`.

2. Frontend starts:
   - Steps: `cd frontend && npm install && npm run dev` then open `http://localhost:5173`
   - Expected: Page shows heading "Frontend running" and `Backend response: Backend running`.

3. Backend down scenario:
   - Steps: Stop backend, refresh frontend page
   - Expected: Shows `Failed to load` and an error message in red.

## Notes
- CORS verified: Frontend can call backend without browser CORS errors.
- Port configuration matches requirements: backend 4000, frontend 5173.