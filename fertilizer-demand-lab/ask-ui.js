// The model and location aliases load only for a question. All execution stays local.
export function assistant({state,esc,rows,week,weekPicker,refresh,csv,identity,scope}){
  let language='auto',draft='',turns=[],context=null,pending=false,epoch=0,last=null;
  const root=document.getElementById('main-content'),$=id=>document.getElementById(id);
  function clear(){
    ++epoch;pending=false;turns=[];draft='';last=null;context=null;
  }
  const action=(text,attrs,primary=false)=>`<button type="button" class="button button-small ${primary?'button-primary':'button-secondary'}" ${attrs}>${text}</button>`;
  function resultCard(q){
    const L=(en,am)=>q.am?am:en;
    if(q.error)return `<article class="ask-feedback" lang="${q.am?'am':'en'}"><p>${esc(q.error)}</p><small>${L('Rephrase your question or select a place in the filters.','ጥያቄዎን በሌላ መንገድ ያቅርቡ ወይም ቦታውን በማጣሪያው ይምረጡ።')}</small></article>`;
    const row=d=>`<tr><th scope="row">${d.key?`<button class="text-button" data-open-district="${esc(d.key)}">${esc(d.name)}</button>`:esc(d.name)}</th>${d.values.map(v=>'<td>'+esc(v)+'</td>').join('')}<td>${esc(d.note)}</td></tr>`;
    const origin=state.synthetic?L('Synthetic data','ሰው ሠራሽ መረጃ'):L('Unverified local data','ያልተረጋገጠ የአካባቢ መረጃ');
    const reported=q.count>q.data.length?L('Showing '+q.data.length+' of '+q.count+' results. Exports include all results.','ከ'+q.count+' ውጤቶች '+q.data.length+' ታይተዋል። ሁሉም ውጤቶች በሚወርደው ፋይል ውስጥ አሉ።'):'';
    return `<article class="ai-evidence" lang="${q.am?'am':'en'}">
      <div class="ai-source">${origin} · ${state.forecastSeason} ${q.plan.follow?' · '+L('Follow-up','ተከታይ ጥያቄ'):''}</div>
      <h3>${esc(q.title)}</h3><p class="ai-summary">${esc(q.summary)}</p>
      <div class="table-wrap" tabindex="0"><table><thead><tr>${q.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')}</tr></thead><tbody>${q.data.map(row).join('')}</tbody></table></div>
      <p class="ai-formula">${reported} ${esc(q.formula)}</p>
      <div class="plan-actions">${action(L('Inspect dashboard','የስሌቱን ገጽ ይመልከቱ'),'data-view="'+q.view+'"')}${action(L('Export answer','ውጤቱን አውርድ'),'id="answerCSV"')}${action(L('Supporting records','የስሌቱ መረጃ'),'id="supportCSV"')}</div>
    </article>`;
  }
  function render(){
    const latest=turns.at(-1),am=language==='am'||(language==='auto'&&latest?.res.am);
    const L=(en,a)=>am?a:en;
    const langBar=[['auto','Auto'],['en','English'],['am','አማርኛ']].map(([id,name])=>`<button type="button" lang="${id==='auto'?'en':id}" data-lang="${id}" aria-pressed="${language===id}">${name}</button>`).join('');
    return weekPicker()+`<section class="panel plan-panel ai-panel">
      <div class="ai-head"><div><h2>${L('Ask about your data','ስለ መረጃዎ ይጠይቁ')}</h2><p>${L('Write in English or Amharic. You can switch languages in a follow-up.','በአማርኛ ወይም በእንግሊዝኛ ይጠይቁ። በተከታይ ጥያቄ ቋንቋውን መቀየር ይችላሉ።')}</p></div>
      <div class="plan-tabs" role="group" aria-label="Reply language · የመልስ ቋንቋ">${langBar}</div></div>
      <div class="panel-body"><form id="askForm">
      <div class="ai-composer"><textarea id="question" name="question" aria-label="Question in English or Amharic · ጥያቄዎን ይጻፉ" rows="2" maxlength="600" required placeholder="${L('Ask in your own words…  /  ጥያቄዎን እዚህ ይጻፉ…','ጥያቄዎን እዚህ ይጻፉ…')}" ${pending?'readonly':''}>${esc(draft)}</textarea>
      <button class="button button-primary" id="sendQuestion" ${pending?'disabled':''}>${L('Ask','ጠይቅ')} <span aria-hidden="true">↑</span></button></div></form>
      <div class="ai-context"><span>${L('Current filters','የተመረጠው ወሰን')} · ${scope()}</span>${turns.length?action(L('New conversation','አዲስ ውይይት'),'id="clearAsk"'):''}</div>
      <div class="answer" role="status" aria-live="polite" aria-busy="${pending}">
      ${pending?L('Reading the question on this device…','ጥያቄው በዚህ መሣሪያ ላይ እየተተነተነ ነው…'):latest?`<p class="ai-question" dir="auto">${esc(latest.text)}</p>${resultCard(latest.res)}`:
        `<div class="ai-guide"><div><b>Explore the plan</b><p>Compare places and products, rank shortages, check weekly deliveries or explore forecast accuracy. Include the product and additional quintals for an allocation.</p></div>
        <div lang="am"><b>እቅዱን ይመርምሩ</b><p>ክልሎችንና ምርቶችን ያወዳድሩ፣ ጉድለቶችን በደረጃ ይመልከቱ፣ ሳምንታዊ አቅርቦትን ወይም የትንበያ ትክክለኛነትን ይጠይቁ። ለድልድል የማዳበሪያውን ዓይነትና ተጨማሪ መጠኑን በኩንታል ይግለጹ።</p></div></div>`}
      </div>
      ${turns.length>1?`<details class="ask-past"><summary>${L('Earlier questions','ቀደም ያሉ ጥያቄዎች')} (${turns.length-1})</summary>${turns.slice(0,-1).reverse().map(t=>`<div><b>${esc(t.text)}</b><p>${esc(t.res.summary||t.res.error)}</p></div>`).join('')}</details>`:''}
      <p class="plan-note">${L('Questions stay in this browser. The model can misinterpret a request. Check the scope, units and calculation before using an answer.','ጥያቄዎች በዚህ አሳሽ ውስጥ ይቆያሉ። ሞዴሉ ጥያቄውን በትክክል ላይረዳ ስለሚችል የመረጃውን ወሰን፣ መለኪያውንና ስሌቱን ያረጋግጡ።')}</p>
      </div></section>`;
  }
  async function submit(text,replace=false){
    if(!text.trim()||pending)return;
    const requestId=++epoch,before=replace?turns.at(-1).before:context;
    pending=true;refresh();
    let res;
    try{
      const {answer}=await import('./answers.js');
      if(requestId!==epoch)return;
      res=answer(text,rows(),week(),state.report,before,language);
    }catch(err){
      res={error:'Unable to calculate the answer. Reload the page and try again. · ስሌቱን ማከናወን አልተቻለም። ገጹን እንደገና ይክፈቱ።',am:language==='am'};
      console.error('Local calculation unavailable',err.name);
    }
    if(requestId!==epoch)return;
    if(replace)turns.pop();else draft='';
    if(res.plan)context=res.plan;
    if(turns.length){const t=turns.at(-1);t.res={summary:t.res.summary,error:t.res.error}}
    turns.push({text,before,res});turns=turns.slice(-6);last=res;pending=false;
    if(state.view==='ask'){
      refresh();
      if(window.innerWidth>=760)$('question').focus({preventScroll:true});
      const composer=$('askForm').getBoundingClientRect();
      if(composer.top>window.innerHeight*.5||composer.bottom<0)$('askForm').scrollIntoView({block:'start'});
    }
  }
  root.addEventListener('keydown',event=>{
    if(event.target.id==='question'&&event.key==='Enter'&&!event.shiftKey&&!event.isComposing){
      event.preventDefault();$('askForm').requestSubmit();
    }
  });
  root.addEventListener('input',e=>{if(e.target.id==='question')draft=e.target.value});
  root.addEventListener('submit',e=>{
    if(e.target.id!=='askForm')return;
    e.preventDefault();submit($('question').value.trim());
  });
  root.addEventListener('click',e=>{
    const el=e.target.closest('button');
    if(!el||state.view!=='ask')return;
    if(el.dataset.lang&&!pending){
      language=el.dataset.lang;
      if(turns.length)submit(turns.at(-1).text,true);else refresh();
    }
    if(el.id==='clearAsk'){clear();refresh();$('question').focus()}
    if(!last||last.error)return;
    const q=last;
    if(el.id==='answerCSV')csv(q.allData.map(d=>({question:q.prompt,metric:q.title,group:d.name,value:d.value,evidence:d.note,formula:q.formula,answer:q.summary})),'answer');
    if(el.id==='supportCSV'){
      if(q.metric==='accuracy'){
        csv(state.report.backtest.filter(t=>t.phase==='holdout'&&q.allData.some(d=>d.modelId===t.modelId)).map(t=>({
          question:q.prompt,model_id:t.modelId,effective_model:t.actualModelId,year:t.season,district:t.districtId,product:t.product,actual:t.actual,forecast:t.prediction,
          absolute_error:Number.isFinite(t.prediction)?Math.abs(t.prediction-t.actual):null})),'evaluation');
      }else{
        csv(q.allData.flatMap(d=>d.series.map(r=>({...identity(r),question:q.prompt,group:d.name,metric:q.title,requested_week:r.current?.week??q.week,forecast:r.forecast,
          stock:r.plannedStock,paired:r.paired,gap:r.gap,excess:r.excess,scheduled:Boolean(r.current),weekly_demand:r.current?.demand,weekly_receipt:r.current?.receipt,
          backlog:r.current?.backlog,balance:r.current?.balance,first_gap_week:r.first,first_receipt:r.schedule?.find(t=>t.receipt>0)?.week,
          next_receipt:r.schedule?.find(t=>t.week>q.week&&t.receipt>0)?.week,priority:r.risk,gap_points:r.components[0],urgency_points:r.components[1],
          uncertainty_points:r.components[2],quality_points:r.components[3],review:r.review,orders:r.inputs.orders,rainfall:r.inputs.rain,crop:r.inputs.crop,
          cultivated_area:r.inputs.cultivated,planting_week:r.inputs.week,lower:r.lower,upper:r.upper,budget:q.plan.budget,allocation:r.allocated}))), 'support');
      }
    }
  });
  return {render,clear,last:()=>last};
}
