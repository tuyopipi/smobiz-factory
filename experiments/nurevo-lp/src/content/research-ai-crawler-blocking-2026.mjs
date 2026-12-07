// Content page: research report. How web design agencies' own websites treat
// AI crawlers in robots.txt, bot by bot, Japan vs. other countries (Nov 2026).
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js robots() output, aggregated; it matches summary_2026-11-12.json
// where both exist: reached 15,838 = Japan 2,486 + overseas 13,352; robots.txt
// Japan 91.8%; 6-bot blockedAnyAI Japan 1.3% / overseas 5.1%).
// This supersedes the unmerged draft in PR #77 (raw_2026-11-05). Do not add a figure that is not in that data. The raw file
// holds company names and domains: never publish them, nor any group under 30
// sites.
// Definitions: "blocked" = the robots.txt group that applies to the bot (its own
// group, or "*" when it has none) disallows "/" (longest match), as survey.js.
// "AI bots" here = the 11 AI user agents below (7 training + 4 search/user).
// The overview report counted 6 bots (GPTBot, ClaudeBot, PerplexityBot,
// Google-Extended, CCBot, OAI-SearchBot), which gives Japan 29 of 2,281 (1.3%)
// and overseas 535 of 10,470 (5.1%) instead of 31 (1.4%) / 581 (5.5%).
// HTTP 202: 63 overseas sites with a robots.txt answered 202 on the home page
// (23 of them block an AI bot); excluding them, overseas = 558 / 10,407 = 5.4%.
// Chi-square (2x2, no correction): Japan vs overseas p<0.001; Japan vs France
// (7/378) p=0.45; Japan WP vs overseas WP p<0.001.

const BOTS_JA = {
  head: ["ボット（運営）", "本調査での分類", "国内：件数", "国内：割合", "海外：件数", "海外：割合"],
  rows: [
    ["GPTBot（OpenAI）", "学習用", "28", "1.2%", "470", "4.5%"],
    ["CCBot（Common Crawl）", "学習用", "25", "1.1%", "512", "4.9%"],
    ["Bytespider（ByteDance）", "学習用", "25", "1.1%", "507", "4.8%"],
    ["Google-Extended（Google）", "学習用", "25", "1.1%", "441", "4.2%"],
    ["ClaudeBot（Anthropic）", "学習用", "22", "1.0%", "440", "4.2%"],
    ["anthropic-ai（Anthropic）", "学習用", "23", "1.0%", "414", "4.0%"],
    ["Applebot-Extended（Apple）", "学習用", "22", "1.0%", "417", "4.0%"],
    ["ChatGPT-User（OpenAI）", "検索・ユーザー操作用", "2", "0.09%", "31", "0.3%"],
    ["PerplexityBot（Perplexity）", "検索・ユーザー操作用", "2", "0.09%", "29", "0.3%"],
    ["OAI-SearchBot（OpenAI）", "検索・ユーザー操作用", "0", "0%", "21", "0.2%"],
    ["Claude-SearchBot（Anthropic）", "検索・ユーザー操作用", "0", "0%", "18", "0.2%"],
    ["Googlebot（Google、比較用）", "通常の検索", "0", "0%", "9", "0.09%"],
    ["Bingbot（Microsoft、比較用）", "通常の検索", "0", "0%", "9", "0.09%"],
  ],
  caption: "分母：robots.txt がある国内2,281件・海外10,470件。「ブロック」は、そのボットに当てはまるグループ（専用のグループがなければ User-agent: *）でトップページ（/）が Disallow になること。2026年11月12日集計。",
};

