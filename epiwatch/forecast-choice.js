// EpiWatch build: 2026-12-22-r1
// A reviewer's choice is specific to one series and one lead. The original
// ridge series remains unchanged for comparisons, readiness and bulletins.
const fcSelections = new WeakMap()
const fcModelNames = {
  ridge:['Ridge regression','ሪጅ ሪግሬሽን'],
  last:['Last count','የመጨረሻ ቆጠራ'],
  blend:['Adaptive blend','ተለዋዋጭ ቅንጅት']
}
const fcMotives = {
  default:['Default method','መደበኛ ዘዴ'],
  replay:['Historical performance','ያለፈ የትንበያ ውጤት'],
  reference:['Baseline comparison','ከመነሻ ዘዴ ጋር ንጽጽር'],
  sensitivity:['Sensitivity check','የለውጥ ተጽዕኖ ምርመራ'],
  review:['Expert review','የባለሙያ ግምገማ']
}
function fcChoiceName(k){return ewText(...fcModelNames[k||'ridge'])}
function fcMotiveName(k){return ewText(...fcMotives[k||'default'])}
function fcSelectionKey(m,h){return JSON.stringify([m.scope,m.condition,m.cutoff,h])}
function fcInputs(m){
  return JSON.stringify(m.history.map(r=>[r.week,r.cases,r.valid,r.expected,r.completeness,r.timeliness]))
}
function fcChoiceRows(m,f,r,method){
  if(!r.ok)return null
  if(method==='ridge')return r
  const blend=method==='blend'
  const a=blend?getAdvice(m,r.h):null
  if(blend&&!bestAdvice(a))return null
  const prediction=blend?a.prediction:f.latest
  const errors=blend?a.tests.map(t=>({...t,naive:t.last})):r.errors.map(t=>({...t,prediction:t.naive}))
  if(!Number.isFinite(prediction)||prediction<0||errors.length<6)return null
  const sorted=errors.map(e=>Math.abs(e.actual-e.prediction)).sort((x,y)=>x-y)
  const radius=sorted[Math.ceil(sorted.length*.8)-1]
  const change=prediction-f.baseline
  const mae=blend?a.mae:r.naiveMae,naiveMae=blend?a.lastMae:r.naiveMae
  return {ok:true,h:r.h,week:r.week,reason:'',prediction,low:Math.max(0,prediction-radius),high:prediction+radius,radius,
    change,changePct:f.baseline?100*change/f.baseline:null,mae,naiveMae,beatsNaive:mae<naiveMae,
    errors,tests:errors.length,factors:[],weight:blend?a.weight:0,ridge:r.prediction,last:f.latest,fitPairs:a?.n}
}
function activeForecast(m=model){
  const f=m.forecast
  const choices=fcSelections.get(raw)
  const signature=choices?.size?fcInputs(m):null
  const results=f.results.map(r=>{
    const saved=choices?.get(fcSelectionKey(m,r.h))
    const selected=saved&&saved.inputs===signature&&fcChoiceRows(m,f,r,saved.method)
    const choice=selected?saved.method:'ridge'
    return {...(selected||r),choice,methodLabel:fcChoiceName(choice),motive:selected?saved.motive:'default',
      reverted:!!saved&&!selected}
  })
  return {...f,results}
}
function fcModelForm(r){
  const t=ewText
  const note=r.reverted?'<p class="notice">'+t('Inputs or eligibility changed. Recheck your method for this lead.','ግብዓቶች ወይም መስፈርቶች ተለውጠዋል። ዘዴውን እንደገና ያረጋግጡ።')+'</p>':''
  if(!r.ok)return note
  const choices=Object.keys(fcModelNames).map(k=>{
    const row=fcChoiceRows(model,model.forecast,model.forecast.results[r.h-1],k)
    return '<option value="'+k+'" '+(k===r.choice?'selected ':'')+(row?'':'disabled')+'>'+fcChoiceName(k)+' · '+(row?n(row.prediction):t('Withheld','አይገኝም'))+'</option>'
  }).join('')
  const motives=Object.keys(fcMotives).filter(k=>k!=='default').map(k=>'<option value="'+k+'">'+fcMotiveName(k)+'</option>').join('')
  return note+`<section class="panel fc-choice"><form id="fc-choice-form">
    <div><strong id="fc-choice-now" tabindex="-1">${t('Forecast for','ትንበያ ለ')} ${esc(r.week)}</strong>
    <small>${r.methodLabel} · ${fcMotiveName(r.motive)}</small></div>
    <label>${t('Method for this lead','የዚህ ጊዜ ትንበያ ዘዴ')}<select id="fc-method" name="methodChoice" required>${choices}</select></label>
    <label>${t('Reason for selection','የምርጫ ምክንያት')}<select id="fc-motive" name="motive" required><option value="">${t('Choose a reason','ምክንያት ይምረጡ')}</option>${motives}</select></label>
    <button class="btn primary" type="submit">${t('Apply method','ዘዴውን ይጠቀሙ')}</button>
  </form>
  <small>${t('Applies to this area, indicator, week and lead in this tab. Record a decision to keep the choice in the review log. Readiness and bulletins use ridge. Planning has separate settings.','ምርጫው በዚህ ገጽ ለተመረጠው ቦታ፣ አመልካች፣ ሳምንትና የትንበያ ጊዜ ብቻ ነው። ምርጫውን ለማስቀመጥ ውሳኔ ይመዝግቡ። የዝግጁነት ግምገማና ቡሌቲኖች ሪጅን ይጠቀማሉ። የዕቅድ ቅንብሮች የተለዩ ናቸው።')}</small>
  ${!bestAdvice(getAdvice(model,r.h))?'<small>'+t('Adaptive blend needs at least six eligible replay tests.','ተለዋዋጭ ቅንጅት ቢያንስ ስድስት ብቁ ሙከራዎችን ይፈልጋል።')+'</small>':''}</section>`
}
document.addEventListener('submit',event=>{
  if(event.target.id!=='fc-choice-form')return
  event.preventDefault()
  const method=event.target.elements.methodChoice.value,motive=event.target.elements.motive.value
  if(!Object.hasOwn(fcModelNames,method)||!Object.hasOwn(fcMotives,motive)||motive==='default'||view!=='forecast')return
  const f=model.forecast
  if(!fcChoiceRows(model,f,f.results[horizon-1],method))return
  if(!fcSelections.has(raw))fcSelections.set(raw,new Map())
  fcSelections.get(raw).set(fcSelectionKey(model,horizon),{method,motive,inputs:fcInputs(model)})
  draw()
  $('#fc-choice-now')?.focus({preventScroll:true})
  toast(ewText('Forecast method applied for this lead.','ለዚህ የትንበያ ጊዜ ዘዴው ተመርጧል።'))
})
function fcAlternativeFactors(r){
  const t=ewText
  const row=(label,value)=>'<div class="between fc-total"><span>'+label+'</span><b>'+value+'</b></div>'
  const blend=r.choice==='blend'
  return `<section class="panel fc-factors"><h2>${t('What shapes the forecast?','ትንበያውን ምን ይወስናል?')}</h2>
  <p class="hint">${blend?t('The weights minimise average absolute error across recent paired outcomes.','ክብደቶቹ በቅርብ ጊዜ ውጤቶች ላይ አማካይ ፍጹም ስህተትን ይቀንሳሉ።'):t('The baseline repeats the latest usable report. It fits no trend.','የመነሻ ዘዴው የመጨረሻውን ጠቃሚ ቆጠራ ይደግማል።')}</p>
  ${blend?row(t('Fitting pairs','ለማሰል ያገለገሉ ጥንዶች'),n(r.fitPairs))+row(fcChoiceName('ridge'),pct(100*r.weight)+' × '+n(r.ridge)):''}
  ${row(fcChoiceName('last'),pct(100*(1-r.weight))+' × '+n(r.last))}
  ${row(t('Forecast for','ትንበያ ለ')+' '+r.week,n(r.prediction))}
  <small>${t('The historical error range uses only this method’s past errors. Displayed counts are rounded.','የስህተት ክልሉ በዚህ ዘዴ ያለፉ ስህተቶች ላይ ይመሰረታል። ቁጥሮቹ ወደ ሙሉ ቁጥር ተጠጋግተዋል።')}</small></section>`
}
function fcChoiceStale(record,source){
  return typeof rvForecastChanged==='function'?rvForecastChanged(record):record.source!==source
}
function fcFixedScenarios(variants,table,a){
  const t=ewText
  const names=[t('Original plan','የመጀመሪያ ዕቅድ'),t('Demand only','የፍላጎት ለውጥ ብቻ'),t('Delay only','መዘግየት ብቻ'),t('Both changes','ሁለቱም ለውጦች')]
  const columns=[t('Scenario','ሁኔታ'),t('Peak shortfall','ከፍተኛ እጥረት'),t('First shortage','የመጀመሪያ እጥረት'),t('Final balance','የመጨረሻ ቀሪ'),t('Uncovered shifts','ያልተሸፈኑ ፈረቃዎች'),t('Demand change','የፍላጎት ለውጥ'),t('Delay (weeks)','መዘግየት (ሳምንታት)')]
  const heading=t('Separate demand and delivery effects','የፍላጎትና የአቅርቦት ተጽዕኖዎችን ይለዩ')
  return '<h3>'+heading+' · '+fcChoiceName(a.model)+'</h3>'+table(heading,columns,variants.map((v,i)=>[names[i],n(v.peak),v.first||t('None','የለም'),n(v.stock),n(v.gap),pct(v.shock),n(v.delay)]))
}
function fcReviewCapture(row){
  const {choice,motive,prediction,low,high}=row
  return Object.freeze({choice,motive,prediction,low,high})
}
function fcValidChoice(r){
  return typeof r.choice==='string'&&Object.hasOwn(fcModelNames,r.choice)&&
    typeof r.motive==='string'&&Object.hasOwn(fcMotives,r.motive)&&
    (r.motive!=='default'||r.choice==='ridge')
}
