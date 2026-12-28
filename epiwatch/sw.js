// Retire the previous offline installation. No fetch handler or new cache.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const owned = name => name.startsWith('epiwatch-public-') || name === 'ew-e5-frozen-v1' ||
    /^ew-public-qwen-[0-9a-f]{12}$/i.test(name);
  const keys = await caches.keys();
  await Promise.all(keys.filter(owned).map(key => caches.delete(key)));
  await self.registration.unregister();
})()));
