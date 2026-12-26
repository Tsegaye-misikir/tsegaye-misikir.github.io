import {fitBoost,fitHierarchy,explanation,geographyForGrowth} from './advanced.js';
/*
 * Independent purchase-demand forecasting prototype.
 * All fitting, transformations, validation and calibration are local.
 * See docs/MODELING.md for definitions and limitations.
 */

export const MODELS = Object.freeze([
  Object.freeze({ id: 'last_season', label: 'Previous season' }),
  Object.freeze({ id: 'moving_average', label: 'Three-season mean' }),
  Object.freeze({ id: 'pooled_ridge', label: 'Pooled ridge regression' }),
  Object.freeze({ id: 'boost', label: 'Gradient boosting' }),
  Object.freeze({ id: 'hierarchical', label: 'Hierarchical growth' })
]);

const MODEL_IDS = new Set(MODELS.map(function (model) { return model.id; }));
const PRODUCTS = new Set(['Urea', 'NPS']);
const QUANTITY_FIELDS = [
  'sales_qtl', 'unfilled_orders_qtl', 'planned_stock_qtl',
  'preseason_orders_qtl', 'registered_area_ha', 'cultivated_area_ha', 'rainfall_mm', 'planting_week', 'existing_plan_qtl', 'planting_stockout_days', 'carryover_qtl'
];
const MAX_QUANTITY = 1e12;
const MIN_RIDGE_ROWS = 24;
const MIN_SELECTION_PAIRS = 8;
const MIN_BAND_ERRORS = 12;
const BAND_LEVEL = 80;
const RIDGE_ALPHA = 3;

function compareText(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function entityKey(districtId, product) {
  return JSON.stringify([districtId, product]);
}

function average(values) {
  if (!values.length) return null;
  return values.reduce(function (total, value) { return total + value; }, 0) / values.length;
}

function quantile(values, probability) {
  if (!values.length) return null;
  const sorted = values.slice().sort(function (a, b) { return a - b; });
  const position = (sorted.length - 1) * probability;
  const low = Math.floor(position);
  const high = Math.ceil(position);
  return sorted[low] + (sorted[high] - sorted[low]) * (position - low);
}

function optionalNumber(value, name) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'string' && value.trim() === '') return null;
  if (typeof value !== 'number' && typeof value !== 'string') {
    throw new Error(name + ' must be a number or blank.');
  }
  if (typeof value === 'string' && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value.trim())) {
    throw new Error(name + ' is not a valid number.');
  }
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0 || number > MAX_QUANTITY) {
    throw new Error(name + ' must be finite and between 0 and ' + MAX_QUANTITY + '.');
  }
  return number;
}

function requiredText(value, name) {
  if (typeof value !== 'string' || !value.trim() || value.length > 500) {
    throw new Error(name + ' must be a non-empty text value of at most 500 characters.');
  }
  return value.trim();
}

function parseDate(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return null;
  const text = value.trim();
  const year = Number(text.slice(0, 4));
  const month = Number(text.slice(5, 7));
  const day = Number(text.slice(8, 10));
  const time = Date.UTC(year, month - 1, day);
  const date = new Date(time);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return { text: text, time: time, year: year };
}

