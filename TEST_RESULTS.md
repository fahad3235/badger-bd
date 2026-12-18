# Test Results — badger-bd (factory run #677, 2026-12-18)

Run locally in the build directory before publishing. Real output, not invented.

## Unit tests — `node tests/run-tests.js`

35/35 passed. Covers: fact/species/place/quiz data integrity (bilingual, sourced, 2 confirmed + 2 unconfirmed), species & place search (EN + বাংলা), confirmed/unconfirmed filtering, identify scoring (strong hog, strong ferret, weak on empty/village-only), weight-fit ranges and invalid input, log validation (future date, fake date 2026-02-30, empty place, bad species, count 0), log stats, quiz grading, Bengali digit conversion.

## Smoke tests — `node tests/smoke.mjs`

34/34 passed (17 checks × 1280px and 390px, headless Chrome via cached Playwright shell, `file://` URL): title, 7 tabs, 6 fact cards, no horizontal overflow, species list + unconfirmed filter, identify flow → Greater Hog Badger, 9 places + search, weight tool, empty-log rejection, log add, quiz 8/8, বাংলা toggle, 0 page errors, 0 network requests.
