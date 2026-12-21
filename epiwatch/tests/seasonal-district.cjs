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
    await page.screenshot({ path: path.join(out, 'seasonal-' + name.replace(/\W/g, '_') + '.png'), fullPage: true }).catch(() => {});
  } finally { await context.close(); }
}
async function choose(p, name) { await p.getByRole('combobox', { name: 'Condition', exact: true }).selectOption(name); }
async function load(p, data = rows) {
  await p.getByRole('banner').getByRole('button', { name: 'Data', exact: true }).click();
  const csv=typeof data==='string'?data:['week,region,zone,woreda,condition,cases,deaths,status', ...data].join('\r\n');
  await p.locator('#file').setInputFiles({ name: 'history-fixture.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  await p.getByRole('button', { name: 'Use CSV', exact: true }).click();
  await p.waitForFunction(() => !document.querySelector('dialog').open || !document.querySelector('#importErr').textContent.includes('Checking'));
  assert.equal(await p.getByRole('dialog').isVisible(), false);
}
async function fitsPage(p) {
  const size = await p.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
  assert.ok(size.scroll <= size.viewport + 1, JSON.stringify(size));
}
const targetMapping=()=>({schema:'epiwatch-dhis2-mapping-v1',name:'Synthetic Wasama test mapping',orgUnits:[{region:'Afar',zone:'Kilbati (Zone 2)',woreda:'Wasama',orgUnit:'OrgUnit0001'}],dataElements:[{condition:'Malaria',measure:'cases',dataElement:'CasesMal001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01'},{condition:'Malaria',measure:'deaths',dataElement:'DeathMal001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01'}]});
async function openInterop(p) {
  await p.getByRole('banner').getByRole('button',{name:'Data',exact:true}).click();
  await p.getByRole('dialog').locator('[data-act="interop"]').click();
  await p.locator('#interop-preview').waitFor();
}
async function importMapping(p,mapping=targetMapping()) {
  await p.locator('#interop-file').setInputFiles({name:'target-metadata.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(mapping))});
  await p.locator('#interop-import').click();
  await p.waitForFunction(()=>!document.querySelector('#interop-import').disabled);
}
async function downloadedText(p,selector) {
  const pending=p.waitForEvent('download');await p.locator(selector).click();const download=await pending;
  return fs.readFile(await download.path(),'utf8');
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

  await test('district explorer drills from regional map into a disease-specific local profile', async p => {
    await choose(p, 'Malaria');
    await p.getByRole('group', { name: 'Completeness map', exact: true }).getByRole('button', { name: /^Afar · completeness/ }).click();
    await p.getByRole('group', { name: 'Completeness map', exact: true }).getByRole('button', { name: /^Kilbati \(Zone 2\) · completeness/ }).click();
    await p.locator('#district-search').fill('Wasama');
    await p.locator('[data-district-path]').filter({ hasText: 'Wasama' }).click();
    assert.equal(await p.locator('#district-profile').isVisible(), true);
    assert.equal(await p.getByRole('combobox', { name: 'Condition', exact: true }).inputValue(), 'Malaria');
    assert.equal(await p.getByRole('combobox', { name: 'Woreda or local unit', exact: true }).inputValue(), 'Wasama');
    assert.match(await p.locator('#district-profile').innerText(), /Wasama/);
    assert.equal(await p.locator('#district-curve').isVisible(), true);
    await p.getByText('Share this demo view', { exact: true }).click();
    const link = await p.locator('#district-share-link').inputValue();
    assert.match(link, /condition=Malaria/); assert.match(link, /woreda=Wasama/);
    await p.goto(link);
    assert.equal(await p.locator('#district-profile').isVisible(), true);
    assert.equal(await p.locator('#district-condition').inputValue(), 'Malaria');
    await p.getByRole('group', {name:'Geographic scope'}).locator('[data-district-depth="2"]').click();
    assert.equal(await p.locator('#district-explorer').isVisible(),true);
    assert.equal(await p.getByRole('combobox',{name:'Zone or group',exact:true}).inputValue(),'Kilbati (Zone 2)');
  });

  await test('unmapped local units remain reachable and missing counts stay separate from zero', async p => {
    await load(p, ['2026-W48,Training Region,Training Zone,Unmapped district,Malaria,0,0,On time', '2026-W49,Training Region,Training Zone,Unmapped district,Malaria,,,Missing']);
    await p.locator('#district-search').fill('Unmapped district');
    await p.locator('[data-district-path]').filter({ hasText: 'Unmapped district' }).click();
    await p.locator('#district-condition').selectOption('Malaria');
    await p.getByText('View district epi curve as table',{exact:true}).click();
    const table = p.locator('#district-curve-table');
    assert.match(await table.innerText(), /2026-W48/); assert.match(await table.innerText(), /2026-W49/);
    const values = await p.evaluate(() => districtSeries());
    assert.equal(values.find(r=>r.week==='2026-W48').cases, 0);
    assert.equal(values.find(r=>r.week==='2026-W49').cases, null);
    assert.equal(await p.locator('#district-share-link').count(), 0);
  });

  await test('district profile requires one disease and responds to its history window', async p => {
    await p.locator('#district-search').fill('Wasama');
    await p.getByRole('combobox',{name:'Region or city',exact:true}).selectOption('Afar');
    assert.equal(await p.locator('#district-search').inputValue(),'');
    await p.locator('#district-search').fill('Wasama');
    await p.locator('[data-district-path]').filter({ hasText: 'Wasama' }).click();
    assert.equal(await p.locator('#district-curve').count(), 0);
    await p.locator('#district-condition').selectOption('Measles');
    await p.locator('#district-window').selectOption('12');
    assert.equal(await p.evaluate(()=>districtSeries().length),12);
    await p.locator('#district-window').selectOption('26');
    const series = await p.evaluate(() => districtSeries());
    assert.equal(series.length, 26);
    assert.equal(await p.getByRole('combobox', { name: 'Condition', exact: true }).inputValue(), 'Measles');
    assert.match(await p.locator('#district-profile').innerText(), /Measles/);
  });

  await test('seasonal reference clearly withholds the short simulation history', async p => {
    await choose(p, 'Malaria');
    assert.equal(await p.locator('#seasonal-baseline').isVisible(), true);
    const value=await p.evaluate(()=>seasonalBaseline());
    assert.equal(value.eligibleYears,0); assert.equal(value.mean,null);
    assert.match(await p.locator('#seasonal-baseline').innerText(), /history|previous|prior|unavailable/i);
  });

  await test('multi-year reporting import produces the expected same-week seasonal evidence', async p => {
    const history = Array.from({length:6},(_,i)=>`${2021+i}-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,${10*(i+1)},0,On time`);
    await load(p, history); await choose(p,'Malaria');
    const r=await p.evaluate(()=>seasonalBaseline());
    assert.equal(r.eligibleYears,5); assert.equal(r.mean,30); assert.equal(r.current.cases,60); assert.equal(r.comparison,'above_range');
    const pending=p.waitForEvent('download'); await p.locator('#seasonal-export').click(); const download=await pending;
    const csv=await fs.readFile(await download.path(),'utf8');
    assert.match(csv,/2021-W49/); assert.match(csv,/2025-W49/); assert.match(csv,/same-iso-week-v1/);
  });

  await test('district mobile profile reflows with labelled scrollable tables', async p => {
    await choose(p,'Malaria'); await p.locator('#district-search').fill('Wasama');
    await p.locator('[data-district-path]').filter({hasText:'Wasama'}).click();
    await p.getByText('View district epi curve as table',{exact:true}).click();
    await fitsPage(p);
    assert.equal(await p.locator('#district-curve-table').isVisible(),true);
    assert.equal(await p.getByRole('region',{name:'District epi curve data',exact:true}).getAttribute('tabindex'),'0');
  }, { context:{viewport:{width:390,height:844},isMobile:true,hasTouch:true} });

  await test('fictional history download imports six years while the expanded parser limit stays bounded',async p=>{
    await choose(p,'Malaria');
    const pending=p.waitForEvent('download');await p.locator('#seasonal-sample').click();const download=await pending;
    assert.match(download.suggestedFilename(),/FICTIONAL/);
    const csv=await fs.readFile(await download.path(),'utf8');
    assert.match(csv,/Training District A/);assert.match(csv,/2021-W01/);assert.match(csv,/2026-W49/);
    assert.equal(await p.evaluate(()=>demo),true);
    await load(p,csv);await choose(p,'Malaria');
    assert.equal(await p.evaluate(()=>raw.weeks.length),309);
    assert.equal((await p.evaluate(()=>seasonalBaseline())).eligibleYears,5);
    await p.locator('#district-search').fill('Training District A');
    await p.locator('[data-district-path]').filter({hasText:'Training District A'}).click();
    assert.equal(await p.locator('#district-profile').isVisible(),true);
    assert.equal(await p.evaluate(()=>Engine.parse('week,region,zone,woreda,condition,cases,deaths,status\n2021-W01,Afar,Zone,Unit,Malaria,1,0,On time\n2026-W53,Afar,Zone,Unit,Malaria,1,0,On time').weeks.length),313);
    const before=await p.evaluate(()=>({source:raw,weeks:raw.weeks.length,condition,area}));
    await p.getByRole('banner').getByRole('button',{name:'Data',exact:true}).click();
    await p.locator('#file').setInputFiles({name:'too-long.csv',mimeType:'text/csv',buffer:Buffer.from('week,region,zone,woreda,condition,cases,deaths,status\n2021-W01,Afar,Zone,Unit,Malaria,1,0,On time\n2027-W01,Afar,Zone,Unit,Malaria,1,0,On time')});
    await p.getByRole('button',{name:'Use CSV',exact:true}).click();
    await p.locator('#importErr').filter({hasText:/313 weeks/}).waitFor();
    assert.deepEqual(await p.evaluate(()=>({source:raw,weeks:raw.weeks.length,condition,area})),before);
  });

  await test('IDSR exchange download preserves selected week disease and missing-report metadata',async p=>{
    await load(p);await choose(p,'Malaria');await openInterop(p);
    const csv=await downloadedText(p,'#interop-idsr');
    assert.match(csv,/"iso_week"/);assert.match(csv,/"case_classification"/);assert.match(csv,/"Not supplied"/);
    assert.match(csv,/2026-W49/);assert.match(csv,/"Missing"/);assert.match(csv,/Malaria/);
    assert.ok(!csv.includes('2026-W48'));assert.ok(!csv.includes('Measles'));assert.ok(!csv.includes('under_5'));
    assert.equal(await p.locator('#interop-dhis-json').isDisabled(),true);
  });

  await test('DHIS2 downloads require reviewed metadata and match the visible cutoff scope',async p=>{
    await load(p);await choose(p,'Malaria');await openInterop(p);await importMapping(p);
    assert.equal(await p.locator('#interop-dhis-json').isDisabled(),true);
    await p.locator('#interop-confirm').check();
    const payload=JSON.parse(await downloadedText(p,'#interop-dhis-json'));
    assert.deepEqual(payload,{dataValues:[{dataElement:'CasesMal001',period:'2026W49',orgUnit:'OrgUnit0001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01',value:'20'},{dataElement:'DeathMal001',period:'2026W49',orgUnit:'OrgUnit0001',categoryOptionCombo:'CatCombo001',attributeOptionCombo:'AttrCombo01',value:'0'}]});
    const csv=await downloadedText(p,'#interop-dhis-csv');assert.match(csv,/"CasesMal001","2026W49"/);assert.ok(!csv.includes('2026W48'));
    const audit=JSON.parse(await downloadedText(p,'#interop-manifest'));
    assert.equal(audit.dhis2ExportReady,true);assert.equal(audit.mapping.name,'Synthetic Wasama test mapping');assert.equal(audit.counts.missingRecords,1);
  });

  await test('incomplete target mapping blocks DHIS2 export and exposes the unmapped measure',async p=>{
    await load(p);await choose(p,'Malaria');await openInterop(p);
    const mapping=targetMapping();mapping.dataElements.pop();await importMapping(p,mapping);
    assert.equal(await p.locator('#interop-confirm').isDisabled(),true);
    assert.equal(await p.locator('#interop-dhis-json').isDisabled(),true);
    assert.match(await p.locator('#interop-preview').innerText(),/unmapped|mapping/i);
    const audit=JSON.parse(await downloadedText(p,'#interop-manifest'));
    assert.equal(audit.dhis2ExportReady,false);assert.equal(audit.counts.unmappedValues,1);
  });

  await test('dataset replacement clears imported target metadata and its review confirmation',async p=>{
    await load(p);await choose(p,'Malaria');await openInterop(p);await importMapping(p);await p.locator('#interop-confirm').check();
    await p.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click();
    await load(p,['2026-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,0,0,On time']);
    await choose(p,'Malaria');await openInterop(p);
    assert.equal(await p.locator('#interop-dhis-json').isDisabled(),true);
    assert.equal(await p.locator('#interop-confirm').isChecked(),false);
    const audit=JSON.parse(await downloadedText(p,'#interop-manifest'));
    assert.equal(audit.mapping,null);assert.equal(audit.dhis2ExportReady,false);
  });

  console.log(`\n${passed} passed; ${failed} failed. Artifacts: ${out}`);
})().catch(e => { failed++; console.error(e); }).finally(async () => { await browser?.close(); server?.close(); process.exitCode = failed ? 1 : 0; });
