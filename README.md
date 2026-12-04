# Recall — Flashcard Studio

[![Quality gates](https://github.com/alqayadhia123/CodeAlpha_FlashcardQuizApp/actions/workflows/ci.yml/badge.svg)](https://github.com/alqayadhia123/CodeAlpha_FlashcardQuizApp/actions/workflows/ci.yml)

An English/Arabic, offline-first flashcard Progressive Web App (PWA) built as a CodeAlpha application-development project. Create cards, organize them by category, practice active recall, and keep your learning data in the browser.

> **Project status:** v0.2 active-recall candidate. The Learn, Write, Match, and Mock Test interfaces are implemented on the work branch. A Vercel Preview is available for review; this is not a production release.

## Current features

- Create, edit, delete, search, and filter flashcards by category.
- Classic FSRS review flow with answer reveal, previous/next navigation, and four recall ratings.
- Learner-facing Learn rounds with missed-card revisit, exact-match Write practice with self-grading for non-exact answers, paired Match sessions, and randomized Mock Tests with answer feedback.
- FSRS-7 scheduling integration through `ts-fsrs` (desired retention configured to 0.9).
- Per-card review counters and accuracy display.
- JSON backup export/import with schema validation, FSRS date restoration, and imported review-ID remapping.
- English/Arabic UI with RTL layout.
- Dexie + IndexedDB local persistence.
- PWA app-shell/offline configuration.

## Roadmap

Decks and tags, subject-level analytics, CSV/PDF/Anki import, concept maps, and a validated adaptive mastery model remain planned. Keyboard and screen-reader QA and Android PWA smoke testing remain outstanding. See [docs/ROADMAP.md](docs/ROADMAP.md).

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

- **Requested Vercel deployment (review only):** https://recall-flashcard-studio-ir9hmx2qt-alqayadhia-5816s-projects.vercel.app (deployment snapshot from commit `2f3981d0b9fe80dbf9181896c3deb5388881e8b2`; not the latest work-branch commit).
- **Latest work-branch preview:** verify the current Vercel deployment for `work/flashcard-pwa-v0.1.0` before sharing it as the newest build.
- **Preview branch:** `work/flashcard-pwa-v0.1.0`. Verify the deployment's source commit and matching workflow before treating it as validated. This URL is not a production release.
- **StackBlitz:** use its GitHub import flow to open the public repository in a browser-based development environment. It is a convenience for inspection, not a substitute for the repository's CI gates.
- **Production hosting:** not configured or authorized. Preview deployment only.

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
