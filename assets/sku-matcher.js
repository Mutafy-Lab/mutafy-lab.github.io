/**
 * Mutafy SKU Matching & Direct-Sourcing Cost-Saving Audit Engine (UMD: Browser + Node.js)
 * Matches messy seller SKU names/codes against verified factory-direct landed-cost benchmarks
 * and computes exact unit, monthly, and annual cost-saving potential in any currency.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafySkuMatcher = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const SYNONYMS = {
    cases: "case", casing: "case", cover: "case", covers: "case",
    lamps: "lamp", lights: "light", lighting: "light",
    boxes: "box", containers: "container", bins: "bin",
    holders: "holder", stands: "stand", risers: "riser",
    cables: "cable", cords: "cord", wires: "wire",
    sleeves: "sleeve", toploaders: "toploader", binders: "binder",
    mats: "mat", pads: "pad", mousepads: "mousepad",
    brushes: "brush", towels: "towel", bags: "bag", pouches: "pouch",
    bottles: "bottle", cups: "cup", tumblers: "tumbler", flasks: "flask",
    labels: "label", stickers: "sticker", mailers: "mailer", envelopes: "envelope",
    fans: "fan", chargers: "charger", tripods: "tripod", bowls: "bowl",
    leashes: "leash", cubes: "cube", trays: "tray",
    magsafe: "magnetic", mag: "magnetic",
    alumnium: "aluminum", aluminium: "aluminum",
    deskmatt: "desk mat", powerbank: "power bank",
    usbc: "usb-c", typec: "usb-c",
    awb: "waybill", a6: "4x6"
  };

  function normalizeText(raw) {
    const cleaned = String(raw || "")
      .toLowerCase()
      .replace(/[^a-z0-9\-+]+/g, " ")
      .trim();
    if (!cleaned) return [];
    const tokens = [];
    for (const part of cleaned.split(/\s+/)) {
      const mapped = SYNONYMS[part] || part;
      for (const sub of mapped.split(/\s+/)) {
        if (sub.length >= 2) tokens.push(sub);
      }
    }
    return Array.from(new Set(tokens));
  }

  function trigrams(str) {
    const s = "  " + String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + "  ";
    const set = new Set();
    for (let i = 0; i <= s.length - 3; i++) {
      set.add(s.slice(i, i + 3));
    }
    return set;
  }

  function jaccard(setA, setB) {
    if (!setA.size || !setB.size) return 0;
    let inter = 0;
    for (const v of setA) {
      if (setB.has(v)) inter++;
    }
    const union = setA.size + setB.size - inter;
    return union > 0 ? inter / union : 0;
  }

  function scoreBenchmark(queryStr, skuCode, item) {
    const qRaw = String(queryStr || "").trim().toLowerCase();
    const codeRaw = String(skuCode || "").trim().toLowerCase();

    // Exact SKU benchmark code match
    if (codeRaw && item.sku_code && codeRaw === item.sku_code.toLowerCase()) return 1.0;
    if (qRaw && item.sku_code && qRaw === item.sku_code.toLowerCase()) return 1.0;

    const qTokens = normalizeText(queryStr + " " + (skuCode || ""));
    if (!qTokens.length) return 0;

    const titleTokens = new Set(normalizeText(item.title));
    const kwTokens = new Set((item.keywords || []).flatMap(k => normalizeText(k)));
    const catTokens = new Set(normalizeText(item.category));

    let hits = 0;
    let titleHits = 0;
    for (const t of qTokens) {
      if (titleTokens.has(t)) {
        hits += 1.0;
        titleHits += 1;
      } else if (kwTokens.has(t)) {
        hits += 0.85;
      } else if (catTokens.has(t)) {
        hits += 0.3;
      } else {
        // Soft prefix / edit-friendly fallback for slight typos (e.g. "magentic" vs "magnetic")
        for (const k of kwTokens) {
          if (k.length >= 4 && t.length >= 4 && (k.startsWith(t.slice(0, 4)) || t.startsWith(k.slice(0, 4)))) {
            hits += 0.45;
            break;
          }
        }
      }
    }

    const tokenRecall = Math.min(1, hits / Math.max(1, qTokens.length));
    const titlePrecision = titleTokens.size ? titleHits / Math.sqrt(titleTokens.size * qTokens.length) : 0;
    const triSim = jaccard(trigrams(qTokens.join(" ")), trigrams(item.title + " " + (item.keywords || []).join(" ")));

    const combined = (tokenRecall * 0.62) + (titlePrecision * 0.22) + (triSim * 0.16);
    return Math.min(0.99, Math.max(0, Number(combined.toFixed(4))));
  }

  function matchSku(benchmarks, queryStr, opts) {
    const o = opts || {};
    const minConfidence = typeof o.minConfidence === "number" ? o.minConfidence : 0.28;
    const topK = o.topK || 3;
    const list = Array.isArray(benchmarks) ? benchmarks : (benchmarks && benchmarks.skus) || [];
    const scored = list
      .map(item => ({ item, score: scoreBenchmark(queryStr, o.skuCode, item) }))
      .filter(x => x.score >= minConfidence)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return {
      matched: scored.length > 0,
      best: scored[0] ? scored[0].item : null,
      confidence: scored[0] ? scored[0].score : 0,
      candidates: scored
    };
  }

  function calcDirectLandedCny(item, dutyOverridePct) {
    const duty = typeof dutyOverridePct === "number" ? dutyOverridePct : Number(item.duty_rate_pct || 10);
    const cif = Number(item.direct_factory_cny || 0) + Number(item.sea_freight_cny || 0);
    return Number((cif * (1 + duty / 100)).toFixed(2));
  }

  function calcIntermediaryLandedCny(item, dutyOverridePct) {
    const duty = typeof dutyOverridePct === "number" ? dutyOverridePct : Number(item.duty_rate_pct || 10);
    const cif = Number(item.typical_intermediary_cny || 0) + Number(item.sea_freight_cny || 0);
    return Number((cif * (1 + duty / 100)).toFixed(2));
  }

  function round2(n) {
    return Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;
  }

  function compareSkuCost(benchmarks, params) {
    const p = params || {};
    const currency = p.currency || "MYR";
    const fxConvert = typeof p.fxConvert === "function"
      ? p.fxConvert
      : (amt => amt * 0.62); // Fallback CNY->MYR if caller omits converter
    const monthlyUnits = Math.max(1, Number(p.monthlyUnits || 100));
    const currentLandedLocal = Math.max(0, Number(p.currentLandedLocal || 0));

    const match = matchSku(benchmarks, p.query || "", {
      skuCode: p.skuCode || "",
      minConfidence: p.minConfidence,
      topK: p.topK || 3
    });

    if (!match.matched || !match.best) {
      return {
        matched: false,
        status: "CUSTOM_AUDIT_NEEDED",
        confidence: 0,
        query: p.query || p.skuCode || "",
        currency,
        currentLandedLocal: round2(currentLandedLocal),
        directLandedLocal: null,
        unitSavingLocal: 0,
        savingPct: 0,
        monthlySavingLocal: 0,
        annualSavingLocal: 0,
        candidates: []
      };
    }

    const item = match.best;
    const directCny = calcDirectLandedCny(item, p.dutyPct);
    const intermediaryCny = calcIntermediaryLandedCny(item, p.dutyPct);
    const directLandedLocal = round2(fxConvert(directCny, "CNY", currency, 0.5));
    const intermediaryLandedLocal = round2(fxConvert(intermediaryCny, "CNY", currency, 1.8));

    const effectiveCurrent = currentLandedLocal > 0 ? currentLandedLocal : intermediaryLandedLocal;
    const unitSavingLocal = round2(effectiveCurrent - directLandedLocal);
    const savingPct = effectiveCurrent > 0 ? round2((unitSavingLocal / effectiveCurrent) * 100) : 0;
    const monthlySavingLocal = round2(Math.max(0, unitSavingLocal) * monthlyUnits);
    const annualSavingLocal = round2(monthlySavingLocal * 12);

    let status = "COMPETITIVE";
    if (savingPct >= 20) status = "HIGH_SAVING";
    else if (savingPct >= 8) status = "MODERATE_SAVING";
    else if (unitSavingLocal >= 0) status = "ALREADY_LEAN";

    return {
      matched: true,
      status,
      confidence: match.confidence,
      benchmark: item,
      currency,
      monthlyUnits,
      currentLandedLocal: round2(effectiveCurrent),
      directLandedLocal,
      directLandedCny: directCny,
      intermediaryLandedLocal,
      unitSavingLocal,
      savingPct,
      monthlySavingLocal,
      annualSavingLocal,
      candidates: match.candidates
    };
  }

  function auditCatalogSavings(benchmarks, rows, opts) {
    const o = opts || {};
    const currency = o.currency || "MYR";
    const fxConvert = o.fxConvert;
    const results = (rows || []).map(row => {
      const cmp = compareSkuCost(benchmarks, {
        query: row.title || row.name || row.sku || "",
        skuCode: row.sku || row.sku_code || "",
        currentLandedLocal: Number(row.cogs || row.current_landed || 0),
        monthlyUnits: Number(row.monthly_units || row.units || 100),
        currency,
        fxConvert
      });
      return Object.assign({ input: row }, cmp);
    });

    const matchedCount = results.filter(r => r.matched).length;
    const overpayingCount = results.filter(r => r.matched && r.unitSavingLocal > 0).length;
    const customQuoteCount = results.filter(r => !r.matched).length;
    const totalMonthlySaving = round2(results.reduce((s, r) => s + (r.monthlySavingLocal || 0), 0));
    const totalAnnualSaving = round2(totalMonthlySaving * 12);

    return {
      currency,
      totalSkus: results.length,
      matchedCount,
      overpayingCount,
      customQuoteCount,
      totalMonthlySaving,
      totalAnnualSaving,
      rows: results
    };
  }

  // Destination Shipping Zones (2026 China-to-Destination Sea LCL vs Air Express DDP rates in CNY/kg + turnaround days)
  const SHIPPING_ZONES = [
    { key: "MY_EAST", match: /\b(sabah|sarawak|kota kinabalu|kuching|miri|labuan|bintulu|sandakan|88\d{3}|89\d{3}|93\d{3}|96\d{3}|98\d{3})\b/i, label: "East Malaysia (Sabah/Sarawak)", seaPerKg: 11.5, seaMin: 1.6, seaDays: "18–24 days", airPerKg: 42.0, airMin: 5.5, airDays: "6–9 days", dutyPct: 10 },
    { key: "MY_WEST", match: /\b(malaysia|kuala lumpur|kl|selangor|penang|johor|jb|ipoh|melaka|petaling|subang|shah alam|putrajaya|myr)\b/i, label: "West Malaysia", seaPerKg: 8.2, seaMin: 1.1, seaDays: "12–16 days", airPerKg: 34.0, airMin: 4.2, airDays: "4–6 days", dutyPct: 10 },
    { key: "SG",      match: /\b(singapore|jurong|tampines|woodlands|orchard|sgd)\b/i, label: "Singapore", seaPerKg: 8.8, seaMin: 1.2, seaDays: "10–14 days", airPerKg: 35.0, airMin: 4.5, airDays: "3–5 days", dutyPct: 9 },
    { key: "ID",      match: /\b(indonesia|jakarta|surabaya|bandung|bali|medan|semarang|tangerang|bekasi|idr)\b/i, label: "Indonesia", seaPerKg: 12.0, seaMin: 1.8, seaDays: "16–22 days", airPerKg: 46.0, airMin: 6.0, airDays: "5–8 days", dutyPct: 11 },
    { key: "TH",      match: /\b(thailand|bangkok|chiang mai|phuket|chonburi|nonthaburi|thb)\b/i, label: "Thailand", seaPerKg: 7.5, seaMin: 1.0, seaDays: "8–13 days", airPerKg: 30.0, airMin: 3.8, airDays: "3–5 days", dutyPct: 7 },
    { key: "PH",      match: /\b(philippines|manila|makati|cebu|davao|quezon|taguig|bgc|pasig|php)\b/i, label: "Philippines", seaPerKg: 11.0, seaMin: 1.6, seaDays: "14–20 days", airPerKg: 44.0, airMin: 5.5, airDays: "5–8 days", dutyPct: 12 },
    { key: "VN",      match: /\b(vietnam|hanoi|ho chi minh|saigon|hcmc|da nang|haiphong|vnd)\b/i, label: "Vietnam (Land/Sea)", seaPerKg: 6.5, seaMin: 0.9, seaDays: "5–9 days", airPerKg: 28.0, airMin: 3.5, airDays: "2–4 days", dutyPct: 10 },
    { key: "TW",      match: /\b(taiwan|taipei|taichung|kaohsiung|tainan|hsinchu|twd)\b/i, label: "Taiwan", seaPerKg: 7.8, seaMin: 1.1, seaDays: "7–11 days", airPerKg: 29.0, airMin: 3.6, airDays: "3–5 days", dutyPct: 5 },
    { key: "HK",      match: /\b(hong kong|kowloon|tsim sha tsui|central|sha tin|hkd)\b/i, label: "Hong Kong (Cross-Border)", seaPerKg: 4.5, seaMin: 0.6, seaDays: "2–4 days", airPerKg: 18.0, airMin: 2.2, airDays: "1–2 days", dutyPct: 0 },
    { key: "JP",      match: /\b(japan|tokyo|osaka|yokohama|nagoya|fukuoka|sapporo|kyoto|jpy)\b/i, label: "Japan", seaPerKg: 10.5, seaMin: 1.5, seaDays: "10–15 days", airPerKg: 38.0, airMin: 4.8, airDays: "3–6 days", dutyPct: 10 },
    { key: "KR",      match: /\b(korea|seoul|busan|incheon|daegu|gangnam|krw)\b/i, label: "South Korea", seaPerKg: 9.2, seaMin: 1.3, seaDays: "6–10 days", airPerKg: 33.0, airMin: 4.2, airDays: "2–4 days", dutyPct: 10 },
    { key: "CN",      match: /\b(china|beijing|shanghai|shenzhen|guangzhou|hangzhou|chengdu|cny)\b/i, label: "Mainland China (Domestic)", seaPerKg: 3.2, seaMin: 0.4, seaDays: "3–5 days", airPerKg: 10.0, airMin: 1.4, airDays: "1–2 days", dutyPct: 0 },
    { key: "IN",      match: /\b(india|delhi|mumbai|bangalore|bengaluru|hyderabad|chennai|pune|inr)\b/i, label: "India", seaPerKg: 13.5, seaMin: 2.0, seaDays: "18–26 days", airPerKg: 48.0, airMin: 6.2, airDays: "5–9 days", dutyPct: 18 },
    { key: "AU",      match: /\b(australia|sydney|melbourne|brisbane|perth|adelaide|aud)\b/i, label: "Australia", seaPerKg: 13.0, seaMin: 2.0, seaDays: "18–26 days", airPerKg: 52.0, airMin: 6.8, airDays: "5–8 days", dutyPct: 10 },
    { key: "GB",      match: /\b(uk|united kingdom|london|manchester|birmingham|edinburgh|britain|gbp)\b/i, label: "United Kingdom", seaPerKg: 14.5, seaMin: 2.2, seaDays: "26–35 days", airPerKg: 58.0, airMin: 7.5, airDays: "6–9 days", dutyPct: 20 },
    { key: "US",      match: /\b(us|usa|united states|new york|los angeles|california|texas|chicago|miami|seattle|washington|usd)\b/i, label: "United States", seaPerKg: 15.0, seaMin: 2.3, seaDays: "24–34 days", airPerKg: 62.0, airMin: 8.0, airDays: "6–9 days", dutyPct: 15 }
  ];

  const CUR_TO_ZONE_KEY = {
    MYR: "MY_WEST", SGD: "SG", IDR: "ID", THB: "TH", PHP: "PH", VND: "VN",
    TWD: "TW", HKD: "HK", JPY: "JP", KRW: "KR", CNY: "CN", INR: "IN", USD: "US", GBP: "GB"
  };

  function resolveShippingZone(addressStr, fallbackCurrency) {
    const raw = String(addressStr || "").trim();
    if (raw) {
      for (const z of SHIPPING_ZONES) {
        if (z.match.test(raw)) return z;
      }
    }
    const defKey = CUR_TO_ZONE_KEY[fallbackCurrency || "MYR"] || "MY_WEST";
    return SHIPPING_ZONES.find(z => z.key === defKey) || SHIPPING_ZONES[1];
  }

  function compareShippingModes(item, opts) {
    const o = opts || {};
    const currency = o.currency || "MYR";
    const fxConvert = typeof o.fxConvert === "function" ? o.fxConvert : (amt => amt * 0.62);
    const zone = resolveShippingZone(o.address, currency);
    const weightKg = Math.max(0.04, Number(item.unit_weight_g || 200) / 1000);
    const factoryCny = Number(item.direct_factory_cny || 0);
    const moq = Math.max(1, Number(item.moq_units || 100));

    // Sea LCL vs Air DDP freight per unit (with realistic volumetric factor 1.15x on sea, 1.25x on air)
    const seaFreightCny = round2(Math.max(zone.seaMin, weightKg * 1.15 * zone.seaPerKg));
    const airFreightCny = round2(Math.max(zone.airMin, weightKg * 1.25 * zone.airPerKg));

    const seaLandedCny = round2((factoryCny + seaFreightCny) * (1 + zone.dutyPct / 100));
    const airLandedCny = round2((factoryCny + airFreightCny) * (1 + zone.dutyPct / 100));

    const seaFreightLocal = round2(fxConvert(seaFreightCny, "CNY", currency, 0.5));
    const airFreightLocal = round2(fxConvert(airFreightCny, "CNY", currency, 0.5));
    const seaLandedLocal = round2(fxConvert(seaLandedCny, "CNY", currency, 0.5));
    const airLandedLocal = round2(fxConvert(airLandedCny, "CNY", currency, 0.5));

    // Suggested local street retail & realistic net margin estimate (after ~17% typical channel fees + packing)
    const retailLocal = round2(fxConvert(Number(item.typical_retail_usd || 18), "USD", currency, 0));
    const channelDrag = retailLocal * 0.17;
    const seaNetProfit = round2(retailLocal - seaLandedLocal - channelDrag);
    const airNetProfit = round2(retailLocal - airLandedLocal - channelDrag);
    const seaMarginPct = retailLocal > 0 ? round2((seaNetProfit / retailLocal) * 100) : 0;
    const airMarginPct = retailLocal > 0 ? round2((airNetProfit / retailLocal) * 100) : 0;

    return {
      zone,
      currency,
      moq,
      retailLocal,
      sea: {
        mode: "sea",
        freightCny: seaFreightCny,
        freightLocal: seaFreightLocal,
        landedCny: seaLandedCny,
        landedLocal: seaLandedLocal,
        turnaroundDays: zone.seaDays,
        netProfitLocal: seaNetProfit,
        marginPct: seaMarginPct,
        moqOrderLocal: round2(seaLandedLocal * moq)
      },
      air: {
        mode: "air",
        freightCny: airFreightCny,
        freightLocal: airFreightLocal,
        landedCny: airLandedCny,
        landedLocal: airLandedLocal,
        turnaroundDays: zone.airDays,
        netProfitLocal: airNetProfit,
        marginPct: airMarginPct,
        moqOrderLocal: round2(airLandedLocal * moq)
      }
    };
  }

  function getRelatedAlternatives(benchmarks, anchorItem, opts) {
    const o = opts || {};
    const list = Array.isArray(benchmarks) ? benchmarks : (benchmarks && benchmarks.skus) || [];
    if (!anchorItem) return [];
    const group = anchorItem.product_group || "";
    const cat = anchorItem.category || "";
    const limit = o.limit || 5;
    const mode = o.mode === "air" ? "air" : "sea";

    // Prioritize exact product_group siblings first, then same category
    const sameGroup = list.filter(s => s.product_group && s.product_group === group);
    const sameCat = list.filter(s => (!s.product_group || s.product_group !== group) && s.category === cat);
    const pool = [...sameGroup, ...sameCat].slice(0, limit);

    return pool.map(item => {
      const ship = compareShippingModes(item, o);
      const chosen = ship[mode];
      return {
        item,
        isCurrent: item.id === anchorItem.id,
        moq: ship.moq,
        retailLocal: ship.retailLocal,
        landedLocal: chosen.landedLocal,
        netProfitLocal: chosen.netProfitLocal,
        marginPct: chosen.marginPct,
        moqOrderLocal: chosen.moqOrderLocal,
        turnaroundDays: chosen.turnaroundDays,
        zoneLabel: ship.zone.label
      };
    });
  }

  return {
    normalizeText,
    matchSku,
    calcDirectLandedCny,
    calcIntermediaryLandedCny,
    compareSkuCost,
    auditCatalogSavings,
    resolveShippingZone,
    compareShippingModes,
    getRelatedAlternatives
  };
});
