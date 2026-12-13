// Content page: research report (country report: Argentina and Chile). AI
// search readiness of Argentine and Chilean web design agencies' own websites,
// compared with Mexico, Colombia, Spain, Brazil, the US, Japan and all other
// overseas agencies. November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Argentina and Chile
// totals match the AR / CL columns of the Mexico report: AR 76 reached, CL 50).
// Country = the "co" field of our collection list (AR 105 listed / 76 reached;
// CL 80 listed / 50 reached). Do not add a figure that is not in that data. The
// raw file holds company names and domains: never publish them.
// Definitions follow survey.js (see the US report). "Blocks an AI bot" = any of
// GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, OAI-SearchBot (the
// summary's blockedAnyAI).
// Groups under 30 sites are not shown: Chile's robots.txt files (28), so no
// Chile-only blocking / "names an AI bot" rate; Chile's WordPress sites (16);
// Chile's non-WordPress status-200 sites (27); every SEO plugin group (AR+CL
// WordPress 49: Yoast 24, Rank Math 12, none 9, AIOSEO 4); every region (largest
// is Buenos Aires CABA 18); .com (29).
// "Other overseas" = all non-Japan sites except Argentina and Chile (13,226
// reached; 10,386 with robots.txt).
// AR+CL blocking 13/84: all 13 answered 200; 4 WordPress; 5 had an llms.txt;
// 10 used the same 7-bot set; all 12 blocking GPTBot left OAI-SearchBot open.
// Among countries/regions with 30+ robots.txt files, only Malaysia (8/48,
// 16.7%) and South Korea (5/32, 15.6%) are higher than AR+CL (15.5%).
// Chi-square (2x2, no continuity correction) and Fisher's exact test (blocking):
// AR+CL vs US: llms p=0.85, JSON-LD p<0.001, 0 items p=0.011, all 6 p=0.39,
// WordPress p<0.001, 202 p=0.014, blocking p<0.001; vs other overseas: llms
// p=0.51, all 6 p=0.11, JSON-LD p<0.001, 0 items p=0.001, blocking p<0.001;
// vs Mexico: llms p=0.56, JSON-LD p=0.50, 0 items p=0.76, WordPress p=0.005,
// blocking p=0.019; vs Colombia: all tested items p>=0.14, blocking p=0.46;
// vs Spain: llms p=0.11, JSON-LD p=0.001, all 6 p=0.013, blocking p=0.017;
// vs Brazil: llms p=0.040, JSON-LD / 0 items p<0.001, blocking p=0.009;
// vs Japan: llms p=0.001, all 6 p=0.051, 0 items p<0.001, blocking p<0.001.
// Argentina vs Chile: 202 p=0.015, llms p=0.095, JSON-LD p=0.049, meta
// description p=0.010, canonical p=0.005, robots.txt p=0.039, all 6 p=0.050,
// 0 items p=0.005. Argentina vs US blocking p=0.011, vs other overseas p=0.022.
// Status 200 only, AR+CL 117 vs US 3,801: llms 24.8% vs 27.2% p=0.57,
// JSON-LD 54.7% vs 81.1% p<0.001, 0 items 28.2% vs 8.8% p<0.001.
// WordPress only, AR+CL 49 llms 38.8% vs US WP 30.1% p=0.19, other overseas
// WP 33.1% p=0.40, Spain WP 42.5% p=0.64, Brazil WP 38.5% p=0.97, Japan WP
// 14.0% p<0.001. Non-WordPress AR+CL 77 vs US non-WP: llms / JSON-LD / 0 items
// p<0.001; vs Colombia non-WP p=0.73 / 0.98 / 0.65; vs Mexico non-WP 0 items
// p=0.003. Status-200 non-WP AR+CL 68 vs US 468: llms 14.7% vs 6.2% p=0.012.
// Spanish translation: src/content/research-ar-cl-web-agencies-ai-search-2026/es.json

