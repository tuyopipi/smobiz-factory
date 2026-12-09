// Content page: research report. Structured data (JSON-LD / microdata) on the
// home pages of web design agencies' own websites: types used, how often it is
// broken, WordPress vs not, SEO plugin, country, and the sites the agencies
// link to from their works pages. November 2026 data.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json, whose percentages match).
// Do not add a figure that is not in that data. The raw file holds company names
// and domains: never publish them, nor any group under 30 sites.
// Definitions follow survey.js: "has JSON-LD" = at least one
// <script type="application/ld+json"> on the home page; "broken" = at least one
// of those blocks fails JSON.parse; "Organization-type" = an @type matching
// Organization|LocalBusiness|Corporation|ProfessionalService (nested included);
// SEO plugin = the first of yoast / rank-math / aioseo / seopress / slim seo
// whose string appears in the home page HTML of a WordPress site.
// "Excl. HTTP 202": 1,477 overseas home pages answered with status 202 (none had
// JSON-LD, microdata or WordPress markers); Japan had none. The country table
// uses the base without 202 (every group still has 30+ sites).
// Linked sites = survey.js clientsOf()/lite(): up to 3 external sites linked
// from the agency's works pages, "has JSON-LD" judged the same way; counted per
// agency–site pair. Chi-square (2x2, no correction): Japan vs overseas excl. 202
// for JSON-LD and FAQPage p<0.001; linked sites by agency JSON-LD p<0.001 in
// Japan and overseas.
// First drafted in PR #89 (2026-11-13, unmerged); republished 2026-12-09 with
// the HTTP 202 base, the per-country base without 202 and the linked-site section.

const C = {
  FR: ["フランス", "France"], SG: ["シンガポール", "Singapore"], PH: ["フィリピン", "Philippines"], IN: ["インド", "India"],
  NL: ["オランダ", "Netherlands"], AU: ["オーストラリア", "Australia"], HK: ["香港", "Hong Kong"], US: ["アメリカ", "United States"],
  GB: ["イギリス", "United Kingdom"], CA: ["カナダ", "Canada"], ZA: ["南アフリカ", "South Africa"], BR: ["ブラジル", "Brazil"],
  NZ: ["ニュージーランド", "New Zealand"], IE: ["アイルランド", "Ireland"], ES: ["スペイン", "Spain"], TW: ["台湾", "Taiwan"],
  JP: ["日本", "Japan"], IT: ["イタリア", "Italy"], KR: ["韓国", "South Korea"], CO: ["コロンビア", "Colombia"],
  MX: ["メキシコ", "Mexico"], AR: ["アルゼンチン", "Argentina"], PT: ["ポルトガル", "Portugal"], MY: ["マレーシア", "Malaysia"],
  CL: ["チリ", "Chile"],
};
// [country, reached, of which HTTP 202, JSON-LD, Organization-type, FAQPage] — rates exclude 202
const COUNTRY = [
  ["FR", "405", "7", "91.7%", "82.7%", "13.3%"],
  ["SG", "641", "47", "87.2%", "79.1%", "16.2%"],
  ["PH", "241", "16", "85.8%", "79.1%", "12.9%"],
  ["IN", "1,554", "23", "85.6%", "77.5%", "14.8%"],
  ["NL", "127", "15", "83.9%", "66.1%", "4.5%"],
  ["AU", "1,719", "250", "83.5%", "72.8%", "12.0%"],
  ["HK", "79", "14", "81.5%", "75.4%", "12.3%"],
  ["US", "4,472", "671", "81.1%", "69.9%", "7.3%"],
  ["GB", "942", "140", "80.8%", "70.0%", "9.4%"],
  ["CA", "908", "122", "78.6%", "70.1%", "9.3%"],
  ["ZA", "389", "16", "77.7%", "69.7%", "9.9%"],
  ["BR", "261", "9", "77.4%", "70.6%", "13.9%"],
  ["NZ", "417", "37", "77.1%", "69.7%", "8.2%"],
  ["IE", "266", "43", "74.9%", "65.0%", "8.1%"],
  ["ES", "248", "14", "73.1%", "66.7%", "13.2%"],
  ["TW", "60", "1", "71.2%", "66.1%", "16.9%"],
  ["JP", "2,486", "0", "69.4%", "58.9%", "3.9%"],
  ["IT", "110", "25", "63.5%", "57.6%", "3.5%"],
  ["KR", "36", "1", "62.9%", "54.3%", "8.6%"],
  ["CO", "81", "2", "62.0%", "58.2%", "16.5%"],
  ["MX", "116", "12", "61.5%", "57.7%", "11.5%"],
  ["AR", "76", "2", "59.5%", "55.4%", "8.1%"],
  ["PT", "46", "1", "57.8%", "57.8%", "15.6%"],
  ["MY", "80", "2", "52.6%", "48.7%", "14.1%"],
  ["CL", "50", "7", "46.5%", "44.2%", "16.3%"],
];
const countryRows = (i) => COUNTRY.map(([k, ...v]) => [C[k][i], ...v]);

