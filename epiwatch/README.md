# EpiWatch Ethiopia

Independent research demo using simulated data or a local, non-identifying aggregate
CSV. The application sends no notifications and does not certify an outbreak.

## Weekly review and field checks

- Switch the main controls between English and Amharic in the header. This device
  remembers the choice. Bulletin and answer languages are separate. Some longer
  guidance and reference text remains in English. Expert terminology review is pending.
- In **Overview**, choose a map layer, compare dates, play the week sequence and
  export the figures or map. Four reporting layers work across all priorities.
  With one indicator, compare total and matched changes, count, and one-week
  ridge range width. Disease rates require a compatible population denominator.
- In **Data quality**, preview an edit before applying it. Check the resulting
  change in reports, drafts and reference forecast. The investigation timeline
  in Data quality, Bulletins and Decisions links work for the selected scope.
  Review history is a local aid. Export it before leaving the session.
- The bulletin checks compare figures, reporting periods, trend direction and
  selected cautions in the two generated templates. Bilingual review is still
  needed. After correcting a report, recheck affected sections.
- Forecast questions preserve a 1–4 week lead, including across week 53.
  Calendar-month forecasts are unsupported. In **Forecasts**, select an eligible
  method and record a reason. The choice belongs to the source, area, indicator,
  cutoff and lead in this tab. Inspect the method in the decision record and
  export. The baseline and standard ridge projections remain available.
- In **Scenario Lab**, compare the reference plan, increased demand, delayed
  delivery and their combination with the same forecasting method.

## Surveillance intelligence

1. In **Intelligence → Ask EpiWatch**, choose Malaria and 2026-W25. Ask “Why did
   malaria cases increase this week?” Follow up with “Which areas contributed most?”
   or “How reliable is this comparison?” Use the language button for Amharic.
   Export the evidence or send a local note to weekly review. A note is separate
   from printable and downloadable bulletins and becomes unavailable after a
   source change. The assistant keeps up to eight topic choices for this scope.
2. Open **Root Cause Analysis**. The simulated national total rises by 12,255
   while 747 common reporters show a drop of 2,207. Changes in which units
   submitted usable reports account for the difference. The four contributions
   are mutually exclusive. Timing, flagged-record and single-unit sensitivity
   checks overlap and must never be added to the four contributions.
3. Switch to 2026-W49 and open **Nowcasting**. The simulated deadline count is
   73,340. The estimate including late reports is 79,552. The observed total
   after late returns is 80,280. These are three views of the same reporting
   week. Do not add the delay estimate to the observed total.

### How the assistant works

A local nearest-neighbour classifier uses TF-IDF weighted word and character
trigrams from fixed English and Amharic examples. The most similar topic must
have cosine similarity of at least 0.39 and lead the runner-up by at least 0.055.
Vocabulary, relevance and scope checks further restrict routing. The thresholds
are design choices without an epidemiological interpretation. The assistant
retrieves dashboard calculations, asks for confirmation of scope changes and
leaves unsupported questions to the aggregate query parser. There is no remote
LLM, data upload or automatic notification. Review the displayed scope and
calculation before use. Never enter personal details.

### Delay model and safeguards

The target is usable reported counts after late returns. It cannot estimate
infection incidence or establish an outbreak. Inputs are reconstructed at the
reporting deadline. Basic CSV and simulation replays use the available status
labels and assume earlier weeks have matured. Timestamped data use returns
through day seven and require prior follow-up to finish before each replay.
A retrospective correction may change the reconstructed deadline inputs.

The estimator adds the number of pending returns times the historical late counts
per pending return to the usable on-time total. It considers up to 12 previous
weeks and requires at least eight eligible weeks. Each needs 50% deadline
coverage, 75% follow-up coverage and pending reports. The pool needs at least
20 pending returns, five usable late returns and ten additional counts.
The current week requires five usable on-time reports and at least 50% coverage.
A completed roster needs no delay adjustment. At least eight of up to 24 past
replays must qualify. The displayed range uses the 90th percentile of absolute
error per pending report, scaled to the current backlog and bounded below by
the observed deadline total. This is an empirical error range without a
guarantee of future coverage. Review the unadjusted error comparison.

## Disease-specific surveillance

The default **All priorities** view shows reporting-quality measures and separate
indicator summaries. Case, event and mortality counts are not summed into a disease
burden headline, trend or area comparison. Summary cards and the accessible table
show each indicator's current count, preceding week's count/change, reporting
completeness, usable-record coverage and available population-based rates. A missing
count is distinct from zero.

