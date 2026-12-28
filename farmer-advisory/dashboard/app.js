// Shows prepared synthetic results. No simulation or advisory rules run here.
const cache=new Map();
let prepared;
const load=async name=>{const r=await fetch('./results/'+name+'.json?v=20261228e');if(!r.ok)throw new Error('Results unavailable');return r.json();};
const period=()=>$('period-select').value;

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = (value, decimals = 1) => Number.isFinite(value) ? value.toLocaleString('en-GB', {minimumFractionDigits:decimals,maximumFractionDigits:decimals}) : '—';
const shortDate = value => new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(value));
const longDate = value => new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value));
const dateTime = value => new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'UTC'}).format(new Date(value));
const metrics = {
  soilMoisture:{label:'Soil moisture',unit:'% VWC',shortUnit:'%',colour:'#2e7b72',decimals:1},
  soilTemperature:{label:'Soil temperature',unit:'°C',shortUnit:'°C',colour:'#a57a28',decimals:1},
  airTemperature:{label:'Air temperature',unit:'°C',shortUnit:'°C',colour:'#ab7250',decimals:1},
  rainfall:{label:'Rainfall',unit:'mm / day',shortUnit:'mm',colour:'#598e9d',decimals:1},
  humidity:{label:'Relative humidity',unit:'%',shortUnit:'%',colour:'#6d8f71',decimals:1},
  battery:{label:'Battery voltage',unit:'V',shortUnit:'V',colour:'#7d82a0',decimals:2}
};
const qualityLabels = {ok:'Valid',missing:'Missing',stale:'Stale',sensor_fault:'Sensor fault'};
let dataset, selectedStation, records, summary, daily;
let currentTab = 'overview';
let currentLanguage = 'en';

function metricValue(id, value, unit, decimals = 1) {
  $(id).innerHTML = Number.isFinite(value) ? `${number(value,decimals)}<span class="unit">${esc(unit)}</span>` : '<span class="unit">Unavailable</span>';
}

