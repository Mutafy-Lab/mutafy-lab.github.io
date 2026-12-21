/**
 * Living 14-Capital Cityscape Engine:
 * - Smooth dual-layer WebP crossfade (zero flash on FX switch)
 * - Stylized 60fps loop animations (drifting risograph clouds, local native birds/lanterns/petals)
 * - Real-time country IANA timezone stamp + Day / Dawn / Sunset / Night reactive lighting (with stars & moon!)
 * - Mutafy emblem emerging organically inside the sky art
 * - Interactive clickable building pins + searchable landmark encyclopedia drawer!
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyCityscapes = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  let activeCode = "MYR";
  let clockTimer = null;
  let timeModeOverride = "auto"; // "auto" | "day" | "sunset" | "night"

  function assetPrefix() {
    if (typeof window === "undefined") return "./";
    const p = window.location.pathname;
    if (/\/(profit|3d-print|pro-csv|currency-converter|landmarks|shopee-my|shopee-sg|shopee-id|shopee-th|shopee-ph|shopee-vn|tiktok-shop|1688-landed-cost)\/?/.test(p)) {
      return "../";
    }
    return "./";
  }

  function getCities() {
    return (typeof window !== "undefined" && window.MutafyLandmarks && window.MutafyLandmarks.CITIES) || {};
  }

  function getLocalTimeInfo(tz, abbr) {
    try {
      const now = new Date();
      const fmtTime = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now);
      const hr = Number(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hour12: false }).format(now));
      let phase = "day";
      let phaseLabel = "Daylight";
      if (hr >= 5 && hr < 8) { phase = "dawn"; phaseLabel = "Dawn"; }
      else if (hr >= 17 && hr < 20) { phase = "sunset"; phaseLabel = "Golden Hour"; }
      else if (hr >= 20 || hr < 5) { phase = "night"; phaseLabel = "Night"; }
      if (timeModeOverride !== "auto") {
        phase = timeModeOverride;
        phaseLabel = timeModeOverride === "night" ? "Night Preview" : (timeModeOverride === "sunset" ? "Sunset Preview" : "Day Preview");
      }
      return { clock: fmtTime, abbr: abbr || "", hour: hr, phase, phaseLabel };
    } catch (_) {
      return { clock: "--:--", abbr: abbr || "", hour: 12, phase: "day", phaseLabel: "Daylight" };
    }
  }

  function buildAnimalSvg(animalType) {
    if (animalType === "lantern") {
      return `
        <g class="anim-float anim-float-1"><ellipse cx="260" cy="140" rx="10" ry="14" fill="#ffb86c" opacity="0.82"/><rect x="255" y="152" width="10" height="3" fill="#e85a34"/></g>
        <g class="anim-float anim-float-2"><ellipse cx="840" cy="170" rx="8" ry="11" fill="#ffd28a" opacity="0.76"/><rect x="836" y="180" width="8" height="2.5" fill="#e85a34"/></g>
        <g class="anim-bird anim-bird-1"><path d="M0 10 Q8 2 16 10 Q24 2 32 10" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
    }
    if (animalType === "sakura") {
      return `
        <g class="anim-petal anim-p1"><ellipse cx="180" cy="40" rx="5" ry="3" fill="#f7a8b8" transform="rotate(24 180 40)"/></g>
        <g class="anim-petal anim-p2"><ellipse cx="520" cy="20" rx="4.5" ry="2.8" fill="#ffc2cf" transform="rotate(-18 520 20)"/></g>
        <g class="anim-petal anim-p3"><ellipse cx="920" cy="50" rx="5" ry="3" fill="#f598ad" transform="rotate(35 920 50)"/></g>
        <g class="anim-bird anim-bird-1"><path d="M0 12 Q10 2 20 11 Q30 2 40 12" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round"/></g>
        <g class="anim-bird anim-bird-2"><path d="M0 9 Q7 2 14 8 Q21 2 28 9" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/></g>`;
    }
    // Stylized gliding native birds (Hornbill, Eagle, Egret, Magpie, Gull, Kite, Swift)
    return `
      <g class="anim-bird anim-bird-1">
        <path d="M0 14 Q11 2 22 12 Q33 2 44 14 Q33 8 22 15 Q11 8 0 14 Z" fill="currentColor" opacity="0.72"/>
      </g>
      <g class="anim-bird anim-bird-2">
        <path d="M0 10 Q8 2 16 9 Q24 2 32 10 Q24 6 16 11 Q8 6 0 10 Z" fill="currentColor" opacity="0.58"/>
      </g>
      <g class="anim-bird anim-bird-3">
        <path d="M0 8 Q6 2 12 7 Q18 2 24 8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.52"/>
      </g>`;
  }

  function ensureStage() {
    let stage = document.getElementById("mutafyCityBgStage");
    if (stage) return stage;
    stage = document.createElement("div");
    stage.id = "mutafyCityBgStage";
    stage.className = "city-bg-stage phase-day";
    stage.innerHTML = `
      <img class="city-bg-img layer-a active" alt="" loading="eager" decoding="sync" />
      <img class="city-bg-img layer-b" alt="" loading="eager" decoding="sync" />
      <div class="city-phase-tint"></div>
      <!-- Living 60fps Sky Animation Loop: Clouds, Stars/Moon, Local Animals & Emerging Mutafy Sky Mark -->
      <div class="city-anim-layer" aria-hidden="true">
        <div class="sky-stars">
          <span style="left:12%;top:11%;animation-delay:0s"></span><span style="left:24%;top:7%;animation-delay:0.7s"></span>
          <span style="left:38%;top:14%;animation-delay:1.4s"></span><span style="left:52%;top:8%;animation-delay:0.4s"></span>
          <span style="left:66%;top:12%;animation-delay:1.8s"></span><span style="left:79%;top:9%;animation-delay:1.1s"></span>
          <span style="left:89%;top:16%;animation-delay:0.5s"></span><span style="left:44%;top:6%;animation-delay:2.1s"></span>
        </div>
        <div class="sky-celestial"></div>
        <!-- Emerging Mutafy Emblem integrated softly inside the scenic sky -->
        <div class="sky-brand-emerge">
          <span class="sbe-seal">M</span>
          <span class="sbe-word">Mutafy</span>
          <span class="sbe-sub" id="skyCitySub">KUALA LUMPUR</span>
        </div>
        <svg class="sky-clouds" viewBox="0 0 1440 280" preserveAspectRatio="none">
          <g class="cloud-track cloud-slow" fill="#ffffff" opacity="0.34">
            <path d="M80 92 Q120 62 175 76 Q220 52 275 78 Q310 72 330 96 L80 96 Z"/>
            <path d="M580 72 Q630 42 695 58 Q750 38 810 66 Q845 64 865 82 L580 82 Z"/>
            <path d="M1080 104 Q1125 76 1180 88 Q1230 68 1290 92 Q1325 88 1345 108 L1080 108 Z"/>
          </g>
          <g class="cloud-track cloud-fast" fill="#ffffff" opacity="0.24">
            <path d="M290 132 Q330 110 385 120 Q425 106 470 132 Z"/>
            <path d="M890 122 Q940 96 1005 112 Q1055 96 1105 126 Z"/>
          </g>
        </svg>
        <svg id="skyFaunaSvg" class="sky-fauna" viewBox="0 0 1200 280" preserveAspectRatio="xMidYMin slice"></svg>
      </div>
      <div class="city-bg-veil"></div>
    `;
    document.body.insertBefore(stage, document.body.firstChild);

    // Mount building pins & upper sky landmarks ribbon directly on body so pins are 100% clickable above the deck!
    if (!document.getElementById("cityPinsLayer")) {
      const pinsLayer = document.createElement("div");
      pinsLayer.id = "cityPinsLayer";
      pinsLayer.className = "city-pins-layer";
      pinsLayer.setAttribute("aria-label", "Notable city buildings");
      document.body.appendChild(pinsLayer);
    }
    if (document.body.classList.contains("h-mode") && !document.getElementById("skyLandmarksRibbon")) {
      const ribbon = document.createElement("div");
      ribbon.id = "skyLandmarksRibbon";
      ribbon.className = "sky-landmarks-ribbon";
      ribbon.setAttribute("aria-label", "Explore notable buildings in this city");
      document.body.appendChild(ribbon);
    }
    return stage;
  }

  function renderBuildingPins(info) {
    const layer = document.getElementById("cityPinsLayer");
    const ribbon = document.getElementById("skyLandmarksRibbon");
    if (!info) return;
    const pref = assetPrefix();
    const buildings = info.buildings || [];

    if (layer) {
      layer.innerHTML = buildings.map(b => {
        const behindCard = (b.x > 12 && b.x < 88 && b.y > 14 && b.y < 88);
        return `
          <button type="button" class="city-pin${behindCard ? " is-behind-card" : ""}" data-slug="${b.slug}" style="left:${b.x}%;top:${b.y}%;" aria-label="Learn about ${b.name}">
            <span class="cp-dot"></span>
            <span class="cp-tag">${b.name}</span>
          </button>
        `;
      }).join("");

      layer.querySelectorAll(".city-pin").forEach(btn => {
        btn.addEventListener("click", () => {
          const b = buildings.find(x => x.slug === btn.dataset.slug);
          if (b) openLandmarkModal(b, info, pref);
        });
      });
    }

    if (ribbon) {
      ribbon.innerHTML = `<span class="slr-label">${info.city} Landmarks:</span>` + buildings.map(b => `
        <button type="button" class="slr-chip" data-slug="${b.slug}" aria-label="Info about ${b.name}">
          <span class="cp-dot"></span>${b.name}
        </button>
      `).join("");

      ribbon.querySelectorAll(".slr-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          const b = buildings.find(x => x.slug === btn.dataset.slug);
          if (b) openLandmarkModal(b, info, pref);
        });
      });
    }
  }

  function ensureModalAndSearch() {
    if (document.getElementById("mutafyLandmarkModal")) return;
    const modal = document.createElement("div");
    modal.id = "mutafyLandmarkModal";
    modal.className = "lm-modal-backdrop";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="lm-modal-card" role="dialog" aria-modal="true" aria-labelledby="lmTitle">
        <div class="lm-head">
          <div>
            <span id="lmCityPill" class="pill">Kuala Lumpur · Malaysia</span>
            <h2 id="lmTitle" style="margin-top:8px;">Landmark</h2>
          </div>
          <button id="lmCloseBtn" class="h-arrow-btn" type="button" aria-label="Close">✕</button>
        </div>
        <div id="lmMetaRow" class="lm-meta-row"></div>
        <p id="lmDesc" style="margin:10px 0 16px;font-size:14.5px;color:var(--muted);line-height:1.6;"></p>
        <div class="actions" style="margin-top:0;">
          <a id="lmFullIndexLink" class="btn btn-primary btn-sm" href="./landmarks/">Open Searchable City Index</a>
          <button id="lmSwitchCityBtn" class="btn btn-ghost btn-sm" type="button">Visit This City Skyline</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
    document.getElementById("lmCloseBtn").addEventListener("click", () => { modal.hidden = true; });

    // Searchable 58-Landmark Global Directory Modal
    const smodal = document.createElement("div");
    smodal.id = "mutafySearchModal";
    smodal.className = "lm-modal-backdrop";
    smodal.hidden = true;
    smodal.innerHTML = `
      <div class="lm-modal-card" style="max-width:680px;" role="dialog" aria-modal="true" aria-label="Search notable buildings and cities">
        <div class="lm-head">
          <div>
            <span class="pill blue">Searchable Architecture Index · 14 Capitals · 58 Landmarks</span>
            <h2 style="margin-top:6px;">Search Cities &amp; Iconic Buildings</h2>
          </div>
          <button id="smCloseBtn" class="h-arrow-btn" type="button" aria-label="Close">✕</button>
        </div>
        <input id="smQuery" type="search" placeholder="Search Twin Towers, Merdeka 118, Marina Bay, Mt Fuji, Wat Arun, Taipei 101..." style="width:100%;min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid var(--border-strong);font-size:15px;margin:10px 0 12px;" />
        <div id="smResults" class="sm-results"></div>
        <div class="actions" style="margin-top:12px;">
          <a id="smDirLink" class="btn btn-ghost btn-sm" href="./landmarks/">Browse Full SEO Directory Page →</a>
        </div>
      </div>
    `;
    document.body.appendChild(smodal);
    smodal.addEventListener("click", e => { if (e.target === smodal) smodal.hidden = true; });
    document.getElementById("smCloseBtn").addEventListener("click", () => { smodal.hidden = true; });
    document.getElementById("smQuery").addEventListener("input", renderSearchResults);
  }

  function openLandmarkModal(b, cityInfo, pref) {
    ensureModalAndSearch();
    const m = document.getElementById("mutafyLandmarkModal");
    document.getElementById("lmCityPill").textContent = `${cityInfo.city} · ${cityInfo.country} (${cityInfo.code})`;
    document.getElementById("lmTitle").textContent = b.name;
    document.getElementById("lmMetaRow").innerHTML = `
      <span class="pill good">${b.height}</span>
      <span class="pill warn">Completed: ${b.year}</span>
      <span class="pill blue">${b.style}</span>
    `;
    document.getElementById("lmDesc").textContent = b.desc;
    document.getElementById("lmFullIndexLink").href = `${pref || assetPrefix()}landmarks/#${b.slug}`;
    const swBtn = document.getElementById("lmSwitchCityBtn");
    swBtn.onclick = () => {
      if (window.MutafyFX) window.MutafyFX.setPreferredCurrency(cityInfo.code);
      m.hidden = true;
    };
    m.hidden = false;
  }

  function renderSearchResults() {
    const q = (document.getElementById("smQuery").value || "").trim().toLowerCase();
    const all = (window.MutafyLandmarks && window.MutafyLandmarks.getAllBuildings()) || [];
    const hits = all.filter(b =>
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.country.toLowerCase().includes(q) ||
      b.style.toLowerCase().includes(q) ||
      b.desc.toLowerCase().includes(q)
    ).slice(0, 14);
    const pref = assetPrefix();
    document.getElementById("smDirLink").href = pref + "landmarks/";
    const box = document.getElementById("smResults");
    if (!hits.length) {
      box.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:13.5px;">No matching landmarks found. Try "Twin Towers", "Merdeka 118", "Marina Bay", "Fuji", or "Wat Arun".</div>`;
      return;
    }
    box.innerHTML = hits.map(b => `
      <div class="sm-row">
        <div>
          <strong>${b.name}</strong> <span class="pill" style="margin-left:6px;">${b.city} · ${b.cur}</span>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${b.height} · ${b.year} · ${b.style}</div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="btn btn-ghost btn-sm" data-sm-fly="${b.cur}" data-sm-slug="${b.slug}">Fly &amp; Info</button>
          <a class="btn btn-primary btn-sm" href="${pref}landmarks/#${b.slug}">Page</a>
        </div>
      </div>
    `).join("");
    box.querySelectorAll("[data-sm-fly]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cur = btn.dataset.smFly;
        const slug = btn.dataset.smSlug;
        document.getElementById("mutafySearchModal").hidden = true;
        if (window.MutafyFX) window.MutafyFX.setPreferredCurrency(cur);
        const cityInfo = getCities()[cur];
        const b = cityInfo && (cityInfo.buildings || []).find(x => x.slug === slug);
        if (b && cityInfo) setTimeout(() => openLandmarkModal(b, cityInfo, pref), 250);
      });
    });
  }

  function openSearchModal() {
    ensureModalAndSearch();
    const sm = document.getElementById("mutafySearchModal");
    sm.hidden = false;
    renderSearchResults();
    setTimeout(() => document.getElementById("smQuery").focus(), 40);
  }

  function updateClockAndPhase() {
    const info = getCities()[activeCode];
    if (!info) return;
    const t = getLocalTimeInfo(info.tz, info.tzAbbr);
    const stage = document.getElementById("mutafyCityBgStage");
    if (stage) {
      stage.classList.remove("phase-dawn", "phase-day", "phase-sunset", "phase-night");
      stage.classList.add("phase-" + t.phase);
    }
    const clockEl = document.getElementById("hudLocalClock");
    if (clockEl) {
      clockEl.textContent = `${t.clock} ${t.abbr} · ${t.phaseLabel}`;
    }
    const badge = document.getElementById("mutafyCityFloatBadge");
    if (badge) {
      badge.innerHTML = `<span class="cfb-dot"></span><strong>${info.city}</strong> · <span class="num">${t.clock} ${t.abbr}</span> <span class="cfb-lm">(${t.phaseLabel} · ${info.animalName})</span>`;
    }
  }

  function cycleTimePreview() {
    const order = ["auto", "day", "sunset", "night"];
    const next = order[(order.indexOf(timeModeOverride) + 1) % order.length];
    timeModeOverride = next;
    updateClockAndPhase();
    return next;
  }

  function applyCityTheme(curCode) {
    const cities = getCities();
    const code = cities[curCode] ? curCode : "MYR";
    activeCode = code;
    const info = cities[code];
    if (!info) return null;

    const p = info.palette;
    const r = document.documentElement.style;
    r.setProperty("--bg", p.bg);
    r.setProperty("--surface", p.surface);
    r.setProperty("--surface-alt", p.surfaceAlt);
    r.setProperty("--ink", p.ink);
    r.setProperty("--muted", p.muted);
    r.setProperty("--border", p.border);
    r.setProperty("--border-strong", p.borderStrong);
    r.setProperty("--accent", p.accent);
    r.setProperty("--accent-hover", p.accentHover);
    r.setProperty("--accent-soft", p.accentSoft);
    r.setProperty("--accent-border", p.accentBorder);

    const stage = ensureStage();
    const imgUrl = `${assetPrefix()}assets/cityscapes/${code.toLowerCase()}.webp`;

    // Smooth dual-layer crossfade (preloads incoming WebP before swapping opacity!)
    const activeLayer = stage.querySelector(".city-bg-img.active");
    const idleLayer = stage.querySelector(".city-bg-img:not(.active)");
    if (activeLayer && activeLayer.dataset.cur === code) {
      // Already showing this city
    } else if (idleLayer) {
      const preload = new Image();
      preload.onload = () => {
        idleLayer.src = imgUrl;
        idleLayer.dataset.cur = code;
        idleLayer.style.objectPosition = info.pos;
        requestAnimationFrame(() => {
          idleLayer.classList.add("active");
          if (activeLayer) activeLayer.classList.remove("active");
        });
      };
      preload.src = imgUrl;
      if (!activeLayer.getAttribute("src")) {
        activeLayer.src = imgUrl;
        activeLayer.dataset.cur = code;
        activeLayer.style.objectPosition = info.pos;
      }
    }

    const sub = document.getElementById("skyCitySub");
    if (sub) sub.textContent = `${info.city.toUpperCase()} · ${info.country.toUpperCase()}`;

    const fauna = document.getElementById("skyFaunaSvg");
    if (fauna) fauna.innerHTML = buildAnimalSvg(info.animal);

    renderBuildingPins(info);

    let badge = document.getElementById("mutafyCityFloatBadge");
    if (!badge) {
      badge = document.createElement("div");
      badge.id = "mutafyCityFloatBadge";
      badge.className = "city-float-badge";
      document.body.appendChild(badge);
    }

    updateClockAndPhase();
    if (!clockTimer) {
      clockTimer = setInterval(updateClockAndPhase, 1000);
    }

    return info;
  }

  return {
    get CITIES() { return getCities(); },
    applyCityTheme,
    openSearchModal,
    openLandmarkModal,
    cycleTimePreview,
    getLocalTimeInfo
  };
});
