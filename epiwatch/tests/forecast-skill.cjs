// Exercise the production calculations/renderers without a browser dependency.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
function section(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, `Production section exists: ${start}`);
  return html.slice(a, b);
}
function harness(extra = {}) {
  const ctx = vm.createContext({
    horizon: 1,
    n: x => Number.isFinite(x) ? Math.round(x).toLocaleString('en') : '–',
    forecastNumber: x => Number.isFinite(x) ? Math.round(x).toString() : '–',
    esc: x => String(x ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;'),
    icon: () => '',
    btn: (action, label, _icon, cls, attr) => `<button data-act="${action}" class="${cls}" ${attr}>${label}</button>`,
    ...extra,
  });
  vm.runInContext(section('function forecastSkill(', 'function forecastPlot('), ctx);
  return ctx;
}
const evaluated = (mae, naiveMae, overrides = {}) => ({
  ok: true, h: 1, week: '2026-W50', tests: 12, mae, naiveMae,
  prediction: 100, low: 80, high: 120, factors: [], errors: [], ...overrides,
});

test('eligibility does not imply skill, including equal and zero baseline errors', () => {
  const c = harness();
  for (const [mae, baseline] of [[11, 10], [10, 10], [0, 0], [1, 0]]) {
    const s = c.forecastSkill(evaluated(mae, baseline, { beatsNaive: true }));
    assert.equal(s.eligibility, 'Eligible · sufficient data');
    assert.equal(s.label, 'No demonstrated skill over last count');
    assert.equal(s.lower, false);
    assert.ok(s.improvement === null || Number.isFinite(s.improvement));
  }
});

test('skill uses unrounded paired MAE and ignores a stale beatsNaive flag', () => {
  const c = harness();
  const s = c.forecastSkill(evaluated(9.999, 10, { beatsNaive: false }));
  assert.equal(s.label, 'Lower historical error than last count');
  assert.ok(s.improvement > 0 && s.improvement < 0.1);
  assert.equal(c.forecastSkill(evaluated(5, 10)).improvement, 50);
});

test('missing or invalid comparisons are not presented as baseline wins or losses', () => {
  const c = harness();
  for (const r of [undefined, { ok: false }, evaluated(1, 2, { tests: 0 }),
    evaluated(null, 2), evaluated(1, Infinity), evaluated(-1, 2),
    evaluated(1, 2, { tests: '12' })]) {
    const s = c.forecastSkill(r);
    assert.equal(s.label, 'Insufficient evaluation');
    assert.equal(s.tests, 0);
    assert.equal(s.improvement, null);
  }
});

test('each horizon card and selected notice expose their own evaluation evidence', () => {
  const c = harness();
  const results = [evaluated(12, 10), evaluated(8, 10, { h: 2, tests: 8 }),
    { ok: false, h: 3, week: '2026-W52' }, evaluated(10, 10, { h: 4, tests: 6 })];
  const cards = c.forecastCards({ results });
  assert.match(cards, /horizon-1[\s\S]*?No demonstrated skill over last count/);
  assert.match(cards, /horizon-2[\s\S]*?Lower historical error than last count[\s\S]*?8 historical comparisons/);
  assert.match(cards, /horizon-3[\s\S]*?Withheld[\s\S]*?Insufficient evaluation/);
  const notice = c.forecastSkillNotice(results[1]);
  assert.match(notice, /2-week lead · 8 paired historical comparisons/);
  assert.match(notice, /does not establish future accuracy/);
});

test('real ridge replay errors produce the same skill assessment as manual paired MAE', () => {
  const c = harness();
  vm.runInContext(section('function forecastSeries(', 'function narrative('), c);
  const history = Array.from({ length: 49 }, (_, i) => ({
    week: `2026-W${String(i + 1).padStart(2, '0')}`,
    cases: Math.round(120 + 2 * i + 30 * Math.sin(i / 3)),
    expected: 100, valid: 100, completeness: 100, timeliness: 90,
  }));
  const f = c.forecastSeries(history);
  assert.equal(f.ok, true);
  for (const r of f.results.filter(x => x.ok)) {
    const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
    const ridge = mean(r.errors.map(e => Math.abs(e.actual - e.prediction)));
    const baseline = mean(r.errors.map(e => Math.abs(e.actual - e.naive)));
    assert.ok(Math.abs(ridge - r.mae) < 1e-9);
    assert.equal(c.forecastSkill(r).lower, ridge < baseline);
    assert.equal(c.forecastSkill(r).tests, r.errors.length);
  }
});

test('range distance allows for few tests and never exceeds the largest past error', () => {
  const c = harness();
  vm.runInContext(section('function forecastSeries(', 'function narrative('), c);
  // Unsorted input, and rank .8(k+1): 6 -> 6, 7 -> 7, 8 -> 8, 9 -> 8, 10 -> 9, 11 -> 10, 12 -> 11.
  const ranks = { 6: 6, 7: 7, 8: 8, 9: 8, 10: 9, 11: 10, 12: 11 };
  for (const [k, rank] of Object.entries(ranks)) {
    const errors = Array.from({ length: +k }, (_, i) => i + 1).reverse(), before = [...errors];
    assert.equal(c.errorRadius(errors), rank);
    assert.deepEqual(errors, before);
  }
});

test('ridge ranges use the shared rule and cover at least 80% of their own past errors', () => {
  const c = harness();
  vm.runInContext(section('function forecastSeries(', 'function narrative('), c);
  const history = Array.from({ length: 49 }, (_, i) => ({
    week: `2026-W${String(i + 1).padStart(2, '0')}`,
    cases: Math.round(120 + 2 * i + 30 * Math.sin(i / 3)),
    expected: 100, valid: 100, completeness: 100, timeliness: 90,
  }));
  const results = c.forecastSeries(history).results.filter(r => r.ok);
  assert.ok(results.length > 0);
  for (const r of results) {
    const errors = r.errors.map(e => Math.abs(e.actual - e.prediction));
    assert.equal(r.radius, c.errorRadius(errors));
    assert.equal(r.high, r.prediction + r.radius);
    assert.equal(r.low, Math.max(0, r.prediction - r.radius));
    assert.ok(errors.filter(e => e <= r.radius).length >= .8 * errors.length);
  }
});

function advice(rows) {
  const mean = k => rows.reduce((s, t) => s + Math.abs(t[k] - t.actual), 0) / rows.length;
  return { ok: true, tests: rows, last: 1, ridge: 2, prediction: 3, lastMae: mean('last'), ridgeMae: mean('ridge'), mae: mean('prediction') };
}
const replay = (ridge, last, blend) => ({ actual: 100, ridge: 100 + ridge, last: 100 + last, prediction: 100 + blend });
function comparison() {
  const c = harness();
  vm.runInContext(section('function bestAdvice(', 'function freezeAdvice('), c);
  return c;
}

test('a method is flagged only for a clear and consistent gap over ridge', () => {
  const c = comparison(), rows = (count, ...e) => Array.from({ length: count }, () => replay(...e));
  assert.equal(c.adviceReview(advice(rows(12, 10, 9, 20))).review.key, 'last');
  assert.equal(c.adviceReview(advice(rows(12, 10, 9.1, 20))).review, null);
  // One very large ridge error lowers the average gap, but last count was closer only 7 of 12 times.
  assert.equal(c.adviceReview(advice([...rows(6, 10, 5, 20), ...rows(5, 5, 6, 20), replay(90, 5, 20)])).review, null);
  assert.equal(c.adviceReview(advice([...rows(8, 10, 5, 20), ...rows(4, 5, 6, 20)])).review.key, 'last');
  // The blend has the lowest error; the flag follows it rather than last count.
  assert.equal(c.adviceReview(advice(rows(12, 10, 8, 5))).review.key, 'blend');
});

test('ties, perfect ridge replays and short histories never produce a flag', () => {
  const c = comparison(), rows = (count, ...e) => Array.from({ length: count }, () => replay(...e));
  assert.equal(c.adviceReview(advice(rows(12, 5, 5, 5))).review, null);
  assert.equal(c.adviceReview(advice(rows(12, 0, 0, 0))).review, null);
  assert.equal(c.adviceReview(advice(rows(5, 10, 1, 1))), null);
  assert.equal(c.adviceReview({ ok: false, tests: [] }), null);
});

test('forecast CSV keeps eligibility, skill, and historical evidence aligned by horizon', () => {
  let downloaded;
  const results = [evaluated(12, 10), evaluated(8, 10, { h: 2 }),
    { ok: false, h: 3, reason: 'Not enough comparisons' }, evaluated(0, 0, { h: 4 })];
  const c = harness({
    area: ['Afar'], week: '2026-W49', condition: 'Malaria', ALL: '*', metrics: { cases: 'Reported cases' },
    model: { simulated: true, place: 'Afar', meta: { name: 'Malaria' }, forecast: { ok: true, results } },
    csvRows: rows => rows,
    save: (name, rows) => { downloaded = { name, rows }; },
  });
  vm.runInContext(section('function exportForecast(', 'let fcSource'), c);
  c.exportForecast();
  assert.equal(downloaded.name, 'forecast.csv');
  const [head, ...rows] = downloaded.rows;
  const field = (i, name) => rows[i][head.indexOf(name)];
  assert.ok(rows.every(r => r.length === head.length));
  assert.equal(field(0, 'Eligibility'), 'Eligible · sufficient data');
  assert.equal(field(0, 'Skill status'), 'No demonstrated skill over last count');
  assert.equal(field(1, 'Skill status'), 'Lower historical error than last count');
  assert.equal(field(2, 'Eligibility'), 'Withheld');
  assert.equal(field(2, 'Skill status'), 'Insufficient evaluation');
  assert.equal(field(3, 'Relative MAE improvement %'), null);
  assert.match(field(0, 'Evaluation type'), /not prospective validation/);
});

test('readiness table presents separate eligibility and historical skill columns', () => {
  const rows = [evaluated(12, 10, { name: 'Afar' }),
    evaluated(8, 10, { name: 'Amhara' }), { name: 'Harari', ok: false, reason: 'Too few weeks' }];
  const c = harness({
    area: [], ALL: 'ALL', model: { place: 'Ethiopia', meta: { name: 'Malaria' }, condition: 'Malaria', cutoff: '2026-W49' },
    readinessSummary: () => ({ rows, total: 3, eligible: 2, evaluated: 2, wins: 1 }),
    fcMap: () => '',
  });
  vm.runInContext(section('function fcReadinessStatus(', 'function fcMap('), c);
  vm.runInContext(section('function fcReadiness(){', 'async function fcScanUnits('), c);
  const markup = c.fcReadiness();
  assert.match(markup, /<th>Eligibility<\/th><th>Historical skill<\/th>/);
  assert.match(markup, /Afar[\s\S]*?Eligible · sufficient data[\s\S]*?No demonstrated skill over last count/);
  assert.match(markup, /Harari[\s\S]*?Withheld[\s\S]*?Too few weeks[\s\S]*?Insufficient evaluation/);
});
