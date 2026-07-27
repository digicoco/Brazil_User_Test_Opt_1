# Brazil Appointment Scheduling Prototype (AES)

A clickable, mobile-first prototype of the Brazil appointment scheduling flow
(onboarding "integração" + medical exam "exame médico") for HVH user testing.
100% Brazilian Portuguese (pt-BR), 375px mobile viewport, no backend (hardcoded
mock data).

## Tech stack

- React 18 + TypeScript
- Vite 5 (dev server + build)
- Plain CSS with Stencil-aligned design tokens (`src/App.css`)

## Getting started

```bash
npm install
npm run dev      # starts dev server at http://localhost:3000
```

## Build

```bash
npm run build    # outputs static files to dist/
npm run preview  # preview the production build locally
```

The build uses `base: './'` (relative asset paths) so the `dist/` folder can be
hosted on a static host such as Protozoa (protozoa.amazon.dev).

## Project structure

```
src/
├── App.tsx                 # Flow orchestration + fixed bottom action bar
├── App.css                 # All styles + design tokens
├── main.tsx                # Entry point
├── components/             # Reusable UI (RadioCard, AppointmentCard, modal, banners…)
├── screens/                # One file per screen in the flow
├── hooks/
│   └── useSchedulingFlow.ts # State machine (useReducer) for navigation + validation
├── data/
│   └── mockAppointments.ts  # Mock appointment slots (acts as the data contract)
├── constants/
│   └── content.ts           # All pt-BR copy strings
├── types/
│   └── scheduling.ts        # TypeScript types
└── assets/
    └── worker.png           # Info-card illustration
```

## Notes for engineering

- `src/data/mockAppointments.ts` and `src/types/scheduling.ts` describe the data
  shape the flow expects — treat these as the API contract.
- Navigation is a simple state machine in `useSchedulingFlow.ts` (no router);
  screens are conditionally rendered from `currentStep`.
- This is a prototype optimized for user testing, not production code.
