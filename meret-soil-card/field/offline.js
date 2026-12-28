// Meret public demonstration. Only fictional registration drafts are saved.
(() => {
  'use strict';
  const storageKey = 'meret.public.drafts.v1';
  const form = document.getElementById('enroll');
  const notice = document.getElementById('notice');
  const connection = document.getElementById('connection');
  const cacheStatus = document.getElementById('cacheStatus');
  const field = name => form.elements.namedItem(name);

  function show(message, error = false) {
    notice.classList.toggle('error', error);
    notice.textContent = message;
    notice.focus();
  }

  function updateConnection() {
    connection.textContent = navigator.onLine
      ? 'Connection detected. Return to the register to review and sync each draft manually.'
      : 'When connected, return to the register to review and sync each draft manually.';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const payload = {
      coop: field('coop').value,
      member: field('member').value,
      language: field('language').value,
      consent: field('consent').checked,
      trial: field('trial').checked,
      plot: field('plot').value,
      area: field('area').valueAsNumber,
      crop: field('crop').value,
      block: field('block').value,
    };
    const { coop, member, language, consent, trial, plot, area, crop, block } = payload;
    if (![member, plot, block].every(value => typeof value === 'string') ||
        !['A', 'B'].includes(coop) || !/^(?!0000)[0-9]{4}$/.test(member) ||
        !['am', 'om', 'en'].includes(language) || consent !== true || typeof trial !== 'boolean' ||
        !/^(?!00)[0-9]{2}$/.test(plot) || !/^(0[1-9]|1[0-2])$/.test(block) ||
        !Number.isFinite(area) || area < 0.01 || area > 20 || Math.round(area * 100) / 100 !== area ||
        !['maize', 'teff', 'wheat', 'sorghum', 'barley', 'bean'].includes(crop)) {
      show('Check the codes, consent and plot details before saving.', true);
      return;
    }
    try {
      const drafts = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (!Array.isArray(drafts)) throw new Error('Invalid draft list.');
      if (drafts.some(draft => draft?.op === 'enroll' &&
          draft.payload?.coop === coop && draft.payload?.member === member)) {
        show('This cooperative and member code already have a draft here. Review it in the register when connected.', true);
        return;
      }
      drafts.push({ key: crypto.randomUUID(), op: 'enroll', payload });
      localStorage.setItem(storageKey, JSON.stringify(drafts));
    } catch {
      show('Draft could not be saved. Keep this page open and check browser storage before trying again.', true);
      return;
    }
    form.reset();
    show('Draft saved on this device. Review it in the register before syncing.');
  });

  async function enableOfflineForm() {
    if (!navigator.onLine || !('serviceWorker' in navigator)) return;
    try {
      await navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' });
    } catch {
      cacheStatus.textContent = 'Offline reopening is unavailable. Keep this form open to continue.';
    }
  }

  window.addEventListener('online', () => {
    updateConnection();
    enableOfflineForm();
  });
  window.addEventListener('offline', updateConnection);
  updateConnection();
  document.getElementById('save').disabled = false;
  enableOfflineForm();
})();
