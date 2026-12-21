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
  const route=url+'#intelligence?tool=causes&condition=Malaria&week=2026-W'
  await p.goto(route+'25')
  await p.locator('[data-rc-export]').waitFor()
  const read=()=>p.evaluate(()=>ewCauseData())
  const data=await read()
  const known=await p.evaluate(()=>{const x=investigate();return [x.net,x.current,x.prior,x.within,x.matched,x.mix,x.reversed]})
  const sum=k=>data.parts.reduce((s,g)=>s+g[k],0)
  assert.deepEqual([sum('delta'),sum('after'),sum('before'),data.within,data.matched,data.net-data.within,data.reversed],known)
  assert.ok(data.reversed&&data.net>0&&data.within<0)
  assert.equal(data.parts.length,4)
  assert.equal(data.checks.length,3)
  assert.ok(data.summaryAm.includes('ለውጥ'))
  const dl=p.waitForEvent('download')
  await p.locator('[data-rc-export]').click()
  const obj=JSON.parse(await fs.readFile(await (await dl).path(),'utf8'))
  assert.deepEqual(obj.parts,data.parts)
  assert.equal(obj.revision,data.revision)
  assert.deepEqual(obj.checks,data.checks)
  await p.setViewportSize({width:375,height:812})
  for (let i=1;i<4;i++) await p.locator('.rc-panel details summary').nth(i).click()
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await p.goto(route+'01')
  await p.locator('.rc-hold').waitFor()
  assert.equal((await read()).ok,false)
  assert.equal(await p.locator('[data-rc-export]').count(),0)
  console.log('PASS · exact contributions and reversal, JSON evidence, mobile, unavailable week')
  const fixture=async(rows,offRoster=[])=>p.evaluate(({rows,offRoster})=>{
    const header='week,region,zone,woreda,condition,cases,deaths,status'
    const rawInput=rows.map(([w,r,u,v,t='On time',d=0])=>['2026-W'+w,r,'Group',u,'Malaria',v,v==null?null:d,t].join(','))
    const data=Engine.parse([header,...rawInput].join('\n'))
    for (const r of data.rows) if(offRoster.includes(r.woreda+r.week))r.outside=true
    setup(data,false); intel='causes'; go('intelligence')
    return ewCauseData()
  },{rows,offRoster})
  const test=await fixture([
    [48,'A','One',9],[49,'A','One',3,'Late'],[49,'A','One',3,'Late'],
    [48,'A','Two',0],[49,'A','Two',5],
    [49,'A','Three',11],
    [48,'B','Four',6],[49,'B','Four',3,'On time',7],
    [48,'B','Five',2],
    [48,'B','Six',null,'Missing'],[49,'B','Six',null,'Missing']
  ],['Five2026-W49'])
  assert.equal(test.ok,true)
  assert.deepEqual(test.parts.map(g=>[g.key,g.delta]),[['missing',11],['invalid',-6],['schedule',-2],['matched',-1]])
  assert.equal(test.net,2)
  assert.equal(test.driver,'missing')
  assert.equal(test.skipped,1)
  assert.equal(test.matched,2)
  assert.equal(test.checks.every(c=>c.units===1&&c.delta===5&&c.result==='reversed'),true)
  assert.deepEqual(test.omittedUnit,['A','Group','One'])
  const local=await p.evaluate(()=>{area=['B'];draw();return ewCauseData()})
  assert.equal(local.ok,false)
  assert.equal(local.summary.includes('2026-W49'),true)
  const disjoint=await fixture([[48,'A','One',2],[49,'B','Two',8]])
  assert.equal(disjoint.matched,0)
  assert.equal(disjoint.within,null)
  assert.equal(disjoint.net,6)
  assert.ok(disjoint.checks.every(c=>c.delta===null))
  const zero=await fixture([[48,'A','One',0],[49,'A','One',0]])
  assert.equal(zero.net,0)
  assert.equal(zero.driver,null)
  assert.equal(zero.matched,1)
  assert.deepEqual(errors,[])
  console.log('PASS · missing, invalid, outside schedule, flags, timing, concentration, zero, no overlap and scope')
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{await browser?.close();server?.close()})
