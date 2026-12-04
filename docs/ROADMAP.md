# Roadmap

## v0.1 — Foundation
- [x] React + TypeScript + Vite
- [x] Dexie persistence and backup
- [x] Bilingual library and study shell
- [x] FSRS-7 integration
- [x] CI quality gates pass on the reviewed active-recall candidate
- [ ] Android smoke test

## v0.2 — Active recall
- [x] Pure domain primitives for learn/write/match/mock-test
- [x] Complete learner-facing Learn / Write / Match / Mock Test screens
- [x] Immediate answer feedback and self-grading for non-exact typed answers
- [ ] Keyboard and screen-reader QA

## v0.3 — Learning analytics
- [ ] Mastery by deck/category
- [ ] Study streaks and daily goal
- [ ] Accuracy-over-time chart and activity heatmap
- [ ] Exportable learning report

## v0.4 — Content authoring
- [ ] Decks and tags
- [ ] CSV/TSV import and export
- [ ] PDF text extraction in browser
- [ ] Editable card-generation drafts (AI optional, off by default)

## v0.5 — Personal learning intelligence
- [ ] BKT mastery estimates after collecting sufficient attempts
- [ ] Prerequisite graph with user-confirmed edges
- [ ] Explainable difficulty adaptation
- [ ] Optional browser-local speech

## Release gates
No version tag or deployment until CI passes on the exact candidate commit, migration and backup restore are tested, and Android PWA checks are documented.
