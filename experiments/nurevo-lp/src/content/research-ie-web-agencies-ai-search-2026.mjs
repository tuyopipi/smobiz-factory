// Content page: research report (country report: Ireland). AI search
// readiness of Irish web design agencies' own websites, compared with the UK,
// the US, four continental EU countries (France, Spain, the Netherlands,
// Italy), Japan and other overseas agencies. November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Ireland totals
// match summary.byCountry.IE: 266 reached, llms.txt 19.5%, JSON-LD 62.8%,
// WordPress 64.7%, AI bot blocked 3.3%, mentions an AI bot 9.8%, all six 17.3%).
// Country = the "co" field of our collection list (IE; 494 listed). Do not add a
// figure that is not in that data. The raw file holds company names and domains:
// never publish them. Definitions follow survey.js (see the US report).
// "Excluding HTTP 202" = drops the 43 IE home pages answered with status 202
// (41 had none of JSON-LD, WordPress markers, robots.txt or llms.txt; 2 had a
// robots.txt only). 202 share: IE 16.2%, 2nd of 17 after Italy 22.7%.
// "EU4" = France + Spain + Netherlands + Italy (890 reached, 61 answered 202).
// "Other overseas" = all non-Japan sites except Ireland (13,086 reached).
// Groups under 30 sites are not shown (AIOSEO 8 IE WordPress sites; .uk 9
// sites). Regions: 448 of 494 blank, not split.
// Chi-square (2x2, no continuity correction):
// IE vs Japan: llms.txt p=0.006, all 6 p<0.001, JSON-LD p=0.03, blocking p=0.03.
// IE vs US: llms.txt p=0.18, all 6 p=0.51, JSON-LD p=0.03, blocking p=0.50, 0 items p=0.006.
// IE vs UK: llms.txt p=0.48, all 6 p=0.87, JSON-LD p=0.06, blocking p=0.40.
// IE vs EU4: llms.txt p=0.02, all 6 p=0.04, JSON-LD p<0.001, blocking p=0.56.
// IE vs other overseas: llms.txt p=0.01, all 6 p=0.07, JSON-LD p<0.001, blocking p=0.26.
// Excluding 202 (HTTP 200 only): IE 223 vs US llms.txt 23.3% vs 27.2% p=0.21,
// all 6 p=0.57, JSON-LD 74.9% vs 81.1% p=0.02; vs UK llms.txt p=0.54, all 6
// p=0.95, JSON-LD p=0.05; vs other overseas llms.txt 29.8% p=0.04.
// IE WordPress llms.txt 28.5% vs US WP 30.1% p=0.65, UK WP 28.1% p=0.91,
// FR WP 27.5% p=0.82, other overseas WP 33.2% p=0.19, ES WP 42.5% p=0.007, Japan WP p<0.001.
// .ie (125) vs .com (85): llms.txt p=0.31, all 6 p=0.29, JSON-LD p=0.03,
// 202 p=0.20; WordPress only (73 vs 58) llms.txt p=0.53.
// Named an AI bot but blocked none: IE 10/183 vs US 149/3,404 p=0.49, UK p=0.50.

