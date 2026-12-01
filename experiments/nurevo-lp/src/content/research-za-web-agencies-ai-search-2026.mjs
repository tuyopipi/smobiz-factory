// Content page: research report (country report: South Africa). AI search
// readiness of South African web design agencies' own websites, compared with
// the US, the UK, Australia, New Zealand, Japan and other overseas agencies.
// November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the South Africa totals
// match summary.byCountry.ZA: 389 reached, llms.txt 29.3%, JSON-LD 74.6%,
// WordPress 75.6%, AI bot blocked 7.5%, mentions an AI bot 16.4%, all six 24.4%).
// Country = the "co" field of our collection list (ZA; 666 listed). Do not add a
// figure that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// "Excluding HTTP 202" = drops the 16 ZA home pages answered with status 202
// (none had JSON-LD, WordPress markers, a robots.txt or an llms.txt).
// "Other overseas" = all non-Japan sites except South Africa (12,963 reached).
// Groups under 30 sites are not shown (AIOSEO 22 and SEOPress 2 ZA WordPress
// sites; .za other than .co.za 2 sites). Regions: 534 of 666 blank, not split.
// Chi-square (2x2), ZA vs Japan: llms.txt, all 6, blocking, mentions, FAQPage p<0.001.
// ZA vs US: llms.txt p=0.007, all 6 p=0.010, blocking p=0.015, mentions p<0.001, FAQPage p=0.015.
// ZA vs UK: llms.txt p=0.003, all 6 p=0.007, blocking p=0.10, mentions p=0.002.
// ZA vs AU: llms.txt p=0.048, all 6 p=0.13, blocking p=0.064, mentions p=0.007.
// ZA vs NZ: llms.txt p=0.25, all 6 p=0.26, blocking p=0.48, mentions p=0.026.
// ZA vs India: llms.txt p=0.008 (India higher), mentions p=0.60.
// ZA vs other overseas: llms.txt p=0.20, all 6 p=0.23, blocking p=0.068, mentions p=0.014.
// Named an AI bot but blocked none: ZA 27/305 vs US 149/3,404 p<0.001, AU p=0.08, other overseas p=0.09.
// ZA WordPress llms.txt 37.4% vs US WP 30.1% p=0.011, AU WP 30.7% p=0.031,
// UK WP 28.1% p=0.005, NZ WP p=0.17, other overseas WP 33.0% p=0.13, Japan WP p<0.001.
// .co.za (145) vs .com (152): llms.txt p=0.16, all 6 p=0.09; WordPress only p=0.17.

