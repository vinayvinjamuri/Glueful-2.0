/* Glueful — Authoritative view visibility + mobile layout guard.
 * Loaded after feature modules. A single root view is allowed to participate
 * in layout; inactive views cannot be resurrected by legacy .app-view rules.
 */
(function () {
  'use strict';
  if (window.__GLUEFUL_VIEW_LAYOUT_GUARD_V1__) return;
  window.__GLUEFUL_VIEW_LAYOUT_GUARD_V1__ = true;

  const IDS = [
    'view-dashboard', 'view-applications', 'view-interviews', 'view-profile',
    'view-saved-jobs', 'view-settings', 'view-jobs', 'view-resumes',
    'view-add-application', 'view-gmail'
  ];

  function installStyle() {
    if (document.getElementById('glueful-authoritative-view-layout-v1')) return;
    const style = document.createElement('style');
    style.id = 'glueful-authoritative-view-layout-v1';
    style.textContent = `
      /* Visibility is controlled only by the single-view authority class.
         The extra :not() specificity beats legacy .app-view.active and
         per-view display:flex rules, including !important declarations. */
      ${IDS.map(id => `body #${id}:not(.glueful-single-view-visible){display:none!important;visibility:hidden!important;pointer-events:none!important;}`).join('')}
      ${IDS.map(id => `body #${id}.glueful-single-view-visible{display:block!important;visibility:visible!important;pointer-events:auto!important;}`).join('')}

      @media (max-width:767px) {
        html, body {
          width:100%!important; max-width:100%!important;
          overflow-x:hidden!important;
        }
        body { padding-left:0!important; padding-right:0!important; }
        body #view-dashboard, body #view-applications, body #view-interviews,
        body #view-profile, body #view-saved-jobs, body #view-settings,
        body #view-jobs, body #view-resumes, body #view-add-application,
        body #view-gmail {
          box-sizing:border-box!important; width:100%!important;
          max-width:100%!important; min-width:0!important;
          margin-left:0!important; margin-right:0!important;
          transform:none!important;
        }
        body #view-applications, body #view-interviews, body #view-profile,
        body #view-saved-jobs, body #view-settings, body #view-jobs,
        body #view-resumes, body #view-add-application, body #view-gmail {
          min-height:100dvh!important;
          padding:14px 14px calc(112px + env(safe-area-inset-bottom))!important;
          overflow-x:hidden!important; overflow-y:visible!important;
        }
        body #view-applications > *, body #view-interviews > *,
        body #view-profile > *, body #view-saved-jobs > *,
        body #view-settings > *, body #view-jobs > *,
        body #view-resumes > *, body #view-add-application > *,
        body #view-gmail > * {
          box-sizing:border-box!important; min-width:0!important; max-width:100%!important;
        }
        body #view-applications .view-header,
        body #view-interviews .view-header,
        body #view-profile .view-header,
        body #view-jobs .view-header,
        body #view-resumes .view-header {
          display:flex!important; align-items:flex-start!important;
          justify-content:space-between!important; flex-wrap:wrap!important;
          gap:10px!important; width:100%!important; min-width:0!important;
          margin:0 0 14px!important;
        }
        body #view-applications .view-title,
        body #view-interviews .view-title,
        body #view-profile .view-title,
        body #view-jobs .view-title,
        body #view-resumes .view-title {
          width:auto!important; max-width:100%!important;
          font-size:25px!important; line-height:1.15!important;
          white-space:normal!important; overflow-wrap:anywhere!important;
          margin:0!important;
        }
        body #view-applications .view-subtitle,
        body #view-interviews .view-subtitle,
        body #view-profile .view-subtitle,
        body #view-jobs .view-subtitle,
        body #view-resumes .view-subtitle {
          position:static!important; width:auto!important; max-width:100%!important;
          margin:4px 0 0!important; white-space:normal!important;
        }
        body #view-applications .search-row,
        body #view-applications #filters,
        body #view-applications .pill-row {
          width:100%!important; max-width:100%!important; min-width:0!important;
          box-sizing:border-box!important;
        }
        body #view-applications #filters,
        body #view-applications .pill-row {
          display:flex!important; flex-wrap:nowrap!important;
          overflow-x:auto!important; overflow-y:hidden!important;
          gap:8px!important; padding:4px 0 8px!important;
          -webkit-overflow-scrolling:touch!important;
          scrollbar-width:none!important;
        }
        body #view-applications #filters::-webkit-scrollbar,
        body #view-applications .pill-row::-webkit-scrollbar {display:none!important;}
        body #view-applications #filters > *,
        body #view-applications .pill-row > * {flex:0 0 auto!important; white-space:nowrap!important;}
        body #view-applications #application-list,
        body #view-applications .dashboard-list {
          display:grid!important; grid-template-columns:minmax(0,1fr)!important;
          width:100%!important; max-width:100%!important; min-width:0!important;
          gap:10px!important;
        }
        body #view-applications .application-card,
        body #view-applications .job-application-card,
        body #view-applications [class*="application-card"],
        body #view-applications #application-list > * {
          width:100%!important; max-width:100%!important; min-width:0!important;
          box-sizing:border-box!important; overflow-wrap:anywhere!important;
        }
        body .bottom-nav {
          position:fixed!important; left:0!important; right:0!important;
          bottom:0!important; width:100%!important; max-width:none!important;
          box-sizing:border-box!important; margin:0!important;
          padding:7px 8px calc(7px + env(safe-area-inset-bottom))!important;
          z-index:10000!important;
        }
        body .bottom-nav .nav-btn {min-width:0!important; flex:1 1 0!important;}
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function sync() {
    installStyle();
    const visible = IDS.filter(id => {
      const el = document.getElementById(id);
      return el && el.classList.contains('glueful-single-view-visible');
    });
    // Recover safely if legacy navigation leaves multiple roots visible.
    if (visible.length > 1) {
      const preferred = visible.find(id => id === 'view-dashboard' &&
        document.getElementById(id).classList.contains('active')) || visible[0];
      IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('glueful-single-view-visible', id === preferred);
      });
    }
  }

  function start() {
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      subtree:true, childList:true, attributes:true,
      attributeFilter:['class','style','hidden']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else {
    start();
  }
})();
