// Aisle service worker: makes the app open with no internet.
// First visit: every file below is saved on the device.
// Later visits: files are served from the device instantly, and refreshed
// in the background when there is a connection (so updates arrive on the
// next launch after that).
const CACHE = 'aisle-v2';
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./fonts/inter.woff2",
  "./fonts/fraunces.woff2",
  "./vendor/leaflet.js",
  "./vendor/leaflet.css",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  // refresh the saved copy in the background whenever we are online
  const fromNet = fetch(req).then(res => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
    }
    return res;
  });

  e.respondWith(
    caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      .then(hit => hit || fromNet)
  );
  e.waitUntil(fromNet.catch(() => {}));
});
