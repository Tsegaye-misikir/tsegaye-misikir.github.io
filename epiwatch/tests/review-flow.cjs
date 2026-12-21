'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const root=path.resolve(__dirname,'..')
const server=http.createServer(async(req,res)=>{
  const target=new URL(req.url,'http://localhost/').pathname
  const file=path.resolve(root,'.'+(target==='/'?'/index.html':target))
  try{
    if(!file.startsWith(root+path.sep))throw Error()
    const bytes=await fs.readFile(file)
    res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.json':'application/json','.js':'text/javascript'})[path.extname(file)]||'application/octet-stream')
    res.end(bytes)
  }catch{res.writeHead(404);res.end()}
})
async function main(){
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const url=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port+'/'
  const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})
  try{
    const errors=[]
    const p=await browser.newPage({serviceWorkers:'block',viewport:{width:375,height:812}})
    p.setDefaultTimeout(8000)
    p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
    await p.goto(url+'#bulletins?week=2026-W25&condition=Malaria&lang=both')
    await p.waitForSelector('#rev-summary')
    const original=await p.evaluate(()=>{
      verifyPart('verify-en-counts');verifyPart('verify-am-counts')
      const row=selectedRows(week).find(r=>r.cases>5)
      editSource(row)
      return {row,version:getRevisionKey(),total:model.now.cases,checks:sectionReviews.size}
    })
    assert.equal(original.checks,2)
    await p.fill('#src-cases',String(original.row.cases+50))
    await p.selectOption('#src-reason',{label:'Corrected count'})
    assert.equal(await p.innerText('#src-error'),'')
    assert(await p.isEnabled('#rv-apply'))
    const preview=await p.evaluate(()=>{
      const candidate=proposedCorrection(sourceEdit,rvFields())
      const {before,after}=rvProject(candidate)
      return {checks:sectionReviews.size,version:getRevisionKey(),total:model.now.cases,
        input:selectedRows(week).find(r=>r.id===sourceEdit.r.id).cases,
        base:before.now,newTotals:after.now,rate:after.match,estimate:after.forecast.results[0].prediction,
        changed:[...document.querySelectorAll('.rv-preview summary')].map(e=>e.innerText),
        overflow:dialog.scrollWidth-dialog.clientWidth}
    })
    assert.equal(preview.version,original.version)
    assert.equal(preview.total,original.total)
    assert.equal(preview.input,original.row.cases)
    assert.equal(preview.checks,2)
    assert.equal(preview.base.cases,original.total)
    assert.equal(preview.newTotals.cases,original.total+50)
    assert(preview.changed.length>=2)
    assert(preview.overflow<=1,'Preview overflows dialog by '+preview.overflow+' px')
    await p.fill('#src-cases','-1')
    assert(await p.isDisabled('#rv-apply'))
    await p.fill('#src-cases',String(original.row.cases+50))
    await p.click('#rv-apply')
    const result=await p.evaluate(()=>{
      const change=revisionLog.at(-1)
      const x={scope:change.area,origin:week,source:change.previous,indicator:condition}
      return {totals:model.now,estimate:model.forecast.results[0].prediction,rate:model.match,checks:sectionReviews.size,
        changed:rvForecastChanged(x),other:rvForecastChanged({...x,indicator:'Measles'}),outside:rvForecastChanged({...x,scope:['Unrelated']}),
        prior:rvForecastChanged({...x,origin:raw.weeks[0]}),
        decisions:[change.area,['Unrelated']].map(path=>rvDecisionChanged({name:JSON.stringify([path,condition,condition,week,'checks']),area:path,scope:condition,week,version:change.previous}))}
    })
    assert.deepEqual(result.totals,preview.newTotals)
    assert.deepEqual(result.rate,preview.rate)
    assert.equal(result.estimate,preview.estimate)
    assert.equal(result.checks,0)
    assert.deepEqual([result.changed,result.other,result.outside,result.prior],[true,false,false,false])
    assert.deepEqual(result.decisions,[true,false])
    await p.click('[data-rv-open]')
    assert.equal(await p.locator('#rv-events li[data-event="draft"]').count(),4)
    assert.equal(await p.locator('#rv-events li[data-event="correction"]').count(),1)
    await p.selectOption('#rv-type','correction')
    assert.equal(await p.locator('#rv-events li').count(),1)
    assert.equal(await p.evaluate(()=>dialog.scrollWidth-dialog.clientWidth),0)
    await p.keyboard.press('Escape')
    const assigned=await p.evaluate(()=>{
      go('decisions')
      const error=recordDecision(dcItems.find(x=>x.id==='checks'),{state:'Reviewed',owner:dcRoles[1],reason:dcReasons[0],due:'2027-01-01',ack:true})
      const r=(typeof activeForecast==='function'?activeForecast(model):model.forecast).results[0]
      const saved=fcRecord(model,r,{decision:fcDecisions[0],reason:fcEvidence(r,fcContext(model,r))[0],owner:fcOwners[0],due:'2027-01-01',outcome:fcProgress[0]})
      const ref=rvReference(area,condition,week)
      return {error,saved,types:rvEvents().filter(x=>x.ref===ref).map(x=>x.type)}
    })
    assert.equal(assigned.error,'')
    assert(assigned.saved)
    assert(assigned.types.includes('decision'))
    assert(assigned.types.includes('forecast'))
    await p.click('[data-rv-open]')
    await p.selectOption('#rv-type','decision')
    assert.equal(await p.locator('#rv-events li[data-event="decision"]').count(),1)
    await p.keyboard.press('Escape')
    const imported=await p.evaluate(()=>{
      const data=['week,region,zone,woreda,condition,cases,deaths,status',
        '2026-W48,Afar,Kilbati (Zone 2),Wasama,Malaria,10,1,On time',
        '2026-W49,Afar,Kilbati (Zone 2),Wasama,Malaria,20,2,Late',
        '2026-W48,Central Ethiopia,Hadiya,Shashogo,Malaria,0,0,On time',
        '2026-W49,Central Ethiopia,Hadiya,Shashogo,Malaria,,,Missing'].join('\r\n')
      setup(parseIntake(data,null),false)
      go('quality')
      const row=selectedRows(week).find(r=>r.status==='Missing')
      const err=flowSave(row,{owner:flowRoles[0],due:'2027-01-01'},false)
      editSource(row)
      return {err,entries:rvEvents().length}
    })
    assert.deepEqual(imported,{err:'',entries:1})
    await p.selectOption('#src-status','Late')
    await p.fill('#src-cases','5')
    await p.fill('#src-deaths','1')
    await p.selectOption('#src-reason',{label:'Corrected count'})
    assert.equal(await p.innerText('#src-error'),'')
    assert.match(await p.innerText('#rv-impact'),/100.0%/)
    await p.click('#rv-apply')
    const followup=await p.evaluate(()=>{
      const row=selectedRows(week).find(r=>r.woreda==='Shashogo')
      const err=flowSave(row,{owner:flowRoles[0],due:'2027-01-01',outcome:flowResolutions[0],feedback:true,verified:true},true)
      const entries=rvEvents()
      return {err,refs:[...new Set(entries.map(e=>e.ref))],steps:entries.map(e=>e.title),total:model.now.cases}
    })
    assert.equal(followup.err,'')
    assert.equal(followup.total,25)
    assert.equal(followup.refs.length,1)
    assert(followup.steps.includes('Closed'))
    assert(followup.steps.includes('Saved'))
    assert(followup.steps.includes('Recheck after source change'))
    await p.goto(url+'?review_month=1#bulletins?week=2026-W49&condition=Malaria&span=month')
    await p.waitForSelector('#rev-summary')
    const scenario=await p.evaluate(()=>{
      const selected=selectedRows(model.previous.at(-1)).find(r=>r.cases>5)
      const values={status:'Missing',reason:srcLabels[0]}
      const edit={r:selected,version:getRevisionKey()}
      const {after}=rvProject(proposedCorrection(edit,values))
      const before=model.now.cases
      commitCorrection(edit,values)
      draw()
      return {before,actual:draftInputs(model),expected:draftInputs(after),after:model.now.cases}
    })
    assert.equal(scenario.before,scenario.after)
    assert.deepEqual(scenario.expected,scenario.actual)
    assert.deepEqual(errors,[])
    console.log('PASS · preview, revision, scope, reopening, timeline, mobile width, local CSV, verified closure and monthly drafts')
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
