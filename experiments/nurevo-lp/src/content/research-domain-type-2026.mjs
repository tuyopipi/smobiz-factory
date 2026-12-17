// Content page: research report. Web design agencies' own websites by domain
// ending (.com, .jp, .co.jp, country-code domains), and how ready each group
// is for AI search. November 2026.
//
// Every number comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js). Base: home pages answering HTTP 200 (14,361 = Japan 2,486 +
// elsewhere 11,875; the 1,477 HTTP 202 responses are excluded). The raw file
// holds company names and domains: never publish them, nor any group under 30
// sites. The ending is that of the domain in our list, not of the address a
// site may redirect to. Within-country comparison: 23 countries with a
// country-code domain and .com (the United States left out), ccTLD 3,147 vs
// .com 3,729 sites, Mantel-Haenszel odds ratio stratified by country. Other
// differences: chi-square, no correction. "All six" = survey.js score 6.

const JPDIST = [
  [".com", ".com", "906", "36.4%", "27.1%", "36.9%"],
  [".jp（.co.jp 等を除く）", ".jp (excluding .co.jp and similar)", "667", "26.8%", "30.6%", "27.0%"],
  [".co.jp", ".co.jp", "616", "24.8%", "33.3%", "23.1%"],
  [".net", ".net", "170", "6.8%", "3.5%", "7.4%"],
  [".biz", ".biz", "34", "1.4%", "2.4%", "1.4%"],
  ["その他", "Other", "93", "3.7%", "3.1%", "4.3%"],
];
const JPRES = [
  [".com", ".com", "906", "12.9%", "71.0%", "58.6%", "90.6%", "87.2%", "82.5%", "90.9%", "10.0%"],
  [".jp（.co.jp 等を除く）", ".jp (excluding .co.jp and similar)", "667", "13.5%", "66.9%", "58.6%", "89.5%", "80.4%", "79.5%", "90.7%", "10.3%"],
  [".co.jp", ".co.jp", "616", "14.8%", "71.6%", "61.4%", "92.2%", "84.6%", "83.0%", "95.5%", "11.5%"],
  [".net", ".net", "170", "9.4%", "66.5%", "54.7%", "90.0%", "87.6%", "80.6%", "91.2%", "7.6%"],
  [".biz", ".biz", "34", "11.8%", "73.5%", "58.8%", "82.4%", "85.3%", "73.5%", "79.4%", "8.8%"],
  ["国内全体", "All Japan", "2,486", "13.4%", "69.4%", "58.9%", "90.7%", "84.6%", "81.3%", "91.8%", "10.4%"],
];
const JPWP = [
  [".com", ".com", "838", "13.1%", "74.2%", "95.1%", "10.3%"],
  [".jp（.co.jp 等を除く）", ".jp (excluding .co.jp and similar)", "609", "14.3%", "71.4%", "94.9%", "11.0%"],
  [".co.jp", ".co.jp", "577", "15.4%", "73.7%", "97.6%", "12.0%"],
  [".net", ".net", "158", "10.1%", "69.6%", "95.6%", "8.2%"],
];
const COUNTRY = [
  ["オーストラリア（.au）", "Australia (.au)", "1,469", "65.1% (956)", "22.8% (335)", "26.5%", "32.8%", "0.026"],
  ["イギリス（.uk）", "United Kingdom (.uk)", "802", "52.9% (424)", "33.4% (268)", "24.1%", "27.2%", "0.348"],
  ["カナダ（.ca）", "Canada (.ca)", "786", "32.7% (257)", "55.5% (436)", "23.7%", "28.0%", "0.221"],
  ["インド（.in）", "India (.in)", "1,531", "14.2% (217)", "80.1% (1,226)", "35.0%", "37.4%", "0.497"],
  ["フランス（.fr）", "France (.fr)", "398", "52.0% (207)", "34.9% (139)", "21.7%", "34.5%", "0.009"],
  ["ニュージーランド（.nz）", "New Zealand (.nz)", "380", "38.2% (145)", "30.5% (116)", "20.7%", "36.2%", "0.005"],
  ["南アフリカ（.za）", "South Africa (.za)", "373", "38.6% (144)", "38.3% (143)", "25.0%", "35.0%", "0.065"],
  ["アイルランド（.ie）", "Ireland (.ie)", "223", "43.5% (97)", "32.3% (72)", "21.6%", "26.4%", "0.473"],
  ["ブラジル（.br）", "Brazil (.br)", "252", "50.8% (128)", "21.4% (54)", "38.3%", "37.0%", "0.874"],
  ["スペイン（.es）", "Spain (.es)", "234", "29.9% (70)", "58.1% (136)", "28.6%", "35.3%", "0.331"],
  ["メキシコ（.mx）", "Mexico (.mx)", "104", "42.3% (44)", "48.1% (50)", "22.7%", "22.0%", "0.933"],
  ["シンガポール（.sg）", "Singapore (.sg)", "594", "7.9% (47)", "65.3% (388)", "27.7%", "42.3%", "0.054"],
  ["マレーシア（.my）", "Malaysia (.my)", "78", "48.7% (38)", "43.6% (34)", "26.3%", "14.7%", "0.226"],
];
const GENERIC = [
  [".com", ".com", "7,068", "30.7%", "81.7%", "71.5%", "10.2%", "88.8%", "25.3%"],
  [".net", ".net", "224", "29.0%", "75.9%", "63.8%", "9.4%", "87.1%", "23.7%"],
  [".co", ".co", "204", "35.8%", "83.8%", "77.0%", "12.7%", "89.7%", "28.4%"],
  [".agency", ".agency", "120", "34.2%", "88.3%", "82.5%", "15.0%", "95.0%", "30.8%"],
  [".io", ".io", "94", "34.0%", "79.8%", "69.1%", "24.5%", "83.0%", "27.7%"],
  [".digital", ".digital", "65", "27.7%", "86.2%", "78.5%", "6.2%", "92.3%", "21.5%"],
  ["海外全体", "All outside Japan", "11,875", "29.6%", "81.0%", "71.5%", "10.5%", "87.6%", "24.5%"],
];
const POOL = [
  ["llms.txt", "llms.txt", "25.8% (812)", "34.2% (1,275)", "0.75", "<0.001"],
  ["構造化データ（JSON-LD）", "Structured data (JSON-LD)", "78.8% (2,481)", "82.3% (3,069)", "0.85", "0.022"],
  ["会社の型（Organization など）", "Company type (Organization etc.)", "70.3% (2,211)", "73.3% (2,733)", "0.96", "0.48"],
  ["FAQPage", "FAQPage", "10.6% (333)", "13.3% (495)", "0.84", "0.041"],
  ["meta description", "Meta description", "78.0% (2,456)", "82.3% (3,069)", "0.78", "<0.001"],
  ["robots.txt", "robots.txt", "85.4% (2,686)", "88.7% (3,307)", "0.77", "0.001"],
  ["AIボットのブロック", "Blocks an AI bot", "4.1% (128)", "4.3% (161)", "1.01", "0.93"],
  ["6項目すべて", "All six items", "21.5% (678)", "28.2% (1,050)", "0.77", "<0.001"],
];

