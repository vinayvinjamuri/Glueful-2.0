/* Glueful mobile viewport polish — dashboard header and bottom navigation. */
(function(){
  'use strict';
  if(window.__GLUEFUL_MOBILE_VIEWPORT_POLISH_V1__) return;
  window.__GLUEFUL_MOBILE_VIEWPORT_POLISH_V1__=true;
  const id='glueful-mobile-viewport-polish-v1';
  function install(){
    if(document.getElementById(id)) return;
    const style=document.createElement('style');
    style.id=id;
    style.textContent=`
      @media(max-width:767px){
        /* The dashboard subtitle was absolutely positioned at its old desktop
           width, allowing it to escape the phone viewport. Constrain it to
           the title column without changing the header's existing layout. */
        body.glueful-apple-dashboard #view-dashboard .view-header .view-title{
          width:100%!important; max-width:100%!important; min-width:0!important;
          margin:0!important; box-sizing:border-box!important;
          overflow:hidden!important; text-overflow:ellipsis!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header .view-title + .view-subtitle{
          left:0!important;
          right:0!important;
          width:auto!important;
          max-width:100%!important;
          min-width:0!important;
          box-sizing:border-box!important;
          margin:30px 0 0!important;
          overflow:hidden!important;
          text-overflow:ellipsis!important;
        }
        /* Include horizontal padding in the fixed nav's 100% width. */
        body #bottom-nav{
          left:0!important;
          right:0!important;
          width:100%!important;
          max-width:100%!important;
          min-width:0!important;
          box-sizing:border-box!important;
          margin-left:0!important;
          margin-right:0!important;
        }
        body #bottom-nav .nav-btn{
          flex:1 1 0!important;
          min-width:0!important;
          max-width:100%!important;
          box-sizing:border-box!important;
        }
      }
    `;
    (document.head||document.documentElement).appendChild(style);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
