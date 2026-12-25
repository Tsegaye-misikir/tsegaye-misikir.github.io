import { REFERENCE_PROFILES, SOIL_REFERENCE } from './reference-data.js';

/** Deterministic demonstration engine. Every returned station reading is synthetic. */
export const SIMULATION = Object.freeze({
  startTime: '2026-06-01T00:00:00.000Z',
  endTime: '2026-08-29T23:00:00.000Z',
  hoursPerStation: 90 * 24,
  timezone: 'UTC',
  sensorDepthCm: 15,
  defaultSeed: 20261225,
});

export const METRICS = Object.freeze({
  soilMoisture: { label: 'Soil moisture', unit: '% VWC', min: 0, max: 65 },
  soilTemperature: { label: 'Soil temperature', unit: '°C', min: -10, max: 65 },
  airTemperature: { label: 'Air temperature', unit: '°C', min: -15, max: 60 },
  humidity: { label: 'Relative humidity', unit: '%', min: 0, max: 100 },
  rainfall: { label: 'Rainfall', unit: 'mm', min: 0, max: 100 },
  battery: { label: 'Battery voltage', unit: 'V', min: 2.5, max: 4.3 },
});

export const QUALITY = Object.freeze({
  ok: 'Valid simulated reading', missing: 'Missing transmission',
  stale: 'Simulated station outage', sensor_fault: 'Invalid sensor value',
});

export const STATIONS = Object.freeze([
  { id: 'ET-DEMO-01', name: 'Bahir Dar demonstration', district: 'Bahir Dar Zuria', region: 'Amhara', zone: 'North Gojam', pcode: 'ETH.003.013.010', crop: 'Maize', soilType: 'Loam', profileIndex: 0, moistureOffset: 4, infiltration: 0.72, retention: 31 },
  { id: 'ET-DEMO-02', name: 'Ada’a demonstration', district: "Ada'a", region: 'Oromia', zone: 'East Shewa', pcode: 'ETH.004.007.006', crop: 'Teff', soilType: 'Clay loam', profileIndex: 1, moistureOffset: 3, infiltration: 0.63, retention: 33 },
  { id: 'ET-DEMO-03', name: 'Hawassa demonstration', district: 'Hawassa Zuria', region: 'Sidama', zone: 'Northern', pcode: 'ETH.014.002.010', crop: 'Maize', soilType: 'Sandy loam', profileIndex: 0, moistureOffset: 1, infiltration: 0.77, retention: 28 },
  { id: 'ET-DEMO-04', name: 'Arba Minch demonstration', district: 'Arba Minch Zuria', region: 'South Ethiopia', zone: 'Gamo', pcode: 'ETH.008.002.002', crop: 'Sorghum', soilType: 'Loam', profileIndex: 1, moistureOffset: 2, infiltration: 0.68, retention: 30 },
  { id: 'ET-DEMO-05', name: 'Damboya demonstration', district: 'Damboya', region: 'Central Ethiopia', zone: 'Kembata', pcode: 'ETH.007.004.006', crop: 'Wheat', soilType: 'Sandy loam', profileIndex: 2, moistureOffset: 1, infiltration: 0.76, retention: 28 },
  { id: 'ET-DEMO-06', name: 'Humbo demonstration', district: 'Humbo', region: 'South Ethiopia', zone: 'Wolayita', pcode: 'ETH.008.001.004', crop: 'Maize', soilType: 'Clay loam', profileIndex: 0, moistureOffset: 5, infiltration: 0.66, retention: 34 },
].map(s => Object.freeze({ ...s, fictional: true, dryThreshold: 18, wetThreshold: 35 })));

const HOUR = 3600000;
const METRIC_KEYS = Object.keys(METRICS);
const round = (x, n = 2) => Number(x.toFixed(n));
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
const iso = x => new Date(x).toISOString();

