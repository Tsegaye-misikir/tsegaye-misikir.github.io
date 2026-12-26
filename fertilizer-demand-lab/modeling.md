# Forecasting methodology

## Scope and interpretation

This is an independent, functioning software prototype for district fertilizer purchase-demand analysis. It is not an EABC service, an agronomic recommendation system, evidence of field validation, or a prediction about actual Ethiopian districts. The administrative names and identifiers are source-based; all fertilizer observations, planning signals and derived predictions in the initial dataset are synthetic. All quantities are in quintals (qtl); one quintal is 100 kg. Registered area is in hectares.

The engine uses no external dependencies, network requests, or external model services. It runs the same JavaScript in a browser and in Node. Results are deterministic for the same input and options, and input records are not mutated.

## What the target measures

Historical sales are observed transactions. They can understate purchases that customers would have made with sufficient supply.

The usable target is a purchase-demand proxy:

| Historical observation | Target treatment |
| --- | --- |
| Sales and recorded unfilled orders are both present | Sales plus recorded unfilled orders, including an explicitly recorded zero |
| Sales present, unfilled orders missing, explicitly zero stockout days | Sales |
| Positive stockout days and missing unfilled orders | Censored; exclude from fitting and scoring |
| Missing sales | Unavailable; exclude from fitting and scoring |
| Missing stockout status and missing unfilled orders | Unavailable; absence of stockouts is not assumed |

A zero sale with zero reported stockout days remains a genuine zero target. Blank quantities are never converted to zero. A censored sale remains visible in the historical sales series, but its demand target is null. The forecast may consequently show a latest sales observation and a latest usable demand observation from different years; their respective year fields identify this.

Even sales plus unfilled orders is not unconstrained demand. It may miss unrecorded requests, customers deterred by price or access, order cancellations, and reporting errors. The prototype does not estimate nutrient needs or fertilizer application rates.

## Accepted records and exclusion rules

The record schema is specified in IMPLEMENTATION_CONTRACT.md and DATA_DICTIONARY.md. Each district/product/season tuple must be unique. All members of a duplicate group are excluded rather than selecting an arbitrary first or last value. Grouping uses JSON-encoded tuples, so delimiters in imported identifiers cannot merge series.

District identifier, display name, region, and product must be non-empty text. Products are Urea or NPS. Seasons are integer years from 1900 through 2200. Quantities and area must be finite, nonnegative, and no greater than one trillion; stockout days must be an integer between zero and 366. Numeric decimal strings are accepted, whereas malformed, hexadecimal, Boolean, negative, and nonfinite values are rejected. These upper limits are software guardrails, not estimates of agricultural capacity.

Structural and numeric failures exclude the row. Invalid or missing feature dates instead exclude its planning features while preserving an otherwise valid historical outcome. An explicitly supplied malformed or inconsistent decision cutoff retains the row but withholds its prediction; it is also excluded from ridge fitting. A rejected planning cutoff is never replaced by an invented planning row. Issue row numbers are one-based positions in the record array, not physical CSV line numbers. Records after the requested forecast season are ignored and separately counted.

Forecast-season sales, unfilled orders, and stockout days are ignored. Planning outcomes therefore cannot enter training, scoring, historical lags, or future feature transformations.

## Dated information and feature availability

The dated group covers preseason orders, registered and cultivated area, rainfall, crop, planting week, scheduled receipts, existing plan and planned stock. Features require valid calendar dates in YYYY-MM-DD form, with feature_as_of on or before forecast_cutoff. The cutoff year must equal the season or immediately preceding year. Missing, malformed, or late feature dates make the whole planning group unavailable. An explicit cutoff outside the permitted years, or with an impossible calendar date, also withholds the prediction.

The supplied cutoff is the declared decision date. The analysis explicitly assumes that every earlier season's outcomes were finalized and available before the next decision cutoff. Outcome-availability timestamps are not in the record schema, so this is chronological, year-ordered validation rather than a complete point-in-time reconstruction. This software cannot establish that an imported timestamp is truthful or that a historical season had finished before data extraction. Real deployment must verify the local crop calendar, reporting lag, data provenance, and availability of every field at each decision date. In particular, a preceding-year December cutoff is valid only if that year's outcomes were already finalized.

The fitted regression and boosted trees can use preseason orders, registered and cultivated area, rainfall and planting week. Crop names group the calendar summaries. Planned stock is a supply decision used for scenarios and comparisons; it never predicts demand. Current-season sales, current-season unfilled orders, and current-season stockout days never enter the feature vector. Lagged targets use strictly earlier seasons and exclude censored or missing targets.

The engine never carries last year's planning attributes forward as if they were current. If a planning row is absent, its current orders and area are unavailable. Imputation and scaling are fitted on each training fold only.

## Five forecasting methods

### Previous season

Use the previous calendar season's usable target for the same district and product. If it is missing or censored, use the latest earlier trusted target and disclose the fallback.

