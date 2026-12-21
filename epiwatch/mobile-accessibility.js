/* EpiWatch build: 2026-12-21-r4 */
(function (host) {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const number = value => Number.isFinite(value) ? new Intl.NumberFormat('en').format(value) : 'Unavailable';
  const valueText = (value, format) => Number.isFinite(value) ? escape(format ? format(value) : number(value)) : 'Unavailable';
  function trendTable({series, key, label, scope = '', format}) {
    const title = `${label} by week${scope ? ' · ' + scope : ''}`;
    return `<details id="weekly-trend-data" class="chart-data"><summary>View weekly trend as table</summary>
<div class="scroll" tabindex="0" role="region" aria-label="Weekly trend data table"><table class="grid" data-chart-table="weekly">
<caption>${escape(title)}</caption><thead><tr><th scope="col">Week</th><th scope="col">${escape(label)}</th><th scope="col">Reports received / expected</th><th scope="col">Usable counts</th></tr></thead>
<tbody>${series.map(row => `<tr><th scope="row"><button class="link" type="button" data-week="${escape(row.week)}" aria-label="Inspect ${escape(row.week)}">${escape(row.week)}</button></th><td>${valueText(row[key], format)}</td><td>${number(row.received)} / ${number(row.expected)}</td><td>${number(row.valid)}</td></tr>`).join('')}</tbody></table></div>
<p class="hint">Select a week to inspect it. Unavailable means no usable value; zero is a reported zero. Scroll the table to read all columns.</p></details>`;
  }
  function forecastTable({series, results, label, scope = '', format}) {
    const title = `${label}: observed and forecast${scope ? ' · ' + scope : ''}`;
    const past = series.map(row => `<tr><th scope="row">${escape(row.week)}</th><td>Observed</td><td>${valueText(row.cases, format)}</td><td>Not applicable</td><td>${Number.isFinite(row.cases) ? 'Reported' : 'No usable count'}</td></tr>`);
    const future = results.map(row => `<tr><th scope="row">${escape(row.week)}</th><td>${row.h}-week forecast${row.methodLabel?' · '+escape(row.methodLabel):''}</td><td>${row.ok ? valueText(row.prediction, format) : 'Withheld'}</td><td>${row.ok ? valueText(row.low, format) + '–' + valueText(row.high, format) : 'Unavailable'}</td><td>${escape(row.ok ? 'Estimate, not an observed count' : row.reason || 'Insufficient eligible data')}</td></tr>`);
    return `<details id="forecast-chart-data" class="chart-data"><summary>View forecast as table</summary>
<div class="scroll" tabindex="0" role="region" aria-label="Forecast data table"><table class="grid" data-chart-table="forecast">
<caption>${escape(title)}</caption><thead><tr><th scope="col">Week</th><th scope="col">Series</th><th scope="col">Count</th><th scope="col">Historical error range</th><th scope="col">Availability</th></tr></thead><tbody>${past.concat(future).join('')}</tbody></table></div>
<p class="hint">Forecast ranges summarize historical error, not guaranteed bounds. Unavailable values are not zero. Scroll the table to read all columns.</p></details>`;
  }
  function refresh(container = document) {
    container.querySelectorAll('.scroll, .table-scroll').forEach(region => {
      const table = region.querySelector('table');
      if (!table) return;
      if (!region.hasAttribute('tabindex')) region.tabIndex = 0;
      if (!region.hasAttribute('role')) region.setAttribute('role', 'region');
      if (!region.hasAttribute('aria-label') && !region.hasAttribute('aria-labelledby')) {
        const title = table.caption?.textContent || table.getAttribute('aria-label') || region.closest('section')?.querySelector('h2, h3')?.textContent || 'Data table';
        region.setAttribute('aria-label', title.trim() + ' · scroll to read all columns');
      }
    });
    const nav = container.querySelector('header nav');
    if (!nav) return;
    nav.setAttribute('aria-label', 'Primary navigation');
    const active = nav.querySelector('[aria-current="page"]');
    if (active && nav.scrollWidth > nav.clientWidth) {
      const viewport = nav.getBoundingClientRect(), selected = active.getBoundingClientRect();
      if (selected.left < viewport.left) nav.scrollLeft -= viewport.left - selected.left + 4;
      else if (selected.right > viewport.right) nav.scrollLeft += selected.right - viewport.right + 4;
    }
  }
  const api = Object.freeze({trendTable, forecastTable, refresh});
  if (typeof module === 'object' && module.exports) module.exports = api;
  host.EpiWatchAccessibility = api;
  if (typeof document === 'undefined') return;
  // Preserve filters and the current route when using the existing skip link.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a.skip[href="#content"]');
    const main = link && document.getElementById('content');
    if (!main) return;
    event.preventDefault();
    main.focus({preventScroll:true});
    main.scrollIntoView({block:'start',behavior:'instant'});
  });
  document.addEventListener('toggle', event => {
    if (event.target.matches?.('details[open]')) refresh(event.target);
  }, true);
  let resizeFrame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => refresh());
  });
})(typeof globalThis === 'object' ? globalThis : this);
