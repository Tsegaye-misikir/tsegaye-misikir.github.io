// EpiWatch build: 2026-12-21-r4
// Disease-specific presentation over EpiWatch's existing, revision-aware summaries.
// Weekly inputs do not contain suspected/confirmed classifications or onset dates.
function diseaseSummaryRows() {
  const names = condition === ALL ? core : [condition];
  const cutoff = model.cutoff;
  const previousWeek = raw.weeks[raw.weeks.indexOf(cutoff) - 1];
  const previous = new Map(previousWeek ? collect([previousWeek], names, 'condition').groups.map(r => [r.name, r]) : []);
  return collect([cutoff], names, 'condition').groups.map(r => {
    const meta = byCondition.get(r.name), before = previous.get(r.name);
    const change = r.cases != null && before?.cases != null ? r.cases - before.cases : null;
    return {...r, condition:r.name, meta, previous:before?.cases ?? null, previousWeek,
      change, percentChange:change != null && before.cases > 0 ? 100 * change / before.cases : null,
      coverage:r.completeness};
  }).sort((a,b) => a.name.localeCompare(b.name));
}

function diseaseChange(r) {
  if (r.change == null) return 'No comparable count';
  if (r.change === 0) return 'Unchanged';
  const delta = (r.change > 0 ? '+' : '−') + n(Math.abs(r.change));
  return delta + (r.percentChange == null ? ' · prior count zero' : ' (' + (r.percentChange > 0 ? '+' : '−') + Math.abs(r.percentChange).toFixed(1) + '%)');
}

function diseaseButton(r, target = 'overview', label) {
  return `<button class="link" data-disease="${esc(r.name)}" data-disease-view="${target}">${esc(label || r.name)} ${icon('ArrowRight')}</button>`;
}

function diseaseSummaryPanel(target = 'overview') {
  const rows = diseaseSummaryRows();
  const preferred = ['Cholera','Measles','Mpox','Anthrax','Neonatal and non-neonatal tetanus','Malaria'];
  const highlights = preferred.map(name => rows.find(r => r.name === name)).filter(Boolean);
  const shown = highlights.length ? highlights : rows.slice(0,6);
  return `<section class="panel disease-summary" id="disease-summary" aria-labelledby="disease-summary-title">
    <div class="between viewhead"><h2 id="disease-summary-title">${condition === ALL ? 'Priority indicators, shown separately' : esc(model.meta.name) + ' summary'}</h2>
    <button class="link" id="disease-summary-export">${icon('Download')}Export disease summaries</button></div>
    <p class="hint">${esc(model.cutoff)} · ${esc(locationName())}. Each indicator keeps its own count and reporting coverage. ${demo?'Rates use fictional populations of 100,000 per listed local unit. ':'Rates require a population with a matching indicator, area and validity period. '}These categories can overlap; do not add them to estimate people affected.</p>
    <div class="disease-cards">${shown.map(r => `<article class="disease-card"><h3>${diseaseButton(r,target)}</h3><strong>${n(r.cases)}</strong><span>${r.meta.kind === 'death' ? 'reported deaths' : r.meta.kind === 'event' ? 'reported events' : 'reported cases'}</span><small class="population-summary">${populationSummaryText(r)}</small><p>${diseaseChange(r)}</p><small>${pct(r.completeness)} reports received · ${n(r.valid)} / ${n(r.expected)} counts usable</small></article>`).join('')}</div>
    <details${rows.length <= 6 ? ' open' : ''}><summary>All ${rows.length} selected indicators · counts and coverage</summary>
    <div class="scroll" tabindex="0" aria-label="Disease-specific counts"><table class="grid"><thead><tr><th scope="col">Indicator</th><th scope="col">Measure</th><th scope="col">Current week</th><th scope="col">Reported cases per 100,000</th><th scope="col">Previous week</th><th scope="col">Change</th><th scope="col">Received / expected</th><th scope="col">Usable counts</th></tr></thead><tbody>${rows.map(r => `<tr><td>${diseaseButton(r,target)}</td><td>${r.meta.kind === 'death' ? 'Deaths' : r.meta.kind === 'event' ? 'Events' : 'Cases'}</td><td>${n(r.cases)}</td><td>${r.meta.kind==='condition'?populationRateCell(rateForSummary(r)):'Not applicable'}</td><td>${n(r.previous)}</td><td>${diseaseChange(r)}</td><td>${n(r.received)} / ${n(r.expected)} (${pct(r.completeness)})</td><td>${n(r.valid)} / ${n(r.expected)}</td></tr>`).join('')}</tbody></table></div></details>
    <p class="hint">Changes compare available reports and can reflect reporting gaps. Open an indicator to compare the same reporters. A dash means no usable count; zero means a reported zero.</p>
  </section>`;
}

