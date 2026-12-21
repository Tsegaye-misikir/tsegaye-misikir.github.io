// EpiWatch build: 2026-12-21-r2
// Browse reporting units independently of map coverage; preserve disease/week scope.
let districtQuery='',districtPage=0,districtPageSize=25,districtSort='name',districtWindow=26,districtCache=null;
function resetDistrictExplorer(){districtQuery='';districtPage=0;districtPageSize=25;districtSort='name';districtWindow=26;districtCache=null;}
function districtBreadcrumbs(){
  if(view!=='overview'||!area.length)return '';
  const names=[demo?'Ethiopia':'All reporting areas',...area];
  return `<div class="district-breadcrumbs" role="group" aria-label="Geographic scope">${names.map((name,i)=>`${i?'<span aria-hidden="true">/</span>':''}${i===area.length?`<span aria-current="location">${esc(name)}</span>`:`<button class="link" data-district-depth="${i}">${esc(name)}</button>`}`).join('')}</div>`;
}
function districtRows(){
  const key=JSON.stringify([getRevisionKey(),model.cutoff,condition,area]);
  if(districtCache?.dataset===raw&&districtCache.key===key)return districtCache.rows;
  const groups=new Map();
  for(const row of rowsOf(model.cutoff,openNames(),current)){
    const key=unitKey(row);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);
  }
  const rows=places.filter(current).map(p=>{
    const path=fields.map(k=>p[k]),stats=Engine.stats(groups.get(unitKey(p))||[]);
    return {...p,path,...stats,coverage:stats.expected?100*stats.valid/stats.expected:null,
      search:normalized([...path,ref(path)?.am||''].join(' '))};
  });
  districtCache={dataset:raw,key,rows};return rows;
}
function districtResults(){
  if(condition===ALL&&districtSort==='cases')districtSort='name';
  const query=normalized(districtQuery);
  const rows=districtRows().filter(r=>!query||r.search.includes(query)).slice().sort((a,b)=>{
    if(districtSort==='cases'||districtSort==='coverage'){
      const key=districtSort==='cases'?'cases':'coverage',x=a[key],y=b[key];
      if(x==null||y==null){if(x!==y)return Number(x==null)-Number(y==null);}
      else if(x!==y)return (districtSort==='cases'?-1:1)*(x-y);
    }
    return a.woreda.localeCompare(b.woreda)||a.path.join('/').localeCompare(b.path.join('/'));
  });
  const pages=Math.max(1,Math.ceil(rows.length/districtPageSize));districtPage=Math.min(districtPage,pages-1);
  const from=districtPage*districtPageSize,shown=rows.slice(from,from+districtPageSize);
  const countLabel=condition===ALL?'Choose an indicator':metrics.cases;
  return `<p id="district-count" role="status">${rows.length?`${from+1}–${from+shown.length} of ${rows.length}`:'No matching'} districts and local units · ${esc(model.cutoff)}</p>
    ${shown.length?`<div class="scroll" tabindex="0" role="region" aria-label="District reporting comparison"><table class="grid" id="district-table"><thead><tr><th scope="col">District / local unit</th><th scope="col">Region / zone</th><th scope="col">${esc(countLabel)}</th><th scope="col">Received / expected</th><th scope="col">Usable counts</th></tr></thead><tbody>${shown.map(r=>`<tr><th scope="row"><button class="link" data-district-path="${esc(JSON.stringify(r.path))}" aria-label="Open ${esc(r.woreda)} district profile in ${esc(r.zone)}, ${esc(r.region)}">${esc(r.woreda)}</button></th><td>${esc(r.region)}<small>${esc(r.zone)}</small></td><td>${condition===ALL?'Not combined':n(r.cases)}</td><td>${n(r.received)} / ${n(r.expected)}</td><td>${n(r.valid)} / ${n(r.expected)} (${pct(r.coverage)})</td></tr>`).join('')}</tbody></table></div>`:'<p>Search by district, zone or region name. Units without map boundaries remain searchable.</p>'}
    <div class="district-pages"><button class="btn" id="district-prev"${districtPage===0?' disabled':''}>Previous districts</button><span>Page ${districtPage+1} of ${pages}</span><button class="btn" id="district-next"${districtPage===pages-1?' disabled':''}>Next districts</button></div>`;
}
function districtExplorer(){
  return `<section class="panel district-explorer" id="district-explorer" aria-labelledby="district-title"><div class="between viewhead"><h2 id="district-title" tabindex="-1">District explorer</h2><span>${esc(locationName())}</span></div>
    <p>Open a district or local reporting unit to view a disease-specific weekly curve, seasonal comparison and exports. This list includes units without mapped boundaries. Reporting units can also be towns or sub-cities.</p>
    <div class="district-controls"><label>Find a district<input type="search" id="district-search" maxlength="150" value="${esc(districtQuery)}" placeholder="District, zone or region"></label>
    <label>Sort districts<select id="district-sort"><option value="name"${districtSort==='name'?' selected':''}>District name</option>${condition!==ALL?`<option value="cases"${districtSort==='cases'?' selected':''}>Highest ${esc(metrics.cases.toLowerCase())}</option>`:''}<option value="coverage"${districtSort==='coverage'?' selected':''}>Lowest usable coverage</option></select></label>
    <label>Districts per page<select id="district-page-size">${[25,50,100].map(size=>`<option${districtPageSize===size?' selected':''}>${size}</option>`).join('')}</select></label></div>
    <div id="district-results">${districtResults()}</div></section>`;
}
function districtSeries(){
  if(area.length!==3||byCondition.get(condition)?.kind!=='condition')return [];
  return model.history.filter(r=>r.week<=model.cutoff).slice(-districtWindow);
}
function districtCurve(series){
  const usable=series.filter(r=>r.cases!=null);
  if(!usable.length)return '<p class="notice">No usable case counts in this period. Missing reports are not zero.</p>';
  const high=Math.max(1,...usable.map(r=>r.cases)),width=760/series.length,top=190;
  const x=i=>55+i*width,y=v=>220-v/high*top;
  const step=Math.max(1,Math.ceil(series.length/5)),ticks=new Set();
  for(let i=0;i<series.length;i+=step)ticks.add(i);
  const last=series.length-1,previous=[...ticks].at(-1);if(previous!==last&&last-previous<step/2)ticks.delete(previous);ticks.add(last);
  return `<svg id="district-curve" viewBox="0 0 840 280" role="img" aria-labelledby="district-curve-title district-curve-desc"><title id="district-curve-title">${esc(condition)} weekly epi curve for ${esc(area[2])}</title><desc id="district-curve-desc">Reported cases by reporting week. Use the table below for exact values and missing reports.</desc>
    <line x1="55" y1="220" x2="815" y2="220" stroke="#627987"/>
    ${[0,.5,1].map(r=>`<line x1="55" y1="${y(high*r)}" x2="815" y2="${y(high*r)}" stroke="#d9e2e9" stroke-dasharray="4 4"/><text x="46" y="${y(high*r)+4}" text-anchor="end">${n(high*r)}</text>`).join('')}
    ${series.map((r,i)=>`${r.cases==null?`<line class="district-missing" x1="${x(i)+width/2}" x2="${x(i)+width/2}" y1="210" y2="220" stroke="#963c29" stroke-width="3"/>`:r.cases===0?`<line x1="${x(i)+width*.15}" x2="${x(i)+width*.85}" y1="219" y2="219" stroke="#146bb3" stroke-width="2"/>`:`<rect x="${x(i)+width*.15}" y="${y(r.cases)}" width="${width*.7}" height="${220-y(r.cases)}" fill="#146bb3" rx="1"/>`}${ticks.has(i)?`<text x="${x(i)+width/2}" y="242" text-anchor="middle" transform="rotate(20 ${x(i)+width/2} 242)"><title>${esc(r.week)}</title><tspan class="district-week-wide">${esc(r.week)}</tspan><tspan class="district-week-compact">${esc(r.week.slice(2))}</tspan></text>`:''}`).join('')}</svg>`;
}
function districtProfile(){
  const options=available.filter(name=>byCondition.get(name)?.kind==='condition');
  const isCase=options.includes(condition),series=districtSeries();
  const share=demo?location.href:'';
  return `<section class="panel district-profile" id="district-profile" aria-labelledby="district-profile-title"><div class="between viewhead"><h2 id="district-profile-title" tabindex="-1">District profile · ${esc(area[2])}</h2><button class="link" data-district-depth="2">Browse nearby districts</button></div>
    <p>${esc(area.join(' / '))} · ${esc(model.cutoff)} · ${esc(getRevisionKey())}${demo?' · Simulated data':''}</p>
    <div class="district-controls"><label>Disease for this district<select id="district-condition">${isCase?'':'<option value="" selected>Choose one case indicator</option>'}${options.map(name=>`<option value="${esc(name)}"${name===condition?' selected':''}>${esc(name)}</option>`).join('')}</select></label>
    ${isCase?`<label>Curve window<select id="district-window">${[12,26,52].map(size=>`<option value="${size}"${districtWindow===size?' selected':''}>Last ${size} available weeks</option>`).join('')}</select></label>`:''}</div>
    ${isCase?`<h3>Weekly epi curve · ${esc(condition)}</h3><p class="hint">${series.length} available reporting weeks through ${esc(model.cutoff)}. These are reporting weeks, not dates of illness onset. A red tick marks an unavailable count; a blue baseline marks a reported zero.</p>${districtCurve(series)}
    <details><summary>View district epi curve as table</summary><div class="scroll" tabindex="0" role="region" aria-label="District epi curve data"><table class="grid" id="district-curve-table"><caption>${esc(condition)} · ${esc(area.join(' / '))}</caption><thead><tr><th scope="col">Reporting week</th><th scope="col">Reported cases</th><th scope="col">Reported deaths</th><th scope="col">Received / expected</th><th scope="col">Usable counts</th></tr></thead><tbody>${series.map(r=>`<tr><th scope="row"><button class="link" data-district-week="${r.week}">${r.week}</button></th><td>${r.cases==null?'Unavailable':n(r.cases)}</td><td>${r.deaths==null?'Unavailable':n(r.deaths)}</td><td>${n(r.received)} / ${n(r.expected)}</td><td>${n(r.valid)} / ${n(r.expected)}</td></tr>`).join('')}</tbody></table></div></details>`:'<p class="notice">Choose one case indicator to see its weekly epi curve and seasonal comparison. Counts from different diseases are not combined.</p>'}
    <div class="row district-actions">${isCase?'<button class="btn" id="district-export">Export curve CSV</button>':''}<button class="btn" data-act="interop">DHIS2 / IDSR exports</button></div>
    ${demo?`<details><summary>Share this demo view</summary><label class="district-share">Link to this demo view<input readonly id="district-share-link" value="${esc(share)}"></label><button class="link" id="district-copy-link">Copy view link</button><p class="hint">The link preserves the district, disease and reference week. It opens the original simulation, without local corrections, populations or review notes.</p></details>`:'<p class="hint">Local CSV data stays in this tab. A link cannot recreate this dataset; export the curve or exchange files to share reviewed aggregate results.</p>'}
  </section>`;
}
function districtPanel(){return area.length===3?districtProfile():districtExplorer();}
function openDistrict(path){
  if(!Array.isArray(path)||path.length>3||!places.some(p=>path.every((value,i)=>p[fields[i]]===value)))return;
  area=path.slice();week=model.cutoff;monthly=false;windowSize=1;districtQuery='';districtPage=0;resetQueue();
  view='overview';draw();
  const heading=$(area.length===3?'#district-profile-title':'#district-title');heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start'});
}
function refreshDistrictResults(){
  const output=$('#district-results');if(!output)return;
  output.innerHTML=districtResults();EpiWatchAccessibility.refresh(output);
}
function exportDistrictCurve(){
  const series=districtSeries();if(!series.length)return;
  const safe=v=>typeof v==='string'&&/^\s*[=+@-]/.test(v)?"'"+v:v;
  save('district-curve-'+getRevisionKey()+'.csv',csvRows([['Dataset','Source version','Region','Zone','Local unit','Indicator','Reporting week','Cases','Deaths','Expected reports','Received reports','Usable counts'],...series.map(r=>[demo?'Simulation':'Local CSV',getRevisionKey(),...area,condition,r.week,r.cases,r.deaths,r.expected,r.received,r.valid].map(safe))]));
}
document.addEventListener('input',event=>{if(event.target.id==='district-search'){districtQuery=event.target.value;districtPage=0;refreshDistrictResults();}});
document.addEventListener('change',event=>{
  if(event.target.id==='district-page-size'){if(![25,50,100].includes(+event.target.value))return;districtPageSize=+event.target.value;districtPage=0;refreshDistrictResults();}
  if(event.target.id==='district-sort'){if(!['name','cases','coverage'].includes(event.target.value))return;districtSort=event.target.value;districtPage=0;refreshDistrictResults();}
  if(event.target.id==='district-condition'){
    if(!available.includes(event.target.value)||byCondition.get(event.target.value)?.kind!=='condition')return;
    condition=event.target.value;draw();$('#district-condition')?.focus({preventScroll:true});
  }
  if(event.target.id==='district-window'){if(![12,26,52].includes(+event.target.value))return;districtWindow=+event.target.value;draw();$('#district-window')?.focus({preventScroll:true});}
});
document.addEventListener('click',async event=>{
  const el=event.target.closest('[data-district-path],[data-district-depth],[data-district-week],#district-prev,#district-next,#district-export,#district-copy-link');
  if(!el)return;
  if(el.dataset.districtPath){try{openDistrict(JSON.parse(el.dataset.districtPath));}catch{}return;}
  if(el.dataset.districtDepth!=null){const depth=+el.dataset.districtDepth;if(Number.isInteger(depth)&&depth>=0&&depth<area.length)openDistrict(area.slice(0,depth));return;}
  if(el.dataset.districtWeek){if(!raw.weeks.includes(el.dataset.districtWeek))return;week=el.dataset.districtWeek;draw();$('#district-profile-title')?.focus({preventScroll:true});return;}
  if(el.id==='district-export')return exportDistrictCurve();
  if(el.id==='district-copy-link'){
    const input=$('#district-share-link');if(!input||!demo)return;
    try{await navigator.clipboard.writeText(input.value);toast('Demo view link copied.');}catch{input.focus();input.select();toast('Copy the selected view link.');}return;
  }
  if(el.id==='district-prev')districtPage=Math.max(0,districtPage-1);else districtPage++;
  refreshDistrictResults();$('#district-count')?.scrollIntoView({block:'nearest'});$(el.id==='district-prev'?'#district-prev':'#district-next')?.focus({preventScroll:true});
});
