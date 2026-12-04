// Content page: research report (country report: Philippines). AI search
// readiness of Philippine web design agencies' own websites, compared with the
// US, Singapore, India, Malaysia, Japan and other overseas agencies. November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Philippine totals
// match summary.byCountry.PH: 241 reached, llms.txt 31.5%). Country = the "co"
// field of our collection list (PH; 371 listed). Do not add a figure that is not
// in that data. The raw file holds company names and domains: never publish them.
// Definitions follow survey.js (see the US report).
// "Excluding HTTP 202" = drops the 16 PH home pages answered with status 202
// (none had JSON-LD, WordPress markers or an llms.txt; one had a robots.txt).
// "Other overseas" = all non-Japan sites except the Philippines (13,111 reached).
// Groups under 30 sites are not shown (AIOSEO 12 PH WordPress sites; .ph and
// .com.ph 17 sites together). Regions: 289 of 371 blank, not split.
// Chi-square (2x2, Yates), PH vs Japan: llms.txt, all 6, blocking, mentions, FAQPage p<0.001.
// PH vs US: llms.txt p=0.003, all 6 p=0.003, JSON-LD p<0.001, FAQPage p<0.001, blocking p=0.077, mentions p=0.16, 0 items p<0.001.
// PH vs UK: llms.txt p=0.002, all 6 p=0.002. PH vs AU: llms.txt p=0.019, all 6 p=0.035.
// PH vs Singapore: llms.txt p=0.054, all 6 p=0.14, mentions p=0.003. PH vs India: llms.txt p=0.15, all 6 p=0.40.
// PH vs Malaysia: JSON-LD p<0.001, blocking p=0.072. PH vs other overseas: llms.txt p=0.079, all 6 p=0.060, JSON-LD p=0.006, blocking p=0.23.
// Named an AI bot but blocked none: PH 9/209 vs US 149/3,404 p=1.0, SG 86/546 p<0.001.
// PH WordPress llms.txt 36.9% vs US WP 30.1% p=0.053, SG WP 46.3% p=0.029,
// India WP 39.5% p=0.53, other overseas WP 33.0% p=0.29, Japan WP 14.0% p<0.001.

