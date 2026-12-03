# QA and release checklist

## Automated
- [ ] npm ci on Node.js 24+
- [ ] npm run typecheck
- [ ] npm test
- [ ] npm run build
- [ ] FSRS card state and due date persist after reload
- [ ] JSON export/restore round-trip preserves Date fields
- [ ] Import rejects malformed data without partial writes
- [ ] Arabic answer normalization tests pass
- [ ] Mock-test distractors are unique and never omit the correct answer
- [ ] Learn queue requeues a missed card no more than once per session

## Manual desktop
- [ ] Create, edit, delete, search, filter cards
- [ ] Study due cards and rate Again/Hard/Good/Easy
- [ ] Complete Learn, Write, Match, and Mock Test sessions using persisted cards
- [ ] Verify exact-match typing and manual self-grading for non-exact answers
- [ ] Verify quiz options remain stable after selecting an answer
- [ ] Complete Learn, Write, Match, and Mock Test sessions with persisted cards
- [ ] Verify exact-match typing and manual self-grading for non-exact answers
- [ ] Verify quiz options do not reshuffle after selecting an answer
- [ ] Switch Arabic/English and verify RTL/LTR
- [ ] Export backup, clear site data, restore backup
- [ ] Offline reload after first successful visit

## Manual Android
- [ ] Install from Chrome's Add to Home Screen
- [ ] Launch standalone and inspect safe-area layout
- [ ] Test touch targets, keyboard visibility and scrolling
- [ ] Review a card, close app, reopen and verify state
- [ ] Airplane mode: open app and study cached content
- [ ] Verify no data loss after browser restart

## Release blockers
Do not merge, tag, or deploy while any required automated gate is red or Android offline persistence remains unverified.
