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
  await p.goto(url+'#intelligence?tool=ask&week=2026-W49')
  await p.locator('#askQuery').waitFor()
  const plans=await p.evaluate(()=>[
    askPlan('Forecast malaria in Amhara in 3 weeks').forecast,
    askPlan('Forecast malaria next week').forecast,
    askPlan('Forecast malaria in 4 weeks').forecast,
    askPlan('Forecast malaria in two weeks').forecast,
    askPlan('በሁለት ሳምንት የወባ ትንበያ').forecast,
    ...['Forecast malaria in 7 weeks','Forecast malaria next month','malaria tomorrow','Forecast malaria in 2 weeks or 3 weeks'].map(x=>!!askPlan(x).forecast),
    ewForecastRequest(' in four weeks ','2026-W53').week
  ])
  assert.deepEqual(plans,[{name:'Malaria',path:['Amhara'],lead:3,week:'2026-W52'},...[1,4,2,2].map(lead=>({name:'Malaria',path:[],lead,week:'2026-W'+(49+lead)})),false,false,false,false,'2027-W04'])
  await p.fill('#askQuery','Forecast malaria in Amhara in 3 weeks')
  await p.press('#askQuery','Enter')
  await p.locator('[data-ask-forecast]').click()
  assert.deepEqual(await p.evaluate(()=>[view,condition,area,horizon,week]),['forecast','Malaria',['Amhara'],3,'2026-W49'])
  console.log('PASS · English and Amharic horizons, unsupported dates, year rollover and forecast scope')
  for(const wk of ['01','25','49']){
    await p.goto(url+'#bulletins?condition=Malaria&week=2026-W'+wk)
    await p.locator('.verify').first().waitFor()
    await p.waitForFunction(w=>week.endsWith('W'+w),wk)
    assert.deepEqual(await p.evaluate(()=>activeDraft.languageIssues),[])
  }
  const findings=await p.evaluate(()=>{
    const sample=(key,en,am)=>({key,en:{key,text:en,evidence:''},am:{key,text:am,evidence:''}})
    return ewLanguageChecks([sample('counts','rose 20 to 30','ቀንሷል 30 20'), sample('quality','Missing or excluded reports',''),sample('forecast','indicative range 2026-W05','2026-W04')]).map(s=>s.reason)
  })
  assert.deepEqual(findings,['Direction of change','Order of reported values','Incomplete reporting caveat','Reporting period or order','Forecast range or baseline caution'])
  assert.deepEqual(errors,[])
  console.log('PASS · three bulletin periods and targeted translation checks')
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.close()});
