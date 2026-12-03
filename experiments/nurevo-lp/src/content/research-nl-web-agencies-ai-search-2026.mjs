// Content page: research report (country report: the Netherlands). AI search
// readiness of Dutch web design agencies' own websites, compared with France,
// Spain, Italy, the UK, Ireland, the US, Japan and all other overseas
// agencies. December 2026 (data aggregated 12 November 2026).
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Netherlands totals
// match summary.byCountry.NL: 127 reached, llms.txt 23.6%, JSON-LD 74.0%,
// WordPress 76.4%, AI bot blocked 7.6%, average 3.7). Country = the "co" field
// of our collection list (NL; 237 listed, 110 not reached). Do not add a figure
// that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// HTTP 202: 15 Dutch home pages answered 202 (11.8% of reached), all of them
// non-WordPress. Score 0: 29 sites = 15 answering 202 + 14 answering 200 that
// met none of the 6 items (all non-WordPress).
// HTTP-200-only: Netherlands 112, llms.txt 26.8%, all 6 21.4%, average 4.15;
// US 200: 27.2% (p=0.93) / 22.3% (p=0.84); UK 200: 25.3% (p=0.74) / 20.8%
// (p=0.88); other overseas 200: 29.7% (p=0.51) / 24.5% (p=0.45).
// "Other overseas" = all non-Japan sites except the Netherlands (13,225
// reached; 10,378 with robots.txt).
// Chi-square (no continuity correction), Netherlands vs: France llms.txt
// p=0.53, all 6 p=0.24, JSON-LD / meta description / canonical / robots.txt /
// 5+ items / no items p<0.001, FAQPage p=0.004; Spain llms.txt p=0.097, all 6
// p=0.070, FAQPage p=0.008; Italy JSON-LD / canonical p<0.001, no items
// p=0.002; UK llms.txt p=0.60, all 6 p=0.75; Ireland JSON-LD p=0.027,
// canonical p=0.035; US llms.txt p=0.89, all 6 p=0.99, FAQPage p=0.30; other
// overseas llms.txt p=0.48, all 6 p=0.43, FAQPage p=0.035; Japan llms.txt
// p=0.001, all 6 p=0.003, JSON-LD p=0.27, meta description / robots.txt / no
// items p<0.001.
// AI bot blocking (Fisher's exact test): France p=0.009, Japan p<0.001,
// US 0.12, UK 0.21, Ireland 0.13, Spain 0.60, Italy 0.77, other overseas 0.24.
// WordPress only: Netherlands 97, llms.txt 29.9%, all 6 24.7%, average 4.77;
// US WP 30.1% (p=0.97) / 25.2% (p=0.92); UK WP 28.1% (p=0.71); other overseas
// WP 33.1% (p=0.50) / 28.1% (p=0.47); France WP 27.5% (p=0.65); Spain WP
// 42.5% (p=0.042) / 37.7% (p=0.031). robots.txt among WP: 92.8% vs other
// overseas WP 96.9% (p=0.021); 5+ items 67.0% vs 74.9% (p=0.074).
// Yoast SEO (65 Dutch WP sites) llms.txt 30.8% = other overseas Yoast 30.8%
// (5,291 sites, p=0.99).
// Domain split (.nl 97 / other 30): llms.txt p=0.65, all 6 p=0.72.
// Groups under 30 sites are not shown (Rank Math 19, AIOSEO 2 and "none
// detected" 11 Dutch WordPress sites; Belgium, 28 reached). Region: 104 of
// 127 have no city in our list, so no regional split.
// Dutch translation: src/content/research-nl-web-agencies-ai-search-2026/nl.json

