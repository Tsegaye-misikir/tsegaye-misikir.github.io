const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const http = require('node:http')
const path = require('node:path')
const root = path.resolve(__dirname,'..')
const types={'.json':'application/json','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2'}
const server=http.createServer(async (req,res)=>{
  try{
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    const file=path.resolve(root,'.'+(name==='/'?'/index.html':name))
    if(!file.startsWith(root+path.sep))throw Error()
    res.setHeader('Content-Type',types[path.extname(file)]||'text/html')
    res.end(await fs.readFile(file))
  }catch{res.statusCode=404;res.end()}
})
;(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})
  try{
    const page=await b.newPage({serviceWorkers:'block'})
    page.setDefaultTimeout(8000)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:'+server.address().port+'/#overview')
    const toggle=page.locator('#ew-language')
    await toggle.waitFor()
    const nav=page.locator('header nav button')
    const original=await nav.allTextContents()
    await page.selectOption('#condition','Malaria')
    const scope=page.url()
    await toggle.focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.locator('html').getAttribute('lang'),'am')
    assert.equal(await page.evaluate(()=>document.activeElement.id),'ew-language')
    assert.equal(page.url(),scope)
    assert.equal(await page.inputValue('#condition'),'Malaria')
    assert.match(await page.locator('#condition option:checked').textContent(),/ወባ/)
    assert.ok((await nav.allTextContents()).every(s=>/[\u1200-\u137F]/.test(s)))
    await page.reload()
    await toggle.waitFor()
    assert.equal(await page.locator('html').getAttribute('lang'),'am')
    await page.locator('header [data-act="data"]').click()
    assert.match(await page.locator('dialog[open]').innerText(),/የሪፖርት መረጃ/)
    await page.keyboard.press('Escape')
    for(const width of [320,375,768,1121,1280,1440]){
      await page.setViewportSize({width,height:812})
      const header=await page.evaluate(()=>{
        const actions=document.querySelector('header .actions')
        const last=document.querySelector('header nav button:last-of-type')
        const a=actions.getBoundingClientRect(),n=last.getBoundingClientRect()
        return {inside:a.right<=innerWidth+1,overlaps:n.right>a.left+1&&n.top<a.bottom-2}
      })
      assert.deepEqual(header,{inside:true,overlaps:false},'Header fits '+width)
    }
    await page.setViewportSize({width:375,height:812})
    for(const tab of ['overview','quality','bulletins','conditions','forecast','intelligence','decisions']){
      await page.locator('header nav [data-act="'+tab+'"]').click()
      assert.match(await page.locator('h1').innerText(),/[\u1200-\u137F]/)
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      assert.ok(overflow<=1,tab+' overflows viewport by '+overflow+' px')
      if(tab==='bulletins')assert.ok(await page.locator('.paper[lang="en"]').count())
    }
    await toggle.click()
    assert.equal(await page.locator('html').getAttribute('lang'),'en')
    assert.deepEqual(await nav.allTextContents(),original)
    assert.deepEqual(errors,[])
    console.log('Language switching, persistence, filters, dialogs and mobile checks passed.')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
