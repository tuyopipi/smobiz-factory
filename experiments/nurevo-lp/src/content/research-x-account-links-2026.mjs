// Content page: research report. Links from the home page to an X (Twitter)
// account on web design agencies' own websites, Japan and 24 other countries,
// November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; summary_2026-11-12.json is the same run). Do not add a figure
// that is not in that data. The raw file holds company names, domains and X
// handles: never publish them, nor any group under 30 sites.
// Definitions follow survey.js home(): "X link" = the home page HTML contains
// a link to twitter.com/<handle> or x.com/<handle> (intent, share, home,
// search, hashtag and i/ paths excluded; first match only). Base = sites whose
// home page returned HTTP 200 (14,361: Japan 2,486, elsewhere 11,875); the
// 1,477 HTTP 202 responses outside Japan carry no HTML and are excluded
// (including them gives 32.5% outside Japan). "Organization-type" = r.org
// (JSON-LD @type matching Organization|LocalBusiness|Corporation|
// ProfessionalService). Six-item score = survey.js score().
// Chi-square (2x2, no correction): Japan vs elsewhere p<0.001; WordPress only
// p<0.001; non-WordPress p<0.001; Tokyo vs other prefectures p=0.18;
// Japan Yoast vs no plugin detected p=0.011, AIOSEO vs none p=0.98.
// Shared handles: 4,920 sites link 4,882 distinct handles; only 2 handles
// appear on 3+ sites (6 sites), so theme/template accounts are rare.

const C = {
  IN: ["インド", "India"], SG: ["シンガポール", "Singapore"], GB: ["イギリス", "United Kingdom"], US: ["アメリカ", "United States"],
  PH: ["フィリピン", "Philippines"], CA: ["カナダ", "Canada"], ZA: ["南アフリカ", "South Africa"], IE: ["アイルランド", "Ireland"],
  AU: ["オーストラリア", "Australia"], NZ: ["ニュージーランド", "New Zealand"], ES: ["スペイン", "Spain"], JP: ["日本", "Japan"],
  CO: ["コロンビア", "Colombia"], BR: ["ブラジル", "Brazil"], AR: ["アルゼンチン", "Argentina"], FR: ["フランス", "France"],
  MX: ["メキシコ", "Mexico"], MY: ["マレーシア", "Malaysia"], PT: ["ポルトガル", "Portugal"], KR: ["韓国", "South Korea"],
  NL: ["オランダ", "Netherlands"], IT: ["イタリア", "Italy"], HK: ["香港", "Hong Kong"], CL: ["チリ", "Chile"], TW: ["台湾", "Taiwan"],
};
const COUNTRY = [
  ["IN", "1,531", "862", "56.3%"],
  ["SG", "594", "319", "53.7%"],
  ["GB", "802", "323", "40.3%"],
  ["US", "3,801", "1,451", "38.2%"],
  ["PH", "225", "85", "37.8%"],
  ["CA", "786", "270", "34.4%"],
  ["ZA", "373", "122", "32.7%"],
  ["IE", "223", "71", "31.8%"],
  ["AU", "1,469", "416", "28.3%"],
  ["NZ", "380", "106", "27.9%"],
  ["ES", "234", "63", "26.9%"],
  ["JP", "2,486", "574", "23.1%"],
  ["CO", "79", "18", "22.8%"],
  ["BR", "252", "56", "22.2%"],
  ["AR", "74", "14", "18.9%"],
  ["FR", "398", "74", "18.6%"],
  ["MX", "104", "19", "18.3%"],
  ["MY", "78", "14", "17.9%"],
  ["PT", "45", "8", "17.8%"],
  ["KR", "35", "6", "17.1%"],
  ["NL", "112", "17", "15.2%"],
  ["IT", "85", "12", "14.1%"],
  ["HK", "65", "9", "13.8%"],
  ["CL", "43", "3", "7.0%"],
  ["TW", "59", "3", "5.1%"],
];
const countryRows = (i) => COUNTRY.map(([k, n, l, s]) => [C[k][i], n, l, s]);

