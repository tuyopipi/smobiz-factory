// Content page: research report (country report: Mexico). AI search readiness
// of Mexican web design agencies' own websites, compared with Spain, Colombia,
// Argentina, Chile, Brazil, the US, Japan and all other overseas agencies.
// November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Mexico totals match
// summary.byCountry.MX: 116 reached, llms.txt 20.7%, JSON-LD 55.2%, WordPress
// 56.9%, AI bot blocked 4.1%, 6-item average 3.1). Country = the "co" field of
// our collection list (MX; 167 listed, 51 not reached). Do not add a figure
// that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// HTTP 202: 12 Mexican home pages (10.3% of reached) answered 202, all
// non-WordPress; none had JSON-LD, an llms.txt or a robots.txt.
// Score 0: 39 sites = 12 answering 202 + 27 answering 200 (all non-WordPress).
// "Mexico, status 200 only" = 104 sites (all 74 robots.txt files, 3 blocking).
// "Other overseas" = all non-Japan sites except Mexico (13,236 reached;
// 10,396 with robots.txt).
// Chi-square (2x2, no continuity correction), Mexico vs: Spain llms.txt
// p=0.028, all 6 p=0.054, JSON-LD p=0.010, WordPress p=0.053; Colombia llms.txt
// p=0.10, all 6 p=0.48, JSON-LD p=0.46, 202 p=0.034; Argentina llms.txt p=0.19,
// all 6 p=0.61, 202 p=0.044; Chile WordPress p=0.003; Brazil llms.txt p=0.009,
// JSON-LD / 0 items / WordPress p<0.001; US llms.txt p=0.55, all 6 p=0.82,
// JSON-LD p=0.002, 0 items p=0.003, WordPress p<0.001; Canada llms.txt p=0.59;
// other overseas llms.txt p=0.16, all 6 p=0.33, JSON-LD / 0 items / WordPress
// p<0.001; Japan llms.txt p=0.026, all 6 p=0.009, JSON-LD p=0.001.
// Status 200 only, Mexico 104 vs: US 3,801 llms.txt 27.2% p=0.36, all 6 22.3%
// p=0.62, JSON-LD 81.1% p<0.001, 0 items 8.8% p<0.001; Spain 234 llms.txt 33.8%
// p=0.049, JSON-LD 73.1% p=0.033; Brazil 252 llms.txt 35.3% p=0.024; Colombia 79
// JSON-LD 62.0% p=0.95; Argentina 74 JSON-LD 59.5% p=0.78; other overseas 11,771
// llms.txt 29.7% p=0.14, JSON-LD 81.1% p<0.001.
// AI bot blocking (Fisher's exact test): US p=1.00, Spain 0.76, Brazil 0.77,
// Colombia 0.18, Argentina 0.10, Japan 0.08, other overseas 1.00.
// WordPress only: Mexico 66 — llms.txt 33.3%, JSON-LD 89.4%, all 6 30.3%; vs
// US WP llms.txt p=0.57, Spain WP 0.20, Colombia WP 0.19, Argentina WP 0.55,
// Brazil WP 0.45, other overseas WP 0.97; JSON-LD vs Spain WP p=0.018;
// Japan WP llms.txt / all 6 p<0.001.
// Groups under 30 sites are not shown: Rank Math 14, AIOSEO 6, SEOPress 1 and
// "none detected" 15 Mexican WordPress sites; AI bot blocking for Chile (28
// with robots.txt). .com.mx (25) and .mx (24) are combined as ".mx" (49).
// Region: 88 of 167 listed have no state or city, so no regional split.
// Spanish translation: src/content/research-mx-web-agencies-ai-search-2026/es.json

