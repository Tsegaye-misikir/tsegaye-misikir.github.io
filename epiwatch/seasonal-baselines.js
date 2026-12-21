/* EpiWatch build: 2026-12-21-r4 */
/* Descriptive same-week seasonal references. No outbreak thresholds. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EpiWatchSeasonal = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const method = 'same-iso-week-v1', requiredYears = 3, windowYears = 5;
  const geography = ['region', 'zone', 'woreda'];
  function weeksIn(year) {
    const jan = new Date(Date.UTC(year, 0, 1)).getUTCDay();
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    return jan === 4 || (jan === 3 && leap) ? 53 : 52;
  }
  function validWeek(week) {
    const match = /^(19\d{2}|20\d{2})-W(\d{2})$/.exec(String(week || ''));
    return !!match && +match[2] >= 1 && +match[2] <= weeksIn(+match[1]);
  }
  function snapshot(records) {
    const roster = new Map();
    let invalidGeography = false;
    for (const record of records) {
      if (geography.some(field => typeof record[field] !== 'string' || !record[field].trim())) {
        invalidGeography = true;
        continue;
      }
      const key = JSON.stringify(geography.map(field => record[field]));
      if (!roster.has(key)) roster.set(key, []);
      roster.get(key).push(record);
    }
    let valid = 0, cases = 0, duplicates = false;
    for (const rows of roster.values()) {
      if (rows.length !== 1) { duplicates = true; continue; }
      const record = rows[0];
      const flags = Array.isArray(record.flags) ? record.flags : [];
      const countValid = value => Number.isSafeInteger(value) && value >= 0 && value <= 999999999;
      const flagsValid = record.flags === undefined || Array.isArray(record.flags);
      const deathsValid = record.deaths === undefined || (countValid(record.deaths) && record.deaths <= record.cases);
      const usable = ['On time', 'Late'].includes(record.status) &&
        countValid(record.cases) && flagsValid && deathsValid &&
        !flags.includes('Inconsistent') && !flags.includes('Missing');
      if (usable) { valid++; cases += record.cases; }
    }
    const expected = roster.size, safeSum = Number.isSafeInteger(cases);
    const complete = expected > 0 && valid === expected && !invalidGeography && !duplicates && safeSum;
    const reason = invalidGeography ? 'Invalid reporting-unit geography.' : duplicates ? 'Duplicate raw reporting-unit rows.' :
      !safeSum ? 'The case subtotal exceeds the supported numeric range.' :
      !expected ? 'No scheduled reports for this week.' : !complete ? 'Missing or unusable reports; 100% usable coverage is required.' : 'Complete reporting-unit snapshot.';
    return { expected, valid, cases: valid && safeSum ? cases : null, coverage: expected ? valid * 100 / expected : null, complete, reason, roster };
  }
  function publicSnapshot(value) {
    const { roster, ...publicValue } = value;
    return publicValue;
  }
  function evaluate(options = {}) {
    const { condition, kind, cutoff } = options;
    const result = {
      status: 'unsupported', label: 'Select a single disease', reason: 'Seasonal references compare one disease case indicator only.',
      condition, cutoff, method, requiredYears, windowYears,
      current: { expected: 0, valid: 0, cases: null, coverage: null, complete: false },
      years: [], eligibleYears: 0, mean: null, median: null, minimum: null, maximum: null, comparison: null, delta: null, ratio: null
    };
    if (kind !== 'condition' || !condition || condition === 'All conditions') return result;
    if (!validWeek(cutoff)) return { ...result, status: 'invalid_reference', label: 'Invalid reference week', reason: 'Use a valid ISO reporting week.' };
    const scope = Array.isArray(options.scope) ? options.scope : [];
    if (scope.length > geography.length || scope.some(value => typeof value !== 'string' || !value.trim())) {
      return { ...result, status: 'invalid_reference', label: 'Invalid geography', reason: 'Use an exact region, zone and district path.' };
    }
    const year = +cutoff.slice(0, 4), isoWeek = cutoff.slice(6);
    const wanted = new Set([cutoff, ...Array.from({ length: windowYears }, (_, i) => `${year - windowYears + i}-W${isoWeek}`)]);
    const grouped = new Map();
    for (const row of Array.isArray(options.records) ? options.records : []) {
      if (!row || row.outside || row.condition !== condition || !wanted.has(row.week) || !scope.every((value, index) => row[geography[index]] === value)) continue;
      if (!grouped.has(row.week)) grouped.set(row.week, []);
      grouped.get(row.week).push(row);
    }
    const current = snapshot(grouped.get(cutoff) || []);
    result.current = publicSnapshot(current);
    for (let previous = year - windowYears; previous < year; previous++) {
      const historicalWeek = `${previous}-W${isoWeek}`;
      const historical = snapshot(validWeek(historicalWeek) ? grouped.get(historicalWeek) || [] : []);
      const sameRoster = current.expected > 0 && current.expected === historical.expected && [...current.roster.keys()].every(key => historical.roster.has(key));
      const eligible = validWeek(historicalWeek) && historical.complete && sameRoster;
      const reason = !validWeek(historicalWeek) ? (isoWeek === '53' ? 'This ISO year has no week 53; no substitute week is used.' : 'Outside the supported reporting-year range.') :
        !historical.complete ? historical.reason : !sameRoster ? 'Reporting-unit roster differs from the current week.' :
          'Eligible: complete counts and the same reporting-unit roster.';
      result.years.push({ year: previous, week: historicalWeek, ...publicSnapshot(historical), eligible, reason });
    }
    const values = result.years.filter(value => value.eligible).map(value => value.cases).sort((a, b) => a - b);
    result.eligibleYears = values.length;
    if (!current.complete) return { ...result, status: 'incomplete_current', label: 'Current week incomplete', reason: current.reason };
    if (values.length < requiredYears) return {
      ...result, status: 'insufficient_history', label: 'Insufficient seasonal history',
      reason: `${values.length} of ${windowYears} prior years are eligible. At least ${requiredYears} complete same-week observations with the same reporting-unit roster are required.`
    };
    const sum = values.reduce((total, value) => total + value, 0);
    result.mean = Number.isSafeInteger(sum) ? sum / values.length : values.reduce((mean, value) => mean + value / values.length, 0);
    const middle = Math.floor(values.length / 2);
    result.median = values.length % 2 ? values[middle] : values[middle - 1] / 2 + values[middle] / 2;
    result.minimum = values[0]; result.maximum = values[values.length - 1];
    result.comparison = current.cases > result.maximum ? 'above_range' : current.cases < result.minimum ? 'below_range' : 'within_range';
    result.delta = current.cases - result.mean;
    result.ratio = result.mean > 0 ? current.cases / result.mean : null;
    result.status = values.length === windowYears ? 'available' : 'partial_reference';
    result.label = values.length === windowYears ? 'Five-year seasonal reference' : `Partial reference (${values.length} of ${windowYears} years)`;
    result.reason = 'Descriptive comparison only. The observed historical range is not an outbreak threshold or a prediction interval.';
    return result;
  }
  return Object.freeze({ evaluate, validWeek, weeksIn, method, requiredYears, windowYears });
});