function normalize(records, forecastSeason) {
  const issues = [];
  const invalid = new Set();
  const candidates = [];
  const duplicateKeys = new Map();
  const issue = function (row, level, message) {
    issues.push({
      row: row.index + 1,
      district: row.district || row.districtId || '',
      season: Number.isInteger(row.season) ? row.season : null,
      level: level,
      message: message
    });
  };

  records.forEach(function (source, index) {
    const row = { index: index, district: '', districtId: '', season: null };
    try {
      if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Record must be an object.');
      row.districtId = requiredText(source.district_id, 'district_id');
      row.district = requiredText(source.district_name, 'district_name');
      row.region = requiredText(source.region, 'region');
      row.product = requiredText(source.product, 'product');
      if (!PRODUCTS.has(row.product)) throw new Error('product must be Urea or NPS.');
      row.season = optionalNumber(source.season, 'season');
      if (!Number.isInteger(row.season) || row.season < 1900 || row.season > 2200) {
        throw new Error('season must be an integer year between 1900 and 2200.');
      }
      QUANTITY_FIELDS.forEach(function (field) { row[field] = optionalNumber(source[field], field); });
      row.stockout_days = optionalNumber(source.stockout_days, 'stockout_days');
      if (row.stockout_days !== null && (!Number.isInteger(row.stockout_days) || row.stockout_days > 366)) {
        throw new Error('stockout_days must be a whole number from 0 to 366 or blank.');
      }
      row.key = entityKey(row.districtId, row.product);
      row.featureAsOf = parseDate(source.feature_as_of);
      row.forecastCutoff = parseDate(source.forecast_cutoff);
      row.cutoffProvided = source.forecast_cutoff !== null && source.forecast_cutoff !== undefined &&
        String(source.forecast_cutoff).trim() !== '';
      row.invalidCutoff = Boolean(row.cutoffProvided && (!row.forecastCutoff ||
        row.forecastCutoff.year < row.season - 1 || row.forecastCutoff.year > row.season));
      if (row.planting_week !== null && (!Number.isInteger(row.planting_week) || row.planting_week<1 || row.planting_week>50)) throw new Error('Planting starts in week 1 to 50.');
      if (row.planting_stockout_days !== null && (!Number.isInteger(row.planting_stockout_days) || row.planting_stockout_days>21)) throw new Error('Use 0 to 21 planting stockout days.');
      row.hasFeatures = [row.rainfall_mm,row.cultivated_area_ha,row.planting_week,row.existing_plan_qtl,row.planned_stock_qtl, row.preseason_orders_qtl, row.registered_area_ha]
        .some(function (value) { return value !== null; });
      row.lateFeatures = row.hasFeatures && Boolean(
        (row.forecastCutoff && row.forecastCutoff.year > row.season) ||
        (row.featureAsOf && row.forecastCutoff && row.featureAsOf.time > row.forecastCutoff.time)
      );
      row.undatedFeatures = row.hasFeatures && (!row.featureAsOf || !row.forecastCutoff);
      row.featuresAllowed = Boolean(row.hasFeatures && !row.lateFeatures && !row.undatedFeatures && !row.invalidCutoff);
      row.features = {
        rain: row.featuresAllowed ? row.rainfall_mm : null,
        cultivated: row.featuresAllowed ? row.cultivated_area_ha : null,
        week: row.featuresAllowed ? row.planting_week : null,
        crop: row.featuresAllowed ? String(source.crop || '').trim() : '',
        receipts: row.featuresAllowed ? String(source.receipts_qtl || '').trim() : '',
        existing: row.featuresAllowed ? row.existing_plan_qtl : null,
        orders: row.featuresAllowed ? row.preseason_orders_qtl : null,
        area: row.featuresAllowed ? row.registered_area_ha : null,
        plannedStock: row.featuresAllowed ? row.planned_stock_qtl : null
      };
      row.target = null;
      row.censored = false;
      row.targetReason = null;
      row.hasSales = row.sales_qtl !== null;
      row.flags = [];
      const duplicateKey = JSON.stringify([row.districtId, row.product, row.season]);
      if (!duplicateKeys.has(duplicateKey)) duplicateKeys.set(duplicateKey, []);
      duplicateKeys.get(duplicateKey).push(row);
      candidates.push(row);
    } catch (error) {
      invalid.add(index);
      issue(row, 'error', error.message);
    }
  });

  duplicateKeys.forEach(function (rows) {
    if (rows.length > 1) {
      rows.forEach(function (row) {
        invalid.add(row.index);
        issue(row, 'error', 'Duplicate district/product/season key: every row in this duplicate group was excluded.');
      });
    }
  });

  let ignoredFutureRows = 0;
  const rows = candidates.filter(function (row) {
    if (invalid.has(row.index)) return false;
    if (row.season > forecastSeason) {
      ignoredFutureRows += 1;
      issue(row, 'warning', 'Record is later than the forecast season and was ignored.');
      return false;
    }
    if (row.invalidCutoff) {
      row.flags.push('Invalid planning cutoff: use a valid date in the season or preceding year; prediction withheld.');
      issue(row, 'error', row.flags[row.flags.length - 1]);
    }
    if (row.lateFeatures) {
      row.flags.push('Planning features dated after the permitted cutoff were ignored.');
      issue(row, 'warning', row.flags[row.flags.length - 1]);
    } else if (row.undatedFeatures) {
      row.flags.push('Planning features with missing or invalid dates were ignored.');
      issue(row, 'warning', row.flags[row.flags.length - 1]);
    }
    if (row.season === forecastSeason) {
      if (row.sales_qtl !== null || row.unfilled_orders_qtl !== null || row.stockout_days !== null) {
        row.flags.push('Forecast-season outcomes were ignored.');
        issue(row, 'warning', 'Forecast-season sales, unfilled orders and stockout days were ignored; they cannot be model inputs or targets.');
      }
      return true;
    }
    row.censored = row.stockout_days !== null && row.stockout_days > 0 && row.unfilled_orders_qtl === null;
    if (row.censored) {
      row.targetReason = 'Stockout with unrecorded unfilled orders: demand is censored and excluded from targets.';
    } else if (row.sales_qtl === null) {
      row.targetReason = 'Missing sales outcome: purchase-demand target is unavailable.';
    } else if (row.unfilled_orders_qtl !== null) {
      row.target = row.sales_qtl + row.unfilled_orders_qtl;
    } else if (row.stockout_days === 0) {
      row.target = row.sales_qtl;
    } else {
      row.targetReason = 'Unfilled orders and stockout status are both missing: absence of stockouts cannot be assumed.';
    }
    if (row.targetReason) issue(row, 'warning', row.targetReason);
    return true;
  });
  rows.sort(function (a, b) {
    return a.season - b.season || compareText(a.districtId, b.districtId) || compareText(a.product, b.product);
  });
  const history = rows.filter(function (row) { return row.season < forecastSeason; });
  return {
    rows: rows,
    quality: {
      totalRows: records.length,
      usableHistoryRows: history.filter(function (row) { return row.target !== null; }).length,
      forecastRows: rows.filter(function (row) { return row.season === forecastSeason; }).length,
      invalidRows: invalid.size,
      excludedDemandRows: history.filter(function (row) { return row.target === null; }).length,
      censoredRows: history.filter(function (row) { return row.censored; }).length,
      futureFeatureRows: rows.filter(function (row) { return row.lateFeatures; }).length,
      undatedFeatureRows: rows.filter(function (row) { return row.undatedFeatures; }).length,
      invalidCutoffRows: rows.filter(function (row) { return row.invalidCutoff; }).length,
      ignoredFutureRows: ignoredFutureRows,
      issues: issues
    }
  };
}