function surveillanceSignals() {
  const names = condition === ALL ? core : [condition];
  const candidates = names.filter(name => EpiWatchSurveillance.rules.some(rule => rule.condition === name));
  const summaries = new Map(collect([model.cutoff], candidates, 'condition').groups.map(r => [r.name,r]));
  const records = rowsOf(model.cutoff, candidates, current);
  const locations = new Map(candidates.map(name => [name,[]]));
  for (const r of records) {
    if (!(r.cases > 0)) continue;
    const rule = EpiWatchSurveillance.evaluate({condition:r.condition,cases:r.cases,expected:1,valid:1,classification:'unspecified'});
    if (rule.needsReview) locations.get(r.condition).push({condition:r.condition,cases:r.cases,region:r.region,zone:r.zone,woreda:r.woreda,location:[r.region,r.zone,r.woreda],rule});
  }
  return candidates.map(name => {
    const s = summaries.get(name) || {cases:null,expected:0,valid:0,received:0};
    const rule = EpiWatchSurveillance.evaluate({condition:name,cases:s.cases,expected:s.expected,valid:s.valid,classification:'unspecified'});
    return {...s,name,condition:name,rule,locations:locations.get(name).sort((a,b) => a.location.join(' / ').localeCompare(b.location.join(' / ')))};
  }).sort((a,b) => Number(b.rule.needsReview)-Number(a.rule.needsReview) || a.name.localeCompare(b.name));
}

function surveillancePanel() {
  const signals = surveillanceSignals();
  if (!signals.length) return '';
  const positive = signals.filter(s => s.rule.needsReview);
  return `<section class="panel surveillance-signals" id="surveillance-signals" aria-labelledby="signal-title">
    <div class="between viewhead"><h2 id="signal-title">Disease signals for review</h2><button class="link" id="signal-export">${icon('Download')}Export signal evidence</button></div>
    <p><strong>${positive.length} ${positive.length === 1 ? 'indicator needs' : 'indicators need'} case-definition review.</strong> ${demo ? 'Simulated signals only. ' : ''}Weekly counts have no suspected/confirmed classification or event dates. These are review candidates, not confirmed outbreaks. Immediate notifications must follow the official reporting route.</p>
    <div class="signal-list">${signals.map(s => `<article class="signal-item"><div class="between ew-flex"><h3>${diseaseButton(s)}</h3><span class="badge">${esc(s.rule.label)}</span></div>
      <p>${s.cases == null ? 'No usable count' : n(s.cases)+' reported cases'} · ${n(s.valid)} / ${n(s.expected)} counts usable${s.locations.length ? ' · '+n(s.locations.length)+' local units with positive reports' : ''}</p>
      <p class="hint">${esc(s.rule.detail)}</p>
      ${s.locations.length ? `<button class="link" data-signal-locations="${esc(s.name)}">View affected local units</button>` : ''}
      <details><summary>Rule and evidence limits</summary><p>Alert threshold: ${esc(s.rule.threshold)}</p>${s.rule.actionThreshold?'<p>Action threshold: '+esc(s.rule.actionThreshold)+'</p>':''}<p>${esc(s.rule.actionDetail)}</p><p>Rule ${esc(s.rule.ruleId)} · ${esc(s.rule.version)} · source data ${esc(getRevisionKey())} · ${esc(model.cutoff)}</p><a href="${esc(s.rule.source)}" target="_blank" rel="noopener">Source guideline</a></details>
    </article>`).join('')}</div>
    <p class="hint">Zero reported cases does not establish absence of disease. Monthly measles action thresholds need dated, classified cases; seasonal malaria rules need suitable historical baselines. Neither is inferred from a short weekly series.</p>
  </section>`;
}

