/* Glueful dashboard startup bundle part 2. Preserve source order. */

/* glueful-dashboard-reference-step7-v1.js */
/* Glueful Dashboard Reference Step 7
 * Rebuilds only the dashboard Needs Attention and Application Pipeline surfaces
 * from the existing applications data. Existing application/interview behavior
 * and the actual Interviews page remain untouched.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP7_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP7_V1__=true;

  const STYLE_ID='glueful-dashboard-reference-step7-v1-style';
  const HOST_ID='glueful-dashboard-attention-v1';

  function active(){const d=document.getElementById('view-dashboard');return !!d&&(d.classList.contains('active')||d.style.display==='block');}
  function pick(row,names){for(const n of names){if(row&&row[n]!=null&&String(row[n]).trim()!=='')return row[n]}return ''}
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
  function date(v){if(!v)return '—';const d=new Date(v);return Number.isNaN(d.getTime())?String(v):d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}
  function norm(v){return String(v||'').trim().toLowerCase()}
  function install(){
    if(document.getElementById(STYLE_ID))return;
    const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
      body.glueful-apple-dashboard #${HOST_ID}{display:grid!important;grid-template-columns:minmax(0,1.55fr) minmax(300px,.7fr)!important;gap:14px!important;margin:0 0 18px!important}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention,body.glueful-apple-dashboard #${HOST_ID} .gf-search-health{min-width:0;background:#fff;border:1px solid #e5e5ea;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.045);box-sizing:border-box}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention{padding:18px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-kicker{color:#6e6e73;font:600 11px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.01em;margin-bottom:7px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-heading{color:#1d1d1f;font:700 18px/1.2 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.025em;margin:0 0 5px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-copy{color:#6e6e73;font:500 11px/1.4 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;margin:0}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention-list{display:grid;gap:6px;margin-top:13px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention-row{display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:9px;padding:8px 9px;border:1px solid #f0f0f2;border-radius:12px;background:#fff}
      body.glueful-apple-dashboard #${HOST_ID} .gf-company-mark{width:28px;height:28px;border-radius:8px;background:#f2f2f7;display:grid;place-items:center;color:#1d1d1f;font:700 11px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      body.glueful-apple-dashboard #${HOST_ID} .gf-company{font:700 11px/1.2 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1d1d1f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      body.glueful-apple-dashboard #${HOST_ID} .gf-role{font:500 10px/1.2 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention-action{text-align:right;font:600 9px/1.25 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#0071e3;max-width:105px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-attention-action small{display:block;color:#6e6e73;font-weight:500;margin-top:2px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-empty{padding:18px 0;color:#6e6e73;font-size:11px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-search-health{padding:18px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-pipeline-top{display:flex;align-items:center;gap:15px;margin:5px 0 12px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-donut{width:92px;height:92px;flex:0 0 92px;border-radius:50%;display:grid;place-items:center;position:relative;background:conic-gradient(#5b8def 0deg 90deg,#6bcbad 90deg 180deg,#9b8afb 180deg 270deg,#e85b68 270deg 360deg)}
      body.glueful-apple-dashboard #${HOST_ID} .gf-donut:after{content:"";position:absolute;inset:14px;border-radius:50%;background:#fff}
      body.glueful-apple-dashboard #${HOST_ID} .gf-donut-center{position:relative;z-index:1;text-align:center;color:#1d1d1f;font:700 20px/1 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      body.glueful-apple-dashboard #${HOST_ID} .gf-donut-center small{display:block;color:#6e6e73;font:500 8px/1.2 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;margin-top:3px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-pipeline-total{font:700 28px/1 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1d1d1f;letter-spacing:-.04em}
      body.glueful-apple-dashboard #${HOST_ID} .gf-pipeline-sub{font:500 10px/1.35 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73;margin-top:5px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-legend{display:grid;gap:6px;margin-top:6px}
      body.glueful-apple-dashboard #${HOST_ID} .gf-legend-row{display:grid;grid-template-columns:8px 1fr auto;gap:7px;align-items:center;font:500 10px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73}
      body.glueful-apple-dashboard #${HOST_ID} .gf-dot{width:8px;height:8px;border-radius:50%}.gf-dot.applied{background:#5b8def}.gf-dot.screening{background:#9b8afb}.gf-dot.interview{background:#6bcbad}.gf-dot.offer{background:#2f9e71}.gf-dot.rejected{background:#e85b68}
      body.glueful-apple-dashboard #${HOST_ID} .gf-legend-row b{color:#1d1d1f;font-weight:700}
      @media(max-width:1100px){body.glueful-apple-dashboard #${HOST_ID}{grid-template-columns:1fr 1fr!important}}
      @media(max-width:700px){body.glueful-apple-dashboard #${HOST_ID}{grid-template-columns:1fr!important;gap:9px!important}body.glueful-apple-dashboard #${HOST_ID} .gf-attention,body.glueful-apple-dashboard #${HOST_ID} .gf-search-health{padding:15px;border-radius:16px}body.glueful-apple-dashboard #${HOST_ID} .gf-attention-row{grid-template-columns:26px minmax(0,1fr) auto;padding:7px}body.glueful-apple-dashboard #${HOST_ID} .gf-company-mark{width:26px;height:26px}}
    `;document.head.appendChild(s);
  }
  async function fetchRows(){
    try{const sb=window.supabaseClient;if(!sb?.auth)return [];const session=await sb.auth.getSession();if(!session?.data?.session?.user)return [];const r=await sb.from('applications').select('*');return r.error||!Array.isArray(r.data)?[]:r.data}catch(_){return []}
  }
  function render(rows){
    const d=document.getElementById('view-dashboard');if(!d||!active())return;
    let host=d.querySelector('#'+HOST_ID);if(!host)return;
    const activeRows=rows.filter(r=>['applied','screening','assessment','interview'].includes(norm(pick(r,['status','application_status','applicationStatus']))));
    activeRows.sort((a,b)=>{const na=pick(a,['next_action','nextAction'])?0:1;const nb=pick(b,['next_action','nextAction'])?0:1;if(na!==nb)return na-nb;return (new Date(pick(b,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0)-(new Date(pick(a,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0)});
    const attention=activeRows.slice(0,4);
    const counts={applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};rows.forEach(r=>{const s=norm(pick(r,['status','application_status','applicationStatus']));if(Object.prototype.hasOwnProperty.call(counts,s))counts[s]++});
    const total=rows.length;
    const colors=['#5b8def','#9b8afb','#e3a63f','#6bcbad','#2f9e71','#e85b68'];
    const vals=[counts.applied,counts.screening,counts.assessment,counts.interview,counts.offer,counts.rejected];
    let cursor=0;const stops=[];vals.forEach((v,i)=>{const deg=total?(v/total)*360:0;stops.push(`${colors[i]} ${cursor}deg ${cursor+deg}deg`);cursor+=deg});
    const bg=total?`conic-gradient(${stops.join(',')})`:'#e5e5ea';
    host.innerHTML=`
      <section class="gf-attention">
        <div class="gf-kicker">NEEDS ATTENTION</div>
        <h2 class="gf-heading">${attention.length?`${attention.length} applications need your attention`:'Your pipeline is up to date'}</h2>
        <p class="gf-copy">Focus on the applications that need your next action.</p>
        <div class="gf-attention-list">${attention.length?attention.map(r=>{const company=pick(r,['company','company_name','companyName'])||'Unknown company';const role=pick(r,['job_title','jobTitle','role','position'])||'—';const status=pick(r,['status','application_status','applicationStatus'])||'';const next=pick(r,['next_action','nextAction'])||({interview:'Prepare for interview',assessment:'Complete assessment',screening:'Follow up',applied:'Follow up'}[norm(status)]||'Review application');const applied=pick(r,['applied_date','appliedDate','created_at','createdAt']);return `<div class="gf-attention-row"><div class="gf-company-mark">${esc(company.slice(0,1).toUpperCase())}</div><div><div class="gf-company">${esc(company)}</div><div class="gf-role">${esc(role)} · ${esc(status)}</div></div><div class="gf-attention-action">${esc(next)}<small>${esc(date(applied))}</small></div></div>`}).join(''):'<div class="gf-empty">No applications currently require attention.</div>'}</div>
      </section>
      <section class="gf-search-health">
        <div class="gf-kicker">APPLICATION PIPELINE</div>
        <div class="gf-pipeline-top"><div class="gf-donut" style="background:${bg}"><div class="gf-donut-center">${total}<small>Total</small></div></div><div><div class="gf-pipeline-total">${total}</div><div class="gf-pipeline-sub">Applications in your pipeline</div></div></div>
        <div class="gf-legend">
          <div class="gf-legend-row"><i class="gf-dot applied"></i><span>Applied</span><b>${counts.applied}</b></div>
          <div class="gf-legend-row"><i class="gf-dot screening"></i><span>Screening</span><b>${counts.screening}</b></div>
          <div class="gf-legend-row"><i class="gf-dot interview"></i><span>Interview</span><b>${counts.interview}</b></div>
          <div class="gf-legend-row"><i class="gf-dot offer"></i><span>Offer</span><b>${counts.offer}</b></div>
          <div class="gf-legend-row"><i class="gf-dot rejected"></i><span>Rejected</span><b>${counts.rejected}</b></div>
        </div>
      </section>`;
  }
  async function sync(){install();if(!active())return;const rows=await fetchRows();if(active())render(rows)}
  function start(){install();setTimeout(sync,350);document.addEventListener('click',()=>setTimeout(sync,500),true)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* glueful-dashboard-reference-step8-v1.js */