// [@type, Japan, overseas (all), overseas excl. 202]
const TYPE_ROWS = [
  ["WebSite", "63.0%", "68.0%", "76.4%"], ["Organization", "54.4%", "59.7%", "67.1%"], ["BreadcrumbList", "43.4%", "42.9%", "48.2%"],
  ["WebPage", "34.4%", "60.8%", "68.3%"], ["ImageObject", "38.3%", "57.4%", "64.6%"], ["PostalAddress", "16.4%", "28.0%", "31.4%"],
  ["Person", "10.2%", "18.0%", "20.2%"], ["ContactPoint", "6.5%", "15.6%", "17.6%"], ["LocalBusiness", "5.4%", "12.3%", "13.9%"],
  ["ProfessionalService", "5.6%", "11.9%", "13.3%"], ["OpeningHoursSpecification", "4.8%", "9.6%", "10.8%"], ["FAQPage", "3.9%", "9.4%", "10.5%"],
  ["Article", "2.5%", "9.6%", "10.8%"], ["Service", "3.5%", "7.9%", "8.8%"], ["AggregateRating", "0.2%", "6.2%", "6.9%"], ["Product", "0.1%", "1.5%", "1.7%"],
];

const MAIN_JA = {
  head: ["項目", "日本（2,486件）", "海外（13,352件）", "海外・202を除く（11,875件）"],
  rows: [
    ["構造化データ（JSON-LD）がある", "1,726件（69.4%）", "9,615件（72.0%）", "9,615件（81.0%）"],
    ["Organization系の型がある", "1,464件（58.9%）", "8,489件（63.6%）", "8,489件（71.5%）"],
    ["住所（PostalAddress）がある", "407件（16.4%）", "3,734件（28.0%）", "3,734件（31.4%）"],
    ["LocalBusiness がある", "135件（5.4%）", "1,647件（12.3%）", "1,647件（13.9%）"],
    ["FAQPage がある", "96件（3.9%）", "1,249件（9.4%）", "1,249件（10.5%）"],
    ["microdata（schema.org）がある", "193件（7.8%）", "2,618件（19.6%）", "2,618件（22.0%）"],
    ["JSON-LD も microdata もない", "714件（28.7%）", "3,535件（26.5%）", "2,058件（17.3%）"],
    ["壊れたJSON-LDを含む（JSON-LDがあるサイト中）", "29 / 1,726件（1.7%）", "177 / 9,615件（1.8%）", "177 / 9,615件（1.8%）"],
  ],
  caption: "トップページに到達できたWeb制作会社の自社サイト。「202を除く」はトップページが HTTP 202 を返した1,477件を除いた値（日本は該当なし）。2026年11月12日集計。",
};
const MAIN_EN = {
  head: ["Item", "Japan (2,486)", "Outside Japan (13,352)", "Outside Japan excl. 202 (11,875)"],
  rows: [
    ["Has structured data (JSON-LD)", "1,726 (69.4%)", "9,615 (72.0%)", "9,615 (81.0%)"],
    ["Has an Organization-type node", "1,464 (58.9%)", "8,489 (63.6%)", "8,489 (71.5%)"],
    ["Has an address (PostalAddress)", "407 (16.4%)", "3,734 (28.0%)", "3,734 (31.4%)"],
    ["Has LocalBusiness", "135 (5.4%)", "1,647 (12.3%)", "1,647 (13.9%)"],
    ["Has FAQPage", "96 (3.9%)", "1,249 (9.4%)", "1,249 (10.5%)"],
    ["Has schema.org microdata", "193 (7.8%)", "2,618 (19.6%)", "2,618 (22.0%)"],
    ["Has neither JSON-LD nor microdata", "714 (28.7%)", "3,535 (26.5%)", "2,058 (17.3%)"],
    ["Includes broken JSON-LD (of sites with JSON-LD)", "29 / 1,726 (1.7%)", "177 / 9,615 (1.8%)", "177 / 9,615 (1.8%)"],
  ],
  caption: "Web design agencies' own websites whose home page could be reached. \"Excl. 202\" leaves out the 1,477 home pages that answered with HTTP status 202 (none in Japan). Aggregated 2026-11-12.",
};

