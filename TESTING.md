# Testing and Release Checklist

## Automated quality gates

The GitHub Actions workflow runs the following commands in order:

1. `npm install --no-audit --no-fund`
2. `npm run typecheck`
3. `npm test`
4. `npm run build`

Run the same gates locally before pushing:

```bash
npm run typecheck
npm test
npm run build
```

A failure in an earlier step prevents later steps from running in that job. Record the workflow URL, commit SHA, and each step result when reporting verification.

## Current automated test coverage

Automated suites cover repository persistence and the pure study-mode domain helpers. Current coverage includes:

- Card creation and listing.
- Required-question validation.
- Updating card content without resetting review metrics.
- Deleting a card and its associated review history.
- A reviewed-card JSON backup round-trip, including FSRS date rehydration and a subsequent review.
- Rejection of malformed JSON and unsupported backup schema versions.
- Rejection of JSON backups larger than the 5 MiB import limit before parsing or database writes.
- Arabic diacritic normalization and strict exact-answer matching (partial/approximate answers are rejected).
- Learn queue sizing/requeue behavior, matching-pair construction, and unique multiple-choice options.

Automated domain tests do not prove learner-facing interaction quality. UI accessibility, full browser interaction, offline behavior, and Android installation still require manual verification.

## Manual browser checklist

- [ ] Create, edit, and delete a card.
- [ ] Search question, answer, and category text.
- [ ] Filter by category.
- [ ] Reveal an answer and navigate first/last boundaries.
- [ ] Rate a card with each of the four ratings.
- [ ] Confirm review counters and due-card behavior.
- [ ] Export a JSON backup.
- [ ] Restore a backup containing reviewed cards and confirm FSRS date fields survive in the browser.
- [ ] Reload and verify IndexedDB persistence.
- [ ] Load the app online, then test the cached app shell offline.
- [ ] Switch English/Arabic and inspect RTL.
- [ ] Learn: reveal answers, rate recall, and confirm a missed card returns once.
- [ ] Write: exact normalized answers are accepted; partial/approximate answers open self-grading.
- [ ] Match: pair prompts and answers; verify mismatch counter and completion.
- [ ] Mock Test: verify stable options, answer feedback, and final score.
- [ ] Test narrow viewport (360px) and keyboard navigation.
- [ ] Check focus visibility, accessible names, dialog Escape behavior, and screen-reader announcements.

## Android Chrome / PWA checklist

- [ ] Open the candidate build in Android Chrome.
- [ ] Verify responsive layout and touch targets.
- [ ] Install the PWA where the browser offers installation.
- [ ] Launch the installed app and verify core flows.
- [ ] Verify offline launch after a successful initial online load.
- [ ] Export a backup and verify the file is accessible.
- [ ] Record Android version, Chrome version, date, and screenshots/results.

## Release rule

Do not tag, deploy, or claim release-ready status until all three automated gates pass on the exact candidate commit, the restore limitation is fixed and covered by tests, and manual browser/Android checks are recorded. CI success does not prove Android behavior.
