# Weekly aggregate exchange

EpiWatch can prepare offline DHIS2 aggregate data-value files and an IDSR-oriented weekly CSV. Select an indicator (or the priority set), an area and a reporting week, then open **Data → DHIS2 / IDSR exports**. The export uses only that selected week and the current corrected source version. It never sums unrelated indicators into one destination measure.

This is file-format compatibility, not a live integration or certification for a particular national reporting system. No server URL, credentials or patient identifiers are collected, and no API requests are sent. The demo downloads contain fictional counts and have `demo` in their filenames. Local-source downloads have `local` in their filenames. Keep the separately downloaded audit manifest alongside each file.

## DHIS2 mapping and review

1. Download the mapping template for your selected local units and indicators.
2. Obtain the exact organisation-unit, data-element, category-option-combination and attribute-option-combination UIDs from the destination DHIS2 metadata. Fill every blank needed by the selection; no default UID is assumed. Confirm that source definitions and aggregate counts match the destination definitions and disaggregations.
3. Import the completed JSON mapping. Every entry is validated before the current mapping is replaced. Review mapped, unmapped and excluded values and the sample values.
4. Check the metadata-review box and download JSON or CSV, plus the audit manifest. Validate the file using the intended destination's import validation/dry-run facilities and review its import summary before any operational import. EpiWatch has not tested these files against a live destination.

Mapping schema:

```json
{
  "schema": "epiwatch-dhis2-mapping-v1",
  "name": "Replace with reviewed destination metadata version",
  "orgUnits": [
    {"region": "Exact source region", "zone": "Exact source zone", "woreda": "Exact source local unit", "orgUnit": ""}
  ],
  "dataElements": [
    {"condition": "Cholera", "measure": "cases", "dataElement": "", "categoryOptionCombo": "", "attributeOptionCombo": ""},
    {"condition": "Cholera", "measure": "deaths", "dataElement": "", "categoryOptionCombo": "", "attributeOptionCombo": ""}
  ]
}
```

The example and downloaded template are deliberately invalid until the destination UIDs are supplied. All four UID types must contain exactly 11 alphanumeric characters beginning with a letter. This checks syntax, not whether a UID exists or means the intended thing on the destination.

Source geography must exactly match all three fields of a reporting unit in the current roster. Source conditions must use the canonical names shown in EpiWatch. An organisation-unit UID cannot be reused for two source units: exports do not silently aggregate districts into a region. An indicator/measure cannot be mapped twice, and two measures cannot share the same data-element/category/attribute destination tuple. Unknown names, missing IDs and duplicate destinations reject the entire mapping import. Narrow the EpiWatch selection if a destination only accepts a subset of indicators or units.

Mappings stay in the current tab and clear on reload or reporting-dataset replacement. Export the current mapping before leaving if it is needed later. Population entries and seasonal-baseline results are not transferred by these files.

## DHIS2 files

JSON contains only a `dataValues` array. Each entry has `dataElement`, `period`, `orgUnit`, `categoryOptionCombo`, `attributeOptionCombo` and string-valued `value`. CSV contains the corresponding documented lowercase headers:

```text
dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value
```

Periods convert valid source ISO weeks such as `2026-W01` to DHIS2 `2026W1`. Invalid week 53 values are rejected rather than moved into another week. The supported source years are 1900–2099. No dataset completion registration or completion date is created. Destination dataset assignments, period type, open periods, permissions, data-element value types and category compatibility must be checked on the destination. The payload does not add source/provenance fields outside the documented data-value format; these belong in the separate manifest.

