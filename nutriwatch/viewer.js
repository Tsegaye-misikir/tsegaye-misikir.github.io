
'use strict';
const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const num=x=>Number(x).toLocaleString('en-US',{maximumFractionDigits:1});
let data,seq=0,tab='overview',lang='en',scope={code:'ET',week:207,key:'admissions'},pending;
const t=(en,am)=>lang==='am'?am:en;
const metric=()=>[['admissions',t('New SAM admissions','አዲስ የSAM ቅበላ')],['sam',t('SAM detections','የSAM ምርመራ ውጤት')],['mam',t('MAM detections','የMAM ምርመራ ውጤት')]];
const menu=()=>[['overview',t('Overview','አጠቃላይ')],['scenario',t('What-if scenarios','ምናባዊ ሁኔታዎች')],['alerts',t('Early warnings','ቅድመ ማስጠንቀቂያ')],['areas',t('Area comparison','የቦታ ንጽጽር')],['ask',t('Ask NutriWatch','NutriWatchን ይጠይቁ')]];
const opts=(rows,val)=>rows.map(([v,label])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(label)}</option>`).join('');
const field=(label,id,items,value,off=false)=>`<label>${label}<select id="${id}" ${off?'disabled':''}>${opts(items,value)}</select></label>`;
function showControls(){
 const d=data;
 document.documentElement.lang=lang;
 $('overline').textContent=t('Weekly nutrition outlook','ሳምንታዊ የሥነ ምግብ ትንበያ')+'  /  '+d.date;
 $('title').textContent=d.area;$('tag').textContent=t('Synthetic data','የማሳያ መረጃ');
 $('lang').textContent=t('አማርኛ','English');$('lang').lang=t('am','en');
 $('portfolio').textContent=t('Portfolio ↗','ፕሮጀክቶች ↗');
 $('disclaimer').textContent=t('Training simulation only. No clinical or operational use. SAM and MAM refer to severe and moderate acute malnutrition.','ለሥልጠና ብቻ። ለሕክምና ወይም ለተግባራዊ ውሳኔ አይውልም። SAM ከባድ፣ MAM መካከለኛ አጣዳፊ የምግብ እጥረት ነው።');
 $('credit').textContent=t('Simplified and recoloured boundaries. No UN endorsement implied.','የቀለሉና ቀለም የተሰጣቸው ወሰኖች። የተባበሩት መንግሥታት ይሁንታን አያመለክቱም።');
 $('filters').innerHTML=field(t('Region or city','ክልል ወይም ከተማ'),'region',[['ET',t('All Ethiopia','መላው ኢትዮጵያ')],...d.regions],d.region)+field(t('Zone or group','ዞን ወይም ቡድን'),'zone',[['',t('All zones','ሁሉም ዞኖች')],...d.zones],d.zone,!d.zones.length)+field(t('Woreda or town','ወረዳ ወይም ከተማ'),'unit',[['',t('All local units','ሁሉም ቦታዎች')],...d.units],d.unit,!d.units.length)+field(t('Week beginning','ሳምንት መጀመሪያ'),'week',d.weeks,d.week);
}

const icons=['M12 2v20M2 12h20M5 5h14v14H5Z','M4 20V3M4 20h17M8 16l5-6 3 2 5-8','M3 9l9-5 9 5v10l-9 4-9-4ZM3 9l9 4 9-4M12 13v10','M12 3 2 20h20ZM12 9v5M12 16v1'];
function tile(i,title,n,caption){
 return `<div class="panel ${i===0?'accent':''}"><div class="tilehead">${title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="num">${n}</div><small>${caption}</small></div>`
}
function trend(){
 const {forecast:f,trend:hist}=data;
 const values=[...hist.map(x=>x[1]),...f.flatMap(r=>[r.low,r.high])],max=Math.max(...values),min=Math.min(...values);
 const hi=Math.ceil(max*1.06+1),lo=Math.max(0,Math.floor(min-(max-min)*.2)-1);
 const x=i=>60+i*18.8,y=p=>192-(p-lo)/(hi-lo)*161;
 const point=(i,v)=>x(i)+','+y(v)
 const divider=x(15),last=hist.at(-1)[1];
 const pts=hist.map((o,i)=>point(i,o[1])).join(' ')
 const path=k=>f.map(r=>point(15+r.h,r[k]))
 const legend=(color,label)=>`<span><i style="background:${color}"></i>${label}</span>`
 const label=metric().find(r=>r[0]===data.key)[1]
 return `<div class="row"><h2>${t('Forecast','ትንበያ')}</h2><select aria-label="${t('Outcome','ውጤት')}" id="key">${opts(metric(),data.key)}</select></div>
 <div class="legend">${legend('#087458',t('Simulated history','የማሳያ ታሪክ'))}${legend('#ab6510',t('Forecast','ትንበያ'))}${legend('#f7dda9',t('80% range','የ80% ክልል'))}</div>
 <div class="chartbox"><svg class="chart" viewBox="0 0 614 229" role="img" aria-label="${label}">
 ${[0,1,2,3,4].map(i=>{const v=Math.round(lo+(hi-lo)*i/4);return `<path d="M60 ${y(v)}H576" stroke="#d9e5e1"/><text x="50" y="${y(v)+4}" class="axis" text-anchor="end">${num(v)}</text>`}).join('')}
 <polygon points="${point(15,last)} ${path('high').join(' ')} ${path('low').reverse().join(' ')}" fill="#f7dfa9" opacity=".75"/>
 <line x1="${divider}" x2="${divider}" y1="21" y2="192" stroke="#82a298" stroke-dasharray="4 4"/>
 <polyline points="${pts}" fill="none" stroke="#087458" stroke-width="3.1" stroke-linejoin="round"/>
 <polyline points="${point(15,last)} ${path('point').join(' ')}" fill="none" stroke="#965915" stroke-width="2.4" stroke-dasharray="6 4"/>
 ${hist.map(([date,v],i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===15?4.6:2.8}" fill="#087458"><title>${date} · ${num(v)}</title></circle>`).join('')}
 ${f.map(r=>`<circle cx="${x(15+r.h)}" cy="${y(r.point)}" r="5.5" stroke="white" stroke-width="2" fill="#a66315"><title>${r.date} · ${num(r.point)}</title></circle>`).join('')}
 ${[0,5,10,15,19,23,27].map(i=>`<text x="${x(i)}" y="213" text-anchor="middle" class="axis">${i<=15?hist[i][0].slice(5):'+'+(i-15)+t('w',' ሳ.')}</text>`).join('')}
 </svg></div>
 <div class="group">${f.map(r=>`<div><small>+${r.h} ${t('weeks','ሳምንት')}</small><b>${num(r.point)}</b><small>${num(r.low)}–${num(r.high)}</small></div>`).join('')}</div>
 <p class="note stack">${t('Each estimate covers one future week. The shaded range reflects uncertainty in the synthetic series.','እያንዳንዱ ትንበያ ለአንድ ሳምንት ነው። ጥላው የትንበያውን እርግጠኛ አለመሆን ያሳያል።')}</p>`
}
function map(){
 const svg=$('map').content.cloneNode(true),colors=['#e7b454','#bce2cf','#5bb99a','#127658']
 const atlas=svg.querySelector('svg');atlas.setAttribute('aria-label',t('Regional screening coverage','የክልሎች ምርመራ ሽፋን'));
 const msg=$('mapnote'),reset=()=>msg.textContent=t('Select a region to see its results.','ውጤቱን ለማየት ክልል ይምረጡ።');
 reset()
 const anchors={ET01:[399,160],ET02:[539,255],AM:[339,292],ET04:[499,566],ET05:[727,582],ET06:[163,354],ET07:[307,526],ET08:[265,699],ET11:[152,635],ET12:[103,528],ET13:[730,438],ET14:[359,419],ET15:[706,318],ET16:[441,655]}
 for(const el of svg.querySelectorAll('[data-geo]')){
  const code=el.dataset.geo,r=data.regions.find(v=>v[0]===code);if(!r)continue;
  const info=r[1]+' · '+num(r[2])+'%';
  el.setAttribute('role','button');el.setAttribute('aria-label',info);el.setAttribute('tabindex','0');el.style.fill=colors[r[3]];
  if(code===data.region)el.classList.add('selected')
  for(const ev of ['mouseenter','focus'])el.addEventListener(ev,()=>msg.textContent=info)
  for(const ev of ['mouseleave','blur'])el.addEventListener(ev,reset)
  el.addEventListener('click',()=>update({code}))
  el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();update({code})}})
  if(anchors[code]&&['ET01','ET02','AM','ET04','ET05','ET06','ET07','ET12'].includes(code)){
   const [x,y]=anchors[code],txt=document.createElementNS('http://www.w3.org/2000/svg','text');
   txt.setAttribute('x',x);txt.setAttribute('y',y);txt.textContent=r[1];atlas.append(txt)
  }
 }
 $('figure').replaceChildren(svg)
 $('mapLegend').innerHTML=colors.map((c,i)=>`<span><i style="background:${c}"></i>${['&lt;80%','80–&lt;85%','85–&lt;90%','≥90%'][i]}</span>`).join('')+`<span><i style="background:#d6dfdc"></i>${t('No data','ያለ መረጃ')}</span>`
}
function table(head,rows){
 return `<div class="scroll" tabindex="0"><table><thead><tr>${head.map(v=>'<th scope="col">'+v+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
}
const place=(code,name)=>`<button data-place="${esc(code)}">${esc(name)}</button>`;
function areas(){
 return `<section class="panel"><div class="row"><h2>${t('Screening and treatment','ምርመራና ሕክምና')}</h2><button data-print>${t('Print results','ውጤት አትም')}</button></div>`+table([t('Area','ቦታ'),t('Screenings','ምርመራ'),t('Coverage','ሽፋን'),'SAM','MAM',t('Admissions','ቅበላ'),t('Sites out of RUTF','ክምችት ያለቀባቸው'),t('Sites','ተቋማት'),t('Stock in weeks','ክምችት በሳምንት')],data.places.map(([code,name,...vals])=>[code===data.code?esc(name):place(code,name),...vals.map((v,i)=>num(v)+(i===1?'%':''))]))+`<p class="note stack">${t('Areas are ordered by screening coverage. Select an area to explore its weekly results.','ቦታዎች በምርመራ ሽፋን ተደርድረዋል። ሳምንታዊ ውጤት ለማየት ቦታ ይምረጡ።')}</p></section>`
}
function alerts(limit=false){
 const desc={burden:t('Malnutrition share','የምግብ እጥረት ድርሻ'),screening:t('Screening coverage','የምርመራ ሽፋን'),supply:t('RUTF stock','የRUTF ክምችት'),food:t('Maize price','የበቆሎ ዋጋ'),drought:t('Rainfall','ዝናብ'),high:t('High','ከፍተኛ'),medium:t('Medium','መካከለኛ'),new:t('New','አዲስ'),escalated:t('Escalated','የተባባሰ'),ongoing:t('Ongoing','ቀጣይ')};
 const records=limit?data.events.slice(0,5):data.events;
 return `<section class="panel ${limit?'stack':''}"><div class="row"><h2>${t('Early warnings','ቅድመ ማስጠንቀቂያ')} · ${data.events.length}</h2>${limit&&data.events.length>5?`<button data-tab="alerts">${t('See all','ሁሉንም እይ')} →</button>`:''}</div>`+(records.length?table([t('Local area','አካባቢ'),t('Indicator','አመልካች'),t('Priority','ቅድሚያ'),t('Status','ሁኔታ')],records.map(([code,name,k,level,s])=>[place(code,name),desc[k],`<span class="${level}">${desc[level]}</span>`,desc[s]])):t('No simulated flags for this selection.','ለተመረጠው ቦታና ሳምንት የማሳያ ምልክት የለም።'))+'</section>'
}
function overview(){
 const [screened,coverage,sam,mam,admissions,out,sites,stock]=data.summary;
 return `<div class="tiles">${tile(0,t('Screening coverage','የምርመራ ሽፋን'),num(coverage)+'%',num(screened)+' '+t('screenings','ምርመራዎች'))}${tile(1,t('SAM admissions','የSAM ቅበላ'),num(admissions),'SAM '+num(sam)+'  ·  MAM '+num(mam))}${tile(2,t('RUTF stock','የRUTF ክምችት'),num(stock)+' '+t('weeks','ሳምንት'),num(out)+' / '+num(sites)+' '+t('sites out of stock','ክምችት ያለቀባቸው ተቋማት'))}${tile(3,t('Early warnings','ቅድመ ማስጠንቀቂያ'),num(data.events.length),num(data.open)+' '+t('high priority','ከፍተኛ ቅድሚያ'))}</div>
 <div class="pair"><section class="panel">${trend()}</section><section class="panel"><div class="row"><h2>${t('Screening coverage','የምርመራ ሽፋን')}</h2><button data-place="ET">${t('All Ethiopia','መላው ኢትዮጵያ')}</button></div><div id="figure"></div><div id="mapnote"></div><div class="legend" id="mapLegend"></div></section></div>${alerts(true)}`
}

const input=(id,label,min,max,v)=>`<label>${label}<input required type="number" id="${id}" min="${min}" max="${max}" step="1" value="${v}"></label>`
function scenario(){
 return `<section class="panel"><div class="row"><h2>${t('What changes if food prices rise or supplies arrive late?','የምግብ ዋጋ ቢጨምር ወይም አቅርቦት ቢዘገይ ምን ይለወጣል?')}</h2></div>
 <p class="note">${t('Rainfall and maize prices affect the selected forecast. The separate supply exercise tracks pooled RUTF stock by week. Each carton holds 150 sachets.','የዝናብና የበቆሎ ዋጋ ለውጥ በተመረጠው ትንበያ ላይ ይታያል። የአቅርቦት ልምምዱ በየሳምንቱ የRUTF ክምችትን ይከታተላል። አንድ ካርቶን 150 ፓኬቶች ይይዛል።')}</p>
 <form id="scenario"><div class="fields">
 ${field(t('Forecast measure','የትንበያ መለኪያ'),'target',metric(),scope.key)}
 ${field(t('Weeks ahead','የትንበያ ሳምንታት'),'h',[[4,4],[8,8],[12,12]],8)}
 ${input('rain',t('Rainfall change (%)','የዝናብ ለውጥ (%)'),-100,100,-20)}
 ${input('price',t('Maize price change (%)','የበቆሎ ዋጋ ለውጥ (%)'),-50,100,10)}
 ${input('cartons',t('Delivery (cartons)','አቅርቦት (ካርቶን)'),0,1000000,100)}
 ${input('arrival',t('Arrival week','የመድረሻ ሳምንት'),1,8,2)}
 </div><button class="primary">${t('Compare scenarios','ሁኔታዎችን አወዳድር')}</button></form></section><div id="comparison" aria-live="polite"></div>`
}
function compare(r,key){
 return `<section class="panel stack"><div class="row"><h2>${metric().find(x=>x[0]===key)[1]} · ${r.week}</h2><button data-print>${t('Print results','ውጤት አትም')}</button></div>
 <div class="tiles">${tile(0,t('Base forecast','መነሻ ትንበያ'),num(r.baseline),t('Target week','የታለመ ሳምንት'))}${tile(1,t('Scenario forecast','የሙከራ ትንበያ'),num(r.scenario),t('Target week','የታለመ ሳምንት'))}${tile(2,t('Base shortage','መነሻ እጥረት'),num(r.baseGap),t('RUTF sachets','የRUTF ፓኬቶች'))}${tile(3,t('Scenario shortage','የሙከራ እጥረት'),num(r.scenarioGap),t('RUTF sachets','የRUTF ፓኬቶች'))}</div>
 ${r.outside?`<p class="help">${t('This scenario goes beyond the simulated history. Interpret with caution.','የተመረጠው ሁኔታ ከማሳያው መረጃ ክልል ውጭ ነው። በጥንቃቄ ይመልከቱ።')}</p>`:''}
 <h3 class="stack">${t('Weekly supply balance in sachets','ሳምንታዊ የክምችት ሚዛን በፓኬት')}</h3>
 <p class="note">${t('Opening stock','መነሻ ክምችት')} · ${num(r.stock)}</p>
 ${table([t('Week of','ሳምንት'),t('Use','ፍጆታ'),t('Delivery','ገቢ'),t('Closing stock','ቀሪ ክምችት'),t('Shortage','እጥረት')],r.rows.map(([d,...a])=>[d,...a.map(num)]))}</section>`
}
const prompts=()=>[t('Which regions have the highest screening coverage?','ከፍተኛ የምርመራ ሽፋን ያላቸው ክልሎች የትኞቹ ናቸው?'),t('What was screening coverage last month?','ባለፈው ወር የምርመራ ሽፋን ስንት ነበር?'),t('Forecast admissions in 4 weeks','ከ4 ሳምንት በኋላ የሚገቡትን ተተንብይ'),t('How many sites are out of RUTF?','ስንት ተቋማት የRUTF እጥረት አለባቸው?')];
function ask(){
 return `<section class="panel"><div class="row"><h2>${t('Ask NutriWatch','NutriWatchን ይጠይቁ')}</h2></div><p class="note">${t('Ask about simulated nutrition indicators in English or Amharic. Your question is processed on the server. Do not enter personal or patient details.','የማሳያ አመልካቾችን በአማርኛ ወይም በእንግሊዝኛ ይጠይቁ። ጥያቄው ወደ አገልጋዩ ይላካል። የግል ወይም የታካሚ መረጃ አያስገቡ።')}</p>
 <form id="ask"><input id="question" aria-label="${t('Question','ጥያቄ')}" required maxlength="240" autocomplete="off" placeholder="${t('Ask about this week or name a place…','ስለዚህ ሳምንት ይጠይቁ ወይም ቦታ ይጥቀሱ…')}"><button class="primary">${t('Ask','ጠይቅ')} →</button></form>
 <div id="result" role="status"></div><div id="evidence"></div><div class="chips">${prompts().map((s,i)=>`<button data-prompt="${i}">${s}</button>`).join('')}</div></section>`
}
function show(next=tab){
 tab=next;
 $('nav').innerHTML=menu().map(([id,label])=>`<button data-tab="${id}" ${tab===id?'aria-current="page"':''}>${label}</button>`).join('');
 $('content').innerHTML=({overview,scenario,alerts,areas,ask})[tab]();
 if(tab==='overview')map()
}
function cancel(){++seq;pending?.abort();$('status').replaceChildren()}
async function run(input,complete){
 cancel();const id=seq,ctl=new AbortController();pending=ctl;
 const timeout=setTimeout(()=>ctl.abort(),22000)
 $('status').textContent=t('Calculating simulated results…','የማሳያ ውጤት በመሰላት ላይ…')
 try{
  const res=await fetch('https://nutriwatch-live.tsegaye.chatgpt.site/api/nutri',{method:'POST',body:JSON.stringify(input),headers:{'Content-Type':'application/json'},credentials:'omit',mode:'cors',redirect:'error',referrerPolicy:'no-referrer',signal:ctl.signal})
  if(!res.ok)throw Error();
  const result=await res.json()
  if(id!==seq)return
  $('status').replaceChildren();complete(result)
 }catch(e){
  if(id!==seq)return
  if(data&&input.op==='overview'){scope={code:data.code,key:data.key,week:data.week};lang=data.lang;showControls();show()}
  $('status').innerHTML=t('Unable to load this result. Check your selection and connection.','ውጤት ማሳየት አልተቻለም። ምርጫዎንና ግንኙነትዎን ይፈትሹ።')+'<button id="retry">'+t('Retry','ደግመው ይሞክሩ')+'</button>';
  $('retry').onclick=()=>run(input,complete)
 }finally{clearTimeout(timeout);if(id===seq){pending=null;$('content').inert=false}}
}
function update(patch={},next=tab,toTop=false){
 scope={...scope,...patch}
 $('content').inert=true;
 run({op:'overview',...scope,lang},d=>{data=d;scope={code:d.code,key:d.key,week:d.week};lang=d.lang;showControls();show(next);if(toTop)window.scrollTo(0,0)})
}
$('lang').onclick=()=>{lang=t('am','en');update()}
document.addEventListener('change',e=>{
 const {id,value}=e.target;
 if(id==='week')update({week:+value})
 if(id==='region')update({code:value})
 if(id==='zone')update({code:value||data.region})
 if(id==='unit')update({code:value||data.zone})
 if(id==='key')update({key:value})
})
document.addEventListener('input',e=>{
 if(e.target.id==='h'){$('arrival').max=e.target.value;if(+$('arrival').value>+e.target.value)$('arrival').value=e.target.value}
 if(e.target.form?.id==='scenario'){$('comparison').replaceChildren();cancel()}
 if(e.target.id==='question'){$('result').replaceChildren();$('evidence').replaceChildren();cancel()}
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab){
  if(pending&&$('content').inert){update({},b.dataset.tab);return}
  cancel();show(b.dataset.tab)
 }
 if(b.dataset.place)update({code:b.dataset.place},'overview',true)
 if(b.dataset.prompt){$('question').value=prompts()[+b.dataset.prompt];$('ask').requestSubmit()}
 if(b.hasAttribute('data-print'))window.print()
})
document.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='ask'){
  const question=$('question').value.trim();if(!question)return;
  $('result').replaceChildren();$('evidence').replaceChildren();
  run({op:'ask',...scope,lang,question},r=>{
   $('result').textContent=r.text;
   if(r.evidence)$('evidence').innerHTML=table(r.evidence.head.map(esc),r.evidence.rows.map(row=>row.map(esc)))
  })
 }
 if(e.target.id==='scenario'){
  const key=$('target').value;
  $('comparison').replaceChildren()
  run({op:'scenario',...scope,lang,key,h:+$('h').value,rain:+$('rain').value,price:+$('price').value,arrival:+$('arrival').value,cartons:+$('cartons').value},r=>{$('comparison').innerHTML=compare(r,key)})
 }
})
const aliases=new Map(Object.entries({
  "areas": "areas",
  "screening": "areas",
  "warnings": "alerts",
  "alerts": "alerts",
  "actions": "alerts",
  "food": "alerts",
  "shortages": "alerts",
  "supplies": "alerts",
  "forecast": "scenario",
  "scenarios": "scenario",
  "scenario": "scenario",
  "planning": "scenario",
  "ask": "ask"
}));
function sectionFromHash(){
 const key=location.hash.slice(1).split('@')[0];
 return aliases.get(key)||aliases.get(key.split('/')[0])||'';
}
function openSection(){
 const section=sectionFromHash();
 update({},['areas','alerts','scenario','ask'].includes(section)?section:'overview',true);
}
window.addEventListener('hashchange',openSection);
openSection();
