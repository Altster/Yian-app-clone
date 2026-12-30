// Offline support. The page is fetched fresh when online (so merged changes
// show up on the next launch) and falls back to the saved copy when offline or slow.
const CACHE = 'mood-journal-v1';
const SHELL = ['./', 'manifest.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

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

// The daily reminder. The page leaves a note of the last rated day in this cache.
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let rated = null;
    try { const r = await (await caches.open('moodjournal-state')).match('rated'); rated = r && await r.json(); } catch {}
    const d = new Date(), today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
    const done = rated && rated.day === today;
    await self.registration.showNotification(done ? 'Today is saved' : 'How was today?', {
      body: done ? `You rated it ${rated.mood}. Tap if you want to change it.` : 'Add your rating, a picture and a short brief.',
      icon: 'icons/icon-192.png', tag: 'daily'
    });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(c => c.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow('./');
  }));
});
