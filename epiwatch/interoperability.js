// EpiWatch build: 2026-12-21-r2
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EpiWatchInterop = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const schema = 'epiwatch-dhis2-mapping-v1';
  const uid = /^[A-Za-z][A-Za-z0-9]{10}$/;
  const geography = ['region', 'zone', 'woreda'];
  const pathKey = row => JSON.stringify(geography.map(k => row[k]));
  const measureKey = row => JSON.stringify([row.condition, row.measure]);
  const measures = kind => kind === 'death' ? ['deaths'] : kind === 'event' ? ['events', 'deaths'] : ['cases', 'deaths'];
  const fail = message => { throw new Error(message); };
  const freeze = object => { Object.values(object).forEach(v => { if (v && typeof v === 'object') freeze(v); }); return Object.freeze(object); };
  const text = (value, field) => typeof value === 'string' && value.trim() && value.length <= 500 ? value : fail('Supply ' + field + ' as non-empty text (up to 500 characters).');
  function catalogue(conditions) {
    if (!Array.isArray(conditions)) fail('Supply the source condition catalogue.');
    const result = new Map();
    conditions.forEach(c => {
      if (!c || !['condition', 'event', 'death'].includes(c.kind)) fail('Unknown condition kind.');
      text(c.name, 'condition name');
      if (result.has(c.name)) fail('Duplicate source condition: ' + c.name);
      result.set(c.name, c.kind);
    });
    return result;
  }
  function dhisPeriod(week) {
    const m = /^(\d{4})-W(\d{2})$/.exec(week);
    if (!m) fail('Use an ISO week such as 2026-W01.');
    const year = +m[1], number = +m[2], jan = new Date(Date.UTC(year, 0, 1)).getUTCDay();
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const max = jan === 4 || (jan === 3 && leap) ? 53 : 52;
    if (year < 1900 || year > 2099 || number < 1 || number > max) fail('Invalid ISO week: ' + week);
    return m[1] + 'W' + number;
  }
  function weekEnding(week) {
    dhisPeriod(week);
    const day = new Date(Date.UTC(+week.slice(0, 4), 0, 4));
    day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7) + (+week.slice(6) - 1) * 7 + 6);
    return day.toISOString().slice(0, 10);
  }
  function validateMapping(input, {conditions, places} = {}) {
    const kinds = catalogue(conditions);
    if (!Array.isArray(places)) fail('Supply the source reporting-unit roster.');
    const knownPlaces = new Set(places.map(pathKey));
    if (!input || input.schema !== schema) fail('Expected mapping schema ' + schema + '.');
    text(input.name, 'mapping name');
    if (!Array.isArray(input.orgUnits) || input.orgUnits.length > 20000 || !Array.isArray(input.dataElements) || input.dataElements.length > 1000) fail('Mapping requires orgUnits and dataElements arrays within the supported limits.');
    const paths = new Set(), units = new Set(), indicators = new Set(), destinations = new Set();
    const orgUnits = input.orgUnits.map((r, i) => {
      if (!r || typeof r !== 'object') fail('Invalid orgUnits entry ' + (i + 1));
      geography.forEach(k => text(r[k], k));
      const path = pathKey(r);
      if (!knownPlaces.has(path)) fail('Unknown source reporting unit: ' + geography.map(k => r[k]).join(' / '));
      if (!uid.test(r.orgUnit)) fail('Invalid orgUnit UID for ' + r.woreda + ': use an 11-character, letter-first DHIS2 UID.');
      if (paths.has(path) || units.has(r.orgUnit)) fail('Duplicate organisation-unit mapping or destination collision: ' + r.woreda);
      paths.add(path); units.add(r.orgUnit);
      return {...Object.fromEntries(geography.map(k => [k, r[k]])), orgUnit:r.orgUnit};
    });
    const dataElements = input.dataElements.map((r, i) => {
      if (!r || typeof r !== 'object') fail('Invalid dataElements entry ' + (i + 1));
      if (!kinds.has(r.condition)) fail('Unknown source condition: ' + r.condition);
      if (!measures(kinds.get(r.condition)).includes(r.measure)) fail('Invalid measure for ' + r.condition + ': ' + r.measure);
      ['dataElement', 'categoryOptionCombo', 'attributeOptionCombo'].forEach(k => {
        if (!uid.test(r[k])) fail('Invalid ' + k + ' UID for ' + r.condition + ' / ' + r.measure + '. Every target UID must be explicit.');
      });
      const key = measureKey(r), destination = JSON.stringify([r.dataElement, r.categoryOptionCombo, r.attributeOptionCombo]);
      if (indicators.has(key) || destinations.has(destination)) fail('Duplicate measure mapping or destination collision: ' + r.condition + ' / ' + r.measure);
      indicators.add(key); destinations.add(destination);
      return Object.fromEntries(['condition', 'measure', 'dataElement', 'categoryOptionCombo', 'attributeOptionCombo'].map(k => [k, r[k]]));
    });
    return freeze({schema, name:input.name, orgUnits, dataElements});
  }
  function classify(row, kinds) {
    if (row.outside) return 'outside';
    if (row.status === 'Missing') return 'missing';
    const kind = kinds.get(row.condition);
    const flags = row.flags == null ? [] : row.flags;
    const countValid = value => Number.isSafeInteger(value) && value >= 0 && value <= 999999999;
    if (!Array.isArray(flags) || flags.some(f => typeof f !== 'string') || !kind || geography.some(k => typeof row[k] !== 'string' || !row[k].trim()) || !['On time', 'Late'].includes(row.status) || !countValid(row.cases) || !countValid(row.deaths) || row.deaths > row.cases || (kind === 'death' && row.cases !== row.deaths) || flags.includes('Inconsistent') || flags.includes('Missing')) return 'invalid';
    try { dhisPeriod(row.week); } catch (_) { return 'invalid'; }
    return 'usable';
  }
  function source(row) { return Object.fromEntries(['week', ...geography, 'condition'].map(k => [k, row[k]])); }
  function sourceKey(row) { return JSON.stringify([row.week, ...geography.map(k => row[k]), row.condition]); }
  function initialCounts() { return {selectedRecords:0, usableRecords:0, missingRecords:0, invalidRecords:0, outsideRecords:0, candidateValues:0, mappedValues:0, unmappedValues:0, collisionValues:0}; }
  function build({rows, mapping = null, conditions, places, context = {}}) {
    const kinds = catalogue(conditions), counts = initialCounts(), issues = [], values = [];
    const validMapping = mapping ? validateMapping(mapping, {conditions, places}) : null;
    const orgUnits = new Map((validMapping?.orgUnits || []).map(r => [pathKey(r), r.orgUnit]));
    const dataElements = new Map((validMapping?.dataElements || []).map(r => [measureKey(r), r]));
    const seenSources = new Set(), repeatedSources = new Set(), seenDestinations = new Set();
    for (const row of rows) {
      if (row.outside) continue;
      const key = sourceKey(row);
      if (seenSources.has(key)) repeatedSources.add(key);
      seenSources.add(key);
    }
    for (const row of rows) {
      counts.selectedRecords++;
      const state = classify(row, kinds);
      counts[state + 'Records']++;
      if (state !== 'usable') { issues.push({type:state, ...source(row), reason:state === 'missing' ? 'Missing report; no values exported.' : state === 'outside' ? 'Outside the reporting roster; excluded.' : 'Unusable counts, status or week; no values exported.'}); continue; }
      const repeated = repeatedSources.has(sourceKey(row));
      for (const measure of measures(kinds.get(row.condition))) {
        counts.candidateValues++;
        const orgUnit = orgUnits.get(pathKey(row)), mapped = dataElements.get(measureKey({condition:row.condition, measure}));
        if (!orgUnit || !mapped) {
          counts.unmappedValues++;
          issues.push({type:'unmapped', ...source(row), measure, reason:!orgUnit && !mapped ? 'Organisation unit and measure are unmapped.' : !orgUnit ? 'Organisation unit is unmapped.' : 'Measure is unmapped.'});
          continue;
        }
        const dataValue = {dataElement:mapped.dataElement, period:dhisPeriod(row.week), orgUnit, categoryOptionCombo:mapped.categoryOptionCombo, attributeOptionCombo:mapped.attributeOptionCombo, value:String(measure === 'deaths' ? row.deaths : row.cases)};
        const destination = JSON.stringify([dataValue.dataElement, dataValue.period, orgUnit, dataValue.categoryOptionCombo, dataValue.attributeOptionCombo]);
        if (repeated || seenDestinations.has(destination)) {
          counts.collisionValues++;
          issues.push({type:'collision', ...source(row), measure, reason:'More than one source value reaches this destination. Export blocked; resolve the source or mapping.'});
          continue;
        }
        seenDestinations.add(destination); values.push(dataValue); counts.mappedValues++;
      }
    }
    const ok = !!values.length && counts.unmappedValues === 0 && counts.collisionValues === 0;
    const manifest = {schema:'epiwatch-export-audit-v1', build:'2026-12-21-r2', context:JSON.parse(JSON.stringify(context)), mapping:validMapping, counts:{...counts}, dhis2ExportReady:ok, idsrExportReady:counts.selectedRecords > counts.outsideRecords, issues,
      limitations:['Format-compatible files; not validated against a live DHIS2 instance.', 'Missing and unusable reports are excluded, never replaced with zero.', 'No dataset-completion registration is created.', 'IDSR exchange columns require adaptation to the receiving national form.']};
    return {ok, payload:ok ? {dataValues:values} : null, issues, counts, manifest};
  }
  const idsrHeaders = ['iso_week', 'dhis2_period', 'week_ending', 'region', 'zone', 'local_unit', 'condition', 'indicator_kind', 'reported_cases', 'reported_events', 'reported_deaths', 'reporting_status', 'expected_report', 'received_report', 'on_time_report', 'usable_report', 'quality_flags', 'case_classification', 'laboratory_confirmed_cases', 'dataset', 'source_version'];
  function idsr({rows, conditions, context = {}}) {
    const kinds = catalogue(conditions), counts = initialCounts(), output = [];
    for (const row of rows) {
      counts.selectedRecords++;
      const state = classify(row, kinds); counts[state + 'Records']++;
      if (state === 'outside') continue;
      const kind = kinds.get(row.condition) || 'unknown', usable = state === 'usable';
      let period = '', ending = '';
      try { period = dhisPeriod(row.week); ending = weekEnding(row.week); } catch (_) {}
      output.push([row.week, period, ending, row.region, row.zone, row.woreda, row.condition, kind,
        usable && kind === 'condition' ? row.cases : '', usable && kind === 'event' ? row.cases : '', usable ? row.deaths : '', row.status,
        1, ['On time', 'Late'].includes(row.status) ? 1 : 0, row.status === 'On time' ? 1 : 0, usable ? 1 : 0,
        [...new Set([...(Array.isArray(row.flags) ? row.flags.filter(f => typeof f === 'string') : []), ...(state === 'invalid' ? ['Unusable counts or period'] : [])])].join('; '), 'Not supplied', '', context.dataset || '', context.sourceVersion || '']);
    }
    return {headers:idsrHeaders.slice(), rows:output, counts};
  }
  function csv(rows) {
    return '\ufeff' + rows.map(row => row.map(value => {
      let s = value == null ? '' : String(value);
      if (typeof value === 'string' && /^\s*[=+@-]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }).join(',')).join('\r\n') + '\r\n';
  }
  function dhisCSV(payload) {
    const keys = ['dataElement', 'period', 'orgUnit', 'categoryOptionCombo', 'attributeOptionCombo', 'value'];
    return csv([keys.map(k => k.toLowerCase()), ...payload.dataValues.map(r => keys.map(k => r[k]))]);
  }
  function template({rows, conditions, name = 'Replace with destination mapping name'}) {
    const kinds = catalogue(conditions), selected = new Set(rows.map(r => r.condition));
    const paths = new Map(rows.filter(r => !r.outside).map(r => [pathKey(r), Object.fromEntries(geography.map(k => [k, r[k]]))]));
    return {schema, name, orgUnits:[...paths.values()].map(r => ({...r, orgUnit:''})), dataElements:[...kinds].filter(([name]) => selected.has(name)).flatMap(([condition, kind]) => measures(kind).map(measure => ({condition, measure, dataElement:'', categoryOptionCombo:'', attributeOptionCombo:''})))};
  }
  return Object.freeze({schema, validateMapping, build, idsr, dhisPeriod, weekEnding, csv, dhisCSV, template});
});
