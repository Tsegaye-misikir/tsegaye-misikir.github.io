const { test } = require('node:test');
const assert = require('node:assert/strict');
const seasonal = require('../seasonal-baselines.js');
const unit = (week, cases, extra = {}) => ({ week, condition: 'Malaria', region: 'Afar', zone: 'Kilbati (Zone 2)', woreda: 'Wasama', cases, deaths: 0, status: 'On time', flags: [], ...extra });
const fixture = () => [unit('2021-W49', 10), unit('2022-W49', 20), unit('2023-W49', 30), unit('2024-W49', 40), unit('2025-W49', 50), unit('2026-W49', 60)];
const evaluate = (records = fixture(), extra = {}) => seasonal.evaluate({ condition: 'Malaria', kind: 'condition', cutoff: '2026-W49', records, ...extra });

test('same-week five-year reference returns descriptive statistics and current comparison', () => {
  const r = evaluate();
  assert.equal(r.status, 'available'); assert.equal(r.eligibleYears, 5);
  assert.equal(r.mean, 30); assert.equal(r.median, 30); assert.equal(r.minimum, 10); assert.equal(r.maximum, 50);
  assert.equal(r.current.cases, 60); assert.equal(r.comparison, 'above_range'); assert.equal(r.delta, 30); assert.equal(r.ratio, 2);
  assert.equal(r.method, 'same-iso-week-v1');
});

test('current year, future years, other weeks and years outside the window cannot leak into the baseline', () => {
  const r = evaluate([...fixture(), unit('2020-W49', 90000), unit('2026-W48', 80000), unit('2027-W49', 70000), unit('2025-W48', 60000)]);
  assert.equal(r.mean, 30); assert.equal(r.eligibleYears, 5); assert.equal(r.maximum, 50);
  assert.deepEqual(r.years.map(x => x.year).sort(), [2021,2022,2023,2024,2025]);
});

test('three historical years are a partial reference and fewer than three withhold statistics', () => {
  const partial = evaluate(fixture().filter(r => !['2021-W49','2022-W49'].includes(r.week)));
  assert.equal(partial.status, 'partial_reference'); assert.equal(partial.eligibleYears, 3); assert.equal(partial.mean, 40);
  const short = evaluate(fixture().filter(r => !['2021-W49','2022-W49','2023-W49'].includes(r.week)));
  assert.equal(short.status, 'insufficient_history'); assert.equal(short.mean, null); assert.equal(short.comparison, null);
});

test('the 49-week demo cannot manufacture a seasonal baseline', () => {
  const r = evaluate(Array.from({ length: 49 }, (_,i) => unit('2026-W' + String(i+1).padStart(2,'0'), 10)));
  assert.equal(r.status, 'insufficient_history'); assert.equal(r.eligibleYears, 0); assert.equal(r.mean, null);
});

test('missing and inconsistent historical counts are excluded rather than replaced with zero', () => {
  const rows = fixture().map(r => r.week === '2021-W49' ? {...r,cases:null,status:'Missing'} : r.week === '2022-W49' ? {...r,cases:null,flags:['Inconsistent']} : r);
  const r = evaluate(rows);
  assert.equal(r.eligibleYears, 3); assert.equal(r.mean, 40);
  for (const year of [2021,2022]) assert.equal(r.years.find(x=>x.year===year).eligible, false);
  const flagged=evaluate(fixture().map(r=>({...r,flags:['Outlier']})));
  assert.equal(flagged.eligibleYears,5); assert.equal(flagged.mean,30);
  const late=evaluate(fixture().map(r=>({...r,status:'Late'})));
  assert.equal(late.eligibleYears,5); assert.equal(late.mean,30);
});

