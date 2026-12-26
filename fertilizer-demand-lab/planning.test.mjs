import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {analyze,MODELS} from './engine.js';
import {makeDemoData} from './demo-data.js';
import {parseCSV,makeTemplateCSV,toCSV,ALL_COLUMNS} from './csv.js';
import {WOREDAS,REGIONS} from './geography.js';
import {createGeographyIndex} from './geography-view.js';
import {assess,allocate,totals,weekly,groups,pilot,timeline,sum} from './operations.js';
import {brief} from './briefing.js';import {answer} from './answers.js';
const geo=createGeographyIndex(WOREDAS,REGIONS);
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-6*Math.max(1,Math.abs(y)),x+' != '+y);
const {records}=makeDemoData(),report=analyze(records),rows=report.forecasts.map(r=>assess(r,20,geo.match(r)));
const small=records.slice(0,480);
test('National coverage and map crosswalk',()=>{
  const paths=JSON.parse(fs.readFileSync(new URL('./boundaries.json',import.meta.url)));
  assert.equal(rows.length,2300);assert.equal(WOREDAS.length,1150);
  assert.equal(REGIONS.filter(r=>paths[r.pcode]).length,15);
  assert.equal(new Set(WOREDAS.filter(r=>paths[r.zonePcode]).map(r=>r.zonePcode)).size,104);
  assert.equal(WOREDAS.filter(r=>paths[r.pcode]).length,1119);
  assert.ok(WOREDAS.filter(r=>r.sourceStatus==='documented-unmapped').every(r=>!paths[r.pcode]));
  assert.ok(rows.every(r=>r.geo.status==='matched'));
});
test('Five models use rolling folds, with final year excluded from selection',()=>{
  assert.deepEqual(report.selection.selectedOn,[2024,2025]);assert.equal(report.selection.holdoutSeason,2026);
  assert.equal(report.models.length,5);
  for(const m of report.models){
    const pairs=report.backtest.filter(r=>r.phase==='holdout'&&r.modelId===m.id&&r.prediction!=null);
    assert.equal(pairs.length,2299);
    close(100*sum(pairs,r=>Math.abs(r.actual-r.prediction))/sum(pairs,'actual'),m.holdoutWape);
    assert.ok(pairs.some(r=>r.actualModelId===m.id));
  }
});
test('The holdout cannot change same-year forecasts, bands or model selection',()=>{
  const a=analyze(small),b=analyze(small.map(r=>r.season===2026&&r.sales_qtl!=null?{...r,sales_qtl:r.sales_qtl+755}:r));
  assert.deepEqual(a.selection,b.selection);
  const forecasts=r=>r.backtest.map(p=>[p.prediction,p.lower,p.upper,p.actualModelId]);
  assert.deepEqual(forecasts(a),forecasts(b));
});
test('Current outcomes, stock and operational measures cannot predict demand',()=>{
  const a=analyze(small),b=analyze(small.map(r=>({...r,planned_stock_qtl:90000,existing_plan_qtl:1,carryover_qtl:22,planting_stockout_days:15,...(r.season===2027?{sales_qtl:200}:{} )})));
  assert.deepEqual(a.models,b.models);
  assert.deepEqual(a.forecasts.map(r=>r.forecast),b.forecasts.map(r=>r.forecast));
});
test('Late inputs are masked. No stock and no weekly risk are inferred',()=>{
  const late=rows.find(r=>r.inputs.week===null);
  assert.ok(late);assert.equal(late.inputs.rain,null);assert.equal(late.inputs.cultivated,null);
  assert.equal(late.schedule,null);assert.equal(late.risk,null);assert.equal(late.gap,null);
});
test('The explanation reconstructs every model and fallback on the forecast scale',()=>{
  for(const {id} of MODELS)for(const slice of [small,small.slice(0,6)]){
    for(const r of analyze(slice,{modelId:id}).forecasts){
      const e=r.explanation,value=e.base+sum(e.parts,p=>p[1]);
      close(e.unit==='qtl'?value:Math.expm1(value),r.forecast);
      assert.ok(r.forecast>=0&&r.forecast<=r.cap+1e-7);
    }
  }
});
test('Hierarchical forecasts reconcile by zone and region inside a fixed fit',()=>{
  const h=analyze(small,{modelId:'hierarchical'}).forecasts;
  for(const region of groups(h,r=>r.region).values()){
    const zones=[...groups(region,r=>geo.match(r).zonePcode).values()];
    close(sum(zones,z=>sum(z,'forecast')),sum(region,'forecast'));
  }
});
test('Weekly demand and stock reconcile for each timed series, including weeks 1 and 50',()=>{
  for(const r of rows.filter(r=>r.schedule)){
    close(sum(r.schedule,'demand'),r.forecast);close(sum(r.schedule,'receipt'),r.plannedStock);
    close(r.schedule.at(-1).backlog,r.gap);
  }
  for(const week of [1,50]){
    const schedule=timeline({inputs:{week,receipts:'52:100'},forecast:100,plannedStock:100});
    close(sum(schedule,'demand'),100);assert.equal(schedule.filter(t=>t.planting).length,3);
  }
  close(weekly(rows).at(-1).backlog,totals(rows).gap);
});
test('Delayed receipts can create temporary shortages despite a season-end surplus',()=>{
  const r=assess({...rows[0],forecast:100,plannedStock:110,inputs:{...rows[0].inputs,week:18,receipts:'20:110'}},18,rows[0].geo);
  assert.equal(r.first,17);close(r.current.backlog,55);close(r.gap,0);close(r.excess,10);
});
test('Gross gaps are distinct from surpluses. Unknown stock is excluded',()=>{
  const t=totals(rows);close(t.forecast-t.stock,t.gap-t.excess);assert.ok(t.gap>0&&t.excess>0);assert.equal(t.pairs,2299);
  const u=totals(rows.filter(r=>!r.paired));assert.equal(u.gap,null);assert.equal(u.backlog,null);
});
test('Priority stays within 0–100 and adds up',()=>{
  for(const r of rows.filter(r=>r.paired)){assert.ok(r.risk>=0&&r.risk<=100);close(r.risk,sum(r.components,v=>v))}
});
test('The allocation is feasible and weakly improves the weighted objective',()=>{
  assert.throws(()=>allocate(rows,10,.5));
  for(const product of ['Urea','NPS']){
    const subset=rows.filter(r=>r.product===product);
    for(const budget of [0,1.3,21345,1e7])for(const floor of [0,.3,1]){
      const plan=allocate(subset,budget,floor);
      close(sum(plan.result,'allocated')+plan.reserve,budget);
      close(sum(plan.result,'left'),plan.unmet);
      assert.ok(plan.weighted<=plan.fairWeighted+1e-6);
      for(const r of plan.result){
        assert.ok(r.allocated>=r.proportional*floor-1e-6&&r.allocated<=r.gap+1e-6);
        if(floor===1)close(r.allocated,r.proportional);
      }
    }
  }
});
test('CSV extensions remain optional. Malformed schedules are rejected',()=>{
  const example=parseCSV(makeTemplateCSV());
  assert.deepEqual(example.errors,[]);assert.deepEqual(parseCSV(toCSV(example.records)).errors,[]);
  for(const receipts_qtl of ['1:900|1:400','0:1300','15:100','55:1300','6:-30|9:1330']){
    assert.ok(parseCSV(toCSV([{...example.records[0],receipts_qtl}],ALL_COLUMNS)).errors.length);
  }
  const sample=parseCSV(fs.readFileSync(new URL('./sample-data.csv',import.meta.url),'utf8'));
  assert.equal(sample.records.length,13800);assert.deepEqual(sample.errors,[]);
});
test('A pilot comparison requires different regions, matched series and recorded outcomes',()=>{
  const p=pilot(report,'Amhara','Oromia');
  assert.ok(p.a[0].n>0&&p.b[0].n>0);assert.equal(p.a[0].n,p.a[1].n);
  close(p.changes.carry,p.a[1].carry-p.a[0].carry-(p.b[1].carry-p.b[0].carry));
  assert.equal(pilot(report,'Amhara','Amhara'),null);
  assert.equal(pilot({...report,backtest:report.backtest.map(r=>({...r,carryover:null}))},'Amhara','Oromia'),null);
});
test('Questions respect filters and disclose the calculation',()=>{
  const a=answer('What is the Urea gap in Amhara?',rows,20,report);
  close(a.data[0].v,totals(rows.filter(r=>r.region==='Amhara'&&r.product==='Urea')).gap);
  assert.ok(a.formula.includes('max'));assert.ok(answer('What is the gap in Kenya?',rows,20,report).error);
  assert.ok(answer('Stock in Amhara',rows.filter(r=>r.region==='Afar'),20,report).error);
  assert.ok(answer('Tell me the market price',rows,20,report).error);
});
test('English and Amharic briefs share the same calculated weekly backlog',()=>{
  const q=totals(rows).backlog.toLocaleString('en-US',{maximumFractionDigits:1});
  for(const am of [true,false]){
    const text=brief(rows,{am,week:20,year:2027,scope:'All',model:'Test',synthetic:true});
    assert.ok(text.includes(q));assert.ok(text.includes(am?'ሳምንት 20':'Week 20'));
  }
});