### Three-season mean

Average usable targets in the three calendar seasons preceding prediction. Missing and censored years are excluded from both the sum and denominator. Fewer than three observations produce a flagged partial mean. If the entire three-year window is unavailable, use the latest earlier usable target and disclose the fallback.

### Pooled ridge regression

Fit one pooled regression across all eligible district/product observations in the selected scope. The response is log(1 + purchase-demand proxy). Continuous inputs are:

1. Log of one plus the exact previous-season usable demand target.
2. Log of one plus the usable mean in the previous three calendar seasons.
3. Log of one plus dated preseason orders.
4. Log of one plus dated registered area.
5. The season year.
6. Preseason rainfall in millimetres.
7. Log of one plus dated cultivated area.
8. The planting start week.

The design also includes an intercept, an NPS product indicator, and a separate missingness indicator for each of the eight inputs. Missing continuous values use the training-fold median. An entirely unavailable training column uses zero after transformation, together with its missingness indicator. Continuous inputs are standardized using training-fold means and population standard deviations; a constant column uses scale one.

The fitted objective is the sum of squared errors in the transformed target plus three times the sum of squared non-intercept coefficients. The intercept is not penalized. This regularization value is fixed in advance; it is not tuned against the final holdout. The small linear system is solved with partial pivoting.

Prediction back-transforms the fitted log value using exp(value) minus one. There is no log-scale bias correction: this is a conditional point prediction, not a claim that the back-transformed value equals the arithmetic conditional expectation.

A fit requires at least 24 trusted targets across at least two earlier seasons. Otherwise it uses the three-season-mean fallback. The effective method is reported separately from the requested method. A successful fit is not automatically preferred to a baseline.

### Gradient boosting

The boosted regressor fits the log-transformed purchase proxy using the same eight inputs and the product indicator. Each forward fold learns up to 32 quantile thresholds per feature on training rows only. Missing values use the first bin. Starting at the mean log target, 48 depth-two trees fit successive residuals by squared-error reduction with at least five examples per leaf and a learning rate of 0.16. It uses the same training-size fallback as ridge. These are fixed demonstration settings.

### Hierarchical growth

For each product, use district pairs with eligible outcomes in both immediately preceding seasons. Compute the ratio of total recent volume to prior volume at product, regional and zone levels. Start at a growth factor of one. At each level with a positive denominator, combine its ratio with its parent growth factor using weights n/(n+8) and 8/(n+8), where n counts matched series. Unverified zones skip the zone adjustment. Multiply the prior district target by the resulting factor and apply the common bounds. No usable growth evidence or no prior district target triggers the mean fallback. Higher-level forecasts are sums of the bounded district forecasts, including any fallbacks. Coherence holds within a fitted scope. Changing filters fits a new hierarchy.

### No district history

If a method has no usable district history, the fallback is the median usable target among other observations of the same product in the latest earlier season. There is no cross-product fallback. If no earlier same-product targets exist, the forecast is null. All these fallbacks are explicit in the result.

### Bounds

Every point forecast is constrained to be nonnegative and at most three times the larger of:

- The largest earlier trusted target for that district/product.
- The 95th percentile of earlier trusted targets for that product in the current analysis scope.

The cap has a floor of one quintal to keep a finite bound in all-zero or empty data. Caps are computed independently within each historical fold. They limit point extrapolation; they are neither physical capacity estimates nor calibrated agronomic constraints. Upper predictive-band bounds are not clipped by this cap, so an uncertain range can extend above the capped point forecast.

## Chronological validation and model selection

Observed seasons are seasons before the requested forecast year with at least one recorded sales value. The most recent observed season is reserved as the final holdout, even when some of its demand targets are censored.

For the demonstration:

| Prediction season | Earlier seasons available for training | Role |
| --- | --- | --- |
| 2023 | 2022 | Initial forward fold and error calibration |
| 2024 | 2022–2023 | Model selection |
| 2025 | 2022–2024 | Model selection |
| 2026 | 2022–2025 | Final independent holdout |
| 2027 | 2022–2026 | Future forecast after refitting |

Every historical prediction rebuilds the regression, imputation, standardization, fallback pools, and caps using earlier seasons. Within each training row, lag features use seasons earlier than that row. Current validation outcomes are used only after predictions have been made.

Auto selection ranks models by pooled WAPE on validation seasons before the holdout that have at least two earlier observed seasons. A model needs at least eight valid selection pairs and a positive total actual demand to participate in selection. Ties use the listed baseline-first order. If there is insufficient selection evidence, auto defaults to Previous season. Manual selection leaves all comparison results available.

After selection and independent evaluation, the selected method is refitted on all eligible history, including the final holdout season, for the future forecast. This refitting is appropriate for deployment and does not change the previously computed evaluation results.

## Metrics and sample counts

