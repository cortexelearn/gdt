// Cache Storage is shared by every app on this origin. Only manage this worker's versions.
const CACHE_PREFIX = 'cortexedge-gdt-v';
const CACHE_VERSION = 8;
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const isOlderAppCache = (key) => {
  if (!key.startsWith(CACHE_PREFIX)) return false;
  const version = key.slice(CACHE_PREFIX.length);
  return /^\d+$/.test(version) && Number(version) < CACHE_VERSION;
};
const matchAppCache = (request) => caches.match(request, { cacheName: CACHE_NAME });
const CORE = [
  './',
  './index.html',
  './course.app.js',
  './vendor/react.js',
  './vendor/react-dom.js',
  './manifest.json',
  './icons/icon192.png',
  './icons/icon512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter(isOlderAppCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (url.origin === scope.origin && !url.pathname.startsWith(scope.pathname)) return;
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    // Network-first for HTML so version bumps are picked up; fall back to cache offline.
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        return res;
      }).catch(() => matchAppCache(req).then((m) => m || matchAppCache(new URL('index.html', scope).href)))
    );
    return;
  }

  // Cache-first for everything else (static assets, CDN libs, fonts).
  e.respondWith(
    matchAppCache(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.status === 200 && (url.origin === location.origin || url.hostname.includes('unpkg.com') || url.hostname.includes('gstatic.com') || url.hostname.includes('googleapis.com'))) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => cached))
  );
});
