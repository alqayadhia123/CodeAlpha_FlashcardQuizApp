# Open-source reference research

Research snapshot: 3 December 2026. These projects were inspected as architectural and product references. Recall does not copy their source files, branding, or visual assets; its implementation is original and adapted to the existing React/Vite/Dexie codebase.

## 1. OpenTutor
Repository: https://github.com/zijinz456/OpenTutor

Useful patterns:
- Local-first content ingestion and source-grounded tutoring.
- Composable learning workspace blocks.
- Separate specialist responsibilities for tutoring, planning, and layout.
- FSRS plus knowledge graph and cognitive-learning concepts.
- Clear experimental labels for features that are not production-ready.

Adoption in Recall:
- Keep the current PWA single-user and offline-first.
- Introduce feature modules rather than a large all-in-one screen.
- Consider PDF-to-study-set as a later browser-side feature.
- Do not add an AI backend or API-key requirement to the core app.

## 2. Open SourcED
Repository: https://github.com/BlueRaddish/open-sourced

Useful patterns:
- Multiple study modes: flashcards, adaptive Learn, typed Write, timed Match, Mock Test.
- Editable drafts before saving generated content.
- Browser-local data and portable backup/export.
- Explicit AI cost and privacy boundaries.
- Browser-local read-aloud.

Adoption in Recall:
- Added original pure domain primitives for Learn queues, typed-answer normalization, matching pairs, and multiple-choice questions.
- Keep AI-generated cards out of the library until the learner approves them.
- Plan CSV/TSV and PDF import after core tests pass.

## 3. OpenPath
Repository: https://github.com/Markgatcha/openpath

Useful patterns:
- Separate learner, teacher, and parent experiences.
- Short practice runs, streaks, badges, and clear feedback.
- Question formats beyond multiple choice.
- Teacher-side content authoring and analytics.

Adoption in Recall:
- Use short practice rounds and re-queue missed cards.
- Consider streaks and mastery indicators, but avoid leaderboards and classroom accounts in the individual-learning release.
- Defer role-based classroom features; they require a secure backend and a different privacy model.

## 4. Additional references
- StudyForge: https://github.com/Akhilvallala1/studyforge — material-to-course workflow and a tutor scoped to weak concepts.
- Quizzer: https://github.com/suncloudsmoon/quizzer — PDF-to-course and varied question formats.
- StudyAgent: https://github.com/whatincode/StudyAgent — topic analytics, adaptive difficulty and wrong-answer explanations.
- Adaptive Learning Agent: https://github.com/jas212-on/adaptive-learning-agent — BKT mastery estimates, prerequisite graphs and offline PWA patterns.

## Selection rationale
The best fit is a combination, not a clone:
1. Open SourcED's study-mode breadth.
2. OpenTutor's modular workspace and source-grounded future direction.
3. OpenPath's concise practice loops and optional motivation mechanics.
4. Recall's existing Dexie persistence, bilingual interface and PWA constraints.

## Licensing and attribution
Check each upstream repository's current LICENSE and third-party asset notices before reusing any code or assets. This project adopts product patterns and independently authored implementations, not copied files. If code is ever reused, preserve required notices and record provenance per file.
