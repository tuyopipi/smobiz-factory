// Content page (agencies / WordPress care companies / freelancers): how to
// write the monthly AI search report a client actually receives - page
// layout, where each number comes from and what it cannot show, how much a
// sampled mention rate moves by chance (own calculation), wording to use and
// to avoid, what to do when the numbers drop, and a copy-and-paste template.
// Separate from agency-aeo-monthly-service (how to build and price the
// retainer; it has a five-row list of report items), measure-ai-visibility
// (measurement methods in general, for site owners), search-console-ai-
// features and bing-webmaster-ai-performance (one tool each) and the
// unmerged #234 competitor analysis (before the proposal). This page is about
// the document itself and the conversation around it.
//
// Written 2026-12-10 14時 (JST).
//
// Product facts:
// - readme.txt: Free AI check (Free and Standard): once a month Nurevo asks
//   Perplexity three questions built from business type and area, never the
//   business name; stores whether the business was named / site cited and who
//   appeared instead. Pro (from 14,800 JPY / USD 99) AI visibility measurement
//   is beta; "samples AI answers rather than observing every response" ->
//   direction of travel, not exact share. Pro measurement is Perplexity now
//   (ChatGPT once configured). 0.9.1+: coexists with SEO SIMPLE PACK and VK All
//   in One Expansion Unit.
// - docs/pro-measurement-implementation.md (2026-10-19): fixed question set up
//   to 20, N = 1-3 per question (default 2), up to 10 competitor domains;
//   failures are not in the denominator; rate / share is null with fewer than
//   2 answers; trends only compared when settings, brand profile, model and
//   engine conditions match; URL order is the provider's source list order,
//   not a ranking; mention and error are separate, errors are reviewed by a
//   person (never judged "correct" automatically). Described as design, beta.
// - Partner program: multi-client screen and monthly report (as stated in
//   agency-time-limited-facts-review).
//
// Outside facts (read 2026-12-10 unless noted):
// - Google Search Central blog 2026-12-01 "Deeper insights into your Search
//   generative AI and property group performance in Search Console": clicks
//   and average CTR added to the generative AI reports (Search: AI Overviews
//   and AI Mode; Discover); individual AI queries not shown for privacy;
//   Insights card with query groups and AI impression share in 5 bands for
//   groups with >100 impressions, rolling out gradually to a subset.
//   Cross-checked with Semrush (2026-12-07).
// - Google Search Central blog 2026-12-09 "Generative AI performance data and
//   platform properties in the Search Console API": scope=generativeAi;
//   clicks, impressions, CTR; no average position or query-level breakdown;
//   history back to 2026-05-18.
// - Google Search Central blog 2026-06-03 (+ note: all sites 2026-08-31):
//   Pages, Countries, Devices, Dates; data also stays in the main report.
// - GA4 help 9756891: "AI Assistant" channel (ChatGPT, Gemini, Deepseek,
//   Copilot, Grok as examples); excludes Google's AI Overviews and AI Mode,
//   which are in Organic Search; definitions may evolve; list not published.
//   SEJ 2026-05-14: no-referrer AI visits still land in Direct.
// - OpenAI publishers FAQ: utm_source=chatgpt.com (as in measure-ai-visibility).
// - Bing AI Performance: citations, no clicks (as in bing-webmaster-ai-
//   performance, read 2026-11-23).
// - Margin table: own calculation, 1.96 * sqrt(p(1-p)/n) and Wilson interval,
//   independent-sample assumption stated as a limit.
// Not stated: price of report tools, market rate for reporting, any
// "industry average" mention rate, HubSpot's English aeo-metrics post (not
// readable), whether AI clicks are inside the main Performance totals after
// the December change (Google's December post does not say).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  tatap: "https://tatap.jp/knowledge/llmo-report-guide/",
  giftx: "https://ai.giftx.co.jp/blog/llmo-measurement/",
  mynavi: "https://news.mynavi.jp/techplus/article/llmo_guide-5/",
  kadai: "https://0120.co.jp/blog/aio-98/",
  hubspotJa: "https://knowledge.hubspot.com/ja/seo/set-up-and-analyze-ai-visibility",
  gmo: "https://www.koukoku.jp/service/suketto/marketer/?p=29587",
  jasper: "https://www.jasper.ai/blog/how-agencies-can-build-ai-search-visibility-reports",
  aa: "https://agencyanalytics.com/blog/ai-search-visibility",
  metehan: "https://metehan.ai/articles/how-agencies-can-report-on-ai-visibility-for-their-clients",
  et: "https://explodingtopics.com/blog/seo-geo-reports",
  blobic: "https://www.blobic.com/blog/geo-aeo-client-reports-metrics-promises/",
  ranktracker: "https://www.ranktracker.com/blog/aeo-reporting-templates",
  gscDec: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights",
  gscApi: "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms",
  gscJune: "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports",
  semrush: "https://www.semrush.com/blog/google-search-console-reports-ai-search-clicks/",
  ga4Ja: "https://support.google.com/analytics/answer/9756891?hl=ja",
  ga4En: "https://support.google.com/analytics/answer/9756891?hl=en",
  sej: "https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  bing: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview",
};

