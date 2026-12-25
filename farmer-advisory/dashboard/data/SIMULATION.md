# Simulation and interpretation

## Scope

The dashboard contains **12,960 hourly slots**: six fictional stations, 90 days and 24 hours per day. Its fixed window is **1 June 2026 00:00 UTC through 29 August 2026 23:00 UTC**. The displayed simulation clock does not advance with the current date. Every Ethiopian station record is synthetic, including battery values and quality events.

District names and administrative codes are selected from OCHA FISS / CSA / regional BoFED's Ethiopia COD-AB reference distributed through [HDX](https://data.humdata.org/dataset/cod-ab-eth), December 2026 distribution, under [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). Only names and identifiers are adapted. The station names, farm contexts, crops and soil types are demonstration choices; they do not establish installed stations, participating farmers or local crop/soil suitability.

## What comes from the reference data

The three NASA POWER profiles contain 92 daily records each from June–August 2025. Daily air-temperature means and ranges, humidity and rainfall supply the weather patterns. Each station cycles through one of these profiles with a different offset; seeded perturbations and hourly disaggregation create new records.

The Kenyan PANGAEA soil-moisture median and 10th/90th percentiles inform initial moisture and its spread. Soil temperature uses an assumed delayed, damped response to air temperature. The Kenyan soil-temperature series is provided as an inspectable foreign example; the generator does not fit its thermal response to it.

Source dates, units, licences, repeated-record limitations and the difference between field observations and gridded meteorological estimates are documented in [DATA_SOURCES.md](DATA_SOURCES.md).

## Generated relationships

A seeded pseudo-random generator makes each default run reproducible. Rainfall is distributed across illustrative rain events. Day/night air temperature and relative humidity covary; soil temperature has a smaller and delayed daily response. A simple soil-water bucket increases moisture after rainfall, then applies assumed evaporation and drainage. The effective 150 mm soil layer, infiltration factors, retention settings, 15 cm sensor depth, battery behaviour and sensor noise are explicit design assumptions, not estimated Ethiopian parameters.

The six stations include examples of recent valid data, low moisture, a sensor fault, low battery, a communication outage and sparse recent observations. These scenarios demonstrate software behaviour and do not characterize conditions in the named districts.

## Quality and aggregation

Each hourly record has a quality flag: `ok`, `missing`, `stale` or `sensor_fault`. Missing/outage readings use null values. A physically implausible sensor example retains its raw value and flag in the CSV, while the entire flagged transmission is excluded from valid-reading charts and summaries. This conservative whole-transmission rule is deliberate; it is not a production sensor-specific validation policy.

Completeness is the number of usable transmissions divided by the expected station-hour slots in the selected period. The last usable value is shown with its timestamp and age. It is marked stale when older than six hours relative to the simulation clock.

Daily temperature, humidity, moisture and battery summaries are arithmetic means of valid hourly readings. Rainfall is the sum of valid hourly amounts, with incomplete coverage disclosed; an entirely missing period is unavailable, not zero. Across multiple stations, the engine returns the mean of station rainfall totals, never a spatial sum of millimetres. The dashboard itself presents one selected station at a time.

## Bilingual observation rules

English and Amharic messages are fixed templates driven by the same rule code. The sequence checks usable data, staleness, recent completeness, the latest sensor fault and battery status before soil-moisture review triggers. At least 18 usable readings in the last 24 simulation hours are required for a soil-condition message. Moisture review uses the mean of the last six usable readings.

The **18% and 35% VWC triggers** and **3.45 V battery flag** are demonstration settings. They are not crop-specific stress thresholds or irrigation instructions. The messages explain observations and request local interpretation. Translations and content require review by intended users and agronomy specialists before field use. No language model, automatic irrigation, fertilizer prescription or trained-model performance claim is included.

## What-if explorer

The 48-hour explorer starts from the latest usable synthetic soil-moisture value. Its baseline repeats the mean weather at each hour of the day from the last seven simulated days. Sliders change rainfall and air temperature while keeping the same simple bucket assumptions. Missing, stale, faulty or insufficient recent data can make a scenario unavailable.

The baseline and adjusted values have future simulation timestamps and never modify the history. A zero-change scenario matches its baseline. The explorer gives no weather probability, calibrated forecast interval, recommended irrigation volume or predicted yield. It is a sensitivity demonstration.

## Validation

Run `npm test` from the repository root. Tests check reproducibility, numerical source influence, physical bounds on accepted rows, date filtering, expected-hour denominators, missing-versus-zero rainfall, spatial aggregation, quality precedence, bilingual rule parity, scenario isolation and CSV integrity.

The tests establish software behaviour on synthetic examples. They do not validate sensor calibration, climate transfer, crop responses or field effectiveness.
