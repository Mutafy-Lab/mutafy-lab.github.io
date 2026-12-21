/**
 * Mutafy 7-Language Multi-Region i18n + AEO / SEO / GEO Localization Engine
 * Adapts headlines, question tabs, shipping labels, and meta tags across EN, ZH, MS, ID, TH, JA, KO.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MutafyI18n = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const STORAGE_KEY = "mutafy_lang_v1";

  const LANGS = {
    en: {
      code: "en",
      htmlLang: "en",
      label: "EN · English",
      geoRegion: "MY-SG-SEA",
      geoPlace: "Kuala Lumpur, Singapore, Southeast Asia",
      metaDesc: "Uncover hidden margin and direct-factory sourcing savings across every SKU. Compare sea vs air shipping, MOQ profit margins, and 14 Asian currencies locally.",
      hudSky: "👁 Sky",
      hudLandmarks: "⌕ Landmarks",
      hudAudit: "$2 Audit",
      tabs: [
        "How much margin am I keeping?",
        "Am I losing money on FX?",
        "Can I source this cheaper?",
        "Which SKUs can save me most?",
        "How do I unlock my savings?"
      ],
      heroKicker: "INDEPENDENT PROFIT AUDIT",
      heroH1: 'Uncover the <span class="h1-accent">hidden profit</span> sitting inside every SKU.',
      heroLead: "See what fees, taxes, ad spend, and middleman sourcing actually take from your price — then compare direct factory options, MOQs, and sea vs air shipping. Zero store logins.",
      heroCtaPrimary: "Compare Factory Costs",
      heroCtaAudit: "Start $2 Audit",
      heroCtaDeep: "Deep Auditor",
      fxH2: "See How Much Supplier FX Spreads Quietly Drain Your Margin",
      fxLead: "Compare mid-market vs transfer rails across 14 currencies before paying overseas factories. Tap any country card to switch your market.",
      sourcingH2: "Scan or Search Any Product — Compare Factory Options & Sea vs Air",
      sourcingLead: "Upload a product photo or type a name to see alternative factory models, MOQ margins, and exact sea vs air turnaround to your address.",
      addrLabel: "Deliver To (City, Postcode or Country)",
      addrPlaceholder: "e.g. Kuala Lumpur, Sabah, Singapore, Jakarta, Tokyo, New York...",
      altTitle: "Other Direct-Factory Choices We Can Source For You",
      csvH2: "Spot Overpaying SKUs & Recover Hidden Annual Profit",
      csvLead: "Audit our 6-SKU store sample below or upload your own CSV locally to match direct factory costs without sharing store logins.",
      setupH2: "Start With a $2 Catalog Audit — Unlock Direct Factory Sourcing",
      setupLead: "We work as your independent cost auditor first and your direct sourcing resource second. Prove the unit-cost savings across your SKUs before committing a cent to inventory.",
      setupBtn: "Unlock $2 Audit & Sourcing Match"
    },
    zh: {
      code: "zh",
      htmlLang: "zh-Hans",
      label: "中文 · 简体/繁體",
      geoRegion: "MY-SG-TW-HK-CN",
      geoPlace: "吉隆坡, 新加坡, 台北, 香港, 亚洲跨境电商",
      metaDesc: "免费独立跨境利润审计与源头工厂直采比价：拍照搜同款工厂价、起订量MOQ与毛利率对比、海运vs空运时效运费测算，支持14国亚洲货币，免登录纯本地运行。",
      hudSky: "👁 天际线",
      hudLandmarks: "⌕ 地标",
      hudAudit: "$2 审计",
      tabs: [
        "一单到底赚多少？",
        "换汇吃掉多少利润？",
        "源头工厂能省多少？",
        "哪些SKU最值得降本？",
        "如何$2开启直采？"
      ],
      heroKicker: "独立跨境利润审计",
      heroH1: '挖出每个SKU里被吃掉的<span class="h1-accent">隐藏利润</span>。',
      heroLead: "看清平台税费、广告与中间商拿货到底扣走多少，并直接对比源头工厂同款报价、MOQ起订量与海运/空运到手成本。无需登录店铺。",
      heroCtaPrimary: "比对工厂底价",
      heroCtaAudit: "$2 启动审计",
      heroCtaDeep: "深度测算",
      fxH2: "算清供应商换汇点差悄悄吃掉多少毛利",
      fxLead: "打款给海外工厂前，一键对比中行牌价、电汇与信用卡14国亚洲汇率。点击国家卡片切换市场。",
      sourcingH2: "拍照或输入品名 — 对比源头工厂同款、MOQ与海运/空运",
      sourcingLead: "上传商品图或输入关键词，立即查看多款工厂直供方案、建议售价毛利率，以及输入收货地址实时对比海运与空运时效。",
      addrLabel: "收货地址（城市、邮编或国家）",
      addrPlaceholder: "如：Kuala Lumpur、Sabah、Singapore、Taipei、Tokyo...",
      altTitle: "同品类源头工厂直采方案（含单价、MOQ与毛利参考）",
      csvH2: "批量排查高价拿货SKU，算清全年可省利润",
      csvLead: "立即测试6款热卖SKU样本，或在浏览器本地上传您的CSV清单，零店铺授权比对工厂直采价。",
      setupH2: "$2 启动全店成本审计 — 对接源头工厂直采资源",
      setupLead: "先做您的独立成本审计师，再做您的直采供应链伙伴。在您投入一分库存资金前，先看清每个SKU能省下多少真金白银。",
      setupBtn: "解锁 $2 审计与工厂对接"
    },
    ms: {
      code: "ms",
      htmlLang: "ms-MY",
      label: "BM · Bahasa Melayu",
      geoRegion: "MY",
      geoPlace: "Kuala Lumpur, Pulau Pinang, Johor Bahru, Sabah, Sarawak",
      metaDesc: "Audit keuntungan sebenar & padanan harga kilang terus untuk peniaga Malaysia. Banding kos laut vs udara, MOQ, margin untung dan tukaran 14 mata wang tanpa login kedai.",
      hudSky: "👁 Langit",
      hudLandmarks: "⌕ Mercu Tanda",
      hudAudit: "Audit $2",
      tabs: [
        "Berapa untung sebenar?",
        "Rugi pada kadar tukaran?",
        "Boleh dapat harga kilang?",
        "SKU mana paling jimat?",
        "Cara mula dengan $2?"
      ],
      heroKicker: "AUDIT KEUNTUNGAN BEBAS",
      heroH1: 'Bongkar <span class="h1-accent">untung tersembunyi</span> dalam setiap SKU anda.',
      heroLead: "Lihat berapa sebenarnya caj cukai, iklan dan orang tengah ambil daripada harga jualan — kemudian banding pilihan kilang terus, MOQ serta kos kapal vs udara. Tanpa login kedai.",
      heroCtaPrimary: "Banding Harga Kilang",
      heroCtaAudit: "Mula Audit $2",
      heroCtaDeep: "Kalkulator Penuh",
      fxH2: "Lihat Berapa Banyak Spread FX Pembekal Memakan Margin Anda",
      fxLead: "Banding kadar pasaran vs pindahan bank merentas 14 mata wang Asia sebelum membayar pembekal luar negara.",
      sourcingH2: "Imbas Gambar atau Cari Produk — Banding Kilang & Laut vs Udara",
      sourcingLead: "Muat naik gambar produk untuk lihat pilihan kilang lain, MOQ, anggaran margin untung serta kos penghantaran laut vs udara ke alamat anda.",
      addrLabel: "Hantar Ke (Bandar, Poskod atau Negeri/Negara)",
      addrPlaceholder: "cth. Kuala Lumpur, Penang, Sabah, Sarawak, Singapore...",
      altTitle: "Pilihan Produk Kilang Terus Lain Yang Boleh Kami Sumberkan",
      csvH2: "Kesan SKU Terlebih Bayar & Pulihkan Untung Tahunan",
      csvLead: "Uji sampel 6 SKU atau muat naik CSV anda secara tempatan untuk semak penjimatan kilang terus tanpa berkongsi akses kedai.",
      setupH2: "Mula Dengan Audit Katalog $2 — Akses Sumber Kilang Terus",
      setupLead: "Kami bertindak sebagai juruaudit kos bebas dahulu dan rakan penyumberan kilang terus kedua. Buktikan penjimatan seunit sebelum melabur stok.",
      setupBtn: "Buka Audit $2 & Padanan Kilang"
    },
    id: {
      code: "id",
      htmlLang: "id-ID",
      label: "ID · Bahasa Indonesia",
      geoRegion: "ID",
      geoPlace: "Jakarta, Surabaya, Bandung, Bali, Indonesia",
      metaDesc: "Audit margin bersih & perbandingan harga pabrik langsung untuk seller Indonesia. Cek estimasi ongkir laut vs udara, MOQ, margin profit dan kurs 14 mata uang tanpa login toko.",
      hudSky: "👁 Kota",
      hudLandmarks: "⌕ Ikon Kota",
      hudAudit: "Audit $2",
      tabs: [
        "Berapa profit bersih?",
        "Rugi di kurs supplier?",
        "Bisa sourcing lebih murah?",
        "SKU mana paling hemat?",
        "Cara mulai hanya $2?"
      ],
      heroKicker: "AUDIT PROFIT INDEPENDEN",
      heroH1: 'Temukan <span class="h1-accent">profit tersembunyi</span> di setiap SKU Anda.',
      heroLead: "Cek potongan pajak, iklan, dan margin perantara — lalu bandingkan opsi pabrik langsung, MOQ, serta estimasi ongkir laut vs udara ke kota Anda. Tanpa login toko.",
      heroCtaPrimary: "Banding Harga Pabrik",
      heroCtaAudit: "Mulai Audit $2",
      heroCtaDeep: "Audit Lengkap",
      fxH2: "Cek Seberapa Besar Selisih Kurs Menggerus Margin Anda",
      fxLead: "Bandingkan kurs tengah vs transfer bank di 14 mata uang Asia sebelum membayar supplier pabrik.",
      sourcingH2: "Upload Foto atau Cari Produk — Opsi Pabrik & Laut vs Udara",
      sourcingLead: "Upload foto barang untuk melihat pilihan model pabrik lain, MOQ, estimasi margin profit, dan perbandingan waktu/biaya kirim laut vs udara.",
      addrLabel: "Kirim Ke (Kota, Kode Pos, atau Negara)",
      addrPlaceholder: "cth. Jakarta, Surabaya, Bandung, Bali, Singapore...",
      altTitle: "Pilihan Pabrik Langsung Lainnya Untuk Kategori Ini",
      csvH2: "Temukan SKU Kemahalan & Pulihkan Profit Tahunan",
      csvLead: "Coba audit 6 SKU sampel atau upload CSV katalog Anda langsung di browser tanpa akses akun toko.",
      setupH2: "Mulai Audit Katalog $2 — Buka Akses Sourcing Pabrik Langsung",
      setupLead: "Kami berperan sebagai auditor biaya independen terlebih dahulu dan mitra sourcing langsung kedua. Lihat bukti penghematan sebelum order stok.",
      setupBtn: "Buka Audit $2 & Pencarian Pabrik"
    },
    th: {
      code: "th",
      htmlLang: "th-TH",
      label: "ไทย · ภาษาไทย",
      geoRegion: "TH",
      geoPlace: "Bangkok, Chiang Mai, Thailand",
      metaDesc: "ตรวจสอบกำไรสุทธิและเทียบราคาโรงงานโดยตรงสำหรับผู้ขายในไทย เทียบค่าขนส่งทางเรือกับทางอากาศ MOQ และอัตรากำไร 14 สกุลเงิน ไม่ต้องล็อกอินร้านค้า",
      hudSky: "👁 ท้องฟ้า",
      hudLandmarks: "⌕ แลนด์มาร์ก",
      hudAudit: "ตรวจ $2",
      tabs: [
        "เหลือกำไรจริงเท่าไร?",
        "เสียเปรียบอัตราแลกเปลี่ยน?",
        "หาโรงงานถูกกว่าได้ไหม?",
        "SKU ไหนประหยัดสุด?",
        "เริ่มตรวจสอบ $2 ยังไง?"
      ],
      heroKicker: "ตรวจสอบต้นทุนและกำไรอิสระ",
      heroH1: 'ค้นพบ<span class="h1-accent">กำไรที่ซ่อนอยู่</span>ในทุก SKU ของคุณ',
      heroLead: "ดูต้นทุนภาษี โฆษณา และส่วนต่างคนกลางที่แท้จริง พร้อมเทียบตัวเลือกโรงงานตรง MOQ และค่าขนส่งทางเรือ vs ทางอากาศ โดยไม่ต้องเชื่อมต่อบัญชีร้านค้า",
      heroCtaPrimary: "เทียบราคาโรงงาน",
      heroCtaAudit: "เริ่มตรวจ $2",
      heroCtaDeep: "คำนวณละเอียด",
      fxH2: "ดูว่าส่วนต่างอัตราแลกเปลี่ยนกินกำไรคุณไปเท่าไร",
      fxLead: "เปรียบเทียบเรตกลางกับค่าโอนธนาคาร across 14 สกุลเงินเอเชียก่อนโอนจ่ายโรงงาน",
      sourcingH2: "อัปโหลดรูปหรือค้นหาสินค้า — เทียบตัวเลือกโรงงานและเรือ vs อากาศ",
      sourcingLead: "อัปโหลดรูปสินค้าเพื่อดูตัวเลือกโรงงานใกล้เคียง MOQ อัตรากำไร และกรอกที่อยู่จัดส่งเพื่อเทียบค่าขนส่งทางเรือกับทางอากาศ",
      addrLabel: "ที่อยู่จัดส่ง (เมือง รหัสไปรษณีย์ หรือประเทศ)",
      addrPlaceholder: "เช่น Bangkok, Chiang Mai, Kuala Lumpur, Singapore...",
      altTitle: "ตัวเลือกสินค้าจากโรงงานโดยตรงอื่น ๆ ที่เราจัดหาให้ได้",
      csvH2: "ตรวจหา SKU ที่ต้นทุนสูงเกินจริงทั้งร้าน",
      csvLead: "ทดสอบ 6 SKU ตัวอย่าง หรืออัปโหลดไฟล์ CSV ในเบราว์เซอร์เพื่อเทียบราคาโรงงานโดยไม่ต้องล็อกอิน",
      setupH2: "เริ่มตรวจสอบแคตตาล็อก $2 — ปลดล็อกแหล่งโรงงานตรง",
      setupLead: "เราทำหน้าที่ผู้ตรวจสอบต้นทุนอิสระและแหล่งจัดหาสินค้าตรงจากโรงงาน เห็นตัวเลขประหยัดจริงก่อนสั่งสต็อก",
      setupBtn: "เริ่มตรวจสอบ $2 และเทียบโรงงาน"
    },
    ja: {
      code: "ja",
      htmlLang: "ja-JP",
      label: "日本語 · Japanese",
      geoRegion: "JP",
      geoPlace: "Tokyo, Osaka, Japan",
      metaDesc: "越境EC・物販セラー向けの独立利益監査＆中国工場直取引ベンチマーク。写真検索・MOQ別利益率・船便vs航空便の納期とコスト比較をブラウザ完結で計算。",
      hudSky: "👁 風景",
      hudLandmarks: "⌕ ランドマーク",
      hudAudit: "$2 監査",
      tabs: [
        "実質利益はいくら？",
        "為替スプレッド損は？",
        "工場直仕入れで安くなる？",
        "どのSKUが最も節約？",
        "$2で始める方法は？"
      ],
      heroKicker: "独立ユニットエコノミクス監査",
      heroH1: 'すべてのSKUに眠る<span class="h1-accent">隠れた利益</span>を可視化。',
      heroLead: "手数料・税金・広告費・中間マージンを正確に分解し、工場直取引の代替案・MOQ別利益率・船便と航空便の輸送コストを即比較。店舗ログイン不要。",
      heroCtaPrimary: "工場原価を比較",
      heroCtaAudit: "$2 監査を開始",
      heroCtaDeep: "詳細監査ツール",
      fxH2: "サプライヤー送金の為替スプレッド損失を比較",
      fxLead: "海外工場へ送金する前に、アジア・主要14通貨の仲値と銀行送金・カード手数料の差を一目で確認。",
      sourcingH2: "写真または商品名で工場候補・MOQ利益率・船便vs航空便を比較",
      sourcingLead: "商品写真をアップロードして同カテゴリの工場候補とMOQ利益率を確認し、配送先住所を入力して船便と航空便のコスト・日数を比較できます。",
      addrLabel: "配送先住所（都市・郵便番号・国名）",
      addrPlaceholder: "例：Tokyo, Osaka, Singapore, Kuala Lumpur, New York...",
      altTitle: "同カテゴリでご提案可能な工場直仕入れ候補（MOQ・利益率目安）",
      csvH2: "カタログ全体から仕入れ過多のSKUを特定",
      csvLead: "6SKUのサンプル診断またはCSVアップロードで、ストア連携なしに年間コスト削減余地を算出します。",
      setupH2: "$2カタログ監査から工場直仕入れをスタート",
      setupLead: "まずは独立コスト監査役として削減余地を証明し、その上で工場直取引リソースをご案内します。",
      setupBtn: "$2 監査＆工場マッチングを申し込む"
    },
    ko: {
      code: "ko",
      htmlLang: "ko-KR",
      label: "한국어 · Korean",
      geoRegion: "KR",
      geoPlace: "Seoul, Busan, South Korea",
      metaDesc: "크로스보더 셀러를 위한 독립 마진 감사 및 공장 직소싱 비교 도구. 사진 매칭, MOQ별 예상 마진율, 해상 vs 항공 운송비와 납기를 로그인 없이 브라우저에서 즉시 계산.",
      hudSky: "👁 도시뷰",
      hudLandmarks: "⌕ 랜드마크",
      hudAudit: "$2 감사",
      tabs: [
        "실제 순이익은 얼마?",
        "환전 수수료 손실은?",
        "공장 직소싱이 더 쌀까?",
        "어느 SKU가 가장 절감?",
        "$2로 시작하는 법?"
      ],
      heroKicker: "독립 수익성 감사 스튜디오",
      heroH1: '모든 SKU 속에 숨어 있는 <span class="h1-accent">순이익</span>을 찾아내세요.',
      heroLead: "수수료, 세금, 광고비와 중간 유통 마진을 투명하게 분해하고, 공장 직소싱 대안·MOQ별 마진·해상 vs 항공 배송비를 즉시 비교합니다. 스토어 로그인 불필요.",
      heroCtaPrimary: "공장 단가 비교",
      heroCtaAudit: "$2 감사 시작",
      heroCtaDeep: "상세 감사기",
      fxH2: "해외 송금 환전 스프레드가 마진에 미치는 영향",
      fxLead: "공장 결제 전 아시아 및 글로벌 14개 통화의 기준 환율과 송금 수수료 차이를 비교하세요.",
      sourcingH2: "상품 사진·이름으로 공장 대안, MOQ 마진 & 해상 vs 항공 비교",
      sourcingLead: "상품 사진을 올려 동종 공장 직소싱 대안과 예상 마진을 확인하고, 배송 주소를 입력해 해상과 항공 운임·납기를 비교하세요.",
      addrLabel: "배송 주소 (도시, 우편번호 또는 국가)",
      addrPlaceholder: "예: Seoul, Busan, Tokyo, Singapore, Kuala Lumpur...",
      altTitle: "동일 카테고리 추천 공장 직소싱 대안 (MOQ 및 예상 마진)",
      csvH2: "전체 카탈로그에서 원가 절감 SKU 한눈에 찾기",
      csvLead: "6개 샘플 SKU 감사 또는 CSV 로컬 업로드로 스토어 연동 없이 연간 절감 잠재력을 계산합니다.",
      setupH2: "$2 카탈로그 감사로 공장 직소싱 절감 시작하기",
      setupLead: "독립 원가 감사 파트너로서 실제 단위 절감액을 먼저 검증한 뒤 공장 직소싱 연결을 도와드립니다.",
      setupBtn: "$2 감사 및 공장 매칭 시작"
    }
  };

  const CUR_TO_DEFAULT_LANG = {
    MYR: "en", SGD: "en", IDR: "id", THB: "th", PHP: "en", VND: "en",
    TWD: "zh", HKD: "zh", CNY: "zh", JPY: "ja", KRW: "ko", INR: "en", USD: "en", GBP: "en"
  };

  let activeLang = "en";
  const listeners = [];

  function detectInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q && LANGS[q]) return q;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  function applyLang(code, opts) {
    const o = opts || {};
    const c = LANGS[code] ? code : "en";
    activeLang = c;
    const t = LANGS[c];
    if (typeof document !== "undefined") {
      document.documentElement.lang = t.htmlLang;
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", t.metaDesc);
      const gr = document.querySelector('meta[name="geo.region"]');
      if (gr) gr.setAttribute("content", t.geoRegion);
      const gp = document.querySelector('meta[name="geo.placename"]');
      if (gp) gp.setAttribute("content", t.geoPlace);
      const sel = document.getElementById("globalLangSel");
      if (sel && sel.value !== c) sel.value = c;
    }
    try {
      if (!o.skipSave) localStorage.setItem(STORAGE_KEY, c);
    } catch (_) {}
    listeners.forEach(fn => { try { fn(t); } catch (_) {} });
    return t;
  }

  function getLang() {
    return LANGS[activeLang] || LANGS.en;
  }

  function onUpdate(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  if (typeof window !== "undefined") {
    activeLang = detectInitialLang();
  }

  return {
    LANGS,
    CUR_TO_DEFAULT_LANG,
    applyLang,
    getLang,
    onUpdate
  };
});
