// Content page: research report. How web design agencies' own websites answer
// an automated (non-browser) request: HTTP 200 vs 202 (likely a bot-check page)
// vs 403, Japan vs other countries. November 2026 data, published 2026-12-18.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js; the same run as summary_2026-11-12.json: crawled 23,687,
// reachable 15,838 = status 200 14,361 + status 202 1,477). Do not add a
// figure that is not in that data. The raw file holds company names and
// domains: never publish them, nor any group under 30 sites (country rows here
// need 100+ responding sites). "Responded" = status other than 0 (0 = no
// HTTP answer within 12 s: DNS, TLS, timeout or closed site, not separable).
// Status codes are what survey.js's fetch() saw after following redirects,
// with User-Agent "Mozilla/5.0 (compatible; NurevoSurvey/1.0; +https://nurevo.jp/)".
// AI crawler User-Agents were not tested.

const STATUS = [
  // [ja, en, Japan n, Japan %, outside n, outside %]
  ["200（ページが返った）", "200 (page returned)", "2,486", "99.4%", "11,875", "87.0%"],
  ["202（確認ページなどの可能性）", "202 (possibly a bot-check page)", "0", "0.0%", "1,477", "10.8%"],
  ["403（アクセス拒否）", "403 (forbidden)", "12", "0.5%", "263", "1.9%"],
  ["その他（5xx・415 など）", "Other (5xx, 415, etc.)", "4", "0.2%", "38", "0.3%"],
  ["応答あり 計", "Responded, total", "2,502", "100%", "13,653", "100%"],
];

const COMPARE = [
  // [ja, en, 200 pages, 202 pages]
  ["JSON-LD がある", "Has JSON-LD", "79.0%", "0件（0%）"],
  ["meta description がある", "Has meta description", "82.1%", "0件（0%）"],
  ["canonical がある", "Has canonical", "85.7%", "0件（0%）"],
  ["og:title がある", "Has og:title", "81.4%", "0件（0%）"],
  ["viewport がある", "Has viewport", "99.2%", "0件（0%）"],
  ["WordPress の痕跡がある", "WordPress markers", "86.2%", "0件（0%）"],
  ["robots.txt が取れた", "robots.txt retrieved", "88.4%", "63件（4.3%）"],
  ["llms.txt が取れた", "llms.txt retrieved", "26.8%", "2件（0.1%）"],
];
const COMPARE_EN = COMPARE.map(([ja, en, a, b]) => [en, a, b.replace(/件（(.*)）/, " ($1)")]);

const COUNTRY = [
  // [ja, en, listed, responded, 200 %, 202 n, 202 %, 403 n, 403 %, 202+403 %]
  ["アメリカ", "United States", "6,646", "4,581", "83.0%", "671", "14.6%", "99", "2.2%", "16.8%"],
  ["日本", "Japan", "3,352", "2,502", "99.4%", "0", "0.0%", "12", "0.5%", "0.5%"],
  ["オーストラリア", "Australia", "2,289", "1,748", "84.0%", "250", "14.3%", "23", "1.3%", "15.6%"],
  ["インド", "India", "2,316", "1,565", "97.8%", "23", "1.5%", "8", "0.5%", "2.0%"],
  ["イギリス", "United Kingdom", "1,555", "976", "82.2%", "140", "14.3%", "31", "3.2%", "17.5%"],
  ["カナダ", "Canada", "1,335", "929", "84.6%", "122", "13.1%", "19", "2.0%", "15.2%"],
  ["シンガポール", "Singapore", "974", "657", "90.4%", "47", "7.2%", "13", "2.0%", "9.1%"],
  ["ニュージーランド", "New Zealand", "544", "425", "89.4%", "37", "8.7%", "7", "1.6%", "10.4%"],
  ["フランス", "France", "821", "414", "96.1%", "7", "1.7%", "7", "1.7%", "3.4%"],
  ["南アフリカ", "South Africa", "666", "393", "94.9%", "16", "4.1%", "4", "1.0%", "5.1%"],
  ["ブラジル", "Brazil", "383", "274", "92.0%", "9", "3.3%", "11", "4.0%", "7.3%"],
  ["アイルランド", "Ireland", "494", "267", "83.5%", "43", "16.1%", "1", "0.4%", "16.5%"],
  ["スペイン", "Spain", "485", "253", "92.5%", "14", "5.5%", "3", "1.2%", "6.7%"],
  ["フィリピン", "Philippines", "371", "244", "92.2%", "16", "6.6%", "3", "1.2%", "7.8%"],
  ["オランダ", "Netherlands", "237", "133", "84.2%", "15", "11.3%", "5", "3.8%", "15.0%"],
  ["メキシコ", "Mexico", "167", "121", "86.0%", "12", "9.9%", "5", "4.1%", "14.0%"],
  ["イタリア", "Italy", "253", "113", "75.2%", "25", "22.1%", "3", "2.7%", "24.8%"],
];

