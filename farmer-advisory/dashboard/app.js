import {
  generateDataset, getStationSeries, summarize, getAdvisory,
  simulateScenario, toCSV, aggregateDaily
} from './engine.js';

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

function summaryOptions(station) {
  const days=Number($('period-select').value);
  return {stations:[station],startTime:new Date(Date.parse(dataset.meta.endTime)-(days*24-1)*3600000).toISOString(),endTime:dataset.meta.endTime};
}

function selectedData() {
  selectedStation=dataset.stations.find(s=>s.id===$('station-select').value)||dataset.stations[0];
  records=getStationSeries(dataset,selectedStation.id,Number($('period-select').value));
  summary=summarize(records,summaryOptions(selectedStation));
  daily=aggregateDaily(records);
}

function readingStatus(result, adviceCode) {
  if(result.status==='stale')return {label:'Stale reading',className:'stale'};
  if(result.status==='missing')return {label:'No valid reading',className:'missing'};
  if(adviceCode==='sensor_fault')return {label:'Sensor fault',className:'priority'};
  if(adviceCode==='insufficient')return {label:'Recent data gaps',className:'watch'};
  if(adviceCode==='battery')return {label:'Power review',className:'watch'};
  return {label:'Recent valid reading',className:'good'};
}

function render() {
  selectedData();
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
  const health=readingStatus(summary,getAdvisory(records,selectedStation,{endTime:dataset.meta.endTime,language:'en'}).code);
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
  const english=getAdvisory(records,selectedStation,{endTime:dataset.meta.endTime,language:'en'});
  $('preview-title').textContent=english.title;
  $('preview-message').textContent=english.message;
  const advice=currentLanguage==='en'?english:getAdvisory(records,selectedStation,{endTime:dataset.meta.endTime,language:'am'});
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
    const rows=getStationSeries(dataset,station.id,Number($('period-select').value));
    const result=summarize(rows,summaryOptions(station));
    const health=readingStatus(result,getAdvisory(rows,station,{endTime:dataset.meta.endTime,language:'en'}).code);
    const active=station.id===selectedStation.id;
    return `<tr class="${active?'selected-row':''}"><td class="station-cell"><strong>${esc(station.name)}</strong><span>${esc(station.district)} · ${esc(station.region)}</span></td><td>${esc(station.referenceCountry||'Reference profile')}</td><td>${Number.isFinite(result.metrics?.soilMoisture?.latest)?`${number(result.metrics.soilMoisture.latest)}%`:'Unavailable'}</td><td>${number(result.completenessPct)}%</td><td><span class="status-badge ${esc(health.className)}">${esc(health.label)}</span></td><td><button type="button" class="table-button" data-select-station="${esc(station.id)}" aria-pressed="${active}" aria-label="Select ${esc(station.name)}">${active?'Selected':'View'}</button></td></tr>`;
  }).join('');
}

function renderScenario() {
  const rain=Number($('rain-slider').value),temp=Number($('temp-slider').value);
  $('rain-output').value=`${rain>0?'+':''}${rain}%`;
  $('temp-output').value=`${temp>0?'+':''}${number(temp,temp%1?1:0)} °C`;
  const result=simulateScenario(records,selectedStation,{rainfallChangePct:rain,temperatureChangeC:temp,hours:48});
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
  const issues=records.filter(r=>r.qualityFlag!=='ok').slice().sort((a,b)=>b.timestamp.localeCompare(a.timestamp));
  $('quality-total').textContent=`${number(issues.length,0)} flagged records`;
  $('quality-table').querySelector('tbody').innerHTML=issues.length?issues.slice(0,12).map(r=>`<tr><td>${esc(dateTime(r.timestamp))}</td><td><span class="status-badge ${r.qualityFlag==='sensor_fault'?'priority':esc(r.qualityFlag)}">${esc(qualityLabels[r.qualityFlag]||r.qualityFlag)}</span></td><td>${esc(r.qualityReason||'Generated quality event')}</td></tr>`).join(''):'<tr><td colspan="3">No flagged records in this selected window.</td></tr>';
  $('quality-table-note').textContent=issues.length>12?`Showing the latest 12 of ${number(issues.length,0)} flagged records. The exported CSV contains every hourly record and its quality flag.`:'The exported CSV contains all selected hourly records and their quality flags.';
}