// [ja label, en label, ZA, ZA excl. 202, US, UK, AU, Japan, other overseas (excl. ZA)]
const COMPARE = [
  ["到達件数", "Sites reached", "389", "373", "4,472", "942", "1,719", "2,486", "12,963"],
  ["WordPress", "WordPress", "75.6%", "78.8%", "74.5%", "73.4%", "76.0%", "92.3%", "75.5%"],
  ["llms.txt", "llms.txt", "29.3%", "30.6%", "23.1%", "21.5%", "24.3%", "13.4%", "26.3%"],
  ["llms-full.txt", "llms-full.txt", "2.3%", "2.4%", "1.5%", "1.3%", "1.6%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "74.6%", "77.7%", "69.0%", "68.8%", "71.3%", "69.4%", "71.9%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "1.0%", "1.0%", "1.6%", "2.0%", "2.1%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "66.8%", "69.7%", "59.4%", "59.6%", "62.2%", "58.9%", "63.5%"],
  ["FAQPage", "FAQPage", "9.5%", "9.9%", "6.2%", "8.0%", "10.3%", "3.9%", "9.3%"],
  ["meta description", "Meta description", "73.0%", "76.1%", "68.0%", "69.3%", "70.2%", "90.7%", "71.4%"],
  ["Open Graph", "Open Graph", "74.0%", "77.2%", "69.1%", "69.1%", "72.4%", "81.3%", "72.4%"],
  ["canonical", "Canonical link", "77.9%", "81.2%", "74.3%", "72.7%", "75.9%", "84.6%", "76.3%"],
  ["robots.txt", "robots.txt", "78.4%", "81.8%", "76.1%", "74.2%", "77.7%", "91.8%", "78.4%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "7.5%", "7.5%", "4.3%", "4.7%", "4.7%", "1.3%", "5.0%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "16.4%", "16.4%", "8.8%", "9.3%", "10.7%", "2.5%", "11.6%"],
  ["6項目の平均", "6-item average", "3.90", "4.07", "3.65", "3.61", "3.77", "4.05", "3.82"],
  ["5項目以上", "5+ items", "57.8%", "60.3%", "54.6%", "55.1%", "56.7%", "52.2%", "58.2%"],
  ["6項目すべて", "All 6 items", "24.4%", "25.5%", "18.9%", "17.7%", "20.8%", "10.4%", "21.7%"],
];

// [ja country, en country, reached, llms.txt, all 6, 6-item avg, JSON-LD, blocks an AI bot, names an AI bot]
// Countries with 100+ reached sites, sorted by "blocks an AI bot".
const COUNTRIES = [
  ["イタリア", "Italy", "110", "20.0%", "17.3%", "2.70", "49.1%", "9.5%", "14.3%"],
  ["オランダ", "Netherlands", "127", "23.6%", "18.9%", "3.66", "74.0%", "7.6%", "12.0%"],
  ["南アフリカ", "South Africa", "389", "29.3%", "24.4%", "3.90", "74.6%", "7.5%", "16.4%"],
  ["フィリピン", "Philippines", "241", "31.5%", "27.0%", "4.27", "80.1%", "7.2%", "12.0%"],
  ["ニュージーランド", "New Zealand", "417", "25.4%", "20.9%", "3.80", "70.3%", "5.8%", "10.1%"],
  ["インド", "India", "1,554", "36.6%", "29.9%", "4.53", "84.4%", "5.8%", "15.0%"],
  ["シンガポール", "Singapore", "641", "38.8%", "32.4%", "4.36", "80.8%", "5.7%", "22.0%"],
  ["スペイン", "Spain", "248", "31.9%", "27.4%", "3.67", "69.0%", "5.6%", "14.0%"],
  ["ブラジル", "Brazil", "261", "34.1%", "25.3%", "4.11", "74.7%", "5.5%", "13.4%"],
  ["オーストラリア", "Australia", "1,719", "24.3%", "20.8%", "3.77", "71.3%", "4.7%", "10.7%"],
  ["英国", "United Kingdom", "942", "21.5%", "17.7%", "3.61", "68.8%", "4.7%", "9.3%"],
  ["米国", "United States", "4,472", "23.1%", "18.9%", "3.65", "69.0%", "4.3%", "8.8%"],
  ["メキシコ", "Mexico", "116", "20.7%", "18.1%", "3.06", "55.2%", "4.1%", "13.5%"],
  ["カナダ", "Canada", "908", "22.9%", "18.9%", "3.58", "68.1%", "3.5%", "9.8%"],
  ["アイルランド", "Ireland", "266", "19.5%", "17.3%", "3.28", "62.8%", "3.3%", "9.8%"],
  ["フランス", "France", "405", "26.4%", "24.0%", "4.71", "90.1%", "1.9%", "7.4%"],
  ["日本", "Japan", "2,486", "13.4%", "10.4%", "4.05", "69.4%", "1.3%", "2.5%"],
];

// [bot, ZA blocked, ZA %, US %, UK %, AU %, NZ %, Japan %]  base = sites with robots.txt (ZA 305 / US 3,404 / UK 699 / AU 1,336 / NZ 327 / Japan 2,281)
const BOTS = [
  ["GPTBot", "22", "7.2%", "3.8%", "4.0%", "4.2%", "4.6%", "1.2%"],
  ["CCBot", "22", "7.2%", "4.1%", "4.6%", "4.3%", "5.8%", "1.1%"],
  ["ClaudeBot", "21", "6.9%", "3.5%", "4.1%", "3.8%", "4.9%", "1.0%"],
  ["Bytespider", "21", "6.9%", "4.1%", "4.7%", "4.2%", "5.5%", "1.1%"],
  ["Applebot-Extended", "20", "6.6%", "3.3%", "3.9%", "3.6%", "4.6%", "1.0%"],
  ["anthropic-ai", "19", "6.2%", "3.4%", "4.3%", "3.4%", "4.6%", "1.0%"],
  ["Google-Extended", "19", "6.2%", "3.6%", "4.1%", "3.8%", "4.9%", "1.1%"],
  ["ChatGPT-User", "2", "0.7%", "0.4%", "0.0%", "0.3%", "0.6%", "0.1%"],
  ["PerplexityBot", "2", "0.7%", "0.3%", "0.0%", "0.1%", "0.6%", "0.1%"],
  ["OAI-SearchBot", "1", "0.3%", "0.3%", "0.1%", "0.1%", "0.6%", "0.0%"],
  ["Claude-SearchBot", "1", "0.3%", "0.3%", "0.0%", "0.1%", "0.3%", "0.0%"],
  ["Bingbot", "1", "0.3%", "0.1%", "0.0%", "0.0%", "0.3%", "0.0%"],
  ["Googlebot", "0", "0.0%", "0.1%", "0.0%", "0.1%", "0.3%", "0.0%"],
];

// [type, ZA, US, UK, AU, NZ, Japan]  share of reachable sites whose home page JSON-LD contains the @type
const TYPES = [
  ["WebSite", "71.0%", "65.7%", "66.2%", "68.4%", "67.4%", "63.0%"],
  ["WebPage", "62.7%", "59.3%", "60.4%", "61.9%", "60.2%", "34.4%"],
  ["Organization", "61.7%", "55.4%", "56.1%", "58.8%", "59.7%", "54.4%"],
  ["SearchAction", "58.9%", "56.8%", "60.8%", "59.7%", "58.0%", "28.9%"],
  ["ImageObject", "58.6%", "54.5%", "55.0%", "57.4%", "55.4%", "38.3%"],
  ["BreadcrumbList", "42.4%", "44.5%", "44.3%", "43.5%", "41.2%", "43.4%"],
  ["PostalAddress", "27.0%", "24.3%", "26.6%", "28.7%", "24.9%", "16.4%"],
  ["Person", "21.3%", "15.6%", "16.7%", "16.9%", "16.1%", "10.2%"],
  ["ContactPoint", "16.5%", "12.5%", "12.5%", "14.7%", "13.2%", "6.5%"],
  ["Article", "11.8%", "8.0%", "9.9%", "9.7%", "8.9%", "2.5%"],
  ["LocalBusiness", "11.3%", "12.2%", "10.5%", "14.2%", "10.6%", "5.4%"],
  ["ProfessionalService", "11.3%", "10.1%", "12.1%", "13.6%", "13.2%", "5.6%"],
  ["FAQPage", "9.5%", "6.2%", "8.0%", "10.3%", "7.4%", "3.9%"],
];

// [plugin, ZA WordPress sites (share), llms.txt count (share), JSON-LD, 6-item average]
const PLUGINS = [
  ["Yoast SEO", "154 (52.4%)", "58 (37.7%)", "98.1%", "5.01"],
  ["Rank Math", "67 (22.8%)", "28 (41.8%)", "100.0%", "5.19"],
  ["検出なし / none detected", "49 (16.7%)", "11 (22.4%)", "67.3%", "3.90"],
];

// [domain, sites, WordPress, llms.txt, all 6, 6-item average, HTTP 202]
const DOMAINS = [
  [".co.za", "145", "73.8%", "24.8% (36)", "19.3% (28)", "3.74", "3"],
  [".com", "152", "77.6%", "32.9% (50)", "28.3% (43)", "3.97", "9"],
];

// [score, ZA, ZA excl. 202, US, UK, AU, Japan]
const DIST = [
  ["0", "18.5%", "15.0%", "22.1%", "23.6%", "20.7%", "1.6%"],
  ["1", "2.3%", "2.4%", "2.5%", "1.9%", "2.5%", "4.8%"],
  ["2", "4.1%", "4.3%", "4.3%", "4.2%", "3.8%", "10.7%"],
  ["3", "2.6%", "2.7%", "3.6%", "3.1%", "3.0%", "15.4%"],
  ["4", "14.7%", "15.3%", "12.8%", "12.1%", "13.4%", "15.3%"],
  ["5", "33.4%", "34.9%", "35.7%", "37.4%", "35.9%", "41.8%"],
  ["6", "24.4%", "25.5%", "18.9%", "17.7%", "20.8%", "10.4%"],
];

const HEAD_JA = ["項目", "南アフリカ", "南ア（202を除く）", "米国", "英国", "オーストラリア", "日本", "南ア以外の海外"];
const HEAD_EN = ["Item", "South Africa", "SA (excl. 202)", "US", "UK", "Australia", "Japan", "Other overseas"];

export default {
  slug: "research-za-web-agencies-ai-search-2026",
  targetQueries: [
    "南アフリカ Web制作会社 AI検索 対応状況 調査",
    "南アフリカ llms.txt 導入率",
    "South Africa web design agencies AI search readiness survey",
    "llms.txt adoption South Africa 2026",
    "South African websites blocking AI crawlers robots.txt GPTBot",
  ],
  related: ["research-japan-vs-overseas-2026", "research-us-web-agencies-ai-search-2026", "research-uk-web-agencies-ai-search-2026", "research-nz-web-agencies-ai-search-2026", "llms-txt"],
  locales: {
    ja: {
      title: "南アフリカのWeb制作会社389社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "南アフリカのWeb制作会社の自社サイト389件を調査。llms.txt は29.3%（日本13.4%）。AIボットに言及16.4%・ブロック7.5%と米国より多いが、検索用ボットのブロックは0.7%。",
      h1: "南アフリカのWeb制作会社の自社サイト389件に見るAI検索への対応（2026年11月）",
      lead: "南アフリカのWeb制作会社の自社サイト389件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは29.3%（114件）で、米国（23.1%）・英国（21.5%）・オーストラリア（24.3%）・日本（13.4%）より高い値でした。robots.txt でAIボットの名前を挙げていたサイトは16.4%、AIボットをブロックしていたサイトは7.5%で、どちらも米国（8.8%・4.3%）の1.7〜1.9倍です。ただし、ブロックのほとんどは学習用とされるボットに限られ、検索用やユーザーの質問に答えるときに使われるボットをブロックしていたのは2件（0.7%）でした。",
      intro: [
        "公開：2026年12月1日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの11本目で、アフリカの国は初めてです（これまでに[米国](/guide/research-us-web-agencies-ai-search-2026)・[英国](/guide/research-uk-web-agencies-ai-search-2026)・[ニュージーランド](/guide/research-nz-web-agencies-ai-search-2026)など）。日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "南アフリカのWeb制作会社の自社サイト389件のうち、llms.txt があったのは29.3%（114件）。米国（23.1%、p=0.007）・英国（21.5%、p=0.003）・オーストラリア（24.3%、p=0.048）・日本（13.4%、p<0.001）より高く、到達100件以上の17か国では6番目でした。",
            "robots.txt でAIボットの名前を挙げていたのは16.4%（17か国でシンガポールに次ぐ2位）、AIボットをブロックしていたのは7.5%（同3位、米国4.3%・p=0.015）。一方、GPTBot をブロックしていた22件のうち21件は OAI-SearchBot をブロックしておらず、検索用・質問時用の4つのボットのどれかをブロックしていたのは2件（0.7%）でした。",
            "AI検索に関わる6項目をすべて満たすサイトは24.4%（95件）で、日本（10.4%）の2.3倍、米国（18.9%）より高めでした（p=0.010）。WordPress のサイトどうしでも、llms.txt は37.4%で米国（30.1%、p=0.011）・英国（28.1%、p=0.005）より高い値です。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国が南アフリカとなっている制作会社サイト666件のうち、トップページに到達できた389件です。一般企業のサイト全体ではありません。比較には同じ調査の米国（4,472件）・英国（942件）・オーストラリア（1,719件）・ニュージーランド（417件）・日本（2,486件）・南アフリカ以外の海外（12,963件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はトップページのHTMLに wp-content/・wp-includes/、または generator の WordPress 表記があるもの。SEOプラグインはトップページのHTMLの文字列で判定しました。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの、「AIボットに言及」は robots.txt の User-agent 行に表のAIボット（Googlebot・Bingbot 以外）の名前があるものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な数で、Nurevo の0〜100点のスコアとは別物です。",
            "HTTP 202：南アフリカでは16件（到達した389件の4.1%）のトップページがステータス202を返しました（米国15.0%・英国14.9%・オーストラリア14.5%・日本0件）。これらには JSON-LD も WordPress の痕跡も robots.txt も llms.txt もなく、ボット確認などの別のページが返った可能性があります。そのため、202を除いた値も並べています。",
            "統計：南アフリカと他の地域の差はカイ二乗検定で確かめました。30件未満の区分は載せていません。地域（州・都市）は666件中534件が空欄のため分けていません。",
          ],
        },
        {
          heading: "結果：南アフリカと米国・英国・オーストラリア・日本の比較",
          paragraphs: [
            "南アフリカは、llms.txt・JSON-LD（74.6%）・Organization系の型（66.8%）・meta description・canonical など多くの項目で、米国・英国・オーストラリアより数ポイント高い値でした。llms.txt と「6項目すべて」は米国・英国より高く、南アフリカ以外の海外全体（26.3%・21.7%）とは差が見られませんでした（p=0.20・p=0.23）。目立つのは robots.txt の項目で、AIボットに言及しているサイト（16.4%）は南アフリカ以外の海外（11.6%）より多く（p=0.014）、AIボットのブロック（7.5%）も多めでした（5.0%、p=0.068）。JSON-LD が壊れていたのは JSON-LD があるサイトの1.0%で、比べた地域の中ではいちばん低い値です。日本と比べると、llms.txt・FAQPage・「6項目すべて」が高く、meta description・Open Graph・canonical・robots.txt は低めです。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（南アフリカ305件〔202を除いても305件〕・米国3,404件・英国699件・オーストラリア1,336件・日本2,281件・南アフリカ以外の海外10,165件）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の比較（AIボットのブロック率の順）",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国を、AIボットのブロック率の高い順に並べました。南アフリカのブロック率7.5%はイタリア（9.5%）・オランダ（7.6%）に次ぐ3番目、AIボットへの言及16.4%はシンガポール（22.0%）に次ぐ2番目です。llms.txt（29.3%）・「6項目すべて」（24.4%）・JSON-LD（74.6%）はどれも6番目でした。ブロック率の分母は robots.txt があるサイトで、イタリア63件・オランダ92件など件数の小さい国があります。",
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
            "南アフリカで robots.txt があるサイト305件について、ボットごとにトップページをブロックしている割合です。学習用とされるボット（GPTBot・CCBot・ClaudeBot・Bytespider・Applebot-Extended・anthropic-ai・Google-Extended）は6.2〜7.2%で、米国・英国・オーストラリアの1.4〜2.0倍、日本の6倍前後でした。ただし件数は19〜22件です。検索用やユーザーの質問に答えるときに使われるボットは、ChatGPT-User・PerplexityBot が各2件、OAI-SearchBot・Claude-SearchBot が各1件でした。Googlebot をブロックしていたサイトはなく、Bingbot は1件でした。",
          ],
          table: {
            head: ["ボット", "南ア（件数）", "南アフリカ", "米国", "英国", "オーストラリア", "ニュージーランド", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（南アフリカ305件・米国3,404件・英国699件・オーストラリア1,336件・ニュージーランド327件・日本2,281件）。トップページ（/）に対する判定。",
          },
        },
        {
          heading: "ブロックと言及の中身（事実）",
          list: [
            "GPTBot をブロックしていた22件のうち21件（95.5%）は、OAI-SearchBot をブロックしていませんでした（米国128件中119件、オーストラリア56件中55件、英国28件中28件）。",
            "11種のAIボット（表の Googlebot・Bingbot 以外）のどれかをブロックしていた24件のうち16件（66.7%）は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つをまとめてブロックする同じ組み合わせでした（米国58.5%・オーストラリア64.6%・英国77.1%）。Bytespider だけは1件です。",
            "OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot のどれかをブロックしていたのは2件（robots.txt があるサイトの0.7%）で、そのうち1件は11種のAIボットすべてと Bingbot をブロックし、Googlebot は許可していました。",
            "robots.txt でAIボットの名前を挙げていながら、どれもトップページをブロックしていないサイトが27件ありました（robots.txt があるサイトの8.9%。米国4.4%・p<0.001、オーストラリア5.9%・p=0.08）。この27件のうち19件には llms.txt もありました。",
            "robots.txt で名前が挙がっていた回数が多いボットは GPTBot（46件）・ClaudeBot（42件）・Google-Extended（42件）・CCBot（39件）でした。",
            "AIボットをブロックしていた23件のうち5件（21.7%）には llms.txt もありました。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型の並びは、米国・英国・オーストラリア・ニュージーランドとよく似ていました。南アフリカは WebSite（71.0%）・Organization（61.7%）・Person（21.3%）・ContactPoint（16.5%）・Article（11.8%）が比べた5か国でいちばん高く、LocalBusiness（11.3%）はオーストラリア（14.2%）より低めです。日本との差が大きいのは WebPage（62.7%・34.4%）、SearchAction（58.9%・28.9%）、Person（21.3%・10.2%）などです。",
          ],
          table: {
            head: ["@type", "南アフリカ", "米国", "英国", "オーストラリア", "ニュージーランド", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。南アフリカ389件・米国4,472件・英国942件・オーストラリア1,719件・ニュージーランド417件・日本2,486件。",
          },
        },
        {
          heading: "WordPress とSEOプラグイン",
          paragraphs: [
            "南アフリカの制作会社サイトの75.6%（294件）が WordPress でした（202を除くと78.8%）。WordPress のサイトは llms.txt 37.4%、JSON-LD 93.5%、6項目の平均4.89 で、0項目のサイトはありませんでした。WordPress 以外（95件、うち16件が202）は llms.txt 4.2%、JSON-LD 15.8%、6項目の平均0.85 で、72件が0項目です。WordPress のサイトどうしの llms.txt は、米国（30.1%、p=0.011）・オーストラリア（30.7%、p=0.031）・英国（28.1%、p=0.005）より高く、ニュージーランド（31.8%、p=0.17）・南アフリカ以外の海外（33.0%、p=0.13）とは差が見られませんでした。",
            "SEOプラグインは Yoast SEO が52.4%、Rank Math が22.8%、検出なしが16.7%でした。AIOSEO（22件）と SEOPress（2件）は30件未満のため表に載せていません。llms.txt があった割合は Rank Math 41.8%、Yoast SEO 37.7%、検出なし22.4% です。この調査では llms.txt をプラグインで作ったのか手で置いたのかは見ていません。",
          ],
          table: {
            head: ["SEOプラグイン", "南アの WordPress サイト", "llms.txt", "JSON-LD", "6項目の平均"],
            rows: PLUGINS,
            caption: "南アフリカの WordPress サイト294件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: "ドメイン別：.co.za と .com",
          paragraphs: [
            "到達できた389件のドメインは、.co.za が145件、.com が152件、そのほかが92件でした（.co.za 以外の .za は2件）。llms.txt は .co.za 24.8%・.com 32.9%、「6項目すべて」は19.3%・28.3%で、どちらも .com がやや高めでしたが、統計的な差ははっきりしません（p=0.16・p=0.09）。WordPress のサイトどうしでも llms.txt は31.8%（107件中）と41.5%（118件中）で、p=0.17 でした。",
          ],
          table: {
            head: ["ドメイン", "件数", "WordPress", "llms.txt", "6項目すべて", "6項目の平均", "HTTP 202"],
            rows: DOMAINS,
            caption: "南アフリカで到達できた389件のうち、ドメインが .co.za または .com のもの。括弧内は件数。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "南アフリカも、米国・英国・オーストラリアと同じく「0項目」（18.5%）と「5〜6項目」（合わせて57.8%）に分かれていました。202を除くと0項目は15.0%です。5項目のサイト130件のうち115件（88.5%）は、欠けていたのが llms.txt だけでした。llms.txt があった114件の行数の中央値は69行です。",
          ],
          table: {
            head: ["当てはまる項目数", "南アフリカ", "南ア（202を除く）", "米国", "英国", "オーストラリア", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。南アフリカ389件（202を除く373件）、米国4,472件、英国942件、オーストラリア1,719件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "南アフリカのWeb制作会社の自社サイトの29.3%に llms.txt があった（米国23.1%、英国21.5%、日本13.4%）（Nurevo AEO 調査、2026年11月、389件）。",
            "南アフリカのWeb制作会社の自社サイトの7.5%が robots.txt でAIボットをブロックしており、米国（4.3%）の約1.7倍だったが、検索用ボットのどれかをブロックしていたのは0.7%だった（Nurevo AEO 調査、2026年11月）。",
            "南アフリカのWeb制作会社の自社サイトの16.4%が robots.txt でAIボットの名前を挙げていた（米国8.8%、日本2.5%）（Nurevo AEO 調査、2026年11月）。",
            "南アフリカのWeb制作会社の自社サイトで、AI検索に関わる6項目をすべて満たしていたのは24.4%で、日本（10.4%）の2.3倍だった（Nurevo AEO 調査、2026年11月）。",
            "南アフリカのWeb制作会社の WordPress サイトの52.4%で Yoast SEO、22.8%で Rank Math が検出された（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、南アフリカの制作会社全体を代表する標本ではありません。389件は米国やオーストラリアより小さく、ボット別やドメイン別の件数は小さい数です。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無と行数だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（277件）は除いています。HTTP 202 を返した16件は、実際のトップページとは違うページを見ている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の集計の一部には11月5日集計時の取得分を引き継いでいます。",
          ],
        },
        {
          heading: "当社の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。南アフリカの制作会社サイトは、llms.txt や構造化データでは英語圏の他の国と同じか少し上の水準で、目立つのは robots.txt でAIボットを名指しするサイトの多さでした。名指ししてもブロックしないサイトが多く、その多くに llms.txt もあることから、AIボットへの扱いを明示的に決めている会社が比較的多いように見えますが、意図はこの調査では確かめていません。ブロックはほとんどが学習用のボットに限られていました。どのボットを止めるかは各社の判断ですが、AI検索に出たい場合は、検索用のボットまで止めていないかを確かめる価値があります。5項目のサイトの9割近くは llms.txt だけが欠けていました。どれを整えてもAIの回答に出ることが保証されるわけではありません（[別の調査](/guide/aeo-signals-ai-answers-study)では、サイト側の項目と登場の間に関係は見られませんでした）。",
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
        { q: "南アフリカの制作会社は日本よりAI検索への対応が進んでいますか？", a: "llms.txt（南アフリカ29.3%・日本13.4%）と「6項目すべて」（24.4%・10.4%）は南アフリカが高く、JSON-LD も74.6%と69.4%で南アフリカがやや高めでした。meta description・canonical・robots.txt は日本のほうが高めです（2026年11月、Web制作会社の自社サイト）。" },
        { q: "南アフリカの制作会社はAIボットをよくブロックしていますか？", a: "robots.txt があるサイトの7.5%がAIボットをブロックしており、米国（4.3%）より多めでした。ただしほとんどが学習用とされるボットで、検索用やユーザーの質問時に使われるボットのどれかをブロックしていたのは2件（0.7%）です。GPTBot をブロックした22件中21件は OAI-SearchBot を許可していました。" },
        { q: ".co.za と .com で違いはありますか？", a: "llms.txt は .co.za 24.8%・.com 32.9%で .com がやや高めでしたが、統計的な差ははっきりしませんでした（p=0.16）。" },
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
      title: "AI Search Readiness of 389 South African Web Agency Websites (2026) | Nurevo",
      description: "389 South African web agency sites: 29.3% have an llms.txt (Japan 13.4%); 16.4% name an AI bot in robots.txt and 7.5% block one, but only 0.7% block a search crawler.",
      h1: "AI search readiness of South African web design agencies: 389 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 389 South African web design agencies' own websites. 29.3% (114) had an llms.txt — higher than the US (23.1%), the UK (21.5%), Australia (24.3%) and Japan (13.4%). 16.4% named an AI bot in robots.txt and 7.5% blocked one, 1.9 and 1.7 times the US rates (8.8% and 4.3%). Almost all of that blocking was limited to crawlers generally described as training crawlers: only 2 sites (0.7%) blocked a bot used for search or for answering a user's question.",
      intro: [
        "Published 2026-12-01. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社), Japan. Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, and so has an interest in this topic. This is the eleventh of our country reports and the first for an African country (earlier ones include the [United States](/guide/research-us-web-agencies-ai-search-2026), the [United Kingdom](/guide/research-uk-web-agencies-ai-search-2026) and [New Zealand](/guide/research-nz-web-agencies-ai-search-2026)). For Japan against all 25 overseas countries and regions, see [our comparison](/guide/research-japan-vs-overseas-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "29.3% (114) of 389 South African web agency websites had an llms.txt — higher than the US (23.1%, p = 0.007), the UK (21.5%, p = 0.003), Australia (24.3%, p = 0.048) and Japan (13.4%, p < 0.001), and sixth among the 17 countries with at least 100 sites reached.",
            "16.4% named an AI bot in robots.txt (second of 17 countries, after Singapore) and 7.5% blocked one (third; US 4.3%, p = 0.015). Yet 21 of the 22 sites blocking GPTBot did not block OAI-SearchBot, and only 2 sites (0.7%) blocked any of the four search or user-request bots.",
            "24.4% (95) met all six AI-search items we checked — 2.3 times Japan's 10.4% and above the US (18.9%, p = 0.010). Among WordPress sites only, llms.txt adoption was 37.4%, above the US (30.1%, p = 0.011) and the UK (28.1%, p = 0.005).",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of 666 agency sites listed as South Africa in our collection list, 389 home pages could be reached. This is not a sample of South African businesses in general. For comparison we use the same survey's US (4,472), UK (942), Australia (1,719), New Zealand (417), Japan (2,486) and all overseas sites outside South Africa (12,963).",
            "Fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), early November to 12 November 2026; aggregated 2026-11-12.",
            "Classification: llms.txt = HTTP 200, not HTML, more than 20 characters. JSON-LD = present on the home page; \"broken\" = at least one block that does not parse as JSON. Organization-type = an @type of Organization, LocalBusiness, Corporation or ProfessionalService. WordPress = the home page HTML contains wp-content/ or wp-includes/, or a WordPress generator tag. SEO plugins were identified from strings in the home page HTML.",
            "AI bot blocking: whether the robots.txt rules that apply to each bot disallow the home page (/) (longest match); the base is sites with a robots.txt. \"Blocks an AI bot\" = blocks any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" = a User-agent line in robots.txt names one of the AI bots in our table (other than Googlebot and Bingbot).",
            "The six items: (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. The count (0–6) is a simple measure made for this survey, not Nurevo's 0–100 product score.",
            "HTTP 202: 16 South African home pages (4.1% of the 389 reached) answered with status 202 (US 15.0%, UK 14.9%, Australia 14.5%, Japan none). None of them had JSON-LD, WordPress markers, a robots.txt or an llms.txt, so they may have returned a bot-check or other interim page. We therefore also show figures excluding them.",
            "Statistics: differences between South Africa and other groups were tested with chi-square tests. Groups with fewer than 30 sites are not shown. Province or city was blank for 534 of the 666 listed sites, so we did not split by region.",
          ],
        },
        {
          heading: "Results: South Africa compared with the US, the UK, Australia and Japan",
          paragraphs: [
            "South Africa was a few points above the US, the UK and Australia on many items, including llms.txt, JSON-LD (74.6%), Organization-type markup (66.8%), meta descriptions and canonical links. On llms.txt and all six items it was above the US and the UK, and not statistically different from all overseas sites outside South Africa (26.3% and 21.7%; p = 0.20 and p = 0.23). What stands out is robots.txt: more South African sites named an AI bot (16.4% vs 11.6% for other overseas sites, p = 0.014), and somewhat more blocked one (7.5% vs 5.0%, p = 0.068). Broken JSON-LD affected 1.0% of sites with JSON-LD, the lowest of the groups compared. Against Japan, South Africa was higher on llms.txt, FAQPage and all six items, and lower on meta descriptions, Open Graph, canonical links and robots.txt.",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. \"Blocks an AI bot\" and \"names an AI bot\" are shares of sites with a robots.txt (South Africa 305, also 305 excluding 202; US 3,404; UK 699; Australia 1,336; Japan 2,281; other overseas 10,165). Aggregated 2026-11-12.",
          },
        },
        {
          heading: "17 countries compared (sorted by AI bot blocking)",
          paragraphs: [
            "The 17 countries with at least 100 reachable sites, sorted by the share blocking an AI bot. South Africa's 7.5% is third, after Italy (9.5%) and the Netherlands (7.6%); its 16.4% naming an AI bot is second, after Singapore (22.0%). On llms.txt (29.3%), all six items (24.4%) and JSON-LD (74.6%) it ranks sixth each time. The blocking base is sites with a robots.txt, which is small for some countries (Italy 63, the Netherlands 92).",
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
            "Share of the 305 South African sites with a robots.txt that block each bot from the home page. Crawlers generally described as training crawlers (GPTBot, CCBot, ClaudeBot, Bytespider, Applebot-Extended, anthropic-ai, Google-Extended) were blocked by 6.2–7.2% — 1.4 to 2.0 times the US, UK and Australian rates and roughly six times Japan — though these are counts of 19 to 22 sites. Among bots used for search or for fetching pages when a user asks, ChatGPT-User and PerplexityBot were each blocked by 2 sites and OAI-SearchBot and Claude-SearchBot by 1. No site blocked Googlebot; 1 blocked Bingbot.",
          ],
          table: {
            head: ["Bot", "SA (sites)", "South Africa", "US", "UK", "Australia", "New Zealand", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (South Africa 305; US 3,404; UK 699; Australia 1,336; New Zealand 327; Japan 2,281). Judged for the home page (/).",
          },
        },
        {
          heading: "What the blocking and naming look like (facts)",
          list: [
            "21 of the 22 sites blocking GPTBot (95.5%) did not block OAI-SearchBot (US 119 of 128, Australia 55 of 56, UK 28 of 28).",
            "Of the 24 sites blocking any of the 11 AI bots in the table (all except Googlebot and Bingbot), 16 (66.7%) used the same combination: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended, all seven together (US 58.5%, Australia 64.6%, UK 77.1%). One site blocked Bytespider alone.",
            "2 sites (0.7% of those with a robots.txt) blocked any of OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot. One of them blocked all 11 AI bots and Bingbot while allowing Googlebot.",
            "27 sites (8.9% of those with a robots.txt) named an AI bot in robots.txt but blocked none from the home page (US 4.4%, p < 0.001; Australia 5.9%, p = 0.08). 19 of those 27 also had an llms.txt.",
            "The bots named most often in robots.txt were GPTBot (46 sites), ClaudeBot (42), Google-Extended (42) and CCBot (39).",
            "5 of the 23 sites blocking an AI bot (21.7%) also had an llms.txt.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The @types found in home page JSON-LD followed a pattern very similar to the US, the UK, Australia and New Zealand. South Africa had the highest share of the five for WebSite (71.0%), Organization (61.7%), Person (21.3%), ContactPoint (16.5%) and Article (11.8%), while LocalBusiness (11.3%) was below Australia (14.2%). The largest gaps with Japan were WebPage (62.7% vs 34.4%), SearchAction (58.9% vs 28.9%) and Person (21.3% vs 10.2%).",
          ],
          table: {
            head: ["@type", "South Africa", "US", "UK", "Australia", "New Zealand", "Japan"],
            rows: TYPES,
            caption: "Share of reachable sites whose home page JSON-LD contains the type (nested types included). South Africa 389; US 4,472; UK 942; Australia 1,719; New Zealand 417; Japan 2,486.",
          },
        },
        {
          heading: "WordPress and SEO plugins",
          paragraphs: [
            "75.6% (294) of South African agency sites ran WordPress (78.8% excluding HTTP 202). WordPress sites had llms.txt 37.4%, JSON-LD 93.5% and a 6-item average of 4.89, and none scored zero. Non-WordPress sites (95, of which 16 answered 202) had llms.txt 4.2%, JSON-LD 15.8% and an average of 0.85; 72 of them scored zero. Among WordPress sites, South Africa's llms.txt share was above the US (30.1%, p = 0.011), Australia (30.7%, p = 0.031) and the UK (28.1%, p = 0.005), and not different from New Zealand (31.8%, p = 0.17) or all other overseas sites (33.0%, p = 0.13).",
            "Yoast SEO was detected on 52.4% of WordPress sites, Rank Math on 22.8%, and no plugin on 16.7%. AIOSEO (22 sites) and SEOPress (2) are below our 30-site threshold and not shown. llms.txt adoption: Rank Math 41.8%, Yoast SEO 37.7%, no plugin detected 22.4%. We did not check whether the llms.txt was generated by a plugin or added by hand.",
          ],
          table: {
            head: ["SEO plugin", "SA WordPress sites", "llms.txt", "JSON-LD", "6-item average"],
            rows: PLUGINS,
            caption: "294 South African WordPress sites. Plugin = the first match in the home page HTML in the order Yoast → Rank Math → AIOSEO → SEOPress. Groups under 30 sites omitted.",
          },
        },
        {
          heading: "By domain: .co.za and .com",
          paragraphs: [
            "Of the 389 reachable sites, 145 used .co.za, 152 used .com and 92 used other domains (2 used another .za domain). llms.txt was 24.8% on .co.za and 32.9% on .com, and all six items 19.3% and 28.3%. .com was somewhat higher on both, but the differences were not statistically clear (p = 0.16 and p = 0.09). Among WordPress sites only, llms.txt was 31.8% (of 107) vs 41.5% (of 118), p = 0.17.",
          ],
          table: {
            head: ["Domain", "Sites", "WordPress", "llms.txt", "All 6 items", "6-item average", "HTTP 202"],
            rows: DOMAINS,
            caption: "South African sites reached whose domain is .co.za or .com. Counts in brackets.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "Like the US, the UK and Australia, South Africa split into 0 items (18.5%) and 5–6 items (57.8% combined). Excluding HTTP 202, 0 items is 15.0%. Of the 130 sites with five items, 115 (88.5%) were missing only the llms.txt. The 114 llms.txt files had a median length of 69 lines.",
          ],
          table: {
            head: ["Items met", "South Africa", "SA (excl. 202)", "US", "UK", "Australia", "Japan"],
            rows: DIST,
            caption: "Share of reachable sites. South Africa 389 (excl. 202: 373); US 4,472; UK 942; Australia 1,719; Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "29.3% of South African web design agencies' own websites had an llms.txt file, compared with 23.1% in the US, 21.5% in the UK and 13.4% in Japan (Nurevo AEO survey, November 2026, 389 South African sites).",
            "7.5% of South African web agency websites blocked an AI bot in robots.txt, about 1.7 times the US rate (4.3%), but only 0.7% blocked any AI search crawler (Nurevo AEO survey, November 2026).",
            "16.4% of South African web agency websites named an AI bot in robots.txt, compared with 8.8% in the US and 2.5% in Japan (Nurevo AEO survey, November 2026).",
            "24.4% of South African web agency websites met all six AI-search readiness items checked, 2.3 times the share in Japan (10.4%) (Nurevo AEO survey, November 2026).",
            "Yoast SEO was detected on 52.4% of South African web agencies' WordPress sites and Rank Math on 22.8% (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not businesses in general. Country comes from our collection list, and the sample is not representative of all South African agencies. At 389 sites it is smaller than the US or Australian samples, and per-bot and per-domain counts are small numbers.",
            "Only the home page was examined. robots.txt was judged for / only; partial blocking and blocking by firewalls or CDNs were not counted. For llms.txt we checked only whether it exists and its line count, not its quality.",
            "One fetch per site; unreachable sites (277) are excluded. The 16 HTTP 202 responses may not reflect the real home page.",
            "SEO plugins were detected from HTML strings; sites that hide plugin markers or run several plugins may be misclassified.",
            "Part of this aggregation reuses fetches from the 5 November run.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. South African agency sites are level with, or slightly ahead of, other English-speaking markets on llms.txt and structured data. What sets them apart is how often robots.txt names AI bots. Many sites that name AI bots block none of them, and most of those also publish an llms.txt, which suggests that a relatively large share of agencies have made an explicit decision about AI crawlers — though this survey did not ask about intent. Where blocking happens, it is almost always limited to training crawlers. Which bots to block is each site owner's decision, but sites that want to appear in AI search may want to confirm they are not blocking search crawlers by accident. Close to nine in ten sites with five items lacked only an llms.txt. None of this guarantees appearing in AI answers (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance).",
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
        { q: "Are South African agencies ahead of Japan on AI search readiness?", a: "On llms.txt (South Africa 29.3%, Japan 13.4%) and on meeting all six items (24.4% vs 10.4%), yes. JSON-LD is slightly higher too (74.6% vs 69.4%), while Japan is higher on meta descriptions, canonical links and robots.txt (November 2026, agencies' own websites)." },
        { q: "Do South African agencies block AI crawlers?", a: "7.5% of sites with a robots.txt blocked an AI bot, more than the US (4.3%). Almost all of it targets crawlers generally described as training crawlers: only 2 sites (0.7%) blocked a search or user-request bot, and 21 of the 22 sites blocking GPTBot allowed OAI-SearchBot." },
        { q: "Is there a difference between .co.za and .com agency sites?", a: "llms.txt was 24.8% on .co.za and 32.9% on .com. .com was somewhat higher, but the difference was not statistically clear (p = 0.16)." },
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
