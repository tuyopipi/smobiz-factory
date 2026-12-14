// Content page: research report (country report: Portugal). AI search
// readiness of Portuguese web design agencies' own websites, compared with
// Brazil, Spain, Italy, France, the UK, the US, Japan and all other overseas
// agencies. November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json — the Portugal totals
// match summary.byCountry.PT: 46 reached, llms.txt 26.1%, JSON-LD 56.5%,
// WordPress 47.8%, robots.txt 58.7%, 6-item average 3.0). Country = the "co"
// field of our collection list (PT; 93 listed, 47 not reached: 43 no answer /
// error, 4 HTTP 403). Do not add a figure that is not in that data. The raw
// file holds company names and domains: never publish them. Definitions
// follow survey.js (see the US report).
// HTTP 202: 1 Portuguese home page (2.2%), non-WordPress.
// Score 0: 18 sites, all non-WordPress (17 answered 200, 1 answered 202); none
// had Open Graph or microdata. Score 5: 11 sites, all missing only llms.txt.
// Score 2 and 3: none.
// "Other overseas" = all non-Japan sites except Portugal (13,306 reached;
// 10,443 with robots.txt).
// Chi-square (2x2, no continuity correction), Portugal vs: Brazil llms p=0.29,
// JSON-LD p=0.011, 0 items p<0.001, all 6 p=0.84, WordPress p<0.001; Spain
// llms p=0.44, JSON-LD p=0.10, 0 items p=0.064, all 6 p=0.62, WordPress
// p=0.011; Italy llms p=0.40, JSON-LD p=0.40, 0 items p=0.76, 202 p=0.002,
// FAQPage p=0.004; France llms p=0.96, JSON-LD / 0 items p<0.001; UK llms
// p=0.47; US llms p=0.63, JSON-LD p=0.070, 0 items p=0.006, all 6 p=0.39, 202
// p=0.015, FAQPage p=0.012; other overseas llms p=0.96, all 6 p=0.73, JSON-LD
// p=0.019, 0 items p=0.001, robots.txt p=0.001, meta description p=0.010,
// canonical p=0.005, WordPress p<0.001, FAQPage p=0.17; Japan llms p=0.013,
// all 6 p=0.003, JSON-LD p=0.060.
// llms-full.txt 5/46 (Fisher's exact test): vs other overseas p=0.001, US
// p<0.001, Brazil p=0.043, Spain p=0.050, Italy p=0.024, Japan p<0.001.
// Groups under 30 sites are not shown: Portugal's robots.txt files (27), so no
// AI-bot blocking / "names an AI bot" / Sitemap rate; Portugal's WordPress (22)
// and non-WordPress (24) sites as separate rows; SEO plugins (Yoast 10, Rank
// Math 8, AIOSEO 2, none 2); .pt domains (23) and .com (14); llms.txt line
// counts (12 files); regions (Lisboa 6 reached, Porto 5).
// Portuguese (Portugal) translation:
// src/content/research-pt-web-agencies-ai-search-2026/pt-PT.json