test('explicit zeros remain valid reference observations without infinite ratios', () => {
  const r = evaluate(fixture().map(x=>({...x,cases:0})));
  assert.equal(r.status,'available'); assert.equal(r.mean,0); assert.equal(r.minimum,0); assert.equal(r.maximum,0);
  assert.equal(r.comparison,'within_range'); assert.equal(r.ratio,null);
  const positive = evaluate(fixture().map(x=>({...x,cases:x.week==='2026-W49'?5:0})));
  assert.equal(positive.comparison,'above_range'); assert.equal(positive.ratio,null);
});

test('an incomplete current week withholds seasonal comparison even when history is complete', () => {
  const r = evaluate([...fixture(), unit('2026-W49', null, { woreda:'Additional unit',status:'Missing' })]);
  assert.equal(r.status,'incomplete_current'); assert.equal(r.mean,null); assert.equal(r.comparison,null);
  assert.equal(r.current.expected,2); assert.equal(r.current.valid,1); assert.equal(r.current.coverage,50);
});

test('historical populations of reporting units must exactly match the current roster', () => {
  const rows = fixture().map(r=>r.week==='2021-W49'?{...r,woreda:'Different unit'}:r);
  rows.push(unit('2022-W49', 5, { woreda:'Additional unit' }));
  const r=evaluate(rows);
  assert.equal(r.eligibleYears,3); assert.equal(r.mean,40);
  assert.equal(r.years.find(x=>x.year===2021).eligible,false); assert.equal(r.years.find(x=>x.year===2022).eligible,false);
});

test('week 53 never substitutes week 52 from years without ISO week 53', () => {
  const rows=[unit('2026-W53',12),...Array.from({length:5},(_,i)=>unit((2021+i)+'-W52',100))];
  const r=evaluate(rows,{cutoff:'2026-W53'});
  assert.equal(r.eligibleYears,0); assert.equal(r.mean,null);
});

test('scope and indicator filters prevent cross-district and cross-disease contamination', () => {
  const extras=fixture().flatMap(r=>[{...r,condition:'Measles',cases:10000},{...r,region:'Oromia',cases:20000}]);
  const r=evaluate([...fixture(),...extras],{scope:['Afar','Kilbati (Zone 2)','Wasama']});
  assert.equal(r.mean,30); assert.equal(r.current.cases,60);
});

test('aggregate, mortality and event measures do not receive a disease seasonal baseline', () => {
  for (const extra of [{condition:'All conditions',kind:'aggregate'},{condition:'Maternal death',kind:'death'},{condition:'Chemical poisoning',kind:'event'}]) {
    const r=evaluate(fixture(),extra); assert.equal(r.status,'unsupported'); assert.equal(r.mean,null);
  }
});

test('duplicate raw unit-week rows cannot be silently counted twice', () => {
  const rows=fixture(); rows.push({...rows[0]});
  const r=evaluate(rows);
  assert.equal(r.years.find(x=>x.year===2021).eligible,false); assert.equal(r.eligibleYears,4);
  const consolidated=evaluate(fixture().map(x=>({...x,flags:['Duplicate']})));
  assert.equal(consolidated.eligibleYears,5); assert.equal(consolidated.mean,30);
});

test('assessment is deterministic and does not mutate source records or flags', () => {
  const rows=fixture(), before=JSON.stringify(rows), a=evaluate(rows), b=evaluate(rows.slice().reverse());
  assert.equal(JSON.stringify(rows),before); assert.equal(a.mean,b.mean); assert.equal(a.current.cases,b.current.cases);
});

test('malformed or impossible observations cannot enter a historical reference',()=>{
  for(const extra of [{flags:'Outlier'},{cases:Infinity},{cases:1000000000},{cases:-1},{cases:1.5},{deaths:99}]) {
    const rows=fixture().map(r=>r.week==='2021-W49'?{...r,...extra}:r);
    const r=evaluate(rows);
    assert.equal(r.years.find(x=>x.year===2021).eligible,false,JSON.stringify(extra));
    assert.equal(r.eligibleYears,4);assert.equal(r.mean,35);
  }
});
