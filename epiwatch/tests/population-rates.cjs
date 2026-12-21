const { test } = require('node:test');
const assert = require('node:assert/strict');
const rates = require('../population-rates.js');
const raw = overrides => ({ region: 'Afar', zone: '', woreda: '', condition: 'Malaria', population: '20000', valid_from: '2026-W01', valid_to: '2026-W53', reference_year: '2026', source: 'Synthetic district register', ...overrides });
const options = { conditions: ['Malaria', 'Measles'], scopes: [[], ['Afar'], ['Afar', 'Kilbati (Zone 2)', 'Wasama']] };
const valid = overrides => rates.validateRecords([raw(overrides)], options)[0];
const assessment = overrides => rates.assess({ condition: 'Malaria', kind: 'condition', cases: 30, expected: 10, valid: 10, denominator: valid(), start: '2026-W48', end: '2026-W49', ...overrides });

test('population rates compare counts against declared denominators without rounding the calculation', () => {
  const result = assessment();
  assert.equal(result.value, 150); assert.equal(result.population, 20000); assert.equal(result.coverage, 100);
  assert.equal(result.status, 'available');
  assert.equal(assessment({ denominator: valid({ population: '30000' }), cases: 10 }).value, 100 / 3);
});

test('incomplete reporting remains visible and is never inflated to full coverage', () => {
  const result = assessment({ expected: 10, valid: 5 });
  assert.equal(result.value, 150); assert.equal(result.coverage, 50); assert.equal(result.status, 'partial');
  assert.match(result.reason, /without adjustment/);
});

test('reported zero remains zero while missing or unusable counts have no rate', () => {
  assert.equal(assessment({ cases: 0 }).value, 0);
  for (const values of [{ cases: null }, { cases: NaN }, { cases: -1 }, { cases: 2.5 }, { cases: 0, valid: 0 }, { valid: 11 }, { expected: 0 }, { valid: null }]) {
    assert.equal(assessment(values).value, null, JSON.stringify(values));
  }
});

test('aggregate, event and mortality counts cannot receive a generic population rate', () => {
  for (const values of [{ aggregate: true }, { kind: 'event' }, { kind: 'mortality' }]) {
    assert.equal(assessment(values).status, 'unavailable'); assert.equal(assessment(values).value, null);
  }
});

test('denominators match exact indicator, geographic scope and the full requested period', () => {
  const rows = rates.validateRecords([raw(), raw({ region: '', population: '100000' }), raw({ condition: 'Measles', population: '10000' })], options);
  assert.equal(rates.find(rows, 'Malaria', ['Afar'], '2026-W48', '2026-W49').population, 20000);
  assert.equal(rates.find(rows, 'Malaria', [], '2026-W48', '2026-W49').population, 100000);
  assert.equal(rates.find(rows, 'Measles', ['Afar'], '2026-W48', '2026-W49').population, 10000);
  assert.equal(rates.find(rows, 'Malaria', ['Afar', 'Kilbati (Zone 2)', 'Wasama'], '2026-W48', '2026-W49'), null);
  assert.equal(rates.find(rows, 'Malaria', ['Afar'], '2025-W52', '2026-W49'), null);
  assert.equal(rates.find(rows, 'Malaria', ['Afar'], '2026-W48', '2027-W01'), null);
});

test('expired, missing or differently classified denominators cannot produce a rate', () => {
  for (const values of [{ denominator: null }, { denominator: valid({ condition: 'Measles' }) }, { denominator: { ...valid(), valid_from: undefined } }, { denominator: { ...valid(), reference_year: undefined } }, { denominator: { ...valid(), source: '' } }, { denominator: { ...valid(), population: 10000000000 } }, { start: '2025-W52' }, { end: '2027-W01' }, { start: '2026-W50', end: '2026-W49' }]) {
    assert.equal(assessment(values).value, null);
  }
});

test('population inputs reject invalid numbers, unsupported scope and missing provenance', () => {
  for (const values of [{ population: '0' }, { population: '-1' }, { population: '1.5' }, { population: '1e5' }, { population: '10000000000' }, { source: '' }, { reference_year: '' }, { condition: 'All conditions' }, { region: 'Unknown' }, { region: '', zone: 'Kilbati (Zone 2)' }]) {
    assert.throws(() => valid(values), /Population row/);
  }
});

test('overlapping denominator intervals are rejected but distinct periods are usable', () => {
  assert.throws(() => rates.validateRecords([raw(), raw({ valid_from: '2026-W20' })], options), /overlaps/);
  const rows = rates.validateRecords([raw({ valid_to: '2026-W26' }), raw({ valid_from: '2026-W27' })], options);
  assert.equal(rows.length, 2);
  assert.equal(rates.find(rows, 'Malaria', ['Afar'], '2026-W26', '2026-W27'), null);
});

test('ISO-week validity respects actual 52 and 53 week years', () => {
  assert.equal(rates.validWeek('2026-W53'), true);
  for (const week of ['2025-W53', '2026-W00', '2026-W54', '2026-W1', '2026-12-01']) assert.equal(rates.validWeek(week), false);
  assert.throws(() => valid({ valid_from: '2026-W49', valid_to: '2026-W48' }), /interval/);
});

test('population CSV supports BOM and quoted provenance while rejecting malformed rows atomically', () => {
  const csv = '\uFEFF' + rates.columns.join(',') + '\r\nAfar,,,Malaria,20000,2026-W01,2026-W53,2026,"Synthetic, \"\"reviewed\"\" register"';
  const records = rates.validateRecords(rates.parseCSV(csv), options);
  assert.equal(records[0].source, 'Synthetic, "reviewed" register');
  for (const text of [csv + '\r\nAfar,,,Malaria,broken', csv + '"', 'region,region\nAfar,Afar', csv.replace('"Synthetic,', '"Unclosed Synthetic,').slice(0, -1)]) assert.throws(() => rates.parseCSV(text));
});

test('validation and assessment do not mutate source or validated population records', () => {
  const input = [raw()], before = JSON.stringify(input), records = rates.validateRecords(input, options);
  assessment({ denominator: records[0] });
  assert.equal(JSON.stringify(input), before); assert.equal(Object.isFrozen(records), true); assert.equal(Object.isFrozen(records[0]), true);
});
