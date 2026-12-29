(() => {
  'use strict';
  // Public landing page controls and the pilot enquiry form.
  const form = document.getElementById('pilot-request');
  const fields = form.querySelector('fieldset');
  const status = document.getElementById('pilot-status');
  const error = document.createElement('p');
  error.id = 'pilot-error';
  const copy = {
    name: ['Enter your full name.', 'ሙሉ ስምዎን ያስገቡ።'],
    email: ['Enter a valid email address.', 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ።'],
    organization: ['Use at most 160 characters.', 'ከ160 ፊደላት ያልበለጠ ይጻፉ።'],
    message: ['Tell us what you would like to see or discuss.', 'ማየት ወይም መወያየት የሚፈልጉትን ይጻፉ።'],
    offline: ['Reconnect to the internet to send your request.', 'ጥያቄዎን ለመላክ ከበይነ መረብ ጋር ይገናኙ።'],
    pending: ['Sending your request…', 'ጥያቄዎ እየተላከ ነው…'],
    sent: ['Thank you. FormSubmit accepted your request for delivery to Dr. Tsegaye Misikir Tashu.', 'እናመሰግናለን። FormSubmit ጥያቄዎን ለዶ/ር ጸጋዬ ምስክር ታሹ ለማስተላለፍ ተቀብሏል።'],
    failed: ['We could not confirm delivery. Your draft is still here. Please wait before trying again.', 'ጥያቄዎ መላኩን ማረጋገጥ አልቻልንም። የጻፉት መልእክት እዚሁ አለ። እንደገና ከመላክዎ በፊት ትንሽ ይጠብቁ።'],
    unavailable: ['This form is temporarily unavailable.', 'ይህ ቅጽ ለጊዜው አይሠራም።']
  };
  const endpoint = form.getAttribute('action');
  const ready = /^https:\/\/formsubmit\.co\/ajax\/[a-f0-9]{32}$/i.test(endpoint);
  const key = 'epiwatch.ui.language';
  const title = document.title;
  const buttons = [...document.querySelectorAll('[data-lang]')];
  const texts = [...document.querySelectorAll('[data-am]')].map(el => [el, el.textContent]);
  const labels = [...document.querySelectorAll('[data-label]')].map(el => [el, el.getAttribute('aria-label')]);
  let state = ready ? '' : 'unavailable';
  let lang = 'en';
  function render(next = state) {
    state = next;
    const text = state ? copy[state][lang === 'am' ? 1 : 0] : '';
    const waiting = state === 'pending';
    fields.disabled = waiting || !ready;
    fields.setAttribute('aria-busy', String(waiting));
    if (error.isConnected) error.textContent = text;
    status.textContent = error.isConnected ? '' : text;
    status.dataset.state = state && !waiting && state !== 'sent' ? 'error' : state;
  }
  function select(value) {
    lang = value === 'am' ? 'am' : 'en';
    document.documentElement.lang = lang;
    document.title = lang === 'am' ? 'ኢፒዋች ኢትዮጵያ · ሳምንታዊ የበሽታ ክትትል' : title;
    for (const [el, en] of texts) el.textContent = lang === 'am' ? el.dataset.am : en;
    for (const [el, en] of labels) el.setAttribute('aria-label', lang === 'am' ? el.dataset.label : en);
    for (const btn of buttons) btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    render();
  }
  const query = new URL(location.href);
  let choice = query.searchParams.get('lang');
  if (!choice) { try { choice = localStorage.getItem(key); } catch {} }
  select(choice);
  for (const btn of buttons) btn.addEventListener('click', () => {
    select(btn.dataset.lang);
    try { localStorage.setItem(key, lang); } catch {}
    {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      try { history.replaceState(null, '', url); } catch {}
    }
  });
  // The three review panels are an entirely fictional, prewritten example.
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('navigation');
  const small = matchMedia('(max-width: 1000px)');
  const destinations = Array.from(nav.querySelectorAll('a'));
  const sections = destinations.map(link => document.querySelector(link.hash));
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('use').setAttribute('href', open ? '#close' : '#bars');
  }
  menu.hidden = false;
  menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
  function closeOutside(event) {
    if (!menu.contains(event.target) && !nav.contains(event.target)) showMenu(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      showMenu(false);
      menu.focus();
    }
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) showMenu(false);
  });
  function updateNav() {
    const anchor = location.hash;
    let current = -1;
    // On wide screens About and FAQ occupy the same row.
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top < 155 && (section.id!=='faq' || anchor==='#faq' || matchMedia('(max-width: 880px)').matches)) current = i;
    });
    destinations.forEach((link, i) => {
      if (current === i) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  let frame;
  function scheduleNav() {
    if (!frame) frame = requestAnimationFrame(() => { updateNav(); frame = null; });
  }
  addEventListener('scroll', scheduleNav, {passive: true});
  addEventListener('resize', () => { if (!small.matches) showMenu(false); scheduleNav(); });
  addEventListener('hashchange', scheduleNav);
  addEventListener('load', scheduleNav);
  scheduleNav();

  const tabs = Array.from(document.querySelectorAll('.step'));
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  const group = document.querySelector('.steps');
  const stacked = matchMedia('(min-width: 881px)');
  group.setAttribute('role', 'tablist');
  function orient() {
    group.setAttribute('aria-orientation', stacked.matches ? 'vertical' : 'horizontal');
  }
  orient();
  stacked.addEventListener('change', orient);
  function activate(i) {
    tabs.forEach((tab, n) => {
      tab.tabIndex = n === i ? 0 : -1;
      tab.setAttribute('aria-selected', String(n === i));
      panels[n].hidden = n !== i;
    });
  }
  tabs.forEach((tab, i) => {
    const panel = panels[i];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.tabIndex = 0;
    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activate(i);
    });
    tab.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const next = stacked.matches ? 'ArrowDown' : 'ArrowRight';
      const prev = stacked.matches ? 'ArrowUp' : 'ArrowLeft';
      let target = i;
      switch (event.key) {
        case next: target = (i + 1) % tabs.length; break;
        case prev: target = (i + tabs.length - 1) % tabs.length; break;
        case 'Home': target = 0; break;
        case 'End': target = tabs.length - 1; break;
        case ' ': case 'Enter': break;
        default: return;
      }
      event.preventDefault();
      activate(target);
      tabs[target].focus({preventScroll: true});
    });
  });
  function showTarget() {
    const i = tabs.findIndex(tab => tab.hash === location.hash);
    if (i !== -1) {
      activate(i);
      group.scrollIntoView({block: 'start'});
    }
  }
  activate(0);
  addEventListener('hashchange', showTarget);
  showTarget();
  const preferred = document.getElementById('pilot-language');
  let explicitLanguage = false;
  preferred.addEventListener('change', () => { explicitLanguage = true; });
  function matchLanguage() {
    if (!explicitLanguage) preferred.value = lang === 'am' ? 'Amharic' : 'English';
  }
  matchLanguage();
  buttons.forEach(btn => btn.addEventListener('click', () => {
    matchLanguage();
    scheduleNav();
  }));

  function showPrivacy() { if (location.hash === '#privacy') document.getElementById('privacy').open = true; }
  document.querySelector('.pilot-privacy').addEventListener('click', () => { document.getElementById('privacy').open = true; });
  addEventListener('hashchange', showPrivacy);
  showPrivacy();
  function clearError() {
    const field = form.querySelector('[aria-invalid]');
    if (field) {
      field.removeAttribute('aria-invalid');
      if (field.name === 'message') field.setAttribute('aria-describedby', 'pilot-safety');
      else field.removeAttribute('aria-describedby');
    }
    error.remove();
  }
  form.noValidate = true;
  form.addEventListener('input', () => {
    if (state !== 'pending' && ready) { clearError(); render(''); }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!ready || state === 'pending' || form.elements.namedItem('_honey').value) return;
    clearError();
    const payload = {_subject: 'EpiWatch Ethiopia | Pilot discussion request', _template: 'table'};
    for (const name of ['name', 'email', 'organization', 'message']) {
      const field = form.elements.namedItem(name);
      const value = field.value.trim();
      if (!field.validity.valid || (field.required && !value) || value.length > field.maxLength) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', name === 'message' ? 'pilot-error pilot-safety' : 'pilot-error');
        field.after(error);
        render(name);
        field.focus();
        return;
      }
      payload[name] = value;
    }
    payload.language = preferred.value;
    payload.topic = document.getElementById('pilot-topic').value;
    if (!navigator.onLine) { render('offline'); status.focus(); return; }
    render('pending');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 90000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', referrerPolicy: 'origin', redirect: 'error', cache: 'no-store',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify(payload), signal: abort.signal
      });
      const result = await response.json();
      if (/activat|verif(?:y|ication)/i.test(result?.message || '')) render('unavailable');
      else if (response.ok && [true, 'true'].includes(result?.success)) { form.reset(); explicitLanguage = false; matchLanguage(); render('sent'); }
      else render('failed');
    } catch {
      render('failed');
    } finally {
      clearTimeout(timer);
      status.focus();
    }
  });
  // Public demonstration. Precomputed totals for invented places only.
  const samples = [[[[9,85],[10,103],[10,120],[8,96]],[[10,44],[10,58],[10,45],[10,39]],[[10,91],[9,88],[10,79],[9,65]],[[10,72],[10,110],[10,92],[10,98]],[[10,123],[9,84],[10,82],[10,91]],[[10,105],[10,112],[9,102],[9,85]],[[9,126],[10,112],[8,104],[10,97]],[[9,84],[10,100],[10,133],[10,99]],[[9,84],[10,79],[10,85],[10,112]],[[10,100],[10,130],[10,86],[10,119]],[[10,115],[10,151],[10,95],[9,105]],[[10,137],[10,106],[10,92],[10,120]]],[[[10,15],[9,15],[10,20],[10,16]],[[9,15],[9,11],[9,14],[10,15]],[[10,10],[10,12],[8,8],[10,13]],[[10,7],[8,6],[10,6],[8,6]],[[10,12],[10,12],[10,15],[10,15]],[[10,7],[10,10],[10,8],[10,9]],[[10,6],[10,5],[10,5],[9,5]],[[9,24],[10,22],[9,17],[10,20]],[[10,15],[9,13],[9,15],[10,13]],[[9,24],[10,28],[8,14],[10,26]],[[8,9],[10,13],[10,14],[10,13]],[[10,17],[10,18],[10,14],[9,12]]],[[[10,4],[8,3],[10,3],[9,3]],[[10,3],[9,3],[10,4],[10,3]],[[10,9],[8,7],[9,8],[8,11]],[[10,15],[8,11],[10,16],[10,13]],[[9,6],[9,7],[10,8],[10,6]],[[9,3],[10,2],[10,3],[10,2]],[[10,4],[9,5],[9,4],[10,5]],[[10,8],[9,7],[9,8],[10,8]],[[8,4],[10,6],[9,5],[8,3]],[[10,13],[10,14],[10,13],[10,12]],[[9,2],[8,2],[10,3],[10,2]],[[10,7],[9,5],[10,5],[9,4]]]];
  const $ = id => document.getElementById(id);
  const label = (en, am) => lang === 'am' ? am : en;
  const points = [...document.querySelectorAll('[data-point]')];
  const weeks = [...document.querySelectorAll('[data-week]')];
  const tools = [...document.querySelectorAll('[data-tool]')];
  function element(tag, text, cls) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  const locationName = i => label('Woreda ', 'ወረዳ ') + 'ABCDEFGHIJKL'[i];
  const weekName = i => label('Week ', 'ሳምንት ') + (21+i);
  let week = 3, timer;
  const district = $('district'), condition = $('condition'), play = $('animate');
  function updateAtlas() {
    const dataset = samples[condition.value];
    const id = +district.value;
    const series = dataset[id], [sent,cases] = series[week];
    const disease = condition.selectedOptions[0].textContent;
    weeks.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===week)));
    points.forEach((btn,i)=>{
      const [submits, total] = dataset[i][week];
      btn.dataset.missing = 10 - submits;
      btn.setAttribute('aria-pressed',String(id===i));
      const description=locationName(i)+label(', '+submits+' of 10 reports, '+total+' cases','፣ ከ10 ሪፖርቶች '+submits+' ደርሰዋል፣ '+total+' ታማሚዎች');
      btn.title=description;btn.setAttribute('aria-label',description);
    });
    play.setAttribute('aria-label',timer ? label('Pause weeks','አቁም') : label('Play weeks','ሳምንታትን አጫውት'));
    play.querySelector('use').setAttribute('href',timer?'#pause':'#play');
    $('chosen').textContent = disease+' · '+weekName(week);
    const summary=$('summary');
    const a=element('div',''), b=element('div','');
    a.append(element('b',cases),element('span',label('Reported cases','የተመዘገቡ ታማሚዎች')));
    b.append(element('b',sent*10+'%'),element('span',label(sent+' of 10 reports','ከ10 ሪፖርቶች '+sent+' ደርሰዋል')));
    summary.replaceChildren(element('span',locationName(id)+' · '+disease+' · '+weekName(week),'sr'),a,b);
    const bars=$('columns'), max=Math.max(1,...series.map(r=>r[1]));
    bars.replaceChildren();
    series.forEach(([reported,v],i)=>{
      const btn=element('button','');
      btn.type='button';btn.setAttribute('aria-pressed',String(i===week));
      btn.setAttribute('aria-label',weekName(i)+label(', '+v+' cases, '+reported+' reports','፣ '+v+' ታማሚዎች፣ '+reported+' ሪፖርቶች'));
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 80 53');svg.setAttribute('aria-hidden','true');
      const rect=document.createElementNS(svg.namespaceURI,'rect');
      const h=Math.max(0,Math.round(v/max*53));
      for (const [k,n] of Object.entries({height:h,y:53-h,x:0,width:80,rx:3}))rect.setAttribute(k,n);
      svg.appendChild(rect);
      btn.append(element('strong',v),svg,element('span',label('W','ሳ')+(21+i)));
      btn.addEventListener('click',()=>{stop();week=i;updateAtlas();bars.children[i].focus({preventScroll:true})});
      bars.append(btn);
    });
    let start=id<6?0:6;
    let siteTotal=0,regionCount=0;
    for (let n=start;n<start+6;n++) {
      siteTotal+=dataset[n][week][0];regionCount+=dataset[n][week][1];
    }
    const region=start ? 'II':'I';
    $('region').replaceChildren(element('b',label('Sample region ','የናሙና ክልል ')+region+' · '+(start?'G–L':'A–F')),element('span',label(regionCount+' cases · '+siteTotal+'/60 reports',regionCount+' ታማሚዎች · '+siteTotal+'/60 ሪፖርቶች')));
  }
  function stop() {clearInterval(timer);timer=null}
  for(const el of [condition,district])el.addEventListener('change',()=>{stop();updateAtlas()});
  points.forEach((btn,i)=>btn.addEventListener('click',()=>{stop();district.value=i;updateAtlas()}));
  weeks.forEach((btn,i)=>btn.addEventListener('click',()=>{stop();week=i;updateAtlas()}));
  play.addEventListener('click',()=>{
    if(timer)stop();
    else {
      if(week===3)week=0;
      timer=setInterval(()=>{week++;if(week===3)stop();updateAtlas()},1900);
    }
    updateAtlas();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden && timer){stop();updateAtlas()}});
  tools.forEach((btn,i)=>btn.addEventListener('click',()=>{
    tools.forEach((b,n)=>{b.setAttribute('aria-pressed',String(i===n));$('tool-'+n).hidden=i!==n});
    if(matchMedia('(max-width: 680px)').matches && $('tool-'+i).getBoundingClientRect().top>innerHeight-125)
      $('tool-'+i).parentElement.scrollIntoView({block:'nearest'});
  }));
  function whatIf(){
    const x=+$('late').value, total=x+96;
    const pct=Number(((total-120)/1.2).toFixed(1));
    $('scenario').textContent='96 + '+x+' = '+total+'   ·   '+(pct>0?'+':'')+pct+label('% vs week 23','% ከ23ኛው ሳምንት ጋር ሲነጻጸር');
  }
  $('late').addEventListener('input',whatIf);
  for (const link of document.querySelectorAll('a[href="#pilot-request"]')) {
    link.addEventListener('click',()=>{ $('pilot-topic').selectedIndex=+(link.dataset.intent||0); });
  }
  function localizeExtras(){updateAtlas();whatIf();renderExtra();}
  buttons.forEach(btn=>btn.addEventListener('click',localizeExtras));

  const asks=[...document.querySelectorAll('[data-ask]')];
  asks.forEach((btn,i)=>btn.addEventListener('click',()=>{
    asks.forEach((b,n)=>{b.setAttribute('aria-pressed',String(i===n));$('answer-'+n).hidden=i!==n});
  }));
  const search=$('find-indicator');
  const options=[...document.querySelectorAll('#indicators [data-token]')];
  function filter(){
    const q=search.value.trim().toLowerCase();
    let n=0;
    options.forEach(el=>{el.hidden=!el.dataset.token.includes(q);if(!el.hidden)n++});
    $('count').textContent=n ? label(n+' of '+options.length+' examples', 'ከ'+options.length+' ምሳሌዎች '+n+' ተገኝተዋል') : label('No matches. Try a different name.', 'አልተገኘም። ሌላ ስም ይሞክሩ።');
  }
  search.addEventListener('input',filter);
  document.querySelectorAll('[data-disease]').forEach(link=>link.addEventListener('click',()=>{
    stop();condition.value=link.dataset.disease;week=3;updateAtlas();
  }));
  const player=$('tour-player'), start=$('start-tour');
  const mediaRoot='media/';
  function renderExtra(){
    filter();
    document.querySelectorAll('[data-file]').forEach(a=>{
      const f=a.dataset.file;
      a.href=mediaRoot+(f==='benchmark'?'benchmark.csv':f+'-'+lang+(f==='tour'?'.mp4':'.pdf'));
    });
    const src=mediaRoot+'tour-'+lang+'.mp4';
    if(player.getAttribute('src')!==src){
      player.pause();
      player.setAttribute('src',src);
      player.hidden=true;start.hidden=false;
    }
    const canonical=document.querySelector('[rel="canonical"]');
    canonical.href='https://epiwatch-ethiopia.amplify.app/'+(lang==='am'?'?lang=am':'');
    const description = label("How EpiWatch could complement DHIS2 and ePHEM in Ethiopia. See how EPHI and the Ministry of Health could use a weekly review of synthetic malaria reports.", "ኢፒዋች ከDHIS2 እና ከePHEM ጋር እንዴት ሊሠራ እንደሚችል ይመልከቱ። ሰው ሠራሽ የወባ መረጃን የተጠቀመው ምሳሌ ሳምንታዊ ግምገማው ለEPHI እና ለጤና ሚኒስቴር ሊኖረው የሚችለውን ጥቅም ያሳያል።");
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
  }
  start.addEventListener('click',async ()=>{
    start.hidden=true;player.hidden=false;player.focus({preventScroll:true});
    try{await player.play()}catch{if(player.error)$('tour').querySelector('details').open=true}
  });
  player.addEventListener('error',()=>{if(!player.hidden)$('tour').querySelector('details').open=true});
  for(const a of document.querySelectorAll('.reply a,.tool-results a,.map-readout a,.snapshot')){
    a.addEventListener('click',()=>{if(a.hash==='#review')activate(0);else if(a.hash===location.hash)showTarget()});
  }

  localizeExtras();
  // Only update an existing worker for this directory. New visitors do not install one.
  if ('serviceWorker' in navigator) {
    const base = new URL('./', location.href);
    navigator.serviceWorker.getRegistration(base.href).then(reg => {
      if (reg?.scope === base.href && reg.active?.scriptURL.split('?')[0] === new URL('sw.js', base).href) return reg.update();
    }).catch(() => {});
  }
})();
