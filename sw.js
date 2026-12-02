/* Glueful Service Worker — Current Build 2026-12-02
 * Network-only freshness policy. Never serve an older cached shell or asset.
 * This worker intentionally does not pre-cache application files.
 */
const CACHE_NAME = 'glueful-current-20261202-mobile-firstpaint-v1';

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
