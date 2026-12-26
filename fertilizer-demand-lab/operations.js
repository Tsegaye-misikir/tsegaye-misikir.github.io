// Pure calculations shared by the map, weekly schedule, rankings, recommendations and briefs.
const ok=Number.isFinite;
export const sum=(rows,key)=>rows.reduce((s,r)=>s+(typeof key==='function'?key(r):r[key]),0);
export const clamp=x=>Math.max(0,Math.min(1,x));
export const keyOf=r=>JSON.stringify([r.districtId,r.product]);
export function groups(rows,by){
  const map=new Map();
  for(const r of rows){const k=by(r);if(!map.has(k))map.set(k,[]);map.get(k).push(r)}
  return map;
}
export function timeline(row){
  const {week,receipts}=row.inputs;
  if(!ok(row.forecast)||!ok(row.plannedStock)||!Number.isInteger(week)||week<1||week>50||!receipts)return null;
  const incoming=Array(52).fill(0),seen=new Set();
  for(const pair of receipts.split('|')){
    const [w,q,...extra]=pair.split(':');
    if(seen.has(+w)||extra.length||!Number.isInteger(+w)||+w<1||+w>52||!q||!ok(+q)||+q<0)return null;
    seen.add(+w);incoming[w-1]+=Number(q);
  }
  if(Math.abs(incoming.reduce((a,b)=>a+b,0)-row.plannedStock)>1e-6)return null;
  let balance=0;
  return incoming.map((receipt,i)=>{
    const demand=(([.1,.45,.3,.15][i+2-week]||0)+(week===1&&i===0 ? .1 : 0))*row.forecast;
    balance+=receipt-demand;
    if(Math.abs(balance)<1e-7)balance=0;
    return {week:i+1,demand,receipt,balance,backlog:Math.max(0,-balance),planting:i+1>=week&&i+1<week+3};
  });
}
export function assess(r,week,geo){
  const paired=ok(r.forecast)&&ok(r.plannedStock);
  const gap=paired?Math.max(0,r.forecast-r.plannedStock):null;
  const excess=paired?Math.max(0,r.plannedStock-r.forecast):null;
  const schedule=timeline(r),first=schedule?.find(x=>x.backlog>0)?.week??null;
  const current=schedule?.[week-1]??null;
  const next=schedule?.find(x=>x.week>=week&&x.backlog>0)?.week??null;
  const severity=paired&&r.forecast>0?gap/r.forecast:0;
  const waiting=next!=null?clamp(1-(next-week)/8):0;
  const urgency=next!=null?waiting:r.inputs.week&&gap>0?clamp(1-Math.abs(r.inputs.week-week)/8):0;
  const uncertainty=!r.bandAvailable?1:clamp((r.upper-r.forecast)/Math.max(1,r.forecast)*2);
  const missing=[r.inputs.orders,r.inputs.cultivated,r.inputs.rain,r.inputs.week].filter(v=>!ok(v)).length;
  const quality=clamp(missing*.15+(!schedule ? .2 : 0)+(r.flags.length ? .25 : 0)+(geo.status!=='matched' ? .25 : 0));
  const components=[45*severity,30*urgency,15*uncertainty,10*quality];
  const risk=paired?components.reduce((s,x)=>s+x,0):null;
  return {...r,geo,paired,key:keyOf(r),gap,excess,schedule,first,current,next,risk,components,
    review:!paired||r.flags.length>0||quality>0||uncertainty>=.6};
}
export function totals(rows){
  const pairs=rows.filter(r=>r.paired), timed=pairs.filter(r=>r.current);
  return {n:rows.length,pairs:pairs.length,scheduled:timed.length,
    forecast:pairs.length?sum(pairs,'forecast'):null,stock:pairs.length?sum(pairs,'plannedStock'):null,
    gap:pairs.length?sum(pairs,'gap'):null,excess:pairs.length?sum(pairs,'excess'):null,
    backlog:timed.length?sum(timed,r=>r.current.backlog):null,
    under:timed.filter(r=>r.current.backlog>0).length,
    review:rows.filter(r=>r.review).length};
}
export function weekly(rows){
  const timed=rows.filter(r=>r.schedule);
  if(!timed.length)return [];
  return Array.from({length:52},(_,i)=>{
    const t=timed.map(r=>r.schedule[i]);
    return {week:i+1,demand:sum(t,'demand'),receipt:sum(t,'receipt'),backlog:sum(t,'backlog'),
      planting:t.filter(x=>x.planting).length, short:t.filter(x=>x.backlog>0).length,
      plantingShort:t.filter(x=>x.planting&&x.backlog>0).length};
  });
}
export function ranked(rows){
  return rows.filter(r=>r.paired).sort((a,b)=>b.risk-a.risk||b.gap-a.gap||a.key.localeCompare(b.key));
}
// Continuous LP with a guaranteed fraction of proportional service, then descending marginal value.
export function allocate(rows,budget,floor){
  if(!ok(budget)||budget<0||!ok(floor)||floor<0||floor>1)throw Error('Check available stock and minimum share.');
  if(new Set(rows.map(r=>r.product)).size>1)throw Error('Allocate one product at a time.');
  const eligible=ranked(rows).filter(r=>r.gap>0),total=sum(eligible,'gap'),spend=Math.min(total,budget);
  const ratio=total?spend/total:0;
  let remaining=spend;
  const result=eligible.map(r=>{
    const proportional=ratio*r.gap,allocated=Math.min(remaining,proportional*floor);
    remaining-=allocated;
    return {...r,proportional,allocated};
  });
  for(const r of result){
    const extra=Math.min(remaining,Math.max(0,r.gap-r.allocated));
    r.allocated+=extra;remaining-=extra;r.left=Math.max(0,r.gap-r.allocated);
  }
  return {result,total,spend,reserve:budget-spend,unmet:total-spend,
    served:result.filter(r=>r.allocated>1e-7).length,covered:result.filter(r=>r.left<1e-7).length,
    fairCovered:result.filter(r=>r.gap-r.proportional<1e-7).length,
    weighted:sum(result,r=>r.left*r.risk/100),fairWeighted:sum(result,r=>(r.gap-r.proportional)*r.risk/100)};
}
export function pilot(report,trial,control){
  const after=report.selection.holdoutSeason,before=after-1;
  if(!trial||!control||trial===control||!after)return null;
  const valid=report.backtest.filter(r=>r.modelId===report.selection.modelId&&[before,after].includes(r.season)
    &&[r.prediction,r.actual,r.existingPlan,r.plantingDays,r.carryover].every(ok));
  function summarize(region){
    const paired=[...groups(valid.filter(r=>r.region===region),keyOf).values()].filter(g=>g.length===2);
    if(!paired.length)return null;
    const stats=year=>{
      const rows=paired.map(g=>g.find(r=>r.season===year)),n=rows.length,total=sum(rows,'actual');
      return {n,model:total?100*sum(rows,r=>Math.abs(r.actual-r.prediction))/total:null,
        existing:total?100*sum(rows,r=>Math.abs(r.actual-r.existingPlan))/total:null,
        days:sum(rows,'plantingDays')/n,carry:sum(rows,'carryover')/n};
    };
    return [stats(before),stats(after)];
  }
  const a=summarize(trial),b=summarize(control);
  if(!a||!b)return null;
  const gap=k=>[a[0][k],a[1][k],b[0][k],b[1][k]].every(ok)?a[1][k]-a[0][k]-(b[1][k]-b[0][k]):null;
  return {before,after,a,b,changes:{model:gap('model'),existing:gap('existing'),days:gap('days'),carry:gap('carry')}};
}

