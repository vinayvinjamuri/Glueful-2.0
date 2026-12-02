/* Glueful — Client Bootstrap V1
 * Runtime bootstrap. The legacy UI never paints before the active feature group is ready.
 * App-wide flexible layout is loaded last as a presentation-only layer.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_CLIENT_BOOTSTRAP_V1__) return;
  window.__GLUEFUL_CLIENT_BOOTSTRAP_V1__ = true;

  /* One deployment id for the entire browser session. Change this on every
   * source deployment so the browser can never reuse an older Glueful asset. */
  var BUILD_ID='20261202-dashboard-bundled-startup2';
  window.__GLUEFUL_BUILD_ID__=BUILD_ID;

  (function installStartupRuntimeGuard(){
    try{
      var script=document.createElement('script');
      script.src='./glueful-current-runtime-guard-v1.js?v=2';
      script.async=false;
      (document.head||document.documentElement).appendChild(script);
    }catch(error){console.warn('[Glueful] Runtime guard unavailable:',error);}
  })();

  (function installBootGate(){
    try{
      document.documentElement.classList.add('glueful-booting');
      var style=document.createElement('style');
      style.id='glueful-boot-gate';
      style.textContent='html.glueful-booting body,html.glueful-booting body *{visibility:hidden!important}html.glueful-booting body{background:#F8F9FC!important;color:#141826!important}html.glueful-booting body::before{content:"Glueful\\A Loading your latest dashboard...";white-space:pre;position:fixed;inset:0;display:grid;place-content:center;text-align:center;line-height:2;color:#667085;font:600 16px/2 system-ui,sans-serif;z-index:2147483647;visibility:visible!important}';
      (document.head||document.documentElement).appendChild(style);
      var reveal=function(){document.documentElement.classList.remove('glueful-booting');};
      window.addEventListener('glueful-initial-view-ready',reveal,{once:true});
      setTimeout(function(){ if(document.documentElement.classList.contains('glueful-booting')){ console.error('[Glueful] Startup exceeded 30 seconds; revealing fallback UI.'); reveal(); } },30000);
    }catch(error){console.warn('[Glueful] Boot gate unavailable:',error);}
  })();

  /* Applications desktop layout remains unchanged. This is intentionally
   * isolated to Applications so the rest of the app keeps its current design. */
  (function installApplicationsLayout(){
    try{
      var style=document.createElement('style');
      style.id='glueful-applications-bootstrap-layout';
      style.textContent=`
        @media(min-width:1280px){
          html,body{overflow-x:hidden!important;}
          #view-applications{
            position:fixed!important;left:260px!important;right:0!important;top:0!important;bottom:0!important;
            width:auto!important;height:100vh!important;min-height:100vh!important;margin:0!important;
            padding:26px 32px 52px!important;box-sizing:border-box!important;
            overflow-x:hidden!important;overflow-y:auto!important;transform:none!important;
          }
          #view-applications > #glueful-applications-rail-v2,
          #view-applications > #glueful-applications-workspace-v1{
            position:absolute!important;left:12px!important;right:auto!important;top:22px!important;
            width:370px!important;max-width:370px!important;min-width:370px!important;
            margin:0!important;padding:0!important;box-sizing:border-box!important;
            z-index:50!important;visibility:visible!important;opacity:1!important;
          }
          #view-applications > #glueful-applications-rail-v2{
            display:flex!important;flex-direction:column!important;gap:16px!important;
          }
          #view-applications > #glueful-applications-rail-v2 > #glueful-applications-workspace-v1{
            position:static!important;width:100%!important;max-width:none!important;min-width:0!important;
            margin:0!important;padding:0!important;display:flex!important;flex-direction:column!important;gap:16px!important;
            box-sizing:border-box!important;visibility:visible!important;opacity:1!important;
          }
          #view-applications > #glueful-applications-rail-v2 > #glueful-applications-workspace-v1 > *,
          #view-applications > #glueful-applications-workspace-v1 > *{
            width:100%!important;max-width:370px!important;box-sizing:border-box!important;
          }
          #view-applications > .view-header,
          #view-applications > .glueful-applications-main-wide,
          #view-applications > .glueful-applications-main-centered{
            width:min(952px,calc(100% - 383px))!important;max-width:952px!important;min-width:0!important;
            margin-left:383px!important;margin-right:0!important;box-sizing:border-box!important;
          }
          #view-applications > .view-header{
            min-height:72px!important;margin-top:0!important;margin-bottom:0!important;
            padding:0!important;display:flex!important;align-items:flex-start!important;
            justify-content:space-between!important;gap:22px!important;
          }
          #view-applications > .view-header > button,
          #view-applications > .view-header > a{
            position:static!important;inset:auto!important;transform:none!important;margin:0!important;flex:0 0 auto!important;
          }
          #view-applications > .glueful-applications-main-wide{margin-top:14px!important;}
          #view-applications > .glueful-applications-main-wide + .glueful-applications-main-centered{margin-top:14px!important;}
          #view-applications > .glueful-applications-main-centered + .glueful-applications-main-centered{margin-top:16px!important;}
          #view-applications input[type="search"],
          #view-applications input[placeholder*="Search"],
          #view-applications input[placeholder*="search"]{
            width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;
          }
          #view-applications .application-card,
          #view-applications .job-application-card,
          #view-applications [class*="application-card"]{
            width:100%!important;max-width:none!important;min-width:0!important;min-height:94px!important;box-sizing:border-box!important;
          }
        }
        @media(min-width:768px) and (max-width:1279px){
          #view-applications > #glueful-applications-rail-v2,
          #view-applications > #glueful-applications-workspace-v1{display:none!important;}
          #view-applications{width:calc(100vw - 260px)!important;margin:0!important;padding:26px!important;box-sizing:border-box!important;}
        }
        @media(max-width:767px){
          #view-applications > #glueful-applications-rail-v2,
          #view-applications > #glueful-applications-workspace-v1{display:none!important;}
        }
      `;
      (document.head||document.documentElement).appendChild(style);
    }catch(error){console.warn('[Glueful] Applications bootstrap layout unavailable:',error);}
  })();

  (function disableLegacySplash(){
    try{
      var style=document.createElement('style');
      style.id='glueful-no-splash';
      style.textContent='#glueful-splash{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}';
      (document.head||document.documentElement).appendChild(style);
      var remove=function(){var splash=document.getElementById('glueful-splash');if(splash)splash.remove();};
      if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',remove,{once:true});else remove();
    }catch(error){console.warn('[Glueful] Legacy splash removal unavailable:',error);}
  })();

  function fresh(src){
    var sep=src.indexOf('?')>=0?'&':'?';
    return src+sep+'glueful_build='+encodeURIComponent(BUILD_ID);
  }
  function load(src){return new Promise(function(resolve,reject){var s=document.createElement('script');s.src=fresh(src);s.async=false;s.onload=resolve;s.onerror=reject;(document.head||document.documentElement).appendChild(s);});}
  async function boot(){
    try{
      if('serviceWorker' in navigator){try{await navigator.serviceWorker.register(fresh('./sw.js'),{updateViaCache:'none'});}catch(error){console.warn('[Glueful] Service Worker unavailable:',error);}}
      try{await load('./glueful-desktop-tablet-sidebar-persist-v2.js?v=7');}catch(error){console.warn('[Glueful] Persistent sidebar layer unavailable:',error);}
      try{await load('./glueful-feature-loader-v1.js?v=189');}catch(error){console.warn('[Glueful] Feature loader unavailable:',error);}
      try{await load('./glueful-single-view-authority-v1.js?v=3');}catch(error){console.warn('[Glueful] Single-view authority unavailable:',error);}
      try{await load('./glueful-flexible-layout-v1.js?v=1');}catch(error){console.warn('[Glueful] Flexible layout unavailable:',error);}
      try{await load('./glueful-authoritative-view-layout-v1.js?v=1');}catch(error){console.warn('[Glueful] Authoritative view layout unavailable:',error);}
      try{await load('./glueful-mobile-viewport-polish-v1.js?v=1');}catch(error){console.warn('[Glueful] Mobile viewport polish unavailable:',error);}
    }catch(error){console.warn('[Glueful] Client bootstrap failed:',error);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){void boot();},{once:true});else void boot();
})();
