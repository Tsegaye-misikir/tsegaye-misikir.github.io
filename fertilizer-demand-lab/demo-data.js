/*
 * Real administrative names and P-codes; entirely simulated fertilizer records.
 * No numerical value represents an EABC transaction, measured local demand,
 * cultivated area, available stock, or observed woreda performance.
 */
import { GEOGRAPHY_META, REGIONS, WOREDAS } from './geography.js';

const PRODUCTS = ['Urea', 'NPS'];
const HISTORY_SEASONS = [2022, 2023, 2024, 2025, 2026];
const FORECAST_SEASON = 2027;

function round(value) {
  return Math.round(value * 10) / 10;
}

// Stable, bounded demonstration profiles, not a geographic productivity model.
function profileSeed(pcode) {
  let value = 2166136261;
  for (const character of pcode) value = (Math.imul(value, 31) + character.charCodeAt(0)) >>> 0;
  return value;
}

export function makeDemoData() {
  const records = [];
  const administrativeUnits = WOREDAS.slice().sort((a, b) => a.pcode.localeCompare(b.pcode));
  const exampleIds = administrativeUnits.slice(0, 15).map(unit => unit.pcode);
  for (const unit of administrativeUnits) {
    const seed = profileSeed(unit.pcode);
    const phase = (seed % 997) / 79;
    for (let productIndex = 0; productIndex < PRODUCTS.length; productIndex += 1) {
      for (let season = 2022; season <= FORECAST_SEASON; season += 1) {
        const yearIndex = season - 2022;
        const area = (400 + seed % 9601) *
          (1 + 0.022 * yearIndex + 0.018 * Math.sin(phase + yearIndex));
        const intensity = productIndex === 0 ? 0.20 : 0.27;
        const market = 1 + 0.045 * yearIndex + 0.006 * (seed % 4) * yearIndex;
        const variation = 1 + 0.045 * Math.sin(phase * 1.7 + yearIndex * 0.8 + productIndex);
        const latentPurchases = round(area * intensity * market * variation);
        let orders = round(latentPurchases *
          (0.62 + 0.025 * Math.cos(phase * 0.7) + 0.012 * productIndex) +
          11 * Math.sin(yearIndex + phase));
        const shortage = (seed + yearIndex * 2 + productIndex) % 11 === 0;
        let stockoutDays = shortage ? 6 + (seed + yearIndex) % 15 : 0;
        let sales = shortage ? round(latentPurchases * (0.77 + 0.025 * Math.cos(phase))) : latentPurchases;
        let unfilled = shortage ? round(latentPurchases - sales) : (seed + yearIndex) % 3 === 0 ? 0 : null;
        let plannedStock = shortage ? sales : round(latentPurchases *
          (1.07 + 0.06 * Math.sin(phase + yearIndex + productIndex)));

        // A small fixed set of software-verification cases, not local findings.
        const censored =
          (unit.pcode === exampleIds[2] && productIndex === 0 && season === 2025) ||
          (unit.pcode === exampleIds[8] && productIndex === 1 && season === 2026) ||
          (unit.pcode === exampleIds[12] && productIndex === 0 && season === 2023) ||
          (unit.pcode === exampleIds[4] && productIndex === 1 && season === 2024);
        if (censored) {
          stockoutDays = 14;
          sales = round(latentPurchases * 0.79);
          unfilled = null;
          plannedStock = sales;
        }
        // A simulated reported zero is distinct from an unavailable outcome.
        if (unit.pcode === exampleIds[14] && productIndex === 0 && season === 2022) {
          orders = 0;
          sales = 0;
          unfilled = 0;
          stockoutDays = 0;
          plannedStock = 0;
        }
        if (unit.pcode === exampleIds[9] && productIndex === 1 && season === 2023) {
          sales = null;
          unfilled = null;
          stockoutDays = null;
        }
        if (season === FORECAST_SEASON) {
          sales = null;
          unfilled = null;
          stockoutDays = null;
          plannedStock = round(latentPurchases * (0.91 + 0.10 * Math.sin(phase + productIndex)));
        }
        const lateFeatures =
          (unit.pcode === exampleIds[3] && productIndex === 1 && season === 2024) ||
          (unit.pcode === exampleIds[10] && productIndex === 0 && season === 2026) ||
          (unit.pcode === exampleIds[6] && productIndex === 1 && season === 2027);
        const missingSignals = unit.pcode === exampleIds[1] && productIndex === 0 && season === 2023;
        const plantingWeek=13+(seed%17)+yearIndex%2;
        const first=round(plannedStock*(.35+.03*(seed%13)));
        const second=round(plannedStock-first);
        const arrival=plantingWeek+(seed%5)-2;
        const observed=sales!=null && season<FORECAST_SEASON;
        records.push({
          crop:['Teff','Maize','Wheat','Sorghum','Barley'][seed%5],
          planting_week:plantingWeek, rainfall_mm:round(40+seed%137+12*Math.cos(phase+yearIndex)),
          cultivated_area_ha:round(area*(.78+.015*(seed%12))),
          receipts_qtl:(plantingWeek-4)+':'+first+'|'+arrival+':'+second,
          existing_plan_qtl:observed?round(area*intensity*(1+.04*yearIndex+.09*Math.cos(phase+yearIndex))):null,
          planting_stockout_days:observed?Math.min(21,Math.round(stockoutDays*.7)+(arrival>plantingWeek&&first<.6*latentPurchases?2:0)):null,
          carryover_qtl:observed?round(Math.max(0,plannedStock-sales)):null,
          district_id: unit.pcode,
          district_name: unit.name,
          region: unit.regionName,
          product: PRODUCTS[productIndex],
          season: season,
          sales_qtl: sales,
          unfilled_orders_qtl: unfilled,
          stockout_days: stockoutDays,
          planned_stock_qtl: plannedStock,
          preseason_orders_qtl: missingSignals ? null : Math.max(0, orders),
          registered_area_ha: missingSignals ? null : round(area),
          feature_as_of: (season - 1) + (lateFeatures ? '-12-25' : '-12-01'),
          forecast_cutoff: (season - 1) + '-12-20'
        });
      }
    }
  }
  return {
    records: records,
    metadata: {
      synthetic: true,
      realAdministrativeNames: true,
      forecastSeason: FORECAST_SEASON,
      historySeasons: HISTORY_SEASONS.slice(),
      districtCount: administrativeUnits.length,
      administrativeUnitCount: administrativeUnits.length,
      regionalStateCount: REGIONS.filter(region => region.type === 'region').length,
      cityAdministrationCount: REGIONS.filter(region => region.type === 'city_administration').length,
      sourceGroupCount: REGIONS.length,
      products: PRODUCTS.slice(),
      unit: 'qtl',
      label: 'Real administrative names · synthetic fertilizer records',
      description: 'Source-listed administrative units with deterministic simulated sales, unfilled orders, stock and dated planning signals. These numbers do not describe actual local demand, agricultural activity, EABC records or field impact.',
      historicalGeographyPolicy: 'All simulated seasons use the same reference gazetteer. They do not reconstruct the administrative boundaries or region assignments that existed in each historical year.',
      geography: GEOGRAPHY_META,
      qualityExamples: {
        censoredHistoricalRows: 4,
        missingHistoricalOutcomes: 1,
        lateFeatureRows: 3,
        legitimateZeroOutcomes: 1
      }
    }
  };
}