// [ja label, en label, Mexico, Mexico (status 200 only), Spain, Colombia, Argentina, Chile, Brazil, US, Japan, other overseas (excl. Mexico)]
const COMPARE = [
  ["到達件数", "Sites reached", "116", "104", "248", "81", "76", "50", "261", "4,472", "2,486", "13,236"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "10.3%", "0.0%", "5.6%", "2.5%", "2.6%", "14.0%", "3.4%", "15.0%", "0.0%", "11.1%"],
  ["WordPress", "WordPress", "56.9%", "63.5%", "67.3%", "48.1%", "43.4%", "32.0%", "76.6%", "74.5%", "92.3%", "75.7%"],
  ["llms.txt", "llms.txt", "20.7%", "23.1%", "31.9%", "30.9%", "28.9%", "16.0%", "34.1%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "1.7%", "1.9%", "3.6%", "2.5%", "2.6%", "0.0%", "3.4%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "55.2%", "61.5%", "69.0%", "60.5%", "57.9%", "40.0%", "74.7%", "69.0%", "69.4%", "72.2%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "1.6%", "1.6%", "1.2%", "0.0%", "0.0%", "0.0%", "1.5%", "1.6%", "1.7%", "1.8%"],
  ["Organization系の型", "Organization-type", "51.7%", "57.7%", "62.9%", "56.8%", "53.9%", "38.0%", "68.2%", "59.4%", "58.9%", "63.7%"],
  ["FAQPage", "FAQPage", "10.3%", "11.5%", "12.5%", "16.0%", "7.9%", "14.0%", "13.4%", "6.2%", "3.9%", "9.3%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "20.7%", "23.1%", "22.2%", "19.8%", "19.7%", "10.0%", "16.5%", "19.1%", "7.8%", "19.6%"],
  ["meta description", "Meta description", "56.9%", "63.5%", "65.7%", "69.1%", "67.1%", "44.0%", "77.4%", "68.0%", "90.7%", "71.6%"],
  ["Open Graph", "Open Graph", "56.9%", "63.5%", "67.3%", "66.7%", "65.8%", "44.0%", "78.9%", "69.1%", "81.3%", "72.5%"],
  ["canonical", "Canonical link", "61.2%", "68.3%", "70.6%", "64.2%", "67.1%", "42.0%", "79.7%", "74.3%", "84.6%", "76.5%"],
  ["robots.txt", "robots.txt", "63.8%", "71.2%", "71.8%", "72.8%", "73.7%", "56.0%", "83.1%", "76.1%", "91.8%", "78.5%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "4.1%", "4.1%", "5.6%", "10.2%", "12.5%", "—", "5.5%", "4.3%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "13.5%", "13.5%", "14.0%", "32.2%", "21.4%", "—", "13.4%", "8.8%", "2.5%", "11.7%"],
  ["6項目の平均", "6-item average", "3.06", "3.41", "3.67", "3.44", "3.34", "2.20", "4.11", "3.65", "4.05", "3.83"],
  ["5項目以上", "5+ items", "47.4%", "52.9%", "56.9%", "48.1%", "43.4%", "28.0%", "63.2%", "54.6%", "52.2%", "58.3%"],
  ["6項目すべて", "All 6 items", "18.1%", "20.2%", "27.4%", "22.2%", "21.1%", "8.0%", "25.3%", "18.9%", "10.4%", "21.8%"],
  ["0項目", "No items", "33.6%", "26.0%", "25.8%", "24.7%", "22.4%", "46.0%", "14.2%", "22.1%", "1.6%", "19.5%"],
];

// [ja, en, reached, HTTP 202, llms.txt, all 6, 6-item average, 0 items, JSON-LD, AI bot blocked]  countries with 100+ reached, by 6-item average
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
  ["イタリア", "Italy", "110", "22.7%", "20.0%", "17.3%", "2.70", "41.8%", "49.1%", "9.5%"],
];

// [ja group, en group, sites, HTTP 202, llms.txt, JSON-LD, all 6, 6-item average, 0 items]
const WPSPLIT = [
  ["メキシコ：WordPress", "Mexico: WordPress", "66", "0", "33.3%", "89.4%", "30.3%", "4.85", "0.0%"],
  ["メキシコ：WordPress 以外", "Mexico: not WordPress", "50", "12", "4.0%", "10.0%", "2.0%", "0.70", "78.0%"],
  ["メキシコ：WordPress 以外（ステータス200のみ）", "Mexico: not WordPress (status 200 only)", "38", "0", "5.3%", "13.2%", "2.6%", "0.92", "71.1%"],
  ["スペイン：WordPress", "Spain: WordPress", "167", "0", "42.5%", "97.0%", "37.7%", "5.11", "0.0%"],
  ["スペイン：WordPress 以外", "Spain: not WordPress", "81", "14", "9.9%", "11.1%", "6.2%", "0.72", "79.0%"],
  ["コロンビア：WordPress", "Colombia: WordPress", "39", "0", "46.2%", "97.4%", "38.5%", "5.15", "0.0%"],
  ["アルゼンチン：WordPress", "Argentina: WordPress", "33", "0", "39.4%", "87.9%", "30.3%", "4.82", "0.0%"],
  ["ブラジル：WordPress", "Brazil: WordPress", "200", "0", "38.5%", "89.0%", "29.0%", "4.80", "2.0%"],
  ["米国：WordPress", "US: WordPress", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["米国：WordPress 以外", "US: not WordPress", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["メキシコ以外の海外：WordPress", "Other overseas: WordPress", "10,015", "0", "33.1%", "92.5%", "28.0%", "4.87", "0.1%"],
  ["日本：WordPress", "Japan: WordPress", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
];

// [bot, Mexico blocked, Mexico %, Spain %, Colombia %, Argentina %, Brazil %, US %, Japan %]  base = sites with robots.txt (MX 74 / ES 178 / CO 59 / AR 56 / BR 217 / US 3,404 / JP 2,281)
const BOTS = [
  ["GPTBot", "3", "4.1%", "5.1%", "6.8%", "10.7%", "5.1%", "3.8%", "1.2%"],
  ["Bytespider", "3", "4.1%", "5.6%", "8.5%", "8.9%", "5.1%", "4.1%", "1.1%"],
  ["CCBot", "2", "2.7%", "5.6%", "8.5%", "12.5%", "5.5%", "4.1%", "1.1%"],
  ["ClaudeBot", "2", "2.7%", "4.5%", "6.8%", "10.7%", "4.6%", "3.5%", "1.0%"],
  ["anthropic-ai", "2", "2.7%", "3.9%", "6.8%", "10.7%", "4.1%", "3.4%", "1.0%"],
  ["Google-Extended", "1", "1.4%", "4.5%", "6.8%", "10.7%", "4.6%", "3.6%", "1.1%"],
  ["Applebot-Extended", "1", "1.4%", "5.1%", "8.5%", "10.7%", "4.1%", "3.3%", "1.0%"],
  ["ChatGPT-User", "1", "1.4%", "1.1%", "0.0%", "1.8%", "0.5%", "0.4%", "0.1%"],
  ["PerplexityBot", "1", "1.4%", "1.1%", "0.0%", "0.0%", "0.5%", "0.3%", "0.1%"],
  ["OAI-SearchBot", "0", "0.0%", "1.1%", "1.7%", "0.0%", "0.5%", "0.3%", "0.0%"],
  ["Claude-SearchBot", "0", "0.0%", "1.1%", "0.0%", "0.0%", "0.5%", "0.3%", "0.0%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.5%", "0.1%", "0.0%"],
];

// [type, Mexico, Spain, Colombia, Argentina, Brazil, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "53.4%", "66.9%", "54.3%", "48.7%", "70.9%", "65.7%", "63.0%"],
  ["Organization", "48.3%", "60.5%", "50.6%", "46.1%", "64.8%", "55.4%", "54.4%"],
  ["ImageObject", "48.3%", "60.1%", "50.6%", "42.1%", "62.1%", "54.5%", "38.3%"],
  ["WebPage", "44.8%", "60.5%", "49.4%", "36.8%", "64.0%", "59.3%", "34.4%"],
  ["SearchAction", "43.1%", "59.7%", "40.7%", "31.6%", "62.8%", "56.8%", "28.9%"],
  ["BreadcrumbList", "33.6%", "39.9%", "29.6%", "25.0%", "42.5%", "44.5%", "43.4%"],
  ["ReadAction", "25.0%", "37.1%", "21.0%", "18.4%", "38.7%", "38.3%", "8.5%"],
  ["PostalAddress", "20.7%", "29.4%", "27.2%", "23.7%", "28.4%", "24.3%", "16.4%"],
  ["Person", "16.4%", "18.1%", "16.0%", "14.5%", "17.6%", "15.6%", "10.2%"],
  ["GeoCoordinates", "12.9%", "17.3%", "9.9%", "11.8%", "10.7%", "12.1%", "3.7%"],
  ["ProfessionalService", "12.9%", "14.5%", "19.8%", "25.0%", "10.0%", "10.1%", "5.6%"],
  ["LocalBusiness", "10.3%", "10.1%", "4.9%", "2.6%", "10.0%", "12.2%", "5.4%"],
  ["ContactPoint", "10.3%", "15.7%", "14.8%", "18.4%", "15.3%", "12.5%", "6.5%"],
  ["FAQPage", "10.3%", "12.5%", "16.0%", "7.9%", "13.4%", "6.2%", "3.9%"],
  ["Service", "6.9%", "11.3%", "11.1%", "11.8%", "10.3%", "6.6%", "3.5%"],
  ["AggregateRating", "2.6%", "6.9%", "4.9%", "5.3%", "5.7%", "4.6%", "0.2%"],
];

// [plugin, Mexican WP sites, share, llms.txt, JSON-LD, all 6, 6-item average]  Mexico WordPress 66; groups under 30 omitted
const PLUGINS = [
  ["Yoast SEO", "30", "45.5%", "33.3%", "96.7%", "30.0%", "5.03"],
];

// [domain ending, sites, share of reached, WordPress, HTTP 202, llms.txt, JSON-LD, all 6, 0 items]
const TLDS = [
  [".com", "52", "44.8%", "57.7%", "3.8%", "21.2%", "59.6%", "15.4%", "32.7%"],
  [".mx / .com.mx", "49", "42.2%", "57.1%", "10.2%", "20.4%", "53.1%", "20.4%", "30.6%"],
];

// [items met, Mexico, Mexico (status 200 only), Spain, Colombia, Argentina, Brazil, US, Japan]
const DIST = [
  ["0", "33.6%", "26.0%", "25.8%", "24.7%", "22.4%", "14.2%", "22.1%", "1.6%"],
  ["1", "3.4%", "3.8%", "2.4%", "4.9%", "3.9%", "2.3%", "2.5%", "4.8%"],
  ["2", "5.2%", "5.8%", "2.8%", "4.9%", "9.2%", "5.0%", "4.3%", "10.7%"],
  ["3", "4.3%", "4.8%", "0.8%", "2.5%", "10.5%", "4.2%", "3.6%", "15.4%"],
  ["4", "6.0%", "6.7%", "11.3%", "14.8%", "10.5%", "11.1%", "12.8%", "15.3%"],
  ["5", "29.3%", "32.7%", "29.4%", "25.9%", "22.4%", "37.9%", "35.7%", "41.8%"],
  ["6", "18.1%", "20.2%", "27.4%", "22.2%", "21.1%", "25.3%", "18.9%", "10.4%"],
];

const HEAD_JA = ["項目", "メキシコ", "メキシコ（ステータス200のみ）", "スペイン", "コロンビア", "アルゼンチン", "チリ", "ブラジル", "米国", "日本", "メキシコ以外の海外"];
const HEAD_EN = ["Item", "Mexico", "Mexico (status 200 only)", "Spain", "Colombia", "Argentina", "Chile", "Brazil", "US", "Japan", "Other overseas"];

export default {
  slug: "research-mx-web-agencies-ai-search-2026",
  targetQueries: [
    "メキシコ Web制作会社 AI検索 対応状況 調査",
    "メキシコ llms.txt 導入率",
    "Mexico web design agencies AI search readiness survey",
    "llms.txt adoption Mexico Latin America 2026",
    "agencias de diseño web México búsqueda con IA llms.txt estudio",
    "agencias web México robots.txt GPTBot bloqueo",
  ],
  related: ["research-es-web-agencies-ai-search-2026", "research-br-web-agencies-ai-search-2026", "research-us-web-agencies-ai-search-2026", "research-japan-vs-overseas-2026", "llms-txt"],
  locales: {
    ja: {
      title: "メキシコのWeb制作会社116社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "メキシコのWeb制作会社の自社サイト116件を調査。llms.txt は20.7%で米国と差がない一方、6項目に1つも当てはまらないサイトが33.6%。WordPress のサイトは他国と同じ水準でした。",
      h1: "メキシコのWeb制作会社の自社サイト116件に見るAI検索への対応（2026年11月）",
      lead: "メキシコのWeb制作会社の自社サイト116件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは20.7%で、米国（23.1%）と統計的な差は見られませんでした。一方、AI検索に関わる6項目の平均は3.06で、到達100件以上の17か国の中でイタリアに次いで低く、6項目に1つも当てはまらないサイトが33.6%ありました。WordPress のサイト66件だけを見ると llms.txt 33.3%・JSON-LD 89.4%で、米国・スペイン・ブラジルなどの WordPress サイトと llms.txt に統計的な差はありませんでした。0項目の39件はすべて WordPress 以外のサイトでした。",
      intro: [
        "公開：2026年12月6日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、中南米の国は[ブラジル](/guide/research-br-web-agencies-ai-search-2026)に次いで2か国目、スペイン語圏は[スペイン](/guide/research-es-web-agencies-ai-search-2026)に次いで2か国目です（ほかに[米国](/guide/research-us-web-agencies-ai-search-2026)・[イタリア](/guide/research-it-web-agencies-ai-search-2026)など）。日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とスペイン語版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "メキシコのWeb制作会社の自社サイト116件のうち、llms.txt があったのは20.7%（24件）でした。米国（23.1%、p=0.55）・カナダ（22.9%、p=0.59）と統計的な差はなく、スペイン（31.9%、p=0.028）・ブラジル（34.1%、p=0.009）より低く、日本（13.4%、p=0.026）より高い値でした。",
            "AI検索に関わる6項目の平均は3.06、1つも当てはまらないサイトは33.6%（39件）、JSON-LD があったのは55.2%でした。到達100件以上の17か国の中で、平均と JSON-LD はイタリアに次いで低く、0項目の割合はイタリアに次いで高い値です（米国は平均3.65・0項目22.1%・JSON-LD 69.0%、0項目 p=0.003・JSON-LD p=0.002）。",
            "WordPress のサイト66件は llms.txt 33.3%・JSON-LD 89.4%・6項目の平均4.85で、0項目のサイトはありませんでした。llms.txt は米国（30.1%）・スペイン（42.5%）・コロンビア（46.2%）・ブラジル（38.5%）の WordPress サイトと統計的な差が見られませんでした。WordPress 以外の50件は平均0.70で、78.0%が0項目でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がメキシコとなっている制作会社サイト167件のうち、トップページに到達できた116件です。一般企業のサイト全体ではありません。比較には同じ調査のスペイン（248件）・コロンビア（81件）・アルゼンチン（76件）・チリ（50件）・ブラジル（261件）・米国（4,472件）・日本（2,486件）・メキシコ以外の海外（13,236件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：メキシコでトップページがステータス202を返したのは12件（到達件数の10.3%）で、すべて WordPress 以外のサイトでした。この12件には JSON-LD も llms.txt も robots.txt もありませんでした。202のページはほとんどの項目が「なし」になるため、ステータス200のサイト（104件）だけの値も表に並べました。",
            "統計：メキシコと他の地域の差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。到達116件は17か国の中でイタリアに次いで小さく、差が実際にあっても検定で「差なし」になりやすい点に注意してください。コロンビア・アルゼンチン・チリは到達100件未満のため17か国の表には入っていませんが、30件以上あるため比較の列に入れました。30件未満の区分は載せていません（チリのAIボットのブロック率は robots.txt があるサイトが28件のため「—」）。地域（州・都市）は収集リストの167件中88件で空欄だったため、地域別の分析はしていません。",
          ],
        },
        {
          heading: "結果：メキシコとスペイン・中南米・米国・日本の比較",
          paragraphs: [
            "メキシコは JSON-LD（55.2%）・meta description（56.9%）・canonical（61.2%）・robots.txt（63.8%）が、米国・メキシコ以外の海外より11〜17ポイントほど低い値でした（米国との差は p=0.002〜0.011、メキシコ以外の海外とはいずれも p<0.001）。llms.txt（20.7%）と6項目すべて（18.1%）は、米国（23.1%・18.9%、p=0.55・0.82）・メキシコ以外の海外（26.4%・21.8%、p=0.16・0.33）と統計的な差が見られませんでした。",
            "同じスペイン語圏と比べると、スペインは llms.txt（31.9%、p=0.028）と JSON-LD（69.0%、p=0.010）でメキシコより高く、6項目すべて（27.4%、p=0.054）はわずかに有意ではありませんでした。コロンビア（81件）・アルゼンチン（76件）とは llms.txt（30.9%・28.9%、p=0.10・0.19）・JSON-LD（60.5%・57.9%、p=0.46・0.71）とも差が見られず、メキシコは HTTP 202 の割合（10.3%）が両国（2.5%・2.6%、p=0.034・0.044）より高い点が違いました。チリ（50件）は WordPress が32.0%と低く（p=0.003）、0項目が46.0%でした。ブラジルは llms.txt（34.1%、p=0.009）・JSON-LD（74.7%）・0項目の少なさ（14.2%）でメキシコを上回りました（後の2つは p<0.001）。",
            "ステータス200のサイト（104件）だけで比べると、メキシコの llms.txt は23.1%で、米国（27.2%、p=0.36）・メキシコ以外の海外（29.7%、p=0.14）と差が見られず、スペイン（33.8%、p=0.049）・ブラジル（35.3%、p=0.024）よりは低い値でした。JSON-LD は61.5%で、ステータス200どうしでも米国（81.1%）・メキシコ以外の海外（81.1%）より低く（いずれも p<0.001）、コロンビア（62.0%、p=0.95）・アルゼンチン（59.5%、p=0.78）とはほぼ同じでした。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（メキシコ74件・メキシコのステータス200のみ74件・スペイン178件・コロンビア59件・アルゼンチン56件・ブラジル217件・米国3,404件・日本2,281件・メキシコ以外の海外10,396件。チリは28件で30件未満のため省略）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の中での位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）を、6項目の平均の高い順に並べました。メキシコは6項目の平均と JSON-LD で16位、0項目の割合でイタリアに次いで2番目に高い値でした。llms.txt は14位、6項目すべては13位で、平均ほどは下位ではありません。FAQPage（10.3%）は7位で、米国（6.2%）・日本（3.9%）より高い値でした。",
          ],
          table: {
            head: ["国", "到達件数", "HTTP 202", "llms.txt", "6項目すべて", "6項目の平均", "0項目", "JSON-LD", "AIボットをブロック"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国。6項目の平均の高い順。「AIボットをブロック」の分母は robots.txt があるサイト。2026年11月12日集計。",
          },
        },
        {
          heading: "WordPress かどうかで二つに分かれる",
          paragraphs: [
            "メキシコの制作会社サイトのうち WordPress は56.9%（66件）で、米国（74.5%）・メキシコ以外の海外（75.7%）より低い割合でした（いずれも p<0.001）。WordPress のサイト66件は JSON-LD 89.4%・6項目の平均4.85 で、0項目のサイトはなく、86.4%が4項目以上、75.8%が5項目以上でした。WordPress 以外の50件は JSON-LD 10.0%・llms.txt 4.0%・平均0.70 で、39件（78.0%）が0項目でした。0項目の39件は、ステータス202を返した12件と、ステータス200で返ったものの構造化データ・meta description・canonical・robots.txt・llms.txt のどれも見つからなかった27件です。ステータス200の WordPress 以外のサイト（38件）だけにしても、0項目は71.1%でした。JavaScript で後から中身を出すサイトや、ホスティング側で robots.txt を出さないサイトは、この調査では「なし」になります。",
            "WordPress のサイトどうしで比べると、メキシコの llms.txt（33.3%）は、米国（30.1%、p=0.57）・スペイン（42.5%、p=0.20）・コロンビア（46.2%、p=0.19）・アルゼンチン（39.4%、p=0.55）・ブラジル（38.5%、p=0.45）・メキシコ以外の海外（33.1%、p=0.97）と統計的な差が見られませんでした。JSON-LD（89.4%）はスペインの WordPress サイト（97.0%）より低い値でした（p=0.018）。日本の WordPress サイト（llms.txt 14.0%）よりは llms.txt・6項目すべてとも高い値でした（いずれも p<0.001）。",
          ],
          table: {
            head: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: WPSPLIT.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。コロンビア・アルゼンチン・ブラジルの WordPress 以外は、メキシコとの比較の中心ではないため行を省いています。",
          },
        },
        {
          heading: "ボット別のブロック率",
          paragraphs: [
            "メキシコで robots.txt があるサイト74件について、ボットごとにトップページをブロックしている割合です。AIボットのブロック率は4.1%（3件）で、米国（4.3%、p=1.00）・スペイン（5.6%、p=0.76）・ブラジル（5.5%、p=0.77）・メキシコ以外の海外（5.1%、p=1.00）とほぼ同じでした。コロンビア（10.2%、p=0.18）・アルゼンチン（12.5%、p=0.10）はメキシコより高めですが、件数が小さく統計的な差は見られませんでした。ブロックされていたのは主に学習用とされるボットで、1件は質問時の取得に使われる ChatGPT-User と PerplexityBot もブロックしていました。OAI-SearchBot・Claude-SearchBot をブロックしていたサイトはありませんでした。",
          ],
          table: {
            head: ["ボット", "メキシコ（件数）", "メキシコ", "スペイン", "コロンビア", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（メキシコ74件・スペイン178件・コロンビア59件・アルゼンチン56件・ブラジル217件・米国3,404件・日本2,281件）。トップページ（/）に対する判定。メキシコの件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "GPTBot をブロックしていた3件は、すべて OAI-SearchBot をブロックしていませんでした。",
            "AIボットのどれかをブロックしていた3件の組み合わせは、(1) GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つ、(2) GPTBot・ChatGPT-User・ClaudeBot・anthropic-ai・PerplexityBot・CCBot・Bytespider の7つ、(3) GPTBot だけ、でした。",
            "Googlebot・Bingbot をブロックしていたサイトはありませんでした。",
            "robots.txt でAIボットの名前を挙げていたのは10件（robots.txt があるサイトの13.5%）で、そのうち6件はどのAIボットもトップページをブロックしていませんでした。",
            "AIボットをブロックしていた3件のうち1件には llms.txt もありました。",
            "robots.txt に Sitemap の行があったのは、robots.txt があるサイトの95.9%で、17か国の中で最も高い割合でした。一方、robots.txt があるサイトの割合（63.8%）は17か国でイタリアに次いで低い値です。",
          ],
        },
        {
          heading: "llms.txt の中身と、5項目のサイトに欠けていたもの",
          list: [
            "llms.txt があった24件の行数の中央値は36行でした。llms-full.txt があったのは2件（1.7%）です。",
            "6項目のうち5項目を満たしたサイトは34件で、そのうち32件は欠けていた1項目が llms.txt でした。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、メキシコでは WebSite（53.4%）・Organization（48.3%）・ImageObject（48.3%）・WebPage（44.8%）・SearchAction（43.1%）が多く、スペイン・ブラジル・米国より低く、コロンビアと近い値でした。これらは WordPress のSEOプラグインがよく出す型で、WordPress の割合の低さが表れています。LocalBusiness（10.3%）・GeoCoordinates（12.9%）・FAQPage（10.3%）は他の地域と同じ程度でした。JSON-LD があった64件のうち、JSON として読み込めないものがあったのは1件（1.6%）でした。",
          ],
          table: {
            head: ["@type", "メキシコ", "スペイン", "コロンビア", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。メキシコ116件・スペイン248件・コロンビア81件・アルゼンチン76件・ブラジル261件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "SEOプラグインとドメイン",
          paragraphs: [
            "メキシコの WordPress サイト66件では、Yoast SEO が45.5%（30件）で検出されました。検出なし（15件）・Rank Math（14件）・AIOSEO（6件）・SEOPress（1件）は30件未満のため表に載せていません。Yoast SEO のサイトは llms.txt 33.3%・JSON-LD 96.7% でした。",
            "ドメインの末尾は .com が52件（到達件数の44.8%）、.mx と .com.mx が合わせて49件（42.2%）でした。.com.mx（25件）と .mx（24件）はそれぞれ30件未満のため合わせています。2つのグループは llms.txt（21.2%・20.4%）・0項目（32.7%・30.6%）がほぼ同じで、HTTP 202 は .mx 系（10.2%）が .com（3.8%）より多めでした。",
          ],
          table: {
            head: ["SEOプラグイン", "メキシコの WordPress サイト", "割合", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均"],
            rows: PLUGINS,
            caption: "メキシコの WordPress サイト66件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: "ドメインの末尾別",
          table: {
            head: ["ドメインの末尾", "件数", "到達件数に占める割合", "WordPress", "HTTP 202", "llms.txt", "JSON-LD", "6項目すべて", "0項目"],
            rows: TLDS,
            caption: "メキシコの到達116件のうち、30件以上ある区分。.mx 系は .com.mx（25件）と .mx（24件）の合計。残りの15件は .es・.agency・.studio など。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "メキシコは「0項目」（33.6%）が最も多く、次が「5項目」（29.3%）と「6項目」（18.1%）で、1〜3項目は合わせて12.9%でした。両端に分かれる形はスペイン・米国と同じですが、メキシコは0項目の側が厚くなっています。ステータス200のサイトだけにすると0項目は26.0%で、スペイン（25.8%）とほぼ同じになります。",
          ],
          table: {
            head: ["当てはまる項目数", "メキシコ", "メキシコ（ステータス200のみ）", "スペイン", "コロンビア", "アルゼンチン", "ブラジル", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。メキシコ116件（ステータス200のみ104件）、スペイン248件、コロンビア81件、アルゼンチン76件、ブラジル261件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "メキシコのWeb制作会社の自社サイトの20.7%に llms.txt があった（米国23.1%、スペイン31.9%、ブラジル34.1%、日本13.4%）（Nurevo AEO 調査、2026年11月、116件）。",
            "メキシコのWeb制作会社の自社サイトの33.6%は、AI検索に関わる6項目に1つも当てはまらず、到達100件以上の17か国でイタリアに次いで高い割合だった（Nurevo AEO 調査、2026年11月）。",
            "メキシコのWeb制作会社の WordPress サイトの33.3%に llms.txt があり、米国（30.1%）・スペイン（42.5%）の WordPress サイトと統計的な差はなかった（Nurevo AEO 調査、2026年11月）。",
            "メキシコのWeb制作会社の自社サイトで、6項目のうち5項目を満たした34件のうち32件は、欠けていたのが llms.txt だった（Nurevo AEO 調査、2026年11月）。",
            "メキシコのWeb制作会社の自社サイトで robots.txt でAIボットをブロックしていたのは4.1%（74件中3件）で、米国（4.3%）とほぼ同じだった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、メキシコの制作会社全体を代表する標本ではありません。到達116件は小さく、ボット別などの件数はさらに小さい数です。地域ごとの分析は行っていません。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（51件、収集リストの30.5%）は除いています。HTTP 202 を返した12件は、ボット対策などで実際のトップページとは違うページを見ている可能性があります。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。メキシコの制作会社サイトは、llms.txt では米国やカナダと同じ水準でしたが、JSON-LD・meta description・robots.txt などの基本的な項目では低めで、国全体の平均は17か国の下から2番目でした。WordPress のサイトだけを見ると llms.txt・6項目すべては他国と同じ水準で、差の多くは WordPress 以外のサイトの割合から来ていました。WordPress 以外のサイトの多くはこの調査の方法では項目を確認できませんでしたが、実際に項目がないのか、JavaScript での表示やボット対策など調査の方法で見えていないだけなのかは、この調査では区別できません。5項目のサイトの多くは llms.txt だけが欠けており、残りが1項目のサイトが多いことは事実として言えます。どのボットをブロックするかは各サイトの判断です。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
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
        { q: "メキシコの制作会社サイトはAI検索への対応が遅れていますか？", a: "llms.txt は20.7%で、米国（23.1%）・カナダ（22.9%）と統計的な差はありませんでした。一方、6項目の平均（3.06）と JSON-LD（55.2%）は到達100件以上の17か国でイタリアに次いで低い値でした。WordPress のサイトだけを見ると llms.txt 33.3%で、他国の WordPress サイトと差はありませんでした（2026年11月、制作会社の自社サイト）。" },
        { q: "ほかの中南米の国と比べてどうですか？", a: "コロンビア（81件）・アルゼンチン（76件）とは llms.txt・JSON-LD・6項目すべてに統計的な差は見られませんでした。ブラジル（261件）は llms.txt 34.1%・0項目14.2%で、メキシコより高い水準でした。" },
        { q: "メキシコではAIクローラーをブロックするサイトが多いですか？", a: "robots.txt があるサイトの4.1%（74件中3件）で、米国（4.3%）とほぼ同じでした。GPTBot をブロックした3件はすべて OAI-SearchBot を許可していました。" },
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
      title: "AI Search Readiness of 116 Mexican Web Agency Websites (2026) | Nurevo",
      description: "116 Mexican web agency sites: 20.7% have an llms.txt, level with the US, but 33.6% meet none of six AI-search items. Mexican WordPress sites match other countries.",
      h1: "AI search readiness of Mexican web design agencies: 116 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 116 Mexican web design agencies' own websites. 20.7% had an llms.txt, not significantly different from the US (23.1%). But their average on the six AI-search items we check was 3.06, second-lowest of the 17 countries with 100+ sites in our survey after Italy, and 33.6% met none of the six. Among the 66 WordPress sites, 33.3% had an llms.txt and 89.4% had JSON-LD, with no statistically significant difference in llms.txt from WordPress agency sites in the US, Spain or Brazil. All 39 zero-item sites were non-WordPress.",
      intro: [
        "Published 6 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports: the second in Latin America after [Brazil](/guide/research-br-web-agencies-ai-search-2026), and the second Spanish-speaking country after [Spain](/guide/research-es-web-agencies-ai-search-2026) (others include the [US](/guide/research-us-web-agencies-ai-search-2026) and [Italy](/guide/research-it-web-agencies-ai-search-2026)). For Japan against all 25 overseas countries and regions, see [this report](/guide/research-japan-vs-overseas-2026). A Spanish version is also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "20.7% (24) of 116 Mexican web agency websites had an llms.txt. That is not significantly different from the US (23.1%, p=0.55) or Canada (22.9%, p=0.59); it is lower than Spain (31.9%, p=0.028) and Brazil (34.1%, p=0.009) and higher than Japan (13.4%, p=0.026).",
            "The average on six AI-search items was 3.06, 33.6% (39 sites) met none, and 55.2% had JSON-LD. Among the 17 countries with 100+ reached sites, the average and JSON-LD were second-lowest and the zero-item share second-highest, each after Italy (US: average 3.65, no items 22.1%, JSON-LD 69.0%; p=0.003 for no items, p=0.002 for JSON-LD).",
            "The 66 WordPress sites had llms.txt 33.3%, JSON-LD 89.4% and a six-item average of 4.85, and none scored zero. Their llms.txt share was not significantly different from WordPress sites in the US (30.1%), Spain (42.5%), Colombia (46.2%) or Brazil (38.5%). The 50 non-WordPress sites averaged 0.70, and 78.0% met no items.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the 167 agency sites listed as Mexico in our collection list, 116 home pages could be reached. This is not a sample of all business websites. For comparison we use the same survey's Spain (248), Colombia (81), Argentina (76), Chile (50), Brazil (261), the US (4,472), Japan (2,486) and all overseas sites except Mexico (13,236).",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of the 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: 12 Mexican home pages (10.3% of reached) answered with status 202, all of them non-WordPress. None of the 12 had JSON-LD, an llms.txt or a robots.txt. A 202 page scores \"no\" on almost every item, so the tables also show figures for the 104 status-200 sites only.",
            "Statistics: differences between Mexico and other groups were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. With 116 reached sites, Mexico is the second-smallest of the 17 countries, so real differences may not reach significance. Colombia, Argentina and Chile have fewer than 100 reached sites and are not in the 17-country table, but have 30+ and appear as comparison columns. Groups under 30 sites are not shown (AI bot blocking for Chile, with 28 sites with a robots.txt, is shown as \"—\"). 88 of the 167 listed sites have no state or city in our list, so we did not split by region.",
          ],
        },
        {
          heading: "Results: Mexico compared with Spain, Latin America, the US and Japan",
          paragraphs: [
            "Mexico was roughly 11–17 points below the US and other overseas agencies on JSON-LD (55.2%), meta descriptions (56.9%), canonical links (61.2%) and robots.txt (63.8%) (p=0.002–0.011 against the US; p<0.001 against other overseas agencies). On llms.txt (20.7%) and all six items (18.1%) there was no statistically significant difference from the US (23.1%, 18.9%; p=0.55, 0.82) or other overseas agencies (26.4%, 21.8%; p=0.16, 0.33).",
            "Among Spanish-speaking countries, Spain was higher than Mexico on llms.txt (31.9%, p=0.028) and JSON-LD (69.0%, p=0.010); the gap on all six items (27.4%, p=0.054) fell just short of significance. Against Colombia (81 sites) and Argentina (76) there was no significant difference on llms.txt (30.9%, 28.9%; p=0.10, 0.19) or JSON-LD (60.5%, 57.9%; p=0.46, 0.71); Mexico differed mainly in its higher share of HTTP 202 responses (10.3% vs 2.5% and 2.6%; p=0.034, 0.044). Chile (50 sites) had a low WordPress share (32.0%, p=0.003) and 46.0% zero-item sites. Brazil was ahead of Mexico on llms.txt (34.1%, p=0.009), JSON-LD (74.7%) and few zero-item sites (14.2%) (the last two p<0.001).",
            "Among status-200 sites only (104), Mexico's llms.txt share was 23.1%, not significantly different from the US (27.2%, p=0.36) or other overseas agencies (29.7%, p=0.14), and lower than Spain (33.8%, p=0.049) and Brazil (35.3%, p=0.024). JSON-LD was 61.5%, still below the US (81.1%) and other overseas agencies (81.1%) on a status-200 basis (both p<0.001), and about the same as Colombia (62.0%, p=0.95) and Argentina (59.5%, p=0.78).",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. The base for \"blocks\" and \"names an AI bot\" is sites with a robots.txt (Mexico 74, Mexico status 200 only 74, Spain 178, Colombia 59, Argentina 56, Brazil 217, US 3,404, Japan 2,281, other overseas 10,396; Chile has 28, under 30, so not shown). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Where Mexico sits among 17 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan), sorted by six-item average. Mexico ranks 16th on the six-item average and JSON-LD, and has the second-highest share of zero-item sites after Italy. On llms.txt it ranks 14th and on all six items 13th — less far down than the average suggests. On FAQPage (10.3%) it ranks 7th, above the US (6.2%) and Japan (3.9%).",
          ],
          table: {
            head: ["Country", "Reached", "HTTP 202", "llms.txt", "All 6 items", "6-item average", "No items", "JSON-LD", "Blocks an AI bot"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100+ reached sites, by six-item average. The base for \"blocks an AI bot\" is sites with a robots.txt. Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Two groups: WordPress and the rest",
          paragraphs: [
            "56.9% (66) of Mexican agency sites run WordPress, lower than the US (74.5%) and other overseas agencies (75.7%) (both p<0.001). The WordPress sites had JSON-LD 89.4% and a six-item average of 4.85; none scored zero, 86.4% met four or more items and 75.8% met five or more. The 50 non-WordPress sites had JSON-LD 10.0%, llms.txt 4.0% and an average of 0.70, and 39 of them (78.0%) met no items. Those 39 are 12 sites that answered 202 and 27 that answered 200 but had no structured data, meta description, canonical link, robots.txt or llms.txt that we could find. Even among the 38 non-WordPress sites answering 200, 71.1% met no items. Sites that render content with JavaScript, or whose host serves no robots.txt, score \"no\" in this survey.",
            "Among WordPress sites only, Mexico's llms.txt share (33.3%) was not significantly different from the US (30.1%, p=0.57), Spain (42.5%, p=0.20), Colombia (46.2%, p=0.19), Argentina (39.4%, p=0.55), Brazil (38.5%, p=0.45) or other overseas agencies (33.1%, p=0.97). Its JSON-LD share (89.4%) was lower than Spanish WordPress sites (97.0%, p=0.018). Compared with Japanese WordPress sites (llms.txt 14.0%), Mexico was higher on llms.txt and all six items (both p<0.001).",
          ],
          table: {
            head: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: WPSPLIT.map(([, en, ...v]) => [en, ...v]),
            caption: "Reached sites split by WordPress or not. Non-WordPress rows for Colombia, Argentina and Brazil are left out to keep the focus on Mexico.",
          },
        },
        {
          heading: "Blocking by bot",
          paragraphs: [
            "For Mexico's 74 sites with a robots.txt, the share blocking each bot from the home page. Mexico's AI bot blocking rate, 4.1% (3 sites), was about the same as the US (4.3%, p=1.00), Spain (5.6%, p=0.76), Brazil (5.5%, p=0.77) and other overseas agencies (5.1%, p=1.00). Colombia (10.2%, p=0.18) and Argentina (12.5%, p=0.10) were higher, but the counts are small and the differences were not statistically significant. The bots blocked were mostly those generally described as training crawlers; one site also blocked ChatGPT-User and PerplexityBot, which fetch pages when a user asks. No Mexican site blocked OAI-SearchBot or Claude-SearchBot.",
          ],
          table: {
            head: ["Bot", "Mexico (sites)", "Mexico", "Spain", "Colombia", "Argentina", "Brazil", "US", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Mexico 74, Spain 178, Colombia 59, Argentina 56, Brazil 217, US 3,404, Japan 2,281). Judged for the home page (/). Mexico's counts are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "All 3 sites blocking GPTBot left OAI-SearchBot unblocked.",
            "The 3 sites blocking any AI bot used these combinations: (1) seven bots — GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended; (2) seven bots — GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, CCBot and Bytespider; (3) GPTBot only.",
            "No site blocked Googlebot or Bingbot.",
            "10 sites (13.5% of sites with a robots.txt) named an AI bot; 6 of them blocked none of the AI bots from the home page.",
            "1 of the 3 sites blocking an AI bot also had an llms.txt.",
            "95.9% of robots.txt files included a Sitemap line, the highest share of the 17 countries. The share of sites with a robots.txt at all (63.8%), however, was second-lowest after Italy.",
          ],
        },
        {
          heading: "llms.txt contents and what five-item sites were missing",
          list: [
            "The median llms.txt among the 24 sites that had one was 36 lines. 2 sites (1.7%) had an llms-full.txt.",
            "34 sites met five of the six items; for 32 of them the missing item was the llms.txt.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common types in Mexican home-page JSON-LD were WebSite (53.4%), Organization (48.3%), ImageObject (48.3%), WebPage (44.8%) and SearchAction (43.1%) — below Spain, Brazil and the US and close to Colombia. These are the types WordPress SEO plugins typically output, so the gap mirrors Mexico's lower WordPress share. LocalBusiness (10.3%), GeoCoordinates (12.9%) and FAQPage (10.3%) were in line with other groups. Of the 64 sites with JSON-LD, 1 (1.6%) had a block that failed to parse.",
          ],
          table: {
            head: ["@type", "Mexico", "Spain", "Colombia", "Argentina", "Brazil", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types counted). Mexico 116, Spain 248, Colombia 81, Argentina 76, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "SEO plugins and domains",
          paragraphs: [
            "Among Mexico's 66 WordPress sites, Yoast SEO was detected on 45.5% (30). No plugin detected (15), Rank Math (14), AIOSEO (6) and SEOPress (1) are under 30 and not shown. Yoast SEO sites had llms.txt 33.3% and JSON-LD 96.7%.",
            "52 sites (44.8% of reached) use .com and 49 (42.2%) use .mx or .com.mx; .com.mx (25) and .mx (24) are each under 30, so they are combined. The two groups were close on llms.txt (21.2%, 20.4%) and zero-item sites (32.7%, 30.6%); HTTP 202 was more common among .mx domains (10.2%) than .com (3.8%).",
          ],
          table: {
            head: ["SEO plugin", "Mexican WordPress sites", "Share", "llms.txt", "JSON-LD", "All 6 items", "6-item average"],
            rows: PLUGINS,
            caption: "Mexico's 66 WordPress sites. Plugin detected from strings in the home-page HTML (first match in the order Yoast → Rank Math → AIOSEO → SEOPress). Groups under 30 omitted.",
          },
        },
        {
          heading: "By domain ending",
          table: {
            head: ["Domain ending", "Sites", "Share of reached", "WordPress", "HTTP 202", "llms.txt", "JSON-LD", "All 6 items", "No items"],
            rows: TLDS,
            caption: "Groups with 30+ of Mexico's 116 reached sites. \".mx / .com.mx\" combines .com.mx (25) and .mx (24). The other 15 use .es, .agency, .studio and similar.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "In Mexico, zero items is the most common score (33.6%), followed by five (29.3%) and six (18.1%); one to three items together account for 12.9%. Spain and the US share this two-ended shape, but Mexico's zero end is heavier. Among status-200 sites only, 26.0% score zero — about the same as Spain (25.8%).",
          ],
          table: {
            head: ["Items met", "Mexico", "Mexico (status 200 only)", "Spain", "Colombia", "Argentina", "Brazil", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Mexico 116 (status 200 only 104), Spain 248, Colombia 81, Argentina 76, Brazil 261, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, provided you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "20.7% of Mexican web design agencies' own websites had an llms.txt (US 23.1%, Spain 31.9%, Brazil 34.1%, Japan 13.4%) (Nurevo AEO survey, November 2026, 116 sites).",
            "33.6% of Mexican web agency websites met none of six AI-search items checked, the second-highest share of 17 countries after Italy (Nurevo AEO survey, November 2026).",
            "33.3% of Mexican web agencies' WordPress sites had an llms.txt, not significantly different from WordPress agency sites in the US (30.1%) or Spain (42.5%) (Nurevo AEO survey, November 2026).",
            "Of 34 Mexican web agency websites meeting five of six AI-search items, 32 were missing only an llms.txt (Nurevo AEO survey, November 2026).",
            "4.1% (3 of 74) of Mexican web agency websites with a robots.txt blocked an AI bot, about the same as the US (4.3%) (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not all business websites. Country comes from our collection list, which is not a representative sample of Mexican agencies. 116 reached sites is a small number, and counts by bot are smaller still. We did not analyse by region.",
            "Only the home page was examined. robots.txt is judged for the home page (/); partial blocks and firewall or CDN blocking are not counted. We checked whether an llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (51, 30.5% of the list) are excluded. The 12 sites answering 202 may have served something other than their real home page, for example because of bot protection. Content or structured data added by JavaScript is not counted, so non-WordPress figures may be understated.",
            "SEO plugins are detected from HTML strings; sites that hide traces or run several plugins may be misclassified.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This section is our interpretation. On llms.txt, Mexican agency sites were level with the US and Canada, but they were lower on basics such as JSON-LD, meta descriptions and robots.txt, putting the national average second from the bottom of the 17 countries. Among WordPress sites, their llms.txt and all-six-items figures are on a par with other countries; most of the gap comes from the share of non-WordPress sites. Many non-WordPress sites showed none of the items with our method, but this survey cannot tell whether those items are truly missing or simply invisible to our method (for example, content rendered with JavaScript or bot protection). It is a fact that most five-item sites lacked only an llms.txt. Which bots to block is each site's own decision. Having these items in place does not guarantee appearing in AI answers.",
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
        { q: "Are Mexican agencies behind on AI search readiness?", a: "On llms.txt, no: 20.7%, not significantly different from the US (23.1%) or Canada (22.9%). The six-item average (3.06) and JSON-LD (55.2%) were second-lowest of the 17 countries with 100+ sites, after Italy. Among WordPress sites only, 33.3% had an llms.txt, in line with other countries (November 2026, agencies' own websites)." },
        { q: "How does Mexico compare with other Latin American countries?", a: "There was no statistically significant difference from Colombia (81 sites) or Argentina (76) on llms.txt, JSON-LD or all six items. Brazil (261) was ahead, with llms.txt 34.1% and only 14.2% zero-item sites." },
        { q: "Do many Mexican sites block AI crawlers?", a: "4.1% of sites with a robots.txt (3 of 74), about the same as the US (4.3%). All 3 sites blocking GPTBot left OAI-SearchBot unblocked." },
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
