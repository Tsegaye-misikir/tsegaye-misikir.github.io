/* EpiWatch build: 2026-12-22-r1 */
/* Browser adapter. Uses the active source, single condition and geography. */
'use strict';
const seasonalCache = new WeakMap();
function seasonalBaseline(cutoff = model.cutoff) {
  let cache = seasonalCache.get(raw);
  if (!cache) { cache = new Map(); seasonalCache.set(raw, cache); }
  const key = JSON.stringify([getRevisionKey(), condition, area, cutoff]);
  if (cache.has(key)) return cache.get(key);
  const meta = byCondition.get(condition);
  const year = +String(cutoff).slice(0, 4), suffix = String(cutoff).slice(4);
  const weeks = new Set(raw.weeks);
  const candidates = Array.from({ length: 6 }, (_, i) => String(year - i) + suffix);
  const records = condition === ALL || meta?.kind !== 'condition' ? [] : candidates.filter(w => weeks.has(w)).flatMap(w => rowsOf(w, [condition]));
  const result = EpiWatchSeasonal.evaluate({ condition, kind: meta?.kind || 'aggregate', cutoff, records, scope: area });
  if (cache.size >= 96) cache.clear();
  cache.set(key, result);
  return result;
}
function seasonalRecentSeries() {
  return model.series.slice(-12).map(point => seasonalBaseline(point.week));
}
function seasonalChart(series) {
  const values = series.flatMap(point => [point.current.complete ? point.current.cases : null, point.mean, point.maximum]).filter(Number.isFinite);
  if (!values.length) return '';
  const width = 760, height = 200, left = 55, top = 14, bottom = 164, right = 738;
  const maximum = Math.max(1, ...values), x = i => left + i * (right - left) / Math.max(1, series.length - 1), y = value => bottom - value / maximum * (bottom - top);
  const path = getter => series.map((point, i) => {
    const value = getter(point);
    return Number.isFinite(value) ? `${i && Number.isFinite(getter(series[i - 1])) ? 'L' : 'M'}${x(i).toFixed(1)},${y(value).toFixed(1)}` : '';
  }).join(' ');
  const ranges = series.map((point, i) => Number.isFinite(point.minimum) ? `<line x1="${x(i)}" y1="${y(point.minimum)}" x2="${x(i)}" y2="${y(point.maximum)}" class="seasonal-range"/><circle cx="${x(i)}" cy="${y(point.mean)}" r="3.5" class="seasonal-mean-dot"/>` : '').join('');
  const dots = series.map((point, i) => point.current.complete ? `<circle cx="${x(i)}" cy="${y(point.current.cases)}" r="3" class="seasonal-current-dot"/>` : '').join('');
  return `<div class="seasonal-chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="seasonal-chart-title seasonal-chart-desc"><title id="seasonal-chart-title">${esc(condition)} reported cases and same-week seasonal reference</title><desc id="seasonal-chart-desc">Current counts are shown only for complete weeks. Teal dots show historical means, with vertical bars for the observed historical range. Gaps indicate insufficient data. Exact values are in the table immediately below.</desc><line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" class="seasonal-axis"/><text x="${left - 8}" y="${top + 5}" text-anchor="end">${n(maximum)}</text><text x="${left - 8}" y="${bottom + 4}" text-anchor="end">0</text>${ranges}<path d="${path(point => point.mean)}" class="seasonal-mean-line"/><path d="${path(point => point.current.complete ? point.current.cases : null)}" class="seasonal-current-line"/>${dots}<text x="${left}" y="190">${esc(series[0]?.cutoff || '')}</text><text x="${right}" y="190" text-anchor="end">${esc(series[series.length - 1]?.cutoff || '')}</text></svg><div class="seasonal-legend"><span><i class="seasonal-key-current"></i>Current counts</span><span><i class="seasonal-key-mean"></i>Historical mean</span><span><i class="seasonal-key-range"></i>Historical min–max</span></div></div>`;
}
function seasonalPanel() {
  if (condition === ALL || byCondition.get(condition)?.kind !== 'condition') return '';
  const baseline = seasonalBaseline(), series = seasonalRecentSeries();
  const compared = { above_range: 'Above the observed historical range', below_range: 'Below the observed historical range', within_range: 'Within the observed historical range' };
  const currentText = baseline.current.complete ? n(baseline.current.cases) : 'Unavailable';
  const evidence = baseline.years.map(point => `<tr><th scope="row">${esc(point.week)}</th><td>${n(point.cases)}</td><td>${n(point.valid)} / ${n(point.expected)}</td><td>${pct(point.coverage)}</td><td>${point.eligible ? 'Eligible' : 'Excluded'}</td><td>${esc(point.reason)}</td></tr>`).join('');
  const recent = series.map(point => `<tr><th scope="row">${esc(point.cutoff)}</th><td>${point.current.complete ? n(point.current.cases) : 'Unavailable'}</td><td>${decimal(point.mean)}</td><td>${decimal(point.median)}</td><td>${Number.isFinite(point.minimum) ? n(point.minimum) + '–' + n(point.maximum) : '–'}</td><td>${point.eligibleYears} / 5</td><td>${esc(point.label)}</td></tr>`).join('');
  return `<section id="seasonal-baseline" class="panel seasonal-panel" aria-labelledby="seasonal-heading"><div class="seasonal-heading"><div><span class="eyebrow">Disease-specific history</span><h2 id="seasonal-heading">Seasonal reference</h2><p>${esc(condition)} · ${esc(locationName())} · ${esc(model.cutoff)} only</p></div><div class="seasonal-actions"><button type="button" class="btn" id="seasonal-export">Export seasonal evidence</button><button type="button" class="btn" id="seasonal-sample">Download fictional history CSV</button></div></div><div class="seasonal-notice" role="status"><strong>${esc(baseline.label)}</strong><p>${esc(baseline.reason)}${demo ? ' The built-in demo contains only 49 weeks in one year, so it cannot provide a historical seasonal baseline.' : ''}</p></div><div class="seasonal-stats"><div><span>Current week cases</span><strong>${currentText}</strong><small>${n(baseline.current.valid)} / ${n(baseline.current.expected)} usable reports · ${pct(baseline.current.coverage)}</small></div><div><span>Historical mean</span><strong>${decimal(baseline.mean)}</strong><small>Same ISO week, prior five years</small></div><div><span>Historical median</span><strong>${decimal(baseline.median)}</strong><small>${baseline.eligibleYears} / 5 eligible years</small></div><div><span>Observed historical range</span><strong>${Number.isFinite(baseline.minimum) ? n(baseline.minimum) + '–' + n(baseline.maximum) : '–'}</strong><small>Minimum to maximum</small></div></div>${baseline.comparison ? `<p class="seasonal-comparison">${esc(compared[baseline.comparison])}. Difference from mean: ${baseline.delta > 0 ? '+' : ''}${decimal(baseline.delta)} cases${baseline.ratio === null ? '; ratio unavailable because the historical mean is zero' : '; ' + decimal(baseline.ratio) + '× the mean'}. This does not determine alert status.</p>` : ''}<details class="seasonal-details" open><summary>Historical eligibility for ${esc(model.cutoff)}</summary><div class="table-scroll"><table><caption>Same ISO week in the five previous years; excluded observations do not enter the statistics.</caption><thead><tr><th scope="col">Week</th><th scope="col">Usable case subtotal</th><th scope="col">Usable / expected units</th><th scope="col">Usable coverage</th><th scope="col">Eligibility</th><th scope="col">Evidence</th></tr></thead><tbody>${evidence}</tbody></table></div></details><details class="seasonal-details" ${series.some(point => point.mean !== null) ? 'open' : ''}><summary>Recent 12 weeks: comparison chart and accessible table</summary>${seasonalChart(series)}<div class="table-scroll"><table><caption>One comparison per week. Unavailable current counts and ineligible references are not replaced with zero.</caption><thead><tr><th scope="col">Week</th><th scope="col">Current cases</th><th scope="col">Historical mean</th><th scope="col">Historical median</th><th scope="col">Historical min–max</th><th scope="col">Eligible years</th><th scope="col">Status</th></tr></thead><tbody>${recent}</tbody></table></div></details><details class="seasonal-details"><summary>Method, limits and importing history</summary><p>Each current and historical week must have 100% usable reports and exactly the same expected reporting-unit roster. At least three of the preceding five years are required; three or four years are labelled a partial reference. These are EpiWatch research settings, not national alert thresholds. Late reports and consolidated duplicates can contribute usable counts; missing and inconsistent reports cannot. Raw duplicate unit rows are excluded.</p><p>Current and future years never enter the reference. A missing ISO week 53 has no substitute. Historical outbreak periods are not automatically removed. Counts are not adjusted for changing population, case definitions, testing, care seeking or reporting-unit boundaries. Review those factors before interpreting a comparison.</p><p>Import a standard multi-year reporting CSV through Manage data. Supply explicit Missing rows or a reporting roster for expected units; unobserved units cannot be inferred. Downloading the fictional history file does not change your current data. It contains two training districts and six years of simulated malaria and measles reports; import it only to exercise the feature.</p><p><a href="SEASONAL.md">Full method and CSV instructions</a> · <a href="https://cerphi.gov.et/wp-content/uploads/2025/06/PHEM_Guideline_Second_Edition_December_2022-5_compressed.pdf#page=78" target="_blank" rel="noopener">Ethiopia PHEM guideline, Table 4-5</a>. The existing national malaria rule remains unassessed; this descriptive reference does not validate its required baseline.</p></details></section>`;
}
function seasonalSafeCSV(rows) {
  return csvRows(rows.map(row => row.map(value => typeof value === 'string' && /^\s*[=+\-@]/.test(value) ? "'" + value : value)));
}
function exportSeasonalEvidence() {
  const baseline = seasonalBaseline();
  const common = [demo ? 'Simulated demo' : 'Local reporting CSV', getRevisionKey(), condition, locationName(), baseline.cutoff, baseline.method];
  const rows = [['Source', 'Source revision', 'Condition', 'Scope', 'Reference week', 'Method', 'Observation', 'Week', 'Cases or usable subtotal', 'Usable units', 'Expected units', 'Usable coverage percent', 'Eligible for reference', 'Reason', 'Assessment status', 'Eligible prior years', 'Mean', 'Median', 'Minimum', 'Maximum', 'Comparison', 'Difference from mean', 'Ratio to mean']];
  const summary = [baseline.status, baseline.eligibleYears, baseline.mean, baseline.median, baseline.minimum, baseline.maximum, baseline.comparison, baseline.delta, baseline.ratio];
  rows.push([...common, 'Current', baseline.cutoff, baseline.current.cases, baseline.current.valid, baseline.current.expected, baseline.current.coverage, '', baseline.current.reason || baseline.reason, ...summary]);
  for (const point of baseline.years) rows.push([...common, 'Historical', point.week, point.cases, point.valid, point.expected, point.coverage, point.eligible ? 'Yes' : 'No', point.reason, ...summary]);
  save('seasonal-evidence.csv', seasonalSafeCSV(rows));
}
function downloadSeasonalSample() {
  const rows = [['week', 'region', 'zone', 'woreda', 'condition', 'cases', 'deaths', 'status']];
  for (let year = 2021; year <= 2026; year++) {
    const last = year === 2026 ? 49 : EpiWatchSeasonal.weeksIn(year);
    for (let w = 1; w <= last; w++) for (let district = 0; district < 2; district++) for (const name of ['Malaria', 'Measles']) {
      const wave = (1 + Math.sin((w - 25) * Math.PI * 2 / 52)) / 2;
      const value = name === 'Malaria' ? Math.round(35 + 70 * wave + district * 12 + (year - 2021) * 3) : Math.round(2 + 5 * (1 - wave) + district);
      const cases = value + (year === 2026 && w >= 47 ? (name === 'Malaria' ? 55 : 8) : 0);
      rows.push([year + '-W' + String(w).padStart(2, '0'), 'Training Region', 'Training Zone', 'Training District ' + (district ? 'B' : 'A'), name, cases, 0, 'On time']);
    }
  }
  save('FICTIONAL-seasonal-history-2021-2026.csv', seasonalSafeCSV(rows));
}
document.addEventListener('click', event => {
  if (event.target.closest('#seasonal-export')) exportSeasonalEvidence();
  if (event.target.closest('#seasonal-sample')) downloadSeasonalSample();
});
