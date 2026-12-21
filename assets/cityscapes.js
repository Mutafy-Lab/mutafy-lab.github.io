/**
 * 14 Hand-Crafted 2D Flat-Editorial Capital Cityscapes + Harmonized Soft-Vibrant Country Palettes.
 * Switching currency in the topbar morphs both the color atmosphere and the architectural horizon.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyCityscapes = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CITIES = {
    MYR: {
      city: "Kuala Lumpur",
      country: "Malaysia",
      landmarks: "Petronas Twin Towers · Merdeka 118 · TRX 106 · KL Tower",
      palette: {
        bg: "#faf7f2", surface: "#ffffff", surfaceAlt: "#f4eee5", ink: "#2d2520", muted: "#665b52",
        border: "#e8dfd2", borderStrong: "#d5c8b7",
        accent: "#e85a34", accentHover: "#cc4723", accentSoft: "#fff0e9", accentBorder: "#f8cbb9",
        skyA: "#ffe0cc", skyB: "#d4f3e7", skyC: "#fef1c7",
        far: "#e8d5c8", mid: "#d4a68e", front: "#b36146", glow: "#ffbe8f"
      },
      svg: `
        <!-- Sunlit tropical sky & gentle clouds -->
        <circle cx="920" cy="72" r="34" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M90 105 Q150 86 220 98 Q280 80 350 102 L350 120 L90 120 Z" fill="#ffffff" opacity="0.55"/>
        <path d="M740 86 Q800 72 860 84 Q910 70 960 88 L960 104 L740 104 Z" fill="#ffffff" opacity="0.45"/>
        <!-- Far Titiwangsa ridge & low skyline -->
        <path d="M0 190 Q180 142 360 172 Q580 138 820 168 Q1020 144 1200 176 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.72"/>
        <!-- Midground KL blocks & Sultan Abdul Samad domes -->
        <g fill="var(--city-mid)" opacity="0.78">
          <rect x="42" y="156" width="32" height="64" rx="2"/>
          <rect x="84" y="140" width="28" height="80" rx="2"/>
          <rect x="132" y="168" width="94" height="52" rx="2"/>
          <path d="M148 168 Q158 148 168 168 Z M172 168 Q182 142 192 168 Z M196 168 Q206 148 216 168 Z"/>
          <rect x="330" y="148" width="30" height="72" rx="2"/>
          <rect x="528" y="152" width="34" height="68" rx="2"/>
          <rect x="650" y="144" width="36" height="76" rx="2"/>
          <rect x="848" y="150" width="32" height="70" rx="2"/>
          <rect x="1032" y="146" width="42" height="74" rx="2"/>
          <rect x="1088" y="160" width="34" height="60" rx="2"/>
          <rect x="1134" y="152" width="32" height="68" rx="2"/>
        </g>
        <!-- Iconic Foreground Landmarks -->
        <g fill="var(--city-front)">
          <!-- KL Tower (Menara KL) left-center -->
          <rect x="266" y="114" width="12" height="106"/>
          <path d="M254 114 L290 114 L286 98 L258 98 Z"/>
          <rect x="252" y="92" width="40" height="7" rx="3"/>
          <path d="M261 92 L283 92 L276 78 L268 78 Z"/>
          <rect x="270.5" y="42" width="3" height="38"/>
          <!-- Petronas Twin Towers (with Skybridge + spires) -->
          <!-- Tower 1 -->
          <rect x="396" y="120" width="34" height="100"/>
          <rect x="400" y="96" width="26" height="26"/>
          <rect x="404" y="76" width="18" height="22"/>
          <polygon points="407,76 419,76 413,54"/>
          <rect x="412" y="34" width="2.2" height="22"/>
          <!-- Tower 2 -->
          <rect x="456" y="120" width="34" height="100"/>
          <rect x="460" y="96" width="26" height="26"/>
          <rect x="464" y="76" width="18" height="22"/>
          <polygon points="467,76 479,76 473,54"/>
          <rect x="472" y="34" width="2.2" height="22"/>
          <!-- Skybridge & support legs -->
          <rect x="428" y="132" width="30" height="6" rx="1"/>
          <path d="M430 156 L443 138 L456 156" stroke="var(--city-front)" stroke-width="2.2" fill="none"/>
          <!-- Merdeka 118 (PNB 118 - faceted asymmetric crystalline silhouette + tall spire) -->
          <polygon points="578,220 584,96 606,66 626,82 634,220"/>
          <polygon points="584,96 606,66 610,220 578,220" opacity="0.22" fill="#ffffff"/>
          <rect x="604.5" y="16" width="3" height="52"/>
          <!-- The Exchange 106 (TRX - crisp tower + illuminated faceted glass crown) -->
          <rect x="726" y="88" width="44" height="132"/>
          <polygon points="726,88 734,58 762,58 770,88" opacity="0.88"/>
          <polygon points="736,58 748,46 760,58" opacity="0.72"/>
          <!-- Right-side modern KLCC / Bukit Bintang towers -->
          <rect x="920" y="126" width="30" height="94" rx="2"/>
          <rect x="960" y="112" width="36" height="108" rx="2"/>
          <polygon points="960,112 996,112 996,100 968,100"/>
        </g>
        <!-- Crisp sunlit window accents -->
        <g stroke="#fff8f0" stroke-width="1.4" opacity="0.48">
          <line x1="413" y1="90" x2="413" y2="210"/><line x1="473" y1="90" x2="473" y2="210"/>
          <line x1="606" y1="74" x2="606" y2="210"/><line x1="748" y1="62" x2="748" y2="210"/>
        </g>
      `
    },

    SGD: {
      city: "Singapore",
      country: "Singapore",
      landmarks: "Marina Bay Sands · ArtScience Lotus · Singapore Flyer · Supertrees",
      palette: {
        bg: "#f4faf8", surface: "#ffffff", surfaceAlt: "#e8f4f0", ink: "#192926", muted: "#4b6460",
        border: "#cfe4dd", borderStrong: "#b3d4c9",
        accent: "#0d9488", accentHover: "#0a756b", accentSoft: "#e6f8f5", accentBorder: "#a7e3da",
        skyA: "#ccf3eb", skyB: "#d6ebff", skyC: "#fef4d0",
        far: "#cde5df", mid: "#88c2b7", front: "#277d74", glow: "#9be8da"
      },
      svg: `
        <circle cx="960" cy="68" r="32" fill="var(--city-glow)" opacity="0.7"/>
        <path d="M0 192 L1200 192 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.65"/>
        <!-- Singapore Flyer giant wheel -->
        <g stroke="var(--city-mid)" stroke-width="3" fill="none">
          <circle cx="930" cy="118" r="56"/>
          <circle cx="930" cy="118" r="46" stroke-width="1.5" opacity="0.6"/>
          <line x1="930" y1="62" x2="930" y2="174"/><line x1="874" y1="118" x2="986" y2="118"/>
          <line x1="890" y1="78" x2="970" y2="158"/><line x1="970" y1="78" x2="890" y2="158"/>
          <path d="M910 195 L930 118 L950 195" stroke-width="3.2"/>
        </g>
        <!-- CBD mid towers -->
        <g fill="var(--city-mid)" opacity="0.72">
          <rect x="64" y="122" width="32" height="98"/><rect x="106" y="96" width="36" height="124"/>
          <rect x="150" y="114" width="28" height="106"/><rect x="188" y="88" width="38" height="132"/>
          <rect x="1030" y="138" width="34" height="82"/><rect x="1074" y="124" width="40" height="96"/>
        </g>
        <!-- Marina Bay Sands (3 iconic flared towers + cantilevered SkyPark boat) -->
        <g fill="var(--city-front)">
          <polygon points="416,220 426,88 456,88 464,220"/>
          <polygon points="484,220 494,88 524,88 532,220"/>
          <polygon points="552,220 562,88 592,88 600,220"/>
          <!-- SkyPark cantilevered ship deck -->
          <path d="M372 78 Q490 88 626 76 L618 92 Q490 98 388 90 Z"/>
          <!-- ArtScience Museum lotus petals -->
          <path d="M652 204 L636 160 L666 178 L674 146 L686 178 L716 156 L702 204 Z"/>
          <!-- Gardens by the Bay Supertrees -->
          <path d="M268 220 Q276 164 252 146 Q278 152 284 144 Q290 152 316 146 Q292 164 300 220 Z" opacity="0.9"/>
          <path d="M326 220 Q332 178 314 166 Q334 170 338 164 Q342 170 362 166 Q344 178 350 220 Z" opacity="0.8"/>
          <!-- Esplanade durian twin domes -->
          <path d="M750 212 Q776 168 802 212 Z M796 212 Q822 172 848 212 Z" opacity="0.85"/>
        </g>
        <!-- Marina Bay calm water ripples -->
        <path d="M0 208 Q300 202 600 208 T1200 208" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.65"/>
      `
    },

    IDR: {
      city: "Jakarta",
      country: "Indonesia",
      landmarks: "Monas National Monument · Wisma 46 · Thamrin Nine · Istiqlal",
      palette: {
        bg: "#faf6f0", surface: "#ffffff", surfaceAlt: "#f3ebe0", ink: "#2d231c", muted: "#68594e",
        border: "#e6dace", borderStrong: "#d4c3b3",
        accent: "#d95b26", accentHover: "#b84819", accentSoft: "#fdefe7", accentBorder: "#f5c5ae",
        skyA: "#ffdfcc", skyB: "#fbecc8", skyC: "#d6eee3",
        far: "#e6d5c4", mid: "#cf9e80", front: "#a64c2b", glow: "#ffcf87"
      },
      svg: `
        <circle cx="880" cy="70" r="34" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M0 188 Q240 156 540 176 Q840 150 1200 182 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.7"/>
        <g fill="var(--city-mid)" opacity="0.75">
          <rect x="70" y="138" width="38" height="82"/><rect x="118" y="116" width="34" height="104"/>
          <rect x="260" y="128" width="44" height="92"/><rect x="860" y="130" width="38" height="90"/>
          <rect x="910" y="110" width="42" height="110"/><rect x="1040" y="142" width="46" height="78"/>
          <!-- Istiqlal Grand Dome -->
          <path d="M724 196 Q764 148 804 196 Z"/><rect x="716" y="194" width="96" height="26"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Thamrin Nine / Autograph Tower -->
          <rect x="364" y="64" width="40" height="156"/>
          <rect x="372" y="48" width="24" height="18"/><rect x="383" y="28" width="2.5" height="22"/>
          <!-- Monas (National Monument — goblet base + obelisk + golden flame!) -->
          <polygon points="528,220 538,186 582,186 592,220"/>
          <polygon points="518,186 602,186 588,166 532,166"/>
          <polygon points="550,166 555,58 565,58 570,166"/>
          <rect x="546" y="54" width="28" height="6" rx="2"/>
          <path d="M560 28 C568 40 568 49 560 55 C552 49 552 40 560 28 Z" fill="#f5a623"/>
          <!-- Wisma 46 (iconic fountain-pen nib crown!) -->
          <rect x="646" y="100" width="44" height="120"/>
          <path d="M646 100 Q668 48 690 100 Z"/>
          <rect x="667" y="42" width="2.5" height="28"/>
        </g>
      `
    },

    THB: {
      city: "Bangkok",
      country: "Thailand",
      landmarks: "Wat Arun · MahaNakhon · Rama VIII Bridge · Baiyoke II",
      palette: {
        bg: "#fbf8f1", surface: "#ffffff", surfaceAlt: "#f5eedd", ink: "#2e251c", muted: "#6b5d4e",
        border: "#e9dec7", borderStrong: "#d7c7a7",
        accent: "#d97706", accentHover: "#b45f04", accentSoft: "#fef6df", accentBorder: "#f4d78b",
        skyA: "#ffebc2", skyB: "#ffdcd2", skyC: "#d6f2ea",
        far: "#eadbc0", mid: "#d8ae74", front: "#b3621a", glow: "#ffd670"
      },
      svg: `
        <circle cx="290" cy="68" r="34" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.75"/>
        <!-- Rama VIII asymmetric cable-stayed bridge -->
        <g stroke="var(--city-mid)" fill="none" stroke-width="2">
          <path d="M770 196 L836 68 L850 196" stroke-width="5" stroke="var(--city-front)"/>
          <line x1="836" y1="78" x2="940" y2="188"/><line x1="836" y1="92" x2="985" y2="188"/>
          <line x1="836" y1="106" x2="1030" y2="188"/><line x1="836" y1="78" x2="725" y2="188"/>
          <line x1="710" y1="188" x2="1060" y2="188" stroke-width="4" stroke="var(--city-front)"/>
        </g>
        <g fill="var(--city-mid)" opacity="0.72">
          <rect x="80" y="134" width="38" height="86"/><rect x="128" y="114" width="34" height="106"/>
          <!-- Baiyoke Tower II -->
          <rect x="646" y="76" width="36" height="144"/><rect x="656" y="54" width="16" height="22"/>
          <rect x="663" y="32" width="2.4" height="24"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Wat Arun (Temple of Dawn stepped Khmer prang spires) -->
          <polygon points="310,220 326,156 350,156 366,220"/>
          <polygon points="326,156 334,116 342,116 350,156"/>
          <polygon points="335,116 338,80 341,116"/>
          <polygon points="274,220 284,176 298,176 308,220" opacity="0.85"/>
          <polygon points="368,220 378,176 392,176 402,220" opacity="0.85"/>
          <!-- King Power MahaNakhon (iconic pixelated spiral cutout tower!) -->
          <path d="M510 220 L510 54 L562 54 L562 84 L548 84 L548 98 L562 98 L562 118 L542 118 L542 134 L554 134 L554 150 L534 150 L534 166 L562 166 L562 220 Z"/>
          <rect x="522" y="106" width="12" height="10" fill="var(--bg)"/>
          <rect x="534" y="138" width="10" height="10" fill="var(--bg)"/>
        </g>
      `
    },

    PHP: {
      city: "Manila",
      country: "Philippines",
      landmarks: "Rizal Monument · Makati & BGC Skyline · Manila Bay Sunset",
      palette: {
        bg: "#fbf7f5", surface: "#ffffff", surfaceAlt: "#f5ebe7", ink: "#2e2321", muted: "#6b5955",
        border: "#eadbd5", borderStrong: "#d8c3ba",
        accent: "#e1564b", accentHover: "#c14137", accentSoft: "#feefed", accentBorder: "#f8c4bf",
        skyA: "#ffd8ce", skyB: "#ffe9c7", skyC: "#d6e5fb",
        far: "#ebd5ce", mid: "#d49a90", front: "#b3463e", glow: "#ffae85"
      },
      svg: `
        <!-- Manila Bay famous golden-coral sunset arc -->
        <circle cx="600" cy="186" r="76" fill="var(--city-glow)" opacity="0.48"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.78"/>
        <g fill="var(--city-mid)" opacity="0.76">
          <rect x="110" y="130" width="38" height="90"/><rect x="158" y="104" width="42" height="116"/>
          <rect x="210" y="122" width="32" height="98"/><rect x="850" y="118" width="40" height="102"/>
          <rect x="900" y="94" width="44" height="126"/><rect x="954" y="126" width="36" height="94"/>
        </g>
        <g fill="var(--city-front)">
          <!-- PBCom & Grand Hyatt Makati/BGC twin peaks -->
          <polygon points="348,220 348,76 386,58 394,76 394,220"/>
          <rect x="412" y="88" width="44" height="132"/><polygon points="412,88 434,64 456,88"/>
          <!-- Rizal Monument obelisk -->
          <rect x="572" y="182" width="56" height="38"/>
          <polygon points="592,182 597,94 603,94 608,182"/>
          <polygon points="597,94 600,82 603,94"/>
          <!-- Intramuros colonial belfry & arch -->
          <rect x="700" y="148" width="76" height="72"/>
          <rect x="722" y="112" width="32" height="38"/>
          <path d="M720 112 Q738 88 756 112 Z"/>
          <circle cx="738" cy="128" r="6" fill="var(--bg)"/>
        </g>
      `
    },

    VND: {
      city: "Hanoi",
      country: "Vietnam",
      landmarks: "Turtle Tower (Hoan Kiem) · Lotte Center · Landmark 72 · One Pillar Pagoda",
      palette: {
        bg: "#faf7f1", surface: "#ffffff", surfaceAlt: "#f3ede1", ink: "#2d241d", muted: "#685c50",
        border: "#e8decb", borderStrong: "#d6c7ae",
        accent: "#d6453a", accentHover: "#b53329", accentSoft: "#fdeee9", accentBorder: "#f5c2ba",
        skyA: "#ffe4cc", skyB: "#d6f2e6", skyC: "#fef0c8",
        far: "#e6d8c5", mid: "#ca9c83", front: "#a83d33", glow: "#ffd187"
      },
      svg: `
        <circle cx="900" cy="72" r="32" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.78"/>
        <g fill="var(--city-mid)" opacity="0.74">
          <rect x="110" y="138" width="36" height="82"/><rect x="156" y="118" width="40" height="102"/>
          <rect x="920" y="136" width="38" height="84"/><rect x="968" y="120" width="44" height="100"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Keangnam Landmark 72 -->
          <rect x="274" y="66" width="52" height="154"/>
          <rect x="284" y="54" width="32" height="14"/>
          <!-- Lotte Center Hanoi (iconic split-A twin-leg silhouette!) -->
          <path d="M406 220 L424 58 L442 58 L452 134 L462 58 L480 58 L498 220 L468 220 L452 152 L436 220 Z"/>
          <!-- Turtle Tower (Thap Rua) on Hoan Kiem lake island -->
          <ellipse cx="640" cy="202" rx="64" ry="12" fill="var(--city-mid)"/>
          <rect x="614" y="164" width="52" height="36"/>
          <rect x="622" y="140" width="36" height="24"/>
          <path d="M614 140 L640 124 L666 140 Z"/>
          <path d="M608 164 L640 150 L672 164 Z"/>
          <!-- One Pillar Pagoda -->
          <rect x="786" y="168" width="12" height="52"/>
          <path d="M756 168 L792 142 L828 168 Z"/>
          <path d="M766 150 L792 132 L818 150 Z"/>
        </g>
      `
    },

    TWD: {
      city: "Taipei",
      country: "Taiwan",
      landmarks: "Taipei 101 · Nan Shan Plaza · CKS Memorial Hall · Elephant Mountain",
      palette: {
        bg: "#f5faf8", surface: "#ffffff", surfaceAlt: "#e9f3ef", ink: "#1b2b27", muted: "#4e6660",
        border: "#d1e5de", borderStrong: "#b5d4ca",
        accent: "#0f8b74", accentHover: "#0b6e5b", accentSoft: "#e6f7f3", accentBorder: "#a7e1d4",
        skyA: "#d3f2e8", skyB: "#ffe2cc", skyC: "#dceafb",
        far: "#cde2da", mid: "#8ab9ac", front: "#1f6f62", glow: "#ffcf9e"
      },
      svg: `
        <circle cx="880" cy="70" r="34" fill="var(--city-glow)" opacity="0.7"/>
        <!-- Elephant Mountain misty backdrop -->
        <path d="M0 198 Q220 130 460 178 Q780 126 1040 164 Q1140 152 1200 176 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.72"/>
        <g fill="var(--city-mid)" opacity="0.75">
          <rect x="110" y="136" width="36" height="84"/><rect x="156" y="114" width="42" height="106"/>
          <rect x="860" y="130" width="40" height="90"/><rect x="912" y="144" width="36" height="76"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Taipei Nan Shan Plaza (praying hands / bamboo fold silhouette) -->
          <polygon points="444,220 452,86 488,108 494,220"/>
          <!-- Taipei 101 (unmistakable 8 stacked flared bamboo pagoda modules + spire!) -->
          <polygon points="576,220 582,174 618,174 624,220"/>
          <polygon points="579,174 575,156 625,156 621,174"/>
          <polygon points="580,156 576,138 624,138 620,156"/>
          <polygon points="581,138 577,120 623,120 619,138"/>
          <polygon points="582,120 578,102 622,102 618,120"/>
          <polygon points="583,102 579,84 621,84 617,102"/>
          <polygon points="584,84 580,66 620,66 616,84"/>
          <rect x="590" y="46" width="20" height="20"/>
          <rect x="598.5" y="16" width="3" height="32"/>
          <!-- Chiang Kai-shek Memorial Hall octagonal roof -->
          <rect x="708" y="166" width="84" height="54"/>
          <polygon points="698,166 750,136 802,166" fill="#2d6be4" opacity="0.82"/>
          <polygon points="712,146 750,122 788,146" fill="#2d6be4" opacity="0.92"/>
        </g>
      `
    },

    HKD: {
      city: "Hong Kong",
      country: "Hong Kong",
      landmarks: "Bank of China Tower · Two IFC · ICC · Victoria Harbour",
      palette: {
        bg: "#f4f9fb", surface: "#ffffff", surfaceAlt: "#e8f2f6", ink: "#1b2830", muted: "#506470",
        border: "#d1e2ea", borderStrong: "#b5d0dc",
        accent: "#0e869b", accentHover: "#0a697a", accentSoft: "#e5f6f9", accentBorder: "#a6dce6",
        skyA: "#cbeaf4", skyB: "#ffe2d4", skyC: "#d8e6fb",
        far: "#cce0ea", mid: "#85b5c9", front: "#1d5d73", glow: "#ffbfa3"
      },
      svg: `
        <circle cx="940" cy="68" r="32" fill="var(--city-glow)" opacity="0.72"/>
        <!-- Victoria Peak mountain ridge -->
        <path d="M0 184 Q240 108 540 158 Q820 116 1200 172 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.75"/>
        <g fill="var(--city-mid)" opacity="0.76">
          <rect x="86" y="122" width="34" height="98"/><rect x="130" y="96" width="38" height="124"/>
          <rect x="332" y="114" width="36" height="106"/><rect x="774" y="118" width="34" height="102"/>
          <rect x="820" y="92" width="40" height="128"/><rect x="1020" y="126" width="44" height="94"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Two IFC (stepped crown) -->
          <rect x="224" y="68" width="44" height="152"/>
          <rect x="230" y="52" width="32" height="16"/>
          <path d="M230 52 L236 42 L256 42 L262 52 Z"/>
          <!-- Bank of China Tower (unmistakable geometric triangular glass prisms + twin spires!) -->
          <polygon points="484,220 484,96 514,66 544,96 544,220"/>
          <polygon points="514,66 544,36 544,96"/>
          <rect x="513" y="24" width="2.4" height="44"/><rect x="541" y="16" width="2.4" height="24"/>
          <path d="M484 196 L544 136 M544 196 L484 136 M484 136 L544 76" stroke="#ffffff" stroke-width="1.8" opacity="0.58"/>
          <!-- ICC Kowloon tower -->
          <polygon points="656,220 662,56 710,56 716,220"/>
        </g>
        <path d="M0 208 Q150 202 300 208 T600 208 T900 208 T1200 208" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.65"/>
      `
    },

    JPY: {
      city: "Tokyo",
      country: "Japan",
      landmarks: "Mount Fuji · Tokyo Skytree · Tokyo Tower · Torii Gate",
      palette: {
        bg: "#fcf7f7", surface: "#ffffff", surfaceAlt: "#f6ecee", ink: "#2d2226", muted: "#6c5960",
        border: "#ecdbe0", borderStrong: "#dac0c8",
        accent: "#df4e5b", accentHover: "#be3945", accentSoft: "#fdeef0", accentBorder: "#f7c2c9",
        skyA: "#ffdce2", skyB: "#dce8fc", skyC: "#fff1d6",
        far: "#d7e0f2", mid: "#c79aa6", front: "#8f3b4a", glow: "#ffb5c0"
      },
      svg: `
        <!-- Soft rising sun & Mount Fuji snow cap in background -->
        <circle cx="880" cy="76" r="36" fill="var(--city-glow)" opacity="0.68"/>
        <polygon points="620,220 790,74 832,74 1002,220" fill="var(--city-far)"/>
        <polygon points="754,105 790,74 832,74 868,105 846,112 824,102 806,114 784,102" fill="#ffffff" opacity="0.92"/>
        <!-- Shinjuku mid towers -->
        <g fill="var(--city-mid)" opacity="0.72">
          <rect x="84" y="130" width="36" height="90"/><rect x="130" y="102" width="42" height="118"/>
          <rect x="182" y="124" width="32" height="96"/><rect x="984" y="128" width="40" height="92"/>
          <rect x="1034" y="110" width="38" height="110"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Tokyo Skytree (slender lattice spire + 2 observation decks) -->
          <polygon points="334,220 347,56 355,56 368,220"/>
          <rect x="339" y="104" width="24" height="10" rx="4"/>
          <rect x="342" y="76" width="18" height="7" rx="3"/>
          <rect x="349.8" y="18" width="2.4" height="40"/>
          <!-- Tokyo Tower (iconic red-orange Eiffel silhouette) -->
          <path d="M510 220 Q536 164 544 68 L552 68 Q560 164 586 220 L566 220 Q554 188 548 188 Q542 188 530 220 Z" fill="#df4e5b"/>
          <rect x="532" y="148" width="32" height="8" rx="2" fill="#ffffff" opacity="0.88"/>
          <rect x="540" y="100" width="16" height="6" rx="2" fill="#ffffff" opacity="0.88"/>
          <rect x="546.8" y="34" width="2.4" height="36" fill="#df4e5b"/>
          <!-- Traditional Torii Gate foreground right -->
          <rect x="668" y="168" width="7" height="52" fill="#df4e5b"/>
          <rect x="722" y="168" width="7" height="52" fill="#df4e5b"/>
          <path d="M652 166 Q698 156 745 166 L741 174 Q698 166 656 174 Z" fill="#df4e5b"/>
          <rect x="662" y="182" width="73" height="6" fill="#df4e5b"/>
        </g>
      `
    },

    KRW: {
      city: "Seoul",
      country: "South Korea",
      landmarks: "Lotte World Tower · N Seoul Tower · Gwanghwamun · 63 Building",
      palette: {
        bg: "#f6f7fc", surface: "#ffffff", surfaceAlt: "#eceff9", ink: "#1e2336", muted: "#555d78",
        border: "#d8dff0", borderStrong: "#bec8e4",
        accent: "#4b62d6", accentHover: "#394cb8", accentSoft: "#edf0fc", accentBorder: "#bec9f4",
        skyA: "#dce3fc", skyB: "#ffe2dc", skyC: "#d6f2ec",
        far: "#d2d9f0", mid: "#9aa6d4", front: "#3c4d9e", glow: "#ffc4ba"
      },
      svg: `
        <circle cx="910" cy="70" r="32" fill="var(--city-glow)" opacity="0.72"/>
        <!-- Namsan Mountain with N Seoul Tower -->
        <path d="M180 220 Q350 118 520 220 Z" fill="var(--city-far)"/>
        <g fill="var(--city-front)">
          <!-- N Seoul Tower atop Namsan -->
          <rect x="346" y="76" width="8" height="72"/>
          <rect x="334" y="64" width="32" height="14" rx="4"/>
          <rect x="348.8" y="34" width="2.4" height="32"/>
          <!-- Lotte World Tower (tall sleek tapered conical obelisk!) -->
          <polygon points="570,220 584,26 600,26 614,220"/>
          <line x1="592" y1="30" x2="592" y2="215" stroke="#ffffff" stroke-width="1.6" opacity="0.5"/>
          <!-- 63 Building (Yeouido golden tapered slab) -->
          <polygon points="704,220 712,92 746,92 754,220" fill="#d99226" opacity="0.88"/>
          <!-- Gwanghwamun traditional curved palace gate -->
          <rect x="816" y="178" width="112" height="42"/>
          <path d="M802 178 Q872 152 942 178 Z"/>
          <path d="M816 158 Q872 136 928 158 Z"/>
          <rect x="858" y="196" width="28" height="24" rx="12" fill="var(--bg)"/>
        </g>
        <g fill="var(--city-mid)" opacity="0.7">
          <rect x="92" y="138" width="38" height="82"/><rect x="140" y="118" width="34" height="102"/>
          <rect x="1020" y="134" width="44" height="86"/>
        </g>
      `
    },

    CNY: {
      city: "Beijing",
      country: "China",
      landmarks: "Temple of Heaven · China Zun (CITIC) · CCTV Loop · Forbidden City",
      palette: {
        bg: "#fbf6f1", surface: "#ffffff", surfaceAlt: "#f4eae0", ink: "#2e211c", muted: "#6c584f",
        border: "#ead9ca", borderStrong: "#d7bfa9",
        accent: "#cf3e2b", accentHover: "#ad2f1f", accentSoft: "#fdece9", accentBorder: "#f5beb6",
        skyA: "#ffdfd2", skyB: "#fef0c5", skyC: "#dce7f7",
        far: "#e8d6c6", mid: "#cfa088", front: "#a63324", glow: "#ffd17a"
      },
      svg: `
        <circle cx="880" cy="68" r="34" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.76"/>
        <g fill="var(--city-mid)" opacity="0.74">
          <rect x="96" y="136" width="38" height="84"/><rect x="144" y="114" width="40" height="106"/>
          <rect x="960" y="128" width="42" height="92"/><rect x="1012" y="142" width="36" height="78"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Temple of Heaven (Tiantan triple-tiered circular blue roof!) -->
          <rect x="278" y="182" width="88" height="38"/>
          <path d="M266 182 L322 158 L378 182 Z" fill="#2d6be4" opacity="0.88"/>
          <path d="M278 162 L322 140 L366 162 Z" fill="#2d6be4" opacity="0.92"/>
          <path d="M292 142 L322 118 L352 142 Z" fill="#2d6be4"/>
          <circle cx="322" cy="113" r="4" fill="#f2a93b"/>
          <!-- China Zun (CITIC Tower — iconic hourglass vessel shape!) -->
          <path d="M510 220 Q522 136 512 44 L558 44 Q548 136 560 220 Z"/>
          <!-- CCTV Headquarters (iconic cantilevered loop!) -->
          <path d="M642 220 L660 88 L732 88 L746 220 L718 220 L708 118 L684 118 L670 220 Z"/>
          <rect x="658" y="88" width="76" height="22"/>
          <!-- Forbidden City eaves -->
          <rect x="810" y="176" width="104" height="44"/>
          <path d="M796 176 Q862 152 928 176 Z" fill="#e59a24"/>
        </g>
      `
    },

    INR: {
      city: "New Delhi",
      country: "India",
      landmarks: "India Gate · Lotus Temple · Qutub Minar · Rashtrapati Bhavan",
      palette: {
        bg: "#fcf8f2", surface: "#ffffff", surfaceAlt: "#f6eee0", ink: "#2f2419", muted: "#6c5b49",
        border: "#eadcc7", borderStrong: "#d8c4a6",
        accent: "#dc6b19", accentHover: "#b9560f", accentSoft: "#fef1e5", accentBorder: "#f7cca6",
        skyA: "#ffe3c2", skyB: "#d6f2e8", skyC: "#ffdedb",
        far: "#ebd9c2", mid: "#d4a478", front: "#b35516", glow: "#ffd17c"
      },
      svg: `
        <circle cx="900" cy="70" r="34" fill="var(--city-glow)" opacity="0.72"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.75"/>
        <g fill="var(--city-front)">
          <!-- Qutub Minar fluted minaret -->
          <polygon points="310,220 320,56 340,56 350,220"/>
          <rect x="312" y="164" width="36" height="5"/><rect x="315" y="122" width="30" height="5"/><rect x="318" y="86" width="24" height="5"/>
          <!-- India Gate triumphal arch -->
          <rect x="498" y="106" width="84" height="114"/>
          <rect x="492" y="96" width="96" height="12" rx="2"/>
          <path d="M522 220 L522 154 Q540 132 558 154 L558 220 Z" fill="var(--bg)"/>
          <!-- Lotus Temple white marble petals -->
          <path d="M674 214 Q706 138 738 214 Z" fill="#ffffff" stroke="var(--city-front)" stroke-width="2"/>
          <path d="M648 214 Q678 158 708 214 Z" fill="#ffffff" stroke="var(--city-front)" stroke-width="2"/>
          <path d="M704 214 Q734 158 764 214 Z" fill="#ffffff" stroke="var(--city-front)" stroke-width="2"/>
          <!-- Rashtrapati Bhavan dome -->
          <rect x="836" y="170" width="120" height="50"/>
          <path d="M866 170 Q896 124 926 170 Z"/>
        </g>
      `
    },

    USD: {
      city: "Washington, D.C.",
      country: "United States",
      landmarks: "U.S. Capitol Dome · Washington Monument · Lincoln Memorial",
      palette: {
        bg: "#f6f8fc", surface: "#ffffff", surfaceAlt: "#ebf0f8", ink: "#1b2538", muted: "#515e75",
        border: "#d7e0ef", borderStrong: "#bcc9e0",
        accent: "#2d63cc", accentHover: "#204ca3", accentSoft: "#eaf1fe", accentBorder: "#b8d0fa",
        skyA: "#d8e6fc", skyB: "#ffe5d6", skyC: "#d8f2ea",
        far: "#d2dced", mid: "#94acd0", front: "#33548c", glow: "#ffcfaf"
      },
      svg: `
        <circle cx="910" cy="70" r="32" fill="var(--city-glow)" opacity="0.7"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.75"/>
        <g fill="var(--city-front)">
          <!-- Lincoln Memorial colonnade -->
          <rect x="242" y="162" width="112" height="58"/>
          <rect x="236" y="152" width="124" height="10"/>
          <g fill="var(--bg)"><rect x="256" y="172" width="8" height="36"/><rect x="274" y="172" width="8" height="36"/><rect x="292" y="172" width="8" height="36"/><rect x="310" y="172" width="8" height="36"/><rect x="328" y="172" width="8" height="36"/></g>
          <!-- Washington Monument obelisk -->
          <polygon points="486,220 492,48 504,48 510,220"/>
          <polygon points="492,48 498,30 504,48"/>
          <!-- U.S. Capitol Dome & wings -->
          <rect x="632" y="168" width="196" height="52"/>
          <rect x="692" y="132" width="76" height="36"/>
          <path d="M694 132 Q730 76 766 132 Z"/>
          <rect x="724" y="64" width="12" height="20"/><rect x="729" y="52" width="2.2" height="14"/>
        </g>
      `
    },

    GBP: {
      city: "London",
      country: "United Kingdom",
      landmarks: "The Shard · Big Ben · The Gherkin · London Eye · Tower Bridge",
      palette: {
        bg: "#faf6f7", surface: "#ffffff", surfaceAlt: "#f3ebee", ink: "#2a2025", muted: "#65565e",
        border: "#e8dae0", borderStrong: "#d4bfc8",
        accent: "#c23b53", accentHover: "#a02a3f", accentSoft: "#fdedf0", accentBorder: "#f4bcc6",
        skyA: "#f9dce3", skyB: "#dae6f9", skyC: "#faeecd",
        far: "#e2d6dc", mid: "#b99ca9", front: "#783b4a", glow: "#ffd2b8"
      },
      svg: `
        <circle cx="920" cy="68" r="30" fill="var(--city-glow)" opacity="0.68"/>
        <path d="M0 194 L1200 194 L1200 220 L0 220 Z" fill="var(--city-far)" opacity="0.75"/>
        <!-- London Eye -->
        <g stroke="var(--city-mid)" stroke-width="2.6" fill="none">
          <circle cx="290" cy="134" r="50"/>
          <line x1="290" y1="84" x2="290" y2="184"/><line x1="240" y1="134" x2="340" y2="134"/>
          <path d="M270 202 L290 134 L310 202" stroke-width="3"/>
        </g>
        <g fill="var(--city-front)">
          <!-- Big Ben / Elizabeth Tower -->
          <rect x="412" y="96" width="28" height="124"/>
          <polygon points="408,96 426,52 444,96"/>
          <circle cx="426" cy="118" r="8" fill="var(--bg)"/>
          <!-- The Shard (crystalline pyramid!) -->
          <polygon points="564,220 594,28 624,220"/>
          <polygon points="594,28 606,220 624,220" fill="#ffffff" opacity="0.18"/>
          <!-- The Gherkin (30 St Mary Axe) -->
          <path d="M686 220 C680 148 688 94 708 86 C728 94 736 148 730 220 Z"/>
          <!-- Tower Bridge twin Victorian towers -->
          <rect x="816" y="114" width="24" height="106"/><polygon points="814,114 828,92 842,114"/>
          <rect x="912" y="114" width="24" height="106"/><polygon points="910,114 924,92 938,114"/>
          <rect x="838" y="132" width="76" height="6"/><rect x="786" y="180" width="180" height="7"/>
        </g>
      `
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
    r.setProperty("--city-far", p.far);
    r.setProperty("--city-mid", p.mid);
    r.setProperty("--city-front", p.front);
    r.setProperty("--city-glow", p.glow);

    document.body.style.backgroundImage =
      `radial-gradient(640px 440px at 8% 4%, ${p.skyA}99, transparent 68%),` +
      `radial-gradient(580px 400px at 92% 7%, ${p.skyB}88, transparent 68%),` +
      `radial-gradient(520px 360px at 52% 18%, ${p.skyC}66, transparent 70%)`;

    const svgMarkup = `<svg class="city-svg" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${info.svg}</svg>`;

    // Mount subtle panoramic cityscape banner at top of <main> + ambient footer horizon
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
        <div class="city-horizon-meta">
          <span class="city-pill"><strong>${info.city}</strong> · ${info.country} (${code})</span>
          <span class="city-landmarks">${info.landmarks}</span>
        </div>
        ${svgMarkup}
      `;
    }

    let footSky = document.getElementById("mutafyCityFooterBg");
    const foot = document.querySelector("footer.foot");
    if (foot && !footSky) {
      footSky = document.createElement("div");
      footSky.id = "mutafyCityFooterBg";
      footSky.className = "city-footer-silhouette";
      foot.parentNode.insertBefore(footSky, foot);
    }
    if (footSky) {
      footSky.innerHTML = svgMarkup;
    }
    return info;
  }

  return { CITIES, applyCityTheme };
});
