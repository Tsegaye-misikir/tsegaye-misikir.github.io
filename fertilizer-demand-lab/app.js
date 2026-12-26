import {createPlanner,planningViews} from './planner.js?v=2';
import { analyze, MODELS } from './engine.js?v=2';
import { makeDemoData } from './demo-data.js?v=2';
import { GEOGRAPHY_META, REGIONS, WOREDAS } from './geography.js';
import { createGeographyIndex, geographicOptions, filterGeographicRecords, geographyCoverage } from './geography-view.js';

const geographyIndex = createGeographyIndex(WOREDAS, REGIONS);
const geographyFor = (row) => geographyIndex.match(row);
const geographyDescription = (row) => { const geo = geographyFor(row); return geo.zoneName + ' · ' + row.region; };
const geographyIdentity = (row) => { const geo = geographyFor(row); return geo.status === 'matched' ? geo.pcode + (geo.sourceStatus === 'documented-unmapped' ? ' · documented, unmapped' : '') : String(row.districtId || row.district_id || '') + ' · unverified geography'; };
const geographicScopeLabel = () => [state.region || 'All regions and administrations', $('zoneFilter').selectedOptions[0]?.textContent || 'All zones', $('woredaFilter').selectedOptions[0]?.textContent || 'All woredas / admin units', state.product || 'All products'].join(' / ');
import { parseCSV, toCSV, makeTemplateCSV, MAX_FILE_BYTES, MAX_DATA_ROWS } from './csv.js?v=2';
import { scenarioFor, summarizeScenario, scenarioKey } from './planning.js';

const $ = (id) => document.getElementById(id);
const known = (value) => typeof value === 'number' && Number.isFinite(value);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (value, digits = 0) => known(value) ? new Intl.NumberFormat('en-US', {maximumFractionDigits:digits, minimumFractionDigits:0}).format(value) : '—';
const pct = (value, digits = 1) => known(value) ? fmt(value, digits) + '%' : '—';
const signed = (value, digits = 1) => known(value) ? (value > 0 ? '+' : '') + fmt(value, digits) : '—';
const sumKnown = (values) => { const valid = values.filter(known); return valid.length ? valid.reduce((sum, value) => sum + value, 0) : null; };
const compact = (value) => !known(value) ? '—' : Math.abs(value) >= 1e6 ? fmt(value / 1e6, 1) + 'm' : Math.abs(value) >= 1e3 ? fmt(value / 1e3, 1) + 'k' : fmt(value, 1);
const metricNumber = (value) => known(value) && Math.abs(value) >= 1e7 ? compact(value) : fmt(value);
const plural = (count, one, many = one + 's') => count === 1 ? one : many;
const modelLabel = (id) => id === 'product_median' ? 'Product cohort median (fallback)' : MODELS.find((model) => model.id === id)?.label || 'Unavailable';
const flagText = (flag) => typeof flag === 'string' ? flag : flag?.message || flag?.label || 'Review this input';
const issueClass = (level) => /error|critical|invalid/i.test(level) ? 'pill-red' : /warn/i.test(level) ? 'pill-amber' : 'pill-blue';
const sourceLabel = () => state.synthetic ? 'Real administrative names · synthetic fertilizer data' : 'Imported data · unverified';
const forecastRows = () => state.report?.forecasts || [];
const activeModel = () => state.report?.selection?.modelId || (state.modelId === 'auto' ? null : state.modelId);
const activeScore = () => state.report?.models?.find((model) => model.id === activeModel()) || {};
const noteKey = (row) => JSON.stringify([state.forecastSeason, scenarioKey(row)]);
const rowScenario = (row) => scenarioFor(row, { ...state.scenario, stockOverride:state.scenario.stockOverrides[scenarioKey(row)] ?? null });
const currentScenario = () => summarizeScenario(forecastRows(), state.scenario);
const baseScenario = () => summarizeScenario(forecastRows());

const icons = {
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.01"/>',
  chart:'<path d="M4 20V10m8 10V4m8 16v-7M2 20h20"/>',
  box:'<path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10"/>',
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  grain:'<path d="M12 21V9m0 6C6 15 4 12 4 7c6 0 8 3 8 8Zm0-6c0-5 3-7 8-7 0 5-3 7-8 7Z"/>',
  upload:'<path d="M12 16V3m-4 4 4-4 4 4M4 15v6h16v-6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  left:'<path d="m15 6-6 6 6 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  file:'<path d="M5 3h10l5 5v13H5V3Zm10 0v6h5M8 13h9m-9 4h6"/>',
  check:'<path d="m5 12 4 4L19 6"/>'
};
const icon = (name) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.info) + '</svg>';
const pill = (text, type = '') => '<span class="pill ' + type + '">' + esc(text) + '</span>';
const views = {
  ...planningViews,
  overview:{label:'Overview', title:'Fertilizer demand outlook', description:'Compare projected purchases and planned stock across Ethiopia.'},
  models:{label:'Model evaluation', title:'Test the forecast before trusting it.', description:'Compare five methods using forward validation and a separate final holdout.'},
  quality:{label:'Data quality', title:'Better forecasts begin with the data.', description:'Inspect missing targets, censored demand, dated inputs, and your local CSV import.'},
  pilot:{label:'Pilot scorecard', title:'Separate prediction from field impact.', description:'Review measured model performance, explore stock assumptions, and define the evidence a pilot must collect.'},
  method:{label:'Method & sources', title:'Every assumption, in the open.', description:'Understand the target, modeling choices, validation limits, and the purpose of this independent prototype.'}
};

const state = {
  records:[], report:null, synthetic:true, filename:'National synthetic demonstration data',
  forecastSeason:2027, region:'', zone:'', woreda:'', product:'', modelId:'auto',
  view:views[location.hash.slice(1)] ? location.hash.slice(1) : 'overview',
  search:'', sort:'forecast-desc', tablePage:1, issuePage:1, issueLevel:'',
  notes:new Map(), scenario:{demandAdjustmentPct:0, stockAdjustmentPct:0, stockOverrides:Object.create(null)},
  importMessages:null, selectedKey:null, previousFocus:null, toastTimer:null, error:null
};
const planner=createPlanner({state,esc,geographyFor,modelLabel,downloadText,sourceLabel,geographicScopeLabel,renderView,openDrawer});
let chartSerial = 0;
const TABLE_PAGE_SIZE = 8;
const ISSUE_PAGE_SIZE = 12;

function scopeRecords() {
  return filterGeographicRecords(state.records, state, geographyIndex);
}
function resetScenarioState() {
  state.scenario = {demandAdjustmentPct:0, stockAdjustmentPct:0, stockOverrides:Object.create(null)};
}
function inferSeason(records) {
  const observed = records.filter((row) => Number.isInteger(row.season) && known(row.sales_qtl)).map((row) => row.season);
  const latest = observed.length ? Math.max(...observed) : null;
  const future = records.filter((row) => Number.isInteger(row.season) && !known(row.sales_qtl) && (latest === null || row.season > latest)).map((row) => row.season);
  const value = future.length ? Math.max(...future) : latest === null ? 2027 : latest + 1;
  return Math.max(1900, Math.min(2200, value));
}
function loadDemo(announce = false) {
  const demo = makeDemoData();
  setDataset(demo.records, {synthetic:true, filename:'National synthetic demonstration data', forecastSeason:demo.metadata?.forecastSeason || inferSeason(demo.records)});
  state.importMessages = null;
  recompute();
  if (announce) toast('Demo restored. Imported data, stock assumptions, and session notes were cleared.');
}
function setDataset(records, metadata) {
  closeDrawer(false);
  state.records = records;
  state.synthetic = metadata.synthetic;
  state.filename = metadata.filename;
  state.forecastSeason = metadata.forecastSeason;
  state.region = '';
  state.zone = '';
  state.woreda = '';
  state.product = '';
  state.modelId = 'auto';
  state.search = '';
  state.sort = 'forecast-desc';
  state.tablePage = 1;
  state.issuePage = 1;
  state.issueLevel = '';
  state.notes.clear();
  resetScenarioState();
  populateFilters();
}
function populateFilters() {
  const values = (key) => [...new Set(state.records.map((row) => row[key]).filter((value) => typeof value === 'string' && value.trim()))].sort((a, b) => a.localeCompare(b));
  const option = (value, label) => '<option value="' + esc(value) + '">' + esc(label) + '</option>';
  const geography = geographicOptions(state.records, state, geographyIndex);
  const groupLabels = {region:'Regional states', city_administration:'City administrations', contested:'Contested source grouping', unverified:'Imported / unverified region labels'};
  $('regionFilter').innerHTML = option('', 'All regions and administrations') + Object.entries(groupLabels).map(([type, label]) => {
    const entries = geography.regions.filter((region) => region.type === type);
    return entries.length ? '<optgroup label="' + esc(label) + '">' + entries.map((region) => option(region.value, region.name)).join('') + '</optgroup>' : '';
  }).join('');
  $('zoneFilter').innerHTML = option('', 'All zones') + geography.zones.map((zone) => option(zone.value, zone.name + (state.region ? '' : ' · ' + zone.region) + (zone.pcode ? ' · ' + zone.pcode : ''))).join('');
  $('woredaFilter').innerHTML = option('', 'All woredas / admin units') + geography.woredas.map((woreda) => option(woreda.value, woreda.name + ' · ' + woreda.pcode + (state.zone ? '' : ' · ' + woreda.zone) + (woreda.status === 'matched' ? '' : ' · unverified'))).join('');
  $('productFilter').innerHTML = option('', 'All products') + values('product').map((value) => option(value, value)).join('');
  $('modelFilter').innerHTML = option('auto', 'Automatic · historical validation') + MODELS.map((model) => option(model.id, model.label)).join('');
  $('regionFilter').value = state.region;
  $('zoneFilter').value = state.zone;
  $('woredaFilter').value = state.woreda;
  $('productFilter').value = state.product;
  $('modelFilter').value = state.modelId;
  $('seasonFilter').value = String(state.forecastSeason);
}