The format follows [DHIS2 2.43 aggregate-data documentation](https://docs.dhis2.org/en/develop/using-the-api/dhis-core-version-243/data.html) and its [period-format reference](https://docs.dhis2.org/en/develop/using-the-api/dhis-core-version-243/introduction.html#date-and-period-format).

## Counts, missingness and mortality

- Explicit reported zero is exported as `0`. Missing reports and unusable counts are excluded from DHIS2 values, never converted to zero. Their source keys and reasons remain in the manifest.
- A usable row must have `On time` or `Late` status, valid nonnegative integer counts no larger than 999,999,999, deaths no greater than cases and no inconsistent/missing flag. Both source counts must be usable. These checks follow EpiWatch's normalized reporting schema.
- A disease indicator exports `cases` and `deaths`. An event indicator exports `events` and `deaths`; its source `cases` column carries the event count. Standalone mortality indicators export **deaths only**, after confirming the normalized source cases and deaths are equal. They never create an additional case count.
- Every usable selected measure, including a zero, must be mapped. Any unmapped usable measure or duplicate source/destination key blocks the entire DHIS2 download. Missing or inconsistent records do not block the remaining usable values; consequently, a ready download may still be incomplete as a report. Review its coverage and exclusions.
- The export uses normalized records after EpiWatch's source validation and duplicate handling. Corrections change the source version. They do not change a destination mapping automatically.

## IDSR-oriented CSV

This is a generic long-form weekly aggregate exchange, **not** a completed Ethiopia PHEM/IDSR form, case-investigation form, line list or universal national import schema. Country forms and disease-specific definitions need a receiving-system adapter. Ethiopia's [PHEM guideline](https://eweb.ephi.gov.et/wp-content/uploads/2024/08/PHEM_Guideline_Second_Edition_2023.pdf#page=51) describes weekly Monday–Sunday case/death reporting. WHO's [IDSR country guidance, Annex 2H](https://www.afro.who.int/sites/default/files/2021-09/2_Uganda%203rd%20IDSR%20Tech%20Guideline_PrintVersion_10Sep2021.pdf#page=146) illustrates how national weekly forms add their own fields and instructions. The exchange retains the shared weekly counts without claiming to supply those additional fields.

| Columns | Meaning |
| --- | --- |
| `iso_week`, `dhis2_period`, `week_ending` | Source ISO week, equivalent DHIS2 period, and Sunday date; no conversion to a different national calendar. |
| `region`, `zone`, `local_unit` | Exact source geography. Local-unit labels do not establish authoritative administrative codes. |
| `condition`, `indicator_kind` | Canonical indicator name and `condition`, `event` or `death` kind. |
| `reported_cases`, `reported_events`, `reported_deaths` | Separate counts. Non-applicable or unavailable values are blank. Explicit zero is retained. Standalone mortality has blank cases/events. |
| `reporting_status`, `quality_flags` | Source status and quality annotations. Unusable rows keep blank counts. |
| `expected_report`, `received_report`, `on_time_report`, `usable_report` | 0/1 flags per **indicator–local-unit–week** record. They are not facility counts. Calculate coverage for an individual indicator; summing across indicators repeats reporting units. Outside-roster records are excluded. |
| `case_classification`, `laboratory_confirmed_cases` | `Not supplied` and blank, respectively. Aggregate input does not establish suspected/confirmed classification or laboratory results. |
| `dataset`, `source_version` | Simulation/local-source label and EpiWatch source/correction version. |

No age, sex, inpatient/outpatient, test-result or case-definition details are invented. A condition name containing an age group retains that name but does not create disaggregated age records. Immediately notifiable diseases still need the applicable immediate-notification process; this weekly export does not perform it.

The audit JSON records the selected area, indicators, week, dataset/source version, export timestamp, build version, full mapping, record/value counts and every exclusion or mapping issue. `dhis2ExportReady` describes metadata readiness for DHIS2 only; `idsrExportReady` indicates whether the selected scope contains any in-roster records. Neither asserts data completeness or epidemiological validity. CSV files use quoted UTF-8 values, a byte-order mark and CRLF line endings; text beginning with spreadsheet formula characters is escaped for safe opening.

## Connecting real data

Use the existing EpiWatch local reporting-CSV import with the required week, exact geography, canonical condition, cases, deaths and status fields. Resolve source-quality issues, verify which rows are expected for each reporting unit, and review the disease-specific view. Then supply destination metadata through the mapping template above. An eventual automated integration would additionally need authenticated transport, destination metadata/version checks, authorization, operational validation, reconciliation of import summaries and a reviewed deployment process; those capabilities are outside this offline exporter.

The pure `interoperability.js` module is available as `EpiWatchInterop` in browsers and via CommonJS. `validateMapping` returns an immutable validated mapping or throws; `build` returns readiness, a payload (or `null`), counts, issues and a manifest; `idsr` returns headers/rows/counts. `dhisPeriod`, `weekEnding`, `csv`, `dhisCSV` and `template` support these flows without DOM or network access.
