// Presentation and transport only. This file is safe to deliver to a browser.
const esc=v=>String(v??'').replace(/[&"'<>]/g,a=>({'&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;'}[a]));
const fmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}),f=x=>Number.isFinite(x)?fmt.format(x):'—';
const grid=items=>'<div class="lf-grid">'+items.map(([label,n])=>`<div><span>${label}</span><strong>${n}</strong></div>`).join('')+'</div>';
const table=(head,data)=>`<div class="lf-scroll" tabindex="0"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${data.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
const button=(action,label,primary=false)=>`<button type="button" class="lf-btn ${primary?'lf-primary':''}" data-op="${action}">${label}</button>`;
function download(rows,name){
  function cell(x){
    let t=String(x??'');if(typeof x==='string'&&/^[\s\uFEFF]*[=+\-@]/.test(t))t="'"+t;
    return '"'+t.replaceAll('"','""')+'"';
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function defaults(){return {region:'',zone:'',woreda:'',product:'',target:'auto',season:2027,week:20,change:0,supply:0,budget:''}}
const distinct=arr=>[...new Map(arr).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
const clean=cfg=>Object.fromEntries(Object.entries(cfg).filter(([k,v])=>!(k==='budget'&&v==='')));
export function mount(root,{endpoint,initial='forecast',onTab=null,reference=null}){
  let tab=initial,params=defaults(),catalog=reference,model=null,busy=false,scopeOpen=false,err='',draft='',lang='auto',turns=[],page=0,search='',sort='gap',dead=false,seq=0,controller;
  const $=selector=>root.querySelector(selector);
  const select=(key,title,values,selected=params[key])=>`<label>${title}<select data-config="${key}">${values.map(x=>{const [id,n]=Array.isArray(x)?x:[x,x];return `<option value="${esc(id)}" ${String(id)===String(selected)?'selected':''}>${esc(n)}</option>`}).join('')}</select></label>`;
  const input=(k,l,min,max,step=1)=>`<label>${l}<input type="number" data-config="${k}" min="${min}" max="${max}" step="${step}" value="${esc(params[k])}" ${k!=='budget'?'required':'placeholder="Optional"'}></label>`;
  async function api(action,body){
    const token=++seq;controller?.abort();controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),45000);
    try{
      const res=await fetch(endpoint+'/'+action,{method:'POST',credentials:'omit',mode:'cors',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal:controller.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body)});
      if(!res.headers.get('content-type')?.includes('application/json'))throw Error('Live analysis is unavailable. Please try again.');
      const result=await res.json();
      if(!res.ok)throw Error(result.error||'Analysis unavailable.');
      return result;
    }catch(e){
      if(dead||seq!==token)return null;
      throw Error(e.name==='AbortError'?'This request timed out. Narrow the selection and retry.':e instanceof TypeError?'Unable to reach live analysis. Please retry.':e.message);
    }finally{clearTimeout(timer)}
  }
  function forget(){
    seq++;controller?.abort();busy=false;turns=[];model=null;err='';search='';page=0;
  }
  function panel(){
    const a=catalog||[],regions=distinct(a.map(t=>[t[2],t[2]])),subset=a.filter(t=>!params.region||t[2]===params.region);
    const zones=distinct(subset.map(t=>[t[4],t[3]+' · '+t[2]]));
    const places=distinct(subset.filter(t=>!params.zone||t[4]===params.zone).map(t=>[t[0],t[1]+(t[5]?' · '+t[5]:'')+' · '+t[0]]));
    const scope=[params.region,params.zone&&zones.find(x=>x[0]===params.zone)?.[1],params.woreda&&places.find(x=>x[0]===params.woreda)?.[1],params.product].filter(Boolean).join(' / ')||'All districts and products';
    return `<details class="lf-card lf-config" ${scopeOpen?'open':''}><summary><span>${esc(scope)} · ${params.season} · Week ${params.week}</span><b>Forecast settings</b></summary>
    <div class="lf-fields">
    ${select('region','Region',[['','All regions'],...regions])}${select('zone','Zone',[['','All zones'],...zones])}${select('woreda','Woreda / ወረዳ',[['','All woredas'],...places])}
    ${select('product','Fertilizer',[['','All products'],'Urea','NPS'])}${select('target','Target',[['auto','Automatic by dataset'],['sales','Recorded sales'],['demand','Purchase demand']])}
    ${select('season','Forecast year',[2027,2026,2025,2024,2023])}${input('week','Planning week',1,52)}
    ${input('change','Demand change (%)',-90,200,'any')}${input('supply','Stock change (%)',-90,200,'any')}
    ${params.product?input('budget','Extra supply (qtl)',0,1e9,'any'):''}
    </div><p>Select one fertilizer to compare allocations for a fixed additional supply. Adjustments change the projected demand or supply. Changing settings starts a new conversation.</p>${button('reset','Reset settings')}</details>`;
  }
  function evidence(q){
    const e=q.am?['የተሟላ ውጤት አውርድ','ተከታይ ጥያቄ']:['Export full answer','Follow-up'];
    if(q.error)return `<p class="lf-alert" lang="${q.am?'am':'en'}">${esc(q.error)}</p>`;
    return `<div lang="${q.am?'am':'en'}"><span class="lf-kicker">${q.follow?e[1]+' · ':''}${q.scope.season} · ${esc(q.scope.target)}</span>
      <h3>${esc(q.title)}</h3><div class="lf-summary">${esc(q.summary)}</div>
      ${table(q.columns,q.items.map(r=>[r.name,...r.values,r.note].map(esc)))}
      <p>${q.items.length} / ${q.count}</p>
      <div class="lf-actions">${button('csv-answer',e[0])}${button('forecast',q.am?'ትንበያ ይመልከቱ':'View forecast')}</div></div>`;
  }
  function chat(){
    return `<section class="lf-card"><div class="lf-head"><div><h2>Ask Fertilizer AI</h2><p>English or አማርኛ · Switch languages in a follow-up.</p></div>
    ${select('lang','Reply language',[['auto','Automatic'],['en','English'],['am','አማርኛ']],lang)}</div>
    <form id="lf-ask"><label for="lf-message">Your question · ጥያቄዎን ይጻፉ</label><textarea id="lf-message" rows="3" maxlength="600" placeholder="Ask about shortages, purchases, stock, delivery weeks or allocation…" required>${esc(draft)}</textarea>
    <div class="lf-actions"><button type="submit" class="lf-btn lf-primary">Ask · ጠይቅ</button>${turns.length?button('new','New conversation'):''}</div></form>
    ${!turns.length?`<div class="lf-examples">${['Which five woredas in Amhara are most at risk of Urea shortages?','የአማራንና የኦሮሚያን ፍላጎት አነጻጽር','How do Urea and NPS compare in Tigray?'].map(t=>`<button type="button" data-question="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:''}
    <p>${'Use synthetic data only. Please do not enter personal or confidential information.'} Questions and up to six recent prompts are sent to the server for analysis. Check the scope of each answer.</p></section>
    ${turns.slice().reverse().map((turn,i)=>`<article class="lf-card"><div class="lf-prompt">${esc(turn.text)}</div>${i?'<p>'+esc(turn.result.summary||turn.result.error)+'</p>':evidence(turn.result)}</article>`).join('')}`;
  }
  function list(){
    const filtered=model.series.filter(r=>[r.id,r.name,r.am,r.zone,r.region,r.product].join(' ').toLowerCase().includes(search.toLowerCase())).sort((a,b)=>(b[sort]??-1)-(a[sort]??-1));
    const max=Math.max(1,Math.ceil(filtered.length/10));page=Math.min(Math.max(page,0),max-1);
    return table(['District / product','Forecast','80% range','Stock','Shortage','Excess','Priority','First gap'],filtered.slice(page*10,page*10+10).map(r=>[
      `<details><summary>${esc(r.name)} ${esc(r.am)} · ${esc(r.product)}</summary><div class="lf-small">${esc(r.id)} · ${esc(r.region)} · ${esc(r.zone)}<br>Base ${f(r.original)} qtl<br>${r.flags.map(esc).join(' ')}</div></details>`,
      f(r.estimate),f(r.low)+' – '+f(r.high),f(r.stock),f(r.gap),f(r.excess),f(r.risk),r.first?'W'+r.first:'—']))+
      `<div class="lf-actions">${button('prev','Previous')}<span>${page+1} / ${max} · ${f(filtered.length)} rows</span>${button('next','Next')}</div>`;
  }
  function forecasts(){
    let html=`<section class="lf-card"><div class="lf-head"><div><h2>Live forecast</h2><p>Choose a forecast target, location and planning scenario, then run the analysis.</p></div><div class="lf-actions">${button('run',model?'Run again':'Run forecast',true)}${model?button('export','Export results'):''}</div></div>`;
    if(!model)return html+noteEnd();
    const {scope:a,summary:t,allocation:x}=model;
    html+=`<p><strong>${a.season}</strong> · ${a.target==='sales'?'Recorded sales':'Purchase demand'} · ${f(t.districts)} districts · ${t.available} of ${t.series} forecasts available</p>`+
      grid([['Purchases · qtl',f(t.purchases)],['Stock · qtl',f(t.stock)],['Shortage · qtl',f(t.gap)],['Excess · qtl',f(t.excess)]])+
      `<p>${f(t.paired)} series with paired stock and forecast values · ${f(t.review)} flagged for review · Week ${a.week} backlog ${f(t.backlog)} qtl.</p><p>Demand change ${a.change}% · Stock change ${a.supply}% · Quantities are in quintals.</p></section>
      <section class="lf-card"><h2>District evidence</h2><p>Expand a district to see its base forecast and data warnings. Missing values appear as a dash.</p>
      <div class="lf-actions"><label>Find a district<input id="lf-search" type="search" placeholder="Name or district code" value="${esc(search)}"></label>${select('sort','Order by',[['gap','Shortage'],['estimate','Forecast'],['risk','Priority'],['excess','Excess']],sort)}</div><div id="lf-list">${list()}</div></section>`;
    if(x)html+=`<section class="lf-card"><h2>Additional stock · ${esc(params.product)}</h2>${grid([['Allocated · qtl',f(x.used)],['Residual gap · qtl',f(x.remaining)],['Reserve · qtl',f(x.reserve)],['Fully covered',f(x.covered)]])}
      ${table(['District ID','Priority · qtl','Proportional · qtl','Remaining gap'],x.rows.map(([k,...n])=>[esc(k),...n.map(f)]))}</section>`;
    if(model.weekly.length)html+=`<details class="lf-card"><summary>Weekly purchases and receipts</summary>${table(['Week','Purchases · qtl','Receipts · qtl','Backlog · qtl','Series short'],model.weekly.map(x=>[x.week,f(x.demand),f(x.receipts),f(x.backlog),x.short]))}</details>`;
    return html;
  }
  function noteEnd(){
    return '<p>The server calculates projections using synthetic data. Use the results to explore planning scenarios.</p></section>';
  }
  function render(){
    if(dead)return;
    root.innerHTML=`<div class="lf"><div class="lf-head lf-bar"><div class="lf-actions">${button('forecast','Forecasting',tab==='forecast')}${button('ask','Ask Fertilizer AI',tab==='ask')}</div><b>Synthetic data · ${params.season}</b></div>
    <fieldset ${busy?'disabled':''}>${panel()}${busy?'<div role="status" class="lf-wait">Calculating on the server…</div>':''}${err?'<div role="alert" class="lf-alert">'+esc(err)+' <a href="#overview">View the prepared overview</a></div>':''}${tab==='ask'?chat():forecasts()}</fieldset></div>`;
  }

  async function run(task,text=''){
    if(busy||dead)return;
    if(task!=="catalog"&&Array.from(root.querySelectorAll("input[type=number]")).some(el=>!el.reportValidity()))return;
    if(task==='ask'&&!text.trim())return;
    busy=true;err='';render();
    try{
      if(task==='catalog'){
        const meta=await api('catalog',{});
        if(!meta)return;
        catalog=meta.districts;
      }else{
        const payload=clean(params);
        if(task==='ask')Object.assign(payload,{question:text,lang,previous:turns.filter(x=>!x.result.error).map(x=>x.text).slice(-6)});
        const answer=await api(task,payload);if(!answer)return;
        if(task==='ask'){
          draft='';turns=[...turns.slice(-5).map(t=>({text:t.text,result:{summary:t.result.summary,error:t.result.error}})),{text,result:answer}];
        }else{model=answer;page=0;scopeOpen=false}
      }
    }catch(e){err=e.message}
    finally{busy=false;render()}
  }
  function tabTo(x){
    tab=x;
    if(onTab)onTab(tab);
    render();
  }
  function change(e){
    const k=e.target.dataset.config;if(!k)return;
    if(k==='lang'){lang=e.target.value;return}
    if(k==='sort'){sort=e.target.value;page=0;$('#lf-list').innerHTML=list();return}
    if(!e.target.checkValidity()){e.target.reportValidity();return}
    let v=e.target.value;
    if(['season','week','change','supply','budget'].includes(k)&&v!=='')v=Number(v);
    if(k==='region'){params.zone='';params.woreda=''}
    if(k==='zone'){params.woreda='';if(v)params.region=catalog.find(r=>r[4]===v)[2]}
    if(k==='woreda'&&v){const t=catalog.find(r=>r[0]===v);params.region=t[2];params.zone=t[4]}
    if(k==='product')params.budget='';
    if(params[k]===v)return;params[k]=v;forget();scopeOpen=true;if(e.target.type!=="number")render();else {const item=$(".lf-config");while(item.nextElementSibling)item.nextElementSibling.remove();item.insertAdjacentHTML("afterend",tab==="ask"?chat():forecasts());item.querySelector("summary").innerHTML=panel().split("<summary>")[1].split("</summary>")[0]} 
  }
  function click(e){
    const el=e.target.closest('button');if(!el||busy)return;
    if(el.dataset.question){draft=el.dataset.question;return run('ask',draft)}
    const op=el.dataset.op;
    if(op==='forecast'||op==='ask')return tabTo(op);
    if(op==='run')return run('forecast');
    if(op==='new'){turns=[];err='';draft='';render();return}
    if(op==='reset'){const season=2027;forget();params=defaults();params.season=season;scopeOpen=true;render();return}
    if(op==='next'||op==='prev'){page+=(op==='next'?1:-1);$('#lf-list').innerHTML=list();return}
    if(op==='csv-answer'){
      const q=turns.at(-1).result;
      download([['source','season','question',...q.columns],...q.all.map(r=>[q.scope.data,q.scope.season,turns.at(-1).text,r.name,...r.values,r.note])],'fertilizer-answer');
    }
    if(op==='export'&&model){
      const keys=['id','name','am','region','zone','product','original','estimate','low','high','stock','gap','excess','risk','planting','first','backlog','review'];
      const allocations=new Map((model.allocation?.rows||[]).map(([id,...rest])=>[id,rest]));
      download([['source','season','target','demand_change_pct','stock_change_pct',...keys,'flags','priority_qtl','proportional_qtl','remaining_qtl'],...model.series.map(r=>[model.scope.data,params.season,model.scope.target,params.change,params.supply,...keys.map(k=>r[k]),r.flags.join(' | '),...(allocations.get(r.id)||['','',''])])],'fertilizer-results-'+params.season);
    }
  }
  function handleInput(e){
    if(e.target.type==="number"&&e.target.checkValidity())change(e);
    if(e.target.id==='lf-message')draft=e.target.value;
    if(e.target.id==='lf-search'){search=e.target.value;page=0;$('#lf-list').innerHTML=list()}
  }
  function submit(e){if(e.target.id==='lf-ask'){e.preventDefault();run('ask',draft.trim())}}
  function key(e){if(e.target.id==='lf-message'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();run('ask',draft.trim())}}
  function toggle(e){if(e.target.classList?.contains('lf-config')&&e.target.isConnected)scopeOpen=e.target.open}
  const events={click,input:handleInput,change,submit,keydown:key,toggle};
  for(const [k,cb] of Object.entries(events))root.addEventListener(k,cb,true);
  render();if(!catalog)run('catalog');
  return ()=>{dead=true;forget();draft='';catalog=null;for(const [k,cb] of Object.entries(events))root.removeEventListener(k,cb,true)};
}
