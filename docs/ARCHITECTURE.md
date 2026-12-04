# Architecture and Data Integrity

## 1. Scope and implementation status

Recall is an offline-first flashcard PWA built with React, TypeScript, Vite, Dexie/IndexedDB, and `ts-fsrs`.

This document distinguishes implemented behavior from planned learning-science work. FSRS scheduling is integrated in the repository layer; a validated learner-mastery estimator is **not implemented yet**.

## 2. Runtime architecture

```text
React UI (src/App.tsx)
        |
        v
Card repository API (src/db/cardRepository.ts)
        |
        +----> Dexie database (src/db/database.ts)
        |        +---- cards
        |        +---- reviews
        |
        +----> ts-fsrs scheduler
```

- `src/domain/`: domain types, card validation, and pure calculations. Domain code should remain independent of React and Dexie.
- `src/db/`: persistence boundary, transactions, scheduling orchestration, and backup import/export.
- `src/App.tsx`: UI state, navigation, language direction, and user interactions. It should call repository functions rather than query IndexedDB directly.
- `src/StudyModes.tsx` and `src/features/study/`: learner-facing Learn, Write, Match, and Mock Test sessions, answer normalization, and session logic.
- `tests/`: automated repository, domain, and UI tests using Vitest and the configured IndexedDB test environment.
- `docs/`: architecture, testing, deployment, and demonstration guidance.

The bilingual Library and Study experience includes implemented Learn, Write, Match, and Mock Test modes. Automated tests cover key session behavior and typed-answer feedback. Deck/tag management, learning analytics, CSV/TSV/PDF/Anki imports, and concept graphs remain roadmap work. Keyboard and screen-reader QA and Android device smoke testing remain manual release checks.

## 3. FSRS scheduling is not the same as mastery

### Implemented: review scheduling

The repository creates a `ts-fsrs` scheduler configured for FSRS-7 with `desiredRetention: 0.9` and `enableFuzz: false`. A review rating is mapped to the library's four supported grades (Again, Hard, Good, Easy), and the resulting scheduler card and due timestamp are stored with the flashcard.

FSRS scheduling estimates when a card should be reviewed to support a chosen retention target. Its concepts include:

- **Stability (S):** a measure of how slowly recall probability decays.
- **Difficulty (D):** an estimate of how difficult the item is for the learner.
- **Retrievability (R):** estimated probability of recall at the current elapsed time.
- **Desired retention:** the target recall probability used to calculate review timing.

The exact scheduling calculations and version-specific parameterization are delegated to the pinned `ts-fsrs` dependency; this project does not reimplement or claim to independently validate the FSRS-7 equations.

### Not implemented: concept mastery

A future mastery score must not be treated as interchangeable with an FSRS due date. A card can be due for review while its broader concept is well understood, and a concept can remain weak even when one card is temporarily easy to recall.

The roadmap proposes evaluating Bayesian Knowledge Tracing (BKT) at concept level. In a conventional BKT model, the latent knowledge probability is updated using learner responses and parameters for initial knowledge, learning, guessing, and slipping. For example, after an observation:

```text
P(L | correct) =
  P(L) * (1 - P(S)) /
  [P(L) * (1 - P(S)) + (1 - P(L)) * P(G)]

P(L | incorrect) =
  P(L) * P(S) /
  [P(L) * P(S) + (1 - P(L)) * (1 - P(G))]

P(L_next) = P(L | observation)
          + (1 - P(L | observation)) * P(T)
```

Here `P(L)` is the prior probability of knowing the concept; `P(T)`, `P(G)`, and `P(S)` represent learning, guessing, and slipping probabilities. These are explanatory equations, **not current application code or calibrated project parameters**. Any implementation must define how cards map to concepts, estimate or validate parameters, handle sparse histories, and expose uncertainty before presenting mastery claims.

## 4. Data model and provenance

The current Dexie database is named `codealpha-recall` and uses schema version 1:

- `cards`: flashcard content, category, creation/update timestamps, counters, optional FSRS state, and optional due/last-review timestamps.
- `reviews`: review events with card ID, rating, and review timestamp.

Timestamps owned by the application are epoch milliseconds. The FSRS scheduler object is persisted in IndexedDB using structured cloning.

Review events are append-only during normal review operations. Editing a card does not reset its review counters. Deleting a card and its associated review events is intentionally one atomic Dexie transaction; deletion is the explicit exception to retaining the event history.

Statistics must be derived from actual recorded user review events or explicitly identified test fixtures. Synthetic fixtures are useful for deterministic tests, but must never be reported as real learner outcomes.

## 5. Transaction and import/export integrity

- Card creation and updates pass through `validateCard` before persistence.
- A review writes the review event and updates the card's scheduling/counter state inside one read-write transaction.
- Card deletion and review-history deletion share one transaction.
- JSON import runs inside a transaction and remaps imported card IDs so imported review events can point to the newly created local cards.
- Export is a JSON snapshot; it is not a synchronization protocol and does not merge concurrent devices.

### Implemented restore hardening and remaining boundaries

JSON serialization converts JavaScript `Date` values nested inside the FSRS scheduler object into ISO strings. The current importer validates backup schema version 1, card fields and counters, review-event references, and required FSRS-7 state fields. It reconstructs the FSRS `dueAt` and `lastReviewAt` values as JavaScript `Date` objects before persistence, remaps imported card IDs, and performs card/review insertion in one transaction.

A repository test exercises a reviewed-card backup round-trip, verifies restored date objects, and submits another review after restore. The GitHub Actions quality-gate workflow has passed for the reviewed active-recall candidate commit; verify the workflow attached to the exact branch head before treating any later changes as validated.

The importer intentionally rejects unsupported schema versions and incomplete FSRS state rather than fabricating missing scheduling values. It does not perform cross-version FSRS state migration, cloud synchronization, or deduplicating merge imports. Any future schema change must use an explicit Dexie version migration. Never silently reset the database or rewrite historical scheduling state to accommodate a new schema.

## 6. Offline-first and privacy model

- Card content and review history are stored in the current browser's IndexedDB.
- There is no account system, cloud sync, or server-side learner profile in the current architecture.
- Browser storage can be cleared by the user or browser; users should export backups before clearing site data or changing devices.
- PWA app-shell caching supports offline loading after the required assets have been cached; this does not imply cross-device sync or guaranteed offline availability before the first successful online load.
- Optional future AI/network integrations must be isolated behind explicit adapters and remain off by default. Do not upload learner data without a clear opt-in and privacy review.

## 7. Quality gates

A change is not ready for release until all three automated gates pass on the exact candidate commit:

1. `npm run typecheck`
2. `npm test`
3. `npm run build`

The GitHub Actions workflow installs dependencies and runs these commands in sequence. A green badge is evidence only for the commit/workflow represented by that badge. It does not replace manual checks.

Manual release checks must additionally cover backup restore (including reviewed FSRS cards), IndexedDB persistence, offline app-shell behavior, keyboard/accessibility behavior, responsive layouts, and installation/use in Android Chrome. Android checks must be recorded as manual evidence; they are not inferred from a successful desktop CI run.
