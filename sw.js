// Offline support. The page is fetched fresh when online (so merged changes
// show up on the next launch) and falls back to the saved copy when offline or slow.
const CACHE = 'mood-journal-v1';
const SHELL = ['./', 'manifest.json', 'icons/pixels-180.png', 'icons/pixels-192.png', 'icons/pixels-512.png', 'fonts/young-serif.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // The github.io origin is shared by all of an account's sites: only touch our own caches.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mood-journal-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(e) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match('./');
  const fresh = fetch('./', { cache: 'no-cache' }).then(async r => {
    if (!r.ok || r.redirected) throw new Error('bad response');
    await cache.put('./', r.clone());
    return r;
  });
  if (!saved) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise(res => setTimeout(() => res(saved), 2500));
  return Promise.race([fresh.catch(() => saved), slow]);
}

async function asset(e) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(e.request);
  const fresh = fetch(e.request).then(async r => {
    if (r.ok) await cache.put(e.request, r.clone());
    return r;
  });
  if (!saved) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return saved;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(e.request.mode === 'navigate' ? page(e) : asset(e));
});