function singleConditionGate() {
  return `<section class="panel" id="single-condition-gate"><h2>Choose one indicator</h2><p>${view === 'forecast' ? 'Forecasts' : view === 'bulletins' ? 'Bulletins' : 'Count-based analyses'} use one indicator at a time so changes in one disease cannot be hidden by another. All priorities remains available for reporting quality.</p><p>Select an indicator below or use the Condition filter above. Your area and week will stay selected.</p></section>${diseaseSummaryPanel(view)}`;
}

function qualityOnlyOverview() {
  if (!['completeness','timeliness','flagged'].includes(trendMetric)) trendMetric='completeness';
  const m=model.now;
  const cards=[['Expected reports',n(m.expected),'One local unit, indicator and week'],['Completeness',pct(m.completeness),n(m.received)+' / '+n(m.expected)+' received'],['Timeliness',pct(m.timeliness),n(m.ontime)+' / '+n(m.expected)+' on time'],['Reports with standard flags',n(m.flagged),'Including '+n(m.expected-m.received)+' missing and '+n(m.received-m.valid)+' inconsistent; flags can overlap']];
  return `${area.length===3?districtPanel():''}<div class="metrics">${cards.map(([label,value,note])=>`<div class="metric"><div>${label}</div><span class="big">${value}</span><small>${note}</small></div>`).join('')}</div>
    ${diseaseSummaryPanel()}${surveillancePanel()}<div class="panels"><section class="panel" id="mapPanel">${mapPanel()}</section><section class="panel" id="trendPanel">${trendPanel()}</section></div>
    ${area.length<3?districtPanel():''}${analysisShortcuts()}${reportingLens(model)}<section class="panel" id="breakdown">${breakdown()}</section>`;
}

function qualityBreakdown() {
  const local=area.length===3;
  const headers=[['name',local?'Week':['Region or city','Zone or group','Local unit'][area.length]],['received','Received'],['completeness','Completeness'],['timeliness','Timeliness'],['flagged','Reports with standard flags']];
  if(!headers.some(([k])=>k===sortKey))sortKey='completeness';
  const rows=(local?model.series:model.groups).map((r,i)=>({...r,i})).sort((a,b)=>{
    if(local)return b.week.localeCompare(a.week);
    const x=a[sortKey],y=b[sortKey];
    return x==null||y==null?Number(x==null)-Number(y==null):(reverse?-1:1)*(sortKey==='name'?x.localeCompare(y):x-y)||a.name.localeCompare(b.name);
  });
  return `<div class="between viewhead"><h2>${local?'Reporting quality by week':'Reporting quality by area'}</h2>${btn('summary','Export CSV','Download','link')}</div>
    <div class="scroll" tabindex="0" aria-label="Reporting-quality comparison"><table class="grid"><thead><tr>${headers.map(([k,label])=>`<th scope="col"${!local&&sortKey===k?' aria-sort="'+(reverse?'descending':'ascending')+'"':''}>${local?label:btn('sort-'+k,label+(sortKey===k?(reverse?' ↓':' ↑'):''),'','')}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td><button class="link" ${local?'data-week="'+r.week+'"':'data-group="'+r.i+'"'}>${esc(local?r.week:r.name)}</button></td><td>${n(r.received)} / ${n(r.expected)}</td><td>${pct(r.completeness)}</td><td>${pct(r.timeliness)}</td><td>${n(r.flagged)}</td></tr>`).join('')}</tbody></table></div><p class="hint">One expected report covers one local unit, indicator and week. Counts for different indicators are not combined here. Standard flags can overlap.</p>`;
}

