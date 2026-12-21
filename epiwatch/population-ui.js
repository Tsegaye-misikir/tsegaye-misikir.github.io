// EpiWatch build: 2026-12-21-r2
// Denominators are local to this dataset/tab; they are never inferred from case counts.
let populationRecords = Object.freeze([]), populationRevision = 0, populationWindow = '12', populationEditor = null;
function clearPopulationRates() {
  populationRecords = Object.freeze([]); populationRevision = 0; populationWindow = '12'; populationEditor = null;
}
function populationScopes() {
  const paths = new Map([['[]',[]]]);
  for (const p of places) for (let i=1;i<=3;i++) { const path=fields.slice(0,i).map(k=>p[k]); paths.set(JSON.stringify(path),path); }
  return [...paths.values()];
}
function populationOptions() {
  return {conditions:available.filter(name=>byCondition.get(name)?.kind==='condition'),scopes:populationScopes()};
}
function populationScopeLabel(path) { return path.length ? path.join(' / ') : demo ? 'Ethiopia' : 'All areas in this extract'; }
function populationDenominator(name, path, start, end) {
  const same = populationRecords.filter(r=>r.condition===name&&JSON.stringify(EpiWatchPopulation.pathOf(r))===JSON.stringify(path));
  const entered = EpiWatchPopulation.find(same,name,path,start,end);
  if (entered || same.length || !demo) return entered;
  const units = places.filter(p=>path.every((v,i)=>p[fields[i]]===v)).length;
  if (!units) return null;
  return {condition:name,region:path[0]||'',zone:path[1]||'',woreda:path[2]||'',population:units*100000,
    valid_from:raw.weeks[0],valid_to:raw.weeks.at(-1),reference_year:+model.cutoff.slice(0,4),
    source:'Fictional demo denominator: 100,000 people at risk per listed local unit',fictional:true};
}
function populationAssessment(stats, name, path, span) {
  return EpiWatchPopulation.assess({condition:name,kind:byCondition.get(name)?.kind,aggregate:name===ALL,
    cases:stats.cases,expected:stats.expected,valid:stats.valid,start:span[0],end:span.at(-1),
    denominator:populationDenominator(name,path,span[0],span.at(-1))});
}
function rateForSummary(row) {
  return populationAssessment(row,row.name,area,[model.cutoff]);
}
function populationRateNumber(value) { return value > 0 && value < 0.05 ? '&lt;0.1' : decimal(value); }
function populationSummaryText(row) {
  if (row.meta.kind!=='condition') return 'Population rate not applicable';
  const r=rateForSummary(row);
  return r.value==null ? 'Population rate unavailable' : populationRateNumber(r.value)+' per 100,000'+(demo?' · fictional denominator':'')+(r.status==='partial'?' · partial reporting':'');
}
function populationPeriod() {
  const weeks=raw.weeks.filter(w=>w<=model.cutoff);
  return populationWindow==='year'?weeks.filter(w=>w.slice(0,4)===model.cutoff.slice(0,4)):weeks.slice(-Number(populationWindow));
}
function populationRateRows() {
  if(condition===ALL||byCondition.get(condition)?.kind!=='condition')return [];
  const span=populationPeriod(),field=fields[area.length];
  const latest=collect([model.cutoff],[condition],field),cumulative=collect(span,[condition],field);
  const periods=new Map(cumulative.groups.map(g=>[g.name,g]));
  const rows=[{name:populationScopeLabel(area),path:area.slice(),weekly:latest.now,cumulative:cumulative.now},
    ...latest.groups.map(g=>({name:g.name,path:[...area,g.name],weekly:g,cumulative:periods.get(g.name)}))];
  return rows.map(r=>({...r,span,weeklyRate:populationAssessment(r.weekly,condition,r.path,[model.cutoff]),
    cumulativeRate:populationAssessment(r.cumulative,condition,r.path,span)}));
}
function populationEvidence(rate) {
  const d=rate.denominator;
  return d ? `${n(d.population)} people at risk · reference year ${d.reference_year} · valid ${d.valid_from}–${d.valid_to}. ${esc(d.source)}` : esc(rate.reason);
}
function populationRateCell(rate) {
  return rate.value==null?`<span title="${esc(rate.reason)}">–</span>`:`${populationRateNumber(rate.value)}${rate.status==='partial'?'<small>Partial reporting</small>':''}`;
}
function populationRatePanel() {
  const rows=populationRateRows();
  if(!rows.length)return '';
  const r=rows[0],period=r.span[0]+'–'+r.span.at(-1);
  return `<section class="panel population-rates" id="population-rates" aria-labelledby="population-title">
    <div class="between viewhead"><h2 id="population-title" tabindex="-1">Reported cases per 100,000</h2><div class="row"><button class="link" id="population-manage">Manage populations</button><button class="link" id="population-export">${icon('Download')}Export rates</button></div></div>
    <p>${esc(model.meta.name)} · ${esc(populationScopeLabel(area))}. ${demo?'<strong>Fictional demo populations.</strong> The default is 100,000 people at risk per listed local unit; these are not Ethiopian population estimates.':'Use a population at risk covering the same indicator, geography and period as the reports.'}</p>
    <div class="population-cards"><article><h3>Weekly reported-case rate</h3><strong>${populationRateCell(r.weeklyRate)}</strong><span>per 100,000 · ${esc(model.cutoff)}</span><p>${n(r.weekly.cases)} reported cases · ${n(r.weekly.valid)} / ${n(r.weekly.expected)} counts usable</p><small>${populationEvidence(r.weeklyRate)}</small></article>
    <article><h3>Cumulative reported-case rate</h3><strong>${populationRateCell(r.cumulativeRate)}</strong><span>per 100,000 · ${esc(period)}</span><p>${n(r.cumulative.cases)} reported cases across ${r.span.length} available weeks · ${n(r.cumulative.valid)} / ${n(r.cumulative.expected)} counts usable</p><small>${populationEvidence(r.cumulativeRate)}</small></article></div>
    <div class="population-period"><label for="population-window">Cumulative period</label><select id="population-window">${[['4','Last 4 available weeks'],['12','Last 12 available weeks'],['year','Year to date (available weeks)']].map(([v,label])=>`<option value="${v}"${populationWindow===v?' selected':''}>${label}</option>`).join('')}</select></div>
    <p class="hint">Rate = usable reported cases ÷ population at risk × 100,000. Missing or excluded reports are not imputed or treated as zero. Rates use reported episodes, which may include repeat cases; they do not establish incidence, risk or an attack rate. Compare the reporting coverage and denominator sources alongside each rate.</p>
    ${rows.length>1?`<details open><summary>Compare ${['regions and cities','zones and groups','local units'][area.length]} · ${esc(model.cutoff)}</summary><div class="scroll" tabindex="0" role="region" aria-label="Population-based rate comparison"><table class="grid" id="population-comparison"><caption>${esc(model.meta.name)} · weekly and cumulative reported-case rates per 100,000</caption><thead><tr><th scope="col">Area</th><th scope="col">Weekly cases</th><th scope="col">Weekly rate</th><th scope="col">Weekly population</th><th scope="col">Cumulative cases</th><th scope="col">Cumulative rate</th><th scope="col">Cumulative population</th><th scope="col">Usable reports (weekly / cumulative)</th><th scope="col">Population source and validity</th></tr></thead><tbody>${rows.slice(1).map(x=>`<tr><th scope="row"><button class="link" data-rate-area="${esc(JSON.stringify(x.path))}">${esc(x.name)}</button></th><td>${n(x.weekly.cases)}</td><td>${populationRateCell(x.weeklyRate)}</td><td>${n(x.weeklyRate.population)}</td><td>${n(x.cumulative.cases)}</td><td>${populationRateCell(x.cumulativeRate)}</td><td>${n(x.cumulativeRate.population)}</td><td>${n(x.weekly.valid)}/${n(x.weekly.expected)} · ${n(x.cumulative.valid)}/${n(x.cumulative.expected)}</td><td><small>Weekly: ${populationEvidence(x.weeklyRate)}<br>Cumulative: ${populationEvidence(x.cumulativeRate)}</small></td></tr>`).join('')}</tbody></table></div></details>`:''}
    <p class="hint">Population entries stay in this tab and clear when the reporting dataset changes. They are not part of saved decision copies. Export populations before leaving.</p>
  </section>`;
}
function populationManage() {
  if(condition===ALL||byCondition.get(condition)?.kind!=='condition')return;
  const paths=[area.slice(),...populationRateRows().slice(1).map(r=>r.path)];
  populationEditor={dataset:raw,condition,paths};
  const existing=EpiWatchPopulation.find(populationRecords,condition,area,model.cutoff,model.cutoff);
  modal('Population denominators',`<p><strong>${esc(condition)}</strong> · ${esc(populationScopeLabel(area))}. Supply the population at risk for the complete reporting area, including units with missing reports. ${demo?'Use fictional values with the simulation.':''}</p>
    <form id="population-form"><div class="population-fields"><label>Area<select id="population-area">${paths.map((p,i)=>`<option value="${i}">${esc(populationScopeLabel(p))}</option>`).join('')}</select></label>
    <label>Population at risk<input type="number" id="population-value" min="1" max="9999999999" step="1" required value="${existing?.population||''}"></label>
    <label>Reference year<input type="number" id="population-year" min="1900" max="2199" step="1" required value="${existing?.reference_year||model.cutoff.slice(0,4)}"></label>
    <label>Valid from week<input id="population-from" required pattern="[0-9]{4}-W[0-9]{2}" value="${existing?.valid_from||raw.weeks[0]}" placeholder="2026-W01"></label>
    <label>Valid through week<input id="population-to" required pattern="[0-9]{4}-W[0-9]{2}" value="${existing?.valid_to||raw.weeks.at(-1)}" placeholder="2026-W52"></label>
    <label class="population-source">Source / population definition<input id="population-source" maxlength="500" required value="${esc(existing?.source||'')}" placeholder="Source, table and population at risk"></label></div>
    <p class="hint">This replaces entries for the chosen indicator and exact area. It does not allocate a region's population to districts or combine overlapping areas. Validity must cover the entire cumulative period to calculate that rate.</p><button class="btn primary" type="submit">Save population</button></form>
    <p id="population-error" role="alert"></p>
    <details><summary>Import or export population CSV</summary><p>Import replaces the entered denominator set only after every row passes validation. Use canonical condition and area names from this dataset. Leave all three geography fields blank for the whole extract. Sources, reference years and non-overlapping inclusive ISO-week validity are required.</p><code>${EpiWatchPopulation.columns.join(',')}</code>
    <div class="row population-import"><button class="link" id="population-template">Download template</button><button class="link" id="population-export-inputs">Export entered populations (${populationRecords.length})</button><label>Population CSV<input type="file" id="population-file" accept=".csv,text/csv"></label><button class="btn" id="population-import">Import populations</button></div></details>
    <p class="hint">Files are processed locally. No population entries are uploaded. A reporting-data replacement or reload clears these entries.</p>`);
}
function populationCSV(rows) {
  const safe=v=>typeof v==='string'&&/^[\s]*[=+@-]/.test(v)?"'"+v:v;
  return csvRows(rows.map(row=>row.map(safe)));
}
function exportPopulationRates() {
  const rows=populationRateRows();
  if(!rows.length)return;
  const headers=['Dataset','Source version','Population revision','Condition','Region','Zone','Local unit','Measure','First week','Last week','Cases','Expected reports','Usable reports','Population','Rate per 100000','Rate status','Population reference year','Population valid from','Population valid to','Population source','Limitations'];
  const output=rows.flatMap(r=>[['Weekly',r.weekly,r.weeklyRate,[model.cutoff]],['Cumulative',r.cumulative,r.cumulativeRate,r.span]].map(([measure,stats,rate,span])=>[demo?'Simulation':'Local CSV',getRevisionKey(),'P'+populationRevision,condition,r.path[0]||'',r.path[1]||'',r.path[2]||'',measure,span[0],span.at(-1),stats.cases,stats.expected,stats.valid,rate.population,rate.value,rate.status,rate.denominator?.reference_year??'',rate.denominator?.valid_from??'',rate.denominator?.valid_to??'',rate.denominator?.source??'',rate.reason]));
  save('population-rates-'+getRevisionKey()+'.csv',populationCSV([headers,...output]));
}
function exportPopulationInputs(template=false) {
  const records=template?populationRateRows().map(r=>({...Object.fromEntries(fields.map((k,i)=>[k,r.path[i]||''])),condition,population:'',valid_from:raw.weeks[0],valid_to:raw.weeks.at(-1),reference_year:model.cutoff.slice(0,4),source:'Replace with population source and definition'})):populationRecords;
  save(template?'population-template.csv':'population-denominators.csv',populationCSV([EpiWatchPopulation.columns,...records.map(r=>EpiWatchPopulation.columns.map(k=>r[k]))]));
}
function populationCommit(records) {
  populationRecords=EpiWatchPopulation.validateRecords(records,populationOptions()); populationRevision++;
  dialog.close(); populationEditor=null; draw(); $('#population-title')?.focus({preventScroll:true}); toast('Population denominators updated in this tab.');
}
document.addEventListener('submit',event=>{
  if(event.target.id!=='population-form')return;
  event.preventDefault();
  try {
    if(!populationEditor||populationEditor.dataset!==raw||populationEditor.condition!==condition)throw Error('The reporting selection changed. Reopen population management.');
    const path=populationEditor.paths[Number($('#population-area').value)];
    if(!path)throw Error('Choose an area.');
    const record={...Object.fromEntries(fields.map((k,i)=>[k,path[i]||''])),condition,population:$('#population-value').value,reference_year:$('#population-year').value,valid_from:$('#population-from').value,valid_to:$('#population-to').value,source:$('#population-source').value};
    const kept=populationRecords.filter(r=>r.condition!==condition||JSON.stringify(EpiWatchPopulation.pathOf(r))!==JSON.stringify(path));
    populationCommit([...kept,record]);
  } catch(error) { $('#population-error').textContent=error.message; }
});
document.addEventListener('change',event=>{
  if(event.target.id==='population-window'){
    if(!['4','12','year'].includes(event.target.value))return;
    populationWindow=event.target.value; draw(); $('#population-window')?.focus({preventScroll:true});
  }
  if(event.target.id==='population-area'&&populationEditor){
    const path=populationEditor.paths[Number(event.target.value)];
    const record=EpiWatchPopulation.find(populationRecords,condition,path,model.cutoff,model.cutoff);
    $('#population-value').value=record?.population||''; $('#population-source').value=record?.source||'';
    $('#population-year').value=record?.reference_year||model.cutoff.slice(0,4);
    $('#population-from').value=record?.valid_from||raw.weeks[0]; $('#population-to').value=record?.valid_to||raw.weeks.at(-1);
  }
});
document.addEventListener('click',async event=>{
  const el=event.target.closest('#population-manage,#population-export,#population-template,#population-export-inputs,#population-import,[data-rate-area]');
  if(!el)return;
  if(el.id==='population-manage')return populationManage();
  if(el.id==='population-export')return exportPopulationRates();
  if(el.id==='population-template')return exportPopulationInputs(true);
  if(el.id==='population-export-inputs')return exportPopulationInputs();
  if(el.dataset.rateArea){area=JSON.parse(el.dataset.rateArea);draw();$('#population-title')?.focus({preventScroll:true});return;}
  const editor=populationEditor;
  const input=$('#population-file');
  el.disabled=true;
  try {
    const file=input?.files[0];
    if(!file)throw Error('Choose a population CSV.');
    if(file.size>1000000)throw Error('Use a population CSV smaller than 1 MB.');
    const records=EpiWatchPopulation.parseCSV(await file.text());
    if(editor!==populationEditor||editor?.dataset!==raw||!dialog.open||$('#population-file')!==input)return;
    populationCommit(records);
  } catch(error) { if(editor===populationEditor&&$('#population-error'))$('#population-error').textContent=error.message; }
  finally {el.disabled=false;}
});