function indexByEntity(rows) {
  const index = new Map();
  rows.forEach(function (row) {
    if (!index.has(row.key)) index.set(row.key, []);
    index.get(row.key).push(row);
  });
  return index;
}

function priorTargets(index, key, season) {
  return (index.get(key) || []).filter(function (row) {
    return row.season < season && row.target !== null;
  });
}

function lagSignals(row, index) {
  const prior = priorTargets(index, row.key, row.season);
  const exactPrevious = prior.find(function (item) { return item.season === row.season - 1; });
  const recent = prior.filter(function (item) { return item.season >= row.season - 3; });
  return {
    prior: prior,
    last: exactPrevious ? exactPrevious.target : null,
    recent: recent,
    mean: average(recent.map(function (item) { return item.target; }))
  };
}

function rawFeatures(row, index) {
  const lag = lagSignals(row, index);
  return [
    lag.last === null ? null : Math.log1p(lag.last),
    lag.mean === null ? null : Math.log1p(lag.mean),
    row.features.orders === null ? null : Math.log1p(row.features.orders),
    row.features.area === null ? null : Math.log1p(row.features.area),
    row.season, row.features.rain ?? null,
    row.features.cultivated == null ? null : Math.log1p(row.features.cultivated),
    row.features.week ?? null
  ];
}

function solveLinear(matrix, right) {
  const count = right.length;
  const augmented = matrix.map(function (row, i) { return row.slice().concat(right[i]); });
  for (let column = 0; column < count; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < count; row += 1) {
      if (Math.abs(augmented[row][column]) > Math.abs(augmented[pivot][column])) pivot = row;
    }
    if (Math.abs(augmented[pivot][column]) < 1e-12) return null;
    const swap = augmented[column];
    augmented[column] = augmented[pivot];
    augmented[pivot] = swap;
    const divisor = augmented[column][column];
    for (let j = column; j <= count; j += 1) augmented[column][j] /= divisor;
    for (let row = 0; row < count; row += 1) {
      if (row === column) continue;
      const multiple = augmented[row][column];
      for (let j = column; j <= count; j += 1) augmented[row][j] -= multiple * augmented[column][j];
    }
  }
  const solution = augmented.map(function (row) { return row[count]; });
  return solution.every(Number.isFinite) ? solution : null;
}