function exportQualitySummary() {
  const rows=area.length===3?model.series:model.groups;
  const safe=v=>typeof v==='string'&&/^[=+@-]/.test(v)?"'"+v:v;
  const exported=new Date().toISOString(),version=getRevisionKey();
  save('summary-'+version+'.csv',csvRows([['Source','Source version','Exported UTC','Corrections','Scope','Week','Area','Expected','Received','On time','Usable','Completeness %','Timeliness %','Reports with standard flags'],...rows.map(r=>[demo?'Simulation':'Local CSV',version,exported,revisionLog.length,locationName(),r.week||week,r.name||locationName(),r.expected,r.received,r.ontime,r.valid,r.completeness,r.timeliness,r.flagged].map(safe))]));
}

function exportDiseaseSummaries() {
  const safe=v=>typeof v==='string'&&/^[=+@-]/.test(v)?"'"+v:v;
  const rows=diseaseSummaryRows();
  save('disease-summaries-'+getRevisionKey()+'.csv',csvRows([['Dataset','Source version','Area','Week','Indicator','Measure','Count','Previous count','Change','Expected','Received','Usable','Population','Rate per 100000','Population source','Population reference year','Population valid from','Population valid to','Rate status'],...rows.map(r=>{const rate=rateForSummary(r),d=rate.denominator;return [demo?'Simulation':'Local CSV',getRevisionKey(),locationName(),model.cutoff,r.name,r.meta.kind,r.cases,r.previous,r.change,r.expected,r.received,r.valid,rate.population,rate.value,d?.source||'',d?.reference_year||'',d?.valid_from||'',d?.valid_to||'',rate.status].map(safe)})]));
}

function exportSignalEvidence() {
  const safe=v=>typeof v==='string'&&/^[=+@-]/.test(v)?"'"+v:v;
  const data=surveillanceSignals().flatMap(s=> (s.locations.length?s.locations:[{location:area,cases:s.cases}]).map(l=>[demo?'Simulation':'Local CSV',getRevisionKey(),model.cutoff,s.name,...[0,1,2].map(i=>l.location[i]||''),l.cases,'Unspecified',s.rule.label,s.rule.ruleId,s.rule.version,s.rule.source,s.rule.detail,s.rule.threshold,s.rule.actionThreshold,s.rule.actionDetail].map(safe)));
  save('signal-evidence-'+getRevisionKey()+'.csv',csvRows([['Dataset','Source version','Week','Indicator','Region','Zone','Local unit','Count','Case classification','Assessment','Rule ID','Rule version','Guideline','Limitations','Alert threshold','Action threshold','Action assessment'],...data]));
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-disease],[data-signal-locations],#disease-summary-export,#signal-export');
  if(!el)return;
  if(el.id==='disease-summary-export')return exportDiseaseSummaries();
  if(el.id==='signal-export')return exportSignalEvidence();
  if(el.dataset.signalLocations){
    const s=surveillanceSignals().find(x=>x.name===el.dataset.signalLocations);
    if(!s)return;
    return modal(s.name+' · local review candidates',`<p>${esc(model.cutoff)} · ${n(s.locations.length)} local units. Positive weekly counts require case-definition verification. ${demo?'Simulated data.':''}</p><div class="scroll"><table class="grid"><thead><tr><th>Region / zone / local unit</th><th>Reported cases</th></tr></thead><tbody>${s.locations.slice(0,100).map(l=>`<tr><td><button class="link" data-disease="${esc(s.name)}" data-place="${esc(JSON.stringify(l.location))}">${esc(l.location.join(' / '))}</button></td><td>${n(l.cases)}</td></tr>`).join('')}</tbody></table></div>${s.locations.length>100?'<p>First 100 shown. Export signal evidence for all local units.</p>':''}<button class="btn" id="signal-export">Export signal evidence</button>`);
  }
  if(!available.includes(el.dataset.disease))return;
  condition=el.dataset.disease;
  if(el.dataset.place)area=JSON.parse(el.dataset.place);
  week=model.cutoff;
  monthly=false;windowSize=1;
  if(dialog.open)dialog.close();
  go(el.dataset.diseaseView||'overview');
});