function sparkline(values, colour, bars = false) {
  const width=220,height=32,pad=2;
  const valid=values.filter(Number.isFinite);
  if(!valid.length) return '';
  const min=bars?0:Math.min(...valid), max=Math.max(...valid);
  const span=Math.max(max-min,1), x=i=>pad+(i/Math.max(values.length-1,1))*(width-2*pad), y=v=>height-pad-((v-min)/span)*(height-2*pad);
  if(bars){const bw=Math.max(1,Math.min(7,width/values.length-2));return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${values.map((v,i)=>Number.isFinite(v)?`<rect x="${x(i)-bw/2}" y="${y(v)}" width="${bw}" height="${Math.max(0,height-pad-y(v))}" fill="${colour}" opacity=".55" rx="1"/>`:'').join('')}</svg>`;}
  let d='', segment=false;
  values.forEach((v,i)=>{if(Number.isFinite(v)){d+=`${segment?'L':'M'}${x(i).toFixed(2)},${y(v).toFixed(2)} `;segment=true;}else segment=false;});
  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${colour}" stroke-width="1.7" opacity=".75" vector-effect="non-scaling-stroke"/></svg>`;
}

function chart({series, metric, caption, bars=false, hourly=false, id='main'}) {
  const compact=window.innerWidth<=520;
  const width=compact?Math.max(280,window.innerWidth-66):780,height=compact?255:285,left=compact?43:52,right=17,top=25,bottom=47;
  const plotW=width-left-right,plotH=height-top-bottom;
  const length=Math.max(...series.map(s=>s.values.length),0);
  const valid=series.flatMap(s=>s.values.map(v=>v.value)).filter(Number.isFinite);
  if(!valid.length) return '<div class="empty-state">No valid observations are available for this selection.</div>';
  const dataMin=Math.min(...valid),dataMax=Math.max(...valid);
  let yMin=bars?0:Math.max(0,dataMin-Math.max(1,(dataMax-dataMin)*.15));
  let yMax=dataMax+Math.max(bars?.5:1,(dataMax-dataMin)*.16);
  if(metric==='soilMoisture'){yMax=Math.min(100,yMax);yMin=Math.max(0,yMin);}
  if(dataMin<0)yMin=dataMin-Math.max(1,(dataMax-dataMin)*.15);
  if(yMax<=yMin)yMax=yMin+1;
  const x=i=>left+(i/Math.max(length-1,1))*plotW;
  const y=v=>top+plotH-(v-yMin)/(yMax-yMin)*plotH;
  const label=metrics[metric]||metrics.soilMoisture;
  let grid='',marks='',axis='';
  for(let i=0;i<5;i++){const v=yMin+i*(yMax-yMin)/4,py=y(v);grid+=`<line x1="${left}" y1="${py}" x2="${width-right}" y2="${py}" stroke="#e4e6dd" stroke-dasharray="3 4"/><text x="${left-10}" y="${py+4}" text-anchor="end" fill="#6d7971" font-size="10">${number(v,metric==='battery'?2:1)}</text>`;}
  const indices=[...new Set((compact&&hourly?[0,Math.floor((length-1)*.5),length-1]:[0,Math.floor((length-1)*.25),Math.floor((length-1)*.5),Math.floor((length-1)*.75),length-1]))].filter(i=>i>=0);
  indices.forEach(i=>{const datum=series[0].values[i];if(!datum)return;const labelText=hourly?`${shortDate(datum.time)} ${new Date(datum.time).getUTCHours().toString().padStart(2,'0')}h`:shortDate(datum.time);axis+=`<text x="${x(i)}" y="${height-19}" text-anchor="${i===0?'start':i===length-1?'end':'middle'}" fill="#6d7971" font-size="10">${esc(labelText)}</text>`;});
  series.forEach((s,si)=>{
    if(bars){const bw=Math.max(2,Math.min(20,plotW/length*.65));marks+=s.values.map((v,i)=>Number.isFinite(v.value)?`<rect x="${x(i)-bw/2}" y="${y(v.value)}" width="${bw}" height="${Math.max(0,y(0)-y(v.value))}" fill="${s.colour}" opacity=".8" rx="2"><title>${esc(shortDate(v.time))}: ${number(v.value)} ${esc(label.shortUnit)} (synthetic)</title></rect>`:'').join('');}
    else{let d='',segment=false;s.values.forEach((v,i)=>{if(Number.isFinite(v.value)){d+=`${segment?'L':'M'}${x(i).toFixed(2)},${y(v.value).toFixed(2)} `;segment=true;}else segment=false;});marks+=`<path d="${d}" fill="none" stroke="${s.colour}" stroke-width="${si===0&&series.length>1?2:2.5}" ${si===0&&series.length>1?'stroke-dasharray="6 4"':''} stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;marks+=s.values.map((v,i)=>Number.isFinite(v.value)?`<circle cx="${x(i)}" cy="${y(v.value)}" r="${length>40?2:3}" fill="${s.colour}" opacity="${length>40?.5:1}"><title>${esc(s.name)} · ${esc(hourly?dateTime(v.time):shortDate(v.time))}: ${number(v.value,label.decimals)} ${esc(label.shortUnit)} (synthetic)</title></circle>`:'').join('');}
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-svg-title ${id}-svg-description"><title id="${id}-svg-title">${esc(caption)}</title><desc id="${id}-svg-description">Synthetic ${esc(label.label.toLowerCase())}. ${bars?'Bars show daily totals.':'Lines show valid values; missing observations create gaps.'} ${hourly?'Scenario values are illustrative.':'Exact daily values are available in the table below.'}</desc><text x="${left}" y="13" font-family="inherit" font-size="10" fill="#6d7971">${esc(label.unit)}</text>${grid}${axis}${marks}</svg>`;
}

async function selectedData() {
  selectedStation=dataset.stations.find(s=>s.id===$('station-select').value)||dataset.stations[0];
  if(!cache.has(selectedStation.id))cache.set(selectedStation.id,load(selectedStation.id));
  const id=selectedStation.id;let next;
  try{next=await cache.get(id);}catch(error){cache.delete(id);throw error;}
  if(id!==$('station-select').value)return false;
  prepared=next;
  const p=prepared.periods[period()];
  summary=p.summary;daily=p.daily;
  return true;
}

function readingStatus(result, adviceCode) {
  if(result.status==='stale')return {label:'Stale reading',className:'stale'};
  if(result.status==='missing')return {label:'No valid reading',className:'missing'};
  if(adviceCode==='sensor_fault')return {label:'Sensor fault',className:'priority'};
  if(adviceCode==='insufficient')return {label:'Recent data gaps',className:'watch'};
  if(adviceCode==='battery')return {label:'Power review',className:'watch'};
  return {label:'Recent valid reading',className:'good'};
}

async function render() {
  try{if(!await selectedData())return;}catch(error){$('announcer').textContent='This station could not be loaded. Please try again.';return;}
  $('station-description').textContent=`${selectedStation.district} · ${selectedStation.region} · ${selectedStation.crop} context · ${selectedStation.soilType} soil`;
  const latest=summary.metrics||{};
  metricValue('kpi-moisture',latest.soilMoisture?.latest,'%');
  metricValue('kpi-soiltemp',latest.soilTemperature?.latest,'°C');
  metricValue('kpi-rain',summary.validRecords?summary.rainfallTotalMm:null,'mm');
  metricValue('kpi-quality',summary.completenessPct,'%');
  const recentNote=summary.latestTimestamp?`${summary.status==='stale'?'STALE · ':''}Last valid: ${dateTime(summary.latestTimestamp)} UTC`:'No valid observations in this window';
  $('kpi-moisture-note').textContent=`${recentNote} · VWC`;
  $('kpi-soiltemp-note').textContent=`${recentNote} · 15 cm simulated depth`;
  $('kpi-rain-note').textContent=`${$('period-select').value}-day valid-observation sum${summary.completenessPct<100?' · May be incomplete':''}`;
  $('kpi-quality-note').textContent=`${number(summary.validRecords,0)} valid / ${number(summary.expectedRecords,0)} expected hours`;
  $('coverage-fill').style.width=`${Math.min(100,Math.max(0,summary.completenessPct||0))}%`;
  $('spark-moisture').innerHTML=sparkline(daily.map(r=>r.soilMoisture),'#2e7b72');
  $('spark-soiltemp').innerHTML=sparkline(daily.map(r=>r.soilTemperature),'#a57a28');
  $('spark-rain').innerHTML=sparkline(daily.map(r=>r.rainfall),'#598e9d',true);
  for(const [id,key,unit] of [['weather-air','airTemperature','°C'],['weather-humidity','humidity','%'],['weather-battery','battery','V']]){
    const value=latest[key]?.latest;$(id).innerHTML=Number.isFinite(value)?`${number(value,key==='battery'?2:1)} <small>${unit}</small>`:'—';
  }
  $('weather-rain').innerHTML=Number.isFinite(summary.rainfall24hMm)?`${number(summary.rainfall24hMm)} <small>mm${summary.rainfall24hCompletenessPct<100?'*':''}</small>`:'—';
  $('weather-rain').title=summary.rainfall24hCompletenessPct<100?`Incomplete 24-hour rainfall: ${summary.rainfall24hValidHours} of ${summary.rainfall24hExpectedHours} hours valid.`:'All 24 hourly rainfall readings are valid.';
  const health=readingStatus(summary,prepared.periods[period()].advice.en.code);
  $('health-badge').textContent=health.label;
  $('health-badge').className=`status-badge ${health.className}`;
  $('health-description').textContent=summary.latestTimestamp?`${dateTime(summary.latestTimestamp)} UTC · ${number(summary.ageHours,0)}h before the simulation clock. Weather indicators use the latest valid record.${summary.rainfall24hCompletenessPct<100?` Rainfall: ${summary.rainfall24hValidHours}/24 hours valid; totals may be incomplete.`:''}`:'No valid weather or soil readings are available for this selection.';
  renderTrend();renderAdvisory();renderNetwork();renderScenario();renderQuality();
  $('announcer').textContent=`Showing ${selectedStation.name}, ${$('period-select').value} simulated days. ${number(summary.completenessPct)} percent valid readings.`;
}

function renderTrend() {
  const metric=$('metric-select').value, definition=metrics[metric];
  $('trend-caption').textContent=`${definition.label} · ${metric==='rainfall'?'Daily totals':'Daily means'} · ${daily.length?shortDate(daily[0].date):''}–${daily.length?shortDate(daily.at(-1).date):''} 2026 · Synthetic`;
  $('main-chart').innerHTML=chart({series:[{name:definition.label,colour:definition.colour,values:daily.map(r=>({time:r.date,value:r[metric]}))}],metric,caption:`${definition.label} at ${selectedStation.name}`,bars:metric==='rainfall'});
  $('daily-metric-heading').textContent=`${definition.label} (${definition.unit})`;
  $('daily-table-caption').textContent=`Daily synthetic ${definition.label.toLowerCase()} at ${selectedStation.name}. Missing values are marked unavailable.`;
  $('daily-table').querySelector('tbody').innerHTML=daily.map(r=>`<tr><td>${esc(shortDate(r.date))}</td><td>${Number.isFinite(r[metric])?number(r[metric],definition.decimals):'Unavailable'}</td><td>${number(r.validHours,0)} / ${number(r.expectedHours,0)}</td></tr>`).join('');
}

function renderAdvisory() {
  const english=prepared.periods[period()].advice.en;
  $('preview-title').textContent=english.title;
  $('preview-message').textContent=english.message;
  const advice=currentLanguage==='en'?english:prepared.periods[period()].advice.am;
  $('advice-level').textContent={good:'Within the demo review band',watch:'Review suggested',priority:'Priority review',unavailable:'Insufficient reliable data'}[advice.level]||'Observation review';
  $('advice-level').className=`status-badge ${advice.level}`;
  $('advice-content').lang=currentLanguage;
  $('advice-title').textContent=advice.title;
  $('advice-message').textContent=advice.message;
  $('advice-evidence').innerHTML=(advice.evidence||[]).map(v=>`<li>${esc(v)}</li>`).join('');
  $('evidence-heading').textContent=currentLanguage==='am'?'ይህ መልዕክት የቀረበበት ምክንያት':'Why this message appears';
  $('advice-threshold').textContent=advice.thresholdNote;
  $('lang-en').setAttribute('aria-pressed',String(currentLanguage==='en'));
  $('lang-am').setAttribute('aria-pressed',String(currentLanguage==='am'));
}

function renderNetwork() {
  $('network-table').querySelector('tbody').innerHTML=dataset.stations.map(station=>{
    const result=dataset.network[period()][station.id];
    const health=readingStatus(result,result.code);
    const active=station.id===selectedStation.id;
    return `<tr class="${active?'selected-row':''}"><td class="station-cell"><strong>${esc(station.name)}</strong><span>${esc(station.district)} · ${esc(station.region)}</span></td><td>${esc(station.referenceCountry||'Reference profile')}</td><td>${Number.isFinite(result.moisture)?`${number(result.moisture)}%`:'Unavailable'}</td><td>${number(result.completenessPct)}%</td><td><span class="status-badge ${esc(health.className)}">${esc(health.label)}</span></td><td><button type="button" class="table-button" data-select-station="${esc(station.id)}" aria-pressed="${active}" aria-label="Select ${esc(station.name)}">${active?'Selected':'View'}</button></td></tr>`;
  }).join('');
}

function renderScenario() {
  const rain=Number($('rain-slider').value),temp=Number($('temp-slider').value);
  $('rain-output').value=`${rain>0?'+':''}${rain}%`;
  $('temp-output').value=`${temp>0?'+':''}${number(temp,temp%1?1:0)} °C`;
  if(!prepared)return;
  const saved=prepared.scenario,hours=list=>(list||[]).map((soilMoisture,i)=>({timestamp:new Date(Date.parse(saved.start)+i*3600000).toISOString(),soilMoisture}));
  const result={...saved,baseline:hours(saved.baseline),scenario:hours(saved.grid[rain+'|'+temp])};
  $('scenario-assumptions').innerHTML=(result.assumptions||[]).map(v=>`<li>${esc(v)}</li>`).join('');
  $('scenario-unavailable').hidden=Boolean(result.available);
  $('scenario-chart').hidden=!result.available;
  if(!result.available){$('scenario-unavailable').textContent=result.reason||'A scenario requires enough recent valid observations.';$('scenario-result').textContent='Unavailable';$('scenario-difference').textContent='Restore reliable recent observations before exploring a scenario.';return;}
  const end=result.scenario.at(-1),baselineEnd=result.baseline.at(-1);
  const difference=end.soilMoisture-baselineEnd.soilMoisture;
  $('scenario-result').textContent=`${number(end.soilMoisture)}% VWC`;
  $('scenario-difference').textContent=`${difference>0?'+':''}${number(difference)} percentage points compared with the baseline.`;
  $('scenario-chart').innerHTML=chart({metric:'soilMoisture',caption:'Illustrative 48-hour soil moisture response under adjusted weather assumptions',hourly:true,id:'scenario',series:[{name:'Baseline',colour:'#8aa093',values:result.baseline.map(r=>({time:r.timestamp,value:r.soilMoisture}))},{name:'Adjusted scenario',colour:'#a57a28',values:result.scenario.map(r=>({time:r.timestamp,value:r.soilMoisture}))}]});
}

function renderQuality() {
  const flags=summary.qualityCounts||{};
  $('quality-counts').innerHTML=['ok','missing','stale','sensor_fault'].map(flag=>`<div class="quality-count"><strong>${number(flags[flag]||0,0)}</strong><span>${esc(qualityLabels[flag])} records</span></div>`).join('');
  const {n,last}=prepared.periods[period()].issues,issues=last.map(([timestamp,qualityFlag,qualityReason])=>({timestamp,qualityFlag,qualityReason}));
  $('quality-total').textContent=`${number(n,0)} flagged records`;
  $('quality-table').querySelector('tbody').innerHTML=issues.length?issues.slice(0,12).map(r=>`<tr><td>${esc(dateTime(r.timestamp))}</td><td><span class="status-badge ${r.qualityFlag==='sensor_fault'?'priority':esc(r.qualityFlag)}">${esc(qualityLabels[r.qualityFlag]||r.qualityFlag)}</span></td><td>${esc(r.qualityReason||'Generated quality event')}</td></tr>`).join(''):'<tr><td colspan="3">No flagged records in this selected window.</td></tr>';
  $('quality-table-note').textContent=n>12?`Showing the latest 12 of ${number(n,0)} flagged records.`:'';
}

function renderSources() {
  const meta=dataset.meta;
  $('generator-detail').textContent=`${number(meta.readingCount,0)} hourly records · ${dataset.stations.length} fictional stations · ${meta.timezone||'UTC'}`;
  $('soil-source-detail').textContent='Ouma et al. (2026) · PANGAEA 995353 · CC BY 4.0';
  $('weather-source-detail').textContent='NASA POWER · Gridded estimates, not farm sensors';
}

function setTab(name,{focus=false}={}) {
  currentTab=name;
  document.querySelectorAll('[role=tab]').forEach(button=>{const selected=button.dataset.tab===name;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus();});
  document.querySelectorAll('[role=tabpanel]').forEach(panel=>{panel.hidden=panel.id!==`panel-${name}`;});
}

async function setup() {
  dataset=await load('index');
  $('station-select').innerHTML=dataset.stations.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} · ${esc(s.district)}</option>`).join('');
  $('simulation-date').textContent=longDate(dataset.meta.endTime);
  $('simulation-time').textContent=`${new Date(dataset.meta.endTime).getUTCHours().toString().padStart(2,'0')}:00 UTC · Historical scenario`;
  $('station-select').addEventListener('change',render);$('period-select').addEventListener('change',render);$('metric-select').addEventListener('change',renderTrend);
  document.querySelectorAll('[role=tab]').forEach(button=>{button.addEventListener('click',()=>setTab(button.dataset.tab));button.addEventListener('keydown',event=>{const tabs=[...document.querySelectorAll('[role=tab]')];let index=tabs.indexOf(button);if(event.key==='ArrowRight')index=(index+1)%tabs.length;else if(event.key==='ArrowLeft')index=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=tabs.length-1;else return;event.preventDefault();setTab(tabs[index].dataset.tab,{focus:true});});});
  $('source-shortcut').addEventListener('click',event=>{event.preventDefault();setTab('sources');$('sources').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
  $('open-advisory').addEventListener('click',()=>{setTab('advisory',{focus:true});$('tab-advisory').scrollIntoView({block:'nearest'});});
  $('lang-en').addEventListener('click',()=>{currentLanguage='en';renderAdvisory();});$('lang-am').addEventListener('click',()=>{currentLanguage='am';renderAdvisory();});
  $('rain-slider').addEventListener('input',renderScenario);$('temp-slider').addEventListener('input',renderScenario);
  $('scenario-reset').addEventListener('click',()=>{$('rain-slider').value='0';$('temp-slider').value='0';renderScenario();});
  $('network-table').addEventListener('click',event=>{const button=event.target.closest('[data-select-station]');if(!button)return;$('station-select').value=button.dataset.selectStation;render();$('station-select').focus();$('station-select').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!prepared)return;renderTrend();renderScenario();},120);});
  renderSources();await render();if(!prepared)throw new Error('No station data');$('loading').hidden=true;$('dashboard-content').hidden=false;
}

try{await setup();}catch(error){$('loading').className='error-box';$('loading').textContent='The dashboard could not load its synthetic dataset. Please reload the page. No live station connection is involved.';console.error('Farmer Advisory dashboard:',error);}