function fitRidge(training, index) {
  const seasons = new Set(training.map(function (row) { return row.season; }));
  if (training.length < MIN_RIDGE_ROWS || seasons.size < 2) return null;
  const raw = training.map(function (row) { return rawFeatures(row, index); });
  const medians = [0, 1, 2, 3, 4, 5, 6, 7].map(function (column) {
    const values = raw.map(function (row) { return row[column]; }).filter(function (value) { return value !== null; });
    return quantile(values, 0.5) ?? 0;
  });
  const filled = raw.map(function (row) {
    return row.map(function (value, column) { return value === null ? medians[column] : value; });
  });
  const means = medians.map(function (_, column) {
    return average(filled.map(function (row) { return row[column]; }));
  });
  const scales = means.map(function (mean, column) {
    const variance = average(filled.map(function (row) { return (row[column] - mean) ** 2; }));
    return Math.sqrt(variance) > 1e-9 ? Math.sqrt(variance) : 1;
  });
  const vector = function (features, product) {
    const standardized = features.map(function (value, column) {
      return ((value === null ? medians[column] : value) - means[column]) / scales[column];
    });
    const missing = features.map(function (value) { return value === null ? 1 : 0; });
    return [1].concat(standardized, [product === 'NPS' ? 1 : 0], missing);
  };
  const design = raw.map(function (row, i) { return vector(row, training[i].product); });
  const width = design[0].length;
  const matrix = Array.from({ length: width }, function () { return Array(width).fill(0); });
  const right = Array(width).fill(0);
  design.forEach(function (features, rowIndex) {
    const target = Math.log1p(training[rowIndex].target);
    for (let a = 0; a < width; a += 1) {
      right[a] += features[a] * target;
      for (let b = 0; b < width; b += 1) matrix[a][b] += features[a] * features[b];
    }
  });
  for (let column = 1; column < width; column += 1) matrix[column][column] += RIDGE_ALPHA;
  const coefficients = solveLinear(matrix, right);
  if (!coefficients) return null;
  return {
    trainingCount: training.length,
    seasonCount: seasons.size,
    predict: function (row,explain) {
      const features = vector(rawFeatures(row, index), row.product);
      const log = coefficients.reduce(function (sum, coefficient, column) {
        return sum + coefficient * features[column];
      }, 0);
      const parts=explain ? features.slice(1,10).map((v,j)=>v*coefficients[j+1]+(j<8?features[10+j]*coefficients[10+j]:0)) : null;
      return {log,intercept:coefficients[0],parts};
    }
  };
}

function contextFor(rows, index, season) {
  const training = rows.filter(function (row) { return row.season < season && row.target !== null; });
  const productSummaries = new Map();
  PRODUCTS.forEach(function (product) {
    const cohort = training.filter(function (row) { return row.product === product; });
    const latestSeason = cohort.length ? Math.max.apply(null, cohort.map(function (row) { return row.season; })) : null;
    productSummaries.set(product, {
      percentile95: quantile(cohort.map(function (row) { return row.target; }), 0.95),
      latestMedian: quantile(cohort.filter(function (row) { return row.season === latestSeason; })
        .map(function (row) { return row.target; }), 0.5)
    });
  });
  return {
    season: season,
    training: training,
    index: index,
    boost: fitBoost(training.filter(r=>!r.invalidCutoff),r=>rawFeatures(r,index).concat(Number(r.product==='NPS'))),
    hierarchy: fitHierarchy(training,season),
    ridge: fitRidge(training.filter(function (row) { return !row.invalidCutoff; }), index),
    capFor: function (row) {
      const own = priorTargets(index, row.key, season).map(function (item) { return item.target; });
      const cohort = productSummaries.get(row.product);
      const reference = Math.max(
        own.length ? Math.max.apply(null, own) : 0,
        cohort ? cohort.percentile95 ?? 0 : 0
      );
      return Math.max(1, 3 * reference);
    },
    cohortFallback: function (row) {
      const cohort = productSummaries.get(row.product);
      return cohort ? cohort.latestMedian : null;
    }
  };
}

