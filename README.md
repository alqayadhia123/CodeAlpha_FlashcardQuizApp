# CodeAlpha Flashcard Quiz App

A bilingual, offline-first Progressive Web App for creating, organizing, studying, and reviewing flashcards.

## Development status

The repository is being initialized through a PATCH-FIRST workflow. Application source, tests, and CI configuration will be added on a dedicated working branch. The default branch is not being used for feature development.

## Planned stack

- React 19 + TypeScript
- Vite 6
- Dexie / IndexedDB
- Vitest + Testing Library
- vite-plugin-pwa / Workbox

## Local setup

Requires Node.js 20.19+ and npm 10+.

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

No deployment has been performed. The project will not be considered release-ready until CI and Android browser smoke tests pass.
