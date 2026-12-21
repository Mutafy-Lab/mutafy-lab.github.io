/**
 * Living 14-Capital Cityscape Engine (V3 — Artisanal Per-Country Styles & Living City Motion):
 * - Instant, clean opacity-only fade-in/fade-out crossfade (zero scale morphing!) + silent 14-city WebP warm cache
 * - Diegetic brand logo lives directly inside each city's illustrated skyscraper banner / flagpole (zero floating chip!)
 * - Varied sky life: multi-shape/multi-size clouds, varied flocks of local birds, multi-size lanterns & sakura petals
 * - City-specific animated motion: Merlion water spray, rotating Flyer/London Eye, gliding Star Ferry/longtail boat/bus/train,
 *   fountain jets, aviation spire beacons, water reflections, and strolling street pedestrians!
 * - Real-time country IANA timezone clock + auto Dawn / Day / Sunset / Night reactivity
 * - Clickable building pins & searchable 58-landmark encyclopedia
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
  let timeModeOverride = "auto";
  let lastPanProgress = 0;
  const preloadedUrls = new Set();

  function assetPrefix() {
    if (typeof window === "undefined") return "./";
    const p = window.location.pathname;
    if (/\/source\/[^/]+\/?/.test(p)) return "../../";
    if (/\/(source|profit|3d-print|pro-csv|currency-converter|landmarks|shopee-my|shopee-sg|shopee-id|shopee-th|shopee-ph|shopee-vn|tiktok-shop|1688-landed-cost)\/?/.test(p)) {
      return "../";
    }
    return "./";
  }

  function getCities() {
    return (typeof window !== "undefined" && window.MutafyLandmarks && window.MutafyLandmarks.CITIES) || {};
  }

  function warmCacheAllCities() {
    const cities = getCities();
    const pref = assetPrefix();
    const codes = Object.keys(cities);
    let idx = 0;
    function loadNext() {
      if (idx >= codes.length) return;
      const url = `${pref}assets/cityscapes/${codes[idx].toLowerCase()}.webp`;
      idx++;
      if (!preloadedUrls.has(url)) {
        const im = new Image();
        im.onload = () => preloadedUrls.add(url);
        im.src = url;
      }
      setTimeout(loadNext, 140);
    }
    setTimeout(loadNext, 350);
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

  function buildVariedCloudsSvg() {
    return `
      <!-- Far tiny wisps (slowest, subtle) -->
      <g class="cloud-track cloud-xs" fill="#ffffff" opacity="0.22">
        <path d="M60 54 Q95 44 132 52 Q164 46 196 56 L60 56 Z"/>
        <path d="M490 38 Q525 30 565 36 Q595 31 625 40 L490 40 Z"/>
        <path d="M980 48 Q1018 39 1058 46 Q1092 41 1124 50 L980 50 Z"/>
        <path d="M1320 62 Q1352 54 1386 60 L1320 62 Z"/>
      </g>
      <!-- Large sculptural cumulus clouds (varied heights & silhouettes) -->
      <g class="cloud-track cloud-lg" fill="#ffffff" opacity="0.34">
        <path d="M110 102 Q145 64 198 76 Q240 48 296 74 Q342 66 370 102 Z"/>
        <path d="M640 82 Q678 52 726 64 Q772 38 830 62 Q868 58 892 86 L640 86 Z"/>
        <path d="M1140 112 Q1172 84 1214 92 Q1256 72 1306 94 Q1342 90 1364 114 Z"/>
      </g>
      <!-- Medium slender drifted clouds (faster foreground air layer) -->
      <g class="cloud-track cloud-md" fill="#ffffff" opacity="0.26">
        <path d="M280 144 Q316 126 362 134 Q396 122 436 144 Z"/>
        <path d="M840 130 Q890 108 948 122 Q988 112 1030 132 Z"/>
        <path d="M1260 148 Q1295 134 1338 142 Q1365 135 1392 148 Z"/>
      </g>`;
  }

  function buildVariedSkyLifeSvg(animalType) {
    if (animalType === "lantern") {
      return `
        <!-- Varied-size glowing Pingxi / festival sky lanterns rising at staggered speeds & depths -->
        <g class="anim-lantern l-lg"><ellipse cx="210" cy="210" rx="13" ry="18" fill="#ffb35c" opacity="0.88"/><ellipse cx="210" cy="213" rx="6" ry="9" fill="#fff0b8" opacity="0.82"/><rect x="204" y="226" width="12" height="3.5" rx="1" fill="#d94f2a"/></g>
        <g class="anim-lantern l-md"><ellipse cx="540" cy="230" rx="9" ry="12.5" fill="#ffc978" opacity="0.80"/><ellipse cx="540" cy="232" rx="4" ry="6" fill="#fff6d1" opacity="0.8"/><rect x="536" y="241" width="8" height="2.5" fill="#d94f2a"/></g>
        <g class="anim-lantern l-sm"><ellipse cx="890" cy="200" rx="6.5" ry="9" fill="#ffd894" opacity="0.72"/><rect x="887" y="208" width="6" height="2" fill="#d94f2a"/></g>
        <g class="anim-lantern l-xs"><ellipse cx="1060" cy="220" rx="4.5" ry="6.5" fill="#ffe1a8" opacity="0.64"/></g>
        <g class="anim-lantern l-md2"><ellipse cx="360" cy="245" rx="8" ry="11" fill="#ffbe6b" opacity="0.78"/><rect x="356" y="255" width="8" height="2.4" fill="#d94f2a"/></g>
        <!-- Distant bird pair -->
        <g class="anim-bird b-flock-sm"><path d="M0 8 Q5 2 10 7 Q15 2 20 8" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M26 14 Q30 10 34 13 Q38 10 42 14" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
    }
    if (animalType === "sakura") {
      return `
        <!-- Varied-size drifting sakura petals + soaring cranes of varied wingspans -->
        <g class="anim-petal p-lg"><ellipse cx="150" cy="24" rx="6.5" ry="3.6" fill="#f79eb3" transform="rotate(24 150 24)"/></g>
        <g class="anim-petal p-md"><ellipse cx="430" cy="14" rx="4.8" ry="2.7" fill="#ffc2d0" transform="rotate(-22 430 14)"/></g>
        <g class="anim-petal p-sm"><ellipse cx="720" cy="36" rx="3.4" ry="2.0" fill="#f28aa3" transform="rotate(42 720 36)"/></g>
        <g class="anim-petal p-md2"><ellipse cx="960" cy="20" rx="5.2" ry="3.0" fill="#ffb5c6" transform="rotate(-14 960 20)"/></g>
        <g class="anim-petal p-xs"><ellipse cx="1110" cy="44" rx="3.0" ry="1.8" fill="#ffd1dc" transform="rotate(30 1110 44)"/></g>
        <g class="anim-bird b-solo-lg"><path d="M0 16 Q13 2 26 13 Q39 2 52 16 Q39 9 26 17 Q13 9 0 16 Z" fill="currentColor" opacity="0.72"/></g>
        <g class="anim-bird b-pair-md"><path d="M0 10 Q8 2 16 9 Q24 2 32 10" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.62"/><path d="M38 17 Q44 11 50 16 Q56 11 62 17" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.52"/></g>`;
    }
    // Varied native birds: 1 large majestic glider + 1 medium swooper + 1 tiny distant 3-bird V-flock!
    return `
      <g class="anim-bird b-solo-lg">
        <path d="M0 17 Q14 2 28 14 Q42 2 56 17 Q42 10 28 19 Q14 10 0 17 Z" fill="currentColor" opacity="0.74"/>
      </g>
      <g class="anim-bird b-pair-md">
        <path d="M0 11 Q9 2 18 10 Q27 2 36 11 Q27 6 18 12 Q9 6 0 11 Z" fill="currentColor" opacity="0.58"/>
      </g>
      <g class="anim-bird b-flock-sm">
        <path d="M0 8 Q5 2 10 7 Q15 2 20 8" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="0.56"/>
        <path d="M24 14 Q28 9 32 13 Q36 9 40 14" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.48"/>
        <path d="M14 20 Q18 16 22 19 Q26 16 30 20" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.42"/>
      </g>`;
  }

  // City-specific living street, water, transit & architectural animations (1600x900 viewBox mapped over full screen!)
  function buildCityMotionSvg(code) {
    const walkersBottom = (y, cls = "walk-r") => `
      <g class="city-walker ${cls}" transform="translate(0,${y})">
        <circle cx="0" cy="-14" r="3.2" fill="currentColor"/><path d="M0 -10 L0 -3 M-3 -7 L3 -6 M0 -3 L-3 4 M0 -3 L3 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </g>`;

    switch (code) {
      case "SGD":
        // LIVE MERLION WATER SPRAY ARC ALIGNED TO MERLION MOUTH + MISTY SPLASH + ROTATING SINGAPORE FLYER + BAY RIPPLES + WALKERS!
        return `
          <!-- Merlion animated water spray jet arcing cleanly from mouth (462, 576) into Marina Bay -->
          <g class="merlion-spray" transform="translate(462, 576)">
            <path class="water-jet-main" d="M0 0 Q72 -18 148 118" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="4.4" stroke-linecap="round"/>
            <path class="water-jet-mist" d="M3 2 Q78 -10 142 122" fill="none" stroke="rgba(204,248,255,0.82)" stroke-width="2.5" stroke-linecap="round"/>
            <circle class="splash-drop sd1" cx="146" cy="118" r="4.2" fill="#ffffff"/>
            <circle class="splash-drop sd2" cx="156" cy="112" r="3.2" fill="#d8f8ff"/>
            <circle class="splash-drop sd3" cx="136" cy="114" r="2.8" fill="#ffffff"/>
            <ellipse class="splash-ring" cx="146" cy="122" rx="22" ry="5.5" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="2"/>
          </g>
          <!-- Slowly rotating Singapore Flyer rim aligned to wheel (1342, 412) -->
          <g class="flyer-wheel" transform="translate(1342, 412)">
            <circle cx="0" cy="0" r="78" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.4" stroke-dasharray="6 12"/>
          </g>
          <!-- Marina Bay shimmering water ripples -->
          <g class="water-ripples" stroke="rgba(255,255,255,0.52)" stroke-width="1.8" stroke-linecap="round">
            <line class="wr1" x1="560" y1="735" x2="690" y2="735"/><line class="wr2" x1="840" y1="770" x2="1010" y2="770"/>
            <line class="wr3" x1="1120" y1="748" x2="1260" y2="748"/><line class="wr2" x1="420" y1="812" x2="560" y2="812"/>
          </g>
          <!-- Waterfront promenade walkers -->
          ${walkersBottom(842, "walk-r")}
          ${walkersBottom(850, "walk-l-slow")}
          ${walkersBottom(846, "walk-r-mid")}
        `;

      case "MYR":
        // KL Batik: Aviation beacons aligned to Merdeka 118, Twin Towers & KL Tower + street walkers!
        return `
          <circle class="spire-beacon b1" cx="432" cy="68" r="4.5" fill="#ff4d3d"/>
          <circle class="spire-beacon b2" cx="575" cy="118" r="3.8" fill="#ff4d3d"/>
          <circle class="spire-beacon b3" cx="732" cy="118" r="3.8" fill="#ff4d3d"/>
          <circle class="spire-beacon b2" cx="948" cy="168" r="3.8" fill="#ff8f3d"/>
          <!-- Street-level walkers along Dataran Merdeka boulevard -->
          ${walkersBottom(844, "walk-r")}
          ${walkersBottom(852, "walk-l-slow")}
          ${walkersBottom(848, "walk-r-mid")}
          ${walkersBottom(856, "walk-l-fast")}
        `;

      case "IDR":
        // Jakarta Wayang: Bundaran HI animated water fountain jets (992, 725) + Monas golden flame shimmer (520, 145) + boulevard walkers!
        return `
          <g class="fountain-jets" transform="translate(992, 725)">
            <path class="water-jet-main" d="M0 0 Q-38 -48 -72 16" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="2.8" stroke-linecap="round"/>
            <path class="water-jet-main" d="M0 0 Q0 -62 0 10" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="3.2" stroke-linecap="round"/>
            <path class="water-jet-main" d="M0 0 Q38 -48 72 16" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="2.8" stroke-linecap="round"/>
            <ellipse class="splash-ring" cx="0" cy="18" rx="64" ry="9" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="1.8"/>
          </g>
          <circle class="flame-glow" cx="520" cy="145" r="18" fill="#ffd25a" opacity="0.52"/>
          ${walkersBottom(846, "walk-r")}
          ${walkersBottom(854, "walk-l-slow")}
          ${walkersBottom(850, "walk-r-mid")}
        `;

      case "THB":
        // Bangkok: Chao Phraya gliding longtail boat + shimmering river ripples + Wat Arun spire glints!
        return `
          <g class="glide-boat">
            <path d="M0 785 L68 785 L84 776 L14 776 Z" fill="#5e3721"/>
            <path d="M18 776 Q40 762 62 776" fill="#d94f2a" opacity="0.88"/>
            <line x1="68" y1="782" x2="96" y2="790" stroke="#3a2214" stroke-width="1.8"/>
            <line x1="-26" y1="789" x2="-2" y2="789" stroke="rgba(255,255,255,0.72)" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g class="water-ripples" stroke="rgba(255,244,210,0.45)" stroke-width="1.6" stroke-linecap="round">
            <line class="wr1" x1="240" y1="812" x2="390" y2="812"/><line class="wr2" x1="720" y1="826" x2="880" y2="826"/>
            <line class="wr3" x1="1120" y1="806" x2="1270" y2="806"/>
          </g>
          <circle class="spire-beacon b1" cx="350" cy="360" r="5" fill="#ffe18c"/>
        `;

      case "HKD":
        // Hong Kong: Classic green-and-white Star Ferry gliding across Victoria Harbour + shimmering water!
        return `
          <g class="glide-ferry">
            <rect x="0" y="758" width="84" height="16" rx="4" fill="#fffdf9" stroke="#1b5e4b" stroke-width="1.8"/>
            <rect x="0" y="772" width="84" height="9" rx="2" fill="#186b52"/>
            <rect x="14" y="762" width="12" height="6" fill="#186b52" opacity="0.65"/>
            <rect x="34" y="762" width="12" height="6" fill="#186b52" opacity="0.65"/>
            <rect x="54" y="762" width="12" height="6" fill="#186b52" opacity="0.65"/>
            <rect x="36" y="749" width="12" height="9" rx="1" fill="#e85a34"/>
            <line x1="-38" y1="783" x2="-4" y2="783" stroke="rgba(255,255,255,0.78)" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <g class="water-ripples" stroke="rgba(255,240,196,0.45)" stroke-width="1.6" stroke-linecap="round">
            <line class="wr1" x1="260" y1="816" x2="430" y2="816"/><line class="wr2" x1="780" y1="828" x2="960" y2="828"/>
            <line class="wr3" x1="1140" y1="808" x2="1310" y2="808"/>
          </g>
          <circle class="spire-beacon b1" cx="620" cy="240" r="4" fill="#ff5544"/>
          <circle class="spire-beacon b2" cx="980" cy="215" r="4" fill="#ff5544"/>
        `;

      case "JPY":
        // Tokyo: Sleek commuter/Shinkansen train gliding across bridge + Senso-ji street pedestrians + Skytree beacon!
        return `
          <g class="glide-train">
            <rect x="0" y="646" width="180" height="12" rx="6" fill="#fffdf9" stroke="#2c3e6b" stroke-width="1.5"/>
            <line x1="8" y1="652" x2="172" y2="652" stroke="#1e56a0" stroke-width="2.6"/>
          </g>
          <circle class="spire-beacon b1" cx="1370" cy="145" r="4.5" fill="#ff3b4e"/>
          <circle class="spire-beacon b2" cx="240" cy="220" r="4" fill="#ff3b4e"/>
          ${walkersBottom(844, "walk-r")}
          ${walkersBottom(852, "walk-l-slow")}
          ${walkersBottom(848, "walk-r-mid")}
        `;

      case "GBP":
        // London Art Deco: Iconic crimson double-decker bus + rotating London Eye aligned at (866, 456) + Thames ripples + walkers!
        return `
          <g class="glide-bus">
            <rect x="0" y="556" width="52" height="24" rx="4" fill="#c92a2a" stroke="#7a1515" stroke-width="1.4"/>
            <rect x="5" y="560" width="10" height="6" rx="1" fill="#fff3db"/>
            <rect x="19" y="560" width="10" height="6" rx="1" fill="#fff3db"/>
            <rect x="33" y="560" width="13" height="6" rx="1" fill="#fff3db"/>
            <rect x="5" y="570" width="12" height="6" rx="1" fill="#fff3db"/>
            <rect x="21" y="570" width="14" height="6" rx="1" fill="#fff3db"/>
            <circle cx="11" cy="581" r="4" fill="#1e1e1e"/><circle cx="40" cy="581" r="4" fill="#1e1e1e"/>
          </g>
          <g class="flyer-wheel" transform="translate(866, 456)">
            <circle cx="0" cy="0" r="82" fill="none" stroke="rgba(255,248,220,0.42)" stroke-width="2.4" stroke-dasharray="7 10"/>
          </g>
          <g class="water-ripples" stroke="rgba(255,248,230,0.45)" stroke-width="1.8" stroke-linecap="round">
            <line class="wr1" x1="380" y1="762" x2="540" y2="762"/><line class="wr2" x1="780" y1="812" x2="960" y2="812"/>
          </g>
          ${walkersBottom(850, "walk-r")}
          ${walkersBottom(854, "walk-l-slow")}
        `;

      case "KRW":
        // Seoul: Namsan cable car gliding + Han River ripples + Lotte spire beacon + Gwanghwamun plaza walkers!
        return `
          <g class="glide-cable">
            <rect x="0" y="420" width="22" height="14" rx="3" fill="#d94f2a" stroke="#fffdf9" stroke-width="1.4"/>
            <rect x="4" y="423" width="14" height="6" fill="#fff6d6"/>
          </g>
          <circle class="spire-beacon b1" cx="1220" cy="185" r="4.5" fill="#ff4d3d"/>
          <g class="water-ripples" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-linecap="round">
            <line class="wr1" x1="360" y1="798" x2="520" y2="798"/><line class="wr2" x1="920" y1="810" x2="1080" y2="810"/>
          </g>
          ${walkersBottom(848, "walk-r")}
          ${walkersBottom(854, "walk-l-slow")}
        `;

      case "INR":
        // New Delhi Miniature: Reflecting pool twin fountain jets aligned at (562, 782) & (705, 816) + strolling visitors!
        return `
          <g class="fountain-jets" transform="translate(562, 782)">
            <path class="water-jet-main" d="M0 0 Q-18 -32 -34 10" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2.4" stroke-linecap="round"/>
            <path class="water-jet-main" d="M0 0 Q18 -32 34 10" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <g class="fountain-jets" transform="translate(705, 816)">
            <path class="water-jet-main" d="M0 0 Q-16 -28 -30 8" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round"/>
            <path class="water-jet-main" d="M0 0 Q16 -28 30 8" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          ${walkersBottom(844, "walk-r")}
          ${walkersBottom(852, "walk-l-slow")}
          ${walkersBottom(848, "walk-r-mid")}
          ${walkersBottom(856, "walk-l-fast")}
        `;

      default:
        // Manila, Hanoi, Taipei, Beijing, Washington D.C.: shimmering water/lake ripples + spire pulse + lively strolling street pedestrians!
        return `
          <g class="water-ripples" stroke="rgba(255,255,255,0.42)" stroke-width="1.6" stroke-linecap="round">
            <line class="wr1" x1="310" y1="796" x2="460" y2="796"/><line class="wr2" x1="840" y1="812" x2="990" y2="812"/>
            <line class="wr3" x1="1150" y1="792" x2="1280" y2="792"/>
          </g>
          <circle class="spire-beacon b1" cx="800" cy="210" r="4" fill="#ff5a47"/>
          ${walkersBottom(844, "walk-r")}
          ${walkersBottom(852, "walk-l-slow")}
          ${walkersBottom(848, "walk-r-mid")}
        `;
    }
  }

  function ensureStage() {
    let stage = document.getElementById("mutafyCityBgStage");
    if (stage) return stage;
    stage = document.createElement("div");
    stage.id = "mutafyCityBgStage";
    stage.className = "city-bg-stage phase-day";
    stage.innerHTML = `
      <div id="cityPanCanvas" class="city-pan-canvas">
        <img class="city-bg-img layer-a active" alt="" loading="eager" decoding="sync" />
        <img class="city-bg-img layer-b" alt="" loading="eager" decoding="sync" />
        <div class="city-phase-tint"></div>
        <!-- Living 60fps Sky & City World Animation Layer (Pans smoothly with the background on mobile!) -->
        <div class="city-anim-layer" aria-hidden="true">
          <div class="sky-stars">
            <span style="left:12%;top:11%;animation-delay:0s"></span><span style="left:24%;top:7%;animation-delay:0.7s"></span>
            <span style="left:38%;top:14%;animation-delay:1.4s"></span><span style="left:52%;top:8%;animation-delay:0.4s"></span>
            <span style="left:66%;top:12%;animation-delay:1.8s"></span><span style="left:79%;top:9%;animation-delay:1.1s"></span>
            <span style="left:89%;top:16%;animation-delay:0.5s"></span><span style="left:44%;top:6%;animation-delay:2.1s"></span>
          </div>
          <div class="sky-celestial"></div>
          <svg class="sky-clouds" viewBox="0 0 1440 280" preserveAspectRatio="none">${buildVariedCloudsSvg()}</svg>
          <svg id="skyFaunaSvg" class="sky-fauna" viewBox="0 0 1200 280" preserveAspectRatio="xMidYMin slice"></svg>
          <svg id="cityMotionSvg" class="city-motion-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"></svg>
        </div>
      </div>
      <div class="city-bg-veil"></div>
    `;
    document.body.insertBefore(stage, document.body.firstChild);
    window.addEventListener("resize", () => setPanProgress(lastPanProgress), { passive: true });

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

    warmCacheAllCities();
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
      ribbon.innerHTML = `<span class="slr-label">${info.city}:</span>` + buildings.map(b => `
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
        if (b && cityInfo) setTimeout(() => openLandmarkModal(b, cityInfo, pref), 200);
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
      clockEl.textContent = `${info.city} · ${t.clock} ${t.abbr} · ${t.phaseLabel}`;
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

    // Instant, clean opacity-only fade-in / fade-out (ZERO scale morphing!)
    const activeLayer = stage.querySelector(".city-bg-img.active");
    const idleLayer = stage.querySelector(".city-bg-img:not(.active)");
    const swapLayers = () => {
      if (!idleLayer) return;
      idleLayer.src = imgUrl;
      idleLayer.dataset.cur = code;
      idleLayer.style.objectPosition = info.pos;
      idleLayer.classList.add("active");
      if (activeLayer) activeLayer.classList.remove("active");
    };

    if (activeLayer && activeLayer.dataset.cur === code) {
      // Already active
    } else if (!activeLayer || !activeLayer.getAttribute("src")) {
      if (activeLayer) {
        activeLayer.src = imgUrl;
        activeLayer.dataset.cur = code;
        activeLayer.style.objectPosition = info.pos;
      }
      preloadedUrls.add(imgUrl);
    } else if (preloadedUrls.has(imgUrl)) {
      swapLayers();
    } else {
      const preload = new Image();
      preload.onload = () => {
        preloadedUrls.add(imgUrl);
        if (activeCode === code) swapLayers();
      };
      preload.src = imgUrl;
    }

    const fauna = document.getElementById("skyFaunaSvg");
    if (fauna) fauna.innerHTML = buildVariedSkyLifeSvg(info.animal);

    const cityMotion = document.getElementById("cityMotionSvg");
    if (cityMotion) cityMotion.innerHTML = buildCityMotionSvg(code);

    renderBuildingPins(info);
    updateClockAndPhase();
    if (!clockTimer) {
      clockTimer = setInterval(updateClockAndPhase, 1000);
    }

    return info;
  }

  function setPanProgress(progress) {
    lastPanProgress = Math.max(0, Math.min(1, Number(progress) || 0));
    const canvas = document.getElementById("cityPanCanvas");
    if (!canvas) return;
    if (window.innerWidth > 960 || !document.body.classList.contains("h-mode")) {
      canvas.style.transform = "";
      return;
    }
    const maxPan = Math.max(0, canvas.offsetWidth - window.innerWidth);
    const shift = Math.round(lastPanProgress * maxPan);
    canvas.style.transform = `translate3d(-${shift}px, 0, 0)`;
  }

  return {
    get CITIES() { return getCities(); },
    applyCityTheme,
    setPanProgress,
    openSearchModal,
    openLandmarkModal,
    cycleTimePreview,
    getLocalTimeInfo
  };
});
