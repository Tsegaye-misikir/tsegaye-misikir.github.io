# Fertilizer Demand Lab — input data dictionary

## Unit and observation

One row represents one **district × fertilizer product × season**. A season is an integer Gregorian planning/harvest year; it is not an Ethiopian-calendar year or an automatically inferred agricultural calendar. Agree the season definition with the data owner before using operational records.

All `_qtl` quantities are quintals; **1 qtl = 100 kg**. Area is hectares. The app does not calculate fertilizer application rates or provide agronomic prescriptions.

The built-in administrative names and P-codes come from the documented OCHA/HDX sources. All fertilizer sales, orders, stock, area values and forecast results are synthetic demonstration values, not EABC records or measurements of the named places. A model trained on these data is not validated for Ethiopian deployment. See `geography-notes.md` for administrative coverage, source dates and the two separately documented unmapped units.

## CSV contract

Use UTF-8 comma-separated text. The first table lists the 13 required headers. They may appear in any order. The extension fields in the second table are optional. Unrecognized columns are ignored with a warning. Header names are case-insensitive and trimmed. Optional values may be empty. The app preserves the difference between **zero** and **missing**. Do not type `NA`, `unknown`, `NaN`, a dash, or a formula into numeric columns—leave unknown values blank.

| Column | Type | Meaning and rules |
|---|---|---|
| `district_id` | Nonempty text | Stable district identifier, up to 200 characters. The national demo uses source P-codes. Do not reuse an ID after boundary changes without a documented reconciliation. |
| `district_name` | Nonempty text | Woreda or equivalent source administrative-unit name, up to 200 characters. Source ADM3 includes subcities and other urban units. |
| `region` | Nonempty text | Region or city-administration label used for filtering. The source's contested-area group is preserved separately and is not a regional state. |
| `product` | Nonempty text | This prototype models the exact, case-sensitive labels `Urea` and `NPS`. The parser preserves supplied text, and the engine flags unsupported products. Additional products require an explicit model configuration and validation update. |
| `season` | Integer | Four-digit Gregorian year from 1900 to 2200. One record per district, product and season. |
| `sales_qtl` | Nonnegative number or blank | Recorded completed purchases. Blank in an unobserved planning season; a true zero means observed zero purchases. |
| `unfilled_orders_qtl` | Nonnegative number or blank | Recorded demand/orders that remained unfilled. Use only reconciled quantities that do not duplicate later completed sales. Blank means unknown, not zero. |
| `stockout_days` | Integer 0–366 or blank | Days of stock unavailability during the observed season. A true zero means no reported stockout; blank means unknown. Blank in planning rows. |
| `planned_stock_qtl` | Nonnegative number or blank | Planned stock quantity for scenario comparison. It is not automatically an approved procurement allocation. |
| `preseason_orders_qtl` | Nonnegative number or blank | Order quantity actually available at the forecasting cutoff. Exclude orders recorded after that date. |
| `registered_area_ha` | Nonnegative number or blank | Area registration information available at the cutoff. It is a potential input signal, not a fertilizer recommendation. |
| `feature_as_of` | `YYYY-MM-DD` or blank | Latest availability date of the pre-season feature values in this row. Use the latest availability date across all supplied planning fields. |
| `forecast_cutoff` | `YYYY-MM-DD` or blank | Date at which this season's forecast is treated as issued. It must fall in the season year or the immediately preceding year. Pre-season features must already be available. |

## Optional planning and evaluation columns

The original 13-column format is supported. Leave unavailable values blank. The first six planning extensions are subject to the same feature date and cutoff as orders and area. Report the last two only for observed periods.

| Column | Meaning |
| --- | --- |
| `crop` | Main crop or calendar label, up to 80 characters. Multiple crop rows for one district, product and year require prior aggregation. |
| `planting_week` | Integer 1–50. First of three planting weeks. Period 1 begins 1 January. |
| `rainfall_mm` | Nonnegative precipitation accumulated over an agreed and comparable preseason window ending no later than the feature date. |
| `cultivated_area_ha` | Nonnegative cultivated area known by the cutoff. Exclude subsequent realized area. |
| `receipts_qtl` | Pipe-separated week:quantity pairs, for example `1:300\|18:700`. Use weeks 1–52 once each. Include opening inventory in week 1. Quantities must sum to `planned_stock_qtl`. Use `1:0` to document zero receipts with a zero stock plan. |
| `existing_plan_qtl` | Nonnegative demand forecast from the existing process, frozen at the cutoff. This is a benchmark and must be distinct from the available supply. |
| `planting_stockout_days` | Observed days without stock during the agreed 21-day planting window, integer 0–21. |
| `carryover_qtl` | Reconciled nonnegative season-end quantity remaining, in quintals. |

