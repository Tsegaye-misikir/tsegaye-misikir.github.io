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

`npm test` runs 80 rule, forecast, population, seasonal, export, loading and service-worker unit checks,
11 seasonal/district/export workflows, 13 population/mobile/loading workflow cases, 25 surveillance, navigation and planning workflow cases,
27 general regression cases and 34 saved-session recovery cases.
Run the additional tests with `npm run test:workflow`. They cover interface language, map layers, forecast choices, scenario comparison, correction impact, investigation history and template checks. The final three scripts exercise assistant routing and scope, change reconciliation, and historical delay replay without using future or target late counts.

Run the seasonal/district/export checks with `npm run test:seasonal`.
Run the population/mobile/loading checks with `npm run test:next`.
Run the new surveillance checks with `npm run test:surveillance`.
Run only the recovery suite with `npm run test:recovery`.

For an installed browser/runtime, set `PLAYWRIGHT_MODULE` to its Playwright module
directory and `CHROMIUM_PATH` to the Chromium executable. `TEST_OUTPUT` overrides
`output/`. The environment must permit a local listener and browser processes.

To verify a deployment directly, set the public URL and expected build:

```sh
TEST_URL=https://tsegaye-misikir.github.io/epiwatch/ \
EXPECTED_BUILD=2026-12-22-r1 npm test
```

Live regression and recovery runs enable service workers. The focused feature
suites block them to isolate current files; offline recovery tests exercise the cache.
Each test uses an isolated profile and local synthetic inputs. `TEST_FILTER` selects case names by regular expression for a focused
rerun; the recovery suite always builds its valid saved-copy fixture first.

## Optional loading comparison

`performance.cjs` compares this checkout with an archived baseline. It is a manual
measurement, outside `npm test`, with no speed pass/fail threshold. From this tests
folder, prepare the previous deployed release and run:

```sh
mkdir -p output/performance-baseline
git -C ../.. archive 05b852c epiwatch | tar -x -C output/performance-baseline
BASELINE_DIR="$PWD/output/performance-baseline/epiwatch" node performance.cjs
```

Set `CHROMIUM_PATH` if using an installed Chrome executable. The script runs three
fresh profiles per version against local gzip-enabled servers, with service workers
and the HTTP cache disabled, 150 ms latency, 1.6 Mbps download and 750 Kbps upload.
It records first contentful paint, overview readiness, transferred bytes and resource
errors in `output/performance/results.json`; `TEST_OUTPUT` changes that directory.
`PERF_CASE=baseline` or `PERF_CASE=updated` selects one version for a focused rerun.
There is no CPU throttling. These controlled measurements are not field-network
performance guarantees; compare all samples and retain the browser version used.

## Coverage

- Separate disease summaries when malaria falls while measles rises, scope/week
  filtering, and missing versus zero counts.
- Versioned single-case alert rules, unclassified review candidates, and explicit
  non-evaluation of calendar-month/seasonal rules unsupported by weekly inputs.
- Single-indicator gates and separate forecast eligibility versus paired baseline
  skill, including ties, zero baseline error and insufficient evaluation.
- Population denominators with exact indicator/area/validity matching, provenance,
  atomic CSV validation, partial-reporting rates without adjustment, missing versus
  zero, cumulative period limits, exports and clearing on dataset replacement.
- Same-ISO-week seasonal references using only the preceding five years, exact unit
  rosters and complete usable reporting; partial history, unavailable week 53,
  missing versus zero, raw duplicates and malformed counts. The fictional six-year
  history downloads and imports, while the 313-week parser limit remains enforced.
- Region/zone map navigation into a district disease curve, searchable unmapped
  units, breadcrumbs, shareable demo scope, accessible tables and mobile reflow.
- Exact DHIS2 data-value JSON and CSV, ISO weekly periods, mandatory target UIDs,
  mapping collisions and unmapped-value blocking, reviewed metadata, standalone
  mortality/event semantics and clearing target mappings on dataset replacement.
  IDSR-oriented exchange retains missingness and records classification as not supplied;
  tests do not claim compatibility with an unconfigured national reporting form.
- A small deferred HTML shell, external fonts/directory, visible loading status
  while the application script is delayed, and complete offline asset caching.
- Keyboard skip-link focus with filters preserved, accessible weekly/forecast
  data tables, and 320px/390px mobile navigation with 44px targets and no page overflow.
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