Forecasts, bulletins and count-based investigation tools require one indicator.
The selection panel keeps the area and displayed reference week. Ask EpiWatch can
answer reporting-quality questions across priorities or count questions naming a
single indicator. The all-priorities Decision Centre shows reporting-quality
rankings and disease-specific review candidates; it does not rank changes in the
combined case total. Existing internal aggregate calculations remain available for
saved-session compatibility; they are not a clinical measure.

## Initial alert-rule registry

`surveillance-rules.js` is a dependency-free module with browser and CommonJS
exports. Rule version `phem-2022-alerts-v2` cites individual pages of the
[Ethiopia PHEM second-edition guideline, December 2022, Table 4-5](https://cerphi.gov.et/wp-content/uploads/2025/06/PHEM_Guideline_Second_Edition_December_2022-5_compressed.pdf#page=77).
This is an initial subset, not a complete implementation of national notification
requirements. Applicable guidance and case definitions need expert validation
before operational deployment.

Single-suspected-case alert rules cover cholera, measles, anthrax, AFP, tetanus,
yellow fever, VHF, mpox, Rift Valley fever, AEFI, smallpox, chikungunya, guinea worm,
dengue and COVID-19. The VHF row also covers Ebola, Marburg and Lassa, which stay
outside national totals but appear in the signals panel when positive. Maternal and
perinatal deaths alert on a single death. Rabies alerts on a single exposure, which
weekly case counts do not record, so zero rabies cases is never read as no signal.
Brucellosis, obstetric fistula, SARS and new influenza subtypes have no single-event
alert threshold in the table; the panel lists them separately when reported. Existing weekly input formats do
**not** carry suspected/confirmed classification or event dates. Consequently,
positive usable counts create **review candidates**, not verified threshold
crossings. The UI identifies affected local units and links to that indicator and
geographic scope. CSV evidence includes the source revision, week, rule version,
guideline, threshold and evaluation limitations. Conflicting/inconsistent counts
are excluded from totals by the existing validation engine. For
single-event rules, if any excluded submission is above zero the indicator still
requests review and lists the values as submitted. Malaria's seasonal rule stays unassessed.

The pure rule evaluator supports explicitly classified counts for future data
adapters, but the current app deliberately supplies `classification: 'unspecified'`.
Missing reports cannot establish a negative assessment. A complete reported zero
is labelled as such and is not interpreted as absence of disease.

Measles **alert** and **action** thresholds remain distinct. The monthly action rule
(five suspected or three confirmed cases in a specified area within one month)
is documented but is not evaluated from weekly totals. A four-week sum is not used
as a calendar month. The malaria seasonal rule is also documented but unassessed:
the app does not manufacture a five-year baseline from its 49-week simulation.
CFR, attack rates, automatic notifications and new event-level import fields remain
outside this release.

## Population-based rates

Single-case-indicator overviews show weekly and cumulative **reported cases per
100,000**, alongside population provenance, validity and reporting coverage. The
cumulative period can be the last 4 or 12 available weeks, or the available weeks
in the current year. Regional, zone and local-unit comparisons use separately
matched denominators; parent populations are never divided among children.

The simulation uses a **fictional population of 100,000 per listed local unit**.
These are training denominators, not Ethiopian population estimates. Imported
reporting data has no automatic denominator. Add one through **Manage populations**
or import the documented CSV. Entries must match a case indicator, exact geographic
scope and the entire period. The source and population reference year are required.
Missing, inconsistent, expired and unsupported rates stay unavailable. Partial
reporting remains explicit and is not scaled up to estimate unreported cases.

Population entries stay only in the current tab and clear when the reporting dataset
changes or the page reloads. They are not included in saved decision copies. Export
them for reuse. See [POPULATIONS.md](POPULATIONS.md) for the CSV schema, formulas,
denominator rules and reproducible examples. Weekly aggregate inputs cannot identify
unique new cases, so cumulative reported-case rates are not labelled attack rates.

## Seasonal comparisons

Single-disease overviews compare the selected ISO week with the same week in the
preceding five years. Current and historical observations must have complete usable
reporting and exactly the same expected reporting-unit roster. At least three prior
years are required; three or four years are explicitly labelled a partial reference.
The mean, median, observed range and year-by-year exclusions are visible and
exportable. This descriptive reference does not establish an outbreak threshold.

The built-in 49-week simulation has insufficient seasonal history. Download the
clearly labelled fictional six-year CSV from a disease overview, then import it
through **Data** to try the feature. Standard reporting imports now support up to
313 weeks while retaining the 300,000 expected-report limit. See
[SEASONAL.md](SEASONAL.md) for eligibility, ISO week 53 and data limitations.

## District drill-down

Use the map to select a region, zone and district, or search the **District explorer**.
The searchable, sortable and paginated list includes local units without boundaries.
District profiles preserve the selected disease and week, and show a reporting-week
epi curve with a 12-, 26- or 52-week window, accessible table and CSV export. Missing
counts remain distinct from reported zeros. Breadcrumbs return to the parent scope.

The disease selector switches the whole district view, including its population
rates and seasonal reference. Demo links preserve geography, indicator and week;
they do not carry local corrections or population entries. Imported CSV data stays
in the tab, so its district view cannot be reconstructed from a shared link.

## DHIS2 and IDSR-oriented exports

Open **Data → DHIS2 / IDSR exports**, or use the district profile's export button.
Review the selected reference week, geographic scope, reporting status and exclusions
before downloading. DHIS2 exports use explicit destination metadata mappings and
produce aggregate `dataValueSets` files. The app does not guess destination IDs or
send data to a server. A receiving DHIS2 administrator must validate metadata and
import behavior in a test instance.

The IDSR-oriented CSV is a documented weekly aggregate exchange format for local
adaptation. It is not a certified national submission template and does not invent
case classification, ages or onset dates absent from the source. Missing/unusable
values remain blank with reporting status; valid zeros remain zero. See
[INTEROPERABILITY.md](INTEROPERABILITY.md) for schemas, mapping requirements,
provenance and the integration workflow.

## Forecast skill

Ridge is the default method. The forecast cards, selected forecast, decision review
and exports use the selected method. Readiness comparisons and the bulletin keep
a fixed ridge reference. Review paired historical performance at each lead.

- **Lower historical error than last count:** unrounded method MAE is smaller.
- **No demonstrated skill over last count:** paired method MAE is equal or larger.
- **Insufficient evaluation:** paired error evidence is missing or invalid.

Comparison counts remain visible. These are retrospective comparisons using
current revisions, not a claim of prospective validation or guaranteed accuracy.
No method is automatically selected from a small comparison sample.

### Forecast range and method comparison

Each range extends the same distance above and below the estimate. The distance is the
method's past absolute error at rank `0.8 x (tests + 1)`, rounded up, over 6-12 replays
at that lead. It covers at least 80% of past errors, not a guaranteed 80% of future counts.

In simulated checks with datasets not used to choose the rule, about 86% of later counts
fell inside. The share was lower for malaria: about 65% at four weeks for regions and zones
(56% before this rule) and about 62% for woredas. While malaria was rising, later counts
were above the range about 1 time in 4 at one week and about half the time at four weeks
(47% for regions and zones, 63% for woredas).
These figures come from simulated data only and have not been checked on real reports.

**Method comparison** keeps ridge as the default. In simulated checks at
one to three weeks, always choosing the
method with the lowest replay error gave larger later errors than keeping ridge in most
comparisons. Malaria was an exception, mainly in zones and woredas, where that choice did
slightly better. Four-week choices could not be checked. Methods flagged for review beat ridge only about half the time, so a flag is
a reason to look closer, not a recommendation to switch.

## Loading and mobile access

The HTML shell, application code, styles, reporting directory and fonts are separate
cacheable files. The shell displays a loading status before initialization, font
loading permits fallback text, and offline preparation starts after the first
dashboard render. Detailed map boundaries remain loaded on demand; offline setup
caches them in the background. No external runtime dependencies were added.

On narrow screens, the main navigation stays on one horizontally scrollable row.
Controls have larger touch targets and visible keyboard focus. Skip to content
focuses the main region without changing the selected filters. Weekly-trend and
forecast charts have visible, keyboard-accessible table alternatives with the same
values and week-selection actions. Wide tables scroll within their own labelled
regions. These changes are not a claim of complete WCAG conformance.

## Run and test

Serve this folder with `python3 -m http.server 8765 --bind 127.0.0.1`, then open
`http://127.0.0.1:8765/`. Do not open index.html directly when testing offline use.
See [tests/README.md](tests/README.md) for isolated Chromium tests.

The service worker caches only public HTML, maps, directory, fonts, rules, UI and styles. It installs
the complete validated build before activation and keeps that build's HTML and
modules together. Local CSVs and exports are not cached. When releasing changes,
update the build metadata in index.html, sw.js and each versioned JS/CSS asset together;
the next worker installs the next complete release. Deploy the entire `epiwatch/`
folder, including its JS, CSS, JSON and font assets.
