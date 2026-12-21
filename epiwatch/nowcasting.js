// EpiWatch build: 2026-12-21-r4
// Aggregate delay replay. Separate deadline inputs from follow-up outcomes.
const EpiWatchNowcast = (() => {
  'use strict'
  const DAY = 86400000
  const messages = {
    scope: ['Choose one indicator and week.', 'አንድ አመልካችና ሳምንት ይምረጡ።'],
    empty: ['No scheduled reports in this selection.', 'በዚህ ምርጫ የሚጠበቅ ሪፖርት የለም።'],
    dates: ['Check missing deadlines and any changed statuses against the receipt timestamps. Supply a deadline for each scheduled report.', 'የጎደሉ የጊዜ ገደቦችንና የተለወጡ ሁኔታዎችን ከመድረሻ ጊዜው ጋር ያረጋግጡ። ለእያንዳንዱ ሪፖርት የጊዜ ገደብ ያስገቡ።'],
    coverage: ['Need at least five usable reports by the deadline covering at least half the schedule.', 'በጊዜው የደረሱ ለጥቅም የሚውሉ ሪፖርቶች ቢያንስ አምስትና ከሚጠበቁት ግማሽ መሆን አለባቸው።'],
    complete: ['All scheduled reports arrived on time. No delay adjustment is needed.', 'ሁሉም ሪፖርቶች በጊዜያቸው ደርሰዋል። የመዘግየት ማስተካከያ አያስፈልግም።'],
    history: ['Too few comparable weeks or usable late reports. Try a broader area or later week.', 'ተነጻጻሪ ሳምንታት ወይም ለጥቅም የሚውሉ የዘገዩ ሪፖርቶች አነስተኛ ናቸው። ሰፊ አካባቢ ወይም ቀጣይ ሳምንት ይምረጡ።'],
    tests: ['Fewer than eight earlier replays support an error range. Choose a later week or larger area.', 'የስህተት ክልል ለመገመት ቢያንስ ስምንት የቀድሞ ሙከራዎች ያስፈልጋሉ። ቀጣይ ሳምንት ወይም ሰፊ አካባቢ ይምረጡ።']
  }
  function period(m,w,timed){
    const rows=rowsOf(w,[m.condition],p=>m.scope.every((v,i)=>p[fields[i]]===v))
    const inputs={week:w,due:rows.length,usable:0,pending:0,excluded:0,observed:null,dated:true,first:null,last:null}
    const outcome={late:0,added:0,total:null}
    for(const r of rows){
      let early=r.status==='On time', later=r.status==='Late'
      if(timed){
        const stamp=raw.receipts.get([unitKey(r),r.condition,w].join('\u001f'))
        const deadline=Date.parse(stamp?.deadline), receipt=Date.parse(stamp?.received_at)
        const status=!Number.isFinite(receipt)?'Missing':receipt<=deadline?'On time':'Late'
        if(!Number.isFinite(deadline)||r.status!==status)inputs.dated=false
        else{
          inputs.first=Math.min(inputs.first??deadline,deadline)
          inputs.last=Math.max(inputs.last??deadline,deadline)
          later=receipt>deadline&&receipt<=deadline+7*DAY
        }
      }
      if(early){
        if(Number.isFinite(r.cases)){
          inputs.usable++
          inputs.observed=(inputs.observed??0)+r.cases
        }else inputs.excluded++
      }else{
        inputs.pending++
        if(later&&Number.isFinite(r.cases)){
          outcome.late++
          outcome.added+=r.cases
        }
      }
    }
    if(!inputs.dated){outcome.late=null;outcome.added=null}
    else if(inputs.usable||outcome.late)outcome.total=(inputs.observed??0)+outcome.added
    return {inputs,outcome}
  }
  const matured=(prior,x)=>prior.dated&&(prior.last===null||prior.last+7*DAY<=x.first)
  function fit(x,history){
    const train=history.slice(-12).filter(({inputs:a,outcome:b})=>
      a.due>0&&matured(a,x)&&a.usable>=a.due*.5&&a.usable+b.late>=a.due*.75&&a.pending>0)
    const pending=train.reduce((s,r)=>s+r.inputs.pending,0)
    const added=train.reduce((s,r)=>s+r.outcome.added,0)
    const late=train.reduce((s,r)=>s+r.outcome.late,0)
    const reason=!x.due?'empty':!x.dated?'dates':!x.pending?'complete':
      x.usable<5||x.usable*2<x.due?'coverage':
      train.length<8||pending<20||late<5||added<10?'history':''
    const estimate=reason?null:x.observed+x.pending*(added/pending)
    return {reason,estimate,training:{weeks:train.map(r=>r.inputs.week),pending,added,late}}
  }
  function data(m){
    if(m.condition===ALL||!raw.weeks.includes(m.cutoff))
      return {ok:false,reason:'scope',summary:messages.scope[0],summaryAm:messages.scope[1]}
    const timed=!!raw.intakeVersion
    const weeks=raw.weeks.slice(0,raw.weeks.indexOf(m.cutoff)+1).slice(-37)
    const history=weeks.map(w=>period(m,w,timed))
    const {inputs:x,outcome:comparison}=history.pop()
    const fitNow=fit(x,history), replays=[]
    // A past replay's training set ends before its own origin, never at today's cutoff.
    for(let i=Math.max(0,history.length-24);i<history.length;i++){
      const {inputs:a,outcome:b}=history[i]
      if(!matured(a,x))continue
      const old=fit(a,history.slice(0,i))
      if(old.reason)continue
      replays.push({week:a.week,observed:a.observed,pending:a.pending,estimate:old.estimate,
        total:b.total,absoluteError:Math.abs(old.estimate-b.total),unadjustedError:b.added})
    }
    const reason=fitNow.reason||(replays.length<8?'tests':'')
    const result={ok:!reason,reason,source:m.simulated?(m.varied?'Simulated, varied':'Simulated'):'Local CSV',
      revision:m.sourceVersion,extract:raw.intakeVersion||null,area:m.scope,indicator:m.condition,
      target:timed?'Reported counts through seven days after each deadline':'Reported counts including available late reports',
      timed,inputs:x,training:fitNow.training,comparison,replays,estimate:null,low:null,high:null}
    if(reason){
      result.summary=messages[reason][0];result.summaryAm=messages[reason][1]
      return result
    }
    const errors=replays.map(r=>r.absoluteError/r.pending).sort((a,b)=>a-b)
    const radius=errors[Math.ceil(errors.length*.9)-1]*x.pending
    const mean=k=>replays.reduce((s,r)=>s+r[k],0)/replays.length
    const estimate=fitNow.estimate, low=Math.max(x.observed,estimate-radius), high=estimate+radius
    const mae=mean('absoluteError'),baseline=mean('unadjustedError')
    return {...result,estimate,low,high,mae,baseline,
      summary:'Deadline replay · '+n(x.observed)+' reported by the deadline. Estimated reported total '+n(estimate)+
        (timed?' within seven days':' including late reports')+' (replay range '+n(low)+'–'+n(high)+'). '+
        (mae>=baseline?'No improvement over the unadjusted count. ':'')+'This estimates reporting delays only.',
      summaryAm:'በጊዜው የተመዘገበው ብዛት '+n(x.observed)+'። '+(timed?'በሰባት ቀናት ውስጥ':'የዘገዩትን ጨምሮ')+
        ' የሚመዘገበው ግምታዊ ድምር '+n(estimate)+' (ክልል '+n(low)+'–'+n(high)+')። '+
        (mae>=baseline?'ግምቱ ካልተስተካከለው ቁጥር አልተሻለም። ':'')+'ይህ የሪፖርት መዘግየትን ብቻ ይገምታል።'}
  }
  function view(){
    const z=data(model),t=ewText,x=z.inputs
    if(!x)return singleConditionGate()
    const follow=z.timed?t('Through day 7','እስከ 7ኛው ቀን'):t('With available late reports','የደረሱ የዘገዩ ሪፖርቶችን ጨምሮ')
    const metric=(label,value)=>'<div><small>'+label+'</small><b>'+value+'</b></div>'
    const scope=[ewIsAm()?model.meta.am:model.meta.name,locationName(ewIsAm()),x.week,z.revision]
    const max=Math.max(z.high,z.comparison.total,x.observed,1)
    const bar=(name,v,cls)=>'<div class="nc-line"><span>'+name+'</span><b>'+n(v)+'</b><div aria-hidden="true"><i class="'+cls+'" style="width:'+100*v/max+'%"></i></div></div>'
    const tr=z.training
    return `<div class="nc-wrap"><section class="panel">
      <div class="between"><div><small>${scope.map(esc).join(' · ')}</small>
      <h2>${t('Nowcasting · deadline replay','የወቅቱ ግምት · የጊዜ ገደብ ሙከራ')}</h2></div>
      <button type="button" id="nc-export" class="btn">${icon('Download')}${t('Export evidence','ማስረጃ አውርድ')}</button></div>
      <p>${t('At the deadline, what total would we have expected once late reports arrived?','የዘገዩ ሪፖርቶችን በማካተት በማቅረቢያው ጊዜ ገደብ ምን ያህል ድምር እንጠብቅ ነበር?')}</p>
      <div class="nc-metrics">
      ${metric(t('Scheduled reports','የሚጠበቁ ሪፖርቶች'),n(x.due))}
      ${metric(t('Usable on time','በጊዜው የደረሱ ተጠቃሚ ሪፖርቶች'),n(x.usable))}
      ${metric(t('Excluded on time','በጊዜው የደረሱ የተገለሉ'),n(x.excluded))}
      ${metric(t('Still pending at deadline','በጊዜ ገደቡ ያልደረሱ'),n(x.pending))}</div>
      <div class="nc-out"><div>
      <small>${z.ok?t('Estimated reported total','የሚመዘገብ ግምታዊ ድምር'):t('No adjustment issued','ማስተካከያ አልተደረገም')}</small>
      ${z.ok?`<strong>${n(z.estimate)}</strong><b>${t('Replay range','የሙከራ ክልል')} · ${n(z.low)}–${n(z.high)}</b>
      <p>${t('Estimated late contribution','ግምታዊ የዘገየ ድርሻ')} · +${n(z.estimate-x.observed)}</p>`:'<p>'+esc(ewIsAm()?z.summaryAm:z.summary)+'</p>'}
      </div><div>
      ${bar(t('Observed by deadline','በጊዜው የተመዘገበ'),x.observed,'early')}
      ${z.ok?bar(t('Estimate','ግምት'),z.estimate,'estimate'):''}
      ${bar(t('Observed','የተመዘገበ')+' · '+follow,z.comparison.total,'comparison')}
      </div></div>
      <p class="hint">${t('Compare the totals separately. Never add the estimate to observed counts. Missing counts remain unknown. This replay uses current revisions to estimate reported totals. It cannot measure disease incidence.','ድምሮቹ ለንጽጽር ብቻ ናቸው። ግምቱን በተመዘገበው ላይ አይጨምሩ። ያልደረሱ ሪፖርቶች ቁጥር አይታወቅም። ሙከራው የአሁኑን ማሻሻያ ይጠቀማል። የሚገምተው የተመዘገበውን ብዛት ብቻ ነው።')}</p>
      </section>
      <section class="panel"><h2>${t('Earlier deadline tests','የቀድሞ ሳምንታት ሙከራዎች')}</h2>
      <div class="nc-metrics">
      ${metric(t('Training weeks','የስልጠና ሳምንታት'),n(tr.weeks.length)+' / 12')}
      ${metric(t('Earlier tests','የቀድሞ ሙከራዎች'),n(z.replays.length))}
      ${metric(t('Mean absolute error','አማካይ ፍጹም ስህተት'),n(z.mae))}
      ${metric(t('Unadjusted error','ከማስተካከያ በፊት የነበረ ስህተት'),n(z.baseline))}
      </div>
      ${z.ok&&z.mae>=z.baseline?'<p class="notice">'+t('The adjustment did no better than using the deadline count alone.','ማስተካከያው በጊዜው ከተመዘገበው ብቻ የተሻለ ውጤት አላሳየም።')+'</p>':''}
      <p>${z.timed?t('Receipt timestamps define a seven-day follow-up. Training and testing require completed follow-up before each cutoff.','የመድረሻ ጊዜን ተጠቅመን ለሰባት ቀናት እንከታተላለን። የቀድሞ ክትትሎች ከጊዜ ገደቡ በፊት ማለቅ አለባቸው።'):t('Only on-time and late labels are available. Earlier outcomes may still change. Exact arrival times and historical release snapshots are unavailable.','ያለው መረጃ በጊዜው የደረሰ ወይም የዘገየ መሆኑን ብቻ ያሳያል። የቀድሞ ውጤቶች ሊቀየሩ ይችላሉ።')}</p>
      <details><summary>${t('Calculation and safeguards','ስሌትና የጥንቃቄ መስፈርቶች')}</summary>
      <p>${t('Expected total = usable on-time count + pending reports × historical late counts ÷ historical pending reports.','የሚጠበቅ ድምር = በጊዜው የተመዘገበ ብዛት + ያልደረሱ ሪፖርቶች × የቀድሞ የዘገዩ ቁጥሮች ÷ የቀድሞ ያልደረሱ ሪፖርቶች።')}</p>
      <p>${z.ok?n(x.observed)+' + '+n(x.pending)+' × '+n(tr.added)+' ÷ '+n(tr.pending)+' · ':''}${n(tr.late)} ${t('usable late reports in training','ለስልጠና የዋሉ የዘገዩ ሪፖርቶች')}</p>
      <p>${t('Use at least 8 of 12 prior weeks with pending reports, ≥50% usable by deadline and ≥75% after follow-up. Require 20 pending, 5 usable late reports and 10 late counts in training. At cutoff require 5 usable reports covering ≥50%. The model assumes comparable reporting delays and volumes.','ከ12 ሳምንታት ቢያንስ 8 በጊዜው 50% እና በኋላ 75% የሚጠቅም መረጃ ይኑራቸው። በስልጠናው 20 ያልደረሱና 5 የዘገዩ ሪፖርቶች እንዲሁም 10 የዘገዩ ቁጥሮች ያስፈልጋሉ። በጊዜው ቢያንስ 5 ሪፖርቶችና 50% ሽፋን ያስፈልጋል። የሪፖርት ፍጥነትና ብዛት ተመሳሳይ እንደሆነ ይገመታል።')}</p>
      <p>${t('Each of the previous 24 weeks is retested with earlier data only. The range uses the 90th percentile of absolute error per pending report over at least 8 eligible tests, scaled to the selected week’s pending reports and bounded below by observed counts. It does not guarantee coverage.','ከቀድሞው 24 ሳምንታት እያንዳንዱ በቀደመው መረጃ ብቻ ይፈተናል። ክልሉ ቢያንስ 8 ሙከራዎችንና በእያንዳንዱ የዘገየ ሪፖርት ፍጹም ስህተት 90ኛ ፐርሰንታይል ይጠቀማል። የሽፋን ዋስትና የለውም።')}</p>
      </details>
      ${z.replays.length?`<details><summary>${t('Inspect earlier estimates','የቀድሞ ግምቶችን ያረጋግጡ')}</summary>
      <div class="scroll"><table class="grid"><thead><tr>
      ${[t('Week','ሳምንት'),t('By deadline','በጊዜው'),t('Estimate','ግምት'),follow,t('Absolute error','ፍጹም ስህተት')].map(s=>'<th scope="col">'+s+'</th>').join('')}
      </tr></thead><tbody>${z.replays.slice().reverse().map(a=>'<tr><th scope="row">'+a.week+'</th><td>'+n(a.observed)+'</td><td>'+n(a.estimate)+'</td><td>'+n(a.total)+'</td><td>'+n(a.absoluteError)+'</td></tr>').join('')}</tbody></table></div></details>`:''}
      </section></div>`
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('#nc-export'))save('nowcast.json',JSON.stringify(data(model),null,2),'application/json')
  })
  return {data,view}
})()
function ewNowcastData(m=model){return EpiWatchNowcast.data(m)}
function ewNowcastView(){return EpiWatchNowcast.view()}
