/* Glueful — Feature Loader V15
 * Current feature set with one deployment freshness token.
 * Resume Studio uses the direct Word-style V4 editor plus editing enhancements and lifecycle hardening.
 */
(function(){
'use strict';
if(window.__GLUEFUL_FEATURE_LOADER_V1__)return;
window.__GLUEFUL_FEATURE_LOADER_V1__=true;
const BUILD_ID=window.__GLUEFUL_BUILD_ID__||'20260908-current-1';
const GROUPS={
 dashboard:['./glueful-profile-instant-open-v1.js','./glueful-dashboard-fixed-v1.js','./glueful-dashboard-header-fix-v1.js','./glueful-dashboard-hamburger-v2.js','./glueful-dashboard-approved-v1.js','./glueful-dashboard-job-network-removal-v1.js','./glueful-dashboard-apple-v1.js','./glueful-dashboard-apple-layout-v1.js?v=2','./glueful-dashboard-reference-step1-v1.js?v=1','./glueful-dashboard-reference-step2-v1.js?v=1','./glueful-dashboard-reference-step3-v1.js?v=1','./glueful-dashboard-reference-step4-v1.js?v=1','./glueful-dashboard-reference-step5-v1.js?v=2','./glueful-dashboard-reference-step6-v1.js?v=1','./glueful-dashboard-reference-step7-v1.js?v=1','./glueful-dashboard-reference-step8-v1.js?v=1','./glueful-dashboard-reference-step9-v1.js?v=2','./glueful-dashboard-reference-step10-v1.js?v=1','./glueful-dashboard-desktop-header-polish-v1.js?v=1','./glueful-dashboard-desktop-spacing-v1.js?v=12','./glueful-dashboard-reference-final-polish-v1.js?v=2','./glueful-dashboard-layout-authoritative-v1.js?v=1','./glueful-reference-design-v1.js?v=2','./glueful-dashboard-reference-authoritative-v2.js?v=1','./glueful-dashboard-reference-authoritative-v3.js?v=2','./glueful-dashboard-desktop-typography-v1.js?v=1'],
 applications:['./glueful-profile-instant-open-v1.js','./glueful-dashboard-hamburger-v2.js','./glueful-applications-clean-v6.js?v=2','./glueful-applications-list-scroll-v1.js?v=2','./glueful-applications-responsive-v1.js?v=1','./glueful-applications-tablet-final-v1.js?v=1','./glueful-applications-insights-actions-v1.js?v=1',],
 interviews:['./glueful-profile-instant-open-v1.js','./glueful-dashboard-hamburger-v2.js','./glueful-interviews-desktop-layout-v1.js?v=1','./glueful-interviews-authoritative-v1.js?v=6'],
 jobs:['./glueful-jobs-auth-bootstrap-v1.js','./glueful-jobs-discover-v15-authoritative.js','./glueful-jobs-relevance-v1.js','./glueful-jobs-resume-action-v1.js','./glueful-jobs-logo-patch-v1.js','./glueful-jobs-smooth-logos-v1.js','./glueful-jobs-feed-recovery-v2.js','./glueful-jobs-official-link-guard-v1.js','./glueful-jobs-logo-recovery-v1.js','./glueful-jobs-logo-recovery-v2.js','./glueful-jobs-logo-recovery-v3.js','./glueful-jobs-brandfetch-final-v1.js','./glueful-jobs-page-scroll-fix-v4.js','./glueful-reference-design-v1.js?v=2'],
 orbit:['./glueful-orbit-bootstrap-v1.js','./glueful-orbit-v2.js','./glueful-orbit-ui-v3.js','./glueful-orbit-ui-v16.js','./glueful-orbit-ui-v17.js','./glueful-orbit-ai-bridge-v1.js','./glueful-orbit-career-engine-v1.js','./glueful-orbit-navigation-v1.js','./glueful-orbit-stability-v1.js','./glueful-orbit-chat-layout-v1.js','./glueful-orbit-ime-final-v1.js'],
 resume:['./glueful-resume-studio-v4.js?v=1'],
 gmail:['./glueful-gmail-loader-v1.js']
};
const loaded=Object.create(null),loading=Object.create(null),scheduled=Object.create(null);
function fresh(src){const sep=src.indexOf('?')>=0?'&':'?';return src+sep+'glueful_build='+encodeURIComponent(BUILD_ID)}
function yieldToBrowser(){return new Promise(r=>{if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>setTimeout(r,0));else setTimeout(r,0)})}
function loadScript(src){return new Promise((resolve,reject)=>{const existing=document.querySelector('script[data-glueful-feature-src="'+src+'"]');if(existing){resolve();return}const script=document.createElement('script');script.src=fresh(src);script.async=false;script.dataset.gluefulFeatureSrc=src;script.onload=resolve;script.onerror=()=>reject(new Error('Failed to load '+src));document.body.appendChild(script)})}
function initialViewForGroup(name){return{dashboard:'view-dashboard',applications:'view-applications',interviews:'view-interviews',jobs:'view-jobs',resume:'view-resumes',gmail:'view-gmail'}[name]||null}
function isActive(id){const e=document.getElementById(id);return!!e&&(e.classList.contains('active')||e.style.display==='block'||e.classList.contains('glueful-single-view-visible'))}
async function loadDeviceStyles(){
  const styles=[
    {href:'./styles/mobile.css',media:'(max-width:767px)'},
    {href:'./styles/tablet.css',media:'(min-width:768px) and (max-width:1279px)'},
    {href:'./styles/desktop.css',media:'(min-width:1280px)'}
  ];
  for(const item of styles){
    const key='glueful-device-style-'+item.href.split('/').pop();
    if(document.getElementById(key))continue;
    const link=document.createElement('link');link.id=key;link.rel='stylesheet';link.href=item.href+'?glueful_build='+encodeURIComponent(BUILD_ID);link.media=item.media;
    (document.head||document.documentElement).appendChild(link);
  }
}
function mobileMode(){return window.matchMedia&&window.matchMedia('(max-width:767px)').matches}
function mobileSkip(name,src){
 if(!mobileMode())return false;
 const file=src.split('/').pop().split('?')[0];
 const skip={
  dashboard:new Set([
   'glueful-dashboard-fixed-v1.js','glueful-dashboard-header-fix-v1.js',
   'glueful-dashboard-hamburger-v2.js','glueful-dashboard-approved-v1.js',
   'glueful-dashboard-apple-v1.js','glueful-dashboard-apple-layout-v1.js',
   'glueful-dashboard-reference-step1-v1.js','glueful-dashboard-reference-step2-v1.js',
   'glueful-dashboard-reference-step3-v1.js','glueful-dashboard-reference-step4-v1.js',
   'glueful-dashboard-reference-step5-v1.js','glueful-dashboard-reference-step6-v1.js',
   'glueful-dashboard-reference-step7-v1.js','glueful-dashboard-reference-step8-v1.js',
   'glueful-dashboard-reference-step9-v1.js','glueful-dashboard-reference-step10-v1.js',
   'glueful-dashboard-desktop-header-polish-v1.js','glueful-dashboard-desktop-spacing-v1.js',
   'glueful-dashboard-reference-final-polish-v1.js','glueful-dashboard-layout-authoritative-v1.js',
   'glueful-dashboard-reference-authoritative-v2.js','glueful-dashboard-reference-authoritative-v3.js',
   'glueful-dashboard-desktop-typography-v1.js','glueful-reference-design-v1.js'
  ]),
  applications:new Set([
   'glueful-applications-clean-v6.js','glueful-applications-responsive-v1.js',
   'glueful-applications-tablet-final-v1.js','glueful-applications-insights-actions-v1.js'
  ]),
  interviews:new Set([
   'glueful-interviews-desktop-layout-v1.js','glueful-interviews-authoritative-v1.js'
  ])
 };
 return !!skip[name]?.has(file);
}
async function loadGroup(name){if(loaded[name])return;if(loading[name])return loading[name];const files=GROUPS[name];if(!files)return;loading[name]=(async()=>{for(const src of files){if(mobileSkip(name,src))continue;await yieldToBrowser();try{await loadScript(src)}catch(error){console.error('[Glueful] Feature load failed:',name,src,error)}}await loadDeviceStyles();loaded[name]=true;const v=initialViewForGroup(name);if(v&&isActive(v))window.dispatchEvent(new CustomEvent('glueful-initial-view-ready',{detail:{group:name,view:v}}))})();return loading[name]}
function scheduleGroup(name){if(loaded[name]||loading[name]||scheduled[name])return;scheduled[name]=true;const run=()=>{scheduled[name]=false;void loadGroup(name)};if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>setTimeout(run,0));else setTimeout(run,0)}
function sync(){if(isActive('view-dashboard'))scheduleGroup('dashboard');if(isActive('view-applications'))scheduleGroup('applications');if(isActive('view-interviews'))scheduleGroup('interviews');if(isActive('view-jobs')||document.getElementById('jobs-view')?.closest('.active'))scheduleGroup('jobs');if(isActive('view-resumes'))scheduleGroup('resume');if(isActive('view-gmail'))scheduleGroup('gmail');const orbit=document.getElementById('glueful-orbit-v2-root');if(orbit&&(orbit.classList.contains('open')||orbit.style.display==='block'))scheduleGroup('orbit')}
window.gluefulLoadFeature=loadGroup;window.gluefulFeatureLoader={sync,loaded,groups:Object.keys(GROUPS),buildId:BUILD_ID};
function boot(){scheduleGroup('orbit');scheduleGroup('gmail');void loadScript('./glueful-reference-design-v1.js?v=2').catch(()=>{});void loadScript('./glueful-global-shell-standard-v1.js?v=1').catch(()=>{});sync();if(!document.body)return;new MutationObserver(m=>{for(const x of m){if(x.type==='childList'||x.type==='attributes'&&x.attributeName==='class'){sync();break}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();