const BOTS_EN = {
  head: ["Bot (operator)", "Class in this survey", "Japan: sites", "Japan: share", "Other countries: sites", "Other countries: share"],
  rows: [
    ["GPTBot (OpenAI)", "Training", "28", "1.2%", "470", "4.5%"],
    ["CCBot (Common Crawl)", "Training", "25", "1.1%", "512", "4.9%"],
    ["Bytespider (ByteDance)", "Training", "25", "1.1%", "507", "4.8%"],
    ["Google-Extended (Google)", "Training", "25", "1.1%", "441", "4.2%"],
    ["ClaudeBot (Anthropic)", "Training", "22", "1.0%", "440", "4.2%"],
    ["anthropic-ai (Anthropic)", "Training", "23", "1.0%", "414", "4.0%"],
    ["Applebot-Extended (Apple)", "Training", "22", "1.0%", "417", "4.0%"],
    ["ChatGPT-User (OpenAI)", "Search / user-initiated", "2", "0.09%", "31", "0.3%"],
    ["PerplexityBot (Perplexity)", "Search / user-initiated", "2", "0.09%", "29", "0.3%"],
    ["OAI-SearchBot (OpenAI)", "Search / user-initiated", "0", "0%", "21", "0.2%"],
    ["Claude-SearchBot (Anthropic)", "Search / user-initiated", "0", "0%", "18", "0.2%"],
    ["Googlebot (Google, for reference)", "Regular search", "0", "0%", "9", "0.09%"],
    ["Bingbot (Microsoft, for reference)", "Regular search", "0", "0%", "9", "0.09%"],
  ],
  caption: "Base: sites with a robots.txt, 2,281 in Japan and 10,470 in other countries. \"Blocked\" means the group that applies to the bot (its own group, or User-agent: * if it has none) disallows the home page (/). Aggregated 2026-11-12.",
};

// [code, ja, en, sites with robots.txt, blocking >=1 AI bot, share, GPTBot share]
const COUNTRIES = [
  ["KR", "韓国", "South Korea", "32", "6", "18.8%", "15.6%"],
  ["MY", "マレーシア", "Malaysia", "48", "8", "16.7%", "14.6%"],
  ["TW", "台湾", "Taiwan", "54", "7", "13.0%", "13.0%"],
  ["AR", "アルゼンチン", "Argentina", "56", "7", "12.5%", "10.7%"],
  ["CO", "コロンビア", "Colombia", "59", "7", "11.9%", "6.8%"],
  ["HK", "香港", "Hong Kong", "61", "7", "11.5%", "9.8%"],
  ["IT", "イタリア", "Italy", "63", "6", "9.5%", "7.9%"],
  ["ZA", "南アフリカ", "South Africa", "305", "24", "7.9%", "7.2%"],
  ["PH", "フィリピン", "Philippines", "209", "16", "7.7%", "6.2%"],
  ["NL", "オランダ", "Netherlands", "92", "7", "7.6%", "5.4%"],
  ["IN", "インド", "India", "1,406", "93", "6.6%", "5.1%"],
  ["NZ", "ニュージーランド", "New Zealand", "327", "21", "6.4%", "4.6%"],
  ["SG", "シンガポール", "Singapore", "546", "34", "6.2%", "5.1%"],
  ["ES", "スペイン", "Spain", "178", "11", "6.2%", "5.1%"],
  ["BR", "ブラジル", "Brazil", "217", "13", "6.0%", "5.1%"],
  ["MX", "メキシコ", "Mexico", "74", "4", "5.4%", "4.1%"],
  ["GB", "イギリス", "United Kingdom", "699", "35", "5.0%", "4.0%"],
  ["AU", "オーストラリア", "Australia", "1,336", "65", "4.9%", "4.2%"],
  ["US", "アメリカ", "United States", "3,404", "159", "4.7%", "3.8%"],
  ["IE", "アイルランド", "Ireland", "183", "8", "4.4%", "3.3%"],
  ["CA", "カナダ", "Canada", "660", "25", "3.8%", "2.9%"],
  ["FR", "フランス", "France", "378", "7", "1.9%", "1.3%"],
  ["JP", "日本", "Japan", "2,281", "31", "1.4%", "1.2%"],
];