- WAPE is 100 times total absolute error divided by total actual demand.
- MAE is total absolute error divided by the number of valid prediction/actual pairs.
- Bias is 100 times total prediction minus actual divided by total actual demand. Positive values mean overprediction.
- Coverage is the percentage of final-holdout actuals inside their available predictive bands.

The models array's n counts valid final-holdout pairs. selectionN counts valid model-selection pairs. bandN counts final-holdout pairs with calibrated bands; coverage uses bandN, not n, as its denominator.

All percentage metrics are percentage points: 12.5 means 12.5 percent. Metrics with no pairs are null. If total actual demand is zero, WAPE and percentage bias are null even when MAE is genuinely zero. Censored or missing targets never contribute invented actuals, denominators, or errors.

## Empirical predictive bands

Bands summarize earlier out-of-time absolute prediction errors, pooled by product, requested method, and effective fallback method. They are not parameter confidence intervals and have no guaranteed coverage.

At least 12 matching earlier-fold errors are required. Sort the errors and take the element at one-based rank ceiling(0.80 times (n + 1)), limited to n. The interval is the point forecast plus or minus that error magnitude, with the lower bound constrained to zero. The upper bound is not capped: large uncertainty remains visible. This construction targets a descriptive 80 percent predictive range; chronological dependence, changes in demand, repeated districts, sparse data, pooled heterogeneity, and point-forecast caps can all affect realized coverage.

All predictions in a season receive bands before that season's errors are added to calibration. Thus 2026 outcome changes cannot change 2026 bands. Once 2026 has been observed, its errors can legitimately contribute to the 2027 forecast bands.

Fallback errors are kept separate from fitted-regression errors. If the relevant pool is too small, both bounds are null and bandAvailable is false. Region or product filtering recomputes the entire analysis, so a narrower scope can lose sufficient fitting or calibration samples.

Individual district ranges cannot be summed into a calibrated portfolio range: shared errors and correlations are not modeled. Supply scenarios and stock gaps are planning calculations, not evaluated outcome effects.

## Explanation fields

The district drawer reconstructs the point forecast from additive terms. Ridge uses an intercept and coefficient contributions including missingness indicators. Boosting attributes the change in fitted residual mean between each parent and child to the split feature, scaled by the learning rate. Its base includes the root means. The two models use log(1 + quantity), so apply exp(sum) minus one after adding contributions. The hierarchical model shows the quantity contributed by the previous target and each successive growth adjustment. The baselines show the exact observations and weights. Bound corrections appear when applicable. These are model-specific arithmetic decompositions and cannot establish causation.


The drivers list displays observed or unavailable lag and planning signals with their units and date caveats. These are input summaries, not causal effects, SHAP values, or attributed contributions. The model may use training-only imputation internally; the display retains null for an unavailable original signal.

Additional forecast fields identify the effective model, training-target count, band error count, last-sales and last-demand years, feature date, decision cutoff, and extrapolation cap.

## Demonstration dataset

`makeDemoData` returns 13,800 deterministic rows: 1,150 source-based woreda/administrative-unit identities, two products, five synthetic observed seasons (2022–2026), and 2027 planning rows. Coverage includes all 12 regional states and both city administrations, while the source's contested-area grouping remains separate. The directory combines 1,148 entries in the current COD-AB gazetteer with two explicitly documented unmapped units reconciled using OCHA/CSA population metadata. See `geography-notes.md` for sources, dates, aliases and limitations.

Synthetic demand, supply shortfalls, area and dated orders are generated from bounded deterministic functions keyed to the place identifier, not from real agricultural records. Neither the level nor the ordering of simulated quantities conveys local agricultural conditions. The same reference geography is applied across synthetic seasons; real historical records would require a boundary and identifier crosswalk. Source ADM3 units include urban units and Addis Ababa subcities, and synthetic positive quantities in those units are not evidence of fertilizer need.

The dataset deliberately contains four censored observations, one missing outcome, one reported zero, and three late-dated feature groups. The zero-purchase example also has zero orders and zero planned stock. Features are dated December 1 and decision cutoffs December 20 of the preceding year; late-feature examples use December 25. Thus the 2027 planning inputs use December 2026 dates. Future planning outcomes are always null. There are no intentionally malformed or duplicated demonstration rows.

Synthetic evaluation results establish that the code runs; they establish no accuracy, business value, pilot readiness, customer traction, or operational improvement on EABC data.

## Verification

Run the engine suite with:

~~~sh
node --test planning.test.mjs
~~~

The suite checks forward validation and holdout isolation, target leakage, model reconstructions, hierarchical totals, mapping coverage, CSV handling, weekly stock reconciliation, constrained allocations, pilot eligibility, questions and bilingual briefs. See [planning calculations](planning-notes.md) for operational assumptions.

Before a real pilot, validate data definitions and dates with domain counterparts, assess censoring and unrecorded demand, establish data-use rights, compare against operational planning baselines, confirm a season-aligned evaluation design, and monitor drift and errors prospectively.