// [ja label, en label, PH, PH excl. 202, US, Singapore, India, Malaysia, Japan, other overseas (excl. PH)]
const COMPARE = [
  ["到達件数", "Sites reached", "241", "225", "4,472", "641", "1,554", "80", "2,486", "13,111"],
  ["WordPress", "WordPress", "82.2%", "88.0%", "74.5%", "81.3%", "89.0%", "45.0%", "92.3%", "75.4%"],
  ["llms.txt", "llms.txt", "31.5%", "33.8%", "23.1%", "38.8%", "36.6%", "23.8%", "13.4%", "26.3%"],
  ["llms-full.txt", "llms-full.txt", "2.5%", "2.7%", "1.5%", "2.8%", "2.3%", "1.2%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "80.1%", "85.8%", "69.0%", "80.8%", "84.4%", "51.2%", "69.4%", "71.9%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "1.0%", "1.0%", "1.6%", "4.1%", "2.9%", "2.4%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "73.9%", "79.1%", "59.4%", "73.3%", "76.3%", "47.5%", "58.9%", "63.4%"],
  ["FAQPage", "FAQPage", "12.0%", "12.9%", "6.2%", "15.0%", "14.5%", "13.8%", "3.9%", "9.3%"],
  ["meta description", "Meta description", "79.7%", "85.3%", "68.0%", "81.6%", "82.9%", "51.2%", "90.7%", "71.3%"],
  ["Open Graph", "Open Graph", "80.5%", "86.2%", "69.1%", "80.3%", "83.4%", "53.8%", "81.3%", "72.3%"],
  ["canonical", "Canonical link", "83.8%", "89.8%", "74.3%", "82.2%", "89.0%", "53.8%", "84.6%", "76.2%"],
  ["robots.txt", "robots.txt", "86.7%", "92.4%", "76.1%", "85.2%", "90.5%", "60.0%", "91.8%", "78.3%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "7.2%", "7.2%", "4.3%", "5.7%", "5.8%", "16.7%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "12.0%", "12.0%", "8.8%", "22.0%", "15.0%", "25.0%", "2.5%", "11.8%"],
  ["6項目の平均", "6-item average", "4.27", "4.57", "3.65", "4.36", "4.53", "2.79", "4.05", "3.82"],
  ["5項目以上", "5+ items", "68.5%", "73.3%", "54.6%", "69.7%", "70.4%", "41.2%", "52.2%", "58.0%"],
  ["6項目すべて", "All 6 items", "27.0%", "28.9%", "18.9%", "32.4%", "29.9%", "18.8%", "10.4%", "21.7%"],
];

// [ja country, en country, reached, llms.txt, all 6, 6-item avg, JSON-LD, blocks an AI bot, names an AI bot]
// Countries with 100+ reached sites, sorted by llms.txt.
const COUNTRIES = [
  ["シンガポール", "Singapore", "641", "38.8%", "32.4%", "4.36", "80.8%", "5.7%", "22.0%"],
  ["インド", "India", "1,554", "36.6%", "29.9%", "4.53", "84.4%", "5.8%", "15.0%"],
  ["ブラジル", "Brazil", "261", "34.1%", "25.3%", "4.11", "74.7%", "5.5%", "13.4%"],
  ["スペイン", "Spain", "248", "31.9%", "27.4%", "3.67", "69.0%", "5.6%", "14.0%"],
  ["フィリピン", "Philippines", "241", "31.5%", "27.0%", "4.27", "80.1%", "7.2%", "12.0%"],
  ["南アフリカ", "South Africa", "389", "29.3%", "24.4%", "3.90", "74.6%", "7.5%", "16.4%"],
  ["フランス", "France", "405", "26.4%", "24.0%", "4.71", "90.1%", "1.9%", "7.4%"],
  ["ニュージーランド", "New Zealand", "417", "25.4%", "20.9%", "3.80", "70.3%", "5.8%", "10.1%"],
  ["オーストラリア", "Australia", "1,719", "24.3%", "20.8%", "3.77", "71.3%", "4.7%", "10.7%"],
  ["オランダ", "Netherlands", "127", "23.6%", "18.9%", "3.66", "74.0%", "7.6%", "12.0%"],
  ["米国", "United States", "4,472", "23.1%", "18.9%", "3.65", "69.0%", "4.3%", "8.8%"],
  ["カナダ", "Canada", "908", "22.9%", "18.9%", "3.58", "68.1%", "3.5%", "9.8%"],
  ["英国", "United Kingdom", "942", "21.5%", "17.7%", "3.61", "68.8%", "4.7%", "9.3%"],
  ["メキシコ", "Mexico", "116", "20.7%", "18.1%", "3.06", "55.2%", "4.1%", "13.5%"],
  ["イタリア", "Italy", "110", "20.0%", "17.3%", "2.70", "49.1%", "9.5%", "14.3%"],
  ["アイルランド", "Ireland", "266", "19.5%", "17.3%", "3.28", "62.8%", "3.3%", "9.8%"],
  ["日本", "Japan", "2,486", "13.4%", "10.4%", "4.05", "69.4%", "1.3%", "2.5%"],
];

// [bot, PH blocked, PH %, US %, Singapore %, India %, AU %, Japan %]  base = sites with robots.txt (PH 209 / US 3,404 / SG 546 / IN 1,406 / AU 1,336 / Japan 2,281)
const BOTS = [
  ["CCBot", "14", "6.7%", "4.1%", "5.5%", "5.5%", "4.3%", "1.1%"],
  ["GPTBot", "13", "6.2%", "3.8%", "5.1%", "5.1%", "4.2%", "1.2%"],
  ["Bytespider", "12", "5.7%", "4.1%", "6.0%", "5.6%", "4.2%", "1.1%"],
  ["ClaudeBot", "11", "5.3%", "3.5%", "5.1%", "4.6%", "3.8%", "1.0%"],
  ["anthropic-ai", "10", "4.8%", "3.4%", "4.6%", "4.2%", "3.4%", "1.0%"],
  ["Google-Extended", "10", "4.8%", "3.6%", "4.6%", "4.7%", "3.8%", "1.1%"],
  ["Applebot-Extended", "10", "4.8%", "3.3%", "4.9%", "4.2%", "3.6%", "1.0%"],
  ["ChatGPT-User", "1", "0.5%", "0.4%", "0.0%", "0.3%", "0.3%", "0.1%"],
  ["OAI-SearchBot", "0", "0.0%", "0.3%", "0.2%", "0.1%", "0.1%", "0.0%"],
  ["Claude-SearchBot", "0", "0.0%", "0.3%", "0.2%", "0.1%", "0.1%", "0.0%"],
  ["PerplexityBot", "0", "0.0%", "0.3%", "0.2%", "0.4%", "0.1%", "0.1%"],
  ["Googlebot", "0", "0.0%", "0.1%", "0.0%", "0.1%", "0.1%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.1%", "0.0%", "0.1%", "0.0%", "0.0%"],
];

// [type, PH, US, Singapore, India, AU, Japan]  share of reachable sites whose home page JSON-LD contains the @type
const TYPES = [
  ["WebSite", "77.6%", "65.7%", "71.5%", "76.9%", "68.4%", "63.0%"],
  ["Organization", "68.9%", "55.4%", "69.3%", "72.7%", "58.8%", "54.4%"],
  ["WebPage", "66.8%", "59.3%", "61.6%", "68.6%", "61.9%", "34.4%"],
  ["SearchAction", "66.4%", "56.8%", "59.3%", "66.7%", "59.7%", "28.9%"],
  ["ImageObject", "65.6%", "54.5%", "60.2%", "68.1%", "57.4%", "38.3%"],
  ["BreadcrumbList", "44.0%", "44.5%", "41.7%", "42.9%", "43.5%", "43.4%"],
  ["PostalAddress", "28.6%", "24.3%", "40.7%", "35.6%", "28.7%", "16.4%"],
  ["Person", "23.7%", "15.6%", "20.9%", "24.7%", "16.9%", "10.2%"],
  ["ContactPoint", "17.4%", "12.5%", "29.2%", "25.0%", "14.7%", "6.5%"],
  ["Article", "14.1%", "8.0%", "10.0%", "13.4%", "9.7%", "2.5%"],
  ["ProfessionalService", "13.3%", "10.1%", "11.2%", "12.7%", "13.6%", "5.6%"],
  ["FAQPage", "12.0%", "6.2%", "15.0%", "14.5%", "10.3%", "3.9%"],
  ["LocalBusiness", "10.4%", "12.2%", "13.9%", "15.2%", "14.2%", "5.4%"],
];

// [plugin, PH WordPress sites (share), llms.txt count (share), JSON-LD, 6-item average]
const PLUGINS = [
  ["Yoast SEO", "102 (51.5%)", "41 (40.2%)", "98.0%", "5.09"],
  ["Rank Math", "48 (24.2%)", "17 (35.4%)", "100.0%", "5.27"],
  ["検出なし / none detected", "36 (18.2%)", "7 (19.4%)", "69.4%", "4.00"],
];

// [score, PH, PH excl. 202, US, Singapore, India, Japan]
const DIST = [
  ["0", "12.4%", "6.7%", "22.1%", "13.9%", "7.5%", "1.6%"],
  ["1", "2.9%", "2.7%", "2.5%", "1.4%", "1.5%", "4.8%"],
  ["2", "3.7%", "4.0%", "4.3%", "2.3%", "4.6%", "10.7%"],
  ["3", "2.1%", "2.2%", "3.6%", "2.0%", "3.5%", "15.4%"],
  ["4", "10.4%", "11.1%", "12.8%", "10.6%", "12.6%", "15.3%"],
  ["5", "41.5%", "44.4%", "35.7%", "37.3%", "40.5%", "41.8%"],
  ["6", "27.0%", "28.9%", "18.9%", "32.4%", "29.9%", "10.4%"],
];

const HEAD_JA = ["項目", "フィリピン", "フィリピン（202を除く）", "米国", "シンガポール", "インド", "マレーシア", "日本", "フィリピン以外の海外"];
const HEAD_EN = ["Item", "Philippines", "PH (excl. 202)", "US", "Singapore", "India", "Malaysia", "Japan", "Other overseas"];

export default {
  slug: "research-ph-web-agencies-ai-search-2026",
  targetQueries: [
    "フィリピン Web制作会社 AI検索 対応状況 調査",
    "フィリピン llms.txt 導入率",
    "Philippines web design agencies AI search readiness survey",
    "llms.txt adoption Philippines 2026",
    "Philippine websites blocking AI crawlers robots.txt GPTBot",
  ],
  related: ["research-japan-vs-overseas-2026", "research-sg-web-agencies-ai-search-2026", "research-in-web-agencies-ai-search-2026", "research-us-web-agencies-ai-search-2026", "llms-txt"],
  locales: {
    ja: {
      title: "フィリピンのWeb制作会社241社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "フィリピンのWeb制作会社の自社サイト241件を調査。llms.txt は31.5%（米国23.1%・日本13.4%）、JSON-LD 80.1%、6項目すべて27.0%。AIボットのブロックは7.2%で、検索用は1件だけ。",
      h1: "フィリピンのWeb制作会社の自社サイト241件に見るAI検索への対応（2026年11月）",
      lead: "フィリピンのWeb制作会社の自社サイト241件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは31.5%（76件）で、米国（23.1%）・英国（21.5%）・日本（13.4%）より高く、シンガポール（38.8%）・インド（36.6%）とは統計的な差が見られませんでした。JSON-LD は80.1%、AI検索に関わる6項目をすべて満たすサイトは27.0%で、どちらも米国より10ポイント前後高い値です。robots.txt でAIボットをブロックしていたサイトは7.2%でしたが、検索用やユーザーの質問に答えるときに使われるボットをブロックしていたのは1件（0.5%）でした。",
      intro: [
        "公開：2026年12月4日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、東南アジアの国は[シンガポール](/guide/research-sg-web-agencies-ai-search-2026)に次いで2か国目です（ほかに[米国](/guide/research-us-web-agencies-ai-search-2026)・[インド](/guide/research-in-web-agencies-ai-search-2026)など）。日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "フィリピンのWeb制作会社の自社サイト241件のうち、llms.txt があったのは31.5%（76件）。米国（23.1%、p=0.003）・英国（21.5%、p=0.002）・オーストラリア（24.3%、p=0.019）・日本（13.4%、p<0.001）より高く、到達100件以上の17か国では5番目でした。シンガポール（38.8%、p=0.054）・インド（36.6%、p=0.15）とは統計的な差が見られませんでした。",
            "JSON-LD は80.1%（米国69.0%、p<0.001）、AI検索に関わる6項目をすべて満たすサイトは27.0%（65件）で、日本（10.4%）の2.6倍、米国（18.9%、p=0.003）より高い値でした。6項目が0のサイトは12.4%で、米国（22.1%）の約半分です。",
            "AIボットをブロックしていたのは robots.txt があるサイトの7.2%（209件中15件、17か国で4番目。米国4.3%・p=0.077）。GPTBot をブロックしていた13件はすべて OAI-SearchBot をブロックしておらず、検索用・質問時用の4つのボットのどれかをブロックしていたのは1件（0.5%）でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がフィリピンとなっている制作会社サイト371件のうち、トップページに到達できた241件です。一般企業のサイト全体ではありません。比較には同じ調査の米国（4,472件）・シンガポール（641件）・インド（1,554件）・マレーシア（80件）・日本（2,486件）・フィリピン以外の海外（13,111件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はトップページのHTMLに wp-content/・wp-includes/、または generator の WordPress 表記があるもの。SEOプラグインはトップページのHTMLの文字列で判定しました。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの、「AIボットに言及」は robots.txt の User-agent 行に表のAIボット（Googlebot・Bingbot 以外）の名前があるものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な数で、Nurevo の0〜100点のスコアとは別物です。",
            "HTTP 202：フィリピンでは16件（到達した241件の6.6%）のトップページがステータス202を返しました（米国15.0%・日本0件）。これらには JSON-LD も WordPress の痕跡も llms.txt もなく（robots.txt があったのは1件）、ボット確認などの別のページが返った可能性があります。そのため、202を除いた値も並べています。202を除いた225件どうしで比べても、llms.txt（33.8%・米国27.2%、p=0.037）と「6項目すべて」（28.9%・22.3%、p=0.026）はフィリピンが高めでした。",
            "統計：フィリピンと他の地域の差はカイ二乗検定で確かめました。30件未満の区分は載せていません。地域（州・都市）は371件中289件が空欄のため分けていません。",
          ],
        },
        {
          heading: "結果：フィリピンと米国・シンガポール・インド・日本の比較",
          paragraphs: [
            "フィリピンは、llms.txt・JSON-LD（80.1%）・Organization系の型（73.9%）・meta description（79.7%）・canonical（83.8%）など多くの項目で米国より10ポイント前後高く、シンガポール・インドに近い水準でした。フィリピン以外の海外全体と比べると、JSON-LD（71.9%、p=0.006）と Organization系の型（63.4%、p=0.001）が高く、llms.txt（26.3%、p=0.079）と「6項目すべて」（21.7%、p=0.060）は高めですが差ははっきりしません。JSON-LD が壊れていたのは JSON-LD があるサイトの1.0%（193件中2件）でした。同じ東南アジアのマレーシア（到達80件）と比べると、ほとんどの項目でフィリピンが高く（JSON-LD 80.1%・51.2%、p<0.001）、AIボットのブロックはマレーシアが高めでした（16.7%・7.2%、p=0.072。マレーシアの分母は48件）。日本と比べると、llms.txt・FAQPage・「6項目すべて」が高く、meta description・robots.txt は低めです。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（フィリピン209件〔202を除くと208件〕・米国3,404件・シンガポール546件・インド1,406件・マレーシア48件・日本2,281件・フィリピン以外の海外10,261件）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の比較（llms.txt の導入率の順）",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国を、llms.txt の導入率の高い順に並べました。フィリピンは llms.txt（31.5%）が5番目、「6項目すべて」（27.0%）・JSON-LD（80.1%）・6項目の平均（4.27）が4番目、AIボットのブロック（7.2%）が4番目でした。上位はシンガポール・インドで、アジアの3か国が llms.txt の上位5か国に入っています。",
          ],
          table: {
            head: ["国", "到達件数", "llms.txt", "6項目すべて", "6項目の平均", "JSON-LD", "AIボットをブロック", "AIボットに言及"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国。「ブロック」「言及」の分母は robots.txt があるサイト。HTTP 202 を含む値です。2026年11月12日集計。",
          },
        },
        {
          heading: "ボット別のブロック率",
          paragraphs: [
            "フィリピンで robots.txt があるサイト209件について、ボットごとにトップページをブロックしている割合です。学習用とされるボット（CCBot・GPTBot・Bytespider・ClaudeBot・anthropic-ai・Google-Extended・Applebot-Extended）は4.8〜6.7%で、米国（3.3〜4.1%）よりやや高く、シンガポール・インドとはほぼ同じ水準でした。件数は10〜14件です。検索用やユーザーの質問に答えるときに使われるボットは、ChatGPT-User が1件で、OAI-SearchBot・Claude-SearchBot・PerplexityBot をブロックしていたサイトはありませんでした。Googlebot・Bingbot をブロックしていたサイトもありません。",
          ],
          table: {
            head: ["ボット", "フィリピン（件数）", "フィリピン", "米国", "シンガポール", "インド", "オーストラリア", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（フィリピン209件・米国3,404件・シンガポール546件・インド1,406件・オーストラリア1,336件・日本2,281件）。トップページ（/）に対する判定。",
          },
        },
        {
          heading: "ブロックと言及の中身（事実）",
          list: [
            "GPTBot をブロックしていた13件は、すべて OAI-SearchBot をブロックしていませんでした（米国128件中119件、シンガポール28件中27件、インド72件中70件）。",
            "11種のAIボット（表の Googlebot・Bingbot 以外）のどれかをブロックしていた16件のうち9件（56.3%）は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つだけをまとめてブロックする同じ組み合わせでした（米国58.5%・シンガポール73.5%・インド55.9%）。",
            "OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot のどれかをブロックしていたのは1件（robots.txt があるサイトの0.5%）で、ブロックしていたのは ChatGPT-User・GPTBot・CCBot の3つでした。",
            "robots.txt でAIボットの名前を挙げていながら、どれもトップページをブロックしていないサイトは9件（robots.txt があるサイトの4.3%）で、米国（4.4%）と同じ水準、シンガポール（15.8%、p<0.001）より少ない値でした。",
            "robots.txt で名前が挙がっていた回数が多いボットは GPTBot（25件）・ClaudeBot（22件）・Google-Extended（19件）・CCBot（17件）でした。",
            "AIボットをブロックしていた15件のうち7件（46.7%）には llms.txt もありました（米国147件中50件）。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型の並びは、米国・シンガポール・インド・オーストラリアとよく似ていました。フィリピンは WebSite（77.6%）・Article（14.1%）が比べた5か国でいちばん高く、Organization（68.9%）・Person（23.7%）はインドに近い値です。一方、PostalAddress（28.6%）・ContactPoint（17.4%）はシンガポール（40.7%・29.2%）・インド（35.6%・25.0%）より低く、LocalBusiness（10.4%）は5か国でいちばん低い値でした。FAQPage は12.0%で米国（6.2%）より高めです（p<0.001）。",
          ],
          table: {
            head: ["@type", "フィリピン", "米国", "シンガポール", "インド", "オーストラリア", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。フィリピン241件・米国4,472件・シンガポール641件・インド1,554件・オーストラリア1,719件・日本2,486件。",
          },
        },
        {
          heading: "WordPress とSEOプラグイン",
          paragraphs: [
            "フィリピンの制作会社サイトの82.2%（198件）が WordPress でした（202を除くと88.0%）。WordPress のサイトは llms.txt 36.9%、JSON-LD 93.4%、6項目の平均4.97 で、0項目のサイトはありませんでした。WordPress 以外（43件、うち16件が202）は llms.txt 7.0%、JSON-LD 18.6%、6項目の平均1.07 で、30件が0項目です。WordPress のサイトどうしの llms.txt は、米国（30.1%、p=0.053）・インド（39.5%、p=0.53）・フィリピン以外の海外（33.0%、p=0.29）と差がはっきりせず、シンガポール（46.3%、p=0.029）より低く、日本（14.0%、p<0.001）より高い値でした。",
            "SEOプラグインは Yoast SEO が51.5%、Rank Math が24.2%、検出なしが18.2%でした。AIOSEO（12件）は30件未満のため表に載せていません。llms.txt があった割合は Yoast SEO 40.2%、Rank Math 35.4%、検出なし19.4% です。この調査では llms.txt をプラグインで作ったのか手で置いたのかは見ていません。",
          ],
          table: {
            head: ["SEOプラグイン", "フィリピンの WordPress サイト", "llms.txt", "JSON-LD", "6項目の平均"],
            rows: PLUGINS,
            caption: "フィリピンの WordPress サイト198件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "フィリピンも、米国・シンガポールと同じく「0項目」（12.4%）と「5〜6項目」（合わせて68.5%）に分かれていました。202を除くと0項目は6.7%です。5項目のサイト100件のうち92件は、欠けていたのが llms.txt だけでした。llms.txt があった76件の行数の中央値は51.5行です。ドメインは .com が154件（64%）で、.ph・.com.ph は合わせて17件と30件未満のため、ドメイン別には比べていません。",
          ],
          table: {
            head: ["当てはまる項目数", "フィリピン", "フィリピン（202を除く）", "米国", "シンガポール", "インド", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。フィリピン241件（202を除く225件）、米国4,472件、シンガポール641件、インド1,554件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "フィリピンのWeb制作会社の自社サイトの31.5%に llms.txt があった（米国23.1%、英国21.5%、日本13.4%）（Nurevo AEO 調査、2026年11月、241件）。",
            "フィリピンのWeb制作会社の自社サイトの80.1%がトップページに JSON-LD の構造化データを入れていた（米国69.0%）（Nurevo AEO 調査、2026年11月）。",
            "フィリピンのWeb制作会社の自社サイトで、AI検索に関わる6項目をすべて満たしていたのは27.0%で、日本（10.4%）の2.6倍だった（Nurevo AEO 調査、2026年11月）。",
            "フィリピンのWeb制作会社の自社サイトの7.2%が robots.txt でAIボットをブロックしていたが、検索用ボットのどれかをブロックしていたのは0.5%（1件）だった（Nurevo AEO 調査、2026年11月）。",
            "フィリピンのWeb制作会社の自社サイトの82.2%が WordPress で、その51.5%で Yoast SEO、24.2%で Rank Math が検出された（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、フィリピンの制作会社全体を代表する標本ではありません。241件は米国やインドより小さく、ボット別の件数は小さい数です。比較に使ったマレーシアは到達80件、robots.txt があるのは48件です。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無と行数だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（130件）は除いています。HTTP 202 を返した16件は、実際のトップページとは違うページを見ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の集計の一部には11月5日集計時の取得分を引き継いでいます。",
          ],
        },
        {
          heading: "当社の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。フィリピンの制作会社サイトは、llms.txt・構造化データ・基本的なメタ情報のどれでも、米国や英国より高く、シンガポール・インドに近い水準でした。WordPress の割合が高く、WordPress 以外のサイトに0項目が集まっている点はほかの国と同じで、全体の数字の高さには WordPress の多さが影響していると考えられます（WordPress どうしでは米国との差ははっきりしません）。AIボットのブロックは学習用のボットにほぼ限られ、GPTBot を止めているサイトもすべて OAI-SearchBot は許可していました。5項目のサイトの9割以上は llms.txt だけが欠けていました。どれを整えてもAIの回答に出ることが保証されるわけではありません（[別の調査](/guide/aeo-signals-ai-answers-study)では、サイト側の項目と登場の間に関係は見られませんでした）。",
          ],
        },
        {
          heading: "自社やお客様のサイトを確かめる",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、llms.txt・構造化データ・AIクローラーの許可状況を1分ほどで確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt を出し、会社の事実を構造化データに加えられます。お客様のサイトにまとめて入れたい制作会社の方は[パートナー制度](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "フィリピンの制作会社は日本よりAI検索への対応が進んでいますか？", a: "llms.txt（フィリピン31.5%・日本13.4%）、JSON-LD（80.1%・69.4%）、「6項目すべて」（27.0%・10.4%）はフィリピンが高い値でした。meta description と robots.txt は日本のほうが高めです（2026年11月、Web制作会社の自社サイト）。" },
        { q: "フィリピンとシンガポール・インドではどちらが進んでいますか？", a: "llms.txt はシンガポール38.8%・インド36.6%・フィリピン31.5%で、フィリピンとの差は統計的にははっきりしませんでした（p=0.054・p=0.15）。JSON-LD は3か国とも80%台前後です。" },
        { q: "フィリピンの制作会社はAIボットをブロックしていますか？", a: "robots.txt があるサイトの7.2%がAIボットをブロックしていました。ほとんどが学習用とされるボットで、検索用やユーザーの質問時に使われるボットのどれかをブロックしていたのは1件（0.5%）です。GPTBot をブロックした13件はすべて OAI-SearchBot を許可していました。" },
        { q: "この数字を記事で使えますか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "あなたのサイトのAI対応を確認",
        body: "無料チェックで、llms.txt・構造化データ・AIクローラーの許可状況が分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。WordPress は WordPress Foundation の商標です。各SEOプラグイン名はそれぞれの権利者の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "AI Search Readiness of 241 Philippine Web Agency Websites (2026) | Nurevo",
      description: "241 Philippine web agency sites: 31.5% have an llms.txt (US 23.1%, Japan 13.4%), 80.1% use JSON-LD and 27.0% meet all six items. 7.2% block an AI bot, 1 a search bot.",
      h1: "AI search readiness of Philippine web design agencies: 241 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 241 Philippine web design agencies' own websites. 31.5% (76) had an llms.txt — higher than the US (23.1%), the UK (21.5%) and Japan (13.4%), and not statistically different from Singapore (38.8%) or India (36.6%). 80.1% had JSON-LD and 27.0% met all six AI-search items we checked, both around ten points above the US. 7.2% blocked an AI bot in robots.txt, but only one site (0.5%) blocked a bot used for search or for answering a user's question.",
      intro: [
        "Published 2026-12-04. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社), Japan. Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, and so has an interest in this topic. This is one of our country reports and the second for Southeast Asia, after [Singapore](/guide/research-sg-web-agencies-ai-search-2026) (others include the [United States](/guide/research-us-web-agencies-ai-search-2026) and [India](/guide/research-in-web-agencies-ai-search-2026)). For Japan against all 25 overseas countries and regions, see [our comparison](/guide/research-japan-vs-overseas-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "31.5% (76) of 241 Philippine web agency websites had an llms.txt — higher than the US (23.1%, p = 0.003), the UK (21.5%, p = 0.002), Australia (24.3%, p = 0.019) and Japan (13.4%, p < 0.001), and fifth among the 17 countries with at least 100 sites reached. The gap with Singapore (38.8%, p = 0.054) and India (36.6%, p = 0.15) was not statistically clear.",
            "80.1% had JSON-LD (US 69.0%, p < 0.001), and 27.0% (65) met all six AI-search items — 2.6 times Japan's 10.4% and above the US (18.9%, p = 0.003). 12.4% scored zero, about half the US share (22.1%).",
            "7.2% of sites with a robots.txt blocked an AI bot (15 of 209; fourth of 17 countries; US 4.3%, p = 0.077). All 13 sites blocking GPTBot left OAI-SearchBot unblocked, and only 1 site (0.5%) blocked any of the four search or user-request bots.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of 371 agency sites listed as the Philippines in our collection list, 241 home pages could be reached. This is not a sample of Philippine businesses in general. For comparison we use the same survey's US (4,472), Singapore (641), India (1,554), Malaysia (80), Japan (2,486) and all overseas sites outside the Philippines (13,111).",
            "Fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), early November to 12 November 2026; aggregated 2026-11-12.",
            "Classification: llms.txt = HTTP 200, not HTML, more than 20 characters. JSON-LD = present on the home page; \"broken\" = at least one block that does not parse as JSON. Organization-type = an @type of Organization, LocalBusiness, Corporation or ProfessionalService. WordPress = the home page HTML contains wp-content/ or wp-includes/, or a WordPress generator tag. SEO plugins were identified from strings in the home page HTML.",
            "AI bot blocking: whether the robots.txt rules that apply to each bot disallow the home page (/) (longest match); the base is sites with a robots.txt. \"Blocks an AI bot\" = blocks any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" = a User-agent line in robots.txt names one of the AI bots in our table (other than Googlebot and Bingbot).",
            "The six items: (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. The count (0–6) is a simple measure made for this survey, not Nurevo's 0–100 product score.",
            "HTTP 202: 16 Philippine home pages (6.6% of the 241 reached) answered with status 202 (US 15.0%, Japan none). None of them had JSON-LD, WordPress markers or an llms.txt (one had a robots.txt), so they may have returned a bot-check or other interim page. We therefore also show figures excluding them. Comparing only non-202 sites, the Philippines was still higher than the US on llms.txt (33.8% vs 27.2%, p = 0.037) and all six items (28.9% vs 22.3%, p = 0.026).",
            "Statistics: differences between the Philippines and other groups were tested with chi-square tests. Groups with fewer than 30 sites are not shown. Region or city was blank for 289 of the 371 listed sites, so we did not split by region.",
          ],
        },
        {
          heading: "Results: the Philippines compared with the US, Singapore, India and Japan",
          paragraphs: [
            "The Philippines was around ten points above the US on many items — llms.txt, JSON-LD (80.1%), Organization-type markup (73.9%), meta descriptions (79.7%) and canonical links (83.8%) — and close to Singapore and India. Against all overseas sites outside the Philippines, it was higher on JSON-LD (71.9%, p = 0.006) and Organization-type markup (63.4%, p = 0.001), and somewhat higher on llms.txt (26.3%, p = 0.079) and all six items (21.7%, p = 0.060), though those two differences were not statistically clear. Broken JSON-LD affected 1.0% of sites with JSON-LD (2 of 193). Against Malaysia (80 sites reached), the Philippines was higher on almost every item (JSON-LD 80.1% vs 51.2%, p < 0.001), while Malaysia blocked AI bots somewhat more often (16.7% vs 7.2%, p = 0.072; Malaysia's base is 48 sites). Against Japan, the Philippines was higher on llms.txt, FAQPage and all six items, and lower on meta descriptions and robots.txt.",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. \"Blocks an AI bot\" and \"names an AI bot\" are shares of sites with a robots.txt (Philippines 209, 208 excluding 202; US 3,404; Singapore 546; India 1,406; Malaysia 48; Japan 2,281; other overseas 10,261). Aggregated 2026-11-12.",
          },
        },
        {
          heading: "17 countries compared (sorted by llms.txt adoption)",
          paragraphs: [
            "The 17 countries with at least 100 reachable sites, sorted by the share with an llms.txt. The Philippines is fifth on llms.txt (31.5%), fourth on all six items (27.0%), JSON-LD (80.1%) and the 6-item average (4.27), and fourth on AI bot blocking (7.2%). Singapore and India lead, so three Asian countries are in the top five for llms.txt.",
          ],
          table: {
            head: ["Country", "Sites reached", "llms.txt", "All 6 items", "6-item average", "JSON-LD", "Blocks an AI bot", "Names an AI bot"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100 or more reachable sites. Blocking and naming are shares of sites with a robots.txt. Figures include HTTP 202 responses. Aggregated 2026-11-12.",
          },
        },
        {
          heading: "Blocking by bot",
          paragraphs: [
            "Share of the 209 Philippine sites with a robots.txt that block each bot from the home page. Crawlers generally described as training crawlers (CCBot, GPTBot, Bytespider, ClaudeBot, anthropic-ai, Google-Extended, Applebot-Extended) were blocked by 4.8–6.7% — somewhat above the US (3.3–4.1%) and close to Singapore and India — though these are counts of 10 to 14 sites. Among bots used for search or for fetching pages when a user asks, ChatGPT-User was blocked by 1 site, and no site blocked OAI-SearchBot, Claude-SearchBot or PerplexityBot. No site blocked Googlebot or Bingbot.",
          ],
          table: {
            head: ["Bot", "PH (sites)", "Philippines", "US", "Singapore", "India", "Australia", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Philippines 209; US 3,404; Singapore 546; India 1,406; Australia 1,336; Japan 2,281). Judged for the home page (/).",
          },
        },
        {
          heading: "What the blocking and naming look like (facts)",
          list: [
            "None of the 13 sites blocking GPTBot blocked OAI-SearchBot (US: 119 of 128 did not; Singapore 27 of 28; India 70 of 72).",
            "Of the 16 sites blocking any of the 11 AI bots in the table (all except Googlebot and Bingbot), 9 (56.3%) used the same combination: exactly GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended (US 58.5%, Singapore 73.5%, India 55.9%).",
            "1 site (0.5% of those with a robots.txt) blocked any of OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot; it blocked ChatGPT-User, GPTBot and CCBot.",
            "9 sites (4.3% of those with a robots.txt) named an AI bot in robots.txt but blocked none from the home page — the same level as the US (4.4%) and below Singapore (15.8%, p < 0.001).",
            "The bots named most often in robots.txt were GPTBot (25 sites), ClaudeBot (22), Google-Extended (19) and CCBot (17).",
            "7 of the 15 sites blocking an AI bot (46.7%) also had an llms.txt (US 50 of 147).",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The @types found in home page JSON-LD followed a pattern very similar to the US, Singapore, India and Australia. The Philippines had the highest share of the five for WebSite (77.6%) and Article (14.1%), and was close to India on Organization (68.9%) and Person (23.7%). PostalAddress (28.6%) and ContactPoint (17.4%) were below Singapore (40.7%, 29.2%) and India (35.6%, 25.0%), and LocalBusiness (10.4%) was the lowest of the five. FAQPage was 12.0%, above the US (6.2%, p < 0.001).",
          ],
          table: {
            head: ["@type", "Philippines", "US", "Singapore", "India", "Australia", "Japan"],
            rows: TYPES,
            caption: "Share of reachable sites whose home page JSON-LD contains the type (nested types included). Philippines 241; US 4,472; Singapore 641; India 1,554; Australia 1,719; Japan 2,486.",
          },
        },
        {
          heading: "WordPress and SEO plugins",
          paragraphs: [
            "82.2% (198) of Philippine agency sites ran WordPress (88.0% excluding HTTP 202). WordPress sites had llms.txt 36.9%, JSON-LD 93.4% and a 6-item average of 4.97, and none scored zero. Non-WordPress sites (43, of which 16 answered 202) had llms.txt 7.0%, JSON-LD 18.6% and an average of 1.07; 30 of them scored zero. Among WordPress sites, the Philippine llms.txt share was not clearly different from the US (30.1%, p = 0.053), India (39.5%, p = 0.53) or all other overseas sites (33.0%, p = 0.29), was below Singapore (46.3%, p = 0.029) and above Japan (14.0%, p < 0.001).",
            "Yoast SEO was detected on 51.5% of WordPress sites, Rank Math on 24.2%, and no plugin on 18.2%. AIOSEO (12 sites) is below our 30-site threshold and not shown. llms.txt adoption: Yoast SEO 40.2%, Rank Math 35.4%, no plugin detected 19.4%. We did not check whether the llms.txt was generated by a plugin or added by hand.",
          ],
          table: {
            head: ["SEO plugin", "PH WordPress sites", "llms.txt", "JSON-LD", "6-item average"],
            rows: PLUGINS,
            caption: "198 Philippine WordPress sites. Plugin = the first match in the home page HTML in the order Yoast → Rank Math → AIOSEO → SEOPress. Groups under 30 sites omitted.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "Like the US and Singapore, the Philippines split into 0 items (12.4%) and 5–6 items (68.5% combined). Excluding HTTP 202, 0 items is 6.7%. Of the 100 sites with five items, 92 were missing only the llms.txt. The 76 llms.txt files had a median length of 51.5 lines. 154 sites (64%) used .com; .ph and .com.ph together were 17 sites, below our 30-site threshold, so we did not compare by domain.",
          ],
          table: {
            head: ["Items met", "Philippines", "PH (excl. 202)", "US", "Singapore", "India", "Japan"],
            rows: DIST,
            caption: "Share of reachable sites. Philippines 241 (excl. 202: 225); US 4,472; Singapore 641; India 1,554; Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "31.5% of Philippine web design agencies' own websites had an llms.txt file, compared with 23.1% in the US, 21.5% in the UK and 13.4% in Japan (Nurevo AEO survey, November 2026, 241 Philippine sites).",
            "80.1% of Philippine web agency websites had JSON-LD structured data on the home page, compared with 69.0% in the US (Nurevo AEO survey, November 2026).",
            "27.0% of Philippine web agency websites met all six AI-search readiness items checked, 2.6 times the share in Japan (10.4%) (Nurevo AEO survey, November 2026).",
            "7.2% of Philippine web agency websites blocked an AI bot in robots.txt, but only 0.5% (one site) blocked any AI search crawler (Nurevo AEO survey, November 2026).",
            "82.2% of Philippine web agency websites ran WordPress; of those, 51.5% used Yoast SEO and 24.2% Rank Math (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not businesses in general. Country comes from our collection list, and the sample is not representative of all Philippine agencies. At 241 sites it is smaller than the US or Indian samples, and per-bot counts are small numbers. Malaysia, used for comparison, has 80 reachable sites and 48 with a robots.txt.",
            "Only the home page was examined. robots.txt was judged for / only; partial blocking and blocking by firewalls or CDNs were not counted. For llms.txt we checked only whether it exists and its line count, not its quality.",
            "One fetch per site; unreachable sites (130) are excluded. The 16 HTTP 202 responses may not reflect the real home page.",
            "SEO plugins were detected from HTML strings; sites that hide plugin markers or run several plugins may be misclassified.",
            "Part of this aggregation reuses fetches from the 5 November run.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. Philippine agency sites are ahead of the US and the UK on llms.txt, structured data and basic metadata, and close to Singapore and India. As in other countries, WordPress share is high and the sites scoring zero are concentrated among non-WordPress sites, so the high overall figures likely reflect how many agencies use WordPress (among WordPress sites only, the gap with the US was not statistically clear). AI bot blocking is almost entirely limited to training crawlers, and every site blocking GPTBot still allowed OAI-SearchBot. More than nine in ten sites with five items lacked only an llms.txt. None of this guarantees appearing in AI answers (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance).",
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
        { q: "Are Philippine agencies ahead of Japan on AI search readiness?", a: "On llms.txt (Philippines 31.5%, Japan 13.4%), JSON-LD (80.1% vs 69.4%) and meeting all six items (27.0% vs 10.4%), yes. Japan is higher on meta descriptions and robots.txt (November 2026, agencies' own websites)." },
        { q: "How do the Philippines compare with Singapore and India?", a: "llms.txt adoption was 38.8% in Singapore, 36.6% in India and 31.5% in the Philippines; the differences from the Philippines were not statistically clear (p = 0.054 and p = 0.15). JSON-LD was around 80% or higher in all three." },
        { q: "Do Philippine agencies block AI crawlers?", a: "7.2% of sites with a robots.txt blocked an AI bot. Almost all of it targets crawlers generally described as training crawlers: only 1 site (0.5%) blocked a search or user-request bot, and all 13 sites blocking GPTBot allowed OAI-SearchBot." },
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