// [ja label, en label, Portugal, Brazil, Spain, Italy, France, UK, US, Japan, other overseas (excl. Portugal)]
const COMPARE = [
  ["到達件数", "Sites reached", "46", "261", "248", "110", "405", "942", "4,472", "2,486", "13,306"],
  ["HTTP 202 を返した割合", "Answered HTTP 202", "2.2%", "3.4%", "5.6%", "22.7%", "1.7%", "14.9%", "15.0%", "0.0%", "11.1%"],
  ["WordPress", "WordPress", "47.8%", "76.6%", "67.3%", "51.8%", "92.3%", "73.4%", "74.5%", "92.3%", "75.6%"],
  ["llms.txt", "llms.txt", "26.1%", "34.1%", "31.9%", "20.0%", "26.4%", "21.5%", "23.1%", "13.4%", "26.4%"],
  ["llms-full.txt", "llms-full.txt", "10.9%", "3.4%", "3.6%", "1.8%", "1.2%", "1.3%", "1.5%", "0.6%", "1.8%"],
  ["JSON-LD", "JSON-LD", "56.5%", "74.7%", "69.0%", "49.1%", "90.1%", "68.8%", "69.0%", "69.4%", "72.1%"],
  ["JSON-LD が壊れている（JSON-LD があるサイト中）", "Broken JSON-LD (of sites with JSON-LD)", "0.0%", "1.5%", "1.2%", "0.0%", "1.1%", "2.0%", "1.6%", "1.7%", "1.8%"],
  ["Organization系の型", "Organization-type", "56.5%", "68.2%", "62.9%", "44.5%", "81.2%", "59.6%", "59.4%", "58.9%", "63.6%"],
  ["FAQPage", "FAQPage", "15.2%", "13.4%", "12.5%", "2.7%", "13.1%", "8.0%", "6.2%", "3.9%", "9.3%"],
  ["microdata（schema.org）", "Microdata (schema.org)", "8.7%", "16.5%", "22.2%", "15.5%", "24.7%", "16.9%", "19.1%", "7.8%", "19.6%"],
  ["meta description", "Meta description", "54.3%", "77.4%", "65.7%", "51.8%", "90.4%", "69.3%", "68.0%", "90.7%", "71.5%"],
  ["Open Graph", "Open Graph", "56.5%", "78.9%", "67.3%", "50.0%", "90.9%", "69.1%", "69.1%", "81.3%", "72.5%"],
  ["canonical", "Canonical link", "58.7%", "79.7%", "70.6%", "52.7%", "93.6%", "72.7%", "74.3%", "84.6%", "76.4%"],
  ["robots.txt", "robots.txt", "58.7%", "83.1%", "71.8%", "57.3%", "93.3%", "74.2%", "76.1%", "91.8%", "78.5%"],
  ["AIボットをブロック（robots.txt があるサイト中）", "Blocks an AI bot (of sites with robots.txt)", "—", "5.5%", "5.6%", "9.5%", "1.9%", "4.7%", "4.3%", "1.3%", "5.1%"],
  ["robots.txt でAIボットに言及", "robots.txt names an AI bot", "—", "13.4%", "14.0%", "14.3%", "7.4%", "9.3%", "8.8%", "2.5%", "11.7%"],
  ["6項目の平均", "6-item average", "3.02", "4.11", "3.67", "2.70", "4.71", "3.61", "3.65", "4.05", "3.83"],
  ["5項目以上", "5+ items", "47.8%", "63.2%", "56.9%", "40.9%", "74.3%", "55.1%", "54.6%", "52.2%", "58.2%"],
  ["6項目すべて", "All 6 items", "23.9%", "25.3%", "27.4%", "17.3%", "24.0%", "17.7%", "18.9%", "10.4%", "21.8%"],
  ["0項目", "No items", "39.1%", "14.2%", "25.8%", "41.8%", "3.7%", "23.6%", "22.1%", "1.6%", "19.6%"],
];

// [ja, en, reached, HTTP 202, llms.txt, llms-full.txt, all 6, 6-item average, 0 items, JSON-LD]
// countries with 100+ reached sites plus Portugal, by 6-item average
const COUNTRIES = [
  ["フランス", "France", "405", "1.7%", "26.4%", "1.2%", "24.0%", "4.71", "3.7%", "90.1%"],
  ["インド", "India", "1,554", "1.5%", "36.6%", "2.3%", "29.9%", "4.53", "7.5%", "84.4%"],
  ["シンガポール", "Singapore", "641", "7.3%", "38.8%", "2.8%", "32.4%", "4.36", "13.9%", "80.8%"],
  ["フィリピン", "Philippines", "241", "6.6%", "31.5%", "2.5%", "27.0%", "4.27", "12.4%", "80.1%"],
  ["ブラジル", "Brazil", "261", "3.4%", "34.1%", "3.4%", "25.3%", "4.11", "14.2%", "74.7%"],
  ["日本", "Japan", "2,486", "0.0%", "13.4%", "0.6%", "10.4%", "4.05", "1.6%", "69.4%"],
  ["南アフリカ", "South Africa", "389", "4.1%", "29.3%", "2.3%", "24.4%", "3.90", "18.5%", "74.6%"],
  ["ニュージーランド", "New Zealand", "417", "8.9%", "25.4%", "1.2%", "20.9%", "3.80", "18.7%", "70.3%"],
  ["オーストラリア", "Australia", "1,719", "14.5%", "24.3%", "1.6%", "20.8%", "3.77", "20.7%", "71.3%"],
  ["スペイン", "Spain", "248", "5.6%", "31.9%", "3.6%", "27.4%", "3.67", "25.8%", "69.0%"],
  ["オランダ", "Netherlands", "127", "11.8%", "23.6%", "0.8%", "18.9%", "3.66", "22.8%", "74.0%"],
  ["米国", "United States", "4,472", "15.0%", "23.1%", "1.5%", "18.9%", "3.65", "22.1%", "69.0%"],
  ["英国", "United Kingdom", "942", "14.9%", "21.5%", "1.3%", "17.7%", "3.61", "23.6%", "68.8%"],
  ["カナダ", "Canada", "908", "13.4%", "22.9%", "1.5%", "18.9%", "3.58", "24.3%", "68.1%"],
  ["アイルランド", "Ireland", "266", "16.2%", "19.5%", "1.1%", "17.3%", "3.28", "29.3%", "62.8%"],
  ["メキシコ", "Mexico", "116", "10.3%", "20.7%", "1.7%", "18.1%", "3.06", "33.6%", "55.2%"],
  ["ポルトガル", "Portugal", "46", "2.2%", "26.1%", "10.9%", "23.9%", "3.02", "39.1%", "56.5%"],
  ["イタリア", "Italy", "110", "22.7%", "20.0%", "1.8%", "17.3%", "2.70", "41.8%", "49.1%"],
];

