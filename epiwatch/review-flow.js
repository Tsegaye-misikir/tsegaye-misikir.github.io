// EpiWatch build: 2026-12-22-r2
'use strict';

// A revision affects only evidence with an overlapping footprint and time window.
function rvSourceChanged(version,path,indicator,cutoff,lookback=Infinity){
  if(version===getRevisionKey())return false
  const match=/^S(\d+)-R(\d+)$/.exec(version)
  const end=raw.weeks.indexOf(cutoff)
  if(!match||Number(match[1])!==sourceNumber||Number(match[2])<1||Number(match[2])>revisionLog.length+1||end<0||!Array.isArray(path))return true
  return revisionLog.slice(Number(match[2])-1).some(edit=>{
    const age=end-raw.weeks.indexOf(edit.week)
    return age>=0&&age<=lookback&&path.every((x,i)=>!x||x===edit.area[i])&&
      (indicator===ALL?core.includes(edit.condition):edit.condition===indicator)
  })
}
function rvDecisionChanged(t){
  let key
  try{ key=JSON.parse(t.name) }catch{}
  // Ranked evidence uses current outlier flags (8 preceding weeks).
  // The general quality screen also checks 12 weeks of previous flags.
  const id=key?.[4], rank=key?.[0]==='rank'
  const age=rank?(id===0||id===1?8:Infinity):
    (id==='change'||id==='mix'?1:id==='checks'?20:Infinity)
  return rvSourceChanged(t.version,t.area,t.scope,t.week,age)
}
function rvForecastChanged(x){
  return rvSourceChanged(x.source,x.scope,x.indicator,x.origin)
}

// Validate without touching the working copy. Only a freshly previewed edit can be submitted.
let rvPreview=null, rvBulletinLog=[]
function rvReset(){rvPreview=null;rvBulletinLog=[]}
function rvFields(){
  return {status:$('#src-status').value,reason:$('#src-reason').value,
    deaths:$('#src-deaths').value,cases:$('#src-cases')?.value}
}
function rvSignature(){
  return JSON.stringify([rvFields(),getRevisionKey(),area,week,condition,view,monthly,windowSize])
}
function rvPreviewCurrent(){
  return rvPreview?.edit===sourceEdit&&rvPreview.signature===rvSignature()
}
function rvAttachPreview(){
  rvPreview=null
  const form=$('#src-form')
  form.addEventListener('input',rvRefreshPreview)
  form.addEventListener('change',rvRefreshPreview)
  rvRefreshPreview()
}
function rvRefreshPreview(){
  if(rvPreviewCurrent())return
  const apply=$('#rv-apply'),host=$('#rv-impact'),error=$('#src-error')
  rvPreview=null
  apply.disabled=true
  error.textContent=''
  if(!$('#src-reason').value){
    host.textContent=ewText('Choose a reason to preview the impact before applying.','ማስተካከያው ምን እንደሚቀይር ለማየት ምክንያት ይምረጡ።')
    return
  }
  try{
    const change=proposedCorrection(sourceEdit,rvFields())
    const {before,after}=rvProject(change)
    host.innerHTML=rvImpact(change,before,after)
    rvPreview={edit:sourceEdit,signature:rvSignature()}
    apply.disabled=false
  }catch(e){
    host.textContent=''
    error.textContent=e.message
  }
}

