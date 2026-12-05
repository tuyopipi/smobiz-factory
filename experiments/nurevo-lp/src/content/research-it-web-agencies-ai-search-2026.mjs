// Content page: research report (country report: Italy). AI search readiness
// of Italian web design agencies' own websites, compared with Spain, France,
// Portugal, the Netherlands, the UK, the US, Japan and all other overseas
// agencies. November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Italy totals match
// summary.byCountry.IT: 110 reached, llms.txt 20.0%, JSON-LD 49.1%, WordPress
// 51.8%, AI bot blocked 9.5%, 6-item average 2.7). Country = the "co" field of
// our collection list (IT; 253 listed, 143 not reached). Do not add a figure
// that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// HTTP 202: 25 Italian home pages (22.7% of reached) answered 202, all
// non-WordPress; none had JSON-LD or an llms.txt, 2 had a robots.txt.
// Score 0: 46 sites = 24 answering 202 + 22 answering 200 (all 46 non-WordPress).
// "Italy, status 200 only" = 85 sites (61 with robots.txt, 5 blocking).
// "Other overseas" = all non-Japan sites except Italy (13,242 reached;
// 10,407 with robots.txt).
// Chi-square (2x2, no continuity correction), Italy vs: Spain llms.txt
// p=0.021, all 6 p=0.039, JSON-LD p<0.001, 0 items p=0.002; France llms.txt
// p=0.17, all 6 p=0.14, JSON-LD / 0 items p<0.001; Portugal llms.txt p=0.40,
// JSON-LD p=0.40, 0 items p=0.76; Netherlands llms.txt p=0.50, JSON-LD
// p<0.001; UK llms.txt p=0.71, all 6 p=0.91; US llms.txt p=0.45, all 6
// p=0.66, JSON-LD p<0.001, 0 items p<0.001, 202 p=0.026; other overseas
// llms.txt p=0.13, all 6 p=0.25, JSON-LD / 0 items / WordPress / 202 p<0.001;
// Japan llms.txt p=0.048, all 6 p=0.022.
// Status 200 only, Italy 85 vs: US 3,801 llms.txt 27.2% p=0.80, all 6 22.3%
// p=0.98, JSON-LD 81.1% p<0.001; UK 802 25.3% p=0.91; France 398 26.9%
// p=0.85; other overseas 11,790 29.7% p=0.45, JSON-LD 81.1% p<0.001; Spain 234
// 33.8% p=0.18, JSON-LD 73.1% p=0.098; Japan llms.txt p=0.001, all 6 p<0.001.
// AI bot blocking (Fisher's exact test): US p=0.057, UK 0.13, Spain 0.38,
// Netherlands 0.77, other overseas 0.14, France p=0.005, Japan p<0.001.
// WordPress only: Italy 57 — llms.txt 36.8%, JSON-LD 93.0%, all 6 33.3%; vs
// Spain WP p=0.45, France WP 0.15, Netherlands WP 0.37, UK WP 0.16, US WP 0.27,
// other overseas WP 0.55 (llms.txt); Japan WP llms.txt / all 6 p<0.001.
// Groups under 30 sites are not shown: Rank Math 13, AIOSEO 2 and "none
// detected" 7 Italian WordPress sites; .com 25 sites; Italian non-WordPress
// sites answering 200 (28); AI bot blocking for Portugal (27 with robots.txt).
// Region: 149 of 253 listed have no city, so no regional split.
// Italian translation: src/content/research-it-web-agencies-ai-search-2026/it.json