// [@type, Portugal, Brazil, Spain, Italy, US, Japan] share of reached sites whose home-page JSON-LD has the type (nested types count)
const TYPES = [
  ["WebSite", "54.3%", "70.9%", "66.9%", "48.2%", "65.7%", "63.0%"],
  ["Organization", "52.2%", "64.8%", "60.5%", "42.7%", "55.4%", "54.4%"],
  ["WebPage", "52.2%", "64.0%", "60.5%", "45.5%", "59.3%", "34.4%"],
  ["ImageObject", "50.0%", "62.1%", "60.1%", "44.5%", "54.5%", "38.3%"],
  ["SearchAction", "39.1%", "62.8%", "59.7%", "44.5%", "56.8%", "28.9%"],
  ["BreadcrumbList", "32.6%", "42.5%", "39.9%", "31.8%", "44.5%", "43.4%"],
  ["PostalAddress", "23.9%", "28.4%", "29.4%", "20.9%", "24.3%", "16.4%"],
  ["Person", "17.4%", "17.6%", "18.1%", "16.4%", "15.6%", "10.2%"],
  ["FAQPage", "15.2%", "13.4%", "12.5%", "2.7%", "6.2%", "3.9%"],
  ["ProfessionalService", "10.9%", "10.0%", "14.5%", "6.4%", "10.1%", "5.6%"],
  ["LocalBusiness", "6.5%", "10.0%", "10.1%", "11.8%", "12.2%", "5.4%"],
];

// [items, Portugal, Brazil, Spain, Italy, US, Japan]
const DIST = [
  ["0", "39.1%", "14.2%", "25.8%", "41.8%", "22.1%", "1.6%"],
  ["1", "4.3%", "2.3%", "2.4%", "4.5%", "2.5%", "4.8%"],
  ["2", "0.0%", "5.0%", "2.8%", "2.7%", "4.3%", "10.7%"],
  ["3", "0.0%", "4.2%", "0.8%", "1.8%", "3.6%", "15.4%"],
  ["4", "8.7%", "11.1%", "11.3%", "8.2%", "12.8%", "15.3%"],
  ["5", "23.9%", "37.9%", "29.4%", "23.6%", "35.7%", "41.8%"],
  ["6", "23.9%", "25.3%", "27.4%", "17.3%", "18.9%", "10.4%"],
];

const HEAD_JA = ["項目", "ポルトガル", "ブラジル", "スペイン", "イタリア", "フランス", "英国", "米国", "日本", "ポルトガル以外の海外"];
const HEAD_EN = ["Item", "Portugal", "Brazil", "Spain", "Italy", "France", "UK", "US", "Japan", "Other overseas"];

