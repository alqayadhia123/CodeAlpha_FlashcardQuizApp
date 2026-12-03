# Product specification — Recall Learning Platform

## Product direction
Transform the flashcard utility into an offline-first, bilingual active-recall workspace. It must work without accounts, cloud services, or paid API keys.

## Learner loop
1. Create or import a study set.
2. Learn through retrieval, not passive reading.
3. Receive corrective feedback.
4. Schedule reviews with FSRS-7.
5. Track mastery and revisit weak concepts.

## Study modes
- Flashcards: reveal, self-grade, read aloud.
- Learn: short rounds; missed items return later in the round.
- Write: typed recall with transparent normalized matching; ambiguous answers require self-grading.
- Match: timed term/definition matching.
- Mock test: randomized multiple-choice assessment with answer review.

## Learning intelligence
- FSRS-7 schedules individual cards.
- Future mastery model: Bayesian Knowledge Tracing (BKT), only after sufficient attempt data.
- Future concept graph: explicit prerequisite edges; no AI-inferred relationships shown as facts without review.
- Future adaptive difficulty: use observed accuracy and response time with explainable rules.

## Privacy and cost
- IndexedDB is the source of truth on the device.
- No telemetry, account requirement, hosted AI, or paid key by default.
- Any future AI generation is opt-in, creates editable drafts, discloses provider/cost, and never silently saves content.
- Backups exclude secrets and remain portable.

## Accessibility and localization
- Arabic RTL and English LTR.
- Keyboard-operable controls, visible focus, semantic labels, reduced-motion support.
- Read-aloud is optional and fails gracefully when speech is unavailable.

## Non-goals for v0.2
No classroom accounts, cloud sync, paid AI dependency, or unsupported efficacy claims.

## Acceptance criteria
All study modes work with local data; scheduling survives reload; backup restore is validated and transactional; tests cover Arabic normalization, quiz options, queue behavior, and FSRS due-date persistence; typecheck, unit tests, build and Android PWA checks pass before release.