// Isolate the edited unit’s series. The same outlier rule and model are used on
// detached records. A gap outside an imported roster never adds an expected row.
function rvProject({r,next}){
  const key=flowTeam(r),cache=new Map(),indicator=r.condition
  function original(w){
    if(!cache.has(w))cache.set(w,rowsOf(w,[indicator]))
    return cache.get(w)
  }
  const i=raw.weeks.indexOf(r.week),last=raw.weeks.indexOf(model.cutoff)
  if(i<0||i>last)throw Error(ewText('Reopen this report in its reporting week.','ይህን ሪፖርት በተመዘገበበት ሳምንት እንደገና ይክፈቱ።'))
  const weeks=raw.weeks.slice(Math.max(0,i-8),Math.min(i+9,last+1)),offset=weeks.indexOf(r.week)
  const rows=weeks.map(w=>{
    const row=original(w).find(z=>flowTeam(z)===key)
    return row?{...row,flags:row.flags.slice()}:{week:w,flags:[],cases:null,deaths:null,status:'Missing',outside:true}
  })
  if(rows[offset].outside)throw Error(ewText('Report outside this scope.','ሪፖርቱ ከተመረጠው ክልል ውጭ ነው።'))
  Engine.revise({weeks,rows},rows[offset],{...next,id:r.id,flags:next.flags.slice()})
  const edits=new Map(rows.slice(offset).map(row=>[row.week,row]))
  const updated=w=>!edits.has(w)?original(w):original(w).map(z=>flowTeam(z)===key?edits.get(w):z)
  function projection(reader){
    function read(span,brief=false){
      const slice=span.flatMap(w=>reader(w)),now=Engine.stats(slice)
      if(brief)return {now}
      const field=fields[area.length]
      const groups=field?[...group(slice,field)].map(([name,list])=>({name,...Engine.stats(list)})):[]
      const totals=Object.fromEntries(flags.map(k=>[k,0]))
      for(const row of slice)for(const f of row.flags)totals[f]++
      return {now,groups,flags:totals}
    }
    return compute({reader,read,indicator})
  }
  return {before:projection(original),after:projection(updated)}
}
function rvImpact({r,next},before,after){
  const t=ewText
  const a=draftInputs(before),b=draftInputs(after)
  const get=(x,l,k)=>x[l].find(y=>y.key===k)
  const signature=(x,k)=>JSON.stringify([get(x,'en',k),get(x,'am',k),x.deps[k]])
  const changed=[...new Set([...a.en,...b.en].map(o=>o.key))].filter(k=>signature(a,k)!==signature(b,k))
  function row(label,x,y){
    return '<tr><th scope="row">'+esc(label)+'</th><td>'+esc(x)+'</td><td'+(x!==y?' class="rv-delta"':'')+'>'+esc(y)+'</td></tr>'
  }
  const prior=t('Before','በፊት'),proposed=t('Proposed','ከለውጥ በኋላ')
  const prediction=m=>m.forecast.results[0]?.ok?n(m.forecast.results[0].prediction):'–'
  const count=m=>n(m.history.find(x=>x.week===r.week)?.cases)
  const status={'On time':t('On time','በወቅቱ'),Late:t('Late','ዘግይቶ'),Missing:t('Missing','ያልደረሰ')}
  const unit=q=>(status[q.status]||q.status)+' · '+n(q.cases)
  const p=before.now,q=after.now
  function compare(k){
    const item=get(b,'en',k)||get(a,'en',k),am=get(b,'am',k)||get(a,'am',k)
    const entry=(x,l,label)=>{
      const v=get(x,l,k)
      return '<p><b>'+esc(label)+'</b> · <span lang="'+l+'">'+(v?esc(v.text)+'<small>'+esc(v.evidence)+'</small>':'–')+'</span></p>'
    }
    return '<details><summary>'+esc(t(item.title,am?.title||item.title))+'</summary>'+
      ['en','am'].map(l=>entry(a,l,prior)+entry(b,l,proposed)).join('')+'</details>'
  }
  return `<section class="rv-preview">
    <h3>${t('Correction impact preview','የማስተካከያው ተፅዕኖ ቅድመ እይታ')}</h3>
    <p>${esc(after.place)} · ${esc(t(after.meta.name,after.meta.am))} · ${esc(after.period)}</p>
    <small>${t('Source reference','የሪፖርቱ መለያ')} · ${esc(rvReference(fields.map(k=>r[k]),r.condition,r.week))}</small>
    <table><thead><tr><th scope="col">${t('Measure','መለኪያ')}</th><th scope="col">${prior}</th><th scope="col">${proposed}</th></tr></thead><tbody>
    ${row(t('Source report','ዋና ሪፖርት'),unit(r),unit(next))}
    ${after.span.length>1||r.week!==after.cutoff?row(r.week,count(before),count(after)):''}
    ${row(t('Period total','የጊዜው ድምር'),n(p.cases),n(q.cases))}
    ${after.singleDeath?'':row(t('Deaths','ሞት'),n(p.deaths),n(q.deaths))}
    ${row(t('Usable reports','ጠቃሚ ሪፖርቶች'),n(p.valid),n(q.valid))}
    ${row(t('Completeness','ምሉዕነት'),pct(p.completeness),pct(q.completeness))}
    ${row(t('Timeliness','ወቅታዊነት'),pct(p.timeliness),pct(q.timeliness))}
    ${row(t('Change, all reporters','የሁሉም ሪፖርቶች ለውጥ'),matchRate(before.match?.allPct),matchRate(after.match?.allPct))}
    ${row(t('Change, same reporters','የተመሳሳይ ሪፖርት አቅራቢዎች ለውጥ'),matchRate(before.match?.matchedPct),matchRate(after.match?.matchedPct))}
    ${row(t('Next week · Ridge','ቀጣይ ሳምንት · Ridge'),prediction(before),prediction(after))}
    </tbody></table>
    <small>${t('A dash means unavailable. Counts are rounded. The working copy is unchanged.','ሰረዝ መረጃ አለመኖሩን ያሳያል። ቁጥሮች ተጠጋግተዋል። የሥራ ቅጂው አልተቀየረም።')}</small>
    <h4>${t('Sections to recheck in both languages','በሁለቱም ቋንቋዎች እንደገና የሚገመገሙ ክፍሎች')} · ${changed.length}</h4>
    <small>${t('Open a section to compare drafts. An input may change even when the rounded text stays the same.','ረቂቆቹን ለማነጻጸር ክፍል ይክፈቱ። የተጠጋጋው ቁጥር ባይቀየርም ግብዓቱ ሊለወጥ ይችላል።')}</small>
    ${changed.map(compare).join('')}
  </section>`
}