// [ja label, en label, IE, IE excl. 202, UK, US, EU4, Japan, other overseas (excl. IE)]
const COMPARE = [
  ["到達件数", "Sites reached", "266", "223", "942", "4,472", "890", "2,486", "13,086"],
  ["WordPress", "WordPress", "64.7%", "77.1%", "73.4%", "74.5%", "78.1%", "92.3%", "75.7%"],
  ["llms.txt", "llms.txt", "19.5%", "23.3%", "21.5%", "23.1%", "26.7%", "13.4%", "26.5%"],
  ["llms-full.txt", "llms-full.txt", "1.1%", "1.3%", "1.3%", "1.5%", "1.9%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "62.8%", "74.9%", "68.8%", "69.0%", "76.9%", "69.4%", "72.2%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.6%", "0.6%", "2.0%", "1.6%", "0.9%", "1.7%", "1.9%"],
  ["Organization系の型", "Organization-type", "54.5%", "65.0%", "59.6%", "59.4%", "68.3%", "58.9%", "63.8%"],
  ["FAQPage", "FAQPage", "6.8%", "8.1%", "8.0%", "6.2%", "10.3%", "3.9%", "9.4%"],
  ["meta description", "Meta description", "60.9%", "72.6%", "69.3%", "68.0%", "75.4%", "90.7%", "71.7%"],
  ["Open Graph", "Open Graph", "63.5%", "75.8%", "69.1%", "69.1%", "76.7%", "81.3%", "72.6%"],
  ["canonical", "Canonical link", "65.0%", "77.6%", "72.7%", "74.3%", "79.6%", "84.6%", "76.6%"],
  ["robots.txt", "robots.txt", "68.8%", "81.2%", "74.2%", "76.1%", "79.9%", "91.8%", "78.6%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "3.3%", "3.3%", "4.7%", "4.3%", "4.2%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "9.8%", "9.9%", "9.3%", "8.8%", "10.3%", "2.5%", "11.8%"],
  ["6項目の平均", "6-item average", "3.28", "3.90", "3.61", "3.65", "4.02", "4.05", "3.84"],
  ["5項目以上", "5+ items", "48.5%", "57.8%", "55.1%", "54.6%", "62.0%", "52.2%", "58.4%"],
  ["6項目すべて", "All 6 items", "17.3%", "20.6%", "17.7%", "18.9%", "23.4%", "10.4%", "21.9%"],
];

// [ja country, en country, reached, llms.txt, all 6, 6-item avg, JSON-LD, blocks an AI bot, HTTP 202 share]
// Countries with 100+ reached sites, sorted by llms.txt.
const COUNTRIES = [
  ["シンガポール", "Singapore", "641", "38.8%", "32.4%", "4.36", "80.8%", "5.7%", "7.3%"],
  ["インド", "India", "1,554", "36.6%", "29.9%", "4.53", "84.4%", "5.8%", "1.5%"],
  ["ブラジル", "Brazil", "261", "34.1%", "25.3%", "4.11", "74.7%", "5.5%", "3.4%"],
  ["スペイン", "Spain", "248", "31.9%", "27.4%", "3.67", "69.0%", "5.6%", "5.6%"],
  ["フィリピン", "Philippines", "241", "31.5%", "27.0%", "4.27", "80.1%", "7.2%", "6.6%"],
  ["南アフリカ", "South Africa", "389", "29.3%", "24.4%", "3.90", "74.6%", "7.5%", "4.1%"],
  ["フランス", "France", "405", "26.4%", "24.0%", "4.71", "90.1%", "1.9%", "1.7%"],
  ["ニュージーランド", "New Zealand", "417", "25.4%", "20.9%", "3.80", "70.3%", "5.8%", "8.9%"],
  ["オーストラリア", "Australia", "1,719", "24.3%", "20.8%", "3.77", "71.3%", "4.7%", "14.5%"],
  ["オランダ", "Netherlands", "127", "23.6%", "18.9%", "3.66", "74.0%", "7.6%", "11.8%"],
  ["米国", "United States", "4,472", "23.1%", "18.9%", "3.65", "69.0%", "4.3%", "15.0%"],
  ["カナダ", "Canada", "908", "22.9%", "18.9%", "3.58", "68.1%", "3.5%", "13.4%"],
  ["英国", "United Kingdom", "942", "21.5%", "17.7%", "3.61", "68.8%", "4.7%", "14.9%"],
  ["メキシコ", "Mexico", "116", "20.7%", "18.1%", "3.06", "55.2%", "4.1%", "10.3%"],
  ["イタリア", "Italy", "110", "20.0%", "17.3%", "2.70", "49.1%", "9.5%", "22.7%"],
  ["アイルランド", "Ireland", "266", "19.5%", "17.3%", "3.28", "62.8%", "3.3%", "16.2%"],
  ["日本", "Japan", "2,486", "13.4%", "10.4%", "4.05", "69.4%", "1.3%", "0.0%"],
];

// [bot, IE blocked, IE %, UK %, US %, AU %, FR %, Japan %]  base = sites with robots.txt (IE 183 / UK 699 / US 3,404 / AU 1,336 / FR 378 / Japan 2,281)
const BOTS = [
  ["Bytespider", "7", "3.8%", "4.7%", "4.1%", "4.2%", "1.3%", "1.1%"],
  ["GPTBot", "6", "3.3%", "4.0%", "3.8%", "4.2%", "1.3%", "1.2%"],
  ["ClaudeBot", "6", "3.3%", "4.1%", "3.5%", "3.8%", "1.1%", "1.0%"],
  ["Google-Extended", "6", "3.3%", "4.1%", "3.6%", "3.8%", "1.3%", "1.1%"],
  ["CCBot", "6", "3.3%", "4.6%", "4.1%", "4.3%", "1.9%", "1.1%"],
  ["Applebot-Extended", "6", "3.3%", "3.9%", "3.3%", "3.6%", "1.3%", "1.0%"],
  ["anthropic-ai", "5", "2.7%", "4.3%", "3.4%", "3.4%", "1.1%", "1.0%"],
  ["OAI-SearchBot", "0", "0.0%", "0.1%", "0.3%", "0.1%", "0.0%", "0.0%"],
  ["ChatGPT-User", "0", "0.0%", "0.0%", "0.4%", "0.3%", "0.0%", "0.1%"],
  ["Claude-SearchBot", "0", "0.0%", "0.0%", "0.3%", "0.1%", "0.0%", "0.0%"],
  ["PerplexityBot", "0", "0.0%", "0.0%", "0.3%", "0.1%", "0.0%", "0.1%"],
  ["Googlebot", "0", "0.0%", "0.0%", "0.1%", "0.1%", "0.0%", "0.0%"],
  ["Bingbot", "0", "0.0%", "0.0%", "0.1%", "0.0%", "0.0%", "0.0%"],
];

// [type, IE, UK, US, AU, FR, Japan]  share of reachable sites whose home page JSON-LD contains the @type
const TYPES = [
  ["WebSite", "56.8%", "66.2%", "65.7%", "68.4%", "87.7%", "63.0%"],
  ["Organization", "50.8%", "56.1%", "55.4%", "58.8%", "77.3%", "54.4%"],
  ["WebPage", "50.4%", "60.4%", "59.3%", "61.9%", "74.1%", "34.4%"],
  ["SearchAction", "49.2%", "60.8%", "56.8%", "59.7%", "74.1%", "28.9%"],
  ["ImageObject", "48.5%", "55.0%", "54.5%", "57.4%", "73.8%", "38.3%"],
  ["BreadcrumbList", "36.1%", "44.3%", "44.5%", "43.5%", "53.6%", "43.4%"],
  ["PostalAddress", "24.4%", "26.6%", "24.3%", "28.7%", "32.3%", "16.4%"],
  ["Person", "12.4%", "16.7%", "15.6%", "16.9%", "26.4%", "10.2%"],
  ["ContactPoint", "12.0%", "12.5%", "12.5%", "14.7%", "15.1%", "6.5%"],
  ["LocalBusiness", "10.9%", "10.5%", "12.2%", "14.2%", "12.6%", "5.4%"],
  ["ProfessionalService", "8.6%", "12.1%", "10.1%", "13.6%", "15.3%", "5.6%"],
  ["Article", "6.8%", "9.9%", "8.0%", "9.7%", "10.6%", "2.5%"],
  ["FAQPage", "6.8%", "8.0%", "6.2%", "10.3%", "13.1%", "3.9%"],
];

// [plugin, IE WordPress sites (share), llms.txt count (share), JSON-LD, 6-item average]
const PLUGINS = [
  ["Yoast SEO", "92 (53.5%)", "24 (26.1%)", "100.0%", "4.92"],
  ["Rank Math", "33 (19.2%)", "11 (33.3%)", "97.0%", "5.24"],
  ["検出なし / none detected", "39 (22.7%)", "9 (23.1%)", "79.5%", "4.26"],
];

// [domain, sites, WordPress, llms.txt, all 6, 6-item average, JSON-LD, HTTP 202]
const DOMAINS = [
  [".ie", "125", "58.4%", "16.8% (21)", "14.4% (18)", "2.86", "54.4%", "28"],
  [".com", "85", "68.2%", "22.4% (19)", "20.0% (17)", "3.64", "69.4%", "13"],
];

// [score, IE, IE excl. 202, UK, US, AU, Japan]
const DIST = [
  ["0", "29.3%", "16.6%", "23.6%", "22.1%", "20.7%", "1.6%"],
  ["1", "4.1%", "4.0%", "1.9%", "2.5%", "2.5%", "4.8%"],
  ["2", "2.6%", "3.1%", "4.2%", "4.3%", "3.8%", "10.7%"],
  ["3", "3.0%", "3.6%", "3.1%", "3.6%", "3.0%", "15.4%"],
  ["4", "12.4%", "14.8%", "12.1%", "12.8%", "13.4%", "15.3%"],
  ["5", "31.2%", "37.2%", "37.4%", "35.7%", "35.9%", "41.8%"],
  ["6", "17.3%", "20.6%", "17.7%", "18.9%", "20.8%", "10.4%"],
];

const HEAD_JA = ["項目", "アイルランド", "アイルランド（202を除く）", "英国", "米国", "大陸欧州4か国", "日本", "アイルランド以外の海外"];
const HEAD_EN = ["Item", "Ireland", "Ireland (excl. 202)", "UK", "US", "4 EU countries", "Japan", "Other overseas"];

export default {
  slug: "research-ie-web-agencies-ai-search-2026",
  targetQueries: [
    "アイルランド Web制作会社 AI検索 対応状況 調査",
    "アイルランド llms.txt 導入率",
    "Ireland web design agencies AI search readiness survey",
    "llms.txt adoption Ireland 2026",
    "Irish websites blocking AI crawlers robots.txt GPTBot",
  ],
  related: ["research-japan-vs-overseas-2026", "research-uk-web-agencies-ai-search-2026", "research-us-web-agencies-ai-search-2026", "research-fr-web-agencies-ai-search-2026", "llms-txt"],
  locales: {
    ja: {
      title: "アイルランドのWeb制作会社266社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "アイルランドのWeb制作会社の自社サイト266件を調査。llms.txt は19.5%で17か国中16位（日本13.4%）。ただし202応答を除くと23.3%で英米と差なし。検索用AIボットのブロックは0件。",
      h1: "アイルランドのWeb制作会社の自社サイト266件に見るAI検索への対応（2026年11月）",
      lead: "アイルランドのWeb制作会社の自社サイト266件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは19.5%（52件）で、到達100件以上の17か国では日本（13.4%）に次いで低い値でした。ただし、アイルランドは16.2%（43件）のトップページがステータス202（中身のないページ）を返しており、これを除くと llms.txt は23.3%で、英国（21.5%）・米国（23.1%）と差は見られません。AIボットをブロックしていたのは robots.txt があるサイトの3.3%（6件）で、検索用やユーザーの質問に答えるときに使われるボットをブロックしていたサイトは1件もありませんでした。",
      intro: [
        "公開：2026年12月2日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの12本目です（これまでに[英国](/guide/research-uk-web-agencies-ai-search-2026)・[米国](/guide/research-us-web-agencies-ai-search-2026)・[フランス](/guide/research-fr-web-agencies-ai-search-2026)など）。日本と海外25の国・地域の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "アイルランドのWeb制作会社の自社サイト266件のうち、llms.txt があったのは19.5%（52件）。到達100件以上の17か国では16位で、アイルランド以外の海外（26.5%、p=0.01）や大陸欧州4か国（仏・西・蘭・伊、26.7%、p=0.02）より低く、日本（13.4%、p=0.006）よりは高い値でした。",
            "低さの多くは、中身のない HTTP 202 応答（16.2%、17か国で2番目に多い）と WordPress 以外のサイトによるものでした。202 を除いた223件では llms.txt 23.3%・6項目すべて20.6%で、英国（p=0.54・p=0.95）・米国（p=0.21・p=0.57）と差は見られず、WordPress のサイトどうしでも llms.txt 28.5%で英国（28.1%）・米国（30.1%）とほぼ同じです。",
            "AIボットをブロックしていたのは robots.txt があるサイトの3.3%（183件中6件、17か国で3番目に低い）。GPTBot をブロックした6件はすべて OAI-SearchBot を許可しており、OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot のどれかをブロックしたサイトは0件でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がアイルランドとなっている制作会社サイト494件のうち、トップページに到達できた266件です。一般企業のサイト全体ではありません。比較には同じ調査の英国（942件）・米国（4,472件）・オーストラリア（1,719件）・大陸欧州4か国（フランス405・スペイン248・オランダ127・イタリア110＝890件）・日本（2,486件）・アイルランド以外の海外（13,086件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はトップページのHTMLに wp-content/・wp-includes/、または generator の WordPress 表記があるもの。SEOプラグインはトップページのHTMLの文字列で判定しました。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しました。分母は robots.txt があるサイトです。「AIボットをブロック」は GPTBot・ClaudeBot・PerplexityBot・Google-Extended・CCBot・OAI-SearchBot のどれかをブロックしているもの、「AIボットに言及」は robots.txt の User-agent 行に表のAIボット（Googlebot・Bingbot 以外）の名前があるものです。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な数で、Nurevo の0〜100点のスコアとは別物です。",
            "HTTP 202：アイルランドでは43件（到達した266件の16.2%）のトップページがステータス202を返しました（イタリア22.7%に次ぐ2番目。英国14.9%・米国15.0%・フランス1.7%・日本0件）。このうち41件には JSON-LD も WordPress の痕跡も robots.txt も llms.txt もなく、2件は robots.txt だけがありました。ボット確認などの別のページが返った可能性があるため、202を除いた値も並べています。",
            "統計：アイルランドと他の地域の差はカイ二乗検定で確かめました。30件未満の区分は載せていません。地域（州・都市）は494件中448件が空欄のため分けていません。",
          ],
        },
        {
          heading: "結果：アイルランドと英国・米国・大陸欧州・日本の比較",
          paragraphs: [
            "202 を含む値では、アイルランドは llms.txt（19.5%）・JSON-LD（62.8%）・meta description（60.9%）・canonical（65.0%）・robots.txt（68.8%）など多くの項目で英国・米国より数ポイント低く、0項目のサイトも29.3%と多めでした（米国22.1%、p=0.006）。ただし 202 を除いた223件では、llms.txt 23.3%・JSON-LD 74.9%・6項目の平均3.90 となり、英国・米国と同じか少し上の水準です。202 を除いても差が残ったのは JSON-LD で、米国（202を除く81.1%）より低めでした（p=0.02）。大陸欧州4か国と比べると、llms.txt（26.7%、p=0.02）・JSON-LD（76.9%、p<0.001）・6項目すべて（23.4%、p=0.04）でアイルランドが低く、AIボットのブロック（4.2%、p=0.56）は差が見られませんでした。JSON-LD が壊れていたのは JSON-LD があるサイトの0.6%（167件中1件）で、比べた地域の中ではいちばん低い値です。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。大陸欧州4か国＝フランス・スペイン・オランダ・イタリア。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（アイルランド183件〔202を除く181件〕・英国699件・米国3,404件・大陸欧州4か国711件・日本2,281件・アイルランド以外の海外10,287件）。2026年11月12日集計。",
          },
        },
        {
          heading: "17か国の比較（llms.txt の順）",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国を、llms.txt の多い順に並べました。アイルランドは llms.txt で16位、JSON-LD（62.8%）と6項目の平均（3.28）で15位、AIボットのブロック率（3.3%）はフランス・日本に次いで3番目に低い値です。一方、HTTP 202 の割合（16.2%）はイタリアに次いで2番目に高く、202 の多い国（イタリア・アイルランド・米国・英国・オーストラリア）ほど llms.txt や JSON-LD の値が低めに出ています。",
          ],
          table: {
            head: ["国", "到達件数", "llms.txt", "6項目すべて", "6項目の平均", "JSON-LD", "AIボットをブロック", "HTTP 202 の割合"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国。「ブロック」の分母は robots.txt があるサイト。HTTP 202 を含む値です。2026年11月12日集計。",
          },
        },
        {
          heading: "ボット別のブロック率",
          paragraphs: [
            "アイルランドで robots.txt があるサイト183件について、ボットごとにトップページをブロックしている割合です。学習用とされるボット（Bytespider・GPTBot・ClaudeBot・Google-Extended・CCBot・Applebot-Extended・anthropic-ai）は2.7〜3.8%（5〜7件）で、英国・米国・オーストラリアよりやや低く、フランス・日本より高めでした。検索用やユーザーの質問に答えるときに使われるボット（OAI-SearchBot・ChatGPT-User・Claude-SearchBot・PerplexityBot）と、Googlebot・Bingbot をブロックしていたサイトはありませんでした。",
          ],
          table: {
            head: ["ボット", "アイルランド（件数）", "アイルランド", "英国", "米国", "オーストラリア", "フランス", "日本"],
            rows: BOTS,
            caption: "分母は robots.txt があるサイト（アイルランド183件・英国699件・米国3,404件・オーストラリア1,336件・フランス378件・日本2,281件）。トップページ（/）に対する判定。",
          },
        },
        {
          heading: "ブロックと言及の中身（事実）",
          list: [
            "GPTBot をブロックしていた6件は、すべて OAI-SearchBot をブロックしていませんでした（英国28件中28件、米国128件中119件）。",
            "11種のAIボット（表の Googlebot・Bingbot 以外）のどれかをブロックしていた8件のうち5件は、GPTBot・ClaudeBot・anthropic-ai・Google-Extended・CCBot・Bytespider・Applebot-Extended の7つをまとめてブロックする同じ組み合わせでした。Bytespider だけをブロックしていたのは2件です。",
            "robots.txt でAIボットの名前を挙げていながら、どれもトップページをブロックしていないサイトが10件ありました（robots.txt があるサイトの5.5%。米国4.4%・p=0.49、英国4.3%・p=0.50）。この10件のうち4件には llms.txt もありました。",
            "robots.txt で名前が挙がっていた回数が多いボットは GPTBot（16件）・Google-Extended（15件）・ClaudeBot（14件）でした。PerplexityBot は7件で名前が挙がっていましたが、ブロックはありませんでした。",
            "robots.txt があるサイトの90.2%は、robots.txt に Sitemap の行がありました。",
          ],
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型の並びは、英国・米国・オーストラリアとよく似ていましたが、JSON-LD のあるサイト自体が少ないため、多くの型で数ポイント低い値でした。LocalBusiness（10.9%）は英国（10.5%）と同じ水準です。フランスはほとんどの型でいちばん高く、日本との差が大きいのは WebPage（50.4%・34.4%）と SearchAction（49.2%・28.9%）です。",
          ],
          table: {
            head: ["@type", "アイルランド", "英国", "米国", "オーストラリア", "フランス", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。アイルランド266件・英国942件・米国4,472件・オーストラリア1,719件・フランス405件・日本2,486件。",
          },
        },
        {
          heading: "WordPress とSEOプラグイン",
          paragraphs: [
            "アイルランドの制作会社サイトの64.7%（172件）が WordPress で、17か国ではイタリア（51.8%）・メキシコ（56.9%）に次いで3番目に低い割合でした（202を除くと77.1%）。WordPress のサイトは llms.txt 28.5%、JSON-LD 94.8%、6項目の平均4.87 で、0項目のサイトはありませんでした。WordPress 以外（94件、うち43件が202）は llms.txt 3.2%、JSON-LD 4.3%、6項目の平均0.37 で、78件が0項目です。202 を除いた WordPress 以外の51件でも平均0.65、37件が0項目でした。WordPress のサイトどうしの llms.txt は、英国（28.1%、p=0.91）・米国（30.1%、p=0.65）・フランス（27.5%、p=0.82）・アイルランド以外の海外（33.2%、p=0.19）と差が見られず、スペイン（42.5%、p=0.007）よりは低く、日本（14.0%、p<0.001）よりは高い値です。",
            "SEOプラグインは Yoast SEO が53.5%、Rank Math が19.2%、検出なしが22.7%でした。AIOSEO（8件）は30件未満のため表に載せていません。llms.txt があった割合は Rank Math 33.3%、Yoast SEO 26.1%、検出なし23.1% です。この調査では llms.txt をプラグインで作ったのか手で置いたのかは見ていません。",
          ],
          table: {
            head: ["SEOプラグイン", "アイルランドの WordPress サイト", "llms.txt", "JSON-LD", "6項目の平均"],
            rows: PLUGINS,
            caption: "アイルランドの WordPress サイト172件。プラグインはトップページのHTMLの文字列で判定（Yoast → Rank Math → AIOSEO → SEOPress の順に最初に当てはまったもの）。30件未満の区分は省略。",
          },
        },
        {
          heading: "ドメイン別：.ie と .com",
          paragraphs: [
            "到達できた266件のドメインは、.ie が125件、.com が85件、そのほかが56件でした（.uk の9件を含む）。llms.txt は .ie 16.8%・.com 22.4%、「6項目すべて」は14.4%・20.0%で、どちらも .com がやや高めでしたが、統計的な差ははっきりしません（p=0.31・p=0.29）。差がはっきりしたのは JSON-LD（54.4%・69.4%、p=0.03）です。.ie は WordPress の割合（58.4%）が低く、202 を返したサイト（28件、22.4%）も多めでした（.com 15.3%、p=0.20）。WordPress のサイトどうしでは llms.txt は26.0%（73件中）と31.0%（58件中）で、p=0.53 でした。",
          ],
          table: {
            head: ["ドメイン", "件数", "WordPress", "llms.txt", "6項目すべて", "6項目の平均", "JSON-LD", "HTTP 202"],
            rows: DOMAINS,
            caption: "アイルランドで到達できた266件のうち、ドメインが .ie または .com のもの。括弧内は件数。",
          },
        },
        {
          heading: "6項目の分布",
          paragraphs: [
            "アイルランドも、英国・米国・オーストラリアと同じく「0項目」（29.3%）と「5〜6項目」（合わせて48.5%）に分かれていました。0項目の78件のうち41件は202を返したサイトで、202を除くと0項目は16.6%です。5項目のサイト83件のうち80件（96.4%）は、欠けていたのが llms.txt だけでした。llms.txt があった52件の行数の中央値は58.5行です。",
          ],
          table: {
            head: ["当てはまる項目数", "アイルランド", "アイルランド（202を除く）", "英国", "米国", "オーストラリア", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。アイルランド266件（202を除く223件）、英国942件、米国4,472件、オーストラリア1,719件、日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "アイルランドのWeb制作会社の自社サイトの19.5%に llms.txt があった（英国21.5%、米国23.1%、日本13.4%）（Nurevo AEO 調査、2026年11月、266件）。",
            "アイルランドのWeb制作会社の自社サイトの16.2%はトップページが HTTP 202 を返し、これを除くと llms.txt の導入率は23.3%で英国・米国と差がなかった（Nurevo AEO 調査、2026年11月）。",
            "アイルランドのWeb制作会社の自社サイトのうち robots.txt でAIボットをブロックしていたのは3.3%で、AI検索用のボットをブロックしていたサイトは0件だった（Nurevo AEO 調査、2026年11月）。",
            "アイルランドのWeb制作会社の WordPress サイトの28.5%に llms.txt があり、WordPress 以外のサイト（3.2%）の約9倍だった（Nurevo AEO 調査、2026年11月）。",
            "アイルランドのWeb制作会社の WordPress サイトの53.5%で Yoast SEO、19.2%で Rank Math が検出された（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、アイルランドの制作会社全体を代表する標本ではありません。266件は英国や米国より小さく、ボット別やドメイン別の件数は小さい数です（ブロックは6件）。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無と行数だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（228件）は除いています。HTTP 202 を返した43件は、実際のトップページとは違うページを見ている可能性があり、202 を含む値はアイルランドの対応状況を低めに見せている可能性があります。",
            "SEOプラグインはHTMLの文字列による判定で、痕跡を消している場合や複数入っている場合は正しく分けられません。",
            "今回の集計の一部には11月5日集計時の取得分を引き継いでいます。",
          ],
        },
        {
          heading: "当社の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。アイルランドの制作会社サイトは、表の上では17か国の下位にいますが、HTTP 202 を返したサイトと WordPress 以外のサイトを分けて見ると、英国・米国と同じ水準でした。202 はボット確認などで、人には普通のページが見えていても、自動の取得には中身のないページが返る場合に起こります。こうした仕組みがAIのクローラーにも同じように働くかはこの調査では確かめていませんが、AI検索に出たいサイトは、自社のサイトがボットにどう見えているかを一度確かめる価値があると考えます。AIボットのブロックは少なく、検索用ボットのブロックはありませんでした。5項目のサイトのほとんどは llms.txt だけが欠けていました。どれを整えてもAIの回答に出ることが保証されるわけではありません（[別の調査](/guide/aeo-signals-ai-answers-study)では、サイト側の項目と登場の間に関係は見られませんでした）。",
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
        { q: "アイルランドの制作会社は英国よりAI検索への対応が遅れていますか？", a: "202 を含む値では llms.txt（19.5%・21.5%）や JSON-LD（62.8%・68.8%）がやや低めですが、統計的な差ははっきりしません（llms.txt p=0.48）。202 を除くと llms.txt は23.3%で、英国（202を除く25.3%）と差は見られませんでした（2026年11月、Web制作会社の自社サイト）。" },
        { q: "アイルランドの制作会社はAIボットをブロックしていますか？", a: "robots.txt があるサイトの3.3%（183件中6件）がAIボットをブロックしており、英国（4.7%）・米国（4.3%）より少なめでした。ブロックは学習用とされるボットに限られ、検索用やユーザーの質問時に使われるボットをブロックしたサイトはありませんでした。" },
        { q: ".ie と .com で違いはありますか？", a: "llms.txt は .ie 16.8%・.com 22.4%で、統計的な差ははっきりしませんでした（p=0.31）。JSON-LD は .ie 54.4%・.com 69.4%で .com が高めでした（p=0.03）。" },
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
      title: "AI Search Readiness of 266 Irish Web Agency Websites (2026) | Nurevo",
      description: "266 Irish web agency sites: 19.5% have an llms.txt (16th of 17 countries), but 23.3% excluding empty HTTP 202 pages, level with the UK and US. None block AI search bots.",
      h1: "AI search readiness of Irish web design agencies: 266 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 266 Irish web design agencies' own websites. 19.5% (52) had an llms.txt — the second-lowest of the 17 countries with at least 100 sites reached, above only Japan (13.4%). But 16.2% (43) of Irish home pages answered with HTTP status 202 and an empty page; excluding them, llms.txt adoption was 23.3%, not statistically different from the UK (21.5%) or the US (23.1%). 3.3% (6) of sites with a robots.txt blocked an AI bot, and none blocked a bot used for search or for answering a user's question.",
      intro: [
        "Published 2026-12-02. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社), Japan. Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, and so has an interest in this topic. This is the twelfth of our country reports (earlier ones include the [United Kingdom](/guide/research-uk-web-agencies-ai-search-2026), the [United States](/guide/research-us-web-agencies-ai-search-2026) and [France](/guide/research-fr-web-agencies-ai-search-2026)). For Japan against all 25 overseas countries and regions, see [our comparison](/guide/research-japan-vs-overseas-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "19.5% (52) of 266 Irish web agency websites had an llms.txt — 16th of the 17 countries with at least 100 sites reached, below other overseas sites (26.5%, p = 0.01) and four continental EU countries (France, Spain, the Netherlands and Italy: 26.7%, p = 0.02), and above Japan (13.4%, p = 0.006).",
            "Most of the gap comes from empty HTTP 202 responses (16.2% of Irish home pages, the second-highest share of the 17 countries) and from non-WordPress sites. Among the 223 sites that answered normally, llms.txt was 23.3% and all six items 20.6%, not different from the UK (p = 0.54 and p = 0.95) or the US (p = 0.21 and p = 0.57). Among WordPress sites, Irish llms.txt adoption (28.5%) was practically the same as the UK (28.1%) and the US (30.1%).",
            "3.3% of sites with a robots.txt (6 of 183) blocked an AI bot, the third-lowest rate of the 17 countries. All six sites blocking GPTBot allowed OAI-SearchBot, and no site blocked OAI-SearchBot, ChatGPT-User, Claude-SearchBot or PerplexityBot.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of 494 agency sites listed as Ireland in our collection list, 266 home pages could be reached. This is not a sample of Irish businesses in general. For comparison we use the same survey's UK (942), US (4,472), Australia (1,719), four continental EU countries (France 405, Spain 248, the Netherlands 127, Italy 110 = 890), Japan (2,486) and all overseas sites outside Ireland (13,086).",
            "Fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), early November to 12 November 2026; aggregated 2026-11-12.",
            "Classification: llms.txt = HTTP 200, not HTML, more than 20 characters. JSON-LD = present on the home page; \"broken\" = at least one block that does not parse as JSON. Organization-type = an @type of Organization, LocalBusiness, Corporation or ProfessionalService. WordPress = the home page HTML contains wp-content/ or wp-includes/, or a WordPress generator tag. SEO plugins were identified from strings in the home page HTML.",
            "AI bot blocking: whether the robots.txt rules that apply to each bot disallow the home page (/) (longest match); the base is sites with a robots.txt. \"Blocks an AI bot\" = blocks any of GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot or OAI-SearchBot. \"Names an AI bot\" = a User-agent line in robots.txt names one of the AI bots in our table (other than Googlebot and Bingbot).",
            "The six items: (1) has an llms.txt; (2) has JSON-LD; (3) has an Organization or LocalBusiness type; (4) has a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; (5) has a meta description; (6) has a canonical link. The count (0–6) is a simple measure made for this survey, not Nurevo's 0–100 product score.",
            "HTTP 202: 43 Irish home pages (16.2% of the 266 reached) answered with status 202 — second only to Italy (22.7%); UK 14.9%, US 15.0%, France 1.7%, Japan none. 41 of them had no JSON-LD, WordPress markers, robots.txt or llms.txt, and 2 had only a robots.txt. They may have returned a bot-check or other interim page, so we also show figures excluding them.",
            "Statistics: differences between Ireland and other groups were tested with chi-square tests. Groups with fewer than 30 sites are not shown. County or city was blank for 448 of the 494 listed sites, so we did not split by region.",
          ],
        },
        {
          heading: "Results: Ireland compared with the UK, the US, continental Europe and Japan",
          paragraphs: [
            "Including HTTP 202 responses, Ireland was a few points below the UK and the US on many items — llms.txt (19.5%), JSON-LD (62.8%), meta descriptions (60.9%), canonical links (65.0%) and robots.txt (68.8%) — and more sites met none of the six items (29.3% vs 22.1% in the US, p = 0.006). Excluding the 202s, the 223 remaining sites had llms.txt 23.3%, JSON-LD 74.9% and a 6-item average of 3.90, level with or slightly above the UK and the US. The one gap that remained was JSON-LD, below the US excluding 202 (81.1%, p = 0.02). Against the four continental EU countries, Ireland was lower on llms.txt (26.7%, p = 0.02), JSON-LD (76.9%, p < 0.001) and all six items (23.4%, p = 0.04), with no difference in AI bot blocking (4.2%, p = 0.56). Broken JSON-LD affected 0.6% of sites with JSON-LD (1 of 167), the lowest of the groups compared.",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page could be reached. 4 EU countries = France, Spain, the Netherlands and Italy. \"Blocks an AI bot\" and \"names an AI bot\" are shares of sites with a robots.txt (Ireland 183, 181 excluding 202; UK 699; US 3,404; 4 EU countries 711; Japan 2,281; other overseas 10,287). Aggregated 2026-11-12.",
          },
        },
        {
          heading: "17 countries compared (sorted by llms.txt)",
          paragraphs: [
            "The 17 countries with at least 100 reachable sites, sorted by llms.txt adoption. Ireland is 16th on llms.txt, 15th on JSON-LD (62.8%) and on the 6-item average (3.28), and has the third-lowest AI bot blocking rate (3.3%) after France and Japan. Its HTTP 202 share (16.2%) is the second-highest after Italy, and the countries with many 202 responses (Italy, Ireland, the US, the UK and Australia) tend to show lower llms.txt and JSON-LD figures.",
          ],
          table: {
            head: ["Country", "Sites reached", "llms.txt", "All 6 items", "6-item average", "JSON-LD", "Blocks an AI bot", "HTTP 202 share"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100 or more reachable sites. Blocking is a share of sites with a robots.txt. Figures include HTTP 202 responses. Aggregated 2026-11-12.",
          },
        },
        {
          heading: "Blocking by bot",
          paragraphs: [
            "Share of the 183 Irish sites with a robots.txt that block each bot from the home page. Crawlers generally described as training crawlers (Bytespider, GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended, anthropic-ai) were blocked by 2.7–3.8% (5 to 7 sites), slightly below the UK, the US and Australia and above France and Japan. No site blocked the bots used for search or for fetching pages when a user asks (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot), and none blocked Googlebot or Bingbot.",
          ],
          table: {
            head: ["Bot", "Ireland (sites)", "Ireland", "UK", "US", "Australia", "France", "Japan"],
            rows: BOTS,
            caption: "Base: sites with a robots.txt (Ireland 183; UK 699; US 3,404; Australia 1,336; France 378; Japan 2,281). Judged for the home page (/).",
          },
        },
        {
          heading: "What the blocking and naming look like (facts)",
          list: [
            "All 6 sites blocking GPTBot left OAI-SearchBot unblocked (UK 28 of 28, US 119 of 128).",
            "Of the 8 sites blocking any of the 11 AI bots in the table (all except Googlebot and Bingbot), 5 used the same combination: GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider and Applebot-Extended, all seven together. 2 sites blocked Bytespider alone.",
            "10 sites (5.5% of those with a robots.txt) named an AI bot in robots.txt but blocked none from the home page (US 4.4%, p = 0.49; UK 4.3%, p = 0.50). 4 of those 10 also had an llms.txt.",
            "The bots named most often in robots.txt were GPTBot (16 sites), Google-Extended (15) and ClaudeBot (14). PerplexityBot was named by 7 sites but blocked by none.",
            "90.2% of sites with a robots.txt listed a Sitemap in it.",
          ],
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The @types found in home page JSON-LD followed the same order as the UK, the US and Australia, but because fewer Irish sites had JSON-LD at all, most types were a few points lower. LocalBusiness (10.9%) was level with the UK (10.5%). France had the highest share for almost every type. The largest gaps with Japan were WebPage (50.4% vs 34.4%) and SearchAction (49.2% vs 28.9%).",
          ],
          table: {
            head: ["@type", "Ireland", "UK", "US", "Australia", "France", "Japan"],
            rows: TYPES,
            caption: "Share of reachable sites whose home page JSON-LD contains the type (nested types included). Ireland 266; UK 942; US 4,472; Australia 1,719; France 405; Japan 2,486.",
          },
        },
        {
          heading: "WordPress and SEO plugins",
          paragraphs: [
            "64.7% (172) of Irish agency sites ran WordPress, the third-lowest share of the 17 countries after Italy (51.8%) and Mexico (56.9%); excluding HTTP 202 it was 77.1%. WordPress sites had llms.txt 28.5%, JSON-LD 94.8% and a 6-item average of 4.87, and none scored zero. Non-WordPress sites (94, of which 43 answered 202) had llms.txt 3.2%, JSON-LD 4.3% and an average of 0.37; 78 scored zero. Even the 51 non-WordPress sites that answered normally averaged 0.65, and 37 of them scored zero. Among WordPress sites, Ireland's llms.txt share was not different from the UK (28.1%, p = 0.91), the US (30.1%, p = 0.65), France (27.5%, p = 0.82) or all other overseas sites (33.2%, p = 0.19); it was below Spain (42.5%, p = 0.007) and above Japan (14.0%, p < 0.001).",
            "Yoast SEO was detected on 53.5% of WordPress sites, Rank Math on 19.2%, and no plugin on 22.7%. AIOSEO (8 sites) is below our 30-site threshold and not shown. llms.txt adoption: Rank Math 33.3%, Yoast SEO 26.1%, no plugin detected 23.1%. We did not check whether the llms.txt was generated by a plugin or added by hand.",
          ],
          table: {
            head: ["SEO plugin", "Irish WordPress sites", "llms.txt", "JSON-LD", "6-item average"],
            rows: PLUGINS,
            caption: "172 Irish WordPress sites. Plugin = the first match in the home page HTML in the order Yoast → Rank Math → AIOSEO → SEOPress. Groups under 30 sites omitted.",
          },
        },
        {
          heading: "By domain: .ie and .com",
          paragraphs: [
            "Of the 266 reachable sites, 125 used .ie, 85 used .com and 56 used other domains (including 9 .uk). llms.txt was 16.8% on .ie and 22.4% on .com, and all six items 14.4% and 20.0%. .com was somewhat higher on both, but the differences were not statistically clear (p = 0.31 and p = 0.29). JSON-LD did differ (54.4% vs 69.4%, p = 0.03). .ie sites were less often WordPress (58.4%) and more often answered 202 (28 sites, 22.4%, vs 15.3% for .com, p = 0.20). Among WordPress sites only, llms.txt was 26.0% (of 73) vs 31.0% (of 58), p = 0.53.",
          ],
          table: {
            head: ["Domain", "Sites", "WordPress", "llms.txt", "All 6 items", "6-item average", "JSON-LD", "HTTP 202"],
            rows: DOMAINS,
            caption: "Irish sites reached whose domain is .ie or .com. Counts in brackets.",
          },
        },
        {
          heading: "Distribution of the six items",
          paragraphs: [
            "Like the UK, the US and Australia, Ireland split into 0 items (29.3%) and 5–6 items (48.5% combined). 41 of the 78 zero-item sites answered 202; excluding 202, 0 items is 16.6%. Of the 83 sites with five items, 80 (96.4%) were missing only the llms.txt. The 52 llms.txt files had a median length of 58.5 lines.",
          ],
          table: {
            head: ["Items met", "Ireland", "Ireland (excl. 202)", "UK", "US", "Australia", "Japan"],
            rows: DIST,
            caption: "Share of reachable sites. Ireland 266 (excl. 202: 223); UK 942; US 4,472; Australia 1,719; Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "19.5% of Irish web design agencies' own websites had an llms.txt file, compared with 21.5% in the UK, 23.1% in the US and 13.4% in Japan (Nurevo AEO survey, November 2026, 266 Irish sites).",
            "16.2% of Irish web agency home pages answered automated requests with an empty HTTP 202 page; excluding them, llms.txt adoption was 23.3%, level with the UK and the US (Nurevo AEO survey, November 2026).",
            "3.3% of Irish web agency websites blocked an AI bot in robots.txt, and none blocked an AI search crawler (Nurevo AEO survey, November 2026).",
            "28.5% of Irish web agencies' WordPress sites had an llms.txt, about nine times the share of their non-WordPress sites (3.2%) (Nurevo AEO survey, November 2026).",
            "Yoast SEO was detected on 53.5% of Irish web agencies' WordPress sites and Rank Math on 19.2% (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not businesses in general. Country comes from our collection list, and the sample is not representative of all Irish agencies. At 266 sites it is smaller than the UK or US samples, and per-bot and per-domain counts are small numbers (6 sites blocked an AI bot).",
            "Only the home page was examined. robots.txt was judged for / only; partial blocking and blocking by firewalls or CDNs were not counted. For llms.txt we checked only whether it exists and its line count, not its quality.",
            "One fetch per site; unreachable sites (228) are excluded. The 43 HTTP 202 responses may not reflect the real home page, so figures including them may understate Irish agencies' readiness.",
            "SEO plugins were detected from HTML strings; sites that hide plugin markers or run several plugins may be misclassified.",
            "Part of this aggregation reuses fetches from the 5 November run.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. On the headline table Irish agency sites sit near the bottom of the 17 countries, but once the HTTP 202 responses and non-WordPress sites are separated out, they are level with the UK and the US. A 202 typically appears when a bot-check or similar layer shows people a normal page but gives automated requests an empty one. This survey did not test whether AI crawlers meet the same layer, but sites that want to appear in AI search may find it worth checking how their own site looks to bots. AI bot blocking was rare and no search crawler was blocked. Almost all five-item sites lacked only an llms.txt. None of this guarantees appearing in AI answers (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance).",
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
        { q: "Are Irish agencies behind the UK on AI search readiness?", a: "Including HTTP 202 responses, Ireland is slightly lower on llms.txt (19.5% vs 21.5%) and JSON-LD (62.8% vs 68.8%), but the llms.txt difference is not statistically clear (p = 0.48). Excluding 202s, Irish llms.txt adoption is 23.3%, not different from the UK's 25.3% (November 2026, agencies' own websites)." },
        { q: "Do Irish agencies block AI crawlers?", a: "3.3% of sites with a robots.txt (6 of 183) blocked an AI bot, fewer than the UK (4.7%) or the US (4.3%). The blocking was limited to crawlers generally described as training crawlers; no site blocked a search or user-request bot." },
        { q: "Is there a difference between .ie and .com agency sites?", a: "llms.txt was 16.8% on .ie and 22.4% on .com, a difference that was not statistically clear (p = 0.31). JSON-LD was higher on .com (69.4% vs 54.4%, p = 0.03)." },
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
