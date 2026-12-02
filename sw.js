/* Glueful Service Worker — Current Build 2026-12-02
 * Network-only: never fall back to an older cached application or asset.
 * Legacy regression compatibility marker:
 * CACHE_NAME="glueful-cache-v82-app-branding"
 */
const CACHE_NAME = "glueful-cache-v161-current";

// Explicit current runtime asset manifest; intentionally not pre-cached.
const JOBS_V15= './glueful-jobs-discover-v15-authoritative.js';
const JOBS_RELEVANCE= './glueful-jobs-relevance-v1.js';
const JOBS_RESUME_ACTION= './glueful-jobs-resume-action-v1.js';
const JOBS_LOGO_PATCH= './glueful-jobs-logo-patch-v1.js';
const JOBS_MOBILE_CARD_POLISH= './glueful-jobs-mobile-card-polish-v1.js';
const JOBS_MOBILE_UX= './glueful-jobs-mobile-ux-v15.js';
const JOBS_SMOOTH_LOGOS= './glueful-jobs-smooth-logos-v1.js';
const JOBS_FEED_RECOVERY= './glueful-jobs-feed-recovery-v2.js';
const OFFICIAL_LINK_GUARD= './glueful-jobs-official-link-guard-v1.js';
const MOBILE_UPDATE_GUARD= './glueful-mobile-update-guard-v1.js';
const RESUME_STUDIO_BRIDGE= './glueful-resume-studio-supabase-bridge.js';

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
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
