# CodeAlpha Flashcard Quiz App

Bilingual English/Arabic offline-first Progressive Web App for creating, organizing, studying, and reviewing flashcards.

## Features
- Create, edit, delete, search, and categorize flashcards.
- Study mode with answer reveal and previous/next navigation.
- Four recall ratings: Again, Hard, Good, Easy.
- Review history and per-card accuracy counters.
- JSON backup export/import with validation.
- Responsive layout and Arabic RTL interface.
- IndexedDB persistence through Dexie.
- Installable PWA with app-shell offline caching.

## Stack
React 19 · TypeScript 5 · Vite 6 · Dexie 4 · Vitest · Testing Library · Workbox.

## Requirements and run
Node.js 20.19+ and npm 10+.

```bash
npm install
npm run dev
```

## Quality gates
```bash
npm run typecheck
npm test
npm run build
```

## Data/privacy
Data remains in IndexedDB on the current browser/device. There is no account or cloud synchronization. Export backups before clearing browser data. This is a learning tool, not an accredited assessment system.

## Verification status
CI is configured to run typecheck, tests, and production build. Do not claim release readiness until the workflow passes and Android Chrome manual checks are recorded.