function renderSources() {
  const meta=dataset.meta;
  $('generator-detail').textContent=`Seed ${meta.seed} · ${number(dataset.readings.length,0)} hourly records · ${dataset.stations.length} fictional stations · ${meta.timezone||'UTC'}`;
  $('method-description').textContent=meta.method||'A seeded generator links soil-water changes to simulated rainfall, drainage and evaporation. Daily temperature patterns, sensor noise and deliberate data-quality events create an inspectable demonstration.';
  const profiles=Array.isArray(meta.referenceProfiles)?meta.referenceProfiles:[];
  $('reference-profiles').innerHTML=profiles.map(p=>`<div class="reference-profile"><h4>${esc(p.country||p.label||p.id)} · ${esc(p.label||'Weather reference')}</h4><p>${p.dateRange?`${esc(shortDate(p.dateRange[0]))}–${esc(shortDate(p.dateRange[1]))} 2025`:'June–August 2025'} · Foreign reference window</p><p>Mean air temperature <strong>${number(p.meanTemperatureC)} °C</strong></p><p>Mean daily precipitation <strong>${number(p.meanDailyRainfallMm)} mm</strong></p><p>Mean relative humidity <strong>${number(p.meanHumidityPct)}%</strong></p></div>`).join('');
  $('soil-source-copy').textContent='University of Eldoret observations from March 2024–March 2025 provide a foreign soil reference. Soil-moisture quantiles inform the generator’s starting values. Synthetic soil temperature instead uses an assumed lagged response to simulated air temperature.';
  $('soil-source-detail').textContent='Ouma et al. (2026) · PANGAEA 995353 · CC BY 4.0 · Source sensors at 10 and 30 cm';
  $('weather-source-copy').textContent='NASA POWER daily temperature, humidity and precipitation for Eldoret (Kenya), Morogoro (Tanzania) and Lilongwe (Malawi), June–August 2025, inform contrasting reference weather profiles.';
  $('weather-source-detail').textContent='276 daily reference records · Gridded estimates, not farm sensors · Foreign seasonal examples, not Ethiopian climatological calibration';
}

function setTab(name,{focus=false}={}) {
  currentTab=name;
  document.querySelectorAll('[role=tab]').forEach(button=>{const selected=button.dataset.tab===name;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus();});
  document.querySelectorAll('[role=tabpanel]').forEach(panel=>{panel.hidden=panel.id!==`panel-${name}`;});
}

function download() {
  const csv=toCSV(records),blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob);
  const anchor=document.createElement('a');anchor.href=url;anchor.download=`farmer-advisory_SYNTHETIC_${selectedStation.id}_${$('period-select').value}days.csv`;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('announcer').textContent=`Exported ${records.length} synthetic hourly records for ${selectedStation.name}.`;
}

function setup() {
  dataset=generateDataset();
  if(!dataset.stations?.length||!dataset.readings?.length)throw new Error('The simulation returned no station data.');
  $('station-select').innerHTML=dataset.stations.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} · ${esc(s.district)}</option>`).join('');
  $('simulation-date').textContent=longDate(dataset.meta.endTime);
  $('simulation-time').textContent=`${new Date(dataset.meta.endTime).getUTCHours().toString().padStart(2,'0')}:00 UTC · Historical scenario`;
  $('station-select').addEventListener('change',render);$('period-select').addEventListener('change',render);$('metric-select').addEventListener('change',renderTrend);
  $('download-csv').addEventListener('click',download);$('download-csv-secondary').addEventListener('click',download);
  document.querySelectorAll('[role=tab]').forEach(button=>{button.addEventListener('click',()=>setTab(button.dataset.tab));button.addEventListener('keydown',event=>{const tabs=[...document.querySelectorAll('[role=tab]')];let index=tabs.indexOf(button);if(event.key==='ArrowRight')index=(index+1)%tabs.length;else if(event.key==='ArrowLeft')index=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')index=0;else if(event.key==='End')index=tabs.length-1;else return;event.preventDefault();setTab(tabs[index].dataset.tab,{focus:true});});});
  $('source-shortcut').addEventListener('click',event=>{event.preventDefault();setTab('sources');$('sources').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
  $('open-advisory').addEventListener('click',()=>{setTab('advisory',{focus:true});$('tab-advisory').scrollIntoView({block:'nearest'});});
  $('lang-en').addEventListener('click',()=>{currentLanguage='en';renderAdvisory();});$('lang-am').addEventListener('click',()=>{currentLanguage='am';renderAdvisory();});
  $('rain-slider').addEventListener('input',renderScenario);$('temp-slider').addEventListener('input',renderScenario);
  $('scenario-reset').addEventListener('click',()=>{$('rain-slider').value='0';$('temp-slider').value='0';renderScenario();});
  $('network-table').addEventListener('click',event=>{const button=event.target.closest('[data-select-station]');if(!button)return;$('station-select').value=button.dataset.selectStation;render();$('station-select').focus();$('station-select').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{renderTrend();renderScenario();},120);});
  renderSources();render();$('loading').hidden=true;$('dashboard-content').hidden=false;
}

try{setup();}catch(error){$('loading').className='error-box';$('loading').textContent='The dashboard could not load its synthetic dataset. Please reload the page. No live station connection is involved.';console.error('Farmer Advisory dashboard:',error);}