/** Mulberry32 is a repeatable simulation PRNG, not a security primitive. */
function randomGenerator(seed) {
  let a = Number(seed) >>> 0;
  return () => {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function soilStep(soil, rain, temperature, humidity, station) {
  // Assumed 150 mm effective soil bucket. Not a calibrated agronomic water balance.
  const waterGain = rain * (station.infiltration ?? 0.7) / 150 * 100;
  const evaporationMm = Math.max(0.015, 0.025 + Math.max(0, temperature - 10) * 0.004 + (100 - humidity) * 0.0005);
  const loss = evaporationMm / 150 * 100;
  const drainage = Math.max(0, soil - (station.retention ?? 31)) * 0.025;
  return clamp(soil + waterGain - loss - drainage, 7, 54);
}

export function generateDataset({ seed = SIMULATION.defaultSeed, referenceProfiles = REFERENCE_PROFILES } = {}) {
  if (!Array.isArray(referenceProfiles) || !referenceProfiles.length || referenceProfiles.some(p => !p.daily?.length)) {
    throw new Error('Daily reference profiles are required; no unlabelled fallback data are generated.');
  }
  const rand = randomGenerator(seed);
  const start = Date.parse(SIMULATION.startTime);
  const stations = STATIONS.map(s => {
    const p = referenceProfiles[s.profileIndex % referenceProfiles.length];
    return { ...s, referenceProfileId: p.id, referenceCountry: p.country, referenceLabel: p.label };
  });
  const readings = [];
  const soilMedian = SOIL_REFERENCE.statistics.soilMoisture.median * 100;
  const soilSpread = (SOIL_REFERENCE.statistics.soilMoisture.p90 - SOIL_REFERENCE.statistics.soilMoisture.p10) * 100;
  for (const [k, station] of stations.entries()) {
    const profile = referenceProfiles[station.profileIndex % referenceProfiles.length];
    let soil = soilMedian + station.moistureOffset + (rand() - 0.5) * soilSpread * 0.2;
    let soilTemp = profile.daily[0].airTemperature + 1.5;
    for (let day = 0; day < 90; day++) {
      const weather = profile.daily[(day + k * 11) % profile.daily.length];
      const tMean = weather.airTemperature + (k - 2.5) * 0.35 + (rand() - 0.5) * 1.2;
      const tRange = Math.max(3, weather.airTemperatureMax - weather.airTemperatureMin);
      const rainfallDay = Math.max(0, weather.rainfall) * (0.85 + rand() * 0.3);
      const rainStart = 9 + Math.floor(rand() * 7);
      const rainDuration = 4 + Math.floor(rand() * 4);
      const weights = Array.from({ length: rainDuration }, () => 0.4 + rand());
      const weightTotal = weights.reduce((a, b) => a + b, 0);
      for (let hour = 0; hour < 24; hour++) {
        const index = day * 24 + hour;
        const timestamp = iso(start + index * HOUR);
        // Air temperature peaks at 12 UTC / 15:00 East Africa time.
        const cycle = Math.cos((hour - 12) / 24 * 2 * Math.PI);
        const airTemperature = tMean + tRange / 2 * cycle + (rand() - 0.5) * 0.7;
        const rainIndex = hour - rainStart;
        const rainfall = rainIndex >= 0 && rainIndex < rainDuration ? rainfallDay * weights[rainIndex] / weightTotal : 0;
        const humidity = clamp(weather.humidity - cycle * 10 + Math.min(8, rainfall * 1.5) + (rand() - 0.5) * 4, 22, 99);
        soil = soilStep(soil, rainfall, airTemperature, humidity, station);
        const soilTarget = tMean + 1.6 + tRange * 0.22 * Math.cos((hour - 15) / 24 * 2 * Math.PI);
        soilTemp += (soilTarget - soilTemp) * 0.23;
        let battery = 3.96 + 0.12 * Math.max(0, cycle) - 0.00004 * index + (rand() - 0.5) * 0.025;
        if (k === 3 && index >= SIMULATION.hoursPerStation - 168) battery -= 0.6 * (index - (SIMULATION.hoursPerStation - 168)) / 168;
        const row = {
          stationId: station.id, timestamp,
          soilMoisture: round(soil + (rand() - 0.5) * 0.24),
          soilTemperature: round(soilTemp + (rand() - 0.5) * 0.25),
          airTemperature: round(airTemperature), humidity: round(humidity),
          rainfall: round(rainfall, 3), battery: round(battery, 3),
          qualityFlag: 'ok', qualityReason: '', synthetic: true,
        };
        // Reproducible failure cases include complete expected-hour placeholders.
        if (k === 4 && index >= SIMULATION.hoursPerStation - 36) {
          row.qualityFlag = 'stale'; row.qualityReason = 'Simulated communication outage lasting 36 hours';
        } else if ((k === 5 && index >= SIMULATION.hoursPerStation - 72 && index % 3 !== 0) || rand() < 0.022) {
          row.qualityFlag = 'missing'; row.qualityReason = 'Simulated missing transmission';
        } else if (index % 337 === 91 || (k === 2 && index === SIMULATION.hoursPerStation - 1)) {
          row.qualityFlag = 'sensor_fault'; row.qualityReason = 'Injected soil moisture value outside the physical screen';
          row.soilMoisture = 125;
        }
        if (row.qualityFlag === 'missing' || row.qualityFlag === 'stale') {
          for (const key of METRIC_KEYS) row[key] = null;
        }
        readings.push(row);
      }
    }
  }
  readings.sort((a, b) => a.timestamp.localeCompare(b.timestamp) || a.stationId.localeCompare(b.stationId));
  return {
    stations, readings,
    meta: {
      ...SIMULATION, seed, synthetic: true,
      expectedRecords: readings.length,
      generatedLabel: 'Synthetic demonstration; no Ethiopian field deployment',
      referenceProfiles: referenceProfiles.map(({ daily, statistics, ...p }) => p),
      soilReference: SOIL_REFERENCE,
      method: 'Shifted foreign daily weather patterns with seeded perturbations, hourly disaggregation and an assumed soil-water bucket.',
      thresholdNote: '18% and 35% VWC are illustrative interface triggers, not validated crop-stress or irrigation thresholds.',
      dateNote: 'A fixed simulation clock in 2026; source weather is June–August 2025. Neither the synthetic clock nor its readings are live.',
      transferNote: 'Foreign weather profiles are scenario contrasts. They do not reconstruct or validate Ethiopian local climate.',
      depthNote: '15 cm is a demonstration assumption. The Kenyan reference summarizes observations from 10 cm and 30 cm sensors.',
      geographySource: 'https://data.humdata.org/dataset/cod-ab-eth',
    },
  };
}

export function isValidRecord(row) {
  return !!row && row.qualityFlag === 'ok' && METRIC_KEYS.every(key => {
    const value = row[key], range = METRICS[key];
    return Number.isFinite(value) && value >= range.min && value <= range.max;
  });
}

export function valueOf(row, metric) {
  if (!METRICS[metric] || !isValidRecord(row)) return null;
  return row[metric];
}

export function getStationSeries(dataset, stationId = 'all', days = 30) {
  const end = Date.parse(dataset.meta.endTime);
  const n = clamp(Number(days) || 30, 1, 90);
  const start = end - (n * 24 - 1) * HOUR;
  return dataset.readings.filter(r => (stationId === 'all' || r.stationId === stationId) && Date.parse(r.timestamp) >= start && Date.parse(r.timestamp) <= end);
}

export function summarize(records, { stations = [], startTime, endTime } = {}) {
  const requestedIds = [...new Set(stations.map(s => typeof s === 'string' ? s : s.id).filter(Boolean))];
  const selected = records.filter(r => !requestedIds.length || requestedIds.includes(r.stationId))
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  const end = Date.parse(endTime || selected.at(-1)?.timestamp || SIMULATION.endTime);
  const expectedStart = Date.parse(startTime || selected[0]?.timestamp || iso(end));
  const ordered = selected.filter(r => Date.parse(r.timestamp) >= expectedStart && Date.parse(r.timestamp) <= end);
  const valid = ordered.filter(isValidRecord);
  const qualityCounts = Object.fromEntries(Object.keys(QUALITY).map(k => [k, 0]));
  for (const row of ordered) {
    const key = isValidRecord(row) ? 'ok' : (row.qualityFlag === 'ok' ? 'sensor_fault' : row.qualityFlag);
    qualityCounts[key] = (qualityCounts[key] || 0) + 1;
  }
  const ids = requestedIds.length ? requestedIds : [...new Set(ordered.map(r => r.stationId))];
  const hasExpectedRange = ordered.length > 0 || (startTime && endTime);
  const expectedRecords = hasExpectedRange ? Math.max(0, Math.floor((end - expectedStart) / HOUR) + 1) * ids.length : 0;
  qualityCounts.missing += Math.max(0, expectedRecords - ordered.length);
  const latest = valid.at(-1) || null;
  const latestByStation = ids.map(id => valid.filter(r => r.stationId === id).at(-1)).filter(Boolean);
  const metrics = Object.fromEntries(METRIC_KEYS.map(key => {
    const values = valid.map(r => r[key]);
    return [key, {
      mean: values.length ? round(mean(values), 3) : null,
      min: values.length ? Math.min(...values) : null,
      max: values.length ? Math.max(...values) : null,
      latest: latestByStation.length ? round(mean(latestByStation.map(r => r[key])), 3) : null,
      validCount: values.length,
    }];
  }));
  const rainPerStation = ids.map(id => {
    const rows = valid.filter(r => r.stationId === id);
    return rows.length ? rows.reduce((a, r) => a + r.rainfall, 0) : null;
  }).filter(x => x !== null);
  const rain24PerStation = ids.map(id => {
    const rows = valid.filter(r => r.stationId === id && Date.parse(r.timestamp) > end - 24 * HOUR);
    return rows.length ? rows.reduce((a, r) => a + r.rainfall, 0) : null;
  }).filter(x => x !== null);
  const ageHours = latest ? Math.max(0, (end - Date.parse(latest.timestamp)) / HOUR) : null;
  return {
    expectedRecords, validRecords: valid.length,
    completenessPct: expectedRecords ? round(valid.length / expectedRecords * 100, 1) : 0,
    qualityCounts, metrics, latest,
    latestTimestamp: latest?.timestamp || null, ageHours,
    status: !latest ? 'missing' : ageHours > 6 ? 'stale' : 'fresh',
    stationCount: ids.length,
    rainfallTotalMm: rainPerStation.length ? round(mean(rainPerStation), 2) : null,
    rainfall24hMm: rain24PerStation.length ? round(mean(rain24PerStation), 2) : null,
    rainfallAvailableStations: rainPerStation.length,
    rainfall24hAvailableStations: rain24PerStation.length,
    rainfall24hValidHours: valid.filter(r => Date.parse(r.timestamp) > end - 24 * HOUR).length,
    rainfall24hExpectedHours: ids.length * 24,
    rainfall24hCompletenessPct: ids.length ? round(valid.filter(r => Date.parse(r.timestamp) > end - 24 * HOUR).length / (ids.length * 24) * 100, 1) : 0,
    rainfallAggregation: ids.length > 1 ? 'Mean of station rainfall totals; missing periods are excluded, not imputed.' : 'Sum of valid hourly readings; missing periods are excluded, not imputed.',
  };
}

export function aggregateDaily(records, { stations = [], startTime, endTime } = {}) {
  const ordered = [...records].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  if (!ordered.length && !(startTime && endTime)) return [];
  const requestedStations = stations.length ? stations : [...new Set(ordered.map(r => r.stationId))];
  const firstDate = (startTime || ordered[0].timestamp).slice(0, 10);
  const lastDate = (endTime || ordered.at(-1).timestamp).slice(0, 10);
  const groups = new Map();
  // Always retain all 24 expected hourly slots per requested station and UTC day.
  for (let time = Date.parse(firstDate + 'T00:00:00.000Z'); time <= Date.parse(lastDate + 'T00:00:00.000Z'); time += 24 * HOUR) {
    groups.set(iso(time).slice(0, 10), []);
  }
  for (const row of ordered) {
    const date = row.timestamp.slice(0, 10);
    if (groups.has(date)) groups.get(date).push(row);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, rows]) => {
    const s = summarize(rows, { stations: requestedStations, startTime: date + 'T00:00:00.000Z', endTime: date + 'T23:00:00.000Z' });
    return {
      date,
      ...Object.fromEntries(METRIC_KEYS.map(key => [key, key === 'rainfall' ? s.rainfallTotalMm : s.metrics[key].mean])),
      validHours: s.validRecords, expectedHours: s.expectedRecords,
      completenessPct: s.completenessPct,
    };
  });
}

