import {totals,ranked,sum,groups,weekly} from './operations.js';
const f=x=>Number.isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:1}):'—';
const label=r=>r.district+' · '+r.region+' · '+r.product;
export function brief(rows,{week,year,am,synthetic,scope,model}){
  const t=totals(rows),alerts=ranked(rows).filter(r=>r.current?.backlog>0);
  const next=rows.filter(r=>r.first>week&&r.first<=week+2).sort((a,b)=>a.first-b.first||b.risk-a.risk);
  const details=alerts.slice(0,5).map(r=>label(r)+' · '+r.districtId+' · '+f(r.current.backlog)+(am?' ኩንታል':' qtl'));
  const upcoming=next.slice(0,3).map(r=>label(r)+(am?' · ሳምንት ':' · Week ')+r.first);
  return (am?[
    'የማዳበሪያ አቅርቦት ሳምንታዊ ሪፖርት  |  '+year+' እ.ኤ.አ.  ·  ሳምንት '+week,
    synthetic?'ለሙከራ ብቻ የተዘጋጀ ሰው ሠራሽ መረጃ። የእውነተኛ ክምችት ሪፖርት አይደለም።':'ተጠቃሚው ያስገባው መረጃ ገና አልተረጋገጠም።',scope,model,'',
    'የወቅቱ ግምት',
    'ከ'+f(t.n)+' የወረዳና የምርት ጥምረቶች ውስጥ '+f(t.pairs)+' የፍላጎትና የአቅርቦት መረጃ አላቸው።',
    'የተገመተ ፍላጎት '+f(t.forecast)+' ኩንታል፣ የታቀደ አቅርቦት '+f(t.stock)+' ኩንታል።',
    'ጉድለት '+f(t.gap)+' ኩንታል፣ ትርፍ '+f(t.excess)+' ኩንታል። የአንዱ ወረዳ ትርፍ ከሌላው ጉድለት አልተቀነሰም።','',
    'የሳምንቱ ማስጠንቀቂያ',
    t.scheduled?'የጊዜ ሰሌዳ ካላቸው '+f(t.scheduled)+' ጥምረቶች ውስጥ '+f(t.under)+' ጉድለት ሊያጋጥማቸው ይችላል። እስካሁን ያልተሟላ ፍላጎት '+f(t.backlog)+' ኩንታል ነው።':'የሳምንታዊ ጉድለት ግምት ለማስላት በቂ መረጃ የለም።',...details,
    'በቀጣዮቹ ሁለት ሳምንታት አዲስ ጉድለት ሊያጋጥማቸው የሚችሉ ጥምረቶች '+(t.scheduled?f(next.length):'—')+'።',...upcoming,'',
    'ተጨማሪ ማጣራት የሚያስፈልጋቸው ጥምረቶች '+f(t.review)+'። ከስርጭት ውሳኔ በፊት ክምችቱን፣ የማዳበሪያውን መድረሻ ቀንና የዘር ወቅቱን ያረጋግጡ።'
  ]:[
    'Weekly fertilizer brief  |  '+year+'  ·  Week '+week,
    synthetic?'Synthetic demonstration. All quantities are simulated.':'Unverified local records. Confirm the source before acting.',scope,model,'',
    'Season outlook',f(t.pairs)+' of '+f(t.n)+' district–product series have both a forecast and a stock plan.',
    'Those series account for '+f(t.forecast)+' qtl of projected purchases and '+f(t.stock)+' qtl of planned stock.',
    'Local gaps total '+f(t.gap)+' qtl. Surplus totals '+f(t.excess)+' qtl and is counted separately.','',
    'Alerts for this week',
    t.scheduled?f(t.under)+' of '+f(t.scheduled)+' scheduled series have a projected backlog of '+f(t.backlog)+' qtl in total.':'No complete planting and receipt schedules. Weekly risk is unknown.',...details,
    'First projected shortfalls in the next two weeks within this season · '+(t.scheduled?f(next.length):'—'),...upcoming,'',
    f(t.review)+' series need review. Confirm inventory, delivery dates and planting windows with the relevant branches before dispatch.'
  ]).join('\n');
}

