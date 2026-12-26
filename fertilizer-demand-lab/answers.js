import {interpret,inScope,problem,identity} from './interpret.js';
import {assess,allocate,groups,sum} from './operations.js';
import {displayName,localName} from './language.js';
const ok=Number.isFinite;
const formatter=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const f=x=>ok(x)?formatter.format(x):'—';
const label={
 gap:['Shortage','ጉድለት'],excess:['Surplus','ትርፍ'],stock:['Planned stock','የታቀደ ክምችት'],demand:['Projected purchases','የተገመተ ፍላጎት'],
 risk:['Priority score','የቅድሚያ ነጥብ'],coverage:['Stock coverage','የአቅርቦት ሽፋን'],backlog:['Backlog','ያልተሟላ ፍላጎት'],receipts:['Receipts','ገቢ ማዳበሪያ'],
 demandWeek:['Weekly demand','ሳምንታዊ ፍላጎት'],balance:['Closing balance','የሳምንቱ መጨረሻ ቀሪ'],spareWeek:['Available balance','ቀሪ ክምችት'],coverageWeek:['Cumulative coverage','ድምር ሽፋን'],
 orders:['Preseason orders','ቅድመ ትዕዛዝ'],rain:['Mean rainfall','አማካይ ዝናብ'],area:['Cultivated area','የለማ መሬት'],
 firstReceipt:['First delivery','የመጀመሪያ አቅርቦት'],nextReceipt:['Next delivery','ቀጣይ አቅርቦት'],
 plant:['First planting week','የዘር ወቅት መጀመሪያ'],first:['First shortfall','የመጀመሪያ ጉድለት'],review:['Series to review','ማጣራት የሚፈልጉ ጥምረቶች'],
 uncertainty:['Mean band width','የትንበያ ወሰኖች አማካይ ልዩነት'],accuracy:['Holdout WAPE','የመጨረሻ ሙከራ ስህተት (WAPE)'],allocation:['Recommended allocation','የተጠቆመ ድልድል'],
 units:['Series','የመረጃ ጥምረቶች'],region:['Region','ክልል'],zone:['Zone','ዞን'],district:['Woreda','ወረዳ'],crop:['Crop','ሰብል'],product:['Product','የማዳበሪያ ዓይነት'],model:['Model','ሞዴል'],total:['Selected scope','የተመረጠው መረጃ'],week:['Week','ሳምንት']
};
const formulas={
 gap:['Sum of max(forecast − stock, 0) per district and product.','ለእያንዳንዱ ወረዳና ምርት ከክምችት በላይ ያለው ፍላጎት ድምር።'],
 excess:['Sum of max(stock − forecast, 0) per district and product.','ለእያንዳንዱ ወረዳና ምርት ከፍላጎት በላይ ያለው ክምችት ድምር።'],
 demand:['Sum of eligible purchase forecasts.','የሚጠበቀው ግዢ ድምር።'],stock:['Sum of stock recorded by the forecast cutoff.','ከትንበያው በፊት የተመዘገበ ክምችት ድምር።'],
 coverage:['100 × total stock ÷ forecast for paired records. Coverage can hide local gaps.','የክምችት ድምር ÷ የፍላጎት ድምር × 100። ሁለቱም የታወቁባቸው መዝገቦች ብቻ ተካትተዋል።'],
 risk:['Highest individual score. Points add for the gap (45), urgency (30), uncertainty (15) and data quality (10). This is a review priority, not a probability.','ከፍተኛው ነጥብ ከጉድለት (45)፣ ከአስቸኳይነት (30)፣ ከእርግጠኛነት ማነስ (15) እና ከመረጃ ጥራት (10) ይሰላል። ነጥቡ ለማጣራት ቅድሚያ ያሳያል።'],
 backlog:['Unmet cumulative demand after receipts, summed separately across scheduled series.','እስከዚህ ሳምንት ከደረሰው አቅርቦት በላይ ያለ የእያንዳንዱ ጥምረት ፍላጎት ድምር።'],
 receipts:['Scheduled deliveries in the indicated week.','በተጠቀሰው ሳምንት እንዲደርስ የታቀደ አቅርቦት።'],
 demandWeek:['Season forecast × the planting calendar share in that week, summed over scheduled series.','የወቅቱ ትንበያ በሳምንቱ የዘር መርሐ ግብር ድርሻ ተባዝቶ ይደመራል።'],
 balance:['Cumulative receipts minus cumulative demand. Negative quantities represent unmet demand.','እስከ ሳምንቱ የደረሰው አቅርቦት ሲቀነስ ድምር ፍላጎት። ከዜሮ በታች ከሆነ ጉድለት አለ።'],
 spareWeek:['Sum of positive balances after weekly demand.','ከሳምንቱ ፍላጎት በኋላ የተረፈው ክምችት ድምር።'],
 coverageWeek:['Cumulative receipts ÷ cumulative scheduled demand × 100.','እስከ ሳምንቱ የደረሰ አቅርቦት ÷ ድምር ፍላጎት × 100።'],
 orders:['Sum of orders available at the forecast cutoff.','ከትንበያው በፊት የተመዘገቡ ትዕዛዞች ድምር።'],
 rain:['Average preseason rainfall across series with a recorded value.','በመረጃው ውስጥ ያለው የቅድመ ወቅት ዝናብ አማካይ።'],
 area:['Sum once per district and crop, excluding conflicting area reports.','የማይጣጣሙ መረጃዎችን በማስቀረት ለእያንዳንዱ ወረዳና ሰብል አንድ ጊዜ ብቻ ይደመራል።'],
 firstReceipt:['Earliest scheduled positive receipt in the selected season.','በተመረጠው ወቅት ማዳበሪያ እንዲደርስ የታቀደበት የመጀመሪያ ሳምንት።'],
 nextReceipt:['First positive receipt scheduled after the indicated planning week.','ከተጠቀሰው ሳምንት በኋላ ማዳበሪያ መጀመሪያ እንዲደርስ የታቀደበት ሳምንት።'],
 plant:['Earliest recorded planting start in the selection.','ከተመረጡት መዝገቦች ቀደም ብሎ የሚጀምረው የዘር ሳምንት።'],
 first:['Earliest week when cumulative purchases exceed receipts in a scheduled series.','ድምር ፍላጎት ከደረሰው አቅርቦት የሚበልጥበት የመጀመሪያ ሳምንት።'],
 review:['Count of series with flags, missing inputs or high uncertainty.','ማስጠንቀቂያ፣ የጎደለ መረጃ ወይም ሰፊ የትንበያ ወሰን ያላቸው ጥምረቶች ብዛት።'],
 uncertainty:['Mean difference between upper and lower forecast bounds in eligible series.','የላይኛውና የታችኛው የትንበያ ወሰን ልዩነት አማካይ።'],
 accuracy:['100 × total absolute error ÷ total actual purchases. Lower is better. Selection uses earlier seasons.','ፍጹም የስህተት ድምር ÷ የተመዘገበ ግዢ ድምር × 100። አነስተኛ ስህተት ይመረጣል። ሞዴሉ የተመረጠው በቀድሞ ወቅቶች ነው።'],
 allocation:['30% of proportional service is guaranteed. The remainder goes to the highest priorities, capped at each gap. A scenario only.','ከተመጣጣኝ ድልድል 30% ይረጋገጣል። ቀሪው በቅድሚያ ደረጃ እስከ ጉድለቱ ድረስ ይከፋፈላል። ይህ ለሙከራ ብቻ ነው።'],
 units:['Each row counts the district and product pairs in one group.','በተመረጠው ምድብ ያሉ የተለያዩ አካላት ብዛት።']
};
const models={last_season:'ያለፈው ወቅት',moving_average:'የሦስት ወቅቶች አማካይ',pooled_ridge:'ሪጅ ሪግሬሽን',boost:'ግራዲየንት ቡስቲንግ',hierarchical:'ተዋረዳዊ የዕድገት ሞዴል'};
const dates=['first','plant','firstReceipt','nextReceipt'];
const weeklyKeys=['firstReceipt','nextReceipt','balance','backlog','receipts','demandWeek','coverageWeek','spareWeek','first','plant'];
const fields={gap:r=>r.gap,excess:r=>r.excess,demand:r=>r.forecast,stock:r=>r.plannedStock,risk:r=>r.risk,
  orders:r=>r.inputs.orders,plant:r=>r.inputs.week,first:r=>r.first,rain:r=>r.inputs.rain,review:r=>Number(r.review),units:()=>1,
  uncertainty:r=>r.bandAvailable?r.upper-r.lower:null,allocation:r=>r.allocated,backlog:r=>r.current?.backlog,
  receipts:r=>r.current?.receipt,demandWeek:r=>r.current?.demand,balance:r=>r.current?.balance,spareWeek:r=>r.current?Math.max(0,r.current.balance):null};
