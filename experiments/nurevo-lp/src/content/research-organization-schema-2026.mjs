// Content page: research report. Which company facts (company type, address,
// contact point) web design agencies' own home pages publish as structured
// data, Japan and 24 other countries, November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js). Base: home pages answering HTTP 200 (14,361 = Japan 2,486 +
// elsewhere 11,875; the 1,477 HTTP 202 responses are excluded throughout).
// The raw file holds company names and domains: never publish them, nor any
// group under 30 sites. "Company type" = survey.js `org`: a JSON-LD @type
// containing Organization, LocalBusiness, Corporation or ProfessionalService
// (Japan 58.9% = summary.japan.orgSchema). Only @type names were stored, so an
// address given as plain text or a phone number given as `telephone` is not
// visible: say so wherever address/contact shares are quoted. Chi-square 2x2,
// no correction. No source pages were read, so nothing is claimed about what
// Google or any AI service requires.

const MAIN = [
  ["構造化データ（JSON-LD）", "Any JSON-LD", "69.4% (1,726)", "81.0% (9,615)", "72.9%", "92.5%"],
  ["会社の型", "Company type", "58.9% (1,464)", "71.5% (8,489)", "61.8%", "81.5%"],
  ["会社の型＋住所", "Company type + address", "16.1% (401)", "31.3% (3,712)", "15.9%", "34.6%"],
  ["会社の型＋住所＋連絡先", "Company type + address + contact point", "4.7% (118)", "14.1% (1,672)", "4.9%", "15.7%"],
  ["LocalBusiness または ProfessionalService", "LocalBusiness or ProfessionalService", "10.3% (255)", "24.7% (2,935)", "10.1%", "27.2%"],
  ["住所（PostalAddress）", "PostalAddress", "16.4% (407)", "31.4% (3,734)", "16.1%", "34.8%"],
  ["連絡先（ContactPoint）", "ContactPoint", "6.5% (161)", "17.6% (2,085)", "6.8%", "19.6%"],
  ["営業時間（OpeningHoursSpecification）", "OpeningHoursSpecification", "4.8% (120)", "10.8% (1,287)", "4.8%", "12.1%"],
  ["位置（GeoCoordinates）", "GeoCoordinates", "3.7% (91)", "14.4% (1,709)", "3.7%", "16.0%"],
  ["人物（Person）", "Person", "10.2% (253)", "20.2% (2,403)", "10.7%", "22.9%"],
  ["サービス（Service）", "Service", "3.5% (86)", "8.8% (1,049)", "3.5%", "9.7%"],
  ["評価の集計（AggregateRating）", "AggregateRating", "0.2% (5)", "6.9% (823)", "0.2%", "7.8%"],
];
const LEVEL = [
  ["JSON-LD なし", "No JSON-LD", "30.6% (760)", "19.0% (2,260)"],
  ["JSON-LD はあるが会社の型がない", "JSON-LD but no company type", "10.5% (262)", "9.5% (1,126)"],
  ["会社の型だけ（住所も連絡先もない）", "Company type only (no address or contact point)", "41.0% (1,020)", "36.8% (4,369)"],
  ["会社の型＋住所", "Company type + address", "11.4% (283)", "17.2% (2,040)"],
  ["会社の型＋連絡先", "Company type + contact point", "1.7% (43)", "3.4% (408)"],
  ["会社の型＋住所＋連絡先", "Company type + address + contact point", "4.7% (118)", "14.1% (1,672)"],
];
const TYPE = [
  ["日本：LocalBusiness 等", "Japan: LocalBusiness or ProfessionalService", "255", "95.7%", "23.5%", "42.4%", "33.7%"],
  ["日本：Organization 等だけ", "Japan: Organization or similar only", "1,209", "13.0%", "8.4%", "0.7%", "0.3%"],
  ["海外：LocalBusiness 等", "Outside Japan: LocalBusiness or ProfessionalService", "2,935", "91.2%", "33.9%", "40.4%", "50.3%"],
  ["海外：Organization 等だけ", "Outside Japan: Organization or similar only", "5,554", "18.6%", "19.6%", "1.7%", "4.1%"],
];
const PLUGIN = [
  ["日本：Yoast SEO", "Japan: Yoast SEO", "331", "71.6%", "18.4%", "6.3%", "6.3%", "11.5%"],
  ["日本：Rank Math", "Japan: Rank Math", "40", "92.5%", "52.5%", "27.5%", "25.0%", "32.5%"],
  ["日本：All in One SEO", "Japan: All in One SEO", "807", "93.1%", "11.8%", "6.6%", "3.5%", "7.8%"],
  ["日本：検出なし", "Japan: None detected", "1,115", "35.2%", "16.8%", "6.2%", "4.8%", "10.5%"],
  ["海外：Yoast SEO", "Outside Japan: Yoast SEO", "5,356", "80.1%", "25.0%", "12.1%", "9.7%", "20.1%"],
  ["海外：Rank Math", "Outside Japan: Rank Math", "2,237", "99.1%", "59.1%", "31.7%", "27.7%", "44.3%"],
  ["海外：All in One SEO", "Outside Japan: All in One SEO", "614", "97.2%", "23.3%", "13.2%", "9.6%", "22.5%"],
  ["海外：SEOPress", "Outside Japan: SEOPress", "76", "89.5%", "56.6%", "65.8%", "42.1%", "56.6%"],
  ["海外：検出なし", "Outside Japan: None detected", "1,798", "58.0%", "36.0%", "27.1%", "19.5%", "27.5%"],
];
const COUNTRY = [
  ["シンガポール", "Singapore", "594", "79.1%", "43.6%", "31.5%", "25.4%", "24.7%", "13.1%"],
  ["インド", "India", "1,531", "77.5%", "36.0%", "25.3%", "20.4%", "25.7%", "11.0%"],
  ["マレーシア", "Malaysia", "78", "48.7%", "34.6%", "16.7%", "16.7%", "29.5%", "7.7%"],
  ["台湾", "Taiwan", "59", "66.1%", "33.9%", "16.9%", "15.3%", "30.5%", "0.0%"],
  ["オーストラリア", "Australia", "1,469", "72.8%", "33.5%", "17.2%", "14.6%", "29.1%", "8.0%"],
  ["フランス", "France", "398", "82.7%", "32.9%", "15.3%", "11.6%", "26.4%", "6.3%"],
  ["スペイン", "Spain", "234", "66.7%", "31.2%", "16.7%", "15.4%", "23.1%", "7.3%"],
  ["イギリス", "United Kingdom", "802", "70.0%", "31.0%", "14.7%", "12.6%", "24.7%", "6.1%"],
  ["フィリピン", "Philippines", "225", "79.1%", "30.7%", "18.7%", "14.7%", "23.1%", "3.6%"],
  ["カナダ", "Canada", "786", "70.1%", "30.2%", "16.3%", "12.7%", "24.7%", "4.6%"],
  ["ブラジル", "Brazil", "252", "70.6%", "29.4%", "15.9%", "12.7%", "18.7%", "6.0%"],
  ["アイルランド", "Ireland", "223", "65.0%", "29.1%", "14.3%", "11.7%", "22.4%", "4.5%"],
  ["アメリカ", "United States", "3,801", "69.9%", "28.3%", "14.7%", "11.4%", "23.7%", "5.4%"],
  ["南アフリカ", "South Africa", "373", "69.7%", "28.2%", "17.2%", "12.6%", "22.0%", "4.8%"],
  ["コロンビア", "Colombia", "79", "58.2%", "27.8%", "15.2%", "10.1%", "24.1%", "5.1%"],
  ["香港", "Hong Kong", "65", "75.4%", "27.7%", "13.8%", "12.3%", "23.1%", "3.1%"],
  ["ニュージーランド", "New Zealand", "380", "69.7%", "27.4%", "14.5%", "10.5%", "24.2%", "6.8%"],
  ["イタリア", "Italy", "85", "57.6%", "27.1%", "11.8%", "10.6%", "21.2%", "11.8%"],
  ["オランダ", "Netherlands", "112", "66.1%", "25.9%", "9.8%", "8.9%", "18.8%", "8.0%"],
  ["ポルトガル", "Portugal", "45", "57.8%", "24.4%", "13.3%", "11.1%", "17.8%", "6.7%"],
  ["アルゼンチン", "Argentina", "74", "55.4%", "24.3%", "18.9%", "12.2%", "27.0%", "5.4%"],
  ["メキシコ", "Mexico", "104", "57.7%", "23.1%", "11.5%", "9.6%", "21.2%", "2.9%"],
  ["韓国", "South Korea", "35", "54.3%", "22.9%", "20.0%", "14.3%", "17.1%", "0.0%"],
  ["チリ", "Chile", "43", "44.2%", "20.9%", "16.3%", "14.0%", "20.9%", "7.0%"],
  ["日本", "Japan", "2,486", "58.9%", "16.1%", "6.5%", "4.7%", "10.3%", "0.2%"],
];
const AI = [
  ["JSON-LD なし", "No JSON-LD", "760", "2.1%", "2,260", "5.0%"],
  ["JSON-LD はあるが会社の型がない", "JSON-LD but no company type", "262", "9.9%", "1,126", "13.4%"],
  ["会社の型だけ（住所も連絡先もない）", "Company type only (no address or contact point)", "1,020", "14.9%", "4,369", "28.2%"],
  ["会社の型＋住所", "Company type + address", "283", "31.1%", "2,040", "47.9%"],
  ["会社の型＋連絡先", "Company type + contact point", "43", "14.0%", "408", "39.7%"],
  ["会社の型＋住所＋連絡先", "Company type + address + contact point", "118", "38.1%", "1,672", "53.1%"],
];

