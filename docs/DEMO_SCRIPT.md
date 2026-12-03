# Recall — 90-Second Project Demo

## Goal

Show the current working product honestly in 90 seconds. Demonstrate only features that exist in the current UI; do not imply that planned study modes, analytics, cloud sync, or live hosting are complete.

## Recording outline

| Time | Screen / action | Narration |
|---|---|---|
| 0–10s | Show Recall title and bilingual UI | “Recall is an offline-first flashcard PWA for active recall, built with React, TypeScript, and IndexedDB.” |
| 10–25s | Create a card with question, answer, and category | “Users can create and categorize their own learning cards.” |
| 25–38s | Search and filter the library; edit a card | “The library supports search, category filtering, and editing.” |
| 38–55s | Open Study, reveal answer, rate a card | “Study mode uses four recall ratings and an FSRS-7 scheduling integration.” |
| 55–65s | Switch English to Arabic | “The interface supports English and Arabic, including right-to-left layout.” |
| 65–75s | Export JSON backup | “Learner data is stored locally, with a JSON export for backup.” |
| 75–90s | Show GitHub repository, README, and latest CI run | “The repository documents architecture and testing. The workflow status shown here belongs to this exact commit.” |

## Recording checklist

- [ ] Use a clean browser profile with non-sensitive demo content.
- [ ] Add sample cards before recording; do not expose personal learner data.
- [ ] Show the actual deployed/localhost URL accurately.
- [ ] If running locally, label it as a local demo, not a live website.
- [ ] Show CI only after opening the workflow run and confirming the commit SHA and all three gates.
- [ ] Do not show a green badge as proof if the run is pending or belongs to another commit.
- [ ] Avoid claiming full backup restore until reviewed FSRS date rehydration is implemented and tested.
- [ ] Keep the final video between 60 and 120 seconds.
