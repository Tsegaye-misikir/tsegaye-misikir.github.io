// Public assets only. A source report, a CSV or an export is never cached.
const prefix='epiwatch-public-', build='2026-12-22-r1', label=prefix+build
const entry=new URL('./',self.registration.scope).href
const file=new URL('index.html',entry).href
const boundaries=new URL('boundaries-v1.json',entry).href
const rules=new URL('surveillance-rules.js',entry).href
const ui=new URL('surveillance-ui.js',entry).href
const style=new URL('surveillance.css',entry).href
const directory=new URL('directory-v1.json',entry).href
const app=new URL('app.js',entry).href
const styles=new URL('styles.css',entry).href
const modules=['population-rates.js','population-ui.js','population.css','mobile-accessibility.js','mobile-accessibility.css','seasonal-baselines.js','seasonal-ui.js','seasonal.css','district-ui.js','district.css','language.js','language.css','map-layers.js','map-layers.css','forecast-choice.js','forecast-choice.css','review-flow.js','review-flow.css','weekly-checks.js','insights.js','insights.css','cause-analysis.js','cause-analysis.css','nowcasting.js','nowcasting.css','interoperability.js','interoperability-ui.js','interoperability.css'].map(name=>new URL(name,entry).href)
// These extracted font files are immutable; a changed font must get a new URL.
const fonts=new Map([['fonts/dm-400.woff2',12756],['fonts/dm-700.woff2',12944],['fonts/eth-400.woff2',45268],['fonts/eth-700.woff2',45304]].map(([name,size])=>[new URL(name,entry).href,size]))
const assets=[entry,boundaries,rules,ui,style,directory,app,styles,...modules,...fonts.keys()]
async function retrieve(url){
  // Revalidate the normal HTTP cache, avoiding a second full transfer when the
  // page has just downloaded this release. Content checks still gate activation.
  const requestURL=url!==entry&&url!==file&&url!==boundaries&&!fonts.has(url)?url+'?v='+build:url
  const response=await fetch(requestURL,{cache:'no-cache',credentials:'omit'})
  if(!response.ok||response.redirected)throw Error('Public asset unavailable')
  if(url===boundaries){const data=await response.clone().json();if(!data.ET14?.entries)throw Error('No map data')}
  else if(url===directory){const data=await response.clone().json();if(data.build!==build||!Array.isArray(data.data)||!Array.isArray(data.data[0]))throw Error('Reporting directory version mismatch')}
  else if(fonts.has(url)){
    const bytes=new Uint8Array(await response.clone().arrayBuffer())
    if(bytes.length!==fonts.get(url)||String.fromCharCode(...bytes.slice(0,4))!=='wOF2')throw Error('Invalid public font')
  }
  else {
    const text=await response.clone().text()
    const marker=url===entry||url===file?'name="epiwatch-build"':url===rules?'EpiWatchSurveillance':url===ui?'function diseaseSummaryRows':url===style?'.disease-summary':'EpiWatch build: '+build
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