const ADVICE = {
  missing: {
    level: 'unavailable', en: ['No usable measurements', 'Check the station and data connection. Soil-condition guidance is paused until usable readings are available.'],
    am: ['ጥቅም ላይ የሚውል ንባብ የለም', 'ጣቢያውንና የመረጃ ግንኙነቱን ያረጋግጡ። የሚታመኑ ንባቦች እስኪኖሩ ድረስ የአፈር ሁኔታ ምክር ቆሟል።'],
  },
  stale: {
    level: 'unavailable', en: ['Readings are out of date', 'Review station power and communication. The latest usable reading is too old for the simulation clock; do not interpret it as the current soil condition.'],
    am: ['ንባቦቹ ወቅታዊ አይደሉም', 'የጣቢያውን ኃይልና ግንኙነት ያረጋግጡ። የመጨረሻው ጥቅም ላይ የሚውል ንባብ ከማሳያው ጊዜ አንጻር የቆየ ነው፤ እንደ ወቅታዊ የአፈር ሁኔታ አይውሰዱት።'],
  },
  insufficient: {
    level: 'unavailable', en: ['Recent data are incomplete', 'Too many readings are missing or invalid in the last 24 simulation hours. Resolve the gaps before using a soil-condition prompt.'],
    am: ['የቅርብ ጊዜ መረጃ ያልተሟላ ነው', 'ባለፉት 24 የማሳያ ሰዓታት ብዙ ንባቦች ጎድለዋል ወይም ትክክል አይደሉም። የአፈር ሁኔታ ምክር ከመጠቀም በፊት የመረጃ ክፍተቶቹን ያስተካክሉ።'],
  },
  sensor_fault: {
    level: 'priority', en: ['Check the sensor reading', 'The latest transmission contains an implausible value. It is excluded from charts and summaries. Inspect the sensor and calibration before interpreting soil conditions.'],
    am: ['የዳሳሹን ንባብ ያረጋግጡ', 'የመጨረሻው ስርጭት አሳማኝ ያልሆነ ዋጋ ይዟል። ከግራፎችና ከማጠቃለያዎች ተወግዷል። የአፈር ሁኔታን ከመተርጎም በፊት ዳሳሹንና መለኪያውን ያረጋግጡ።'],
  },
  battery: {
    level: 'watch', en: ['Review station power', 'The simulated battery voltage is below the demonstration threshold. Check power availability to reduce the risk of further data gaps.'],
    am: ['የጣቢያውን ኃይል ያረጋግጡ', 'የተመሰለው የባትሪ ቮልቴጅ ከማሳያው ገደብ በታች ነው። ተጨማሪ የመረጃ ክፍተት እንዳይፈጠር የኃይል አቅርቦቱን ያረጋግጡ።'],
  },
  dry: {
    level: 'watch', en: ['Review the low-moisture pattern', 'Recent simulated soil moisture is below the illustrative trigger. Check the measurement, crop stage and local soil context with an agronomy adviser before deciding on any action.'],
    am: ['ዝቅተኛውን የእርጥበት አዝማሚያ ይመርምሩ', 'የቅርብ ጊዜ ሰው ሰራሽ የአፈር እርጥበት ከማሳያው ገደብ በታች ነው። ውሳኔ ከመውሰድ በፊት ንባቡን፣ የሰብሉን ደረጃና የአካባቢውን አፈር ሁኔታ ከእርሻ ባለሙያ ጋር ያረጋግጡ።'],
  },
  wet: {
    level: 'watch', en: ['Review the high-moisture pattern', 'Recent simulated soil moisture exceeds the illustrative trigger. Inspect local drainage and the measurement context before treating this as a field condition.'],
    am: ['ከፍተኛውን የእርጥበት አዝማሚያ ይመርምሩ', 'የቅርብ ጊዜ ሰው ሰራሽ የአፈር እርጥበት ከማሳያው ገደብ በላይ ነው። እንደ እውነተኛ የማሳ ሁኔታ ከመውሰድ በፊት የውሃ መውጫንና የንባቡን አውድ ያረጋግጡ።'],
  },
  routine: {
    level: 'good', en: ['Continue observation', 'Recent usable simulated readings are between the demonstration moisture triggers. Continue monitoring and review any changes with local agricultural expertise.'],
    am: ['ምልከታውን ይቀጥሉ', 'የቅርብ ጊዜ ጥቅም ላይ የሚውሉ ሰው ሰራሽ ንባቦች በማሳያው የእርጥበት ገደቦች መካከል ናቸው። ክትትሉን ይቀጥሉ፤ ለውጦችንም ከአካባቢው የእርሻ ባለሙያ ጋር ይገምግሙ።'],
  },
};