function predict(row, modelId, context, explain=false) {
  const lag = lagSignals(row, context.index);
  const cap = context.capFor(row);
  const flags = [];
  if (row.invalidCutoff) {
    return {
      value: null, actualModelId: 'unavailable', cap: cap,
      flags: ['Prediction withheld because the explicit planning cutoff is invalid or inconsistent with its season.']
    };
  }
  let value = null;
  let actualModelId = modelId;
  let attribution=null;
  if(modelId==='hierarchical'){
    attribution=context.hierarchy(row,lag.last);
    if(attribution){
      value=attribution.value;
      if(value>cap)flags.push('Hierarchical growth limited by the historical safety cap.');
    }else{
      actualModelId='moving_average';
      flags.push('Hierarchical growth needs a prior target and matched two-season product history. Using mean fallback.');
    }
  }
  if ((modelId==='boost' && context.boost) || (modelId === 'pooled_ridge' && context.ridge)) {
    attribution=(modelId==='boost'?context.boost:context.ridge).predict(row,explain);
    const predictionLog = attribution.log;
    if (Number.isFinite(predictionLog)) {
      value = Math.expm1(Math.max(0, Math.min(Math.log1p(cap), predictionLog)));
      if (predictionLog > Math.log1p(cap)) flags.push('Regression extrapolation was limited by the historical safety cap.');
      if (predictionLog < 0) flags.push('Negative regression extrapolation was limited to zero.');
    }
  }
  if (['boost','pooled_ridge'].includes(modelId) && value === null) {
    actualModelId = 'moving_average';
    flags.push((modelId==='boost'?'Gradient boosting':'Ridge')+' unavailable: needs at least 24 trusted targets over two earlier seasons; using the three-season mean fallback.');
  }
  if (actualModelId === 'last_season') {
    value = lag.last;
    if (value === null && lag.prior.length) {
      value = lag.prior[lag.prior.length - 1].target;
      flags.push('Previous-season target unavailable; using the latest earlier trusted target.');
    }
  } else if (actualModelId === 'moving_average') {
    value = lag.mean;
    if (value !== null && lag.recent.length < 3) {
      flags.push('Three-season mean uses only ' + lag.recent.length + ' trusted season(s).');
    }
    if (value === null && lag.prior.length) {
      value = lag.prior[lag.prior.length - 1].target;
      actualModelId = 'last_season';
      flags.push('No trusted target in the last three seasons; using the latest earlier target.');
    }
  }
  if (value === null) {
    value = context.cohortFallback(row);
    if (value !== null) {
      actualModelId = 'product_median';
      flags.push('No district history supports this model; using the latest earlier same-product cohort median.');
    } else {
      actualModelId = 'unavailable';
      flags.push('No eligible earlier same-product observations; forecast unavailable.');
    }
  }
  if (value !== null) value = Math.min(cap, Math.max(0, value));
  return { attribution, value: value, actualModelId: actualModelId, cap: cap, flags: flags };
}

function calibrationKey(modelId, actualModelId, product) {
  return JSON.stringify([modelId, actualModelId, product]);
}

function bandFor(prediction, modelId, product, errors, radiusCache) {
  const key = calibrationKey(modelId, prediction.actualModelId, product);
  const residuals = errors.get(key) || [];
  const unavailable = { lower: null, upper: null, available: false, n: residuals.length };
  if (prediction.value === null || residuals.length < MIN_BAND_ERRORS) return unavailable;
  // Every prediction in a completed-season fold shares an unchanged residual
  // pool. Reuse its exact order statistic; appended errors invalidate the cache.
  // The cache is local to analyze(), so separate analyses never share evidence.
  let cached = radiusCache.get(key);
  if (!cached || cached.n !== residuals.length) {
    const sorted = residuals.slice().sort(function (a, b) { return a - b; });
    const rank = Math.min(sorted.length, Math.ceil((sorted.length + 1) * BAND_LEVEL / 100));
    cached = { n: residuals.length, radius: sorted[rank - 1] };
    radiusCache.set(key, cached);
  }
  const radius = cached.radius;
  return {
    lower: Math.max(0, prediction.value - radius),
    upper: prediction.value + radius,
    available: true,
    n: residuals.length
  };
}

