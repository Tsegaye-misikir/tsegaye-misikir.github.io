// Public assets only. A source report, a CSV or an export is never cached.
const prefix='epiwatch-public-', build='2026-12-20-r3', label=prefix+build
const entry=new URL('./',self.registration.scope).href
const file=new URL('index.html',entry).href
const boundaries=new URL('boundaries-v1.json',entry).href
const rules=new URL('surveillance-rules.js',entry).href
const ui=new URL('surveillance-ui.js',entry).href
const style=new URL('surveillance.css',entry).href
const assets=[entry,boundaries,rules,ui,style]
async function retrieve(url){
  const response=await fetch(url,{cache:'reload',credentials:'omit'})
  if(!response.ok||response.redirected)throw Error('Public asset unavailable')
  if(url===boundaries){const data=await response.clone().json();if(!data.ET14?.entries)throw Error('No map data')}
  else {
    const text=await response.clone().text()
    const marker=url===rules?'EpiWatchSurveillance':url===ui?'function diseaseSummaryRows':url===style?'.disease-summary':'name="epiwatch-build"'
    if(!text.includes(marker))throw Error('Missing public asset')
    if(url===entry||url===file){if(!text.includes('name="epiwatch-build" content="'+build+'"'))throw Error('Dashboard version mismatch')}
    else if(!text.includes('EpiWatch build: '+build))throw Error('Asset version mismatch')
  }
  return response
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const responses=await Promise.all(assets.map(retrieve))
  const cache=await caches.open(label)
  await Promise.all(assets.map((url,i)=>cache.put(url,responses[i])))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==label).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  url.search='';url.hash=''
  const html=req.mode==='navigate'&&(url.href===entry||url.href===file)
  if(!html&&!assets.includes(url.href))return
  const key=html?entry:url.href
  const cache=caches.open(label)
  const stored=cache.then(c=>c.match(key))
  const update=async()=>{const r=await retrieve(key);await (await cache).put(key,r.clone());return r}
  // Keep HTML, rules and UI from one installed release together. A changed
  // worker installs the next release's complete asset set before activation.
  event.respondWith(stored.then(r=>r||update()))
})