/* Glueful Dashboard Reference Step 8 — Needs Attention polish
 * Visual/data presentation only. Uses existing application data and navigation.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP8_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP8_V1__=true;
  const STYLE_ID='glueful-dashboard-reference-step8-style';
  const HOST_ID='glueful-dashboard-attention-v1';
  function active(){const d=document.getElementById('view-dashboard');return !!d&&(d.classList.contains('active')||d.style.display==='block');}
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function pick(row,names){for(const n of names)if(row&&row[n]!=null&&String(row[n]).trim()!=='')return row[n];return '';}
  function date(v){if(!v)return '';const d=new Date(v);if(Number.isNaN(d.getTime()))return String(v);return d.toLocaleDateString(undefined,{month:'short',day:'numeric'});}
  function logo(row,company){return pick(row,['logo_url','logoUrl','company_logo_url','companyLogoUrl','company_logo','companyLogo','logo'])||'';}
  function install(){if(document.getElementById(STYLE_ID))return;const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention{padding:18px!important}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention .gf-copy{margin-bottom:10px!important}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-list{display:grid;gap:6px}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-row{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:10px;min-height:46px;padding:7px 9px;border:1px solid #ececf0;border-radius:12px;background:#fff;box-sizing:border-box}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-logo{width:28px;height:28px;border-radius:9px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#f2f2f7;color:#1d1d1f;font:700 11px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-logo img{width:100%;height:100%;object-fit:contain;background:#fff}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-company{font:700 11px/1.2 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1d1d1f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-meta{margin-top:2px;font:500 9px/1.25 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-action{display:flex;flex-direction:column;align-items:flex-end;gap:2px}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-action button{border:0;background:transparent;color:#0071e3;font:700 9px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer;padding:3px}
    body.glueful-apple-dashboard #${HOST_ID} .gf-attention-date{font:500 8px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73}
    @media(max-width:700px){body.glueful-apple-dashboard #${HOST_ID} .gf-attention{padding:15px!important}.gf-attention-row{grid-template-columns:30px minmax(0,1fr) auto!important;min-height:43px!important;padding:6px 7px!important}}
  `;document.head.appendChild(s);}
  async function fetchRows(){try{const sb=window.supabaseClient;if(!sb?.auth)return[];const session=await sb.auth.getSession();if(!session?.data?.session?.user)return[];const r=await sb.from('applications').select('*');if(r.error||!Array.isArray(r.data))return[];return r.data.filter(x=>{const st=String(pick(x,['status','application_status','applicationStatus'])).toLowerCase();return ['applied','screening','assessment','interview'].includes(st)}).sort((a,b)=>{const da=new Date(pick(a,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0;const db=new Date(pick(b,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0;return db-da}).slice(0,4);}catch(_){return[]}}
  function render(rows){const d=document.getElementById('view-dashboard');if(!d||!active())return;const host=d.querySelector('#'+HOST_ID);if(!host)return;const box=host.querySelector('.gf-attention');if(!box)return;const old=box.querySelector('.gf-attention-list');if(old)old.remove();const list=document.createElement('div');list.className='gf-attention-list';if(!rows.length){list.innerHTML='<div class="gf-copy">No applications currently need attention.</div>';box.appendChild(list);return;}list.innerHTML=rows.map(row=>{const company=pick(row,['company','company_name','companyName'])||'Unknown company';const role=pick(row,['job_title','jobTitle','role','position'])||'Application';const st=pick(row,['status','application_status','applicationStatus'])||'Applied';const next=pick(row,['next_action','nextAction'])||'Follow up';const when=date(pick(row,['applied_date','appliedDate','created_at','createdAt']));const src=logo(row,company);const media=src?`<img src="${esc(src)}" alt="" loading="lazy" onerror="this.style.display='none'">`:esc(company.trim().charAt(0).toUpperCase()||'?');return `<div class="gf-attention-row"><div class="gf-attention-logo">${media}</div><div><div class="gf-attention-company">${esc(company)}</div><div class="gf-attention-meta">${esc(role)} · ${esc(st)}</div></div><div class="gf-attention-action"><button type="button" data-gf-company="${esc(company)}">${esc(next)}</button><span class="gf-attention-date">${esc(when)}</span></div></div>`;}).join('');box.appendChild(list);list.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{const c=btn.getAttribute('data-gf-company');const d=document.getElementById('view-dashboard');const row=Array.from(d.querySelectorAll('.gf-ra-company')).find(x=>(x.textContent||'').trim()===c);if(row){row.scrollIntoView({behavior:'smooth',block:'center'});return;}if(typeof window.drawerNavigate==='function')window.drawerNavigate('applications');}));}
  async function sync(){install();if(!active())return;const rows=await fetchRows();if(active())render(rows);}
  function start(){install();sync();document.addEventListener('click',()=>setTimeout(sync,500),true);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* glueful-dashboard-reference-step9-v1.js */