const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}.]+/gu,' ').replace(/\.+$/,'').trim();
const metrics=[
  ['receipts',/\b(receipts?|deliveries|arrivals?)\b/i,'Scheduled receipts','Sum of planned deliveries in the specified week, for complete schedules.'],
  ['demandWeek',/\b(week|weekly)\b.*\b(demand|purchases)\b|\b(demand|purchases)\b.*\b(week|weekly)\b/i,'Weekly purchases','Season forecast times the share assigned to the week by each eligible calendar.'],
  ['backlog',/\b(weekly|week|backlog|stockouts?|run out|run short|when|short this week)\b/i,'Weekly backlog','Sum of positive cumulative demand minus cumulative receipts for each scheduled series.'],
  ['excess',/\b(surplus|excess|overstock|extra stock)\b/i,'Excess','Sum of max(stock − forecast, 0) across paired series.'],
  ['gap',/\b(gaps?|shortages?|shortfalls?|deficits?|short|missing stock)\b/i,'Season gap','Sum of max(forecast − stock, 0) across paired series.'],
  ['risk',/\b(risk|riskiest|priority|urgent|prioritize|prioritise|priorities)\b/i,'Highest priority score','Maximum series score from gap, urgency, uncertainty and data quality.'],
  ['review',/\b(review|unreliable|uncertain|flagged|quality)\b/i,'Review flags','Number of series with missing inputs, warnings or high uncertainty.'],
  ['stock',/\b(stock|supply|inventory)\b/i,'Planned stock','Sum of dated planned stock on paired series.'],
  ['forecast',/\b(demand|forecast|purchases?|needs?|needed|required)\b/i,'Projected purchases','Sum of base forecasts with known planned stock.']
];
export function answer(question,rows,week,report){
  const q=norm(question), error=message=>({error:message});
  if(!q||q.length>250)return error('Use a short question about the filtered records.');
  if(/\b(price|cost|profit|why|fertilizer rate|recommend rate|tomorrow|yesterday|month|weather|live|apply|allocate|allocation|impact|cause|cash|budget|yields?)\b/.test(q))return error('That question is outside the local calculation set. Use the planning views for allocation and impact scenarios.');
  const year=q.match(/\b(19\d\d|20\d\d|21\d\d|2200)\b/);
  if(year&&+year[0]!==report.meta.forecastSeason)return error('Change the forecast season above first.');
  const products=['urea','nps'].filter(p=>q.split(' ').includes(p));
  let selected=rows.filter(r=>!products.length||products.includes(r.product.toLowerCase()));
  const names=new Map();
  for(const r of rows)for(const name of [r.region,r.geo.zoneName,r.district,r.districtId]){
    const k=norm(name);if(k.length>2&&!names.has(k))names.set(k,name);
  }
  const tokens=' '+q+' ';
  const hits=[...names.keys()].filter(k=>tokens.includes(' '+k+' ')).sort((a,b)=>b.length-a.length);
  const matches=hits.filter((k,i)=>!hits.slice(0,i).some(big=>big.includes(k)));
  if(matches.length>1)return error('Choose one place in the filters or ask for a comparison by region.');
  if(matches.length){
    const k=matches[0];
    selected=selected.filter(r=>[r.region,r.geo.zoneName,r.district,r.districtId].some(n=>norm(n)===k));
    if(new Set(selected.map(r=>r.region)).size>1||(!selected.some(r=>norm(r.region)===k||norm(r.geo.zoneName)===k)&&new Set(selected.map(r=>r.districtId)).size>1))return error('That place name is ambiguous. Select its P-code in the filters.');
  }
  if(!matches.length&&/\b(eth\.[0-9.]+|et\d{6})\b/.test(q))return error('That administrative code is outside the current selection.');
  if(/\b(next|last|previous) week\b/.test(q))return error('Specify an exact planning week from 1 to 52.');
  const unmapped=q.replace(matches[0]||'~','selected').match(/\b(?:in|for|at|of)\s+([a-z.]+)/g)||[];
  if(unmapped.some(m=>!(/^(the|this|our|my|all|each|high|highest|greatest|most|low|lowest|week|ethiopia|urea|nps|these|selected|current|every|any|a|stock|demand|risk|shortage|forecast|regions?|zones?|districts?|woredas?)$/).test(m.split(' ')[1])))return error('I could not verify the location or qualifier. Select the place above and ask about this scope.');
  if(!selected.length)return error('No matching records in the current filters.');
  if(/\b(wape|accuracy|best model|model error)\b/.test(q)){
    if(matches.length||products.length)return error('Set the place and product filters above to refit and compare the models.');
    return {title:'Final holdout WAPE · '+(report.selection.holdoutSeason??'unavailable'),formula:'100 × total absolute error ÷ total actual purchases. Model selection uses earlier folds.',view:'models',
      data:report.models.map(m=>({name:m.label,value:f(m.holdoutWape)+'%',note:m.n+' pairs'}))};
  }
  const metric=metrics.find(m=>m[0]==='risk'&&m[1].test(q)&&!q.includes('week'))||metrics.find(m=>m[1].test(q));
  if(!metric)return error('Try a question about gaps, excess stock, forecasts, weekly shortages, risk, review flags or WAPE.');
  const [key,,title,formula]=metric,wm=q.match(/\bweek\s+(\d+)/);
  const w=wm?+wm[1]:week;
  if(w<1||w>52)return error('Choose a week from 1 to 52.');
  const weeklyMetric=['backlog','receipts','demandWeek'].includes(key);
  const by=/\bregions?\b/.test(q)?'region':/\bzones?\b/.test(q)?'zone':/\b(products?|fertilizers)\b/.test(q)&&!products.length?'product':/\b(woredas?|districts?|where|highest|lowest|top|largest|most|least|biggest|prioritize|riskiest|which)\b/.test(q)?'district':'total';
  const split=groups(selected,r=>({region:r.region,zone:r.geo.zoneName+' · '+r.region,product:r.product,district:r.district+' · '+r.districtId,total:matches.length?names.get(matches[0]):'Selected scope'})[by]);
  const data=[];
  for(const [name,series] of split){
    const t=totals(series),best=key==='risk'?ranked(series)[0]:null;
    const timed=series.filter(r=>r.schedule);
    const first=key==='backlog'?weekly(timed).find(x=>x.backlog>0)?.week:null;
    const field={backlog:'backlog',receipts:'receipt',demandWeek:'demand'}[key];
    const v=key==='risk'?best?.risk:weeklyMetric?(timed.length?sum(timed,r=>r.schedule[w-1][field]):null):t[key];
    if(!Number.isFinite(v))continue;
    const note=key==='risk'?best.district+' · '+best.product+' · '+best.components.map(f).join(' + '):
      key==='backlog'?timed.length+' schedules · first shortfall '+(first?'W'+first:'none'):
      weeklyMetric?timed.length+' schedules':key==='review'?t.n+' series':t.pairs+'/'+t.n+' paired · forecast '+f(t.forecast)+' · stock '+f(t.stock);
    data.push({name,series,value:f(v)+(key==='risk'?' / 100':key==='review'?' series':' qtl'),note,v,key:best?.key||(series.length===1?series[0].key:null)});
  }
  if(!data.length)return error('The selected records lack the inputs needed for that calculation.');
  data.sort((a,b)=>(/\b(lowest|least|smallest)\b/.test(q)?1:-1)*(a.v-b.v));
  const count=Math.min(20,Math.max(1,Number(q.match(/top (\d+)/)?.[1]||5)));
  return {week:w,metric:key,title:title+(weeklyMetric?' · W'+w:'')+(matches.length?' · '+names.get(matches[0]):'')+' · '+(products.join(' + ').toUpperCase()||'filtered products'),formula,view:weeklyMetric?'season':'risk',data:data.slice(0,count)};
}