// [ja label, en label, AR+CL, AR+CL (status 200 only), Argentina, Chile, Mexico, Colombia, Spain, Brazil, US, Japan, other overseas (excl. AR/CL)]
const COMPARE = [
  ["到達件数", "Sites reached", "126", "117", "76", "50", "116", "81", "248", "261", "4,472", "2,486", "13,226"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "7.1%", "0.0%", "2.6%", "14.0%", "10.3%", "2.5%", "5.6%", "3.4%", "15.0%", "0.0%", "11.1%"],
  ["WordPress", "WordPress", "38.9%", "41.9%", "43.4%", "32.0%", "56.9%", "48.1%", "67.3%", "76.6%", "74.5%", "92.3%", "75.9%"],
  ["llms.txt", "llms.txt", "23.8%", "24.8%", "28.9%", "16.0%", "20.7%", "30.9%", "31.9%", "34.1%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "1.6%", "1.7%", "2.6%", "0.0%", "1.7%", "2.5%", "3.6%", "3.4%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "50.8%", "54.7%", "57.9%", "40.0%", "55.2%", "60.5%", "69.0%", "74.7%", "69.0%", "69.4%", "72.2%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.0%", "0.0%", "0.0%", "0.0%", "1.6%", "0.0%", "1.2%", "1.5%", "1.6%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "47.6%", "51.3%", "53.9%", "38.0%", "51.7%", "56.8%", "62.9%", "68.2%", "59.4%", "58.9%", "63.7%"],
  ["FAQPage", "FAQPage", "10.3%", "11.1%", "7.9%", "14.0%", "10.3%", "16.0%", "12.5%", "13.4%", "6.2%", "3.9%", "9.3%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "15.9%", "17.1%", "19.7%", "10.0%", "20.7%", "19.8%", "22.2%", "16.5%", "19.1%", "7.8%", "19.6%"],
  ["meta description", "Meta description", "57.9%", "62.4%", "67.1%", "44.0%", "56.9%", "69.1%", "65.7%", "77.4%", "68.0%", "90.7%", "71.6%"],
  ["Open Graph", "Open Graph", "57.1%", "61.5%", "65.8%", "44.0%", "56.9%", "66.7%", "67.3%", "78.9%", "69.1%", "81.3%", "72.6%"],
  ["canonical", "Canonical link", "57.1%", "61.5%", "67.1%", "42.0%", "61.2%", "64.2%", "70.6%", "79.7%", "74.3%", "84.6%", "76.6%"],
  ["robots.txt", "robots.txt", "66.7%", "70.1%", "73.7%", "56.0%", "63.8%", "72.8%", "71.8%", "83.1%", "76.1%", "91.8%", "78.5%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "15.5%", "15.9%", "12.5%", "—", "4.1%", "10.2%", "5.6%", "5.5%", "4.3%", "1.3%", "5.0%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "25.0%", "24.4%", "21.4%", "—", "13.5%", "32.2%", "14.0%", "13.4%", "8.8%", "2.5%", "11.7%"],
  ["6項目の平均", "6-item average", "2.89", "3.09", "3.34", "2.20", "3.06", "3.44", "3.67", "4.11", "3.65", "4.05", "3.84"],
  ["5項目以上", "5+ items", "37.3%", "40.2%", "43.4%", "28.0%", "47.4%", "48.1%", "56.9%", "63.2%", "54.6%", "52.2%", "58.4%"],
  ["6項目すべて", "All 6 items", "15.9%", "17.1%", "21.1%", "8.0%", "18.1%", "22.2%", "27.4%", "25.3%", "18.9%", "10.4%", "21.9%"],
  ["0項目", "No items", "31.7%", "28.2%", "22.4%", "46.0%", "33.6%", "24.7%", "25.8%", "14.2%", "22.1%", "1.6%", "19.5%"],
];

// [bot, AR+CL blocked, AR+CL %, Argentina %, Mexico %, Colombia %, Spain %, Brazil %, US %, Japan %]
// base = sites with robots.txt (AR+CL 84 / AR 56 / MX 74 / CO 59 / ES 178 / BR 217 / US 3,404 / JP 2,281)
const BOTS = [
  ["CCBot", "13", "15.5%", "12.5%", "2.7%", "8.5%", "5.6%", "5.5%", "4.1%", "1.1%"],
  ["GPTBot", "12", "14.3%", "10.7%", "4.1%", "6.8%", "5.1%", "5.1%", "3.8%", "1.2%"],
  ["ClaudeBot", "12", "14.3%", "10.7%", "2.7%", "6.8%", "4.5%", "4.6%", "3.5%", "1.0%"],
  ["Applebot-Extended", "12", "14.3%", "10.7%", "1.4%", "8.5%", "5.1%", "4.1%", "3.3%", "1.0%"],
  ["anthropic-ai", "11", "13.1%", "10.7%", "2.7%", "6.8%", "3.9%", "4.1%", "3.4%", "1.0%"],
  ["Google-Extended", "11", "13.1%", "10.7%", "1.4%", "6.8%", "4.5%", "4.6%", "3.6%", "1.1%"],
  ["Bytespider", "11", "13.1%", "8.9%", "4.1%", "8.5%", "5.6%", "5.1%", "4.1%", "1.1%"],
  ["ChatGPT-User", "1", "1.2%", "1.8%", "1.4%", "0.0%", "1.1%", "0.5%", "0.4%", "0.1%"],
  ["OAI-SearchBot", "0", "0.0%", "0.0%", "0.0%", "1.7%", "1.1%", "0.5%", "0.3%", "0.0%"],
  ["Claude-SearchBot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "1.1%", "0.5%", "0.3%", "0.0%"],
  ["PerplexityBot", "0", "0.0%", "0.0%", "1.4%", "0.0%", "1.1%", "0.5%", "0.3%", "0.1%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
];

// [ja, en, reached, HTTP 202, llms.txt, all 6, 6-item average, 0 items, JSON-LD, AI bot blocked]  countries with 100+ reached (same table as the Mexico report) plus AR+CL combined, by 6-item average
const COUNTRIES = [
  ["フランス", "France", "405", "1.7%", "26.4%", "24.0%", "4.71", "3.7%", "90.1%", "1.9%"],
  ["インド", "India", "1,554", "1.5%", "36.6%", "29.9%", "4.53", "7.5%", "84.4%", "5.8%"],
  ["シンガポール", "Singapore", "641", "7.3%", "38.8%", "32.4%", "4.36", "13.9%", "80.8%", "5.7%"],
  ["フィリピン", "Philippines", "241", "6.6%", "31.5%", "27.0%", "4.27", "12.4%", "80.1%", "7.2%"],
  ["ブラジル", "Brazil", "261", "3.4%", "34.1%", "25.3%", "4.11", "14.2%", "74.7%", "5.5%"],
  ["日本", "Japan", "2,486", "0.0%", "13.4%", "10.4%", "4.05", "1.6%", "69.4%", "1.3%"],
  ["南アフリカ", "South Africa", "389", "4.1%", "29.3%", "24.4%", "3.90", "18.5%", "74.6%", "7.5%"],
  ["ニュージーランド", "New Zealand", "417", "8.9%", "25.4%", "20.9%", "3.80", "18.7%", "70.3%", "5.8%"],
  ["オーストラリア", "Australia", "1,719", "14.5%", "24.3%", "20.8%", "3.77", "20.7%", "71.3%", "4.7%"],
  ["スペイン", "Spain", "248", "5.6%", "31.9%", "27.4%", "3.67", "25.8%", "69.0%", "5.6%"],
  ["オランダ", "Netherlands", "127", "11.8%", "23.6%", "18.9%", "3.66", "22.8%", "74.0%", "7.6%"],
  ["米国", "US", "4,472", "15.0%", "23.1%", "18.9%", "3.65", "22.1%", "69.0%", "4.3%"],
  ["英国", "UK", "942", "14.9%", "21.5%", "17.7%", "3.61", "23.6%", "68.8%", "4.7%"],
  ["カナダ", "Canada", "908", "13.4%", "22.9%", "18.9%", "3.58", "24.3%", "68.1%", "3.5%"],
  ["アイルランド", "Ireland", "266", "16.2%", "19.5%", "17.3%", "3.28", "29.3%", "62.8%", "3.3%"],
  ["メキシコ", "Mexico", "116", "10.3%", "20.7%", "18.1%", "3.06", "33.6%", "55.2%", "4.1%"],
  ["アルゼンチン・チリ（合計）", "Argentina + Chile (combined)", "126", "7.1%", "23.8%", "15.9%", "2.89", "31.7%", "50.8%", "15.5%"],
  ["イタリア", "Italy", "110", "22.7%", "20.0%", "17.3%", "2.70", "41.8%", "49.1%", "9.5%"],
];

// [ja group, en group, sites, HTTP 202, llms.txt, JSON-LD, all 6, 6-item average, 0 items]
const WPSPLIT = [
  ["アルゼンチン・チリ：WordPress", "Argentina + Chile: WordPress", "49", "0", "38.8%", "89.8%", "28.6%", "4.86", "0.0%"],
  ["アルゼンチン・チリ：WordPress 以外", "Argentina + Chile: not WordPress", "77", "9", "14.3%", "26.0%", "7.8%", "1.64", "51.9%"],
  ["アルゼンチン・チリ：WordPress 以外（ステータス200のみ）", "Argentina + Chile: not WordPress (status 200 only)", "68", "0", "14.7%", "29.4%", "8.8%", "1.81", "48.5%"],
  ["アルゼンチン：WordPress", "Argentina: WordPress", "33", "0", "39.4%", "87.9%", "30.3%", "4.82", "0.0%"],
  ["アルゼンチン：WordPress 以外", "Argentina: not WordPress", "43", "2", "20.9%", "34.9%", "14.0%", "2.21", "39.5%"],
  ["チリ：WordPress 以外", "Chile: not WordPress", "34", "7", "5.9%", "14.7%", "0.0%", "0.91", "67.6%"],
  ["メキシコ：WordPress 以外", "Mexico: not WordPress", "50", "12", "4.0%", "10.0%", "2.0%", "0.70", "78.0%"],
  ["コロンビア：WordPress 以外", "Colombia: not WordPress", "42", "2", "16.7%", "26.2%", "7.1%", "1.86", "47.6%"],
  ["ブラジル：WordPress 以外", "Brazil: not WordPress", "61", "9", "19.7%", "27.9%", "13.1%", "1.82", "54.1%"],
  ["米国：WordPress", "US: WordPress", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["米国：WordPress 以外", "US: not WordPress", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["アルゼンチン・チリ以外の海外：WordPress", "Other overseas: WordPress", "10,032", "0", "33.1%", "92.5%", "28.0%", "4.87", "0.1%"],
  ["アルゼンチン・チリ以外の海外：WordPress 以外", "Other overseas: not WordPress", "3,194", "1,468", "5.4%", "8.6%", "2.4%", "0.58", "80.6%"],
  ["日本：WordPress", "Japan: WordPress", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
];

// [type, AR+CL, Argentina, Chile, Mexico, Colombia, Spain, Brazil, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "43.7%", "48.7%", "36.0%", "53.4%", "54.3%", "66.9%", "70.9%", "65.7%", "63.0%"],
  ["Organization", "39.7%", "46.1%", "30.0%", "48.3%", "50.6%", "60.5%", "64.8%", "55.4%", "54.4%"],
  ["ImageObject", "36.5%", "42.1%", "28.0%", "48.3%", "50.6%", "60.1%", "62.1%", "54.5%", "38.3%"],
  ["WebPage", "31.7%", "36.8%", "24.0%", "44.8%", "49.4%", "60.5%", "64.0%", "59.3%", "34.4%"],
  ["SearchAction", "28.6%", "31.6%", "24.0%", "43.1%", "40.7%", "59.7%", "62.8%", "56.8%", "28.9%"],
  ["BreadcrumbList", "23.0%", "25.0%", "20.0%", "33.6%", "29.6%", "39.9%", "42.5%", "44.5%", "43.4%"],
  ["PostalAddress", "21.4%", "23.7%", "18.0%", "20.7%", "27.2%", "29.4%", "28.4%", "24.3%", "16.4%"],
  ["ProfessionalService", "21.4%", "25.0%", "16.0%", "12.9%", "19.8%", "14.5%", "10.0%", "10.1%", "5.6%"],
  ["ReadAction", "18.3%", "18.4%", "18.0%", "25.0%", "21.0%", "37.1%", "38.7%", "38.3%", "8.5%"],
  ["ContactPoint", "16.7%", "18.4%", "14.0%", "10.3%", "14.8%", "15.7%", "15.3%", "12.5%", "6.5%"],
  ["Person", "12.7%", "14.5%", "10.0%", "16.4%", "16.0%", "18.1%", "17.6%", "15.6%", "10.2%"],
  ["FAQPage", "10.3%", "7.9%", "14.0%", "10.3%", "16.0%", "12.5%", "13.4%", "6.2%", "3.9%"],
  ["Offer", "10.3%", "11.8%", "8.0%", "4.3%", "11.1%", "10.1%", "7.7%", "5.9%", "3.1%"],
  ["Service", "9.5%", "11.8%", "6.0%", "6.9%", "11.1%", "11.3%", "10.3%", "6.6%", "3.5%"],
  ["GeoCoordinates", "9.5%", "11.8%", "6.0%", "12.9%", "9.9%", "17.3%", "10.7%", "12.1%", "3.7%"],
  ["AggregateRating", "5.6%", "5.3%", "6.0%", "2.6%", "4.9%", "6.9%", "5.7%", "4.6%", "0.2%"],
  ["LocalBusiness", "4.8%", "2.6%", "8.0%", "10.3%", "4.9%", "10.1%", "10.0%", "12.2%", "5.4%"],
];

// [items met, AR+CL, AR+CL (status 200 only), Argentina, Chile, Mexico, Colombia, Spain, Brazil, US, Japan]
const DIST = [
  ["0", "31.7%", "28.2%", "22.4%", "46.0%", "33.6%", "24.7%", "25.8%", "14.2%", "22.1%", "1.6%"],
  ["1", "4.8%", "4.3%", "3.9%", "6.0%", "3.4%", "4.9%", "2.4%", "2.3%", "2.5%", "4.8%"],
  ["2", "7.9%", "7.7%", "9.2%", "6.0%", "5.2%", "4.9%", "2.8%", "5.0%", "4.3%", "10.7%"],
  ["3", "7.1%", "7.7%", "10.5%", "2.0%", "4.3%", "2.5%", "0.8%", "4.2%", "3.6%", "15.4%"],
  ["4", "11.1%", "12.0%", "10.5%", "12.0%", "6.0%", "14.8%", "11.3%", "11.1%", "12.8%", "15.3%"],
  ["5", "21.4%", "23.1%", "22.4%", "20.0%", "29.3%", "25.9%", "29.4%", "37.9%", "35.7%", "41.8%"],
  ["6", "15.9%", "17.1%", "21.1%", "8.0%", "18.1%", "22.2%", "27.4%", "25.3%", "18.9%", "10.4%"],
];

const HEAD_JA = ["項目", "アルゼンチン・チリ（合計）", "アルゼンチン・チリ（ステータス200のみ）", "アルゼンチン", "チリ", "メキシコ", "コロンビア", "スペイン", "ブラジル", "米国", "日本", "アルゼンチン・チリ以外の海外"];
const HEAD_EN = ["Item", "Argentina + Chile", "Argentina + Chile (status 200 only)", "Argentina", "Chile", "Mexico", "Colombia", "Spain", "Brazil", "US", "Japan", "Other overseas"];

export default {
  slug: "research-ar-cl-web-agencies-ai-search-2026",
  targetQueries: [
    "アルゼンチン チリ Web制作会社 AI検索 対応状況 調査",
    "中南米 Web制作会社 AIクローラー ブロック 割合",
    "Argentina Chile web design agencies AI search readiness survey",
    "AI crawler blocking robots.txt Latin America agencies 2026",
    "agencias de diseño web Argentina Chile búsqueda con IA llms.txt estudio",
    "agencias web Argentina Chile robots.txt GPTBot bloqueo",
  ],
  related: ["research-mx-web-agencies-ai-search-2026", "research-es-web-agencies-ai-search-2026", "research-br-web-agencies-ai-search-2026", "research-ai-crawler-blocking-2026", "research-japan-vs-overseas-2026"],
  locales: {
    ja: {
      title: "アルゼンチン・チリのWeb制作会社126社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "アルゼンチン・チリのWeb制作会社の自社サイト126件を調査。AIボットをブロックしていたのは robots.txt があるサイトの15.5%で、米国4.3%の約3.6倍。llms.txt は23.8%で米国と同じ水準でした。",
      h1: "アルゼンチン・チリのWeb制作会社の自社サイト126件に見るAI検索への対応（2026年11月）",
      lead: "アルゼンチン（76件）とチリ（50件）のWeb制作会社の自社サイト計126件のトップページ・robots.txt・llms.txt を調べたところ、robots.txt でAIボットをブロックしていたのは robots.txt があるサイトの15.5%（84件中13件）で、米国（4.3%）・アルゼンチン・チリ以外の海外（5.0%）より高い割合でした（いずれも p<0.001）。ブロックしていたのはおもに学習用とされるボットで、GPTBot をブロックした12件はすべて OAI-SearchBot を許可していました。llms.txt は23.8%で米国（23.1%）と差がなく、JSON-LD（50.8%）は米国（69.0%）より低い値でした。2か国のあいだでも差があり、チリは6項目に1つも当てはまらないサイトが46.0%と、アルゼンチン（22.4%）の約2倍でした。",
      intro: [
        "公開：2026年12月13日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、中南米は[ブラジル](/guide/research-br-web-agencies-ai-search-2026)・[メキシコ](/guide/research-mx-web-agencies-ai-search-2026)に続くものです。2か国はそれぞれ到達100件未満のため、合計と国ごとの値を並べました。ボット別のブロックの全体像は[AIクローラーのブロック実態](/guide/research-ai-crawler-blocking-2026)、日本と海外全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とスペイン語版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "アルゼンチン・チリのWeb制作会社の自社サイトで robots.txt があるもののうち、AIボットをブロックしていたのは15.5%（84件中13件）でした。米国（4.3%）の約3.6倍、アルゼンチン・チリ以外の海外（5.0%）の約3.1倍で（いずれも p<0.001）、robots.txt があるサイトが30件以上ある22の国・地域でこれより高いのはマレーシア（16.7%）と韓国（15.6%）だけでした。アルゼンチンだけでは12.5%（56件中7件）です。",
            "ブロックされていたのは CCBot・GPTBot・ClaudeBot・Applebot-Extended などの学習用とされるボットで、13件中10件が同じ7つのボットの組み合わせでした。GPTBot をブロックしていた12件はすべて OAI-SearchBot を許可しており、OAI-SearchBot・Claude-SearchBot・PerplexityBot・Googlebot・Bingbot をブロックしていたサイトはありませんでした。",
            "llms.txt は23.8%（30件）で、米国（23.1%、p=0.85）・アルゼンチン・チリ以外の海外（26.4%、p=0.51）と差がなく、日本（13.4%）より高い値でした（p=0.001）。一方、JSON-LD は50.8%、6項目の平均は2.89で、到達100件以上の17か国と並べるとイタリアに次いで低い値です。チリは0項目が46.0%（アルゼンチン22.4%、p=0.005）で、WordPress のサイトは32.0%でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がアルゼンチンの制作会社サイト105件のうち76件、チリの80件のうち50件、計126件のトップページに到達できました。一般企業のサイト全体ではありません。比較には同じ調査のメキシコ（116件）・コロンビア（81件）・スペイン（248件）・ブラジル（261件）・米国（4,472件）・日本（2,486件）・アルゼンチン・チリ以外の海外（13,226件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：トップページがステータス202を返したのは9件（アルゼンチン2件・チリ7件）で、すべて WordPress 以外のサイトでした。この9件に JSON-LD はなく、llms.txt があったのは1件、robots.txt は2件でした。202のページはほとんどの項目が「なし」になるため、ステータス200のサイト（117件）だけの値も表に並べました。",
            "統計：差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。件数が小さいため、差が実際にあっても「差なし」になりやすい点に注意してください。30件未満の区分は載せていません。チリは robots.txt があるサイトが28件のため、チリだけのブロック率・言及率は「—」としました。チリの WordPress サイト（16件）、SEOプラグイン別（合計の WordPress 49件で最大の Yoast SEO も24件）、地域別（最大はブエノスアイレス市の18件）も同じ理由で載せていません。",
          ],
        },
        {
          heading: "結果：アルゼンチン・チリと他の地域の比較",
          paragraphs: [
            "2か国の合計では、llms.txt（23.8%）と6項目すべて（15.9%）は、米国（23.1%・18.9%、p=0.85・0.39）・アルゼンチン・チリ以外の海外（26.4%・21.9%、p=0.51・0.11）と統計的な差が見られませんでした。JSON-LD（50.8%）・canonical（57.1%）・meta description（57.9%）は米国・アルゼンチン・チリ以外の海外より低く（JSON-LD はいずれも p<0.001）、0項目のサイトが31.7%ありました（米国22.1%、p=0.011）。WordPress の割合（38.9%）は、比べた他の国（メキシコ・コロンビア・スペイン・ブラジル・米国・日本）のどれよりも低い値です（米国74.5%、p<0.001）。",
            "同じスペイン語圏と比べると、メキシコとは llms.txt（20.7%、p=0.56）・JSON-LD（55.2%、p=0.50）・0項目（33.6%、p=0.76）とも差が見られず、違ったのは WordPress の割合（56.9%、p=0.005）とAIボットのブロック率（4.1%、p=0.019）でした。コロンビアとは、検定したどの項目にも統計的な差は見られませんでした（AIボットのブロック率もコロンビア10.2%、p=0.46）。スペインは JSON-LD（69.0%、p=0.001）・6項目すべて（27.4%、p=0.013）で高く、ブラジルは llms.txt（34.1%、p=0.040）・JSON-LD（74.7%、p<0.001）で高い値でした。",
            "アルゼンチンとチリの間にも差がありました。チリは JSON-LD（40.0%、アルゼンチン57.9%、p=0.049）・meta description（44.0%・67.1%、p=0.010）・canonical（42.0%・67.1%、p=0.005）・robots.txt（56.0%・73.7%、p=0.039）が低く、0項目が46.0%（22.4%、p=0.005）、HTTP 202 が14.0%（2.6%、p=0.015）でした。llms.txt（16.0%・28.9%）の差は p=0.095 で有意ではありませんでした。チリの6項目の平均（2.20）と0項目の割合（46.0%）は、到達100件以上の17か国のどこよりも低い・高い値ですが、チリは50件と小さい点に注意が必要です。",
            "ステータス200のサイト（117件）だけで比べても、llms.txt は24.8%で米国（27.2%、p=0.57）と差がなく、JSON-LD（54.7%）は米国（81.1%）より低く、0項目（28.2%）は米国（8.8%）より多い値でした（いずれも p<0.001）。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（アルゼンチン・チリ84件・同ステータス200のみ82件・アルゼンチン56件・メキシコ74件・コロンビア59件・スペイン178件・ブラジル217件・米国3,404件・日本2,281件・アルゼンチン・チリ以外の海外10,386件。チリは28件で30件未満のため省略）。2026年11月12日集計。",
          },
        },
        {
          heading: "AIボットのブロック：ボット別",
          paragraphs: [
            "アルゼンチン・チリで robots.txt があるサイト84件について、ボットごとにトップページをブロックしている割合です。CCBot（15.5%）・GPTBot・ClaudeBot・Applebot-Extended（各14.3%）・anthropic-ai・Google-Extended・Bytespider（各13.1%）は、比べた他の国のどれよりも高い値でした。アルゼンチンだけでも12.5%（7件）で、米国（4.3%、p=0.011）・アルゼンチン・チリ以外の海外（5.0%、p=0.022）より高い割合です。質問時や検索用とされる OAI-SearchBot・Claude-SearchBot・PerplexityBot をブロックしていたサイトはなく、ChatGPT-User は1件でした。",
          ],
          table: {
            head: ["ボット", "アルゼンチン・チリ（件数）", "アルゼンチン・チリ", "アルゼンチン", "メキシコ", "コロンビア", "スペイン", "ブラジル", "米国", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（アルゼンチン・チリ84件・アルゼンチン56件・メキシコ74件・コロンビア59件・スペイン178件・ブラジル217件・米国3,404件・日本2,281件）。トップページ（/）に対する判定。件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "AIボットのどれかをブロックしていた13件のうち10件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の同じ7つをブロックしていました。残りは、5つのボットの組み合わせが2件（2通り）、ChatGPT-User・anthropic-ai・CCBot の3つが1件です。",
            "GPTBot をブロックしていた12件は、すべて OAI-SearchBot をブロックしていませんでした。",
            "13件はすべてステータス200で返ったサイトで、WordPress は4件、llms.txt もあったのは5件でした。",
            "robots.txt でAIボットの名前を挙げていたのは21件（robots.txt があるサイトの25.0%、米国8.8%）で、そのうち8件はどのAIボットもトップページをブロックしていませんでした。",
            "Googlebot・Bingbot をブロックしていたサイトはありませんでした。robots.txt に Sitemap の行があったのは、robots.txt があるサイトの82.1%でした。",
          ],
        },
        {
          heading: "17か国と並べたときの位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）に、アルゼンチン・チリの合計を加えて、6項目の平均の高い順に並べました。2か国の合計は国ではないため順位は参考ですが、6項目の平均（2.89）と JSON-LD（50.8%）はメキシコとイタリアの間に入り、AIボットのブロック率（15.5%）はこの表のどの国より高い値でした（表で最も高いイタリアは9.5%）。llms.txt（23.8%）は表の中ほどです。",
          ],
          table: {
            head: ["国", "到達件数", "HTTP 202", "llms.txt", "6項目すべて", "6項目の平均", "0項目", "JSON-LD", "AIボットをブロック"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国と、アルゼンチン・チリの合計（126件）。6項目の平均の高い順。「AIボットをブロック」の分母は robots.txt があるサイト。2026年11月12日集計。",
          },
        },
        {
          heading: "WordPress かどうか",
          paragraphs: [
            "アルゼンチン・チリの WordPress のサイト49件は、llms.txt 38.8%・JSON-LD 89.8%・6項目の平均4.86で、0項目のサイトはなく、87.8%が4項目以上でした。llms.txt は米国（30.1%、p=0.19）・スペイン（42.5%、p=0.64）・ブラジル（38.5%、p=0.97）・アルゼンチン・チリ以外の海外（33.1%、p=0.40）の WordPress サイトと統計的な差がなく、日本の WordPress サイト（14.0%）より高い値でした（p<0.001）。",
            "WordPress 以外のサイト77件は、llms.txt 14.3%・JSON-LD 26.0%・0項目51.9%でした。米国（2.5%・3.2%・86.6%）やアルゼンチン・チリ以外の海外（5.4%・8.6%・80.6%）の WordPress 以外のサイトより項目が見つかる割合が高く（いずれも p≦0.001）、メキシコの WordPress 以外のサイトより0項目が少ない値でした（78.0%、p=0.003）。コロンビア・ブラジルの WordPress 以外のサイトとはほぼ同じです。ステータス200の WordPress 以外のサイト（68件）だけでも llms.txt は14.7%で、米国の同じ区分（6.2%）より高い値でした（p=0.012）。0項目の40件はすべて WordPress 以外で、7件がステータス202、33件がステータス200でした。",
            "チリの WordPress 以外のサイト34件は、llms.txt 5.9%・JSON-LD 14.7%・0項目67.6%で、アルゼンチンの WordPress 以外のサイト43件（20.9%・34.9%・39.5%）より低い値でした（0項目 p=0.014）。2か国の差の多くは、WordPress 以外のサイトの中身の違いから来ています。",
          ],
          table: {
            head: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: WPSPLIT.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。チリの WordPress（16件）は30件未満のため省略。",
          },
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、WebSite（43.7%）・Organization（39.7%）・ImageObject（36.5%）・WebPage（31.7%）が多く、いずれもメキシコ・コロンビア・スペイン・ブラジル・米国・日本のどれよりも低い値でした。これらは WordPress のSEOプラグインがよく出す型で、WordPress の割合の低さが表れています。一方、ProfessionalService（21.4%）・ContactPoint（16.7%）・Offer（10.3%）は米国（10.1%・12.5%・5.9%）より高く、FAQPage（10.3%）も米国（6.2%）より高い値でした。JSON-LD があった64件で、JSON として読み込めないものはありませんでした。",
          ],
          table: {
            head: ["@type", "アルゼンチン・チリ", "アルゼンチン", "チリ", "メキシコ", "コロンビア", "スペイン", "ブラジル", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。アルゼンチン・チリ126件・アルゼンチン76件・チリ50件・メキシコ116件・コロンビア81件・スペイン248件・ブラジル261件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "アルゼンチン・チリの合計は「0項目」（31.7%）が最も多く、次が「5項目」（21.4%）と「6項目」（15.9%）でした。アルゼンチンは0項目（22.4%）・5項目（22.4%）・6項目（21.1%）がほぼ同じ割合で、2〜3項目も合わせて19.7%あります。チリは0項目が46.0%で、6項目は8.0%でした。",
          ],
          table: {
            head: ["当てはまる項目数", "アルゼンチン・チリ", "アルゼンチン・チリ（ステータス200のみ）", "アルゼンチン", "チリ", "メキシコ", "コロンビア", "スペイン", "ブラジル", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。アルゼンチン・チリ126件（ステータス200のみ117件）、アルゼンチン76件、チリ50件、メキシコ116件、コロンビア81件、スペイン248件、ブラジル261件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "llms.txt の中身と、5項目のサイトに欠けていたもの",
          list: [
            "llms.txt があった30件の行数の中央値は61行でした。llms-full.txt があったのは2件（1.6%）です。",
            "6項目のうち5項目を満たしたサイトは27件で、そのうち20件は欠けていた1項目が llms.txt でした。",
          ],
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "アルゼンチン・チリのWeb制作会社の自社サイトで robots.txt があるもののうち15.5%がAIボットをブロックしていた（米国4.3%、日本1.3%）（Nurevo AEO 調査、2026年11月、84件）。",
            "アルゼンチン・チリのWeb制作会社の自社サイトで GPTBot をブロックしていた12件は、すべて OAI-SearchBot を許可していた（Nurevo AEO 調査、2026年11月）。",
            "アルゼンチン・チリのWeb制作会社の自社サイトの23.8%に llms.txt があり、米国（23.1%）と統計的な差はなかった（Nurevo AEO 調査、2026年11月、126件）。",
            "チリのWeb制作会社の自社サイトの46.0%は、AI検索に関わる6項目に1つも当てはまらなかった（アルゼンチン22.4%）（Nurevo AEO 調査、2026年11月、50件）。",
            "アルゼンチン・チリのWeb制作会社の WordPress サイトの38.8%に llms.txt があり、米国（30.1%）・スペイン（42.5%）の WordPress サイトと統計的な差はなかった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、両国の制作会社全体を代表する標本ではありません。到達件数（アルゼンチン76件・チリ50件）は小さく、ブロックしていたサイトは13件です。地域ごとの分析は行っていません。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（アルゼンチン29件・チリ30件、収集リストの31.9%）は除いています。HTTP 202 を返した9件は、ボット対策などで実際のトップページとは違うページを見ている可能性があります。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "ブロックしていた13件のうち10件が同じ7つのボットの組み合わせだったことから、同じテンプレートやホスティングの設定が使われている可能性がありますが、この調査では確かめていません。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。アルゼンチン・チリの制作会社サイトは、llms.txt では米国と同じ水準でしたが、AIボットのブロック率は米国の3倍を超えていました。ブロックの多くは学習用とされるボットに限られ、OAI-SearchBot などの検索用とされるボットは許可されていたため、「AIの学習には使わせないが、AI検索には出たい」という使い分けとも読めます。ただ、13件という小さい数で、同じ組み合わせが多いことから、個々の判断ではなく共通の設定の影響の可能性もあります。どのボットをブロックするかは各サイトの判断です。JSON-LD などの基本的な項目の低さは、WordPress の割合の低さと、WordPress 以外のサイトの中身（とくにチリ）から来ていました。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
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
        { q: "アルゼンチン・チリの制作会社サイトはAIクローラーをブロックしていますか？", a: "robots.txt があるサイトの15.5%（84件中13件）がブロックしており、米国（4.3%）より高い割合でした。ブロックされていたのはおもに学習用とされるボットで、GPTBot をブロックした12件はすべて OAI-SearchBot を許可していました（2026年11月、制作会社の自社サイト）。" },
        { q: "llms.txt はどのくらい置かれていますか？", a: "2か国の合計で23.8%（アルゼンチン28.9%・チリ16.0%）で、米国（23.1%）と統計的な差はなく、日本（13.4%）より高い値でした。WordPress のサイトだけでは38.8%でした。" },
        { q: "アルゼンチンとチリで違いはありますか？", a: "チリは JSON-LD（40.0%）・meta description・canonical・robots.txt がアルゼンチンより低く、6項目に1つも当てはまらないサイトが46.0%（アルゼンチン22.4%）でした。差の多くは WordPress 以外のサイトから来ていました。" },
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
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。WordPress は WordPress Foundation の商標です。ボット名は各社の商標です。個別の会社名・ドメインは公開していません。",
    },
    en: {
      title: "AI Search Readiness of 126 Argentine and Chilean Web Agency Sites (2026) | Nurevo",
      description: "126 web agency sites in Argentina and Chile: 15.5% of those with a robots.txt block an AI bot, about 3.6 times the US (4.3%). llms.txt, at 23.8%, is level with the US.",
      h1: "AI search readiness of web design agencies in Argentina and Chile: 126 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 126 web design agencies' own websites in Argentina (76) and Chile (50). 15.5% of the sites with a robots.txt (13 of 84) blocked an AI bot, more than the US (4.3%) and all other overseas agencies (5.0%) (both p<0.001). The bots blocked were mostly those described as training crawlers, and all 12 sites blocking GPTBot left OAI-SearchBot unblocked. 23.8% had an llms.txt, level with the US (23.1%), while JSON-LD (50.8%) was below the US (69.0%). The two countries also differed: in Chile, 46.0% of sites met none of our six AI-search items, about twice Argentina's 22.4%.",
      intro: [
        "Published 13 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports, following [Brazil](/guide/research-br-web-agencies-ai-search-2026) and [Mexico](/guide/research-mx-web-agencies-ai-search-2026) in Latin America. Each country has fewer than 100 reached sites, so we show the combined figures alongside each country. For AI crawler blocking across all countries, see [AI crawler blocking by bot](/guide/research-ai-crawler-blocking-2026); for Japan against all overseas agencies, see [this report](/guide/research-japan-vs-overseas-2026). A Spanish version is also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Among web agency websites in Argentina and Chile with a robots.txt, 15.5% (13 of 84) blocked an AI bot — about 3.6 times the US (4.3%) and 3.1 times all other overseas agencies (5.0%) (both p<0.001). Of the 22 countries and regions with 30+ robots.txt files in our survey, only Malaysia (16.7%) and South Korea (15.6%) were higher. Argentina alone: 12.5% (7 of 56).",
            "The bots blocked were those generally described as training crawlers, such as CCBot, GPTBot, ClaudeBot and Applebot-Extended; 10 of the 13 sites blocked the same set of seven. All 12 sites blocking GPTBot left OAI-SearchBot unblocked, and no site blocked OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot or Bingbot.",
            "23.8% (30) had an llms.txt, not significantly different from the US (23.1%, p=0.85) or other overseas agencies (26.4%, p=0.51), and higher than Japan (13.4%, p=0.001). But JSON-LD was 50.8% and the six-item average 2.89 — second-lowest after Italy when set against the 17 countries with 100+ sites. In Chile, 46.0% met no items (Argentina 22.4%, p=0.005), and 32.0% of sites ran WordPress.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the agency sites listed as Argentina in our collection list, 76 of 105 home pages could be reached; for Chile, 50 of 80 — 126 in all. This is not a sample of all business websites. For comparison we use the same survey's Mexico (116), Colombia (81), Spain (248), Brazil (261), the US (4,472), Japan (2,486) and all overseas sites except Argentina and Chile (13,226).",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of the 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: 9 home pages (2 in Argentina, 7 in Chile) answered with status 202, all non-WordPress. None of the 9 had JSON-LD; 1 had an llms.txt and 2 a robots.txt. A 202 page scores \"no\" on almost every item, so the tables also show figures for the 117 status-200 sites only.",
            "Statistics: differences were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. The counts are small, so real differences may not reach significance. Groups under 30 sites are not shown. Chile has 28 sites with a robots.txt, so Chile-only blocking and naming rates are shown as \"—\". For the same reason we do not show Chile's WordPress sites (16), SEO plugins (the largest, Yoast SEO, has 24 of the 49 WordPress sites) or regions (the largest, the City of Buenos Aires, has 18).",
          ],
        },
        {
          heading: "Results: Argentina and Chile compared with other groups",
          paragraphs: [
            "Combined, llms.txt (23.8%) and all six items (15.9%) showed no statistically significant difference from the US (23.1%, 18.9%; p=0.85, 0.39) or other overseas agencies (26.4%, 21.9%; p=0.51, 0.11). JSON-LD (50.8%), canonical links (57.1%) and meta descriptions (57.9%) were below the US and other overseas agencies (JSON-LD p<0.001 for both), and 31.7% of sites met no items (US 22.1%, p=0.011). The WordPress share (38.9%) was lower than any other country compared (Mexico, Colombia, Spain, Brazil, the US, Japan; US 74.5%, p<0.001).",
            "Among Spanish-speaking countries, there was no significant difference from Mexico on llms.txt (20.7%, p=0.56), JSON-LD (55.2%, p=0.50) or zero-item sites (33.6%, p=0.76); the differences were the WordPress share (56.9%, p=0.005) and AI bot blocking (4.1%, p=0.019). Against Colombia, none of the tested items differed significantly (AI bot blocking in Colombia: 10.2%, p=0.46). Spain was higher on JSON-LD (69.0%, p=0.001) and all six items (27.4%, p=0.013); Brazil on llms.txt (34.1%, p=0.040) and JSON-LD (74.7%, p<0.001).",
            "Argentina and Chile also differed from each other. Chile was lower on JSON-LD (40.0% vs Argentina 57.9%, p=0.049), meta descriptions (44.0% vs 67.1%, p=0.010), canonical links (42.0% vs 67.1%, p=0.005) and robots.txt (56.0% vs 73.7%, p=0.039), with 46.0% zero-item sites (22.4%, p=0.005) and 14.0% HTTP 202 responses (2.6%, p=0.015). The llms.txt gap (16.0% vs 28.9%) was not significant (p=0.095). Chile's six-item average (2.20) is lower, and its zero-item share (46.0%) higher, than any of the 17 countries with 100+ sites — but Chile has only 50 sites.",
            "Among status-200 sites only (117), llms.txt was 24.8%, level with the US (27.2%, p=0.57); JSON-LD (54.7%) was still below the US (81.1%) and zero-item sites (28.2%) above it (8.8%) (both p<0.001).",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. The base for \"blocks\" and \"names an AI bot\" is sites with a robots.txt (Argentina + Chile 84, status 200 only 82, Argentina 56, Mexico 74, Colombia 59, Spain 178, Brazil 217, US 3,404, Japan 2,281, other overseas 10,386; Chile has 28, under 30, so not shown). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "AI bot blocking by bot",
          paragraphs: [
            "For the 84 sites in Argentina and Chile with a robots.txt, the share blocking each bot from the home page. CCBot (15.5%), GPTBot, ClaudeBot and Applebot-Extended (14.3% each), and anthropic-ai, Google-Extended and Bytespider (13.1% each) were higher than in any other country compared. Argentina alone was 12.5% (7 sites), above the US (4.3%, p=0.011) and other overseas agencies (5.0%, p=0.022). No site blocked OAI-SearchBot, Claude-SearchBot or PerplexityBot, which are described as search or user-request crawlers; 1 blocked ChatGPT-User.",
          ],
          table: {
            head: ["Bot", "Argentina + Chile (sites)", "Argentina + Chile", "Argentina", "Mexico", "Colombia", "Spain", "Brazil", "US", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Argentina + Chile 84, Argentina 56, Mexico 74, Colombia 59, Spain 178, Brazil 217, US 3,404, Japan 2,281). Judged for the home page (/). Counts are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "10 of the 13 sites blocking any AI bot blocked the same seven: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended. Of the rest, 2 blocked five bots (two different sets) and 1 blocked three (ChatGPT-User, anthropic-ai and CCBot).",
            "All 12 sites blocking GPTBot left OAI-SearchBot unblocked.",
            "All 13 answered with status 200; 4 ran WordPress and 5 also had an llms.txt.",
            "21 sites (25.0% of sites with a robots.txt; US 8.8%) named an AI bot; 8 of them blocked none of the AI bots from the home page.",
            "No site blocked Googlebot or Bingbot. 82.1% of robots.txt files included a Sitemap line.",
          ],
        },
        {
          heading: "Alongside the 17 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan), plus Argentina and Chile combined, sorted by six-item average. The combined figure is not a country, so treat its position as indicative: its six-item average (2.89) and JSON-LD (50.8%) fall between Mexico and Italy, and its AI bot blocking rate (15.5%) is higher than any country in the table (the highest, Italy, is 9.5%). Its llms.txt share (23.8%) sits mid-table.",
          ],
          table: {
            head: ["Country", "Reached", "HTTP 202", "llms.txt", "All 6 items", "6-item average", "No items", "JSON-LD", "Blocks an AI bot"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100+ reached sites, plus Argentina and Chile combined (126). By six-item average. The base for \"blocks an AI bot\" is sites with a robots.txt. Aggregated 12 November 2026.",
          },
        },
        {
          heading: "WordPress or not",
          paragraphs: [
            "The 49 WordPress sites in Argentina and Chile had llms.txt 38.8%, JSON-LD 89.8% and a six-item average of 4.86; none scored zero and 87.8% met four or more items. Their llms.txt share was not significantly different from WordPress agency sites in the US (30.1%, p=0.19), Spain (42.5%, p=0.64), Brazil (38.5%, p=0.97) or other overseas countries (33.1%, p=0.40), and higher than Japanese WordPress sites (14.0%, p<0.001).",
            "The 77 non-WordPress sites had llms.txt 14.3%, JSON-LD 26.0% and 51.9% zero-item sites. That is better than non-WordPress sites in the US (2.5%, 3.2%, 86.6%) and other overseas countries (5.4%, 8.6%, 80.6%) (all p≤0.001), with fewer zero-item sites than Mexico's non-WordPress sites (78.0%, p=0.003), and about the same as non-WordPress sites in Colombia and Brazil. Among the 68 non-WordPress sites answering 200, llms.txt was 14.7%, above the same US group (6.2%, p=0.012). All 40 zero-item sites were non-WordPress: 7 answered 202 and 33 answered 200.",
            "Chile's 34 non-WordPress sites had llms.txt 5.9%, JSON-LD 14.7% and 67.6% zero-item sites, below Argentina's 43 (20.9%, 34.9%, 39.5%; zero items p=0.014). Most of the gap between the two countries comes from what their non-WordPress sites contain.",
          ],
          table: {
            head: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: WPSPLIT.map(([, en, ...v]) => [en, ...v]),
            caption: "Reached sites split by WordPress or not. Chile's WordPress sites (16) are under 30 and not shown.",
          },
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common home-page JSON-LD types were WebSite (43.7%), Organization (39.7%), ImageObject (36.5%) and WebPage (31.7%) — each lower than in Mexico, Colombia, Spain, Brazil, the US or Japan. These are the types WordPress SEO plugins typically output, so the gap mirrors the low WordPress share. ProfessionalService (21.4%), ContactPoint (16.7%) and Offer (10.3%), on the other hand, were above the US (10.1%, 12.5%, 5.9%), as was FAQPage (10.3% vs 6.2%). None of the 64 sites with JSON-LD had a block that failed to parse.",
          ],
          table: {
            head: ["@type", "Argentina + Chile", "Argentina", "Chile", "Mexico", "Colombia", "Spain", "Brazil", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types counted). Argentina + Chile 126, Argentina 76, Chile 50, Mexico 116, Colombia 81, Spain 248, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "Combined, zero items is the most common score (31.7%), followed by five (21.4%) and six (15.9%). In Argentina, zero (22.4%), five (22.4%) and six (21.1%) are about equal, with two or three items together at 19.7%. In Chile, 46.0% score zero and 8.0% score six.",
          ],
          table: {
            head: ["Items met", "Argentina + Chile", "Argentina + Chile (status 200 only)", "Argentina", "Chile", "Mexico", "Colombia", "Spain", "Brazil", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Argentina + Chile 126 (status 200 only 117), Argentina 76, Chile 50, Mexico 116, Colombia 81, Spain 248, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "llms.txt contents and what five-item sites were missing",
          list: [
            "The median llms.txt among the 30 sites that had one was 61 lines. 2 sites (1.6%) had an llms-full.txt.",
            "27 sites met five of the six items; for 20 of them the missing item was the llms.txt.",
          ],
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, provided you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "15.5% of web design agencies' own websites in Argentina and Chile with a robots.txt blocked an AI bot (US 4.3%, Japan 1.3%) (Nurevo AEO survey, November 2026, 84 sites).",
            "All 12 Argentine and Chilean web agency websites that blocked GPTBot left OAI-SearchBot unblocked (Nurevo AEO survey, November 2026).",
            "23.8% of web agency websites in Argentina and Chile had an llms.txt, not significantly different from the US (23.1%) (Nurevo AEO survey, November 2026, 126 sites).",
            "46.0% of Chilean web agency websites met none of six AI-search items checked (Argentina 22.4%) (Nurevo AEO survey, November 2026, 50 sites).",
            "38.8% of Argentine and Chilean web agencies' WordPress sites had an llms.txt, not significantly different from WordPress agency sites in the US (30.1%) or Spain (42.5%) (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not all business websites. Country comes from our collection list, which is not a representative sample of agencies in either country. The reached counts (Argentina 76, Chile 50) are small, and only 13 sites blocked an AI bot. We did not analyse by region.",
            "Only the home page was examined. robots.txt is judged for the home page (/); partial blocks and firewall or CDN blocking are not counted. We checked whether an llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (29 in Argentina, 30 in Chile; 31.9% of the list) are excluded. The 9 sites answering 202 may have served something other than their real home page, for example because of bot protection. Content or structured data added by JavaScript is not counted, so non-WordPress figures may be understated.",
            "10 of the 13 blocking sites used the same seven-bot set, which may point to a shared template or hosting setting; this survey did not check that.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This section is our interpretation. Agency websites in Argentina and Chile were level with the US on llms.txt, but blocked AI bots at more than three times the US rate. The blocking was mostly limited to bots described as training crawlers, with search crawlers such as OAI-SearchBot left open — which can be read as \"don't train on us, but do show us in AI search\". With only 13 sites, and most using the same set, it may also reflect a shared default rather than individual choices. Which bots to block is each site's own decision. The lower figures on basics such as JSON-LD come from the low WordPress share and from what non-WordPress sites contain (especially in Chile). Having these items in place does not guarantee appearing in AI answers.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and adds business facts to structured data. Agencies that want to roll it out across clients' sites can see the [partner programme](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Do agency websites in Argentina and Chile block AI crawlers?", a: "15.5% of sites with a robots.txt (13 of 84) blocked an AI bot, more than the US (4.3%). The bots blocked were mostly training crawlers, and all 12 sites blocking GPTBot left OAI-SearchBot unblocked (November 2026, agencies' own websites)." },
        { q: "How common is llms.txt?", a: "23.8% combined (Argentina 28.9%, Chile 16.0%), not significantly different from the US (23.1%) and higher than Japan (13.4%). Among WordPress sites only, 38.8%." },
        { q: "Is there a difference between Argentina and Chile?", a: "Chile was lower than Argentina on JSON-LD (40.0%), meta descriptions, canonical links and robots.txt, and 46.0% of Chilean sites met none of the six items (Argentina 22.4%). Most of the gap comes from non-WordPress sites." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's AI readiness",
        body: "The free check shows your llms.txt, structured data and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). WordPress is a trademark of the WordPress Foundation; bot names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