const TEMPLATE = `【AI検索 月次レポート】〇〇様　2026年12月分（作成：〇年〇月〇日）

1. 今月のまとめ（3行）
 - したこと：
 - 見えたこと：
 - 来月お願いしたいこと：

2. 測り方（毎月同じ）
 - 質問：〇問（一覧は別紙。店名を含む質問は率に入れない）
 - 聞いた先：Perplexity ／ ChatGPT（ログインなし・地域〇〇）
 - 回数：1問あたり〇回、〇日〜〇日に実施
 - 前月から変えた点：なし ／ あり（あれば前月とは比べない）

3. AIの回答での登場（サンプル）
 - 名前が出た：〇回 ／ 有効回答〇回（失敗・空の回答〇回は除く）
 - サイトが引用された：〇回 ／ 〇回
 - 誤った説明：〇件（内容と根拠のURL）
 - 代わりに出た会社・サイト：上位3つ

4. 検索とアクセス（実測）
 - Search Console 生成AIのレポート：表示回数・クリック（AIによる概要とAIモードの合計）
 - GA4「AI Assistant」：セッション・問い合わせ（Google のAI機能は含まない）
 - Bing Webmaster Tools AIパフォーマンス：引用数

5. 今月の作業（日付つき）
 - 〇/〇 営業時間を変更（サイト・GBP・構造化データ）
 - 〇/〇 よくある質問を2問追加

6. 来月の作業とお願い
 - 作業：
 - お客様にお願いしたい情報：

注：AIの回答は日や聞き方で変わります。この数字は決めた質問のサンプルで、すべての回答を観測したものではありません。`;

const TEMPLATE_EN = `[AI search monthly report] Client name - December 2026 (prepared: date)

1. Summary (three lines)
 - What we did:
 - What we saw:
 - What we need from you next month:

2. How we measured (same every month)
 - Questions: N (list attached; questions with your name are not in the rates)
 - Where: Perplexity / ChatGPT (logged out, location set to ...)
 - Runs: N per question, run between dates
 - Changed since last month: none / yes (if yes, no month-on-month comparison)

3. Appearances in AI answers (sample)
 - Named: x of y valid answers (failed or empty answers excluded)
 - Site cited: x of y
 - Wrong statements: n (what was wrong and the source URL)
 - Who appeared instead: top three

4. Search and visits (measured)
 - Search Console generative AI report: impressions and clicks (AI Overviews and AI Mode combined)
 - GA4 "AI Assistant": sessions and enquiries (does not include Google's AI features)
 - Bing Webmaster Tools AI Performance: citations

5. Work done this month (with dates)
 - date: changed opening hours (site, Business Profile, structured data)
 - date: added two FAQ answers

6. Next month
 - Work planned:
 - Information we need from you:

Note: AI answers vary by day and wording. These figures are a sample of fixed questions, not every answer.`;

