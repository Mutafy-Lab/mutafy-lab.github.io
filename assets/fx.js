/**
 * Pan-Asia & Global Cross-Border FX + SEA Marketplace Preset Engine.
 * Zero-key live FX refresh via open.er-api.com with instant offline baseline fallback.
 * Supports 14 currencies: MYR, SGD, IDR, THB, PHP, VND, TWD, HKD, JPY, KRW, CNY, INR, USD, GBP.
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
    MYR: { code: "MYR", symbol: "RM",  name: "Malaysian Ringgit",   flag: "🇲🇾", decimals: 2, perUsd: 4.46 },
    SGD: { code: "SGD", symbol: "S$",  name: "Singapore Dollar",    flag: "🇸🇬", decimals: 2, perUsd: 1.35 },
    IDR: { code: "IDR", symbol: "Rp",  name: "Indonesian Rupiah",   flag: "🇮🇩", decimals: 0, perUsd: 16150 },
    THB: { code: "THB", symbol: "฿",   name: "Thai Baht",           flag: "🇹🇭", decimals: 2, perUsd: 34.40 },
    PHP: { code: "PHP", symbol: "₱",   name: "Philippine Peso",     flag: "🇵🇭", decimals: 2, perUsd: 58.60 },
    VND: { code: "VND", symbol: "₫",   name: "Vietnamese Dong",     flag: "🇻🇳", decimals: 0, perUsd: 25400 },
    TWD: { code: "TWD", symbol: "NT$", name: "New Taiwan Dollar",   flag: "🇹🇼", decimals: 0, perUsd: 32.60 },
    HKD: { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar",    flag: "🇭🇰", decimals: 2, perUsd: 7.78 },
    JPY: { code: "JPY", symbol: "¥",   name: "Japanese Yen",        flag: "🇯🇵", decimals: 0, perUsd: 155.0 },
    KRW: { code: "KRW", symbol: "₩",   name: "South Korean Won",    flag: "🇰🇷", decimals: 0, perUsd: 1435 },
    CNY: { code: "CNY", symbol: "¥",   name: "Chinese Yuan (1688)", flag: "🇨🇳", decimals: 2, perUsd: 7.26 },
    INR: { code: "INR", symbol: "₹",   name: "Indian Rupee",        flag: "🇮🇳", decimals: 2, perUsd: 85.20 },
    USD: { code: "USD", symbol: "$",   name: "US Dollar",           flag: "🇺🇸", decimals: 2, perUsd: 1.00 },
    GBP: { code: "GBP", symbol: "£",   name: "British Pound",       flag: "🇬🇧", decimals: 2, perUsd: 0.79 }
  };

  // Official 2026 Pan-Asia & Cross-Border Marketplace Presets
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
      badge: "Shopee PH · 12% VAT + Withholding",
      fxFromCny: 8.07, duty: 12, commission: 6.5, txn: 2.24, prog: 4.5, aff: 0, flat: 5, tax: 12,
      pack: 25, ad: 55, ret: 6, sell: 599, cogs: 195, sellMax: 3000, cogsMax: 1800, adMax: 600, step: 10
    },
    shopee_vn: {
      id: "shopee_vn", name: "Shopee VN", short: "Shopee VN", region: "Vietnam", flag: "🇻🇳", currency: "VND",
      badge: "Shopee VN · 10% VAT + Freeship Xtra",
      fxFromCny: 3500, duty: 10, commission: 4.0, txn: 4.91, prog: 6.0, aff: 0, flat: 0, tax: 10,
      pack: 12000, ad: 28000, ret: 5, sell: 249000, cogs: 82000, sellMax: 1500000, cogsMax: 900000, adMax: 300000, step: 5000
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
    lazada_my: {
      id: "lazada_my", name: "Lazada MY", short: "Lazada MY", region: "Malaysia", flag: "🇲🇾", currency: "MYR",
      badge: "Lazada MY · 8% SST on Fees",
      fxFromCny: 0.62, duty: 10, commission: 7.0, txn: 3.5, prog: 5.0, aff: 0, flat: 0.00, tax: 8,
      pack: 2.20, ad: 4.50, ret: 4, sell: 49.90, cogs: 16.00, sellMax: 250, cogsMax: 150, adMax: 60, step: 0.5
    }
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
      const saved = localStorage.getItem("mutafy_currency");
      if (saved && CURRENCIES[saved]) return saved;
    } catch (_) {}
    return "MYR";
  }

  function setPreferredCurrency(code) {
    if (!CURRENCIES[code]) return;
    try { localStorage.setItem("mutafy_currency", code); } catch (_) {}
    listeners.forEach(fn => { try { fn({ type: "currency", code, rateSource, rateUpdated }); } catch (_) {} });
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
        listeners.forEach(fn => { try { fn({ type: "rates", rateSource, rateUpdated }); } catch (_) {} });
        return true;
      })
      .catch(() => false);
  }

  function mountGlobalCurrencySelect() {
    const sel = document.getElementById("globalCurSel");
    if (!sel) return;
    const pref = getPreferredCurrency();
    sel.innerHTML = Object.keys(CURRENCIES).map(code => {
      const c = CURRENCIES[code];
      return `<option value="${code}"${code === pref ? " selected" : ""}>${c.flag} ${code} (${c.symbol})</option>`;
    }).join("");
    sel.addEventListener("change", () => setPreferredCurrency(sel.value));
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => { mountGlobalCurrencySelect(); fetchLiveRates(); });
    } else {
      mountGlobalCurrencySelect();
      fetchLiveRates();
    }
  }

  return {
    CURRENCIES,
    MARKET_PRESETS,
    convert,
    formatMoney,
    getPreferredCurrency,
    setPreferredCurrency,
    onUpdate,
    fetchLiveRates,
    getRateMeta: () => ({ source: rateSource, updated: rateUpdated, rates: { ...liveRates } })
  };
});
