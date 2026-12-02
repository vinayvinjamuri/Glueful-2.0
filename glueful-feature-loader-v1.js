/* Glueful — Feature Loader V16
 * Shared business features are loaded by route.
 * Device-only presentation features are loaded only for the matching viewport.
 */
(function(){
'use strict';
if(window.__GLUEFUL_FEATURE_LOADER_V1__)return;
window.__GLUEFUL_FEATURE_LOADER_V1__=true;
const BUILD_ID=window.__GLUEFUL_BUILD_ID__||'20261202-device-isolation-v1';
const GROUPS={
 dashboard:['./glueful-dashboard-startup-part1-v1.js','./glueful-dashboard-startup-part2-v1.js'],
 applications:['./glueful-profile-instant-open-v1.js','./glueful-dashboard-hamburger-v2.js','./glueful-applications-clean-v6.js?v=2','./glueful-applications-list-scroll-v1.js?v=2','./glueful-applications-responsive-v1.js?v=1','./glueful-applications-insights-actions-v1.js?v=1'],
 interviews:['./glueful-profile-instant-open-v1.js','./glueful-dashboard-hamburger-v2.js','./glueful-interviews-desktop-layout-v1.js?v=1','./glueful-interviews-authoritative-v1.js?v=6'],
 jobs:['./glueful-jobs-auth-bootstrap-v1.js','./glueful-jobs-discover-v15-authoritative.js','./glueful-jobs-relevance-v1.js','./glueful-jobs-resume-action-v1.js','./glueful-jobs-logo-patch-v1.js','./glueful-jobs-smooth-logos-v1.js','./glueful-jobs-feed-recovery-v2.js','./glueful-jobs-official-link-guard-v1.js','./glueful-jobs-logo-recovery-v1.js','./glueful-jobs-logo-recovery-v2.js','./glueful-jobs-logo-recovery-v3.js','./glueful-jobs-brandfetch-final-v1.js','./glueful-jobs-page-scroll-fix-v4.js','./glueful-reference-design-v1.js?v=2'],
 orbit:['./glueful-orbit-bootstrap-v1.js','./glueful-orbit-v2.js','./glueful-orbit-ui-v3.js','./glueful-orbit-ui-v16.js','./glueful-orbit-ui-v17.js','./glueful-orbit-ai-bridge-v1.js','./glueful-orbit-career-engine-v1.js','./glueful-orbit-navigation-v1.js','./glueful-orbit-stability-v1.js','./glueful-orbit-chat-layout-v1.js','./glueful-orbit-ime-final-v1.js'],
 resume:['./glueful-resume-studio-v4.js?v=1'],
 gmail:['./glueful-gmail-loader-v1.js']
};
const DEVICE_GROUPS={
 mobile:{jobs:['./glueful-jobs-mobile-card-polish-v1.js']},
 tablet:{applications:['./glueful-applications-tablet-final-v1.js?v=1']}
};
const loaded=Object.create(null),loading=Object.create(null),scheduled=Object.create(null);
const deviceLoaded=Object.create(null),deviceLoading=Object.create(null);
function fresh(src){const sep=src.indexOf('?')>=0?'&':'?';return src+sep+'glueful_build='+encodeURIComponent(BUILD_ID)}
function loadScript(src){return new Promise((resolve,reject)=>{const existing=document.querySelector('script[data-glueful-feature-src="'+src+'"]');if(existing){resolve();return}const script=document.createElement('script');script.src=fresh(src);script.async=false;script.dataset.gluefulFeatureSrc=src;script.onload=resolve;script.onerror=()=>reject(new Error('Failed to load '+src));document.body.appendChild(script)})}
function initialViewForGroup(name){return{dashboard:'view-dashboard',applications:'view-applications',interviews:'view-interviews',jobs:'view-jobs',resume:'view-resumes',gmail:'view-gmail'}[name]||null}
function isActive(id){const e=document.getElementById(id);return!!e&&(e.classList.contains('active')||e.style.display==='block'||e.classList.contains('glueful-single-view-visible'))}
function currentDevice(){const width=window.innerWidth||document.documentElement.clientWidth||0;return width<=767?'mobile':width<=1279?'tablet':'desktop'}
function setDeviceMarker(){document.documentElement.dataset.gluefulDevice=currentDevice()}
async function loadDeviceStyles(){
 const styles=[
  {href:'./styles/mobile.css',media:'(max-width:767px)'},
  {href:'./styles/tablet.css',media:'(min-width:768px) and (max-width:1279px)'},
  {href:'./styles/desktop.css',media:'(min-width:1280px)'}
 ];
 for(const item of styles){
  const key='glueful-device-style-'+item.href.split('/').pop();
  if(document.getElementById(key))continue;
  const link=document.createElement('link');link.id=key;link.rel='stylesheet';
  link.href=item.href+'?glueful_build='+encodeURIComponent(BUILD_ID);link.media=item.media;
  (document.head||document.documentElement).appendChild(link);
 }
}
async function loadDeviceGroup(device,route){
 const files=DEVICE_GROUPS[device]?.[route];if(!files?.length)return;
 const key=device+':'+route;if(deviceLoaded[key])return;
 if(deviceLoading[key])return deviceLoading[key];
 deviceLoading[key]=(async()=>{
  await Promise.all(files.map(async src=>{try{await loadScript(src)}catch(error){console.error('[Glueful] Device feature load failed:',key,src,error)}}));
  deviceLoaded[key]=true;
 })();
 return deviceLoading[key];
}
async function loadGroup(name){
 if(loaded[name])return;
 if(loading[name])return loading[name];
 const files=GROUPS[name];if(!files)return;
 loading[name]=(async()=>{
  await Promise.all(files.map(async src=>{try{await loadScript(src)}catch(error){console.error('[Glueful] Feature load failed:',name,src,error)}}));
  await loadDeviceGroup(currentDevice(),name);
  loaded[name]=true;
  const v=initialViewForGroup(name);if(v&&isActive(v))window.dispatchEvent(new CustomEvent('glueful-initial-view-ready',{detail:{group:name,view:v}}));
 })();
 return loading[name];
}
function scheduleGroup(name){if(loaded[name]||loading[name]||scheduled[name])return;scheduled[name]=true;const run=()=>{scheduled[name]=false;void loadGroup(name)};if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>setTimeout(run,0));else setTimeout(run,0)}
function sync(){
 setDeviceMarker();
 if(isActive('view-dashboard'))scheduleGroup('dashboard');
 if(isActive('view-applications')){scheduleGroup('applications');void loadDeviceGroup(currentDevice(),'applications');}
 if(isActive('view-interviews'))scheduleGroup('interviews');
 if(isActive('view-jobs')||document.getElementById('jobs-view')?.closest('.active')){scheduleGroup('jobs');void loadDeviceGroup(currentDevice(),'jobs');}
 if(isActive('view-resumes'))scheduleGroup('resume');
 if(isActive('view-gmail'))scheduleGroup('gmail');
 const orbit=document.getElementById('glueful-orbit-v2-root');if(orbit&&(orbit.classList.contains('open')||orbit.style.display==='block'))scheduleGroup('orbit');
}
window.gluefulLoadFeature=loadGroup;
window.gluefulFeatureLoader={sync,loaded,deviceLoaded,groups:Object.keys(GROUPS),deviceGroups:Object.keys(DEVICE_GROUPS),buildId:BUILD_ID};
function boot(){
 setDeviceMarker();
 void loadDeviceStyles();
 if(window.matchMedia('(min-width:1101px)').matches)void loadScript('./glueful-global-shell-standard-v1.js?v=1').catch(()=>{});
 sync();
 if(!document.body)return;
 new MutationObserver(m=>{for(const x of m){if(x.type==='childList'||x.type==='attributes'&&x.attributeName==='class'){sync();break}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',sync,{passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();