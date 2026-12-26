# Fertilizer Demand Lab | Planning calculations

The public build is an independent research prototype. The built-in quantities, crops, calendar weeks, rainfall and pilot measures are synthetic, including in urban areas. No EABC operational records are included. Obtain authorization and verify local inputs before using an imported file. A browser-local tool cannot enforce institutional permissions or prove the validity of a record.

## Reading the map

Select a region, then a zone and then a local unit. The area list gives the same values as the shapes and remains available for entries without boundaries. Drill-down keeps a single forecast fit fixed. Changing the global filters refits models, so filtered estimates may differ from a subset of the national fit. The scope line identifies the active geography, product and model.

For each district and product with known stock S and forecast F, the shortage is max(F − S, 0) and the excess is max(S − F, 0). The two amounts are summed separately. The map shows the sum of shortages divided by paired forecast volume or excess divided by paired stock. The weekly layer divides outstanding demand by the seasonal forecast of scheduled series. The list is ordered by volume. A missing denominator with no eligible pairs gives no data. A zero numerator with eligible zero volume is displayed as zero.

### Map provenance and coverage

Administrative names come from the [gazetteer notes](geography-notes.md). Boundary outlines are adapted from CSA and regional BoFED data distributed through [OCHA FISS on HDX](https://data.humdata.org/dataset/cod-ab-eth) under [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). The boundaries and names shown and the designations used do not imply official endorsement or acceptance by the United Nations. Reference to contested areas is understood within the context of the Pretoria Agreement (Article 10, 2022).

The plotting paths were selected from this repository's EpiWatch directory and boundary assets at commit 227e003514fbda79e338d5b5cef9a25d0b9afcfd. The NutriWatch Amhara map crosswalk supplied the reference codes for its local display codes. Geometry was joined to the fertilizer directory using identifiers, with a local name check. Regional and zone shapes use their own level. Seven Amhara town views that appear as zones in the other dashboard are kept here only at their gazetteer level. No health data are included. The file contains simplified SVG drawing paths and cannot be used for distance, routing or land area measurement.

All 15 national reference groups are represented, including the separate contested grouping. Verified matches cover 104 of 107 zones and 1,119 of 1,150 ADM3 entries. The remaining three zones and 31 local entries remain in the lists and aggregates. The two documented unmapped entries in the gazetteer form part of those 31. Do not infer missing demand from a missing outline.

## Weekly demand and receipts

The 52 planning periods begin on 1 January, with any remaining days included in period 52. These are Gregorian planning weeks. Supply includes opening inventory in week 1 and the dated planned receipts thereafter. Every receipt schedule must reconcile to the stock plan. The 3-week planting period starts between weeks 1 and 50. The illustrative purchase profile assigns 10% in the preceding week and 45%, 30%, 15% in planting weeks 1, 2 and 3. When planting starts in week 1, the first 10% is included there.

A weekly balance equals cumulative receipts less cumulative demand. A negative balance becomes a backlog and the first such week is flagged. Later deliveries can clear the backlog. This assumes backorders persist and ignores substitution, losses and transfers. The brief lists up to five current alerts and three examples of new gaps expected in the following two weeks within the season. Weekly briefs are generated on demand when data, filters or week change. They are never automatically sent.

## Review priority

The 0–100 score is a transparent triage rule. Its weights and the 30% band warning are illustrative analyst choices. They require calibration with planners. Missing stock or missing forecasts prevent a score.

| Component | Points | Calculation |
| --- | ---: | --- |
| Shortage | 45 | Fraction of seasonal forecast left uncovered. Zero for zero demand. |
| Urgency | 30 | Full weight for a current backlog, falling linearly to zero eight weeks before a projected gap. When only a planting date and seasonal gap are available, distance to planting is the proxy. |
| Uncertainty | 15 | Twice the upper band radius divided by max(1, forecast), capped at one. A missing band receives full weight. |
| Data checks | 10 | 0.15 for each missing order, cultivated area, rainfall or planting week, plus 0.20 for an absent schedule, 0.25 for model flags and 0.25 for unverified geography. Cap the combined fraction at one. |

Greater uncertainty raises the need for review. Review the record before allocating. A score is neither a stockout probability nor an instruction to dispatch.

## Allocation

Allocate a fixed **additional** supply B of one product. For gaps gᵢ and priority scores sᵢ, define proportional shares pᵢ = gᵢ × min(1, B / Σg). With no gaps all allocations are zero. For a chosen guarantee h between zero and one, minimize Σ sᵢ(gᵢ − xᵢ)/100 subject to h pᵢ ≤ xᵢ ≤ gᵢ and Σ xᵢ ≤ B.

The linear objective permits an exact greedy solution. Assign the guaranteed amounts, then allocate in decreasing score order until either the budget or all gaps are exhausted. Moving any free unit from a lower to a higher score with a remaining gap can only improve the objective. Ties favour larger gaps then the district/product key. Unused quantities remain in reserve. Values are divisible. Minimum truckloads, transport costs, route availability, lead times and constraints across products are outside the model. The proportional comparator uses the same stock budget. An allocation does not rewrite a receipt schedule.

## Local questions and pilot evidence

### Ask Fertilizer AI

Ask in English, Amharic or a mixture of both. Auto chooses the reply language from the script in the current message. Use English or አማርኛ to change the reply language without changing the calculation. Follow-ups can replace a place, crop, product, grouping, quantity, metric or time period. The dashboard retains up to six turns in memory. New conversation, a change of planning week, a refit or a page reload clears the conversation. Check the interpreted scope and output units after each question.

The browser loads a compact bilingual neural tagger on the first question. Character n-grams of lengths 2–4, token identity and adjacent words feed a 64-unit hidden layer with 39 output labels. The browser uses quantized weights. The hand-annotated examples in `training/` are only used during training. A separate entity linker resolves place names, administrative identifiers, crops and products. A typed interpreter composes the predicted roles into calculations over the active records. User text is never executed. The assistant makes no external inference calls and needs no API key. Use only records you are authorized to process. The public demo provides no institutional identity or access management.

The assistant can calculate seasonal forecasts, gross gaps, surplus, scheduled deliveries, weekly demand and backlog, coverage, first shortage dates, priority components, crops, orders, rainfall, area, uncertainty, data review flags, model WAPE and allocation scenarios. Risk and weekly results default to the planning week. An explicit week overrides it. For a follow-up, relative weeks start from the last requested week. A single-product allocation uses an additional supply in quintals with a 30% proportional guarantee. For model evaluation, change dashboard filters first so all models share the same fit and holdout scope. Export answer includes all eligible groups behind the displayed ranking. Supporting records supplies the underlying series or holdout pairs.

The names in `place-labels.js` use the portfolio's administrative directory and selected spelling variants. Matching uses administrative identifiers or names within a parent area. The alias list covers the region and zone labels and 448 of 1,150 district-level units. For other names, use the English spelling in the filters or an exact P-code. Local spellings and translations need expert review.

This is a domain-specific semantic parser with a small training set. It can miss unfamiliar words, place names, negation and complex combinations. Its confidence scores have not been calibrated on independent planner questions. Check the displayed formula and supporting records. The tests measure functional behavior on selected inputs. They do not estimate general language accuracy or field impact.

### Pilot evidence

Pilot and control regions must differ. The two-year panel retains only district–product series with complete model estimates, actual purchase proxies, existing-process forecasts, planting stockout days and carryover in both the holdout and preceding year. The automatic model may have been selected using the earlier period. Only the final holdout is independent of automatic model selection. WAPE uses total absolute error divided by actual volume, with no estimate when total volume is zero. Planting stockout days and carryover are means per matched series. Net change is the change in the pilot region less the change in the control. WAPE changes use percentage points.

The comparison is observational. Only one set of operational outcomes is recorded per series. No realized outcome is imputed for a counterfactual policy. A credible prospective pilot needs preregistered treatment dates, logged use of recommendations, a stable comparison process, consistent calendar definitions, multiple pre-periods for trend checks and uncertainty estimates.

## Reproduction

Serve this folder over HTTP and open index.html. Run `node --test planning.test.mjs` with Node.js 22.7 or later. The tests use local assets only. The synthetic model summary is in `validation-summary.json`.

To rebuild the bilingual classifier, install NumPy, SciPy and scikit-learn, then run `cd training && OPENBLAS_NUM_THREADS=1 python fit.py`. The script writes `language-weights.js`. Run the tests again after any model change.