const WP_JA = {
  head: ["区分", "件数", "JSON-LD", "Organization系", "FAQPage", "どちらもなし", "壊れ率"],
  rows: [
    ["日本・WordPress", "2,295", "72.9%", "61.8%", "3.9%", "25.2%", "1.7%"],
    ["日本・WordPress以外", "191", "28.3%", "23.6%", "3.1%", "71.2%", "1.9%"],
    ["海外・WordPress", "10,081", "92.5%", "81.5%", "11.4%", "5.6%", "1.9%"],
    ["海外・WordPress以外（202を除く）", "1,794", "16.4%", "15.3%", "5.3%", "83.1%", "1.4%"],
  ],
  caption: "「どちらもなし」は JSON-LD も microdata もないサイト。壊れ率の分母は各区分で JSON-LD があるサイト（日本・WordPress以外は54件、海外・WordPress以外は295件）。HTTP 202 を含めると海外・WordPress以外は3,271件で JSON-LD 9.0%。",
};
const WP_EN = {
  head: ["Group", "Sites", "JSON-LD", "Organization-type", "FAQPage", "Neither", "Broken"],
  rows: [
    ["Japan, WordPress", "2,295", "72.9%", "61.8%", "3.9%", "25.2%", "1.7%"],
    ["Japan, not WordPress", "191", "28.3%", "23.6%", "3.1%", "71.2%", "1.9%"],
    ["Outside Japan, WordPress", "10,081", "92.5%", "81.5%", "11.4%", "5.6%", "1.9%"],
    ["Outside Japan, not WordPress (excl. 202)", "1,794", "16.4%", "15.3%", "5.3%", "83.1%", "1.4%"],
  ],
  caption: "Neither = no JSON-LD and no microdata. The broken rate uses the sites in each group that have JSON-LD (54 for Japan, not WordPress; 295 for outside Japan, not WordPress). Including the HTTP 202 pages, outside Japan, not WordPress is 3,271 sites with JSON-LD on 9.0%.",
};

const PLUGIN_ROWS = [
  [["日本・All in One SEO", "Japan, All in One SEO"], "807", "95.0%", "93.1%", "3.3%", "1.2%"],
  [["日本・Yoast SEO", "Japan, Yoast SEO"], "331", "99.1%", "71.6%", "4.2%", "1.8%"],
  [["日本・Rank Math", "Japan, Rank Math"], "40", "92.5%", "92.5%", "12.5%", "2.7%"],
  [["日本・検出なし", "Japan, none detected"], "1,115", "48.3%", "35.2%", "3.9%", "2.2%"],
  [["海外・Yoast SEO", "Outside Japan, Yoast SEO"], "5,356", "99.0%", "80.1%", "9.0%", "1.8%"],
  [["海外・Rank Math", "Outside Japan, Rank Math"], "2,237", "99.4%", "99.1%", "17.5%", "1.3%"],
  [["海外・All in One SEO", "Outside Japan, All in One SEO"], "614", "98.0%", "97.2%", "8.1%", "1.0%"],
  [["海外・SEOPress", "Outside Japan, SEOPress"], "76", "100.0%", "89.5%", "17.1%", "3.9%"],
  [["海外・検出なし", "Outside Japan, none detected"], "1,798", "62.0%", "58.0%", "12.1%", "3.3%"],
];
const pluginRows = (i) => PLUGIN_ROWS.map(([l, ...v]) => [l[i], ...v]);

const LINKED_JA = {
  head: ["制作会社の自社サイト", "制作会社の数", "リンク先サイト（到達）", "リンク先に JSON-LD あり", "割合"],
  rows: [
    ["日本・JSON-LD あり", "626", "1,220", "745", "61.1%"],
    ["日本・JSON-LD なし", "243", "488", "146", "29.9%"],
    ["海外・JSON-LD あり", "3,427", "5,980", "3,453", "57.7%"],
    ["海外・JSON-LD なし", "221", "368", "159", "43.2%"],
  ],
  caption: "リンク先サイト＝制作実績のページから自動で拾った外部サイト（1社につき最大3件、トップページに到達できたもの）。制作会社とリンク先の組で数えています。重複を除くと日本1,617サイト中865（53.5%）、海外5,010サイト中3,220（64.3%）に JSON-LD がありました。",
};
const LINKED_EN = {
  head: ["Agency's own site", "Agencies", "Linked sites (reached)", "Linked sites with JSON-LD", "Share"],
  rows: [
    ["Japan, has JSON-LD", "626", "1,220", "745", "61.1%"],
    ["Japan, no JSON-LD", "243", "488", "146", "29.9%"],
    ["Outside Japan, has JSON-LD", "3,427", "5,980", "3,453", "57.7%"],
    ["Outside Japan, no JSON-LD", "221", "368", "159", "43.2%"],
  ],
  caption: "Linked sites = external sites picked up automatically from the agency's works or portfolio pages (up to 3 per agency, home page reached). Counted per agency–site pair. Without duplicates: 865 of 1,617 sites in Japan (53.5%) and 3,220 of 5,010 elsewhere (64.3%) had JSON-LD.",
};

