# Implementation Report

## Overview

This project implements a full-stack onboarding assessment consisting of:
- Backend: Node.js + Express with CORS, dotenv, structured routing, controllers, and basic file persistence
- Frontend: Vite + React + React Router DOM + Axios + Tailwind CSS with responsive, accessible components
- Docker Compose: Optional development orchestration

## Key Decisions

- Design Tokens: Implemented a tokenized Tailwind theme (`tailwind.config.js`) with placeholders for colors and typography. These can be updated to match the exact Figma values.
- Components: Created reusable UI components (`Button`, `Card`, `Header`, `Form`) matching typical Figma patterns. Hover/active/focus states and transitions are defined in Tailwind utility classes.
- Data Flow: Axios instance (`services/api.js`) centralizes base URL, headers, and error handling. React Query was avoided to keep dependencies minimal.
- Persistence: `POST /api/submit` validates input and writes aggregated submissions to `backend/data/submissions.json`. The controller ensures the file is created if it does not exist.
- Error Handling: Centralized error middleware ensures consistent JSON error responses with correlation IDs and console logging during development.

## Accessibility

- Semantic HTML elements used throughout: `header`, `main`, `section`, `nav`, `form`, `button`.
- ARIA attributes and labels for inputs, buttons, and landmarks.
- Keyboard navigability: Focus states and skip link provided.

## Responsiveness

- Mobile-first design with standard breakpoints (`sm`, `md`, `lg`, `xl`). Layouts are composed to match Figma’s typical stacking and spacing on smaller screens.

## Animations

- Subtle fade-in and translate transitions applied to hero and cards using Tailwind utility classes.

## Assumptions & Differences vs Figma

- Exact Figma values (colors/spacing/fonts) were not provided. The implementation includes clearly named tokens (e.g., `primary`, `secondary`, `muted`, `accent`) that should be replaced with exact hex values and font stacks from Figma.
- Placeholder assets provided in `frontend/src/assets`. Replace with exports from Figma.

## How to Update to Exact Figma

1. Update tokens in `frontend/tailwind.config.js` to match Figma color palette and typography.
2. Replace assets in `frontend/src/assets` with optimized exports from Figma.
3. Verify spacing and sizes in components under `frontend/src/components` and pages under `frontend/src/pages`.
4. Adjust transitions/animations if Figma specifies different easing or durations.