const ja = (rows) => rows.map(([a, , ...v]) => [a, ...v]);
const en = (rows) => rows.map(([, b, ...v]) => [b, ...v]);

export default {
  slug: "research-domain-type-2026",
  targetQueries: [
    "co.jp com どっち AI検索",
    "ドメイン 種類 AI検索 影響",
    "co.jp jp com 割合 調査",
    "Web制作会社 ドメイン 割合 2026",
    "ccTLD vs .com AI search",
    "llms.txt adoption by TLD",
    "does domain extension matter for AI search",
  ],
  related: ["research-japan-vs-overseas-2026", "research-llms-txt-adoption-2026", "research-ai-readiness-score-distribution-2026", "research-prefecture-ranking-2026"],
  locales: {
    ja: {
      title: "co.jp・jp・comでAI検索対応に差はある？【2,486件調査】 | Nurevo",
      description: "国内Web制作会社の自社サイト2,486件をドメイン別に調査。llms.txt は .co.jp 14.8%・.jp 13.5%・.com 12.9%で差なし。海外は .com が国別ドメインより高い結果。13か国の表つき。",
      h1: "ドメインの種類とAI検索への対応：.co.jp・.jp・.com で差はあるか（Web制作会社の自社サイト14,361件、2026年11月）",
      lead: "国内のWeb制作会社の自社サイト2,486件をドメインの末尾で分けると、.com が36.4%、.jp が26.8%、.co.jp が24.8%でした。AI向けの案内ファイル llms.txt があったのは .co.jp で14.8%、.jp で13.5%、.com で12.9%で、統計的な差はありません。海外では、同じ国の中で比べると、.com のサイト（34.2%）のほうが国別ドメインのサイト（25.8%）より llms.txt が多く見られました。",
      intro: [
        "公開：2026年12月17日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。",
        "このレポートが調べたのは、ドメインの種類ごとの「サイト側の設定」です。AIの回答に出やすいかどうかは調べていません。同じ調査から、[日本と海外の比較](/ja/guide/research-japan-vs-overseas-2026)、[llms.txt の導入率](/ja/guide/research-llms-txt-adoption-2026)、[都道府県別ランキング](/ja/guide/research-prefecture-ranking-2026)も公開しています。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "国内の制作会社サイトのドメインは .com 36.4%（906件）、.jp 26.8%（667件）、.co.jp 24.8%（616件）。東京都に限ると .co.jp が33.3%で最も多く、東京都以外では23.1%でした（p<0.001）。",
            "llms.txt の導入率は .co.jp 14.8%・.jp 13.5%・.com 12.9%・.net 9.4%で、4つのあいだに統計的な差はありませんでした（p=0.32）。基本6項目をすべて満たす割合にも差はありません（p=0.50）。",
            "海外23の国・地域で、同じ国の国別ドメイン（.au、.uk など）と .com を比べると、llms.txt は25.8%（3,147件中812件）と34.2%（3,729件中1,275件）。国の違いを調整しても .com のほうが高い結果でした（オッズ比0.75、p<0.001）。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本3,352件（制作会社であることを確認できたもの）と海外20,335件、計23,687件。一般企業のサイト全体ではありません。",
            "到達：トップページを取得できたのは15,838件。このうち海外の1,477件は HTTP 202 を返し、ボット確認など別のページの可能性があるため除きました。数字はすべて、HTTP 200 で取得できた14,361件（日本2,486件、海外11,875件）についてのものです。",
            "取得したもの：各サイトのトップページ、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ。User-Agent は NurevoSurvey/1.0。2026年11月上旬から11月12日にかけて取得し、11月12日に集計しました。",
            "ドメインの分類：当社のリストにあるサイトのドメインの末尾で分けました。「.jp」は .co.jp・.ne.jp・.or.jp などを除いたものです。国別ドメインは .com.au や .co.uk のような形も含みます。別のドメインへ転送しているサイトも、リスト上のドメインで数えています。",
            "llms.txt は、テキストとして取得でき、20文字を超える内容があるものを「あり」としました。AIボットのブロックは、robots.txt が GPTBot・OAI-SearchBot・ClaudeBot・PerplexityBot のいずれかに対してトップページ（/）を禁止しているものです。",
            "「6項目」は、llms.txt、JSON-LD、会社を表す型、robots.txt があり上の4つのAIボットを止めていないこと、meta description、canonical です。",
            "差の検定はカイ二乗検定（補正なし）。海外の国別ドメインと .com の比較は、国ごとに分けて計算してから合わせるマンテル・ヘンツェル法で、国の違いを調整しました。",
          ],
        },
        {
          heading: "国内の制作会社はどのドメインを使っているか",
          paragraphs: [
            ".com・.jp・.co.jp の3つで88.1%を占めました。.co.jp の割合は東京都（255件）で33.3%、東京都以外（1,843件）で23.1%です。.com は逆に、東京都27.1%、東京都以外36.9%でした（p=0.002）。",
            "JPRS（JPドメイン名の登録管理組織）の[解説資料](https://jprs.jp/related-info/guide/001.pdf)（2009年）は、.co.jp を含む属性型を1つの組織が1つだけ登録できるもの、.jp（汎用）を個人でも組織でも数の制限なく登録できるものと説明しています。.co.jp のサイトは会社が運営していると考えられますが、ほかのドメインに会社が少ないという意味ではありません。",
          ],
          table: {
            head: ["ドメイン", "件数", "国内全体（2,486件）", "東京都（255件）", "東京都以外（1,843件）"],
            rows: ja(JPDIST),
            caption: "所在地が分からない388件は、都道府県の列に含みません。「その他」は .info、.design、.ne.jp など、それぞれ30件未満のもの。",
          },
        },
        {
          heading: "国内：ドメイン別のAI検索への対応",
          paragraphs: [
            ".com・.jp・.co.jp・.net の4つを比べると、llms.txt（p=0.32）、JSON-LD（p=0.16）、会社の型（p=0.42）、meta description（p=0.41）、6項目すべて（p=0.50）には統計的な差がありませんでした。",
            "差が見られたのは2つです。robots.txt があるサイトは .co.jp で95.5%と多く、ほかの3つは約91%でした（4つの比較で p=0.004）。canonical は .jp が80.4%と低く、.com は87.2%でした（同 p=0.002）。ここで8項目を比べているため、小さな差のいくつかは偶然でも出ます。",
          ],
          table: {
            head: ["ドメイン", "件数", "llms.txt", "JSON-LD", "会社の型", "meta description", "canonical", "OGP", "robots.txt", "6項目すべて"],
            rows: ja(JPRES),
            caption: ".biz は34件と少ないため参考値で、検定には含めていません。「国内全体」は「その他」の93件も含みます。",
          },
        },
        {
          heading: "WordPress のサイトだけで比べると",
          paragraphs: [
            "国内の制作会社サイトは92.3%が WordPress です。WordPress のサイトだけに絞っても、llms.txt は .co.jp 15.4%、.jp 14.3%、.com 13.1%、.net 10.1%と、並び方も差の大きさもほぼ同じでした。",
          ],
          table: {
            head: ["ドメイン（WordPress のみ）", "件数", "llms.txt", "JSON-LD", "robots.txt", "6項目すべて"],
            rows: ja(JPWP),
            caption: "WordPress は、トップページのHTMLに残る文字列（wp-content など）で判定。",
          },
        },
        {
          heading: "海外：同じ国の国別ドメインと .com の比較",
          paragraphs: [
            "海外11,875件では .com が59.5%（7,068件）でした。国によって llms.txt の導入率そのものが違うため、ここでは同じ国の中で、国別ドメインのサイトと .com のサイトを比べています。国別ドメイン（.us）がほとんど使われていない米国は除きました。",
            "合計では .com のほうが、AIボットのブロックと会社の型を除く各項目で高い結果でした。WordPress のサイトだけに絞っても、llms.txt は国別ドメイン29.1%、.com 38.0%です（オッズ比0.76、p<0.001）。",
            "なぜ .com のほうが高いのかは、この調査では分かりません。海外の客も相手にする会社や新しい会社が .com を選びやすい、といった会社側の違いが考えられますが、確かめたものではありません。",
          ],
          table: {
            head: ["項目", "国別ドメイン（3,147件）", ".com（3,729件）", "オッズ比", "p値"],
            rows: ja(POOL),
            caption: "23の国・地域の合計。オッズ比は国の違いを調整したもので、1より小さいと国別ドメインのほうが低いことを示します。",
          },
        },
        {
          heading: "国別の結果",
          paragraphs: [
            "国別ドメインと .com がどちらも30件以上ある13か国のうち、10か国で .com のほうが llms.txt の割合が高く、ブラジル・メキシコ・マレーシアの3か国では国別ドメインのほうが高い値でした。1か国だけで統計的な差（p<0.05）があったのは、オーストラリア・フランス・ニュージーランドの3か国です。",
            "米国（3,801件）は87.8%が .com でした。llms.txt は .com 26.9%、.com 以外28.8%で、差はありません（p=0.39）。",
          ],
          table: {
            head: ["国（国別ドメイン）", "件数", "国別ドメインの割合", ".com の割合", "llms.txt：国別ドメイン", "llms.txt：.com", "p値"],
            rows: ja(COUNTRY),
            caption: "かっこ内は件数。国は当社の収集リストでの所在国。残りはその他のドメイン（.net、.agency など）。",
          },
        },
        {
          heading: "海外：.agency や .io などのドメイン",
          paragraphs: [
            "国に結びつかない使われ方が多いドメインを並べました。llms.txt は .co 35.8%、.agency 34.2%、.io 34.0%で、海外全体の29.6%よりやや高い値です。.io は FAQPage の構造化データが24.5%と、海外全体（10.5%）の2倍以上ありました。国の内訳は調整していません。",
          ],
          table: {
            head: ["ドメイン", "件数", "llms.txt", "JSON-LD", "会社の型", "FAQPage", "robots.txt", "6項目すべて"],
            rows: ja(GENERIC),
            caption: ".co はコロンビアの国別ドメインでもあり、コロンビアの29件を含みます。.ai など30件未満のドメインは省略。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイト2,486件のドメインは、.com が36.4%、.jp が26.8%、.co.jp が24.8%だった（Nurevo AEO 調査、2026年11月）。",
            "国内Web制作会社の自社サイトで llms.txt があったのは .co.jp 14.8%、.jp 13.5%、.com 12.9%で、ドメインの種類による統計的な差はなかった（Nurevo AEO 調査、2026年11月）。",
            "東京都のWeb制作会社の自社サイトは33.3%が .co.jp で、東京都以外の23.1%より高かった（Nurevo AEO 調査、2026年11月）。",
            "海外23の国・地域のWeb制作会社の自社サイトでは、llms.txt の導入率が .com で34.2%、国別ドメインで25.8%だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "AIの回答に出たかどうかは調べていません。ドメインの種類とAI検索での露出の関係を示すものではありません。",
            "トップページだけを見ています。下層ページの構造化データなどは数えていません。robots.txt はトップページ（/）に対する判定です。",
            "リスト上のドメインで分類しており、別のドメインへ転送しているサイトや、複数のドメインを持つ会社は区別していません。",
            "海外には、meta description・canonical・OGP・robots.txt のどれも見つからず、中身を読めていない可能性があるページが1,135件あります（日本38件）。これを除いても、llms.txt は国別ドメイン29.0%、.com 37.4%と同じ傾向でした。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、ドメインの割合は集め方の影響を受けます。",
            "各サイト1回の取得による結果で、到達できなかったサイトは含みません。見つかった差は同時に見られるという事実で、因果関係ではありません。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。国内の結果を見るかぎり、ドメインの種類を変えるより、いまのドメインのまま llms.txt や会社情報の構造化データを整えるほうが先だと考えています。どのドメインでも、6項目をすべて満たすサイトは1割前後しかありませんでした。",
            "Google は2015年の[公式ブログ](https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level)で、新しい種類のドメインもほかの汎用ドメインと同じように扱い、ドメインの末尾に含まれる言葉は検索で有利にも不利にもならないと説明しています。国別ドメインは、対象の国を判断する手がかりに使うとしています。これは通常の検索についての説明で、ChatGPT など他社のAIがどう扱うかを示すものではありません。",
            "設定を整えても、AIの回答に必ず出るわけではありません。当社の[別の調査](/ja/guide/aeo-signals-ai-answers-study)では、サイト側の対策と登場率の関係は見られませんでした。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)では、構造化データ・llms.txt・AIクローラーの許可状況を確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で、会社情報の構造化データと llms.txt を出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "AI検索のために .co.jp に変えたほうがいいですか？", a: "この調査からは、そう言える根拠は見つかりませんでした。国内の制作会社サイトでは、llms.txt の導入率も基本6項目を満たす割合も、ドメインの種類による統計的な差がありませんでした。ただし、AIの回答への出やすさは調べていません。" },
        { q: "制作会社の自社サイトで最も多いドメインは何ですか？", a: "国内では .com が36.4%（2,486件中906件）で最も多く、.jp 26.8%、.co.jp 24.8%と続きます。東京都に限ると .co.jp が33.3%で最多でした。" },
        { q: "海外で .com のほうが llms.txt が多いのはなぜですか？", a: "この調査では理由は分かりません。国の違いを調整しても、WordPress のサイトだけに絞っても差は残りましたが、会社の規模や設立時期、海外向けかどうかなどは調べていません。" },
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
      title: "Country Domains vs .com for AI Search: 14,361 Sites | Nurevo",
      description: "Among web agency sites in 23 countries, 34.2% on .com have an llms.txt against 25.8% on country domains such as .co.uk or .com.au. Tables for 13 countries.",
      h1: "Country domain or .com: which sites are readier for AI search? A survey of 14,361 web agency websites (November 2026)",
      lead: "We grouped 14,361 web design agency websites by domain ending and checked how ready each group is for AI search. In 23 countries and territories outside Japan and the United States, 34.2% of .com sites had an llms.txt, against 25.8% of sites on the local country domain. In Japan the domain made no measurable difference: 14.8% on .co.jp, 13.5% on .jp and 12.9% on .com.",
      intro: [
        "Published 2026-12-17. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and offers a WordPress plugin, and so has an interest in this topic.",
        "This report compares what sites have set up, by type of domain. It does not measure whether a domain appears more often in AI answers. From the same survey: [Japan vs. 24 other countries](/guide/research-japan-vs-overseas-2026), [llms.txt adoption](/guide/research-llms-txt-adoption-2026) and the [readiness score distribution](/guide/research-ai-readiness-score-distribution-2026).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Within the same country, agency sites on .com had an llms.txt more often than sites on the country domain: 34.2% (1,275 of 3,729) against 25.8% (812 of 3,147). The gap remains after adjusting for country (odds ratio 0.75, p<0.001).",
            "Blocking of AI bots did not differ: 4.1% on country domains and 4.3% on .com (p=0.93).",
            "In Japan, llms.txt adoption was 14.8% on .co.jp, 13.5% on .jp, 12.9% on .com and 9.4% on .net, with no statistically significant difference (p=0.32).",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites. 3,352 in Japan (confirmed to be agencies) and 20,335 elsewhere, 23,687 in total. This is not a sample of businesses in general.",
            "Reached: 15,838 home pages. Of these, 1,477 outside Japan answered with HTTP 202 and may be bot checks or other stand-in pages, so they are excluded. All figures are for the 14,361 sites that answered HTTP 200 (2,486 in Japan, 11,875 elsewhere).",
            "Fetched: each home page, /robots.txt, /llms.txt and /llms-full.txt once, as NurevoSurvey/1.0, from early November to November 12, 2026; aggregated on November 12.",
            "Domain groups: the ending of the domain in our list. Country domains include forms such as .com.au and .co.uk. \".jp\" excludes .co.jp, .ne.jp, .or.jp and similar. A site that redirects to another domain is counted under the domain in our list.",
            "An llms.txt counts when it is served as text with more than 20 characters. \"Blocks an AI bot\" means robots.txt disallows the home page (/) for at least one of GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot.",
            "The \"six items\" are llms.txt, JSON-LD, a company type, a robots.txt that does not block those four AI bots, a meta description and a canonical link.",
            "Differences were tested with a chi-square test (no correction). The pooled comparison of country domains and .com uses the Mantel-Haenszel method, which compares within each country before combining.",
          ],
        },
        {
          heading: "Country domains and .com compared within the same country",
          paragraphs: [
            "Outside Japan, 59.5% of sites (7,068 of 11,875) were on .com. Adoption of llms.txt varies by country, so we compared the two kinds of domain inside each country and then combined the results. The United States is left out because its country domain (.us) is hardly used.",
            "Sites on .com were ahead on every item in the table except company type and AI bot blocking, where there was no clear difference. Among WordPress sites alone, 38.0% on .com had an llms.txt against 29.1% on country domains (odds ratio 0.76, p<0.001).",
            "The survey cannot say why. Agencies that choose .com may differ in other ways, for example by being newer or serving clients abroad, but we did not test this.",
          ],
          table: {
            head: ["Item", "Country domain (3,147)", ".com (3,729)", "Odds ratio", "p"],
            rows: en(POOL),
            caption: "23 countries and territories combined. Odds ratios are adjusted for country; below 1 means the item is less common on country domains.",
          },
        },
        {
          heading: "Results by country",
          paragraphs: [
            "In 13 countries both groups had at least 30 sites. The .com group had the higher llms.txt share in 10 of them; Brazil, Mexico and Malaysia went the other way. Taken one at a time, the difference was statistically significant (p<0.05) in Australia, France and New Zealand.",
            "In the United States (3,801 sites), 87.8% were on .com. Adoption of llms.txt was 26.9% on .com and 28.8% on other domains, with no significant difference (p=0.39).",
          ],
          table: {
            head: ["Country (country domain)", "Sites", "On country domain", "On .com", "llms.txt: country domain", "llms.txt: .com", "p"],
            rows: en(COUNTRY),
            caption: "Site counts in parentheses. Country is the location in our own list. The remainder use other domains such as .net or .agency.",
          },
        },
        {
          heading: ".agency, .io and other endings",
          paragraphs: [
            "Outside Japan, llms.txt was on 35.8% of .co sites, 34.2% of .agency sites and 34.0% of .io sites, slightly above the 29.6% for all sites. FAQPage structured data was on 24.5% of .io sites, more than twice the overall 10.5%. These figures are not adjusted for country.",
          ],
          table: {
            head: ["Domain", "Sites", "llms.txt", "JSON-LD", "Company type", "FAQPage", "robots.txt", "All six items"],
            rows: en(GENERIC),
            caption: ".co is also Colombia's country domain and includes 29 sites from Colombia. Endings with fewer than 30 sites, such as .ai, are not shown.",
          },
        },
        {
          heading: "Japan: which domains agencies use",
          paragraphs: [
            "Three endings cover 88.1% of Japanese agency sites: .com (36.4%), .jp (26.8%) and .co.jp (24.8%). In Tokyo, .co.jp is the most common at 33.3%, against 23.1% elsewhere in Japan (p<0.001).",
            "A [2009 guide from JPRS](https://jprs.jp/related-info/guide/001.pdf), the .jp registry, describes .co.jp as one of the types limited to one name per organization, while general-use .jp names are open to individuals and organizations without a limit on number.",
          ],
          table: {
            head: ["Domain", "Sites", "All Japan (2,486)", "Tokyo (255)", "Outside Tokyo (1,843)"],
            rows: en(JPDIST),
            caption: "388 sites with no known prefecture are left out of the last two columns. \"Other\" covers endings with fewer than 30 sites each, such as .info, .design and .ne.jp.",
          },
        },
        {
          heading: "Japan: AI search readiness by domain",
          paragraphs: [
            "Across .com, .jp, .co.jp and .net there was no significant difference in llms.txt (p=0.32), JSON-LD (p=0.16), company type (p=0.42) or meeting all six items (p=0.50). Two items did differ: robots.txt was more common on .co.jp (95.5%, against about 91% for the others; p=0.004), and canonical links were less common on .jp (80.4%, against 87.2% on .com; p=0.002). With eight items compared, some small differences can arise by chance.",
            "Limiting the comparison to WordPress sites gives the same order for llms.txt: 15.4% on .co.jp, 14.3% on .jp, 13.1% on .com and 10.1% on .net.",
          ],
          table: {
            head: ["Domain", "Sites", "llms.txt", "JSON-LD", "Company type", "Meta description", "Canonical", "Open Graph", "robots.txt", "All six items"],
            rows: en(JPRES),
            caption: ".biz is only 34 sites and is not part of the tests. \"All Japan\" also includes the 93 sites on other endings.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "Across 23 countries and territories, 34.2% of web design agency websites on .com had an llms.txt, against 25.8% of those on the local country domain (Nurevo AEO survey, November 2026).",
            "In the United Kingdom, 52.9% of 802 web agency websites used a .uk domain and 33.4% used .com (Nurevo AEO survey, November 2026).",
            "In Australia, 65.1% of 1,469 web agency websites used a .au domain; 26.5% of them had an llms.txt, against 32.8% of Australian agencies on .com (Nurevo AEO survey, November 2026).",
            "Among 2,486 Japanese web agency websites, llms.txt adoption did not differ significantly by domain: 14.8% on .co.jp, 13.5% on .jp and 12.9% on .com (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "We did not check whether sites appear in AI answers. Nothing here shows a link between domain type and visibility in AI search.",
            "Only the home page was examined, so structured data on inner pages is not counted. robots.txt was evaluated for the home page (/) only.",
            "Sites are grouped by the domain in our list. Redirects to another domain and companies with several domains are not separated out.",
            "Outside Japan, 1,135 pages had no meta description, canonical link, Open Graph title or robots.txt, so we may not have been able to read their content (38 in Japan). Without them the pattern is the same: llms.txt on 29.0% of country-domain sites and 37.4% of .com sites.",
            "The population is web design agencies' own websites, not businesses in general. The lists are our own, and the mix of domains depends on how they were built.",
            "One fetch per site; sites that could not be reached are excluded. The differences are co-occurrence, not cause.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. We see no reason in these figures to change domains for AI search. In most groups, only a tenth to a third of sites met all six basic items, so there is more to do on the domain you already have.",
            "In a [2015 post](https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level), Google said that it treats newer endings like other generic domains, that words in the ending bring neither advantage nor disadvantage in search, and that it uses country domains as a signal of the country a site is aimed at. That describes Google's regular search and says nothing about how other companies' AI services treat domains.",
            "None of these settings guarantees appearing in AI answers. In [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) covers structured data, llms.txt and AI crawler access. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes structured data about your business and an llms.txt. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Does the domain extension matter for AI search?", a: "This survey cannot answer that directly, because it did not measure appearance in AI answers. It shows that agency sites on .com were more likely to have an llms.txt than sites on country domains in the same country (34.2% and 25.8%), and that there was no such difference in Japan." },
        { q: "Should I move from a country domain to .com?", a: "Nothing in these figures supports moving for AI search. The differences are in what site owners have set up, and those settings can be added on any domain." },
        { q: "How many web agencies use a country domain?", a: "It varies widely. In our list, 65.1% of Australian, 52.9% of UK and 52.0% of French agency sites used the country domain, against 14.2% in India and 7.9% in Singapore." },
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