function recompute() {
  state.error = null;
  try {
    state.report = analyze(scopeRecords(), {forecastSeason:state.forecastSeason, modelId:state.modelId});
    state.tablePage = 1;
    state.issuePage = 1;
    updateChrome();
    renderView();
  } catch (error) {
    state.error = error instanceof Error ? error.message : 'The selected data could not be analyzed.';
    updateChrome();
    $('main-content').innerHTML = '<div class="empty-state"><h2>This analysis needs a correction.</h2><p>' + esc(state.error) + '</p><p>Check your planning season and CSV fields, or restore the synthetic demo.</p><button class="button button-primary" data-action="reset-demo">Restore demo data</button></div>';
    $('exportButton').disabled = true;
    $('printButton').disabled = true;
  }
}
function updateChrome() {
  const view = views[state.view];
  $('breadcrumbView').textContent = view.label;
  $('pageTitle').textContent = view.title;
  $('pageDescription').textContent = view.description;
  $('seasonDisplay').textContent = String(state.forecastSeason);
  $('selectionText').textContent=[state.region || 'All regions',state.zone?$('zoneFilter').selectedOptions[0]?.textContent:'',state.woreda?$('woredaFilter').selectedOptions[0]?.textContent:'',state.product || 'All products',(state.modelId==='auto'?'Auto · ':'')+modelLabel(activeModel())].filter(Boolean).join('   /   ');
  if(state.view==='models')$('scopeDetails').open=true;
  $('datasetBadge').classList.toggle('imported', !state.synthetic);
  $('datasetBadge').innerHTML = '<span class="status-dot" aria-hidden="true"></span>' + (state.synthetic ? 'Synthetic demo data' : 'Imported data · unverified');
  $('dataNotice').classList.toggle('imported-notice', !state.synthetic);
  $('dataNotice').innerHTML = icon('info') + '<p>' + (state.synthetic
    ? '<strong>Real administrative names · synthetic fertilizer data.</strong> All quantities are simulated. No EABC records or local estimates.'
    : '<strong>Imported data · unverified.</strong> Processed locally in this browser. Model output does not establish data validity or field impact.') + '</p><button class="text-button" data-view="method">Read the method</button>';
  const count = state.report?.quality?.issues?.length || 0;
  $('qualityCount').textContent = String(count);
  $('qualityCount').hidden = count === 0;
  const scope = scopeRecords();
  const coverage = geographyCoverage(scope, geographyIndex);
  const groups = [];
  if (coverage.regionCount) groups.push(fmt(coverage.regionCount) + ' ' + plural(coverage.regionCount, 'regional state'));
  if (coverage.cityCount) groups.push(fmt(coverage.cityCount) + ' ' + plural(coverage.cityCount, 'city administration'));
  if (coverage.contestedCount) groups.push(fmt(coverage.contestedCount) + ' separate contested source ' + plural(coverage.contestedCount, 'group'));
  $('geographySummary').textContent = (groups.length ? groups.join(' · ') : 'No matched administrative source groups') + (coverage.unverifiedCount ? ' · ' + fmt(coverage.unverifiedCount) + ' unverified unit identities' : '') + '. Source coverage includes urban sub-cities; lower-level urban woredas are not separately listed.';
  const districtCount = new Set(forecastRows().map((row) => row.districtId)).size;
  $('scopeLabel').textContent = fmt(coverage.zoneCount) + ' ' + plural(coverage.zoneCount, 'zone') + ' · ' + fmt(districtCount) + ' woredas / admin units · ' + fmt(forecastRows().length) + ' product series · ' + fmt(scope.length) + ' rows in scope';
  $('exportButton').disabled = !forecastRows().length || !!state.error;
  $('printButton').disabled = !state.report || !!state.error;
  document.querySelectorAll('.nav-item').forEach((button) => {
    const selected = button.dataset.view === state.view;
    button.classList.toggle('is-active', selected);
    if (selected) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
}
function changeView(view, moveFocus = false) {
  if (!views[view]) return;
  closeDrawer(false);
  state.view = view;
  history.replaceState(null, '', '#' + view);
  setNav(false);
  updateChrome();
  renderView();
  if (moveFocus) { $('main-content').focus({preventScroll:true}); window.scrollTo(0,0); }
}
function renderView() {
  if (state.error) return;
  planner.update();
  const renderers = {...planner.views,overview:renderOverview, models:renderModels, quality:renderQuality, pilot:renderPilot, method:renderMethod};
  $('main-content').innerHTML = renderers[state.view]();
  if (state.view === 'overview') renderDistrictTable();
  planner.draw();
  if (state.view === 'quality') {
    renderIssues();
    bindUploadZone();
  }
  if (state.view === 'pilot') updateScenarioOutputs();
}
function metricCard(label, value, unit, foot, name = 'chart', primary = false) {
  return '<div class="metric-card' + (primary ? ' primary-metric' : '') + '"><div class="metric-label"><span>' + esc(label) + '</span><span class="metric-icon">' + icon(name) + '</span></div><div class="metric-value">' + esc(value) + (unit ? '<span class="metric-unit">' + esc(unit) + '</span>' : '') + '</div><div class="metric-foot">' + foot + '</div></div>';
}
function emptyForecasts() {
  return '<div class="empty-state"><h2>No forecast series in this scope.</h2><p>Select another region or product, review the data quality report, or import historical and planning rows using the template.</p><button class="button button-secondary" data-view="quality">Review data</button></div>';
}
function renderOverview() {
  const rows = forecastRows();
  const score = activeScore();
  const base = baseScenario();
  const usable = rows.filter((row) => known(row.forecast));
  const complete = usable.length === rows.length;
  const quality = state.report.quality;
  const issueCount = quality.issues?.length || 0;
  const coverage = base.coveragePct ?? base.knownStockCoveragePct;
  const coverageFoot = base.complete ? 'Recorded planned stock ÷ forecast' : fmt(base.knownStockCount) + ' known-stock series · partial scope';
  const latest = state.report.meta.latestObservedSeason;
  const previousRows = rows.filter((row) => known(row.forecast) && known(row.lastDemand) && row.lastDemandSeason === latest);
  const previous = sumKnown(previousRows.map((row) => row.lastDemand));
  const next = sumKnown(previousRows.map((row) => row.forecast));
  const delta = known(previous) && previous > 0 && known(next) ? (next / previous - 1) * 100 : null;
  const forecastFoot = complete && previousRows.length === rows.length && known(delta)
    ? '<span class="positive">' + esc(signed(delta)) + '%</span><span>vs. ' + esc(latest) + ' demand proxy</span>'
    : fmt(usable.length) + ' of ' + fmt(rows.length) + ' series available';
  const metricHtml = '<div class="metrics-grid">'
    + metricCard('Projected purchases', metricNumber(base.forecast), 'qtl', forecastFoot, 'grain', true)
    + metricCard('Planned stock coverage', pct(coverage), '', esc(coverageFoot), 'box')
    + metricCard('Final holdout WAPE', pct(score.holdoutWape,2), '', esc(known(score.n) ? fmt(score.n) + ' paired results · ' + (state.report.selection.holdoutSeason ?? 'no holdout') : 'Insufficient paired results'), 'chart')
    + metricCard('Data quality flags', fmt(issueCount), '', esc(fmt(quality.excludedDemandRows) + ' excluded historical targets'), 'shield') + '</div>';
  if (!rows.length) return metricHtml + emptyForecasts();
  const bands = rows.filter((row) => row.bandAvailable).length;
  return metricHtml + planner.overview()
    + '<div class="content-grid"><section class="panel"><div class="panel-heading"><div><h2>Demand, across seasons</h2><p>Historical sales and the usable purchase-demand proxy</p></div>' + pill('Forecast · ' + state.forecastSeason, 'pill-teal') + '</div>'
    + chartMarkup(rows, {id:'overview-chart', detail:false})
    + '</section><aside class="panel insight-panel"><div class="panel-heading"><div><h2>A measured starting point</h2><p>Current analysis scope</p></div></div><div class="panel-body"><div class="insight-overline">' + (state.modelId === 'auto' ? 'SELECTED BY VALIDATION' : 'MANUAL MODEL SELECTION') + '</div><div class="insight-model">' + esc(modelLabel(activeModel())) + '</div>' + pill(state.modelId === 'auto' ? 'Automatic selection' : 'Analyst choice') + '<p class="insight-copy">' + esc(state.report.selection.description) + '</p><div class="insight-rule"></div><div class="insight-stat"><span>Usable history</span><strong>' + fmt(quality.usableHistoryRows) + ' rows</strong></div><div class="insight-stat"><span>Series with error bands</span><strong>' + fmt(bands) + ' / ' + fmt(rows.length) + '</strong></div><div class="insight-stat"><span>Stock records available</span><strong>' + fmt(base.knownStockCount) + ' / ' + fmt(rows.length) + '</strong></div><button class="text-button insight-link" data-view="models">Inspect model evidence</button></div></aside></div>'
    + '<section class="panel table-panel"><div class="table-toolbar"><div><h2>Woreda planning outlook</h2><p>Base forecasts and recorded stock. Open a series to review inputs or explore a scenario.</p></div><div class="table-controls"><label class="search-field">' + icon('search') + '<span class="sr-only">Search woredas, zones, P-codes or products</span><input id="districtSearch" type="search" placeholder="Search name or P-code…" value="' + esc(state.search) + '" autocomplete="off"></label><label><span class="sr-only">Sort district series</span><select id="tableSort" class="small-select"><option value="forecast-desc"' + (state.sort === 'forecast-desc' ? ' selected' : '') + '>Highest forecast</option><option value="gap-desc"' + (state.sort === 'gap-desc' ? ' selected' : '') + '>Largest stock gap</option><option value="review"' + (state.sort === 'review' ? ' selected' : '') + '>Review first</option><option value="district"' + (state.sort === 'district' ? ' selected' : '') + '>District name</option></select></label></div></div><div id="districtTableContent"></div></section>'
    + '<div class="annotation">' + icon('info') + '<p>Stock gaps are planning comparisons, not observed shortages or a procurement recommendation. Historical stockouts can censor demand; flagged rows are handled explicitly in <button class="text-button" data-view="quality">Data quality</button>.</p></div>';
}
function filteredTableRows() {
  const query = state.search.toLocaleLowerCase();
  const rows = forecastRows().filter((row) => [row.district, row.districtId, row.region, row.product, geographyFor(row).zoneName, geographyFor(row).zonePcode, geographyFor(row).pcode, geographyFor(row).sourceId].some((value) => String(value ?? '').toLocaleLowerCase().includes(query)));
  const desc = (a, b) => (known(b) ? b : -Infinity) - (known(a) ? a : -Infinity);
  rows.sort((a, b) => {
    if (state.sort === 'district') return String(a.district).localeCompare(String(b.district)) || String(a.product).localeCompare(String(b.product));
    if (state.sort === 'gap-desc') return desc(scenarioFor(a).shortfall, scenarioFor(b).shortfall) || String(a.district).localeCompare(String(b.district));
    if (state.sort === 'review') return (b.flags?.length || 0) - (a.flags?.length || 0) || desc(a.forecast, b.forecast);
    return desc(a.forecast, b.forecast) || String(a.district).localeCompare(String(b.district));
  });
  return rows;
}
function renderDistrictTable() {
  const target = $('districtTableContent');
  if (!target) return;
  const rows = filteredTableRows();
  const pages = Math.max(1, Math.ceil(rows.length / TABLE_PAGE_SIZE));
  state.tablePage = Math.min(state.tablePage, pages);
  const start = (state.tablePage - 1) * TABLE_PAGE_SIZE;
  const slice = rows.slice(start, start + TABLE_PAGE_SIZE);
  const content = slice.map((row) => {
    const base = scenarioFor(row);
    const gap = known(base.stock) && known(base.forecast) ? base.stock - base.forecast : null;
    const flags = row.flags || [];
    return '<tr><td><span class="district-name">' + esc(row.district) + '</span><span class="district-region">' + esc(geographyDescription(row)) + '</span><span class="district-code">' + esc(geographyIdentity(row)) + '</span></td><td><span class="product-tag">' + esc(row.product) + '</span></td><td class="numeric"><span class="forecast-cell">' + fmt(row.forecast) + '</span><span class="band-cell">' + (row.bandAvailable ? fmt(row.lower) + '–' + fmt(row.upper) + ' band' : 'Band unavailable') + '</span></td><td class="numeric">' + fmt(row.plannedStock) + '</td><td class="numeric stock-gap ' + (known(gap) && gap < 0 ? 'negative' : 'positive') + '">' + (known(gap) ? signed(gap, 0) : 'Unknown') + '</td><td>' + (flags.length ? '<span class="pill pill-amber" title="' + esc(flags.map(flagText).join(' · ')) + '">' + fmt(flags.length) + ' ' + plural(flags.length, 'flag') + '</span>' : pill('No forecast flags', 'pill-teal')) + '</td><td><button class="row-button" data-open-district="' + esc(scenarioKey(row)) + '" aria-label="Review ' + esc(row.district + ' ' + row.districtId + ' ' + row.product) + '">Review</button></td></tr>';
  }).join('');
  target.innerHTML = '<div class="table-wrap"><table><caption class="sr-only">Woreda and administrative-unit purchase-demand forecasts in quintals and recorded planned stock</caption><thead><tr><th>Woreda / zone / region</th><th>Product</th><th class="numeric">Forecast · qtl</th><th class="numeric">Planned stock · qtl</th><th class="numeric">Stock − forecast</th><th>Input review</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' + (content || '<tr><td colspan="7"><div class="chart-empty">No series match this search.</div></td></tr>') + '</tbody></table></div><div class="pagination"><span>' + (rows.length ? fmt(start + 1) + '–' + fmt(Math.min(start + TABLE_PAGE_SIZE, rows.length)) + ' of ' + fmt(rows.length) + ' series' : '0 matching series') + '</span><div class="pagination-controls"><button class="icon-button" data-action="table-previous" aria-label="Previous district page"' + (state.tablePage <= 1 ? ' disabled' : '') + '>' + icon('left') + '</button><span>' + state.tablePage + ' / ' + pages + '</span><button class="icon-button" data-action="table-next" aria-label="Next district page"' + (state.tablePage >= pages ? ' disabled' : '') + '>' + icon('right') + '</button></div></div>';
}

function chartMarkup(rows, {id, detail}) {
  const count = rows.length;
  const years = [...new Set(rows.flatMap((row) => (row.history || []).map((point) => point.season)).filter((year) => Number.isInteger(year) && year < state.forecastSeason))].sort((a,b) => a - b);
  const points = years.map((year) => {
    const histories = rows.map((row) => (row.history || []).find((point) => point.season === year));
    const sales = histories.map((point) => point?.sales).filter(known);
    const demand = histories.map((point) => point?.demand).filter(known);
    return {year, sales:sales.length === count ? sumKnown(sales) : null, demand:demand.length === count ? sumKnown(demand) : null, salesN:sales.length, demandN:demand.length};
  });
  const availableForecasts = rows.filter((row) => known(row.forecast));
  const forecast = availableForecasts.length === count ? sumKnown(rows.map((row) => row.forecast)) : null;
  const bandAvailable = rows.length > 0 && rows.every((row) => row.bandAvailable && known(row.lower) && known(row.upper));
  const lower = bandAvailable ? sumKnown(rows.map((row) => row.lower)) : null;
  const upper = bandAvailable ? sumKnown(rows.map((row) => row.upper)) : null;
  const chartYears = [...new Set([...years, state.forecastSeason])].sort((a,b) => a-b);
  const values = points.flatMap((point) => [point.sales, point.demand]).concat([forecast, upper]).filter(known);
  if (!values.length) return '<div class="chart-empty">No complete historical totals or forecast are available for this scope. Inspect a district series for partial history.</div>';
  const viewport = window.innerWidth;
  const overviewWidth = viewport >= 1600 ? viewport-238-76-370 : viewport >= 1350 ? viewport-238-76-310 : viewport >= 1150 ? viewport-218-52-290 : viewport >= 800 ? viewport-218-46 : viewport <= 560 ? viewport-44 : viewport-70;
  const width = detail ? Math.max(290, Math.min(545,viewport-85)) : Math.max(300,Math.min(820,overviewWidth));
  const height = detail ? 275 : 292;
  const pad = {left:54, right:42, top:35, bottom:48};
  const availableWidth = width - pad.left - pad.right;
  const maxValue = Math.max(...values, 1) * 1.13;
  const exponent = Math.pow(10, Math.floor(Math.log10(maxValue / 4)));
  const rough = maxValue / 4 / exponent;
  const step = (rough <= 1 ? 1 : rough <= 2 ? 2 : rough <= 5 ? 5 : 10) * exponent;
  const maximum = Math.ceil(maxValue / step) * step;
  const minYear = chartYears[0], maxYear = chartYears[chartYears.length - 1];
  const x = (year) => pad.left + (maxYear === minYear ? 0.5 : (year - minYear) / (maxYear - minYear)) * availableWidth;
  const y = (value) => height - pad.bottom - value / maximum * (height - pad.top - pad.bottom);
  const grid = Array.from({length:5}, (_, i) => maximum / 4 * i).map((value) => '<line x1="' + pad.left + '" y1="' + y(value).toFixed(2) + '" x2="' + (width-pad.right) + '" y2="' + y(value).toFixed(2) + '" stroke="#e8eef1" stroke-dasharray="' + (value === 0 ? '' : '3 5') + '"/><text x="' + (pad.left-12) + '" y="' + (y(value)+4).toFixed(2) + '" text-anchor="end">' + esc(compact(value)) + '</text>').join('');
  const axes = chartYears.map((year) => '<text x="' + x(year).toFixed(2) + '" y="' + (height-21) + '" text-anchor="middle"' + (year === state.forecastSeason ? ' class="forecast-label"' : '') + '>' + year + '</text>').join('');
  const path = (field, color, thickness) => {
    let segment = [], markup = '';
    const flush = () => {
      if (!segment.length) return;
      if (segment.length > 1) markup += '<polyline points="' + segment.map((point) => x(point.year).toFixed(2) + ',' + y(point[field]).toFixed(2)).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + thickness + '" stroke-linejoin="round" stroke-linecap="round"/>';
      markup += segment.map((point) => '<circle cx="' + x(point.year).toFixed(2) + '" cy="' + y(point[field]).toFixed(2) + '" r="' + (field === 'demand' ? '4' : '3') + '" fill="white" stroke="' + color + '" stroke-width="2"/>').join('');
      segment = [];
    };
    for (const point of points) { if (known(point[field])) segment.push(point); else flush(); }
    flush();
    return markup;
  };
  const fx = x(state.forecastSeason), planLeft = Math.max(pad.left, fx - availableWidth / Math.max(2, chartYears.length - 1) / 2);
  let planning = '<rect x="' + planLeft.toFixed(2) + '" y="' + (pad.top-10) + '" width="' + (width-pad.right-planLeft+22).toFixed(2) + '" height="' + (height-pad.bottom-pad.top+10) + '" fill="#f1f7ef" rx="8"/><text x="' + fx.toFixed(2) + '" y="18" text-anchor="middle" class="forecast-label">Planning</text>';
  if (bandAvailable) planning += '<rect x="' + (fx-14).toFixed(2) + '" y="' + y(upper).toFixed(2) + '" width="28" height="' + Math.max(1, y(lower)-y(upper)).toFixed(2) + '" fill="#d5e8d8" rx="6"/><line x1="' + fx.toFixed(2) + '" y1="' + y(upper).toFixed(2) + '" x2="' + fx.toFixed(2) + '" y2="' + y(lower).toFixed(2) + '" stroke="#8bb39b" stroke-width="1.5"/>';
  let forecastPath = '';
  if (known(forecast)) {
    const latest = [...points].reverse().find((point) => known(point.demand));
    if (latest) forecastPath += '<line x1="' + x(latest.year).toFixed(2) + '" y1="' + y(latest.demand).toFixed(2) + '" x2="' + fx.toFixed(2) + '" y2="' + y(forecast).toFixed(2) + '" stroke="#087f72" stroke-width="2.5" stroke-dasharray="5 5"/>';
    forecastPath += '<circle cx="' + fx.toFixed(2) + '" cy="' + y(forecast).toFixed(2) + '" r="6" fill="#087f72" stroke="white" stroke-width="3"/><text x="' + fx.toFixed(2) + '" y="' + Math.max(pad.top+6, y(forecast)-14).toFixed(2) + '" class="value-label" text-anchor="middle">' + esc(compact(forecast)) + '</text>';
  }
  const uid = id + '-' + (++chartSerial);
  const bandText = detail ? 'Empirical ' + (rows[0]?.bandLevel || state.report.meta.bandLevel || 80) + '% error band' : 'Sum of district error bands';
  const foot = detail
    ? (bandAvailable ? 'Error bands use earlier forward-fold residuals. Empirical coverage is not guaranteed for the next season.' : 'No error band is shown when the earlier calibration sample is too small.')
    : 'Totals require a value for every selected series; gaps mark incomplete or censored history. Summed district bands are illustrative, not a calibrated portfolio interval.';
  const dataRows = points.map((point) => '<tr><td>' + point.year + '</td><td class="numeric">' + fmt(point.sales, 1) + '</td><td class="numeric">' + fmt(point.demand, 1) + '</td><td class="numeric">' + point.demandN + ' / ' + count + '</td></tr>').join('');
  return '<div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="' + uid + '-title ' + uid + '-description"><title id="' + uid + '-title">Sales, purchase-demand proxy and the ' + state.forecastSeason + ' forecast</title><desc id="' + uid + '-description">' + esc(foot) + ' The values are also available in the chart data table.</desc>' + planning + grid + '<text x="' + pad.left + '" y="18" class="axis-title">qtl</text>' + path('sales','#9aafc3',2) + path('demand','#087f72',2.7) + forecastPath + axes + '</svg></div><div class="chart-legend"><span class="legend-item"><span class="legend-line"></span>Demand proxy</span><span class="legend-item"><span class="legend-line sales"></span>Recorded sales</span><span class="legend-item"><span class="legend-line forecast"></span>Forecast</span>' + (bandAvailable ? '<span class="legend-item"><span class="legend-square"></span>' + esc(bandText) + '</span>' : '') + '</div><p class="panel-caption">' + esc(foot) + '</p><details class="chart-data-details"><summary>View chart values</summary><div class="table-wrap"><table><thead><tr><th>Season</th><th class="numeric">Sales · qtl</th><th class="numeric">Demand proxy · qtl</th><th class="numeric">Usable series</th></tr></thead><tbody>' + dataRows + '<tr><td>' + state.forecastSeason + ' forecast</td><td class="numeric">—</td><td class="numeric">' + fmt(forecast,1) + '</td><td class="numeric">' + availableForecasts.length + ' / ' + count + '</td></tr></tbody></table></div></details>';
}

function renderModels() {
  const report = state.report;
  const selectionYears = report.selection.selectedOn || [];
  const holdout = report.selection.holdoutSeason;
  const history = report.meta.historySeasons || [];
  const score = activeScore();
  const applied = activeModel();
  const timeline = history.concat(state.forecastSeason).map((year) => {
    const role = year === state.forecastSeason ? 'future' : year === holdout ? 'holdout' : selectionYears.includes(year) ? 'selection' : '';
    const label = role === 'future' ? 'Refit → forecast' : role === 'holdout' ? 'Final holdout' : role === 'selection' ? 'Model selection' : 'Earlier training / warm-up';
    return '<div class="fold-block ' + role + '"><strong>' + year + '</strong><span>' + esc(label) + '</span></div>';
  }).join('');
  const models = report.models || [];
  const fallbackCount = (modelId, phase) => {
    const pairs = (report.backtest || []).filter((row) => row.modelId === modelId && row.phase === phase && known(row.actual) && known(row.prediction));
    return {count:pairs.filter((row) => row.actualModelId && row.actualModelId !== modelId).length,total:pairs.length};
  };
  const fallbackText = (modelId) => {
    const selection = fallbackCount(modelId,'selection'), final = fallbackCount(modelId,'holdout');
    return 'Fallback pairs: ' + selection.count + '/' + selection.total + ' selection · ' + final.count + '/' + final.total + ' holdout';
  };
  const comparison = models.map((model) => '<tr class="' + (model.id === applied ? 'model-selected' : '') + '"><td class="model-name-cell"><strong>' + esc(model.label) + '</strong><span>' + (model.id === applied ? 'Current forecast method' : model.id === report.selection.recommendedModelId ? 'Validation recommendation' : 'Comparison method') + '</span><span class="band-cell">' + esc(fallbackText(model.id)) + '</span></td><td class="numeric">' + pct(model.selectionWape) + '<span class="band-cell">n = ' + fmt(model.selectionN) + '</span></td><td class="numeric"><strong>' + pct(model.holdoutWape) + '</strong></td><td class="numeric">' + fmt(model.holdoutMae,1) + '</td><td class="numeric">' + (known(model.holdoutBias) ? signed(model.holdoutBias) + '%' : '—') + '</td><td class="numeric">' + pct(model.coverage) + '<span class="band-cell">' + fmt(model.bandN) + ' with bands</span></td><td class="numeric">' + fmt(model.n) + '</td></tr>').join('');
  const finiteWapes = models.map((model) => model.holdoutWape).filter(known);
  const maxWape = finiteWapes.length ? Math.max(...finiteWapes,1) * 1.12 : 1;
  const bars = models.map((model) => '<div><div class="model-bar-label"><span>' + esc(model.label) + '</span><strong>' + pct(model.holdoutWape) + '</strong></div><div class="bar-track" role="img" aria-label="' + esc(model.label + ': ' + (known(model.holdoutWape) ? pct(model.holdoutWape) + ' holdout WAPE' : 'no holdout result')) + '"><div class="bar-fill ' + (model.id === applied ? 'chosen' : '') + '" style="width:' + (known(model.holdoutWape) ? Math.max(0,Math.min(100,model.holdoutWape/maxWape*100)) : 0) + '%"></div></div></div>').join('');
  const backtest = (report.backtest || []).filter((row) => row.modelId === applied);
  const backtestYears = [...new Set(backtest.map((row) => row.season))].sort((a,b) => a-b);
  const foldRows = backtestYears.map((year) => {
    const pairs = backtest.filter((row) => row.season === year && known(row.actual) && known(row.prediction));
    const stats = pairedMetrics(pairs);
    const phase = year === holdout ? 'Final holdout' : selectionYears.includes(year) ? 'Model selection' : 'Warm-up';
    const fallbackPairs = pairs.filter((row) => row.actualModelId && row.actualModelId !== row.modelId).length;
    return '<tr><td>' + year + '</td><td>' + pill(phase, year === holdout ? 'pill-blue' : selectionYears.includes(year) ? 'pill-teal' : '') + '<span class="band-cell">' + fallbackPairs + ' fallback ' + plural(fallbackPairs,'pair') + '</span></td><td class="numeric">' + fmt(pairs.length) + '</td><td class="numeric">' + pct(stats.wape) + '</td><td class="numeric">' + (known(stats.bias) ? signed(stats.bias) + '%' : '—') + '</td><td class="numeric">' + fmt(stats.mae,1) + '</td><td class="numeric">' + pct(stats.coverage) + '<span class="band-cell">band n = ' + stats.bandN + '</span></td></tr>';
  }).join('');
  return '<section class="panel table-panel"><div class="panel-heading"><div><h2>Forward validation, by season</h2><p>Results are recomputed for the region and product filters above.</p></div>' + pill(state.modelId === 'auto' ? 'Historical model selection' : 'Manual forecast method', 'pill-teal') + '</div><div class="fold-timeline">' + timeline + '</div><p class="panel-caption">' + esc(report.selection.description) + ' The final holdout is used for evaluation, not for automatic model selection. Each fold trains on earlier seasons. Dated planning features are checked against the row cutoff; prior-outcome availability is assumed.</p></section>'
    + '<section class="panel table-panel"><div class="panel-heading"><div><h2>Model comparison</h2><p>Lower WAPE and MAE indicate smaller errors. Signed bias reveals over- or underprediction.</p></div><button class="button button-secondary button-small" data-action="export-validation">Export validation CSV</button></div><div class="table-wrap" style="margin-top:18px"><table><caption class="sr-only">Historical model selection and final holdout metrics</caption><thead><tr><th>Method</th><th class="numeric">Selection WAPE</th><th class="numeric">' + esc(holdout ?? 'Final') + ' WAPE</th><th class="numeric">MAE · qtl</th><th class="numeric">Bias</th><th class="numeric">Band coverage</th><th class="numeric">Holdout n</th></tr></thead><tbody>' + comparison + '</tbody></table></div><div class="panel-body"><div class="annotation">' + icon('info') + '<p>The green row is the current forecast method. Fallback counts identify paired results produced by a simpler method when the requested method could not be fitted. Manual changes do not rewrite this evidence. Blank metrics indicate insufficient evaluation data or a missing denominator.</p></div></div></section>'
    + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>Final holdout error</h2><p>WAPE · ' + esc(holdout ?? 'unavailable season') + ' · lower is better</p></div></div><div class="panel-body"><div class="model-bars">' + bars + '</div><p class="fine-print" style="margin-top:19px">These results describe this dataset and scope. Synthetic-data performance does not establish field accuracy.</p></div></section><section class="panel"><div class="panel-heading"><div><h2>Read the metrics correctly</h2></div></div><div class="panel-body"><dl class="definition-list"><dt>WAPE</dt><dd>Total absolute error divided by total observed demand proxy. Undefined when that total is zero.</dd><dt>MAE</dt><dd>Average absolute error per district/product observation, in qtl.</dd><dt>Signed bias</dt><dd>Positive values indicate overprediction; negative values indicate underprediction.</dd><dt>Band coverage</dt><dd>Share of held-out values inside an available empirical ' + esc(report.meta.bandLevel || 80) + '% band. The band sample can be smaller than the holdout sample.</dd></dl></div></section></div>'
    + '<section class="panel table-panel"><div class="panel-heading"><div><h2>Season-by-season evidence</h2><p>' + esc(modelLabel(applied)) + ' · paired predictions from forward folds</p></div>' + pill(fmt(score.n) + ' final holdout pairs') + '</div><div class="table-wrap" style="margin-top:18px"><table><thead><tr><th>Season</th><th>Role</th><th class="numeric">Pairs</th><th class="numeric">WAPE</th><th class="numeric">Bias</th><th class="numeric">MAE · qtl</th><th class="numeric">Band coverage</th></tr></thead><tbody>' + (foldRows || '<tr><td colspan="7"><div class="chart-empty">There is not enough history for forward validation.</div></td></tr>') + '</tbody></table></div><p class="panel-caption" style="padding-top:16px">Warm-up folds can supply earlier residuals for later error bands. Automatic selection uses only the marked model-selection seasons, with at least ' + esc(report.meta.selectionMinimumSamples || 8) + ' valid pairs per method. Final holdout outcomes never choose the automatic model.</p></section>';
}
function pairedMetrics(rows) {
  const valid = rows.filter((row) => known(row.actual) && known(row.prediction));
  const total = sumKnown(valid.map((row) => Math.abs(row.actual)));
  const absolute = sumKnown(valid.map((row) => Math.abs(row.prediction-row.actual)));
  const error = sumKnown(valid.map((row) => row.prediction-row.actual));
  const ranged = valid.filter((row) => known(row.lower) && known(row.upper));
  return {wape:total > 0 ? absolute/total*100 : null, bias:total > 0 ? error/total*100 : null, mae:valid.length ? absolute/valid.length : null, coverage:ranged.length ? ranged.filter((row) => row.actual>=row.lower && row.actual<=row.upper).length/ranged.length*100 : null, bandN:ranged.length};
}

function renderQuality() {
  const quality = state.report.quality;
  const metrics = '<div class="metrics-grid">'
    + metricCard('Rows in current scope', fmt(quality.totalRows), '', 'One district / product / season per row', 'file')
    + metricCard('Usable historical targets', fmt(quality.usableHistoryRows), '', 'Eligible purchase-demand proxies', 'check', true)
    + metricCard('Censored historical rows', fmt(quality.censoredRows), '', 'Stockout with unrecorded unmet orders', 'shield')
    + metricCard('Late planning-feature rows', fmt(quality.futureFeatureRows), '', 'Inputs ignored after the cutoff', 'chart') + '</div>';
  const stat = (label, value) => '<div class="quality-stat"><span>' + esc(label) + '</span><strong>' + fmt(value) + '</strong></div>';
  const levels = [...new Set((quality.issues || []).map((issue) => issue.level))].filter(Boolean).sort();
  return metrics + '<div class="annotation"><p>Original CSVs remain compatible. The expanded template accepts dated crop, rainfall, cultivated area, planting week and receipt fields, plus historical pilot measures. <a href="./data-dictionary.md">Read the field definitions</a>.</p></div>' + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>Bring your own data</h2><p>Import a CSV to replace the current dataset locally.</p></div></div><div class="panel-body"><div class="upload-zone" id="uploadZone"><div class="upload-icon">' + icon('upload') + '</div><h3>Drop a CSV here</h3><p>Or choose a file from your device.<br>Maximum ' + fmt(MAX_FILE_BYTES / 1024 / 1024) + ' MB · ' + fmt(MAX_DATA_ROWS) + ' data rows</p><label class="button button-primary" for="csvFileInput" role="button" tabindex="0" id="chooseFileLabel">Choose CSV file</label><input class="file-input" id="csvFileInput" type="file" tabindex="-1" accept=".csv,text/csv" aria-label="Choose a CSV data file"><div class="upload-actions"><button class="text-button" data-action="download-template">Download template</button><a class="text-button" href="./sample-data.csv" download>Full demo CSV</a></div></div><div id="importResult">' + importMessagesMarkup() + '</div><p class="privacy-note">CSV content is parsed in browser memory. No file is uploaded. Reloading the page restores the demo. An invalid import leaves the existing dataset intact.</p></div></section><section class="panel"><div class="panel-heading"><div><h2>Current dataset</h2><p>' + esc(sourceLabel()) + '</p></div>' + pill(state.synthetic ? 'Synthetic' : 'Unverified import', state.synthetic ? 'pill-teal' : 'pill-amber') + '</div><div class="panel-body"><p class="file-name" style="margin-bottom:17px">' + esc(state.filename) + '</p><div class="quality-stat-list">' + stat('Planning-season rows', quality.forecastRows) + stat('Invalid or rejected rows', quality.invalidRows) + stat('Historical targets excluded', quality.excludedDemandRows) + stat('Undated planning-feature rows', quality.undatedFeatureRows ?? 0) + stat('Rows after planning season ignored', quality.ignoredFutureRows ?? 0) + '</div><div class="annotation" style="margin-top:20px">' + icon('info') + '<p>Blank numeric values stay missing. A missing stock figure or demand target is never silently treated as zero.</p></div><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:19px"><button class="button button-secondary" data-action="reset-demo">Restore demo dataset</button><a class="text-button" href="./data-dictionary.md" target="_blank" rel="noopener noreferrer">Data dictionary</a></div></div></section></div>'
    + '<section class="panel table-panel"><div class="table-toolbar"><div><h2>Data review queue</h2><p>Issues from the forecasting checks. Row numbers refer to the current filtered scope.</p></div><label><span class="sr-only">Filter issues by severity</span><select id="issueLevel" class="small-select"><option value="">All severities</option>' + levels.map((level) => '<option value="' + esc(level) + '"' + (state.issueLevel === level ? ' selected' : '') + '>' + esc(String(level).charAt(0).toUpperCase() + String(level).slice(1)) + '</option>').join('') + '</select></label></div><div id="issueTableContent"></div></section>'
    + '<div class="annotation">' + icon('info') + '<p><strong>Target rule:</strong> sales plus recorded unfilled orders. When unfilled orders are missing, sales qualify only with an explicit zero-stockout report. Stockout histories without unfilled-order records have an unknown demand target.</p></div>';
}
function importMessagesMarkup() {
  const result = state.importMessages;
  if (!result) return '';
  if (result.errors?.length) return '<div class="import-alert" role="alert"><strong>File not imported. Existing dataset preserved.</strong><ul>' + result.errors.slice(0,12).map((message) => '<li>' + esc(message) + '</li>').join('') + '</ul>' + (result.errors.length > 12 ? '<p>' + (result.errors.length-12) + ' additional errors. Correct the file before importing again.</p>' : '') + '</div>';
  if (result.warnings?.length) return '<div class="import-alert warning" role="status"><strong>Imported with review notes.</strong><ul>' + result.warnings.slice(0,8).map((message) => '<li>' + esc(message) + '</li>').join('') + '</ul>' + (result.warnings.length > 8 ? '<p>' + (result.warnings.length-8) + ' additional parser warnings. Review the quality queue and source file.</p>' : '') + '</div>';
  return '<div class="annotation success" role="status" style="margin-top:16px">' + icon('check') + '<p>CSV imported. The forecasting engine has applied its own quality checks below.</p></div>';
}
function renderIssues() {
  const target = $('issueTableContent');
  if (!target) return;
  const issues = (state.report.quality.issues || []).filter((issue) => !state.issueLevel || issue.level === state.issueLevel);
  const pages = Math.max(1, Math.ceil(issues.length / ISSUE_PAGE_SIZE));
  state.issuePage = Math.min(state.issuePage, pages);
  const start = (state.issuePage-1)*ISSUE_PAGE_SIZE;
  const content = issues.slice(start,start+ISSUE_PAGE_SIZE).map((issue) => '<tr><td class="issue-cell">' + esc(issue.row) + '</td><td><span class="district-name">' + esc(issue.district || 'Unspecified district') + '</span><span class="district-region">Season ' + esc(issue.season ?? 'unknown') + '</span></td><td>' + pill(issue.level || 'Review', issueClass(issue.level || '')) + '</td><td class="issue-message">' + esc(issue.message) + '</td></tr>').join('');
  target.innerHTML = '<div class="table-wrap"><table><thead><tr><th>Scope row</th><th>District / season</th><th>Severity</th><th>Issue and handling</th></tr></thead><tbody>' + (content || '<tr><td colspan="4"><div class="chart-empty">No issues reported by the current checks' + (state.issueLevel ? ' at this severity' : '') + '.</div></td></tr>') + '</tbody></table></div><div class="pagination"><span>' + (issues.length ? (start+1) + '–' + Math.min(start+ISSUE_PAGE_SIZE,issues.length) + ' of ' + issues.length + ' issues' : '0 matching issues') + '</span><div class="pagination-controls"><button class="icon-button" data-action="issue-previous" aria-label="Previous issue page"' + (state.issuePage <= 1 ? ' disabled' : '') + '>' + icon('left') + '</button><span>' + state.issuePage + ' / ' + pages + '</span><button class="icon-button" data-action="issue-next" aria-label="Next issue page"' + (state.issuePage >= pages ? ' disabled' : '') + '>' + icon('right') + '</button></div></div>';
}
function sliderMarkup(id, label, property, min, max) {
  const value = state.scenario[property];
  return '<div class="slider-control"><label class="slider-label" for="' + id + '"><span>' + esc(label) + '</span><output for="' + id + '" data-scenario-display="' + property + '">' + signed(value,0) + '%</output></label><input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="1" value="' + value + '" data-scenario-control="' + property + '"><div class="slider-extents"><span>' + signed(min,0) + '%</span><span>Base assumption: 0%</span><span>' + signed(max,0) + '%</span></div></div>';
}
function renderPilot() {
  const score = activeScore();
  const holdout = state.report.selection.holdoutSeason;
  const fieldCard = (title, description) => '<article class="summary-card pilot-card"><span class="small-label">OPERATIONAL OUTCOME</span><h3>' + esc(title) + '</h3><div class="pilot-metric unknown">Not measured</div><p class="pilot-description">' + esc(description) + '</p></article>';
  const inputCount = state.report.quality.usableHistoryRows;
  return planner.impact() + '<div class="annotation warning" style="margin-bottom:20px">' + icon('info') + '<p><strong>Field impact has not been established.</strong> This workspace computes model evidence from the loaded data. Stockout reduction, carryover reduction, adoption, and causal business impact require a prospective pilot with a documented comparison.</p></div>'
    + '<div class="three-column"><article class="summary-card pilot-card measured"><span class="small-label">COMPUTED MODEL EVIDENCE</span><h3>Final holdout WAPE</h3><div class="pilot-metric">' + pct(score.holdoutWape) + '</div><p class="pilot-description">' + esc(modelLabel(activeModel())) + ' · ' + esc(holdout ?? 'no holdout season') + '<br>' + fmt(score.n) + ' paired district/product results. ' + (state.synthetic ? 'Synthetic-data evaluation.' : 'Imported-data evaluation; data remain unverified.') + '</p></article>' + fieldCard('Stockout reduction', 'Requires realized stockout days, stock availability, and comparable intervention/control observations.') + fieldCard('Carryover reduction', 'Requires opening and closing inventory, receipts, sales, and comparison across matched sites.') + '</div>'
    + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>Explore a planning scenario</h2><p>Adjust assumptions for the current scope. Base predictions remain unchanged.</p></div>' + pill('Scenario · not an outcome', 'pill-blue') + '</div><div class="panel-body"><div class="scenario-controls">' + sliderMarkup('pilot-demand','Demand adjustment','demandAdjustmentPct',-30,50) + sliderMarkup('pilot-stock','Stock adjustment','stockAdjustmentPct',-50,100) + '</div><div id="portfolioScenarioResults"></div><p class="scenario-note">These adjustments apply to all selected series. Per-series stock overrides entered in a district review are included. A surplus in one series cannot cancel a shortage in another.</p><button class="text-button" data-action="reset-scenario" style="margin-top:12px">Reset all scenario assumptions</button></div></section><section class="panel"><div class="panel-heading"><div><h2>Evidence to collect in a pilot</h2><p>Design the evaluation before the intervention begins.</p></div></div><div class="panel-body"><ol class="checklist"><li><span class="checklist-marker">1</span><div><strong>Freeze the forecast and comparison</strong>Record the forecast cutoff, model, eligible inputs, comparison districts, and success criteria before decisions are made.</div></li><li><span class="checklist-marker">2</span><div><strong>Keep a decision log</strong>Capture the original forecast, planner changes, supply constraints, and reasons for any stock override.</div></li><li><span class="checklist-marker">3</span><div><strong>Observe demand and inventory</strong>Record realized sales, unmet orders, stockout days, opening stock, receipts, and closing stock using consistent definitions.</div></li><li><span class="checklist-marker">4</span><div><strong>Report both benefit and uncertainty</strong>Compare outcomes using the pre-agreed design and disclose missing data, adoption, external shocks, and implementation differences.</div></li></ol></div></section></div>'
    + '<section class="panel table-panel"><div class="panel-heading"><div><h2>Pilot measurement register</h2><p>A compact record of what this prototype can and cannot establish.</p></div></div><div class="table-wrap" style="margin-top:18px"><table><thead><tr><th>Measure</th><th>Current evidence</th><th>Interpretation</th></tr></thead><tbody><tr><td>Usable historical targets</td><td>' + fmt(inputCount) + ' rows</td><td class="issue-message">Engine-eligible purchase-demand proxies in the current scope.</td></tr><tr><td>Final holdout MAE</td><td>' + fmt(score.holdoutMae,1) + ' qtl</td><td class="issue-message">Average absolute forecast error over ' + fmt(score.n) + ' paired observations.</td></tr><tr><td>Final holdout band coverage</td><td>' + pct(score.coverage) + '</td><td class="issue-message">' + fmt(score.bandN) + ' held-out observations with calibrated bands. Future coverage is not guaranteed.</td></tr><tr><td>Realized service level / stockouts</td><td>' + pill('Not measured') + '</td><td class="issue-message">Scenario stock arithmetic is not measured operational performance.</td></tr><tr><td>Planner adoption / override quality</td><td>' + pill('Not measured') + '</td><td class="issue-message">Session review notes demonstrate the workflow; they do not establish adoption or usability.</td></tr><tr><td>Farmer benefit / causal impact</td><td>' + pill('Not measured') + '</td><td class="issue-message">Requires a prospective, documented evaluation and suitable comparison data.</td></tr></tbody></table></div></section>';
}
function portfolioScenarioMarkup() {
  const scenario = currentScenario();
  const gapLabel = scenario.complete ? 'Demand above stock' : 'Known-series demand above stock';
  return '<div class="scenario-results"><div class="scenario-result"><span>Scenario demand proxy</span><strong>' + fmt(scenario.forecast) + '</strong><small>qtl · available forecasts</small></div><div class="scenario-result"><span>Scenario stock</span><strong>' + fmt(scenario.stock) + '</strong><small>qtl · known-stock series</small></div><div class="scenario-result"><span>' + gapLabel + '</span><strong>' + fmt(scenario.shortfall) + '</strong><small>qtl · summed per-series gaps</small></div></div><div class="annotation ' + (scenario.complete ? '' : 'warning') + '" style="margin-top:17px">' + icon('info') + '<p>' + (scenario.complete
    ? 'All ' + scenario.rowCount + ' series have a forecast and a stock assumption. Scenario stock coverage: ' + pct(scenario.coveragePct) + '.'
    : 'Partial scope: ' + fmt(scenario.missingStockCount) + ' forecast series lack stock and ' + fmt(scenario.unavailableForecastCount) + ' lack a usable forecast. Known-stock coverage: ' + pct(scenario.knownStockCoveragePct) + '. The gap shown excludes unknown cases.') + '</p></div>';
}
function geographyMethodMarkup() {
  const meta = GEOGRAPHY_META, counts = meta.counts || {};
  return '<section class="panel geography-provenance" style="margin-top:0;margin-bottom:22px"><div class="panel-heading"><div><h2>National geography, with source context</h2><p>Administrative names are real; fertilizer quantities remain synthetic.</p></div>' + pill('Version ' + (meta.version || 'documented source'), 'pill-teal') + '</div><div class="panel-body method-prose"><p>The reference covers <strong>' + fmt(counts.regions) + ' regional states and ' + fmt(counts.cityAdministrations) + ' city administrations</strong>, plus a separate contested source grouping. It contains ' + fmt(counts.listedUnits) + ' listed ADM3 units and ' + fmt(counts.documentedUnmappedUnits) + ' documented unmapped units: ' + fmt(counts.totalUnits) + ' supported units in total. Addis Ababa entries are sub-cities; this is not a complete list of every lower-level urban woreda.</p><p>Source: <a href="' + esc(meta.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(meta.sourceTitle) + '</a>. Updated ' + esc(meta.updatedAt) + '; reviewed ' + esc(meta.reviewedAt) + '; valid-from date ' + esc(meta.validFrom) + '. Retrieved ' + esc(meta.retrievedAt) + '.</p><p>Names, parent zones and P-codes follow the cited source. The contested category is preserved as a source grouping and is not presented as an additional regional state. P-codes distinguish places with repeated names. Source aliases are searchable where supplied.</p><ul>' + (meta.caveats || []).map((text) => '<li>' + esc(text) + '</li>').join('') + '</ul><p>Supplementary administrative identifiers: <a href="' + esc(meta.supplementUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(meta.supplementTitle) + '</a>.</p><p>Reuse: <a href="' + esc(meta.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(meta.license) + '</a>.</p><p class="fine-print">' + esc(meta.attribution) + '</p><p class="fine-print">' + esc(meta.disclaimer) + '</p><p>Imported records receive a geography match only when the P-code (or supported source alias), name and region agree with the reference. Unknown or conflicting identities remain unverified in an unclassified zone. Matching an administrative identity does not validate the imported fertilizer data.</p></div></section>';
}

function exportGeography(row) {
  const geo = geographyFor(row);
  return {
    woreda_pcode: geo.pcode, woreda_source_id: geo.sourceId, zone: geo.zoneName,
    zone_pcode: geo.zonePcode, region_pcode: geo.regionPcode,
    geography_status: geo.status === 'matched' ? geo.sourceStatus : geo.status,
    geography_source: geo.status === 'matched' ? GEOGRAPHY_META.sourceUrl : '',
    geography_version: geo.status === 'matched' ? GEOGRAPHY_META.version : ''
  };
}

function renderMethod() {
  const meta = state.report.meta;
  const resource = (href, title, description, download = false) => '<a class="resource-link" href="' + href + '"' + (download ? ' download' : ' target="_blank" rel="noopener noreferrer"') + '><div><strong>' + esc(title) + '</strong><span>' + esc(description) + '</span></div>' + icon('file') + '</a>';
  const step = (number, title, text) => '<div class="method-step"><div class="step-number">' + number + '</div><div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div></div>';
  return geographyMethodMarkup() + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>What this forecast means</h2><p>A documented purchase-demand proxy at district/product/season level.</p></div></div><div class="panel-body method-prose"><p>The target is recorded sales plus recorded unfilled orders. It estimates a purchasing signal in the source records. It does not estimate total agronomic fertilizer need or prescribe an application rate.</p><div class="formula">Purchase-demand proxy = sales + recorded unfilled orders</div><p>When unfilled orders are missing, sales alone are eligible only when the record explicitly reports zero stockout days. Otherwise the target is unknown. The engine excludes censored or missing targets instead of manufacturing a zero.</p><p>All fertilizer quantities use <strong>quintals (qtl); 1 qtl = 100 kg</strong>. Registered area uses hectares. Seasons are integer years; regional cropping calendars are not represented by separate sub-seasons in this prototype.</p></div></section><section class="panel"><div class="panel-heading"><div><h2>Independent by design</h2><p>Demonstration status and data handling.</p></div></div><div class="panel-body method-prose"><p>This is an independent research prototype inspired by the EABC fertilizer-demand challenge. It is not an official EABC service, has no official affiliation, and does not claim access to enterprise data.</p><p>The initial dataset uses sourced Ethiopian administrative names and P-codes with deterministic synthetic fertilizer records. All quantities, including those attached to urban sub-cities, are simulated and do not estimate local fertilizer activity or needs. Imported files remain <strong>unverified</strong>. Model scores, charts, and quality flags are calculated from the loaded data, not hardcoded performance claims.</p><p>CSV data and review notes stay in browser memory. The app makes no data-upload requests. A page reload restores the demo; use the CSV export or printable brief to keep reviewed results.</p></div></section></div>'
    + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>How the analysis works</h2></div></div><div class="panel-body">'
    + step(1,'Validate rows and establish the cutoff','The engine checks identifiers, numeric fields, seasons, duplicate records, missing outcomes, stockout censoring, and dates. Undated or late planning features are ignored. Records after the planning season do not enter training.')
    + step(2,'Compare five forecasting methods','The comparison includes a previous-season baseline, a three-season mean, pooled ridge regression, gradient boosting and hierarchical growth. Feature transforms are fitted within each historical training fold. Planned stock is used for stock scenarios, never as a predictor of demand.')
    + step(3,'Select on earlier validation seasons','Automatic model selection uses forward-fold WAPE before the final observed holdout, subject to a minimum paired sample. The latest historical holdout is reserved for evaluation. Small samples trigger documented fallbacks.')
    + step(4,'Refit, then forecast the planning season','The current method is refitted using eligible earlier history. Predictions are nonnegative and subject to documented extrapolation caps. District input summaries are context, not causal or SHAP explanations.') + '</div></section><section class="panel"><div class="panel-heading"><div><h2>Uncertainty and important limits</h2></div></div><div class="panel-body method-prose"><p>Individual error bands target an empirical <strong>' + esc(meta.bandLevel || 80) + '% range</strong> using absolute residuals from earlier forward folds, pooled by product and effective model. At least <strong>' + esc(meta.bandMinimumSamples || 12) + ' earlier errors</strong> are required; otherwise no band is shown.</p><p>These bands are not guaranteed confidence bounds. A sum of district lower and upper bands is an illustrative planning range, <strong>not a calibrated portfolio interval</strong>.</p><p>Prior-season outcomes are assumed to be finalized before the applicable forecast cutoff. Outcome-availability timestamps are not provided. Small samples, changing crop calendars, reporting behavior, shocks, and censored demand can limit transfer to real operations.</p><p>Scenario adjustments and stock overrides are explicit planning assumptions. They do not retrain the model and do not demonstrate reduced stockouts, reduced carryover, farmer benefit, or causal impact.</p></div></section></div>'
    + '<div class="two-column"><section class="panel"><div class="panel-heading"><div><h2>Sources and demonstration materials</h2><p>Inspect the challenge, model notes, schema, and demonstration data.</p></div></div><div class="panel-body"><div class="resource-list">'
    + resource('https://apply.kama.et/enterprises/ethiopian-agricultural-business-corporation','Official EABC challenge page','External source · KAMA programme')
    + resource(GEOGRAPHY_META.sourceUrl,'Ethiopia administrative reference','OCHA / HDX · source names, P-codes, coverage and reuse terms')
    + resource('./geography-notes.md','Geography coverage and provenance','Source versions, urban-unit coverage, unmapped entries and attribution')
    + resource('./geography.csv','Administrative name reference CSV','All supported unit names, P-codes, parent zones and source statuses',true)
    + resource('./planning-notes.md','Planning calculations','Risk scores, map coverage, allocation, question matching and pilot comparisons')
    + resource('./modeling.md','Modeling notes','Target rules, feature availability, validation, bands, caps and fallbacks')
    + resource('./data-dictionary.md','Data dictionary','CSV fields, units, nullable values and date conventions')
    + resource('./sample-data.csv','Synthetic demonstration dataset','Real administrative identities with synthetic fertilizer records for every supported source unit',true)
    + '</div></div></section><section class="panel"><div class="panel-heading"><div><h2>Before an operational pilot</h2><p>Use the prototype as a reviewable starting point.</p></div></div><div class="panel-body method-prose"><ul><li>Agree on data access, target definitions, season calendars, historical availability, and the interpretation of stockout periods.</li><li>Validate historical records with domain experts and evaluate performance on new, real observations.</li><li>Pre-register pilot outcomes, decision logging, comparison sites, and the treatment of supply constraints.</li><li>Review prediction failures, missing-stock cases, and planner overrides before any procurement decision.</li></ul><div class="annotation" style="margin-top:20px">' + icon('info') + '<p>No field validation, partner commitment, commercial traction, or operational approval is implied.</p></div></div></section></div>';
}

function openDrawer(key) {
  const row = forecastRows().find((item) => scenarioKey(item) === key);
  if (!row) return;
  state.selectedKey = key;
  state.previousFocus = document.activeElement;
  const note = state.notes.get(noteKey(row)) || '';
  const override = state.scenario.stockOverrides[key];
  const flags = row.flags || [];
  $('districtDrawer').innerHTML = '<header class="drawer-header"><div><div class="eyebrow">WOREDA / ADMIN UNIT REVIEW</div><h2 id="drawerTitle">' + esc(row.district) + '</h2><p>' + esc(geographyDescription(row)) + ' · ' + esc(row.product) + ' · Planning season ' + state.forecastSeason + '</p><p class="district-code">' + esc(geographyIdentity(row)) + '</p></div><button class="icon-button" id="closeDrawer" aria-label="Close district review">' + icon('close') + '</button></header><div class="drawer-content"><div class="drawer-metrics"><div class="drawer-metric"><label>Base purchase-demand forecast</label><strong>' + fmt(row.forecast) + '</strong><span>qtl · ' + esc(modelLabel(row.actualModelId || row.modelId)) + '</span></div><div class="drawer-metric secondary"><label>' + esc(row.bandLevel || state.report.meta.bandLevel || 80) + '% empirical error band</label><strong>' + (row.bandAvailable ? fmt(row.lower) + '–' + fmt(row.upper) : 'Unavailable') + '</strong><span>' + (row.bandAvailable ? fmt(row.bandSampleCount) + ' earlier calibration errors' : 'Insufficient earlier calibration evidence') + '</span></div></div><section class="drawer-section"><div class="drawer-title-row"><h3>History and base forecast</h3>' + pill(fmt(row.trustedTargetCount) + ' usable targets') + '</div>' + chartMarkup([row],{id:'drawer-chart',detail:true}) + '</section><section class="drawer-section"><div class="drawer-title-row"><h3>Input context</h3></div><div class="driver-list">' + (row.drivers || []).map((driver) => '<div class="driver-row"><div><span>' + esc(driver.label) + '</span><small>' + esc(driver.note || '') + '</small></div><strong>' + fmt(driver.value,1) + (known(driver.value) && driver.unit ? ' ' + esc(driver.unit) : '') + '</strong></div>').join('') + '<div class="driver-row"><div><span>Feature date / forecast cutoff</span><small>Feature dates describe availability, not the outcome date.</small></div><strong>' + esc(row.featureAsOf || 'Unknown') + '<br>' + esc(row.forecastCutoff || 'Unknown') + '</strong></div></div><p class="scenario-note">These are input summaries, not causal effects or feature-contribution scores. Defensive forecast cap: ' + fmt(row.cap) + ' qtl.</p></section>'
    + planner.explain(row)
    + (flags.length ? '<section class="drawer-section"><div class="drawer-title-row"><h3>Review flags</h3>' + pill(flags.length + ' to inspect','pill-amber') + '</div><ul class="flag-list">' + flags.map((flag) => '<li>' + esc(flagText(flag)) + '</li>').join('') + '</ul></section>' : '')
    + '<section class="drawer-section"><div class="drawer-title-row"><h3>Stock scenario</h3>' + pill('Planning assumption','pill-blue') + '</div><p class="fine-print" style="margin-bottom:16px">Recorded stock: <strong>' + (known(row.plannedStock) ? fmt(row.plannedStock) + ' qtl' : 'Unknown') + '</strong>. The sliders apply across the selected scope; the stock override below applies only to this series.</p><div class="scenario-controls">' + sliderMarkup('drawer-demand','Scope-wide demand adjustment','demandAdjustmentPct',-30,50) + sliderMarkup('drawer-stock','Scope-wide stock adjustment','stockAdjustmentPct',-50,100) + '</div><div class="stock-override-row"><div class="filter-field"><label for="stockOverride">Override stock for this series · qtl</label><input id="stockOverride" type="number" min="0" max="1000000000000" step="any" inputmode="decimal" placeholder="' + (known(row.plannedStock) ? 'Recorded: ' + fmt(row.plannedStock) : 'No recorded stock') + '" value="' + (known(override) ? String(override) : '') + '" aria-describedby="stockOverrideHelp"></div><button class="button button-secondary button-small" id="clearStockOverride" data-action="clear-stock-override"' + (known(override) ? '' : ' disabled') + '>Use recorded stock</button></div><p id="stockOverrideHelp" class="scenario-note">An explicit zero is a zero-stock assumption. Leave the override blank to use recorded stock; missing recorded stock remains unknown.</p><div id="drawerScenarioResults"></div><button class="text-button" data-action="reset-scenario" style="margin-top:14px">Reset all scenario assumptions</button></section>'
    + '<section class="drawer-section review-note"><div class="drawer-title-row"><h3>Review notes</h3>' + pill('Session only') + '</div><label for="reviewNote">Checks, assumptions, or your planning decision</label><textarea id="reviewNote" maxlength="1500" placeholder="Record a data check, decision, or reason for an override…">' + esc(note) + '</textarea><div class="note-footer"><span id="noteStatus">Included in CSV export and the printable brief.</span><span id="noteCount">' + note.length + ' / 1500</span></div></section><div class="drawer-footer">' + esc(sourceLabel()) + '. Stock gaps are planning arithmetic. They are not realized stockouts, excess inventory, or evidence of impact.</div></div>';
  $('detailBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
  updateScenarioOutputs();
  $('districtDrawer').focus();
}
function closeDrawer(restoreFocus = true) {
  if (!$('detailBackdrop')) return;
  $('detailBackdrop').hidden = true;
  document.body.style.overflow = '';
  state.selectedKey = null;
  if (restoreFocus && state.previousFocus?.isConnected) state.previousFocus.focus({preventScroll:true});
  state.previousFocus = null;
}
function drawerScenarioMarkup(row) {
  const result = rowScenario(row);
  const excess = known(result.shortfall) && result.shortfall === 0 && known(result.excess) && result.excess > 0;
  return '<div class="scenario-results"><div class="scenario-result"><span>Scenario demand</span><strong>' + fmt(result.forecast) + '</strong><small>qtl · base forecast adjusted</small></div><div class="scenario-result"><span>Scenario stock</span><strong>' + fmt(result.stock) + '</strong><small>qtl · explicit assumption</small></div><div class="scenario-result"><span>' + (excess ? 'Stock above demand' : 'Demand above stock') + '</span><strong>' + fmt(excess ? result.excess : result.shortfall) + '</strong><small>qtl · planning comparison</small></div></div>'
    + (!result.stockKnown || !result.forecastKnown ? '<div class="annotation warning" style="margin-top:14px">' + icon('info') + '<p>' + (!result.forecastKnown ? 'No usable base forecast is available. A stock override cannot create a demand estimate.' : 'Stock is unknown. Enter an explicit stock assumption to calculate a scenario gap.') + '</p></div>' : '');
}
function updateScenarioOutputs() {
  document.querySelectorAll('[data-scenario-display]').forEach((output) => {
    output.textContent = signed(state.scenario[output.dataset.scenarioDisplay],0) + '%';
  });
  document.querySelectorAll('[data-scenario-control]').forEach((input) => {
    input.value = String(state.scenario[input.dataset.scenarioControl]);
  });
  if ($('portfolioScenarioResults')) $('portfolioScenarioResults').innerHTML = portfolioScenarioMarkup();
  const row = forecastRows().find((item) => scenarioKey(item) === state.selectedKey);
  if (row && $('drawerScenarioResults')) {
    $('drawerScenarioResults').innerHTML = drawerScenarioMarkup(row);
    const override = state.scenario.stockOverrides[scenarioKey(row)];
    if ($('clearStockOverride')) $('clearStockOverride').disabled = !known(override);
    if ($('stockOverride') && document.activeElement !== $('stockOverride')) $('stockOverride').value = known(override) ? String(override) : '';
  }
}

let importSequence = 0;
function showImportError(messages) {
  state.importMessages = {errors:messages, warnings:[]};
  if (state.view === 'quality') renderView();
  toast('CSV not imported. The current dataset is unchanged. ' + messages[0], true);
}
async function importFile(file) {
  if (!file) return;
  const request = ++importSequence;
  if (file.size > MAX_FILE_BYTES) {
    showImportError(['The file exceeds ' + fmt(MAX_FILE_BYTES/1024/1024) + ' MB. Reduce its size and try again.']);
    return;
  }
  if (!/\.csv$/i.test(file.name)) {
    showImportError(['Choose a .csv file using the template headers.']);
    return;
  }
  toast('Reading and checking the CSV locally…');
  try {
    const text = await file.text();
    if (request !== importSequence) return;
    const parsed = parseCSV(text);
    if (parsed.errors?.length) { showImportError(parsed.errors); return; }
    if (!parsed.records?.length) { showImportError(['The file has no data rows. Add historical records and optional planning rows.']); return; }
    setDataset(parsed.records, {synthetic:false, filename:file.name, forecastSeason:inferSeason(parsed.records)});
    state.importMessages = {errors:[], warnings:parsed.warnings || []};
    recompute();
    toast('Imported ' + fmt(parsed.records.length) + ' rows locally. Planning season: ' + state.forecastSeason + '. Data remain unverified.');
  } catch (error) {
    if (request !== importSequence) return;
    showImportError([error instanceof Error ? error.message : 'The file could not be read. Try a UTF-8 CSV file.']);
  }
}
function bindUploadZone() {
  const zone = $('uploadZone');
  if (!zone) return;
  ['dragenter','dragover'].forEach((name) => zone.addEventListener(name, (event) => {
    event.preventDefault();
    zone.classList.add('is-dragging');
  }));
  zone.addEventListener('dragleave', (event) => {
    if (!zone.contains(event.relatedTarget)) zone.classList.remove('is-dragging');
  });
  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('is-dragging');
    const files = event.dataTransfer?.files;
    if (files?.length !== 1) { showImportError(['Import one CSV file at a time.']); return; }
    importFile(files[0]);
  });
}
function toast(message, error = false) {
  clearTimeout(state.toastTimer);
  $('toast').textContent = message;
  $('toast').classList.toggle('error', error);
  $('toast').hidden = false;
  state.toastTimer = setTimeout(() => { $('toast').hidden = true; }, error ? 9000 : 5500);
}
function downloadText(text, filename, mime = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([text],{type:mime}));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
function exportForecasts() {
  const rows = forecastRows().map((row) => {
    const scenario = rowScenario(row);
    return {
      district_id:row.districtId, district:row.district, region:row.region, product:row.product, ...exportGeography(row),
      forecast_season:state.forecastSeason, forecast_qtl:row.forecast,
      crop:row.inputs.crop,planting_week:row.inputs.week,rainfall_mm:row.inputs.rain,cultivated_area_ha:row.inputs.cultivated,
      receipts_qtl:row.inputs.receipts,explanation:JSON.stringify(row.explanation),
      lower_error_band_qtl:row.lower, upper_error_band_qtl:row.upper, band_level_percent:row.bandLevel,
      requested_model:row.modelId, effective_model:row.actualModelId || row.modelId,
      planned_stock_qtl:row.plannedStock, scenario_demand_adjustment_percent:state.scenario.demandAdjustmentPct,
      scenario_stock_adjustment_percent:state.scenario.stockAdjustmentPct,
      scenario_stock_override_qtl:state.scenario.stockOverrides[scenarioKey(row)] ?? null,
      scenario_demand_qtl:scenario.forecast, scenario_stock_qtl:scenario.stock,
      scenario_demand_above_stock_qtl:scenario.shortfall, scenario_stock_above_demand_qtl:scenario.excess,
      trusted_history_targets:row.trustedTargetCount, forecast_flags:(row.flags || []).map(flagText).join(' | '),
      review_note:state.notes.get(noteKey(row)) || '', data_source:sourceLabel()
    };
  });
  if (!rows.length) { toast('There are no forecast rows to export.',true); return; }
  downloadText(toCSV(rows,Object.keys(rows[0])),'fertilizer_forecasts_' + state.forecastSeason + '_' + (state.synthetic ? 'synthetic' : 'imported') + '.csv');
  toast('Forecast CSV exported for all ' + rows.length + ' series in the current geography/product scope, including scenario assumptions and review notes.');
}
function exportValidation() {
  const rows = (state.report?.backtest || []).map((row) => ({
    model:row.modelId, effective_model:row.actualModelId || row.modelId, evaluation_season:row.season,
    phase:row.phase, district_id:row.districtId, district:row.district, region:row.region, product:row.product, ...exportGeography(row),
    actual_demand_proxy_qtl:row.actual, prediction_qtl:row.prediction,
    lower_error_band_qtl:row.lower, upper_error_band_qtl:row.upper,
    calibration_sample:row.bandSampleCount, data_source:sourceLabel()
  }));
  if (!rows.length) { toast('No forward-validation pairs are available to export.',true); return; }
  downloadText(toCSV(rows,Object.keys(rows[0])),'fertilizer_validation_' + state.forecastSeason + '.csv');
  toast('Forward-validation results exported for every method in the current scope.');
}
function buildPrintBrief() {
  if(state.view==='brief' && !state.error){
    $('printRegion').innerHTML='<article class="brief-copy">'+esc(planner.reportText())+'</article>';
    return;
  }
  if (!state.report || state.error) return;
  const report = state.report, score = activeScore(), base = baseScenario(), scenario = currentScenario();
  const rows = forecastRows().slice().sort((a,b) => String(a.district).localeCompare(String(b.district)) || String(a.product).localeCompare(String(b.product)));
  const limited = rows.slice(0,80);
  const table = limited.map((row) => {
    const sim = rowScenario(row);
    return '<tr><td>' + esc(row.district) + '<br><span class="muted">' + esc(geographyDescription(row)) + '<br>' + esc(geographyIdentity(row)) + '</span></td><td>' + esc(row.product) + '</td><td class="numeric">' + fmt(row.forecast,1) + '</td><td class="numeric">' + (row.bandAvailable ? fmt(row.lower,1) + '–' + fmt(row.upper,1) : 'Unavailable') + '</td><td class="numeric">' + fmt(row.plannedStock,1) + '</td><td class="numeric">' + fmt(sim.stock,1) + '</td><td class="numeric">' + fmt(sim.shortfall,1) + '</td><td>' + esc((row.flags || []).map(flagText).join('; ') || 'No forecast flags') + '</td></tr>';
  }).join('');
  const notes = rows.filter((row) => state.notes.get(noteKey(row))).map((row) => '<div class="print-notes"><strong>' + esc(row.district + ' · ' + row.product) + '</strong><p>' + esc(state.notes.get(noteKey(row))) + '</p></div>').join('');
  const timestamp = new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Addis_Ababa'}).format(new Date());
  $('printRegion').innerHTML = '<h1>Fertilizer Demand Lab</h1><div class="print-meta">Planning brief · ' + esc(timestamp) + ' EAT · Season ' + state.forecastSeason + '<br>Scope: ' + esc(geographicScopeLabel()) + ' · Method: ' + esc(modelLabel(activeModel())) + '</div><div class="print-notice"><strong>' + esc(sourceLabel()) + '.</strong> Independent prototype; no official EABC affiliation. Quantities use qtl (1 qtl = 100 kg). The target is a purchase-demand proxy, not agronomic need. Real administrative names do not imply real fertilizer activity. Geography: ' + esc(GEOGRAPHY_META.sourceTitle) + ' · version ' + esc(GEOGRAPHY_META.version) + ' · ' + esc(GEOGRAPHY_META.updatedAt) + '. Urban source units include sub-cities; documented unmapped units are identified in the table.</div><div class="print-metrics"><div><strong>' + fmt(base.forecast) + ' qtl</strong><span>Base forecast across available series</span></div><div><strong>' + pct(score.holdoutWape) + '</strong><span>Final holdout WAPE · n = ' + fmt(score.n) + '</span></div><div><strong>' + fmt(report.quality.issues?.length || 0) + '</strong><span>Data quality flags in scope</span></div><div><strong>' + fmt(scenario.knownStockCount) + ' / ' + fmt(rows.length) + '</strong><span>Series with scenario stock and forecast</span></div></div><h2>Model and planning evidence</h2><p>' + esc(report.selection.description) + '</p><p>Final holdout MAE: ' + fmt(score.holdoutMae,1) + ' qtl; signed bias: ' + (known(score.holdoutBias) ? signed(score.holdoutBias) + '%' : 'unavailable') + '; empirical band coverage: ' + pct(score.coverage) + ' (band n = ' + fmt(score.bandN) + '). These are ' + (state.synthetic ? 'synthetic-data' : 'unverified imported-data') + ' results, not field-validation claims.</p><p>Scenario assumptions: demand ' + signed(state.scenario.demandAdjustmentPct,0) + '%; stock ' + signed(state.scenario.stockAdjustmentPct,0) + '%. Per-series stock overrides are included where entered. Scenario demand above stock: ' + fmt(scenario.shortfall,1) + ' qtl across known cases. Unknown stock: ' + fmt(scenario.missingStockCount) + ' series; unavailable forecast: ' + fmt(scenario.unavailableForecastCount) + ' series.</p><h2>Woreda / admin unit / product outlook</h2>' + (rows.length > limited.length ? '<p>Showing the first ' + limited.length + ' of ' + rows.length + ' series. The CSV export contains the complete current scope.</p>' : '') + '<table><thead><tr><th>Woreda / zone / region</th><th>Product</th><th class="numeric">Base forecast</th><th class="numeric">Individual error band</th><th class="numeric">Recorded stock</th><th class="numeric">Scenario stock</th><th class="numeric">Scenario gap</th><th>Input flags</th></tr></thead><tbody>' + table + '</tbody></table>' + (notes ? '<h2>Review notes</h2>' + notes : '') + '<h2>Interpretation and limitations</h2><p>Individual bands target an empirical ' + esc(report.meta.bandLevel || 80) + '% range from earlier forward-fold errors; future coverage is not guaranteed. Summed district error bands are not a calibrated portfolio interval. Blank values remain unknown. Prior-season outcomes are assumed finalized before the cutoff; no outcome-availability timestamps are supplied.</p><p>Stock gaps are planning arithmetic. Reductions in stockouts or carryover, planner adoption, farmer benefit, and causal impact are not measured. A prospective pilot with consistent records and a documented comparison is required.</p><div class="print-footer">Generated locally by Fertilizer Demand Lab. Data were not uploaded. Official challenge context: https://apply.kama.et/enterprises/ethiopian-agricultural-business-corporation</div>';
}
function setNav(open) {
  $('sidebar').classList.toggle('is-open',open);
  $('navBackdrop').hidden = !open;
  $('menuButton').setAttribute('aria-expanded',String(open));
  $('menuButton').setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation');
}

$('filterForm').addEventListener('submit',(event) => event.preventDefault());
$('regionFilter').addEventListener('change',(event) => {
  closeDrawer(false); state.region = event.target.value; state.zone = ''; state.woreda = ''; state.search = ''; populateFilters(); recompute();
});
$('zoneFilter').addEventListener('change',(event) => {
  closeDrawer(false); state.zone = event.target.value; state.woreda = ''; state.search = ''; populateFilters(); recompute();
});
$('woredaFilter').addEventListener('change',(event) => {
  closeDrawer(false); state.woreda = event.target.value; state.search = ''; recompute();
});
$('productFilter').addEventListener('change',(event) => {
  closeDrawer(false); state.product = event.target.value; state.search = ''; recompute();
});
$('modelFilter').addEventListener('change',(event) => {
  closeDrawer(false); state.modelId = event.target.value; recompute();
});
$('seasonFilter').addEventListener('input',(event) => {
  const value = Number(event.target.value);
  const valid = event.target.value.trim() !== '' && Number.isInteger(value) && value >= 1900 && value <= 2200;
  event.target.setCustomValidity(valid ? '' : 'Enter an integer planning year between 1900 and 2200.');
});
$('seasonFilter').addEventListener('change',(event) => {
  const value = Number(event.target.value);
  if (!event.target.value.trim() || !Number.isInteger(value) || value < 1900 || value > 2200) {
    event.target.setCustomValidity('Enter an integer planning year between 1900 and 2200.');
    event.target.reportValidity();
    return;
  }
  event.target.setCustomValidity('');
  if (value === state.forecastSeason) return;
  closeDrawer(false); state.forecastSeason = value; resetScenarioState(); recompute();
});
$('resetFilters').addEventListener('click',() => {
  closeDrawer(false); state.region = ''; state.zone = ''; state.woreda = ''; state.product = ''; state.modelId = 'auto'; state.search = ''; state.issueLevel = ''; populateFilters(); recompute();
  toast('Geography, product, and method filters reset. The planning season is unchanged.');
});
$('menuButton').addEventListener('click',() => setNav(!$('sidebar').classList.contains('is-open')));
$('navBackdrop').addEventListener('click',() => { setNav(false); $('menuButton').focus(); });
$('detailBackdrop').addEventListener('click',(event) => { if (event.target === $('detailBackdrop')) closeDrawer(); });
$('exportButton').addEventListener('click',exportForecasts);
$('printButton').addEventListener('click',() => { buildPrintBrief(); window.print(); });
window.addEventListener('beforeprint',buildPrintBrief);
window.addEventListener('hashchange',() => { const view = location.hash.slice(1); if (views[view]) changeView(view); });

document.addEventListener('click',(event) => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) { event.preventDefault(); changeView(viewButton.dataset.view,true); return; }
  const rowButton = event.target.closest('[data-open-district]');
  if (rowButton) { openDrawer(rowButton.dataset.openDistrict); return; }
  if (event.target.closest('#closeDrawer')) { closeDrawer(); return; }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  if (action === 'reset-demo') { importSequence++; loadDemo(true); }
  if (action === 'table-previous') { state.tablePage = Math.max(1,state.tablePage-1); renderDistrictTable(); }
  if (action === 'table-next') { state.tablePage++; renderDistrictTable(); }
  if (action === 'issue-previous') { state.issuePage = Math.max(1,state.issuePage-1); renderIssues(); }
  if (action === 'issue-next') { state.issuePage++; renderIssues(); }
  if (action === 'download-template') { downloadText(makeTemplateCSV(),'fertilizer_data_template.csv'); toast('CSV template downloaded. Keep the original 13 headers and leave unknown numeric values blank.'); }
  if (action === 'export-validation') exportValidation();
  if (action === 'reset-scenario') { resetScenarioState(); updateScenarioOutputs(); toast('All scenario adjustments and per-series stock overrides reset. Base forecasts are unchanged.'); }
  if (action === 'clear-stock-override') {
    if (state.selectedKey) delete state.scenario.stockOverrides[state.selectedKey];
    $('stockOverride')?.setCustomValidity('');
    if ($('stockOverride')) $('stockOverride').value = '';
    updateScenarioOutputs();
  }
});
document.addEventListener('input',(event) => {
  const target = event.target;
  if (target.id === 'districtSearch') { state.search = target.value; state.tablePage = 1; renderDistrictTable(); }
  if (target.dataset.scenarioControl) {
    state.scenario[target.dataset.scenarioControl] = Number(target.value);
    updateScenarioOutputs();
  }
  if (target.id === 'reviewNote') {
    const row = forecastRows().find((item) => scenarioKey(item) === state.selectedKey);
    if (row) {
      state.notes.set(noteKey(row),target.value);
      $('noteStatus').textContent = 'Saved in this session · export to keep a copy.';
      $('noteCount').textContent = target.value.length + ' / 1500';
    }
  }
  if (target.id === 'stockOverride') {
    if (!state.selectedKey) return;
    if (!target.value.trim()) {
      delete state.scenario.stockOverrides[state.selectedKey]; target.setCustomValidity(''); updateScenarioOutputs(); return;
    }
    const value = Number(target.value);
    if (!known(value) || value < 0 || value > 1e12) {
      target.setCustomValidity('Use a non-negative stock quantity up to 1,000,000,000,000 qtl, or leave this field blank.');
      return;
    }
    target.setCustomValidity('');
    state.scenario.stockOverrides[state.selectedKey] = value;
    updateScenarioOutputs();
  }
});
document.addEventListener('change',(event) => {
  const target = event.target;
  if (target.id === 'tableSort') { state.sort = target.value; state.tablePage = 1; renderDistrictTable(); }
  if (target.id === 'issueLevel') { state.issueLevel = target.value; state.issuePage = 1; renderIssues(); }
  if (target.id === 'csvFileInput') { const file = target.files?.[0]; importFile(file); target.value = ''; }
  if (target.id === 'stockOverride' && !target.validity.valid) target.reportValidity();
});
document.addEventListener('keydown',(event) => {
  if (event.target.id === 'chooseFileLabel' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); $('csvFileInput')?.click(); }
  if (event.key === 'Escape') {
    if (!$('detailBackdrop').hidden) { event.preventDefault(); closeDrawer(); }
    else if ($('sidebar').classList.contains('is-open')) { setNav(false); $('menuButton').focus(); }
  }
  if (event.key === 'Tab' && !$('detailBackdrop').hidden) {
    const drawer = $('districtDrawer');
    const focusable = [...drawer.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex="0"]')].filter((element) => element.getClientRects().length);
    const first = focusable[0], last = focusable[focusable.length-1];
    if (!first) { event.preventDefault(); drawer.focus(); }
    else if (event.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

try {
  loadDemo();
  window.__demandLabReady = true;
} catch (error) {
  window.__demandLabReady = true;
  $('main-content').innerHTML = '<div class="empty-state"><h2>The workspace could not start.</h2><p>' + esc(error instanceof Error ? error.message : 'A required module failed to load.') + '</p><p>Reload the page, or check that all application files are served together from the same location.</p><button class="button button-primary" id="reloadWorkspace">Reload workspace</button></div>';
  $('reloadWorkspace')?.addEventListener('click',() => location.reload());
  $('exportButton').disabled = true;
  $('printButton').disabled = true;
}
