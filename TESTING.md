# Test strategy

Automated tests cover creation/listing, required-field validation, updating without resetting review metrics, atomic deletion of review history, JSON backup round-trip, and malformed backup rejection.

## Manual pre-release checklist
- [ ] Create/edit/delete a card.
- [ ] Search by question, answer, and category.
- [ ] Filter by category.
- [ ] Reveal answers and navigate first/last boundaries.
- [ ] Rate cards and verify counters.
- [ ] Export/import JSON backup.
- [ ] Reload and verify IndexedDB persistence.
- [ ] First load online, then verify app shell offline.
- [ ] Switch English/Arabic and inspect RTL.
- [ ] Test 360px viewport and keyboard navigation.

Automated test/build results are pending CI. No pass is claimed until GitHub Actions is green and Android Chrome manual checks are documented.