// EpiWatch build: 2026-12-22-r1
// Each unit contributes at most once to the accounting identity. Sensitivity
// checks are independent subsets of matched reporters, never additional terms.
const ewCauses = (() => {
  'use strict'
  const reasons = {
    matched: [
      ['Same reporters','ተመሳሳይ ሪፖርት አቅራቢዎች'],
      ['Both weeks have usable counts. Changes in timing or record quality can still affect the comparison.','በሁለቱም ሳምንታት የሚያገለግል ቁጥር አለ። የሪፖርት ጊዜ ወይም ጥራት መለወጥ ንጽጽሩን ሊያዛባ ይችላል።'],
      ['Check the largest changes against local registers and the sensitivity checks below.','ትልቅ ለውጥ ያሳዩ ቁጥሮችን ከአካባቢው መዝገብ እና ከታች ካሉት ፍተሻዎች ጋር ያነጻጽሩ።']
    ],
    missing: [
      ['Changes in missing reports','የጎደሉ ሪፖርቶች ለውጥ'],
      ['These units reported in just one week. Only their submitted counts enter the calculation. Missing values remain unknown.','በአንዱ ሳምንት ሪፖርት አልደረሰም። የሌላው ሳምንት ቁጥር በድምሩ ላይ ያለውን ተጽዕኖ ያሳያል። የጎደለው ቁጥር አይታወቅም።'],
      ['Confirm receipt with the reporting units and check for pending submissions.','ሪፖርቶቹ መድረሳቸውን ከአቅራቢዎቹ ጋር ያረጋግጡ። በመጠባበቅ ላይ ያሉ ሪፖርቶችን ይፈትሹ።']
    ],
    invalid: [
      ['Changes in excluded counts','ከድምሩ የቀሩ ቁጥሮች ለውጥ'],
      ['Inconsistent submissions were excluded in one week. A correction could change this contribution.','በአንዱ ሳምንት የደረሰ ቁጥር ከድምሩ ቀርቷል። ማስተካከያ ይህን ልዩነት ሊለውጥ ይችላል።'],
      ['Reconcile conflicting entries and check totals against the source.','የሚጋጩ መዝገቦችን ያስተካክሉ፤ ድምሩን ከምንጩ ጋር ያነጻጽሩ።']
    ],
    schedule: [
      ['Reporting schedule','የሪፖርት መርሐ ግብር'],
      ['The unit was scheduled in one week only. A change in the roster can alter totals.','አቅራቢው በአንድ ሳምንት ብቻ ሪፖርት እንዲያቀርብ ተመድቧል። የዝርዝሩ ለውጥ ድምሩን ሊቀይር ይችላል።'],
      ['Verify unit identifiers, start and end dates and the expected reporting roster.','የአቅራቢዎችን መለያ፣ የመጀመሪያና የማብቂያ ቀን እና የሚጠበቀውን ዝርዝር ያረጋግጡ።']
    ]
  }
  const checks = {
    ontime:['Only on time in both weeks','በሁለቱም ሳምንታት በወቅቱ የደረሱ'],
    screened:['Exclude outlier or duplicate flags in either week','በማናቸውም ሳምንት ያልተለመደ ወይም የተደገመ ተብለው የተለዩትን በማስወገድ'],
    other:['Omit the unit with the largest absolute change','ከፍተኛውን ልዩነት ያሳየውን አቅራቢ በማስወገድ']
  }
  const measure = () => ({units:0,before:0,after:0})
  function add(g,a,b) {
    g.units++
    if (a) g.before+=a.cases
    if (b) g.after+=b.cases
  }
  function calculate(m) {
    const base = {method:'weekly-components-v1',source:demo?variedReporting?'Simulated (varied)':'Simulated':'Local CSV',
      revision:getRevisionKey(),scope:m.scope.slice(),condition:m.condition,week:m.cutoff}
    const hold=(summary,summaryAm)=>({...base,ok:false,summary,summaryAm,driver:null,parts:[],checks:[]})
    if (m.condition===ALL) return hold('Choose one indicator to compare reported counts.','የተዘገቡ ቁጥሮችን ለማነጻጸር አንድ አመልካች ይምረጡ።')
    const x=investigate(m)
    const prior=x.weeks.at(-2), now=m.cutoff
    if (!prior) return hold('Select a later week to compare consecutive weeks.','ተከታታይ ሳምንታትን ለማነጻጸር ቀጣይ ሳምንት ይምረጡ።')
    base.previousWeek=prior
    if (!x.ok) {
      const absent=[!x.priorValid&&prior,!x.valid&&now].filter(Boolean).join(' · ')
      return hold('No usable count for '+absent+'. Check the source reports.',absent+' የሚያገለግል ቁጥር የለውም። የምንጭ ሪፖርቶችን ይመልከቱ።')
    }
    const get=w=>rowsOf(w,[m.condition],r=>m.scope.every((name,i)=>r[fields[i]]===name))
    const older=new Map(get(prior).map(r=>[ixKey(r),r]))
    const groups=Object.fromEntries(Object.keys(reasons).map(key=>[key,{key,...measure(),priorOnly:0,currentOnly:0}]))
    const ontime=measure(), screened=measure()
    const flagged=r=>r.flags.some(f=>f==='Outlier'||f==='Duplicate')
    const status=r=>!r?'schedule':r.status==='Missing'?'missing':'invalid'
    let largest=null, skipped=0
    function pair(a,b) {
      const earlier=Number.isFinite(a?.cases), later=Number.isFinite(b?.cases)
      if (!earlier&&!later) {skipped++;return}
      if (!earlier||!later) {
        const g=groups[status(earlier?b:a)]
        add(g,earlier?a:null,later?b:null)
        g[earlier?'priorOnly':'currentOnly']++
        return
      }
      add(groups.matched,a,b)
      if (a.status==='On time'&&b.status==='On time') add(ontime,a,b)
      if (!flagged(a)&&!flagged(b)) add(screened,a,b)
      const abs=Math.abs(b.cases-a.cases)
      // A tie is broken by the full geographic identifier, never by upload order.
      if (!largest || abs>largest.abs || (abs===largest.abs&&unitKey(b)<largest.key))
        largest={abs,key:unitKey(b),before:a.cases,after:b.cases}
    }
    for (const b of get(now)) {const key=ixKey(b);pair(older.get(key),b);older.delete(key)}
    for (const a of older.values()) pair(a,null)
    const parts=Object.values(groups).map(g=>({...g,delta:g.after-g.before}))
      .sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))
    if (parts.reduce((v,g)=>v+g.before,0)!==x.prior || parts.reduce((v,g)=>v+g.after,0)!==x.current ||
        groups.matched.units!==x.matched || groups.matched.after-groups.matched.before!==x.within)
      return hold('Components do not reconcile. Check the reporting roster.','ድምሮቹ አይጣጣሙም። የሪፖርት አቅራቢዎችን ዝርዝር ይፈትሹ።')
    const other={units:Math.max(0,x.matched-1),before:x.before-(largest?.before??0),after:x.after-(largest?.after??0)}
    const tests=Object.entries({ontime,screened,other}).map(([key,g])=>{
      const delta=g.units?g.after-g.before:null
      const result=!g.units?'insufficient':g.units===x.matched?'unchanged-set':Math.sign(delta)===Math.sign(x.within)?'same':delta*x.within<0?'reversed':delta?'emerged':'flat'
      return {key,...g,delta,result}
    })
    const leaders=parts.filter(g=>g.delta&&Math.abs(g.delta)===Math.abs(parts[0].delta))
    const driver=leaders.length===1?leaders[0].key:null
    function describe(am) {
      const t=(a,b)=>am?b:a
      const total=t('Reported change','የተዘገበው ለውጥ')+' '+ixSigned(x.net)+'. '
      const top=leaders.length?(driver?t('Largest component','ከፍተኛው ድርሻ'):t('Tied components','እኩል ድርሻ ያላቸው'))+' · '+
        leaders.map(g=>t(...reasons[g.key][0])+' '+ixSigned(g.delta)).join(' / ')+'. ':t('All four net contributions are zero. ','አራቱም የተጣሩ ድርሻዎች ዜሮ ናቸው። ')
      const warning=!x.matched?t('No reporting unit had usable counts in both weeks.','በሁለቱም ሳምንታት የሚያገለግል ቁጥር ያቀረበ አካል የለም።'):
        x.reversed?t('The direction reverses among the same reporters.','ተመሳሳይ አቅራቢዎችን ብቻ ስናይ አቅጣጫው ይቀየራል።'):
        t('These figures cannot establish a disease cause.','እነዚህ ቁጥሮች የበሽታ መንስኤን አያረጋግጡም።')
      return total+top+warning
    }
    return {...base,ok:true,summary:describe(false),summaryAm:describe(true),driver,parts,checks:tests,
      previous:x.prior,current:x.current,net:x.net,matched:x.matched,within:x.matched?x.within:null,reversed:x.reversed,
      omittedUnit:largest?.key.split('\u001f')??null,skipped,
      limitation:'Contributions to reported totals only. Missing or excluded counts remain unknown. Subset checks overlap. Review before use.'}
  }
  function viewPanel() {
    const t=ewText, am=ewIsAm(), d=calculate(model)
    const lead='<div class="between"><div><h2>'+t('Root Cause Analysis','የለውጥ መንስኤዎች ትንተና')+'</h2><p class="muted">'+
      esc([am?model.meta.am:model.meta.name,locationName(am),[d.previousWeek,d.week].filter(Boolean).join(' → '),d.revision].join(' · '))+
      '</p></div>'+(d.ok?'<button class="btn" data-rc-export>'+icon('Download')+t('Export evidence','መረጃ ያውርዱ')+'</button>':'')+'</div>'+
      '<p class="rc-lead">'+esc(am?d.summaryAm:d.summary)+'</p>'
    if (!d.ok) return '<section class="panel rc-panel rc-hold">'+lead+'</section>'
    const limit=Math.max(1,Math.abs(d.parts[0].delta))
    const rows=d.parts.map((g,i)=>{
      const labels=reasons[g.key], w=50*Math.abs(g.delta)/limit
      const units=g.key==='matched'?n(g.units)+' '+t('matched units','ተመሳሳይ አቅራቢዎች'):
        n(g.currentOnly)+' '+t('current only','የዚህ ሳምንት ብቻ')+' · '+n(g.priorOnly)+' '+t('previous only','የባለፈው ሳምንት ብቻ')
      const bar='<span class="rc-bar" aria-hidden="true"><i style="width:'+w+'%;'+(g.delta<0?'right:50%;background:var(--blue)':'left:50%')+'"></i></span>'
      const values=g.key==='matched'?n(g.before)+' → '+n(g.after):
        t('Current only','የዚህ ሳምንት ብቻ')+' '+n(g.after)+' − '+t('previous only','የባለፈው ሳምንት ብቻ')+' '+n(g.before)
      return '<details id="rc-'+g.key+'" '+(!i&&g.units?'open':'')+'><summary><span class="rc-item"><span>'+t(...labels[0])+'<small>'+units+'</small></span>'+bar+
        '<b>'+ixSigned(g.delta)+'</b></span></summary><div class="rc-reason">'+(g.units?
        '<p><b>'+values+'</b> · '+t(...labels[1])+'</p><p><b>'+t('Next check','ቀጣይ ፍተሻ')+'</b> · '+t(...labels[2])+'</p>':
        t('No contributing units in this group.','በዚህ ምድብ የተካተተ አቅራቢ የለም።'))+'</div></details>'
    }).join('')
    const statuses={
      insufficient:['No units remain','ምንም አቅራቢ አልቀረም'],
      'unchanged-set':['No units excluded','ከንጽጽሩ የወጣ አቅራቢ የለም'],
      same:[d.within?'Same direction':'Still flat',d.within?'ተመሳሳይ አቅጣጫ':'አሁንም ለውጥ የለም'],
      reversed:['Direction reverses','አቅጣጫው ይገለበጣል'],
      flat:['Change disappears','ለውጡ ይጠፋል'],
      emerged:['Change appears','ለውጥ ይታያል']
    }
    const sensitivity=d.matched?'<p class="muted">'+t('Same reporters','ተመሳሳይ አቅራቢዎች')+' · <b>'+ixSigned(d.within)+'</b> · '+n(d.matched)+' '+t('units','አቅራቢዎች')+'</p>'+
      d.checks.map(c=>'<div class="rc-check"><div>'+t(...checks[c.key])+'<small>'+n(c.units)+' / '+n(d.matched)+' · <b class="rc-'+c.result+'">'+t(...statuses[c.result])+'</b></small></div><strong>'+ixSigned(c.delta)+'</strong></div>').join('')+
      '<p class="hint">'+t('Omitted in the last check','በመጨረሻው ፍተሻ የወጣው')+' · '+esc(d.omittedUnit.join(' / '))+'</p>'+
      '<p class="hint">'+t('Each check starts from the same matched group. Smaller groups can change the result. Flags need verification.','እያንዳንዱ ፍተሻ ከተመሳሳይ ቡድን ይጀምራል። አነስተኛ ቡድኖች ውጤቱን ሊቀይሩ ይችላሉ። ምልክቶችን ያረጋግጡ።')+'</p>':
      '<p class="muted">'+t('No overlap. Check the reporting roster before interpreting the change.','የጋራ አቅራቢ የለም። ለውጡን ከመተርጎምዎ በፊት ዝርዝሩን ይፈትሹ።')+'</p>'
    return '<div class="rc-layout" lang="'+(am?'am':'en')+'"><section class="panel rc-panel rc-intro">'+lead+'<p class="hint">'+
      t('This analysis explains reported totals only. A change in counts cannot confirm an outbreak. Review the evidence before drawing conclusions.','ትንተናው የተዘገቡትን ድምሮች ብቻ ያብራራል። የቁጥር ለውጥ ብቻውን ወረርሽኝ አያረጋግጥም። ከመደምደምዎ በፊት ማስረጃውን ይገምግሙ።')+'</p></section>'+
      '<section class="panel rc-panel"><h3>'+t('What changed the total?','ድምሩን የቀየረው ምንድን ነው?')+'</h3><p class="muted">'+
      t('Select a contribution to check the evidence. Ranked by absolute change.','ማስረጃውን ለማየት አንድ ድርሻ ይምረጡ። በለውጥ መጠን ተደርድረዋል።')+'</p>'+rows+
      '<div class="rc-sum"><span>'+t('Usable totals','የሚያገለግሉ ድምሮች')+' · '+n(d.previous)+' → '+n(d.current)+'</span><b>'+ixSigned(d.net)+'</b></div><p class="hint">'+
      t('Each unit appears in one group. Only usable counts enter the sums. Units without usable counts in either week','እያንዳንዱ አቅራቢ በአንድ ቡድን ብቻ ይካተታል። የሚያገለግሉ ቁጥሮች ብቻ ይደመራሉ። በሁለቱም ሳምንታት የሚያገለግል ቁጥር የሌላቸው')+' · '+n(d.skipped)+'</p></section>'+
      '<section class="panel rc-panel"><h3>'+t('Does the change hold up?','ለውጡ በድጋሚ ሲፈተሽ ይታያል?')+'</h3>'+sensitivity+
      '<div class="row">'+btn('analyze-investigate',t('Investigate','ይመርምሩ'),'Search','link')+btn('quality',t('Data quality','የመረጃ ጥራት'),'ClipboardCheck','link')+'</div></section></div>'
  }
  document.addEventListener('click',e=>{
    if (!e.target.closest('[data-rc-export]')||view!=='intelligence'||intel!=='causes') return
    const d=calculate(model)
    if (d.ok) save('root-cause-analysis.json',JSON.stringify({...d,reasons,checkDefinitions:checks},null,2),'application/json')
  })
  return {calculate,viewPanel}
})()
function ewCauseData(m=model){return ewCauses.calculate(m)}
function ewCauseView(){return ewCauses.viewPanel()}
