# Data sources and synthetic-data method

**Source snapshot: 25 December 2026.** The dashboard's Ethiopian station records are synthetic. No Ethiopian farm measurements, deployed ESP32 stations or operational InfluxDB/Grafana connections are represented. Foreign source observations and model estimates are retained separately as reference data.

## 1. Kenya: measured soil conditions

**Attribution:** Ouma, T.; Barthel, M.; Oluoch, K. C.; Otinga, A.; Njoroge, R.; Leitner, S.; Oduor, C.; Agredazywczuk, P.; Zhu, Y.; Tamburini, F.; Obozinski, G.; Six, J.; Harris, E. (2026). *Continuous soil microclimate and meteorological measurements from maize and potato plots in Uasin Gishu County, Kenya*. PANGAEA. [10.1594/PANGAEA.995353](https://doi.pangaea.de/10.1594/PANGAEA.995353). **CC-BY-4.0**.

This field experiment at the University of Eldoret includes 15-minute observations from March 2024 to March 2025. The downloaded table contains 64,477 rows across four crop/block combinations. Soil moisture is volumetric water content in m³/m³; soil temperature is °C. The table reports a mean depth of 0.2 m, while instrument descriptions specify sensors at 10 and 30 cm. It is not a standalone 20 cm probe series.

The simulator uses pooled soil-moisture quantiles to inform starting values and their spread. It does not import the study's fertiliser treatments, claim comparable yields, or derive irrigation thresholds from those quantiles. The separately published 672-row example is the unchanged soil-value subset for maize Block 2, 1–7 January 2025, with UTC timestamps and provenance columns added.

**Download:** <https://doi.pangaea.de/10.1594/PANGAEA.995353?format=textfile>

## 2. Kenya, Tanzania and Malawi: gridded weather estimates

**Attribution:** NASA Langley Research Center, Prediction Of Worldwide Energy Resources (POWER) project, funded through the NASA Earth Science Division. Retrieved 25 December 2026. [POWER data documentation](https://power.larc.nasa.gov/docs/faqs/data/) · [Daily API](https://power.larc.nasa.gov/docs/services/api/temporal/daily/) · [Referencing guide](https://power.larc.nasa.gov/docs/referencing/).

POWER meteorology comes from NASA assimilation models; it is not a network of farm sensors. Three query points provide contrasting reference patterns. All use the agriculture community and UTC daily dates. The full downloaded files cover 2025; the dashboard reference subset covers **1 June–31 August 2025 (92 days per location)**.

| Query point | Coordinates (latitude, longitude) | Mean air temperature, °C | Mean relative humidity, % | Mean precipitation, mm/day | Mean daily max–min temperature range, °C |
| --- | --- | ---: | ---: | ---: | ---: |
| Eldoret vicinity, Kenya | 0.57972, 35.30611 | 17.9089 | 82.9667 | 12.8584 | 8.1241 |
| Morogoro vicinity, Tanzania | -6.82, 37.66 | 21.3698 | 73.5928 | 0.7133 | 11.3042 |
| Lilongwe vicinity, Malawi | -13.98, 33.78 | 16.4658 | 67.2750 | 0.1021 | 14.2353 |

These are summaries of the downloaded reference series, not Ethiopian climate estimates. The dry-season patterns from Morogoro and Lilongwe are scenario contrasts; equal calendar months across countries do not establish equivalent growing seasons.

Parameters and API units: `T2M`, `T2M_MAX`, `T2M_MIN` (°C); `RH2M` (%); `PRECTOTCORR` (mm/day); `WS2M` (m/s); `ALLSKY_SFC_SW_DWN` (MJ/m²/day). A “wet day” in the derived summaries means precipitation of at least 1 mm/day, an analytical definition rather than an agronomic threshold.

**Reuse:** NASA's [managed open-data registry entry](https://registry.opendata.aws/nasa-power/) permits unrestricted use and requests attribution; it also lists CC-BY-4.0. The exact per-location API request URLs and returned metadata are in `research/download_manifest.json`.

## 3. How the dashboard makes synthetic records

The dashboard simulates **1 June–29 August 2026**, a fixed 90-day demonstration. Each station cycles through a foreign 92-day daily weather sequence with a station-specific offset of 11 days. A seeded generator perturbs daily rainfall by a factor of 0.85–1.15, applies temperature offsets/noise, adds a within-day temperature cycle, and distributes rain over illustrative 4–7-hour events. These transformations create new hourly records; the generated sequence is not a replay of observed Ethiopian weather.

The Kenyan pooled moisture median is 0.1963 m³/m³ (19.63% VWC). Its 10th and 90th percentiles, 0.1383 and 0.2947, inform initialization spread. Subsequent moisture changes use a deliberately simplified bucket with a **150 mm effective layer**, assumed infiltration, evaporation and drainage. The simulated 15 cm depth does not match the source's mixed-depth measurement design. Soil-temperature damping/lag, station offsets, battery readings and connectivity events are hand-set demonstration assumptions.

The **18% dry and 35% wet flags are illustrative review triggers**, not calibrated crop-stress or irrigation recommendations. Real thresholds require local soil, crop, rooting-depth and sensor-calibration information. Missing, out-of-range and stale-sensor scenarios are intentionally injected; missing observations remain distinct from measured zero.

## 4. Quality and adaptations

For the soil summaries, broad screens retain VWC in 0–1 m³/m³ and soil temperatures in −20–65°C. The source has two blank moisture values and no nonblank values outside these broad screens. These checks do not verify calibration or remove every possible outlier. Source temperatures reach 49.47°C; the maximum is disclosed, not treated as a validated agronomic limit.

The table contains **320 repeated timestamp/crop/block groups** (743 rows, 423 extra rows), including both identical and differing records. Summaries describe pooled source rows and preserve that limitation. The 672-row published example has no repeated timestamps. Rainfall and pressure from this field table are not used to fit the simulator: shared weather records repeat across plots, so summing all rows would overcount rainfall. Weather simulation instead uses the separately downloaded POWER series.

The soil summary, quality report, reference weather CSV and field example document the transformations. No source author, university or agency is presented as a project partner or endorser. No transfer validation, farmer trial, forecast accuracy or agricultural benefit is claimed.

## Reproduction

From the project root, run:

```bash
python research/fetch_sources.py
python research/summarize_sources.py
```

The first script retrieves the documented public files. The second selects the 92-day weather subset, computes descriptive summaries, and writes the field example and quality report. POWER data can be revised upstream; the committed compact reference data preserve this project's snapshot. Change the retrieval-date constant when deliberately refreshing the snapshot.