test('Questions about receipts and purchases use the requested weekly metric',()=>{
  const w=weekly(rows)[19];
  close(answer('How much demand in week 20?',rows,4,report).data[0].v,w.demand);
  close(answer('Receipts in week 20',rows,4,report).data[0].v,w.receipt);
  assert.equal(answer('Which districts in Amhara are at highest risk of shortage?',rows,20,report).metric,'risk');
});

const ask=(q,prev=null,language='auto')=>answer(q,rows,20,report,prev?.plan,language);
test('Distinct phrasing in English and Amharic yields the same ranked zones and quantities',()=>{
  const en=ask('Show me the three zones in Amhara facing the largest Urea deficits');
  const am=ask('በአማራ ክልል ከፍተኛ የዩሪያ እጥረት ያለባቸውን ሦስት ዞኖች አሳየኝ');
  assert.equal(en.am,false);assert.equal(am.am,true);assert.equal(am.axes,'zone');
  assert.deepEqual(en.data.map(d=>d.v),am.data.map(d=>d.v));
  const scope=rows.filter(r=>r.region==='Amhara'&&r.product==='Urea');
  const expected=[...groups(scope,r=>r.geo.zonePcode).values()].map(a=>totals(a).gap).sort((a,b)=>b-a);
  assert.equal(en.data.length,3);assert.equal(en.allData.length,expected.length);
  en.data.forEach((d,i)=>close(d.v,expected[i]));
});
test('A follow-up replaces only the requested dimension and can switch languages',()=>{
  const a=ask('Which five woredas in Amhara are most at risk of Urea shortages?');
  const b=ask('What about NPS?',a),c=ask('በኦሮሚያስ?',b);
  for(const [result,product,region] of [[a,'Urea','Amhara'],[b,'NPS','Amhara'],[c,'NPS','Oromia']]){
    assert.equal(result.axes,'district');assert.equal(result.metric,'risk');
    assert.equal(result.data.length,5);assert.ok(result.data.every(d=>d.series.every(r=>r.product===product&&r.region===region)));
    close(result.data[0].v,Math.max(...rows.filter(r=>r.product===product&&r.region===region).map(r=>r.risk)));
  }
  assert.equal(c.am,true);assert.ok(c.plan.follow);
  const d=ask('What about the surplus?',c);
  assert.equal(d.metric,'excess');assert.equal(d.plan.filters.region[0].id,'Oromia');
  assert.ok(ask('በኦሮሚያስ?').error);
  assert.ok(ask('What about Kenya?',c).error);
});
test('Comparisons link both named regions, not just the last one',()=>{
  const r=ask('የአማራንና የኦሮሚያን ፍላጎት አነጻጽር');
  assert.equal(r.axes,'region');assert.equal(r.data.length,2);
  for(const row of r.data)close(row.v,sum(rows.filter(x=>x.region===row.series[0].region),'forecast'));
  const pair=ask('How do Urea and NPS compare in Tigray?');
  assert.equal(pair.axes,'product');assert.equal(pair.data.length,2);
  assert.deepEqual(pair.plan.metrics,['demand','stock','gap']);
});
test('Relative weeks respect the conversation and are distinct from ordinal week numbers',()=>{
  const last=ask('How big was the backlog during the last two weeks?');
  assert.deepEqual(last.plan.weeks,[19,18]);
  const first=ask('What is the demand for Urea for week 22?');
  const next=ask('And the following week?',first);
  assert.deepEqual(next.plan.weeks,[23]);
  close(next.data[0].v,weekly(rows.filter(r=>r.product==='Urea'))[22].demand);
  const future=ask('ለሚቀጥሉት ሶስት ሳምንታት የአማራ ክልል ፍላጎት ምን ይመስላል?');
  assert.deepEqual(future.plan.weeks,[21,22,23]);
  const weeklyAmhara=weekly(rows.filter(r=>r.region==='Amhara'));
  future.data.forEach((d,i)=>close(d.v,weeklyAmhara[i+20].demand));
  const am=ask('በ20ኛው ሳምንት የአማራ ክልል የዩሪያ ፍላጎት ምን ያህል ነው?');
  close(am.data[0].v,weekly(rows.filter(r=>r.region==='Amhara'&&r.product==='Urea'))[19].demand);
});
test('Administrative identifiers, local aliases and reply language preserve scope',()=>{
  const a=ask('በደሴ የዩሪያ እጥረት ስንት ነው?',null,'en');
  const b=ask('Urea gap for ETH.003.004.018',null,'am');
  assert.equal(a.am,false);assert.equal(b.am,true);assert.equal(a.data[0].series.length,1);
  assert.equal(a.data[0].series[0].districtId,'ETH.003.004.018');close(a.data[0].v,b.data[0].v);
  const z=ask('በደቡብ ወሎ ዞን እጥረቱ መቼ ይጀምራል?');
  assert.equal(z.metric,'first');
  close(z.data[0].v,Math.min(...rows.filter(r=>r.geo.zoneName==='South Wello'&&r.first).map(r=>r.first)));
});
test('Out-of-scope, unsupported, ambiguous and invalid requests do not return figures',()=>{
  for(const q of ['የማዳበሪያ ዋጋ ስንት ነው?','What is the demand in Kenya?','DAP forecast',
    'Fertilizer demand in week 53','demand in week 0','demand in 2023','Rainfall for week 20',
    'allocate -100 qtl of Urea','Allocate 3000 quintals','What is the gap in ETH.999.911.101?',
    'Where is the nearest restaurant?', 'What will happen if we get 10% more Urea?']){
    const a=ask(q);assert.ok(a.error&&!a.data,q);
  }
  assert.equal(ask('Which districts in North Shewa have a shortage?').code,'ambiguous');
  assert.equal(answer('በአማራ እጥረቱ ስንት ነው?',rows.filter(r=>r.region==='Tigray'),20,report).code,'scope');
});
test('A constrained allocation returns the complete plan behind its top rows',()=>{
  const a=ask('Where can we send 3,000 quintals of NPS in Amhara?');
  assert.equal(a.metric,'allocation');close(sum(a.allData,'v'),3000);
  assert.ok(a.allData.every(d=>d.v<=d.series[0].gap&&d.series[0].product==='NPS'));
  const b=ask('What about Oromia?',a);close(sum(b.allData,'v'),3000);
  assert.ok(b.allData.every(d=>d.series[0].region==='Oromia'));
});
test('Forecast evaluation is tied to the holdout and does not silently change scope',()=>{
  const a=ask('የትኛው ሞዴል የተሻለ ትክክለኛነት አለው?');
  assert.equal(a.metric,'accuracy');close(a.data[0].v,Math.min(...report.models.map(m=>m.holdoutWape)));
  assert.equal(ask('In Afar?',a).code,'accuracy');
});


test('Delivery dates, risk explanations and Ethiopic numerals come from the plan',()=>{
  const r=ask('When is the next NPS delivery in Afar?');
  const dates=rows.filter(x=>x.product==='NPS'&&x.region==='Afar')
    .flatMap(x=>x.schedule||[]).filter(t=>t.week>20&&t.receipt>0).map(t=>t.week);
  assert.equal(r.data[0].v,Math.min(...dates));
  const am=ask('የዩሪያ አቅርቦት መቼ ይደርሳል?');
  assert.equal(am.metric,'firstReceipt');
  assert.equal(am.data[0].v,ask('When will Urea arrive?').data[0].v);
  const a=ask('Which five woredas in Amhara are most at risk of Urea shortages?');
  assert.match(ask('Why?',a).summary,/largest contribution/);
  assert.equal(ask('በአማራ ክልል ከፍተኛ የዩሪያ እጥረት ያለባቸውን ፫ ዞኖች አሳየኝ').data.length,3);
});

