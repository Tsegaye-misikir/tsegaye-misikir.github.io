// This worker is scoped to the Meret directory. Cache only the listed public examples.
const version = '599eda0a9464a5a0';
const prefix = 'meret-soil-card-static-';
const name = prefix + version;
const root = self.registration.scope;
const paths = ['./','./leaf.svg','./fields.svg',...['viewer.js','qr.js','results.json','meret.css'].map(f => './' + f + '?v=' + version)];
const files = new Set(paths.map(f => new URL(f, root).href));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(name);
  await cache.addAll([...files].map(url => new Request(url, {cache:'reload',credentials:'omit',redirect:'error'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith(prefix) && key !== name) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // The field session controls its own cache and navigation.
  if (url.pathname.startsWith(new URL('./field/', root).pathname)) return;
  const page = request.mode === 'navigate' && url.origin === self.location.origin &&
    (url.pathname === new URL(root).pathname || url.pathname === new URL('index.html',root).pathname);
  if (!page && !files.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(name);
    const saved = await cache.match(page ? root : request);
    if (saved && (!page || self.navigator.onLine === false)) return saved;
    try {
      const response = await fetch(request);
      return response.ok ? response : (saved || response);
    } catch { return saved || Response.error(); }
  })());
});
