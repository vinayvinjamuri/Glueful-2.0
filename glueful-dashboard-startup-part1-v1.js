/* Glueful dashboard startup bundle part 1. Preserve source order. */

/* glueful-profile-instant-open-v1.js */
/* Glueful — Profile & Settings Instant Open V1
 * Opens the profile sheet immediately. The existing openProfile() routine
 * continues in the background to hydrate account fields and theme state.
 */
(function () {
  'use strict';
  if (window.__GLUEFUL_PROFILE_INSTANT_OPEN_V1__) return;
  window.__GLUEFUL_PROFILE_INSTANT_OPEN_V1__ = true;

  function showProfileSheet() {
    const sheet = document.getElementById('profile-sheet');
    if (!sheet) return false;
    sheet.classList.add('open');
    return true;
  }

  function install() {
    const original = window.openProfile;
    if (typeof original !== 'function') {
      setTimeout(install, 50);
      return;
    }
    if (original.__gluefulProfileInstantWrapped) return;

    async function instantOpenProfile() {
      // Critical path: make the destination visible before any auth/network
      // operation can delay the interaction.
      const opened = showProfileSheet();

      // Preserve the existing profile loading, field hydration and theme
      // behavior without making the tap wait for supabase.auth.getUser().
      setTimeout(() => {
        Promise.resolve(original.apply(this, arguments)).catch(error => {
          console.error('[Glueful] Profile background load failed:', error);
        });
      }, 0);

      return opened;
    }

    instantOpenProfile.__gluefulProfileInstantWrapped = true;
    instantOpenProfile.__gluefulOriginal = original;
    window.openProfile = instantOpenProfile;
  }

  install();
})();


