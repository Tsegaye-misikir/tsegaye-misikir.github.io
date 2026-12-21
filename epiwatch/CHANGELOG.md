# EpiWatch changes

## 2026-12-21-r1

- Added weekly and cumulative reported-case rates per 100,000, with exact-scope
  populations, source/reference-year metadata, validity periods and rate CSV exports.
- Added atomic population CSV import and clearly fictional demo denominators;
  partial reporting remains visible and missing rates remain unavailable.
- Extracted application JS, styles, fonts and directory data into cacheable files;
  added an early loading shell and deferred offline preparation until after render.
- Replaced wrapped mobile navigation with one scrollable row, enlarged touch
  targets and strengthened focus/skip-link behavior.
- Added accessible weekly-trend and forecast data tables with equivalent actions.
- Corrected the reporting-map heading and extended coherent offline caching to the
  new public assets.

## 2026-12-20-r3

- Replaced combined disease-count headlines with separate indicator summaries;
  retained all-priority reporting-quality metrics, trends and exports.
- Required a single indicator for forecasts, bulletins and count investigations,
  including count questions in Ask EpiWatch.
- Added a versioned initial PHEM rule registry, explicit unclassified review
  candidates, local-unit drill-down and downloadable rule/source evidence.
- Documented unassessed monthly measles action and seasonal malaria thresholds.
- Separated forecast eligibility from historical skill against repeating the last
  count across horizons, areas, decisions and exports.
- Limited all-priority Decision Centre rankings to reporting-quality follow-up.
- Clarified that the standard-flags subtitle lists included categories and flags
  may overlap.
- Cached all new public assets as a consistent release for offline use.

## 2026-12-20-r2

- Validated saved EpiWatch sessions before replacing current work; added recovery
  regressions, including an offline browser restart.