export function getAdvisory(records, station, { endTime, language = 'en' } = {}) {
  const lang = language === 'am' ? 'am' : 'en';
  const ordered = [...records].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  const end = Date.parse(endTime || ordered.at(-1)?.timestamp || SIMULATION.endTime);
  const recent = ordered.filter(r => Date.parse(r.timestamp) > end - 24 * HOUR && Date.parse(r.timestamp) <= end);
  const recentValid = recent.filter(isValidRecord);
  const s = summarize(ordered, { endTime: iso(end) });
  const lastSix = recentValid.slice(-6);
  const moisture = mean(lastSix.map(r => r.soilMoisture));
  let code = 'routine';
  if (!s.latest) code = 'missing';
  else if (s.ageHours > 6) code = 'stale';
  else if (recentValid.length < 18) code = 'insufficient';
  else if (ordered.at(-1)?.qualityFlag === 'sensor_fault') code = 'sensor_fault';
  else if (s.latest.battery < 3.45) code = 'battery';
  else if (moisture !== null && moisture < (station?.dryThreshold ?? 18)) code = 'dry';
  else if (moisture !== null && moisture > (station?.wetThreshold ?? 35)) code = 'wet';
  const rule = ADVICE[code], [title, message] = rule[lang];
  const evidence = lang === 'am'
    ? [`በመጨረሻዎቹ 24 የማሳያ ሰዓታት ${recentValid.length}/24 ትክክለኛ ንባቦች።`, s.latest ? `የመጨረሻው ትክክለኛ ንባብ ከ${round(s.ageHours, 1)} ሰዓት በፊት ነው።` : 'ትክክለኛ ንባብ የለም።']
    : [`${recentValid.length}/24 usable readings in the last 24 simulation hours.`, s.latest ? `Latest usable reading is ${round(s.ageHours, 1)} hours old on the simulation clock.` : 'No usable measurement is available.'];
  if (code === 'battery') {
    evidence.push(lang === 'am' ? `የመጨረሻው የባትሪ ቮልቴጅ፦ ${round(s.latest.battery, 2)} V፤ የማሳያው ዝቅተኛ ገደብ፦ 3.45 V።` : `Latest battery voltage: ${round(s.latest.battery, 2)} V; demonstration lower trigger: 3.45 V.`);
  } else if (moisture !== null && !['missing', 'stale', 'insufficient', 'sensor_fault'].includes(code)) {
    evidence.push(lang === 'am' ? `የመጨረሻዎቹ 6 ትክክለኛ ንባቦች አማካይ፦ ${round(moisture, 1)}% VWC።` : `Mean of the last six usable readings: ${round(moisture, 1)}% VWC.`);
  }
  return {
    code, level: rule.level, title, message, evidence, language: lang,
    method: 'Deterministic observation rules; no trained advisory model.',
    thresholdNote: code === 'battery'
      ? (lang === 'am' ? '3.45 V የኃይል ክትትል የማሳያ ገደብ ነው፤ በእውነተኛው መሣሪያ ከመጠቀም በፊት መረጋገጥ አለበት።' : '3.45 V is an illustrative power-monitoring trigger; validate it against the actual hardware before deployment.')
      : (lang === 'am' ? '18% እና 35% VWC ለማሳያ ብቻ የተመረጡ ገደቦች ናቸው፤ በማሳ ያልተረጋገጡ ናቸው።' : '18% and 35% VWC are demonstration triggers, not field-validated agronomic thresholds.'),
  };
}