/* glueful-dashboard-fixed-v1.js */
/* Glueful dashboard mobile layout v3: scrollable dashboard so Upcoming Interviews remains reachable. */
(function () {
  "use strict";

  const STYLE_ID = "glueful-dashboard-fixed-style";

  function install() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @media (max-width:700px) {
        html.glueful-dashboard-fixed,
        body.glueful-dashboard-fixed {
          width:100%;
          height:100dvh;
          min-height:100dvh;
          overflow:hidden !important;
          overscroll-behavior:none !important;
        }

        /* Dashboard owns the scroll area above the fixed bottom navigation. */
        body.glueful-dashboard-fixed #view-dashboard {
          position:fixed !important;
          top:0 !important;
          left:0 !important;
          right:0 !important;
          bottom:calc(72px + env(safe-area-inset-bottom)) !important;
          width:100% !important;
          min-height:0 !important;
          max-height:none !important;
          height:auto !important;
          box-sizing:border-box !important;
          overflow-x:hidden !important;
          overflow-y:auto !important;
          padding:
            calc(env(safe-area-inset-top) + 8px)
            12px
            20px !important;
          margin:0 !important;
          overscroll-behavior-y:contain !important;
          -webkit-overflow-scrolling:touch !important;
          scrollbar-width:none !important;
        }

        body.glueful-dashboard-fixed #view-dashboard::-webkit-scrollbar {
          display:none !important;
        }

        /* Header: clean top hierarchy, no status-bar collision. */
        body.glueful-dashboard-fixed #view-dashboard .view-header {
          margin:0 0 8px !important;
          min-height:42px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .view-header > div:first-of-type {
          position:absolute !important; left:52px !important; right:120px !important; top:0 !important;
          width:auto !important; max-width:none !important; min-width:0 !important; margin:0 !important; padding:0 !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .view-header > #glueful-dashboard-header-actions {
          position:absolute !important; top:0 !important; right:0 !important; width:115px !important; max-width:115px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .view-header .view-title {
          width:100% !important; max-width:100% !important; font-size:16px !important;
          white-space:nowrap !important; overflow:hidden !important; text-overflow:ellipsis !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .view-header .view-subtitle {
          width:100% !important; max-width:100% !important; white-space:nowrap !important;
          overflow:hidden !important; text-overflow:ellipsis !important;
        }
        body.glueful-dashboard-fixed #view-dashboard #ingestion-monitor { display:none !important; }

        body.glueful-dashboard-fixed #view-dashboard .view-title {
          font-size:24px !important;
          line-height:1.05 !important;
          margin:0 !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .view-subtitle {
          font-size:12px !important;
          line-height:1.25 !important;
          margin-top:4px !important;
        }

        /* Compact two-by-two summary cards. */
        body.glueful-dashboard-fixed #view-dashboard .stat-grid,
        body.glueful-dashboard-fixed #view-dashboard .stats-grid {
          gap:9px !important;
          margin-bottom:9px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .stat-card {
          min-height:0 !important;
          padding:11px !important;
          border-radius:16px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-label {
          font-size:12px !important;
          line-height:1.15 !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-value {
          font-size:30px !important;
          line-height:1 !important;
          margin:6px 0 !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-meta,
        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-description {
          font-size:10px !important;
          line-height:1.25 !important;
        }

        /* Activity calendar. */
        body.glueful-dashboard-fixed #view-dashboard .heat-card {
          margin:0 0 8px !important;
          padding:10px !important;
          border-radius:17px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .heat-grid {
          gap:4px !important;
          margin-top:5px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .heat-cell {
          width:auto !important;
          height:34px !important;
          min-height:34px !important;
          max-height:34px !important;
          aspect-ratio:auto !important;
          border-radius:8px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-nav {
          width:34px !important;
          height:34px !important;
          min-width:34px !important;
          min-height:34px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-month {
          font-size:18px !important;
          line-height:1.1 !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-label,
        body.glueful-dashboard-fixed #view-dashboard .heat-card .heat-legend,
        body.glueful-dashboard-fixed #view-dashboard .heat-card .heat-hint {
          font-size:9px !important;
        }

        /* Upcoming Interviews remains part of the same scrollable dashboard. */
        body.glueful-dashboard-fixed #view-dashboard #dashboard-interviews {
          gap:5px !important;
          margin-top:0 !important;
          margin-bottom:8px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .section-title {
          font-size:11px !important;
          line-height:1.15 !important;
          margin:0 0 5px !important;
        }

        body.glueful-dashboard-fixed #view-dashboard #dashboard-interviews .empty-state {
          min-height:92px !important;
          height:92px !important;
          padding:10px !important;
          display:flex !important;
          align-items:center !important;
          justify-content:center !important;
          box-sizing:border-box !important;
        }

        /* Do not create nested scrolling surfaces inside the dashboard. */
        body.glueful-dashboard-fixed #view-dashboard .card,
        body.glueful-dashboard-fixed #view-dashboard .dashboard-list {
          scrollbar-width:none !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .card::-webkit-scrollbar,
        body.glueful-dashboard-fixed #view-dashboard .dashboard-list::-webkit-scrollbar {
          display:none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function sync() {
    install();
    const dashboard = document.getElementById("view-dashboard");
    const active = !!dashboard && (
      dashboard.classList.contains("active") ||
      dashboard.style.display === "block"
    );

    document.documentElement.classList.toggle("glueful-dashboard-fixed", active);
    document.body.classList.toggle("glueful-dashboard-fixed", active);

    if (active) {
      dashboard.style.zoom = "1";
      dashboard.style.width = "100%";
    }
  }

  function start() {
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      subtree:true,
      attributes:true,
      attributeFilter:["class", "style", "hidden"]
    });

    window.addEventListener("resize", sync, { passive:true });
    window.visualViewport?.addEventListener("resize", sync, { passive:true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once:true });
  } else {
    start();
  }
})();


/* glueful-dashboard-header-fix-v1.js */
/* Glueful dashboard header fix v2.
 * Dashboard-only legacy header suppression with stable mutation handling.
 * Also removes leaked literal \\n text nodes.
 */
(function () {
  "use strict";
  if (window.__GLUEFUL_DASHBOARD_HEADER_FIX_V2__) return;
  window.__GLUEFUL_DASHBOARD_HEADER_FIX_V2__ = true;

  const HIDDEN_CLASS = "glueful-dashboard-global-chrome-hidden";
  const STYLE_ID = "glueful-dashboard-header-fix-style";
  let lastActive = null;

  function install() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @media (max-width:700px) {
        body.${HIDDEN_CLASS} .${HIDDEN_CLASS} { display:none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  function isDashboardActive() {
    const dashboard = document.getElementById("view-dashboard");
    return !!dashboard && (
      dashboard.classList.contains("active") ||
      dashboard.style.display === "block"
    );
  }

  function findLegacyChrome() {
    const found = new Set();
    const brand = document.querySelector(".glueful-brand-image");

    if (brand && !brand.closest("#view-dashboard")) {
      let node = brand;
      for (let i = 0; i < 6 && node && node !== document.body; i += 1) {
        const rect = node.getBoundingClientRect();
        if (rect.width >= window.innerWidth * 0.65 && rect.height > 35 && rect.height < 180) {
          found.add(node);
          break;
        }
        node = node.parentElement;
      }
    }

    document.querySelectorAll(
      "header, .app-header, .topbar, .navbar, .site-header, .main-header, [class*=\"app-header\"], [class*=\"topbar\"], [class*=\"navbar\"]"
    ).forEach(function (el) {
      if (el.closest("#view-dashboard")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 180 && rect.height > 30 && rect.height < 180 && rect.width > window.innerWidth * 0.65) {
        found.add(el);
      }
    });

    return found;
  }

  function applyDashboardChrome(active) {
    if (lastActive === active) return;
    lastActive = active;

    document.querySelectorAll("." + HIDDEN_CLASS).forEach(function (el) {
      el.classList.remove(HIDDEN_CLASS);
    });
    document.body.classList.remove(HIDDEN_CLASS);

    if (!active) return;

    document.body.classList.add(HIDDEN_CLASS);
    findLegacyChrome().forEach(function (el) {
      if (el.id === "view-dashboard" || el.closest("#view-dashboard")) return;
      el.classList.add(HIDDEN_CLASS);
    });
  }

  function cleanLiteralNewlines() {
    if (!document.createTreeWalker) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(function (textNode) {
      const parent = textNode.parentElement;
      if (parent && parent.closest("script,style,pre,code,textarea")) return;
      const value = String(textNode.nodeValue || "");
      if (!value.includes("\\n")) return;
      const cleaned = value.replace(/\\n/g, "");
      if (cleaned.trim() === "") textNode.remove();
      else if (cleaned !== value) textNode.nodeValue = cleaned;
    });
  }

  function sync() {
    install();
    applyDashboardChrome(isDashboardActive());
    cleanLiteralNewlines();
  }

  function start() {
    sync();
    const observer = new MutationObserver(function () {
      window.requestAnimationFrame(sync);
    });
    observer.observe(document.body, {
      subtree:true,
      childList:true,
      attributes:true,
      attributeFilter:["class", "style", "hidden"]
    });
    window.addEventListener("resize", sync, { passive:true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once:true });
  } else {
    start();
  }
})();


/* glueful-dashboard-hamburger-v2.js */
/* Glueful dashboard hamburger v3: standalone, visible mobile navigation control. */
(function () {
  "use strict";
  if (window.__GLUEFUL_DASHBOARD_HAMBURGER_V3__) return;
  window.__GLUEFUL_DASHBOARD_HAMBURGER_V3__ = true;

  const STYLE_ID = "glueful-dashboard-hamburger-style-v3";
  const BUTTON_ID = "glueful-dashboard-hamburger";

  function dashboardActive() {
    const d = document.getElementById("view-dashboard");
    return !!d && (d.classList.contains("active") || d.style.display === "block");
  }

  function installStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @media (max-width:700px) {
        body.glueful-dashboard-fixed #view-dashboard .view-header {
          position:relative !important;
          padding-left:52px !important;
          box-sizing:border-box !important;
        }
        body.glueful-dashboard-fixed #${BUTTON_ID} {
          position:absolute !important;
          left:0 !important;
          top:0 !important;
          display:flex !important;
          align-items:center !important;
          justify-content:center !important;
          width:40px !important;
          height:40px !important;
          min-width:40px !important;
          min-height:40px !important;
          padding:0 !important;
          margin:0 !important;
          border:1px solid rgba(255,255,255,.10) !important;
          border-radius:12px !important;
          background:rgba(18,22,32,.96) !important;
          color:#e7e9ef !important;
          font-family:Arial,sans-serif !important;
          font-size:23px !important;
          line-height:1 !important;
          z-index:9999 !important;
          pointer-events:auto !important;
          -webkit-tap-highlight-color:transparent !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function findMenuTarget() {
    const own = document.getElementById(BUTTON_ID);
    const candidates = Array.from(document.querySelectorAll("button, [role=button], a"))
      .filter(el => el && el !== own);
    const scored = candidates.map(el => {
      const text = [el.getAttribute("aria-label") || "", el.getAttribute("title") || "", el.getAttribute("data-action") || "", el.className || "", el.textContent || ""].join(" ").toLowerCase();
      let score = 0;
      if (/hamburger|toggle menu|open menu|navigation|sidebar/.test(text)) score += 100;
      else if (/menu/.test(text)) score += 40;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.width <= 90 && r.height > 0 && r.height <= 90) score += 10;
      if (r.left < window.innerWidth * .4) score += 5;
      return { el, score };
    }).sort((a,b) => b.score - a.score);
    return scored.length && scored[0].score >= 40 ? scored[0].el : null;
  }

  function wire(button) {
    if (button.dataset.gluefulHamburgerWired === "3") return;
    button.dataset.gluefulHamburgerWired = "3";
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      const target = findMenuTarget();
      if (target) target.click();
      else console.warn("[Glueful] navigation menu control could not be located");
    }, true);
  }

  function ensureButton() {
    installStyle();
    const dashboard = document.getElementById("view-dashboard");
    if (!dashboard || !dashboardActive()) {
      document.getElementById(BUTTON_ID)?.remove();
      return;
    }
    const header = dashboard.querySelector(".view-header");
    if (!header) return;
    let button = document.getElementById(BUTTON_ID);
    if (!button) {
      button = document.createElement("button");
      button.id = BUTTON_ID;
      button.type = "button";
      button.setAttribute("aria-label", "Open navigation menu");
      button.setAttribute("title", "Open navigation menu");
      button.textContent = "☰";
    }
    if (button.parentElement !== header) header.insertBefore(button, header.firstChild);
    wire(button);
  }

  function start() {
    ensureButton();
    [500, 1500, 3000].forEach(delay => window.setTimeout(ensureButton, delay));
    const observer = new MutationObserver(() => requestAnimationFrame(ensureButton));
    observer.observe(document.body, { subtree:true, childList:true, attributes:true, attributeFilter:["class","style","hidden"] });
    window.addEventListener("resize", ensureButton, { passive:true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once:true });
  else start();
})();


/* glueful-dashboard-approved-v1.js */
/* Glueful approved dashboard V5: mobile-safe greeting/header spacing, scrollable dashboard, and corrected activity grid sizing. */
(function () {
  "use strict";
  if (window.__GLUEFUL_APPROVED_DASHBOARD_V5__) return;
  window.__GLUEFUL_APPROVED_DASHBOARD_V5__ = true;

  const STYLE_ID = "glueful-approved-dashboard-style-v5";
  const SYNC_ID = "glueful-dashboard-gmail-sync";
  const ACTIONS_ID = "glueful-dashboard-header-actions";

  function dashboardActive() {
    const d = document.getElementById("view-dashboard");
    return !!d && (d.classList.contains("active") || d.style.display === "block");
  }

  function installStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @media (max-width:700px) {
        body.glueful-dashboard-fixed #view-dashboard .view-header {
          position:relative !important;
          display:block !important;
          width:100% !important;
          min-height:58px !important;
          height:58px !important;
          margin:0 0 9px !important;
          padding:0 0 0 52px !important;
          box-sizing:border-box !important;
          overflow:visible !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .view-title {
          display:block !important;
          width:calc(100% - 115px) !important;
          max-width:calc(100% - 115px) !important;
          font-size:16px !important;
          line-height:1.08 !important;
          letter-spacing:-0.25px !important;
          margin:0 !important;
          padding:5px 0 0 !important;
          white-space:nowrap !important;
          overflow:hidden !important;
          text-overflow:ellipsis !important;
        }

        body.glueful-dashboard-fixed #view-dashboard .view-subtitle {
          display:block !important;
          width:calc(100% - 205px) !important;
          max-width:calc(100% - 205px) !important;
          margin:4px 0 0 !important;
          font-size:10px !important;
          line-height:1.15 !important;
          white-space:nowrap !important;
          overflow:hidden !important;
          text-overflow:ellipsis !important;
        }

        body.glueful-dashboard-fixed #${ACTIONS_ID} {
          position:absolute !important;
          top:0 !important;
          right:0 !important;
          display:flex !important;
          align-items:center !important;
          justify-content:flex-end !important;
          gap:6px !important;
          width:115px !important;
          height:42px !important;
          z-index:20 !important;
        }

        body.glueful-dashboard-fixed #${ACTIONS_ID} > #${SYNC_ID} {
          position:relative !important;
          right:auto !important;
          bottom:auto !important;
          display:none !important;
          flex:0 0 42px !important;
          width:42px !important;
          height:42px !important;
          min-width:42px !important;
          min-height:42px !important;
          margin:0 !important;
          padding:0 !important;
          align-items:center !important;
          justify-content:center !important;
          border:1px solid rgba(255,255,255,.12) !important;
          border-radius:13px !important;
          background:rgba(16,21,33,.94) !important;
          color:#e7e9ef !important;
          font-size:0 !important;
          box-shadow:none !important;
          backdrop-filter:blur(10px) !important;
          z-index:21 !important;
        }

        body.glueful-dashboard-fixed #${ACTIONS_ID} > #${SYNC_ID}.glueful-gmail-show { display:flex !important; }
        body.glueful-dashboard-fixed #${SYNC_ID}::before {
          content:"↻" !important;
          font:700 25px/1 Arial,sans-serif !important;
        }
        body.glueful-dashboard-fixed #${SYNC_ID}.syncing::before {
          content:"↻" !important;
          animation:gluefulSyncSpin .9s linear infinite !important;
        }

        body.glueful-dashboard-fixed #${ACTIONS_ID} .glueful-approved-application {
          position:relative !important;
          flex:0 0 103px !important;
          width:103px !important;
          min-width:103px !important;
          max-width:103px !important;
          height:42px !important;
          min-height:42px !important;
          margin:0 !important;
          padding:0 8px !important;
          border-radius:13px !important;
          white-space:nowrap !important;
          font-size:13px !important;
          overflow:hidden !important;
          text-overflow:ellipsis !important;
        }

        @keyframes gluefulSyncSpin { to { transform:rotate(360deg); } }

        body.glueful-dashboard-fixed #view-dashboard .stat-grid,
        body.glueful-dashboard-fixed #view-dashboard .stats-grid {
          gap:7px !important;
          margin-bottom:8px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .stat-card {
          padding:9px !important;
          border-radius:15px !important;
          min-width:0 !important;
          box-sizing:border-box !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-label {
          font-size:12px !important;
          line-height:1.15 !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-value {
          font-size:27px !important;
          line-height:1 !important;
          margin:4px 0 !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-meta,
        body.glueful-dashboard-fixed #view-dashboard .stat-card .stat-description {
          font-size:10px !important;
          line-height:1.2 !important;
        }

        /* Activity calendar: every week is a fixed-height row. This prevents the
           final row from stretching and creating the large empty area highlighted
           in the mobile screenshot. */
        body.glueful-dashboard-fixed #view-dashboard .heat-card {
          width:100% !important;
          box-sizing:border-box !important;
          padding:8px !important;
          margin:0 0 8px !important;
          border-radius:16px !important;
          overflow:hidden !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-grid {
          display:grid !important;
          grid-template-columns:repeat(7,minmax(0,1fr)) !important;
          grid-auto-rows:29px !important;
          grid-template-rows:repeat(6,29px) !important;
          align-content:start !important;
          align-items:start !important;
          justify-items:stretch !important;
          gap:3px !important;
          margin-top:4px !important;
          margin-bottom:0 !important;
          padding:0 !important;
          width:100% !important;
          min-height:0 !important;
          height:189px !important;
          box-sizing:border-box !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-grid > * {
          min-height:0 !important;
          max-height:29px !important;
          height:29px !important;
          align-self:start !important;
          box-sizing:border-box !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-cell {
          width:100% !important;
          height:29px !important;
          min-height:29px !important;
          max-height:29px !important;
          aspect-ratio:auto !important;
          border-radius:7px !important;
          box-sizing:border-box !important;
          margin:0 !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-nav {
          width:32px !important;
          height:32px !important;
          min-width:32px !important;
          min-height:32px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-month {
          font-size:17px !important;
          line-height:1.1 !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-card .activity-label {
          font-size:9px !important;
          line-height:1.15 !important;
          margin-bottom:3px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-card .heat-hint {
          display:block !important;
          margin-top:7px !important;
          margin-bottom:4px !important;
          font-size:9px !important;
          line-height:1.15 !important;
          text-align:center !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .heat-card .heat-legend {
          display:flex !important;
          align-items:center !important;
          min-height:18px !important;
          height:18px !important;
          margin-top:0 !important;
          font-size:9px !important;
          line-height:1.15 !important;
        }

        body.glueful-dashboard-fixed #view-dashboard #dashboard-interviews {
          gap:5px !important;
          margin-top:0 !important;
          margin-bottom:12px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard .section-title {
          font-size:11px !important;
          line-height:1.15 !important;
          margin:0 0 5px !important;
        }
        body.glueful-dashboard-fixed #view-dashboard #dashboard-interviews .empty-state {
          min-height:76px !important;
          height:76px !important;
          padding:7px !important;
          display:flex !important;
          align-items:center !important;
          justify-content:center !important;
          box-sizing:border-box !important;
          overflow:hidden !important;
        }
        body.glueful-dashboard-fixed #view-dashboard #dashboard-interviews .empty-state > * {
          margin-top:2px !important;
          margin-bottom:2px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function findApplicationButton(header) {
    return Array.from(header.querySelectorAll("button, a, [role='button']"))
      .find(el => /\+?\s*application/i.test((el.textContent || "").replace(/\s+/g, " ").trim())) || null;
  }

  function arrangeHeaderActions() {
    const dashboard = document.getElementById("view-dashboard");
    const header = dashboard?.querySelector(".view-header");
    if (!header) return;

    let actions = header.querySelector(`#${ACTIONS_ID}`);
    if (!actions) {
      actions = document.createElement("div");
      actions.id = ACTIONS_ID;
      header.appendChild(actions);
    }

    const sync = document.getElementById(SYNC_ID);
    if (sync && sync.parentElement !== actions) actions.insertBefore(sync, actions.firstChild);

    const application = findApplicationButton(header);
    if (application && application !== actions && application.parentElement !== actions) {
      application.classList.add("glueful-approved-application");
      actions.appendChild(application);
    }

    if (sync) sync.classList.toggle("glueful-gmail-show", sync.style.display !== "none");
  }

  function setGreeting() {
    const title = document.querySelector("#view-dashboard .view-title");
    if (!title) return;
    if (!title.dataset.gluefulGreetingSet) title.dataset.gluefulGreetingSet = "1";

    try {
      const client = window.supabaseClient;
      if (client?.auth?.getUser) {
        client.auth.getUser().then(({ data }) => {
          const user = data?.user;
          const meta = user?.user_metadata || {};
          const raw = meta.full_name || meta.name || meta.first_name || "";
          const name = String(raw).trim().split(/\s+/)[0];
          if (name) title.textContent = `Hi ${name} 👋`;
        }).catch(() => {});
      }
    } catch (_) {}

    if (!title.textContent.trim() || /^dashboard$/i.test(title.textContent.trim())) {
      title.textContent = "";
    }
  }

  function sync() {
    if (!dashboardActive()) return;
    installStyle();
    setGreeting();
    arrangeHeaderActions();
    if (window.matchMedia && window.matchMedia("(max-width:700px)").matches) {
      const subtitle = document.querySelector("#view-dashboard .view-subtitle");
      if (subtitle) subtitle.style.setProperty("display", "none", "important");
    }
  }

  function start() {
    sync();
    [300, 800, 1600, 3000].forEach(t => setTimeout(sync, t));
    const observer = new MutationObserver(() => requestAnimationFrame(sync));
    observer.observe(document.body, { subtree:true, childList:true, attributes:true, attributeFilter:["class","style","hidden"] });
    window.addEventListener("resize", sync, { passive:true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once:true });
  else start();
})();


/* glueful-dashboard-job-network-removal-v1.js */
/* Glueful dashboard cleanup v1 — permanently remove the Job Network panel from Dashboard. */
(function(){
  'use strict';
  var DONE='data-glueful-job-network-removed';

  function hideNetwork(){
    var dashboard=document.getElementById('view-dashboard');
    if(!dashboard) return;

    var nodes=dashboard.querySelectorAll('h1,h2,h3,h4,h5,h6,div,span');
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      if(el.children.length!==0) continue;
      var label=(el.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
      if(label!=='job network') continue;

      var best=null;
      var p=el;
      for(var depth=0;p&&depth<10;depth++,p=p.parentElement){
        var text=(p.textContent||'').replace(/\s+/g,' ').toLowerCase();
        var score=0;
        if(text.indexOf('company discovery')>=0) score++;
        if(text.indexOf('source health')>=0) score++;
        if(text.indexOf('active jobs')>=0) score++;
        if(text.indexOf('jobs added')>=0) score++;
        if(text.indexOf('healthy sources')>=0) score++;
        if(score>=3){best=p;break;}
      }

      if(best){
        best.style.setProperty('display','none','important');
        best.setAttribute(DONE,'1');
      }else{
        el.style.setProperty('display','none','important');
      }
    }
  }

  function start(){
    hideNetwork();
    var observer=new MutationObserver(function(){hideNetwork()});
    observer.observe(document.body,{subtree:true,childList:true});
    [100,300,700,1500,3000,6000,10000].forEach(function(t){setTimeout(hideNetwork,t)});
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-apple-v1.js */
/* Glueful Dashboard Apple V1
 * Visual-only dashboard redesign. Existing feature logic, navigation,
 * data sources, and controls remain untouched.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_APPLE_V1__) return;
  window.__GLUEFUL_DASHBOARD_APPLE_V1__=true;

  const STYLE_ID='glueful-dashboard-apple-style-v1';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
      :root{
        --gf-a-bg:#f5f5f7;
        --gf-a-surface:#ffffff;
        --gf-a-text:#1d1d1f;
        --gf-a-muted:#6e6e73;
        --gf-a-line:#e5e5ea;
        --gf-a-blue:#0071e3;
        --gf-a-shadow:0 10px 30px rgba(0,0,0,.045);
      }

      body.glueful-apple-dashboard{
        background:var(--gf-a-bg)!important;
        color:var(--gf-a-text)!important;
        font-family:Inter,-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",sans-serif!important;
        -webkit-font-smoothing:antialiased!important;
      }

      /* Desktop/tablet: never impose a second fixed shell. Existing navigation
         owns its geometry; this layer only styles the dashboard content. */
      body.glueful-apple-dashboard #view-dashboard{
        box-sizing:border-box!important;
        color:var(--gf-a-text)!important;
      }

      body.glueful-apple-dashboard #view-dashboard .view-header{
        display:flex!important;
        align-items:flex-end!important;
        justify-content:space-between!important;
        gap:20px!important;
        padding:8px 0 20px!important;
        margin:0!important;
        border:0!important;
      }
      body.glueful-apple-dashboard #view-dashboard .view-title{
        margin:0!important;
        color:var(--gf-a-text)!important;
        font-size:34px!important;
        line-height:1.08!important;
        font-weight:700!important;
        letter-spacing:-.045em!important;
      }
      body.glueful-apple-dashboard #view-dashboard .view-subtitle{
        margin:7px 0 0!important;
        color:var(--gf-a-muted)!important;
        font-size:14px!important;
        line-height:1.4!important;
      }

      body.glueful-apple-dashboard #view-dashboard .stat-grid,
      body.glueful-apple-dashboard #view-dashboard .stats-grid{
        display:grid!important;
        grid-template-columns:repeat(4,minmax(0,1fr))!important;
        gap:14px!important;
        margin:0 0 18px!important;
      }
      body.glueful-apple-dashboard #view-dashboard .stat-card{
        min-width:0!important;
        min-height:128px!important;
        padding:20px!important;
        box-sizing:border-box!important;
        background:var(--gf-a-surface)!important;
        color:var(--gf-a-text)!important;
        border:1px solid var(--gf-a-line)!important;
        border-radius:20px!important;
        box-shadow:var(--gf-a-shadow)!important;
      }
      body.glueful-apple-dashboard #view-dashboard .stat-card *{
        color:inherit;
      }
      body.glueful-apple-dashboard #view-dashboard .stat-card .stat-label{
        color:var(--gf-a-muted)!important;
        font-size:13px!important;
        font-weight:600!important;
        line-height:1.2!important;
      }
      body.glueful-apple-dashboard #view-dashboard .stat-card .stat-value{
        margin:12px 0 6px!important;
        color:var(--gf-a-text)!important;
        font-size:34px!important;
        line-height:1!important;
        font-weight:700!important;
        letter-spacing:-.045em!important;
      }
      body.glueful-apple-dashboard #view-dashboard .stat-card .stat-meta,
      body.glueful-apple-dashboard #view-dashboard .stat-card .stat-description{
        color:var(--gf-a-muted)!important;
        font-size:11px!important;
        line-height:1.3!important;
      }

      body.glueful-apple-dashboard #view-dashboard .heat-card,
      body.glueful-apple-dashboard #view-dashboard .card{
        background:var(--gf-a-surface)!important;
        color:var(--gf-a-text)!important;
        border:1px solid var(--gf-a-line)!important;
        border-radius:20px!important;
        box-shadow:var(--gf-a-shadow)!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-card{
        padding:20px!important;
        margin-bottom:18px!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-card .activity-month,
      body.glueful-apple-dashboard #view-dashboard .heat-card .section-title{
        color:var(--gf-a-text)!important;
      }

      /* Existing dashboard sections become clean Apple-like content blocks. */
      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{
        margin-top:18px!important;
        margin-bottom:30px!important;
      }
      body.glueful-apple-dashboard #view-dashboard .section-title{
        color:var(--gf-a-text)!important;
        font-size:20px!important;
        line-height:1.2!important;
        font-weight:700!important;
        letter-spacing:-.025em!important;
      }
      body.glueful-apple-dashboard #view-dashboard .empty-state{
        background:var(--gf-a-surface)!important;
        border:1px solid var(--gf-a-line)!important;
        border-radius:18px!important;
        color:var(--gf-a-muted)!important;
      }

      /* Keep all existing buttons/links usable while giving them one visual language. */
      body.glueful-apple-dashboard #view-dashboard button,
      body.glueful-apple-dashboard #view-dashboard .button,
      body.glueful-apple-dashboard #view-dashboard [role="button"]{
        border-radius:12px!important;
        transition:background-color .15s ease,box-shadow .15s ease,transform .15s ease!important;
      }
      body.glueful-apple-dashboard #view-dashboard input,
      body.glueful-apple-dashboard #view-dashboard select,
      body.glueful-apple-dashboard #view-dashboard textarea{
        background:#fff!important;
        color:var(--gf-a-text)!important;
        border:1px solid #d2d2d7!important;
        border-radius:12px!important;
        box-shadow:none!important;
      }
      body.glueful-apple-dashboard #view-dashboard input:focus,
      body.glueful-apple-dashboard #view-dashboard select:focus,
      body.glueful-apple-dashboard #view-dashboard textarea:focus{
        outline:none!important;
        border-color:#8ab8e8!important;
        box-shadow:0 0 0 3px rgba(0,113,227,.12)!important;
      }

      /* A compact attention strip is generated only when the dashboard has
         actionable counts; it never replaces or alters existing controls. */
      #glueful-dashboard-attention-v1{
        display:grid;
        grid-template-columns:minmax(0,1.6fr) minmax(220px,.7fr);
        gap:14px;
        margin:0 0 18px;
      }
      #glueful-dashboard-attention-v1 .gf-attention,
      #glueful-dashboard-attention-v1 .gf-search-health{
        min-width:0;
        box-sizing:border-box;
        padding:20px;
        background:#fff;
        border:1px solid var(--gf-a-line);
        border-radius:20px;
        box-shadow:var(--gf-a-shadow);
      }
      #glueful-dashboard-attention-v1 .gf-kicker{
        color:var(--gf-a-muted);
        font-size:12px;
        font-weight:600;
        margin-bottom:7px;
      }
      #glueful-dashboard-attention-v1 .gf-heading{
        color:var(--gf-a-text);
        font-size:19px;
        font-weight:700;
        letter-spacing:-.025em;
        margin:0 0 5px;
      }
      #glueful-dashboard-attention-v1 .gf-copy{
        color:var(--gf-a-muted);
        font-size:12px;
        line-height:1.45;
        margin:0;
      }
      #glueful-dashboard-attention-v1 .gf-health-value{
        color:var(--gf-a-text);
        font-size:28px;
        line-height:1;
        font-weight:700;
        letter-spacing:-.04em;
        margin:5px 0 7px;
      }
      #glueful-dashboard-attention-v1 .gf-pill{
        display:inline-flex;
        align-items:center;
        min-height:28px;
        padding:0 10px;
        border-radius:999px;
        background:#f2f2f7;
        color:#3a3a3c;
        font-size:11px;
        font-weight:600;
      }

      @media(max-width:1100px){
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          grid-template-columns:repeat(2,minmax(0,1fr))!important;
        }
        #glueful-dashboard-attention-v1{grid-template-columns:1fr 1fr}
      }

      @media(max-width:700px){
        body.glueful-apple-dashboard #view-dashboard .view-header{
          display:block!important;
          padding:4px 0 14px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-title{
          font-size:25px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .view-subtitle{
          font-size:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          grid-template-columns:repeat(2,minmax(0,1fr))!important;
          gap:9px!important;
          margin-bottom:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-card{
          min-height:104px!important;
          padding:14px!important;
          border-radius:17px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-label{font-size:11px!important}
        body.glueful-apple-dashboard #view-dashboard .stat-card .stat-value{
          font-size:27px!important;
          margin:9px 0 5px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-card{padding:14px!important;border-radius:17px!important}
        #glueful-dashboard-attention-v1{
          grid-template-columns:1fr;
          gap:9px;
          margin-bottom:12px;
        }
        #glueful-dashboard-attention-v1 .gf-attention,
        #glueful-dashboard-attention-v1 .gf-search-health{
          padding:15px;
          border-radius:17px;
        }
      }

      @media(prefers-reduced-motion:reduce){
        body.glueful-apple-dashboard #view-dashboard button,
        body.glueful-apple-dashboard #view-dashboard .button,
        body.glueful-apple-dashboard #view-dashboard [role="button"]{transition:none!important}
      }
    `;
    document.head.appendChild(style);
  }

  function dashboard(){
    return document.getElementById('view-dashboard');
  }

  function active(){
    const d=dashboard();
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function number(text){
    const m=String(text||'').replace(/,/g,'').match(/\b(\d+(?:\.\d+)?)\b/);
    return m?Number(m[1]):0;
  }

  function renderAttention(){
    const d=dashboard();
    if(!d||!active()) return;

    let host=d.querySelector('#glueful-dashboard-attention-v1');
    if(!host){
      host=document.createElement('div');
      host.id='glueful-dashboard-attention-v1';
      const grid=d.querySelector('.stat-grid,.stats-grid');
      if(grid&&grid.parentElement) grid.parentElement.insertBefore(host,grid.nextSibling);
      else return;
    }

    const cards=Array.from(d.querySelectorAll('.stat-card'));
    let total=0,activeCount=0,interviews=0,offers=0;
    cards.forEach(card=>{
      const text=(card.textContent||'').replace(/\s+/g,' ').toLowerCase();
      const n=number(text);
      if(/total|application/.test(text)&&total===0) total=n;
      if(/active/.test(text)) activeCount=n;
      if(/interview/.test(text)) interviews=n;
      if(/offer/.test(text)) offers=n;
    });

    const attention=interviews>0?`${interviews} interview${interviews===1?'':'s'} to prepare for`:activeCount>0?`${activeCount} active application${activeCount===1?'':'s'} in progress`:'Keep your pipeline moving';
    const health=total>0?Math.round(((activeCount+interviews+offers)/Math.max(1,total))*100):0;

    host.innerHTML=`
      <section class="gf-attention">
        <div class="gf-kicker">NEEDS ATTENTION</div>
        <h2 class="gf-heading">${attention}</h2>
        <p class="gf-copy">Stay focused on the applications that need your next action.</p>
      </section>
      <section class="gf-search-health">
        <div class="gf-kicker">APPLICATION PIPELINE</div>
        <div class="gf-health-value">${health}%</div>
        <p class="gf-copy">${total?`Based on ${total} application${total===1?'':'s'} in your current dashboard.`:'Add an application to start tracking your pipeline.'}</p>
        <span class="gf-pill">Live from your existing data</span>
      </section>`;
  }

  function sync(){
    install();
    const on=active();
    document.body.classList.toggle('glueful-apple-dashboard',on);
    if(on) renderAttention();
  }

  function start(){
    install();
    sync();
    document.addEventListener('click',function(){setTimeout(sync,250);},true);
    window.addEventListener('resize',sync,{passive:true});
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-apple-layout-v1.js */
/* Glueful Dashboard Apple Layout V1
 * Visual-only layout correction. Does not replace dashboard markup or logic.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_APPLE_LAYOUT_V1__) return;
  window.__GLUEFUL_DASHBOARD_APPLE_LAYOUT_V1__=true;

  const STYLE_ID='glueful-dashboard-apple-layout-v1';
  const SHELL_CLASS='glueful-dashboard-wide-shell-v1';

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
      /* Use a readable Apple-like content width instead of the old narrow shell. */
      @media (min-width:701px){
        body.glueful-apple-dashboard #view-dashboard{
          width:calc(100% - 48px)!important;
          max-width:1240px!important;
          margin-left:auto!important;
          margin-right:auto!important;
          box-sizing:border-box!important;
        }
        body.glueful-apple-dashboard .${SHELL_CLASS}{
          width:100%!important;
          max-width:none!important;
          min-width:0!important;
          box-sizing:border-box!important;
          align-self:stretch!important;
        }
      }

      /* Desktop/tablet application summary stays balanced as the window grows. */
      @media (min-width:1101px){
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          grid-template-columns:repeat(4,minmax(0,1fr))!important;
        }
      }

      /* Compact activity grid; existing cells/data remain untouched. */
      body.glueful-apple-dashboard #view-dashboard .heat-grid{
        display:grid!important;
        grid-template-columns:repeat(7,minmax(0,1fr))!important;
        grid-auto-rows:28px!important;
        grid-auto-flow:row!important;
        gap:5px!important;
        align-content:start!important;
        align-items:stretch!important;
        width:100%!important;
        height:auto!important;
        min-height:0!important;
        box-sizing:border-box!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-grid > *{
        height:28px!important;
        min-height:28px!important;
        max-height:28px!important;
        min-width:0!important;
        box-sizing:border-box!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-cell{
        width:100%!important;
        height:28px!important;
        min-height:28px!important;
        max-height:28px!important;
        aspect-ratio:auto!important;
        border-radius:7px!important;
        box-sizing:border-box!important;
        margin:0!important;
      }

      body.glueful-apple-dashboard #view-dashboard .heat-card{
        padding:18px!important;
        overflow:hidden!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-card .activity-label{
        font-size:10px!important;
        line-height:1.2!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-card .activity-month{
        font-size:18px!important;
        line-height:1.15!important;
      }
      body.glueful-apple-dashboard #view-dashboard .heat-card .heat-legend,
      body.glueful-apple-dashboard #view-dashboard .heat-card .heat-hint{
        font-size:10px!important;
      }

      @media (max-width:700px){
        body.glueful-apple-dashboard #view-dashboard{
          width:100%!important;
          max-width:none!important;
          margin-left:0!important;
          margin-right:0!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-grid{
          grid-auto-rows:29px!important;
          gap:4px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .heat-grid > *,
        body.glueful-apple-dashboard #view-dashboard .heat-cell{
          height:29px!important;
          min-height:29px!important;
          max-height:29px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function widenShell(){
    if(window.matchMedia && !window.matchMedia('(min-width:701px)').matches) return;
    const d=document.getElementById('view-dashboard');
    if(!d) return;
    let node=d.parentElement;
    let depth=0;
    while(node && node !== document.body && depth < 5){
      const rect=node.getBoundingClientRect();
      if(rect.width < Math.min(window.innerWidth - 80, 1000)){
        node.classList.add(SHELL_CLASS);
        break;
      }
      node=node.parentElement;
      depth++;
    }
  }

  function sync(){
    install();
    const on=active();
    document.body.classList.toggle('glueful-apple-dashboard',on);
    if(on) widenShell();
  }

  function start(){
    sync();
    document.addEventListener('click',function(){setTimeout(sync,250);},true);
    window.addEventListener('resize',sync,{passive:true});
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-reference-step1-v1.js */
/* Glueful Dashboard Reference Step 1
 * Aligns the existing dashboard with the approved reference direction.
 * Step 1 removes the legacy activity calendar from the dashboard and
 * gives Upcoming Interviews the visual priority used by the reference.
 * Existing data, navigation, and interview/application behavior remain intact.
 */
(function(){
  'use strict';
  const STYLE_ID='glueful-dashboard-reference-step1-v1';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP1_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP1_V1__=true;

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
      /* The approved reference dashboard does not use the large activity
         calendar. Keep its underlying data/handlers intact, but remove the
         visual block so the dashboard can prioritize applications/interviews. */
      body.glueful-apple-dashboard #view-dashboard .heat-card{
        display:none!important;
      }

      /* Upcoming Interviews becomes the next primary dashboard section. */
      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{
        margin:18px 0 30px!important;
        padding:0!important;
      }

      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews .section-title{
        margin:0 0 10px!important;
        font-size:18px!important;
        line-height:1.2!important;
        font-weight:700!important;
        letter-spacing:-.02em!important;
      }

      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews .empty-state{
        min-height:88px!important;
        padding:18px!important;
        box-sizing:border-box!important;
        border-radius:16px!important;
      }

      @media(max-width:700px){
        body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{
          margin:12px 0 22px!important;
        }
        body.glueful-apple-dashboard #view-dashboard #dashboard-interviews .section-title{
          font-size:15px!important;
          margin-bottom:8px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function sync(){
    install();
    document.body.classList.toggle('glueful-dashboard-reference-step1',active());
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',sync,{once:true});
  }else{
    sync();
  }
})();


/* glueful-dashboard-reference-step2-v1.js */
/* Glueful Dashboard Reference Step 2
 * Desktop navigation shell only. Reuses the existing sidebar/drawer and its
 * existing navigation handlers; this changes presentation, not behavior.
 */
(function(){
  'use strict';
  const STYLE_ID='glueful-dashboard-reference-step2-v1-style';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP2_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP2_V1__=true;

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
      @media (min-width:1101px){
        body.glueful-apple-dashboard{
          overflow-x:hidden!important;
          background:#f5f5f7!important;
        }

        /* Turn the existing navigation surface into the reference sidebar. */
        body.glueful-apple-dashboard .sidebar,
        body.glueful-apple-dashboard .side-nav,
        body.glueful-apple-dashboard .app-sidebar,
        body.glueful-apple-dashboard #glueful-drawer{
          display:flex!important;
          visibility:visible!important;
          opacity:1!important;
          position:fixed!important;
          left:0!important;
          top:0!important;
          bottom:0!important;
          width:236px!important;
          min-width:236px!important;
          max-width:236px!important;
          height:100vh!important;
          z-index:1000!important;
          box-sizing:border-box!important;
          flex-direction:column!important;
          transform:none!important;
          background:#fff!important;
          border-right:1px solid #e5e5ea!important;
          box-shadow:none!important;
          border-radius:0!important;
          overflow-y:auto!important;
          overflow-x:hidden!important;
        }

        /* Existing drawer overlays/backdrops must not cover the application. */
        body.glueful-apple-dashboard .drawer-overlay,
        body.glueful-apple-dashboard .sidebar-overlay,
        body.glueful-apple-dashboard #drawer-overlay{
          display:none!important;
        }

        /* Desktop uses the sidebar; the mobile bottom navigation stays intact. */
        body.glueful-apple-dashboard .bottom-nav{
          display:none!important;
        }

        body.glueful-apple-dashboard #view-dashboard,
        body.glueful-apple-dashboard #view-jobs,
        body.glueful-apple-dashboard #view-applications,
        body.glueful-apple-dashboard #view-interviews,
        body.glueful-apple-dashboard #view-profile,
        body.glueful-apple-dashboard #view-saved-jobs,
        body.glueful-apple-dashboard #view-settings{
          width:min(1200px,calc(100vw - 284px))!important;
          max-width:1200px!important;
          margin-left:260px!important;
          margin-right:24px!important;
          box-sizing:border-box!important;
        }

        body.glueful-apple-dashboard #view-dashboard{
          padding-top:24px!important;
          padding-bottom:32px!important;
        }

        /* The desktop reference has no dashboard-local hamburger. */
        body.glueful-apple-dashboard #glueful-dashboard-hamburger{
          display:none!important;
        }
      }

      @media(max-width:1100px){
        body.glueful-apple-dashboard #glueful-dashboard-hamburger{
          display:flex!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function sync(){ install(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',sync,{once:true});
  else sync();
})();


/* glueful-dashboard-reference-step3-v1.js */
/* Glueful Dashboard Reference Step 3
 * Desktop stats row only. Reuses the existing applications data source.
 * No existing navigation or application behavior is replaced.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP3_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP3_V1__=true;

  const STYLE_ID='glueful-dashboard-reference-step3-v1-style';
  const CARD_CLASS='glueful-reference-stat-v1';

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      @media(min-width:1101px){
        body.glueful-apple-dashboard #view-dashboard .stat-grid,
        body.glueful-apple-dashboard #view-dashboard .stats-grid{
          grid-template-columns:repeat(5,minmax(0,1fr))!important;
          gap:12px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS}{
          min-height:112px!important;
          padding:16px!important;
          border-radius:16px!important;
          display:flex!important;
          flex-direction:column!important;
          justify-content:flex-start!important;
          overflow:hidden!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS} .stat-label{
          font-size:12px!important;
          font-weight:600!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS} .stat-value{
          font-size:30px!important;
          margin:10px 0 5px!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS} .stat-meta{
          font-size:10px!important;
          line-height:1.25!important;
        }
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS}.gf-rejected .stat-value{color:#e5484d!important}
      }
      @media(max-width:1100px){
        body.glueful-apple-dashboard #view-dashboard .${CARD_CLASS}.gf-active-ref{display:none!important}
      }
    `;
    document.head.appendChild(s);
  }

  function number(text){
    const m=String(text||'').replace(/,/g,'').match(/\b(\d+(?:\.\d+)?)\b/);
    return m?Number(m[1]):0;
  }

  function currentTotal(d){
    let total=0;
    d.querySelectorAll('.stat-card').forEach(c=>{
      const t=(c.textContent||'').replace(/\s+/g,' ').toLowerCase();
      if(/total/.test(t)) total=number(t);
    });
    return total;
  }

  function countFromApplicationView(){
    const v=document.getElementById('view-applications');
    if(!v) return null;
    const text=(v.textContent||'').replace(/\s+/g,' ').toLowerCase();
    const counts={applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};
    Object.keys(counts).forEach(k=>{
      const re=new RegExp('\\b'+k+'\\b','g');
      const m=text.match(re);
      counts[k]=m?m.length:0;
    });
    return counts;
  }

  async function fetchCounts(){
    try{
      if(!window.supabaseClient||!window.supabaseClient.auth) return null;
      const sessionResult=await window.supabaseClient.auth.getSession();
      const user=sessionResult&&sessionResult.data&&sessionResult.data.session&&sessionResult.data.session.user;
      if(!user) return null;
      const result=await window.supabaseClient
        .from('applications')
        .select('status');
      if(result.error||!Array.isArray(result.data)) return null;
      const counts={applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};
      result.data.forEach(row=>{
        const status=String(row&&row.status||'').trim().toLowerCase();
        if(status==='applied') counts.applied++;
        else if(status==='screening') counts.screening++;
        else if(status==='assessment') counts.assessment++;
        else if(status==='interview') counts.interview++;
        else if(status==='offer') counts.offer++;
        else if(status==='rejected') counts.rejected++;
      });
      return counts;
    }catch(_){return null;}
  }

  function render(d,counts){
    const grid=d.querySelector('.stat-grid,.stats-grid');
    if(!grid) return;
    let cards=Array.from(grid.querySelectorAll('.stat-card'));
    if(!cards.length) return;

    const total=currentTotal(d);
    const c=counts||countFromApplicationView()||{applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};
    const derivedTotal=(c.applied+c.screening+c.assessment+c.interview+c.offer+c.rejected)||total;
    const active=c.applied+c.screening+c.assessment;
    const values=[
      ['Total Applications',derivedTotal,'All applications in your dashboard',''],
      ['Active',active,'Applied, screening + assessment','gf-active-ref'],
      ['Interviews',c.interview,'Interview stage',''],
      ['Offers',c.offer,'Offers received',''],
      ['Rejections',c.rejected,'Rejected applications','gf-rejected']
    ];

    while(cards.length<5){
      const clone=cards[0].cloneNode(true);
      grid.appendChild(clone);
      cards.push(clone);
    }

    cards.slice(0,5).forEach((card,i)=>{
      card.classList.add(CARD_CLASS);
      card.classList.toggle('gf-rejected',i===4);
      card.classList.toggle('gf-active-ref',i===1);
      const label=card.querySelector('.stat-label')||card.firstElementChild;
      const value=card.querySelector('.stat-value')||card.querySelector('[class*=value]');
      const meta=card.querySelector('.stat-meta,.stat-description')||card.lastElementChild;
      if(label) label.textContent=values[i][0];
      if(value) value.textContent=String(values[i][1]);
      if(meta) meta.textContent=values[i][2];
    });

    cards.slice(5).forEach(card=>card.style.display='none');
  }

  async function sync(){
    install();
    if(!active()) return;
    const d=document.getElementById('view-dashboard');
    if(!d) return;
    render(d,null);
    const counts=await fetchCounts();
    if(active()) render(d,counts);
  }

  function start(){
    install();
    sync();
    document.addEventListener('click',function(){setTimeout(sync,350);},true);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-reference-step4-v1.js */
/* Glueful Dashboard Reference Step 4
 * Adds the Recent Applications dashboard section from existing application data.
 * Existing application page, navigation, and database behavior remain intact.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP4_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP4_V1__=true;

  const STYLE_ID='glueful-dashboard-reference-step4-v1-style';
  const HOST_ID='glueful-dashboard-recent-applications-v1';

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function escapeHtml(value){
    return String(value==null?'':value)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function pick(row,names){
    for(const name of names){
      if(row && row[name]!=null && String(row[name]).trim()!=='') return row[name];
    }
    return '';
  }

  function formatDate(value){
    if(!value) return '—';
    const d=new Date(value);
    if(Number.isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
  }

  function statusClass(status){
    return String(status||'').toLowerCase().replace(/[^a-z0-9]+/g,'-') || 'unknown';
  }

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      body.glueful-apple-dashboard #${HOST_ID}{
        margin:18px 0 32px;
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-head{
        display:flex;align-items:center;justify-content:space-between;gap:16px;
        margin:0 0 10px;
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-title{
        margin:0;color:#1d1d1f;font-size:20px;line-height:1.2;font-weight:700;
        letter-spacing:-.025em;
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-viewall{
        border:0;background:transparent;color:#0071e3;font:600 12px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
        cursor:pointer;padding:6px 2px;
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-card{
        overflow:hidden;background:#fff;border:1px solid #e5e5ea;border-radius:18px;
        box-shadow:0 10px 30px rgba(0,0,0,.045);
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-table{
        width:100%;border-collapse:collapse;table-layout:fixed;
      }
      body.glueful-apple-dashboard #${HOST_ID} th{
        padding:10px 14px;text-align:left;color:#6e6e73;background:#fafafa;
        font:600 10px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
        border-bottom:1px solid #e5e5ea;
      }
      body.glueful-apple-dashboard #${HOST_ID} td{
        padding:12px 14px;color:#1d1d1f;font:500 11px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
        border-bottom:1px solid #f0f0f2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      }
      body.glueful-apple-dashboard #${HOST_ID} tr:last-child td{border-bottom:0}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-company{font-weight:700}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-role{color:#6e6e73}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status{
        display:inline-flex;align-items:center;padding:4px 8px;border-radius:999px;
        background:#f2f2f7;color:#3a3a3c;font-size:10px;font-weight:700;
      }
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.interview{background:#e6f7ef;color:#16834b}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.offer{background:#e6f7ef;color:#16834b}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.applied{background:#edf2ff;color:#315bdc}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.screening{background:#f0edff;color:#6941d9}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.assessment{background:#fff4df;color:#a56b00}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-status.rejected{background:#ffe9eb;color:#d92d3d}
      body.glueful-apple-dashboard #${HOST_ID} .gf-ra-empty{
        padding:30px 20px;text-align:center;color:#6e6e73;font-size:12px;
      }
      @media(max-width:700px){
        body.glueful-apple-dashboard #${HOST_ID}{margin:12px 0 22px}
        body.glueful-apple-dashboard #${HOST_ID} .gf-ra-title{font-size:15px}
        body.glueful-apple-dashboard #${HOST_ID} th,
        body.glueful-apple-dashboard #${HOST_ID} td{padding:10px 9px;font-size:9px}
        body.glueful-apple-dashboard #${HOST_ID} th:nth-child(3),
        body.glueful-apple-dashboard #${HOST_ID} td:nth-child(3){display:none}
      }
    `;
    document.head.appendChild(s);
  }

  async function fetchApplications(){
    try{
      if(!window.supabaseClient||!window.supabaseClient.auth) return [];
      const session=await window.supabaseClient.auth.getSession();
      const user=session?.data?.session?.user;
      if(!user) return [];
      const result=await window.supabaseClient.from('applications').select('*');
      if(result.error||!Array.isArray(result.data)) return [];
      return result.data.slice().sort((a,b)=>{
        const da=new Date(pick(a,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0;
        const db=new Date(pick(b,['applied_date','appliedDate','created_at','createdAt'])).getTime()||0;
        return db-da;
      }).slice(0,5);
    }catch(_){return []}
  }

  function render(rows){
    const d=document.getElementById('view-dashboard');
    if(!d||!active()) return;
    let host=d.querySelector('#'+HOST_ID);
    if(!host){
      host=document.createElement('section');
      host.id=HOST_ID;
      const interviews=d.querySelector('#dashboard-interviews');
      if(interviews && interviews.parentElement) interviews.parentElement.insertBefore(host,interviews);
      else d.appendChild(host);
    }

    host.innerHTML=`<div class="gf-ra-head"><h2 class="gf-ra-title">Recent Applications</h2><button class="gf-ra-viewall" type="button">View all</button></div><div class="gf-ra-card">${rows.length?`<table class="gf-ra-table"><thead><tr><th>Company</th><th>Role</th><th>Applied</th><th>Status</th><th>Next Action</th></tr></thead><tbody>${rows.map(row=>{
      const company=pick(row,['company','company_name','companyName'])||'Unknown company';
      const role=pick(row,['job_title','jobTitle','role','position'])||'—';
      const applied=pick(row,['applied_date','appliedDate','created_at','createdAt']);
      const status=pick(row,['status','application_status','applicationStatus'])||'—';
      const next=pick(row,['next_action','nextAction','notes'])||'—';
      return `<tr><td class="gf-ra-company">${escapeHtml(company)}</td><td class="gf-ra-role">${escapeHtml(role)}</td><td>${escapeHtml(formatDate(applied))}</td><td><span class="gf-ra-status ${statusClass(status)}">${escapeHtml(status)}</span></td><td>${escapeHtml(next)}</td></tr>`;
    }).join('')}</tbody></table>`:'<div class="gf-ra-empty">No applications to show yet.</div>'}</div>`;
    host.querySelector('.gf-ra-viewall')?.addEventListener('click',function(){
      if(typeof window.drawerNavigate==='function') window.drawerNavigate('applications');
      else if(typeof window.navigateTo==='function') window.navigateTo('applications');
    });
  }

  async function sync(){
    install();
    if(!active()) return;
    render([]);
    const rows=await fetchApplications();
    if(active()) render(rows);
  }

  function start(){
    install();
    sync();
    document.addEventListener('click',function(){setTimeout(sync,400)},true);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* glueful-dashboard-reference-step5-v1.js */
/* Glueful Dashboard Reference Step 5 — stable cleanup
 * Keeps one reference stats row and removes the obsolete dashboard interview shell.
 * Existing application/interview functionality remains untouched.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP5_V1__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP5_V1__=true;
  const STYLE_ID='glueful-dashboard-reference-step5-v1-style';
  const HOST_ID='glueful-reference-stats-v1';
  function active(){const d=document.getElementById('view-dashboard');return !!d&&(d.classList.contains('active')||d.style.display==='block');}
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID}{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:12px!important;margin:0 0 18px!important}
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-card{min-width:0;min-height:112px;padding:16px;background:#fff;border:1px solid #e5e5ea;border-radius:16px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.045)}
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-label{font:600 12px Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#3a3a3c}
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-value{margin:10px 0 5px;font:700 30px/1 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.03em;color:#111}
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-meta{font:500 10px/1.25 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#6e6e73}
      body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-card:last-child .gf-ref-value{color:#e5484d}
      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{display:none!important;height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}
      @media(max-width:1100px){body.glueful-apple-dashboard #view-dashboard .${HOST_ID}{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
      @media(max-width:700px){body.glueful-apple-dashboard #view-dashboard .${HOST_ID}{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-card{min-height:88px;padding:12px}body.glueful-apple-dashboard #view-dashboard .${HOST_ID} .gf-ref-value{font-size:24px}}
    `;document.head.appendChild(s);
  }
  async function getCounts(){
    const c={applied:0,screening:0,assessment:0,interview:0,offer:0,rejected:0};
    try{const sb=window.supabaseClient;if(!sb?.auth)return c;const session=await sb.auth.getSession();if(!session?.data?.session?.user)return c;const r=await sb.from('applications').select('status');if(!r.error&&Array.isArray(r.data))r.data.forEach(row=>{const st=String(row?.status||'').trim().toLowerCase();if(Object.prototype.hasOwnProperty.call(c,st))c[st]++;});}catch(_){ }return c;
  }
  function removeLegacy(d){
    const old=d.querySelector('.stat-grid,.stats-grid');
    if(old) old.style.setProperty('display','none','important');
    const interviews=d.querySelector('#dashboard-interviews');
    if(interviews) interviews.style.setProperty('display','none','important');
    d.querySelectorAll('.section-title').forEach(el=>{
      if(/upcoming\s+interviews/i.test((el.textContent||'').trim()) && !el.closest('#dashboard-interviews')) el.style.setProperty('display','none','important');
    });
  }
  function render(c){
    const d=document.getElementById('view-dashboard');if(!d||!active())return;
    removeLegacy(d);
    let host=d.querySelector('#'+HOST_ID);
    if(!host){host=document.createElement('section');host.id=HOST_ID;host.className=HOST_ID;const old=d.querySelector('.stat-grid,.stats-grid');if(old&&old.parentElement)old.parentElement.insertBefore(host,old);else d.prepend(host);}
    const total=c.applied+c.screening+c.assessment+c.interview+c.offer+c.rejected;
    const activeCount=c.applied+c.screening+c.assessment;
    const cards=[['Total Applications',total,'All applications in your dashboard'],['Active',activeCount,'Applied, screening + assessment'],['Interviews',c.interview,'Interview stage'],['Offers',c.offer,'Offers received'],['Rejections',c.rejected,'Rejected applications']];
    host.innerHTML=cards.map(x=>`<div class="gf-ref-card"><div class="gf-ref-label">${esc(x[0])}</div><div class="gf-ref-value">${esc(x[1])}</div><div class="gf-ref-meta">${esc(x[2])}</div></div>`).join('');
    removeLegacy(d);
  }
  async function sync(){install();if(!active())return;const c=await getCounts();if(active())render(c);}
  function start(){install();sync();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* glueful-dashboard-reference-step6-v1.js */
/* Glueful Dashboard Reference Step 6
 * Removes duplicate dashboard stats rendering and the leftover dashboard interview shell.
 * The actual Interviews view remains untouched.
 */
(function(){
  'use strict';
  if(window.__GLUEFUL_DASHBOARD_REFERENCE_STEP6_V2__) return;
  window.__GLUEFUL_DASHBOARD_REFERENCE_STEP6_V2__=true;

  const STYLE_ID='glueful-dashboard-reference-step6-v2-style';

  function active(){
    const d=document.getElementById('view-dashboard');
    return !!d&&(d.classList.contains('active')||d.style.display==='block');
  }

  function install(){
    if(document.getElementById(STYLE_ID)) return;
    const s=document.createElement('style');
    s.id=STYLE_ID;
    s.textContent=`
      body.glueful-apple-dashboard #view-dashboard #dashboard-interviews{display:none!important;height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important}
      body.glueful-apple-dashboard #view-dashboard .glueful-reference-duplicate-stats{display:none!important}
    `;
    document.head.appendChild(s);
  }

  function cleanup(){
    const d=document.getElementById('view-dashboard');
    if(!d||!active()) return;

    const grids=Array.from(d.querySelectorAll('.stat-grid,.stats-grid'));
    grids.forEach((grid,index)=>{
      if(index>0) grid.classList.add('glueful-reference-duplicate-stats');
    });

    const interviews=d.querySelector('#dashboard-interviews');
    if(interviews){
      interviews.style.display='none';
      interviews.style.height='0';
      interviews.style.minHeight='0';
      interviews.style.margin='0';
      interviews.style.padding='0';
    }

    /* The legacy heading is sometimes outside #dashboard-interviews and is
       rendered as a div rather than h1/h2/h3. Hide only an exact dashboard
       heading match, never arbitrary text containing these words. */
    d.querySelectorAll('*').forEach(el=>{
      if(el===d || el.id===STYLE_ID || el.closest('#'+STYLE_ID)) return;
      const text=(el.textContent||'').trim().replace(/\s+/g,' ').toUpperCase();
      if(text==='UPCOMING INTERVIEWS' && !el.querySelector('*')){
        el.style.display='none';
        el.style.height='0';
        el.style.margin='0';
        el.style.padding='0';
      }
    });
  }

  function sync(){install();if(active())cleanup();}

  function start(){
    install();
    sync();
    document.addEventListener('click',function(){setTimeout(sync,350)},true);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();

