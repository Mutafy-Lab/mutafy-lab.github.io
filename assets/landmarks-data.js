/**
 * Mutafy Searchable Capital City & Architectural Landmark Index (14 Cities · 58 Notable Buildings).
 * Powers clickable building pins on every cityscape, live in-app search, and /landmarks/ SEO directory.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyLandmarks = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CITIES = {
    MYR: {
      code: "MYR", city: "Kuala Lumpur", country: "Malaysia", tz: "Asia/Kuala_Lumpur", tzAbbr: "MYT",
      animal: "hornbill", animalName: "Oriental Pied Hornbill", pos: "center 30%",
      palette: {
        bg: "#faf7f2", surface: "#ffffff", surfaceAlt: "#f4eee5", ink: "#2d2520", muted: "#60544b",
        border: "#e8dfd2", borderStrong: "#d5c8b7",
        accent: "#e85a34", accentHover: "#cc4723", accentSoft: "#fff0e9", accentBorder: "#f8cbb9"
      },
      buildings: [
        { slug: "merdeka-118", name: "Merdeka 118 (PNB 118)", x: 26, y: 26, height: "678.9 m (118 floors)", year: "2023", style: "Faceted Diamond Megatall", desc: "Second-tallest building in the world and tallest in Southeast Asia, inspired by Tunku Abdul Rahman's 1957 raised-hand independence silhouette at Stadium Merdeka." },
        { slug: "kl-tower-menara-kl", name: "KL Tower (Menara KL)", x: 36.5, y: 39, height: "421 m", year: "1996", style: "Islamic Muqarnas Telecom Tower", desc: "Standing atop Bukit Nanas forest reserve, its spindle observation head features traditional Persian/Islamic muqarnas detailing and a 360-degree glass Sky Box." },
        { slug: "sultan-abdul-samad", name: "Sultan Abdul Samad Building", x: 50, y: 82, height: "41.2 m clock tower", year: "1897", style: "Indo-Saracenic / Moorish Revival", desc: "Iconic heritage landmark facing Dataran Merdeka with three copper onion domes and brick arches designed by A.C. Norman." },
        { slug: "petronas-twin-towers", name: "Petronas Twin Towers", x: 64.5, y: 31, height: "451.9 m (88 floors)", year: "1998", style: "Postmodern Islamic Star Geometry", desc: "Tallest twin skyscrapers on Earth, designed by César Pelli on an 8-pointed Rub el Hizb star plan linked by the double-decker Skybridge on floors 41–42." },
        { slug: "the-exchange-106-trx", name: "The Exchange 106 (TRX)", x: 87.5, y: 40, height: "445.5 m (95 floors)", year: "2019", style: "Modern Financial Crown", desc: "Anchor tower of Kuala Lumpur's Tun Razak Exchange financial district, topped by a 12-story illuminated diagonal glass crown." }
      ]
    },
    SGD: {
      code: "SGD", city: "Singapore", country: "Singapore", tz: "Asia/Singapore", tzAbbr: "SGT",
      animal: "seabird", animalName: "Marina Swift & Seabirds", pos: "center 34%",
      palette: {
        bg: "#f4faf8", surface: "#ffffff", surfaceAlt: "#e8f4f0", ink: "#192926", muted: "#47605c",
        border: "#cfe4dd", borderStrong: "#b3d4c9",
        accent: "#0d9488", accentHover: "#0a756b", accentSoft: "#e6f8f5", accentBorder: "#a7e3da"
      },
      buildings: [
        { slug: "esplanade-theatres", name: "Esplanade — Theatres on the Bay", x: 17, y: 56, height: "60,000 m² arts center", year: "2002", style: "Bioclimatic Aluminum Sunshades", desc: "Affectionately nicknamed 'The Durian', its twin glass domes are clad in over 7,000 triangular aluminum sunshades tuned to Singapore's tropical sun." },
        { slug: "merlion-park", name: "Merlion Statue", x: 33, y: 65, height: "8.6 m (70 tonnes)", year: "1972", style: "Civic Maritime Sculpture", desc: "Half-lion, half-fish national emblem honoring Singapura ('Lion City') and its fishing-village origins as Temasek." },
        { slug: "marina-bay-sands", name: "Marina Bay Sands", x: 58, y: 28, height: "207 m (57 floors)", year: "2010", style: "Cantilevered SkyPark Resort", desc: "Designed by Moshe Safdie: three sloping towers crowned by the 340-meter Sands SkyPark and the world's largest elevated infinity pool." },
        { slug: "artscience-museum", name: "ArtScience Museum", x: 55, y: 57, height: "60 m lotus petals", year: "2011", style: "Organic Lotus Architecture", desc: "Ten sculpted fiberglass 'petals' channel rainwater into a central oculus waterfall while housing interactive art and science galleries." },
        { slug: "singapore-flyer", name: "Singapore Flyer & Supertrees", x: 89, y: 42, height: "165 m wheel", year: "2008", style: "Giant Observation Wheel", desc: "Asia's largest observation wheel alongside the solar-powered vertical gardens of Gardens by the Bay Supertree Grove." }
      ]
    },
    IDR: {
      code: "IDR", city: "Jakarta", country: "Indonesia", tz: "Asia/Jakarta", tzAbbr: "WIB",
      animal: "eagle", animalName: "Javan Hawk-Eagle", pos: "center 30%",
      palette: {
        bg: "#faf6f0", surface: "#ffffff", surfaceAlt: "#f3ebe0", ink: "#2d231c", muted: "#635449",
        border: "#e6dace", borderStrong: "#d4c3b3",
        accent: "#d95b26", accentHover: "#b84819", accentSoft: "#fdefe7", accentBorder: "#f5c5ae"
      },
      buildings: [
        { slug: "wisma-46", name: "Wisma 46", x: 18, y: 34, height: "261.9 m (46 floors)", year: "1996", style: "Postmodern Fountain-Pen Spire", desc: "Iconic Jakarta skyscraper topped with a sweeping curved spire resembling a fountain-pen nib, long Indonesia's tallest building." },
        { slug: "istiqlal-mosque", name: "Istiqlal Mosque", x: 33, y: 54, height: "45 m diameter dome", year: "1978", style: "Modernist National Mosque", desc: "Southeast Asia's largest mosque, named 'Independence' and designed by Frederich Silaban with a single stainless-steel dome." },
        { slug: "monas-jakarta", name: "Monas (National Monument)", x: 49.5, y: 20, height: "132 m", year: "1975", style: "Lingga-Yoni Obelisk", desc: "Jakarta's centerpiece commemorating Indonesian independence, crowned by a 14.5-tonne bronze flame coated in 50 kg of gold foil." },
        { slug: "bundaran-hi", name: "Bundaran HI Selamat Datang", x: 50, y: 74, height: "30 m monument", year: "1962", style: "Civic Fountain Landmark", desc: "Welcoming statue and grand roundabout built for the 1962 Asian Games at the heart of Jalan Thamrin." },
        { slug: "thamrin-nine-autograph", name: "Autograph Tower (Thamrin Nine)", x: 78, y: 33, height: "382.9 m (75 floors)", year: "2022", style: "Supertall Contemporary", desc: "Tallest building in Indonesia and the Southern Hemisphere, designed by Kohn Pedersen Fox with a stepped sky garden crown." }
      ]
    },
    THB: {
      code: "THB", city: "Bangkok", country: "Thailand", tz: "Asia/Bangkok", tzAbbr: "ICT",
      animal: "egret", animalName: "Chao Phraya Egret", pos: "center 32%",
      palette: {
        bg: "#fbf8f1", surface: "#ffffff", surfaceAlt: "#f5eedd", ink: "#2e251c", muted: "#655849",
        border: "#e9dec7", borderStrong: "#d7c7a7",
        accent: "#d97706", accentHover: "#b45f04", accentSoft: "#fef6df", accentBorder: "#f4d78b"
      },
      buildings: [
        { slug: "wat-arun-bangkok", name: "Wat Arun (Temple of Dawn)", x: 18.5, y: 38, height: "79 m central prang", year: "1847", style: "Khmer-Thai Porcelain Prang", desc: "Riverside royal temple encrusted with colorful Chinese porcelain mosaics that catch first light along the Chao Phraya River." },
        { slug: "rama-viii-bridge", name: "Rama VIII Bridge", x: 37.5, y: 34, height: "160 m golden pylon", year: "2002", style: "Asymmetric Cable-Stayed", desc: "One of the world's largest asymmetric cable-stayed bridges, featuring golden cables fanning from a single inverted-Y pylon." },
        { slug: "king-power-mahanakhon", name: "King Power MahaNakhon", x: 67.5, y: 24, height: "314 m (78 floors)", year: "2016", style: "Pixelated Spiral Skyscraper", desc: "Designed by Ole Scheeren with a dramatic carved ribbon of cantilevered glass 'pixels' and Bangkok's highest glass SkyWalk tray." },
        { slug: "baiyoke-tower-ii", name: "Baiyoke Tower II", x: 85.5, y: 33, height: "309 m (85 floors)", year: "1997", style: "Vertical Ribbon Hotel Tower", desc: "Pratunam's landmark hotel tower famous for its 84th-floor revolving open-air observation deck overlooking Bangkok." }
      ]
    },
    PHP: {
      code: "PHP", city: "Manila", country: "Philippines", tz: "Asia/Manila", tzAbbr: "PHT",
      animal: "gull", animalName: "Manila Bay Coastal Gulls", pos: "center 36%",
      palette: {
        bg: "#fbf7f5", surface: "#ffffff", surfaceAlt: "#f5ebe7", ink: "#2e2321", muted: "#655450",
        border: "#eadbd5", borderStrong: "#d8c3ba",
        accent: "#e1564b", accentHover: "#c14137", accentSoft: "#feefed", accentBorder: "#f8c4bf"
      },
      buildings: [
        { slug: "san-agustin-intramuros", name: "Intramuros & San Agustin Church", x: 22, y: 45, height: "UNESCO Heritage 1607", year: "1607", style: "Earthquake Baroque", desc: "Oldest standing stone church in the Philippines inside the historic walled city of Intramuros." },
        { slug: "rizal-monument", name: "Rizal Monument (Luneta)", x: 18, y: 66, height: "12.7 m granite obelisk", year: "1913", style: "Civic Bronze & Granite", desc: "National memorial in Rizal Park honoring hero José Rizal, serving as Kilometer Zero for all Luzon highways." },
        { slug: "pbcom-tower-makati", name: "PBCom Tower (Makati)", x: 50, y: 37, height: "259 m (52 floors)", year: "2000", style: "Sloped Glass Crown", desc: "Iconic Makati CBD financial landmark capped with a slanted radio-tower roof visible from Manila Bay." },
        { slug: "grand-hyatt-bgc", name: "Grand Hyatt Manila (BGC)", x: 72.5, y: 35, height: "318 m (66 floors)", year: "2018", style: "Contemporary Mixed-Use", desc: "Tallest skyscraper in Metro Manila, anchoring Bonifacio Global City with an angled illuminated roof peak." }
      ]
    },
    VND: {
      code: "VND", city: "Hanoi", country: "Vietnam", tz: "Asia/Ho_Chi_Minh", tzAbbr: "ICT",
      animal: "heron", animalName: "Hoan Kiem White Heron", pos: "center 36%",
      palette: {
        bg: "#faf7f1", surface: "#ffffff", surfaceAlt: "#f3ede1", ink: "#2d241d", muted: "#63574c",
        border: "#e8decb", borderStrong: "#d6c7ae",
        accent: "#d6453a", accentHover: "#b53329", accentSoft: "#fdeee9", accentBorder: "#f5c2ba"
      },
      buildings: [
        { slug: "the-huc-bridge", name: "The Huc Bridge (Sunbeam Bridge)", x: 16, y: 64, height: "Classic lacquer timber", year: "1865", style: "Vietnamese Lacquer Arch", desc: "Curved vermilion-red wooden bridge connecting Hoan Kiem's shore to Jade Island and Ngoc Son Temple." },
        { slug: "keangnam-landmark-72", name: "Keangnam Landmark 72", x: 50.5, y: 34, height: "336 m (72 floors)", year: "2011", style: "Modern Supertall", desc: "Hanoi's tallest skyscraper in Nam Tu Liem, featuring a 72nd-floor observation deck overlooking the Red River delta." },
        { slug: "turtle-tower-thap-rua", name: "Tháp Rùa (Turtle Tower)", x: 61, y: 71, height: "3-tier heritage tower", year: "1886", style: "Vietnamese-Gothic Fusion", desc: "Poetic small tower on a grassy island at the heart of Hoan Kiem Lake, tied to Emperor Le Loi's legend of the Golden Turtle." },
        { slug: "lotte-center-hanoi", name: "Lotte Center Hanoi", x: 66, y: 24, height: "272 m (65 floors)", year: "2014", style: "Split Ao Dai Silhouette", desc: "Twin-slit glass tower modeled after the graceful folds of Vietnam's traditional Ao Dai tunic." },
        { slug: "one-pillar-pagoda", name: "One Pillar Pagoda", x: 74.5, y: 54, height: "Single stone pillar", year: "1049", style: "Ly Dynasty Lotus Pavilion", desc: "Historic Buddhist wooden temple rising from a single stone column in a lotus pond, symbolizing purity." }
      ]
    },
    TWD: {
      code: "TWD", city: "Taipei", country: "Taiwan", tz: "Asia/Taipei", tzAbbr: "CST",
      animal: "lantern", animalName: "Pingxi Sky Lanterns & Magpies", pos: "center 30%",
      palette: {
        bg: "#f5faf8", surface: "#ffffff", surfaceAlt: "#e9f3ef", ink: "#1b2b27", muted: "#49615b",
        border: "#d1e5de", borderStrong: "#b5d4ca",
        accent: "#0f8b74", accentHover: "#0b6e5b", accentSoft: "#e6f7f3", accentBorder: "#a7e1d4"
      },
      buildings: [
        { slug: "cks-memorial-hall", name: "Chiang Kai-shek Memorial Hall", x: 21, y: 66, height: "76 m marble hall", year: "1980", style: "Octagonal Classical Chinese", desc: "White marble hall crowned with a deep cobalt octagonal roof on Liberty Square, framed by two classic theater pavilions." },
        { slug: "taipei-101", name: "Taipei 101", x: 67.5, y: 26, height: "508 m (101 floors)", year: "2004", style: "Bamboo Pagoda Postmodern", desc: "Eight stacked bamboo-box segments with auspicious ruyi cloud motifs, stabilized against typhoons by a 660-tonne golden tuned mass damper." },
        { slug: "taipei-nan-shan-plaza", name: "Taipei Nan Shan Plaza", x: 80.5, y: 44, height: "272 m (48 floors)", year: "2018", style: "Folded Bamboo Tower", desc: "Sleek angled Xinyi District skyscraper designed to echo clasped palms and bamboo shoots beside Taipei 101." }
      ]
    },
    HKD: {
      code: "HKD", city: "Hong Kong", country: "Hong Kong", tz: "Asia/Hong_Kong", tzAbbr: "HKT",
      animal: "kite", animalName: "Victoria Peak Black Kites", pos: "center 36%",
      palette: {
        bg: "#f4f9fb", surface: "#ffffff", surfaceAlt: "#e8f2f6", ink: "#1b2830", muted: "#4c606c",
        border: "#d1e2ea", borderStrong: "#b5d0dc",
        accent: "#0e869b", accentHover: "#0a697a", accentSoft: "#e5f6f9", accentBorder: "#a6dce6"
      },
      buildings: [
        { slug: "bank-of-china-tower", name: "Bank of China Tower", x: 23.5, y: 34, height: "367.4 m (70 floors)", year: "1990", style: "Structural Expressionism", desc: "I.M. Pei's geometric masterpiece composed of four triangular glass prisms rising like bamboo shoots in Central." },
        { slug: "star-ferry-victoria-harbour", name: "Star Ferry & Victoria Harbour", x: 31, y: 81, height: "Est. 1888 crossing", year: "1888", style: "Double-Ended Maritime Icon", desc: "Historic green-and-white harbour ferries linking Kowloon and Hong Kong Island across one of Asia's great skylines." },
        { slug: "two-ifc-hong-kong", name: "Two International Finance Centre", x: 73, y: 24, height: "415.8 m (88 floors)", year: "2003", style: "Tapered Waterfront Crown", desc: "César Pelli's iconic 88-story Central waterfront obelisk topped by a sculpted crown framing Victoria Peak." }
      ]
    },
    JPY: {
      code: "JPY", city: "Tokyo", country: "Japan", tz: "Asia/Tokyo", tzAbbr: "JST",
      animal: "sakura", animalName: "Cranes & Drifting Sakura", pos: "center 30%",
      palette: {
        bg: "#fcf7f7", surface: "#ffffff", surfaceAlt: "#f6ecee", ink: "#2d2226", muted: "#66535a",
        border: "#ecdbe0", borderStrong: "#dac0c8",
        accent: "#df4e5b", accentHover: "#be3945", accentSoft: "#fdeef0", accentBorder: "#f7c2c9"
      },
      buildings: [
        { slug: "tokyo-tower", name: "Tokyo Tower", x: 14, y: 36, height: "332.9 m", year: "1958", style: "International Orange Lattice", desc: "Post-war symbol of Tokyo's rebirth painted in international orange and white steel lattice in Minato." },
        { slug: "senso-ji-pagoda", name: "Senso-ji Five-Story Pagoda", x: 23.5, y: 55, height: "53.3 m", year: "645 AD (rebuilt 1973)", style: "Edo Buddhist Timber", desc: "Tokyo's oldest temple complex in Asakusa, approached through Kaminarimon Gate and Nakamise shopping street." },
        { slug: "mount-fuji", name: "Mount Fuji (Fujisan)", x: 62.5, y: 30, height: "3,776 m", year: "UNESCO Cultural Icon", style: "Stratovolcano Cone", desc: "Japan's sacred snow-capped peak visible across clear Tokyo winter horizons, immortalized by Hokusai's woodblock prints." },
        { slug: "tokyo-skytree", name: "Tokyo Skytree", x: 86.5, y: 22, height: "634 m", year: "2012", style: "Neo-Futurist Central Pillar", desc: "World's tallest free-standing broadcasting tower, engineered with a traditional five-story pagoda seismic core." }
      ]
    },
    KRW: {
      code: "KRW", city: "Seoul", country: "South Korea", tz: "Asia/Seoul", tzAbbr: "KST",
      animal: "magpie", animalName: "Korean Magpies & Blossoms", pos: "center 34%",
      palette: {
        bg: "#f6f7fc", surface: "#ffffff", surfaceAlt: "#eceff9", ink: "#1e2336", muted: "#505873",
        border: "#d8dff0", borderStrong: "#bec8e4",
        accent: "#4b62d6", accentHover: "#394cb8", accentSoft: "#edf0fc", accentBorder: "#bec9f4"
      },
      buildings: [
        { slug: "63-building-seoul", name: "63 Building (Yeouido)", x: 21.5, y: 34, height: "249.6 m (60 floors)", year: "1985", style: "Golden Reflective Slab", desc: "Yeouido's iconic gold-glass skyscraper overlooking the Han River, built ahead of the 1988 Seoul Olympics." },
        { slug: "n-seoul-tower", name: "N Seoul Tower (Namsan)", x: 50, y: 28, height: "236.7 m (479 m ASL)", year: "1975", style: "Mountaintop Observatory", desc: "Crowning wooded Namsan peak in central Seoul, its evening beacon shifts color to reflect city air quality." },
        { slug: "gwanghwamun-gate", name: "Gwanghwamun Gate", x: 49, y: 74, height: "Joseon Royal Gate", year: "1395", style: "Traditional Joseon Eaves", desc: "Main south gate of Gyeongbokgung Palace with three granite arches and upturned dancheong-painted wooden eaves." },
        { slug: "lotte-world-tower", name: "Lotte World Tower", x: 68, y: 20, height: "554.5 m (123 floors)", year: "2017", style: "Tapered Ceramic Cone", desc: "Tallest building in South Korea and the OECD, inspired by traditional Korean porcelain and calligraphy brushes." }
      ]
    },
    CNY: {
      code: "CNY", city: "Beijing", country: "China", tz: "Asia/Shanghai", tzAbbr: "CST",
      animal: "swallow", animalName: "Beijing Swifts", pos: "center 34%",
      palette: {
        bg: "#fbf6f1", surface: "#ffffff", surfaceAlt: "#f4eae0", ink: "#2e211c", muted: "#66534a",
        border: "#ead9ca", borderStrong: "#d7bfa9",
        accent: "#cf3e2b", accentHover: "#ad2f1f", accentSoft: "#fdece9", accentBorder: "#f5beb6"
      },
      buildings: [
        { slug: "temple-of-heaven", name: "Temple of Heaven (Tiantan)", x: 21.5, y: 49, height: "38 m triple-eave hall", year: "1420", style: "Ming Imperial Timber", desc: "Hall of Prayer for Good Harvests constructed entirely without nails on three circular marble terraces symbolizing Heaven." },
        { slug: "cctv-headquarters", name: "CCTV Headquarters", x: 65, y: 42, height: "234 m (44 floors)", year: "2012", style: "Cantilevered Continuous Loop", desc: "Rem Koolhaas & Ole Scheeren's gravity-defying 3D structural loop redefining Beijing's Chaoyang CBD skyline." },
        { slug: "forbidden-city", name: "Forbidden City (Palace Museum)", x: 74, y: 61, height: "980 imperial halls", year: "1420", style: "Ming-Qing Imperial Complex", desc: "World's largest preserved imperial palace ensemble featuring glazed yellow roof tiles and vermilion courtyard walls." },
        { slug: "china-zun-citic", name: "China Zun (CITIC Tower)", x: 79.5, y: 24, height: "527.7 m (109 floors)", year: "2018", style: "Ancient Zun Vessel", desc: "Beijing's tallest skyscraper, shaped like an ancient Chinese bronze ritual wine vessel widening gracefully at base and crown." }
      ]
    },
    INR: {
      code: "INR", city: "New Delhi", country: "India", tz: "Asia/Kolkata", tzAbbr: "IST",
      animal: "parakeet", animalName: "Delhi Rose-Ringed Parakeets", pos: "center 34%",
      palette: {
        bg: "#fcf8f2", surface: "#ffffff", surfaceAlt: "#f6eee0", ink: "#2f2419", muted: "#665645",
        border: "#eadcc7", borderStrong: "#d8c4a6",
        accent: "#dc6b19", accentHover: "#b9560f", accentSoft: "#fef1e5", accentBorder: "#f7cca6"
      },
      buildings: [
        { slug: "india-gate", name: "India Gate", x: 18, y: 46, height: "42 m sandstone arch", year: "1931", style: "Lutyens Triumphal Arch", desc: "Monumental Bharatpur sandstone war memorial anchoring Kartavya Path in the heart of New Delhi." },
        { slug: "rashtrapati-bhavan", name: "Rashtrapati Bhavan", x: 50, y: 43, height: "340-room residence", year: "1929", style: "Indo-Classical Copper Dome", desc: "Official residence of the President of India atop Raisina Hill, blending classical colonnades with chhatri domes." },
        { slug: "lotus-temple", name: "Lotus Temple (Bahá'í House)", x: 75, y: 60, height: "34.3 m marble petals", year: "1986", style: "Expressionist White Marble", desc: "Twenty-seven freestanding Greek Pentelic marble-clad petals arranged in clusters of three forming a floating lotus." },
        { slug: "qutub-minar", name: "Qutub Minar", x: 90.5, y: 26, height: "72.5 m (5 stories)", year: "1199", style: "Indo-Islamic Fluted Minaret", desc: "UNESCO World Heritage Site and tallest brick minaret in the world, carved with intricate red-sandstone calligraphy." }
      ]
    },
    USD: {
      code: "USD", city: "Washington, D.C.", country: "United States", tz: "America/New_York", tzAbbr: "EST",
      animal: "eagle", animalName: "Potomac Bald Eagle & Blossoms", pos: "center 38%",
      palette: {
        bg: "#f6f8fc", surface: "#ffffff", surfaceAlt: "#ebf0f8", ink: "#1b2538", muted: "#4c5970",
        border: "#d7e0ef", borderStrong: "#bcc9e0",
        accent: "#2d63cc", accentHover: "#204ca3", accentSoft: "#eaf1fe", accentBorder: "#b8d0fa"
      },
      buildings: [
        { slug: "lincoln-memorial", name: "Lincoln Memorial", x: 18, y: 52, height: "36 Doric columns", year: "1922", style: "Greek Doric Neoclassical", desc: "Colorado Yule marble temple framing the west end of the National Mall and Reflecting Pool." },
        { slug: "washington-monument", name: "Washington Monument", x: 50, y: 28, height: "169.3 m marble obelisk", year: "1884", style: "Egyptian Revival Obelisk", desc: "World's tallest stone structure and obelisk, standing at the center of the National Mall." },
        { slug: "us-capitol", name: "United States Capitol", x: 78, y: 46, height: "88 m cast-iron dome", year: "1800 / 1866", style: "American Neoclassical", desc: "Home of the U.S. Congress atop Capitol Hill, crowned by Thomas U. Walter's ribbed white dome." }
      ]
    },
    GBP: {
      code: "GBP", city: "London", country: "United Kingdom", tz: "Europe/London", tzAbbr: "GMT",
      animal: "gull", animalName: "Thames Swifts & Gulls", pos: "center 34%",
      palette: {
        bg: "#faf6f7", surface: "#ffffff", surfaceAlt: "#f3ebee", ink: "#2a2025", muted: "#605159",
        border: "#e8dae0", borderStrong: "#d4bfc8",
        accent: "#c23b53", accentHover: "#a02a3f", accentSoft: "#fdedf0", accentBorder: "#f4bcc6"
      },
      buildings: [
        { slug: "big-ben-elizabeth-tower", name: "Big Ben (Elizabeth Tower)", x: 12, y: 38, height: "96 m clock tower", year: "1859", style: "Victorian Gothic Revival", desc: "Iconic four-faced Westminster clock tower housing the 13.7-tonne Great Bell above the Houses of Parliament." },
        { slug: "london-eye", name: "The London Eye", x: 33, y: 45, height: "135 m cantilevered wheel", year: "2000", style: "High-Tech Millennium Wheel", desc: "Europe's tallest cantilevered observation wheel standing on the South Bank of the River Thames." },
        { slug: "the-shard-london", name: "The Shard", x: 50.5, y: 26, height: "309.6 m (72 floors)", year: "2012", style: "Neo-Futurist Glass Spire", desc: "Renzo Piano's faceted pyramidal glass spire in Southwark, the tallest building in the United Kingdom." },
        { slug: "the-gherkin", name: "The Gherkin (30 St Mary Axe)", x: 66, y: 48, height: "180 m (41 floors)", year: "2003", style: "Diagrid High-Tech", desc: "Norman Foster's aerodynamic diamond-lattice glass tower in London's financial district." },
        { slug: "tower-bridge-london", name: "Tower Bridge", x: 84, y: 50, height: "65 m twin Gothic towers", year: "1894", style: "Victorian Bascule Suspension", desc: "Combined bascule and suspension bridge painted white, red, and sky-blue across the Thames near the Tower of London." }
      ]
    }
  };

  function getAllBuildings() {
    const list = [];
    Object.keys(CITIES).forEach(code => {
      const c = CITIES[code];
      (c.buildings || []).forEach(b => {
        list.push({ ...b, cur: code, city: c.city, country: c.country, tz: c.tz, tzAbbr: c.tzAbbr });
      });
    });
    return list;
  }

  return { CITIES, getAllBuildings };
});
