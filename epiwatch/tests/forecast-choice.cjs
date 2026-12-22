const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(__dirname, '..');
let browser, server, url;
(async () => {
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

  const p = await browser.newPage({serviceWorkers:'block',acceptDownloads:true});
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on('pageerror',e=>{ errors.push(e.message); console.error(e); });
  const query = '?condition=Malaria&week=2026-W49';
  await p.goto(url+'#forecast'+query+'&lead=3');
  await p.locator('#fc-method').waitFor();
  const original = await p.evaluate(()=>JSON.stringify(model.forecast));
  const apply = async (method, reason) => {
    await p.locator('#fc-method').selectOption(method);
    await p.locator('#fc-motive').selectOption(reason);
    await p.locator('#fc-choice-form button').click();
  };
  assert.equal(await p.evaluate(()=>document.querySelector('#fc-choice-form').checkValidity()),false);
  await apply('last','reference');
  const last = await p.evaluate(()=>activeForecast().results[2]);
  assert.equal(last.choice,'last');
  assert.equal(last.prediction,await p.evaluate(()=>model.forecast.latest));
  assert.equal(last.mae,last.naiveMae);
  assert.ok(last.errors.every(e=>e.prediction===e.naive));
  const formatted = await p.evaluate(()=>n(model.forecast.latest));
  assert.ok((await p.locator('.fc-cards [data-act=horizon-3]').textContent()).includes(formatted));
  assert.ok((await p.locator('#forecast-chart-data').textContent()).includes('3-week forecast · Last count'+formatted));
  assert.ok((await p.locator('.fc-highlight').getAttribute('aria-label')).includes('Last count '+formatted));
  assert.ok((await p.locator('#fc-decision').textContent()).includes('Last count · Baseline comparison'));
  assert.equal(await p.evaluate(()=>JSON.stringify(model.forecast)),original);
  await p.locator('.fc-cards [data-act=horizon-1]').click();
  assert.equal(await p.locator('#fc-method').inputValue(),'ridge');
  await p.locator('.fc-cards [data-act=horizon-3]').click();
  assert.equal(await p.locator('#fc-method').inputValue(),'last');
  await apply('blend','replay');
  const [blend,a] = await p.evaluate(()=>[activeForecast().results[2],getAdvice(model,3)]);
  assert.equal(blend.prediction,a.prediction);
  assert.equal(blend.radius,a.radius);
  assert.equal(blend.mae,a.mae);
  // Every place that draws a range must use the same rule.
  assert.equal(await p.evaluate(()=>activeForecast().results.concat(model.forecast.results).filter(r=>r.ok).every(r=>r.radius===errorRadius(r.errors.map(e=>Math.abs(e.actual-e.prediction))))),true);
  assert.equal(await p.evaluate(()=>model.forecast.results.filter(r=>r.ok).every(r=>{
    const z=planCounts(model.forecast,r,'last');
    return z.high-z.prediction===(z.prediction+errorRadius(r.errors.map(e=>Math.abs(e.actual-e.naive))))-z.prediction;
  })),true);
  // Range tests must score the rule that forecasts use. Ten or more replays separate it from rank .8k.
  const bands = await p.evaluate(()=>{
    const at=new Map(model.history.map((r,i)=>[r.week,i]));
    return evCompare(model.history,model.forecast).filter(t=>t.ok).flatMap(t=>t.rows.filter(e=>e.intervals[0]).map(e=>{
      const then=forecastSeries(model.history.slice(0,at.get(e.origin)+1)).results[t.h-1];
      return {k:e.cal,same:e.intervals[0].hi===e.p[0]+errorRadius(then.errors.map(z=>Math.abs(z.actual-z.prediction)))};
    }));
  });
  assert.ok(bands.some(x=>x.k>=10));
  assert.ok(bands.every(x=>x.same));
  const panel = await p.locator('#advice').textContent();
  assert.match(panel,/Method comparison/);
  assert.match(panel,/Ridge regression stays the default|Review (Last count|Adaptive blend) for this lead/);
  assert.doesNotMatch(await p.locator('#content').textContent(),/recommendation/i);
  assert.match(await p.locator('.fc-view').textContent(),/not a guaranteed 80% range/);
  assert.equal(blend.tests,a.tests.length);
  for (const name of ['reason','decision','owner']) await p.locator('#fc-form [name='+name+']').selectOption({index:1});
  await p.locator('#fc-form button[type=submit]').click();
  const record = await p.evaluate(()=>fcRecords.at(-1));
  assert.equal(record.choice,'blend');
  assert.equal(record.motive,'replay');
  assert.equal(record.estimate,a.prediction);
  assert.equal(await p.evaluate(()=>issuedForecasts.at(-1).estimates[2].review.choice),'blend');
  assert.equal(await p.evaluate(()=>issuedForecasts.at(-1).estimates[2].prediction===model.forecast.results[2].prediction),true);
  await p.evaluate(()=>dcValidateCopy(JSON.parse(JSON.stringify(dcSnapshot()))));
  assert.equal(await p.evaluate(()=>{
    const s=JSON.parse(JSON.stringify(dcSnapshot()));
    s.fcRecords[0].choice='unrecognised';
    try{dcValidateCopy(s);return false}catch{return true}
  }),true);
  assert.match(await p.evaluate(()=>fcLogCSV()),/Adaptive blend.*Historical performance/);
  const download = p.waitForEvent('download');
  await p.evaluate(()=>exportForecast());
  const csv = await fs.readFile(await (await download).path(),'utf8');
  assert.match(csv,/Adaptive blend.*Historical performance/);
  await apply('last','reference');
  assert.equal(await p.evaluate(()=>!!fcContext(model,activeForecast().results[2]).last),false);
  assert.equal(await p.evaluate(()=>activeForecast({...model,scope:['Another area']}).results[2].choice),'ridge');
  assert.equal(await p.evaluate(()=>activeForecast({...model,history:model.history.map((r,i)=>i?r:{...r,cases:1234})}).results[2].reverted),true);
  assert.equal(await p.evaluate(()=>JSON.stringify(model.forecast)),original);
  await p.setViewportSize({width:375,height:812});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=375),true);
  console.log('PASS method, evidence, choice scope, fallback, decision, snapshot and CSV');
  await p.goto(url+'#intelligence'+query+'&tool=scenario');
  await p.locator('#lab-model').selectOption('last');
  await p.locator('#lab-shock').fill('20');
  await p.locator('#lab-delay').fill('2');
  const variants = await p.evaluate(()=>labRun(labState.b,labState.a).variants);
  assert.deepEqual(variants.map(r=>[r.method,r.shock,r.delay]),[['last',0,0],['last',20,0],['last',0,2],['last',20,2]]);
  assert.equal(variants[0].demand,variants[2].demand);
  assert.equal(variants[1].demand,variants[3].demand);
  assert.equal(variants[0].rows[0].arrival,variants[2].rows[2].arrival);
  assert.ok(variants[1].demand>variants[0].demand);
  assert.equal(await p.locator('#labPlan table').first().locator('tbody tr').count(),4);
  assert.equal(await p.evaluate(()=>JSON.stringify(model.forecast)),original);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=375),true);
  await p.goto(url+'#forecast?condition=Malaria&week=2026-W27');
  await p.locator('#fc-method').waitFor();
  assert.equal(await p.locator('#fc-method option[value=blend]').evaluate(option=>option.disabled),true);
  assert.equal(await p.locator('#fc-method option[value=last]').evaluate(option=>option.disabled),false);
  await p.goto(url+'#forecast?condition=Malaria&week=2026-W03');
  await p.locator('.fc-hold').first().waitFor();
  assert.equal(await p.locator('#fc-method').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS four fixed-model scenarios, narrow display and withheld state');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.close()});