const COUNTRY_JA = {
  head: ["国・地域", "robots.txt あり", "AIボットを1つ以上ブロック", "割合", "GPTBot をブロック"],
  rows: COUNTRIES.map(([, ja, , n, k, s, g]) => [ja, n, k, s, g]),
  caption: "robots.txt があるサイトが30件以上の国・地域のみ。AIボットは本文の11種。件数の少ない国は1件の違いで割合が大きく動きます。",
};
const COUNTRY_EN = {
  head: ["Country / region", "Sites with robots.txt", "Block ≥1 AI bot", "Share", "Block GPTBot"],
  rows: COUNTRIES.map(([, , en, n, k, s, g]) => [en, n, k, s, g]),
  caption: "Only countries and regions with at least 30 sites that have a robots.txt. AI bots = the 11 listed above. In small groups one site moves the share noticeably.",
};

const WP_JA = {
  head: ["区分", "robots.txt あり", "AIボットを1つ以上ブロック", "割合"],
  rows: [
    ["国内・WordPress", "2,195", "23", "1.0%"],
    ["国内・WordPress 以外", "86", "8", "9.3%"],
    ["海外・WordPress", "9,764", "465", "4.8%"],
    ["海外・WordPress 以外", "706", "116", "16.4%"],
  ],
  caption: "WordPress かどうかはトップページのHTML（wp-content・wp-includes・generator）で判定。海外の WordPress 以外706件には、トップページがHTTP 202を返した63件（うち23件がブロック）を含みます。除くと643件中93件（14.5%）。",
};
const WP_EN = {
  head: ["Group", "Sites with robots.txt", "Block ≥1 AI bot", "Share"],
  rows: [
    ["Japan, WordPress", "2,195", "23", "1.0%"],
    ["Japan, not WordPress", "86", "8", "9.3%"],
    ["Other countries, WordPress", "9,764", "465", "4.8%"],
    ["Other countries, not WordPress", "706", "116", "16.4%"],
  ],
  caption: "WordPress was detected from the home page HTML (wp-content, wp-includes or the generator tag). The 706 non-WordPress sites outside Japan include 63 whose home page answered HTTP 202 (23 of them block); without them, 93 of 643 (14.5%).",
};