const MAIN_JA = {
  head: ["区分", "Xへのリンクあり", "割合"],
  rows: [
    ["日本：全体", "574 / 2,486", "23.1%"],
    ["日本：WordPress", "546 / 2,295", "23.8%"],
    ["日本：WordPress 以外", "28 / 191", "14.7%"],
    ["海外：全体", "4,346 / 11,875", "36.6%"],
    ["海外：WordPress", "4,224 / 10,081", "41.9%"],
    ["海外：WordPress 以外", "122 / 1,794", "6.8%"],
  ],
  caption: "分母：トップページがHTTP 200で返ったWeb制作会社の自社サイト14,361件。海外でHTTP 202（中身なし）を返した1,477件は除外（含めると海外32.5%）。2026年11月12日集計。",
};
const MAIN_EN = {
  head: ["Group", "Links to X", "Share"],
  rows: [
    ["Japan: all", "574 / 2,486", "23.1%"],
    ["Japan: WordPress", "546 / 2,295", "23.8%"],
    ["Japan: not WordPress", "28 / 191", "14.7%"],
    ["Outside Japan: all", "4,346 / 11,875", "36.6%"],
    ["Outside Japan: WordPress", "4,224 / 10,081", "41.9%"],
    ["Outside Japan: not WordPress", "122 / 1,794", "6.8%"],
  ],
  caption: "Base: 14,361 web design agency websites whose home page returned HTTP 200. The 1,477 sites outside Japan that returned HTTP 202 (no content) are excluded; including them gives 32.5% outside Japan. Aggregated 2026-11-12.",
};

const WITH_JA = {
  head: ["項目", "日本：Xリンクあり", "日本：なし", "海外：Xリンクあり", "海外：なし"],
  rows: [
    ["件数", "574", "1,912", "4,346", "7,529"],
    ["JSON-LD がある", "77.9%", "66.9%", "94.2%", "73.3%"],
    ["Organization 系の構造化データ", "68.3%", "56.1%", "84.7%", "63.9%"],
    ["llms.txt がある", "19.2%", "11.7%", "37.1%", "25.4%"],
    ["og:title がある", "89.7%", "78.8%", "94.2%", "74.0%"],
    ["canonical がある", "91.6%", "82.5%", "97.7%", "79.1%"],
    ["6項目すべて", "15.0%", "9.0%", "32.1%", "20.1%"],
    ["6項目の平均", "4.42", "3.94", "4.99", "3.90"],
  ],
  caption: "どの行もXリンクあり・なしの差はカイ二乗検定で p<0.001。同時に見られるという事実で、どちらが原因かは示しません。6項目＝llms.txt・JSON-LD・Organization/LocalBusiness・主要AIボットを拒否していない robots.txt・meta description・canonical。",
};
const WITH_EN = {
  head: ["Item", "Japan: links to X", "Japan: no link", "Elsewhere: links to X", "Elsewhere: no link"],
  rows: [
    ["Sites", "574", "1,912", "4,346", "7,529"],
    ["Has JSON-LD", "77.9%", "66.9%", "94.2%", "73.3%"],
    ["Organization-type structured data", "68.3%", "56.1%", "84.7%", "63.9%"],
    ["Has llms.txt", "19.2%", "11.7%", "37.1%", "25.4%"],
    ["Has og:title", "89.7%", "78.8%", "94.2%", "74.0%"],
    ["Has canonical", "91.6%", "82.5%", "97.7%", "79.1%"],
    ["All six items", "15.0%", "9.0%", "32.1%", "20.1%"],
    ["Six-item average", "4.42", "3.94", "4.99", "3.90"],
  ],
  caption: "Every row differs between sites with and without an X link at p<0.001 (chi-square). This shows co-occurrence only, not which causes which. Six items = llms.txt, JSON-LD, Organization/LocalBusiness, a robots.txt that does not block the main AI bots, meta description, canonical.",
};

