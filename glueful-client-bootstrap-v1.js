/* Glueful Client Bootstrap — Current Build 2026-12-02 */
(function () {
  'use strict';
  const BUILD_ID = '20261202-dashboard-critical-path-03';
  if (window.__GLUEFUL_CLIENT_BOOTSTRAP_BUILD__ === BUILD_ID) return;
  window.__GLUEFUL_CLIENT_BOOTSTRAP_BUILD__ = BUILD_ID;
  window.__GLUEFUL_BUILD_ID__ = BUILD_ID;

  const CORE = [
    './glueful-current-runtime-guard-v1.js',
    './glueful-desktop-tablet-sidebar-persist-v2.js',
    './glueful-feature-loader-v1.js',
    './glueful-single-view-authority-v1.js',
    './glueful-flexible-layout-v1.js',
    './glueful-authoritative-view-layout-v1.js',
    './glueful-mobile-viewport-polish-v1.js'
  ];
  const loaded = new Map();

  // Phone first-paint: request the mobile stylesheet while the HTML parser is
  // still in <head>, rather than waiting for DOMContentLoaded. This is scoped
  // to phones and leaves tablet/desktop styling untouched.
  (function primeMobileStylesheet() {
    const width = window.innerWidth || document.documentElement.clientWidth || 0;
    if (width > 767 || document.getElementById('glueful-current-mobile-css')) return;
    const link = document.createElement('link');
    link.id = 'glueful-current-mobile-css';
    link.rel = 'stylesheet';
    link.media = '(max-width:767px)';
    link.href = './styles/mobile.css?glueful_build=' + encodeURIComponent(BUILD_ID);
    (document.head || document.documentElement).appendChild(link);
  })();

  // Establish a stable phone first paint before DOM parsing reaches the app shell.
  (function installMobileFirstPaint() {
    const style = document.createElement('style');
    style.id = 'glueful-mobile-first-paint';
    style.textContent = `
      @media (max-width:767px) {
        html, body { background:#070A10!important; color:#F5F7FB; }
        html[data-theme="light"], html[data-theme="light"] body {
          background:#F5F7FB!important; color:#1D1D1F!important;
        }
        body { min-width:320px; min-height:100vh; overflow-x:hidden; }
        #glueful-splash { display:none!important; opacity:0!important; visibility:hidden!important; pointer-events:none!important; }
        #main-app { min-height:100vh; }
        #view-dashboard.active,
        #view-dashboard.glueful-single-view-visible {
          display:block!important; width:100%!important; max-width:100vw!important;
          min-width:0!important; min-height:100vh!important; box-sizing:border-box!important;
          overflow-x:hidden!important;
        }
        #view-dashboard .view-header { min-width:0; max-width:100%; }
        #view-dashboard .stat-grid,
        #view-dashboard .stats-grid,
        #view-dashboard #glueful-reference-stats-v1 {
          display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px;
        }
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  })();

  function withBuild(url) {
    return url + (url.includes('?') ? '&' : '?') + 'glueful_build=' + encodeURIComponent(BUILD_ID);
  }
  function loadScript(url) {
    if (loaded.has(url)) return loaded.get(url);
    const existing = document.querySelector('script[data-glueful-core="' + url + '"]');
    if (existing) {
      const ready = existing.dataset.loaded === 'true' ? Promise.resolve() :
        new Promise((resolve, reject) => {
          existing.addEventListener('load', resolve, { once: true });
          existing.addEventListener('error', reject, { once: true });
        });
      loaded.set(url, ready);
      return ready;
    }
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = withBuild(url);
      script.async = false;
      script.dataset.gluefulCore = url;
      script.onload = () => { script.dataset.loaded = 'true'; resolve(); };
      script.onerror = () => reject(new Error('Unable to load current Glueful module: ' + url));
      (document.head || document.documentElement).appendChild(script);
    });
    loaded.set(url, promise);
    return promise;
  }

  function installApplicationsDesktopLayout() {
    if (document.getElementById('glueful-applications-bootstrap-layout')) return;
    const style = document.createElement('style');
    style.id = 'glueful-applications-bootstrap-layout';
    style.textContent = `
      @media (min-width:1280px) {
        html,body{overflow-x:hidden!important}
        #view-applications{position:fixed!important;left:260px!important;right:0!important;top:0!important;bottom:0!important;width:auto!important;height:100vh!important;min-height:100vh!important;margin:0!important;padding:26px 32px 52px!important;box-sizing:border-box!important;overflow-x:hidden!important;overflow-y:auto!important;transform:none!important}
        #view-applications>#glueful-applications-rail-v2,#view-applications>#glueful-applications-workspace-v1{position:absolute!important;left:12px!important;right:auto!important;top:22px!important;width:370px!important;max-width:370px!important;min-width:370px!important;margin:0!important;padding:0!important;box-sizing:border-box!important;z-index:50!important}
        #view-applications>#glueful-applications-rail-v2{display:flex!important;flex-direction:column!important;gap:16px!important}
        #view-applications>#glueful-applications-rail-v2>#glueful-applications-workspace-v1{position:static!important;width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important;display:flex!important;flex-direction:column!important;gap:16px!important;box-sizing:border-box!important}
        #view-applications>#glueful-applications-rail-v2>#glueful-applications-workspace-v1>*,#view-applications>#glueful-applications-workspace-v1>*{width:100%!important;max-width:370px!important;box-sizing:border-box!important}
        #view-applications>.view-header,#view-applications>.glueful-applications-main-wide,#view-applications>.glueful-applications-main-centered{width:min(952px,calc(100% - 383px))!important;max-width:952px!important;min-width:0!important;margin-left:383px!important;margin-right:0!important;box-sizing:border-box!important}
        #view-applications>.view-header{min-height:72px!important;margin:0!important;padding:0!important;display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:22px!important}
        #view-applications>.view-header>button,#view-applications>.view-header>a{position:static!important;inset:auto!important;transform:none!important;margin:0!important;flex:0 0 auto!important}
        #view-applications>.glueful-applications-main-wide{margin-top:14px!important}
        #view-applications>.glueful-applications-main-wide+.glueful-applications-main-centered{margin-top:14px!important}
        #view-applications>.glueful-applications-main-centered+.glueful-applications-main-centered{margin-top:16px!important}
        #view-applications input[type="search"],#view-applications input[placeholder*="Search"],#view-applications input[placeholder*="search"]{width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important}
        #view-applications .application-card,#view-applications .job-application-card,#view-applications [class*="application-card"]{width:100%!important;max-width:none!important;min-width:0!important;min-height:94px!important;box-sizing:border-box!important}
      }
      @media (min-width:768px) and (max-width:1279px){#view-applications>#glueful-applications-rail-v2,#view-applications>#glueful-applications-workspace-v1{display:none!important}#view-applications{width:calc(100vw - 260px)!important;margin:0!important;padding:26px!important;box-sizing:border-box!important}}
      @media (max-width:767px){#view-applications>#glueful-applications-rail-v2,#view-applications>#glueful-applications-workspace-v1{display:none!important}}
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function releaseLegacySplash() {
    const style = document.createElement('style');
    style.id = 'glueful-current-build-splash-control';
    style.textContent = '#glueful-splash{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}';
    (document.head || document.documentElement).appendChild(style);
    document.getElementById('glueful-splash')?.remove();
  }

  // Remove the legacy splash synchronously; do not wait for DOMContentLoaded.
  releaseLegacySplash();

  async function start() {
    installApplicationsDesktopLayout();
    // Load app-critical modules first. Service-worker registration/update is
    // background maintenance and must never hold up the first dashboard render.
    for (const url of CORE) {
      try { await loadScript(url); }
      catch (error) { console.error('[Glueful] Core module failed:', url, error); }
    }
    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('./sw.js?build=' + BUILD_ID, { updateViaCache: 'none' })
        .then(registration => registration.update?.())
        .catch(error => console.warn('[Glueful] Service worker update unavailable:', error));
    }
    document.documentElement.dataset.gluefulBuild = BUILD_ID;
    window.dispatchEvent(new CustomEvent('glueful:startup-ready', { detail: { buildId: BUILD_ID } }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { void start(); }, { once: true });
  else void start();
})();