/**
 * Brand binder, unified currency-cityscape theme bridge & privacy-safe telemetry loader for Mutafy.
 * Selecting a currency in the topbar switches BOTH the live converter AND the capital cityscape palette.
 */
(function () {
  "use strict";

  function basePrefix() {
    const p = window.location.pathname;
    if (/\/source\/[^/]+\/?/.test(p)) return "../../";
    if (/\/(source|profit|3d-print|pro-csv|currency-converter|landmarks|shopee-my|shopee-sg|shopee-id|shopee-th|shopee-ph|shopee-vn|tiktok-shop|1688-landed-cost|admin|aeo-audit|my-sg-payroll|scrapling-mcp|actors|health-check)\/?/.test(p)) {
      return "../";
    }
    return "./";
  }

  const pref = basePrefix();
  fetch(pref + "brand.json")
    .then(r => r.json())
    .then(b => {
      document.querySelectorAll("[data-brand-name]").forEach(el => { el.textContent = b.brand_name; });
      document.querySelectorAll("[data-polar-csv]").forEach(el => { el.href = b.polar_pro_csv_checkout; });
      document.querySelectorAll("[data-polar-maker]").forEach(el => { el.href = b.polar_maker_kit_checkout; });
      document.querySelectorAll("[data-apify-link]").forEach(el => { el.href = b.apify_actor_url; });
    })
    .catch(() => {});

  if (!/^\/admin(\/|$)/.test(window.location.pathname)) {
    if (!window.__MUTAFY_TELEMETRY_LOADED__) {
      const s = document.createElement("script");
      s.src = pref + "assets/telemetry.js";
      s.async = true;
      document.head.appendChild(s);
    }
    if (!window.__MUTAFY_OMNIBOX_LOADED__) {
      const o = document.createElement("script");
      o.src = pref + "assets/omnibox.js";
      o.async = true;
      document.head.appendChild(o);
    }
  }
})();
