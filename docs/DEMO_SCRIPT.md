# Recall — 90-Second Project Demo

## Goal

Demonstrate the current v0.2 active-recall candidate honestly. The preview is a review deployment, not a production release. Use non-sensitive sample cards and show only behavior that has been verified in the current UI.

## Recording outline

| Time | Screen / action | Narration |
|---|---|---|
| 0–8s | Open the Recall preview and show the bilingual shell | “Recall is an offline-first English/Arabic flashcard PWA. Learning data stays in the browser.” |
| 8–18s | Create two or more cards with different categories | “Cards can be created and organized locally by category.” |
| 18–30s | Open Learn, reveal an answer, mark one known and one missed | “Learn uses active recall and brings a missed card back once during the session.” |
| 30–42s | Open Write; submit one exact answer and one non-exact answer | “Write accepts normalized exact answers. Non-exact answers are shown for self-grading rather than being marked correct by fuzzy matching.” |
| 42–52s | Open Match and pair two prompts with their answers | “Match is a paired retrieval exercise with a mismatch counter.” |
| 52–65s | Open Mock Test, answer a question, show feedback and score | “Mock Test randomizes answer choices, gives immediate feedback, and reports the session score.” |
| 65–75s | Open classic Study and rate a card | “The original review flow remains available and uses FSRS-7 scheduling.” |
| 75–82s | Switch English to Arabic | “The interface supports English and Arabic with right-to-left layout.” |
| 82–90s | Show GitHub Actions run and exact commit | “The exact candidate commit passed typecheck, unit tests, and production build. Manual Android QA remains outstanding.” |

## Recording checklist

- [ ] Use a clean browser profile with non-sensitive demo content.
- [ ] Add at least four sample cards with unique answers for Match and Mock Test.
- [ ] Verify each interaction in the preview before recording.
- [ ] Show the Vercel URL as a Preview, not as a production website.
- [ ] Show CI only after confirming the run's SHA and all three quality gates.
- [ ] Do not claim educational effectiveness or adaptive mastery from this release.
- [ ] Do not claim Android installation/offline behavior until manually tested on a device.
- [ ] Keep the final video between 60 and 120 seconds.
