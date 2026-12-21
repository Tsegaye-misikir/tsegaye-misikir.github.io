# Seasonal references

EpiWatch compares one disease's current weekly case count with the **same ISO week in the preceding five ISO years**, within the exact selected region, zone or district. The Overview shows the historical mean, median, minimum and maximum, per-year eligibility evidence, and a recent twelve-week chart with an equivalent accessible table. Current and future years never enter a historical reference. ISO week 53 is considered only in years that actually have it; week 52 is not substituted.

This is a descriptive research feature, not an outbreak threshold, forecast or operational alert. The historical minimum–maximum is the observed range, not a prediction interval. The existing malaria alert rule remains unassessed. The [Ethiopia PHEM guideline, second edition (December 2022), Table 4-5](https://cerphi.gov.et/wp-content/uploads/2025/06/PHEM_Guideline_Second_Edition_December_2022-5_compressed.pdf#page=78) describes malaria-specific historical comparisons; displaying this general-purpose reference does not establish that its required baseline has been validated.

## Eligibility

The following are explicit EpiWatch method choices (`same-iso-week-v1`), not national threshold criteria:

- The current week must have 100% usable case reports.
- Each historical week must also have 100% usable case reports, with exactly the same expected reporting-unit roster as the current week. Units are identified by the complete region, zone and district path.
- At least three of the preceding five years must be eligible. Three or four years are labelled a **partial reference**. Only five eligible years receive the **five-year seasonal reference** label. Fewer than three years, or an incomplete current week, withhold summary statistics and comparisons.
- Explicit zero is a usable count. Missing counts, missing reports and inconsistent counts are never replaced with zero. On-time and late reports with usable integer counts can contribute. A consolidated report carrying a Duplicate flag remains usable; multiple raw rows for the same unit, condition and week are rejected by the evaluator. Unusual-count flags alone do not discard observations.
- All-condition totals, event measures and mortality indicators are unsupported. This feature uses one case indicator and does not combine different disease classifications.

Each candidate year shows its usable case subtotal, usable and expected units, usable coverage, inclusion status and exclusion reason. A subtotal from an incomplete year is not used in the reference. The ratio to mean is unavailable when the historical mean is zero. The comparison labels above, below or within the historical range are descriptive and do not change alert status.

The input must represent the expected roster. EpiWatch can identify explicit missing weeks within a submitted unit series, or use its reporting-roster workflow, but it cannot infer units that never appear in any supplied data. Matching names do not prove stable geographic boundaries, reporting practices or case definitions. Imported condition names must refer to the same case definition across years. Population changes, testing, care seeking and historical outbreak periods are not adjusted or automatically removed. Review these factors before interpreting a comparison. A district can have complete reporting when its parent region does not; drill down to see that district's own eligibility.

## Importing history

Use **Manage data** to import a standard reporting CSV with the columns below. There is no separate history store; the comparison always uses the active dataset, current correction revision and selected geography. Data stay in the existing local import workflow. The application supports up to 313 consecutive reporting weeks, subject to the existing file-size and expected-report limits. Use a single disease or limited geography when a large history would exceed those limits.

```csv
week,region,zone,woreda,condition,cases,deaths,status
2021-W49,Training Region,Training Zone,Training District A,Malaria,52,0,On time
2022-W49,Training Region,Training Zone,Training District A,Malaria,55,0,On time
2023-W49,Training Region,Training Zone,Training District A,Malaria,58,0,On time
2024-W49,Training Region,Training Zone,Training District A,Malaria,61,0,On time
2025-W49,Training Region,Training Zone,Training District A,Malaria,64,0,On time
2026-W49,Training Region,Training Zone,Training District A,Malaria,122,0,On time
```

These numbers and place names are fictional. Sparse same-week rows demonstrate the columns; the normal parser fills intervening weeks with Missing reports, so they do not represent a complete weekly series. Supply weekly reports and explicit Missing entries for the actual expected roster. A Missing row has blank cases and deaths. Do not mix suspected and confirmed case counts under one indicator name or invent historical population denominators.

**Download fictional history CSV** provides a complete training file covering 2021-W01 through 2026-W49, two fictional districts, malaria and measles. It has deterministic simulated seasonal variation and a recent rise. Downloading does not replace the current data. Import it through Manage data to exercise five-year references and district drill-down. The fictional geography uses the district directory; no Ethiopian map boundary is asserted for it. The built-in 49-week demo deliberately reports insufficient history.

**Export seasonal evidence** downloads the current assessment and every historical candidate year, including eligibility, exclusions, source revision, method, coverage and descriptive statistics. Missing numeric values are blank. Spreadsheet-formula prefixes in text are escaped. The export carries the active selection and does not contain patient data.

## Implementation API

`seasonal-baselines.js` exports `EpiWatchSeasonal` in browsers and the same CommonJS object in Node. `evaluate({condition, kind, cutoff, records, scope})` accepts normalized reporting records and an optional exact geography-prefix array. It returns status, current snapshot, five candidate-year snapshots, eligibility and summary statistics without mutating input. `validWeek`, `weeksIn`, `method`, `requiredYears` and `windowYears` are exposed for deterministic validation.

`seasonal-ui.js` provides `seasonalPanel()`, `seasonalBaseline(cutoff)`, `seasonalRecentSeries()`, `downloadSeasonalSample()` and `exportSeasonalEvidence()`. Cached results are tied to the source object, correction revision, condition, geography and week; they cannot survive a source replacement or correction as a valid cached result. No separate baseline state is persisted.