export default {
  slug: "research-pt-web-agencies-ai-search-2026",
  targetQueries: [
    "ポルトガル Web制作会社 AI検索 対応状況 調査",
    "ポルトガル llms.txt 導入率",
    "Portugal web design agencies AI search readiness survey",
    "llms.txt adoption Portugal 2026",
    "agências web Portugal pesquisa com inteligência artificial llms.txt estudo",
    "agências de marketing digital Portugal dados estruturados JSON-LD estudo",
  ],
  related: ["research-br-web-agencies-ai-search-2026", "research-es-web-agencies-ai-search-2026", "research-it-web-agencies-ai-search-2026", "research-japan-vs-overseas-2026", "llms-txt"],
  locales: {
    ja: {
      title: "ポルトガルのWeb制作会社46社のAI検索対応を調査【2026年11月】 | Nurevo",
      description: "ポルトガルのWeb制作会社の自社サイト46件を調査。llms.txt は26.1%で米国・スペインと差はなく、llms-full.txt は10.9%で18か国で最も高い一方、6項目に1つも当てはまらないサイトが39.1%ありました。",
      h1: "ポルトガルのWeb制作会社の自社サイト46件に見るAI検索への対応（2026年11月）",
      lead: "ポルトガルのWeb制作会社の自社サイト46件のトップページ・robots.txt・llms.txt を調べたところ、llms.txt があったのは26.1%で、米国（23.1%）・スペイン（31.9%）・ブラジル（34.1%）と統計的な差は見られませんでした。llms-full.txt は10.9%（5件）で、比べた18か国の中で最も高い割合でした。一方、AI検索に関わる6項目に1つも当てはまらないサイトが39.1%あり、イタリアに次いで高い割合でした。6項目すべてを満たすサイト（23.9%）と0項目のサイトに大きく分かれています。件数が46件と小さいため、数字の幅には注意が必要です。",
      intro: [
        "公開：2026年12月14日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。国別レポートの1本で、ポルトガル語圏では[ブラジル](/guide/research-br-web-agencies-ai-search-2026)に次いで2か国目、南欧では[スペイン](/guide/research-es-web-agencies-ai-search-2026)・[イタリア](/guide/research-it-web-agencies-ai-search-2026)に続くものです。日本と海外の全体の比較は[こちら](/guide/research-japan-vs-overseas-2026)です。英語版とポルトガル語（ポルトガル）版もあります。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "ポルトガルのWeb制作会社の自社サイト46件のうち26.1%（12件）に llms.txt がありました。米国（23.1%、p=0.63）・スペイン（31.9%、p=0.44）・ブラジル（34.1%、p=0.29）・ポルトガル以外の海外（26.4%、p=0.96）と統計的な差は見られず、日本（13.4%、p=0.013）より高い値でした。",
            "llms-full.txt があったのは10.9%（5件）で、到達100件以上の17か国とポルトガルを合わせた18か国の中で最も高い割合でした（次はスペイン3.6%・ブラジル3.4%。ポルトガル以外の海外1.8%とのフィッシャーの正確検定で p=0.001）。ただし5件という小さな数です。",
            "6項目に1つも当てはまらないサイトが39.1%（18件、すべて WordPress 以外）あり、イタリア（41.8%）に次いで高い割合でした（ポルトガル以外の海外19.6%、p=0.001）。一方で6項目すべてを満たすサイトも23.9%（11件）あり、これはポルトガル以外の海外（21.8%、p=0.73）と差がありません。2項目・3項目のサイトは1件もありませんでした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。当社の収集リストで国がポルトガルとなっている制作会社サイト93件のうち、トップページに到達できた46件です。一般企業のサイト全体ではありません。比較には同じ調査のブラジル（261件）・スペイン（248件）・イタリア（110件）・フランス（405件）・英国（942件）・米国（4,472件）・日本（2,486件）・ポルトガル以外の海外（13,306件）を使いました。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：llms.txt・llms-full.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。JSON-LD はトップページにあるかどうか、「壊れている」は JSON として読み込めないブロックが1つ以上あるもの。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。WordPress はHTMLに wp-content・wp-includes・WordPress の generator があるものです。",
            "AIボットのブロック：robots.txt で、各ボットに当てはまるグループの規則がトップページ（/）を Disallow にするか（最長一致）で判定しています。ポルトガルで robots.txt があったのは27件で30件未満のため、ブロック率・AIボットへの言及の割合は載せていません（表では「—」）。",
            "「6項目」は、(1) llms.txt がある、(2) JSON-LD がある、(3) Organization または LocalBusiness の型がある、(4) robots.txt があり GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot のどれもブロックしていない、(5) meta description がある、(6) canonical がある、のうち当てはまる数（0〜6）です。この調査のための単純な目安で、AIの回答に載るかどうかを示すものではありません。",
            "統計：ポルトガルと他の地域の差はカイ二乗検定で、件数が小さい llms-full.txt はフィッシャーの正確検定で確かめました。46件は小さな標本で、差が実際にあっても検定で「差なし」になりやすく、割合の1件は約2.2ポイントに当たります。30件未満の区分（WordPress 22件・WordPress 以外24件を分けた値、SEOプラグイン別、.pt ドメイン23件、地域別）は載せていません。",
          ],
        },
        {
          heading: "結果：ポルトガルとブラジル・スペイン・イタリア・フランス・英国・米国・日本の比較",
          paragraphs: [
            "ポルトガルは llms.txt（26.1%）と6項目すべて（23.9%）が、ポルトガル以外の海外（26.4%・21.8%）とほぼ同じ値でした（p=0.96・0.73）。一方、JSON-LD（56.5%、ポルトガル以外の海外72.1%、p=0.019）・meta description（54.3%、71.5%、p=0.010）・canonical（58.7%、76.4%、p=0.005）・robots.txt（58.7%、78.5%、p=0.001）は低く、0項目（39.1%）は高い値でした。WordPress の割合（47.8%）はポルトガル以外の海外（75.6%）より低く（p<0.001）、イタリア（51.8%、p=0.65）に近い値です。",
            "同じポルトガル語圏のブラジルと比べると、llms.txt（34.1%、p=0.29）と6項目すべて（25.3%、p=0.84）には差が見られず、JSON-LD（74.7%、p=0.011）と0項目の少なさ（14.2%、p<0.001）でブラジルが上回りました。スペインとは、llms.txt（p=0.44）・JSON-LD（p=0.10）・0項目（p=0.064）のいずれも統計的な差は見られませんでした。イタリアとは、トップページがステータス202を返したサイトの割合（ポルトガル2.2%・イタリア22.7%、p=0.002）が大きく違います。ポルトガルの0項目のサイトは、ほとんどがステータス200で返ったページでした。",
            "FAQPage の型は15.2%（7件）で、米国（6.2%、p=0.012）より高く、ポルトガル以外の海外（9.3%、p=0.17）とは差が見られませんでした。日本と比べると、ポルトガルは llms.txt（p=0.013）と6項目すべて（p=0.003）で高く、meta description・canonical・robots.txt・0項目の少なさ（いずれも p<0.001）で日本が上回りました。",
          ],
          table: {
            head: HEAD_JA,
            rows: COMPARE.map(([ja, , ...v]) => [ja, ...v]),
            caption: "Web制作会社の自社サイトで、トップページに到達できたもの。「AIボットをブロック」「AIボットに言及」の分母は robots.txt があるサイト（ブラジル217件・スペイン178件・イタリア63件・フランス378件・英国699件・米国3,404件・日本2,281件・ポルトガル以外の海外10,443件。ポルトガルは27件で30件未満のため省略）。2026年11月12日集計。",
          },
        },
        {
          heading: "18か国の中での位置",
          paragraphs: [
            "到達できたサイトが100件以上ある17か国（日本を含む）にポルトガルを加え、6項目の平均の高い順に並べました。ポルトガルは llms-full.txt で1位、llms.txt と6項目すべてで8位、HTTP 202 の少なさで4位でした。一方、6項目の平均（3.02）は17位、JSON-LD（56.5%）は16位、0項目の割合はイタリアに次いで2番目に高い値でした。ポルトガルは他の17か国より件数がずっと小さい点に注意してください。",
          ],
          table: {
            head: ["国", "到達件数", "HTTP 202", "llms.txt", "llms-full.txt", "6項目すべて", "6項目の平均", "0項目", "JSON-LD"],
            rows: COUNTRIES.map(([ja, , ...v]) => [ja, ...v]),
            caption: "到達できたサイトが100件以上の国とポルトガル（46件）。6項目の平均の高い順。2026年11月12日集計。",
          },
        },
        {
          heading: "両端に分かれる6項目の分布",
          paragraphs: [
            "ポルトガルは「0項目」（39.1%、18件）が最も多く、次が「5項目」と「6項目」（どちらも23.9%、11件）でした。2項目・3項目のサイトはなく、1項目は2件、4項目は4件です。4項目以上のサイトは56.5%（26件）でした。5項目の11件は、どれも欠けていた1項目が llms.txt でした。",
            "0項目の18件はすべて WordPress 以外のサイトで、17件はステータス200、1件はステータス202を返しました。この18件には Open Graph・microdata もありませんでした。逆に WordPress のサイト（22件）には0項目のサイトがありませんでした。JavaScript で後から中身を出すサイトや、ホスティング側で robots.txt を出さないサイトは、この調査では「なし」になります。WordPress 22件・WordPress 以外24件はどちらも30件未満のため、それぞれの割合の表は載せていません。",
          ],
          table: {
            head: ["当てはまる項目数", "ポルトガル", "ブラジル", "スペイン", "イタリア", "米国", "日本"],
            rows: DIST,
            caption: "到達できたサイトに占める割合。ポルトガル46件、ブラジル261件、スペイン248件、イタリア110件、米国4,472件、日本2,486件。",
          },
        },
        {
          heading: "構造化データの型",
          paragraphs: [
            "トップページの JSON-LD に含まれる型は、ポルトガルでは WebSite（54.3%）・Organization（52.2%）・WebPage（52.2%）・ImageObject（50.0%）が多く、SearchAction（39.1%）はブラジル・スペイン・米国（56.8〜62.8%）より低い値でした。FAQPage（15.2%）・Person（17.4%）・ProfessionalService（10.9%）は他の国と同じかやや高く、LocalBusiness（6.5%）は低めでした。JSON-LD があった26件に、JSON として読み込めないものはありませんでした。",
          ],
          table: {
            head: ["@type", "ポルトガル", "ブラジル", "スペイン", "イタリア", "米国", "日本"],
            rows: TYPES,
            caption: "到達できたサイトのうち、トップページの JSON-LD にその型があった割合（入れ子の型も数えます）。ポルトガル46件・ブラジル261件・スペイン248件・イタリア110件・米国4,472件・日本2,486件。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "ポルトガルのWeb制作会社の自社サイトの26.1%に llms.txt があった（米国23.1%、スペイン31.9%、ブラジル34.1%、日本13.4%）（Nurevo AEO 調査、2026年11月、46件）。",
            "ポルトガルのWeb制作会社の自社サイトの10.9%に llms-full.txt があり、調べた18か国で最も高い割合だった（ポルトガル以外の海外は1.8%）（Nurevo AEO 調査、2026年11月）。",
            "ポルトガルのWeb制作会社の自社サイトの39.1%は、AI検索に関わる6項目に1つも当てはまらなかった。一方23.9%は6項目すべてを満たしていた（Nurevo AEO 調査、2026年11月）。",
            "ポルトガルのWeb制作会社の自社サイトで JSON-LD があったのは56.5%で、ブラジル（74.7%）・ポルトガル以外の海外（72.1%）より低かった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストの記載によるもので、ポルトガルの制作会社全体を代表する標本ではありません。到達46件は小さな標本で、比べた他の国より大幅に少ない数です。",
            "トップページだけを見ています。robots.txt はトップページ（/）に対する判定で、一部のディレクトリだけのブロックや、ファイアウォール・CDN によるブロックは数えていません。llms.txt は有無だけを見て、中身の質は見ていません。",
            "各サイト1回の取得で、到達できなかったサイト（47件、収集リストの50.5%）は除いています。JavaScript で後から出す中身や構造化データは数えていないため、WordPress 以外のサイトの値は低めに出ている可能性があります。",
            "今回の数字は2026年11月12日の集計です。週ごとに取り直すため、次の集計では値が変わることがあります。",
          ],
        },
        {
          heading: "読み方（意見）",
          paragraphs: [
            "ここからは当社の解釈です。ポルトガルの制作会社サイトは、llms.txt・llms-full.txt・6項目すべての割合では他国と同じかそれ以上でしたが、JSON-LD や meta description のような基本の項目がないサイトも多く、全体の平均は下位になりました。項目がそろっているサイトと、この調査の方法では何も確認できなかったサイトに分かれている形です。後者が実際に項目を持たないのか、JavaScript での表示など調査の方法で見えていないだけなのかは、この調査では区別できません。件数が46件と小さいため、llms-full.txt の割合の高さなどは次の集計で変わる可能性があります。これらの項目がそろっていても、AIの回答に載ることが保証されるわけではありません。",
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
        { q: "ポルトガルの制作会社サイトは llms.txt を入れていますか？", a: "到達できた46件のうち26.1%（12件）にありました。米国（23.1%）・スペイン（31.9%）・ブラジル（34.1%）と統計的な差はなく、日本（13.4%）よりは高い値でした（2026年11月、制作会社の自社サイト）。" },
        { q: "llms-full.txt が多いのはなぜですか？", a: "この調査では理由までは分かりません。ポルトガルの10.9%（5件）は18か国で最も高い割合ですが、5件という小さな数で、次の集計で変わる可能性があります。" },
        { q: "AIクローラーのブロック率はどうでしたか？", a: "ポルトガルで robots.txt があったサイトは27件で、30件未満の区分は載せない方針のため、ブロック率は出していません。他の国の値は表をご覧ください。" },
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
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。WordPress は WordPress Foundation の商標です。個別の会社名・ドメインは公開していません。",
    },
    en: {
      title: "AI Search Readiness of 46 Portuguese Web Agency Websites (2026) | Nurevo",
      description: "46 Portuguese web agency sites: llms.txt 26.1%, in line with the US and Spain; llms-full.txt 10.9%, highest of 18 countries; yet 39.1% met none of six AI-search items.",
      h1: "AI search readiness of Portuguese web design agencies: 46 agency websites (November 2026)",
      lead: "We fetched the home page, robots.txt and llms.txt of 46 Portuguese web design agencies' own websites. 26.1% had an llms.txt, not significantly different from the US (23.1%), Spain (31.9%) or Brazil (34.1%). 10.9% had an llms-full.txt, the highest share of the 18 countries compared. At the same time, 39.1% met none of the six AI-search items we check, second only to Italy. Sites split between meeting all six (23.9%) and meeting none. With only 46 sites, the figures carry wide margins.",
      intro: [
        "Published 14 December 2026. Data aggregated 12 November 2026. Research and writing: Nurevo AEO (Bestie.合同会社, Japan). Nurevo sells AI search optimisation (AEO) tools and a WordPress plugin, so we have an interest in this topic. This is one of our country reports: the second Portuguese-speaking country after [Brazil](/guide/research-br-web-agencies-ai-search-2026), and the third in southern Europe after [Spain](/guide/research-es-web-agencies-ai-search-2026) and [Italy](/guide/research-it-web-agencies-ai-search-2026). The overall Japan-vs-overseas comparison is [here](/guide/research-japan-vs-overseas-2026). This report is also available in Japanese and European Portuguese.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "26.1% (12) of 46 Portuguese web agency websites had an llms.txt. That is not significantly different from the US (23.1%, p=0.63), Spain (31.9%, p=0.44), Brazil (34.1%, p=0.29) or all other overseas sites (26.4%, p=0.96), and higher than Japan (13.4%, p=0.013).",
            "10.9% (5) had an llms-full.txt, the highest share among the 17 countries with 100+ reached sites plus Portugal (next: Spain 3.6%, Brazil 3.4%; vs other overseas 1.8%, Fisher's exact test p=0.001). Five sites is a small count.",
            "39.1% (18, all non-WordPress) met none of the six items, second only to Italy (41.8%) and above other overseas sites (19.6%, p=0.001). Yet 23.9% (11) met all six, no different from other overseas sites (21.8%, p=0.73). No site met exactly two or three.",
          ],
        },
        {
          heading: "Method",
          list: [
            "Population: web design agencies' own websites. Of 93 agency sites listed as Portugal in our collection list, 46 home pages were reachable. This is not a sample of all businesses. For comparison we used Brazil (261), Spain (248), Italy (110), France (405), the UK (942), the US (4,472), Japan (2,486) and all other overseas sites (13,306) from the same run.",
            "What we fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 12 November 2026; aggregated on 12 November.",
            "How we judged: llms.txt and llms-full.txt count when they return status 200 with non-HTML text over 20 characters. JSON-LD = present on the home page; \"broken\" = at least one block that does not parse as JSON. Organization-type = an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. WordPress = wp-content, wp-includes or a WordPress generator tag in the HTML.",
            "AI bot blocking: whether the robots.txt group matching each bot disallows the home page (/) by longest match. Only 27 Portuguese sites had a robots.txt, fewer than 30, so we do not report Portugal's blocking or \"names an AI bot\" rates (shown as \"—\").",
            "\"Six items\": (1) llms.txt, (2) JSON-LD, (3) an Organization or LocalBusiness type, (4) a robots.txt that blocks none of GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot, (5) a meta description, (6) a canonical link — scored 0 to 6. It is a simple yardstick for this survey and does not predict whether a site appears in AI answers.",
            "Statistics: chi-square tests for differences between Portugal and other groups; Fisher's exact test for llms-full.txt because counts are small. With 46 sites, one site moves a share by about 2.2 points, and real differences can fail to reach significance. Groups under 30 sites are not shown (WordPress 22 and non-WordPress 24 as separate rows, SEO plugins, .pt domains 23, regions).",
          ],
        },
        {
          heading: "Results: Portugal compared with Brazil, Spain, Italy, France, the UK, the US and Japan",
          paragraphs: [
            "Portugal's llms.txt (26.1%) and all-six share (23.9%) were almost the same as other overseas sites (26.4%, 21.8%; p=0.96, 0.73). JSON-LD (56.5% vs 72.1%, p=0.019), meta description (54.3% vs 71.5%, p=0.010), canonical (58.7% vs 76.4%, p=0.005) and robots.txt (58.7% vs 78.5%, p=0.001) were lower, and the no-item share (39.1%) higher. WordPress share (47.8%) was lower than other overseas (75.6%, p<0.001) and close to Italy (51.8%, p=0.65).",
            "Against Brazil, the other Portuguese-speaking country, there was no significant difference in llms.txt (34.1%, p=0.29) or all six (25.3%, p=0.84); Brazil was ahead on JSON-LD (74.7%, p=0.011) and had far fewer no-item sites (14.2%, p<0.001). Against Spain, llms.txt (p=0.44), JSON-LD (p=0.10) and no items (p=0.064) showed no significant difference. Unlike Italy, very few Portuguese home pages answered HTTP 202 (2.2% vs 22.7%, p=0.002): Portugal's no-item sites were almost all ordinary status-200 pages.",
            "FAQPage appeared on 15.2% (7), more than the US (6.2%, p=0.012) and not significantly different from other overseas sites (9.3%, p=0.17). Compared with Japan, Portugal was higher on llms.txt (p=0.013) and all six (p=0.003); Japan was higher on meta description, canonical and robots.txt and had fewer no-item sites (all p<0.001).",
          ],
          table: {
            head: HEAD_EN,
            rows: COMPARE.map(([, en, ...v]) => [en, ...v]),
            caption: "Web design agencies' own websites whose home page was reachable. Blocking and \"names an AI bot\" use sites with a robots.txt as the base (Brazil 217, Spain 178, Italy 63, France 378, UK 699, US 3,404, Japan 2,281, other overseas 10,443; Portugal 27, under 30, omitted). Aggregated 12 November 2026.",
          },
        },
        {
          heading: "Where Portugal sits among 18 countries",
          paragraphs: [
            "The 17 countries with 100+ reached sites (including Japan) plus Portugal, sorted by six-item average. Portugal ranked 1st on llms-full.txt, 8th on llms.txt and all six, and 4th lowest on HTTP 202. Its six-item average (3.02) ranked 17th, JSON-LD (56.5%) 16th, and its no-item share was the second highest after Italy. Portugal's sample is much smaller than the others'.",
          ],
          table: {
            head: ["Country", "Reached", "HTTP 202", "llms.txt", "llms-full.txt", "All 6", "6-item average", "No items", "JSON-LD"],
            rows: COUNTRIES.map(([, en, ...v]) => [en, ...v]),
            caption: "Countries with 100+ reached sites, plus Portugal (46). Sorted by six-item average. Aggregated 12 November 2026.",
          },
        },
        {
          heading: "A split distribution",
          paragraphs: [
            "The most common score in Portugal was 0 (39.1%, 18 sites), followed by 5 and 6 (23.9% each, 11 sites). No site scored 2 or 3; two scored 1 and four scored 4. 56.5% (26) scored 4 or more. All 11 five-item sites were missing only llms.txt.",
            "All 18 no-item sites were non-WordPress; 17 answered status 200 and one answered 202. None of the 18 had Open Graph or microdata either. Conversely, none of the 22 WordPress sites scored zero. Sites that render content with JavaScript, or whose host serves no robots.txt, count as \"none\" in this survey. With 22 WordPress and 24 non-WordPress sites, both under 30, we do not show separate rates for them.",
          ],
          table: {
            head: ["Items met", "Portugal", "Brazil", "Spain", "Italy", "US", "Japan"],
            rows: DIST,
            caption: "Share of reached sites. Portugal 46, Brazil 261, Spain 248, Italy 110, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Structured data types",
          paragraphs: [
            "The most common JSON-LD types on Portuguese home pages were WebSite (54.3%), Organization (52.2%), WebPage (52.2%) and ImageObject (50.0%). SearchAction (39.1%) was lower than in Brazil, Spain and the US (56.8–62.8%). FAQPage (15.2%), Person (17.4%) and ProfessionalService (10.9%) were similar to or slightly above other countries; LocalBusiness (6.5%) was on the low side. None of the 26 sites with JSON-LD had a block that failed to parse.",
          ],
          table: {
            head: ["@type", "Portugal", "Brazil", "Spain", "Italy", "US", "Japan"],
            rows: TYPES,
            caption: "Share of reached sites whose home-page JSON-LD includes the type (nested types count). Portugal 46, Brazil 261, Spain 248, Italy 110, US 4,472, Japan 2,486.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely if you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "26.1% of Portuguese web design agencies' own websites had an llms.txt (US 23.1%, Spain 31.9%, Brazil 34.1%, Japan 13.4%) (Nurevo AEO survey, November 2026, 46 sites).",
            "10.9% of Portuguese web design agencies' own websites had an llms-full.txt, the highest share of the 18 countries surveyed (1.8% across other overseas sites) (Nurevo AEO survey, November 2026).",
            "39.1% of Portuguese web design agencies' own websites met none of six AI-search items, while 23.9% met all six (Nurevo AEO survey, November 2026).",
            "56.5% of Portuguese web design agencies' own websites had JSON-LD structured data, below Brazil (74.7%) and other overseas sites (72.1%) (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The population is web design agencies' own websites, not businesses in general. Country comes from our collection list; this is not a representative sample of Portuguese agencies. 46 reached sites is a small sample, far smaller than the other countries compared.",
            "We look at the home page only. robots.txt is judged for the home page (/); partial-directory blocks and firewall or CDN blocks are not counted. We check whether llms.txt exists, not its quality.",
            "Each site was fetched once; unreachable sites (47, 50.5% of the list) are excluded. Content or structured data added by JavaScript is not counted, so non-WordPress sites may be under-measured.",
            "These figures are from the 12 November 2026 run. We re-run the survey weekly, so later runs may differ.",
          ],
        },
        {
          heading: "How to read this (opinion)",
          paragraphs: [
            "This is our interpretation. Portuguese agency sites were on par with or ahead of other countries on llms.txt, llms-full.txt and meeting all six items, but many lacked basics such as JSON-LD or a meta description, which pulled the national average down. The sites split into those with the items in place and those where our method found none of them. We cannot tell whether the latter truly lack the items or whether our method simply cannot see them (for example, content rendered by JavaScript). Given the small sample, figures such as the llms-full.txt share may change in later runs. Having all these items does not guarantee appearing in AI answers.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows your llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and adds your company facts to structured data. Agencies that want to roll this out across client sites can see the [partner programme](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Do Portuguese agency sites use llms.txt?", a: "26.1% (12) of the 46 reached sites had one. That is not significantly different from the US (23.1%), Spain (31.9%) or Brazil (34.1%), and higher than Japan (13.4%) (November 2026, agencies' own websites)." },
        { q: "Why is llms-full.txt so common?", a: "This survey cannot tell. Portugal's 10.9% (5 sites) is the highest of 18 countries, but five is a small number and may change in later runs." },
        { q: "How many block AI crawlers?", a: "Only 27 Portuguese sites had a robots.txt. We do not publish groups under 30, so we do not report a blocking rate for Portugal. See the table for other countries." },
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
      footnote: "Research by Nurevo AEO (Bestie.合同会社). WordPress is a trademark of the WordPress Foundation. Individual companies and domains are not published.",
    },
  },
};