function metrics(rows) {
  const paired = rows.filter(function (row) {
    return Number.isFinite(row.prediction) && Number.isFinite(row.actual);
  });
  if (!paired.length) return { n: 0, wape: null, mae: null, bias: null, coverage: null, bandN: 0 };
  const absolute = paired.reduce(function (sum, row) { return sum + Math.abs(row.prediction - row.actual); }, 0);
  const signed = paired.reduce(function (sum, row) { return sum + row.prediction - row.actual; }, 0);
  const actual = paired.reduce(function (sum, row) { return sum + row.actual; }, 0);
  const withBands = paired.filter(function (row) { return row.lower !== null && row.upper !== null; });
  return {
    n: paired.length,
    wape: actual > 0 ? 100 * absolute / actual : null,
    mae: absolute / paired.length,
    bias: actual > 0 ? 100 * signed / actual : null,
    coverage: withBands.length ? 100 * withBands.filter(function (row) {
      return row.actual >= row.lower && row.actual <= row.upper;
    }).length / withBands.length : null,
    bandN: withBands.length
  };
}

/**
 * Analyze district/product records without mutating the input.
 * Numeric outputs retain full precision; presentation may round them.
 */
export function analyze(records, { forecastSeason = 2027, modelId = 'auto' } = {}) {
  if (!Array.isArray(records)) throw new TypeError('records must be an array.');
  if (records.length > 50000) throw new RangeError('At most 50,000 records can be analyzed locally.');
  if (!Number.isInteger(forecastSeason) || forecastSeason < 1900 || forecastSeason > 2200) {
    throw new RangeError('forecastSeason must be an integer year between 1900 and 2200.');
  }
  if (modelId !== 'auto' && !MODEL_IDS.has(modelId)) throw new RangeError('Unknown modelId: ' + modelId);
  const normalized = normalize(records, forecastSeason);
  const rows = normalized.rows;
  const index = indexByEntity(rows);
  const observed = rows.filter(function (row) { return row.season < forecastSeason && row.hasSales; });
  const historySeasons = Array.from(new Set(observed.map(function (row) { return row.season; })))
    .sort(function (a, b) { return a - b; });
  const holdoutSeason = historySeasons.length ? historySeasons[historySeasons.length - 1] : null;
  const folds = historySeasons.slice(1);
  const selectionSeasons = folds.filter(function (season) {
    return season < holdoutSeason && historySeasons.filter(function (prior) { return prior < season; }).length >= 2;
  });
  const calibrationErrors = new Map();
  const radiusCache = new Map();
  const backtest = [];
  folds.forEach(function (season) {
    const context = contextFor(rows, index, season);
    const validation = rows.filter(function (row) { return row.season === season && row.target !== null; });
    const completedFold = [];
    MODELS.forEach(function (model) {
      validation.forEach(function (row) {
        const prediction = predict(row, model.id, context);
        const band = bandFor(prediction, model.id, row.product, calibrationErrors, radiusCache);
        const result = {
          modelId: model.id,
          actualModelId: prediction.actualModelId,
          season: season,
          districtId: row.districtId,
          district: row.district,
          region: row.region,
          product: row.product,
          existingPlan: row.features.existing, plantingDays:row.planting_stockout_days,carryover:row.carryover_qtl,
          actual: row.target,
          prediction: prediction.value,
          lower: band.lower,
          upper: band.upper,
          bandSampleCount: band.n,
          phase: season === holdoutSeason ? 'holdout' : selectionSeasons.includes(season) ? 'selection' : 'warmup'
        };
        backtest.push(result);
        completedFold.push(result);
      });
    });
    // Add errors only after the entire season is predicted: no within-fold leakage.
    completedFold.forEach(function (row) {
      if (row.prediction === null) return;
      const key = calibrationKey(row.modelId, row.actualModelId, row.product);
      if (!calibrationErrors.has(key)) calibrationErrors.set(key, []);
      calibrationErrors.get(key).push(Math.abs(row.actual - row.prediction));
    });
  });
  const models = MODELS.map(function (model) {
    const sameModel = backtest.filter(function (row) { return row.modelId === model.id; });
    const selection = metrics(sameModel.filter(function (row) { return selectionSeasons.includes(row.season); }));
    const holdout = metrics(sameModel.filter(function (row) { return row.season === holdoutSeason; }));
    return {
      id: model.id,
      label: model.label,
      selectionWape: selection.wape,
      selectionBias: selection.bias,
      selectionN: selection.n,
      holdoutWape: holdout.wape,
      holdoutMae: holdout.mae,
      holdoutBias: holdout.bias,
      coverage: holdout.coverage,
      n: holdout.n,
      bandN: holdout.bandN
    };
  });
  const eligible = models.filter(function (model) {
    return model.selectionN >= MIN_SELECTION_PAIRS && model.selectionWape !== null;
  }).sort(function (a, b) {
    return a.selectionWape - b.selectionWape || MODELS.findIndex(function (model) { return model.id === a.id; }) -
      MODELS.findIndex(function (model) { return model.id === b.id; });
  });
  const recommendedModelId = eligible.length ? eligible[0].id : 'last_season';
  const selectedModelId = modelId === 'auto' ? recommendedModelId : modelId;
  const futureContext = contextFor(rows, index, forecastSeason);
  const forecasts = [];
  index.forEach(function (entityRows, key) {
    const history = entityRows.filter(function (row) { return row.season < forecastSeason; });
    const planning = entityRows.find(function (row) { return row.season === forecastSeason; });
    const latest = planning || entityRows[entityRows.length - 1];
    const future = planning || {
      key: key, districtId: latest.districtId, district: latest.district, region: latest.region,
      product: latest.product, season: forecastSeason,
      features: { orders: null, area: null, plannedStock: null }, flags: [],
      featureAsOf: null, forecastCutoff: null, featuresAllowed: false
    };
    const prediction = predict(future, selectedModelId, futureContext,true);
    const band = bandFor(prediction, selectedModelId, future.product, calibrationErrors, radiusCache);
    const trusted = history.filter(function (row) { return row.target !== null; });
    const withSales = history.filter(function (row) { return row.sales_qtl !== null; });
    const lastSalesRow = withSales.length ? withSales[withSales.length - 1] : null;
    const lastDemandRow = trusted.length ? trusted[trusted.length - 1] : null;
    const signals = lagSignals(future, index);
    const flags = prediction.flags.concat(future.flags);
    const censoredSeasons = history.filter(function (row) { return row.censored; }).map(function (row) { return row.season; });
    if (censoredSeasons.length) flags.push('Censored demand excluded in ' + censoredSeasons.join(', ') + '.');
    if (!planning) flags.push('No planning-season row: known preseason features are unavailable.');
    if (!band.available) flags.push('Predictive band unavailable: ' + band.n + ' earlier matching errors; at least 12 required.');
    if (history.some(function (row) { return row.lateFeatures || row.undatedFeatures; })) {
      flags.push('Some historical planning features were unavailable at their cutoff and were ignored.');
    }
    if(prediction.actualModelId==='hierarchical'&&geographyForGrowth(future).status!=='matched')flags.push('Zone unavailable. Growth uses the product and regional levels.');
    if(band.available && band.upper-prediction.value>0.3*prediction.value)flags.push('Wide uncertainty. The band radius exceeds 30% of predicted purchases.');
    if(['boost','pooled_ridge'].includes(prediction.actualModelId)&&[future.features.orders,future.features.cultivated,future.features.rain,future.features.week].some(x=>x==null))flags.push('Some dated predictors are unavailable. Check input completeness.');
    forecasts.push({
      districtId: future.districtId,
      district: future.district,
      region: future.region,
      product: future.product,
      modelId: selectedModelId,
      actualModelId: prediction.actualModelId,
      forecast: prediction.value,
      lower: band.lower,
      upper: band.upper,
      bandAvailable: band.available,
      bandSampleCount: band.n,
      bandLevel: BAND_LEVEL,
      lastSales: lastSalesRow ? lastSalesRow.sales_qtl : null,
      lastSalesSeason: lastSalesRow ? lastSalesRow.season : null,
      lastDemand: lastDemandRow ? lastDemandRow.target : null,
      lastDemandSeason: lastDemandRow ? lastDemandRow.season : null,
      plannedStock: future.features.plannedStock,
      stockoutDays: lastSalesRow ? lastSalesRow.stockout_days : null,
      forecastCutoff: future.forecastCutoff ? future.forecastCutoff.text : null,
      featureAsOf: future.featureAsOf ? future.featureAsOf.text : null,
      cap: prediction.cap,
      history: history.map(function (row) {
        return {
          season: row.season,
          sales: row.sales_qtl,
          demand: row.target,
          plannedStock: row.features.plannedStock,
          censored: row.censored
        };
      }),
      explanation: explanation(prediction,signals,trusted),
      inputs: future.features,
      drivers: [
        {label:'Preseason rainfall',value:future.features.rain,unit:'mm',note:'Total over the agreed pre-cutoff window.'},
        {label:'Cultivated area',value:future.features.cultivated,unit:'ha',note:'Area known at forecast time.'},
        {label:'Planting start',value:future.features.week,unit:'week',note:future.features.crop||'Crop unspecified.'},
        {
          label: 'Previous-season demand proxy', value: signals.last, unit: 'qtl',
          note: 'Only a trusted target from ' + (forecastSeason - 1) + '; missing and censored observations are not zero.'
        },
        {
          label: 'Three-season mean', value: signals.mean, unit: 'qtl',
          note: signals.recent.length + ' trusted observation(s) in the last three seasons.'
        },
        {
          label: 'Preseason orders', value: future.features.orders, unit: 'qtl',
          note: future.featuresAllowed ? 'Dated on or before the row forecast cutoff. Predictive signal, not a causal effect.' :
            'Unavailable at the cutoff; fitted regression uses training-only imputation and a missingness indicator.'
        },
        {
          label: 'Registered area', value: future.features.area, unit: 'ha',
          note: 'A dated planning signal, not an agronomic fertilizer recommendation.'
        }
      ],
      flags: Array.from(new Set(flags)),
      trustedTargetCount: trusted.length,
      trainingTargetCount: prediction.actualModelId==='boost'?futureContext.boost.trainingCount:prediction.actualModelId === 'pooled_ridge' ?
        futureContext.ridge.trainingCount : futureContext.training.length
    });
  });
  forecasts.sort(function (a, b) {
    return compareText(a.districtId, b.districtId) || compareText(a.product, b.product);
  });
  const description = eligible.length ?
    'Auto ranks models by WAPE on ' + selectionSeasons.join(', ') + '; ' + holdoutSeason +
      ' is an independent final holdout. Future forecasts refit on all eligible earlier history.' :
    'Too few independent selection pairs or zero total demand: auto uses Previous season. The latest observed season remains a separate holdout.';
  return {
    meta: {
      forecastSeason: forecastSeason,
      latestObservedSeason: holdoutSeason,
      historySeasons: historySeasons,
      unit: 'qtl',
      bandLevel: BAND_LEVEL,
      bandMinimumSamples: MIN_BAND_ERRORS,
      ridgeMinimumRows: MIN_RIDGE_ROWS,
      selectionMinimumSamples: MIN_SELECTION_PAIRS,
      ridgeAlpha: RIDGE_ALPHA,
      demandDefinition: 'Sales plus recorded unfilled orders; sales alone only with an explicit zero-stockout report. This is a purchase-demand proxy, not unconstrained agronomic demand.',
      bandDescription: 'Empirical 80% absolute-error bands pooled by product and effective model from earlier forward folds. Lower bounds are nonnegative; upper bounds are not clipped to the point-forecast cap. Coverage is not guaranteed.',
      featurePolicy: 'Preseason features require valid dates on or before the row cutoff, with cutoff year equal to the season or preceding year. An invalid explicit cutoff withholds prediction. Planned stock never predicts demand.',
      timingAssumption: 'Earlier seasonal outcomes are assumed finalized and available before the next decision cutoff. Without outcome-availability timestamps this is year-ordered validation, not a full point-in-time reconstruction.'
    },
    forecasts: forecasts,
    models: models,
    selection: {
      modelId: selectedModelId,
      recommendedModelId: recommendedModelId,
      selectedOn: selectionSeasons,
      holdoutSeason: holdoutSeason,
      automatic: modelId === 'auto',
      description: modelId === 'auto' ? description : 'Manual model selected. ' + description
    },
    quality: normalized.quality,
    backtest: backtest
  };
}
