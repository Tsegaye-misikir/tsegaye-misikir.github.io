/*
 * Deterministic fictional records for software demonstration.
 * No record represents an actual Ethiopian district or EABC transaction.
 */

function round(value) {
  return Math.round(value * 10) / 10;
}

export function makeDemoData() {
  const records = [];
  const products = ['Urea', 'NPS'];
  const regions = ['Oromia', 'Amhara', 'Sidama'];
  for (let district = 0; district < 15; district += 1) {
    for (let productIndex = 0; productIndex < products.length; productIndex += 1) {
      for (let season = 2022; season <= 2027; season += 1) {
        const yearIndex = season - 2022;
        const area = (3800 + 630 * district + (district * 97 % 700)) *
          (1 + 0.022 * yearIndex + 0.018 * Math.sin(district + yearIndex));
        const intensity = productIndex === 0 ? 0.20 : 0.27;
        const market = 1 + 0.045 * yearIndex + 0.006 * (district % 4) * yearIndex;
        const variation = 1 + 0.045 * Math.sin(district * 1.7 + yearIndex * 0.8 + productIndex);
        const latentPurchases = round(area * intensity * market * variation);
        let orders = round(latentPurchases *
          (0.62 + 0.025 * Math.cos(district * 0.7) + 0.012 * productIndex) +
          11 * Math.sin(yearIndex + district));
        const shortage = (district * 3 + yearIndex * 2 + productIndex) % 11 === 0;
        let stockoutDays = shortage ? 6 + (district + yearIndex) % 15 : 0;
        let sales = shortage ? round(latentPurchases * (0.77 + 0.025 * Math.cos(district))) : latentPurchases;
        let unfilled = shortage ? round(latentPurchases - sales) : (district + yearIndex) % 3 === 0 ? 0 : null;
        let plannedStock = shortage ? sales : round(latentPurchases *
          (1.07 + 0.06 * Math.sin(district + yearIndex + productIndex)));

        // Four censored historical observations: the unfilled quantity is unknown.
        const censored =
          (district === 2 && productIndex === 0 && season === 2025) ||
          (district === 8 && productIndex === 1 && season === 2026) ||
          (district === 12 && productIndex === 0 && season === 2023) ||
          (district === 4 && productIndex === 1 && season === 2024);
        if (censored) {
          stockoutDays = 14;
          sales = round(latentPurchases * 0.79);
          unfilled = null;
          plannedStock = sales;
        }
        // A genuine reported zero is distinct from an unavailable outcome.
        if (district === 14 && productIndex === 0 && season === 2022) {
          orders = 0;
          sales = 0;
          unfilled = 0;
          stockoutDays = 0;
          plannedStock = 0;
        }
        if (district === 9 && productIndex === 1 && season === 2023) {
          sales = null;
          unfilled = null;
          stockoutDays = null;
        }
        if (season === 2027) {
          sales = null;
          unfilled = null;
          stockoutDays = null;
          plannedStock = round(latentPurchases * (0.91 + 0.10 * Math.sin(district + productIndex)));
        }
        const lateFeatures =
          (district === 3 && productIndex === 1 && season === 2024) ||
          (district === 10 && productIndex === 0 && season === 2026) ||
          (district === 6 && productIndex === 1 && season === 2027);
        const missingSignals = district === 1 && productIndex === 0 && season === 2023;
        records.push({
          district_id: 'DEMO-' + String(district + 1).padStart(2, '0'),
          district_name: 'Fictional Demo District ' + String(district + 1).padStart(2, '0'),
          region: regions[Math.floor(district / 5)],
          product: products[productIndex],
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
      forecastSeason: 2027,
      historySeasons: [2022, 2023, 2024, 2025, 2026],
      districtCount: 15,
      products: products.slice(),
      unit: 'qtl',
      label: 'Fictional demonstration data — not EABC records',
      description: 'Deterministic fictional districts with synthetic sales, recorded unmet orders and dated planning signals. No field validation or business traction is represented.',
      qualityExamples: {
        censoredHistoricalRows: 4,
        missingHistoricalOutcomes: 1,
        lateFeatureRows: 3,
        legitimateZeroOutcomes: 1
      }
    }
  };
}
