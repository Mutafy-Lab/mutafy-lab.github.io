/**
 * Swappable placeholder brand + color theme loader.
 * Change `active_theme` in /theme.json or pass ?theme=alchemy-obsidian to preview live.
 * Change `brand_name` in /brand.json to rebrand every page instantly.
 */
(function () {
  "use strict";

  function basePrefix() {
    const p = window.location.pathname;
    if (/\/(profit|3d-print|pro-csv|shopee-my|tiktok-shop|1688-landed-cost)\/?/.test(p)) {
      return "../";
    }
    return "./";
  }

  function applyThemeVars(t) {
    if (!t) return;
    const r = document.documentElement.style;
    if (t.bg) r.setProperty("--bg", t.bg);
    if (t.surface) r.setProperty("--surface", t.surface);
    if (t.surface_alt) r.setProperty("--surface-alt", t.surface_alt);
    if (t.ink) r.setProperty("--ink", t.ink);
    if (t.muted) r.setProperty("--muted", t.muted);
    if (t.border) r.setProperty("--border", t.border);
    if (t.accent) r.setProperty("--accent", t.accent);
    if (t.accent_hover) r.setProperty("--accent-hover", t.accent_hover);
    if (t.radius) r.setProperty("--radius", t.radius);
  }

  function mountThemeSwitcher(cfg, activeKey) {
    const foot = document.querySelector("footer.foot");
    if (!foot || document.getElementById("themeSwitcherWrap")) return;
    const wrap = document.createElement("div");
    wrap.id = "themeSwitcherWrap";
    wrap.style.cssText = "display:flex;align-items:center;gap:6px;flex-wrap:wrap;";
    wrap.innerHTML = `<span style="opacity:.75;">Palette:</span>`;
    Object.keys(cfg.themes || {}).forEach(k => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = (cfg.themes[k].label || k).split(" (")[0];
      btn.style.cssText =
        "font-size:11.5px;padding:4px 9px;border-radius:7px;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer;min-height:28px;" +
        (k === activeKey ? "font-weight:700;border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);" : "opacity:.82;");
      btn.addEventListener("click", () => {
        applyThemeVars(cfg.themes[k]);
        try { localStorage.setItem("hustle_theme", k); } catch (_) {}
        wrap.querySelectorAll("button").forEach(b => {
          b.style.borderColor = "var(--border)";
          b.style.boxShadow = "none";
          b.style.fontWeight = "500";
          b.style.opacity = "0.82";
        });
        btn.style.borderColor = "var(--accent)";
        btn.style.boxShadow = "inset 0 0 0 1px var(--accent)";
        btn.style.fontWeight = "700";
        btn.style.opacity = "1";
      });
      wrap.appendChild(btn);
    });
    foot.appendChild(wrap);
  }

  const pref = basePrefix();
  const qp = new URLSearchParams(window.location.search);

  fetch(pref + "theme.json")
    .then(r => r.json())
    .then(cfg => {
      let saved = "";
      try { saved = localStorage.getItem("hustle_theme") || ""; } catch (_) {}
      const key = qp.get("theme") || saved || cfg.active_theme || "clean-swiss";
      const chosen = (cfg.themes && cfg.themes[key]) ? key : cfg.active_theme;
      applyThemeVars(cfg.themes[chosen]);
      mountThemeSwitcher(cfg, chosen);
    })
    .catch(() => {});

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
