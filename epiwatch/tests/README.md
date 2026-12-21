# EpiWatch regression checks

These tests use isolated Chromium profiles and synthetic data. By default they serve
this checkout on a loopback address. They do not access a person's saved browser work.

## Run

Requires Node.js 20 or newer:

```sh
cd epiwatch/tests
npm ci
npx playwright install chromium
npm test
```

`npm test` runs 33 rule, forecast and service-worker unit checks, 12 surveillance workflow cases,
27 general regression cases and 34 saved-session recovery cases.
Run the new surveillance checks with `npm run test:surveillance`.
Run only the recovery suite with `npm run test:recovery`.

For an installed browser/runtime, set `PLAYWRIGHT_MODULE` to its Playwright module
directory and `CHROMIUM_PATH` to the Chromium executable. `TEST_OUTPUT` overrides
`output/`. The environment must permit a local listener and browser processes.

To verify a deployment directly, set the public URL and expected build:

```sh
TEST_URL=https://tsegaye-misikir.github.io/epiwatch/ \
EXPECTED_BUILD=2026-12-20-r3 npm test
```

Live runs enable service workers. Each test still uses an isolated profile and local
synthetic inputs. `TEST_FILTER` selects case names by regular expression for a focused
rerun; the recovery suite always builds its valid saved-copy fixture first.

## Coverage

- Separate disease summaries when malaria falls while measles rises, scope/week
  filtering, and missing versus zero counts.
- Versioned single-case alert rules, unclassified review candidates, and explicit
  non-evaluation of calendar-month/seasonal rules unsupported by weekly inputs.
- Single-indicator gates and separate forecast eligibility versus paired baseline
  skill, including ties, zero baseline error and insufficient evaluation.
- CSV import, explicit zeros, BOM/quoted fields, standalone mortality and implicit gaps.
- Atomic rejection of malformed headers, quotes, weeks, statuses, conditions,
  fractional/text counts and counts attached to missing reports.
- Identical/conflicting duplicates, negative or absent counts, and deaths above cases:
  unusable counts are excluded while quality flags remain available.
- Corrections, revisioned summary exports and weekly/monthly bilingual PDF generation.
- Saving and restoring decisions, review time, quality follow-up, corrections,
  forecast decisions and all four forecast snapshot leads.
- Damaged nested records, forecast inputs/estimates, adaptive estimates, task logs,
  task references and correction CSVs are rejected before replacing working data.
  Tests compare the full current snapshot, source object, bulletin review marks and
  stored copy, then navigate to Forecasts and check the corrected total.
- Compatibility with snapshots without adaptive estimates, varied simulations and
  withheld forecast decisions with nullable fields.
- Complete saved-copy restoration offline after closing and restarting Chromium.
- Version-matched public-asset caching, failed-install preservation, immutable
  cached releases and exclusion of user-data requests from the service worker.
- Malformed recovery JSON/corrections, storage failures, and imported-data isolation.

The runners fail on assertions or uncaught page errors. Outputs and temporary browser
profiles are kept under the Git-ignored `output/` directory; restart profiles are removed
when their test completes. PDFs also require visual review when their layout changes.
Use `pdfinfo`, `pdftotext -layout`, and `pdftoppm -png` to inspect generated reports.

These are functional Chromium tests, not linguistic validation of translations or
cross-browser certification.
