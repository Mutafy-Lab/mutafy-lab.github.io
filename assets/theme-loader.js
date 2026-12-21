/**
 * Brand binder & unified currency-cityscape theme bridge for Mutafy.
 * Selecting a currency in the topbar switches BOTH the live converter AND the capital cityscape palette.
 */
(function () {
  "use strict";

  function basePrefix() {
    const p = window.location.pathname;
    if (/\/source\/[^/]+\/?/.test(p)) return "../../";
    if (/\/(source|profit|3d-print|pro-csv|currency-converter|landmarks|shopee-my|shopee-sg|shopee-id|shopee-th|shopee-ph|shopee-vn|tiktok-shop|1688-landed-cost)\/?/.test(p)) {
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
})();