const SCORE_JA = {
  head: ["6項目の点数", "日本：件数", "日本：Xリンクあり", "海外：件数", "海外：Xリンクあり"],
  rows: [
    ["0点", "40", "0（0%）", "1,187", "4（0.3%）"],
    ["1点", "120", "8（6.7%）", "280", "25（8.9%）"],
    ["2点", "265", "41（15.5%）", "547", "140（25.6%）"],
    ["3点", "384", "85（22.1%）", "438", "145（33.1%）"],
    ["4点", "380", "93（24.5%）", "1,658", "618（37.3%）"],
    ["5点", "1,039", "261（25.1%）", "4,854", "2,020（41.6%）"],
    ["6点", "258", "86（33.3%）", "2,911", "1,394（47.9%）"],
  ],
  caption: "海外の0点1,187件の多くは、HTMLに項目がほとんど見つからないページ（JavaScriptで中身を出すサイトなど）です。",
};
const SCORE_EN = {
  head: ["Six-item score", "Japan: sites", "Japan: links to X", "Elsewhere: sites", "Elsewhere: links to X"],
  rows: [
    ["0", "40", "0 (0%)", "1,187", "4 (0.3%)"],
    ["1", "120", "8 (6.7%)", "280", "25 (8.9%)"],
    ["2", "265", "41 (15.5%)", "547", "140 (25.6%)"],
    ["3", "384", "85 (22.1%)", "438", "145 (33.1%)"],
    ["4", "380", "93 (24.5%)", "1,658", "618 (37.3%)"],
    ["5", "1,039", "261 (25.1%)", "4,854", "2,020 (41.6%)"],
    ["6", "258", "86 (33.3%)", "2,911", "1,394 (47.9%)"],
  ],
  caption: "Most of the 1,187 zero-score pages outside Japan show almost none of the items in their HTML (for example, pages rendered by JavaScript).",
};

const PLUGIN_JA = {
  head: ["SEOプラグイン", "日本：Xリンクあり", "日本：割合", "海外：Xリンクあり", "海外：割合"],
  rows: [
    ["Yoast SEO", "97 / 331", "29.3%", "2,224 / 5,356", "41.5%"],
    ["Rank Math", "14 / 40", "35.0%", "1,004 / 2,237", "44.9%"],
    ["All in One SEO（AIOSEO）", "182 / 807", "22.6%", "271 / 614", "44.1%"],
    ["検出なし", "251 / 1,115", "22.5%", "692 / 1,798", "38.5%"],
  ],
  caption: "WordPress のサイトのみ。プラグインはトップページのHTMLに残る名前で判定（Yoast → Rank Math → AIOSEO → SEOPress → Slim SEO の順で1つ）。SEOPress・Slim SEO は日本で30件未満のため省略。",
};
const PLUGIN_EN = {
  head: ["SEO plugin", "Japan: links to X", "Japan: share", "Elsewhere: links to X", "Elsewhere: share"],
  rows: [
    ["Yoast SEO", "97 / 331", "29.3%", "2,224 / 5,356", "41.5%"],
    ["Rank Math", "14 / 40", "35.0%", "1,004 / 2,237", "44.9%"],
    ["All in One SEO (AIOSEO)", "182 / 807", "22.6%", "271 / 614", "44.1%"],
    ["None detected", "251 / 1,115", "22.5%", "692 / 1,798", "38.5%"],
  ],
  caption: "WordPress sites only. The plugin is identified by its name in the home page HTML (first of Yoast → Rank Math → AIOSEO → SEOPress → Slim SEO). SEOPress and Slim SEO have fewer than 30 sites in Japan and are omitted.",
};

