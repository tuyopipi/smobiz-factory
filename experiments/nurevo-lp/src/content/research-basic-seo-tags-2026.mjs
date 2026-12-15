// Content page: research report. Basic page settings (meta description,
// canonical, og:title, viewport, robots.txt, Sitemap line in robots.txt) on web
// design agencies' own websites, Japan and 24 other countries, November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js). Base: home pages answering HTTP 200 (14,361 = Japan 2,486 +
// elsewhere 11,875; the 1,477 HTTP 202 responses are excluded throughout).
// The raw file holds company names and domains: never publish them, nor any
// group under 30 sites. Definitions follow survey.js home() and robots().
// "Near-empty" = no meta description, canonical, og:title or robots.txt
// (Japan 38, elsewhere 1,135); figures without them are given next to the main
// ones because they change how Japan compares. Chi-square 2x2, no correction.

const MAIN = [
  ["meta description", "meta description", "90.7% (2,254)", "80.3% (9,541)", "88.8%"],
  ["canonical", "canonical link", "84.6% (2,104)", "85.9% (10,199)", "95.0%"],
  ["og:title（OGP）", "og:title (Open Graph)", "81.3% (2,022)", "81.4% (9,668)", "90.0%"],
  ["viewport", "viewport", "97.7% (2,430)", "99.5% (11,813)", "99.5%"],
  ["robots.txt", "robots.txt", "91.8% (2,281)", "87.6% (10,407)", "96.9%"],
  ["robots.txt の Sitemap の行", "Sitemap line in robots.txt", "84.8% (2,108)", "76.3% (9,056)", "84.3%"],
  ["6つすべて", "All six", "64.0% (1,591)", "66.1% (7,844)", "73.0%"],
];
const WP = [
  ["meta description", "meta description", "91.9%", "91.1%", "76.4%"],
  ["canonical", "canonical link", "88.1%", "97.9%", "42.9%"],
  ["og:title（OGP）", "og:title (Open Graph)", "84.0%", "92.5%", "49.7%"],
  ["viewport", "viewport", "98.4%", "99.6%", "90.1%"],
  ["robots.txt", "robots.txt", "95.6%", "96.9%", "45.0%"],
  ["robots.txt の Sitemap の行", "Sitemap line in robots.txt", "89.1%", "84.7%", "33.0%"],
  ["6つすべて", "All six", "67.5%", "75.3%", "21.5%"],
];
const DIST = [
  ["6", "64.0% (1,591)", "66.1% (7,844)"],
  ["5", "17.7% (439)", "13.2% (1,573)"],
  ["4", "10.0% (249)", "6.9% (817)"],
  ["3", "4.0% (100)", "3.0% (351)"],
  ["2", "2.5% (61)", "1.3% (152)"],
  ["1", "1.6% (40)", "9.5% (1,130)"],
  ["0", "0.2% (6)", "0.1% (8)"],
];
const PLUGIN = [
  ["日本：Yoast SEO", "Japan: Yoast SEO", "331", "85.5%", "94.9%", "99.1%", "97.6%", "92.7%"],
  ["日本：Rank Math", "Japan: Rank Math", "40", "97.5%", "97.5%", "100.0%", "97.5%", "97.5%"],
  ["日本：All in One SEO", "Japan: All in One SEO", "807", "80.4%", "94.7%", "100.0%", "93.8%", "90.8%"],
  ["日本：検出なし", "Japan: None detected", "1,115", "51.8%", "88.7%", "75.8%", "72.3%", "86.5%"],
  ["海外：Yoast SEO", "Outside Japan: Yoast SEO", "5,356", "78.2%", "94.5%", "99.0%", "98.4%", "84.1%"],
  ["海外：Rank Math", "Outside Japan: Rank Math", "2,237", "87.0%", "98.5%", "99.0%", "99.7%", "89.1%"],
  ["海外：All in One SEO", "Outside Japan: All in One SEO", "614", "78.0%", "94.6%", "99.5%", "95.0%", "85.8%"],
  ["海外：SEOPress", "Outside Japan: SEOPress", "76", "82.9%", "98.7%", "100.0%", "98.7%", "85.5%"],
  ["海外：検出なし", "Outside Japan: None detected", "1,798", "50.8%", "69.9%", "92.4%", "65.1%", "80.6%"],
];
const COUNTRY = [
  ["シンガポール", "Singapore", "594", "77.1%", "88.0%", "88.7%", "86.7%", "91.1%", "84.2%"],
  ["フランス", "France", "398", "76.1%", "92.0%", "95.2%", "92.5%", "95.0%", "83.7%"],
  ["フィリピン", "Philippines", "225", "74.7%", "85.3%", "89.8%", "86.2%", "92.4%", "84.4%"],
  ["インド", "India", "1,531", "72.9%", "84.2%", "90.3%", "84.7%", "91.7%", "84.6%"],
  ["オーストラリア", "Australia", "1,469", "69.1%", "82.2%", "88.8%", "84.7%", "90.2%", "79.4%"],
  ["イギリス", "United Kingdom", "802", "66.8%", "81.4%", "85.4%", "81.2%", "86.8%", "75.8%"],
  ["香港", "Hong Kong", "65", "66.2%", "81.5%", "83.1%", "80.0%", "89.2%", "81.5%"],
  ["ブラジル", "Brazil", "252", "65.9%", "80.2%", "82.5%", "81.7%", "86.1%", "76.2%"],
  ["日本", "Japan", "2,486", "64.0%", "90.7%", "84.6%", "81.3%", "91.8%", "84.8%"],
  ["ニュージーランド", "New Zealand", "380", "63.9%", "76.3%", "85.3%", "80.0%", "86.1%", "76.1%"],
  ["オランダ", "Netherlands", "112", "63.4%", "75.9%", "85.7%", "83.0%", "82.1%", "74.1%"],
  ["アイルランド", "Ireland", "223", "62.8%", "72.6%", "77.6%", "75.8%", "81.2%", "73.1%"],
  ["アメリカ", "United States", "3,801", "62.7%", "80.0%", "87.4%", "81.3%", "88.8%", "73.5%"],
  ["カナダ", "Canada", "786", "62.6%", "77.7%", "82.3%", "78.5%", "83.5%", "71.2%"],
  ["南アフリカ", "South Africa", "373", "62.2%", "76.1%", "81.2%", "77.2%", "81.8%", "72.7%"],
  ["韓国", "South Korea", "35", "60.0%", "82.9%", "74.3%", "80.0%", "91.4%", "74.3%"],
  ["スペイン", "Spain", "234", "58.5%", "69.7%", "74.8%", "71.4%", "76.1%", "66.7%"],
  ["コロンビア", "Colombia", "79", "58.2%", "70.9%", "65.8%", "68.4%", "74.7%", "72.2%"],
  ["台湾", "Taiwan", "59", "57.6%", "78.0%", "71.2%", "74.6%", "91.5%", "66.1%"],
  ["メキシコ", "Mexico", "104", "56.7%", "63.5%", "68.3%", "63.5%", "71.2%", "68.3%"],
  ["アルゼンチン", "Argentina", "74", "54.1%", "68.9%", "68.9%", "67.6%", "75.7%", "64.9%"],
  ["ポルトガル", "Portugal", "45", "51.1%", "55.6%", "60.0%", "57.8%", "60.0%", "55.6%"],
  ["イタリア", "Italy", "85", "49.4%", "67.1%", "68.2%", "64.7%", "71.8%", "58.8%"],
  ["マレーシア", "Malaysia", "78", "48.7%", "52.6%", "55.1%", "55.1%", "61.5%", "56.4%"],
  ["チリ", "Chile", "43", "39.5%", "51.2%", "48.8%", "51.2%", "60.5%", "44.2%"],
];
const AI = [
  ["6つすべて", "All six", "1,591", "17.9%", "87.2%", "7,844", "39.2%", "98.3%"],
  ["5つ", "Five", "439", "8.9%", "53.1%", "1,573", "19.3%", "91.0%"],
  ["4つ以下", "Four or fewer", "456", "2.2%", "23.0%", "2,458", "5.8%", "19.2%"],
];