Only a known stock plan with an eligible forecast, planting start and complete receipt schedule enters weekly comparisons. The [planning notes](planning-notes.md) explain scenario assumptions and pilot matching.

## Sales, demand proxies and censoring

Sales do not automatically measure total demand. If stock was unavailable, recorded purchases can be lower than the quantity buyers wanted.

The prototype uses an explicitly limited **purchase-demand proxy**: sales plus recorded unfilled orders when available, or observed sales when there was no reported stockout. A stockout with missing unfilled orders is a censored observation: its sales are a lower-bound signal, not an observed true demand target. The engine excludes unsupported targets rather than treating missing demand as zero. This proxy does not establish agronomic need, affordability-constrained demand, or unrecorded farmer intentions.

Reconcile units, order cancellations, transfers, returns, district boundary changes, timing and duplicate orders before importing real records. Any future improvement that estimates latent demand from censored records requires a documented method and separate validation.

## Planning rows and forecast availability

Include rows for the intended next planning season with **blank sales, unfilled orders and stockout days**. These rows may contain planned stock and pre-season information available by the stated cutoff. Never populate planning outcomes with hoped-for or forecast quantities.

Historical rows with missing sales remain missing historical outcomes. A blank field does not convert a historical season into a planning season. Confirm the planning year in the application after importing.

The parser rejects cutoff dates outside the season year or immediately preceding year. This is a plausibility check, not a verification of the agricultural calendar. It warns about features dated after their cutoff and incomplete feature dates. The model engine then applies its eligibility rules.

Earlier seasonal outcomes must have been finalized and available **before the next forecast cutoff**. The current schema does not contain an outcome-availability timestamp. Therefore the backtest verifies **year ordering**, but does not fully verify point-in-time outcome availability. Before operational evaluation, inspect source-system timestamps and confirm that every historical target, lag and feature was available at the stated issuance date. Add explicit availability timestamps to an institutional integration when revisions or reporting delays matter. A date label alone does not prove the operational system actually recorded a feature or finalized an outcome on that date.

## Import limits and rejection behavior

- Maximum input: 5 MB of UTF-8 text and 50,000 nonempty data rows.
- Quoted commas, quoted newlines, escaped quotes, UTF-8 BOM, CRLF and LF are supported.
- Duplicate/missing headers, duplicate observation keys, malformed CSV, invalid numbers or invalid dates reject the complete import. No partial dataset is silently accepted.
- Negative quantities, non-finite numbers and fractional stockout days are rejected.
- Additional columns are ignored with a warning. They are not copied into normalized records.
- Long text fields and excessive column counts are bounded.

## Local handling and export

Import is performed in browser memory. The static app does not send the CSV to EABC, a model API or a database. The production hosting service still serves application assets; browser-local data handling is not a substitute for permission to use a dataset.

Forecast exports escape CSV syntax and prefix formula-like text with an apostrophe so spreadsheet software treats it as text. Numeric values stay numeric. A malicious imported string is still untrusted; interface code must render it as text.

Use **Download template** for two rows with the verified identity of Dessie Zuria, Amhara (`ETH.003.004.009`, legacy ID `ET030409`): one observed season and one planning season. Their numeric values are illustrative, not measurements of Dessie Zuria. Two rows illustrate the schema; they do not provide enough history to validate a forecasting model.

## Geographic reference and historical comparability

The national demonstration applies one documented administrative directory to every synthetic season. This makes the software demonstration consistent; it does not imply that the same boundaries, names or identifiers were used in every historical year. Reconcile splits, mergers, renamings and reporting changes before joining real historical records.

Use `geography.csv` to inspect the source identifiers, region and zone hierarchy, legacy identifier aliases and source status. Administrative matching does not validate numerical records. Imported identifiers or labels that cannot be reconciled remain unverified and must not be silently reassigned to a similarly named place.

Addis Ababa is represented by the source's 11 subcities, not a complete list of its smaller numbered woredas. Inclusion of an urban unit in the synthetic demonstration does not imply fertilizer demand or agricultural land in that unit.
