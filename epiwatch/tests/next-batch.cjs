const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(__dirname, '..');
const out = path.resolve(process.env.TEST_OUTPUT || path.join(__dirname, 'output'));
let browser, server, url, passed = 0, failed = 0;
const rows = [
  '2026-W48,Afar,Kilbati (Zone 2),Wasama,Malaria,10,0,On time',
  '2026-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,20,0,On time',
  '2026-W48,Central Ethiopia,Hadiya,Shashogo,Malaria,0,0,On time',
  '2026-W49,Central Ethiopia,Hadiya,Shashogo,Malaria,,,Missing',
  '2026-W48,Afar,Kilbati (Zone 2),Wasama,Measles,2,0,On time',
  '2026-W49,Afar,Kilbati (Zone 2),Wasama,Measles,4,0,On time',
];
async function test(name, fn, options = {}) {
  if (process.env.TEST_FILTER && !new RegExp(process.env.TEST_FILTER).test(name)) return;
  const context = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true, viewport: { width: 1280, height: 900 }, ...options.context });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.locator('h1').waitFor();
    if (process.env.EXPECTED_BUILD) assert.equal(await page.locator('meta[name=epiwatch-build]').getAttribute('content'), process.env.EXPECTED_BUILD);
    await fn(page, context);
    assert.deepEqual(errors, []);
    console.log('PASS ' + name); passed++;
  } catch (e) {
    console.error('FAIL ' + name + '\n' + e.stack); failed++;
    await page.screenshot({ path: path.join(out, 'next-' + name.replace(/\W/g, '_') + '.png'), fullPage: true }).catch(() => {});
  } finally { await context.close(); }
}
async function choose(p, name) { await p.getByRole('combobox', { name: 'Condition', exact: true }).selectOption(name); }
async function nav(p, name) { await p.getByRole('navigation').getByRole('button', { name, exact: true }).click(); }
async function load(p, data = rows) {
  await p.getByRole('banner').getByRole('button', { name: 'Data', exact: true }).click();
  await p.locator('#file').setInputFiles({ name: 'rates-fixture.csv', mimeType: 'text/csv', buffer: Buffer.from(['week,region,zone,woreda,condition,cases,deaths,status', ...data].join('\r\n')) });
  await p.getByRole('button', { name: 'Use CSV', exact: true }).click();
  await p.waitForFunction(() => !document.querySelector('dialog').open || !document.querySelector('#importErr').textContent.includes('Checking'));
  assert.equal(await p.getByRole('dialog').isVisible(), false);
}
const populationHeader = 'region,zone,woreda,condition,population,valid_from,valid_to,reference_year,source';
const populationLine = (region, population, start = '2026-W48', end = '2026-W49') => `${region},,,Malaria,${population},${start},${end},2026,Synthetic population register`;
async function importPopulations(p, records, invalid = false) {
  await p.locator('#population-manage').click();
  await p.getByRole('dialog').getByText('Import or export population CSV', { exact: true }).click();
  await p.locator('#population-file').setInputFiles({ name: 'populations.csv', mimeType: 'text/csv', buffer: Buffer.from([populationHeader, ...records].join('\r\n')) });
  await p.locator('#population-import').click();
  if (invalid) await p.locator('#population-error').filter({ hasText: /./ }).waitFor();
  else await p.getByRole('dialog').waitFor({ state: 'hidden' });
}
async function fitsPage(p) {
  const size = await p.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
  assert.ok(size.scroll <= size.viewport + 1, JSON.stringify(size));
}
(async () => {
  await fs.mkdir(out, { recursive: true });
  if (process.env.TEST_URL) url = process.env.TEST_URL;
  else {
    server = http.createServer(async (req, res) => {
      try {
        const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        const file = path.resolve(root, '.' + (name.endsWith('/') ? name + 'index.html' : name));
        if (!file.startsWith(root + path.sep)) throw Error();
        const type = { '.json': 'application/json', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.gz': 'application/gzip' }[path.extname(file)] || 'text/html';
        res.setHeader('Content-Type', type); res.end(await fs.readFile(file));
      } catch { res.statusCode = 404; res.end('Not found'); }
    });
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    url = `http://127.0.0.1:${server.address().port}/`;
  }
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });

  await test('skip link focuses current content without resetting filters', async p => {
    await choose(p, 'Malaria');
    await p.getByRole('combobox', { name: 'Region or city', exact: true }).selectOption('Afar');
    await p.getByRole('link', { name: 'Skip to content', exact: true }).focus();
    await p.keyboard.press('Enter');
    assert.equal(await p.evaluate(() => document.activeElement.id), 'content');
    assert.equal(await p.getByRole('combobox', { name: 'Condition', exact: true }).inputValue(), 'Malaria');
    assert.equal(await p.getByRole('combobox', { name: 'Region or city', exact: true }).inputValue(), 'Afar');
  });

  for (const width of [320, 390]) await test(`mobile ${width}px navigation remains one row with reachable touch targets`, async p => {
    const buttons = p.getByRole('navigation').getByRole('button');
    const rects = await buttons.evaluateAll(els => els.map(el => { const r = el.getBoundingClientRect(); return { top: r.top, height: r.height, width: r.width }; }));
    assert.equal(rects.length, 7);
    assert.ok(Math.max(...rects.map(r => r.top)) - Math.min(...rects.map(r => r.top)) < 2);
    assert.ok(rects.every(r => r.height >= 44 && r.width >= 44), JSON.stringify(rects));
    await fitsPage(p);
    const undersized = await p.locator('button, select, summary, input:not([type=hidden]):not([type=file])').evaluateAll(els => els.filter(el => !el.closest('.plot,.fc-plot')).map(el => ({ label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 50), height: el.getBoundingClientRect().height })).filter(r => r.height > 0 && r.height < 44));
    assert.deepEqual(undersized, []);
    await nav(p, 'Decisions');
    assert.match(await p.locator('h1').innerText(), /Decision/);
    const visible = await p.getByRole('navigation').getByRole('button', { name: 'Decisions', exact: true }).evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; });
    assert.equal(visible, true);
    await fitsPage(p);
  }, { context: { viewport: { width, height: 844 }, isMobile: true, hasTouch: true } });

  await test('weekly trend table matches current metric and distinguishes missing counts', async p => {
    await load(p); await choose(p, 'Malaria');
    await p.getByRole('combobox', { name: 'Region or city', exact: true }).selectOption('Central Ethiopia');
    await p.getByRole('combobox', { name: 'Trend measure', exact: true }).selectOption('cases');
    await p.locator('#weekly-trend-data summary').click();
    const row = week => p.locator('[data-chart-table="weekly"]').getByRole('row').filter({ has: p.getByRole('button', { name: 'Inspect ' + week, exact: true }) });
    assert.equal(await row('2026-W48').getByRole('cell').nth(0).innerText(), '0');
    assert.equal(await row('2026-W49').getByRole('cell').nth(0).innerText(), 'Unavailable');
    const scroll = p.getByRole('region', { name: 'Weekly trend data table', exact: true });
    assert.equal(await scroll.getAttribute('tabindex'), '0');
    await p.getByRole('combobox', { name: 'Trend measure', exact: true }).selectOption('completeness');
    await p.locator('#weekly-trend-data summary').click();
    assert.match(await p.locator('[data-chart-table="weekly"]').innerText(), /Completeness/);
    assert.match(await p.locator('[data-chart-table="weekly"]').innerText(), /100/);
  });

  await test('forecast table exposes observed and horizon values accessibly', async p => {
    await choose(p, 'Malaria'); await nav(p, 'Forecasts');
    await p.locator('#forecast-chart-data summary').click();
    const actual = await p.locator('[data-chart-table="forecast"]').innerText();
    const expected = await p.evaluate(() => ({ week: model.forecast.results[horizon - 1].week, count: forecastNumber(model.forecast.results[horizon - 1].prediction) }));
    assert.ok(actual.includes(expected.week)); assert.ok(actual.includes(expected.count));
    assert.match(actual, /forecast|estimate/i);
  });

  await test('loading message is visible while the application script is delayed', async p => {
    let release;
    const held = new Promise(resolve => { release = resolve; });
    await p.route('**/app.js?*', async route => { await held; await route.continue(); });
    try {
      await p.reload({ waitUntil: 'commit' });
      await p.locator('.startup[role="status"]').waitFor({ state: 'visible' });
      assert.match(await p.locator('.startup').innerText(), /Preparing EpiWatch/);
      assert.equal(await p.locator('h1').count(), 0);
    } finally { release(); }
    await p.locator('h1').waitFor();
  });

  await test('demo population rates clearly identify fictional denominators', async p => {
    await choose(p, 'Malaria');
    assert.match(await p.locator('#population-rates').innerText(), /Fictional demo populations/);
    const values = await p.evaluate(() => populationRateRows().map(r => ({ cases: r.weekly.cases, ...r.weeklyRate })));
    assert.ok(values.length > 1);
    for (const r of values) {
      assert.equal(r.denominator.fictional, true);
      assert.ok(Math.abs(r.value - r.cases * 100000 / r.population) < 1e-10);
    }
    assert.match(await p.locator('#population-rates').innerText(), /do not establish incidence, risk or an attack rate/);
  });

  await test('imported counts require a sourced population and partial rates are unadjusted', async p => {
    await load(p); await choose(p, 'Malaria');
    let value = await p.evaluate(() => populationRateRows()[0]);
    assert.equal(value.weeklyRate.value, null);
    await p.locator('#population-manage').click();
    await p.locator('#population-value').fill('30000');
    await p.locator('#population-source').fill('Synthetic source, whole reporting catchment');
    await p.getByRole('button', { name: 'Save population', exact: true }).click();
    value = await p.evaluate(() => populationRateRows()[0]);
    assert.ok(Math.abs(value.weeklyRate.value - 200 / 3) < 1e-10);
    assert.equal(value.weeklyRate.coverage, 50); assert.equal(value.weeklyRate.status, 'partial');
    assert.equal(value.cumulativeRate.value, 100); assert.equal(value.cumulativeRate.coverage, 75);
    assert.match(await p.locator('#population-rates').innerText(), /Synthetic source, whole reporting catchment/);
    assert.match(await p.locator('#population-rates').innerText(), /Cumulative reported-case rate/);
    await p.locator('#population-manage').click();
    await p.locator('#population-value').fill('9999999999');
    await p.getByRole('button', { name: 'Save population', exact: true }).click();
    assert.match(await p.locator('.population-cards article').first().locator('strong').innerText(), /^<0\.1/);
  });

  await test('regional denominators support comparisons without treating missing reports as zero', async p => {
    await load(p); await choose(p, 'Malaria');
    await importPopulations(p, [populationLine('Afar', 20000), populationLine('Central Ethiopia', 10000)]);
    let values = await p.evaluate(() => populationRateRows().map(r => ({ name: r.name, value: r.weeklyRate.value })));
    assert.equal(values.find(r => r.name === 'Afar').value, 100);
    assert.equal(values.find(r => r.name === 'Central Ethiopia').value, null);
    assert.equal(values[0].value, null);
    await p.getByRole('combobox', { name: 'Week ending period', exact: true }).selectOption('2026-W48');
    values = await p.evaluate(() => populationRateRows().map(r => ({ name: r.name, value: r.weeklyRate.value })));
    assert.equal(values.find(r => r.name === 'Afar').value, 50);
    assert.equal(values.find(r => r.name === 'Central Ethiopia').value, 0);
    const zero = p.locator('#population-comparison').getByRole('row').filter({ has: p.getByRole('button', { name: 'Central Ethiopia', exact: true }) });
    assert.match(await zero.getByRole('cell').nth(1).innerText(), /^0(?:\.0+)?$/);
    await p.locator('#population-comparison').getByRole('button', { name: 'Afar', exact: true }).click();
    assert.equal(await p.getByRole('combobox', { name: 'Region or city', exact: true }).inputValue(), 'Afar');
    assert.equal((await p.evaluate(() => populationRateRows()[0])).weeklyRate.value, 50);
  });

  await test('population validity must cover the cumulative period and selected indicator', async p => {
    await load(p); await choose(p, 'Malaria');
    await importPopulations(p, [populationLine('', 20000, '2026-W49', '2026-W49')]);
    const result = await p.evaluate(() => populationRateRows()[0]);
    assert.equal(result.weeklyRate.value, 100); assert.equal(result.cumulativeRate.value, null);
    await choose(p, 'Measles');
    assert.equal((await p.evaluate(() => populationRateRows()[0])).weeklyRate.value, null);
    await choose(p, 'Malaria');
    await p.getByRole('combobox', { name: 'Week ending period', exact: true }).selectOption('2026-W48');
    assert.equal((await p.evaluate(() => populationRateRows()[0])).weeklyRate.value, null);
  });

  await test('population import rejection preserves records and exports provenance with rates', async p => {
    await load(p); await choose(p, 'Malaria');
    await importPopulations(p, [populationLine('', 20000)]);
    const before = await p.evaluate(() => ({ records: populationRecords, revision: populationRevision }));
    await importPopulations(p, [populationLine('Afar', 10000), populationLine('Unknown', 10000)], true);
    assert.match(await p.locator('#population-error').innerText(), /area does not match/);
    assert.deepEqual(await p.evaluate(() => ({ records: populationRecords, revision: populationRevision })), before);
    await p.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();
    const download = p.waitForEvent('download'); await p.locator('#population-export').click();
    const file = await download, csv = await fs.readFile(await file.path(), 'utf8');
    assert.match(csv, /Population reference year/); assert.match(csv, /Population valid from/); assert.match(csv, /Synthetic population register/);
    assert.match(csv, /Weekly/); assert.match(csv, /Cumulative/); assert.match(csv, /partial/);
  });

  await test('population entries clear on reporting replacement and unsupported indicators stay gated', async p => {
    await load(p); await choose(p, 'Malaria');
    await importPopulations(p, [populationLine('', 20000)]);
    await load(p);
    assert.equal(await p.evaluate(() => populationRecords.length), 0);
    await choose(p, 'Malaria');
    assert.equal((await p.evaluate(() => populationRateRows()[0])).weeklyRate.value, null);
    await choose(p, 'All conditions'); assert.equal(await p.locator('#population-rates').count(), 0);
    await p.getByRole('banner').getByRole('button', { name: 'Data', exact: true }).click();
    await p.getByRole('button', { name: 'Restore simulation', exact: true }).click();
    for (const name of ['Maternal death', 'Adverse events following immunization']) {
      await choose(p, name); assert.equal(await p.locator('#population-rates').count(), 0);
    }
  });
  await test('closing population import before its file resolves cannot replace data or close another dialog', async p => {
    await load(p); await choose(p, 'Malaria');
    await p.evaluate(() => {
      const original = File.prototype.text;
      File.prototype.text = function () {
        if (this.name !== 'delayed-populations.csv') return original.call(this);
        return new Promise(resolve => { window.releasePopulationRead = async () => { resolve(await original.call(this)); }; });
      };
    });
    await p.locator('#population-manage').click();
    await p.getByRole('dialog').getByText('Import or export population CSV', { exact: true }).click();
    await p.locator('#population-file').setInputFiles({ name: 'delayed-populations.csv', mimeType: 'text/csv', buffer: Buffer.from([populationHeader, populationLine('', 20000)].join('\r\n')) });
    await p.locator('#population-import').click();
    await p.waitForFunction(() => typeof window.releasePopulationRead === 'function');
    await p.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();
    await p.getByRole('banner').getByRole('button', { name: 'Data', exact: true }).click();
    await p.evaluate(async () => { await window.releasePopulationRead(); await new Promise(resolve => setTimeout(resolve, 0)); });
    assert.equal(await p.getByRole('dialog', { name: 'Reporting data', exact: true }).isVisible(), true);
    assert.deepEqual(await p.evaluate(() => ({ count: populationRecords.length, revision: populationRevision })), { count: 0, revision: 0 });
  });
  console.log(`\n${passed} passed; ${failed} failed. Artifacts: ${out}`);
})().catch(e => { failed++; console.error(e); }).finally(async () => { await browser?.close(); server?.close(); process.exitCode = failed ? 1 : 0; });
