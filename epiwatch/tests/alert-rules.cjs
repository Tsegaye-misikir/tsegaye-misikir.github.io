const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const api = require('../surveillance-rules.js');
const input = (extra = {}) => ({ condition: 'Cholera', cases: 1, expected: 4, valid: 4, ...extra });

test('public rules are versioned, immutable and linked to individual guideline pages', () => {
  assert.equal(api.rules.length, 22);
  assert.ok(Object.isFrozen(api));
  assert.ok(Object.isFrozen(api.rules));
  for (const rule of api.rules) {
    assert.equal(rule.version, api.version);
    assert.match(rule.source, /#page=\d+$/);
    assert.ok(Object.isFrozen(rule));
  }
  assert.equal(new Set(api.rules.map(rule => rule.id)).size, api.rules.length);
});

test('unclassified positive counts request review without claiming a threshold crossing', () => {
  for (const rule of api.rules.filter(rule => rule.type === 'single-suspected-case')) {
    const result = api.evaluate(input({ condition: rule.condition, cases: 500 }));
    assert.equal(result.status, 'review');
    assert.equal(result.needsReview, true);
    assert.equal(result.thresholdMet, null);
    assert.match(result.label, /classification unavailable/);
    assert.equal(result.ruleId, rule.id);
  }
});

test('one explicitly suspected case crosses the single-case alert threshold', () => {
  const result = api.evaluate(input({ classification: 'suspected' }));
  assert.equal(result.status, 'alert');
  assert.equal(result.thresholdMet, true);
  assert.equal(result.needsReview, true);
  assert.match(result.detail, /does not confirm an outbreak/);
});

test('confirmed cases remain actionable review candidates without certifying an outbreak', () => {
  const result = api.evaluate(input({ classification: 'confirmed' }));
  assert.equal(result.status, 'review');
  assert.equal(result.needsReview, true);
  assert.equal(result.actionStatus, 'not_assessed');
  assert.equal(result.thresholdMet, null);
});

test('reporting status cannot be mistaken for case classification', () => {
  for (const classification of ['On time', 'Late', 'confirmed?', null, '', 'unspecified']) {
    const result = api.evaluate(input({ classification }));
    assert.equal(result.status, 'review');
    assert.equal(result.thresholdMet, null);
  }
});

test('missing and invalid counts do not trigger an alert or become zero', () => {
  for (const cases of [null, undefined, NaN, Infinity, -1, 1.1, '1', '', Number.MAX_SAFE_INTEGER + 1]) {
    const result = api.evaluate(input({ cases, classification: 'suspected' }));
    assert.equal(result.status, 'insufficient_data');
    assert.equal(result.needsReview, false);
    assert.equal(result.thresholdMet, null);
  }
});

test('complete zero reporting is described as reported zero rather than all-clear', () => {
  const result = api.evaluate(input({ cases: 0, classification: 'suspected' }));
  assert.equal(result.status, 'no_signal');
  assert.equal(result.thresholdMet, false);
  assert.equal(result.label, 'No reported cases');
  assert.match(result.detail, /not an all-clear/);
});

test('zero with missing reports remains insufficient data', () => {
  const result = api.evaluate(input({ cases: 0, valid: 3 }));
  assert.equal(result.status, 'insufficient_data');
  assert.equal(result.thresholdMet, null);
  assert.match(result.detail, /3 of 4/);
});

test('positive counts in incomplete reporting still require prompt review', () => {
  const result = api.evaluate(input({ valid: 1, classification: 'suspected' }));
  assert.equal(result.status, 'alert');
  assert.equal(result.needsReview, true);
  assert.match(result.detail, /1 of 4/);
});

test('zero and positive counts with no usable or contradictory coverage are unassessed', () => {
  for (const coverage of [{ expected: 0, valid: 0 }, { valid: 0 }, { valid: 5 }, { expected: -1 }, { valid: null }, { expected: undefined }]) {
    const result = api.evaluate(input({ ...coverage, classification: 'suspected' }));
    assert.equal(result.status, 'insufficient_data');
    assert.equal(result.thresholdMet, null);
    assert.equal(result.needsReview, false);
  }
});

test('unknown coverage cannot support a negative assessment but preserves positive signals', () => {
  const positive = api.evaluate({ condition: 'Cholera', cases: 1 });
  assert.equal(positive.status, 'review');
  assert.match(positive.detail, /coverage is unknown/);
  const zero = api.evaluate({ condition: 'Cholera', cases: 0 });
  assert.equal(zero.status, 'insufficient_data');
});

test('weekly measles counts never become a monthly action threshold', () => {
  for (const classification of ['unspecified', 'suspected', 'confirmed']) {
    const result = api.evaluate(input({ condition: 'Measles', cases: 500, classification }));
    assert.equal(result.actionStatus, 'not_assessed');
    assert.match(result.actionDetail, /dated, classified case records/);
    assert.match(result.actionThreshold, /5 suspected cases or 3 confirmed cases/);
  }
});

test('malaria cannot acquire a seasonal assessment from a short series or supplied count', () => {
  const result = api.evaluate(input({ condition: 'Malaria', cases: 80000, seasonalHistory: Array(49).fill(1) }));
  assert.equal(result.status, 'not_assessed');
  assert.equal(result.thresholdMet, null);
  assert.equal(result.needsReview, false);
  assert.match(result.detail, /historical baseline/);
});

test('unsupported conditions and aggregate labels never receive a generic disease threshold', () => {
  for (const condition of ['All', 'National priorities (36)', 'New diabetes cases', 'Unknown', '', null]) {
    const result = api.evaluate(input({ condition }));
    assert.equal(result.status, 'not_assessed');
    assert.equal(result.ruleId, null);
    assert.equal(result.thresholdMet, null);
  }
});

test('canonical names are case-insensitive without inventing aliases', () => {
  assert.equal(api.evaluate(input({ condition: '  CHOLERA ' })).ruleId, 'phem-2022-cholera');
  assert.equal(api.evaluate(input({ condition: 'acute watery diarrhoea' })).status, 'not_assessed');
});

test('evaluation leaves supplied data and other evaluations unchanged', () => {
  const supplied = Object.freeze(input());
  const first = api.evaluate(supplied);
  first.status = 'changed';
  assert.equal(api.evaluate(supplied).status, 'review');
  assert.equal(supplied.cases, 1);
});

test('every single-event alert row of Table 4-5 has a rule on its cited page', () => {
  const page = name => Number(api.rules.find(rule => rule.condition === name)?.source.split('#page=')[1]);
  for (const name of ['Dengue fever', 'COVID-19', 'Chikungunya', 'Smallpox', 'Dracunculiasis (Guinea worm)', 'Adverse events following immunization', 'Rabies']) assert.equal(page(name), 78, name);
  for (const name of ['Ebola disease', 'Marburg virus disease', 'Lassa fever']) {
    assert.equal(page(name), 79, name);
    assert.equal(api.evaluate({ condition: name, cases: 1 }).parent, 'Viral hemorrhagic fever');
  }
  for (const name of ['Maternal death', 'Perinatal death']) assert.equal(page(name), 80, name);
});

test('a single reported death meets the death alert threshold without case classification', () => {
  const result = api.evaluate(input({ condition: 'Maternal death', valid: 3 }));
  assert.equal(result.status, 'alert');
  assert.equal(result.thresholdMet, true);
  assert.match(result.detail, /3 of 4/);
  assert.equal(result.actionStatus, 'not_assessed');
  assert.equal(api.evaluate(input({ condition: 'Maternal death', cases: 0 })).label, 'No reported deaths');
});

test('zero rabies cases never implies that no exposure occurred', () => {
  const zero = api.evaluate(input({ condition: 'Rabies', cases: 0 }));
  assert.equal(zero.status, 'not_assessed');
  assert.equal(zero.thresholdMet, null);
  assert.equal(api.evaluate(input({ condition: 'Rabies' })).needsReview, true);
});

test('conflicting positive reports request review without supplying a count or threshold result', () => {
  for (const extra of [{ cases: null, valid: 0 }, { cases: 0, valid: 3 }]) {
    const result = api.evaluate(input({ ...extra, conflictingPositive: 1 }));
    assert.equal(result.status, 'review');
    assert.equal(result.needsReview, true);
    assert.equal(result.thresholdMet, null);
    assert.match(result.label, /conflicting positive/);
  }
  assert.match(api.evaluate(input({ cases: 2, valid: 3, conflictingPositive: 1 })).detail, /1 report has positive but inconsistent/);
  assert.equal(api.evaluate(input({ condition: 'Malaria', cases: null, conflictingPositive: 1 })).needsReview, false);
});

test('browser and CommonJS exports provide identical rule results', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../surveillance-rules.js'), 'utf8'), context);
  assert.equal(context.EpiWatchSurveillance.version, api.version);
  assert.equal(JSON.stringify(context.EpiWatchSurveillance.evaluate(input())), JSON.stringify(api.evaluate(input())));
});