export default {
  slug: "agency-ai-search-monthly-report",
  targetQueries: [
    "AI検索対策 月次レポート 作り方",
    "LLMO レポート 項目 テンプレート",
    "AEO レポート クライアント 報告",
    "AI visibility report for clients",
    "AEO reporting template agency",
    "how to report AI search visibility to clients",
  ],
  related: ["agency-aeo-monthly-service", "measure-ai-visibility", "search-console-ai-features", "bing-webmaster-ai-performance", "ai-visibility-drop-causes"],
  locales: {
    ja: {
      title: "AI検索対策の月次レポートの作り方：雛形と数字の読み方（制作会社向け） | Nurevo",
      description: "制作会社がお客様に出すAI検索対策の月次レポートの作り方。載せる6つの項目、数字の出どころと限界、質問数ごとの誤差の目安、言ってはいけない表現、数字が下がった月の説明、そのまま使える雛形。",
      h1: "AI検索対策の月次レポートの作り方：お客様に出す雛形と、数字の読み方・伝え方（制作会社向け）",
      lead: "AI検索対策の月次レポートは、「決めた質問をAIに聞いた結果（サンプル）」と「Search Console・GA4・Bingで実際に測れた数字」と「今月した作業」を分けて書き、毎月同じ条件で並べるのが基本です。質問が20問程度だと、登場率は偶然だけで10ポイント以上動くので、率だけでなく「60回中6回」のように回数を書き、条件を変えた月は前月と比べません。この記事は、そのまま使える雛形、数字ごとの出どころと限界、誤差の目安の表、お客様への説明の仕方をまとめます。",
      intro: [
        "作成日：2026年12月10日（JST）。対象は、お客様のサイトのAI検索対策を月額で受けている、または受けようとしている制作会社・WordPress保守会社・フリーランスです。月額サービスの組み方と値付けは[AI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)、測り方そのものは[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。この記事は、毎月お客様に渡すレポートの中身と、その説明に絞ります。",
        "AIの回答は日・聞き方・使う人の状況によって変わります。レポートは「AIに必ず出る」ことを示すものではなく、決めた条件での変化を記録するものです。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「LLMO レポート」「AIO 月次レポート」「AI visibility report for clients」などで上位に出る日本語6本・英語6本を読みました（2026年12月10日）。日本語は [TaTap](${SRC.tatap})（2026年11月）、[GiftX](${SRC.giftx})（11月）、[マイナビニュース TECH+（シエンプレ）](${SRC.mynavi})（9月）、[課題解決プラットフォーム](${SRC.kadai})（10月更新）、[HubSpot のヘルプ](${SRC.hubspotJa})（11月更新）、[GMO AIかんたん集客](${SRC.gmo})（12月9日更新）。英語は [Jasper](${SRC.jasper})（9月）、[AgencyAnalytics](${SRC.aa})（9月）、[Metehan Yesilyurt 氏](${SRC.metehan})（9月）、[Exploding Topics](${SRC.et})（9月更新）、[Blobic](${SRC.blobic})（7月）、[Ranktracker](${SRC.ranktracker})（2025年10月）です。`,
            "指標の名前や項目の並べ方は、どの記事もよく整理されています。一方で、お客様に渡す段になって困る点は、ほとんど書かれていませんでした。",
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["12月1日の Search Console の変更", "生成AIのレポートにクリック数が加わった（後述）。11月までの記事は「表示回数しか見られない」前提のまま"],
              ["質問数ごとの誤差", "誤差の表を載せていたのは TaTap だけで、登場率50%の前提。小さな店や事務所の実際の登場率（0〜20%台）では、幅の読み方が変わる"],
              ["回数で書くこと・0回の読み方", "「20%」だけを書く例が多い。「20問中0回」は「出ていない」ではなく「この20回では見えなかった」"],
              ["お客様への言い方", "会議での一言を載せていたのは AgencyAnalytics だけ。下がった月の説明、言ってはいけない表現はない"],
              ["そのまま使える雛形", "項目の一覧はあるが、コピーして使える形の雛形は少ない。Ranktracker の雛形は数字の計算が合っていない箇所があった"],
              ["WordPress側で残す記録", "どのページを、いつ、何のために変えたかを残す手順がない。作業と数字を結びつけられない"],
            ],
            caption: "個別の記事の評価ではなく、お客様に渡すレポートとして抜けやすい点を挙げています。",
          },
        },
        {
          heading: "レポートの6つの項目と、それぞれの出どころ",
          paragraphs: [
            "レポートは1か月分を2〜3ページに収め、1ページ目にまとめを置きます。数字は「AIに聞いたサンプル」と「ツールで実測した数字」を混ぜずに、別の段落に書きます。",
          ],
          table: {
            head: ["項目", "書くこと", "出どころ"],
            rows: [
              ["1. まとめ", "したこと・見えたこと・お願い、の3行", "下の2〜6から"],
              ["2. 測り方", "質問の数と一覧、聞いた先、回数、実施日、前月から変えた点", "自社の記録"],
              ["3. AIの回答での登場", "名前が出た回数／有効回答数、引用された回数、誤った説明、代わりに出た会社", "決めた質問をAIに聞いた結果（手作業またはツール）"],
              ["4. 検索とアクセス", "GoogleのAI機能での表示とクリック、AIからの訪問と問い合わせ、Bingでの引用", "Search Console、GA4、Bing Webmaster Tools"],
              ["5. 今月の作業", "日付・ページ・変えた事実", "WordPressの更新履歴と作業記録"],
              ["6. 来月の作業とお願い", "予定の作業と、お客様に用意してほしい情報", "1〜5を見て決める"],
            ],
          },
          after: [
            "1ページ目のまとめには「今月は〇〇を直し、Perplexityでは60回中6回名前が出た（前月は60回中4回で、差は偶然の範囲）」のように、数字と読み方を一緒に書きます。率だけを大きく見せると、動いた理由を毎月聞かれることになります。",
          ],
        },
        {
          heading: "数字ごとに分かること・分からないこと",
          table: {
            head: ["数字", "分かること", "分からないこと・注意"],
            rows: [
              [`Search Console の生成AIのレポート（[Google 2026年6月3日](${SRC.gscJune})、[12月1日](${SRC.gscDec})）`, "GoogleのAIによる概要とAIモードに、お客様のページが出た表示回数。12月1日からクリック数と平均CTRも見られる。ページ・国・デバイス・日付で分けられる", "AIによる概要とAIモードは合計で、分けられない。個々の質問（クエリ）はプライバシーのため表示されない。似た質問をまとめた「クエリグループ」とAIでの表示シェアは、一部のプロパティから順に提供"],
              [`Search Console API（[2026年12月9日](${SRC.gscApi})）`, "scope に generativeAi を指定すると、生成AIのクリック・表示回数・CTRを取得できる", "平均掲載順位とクエリ単位の内訳はない。履歴は2026年5月18日から"],
              [`GA4 の「AI Assistant」チャネル（[Google アナリティクス ヘルプ](${SRC.ga4Ja})）`, "ChatGPT・Gemini・Copilot などのAIアシスタントから来た訪問と、その後の問い合わせ", `GoogleのAIによる概要とAIモードからの訪問は含まれず「オーガニック検索」に入る。参照元が残らない訪問（アプリ内ブラウザ、コピーしたリンクなど）は「ダイレクト」に入る（[SEJ](${SRC.sej})）`],
              [`ChatGPT からのリンク（[OpenAI](${SRC.openaiFaq})）`, "ChatGPTの検索結果からのリンクには utm_source=chatgpt.com が付く", "クリックされなかった登場は分からない"],
              [`Bing Webmaster Tools の AIパフォーマンス（[Bing](${SRC.bing})）`, "Copilot や Bing のAIの要約で、お客様のページが引用された数", "クリック数は出ない。順位や評価を示すものではない"],
              ["決めた質問をAIに聞いた結果", "名前が出たか、引用されたか、何と説明されたか、代わりに誰が出たか。ChatGPT・Perplexityでの見え方はこれでしか分からない", "サンプルであり、すべての回答ではない。回数が少ないと偶然で大きく動く（次の節）"],
            ],
            caption: "Google・Bing・OpenAIの説明は、2026年12月10日に各社のページで確かめた内容です。Search Consoleの12月の変更は Semrush の記事（12月7日）とも照らし合わせました。",
          },
          after: [
            `12月1日の変更で、「AIによる概要に出たが、クリックされたか分からない」という説明は不要になりました。一方で、合計の数字なので、AIモードだけの増減は分かりません。Search Console の基本の見方は[Search ConsoleでAIによる概要を見る方法](/guide/search-console-ai-features)、Bing の画面は[Bing Webmaster Tools の AIパフォーマンスの見方](/guide/bing-webmaster-ai-performance)を参照してください（どちらも12月の変更より前に書いた記事です）。`,
          ],
        },
        {
          heading: "登場率はどのくらい偶然で動くか：質問数ごとの目安",
          paragraphs: [
            "決めた質問を聞いた結果は、くじを何回か引いた結果と同じで、回数が少ないほどぶれます。次の表は、本当の登場率が10〜50%のとき、偶然だけでどのくらいの幅に散らばるかの目安です（Nurevo の計算。95%の範囲、各回答を独立とみなした近似）。",
          ],
          table: {
            head: ["有効回答の数", "本当の率10%", "20%", "30%", "50%"],
            rows: [
              ["10", "±19ポイント", "±25", "±28", "±31"],
              ["20", "±13", "±18", "±20", "±22"],
              ["30", "±11", "±14", "±16", "±18"],
              ["60", "±8", "±10", "±12", "±13"],
              ["100", "±6", "±8", "±9", "±10"],
            ],
            caption: "1.96×√(p×(1−p)÷n) で計算。同じ質問を何回も聞いた回答は互いに似るので、実際の幅はこれより広くなることがあります。",
          },
          after: [
            "読み方の例：20問を3回ずつ聞いて有効回答が60回、登場が6回（10%）なら、本当の率はおよそ5〜20%の間です（ウィルソンの方法）。翌月が9回（15%）でも、2か月の差を比べるときの幅はさらに広がるので、「上がった」とは言えません。60回で0回なら「出ていない」ではなく、「本当の率はおよそ6%以下と見られる」です。",
            `誤差の表は [TaTap](${SRC.tatap}) も載せていますが、登場率50%の前提です。小さな店や事務所の登場率は低いことが多いので、10〜20%の列で読んでください。いずれにしても、月ごとの細かい上下ではなく、3か月以上の向きを見ます。`,
          ],
        },
        {
          heading: "前月と比べてよい月・比べてはいけない月",
          table: {
            head: ["その月に起きたこと", "前月と比べる？", "レポートの書き方"],
            rows: [
              ["質問・回数・聞いた先・地域を変えた", "比べない", "「今月から条件を変えたため、今月を新しい基準にします」と書く"],
              ["AIのサービス側でモデルや画面が変わった", "比べるが、注記する", "変わった日と、分かっている範囲の内容を書く"],
              ["お客様のサイトを直した", "比べる", "直した日を書き、直す前・後の同じ条件の結果を並べる。効果と言い切らない"],
              ["失敗・空の回答が多かった", "有効回答だけで比べる", "失敗の回数を別に書く。分母に入れない"],
              ["繁忙期・季節の質問", "前年の同じ月と比べる（あれば）", "季節で変わる質問は分けて書く"],
            ],
          },
          after: [
            `[課題解決プラットフォームの記事](${SRC.kadai})も、質問数・AI・回数が変わった月は前月と比べないことを勧めています。比べられない月があっても、記録を続けることのほうが大事です。`,
          ],
        },
        {
          heading: "お客様への言い方：使う言葉・避ける言葉",
          table: {
            head: ["避ける言い方", "代わりに"],
            rows: [
              ["「ChatGPTで1位になりました」", "「決めた20問のうち、Perplexityで名前が出た回数は60回中6回でした」（AIの回答に検索のような順位はない）"],
              ["「AIシェアが50%上がりました」", "「4回から6回に増えましたが、この回数では偶然の範囲です。3か月続けて見ます」"],
              ["「この作業の効果で増えました」", "「〇日にこの作業をしました。その後の回数は〇回でした」（他の理由でも変わる）"],
              ["「AIに出ていません」", "「この60回では見えませんでした。代わりに出たのは〇〇と〇〇で、理由として〇〇が考えられます」"],
              ["「来月には出るようになります」", "「来月は〇〇を直し、同じ条件で測ります」"],
            ],
          },
          after: [
            `[Blobic](${SRC.blobic}) も、ChatGPTなどで決まった位置を約束しないこと、1回の良い回答を成果として扱わないことを挙げています。最初の報告のときに、「AIの回答は変わるので、サンプルで向きを見る」ことを一度説明して、書面にも残しておくと、毎月の説明が楽になります。`,
          ],
        },
        {
          heading: "数字が下がった月の説明の順番",
          list: [
            "測り方が変わっていないかを確かめる（質問・回数・地域・ログインの有無）。変わっていれば、その月は比べない。",
            "差が偶然の範囲かを、上の表で確かめる。範囲内なら「今月は判断しない」と書く。",
            "サイトの側を確かめる：robots.txt やセキュリティの設定でAIのクローラーを止めていないか、構造化データが壊れていないか、ページを消していないか。",
            "代わりに出たサイトを見る：比較サイト、ポータル、競合のどのページが引用されたか。",
            "分かったことと、来月の作業をセットで書く。原因が分からないときは「分からない」と書く。",
          ],
          after: [
            "原因の調べ方は[AIでの登場が減ったときの原因と確かめ方](/guide/ai-visibility-drop-causes)に詳しく書いています。",
          ],
        },
        {
          heading: "そのまま使える雛形",
          paragraphs: [
            "スプレッドシートや文書にコピーして使ってください。項目の並びを毎月変えないことが、いちばんの読みやすさになります。",
          ],
          code: TEMPLATE,
          after: [
            "回答そのもの（どのAIに、いつ、何と聞き、何と答えたか、引用されたURL）は別紙かスプレッドシートに残し、レポートには数だけを書きます。お客様から「本当にそう答えたのか」と聞かれたときに、すぐ見せられます。",
          ],
        },
        {
          heading: "WordPressで残しておく記録",
          list: [
            "作業の記録：日付、ページのURL、変えた事実（営業時間・料金・よくある質問など）、理由。WordPressのリビジョンには「誰がいつ変えたか」は残りますが、理由は残らないので、作業記録に書きます。",
            "プラグインの設定の変更：構造化データ・llms.txt・AIクローラーの設定を変えた日。数字が動いたときに最初に疑う場所です。",
            "WordPressやプラグインの更新日：保守で更新した日を残しておくと、構造化データの出方が変わったときに照らし合わせられます。",
            "お客様から受け取った情報：いつ、何を受け取り、どこに反映したか。",
          ],
        },
        {
          heading: "Nurevo を使う場合",
          paragraphs: [
            `Nurevo AEO は、構造化データ・llms.txt・AIクローラーの設定をWordPressの中で整える無料のプラグインです（[WordPress.org](${WP_ORG})）。Yoast SEO・Rank Math・All in One SEO・Slim SEO、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と併用しても、構造化データは重複しません。料金は Free 0円、Standard 月3,000円、Pro 月14,800円〜です。`,
            "レポートの「3. AIの回答での登場」には、次の数字が使えます。",
          ],
          list: [
            "無料のAIチェック（Free・Standard）：月に1回、業種と地域から作った店名を含まない3つの質問を Perplexity に聞き、名前が出たか・サイトが引用されたか・代わりに誰が出たかを記録します。3問なので、率ではなく「出た・出ない」の記録として使います。",
            "Pro のAIでの登場率の計測（ベータ）：現在の計測先は Perplexity です（ChatGPT は設定され次第）。決めた質問（最大20問）を1問1〜3回聞き、指定した競合（最大10ドメイン）と比べる設計です。失敗した回答は分母に入れず、有効回答が2件未満なら率を出しません。推移は、質問・条件・エンジンが同じ回どうしだけで比べます。",
            "引用されたURLの順番は、AIのサービスが返した出典の並び順で、検索順位や回答の中のおすすめ順ではありません。名前が出たことと、説明が正しいことは別に扱い、説明の誤りは人が確かめて記録します。",
          ],
          after: [
            `Pro の数字もサンプルで、すべての回答を観測したものではありません。レポートには「傾向として読む数字」と書いてください。複数のお客様をまとめて見る画面と月次のレポートは、[パートナープログラム](${PARTNER})で用意しています。`,
          ],
        },
        {
          heading: "出す前のチェックリスト",
          list: [
            "1ページ目に、したこと・見えたこと・お願いの3行がある。",
            "質問の数、聞いた先、回数、実施日、前月から変えた点を書いた。",
            "AIの回答の数字は「〇回中〇回」で書き、失敗の回数を分けた。",
            "前月との差が偶然の範囲かを確かめ、範囲内なら「判断しない」と書いた。",
            "条件を変えた月は、前月と比べていない。",
            "Search Console の数字は、AIによる概要とAIモードの合計だと書いた。",
            "GA4 の AI Assistant に Google のAI機能が含まれないことを書いた。",
            "作業は日付・ページ・変えた事実で書いた。",
            "「1位」「効果で増えた」「来月には出る」と書いていない。",
            "回答の記録（質問・日時・回答・引用URL）を別に保存した。",
          ],
        },
      ],
      faqs: [
        { q: "AI検索対策の月次レポートには何を載せればよいですか？", a: "まとめ、測り方、AIの回答での登場（サンプル）、Search Console・GA4・Bingの数字（実測）、今月の作業、来月の作業とお願いの6つです。サンプルと実測を混ぜずに書き、毎月同じ並びにします。" },
        { q: "質問は何問くらい聞けばよいですか？", a: "決まった数はありません。20問を3回ずつ（60回）聞いても、登場率は偶然で±10ポイント前後動きます。問数を増やすほど幅は狭くなりますが、手間と費用も増えるので、細かい上下ではなく3か月以上の向きを見る前提で決めます。" },
        { q: "Search Console でAIからのクリック数は分かりますか？", a: "2026年12月1日から、生成AIのレポートにクリック数と平均CTRが加わりました。ただし、AIによる概要とAIモードの合計で、個々の質問は表示されません。ChatGPTやPerplexityの数字は含まれません。" },
        { q: "GA4 の AI Assistant チャネルだけで、AIからの訪問はすべて分かりますか？", a: "いいえ。GoogleのAIによる概要とAIモードからの訪問はオーガニック検索に入ります。参照元が残らない訪問はダイレクトに入ります。AI Assistant は「少なくともこれだけはAIから来た」数字として読みます。" },
        { q: "数字が下がったとき、お客様にどう説明すればよいですか？", a: "測り方が変わっていないか、差が偶然の範囲か、サイトの設定に問題がないか、代わりに誰が出たかの順に確かめ、分かったことと来月の作業をセットで伝えます。原因が分からないときは、分からないと書きます。" },
        { q: "レポートで「AIでの順位」を出してもよいですか？", a: "勧めません。AIの回答には検索のような決まった順位がなく、同じ質問でも答えが変わります。出典の並び順を順位として扱うのも誤解のもとです。「何回中何回出たか」で書きます。" },
        { q: "Nurevo でレポートは自動で作れますか？", a: "プラグインの画面で、無料のAIチェックの結果（月3問）や、Pro（ベータ）の計測の結果を見られます。複数のお客様をまとめて見る画面と月次のレポートはパートナープログラムで用意しています。作業の記録やお客様へのお願いは、制作会社が書き加えます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、お客様のサイトをAIがどう読んでいるか確かめる",
        body: "無料のAI読み取りチェックは登録なしで、URLを入れるだけで構造化データ・llms.txt・AIクローラーの状態が分かります。最初のレポートの「サイトの状態」の欄に使えます。",
        label: "無料でAI読み取りチェックをする",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Gemini・Search Console・Google アナリティクスはGoogle LLC、Bing・CopilotはMicrosoft Corporationの商標です。WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、HubSpot、Jasper、AgencyAnalytics、Semrush、Ranktrackerはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "How to Write a Monthly AI Search Report for Clients | Nurevo",
      description: "What an agency's monthly AI search report should contain: six sections, where each number comes from, how far a sampled mention rate moves by chance, and a template.",
      h1: "How to write a monthly AI search report for clients: a template, how to read the numbers and how to explain them",
      lead: "A monthly AI search report works best when it keeps three things apart: what AI said when you asked a fixed set of questions (a sample), what Search Console, GA4 and Bing actually measured, and what you changed on the site. Lay them out the same way every month. With about 20 questions, a mention rate can move by more than ten points by chance alone, so write counts (\"6 of 60\") next to rates, and do not compare a month whose measuring conditions changed. This guide gives a copy-ready template, what each number can and cannot show, a margin-of-error table and wording for client conversations.",
      intro: [
        "Written 10 December 2026 (JST). It is for web agencies, WordPress care companies and freelancers who sell, or plan to sell, AI search work on a monthly retainer. How to build and price the retainer is in [how to turn AEO into a monthly service](/guide/agency-aeo-monthly-service), and measurement methods in general are in [how to measure AI visibility](/guide/measure-ai-visibility). This page is about the document you hand the client each month and how you talk about it.",
        "AI answers change with the day, the wording and the person asking. A report does not show that a business will always appear in AI; it records change under fixed conditions.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We read six Japanese and six English articles that rank for queries such as "AI visibility report for clients" and "AEO reporting template" (10 December 2026). In English: [Jasper](${SRC.jasper}) (September 2026), [AgencyAnalytics](${SRC.aa}) (September), [Metehan Yesilyurt](${SRC.metehan}) (September), [Exploding Topics](${SRC.et}) (updated September), [Blobic](${SRC.blobic}) (July) and [Ranktracker](${SRC.ranktracker}) (October 2025). In Japanese: [TaTap](${SRC.tatap}), [GiftX](${SRC.giftx}), [Mynavi News TECH+](${SRC.mynavi}), [0120.co.jp](${SRC.kadai}), [HubSpot's help page](${SRC.hubspotJa}) and [GMO](${SRC.gmo}).`,
            "They name and group the metrics well. What they mostly skip is what goes wrong once the report is in front of a client.",
          ],
          table: {
            head: ["Gap", "Why it matters"],
            rows: [
              ["The 1 December Search Console change", "The generative AI report now has clicks (see below). Articles written before December still assume impressions only"],
              ["Margin of error by sample size", "Only TaTap gives a table, and it assumes a 50% rate. Small businesses usually sit at 0-20%, where the ranges read differently"],
              ["Counts, and what zero means", "Many examples show only \"20%\". \"0 of 20\" does not mean \"not present\"; it means \"not seen in these 20 answers\""],
              ["What to say to the client", "Only AgencyAnalytics gives a line for the meeting. None covers the month the numbers drop, or what not to say"],
              ["A template you can copy", "Most give section lists. Ranktracker's template has arithmetic that does not add up in places"],
              ["What to log in WordPress", "No steps for recording which page changed, when and why, so work cannot be matched to numbers"],
            ],
            caption: "These are gaps in reports handed to clients, not reviews of individual articles.",
          },
        },
        {
          heading: "The six sections and where each comes from",
          paragraphs: [
            "Keep a month to two or three pages with the summary on page one. Keep sampled AI answers and measured tool data in separate sections.",
          ],
          table: {
            head: ["Section", "What to write", "Source"],
            rows: [
              ["1. Summary", "Three lines: what we did, what we saw, what we need", "Sections 2-6"],
              ["2. Method", "Number of questions and the list, where asked, runs per question, dates, what changed since last month", "Your own log"],
              ["3. Appearances in AI answers", "Times named / valid answers, times cited, wrong statements, who appeared instead", "Fixed questions asked of AI (by hand or with a tool)"],
              ["4. Search and visits", "Google AI feature impressions and clicks, visits and enquiries from AI, Bing citations", "Search Console, GA4, Bing Webmaster Tools"],
              ["5. Work done", "Date, page, fact changed", "WordPress revisions and your work log"],
              ["6. Next month", "Planned work and information needed from the client", "Decided from 1-5"],
            ],
          },
          after: [
            "Put the number and its reading together in the summary: \"We fixed X this month; Perplexity named you in 6 of 60 answers (4 of 60 last month, a difference within chance).\" If a rate is the headline, the client will ask every month why it moved.",
          ],
        },
        {
          heading: "What each number can and cannot tell you",
          table: {
            head: ["Number", "What it shows", "What it cannot show"],
            rows: [
              [`Search Console generative AI report ([Google, 3 June 2026](${SRC.gscJune}); [1 December](${SRC.gscDec}))`, "Impressions of the client's pages in AI Overviews and AI Mode; since 1 December also clicks and average CTR. Split by page, country, device and date", "AI Overviews and AI Mode are combined. Individual queries are not shown, for privacy. Query groups and AI impression share are rolling out to a subset of properties first"],
              [`Search Console API ([9 December 2026](${SRC.gscApi}))`, "scope=generativeAi returns generative AI clicks, impressions and CTR", "No average position or query-level breakdown. History starts 18 May 2026"],
              [`GA4 "AI Assistant" channel ([Analytics Help](${SRC.ga4En}))`, "Visits from AI assistants such as ChatGPT, Gemini and Copilot, and the enquiries that follow", `Excludes Google's AI Overviews and AI Mode, which sit in Organic Search. Visits without a referrer (in-app browsers, copied links) land in Direct ([SEJ](${SRC.sej}))`],
              [`Links from ChatGPT ([OpenAI](${SRC.openaiFaq}))`, "Links from ChatGPT search results carry utm_source=chatgpt.com", "Appearances nobody clicked"],
              [`Bing Webmaster Tools AI Performance ([Bing](${SRC.bing}))`, "How often the client's pages were cited in Copilot and Bing's AI summaries", "No clicks. Not a ranking or a quality score"],
              ["Fixed questions asked of AI", "Whether the business was named or cited, how it was described, who appeared instead. The only view of ChatGPT and Perplexity", "A sample, not every answer. Small samples swing by chance (next section)"],
            ],
            caption: "Google, Bing and OpenAI statements were checked on their own pages on 10 December 2026. The December Search Console change was also cross-checked with Semrush (7 December).",
          },
          after: [
            `Since 1 December you no longer have to say "we can see AI Overview impressions but not clicks". It is still one combined number, so a change in AI Mode alone is invisible. The basics are in [Search Console and AI Overviews](/guide/search-console-ai-features) and [Bing AI Performance](/guide/bing-webmaster-ai-performance) (both written before the December change).`,
          ],
        },
        {
          heading: "How much a mention rate moves by chance",
          paragraphs: [
            "Asking fixed questions is like drawing from a jar a set number of times: the fewer draws, the bigger the swing. The table shows roughly how far results scatter by chance alone when the true rate is 10-50% (Nurevo's calculation; 95% range, treating each answer as independent).",
          ],
          table: {
            head: ["Valid answers", "True rate 10%", "20%", "30%", "50%"],
            rows: [
              ["10", "±19 points", "±25", "±28", "±31"],
              ["20", "±13", "±18", "±20", "±22"],
              ["30", "±11", "±14", "±16", "±18"],
              ["60", "±8", "±10", "±12", "±13"],
              ["100", "±6", "±8", "±9", "±10"],
            ],
            caption: "Calculated as 1.96 × √(p × (1 − p) ÷ n). Repeated runs of the same question tend to resemble each other, so the real range can be wider.",
          },
          after: [
            "Example: 20 questions asked three times gives 60 valid answers. Six mentions (10%) puts the true rate at roughly 5-20% (Wilson interval). If next month shows nine (15%), the range for a difference between two months is wider still, so you cannot call it a rise. Zero of 60 does not mean \"absent\"; it means the true rate is probably below about 6%.",
            `[TaTap](${SRC.tatap}) also publishes a margin table, but at a 50% rate. Small businesses are usually lower, so read the 10% and 20% columns. Either way, look at the direction over three months or more, not month-to-month wiggles.`,
          ],
        },
        {
          heading: "When to compare with last month, and when not to",
          table: {
            head: ["What happened that month", "Compare?", "How to write it"],
            rows: [
              ["Questions, runs, engine or location changed", "No", "\"Conditions changed this month, so this month is the new baseline.\""],
              ["The AI service changed its model or interface", "Yes, with a note", "Give the date and what is known about the change"],
              ["You changed the client's site", "Yes", "Give the date and set before and after side by side under the same conditions. Do not claim it as the cause"],
              ["Many failed or empty answers", "Valid answers only", "Report failures separately, outside the denominator"],
              ["Seasonal questions", "Same month last year, if available", "Report seasonal questions separately"],
            ],
          },
          after: [
            "Keep recording even in months you cannot compare; the series matters more than any one month.",
          ],
        },
        {
          heading: "What to say to the client, and what not to",
          table: {
            head: ["Avoid", "Say instead"],
            rows: [
              ["\"You're number one in ChatGPT.\"", "\"Across our 20 questions, Perplexity named you in 6 of 60 answers.\" AI answers have no fixed ranking like search"],
              ["\"Your AI share is up 50%.\"", "\"It went from 4 to 6. At this sample size that is within chance; we will watch it for three months.\""],
              ["\"Our work caused the increase.\"", "\"We made this change on [date]. Since then the count was N.\" Other things change answers too"],
              ["\"You don't appear in AI.\"", "\"You were not seen in these 60 answers. X and Y appeared instead, probably because...\""],
              ["\"You'll show up next month.\"", "\"Next month we will fix X and measure under the same conditions.\""],
            ],
          },
          after: [
            `[Blobic](${SRC.blobic}) makes the same point: do not promise a fixed position in ChatGPT or similar, and do not treat one good answer as a win. Explain once, in the first report and in writing, that AI answers vary and that you are reading direction from a sample. Every later conversation gets easier.`,
          ],
        },
        {
          heading: "The order to explain a month when the numbers drop",
          list: [
            "Check whether the method changed (questions, runs, location, logged in or not). If it did, do not compare that month.",
            "Check whether the difference is within chance, using the table above. If it is, write \"no conclusion this month\".",
            "Check the site: is robots.txt or a security setting blocking AI crawlers, is structured data broken, were pages removed?",
            "Look at who appeared instead: which comparison site, directory or competitor page was cited?",
            "Write what you found together with next month's work. If you do not know the cause, say so.",
          ],
          after: [
            "The checks are covered in detail in [why AI visibility drops](/guide/ai-visibility-drop-causes).",
          ],
        },
        {
          heading: "A template you can copy",
          paragraphs: [
            "Paste it into a spreadsheet or document. Keeping the same order every month is what makes a report easy to read.",
          ],
          code: TEMPLATE_EN,
          after: [
            "Keep the raw answers (which AI, when, the exact question, the answer and the cited URLs) in an appendix or spreadsheet and put only counts in the report. When a client asks \"did it really say that?\", you can show them.",
          ],
        },
        {
          heading: "What to log in WordPress",
          list: [
            "A work log: date, page URL, fact changed (hours, prices, FAQ answers and so on) and why. WordPress revisions record who changed what and when, but not why.",
            "Plugin setting changes: the dates you changed structured data, llms.txt or AI crawler settings. These are the first place to look when numbers move.",
            "Core and plugin update dates, so you can match them if the structured data output changes.",
            "Information from the client: when it arrived, what it was and where you published it.",
          ],
        },
        {
          heading: "Using Nurevo",
          paragraphs: [
            `Nurevo AEO is a free WordPress plugin that sets up structured data, llms.txt and AI crawler settings ([WordPress.org](${WP_ORG})). It works alongside Yoast SEO, Rank Math, All in One SEO and Slim SEO, and from 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicate structured data. Free costs nothing, Standard is USD 20 a month and Pro starts at USD 99 a month.`,
            "For section 3 of the report you can use:",
          ],
          list: [
            "The free AI check (Free and Standard): once a month, three questions built from the business type and area (never the business name) are put to Perplexity, recording whether the business was named, whether the site was cited and who appeared instead. With three questions, treat it as a yes/no record rather than a rate.",
            "Pro AI visibility measurement (beta): currently runs on Perplexity (ChatGPT once configured). It is designed to ask a fixed set of up to 20 questions one to three times each and compare with up to 10 competitor domains. Failed answers are left out of the denominator, no rate is shown with fewer than two valid answers, and trends are only compared between runs with the same questions, conditions and engine.",
            "The order of cited URLs is the order the AI service returned its sources, not a search ranking or the order of recommendation in the answer. Being named and being described correctly are kept separate; wrong statements are checked and recorded by a person.",
          ],
          after: [
            `Pro figures are a sample too, not every answer. Label them in the report as figures to read for direction. A screen covering several clients and a monthly report come with the [partner program](${PARTNER}).`,
          ],
        },
        {
          heading: "Checklist before you send it",
          list: [
            "Page one has three lines: what we did, what we saw, what we need.",
            "Number of questions, where asked, runs, dates and changes since last month are stated.",
            "AI answer figures are written as \"x of y\", with failures counted separately.",
            "The change from last month was checked against chance; if within range, \"no conclusion\" is written.",
            "Months with changed conditions are not compared with the month before.",
            "Search Console figures are labelled as AI Overviews and AI Mode combined.",
            "The report says GA4's AI Assistant channel excludes Google's AI features.",
            "Work is listed by date, page and fact changed.",
            "No \"number one\", \"caused by our work\" or \"you'll appear next month\".",
            "Raw answers (question, time, answer, cited URLs) are saved separately.",
          ],
        },
      ],
      faqs: [
        { q: "What should a monthly AI search report include?", a: "Six things: a summary, the method, appearances in AI answers (a sample), Search Console, GA4 and Bing figures (measured), work done this month, and next month's work and requests. Keep sampled and measured numbers apart and use the same order every month." },
        { q: "How many questions should we track?", a: "There is no fixed number. Even 20 questions asked three times (60 answers) leaves a mention rate swinging about ±10 points by chance. More questions narrow the range but cost more time, so choose a number on the basis that you will read direction over three months or more." },
        { q: "Can Search Console show clicks from AI Overviews?", a: "Since 1 December 2026 the generative AI report includes clicks and average CTR. It combines AI Overviews and AI Mode and does not show individual queries. It does not include ChatGPT or Perplexity." },
        { q: "Does GA4's AI Assistant channel capture all AI traffic?", a: "No. Visits from Google's AI Overviews and AI Mode are counted as Organic Search, and visits without a referrer land in Direct. Read AI Assistant as a floor: at least this much came from AI." },
        { q: "How do we explain a drop to the client?", a: "Check whether the method changed, whether the difference is within chance, whether the site has a setting problem and who appeared instead, in that order. Then give what you found together with next month's work. If the cause is unknown, say so." },
        { q: "Should the report show an AI ranking?", a: "We advise against it. AI answers have no fixed ranking like search, and the same question can get different answers. Treating the order of cited sources as a rank is also misleading. Report how many times out of how many." },
        { q: "Can Nurevo produce the report automatically?", a: "The plugin shows the free AI check results (three questions a month) and Pro (beta) measurement results. A multi-client screen and monthly report come with the partner program. The agency adds the work log and the requests to the client." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Start by checking how AI reads a client's site",
        body: "The free AI readability check needs no sign-up: enter a URL to see the state of structured data, llms.txt and AI crawler access. Use it for the \"site status\" part of the first report.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, Google, Gemini, Search Console and Google Analytics of Google LLC, and Bing and Copilot of Microsoft Corporation. WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, HubSpot, Jasper, AgencyAnalytics, Semrush and Ranktracker are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
