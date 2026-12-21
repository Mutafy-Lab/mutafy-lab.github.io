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

  return {
    normalizeText,
    matchSku,
    calcDirectLandedCny,
    calcIntermediaryLandedCny,
    compareSkuCost,
    auditCatalogSavings
  };
});