export default {
  slug: "research-x-account-links-2026",
  targetQueries: [
    "制作会社 サイト SNS リンク 調査",
    "ホームページ X Twitter リンク 割合",
    "公式アカウント サイト リンク AI検索",
    "企業サイト SNS 連携 割合 2026",
    "web design agency websites linking to X Twitter",
    "share of websites linking to social media accounts 2026",
    "X Twitter link homepage survey by country",
  ],
  related: ["company-profile-page-ai-search", "fix-business-listings-ai-search", "local-business-schema-seo-plugins", "research-japan-vs-overseas-2026", "research-llms-txt-adoption-2026"],
  locales: {
    ja: {
      title: "公式Xへのリンクは日本23.1%・海外36.6%【制作会社14,361サイト調査】 | Nurevo",
      description: "Web制作会社の自社サイト14,361件のトップページを調査。X（旧Twitter）のアカウントへのリンクがあったのは日本23.1%、海外36.6%。25か国の比較、構造化データ・llms.txt との関係、方法と限界。",
      h1: "トップページから公式X（旧Twitter）へのリンクがあるか：Web制作会社の自社サイト14,361件を調査（2026年11月）",
      lead: "国内外のWeb制作会社の自社サイト14,361件のトップページを調べたところ、X（旧Twitter）のアカウントへのリンクがあったのは日本で23.1%（2,486件中574件）、海外で36.6%（11,875件中4,346件）でした。Xへのリンクがあるサイトは、構造化データや llms.txt などほかの項目もそろっている割合が高い傾向がありました。",
      intro: [
        "公開：2026年12月19日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールを提供しており、この分野に利害があります。",
        "AIや検索エンジンは、サイト・SNS・地図などに散らばった情報が同じ会社のものかを手がかりを重ねて判断すると考えられています。サイトから公式アカウントへリンクしているかは、その手がかりの1つです。この調査では、測りやすいXへのリンクに絞って数えました。会社情報の書き方は[会社概要ページのガイド](/ja/guide/company-profile-page-ai-search)に、日本と海外の全体の比較は[日本と海外の比較レポート](/ja/guide/research-japan-vs-overseas-2026)にまとめています。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "トップページにXのアカウントへのリンクがあったWeb制作会社サイトは、日本23.1%（2,486件中574件）、海外36.6%（11,875件中4,346件）でした（p<0.001）。WordPress のサイトどうしでも日本23.8%、海外41.9%です。",
            "30件以上ある25か国・地域では、インド56.3%、シンガポール53.7%、イギリス40.3%、アメリカ38.2%が高く、日本は12番目でした。",
            "Xへのリンクがあるサイトは、6項目（llms.txt・JSON-LD・Organization 系・robots.txt・meta description・canonical）すべてそろう割合が日本15.0%（リンクなし9.0%）、海外32.1%（同20.1%）と高めでした。一方で、Xへのリンクはあるのに会社情報の構造化データ（Organization 系）がないサイトが日本で182件（リンクがあるサイトの31.7%）ありました。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本は制作会社であることを確認できた3,352件、海外は当社が集めた制作会社のリスト20,335件（合計23,687件）。一般企業のサイト全体ではありません。",
            "到達：トップページを取得できたのは15,838件。このうち海外の1,477件はHTTP 202（中身のない応答）だったため除き、HTTP 200で返った14,361件（日本2,486件、海外11,875件）を分母にしました。202を含めると海外は32.5%です。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬から11月12日にかけて取得し、11月12日に集計しました。",
            "判定方法：トップページのHTMLに twitter.com/（アカウント名）または x.com/（アカウント名）へのリンクがあれば「Xへのリンクあり」としました。共有ボタン（intent・share）や検索・ハッシュタグのリンクは数えていません。WordPress・SEOプラグイン・構造化データもトップページのHTMLから判定しています。",
            "テーマの作者などのアカウントが混ざっていないかを見るため、同じアカウントへのリンクが何サイトにあるかも数えました。4,920サイトがリンクしていたアカウントは4,882種類で、3サイト以上で同じだったのは2アカウント（6サイト）だけでした。",
            "統計：日本と海外の差、Xリンクあり・なしでのほかの項目の差は、カイ二乗検定（2×2、補正なし）でいずれも p<0.001 でした。",
          ],
        },
        {
          heading: "結果：日本と海外",
          paragraphs: [
            "海外では WordPress のサイトの41.9%にXへのリンクがあり、WordPress 以外では6.8%でした。日本では WordPress 23.8%、WordPress 以外14.7%で、WordPress 以外に限ると日本のほうが高い結果です（p<0.001）。日本と海外の差は、主に WordPress のサイトで開いています。",
          ],
          table: MAIN_JA,
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "HTTP 200で返ったサイトが30件以上ある25か国・地域を、割合の高い順に並べました。件数の少ない国は数字の振れ幅が大きいので、件数とあわせて見てください。国内では、東京（255件中68件、26.7%）とそれ以外の道府県（1,843件中421件、22.8%）に、はっきりした差はありませんでした（p=0.18）。",
          ],
          table: {
            head: ["国・地域", "件数（HTTP 200）", "Xへのリンクあり", "割合"],
            rows: countryRows(0),
            caption: "Web制作会社の自社サイト。国はサイトを集めたリストの国。30件未満の国は載せていません。件数はHTTP 200で返ったサイトで、ほかのレポートの「到達件数」とは異なる国があります。",
          },
        },
        {
          heading: "ほかの項目との関係",
          paragraphs: [
            "Xへのリンクがあるサイトでは、構造化データ・llms.txt・og:title・canonical のどれも、リンクがないサイトより多く見られました。6項目の平均は日本で4.42と3.94、海外で4.99と3.90です。",
            "これは同時に見られるという事実です。Xへのリンクを置いたからほかの項目が増えた、またはその逆、という関係は示していません。サイトを新しく作り直した時期や、使っているテーマの違いが両方に影響している可能性もあります。",
          ],
          table: WITH_JA,
        },
        {
          heading: "6項目の点数とXへのリンク",
          paragraphs: [
            "6項目の点数が高いサイトほど、Xへのリンクがある割合も高くなっていました。日本では6点のサイトで33.3%、2点のサイトで15.5%です。",
          ],
          table: SCORE_JA,
        },
        {
          heading: "SEOプラグイン別（WordPress）",
          paragraphs: [
            "日本では Yoast SEO のサイトが29.3%で、プラグインが検出されなかったサイト（22.5%）より高めでした（p=0.011）。AIOSEO のサイトは22.6%で、検出なしと差はありませんでした（p=0.98）。海外はどのプラグインでも38〜45%でした。",
          ],
          table: PLUGIN_JA,
        },
        {
          heading: "Xへのリンクと会社情報の構造化データ",
          paragraphs: [
            "Organization 系の構造化データがあるサイトでXへのリンクがあったのは、日本で26.8%（1,464件中392件）、海外で43.4%（8,489件中3,680件）でした。構造化データがないサイトでは日本17.8%（1,022件中182件）、海外19.7%（3,386件中666件）です。",
            "Xへのリンクはあるのに会社情報の構造化データがないサイトは、日本で182件（リンクがあるサイトの31.7%）、海外で666件（同15.3%）でした。この調査では、構造化データの sameAs（公式アカウントのURLを書く項目）に何が書かれているかは調べていません。",
          ],
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイト2,486件のうち、トップページにX（旧Twitter）のアカウントへのリンクがあったのは23.1%（574件）だった（Nurevo AEO 調査、2026年11月）。",
            "海外のWeb制作会社の自社サイトでは36.6%（11,875件中4,346件）がトップページからXのアカウントにリンクしており、日本の23.1%を上回った（Nurevo AEO 調査、2026年11月）。",
            "30件以上の25か国・地域のうち、Web制作会社サイトのXへのリンクの割合が最も高かったのはインド（56.3%）、最も低かったのは台湾（5.1%）で、日本（23.1%）は12番目だった（Nurevo AEO 調査、2026年11月）。",
            "トップページにXへのリンクがある国内Web制作会社サイトでは15.0%がAI検索に関わる6項目をすべて満たし、リンクがないサイト（9.0%）より高かった（Nurevo AEO 調査、2026年11月）。",
            "Xへのリンクがある国内Web制作会社サイトの31.7%（574件中182件）には、会社情報の構造化データ（Organization 系）がなかった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "トップページのHTMLだけを見ています。JavaScript で後から出すリンクや、ほかのページにだけあるリンクは「なし」と数えます。",
            "数えたのはXへのリンクだけです。Facebook・Instagram・LinkedIn・YouTube などほかのSNSは数えていません。",
            "リンク先のアカウントがその会社のものか、今も使われているかは確かめていません。同じアカウントが3サイト以上に出るのはまれでしたが、テーマや制作者のアカウントが少し混ざっている可能性はあります。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、国ごとに集め方や件数が異なり、各国の制作会社を網羅していません。国どうしの比較は目安です。",
            "各サイト1回の取得による結果です。トップページに到達できなかったサイトと、HTTP 202 を返したサイトは集計に含みません。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。公式アカウントへのリンクがあることで、AIの回答に会社が出るようになるとは言えません。ただ、AIや検索エンジンが「サイトとアカウントが同じ会社のものか」を判断する手がかりは多いほうがよく、サイトから公式アカウントへリンクし、会社情報の構造化データの sameAs にも同じURLを書いておくのは手間の小さい作業だと考えています。使っていないアカウントへのリンクは、古い情報の入口になるので外したほうがよいでしょう。",
            "制作会社にとっては、お客様のサイトを納品するときに、SNSのリンク・会社情報の構造化データ・Googleビジネスプロフィールなどの名前と住所がそろっているかを一緒に確かめると、点検の抜けが減ると考えています。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、構造化データ・llms.txt・AIクローラーの許可状況を1分で確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で会社情報の構造化データと llms.txt を出せます。お客様のサイトをまとめて見たい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "Web制作会社のサイトのうち、Xにリンクしているのはどのくらいですか？", a: "この調査では、トップページにXのアカウントへのリンクがあったのは日本で23.1%（2,486件中574件）、海外で36.6%（11,875件中4,346件）でした（2026年11月）。" },
        { q: "サイトからSNSにリンクするとAI検索に出やすくなりますか？", a: "この調査からは言えません。Xへのリンクがあるサイトは構造化データや llms.txt もそろっている割合が高い傾向がありましたが、同時に見られるという事実で、原因かどうかは示していません。" },
        { q: "どの国のWeb制作会社がXに多くリンクしていますか？", a: "30件以上ある25か国・地域では、インド56.3%、シンガポール53.7%、イギリス40.3%が高く、日本は23.1%で12番目、最も低いのは台湾の5.1%でした。" },
        { q: "Facebook や Instagram のリンクは調べていますか？", a: "調べていません。この調査で数えたのはX（twitter.com・x.com）へのリンクだけです。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」とこのページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "あなたのサイトの会社情報を確認",
        body: "無料チェックで、構造化データ・llms.txt・AIクローラーの許可状況が分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。X は X Corp. の商標です。記載の社名・サービス名は各社の商標です。個別の会社名・ドメイン・アカウント名は公開しません。",
    },
    en: {
      title: "Links to X on Agency Websites: 23.1% in Japan, 36.6% Abroad (2026) | Nurevo",
      description: "We checked the home pages of 14,361 agency websites: 23.1% in Japan and 36.6% elsewhere link to an X (Twitter) account. 25 countries, structured data and llms.txt.",
      h1: "Do agency home pages link to an X (Twitter) account? 14,361 web design agency websites in 25 countries (November 2026)",
      lead: "We checked the home pages of 14,361 web design agency websites. 23.1% in Japan (574 of 2,486) and 36.6% outside Japan (4,346 of 11,875) link to an X (formerly Twitter) account. Sites with an X link were also more likely to have structured data, an llms.txt and the other items we track.",
      intro: [
        "Published 2026-12-19. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and so has an interest in this topic.",
        "AI systems and search engines are thought to combine several clues to decide whether a website, a social profile and a map listing belong to the same company. A link from the site to the official account is one such clue. Here we count only links to X, which are easy to measure. How to present company details is in our [company profile page guide](/guide/company-profile-page-ai-search); the overall comparison is in [Japan vs. other countries](/guide/research-japan-vs-overseas-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "36.6% of web design agency websites outside Japan (4,346 of 11,875) and 23.1% in Japan (574 of 2,486) link to an X account from the home page (p<0.001). Among WordPress sites only, the shares are 41.9% and 23.8%.",
            "Among 25 countries and territories with 30+ sites, India (56.3%), Singapore (53.7%), the United Kingdom (40.3%) and the United States (38.2%) are highest; Japan ranks 12th.",
            "Sites with an X link are more likely to meet all six items we track (llms.txt, JSON-LD, Organization-type data, robots.txt, meta description, canonical): 32.1% vs 20.1% outside Japan, 15.0% vs 9.0% in Japan. Still, 666 sites outside Japan and 182 in Japan link to X but have no Organization-type structured data.",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites. 3,352 in Japan that we could confirm are agencies, and 20,335 from our lists of agencies elsewhere (23,687 in total). This is not a sample of all business websites.",
            "Base: the home page could be fetched for 15,838 sites. 1,477 sites outside Japan returned HTTP 202 (an empty response) and are excluded, leaving 14,361 sites that returned HTTP 200 (2,486 in Japan, 11,875 elsewhere). Including the 202 responses gives 32.5% outside Japan.",
            "Fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 2026-11-12, aggregated on 2026-11-12.",
            "How things were judged: a site counts as linking to X if its home page HTML contains a link to twitter.com/<account> or x.com/<account>. Share buttons (intent, share), search and hashtag links are not counted. WordPress, SEO plugins and structured data are also identified from the home page HTML.",
            "To check for theme or developer accounts, we counted how many sites link to the same account. The 4,920 sites with an X link point to 4,882 different accounts; only 2 accounts appear on three or more sites (6 sites in total).",
            "Statistics: the Japan vs. elsewhere gap and the differences between sites with and without an X link are all p<0.001 by chi-square test (2×2, no continuity correction).",
          ],
        },
        {
          heading: "Results: Japan and elsewhere",
          paragraphs: [
            "Outside Japan, 41.9% of WordPress sites link to X against 6.8% of other sites. In Japan the figures are 23.8% and 14.7%, so among non-WordPress sites Japan is actually higher (p<0.001). The overall gap comes mainly from WordPress sites.",
          ],
          table: MAIN_EN,
        },
        {
          heading: "By country",
          paragraphs: [
            "The 25 countries and territories with at least 30 sites that returned HTTP 200, ordered by share. Small groups move more from site to site, so read the share together with the count. Within Japan, Tokyo (68 of 255, 26.7%) and other prefectures (421 of 1,843, 22.8%) do not clearly differ (p=0.18).",
          ],
          table: {
            head: ["Country / territory", "Sites (HTTP 200)", "Links to X", "Share"],
            rows: countryRows(1),
            caption: "Web design agencies' own websites. Country = country of the source list. Countries with fewer than 30 sites are not shown. Counts are HTTP 200 sites and may differ from the \"reached\" counts in our other reports.",
          },
        },
        {
          heading: "Relation to other items",
          paragraphs: [
            "Structured data, llms.txt, og:title and canonical are all more common on sites that link to X. The six-item average is 4.99 vs 3.90 outside Japan and 4.42 vs 3.94 in Japan.",
            "This is co-occurrence, not cause. It does not show that adding an X link raises the other items, or the reverse; when a site was last rebuilt, or which theme it uses, may affect both.",
          ],
          table: WITH_EN,
        },
        {
          heading: "Six-item score and X links",
          paragraphs: [
            "The higher a site's six-item score, the more likely it links to X: 47.9% of six-point sites outside Japan against 25.6% of two-point sites; in Japan 33.3% against 15.5%.",
          ],
          table: SCORE_EN,
        },
        {
          heading: "By SEO plugin (WordPress)",
          paragraphs: [
            "In Japan, Yoast SEO sites link to X more often (29.3%) than sites with no plugin detected (22.5%, p=0.011); AIOSEO sites (22.6%) do not differ from those (p=0.98). Outside Japan, every plugin group is between 38% and 45%.",
          ],
          table: PLUGIN_EN,
        },
        {
          heading: "X links and company structured data",
          paragraphs: [
            "Among sites with Organization-type structured data, 43.4% outside Japan (3,680 of 8,489) and 26.8% in Japan (392 of 1,464) link to X. Among sites without it, the shares are 19.7% (666 of 3,386) and 17.8% (182 of 1,022).",
            "666 sites outside Japan (15.3% of those with an X link) and 182 in Japan (31.7%) link to X but have no Organization-type structured data. We did not check what the sameAs property (where official profile URLs are listed) contains.",
          ],
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote or reproduce the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "36.6% of web design agency websites outside Japan (4,346 of 11,875) link to an X (Twitter) account from their home page, against 23.1% in Japan (Nurevo AEO survey, November 2026).",
            "Among 25 countries and territories, the share of web design agency websites linking to X ranges from 56.3% in India to 5.1% in Taiwan; the United States is at 38.2% and the United Kingdom at 40.3% (Nurevo AEO survey, November 2026).",
            "Outside Japan, 32.1% of agency websites that link to X meet all six AI-search items tracked, against 20.1% of those that do not (Nurevo AEO survey, November 2026).",
            "On WordPress, 41.9% of agency websites outside Japan link to X, against 6.8% of agency websites on other platforms (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "Only the home page HTML is checked. Links added later by JavaScript, or present only on other pages, count as absent.",
            "Only links to X are counted. Facebook, Instagram, LinkedIn, YouTube and other networks are not.",
            "We did not verify that the linked account belongs to the company or is still active. The same account rarely appears on three or more sites, but a few theme or developer accounts may be included.",
            "The population is web design agencies' own websites, not business websites in general. The lists are our own, collected differently and in different numbers per country, and do not cover every agency. Country comparisons are indicative.",
            "Each site was fetched once. Sites whose home page could not be reached, and sites that returned HTTP 202, are not counted.",
          ],
        },
        {
          heading: "Our view (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. A link to an official account will not by itself make a company appear in AI answers. But the more clues AI systems and search engines have that a site and an account belong to the same company, the better, and linking the site to its official accounts — and listing the same URLs in sameAs in the company's structured data — is a small task. Links to accounts that are no longer used are better removed, since they point to outdated information.",
            "For agencies, checking at hand-over that a client's social links, company structured data and business listings show the same name and address can close a common gap.",
          ],
        },
        {
          heading: "Check your site or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows structured data, llms.txt and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) outputs company structured data and an llms.txt. Agencies that want to check many client sites can look at the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "How many web design agency websites link to X?", a: "In this survey, 23.1% of agency websites in Japan (574 of 2,486) and 36.6% elsewhere (4,346 of 11,875) link to an X account from the home page (November 2026)." },
        { q: "Does linking to social media help in AI search?", a: "This survey cannot tell. Sites with an X link were more likely to have structured data and an llms.txt, but that is co-occurrence, not evidence of cause." },
        { q: "Which countries' agencies link to X most?", a: "Among 25 countries and territories with 30+ sites, India (56.3%), Singapore (53.7%) and the United Kingdom (40.3%) are highest; Japan is 12th at 23.1% and Taiwan lowest at 5.1%." },
        { q: "Did you count Facebook or Instagram links?", a: "No. Only links to X (twitter.com and x.com) were counted." },
        { q: "Can I use these figures?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's company details",
        body: "The free check shows structured data, llms.txt and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research: Nurevo AEO (Bestie.合同会社). X is a trademark of X Corp. Other names are trademarks of their owners. Individual company names, domains and account names are not published.",
    },
  },
};
