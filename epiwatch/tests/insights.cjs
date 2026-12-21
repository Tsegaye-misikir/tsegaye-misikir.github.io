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
  const start=url+'#intelligence?tool=ask&condition=Malaria&week=2026-W25'
  const ask=async text=>{await p.fill('#askQuery',text);await p.press('#askQuery','Enter')}
  const result=()=>p.locator('#askResult').innerText()
  const scoped=()=>p.evaluate(()=>[condition,area,week,getRevisionKey()])
  await p.goto(start)
  await p.waitForSelector('#askQuery')
  const initial=await scoped()
  await ask('How many malaria cases?')
  assert.equal(await p.locator('#askResult .big').innerText(),'65,750')
  await ask('Why did malaria cases increase this week?')
  for(const s of ['2026-W24','2026-W25','+12,255','14,227','−2,207','14,462','747','S1-R1'])assert.ok((await result()).includes(s),s)
  assert.equal(await p.locator('#askResult [data-act="analyze-causes"]').count(),1)
  await p.locator('#askResult [data-ask]').first().click()
  assert.match(await result(),/contributed most/)
  await p.locator('[data-sa="back"]').click()
  assert.match(await result(),/12,255/)
  await p.locator('#askResult [data-ask-language="am"]').click()
  assert.equal(await p.locator('.sa-card').getAttribute('lang'),'am')
  assert.match(await result(),/12,255/)
  const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('[data-sa=save]').click()])
  const data=JSON.parse(await fs.readFile(await dl.path(),'utf8'))
  assert.deepEqual([data.answer.am,data.answer.id,data.week,data.revision],[true,'why','2026-W25','S1-R1'])
  assert.ok(!JSON.stringify(data).includes('Why did malaria cases increase this week?'))
  await p.locator('[data-sa=stage]').click()
  assert.match(await p.locator('.sa-note').innerText(),/12,255/)
  await p.goto(url+'#bulletins?week=2026-W24&condition=Malaria')
  await p.waitForFunction(()=>week==='2026-W24')
  assert.equal(await p.locator('.sa-note').count(),0)
  await p.goto(start)
  await p.waitForSelector('#askQuery')
  console.log('PASS · observed totals, explanation, follow-up, bilingual switch, scoped review note and export')
  const q=[
    ['How reliable is this comparison?','747'],
    ['What should we investigate first?','pts'],
    ['Why did cases rise?','12,255'],
    ['Which regions contributed most to this change?','2,207'],
    ['How many reports are still missing?','103'],
    ['What happens if the missing reports arrive?','Scenario Lab'],
    ['Prepare an Amharic summary of this investigation','53,495'],
    ['What is the nowcast?','61,947'],
    ['How reliable is the forecast?','error'],
    ['ለምን ቀነሰ?','12,255'],
    ['ስንት ሪፖርቶች አልደረሱም?','103']
  ]
  await p.setViewportSize({width:375,height:812})
  for(const [text,s] of q){
    await ask(text)
    assert.ok((await result()).includes(s),text+' '+(await result()).slice(0,150))
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),text)
  }
  await p.locator('[data-sa=clear]').click()
  assert.equal(await p.locator('#askQuery').inputValue(),'')
  assert.equal(await result(),'')
  for(const text of ['<img onerror=alert(1)>','Give patient names','Why did malaria cases rise in Kenya?','What is the acute diagnosis?','Why did malaria cases rise last June?','Why did malaria and measles increase?','How many cases?', 'What is the forecast next month?']){
    await ask(text)
    assert.equal(await p.locator('.sa-card,.sa-gate,#askResult img').count(),0,text)
  }
  assert.deepEqual(initial,await scoped())
  console.log('PASS · nine question families, small screen, ambiguity, missing geography, privacy and input safety')
  await ask('Why did measles cases increase in Amhara?')
  assert.deepEqual(initial,await scoped())
  await p.locator('[data-sa=apply]').click()
  assert.deepEqual((await scoped()).slice(0,3),['Measles',['Amhara'],'2026-W25'])
  assert.match(await result(),/Measles/)
  await p.goto(url+'#intelligence?tool=ask&week=2026-W49')
  await p.waitForFunction(()=>condition===ALL)
  await ask('What is the nowcast?')
  await p.selectOption('#sa-condition','Malaria')
  await p.locator('[data-sa=apply]').click()
  assert.match(await result(),/79,552/)
  await p.locator('[data-act="analyze-nowcast"]').last().click()
  await p.waitForSelector('#nc-export')
  await p.goto(url+'#intelligence?tool=ask&condition=Malaria&week=2026-W01')
  await p.waitForFunction(()=>week==='2026-W01')
  await ask('Why did cases change?')
  assert.match(await result(),/two weeks/)
  assert.equal(await p.locator('[data-sa=stage]').count(),0)
  assert.deepEqual(errors,[])
  console.log('PASS · explicit scope confirmation, one-indicator gate, nowcast handoff and short history')
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.close()});