/* Glueful Dashboard Reference Step 9 — responsive sidebar polish
 * Presentation only. Keeps existing navigation handlers and mobile bottom-nav behavior.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP9_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP9_V1__=true;
  const STYLE_ID='glueful-dashboard-reference-step9-style';
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style'); s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar,
        body.glueful-apple-dashboard #glueful-drawer{
          width:230px!important;min-width:230px!important;max-width:230px!important;
          padding-left:14px!important;padding-right:14px!important;
        }
        body.glueful-apple-dashboard .sidebar .drawer-close,
        body.glueful-apple-dashboard .sidebar .close,
        body.glueful-apple-dashboard .side-nav .drawer-close,
        body.glueful-apple-dashboard .side-nav .close,
        body.glueful-apple-dashboard .app-sidebar .drawer-close,
        body.glueful-apple-dashboard .app-sidebar .close,
        body.glueful-apple-dashboard #glueful-drawer .drawer-close,
        body.glueful-apple-dashboard #glueful-drawer .close{
          display:none!important;
        }
        body.glueful-apple-dashboard #view-dashboard,
        body.glueful-apple-dashboard #view-jobs,
        body.glueful-apple-dashboard #view-applications,
        body.glueful-apple-dashboard #view-interviews,
        body.glueful-apple-dashboard #view-profile,
        body.glueful-apple-dashboard #view-saved-jobs,
        body.glueful-apple-dashboard #view-settings{
          width:min(1240px,calc(100vw - 242px))!important;
          margin-left:218px!important;margin-right:24px!important;
        }
      }
      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar,
        body.glueful-apple-dashboard #glueful-drawer{
          width:230px!important;max-width:230px!important;
          padding-left:12px!important;padding-right:12px!important;
        }
      }
      body.glueful-apple-dashboard .sidebar,
      body.glueful-apple-dashboard .side-nav,
      body.glueful-apple-dashboard .app-sidebar,
      body.glueful-apple-dashboard #glueful-drawer{box-sizing:border-box!important;}
      body.glueful-apple-dashboard .sidebar a,
      body.glueful-apple-dashboard .side-nav a,
      body.glueful-apple-dashboard .app-sidebar a,
      body.glueful-apple-dashboard #glueful-drawer a{
        min-height:42px!important;padding-top:7px!important;padding-bottom:7px!important;
      }
      body.glueful-apple-dashboard .sidebar .nav-item,
      body.glueful-apple-dashboard .side-nav .nav-item,
      body.glueful-apple-dashboard .app-sidebar .nav-item,
      body.glueful-apple-dashboard #glueful-drawer .nav-item{margin-bottom:2px!important;}
      @media(max-width:700px){
        body.glueful-apple-dashboard .sidebar a,
        body.glueful-apple-dashboard .side-nav a,
        body.glueful-apple-dashboard .app-sidebar a,
        body.glueful-apple-dashboard #glueful-drawer a{min-height:40px!important;}
      }
    `;
    document.head.appendChild(s);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();


/* glueful-dashboard-reference-step10-v1.js */
/* Glueful Dashboard Reference Step 10 — responsive dashboard composition
 * Presentation only. Keeps existing dashboard data, navigation and handlers intact.
 * Desktop/tablet/mobile use the same reference design language with adaptive layout.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP10_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP10_V1__=true;
  const STYLE_ID='glueful-dashboard-reference-step10-v1-style';
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style'); s.id=STYLE_ID;
    s.textContent=`
      /* Shared dashboard rhythm. */
      body.glueful-apple-dashboard #view-dashboard{
        box-sizing:border-box!important;
      }
      body.glueful-apple-dashboard #view-dashboard .view-header{
        margin-bottom:18px!important;
      }
      body.glueful-apple-dashboard #view-dashboard .view-title{
        letter-spacing:-.035em!important;
      }

      /* Tablet: preserve the drawer, but let the content breathe. */
      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard #view-dashboard{
          width:calc(100vw - 252px)!important;
          max-width:none!important;
          margin-left:236px!important;
          margin-right:16px!important;
          padding-left:0!important;
          padding-right:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${'glueful-reference-stats-v1'}{
          grid-template-columns:repeat(3,minmax(0,1fr))!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          grid-template-columns:minmax(0,1.7fr) minmax(240px,1fr)!important;
        }
      }

      /* Mobile: reference-style compact dashboard. */
      @media(max-width:700px){
        body.glueful-apple-dashboard #view-dashboard{
          width:100%!important;
          max-width:none!important;
          margin:0!important;
          padding:16px 14px 88px!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header{
          margin:0 0 14px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title,
        body.glueful-apple-dashboard #view-dashboard h1{
          font-size:27px!important;
          line-height:1.08!important;
          letter-spacing:-.04em!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          font-size:12px!important;
          margin-top:5px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          grid-template-columns:repeat(2,minmax(0,1fr))!important;
          gap:9px!important;
          margin-bottom:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-card{
          min-height:92px!important;
          padding:12px!important;
          border-radius:15px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-value{
          font-size:25px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          display:grid!important;
          grid-template-columns:1fr!important;
          gap:10px!important;
          margin-bottom:14px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 > *{
          min-width:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard #${'glueful-dashboard-recent-applications-v1'}{
          margin-top:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #${'glueful-dashboard-recent-applications-v1'} .gf-ra-card{
          border-radius:15px!important;
        }
      }
    `;
    document.head.appendChild(s);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();


/* glueful-dashboard-mobile-reference-v1.js */
/* Glueful Dashboard Mobile Reference V1
 * Presentation/data synchronization only. Keeps existing mobile navigation and
 * all application behavior intact. Mobile uses the same dashboard data model
 * and reference surfaces as desktop.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_MOBILE_REFERENCE_V1__) return;
  window.__GLUEFUL_DASHBOARD_MOBILE_REFERENCE_V1__=true;

  const STYLE_ID='glueful-dashboard-mobile-reference-v1-style';
  const MOBILE_MAX=800;

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }
  function pick(row,names){for(const n of names){if(row&&row[n]!=null&&String(row[n]).trim()!=='')return row[n]}return ''}
  function norm(v){return String(v||'').trim().toLowerCase()}
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
  function date(v){if(!v)return '—';const d=new Date(v);return Number.isNaN(d.getTime())?String(v):d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}

  function install(){
    if(document.getElementById(STYLE_ID))return;
    const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
      @media(max-width:800px){
        body.glueful-apple-dashboard{background:#f5f5f7!important;color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard{background:#f5f5f7!important;color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard .view-header{position:relative!important;padding:4px 0 14px!important;margin:0!important;min-height:82px!important;box-sizing:border-box!important}
        body.glueful-apple-dashboard #view-dashboard .view-header .view-title{color:#1d1d1f!important;margin-left:82px!important;max-width:calc(100% - 175px)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
        body.glueful-apple-dashboard #view-dashboard .view-header .view-subtitle{color:#6e6e73!important;margin-left:82px!important;max-width:calc(100% - 175px)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card{background:#fff!important;color:#1d1d1f!important;border:1px solid #e5e5ea!important;box-shadow:0 8px 24px rgba(0,0,0,.045)!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-label{color:#6e6e73!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-value{color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-meta{color:#6e6e73!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card.gf-rejected .stat-value{color:#e5484d!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;margin:0 0 12px!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-card{min-height:92px!important;padding:12px!important;border-radius:15px!important;background:#fff!important;color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-label{color:#3a3a3c!important;font-size:11px!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-value{color:#1d1d1f!important;font-size:25px!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-meta{color:#6e6e73!important;font-size:10px!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{display:grid!important;grid-template-columns:1fr!important;gap:9px!important;margin:0 0 12px!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1>*{min-width:0!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1{display:block!important;color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-title{color:#1d1d1f!important}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-card{background:#fff!important;color:#1d1d1f!important}
      }
    `;document.head.appendChild(s);
  }

  async function fetchRows(){
    try{const sb=window.supabaseClient;if(!sb?.auth)return [];const session=await sb.auth.getSession();if(!session?.data?.session?.user)return [];const r=await sb.from('applications').select('*');return r.error||!Array.isArray(r.data)?[]:r.data}catch(_){return []}
  }

  function counts(rows){
    const c={applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};
    rows.forEach(r=>{const s=norm(pick(r,['status','application_status','applicationStatus']));if(Object.prototype.hasOwnProperty.call(c,s))c[s]++});
    return c;
  }

  function syncStats(d,c){
    const host=d.querySelector('#glueful-reference-stats-v1');if(!host)return;
    const cards=Array.from(host.querySelectorAll('.gf-ref-card')).slice(0,5);if(cards.length<5)return;
    const total=c.applied+c.screening+c.assessment+c.interview+c.offer+c.rejected;
    const values=[['Total Applications',total,'All applications in your dashboard'],['Active',c.applied+c.screening+c.assessment,'Applied, screening + assessment'],['Interviews',c.interview,'Interview stage'],['Offers',c.offer,'Offers received'],['Rejections',c.rejected,'Rejected applications']];
    cards.forEach((card,i)=>{const label=card.querySelector('.gf-ref-label');const value=card.querySelector('.gf-ref-value');const meta=card.querySelector('.gf-ref-meta');if(label)label.textContent=values[i][0];if(value)value.textContent=String(values[i][1]);if(meta)meta.textContent=values[i][2]});
  }

  function hideLegacy(d){
    const old=d.querySelector('.stat-grid,.stats-grid');if(old)old.style.setProperty('display','none','important');
    const interviews=d.querySelector('#dashboard-interviews');if(interviews)interviews.style.setProperty('display','none','important');
    d.querySelectorAll('.section-title').forEach(el=>{if(/upcoming\s+interviews/i.test((el.textContent||'').trim()))el.style.setProperty('display','none','important')});
  }

  function syncAttention(d,rows){
    const host=d.querySelector('#glueful-dashboard-attention-v1');if(!host)return;
    const c=counts(rows),activeRows=rows.filter(r=>['applied','screening','assessment','interview'].includes(norm(pick(r,['status','application_status','applicationStatus']))));
    activeRows.sort((a,b)=>(new Date(pick(b,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0)-(new Date(pick(a,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0));
    const attention=activeRows.slice(0,4),total=rows.length,vals=[c.applied,c.screening,c.assessment,c.interview,c.offer,c.rejected],colors=['#5b8def','#9b8afb','#e3a63f','#6bcbad','#2f9e71','#e85b68'];let cursor=0,stops=[];vals.forEach((v,i)=>{const deg=total?(v/total)*360:0;stops.push(`${colors[i]} ${cursor}deg ${cursor+deg}deg`);cursor+=deg});const bg=total?`conic-gradient(${stops.join(',')})`:'#e5e5ea';
    host.innerHTML=`<section class="gf-attention"><div class="gf-kicker">NEEDS ATTENTION</div><h2 class="gf-heading">${attention.length?`${attention.length} applications need your attention`:'Your pipeline is up to date'}</h2><p class="gf-copy">Focus on the applications that need your next action.</p><div class="gf-attention-list">${attention.map(r=>{const company=pick(r,['company','company_name','companyName'])||'Unknown company';const role=pick(r,['job_title','jobTitle','role','position'])||'—';const status=pick(r,['status','application_status','applicationStatus'])||'';const next=pick(r,['next_action','nextAction'])||({interview:'Prepare for interview',assessment:'Complete assessment',screening:'Follow up',applied:'Follow up'}[norm(status)]||'Review application');return `<div class="gf-attention-row"><div class="gf-company-mark">${esc(company.slice(0,1).toUpperCase())}</div><div><div class="gf-company">${esc(company)}</div><div class="gf-role">${esc(role)} · ${esc(status)}</div></div><div class="gf-attention-action">${esc(next)}<small>${esc(date(pick(r,['applied_date','appliedDate','created_at','createdAt'])))}</small></div></div>`}).join('')||'<div class="gf-empty">No applications currently require attention.</div>'}</div></section><section class="gf-search-health"><div class="gf-kicker">APPLICATION PIPELINE</div><div class="gf-pipeline-top"><div class="gf-donut" style="background:${bg}"><div class="gf-donut-center">${total}<small>Total</small></div></div><div><div class="gf-pipeline-total">${total}</div><div class="gf-pipeline-sub">Applications in your pipeline</div></div></div><div class="gf-legend"><div class="gf-legend-row"><i class="gf-dot applied"></i><span>Applied</span><b>${c.applied}</b></div><div class="gf-legend-row"><i class="gf-dot screening"></i><span>Screening</span><b>${c.screening}</b></div><div class="gf-legend-row"><i class="gf-dot interview"></i><span>Interview</span><b>${c.interview}</b></div><div class="gf-legend-row"><i class="gf-dot offer"></i><span>Offer</span><b>${c.offer}</b></div><div class="gf-legend-row"><i class="gf-dot rejected"></i><span>Rejected</span><b>${c.rejected}</b></div></div></section>`;
  }

  async function sync(){
    if(window.innerWidth>MOBILE_MAX||!active())return;
    const d=document.getElementById('view-dashboard');if(!d)return;
    document.body.classList.add('glueful-apple-dashboard');hideLegacy(d);
    const rows=await fetchRows();if(!active()||window.innerWidth>MOBILE_MAX)return;
    syncStats(d,counts(rows));syncAttention(d,rows);hideLegacy(d);
  }

  function start(){install();setTimeout(sync,700);window.addEventListener('resize',()=>setTimeout(sync,200),{passive:true});document.addEventListener('click',()=>setTimeout(sync,700),true)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* glueful-dashboard-mobile-header-polish-v1.js */
/* Glueful Dashboard Mobile Header Polish V1
 * Presentation only. Keeps dashboard behavior and navigation unchanged.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_MOBILE_HEADER_POLISH_V1__) return;
  window.__GLUEFUL_DASHBOARD_MOBILE_HEADER_POLISH_V1__=true;
  const STYLE_ID='glueful-dashboard-mobile-header-polish-v1-style';
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(max-width:800px){
        body.glueful-apple-dashboard #view-dashboard .view-header{
          display:flex!important;
          align-items:center!important;
          gap:10px!important;
          min-height:72px!important;
          padding:8px 0 14px!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header .view-title{
          flex:1 1 auto!important;
          min-width:0!important;
          max-width:none!important;
          margin-left:82px!important;
          margin-right:0!important;
          font-size:25px!important;
          line-height:1.08!important;
          letter-spacing:-.035em!important;
          white-space:nowrap!important;
          overflow:hidden!important;
          text-overflow:ellipsis!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header .view-subtitle{
          position:absolute!important;
          left:82px!important;
          right:145px!important;
          margin:30px 0 0!important;
          max-width:none!important;
          font-size:12px!important;
          line-height:1.2!important;
          white-space:nowrap!important;
          overflow:hidden!important;
          text-overflow:ellipsis!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header button,
        body.glueful-apple-dashboard #view-dashboard .view-header .primary-btn,
        body.glueful-apple-dashboard #view-dashboard .view-header .add-application,
        body.glueful-apple-dashboard #view-dashboard .view-header [class*="add-application"]{
          flex:0 0 auto!important;
          width:auto!important;
          min-width:140px!important;
          height:48px!important;
          padding:0 16px!important;
          border-radius:15px!important;
          font-size:15px!important;
          white-space:nowrap!important;
        }
      }
      @media(max-width:420px){
        body.glueful-apple-dashboard #view-dashboard .view-header .view-title{
          margin-left:78px!important;
          font-size:23px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header .view-subtitle{
          left:78px!important;
          right:132px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header button,
        body.glueful-apple-dashboard #view-dashboard .view-header .primary-btn,
        body.glueful-apple-dashboard #view-dashboard .view-header .add-application,
        body.glueful-apple-dashboard #view-dashboard .view-header [class*="add-application"]{
          min-width:126px!important;
          height:46px!important;
          padding:0 12px!important;
          font-size:14px!important;
          border-radius:14px!important;
        }
      }
    `;
    document.head.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();


/* glueful-dashboard-desktop-header-polish-v1.js */
/* Glueful Dashboard Desktop Header Polish V1
 * Presentation only. Fixes desktop header clipping and vertical rhythm.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_DESKTOP_HEADER_POLISH_V1__) return;
  window.__GLUEFUL_DASHBOARD_DESKTOP_HEADER_POLISH_V1__=true;
  const STYLE_ID='glueful-dashboard-desktop-header-polish-v1-style';
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
      @media(min-width:1101px){
        body.glueful-apple-dashboard #view-dashboard .view-header{
          display:flex!important;
          align-items:flex-start!important;
          justify-content:space-between!important;
          gap:24px!important;
          margin-top:0!important;
          margin-bottom:28px!important;
          min-height:82px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header > *:first-child{
          min-width:0!important;
          flex:1 1 auto!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header button,
        body.glueful-apple-dashboard #view-dashboard .view-header a{
          flex:0 0 auto!important;
          max-width:180px!important;
          margin-top:4px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title,
        body.glueful-apple-dashboard #view-dashboard h1{
          margin-top:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          margin-bottom:0!important;
        }
      }
      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard #view-dashboard .view-header{
          gap:16px!important;
          margin-bottom:22px!important;
        }
      }
    `;document.head.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* glueful-dashboard-desktop-spacing-v1.js */
/* Glueful — Dashboard Desktop Spacing V1
 * Authoritative desktop reference layout.
 * Presentation only; does not change dashboard data or navigation behavior.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_DESKTOP_SPACING_V1__)return;
  window.__GLUEFUL_DASHBOARD_DESKTOP_SPACING_V1__=true;

  const STYLE_ID='glueful-dashboard-desktop-spacing-v1-style';

  function install(){
    if(document.getElementById(STYLE_ID))return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        html,body{overflow-y:auto!important;overflow-x:hidden!important;}

        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar,
        body.glueful-apple-dashboard #glueful-drawer{
          width:230px!important;min-width:230px!important;max-width:230px!important;
          box-sizing:border-box!important;
        }

        body.glueful-apple-dashboard #view-dashboard{
          position:static!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;
          width:calc(100% - 294px)!important;max-width:1240px!important;
          margin-left:270px!important;margin-right:24px!important;margin-top:0!important;
          padding:32px 0 48px!important;box-sizing:border-box!important;
          overflow:visible!important;height:auto!important;min-height:0!important;max-height:none!important;
        }

        body.glueful-apple-dashboard #view-dashboard .view-header{
          position:relative!important;display:flex!important;align-items:flex-start!important;
          justify-content:space-between!important;gap:24px!important;width:100%!important;
          min-height:0!important;margin:0 0 24px!important;padding:0!important;box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title{margin:0 0 4px!important;}
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{margin:0!important;}

        /* Add Application belongs to the dashboard header, so it scrolls away with the header. */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions{
          position:absolute!important;top:0!important;right:0!important;
          width:160px!important;height:44px!important;margin:0!important;padding:0!important;
          z-index:10!important;display:flex!important;align-items:center!important;
          justify-content:flex-end!important;gap:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions .glueful-approved-application{
          width:160px!important;min-width:160px!important;max-width:160px!important;
          height:44px!important;min-height:44px!important;margin:0!important;padding:0 18px!important;
          border-radius:14px!important;box-sizing:border-box!important;white-space:nowrap!important;
        }

        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:0!important;
          width:100%!important;margin:0 0 24px!important;padding:0!important;background:#fff!important;
          border:1px solid #e5e5ea!important;border-radius:18px!important;overflow:hidden!important;box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .glueful-reference-stat-v1{
          min-width:0!important;min-height:150px!important;height:auto!important;padding:24px 24px!important;
          border:0!important;border-radius:0!important;box-shadow:none!important;background:#fff!important;
          display:flex!important;flex-direction:column!important;justify-content:flex-start!important;box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard .glueful-reference-stat-v1:not(:last-child){border-right:1px solid #e5e5ea!important;}
        body.glueful-apple-dashboard #view-dashboard .glueful-reference-stat-v1 .stat-label{margin:0!important;font-size:12px!important;line-height:1.3!important;font-weight:600!important;}
        body.glueful-apple-dashboard #view-dashboard .glueful-reference-stat-v1 .stat-value{margin:8px 0!important;font-size:30px!important;line-height:1.05!important;}
        body.glueful-apple-dashboard #view-dashboard .glueful-reference-stat-v1 .stat-meta{margin:0!important;font-size:11px!important;line-height:1.3!important;}

        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          display:grid!important;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)!important;gap:24px!important;
          width:100%!important;margin:0!important;align-items:stretch!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 > *{min-width:0!important;height:auto!important;min-height:0!important;box-sizing:border-box!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention,
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-search-health{
          min-height:0!important;padding:24px!important;border-radius:18px!important;box-shadow:0 10px 30px rgba(0,0,0,.045)!important;overflow:visible!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-kicker{margin:0 0 8px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-heading{margin:0 0 8px!important;font-size:18px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-copy{margin:0!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-list{margin:16px -24px -24px!important;display:grid!important;gap:0!important;border-top:1px solid #f0f0f2!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-row{display:grid!important;grid-template-columns:40px minmax(0,1fr) auto!important;gap:16px!important;padding:18px 24px!important;border:0!important;border-bottom:1px solid #f0f0f2!important;border-radius:0!important;background:#fff!important;box-sizing:border-box!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-company-mark{width:40px!important;height:40px!important;border-radius:10px!important;font-size:12px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-company{font-size:12px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-role{font-size:11px!important;margin-top:3px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-action{font-size:10px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-top{margin:20px 0 24px!important;gap:24px!important;align-items:center!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-donut{width:140px!important;height:140px!important;flex:0 0 140px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-donut:after{inset:14px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-legend{margin-top:0!important;gap:0!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-legend-row{min-height:32px!important;display:grid!important;grid-template-columns:8px 1fr auto!important;gap:10px!important;align-items:center!important;font-size:11px!important;}

        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1{margin:32px 0 32px!important;}
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-head{margin:0 0 10px!important;}
      }
    `;
    document.head.appendChild(s);
  }

  function relaxDashboardAncestors(){
    const dashboard=document.getElementById('view-dashboard');if(!dashboard)return;
    let node=dashboard.parentElement;
    while(node && node!==document.body && node!==document.documentElement){
      node.style.setProperty('overflow-y','visible','important');
      node.style.setProperty('overflow-x','visible','important');
      node.style.setProperty('height','auto','important');
      node.style.setProperty('max-height','none','important');
      node=node.parentElement;
    }
  }

  function sync(){
    install();
    const dashboard=document.getElementById('view-dashboard');
    const active=!!dashboard && (dashboard.classList.contains('active') || dashboard.style.display==='block');
    if(active)relaxDashboardAncestors();
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
})();


/* glueful-dashboard-reference-final-polish-v1.js */
/* Glueful — Dashboard Reference Final Polish V2
 * Presentation only. Expands the approved desktop dashboard composition.
 * Keeps dashboard data, navigation, and existing feature behavior unchanged.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_FINAL_POLISH_V2__)return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_FINAL_POLISH_V2__=true;

  const STYLE_ID='glueful-dashboard-reference-final-polish-v2-style';

  function install(){
    if(document.getElementById(STYLE_ID))return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        /* Keep the approved vertical position, but let the dashboard use the desktop width. */
        body.glueful-apple-dashboard #view-dashboard{
          transform:translate(-53px,-90px)!important;
          width:calc(100% - 254px)!important;
          max-width:none!important;
        }

        /* Keep the greeting/header compact like the reference. */
        body.glueful-apple-dashboard #view-dashboard .view-header{
          margin-bottom:24px!important;
        }

        /* Keep the two dashboard actions compact, equal-sized, and clearly separated. */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions{
          position:fixed!important;
          top:25px!important;
          right:76px!important;
          width:290px!important;
          height:40px!important;
          margin:0!important;
          padding:0!important;
          display:flex!important;
          align-items:center!important;
          justify-content:flex-end!important;
          gap:10px!important;
          z-index:1000!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions #glueful-dashboard-gmail-sync,
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions .glueful-approved-application{
          width:140px!important;
          min-width:140px!important;
          max-width:140px!important;
          height:40px!important;
          min-height:40px!important;
          max-height:40px!important;
          margin:0!important;
          box-sizing:border-box!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();


/* glueful-dashboard-layout-authoritative-v1.js */
/* Glueful — Dashboard Layout Authoritative V1
 * Final desktop/tablet geometry correction.
 * Presentation only: preserves dashboard data, navigation, and handlers.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_LAYOUT_AUTHORITATIVE_V1__) return;
  window.__GLUEFUL_DASHBOARD_LAYOUT_AUTHORITATIVE_V1__=true;

  const STYLE_ID='glueful-dashboard-layout-authoritative-v1-style';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        /* One source of truth: 260px persistent sidebar, no dark gutter. */
        body.glueful-apple-dashboard #glueful-drawer,
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar{
          position:fixed!important;
          left:0!important;
          top:0!important;
          bottom:0!important;
          width:260px!important;
          min-width:260px!important;
          max-width:260px!important;
          height:100vh!important;
          box-sizing:border-box!important;
          z-index:1000!important;
          background:#fff!important;
          border-right:1px solid #e7e9ef!important;
          box-shadow:none!important;
          transform:none!important;
          overflow-y:auto!important;
          overflow-x:hidden!important;
        }

        /* Cover the legacy dark strip that previously occupied the gap under
           the dashboard sidebar. */
        body.glueful-apple-dashboard::before{
          content:""!important;
          position:fixed!important;
          left:260px!important;
          top:0!important;
          right:0!important;
          bottom:0!important;
          background:#f5f5f7!important;
          z-index:1!important;
          pointer-events:none!important;
        }

        /* Cancel every historical dashboard offset/transform. */
        body.glueful-apple-dashboard #view-dashboard{
          position:relative!important;
          left:auto!important;
          right:auto!important;
          top:auto!important;
          transform:none!important;
          width:calc(100vw - 260px)!important;
          max-width:none!important;
          min-width:0!important;
          margin:0 0 0 260px!important;
          padding:26px 32px 52px!important;
          box-sizing:border-box!important;
          z-index:2!important;
          background:transparent!important;
        }

        body.glueful-apple-dashboard .glueful-dashboard-wide-shell-v1{
          width:100%!important;
          max-width:none!important;
          min-width:0!important;
          margin:0!important;
          padding:0!important;
          box-sizing:border-box!important;
          background:transparent!important;
        }

        body.glueful-apple-dashboard #view-dashboard .view-header{
          position:relative!important;
          left:auto!important;
          top:auto!important;
          transform:none!important;
        }
      }

      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard #glueful-drawer,
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar{
          width:260px!important;
          min-width:260px!important;
          max-width:260px!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard{
          position:relative!important;
          left:auto!important;
          transform:none!important;
          width:calc(100vw - 260px)!important;
          max-width:none!important;
          margin:0 0 0 260px!important;
          padding:24px 26px 48px!important;
          box-sizing:border-box!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  function sync(){
    install();
    const d=document.getElementById('view-dashboard');
    const active=!!d&&(d.classList.contains('active')||d.style.display==='block');
    document.body.classList.toggle('glueful-apple-dashboard',active);
  }

  function start(){
    install();
    sync();
    window.addEventListener('resize',sync,{passive:true});
    document.addEventListener('click',function(){setTimeout(sync,50);},true);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-reference-design-v1.js */
/* Glueful — Reference Design V1
 * Visual system based on the supplied multi-screen reference.
 * Presentation only: keeps existing data, navigation, handlers and workflows.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_REFERENCE_DESIGN_V1__) return;
  window.__GLUEFUL_REFERENCE_DESIGN_V1__=true;

  const STYLE_ID='glueful-reference-design-v1-style';
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      :root{
        --gfr-bg:#f7f8fb;
        --gfr-surface:#fff;
        --gfr-line:#e6e9f0;
        --gfr-text:#111827;
        --gfr-muted:#778196;
        --gfr-blue:#2457d6;
        --gfr-blue-soft:#eef3ff;
        --gfr-purple:#6759e8;
        --gfr-green:#20b77a;
        --gfr-red:#ef5962;
        --gfr-shadow:0 8px 24px rgba(24,32,52,.045);
      }

      html,body{background:var(--gfr-bg)!important;color:var(--gfr-text)!important;}
      body{font-family:Inter,-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif!important;-webkit-font-smoothing:antialiased!important;}
      body .sidebar,body .side-nav,body .app-sidebar,body #glueful-drawer{
        background:#fff!important;border-right:1px solid var(--gfr-line)!important;
      }
      body .sidebar *,body .side-nav *,body .app-sidebar *,body #glueful-drawer *{font-family:inherit!important;}
      body .sidebar a,body .side-nav a,body .app-sidebar a,body #glueful-drawer a{color:#4b5567!important;}
      body .sidebar a.active,body .side-nav a.active,body .app-sidebar a.active,body #glueful-drawer a.active,
      body .sidebar .active,body .side-nav .active,body .app-sidebar .active,body #glueful-drawer .active{
        color:var(--gfr-blue)!important;background:#eef3ff!important;border-radius:9px!important;
      }

      #view-dashboard,#view-applications,#view-interviews,#view-profile,#view-saved-jobs,#view-settings,#view-jobs,#view-resume,#view-add-application{
        box-sizing:border-box!important;color:var(--gfr-text)!important;
      }
      #view-dashboard input,#view-applications input,#view-interviews input,#view-profile input,#view-jobs input,
      #view-dashboard select,#view-applications select,#view-interviews select,#view-profile select,#view-jobs select,
      #view-dashboard textarea,#view-applications textarea,#view-interviews textarea,#view-profile textarea,#view-jobs textarea{
        border:1px solid var(--gfr-line)!important;background:#fff!important;color:var(--gfr-text)!important;border-radius:9px!important;box-shadow:none!important;
      }
      #view-dashboard input:focus,#view-applications input:focus,#view-interviews input:focus,#view-profile input:focus,#view-jobs input:focus,
      #view-dashboard select:focus,#view-applications select:focus,#view-interviews select:focus,#view-profile select:focus,#view-jobs select:focus{
        outline:none!important;border-color:#b9c7f6!important;box-shadow:0 0 0 3px rgba(36,87,214,.08)!important;
      }

      /* Shared desktop canvas */
      @media(min-width:1101px){
        #view-applications,#view-interviews,#view-profile,#view-saved-jobs,#view-settings,#view-jobs,#view-resume,#view-add-application{
          width:calc(100vw - 260px)!important;max-width:none!important;margin-left:260px!important;margin-right:0!important;
          padding:26px 32px 52px!important;min-height:100vh!important;background:transparent!important;
          transform:none!important;left:auto!important;right:auto!important;
        }
        #view-dashboard{background:transparent!important;}
      }

      /* Reference-style page headers */
      #view-applications .view-header,#view-interviews .view-header,#view-profile .view-header,#view-jobs .view-header,#view-resume .view-header{
        color:var(--gfr-text)!important;background:transparent!important;border:0!important;
      }
      #view-applications .view-title,#view-interviews .view-title,#view-profile .view-title,#view-jobs .view-title,#view-resume .view-title{
        color:var(--gfr-text)!important;font-size:34px!important;line-height:1.08!important;font-weight:760!important;letter-spacing:-1.1px!important;
      }
      #view-applications .view-subtitle,#view-interviews .view-subtitle,#view-profile .view-subtitle,#view-jobs .view-subtitle,#view-resume .view-subtitle{
        color:var(--gfr-muted)!important;font-size:14px!important;line-height:1.45!important;
      }

      /* Cards and content surfaces */
      #view-dashboard .card,#view-dashboard .panel,#view-dashboard .stat-card,
      #view-applications .card,#view-applications .panel,
      #view-interviews .card,#view-interviews .panel,
      #view-profile .card,#view-profile .panel,
      #view-jobs .card,#view-jobs .panel,
      #view-saved-jobs .card,#view-settings .card{
        background:#fff!important;border:1px solid var(--gfr-line)!important;border-radius:14px!important;box-shadow:var(--gfr-shadow)!important;
      }
      #view-applications .application-card,#view-applications .job-application-card,
      #view-interviews .interview-card,#view-interviews .interview-item,
      #view-jobs .job-card,#view-saved-jobs .job-card{
        background:#fff!important;border:1px solid var(--gfr-line)!important;border-radius:12px!important;box-shadow:none!important;
      }

      /* Compact reference controls */
      #view-applications button,#view-interviews button,#view-profile button,#view-jobs button,#view-resume button{
        border-radius:9px!important;font-family:inherit!important;
      }
      #view-applications .primary,#view-applications .btn-primary,
      #view-interviews .primary,#view-interviews .btn-primary,
      #view-profile .primary,#view-profile .btn-primary,
      #view-jobs .primary,#view-jobs .btn-primary{
        background:linear-gradient(180deg,#3568e2,#244fca)!important;color:#fff!important;border-color:#244fca!important;
      }

      /* Reference dashboard composition */
      body.glueful-apple-dashboard #view-dashboard{background:transparent!important;}
      body.glueful-apple-dashboard #view-dashboard .stat-card,
      body.glueful-apple-dashboard #view-dashboard .dashboard-card,
      body.glueful-apple-dashboard #view-dashboard .panel{
        border:1px solid var(--gfr-line)!important;border-radius:14px!important;box-shadow:var(--gfr-shadow)!important;background:#fff!important;
      }

      /* Application list/table rhythm */
      #view-applications table{border-collapse:separate!important;border-spacing:0!important;background:#fff!important;border:1px solid var(--gfr-line)!important;border-radius:12px!important;overflow:hidden!important;}
      #view-applications th{background:#f7f8fb!important;color:#7b8496!important;font-size:11px!important;font-weight:650!important;text-transform:none!important;border-bottom:1px solid var(--gfr-line)!important;}
      #view-applications td{font-size:12px!important;color:#394255!important;border-bottom:1px solid #eef0f4!important;background:#fff!important;}
      #view-applications tr:last-child td{border-bottom:0!important;}

      /* Right-side workspace cards from the reference */
      #glueful-applications-workspace-v1 .gf-app-side-card{border-radius:14px!important;box-shadow:var(--gfr-shadow)!important;border-color:var(--gfr-line)!important;}

      /* Mobile: mirror the compact phone reference */
      @media(max-width:767px){
        body{background:#fff!important;}
        body .sidebar,body .side-nav,body .app-sidebar,body #glueful-drawer{border-right:0!important;}
        #view-dashboard,#view-applications,#view-interviews,#view-profile,#view-saved-jobs,#view-settings,#view-jobs,#view-resume,#view-add-application{
          width:100%!important;max-width:none!important;margin:0!important;padding:16px 14px 92px!important;min-height:100vh!important;transform:none!important;
        }
        #view-applications .view-title,#view-interviews .view-title,#view-profile .view-title,#view-jobs .view-title,#view-resume .view-title{font-size:27px!important;letter-spacing:-.7px!important;}
        #view-applications .view-subtitle,#view-interviews .view-subtitle,#view-profile .view-subtitle,#view-jobs .view-subtitle,#view-resume .view-subtitle{font-size:12px!important;}
        #view-dashboard .card,#view-dashboard .panel,#view-dashboard .stat-card,
        #view-applications .card,#view-applications .panel,#view-interviews .card,#view-interviews .panel,
        #view-profile .card,#view-profile .panel,#view-jobs .card,#view-jobs .panel{border-radius:12px!important;}
        #view-applications table{font-size:11px!important;}
      }
    `;
    (document.head||document.documentElement).appendChild(s);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* glueful-dashboard-reference-authoritative-v2.js */
/* Glueful — Dashboard Reference Authoritative V2
 * Final presentation layer for the supplied Dashboard reference.
 * Keeps existing dashboard data, navigation, Supabase queries and handlers.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_AUTHORITATIVE_V2__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_AUTHORITATIVE_V2__=true;

  const STYLE_ID='glueful-dashboard-reference-authoritative-v2-style';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      body.glueful-apple-dashboard{
        background:#f7f8fb!important;
        color:#111827!important;
        font-family:Inter,-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",sans-serif!important;
        -webkit-font-smoothing:antialiased!important;
      }

      @media(min-width:1101px){
        body.glueful-apple-dashboard #view-dashboard{
          width:calc(100vw - 260px)!important;
          margin-left:260px!important;
          padding:22px 30px 48px!important;
          box-sizing:border-box!important;
          background:#f7f8fb!important;
          overflow:visible!important;
        }

        body.glueful-apple-dashboard #view-dashboard .view-header{
          min-height:58px!important;
          display:flex!important;
          align-items:center!important;
          justify-content:space-between!important;
          gap:18px!important;
          margin:0 0 18px!important;
          padding:0!important;
          border:0!important;
          background:transparent!important;
        }

        /* Reference header: greeting on the left, compact controls on the right. */
        body.glueful-apple-dashboard #view-dashboard .view-title{
          font-size:0!important;
          line-height:1!important;
          margin:0!important;
          color:#111827!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title::before{
          content:"Good morning, Vinay! 👋";
          display:block!important;
          font-size:20px!important;
          line-height:1.2!important;
          font-weight:750!important;
          letter-spacing:-.45px!important;
          color:#111827!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          margin:5px 0 0!important;
          font-size:11px!important;
          line-height:1.35!important;
          color:#7a8190!important;
        }

        body.glueful-apple-dashboard #view-dashboard .view-header button,
        body.glueful-apple-dashboard #view-dashboard .view-header a{
          border-radius:10px!important;
          min-height:36px!important;
          box-sizing:border-box!important;
        }

        /* Reference stats row: five compact cards. */
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{
          display:grid!important;
          grid-template-columns:repeat(5,minmax(0,1fr))!important;
          gap:10px!important;
          margin:0 0 16px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-card{
          min-height:82px!important;
          padding:13px 14px!important;
          border-radius:13px!important;
          border:1px solid #e6e9f0!important;
          background:#fff!important;
          box-shadow:0 4px 14px rgba(22,27,45,.035)!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-label{
          font-size:10px!important;
          color:#687183!important;
          font-weight:650!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-value{
          margin:7px 0 3px!important;
          font-size:24px!important;
          line-height:1!important;
          color:#111827!important;
          font-weight:760!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-meta{
          font-size:8px!important;
          color:#8b92a0!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-card:last-child .gf-ref-value{
          color:#e5484d!important;
        }

        /* Two-column Needs Attention + Application Pipeline composition. */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          display:grid!important;
          grid-template-columns:minmax(0,1.58fr) minmax(270px,.82fr)!important;
          gap:12px!important;
          margin:0 0 18px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention,
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-search-health{
          min-width:0!important;
          min-height:174px!important;
          box-sizing:border-box!important;
          padding:15px!important;
          border:1px solid #e6e9f0!important;
          border-radius:14px!important;
          background:#fff!important;
          box-shadow:0 4px 14px rgba(22,27,45,.035)!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-kicker{
          margin:0 0 5px!important;
          font-size:9px!important;
          line-height:1.2!important;
          letter-spacing:.02em!important;
          color:#81899a!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-heading{
          margin:0 0 3px!important;
          font-size:14px!important;
          line-height:1.2!important;
          color:#111827!important;
          letter-spacing:-.2px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-copy{
          font-size:9px!important;
          color:#7a8190!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-list{
          margin-top:9px!important;
          gap:4px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-row{
          grid-template-columns:27px minmax(0,1fr) auto!important;
          min-height:34px!important;
          padding:5px 7px!important;
          gap:7px!important;
          border-radius:9px!important;
          border:1px solid #eef0f4!important;
          background:#fff!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-logo{
          width:25px!important;
          height:25px!important;
          border-radius:7px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-company{
          font-size:9px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-meta{
          margin-top:1px!important;
          font-size:8px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-action button{
          font-size:8px!important;
          padding:2px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-date{
          font-size:7px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-top{
          margin:3px 0 7px!important;
          gap:10px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-donut{
          width:76px!important;
          height:76px!important;
          flex-basis:76px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-donut:after{
          inset:11px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-donut-center{
          font-size:18px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-total{
          font-size:23px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-sub{
          font-size:8px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-legend{
          gap:3px!important;
          margin-top:3px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-legend-row{
          min-height:19px!important;
          font-size:8px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-dot{
          width:6px!important;
          height:6px!important;
        }

        /* Recent Applications table. */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1{
          margin:0 0 20px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-head{
          margin:0 0 8px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-title{
          font-size:14px!important;
          color:#111827!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-viewall{
          font-size:9px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-card{
          border-radius:12px!important;
          border:1px solid #e6e9f0!important;
          box-shadow:0 4px 14px rgba(22,27,45,.035)!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 th{
          padding:8px 10px!important;
          font-size:8px!important;
          background:#fafbfc!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 td{
          padding:9px 10px!important;
          font-size:9px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-status{
          padding:3px 6px!important;
          font-size:8px!important;
        }

        /* Remove legacy dashboard-only surfaces already replaced by the reference composition. */
        body.glueful-apple-dashboard #view-dashboard .heat-card,
        body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{
          display:none!important;
        }
      }

      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard #view-dashboard{
          width:calc(100vw - 260px)!important;
          margin-left:260px!important;
          padding:20px 22px 42px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{
          grid-template-columns:repeat(3,minmax(0,1fr))!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          grid-template-columns:1fr 1fr!important;
        }
      }

      @media(max-width:700px){
        body.glueful-apple-dashboard #view-dashboard{
          width:100%!important;
          margin:0!important;
          padding:16px 14px 88px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header{
          min-height:48px!important;
          margin:0 0 12px!important;
          padding:0!important;
          display:block!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title{
          font-size:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title::before{
          content:"Good morning, Vinay! 👋";
          display:block!important;
          font-size:19px!important;
          line-height:1.2!important;
          font-weight:750!important;
          color:#111827!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          margin-top:4px!important;
          font-size:10px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{
          grid-template-columns:repeat(2,minmax(0,1fr))!important;
          gap:8px!important;
          margin-bottom:11px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-card{
          min-height:78px!important;
          padding:11px!important;
          border-radius:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-value{
          font-size:22px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          grid-template-columns:1fr!important;
          gap:8px!important;
          margin-bottom:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention,
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-search-health{
          min-height:0!important;
          padding:13px!important;
          border-radius:13px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1{
          margin-top:0!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  function sync(){
    install();
    const d=document.getElementById('view-dashboard');
    const active=!!d&&(d.classList.contains('active')||d.style.display==='block');
    document.body.classList.toggle('glueful-apple-dashboard',active);
  }

  function start(){
    install();
    sync();
    window.addEventListener('resize',sync,{passive:true});
    document.addEventListener('click',function(){setTimeout(sync,50);},true);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-reference-authoritative-v3.js */
/* Glueful — Dashboard Reference Authoritative V3
 * Final desktop geometry correction for the supplied reference.
 * Presentation only. Existing dashboard data/navigation/handlers stay intact.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_AUTHORITATIVE_V3__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_AUTHORITATIVE_V3__=true;

  const STYLE_ID='glueful-dashboard-reference-authoritative-v3-style';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        /* Reference geometry: sidebar is the only left offset. The dashboard
           itself is taken out of the legacy centered/main-wrapper flow. */
        body.glueful-apple-dashboard #glueful-drawer,
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar{
          position:fixed!important;
          left:0!important;
          top:0!important;
          bottom:0!important;
          width:260px!important;
          min-width:260px!important;
          max-width:260px!important;
          height:100vh!important;
          margin:0!important;
          padding:0!important;
          box-sizing:border-box!important;
          transform:none!important;
          z-index:10000!important;
          overflow-y:auto!important;
          overflow-x:hidden!important;
          background:#fff!important;
          border-right:1px solid #e7e9ef!important;
        }

        body.glueful-apple-dashboard #view-dashboard{
          position:fixed!important;
          left:260px!important;
          right:0!important;
          top:0!important;
          bottom:0!important;
          width:auto!important;
          height:auto!important;
          max-width:none!important;
          min-width:0!important;
          margin:0!important;
          padding:26px 32px 52px!important;
          box-sizing:border-box!important;
          transform:none!important;
          overflow-x:hidden!important;
          overflow-y:auto!important;
          background:#f7f8fb!important;
          z-index:2!important;
        }

        body.glueful-apple-dashboard #view-dashboard .glueful-dashboard-wide-shell-v1,
        body.glueful-apple-dashboard #view-dashboard > .dashboard-shell,
        body.glueful-apple-dashboard #view-dashboard > .main-content,
        body.glueful-apple-dashboard #view-dashboard > .content-shell{
          width:100%!important;
          max-width:none!important;
          min-width:0!important;
          margin:0!important;
          padding:0!important;
          box-sizing:border-box!important;
        }

        /* Header actions belong to the scrolling dashboard header. Some older
           layers made this group fixed; force it back into normal header flow. */
        body.glueful-apple-dashboard #view-dashboard .view-header{
          position:relative!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions{
          position:absolute!important;
          top:0!important;
          right:0!important;
          left:auto!important;
          bottom:auto!important;
          margin:0!important;
          transform:none!important;
          z-index:10!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions .glueful-approved-application{
          position:relative!important;
          top:auto!important;
          right:auto!important;
          left:auto!important;
          transform:none!important;
        }

        /* Keep the five-card row fully inside the dashboard viewport. */
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1{
          width:100%!important;
          max-width:none!important;
          box-sizing:border-box!important;
        }

        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1{
          width:100%!important;
          max-width:none!important;
          box-sizing:border-box!important;
        }

        /* Attention rows stay inside the card instead of using the old
           full-bleed negative margins. This keeps every row aligned with the
           card edges while preserving the existing data and actions. */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-list{
          margin:16px 0 0!important;
          display:grid!important;
          gap:0!important;
          border-top:1px solid #f0f0f2!important;
          width:100%!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-row{
          display:grid!important;
          grid-template-columns:40px minmax(0,1fr) auto!important;
          gap:16px!important;
          width:100%!important;
          min-width:0!important;
          padding:14px 0!important;
          border:0!important;
          border-bottom:1px solid #f0f0f2!important;
          border-radius:0!important;
          background:#fff!important;
          box-sizing:border-box!important;
          position:relative!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-company-mark{
          width:40px!important;
          height:40px!important;
          border-radius:10px!important;
          font-size:12px!important;
        }
      }

      @media(min-width:701px) and (max-width:1100px){
        body.glueful-apple-dashboard #glueful-drawer,
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar{
          width:260px!important;
          min-width:260px!important;
          max-width:260px!important;
          margin:0!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard #view-dashboard{
          position:relative!important;
          left:auto!important;
          right:auto!important;
          top:auto!important;
          bottom:auto!important;
          width:calc(100vw - 260px)!important;
          max-width:none!important;
          margin:0 0 0 260px!important;
          padding:24px 26px 48px!important;
          box-sizing:border-box!important;
          transform:none!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header{
          position:relative!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-header-actions{
          position:absolute!important;
          top:0!important;
          right:0!important;
          left:auto!important;
          bottom:auto!important;
          transform:none!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-list{
          margin:16px 0 0!important;
          width:100%!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-row{
          width:100%!important;
          padding:14px 0!important;
          box-sizing:border-box!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  function sync(){
    install();
    const d=document.getElementById('view-dashboard');
    const active=!!d&&(d.classList.contains('active')||d.style.display==='block');
    document.body.classList.toggle('glueful-apple-dashboard',active);
  }

  function start(){
    install();
    sync();
    window.addEventListener('resize',sync,{passive:true});
    document.addEventListener('click',function(){setTimeout(sync,50);},true);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-desktop-typography-v1.js */
/* Glueful — Dashboard Desktop Typography V1
 * Readability pass only. Desktop typography is enlarged without changing
 * dashboard structure, data, navigation, handlers, or responsive layouts.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_DESKTOP_TYPOGRAPHY_V1__) return;
  window.__GLUEFUL_DASHBOARD_DESKTOP_TYPOGRAPHY_V1__=true;

  const STYLE_ID='glueful-dashboard-desktop-typography-v1-style';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        body.glueful-apple-dashboard #view-dashboard{
          font-size:14px!important;
        }

        /* Header */
        body.glueful-apple-dashboard #view-dashboard .view-title::before{
          font-size:23px!important;
          line-height:1.22!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          font-size:13px!important;
          line-height:1.4!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-header button,
        body.glueful-apple-dashboard #view-dashboard .view-header a{
          font-size:13px!important;
        }

        /* Stat cards */
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-label{
          font-size:12px!important;
          line-height:1.3!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-value{
          font-size:29px!important;
          line-height:1.05!important;
          margin:6px 0 4px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-reference-stats-v1 .gf-ref-meta{
          font-size:11px!important;
          line-height:1.3!important;
        }

        /* Needs Attention + Pipeline */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-kicker{
          font-size:11px!important;
          line-height:1.25!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-heading{
          font-size:17px!important;
          line-height:1.25!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-copy{
          font-size:11px!important;
          line-height:1.4!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-company{
          font-size:11px!important;
          line-height:1.3!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-meta{
          font-size:10px!important;
          line-height:1.3!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-action button{
          font-size:10px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-attention-date{
          font-size:9px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-total{
          font-size:27px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-pipeline-sub{
          font-size:10px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-attention-v1 .gf-legend-row{
          font-size:10px!important;
        }

        /* Recent Applications */
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-title{
          font-size:17px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-viewall{
          font-size:11px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 th{
          font-size:10px!important;
          line-height:1.3!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 td{
          font-size:11px!important;
          line-height:1.35!important;
        }
        body.glueful-apple-dashboard #view-dashboard #glueful-dashboard-recent-applications-v1 .gf-ra-status{
          font-size:10px!important;
        }

        /* Sidebar readability on desktop. */
        body.glueful-apple-dashboard #glueful-drawer,
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar{
          font-size:14px!important;
        }
        body.glueful-apple-dashboard #glueful-drawer a,
        body.glueful-apple-dashboard .sidebar a,
        body.glueful-apple-dashboard .side-nav a,
        body.glueful-apple-dashboard .app-sidebar a{
          font-size:13px!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  function sync(){
    install();
    const d=document.getElementById('view-dashboard');
    const active=!!d&&(d.classList.contains('active')||d.style.display==='block');
    document.body.classList.toggle('glueful-apple-dashboard',active);
  }

  function start(){
    install();
    sync();
    window.addEventListener('resize',sync,{passive:true});
    document.addEventListener('click',function(){setTimeout(sync,50);},true);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();

