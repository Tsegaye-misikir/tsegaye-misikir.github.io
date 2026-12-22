// EpiWatch build: 2026-12-22-r1
// The local classifier chooses a calculation, never a value or a clinical action.
// Its vocabulary and training examples are fixed. Questions do not train it.
const ewAssistant=(()=>{
'use strict'
const examples={
 why:['Why did the reported counts change?','Why did reported cases increase this week?','What caused the decline?','Why are cases up?','Explain the rise in cases','Why did cases fall?','What explains this change?','Root cause analysis','What drove the increase?','Explain the drop in reports','Why did cases go up?','What changed this week?','Why?','የተመዘገበው ቁጥር ለምን ተለወጠ?','የታማሚዎች ቁጥር ለምን ጨመረ?','ለምን ቀነሰ?','ምን ተለወጠ?','የለውጡ ምክንያት ምንድን ነው?'],
 places:['Which areas contributed most?','Which regions contributed most to this change?','Where did the change come from?','Which zones drove the increase?','Which woredas contributed to the decrease?','Which places explain the difference?','የትኞቹ አካባቢዎች ለለውጡ ትልቅ ድርሻ አላቸው?','ለለውጡ ከፍተኛ ድርሻ ያላቸው ክልሎች የትኞቹ ናቸው?'],
 trust:['How reliable is this comparison?','Can I trust this conclusion?','How strong is the evidence?','Is this reliable?','Are the same units reporting?','Do the trends agree?','How confident are we?','What are the limitations?','ይህ ንጽጽር ምን ያህል አስተማማኝ ነው?','መረጃው አስተማማኝ ነው?'],
 priority:['What should I review first?','What should we investigate first?','What needs attention?','Which area is the highest priority?','What should I check next?','Prioritise follow up','Rank investigation priorities','በቅድሚያ ምን ልመርምር?','ቅድሚያ የሚሰጠው ለየትኛው አካባቢ ነው?'],
 missing:['How many reports are still missing?','What is missing?','Show reporting gaps','How many reports are unusable?','Are any reports missing?','What about missing reports?','ስንት ሪፖርቶች አልደረሱም?','የሪፖርት ክፍተት አለ?'],
 brief:['Summarise this investigation','Summarize the evidence','Prepare an Amharic summary of this investigation','Give me an English summary','Give me the weekly brief','Draft a summary','Summarise this week','የሳምንቱን ማጠቃለያ አሳየኝ','በአማርኛ አጠቃልል'],
 nowcast:['Estimate the effect of late reports','Nowcast this week','How much could late reports add?','What is the nowcast?','Estimate reporting delays','Adjust for reporting delays','What was the estimate at the deadline?','What if late reports arrive?','የዘገዩ ሪፖርቶችን ግምት አሳየኝ','የዚህ ሳምንት ግምት ስንት ነው?'],
 scenario:['What if missing reports arrive?','What happens if the missing reports arrive?','What if all reports came in?','What if reporting improves?','What if no reports were missing?','ያልደረሱ ሪፖርቶች ቢደርሱ ምን ይሆናል?'],
 outlook:['What is the outlook?','Explain the selected forecast','How reliable is the forecast?','Which model is selected?','Show the forecast evidence','የትንበያውን ውጤት ግለጽ','የትንበያው ትክክለኛነት ምን ያህል ነው?']
}
const keys=Object.keys(examples)
const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const tokens=s=>s.split(' ').filter(Boolean)
const grams=s=>new Set(tokens(s).flatMap(w=>{
  const p='^'+w+'$'
  return [w,...Array.from({length:p.length-2},(_,i)=>':'+p.slice(i,i+3))]
}))
const samples=keys.flatMap(id=>examples[id].map(e=>({id,words:grams(clean(e))})))
const df=new Map(),vocab=new Set('a an the did is are were be have has this why more fewer there for from in of on to it me us with our by only please and we i about now last compared previous week since between trend changed changes change rising falling increased decreased decline decrease spike jump growth higher lower sharp surge down go dropped going number counts count events cases reported reporting report reports data totals total same most overall loss gain gap sudden findings how could or got leading explain these regions districts zones woredas areas places ለምን ጨመሩ ቀነሱ ታማሚዎች የሕመም ቁጥር በዚህ ሳምንት አሳየኝ ነው'.split(' '))
for(const s of samples)for(const w of s.words){
  df.set(w,1+(df.get(w)||0))
  if(w[0]!==':')vocab.add(w)
}
function vector(words){
 const v=new Map()
 let square=0
 for(const w of words){
   const weight=(w[0]===':'?.58:1)*(1+Math.log((1+samples.length)/(1+(df.get(w)||0))))
   v.set(w,weight); square+=weight*weight
 }
 for(const [w,a] of v)v.set(w,a/Math.sqrt(square))
 return v
}
for(const s of samples)s.v=vector(s.words)
function classify(q){
 const v=vector(grams(q)),scores=new Map()
 for(const {id,v:target} of samples){
   let score=0
   for(const [w,a] of v)score+=a*(target.get(w)||0)
   scores.set(id,Math.max(scores.get(id)||0,score))
 }
 const [[id,best],[,next]]=Array.from(scores).sort((a,b)=>b[1]-a[1])
 // Similarity is a routing heuristic, never a calibrated probability.
 return best>=.39&&best-next>=.055?id:null
}
let context=null,source=null,history=[],current=null,pending=null,staged=null
function reset(){context=null;source=null;history=[];current=null;pending=null}
function identity(){return JSON.stringify([getRevisionKey(),area,condition,week,horizon])}
function refresh(){
 if(source!==raw||context!==identity()){reset();source=raw;context=identity()}
}
function topic(id,am){
 const ex=examples[id]
 return am?ex.find(v=>/[\u1200-\u137f]/.test(v)):ex[0]
}
function chips(ids,am){
 return '<div class="askSamples sa-chips">'+ids.map(id=>{
 const q=topic(id,am)
 return '<button type="button" lang="'+(am?'am':'en')+'" data-ask="'+esc(q)+'">'+esc(q)+'</button>'
 }).join('')+'</div>'
}
function prompts(){return chips(['why','priority','nowcast','brief'],ewIsAm())}
function resolve(input){
 if(input.length>200||/[<>=@#%$\d]/u.test(input))return null
 let spaced=' '+clean(input)+' '
 const extract=options=>{
   const matches=new Set()
   for(const [label,value] of options.filter(([l])=>l).sort((a,b)=>b[0].length-a[0].length)){
     const name=clean(label)
     if(!name)continue
     const re=new RegExp(' (?:'+(/^[\u1200-\u137f]/.test(name)?'[በየከ]?':'')+name+')(?= )','gu')
     spaced=spaced.replace(re,()=>{matches.add(value);return ''})
   }
   return Array.from(matches)
 }
 const names=extract(catalogue.flatMap(c=>[c.name,c.am,...c.aliases].map(name=>[name,c.name])))
 const places=extract([...model.groups.map(g=>g.name),...(area.length?[area.at(-1)]:demo?['Ethiopia']:[])].flatMap(p=>[[p,p],[ref(p===area.at(-1)?area:[...area,p])?.am,p]]))
 if(names.length>1||places.length>1||names.length&&!available.includes(names[0]))return null
 const q=spaced.trim()
 if(!q||tokens(q).some(w=>!vocab.has(w)))return null
 if(/\b(?:last|previous|since|between)\b/.test(q))return null
 const id=classify(q)
 if(!id)return null
 if(/\b(?:regions|zones|woredas|districts)\b/.test(q)&&
    (id!=='places'||tokens(q).some(w=>['regions','zones','woredas','districts'].includes(w)&&!['regions','zones','woredas'].slice(area.length,area.length+1).includes(w==='districts'?'woredas':w))))return null
 // A high similarity alone must never reroute a count, time or place query.
 const intentWord={
   missing:/\b(?:missing|unusable|gaps)\b|ክፍተት|አልደረሱም/,
   why:/\b(?:why|explain|what|cause|drove)\b|ለምን|ምን|ተለወጠ/,
   places:/\b(?:where|contributed|drove|places|areas)\b|ድርሻ/,
   trust:/\b(?:reliable|trust|strong|evidence|same|agree|confident|limitations)\b|አስተማማኝ/,
   priority:/\b(?:first|review|attention|prioritise|priority|priorities|check)\b|በቅድሚያ|ቅድሚያ/,
   brief:/\b(?:summarise|summarize|summary|brief)\b|ማጠቃለያ|አጠቃልል/,
   nowcast:/\b(?:nowcast|deadline|delays|late)\b|የዘገዩ|ግምት/,
   scenario:/\bif\b|ቢደርሱ/,
   outlook:/\b(?:outlook|forecast|model)\b|የትንበያው/
 }
 if(!intentWord[id].test(q))return null
 if(id==='missing'&&(!/\b(?:still|unusable|gaps|what|any)\b|ክፍተት|አልደረሱም/.test(q)||/\b(?:cases|events|counts)\b/.test(q)))return null
 if(id==='why'&&q!=='why'&&!/\b(?:change|changed|increase|increased|rise|drop|spike|jump|up|down|go|fell|fall|decline|decrease|decreased|cause|surge|gain|loss)\b|ለምን|የለውጡ|ተለወጠ/.test(q))return null
 if(id==='nowcast'&&/\bhow many\b/.test(q))return null
 if(id==='outlook'&&/\b(?:next|in|weeks?|tomorrow)\b/.test(q))return null
 const name=names[0]||condition
 if(isDeath(name)&&/\b(?:cases|events)\b/.test(q))return null
 const path=places.length&&places[0]!==area.at(-1)&&!(demo&&places[0]==='Ethiopia')?[...area,places[0]]:area
 return {id,name,path,am:!/\benglish\b/.test(q)&&/[\u1200-\u137f]|\bamharic\b/.test(input.toLowerCase())}
}
function compile(id,am){
 const t=(e,a)=>am?a:e, z=investigate(), x=model.now
 const items=[],add=(k,v)=>items.push([k,v])
 const first=z.weeks.at(-2)||'',indicator=am?model.meta.am:model.meta.name
 const name=a=>am?ref([...area,a.name])?.am||a.name:a.name
 const sourceName=demo?(variedReporting?t('Varied simulation','የተለያዩ ምናባዊ ሪፖርቶች'):t('Simulation','ምናባዊ መረጃ')):t('Local CSV','የአካባቢ CSV')
 const limited=t('This comparison needs usable reports in two weeks. Choose a later week or review missing reports.','ለዚህ ንጽጽር በሁለት ሳምንታት ጥቅም ላይ የሚውሉ ሪፖርቶች ያስፈልጋሉ። ሌላ ሳምንት ይምረጡ።')
 const missing=x.expected-x.received,invalid=x.received-x.valid
 const noMatch=t('No unit had usable counts in both weeks.','በሁለቱም ሳምንታት የሚያገለግል ቁጥር ያቀረበ አካባቢ የለም።')
 const reverse=z.reversed?t('The total and the same reporters moved in opposite directions. ','ጠቅላላ ድምሩና የጋራ ሪፖርት አቅራቢዎች ለውጥ አቅጣጫ ይለያያል። '):''
 let text='',why='',tool='analyze-investigate',link=t('Inspect change','ለውጡን ይመርምሩ'),ok=true
 if(['missing','scenario'].includes(id)){
   add(t('Missing','ያልደረሱ'),n(missing))
   add(t('Received but unusable','የደረሱ ግን የማያገለግሉ'),n(invalid))
   add(t('Usable / expected','የሚያገለግሉ / የሚጠበቁ'),n(x.valid)+' / '+n(x.expected))
   if(id==='missing'){
     text=t('Of '+n(x.expected)+' expected reports, '+n(x.received)+' arrived. '+n(x.received-x.ontime)+' arrived late.','ከ'+n(x.expected)+' የሚጠበቁ ሪፖርቶች '+n(x.received)+' ደርሰዋል። '+n(x.received-x.ontime)+' ዘግይተው ደርሰዋል።')
     tool='quality';link=t('Check reports','ሪፖርቶችን ይፈትሹ')
   }else{
     text=t('If every missing report arrived with a usable count, usable coverage would be '+pct(100*(x.valid+missing)/x.expected)+'. Counts in those reports are unknown. Test assumptions in Scenario Lab.','ሁሉም የጎደሉ ሪፖርቶች በትክክል ቢደርሱ የሚያገለግል ሽፋን '+pct(100*(x.valid+missing)/x.expected)+' ይሆናል። የጎደሉት ቁጥሮች አይታወቁም።')
     tool='analyze-scenario';link=t('Test assumptions','ግምቶቹን ይሞክሩ')
   }
   why=t('Missing = expected − received. Inconsistent counts remain excluded. Late reports count once.','ያልደረሱ = የሚጠበቁ − የደረሱ። ወጥነት የሌላቸው አይካተቱም። የዘገዩ አንድ ጊዜ ይቆጠራሉ።')
 }else if(id==='priority'){
   const list=prBuild().filter(r=>r.status!=='Reviewed')
   for(const r of list.slice(0,3)){
     const kind=t(prKinds[r.kind],['ለውጥ','የመረጃ ጥራት','ትንበያ'][r.kind])
     add((am?ref(r.path)?.am||r.place:r.place)+' · '+kind,n(r.score)+t(' pts',' ነጥብ'))
   }
   ok=!!list.length
   text=ok?t('Start with '+list[0].place+'. '+list[0].task,'በ'+(ref(list[0].path)?.am||list[0].place)+' ይጀምሩ። '+['ለውጡን ያረጋግጡ።','የሪፖርት ክፍተቶችን ያረጋግጡ።','ትንበያውን ይፈትሹ።'][list[0].kind]):t('No outstanding ranked reviews in this selection.','በዚህ ምርጫ ያልተገመገመ ቅድሚያ የለም።')
   why=t('Highest unreviewed scores in Decisions. The points order review tasks and cannot quantify disease risk.','በውሳኔዎች ውስጥ ያልተገመገሙ ከፍተኛ ነጥቦች። ነጥቦቹ የሥራ ቅድሚያ ያሳያሉ። የበሽታ አደጋን አይለኩም።')
   tool='decisions';link=t('Inspect ranking','ደረጃውን ይመልከቱ')
 }else if(id==='nowcast'){
   const r=ewNowcastData()
   ok=r.ok;text=am?r.summaryAm:r.summary
   why=t('Replay the reporting deadline with prior weeks only. The estimate concerns eventual reports. Late counts are never added again to the observed total.','የሪፖርት ጊዜ ገደቡን በቀደሙ ሳምንታት መረጃ እንገምታለን። ዘግይተው የደረሱት ድጋሚ አይደመሩም።')
   tool='analyze-nowcast';link=t('Review delay model','የመዘግየት ሞዴሉን ይፈትሹ')
 }else if(id==='outlook'){
   const r=activeForecast().results[horizon-1]
   ok=!!r?.ok
   if(ok){
     add(t('Projected count','የተተነበየ ቁጥር')+' · '+r.week,n(r.prediction))
     add(t('Indicative range','አመላካች ክልል'),n(r.low)+'–'+n(r.high))
     add(t('Mean absolute error','አማካይ ፍጹም ስህተት'),n(r.mae))
   }
   text=ok?fcModelNames[r.choice][+am]+' · '+(r.beatsNaive?t('Lower historical error than repeating the last count.','ካለፈው ቁጥር ድግግሞሽ ያነሰ የታሪክ ስህተት።'):t('Repeating the last count matched or beat this estimate in historical tests.','ያለፈውን ቁጥር መድገም እኩል ወይም የተሻለ ውጤት አሳይቷል።')):t('Forecast withheld. Check history and reporting coverage.','ትንበያ የለም። ያለፈውን መረጃና ሽፋን ይፈትሹ።')
   why=t('Uses the selected forecast and lead. Historical error does not guarantee future performance.','የተመረጠውን ትንበያና ጊዜ ይጠቀማል። ያለፈ ውጤት ለወደፊት ዋስትና አይሰጥም።')
   tool='forecast';link=t('Compare models','ሞዴሎችን ያነጻጽሩ')
 }else if(id==='places'){
   const ranked=z.areas.filter(a=>a.matched&&a.within).sort((a,b)=>Math.abs(b.within)-Math.abs(a.within)||a.name.localeCompare(b.name))
   ok=z.ok&&!!ranked.length
   if(ok)for(const a of ranked.slice(0,3))add(name(a),ixSigned(a.within))
   text=ok?reverse+t('Largest contributions to the change among the same reporting units. Their combined change across all areas was '+ixSigned(z.within)+'.','በጋራ ሪፖርት አቅራቢዎች ለውጥ ትልቅ ድርሻ ያላቸው አካባቢዎች። የሁሉም አካባቢዎች ድምር ለውጥ '+ixSigned(z.within)+' ነው።'):t('No non-zero matched area changes to rank. Try a wider selection or a later week.','ለደረጃ የሚበቃ የጋራ ለውጥ የለም። ሰፋ ያለ አካባቢ ወይም ቀጣይ ሳምንት ይምረጡ።')
   why=t('Current minus prior counts from the same units. The top three areas are sorted by absolute change, including decreases.','የአሁኑ ሳምንት ቁጥር ሲቀነስ የቀድሞው ሳምንት ቁጥር። በለውጡ መጠን የተደረደሩ ሦስት አካባቢዎች።')
 }else{
   if(z.ok){
     add(t('All usable counts','ጠቅላላ የሚያገለግል ቁጥር'),n(z.prior)+' → '+n(z.current))
     add(t('Same reporters','ተመሳሳይ አቅራቢዎች')+' · '+n(z.matched),z.matched?ixSigned(z.within):'–')
     add(t('Reporting mix','የአቅራቢዎች ለውጥ'),ixSigned(z.mix))
   }
   ok=z.ok
   if(!ok)text=limited
   else if(id==='brief'){
     const b=briefContent(model,am)
     text=b.warn+b.lead+' '+b.next
   }else if(id==='trust'){
     text=reverse+(z.matched?t(n(z.matched)+' units contributed in both weeks. This covers '+pct(100*z.overlap)+' of the larger scheduled roster. Check '+n(missing+invalid)+' missing or unusable reports this week.','በሁለቱም ሳምንታት '+n(z.matched)+' አካባቢዎች ሪፖርት አቀረቡ። ሽፋኑ '+pct(100*z.overlap)+' ነው። '+n(missing+invalid)+' የጎደሉ ወይም የማያገለግሉ ሪፖርቶችን ይፈትሹ።'):noMatch)
   }else{
     const d=ewCauseData()
     text=am?d.summaryAm:d.summary;ok=d.ok
   }
   if(id==='why'||id==='trust'){tool='analyze-causes';link=t('Inspect explanations','ማብራሪያዎቹን ይፈትሹ')}
   why=t('Net change = change within matched units + current-only counts − prior-only counts. This describes reports and cannot establish disease causation.','ጠቅላላ ለውጥ = የጋራ አቅራቢዎች ለውጥ + በአሁኑ ብቻ − በቀድሞው ብቻ የተመዘገቡ ቁጥሮች። የበሽታ ምክንያትን አያረጋግጥም።')
 }
 if(!x.expected){
   ok=false;text=t('No reports scheduled for this selection.','በዚህ ምርጫ የሚጠበቅ ሪፖርት የለም።');items.length=0
 }
 const period=['why','places','trust','brief'].includes(id)&&first?first+' → '+week:week
 return {id,am,ok,title:topic(id,am),text,items,why,tool,link,scope:[sourceName,getRevisionKey(),area.join(' / ')||locationName(am),indicator,period].join(' · ')}
}
function render(r){
 const {id,am,ok,scope,text,items,why,tool,link}=r,t=(en,et)=>am?et:en
 const alternatives={why:['places','trust','brief'],places:['why','trust'],trust:['places','missing'],missing:['scenario','nowcast'],scenario:['nowcast','missing'],priority:['why','places'],brief:['trust','priority'],outlook:['trust','nowcast'],nowcast:['missing','outlook']}
 return '<section class="panel sa-card" lang="'+(am?'am':'en')+'">'+
 '<div class="between"><h2>'+esc(r.title)+'</h2><button class="link" lang="'+(am?'en':'am')+'" data-ask-language="'+(am?'en':'am')+'">'+(am?'English':'አማርኛ')+'</button></div>'+
 '<p class="muted">'+esc(scope)+'</p><p class="sa-lead">'+esc(text)+'</p>'+
 (items.length?'<dl>'+items.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>':'')+
 '<p class="sa-why">'+esc(why)+'</p><div class="sa-bar">'+btn(tool,link,'ArrowRight','link')+
 '<button class="link" data-sa="save">'+t('Export evidence','ማስረጃ አውርድ')+'</button>'+
 (ok&&['why','places','trust','brief','missing'].includes(id)&&condition!==ALL?'<button class="link" data-sa="stage">'+t('Send to weekly review','ለሳምንታዊ ግምገማ አስቀምጥ')+'</button>':'')+
 '</div><hr><h3>'+t('Follow up','ተጨማሪ ጥያቄ')+'</h3>'+chips(alternatives[id],am)+
 '<div class="sa-bar">'+(history.length>1?'<button class="link" data-sa="back">'+t('Previous answer','ያለፈው መልስ')+'</button>':'')+
 '<button class="link" data-sa="clear">'+t('Clear conversation','ውይይቱን አጥፋ')+'</button><small>'+t('Draft for expert review · this tab only','ለባለሙያ ግምገማ የቀረበ ረቂቅ · በዚህ ገጽ ብቻ')+'</small></div></section>'
}
function answer(input,outputAm,choice){
 refresh()
 current=null;pending=null;askAudit=null
 const intent=resolve(input)
 if(!intent){
   const html=askReports(input,outputAm,choice)
   if(askAudit)history=[]
   return html
 }
 const {id,name,path}=intent,am=outputAm??intent.am,t=(en,et)=>am?et:en
 if(name!==condition||path.length!==area.length||name===ALL&&id!=='missing'){
   pending={...intent,am,context}
   const choose=name===ALL&&id!=='missing'
   const place=path.join(' / ')||locationName(am)
   const label=choose?'<label>'+t('Choose one indicator','አንድ አመልካች ይምረጡ')+' <select id="sa-condition" required><option value="">—</option>'+
     available.map(c=>'<option value="'+esc(c)+'">'+esc(am?byCondition.get(c)?.am||c:c)+'</option>').join('')+'</select></label>':esc((am?byCondition.get(name)?.am:'')||name)
   return '<section class="panel sa-gate" lang="'+(am?'am':'en')+'"><h3>'+t('Confirm the scope before continuing','ከመቀጠልዎ በፊት ምርጫውን ያረጋግጡ')+'</h3><p>'+esc(place)+' · '+week+'</p><div class="sa-bar">'+label+'<button class="btn primary" data-sa="apply">'+t('Apply filters and answer','ምርጫውን ተጠቅመህ መልስ')+'</button></div></section>'
 }
 current=compile(id,am)
 if(history.at(-1)?.id===id)history.pop()
 history.push({id,am});history=history.slice(-8)
 return render(current)
}
function note(){
 if(!staged||staged.source!==raw||staged.key!==JSON.stringify([getRevisionKey(),area,condition,model.cutoff])||model.monthly||model.span.length!==1)return ''
 const r=staged.result
 return '<aside class="panel sa-note"><div class="between"><h3>'+ewText('Assistant note for review','የረዳቱ ማስታወሻ ለግምገማ')+'</h3><button class="link" data-sa="remove">'+ewText('Remove','አስወግድ')+'</button></div><p lang="'+(r.am?'am':'en')+'">'+esc(r.text)+'</p><p class="muted">'+esc(r.scope)+'</p><small>'+ewText('Review aid only. This note stays in this tab and is excluded from printed and downloaded bulletins.','ለግምገማ ብቻ። ይህ ማስታወሻ በዚህ ገጽ ብቻ ይቆያል። በሚታተሙና በሚወርዱ ቡለቲኖች አይካተትም።')+'</small></aside>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-sa]')
 if(!b)return
 const cmd=b.dataset.sa
 if(cmd==='remove'){staged=null;draw();return}
 if(!$('#askQuery'))return
 refresh()
 if(cmd==='apply'&&pending&&pending.context===context){
   const sel=$('#sa-condition')
   if(sel&&!sel.reportValidity())return
   const {id,am,path,name}=pending
   area=path.slice();condition=sel?.value||name
   resetQueue();draw()
   $('#askQuery').value=topic(id,am)
   askRun(am)
 }else if(cmd==='clear'){
   reset();resetAsk();$('#askQuery').value='';$('#askResult').innerHTML='';$('#askQuery').focus();return
 }else if(cmd==='back'&&history.length>1){
   history.pop()
   const {id,am}=history.at(-1)
   $('#askQuery').value=topic(id,am);askRun(am)
 }else if(cmd==='save'&&current){
   save('surveillance-review-'+week+'.json',JSON.stringify({status:'For expert review',revision:getRevisionKey(),area,condition,week,answer:current},null,2),'application/json');return
 }else if(cmd==='stage'&&current?.ok){
   staged={source:raw,key:JSON.stringify([getRevisionKey(),area,condition,week]),result:current}
   monthly=false;windowSize=1;lang=current.am?'am':'en';go('bulletins')
   const note=$('.sa-note')
   if(note){note.tabIndex=-1;note.focus()}
   return
 }
 const h=$('.sa-card h2')
 if(h){h.tabIndex=-1;h.focus()}
})
return {answer,reset,prompts,note,active:()=>!!current||!!pending}
})()
