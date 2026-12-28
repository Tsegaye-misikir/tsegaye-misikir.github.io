// Cache only the two reviewed blank form files. A content change requires new
// file digests. Changing either digest gives the new worker a distinct cache.
const root = new URL('./', self.location.href);
const form = new URL('./offline.html', root).href;
const script = new URL('./offline.js', root).href;
const assets = [
  [form, 'text/html', '1c049e57f32e705296515297a834ed0a823fa776a2921e628dbccdb7e0844a8e'],
  [script, 'text/javascript', 'ae8b848ec1b9b23db60e109b44dae8bbc3e9644819e8d1dfdd25e90600225584'],
];
const prefix = 'meret-public-field-form-';
const cacheName = prefix + assets.map(entry => entry[2].slice(0, 16)).join('-');
const pages = new Set([root.href, new URL('./index.html', root).href, form]);

async function verifiedAsset([url, mime, digest]) {
  const response = await fetch(url, {
    credentials: 'omit', cache: 'reload', mode: 'same-origin', redirect: 'error', referrerPolicy: 'no-referrer'
  });
  const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (response.status !== 200 || response.url !== url ||
      !(type === mime || (url === script && type === 'application/javascript'))) {
    throw Error('Offline form unavailable.');
  }
  const bytes = await response.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  const actual = Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join('');
  if (actual !== digest) throw Error('Offline form version mismatch.');
  return [url, new Response(bytes, {headers: {
    'Content-Type': mime + '; charset=utf-8', 'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer'
  }})];
}

self.addEventListener('install', event => event.waitUntil((async () => {
  if (root.pathname !== '/meret-soil-card/field/' || self.registration.scope !== root.href) {
    throw Error('Unexpected field demo scope.');
  }
  const ready = await Promise.all(assets.map(verifiedAsset));
  const cache = await caches.open(cacheName);
  await Promise.all(ready.map(([url, response]) => cache.put(url, response)));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  const page = request.mode === 'navigate' && pages.has(url.origin + url.pathname);
  const validation = request.destination === 'script' && url.href === script;
  if (!page && !validation) return;
  // Prefer the live register. Only the static form can be returned on failure.
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request);
      if (response.status < 500) return response;
    } catch { /* Connection lost. */ }
    const cache = await caches.open(cacheName);
    return (await cache.match(page ? form : script)) || response || Response.error();
  })());
});