export default {
  slug: "research-bot-check-responses-2026",
  targetQueries: [
    "AIクローラー ボット対策 確認画面 制作会社",
    "WAF AIクローラー ブロック 調査",
    "HTTP 202 ボット 確認ページ",
    "AI検索 クローラー 403 調査 2026",
    "bot protection blocks AI crawlers survey",
    "HTTP 202 bot challenge websites statistics",
    "web agency websites AI crawler access 2026",
  ],
  related: ["research-ai-crawler-blocking-2026", "research-japan-vs-overseas-2026", "agency-ai-crawler-blocking-audit", "robots-txt-ai-crawlers"],
  locales: {
    ja: {
      title: "自動アクセスに本文を返さないサイト：海外12.7%・日本0.5%【制作会社16,155件】 | Nurevo",
      description: "Web制作会社サイト16,155件にブラウザ以外のプログラムでアクセスすると、海外の10.8%がHTTP 202（確認ページなどの可能性）、1.9%が403を返しました。日本は202が0件、403が0.5%でした。",
      h1: "自動アクセスに本文を返さない制作会社サイト：HTTP 202・403 の実態（16,155件・2026年11月）",
      lead: "AIのクローラーは、ブラウザではないプログラムとしてサイトを読みに来ます。日本と海外のWeb制作会社の自社サイトに、ブラウザ以外のプログラムでトップページを1回ずつ取りに行き、返ってきたステータスを数えました。応答があった16,155件のうち、海外では12.7%（13,653件中1,740件）が本文のページではなく HTTP 202 か 403 を返し、日本は0.5%（2,502件中12件）でした。",
      intro: [
        "公開：2026年12月18日。データ：2026年11月12日集計（最新の週次データ）。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールと WordPress プラグインを提供しており、この分野に利害があります。",
        "この調査で使ったのは当社の調査用プログラムで、AIのクローラーそのものではありません。AIのクローラーが同じ応答を受けているかどうかは確かめていません（「限界」を参照）。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "海外のWeb制作会社サイトで応答があった13,653件のうち、10.8%（1,477件）がトップページに HTTP 202、1.9%（263件）が 403 を返しました。日本の2,502件では202が0件、403が12件（0.5%）でした。",
            "202を返した1,477件のページには、JSON-LD・meta description・canonical・og:title・viewport・WordPress の痕跡がどれも1件もありませんでした。200で返ったページでは JSON-LD が79.0%、viewport が99.2%にあります。本来のページではなく、確認用の別のページが返った可能性があります。",
            "202と403を合わせた割合は、英語圏6か国（米国・英国・カナダ・豪州・ニュージーランド・アイルランド）で16.2%（8,926件中1,443件）、それ以外の19の国・地域で6.3%（4,727件中297件）でした。国別ではイタリア24.8%、イギリス17.5%、アメリカ16.8%が高く、インド2.0%、フランス3.4%は低めでした（応答100件以上の国）。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイト。日本3,352件（制作会社であることを確認できたもの）と海外20,335件、計23,687件。一般企業のサイト全体ではありません。",
            "取得したもの：各サイトのトップページ（https://ドメイン/）、/robots.txt、/llms.txt、/llms-full.txt を1回ずつ。User-Agent は「Mozilla/5.0 (compatible; NurevoSurvey/1.0; +https://nurevo.jp/)」、転送には従い、1回12秒で打ち切り。2026年11月上旬〜12日に取得し、11月12日に集計しました。",
            "応答あり：HTTP のステータスが返ってきた16,155件（日本2,502件、海外13,653件）を分母にしています。12秒以内に応答がなかった7,532件（日本850件・25.4%、海外6,682件・32.9%）は、サイトの閉鎖・DNS・証明書・時間切れなどを区別できないため、分母から外しました。",
            "判定：ステータスは転送をたどった後の最終的な値です。202 のページが確認画面かどうかは中身を保存していないため断定できず、「JSON-LD・meta description などがまったく無い」という事実から可能性を示すにとどめます。",
            "国は当社の収集リストでの所在国です。30件未満の区分は載せていません（国別の表は応答100件以上の17か国）。p値は2×2のカイ二乗検定です。",
          ],
        },
        {
          heading: "結果：返ってきたステータス",
          paragraphs: [
            "日本は応答があったサイトの99.4%がステータス200でページを返しました。海外は87.0%で、残りの多くは202でした。202の割合は日本0%・海外10.8%（p<0.001）、403は日本0.5%・海外1.9%（p<0.001）です。",
          ],
          table: {
            head: ["ステータス", "日本（件）", "日本（割合）", "海外（件）", "海外（割合）"],
            rows: STATUS.map(([ja, , ...v]) => [ja, ...v]),
            caption: "応答があったサイトに占める割合。2026年11月12日集計。",
          },
        },
        {
          heading: "202で返ったページの中身",
          paragraphs: [
            "202で返った1,477件は、200で返った14,361件と比べて、ページに必ずと言ってよいほどある要素が1件もありませんでした。robots.txt も4.3%（63件）しか取れず、200のサイト（88.4%）と大きく違います。robots.txt や llms.txt へのアクセスにも同じような確認ページが返っている可能性があります（当社の判定では、HTMLが返った robots.txt・llms.txt は「無い」と数えています）。",
            "robots.txt が取れた202のサイト63件のうち22件（34.9%）は、robots.txt で GPTBot などAIのボットのいずれかを / から止めていました。200のサイトでは3.8%（12,688件中483件）です。件数が少ないため参考値です。",
          ],
          table: {
            head: ["項目", "200のページ（14,361件）", "202のページ（1,477件）"],
            rows: COMPARE.map(([ja, , a, b]) => [ja, a, b]),
            caption: "WordPress の痕跡は wp-content・wp-includes・generator の文字列で判定。",
          },
        },
        {
          heading: "国別",
          paragraphs: [
            "応答100件以上の17か国です。英語圏の国（アメリカ・イギリス・カナダ・オーストラリア・アイルランド）は202が13〜16%台に並びました。イタリアは202が22.1%で最も高く、インド・フランス・南アフリカ・ブラジルは5%未満でした。なぜ国によって違うのか（使われているホスティングやセキュリティ製品など）は、この調査では分かりません。",
          ],
          table: {
            head: ["国・地域", "掲載件数", "応答あり", "200", "202（件）", "202（割合）", "403（件）", "403（割合）", "202＋403"],
            rows: COUNTRY.map(([ja, , ...v]) => [ja, ...v]),
            caption: "国は当社の収集リストでの所在国。割合は応答ありに占める値。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "海外のWeb制作会社サイト13,653件のうち12.7%は、ブラウザ以外のプログラムからのアクセスにトップページの本文ではなく HTTP 202 または 403 を返した。日本（2,502件）は0.5%だった（Nurevo AEO 調査、2026年11月）。",
            "HTTP 202 を返した制作会社サイト1,477件のページには、JSON-LD・meta description・canonical が1件もなかった（Nurevo AEO 調査、2026年11月）。",
            "英語圏6か国のWeb制作会社サイトでは16.2%が自動アクセスに HTTP 202 か 403 を返し、それ以外の19の国・地域（6.3%）の約2.6倍だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "限界",
          list: [
            "使ったのは当社の調査用プログラム（NurevoSurvey/1.0）で、GPTBot・ClaudeBot・PerplexityBot などのAIクローラーではありません。セキュリティ製品やホスティングには、確認済みの検索エンジンやAIのクローラーを通す設定があるため、AIのクローラーが同じ応答を受けているとは限りません。",
            "各サイト1回の取得です。一時的な負荷や時間帯で応答が変わることがあります。",
            "トップページだけを見ています。202のページの中身は保存していないため、確認画面だと断定はできません。",
            "応答がなかった7,532件は分母から外しています。この中にもボット対策で接続を切ったサイトが含まれる可能性があります。",
            "対象はWeb制作会社の自社サイトで、一般企業のサイト全体ではありません。国は当社の収集リストによるもので、各国の制作会社を無作為に抽出したものではありません。データは2026年11月12日時点です。",
          ],
        },
        {
          heading: "当社の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。robots.txt でAIのボットを許可していても、その手前のファイアウォール・CDN・ホスティングのボット対策が自動アクセスに確認ページを返していれば、AIのクローラーは本文を読めない可能性があります。robots.txt の設定と、実際にボットに何が返っているかは別に確かめる価値があると考えます。日本の制作会社サイトではこの応答はほとんど見られませんでしたが、お客様のサイトで海外のセキュリティ製品やホスティングを使う場合は、設定を一度見ておくと安心です。",
            "確かめ方の例：サーバーのアクセスログで GPTBot・ClaudeBot・PerplexityBot・OAI-SearchBot などへの応答ステータスを見る、セキュリティ製品の管理画面で「確認済みボット」やAIクローラーの扱いを確認する、の2つです。ボット対策そのものは攻撃や負荷から守るための大切な仕組みなので、止めるのではなく、通したいボットだけを通す設定にするのがよいと考えます。",
          ],
        },
        {
          heading: "自社やお客様のサイトを確かめる",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、llms.txt・構造化データ・AIクローラーの許可状況を1分ほどで確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt や会社の情報の構造化データを出せます。お客様のサイトをまとめて見たい制作会社の方は[パートナー制度](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "HTTP 202 とは何ですか？", a: "「受け付けたが処理はまだ」という意味のステータスです。この調査では、202で返ったページに JSON-LD・meta description・canonical などが1件もなく、本来のページではなく確認用の別のページが返った可能性があります。" },
        { q: "日本の制作会社サイトはどうでしたか？", a: "応答があった2,502件のうち99.4%がステータス200でページを返しました。202は0件、403は12件（0.5%）でした（2026年11月）。" },
        { q: "AIのクローラーも同じようにブロックされていますか？", a: "確かめていません。調査に使ったのは当社のプログラムで、AIのクローラーではありません。セキュリティ製品には確認済みのボットを通す設定があるため、自分のサイトではアクセスログで確かめてください。" },
        { q: "robots.txt で許可していれば大丈夫ですか？", a: "robots.txt はクローラーへのお願いで、ファイアウォールやホスティングのボット対策とは別の仕組みです。両方を確認する必要があります。AIの回答に出ることを保証するものでもありません。" },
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
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。WordPress などの名称は各団体の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "Sites That Hide Content From Bots: 12.7% Abroad, 0.5% in Japan | Nurevo",
      description: "16,155 web agency home pages fetched by a non-browser client: outside Japan 10.8% returned HTTP 202 (likely a bot check) and 1.9% 403; Japan had no 202s and 0.5% 403.",
      h1: "Web agency sites that don't return their page to automated requests: HTTP 202 and 403 (16,155 sites, November 2026)",
      lead: "AI crawlers read websites as programs, not browsers. We requested the home page of web design agencies' own websites in Japan and other countries once each with a non-browser client and counted the status codes. Of 16,155 sites that answered, 12.7% outside Japan (1,740 of 13,653) returned HTTP 202 or 403 instead of the page, against 0.5% in Japan (12 of 2,502).",
      intro: [
        "Published 2026-12-18. Data aggregated 2026-11-12 (latest weekly data). Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and a WordPress plugin, and so has an interest in this topic.",
        "We used our own survey client, not an AI crawler. We did not test whether AI crawlers receive the same responses (see Limitations).",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Of 13,653 agency sites outside Japan that answered, 10.8% (1,477) returned HTTP 202 for the home page and 1.9% (263) returned 403. Of 2,502 Japanese sites, none returned 202 and 12 (0.5%) returned 403.",
            "None of the 1,477 pages served with 202 had JSON-LD, a meta description, canonical, og:title, a viewport tag or WordPress markers. Among pages served with 200, 79.0% had JSON-LD and 99.2% a viewport tag. The 202 responses were probably a separate check page rather than the real page.",
            "202 plus 403 reached 16.2% (1,443 of 8,926) in six English-speaking countries (US, UK, Canada, Australia, New Zealand, Ireland) and 6.3% (297 of 4,727) in the other 19 countries and regions. By country it was highest in Italy (24.8%), the UK (17.5%) and the US (16.8%), and low in India (2.0%) and France (3.4%) (countries with 100+ responding sites).",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: web design agencies' own websites — 3,352 in Japan (confirmed as agencies) and 20,335 in other countries, 23,687 in total. Not businesses in general.",
            "Fetched: each site's home page, /robots.txt, /llms.txt and /llms-full.txt once each, with User-Agent \"Mozilla/5.0 (compatible; NurevoSurvey/1.0; +https://nurevo.jp/)\", following redirects, 12-second timeout. Early November to 12 November 2026; aggregated 2026-11-12.",
            "Responded: the 16,155 sites that returned any HTTP status (Japan 2,502, outside Japan 13,653) are the base. The 7,532 sites with no answer within 12 seconds (Japan 850, 25.4%; outside Japan 6,682, 32.9%) are excluded, because closed sites, DNS, certificate errors and timeouts cannot be told apart.",
            "Status is the final code after redirects. We did not store the content of 202 pages, so we cannot say for certain they were check pages; we only report that they lacked all the usual page elements.",
            "Country is the country in our own collection list. Groups under 30 sites are not shown (the country table covers 17 countries with 100+ responding sites). p-values are 2×2 chi-square tests.",
          ],
        },
        {
          heading: "Results: status codes returned",
          paragraphs: [
            "In Japan 99.4% of responding sites returned the page with status 200; outside Japan 87.0% did, and most of the rest returned 202. The 202 share was 0% in Japan and 10.8% elsewhere (p<0.001); 403 was 0.5% vs 1.9% (p<0.001).",
          ],
          table: {
            head: ["Status", "Japan (sites)", "Japan (share)", "Outside Japan (sites)", "Outside Japan (share)"],
            rows: STATUS.map(([, en, ...v]) => [en, ...v]),
            caption: "Share of sites that responded. Aggregated 2026-11-12.",
          },
        },
        {
          heading: "What the 202 pages contained",
          paragraphs: [
            "Compared with the 14,361 pages served with 200, the 1,477 pages served with 202 had none of the elements almost every page has. Only 4.3% (63) of these sites also returned a usable robots.txt, against 88.4% of 200 sites, so robots.txt and llms.txt requests may also have received a check page (our method counts an HTML response for robots.txt or llms.txt as \"none\").",
            "Of the 63 202-sites whose robots.txt we could read, 22 (34.9%) disallowed at least one AI bot such as GPTBot from \"/\", against 3.8% (483 of 12,688) of 200 sites. The group is small, so treat this as indicative.",
          ],
          table: {
            head: ["Item", "200 pages (14,361)", "202 pages (1,477)"],
            rows: COMPARE_EN,
            caption: "WordPress markers: wp-content, wp-includes or a WordPress generator tag.",
          },
        },
        {
          heading: "By country",
          paragraphs: [
            "Seventeen countries with 100+ responding sites. The English-speaking countries (US, UK, Canada, Australia, Ireland) all had 202 rates between 13% and 17%. Italy had the highest 202 rate (22.1%); India, France, South Africa and Brazil were under 5%. This survey cannot say why countries differ (for example which hosting or security products are common).",
          ],
          table: {
            head: ["Country", "Listed", "Responded", "200", "202 (sites)", "202 (share)", "403 (sites)", "403 (share)", "202 + 403"],
            rows: COUNTRY.map(([, en, ...v]) => [en, ...v]),
            caption: "Country is the country in our collection list. Shares are of sites that responded.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely if you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Ready-to-use sentences:",
          ],
          list: [
            "12.7% of 13,653 web agency websites outside Japan returned HTTP 202 or 403 instead of their home page to a non-browser request; in Japan (2,502 sites) it was 0.5% (Nurevo AEO survey, November 2026).",
            "None of 1,477 web agency home pages served with HTTP 202 contained JSON-LD, a meta description or a canonical link (Nurevo AEO survey, November 2026).",
            "In six English-speaking countries, 16.2% of web agency websites answered an automated request with HTTP 202 or 403, about 2.6 times the rate in 19 other countries and regions (6.3%) (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "We used our own survey client (NurevoSurvey/1.0), not GPTBot, ClaudeBot, PerplexityBot or any other AI crawler. Security and hosting products often let verified search and AI crawlers through, so AI crawlers may not receive the same responses.",
            "One request per site. Responses can vary with load and time of day.",
            "Home pages only. We did not store 202 page content, so we cannot confirm they were check pages.",
            "The 7,532 sites with no response are excluded; some of them may have dropped the connection as bot protection.",
            "The population is web agencies' own websites, not businesses in general, and countries come from our collection list rather than a random sample. Data as of 2026-11-12.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "This section is our opinion, not a finding. A robots.txt that allows AI bots does not help if a firewall, CDN or hosting bot filter in front of the site serves automated visitors a check page instead: AI crawlers may then be unable to read the content. We think it is worth checking what bots actually receive, separately from robots.txt. Japanese agency sites showed almost none of these responses, but sites using bot-protection services should review the settings once.",
            "Two ways to check: look at the status codes your server logs show for GPTBot, ClaudeBot, PerplexityBot or OAI-SearchBot; and check how your security product treats verified bots and AI crawlers. Bot protection matters for security and load, so the aim is to let the bots you want through, not to switch it off.",
          ],
        },
        {
          heading: "Check your own or your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows your llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes llms.txt and company structured data. Agencies managing many client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "What is HTTP 202?", a: "A status meaning \"accepted, not yet processed\". In this survey the pages served with 202 had no JSON-LD, meta description or canonical at all, so they were probably a separate check page rather than the real page." },
        { q: "What about Japanese agency sites?", a: "Of 2,502 that responded, 99.4% returned the page with status 200; none returned 202 and 12 (0.5%) returned 403 (November 2026)." },
        { q: "Are AI crawlers blocked the same way?", a: "We did not test that. We used our own client, not an AI crawler, and security products can let verified bots through. Check your own server logs." },
        { q: "Is allowing AI bots in robots.txt enough?", a: "robots.txt is a request to crawlers and is separate from firewall or hosting bot protection, so check both. Neither guarantees appearing in AI answers." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your site's AI readiness",
        body: "The free check shows your llms.txt, structured data and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). WordPress is a trademark of its owner. Individual companies and domains are not published.",
    },
  },
};
