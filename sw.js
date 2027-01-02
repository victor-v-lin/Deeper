const CACHE = 'deeper-v10';
const ASSETS = ['./', 'lock.js?v=1', 'manifest.webmanifest', 'icons/icon.svg', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Other apps share this github.io address, so only touch caches that belong to Deeper.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('deeper-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (new URL(e.request.url).pathname.endsWith('/privacy.html')) return; // A page of its own, always read fresh.
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const cached = () => caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, cacheName: CACHE });
  const fetched = fetch(e.request).then(res => [res, res.ok && res.clone()]);
  const online = fetched.then(([res]) => res);
  e.waitUntil(fetched.then(([, copy]) => copy && caches.open(CACHE).then(c => c.put(e.request.mode === 'navigate' ? './' : e.request, copy))).catch(() => {}));
  // The page comes from the network so updates show right away, but a slow connection only gets 2.5 seconds.
  if (e.request.mode === 'navigate') {
    const slow = new Promise(r => setTimeout(r, 2500)).then(cached).then(hit => hit || online);
    e.respondWith(Promise.race([online, slow]).catch(async () => (await cached()) || Response.error()));
  } else {
    online.catch(() => {});
    e.respondWith(cached().then(hit => hit || online));
  }
});
