/* Glueful Feature Loader — Current Build 2026-12-02 */
(function () {
  'use strict';
  const BUILD_ID = window.__GLUEFUL_BUILD_ID__ || '20261202-mobile-clean-01';
  if (window.__GLUEFUL_FEATURE_LOADER_BUILD__ === BUILD_ID) return;
  window.__GLUEFUL_FEATURE_LOADER_BUILD__ = BUILD_ID;

  const ROUTE_FEATURES = {
    dashboard: ['./glueful-dashboard-startup-part1-v1.js', './glueful-dashboard-startup-part2-v1.js'],
    applications: ['./glueful-profile-instant-open-v1.js', './glueful-dashboard-hamburger-v2.js', './glueful-applications-clean-v6.js?v=2', './glueful-applications-list-scroll-v1.js?v=2', './glueful-applications-responsive-v1.js?v=1', './glueful-applications-insights-actions-v1.js?v=1'],
    interviews: ['./glueful-profile-instant-open-v1.js', './glueful-dashboard-hamburger-v2.js', './glueful-interviews-desktop-layout-v1.js?v=1', './glueful-interviews-authoritative-v1.js?v=6'],
    jobs: ['./glueful-jobs-auth-bootstrap-v1.js', './glueful-jobs-discover-v15-authoritative.js', './glueful-jobs-relevance-v1.js', './glueful-jobs-resume-action-v1.js', './glueful-jobs-logo-patch-v1.js', './glueful-jobs-smooth-logos-v1.js', './glueful-jobs-feed-recovery-v2.js', './glueful-jobs-official-link-guard-v1.js', './glueful-jobs-logo-recovery-v1.js', './glueful-jobs-logo-recovery-v2.js', './glueful-jobs-logo-recovery-v3.js', './glueful-jobs-brandfetch-final-v1.js', './glueful-jobs-page-scroll-fix-v4.js', './glueful-reference-design-v1.js?v=2'],
    orbit: ['./glueful-orbit-bootstrap-v1.js', './glueful-orbit-v2.js', './glueful-orbit-ui-v3.js', './glueful-orbit-ui-v16.js', './glueful-orbit-ui-v17.js', './glueful-orbit-ai-bridge-v1.js', './glueful-orbit-career-engine-v1.js', './glueful-orbit-navigation-v1.js', './glueful-orbit-stability-v1.js', './glueful-orbit-chat-layout-v1.js', './glueful-orbit-ime-final-v1.js'],
    resume: ['./glueful-resume-studio-v4.js?v=1'],
    gmail: ['./glueful-gmail-loader-v1.js']
  };
  const DEVICE_FEATURES = {
    mobile: { jobs: ['./glueful-jobs-mobile-card-polish-v1.js'] },
    tablet: { applications: ['./glueful-applications-tablet-final-v1.js?v=1'] },
    desktop: {}
  };
  const VIEW_IDS = {
    dashboard: 'view-dashboard', applications: 'view-applications', interviews: 'view-interviews',
    jobs: 'view-jobs', resume: 'view-resumes', gmail: 'view-gmail'
  };
  const routePromises = new Map(), scriptPromises = new Map(), devicePromises = new Map();
  const deviceLoaded = new Set();
  let observer = null;

  function currentDevice() {
    const width = window.innerWidth || document.documentElement.clientWidth || 0;
    return width <= 767 ? 'mobile' : width <= 1279 ? 'tablet' : 'desktop';
  }
  function cacheBustedUrl(source) {
    return source + (source.includes('?') ? '&' : '?') + 'glueful_build=' + encodeURIComponent(BUILD_ID);
  }
  function loadScript(source) {
    if (scriptPromises.has(source)) return scriptPromises.get(source);
    const existing = document.querySelector('script[data-glueful-module="' + source + '"]');
    if (existing) {
      const ready = existing.dataset.loaded === 'true' ? Promise.resolve() :
        new Promise((resolve, reject) => {
          existing.addEventListener('load', resolve, { once: true });
          existing.addEventListener('error', reject, { once: true });
        });
      scriptPromises.set(source, ready);
      return ready;
    }
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = cacheBustedUrl(source);
      script.async = false;
      script.dataset.gluefulModule = source;
      script.onload = () => { script.dataset.loaded = 'true'; resolve(); };
      script.onerror = () => reject(new Error('Could not load current module: ' + source));
      (document.head || document.documentElement).appendChild(script);
    });
    scriptPromises.set(source, promise);
    return promise;
  }
  function routeFromDOM() {
    for (const [route, id] of Object.entries(VIEW_IDS)) {
      const element = document.getElementById(id);
      if (element && (element.classList.contains('glueful-single-view-visible') ||
          element.classList.contains('active') || element.style.display === 'block')) return route;
    }
    return 'dashboard';
  }
  async function loadDeviceFeatures(route, device) {
    const files = DEVICE_FEATURES[device]?.[route] || [];
    if (!files.length) return;
    const key = device + ':' + route;
    if (deviceLoaded.has(key)) return;
    if (devicePromises.has(key)) return devicePromises.get(key);
    const promise = Promise.all(files.map(loadScript))
      .then(() => deviceLoaded.add(key))
      .catch(error => console.error('[Glueful] Device feature failed:', key, error));
    devicePromises.set(key, promise);
    return promise;
  }
  async function loadRoute(route) {
    if (!ROUTE_FEATURES[route]) return;
    if (routePromises.has(route)) return routePromises.get(route);
    const promise = Promise.all(ROUTE_FEATURES[route].map(loadScript))
      .then(() => loadDeviceFeatures(route, currentDevice()))
      .then(() => window.dispatchEvent(new CustomEvent('glueful:route-ready', {
        detail: { route, device: currentDevice(), buildId: BUILD_ID }
      })))
      .catch(error => console.error('[Glueful] Route feature failed:', route, error));
    routePromises.set(route, promise);
    return promise;
  }
  function scheduleRoute(route) {
    if (!route || routePromises.has(route)) return;
    // Dashboard is the launch screen: start its required modules immediately.
    if (route === 'dashboard') { void loadRoute(route); return; }
    const run = () => { void loadRoute(route); };
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 200 });
    else window.setTimeout(run, 0);
  }
  function loadDeviceStyles() {
    const styles = [
      { file: './styles/mobile.css', media: '(max-width:767px)' },
      { file: './styles/tablet.css', media: '(min-width:768px) and (max-width:1279px)' },
      { file: './styles/desktop.css', media: '(min-width:1280px)' }
    ];
    for (const item of styles) {
      const id = 'glueful-current-' + item.file.split('/').pop();
      if (document.getElementById(id)) continue;
      const link = document.createElement('link');
      link.id = id; link.rel = 'stylesheet'; link.media = item.media;
      link.href = cacheBustedUrl(item.file);
      (document.head || document.documentElement).appendChild(link);
    }
  }
  function sync() {
    const device = currentDevice();
    document.documentElement.dataset.gluefulDevice = device;
    document.documentElement.dataset.gluefulBuild = BUILD_ID;
    scheduleRoute(routeFromDOM());
  }
  function start() {
    loadDeviceStyles();
    sync();
    if (!observer && document.body) {
      observer = new MutationObserver(sync);
      observer.observe(document.body, {
        subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style']
      });
    }
    window.addEventListener('resize', sync, { passive: true });
  }
  window.gluefulLoadFeature = loadRoute;
  window.gluefulFeatureLoader = {
    buildId: BUILD_ID, loadRoute, sync,
    routeFeatures: Object.keys(ROUTE_FEATURES), deviceFeatures: DEVICE_FEATURES
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();