/** Planning arithmetic only. These scenarios do not change or retrain forecasts. */
const known = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const sum = values => values.reduce((total, value) => total + value, 0);

function percentage(value, name) {
  if (!Number.isFinite(value) || value < -90 || value > 200) {
    throw new RangeError(`${name} must be a finite percentage between -90 and 200.`);
  }
  return value;
}

export function scenarioKey(row) {
  return JSON.stringify([String(row.districtId), String(row.product)]);
}

export function scenarioFor(row, options = {}) {
  const demandAdjustmentPct = percentage(options.demandAdjustmentPct ?? 0, 'Demand adjustment');
  const stockAdjustmentPct = percentage(options.stockAdjustmentPct ?? 0, 'Stock adjustment');
  const hasOverride = options.stockOverride !== null && options.stockOverride !== undefined && options.stockOverride !== '';
  if (hasOverride && !known(options.stockOverride)) throw new RangeError('Stock override must be a non-negative number.');
  const baseForecast = known(row.forecast) ? row.forecast : null;
  const baseStock = known(row.plannedStock) ? row.plannedStock : null;
  const sourceStock = hasOverride ? options.stockOverride : baseStock;
  const forecast = baseForecast === null ? null : baseForecast * (1 + demandAdjustmentPct / 100);
  const stock = sourceStock === null ? null : sourceStock * (1 + stockAdjustmentPct / 100);
  const lower = known(row.lower) ? row.lower * (1 + demandAdjustmentPct / 100) : null;
  const upper = known(row.upper) ? row.upper * (1 + demandAdjustmentPct / 100) : null;
  const comparable = forecast !== null && stock !== null;
  const shortfall = comparable ? Math.max(0, forecast - stock) : null;
  const excess = comparable ? Math.max(0, stock - forecast) : null;
  const upperGap = stock !== null && upper !== null ? Math.max(0, upper - stock) : null;
  const coveragePct = comparable && forecast > 0 ? stock / forecast * 100 : null;
  let status = forecast === null ? 'unavailable' : stock === null ? 'stock_unknown' : 'balanced';
  if (comparable && shortfall > 1e-9) status = 'shortfall';
  if (comparable && excess > 1e-9) status = 'surplus';
  return {
    key: scenarioKey(row), districtId: row.districtId, district: row.district,
    region: row.region, product: row.product, baseForecast, baseStock,
    forecast, stock, lower, upper, shortfall, excess, upperGap, coveragePct,
    stockKnown: stock !== null, forecastKnown: forecast !== null,
    hasOverride, demandAdjustmentPct, stockAdjustmentPct, status
  };
}

export function summarizeScenario(forecasts, options = {}) {
  const rows = forecasts.map(row => {
    const key = scenarioKey(row);
    const override = options.stockOverrides && Object.hasOwn(options.stockOverrides, key)
      ? options.stockOverrides[key] : options.stockOverride;
    return scenarioFor(row, { ...options, stockOverride: override ?? null });
  });
  const valid = rows.filter(row => row.forecastKnown);
  const paired = valid.filter(row => row.stockKnown);
  const sumOrNull = (items, field) => items.length ? sum(items.map(row => row[field])) : null;
  const forecast = sumOrNull(valid, 'forecast');
  const pairedForecast = sumOrNull(paired, 'forecast');
  const stock = sumOrNull(paired, 'stock');
  const missingStockCount = valid.filter(row => !row.stockKnown).length;
  const unavailableForecastCount = rows.length - valid.length;
  const knownStockCoveragePct = pairedForecast > 0 ? stock / pairedForecast * 100 : null;
  const ranged = paired.filter(row => row.upperGap !== null);
  return {
    rows, rowCount: rows.length, knownStockCount: paired.length, missingStockCount,
    unavailableForecastCount, baseForecast: sumOrNull(valid, 'baseForecast'), forecast,
    stock, shortfall: sumOrNull(paired, 'shortfall'), excess: sumOrNull(paired, 'excess'),
    upperGap: sumOrNull(ranged, 'upperGap'),
    coveragePct: missingStockCount || unavailableForecastCount ? null : knownStockCoveragePct,
    knownStockCoveragePct,
    complete: !missingStockCount && !unavailableForecastCount,
    note: 'Stock gaps are planning arithmetic, not measured stockouts or carryover. Summed district error bands are not a calibrated portfolio interval.'
  };
}
