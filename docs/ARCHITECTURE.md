# Architecture

## Current stack
React 19 + TypeScript + Vite, Dexie/IndexedDB, Vitest, Testing Library, vite-plugin-pwa.

## Layers
- src/domain/: pure learning rules, normalization, study-mode generation, FSRS types.
- src/db/: Dexie schema and repository boundary.
- src/components/: reusable UI components (planned extraction from App).
- src/features/: study modes, library, analytics (planned).
- public/: PWA manifest, icons, offline shell.
- docs/: product, architecture, QA, roadmap.

## Data flow
UI -> domain use-cases -> repository -> Dexie/IndexedDB. Domain logic must not import React or Dexie. AI/network functionality, if ever added, is optional and isolated behind an adapter.

## Data integrity
- Store timestamps as epoch milliseconds except FSRS scheduler objects, persisted using IndexedDB structured clone.
- Keep review events append-only.
- Delete a card and its review history in one transaction.
- Import is validated and transactional.
- Never rewrite historical scheduling state without an explicit migration.

## Quality gates
TypeScript strict; Vitest domain and repository tests; production build; PWA offline smoke test; manual Android Chrome install test.
