import {mount} from './live.js?v=20261228g';
let closeLive=null;
const $=id=>document.getElementById(id), main=$('results');
const pages={
overview:['Fertilizer demand outlook','Explore district forecasts, stock plans and potential gaps across Ethiopia.'],
risk:['Where could stock run short?','Select a region, zone or woreda on the map or in the list.'],
season:['Planting and delivery calendar','Explore 52 weeks of scheduled receipts and projected purchases.'],
allocation:['Stock allocation','Compare four prepared supply scenarios for each fertilizer product.'],
brief:['Weekly management brief','Read an illustrative national briefing in English or Amharic.'],
forecast:['Live forecast','Run a new forecast with a different season, forecast target or supply scenario.'],
ask:['Ask Fertilizer AI','Ask a planning question in English or Amharic and check the figures behind the answer.'],
quality:['Data quality','Review the coverage and limitations of the example records.'],
pilot:['Pilot scorecard','Review pilot and comparison trends for two synthetic seasons.'],
method:['About this demo','How to interpret the results and geographic coverage.'],
eabc:['EABC planning','Review planned stock, projected purchases and recorded sales by season.'],
branches:['Branch coverage','Explore a fictional assignment of districts to 19 demonstration branches.'],
monitor:['Pilot monitoring','Compare reporting, planting-week stockouts and final inventory.'],
review:['Planner review','Walk through an illustrative forecast adjustment and review.'],
savings:['Inventory cost scenarios','Explore the effect of forecast errors on potential costs in birr.']
};
const nav={eabc:'Seasonal plans',branches:'Branch mapping',monitor:'12-week pilot',review:'Planner review',savings:'Cost scenarios'};
const s={region:'',zone:'',place:'',product:'',layer:'4',year:'2026',target:'0',cost:'0',branch:'',trial:'Amhara',control:'Oromia',period:'12',week:'20',allocation:'0',budget:'1',language:'0',edition:'20',stage:'0'};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=Number.isFinite,nf=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}),f=x=>num(x)?nf.format(x):'—';
const percent=x=>num(x)?f(x)+'%':'—';
const note=x=>`<p class="plan-note">${x}</p>`;
const card=(h,sub,body)=>`<section class="panel plan-panel"><div class="panel-heading"><div><h2>${h}</h2><p>${sub}</p></div></div><div class="panel-body">${body}</div></section>`;
const stats=items=>`<div class="plan-stats">${items.map(([l,v])=>`<div><span>${l}</span><strong>${v}</strong></div>`).join('')}</div>`;
const table=(labels,rows)=>`<div class="table-wrap" tabindex="0"><table><thead><tr>${labels.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${rows.map(c=>'<tr>'+c.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')||`<tr><td colspan="${labels.length}">No matches in the current selection.</td></tr>`}</tbody></table></div>`;
const link=(view,label)=>`<button class="text-button" data-view="${view}">${label}</button>`;
const field=(k,label,choices)=>`<label class="plan-field">${label}<select data-pick="${k}">${choices.map(c=>{const [v,l]=Array.isArray(c)?c:[c,c];return `<option value="${esc(v)}" ${String(v)===s[k]?'selected':''}>${esc(l)}</option>`}).join('')}</select></label>`;
const controls=(...x)=>'<div class="plan-controls">'+x.join('')+'</div>';
const sum=(a,k)=>{const vals=a.map(r=>r[k]).filter(num);return vals.length?vals.reduce((i,j)=>i+j,0):null};
const range=n=>Array.from({length:n},(_,i)=>i+1);
const target=()=>field('target','Forecast target',[[0,'Purchase demand'],[1,'Recorded sales only']]);
const years=(warm=true)=>field('year','Replay season',warm?[2022,2023,2024,2025,2026]:[2023,2024,2025,2026]);
let d,paths,view,page=0;
const u=r=>d.ref[r[0]],name=t=>esc([t[1],t[2]].filter(Boolean).join(' · '));
const place=r=>`<button class="text-button" data-district="${r[0]}">${name(u(r))}</button><small class="plan-sub">${esc(u(r)[4])} · ${r[1]}</small>`;
const local=r=> (!s.region||u(r)[3]===s.region)&&(!s.zone||u(r)[6]===s.zone)&&(!s.place||u(r)[0]===s.place)&&(!s.product||r[1]===s.product);
function paginate(rows,heads,cells){
  const max=Math.max(1,Math.ceil(rows.length/10));
  page=Math.max(0,Math.min(page,max-1));
  return table(heads,rows.slice(10*page,10*page+10).map(cells))+`<div class="plan-actions"><button class="button button-small button-secondary" data-step="-1" ${!page?'disabled':''}>Previous</button> ${page+1} / ${max} · ${f(rows.length)} results <button class="button button-small button-secondary" data-step="1" ${page+1===max?'disabled':''}>Next</button></div>`;
}
function options(set,col){
 return [...new Map(set.map(t=>[t[col],[t[col+1],t[col+2]].filter(Boolean).join(' · ')])).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
}
function geoPicker(){
 const regional=d.ref.filter(x=>!s.region||x[3]===s.region),zone=regional.filter(x=>!s.zone||x[6]===s.zone);
 return controls(field('region','Region',[['','All regions'],...options(d.ref,3)]),field('zone','Zone',[['','All zones'],...options(regional,6)]),field('place','Woreda / ወረዳ',[['','All districts'],...options(zone,0).map(([k,v])=>[k,v+' · '+k])]),field('product','Product',[['','All products'],'Urea','NPS']),'<button class="button button-secondary" data-reset>Reset</button>');
}
function overview(){
 const rows=d.rows.filter(local),col=+s.layer,level=s.zone?0:s.region?6:3;
 const groups=new Map();
 for(const r of rows){const t=u(r),k=t[level];if(!groups.has(k))groups.set(k,{list:[],label:[t[level+1],t[level+2]].filter(Boolean).join(' · '),k});groups.get(k).list.push(r)}
 const palette=col===4?['#eef3e9','#f8d6b6','#f2a763','#d26636','#923529']:['#eff4ec','#c0e5db','#75c5b7','#368e82','#13574e'];
 const points=[...groups.values()].map(x=>{
  const value=sum(x.list,col),base=sum(x.list.filter(r=>num(r[col])),col===4?2:3);
  const q=value===null?null:base?value/base:0;
  return {...x,value,color:q===null?'#c5d0d3':palette[q===0?0:q<=.05?1:q<=.1?2:q<=.2?3:4]};
 }).sort((a,b)=>b.value-a.value);
 const shapes=points.filter(x=>paths[x.k]).map(x=>`<path data-geo="${esc(x.k)}" d="${esc(paths[x.k])}" fill="${x.color}"><title>${esc(x.label)} · ${f(x.value)} qtl</title></path>`).join('');
 const list=points.map(x=>`<button class="map-row" data-geo="${esc(x.k)}"><i style="background:${x.color}"></i><span>${esc(x.label)}<small>${f(x.list.length)} product series</small></span><strong>${f(x.value)}</strong></button>`).join('');
 const head=stats([['Forecast · qtl',f(sum(rows,2))],['Planned stock · qtl',f(sum(rows,3))],['Shortage · qtl',f(sum(rows,4))],['Excess · qtl',f(sum(rows,5))]]);
 const key=['0%','≤5%','≤10%','≤20%','>20%'].map((l,i)=>`<span><i style="background:${palette[i]}"></i>${l}</span>`).join('');
 const map=`<div class="map-layout"><div class="map-surface"><div class="map-strip">${col===4?'Shortage as a share of forecast':'Excess as a share of stock'} · ${level===3?'Regions':level===6?'Zones':'Districts'}</div><div class="map-graphic">${shapes?'<svg aria-label="Geographic results">'+shapes+'</svg>':'No boundary available. See list.'}</div><div class="map-key">${key}</div></div><div class="map-right"><div class="map-col"><b>Area</b><span>${col===4?'Gap':'Excess'} · qtl</span></div><div class="map-list">${list}</div></div></div>`;
 const n=rows.filter(r=>num(r[3])).length;
 return card('Regional stock outlook','Select an area to zoom in. Reset returns to the national view.',geoPicker()+head+
 controls(field('layer','Map layer',[[4,'Projected shortage'],[5,'Excess stock']]),link('eabc','EABC planning →'),link('forecast','Run a live forecast →'),link('ask','Ask Fertilizer AI →'))+map+
 note(`${f(n)} of ${f(rows.length)} series have a stock plan. Local shortages and surpluses are shown separately. Grey indicates missing data. Areas without outlines remain in the list. ${link('method','Sources and attribution')}`))+
 card('District priorities','Week 20 review order · quantities in quintals. Higher priority indicates a stronger need for review.',
 paginate(rows.sort((a,b)=>(b[10]??-1)-(a[10]??-1)),['Woreda / product','Review score','Forecast','80% range','Stock','Shortage','Excess','Planting','First gap'],r=>[place(r),f(r[10]),f(r[2]),f(r[6])+' – '+f(r[7]),f(r[3]),f(r[4]),f(r[5]),f(r[8]),f(r[9])]));
}
function eabc(){
 const records=d.compare[s.target],a=records.find(r=>String(r.year)===s.year);
 return card('Seasonal plans · '+s.year,'National totals in quintals for a synthetic planning example.',controls(target(),years())+
 stats([['Recorded sales · qtl',f(a.recorded)],['Existing plan · qtl',f(a.planned)],['Forecast · qtl',f(a.forecast)],['Matched series',f(a.pairs)]])+
 note(a.pairs?'Planned and forecast quantities cover matched district and product pairs. Recorded sales include all reported purchases.':'This is the first season of observations. No earlier records are available for a forecast.'))+
 card('Five seasons of planning','Choose a year to review its totals.',table(['Year','Recorded sales · qtl','Existing plan · qtl','Forecast · qtl','Matched series'],records.map(t=>[
   `<button class="text-button" data-year="${t.year}" aria-pressed="${s.year===String(t.year)}">${t.year}</button>`,f(t.recorded),f(t.planned),f(t.forecast),f(t.pairs)])));
}
function branch(){
 const rows=d.rows.filter(r=>!s.branch||u(r)[9]===s.branch);
 return card('Branch-to-woreda mapping','Illustrative assignments only. These territories are fictional.',controls(field('branch','Branch',[['','All branches'],...range(19).map(n=>[String(n).padStart(2,'0'),'Demo branch '+n])]))+
 stats([['Districts',f(new Set(rows.map(x=>x[0])).size)],['Product series',f(rows.length)],['Forecast · qtl',f(sum(rows,2))],['Shortage · qtl',f(sum(rows,4))]])+
 paginate(rows,['Woreda / product','Branch','Zone','District code','Forecast · qtl','Stock · qtl'],r=>[place(r),u(r)[9],esc(u(r)[7]),esc(u(r)[0]),f(r[2]),f(r[3])]));
}
function monitor(){
 if(s.trial===s.control)s.control=d.regions.find(r=>r!==s.trial);
 const groups=[s.trial,s.control],line=r=>{const a=d.trial[r][s.period-1];return [esc(r),a[0]+' / '+a[1],f(a[2])+' / '+f(a[3]),f(a[4]),percent(a[5]),f(a[6]),f(a[7])]};
 return card('Field reports · 2027','Illustrative cumulative results through week '+s.period+'.',controls(field('trial','Pilot region',d.regions),field('control','Control region',d.regions.filter(r=>r!==s.trial)),field('period','Through week',range(12)))+
 table(['Region','Forecast coverage','Reports','Stockout days','Stockout rate','Closing reports','Mean carryover · qtl'],groups.map(line))+note('Rates use reported planting days. Blank closing inventory means no final report yet. A difference between regions does not establish impact.'))+
 card('12-week pilot','Cumulative observations for the selected pilot and control regions.',table(['Through week','Pilot reports','Pilot stockout rate','Control reports','Control stockout rate'],range(12).map(w=>[w,...groups.flatMap(r=>{const a=d.trial[r][w-1];return w<=s.period?[f(a[2]),percent(a[5])]:['—','—']})]))+note(link('pilot','View the historical scorecard →')));
}
function savings(){
 if(s.year==='2022')s.year='2026';
 const a=d.compare[s.target].find(x=>x.year===+s.year),c=a.costs[s.cost];
 return card('Seasonal cost assumptions','Choose a prepared scenario. All costs are illustrative Ethiopian birr amounts.',controls(target(),years(false),field('cost','Unit cost scenario',[[0,'Standard'],[1,'Lower costs'],[2,'Higher costs']]))+
 stats([['Net savings · ETB',f(c[5])],['Existing plan cost · ETB',f(c[3])],['Forecast plan cost · ETB',f(c[4])]])+
 note(`Holding cost ${f(c[0])} ETB per excess quintal · Shortage cost ${f(c[1])} ETB per missing quintal · Implementation ${f(c[2])} ETB. Negative savings indicate additional costs. These scenarios use simulated purchases and cannot establish financial impact.`));
}
function review(){
 const steps=[['Planner proposes an adjustment','Illustrative order reconciliation lowers the proposed quantity to 3,210 qtl.'],['Reviewer checks the proposal','The reviewer compares the supporting orders with the proposed adjustment.'],['Approved quantity recorded','The example plan records 3,210 qtl separately. The original forecast remains unchanged.']];
 const r=d.rows[0];
 return card('Illustrative decision history','Review a worked example. No live decision is submitted or saved.',controls(field('stage','Review stage',[[0,'1 · Proposed'],[1,'2 · Under review'],[2,'3 · Approved']]))+stats([['District',name(u(r))],['Product',r[1]],['Original · qtl',f(r[2])],['Approved · qtl',s.stage==='2'?'3,210':'—']])+
 `<h3>${steps[s.stage][0]}</h3>${note(steps[s.stage][1])}`+note('The signed-in workspace supports private CSVs and result exports. Approval steps here are illustrative.'));
}

function season(){
 const a=d.weeks[s.week-1],max=Math.max(...d.weeks.flatMap(x=>[x.demand,x.receipt]));
 const bars=d.weeks.map(x=>`<button data-week="${x.week}" title="Week ${x.week} · purchases ${f(x.demand)} · receipts ${f(x.receipt)}" aria-label="Week ${x.week}" aria-pressed="${x.week===+s.week}"><i style="height:${100*x.demand/max}%"></i><i style="height:${100*x.receipt/max}%"></i></button>`).join('');
 return card('Planting calendar · week '+s.week,'National planning scenario · green shows purchases and blue shows receipts. Select any week.',controls(field('week','Planning week',range(52)))+stats([['Purchases · qtl',f(a.demand)],['Receipts · qtl',f(a.receipt)],['Backlog · qtl',f(a.backlog)],['Planting shortages',f(a.plantingShort)]])+
 '<div class="plot">'+bars+'</div>'+note('Week 1 begins on 1 January. A projected backlog can clear after later receipts.')+
 table(['Week','Purchases · qtl','Receipts · qtl','Backlog · qtl','Planting series'],d.weeks.filter(r=>Math.abs(r.week-s.week)<4).map(r=>[r.week,f(r.demand),f(r.receipt),f(r.backlog),f(r.planting)])));
}
function allocation(){
 const a=d.scenario[s.allocation][s.budget];
 return card('Additional supply by product','National allocation example at week 20. Choose a prepared supply constraint.',controls(field('allocation','Product',[[0,'Urea'],[1,'NPS']]),field('budget','Share of gap funded',[[0,'25%'],[1,'50%'],[2,'75%'],[3,'100%']]))+
 stats([['Allocated · qtl',f(a.quantity)],['Unmet · qtl',f(a.residual)],['Fully covered · priority',f(a.covered)],['Fully covered · proportional',f(a.proportional)]])+
 note('The totals cover the full national scenario. The table shows the 60 highest-priority districts with a gap.')+paginate(a.rows,['District','Gap · qtl','Proportional','Priority allocation','Remaining gap'],r=>[name(u(r)),...r.slice(1).map(f)]));
}
function brief(){
 const a=d.bulletins.find(x=>String(x[0])===s.edition);
 return card('Management brief','Prepared synthetic national summary.',controls(field('edition','Week',d.bulletins.map(x=>x[0])),field('language','Language',[[0,'English'],[1,'አማርኛ']]))+`<div class="report" lang="${+s.language?'am':'en'}">${esc(a[+s.language+1])}</div>`);
}
function misc(){
 if(view==='quality')return card('Sample coverage','Simulated district and product observations.',stats(['Rows','Usable historical targets','Excluded targets','Censored rows','Late inputs','Quality flags'].map((k,i)=>[k,f(d.quality[i])]))+note('An unreported stockout can hide unmet demand. Missing observations are distinct from reported zeros. Data ingestion and diagnostics are part of the private workspace.'));
 if(view==='pilot')return card('Pilot and control comparison','Matched synthetic district–product observations. No field intervention occurred.',table(['Region','Season','Pairs','Stockout days','Carryover · qtl'],d.trend.map((x,i)=>[i<2?'Amhara':'Oromia',2025+i%2,f(x.n),f(x.days),f(x.carry)]))+note('Stockout days and remaining inventory are averages per matched series. '+link('monitor','See the 12-week pilot')));
 return card('About the public demo','Independent research prototype · no EABC affiliation.',
 `<div class="method-prose"><h3>Live analysis and prepared examples</h3><p>Live forecast and Ask Fertilizer AI send your selected settings and questions to a service that analyzes synthetic data. You can change the settings and ask follow-up questions. The maps, EABC views and other prepared examples use a fixed scenario and do not change when you run a forecast. Forecasting and question processing run on the server. Only the owner can import a CSV in the separate signed-in workspace.</p>
 <h3>Coverage</h3><p>1,150 administrative units include urban subcities. The map covers 1,119 district outlines. Amharic spellings are working labels. Quantities use quintals of 100 kg each. All stock, branch and pilot examples are simulated.</p>
 <h3>Interpretation</h3><p>Recorded sales can understate purchases during shortages. The demand scenarios allow for recorded unmet orders. Uncertainty ranges summarize past errors and cannot guarantee future coverage. No example constitutes a local estimate, financial result or agronomic recommendation.</p>
 <h3>Geographic sources</h3><p>Names and simplified boundaries adapted from CSA and regional BoFED data, distributed by <a href="https://data.humdata.org/dataset/cod-ab-eth">OCHA FISS on HDX</a> under <a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY 3.0 IGO</a>.</p><p>The designations and boundaries shown do not imply official endorsement by the United Nations. References to contested areas follow the context of the Pretoria Agreement, Article 10.</p></div>`);
}
function heading(){
 const [title,description]=pages[view];
 $('pageTitle').textContent=title;$('pageDescription').textContent=description;
 $('breadcrumbView').textContent=nav[view]||title;
 document.querySelectorAll('.nav-item').forEach(el=>{
   const active=el.dataset.view===(Object.hasOwn(nav,view)?'eabc':view);
   el.classList.toggle('is-active',active);
   if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
 });
}
function render(){
 heading();
 if(closeLive){closeLive();closeLive=null}
 if(view==='forecast'||view==='ask'){
   main.innerHTML='<div id="liveWorkspace"></div>';
   closeLive=mount($('liveWorkspace'),{
     endpoint:'https://fertilizer-lab-results.tsegaye.chatgpt.site/api/v1/demo',
     initial:view,reference:d.ref.map(t=>[t[0],t[1],t[4],t[7],t[6],t[2]]),
     onTab:k=>{view=k;history.replaceState(null,'','#'+k);heading();menu(false);window.scrollTo(0,0)}
   });
   return;
 }
 const tabs=Object.hasOwn(nav,view)?`<nav class="e-tabs" aria-label="EABC planning">${Object.entries(nav).map(([k,n])=>`<button data-view="${k}" ${view===k?'aria-current="page"':''}>${n}</button>`).join('')}</nav>`:'';
 main.innerHTML=tabs+({overview,risk:overview,eabc,branches:branch,monitor,review,savings,season,allocation,brief}[view]||misc)();
 const svg=main.querySelector('.map-graphic svg');
 if(svg){const b=svg.getBBox();svg.setAttribute('viewBox',[b.x-6,b.y-6,b.width+12,b.height+12].join(' '))}
}
function menu(open){$('sidebar').classList.toggle('is-open',open);$('navBackdrop').hidden=!open;$('menuButton').setAttribute('aria-expanded',String(open))}
function openView(k){
 view=Object.hasOwn(pages,k)?k:'overview';page=0;
 menu(false);render();window.scrollTo(0,0);
}
function select(k,v){
 s[k]=v;page=0;
 if(k==='region'){s.zone='';s.place=''}
 if(k==='zone'){s.place='';if(v)s.region=d.ref.find(t=>t[6]===v)[3]}
 if(k==='place'&&v){const t=d.ref.find(t=>t[0]===v);s.region=t[3];s.zone=t[6]}
 render();
}
function go(k){
 if(closeLive&&(k==='forecast'||k==='ask')){
   menu(false);$('liveWorkspace').querySelector('[data-op="'+k+'"]').click();return;
 }
 history.replaceState(null,'','#'+k);openView(k)}
$('skipToResults').addEventListener('click',event=>{
 event.preventDefault();
 main.focus({preventScroll:true});
 main.scrollIntoView({block:'start'});
});
async function start(){
 const get=async file=>{const res=await fetch('./'+file);if(!res.ok)throw Error('Missing asset');return res.json()};
 [d,paths]=await Promise.all([get('examples.json?v=20261228g'),get('boundaries.json')]);
 $('menuButton').onclick=()=>menu($('navBackdrop').hidden);
 $('navBackdrop').onclick=()=>menu(false);$('printButton').onclick=()=>window.print();
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-view],[data-week],[data-geo],[data-step],[data-year],[data-reset],[data-district]');
  if(!el)return;
  const a=el.dataset;
  if(a.view)return go(a.view);
  if(a.week)return select('week',a.week);
  if(a.year)return select('year',a.year);
  if(a.geo)return select(s.zone?'place':s.region?'zone':'region',a.geo);
  if(a.district){const t=d.ref[a.district];Object.assign(s,{region:t[3],zone:t[6],place:t[0],product:''});return go('risk')}
  if(a.step)page+=Number(a.step);
  if(a.reset!==undefined){Object.assign(s,{region:'',zone:'',place:'',product:''});page=0}
  render();
 });
 main.addEventListener('change',e=>{const k=e.target.dataset.pick;if(k)select(k,e.target.value)});
 window.addEventListener('hashchange',()=>openView(location.hash.slice(1)));
 openView(location.hash.slice(1));
}
start().catch(()=>{main.innerHTML='<p class="data-notice">The demo could not load. Please refresh the page.</p>'});