const ja = (rows) => rows.map(([a, , ...v]) => [a, ...v]);
const en = (rows) => rows.map(([, b, ...v]) => [b, ...v]);

export default {
  slug: "research-basic-seo-tags-2026",
  targetQueries: [
    "meta description 設定率 調査",
    "canonical 設定 割合 調査",
    "OGP 設定率 Web制作会社",
    "robots.txt サイトマップ 記載 割合",
    "SEO 基本設定 抜け 調査 2026",
    "how many websites have a meta description",
    "canonical tag usage survey 2026",
    "sitemap in robots.txt percentage of websites",
  ],
  related: ["research-japan-vs-overseas-2026", "research-wordpress-seo-plugins-2026", "research-llms-txt-adoption-2026", "research-ai-readiness-score-distribution-2026"],
  locales: {
    ja: {
      title: "制作会社サイトの36%に基本設定の抜け【2,486件調査】 | Nurevo",
      description: "国内Web制作会社の自社サイト2,486件を調査。meta description・canonical・OGP・robots.txtなど6つがすべてあったのは64.0%。海外・プラグイン別の表つき。",
      h1: "meta description・canonical・OGP・robots.txt の設定率：Web制作会社の自社サイト14,361件を調査（2026年11月）",
      lead: "国内のWeb制作会社の自社サイト2,486件のトップページと robots.txt を調べたところ、検索エンジンやAIがページを読むときの基本になる6つの設定がすべて見つかったのは64.0%（1,591件）で、36.0%（895件）には1つ以上の抜けがありました。抜けが最も多かったのは og:title（18.7%）、次が canonical（15.4%）、robots.txt のサイトマップの行（15.2%）です。",
      intro: [
        "公開：2026年12月15日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。",
        "同じ調査から、[日本と海外の比較](/ja/guide/research-japan-vs-overseas-2026)、[SEOプラグイン別レポート](/ja/guide/research-wordpress-seo-plugins-2026)、[llms.txt の導入率](/ja/guide/research-llms-txt-adoption-2026)も公開しています。このレポートは、AI向けの新しい設定ではなく、その手前にある基本の設定だけを見たものです。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "国内の制作会社サイトで6つの基本設定がすべてあったのは64.0%（2,486件中1,591件）。項目別では viewport 97.7%、robots.txt 91.8%、meta description 90.7%、サイトマップの行84.8%、canonical 84.6%、og:title 81.3%でした。",
            "WordPress のサイトどうしで比べると、6つすべては日本67.5%・海外75.3%（p<0.001）。差が大きいのは canonical（88.1%・97.9%）と og:title（84.0%・92.5%）で、サイトマップの行（89.1%・84.7%）は日本のほうが高い値でした。",
            "国内の WordPress サイトでは、SEOプラグインが検出されたサイトの82.4%（1,180件中972件）に6つすべてがあり、検出されなかったサイトでは51.8%（1,115件中578件）でした。また、6つすべてあるサイトの17.9%に llms.txt があり、抜けがあるサイトでは5.5%でした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本3,352件（制作会社であることを確認できたもの）と海外20,335件、計23,687件。一般企業のサイト全体ではありません。",
            "到達：トップページを取得できたのは15,838件。このうち海外の1,477件は HTTP 202 を返し、ボット確認など別のページの可能性があるため除きました。このレポートの数字は、HTTP 200 で取得できた14,361件（日本2,486件、海外11,875件）についてのものです。",
            "取得したもの：各サイトのトップページと /robots.txt（あわせて /llms.txt、/llms-full.txt）を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬から11月12日にかけて取得し、11月12日に集計しました。",
            "6つの設定の判定：(1) meta description＝10文字以上の内容がある、(2) canonical＝link 要素の rel=\"canonical\" がある、(3) og:title＝OGPのタイトルがある、(4) viewport＝スマートフォン表示用の meta viewport がある、(5) robots.txt＝ステータス200で、HTMLではない20文字を超えるテキストが返る、(6) サイトマップの行＝robots.txt に「Sitemap:」の行がある。robots.txt がないサイトは(6)も「なし」と数えます。",
            "6つは、この調査で取得したデータから確認できる基本的な項目を選んだもので、必須の条件という意味ではありません。Nurevo の製品のスコアとも別のものです。",
            "WordPress とSEOプラグインは、トップページのHTMLに残る文字列（wp-content、yoast、rank-math、aioseo など）で判定しました。国は当社の収集リストでの所在国です。差の検定はカイ二乗検定（2×2、補正なし）です。",
          ],
        },
        {
          heading: "結果：項目別の設定率（日本と海外）",
          paragraphs: [
            "meta description・robots.txt・サイトマップの行は日本のほうが高く、viewport は海外のほうが高い値でした（いずれも p<0.001）。og:title（p=0.93）と canonical（p=0.11）には統計的な差がありません。",
            "ただし海外には、meta description・canonical・og:title・robots.txt のどれも見つからないページが1,135件（9.6%）ありました（日本は38件、1.5%）。ほとんどが WordPress 以外で、JavaScript で中身を表示するサイトやボット確認のページが混じっている可能性があります。これを日本・海外とも除くと、6つすべては日本65.0%・海外73.0%となり、差が開きます。meta description・canonical・og:title・robots.txt も海外のほうが高くなります。海外全体との比較は、この点を含めて読んでください。",
          ],
          table: {
            head: ["設定", "日本（2,486件）", "海外（11,875件）", "海外：どれも見つからない1,135件を除く（10,740件）"],
            rows: ja(MAIN),
            caption: "Web制作会社の自社サイトで、トップページを HTTP 200 で取得できたもの。かっこ内は件数。",
          },
        },
        {
          heading: "いくつそろっているか",
          paragraphs: [
            "日本では、5つそろっているサイトが17.7%（439件）、4つ以下が18.3%（456件）でした。5つそろっている439件で欠けていたのは、og:title 152件、canonical 106件、サイトマップの行96件、meta description 74件、viewport 11件です。あと1つで6つすべてがそろうサイトの多くは、OGP か canonical の1点だけが足りない状態でした。",
          ],
          table: {
            head: ["見つかった設定の数", "日本（件数）", "海外（件数）"],
            rows: DIST,
            caption: "分母は日本2,486件、海外11,875件。海外の「1」が多いのは、viewport だけが見つかったページ（上記の1,135件の多く）のためです。",
          },
        },
        {
          heading: "WordPress とそれ以外",
          paragraphs: [
            "中身を読めないページの影響が小さい WordPress のサイトどうしで比べると、6つすべては日本67.5%・海外75.3%でした。meta description（91.9%・91.1%）には統計的な差がありません（p=0.23）。",
            "日本の WordPress 以外のサイトは191件と少なめですが、6つすべては21.5%（41件）で、canonical（42.9%）・robots.txt（45.0%）・サイトマップの行（33.0%）が半分に届いていませんでした。海外の WordPress 以外のサイトは、1,794件のうち1,129件が上記の「どれも見つからない」ページのため、この表には載せていません。",
          ],
          table: {
            head: ["設定", "日本：WordPress（2,295件）", "海外：WordPress（10,081件）", "日本：WordPress 以外（191件）"],
            rows: ja(WP),
            caption: "トップページを HTTP 200 で取得できたWeb制作会社の自社サイト。",
          },
        },
        {
          heading: "SEOプラグイン別",
          paragraphs: [
            "国内の WordPress サイトの48.6%（2,295件中1,115件）では、SEOプラグインが検出されませんでした。このグループでは canonical が75.8%、og:title が72.3%で、プラグインが検出されたサイト（99.7%・95.0%）より低い値です。テーマの機能や、この調査で名前を判定していないプラグインで設定しているサイトも、「検出なし」に含まれます。",
            "プラグインを入れていても、meta description やサイトマップの行が見つからないサイトが国内で5〜9%ほどありました。",
          ],
          table: {
            head: ["SEOプラグイン", "件数", "6つすべて", "meta description", "canonical", "og:title", "サイトマップの行"],
            rows: ja(PLUGIN),
            caption: "WordPress のサイトのみ。プラグインはトップページのHTMLに残る名前で判定（複数ある場合は Yoast → Rank Math → AIOSEO → SEOPress の順で1つ）。日本の Rank Math は40件と少ないため参考値。30件未満の区分は省略。",
          },
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "30件以上ある25の国・地域を、6つすべてがそろう割合の順に並べました。日本は9番目（64.0%）で、サイトマップの行（84.8%）は最も高く、meta description（90.7%）はフランス（92.0%）に次ぐ2番目でした。順位は「どれも見つからない」ページの多さにも左右され、件数の少ない国は振れ幅も大きいため、目安として見てください。",
          ],
          table: {
            head: ["国・地域", "件数", "6つすべて", "meta description", "canonical", "og:title", "robots.txt", "サイトマップの行"],
            rows: ja(COUNTRY),
            caption: "トップページを HTTP 200 で取得できたWeb制作会社の自社サイト。30件未満の国・地域は省略。",
          },
        },
        {
          heading: "AI向けの設定との関係",
          paragraphs: [
            "基本の設定がそろっているサイトほど、llms.txt や構造化データ（JSON-LD）も多く見られました。国内で6つすべてあるサイトの llms.txt は17.9%（1,591件中284件）、抜けがあるサイトでは5.5%（895件中49件）です（p<0.001）。WordPress のサイトに限っても17.7%と6.3%でした。",
            "これは同時に見られるという事実で、基本の設定が原因で llms.txt が増えるという意味ではありません。同じSEOプラグインが両方を出力している場合も含まれます。",
          ],
          table: {
            head: ["見つかった基本設定の数", "日本：件数", "日本：llms.txt", "日本：JSON-LD", "海外：件数", "海外：llms.txt", "海外：JSON-LD"],
            rows: ja(AI),
            caption: "トップページを HTTP 200 で取得できたWeb制作会社の自社サイト。割合は各行の件数に対するもの。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイトの36.0%（2,486件中895件）で、meta description・canonical・OGP・viewport・robots.txt・サイトマップの記載のうち1つ以上が見つからなかった（Nurevo AEO 調査、2026年11月）。",
            "国内Web制作会社の自社サイトで canonical があったのは84.6%、og:title があったのは81.3%だった（Nurevo AEO 調査、2026年11月）。",
            "WordPress で作られたWeb制作会社サイトのうち、基本の6設定がすべてあったのは日本67.5%、海外75.3%だった（Nurevo AEO 調査、2026年11月）。",
            "国内の WordPress 制作会社サイトで基本の6設定がすべてあったのは、SEOプラグインが検出されたサイトで82.4%、検出されなかったサイトで51.8%だった（Nurevo AEO 調査、2026年11月）。",
            "国内Web制作会社の自社サイトの84.8%が robots.txt にサイトマップの場所を書いていた。海外は76.3%だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "トップページと robots.txt だけを見ています。下層ページの meta description や canonical は見ていません。",
            "取得したHTMLを文字列で判定しています。JavaScript で後から入れる設定や、属性の順番・書き方が一般的でないもの（content が name より前にある meta description など）は「なし」と数えることがあります。実際の設定率は、この数字より少し高い可能性があります。",
            "設定が「あるか」だけを見ており、内容が正しいか（canonical のURLが正しいか、サイトマップが開けるか、説明文がページに合っているか）は確認していません。",
            "robots.txt に書いていなくても、サイトマップが実在し、Google Search Console などで送信されている場合があります。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、国ごとに集め方や件数が異なり、各国の制作会社を網羅していません。",
            "各サイト1回の取得による結果で、到達できなかったサイトは含みません。HTTP 200 のページにも、ボット確認の画面などが混じっている可能性があります。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。AI検索対策というと llms.txt のような新しい設定に目が向きますが、この調査では、その手前の基本の設定に抜けがあるサイトが国内で3分の1を超えていました。足りないのが1つだけのサイトも多いので、新しいことを足す前に一度確かめておくと、少ない手間で整えられます。",
            "これらの設定をそろえても、AIの回答や検索結果に必ず出るわけではありません（当社の[別の調査](/ja/guide/aeo-signals-ai-answers-study)では、サイト側の対策と登場率の関係は見られませんでした）。ページの要点・正式なURL・サイトマップの場所を機械に正しく伝えるための土台、という位置づけで考えています。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "トップページのソースを開き、description・canonical・og:title・viewport を検索し、/robots.txt に「Sitemap:」の行があるかを見れば、この調査と同じ6項目を手元で確かめられます。[無料チェック](https://nurevo.jp/check)では、構造化データ・llms.txt・AIクローラーの許可状況を確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で、会社情報の構造化データと llms.txt を出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "meta description を設定しているサイトはどのくらいありますか？", a: "この調査では、国内のWeb制作会社の自社サイトの90.7%（2,486件中2,254件）のトップページに、10文字以上の meta description がありました（2026年11月）。一般企業のサイト全体の数字ではありません。" },
        { q: "canonical や OGP の設定率はどのくらいですか？", a: "国内のWeb制作会社の自社サイトで、canonical は84.6%、og:title は81.3%でした。海外では85.9%と81.4%で、統計的な差はありませんでした。WordPress のサイトどうしで比べると、どちらも海外のほうが高い値でした。" },
        { q: "SEOプラグインを入れていれば、基本の設定はそろいますか？", a: "国内の WordPress サイトで6つすべてがあったのは、SEOプラグインが検出されたサイトの82.4%でした。説明文の入力など、自分で設定する項目が残っている場合があるため、入れたあとの確認をおすすめします。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」とこのページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "あなたのサイトのAI検索への対応を確認",
        body: "無料チェックで、構造化データ・llms.txt・AIクローラーの許可状況が分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。記載の社名・サービス名は各社の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "Meta Description, Canonical & Sitemap Survey: 14,361 Sites | Nurevo",
      description: "14,361 agency sites checked for meta description, canonical, og:title, viewport, robots.txt and a Sitemap line. 24.7% of WordPress sites outside Japan had a gap.",
      h1: "How many web design agency websites have the basic SEO tags? A survey of 14,361 sites (November 2026)",
      lead: "We checked the home page and robots.txt of 14,361 web design agency websites for six basic settings: a meta description, a canonical link, og:title, a viewport tag, a robots.txt and a Sitemap line in it. All six were present on 66.1% of agency sites outside Japan (7,844 of 11,875) and 64.0% in Japan (1,591 of 2,486). On WordPress sites the shares were 75.3% and 67.5%.",
      intro: [
        "Published 2026-12-15. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and a WordPress plugin, and so has an interest in this topic.",
        "From the same survey: [Japan vs. 24 other countries](/guide/research-japan-vs-overseas-2026), the [SEO plugin report](/guide/research-wordpress-seo-plugins-2026) and [llms.txt adoption](/guide/research-llms-txt-adoption-2026). This report looks only at the basics that come before any AI-specific setting.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "One in four WordPress agency sites outside Japan (24.7%, 2,487 of 10,081) lacked at least one of the six basics. The most common gap was a Sitemap line in robots.txt, missing on 15.3%; canonical links were present on 97.9% and og:title on 92.5%.",
            "With an SEO plugin detected, 80.6% of WordPress sites outside Japan (6,680 of 8,283) had all six; with none detected, 50.8% (914 of 1,798). In Japan the shares were 82.4% and 51.8%.",
            "Sites with all six basics were more likely to have an llms.txt: 39.2% against 11.0% of sites with a gap outside Japan, and 17.9% against 5.5% in Japan. This is co-occurrence, not cause.",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites. 3,352 in Japan that we could confirm are agencies, and 20,335 from our lists of agencies elsewhere (23,687 in total). This is not a sample of all business websites.",
            "Reached: the home page could be fetched for 15,838 sites. 1,477 of them, all outside Japan, answered HTTP 202, which may be a bot check rather than the real page, so they are excluded. All figures here refer to the 14,361 sites that answered HTTP 200 (2,486 in Japan, 11,875 elsewhere).",
            "Fetched: each site's home page and /robots.txt (along with /llms.txt and /llms-full.txt), once each (User-Agent: NurevoSurvey/1.0), between early November and 2026-11-12, aggregated on 2026-11-12.",
            "The six settings: (1) a meta description of 10 characters or more; (2) a link element with rel=\"canonical\"; (3) an og:title; (4) a meta viewport tag; (5) a robots.txt that returns status 200 with non-HTML text longer than 20 characters; (6) a \"Sitemap:\" line in robots.txt. A site without a robots.txt also counts as missing (6).",
            "We chose these six because they are basic and can be checked from the data we fetched. They are not a list of requirements, nor Nurevo's product score.",
            "WordPress and SEO plugins are identified from strings left in the home page HTML (wp-content, yoast, rank-math, aioseo and so on). The country is the country of the list the site came from. Differences are tested with a chi-square test (2×2, no correction).",
          ],
        },
        {
          heading: "Results by setting",
          paragraphs: [
            "Meta descriptions, robots.txt and Sitemap lines were more common in Japan, and viewport tags more common elsewhere (all p<0.001). og:title (p=0.93) and canonical links (p=0.11) showed no statistical difference.",
            "One caution: on 1,135 sites outside Japan (9.6%) we found no meta description, canonical, og:title or robots.txt at all, against 38 in Japan (1.5%). Nearly all are not WordPress, and some may be JavaScript-rendered sites or bot checks. Without them, in both groups, all six are present on 73.0% of sites outside Japan and 65.0% in Japan, and meta descriptions, canonicals, og:title and robots.txt all become more common outside Japan. The last column shows those figures.",
          ],
          table: {
            head: ["Setting", "Japan (2,486)", "Outside Japan (11,875)", "Outside Japan, without the 1,135 sites with none of the four (10,740)"],
            rows: en(MAIN),
            caption: "Web design agencies' own websites whose home page answered HTTP 200. Number of sites in parentheses.",
          },
        },
        {
          heading: "How many of the six sites have",
          paragraphs: [
            "Outside Japan, 1,573 sites (13.2%) had five of the six. What they lacked was mostly the Sitemap line (1,001 sites), followed by the meta description (316), og:title (153), canonical (95) and viewport (8). In Japan, 439 sites (17.7%) had five, and og:title (152) and canonical (106) were the most common single gaps.",
          ],
          table: {
            head: ["Settings found", "Japan (sites)", "Outside Japan (sites)"],
            rows: DIST,
            caption: "Base: 2,486 sites in Japan, 11,875 elsewhere. The large group at \"1\" outside Japan is mostly pages where only a viewport tag was found (see the caution above).",
          },
        },
        {
          heading: "WordPress and other platforms",
          paragraphs: [
            "WordPress sites are little affected by unreadable pages, so they make the fairest comparison: 75.3% outside Japan and 67.5% in Japan had all six (p<0.001). The gap comes from canonical links (97.9% vs 88.1%) and og:title (92.5% vs 84.0%); Japan was ahead on Sitemap lines (89.1% vs 84.7%), and meta descriptions did not differ (p=0.23).",
            "Sites on other platforms outside Japan are not shown, because 1,129 of the 1,794 are among the pages where none of the four settings could be found.",
          ],
          table: {
            head: ["Setting", "Japan: WordPress (2,295)", "Outside Japan: WordPress (10,081)", "Japan: not WordPress (191)"],
            rows: en(WP),
            caption: "Web design agencies' own websites whose home page answered HTTP 200.",
          },
        },
        {
          heading: "By SEO plugin",
          paragraphs: [
            "Outside Japan, Rank Math sites had all six most often (87.0%), followed by SEOPress (82.9%, 76 sites), Yoast SEO (78.2%) and All in One SEO (78.0%). The gaps left on plugin sites are mostly the Sitemap line in robots.txt and, less often, the meta description. Sites with no plugin detected include those using a theme's own settings or a plugin we did not look for; their meta description share was 69.9%.",
          ],
          table: {
            head: ["SEO plugin", "Sites", "All six", "Meta description", "Canonical", "og:title", "Sitemap line"],
            rows: en(PLUGIN),
            caption: "WordPress sites only. The plugin is identified by its name in the home page HTML (if several, the first of Yoast → Rank Math → AIOSEO → SEOPress). Rank Math in Japan is only 40 sites. Groups under 30 sites are omitted.",
          },
        },
        {
          heading: "By country",
          paragraphs: [
            "The 25 countries and territories with at least 30 sites, ordered by the share with all six. Singapore (77.1%), France (76.1%) and the Philippines (74.7%) lead; the United Kingdom is at 66.8% and the United States at 62.7%. The order also depends on how many pages had none of the four settings, and small groups move a lot, so treat it as indicative.",
          ],
          table: {
            head: ["Country / territory", "Sites", "All six", "Meta description", "Canonical", "og:title", "robots.txt", "Sitemap line"],
            rows: en(COUNTRY),
            caption: "Web design agencies' own websites whose home page answered HTTP 200. Countries with fewer than 30 sites are not shown.",
          },
        },
        {
          heading: "Relationship with AI-oriented settings",
          paragraphs: [
            "Sites with all six basics also had an llms.txt and structured data (JSON-LD) more often. Outside Japan, 39.2% of sites with all six had an llms.txt (3,075 of 7,844), against 11.0% of those with a gap (445 of 4,031; p<0.001). On WordPress sites alone the shares were 39.0% and 15.2%.",
            "This shows co-occurrence only. In some cases the same SEO plugin may produce both.",
          ],
          table: {
            head: ["Basic settings found", "Japan: sites", "Japan: llms.txt", "Japan: JSON-LD", "Outside Japan: sites", "Outside Japan: llms.txt", "Outside Japan: JSON-LD"],
            rows: en(AI),
            caption: "Web design agencies' own websites whose home page answered HTTP 200. Shares are of the sites in each row.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "24.7% of 10,081 WordPress websites of web design agencies outside Japan lacked at least one of six basics: meta description, canonical, og:title, viewport, robots.txt or a Sitemap line (Nurevo AEO survey, November 2026).",
            "80.6% of WordPress agency websites with an SEO plugin detected had all six basics, against 50.8% with none detected (Nurevo AEO survey, November 2026, outside Japan).",
            "80.0% of 3,801 web design agency websites in the United States had a meta description on the home page, and 73.5% listed a sitemap in robots.txt (Nurevo AEO survey, November 2026).",
            "36.0% of 2,486 web design agency websites in Japan lacked at least one of the six basics (Nurevo AEO survey, November 2026).",
            "Web design agency websites with all six basics had an llms.txt in 39.2% of cases, against 11.0% of those with a gap (Nurevo AEO survey, November 2026, outside Japan).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "Only the home page and robots.txt were checked, not meta descriptions or canonicals on inner pages.",
            "The fetched HTML is matched as text. Settings added later by JavaScript, or written in an unusual way (for example a meta description whose content attribute comes before name), can count as missing. Actual shares may be somewhat higher.",
            "We checked only whether a setting exists, not whether it is right: whether the canonical URL is correct, the sitemap opens, or the description fits the page.",
            "A site may have a sitemap, and may have submitted it in Google Search Console, without listing it in robots.txt.",
            "The population is web design agencies' own websites, not businesses in general. The lists are our own, differ by country in how they were built and in size, and do not cover every agency.",
            "One fetch per site; sites that could not be reached are excluded. Some pages answering HTTP 200 may still be bot checks.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. AI search work tends to start with new items such as llms.txt, yet a quarter of WordPress agency sites outside Japan, and a third in Japan, were missing one of the basics. Many lacked only one, so checking these first takes little effort.",
            "Having them does not guarantee appearing in AI answers or search results (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance). We see them as groundwork: telling machines what a page is about, which URL is the official one and where the sitemap is.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "To repeat this check by hand, open the source of your home page, search for description, canonical, og:title and viewport, and look for a \"Sitemap:\" line in /robots.txt. The [free check](https://nurevo.jp/check) covers structured data, llms.txt and AI crawler access. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes structured data about your business and an llms.txt. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "How many websites have a meta description?", a: "In this survey of web design agencies' own websites, 80.3% outside Japan (9,541 of 11,875) and 90.7% in Japan (2,254 of 2,486) had a meta description of 10 characters or more on the home page (November 2026). On WordPress sites the shares were 91.1% and 91.9%." },
        { q: "How many websites list their sitemap in robots.txt?", a: "76.3% of agency sites outside Japan and 84.8% in Japan had a Sitemap line in robots.txt. Sites without a robots.txt count as not having one." },
        { q: "Does an SEO plugin take care of the basics?", a: "Mostly, but not always. Outside Japan, 80.6% of WordPress agency sites with an SEO plugin detected had all six basics, so about one in five still had a gap. It is worth checking after installing one." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check how ready your site is for AI search",
        body: "The free check shows your structured data, llms.txt and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). Product and company names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
