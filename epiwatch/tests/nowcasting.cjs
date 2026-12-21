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
  await p.goto(url+'#intelligence?tool=nowcast&condition=Malaria&week=2026-W49');
  await p.locator('#nc-export').waitFor();
  const z=await p.evaluate(()=>ewNowcastData());
  assert.ok(z.ok);
  assert.equal(z.inputs.due,z.inputs.usable+z.inputs.excluded+z.inputs.pending);
  assert.equal(z.comparison.total,await p.evaluate(()=>model.now.cases));
  assert.equal(z.inputs.observed+z.comparison.added,z.comparison.total);
  assert.equal(z.estimate,z.inputs.observed+z.inputs.pending*(z.training.added/z.training.pending));
  assert.ok(z.estimate>=z.low && z.low>=z.inputs.observed && z.high>=z.estimate);
  assert.ok(z.replays.length>=8 && z.replays.every(r=>r.week<z.inputs.week));
  const download=p.waitForEvent('download');
  await p.locator('#nc-export').click();
  const artifact=JSON.parse(await fs.readFile(await (await download).path(),'utf8'));
  assert.deepEqual(artifact,z);
  await p.setViewportSize({width:375,height:812});
  await p.locator('.nc-wrap summary').last().click();
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=375));
  assert.equal(await p.locator('.nc-wrap tbody tr').count(),z.replays.length);
  const guards=await p.evaluate(()=>[
    ewNowcastData({...model,cutoff:'2026-W01'}).ok,
    ewNowcastData({...model,condition:ALL}).ok,
    ewNowcastData({...model,condition:'Smallpox'}).ok,
    ewNowcastData({...model,scope:['Amhara']}).inputs.due
  ]);
  assert.deepEqual(guards.slice(0,3),[false,false,false]);
  assert.ok(guards[3]>0&&guards[3]<z.inputs.due);
  console.log('PASS · delay estimate, reporting reconciliation, evidence file, narrow layout, history and scope guards');
  const examples=await p.evaluate(()=>{
    function sample(lateValue,omit=false,variant=''){
      const records=[receiptColumns], roster=[rosterColumns];
      for(let i=0;i<10;i++){
        roster.push(['U'+i,'Amhara','South Wollo','Test '+i,'Malaria','2026-W01','2026-W26','M']);
        for(let w=1;w<=26;w++){
          const origin=w===25;
          if(i===9&&origin&&omit)continue;
          const day=d=>new Date(Date.UTC(2026,0,5+(w-1)*7+d)).toISOString();
          const due=day(0);
          let receipt=i<7?due:i===7?day(2):i===8?day(8):'';
          if(origin&&variant==='complete')receipt=due;
          if(origin&&variant==='missing')receipt='';
          const cases=origin&&i<7?0:w>25||origin&&i===7?lateValue:i===7?9:50;
          records.push(['U'+i,'M','2026-W'+String(w).padStart(2,'0'),receipt?cases:'',receipt?0:'',receipt,due,'A']);
        }
      }
      setup(parseIntake(csvRows(records),csvRows(roster)),false);
      week='2026-W25';condition='Malaria';draw();
      return ewNowcastData();
    }
    return [sample(20),sample(900),sample(20,true),sample(20,false,'complete'),sample(20,false,'missing')];
  });
  const [normal,changed,undated,complete,missing]=examples;
  assert.ok(normal.ok&&normal.timed);
  assert.equal(normal.inputs.observed,0);
  assert.equal(normal.inputs.pending,3);
  assert.equal(normal.estimate,9);
  assert.equal(normal.comparison.total,20);
  assert.equal(changed.comparison.total,900);
  for(const field of ['inputs','estimate','low','high','training','replays'])assert.deepEqual(normal[field],changed[field]);
  assert.equal(undated.reason,'dates');
  assert.equal(complete.reason,'complete');
  assert.equal(missing.reason,'coverage');
  assert.equal(missing.inputs.observed,null);
  assert.equal(missing.estimate,null);
  assert.deepEqual(errors,[]);
  console.log('PASS · mapped seven-day follow-up, target and future isolation, zero vs missing, absent deadlines and full reporting');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.close()});
