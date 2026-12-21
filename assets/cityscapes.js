/**
 * 14 Museum-Grade Frontier 2D Capital Cityscape Panoramas + Harmonized Soft-Vibrant Country Palettes.
 * Switching currency in the topbar morphs BOTH the architectural cityscape artwork AND the page palette.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyCityscapes = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function assetPrefix() {
    if (typeof window === "undefined") return "./";
    const p = window.location.pathname;
    if (/\/(profit|3d-print|pro-csv|currency-converter|shopee-my|shopee-sg|shopee-id|shopee-th|shopee-ph|shopee-vn|tiktok-shop|1688-landed-cost)\/?/.test(p)) {
      return "../";
    }
    return "./";
  }

  const CITIES = {
    MYR: {
      city: "Kuala Lumpur", country: "Malaysia",
      landmarks: "Petronas Twin Towers · Merdeka 118 · TRX 106 · KL Tower · Sultan Abdul Samad",
      pos: "center 24%",
      palette: {
        bg: "#faf7f2", surface: "#ffffff", surfaceAlt: "#f4eee5", ink: "#2d2520", muted: "#665b52",
        border: "#e8dfd2", borderStrong: "#d5c8b7",
        accent: "#e85a34", accentHover: "#cc4723", accentSoft: "#fff0e9", accentBorder: "#f8cbb9",
        skyA: "#ffe0cc", skyB: "#d4f3e7", skyC: "#fef1c7"
      }
    },
    SGD: {
      city: "Singapore", country: "Singapore",
      landmarks: "Marina Bay Sands · ArtScience Lotus · Esplanade · Merlion · Singapore Flyer",
      pos: "center 28%",
      palette: {
        bg: "#f4faf8", surface: "#ffffff", surfaceAlt: "#e8f4f0", ink: "#192926", muted: "#4b6460",
        border: "#cfe4dd", borderStrong: "#b3d4c9",
        accent: "#0d9488", accentHover: "#0a756b", accentSoft: "#e6f8f5", accentBorder: "#a7e3da",
        skyA: "#ccf3eb", skyB: "#d6ebff", skyC: "#fef4d0"
      }
    },
    IDR: {
      city: "Jakarta", country: "Indonesia",
      landmarks: "Monas · Bundaran HI · Wisma 46 · Istiqlal · Thamrin Nine",
      pos: "center 40%",
      palette: {
        bg: "#faf6f0", surface: "#ffffff", surfaceAlt: "#f3ebe0", ink: "#2d231c", muted: "#68594e",
        border: "#e6dace", borderStrong: "#d4c3b3",
        accent: "#d95b26", accentHover: "#b84819", accentSoft: "#fdefe7", accentBorder: "#f5c5ae",
        skyA: "#ffdfcc", skyB: "#fbecc8", skyC: "#d6eee3"
      }
    },
    THB: {
      city: "Bangkok", country: "Thailand",
      landmarks: "Wat Arun · Rama VIII Bridge · MahaNakhon · Baiyoke II · Chao Phraya",
      pos: "center 28%",
      palette: {
        bg: "#fbf8f1", surface: "#ffffff", surfaceAlt: "#f5eedd", ink: "#2e251c", muted: "#6b5d4e",
        border: "#e9dec7", borderStrong: "#d7c7a7",
        accent: "#d97706", accentHover: "#b45f04", accentSoft: "#fef6df", accentBorder: "#f4d78b",
        skyA: "#ffebc2", skyB: "#ffdcd2", skyC: "#d6f2ea"
      }
    },
    PHP: {
      city: "Manila", country: "Philippines",
      landmarks: "Manila Bay Sunset · Intramuros · Rizal Monument · Makati & BGC",
      pos: "center 52%",
      palette: {
        bg: "#fbf7f5", surface: "#ffffff", surfaceAlt: "#f5ebe7", ink: "#2e2321", muted: "#6b5955",
        border: "#eadbd5", borderStrong: "#d8c3ba",
        accent: "#e1564b", accentHover: "#c14137", accentSoft: "#feefed", accentBorder: "#f8c4bf",
        skyA: "#ffd8ce", skyB: "#ffe9c7", skyC: "#d6e5fb"
      }
    },
    VND: {
      city: "Hanoi", country: "Vietnam",
      landmarks: "Hoan Kiem Lake · Turtle Tower · Huc Bridge · Lotte Center · Old Quarter",
      pos: "center 48%",
      palette: {
        bg: "#faf7f1", surface: "#ffffff", surfaceAlt: "#f3ede1", ink: "#2d241d", muted: "#685c50",
        border: "#e8decb", borderStrong: "#d6c7ae",
        accent: "#d6453a", accentHover: "#b53329", accentSoft: "#fdeee9", accentBorder: "#f5c2ba",
        skyA: "#ffe4cc", skyB: "#d6f2e6", skyC: "#fef0c8"
      }
    },
    TWD: {
      city: "Taipei", country: "Taiwan",
      landmarks: "Taipei 101 · CKS Memorial Hall · Nan Shan Plaza · Elephant Mountain",
      pos: "center 42%",
      palette: {
        bg: "#f5faf8", surface: "#ffffff", surfaceAlt: "#e9f3ef", ink: "#1b2b27", muted: "#4e6660",
        border: "#d1e5de", borderStrong: "#b5d4ca",
        accent: "#0f8b74", accentHover: "#0b6e5b", accentSoft: "#e6f7f3", accentBorder: "#a7e1d4",
        skyA: "#d3f2e8", skyB: "#ffe2cc", skyC: "#dceafb"
      }
    },
    HKD: {
      city: "Hong Kong", country: "Hong Kong",
      landmarks: "Bank of China Tower · Two IFC · Victoria Peak · Star Ferry",
      pos: "center 48%",
      palette: {
        bg: "#f4f9fb", surface: "#ffffff", surfaceAlt: "#e8f2f6", ink: "#1b2830", muted: "#506470",
        border: "#d1e2ea", borderStrong: "#b5d0dc",
        accent: "#0e869b", accentHover: "#0a697a", accentSoft: "#e5f6f9", accentBorder: "#a6dce6",
        skyA: "#cbeaf4", skyB: "#ffe2d4", skyC: "#d8e6fb"
      }
    },
    JPY: {
      city: "Tokyo", country: "Japan",
      landmarks: "Mount Fuji · Tokyo Skytree · Tokyo Tower · Senso-ji · Sakura",
      pos: "center 22%",
      palette: {
        bg: "#fcf7f7", surface: "#ffffff", surfaceAlt: "#f6ecee", ink: "#2d2226", muted: "#6c5960",
        border: "#ecdbe0", borderStrong: "#dac0c8",
        accent: "#df4e5b", accentHover: "#be3945", accentSoft: "#fdeef0", accentBorder: "#f7c2c9",
        skyA: "#ffdce2", skyB: "#dce8fc", skyC: "#fff1d6"
      }
    },
    KRW: {
      city: "Seoul", country: "South Korea",
      landmarks: "Lotte World Tower · N Seoul Tower · Gwanghwamun · 63 Building · Han River",
      pos: "center 46%",
      palette: {
        bg: "#f6f7fc", surface: "#ffffff", surfaceAlt: "#eceff9", ink: "#1e2336", muted: "#555d78",
        border: "#d8dff0", borderStrong: "#bec8e4",
        accent: "#4b62d6", accentHover: "#394cb8", accentSoft: "#edf0fc", accentBorder: "#bec9f4",
        skyA: "#dce3fc", skyB: "#ffe2dc", skyC: "#d6f2ec"
      }
    },
    CNY: {
      city: "Beijing", country: "China",
      landmarks: "Temple of Heaven · China Zun · CCTV Tower · Forbidden City",
      pos: "center 45%",
      palette: {
        bg: "#fbf6f1", surface: "#ffffff", surfaceAlt: "#f4eae0", ink: "#2e211c", muted: "#6c584f",
        border: "#ead9ca", borderStrong: "#d7bfa9",
        accent: "#cf3e2b", accentHover: "#ad2f1f", accentSoft: "#fdece9", accentBorder: "#f5beb6",
        skyA: "#ffdfd2", skyB: "#fef0c5", skyC: "#dce7f7"
      }
    },
    INR: {
      city: "New Delhi", country: "India",
      landmarks: "India Gate · Lotus Temple · Qutub Minar · Rashtrapati Bhavan",
      pos: "center 44%",
      palette: {
        bg: "#fcf8f2", surface: "#ffffff", surfaceAlt: "#f6eee0", ink: "#2f2419", muted: "#6c5b49",
        border: "#eadcc7", borderStrong: "#d8c4a6",
        accent: "#dc6b19", accentHover: "#b9560f", accentSoft: "#fef1e5", accentBorder: "#f7cca6",
        skyA: "#ffe3c2", skyB: "#d6f2e8", skyC: "#ffdedb"
      }
    },
    USD: {
      city: "Washington, D.C.", country: "United States",
      landmarks: "U.S. Capitol · Washington Monument · Lincoln Memorial · Tidal Basin",
      pos: "center 50%",
      palette: {
        bg: "#f6f8fc", surface: "#ffffff", surfaceAlt: "#ebf0f8", ink: "#1b2538", muted: "#515e75",
        border: "#d7e0ef", borderStrong: "#bcc9e0",
        accent: "#2d63cc", accentHover: "#204ca3", accentSoft: "#eaf1fe", accentBorder: "#b8d0fa",
        skyA: "#d8e6fc", skyB: "#ffe5d6", skyC: "#d8f2ea"
      }
    },
    GBP: {
      city: "London", country: "United Kingdom",
      landmarks: "The Shard · Big Ben · Tower Bridge · London Eye · The Gherkin",
      pos: "center 48%",
      palette: {
        bg: "#faf6f7", surface: "#ffffff", surfaceAlt: "#f3ebee", ink: "#2a2025", muted: "#65565e",
        border: "#e8dae0", borderStrong: "#d4bfc8",
        accent: "#c23b53", accentHover: "#a02a3f", accentSoft: "#fdedf0", accentBorder: "#f4bcc6",
        skyA: "#f9dce3", skyB: "#dae6f9", skyC: "#faeecd"
      }
    }
  };

  function applyCityTheme(curCode) {
    const code = CITIES[curCode] ? curCode : "MYR";
    const info = CITIES[code];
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
    r.setProperty("--sky-a", p.skyA);
    r.setProperty("--sky-b", p.skyB);
    r.setProperty("--sky-c", p.skyC);

    document.body.style.backgroundImage =
      `radial-gradient(640px 440px at 8% 4%, ${p.skyA}99, transparent 68%),` +
      `radial-gradient(580px 400px at 92% 7%, ${p.skyB}88, transparent 68%),` +
      `radial-gradient(520px 360px at 52% 18%, ${p.skyC}66, transparent 70%)`;

    const imgUrl = `${assetPrefix()}assets/cityscapes/${code.toLowerCase()}.webp`;

    let horizon = document.getElementById("mutafyCityHorizon");
    const main = document.querySelector("main");
    if (main && !horizon) {
      horizon = document.createElement("div");
      horizon.id = "mutafyCityHorizon";
      horizon.className = "city-horizon-card";
      main.insertBefore(horizon, main.firstChild);
    }
    if (horizon) {
      horizon.innerHTML = `
        <img class="city-art-img" src="${imgUrl}" alt="${info.city}, ${info.country} 2D editorial skyline (${info.landmarks})" style="object-position:${info.pos};" loading="eager" decoding="sync" />
        <div class="city-horizon-meta">
          <span class="city-pill"><strong>${info.city}</strong> · ${info.country} (${code})</span>
          <span class="city-landmarks">${info.landmarks}</span>
        </div>
      `;
    }

    // Subtle footer architectural strip using the same ultra-detailed panorama
    let footSky = document.getElementById("mutafyCityFooterBg");
    const foot = document.querySelector("footer.foot");
    if (foot && !footSky) {
      footSky = document.createElement("div");
      footSky.id = "mutafyCityFooterBg";
      footSky.className = "city-footer-silhouette";
      foot.parentNode.insertBefore(footSky, foot);
    }
    if (footSky) {
      footSky.innerHTML = `<img class="city-foot-img" src="${imgUrl}" alt="" aria-hidden="true" style="object-position:${info.pos};" loading="lazy" decoding="async" />`;
    }
    return info;
  }

  return { CITIES, applyCityTheme };
});