function evaluate(k,list,p){
  if(k==='coverage'||k==='coverageWeek'){
    const valid=list.filter(r=>k==='coverage'?r.paired:r.current);
    const demand=sum(valid,r=>k==='coverage'?r.forecast:sum(r.schedule.slice(0,r.current.week),'demand'));
    const stock=sum(valid,r=>k==='coverage'?r.plannedStock:sum(r.schedule.slice(0,r.current.week),'receipt'));
    return {v:demand>0?100*stock/demand:null,n:valid.length,detail:f(stock)+' ÷ '+f(demand)+' × 100'};
  }
  if(k==='area'){
    const values=[];
    for(const g of groups(list,r=>JSON.stringify([r.districtId,r.inputs.crop])).values()){
      const a=new Set(g.map(r=>r.inputs.cultivated).filter(ok));if(a.size===1)values.push(...a);
    }
    return {v:values.length?sum(values,a=>a)/(p.average?values.length:1):null,n:values.length};
  }
  const get=['firstReceipt','nextReceipt'].includes(k)?r=>r.schedule?.find(t=>t.receipt>0&&(k==='firstReceipt'||t.week>p.week))?.week:fields[k],valid=list.filter(r=>ok(get(r))),n=valid.length;
  if(!n)return {v:null,n};
  if((k==='risk'||dates.includes(k))){
    const best=valid.reduce((a,b)=>(get(b)-get(a))*(k==='risk'?1:-1)>0?b:a);
    return {v:get(best),n,best,detail:[displayName(best,'district',p.am),displayName(best,'product',p.am),
      k==='risk'?best.components.map(f).join(' + '):''].filter(Boolean).join(' · ')};
  }
  return {v:sum(valid,get)/((p.average&&k!=='units')||['rain','uncertainty'].includes(k)?n:1),n};
}
export function answer(question,rows,week,report,previous=null,lang='auto'){
  const plan=interpret(question,rows,week,report,previous,lang);
  if(plan.error)return plan;
  const p=plan,am=p.am,L=(en,a)=>am?a:en,metric=p.metrics[0],name=k=>label[k][+am];
  const unit=k=>['coverage','coverageWeek','accuracy'].includes(k)?'%':k==='risk'?' / 100':
    ['units','review',...dates].includes(k)?'':k==='rain'?L(' mm',' ሚሜ'):k==='area'?L(' ha',' ሄክታር'):L(' qtl',' ኩንታል');
  const value=(k,v)=>ok(v)?(dates.includes(k)?name('week')+' ':'')+f(v)+unit(k):'—';
  const selected=rows.filter(r=>inScope(r,p.filters));
  const axes=p.weeks.length>1?'week':p.by;
  let data=[],scenario=null;
  const filterText=Object.values(p.filters).flat().map(e=>am?(localName(e)):e.name).join(' · ');
  const timed=p.weeks.length||p.metrics.some(k=>weeklyKeys.includes(k)||k==='risk'||k==='allocation');
  const heading=(p.average?L('Average · ','አማካይ · '):'')+p.metrics.map(name).join(' · ');
  const title=[heading,filterText,metric==='accuracy'?report.selection.holdoutSeason:timed&&!['plant','first','firstReceipt'].includes(metric)&&axes!=='week'?name('week')+' '+p.week:''].filter(Boolean).join(' · ');
  const formula=p.metrics.map(k=>formulas[k][+am]).join(' ')+(p.average?L(' Divide totals by the number of eligible observations to obtain each mean.',' አማካዩ የሚሰላው ድምሩን ለተካተቱት መዝገቦች ብዛት በማካፈል ነው።'):'');
  if(metric==='accuracy'){
    data=report.models.filter(m=>ok(m.holdoutWape)).map(m=>({name:am?models[m.id]:m.label,values:[value(metric,m.holdoutWape)],value:value(metric,m.holdoutWape),v:m.holdoutWape,n:m.n,note:f(m.n)+L(' holdout pairs',' የሙከራ ጥምረቶች'),modelId:m.id}));
  }else for(const w of (p.weeks.length?p.weeks:[p.week])){
    let eligible=selected.map(r=>{
      if(r.current?.week===w)return r;
      if(p.metrics.includes('risk')||metric==='allocation')return assess(r,w,r.geo);
      return {...r,current:r.schedule?.[w-1]??null};
    });
    if(metric==='allocation'){
      scenario=allocate(eligible,p.budget,.3);eligible=scenario.result;
    }
    const split=groups(eligible,r=>axes==='week'?w:axes==='total'?'all':identity(r,axes));
    for(const [,items] of split){
      const r=items[0],cells=p.metrics.map(k=>evaluate(k,items,p)),c=cells[0];
      if(!ok(c.v))continue;
      const groupName=axes==='week'?name('week')+' '+w:axes==='total'?filterText||name('total'):
        displayName(r,axes,am)+(axes==='district'?' · '+r.districtId:axes==='zone'?' · '+displayName(r,'region',am):'');
      const values=cells.map((e,i)=>value(p.metrics[i],e.v));
      const best=c.best||((items.length===1)?r:null);
      let note=c.detail||f(c.n)+' / '+f(items.length)+L(' records',' መዝገቦች');
      if(['gap','excess'].includes(metric)){
        const paired=items.filter(x=>x.paired);
        note=f(c.n)+'/'+f(items.length)+' · '+L('Demand ','ፍላጎት ')+f(sum(paired,'forecast'))+' · '+L('Stock ','ክምችት ')+f(sum(paired,'plannedStock'));
      }
      if(metric==='allocation')note=L('Gap ','ጉድለት ')+f(r.gap)+' · '+L('Unmet ','ቀሪ ')+f(r.left);
      if(p.explain&&metric==='demand'&&best?.explanation){
        const a=best.explanation;note=L('Base ','መነሻ ')+f(a.base)+' '+a.parts.map(([,n])=>(n>=0?'+ ':'− ')+f(Math.abs(n))).join(' ')+' · '+a.unit;
      }
      data.push({name:groupName,v:c.v,n:c.n,value:values.join(' · '),values,note,key:best?.key,series:items});
    }
  }
  if(!data.length){
    if(['firstReceipt','nextReceipt'].includes(metric)&&selected.some(r=>r.schedule))return {am,error:L('No qualifying delivery appears in the available schedules.','በተገኘው መርሐ ግብር ውስጥ የሚደርስ ማዳበሪያ አልተገኘም።')};
    if(metric==='first'&&selected.some(r=>r.schedule))return {am,error:L('No projected shortfall in the available weekly schedules.','በተገኘው የሳምንት መርሐ ግብር ጉድለት አይጠበቅም።')};
    if(scenario)return {am,error:L('No eligible stock gaps for this allocation.','ለዚህ ድልድል ብቁ የሆነ ጉድለት የለም።')};
    return problem('missing',am);
  }
  if(axes!=='week')data.sort((a,b)=>(p.ascending?1:-1)*(a.v-b.v)||a.name.localeCompare(b.name));
  let summary='';
  const leader=data[0],count=data.length;
  if(metric==='units'){
    summary=L('The current selection contains '+f(count)+' distinct entries at the '+name(axes).toLowerCase()+' level.',
      'በተመረጠው መረጃ ውስጥ በ'+name(axes)+' ደረጃ '+f(count)+' የተለያዩ መዝገቦች አሉ።');
  }else if(p.count&&axes!=='total'){
    const positives=data.filter(d=>d.v>0);
    if(['risk','first'].includes(metric))return problem('clarify',am);
    summary=L(f(positives.length)+' of '+f(count)+' groups have a positive value for '+name(metric).toLowerCase()+'.',
      'ከ'+f(count)+' ውስጥ '+f(positives.length)+' ለ«'+name(metric)+'» ከዜሮ በላይ እሴት አላቸው።');
  }else if(scenario){
    summary=L('From '+f(p.budget)+' qtl, allocate '+f(scenario.spend)+' qtl. The remaining shortage is '+f(scenario.unmet)+' qtl. Reserve '+f(scenario.reserve)+' qtl.',
      'ከ'+f(p.budget)+' ኩንታል ውስጥ '+f(scenario.spend)+' ኩንታል ይከፋፈላል። የሚቀረው ጉድለት '+f(scenario.unmet)+' ኩንታል ሲሆን መጠባበቂያው '+f(scenario.reserve)+' ኩንታል ነው።');
  }else if(count===2&&axes!=='model'){
    const d=Math.abs(data[0].v-data[1].v),delta=['coverage','coverageWeek'].includes(metric)?f(d)+L(' percentage points',' የመቶኛ ነጥቦች'):metric==='risk'?f(d)+L(' points',' ነጥብ'):dates.includes(metric)?f(d)+L(' weeks',' ሳምንታት'):value(metric,d);
    summary=L('The difference in '+name(metric).toLowerCase()+' between '+data[0].name+' and '+data[1].name+' is '+delta+'.',
      'በ'+data[0].name+' እና በ'+data[1].name+' መካከል ያለው የ'+name(metric)+' ልዩነት '+delta+' ነው።');
  }else if(axes==='week'){
    const peak=data.reduce((a,b)=>a.v>=b.v?a:b);
    summary=L(name(metric)+' peaks at '+peak.values[0]+' in '+peak.name.toLowerCase()+'.',
      'ከፍተኛው '+name(metric)+' በ'+peak.name+' ሲሆን መጠኑ '+peak.values[0]+' ነው።');
  }else if(count===1){
    const v=leader.values[0],scope=leader.name;
    if(metric==='first')summary=L('The first projected shortage in '+scope+' occurs in '+v.toLowerCase()+'.','በ'+scope+' የመጀመሪያው ጉድለት በ'+v+' ይጠበቃል።');
    else if(metric==='coverage'||metric==='coverageWeek')summary=L('Stock covers '+v+' of projected demand in this selection.','የሚገኘው ክምችት ከሚጠበቀው ፍላጎት '+v+' ይሸፍናል።');
    else if(metric==='gap')summary=L('The projected shortage is '+v+' for '+scope+'.','ለ'+scope+' የሚጠበቀው ጉድለት '+v+' ነው።');
    else summary=L(name(metric)+' for '+scope+' '+(metric==='demand'||metric==='orders'||metric==='receipts'?'are ':'is ')+v+'.',scope+' · '+name(metric)+' '+v+' ነው።');
  }else{
    summary=L(leader.name+' has the '+(p.ascending?'lowest ':'highest ')+name(metric).toLowerCase()+' at '+leader.values[0]+'.',
      (p.ascending?'ዝቅተኛው ':'ከፍተኛው ')+name(metric)+' በ'+leader.name+' ነው። መጠኑ '+leader.values[0]+' ነው።');
  }
  if(p.explain&&metric==='risk'){
    const best=leader.series.reduce((a,b)=>b.risk>a.risk?b:a);
    const i=best.components.indexOf(Math.max(...best.components));
    const driver=[L('shortage severity','የጉድለት መጠን'),L('planting urgency','የዘር ወቅት አስቸኳይነት'),L('forecast uncertainty','የትንበያ እርግጠኛነት ማነስ'),L('data quality','የመረጃ ጥራት')][i];
    if(best.risk>0)summary+=L(' The largest contribution to this score is '+driver+' ('+f(best.components[i])+' points).',' ለዚህ ነጥብ ከፍተኛ ድርሻ ያለው '+driver+' ሲሆን '+f(best.components[i])+' ነጥብ አለው።');
  }
  const view=metric==='accuracy'?'models':metric==='allocation'?'allocation':weeklyKeys.includes(metric)||['orders','rain','area'].includes(metric)?'season':metric==='review'?'quality':'risk';
  return {am,plan,prompt:question,title,metric,formula,week:p.week,summary,view,count,axes,allData:data,columns:[name(axes),...p.metrics.map(name),L('Evidence','የስሌቱ መሠረት')],data:axes==='week'?data:data.slice(0,p.limit)};
}
