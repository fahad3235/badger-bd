# Badger BD — গোরখুদিনী Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to the badgers of Bangladesh: the pig-snouted greater hog badger (গোরখুদিনী · বালু-শূকর) of the hill forests, and the miniature ferret badgers nobody knew the country had until 2008.

**Live site:** https://fahad3235.github.io/badger-bd/

## Problem

Bangladesh's badger list is a trap for the unwary. Older lists show the northern hog badger across the whole country, yet a 2022 review found no valid record of it here at all; ferret badgers were unknown until a 2008 capture near a Moulvibazar tea garden and missed the 2015 national mammal list. This guide keeps confirmed and unconfirmed species honestly apart, in one offline page that works in a hill forest with no signal.

## Features

- **Guide** — six source-labelled fact cards: the pig-like rooting snout, Vulnerable status (global + Bangladesh 2015, extent of occurrence 14,807 km² from six locations), 28 records traced 2001–2021, the northern hog badger that may not be here, ferret badgers hiding until 2008, and legal protection vs real threats.
- **Species** — four searchable, filterable cards (greater hog badger and large-toothed/Burmese ferret badger *confirmed*; northern hog badger and small-toothed ferret badger *reported, unconfirmed*), with English, বাংলা and scientific names and typical weight ranges where verified.
- **Identify** — clue-based ranking helper (size, snout, head marking, habitat) with strong/possible/weak verdicts and an honesty disclaimer.
- **Places** — nine documented places (Teknaf, Chunati, Hazarikhil, Dudpukuria–Dhopachari, Inani, Sajek, Kassalong, Lathitila, Raghunandan), searchable in English or বাংলা.
- **Weight tool** — enter an estimated weight in kg and see which typical ranges fit, as a percentage of a big hog badger's maximum.
- **My Log** — validated localStorage sighting log (real dates, no future dates, place required, count 1–50), stats, JSON export, typed-`DELETE` erase. Ships empty; data never leaves the browser.
- **Quiz** — eight bilingual questions with instant marking and a persisted best score.
- **EN / বাংলা toggle** persisted across visits, with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` is shared between the browser and the Node test suite.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/badger-bd.git
cd badger-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 35 unit tests over js/core.js
node tests/smoke.mjs      # 34 headless-Chrome checks @1280px and @390px (needs the cached Playwright headless shell)
```

See `TEST_RESULTS.md` for the recorded results of this build.

## Environment

No environment variables, no API keys, no secrets. All state (language, log, quiz best) lives in `localStorage`.

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host works; there is nothing to build.

## Data & honesty notes

Facts checked 2026-12-18 against the IUCN Red List of Bangladesh Vol. 2: Mammals (2015; greater hog badger Vulnerable, EOO 14,807 km², six confirmed locations), Mammalia 2022 "How far westward?" (28 records 2001–2021; no valid northern hog badger record), and The Business Standard's hog-badger and ferret-badger features (2008 Moulvibazar first recognition). Typical weights (greater hog 7–14 kg, ferret badger 1–3 kg) are labelled typical; unconfirmed species carry no invented Bangladeshi figures. The Identify tab ranks clues — it is not a definitive ID.

## Limitations

- No photos or distribution map; place notes summarise cited sources only.
- Ferret-badger taxonomy in Bangladesh is genuinely unsettled in the sources; the guide says so instead of picking a side.
- The log is single-browser localStorage — export JSON to keep a copy.

## Status

Factory run #677 (2026-12-18, 18:00 slot). Built, tested, published to GitHub with GitHub Pages.
