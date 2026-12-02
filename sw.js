/* Glueful Service Worker — build 20261202-mobile-firstpaint-v1
 * Network-only freshness policy: never serve an older cached shell or asset.
 * This worker intentionally does not pre-cache application files.
 * Keep BUILD_ID identical to glueful-client-bootstrap-v1.js.
 */
const BUILD_ID = '20261202-mobile-firstpaint-v1';
const CACHE_NAME = 'glueful-current-' + BUILD_ID;

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const gluefulCaches = keys.filter(key =>
      key.startsWith('glueful-cache-') || key.startsWith('glueful-current-')
    );
    await Promise.all(gluefulCaches.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== 'GET') return;
  event.respondWith(fetch(new Request(request, { cache: 'no-store' })));
});
