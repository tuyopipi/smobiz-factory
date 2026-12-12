// Content page: research report (country report: Hong Kong, Taiwan, South Korea
// and Malaysia). AI search readiness of web design agencies' own websites in four
// Asian markets with fewer than 100 reachable sites each, compared with
// Singapore, the US, Japan and all other overseas agencies. November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the totals match
// summary.byCountry.HK / TW / KR / MY: 79 / 60 / 36 / 80 reached, llms.txt
// 21.5 / 30.0 / 25.0 / 23.8%, AI bot blocked 9.8 / 13.0 / 15.6 / 16.7%).
// Country = the "co" field of our collection list (HK 96, TW 84, KR 56, MY 85
// listed; 321 listed, 255 reached). Do not add a figure that is not in that
// data. The raw file holds company names and domains: never publish them.
// Definitions follow survey.js (see the US report). "Four markets" = HK + TW +
// KR + MY. "Other overseas" = all non-Japan sites except the four (13,097
// reached; 10,275 with robots.txt). "23 countries" = countries and regions with
// 30+ sites with a robots.txt; "25 countries" = 30+ reached sites.
// AI bot blocking (Fisher's exact test): four markets 26/195 vs US 147/3,404
// p<0.001, other overseas 509/10,275 p<0.001, Singapore 31/546 p=0.001, Japan
// p<0.001; MY vs US p=0.001, KR p=0.012, TW p=0.009, HK p=0.050.
// Same seven bots exactly: 23/26 vs other overseas 340/509, p=0.019.
// Names an AI bot: four markets 40/195 vs US 301/3,404 p<0.001.
// Chi-square (2x2, no continuity correction), four markets vs US: llms.txt
// p=0.55, WordPress p<0.001, JSON-LD p=0.019, FAQPage p<0.001, all 6 p=0.97;
// vs other overseas: llms.txt p=0.54, JSON-LD p<0.001, 0 items p=0.027; vs
// Singapore llms.txt p<0.001; vs Japan llms.txt p<0.001. TW FAQPage vs US
// p=0.001. HK HTTP 202 vs US p=0.50.
// WordPress only (126): llms.txt vs US WP p=0.44, other overseas WP p=0.96,
// Singapore WP p=0.009; JSON-LD vs US WP p=0.57.
// Non-WordPress, status 200 only (111) vs other overseas (1,683): llms.txt
// p=0.002, JSON-LD p<0.001, 0 items p<0.001.
// Status 200 only (237) vs US (3,801): llms.txt p=0.85, JSON-LD p<0.001, 0 items
// p<0.001.
// Groups under 30 sites are not shown: KR WordPress 20 / non-WP 16, TW WordPress
// 27, HK non-WP status 200 22, SEO plugin "none" 18, AIOSEO 8, SEOPress 2.
// All locales (ja, en, zh-TW, ko) live in this file so the tables are shared.

// [key, HK, TW, KR, MY, four markets, Singapore, US, Japan, other overseas]
const COMPARE = [
  ["n", "79", "60", "36", "80", "255", "641", "4,472", "2,486", "13,097"],
  ["r202", "17.7%", "1.7%", "2.8%", "2.5%", "7.1%", "7.3%", "15.0%", "0.0%", "11.1%"],
  ["wp", "54.4%", "45.0%", "55.6%", "45.0%", "49.4%", "81.3%", "74.5%", "92.3%", "76.0%"],
  ["llms", "21.5%", "30.0%", "25.0%", "23.8%", "24.7%", "38.8%", "23.1%", "13.4%", "26.4%"],
  ["llmsFull", "5.1%", "1.7%", "0.0%", "1.2%", "2.4%", "2.8%", "1.5%", "0.6%", "1.8%"],
  ["ld", "67.1%", "70.0%", "61.1%", "51.2%", "62.0%", "80.8%", "69.0%", "69.4%", "72.2%"],
  ["broken", "0.0%", "2.4%", "4.5%", "2.4%", "1.9%", "4.1%", "1.6%", "1.7%", "1.8%"],
  ["org", "62.0%", "65.0%", "52.8%", "47.5%", "56.9%", "73.3%", "59.4%", "58.9%", "63.7%"],
  ["faq", "10.1%", "16.7%", "8.3%", "13.8%", "12.5%", "15.0%", "6.2%", "3.9%", "9.3%"],
  ["md", "21.5%", "26.7%", "22.2%", "16.2%", "21.2%", "13.4%", "19.1%", "7.8%", "19.6%"],
  ["desc", "67.1%", "76.7%", "80.6%", "51.2%", "66.3%", "81.6%", "68.0%", "90.7%", "71.6%"],
  ["og", "65.8%", "73.3%", "77.8%", "53.8%", "65.5%", "80.3%", "69.1%", "81.3%", "72.5%"],
  ["can", "68.4%", "70.0%", "72.2%", "53.8%", "64.7%", "82.2%", "74.3%", "84.6%", "76.6%"],
  ["robots", "77.2%", "90.0%", "88.9%", "60.0%", "76.5%", "85.2%", "76.1%", "91.8%", "78.5%"],
  ["block", "9.8%", "13.0%", "15.6%", "16.7%", "13.3%", "5.7%", "4.3%", "1.3%", "5.0%"],
  ["mention", "16.4%", "16.7%", "28.1%", "25.0%", "20.5%", "22.0%", "8.8%", "2.5%", "11.6%"],
  ["sitemap", "86.9%", "72.2%", "81.2%", "91.7%", "83.1%", "92.1%", "82.6%", "92.4%", "86.9%"],
  ["avg", "3.52", "3.83", "3.64", "2.79", "3.38", "4.36", "3.65", "4.05", "3.84"],
  ["five", "51.9%", "58.3%", "47.2%", "41.2%", "49.4%", "69.7%", "54.6%", "52.2%", "58.3%"],
  ["all6", "17.7%", "20.0%", "19.4%", "18.8%", "18.8%", "32.4%", "18.9%", "10.4%", "21.9%"],
  ["zero", "24.1%", "11.7%", "8.3%", "43.8%", "25.1%", "13.9%", "22.1%", "1.6%", "19.5%"],
];

const ROW_LABEL = {
  ja: { n: "到達件数", r202: "HTTP 202 を返した割合", wp: "WordPress", llms: "llms.txt", llmsFull: "llms-full.txt", ld: "JSON-LD", broken: "JSON-LD が壊れている（JSON-LD があるサイト中）", org: "Organization系の型", faq: "FAQPage", md: "microdata（schema.org）", desc: "meta description", og: "Open Graph", can: "canonical", robots: "robots.txt", block: "AIボットをブロック（robots.txt があるサイト中）", mention: "robots.txt でAIボットに言及", sitemap: "robots.txt に Sitemap の行", avg: "6項目の平均", five: "5項目以上", all6: "6項目すべて", zero: "0項目" },
  en: { n: "Sites reached", r202: "Answered HTTP 202", wp: "WordPress", llms: "llms.txt", llmsFull: "llms-full.txt", ld: "JSON-LD", broken: "Broken JSON-LD (of sites with JSON-LD)", org: "Organization-type", faq: "FAQPage", md: "Microdata (schema.org)", desc: "Meta description", og: "Open Graph", can: "Canonical link", robots: "robots.txt", block: "Blocks an AI bot (of sites with robots.txt)", mention: "robots.txt names an AI bot", sitemap: "Sitemap line in robots.txt", avg: "Six-item average", five: "5+ items", all6: "All 6 items", zero: "No items" },
  "zh-TW": { n: "可連線網站數", r202: "回應 HTTP 202 的比例", wp: "WordPress", llms: "llms.txt", llmsFull: "llms-full.txt", ld: "JSON-LD", broken: "JSON-LD 無法解析（在有 JSON-LD 的網站中）", org: "Organization 類型別", faq: "FAQPage", md: "微資料（schema.org）", desc: "meta description", og: "Open Graph", can: "canonical", robots: "robots.txt", block: "封鎖 AI 機器人（在有 robots.txt 的網站中）", mention: "robots.txt 中點名 AI 機器人", sitemap: "robots.txt 中有 Sitemap 行", avg: "6 項指標平均", five: "符合 5 項以上", all6: "6 項全部符合", zero: "0 項" },
  ko: { n: "접속된 사이트 수", r202: "HTTP 202 응답 비율", wp: "WordPress", llms: "llms.txt", llmsFull: "llms-full.txt", ld: "JSON-LD", broken: "깨진 JSON-LD(JSON-LD가 있는 사이트 중)", org: "Organization 계열 타입", faq: "FAQPage", md: "마이크로데이터(schema.org)", desc: "meta description", og: "Open Graph", can: "canonical", robots: "robots.txt", block: "AI 봇 차단(robots.txt가 있는 사이트 중)", mention: "robots.txt에서 AI 봇 언급", sitemap: "robots.txt의 Sitemap 줄", avg: "6개 항목 평균", five: "5개 항목 이상", all6: "6개 항목 모두", zero: "0개 항목" },
};

const COLS = {
  ja: ["香港", "台湾", "韓国", "マレーシア", "4つの国・地域の計", "シンガポール", "米国", "日本", "それ以外の海外"],
  en: ["Hong Kong", "Taiwan", "South Korea", "Malaysia", "Four markets", "Singapore", "US", "Japan", "Other overseas"],
  "zh-TW": ["香港", "台灣", "韓國", "馬來西亞", "四地合計", "新加坡", "美國", "日本", "其他海外"],
  ko: ["홍콩", "대만", "한국", "말레이시아", "4개 국가·지역 합계", "싱가포르", "미국", "일본", "그 외 해외"],
};
const ITEM = { ja: "項目", en: "Item", "zh-TW": "項目", ko: "항목" };
const compareTable = (lang, caption) => ({
  head: [ITEM[lang], ...COLS[lang]],
  rows: COMPARE.map(([key, ...v]) => [ROW_LABEL[lang][key], ...v]),
  caption,
});