export function simulateScenario(records, station, { rainfallChangePct = 0, temperatureChangeC = 0, hours = 48 } = {}) {
  const ordered = [...records].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  const s = summarize(ordered);
  const advisory = getAdvisory(ordered, station);
  if (!s.latest || ['missing', 'stale', 'insufficient', 'sensor_fault'].includes(advisory.code)) {
    return { available: false, reason: 'Recent usable data are insufficient for a scenario.', baseline: [], scenario: [], settings: { rainfallChangePct, temperatureChangeC, hours }, assumptions: [] };
  }
  const settings = {
    rainfallChangePct: clamp(Number(rainfallChangePct) || 0, -100, 100),
    temperatureChangeC: clamp(Number(temperatureChangeC) || 0, -5, 5),
    hours: Math.round(clamp(Number(hours) || 48, 1, 72)),
  };
  const end = Date.parse(ordered.at(-1).timestamp);
  const reference = ordered.filter(r => isValidRecord(r) && Date.parse(r.timestamp) > end - 7 * 24 * HOUR);
  if (new Set(reference.map(r => new Date(r.timestamp).getUTCHours())).size < 24) {
    return { available: false, reason: 'The last seven simulated days do not cover every hour of the daily pattern.', baseline: [], scenario: [], settings, assumptions: [] };
  }
  const initialSoilMoisture = s.latest.soilMoisture;
  let baseSoil = initialSoilMoisture, scenarioSoil = initialSoilMoisture;
  const baseline = [], scenario = [];
  for (let i = 1; i <= settings.hours; i++) {
    const timestamp = iso(end + i * HOUR);
    const hour = new Date(timestamp).getUTCHours();
    const hourRows = reference.filter(r => new Date(r.timestamp).getUTCHours() === hour);
    const air = mean(hourRows.map(r => r.airTemperature)) ?? s.latest.airTemperature;
    const rain = mean(hourRows.map(r => r.rainfall)) ?? 0;
    const humidity = mean(hourRows.map(r => r.humidity)) ?? s.latest.humidity;
    const changedRain = rain * (1 + settings.rainfallChangePct / 100);
    baseSoil = soilStep(baseSoil, rain, air, humidity, station);
    scenarioSoil = soilStep(scenarioSoil, changedRain, air + settings.temperatureChangeC, humidity, station);
    baseline.push({ timestamp, soilMoisture: round(baseSoil), rainfall: round(rain, 3), airTemperature: round(air) });
    scenario.push({ timestamp, soilMoisture: round(scenarioSoil), rainfall: round(changedRain, 3), airTemperature: round(air + settings.temperatureChangeC) });
  }
  return {
    available: true, baseline, scenario, settings, initialSoilMoisture,
    assumptions: [
      'Baseline replays the mean hourly weather pattern from the last seven simulated days; it is not a weather forecast.',
      'The soil-water bucket, evaporation and drainage are demonstration assumptions, not calibrated to the selected district or crop.',
      'Scenario values are separate from observed simulation records. No yield, irrigation amount or probability estimate is produced.',
    ],
  };
}

function csvCell(value) {
  if (value === null || value === undefined) return '';
  let s = String(value);
  if (/^[=+@\t\r]/.test(s) || (/^-/.test(s) && !Number.isFinite(Number(s)))) s = "'" + s;
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export function toCSV(records) {
  const columns = ['data_type', 'stationId', 'timestamp_utc', 'soilMoisture_pctVWC', 'soilTemperature_C', 'airTemperature_C', 'humidity_pct', 'rainfall_mm', 'battery_V', 'qualityFlag', 'qualityReason'];
  const rows = records.map(r => ['synthetic', r.stationId, r.timestamp, ...METRIC_KEYS.map(k => r[k]), r.qualityFlag, r.qualityReason]);
  return [columns, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
