import {totals,groups,sum,assess,ranked,weekly,allocate,pilot} from './operations.js';
import {brief,answer} from './briefing.js';
import {toCSV} from './csv.js';
export const planningViews={
  risk:{label:'Risk map',title:'Where could stock run short?',description:'Compare local shortages and surpluses, then open a priority score to review the inputs.'},
  season:{label:'Planting calendar',title:'Planting and delivery calendar',description:'Track weekly purchases, scheduled receipts and unmet demand across the season.'},
  allocation:{label:'Stock allocation',title:'Allocate additional stock',description:'Compare priority-based dispatch with proportional distribution under the same stock limit.'},
  brief:{label:'Weekly brief',title:'Weekly management brief',description:'Review and export an English or Amharic summary of the current plan.'},
  ask:{label:'Ask Fertilizer AI',title:'Ask Fertilizer AI',description:'Explore the selected records with questions about forecast accuracy, shortages and stock.'}
};
const $=id=>document.getElementById(id);
const ok=Number.isFinite;
const nf=new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const f=n=>ok(n)?nf.format(n):'—';
const signed=n=>ok(n)?(n>0?'+':'')+f(n):'—';
const percent=n=>ok(n)?f(n)+'%':'—';
const btn=(label,attr,primary=false)=>`<button type="button" class="button button-small ${primary?'button-primary':'button-secondary'}" ${attr}>${label}</button>`;
const panel=(title,desc,body,actions='')=>`<section class="panel plan-panel"><div class="panel-heading"><div><h2>${title}</h2><p>${desc}</p></div>${actions}</div><div class="panel-body">${body}</div></section>`;
const stats=items=>`<div class="plan-stats">${items.map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>`;
const table=(heads,body)=>`<div class="table-wrap"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${body||`<tr><td colspan="${heads.length}">No matching records with the required inputs.</td></tr>`}</tbody></table></div>`;
const line=cells=>'<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>';
const note=t=>`<p class="plan-note">${t}</p>`;
const select=(id,label,values,current,esc)=>`<label class="plan-field">${label}<select id="${id}">${values.map(v=>`<option ${v===current?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
const weekLabel=w=>w?'W'+w:'—';
const levelNames=['Region','Zone','Woreda / unit'];
const levels=['regionPcode','zonePcode','pcode'];
const names=['region','zoneName','district'];
const labels=['Season gap','Excess stock','Weekly backlog'];
const colors=[['#eff3ed','#f9d9ab','#f0ae61','#d56835','#923529'],['#eff3ed','#cbe9e5','#81c9ba','#33988e','#12605c'],['#eff3ed','#dbdbf9','#aaa9ea','#7a77c9','#4d498d']];
export function createPlanner({state,esc,geographyFor,modelLabel,downloadText,sourceLabel,geographicScopeLabel,renderView,openDrawer}){
  let previous,rows=[],week=20,stack=[],layer=0,shapes=null,mapError=false,request=null,product='Urea',budget=null,floor=.3,am=false;
  let entries=[],viewRows=[],plan,trial='Amhara',control='Oromia',question='',qResult=null,page=0,order='Priority',rankFilter='';
  const scope=()=>esc(geographicScopeLabel());
  const rowLink=r=>`<button class="text-button" data-open-district="${esc(r.key)}">${esc(r.district)}</button><small class="plan-sub">${esc(r.product)} · ${esc(r.geo.zoneName)} · ${esc(r.region)}</small>`;
  function update(){
    if(previous===state.report)return;
    previous=state.report;stack=[];page=0;budget=null;question='';qResult=null;rankFilter='';
    rows=state.report.forecasts.map(r=>assess(r,week,geographyFor(r)));
    if(state.product||!rows.some(r=>r.product===product))product=state.product||rows[0]?.product||'Urea';
  }
  function refresh(){const y=window.scrollY;renderView();window.scrollTo(0,y)}
  function changeWeek(w){
    week=Math.max(1,Math.min(52,w));
    rows=state.report.forecasts.map(r=>assess(r,week,geographyFor(r)));
    qResult=null;page=0;refresh();
  }
  function weekPicker(){
    const date=n=>new Date(Date.UTC(state.forecastSeason,0,n)).toLocaleDateString('en-GB',{month:'short',day:'numeric',timeZone:'UTC'});
    const dates=date(7*(week-1)+1)+' – '+(week===52?'31 Dec':date(week*7));
    return `<div class="week-pick"><strong>Planning week</strong>${btn('‹','id="earlier" aria-label="Previous week" '+(week===1?'disabled':''))}
    <select id="planWeek" aria-label="Planning week">${Array.from({length:52},(_,i)=>`<option value="${i+1}" ${i+1===week?'selected':''}>Week ${i+1}</option>`).join('')}</select>
    ${btn('›','id="later" aria-label="Next week" '+(week===52?'disabled':''))}<span>${dates}</span><small>Base forecast and planned receipts · scenario</small></div>`;
  }
  const info=(e)=>`<strong>${esc(e.name)}</strong> · ${f(e.t.gap)} qtl gap · ${f(e.t.excess)} qtl excess · ${f(e.t.backlog)} qtl backlog at W${week}`;
  function mapPanel(isOverview){
    const start=state.zone||state.woreda?2:state.region?1:0;
    const level=start+stack.length;
    viewRows=rows.filter(r=>stack.every((s,i)=>(r.geo[levels[start+i]]||'unknown')===s.id));
    const t=totals(viewRows);
    entries=[...groups(viewRows,r=>r.geo[levels[level]]||'unknown')].map(([id,list])=>{
      const g=list[0],t=totals(list),name=id==='unknown'?'Unmatched records':g[names[level]]||g.geo[names[level]];
      const amount=[t.gap,t.excess,t.backlog][layer];
      const basis=layer===1?t.stock:layer===2?sum(list.filter(r=>r.current),'forecast'):t.forecast;
      const rate=ok(amount)?(basis>0?amount/basis*100:0):null;
      const color=rate==null?'#d8dfe2':colors[layer][rate<=0?0:rate<=5?1:rate<=10?2:rate<=20?3:4];
      return {id,name,list,t,amount,rate,color,level};
    }).sort((a,b)=>(b.amount??-1)-(a.amount??-1)||a.name.localeCompare(b.name));
    const tabs=labels.map((name,i)=>`<button data-layer="${i}" aria-pressed="${i===layer}">${name}</button>`).join('');
    const crumbs=`<button data-back="0">${start?'Filtered scope':'Ethiopia'}</button>`+stack.map((s,i)=>`<span>›</span><button data-back="${i+1}">${esc(s.name)}</button>`).join('');
    const legend=['0%','≤5%','≤10%','≤20%','>20%','No data'].map((l,i)=>`<span><i style="background:${colors[layer][i]||'#d8dfe2'}"></i>${l}</span>`).join('');
    const list=entries.map((e,i)=>`<button class="map-row" data-area="${i}"><i style="background:${e.color}"></i><span>${esc(e.name)}<small id="mapNote${i}">${e.t.pairs}/${e.t.n} paired</small></span><strong>${f(e.amount)}<small>${percent(e.rate)}</small></strong><b>›</b></button>`).join('');
    const body=`<div class="plan-crumb">${crumbs}<span>· ${levelNames[level]} level</span></div>
      <div class="map-layout"><div class="map-surface"><div class="map-strip" id="mapStatus" aria-live="polite">${info({name:'Selected area',t})}</div>
      <div id="mapGraphic" class="map-graphic">Loading boundaries…</div><div class="map-key">${legend}</div></div>
      <div class="map-right"><div class="map-col"><b>${levelNames[level]}</b><span>${labels[layer]} · qtl</span></div><div class="map-list">${list}</div></div></div>
      ${note('Colour shows '+['shortage as a share of paired demand','excess as a share of paired stock','unmet demand at W'+week+' as a share of scheduled seasonal demand'][layer]+'. The list ranks volumes. Gaps and surpluses are summed separately by district and product. '+f(t.pairs)+' of '+f(t.n)+' series paired · '+f(t.scheduled)+' with schedules.')}
      <div class="plan-note"><span id="mapCoverage"></span> Boundaries adapted from CSA and regional BoFED via <a href="https://data.humdata.org/dataset/cod-ab-eth" target="_blank" rel="noopener">OCHA FISS</a> · <a href="https://creativecommons.org/licenses/by/3.0/igo/" target="_blank" rel="noopener">CC BY 3.0 IGO</a>. No UN endorsement or acceptance implied.</div>
      ${isOverview?'<div class="plan-actions">'+btn('View priority ranking','data-view="risk"',true)+btn('Planting calendar','data-view="season"')+'</div>':''}`;
    return panel('Supply risk map',level===2?'Select a district to compare products.':'Select an area to drill down without refitting.',body,`<div class="plan-tabs">${tabs}</div>`);
  }
  function draw(){
    const target=$('mapGraphic');
    if(!target)return;
    const surface=target.closest('.map-layout');
    surface.onmouseleave=()=>{if($('mapStatus'))$('mapStatus').innerHTML=info({name:'Selected area',t:totals(viewRows)});surface.querySelectorAll('path.selected').forEach(p=>p.classList.remove('selected'))};
    if(!shapes&&!mapError){
      request??=fetch('./boundaries.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{shapes=data;draw()}).catch(()=>{mapError=true;draw()});
      return;
    }
    let count=0;
    const paths=entries.map((e,i)=>{
      const d=shapes?.[e.id];
      if(!d){$('mapNote'+i).textContent+=' · list only';return ''}
      count++;
      return `<path data-area="${i}" d="${esc(d)}" fill="${e.color}" stroke="#fff" stroke-width="1.3" vector-effect="non-scaling-stroke" fill-rule="evenodd"><title>${esc(e.name)} · ${f(e.amount)} qtl</title></path>`;
    }).join('');
    $('mapCoverage').textContent=count+' of '+entries.length+' boundaries shown. Unmapped areas stay in totals and lists.';
    if(!count){target.textContent=mapError?'Map file unavailable. Use the area list.':'No verified shapes in this scope. Select an area in the list.';return}
    target.innerHTML=`<svg role="img" aria-label="${labels[layer]} by ${levelNames[entries[0].level]}. Equivalent buttons follow the map."><g>${paths}</g></svg>`;
    const svg=target.querySelector('svg'),box=svg.querySelector('g').getBBox();
    const pad=Math.max(box.width,box.height)*.035;
    svg.setAttribute('viewBox',[box.x-pad,box.y-pad,box.width+2*pad,box.height+2*pad].join(' '));
    if(entries[0].level===0&&count>=10){
      const positions={'Amhara':[367,267],'Oromia':[482,551],'Somali':[734,570],'Tigray':[388,147],'Afar':[521,297],'Gambela':[129,513],'Sidama':[391,615],'South Ethiopia':[298,676]};
      entries.forEach((e,i)=>{
        const pos=positions[e.name];
        if(pos&&shapes[e.id])svg.insertAdjacentHTML('beforeend',`<text x="${pos[0]}" y="${pos[1]}" text-anchor="middle" font-size="23" font-weight="650" pointer-events="none" fill="#142e33" stroke="white" stroke-width="3.6" paint-order="stroke">${esc(e.name)}</text>`);
      });
    }
  }
  function drill(i){
    const e=entries[i];if(!e)return;
    if(e.id!=='unknown'&&e.level<2){
      stack.push({id:e.id,name:e.name});page=0;rankFilter='';refresh();
    }else{
      const pick=$('mapChoice');
      pick.innerHTML=`<div class="map-choice-head"><b>${esc(e.name)}</b>${btn('Close','id="closeChoice"')}</div>`+
        table(['District · product','Forecast','Stock','Gap','Excess','Priority'],e.list.map(r=>line([rowLink(r),f(r.forecast),f(r.plannedStock),f(r.gap),f(r.excess),f(r.risk)])).join(''));
      pick.hidden=false;pick.scrollIntoView({block:'nearest'});
    }
  }
  const riskDocs='The score adds up to 45 points for the seasonal gap as a share of demand, 30 for urgency, 15 for uncertainty and 10 for incomplete data. A backlog now receives all urgency points. A shortfall eight or more weeks away receives none. Missing stock or demand prevents scoring. Review flags call for verification before dispatch.';
  function ranking(){
    const search=rankFilter.toLowerCase();
    let all=viewRows.filter(r=>[r.district,r.districtId,r.product,r.region,r.geo.zoneName].join(' ').toLowerCase().includes(search));
    if(order==='Needs review')all=all.filter(r=>r.review);
    if(order==='Largest gap')all.sort((a,b)=>(b.gap??-1)-(a.gap??-1));
    else all.sort((a,b)=>(b.risk??-1)-(a.risk??-1)||(b.gap??-1)-(a.gap??-1));
    const pages=Math.max(1,Math.ceil(all.length/10));page=Math.min(page,pages-1);
    return table(['District · product','Score / 100','Gap · qtl','First gap','W'+week+' backlog','Score components¹','Checks'],all.slice(page*10,page*10+10).map(r=>line([rowLink(r),
      `<span class="score">${f(r.risk)}</span>`,f(r.gap),r.schedule?(!r.first?'None':weekLabel(r.first)):'Unknown',f(r.current?.backlog),r.paired?r.components.map(f).join(' + '):'Unscored',r.review?'Review':'Complete'])).join(''))+
      `<div class="plan-actions">${btn('Previous','id="prevRank" '+(!page?'disabled':''))} ${page+1} / ${pages} · ${f(all.length)} series ${btn('Next','id="nextRank" '+(page+1>=pages?'disabled':''))}</div>`;
  }
  function risk(){
    return weekPicker()+mapPanel(false)+'<div id="mapChoice" class="panel plan-panel map-choice" hidden></div>'+
     panel('Priority ranking','District–product series in the map selection. Open a district for its forecast explanation.',
      `<div class="plan-controls"><label class="plan-field">Find a district or product<input type="search" id="prioritySearch" value="${esc(rankFilter)}" placeholder="Name or P-code"></label>${select('rankOrder','Show',['Priority','Largest gap','Needs review'],order,esc)}</div>
      <div id="rankResults">${ranking()}</div>${note('¹ '+riskDocs)}`,btn('Export risk CSV','id="riskCSV"'));
  }

  function season(){
    const weeks=weekly(rows),timed=rows.filter(r=>r.schedule),active=weeks[week-1];
    const crops=[...groups(rows,r=>r.inputs.crop||'Unspecified')].map(([crop,items])=>{
      const starts=items.map(r=>r.inputs.week).filter(ok);
      const dates=starts.length?'W'+Math.min(...starts)+' – W'+(Math.max(...starts)+2):'Unknown';
      const rains=items.map(r=>r.inputs.rain).filter(ok);
      const areas=[...groups(items,r=>r.districtId).values()].map(g=>{
        const unique=new Set(g.map(r=>r.inputs.cultivated).filter(ok));return unique.size===1?[...unique][0]:null;
      }).filter(ok);
      const orders=items.map(r=>r.inputs.orders).filter(ok);
      return line([esc(crop),f(items.length),dates,f(items.filter(r=>r.inputs.week&&week>=r.inputs.week&&week<r.inputs.week+3).length),rains.length?f(sum(rains,x=>x)/rains.length)+' ('+rains.length+')':'—',areas.length?f(sum(areas,x=>x))+' ('+areas.length+')':'—',orders.length?f(sum(orders,x=>x))+' ('+orders.length+')':'—']);
    });
    let calendar='';
    if(!active)calendar=panel('Weekly schedule unavailable','No series has an eligible forecast, planting start and balanced stock receipt schedule.',note('Add planting_week and receipts_qtl to the dated local CSV. Opening stock belongs in week 1.'),btn('Data quality','data-view="quality"'));
    else{
      const peak=Math.max(...weeks.flatMap(t=>[t.demand,t.receipt,t.backlog]),1);
      const points=key=>weeks.map((t,i)=>[16+i*17,182-158*t[key]/peak].join(',')).join(' ');
      const chart=`<div class="plan-key"><span>Purchases</span><span>Receipts</span><span>Backlog</span><small>Scale 0 – ${f(peak)} qtl</small></div>
        <div class="week-chart"><svg viewBox="0 0 900 213" aria-label="Weekly demand, receipts and backlog. Select a week on the chart or use the week field.">
        ${[24,63,103,142,182].map(y=>`<path d="M8 ${y}h884" stroke="#e1eae7"/>`).join('')}
        <rect x="${8+17*(week-1)}" y="9" width="17" height="174" fill="#e2ede8"/>
        ${weeks.map((t,i)=>`<rect x="${10+i*17}" y="${182-158*t.receipt/peak}" width="12" height="${158*t.receipt/peak}" rx="2" fill="#84b7d3"/>`).join('')}
        <polyline points="${points('demand')}" stroke="#08796e" stroke-width="3" fill="none"/>
        <polyline points="${points('backlog')}" stroke="#c25531" stroke-width="3" fill="none"/>
        ${weeks.map((t,i)=>`${(i%5===0)?'<text x="'+(16+i*17)+'" y="204" font-size="12" text-anchor="middle" fill="#536b74">W'+t.week+'</text>':''}<rect data-week="${t.week}" x="${7.5+i*17}" y="0" width="17" height="185" fill="transparent"><title>Week ${t.week} · ${f(t.demand)} qtl demand · ${f(t.receipt)} received · ${f(t.backlog)} unmet</title></rect>`).join('')}</svg></div>`;
      const first=weeks.find(t=>t.short>0);
      calendar=panel('Weekly supply and demand',f(timed.length)+' of '+f(rows.length)+' series have complete schedules. '+(first?'First projected shortfall in week '+first.week+'.':'No weekly gaps projected in these schedules.'),
        stats([['W'+week+' demand · qtl',f(active.demand)],['Receipts · qtl',f(active.receipt)],['Unmet to date · qtl',f(active.backlog)],['Short during planting',f(active.plantingShort)+' / '+f(active.planting)]])+chart+
        note('Planning weeks start on 1 January. Week 52 includes the remaining days. The purchase profile assigns 10% one week before planting, then 45%, 30% and 15% over three planting weeks. Week 1 starts combine the first two shares. Unmet demand carries forward within each series.')+
        '<details><summary>View all 52 weeks</summary>'+table(['Week','Demand','Receipts','Backlog','In planting','Short in planting'],weeks.map(t=>line([weekLabel(t.week),f(t.demand),f(t.receipt),f(t.backlog),t.planting,t.plantingShort])).join(''))+'</details>',btn('Export weekly CSV','id="weeklyCSV"'));
      const atRisk=ranked(timed.filter(r=>r.next)).sort((a,b)=>a.next-b.next||b.risk-a.risk);
      calendar+=panel('Next shortages','First 12 scheduled series with a current or upcoming backlog. Ranking breaks ties.',
        table(['District · product','Crop','Planting','Next gap','W'+week+' demand','W'+week+' receipts','W'+week+' backlog'],atRisk.slice(0,12).map(r=>line([rowLink(r),esc(r.inputs.crop||'—'),weekLabel(r.inputs.week)+'–'+weekLabel(r.inputs.week+2),weekLabel(r.next),f(r.current.demand),f(r.current.receipt),f(r.current.backlog)])).join('')));
    }
    return weekPicker()+calendar+panel('Crop and climate inputs','Preseason inputs available by the forecast cutoff. Counts in parentheses show coverage.',
      table(['Crop','Series','Planting span','Active now','Mean rain · mm','Cultivated ha','Orders · qtl'],crops.join(''))+
      note('Rainfall is a series mean over the agreed preseason window. Area counts each district once per crop and excludes conflicting area values. Area and rainfall require a consistent definition across records. Crop names group schedules. The regression and boosting models can use rainfall, area, orders and planting week.'));
  }
  function allocation(){
    const eligible=rows.filter(r=>r.product===product);
    const t=totals(eligible);
    if(budget==null)budget=Math.floor((t.gap||0)*.5);
    plan=allocate(eligible,budget,floor);
    const controls=`<form id="stockForm" class="plan-controls">${select('allocationProduct','Product',[...new Set(rows.map(r=>r.product))],product,esc)}
      <label class="plan-field">Additional stock · qtl<input id="budget" type="number" min="0" max="100000000000000000" step="any" required value="${budget}"></label>
      <label class="plan-field">Guaranteed share of proportional allocation<select id="floor">${[0,.1,.3,.5,.75,1].map(v=>`<option value="${v}" ${v===floor?'selected':''}>${f(v*100)}%</option>`).join('')}</select></label><button class="button button-primary">Calculate</button></form>`;
    const compare=table(['Rule','Total unmet · qtl','Weighted unmet¹','Series reached','Gaps fully covered'],[
      line(['Priority + floor',f(plan.unmet),f(plan.weighted),plan.served,plan.covered]),
      line(['Proportional',f(plan.unmet),f(plan.fairWeighted),plan.spend>0?plan.result.length:0,plan.fairCovered])
    ].join(''));
    const priority=plan.result.map(r=>line([rowLink(r),f(r.risk),f(r.gap),'<b>'+f(r.allocated)+'</b>',f(r.proportional),signed(r.allocated-r.proportional),f(r.left),r.review?'Review':'—']));
    return weekPicker()+panel('Dispatch scenario','One product per run. Start with half the scoped shortage or enter a fixed quantity.',
      controls+stats([['Local gap · qtl',f(t.gap)],['Allocated · qtl',f(plan.spend)],['Reserve · qtl',f(plan.reserve)],['Still unmet · qtl',f(plan.unmet)]])+
      compare+note('¹ Weighted unmet = sum of each remaining gap × priority score ÷ 100. After guaranteeing the chosen share of the proportional plan, the solver sends each remaining quintal to the highest score with an open gap. This minimizes weighted unmet demand under those constraints. Both plans cover the same total volume.')+
      note(f(t.n-t.pairs)+' series excluded for missing forecasts or stock. This single-product scenario assumes divisible quantities and no transport limits. It does not change base forecasts, schedules or other reports. Verify flagged series before use.'))+
      panel('District recommendations',esc(product)+' · '+f(budget)+' qtl available · '+percent(floor*100)+' floor · '+f(priority.length)+' seasonal gaps',
        '<div class="plan-scroll">'+table(['District · product','Score','Gap','Allocation','Proportional','Change','Unmet','Checks'],priority.join(''))+'</div>'+note('Displayed values are rounded. The CSV retains full precision.'),btn('Export plan CSV','id="planCSV" '+(!priority.length?'disabled':'')));
  }
  function explain(r){
    const a=r.explanation;
    if(!a)return note('No eligible forecast. Inspect the flags below.');
    const log=a.unit!=='qtl',parts=a.parts.filter(([,v])=>Math.abs(v)>1e-10).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
    const abs=Math.max(...parts.map(([,v])=>Math.abs(v)),.00001);
    const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:log?5:2});
    const desc=r.actualModelId==='boost'?'Each split receives the change in mean residual along the prediction path. The base includes the starting mean and tree roots.':r.actualModelId==='pooled_ridge'?'Each value is a fitted coefficient times its input, including the missingness term.':'These are the terms used in the fitted forecast.';
    const x=assess(r,week,geographyFor(r));
    return `<section class="drawer-section"><h3>Forecast explanation</h3>${note(esc(modelLabel(r.actualModelId))+' · '+esc(a.unit)+' · Base '+num(a.base)+'. '+desc)}
      ${parts.map(([name,v])=>`<div class="attrib"><span>${esc(name)}</span><i><b style="width:${Math.abs(v)/abs*100}%;background:${v<0?'#bc623a':'#098072'}"></b></i><strong>${v>0?'+':''}${num(v)}</strong></div>`).join('')}
      ${note((log?'Exponentiate the base plus all terms, then subtract one. ':'Add the terms to the base. ')+'The result is '+num(r.forecast)+' qtl before any scenario changes. Contributions describe this model and do not establish causation.')}
      <h3>Weekly supply check</h3>${note(x.schedule?'First projected shortfall · '+(x.first?weekLabel(x.first):'none')+' · planned receipts in week:quantity format · '+esc(x.inputs.receipts):'An eligible schedule and forecast are required.')}
      ${x.schedule?table(['Week','Demand','Receipts','Backlog'],x.schedule.filter(t=>t.demand||t.receipt||t.week===week).map(t=>line([weekLabel(t.week),f(t.demand),f(t.receipt),f(t.backlog)])).join('')):''}
      ${note(x.paired?'Priority '+f(x.risk)+' / 100 · '+x.components.map(f).join(' + ')+' for gap, urgency, uncertainty and quality.':'Priority withheld until stock and forecast are both known.')}</section>`;
  }
  function impact(){
    const regions=[...new Set(rows.map(r=>r.region))].sort();
    if(regions.length<2)return panel('Pilot comparison','Two regions are needed. Clear the geographic filters to select both groups.',note('Keep product filters consistent across groups.'));
    if(!regions.includes(trial))trial=regions[0];
    if(!regions.includes(control)||trial===control)control=regions.find(r=>r!==trial);
    const result=pilot(state.report,trial,control);
    const controls=`<div class="plan-controls">${select('trial','Pilot region',regions,trial,esc)}${select('control','Comparison region',regions.filter(x=>x!==trial),control,esc)}</div>`;
    let content=note('No balanced panel. Each region needs the same series in both years, with forecast, actual purchases, existing plan, planting stockout days and carryover.');
    if(result){
      const {a,b,before,after,changes}=result;
      content=table(['Measure','Pilot '+before,'Pilot '+after,'Control '+before,'Control '+after,'Net change'],[['model','Model WAPE · %'],['existing','Existing plan WAPE · %'],['days','Mean planting stockout days'],['carry','Mean carryover · qtl']].map(([k,l])=>line([l,...[...a,...b].map(t=>f(t[k])),signed(changes[k])])).join(''))+
      note('Matched series · '+esc(trial)+' '+a[0].n+' · '+esc(control)+' '+b[0].n+'. Net change equals the pilot change minus the control change. WAPE changes use percentage points. Lower values favour the pilot trend.')+
      note('The model is replayed on historical data. The existing plan is a separately recorded forecast. Stockouts and carryover describe the recorded process only. No intervention is assigned here. Establish adoption, comparable trends and timing before interpreting differences as impact.');
    }
    return panel('Pilot and control comparison',state.synthetic?'Synthetic example · the selected regions are illustrative. No field intervention took place.':'Unverified observational comparison of the final two consecutive years.',controls+content);
  }

  function reportText(){
    const location=[state.region,state.zone?rows[0]?.geo.zoneName:'',state.woreda?rows[0]?.district:'',state.product].filter(Boolean);
    const methods={boost:'ግራዲየንት ቡስቲንግ',hierarchical:'ተዋረዳዊ የዕድገት ሞዴል',pooled_ridge:'ሪጅ ሪግሬሽን',moving_average:'የሦስት ወቅቶች አማካይ',last_season:'ያለፈው ወቅት'};
    const id=state.report.selection.modelId;
    return brief(rows,{week,year:state.forecastSeason,am,synthetic:state.synthetic,
      scope:am?'የመረጃ ወሰን · '+(location.join(' / ')||'ሁሉም አካባቢዎችና ምርቶች'):geographicScopeLabel(),
      model:am?'የትንበያ ዘዴ · '+methods[id]:'Forecast method · '+modelLabel(id)});
  }
  function reports(){
    const content=`<div class="plan-tabs"><button id="en" aria-pressed="${!am}">English</button><button id="am" lang="am" aria-pressed="${am}">አማርኛ</button></div>`;
    return weekPicker()+panel('Management brief','Generated from the base plan. Alerts update with the week and filters.',
      `<article class="brief-copy" lang="${am?'am':'en'}">${esc(reportText())}</article><div class="plan-actions">${btn(am?'ሪፖርቱን አውርድ':'Download brief','id="saveBrief"',true)}${btn(am?'አትም':'Print brief','id="printWeekly"')}</div>`,content);
  }
  function ask(){
    const examples=['Which regions have the largest shortages?','Top 5 districts by risk','Where is excess Urea stock?','Which zones run short in week 22?','Compare model WAPE'];
    const result=!qResult?'':qResult.error?note(esc(qResult.error)):`<h3>${esc(qResult.title)}</h3>${table(['Scope','Result','Supporting calculation'],qResult.data.map(d=>line([d.key?`<button class="text-button" data-open-district="${esc(d.key)}">${esc(d.name)}</button>`:esc(d.name),esc(d.value),esc(d.note)])).join(''))}${note(esc(qResult.formula))}
      <div class="plan-actions">${btn('Inspect supporting view','data-view="'+qResult.view+'"')}${btn('Export calculation','id="answerCSV"')}${qResult.metric?btn('Supporting records','id="supportCSV"'):''}</div>`;
    return weekPicker()+panel('Ask about the current plan','Local English question matching over the filtered data. This tool has no external model or account access.',
      `<form id="askForm"><label for="question">Your question</label><div class="ask-bar"><input name="question" id="question" maxlength="250" required placeholder="Which districts have the largest stock gaps?" value="${esc(question)}"><button class="button button-primary">Ask</button></div></form>
      <div class="question-samples">${examples.map(q=>`<button data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <div class="answer" role="status">${result}</div>${note('Scope · '+scope()+'. Use the filters to restrict the calculation. Import only records you are authorized to use. The public demo does not enforce institutional access permissions.')}`);
  }
  function csv(data,name){
    if(!data.length)return;
    const prepared=data.map(r=>({source:sourceLabel(),season:state.forecastSeason,scope:geographicScopeLabel(),model:state.report.selection.modelId,planning_week:week,...r}));
    downloadText(toCSV(prepared,Object.keys(prepared[0])),'fertilizer_'+name+'_'+state.forecastSeason+'.csv');
  }
  const identity=r=>({district_id:r.districtId,district:r.district,zone:r.geo.zoneName,region:r.region,product:r.product});
  const root=$('main-content');
  root.addEventListener('submit',event=>{
    if(event.target.id==='stockForm'){
      event.preventDefault();budget=Number($('budget').value);floor=Number($('floor').value);refresh();
    }
    if(event.target.id==='askForm'){
      event.preventDefault();question=$('question').value.trim();qResult=answer(question,rows,week,state.report);refresh();
    }
  });
  root.addEventListener('input',event=>{
    if(event.target.id==='question'&&qResult){qResult=null;root.querySelector('.answer').innerHTML=''}
    if(event.target.id==='prioritySearch'){rankFilter=event.target.value;page=0;$('rankResults').innerHTML=ranking()}
    if(['budget','floor'].includes(event.target.id))$('planCSV').disabled=true;
  });
  root.addEventListener('change',event=>{
    const {id,value}=event.target;
    switch(id){
      case 'allocationProduct':product=value;budget=null;refresh();break;
      case 'planWeek':changeWeek(Number(value));break;
      case 'trial':trial=value;refresh();break;
      case 'control':control=value;refresh();break;
      case 'rankOrder':order=value;page=0;$('rankResults').innerHTML=ranking();break;
    }
  });
  function hover(e){
    const item=e.target.closest('[data-area]');
    if(!item)return;
    const i=item.dataset.area;
    $('mapStatus').innerHTML=info(entries[i]);
    document.querySelectorAll('.map-graphic path.selected').forEach(p=>p.classList.remove('selected'));
    document.querySelector('.map-graphic path[data-area="'+i+'"]')?.classList.add('selected');
  }
  root.addEventListener('mouseover',hover);
  root.addEventListener('focusin',hover);
  root.addEventListener('click',event=>{
    const el=event.target.closest('button,[data-area],[data-week]');
    if(!el)return;
    const d=el.dataset;
    if(d.view==='season'&&state.view==='ask'&&qResult?.week&&qResult.week!==week){
      week=qResult.week;rows=state.report.forecasts.map(r=>assess(r,week,geographyFor(r)));qResult=null;
    }
    if(d.week)changeWeek(+d.week);
    if(d.area!=null)drill(+d.area);
    if(d.back!=null){stack=stack.slice(0,+d.back);page=0;rankFilter='';refresh()}
    if(d.layer!=null){layer=+d.layer;refresh()}
    if(d.ask){$('question').value=d.ask;$('askForm').requestSubmit()}
    switch(el.id){
      case 'closeChoice':$('mapChoice').hidden=true;break;
      case 'earlier':changeWeek(week-1);break;
      case 'later':changeWeek(week+1);break;
      case 'prevRank':case 'nextRank':page+=el.id==='prevRank'?-1:1;$('rankResults').innerHTML=ranking();break;
      case 'riskCSV':csv([...ranked(viewRows),...viewRows.filter(r=>!r.paired)].map(r=>({...identity(r),risk:r.risk,forecast:r.forecast,planned_stock:r.plannedStock,gap:r.gap,excess:r.excess,first_week:r.first,backlog:r.current?.backlog,gap_points:r.paired?r.components[0]:null,urgency_points:r.paired?r.components[1]:null,uncertainty_points:r.paired?r.components[2]:null,quality_points:r.paired?r.components[3]:null,review:r.review})),'risk');break;
      case 'weeklyCSV':csv(weekly(rows),'weekly');break;
      case 'planCSV':csv(plan.result.map(r=>({...identity(r),available:budget,floor,score:r.risk,gap:r.gap,allocated:r.allocated,proportional:r.proportional,unmet:r.left,review:r.review})),'allocation');break;
      case 'en':case 'am':am=el.id==='am';refresh();break;
      case 'saveBrief':downloadText(reportText(),'fertilizer_'+state.forecastSeason+'_W'+week+(am?'_am':'_en')+'.txt','text/plain;charset=utf-8');break;
      case 'printWeekly':window.print();break;
      case 'supportCSV':csv(qResult.data.flatMap(d=>d.series.map(r=>{
        const w=qResult.week,t=r.schedule?.[w-1];
        return {...identity(r),question,group:d.name,metric:qResult.metric,requested_week:w,forecast:r.forecast,stock:r.plannedStock,paired:r.paired,gap:r.gap,excess:r.excess,
          scheduled:Boolean(t),weekly_demand:t?.demand,weekly_receipt:t?.receipt,backlog:t?.backlog,priority:r.risk,review:r.review};
      })),'support');break;
      case 'answerCSV':csv(qResult.data.map(r=>({question,metric:qResult.title,group:r.name,value:r.value,evidence:r.note,formula:qResult.formula})),'answer');break;
    }
  });
  return {update,draw,impact,explain,reportText,
    overview:()=>mapPanel(true)+'<div id="mapChoice" class="panel plan-panel map-choice" hidden></div>',
    views:{risk,season,allocation,brief:reports,ask}};
}