export default {
  slug: "research-structured-data-2026",
  targetQueries: [
    "構造化データ 導入率 調査",
    "JSON-LD 導入率 日本",
    "FAQPage 構造化データ 割合",
    "構造化データ エラー 割合",
    "structured data adoption survey 2026",
    "JSON-LD adoption by country",
    "schema markup usage statistics web agencies",
  ],
  related: ["research-japan-vs-overseas-2026", "research-wordpress-seo-plugins-2026", "local-business-schema-seo-plugins", "aeo-wordpress", "llms-txt"],
  locales: {
    ja: {
      title: "構造化データの導入率・壊れ率調査【制作会社15,838サイト】 | Nurevo",
      description: "Web制作会社の自社サイト15,838件を調査。JSON-LDは日本69.4%・海外81.0%（HTTP 202除く）、FAQPageは3.9%・10.5%、壊れたJSON-LDは1.7%。型・SEOプラグイン・25か国の表つき。",
      h1: "構造化データの導入率・種類・壊れ率：Web制作会社の自社サイト15,838件を調査（2026年11月）",
      lead: "国内外のWeb制作会社の自社サイト15,838件のトップページを調べたところ、構造化データ（JSON-LD）があったのは日本69.4%（2,486件中1,726件）、海外81.0%（トップページが HTTP 202 を返したサイトを除く11,875件中9,615件）でした。FAQPage は日本3.9%・海外10.5%、LocalBusiness は5.4%・13.9%で、日本は会社ごとの事実を書く型が少なめです。JSON-LD があるサイトのうち、JSON として読めない（壊れた）ブロックを含むのは日本1.7%・海外1.8%でした。",
      intro: [
        "公開：2026年12月9日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールを提供しており、構造化データを出す機能も持っているため、この分野に利害があります。",
        "同じ調査から、[日本と海外の比較](/ja/guide/research-japan-vs-overseas-2026)、[SEOプラグイン別レポート](/ja/guide/research-wordpress-seo-plugins-2026)、[llms.txt の導入率](/ja/guide/research-llms-txt-adoption-2026)も公開しています。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "トップページに構造化データ（JSON-LD）がある制作会社サイトは、日本69.4%（2,486件中1,726件）、海外72.0%（13,352件中9,615件）。HTTP 202 を返した1,477件を除くと海外は81.0%で、日本との差は11.6ポイントでした（p<0.001）。日本の69.4%は、30件以上ある25の国・地域の中で17番目です。",
            "差が大きいのは中身です。FAQPage は日本3.9%・海外10.5%、LocalBusiness は5.4%・13.9%、住所（PostalAddress）は16.4%・31.4%（海外は202を除く）。JSON-LD があるサイトのうち、壊れた（JSON として読めない）ブロックを含むのは日本1.7%（29件）、海外1.8%（177件）でした。",
            "日本の WordPress サイトでは、SEOプラグインが検出されたサイトの92.5〜99.1%に JSON-LD がある一方、検出されなかった1,115件では48.3%でした。また、自社サイトに JSON-LD がある国内制作会社の制作実績のリンク先サイトは61.1%に JSON-LD があり、自社サイトにない制作会社のリンク先（29.9%）の約2倍でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本3,352件（制作会社であることを確認できたもの）と海外20,335件、計23,687件。一般企業のサイト全体ではありません。",
            "到達：トップページを取得できたのは15,838件（日本2,486件、海外13,352件）。結果はこの15,838件についての数字です。海外のうち1,477件はトップページが HTTP 202 を返し、構造化データも WordPress の痕跡も1件も見られなかったため、実際のトップページとは違うページ（ボット確認など）を見ている可能性があります。主な比較では202を除いた値も載せています。",
            "取得したもの：各サイトのトップページ（あわせて /robots.txt、/llms.txt、/llms-full.txt）を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬から11月12日にかけて取得し、11月12日に集計しました。",
            "判定方法：トップページの <script type=\"application/ld+json\"> をすべて JSON として解析し、@type を入れ子も含めて数えました。1つでも解析できないブロックがあれば「壊れたJSON-LDを含む」としています。Organization系は @type に Organization・LocalBusiness・Corporation・ProfessionalService を含むもの。microdata は itemtype に schema.org の URL があるもの。WordPress とSEOプラグインは、トップページのHTMLに残る文字列（wp-content、yoast、rank-math、aioseo など）で判定しました。",
            "国は当社の収集リストでの所在国です。30件未満の区分は載せていません。差の検定はカイ二乗検定（2×2）です。",
          ],
        },
        {
          heading: "結果：日本と海外",
          paragraphs: ["JSON-LD がある割合は、海外全体では日本と2.6ポイント差ですが、HTTP 202 を除くと11.6ポイント差になります。住所・LocalBusiness・FAQPage・microdata は、いずれも海外（202を除く）が日本の1.9〜2.8倍でした。"],
          table: MAIN_JA,
        },
        {
          heading: "よく使われている型",
          paragraphs: [
            "日本も海外も WebSite・Organization・BreadcrumbList が上位です。WebPage・ImageObject は海外で多く、SEOプラグインが自動で出力する「グラフ」形式の構造化データの違いが表れているとみられます。会社の連絡先にあたる ContactPoint は日本6.5%・海外17.6%、口コミの評価（AggregateRating）は0.2%・6.9%でした（海外は202を除く）。",
          ],
          table: {
            head: ["@type", "日本", "海外", "海外・202を除く"],
            rows: TYPE_ROWS,
            caption: "トップページのJSON-LDに含まれる @type（入れ子を含む）があるサイトの割合。分母は日本2,486件、海外13,352件、海外・202を除く11,875件。",
          },
        },
        {
          heading: "壊れたJSON-LD",
          paragraphs: [
            "JSON-LD のブロック単位では、日本2,352個中34個（1.4%）、海外15,609個中193個（1.2%）が JSON として解析できませんでした。サイト単位では日本1.7%・海外1.8%で、JSON-LD がすべて壊れていて構造化データとして何も読めないサイトは日本9件（JSON-LD があるサイトの0.5%）、海外10件（0.1%）でした。壊れたJSON-LDを含むサイトの多く（日本29件中20件、海外177件中167件）は、ほかに正しく読めるブロックも持っていました。",
            "WordPress で SEOプラグインが検出されなかったサイトの壊れ率は日本2.2%・海外3.3%で、プラグインが検出されたサイト（1.0〜2.7%、SEOPress の3.9%を除く）よりやや高めでした。",
          ],
        },
        {
          heading: "WordPress とそれ以外",
          paragraphs: [
            "WordPress のサイトは JSON-LD がある割合が高く、海外では92.5%、日本では72.9%でした。WordPress 以外のサイトでは、日本28.3%・海外16.4%（202を除く）にとどまります。",
          ],
          table: WP_JA,
        },
        {
          heading: "SEOプラグイン別",
          paragraphs: [
            "WordPress のサイトで、SEOプラグインが検出されたサイトはどのプラグインでも9割以上に JSON-LD がありました。日本では All in One SEO が807件と最も多く、Organization系の型がある割合は93.1%です。プラグインが検出されなかった日本の WordPress サイト（1,115件）では JSON-LD は48.3%で、海外の同じ区分（62.0%）より低い値でした。FAQPage は、海外の Rank Math（17.5%）・SEOPress（17.1%）で多く見られました。",
          ],
          table: {
            head: ["WordPressのSEOプラグイン", "件数", "JSON-LD", "Organization系", "FAQPage", "壊れ率"],
            rows: pluginRows(0),
            caption: "WordPressのサイトのみ。プラグインはトップページのHTMLに残る名前で判定（30件未満の区分は省略）。壊れ率の分母は JSON-LD があるサイト。",
          },
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "到達30件以上の25の国・地域を、HTTP 202 を除いた JSON-LD の割合の順に並べました。上位はフランス（91.7%）、シンガポール（87.2%）、フィリピン（85.8%）。日本は17番目（69.4%）で、FAQPage（3.9%）はイタリア（3.5%）に次いで低い値でした。",
          ],
          table: {
            head: ["国・地域", "到達", "うち202", "JSON-LD", "Organization系", "FAQPage"],
            rows: countryRows(0),
            caption: "到達できたWeb制作会社の自社サイト。割合は HTTP 202 を返したサイトを除いた値。30件未満の国・地域は省略。",
          },
        },
        {
          heading: "制作実績のリンク先サイト",
          paragraphs: [
            "制作実績のページからリンクしている外部サイト（お客様のサイトとみられるもの）も、トップページの JSON-LD を同じ方法で確認しました。自社サイトに JSON-LD がある制作会社のリンク先は、日本で61.1%、海外で57.7%に JSON-LD があり、自社サイトにない制作会社のリンク先（29.9%・43.2%）より高い割合でした（いずれも p<0.001）。",
            "これは同時に見られるという事実で、どちらが原因かは示しません。リンク先がその制作会社の作ったサイトとは限らず、公開後に別の会社が手を入れている場合もあります。",
          ],
          table: LINKED_JA,
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイトの69.4%（2,486件中1,726件）がトップページに構造化データ（JSON-LD）を入れていた。海外は81.0%（HTTP 202 を除く）だった（Nurevo AEO 調査、2026年11月）。",
            "FAQPage の構造化データがある制作会社サイトは、日本3.9%・海外10.5%だった（Nurevo AEO 調査、2026年11月）。",
            "JSON-LD を入れている制作会社サイトの1.7%（日本）・1.8%（海外）が、JSON として読めない壊れた構造化データを含んでいた（Nurevo AEO 調査、2026年11月）。",
            "SEOプラグインが検出されない国内の WordPress 制作会社サイトでは、JSON-LD がある割合は48.3%だった（Nurevo AEO 調査、2026年11月）。",
            "自社サイトに JSON-LD がある国内Web制作会社の制作実績のリンク先サイトは61.1%に JSON-LD があり、自社サイトにない制作会社のリンク先（29.9%）の約2倍だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "トップページだけを見ています。下層ページ（会社概要、よくある質問など）に構造化データがあっても数えていません。",
            "JavaScript で後から入れる構造化データは、取得したHTMLに含まれないため数えていません。1サイトにつき記録した @type は最大40種類です。",
            "「壊れた」は JSON として解析できないものだけです。必須項目の不足や、schema.org の仕様・Google のリッチリザルトの要件に合っているかは検証していません。",
            "SEOプラグインはHTMLに残る名前で判定しており、名前を出さない設定や、別のプラグイン・テーマが出力する構造化データは区別できません。",
            "HTTP 202 を返した1,477件は実際のトップページとは違うページを見ている可能性があり、202以外でもボット確認のページなどが混じっている可能性はあります。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。制作会社のリストは当社が集めたもので、すべてを網羅していません。各サイト1回の取得で、到達できなかったサイトは含みません。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。JSON-LD の多くは SEOプラグインが自動で出力しているものとみられ、日本で差が出ているのは、プラグインを使っていない WordPress サイトと、住所・営業時間・よくある質問のように会社ごとに中身を入れる必要がある型でした。構造化データがあっても AI の回答に必ず登場するわけではありませんが（当社の[別の調査](/ja/guide/aeo-signals-ai-answers-study)では、サイト側の対策と登場率の関係は見られませんでした）、会社の事実を機械が正しく読めるようにする基本として、自社とお客様のサイトで一度確認しておく価値はあると考えています。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、構造化データ・llms.txt・AIクローラーの許可状況を確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で、SEOプラグインの出力と重複させずに会社情報の構造化データと llms.txt を出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "Web制作会社のサイトで構造化データはどのくらい使われていますか？", a: "この調査では、トップページに JSON-LD があったのは日本の制作会社サイトの69.4%（2,486件中1,726件）、海外の81.0%（HTTP 202 を除く11,875件中9,615件）でした（2026年11月）。" },
        { q: "FAQPage の構造化データはどのくらい普及していますか？", a: "日本の制作会社サイトの3.9%（96件）、海外の10.5%（HTTP 202 を除く、1,249件）でした。トップページだけの数字です。" },
        { q: "構造化データが壊れているサイトはどのくらいありますか？", a: "JSON-LD があるサイトのうち、JSON として読めないブロックを含むのは日本1.7%・海外1.8%でした。仕様に合っているかまでは検証していません。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」とこのページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "あなたのサイトの構造化データを確認",
        body: "無料チェックで、構造化データ・llms.txt・AIクローラーの許可状況が分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。記載の社名・サービス名は各社の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "Structured Data Adoption: 15,838 Agency Sites (2026) | Nurevo",
      description: "15,838 web agency home pages: JSON-LD on 69.4% in Japan and 81.0% elsewhere (excl. HTTP 202), FAQPage on 3.9% and 10.5%. By type, plugin, 25 countries.",
      h1: "Structured data adoption, types and errors: 15,838 web design agency websites (November 2026)",
      lead: "We examined the home pages of 15,838 websites of web design agencies in Japan and elsewhere. 69.4% of Japanese agency sites (1,726 of 2,486) had structured data (JSON-LD), against 81.0% of agency sites outside Japan (9,615 of 11,875, leaving out home pages that answered with HTTP 202). FAQPage appeared on 3.9% and 10.5%, LocalBusiness on 5.4% and 13.9%. Among sites with JSON-LD, 1.7% (Japan) and 1.8% (elsewhere) included a block that cannot be parsed.",
      intro: [
        "Published 2026-12-09. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools, including one that outputs structured data, and so has an interest in this topic.",
        "From the same survey: [Japan vs other countries](/guide/research-japan-vs-overseas-2026), [results by SEO plugin](/guide/research-wordpress-seo-plugins-2026) and [llms.txt adoption](/guide/research-llms-txt-adoption-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "JSON-LD structured data is on the home page of 69.4% of Japanese agency websites (1,726 / 2,486) and 72.0% of those outside Japan (9,615 / 13,352). Leaving out the 1,477 home pages that answered with HTTP 202, the figure outside Japan is 81.0%, 11.6 points above Japan (p<0.001). Japan ranks 17th of the 25 countries and regions with at least 30 sites.",
            "The gap is larger in what the markup contains: FAQPage on 3.9% vs 10.5%, LocalBusiness on 5.4% vs 13.9%, PostalAddress on 16.4% vs 31.4% (outside Japan excl. 202). Of sites with JSON-LD, 1.7% in Japan (29) and 1.8% elsewhere (177) include a block that is not valid JSON.",
            "Among Japanese WordPress sites, 92.5% to 99.1% of those with a detected SEO plugin have JSON-LD, against 48.3% of the 1,115 with none detected. Sites linked from the works pages of Japanese agencies whose own site has JSON-LD have it 61.1% of the time, about twice the rate for agencies without it (29.9%).",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: the company websites of web design agencies: 3,352 in Japan (confirmed as agencies) and 20,335 elsewhere, 23,687 in total. This is not a sample of all business websites.",
            "Reached: the home page could be fetched for 15,838 (2,486 in Japan, 13,352 elsewhere). All results refer to these sites. Outside Japan, 1,477 home pages answered with HTTP 202 and showed no structured data and no WordPress markers at all, so we may have been served something other than the real home page (a bot check, for example). The main comparisons also show figures without them.",
            "Fetched: each site's home page (plus /robots.txt, /llms.txt and /llms-full.txt), once each (User-Agent: NurevoSurvey/1.0), between early November and 2026-11-12, aggregated on 2026-11-12.",
            "How things were judged: every <script type=\"application/ld+json\"> on the home page was parsed as JSON and its @type values counted, nested ones included. A site counts as having broken JSON-LD if any block fails to parse. Organization-type means an @type containing Organization, LocalBusiness, Corporation or ProfessionalService. Microdata means an itemtype with a schema.org URL. WordPress and SEO plugins were identified from strings in the home page HTML (wp-content, yoast, rank-math, aioseo and so on).",
            "Country is the agency's country in our collection list. Groups under 30 sites are not shown. Differences were tested with a 2x2 chi-square test.",
          ],
        },
        {
          heading: "Results: Japan and elsewhere",
          paragraphs: ["Against all sites outside Japan, the JSON-LD gap is 2.6 points; without the HTTP 202 pages it is 11.6 points. Address, LocalBusiness, FAQPage and microdata are each 1.9 to 2.8 times as common outside Japan (excl. 202)."],
          table: MAIN_EN,
        },
        {
          heading: "Most common types",
          paragraphs: [
            "In both groups WebSite, Organization and BreadcrumbList lead. WebPage and ImageObject are more common outside Japan, which likely reflects the \"graph\" output that SEO plugins generate automatically. ContactPoint appears on 6.5% in Japan vs 17.6% elsewhere, and AggregateRating on 0.2% vs 6.9% (excl. 202).",
          ],
          table: {
            head: ["@type", "Japan", "Outside Japan", "Outside Japan excl. 202"],
            rows: TYPE_ROWS,
            caption: "Share of sites whose home page JSON-LD includes the @type (nested included). Base: 2,486 sites in Japan, 13,352 elsewhere, 11,875 elsewhere excl. 202.",
          },
        },
        {
          heading: "Broken JSON-LD",
          paragraphs: [
            "Counted per block, 34 of 2,352 JSON-LD blocks in Japan (1.4%) and 193 of 15,609 elsewhere (1.2%) could not be parsed as JSON. Per site, the rates are 1.7% and 1.8%. Sites where every JSON-LD block was broken, so that no structured data could be read at all, numbered 9 in Japan (0.5% of sites with JSON-LD) and 10 elsewhere (0.1%). Most sites with a broken block (20 of 29 in Japan, 167 of 177 elsewhere) also had at least one block that parsed correctly.",
            "WordPress sites with no SEO plugin detected had a broken rate of 2.2% in Japan and 3.3% elsewhere, slightly above sites with a detected plugin (1.0% to 2.7%, SEOPress at 3.9% aside).",
          ],
        },
        {
          heading: "WordPress and other platforms",
          paragraphs: [
            "WordPress sites are much more likely to have JSON-LD: 92.5% outside Japan and 72.9% in Japan. Among sites not on WordPress, the share is 28.3% in Japan and 16.4% elsewhere (excl. 202).",
          ],
          table: WP_EN,
        },
        {
          heading: "By SEO plugin",
          paragraphs: [
            "On WordPress, more than 90% of sites with any detected SEO plugin have JSON-LD. In Japan, All in One SEO is the most common (807 sites), and 93.1% of those have an Organization-type node. Japanese WordPress sites with no plugin detected (1,115) have JSON-LD 48.3% of the time, against 62.0% for the same group outside Japan. FAQPage is most common with Rank Math (17.5%) and SEOPress (17.1%) outside Japan.",
          ],
          table: {
            head: ["WordPress SEO plugin", "Sites", "JSON-LD", "Organization-type", "FAQPage", "Broken"],
            rows: pluginRows(1),
            caption: "WordPress sites only. The plugin is identified from its name in the home page HTML (groups under 30 sites omitted). The broken rate uses sites with JSON-LD.",
          },
        },
        {
          heading: "By country or region",
          paragraphs: [
            "The 25 countries and regions with at least 30 reachable sites, ordered by JSON-LD share without the HTTP 202 pages. France (91.7%), Singapore (87.2%) and the Philippines (85.8%) lead. Japan ranks 17th (69.4%), and its FAQPage share (3.9%) is the second lowest, above only Italy (3.5%).",
          ],
          table: {
            head: ["Country or region", "Reached", "Of which 202", "JSON-LD", "Organization-type", "FAQPage"],
            rows: countryRows(1),
            caption: "Web design agencies' own websites that could be reached. Shares leave out sites that answered with HTTP 202. Countries and regions under 30 sites omitted.",
          },
        },
        {
          heading: "Sites linked from agencies' works pages",
          paragraphs: [
            "We also checked the home pages of external sites linked from each agency's works or portfolio pages (most likely client sites), judging JSON-LD the same way. Where the agency's own site has JSON-LD, 61.1% (Japan) and 57.7% (elsewhere) of linked sites have it too, against 29.9% and 43.2% where the agency's site has none (p<0.001 in both).",
            "This shows co-occurrence only, not which causes which. A linked site was not necessarily built by that agency, and others may have changed it since.",
          ],
          table: LINKED_EN,
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "69.4% of Japanese web design agency websites (1,726 of 2,486) had JSON-LD structured data on the home page, against 81.0% of agency sites elsewhere, excluding HTTP 202 responses (Nurevo AEO survey, November 2026).",
            "FAQPage structured data appeared on 3.9% of Japanese and 10.5% of non-Japanese web agency websites (Nurevo AEO survey, November 2026).",
            "1.7% (Japan) and 1.8% (elsewhere) of web agency websites with JSON-LD included structured data that is not valid JSON (Nurevo AEO survey, November 2026).",
            "In France, 91.7% of web design agency websites had JSON-LD on the home page, the highest of 25 countries and regions surveyed (Nurevo AEO survey, November 2026).",
            "Sites linked from the works pages of Japanese web agencies whose own site has JSON-LD had JSON-LD 61.1% of the time, against 29.9% for agencies without it (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "Only the home page was examined. Structured data on inner pages (about, FAQ and so on) is not counted.",
            "Structured data injected by JavaScript after load is not in the fetched HTML and is not counted. Up to 40 @type values were recorded per site.",
            "\"Broken\" means only that the block is not valid JSON. We did not check required properties, conformance with schema.org, or Google's rich result requirements.",
            "SEO plugins were identified by their names in the HTML. Plugins configured not to show their name, and structured data from other plugins or themes, cannot be told apart.",
            "The 1,477 HTTP 202 responses may not be the real home page, and bot-check pages may also be mixed in among other responses.",
            "The population is web design agencies' own websites, not businesses in general. The agency list is our own and not exhaustive. One fetch per site; unreachable sites are excluded.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. Much JSON-LD appears to be generated automatically by SEO plugins. Where Japan falls behind is WordPress sites without such a plugin, and types that need company-specific content, such as address, opening hours and FAQs. Structured data does not guarantee appearing in AI answers (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance), but we think it is worth checking on your own and your clients' sites as a basis for machines reading a company's facts correctly.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows structured data, llms.txt and AI crawler access. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) adds company structured data and an llms.txt without duplicating your SEO plugin's output. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "How common is structured data on web agency websites?", a: "In this survey, 69.4% of Japanese web design agency websites (1,726 of 2,486) and 81.0% of agency websites elsewhere (9,615 of 11,875, excluding HTTP 202 responses) had JSON-LD on the home page (November 2026)." },
        { q: "How common is FAQPage structured data?", a: "It was on 3.9% of Japanese agency sites (96) and 10.5% of those elsewhere (1,249, excluding HTTP 202 responses), counting home pages only." },
        { q: "How many sites have broken structured data?", a: "Of sites with JSON-LD, 1.7% in Japan and 1.8% elsewhere included a block that is not valid JSON. We did not check conformance with the schema.org specification." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's structured data",
        body: "The free check shows your structured data, llms.txt and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). Product and company names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
