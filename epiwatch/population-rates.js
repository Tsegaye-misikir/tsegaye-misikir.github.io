// EpiWatch build: 2026-12-21-r1
// Reported-case rates, not incidence or attack rates. No imputation for missing reports.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EpiWatchPopulation = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const columns = Object.freeze(['region','zone','woreda','condition','population','valid_from','valid_to','reference_year','source']);
  const fields = ['region','zone','woreda'];
  const scopeKey = path => JSON.stringify(path);
  const pathOf = row => fields.map(k => row[k] || '').filter(Boolean);
  function validWeek(value) {
    if (typeof value !== 'string' || !/^(19|20|21)\d{2}-W\d{2}$/.test(value)) return false;
    const year = +value.slice(0,4), week = +value.slice(6);
    const jan = new Date(Date.UTC(year,0,1)).getUTCDay();
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    return week >= 1 && week <= (jan === 4 || (jan === 3 && leap) ? 53 : 52);
  }
  function parseCSV(text) {
    if (typeof text !== 'string' || !text.trim()) throw Error('The population CSV is empty.');
    if (text.length > 1000000) throw Error('Use a population CSV smaller than 1 million characters.');
    const rows = [], input = text.replace(/^\uFEFF/, '');
    let row = [], field = '', quoted = false, closed = false;
    function pushRow() { row.push(field); if (row.some(v => v.trim())) rows.push(row); row = []; field = ''; closed = false; }
    for (let i = 0; i < input.length; i++) {
      const c = input[i];
      if (quoted) {
        if (c === '"' && input[i+1] === '"') { field += '"'; i++; }
        else if (c === '"') { quoted = false; closed = true; }
        else field += c;
      } else if (c === ',') { row.push(field); field = ''; closed = false; }
      else if (c === '\r' || c === '\n') { if (c === '\r' && input[i+1] === '\n') i++; pushRow(); }
      else if (c === '"' && !field && !closed) quoted = true;
      else if (closed || c === '"') throw Error('Malformed quoting in the population CSV.');
      else field += c;
    }
    if (quoted) throw Error('Unclosed quote in the population CSV.');
    if (field || row.length) pushRow();
    const header = (rows.shift() || []).map(x => x.trim().toLowerCase());
    if (header.length !== columns.length || new Set(header).size !== columns.length || columns.some(k => !header.includes(k))) throw Error('Use exactly these columns: ' + columns.join(', ') + '.');
    if (!rows.length || rows.length > 5000) throw Error('Use between 1 and 5,000 population rows.');
    return rows.map((values, i) => {
      if (values.length !== header.length) throw Error('Population row ' + (i+2) + ' has the wrong number of columns.');
      return Object.fromEntries(header.map((key,j) => [key, values[j].trim()]));
    });
  }
  function validateRecords(records, options = {}) {
    if (!Array.isArray(records) || records.length > 5000) throw Error('Use at most 5,000 population rows.');
    const known = options.conditions && new Set(options.conditions);
    const scopes = options.scopes && new Set(options.scopes.map(scopeKey));
    const grouped = new Map();
    const result = records.map((input, index) => {
      const row = Object.fromEntries(columns.map(k => [k, String(input[k] ?? '').trim()]));
      const fail = message => { throw Error('Population row ' + (index+1) + ': ' + message); };
      if (!row.condition || (known && !known.has(row.condition))) fail('choose a supported case indicator.');
      if ((row.zone && !row.region) || (row.woreda && !row.zone)) fail('provide each parent area.');
      if (scopes && !scopes.has(scopeKey(pathOf(row)))) fail('the area does not match this reporting dataset.');
      if (!/^\d+$/.test(row.population) || !Number.isSafeInteger(+row.population) || +row.population < 1 || +row.population > 9999999999) fail('population must be a positive whole number, at most 9,999,999,999.');
      if (!validWeek(row.valid_from) || !validWeek(row.valid_to) || row.valid_from > row.valid_to) fail('use a valid inclusive ISO-week interval.');
      if (!/^\d{4}$/.test(row.reference_year) || +row.reference_year < 1900 || +row.reference_year > 2199) fail('provide the population reference year (1900–2199).');
      if (!row.source || row.source.length > 500) fail('provide a source of at most 500 characters.');
      row.population = +row.population; row.reference_year = +row.reference_year;
      const key = JSON.stringify([row.condition, ...pathOf(row)]);
      const previous = grouped.get(key) || [];
      if (previous.some(r => row.valid_from <= r.valid_to && row.valid_to >= r.valid_from)) fail('validity overlaps another denominator for the same indicator and area.');
      previous.push(row); grouped.set(key, previous);
      return Object.freeze(row);
    });
    return Object.freeze(result);
  }
  function find(records, condition, path, start, end) {
    return records.find(r => r.condition === condition && scopeKey(pathOf(r)) === scopeKey(path) && r.valid_from <= start && r.valid_to >= end) || null;
  }
  function assess({condition, kind, aggregate = false, cases, expected, valid, denominator, start, end}) {
    const coverage = Number.isInteger(expected) && expected > 0 && Number.isInteger(valid) && valid >= 0 && valid <= expected ? valid * 100 / expected : null;
    const result = {value:null, population:null, coverage, status:'unavailable', reason:'', denominator:null};
    const unavailable = reason => ({...result, reason});
    if (aggregate || kind !== 'condition') return unavailable('Rates require one case indicator; event and mortality indicators need other denominators.');
    if (!denominator) return unavailable('No matching population denominator for this indicator, area and period.');
    if (denominator.condition !== condition || !validWeek(start) || !validWeek(end) || start > end || !validWeek(denominator.valid_from) || !validWeek(denominator.valid_to) || denominator.valid_from > start || denominator.valid_to < end) return unavailable('The population denominator does not cover this indicator and period.');
    if (!Number.isSafeInteger(denominator.population) || denominator.population <= 0 || denominator.population > 9999999999 || typeof denominator.source !== 'string' || !denominator.source.trim() || denominator.source.length > 500 || !Number.isInteger(denominator.reference_year) || denominator.reference_year < 1900 || denominator.reference_year > 2199) return unavailable('The population denominator is invalid.');
    if (!Number.isSafeInteger(cases) || cases < 0 || coverage == null || valid === 0) return unavailable('No usable count or reporting coverage for this period.');
    return {value:cases * 100000 / denominator.population, population:denominator.population, coverage,
      status:valid < expected ? 'partial' : 'available', denominator,
      reason:valid < expected ? 'Incomplete reports: this rate uses available counts without adjustment.' : 'Reported-case rate; not incidence or an attack rate.'};
  }
  return Object.freeze({columns, parseCSV, validateRecords, find, assess, validWeek, pathOf});
});
