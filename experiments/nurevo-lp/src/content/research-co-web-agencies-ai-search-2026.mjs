// Content page: research report (country report: Colombia). AI search readiness
// of Colombian web design agencies' own websites, compared with Mexico, Spain,
// Argentina, Chile, Brazil, the US, Japan and all other overseas agencies.
// November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Colombia totals match
// summary.byCountry.CO: 81 reached, llms.txt 30.9%, JSON-LD 60.5%, WordPress
// 48.1%, AI bot blocked 10.2%, 6-item average 3.4). Country = the "co" field of
// our collection list (CO; 123 listed, 42 not reached). Do not add a figure
// that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// HTTP 202: only 2 Colombian home pages (2.5% of reached), both non-WordPress,
// with no JSON-LD, llms.txt or robots.txt. "Status 200 only" = 79 sites.
// Score 0: 20 sites, all non-WordPress (2 answering 202, 18 answering 200).
// "Other overseas" = all non-Japan sites except Colombia (13,271 reached;
// 10,411 with robots.txt). 18-country ranks = the 17 countries with 100+
// reached sites plus Colombia (81).
// Chi-square (2x2, no continuity correction), Colombia vs: US llms.txt p=0.10,
// JSON-LD p=0.10, WordPress p<0.001, all 6 p=0.45, 0 items p=0.58, 202 p=0.002,
// canonical p=0.040, FAQPage p<0.001, names an AI bot p<0.001; Spain llms.txt
// p=0.87, JSON-LD p=0.16, WordPress p=0.002, names p=0.002; Mexico llms.txt
// p=0.10, 202 p=0.034, names p=0.010; Argentina all n.s. (names p=0.19);
// Chile JSON-LD p=0.022, all 6 p=0.034, 0 items p=0.012; Brazil llms.txt
// p=0.59, JSON-LD p=0.013, WordPress p<0.001, 0 items p=0.027, names p<0.001;
// Japan llms.txt p<0.001, all 6 p=0.001; other overseas llms.txt p=0.36,
// JSON-LD p=0.021, WordPress p<0.001, all 6 p=0.93, FAQPage p=0.038, names
// p<0.001.
// Status 200 only, Colombia 79 vs US 3,801: llms.txt 31.6% vs 27.2% p=0.37,
// JSON-LD 62.0% vs 81.1% p<0.001, 0 items 22.8% vs 8.8% p<0.001; vs other
// overseas 11,796: llms.txt 29.6% p=0.70, JSON-LD 81.1% p<0.001, 0 items 9.9%
// p<0.001; vs Spain 234 JSON-LD 73.1% p=0.063.
// AI bot blocking (Fisher's exact test): US p=0.044, Spain 0.24, Mexico 0.18,
// Argentina 0.77, Brazil 0.23, other overseas 0.12, Japan p<0.001.
// WordPress only: Colombia 39 — llms.txt 46.2% vs US WP 30.1% p=0.030, other
// overseas WP 33.1% p=0.083, Spain WP p=0.68, Mexico WP p=0.19, Argentina WP
// p=0.56, Brazil WP p=0.37, Japan WP p<0.001; all 6 vs US WP p=0.058.
// Non-WordPress, status 200 only: Colombia 40 vs US 468 llms.txt p=0.008,
// JSON-LD p<0.001, 0 items p<0.001; vs other overseas 1,754 llms.txt p=0.12,
// JSON-LD p=0.056, 0 items p=0.005; vs Brazil 52 / Argentina 41 all n.s.
// Groups under 30 sites are not shown: Yoast 18, Rank Math 15, AIOSEO 3, none
// detected 3 (Colombian WordPress sites); .co + .com.co 29; Medellín area 10
// reached; Chile AI bot blocking (28 with robots.txt).
// Region: Bogotá (any listing containing "Bogotá") 46 listed / 32 reached;
// other named cities 72 / 46; blank 5 / 3. Bogotá vs others: llms.txt p=0.18,
// all 6 p=0.15, 0 items p=0.24, JSON-LD p=0.74.
// Spanish translation: src/content/research-co-web-agencies-ai-search-2026/es.json

