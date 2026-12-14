// Keeps the last copy of each page and the app's own files, so the plan still opens with no signal.
// Network first for pages (always fresh when online), cache first for built files and the bundled map.
// Google map tiles and place info are never cached (Google's terms).
const CACHE = 'hm-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/auth/') || url.pathname === '/login') return;

  const immutable = url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/map/') || url.pathname.startsWith('/icons/');
  if (immutable) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(req)) || fetch(req).then((r) => (r.ok && c.put(req, r.clone()), r))));
    return;
  }
  if (req.mode === 'navigate' || req.headers.get('RSC') === '1') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok && !r.redirected) caches.open(CACHE).then((c) => c.put(req, r.clone()));
          return r;
        })
        .catch(async () => (await caches.match(req, { ignoreVary: true })) || (await caches.match('/plan', { ignoreVary: true })) || Response.error()),
    );
  }
});