// [ja label, en label, Netherlands, France, Spain, Italy, UK, Ireland, US, Japan, other overseas (excl. Netherlands)]
const COMPARE = [
  ["到達件数", "Sites reached", "127", "405", "248", "110", "942", "266", "4,472", "2,486", "13,225"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "11.8%", "1.7%", "5.6%", "22.7%", "14.9%", "16.2%", "15.0%", "0.0%", "11.1%"],
  ["WordPress", "WordPress", "76.4%", "92.3%", "67.3%", "51.8%", "73.4%", "64.7%", "74.5%", "92.3%", "75.5%"],
  ["llms.txt", "llms.txt", "23.6%", "26.4%", "31.9%", "20.0%", "21.5%", "19.5%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "0.8%", "1.2%", "3.6%", "1.8%", "1.3%", "1.1%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "74.0%", "90.1%", "69.0%", "49.1%", "68.8%", "62.8%", "69.0%", "69.4%", "72.0%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.0%", "1.1%", "1.2%", "0.0%", "2.0%", "0.6%", "1.6%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "58.3%", "81.2%", "62.9%", "44.5%", "59.6%", "54.5%", "59.4%", "58.9%", "63.6%"],
  ["FAQPage", "FAQPage", "3.9%", "13.1%", "12.5%", "2.7%", "8.0%", "6.8%", "6.2%", "3.9%", "9.4%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "13.4%", "24.7%", "22.2%", "15.5%", "16.9%", "16.2%", "19.1%", "7.8%", "19.7%"],
  ["meta description", "Meta description", "66.9%", "90.4%", "65.7%", "51.8%", "69.3%", "60.9%", "68.0%", "90.7%", "71.5%"],
  ["Open Graph", "Open Graph", "73.2%", "90.9%", "67.3%", "50.0%", "69.1%", "63.5%", "69.1%", "81.3%", "72.4%"],
  ["canonical", "Canonical link", "75.6%", "93.6%", "70.6%", "52.7%", "72.7%", "65.0%", "74.3%", "84.6%", "76.4%"],
  ["robots.txt", "robots.txt", "72.4%", "93.3%", "71.8%", "57.3%", "74.2%", "68.8%", "76.1%", "91.8%", "78.5%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "7.6%", "1.9%", "5.6%", "9.5%", "4.7%", "3.3%", "4.3%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "12.0%", "7.4%", "14.0%", "14.3%", "9.3%", "9.8%", "8.8%", "2.5%", "11.8%"],
  ["6項目の平均", "6-item average", "3.66", "4.71", "3.67", "2.70", "3.61", "3.28", "3.65", "4.05", "3.83"],
  ["5項目以上", "5+ items", "51.2%", "74.3%", "56.9%", "40.9%", "55.1%", "48.5%", "54.6%", "52.2%", "58.2%"],
  ["6項目すべて", "All 6 items", "18.9%", "24.0%", "27.4%", "17.3%", "17.7%", "17.3%", "18.9%", "10.4%", "21.8%"],
  ["0項目", "No items", "22.8%", "3.7%", "25.8%", "41.8%", "23.6%", "29.3%", "22.1%", "1.6%", "19.6%"],
];

// [ja, en, reached, llms.txt, all 6, 6-item average, JSON-LD, FAQPage, AI bot blocked]  countries with 100+ reached, by llms.txt share
const COUNTRIES = [
  ["シンガポール", "Singapore", "641", "38.8%", "32.4%", "4.36", "80.8%", "15.0%", "5.7%"],
  ["インド", "India", "1,554", "36.6%", "29.9%", "4.53", "84.4%", "14.5%", "5.8%"],
  ["ブラジル", "Brazil", "261", "34.1%", "25.3%", "4.11", "74.7%", "13.4%", "5.5%"],
  ["スペイン", "Spain", "248", "31.9%", "27.4%", "3.67", "69.0%", "12.5%", "5.6%"],
  ["フィリピン", "Philippines", "241", "31.5%", "27.0%", "4.27", "80.1%", "12.0%", "7.2%"],
  ["南アフリカ", "South Africa", "389", "29.3%", "24.4%", "3.90", "74.6%", "9.5%", "7.5%"],
  ["フランス", "France", "405", "26.4%", "24.0%", "4.71", "90.1%", "13.1%", "1.9%"],
  ["ニュージーランド", "New Zealand", "417", "25.4%", "20.9%", "3.80", "70.3%", "7.4%", "5.8%"],
  ["オーストラリア", "Australia", "1,719", "24.3%", "20.8%", "3.77", "71.3%", "10.3%", "4.7%"],
  ["オランダ", "Netherlands", "127", "23.6%", "18.9%", "3.66", "74.0%", "3.9%", "7.6%"],
  ["米国", "US", "4,472", "23.1%", "18.9%", "3.65", "69.0%", "6.2%", "4.3%"],
  ["カナダ", "Canada", "908", "22.9%", "18.9%", "3.58", "68.1%", "8.0%", "3.5%"],
  ["英国", "UK", "942", "21.5%", "17.7%", "3.61", "68.8%", "8.0%", "4.7%"],
  ["メキシコ", "Mexico", "116", "20.7%", "18.1%", "3.06", "55.2%", "10.3%", "4.1%"],
  ["イタリア", "Italy", "110", "20.0%", "17.3%", "2.70", "49.1%", "2.7%", "9.5%"],
  ["アイルランド", "Ireland", "266", "19.5%", "17.3%", "3.28", "62.8%", "6.8%", "3.3%"],
  ["日本", "Japan", "2,486", "13.4%", "10.4%", "4.05", "69.4%", "3.9%", "1.3%"],
];

// [ja group, en group, sites, HTTP 202, llms.txt, JSON-LD, all 6, 6-item average, no items]
const WPSPLIT = [
  ["オランダ：WordPress", "Netherlands: WordPress", "97", "0", "29.9%", "96.9%", "24.7%", "4.77", "0.0%"],
  ["オランダ：WordPress 以外", "Netherlands: not WordPress", "30", "15", "3.3%", "0.0%", "0.0%", "0.07", "96.7%"],
  ["フランス：WordPress", "France: WordPress", "374", "0", "27.5%", "94.1%", "25.9%", "4.91", "0.3%"],
  ["フランス：WordPress 以外", "France: not WordPress", "31", "7", "12.9%", "41.9%", "0.0%", "2.29", "45.2%"],
  ["スペイン：WordPress", "Spain: WordPress", "167", "0", "42.5%", "97.0%", "37.7%", "5.11", "0.0%"],
  ["スペイン：WordPress 以外", "Spain: not WordPress", "81", "14", "9.9%", "11.1%", "6.2%", "0.72", "79.0%"],
  ["英国：WordPress", "UK: WordPress", "691", "0", "28.1%", "92.6%", "23.3%", "4.81", "0.0%"],
  ["英国：WordPress 以外", "UK: not WordPress", "251", "140", "3.6%", "3.2%", "2.4%", "0.31", "88.4%"],
  ["米国：WordPress", "US: WordPress", "3,333", "0", "30.1%", "91.4%", "25.2%", "4.80", "0.1%"],
  ["米国：WordPress 以外", "US: not WordPress", "1,139", "671", "2.5%", "3.2%", "0.6%", "0.28", "86.6%"],
  ["オランダ以外の海外：WordPress", "Other overseas: WordPress", "9,984", "0", "33.1%", "92.4%", "28.1%", "4.87", "0.1%"],
  ["オランダ以外の海外：WordPress 以外", "Other overseas: not WordPress", "3,241", "1,462", "5.6%", "9.1%", "2.6%", "0.61", "79.7%"],
  ["日本：WordPress", "Japan: WordPress", "2,295", "0", "14.0%", "72.9%", "10.8%", "4.21", "0.1%"],
  ["日本：WordPress 以外", "Japan: not WordPress", "191", "0", "6.3%", "28.3%", "4.7%", "2.14", "19.4%"],
];

// [bot, Netherlands blocked, Netherlands %, France %, Spain %, Italy %, UK %, US %, Japan %]  base = sites with robots.txt (NL 92 / FR 378 / ES 178 / IT 63 / UK 699 / US 3,404 / JP 2,281)
const BOTS = [
  ["CCBot", "7", "7.6%", "1.9%", "5.6%", "9.5%", "4.6%", "4.1%", "1.1%"],
  ["Bytespider", "7", "7.6%", "1.3%", "5.6%", "7.9%", "4.7%", "4.1%", "1.1%"],
  ["anthropic-ai", "6", "6.5%", "1.1%", "3.9%", "4.8%", "4.3%", "3.4%", "1.0%"],
  ["GPTBot", "5", "5.4%", "1.3%", "5.1%", "7.9%", "4.0%", "3.8%", "1.2%"],
  ["Google-Extended", "5", "5.4%", "1.3%", "4.5%", "6.3%", "4.1%", "3.6%", "1.1%"],
  ["ClaudeBot", "5", "5.4%", "1.1%", "4.5%", "6.3%", "4.1%", "3.5%", "1.0%"],
  ["Applebot-Extended", "5", "5.4%", "1.3%", "5.1%", "6.3%", "3.9%", "3.3%", "1.0%"],
  ["ChatGPT-User", "0", "0.0%", "0.0%", "1.1%", "0.0%", "0.0%", "0.4%", "0.1%"],
  ["PerplexityBot", "0", "0.0%", "0.0%", "1.1%", "0.0%", "0.0%", "0.3%", "0.1%"],
  ["Claude-SearchBot", "0", "0.0%", "0.0%", "1.1%", "0.0%", "0.0%", "0.3%", "0.0%"],
  ["OAI-SearchBot", "0", "0.0%", "0.0%", "1.1%", "0.0%", "0.1%", "0.3%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.1%", "0.0%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.0%", "0.0%", "0.0%", "0.1%", "0.0%"],
];

// [type, Netherlands, France, Spain, UK, US, Japan]  share of reached sites whose home page JSON-LD has the @type
const TYPES = [
  ["WebSite", "72.4%", "87.7%", "66.9%", "66.2%", "65.7%", "63.0%"],
  ["WebPage", "69.3%", "74.1%", "60.5%", "60.4%", "59.3%", "34.4%"],
  ["SearchAction", "67.7%", "74.1%", "59.7%", "60.8%", "56.8%", "28.9%"],
  ["Organization", "56.7%", "77.3%", "60.5%", "56.1%", "55.4%", "54.4%"],
  ["ImageObject", "55.1%", "73.8%", "60.1%", "55.0%", "54.5%", "38.3%"],
  ["ReadAction", "52.0%", "49.9%", "37.1%", "40.4%", "38.3%", "8.5%"],
  ["ListItem", "52.0%", "53.8%", "40.7%", "44.6%", "44.6%", "43.8%"],
  ["BreadcrumbList", "52.0%", "53.6%", "39.9%", "44.3%", "44.5%", "43.4%"],
  ["EntryPoint", "51.2%", "50.6%", "36.3%", "41.0%", "40.1%", "17.7%"],
  ["PropertyValueSpecification", "47.2%", "44.9%", "33.1%", "35.9%", "35.1%", "10.9%"],
  ["PostalAddress", "23.6%", "32.3%", "29.4%", "26.6%", "24.3%", "16.4%"],
  ["Person", "15.7%", "26.4%", "18.1%", "16.7%", "15.6%", "10.2%"],
  ["GeoCoordinates", "11.0%", "13.6%", "17.3%", "13.6%", "12.1%", "3.7%"],
  ["Article", "10.2%", "10.6%", "7.3%", "9.9%", "8.0%", "2.5%"],
  ["ProfessionalService", "9.4%", "15.3%", "14.5%", "12.1%", "10.1%", "5.6%"],
  ["OpeningHoursSpecification", "9.4%", "9.9%", "8.5%", "9.8%", "8.8%", "4.8%"],
];

// [items met, Netherlands, France, Spain, UK, US, Japan]
const DIST = [
  ["0", "22.8%", "3.7%", "25.8%", "23.6%", "22.1%", "1.6%"],
  ["1", "0.8%", "0.5%", "2.4%", "1.9%", "2.5%", "4.8%"],
  ["2", "2.4%", "4.0%", "2.8%", "4.2%", "4.3%", "10.7%"],
  ["3", "5.5%", "2.7%", "0.8%", "3.1%", "3.6%", "15.4%"],
  ["4", "17.3%", "14.8%", "11.3%", "12.1%", "12.8%", "15.3%"],
  ["5", "32.3%", "50.4%", "29.4%", "37.4%", "35.7%", "41.8%"],
  ["6", "18.9%", "24.0%", "27.4%", "17.7%", "18.9%", "10.4%"],
];

// [domain, reached, HTTP 202, WordPress, llms.txt, JSON-LD, all 6, 6-item average]
const DOMAINS = [
  [".nl", "97", "9.3%", "77.3%", "22.7%", "74.2%", "19.6%", "3.64"],
  ["その他 / other", "30", "20.0%", "73.3%", "26.7%", "73.3%", "16.7%", "3.73"],
];

const PLUGINS = [
  ["Yoast SEO", "65", "67.0%", "30.8%", "100.0%", "24.6%", "4.78"],
];

const HEAD_JA = ["項目", "オランダ", "フランス", "スペイン", "イタリア", "英国", "アイルランド", "米国", "日本", "オランダ以外の海外"];
const HEAD_EN = ["Item", "Netherlands", "France", "Spain", "Italy", "UK", "Ireland", "US", "Japan", "Other overseas"];
const COMPARE_JA = COMPARE.map(([ja, , ...v]) => [ja, ...v]);
const COMPARE_EN = COMPARE.map(([, en, ...v]) => [en, ...v]);

export default {
  slug: "research-nl-web-agencies-ai-search-2026",
  targetQueries: [
    "オランダ Web制作会社 AI検索 対応状況 調査",
    "オランダ llms.txt 導入率",
    "Netherlands web design agencies AI search readiness survey",
    "llms.txt adoption Netherlands Europe 2026",
    "webbureaus Nederland AI-zoekmachines llms.txt onderzoek",
    "webdesignbureaus robots.txt GPTBot blokkeren Nederland",
  ],
  related: ["research-uk-web-agencies-ai-search-2026", "research-fr-web-agencies-ai-search-2026", "research-es-web-agencies-ai-search-2026", "research-japan-vs-overseas-2026", "research-wordpress-seo-plugins-2026", "llms-txt"],
  locales: {
    ja: {
      title: "オランダのWeb制作会社127社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "オランダのWeb制作会社の自社サイト127件を調査。llms.txt は23.6%で米国・英国と同じ水準。AIボットのブロックは7.6%で17か国中2位でしたが、検索用のボットをブロックしたサイトはありませんでした。",
      h1: "オランダのWeb制作会社の自社サイト127件に見るAI検索への対応（2026年11月）",
      lead: "オランダのWeb制作会社の自社サイト127件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは23.6%（30件）で、到達100件以上の17か国の中で10位でした。米国（23.1%）・英国（21.5%）・オランダ以外の海外（26.4%）と統計的な差はなく、日本（13.4%）より高い値です。robots.txt でAIボットをブロックしていたのは7.6%（92件中7件）で17か国中2位でしたが、7件とも学習用とされるボットだけで、検索用・質問時の取得に使われるボットをブロックしたサイトはありませんでした。WordPress のサイト97件は0項目が1件もなかった一方、WordPress 以外の30件は29件が6項目に1つも当てはまりませんでした。",
      intro: [
        "公開：2026年12月3日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、これまでに[米国](/guide/research-us-web-agencies-ai-search-2026)・[英国](/guide/research-uk-web-agencies-ai-search-2026)・[フランス](/guide/research-fr-web-agencies-ai-search-2026)・[スペイン](/guide/research-es-web-agencies-ai-search-2026)などを出しています。日本と海外の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とオランダ語版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "オランダのWeb制作会社の自社サイト127件のうち、llms.txt があったのは23.6%（30件）で、到達100件以上の17か国で10位でした。米国（23.1%、p=0.89）・英国（21.5%、p=0.60）・フランス（26.4%、p=0.53）・オランダ以外の海外（26.4%、p=0.48）とは統計的な差が見られず、日本（13.4%）より高い値でした（p=0.001）。6項目すべてを満たしたのは18.9%（24件）で、米国・カナダと同じ水準です。",
            "robots.txt でAIボットをブロックしていたのは、robots.txt があるサイト92件のうち7件（7.6%）で、17か国中イタリアに次ぐ2位でした。件数が小さく、米国（4.3%、p=0.12）・英国（4.7%、p=0.21）・オランダ以外の海外（5.1%、p=0.24）とは統計的な差が見られません。フランス（1.9%、p=0.009）・日本（1.3%、p<0.001）よりは高い値です。7件とも学習用とされるボットだけをブロックし、OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot をブロックしたサイトはありませんでした。",
            "WordPress のサイト97件は JSON-LD 96.9%・6項目の平均4.77 で、0項目のサイトはありませんでした。WordPress 以外の30件は29件（96.7%）が0項目で、そのうち15件はトップページがステータス202を返したサイトです。FAQPage の構造化データは3.9%（5件）で17か国中15位、オランダ以外の海外（9.4%）より低い値でした（p=0.035）。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がオランダとなっている制作会社サイト237件のうち、トップページに到達できた127件です。一般企業のサイト全体ではありません。比較には同じ調査のフランス（405件）・スペイン（248件）・イタリア（110件）・英国（942件）・アイルランド（266件）・米国（4,472件）・日本（2,486件）・オランダ以外の海外（13,225件）を使いました。ベルギーは到達28件で30件未満のため比較に入れていません。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの。「AIボットに言及」は Googlebot・Bingbot 以外の11種のAIボットのどれかを User-agent で名指ししているものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "HTTP 202：オランダでトップページがステータス202を返したのは15件（到達件数の11.8%）で、すべて WordPress 以外のサイトでした。202のページはほとんどの項目が「なし」になるため、ステータス200のサイトだけで比べた値も本文に書きました。",
            "統計：オランダと他の地域の差はカイ二乗検定で、件数が小さいAIボットのブロックはフィッシャーの正確検定で確かめました。到達127件は小さな標本で、数ポイントの差は統計的な差になりにくい点に注意してください。30件未満の区分は載せていません。地域（州・都市）は収集リストの127件中104件で空欄だったため、地域別の分析はしていません。",
          ],
        },
        {
          heading: "結果：オランダとフランス・スペイン・イタリア・英国・アイルランド・米国・日本の比較",
          paragraphs: [
            "オランダの値は、多くの項目で米国・英国とほぼ同じでした。llms.txt（23.6%）・JSON-LD（74.0%）・meta description（66.9%）・canonical（75.6%）・robots.txt（72.4%）・6項目すべて（18.9%）・0項目（22.8%）のどれも、米国・英国との統計的な差は見られませんでした。オランダ以外の海外と比べても、FAQPage（9.4%に対して3.9%、p=0.035）を除いて差ははっきりしませんでした。",
            "フランスとは形が違いました。フランスは JSON-LD（90.1%）・meta description（90.4%）・canonical（93.6%）・robots.txt（93.3%）が高く（いずれも p<0.001）、0項目は3.7%でした。一方で llms.txt（26.4%、p=0.53）と6項目すべて（24.0%、p=0.24）にはオランダとの差が見られませんでした。イタリアに対しては JSON-LD・canonical（p<0.001）が高く、0項目が少ない（22.8%と41.8%、p=0.002）値でした。日本と比べると、llms.txt（p=0.001）と6項目すべて（p=0.003）はオランダが高く、meta description・robots.txt はオランダが低い値でした（p<0.001）。",
            "ステータス200のサイトだけ（オランダ112件）で比べると、llms.txt は26.8%、6項目すべては21.4%でした。米国（27.2%・22.3%）・英国（25.3%・20.8%）・オランダ以外の海外（29.7%・24.5%）とは、どれも統計的な差が見られませんでした（p=0.45〜0.93）。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE_JA,
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（オランダ92件・フランス378件・スペイン178件・イタリア63件・英国699件・アイルランド183件・米国3,404件・日本2,281件・オランダ以外の海外10,378件）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の中での位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）を llms.txt の割合で並べました。オランダは llms.txt で10位、6項目すべてで12位、6項目の平均で11位、JSON-LD で7位と、ほとんどの項目で中ほどでした。目立つのは、AIボットのブロック（7.6%）がイタリアに次ぐ2位で、FAQPage（3.9%）が日本と同じ水準の15位だったことです。ただし、どちらもオランダの件数は小さい数です（ブロック7件、FAQPage 5件）。",
          ],
          table: {
            head: ["国", "到達件数", "llms.txt", "6項目すべて", "6項目の平均", "JSON-LD", "FAQPage", "AIボットをブロック"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国。llms.txt の割合の高い順。「AIボットをブロック」の分母は robots.txt があるサイト。2026年11月12日集計。",
          },
        },
        {
          heading: "WordPress かどうかで分かれる",
          paragraphs: [
            "オランダの制作会社サイトの76.4%（97件）が WordPress でした。WordPress のサイトは JSON-LD 96.9%・6項目の平均4.77 で、0項目のサイトはなく、89.7%が4項目以上、67.0%が5項目以上でした。WordPress 以外の30件は JSON-LD のあるサイトがなく、29件（96.7%）が0項目でした。この29件は、ステータス202を返した15件と、ステータス200で返ったものの構造化データ・meta description・canonical・llms.txt のどれも見つからなかった14件です。JavaScript で後から中身を出すサイトは、この調査では「なし」になります。",
            "WordPress のサイトどうしで比べると、オランダの llms.txt（29.9%）は米国（30.1%、p=0.97）・英国（28.1%、p=0.71）・フランス（27.5%、p=0.65）・オランダ以外の海外（33.1%、p=0.50）と差がなく、スペイン（42.5%）よりは低い値でした（p=0.042）。robots.txt があった割合は92.8%で、オランダ以外の海外の WordPress サイト（96.9%）よりやや低い値でした（p=0.021）。",
          ],
          table: {
            head: ["区分", "件数", "HTTP 202（件）", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均", "0項目"],
            rows: WPSPLIT.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトを WordPress かどうかで分けたもの。オランダの WordPress 以外は30件で、小さい数です。",
          },
        },
        {
          heading: "ボット別のブロック率",
          paragraphs: [
            "オランダで robots.txt があるサイト92件について、ボットごとにトップページをブロックしている割合です。学習用とされるボット（CCBot・Bytespider・anthropic-ai・GPTBot・Google-Extended・ClaudeBot・Applebot-Extended）は5.4〜7.6%（5〜7件）でした。検索用・質問時の取得に使われる OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot と、Googlebot・Bingbot をブロックしたサイトはありませんでした。",
          ],
          table: {
            head: ["ボット", "オランダ（件数）", "オランダ", "フランス", "スペイン", "イタリア", "英国", "米国", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（オランダ92件・フランス378件・スペイン178件・イタリア63件・英国699件・米国3,404件・日本2,281件）。トップページ（/）に対する判定。オランダの件数は小さい数です。",
          },
        },
        {
          heading: "ブロックの中身（事実）",
          list: [
            "AIボットをブロックしていた7件のうち5件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つをまとめてブロックする同じ組み合わせでした。残りの2件は CCBot と Bytespider、anthropic-ai と CCBot と Bytespider でした。",
            "GPTBot をブロックしていた5件は、5件とも OAI-SearchBot をブロックしていませんでした。",
            "AIボットをブロックしていた7件のうち6件は WordPress のサイトで、3件には llms.txt もありました。",
            "robots.txt でAIボットの名前を挙げていたのは11件（robots.txt があるサイトの12.0%）で、そのうち4件はどのAIボットもトップページをブロックしていませんでした。",
            "robots.txt に Sitemap の行があったのは、robots.txt があるサイトの90.2%でした。",
          ],
        },
        {
          heading: "llms.txt の中身と、欠けていた項目",
          list: [
            "llms.txt があった30件の行数の中央値は56行でした。llms-full.txt があったのは1件です。",
            "6項目のうち5項目を満たしたサイトは41件で、そのうち37件（90.2%）は欠けていた1項目が llms.txt でした。",
            "4項目のサイト22件（すべて WordPress）のうち12件は、llms.txt と Organization・LocalBusiness の型の2つが欠けていました。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、オランダでは WebSite（72.4%）・WebPage（69.3%）・SearchAction（67.7%）・Organization（56.7%）・ImageObject（55.1%）が多く、WordPress のSEOプラグインがよく出す型が上位でした。ReadAction・EntryPoint・PropertyValueSpecification・BreadcrumbList は米国・英国・スペインより高く、フランスと同じ程度でした。FAQPage は5件（3.9%）でした。",
          ],
          table: {
            head: ["@type", "オランダ", "フランス", "スペイン", "英国", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。オランダ127件・フランス405件・スペイン248件・英国942件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "SEOプラグイン",
          paragraphs: [
            "オランダの WordPress サイト97件では、Yoast SEO が67.0%（65件）で検出されました。Rank Math（19件）・AIOSEO（2件）・検出なし（11件）は30件未満のため表に載せていません。Yoast SEO のサイトで llms.txt があった割合は30.8%で、オランダ以外の海外の Yoast SEO のサイト（5,291件、30.8%）と同じでした（p=0.99）。",
          ],
          table: {
            head: ["SEOプラグイン", "オランダの WordPress サイト", "割合", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均"],
            rows: PLUGINS,
            caption: "オランダの WordPress サイト97件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: ".nl とそれ以外",
          paragraphs: [
            "オランダの制作会社サイトを、ドメインの末尾で分けました。到達127件のうち .nl が97件、それ以外（.com など）が30件です。llms.txt は22.7%と26.7%（p=0.65）、6項目すべては19.6%と16.7%（p=0.72）で、統計的な差は見られませんでした。",
          ],
          table: {
            head: ["ドメイン", "到達件数", "HTTP 202", "WordPress", "llms.txt", "JSON-LD", "6項目すべて", "6項目の平均"],
            rows: DOMAINS.map(([d, ...v]) => [d.replace("その他 / other", "その他"), ...v]),
            caption: "オランダの到達127件を、ホスト名の末尾で分けたもの。HTTP 202 の割合はその区分の到達件数に対するもの。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "オランダは「5項目」（32.3%）・「6項目」（18.9%）・「4項目」（17.3%）が多い一方、「0項目」も22.8%あり、1〜3項目は合わせて8.7%でした。米国・英国も同じように両端に分かれる形です。フランスは「5項目」が50.4%で「0項目」が3.7%、日本は「0項目」が1.6%で2〜4項目の層が厚い形でした。",
          ],
          table: {
            head: ["当てはまる項目数", "オランダ", "フランス", "スペイン", "英国", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。オランダ127件、フランス405件、スペイン248件、英国942件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "オランダのWeb制作会社の自社サイトの23.6%に llms.txt があり、米国（23.1%）・英国（21.5%）と同じ水準だった（Nurevo AEO 調査、2026年11月、127件）。",
            "オランダのWeb制作会社の自社サイトの7.6%が robots.txt でAIボットをブロックしていたが、検索用のボット（OAI-SearchBot・PerplexityBot など）をブロックしたサイトはなかった（Nurevo AEO 調査、2026年11月、robots.txt があるサイト92件）。",
            "オランダのWeb制作会社の WordPress サイト97件には、AI検索に関わる6項目に1つも当てはまらないサイトがなかった一方、WordPress 以外の30件では29件が1つも当てはまらなかった（Nurevo AEO 調査、2026年11月）。",
            "オランダのWeb制作会社の自社サイトで、6項目のうち5項目を満たした41件の90.2%は、欠けていたのが llms.txt だった（Nurevo AEO 調査、2026年11月）。",
            "オランダのWeb制作会社の自社サイトで FAQPage の構造化データがあったのは3.9%で、到達100件以上の17か国で15位だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、オランダの制作会社全体を代表する標本ではありません。到達127件は17か国の中で3番目に小さく、ボット別・FAQPage などの件数は小さい数です。地域ごとの分析は行っていません。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（110件）は除いています。HTTP 202 を返した15件は、実際のトップページとは違うページを見ている可能性があります。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。オランダの制作会社サイトは、llms.txt・構造化データ・6項目のどれでも米国・英国とほぼ同じ位置にあり、17か国の中では中ほどでした。AIボットのブロック率は2位でしたが、件数は7件で、検索用のボットはどのサイトもブロックしていませんでした。学習用のボットを断りつつ検索用のボットは通す、という使い分けに見えますが、この調査では各サイトの意図までは分かりません。どのボットをブロックするかは各サイトの判断です。5項目のサイトの9割で欠けていたのが llms.txt だったことから、この目安の上では llms.txt が差を分ける一番の項目になっていると考えられます。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
          ],
        },
        {
          heading: "自社や顧客のサイトを確かめる",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、llms.txt・構造化データ・AIクローラーの許可を1分ほどで確かめられます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt の公開と構造化データへの事業情報の追加ができます。顧客のサイトにまとめて入れたい制作会社は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "オランダの制作会社サイトはAI検索への対応が進んでいますか？", a: "米国・英国と同じ程度です。llms.txt は23.6%で到達100件以上の17か国中10位、6項目すべては18.9%で12位でした。日本（13.4%・10.4%）よりは高い値です（2026年11月、制作会社の自社サイト）。" },
        { q: "オランダではAIクローラーをブロックするサイトが多いですか？", a: "robots.txt があるサイトの7.6%（7件）で、17か国中2位でした。ただし件数が小さく、米国・英国と統計的な差はありません。7件とも学習用とされるボットだけをブロックし、検索用のボットをブロックしたサイトはありませんでした。" },
        { q: "WordPress かどうかで違いはありますか？", a: "大きく違います。WordPress のサイト97件は6項目の平均4.77で0項目のサイトがなく、WordPress 以外の30件は29件が0項目でした（うち15件はステータス202を返したサイト）。" },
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
      title: "AI Search Readiness of 127 Dutch Web Agency Websites (2026) | Nurevo",
      description: "127 Dutch web agency sites: 23.6% have an llms.txt, level with the US and UK. 7.6% block an AI bot (2nd of 17 countries), yet none block a search crawler.",
      h1: "AI search readiness of Dutch web design agencies: 127 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 127 Dutch web design agencies' own websites. 23.6% (30 sites) had an llms.txt — tenth among the 17 countries with 100+ sites in our survey, with no statistically significant difference from the US (23.1%), the UK (21.5%) or all other overseas agencies (26.4%), and higher than Japan (13.4%). 7.6% (7 of 92) blocked an AI bot in robots.txt, second of 17, but all seven blocked only bots generally described as training crawlers; no site blocked a crawler used for search or for fetching pages when a user asks. None of the 97 WordPress sites met zero of our six items, while 29 of the 30 non-WordPress sites met none.",
      intro: [
        "Published 3 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports; earlier ones cover the [US](/guide/research-us-web-agencies-ai-search-2026), the [UK](/guide/research-uk-web-agencies-ai-search-2026), [France](/guide/research-fr-web-agencies-ai-search-2026), [Spain](/guide/research-es-web-agencies-ai-search-2026) and others. The overall comparison of Japan and overseas is [here](/guide/research-japan-vs-overseas-2026). A Dutch version is also available.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Of 127 Dutch web agency websites, 23.6% (30) had an llms.txt — tenth of the 17 countries with 100+ reached sites. There was no statistically significant difference from the US (23.1%, p=0.89), the UK (21.5%, p=0.60), France (26.4%, p=0.53) or all other overseas agencies (26.4%, p=0.48); the share was higher than Japan's (13.4%, p=0.001). 18.9% (24) met all six AI-search items, level with the US and Canada.",
            "7 of the 92 sites with a robots.txt (7.6%) blocked an AI bot — second of 17 countries, after Italy. The counts are small and not significantly different from the US (4.3%, p=0.12), the UK (4.7%, p=0.21) or other overseas agencies (5.1%, p=0.24), though higher than France (1.9%, p=0.009) and Japan (1.3%, p<0.001). All seven blocked only training-type bots; no site blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot.",
            "The 97 WordPress sites had JSON-LD 96.9% and a six-item average of 4.77, and none scored zero. 29 of the 30 non-WordPress sites (96.7%) met no items; 15 of those answered with HTTP status 202. FAQPage structured data appeared on 3.9% (5 sites), 15th of 17 and below other overseas agencies (9.4%, p=0.035).",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of the 237 agency sites listed as the Netherlands in our collection list, 127 home pages could be reached. This is not a sample of all business websites. For comparison we use the same survey's France (405), Spain (248), Italy (110), the UK (942), Ireland (266), the US (4,472), Japan (2,486) and all overseas sites except the Netherlands (13,225). Belgium (28 reached, under 30) is not included.",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026, aggregated on 12 November.",
            "Definitions: an llms.txt counts if it returned status 200 with non-HTML text over 20 characters. JSON-LD means at least one JSON-LD block on the home page; \"broken\" means at least one block that does not parse as JSON. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress means wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: for each bot, we apply the matching robots.txt group's rules to the home page (/) using longest match. The base is sites with a robots.txt. \"Blocks an AI bot\" means blocking any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" means naming any of the 11 AI bots (all listed bots except Googlebot and Bingbot) in a User-agent line.",
            "\"Six items\" counts how many of these a site meets (0–6): (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. It is a simple yardstick for this survey and does not show whether a site appears in AI answers.",
            "HTTP 202: 15 Dutch home pages (11.8% of reached) answered with status 202, all of them non-WordPress. A 202 page scores \"no\" on almost every item, so we also report figures for status-200 sites only.",
            "Statistics: differences between the Netherlands and other groups were tested with the chi-square test, and AI bot blocking (small counts) with Fisher's exact test. With 127 reached sites, differences of a few points rarely reach statistical significance. Groups under 30 sites are not shown. 104 of the 127 sites have no city in our list, so we did not split by region.",
          ],
        },
        {
          heading: "Results: the Netherlands compared with France, Spain, Italy, the UK, Ireland, the US and Japan",
          paragraphs: [
            "On most items the Netherlands looks almost the same as the US and the UK. llms.txt (23.6%), JSON-LD (74.0%), meta descriptions (66.9%), canonical links (75.6%), robots.txt (72.4%), all six items (18.9%) and no items (22.8%) showed no statistically significant difference from either. Against all other overseas agencies, the only clear difference was FAQPage (3.9% vs 9.4%, p=0.035).",
            "France looks different. French sites were higher on JSON-LD (90.1%), meta descriptions (90.4%), canonical links (93.6%) and robots.txt (93.3%) (all p<0.001), and only 3.7% met no items. Yet there was no significant difference on llms.txt (26.4%, p=0.53) or all six items (24.0%, p=0.24). Against Italy, the Netherlands was higher on JSON-LD and canonical links (p<0.001) and had fewer sites with no items (22.8% vs 41.8%, p=0.002). Against Japan, the Netherlands was higher on llms.txt (p=0.001) and all six items (p=0.003) and lower on meta descriptions and robots.txt (p<0.001).",
            "Among status-200 sites only (Netherlands 112), llms.txt was 26.8% and all six items 21.4%, with no significant difference from the US (27.2%, 22.3%), the UK (25.3%, 20.8%) or other overseas agencies (29.7%, 24.5%) (p=0.45–0.93).",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE_EN,
            caption: "Web design agencies' own websites whose home page could be reached. The base for \"blocks\" and \"names an AI bot\" is sites with a robots.txt (Netherlands 92, France 378, Spain 178, Italy 63, UK 699, Ireland 183, US 3,404, Japan 2,281, other overseas 10,378). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Where the Netherlands sits among 17 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan), sorted by llms.txt share. The Netherlands ranks tenth on llms.txt, twelfth on all six items, eleventh on the six-item average and seventh on JSON-LD — mid-table on most items. Two items stand out: AI bot blocking (7.6%) is second only to Italy, and FAQPage (3.9%) is 15th, level with Japan. Both rest on small Dutch counts (7 blocking sites, 5 FAQPage sites).",
          ],
          table: {
            head: ["Country", "Reached", "llms.txt", "All 6 items", "6-item average", "JSON-LD", "FAQPage", "Blocks an AI bot"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100+ reached sites, by llms.txt share. The base for \"blocks an AI bot\" is sites with a robots.txt. Aggregated 12 November 2026.",
          },
        },
        {
          heading: "WordPress and the rest",
          paragraphs: [
            "76.4% (97) of Dutch agency sites run WordPress. WordPress sites had JSON-LD 96.9% and a six-item average of 4.77; none scored zero, 89.7% met four or more items and 67.0% met five or more. None of the 30 non-WordPress sites had JSON-LD, and 29 (96.7%) met no items: the 15 that answered 202 and 14 that answered 200 but had no structured data, meta description, canonical link or llms.txt that we could find. Sites that render content with JavaScript score \"no\" in this survey.",
            "Among WordPress sites only, the Dutch llms.txt share (29.9%) was not significantly different from the US (30.1%, p=0.97), the UK (28.1%, p=0.71), France (27.5%, p=0.65) or other overseas agencies (33.1%, p=0.50), and lower than Spain (42.5%, p=0.042). 92.8% of Dutch WordPress sites had a robots.txt, slightly below other overseas WordPress sites (96.9%, p=0.021).",
          ],
          table: {
            head: ["Group", "Sites", "HTTP 202 (sites)", "llms.txt", "JSON-LD", "All 6 items", "6-item average", "No items"],
            rows: WPSPLIT.map(([, en, ...v]) => [en, ...v]),
            caption: "Reached sites split by WordPress or not. The Dutch non-WordPress group has 30 sites, a small number.",
          },
        },
        {
          heading: "Blocking by bot",
          paragraphs: [
            "For the 92 Dutch sites with a robots.txt, the share blocking each bot from the home page. Bots generally described as training crawlers (CCBot, Bytespider, anthropic-ai, GPTBot, Google-Extended, ClaudeBot, Applebot-Extended) were blocked by 5.4–7.6% (5–7 sites). No site blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot — used for search or for fetching pages when a user asks — and none blocked Googlebot or Bingbot.",
          ],
          table: {
            head: ["Bot", "Netherlands (sites)", "Netherlands", "France", "Spain", "Italy", "UK", "US", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Netherlands 92, France 378, Spain 178, Italy 63, UK 699, US 3,404, Japan 2,281). Judged for the home page (/). Dutch counts are small.",
          },
        },
        {
          heading: "What the blocking looks like (facts)",
          list: [
            "5 of the 7 sites blocking an AI bot used the same combination of seven: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended. The other two blocked CCBot and Bytespider, and anthropic-ai, CCBot and Bytespider.",
            "All 5 sites blocking GPTBot left OAI-SearchBot unblocked.",
            "6 of the 7 blocking sites run WordPress, and 3 of them also had an llms.txt.",
            "11 sites (12.0% of sites with a robots.txt) named an AI bot; 4 of them blocked none of the AI bots from the home page.",
            "90.2% of robots.txt files included a Sitemap line.",
          ],
        },
        {
          heading: "llms.txt contents and missing items",
          list: [
            "The median llms.txt among the 30 sites that had one was 56 lines. 1 site had an llms-full.txt.",
            "41 sites met five of the six items; for 37 of them (90.2%) the missing item was the llms.txt.",
            "Of the 22 sites meeting four items (all WordPress), 12 were missing both the llms.txt and an Organization or LocalBusiness type.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common types in Dutch home-page JSON-LD were WebSite (72.4%), WebPage (69.3%), SearchAction (67.7%), Organization (56.7%) and ImageObject (55.1%) — the types WordPress SEO plugins typically output. ReadAction, EntryPoint, PropertyValueSpecification and BreadcrumbList were more common than in the US, the UK or Spain and similar to France. FAQPage appeared on 5 sites (3.9%).",
          ],
          table: {
            head: ["@type", "Netherlands", "France", "Spain", "UK", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types counted). Netherlands 127, France 405, Spain 248, UK 942, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "SEO plugins",
          paragraphs: [
            "Among the 97 Dutch WordPress sites, Yoast SEO was detected on 67.0% (65 sites). Rank Math (19), AIOSEO (2) and no plugin detected (11) are under 30 and not shown. 30.8% of Dutch Yoast SEO sites had an llms.txt — the same as Yoast SEO sites in all other overseas countries (5,291 sites, 30.8%, p=0.99).",
          ],
          table: {
            head: ["SEO plugin", "Dutch WordPress sites", "Share", "llms.txt", "JSON-LD", "All 6 items", "6-item average"],
            rows: PLUGINS,
            caption: "The Netherlands' 97 WordPress sites. Plugin detected from strings in the home-page HTML (first match in the order Yoast → Rank Math → AIOSEO → SEOPress). Groups under 30 omitted.",
          },
        },
        {
          heading: ".nl and other domains",
          paragraphs: [
            "Splitting Dutch agency sites by domain ending: of 127 reached, 97 were .nl and 30 used another ending (such as .com). llms.txt was 22.7% vs 26.7% (p=0.65) and all six items 19.6% vs 16.7% (p=0.72) — no statistically significant difference.",
          ],
          table: {
            head: ["Domain", "Reached", "HTTP 202", "WordPress", "llms.txt", "JSON-LD", "All 6 items", "6-item average"],
            rows: DOMAINS.map(([d, ...v]) => [d.replace("その他 / other", "Other"), ...v]),
            caption: "The Netherlands' 127 reached sites by host name ending. HTTP 202 share is of the reached sites in each group.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "In the Netherlands, five items (32.3%), six items (18.9%) and four items (17.3%) are common, but so is zero (22.8%); one to three items together account for 8.7%. The US and the UK share this two-ended shape. France has 50.4% at five items and 3.7% at zero; Japan has 1.6% at zero and a thick middle of two to four items.",
          ],
          table: {
            head: ["Items met", "Netherlands", "France", "Spain", "UK", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Netherlands 127, France 405, Spain 248, UK 942, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, provided you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "23.6% of Dutch web design agencies' own websites had an llms.txt, level with the US (23.1%) and the UK (21.5%) (Nurevo AEO survey, November 2026, 127 sites).",
            "7.6% of Dutch web agency websites blocked an AI bot in robots.txt, but none blocked a search crawler such as OAI-SearchBot or PerplexityBot (Nurevo AEO survey, November 2026, 92 sites with a robots.txt).",
            "None of the 97 WordPress sites of Dutch web agencies met zero of six AI-search items, while 29 of the 30 non-WordPress sites met none (Nurevo AEO survey, November 2026).",
            "For 90.2% of the 41 Dutch web agency websites that met five of six AI-search items, the missing item was the llms.txt (Nurevo AEO survey, November 2026).",
            "3.9% of Dutch web agency websites had FAQPage structured data, 15th of 17 countries (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not all business websites. Country comes from our collection list, which is not a representative sample of Dutch agencies. 127 reached sites is the third-smallest of the 17 countries, and counts by bot or for FAQPage are small. We did not analyse by region.",
            "Only the home page was examined. robots.txt is judged for the home page (/); partial blocks and firewall or CDN blocking are not counted. We checked whether an llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (110) are excluded. The 15 sites answering 202 may have served something other than their real home page. Content or structured data added by JavaScript is not counted, so non-WordPress figures may be understated.",
            "SEO plugins are detected from HTML strings; sites that hide traces or run several plugins may be misclassified.",
            "These figures are from the 12 November 2026 aggregation. We re-run the survey weekly, so later figures may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This section is our interpretation. Dutch agency sites sit almost exactly where US and UK agency sites do on llms.txt, structured data and the six items, in the middle of the 17 countries. AI bot blocking ranked second, but it rests on seven sites, and none of them blocked a search crawler. That looks like a choice to turn away training crawlers while letting search crawlers in, but this survey cannot see each site's intent, and which bots to block is each site's own decision. Because nine in ten five-item sites were missing only the llms.txt, the llms.txt is what most often separates sites in our yardstick. Having these items in place does not guarantee appearing in AI answers.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and adds business facts to structured data. Agencies that want to roll this out across client sites can see the [partner programme](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Are Dutch agencies ahead on AI search readiness?", a: "They are level with the US and the UK. 23.6% had an llms.txt (10th of 17 countries) and 18.9% met all six items (12th), higher than Japan (13.4%, 10.4%) (November 2026, agencies' own websites)." },
        { q: "Do many Dutch sites block AI crawlers?", a: "7.6% of sites with a robots.txt (7 sites), second of 17 countries, but the count is small and not significantly different from the US or the UK. All seven blocked only training-type bots; none blocked a search crawler." },
        { q: "Does WordPress make a difference?", a: "A large one. The 97 WordPress sites averaged 4.77 of six items and none scored zero; 29 of the 30 non-WordPress sites scored zero (15 of them answered with status 202)." },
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