export default {
  slug: "research-ai-crawler-blocking-2026",
  targetQueries: [
    "AIクローラー ブロック 割合 調査",
    "GPTBot ブロック 割合 robots.txt",
    "robots.txt AIボット 拒否 実態 2026",
    "OAI-SearchBot GPTBot 違い ブロック",
    "AI crawler blocking robots.txt survey 2026",
    "GPTBot block rate websites",
    "how many websites block GPTBot",
  ],
  related: ["research-japan-vs-overseas-2026", "robots-txt-ai-crawlers", "agency-ai-crawler-blocking-audit", "research-japan-web-agencies-ai-search-2026", "llms-txt"],
  locales: {
    ja: {
      title: "AIクローラーのブロック実態：ボット別・国別【2026年11月・12,751件調査】 | Nurevo",
      description: "Web制作会社の自社サイトの robots.txt 12,751件を調査。AIボットをブロックしていたのは国内1.4%・海外5.5%。ブロックの93.1%は学習用だけで、検索用のボットはほぼ許可されていました。",
      h1: "AIクローラーのブロック実態：ボット別・国別に12,751件の robots.txt を調査（2026年11月）",
      lead: "Web制作会社の自社サイトの robots.txt を調べたところ、AIボット（11種）を1つ以上ブロックしていたのは、国内で1.4%（2,281件中31件）、海外で5.5%（10,470件中581件）でした。ブロックしていたサイトの93.1%（612件中570件）は学習用のクローラーだけを止め、検索・ユーザー操作用のボット（OAI-SearchBot、Claude-SearchBot、PerplexityBot、ChatGPT-User）は許可していました。",
      intro: [
        "公開：2026年12月7日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールを提供しており、この分野に利害があります。",
        "国内外の全項目の比較は[日本と海外の比較レポート](/ja/guide/research-japan-vs-overseas-2026)に、robots.txt の書き方は[AIクローラーと robots.txt のガイド](/ja/guide/robots-txt-ai-crawlers)にまとめています。このレポートは robots.txt のAIボットの扱いだけを、ボット別・国別に詳しく見たものです。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "AIボットを1つ以上ブロックしていたのは、国内の制作会社サイトで1.4%（2,281件中31件）、海外で5.5%（10,470件中581件）。国内は調べた23の国・地域の中で最も低い割合でした（2番目に低いフランス1.9%とは統計的な差なし）。",
            "ブロックの中心は学習用クローラーです。全体で GPTBot をブロックしていたのは498件（3.9%）でしたが、同じ OpenAI の検索用 OAI-SearchBot は21件（0.16%）でした。ブロックしていたサイトの93.1%（612件中570件）は、検索・ユーザー操作用の4種をどれもブロックしていませんでした。",
            "最も多いのは「学習用7種をちょうど全部ブロック」する形で、ブロックしていたサイトの62.4%（612件中382件）。また、robots.txt にAIボットの名前を書いているサイトの53.6%（1,287件中690件）は、名前を書いたうえでブロックしていませんでした。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。国内は制作会社であることを確認できたもの、海外は当社が集めた制作会社のリストです。一般企業のサイト全体ではありません。",
            "件数：取得を試みたのは23,687件、トップページに到達できたのは15,838件（国内2,486件・海外13,352件）。そのうち robots.txt があった12,751件（国内2,281件・海外10,470件）が、このレポートの分母です。",
            "取得したもの：各サイトのトップページと /robots.txt（あわせて /llms.txt）を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "判定方法：robots.txt は、ステータス200で中身がHTMLではなく20文字を超えるテキストを「あり」としました。各ボットについて、そのボット名を含む User-agent のグループ（なければ User-agent: *）の規則で、トップページ（/）が Disallow になるかを最長一致で判定しました。",
            "AIボット：学習用7種（GPTBot、ClaudeBot、anthropic-ai、Google-Extended、CCBot、Bytespider、Applebot-Extended）と、検索・ユーザー操作用4種（OAI-SearchBot、ChatGPT-User、Claude-SearchBot、PerplexityBot）の計11種。分類は各社の公開説明をもとにした本調査での区分です。比較のため Googlebot・Bingbot も判定しました。",
            "他のレポートとの関係：[日本と海外の比較レポート](/ja/guide/research-japan-vs-overseas-2026)の「AIボットをブロック：日本1.3%・海外5.1%」は6種（GPTBot、ClaudeBot、PerplexityBot、Google-Extended、CCBot、OAI-SearchBot）で数えた値です（国内2,281件中29件・海外10,470件中535件）。このレポートは11種で数えているため、国内1.4%・海外5.5%になります。",
            "統計：国内と海外の差はカイ二乗検定（2×2、補正なし）で p<0.001、国内とフランスの差は p=0.45 でした。",
          ],
        },
        {
          heading: "結果：ボット別のブロック率",
          paragraphs: [
            "どのボットも、国内のブロック率は1.2%以下で、海外（4〜5%）より低い水準でした。学習用7種のブロック率はどれも近い値で、同じサイトがまとめてブロックしていることが多いためです。検索・ユーザー操作用の4種は、国内・海外とも0.3%以下でした。",
          ],
          table: BOTS_JA,
        },
        {
          heading: "学習用は止め、検索用は通す",
          paragraphs: [
            "AIボットを1つ以上ブロックしていた612件（国内31件・海外581件）のブロックの仕方を見ました。",
          ],
          list: [
            "学習用だけをブロックし、検索・ユーザー操作用の4種はどれもブロックしていない：570件（93.1%）。国内は31件中28件、海外は581件中542件。",
            "学習用7種をちょうど全部ブロックし、ほかはブロックしていない：382件（62.4%）。国内は31件中19件、海外は581件中363件。",
            "11種すべてをブロック：15件（2.5%）、すべて海外。国内は0件。",
            "GPTBot をブロックしていた498件のうち、OAI-SearchBot は許可していた：479件（96.2%。国内28件中28件、海外470件中451件）。",
            "ClaudeBot をブロックしていた462件のうち、Claude-SearchBot は許可していた：444件（96.1%。国内22件中22件、海外440件中422件）。",
            "Googlebot もブロックしていた（サイト全体を Disallow にしている）サイト：海外9件（0.09%）。国内は0件。",
          ],
        },
        {
          heading: "名前を書いても、ブロックするとは限らない",
          paragraphs: [
            "robots.txt にAIボットの名前（User-agent）を書いていたのは、国内で2.5%（56件）、海外で11.8%（1,231件）でした。そのうちブロックしていたのは国内31件（55.4%）、海外566件（46.0%）で、残りの国内25件・海外665件は、名前を書いたうえでトップページへのアクセスを許可していました。AIボットを個別に「許可」と書いているサイトも一定数あるということです。なお、国内でブロックしていた31件はすべてボット名を個別に書いていました。",
            "また、AIボットをブロックしていたサイトでも llms.txt を置いている割合は低くありませんでした。海外では、ブロックしていた581件のうち200件（34.4%）に llms.txt があり、ブロックしていない9,889件（33.1%）と同程度でした。国内はブロックしていた31件のうち5件（16.1%）、ブロックしていない2,250件では14.4%です。",
          ],
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "robots.txt があるサイトが30件以上の23の国・地域を比べると、AIボットを1つ以上ブロックしていた割合は日本が1.4%で最も低く、フランス（1.9%）が続きました（日本とフランスの差は統計的に有意ではありません）。件数の多い国では、アメリカ4.7%、オーストラリア4.9%、イギリス5.0%、インド6.6%でした。韓国・マレーシアなど件数の少ない国は、1件の違いで割合が大きく動く点に注意してください。",
          ],
          table: COUNTRY_JA,
        },
        {
          heading: "WordPress とそれ以外",
          paragraphs: [
            "WordPress 以外で作られたサイトのほうが、AIボットをブロックしている割合が高い結果でした（国内9.3%・海外16.4%、WordPress は国内1.0%・海外4.8%）。WordPress 以外の国内サイトは86件と少ない区分です。海外の WordPress 以外には、トップページがHTTP 202を返したサイトが含まれます（表の注を参照）。",
          ],
          table: WP_JA,
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社の自社サイトで、robots.txt でAIボットを1つ以上ブロックしていたのは1.4%（2,281件中31件）、海外の制作会社サイトでは5.5%（10,470件中581件）だった（Nurevo AEO 調査、2026年11月）。",
            "Web制作会社サイト12,751件のうち、GPTBot をブロックしていたのは3.9%（498件）だったが、OAI-SearchBot は0.16%（21件）だった（Nurevo AEO 調査、2026年11月）。",
            "AIボットをブロックしていたWeb制作会社サイトの93.1%（612件中570件）は、学習用クローラーだけをブロックし、検索用のボットは許可していた（Nurevo AEO 調査、2026年11月）。",
            "robots.txt があるWeb制作会社サイトでAIボットを1つ以上ブロックしていた割合は、調べた23の国・地域のうち日本が1.4%で最も低かった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "robots.txt の判定はトップページ（/）に対するものです。特定のディレクトリだけをブロックしている場合は「ブロックなし」と数えています。",
            "robots.txt 以外の方法（ファイアウォール、CDNのボット対策、IPでの拒否など）によるブロックは測っていません。実際にAIボットがアクセスできるかどうかとは一致しない場合があります。",
            "海外では、トップページがHTTP 202を返したサイトのうち63件に robots.txt があり、23件がAIボットをブロックしていました。これらを除くと、海外のブロック率は5.4%（10,407件中558件）です。",
            "robots.txt は「お願い」の仕組みで、ボットが従うかどうかは運営者によります。また、ボット名とその役割は各社が変更することがあります。分類は2026年11月時点の本調査での区分です。",
            "対象はWeb制作会社の自社サイトで、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、すべての制作会社を網羅していません。国によって集めた件数に差があります。",
            "各サイト1回の取得による結果です。トップページに到達できなかったサイトと、robots.txt がなかったサイトは分母に含みません。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。AIボットをブロックしている制作会社サイトはどの国でも少数で、ブロックしているサイトも、多くは学習用だけを止めて検索用は通していました。「AIの学習には使われたくないが、AI検索で紹介されるのは構わない」という線引きをしているサイトが多いように見えます。学習用と検索用でボット名が分かれていることを知らずに一括で拒否すると、意図せずAI検索からも見えにくくなる可能性があります。ただし、robots.txt を整えてもAIの回答に必ず登場するわけではありません。自社の方針に合った設定になっているかを確認しておく価値はあると考えています。",
          ],
        },
        {
          heading: "自社サイト・お客様のサイトを確認するには",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、AIクローラーの許可状況・llms.txt・構造化データを確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt と構造化データを出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "AIクローラーを robots.txt でブロックしているサイトはどのくらいありますか？", a: "この調査では、Web制作会社の自社サイトのうち、国内は2,281件中31件（1.4%）、海外は10,470件中581件（5.5%）がAIボットを1つ以上ブロックしていました（2026年11月）。" },
        { q: "GPTBot と OAI-SearchBot の扱いに違いはありますか？", a: "あります。全体で GPTBot をブロックしていたのは498件（3.9%）でしたが、OAI-SearchBot は21件（0.16%）でした。GPTBot をブロックしていたサイトの96.2%（498件中479件）は OAI-SearchBot を許可していました。" },
        { q: "この数字は一般企業のサイトにも当てはまりますか？", a: "当てはまるとは限りません。対象はWeb制作会社の自社サイトで、robots.txt のトップページ（/）に対する判定だけを見ています。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」とこのページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "あなたのサイトのAIクローラー設定を確認",
        body: "無料チェックで、AIクローラーの許可状況・llms.txt・構造化データが分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。記載の社名・サービス名は各社の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "AI Crawler Blocking by Bot and Country (Nov 2026 Survey) | Nurevo",
      description: "12,751 web agency robots.txt files: 1.4% in Japan and 5.5% elsewhere block an AI bot. 93.1% of blockers stop only training crawlers, not search bots.",
      h1: "How web agencies block AI crawlers: 12,751 robots.txt files by bot and country (November 2026)",
      lead: "We read the robots.txt files of web design agencies' own websites. 1.4% in Japan (31 of 2,281) and 5.5% in other countries (581 of 10,470) blocked at least one of 11 AI bots. 93.1% of the blocking sites (570 of 612) blocked only training crawlers and still allowed the search and user-initiated bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, ChatGPT-User).",
      intro: [
        "Published 2026-12-07. Data aggregated 2026-11-12. Research and writing: Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimisation (AEO) tools and has an interest in this field.",
        "Our [Japan vs. other countries report](/guide/research-japan-vs-overseas-2026) compares all items, and our [guide to robots.txt and AI crawlers](/guide/robots-txt-ai-crawlers) covers how to write the file. This report looks only at how robots.txt treats AI bots, bot by bot and country by country.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "1.4% of Japanese agency websites (31 of 2,281) and 5.5% of agency websites in other countries (581 of 10,470) blocked at least one AI bot. Japan had the lowest share of the 23 countries and regions compared (not significantly different from second-lowest France, 1.9%).",
            "Blocking targets training crawlers. Across all sites, 498 (3.9%) blocked GPTBot, but only 21 (0.16%) blocked OpenAI's search crawler OAI-SearchBot. 93.1% of blocking sites (570 of 612) blocked none of the four search or user-initiated bots.",
            "The most common pattern was blocking exactly the seven training crawlers: 62.4% of blocking sites (382 of 612). And 53.6% of sites that name an AI bot in robots.txt (690 of 1,287) name it without blocking it.",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites. In Japan, sites we confirmed as agencies; elsewhere, our own list of agencies. Not business websites in general.",
            "Counts: 23,687 sites attempted; 15,838 home pages reached (2,486 in Japan, 13,352 elsewhere). The base for this report is the 12,751 of those with a robots.txt (2,281 in Japan, 10,470 elsewhere).",
            "What we fetched: each site's home page and /robots.txt (and /llms.txt), once each (User-Agent: NurevoSurvey/1.0), from early November to 12 November 2026, aggregated on 12 November.",
            "Method: a robots.txt counts if it returns status 200, is not HTML and has more than 20 characters. For each bot we took the User-agent group that names it (or User-agent: * if none does) and checked, by longest match, whether the home page (/) is disallowed.",
            "AI bots: seven training crawlers (GPTBot, ClaudeBot, anthropic-ai, Google-Extended, CCBot, Bytespider, Applebot-Extended) and four search or user-initiated bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot), 11 in total. The split follows the operators' public descriptions and is our own classification. Googlebot and Bingbot were checked for reference.",
            "Other reports: the [Japan vs. other countries report](/guide/research-japan-vs-overseas-2026) gives \"blocks an AI bot: Japan 1.3%, elsewhere 5.1%\", counting six bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, OAI-SearchBot): 29 of 2,281 and 535 of 10,470. This report counts 11, which gives 1.4% and 5.5%.",
            "Statistics: chi-square test (2×2, no continuity correction), Japan vs. other countries p<0.001; Japan vs. France p=0.45.",
          ],
        },
        {
          heading: "Results: block rate by bot",
          paragraphs: [
            "Every bot was blocked by 1.2% or fewer of Japanese sites, below the 4–5% seen elsewhere. The seven training crawlers have similar rates because the same sites tend to block them together. The four search and user-initiated bots were blocked by 0.3% or fewer in both groups.",
          ],
          table: BOTS_EN,
        },
        {
          heading: "Stop training, let search through",
          paragraphs: ["We looked at how the 612 sites that block at least one AI bot (31 in Japan, 581 elsewhere) do it."],
          list: [
            "Block only training crawlers, none of the four search or user-initiated bots: 570 (93.1%). Japan 28 of 31, elsewhere 542 of 581.",
            "Block exactly the seven training crawlers and nothing else: 382 (62.4%). Japan 19 of 31, elsewhere 363 of 581.",
            "Block all 11 AI bots: 15 (2.5%), all outside Japan.",
            "Of the 498 sites blocking GPTBot, 479 (96.2%) allow OAI-SearchBot (Japan 28 of 28, elsewhere 451 of 470).",
            "Of the 462 sites blocking ClaudeBot, 444 (96.1%) allow Claude-SearchBot (Japan 22 of 22, elsewhere 422 of 440).",
            "Sites that also block Googlebot (the whole site disallowed): 9 outside Japan (0.09%), none in Japan.",
          ],
        },
        {
          heading: "Naming a bot is not the same as blocking it",
          paragraphs: [
            "2.5% of Japanese sites (56) and 11.8% of sites elsewhere (1,231) name at least one AI bot as a User-agent. Of these, 31 in Japan (55.4%) and 566 elsewhere (46.0%) block one; the other 25 and 665 name AI bots but allow them to reach the home page. A fair number of sites explicitly allow AI bots. All 31 blocking sites in Japan named the bots individually.",
            "Blocking sites were not less likely to have an llms.txt. Outside Japan, 200 of the 581 blocking sites (34.4%) had one, similar to 33.1% of the 9,889 non-blocking sites. In Japan it was 5 of 31 blocking sites (16.1%), against 14.4% of the 2,250 non-blocking sites.",
          ],
        },
        {
          heading: "By country and region",
          paragraphs: [
            "Among the 23 countries and regions with at least 30 sites that have a robots.txt, Japan had the lowest share blocking an AI bot (1.4%), followed by France (1.9%; the difference between the two is not statistically significant). In the larger groups: United States 4.7%, Australia 4.9%, United Kingdom 5.0%, India 6.6%. In small groups such as South Korea or Malaysia, a single site moves the share noticeably.",
          ],
          table: COUNTRY_EN,
        },
        {
          heading: "WordPress and other platforms",
          paragraphs: [
            "Sites not built on WordPress were more likely to block AI bots (Japan 9.3%, elsewhere 16.4%, against 1.0% and 4.8% on WordPress). The Japanese non-WordPress group is small (86 sites). The non-WordPress group outside Japan includes sites whose home page answered HTTP 202 (see the table note).",
          ],
          table: WP_EN,
        },
        {
          heading: "Citing this research",
          paragraphs: ["You may quote and republish the figures and tables freely if you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:"],
          list: [
            "1.4% of Japanese web agency websites (31 of 2,281) blocked at least one AI bot in robots.txt, against 5.5% of agency websites in other countries (581 of 10,470) (Nurevo AEO survey, November 2026).",
            "Of 12,751 web agency websites, 3.9% (498) blocked GPTBot, but only 0.16% (21) blocked OAI-SearchBot (Nurevo AEO survey, November 2026).",
            "93.1% of web agency websites that block AI bots (570 of 612) block only training crawlers and allow AI search bots (Nurevo AEO survey, November 2026).",
            "Among 23 countries and regions, Japan had the lowest share of web agency websites blocking AI bots in robots.txt, at 1.4% (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "The robots.txt check is for the home page (/) only. A site that blocks only certain directories counts as not blocking.",
            "Blocking by other means (firewalls, CDN bot protection, IP rules) is not measured, so the result may differ from whether a bot can actually reach the site.",
            "Outside Japan, 63 sites whose home page answered HTTP 202 had a robots.txt, and 23 of them blocked an AI bot. Without them, the share outside Japan is 5.4% (558 of 10,407).",
            "robots.txt is a request; whether a bot follows it depends on its operator. Operators may also rename bots or change their roles. The classification reflects this survey as of November 2026.",
            "The population is web design agencies' own websites, not businesses in general. The lists are ours and do not cover every agency, and the number of sites differs a lot by country.",
            "Each site was fetched once. Sites whose home page could not be reached, or with no robots.txt, are not in the base.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. In every country, few agency websites block AI bots, and most of those that do stop training crawlers while letting search bots through. Many sites seem to draw the line at \"don't train on us, but do show us in AI search\". Blocking every AI bot without knowing that training and search use different names could make a site harder to find in AI search without meaning to. A tidy robots.txt does not guarantee appearing in AI answers, but we think it is worth checking that the settings match the site's intent.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows AI crawler access, llms.txt and structured data. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and structured data. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "How many websites block AI crawlers in robots.txt?", a: "In this survey of web design agencies' own websites, 31 of 2,281 in Japan (1.4%) and 581 of 10,470 elsewhere (5.5%) blocked at least one AI bot (November 2026)." },
        { q: "Do sites treat GPTBot and OAI-SearchBot differently?", a: "Yes. 498 sites (3.9%) blocked GPTBot but only 21 (0.16%) blocked OAI-SearchBot. 96.2% of the sites blocking GPTBot (479 of 498) allowed OAI-SearchBot." },
        { q: "Do these figures apply to business websites in general?", a: "Not necessarily. The survey covers web design agencies' own websites and checks robots.txt for the home page (/) only." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's AI crawler settings",
        body: "The free check shows AI crawler access, llms.txt and structured data. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). Product and company names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
