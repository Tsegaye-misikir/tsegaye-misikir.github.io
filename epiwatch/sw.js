// Public assets only. A source report, a CSV or an export is never cached.
const prefix='epiwatch-public-', label=prefix+'2026-12-20-r2'
const entry=new URL('./',self.registration.scope).href
const file=new URL('index.html',entry).href
const boundaries=new URL('boundaries-v1.json',entry).href
async function retrieve(url){
  const response=await fetch(url,{cache:'reload',credentials:'omit'})
  if(!response.ok||response.redirected)throw Error('Public asset unavailable')
  if(url===boundaries){const data=await response.clone().json();if(!data.ET14?.entries)throw Error('No map data')}
  else if(!(await response.clone().text()).includes('name="epiwatch-build"'))throw Error('Missing dashboard')
  return response
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const assets=await Promise.all([entry,boundaries].map(retrieve))
  const cache=await caches.open(label)
  await Promise.all([cache.put(entry,assets[0]),cache.put(boundaries,assets[1])])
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
  if(!html&&url.href!==boundaries)return
  const key=html?entry:boundaries
  const cache=caches.open(label)
  const stored=cache.then(c=>c.match(key))
  const update=async()=>{const r=await retrieve(key);await (await cache).put(key,r.clone());return r}
  // Show the last good page instantly. Refresh it on the next online visit.
  if(html)event.waitUntil(stored.then(r=>r?update():null).catch(()=>{}))
  event.respondWith(stored.then(r=>r||update()))
})