// [ja label, en label, Italy, Italy (status 200 only), Spain, France, Portugal, Netherlands, UK, US, Japan, other overseas (excl. Italy)]
const COMPARE = [
  ["到達件数", "Sites reached", "110", "85", "248", "405", "46", "127", "942", "4,472", "2,486", "13,242"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "22.7%", "0.0%", "5.6%", "1.7%", "2.2%", "11.8%", "14.9%", "15.0%", "0.0%", "11.0%"],
  ["WordPress", "WordPress", "51.8%", "67.1%", "67.3%", "92.3%", "47.8%", "76.4%", "73.4%", "74.5%", "92.3%", "75.7%"],
  ["llms.txt", "llms.txt", "20.0%", "25.9%", "31.9%", "26.4%", "26.1%", "23.6%", "21.5%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "1.8%", "2.4%", "3.6%", "1.2%", "10.9%", "0.8%", "1.3%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "49.1%", "63.5%", "69.0%", "90.1%", "56.5%", "74.0%", "68.8%", "69.0%", "69.4%", "72.2%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.0%", "0.0%", "1.2%", "1.1%", "0.0%", "0.0%", "2.0%", "1.6%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "44.5%", "57.6%", "62.9%", "81.2%", "56.5%", "58.3%", "59.6%", "59.4%", "58.9%", "63.7%"],
  ["FAQPage", "FAQPage", "2.7%", "3.5%", "12.5%", "13.1%", "15.2%", "3.9%", "8.0%", "6.2%", "3.9%", "9.4%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "15.5%", "20.0%", "22.2%", "24.7%", "8.7%", "13.4%", "16.9%", "19.1%", "7.8%", "19.6%"],
  ["meta description", "Meta description", "51.8%", "67.1%", "65.7%", "90.4%", "54.3%", "66.9%", "69.3%", "68.0%", "90.7%", "71.6%"],
  ["Open Graph", "Open Graph", "50.0%", "64.7%", "67.3%", "90.9%", "56.5%", "73.2%", "69.1%", "69.1%", "81.3%", "72.6%"],
  ["canonical", "Canonical link", "52.7%", "68.2%", "70.6%", "93.6%", "58.7%", "75.6%", "72.7%", "74.3%", "84.6%", "76.6%"],
  ["robots.txt", "robots.txt", "57.3%", "71.8%", "71.8%", "93.3%", "58.7%", "72.4%", "74.2%", "76.1%", "91.8%", "78.6%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "9.5%", "8.2%", "5.6%", "1.9%", "—", "7.6%", "4.7%", "4.3%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "14.3%", "11.5%", "14.0%", "7.4%", "—", "12.0%", "9.3%", "8.8%", "2.5%", "11.7%"],
  ["6項目の平均", "6-item average", "2.70", "3.48", "3.67", "4.71", "3.02", "3.66", "3.61", "3.65", "4.05", "3.84"],
  ["5項目以上", "5+ items", "40.9%", "52.9%", "56.9%", "74.3%", "47.8%", "51.2%", "55.1%", "54.6%", "52.2%", "58.3%"],
  ["6項目すべて", "All 6 items", "17.3%", "22.4%", "27.4%", "24.0%", "23.9%", "18.9%", "17.7%", "18.9%", "10.4%", "21.8%"],
  ["0項目", "No items", "41.8%", "25.9%", "25.8%", "3.7%", "39.1%", "22.8%", "23.6%", "22.1%", "1.6%", "19.5%"],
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
  ["イタリア：WordPress", "Italy: WordPress", "57", "0", "36.8%", "93.0%", "33.3%", "4.95", "0.0%"],
  ["イタリア：WordPress 以外", "Italy: not WordPress", "53", "25", "1.9%", "1.9%", "0.0%", "0.28", "86.8%"],
  ["スペイン：WordPress", "Spain: WordPress", "167", "0", "42.5%", "97.0%", "37.7%", "5.11", "0.0%"],
  ["フランス：WordPress", "France: WordPress", "374", "0", "27.5%", "94.1%", "25.9%", "4.91", "0.3%"],
  ["オランダ：WordPress", "Netherlands: WordPress", "97", "0", "29.9%", "96.9%", "24.7%", "4.77", "0.0%"],
  ["英国：WordPress", "UK: WordPress", "691", "0", "28.1%", "92.6%", "23.3%", "4.81", "0.0%"],
  ["米国：WordPress", "US: WordPress", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["米国：WordPress 以外", "US: not WordPress", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["イタリア以外の海外：WordPress", "Other overseas: WordPress", "10,024", "0", "33.1%", "92.4%", "28.0%", "4.87", "0.1%"],
  ["日本：WordPress", "Japan: WordPress", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
];

// [bot, Italy blocked, Italy %, Spain %, France %, Netherlands %, UK %, US %, Japan %]  base = sites with robots.txt (IT 63 / ES 178 / FR 378 / NL 92 / UK 699 / US 3,404 / JP 2,281)
const BOTS = [
  ["CCBot", "6", "9.5%", "5.6%", "1.9%", "7.6%", "4.6%", "4.1%", "1.1%"],
  ["GPTBot", "5", "7.9%", "5.1%", "1.3%", "5.4%", "4.0%", "3.8%", "1.2%"],
  ["Bytespider", "5", "7.9%", "5.6%", "1.3%", "7.6%", "4.7%", "4.1%", "1.1%"],
  ["ClaudeBot", "4", "6.3%", "4.5%", "1.1%", "5.4%", "4.1%", "3.5%", "1.0%"],
  ["Google-Extended", "4", "6.3%", "4.5%", "1.3%", "5.4%", "4.1%", "3.6%", "1.1%"],
  ["Applebot-Extended", "4", "6.3%", "5.1%", "1.3%", "5.4%", "3.9%", "3.3%", "1.0%"],
  ["anthropic-ai", "3", "4.8%", "3.9%", "1.1%", "6.5%", "4.3%", "3.4%", "1.0%"],
  ["OAI-SearchBot", "0", "0.0%", "1.1%", "0.0%", "0.0%", "0.1%", "0.3%", "0.0%"],
  ["ChatGPT-User", "0", "0.0%", "1.1%", "0.0%", "0.0%", "0.0%", "0.4%", "0.1%"],
  ["Claude-SearchBot", "0", "0.0%", "1.1%", "0.0%", "0.0%", "0.0%", "0.3%", "0.0%"],
  ["PerplexityBot", "0", "0.0%", "1.1%", "0.0%", "0.0%", "0.0%", "0.3%", "0.1%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.1%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.1%", "0.0%"],
];

// [type, Italy, Spain, France, Netherlands, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "48.2%", "66.9%", "87.7%", "72.4%", "65.7%", "63.0%"],
  ["WebPage", "45.5%", "60.5%", "74.1%", "69.3%", "59.3%", "34.4%"],
  ["ImageObject", "44.5%", "60.1%", "73.8%", "55.1%", "54.5%", "38.3%"],
  ["SearchAction", "44.5%", "59.7%", "74.1%", "67.7%", "56.8%", "28.9%"],
  ["Organization", "42.7%", "60.5%", "77.3%", "56.7%", "55.4%", "54.4%"],
  ["ListItem", "32.7%", "40.7%", "53.8%", "52.0%", "44.6%", "43.8%"],
  ["BreadcrumbList", "31.8%", "39.9%", "53.6%", "52.0%", "44.5%", "43.4%"],
  ["ReadAction", "30.9%", "37.1%", "49.9%", "52.0%", "38.3%", "8.5%"],
  ["EntryPoint", "29.1%", "36.3%", "50.6%", "51.2%", "40.1%", "17.7%"],
  ["PropertyValueSpecification", "25.5%", "33.1%", "44.9%", "47.2%", "35.1%", "10.9%"],
  ["PostalAddress", "20.9%", "29.4%", "32.3%", "23.6%", "24.3%", "16.4%"],
  ["Person", "16.4%", "18.1%", "26.4%", "15.7%", "15.6%", "10.2%"],
  ["LocalBusiness", "11.8%", "10.1%", "12.6%", "8.7%", "12.2%", "5.4%"],
  ["GeoCoordinates", "10.9%", "17.3%", "13.6%", "11.0%", "12.1%", "3.7%"],
  ["ContactPoint", "9.1%", "15.7%", "15.1%", "8.7%", "12.5%", "6.5%"],
  ["AggregateRating", "9.1%", "6.9%", "6.2%", "7.1%", "4.6%", "0.2%"],
];

// [plugin, Italian WP sites, share, llms.txt, JSON-LD, all 6, 6-item average]  Italy WordPress 57; groups under 30 omitted
const PLUGINS = [
  ["Yoast SEO", "35", "61.4%", "37.1%", "97.1%", "31.4%", "5.03"],
];

// [items met, Italy, Italy (status 200 only), Spain, France, US, Japan]
const DIST = [
  ["0", "41.8%", "25.9%", "25.8%", "3.7%", "22.1%", "1.6%"],
  ["1", "4.5%", "4.7%", "2.4%", "0.5%", "2.5%", "4.8%"],
  ["2", "2.7%", "3.5%", "2.8%", "4.0%", "4.3%", "10.7%"],
  ["3", "1.8%", "2.4%", "0.8%", "2.7%", "3.6%", "15.4%"],
  ["4", "8.2%", "10.6%", "11.3%", "14.8%", "12.8%", "15.3%"],
  ["5", "23.6%", "30.6%", "29.4%", "50.4%", "35.7%", "41.8%"],
  ["6", "17.3%", "22.4%", "27.4%", "24.0%", "18.9%", "10.4%"],
];

const HEAD_JA = ["項目", "イタリア", "イタリア（ステータス200のみ）", "スペイン", "フランス", "ポルトガル", "オランダ", "英国", "米国", "日本", "イタリア以外の海外"];
const HEAD_EN = ["Item", "Italy", "Italy (status 200 only)", "Spain", "France", "Portugal", "Netherlands", "UK", "US", "Japan", "Other overseas"];

export default {
  slug: "research-it-web-agencies-ai-search-2026",
  targetQueries: [
    "イタリア Web制作会社 AI検索 対応状況 調査",
    "イタリア llms.txt 導入率",
    "Italy web design agencies AI search readiness survey",
    "llms.txt adoption Italy Europe 2026",
    "agenzie web Italia ricerca con intelligenza artificiale llms.txt studio",
    "agenzie web robots.txt GPTBot blocco Italia",
  ],
  related: ["research-es-web-agencies-ai-search-2026", "research-fr-web-agencies-ai-search-2026", "research-japan-vs-overseas-2026", "research-wordpress-vs-non-wordpress-2026", "llms-txt"],
  locales: {
    ja: {
      title: "イタリアのWeb制作会社110社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "イタリアのWeb制作会社の自社サイト110件を調査。6項目の平均2.70・0項目41.8%は17か国で最も低い値でした。ただし WordPress のサイト57件だけを見ると llms.txt 36.8%で、他国と差はありませんでした。",
      h1: "イタリアのWeb制作会社の自社サイト110件に見るAI検索への対応（2026年11月）",
      lead: "イタリアのWeb制作会社の自社サイト110件のトップページ・robots.txt・llms.txt を調べたところ、AI検索に関わる6項目の平均は2.70で、到達100件以上の17か国の中で最も低い値でした。6項目に1つも当てはまらないサイトが41.8%、トップページがステータス202を返したサイトが22.7%あり、どちらも17か国で最も高い割合です。一方、WordPress のサイト57件だけを見ると llms.txt は36.8%・JSON-LD は93.0%で、米国・英国・スペイン・フランスの WordPress サイトと統計的な差は見られませんでした。低い平均は、WordPress 以外のサイト（48.2%）と202の応答が多いことによるものでした。",
      intro: [
        "公開：2026年12月5日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、欧州大陸の国は[フランス](/guide/research-fr-web-agencies-ai-search-2026)・[スペイン](/guide/research-es-web-agencies-ai-search-2026)に次いで3か国目です（ほかに[米国](/guide/research-us-web-agencies-ai-search-2026)・[英国](/guide/research-uk-web-agencies-ai-search-2026)など）。日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とイタリア語版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "イタリアのWeb制作会社の自社サイト110件で、AI検索に関わる6項目の平均は2.70、1つも当てはまらないサイトは41.8%（46件）、JSON-LD があったのは49.1%でした。いずれも到達100件以上の17か国で最も低い値です（米国は平均3.65・0項目22.1%・JSON-LD 69.0%、いずれも p<0.001）。",
            "llms.txt があったのは20.0%（22件）で17か国中15位でした。米国（23.1%、p=0.45）・英国（21.5%、p=0.71）・フランス（26.4%、p=0.17）とは統計的な差が見られず、スペイン（31.9%、p=0.021）より低く、日本（13.4%、p=0.048）より高い値でした。",
            "トップページがステータス202を返したサイトが22.7%（25件、すべて WordPress 以外）あり、17か国で最も高い割合でした。WordPress のサイト57件は llms.txt 36.8%・JSON-LD 93.0%・6項目の平均4.95で、0項目のサイトはなく、米国・英国・スペイン・フランス・オランダの WordPress サイトと統計的な差は見られませんでした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がイタリアとなっている制作会社サイト253件のうち、トップページに到達できた110件です。一般企業のサイト全体ではありません。比較には同じ調査のスペイン（248件）・フランス（405件）・ポルトガル（46件）・オランダ（127件）・英国（942件）・米国（4,472件）・日本（2,486件）・イタリア以外の海外（13,242件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：イタリアでトップページがステータス202を返したのは25件（到達件数の22.7%）で、すべて WordPress 以外のサイトでした。この25件には JSON-LD も llms.txt もなく、robots.txt があったのは2件でした。202のページはほとんどの項目が「なし」になるため、ステータス200のサイト（85件）だけの値も表に並べました。",
            "統計：イタリアと他の地域の差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。到達110件は17か国の中で最も小さく、差が実際にあっても検定で「差なし」になりやすい点に注意してください。30件未満の区分は載せていません（ポルトガルのAIボットのブロック率は robots.txt があるサイトが27件のため「—」）。地域（州・都市）は収集リストの253件中149件で空欄だったため、地域別の分析はしていません。",
          ],
        },
        {
          heading: "結果：イタリアとスペイン・フランス・ポルトガル・オランダ・英国・米国・日本の比較",
          paragraphs: [
            "イタリアは JSON-LD（49.1%）・meta description（51.8%）・canonical（52.7%）・robots.txt（57.3%）が、米国・英国・イタリア以外の海外より15〜25ポイントほど低い値でした（いずれも p<0.001）。llms.txt（20.0%）と6項目すべて（17.3%）は、米国（23.1%・18.9%、p=0.45・0.66）・英国（21.5%・17.7%、p=0.71・0.91）・イタリア以外の海外（26.4%・21.8%、p=0.13・0.25）と統計的な差が見られませんでした。",
            "南欧の隣国と比べると、スペインは llms.txt（31.9%、p=0.021）・6項目すべて（27.4%、p=0.039）・JSON-LD（69.0%、p<0.001）でイタリアより高く、フランスは JSON-LD（90.1%）・0項目の少なさ（3.7%）で大きく上回りました（いずれも p<0.001）。ポルトガル（46件）は WordPress の割合（47.8%）・0項目（39.1%）がイタリアに近く、llms.txt（26.1%、p=0.40）・JSON-LD（56.5%、p=0.40）にも差が見られませんでした。",
            "ステータス200のサイト（85件）だけで比べると、イタリアの llms.txt は25.9%で、米国（27.2%、p=0.80）・英国（25.3%、p=0.91）・フランス（26.9%、p=0.85）・スペイン（33.8%、p=0.18）・イタリア以外の海外（29.7%、p=0.45）と差が見られませんでした。一方 JSON-LD は63.5%で、ステータス200どうしでも米国（81.1%）・イタリア以外の海外（81.1%）より低い値でした（いずれも p<0.001）。日本と比べると、イタリアは llms.txt（p=0.048）と6項目すべて（p=0.022）で高く、JSON-LD・meta description・robots.txt で低い値でした。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（イタリア63件・イタリアのステータス200のみ61件・スペイン178件・フランス378件・オランダ92件・英国699件・米国3,404件・日本2,281件・イタリア以外の海外10,407件。ポルトガルは27件で30件未満のため省略）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の中での位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）を、6項目の平均の高い順に並べました。イタリアは6項目の平均・JSON-LD・FAQPage（2.7%）で17位、0項目の割合・HTTP 202 の割合・AIボットのブロック率で1位でした。llms.txt は15位、6項目すべてはアイルランドと並んで15位で、平均ほどは下位ではありません。",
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
            "イタリアの制作会社サイトのうち WordPress は51.8%（57件）で、イタリア以外の海外（75.7%）より低い割合でした（p<0.001）。WordPress のサイト57件は JSON-LD 93.0%・6項目の平均4.95 で、0項目のサイトはなく、91.2%が4項目以上、77.2%が5項目以上でした。WordPress 以外の53件は JSON-LD 1.9%・llms.txt 1.9%・平均0.28 で、46件（86.8%）が0項目でした。0項目の46件は、ステータス202を返した24件と、ステータス200で返ったものの構造化データ・meta description・canonical・robots.txt・llms.txt のどれも見つからなかった22件です。JavaScript で後から中身を出すサイトや、ホスティング側で robots.txt を出さないサイトは、この調査では「なし」になります。",
            "WordPress のサイトどうしで比べると、イタリアの llms.txt（36.8%）は、スペイン（42.5%、p=0.45）・フランス（27.5%、p=0.15）・オランダ（29.9%、p=0.37）・英国（28.1%、p=0.16）・米国（30.1%、p=0.27）・イタリア以外の海外（33.1%、p=0.55）と統計的な差が見られませんでした。日本の WordPress サイト（14.0%）よりは高い値でした（p<0.001）。WordPress 以外のサイトの値が低い形は米国（平均0.28・0項目86.6%）でも同じで、イタリアは WordPress 以外のサイトの割合が高いぶん、国全体の平均が下がっていました。",
          ],
          table: {
            head: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: WPSPLIT.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。イタリアの WordPress 以外のうちステータス200のサイトは28件で30件未満のため、別の行にしていません。",
          },
        },
        {
          heading: "ボット別のブロック率",
          paragraphs: [
            "イタリアで robots.txt があるサイト63件について、ボットごとにトップページをブロックしている割合です。AIボットのブロック率は9.5%（6件）で17か国の中で最も高い値でしたが、件数は小さく、米国（4.3%、p=0.057）・英国（4.7%、p=0.13）・スペイン（5.6%、p=0.38）・オランダ（7.6%、p=0.77）・イタリア以外の海外（5.1%、p=0.14）とは統計的な差が見られませんでした。フランス（1.9%、p=0.005）・日本（1.3%、p<0.001）よりは高い値です。ブロックされていたのは学習用とされるボット（CCBot・GPTBot・Bytespider・ClaudeBot・Google-Extended・Applebot-Extended・anthropic-ai）で、検索用・質問時の取得に使われる OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot をブロックしていたサイトはありませんでした。",
          ],
          table: {
            head: ["ボット", "イタリア（件数）", "イタリア", "スペイン", "フランス", "オランダ", "英国", "米国", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（イタリア63件・スペイン178件・フランス378件・オランダ92件・英国699件・米国3,404件・日本2,281件）。トップページ（/）に対する判定。イタリアの件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "GPTBot をブロックしていた5件は、すべて OAI-SearchBot をブロックしていませんでした。",
            "AIボットのどれかをブロックしていた6件のうち3件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つをまとめてブロックする同じ組み合わせでした。残りの3件は、その7つから anthropic-ai を除いた6つ、GPTBot と CCBot、CCBot と Bytespider でした。",
            "Googlebot・Bingbot をブロックしていたサイトはありませんでした。",
            "robots.txt でAIボットの名前を挙げていたのは9件（robots.txt があるサイトの14.3%）で、そのうち3件はどのAIボットもトップページをブロックしていませんでした。",
            "AIボットをブロックしていた6件のうち2件には llms.txt もありました。",
            "robots.txt に Sitemap の行があったのは、robots.txt があるサイトの81.0%でした。",
          ],
        },
        {
          heading: "llms.txt の中身と、5項目のサイトに欠けていたもの",
          list: [
            "llms.txt があった22件の行数の中央値は61行でした。llms-full.txt があったのは2件（1.8%）です。",
            "6項目のうち5項目を満たしたサイトは26件で、そのうち24件は欠けていた1項目が llms.txt でした。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、イタリアでは WebSite（48.2%）・WebPage（45.5%）・ImageObject（44.5%）・SearchAction（44.5%）・Organization（42.7%）が多く、どれも表の他の地域より低い値でした。これらは WordPress のSEOプラグインがよく出す型で、WordPress の割合の低さがそのまま表れています。LocalBusiness（11.8%）と AggregateRating（9.1%）は他の地域と同じかやや高い値でした。JSON-LD があった54件に、JSON として読み込めないものはありませんでした。",
          ],
          table: {
            head: ["@type", "イタリア", "スペイン", "フランス", "オランダ", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。イタリア110件・スペイン248件・フランス405件・オランダ127件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "SEOプラグインと .it ドメイン",
          paragraphs: [
            "イタリアの WordPress サイト57件では、Yoast SEO が61.4%（35件）で検出されました。Rank Math（13件）・AIOSEO（2件）・検出なし（7件）は30件未満のため表に載せていません。Yoast SEO のサイトは llms.txt 37.1%・JSON-LD 97.1% でした。",
            "ドメインの末尾は .it が78件（到達件数の70.9%）で、.it のサイトは llms.txt 17.9%・JSON-LD 50.0%・6項目すべて15.4%・0項目42.3%・HTTP 202 25.6% と、イタリア全体とほぼ同じ値でした。.com（25件）は30件未満のため比べていません。",
          ],
          table: {
            head: ["SEOプラグイン", "イタリアの WordPress サイト", "割合", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均"],
            rows: PLUGINS,
            caption: "イタリアの WordPress サイト57件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "イタリアは「0項目」（41.8%）が最も多く、次が「5項目」（23.6%）と「6項目」（17.3%）で、1〜3項目は合わせて9.1%でした。両端に分かれる形はスペイン・米国と同じですが、イタリアは0項目の側が厚くなっています。ステータス200のサイトだけにすると0項目は25.9%で、スペイン（25.8%）とほぼ同じになります。",
          ],
          table: {
            head: ["当てはまる項目数", "イタリア", "イタリア（ステータス200のみ）", "スペイン", "フランス", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。イタリア110件（ステータス200のみ85件）、スペイン248件、フランス405件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "イタリアのWeb制作会社の自社サイトの41.8%は、AI検索に関わる6項目に1つも当てはまらず、到達100件以上の17か国で最も高い割合だった（Nurevo AEO 調査、2026年11月、110件）。",
            "イタリアのWeb制作会社の自社サイトの20.0%に llms.txt があった（米国23.1%、英国21.5%、スペイン31.9%、日本13.4%）（Nurevo AEO 調査、2026年11月）。",
            "イタリアのWeb制作会社の WordPress サイトの36.8%に llms.txt があり、米国（30.1%）・英国（28.1%）の WordPress サイトと統計的な差はなかった（Nurevo AEO 調査、2026年11月）。",
            "イタリアのWeb制作会社の自社サイトの22.7%は、トップページがステータス202を返し、17か国で最も高い割合だった（Nurevo AEO 調査、2026年11月）。",
            "イタリアのWeb制作会社の自社サイトで robots.txt でAIボットをブロックしていたのは9.5%（63件中6件）で、検索用のボットをブロックしていたサイトはなかった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、イタリアの制作会社全体を代表する標本ではありません。到達110件は17か国の中で最も小さく、ボット別などの件数はさらに小さい数です。地域ごとの分析は行っていません。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（143件、収集リストの56.5%）は除いています。HTTP 202 を返した25件は、ボット対策などで実際のトップページとは違うページを見ている可能性があります。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。イタリアの制作会社サイトは、国全体の平均では17か国の最下位でした。ただし WordPress のサイトだけを見ると llms.txt・JSON-LD・6項目すべての値は他国と同じ水準で、差の多くは WordPress 以外のサイトの割合と、ステータス202を返すサイトの多さから来ていました。WordPress 以外のサイトの多くはこの調査の方法では項目を確認できませんでしたが、これが実際に項目がないのか、JavaScript での表示やボット対策など調査の方法で見えていないだけなのかは、この調査では区別できません。AIボットのブロックは少数で、学習用のボットに限られていました。どのボットをブロックするかは各サイトの判断です。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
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
        { q: "イタリアの制作会社サイトはAI検索への対応が遅れていますか？", a: "国全体の平均では、到達100件以上の17か国で最も低い値でした（6項目の平均2.70、0項目41.8%）。ただし WordPress のサイトだけを見ると llms.txt 36.8%・JSON-LD 93.0%で、米国・英国・スペイン・フランスの WordPress サイトと統計的な差はありませんでした（2026年11月、制作会社の自社サイト）。" },
        { q: "HTTP 202 とは何ですか？", a: "サーバーが「受け付けたが、まだ処理が終わっていない」ことを示すステータスです。この調査では、ボット対策などでトップページの代わりに別のページが返った可能性があります。イタリアでは22.7%（25件）がこれを返し、17か国で最も高い割合でした。そのため、ステータス200のサイトだけの値も並べています。" },
        { q: "イタリアではAIクローラーをブロックするサイトが多いですか？", a: "robots.txt があるサイトの9.5%（63件中6件）で17か国で最も高い割合ですが、件数が小さく、米国（4.3%）・英国（4.7%）などとの差は統計的にははっきりしませんでした。ブロックされていたのは学習用のボットで、検索用のボットをブロックしていたサイトはありませんでした。" },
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
      title: "AI Search Readiness of 110 Italian Web Agency Websites (2026) | Nurevo",
      description: "110 Italian web agency sites: six-item average 2.70, 41.8% meeting none — lowest of 17 countries. Italian WordPress sites match other countries (llms.txt 36.8%).",
      h1: "AI search readiness of Italian web design agencies: 110 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 110 Italian web design agencies' own websites. Their average on the six AI-search items we check was 2.70, the lowest of the 17 countries with 100+ sites in our survey. 41.8% met none of the six, and 22.7% of home pages answered with HTTP status 202 — both the highest shares of the 17. But among the 57 WordPress sites, 36.8% had an llms.txt and 93.0% had JSON-LD, with no statistically significant difference from WordPress agency sites in the US, the UK, Spain or France. The low national average comes from the large share of non-WordPress sites (48.2%) and of 202 responses.",
      intro: [
        "Published 5 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports and the third on continental Europe, after [France](/guide/research-fr-web-agencies-ai-search-2026) and [Spain](/guide/research-es-web-agencies-ai-search-2026) (others include the [US](/guide/research-us-web-agencies-ai-search-2026) and the [UK](/guide/research-uk-web-agencies-ai-search-2026)). For Japan against all 25 overseas countries and regions, see [this report](/guide/research-japan-vs-overseas-2026). An Italian version is also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Across 110 Italian web agency websites, the average on six AI-search items was 2.70, 41.8% (46 sites) met none, and 49.1% had JSON-LD — each the lowest of the 17 countries with 100+ reached sites (US: average 3.65, no items 22.1%, JSON-LD 69.0%; all p<0.001).",
            "20.0% (22 sites) had an llms.txt, 15th of 17. That is not significantly different from the US (23.1%, p=0.45), the UK (21.5%, p=0.71) or France (26.4%, p=0.17); it is lower than Spain (31.9%, p=0.021) and higher than Japan (13.4%, p=0.048).",
            "22.7% of home pages (25 sites, all non-WordPress) answered HTTP 202, the highest share of the 17. The 57 WordPress sites had llms.txt 36.8%, JSON-LD 93.0% and a six-item average of 4.95, none scored zero, and they were not significantly different from WordPress sites in the US, the UK, Spain, France or the Netherlands.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the 253 agency sites listed as Italy in our collection list, 110 home pages could be reached. This is not a sample of all business websites. For comparison we use the same survey's Spain (248), France (405), Portugal (46), the Netherlands (127), the UK (942), the US (4,472), Japan (2,486) and all overseas sites except Italy (13,242).",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of the 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: 25 Italian home pages (22.7% of reached) answered with status 202, all of them non-WordPress. None of the 25 had JSON-LD or an llms.txt, and 2 had a robots.txt. A 202 page scores \"no\" on almost every item, so the tables also show figures for the 85 status-200 sites only.",
            "Statistics: differences between Italy and other groups were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. With 110 reached sites, Italy is the smallest of the 17 countries, so real differences may not reach significance. Groups under 30 sites are not shown (AI bot blocking for Portugal, with 27 sites with a robots.txt, is shown as \"—\"). 149 of the 253 listed sites have no city in our list, so we did not split by region.",
          ],
        },
        {
          heading: "Results: Italy compared with Spain, France, Portugal, the Netherlands, the UK, the US and Japan",
          paragraphs: [
            "Italy was roughly 15–25 points below the US, the UK and other overseas agencies on JSON-LD (49.1%), meta descriptions (51.8%), canonical links (52.7%) and robots.txt (57.3%) (all p<0.001). On llms.txt (20.0%) and all six items (17.3%) there was no statistically significant difference from the US (23.1%, 18.9%; p=0.45, 0.66), the UK (21.5%, 17.7%; p=0.71, 0.91) or other overseas agencies (26.4%, 21.8%; p=0.13, 0.25).",
            "Among southern European neighbours, Spain was higher than Italy on llms.txt (31.9%, p=0.021), all six items (27.4%, p=0.039) and JSON-LD (69.0%, p<0.001), and France was far ahead on JSON-LD (90.1%) and had few zero-item sites (3.7%) (both p<0.001). Portugal (46 sites) resembled Italy in its WordPress share (47.8%) and zero-item share (39.1%), with no significant difference on llms.txt (26.1%, p=0.40) or JSON-LD (56.5%, p=0.40).",
            "Among status-200 sites only (85), Italy's llms.txt share was 25.9%, not significantly different from the US (27.2%, p=0.80), the UK (25.3%, p=0.91), France (26.9%, p=0.85), Spain (33.8%, p=0.18) or other overseas agencies (29.7%, p=0.45). JSON-LD, however, was 63.5%, still below the US (81.1%) and other overseas agencies (81.1%) on a status-200 basis (both p<0.001). Compared with Japan, Italy was higher on llms.txt (p=0.048) and all six items (p=0.022) and lower on JSON-LD, meta descriptions and robots.txt.",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. The base for \"blocks\" and \"names an AI bot\" is sites with a robots.txt (Italy 63, Italy status 200 only 61, Spain 178, France 378, Netherlands 92, UK 699, US 3,404, Japan 2,281, other overseas 10,407; Portugal has 27, under 30, so not shown). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Where Italy sits among 17 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan), sorted by six-item average. Italy ranks 17th on the six-item average, JSON-LD and FAQPage (2.7%), and first on the share of zero-item sites, HTTP 202 responses and AI bot blocking. On llms.txt it ranks 15th, and on all six items it ties with Ireland for 15th — less far down than the average suggests.",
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
            "51.8% (57) of Italian agency sites run WordPress, lower than other overseas agencies (75.7%, p<0.001). The WordPress sites had JSON-LD 93.0% and a six-item average of 4.95; none scored zero, 91.2% met four or more items and 77.2% met five or more. The 53 non-WordPress sites had JSON-LD 1.9%, llms.txt 1.9% and an average of 0.28, and 46 of them (86.8%) met no items. Those 46 are 24 sites that answered 202 and 22 that answered 200 but had no structured data, meta description, canonical link, robots.txt or llms.txt that we could find. Sites that render content with JavaScript, or whose host serves no robots.txt, score \"no\" in this survey.",
            "Among WordPress sites only, Italy's llms.txt share (36.8%) was not significantly different from Spain (42.5%, p=0.45), France (27.5%, p=0.15), the Netherlands (29.9%, p=0.37), the UK (28.1%, p=0.16), the US (30.1%, p=0.27) or other overseas agencies (33.1%, p=0.55), and higher than Japanese WordPress sites (14.0%, p<0.001). Non-WordPress sites score just as low in the US (average 0.28, 86.6% zero items); Italy's national average is lower because more of its agency sites are non-WordPress.",
          ],
          table: {
            head: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: WPSPLIT.map(([, en, ...v]) => [en, ...v]),
            caption: "Reached sites split by WordPress or not. Italy's non-WordPress sites answering status 200 number 28, under 30, so they have no row of their own.",
          },
        },
        {
          heading: "Blocking by bot",
          paragraphs: [
            "For Italy's 63 sites with a robots.txt, the share blocking each bot from the home page. Italy's AI bot blocking rate, 9.5% (6 sites), was the highest of the 17 countries, but the count is small and the difference from the US (4.3%, p=0.057), the UK (4.7%, p=0.13), Spain (5.6%, p=0.38), the Netherlands (7.6%, p=0.77) and other overseas agencies (5.1%, p=0.14) was not statistically significant. It was higher than France (1.9%, p=0.005) and Japan (1.3%, p<0.001). The bots blocked were those generally described as training crawlers (CCBot, GPTBot, Bytespider, ClaudeBot, Google-Extended, Applebot-Extended, anthropic-ai). No Italian site blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot, which are used for search or for fetching pages when a user asks.",
          ],
          table: {
            head: ["Bot", "Italy (sites)", "Italy", "Spain", "France", "Netherlands", "UK", "US", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Italy 63, Spain 178, France 378, Netherlands 92, UK 699, US 3,404, Japan 2,281). Judged for the home page (/). Italy's counts are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "All 5 sites blocking GPTBot left OAI-SearchBot unblocked.",
            "Of the 6 sites blocking any AI bot, 3 used the same combination of seven: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended. The other 3 used the same six without anthropic-ai, GPTBot and CCBot, and CCBot and Bytespider.",
            "No site blocked Googlebot or Bingbot.",
            "9 sites (14.3% of sites with a robots.txt) named an AI bot; 3 of them blocked none of the AI bots from the home page.",
            "2 of the 6 sites blocking an AI bot also had an llms.txt.",
            "81.0% of robots.txt files included a Sitemap line.",
          ],
        },
        {
          heading: "llms.txt contents and what five-item sites were missing",
          list: [
            "The median llms.txt among the 22 sites that had one was 61 lines. 2 sites (1.8%) had an llms-full.txt.",
            "26 sites met five of the six items; for 24 of them the missing item was the llms.txt.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common types in Italian home-page JSON-LD were WebSite (48.2%), WebPage (45.5%), ImageObject (44.5%), SearchAction (44.5%) and Organization (42.7%), each lower than every other group in the table. These are the types WordPress SEO plugins typically output, so the gap mirrors Italy's lower WordPress share. LocalBusiness (11.8%) and AggregateRating (9.1%) were at or slightly above other groups. None of the 54 sites with JSON-LD had a block that failed to parse.",
          ],
          table: {
            head: ["@type", "Italy", "Spain", "France", "Netherlands", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types counted). Italy 110, Spain 248, France 405, Netherlands 127, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "SEO plugins and .it domains",
          paragraphs: [
            "Among Italy's 57 WordPress sites, Yoast SEO was detected on 61.4% (35). Rank Math (13), AIOSEO (2) and no plugin detected (7) are under 30 and not shown. Yoast SEO sites had llms.txt 37.1% and JSON-LD 97.1%.",
            "78 sites (70.9% of reached) use .it. Their figures were close to Italy as a whole: llms.txt 17.9%, JSON-LD 50.0%, all six items 15.4%, no items 42.3%, HTTP 202 25.6%. .com sites (25) are under 30 and not compared.",
          ],
          table: {
            head: ["SEO plugin", "Italian WordPress sites", "Share", "llms.txt", "JSON-LD", "All 6 items", "6-item average"],
            rows: PLUGINS,
            caption: "Italy's 57 WordPress sites. Plugin detected from strings in the home-page HTML (first match in the order Yoast → Rank Math → AIOSEO → SEOPress). Groups under 30 omitted.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "In Italy, zero items is the most common score (41.8%), followed by five (23.6%) and six (17.3%); one to three items together account for 9.1%. Spain and the US share this two-ended shape, but Italy's zero end is heavier. Among status-200 sites only, 25.9% score zero — about the same as Spain (25.8%).",
          ],
          table: {
            head: ["Items met", "Italy", "Italy (status 200 only)", "Spain", "France", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Italy 110 (status 200 only 85), Spain 248, France 405, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, provided you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "41.8% of Italian web design agencies' own websites met none of six AI-search items checked, the highest share of 17 countries (Nurevo AEO survey, November 2026, 110 sites).",
            "20.0% of Italian web agency websites had an llms.txt (US 23.1%, UK 21.5%, Spain 31.9%, Japan 13.4%) (Nurevo AEO survey, November 2026).",
            "36.8% of Italian web agencies' WordPress sites had an llms.txt, not significantly different from WordPress agency sites in the US (30.1%) or the UK (28.1%) (Nurevo AEO survey, November 2026).",
            "22.7% of Italian web agency home pages answered HTTP status 202, the highest share of 17 countries (Nurevo AEO survey, November 2026).",
            "9.5% (6 of 63) of Italian web agency websites with a robots.txt blocked an AI bot, and none blocked a search crawler (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not all business websites. Country comes from our collection list, which is not a representative sample of Italian agencies. 110 reached sites is the smallest of the 17 countries, and counts by bot are smaller still. We did not analyse by region.",
            "Only the home page was examined. robots.txt is judged for the home page (/); partial blocks and firewall or CDN blocking are not counted. We checked whether an llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (143, 56.5% of the list) are excluded. The 25 sites answering 202 may have served something other than their real home page, for example because of bot protection. Content or structured data added by JavaScript is not counted, so non-WordPress figures may be understated.",
            "SEO plugins are detected from HTML strings; sites that hide traces or run several plugins may be misclassified.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This section is our interpretation. On the national average, Italian agency sites came last of the 17 countries. Among WordPress sites, though, their llms.txt, JSON-LD and all-six-items figures are on a par with other countries; most of the gap comes from the share of non-WordPress sites and of sites answering 202. Many non-WordPress sites showed none of the items with our method, but this survey cannot tell whether those items are truly missing or simply invisible to our method (for example, content rendered with JavaScript or bot protection). AI bot blocking was rare and limited to training crawlers. Which bots to block is each site's own decision. Having these items in place does not guarantee appearing in AI answers.",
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
        { q: "Are Italian agencies behind on AI search readiness?", a: "On the national average, yes: the lowest of the 17 countries with 100+ sites (six-item average 2.70, 41.8% meeting none). Among WordPress sites only, though, 36.8% had an llms.txt and 93.0% JSON-LD, not significantly different from WordPress agency sites in the US, the UK, Spain or France (November 2026, agencies' own websites)." },
        { q: "What is HTTP 202?", a: "A status meaning the server has accepted the request but not finished processing it. In this survey it may mean a page other than the real home page was served, for example by bot protection. 22.7% of Italian sites (25) returned it, the highest share of 17 countries, so we also show status-200-only figures." },
        { q: "Do many Italian sites block AI crawlers?", a: "9.5% of sites with a robots.txt (6 of 63), the highest share of the 17 countries, but the count is small and the difference from the US (4.3%) or the UK (4.7%) was not statistically significant. Only training crawlers were blocked; no site blocked a search crawler." },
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
