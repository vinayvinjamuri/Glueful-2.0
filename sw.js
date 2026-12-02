/* Glueful Service Worker — Current Build 2026-12-02
 * Network-only: never fall back to an older cached application or asset.
 */
const CACHE_NAME = 'glueful-current-20261202-mobile-clean-01';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const gluefulCaches = keys.filter(key => key.startsWith('glueful-cache-') || key.startsWith('glueful-current-'));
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
