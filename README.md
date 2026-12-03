# Recall — Flashcard Studio

[![Quality gates](https://github.com/alqayadhia123/CodeAlpha_FlashcardQuizApp/actions/workflows/ci.yml/badge.svg)](https://github.com/alqayadhia123/CodeAlpha_FlashcardQuizApp/actions/workflows/ci.yml)

An English/Arabic, offline-first flashcard Progressive Web App (PWA) built as a CodeAlpha application-development project. Create cards, organize them by category, practice active recall, and keep your learning data in the browser.

> **Project status:** foundation / v0.1.0. The live demo is not published yet. Advanced study modes and analytics are tracked in the roadmap and are not presented as completed UI features.

## Current features

- Create, edit, delete, search, and filter flashcards by category.
- Study flow with answer reveal and previous/next navigation.
- Four recall ratings: Again, Hard, Good, and Easy.
- FSRS-7 scheduling integration through `ts-fsrs` (desired retention configured to 0.9).
- Per-card review counters and accuracy display.
- JSON backup export/import (restore of reviewed FSRS cards requires the documented serialization hardening before production use).
- English/Arabic UI with RTL layout.
- Dexie + IndexedDB local persistence.
- PWA app-shell/offline configuration.

## Roadmap

Learn / Write / Match / Mock Test screens, decks and tags, subject-level analytics, CSV/PDF/Anki import, concept maps, and a validated adaptive mastery model are planned. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech stack

React 19 · TypeScript · Vite 6 · Dexie 4 · IndexedDB · ts-fsrs · Vitest · Testing Library · vite-plugin-pwa.

## Requirements and local setup

- Node.js 24 or later
- npm 10 or later

```bash
git clone https://github.com/alqayadhia123/CodeAlpha_FlashcardQuizApp.git
cd CodeAlpha_FlashcardQuizApp
npm install
npm run dev
```

## Quality gates

Run before submitting a change:

```bash
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same three gates for pushes to `main` and `work/**`, and for pull requests targeting `main`. See [TESTING.md](TESTING.md) for automated coverage and the manual checklist.

## Live preview and browser development

- **Live demo:** not published yet; no live URL is claimed.
- **StackBlitz:** use its GitHub import flow to open the public repository in a browser-based development environment. It is a convenience for inspection, not a substitute for the repository's CI gates.
- **Free static hosting:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) documents Cloudflare Pages and Vercel setup. No deployment has been performed.

## Architecture, testing, and demo

- [Architecture and data integrity](docs/ARCHITECTURE.md)
- [Testing strategy](TESTING.md)
- [Free deployment guide](docs/DEPLOYMENT.md)
- [90-second demo script](docs/DEMO_SCRIPT.md)
- [Roadmap](docs/ROADMAP.md)

## Data and privacy

Learning data is stored locally in IndexedDB on the current browser/device. The current project has no account system or cloud synchronization. Export a backup before clearing browser data or switching devices. See the architecture document for restore limitations and data-integrity requirements.

## Verification status

Do not treat this README or a badge image as proof of release readiness by itself. Verify the workflow for the exact candidate commit and complete the manual Android Chrome/PWA checklist before tagging or deployment.