// [ja label, en label, Colombia, Mexico, Spain, Argentina, Chile, Brazil, US, Japan, other overseas (excl. Colombia)]
const COMPARE = [
  ["到達件数", "Sites reached", "81", "116", "248", "76", "50", "261", "4,472", "2,486", "13,271"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "2.5%", "10.3%", "5.6%", "2.6%", "14.0%", "3.4%", "15.0%", "0.0%", "11.1%"],
  ["WordPress", "WordPress", "48.1%", "56.9%", "67.3%", "43.4%", "32.0%", "76.6%", "74.5%", "92.3%", "75.7%"],
  ["llms.txt", "llms.txt", "30.9%", "20.7%", "31.9%", "28.9%", "16.0%", "34.1%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "2.5%", "1.7%", "3.6%", "2.6%", "0.0%", "3.4%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "60.5%", "55.2%", "69.0%", "57.9%", "40.0%", "74.7%", "69.0%", "69.4%", "72.1%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.0%", "1.6%", "1.2%", "0.0%", "0.0%", "1.5%", "1.6%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "56.8%", "51.7%", "62.9%", "53.9%", "38.0%", "68.2%", "59.4%", "58.9%", "63.6%"],
  ["FAQPage", "FAQPage", "16.0%", "10.3%", "12.5%", "7.9%", "14.0%", "13.4%", "6.2%", "3.9%", "9.3%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "19.8%", "20.7%", "22.2%", "19.7%", "10.0%", "16.5%", "19.1%", "7.8%", "19.6%"],
  ["meta description", "Meta description", "69.1%", "56.9%", "65.7%", "67.1%", "44.0%", "77.4%", "68.0%", "90.7%", "71.5%"],
  ["Open Graph", "Open Graph", "66.7%", "56.9%", "67.3%", "65.8%", "44.0%", "78.9%", "69.1%", "81.3%", "72.4%"],
  ["canonical", "Canonical link", "64.2%", "61.2%", "70.6%", "67.1%", "42.0%", "79.7%", "74.3%", "84.6%", "76.5%"],
  ["robots.txt", "robots.txt", "72.8%", "63.8%", "71.8%", "73.7%", "56.0%", "83.1%", "76.1%", "91.8%", "78.4%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "10.2%", "4.1%", "5.6%", "12.5%", "—", "5.5%", "4.3%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "32.2%", "13.5%", "14.0%", "21.4%", "—", "13.4%", "8.8%", "2.5%", "11.6%"],
  ["robots.txt に Sitemap の行", "Sitemap line in robots.txt", "96.6%", "95.9%", "87.6%", "85.7%", "—", "88.5%", "82.6%", "92.4%", "86.8%"],
  ["6項目の平均", "6-item average", "3.44", "3.06", "3.67", "3.34", "2.20", "4.11", "3.65", "4.05", "3.83"],
  ["5項目以上", "5+ items", "48.1%", "47.4%", "56.9%", "43.4%", "28.0%", "63.2%", "54.6%", "52.2%", "58.2%"],
  ["6項目すべて", "All 6 items", "22.2%", "18.1%", "27.4%", "21.1%", "8.0%", "25.3%", "18.9%", "10.4%", "21.8%"],
  ["0項目", "No items", "24.7%", "33.6%", "25.8%", "22.4%", "46.0%", "14.2%", "22.1%", "1.6%", "19.6%"],
];

// [ja, en, reached, HTTP 202, llms.txt, all 6, 6-item average, 0 items, JSON-LD, AI bot blocked]  17 countries with 100+ reached + Colombia, by 6-item average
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
  ["コロンビア（参考：81件）", "Colombia (reference: 81 sites)", "81", "2.5%", "30.9%", "22.2%", "3.44", "24.7%", "60.5%", "10.2%"],
  ["アイルランド", "Ireland", "266", "16.2%", "19.5%", "17.3%", "3.28", "29.3%", "62.8%", "3.3%"],
  ["メキシコ", "Mexico", "116", "10.3%", "20.7%", "18.1%", "3.06", "33.6%", "55.2%", "4.1%"],
  ["イタリア", "Italy", "110", "22.7%", "20.0%", "17.3%", "2.70", "41.8%", "49.1%", "9.5%"],
];

// [ja group, en group, sites, HTTP 202, llms.txt, JSON-LD, all 6, 6-item average, 0 items]
const WPSPLIT = [
  ["コロンビア：WordPress", "Colombia: WordPress", "39", "0", "46.2%", "97.4%", "38.5%", "5.15", "0.0%"],
  ["コロンビア：WordPress 以外", "Colombia: not WordPress", "42", "2", "16.7%", "26.2%", "7.1%", "1.86", "47.6%"],
  ["メキシコ：WordPress", "Mexico: WordPress", "66", "0", "33.3%", "89.4%", "30.3%", "4.85", "0.0%"],
  ["メキシコ：WordPress 以外", "Mexico: not WordPress", "50", "12", "4.0%", "10.0%", "2.0%", "0.70", "78.0%"],
  ["スペイン：WordPress", "Spain: WordPress", "167", "0", "42.5%", "97.0%", "37.7%", "5.11", "0.0%"],
  ["スペイン：WordPress 以外", "Spain: not WordPress", "81", "14", "9.9%", "11.1%", "6.2%", "0.72", "79.0%"],
  ["アルゼンチン：WordPress", "Argentina: WordPress", "33", "0", "39.4%", "87.9%", "30.3%", "4.82", "0.0%"],
  ["ブラジル：WordPress", "Brazil: WordPress", "200", "0", "38.5%", "89.0%", "29.0%", "4.80", "2.0%"],
  ["米国：WordPress", "US: WordPress", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["米国：WordPress 以外", "US: not WordPress", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["コロンビア以外の海外：WordPress", "Other overseas: WordPress", "10,042", "0", "33.1%", "92.4%", "28.0%", "4.87", "0.1%"],
  ["日本：WordPress", "Japan: WordPress", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
];

// [ja group, en group, sites, llms.txt, JSON-LD, all 6, 6-item average, 0 items]  non-WordPress sites answering status 200
const NONWP200 = [
  ["コロンビア", "Colombia", "40", "17.5%", "27.5%", "7.5%", "1.95", "45.0%"],
  ["アルゼンチン", "Argentina", "41", "22.0%", "36.6%", "14.6%", "2.32", "36.6%"],
  ["ブラジル", "Brazil", "52", "23.1%", "32.7%", "15.4%", "2.13", "46.2%"],
  ["メキシコ", "Mexico", "38", "5.3%", "13.2%", "2.6%", "0.92", "71.1%"],
  ["スペイン", "Spain", "67", "11.9%", "13.4%", "7.5%", "0.87", "74.6%"],
  ["米国", "US", "468", "6.2%", "7.9%", "1.5%", "0.65", "71.2%"],
  ["コロンビア以外の海外", "Other overseas", "1,754", "10.0%", "16.2%", "4.6%", "1.07", "66.1%"],
];

// [bot, Colombia blocked, Colombia %, Mexico %, Spain %, Argentina %, Brazil %, US %, Japan %]  base = sites with robots.txt (CO 59 / MX 74 / ES 178 / AR 56 / BR 217 / US 3,404 / JP 2,281)
const BOTS = [
  ["CCBot", "5", "8.5%", "2.7%", "5.6%", "12.5%", "5.5%", "4.1%", "1.1%"],
  ["Bytespider", "5", "8.5%", "4.1%", "5.6%", "8.9%", "5.1%", "4.1%", "1.1%"],
  ["Applebot-Extended", "5", "8.5%", "1.4%", "5.1%", "10.7%", "4.1%", "3.3%", "1.0%"],
  ["GPTBot", "4", "6.8%", "4.1%", "5.1%", "10.7%", "5.1%", "3.8%", "1.2%"],
  ["ClaudeBot", "4", "6.8%", "2.7%", "4.5%", "10.7%", "4.6%", "3.5%", "1.0%"],
  ["anthropic-ai", "4", "6.8%", "2.7%", "3.9%", "10.7%", "4.1%", "3.4%", "1.0%"],
  ["Google-Extended", "4", "6.8%", "1.4%", "4.5%", "10.7%", "4.6%", "3.6%", "1.1%"],
  ["OAI-SearchBot", "1", "1.7%", "0.0%", "1.1%", "0.0%", "0.5%", "0.3%", "0.0%"],
  ["ChatGPT-User", "0", "0.0%", "1.4%", "1.1%", "1.8%", "0.5%", "0.4%", "0.1%"],
  ["PerplexityBot", "0", "0.0%", "1.4%", "1.1%", "0.0%", "0.5%", "0.3%", "0.1%"],
  ["Claude-SearchBot", "0", "0.0%", "0.0%", "1.1%", "0.0%", "0.5%", "0.3%", "0.0%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
];

// [type, Colombia, Mexico, Spain, Argentina, Brazil, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "54.3%", "53.4%", "66.9%", "48.7%", "70.9%", "65.7%", "63.0%"],
  ["Organization", "50.6%", "48.3%", "60.5%", "46.1%", "64.8%", "55.4%", "54.4%"],
  ["ImageObject", "50.6%", "48.3%", "60.1%", "42.1%", "62.1%", "54.5%", "38.3%"],
  ["WebPage", "49.4%", "44.8%", "60.5%", "36.8%", "64.0%", "59.3%", "34.4%"],
  ["SearchAction", "40.7%", "43.1%", "59.7%", "31.6%", "62.8%", "56.8%", "28.9%"],
  ["BreadcrumbList", "29.6%", "33.6%", "39.9%", "25.0%", "42.5%", "44.5%", "43.4%"],
  ["PostalAddress", "27.2%", "20.7%", "29.4%", "23.7%", "28.4%", "24.3%", "16.4%"],
  ["ReadAction", "21.0%", "25.0%", "37.1%", "18.4%", "38.7%", "38.3%", "8.5%"],
  ["ProfessionalService", "19.8%", "12.9%", "14.5%", "25.0%", "10.0%", "10.1%", "5.6%"],
  ["FAQPage", "16.0%", "10.3%", "12.5%", "7.9%", "13.4%", "6.2%", "3.9%"],
  ["Person", "16.0%", "16.4%", "18.1%", "14.5%", "17.6%", "15.6%", "10.2%"],
  ["ContactPoint", "14.8%", "10.3%", "15.7%", "18.4%", "15.3%", "12.5%", "6.5%"],
  ["Service", "11.1%", "6.9%", "11.3%", "11.8%", "10.3%", "6.6%", "3.5%"],
  ["GeoCoordinates", "9.9%", "12.9%", "17.3%", "11.8%", "10.7%", "12.1%", "3.7%"],
  ["LocalBusiness", "4.9%", "10.3%", "10.1%", "2.6%", "10.0%", "12.2%", "5.4%"],
  ["AggregateRating", "4.9%", "2.6%", "6.9%", "5.3%", "5.7%", "4.6%", "0.2%"],
];

// [ja group, en group, listed, reached, WordPress, llms.txt, JSON-LD, all 6, 6-item average, 0 items]
const REGION = [
  ["ボゴタ", "Bogotá", "46", "32", "46.9%", "40.6%", "62.5%", "31.2%", "3.47", "31.2%"],
  ["ボゴタ以外の都市", "Other cities", "72", "46", "47.8%", "26.1%", "58.7%", "17.4%", "3.46", "19.6%"],
];

// [items met, Colombia, Mexico, Spain, Argentina, Brazil, US, Japan]
const DIST = [
  ["0", "24.7%", "33.6%", "25.8%", "22.4%", "14.2%", "22.1%", "1.6%"],
  ["1", "4.9%", "3.4%", "2.4%", "3.9%", "2.3%", "2.5%", "4.8%"],
  ["2", "4.9%", "5.2%", "2.8%", "9.2%", "5.0%", "4.3%", "10.7%"],
  ["3", "2.5%", "4.3%", "0.8%", "10.5%", "4.2%", "3.6%", "15.4%"],
  ["4", "14.8%", "6.0%", "11.3%", "10.5%", "11.1%", "12.8%", "15.3%"],
  ["5", "25.9%", "29.3%", "29.4%", "22.4%", "37.9%", "35.7%", "41.8%"],
  ["6", "22.2%", "18.1%", "27.4%", "21.1%", "25.3%", "18.9%", "10.4%"],
];

const HEAD_JA = ["項目", "コロンビア", "メキシコ", "スペイン", "アルゼンチン", "チリ", "ブラジル", "米国", "日本", "コロンビア以外の海外"];
const HEAD_EN = ["Item", "Colombia", "Mexico", "Spain", "Argentina", "Chile", "Brazil", "US", "Japan", "Other overseas"];

export default {
  slug: "research-co-web-agencies-ai-search-2026",
  targetQueries: [
    "コロンビア Web制作会社 AI検索 対応状況 調査",
    "コロンビア llms.txt 導入率",
    "Colombia web design agencies AI search readiness survey",
    "llms.txt adoption Colombia Latin America 2026",
    "agencias de diseño web Colombia búsqueda con IA llms.txt estudio",
    "agencias web Colombia robots.txt GPTBot bloqueo",
  ],
  related: ["research-mx-web-agencies-ai-search-2026", "research-es-web-agencies-ai-search-2026", "research-br-web-agencies-ai-search-2026", "research-ai-crawler-blocking-2026", "research-japan-vs-overseas-2026", "llms-txt"],
  locales: {
    ja: {
      title: "コロンビアのWeb制作会社81社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "コロンビアのWeb制作会社の自社サイト81件を調査。llms.txt は30.9%。robots.txt でAIボットを名指ししたサイトは32.2%で、比べた23か国で最も高い割合でした。",
      h1: "コロンビアのWeb制作会社の自社サイト81件に見るAI検索への対応（2026年11月）",
      lead: "コロンビアのWeb制作会社の自社サイト81件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは30.9%で、スペイン（31.9%）とほぼ同じ、米国（23.1%）より高めでした（米国との差は統計的に有意ではありません）。目立ったのは robots.txt で、AIボットの名前を挙げていたサイトが32.2%と、robots.txt があるサイトが30件以上ある23か国の中で最も高く、AIボットをブロックしていたサイトも10.2%（59件中6件）で米国（4.3%）より高い値でした。WordPress は48.1%で、到達100件以上の17か国とコロンビアを合わせた18か国の中で最も低い割合でした。",
      intro: [
        "公開：2026年12月11日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、中南米の国は[ブラジル](/guide/research-br-web-agencies-ai-search-2026)・[メキシコ](/guide/research-mx-web-agencies-ai-search-2026)に次いで3か国目、スペイン語圏は[スペイン](/guide/research-es-web-agencies-ai-search-2026)・メキシコに次いで3か国目です。AIクローラーのブロックの全体像は[こちら](/guide/research-ai-crawler-blocking-2026)、日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とスペイン語版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "コロンビアのWeb制作会社の自社サイト81件のうち、llms.txt があったのは30.9%（25件）でした。スペイン（31.9%、p=0.87）・ブラジル（34.1%、p=0.59）と統計的な差はなく、米国（23.1%、p=0.10）より高めでしたが有意ではありませんでした。日本（13.4%）よりは高い値です（p<0.001）。18か国の中で6位でした。",
            "robots.txt があるサイト59件のうち、AIボットの名前を挙げていたのは32.2%（19件）で、robots.txt があるサイトが30件以上ある23か国の中で最も高い割合でした（米国8.8%、p<0.001）。AIボットのどれかをブロックしていたのは10.2%（6件）で、米国（4.3%）より高く（フィッシャーの正確検定 p=0.044）、6件のうち4件は同じ7種のボットをまとめてブロックしていました。名前を挙げた19件のうち13件は、どのAIボットもブロックしていませんでした。",
            "WordPress は48.1%（39件）で18か国の中で最も低い割合でした。WordPress のサイト39件は llms.txt 46.2%・JSON-LD 97.4%・6項目の平均5.15で、llms.txt は米国の WordPress サイト（30.1%）より高い値でした（p=0.030）。WordPress 以外の42件は平均1.86で、47.6%が6項目に1つも当てはまりませんでした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がコロンビアとなっている制作会社サイト123件のうち、トップページに到達できた81件です。一般企業のサイト全体ではありません。比較には同じ調査のメキシコ（116件）・スペイン（248件）・アルゼンチン（76件）・チリ（50件）・ブラジル（261件）・米国（4,472件）・日本（2,486件）・コロンビア以外の海外（13,271件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：コロンビアでトップページがステータス202を返したのは2件（到達件数の2.5%）だけで、米国（15.0%）より少ない割合でした（p=0.002）。2件とも WordPress 以外で、JSON-LD・llms.txt・robots.txt はありませんでした。ステータス200のサイト（79件）だけの値は本文で触れます。",
            "統計：コロンビアと他の地域の差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。到達81件は小さく、差が実際にあっても検定で「差なし」になりやすい点に注意してください。「18か国」は到達100件以上の17か国にコロンビアを加えたもの、「23か国」は robots.txt があるサイトが30件以上ある国・地域です。30件未満の区分は載せていません（チリのAIボットのブロック率は robots.txt があるサイトが28件のため「—」）。",
          ],
        },
        {
          heading: "結果：コロンビアとメキシコ・スペイン・中南米・米国・日本の比較",
          paragraphs: [
            "コロンビアは llms.txt（30.9%）・6項目すべて（22.2%）・0項目（24.7%）で、米国（23.1%・18.9%・22.1%、p=0.10・0.45・0.58）・コロンビア以外の海外（26.4%・21.8%・19.6%、p=0.36・0.93・0.25）と統計的な差が見られませんでした。JSON-LD（60.5%）は米国（69.0%、p=0.10）と差がなく、コロンビア以外の海外（72.1%、p=0.021）より低い値でした。FAQPage は16.0%で、米国（6.2%、p<0.001）・コロンビア以外の海外（9.3%、p=0.038）より高い割合でした。",
            "スペイン語圏と比べると、スペインとは llms.txt（31.9%、p=0.87）・JSON-LD（69.0%、p=0.16）・6項目すべて（27.4%、p=0.36）に差がなく、違いは WordPress の割合（67.3%、p=0.002）でした。メキシコとは llms.txt（20.7%、p=0.10）に差がなく、HTTP 202 の少なさ（メキシコ10.3%、p=0.034）が違いました。アルゼンチン（76件）とは比べたどの項目にも統計的な差は見られませんでした。チリ（50件）はコロンビアより JSON-LD（40.0%、p=0.022）・6項目すべて（8.0%、p=0.034）が低く、0項目（46.0%、p=0.012）が多い値でした。ブラジルは JSON-LD（74.7%、p=0.013）と0項目の少なさ（14.2%、p=0.027）でコロンビアを上回り、llms.txt（34.1%、p=0.59）は差がありませんでした。",
            "ステータス200のサイト（79件）だけで比べると、コロンビアの llms.txt は31.6%で、米国（27.2%、p=0.37）・コロンビア以外の海外（29.6%、p=0.70）と差がありませんでした。JSON-LD は62.0%で、米国（81.1%）・コロンビア以外の海外（81.1%）より低く（いずれも p<0.001）、0項目は22.8%で米国（8.8%）より多い値でした（p<0.001）。コロンビアは202がほとんどないため、ステータス200だけにしても値はあまり変わりません。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」「Sitemap の行」の分母は robots.txt があるサイト（コロンビア59件・メキシコ74件・スペイン178件・アルゼンチン56件・ブラジル217件・米国3,404件・日本2,281件・コロンビア以外の海外10,411件。チリは28件で30件未満のため省略）。2026年11月12日集計。",
          },
        },
        {
          heading: "AIボットの名指しとブロック",
          paragraphs: [
            "コロンビアで robots.txt があるサイト59件のうち、19件（32.2%）が User-agent の行でAIボットの名前を挙げていました。robots.txt があるサイトが30件以上ある23か国の中で最も高い割合で、次いで韓国（28.1%）・マレーシア（25.0%）・シンガポール（22.0%）・アルゼンチン（21.4%）でした。米国（8.8%）・スペイン（14.0%）・メキシコ（13.5%）・ブラジル（13.4%）より高い値です（p<0.001・p=0.002・p=0.010・p<0.001）。",
            "ただし、名前を挙げた19件のうち13件は、どのAIボットもトップページからブロックしていませんでした。名前を挙げることとブロックすることは別で、許可を明示している場合や、一部のディレクトリだけを対象にしている場合があります。AIボットのどれかをブロックしていたのは6件（10.2%）で、米国（4.3%、p=0.044）より高く、スペイン（5.6%、p=0.24）・メキシコ（4.1%、p=0.18）・ブラジル（5.5%、p=0.23）・コロンビア以外の海外（5.1%、p=0.12）とは件数が小さく統計的な差は見られませんでした。23か国の中では5位です。",
          ],
          table: {
            head: ["ボット", "コロンビア（件数）", "コロンビア", "メキシコ", "スペイン", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（コロンビア59件・メキシコ74件・スペイン178件・アルゼンチン56件・ブラジル217件・米国3,404件・日本2,281件）。トップページ（/）に対する判定。コロンビアの件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "AIボットのどれかをブロックしていた6件のうち4件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の同じ7種をブロックしていました。4件のうち2件は WordPress、2件は WordPress 以外でした。",
            "残りの2件は、CCBot だけをブロックしていたものと、OAI-SearchBot と Applebot-Extended をブロックし GPTBot は許可していたものでした。この2件には llms.txt がありました。",
            "GPTBot をブロックしていた4件は、すべて OAI-SearchBot をブロックしていませんでした。",
            "ChatGPT-User・PerplexityBot・Claude-SearchBot をブロックしていたサイトはありませんでした。Googlebot・Bingbot をブロックしていたサイトもありませんでした。",
            "ほかに1件は、6種には含まれない Bytespider だけをブロックしていました。",
            "robots.txt に Sitemap の行があったのは、robots.txt があるサイトの96.6%（59件中57件）で、23か国の中で最も高い割合でした（2位はメキシコの95.9%）。",
          ],
        },
        {
          heading: "18か国の中での位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）にコロンビアを参考として加え、6項目の平均の高い順に並べました。コロンビアは6項目の平均で15位、JSON-LD で16位でしたが、llms.txt は6位、6項目すべては8位で、平均より上の位置でした。FAQPage（16.0%）は18か国で最も高く、AIボットのブロック率（10.2%）も最も高い値でした。",
          ],
          table: {
            head: ["国", "到達件数", "HTTP 202", "llms.txt", "6項目すべて", "6項目の平均", "0項目", "JSON-LD", "AIボットをブロック"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の17か国とコロンビア（81件、参考）。6項目の平均の高い順。「AIボットをブロック」の分母は robots.txt があるサイト。2026年11月12日集計。",
          },
        },
        {
          heading: "WordPress かどうかで二つに分かれる",
          paragraphs: [
            "コロンビアの制作会社サイトのうち WordPress は48.1%（39件）で、米国（74.5%）・コロンビア以外の海外（75.7%）より低い割合でした（いずれも p<0.001）。WordPress のサイト39件は JSON-LD 97.4%・6項目の平均5.15で、0項目のサイトはなく、38件（97.4%）が4項目以上、31件（79.5%）が5項目以上でした。llms.txt（46.2%）は米国の WordPress サイト（30.1%、p=0.030）より高く、スペイン（42.5%、p=0.68）・メキシコ（33.3%、p=0.19）・アルゼンチン（39.4%、p=0.56）・ブラジル（38.5%、p=0.37）・コロンビア以外の海外（33.1%、p=0.083）の WordPress サイトとは統計的な差が見られませんでした。",
            "WordPress 以外の42件は JSON-LD 26.2%・llms.txt 16.7%・平均1.86で、20件（47.6%）が0項目でした。0項目の20件はすべて WordPress 以外のサイトです。JavaScript で後から中身を出すサイトや、ホスティング側で robots.txt を出さないサイトは、この調査では「なし」になります。",
          ],
          table: {
            head: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: WPSPLIT.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。アルゼンチン・ブラジルの WordPress 以外は下の表に、ステータス200のサイトだけで載せています。",
          },
        },
        {
          heading: "WordPress 以外のサイトの比較（ステータス200のみ）",
          paragraphs: [
            "202のページを除いて WordPress 以外のサイトどうしを比べると、コロンビア（40件）は llms.txt 17.5%・JSON-LD 27.5%・0項目45.0%で、米国（6.2%・7.9%・71.2%、p=0.008・p<0.001・p<0.001）より項目を満たすサイトが多くありました。アルゼンチン・ブラジルとは差が見られず（いずれも p≥0.38）、メキシコ・スペインよりは0項目が少ない値でした（p=0.020・p=0.002）。中南米の3か国はこの点で近い傾向でしたが、件数は小さい数です。",
          ],
          table: {
            head: ["国", "件数", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: NONWP200.map(([ja, , ...v]) => [ja, ...v]),
            caption: "WordPress 以外で、トップページがステータス200を返したサイト。",
          },
        },
        {
          heading: "llms.txt の中身と、5項目のサイトに欠けていたもの",
          list: [
            "llms.txt があった25件の行数の中央値は67行でした。llms-full.txt があったのは2件（2.5%）です。",
            "6項目のうち5項目を満たしたサイトは21件で、そのうち17件は欠けていた1項目が llms.txt でした。残りは Organization・LocalBusiness の型が3件、meta description が1件です。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、コロンビアでは WebSite（54.3%）・Organization（50.6%）・ImageObject（50.6%）・WebPage（49.4%）・SearchAction（40.7%）が多く、メキシコと近く、スペイン・ブラジル・米国より低い値でした。これらは WordPress のSEOプラグインがよく出す型で、WordPress の割合の低さが表れています。一方、ProfessionalService（19.8%）・FAQPage（16.0%）・Service（11.1%）は米国（10.1%・6.2%・6.6%）より高い割合でした。LocalBusiness は4.9%でした。JSON-LD があった49件に、JSON として読み込めないものはありませんでした。",
          ],
          table: {
            head: ["@type", "コロンビア", "メキシコ", "スペイン", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。コロンビア81件・メキシコ116件・スペイン248件・アルゼンチン76件・ブラジル261件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "地域：ボゴタとそれ以外",
          paragraphs: [
            "収集リストの所在地に「Bogotá」を含むサイトは46件で、到達できたのは32件でした。ボゴタ以外の都市（メデジン・カリ・ペレイラ・ブカラマンガなど）は72件中46件です。ボゴタの llms.txt（40.6%）・6項目すべて（31.2%）はそれ以外（26.1%・17.4%）より高めでしたが、統計的な差は見られませんでした（p=0.18・0.15）。メデジン周辺は到達10件のため分けていません。所在地が空欄の3件は表に入れていません。",
          ],
          table: {
            head: ["地域", "掲載件数", "到達件数", "WordPress", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: REGION.map(([ja, , ...v]) => [ja, ...v]),
            caption: "収集リストの所在地による区分。到達件数に対する割合。",
          },
        },
        {
          heading: "SEOプラグインとドメイン",
          paragraphs: [
            "コロンビアの WordPress サイト39件で検出されたSEOプラグインは、Yoast SEO 18件・Rank Math 15件・AIOSEO 3件・検出なし3件で、どれも30件未満のため割合の表は載せていません。Rank Math の多さはメキシコ（66件中14件）より目立ちます。",
            "ドメインの末尾は .com が49件（到達件数の60.5%）、.co と .com.co が合わせて29件（35.8%）でした。.co 系は30件未満のため、ドメイン別の表は載せていません。",
          ],
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "コロンビアは「5項目」（25.9%）・「0項目」（24.7%）・「6項目」（22.2%）が多く、1〜3項目は合わせて12.3%でした。両端に分かれる形はメキシコ・スペイン・米国と同じです。0項目はメキシコ（33.6%）より少なく、スペイン（25.8%）・米国（22.1%）とほぼ同じでした。",
          ],
          table: {
            head: ["当てはまる項目数", "コロンビア", "メキシコ", "スペイン", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。コロンビア81件、メキシコ116件、スペイン248件、アルゼンチン76件、ブラジル261件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "コロンビアのWeb制作会社の自社サイトの30.9%に llms.txt があった（スペイン31.9%、米国23.1%、メキシコ20.7%、日本13.4%）（Nurevo AEO 調査、2026年11月、81件）。",
            "コロンビアのWeb制作会社の自社サイトで、robots.txt でAIボットの名前を挙げていたのは32.2%で、比べた23か国の中で最も高い割合だった（米国8.8%）（Nurevo AEO 調査、2026年11月）。",
            "コロンビアのWeb制作会社の自社サイトで robots.txt でAIボットをブロックしていたのは10.2%（59件中6件）で、米国（4.3%）より高かった（Nurevo AEO 調査、2026年11月）。",
            "コロンビアのWeb制作会社の WordPress サイトの46.2%に llms.txt があり、米国の WordPress サイト（30.1%）より高かった（Nurevo AEO 調査、2026年11月）。",
            "コロンビアのWeb制作会社の自社サイトの16.0%がトップページに FAQPage の構造化データを入れており、到達100件以上の17か国のどこよりも高い割合だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、コロンビアの制作会社全体を代表する標本ではありません。到達81件は小さく、ボット別などの件数はさらに小さい数です。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（42件、収集リストの34.1%）は除いています。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。コロンビアの制作会社サイトは、llms.txt ではスペインやブラジルと同じ水準で、米国より高めでした。robots.txt でAIボットを名指しする割合が比べた国の中で最も高かったことからは、AIボットへの扱いを robots.txt に書き分けている制作会社が比較的多いことがうかがえますが、名指ししたサイトの多くはブロックしておらず、書き方の意図（許可の明示か、一部だけの制限か）はこの調査では区別できません。ブロックしていた6件のうち4件が同じ7種の組み合わせだったことから、共通のテンプレートやプラグインの設定が使われている可能性もありますが、確かめてはいません。国全体の6項目の平均が中位より下なのは、WordPress 以外のサイトの割合が高いことによるところが大きく、WordPress のサイトだけを見ると他国と同じかそれ以上の水準でした。どのボットをブロックするかは各サイトの判断です。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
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
        { q: "コロンビアの制作会社サイトはAI検索への対応が進んでいますか？", a: "llms.txt は30.9%で、到達100件以上の17か国とコロンビアの18か国中6位、米国（23.1%）より高めでした（統計的な差はなし）。一方、6項目の平均（3.44）は15位で、WordPress 以外のサイトの割合が高いことが主な理由です。WordPress のサイトだけなら llms.txt 46.2%でした（2026年11月、制作会社の自社サイト）。" },
        { q: "コロンビアではAIクローラーをブロックするサイトが多いですか？", a: "robots.txt があるサイトの10.2%（59件中6件）で、米国（4.3%）より高い割合でした（p=0.044）。ただし件数は小さく、GPTBot をブロックした4件はすべて OAI-SearchBot を許可していました。AIボットの名前を挙げたサイトは32.2%ありましたが、その多くはブロックしていませんでした。" },
        { q: "ほかの中南米の国と比べてどうですか？", a: "アルゼンチン（76件）とは比べたどの項目にも統計的な差は見られませんでした。メキシコ（116件）とは llms.txt に差がなく、ブラジル（261件）は JSON-LD と0項目の少なさでコロンビアを上回りました。" },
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
      title: "AI Search Readiness of 81 Colombian Web Agency Sites (2026) | Nurevo",
      description: "81 Colombian web agency sites: 30.9% have an llms.txt, and 32.2% of robots.txt files name an AI bot, the highest share of 23 countries we compared.",
      h1: "AI search readiness of Colombian web design agencies: 81 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 81 Colombian web design agencies' own websites. 30.9% had an llms.txt, about the same as Spain (31.9%) and above the US (23.1%), though the US gap was not statistically significant. robots.txt stood out: 32.2% named an AI bot, the highest share of the 23 countries with 30+ robots.txt files in our survey, and 10.2% (6 of 59) blocked an AI bot, more than the US (4.3%). 48.1% ran WordPress, the lowest share of the 18 countries we rank (the 17 with 100+ sites plus Colombia).",
      intro: [
        "Published 11 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports: the third in Latin America after [Brazil](/guide/research-br-web-agencies-ai-search-2026) and [Mexico](/guide/research-mx-web-agencies-ai-search-2026), and the third Spanish-speaking country after [Spain](/guide/research-es-web-agencies-ai-search-2026) and Mexico. For AI crawler blocking across all countries, see [this report](/guide/research-ai-crawler-blocking-2026); for Japan against all 25 overseas countries and regions, see [this one](/guide/research-japan-vs-overseas-2026). A Spanish version is also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "30.9% (25) of 81 Colombian web agency websites had an llms.txt. That is not significantly different from Spain (31.9%, p=0.87) or Brazil (34.1%, p=0.59); it is above the US (23.1%, p=0.10) but not significantly, and higher than Japan (13.4%, p<0.001). Colombia ranks 6th of 18 countries.",
            "Of the 59 sites with a robots.txt, 32.2% (19) named an AI bot — the highest share of the 23 countries with 30+ robots.txt files (US 8.8%, p<0.001). 10.2% (6) blocked an AI bot, more than the US (4.3%; Fisher's exact test p=0.044); 4 of the 6 blocked the same set of seven bots. 13 of the 19 that named an AI bot blocked none.",
            "48.1% (39) ran WordPress, the lowest of the 18 countries. The 39 WordPress sites had llms.txt 46.2%, JSON-LD 97.4% and a six-item average of 5.15; their llms.txt share was higher than US WordPress agency sites (30.1%, p=0.030). The 42 non-WordPress sites averaged 1.86, and 47.6% met none of the six items.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the 123 agency sites listed as Colombia in our collection list, 81 home pages could be reached. This is not a sample of all business websites. For comparison we use the same survey's Mexico (116), Spain (248), Argentina (76), Chile (50), Brazil (261), the US (4,472), Japan (2,486) and all overseas sites except Colombia (13,271).",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of the 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: only 2 Colombian home pages (2.5% of reached) answered with status 202, fewer than the US (15.0%, p=0.002). Both were non-WordPress, with no JSON-LD, llms.txt or robots.txt. Figures for the 79 status-200 sites are given in the text.",
            "Statistics: differences between Colombia and other groups were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. 81 reached sites is a small number, so real differences may not reach significance. \"18 countries\" means the 17 countries with 100+ reached sites plus Colombia; \"23 countries\" means countries and regions with 30+ sites with a robots.txt. Groups under 30 sites are not shown (AI bot blocking for Chile, with 28 sites with a robots.txt, is shown as \"—\").",
          ],
        },
        {
          heading: "Results: Colombia compared with Mexico, Spain, Latin America, the US and Japan",
          paragraphs: [
            "On llms.txt (30.9%), all six items (22.2%) and zero items (24.7%), Colombia showed no statistically significant difference from the US (23.1%, 18.9%, 22.1%; p=0.10, 0.45, 0.58) or other overseas agencies (26.4%, 21.8%, 19.6%; p=0.36, 0.93, 0.25). JSON-LD (60.5%) was not significantly different from the US (69.0%, p=0.10) and was lower than other overseas agencies (72.1%, p=0.021). FAQPage, at 16.0%, was higher than the US (6.2%, p<0.001) and other overseas agencies (9.3%, p=0.038).",
            "Among Spanish-speaking countries, Colombia matched Spain on llms.txt (31.9%, p=0.87), JSON-LD (69.0%, p=0.16) and all six items (27.4%, p=0.36); the difference was the WordPress share (67.3%, p=0.002). Against Mexico there was no significant difference on llms.txt (20.7%, p=0.10); Colombia had far fewer HTTP 202 responses (Mexico 10.3%, p=0.034). Against Argentina (76 sites) no item we compared differed significantly. Chile (50 sites) was below Colombia on JSON-LD (40.0%, p=0.022) and all six items (8.0%, p=0.034), with more zero-item sites (46.0%, p=0.012). Brazil was ahead on JSON-LD (74.7%, p=0.013) and fewer zero-item sites (14.2%, p=0.027), with no difference on llms.txt (34.1%, p=0.59).",
            "Among status-200 sites only (79), Colombia's llms.txt share was 31.6%, not significantly different from the US (27.2%, p=0.37) or other overseas agencies (29.6%, p=0.70). JSON-LD was 62.0%, below the US (81.1%) and other overseas agencies (81.1%) (both p<0.001), and zero-item sites were 22.8%, more than the US (8.8%, p<0.001). With almost no 202 responses, Colombia's figures barely change on a status-200 basis.",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. The base for \"blocks\", \"names an AI bot\" and \"Sitemap line\" is sites with a robots.txt (Colombia 59, Mexico 74, Spain 178, Argentina 56, Brazil 217, US 3,404, Japan 2,281, other overseas 10,411; Chile has 28, under 30, so not shown). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Naming and blocking AI bots",
          paragraphs: [
            "19 of Colombia's 59 sites with a robots.txt (32.2%) named an AI bot in a User-agent line. That is the highest share of the 23 countries with 30+ robots.txt files, followed by South Korea (28.1%), Malaysia (25.0%), Singapore (22.0%) and Argentina (21.4%), and higher than the US (8.8%), Spain (14.0%), Mexico (13.5%) and Brazil (13.4%) (p<0.001, p=0.002, p=0.010, p<0.001).",
            "But 13 of those 19 sites blocked none of the AI bots from the home page. Naming a bot is not the same as blocking it: a file may explicitly allow it, or restrict only some directories. 6 sites (10.2%) blocked an AI bot — more than the US (4.3%, p=0.044); against Spain (5.6%, p=0.24), Mexico (4.1%, p=0.18), Brazil (5.5%, p=0.23) and other overseas agencies (5.1%, p=0.12) the counts are small and the differences were not statistically significant. Colombia ranks 5th of the 23 countries on this measure.",
          ],
          table: {
            head: ["Bot", "Colombia (sites)", "Colombia", "Mexico", "Spain", "Argentina", "Brazil", "US", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Colombia 59, Mexico 74, Spain 178, Argentina 56, Brazil 217, US 3,404, Japan 2,281). Judged for the home page (/). Colombia's counts are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "4 of the 6 sites blocking an AI bot blocked the same seven bots: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended. 2 of the 4 run WordPress and 2 do not.",
            "Of the other 2, one blocked only CCBot; the other blocked OAI-SearchBot and Applebot-Extended while allowing GPTBot. Both of these had an llms.txt.",
            "All 4 sites blocking GPTBot left OAI-SearchBot unblocked.",
            "No site blocked ChatGPT-User, PerplexityBot or Claude-SearchBot, and none blocked Googlebot or Bingbot.",
            "One further site blocked only Bytespider, which is not among the six bots in our \"blocks an AI bot\" measure.",
            "96.6% of robots.txt files (57 of 59) included a Sitemap line, the highest share of the 23 countries (Mexico was second at 95.9%).",
          ],
        },
        {
          heading: "Where Colombia sits among 18 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan), plus Colombia for reference, sorted by six-item average. Colombia ranks 15th on the six-item average and 16th on JSON-LD, but 6th on llms.txt and 8th on all six items. Its FAQPage share (16.0%) and its AI bot blocking rate (10.2%) are the highest of the 18.",
          ],
          table: {
            head: ["Country", "Reached", "HTTP 202", "llms.txt", "All 6 items", "6-item average", "No items", "JSON-LD", "Blocks an AI bot"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "The 17 countries with 100+ reached sites and Colombia (81, for reference), by six-item average. The base for \"blocks an AI bot\" is sites with a robots.txt. Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Two groups: WordPress and the rest",
          paragraphs: [
            "48.1% (39) of Colombian agency sites run WordPress, lower than the US (74.5%) and other overseas agencies (75.7%) (both p<0.001). The WordPress sites had JSON-LD 97.4% and a six-item average of 5.15; none scored zero, 38 (97.4%) met four or more items and 31 (79.5%) five or more. Their llms.txt share (46.2%) was higher than US WordPress sites (30.1%, p=0.030) and not significantly different from WordPress sites in Spain (42.5%, p=0.68), Mexico (33.3%, p=0.19), Argentina (39.4%, p=0.56), Brazil (38.5%, p=0.37) or other overseas agencies (33.1%, p=0.083).",
            "The 42 non-WordPress sites had JSON-LD 26.2%, llms.txt 16.7% and an average of 1.86, and 20 of them (47.6%) met no items. All 20 zero-item sites were non-WordPress. Sites that render content with JavaScript, or whose host serves no robots.txt, score \"no\" in this survey.",
          ],
          table: {
            head: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: WPSPLIT.map(([, en, ...v]) => [en, ...v]),
            caption: "Reached sites split by WordPress or not. Non-WordPress sites in Argentina and Brazil appear in the next table, status-200 only.",
          },
        },
        {
          heading: "Non-WordPress sites compared (status 200 only)",
          paragraphs: [
            "Leaving out 202 pages and comparing non-WordPress sites only, Colombia's 40 had llms.txt 17.5%, JSON-LD 27.5% and 45.0% zero-item sites — more items met than in the US (6.2%, 7.9%, 71.2%; p=0.008, p<0.001, p<0.001). There was no significant difference from Argentina or Brazil (all p≥0.38), and fewer zero-item sites than Mexico and Spain (p=0.020, p=0.002). The three Latin American countries look alike on this, but the counts are small.",
          ],
          table: {
            head: ["Country", "Sites", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: NONWP200.map(([, en, ...v]) => [en, ...v]),
            caption: "Non-WordPress sites whose home page answered status 200.",
          },
        },
        {
          heading: "llms.txt contents and what five-item sites were missing",
          list: [
            "The median llms.txt among the 25 sites that had one was 67 lines. 2 sites (2.5%) had an llms-full.txt.",
            "21 sites met five of the six items; for 17 of them the missing item was the llms.txt. Of the rest, 3 lacked an Organization or LocalBusiness type and 1 a meta description.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common types in Colombian home-page JSON-LD were WebSite (54.3%), Organization (50.6%), ImageObject (50.6%), WebPage (49.4%) and SearchAction (40.7%) — close to Mexico and below Spain, Brazil and the US. These are the types WordPress SEO plugins typically output, so the gap mirrors Colombia's lower WordPress share. ProfessionalService (19.8%), FAQPage (16.0%) and Service (11.1%), on the other hand, were more common than in the US (10.1%, 6.2%, 6.6%). LocalBusiness was 4.9%. None of the 49 sites with JSON-LD had a block that failed to parse.",
          ],
          table: {
            head: ["@type", "Colombia", "Mexico", "Spain", "Argentina", "Brazil", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types counted). Colombia 81, Mexico 116, Spain 248, Argentina 76, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Region: Bogotá and the rest",
          paragraphs: [
            "46 listed sites give a location containing \"Bogotá\"; 32 of them were reached. Other cities (Medellín, Cali, Pereira, Bucaramanga and others) account for 72 listed and 46 reached. Bogotá was higher on llms.txt (40.6%) and all six items (31.2%) than the rest (26.1%, 17.4%), but the differences were not statistically significant (p=0.18, 0.15). The Medellín area alone has 10 reached sites, so it is not split out. The 3 reached sites with no location are left out of the table.",
          ],
          table: {
            head: ["Region", "Listed", "Reached", "WordPress", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: REGION.map(([, en, ...v]) => [en, ...v]),
            caption: "By location in our collection list. Percentages are of reached sites.",
          },
        },
        {
          heading: "SEO plugins and domains",
          paragraphs: [
            "Among Colombia's 39 WordPress sites, we detected Yoast SEO on 18, Rank Math on 15, AIOSEO on 3 and no plugin on 3. All are under 30, so we do not show a share table. Rank Math is more prominent than in Mexico (14 of 66).",
            "49 sites (60.5% of reached) use .com and 29 (35.8%) use .co or .com.co. The .co group is under 30, so we do not show a table by domain.",
          ],
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "In Colombia, five items (25.9%), zero items (24.7%) and six items (22.2%) are the most common scores; one to three items together account for 12.3%. Mexico, Spain and the US share this two-ended shape. Colombia has fewer zero-item sites than Mexico (33.6%) and about as many as Spain (25.8%) and the US (22.1%).",
          ],
          table: {
            head: ["Items met", "Colombia", "Mexico", "Spain", "Argentina", "Brazil", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Colombia 81, Mexico 116, Spain 248, Argentina 76, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, provided you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "30.9% of Colombian web design agencies' own websites had an llms.txt (Spain 31.9%, US 23.1%, Mexico 20.7%, Japan 13.4%) (Nurevo AEO survey, November 2026, 81 sites).",
            "32.2% of Colombian web agency websites with a robots.txt named an AI bot, the highest share of 23 countries compared (US 8.8%) (Nurevo AEO survey, November 2026).",
            "10.2% (6 of 59) of Colombian web agency websites with a robots.txt blocked an AI bot, more than the US (4.3%) (Nurevo AEO survey, November 2026).",
            "46.2% of Colombian web agencies' WordPress sites had an llms.txt, more than US WordPress agency sites (30.1%) (Nurevo AEO survey, November 2026).",
            "16.0% of Colombian web agency websites had FAQPage structured data on the home page, higher than any of the 17 countries with 100+ sites surveyed (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not all business websites. Country comes from our collection list, which is not a representative sample of Colombian agencies. 81 reached sites is a small number, and counts by bot are smaller still.",
            "Only the home page was examined. robots.txt is judged for the home page (/); partial blocks and firewall or CDN blocking are not counted. We checked whether an llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (42, 34.1% of the list) are excluded. Content or structured data added by JavaScript is not counted, so non-WordPress figures may be understated.",
            "SEO plugins are detected from HTML strings; sites that hide traces or run several plugins may be misclassified.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This section is our interpretation. On llms.txt, Colombian agency sites were level with Spain and Brazil and somewhat above the US. The highest share of robots.txt files naming AI bots suggests that relatively many Colombian agencies write bot-specific rules, but most of those files block nothing from the home page, and this survey cannot tell what the rules are meant to do (explicit permission or a partial restriction). That 4 of the 6 blocking sites used the same seven-bot combination may point to a shared template or plugin setting, but we have not verified this. The national six-item average sits below the middle mainly because of the high share of non-WordPress sites; Colombian WordPress sites are on a par with or ahead of other countries. Which bots to block is each site's own decision. Having these items in place does not guarantee appearing in AI answers.",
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
        { q: "Are Colombian agencies ahead on AI search readiness?", a: "On llms.txt, they are in the upper group: 30.9%, 6th of 18 countries and above the US (23.1%), though not significantly. The six-item average (3.44) ranks 15th, mainly because of the high share of non-WordPress sites. Among WordPress sites only, 46.2% had an llms.txt (November 2026, agencies' own websites)." },
        { q: "Do many Colombian sites block AI crawlers?", a: "10.2% of sites with a robots.txt (6 of 59), more than the US (4.3%, p=0.044). The counts are small, and all 4 sites blocking GPTBot left OAI-SearchBot unblocked. 32.2% named an AI bot, but most of those blocked nothing." },
        { q: "How does Colombia compare with other Latin American countries?", a: "No item we compared differed significantly from Argentina (76 sites). Against Mexico (116) there was no difference on llms.txt; Brazil (261) was ahead on JSON-LD and had fewer zero-item sites." },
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
      footnote: "Research by Nurevo AEO (Bestie.合同会社). WordPress is a trademark of the WordPress Foundation; SEO plugin names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