// Scope references identify a reporting thread in this working copy. They remain
// stable across revisions and are for navigation, never authorization.
function rvReference(path,indicator,period){
  let code=2166136261
  for(const c of JSON.stringify([path,indicator,period])){
    code=Math.imul(code^c.charCodeAt(0),16777619)
  }
  return 'EW-S'+sourceNumber+'-'+period.replace('-','')+'-'+(code>>>0).toString(36).toUpperCase().padStart(7,'0')
}
function rvBulletinEvent(language,key,action){
  const part=activeDraft?.sections.find(x=>x.key===key)
  rvBulletinLog.push({at:new Date().toISOString(),version:getRevisionKey(),week:model.cutoff,area:area.slice(),
    indicator:condition,language,key,action,period:model.period,title:part?.[language]?.title||key})
}
function rvTimelineButton(){
  return '<button type="button" class="btn rv-open" data-rv-open>'+icon('Clock3')+
    ewText('Investigation timeline','የምርመራ ታሪክ')+'</button>'
}
function rvEventTypes(){
  const t=ewText
  return {decision:t('Decision','ውሳኔ'),quality:t('Quality follow-up','የጥራት ክትትል'),correction:t('Correction','ማስተካከያ'),
    draft:t('Bulletin review','የሪፖርት ግምገማ'),forecast:t('Forecast review','የትንበያ ግምገማ')}
}
function rvEvents(){
  flowSync()
  const t=ewText,entries=[]
  const add=(type,at,version,period,path,indicator,title,items)=>{
    const ref=rvReference(path,indicator,period)
    entries.push({ref,type,at,version,week:period,area:path,indicator,title,detail:items.filter(Boolean).join(' · ')})
  }
  for(const x of dcHistory){
    add('decision',x.at,x.version,x.week,x.area,x.c,x.title,[x.state,x.owner,x.due,x.reason,x.ack&&t('Receipt verified','ደረሰኝ ተረጋግጧል'),x.description])
  }
  for(const x of revisionLog){
    const diff=x.priorStatus?[x.priorStatus,n(x.priorCount),'→',x.revisedStatus,n(x.revisedCount)].join(' '):''
    add('correction',x.at,x.version,x.week,x.area,x.condition,x.reason,[x.previous+' → '+x.version,diff])
  }
  for(const x of flowLedger.values()){
    for(const line of x.log){
      const [at,version,action,...detail]=line.split(' · ')
      add('quality',at,version,x.week,[x.region,x.zone,x.woreda],x.condition,action,detail)
    }
  }
  for(const x of fcRecords){
    add('forecast',x.at,x.source,x.origin,x.scope.filter(Boolean),x.indicator,x.decision,
      [x.target,typeof fcChoiceName==='function'?fcChoiceName(x.choice):x.method,
      typeof fcMotiveName==='function'?fcMotiveName(x.motive):null,x.owner,x.due,x.reason,x.outcome,x.confirmed&&t('Confirmed','ተረጋግጧል')])
  }
  const terms={checked:t('Checked','ተገምግሟል'),reopened:t('Reopened','እንደገና ተከፍቷል'),withdrawn:t('Withdrawn','ተወግዷል')}
  for(const x of rvBulletinLog){
    add('draft',x.at,x.version,x.week,x.area,x.indicator,terms[x.action],[x.period,x.language==='am'?'አማርኛ':'English',x.title])
  }
  return entries.sort((a,b)=>b.at.localeCompare(a.at))
}
function rvTimeline(){
  const t=ewText, types=rvEventTypes(), cutoff=model.cutoff,events=rvEvents()
  const reference=rvReference(area,condition,cutoff)
  const source=demo?(variedReporting?t('Varied simulation','የተለያየ ማሳያ'):t('Simulation','ማሳያ')):t('Local CSV','የአካባቢ CSV')
  const here=[locationName(),condition,cutoff].join(' · ')
  const title=t('Investigation timeline','የምርመራ ታሪክ')
  modal(title,`<div class="rv-timeline">
    <p><b>${esc(reference)}</b><br>${esc(here)}<br>${source} · ${getRevisionKey()}</p>
    <p class="hint">${t('Newest first, UTC. This local history includes activity in the selected area and its subareas. Bulletin checks last only in this tab.','የቅርብ ጊዜ ክስተቶች መጀመሪያ ይታያሉ (UTC)። ክትትሉ የተመረጠውን አካባቢና ንዑስ አካባቢዎቹን ያካትታል። የሪፖርት ግምገማው በዚህ ገጽ ላይ ብቻ ይቆያል።')}</p>
    <div class="rv-filters">
    ${pick('rv-scope',t('Timeline scope','ወሰን'),[['here',t('Through ','እስከ ')+cutoff],['week',t('Selected week','የተመረጠ ሳምንት')],['all',t('Entire working copy','ሙሉ የሥራ ቅጂ')]],'here')}
    ${pick('rv-type',t('Event type','የክስተት ዓይነት'),[['all',t('All event types','ሁሉም ክስተቶች')],...Object.entries(types)],'all')}
    <label>${t('Search by reference, area or role','በመለያ፣ በአካባቢ ወይም በሚና ይፈልጉ')}<input id="rv-search" type="search" maxlength="150"></label>
    </div>
    <div class="between"><span id="rv-total" role="status"></span><button id="rv-save" class="link" type="button">${t('Export filtered history','የተጣራ ታሪክ ያውርዱ')} · JSON</button></div>
    <ol id="rv-events"></ol><button type="button" id="rv-more" class="btn">${t('Show more','ተጨማሪ ያሳዩ')}</button>
    </div>`)
  let filtered=[],limit=20
  function update(){
    const scope=$('#rv-scope').value,kind=$('#rv-type').value,q=$('#rv-search').value.trim().toLowerCase()
    filtered=events.filter(e=>{
      if(scope!=='all'){
        if((scope==='week'?e.week!==cutoff:e.week>cutoff)||!area.every((a,i)=>e.area[i]===a))return false
        if(condition!==ALL&&e.indicator!==condition)return false
      }
      return (kind==='all'||kind===e.type)&&(!q||[e.ref,e.title,e.detail,e.week,e.indicator,...e.area].join(' ').toLowerCase().includes(q))
    })
    $('#rv-total').textContent=t('Events','ክስተቶች')+' · '+n(filtered.length)
    $('#rv-save').disabled=!filtered.length
    $('#rv-more').hidden=filtered.length<=limit
    $('#rv-events').innerHTML=filtered.slice(0,limit).map(e=>`<li data-event="${e.type}">
      <small>${esc(String(e.at).slice(0,19).replace('T',' '))} · ${esc(e.version)} · ${esc(e.ref)}</small>
      <b>${types[e.type]} · ${esc(e.title)}</b>
      <span>${esc([e.week,...e.area,e.indicator].join(' / '))}</span>
      <p>${esc(e.detail)}</p></li>`).join('')||
      '<li>'+t('No matching events. Review a bulletin or save a follow-up to start this history.','ምንም ክስተት የለም። ታሪኩን ለመጀመር ሪፖርት ይገምግሙ ወይም ክትትል ያስቀምጡ።')+'</li>'
  }
  for(const x of ['#rv-search','#rv-type','#rv-scope'])$(x).addEventListener('input',()=>{limit=20;update()})
  $('#rv-more').onclick=()=>{limit+=20;update()}
  $('#rv-save').onclick=()=>save('timeline-'+reference+'.json',JSON.stringify({source,version:getRevisionKey(),reference,
    context:here,scope:$('#rv-scope').value,type:$('#rv-type').value,events:filtered},null,2),'application/json')
  update()
}
document.addEventListener('click',e=>{if(e.target.closest('[data-rv-open]'))rvTimeline()})
