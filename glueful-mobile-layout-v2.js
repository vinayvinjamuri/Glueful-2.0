/* Glueful Mobile Layout V2
 * Final mobile-only layout guard for Dashboard and Applications.
 * Desktop/tablet geometry and application/auth data behavior are untouched.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_MOBILE_LAYOUT_V2__)return;
  window.__GLUEFUL_MOBILE_LAYOUT_V2__=true;
  const ID='glueful-mobile-layout-v2-style';
  function install(){
    if(document.getElementById(ID))return;
    const s=document.createElement('style');s.id=ID;
    s.textContent=`
      @media(max-width:767px){
        html,body{max-width:100%!important;overflow-x:hidden!important}
        body{padding-left:0!important;padding-right:0!important}
        #view-dashboard,#view-applications{
          position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;
          transform:none!important;width:100%!important;max-width:100%!important;min-width:0!important;
          height:auto!important;min-height:100dvh!important;margin:0!important;
          box-sizing:border-box!important;overflow-x:hidden!important;overflow-y:visible!important;
        }

        /* Dashboard: menu, greeting and primary action occupy separate columns. */
        body.glueful-apple-dashboard #view-dashboard{
          padding:14px 14px calc(104px + env(safe-area-inset-bottom))!important;
        }
        body.glueful-apple-dashboard #view-dashboard>.view-header{
          display:grid!important;grid-template-columns:40px minmax(0,1fr) auto!important;
          grid-template-rows:auto auto!important;align-items:center!important;column-gap:9px!important;
          row-gap:3px!important;width:100%!important;min-height:58px!important;height:auto!important;
          margin:0 0 14px!important;padding:0!important;position:relative!important;overflow:visible!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-hamburger{
          grid-column:1!important;grid-row:1 / span 2!important;position:static!important;
          display:flex!important;width:40px!important;min-width:40px!important;max-width:40px!important;
          height:40px!important;min-height:40px!important;padding:0!important;margin:0!important;
          align-items:center!important;justify-content:center!important;border-radius:12px!important;
          z-index:5!important;
        }
        body.glueful-apple-dashboard #view-dashboard>.view-header>div{
          grid-column:2!important;grid-row:1 / span 2!important;min-width:0!important;margin:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title{
          display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;
          margin:0!important;padding:0!important;font-size:clamp(17px,4.8vw,22px)!important;
          line-height:1.15!important;letter-spacing:-.35px!important;white-space:normal!important;
          overflow-wrap:anywhere!important;text-overflow:clip!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          display:block!important;position:static!important;inset:auto!important;width:100%!important;
          max-width:100%!important;margin:4px 0 0!important;font-size:11px!important;line-height:1.25!important;
          white-space:normal!important;overflow-wrap:anywhere!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions{
          grid-column:3!important;grid-row:1 / span 2!important;position:static!important;
          inset:auto!important;transform:none!important;width:auto!important;max-width:none!important;
          height:auto!important;margin:0!important;padding:0!important;display:flex!important;
          align-items:center!important;justify-content:flex-end!important;gap:0!important;z-index:6!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions .glueful-approved-application{
          width:auto!important;min-width:0!important;max-width:116px!important;flex:0 1 auto!important;
          height:40px!important;min-height:40px!important;padding:0 10px!important;margin:0!important;
          border-radius:12px!important;font-size:12px!important;white-space:nowrap!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid,
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{
          display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
          gap:9px!important;width:100%!important;max-width:100%!important;margin:0 0 12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-card,
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-card{
          min-width:0!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;
          padding:12px!important;border-radius:15px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:10px!important;
          width:100%!important;max-width:100%!important;margin:0 0 12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-card,
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1{
          width:100%!important;max-width:100%!important;min-width:0!important;
          margin:0 0 12px!important;box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-grid{
          display:grid!important;grid-template-columns:repeat(7,minmax(0,1fr))!important;
          grid-auto-rows:26px!important;grid-template-rows:none!important;height:auto!important;
          min-height:0!important;gap:4px!important;align-content:start!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-grid>*,
        body.glueful-apple-dashboard #view-dashboard .heat-cell{
          width:100%!important;height:26px!important;min-height:26px!important;max-height:26px!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .bottom-nav,
        body.glueful-apple-dashboard .bottom-nav{
          min-height:60px!important;padding-top:7px!important;
          padding-bottom:calc(7px + env(safe-area-inset-bottom))!important;
          box-sizing:content-box!important;
        }

        /* Applications: natural document flow; never trap cards in a 100vh box. */
        body #view-applications{
          display:flex!important;flex-direction:column!important;gap:12px!important;
          padding:16px 14px calc(108px + env(safe-area-inset-bottom))!important;
        }
        body #view-applications>.view-header{
          order:0!important;display:flex!important;flex-wrap:wrap!important;align-items:center!important;
          justify-content:space-between!important;gap:8px!important;width:100%!important;
          min-height:0!important;height:auto!important;margin:0 0 4px!important;padding:0!important;
        }
        body #view-applications>.view-header>div{flex:1 1 100%!important;min-width:0!important}
        body #view-applications>.view-header .view-title{
          font-size:clamp(25px,7vw,30px)!important;line-height:1.12!important;letter-spacing:-.65px!important;
          margin:0 0 4px!important;white-space:normal!important;overflow-wrap:anywhere!important;
        }
        body #view-applications>.view-header .view-subtitle{font-size:13px!important;line-height:1.4!important}
        body #view-applications>.view-header>button,
        body #view-applications>.view-header>a{
          position:static!important;inset:auto!important;transform:none!important;float:none!important;
          flex:0 0 auto!important;width:auto!important;max-width:100%!important;min-height:42px!important;
          margin:0!important;padding:0 14px!important;white-space:nowrap!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail{
          order:1!important;position:static!important;inset:auto!important;display:flex!important;
          flex-direction:column!important;gap:11px!important;width:100%!important;max-width:100%!important;
          min-width:0!important;margin:0!important;padding:0!important;z-index:1!important;
          box-sizing:border-box!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail>*{
          width:100%!important;max-width:100%!important;min-width:0!important;min-height:0!important;
          height:auto!important;margin:0!important;padding:14px!important;box-sizing:border-box!important;
          border-radius:15px!important;overflow:hidden!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .head{
          display:flex!important;align-items:center!important;justify-content:space-between!important;
          gap:8px!important;margin:0 0 12px!important;min-width:0!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail h3{
          font-size:16px!important;line-height:1.2!important;min-width:0!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .month{
          flex:0 0 auto!important;max-width:118px!important;height:36px!important;line-height:36px!important;
          padding:0 8px!important;font-size:11px!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .body{
          display:flex!important;align-items:center!important;gap:14px!important;
          margin:0 0 12px!important;min-width:0!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .donut{
          width:92px!important;height:92px!important;min-width:92px!important;flex:0 0 92px!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .donut:after{inset:13px!important}
        body #view-applications>#glueful-applications-clean-v6-rail .legend{
          flex:1 1 auto!important;min-width:0!important;gap:9px!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .legend div{
          gap:6px!important;font-size:11px!important;line-height:14px!important;min-width:0!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .tip{
          padding:10px!important;font-size:11px!important;line-height:1.45!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .action{
          gap:10px!important;padding:9px 0!important;min-width:0!important;
        }
        body #view-applications>#glueful-applications-clean-v6-rail .action b{font-size:12px!important;line-height:1.3!important}
        body #view-applications>#glueful-applications-clean-v6-rail .action small{font-size:11px!important;line-height:1.35!important;white-space:normal!important}
        body #view-applications>#glueful-applications-clean-v6-rail .quick button{
          width:100%!important;height:auto!important;min-height:46px!important;line-height:1.25!important;
          margin-top:7px!important;padding:8px 11px!important;font-size:12px!important;white-space:normal!important;
        }
        body #view-applications>:not(.view-header):not(#glueful-applications-clean-v6-rail){
          order:2!important;position:relative!important;inset:auto!important;transform:none!important;
          width:100%!important;max-width:100%!important;min-width:0!important;height:auto!important;
          margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;
        }
        body #view-applications .glueful-applications-main-wide,
        body #view-applications .glueful-applications-main-centered{
          width:100%!important;max-width:100%!important;min-width:0!important;
          margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;
        }
        body #view-applications .glueful-applications-scroll-container-v1{
          max-height:none!important;height:auto!important;overflow:visible!important;
        }
        body #view-applications .application-card,
        body #view-applications .job-application-card,
        body #view-applications [class*="application-card"]{
          width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;
        }
      }
    `;
    document.head.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
