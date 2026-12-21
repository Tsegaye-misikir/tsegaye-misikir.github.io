const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const build = worker.match(/build='([^']+)'/)[1];
const currentCache = 'epiwatch-public-' + build;
const oldCache = 'epiwatch-public-previous';
const scope = 'https://example.test/epiwatch/';
const names = ['', 'boundaries-v1.json', 'surveillance-rules.js', 'surveillance-ui.js', 'surveillance.css',
  'directory-v1.json', 'app.js', 'styles.css', 'population-rates.js', 'population-ui.js', 'population.css',
  'mobile-accessibility.js', 'mobile-accessibility.css',
  'seasonal-baselines.js', 'seasonal-ui.js', 'seasonal.css',
  'interoperability.js', 'interoperability-ui.js', 'interoperability.css', 'district-ui.js', 'district.css','language.js','language.css','map-layers.js','map-layers.css','forecast-choice.js','forecast-choice.css','review-flow.js','review-flow.css','weekly-checks.js','insights.js','insights.css','cause-analysis.js','cause-analysis.css','nowcasting.js','nowcasting.css',
  'fonts/dm-400.woff2', 'fonts/dm-700.woff2', 'fonts/eth-400.woff2', 'fonts/eth-700.woff2'];
const assets = new Map(names.map(name => [scope + name, fs.readFileSync(path.join(root, name || 'index.html'))]));

// Execute the real worker with an in-memory Cache API. Responses use Node's
// native stream/clone behavior; no browser profile or network is accessed.
function harness() {
  const handlers = new Map();
  const stores = new Map([
    [oldCache, new Map([[scope, new Response('previous working release')]])],
    ['unrelated-app', new Map([[scope + 'other', new Response('unrelated')]])],
  ]);
  const network = new Map([...assets].map(([url, body]) => [url, () => new Response(body)]));
  const calls = { fetch: [], put: [], deleted: [], skip: 0, claim: 0, background: 0 };
  let failedPut = null;
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name);
      return {
        async match(url) { return store.get(url)?.clone(); },
        async put(url, response) {
          if (url === failedPut) throw Error('Storage quota exceeded');
          calls.put.push([name, url]);
          store.set(url, response.clone());
        },
      };
    },
    async keys() { return [...stores.keys()]; },
    async delete(name) { calls.deleted.push(name); return stores.delete(name); },
  };
  vm.runInNewContext(worker, {
    URL,
    caches,
    fetch: async (url, options) => {
      calls.fetch.push({ url, options });
      const canonical = new URL(url); canonical.search = '';
      if (!network.has(canonical.href)) throw Error('Unexpected network request: ' + url);
      return network.get(canonical.href)();
    },
    self: {
      registration: { scope },
      addEventListener: (type, handler) => handlers.set(type, handler),
      skipWaiting: async () => { calls.skip++; },
      clients: { claim: async () => { calls.claim++; } },
    },
  }, { filename: 'sw.js' });
  return {
    calls, stores, network,
    failPut(url) { failedPut = url; },
    async lifecycle(type) {
      const pending = [];
      handlers.get(type)({ waitUntil(promise) { pending.push(promise); } });
      assert.equal(pending.length, 1);
      await Promise.all(pending);
    },
    request(url, { method = 'GET', mode = 'cors' } = {}) {
      let response;
      handlers.get('fetch')({
        request: { url, method, mode },
        respondWith(promise) { response = promise; },
        waitUntil() { calls.background++; },
      });
      return response;
    },
    async cached(cache, url) { return stores.get(cache)?.get(url)?.clone().text(); },
    async cachedBytes(cache, url) { return Buffer.from(await stores.get(cache)?.get(url)?.clone().arrayBuffer()); },
  };
}

test('install validates and caches every public asset before allowing activation', async () => {
  const h = harness();
  await h.lifecycle('install');
  assert.equal(h.calls.skip, 1);
  assert.deepEqual([...h.stores.get(currentCache).keys()].sort(), [...assets.keys()].sort());
  assert.equal(h.calls.put.length, assets.size);
  for (const [url, body] of assets) assert.deepEqual(await h.cachedBytes(currentCache, url), body);
  for (const { options } of h.calls.fetch) {
    assert.equal(options.credentials, 'omit');
    assert.equal(options.cache, 'no-cache');
  }
});

test('a failed public asset prevents installation without replacing the old cache', async () => {
  for (const name of names.filter(n => n)) {
    const h = harness();
    h.network.set(scope + name, () => new Response('Unavailable', { status: 503 }));
    await assert.rejects(h.lifecycle('install'), /Public asset unavailable/);
    assert.equal(h.calls.skip, 0);
    assert.equal(h.calls.put.length, 0);
    assert.equal(h.stores.has(currentCache), false);
    assert.equal(await h.cached(oldCache, scope), 'previous working release');
  }
});