// [bot, HK, TW, KR, MY, four markets (sites), four markets %, US, other overseas, Japan]
// base = sites with robots.txt (HK 61 / TW 54 / KR 32 / MY 48 / four 195 / US 3,404 / other 10,275 / JP 2,281)
const BOTS = [
  ["Bytespider", "11.5%", "13.0%", "18.8%", "14.6%", "27", "13.8%", "4.1%", "4.7%", "1.1%"],
  ["GPTBot", "9.8%", "13.0%", "15.6%", "14.6%", "25", "12.8%", "3.8%", "4.3%", "1.2%"],
  ["CCBot", "9.8%", "13.0%", "15.6%", "14.6%", "25", "12.8%", "4.1%", "4.7%", "1.1%"],
  ["ClaudeBot", "9.8%", "13.0%", "15.6%", "12.5%", "24", "12.3%", "3.5%", "4.0%", "1.0%"],
  ["anthropic-ai", "9.8%", "11.1%", "15.6%", "12.5%", "23", "11.8%", "3.4%", "3.8%", "1.0%"],
  ["Google-Extended", "9.8%", "11.1%", "15.6%", "12.5%", "23", "11.8%", "3.6%", "4.1%", "1.1%"],
  ["Applebot-Extended", "9.8%", "11.1%", "15.6%", "12.5%", "23", "11.8%", "3.3%", "3.8%", "1.0%"],
  ["OAI-SearchBot", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.3%", "0.2%", "0.0%"],
  ["ChatGPT-User", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.4%", "0.3%", "0.1%"],
  ["Claude-SearchBot", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.3%", "0.2%", "0.0%"],
  ["PerplexityBot", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.3%", "0.3%", "0.1%"],
  ["Googlebot", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.1%", "0.1%", "0.0%"],
  ["Bingbot", "0.0%", "0.0%", "0.0%", "0.0%", "0", "0.0%", "0.1%", "0.1%", "0.0%"],
];
const BOT_HEAD = {
  ja: ["ボット", "香港", "台湾", "韓国", "マレーシア", "4つの計（件数）", "4つの計", "米国", "それ以外の海外", "日本"],
  en: ["Bot", "Hong Kong", "Taiwan", "South Korea", "Malaysia", "Four markets (sites)", "Four markets", "US", "Other overseas", "Japan"],
  "zh-TW": ["機器人", "香港", "台灣", "韓國", "馬來西亞", "四地合計（網站數）", "四地合計", "美國", "其他海外", "日本"],
  ko: ["봇", "홍콩", "대만", "한국", "말레이시아", "4개 합계(사이트 수)", "4개 합계", "미국", "그 외 해외", "일본"],
};

// [group key, sites, HTTP 202 (sites), llms.txt, JSON-LD, all 6, six-item average, 0 items]
const WPSPLIT = [
  ["hkWP", "43", "0", "25.6%", "95.3%", "23.3%", "4.91", "0.0%"],
  ["hkNon", "36", "14", "16.7%", "33.3%", "11.1%", "1.86", "52.8%"],
  ["twNon", "33", "1", "24.2%", "48.5%", "9.1%", "2.76", "21.2%"],
  ["myWP", "36", "0", "41.7%", "94.4%", "33.3%", "4.94", "0.0%"],
  ["myNon", "44", "2", "9.1%", "15.9%", "6.8%", "1.02", "79.5%"],
  ["a4WP", "126", "0", "33.3%", "92.9%", "29.4%", "4.94", "0.0%"],
  ["a4Non", "129", "18", "16.3%", "31.8%", "8.5%", "1.86", "49.6%"],
  ["sgWP", "521", "0", "46.3%", "95.6%", "39.3%", "5.15", "0.0%"],
  ["usWP", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["usNon", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["restWP", "9,955", "0", "33.1%", "92.4%", "28.0%", "4.87", "0.1%"],
  ["restNon", "3,142", "1,459", "5.2%", "8.1%", "2.3%", "0.56", "81.1%"],
  ["jpWP", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
];
const WP_LABEL = {
  ja: { hkWP: "香港：WordPress", hkNon: "香港：WordPress 以外", twNon: "台湾：WordPress 以外", myWP: "マレーシア：WordPress", myNon: "マレーシア：WordPress 以外", a4WP: "4つの計：WordPress", a4Non: "4つの計：WordPress 以外", sgWP: "シンガポール：WordPress", usWP: "米国：WordPress", usNon: "米国：WordPress 以外", restWP: "それ以外の海外：WordPress", restNon: "それ以外の海外：WordPress 以外", jpWP: "日本：WordPress" },
  en: { hkWP: "Hong Kong: WordPress", hkNon: "Hong Kong: not WordPress", twNon: "Taiwan: not WordPress", myWP: "Malaysia: WordPress", myNon: "Malaysia: not WordPress", a4WP: "Four markets: WordPress", a4Non: "Four markets: not WordPress", sgWP: "Singapore: WordPress", usWP: "US: WordPress", usNon: "US: not WordPress", restWP: "Other overseas: WordPress", restNon: "Other overseas: not WordPress", jpWP: "Japan: WordPress" },
  "zh-TW": { hkWP: "香港：WordPress", hkNon: "香港：非 WordPress", twNon: "台灣：非 WordPress", myWP: "馬來西亞：WordPress", myNon: "馬來西亞：非 WordPress", a4WP: "四地合計：WordPress", a4Non: "四地合計：非 WordPress", sgWP: "新加坡：WordPress", usWP: "美國：WordPress", usNon: "美國：非 WordPress", restWP: "其他海外：WordPress", restNon: "其他海外：非 WordPress", jpWP: "日本：WordPress" },
  ko: { hkWP: "홍콩: WordPress", hkNon: "홍콩: WordPress 외", twNon: "대만: WordPress 외", myWP: "말레이시아: WordPress", myNon: "말레이시아: WordPress 외", a4WP: "4개 합계: WordPress", a4Non: "4개 합계: WordPress 외", sgWP: "싱가포르: WordPress", usWP: "미국: WordPress", usNon: "미국: WordPress 외", restWP: "그 외 해외: WordPress", restNon: "그 외 해외: WordPress 외", jpWP: "일본: WordPress" },
};
const WP_HEAD = {
  ja: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
  en: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "Six-item average", "No items"],
  "zh-TW": ["分組", "網站數", "HTTP 202（網站數）", "llms.txt", "JSON-LD", "6 項全部符合", "6 項指標平均", "0 項"],
  ko: ["구분", "사이트 수", "HTTP 202(사이트 수)", "llms.txt", "JSON-LD", "6개 항목 모두", "6개 항목 평균", "0개 항목"],
};

// [group key, sites, llms.txt, JSON-LD, all 6, six-item average, 0 items]  non-WordPress sites answering status 200
const NONWP200 = [
  ["tw", "32", "25.0%", "50.0%", "9.4%", "2.84", "18.8%"],
  ["my", "42", "9.5%", "16.7%", "7.1%", "1.07", "78.6%"],
  ["a4", "111", "18.9%", "36.9%", "9.9%", "2.16", "41.4%"],
  ["sg", "73", "11.0%", "27.4%", "4.1%", "1.49", "61.6%"],
  ["us", "468", "6.2%", "7.9%", "1.5%", "0.65", "71.2%"],
  ["rest", "1,683", "9.6%", "15.1%", "4.3%", "1.02", "67.3%"],
];
const NW_LABEL = {
  ja: { tw: "台湾", my: "マレーシア", a4: "4つの計", sg: "シンガポール", us: "米国", rest: "それ以外の海外" },
  en: { tw: "Taiwan", my: "Malaysia", a4: "Four markets", sg: "Singapore", us: "US", rest: "Other overseas" },
  "zh-TW": { tw: "台灣", my: "馬來西亞", a4: "四地合計", sg: "新加坡", us: "美國", rest: "其他海外" },
  ko: { tw: "대만", my: "말레이시아", a4: "4개 합계", sg: "싱가포르", us: "미국", rest: "그 외 해외" },
};
const NW_HEAD = {
  ja: ["国・地域", "件数", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
  en: ["Market", "Sites", "llms.txt", "JSON-LD", "All 6 items", "Six-item average", "No items"],
  "zh-TW": ["市場", "網站數", "llms.txt", "JSON-LD", "6 項全部符合", "6 項指標平均", "0 項"],
  ko: ["국가·지역", "사이트 수", "llms.txt", "JSON-LD", "6개 항목 모두", "6개 항목 평균", "0개 항목"],
};

// [type, HK, TW, KR, MY, four markets, Singapore, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "59.5%", "60.0%", "50.0%", "50.0%", "55.3%", "71.5%", "65.7%", "63.0%"],
  ["Organization", "58.2%", "55.0%", "50.0%", "45.0%", "52.2%", "69.3%", "55.4%", "54.4%"],
  ["WebPage", "54.4%", "51.7%", "36.1%", "42.5%", "47.5%", "61.6%", "59.3%", "34.4%"],
  ["ImageObject", "53.2%", "46.7%", "33.3%", "43.8%", "45.9%", "60.2%", "54.5%", "38.3%"],
  ["SearchAction", "50.6%", "41.7%", "33.3%", "42.5%", "43.5%", "59.3%", "56.8%", "28.9%"],
  ["PostalAddress", "22.8%", "33.3%", "25.0%", "33.8%", "29.0%", "40.7%", "24.3%", "16.4%"],
  ["BreadcrumbList", "36.7%", "28.3%", "27.8%", "20.0%", "28.2%", "41.7%", "44.5%", "43.4%"],
  ["Person", "13.9%", "25.0%", "22.2%", "15.0%", "18.0%", "20.9%", "15.6%", "10.2%"],
  ["ProfessionalService", "13.9%", "20.0%", "11.1%", "21.2%", "17.3%", "11.2%", "10.1%", "5.6%"],
  ["ContactPoint", "11.4%", "16.7%", "19.4%", "16.2%", "15.3%", "29.2%", "12.5%", "6.5%"],
  ["FAQPage", "10.1%", "16.7%", "8.3%", "13.8%", "12.5%", "15.0%", "6.2%", "3.9%"],
  ["LocalBusiness", "6.3%", "15.0%", "8.3%", "17.5%", "12.2%", "13.9%", "12.2%", "5.4%"],
  ["Service", "3.8%", "13.3%", "8.3%", "13.8%", "9.8%", "11.4%", "6.6%", "3.5%"],
  ["Article", "8.9%", "18.3%", "5.6%", "5.0%", "9.4%", "10.0%", "8.0%", "2.5%"],
];
const TYPE_HEAD = {
  ja: ["@type", "香港", "台湾", "韓国", "マレーシア", "4つの計", "シンガポール", "米国", "日本"],
  en: ["@type", "Hong Kong", "Taiwan", "South Korea", "Malaysia", "Four markets", "Singapore", "US", "Japan"],
  "zh-TW": ["@type", "香港", "台灣", "韓國", "馬來西亞", "四地合計", "新加坡", "美國", "日本"],
  ko: ["@type", "홍콩", "대만", "한국", "말레이시아", "4개 합계", "싱가포르", "미국", "일본"],
};

const pick = (rows, labels) => rows.map(([key, ...v]) => [labels[key], ...v]);

export default {
  slug: "research-asia-hk-tw-kr-my-web-agencies-ai-search-2026",
  targetQueries: [
    "香港 台湾 韓国 マレーシア Web制作会社 AI検索 調査",
    "アジア Web制作会社 AIクローラー ブロック 割合",
    "Hong Kong Taiwan web design agencies AI search readiness survey",
    "AI crawler blocking Asia web agencies GPTBot 2026",
    "香港 台灣 網頁設計公司 AI 搜尋 llms.txt 調查",
    "한국 웹 에이전시 AI 검색 llms.txt GPTBot 차단 조사",
  ],
  related: ["research-sg-web-agencies-ai-search-2026", "research-ai-crawler-blocking-2026", "research-japan-vs-overseas-2026", "research-us-web-agencies-ai-search-2026", "research-llms-txt-adoption-2026", "llms-txt"],
  locales: {
    ja: {
      title: "香港・台湾・韓国・マレーシアの制作会社255社のAI検索対応【2026】 | Nurevo",
      description: "香港・台湾・韓国・マレーシアのWeb制作会社の自社サイト255件を調査。robots.txt でAIボットをブロックしていたのは13.3%で米国（4.3%）の約3倍、23か国中1・2・3・6位でした。",
      h1: "香港・台湾・韓国・マレーシアのWeb制作会社の自社サイト255件に見るAI検索への対応（2026年11月）",
      lead: "香港（79件）・台湾（60件）・韓国（36件）・マレーシア（80件）のWeb制作会社の自社サイト計255件のトップページ・robots.txt・llms.txt を調べました。robots.txt でAIボットをブロックしていたのは、robots.txt があるサイトの13.3%（195件中26件）で、米国（4.3%）の約3倍でした。robots.txt があるサイトが30件以上ある23か国・地域の中で、マレーシア（16.7%）・韓国（15.6%）・台湾（13.0%）が1〜3位、香港（9.8%）が6位です。一方、ブロックしていたのはすべて学習用とされるボットで、ChatGPT や Perplexity の検索・質問時に使われるボットをブロックしていたサイトはありませんでした。llms.txt は24.7%で、米国（23.1%）と差はありませんでした。",
      intro: [
        "公開：2026年12月12日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、4つの国・地域はどれも到達100件未満のため、1本にまとめました。同じアジアの[シンガポール](/ja/guide/research-sg-web-agencies-ai-search-2026)は別のレポートです。AIクローラーのブロックの全体像は[こちら](/ja/guide/research-ai-crawler-blocking-2026)、日本と海外の比較は[こちら](/ja/guide/research-japan-vs-overseas-2026)です。英語・繁体字中国語・韓国語の版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "香港・台湾・韓国・マレーシアのWeb制作会社の自社サイトで robots.txt があるもの195件のうち、AIボットのどれかをブロックしていたのは13.3%（26件）で、米国（4.3%）・4つ以外の海外（5.0%）・シンガポール（5.7%）・日本（1.3%）より高い割合でした（フィッシャーの正確検定、いずれも p≤0.001）。23か国・地域の中で、マレーシア16.7%・韓国15.6%・台湾13.0%が1〜3位、香港9.8%が6位です。",
            "ブロックしていた26件のうち23件（88.5%）は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended のちょうど同じ7種をブロックしていました（4つ以外の海外は66.8%、p=0.019）。GPTBot をブロックしていた25件はすべて OAI-SearchBot を許可しており、OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot をブロックしていたサイトは195件中0件でした。",
            "llms.txt は24.7%（255件中63件）で、米国（23.1%、p=0.55）・4つ以外の海外（26.4%、p=0.54）と差がなく、シンガポール（38.8%）より低く、日本（13.4%）より高い値でした（いずれも p<0.001）。WordPress は49.4%で米国（74.5%）より低い割合でしたが（p<0.001）、WordPress 以外のサイトでも、ステータス200のもの111件の llms.txt は18.9%・JSON-LD は36.9%で、4つ以外の海外の WordPress 以外（9.6%・15.1%）より高い値でした（p=0.002・p<0.001）。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国・地域が香港（96件）・台湾（84件）・韓国（56件）・マレーシア（85件）となっている計321件のうち、トップページに到達できた255件（香港79・台湾60・韓国36・マレーシア80）です。一般企業のサイト全体ではありません。比較には同じ調査のシンガポール（641件）・米国（4,472件）・日本（2,486件）・4つ以外の海外（13,097件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：トップページがステータス202を返したのは18件（7.1%）で、うち14件が香港（香港の到達件数の17.7%、米国15.0%と差なし p=0.50）でした。18件はすべて WordPress 以外で、JSON-LD・llms.txt はありませんでした。ボット対策などで中身を返していない可能性があります。",
            "統計：差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。各国・地域の件数は小さく（韓国は36件）、差が実際にあっても検定で「差なし」になりやすい点に注意してください。30件未満の区分（韓国の WordPress 20件・WordPress 以外16件、台湾の WordPress 27件など）は表に載せていません。",
          ],
        },
        {
          heading: "結果：4つの国・地域とシンガポール・米国・日本の比較",
          paragraphs: [
            "4つを合わせると、llms.txt（24.7%）・6項目すべて（18.8%）は米国（23.1%・18.9%、p=0.55・0.97）とほぼ同じでした。JSON-LD（62.0%）は米国（69.0%、p=0.019）・4つ以外の海外（72.2%、p<0.001）より低く、FAQPage（12.5%）は米国（6.2%、p<0.001）より高い割合でした。台湾の FAQPage（16.7%）は、到達30件以上の25か国・地域で最も高い値です（米国との差 p=0.001）。",
            "国・地域ごとには、台湾が llms.txt 30.0%と4つの中で最も高く、マレーシアは JSON-LD 51.2%・0項目43.8%と、WordPress 以外のサイトの多さが表れていました。香港は llms-full.txt が5.1%（4件）で、25か国・地域の中でポルトガル（10.9%）に次いで高い割合ですが、件数は小さい数です。",
          ],
          table: compareTable("ja", "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」「Sitemap の行」の分母は robots.txt があるサイト（香港61件・台湾54件・韓国32件・マレーシア48件・4つの計195件・シンガポール546件・米国3,404件・日本2,281件・それ以外の海外10,275件）。2026年11月12日集計。"),
        },
        {
          heading: "AIボットのブロック：23か国・地域中1・2・3・6位",
          paragraphs: [
            "robots.txt があるサイトが30件以上ある23か国・地域のブロック率は、マレーシア16.7%（48件中8件）・韓国15.6%（32件中5件）・台湾13.0%（54件中7件）が上位3つで、4位アルゼンチン12.5%・5位コロンビア10.2%に続いて香港9.8%（61件中6件）が6位でした。米国（4.3%）と比べると、マレーシア（p=0.001）・台湾（p=0.009）・韓国（p=0.012）は統計的に高く、香港は p=0.050 でした。",
            "ボット別には、Bytespider（13.8%）・GPTBot（12.8%）・CCBot（12.8%）・ClaudeBot（12.3%）など学習用とされるボットが11〜14%で並び、検索・質問時に使われる4種（OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot）は0件でした。robots.txt でAIボットの名前を挙げていたのは20.5%（40件）で米国（8.8%）より高く（p<0.001）、そのうち12件はどのボットもブロックしていませんでした。",
          ],
          table: {
            head: BOT_HEAD.ja,
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（香港61件・台湾54件・韓国32件・マレーシア48件・4つの計195件・米国3,404件・それ以外の海外10,275件・日本2,281件）。トップページ（/）に対する判定。各国・地域の件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "ブロックしていた26件の内訳は、マレーシア8件・台湾7件・香港6件・韓国5件でした。",
            "26件のうち23件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended のちょうど同じ7種をブロックしていました。香港6件・韓国5件はすべてこの組み合わせです。残りは、台湾の1件が GPTBot・ClaudeBot・CCBot・Bytespider の4種、マレーシアの1件が GPTBot だけ、もう1件が CCBot と Bytespider でした。",
            "GPTBot をブロックしていた25件は、すべて OAI-SearchBot をブロックしていませんでした。Googlebot・Bingbot をブロックしていたサイトもありませんでした。",
            "ブロックしていた26件のうち WordPress は11件、llms.txt があったのは5件でした。WordPress のサイトでのブロック率は8.7%（126件中11件）、WordPress 以外では21.7%（69件中15件）です。",
          ],
        },
        {
          heading: "WordPress かどうかで二つに分かれる",
          paragraphs: [
            "4つの国・地域の WordPress のサイト126件は、llms.txt 33.3%・JSON-LD 92.9%・6項目の平均4.94で、米国（30.1%・91.4%、p=0.44・0.57）・4つ以外の海外（33.1%、p=0.96）の WordPress サイトと差がありませんでした。シンガポールの WordPress サイト（46.3%）よりは llms.txt が低い値です（p=0.009）。WordPress のサイトでSEOプラグインが分かったのは Yoast SEO 59件（llms.txt 37.3%）・Rank Math 39件（38.5%）で、AIOSEO 8件・SEOPress 2件・検出なし18件は30件未満のため割合を載せていません。",
            "WordPress 以外の129件は平均1.86で、49.6%が6項目に1つも当てはまりませんでした。0項目の64件はすべて WordPress 以外で、うち18件は HTTP 202 を返したページです。",
          ],
          table: {
            head: WP_HEAD.ja,
            rows: pick(WPSPLIT, WP_LABEL.ja),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。30件未満の区分（韓国の WordPress・WordPress 以外、台湾の WordPress）は載せていません。",
          },
        },
        {
          heading: "WordPress 以外のサイトの比較（ステータス200のみ）",
          paragraphs: [
            "202のページを除いて WordPress 以外のサイトどうしを比べると、4つの国・地域（111件）は llms.txt 18.9%・JSON-LD 36.9%・0項目41.4%で、4つ以外の海外（9.6%・15.1%・67.3%）より項目を満たすサイトが多くありました（p=0.002・p<0.001・p<0.001）。台湾（32件）は JSON-LD 50.0%・0項目18.8%と、マレーシア（42件、16.7%・78.6%）との違いが目立ちました。香港の WordPress 以外でステータス200のものは22件のため載せていません。",
          ],
          table: {
            head: NW_HEAD.ja,
            rows: pick(NONWP200, NW_LABEL.ja),
            caption: "WordPress 以外で、トップページがステータス200を返したサイト。",
          },
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、WebSite・Organization・WebPage・ImageObject・SearchAction が多く、どれも米国・シンガポールより低い値でした。これらは WordPress のSEOプラグインがよく出す型で、WordPress の割合の低さが表れています。一方、ProfessionalService（17.3%）・FAQPage（12.5%）は米国（10.1%・6.2%）より高い割合でした。台湾は Person（25.0%）・Article（18.3%）が4つの中で高めでした。JSON-LD があった158件のうち、JSON として読み込めないブロックがあったのは3件（1.9%）です。",
          ],
          table: {
            head: TYPE_HEAD.ja,
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。",
          },
        },
        {
          heading: "llms.txt の中身と、5項目のサイトに欠けていたもの",
          list: [
            "llms.txt があった63件（香港17・台湾18・韓国9・マレーシア19）の行数の中央値は57行でした。llms-full.txt があったのは6件（香港4・台湾1・マレーシア1）です。",
            "6項目のうち5項目を満たしたサイトは78件で、そのうち68件は欠けていた1項目が llms.txt でした。",
          ],
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "香港・台湾・韓国・マレーシアのWeb制作会社の自社サイトのうち、robots.txt でAIボットをブロックしていたのは13.3%で、米国（4.3%）の約3倍だった（Nurevo AEO 調査、2026年11月、robots.txt があるサイト195件）。",
            "Web制作会社の自社サイトでAIボットをブロックする割合は、比べた23か国・地域の中でマレーシア（16.7%）・韓国（15.6%）・台湾（13.0%）が上位3つだった（Nurevo AEO 調査、2026年11月）。",
            "香港・台湾・韓国・マレーシアのWeb制作会社サイトで GPTBot をブロックしていた25件は、すべて検索用の OAI-SearchBot を許可していた（Nurevo AEO 調査、2026年11月）。",
            "香港・台湾・韓国・マレーシアのWeb制作会社の自社サイトの24.7%に llms.txt があった（米国23.1%、シンガポール38.8%、日本13.4%）（Nurevo AEO 調査、2026年11月、255件）。",
            "台湾のWeb制作会社の自社サイトの16.7%がトップページに FAQPage の構造化データを入れており、到達30件以上の25か国・地域で最も高い割合だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国・地域は当社の収集リストの記載によるもので、各地の制作会社全体を代表する標本ではありません。到達件数はどれも100件未満と小さく（韓国は36件）、ボット別などの件数はさらに小さい数です。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（66件、収集リストの20.6%）は除いています。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "4つの国・地域を合わせた数字は、件数の多い香港・マレーシアの影響を強く受けます。国・地域ごとの数字とあわせて見てください。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。4つの国・地域の制作会社サイトは、llms.txt では米国と同じ水準でしたが、学習用のAIボットをブロックする割合は米国の約3倍でした。ブロックしていたサイトの9割近くが同じ7種の組み合わせで、検索・質問時に使われるボットはどれもブロックしていなかったことから、「学習には使わせないが、検索では見つけてもらう」という考え方の設定が、共通のテンプレートやプラグイン・ホスティングの設定などを通じて広まっている可能性がありますが、確かめてはいません。WordPress 以外のサイトの割合が高い一方で、そうしたサイトでも JSON-LD や llms.txt を入れている割合が他の海外より高かった点も特徴です。どのボットをブロックするかは各サイトの判断です。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
          ],
        },
        {
          heading: "自社や顧客のサイトを確かめる",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、llms.txt・構造化データ・AIクローラーの許可状況を1分ほどで確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt を出し、会社の事実を構造化データに加えられます。顧客のサイトにまとめて入れたい制作会社は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "香港・台湾・韓国・マレーシアではAIクローラーをブロックする制作会社が多いですか？", a: "この調査では、robots.txt があるサイトの13.3%（195件中26件）がAIボットのどれかをブロックしており、米国（4.3%）の約3倍でした。23か国・地域の中でマレーシア・韓国・台湾が1〜3位、香港が6位です（2026年11月、制作会社の自社サイト）。" },
        { q: "ChatGPT の検索に使われるボットもブロックされていますか？", a: "いいえ。GPTBot をブロックしていた25件はすべて OAI-SearchBot を許可しており、OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot をブロックしていたサイトは195件中0件でした。" },
        { q: "llms.txt の導入率はどのくらいですか？", a: "4つを合わせて24.7%（255件中63件）で、米国（23.1%）と差はありませんでした。台湾30.0%・韓国25.0%・マレーシア23.8%・香港21.5%です。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "自社サイトのAI対応を確かめる",
        body: "無料チェックで llms.txt・構造化データ・AIクローラーの許可を確かめられます。AIの回答への掲載を保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナープログラム", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。WordPress は WordPress Foundation の商標です。SEOプラグイン名は各社の商標です。個別の会社名・ドメインは公開していません。",
    },
    en: {
      title: "AI Search Readiness: 255 Agency Sites in HK, Taiwan, Korea, Malaysia | Nurevo",
      description: "255 web agency sites in Hong Kong, Taiwan, South Korea and Malaysia: 13.3% block an AI bot in robots.txt, about 3x the US (4.3%). Malaysia, Korea and Taiwan rank 1–3.",
      h1: "AI search readiness of web design agencies in Hong Kong, Taiwan, South Korea and Malaysia: 255 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 255 web design agencies' own websites in Hong Kong (79), Taiwan (60), South Korea (36) and Malaysia (80). 13.3% of those with a robots.txt (26 of 195) blocked an AI bot — about three times the US rate (4.3%). Among the 23 countries and territories with 30+ robots.txt files in our survey, Malaysia (16.7%), South Korea (15.6%) and Taiwan (13.0%) rank first to third, and Hong Kong (9.8%) sixth. Every block targeted bots described as training crawlers; no site blocked the bots ChatGPT or Perplexity use for search and user requests. 24.7% had an llms.txt, no different from the US (23.1%).",
      intro: [
        "Published 12 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports; each of the four markets has fewer than 100 reachable sites, so we cover them together. [Singapore](/guide/research-sg-web-agencies-ai-search-2026) has its own report. For AI crawler blocking across all countries see [this report](/guide/research-ai-crawler-blocking-2026), and for Japan against other countries [this one](/guide/research-japan-vs-overseas-2026). Japanese, Traditional Chinese and Korean versions are also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Of 195 web agency websites with a robots.txt in Hong Kong, Taiwan, South Korea and Malaysia, 13.3% (26) blocked at least one AI bot — more than the US (4.3%), other overseas agencies (5.0%), Singapore (5.7%) and Japan (1.3%) (Fisher's exact test, all p≤0.001). Of 23 countries and territories, Malaysia (16.7%), South Korea (15.6%) and Taiwan (13.0%) rank 1st to 3rd and Hong Kong (9.8%) 6th.",
            "23 of the 26 blocking sites (88.5%) blocked exactly the same seven bots: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended (other overseas: 66.8%, p=0.019). All 25 sites blocking GPTBot left OAI-SearchBot unblocked, and none of the 195 blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot.",
            "24.7% (63 of 255) had an llms.txt — no different from the US (23.1%, p=0.55) or other overseas agencies (26.4%, p=0.54), below Singapore (38.8%) and above Japan (13.4%) (both p<0.001). Only 49.4% ran WordPress (US 74.5%, p<0.001), but the 111 non-WordPress sites answering status 200 had llms.txt 18.9% and JSON-LD 36.9%, higher than non-WordPress sites elsewhere overseas (9.6% and 15.1%; p=0.002 and p<0.001).",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the 321 agency sites listed in our collection list as Hong Kong (96), Taiwan (84), South Korea (56) or Malaysia (85), 255 home pages could be reached (Hong Kong 79, Taiwan 60, South Korea 36, Malaysia 80). This is not a sample of all business websites. For comparison we use the same survey's Singapore (641), the US (4,472), Japan (2,486) and all other overseas sites (13,097).",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: 18 home pages (7.1%) answered with status 202, 14 of them in Hong Kong (17.7% of Hong Kong's reached sites; US 15.0%, p=0.50). All 18 were non-WordPress with no JSON-LD or llms.txt; they may be bot-protection pages rather than the real content.",
            "Statistics: differences were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. Each market is small (South Korea: 36 sites), so real differences may not reach significance. Groups under 30 sites (South Korea's 20 WordPress and 16 non-WordPress sites, Taiwan's 27 WordPress sites and others) are not shown in the tables.",
          ],
        },
        {
          heading: "Results: the four markets compared with Singapore, the US and Japan",
          paragraphs: [
            "Taken together, the four markets matched the US on llms.txt (24.7% vs 23.1%, p=0.55) and all six items (18.8% vs 18.9%, p=0.97). JSON-LD (62.0%) was lower than the US (69.0%, p=0.019) and other overseas agencies (72.2%, p<0.001), while FAQPage (12.5%) was higher than the US (6.2%, p<0.001). Taiwan's FAQPage share (16.7%) is the highest of the 25 countries and territories with 30+ reached sites (vs US p=0.001).",
            "By market, Taiwan was ahead on llms.txt (30.0%) with few zero-item sites (11.7%), while Malaysia's lower JSON-LD (51.2%) and many zero-item sites (43.8%) reflect its many non-WordPress sites. Hong Kong had llms-full.txt on 5.1% of sites (4), the second-highest share of the 25 after Portugal (10.9%), though the count is small.",
          ],
          table: compareTable("en", "Web design agencies' own websites whose home page could be reached. The base for \"blocks\", \"names an AI bot\" and \"Sitemap line\" is sites with a robots.txt (Hong Kong 61, Taiwan 54, South Korea 32, Malaysia 48, four markets 195, Singapore 546, US 3,404, Japan 2,281, other overseas 10,275). Aggregated 12 November 2026."),
        },
        {
          heading: "AI bot blocking: 1st, 2nd, 3rd and 6th of 23",
          paragraphs: [
            "Among the 23 countries and territories with 30+ sites with a robots.txt, the highest blocking rates were Malaysia 16.7% (8 of 48), South Korea 15.6% (5 of 32) and Taiwan 13.0% (7 of 54), followed by Argentina (12.5%), Colombia (10.2%) and Hong Kong 9.8% (6 of 61). Against the US (4.3%), Malaysia (p=0.001), Taiwan (p=0.009) and South Korea (p=0.012) were significantly higher; Hong Kong's p-value was 0.050.",
            "By bot, training crawlers such as Bytespider (13.8%), GPTBot (12.8%), CCBot (12.8%) and ClaudeBot (12.3%) were all blocked on 11–14% of sites, while the four bots used for search and user requests (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot) were blocked on none. 20.5% (40) named an AI bot in robots.txt, more than the US (8.8%, p<0.001); 12 of these blocked no bot at all.",
          ],
          table: {
            head: BOT_HEAD.en,
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Hong Kong 61, Taiwan 54, South Korea 32, Malaysia 48, four markets 195, US 3,404, other overseas 10,275, Japan 2,281). Judged for the home page (/). Counts per market are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "The 26 blocking sites: Malaysia 8, Taiwan 7, Hong Kong 6, South Korea 5.",
            "23 of the 26 blocked exactly the same seven bots: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended. All 6 in Hong Kong and all 5 in South Korea used this set. Of the rest, one Taiwanese site blocked GPTBot, ClaudeBot, CCBot and Bytespider; one Malaysian site blocked GPTBot only, and another CCBot and Bytespider.",
            "All 25 sites blocking GPTBot left OAI-SearchBot unblocked. No site blocked Googlebot or Bingbot.",
            "11 of the 26 run WordPress, and 5 had an llms.txt. The blocking rate was 8.7% on WordPress sites (11 of 126) and 21.7% on others (15 of 69).",
          ],
        },
        {
          heading: "WordPress or not: two different pictures",
          paragraphs: [
            "The 126 WordPress sites in the four markets had llms.txt 33.3%, JSON-LD 92.9% and a six-item average of 4.94 — no different from WordPress agency sites in the US (30.1%, 91.4%; p=0.44, 0.57) or elsewhere overseas (33.1%, p=0.96), though below Singapore's WordPress sites on llms.txt (46.3%, p=0.009). Detected SEO plugins were Yoast SEO on 59 sites (llms.txt 37.3%) and Rank Math on 39 (38.5%); AIOSEO (8), SEOPress (2) and none detected (18) are under 30 and not shown as shares.",
            "The 129 non-WordPress sites averaged 1.86, and 49.6% met none of the six items. All 64 zero-item sites were non-WordPress, 18 of them pages answering HTTP 202.",
          ],
          table: {
            head: WP_HEAD.en,
            rows: pick(WPSPLIT, WP_LABEL.en),
            caption: "Reached sites split by WordPress. Groups under 30 (South Korea WordPress and non-WordPress, Taiwan WordPress) are not shown.",
          },
        },
        {
          heading: "Non-WordPress sites compared (status 200 only)",
          paragraphs: [
            "Excluding 202 pages and comparing non-WordPress sites only, the four markets (111 sites) had llms.txt 18.9%, JSON-LD 36.9% and zero items 41.4% — more sites meeting the items than elsewhere overseas (9.6%, 15.1%, 67.3%; p=0.002, p<0.001, p<0.001). Taiwan (32) at JSON-LD 50.0% and zero items 18.8% stood apart from Malaysia (42; 16.7% and 78.6%). Hong Kong has 22 such sites and is not shown.",
          ],
          table: {
            head: NW_HEAD.en,
            rows: pick(NONWP200, NW_LABEL.en),
            caption: "Non-WordPress sites whose home page answered status 200.",
          },
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common types in home page JSON-LD were WebSite, Organization, WebPage, ImageObject and SearchAction, all below the US and Singapore. These are types WordPress SEO plugins typically output, so the lower WordPress share shows here. ProfessionalService (17.3%) and FAQPage (12.5%) were more common than in the US (10.1%, 6.2%). Taiwan was highest of the four on Person (25.0%) and Article (18.3%). Of the 158 sites with JSON-LD, 3 (1.9%) had a block that does not parse as JSON.",
          ],
          table: {
            head: TYPE_HEAD.en,
            rows: TYPES,
            caption: "Share of reached sites whose home page JSON-LD contains the type (nested types included).",
          },
        },
        {
          heading: "llms.txt contents, and what five-item sites were missing",
          list: [
            "The 63 llms.txt files (Hong Kong 17, Taiwan 18, South Korea 9, Malaysia 19) had a median of 57 lines. 6 sites had an llms-full.txt (Hong Kong 4, Taiwan 1, Malaysia 1).",
            "78 sites met five of the six items; for 68 of them the missing item was llms.txt.",
          ],
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "13.3% of web design agency websites in Hong Kong, Taiwan, South Korea and Malaysia blocked an AI bot in robots.txt, about three times the US rate of 4.3% (Nurevo AEO survey, November 2026, 195 sites with a robots.txt).",
            "Among 23 countries and territories, web design agency websites in Malaysia (16.7%), South Korea (15.6%) and Taiwan (13.0%) were the most likely to block AI bots in robots.txt (Nurevo AEO survey, November 2026).",
            "All 25 agency websites in Hong Kong, Taiwan, South Korea and Malaysia that blocked GPTBot still allowed OpenAI's search crawler, OAI-SearchBot (Nurevo AEO survey, November 2026).",
            "24.7% of web design agency websites in Hong Kong, Taiwan, South Korea and Malaysia had an llms.txt (US 23.1%, Singapore 38.8%, Japan 13.4%) (Nurevo AEO survey, November 2026, 255 sites).",
            "16.7% of Taiwanese web design agency websites had FAQPage structured data on the home page, the highest share of 25 countries and territories (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not businesses in general. Markets come from our collection list and are not representative samples of all agencies there. Every market has under 100 reached sites (South Korea 36), and per-bot counts are smaller still.",
            "Only the home page was checked. robots.txt is judged for the home page (/); blocks on some directories only, and blocks by firewalls or CDNs, are not counted. For llms.txt we checked only whether it exists, not its quality.",
            "One fetch per site; the 66 sites that could not be reached (20.6% of the list) are excluded. Content and structured data added by JavaScript are not counted, so non-WordPress sites may be under-measured.",
            "Combined figures for the four markets are weighted towards the larger groups, Hong Kong and Malaysia. Read them together with the per-market figures.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our interpretation. Agencies in these four markets were level with the US on llms.txt but about three times as likely to block training-oriented AI bots. Nearly nine in ten blocking sites used the same seven-bot set, and none blocked the bots used for search and user requests. That suggests a \"no training, but still findable in AI search\" configuration spreading through shared templates, plugins or hosting settings, though we have not verified this. Another feature is that non-WordPress sites here added JSON-LD and llms.txt more often than non-WordPress sites elsewhere. Which bots to block is each site owner's decision, and meeting all of these items does not guarantee appearing in AI answers.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and adds company facts to structured data. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Do agencies in Hong Kong, Taiwan, South Korea and Malaysia block AI crawlers more often?", a: "In this survey, 13.3% of agency websites with a robots.txt (26 of 195) blocked at least one AI bot, about three times the US rate (4.3%). Among 23 countries and territories, Malaysia, South Korea and Taiwan ranked 1st to 3rd and Hong Kong 6th (November 2026, agencies' own websites)." },
        { q: "Are ChatGPT's search crawlers blocked too?", a: "No. All 25 sites blocking GPTBot allowed OAI-SearchBot, and none of the 195 blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot." },
        { q: "How common is llms.txt in these markets?", a: "24.7% of the 255 sites (63) had one, no different from the US (23.1%): Taiwan 30.0%, South Korea 25.0%, Malaysia 23.8% and Hong Kong 21.5%." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's AI readiness",
        body: "The free check shows your llms.txt, structured data and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). WordPress is a trademark of the WordPress Foundation. SEO plugin names are trademarks of their owners. Individual companies and domains are not published.",
    },
    "zh-TW": {
      title: "香港、台灣、韓國、馬來西亞 255 家網頁設計公司的 AI 搜尋準備度 | Nurevo",
      description: "調查香港、台灣、韓國、馬來西亞 255 家網頁設計公司官網：13.3% 在 robots.txt 封鎖 AI 機器人，約為美國（4.3%）的 3 倍；馬來西亞、韓國、台灣居 23 國前三。",
      h1: "香港、台灣、韓國、馬來西亞網頁設計公司官網 255 個的 AI 搜尋準備度（2026 年 11 月）",
      lead: "我們檢查了香港（79 個）、台灣（60 個）、韓國（36 個）、馬來西亞（80 個）共 255 個網頁設計公司官網的首頁、robots.txt 與 llms.txt。在有 robots.txt 的網站中，有 13.3%（195 個中 26 個）封鎖了 AI 機器人，約為美國（4.3%）的 3 倍。在有 30 個以上 robots.txt 的 23 個國家與地區中，馬來西亞（16.7%）、韓國（15.6%）、台灣（13.0%）排名第 1 至第 3，香港（9.8%）排名第 6。不過被封鎖的全是一般認為用於訓練的機器人，沒有任何網站封鎖 ChatGPT 或 Perplexity 用於搜尋與使用者提問的機器人。llms.txt 的設置比例為 24.7%，與美國（23.1%）沒有差異。",
      intro: [
        "發布：2026 年 12 月 12 日。資料：2026 年 11 月 12 日彙整。調查與撰寫：Nurevo AEO（Bestie.合同会社，日本）。Nurevo 提供 AI 搜尋最佳化（AEO）工具與 WordPress 外掛，因此與本主題有利害關係。本文是我們的國別報告之一；這四個市場可連線的網站都不到 100 個，因此合併為一篇。[新加坡](/guide/research-sg-web-agencies-ai-search-2026)另有報告（英文）。各國 AI 爬蟲封鎖的整體情況請見[這份報告](/guide/research-ai-crawler-blocking-2026)（英文）。本文另有日文、英文與韓文版本。",
      ],
      sections: [
        {
          heading: "重點",
          list: [
            "在香港、台灣、韓國、馬來西亞有 robots.txt 的 195 個網頁設計公司官網中，13.3%（26 個）至少封鎖了一種 AI 機器人，高於美國（4.3%）、其他海外（5.0%）、新加坡（5.7%）與日本（1.3%）（Fisher 精確檢定，皆 p≤0.001）。在 23 個國家與地區中，馬來西亞 16.7%、韓國 15.6%、台灣 13.0% 為前三名，香港 9.8% 排名第 6。",
            "封鎖的 26 個網站中，有 23 個（88.5%）封鎖的正好是同樣 7 種：GPTBot、ClaudeBot、anthropic-ai、Google-Extended、CCBot、Bytespider、Applebot-Extended（其他海外為 66.8%，p=0.019）。封鎖 GPTBot 的 25 個網站全都沒有封鎖 OAI-SearchBot；195 個網站中，封鎖 OAI-SearchBot、ChatGPT-User、Claude-SearchBot、PerplexityBot 的為 0 個。",
            "llms.txt 為 24.7%（255 個中 63 個），與美國（23.1%，p=0.55）及其他海外（26.4%，p=0.54）無差異，低於新加坡（38.8%），高於日本（13.4%）（皆 p<0.001）。使用 WordPress 的只有 49.4%（美國 74.5%，p<0.001），但回應狀態 200 的 111 個非 WordPress 網站中，llms.txt 為 18.9%、JSON-LD 為 36.9%，高於其他海外的非 WordPress 網站（9.6%、15.1%；p=0.002、p<0.001）。",
          ],
        },
        {
          heading: "調查方法",
          list: [
            "對象：網頁設計公司自己的官網。在我們蒐集的名單中，國家或地區為香港（96 個）、台灣（84 個）、韓國（56 個）、馬來西亞（85 個）共 321 個，其中可連上首頁的有 255 個（香港 79、台灣 60、韓國 36、馬來西亞 80）。這不是一般企業網站的樣本。比較對象為同一調查中的新加坡（641 個）、美國（4,472 個）、日本（2,486 個）與其他海外（13,097 個）。",
            "擷取內容：各網站的首頁、/robots.txt、/llms.txt、/llms-full.txt 各一次（User-Agent：NurevoSurvey/1.0），擷取期間為 2026 年 11 月上旬至 12 日，於 11 月 12 日彙整。",
            "判定方式：llms.txt 以回應狀態 200、內容不是 HTML 且超過 20 個字元的文字為「有」。JSON-LD 為首頁是否有 JSON-LD；「無法解析」為至少有一個區塊不能當作 JSON 讀取。Organization 類型別為 @type 含 Organization、LocalBusiness、Corporation、ProfessionalService。WordPress 為 HTML 中有 wp-content、wp-includes 或 WordPress 的 generator 標記。",
            "AI 機器人封鎖：對每個機器人，以 robots.txt 中符合的群組規則判斷首頁（/）是否為 Disallow（最長比對）。分母為有 robots.txt 的網站。「封鎖 AI 機器人」指封鎖 GPTBot、ClaudeBot、PerplexityBot、Google-Extended、CCBot、OAI-SearchBot 任一者。「點名 AI 機器人」指在 User-agent 行點名 Googlebot、Bingbot 以外 11 種 AI 機器人中的任一者。",
            "「6 項指標」為下列符合的數量（0～6）：(1) 有 llms.txt；(2) 有 JSON-LD；(3) 有 Organization 或 LocalBusiness 類型別；(4) 有 robots.txt 且未封鎖 GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot；(5) 有 meta description；(6) 有 canonical。這只是本調查用的簡單指標，不代表網站是否會出現在 AI 的回答中。",
            "HTTP 202：有 18 個首頁（7.1%）回應狀態 202，其中 14 個在香港（占香港可連線網站的 17.7%，與美國 15.0% 無差異，p=0.50）。這 18 個都不是 WordPress，也沒有 JSON-LD 或 llms.txt，可能是防機器人頁面而非實際內容。",
            "統計：差異以卡方檢定確認，件數少的 AI 機器人封鎖以 Fisher 精確檢定確認。各市場件數都很少（韓國 36 個），即使實際有差異，檢定也容易顯示「無差異」。不到 30 個的分組（韓國的 WordPress 20 個與非 WordPress 16 個、台灣的 WordPress 27 個等）不列入表格。",
          ],
        },
        {
          heading: "結果：四個市場與新加坡、美國、日本的比較",
          paragraphs: [
            "四地合計的 llms.txt（24.7%）與 6 項全部符合（18.8%）和美國（23.1%、18.9%，p=0.55、0.97）幾乎相同。JSON-LD（62.0%）低於美國（69.0%，p=0.019）與其他海外（72.2%，p<0.001），FAQPage（12.5%）則高於美國（6.2%，p<0.001）。台灣的 FAQPage（16.7%）在可連線 30 個以上的 25 個國家與地區中最高（與美國比較 p=0.001）。",
            "依市場來看，台灣的 llms.txt 為 30.0%、0 項為 11.7%，在四地中表現較好；馬來西亞的 JSON-LD 為 51.2%、0 項為 43.8%，反映出非 WordPress 網站較多。香港的 llms-full.txt 為 5.1%（4 個），在 25 個國家與地區中僅次於葡萄牙（10.9%），但件數很少。",
          ],
          table: compareTable("zh-TW", "可連上首頁的網頁設計公司官網。「封鎖 AI 機器人」「點名 AI 機器人」「Sitemap 行」的分母為有 robots.txt 的網站（香港 61、台灣 54、韓國 32、馬來西亞 48、四地合計 195、新加坡 546、美國 3,404、日本 2,281、其他海外 10,275）。2026 年 11 月 12 日彙整。"),
        },
        {
          heading: "AI 機器人封鎖：23 國中第 1、2、3、6 名",
          paragraphs: [
            "在有 30 個以上 robots.txt 的 23 個國家與地區中，封鎖率最高的是馬來西亞 16.7%（48 個中 8 個）、韓國 15.6%（32 個中 5 個）、台灣 13.0%（54 個中 7 個），其次是阿根廷（12.5%）、哥倫比亞（10.2%），香港 9.8%（61 個中 6 個）排名第 6。與美國（4.3%）相比，馬來西亞（p=0.001）、台灣（p=0.009）、韓國（p=0.012）在統計上較高，香港為 p=0.050。",
            "依機器人來看，Bytespider（13.8%）、GPTBot（12.8%）、CCBot（12.8%）、ClaudeBot（12.3%）等用於訓練的機器人都落在 11～14%，而用於搜尋與使用者提問的 4 種（OAI-SearchBot、ChatGPT-User、Claude-SearchBot、PerplexityBot）則是 0 個。在 robots.txt 中點名 AI 機器人的有 20.5%（40 個），高於美國（8.8%，p<0.001），其中 12 個沒有封鎖任何機器人。",
          ],
          table: {
            head: BOT_HEAD["zh-TW"],
            rows: BOTS,
            caption: "分母為有 robots.txt 的網站（香港 61、台灣 54、韓國 32、馬來西亞 48、四地合計 195、美國 3,404、其他海外 10,275、日本 2,281）。以首頁（/）判定。各市場件數很少。",
          },
        },
        {
          heading: "封鎖的內容（事實）",
          list: [
            "封鎖的 26 個網站分別為：馬來西亞 8 個、台灣 7 個、香港 6 個、韓國 5 個。",
            "26 個中有 23 個封鎖的正好是 GPTBot、ClaudeBot、anthropic-ai、Google-Extended、CCBot、Bytespider、Applebot-Extended 這 7 種。香港 6 個與韓國 5 個全部是這個組合。其餘為：台灣 1 個封鎖 GPTBot、ClaudeBot、CCBot、Bytespider 這 4 種；馬來西亞 1 個只封鎖 GPTBot，另 1 個封鎖 CCBot 與 Bytespider。",
            "封鎖 GPTBot 的 25 個網站全都沒有封鎖 OAI-SearchBot。沒有網站封鎖 Googlebot 或 Bingbot。",
            "26 個中使用 WordPress 的有 11 個，有 llms.txt 的有 5 個。WordPress 網站的封鎖率為 8.7%（126 個中 11 個），非 WordPress 為 21.7%（69 個中 15 個）。",
          ],
        },
        {
          heading: "是否使用 WordPress，結果分成兩種",
          paragraphs: [
            "四地的 126 個 WordPress 網站，llms.txt 為 33.3%、JSON-LD 為 92.9%、6 項指標平均為 4.94，與美國（30.1%、91.4%；p=0.44、0.57）及其他海外（33.1%，p=0.96）的 WordPress 網站沒有差異；llms.txt 低於新加坡的 WordPress 網站（46.3%，p=0.009）。偵測到的 SEO 外掛為 Yoast SEO 59 個（llms.txt 37.3%）、Rank Math 39 個（38.5%）；AIOSEO 8 個、SEOPress 2 個、未偵測到 18 個不到 30 個，不列比例。",
            "129 個非 WordPress 網站平均為 1.86，49.6% 一項都不符合。0 項的 64 個網站全都不是 WordPress，其中 18 個是回應 HTTP 202 的頁面。",
          ],
          table: {
            head: WP_HEAD["zh-TW"],
            rows: pick(WPSPLIT, WP_LABEL["zh-TW"]),
            caption: "可連線網站依是否使用 WordPress 分組。不到 30 個的分組（韓國的 WordPress 與非 WordPress、台灣的 WordPress）未列出。",
          },
        },
        {
          heading: "非 WordPress 網站的比較（僅限狀態 200）",
          paragraphs: [
            "排除 202 頁面、只比較非 WordPress 網站時，四地（111 個）的 llms.txt 為 18.9%、JSON-LD 為 36.9%、0 項為 41.4%，符合各項的網站比其他海外（9.6%、15.1%、67.3%）多（p=0.002、p<0.001、p<0.001）。台灣（32 個）的 JSON-LD 為 50.0%、0 項為 18.8%，與馬來西亞（42 個，16.7%、78.6%）差異明顯。香港此類網站只有 22 個，未列出。",
          ],
          table: {
            head: NW_HEAD["zh-TW"],
            rows: pick(NONWP200, NW_LABEL["zh-TW"]),
            caption: "首頁回應狀態 200 的非 WordPress 網站。",
          },
        },
        {
          heading: "結構化資料的類型別",
          paragraphs: [
            "首頁 JSON-LD 中最常見的類型別為 WebSite、Organization、WebPage、ImageObject、SearchAction，都低於美國與新加坡。這些多是 WordPress SEO 外掛會輸出的類型別，反映出 WordPress 比例較低。另一方面，ProfessionalService（17.3%）與 FAQPage（12.5%）比美國（10.1%、6.2%）常見。台灣的 Person（25.0%）與 Article（18.3%）在四地中最高。有 JSON-LD 的 158 個網站中，有 3 個（1.9%）含有無法當作 JSON 解析的區塊。",
          ],
          table: {
            head: TYPE_HEAD["zh-TW"],
            rows: TYPES,
            caption: "可連線網站中，首頁 JSON-LD 含有該類型別的比例（巢狀類型別也計入）。",
          },
        },
        {
          heading: "llms.txt 的內容，以及符合 5 項的網站缺少什麼",
          list: [
            "63 個 llms.txt（香港 17、台灣 18、韓國 9、馬來西亞 19）的行數中位數為 57 行。有 llms-full.txt 的為 6 個（香港 4、台灣 1、馬來西亞 1）。",
            "符合 6 項中 5 項的網站有 78 個，其中 68 個缺少的那一項是 llms.txt。",
          ],
        },
        {
          heading: "引用與轉載",
          paragraphs: [
            "本調查的數字與表格，只要註明出處「Nurevo AEO 調查（nurevo.jp）」並連結到本頁，即可自由引用與轉載。可直接使用的句子：",
          ],
          list: [
            "香港、台灣、韓國、馬來西亞的網頁設計公司官網中，有 13.3% 在 robots.txt 封鎖 AI 機器人，約為美國（4.3%）的 3 倍（Nurevo AEO 調查，2026 年 11 月，有 robots.txt 的網站 195 個）。",
            "在 23 個國家與地區中，網頁設計公司官網封鎖 AI 機器人比例最高的是馬來西亞（16.7%）、韓國（15.6%）與台灣（13.0%）（Nurevo AEO 調查，2026 年 11 月）。",
            "香港、台灣、韓國、馬來西亞封鎖 GPTBot 的 25 個網頁設計公司官網，全都允許 OpenAI 的搜尋用爬蟲 OAI-SearchBot（Nurevo AEO 調查，2026 年 11 月）。",
            "香港、台灣、韓國、馬來西亞的網頁設計公司官網有 24.7% 設置了 llms.txt（美國 23.1%、新加坡 38.8%、日本 13.4%）（Nurevo AEO 調查，2026 年 11 月，255 個網站）。",
            "台灣有 16.7% 的網頁設計公司官網在首頁加入 FAQPage 結構化資料，是 25 個國家與地區中最高的比例（Nurevo AEO 調查，2026 年 11 月）。",
          ],
        },
        {
          heading: "限制",
          list: [
            "對象是網頁設計公司自己的官網，不是一般企業網站。國家與地區依我們蒐集名單的記載，並非當地所有網頁設計公司的代表性樣本。各市場可連線網站都不到 100 個（韓國 36 個），依機器人分的件數更少。",
            "只檢查首頁。robots.txt 以首頁（/）判定，只封鎖部分目錄，或由防火牆、CDN 封鎖的情況不計入。llms.txt 只看有無，不評估內容品質。",
            "每個網站只擷取一次，無法連線的 66 個網站（名單的 20.6%）不列入。以 JavaScript 後載入的內容與結構化資料不計入，非 WordPress 網站的數值可能偏低。",
            "四地合計的數字受件數較多的香港與馬來西亞影響較大，請與各市場的數字一起看。",
            "本文數字為 2026 年 11 月 12 日的彙整。我們每週重新調查，之後的數字可能不同。",
          ],
        },
        {
          heading: "我們的解讀（意見）",
          paragraphs: [
            "以下是我們的解讀。這四個市場的網頁設計公司官網，在 llms.txt 上與美國同一水準，但封鎖訓練用 AI 機器人的比例約為美國的 3 倍。封鎖的網站將近九成使用同樣的 7 種組合，而且沒有任何網站封鎖搜尋與使用者提問用的機器人。這可能代表「不讓 AI 拿去訓練，但仍要能在 AI 搜尋中被找到」的設定，正透過共用的範本、外掛或主機設定擴散，但我們沒有加以確認。另一個特點是，這裡的非 WordPress 網站加入 JSON-LD 與 llms.txt 的比例比其他海外高。要封鎖哪些機器人，由各網站自行決定；即使這些項目都具備，也不保證會出現在 AI 的回答中。",
          ],
        },
        {
          heading: "檢查自己或客戶的網站",
          paragraphs: [
            "[免費檢查](https://nurevo.jp/check)約 1 分鐘即可確認 llms.txt、結構化資料與 AI 爬蟲的存取狀態。WordPress 網站可用 [Nurevo WebMCP 外掛](https://wordpress.org/plugins/nurevo-webmcp/)產生 llms.txt，並把公司資訊加入結構化資料。想在客戶網站上大量導入的網頁設計公司，請參考[合作夥伴計畫](https://nurevo.jp/partner/)。",
          ],
        },
      ],
      faqs: [
        { q: "香港、台灣、韓國、馬來西亞的網頁設計公司比較常封鎖 AI 爬蟲嗎？", a: "在本調查中，有 robots.txt 的官網有 13.3%（195 個中 26 個）至少封鎖一種 AI 機器人，約為美國（4.3%）的 3 倍。在 23 個國家與地區中，馬來西亞、韓國、台灣排名第 1 至第 3，香港第 6（2026 年 11 月，網頁設計公司官網）。" },
        { q: "ChatGPT 搜尋用的機器人也被封鎖了嗎？", a: "沒有。封鎖 GPTBot 的 25 個網站全都允許 OAI-SearchBot，195 個網站中封鎖 OAI-SearchBot、ChatGPT-User、Claude-SearchBot、PerplexityBot 的為 0 個。" },
        { q: "這些市場的 llms.txt 設置比例是多少？", a: "255 個網站中有 24.7%（63 個），與美國（23.1%）沒有差異：台灣 30.0%、韓國 25.0%、馬來西亞 23.8%、香港 21.5%。" },
        { q: "可以在文章中使用這些數字嗎？", a: "可以。只要註明出處「Nurevo AEO 調查（nurevo.jp）」並連結到本頁，即可自由引用與轉載。" },
      ],
      relatedHeading: "相關指南",
      cta: {
        heading: "檢查網站的 AI 搜尋準備度",
        body: "免費檢查可確認 llms.txt、結構化資料與 AI 爬蟲的存取狀態，但不保證會出現在 AI 的回答中。",
        label: "免費檢查",
        href: "/check",
        secondary: { label: "網頁設計公司合作夥伴計畫", href: "/partner/" },
      },
      footnote: "調查：Nurevo AEO（Bestie.合同会社）。WordPress 是 WordPress Foundation 的商標。SEO 外掛名稱為各公司的商標。不公開個別公司名稱與網域。",
    },
    ko: {
      title: "홍콩·대만·한국·말레이시아 웹 에이전시 255곳의 AI 검색 대응 조사 | Nurevo",
      description: "홍콩·대만·한국·말레이시아 웹 에이전시 자사 사이트 255곳 조사. robots.txt로 AI 봇을 차단한 곳은 13.3%로 미국(4.3%)의 약 3배였고, 한국은 23개국 중 2위였습니다.",
      h1: "홍콩·대만·한국·말레이시아 웹 에이전시 자사 사이트 255곳의 AI 검색 대응(2026년 11월)",
      lead: "홍콩(79곳)·대만(60곳)·한국(36곳)·말레이시아(80곳) 웹 에이전시 자사 사이트 총 255곳의 홈페이지·robots.txt·llms.txt를 조사했습니다. robots.txt가 있는 사이트의 13.3%(195곳 중 26곳)가 AI 봇을 차단해 미국(4.3%)의 약 3배였습니다. robots.txt가 있는 사이트가 30곳 이상인 23개 국가·지역 중 말레이시아(16.7%)·한국(15.6%)·대만(13.0%)이 1~3위, 홍콩(9.8%)이 6위입니다. 다만 차단된 것은 모두 학습용으로 알려진 봇이었고, ChatGPT나 Perplexity가 검색·사용자 질문에 쓰는 봇을 차단한 사이트는 없었습니다. llms.txt는 24.7%로 미국(23.1%)과 차이가 없었습니다.",
      intro: [
        "게시: 2026년 12월 12일. 데이터: 2026년 11월 12일 집계. 조사·작성: Nurevo AEO(Bestie.合同会社, 일본). Nurevo는 AI 검색 최적화(AEO) 도구와 WordPress 플러그인을 제공하므로 이 주제에 이해관계가 있습니다. 국가별 보고서 중 하나이며, 네 국가·지역 모두 접속된 사이트가 100곳 미만이어서 한 편으로 묶었습니다. [싱가포르](/guide/research-sg-web-agencies-ai-search-2026)는 별도 보고서(영어)가 있습니다. 국가별 AI 크롤러 차단의 전체 현황은 [이 보고서](/guide/research-ai-crawler-blocking-2026)(영어)를 참고하세요. 일본어·영어·번체 중국어 버전도 있습니다.",
      ],
      sections: [
        {
          heading: "핵심 결과",
          list: [
            "홍콩·대만·한국·말레이시아에서 robots.txt가 있는 웹 에이전시 자사 사이트 195곳 중 13.3%(26곳)가 AI 봇을 하나 이상 차단했습니다. 미국(4.3%)·그 외 해외(5.0%)·싱가포르(5.7%)·일본(1.3%)보다 높은 비율입니다(피셔의 정확 검정, 모두 p≤0.001). 23개 국가·지역 중 말레이시아 16.7%·한국 15.6%·대만 13.0%가 1~3위, 홍콩 9.8%가 6위였습니다.",
            "차단한 26곳 중 23곳(88.5%)은 GPTBot·ClaudeBot·anthropic-ai·Google-Extended·CCBot·Bytespider·Applebot-Extended의 정확히 같은 7종을 차단했습니다(그 외 해외는 66.8%, p=0.019). GPTBot을 차단한 25곳은 모두 OAI-SearchBot을 허용했고, 195곳 중 OAI-SearchBot·ChatGPT-User·Claude-SearchBot·PerplexityBot을 차단한 사이트는 0곳이었습니다.",
            "llms.txt는 24.7%(255곳 중 63곳)로 미국(23.1%, p=0.55)·그 외 해외(26.4%, p=0.54)와 차이가 없었고, 싱가포르(38.8%)보다 낮고 일본(13.4%)보다 높았습니다(모두 p<0.001). WordPress는 49.4%로 미국(74.5%)보다 낮았지만(p<0.001), 상태 200을 반환한 WordPress 외 사이트 111곳의 llms.txt는 18.9%, JSON-LD는 36.9%로 그 외 해외의 WordPress 외 사이트(9.6%·15.1%)보다 높았습니다(p=0.002·p<0.001).",
          ],
        },
        {
          heading: "조사 방법",
          list: [
            "대상: 웹 에이전시의 자사 사이트. 당사 수집 목록에서 국가·지역이 홍콩(96곳)·대만(84곳)·한국(56곳)·말레이시아(85곳)인 총 321곳 중 홈페이지에 접속할 수 있었던 255곳(홍콩 79·대만 60·한국 36·말레이시아 80)입니다. 일반 기업 사이트 전체의 표본이 아닙니다. 비교에는 같은 조사의 싱가포르(641곳)·미국(4,472곳)·일본(2,486곳)·그 외 해외(13,097곳)를 사용했습니다.",
            "수집한 것: 각 사이트의 홈페이지, /robots.txt, /llms.txt, /llms-full.txt를 한 번씩(User-Agent: NurevoSurvey/1.0). 2026년 11월 초부터 12일까지 수집해 11월 12일에 집계했습니다.",
            "판정 방법: llms.txt는 상태 200이고 내용이 HTML이 아니며 20자를 넘는 텍스트일 때 '있음'으로 봤습니다. JSON-LD는 홈페이지에 있는지 여부이고, '깨짐'은 JSON으로 읽을 수 없는 블록이 하나 이상 있는 경우입니다. Organization 계열은 @type에 Organization·LocalBusiness·Corporation·ProfessionalService가 포함된 경우, WordPress는 HTML에 wp-content·wp-includes·WordPress generator가 있는 경우입니다.",
            "AI 봇 차단: 각 봇에 해당하는 robots.txt 그룹의 규칙이 홈페이지(/)를 Disallow로 하는지(최장 일치)로 판정했습니다. 분모는 robots.txt가 있는 사이트입니다. 'AI 봇 차단'은 GPTBot·ClaudeBot·PerplexityBot·Google-Extended·CCBot·OAI-SearchBot 중 하나라도 차단한 경우, 'AI 봇 언급'은 Googlebot·Bingbot을 제외한 11종의 AI 봇 중 하나라도 User-agent 줄에 지정한 경우입니다.",
            "'6개 항목'은 (1) llms.txt가 있음, (2) JSON-LD가 있음, (3) Organization 또는 LocalBusiness 타입이 있음, (4) robots.txt가 있고 GPTBot·ClaudeBot·PerplexityBot·OAI-SearchBot을 하나도 차단하지 않음, (5) meta description이 있음, (6) canonical이 있음 중 해당하는 수(0~6)입니다. 이 조사를 위한 단순한 기준이며, AI 답변에 나오는지를 보여 주지는 않습니다.",
            "HTTP 202: 홈페이지가 상태 202를 반환한 곳은 18곳(7.1%)이며, 그중 14곳이 홍콩이었습니다(홍콩 접속 사이트의 17.7%, 미국 15.0%와 차이 없음 p=0.50). 18곳은 모두 WordPress가 아니었고 JSON-LD·llms.txt도 없었습니다. 실제 내용이 아니라 봇 차단 페이지일 가능성이 있습니다.",
            "통계: 차이는 카이제곱 검정으로, 건수가 적은 AI 봇 차단은 피셔의 정확 검정으로 확인했습니다. 각 시장의 건수가 작아(한국은 36곳) 실제 차이가 있어도 검정에서 '차이 없음'이 나오기 쉽습니다. 30곳 미만인 구분(한국의 WordPress 20곳·WordPress 외 16곳, 대만의 WordPress 27곳 등)은 표에 싣지 않았습니다.",
          ],
        },
        {
          heading: "결과: 네 국가·지역과 싱가포르·미국·일본 비교",
          paragraphs: [
            "네 곳을 합치면 llms.txt(24.7%)와 6개 항목 모두(18.8%)는 미국(23.1%·18.9%, p=0.55·0.97)과 거의 같았습니다. JSON-LD(62.0%)는 미국(69.0%, p=0.019)·그 외 해외(72.2%, p<0.001)보다 낮았고, FAQPage(12.5%)는 미국(6.2%, p<0.001)보다 높았습니다. 대만의 FAQPage(16.7%)는 접속 30곳 이상인 25개 국가·지역 중 가장 높았습니다(미국과 비교 p=0.001).",
            "한국은 meta description(80.6%)·Open Graph(77.8%)가 네 곳 중 가장 높았고 0개 항목은 8.3%로 가장 적었습니다. 다만 robots.txt에서 AI 봇을 언급한 비율(28.1%)과 차단 비율(15.6%)도 높았습니다. 말레이시아는 JSON-LD 51.2%·0개 항목 43.8%로 WordPress 외 사이트가 많은 영향이 드러났습니다. 홍콩의 llms-full.txt는 5.1%(4곳)로 25개 국가·지역 중 포르투갈(10.9%)에 이어 높았지만 건수는 적습니다.",
          ],
          table: compareTable("ko", "홈페이지에 접속할 수 있었던 웹 에이전시 자사 사이트. 'AI 봇 차단'·'AI 봇 언급'·'Sitemap 줄'의 분모는 robots.txt가 있는 사이트(홍콩 61·대만 54·한국 32·말레이시아 48·4개 합계 195·싱가포르 546·미국 3,404·일본 2,281·그 외 해외 10,275). 2026년 11월 12일 집계."),
        },
        {
          heading: "AI 봇 차단: 23개국 중 1·2·3·6위",
          paragraphs: [
            "robots.txt가 있는 사이트가 30곳 이상인 23개 국가·지역에서 차단 비율이 가장 높은 곳은 말레이시아 16.7%(48곳 중 8곳)·한국 15.6%(32곳 중 5곳)·대만 13.0%(54곳 중 7곳)였고, 아르헨티나(12.5%)·콜롬비아(10.2%)에 이어 홍콩 9.8%(61곳 중 6곳)가 6위였습니다. 미국(4.3%)과 비교하면 말레이시아(p=0.001)·대만(p=0.009)·한국(p=0.012)은 통계적으로 높았고, 홍콩은 p=0.050이었습니다.",
            "봇별로는 Bytespider(13.8%)·GPTBot(12.8%)·CCBot(12.8%)·ClaudeBot(12.3%) 등 학습용으로 알려진 봇이 11~14%로 비슷했고, 검색·사용자 질문에 쓰이는 4종(OAI-SearchBot·ChatGPT-User·Claude-SearchBot·PerplexityBot)은 0곳이었습니다. robots.txt에서 AI 봇 이름을 적은 사이트는 20.5%(40곳)로 미국(8.8%)보다 높았고(p<0.001), 그중 12곳은 어떤 봇도 차단하지 않았습니다.",
          ],
          table: {
            head: BOT_HEAD.ko,
            rows: BOTS,
            caption: "분모는 robots.txt가 있는 사이트(홍콩 61·대만 54·한국 32·말레이시아 48·4개 합계 195·미국 3,404·그 외 해외 10,275·일본 2,281). 홈페이지(/)에 대한 판정. 시장별 건수는 작습니다.",
          },
        },
        {
          heading: "차단 내용(사실)",
          list: [
            "차단한 26곳은 말레이시아 8곳·대만 7곳·홍콩 6곳·한국 5곳이었습니다.",
            "26곳 중 23곳은 GPTBot·ClaudeBot·anthropic-ai·Google-Extended·CCBot·Bytespider·Applebot-Extended의 정확히 같은 7종을 차단했습니다. 홍콩 6곳과 한국 5곳은 모두 이 조합입니다. 나머지는 대만 1곳이 GPTBot·ClaudeBot·CCBot·Bytespider 4종, 말레이시아 1곳이 GPTBot만, 다른 1곳이 CCBot과 Bytespider를 차단했습니다.",
            "GPTBot을 차단한 25곳은 모두 OAI-SearchBot을 차단하지 않았습니다. Googlebot·Bingbot을 차단한 사이트도 없었습니다.",
            "차단한 26곳 중 WordPress는 11곳, llms.txt가 있는 곳은 5곳이었습니다. WordPress 사이트의 차단 비율은 8.7%(126곳 중 11곳), WordPress 외 사이트는 21.7%(69곳 중 15곳)입니다.",
          ],
        },
        {
          heading: "WordPress 여부에 따라 둘로 나뉨",
          paragraphs: [
            "네 국가·지역의 WordPress 사이트 126곳은 llms.txt 33.3%·JSON-LD 92.9%·6개 항목 평균 4.94로, 미국(30.1%·91.4%, p=0.44·0.57)·그 외 해외(33.1%, p=0.96)의 WordPress 사이트와 차이가 없었습니다. 싱가포르의 WordPress 사이트(46.3%)보다는 llms.txt가 낮았습니다(p=0.009). 감지된 SEO 플러그인은 Yoast SEO 59곳(llms.txt 37.3%)·Rank Math 39곳(38.5%)이며, AIOSEO 8곳·SEOPress 2곳·감지 안 됨 18곳은 30곳 미만이라 비율을 싣지 않았습니다.",
            "WordPress 외 사이트 129곳은 평균 1.86이었고, 49.6%가 6개 항목 중 하나도 해당하지 않았습니다. 0개 항목인 64곳은 모두 WordPress 외 사이트이며, 그중 18곳은 HTTP 202를 반환한 페이지입니다.",
          ],
          table: {
            head: WP_HEAD.ko,
            rows: pick(WPSPLIT, WP_LABEL.ko),
            caption: "접속된 사이트를 WordPress 여부로 나눈 것. 30곳 미만인 구분(한국의 WordPress·WordPress 외, 대만의 WordPress)은 싣지 않았습니다.",
          },
        },
        {
          heading: "WordPress 외 사이트 비교(상태 200만)",
          paragraphs: [
            "202 페이지를 빼고 WordPress 외 사이트끼리 비교하면, 네 국가·지역(111곳)은 llms.txt 18.9%·JSON-LD 36.9%·0개 항목 41.4%로 그 외 해외(9.6%·15.1%·67.3%)보다 항목을 충족한 사이트가 많았습니다(p=0.002·p<0.001·p<0.001). 대만(32곳)은 JSON-LD 50.0%·0개 항목 18.8%로 말레이시아(42곳, 16.7%·78.6%)와 차이가 컸습니다. 홍콩은 해당 사이트가 22곳이라 싣지 않았습니다.",
          ],
          table: {
            head: NW_HEAD.ko,
            rows: pick(NONWP200, NW_LABEL.ko),
            caption: "홈페이지가 상태 200을 반환한 WordPress 외 사이트.",
          },
        },
        {
          heading: "구조화 데이터 타입",
          paragraphs: [
            "홈페이지 JSON-LD에 가장 많이 들어 있는 타입은 WebSite·Organization·WebPage·ImageObject·SearchAction으로, 모두 미국·싱가포르보다 낮았습니다. WordPress SEO 플러그인이 흔히 출력하는 타입이어서 WordPress 비율이 낮은 영향이 보입니다. 반면 ProfessionalService(17.3%)·FAQPage(12.5%)는 미국(10.1%·6.2%)보다 많았습니다. 한국은 ContactPoint(19.4%)가 네 곳 중 가장 높았습니다. JSON-LD가 있는 158곳 중 JSON으로 읽을 수 없는 블록이 있었던 곳은 3곳(1.9%)입니다.",
          ],
          table: {
            head: TYPE_HEAD.ko,
            rows: TYPES,
            caption: "접속된 사이트 중 홈페이지 JSON-LD에 해당 타입이 있었던 비율(중첩된 타입 포함).",
          },
        },
        {
          heading: "llms.txt 내용과 5개 항목 사이트에 빠진 것",
          list: [
            "llms.txt가 있는 63곳(홍콩 17·대만 18·한국 9·말레이시아 19)의 줄 수 중앙값은 57줄이었습니다. llms-full.txt가 있는 곳은 6곳(홍콩 4·대만 1·말레이시아 1)이었고 한국은 없었습니다.",
            "6개 항목 중 5개를 충족한 사이트는 78곳이며, 그중 68곳은 빠진 한 항목이 llms.txt였습니다.",
          ],
        },
        {
          heading: "인용·전재",
          paragraphs: [
            "이 조사의 수치와 표는 출처 'Nurevo AEO 조사(nurevo.jp)'와 이 페이지 링크를 밝히면 자유롭게 인용·전재할 수 있습니다. 바로 쓸 수 있는 문장:",
          ],
          list: [
            "홍콩·대만·한국·말레이시아 웹 에이전시 자사 사이트 중 robots.txt로 AI 봇을 차단한 곳은 13.3%로, 미국(4.3%)의 약 3배였다(Nurevo AEO 조사, 2026년 11월, robots.txt가 있는 사이트 195곳).",
            "웹 에이전시 자사 사이트의 AI 봇 차단 비율은 비교한 23개 국가·지역 중 말레이시아(16.7%)·한국(15.6%)·대만(13.0%)이 상위 3곳이었다(Nurevo AEO 조사, 2026년 11월).",
            "홍콩·대만·한국·말레이시아에서 GPTBot을 차단한 웹 에이전시 사이트 25곳은 모두 OpenAI의 검색용 크롤러 OAI-SearchBot을 허용했다(Nurevo AEO 조사, 2026년 11월).",
            "한국 웹 에이전시 자사 사이트의 25.0%에 llms.txt가 있었다(미국 23.1%, 일본 13.4%)(Nurevo AEO 조사, 2026년 11월, 36곳).",
            "대만 웹 에이전시 자사 사이트의 16.7%가 홈페이지에 FAQPage 구조화 데이터를 넣어, 25개 국가·지역 중 가장 높은 비율이었다(Nurevo AEO 조사, 2026년 11월).",
          ],
        },
        {
          heading: "한계",
          list: [
            "대상은 웹 에이전시의 자사 사이트이며 일반 기업 사이트 전체가 아닙니다. 국가·지역은 당사 수집 목록의 기재에 따른 것으로, 각 지역 에이전시 전체를 대표하는 표본이 아닙니다. 모든 시장이 접속 100곳 미만으로 작고(한국 36곳), 봇별 건수는 더 작습니다.",
            "홈페이지만 봤습니다. robots.txt는 홈페이지(/)에 대한 판정이며, 일부 디렉터리만 차단하거나 방화벽·CDN으로 차단하는 경우는 세지 않았습니다. llms.txt는 유무만 보고 내용의 질은 보지 않았습니다.",
            "사이트마다 한 번만 수집했으며, 접속하지 못한 66곳(목록의 20.6%)은 제외했습니다. JavaScript로 나중에 넣는 내용과 구조화 데이터는 세지 않으므로 WordPress 외 사이트의 값은 낮게 나왔을 수 있습니다.",
            "네 곳을 합친 수치는 건수가 많은 홍콩·말레이시아의 영향을 크게 받습니다. 국가·지역별 수치와 함께 보세요.",
            "이번 수치는 2026년 11월 12일 집계입니다. 매주 다시 조사하므로 다음 집계에서는 값이 달라질 수 있습니다.",
          ],
        },
        {
          heading: "해석(의견)",
          paragraphs: [
            "여기부터는 당사의 해석입니다. 네 국가·지역의 웹 에이전시 사이트는 llms.txt에서는 미국과 같은 수준이었지만, 학습용 AI 봇을 차단하는 비율은 미국의 약 3배였습니다. 차단한 사이트의 약 90%가 같은 7종 조합이었고 검색·사용자 질문용 봇은 하나도 차단하지 않았다는 점에서, '학습에는 쓰지 못하게 하되 AI 검색에서는 찾을 수 있게 한다'는 설정이 공통 템플릿·플러그인·호스팅 설정 등을 통해 퍼져 있을 가능성이 있지만 확인하지는 않았습니다. 또한 이 지역의 WordPress 외 사이트가 다른 해외보다 JSON-LD와 llms.txt를 넣은 비율이 높았다는 점도 특징입니다. 어떤 봇을 차단할지는 각 사이트의 판단이며, 이 항목들을 갖춰도 AI 답변에 나온다는 보장은 없습니다.",
          ],
        },
        {
          heading: "자사·고객 사이트 확인하기",
          paragraphs: [
            "[무료 점검](https://nurevo.jp/check)으로 llms.txt·구조화 데이터·AI 크롤러 허용 상태를 1분 정도에 확인할 수 있습니다. WordPress라면 [Nurevo WebMCP 플러그인](https://wordpress.org/plugins/nurevo-webmcp/)으로 llms.txt를 만들고 회사 정보를 구조화 데이터에 더할 수 있습니다. 고객 사이트에 한꺼번에 도입하려는 에이전시는 [파트너 프로그램](https://nurevo.jp/partner/)을 참고하세요.",
          ],
        },
      ],
      faqs: [
        { q: "홍콩·대만·한국·말레이시아의 웹 에이전시는 AI 크롤러를 더 많이 차단하나요?", a: "이 조사에서는 robots.txt가 있는 사이트의 13.3%(195곳 중 26곳)가 AI 봇을 하나 이상 차단해 미국(4.3%)의 약 3배였습니다. 23개 국가·지역 중 말레이시아·한국·대만이 1~3위, 홍콩이 6위였습니다(2026년 11월, 에이전시 자사 사이트)." },
        { q: "한국 웹 에이전시 사이트는 어떤가요?", a: "접속된 36곳 중 llms.txt는 25.0%, robots.txt가 있는 32곳 중 AI 봇을 차단한 곳은 15.6%(5곳)로 23개 국가·지역 중 2위였습니다. 5곳 모두 같은 7종의 학습용 봇을 차단했고 검색용 봇은 차단하지 않았습니다. 건수가 작다는 점에 유의하세요." },
        { q: "ChatGPT 검색용 봇도 차단되고 있나요?", a: "아니요. GPTBot을 차단한 25곳은 모두 OAI-SearchBot을 허용했고, 195곳 중 OAI-SearchBot·ChatGPT-User·Claude-SearchBot·PerplexityBot을 차단한 사이트는 0곳이었습니다." },
        { q: "수치를 기사에 써도 되나요?", a: "네. 출처 'Nurevo AEO 조사(nurevo.jp)'와 이 페이지 링크를 밝히면 자유롭게 인용·전재할 수 있습니다." },
      ],
      relatedHeading: "관련 가이드",
      cta: {
        heading: "사이트의 AI 대응 확인하기",
        body: "무료 점검으로 llms.txt·구조화 데이터·AI 크롤러 허용 상태를 확인할 수 있습니다. AI 답변 노출을 보장하지는 않습니다.",
        label: "무료로 점검하기",
        href: "/check",
        secondary: { label: "에이전시 파트너 프로그램", href: "/partner/" },
      },
      footnote: "조사: Nurevo AEO(Bestie.合同会社). WordPress는 WordPress Foundation의 상표입니다. SEO 플러그인 이름은 각 회사의 상표입니다. 개별 회사명·도메인은 공개하지 않습니다.",
    },
  },
};
