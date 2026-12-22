# EpiWatch changes

## 2026-12-22-r2

- Widened forecast ranges with a small-sample allowance: the distance is the past
  absolute error at rank 0.8 x (tests + 1), rounded up, instead of 0.8 x tests. One
  shared rule now serves ridge, last count, the adaptive blend, planning and range tests.
- Stated beside the forecast that this is not a guaranteed 80% range and that, in
  simulated checks, later counts were often above it while malaria was rising. Forecasts already saved keep
  the range they were issued with.
- Replaced "Model recommendation" with "Method comparison". Ridge stays the default;
  another method is only suggested for review when its error is at least 10% lower and
  it was closer in at least two thirds of the replays.
- Renamed the forecast CSV column "80th percentile absolute error" to "Range half-width
  (past absolute errors)".

## 2026-12-22-r1

- Extended the alert-rule registry (`phem-2022-alerts-v2`) to every row of PHEM
  Table 4-5 whose alert is a single suspected case, death or exposure: added AEFI,
  smallpox, chikungunya, guinea worm, dengue, COVID-19, maternal death, perinatal
  death and rabies. The panel states how many indicators have a rule and lists
  immediately notifiable indicators that have reports but no rule.
- Applied the viral hemorrhagic fever alert to Ebola, Marburg and Lassa. Positive
  reports now appear under All priorities while staying outside national totals.
- Positive but conflicting or inconsistent reports now request review instead of
  being counted as nothing to review. Their size remains unknown.
- Back and Forward now move between sections, tools and areas, and never replace a
  simulation that holds session work. Leaving or reloading asks for confirmation when
  imported data, reviews, corrections, planning entries, populations or mappings that
  are not saved on the device would be lost.
- Resource planning now reports supply units not covered in the week they are needed,
  weeks with a deficit and the largest deficit, so a late delivery cannot hide a gap.

## 2026-12-21-r4

- Connected the bilingual AI Surveillance Assistant to the dashboard with
  source details, follow-up questions, exports and local expert review notes.
- Added Root Cause Analysis for weekly reporting changes and Nowcasting for
  the effect of late reports, including sensitivity checks and history guards.

## 2026-12-21-r3

- Added the bilingual interface, map comparisons, review timeline, correction
  previews and selective rechecking of affected work.
- Added scoped forecast choices with a reason, four scenario comparisons,
  lead-aware questions and additional bilingual bulletin checks.

## 2026-12-21-r2

- Added disease-specific same-ISO-week seasonal references, year-by-year eligibility,
  historical ranges, accessible comparison tables and evidence exports.
- Added a fictional six-year training CSV and extended imports to 313 weeks, keeping
  the expected-report limit and withholding references when coverage is insufficient.
- Added searchable district drill-down, map-to-profile navigation, geographic
  breadcrumbs, disease-specific epi curves, curve exports and demo view links.
- Added explicit DHIS2 metadata mapping, validated aggregate exchange exports,
  an IDSR-oriented weekly CSV and a documented integration workflow.
- Extended coherent offline caching and regression checks to the new runtime modules.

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
