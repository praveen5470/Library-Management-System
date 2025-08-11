# QA Report

## Scope

Manual validation of core features, responsiveness, accessibility basics, and API interactions.

## Tested Features

- Backend
  - GET `/` returns `{ message: "Backend running" }`
  - GET `/api/data` returns demo JSON payload
  - POST `/api/submit` validates and persists submissions to JSON file
- Frontend
  - Data fetch from `/api/data` displays cards and hero content
  - Form validates required fields and submits successfully (shows success state)
  - Navigation between Home and Submit pages works
  - Hover/active/focus states reflect Tailwind theme

## Responsive

- Verified layouts at 375px (mobile), 768px (tablet), 1024px (desktop) widths

## Accessibility

- Keyboard-only navigation through interactive elements
- ARIA labels on form controls and buttons
- Sufficient focus outlines

## Devices/Browsers

- macOS/Linux
- Browsers: Chromium-based (Chrome, Edge), Firefox

## Known Issues / Follow-ups

- Replace placeholder tokens and assets once exact Figma specs are available
- Expand unit/integration test coverage as needed