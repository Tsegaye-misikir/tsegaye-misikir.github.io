(() => {
  'use strict';
  // Only the language controls and the enquiry form run on this page.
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
    document.title = lang === 'am' ? 'ኢፒዋች ኢትዮጵያ · የግል ማሳያ ይጠይቁ' : title;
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
    if (query.searchParams.has('lang')) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  });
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
      else if (response.ok && [true, 'true'].includes(result?.success)) { form.reset(); render('sent'); }
      else render('failed');
    } catch {
      render('failed');
    } finally {
      clearTimeout(timer);
      status.focus();
    }
  });
  // Only update an existing worker for this directory. New visitors do not install one.
  if ('serviceWorker' in navigator) {
    const base = new URL('./', location.href);
    navigator.serviceWorker.getRegistration(base.href).then(reg => {
      if (reg?.scope === base.href && reg.active?.scriptURL.split('?')[0] === new URL('sw.js', base).href) return reg.update();
    }).catch(() => {});
  }
})();
