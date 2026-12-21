# EpiWatch Ethiopia

Independent research demo using simulated data or a local, non-identifying aggregate
CSV. The application sends no notifications and does not certify an outbreak.

## Disease-specific surveillance

The default **All priorities** view shows reporting-quality measures and separate
indicator summaries. Case, event and mortality counts are not summed into a disease
burden headline, trend or area comparison. Summary cards and the accessible table
show each indicator's current count, preceding week's count/change, reporting
completeness and usable-record coverage. A missing count is distinct from zero.

Forecasts, bulletins and count-based investigation tools require one indicator.
The selection panel keeps the area and displayed reference week. Ask EpiWatch can
answer reporting-quality questions across priorities or count questions naming a
single indicator. The all-priorities Decision Centre shows reporting-quality
rankings and disease-specific review candidates; it does not rank changes in the
combined case total. Existing internal aggregate calculations remain available for
saved-session compatibility; they are not a clinical measure.

## Initial alert-rule registry

`surveillance-rules.js` is a dependency-free module with browser and CommonJS
exports. Rule version `phem-2022-alerts-v1` cites individual pages of the
[Ethiopia PHEM second-edition guideline, December 2022, Table 4-5](https://cerphi.gov.et/wp-content/uploads/2025/06/PHEM_Guideline_Second_Edition_December_2022-5_compressed.pdf#page=77).
This is an initial subset, not a complete implementation of national notification
requirements. Applicable guidance and case definitions need expert validation
before operational deployment.

Single-suspected-case alert rules cover cholera, measles, anthrax, AFP, tetanus,
yellow fever, VHF, mpox and Rift Valley fever. Existing weekly input formats do
**not** carry suspected/confirmed classification or event dates. Consequently,
positive usable counts create **review candidates**, not verified threshold
crossings. The UI identifies affected local units and links to that indicator and
geographic scope. CSV evidence includes the source revision, week, rule version,
guideline, threshold and evaluation limitations. Conflicting/inconsistent counts
are excluded using the existing validation engine.

The pure rule evaluator supports explicitly classified counts for future data
adapters, but the current app deliberately supplies `classification: 'unspecified'`.
Missing reports cannot establish a negative assessment. A complete reported zero
is labelled as such and is not interpreted as absence of disease.

Measles **alert** and **action** thresholds remain distinct. The monthly action rule
(five suspected or three confirmed cases in a specified area within one month)
is documented but is not evaluated from weekly totals. A four-week sum is not used
as a calendar month. The malaria seasonal rule is also documented but unassessed:
the app does not manufacture a five-year baseline from its 49-week simulation.
CFR, attack rates, automatic notifications and new event-level import fields are
outside this release.

## Forecast skill

Forecast calculations and the active ridge method are unchanged. At every lead,
the forecast cards, selected forecast, readiness table/map, decision review and
CSV exports separate data eligibility from historical baseline performance:

- **Lower historical error than last count:** unrounded ridge MAE is smaller.
- **No demonstrated skill over last count:** paired ridge MAE is equal or larger.
- **Insufficient evaluation:** paired error evidence is missing or invalid.

Comparison counts remain visible. These are retrospective comparisons using
current revisions, not a claim of prospective validation or guaranteed accuracy.
No method is automatically selected from a small comparison sample.

## Run and test

Serve this folder with `python3 -m http.server 8765 --bind 127.0.0.1`, then open
`http://127.0.0.1:8765/`. Do not open index.html directly when testing offline use.
See [tests/README.md](tests/README.md) for isolated Chromium tests.

The service worker caches only public HTML, maps, rules, UI and styles. It installs
the complete validated build before activation and keeps that build's HTML and
modules together. Local CSVs and exports are not cached. When releasing changes,
update the build metadata in index.html, sw.js and each surveillance asset together;
the next worker installs the next complete release. Deploy the entire `epiwatch/`
folder, including the new JS and CSS assets.