test('HTML and external assets from a different build are rejected before cache writes', async () => {
  for (const name of names.filter(n => !n.endsWith('.woff2') && n !== 'boundaries-v1.json')) {
    const h = harness();
    const url = scope + name;
    h.network.set(url, () => new Response(assets.get(url).toString('utf8').replaceAll(build, '2099-01-01-other')));
    await assert.rejects(h.lifecycle('install'), /version mismatch|Missing public asset/);
    assert.equal(h.calls.skip, 0);
    assert.equal(h.calls.put.length, 0);
    assert.equal(await h.cached(oldCache, scope), 'previous working release');
  }
});

test('invalid boundary data prevents a partially usable release from activating', async () => {
  const h = harness();
  h.network.set(scope + 'boundaries-v1.json', () => new Response('{"ET14":{}}'));
  await assert.rejects(h.lifecycle('install'), /No map data/);
  assert.equal(h.calls.skip, 0);
  assert.equal(h.calls.put.length, 0);
  assert.equal(await h.cached(oldCache, scope), 'previous working release');
});

test('storage failure leaves the previous installed release intact', async () => {
  const h = harness();
  h.failPut(scope + 'surveillance-ui.js');
  await assert.rejects(h.lifecycle('install'), /Storage quota exceeded/);
  assert.equal(h.calls.skip, 0);
  assert.equal(h.calls.claim, 0);
  assert.equal(await h.cached(oldCache, scope), 'previous working release');
});

test('activation removes only older EpiWatch caches and claims clients', async () => {
  const h = harness();
  await h.lifecycle('install');
  await h.lifecycle('activate');
  assert.deepEqual(h.calls.deleted, [oldCache]);
  assert.ok(h.stores.has(currentCache));
  assert.ok(h.stores.has('unrelated-app'));
  assert.equal(h.calls.claim, 1);
});

test('cached HTML and assets stay on one release without background network refresh', async () => {
  const h = harness();
  await h.lifecycle('install');
  h.calls.fetch.length = 0;
  h.calls.put.length = 0;
  for (const url of assets.keys()) h.network.set(url, () => { throw Error('Offline or newer deployment'); });
  for (const [url, body] of assets) {
    const response = await h.request(url + '?v=next-release', { mode: url === scope ? 'navigate' : 'cors' });
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), body);
  }
  const indexed = await h.request(scope + 'index.html?region=Afar', { mode: 'navigate' });
  assert.deepEqual(Buffer.from(await indexed.arrayBuffer()), assets.get(scope));
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.put.length, 0);
  assert.equal(h.calls.background, 0);
});

test('a missing cached asset cannot admit a different release through network fallback', async () => {
  const h = harness();
  await h.lifecycle('install');
  const url = scope + 'surveillance-ui.js';
  h.stores.get(currentCache).delete(url);
  h.network.set(url, () => new Response(assets.get(url).toString('utf8').replaceAll(build, '2099-01-01-other')));
  await assert.rejects(h.request(url), /Asset version mismatch/);
  assert.equal(h.stores.get(currentCache).has(url), false);
  assert.deepEqual(await h.cachedBytes(currentCache, scope), assets.get(scope));
});

test('source reports, exports, POST requests and other origins bypass the public cache', () => {
  const h = harness();
  for (const [url, options] of [
    [scope + 'report.csv', {}],
    [scope + 'export.json', {}],
    [scope + 'private.html', { mode: 'navigate' }],
    [scope, { method: 'POST', mode: 'navigate' }],
    ['https://other.test/epiwatch/surveillance-ui.js', {}],
  ]) assert.equal(h.request(url, options), undefined);
  assert.equal(h.calls.fetch.length, 0);
  assert.equal(h.calls.put.length, 0);
});


test('invalid extracted fonts cannot activate an unusable offline release', async () => {
  for (const name of names.filter(n => n.endsWith('.woff2'))) {
    const h = harness(), original = assets.get(scope + name), corrupted = Buffer.from(original);
    corrupted.write('BAD!');
    h.network.set(scope + name, () => new Response(corrupted));
    await assert.rejects(h.lifecycle('install'), /Invalid public font/);
    assert.equal(h.calls.skip, 0); assert.equal(h.calls.put.length, 0);
  }
});

test('missing or malformed reporting directory preserves previous cached release', async () => {
  for (const bad of [{ build, data: null }, { build, data: [null] }, { build: 'other', data: [[]] }]) {
    const h = harness();
    h.network.set(scope + 'directory-v1.json', () => new Response(JSON.stringify(bad)));
    await assert.rejects(h.lifecycle('install'), /Reporting directory version mismatch/);
    assert.equal(h.calls.put.length, 0);
    assert.equal(await h.cached(oldCache, scope), 'previous working release');
  }
});
