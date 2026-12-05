// Aisle service worker: makes the app open with no internet.
//
// It serves the app from the copy saved on the device and never downloads a new
// version by itself. Updating happens only when "Check for update" is tapped in
// Settings: the page then downloads the files listed in version.json and replaces
// the saved copy.
const CACHE = 'aisle-app';
const FALLBACK = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    if ((await cache.keys()).length) return;          // already installed: leave the saved version alone
    let files = FALLBACK;
    try {
      const r = await fetch('./version.json', { cache: 'no-store' });
      if (r.ok) { const v = await r.json(); if (Array.isArray(v.files) && v.files.length) files = v.files; }
    } catch (_) {}
    await cache.addAll(files.map(u => new Request(u, { cache: 'reload' })));
  })().then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k.indexOf('aisle-') === 0).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // the update check and the update download always go to the network
  if (url.searchParams.has('aisle-update') || url.pathname.endsWith('/version.json')) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let hit = await cache.match(req, { ignoreSearch: true });
    if (!hit && req.mode === 'navigate') hit = await cache.match('./index.html');
    if (hit) return hit;
    const res = await fetch(req);                      // not saved yet (first run): fetch once and keep it
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  })());
});
