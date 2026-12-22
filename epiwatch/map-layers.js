// EpiWatch build: 2026-12-22-r2
// Maps share the dashboard's reporting date. A comparison is read-only and
// never changes another panel's time window or creates a synthetic observation.
const EpiWatchMap = (() => {
  'use strict'
  let comparison = '', timer, playing = false, latest = null
  const t = (en,am) => ewText(en,am)
  const id = x => document.getElementById(x)
  const noData = () => t('Unavailable','መረጃ የለም')
  const coverage = ['#e98b65','#f6cf88','#9eddd0','#43b6a2','#087468']
  const scale = ['#e4f1f8','#afe3e0','#60c5bf','#22888e','#115067']
  const changes = ['#156382','#81c4db','#f5efe1','#f7b366','#aa4f1d']
  const missing = '#cfd7de'
  // Fixed thresholds prevent a change of week or scope from recolouring an unchanged value.
  function options(){
    const choices = [
      ['completeness',t('Completeness','ሙሉነት')],
      ['timeliness',t('Timeliness','ወቅታዊነት')],
      ['quality',t('Reports flagged (%)','ምልክት ያላቸው ሪፖርቶች (%)')],
      ['reviews',t('Open quality reviews','ያልተዘጉ የጥራት ግምገማዎች')]
    ]
    if(condition!==ALL){
      choices.push(['cases',t(metrics.cases,model.singleDeath?'የተመዘገቡ ሞቶች':model.meta.kind==='event'?'የተመዘገቡ ክስተቶች':'የተመዘገቡ ታማሚዎች')])
      if(model.meta.kind==='condition')choices.push(['rate',t('Cases per 100,000','ታማሚዎች በ100,000')])
      choices.push(['change',t('Weekly count change','ሳምንታዊ የቁጥር ለውጥ')],
        ['matched',t('Same reporters · change','የተመሳሳይ ሪፖርት አቅራቢዎች ለውጥ')],
        ['uncertainty',t('Forecast range width','የትንበያ ክልል ስፋት')])
    }
    return choices
  }
  function selected(key){return options().some(([k])=>k===key)?key:'completeness'}
  function style(k) {
    const base = {colors:scale, format:v=>n(v), index:v=>v===0?0:v<10?1:v<100?2:v<1000?3:4,
      labels:['0','1–9','10–99','100–999','≥1,000'], note:t('Usable reports only. Check coverage before comparing counts.','የሚጠቅሙ ሪፖርቶች ብቻ። ቁጥሮችን ከማወዳደር በፊት ሽፋኑን ያረጋግጡ።')}
    switch(k){
      case 'completeness': case 'timeliness':
        return {...base, colors:coverage, format:pct,index:v=>v<80?0:v<85?1:v<90?2:v<95?3:4,
          labels:['<80%','80–<85%','85–<90%','90–<95%','≥95%'],
          note:k==='completeness'?t('Reports received as a share of expected reports.','ከሚጠበቁት ሪፖርቶች ውስጥ የደረሱት ድርሻ።'):t('On-time reports as a share of expected reports.','ከሚጠበቁት ሪፖርቶች ውስጥ በወቅቱ የደረሱት ድርሻ።')}
      case 'quality':
        return {...base, format:pct,index:v=>v===0?0:v<10?1:v<20?2:v<30?3:4,
          labels:['0%','>0–<10%','10–<20%','20–<30%','≥30%'],
          note:t('Share of expected reports with at least one standard flag, including missing reports.','ከሚጠበቁት ሪፖርቶች ውስጥ ቢያንስ አንድ ምልክት ያላቸውና ያልደረሱት ድርሻ።')}
      case 'reviews':
        return {...base,index:v=>v===0?0:v===1?1:v<5?2:v<10?3:4,labels:['0','1','2–4','5–9','≥10'],
          note:t('Quality tasks still open in this session for reports dated in each week.','በእያንዳንዱ ሳምንት ሪፖርት ላይ በዚህ ክፍለ ጊዜ ገና ያልተዘጉ የጥራት ሥራዎች።')}
      case 'rate':
        return {...base,format:v=>v>0&&v<.05?'<0.1':decimal(v),labels:['0','>0–<10','10–<100','100–<1,000','≥1,000'],
          note:t('Weekly reported cases per 100,000 with a matching denominator. Check usable coverage.','ተመጣጣኝ የሕዝብ ብዛት ሲኖር በሳምንት የተመዘገቡ ታማሚዎች በ100,000። ሽፋኑን ይመልከቱ።')+(demo?' '+t('Fictional populations.','ምናባዊ የሕዝብ ብዛት።'):'')}
      case 'change': case 'matched':
        return {...base,colors:changes,format:ixSigned,index:v=>v<=-10?0:v<0?1:v===0?2:v<10?3:4,
          labels:['≤−10','−9…−1','0','+1…+9','≥+10'],
          note:k==='matched'?t('Change from the preceding week for units with usable counts in both weeks.','በሁለቱም ሳምንታት የሚጠቅሙ ቁጥሮች ላሏቸው አካባቢዎች ከባለፈው ሳምንት የታየ ለውጥ።'):t('Change in reported counts from the preceding week. Reporting coverage can change.','ከባለፈው ሳምንት ጋር ሲነጻጸር የታየ የቁጥር ለውጥ። የሪፖርት ሽፋን ሊለወጥ ይችላል።')}
      case 'uncertainty':
        return {...base,note:t('One-week ridge forecast. Width is the upper minus lower estimate in counts, based on past errors. Larger areas can have wider ranges.','የአንድ ሳምንት የሪጅ ትንበያ። ስፋቱ በቀድሞ ስህተቶች የተመሠረተ የላይኛውና የታችኛው ግምት ልዩነት ነው። ትልልቅ አካባቢዎች ሰፊ ክልል ሊኖራቸው ይችላል።')}
      default:return base
    }
  }
  function rowsForDate(date,k){
    const scope={...model,cutoff:date}
    const rows=date===week?model.groups:collect([date],openNames(),fields[area.length]).groups
    const changes=k==='change'||k==='matched'?new Map(investigate(scope).areas.map(a=>[a.name,a])):null
    const forecasts=k==='uncertainty'?new Map(readinessSummary(scope,1).rows.map(a=>[a.name,a])):null
    const open=new Map()
    if(k==='reviews'){
      for(const task of qualityBacklog()){
        if(task.week!==date||!current(task)||!openNames().includes(task.condition))continue
        const name=task[fields[area.length]]
        open.set(name,(open.get(name)||0)+1)
      }
    }
    return rows.map((s,i)=>{
      const path=[...area,s.name],place=ref(path)
      let value=s[k],detail='',denominator=null
      if(k==='reviews'){
        value=open.get(s.name)||0
        detail=t('Open tasks','ያልተዘጉ ሥራዎች')
      }
      if(k==='completeness')detail=n(s.received)+' '+t('received','የደረሱ')
      if(k==='timeliness')detail=n(s.ontime)+' '+t('on time','በወቅቱ')
      if(k==='cases')detail=pct(s.completeness)+' '+t('received','የደረሱ')
      if(k==='quality'){
        value=s.expected?100*s.flagged/s.expected:null
        detail=n(s.flagged)+' '+t('flagged','ምልክት ያላቸው')
      }
      if(k==='rate'){
        const assessment=populationAssessment(s,condition,path,[date])
        value=assessment.value
        denominator=assessment.denominator
        detail=denominator?n(denominator.population)+' ('+denominator.reference_year+')':t('No matching population','ተመጣጣኝ የሕዝብ ብዛት የለም')
      }
      if(changes){
        const r=changes.get(s.name),matched=k==='matched'
        value=!r?.ok?null:matched?(r.matched?r.within:null):r.net
        detail=Number.isFinite(value)?n(matched?r.before:r.prior)+' → '+n(matched?r.after:r.current)+(matched?' · '+n(r.matched)+' '+t('matched','ተመሳሳይ'):''):t('No comparable counts','የሚነጻጸሩ ቁጥሮች የሉም')
      }
      if(forecasts){
        const f=forecasts.get(s.name)
        value=f?.ok&&Number.isFinite(f.high)&&Number.isFinite(f.low)?Math.round(f.high-f.low):null
        detail=value===null?t('Forecast withheld','ትንበያ አልቀረበም'):n(f.low)+'–'+n(f.high)+' · '+n(f.tests)+' '+t('tests','ሙከራዎች')
      }
      return {i,s,date,name:s.name,label:t(s.name,place?.am||s.name),code:place?.code,value:Number.isFinite(value)?value:null,detail,denominator}
    })
  }
  const pos={ET14:[235,450],ET15:[735,348],ET13:[787,437],ET06:[127,298],ET07:[223,525],ET16:[487,677],ET11:[102,650],ET08:[194,779],ET04:[489,562]}
  const labelShort={ET06:'Benishangul-Gumuz',ET11:'South West',ET07:'Central',ET08:'South'}
  function frame(g,rows,style,title,date){
    const lookup=new Map(rows.filter(r=>r.code).map(r=>[r.code,r]))
    const national=!area.length
    let labels='',matched=0
    const viewBox=national?'-15 60 1030 790':g?.viewBox
    const paths=(g?.entries||[]).map(e=>{
      const r=lookup.get(e.code)
      const fill=r?.value==null?missing:style.colors[style.index(r.value)]
      const shape=`<path d="${e.d}" fill="${fill}" stroke="#fff" stroke-width="1.4" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>`
      if(!r)return shape
      matched++;r.mapped=true
      const tip=esc(r.label+' · '+title.toLowerCase()+' '+(r.value===null?noData():style.format(r.value))+' · '+date)
      const attr=(date===week?'data-group="'+r.i+'"':'data-ml-before="'+r.i+'"')+' data-tip="'+tip+'"'
      if(national){
        const [x,y]=pos[e.code]||[e.x,e.y]
        const line=pos[e.code]&&e.code!=='ET04'?`<line x1="${e.x}" x2="${x}" y1="${e.y}" y2="${y}" stroke="#436975" stroke-width="2"/><circle cx="${e.x}" cy="${e.y}" r="6" fill="#0d3d50" stroke="white" stroke-width="2"/>`:''
        labels+=`<g ${attr} aria-hidden="true" focusable="false">${line}<text text-anchor="middle" x="${x}" y="${y+7}" style="pointer-events:auto">${esc(t(labelShort[e.code]||r.name,r.label))}</text></g>`
      }
      return `<g tabindex="0" role="button" ${attr} aria-label="${tip}">${shape}</g>`
    }).join('')
    const mapTitle=title+t(' map',' ካርታ')+(comparison?' · '+date:'')
    const html=matched?`<div class="mapbox"><svg class="area" viewBox="${viewBox}" role="group" aria-label="${esc(mapTitle)}">${paths+labels}</svg><div class="tip"></div></div>`:
      `<p class="muted">${t('No matching boundaries. Use the map data table below.','ተመሳሳይ ወሰኖች የሉም። ከታች ያለውን ሰንጠረዥ ይመልከቱ።')}</p>`
    return {date,rows,matched,html}
  }
  function table(frames,style,title){
    const buttons = frames.flatMap(f=>f.rows.map(r=>{
      const action=f.date===week?'data-group="'+r.i+'"':'data-ml-before="'+r.i+'"'
      return `<tr><th scope="row"><button class="link" ${action}>${esc(r.label)}</button>${r.mapped?'':' · '+t('unmapped','ካርታ የሌለው')}</th><td>${r.date}</td><td>${r.value==null?'–':esc(style.format(r.value))}</td><td>${n(r.s.valid)} / ${n(r.s.expected)}</td><td>${esc(r.detail)}</td></tr>`
    })).join('')
    return `<details id="ml-table"><summary>${t('Map data','የካርታ መረጃ')}</summary><div class="scroll" tabindex="0" role="region" aria-label="${esc(title)}">
    <table class="grid"><thead><tr><th scope="col">${t('Area','አካባቢ')}</th><th scope="col">${t('Week','ሳምንት')}</th><th scope="col">${esc(title)}</th><th scope="col">${t('Usable / expected','ጠቃሚ / የሚጠበቅ')}</th><th scope="col">${mapMetric==='rate'?t('Population (year)','የሕዝብ ብዛት (ዓመት)'):t('Evidence','ማስረጃ')}</th></tr></thead><tbody>${buttons}</tbody></table></div>
    <small>${t('A dash means unavailable. Select an area to open its displayed week.','ሰረዝ መረጃ አለመኖሩን ያሳያል። አካባቢን በመምረጥ የተጠቀሰውን ሳምንት ይክፈቱ።')}</small></details>`
  }
  function render(g){
    mapMetric=selected(mapMetric)
    const choices=options(),title=new Map(choices).get(mapMetric),sty=style(mapMetric)
    const idx=raw.weeks.indexOf(week),max=raw.weeks.length-1
    if(!raw.weeks.includes(comparison)||comparison===week)comparison=''
    const dates=comparison?[comparison,week]:[week]
    const frames=dates.map(w=>frame(g,rowsForDate(w,mapMetric),sty,title,w))
    const keys=[...sty.colors,missing].map((color,i)=>({color,label:sty.labels[i]||t('No value or boundary match','ዋጋ ወይም የወሰን ተዛማጅ የለም')}))
    const origin=demo?(variedReporting?t('Simulation · varied reporting','ምናባዊ መረጃ · ተለዋዋጭ ሪፖርት'):t('Simulation','ምናባዊ መረጃ')):t('Local CSV','የአካባቢ CSV')
    latest={frames,keys,title,note:sty.note,origin}
    const unavailable=frames.every(f=>!f.rows.some(r=>r.value!==null))
    return `<div class="between viewhead ml-head"><h2 id="mapTitle" tabindex="-1">${t('Reporting map','የሪፖርት ካርታ')} · ${esc(locationName(t('en','am')==='am'))}</h2>${pick('mapMetric',t('Map measure','የካርታ መለኪያ'),choices,mapMetric)}</div>
    <div class="between ml-head"><small>${condition===ALL?t('Choose a condition above for counts, rates, changes and forecasts.','ቁጥሮችን፣ ምጣኔዎችን፣ ለውጦችንና ትንበያዎችን ለማየት ከላይ አንድ በሽታ ይምረጡ።'):t('Select an area to explore it.','አካባቢን በመምረጥ ዝርዝሩን ይመልከቱ።')}</small>${area.length?btn('up',t('Up one level','ወደ ላይ'),'ArrowLeft','link'):''}</div>
    ${max>0?`<div class="ml-period"><button class="link" id="ml-play" aria-pressed="${playing}">${playText()}</button>
      <input id="ml-slider" type="range" min="0" max="${max}" value="${idx}" aria-label="${t('Dashboard week','የዳሽቦርድ ሳምንት')}" aria-valuetext="${week}"><output for="ml-slider" id="ml-week">${week}</output>
      ${pick('ml-compare',t('Compare with week','ከሌላ ሳምንት ጋር አወዳድር'),[['',t('Compare weeks','ሳምንታትን አወዳድር')],...raw.weeks.filter(w=>w!==week).reverse()],comparison)}</div>`:''}
    <div class="ml-frames ${comparison?'ml-pair':''}">${frames.map((f,i)=>`<section>${comparison?`<h3>${i?t('Selected','የተመረጠ'):t('Comparison','ንጽጽር')} · ${f.date}</h3>`:''}${f.html}</section>`).join('')}</div>
    <div class="legend ml-key">${keys.map(k=>`<span><i style="background:${k.color}"></i>${esc(k.label)}</span>`).join('')}</div>
    <p class="hint ml-note">${unavailable?'<strong>'+t('No eligible values. ','ተገቢ እሴቶች የሉም። ')+'</strong>':''}${esc(sty.note)}</p>
    <div class="ml-actions">${frames.every(f=>f.matched)?`<button class="link" id="ml-svg">${icon('Download')}${t('Save map','ካርታ አስቀምጥ')}</button>`:''}<button class="link" id="ml-csv">${t('Export map CSV','የካርታ CSV አውርድ')}</button></div>
    ${table(frames,sty,title)}${mapCoverage()}`
  }
  function exportCSV(){
    const data=[['Source','Version','Indicator','Parent','Area','Mapped','Week','Measure','Value','Usable','Expected','Details','Population','Population source','Population revision','Definition']]
    for(const f of latest.frames)for(const r of f.rows)data.push([latest.origin,getRevisionKey(),model.meta.name,area.join(' / '),r.name,!!r.mapped,r.date,latest.title,r.value,r.s.valid,r.s.expected,r.detail,r.denominator?.population,r.denominator?.source,mapMetric==='rate'?'P'+populationRevision:'',latest.note])
    save('map-'+mapMetric+'.csv',populationCSV(data))
  }
  function exportSVG(){
    const {frames,keys,title,note,origin}=latest,width=1260
    // Build a self-contained graphic, omitting all interactive hooks and tooltips.
    const svgs=[...document.querySelectorAll('#mapPanel svg.area')].map((s,i)=>{
      const svg=s.cloneNode(true)
      for(const e of svg.querySelectorAll('*'))for(const attr of [...e.attributes])if(attr.name.startsWith('data-')||['role','aria-label','tabindex','focusable'].includes(attr.name))e.removeAttribute(attr.name)
      svg.querySelectorAll('text').forEach(node=>node.removeAttribute('style'))
      const span=width/frames.length
      Object.entries({x:i*span+20,y:155,width:span-40,height:490}).forEach(([k,v])=>svg.setAttribute(k,v))
      return `<text x="${(i+.5)*span}" y="139" text-anchor="middle" font-weight="bold">${frames[i].date}</text>${svg.outerHTML}`
    })
    const legend=keys.map((q,i)=>`<g transform="translate(${36+(i%3)*400} ${670+36*Math.floor(i/3)})"><rect width="26" height="23" fill="${q.color}"/><text x="38" y="19">${esc(q.label)}</text></g>`).join('')
    const wrap=(s,k)=>s.match(new RegExp('.{1,'+k+'}(?:\\s|$)|.{1,'+k+'}','gu'))||[]
    const header=[origin,getRevisionKey(),[...area].join(' / ')||locationName(),t(model.meta.name,model.meta.am)].join(' · ')
    const warning=t('Unavailable areas are grey. Check reporting coverage in the CSV.','መረጃ የሌላቸው አካባቢዎች ግራጫ ናቸው። የሪፖርት ሽፋንን በCSV ይመልከቱ።')
    const lines=[...wrap(header,80),...wrap(note,80),warning]
    const contents=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${780+lines.length*32}" viewBox="0 0 ${width} ${780+lines.length*32}">
      <title>${esc(title+' '+header)}</title><rect width="100%" height="100%" fill="white"/>
      <style>text{font:20px sans-serif;fill:#142f46}.area text{font:bold 25px sans-serif;paint-order:stroke;stroke:white;stroke-width:5px;stroke-linejoin:round}</style>
      <text x="36" y="44">EpiWatch Ethiopia · ${esc(origin)} · ${esc(getRevisionKey())}</text>
      <text x="36" y="90" style="font:bold 32px sans-serif">${esc(title)}</text>
      ${svgs.join('')}${legend}${lines.map((s,i)=>`<text x="36" y="${780+i*32}">${esc(s)}</text>`).join('')}</svg>`
    save('map-'+mapMetric+'.svg',contents,'image/svg+xml;charset=utf-8')
  }
  function playText(){return playing?t('Pause','አቁም'):t('Play','አጫውት')}
  function stop(){
    if(!playing)return
    clearTimeout(timer)
    playing=false
    const b=id('ml-play')
    if(b){b.textContent=playText();b.setAttribute('aria-pressed','false')}
  }
  function reset(){stop();latest=null;mapMetric='completeness';comparison=''}
  function refresh(target){
    stop()
    id('mapPanel').innerHTML=mapPanel()
    persist()
    id(target)?.focus({preventScroll:true})
    EpiWatchAccessibility.refresh(id('mapPanel'))
  }
  function changeWeek(j,target){
    if(view!=='overview'||!raw.weeks[j]||!id('mapPanel'))return stop()
    const y=id('mapPanel').getBoundingClientRect().top
    week=raw.weeks[j]
    if(j===raw.weeks.length-1)stop()
    resetQueue();draw()
    const map=id('mapPanel')
    if(!map||!id(target))return stop()
    id(target).focus({preventScroll:true})
    window.scrollBy({top:map.getBoundingClientRect().top-y,behavior:'instant'})
  }
  function tick(){
    if(!playing||!id('ml-play')||document.hidden||document.activeElement!==id('ml-play'))return stop()
    let next=(raw.weeks.indexOf(week)+1)%raw.weeks.length
    if(raw.weeks[next]===comparison)next++
    if(next>=raw.weeks.length||raw.weeks[next]===week)return stop()
    changeWeek(next,'ml-play')
    if(playing)timer=setTimeout(tick,1400)
  }
  document.addEventListener('visibilitychange',stop)
  window.addEventListener('hashchange',stop)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')stop()})
  document.addEventListener('input',e=>{
    if(e.target.id!=='ml-slider')return
    stop()
    id('ml-week').textContent=raw.weeks[+e.target.value]
    e.target.setAttribute('aria-valuetext',raw.weeks[+e.target.value])
  })
  document.addEventListener('change',e=>{
    if(e.target.id==='ml-slider')changeWeek(+e.target.value,'ml-slider')
    if(e.target.id==='ml-compare'){comparison=e.target.value;refresh('ml-compare')}
  })
  document.addEventListener('click',e=>{
    const b=e.target.closest('#ml-play')
    if(b){
      if(playing)return stop()
      b.focus({preventScroll:true});playing=true;tick();return
    }
    stop()
    const previous=e.target.closest('[data-ml-before]')
    if(previous){
      const row=latest.frames[0]?.rows[Number(previous.dataset.mlBefore)]
      if(row){comparison=week;week=row.date;return moveMap([...area,row.name])}
    }
    if(e.target.closest('#ml-csv'))exportCSV()
    if(e.target.closest('#ml-svg'))exportSVG()
  })
  function route(q){stop();mapMetric=q.get('layer')||'completeness';comparison=raw.weeks.includes(q.get('mapWeek'))?q.get('mapWeek'):''}
  function persistMap(q){
    mapMetric=selected(mapMetric)
    if(comparison===week)comparison=''
    if(mapMetric!=='completeness')q.set('layer',mapMetric)
    if(comparison)q.set('mapWeek',comparison)
  }
  return {render,refresh,reset,route,persist:persistMap}
})()
