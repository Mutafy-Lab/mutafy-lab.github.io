/**
 * Pan-Asia & Global Cross-Border FX + 14-Market Preset Engine + Universal Global FX Drawer
 * + Bidirectional Currency <-> Capital Cityscape <-> Calculator Sync (All 13 Pages!).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyFX = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CURRENCIES = {
    MYR: { code: "MYR", symbol: "RM",  name: "Malaysian Ringgit",   capital: "Kuala Lumpur", flag: "🇲🇾", decimals: 2, perUsd: 4.46 },
    SGD: { code: "SGD", symbol: "S$",  name: "Singapore Dollar",    capital: "Singapore",    flag: "🇸🇬", decimals: 2, perUsd: 1.35 },
    IDR: { code: "IDR", symbol: "Rp",  name: "Indonesian Rupiah",   capital: "Jakarta",      flag: "🇮🇩", decimals: 0, perUsd: 16150 },
    THB: { code: "THB", symbol: "฿",   name: "Thai Baht",           capital: "Bangkok",      flag: "🇹🇭", decimals: 2, perUsd: 34.40 },
    PHP: { code: "PHP", symbol: "₱",   name: "Philippine Peso",     capital: "Manila",       flag: "🇵🇭", decimals: 2, perUsd: 58.60 },
    VND: { code: "VND", symbol: "₫",   name: "Vietnamese Dong",     capital: "Hanoi",        flag: "🇻🇳", decimals: 0, perUsd: 25400 },
    TWD: { code: "TWD", symbol: "NT$", name: "New Taiwan Dollar",   capital: "Taipei",       flag: "🇹🇼", decimals: 0, perUsd: 32.60 },
    HKD: { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar",    capital: "Hong Kong",    flag: "🇭🇰", decimals: 2, perUsd: 7.78 },
    JPY: { code: "JPY", symbol: "¥",   name: "Japanese Yen",        capital: "Tokyo",        flag: "🇯🇵", decimals: 0, perUsd: 155.0 },
    KRW: { code: "KRW", symbol: "₩",   name: "South Korean Won",    capital: "Seoul",        flag: "🇰🇷", decimals: 0, perUsd: 1435 },
    CNY: { code: "CNY", symbol: "¥",   name: "Chinese Yuan (1688)", capital: "Beijing",      flag: "🇨🇳", decimals: 2, perUsd: 7.26 },
    INR: { code: "INR", symbol: "₹",   name: "Indian Rupee",        capital: "New Delhi",    flag: "🇮🇳", decimals: 2, perUsd: 85.20 },
    USD: { code: "USD", symbol: "$",   name: "US Dollar",           capital: "Washington",   flag: "🇺🇸", decimals: 2, perUsd: 1.00 },
    GBP: { code: "GBP", symbol: "£",   name: "British Pound",       capital: "London",       flag: "🇬🇧", decimals: 2, perUsd: 0.79 }
  };

  // Every single one of the 14 currencies maps cleanly to a locally calibrated 2026 marketplace preset!
  const MARKET_PRESETS = {
    shopee_my: {
      id: "shopee_my", name: "Shopee MY", short: "Shopee MY", region: "Malaysia", flag: "🇲🇾", currency: "MYR",
      badge: "Shopee MY · 8% SST + RM0.50",
      fxFromCny: 0.62, duty: 10, commission: 7.5, txn: 3.5, prog: 5.5, aff: 0, flat: 0.50, tax: 8,
      pack: 2.20, ad: 5.00, ret: 4, sell: 49.90, cogs: 16.00, sellMax: 250, cogsMax: 150, adMax: 60, step: 0.5
    },
    shopee_sg: {
      id: "shopee_sg", name: "Shopee SG", short: "Shopee SG", region: "Singapore", flag: "🇸🇬", currency: "SGD",
      badge: "Shopee SG · 9% GST on Fees",
      fxFromCny: 0.19, duty: 9, commission: 6.0, txn: 2.18, prog: 4.5, aff: 0, flat: 0.30, tax: 9,
      pack: 1.20, ad: 2.50, ret: 3, sell: 24.90, cogs: 6.20, sellMax: 150, cogsMax: 80, adMax: 30, step: 0.5
    },
    shopee_id: {
      id: "shopee_id", name: "Shopee ID", short: "Shopee ID", region: "Indonesia", flag: "🇮🇩", currency: "IDR",
      badge: "Shopee ID · 11% PPN + Gratis Ongkir",
      fxFromCny: 2225, duty: 11, commission: 6.5, txn: 2.0, prog: 4.5, aff: 0, flat: 1250, tax: 11,
      pack: 6500, ad: 18000, ret: 5, sell: 149000, cogs: 48000, sellMax: 800000, cogsMax: 450000, adMax: 150000, step: 1000
    },
    shopee_th: {
      id: "shopee_th", name: "Shopee TH", short: "Shopee TH", region: "Thailand", flag: "🇹🇭", currency: "THB",
      badge: "Shopee TH · 7% VAT on Fees",
      fxFromCny: 4.74, duty: 7, commission: 5.35, txn: 3.21, prog: 4.28, aff: 0, flat: 0, tax: 7,
      pack: 18, ad: 38, ret: 4, sell: 399, cogs: 125, sellMax: 2000, cogsMax: 1200, adMax: 400, step: 5
    },
    shopee_ph: {
      id: "shopee_ph", name: "Shopee PH", short: "Shopee PH", region: "Philippines", flag: "🇵🇭", currency: "PHP",
      badge: "Shopee PH · 12% VAT + ₱5 Fee",
      fxFromCny: 8.07, duty: 12, commission: 6.5, txn: 2.24, prog: 4.5, aff: 0, flat: 5, tax: 12,
      pack: 25, ad: 55, ret: 6, sell: 599, cogs: 195, sellMax: 3000, cogsMax: 1800, adMax: 600, step: 10
    },
    shopee_vn: {
      id: "shopee_vn", name: "Shopee VN", short: "Shopee VN", region: "Vietnam", flag: "🇻🇳", currency: "VND",
      badge: "Shopee VN · 10% VAT + Freeship Xtra",
      fxFromCny: 3500, duty: 10, commission: 4.0, txn: 4.91, prog: 6.0, aff: 0, flat: 0, tax: 10,
      pack: 12000, ad: 28000, ret: 5, sell: 249000, cogs: 82000, sellMax: 1500000, cogsMax: 900000, adMax: 300000, step: 5000
    },
    shopee_tw: {
      id: "shopee_tw", name: "Shopee TW", short: "Shopee TW", region: "Taiwan", flag: "🇹🇼", currency: "TWD",
      badge: "Shopee TW 蝦皮 · 5% VAT + 免運",
      fxFromCny: 4.50, duty: 5, commission: 5.5, txn: 2.0, prog: 5.0, aff: 0, flat: 0, tax: 5,
      pack: 22, ad: 45, ret: 3, sell: 499, cogs: 165, sellMax: 2500, cogsMax: 1500, adMax: 500, step: 10
    },
    hktv_hk: {
      id: "hktv_hk", name: "HKTVmall HK", short: "HKTVmall HK", region: "Hong Kong", flag: "🇭🇰", currency: "HKD",
      badge: "HKTVmall / Cross-Border HK · 0% VAT",
      fxFromCny: 1.07, duty: 0, commission: 8.0, txn: 2.5, prog: 2.0, aff: 0, flat: 0, tax: 0,
      pack: 12, ad: 18, ret: 3, sell: 148, cogs: 46, sellMax: 800, cogsMax: 450, adMax: 150, step: 2
    },
    rakuten_jp: {
      id: "rakuten_jp", name: "Rakuten / Mercari JP", short: "Mercari JP", region: "Japan", flag: "🇯🇵", currency: "JPY",
      badge: "Japan Marketplace · 10% Tax on Fees",
      fxFromCny: 21.4, duty: 10, commission: 10.0, txn: 3.0, prog: 1.0, aff: 0, flat: 0, tax: 10,
      pack: 210, ad: 320, ret: 2, sell: 2980, cogs: 920, sellMax: 15000, cogsMax: 8000, adMax: 3000, step: 50
    },
    coupang_kr: {
      id: "coupang_kr", name: "Coupang / Naver KR", short: "Coupang KR", region: "South Korea", flag: "🇰🇷", currency: "KRW",
      badge: "Coupang / Naver KR · 10% VAT on Fees",
      fxFromCny: 198, duty: 10, commission: 8.8, txn: 3.0, prog: 2.0, aff: 0, flat: 0, tax: 10,
      pack: 2500, ad: 3500, ret: 4, sell: 29900, cogs: 9500, sellMax: 150000, cogsMax: 80000, adMax: 30000, step: 500
    },
    taobao_cn: {
      id: "taobao_cn", name: "Taobao / Douyin CN", short: "Douyin CN", region: "China", flag: "🇨🇳", currency: "CNY",
      badge: "Douyin / Taobao CN · 5% Comm + 0.6% Txn",
      fxFromCny: 1.00, duty: 0, commission: 5.0, txn: 0.6, prog: 2.0, aff: 10.0, flat: 0, tax: 0,
      pack: 3.50, ad: 8.00, ret: 6, sell: 69.90, cogs: 18.00, sellMax: 350, cogsMax: 200, adMax: 80, step: 1
    },
    amazon_in: {
      id: "amazon_in", name: "Amazon / Flipkart IN", short: "Amazon IN", region: "India", flag: "🇮🇳", currency: "INR",
      badge: "India Marketplace · 18% GST on Fees",
      fxFromCny: 11.75, duty: 18, commission: 9.0, txn: 2.0, prog: 3.0, aff: 0, flat: 25, tax: 18,
      pack: 45, ad: 95, ret: 7, sell: 899, cogs: 280, sellMax: 4500, cogsMax: 2500, adMax: 800, step: 10
    },
    tiktok_my: {
      id: "tiktok_my", name: "TikTok MY", short: "TikTok MY", region: "Malaysia", flag: "🇲🇾", currency: "MYR",
      badge: "TikTok MY · 12% Aff + 8% SST",
      fxFromCny: 0.62, duty: 10, commission: 6.5, txn: 3.5, prog: 3.0, aff: 12.0, flat: 0.50, tax: 8,
      pack: 2.20, ad: 4.00, ret: 4, sell: 49.90, cogs: 16.00, sellMax: 250, cogsMax: 150, adMax: 60, step: 0.5
    },
    tiktok_us: {
      id: "tiktok_us", name: "TikTok US", short: "TikTok US", region: "United States", flag: "🇺🇸", currency: "USD",
      badge: "TikTok US · 15% Affiliate",
      fxFromCny: 0.14, duty: 15, commission: 6.0, txn: 2.9, prog: 0.0, aff: 15.0, flat: 0.30, tax: 0,
      pack: 4.50, ad: 4.00, ret: 4, sell: 29.99, cogs: 6.50, sellMax: 150, cogsMax: 80, adMax: 40, step: 0.5
    },
    tiktok_uk: {
      id: "tiktok_uk", name: "TikTok UK", short: "TikTok UK", region: "United Kingdom", flag: "🇬🇧", currency: "GBP",
      badge: "TikTok UK · 20% VAT + 10% Affiliate",
      fxFromCny: 0.11, duty: 20, commission: 9.0, txn: 2.5, prog: 0.0, aff: 10.0, flat: 0.30, tax: 20,
      pack: 3.20, ad: 3.50, ret: 5, sell: 24.99, cogs: 5.80, sellMax: 120, cogsMax: 65, adMax: 35, step: 0.5
    },
    lazada_my: {
      id: "lazada_my", name: "Lazada MY", short: "Lazada MY", region: "Malaysia", flag: "🇲🇾", currency: "MYR",
      badge: "Lazada MY · 8% SST on Fees",
      fxFromCny: 0.62, duty: 10, commission: 7.0, txn: 3.5, prog: 5.0, aff: 0, flat: 0.00, tax: 8,
      pack: 2.20, ad: 4.50, ret: 4, sell: 49.90, cogs: 16.00, sellMax: 250, cogsMax: 150, adMax: 60, step: 0.5
    }
  };

  const CURRENCY_TO_PRESET = {
    MYR: "shopee_my",
    SGD: "shopee_sg",
    IDR: "shopee_id",
    THB: "shopee_th",
    PHP: "shopee_ph",
    VND: "shopee_vn",
    TWD: "shopee_tw",
    HKD: "hktv_hk",
    JPY: "rakuten_jp",
    KRW: "coupang_kr",
    CNY: "taobao_cn",
    INR: "amazon_in",
    USD: "tiktok_us",
    GBP: "tiktok_uk"
  };

  let liveRates = {};
  Object.keys(CURRENCIES).forEach(k => { liveRates[k] = CURRENCIES[k].perUsd; });
  let rateSource = "baseline";
  let rateUpdated = "2026-12-21";
  const listeners = [];

  function convert(amount, fromCode, toCode, spreadPct) {
    const fromRate = liveRates[fromCode] || (CURRENCIES[fromCode] && CURRENCIES[fromCode].perUsd) || 1;
    const toRate = liveRates[toCode] || (CURRENCIES[toCode] && CURRENCIES[toCode].perUsd) || 1;
    const spread = 1 + (Number(spreadPct || 0) / 100);
    return (Number(amount || 0) / fromRate) * toRate * spread;
  }

  function formatMoney(amount, code) {
    const meta = CURRENCIES[code] || CURRENCIES.MYR;
    const n = Number(amount || 0);
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n);
    const fixed = abs.toLocaleString("en-US", {
      minimumFractionDigits: meta.decimals,
      maximumFractionDigits: meta.decimals
    });
    return `${sign}${meta.symbol} ${fixed}`;
  }

  function getPreferredCurrency() {
    try {
      const qp = new URLSearchParams(window.location.search).get("cur");
      if (qp && CURRENCIES[qp.toUpperCase()]) return qp.toUpperCase();
      const saved = localStorage.getItem("mutafy_currency");
      if (saved && CURRENCIES[saved]) return saved;
    } catch (_) {}
    return "MYR";
  }

  function syncCityTheme(code) {
    if (typeof window !== "undefined" && window.MutafyCityscapes && window.MutafyCityscapes.applyCityTheme) {
      window.MutafyCityscapes.applyCityTheme(code);
    }
  }

  function setPreferredCurrency(code, opts) {
    if (!CURRENCIES[code]) return;
    const silent = opts && opts.silent;
    try { localStorage.setItem("mutafy_currency", code); } catch (_) {}
    const sel = document.getElementById("globalCurSel");
    if (sel && sel.value !== code) sel.value = code;
    syncCityTheme(code);
    renderGlobalFxDrawer();
    if (!silent) {
      const preset = CURRENCY_TO_PRESET[code] || "shopee_my";
      listeners.forEach(fn => { try { fn({ type: "currency", code, preset, rateSource, rateUpdated }); } catch (_) {} });
    }
  }

  function onUpdate(fn) {
    listeners.push(fn);
  }

  function fetchLiveRates() {
    if (typeof fetch !== "function") return Promise.resolve(false);
    try {
      const cached = localStorage.getItem("mutafy_fx_cache");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.ts && (Date.now() - parsed.ts < 6 * 3600 * 1000) && parsed.rates) {
          Object.keys(CURRENCIES).forEach(k => {
            if (parsed.rates[k]) liveRates[k] = Number(parsed.rates[k]);
          });
          rateSource = "live-cached";
          rateUpdated = parsed.date || rateUpdated;
          renderGlobalFxDrawer();
          listeners.forEach(fn => { try { fn({ type: "rates", rateSource, rateUpdated }); } catch (_) {} });
          return Promise.resolve(true);
        }
      }
    } catch (_) {}

    return fetch("https://open.er-api.com/v6/latest/USD")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data || !data.rates) return false;
        Object.keys(CURRENCIES).forEach(k => {
          if (data.rates[k]) liveRates[k] = Number(data.rates[k]);
        });
        rateSource = "live";
        rateUpdated = (data.time_last_update_utc || "").slice(0, 16) || rateUpdated;
        try {
          localStorage.setItem("mutafy_fx_cache", JSON.stringify({ ts: Date.now(), date: rateUpdated, rates: liveRates }));
        } catch (_) {}
        renderGlobalFxDrawer();
        listeners.forEach(fn => { try { fn({ type: "rates", rateSource, rateUpdated }); } catch (_) {} });
        return true;
      })
      .catch(() => false);
  }

  function renderGlobalFxDrawer() {
    const outEl = document.getElementById("gFxResult");
    const chipsEl = document.getElementById("gFxMiniChips");
    if (!outEl || !chipsEl) return;
    const amt = Math.max(0, Number((document.getElementById("gFxAmt") || {}).value || 100));
    const from = (document.getElementById("gFxFrom") || {}).value || "CNY";
    const to = getPreferredCurrency();
    const spread = Number((document.getElementById("gFxSpread") || {}).value || 0.5);
    const val = convert(amt, from, to, from === to ? 0 : spread);
    outEl.textContent = `${formatMoney(amt, from)} = ${formatMoney(val, to)} (${to})`;
    const quickList = ["MYR", "SGD", "IDR", "THB", "PHP", "VND", "TWD", "HKD", "JPY", "KRW", "CNY", "INR", "USD", "GBP"];
    chipsEl.innerHTML = quickList.map(c => {
      const m = CURRENCIES[c];
      const v = convert(amt, from, c, c === from ? 0 : spread);
      return `<button type="button" class="gfx-chip${c === to ? " active" : ""}" data-gfx-pick="${c}">${m.flag} ${c} <strong>${formatMoney(v, c)}</strong></button>`;
    }).join("");
    chipsEl.querySelectorAll("[data-gfx-pick]").forEach(btn => {
      btn.addEventListener("click", () => setPreferredCurrency(btn.dataset.gfxPick));
    });
  }

  function mountUniversalControls() {
    const hud = document.getElementById("floatingHud");
    const topInner = document.querySelector(".topbar-inner");
    const hostEl = hud || topInner;
    if (!hostEl) {
      syncCityTheme(getPreferredCurrency());
      return;
    }

    let cluster = hud || topInner.querySelector(".nav-cluster");
    if (!cluster && topInner) {
      const nav = topInner.querySelector("nav.nav");
      if (nav) {
        cluster = document.createElement("div");
        cluster.className = "nav-cluster";
        nav.parentNode.insertBefore(cluster, nav);
        cluster.appendChild(nav);
      }
    }

    let sel = document.getElementById("globalCurSel");
    if (!sel && cluster) {
      const wrap = document.createElement("div");
      wrap.className = "cur-select-wrap";
      wrap.title = "Switch currency, cityscape & calculator";
      sel = document.createElement("select");
      sel.id = "globalCurSel";
      sel.setAttribute("aria-label", "Currency and capital theme");
      wrap.appendChild(sel);
      cluster.appendChild(wrap);
    }

    const pref = getPreferredCurrency();
    if (sel) {
      sel.innerHTML = Object.keys(CURRENCIES).map(code => {
        const c = CURRENCIES[code];
        return `<option value="${code}"${code === pref ? " selected" : ""}>${c.flag} ${code} · ${c.capital}</option>`;
      }).join("");
      sel.addEventListener("change", () => setPreferredCurrency(sel.value));
    }

    if (cluster && !document.getElementById("gFxToggleBtn")) {
      const btn = document.createElement("button");
      btn.id = "gFxToggleBtn";
      btn.type = "button";
      btn.className = "fx-drawer-btn";
      btn.textContent = "FX ⇄";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "globalFxDrawer");
      cluster.appendChild(btn);

      const shell = document.querySelector(".topbar-shell");
      if (!document.getElementById("globalFxDrawer")) {
        const drawer = document.createElement("div");
        drawer.id = "globalFxDrawer";
        drawer.className = shell ? "global-fx-drawer" : "floating-fx-drawer";
        drawer.hidden = true;
        const curOpts = Object.keys(CURRENCIES).map(code => {
          const c = CURRENCIES[code];
          return `<option value="${code}"${code === "CNY" ? " selected" : ""}>${c.flag} ${code} (${c.symbol})</option>`;
        }).join("");
        drawer.innerHTML = `
          <div class="gfx-inner">
            <div class="gfx-top">
              <div class="gfx-controls">
                <input id="gFxAmt" type="number" step="1" min="0" value="100" aria-label="Convert amount" />
                <select id="gFxFrom" aria-label="Source currency">${curOpts}</select>
                <select id="gFxSpread" aria-label="FX spread">
                  <option value="0">Mid 0%</option>
                  <option value="0.5" selected>Wise/Alipay +0.5%</option>
                  <option value="1.8">Bank TT +1.8%</option>
                  <option value="3.2">Card +3.2%</option>
                </select>
              </div>
              <div class="gfx-res" id="gFxResult">¥ 100.00 = RM 61.74 (MYR)</div>
            </div>
            <div class="gfx-chips" id="gFxMiniChips"></div>
          </div>
        `;
        (shell || document.body).appendChild(drawer);
        ["gFxAmt", "gFxFrom", "gFxSpread"].forEach(id => {
          const el = document.getElementById(id);
          el.addEventListener("input", renderGlobalFxDrawer);
          el.addEventListener("change", renderGlobalFxDrawer);
        });
        btn.addEventListener("click", () => {
          const open = drawer.hidden;
          drawer.hidden = !open;
          btn.setAttribute("aria-expanded", open ? "true" : "false");
          btn.classList.toggle("active", open);
          if (open) renderGlobalFxDrawer();
        });
      }
    }

    syncCityTheme(pref);
    renderGlobalFxDrawer();
  }

  if (typeof document !== "undefined") {
    const boot = () => { mountUniversalControls(); fetchLiveRates(); };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }

  return {
    CURRENCIES,
    MARKET_PRESETS,
    CURRENCY_TO_PRESET,
    convert,
    formatMoney,
    getPreferredCurrency,
    setPreferredCurrency,
    onUpdate,
    fetchLiveRates,
    getRateMeta: () => ({ source: rateSource, updated: rateUpdated, rates: { ...liveRates } })
  };
});
