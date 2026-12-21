const { test } = require('node:test');
const assert = require('node:assert/strict');
const interop = require('../interoperability.js');
const conditions = [{name:'Malaria',kind:'condition'},{name:'Maternal death',kind:'death'},{name:'Chemical poisoning',kind:'event'}];
const places = [{region:'Afar',zone:'Kilbati (Zone 2)',woreda:'Wasama'}];
const row = (extra={}) => ({week:'2026-W01',...places[0],condition:'Malaria',cases:8,deaths:1,status:'On time',flags:[],...extra});
const element = (condition,measure,dataElement) => ({condition,measure,dataElement,categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01'});
const mapping = () => ({schema:'epiwatch-dhis2-mapping-v1',name:'Synthetic test mapping',orgUnits:[{...places[0],orgUnit:'OrgUnit0001'}],dataElements:[element('Malaria','cases','CasesMal001'),element('Malaria','deaths','DeathMal001')]});
const build = (rows=[row()], map=mapping(), extra={}) => interop.build({rows,mapping:map,conditions,places,context:{source:'Synthetic test',revision:'fixture-r1',week:'2026-W01',scope:['Afar']},...extra});

test('DHIS2 weekly periods follow ISO week validity and unpadded target notation',()=>{
  assert.equal(interop.dhisPeriod('2026-W01'),'2026W1');
  assert.equal(interop.dhisPeriod('2026-W53'),'2026W53');
  for(const week of ['2025-W53','2026-W00','2026-W54','2026-01','2026-W1']) assert.throws(()=>interop.dhisPeriod(week));
});

test('DHIS2 export contains only standard dataValue fields and exact configured target identifiers',()=>{
  const result=build(); assert.equal(result.ok,true);
  assert.deepEqual(Object.keys(result.payload),['dataValues']);
  assert.deepEqual(result.payload.dataValues,[
    {dataElement:'CasesMal001',period:'2026W1',orgUnit:'OrgUnit0001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01',value:'8'},
    {dataElement:'DeathMal001',period:'2026W1',orgUnit:'OrgUnit0001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01',value:'1'}
  ]);
});

test('target metadata is mandatory and all UIDs must be valid eleven-character identifiers',()=>{
  assert.throws(()=>interop.validateMapping({...mapping(),name:''},{conditions,places}));
  assert.throws(()=>interop.validateMapping({...mapping(),schema:'unknown'},{conditions,places}));
  for(const field of ['dataElement','categoryOptionCombo','attributeOptionCombo']) {
    const m=mapping();m.dataElements[0][field]='1invalidUID';
    assert.throws(()=>interop.validateMapping(m,{conditions,places}));
  }
  const m=mapping();m.orgUnits[0].orgUnit='too-short';
  assert.throws(()=>interop.validateMapping(m,{conditions,places}));
});

test('mapping rejects unknown source locations, indicators, incompatible measures and duplicate keys',()=>{
  for(const mutate of [m=>m.orgUnits[0].woreda='Unknown',m=>m.dataElements[0].condition='Unknown',m=>m.dataElements[0].measure='events',m=>m.orgUnits.push({...m.orgUnits[0]}),m=>m.dataElements.push({...m.dataElements[0]})]) {
    const m=mapping();mutate(m);assert.throws(()=>interop.validateMapping(m,{conditions,places}));
  }
});

test('two source measures cannot collide on one DHIS2 destination',()=>{
  const m=mapping();m.dataElements[1].dataElement=m.dataElements[0].dataElement;
  assert.throws(()=>interop.validateMapping(m,{conditions,places}));
});

test('explicit zero is exported while missing and inconsistent observations are omitted',()=>{
  const result=build([row({cases:0,deaths:0}),row({week:'2026-W02',cases:null,deaths:null,status:'Missing'}),row({week:'2026-W03',cases:null,deaths:null,flags:['Inconsistent']})]);
  assert.equal(result.ok,true);assert.equal(result.payload.dataValues.length,2);
  assert.ok(result.payload.dataValues.every(v=>v.value==='0'&&v.period==='2026W1'));
});

test('unmapped usable measures block the entire DHIS2 download instead of silently dropping values',()=>{
  const m=mapping();m.dataElements.pop();
  const result=build([row()],m);
  assert.equal(result.ok,false);assert.equal(result.payload,null);assert.ok(result.issues.length>0);
});

test('unknown organisation mapping blocks usable counts without creating organisation identifiers',()=>{
  const result=build([row({woreda:'Another unit'})],mapping(),{places:[...places,{...places[0],woreda:'Another unit'}]});
  assert.equal(result.ok,false);assert.equal(result.payload,null);assert.ok(result.issues.length>0);
});

test('raw duplicate observations block conflicting DHIS2 destination values',()=>{
  const result=build([row(),row({cases:9})]);
  assert.equal(result.ok,false);assert.equal(result.payload,null);assert.ok(result.issues.length>0);
});

test('standalone mortality exports its reported count once as deaths',()=>{
  const m=mapping();m.dataElements=[element('Maternal death','deaths','Maternal001')];
  const result=build([row({condition:'Maternal death',cases:3,deaths:3})],m);
  assert.equal(result.ok,true);assert.equal(result.payload.dataValues.length,1);
  assert.equal(result.payload.dataValues[0].value,'3');assert.equal(result.payload.dataValues[0].dataElement,'Maternal001');
});

test('event indicators require event mappings and preserve their separate death measure',()=>{
  const m=mapping();m.dataElements=[element('Chemical poisoning','events','EventChem01'),element('Chemical poisoning','deaths','DeathChem01')];
  const result=build([row({condition:'Chemical poisoning',cases:2,deaths:0})],m);
  assert.equal(result.ok,true);assert.deepEqual(result.payload.dataValues.map(v=>v.value),['2','0']);
});

test('DHIS2 CSV has standard named columns and spreadsheet exports escape formula-like text',()=>{
  const csv=interop.dhisCSV(build().payload);
  assert.equal(csv.replace(/^\uFEFF/,'').split('\r\n')[0],'"dataelement","period","orgunit","categoryoptioncombo","attributeoptioncombo","value"');
  assert.match(csv,/"CasesMal001","2026W1","OrgUnit0001","CatCombo001","AttrCombo01","8"/);
  const safe=interop.csv([['name','value'],['=HYPERLINK("unsafe")',0],['quoted, place','line\nbreak']]);
  assert.match(safe,/'=HYPERLINK/);assert.match(safe,/"quoted, place"/);assert.match(safe,/"line\nbreak"/);
});

test('IDSR exchange keeps missing, zero, standalone deaths and unknown classification distinct',()=>{
  const result=interop.idsr({rows:[row({cases:0,deaths:0}),row({week:'2026-W02',cases:null,deaths:null,status:'Missing'}),row({condition:'Maternal death',cases:3,deaths:3})],conditions,context:{source:'Synthetic test'}});
  assert.equal(result.rows.length,3);
  assert.equal(result.headers.length,result.rows[0].length);
  assert.ok(result.headers.some(x=>/classification/i.test(x)));
  assert.ok(result.headers.some(x=>/cases/i.test(x)));assert.ok(result.headers.some(x=>/deaths/i.test(x)));
  assert.ok(!result.headers.some(x=>/under.?5|over.?5|age.?group/i.test(x)));
  const records=result.rows.map(values=>Object.fromEntries(result.headers.map((key,i)=>[key,values[i]])));
  assert.equal(records[0].reported_cases,0);assert.equal(records[0].reported_deaths,0);
  assert.equal(records[1].reporting_status,'Missing');assert.equal(records[1].reported_cases,'');assert.equal(records[1].reported_deaths,'');
  assert.equal(records[2].reported_cases,'');assert.equal(records[2].reported_deaths,3);
  assert.ok(records.every(r=>r.case_classification==='Not supplied'&&r.laboratory_confirmed_cases===''));
});

test('export generation does not mutate records or target mappings',()=>{
  const rows=[row()],m=mapping(),before=JSON.stringify({rows,m});
  build(rows,m);interop.idsr({rows,conditions,context:{}});
  assert.equal(JSON.stringify({rows,m}),before);
});