const ja = (rows) => rows.map(([a, , ...v]) => [a, ...v]);
const en = (rows) => rows.map(([, b, ...v]) => [b, ...v]);

export default {
  slug: "research-organization-schema-2026",
  targetQueries: [
    "Organization 構造化データ 導入率 調査",
    "LocalBusiness 構造化データ 割合",
    "会社情報 構造化データ 住所 調査 2026",
    "Web制作会社 構造化データ 会社情報",
    "organization schema usage statistics",
    "how many websites use LocalBusiness schema",
    "PostalAddress schema adoption survey 2026",
  ],
  related: ["research-japan-vs-overseas-2026", "research-wordpress-seo-plugins-2026", "research-llms-txt-adoption-2026", "company-profile-page-ai-search"],
  locales: {
    ja: {
      title: "会社の住所まで構造化データにある制作会社は16.1%【2,486件調査】 | Nurevo",
      description: "国内Web制作会社の自社サイト2,486件を調査。構造化データに会社の型があるのは58.9%、住所まであるのは16.1%（海外31.3%）。SEOプラグイン別・25か国の表つき。",
      h1: "会社情報の構造化データの実態：会社の型・住所・連絡先はどこまで書かれているか（Web制作会社の自社サイト14,361件、2026年11月）",
      lead: "国内のWeb制作会社の自社サイト2,486件のトップページを調べたところ、構造化データ（JSON-LD）に会社を表す型（Organization や LocalBusiness など）があったのは58.9%（1,464件）でした。住所のデータまであったのは16.1%（401件）、住所と連絡先の両方があったのは4.7%（118件）です。海外（11,875件）では、それぞれ71.5%・31.3%・14.1%でした。",
      intro: [
        "公開：2026年12月16日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと、会社情報の構造化データを出力する WordPress プラグインを提供しており、この分野に利害があります。",
        "同じ調査から、[日本と海外の比較](/ja/guide/research-japan-vs-overseas-2026)、[SEOプラグイン別レポート](/ja/guide/research-wordpress-seo-plugins-2026)、[llms.txt の導入率](/ja/guide/research-llms-txt-adoption-2026)も公開しています。このレポートは、構造化データの中に「どの会社か・どこにあるか・どう連絡するか」がどこまで書かれているかだけを見たものです。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "国内の制作会社サイトで、会社の型と住所の両方が構造化データにあったのは16.1%（2,486件中401件）。海外は31.3%（11,875件中3,712件）で、1.9倍の差がありました（p<0.001）。",
            "国内で会社の型がある1,464件のうち69.7%（1,020件）には、住所（PostalAddress）も連絡先（ContactPoint）もありませんでした。海外では51.5%（8,489件中4,369件）です。",
            "国内の WordPress サイトでは、SEOプラグインが検出されたサイトの87.0%に会社の型がありましたが（検出なしは35.2%）、住所まであるサイトは15.0%で、検出なしの16.8%と差がありませんでした（p=0.25）。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本3,352件（制作会社であることを確認できたもの）と海外20,335件、計23,687件。一般企業のサイト全体ではありません。",
            "到達：トップページを取得できたのは15,838件。このうち海外の1,477件は HTTP 202 を返し、ボット確認など別のページの可能性があるため除きました。このレポートの数字は、HTTP 200 で取得できた14,361件（日本2,486件、海外11,875件）についてのものです。",
            "取得したもの：各サイトのトップページを1回（あわせて /robots.txt、/llms.txt、/llms-full.txt）。User-Agent は NurevoSurvey/1.0。2026年11月上旬から11月12日にかけて取得し、11月12日に集計しました。",
            "判定：トップページのHTMLにある JSON-LD を読み、使われている型（@type）の名前を集めました。「会社の型」は、型の名前に Organization・LocalBusiness・Corporation・ProfessionalService のいずれかを含むもの。「住所」は PostalAddress、「連絡先」は ContactPoint という型があるものです。",
            "記録したのは型の名前だけです。住所を PostalAddress を使わず文字だけで書いたものや、電話番号を telephone の項目だけで書いたものは「なし」と数えています。microdata で書かれた型は含みません。",
            "WordPress とSEOプラグインは、トップページのHTMLに残る文字列（wp-content、yoast、rank-math、aioseo など）で判定しました。国は当社の収集リストでの所在国です。差の検定はカイ二乗検定（2×2、補正なし）です。",
          ],
        },
        {
          heading: "結果：項目別の割合（日本と海外）",
          paragraphs: [
            "表のどの項目も海外のほうが高い値でした（いずれも p<0.001）。会社の型があるかどうかの差（58.9%・71.5%）より、住所や連絡先まで書いているかの差のほうが大きく、連絡先は6.5%・17.6%、位置（緯度・経度）は3.7%・14.4%でした。",
            "評価の集計（AggregateRating）は海外の6.9%（823件）にありましたが、日本では5件（0.2%）でした。どの対象への評価か、内容が正しいかは確認していません。",
            "海外には、meta description・canonical・OGP・robots.txt のどれも見つからず、中身を読めていない可能性があるページが1,135件あります（日本38件）。これを両方から除くと、会社の型＋住所は日本16.4%・海外34.6%で、差は少し開きます。",
          ],
          table: {
            head: ["項目", "日本（2,486件）", "海外（11,875件）", "日本：WordPress（2,295件）", "海外：WordPress（10,081件）"],
            rows: ja(MAIN),
            caption: "Web制作会社の自社サイトで、トップページを HTTP 200 で取得できたもの。かっこ内は件数。",
          },
        },
        {
          heading: "どこまで書かれているか",
          paragraphs: [
            "サイトを、構造化データに書かれている会社情報の段階で6つに分けました。日本で最も多いのは「会社の型だけ」の41.0%（1,020件）です。JSON-LD がない30.6%（760件）と、JSON-LD はあっても会社の型がない10.5%（262件）を合わせると、41.1%（1,022件）のサイトには会社を表す型がありませんでした。",
          ],
          table: {
            head: ["トップページの構造化データ", "日本（件数）", "海外（件数）"],
            rows: ja(LEVEL),
            caption: "分母は日本2,486件、海外11,875件。各サイトはどれか1つの段階に入ります。",
          },
        },
        {
          heading: "型の選び方による違い",
          paragraphs: [
            "会社の型があるサイトを、LocalBusiness か ProfessionalService を使っているサイトと、Organization など（Corporation を含む）だけのサイトに分けました。国内では、前者の95.7%（255件中244件）に住所があり、後者では13.0%（1,209件中157件）でした。海外も91.2%と18.6%で、同じ傾向です。",
            "同時に見られるという事実で、型を変えれば住所が入るという意味ではありません。LocalBusiness を選ぶサイトは、住所や営業時間もあわせて入力している、と読むのが自然です。",
          ],
          table: {
            head: ["使っている会社の型", "件数", "住所", "連絡先", "営業時間", "位置"],
            rows: ja(TYPE),
            caption: "「LocalBusiness 等」は LocalBusiness または ProfessionalService があるサイト。住所などは、ページ内のどこかにその型があるかどうかで数えています。",
          },
        },
        {
          heading: "SEOプラグイン別",
          paragraphs: [
            "国内で最も多い All in One SEO（807件）では、93.1%に会社の型がありましたが、住所まであるのは11.8%でした。Yoast SEO（331件）は71.6%と18.4%です。SEOプラグインが検出されたサイト全体（1,180件）では87.0%と15.0%、検出されなかったサイト（1,115件）では35.2%と16.8%で、会社の型には大きな差がある一方、住所には統計的な差がありませんでした（p=0.25）。",
            "海外も同じで、住所まであるサイトは検出あり34.4%（8,283件）・検出なし36.0%（1,798件）でした（p=0.19）。ただしプラグインごとの差は大きく、海外の Rank Math では59.1%、All in One SEO では23.3%でした。プラグインの機能の差か、使う人の入力の差かは、この調査では分かりません。",
          ],
          table: {
            head: ["SEOプラグイン", "件数", "会社の型", "会社の型＋住所", "連絡先", "3つすべて", "LocalBusiness 等"],
            rows: ja(PLUGIN),
            caption: "WordPress のサイトのみ。プラグインはトップページのHTMLに残る名前で判定（複数ある場合は Yoast → Rank Math → AIOSEO → SEOPress の順で1つ）。日本の Rank Math は40件と少ないため参考値。30件未満の区分は省略。",
          },
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "30件以上ある25の国・地域を、会社の型と住所の両方がある割合の順に並べました。1位はシンガポール（43.6%）、2位はインド（36.0%）で、日本（16.1%）は最も低い値でした。ただし、件数の少ないチリ（43件）・韓国（35件）・メキシコ（104件）と日本との差は、統計的にはっきりしたものではありません（p=0.40・0.28・0.061）。",
          ],
          table: {
            head: ["国・地域", "件数", "会社の型", "会社の型＋住所", "連絡先", "3つすべて", "LocalBusiness 等", "評価の集計"],
            rows: ja(COUNTRY),
            caption: "トップページを HTTP 200 で取得できたWeb制作会社の自社サイト。「3つすべて」は会社の型・住所・連絡先。30件未満の国・地域は省略。",
          },
        },
        {
          heading: "llms.txt との関係",
          paragraphs: [
            "会社の型と住所があるサイトには、llms.txt も多く見られました。国内では33.2%（401件中133件）、それ以外のサイトでは9.6%（2,085件中200件）です（p<0.001）。WordPress のサイトに限っても34.1%と10.2%でした。海外は50.2%と20.3%です。",
            "これも同時に見られるという事実で、因果関係を示すものではありません。1つのプラグインが会社情報と llms.txt の両方を出力している場合も含まれます。",
          ],
          table: {
            head: ["トップページの構造化データ", "日本：件数", "日本：llms.txt", "海外：件数", "海外：llms.txt"],
            rows: ja(AI),
            caption: "割合は各行の件数に対するもの。日本の「会社の型＋連絡先」は43件と少ないため参考値。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイトのうち、トップページの構造化データに会社の型と住所の両方があったのは16.1%（2,486件中401件）で、海外は31.3%だった（Nurevo AEO 調査、2026年11月）。",
            "国内Web制作会社の自社サイトの58.9%が、Organization や LocalBusiness など会社を表す構造化データをトップページに載せていた（Nurevo AEO 調査、2026年11月）。",
            "会社を表す構造化データがある国内の制作会社サイトの69.7%には、住所（PostalAddress）も連絡先（ContactPoint）もなかった（Nurevo AEO 調査、2026年11月）。",
            "国内の WordPress 制作会社サイトで会社の型と住所の両方があったのは、SEOプラグインが検出されたサイトで15.0%、検出されなかったサイトで16.8%だった（Nurevo AEO 調査、2026年11月）。",
            "LocalBusiness または ProfessionalService の構造化データを使う制作会社サイトは、日本10.3%、海外24.7%だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "トップページだけを見ています。会社概要ページやアクセスページにだけ会社情報の構造化データを載せているサイトは「なし」と数えています。",
            "型の名前だけで判定しています。住所や電話番号が文字だけで書かれたもの、型の名前の書き方が標準と違うもの（小文字など）は数えていません。実際に住所や電話番号を構造化データに書いているサイトは、この数字より多い可能性があります。",
            "書かれた会社情報が正しいか、その会社自身のものかは確認していません。Organization は、記事の発行元など別の役割で使われている場合も含みます。",
            "JavaScript で後から追加される構造化データは見えません。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、国ごとに集め方や件数が異なり、各国の制作会社を網羅していません。",
            "各サイト1回の取得による結果で、到達できなかったサイトは含みません。HTTP 200 のページにも、ボット確認の画面などが混じっている可能性があります。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。SEOプラグインを入れると会社の型は付きやすくなりますが、住所や連絡先は、会社ごとに入力しないと埋まらない項目です。国内で「会社の型だけ」のサイトが最も多いのは、この入力が残っているためではないかと考えています。新しく何かを導入する前に、いま使っているプラグインの会社情報の欄を確かめるのが近道です。",
            "会社情報を構造化データに書いても、AIの回答や検索結果に必ず出るわけではありません（当社の[別の調査](/ja/guide/aeo-signals-ai-answers-study)では、サイト側の対策と登場率の関係は見られませんでした）。社名・所在地・連絡先を機械が取り違えないようにするための土台、という位置づけで考えています。所在地を公開していない会社が、無理に載せる必要はありません。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "トップページのソースを開き、「application/ld+json」を検索して、Organization や LocalBusiness、PostalAddress、ContactPoint があるかを見れば、この調査と同じ項目を手元で確かめられます。会社概要ページの書き方は[会社概要ページのAI検索対策](/ja/guide/company-profile-page-ai-search)にまとめています。[無料チェック](https://nurevo.jp/check)では、構造化データ・llms.txt・AIクローラーの許可状況を確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で、会社情報の構造化データと llms.txt を出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "Organization の構造化データを入れているサイトはどのくらいありますか？", a: "この調査では、国内のWeb制作会社の自社サイトの58.9%（2,486件中1,464件）のトップページに、Organization や LocalBusiness など会社を表す型がありました（2026年11月）。Organization という型だけで数えると54.4%です。一般企業のサイト全体の数字ではありません。" },
        { q: "LocalBusiness の構造化データはどのくらい使われていますか？", a: "LocalBusiness は国内の制作会社サイトの5.4%、海外の13.9%でした。ProfessionalService を含めると10.3%と24.7%です。" },
        { q: "SEOプラグインを入れれば、住所も構造化データに入りますか？", a: "入っていないサイトが多くありました。国内の WordPress サイトで会社の型と住所の両方があったのは、SEOプラグインが検出されたサイトの15.0%です。プラグインの設定画面で、会社情報の欄が埋まっているかを確かめてください。" },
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
      title: "Organization Schema Survey: 14,361 Web Agency Sites | Nurevo",
      description: "71.5% of web agency sites outside Japan mark up their company, but only 31.3% include an address. Figures by type, SEO plugin and 25 countries. November 2026.",
      h1: "How many websites publish their company details as structured data? A survey of 14,361 web agency sites (November 2026)",
      lead: "We checked the home pages of 14,361 web design agency websites for structured data (JSON-LD) that says who the company is. Outside Japan, 71.5% (8,489 of 11,875) had a company type such as Organization or LocalBusiness, 31.3% (3,712) also had an address, and 14.1% (1,672) had an address and a contact point. In Japan the shares were 58.9%, 16.1% and 4.7%.",
      intro: [
        "Published 2026-12-16. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and offers a WordPress plugin that outputs company structured data, and so has an interest in this topic.",
        "From the same survey: [Japan vs. 24 other countries](/guide/research-japan-vs-overseas-2026), the [SEO plugin report](/guide/research-wordpress-seo-plugins-2026) and [llms.txt adoption](/guide/research-llms-txt-adoption-2026). This report looks only at how far structured data says which company this is, where it is and how to reach it.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "31.3% of agency sites outside Japan (3,712 of 11,875) had both a company type and an address in their home page structured data. In Japan it was 16.1% (401 of 2,486; p<0.001).",
            "Of the 8,489 sites outside Japan with a company type, 51.5% (4,369) had neither an address (PostalAddress) nor a contact point (ContactPoint). In Japan it was 69.7% (1,020 of 1,464).",
            "On WordPress, sites with an SEO plugin detected had a company type far more often (86.6% vs 58.0% outside Japan), but not an address: 34.4% with a plugin and 36.0% without (p=0.19).",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites. 3,352 in Japan (confirmed to be agencies) and 20,335 elsewhere, 23,687 in total. This is not a sample of businesses in general.",
            "Reached: 15,838 home pages. Of these, 1,477 outside Japan answered with HTTP 202 and may be bot checks or other stand-in pages, so they are excluded. All figures here are for the 14,361 sites that answered HTTP 200 (2,486 in Japan, 11,875 elsewhere).",
            "Fetched: each home page once (along with /robots.txt, /llms.txt and /llms-full.txt), as NurevoSurvey/1.0, from early November to November 12, 2026; aggregated on November 12.",
            "Detection: we parsed the JSON-LD in the home page HTML and collected the type names (@type). \"Company type\" means a type name containing Organization, LocalBusiness, Corporation or ProfessionalService. \"Address\" means a PostalAddress and \"contact point\" a ContactPoint.",
            "Only type names were recorded. An address written as plain text without PostalAddress, or a phone number given only as a telephone property, counts as missing. Types written as microdata are not included.",
            "WordPress and SEO plugins were identified from strings in the home page HTML (wp-content, yoast, rank-math, aioseo and so on). Country is the location in our own list. Differences were tested with a chi-square test (2×2, no correction).",
          ],
        },
        {
          heading: "Results by item",
          paragraphs: [
            "Every item in the table was more common outside Japan (all p<0.001). The gap is wider for details than for the company type itself: contact points were on 17.6% of sites outside Japan and 6.5% in Japan, and coordinates on 14.4% and 3.7%.",
            "AggregateRating appeared on 6.9% of sites outside Japan (823) but on only 5 in Japan (0.2%). We did not check what was being rated or whether the ratings were accurate.",
            "Outside Japan, 1,135 pages had no meta description, canonical link, Open Graph title or robots.txt, so we may not have been able to read their content (38 in Japan). Without them, the share with a company type and an address is 34.6% outside Japan and 16.4% in Japan.",
          ],
          table: {
            head: ["Item", "Japan (2,486)", "Outside Japan (11,875)", "Japan: WordPress (2,295)", "Outside Japan: WordPress (10,081)"],
            rows: en(MAIN),
            caption: "Web design agencies' own websites whose home page answered HTTP 200. Site counts in parentheses.",
          },
        },
        {
          heading: "How far the details go",
          paragraphs: [
            "We sorted sites into six levels by the company details in their structured data. The largest group, both in Japan (41.0%) and elsewhere (36.8%), had a company type and nothing more. Outside Japan, 28.5% of sites (3,386) had no company type at all: 19.0% had no JSON-LD, and 9.5% had JSON-LD without one.",
          ],
          table: {
            head: ["Structured data on the home page", "Japan (sites)", "Outside Japan (sites)"],
            rows: en(LEVEL),
            caption: "Out of 2,486 sites in Japan and 11,875 elsewhere. Each site falls into exactly one level.",
          },
        },
        {
          heading: "By the type chosen",
          paragraphs: [
            "We split sites with a company type into those using LocalBusiness or ProfessionalService and those using only Organization or similar (including Corporation). Outside Japan, 91.2% of the first group had an address (2,678 of 2,935), against 18.6% of the second (1,034 of 5,554). Japan showed the same pattern: 95.7% and 13.0%.",
            "This shows co-occurrence; changing the type does not by itself add an address. A natural reading is that sites choosing LocalBusiness also fill in the address and opening hours.",
          ],
          table: {
            head: ["Company type used", "Sites", "Address", "Contact point", "Opening hours", "Coordinates"],
            rows: en(TYPE),
            caption: "Address and the other details are counted when the type appears anywhere in the page's JSON-LD.",
          },
        },
        {
          heading: "By SEO plugin",
          paragraphs: [
            "Outside Japan, 99.1% of Rank Math sites had a company type and 59.1% also had an address. For Yoast SEO, the most common plugin (5,356 sites), the shares were 80.1% and 25.0%; for All in One SEO, 97.2% and 23.3%.",
            "Taken together, sites with a plugin detected (8,283) were no more likely to have an address than those without (1,798): 34.4% and 36.0% (p=0.19). Japan was similar, at 15.0% and 16.8% (p=0.25). The survey cannot tell whether differences between plugins come from their features or from what their users fill in.",
          ],
          table: {
            head: ["SEO plugin", "Sites", "Company type", "Company type + address", "Contact point", "All three", "LocalBusiness or ProfessionalService"],
            rows: en(PLUGIN),
            caption: "WordPress sites only. The plugin is identified by its name in the home page HTML (if several, the first of Yoast → Rank Math → AIOSEO → SEOPress). Rank Math in Japan is only 40 sites. Groups under 30 sites are omitted.",
          },
        },
        {
          heading: "By country",
          paragraphs: [
            "The 25 countries and territories with at least 30 sites, ordered by the share with both a company type and an address. Singapore (43.6%) and India (36.0%) lead; Australia is at 33.5%, the United Kingdom at 31.0% and the United States at 28.3%. Japan is lowest at 16.1%, although its difference from the small groups for Chile (43 sites), South Korea (35) and Mexico (104) is not statistically clear (p=0.40, 0.28 and 0.061).",
          ],
          table: {
            head: ["Country / territory", "Sites", "Company type", "Company type + address", "Contact point", "All three", "LocalBusiness or ProfessionalService", "AggregateRating"],
            rows: en(COUNTRY),
            caption: "Web design agencies' own websites whose home page answered HTTP 200. \"All three\" means company type, address and contact point. Countries with fewer than 30 sites are not shown.",
          },
        },
        {
          heading: "Relationship with llms.txt",
          paragraphs: [
            "Sites with a company type and an address also had an llms.txt more often. Outside Japan the share was 50.2% (1,864 of 3,712), against 20.3% of the other sites (1,656 of 8,163; p<0.001). On WordPress sites alone it was 50.4% and 24.0%. In Japan the shares were 33.2% and 9.6%.",
            "Again this is co-occurrence, not cause. In some cases one plugin may produce both the company details and the llms.txt.",
          ],
          table: {
            head: ["Structured data on the home page", "Japan: sites", "Japan: llms.txt", "Outside Japan: sites", "Outside Japan: llms.txt"],
            rows: en(AI),
            caption: "Shares are of the sites in each row. \"Company type + contact point\" in Japan is only 43 sites.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "71.5% of 11,875 web design agency websites outside Japan had company structured data such as Organization or LocalBusiness on the home page, but only 31.3% also included an address (Nurevo AEO survey, November 2026).",
            "51.5% of web agency websites with company structured data had neither a PostalAddress nor a ContactPoint (Nurevo AEO survey, November 2026, outside Japan).",
            "WordPress agency sites with an SEO plugin were no more likely to publish a company address in structured data than those without one: 34.4% and 36.0% (Nurevo AEO survey, November 2026, outside Japan).",
            "28.3% of 3,801 web design agency websites in the United States had a company type and an address in their home page structured data, against 43.6% in Singapore and 16.1% in Japan (Nurevo AEO survey, November 2026).",
            "24.7% of web design agency websites outside Japan used LocalBusiness or ProfessionalService structured data, against 10.3% in Japan (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "Only the home page was checked. Sites that publish company structured data only on an about or contact page count as not having it.",
            "We matched type names only. Addresses or phone numbers written as plain text, and type names in non-standard spelling (such as lower case), are not counted, so the actual share publishing an address or phone number may be higher.",
            "We did not check whether the details are correct or belong to the company itself. An Organization can also appear in another role, such as the publisher of an article.",
            "Structured data added later by JavaScript is not visible.",
            "The population is web design agencies' own websites, not businesses in general. The lists are our own, differ by country in how they were built and in size, and do not cover every agency.",
            "One fetch per site; sites that could not be reached are excluded. Some pages answering HTTP 200 may still be bot checks.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. An SEO plugin tends to add the company type, but an address and a contact point have to be filled in for each company. We suspect that this unfinished step is why \"company type only\" is the largest group. Before adding anything new, it is worth checking the company details screen of the plugin you already use.",
            "Publishing these details does not guarantee appearing in AI answers or search results (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance). We see them as groundwork that helps machines avoid mixing up a company's name, location and contact details. A company that does not make its address public has no need to add one.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "To repeat this check by hand, open the source of your home page, search for \"application/ld+json\", and look for Organization or LocalBusiness, PostalAddress and ContactPoint. Our guide to [about pages and AI search](/guide/company-profile-page-ai-search) covers the page itself. The [free check](https://nurevo.jp/check) covers structured data, llms.txt and AI crawler access. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes structured data about your business and an llms.txt. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "How many websites use Organization schema?", a: "In this survey of web design agencies' own websites, 71.5% outside Japan and 58.9% in Japan had a company type such as Organization or LocalBusiness on the home page (November 2026). Counting the Organization type alone, the shares were 67.1% and 54.4%." },
        { q: "How many websites use LocalBusiness schema?", a: "LocalBusiness was on 13.9% of agency sites outside Japan and 5.4% in Japan. Including ProfessionalService, the shares were 24.7% and 10.3%." },
        { q: "Does an SEO plugin add my address to structured data?", a: "Often it was not there. Outside Japan, 34.4% of WordPress agency sites with an SEO plugin detected had both a company type and an address. Check that the company details in your plugin's settings are filled in." },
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
