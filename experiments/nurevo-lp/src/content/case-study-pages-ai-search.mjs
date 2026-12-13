// Content page: case study pages (導入事例・施工事例・制作実績・症例) for AI
// search. All-industry page. Angle: when someone asks an AI "has this company
// done work like mine?", "how much did a kitchen remodel cost for a 30-year-old
// house?" or "who uses this tool in my industry?", the AI answers from pages
// that state the facts of a real project: who, where, what was done, how long,
// how much, what changed, measured how and when. Most case study pages are
// photo galleries or sales stories with no such facts. Covers the eight facts
// a case needs, writing result figures (period, denominator, method; FTC
// 16 CFR 255.2 "generally expected performance"), permission and anonymising,
// industry notes (medical testimonials restricted in Japan), structured data
// (no special markup; no self-serving review stars), WordPress steps, and the
// Nurevo facts below.
// Separate from agency-reviews-testimonials-ai-search (reviews and the
// testimonials page; review policies), comparison-pages-ai-search (A vs B),
// b2b-saas-ai-search (SaaS site overall), original-research-data-page-ai-search
// (own surveys) and media-coverage-page-ai-search (press coverage).
//
// Written 2026-12-13 20時 (JST).
//
// Nurevo facts (plugin 0.9.2 source and readme):
// - includes/site-types.php: site type "B2B / SaaS / professional services"
//   shows a "Case studies page (B2B)" URL field (also pricing). The URL is
//   listed in llms.txt under "## Key facts" as "- Case studies: <url>"
//   (webmcp_canary_site_role_llms_lines). Local and online-shop types have no
//   such field. "Enter only pages that exist."
// - nurevo-webmcp.php: the automatic page list in llms.txt takes post types
//   page and post only, published, the 30 most recently modified, minus pages
//   the editor left out. A custom post type (e.g. "works") is NOT listed
//   automatically -> use the filter webmcp_canary_llms_txt_lines
//   (docs/developers.md). The llms.txt cache is cleared when a post is saved
//   or deleted (docs/developers.md "Caching").
// - The per-page Nurevo AEO panel is registered for every public post type
//   (get_post_types public => true): leave out of llms.txt, stop Nurevo
//   structured data, page's own Q&A via Nurevo FAQ block "This page's own
//   questions" / [nurevo_faq source="post"], FAQPage on that page only.
// - readme: WebSite, WebPage, Article and breadcrumbs stay as the SEO plugin
//   publishes them; Nurevo never adds a rating to the business node.
// - Free AI check: three unbranded questions a month to Perplexity; Pro
//   measurement (beta) on Perplexity, ChatGPT once configured. Prices: Free 0,
//   Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-13):
// - eCFR 16 CFR Part 255 (source 88 FR 48102, July 26, 2023): 255.2(a)
//   consumer endorsements are not competent and reliable scientific evidence;
//   255.2(b) when the endorser's experience is not representative of what
//   consumers will generally achieve, clearly and conspicuously disclose the
//   generally expected performance; 255.2 Example: "Results not typical" is
//   insufficient. 255.5 material connections must be disclosed.
// - 消費者庁 実態調査 index: 「打消し表示に関する実態調査報告書」(2017-07-14
//   公表) is listed. Its contents (PDF) were NOT read, so nothing is said
//   about what it concludes.
// - Re-used from agency-reviews-testimonials-ai-search (read 2026-11-26):
//   Google review snippet guideline (self-serving reviews for LocalBusiness /
//   Organization), Search Central blog 2019-09-16, 消費者庁 stealth marketing
//   page (2023-10-01), 厚労省 医療広告 事例解説書 (patient testimonials are a
//   prohibited example). Google AI features: no special schema needed.
// Top articles read 2026-12-13 (structure only): JA — Uravation 導入事例
// (2026-07-30, upd 09-05), Uravation 工務店 (2026-07-31, upd 09-05),
// 課題解決プラットフォーム aio-175 (2026-11-09, upd 12-04) and aio-153
// (2026-07-25, upd 10-22), WEB NOTE 修繕工事 (2026-01-30). funnel-ai.jp
// redirected to another host, not read. EN — LSEO (mod 2026-04-10), Texta x2
// (2026-03-17 / no date), Duda (2026-03-24), Blobic (no date), Passionfruit
// (2026-11-16).
// Not stated: any share of AI citations that go to case studies (Texta's
// "45%" has no method); whether schema.org has a CaseStudy type (not
// verified); the CAA report's conclusions.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ftc255: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255",
  caaSurvey: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/index.html",
  caaStealth: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/",
  snippetJa: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet?hl=ja",
  snippetEn: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  mhlwCases: "https://www.mhlw.go.jp/content/10800000/001232587.pdf",
  uravation: "https://uravation.com/llmo/donyu-jirei-page-ai-search/",
  uravationKoumuten: "https://uravation.com/llmo/kensetsu-koumuten-llmo-taisaku/",
  kadai175: "https://0120.co.jp/blog/aio-175/",
  kadai153: "https://0120.co.jp/blog/aio-153/",
  webnote: "https://assist-all.co.jp/note/llmo-countermeasures-repair-construction-company/",
  lseo: "https://lseo.com/answer-engine-optimization-services/case-studies-as-factual-proof-structuring-results-for-ai-citations/",
  texta: "https://www.texta.ai/blog/case-study-pages-making-them-ai-citation-worthy",
  textaWhy: "https://www.texta.ai/blog/case-studies-examples-why-matter-ai",
  duda: "https://blog.duda.co/how-to-write-case-studies-that-convince-humans-and-get-cited-by-ai",
  blobic: "https://www.blobic.com/blog/geo-aeo-case-studies-citable-ai-proof/",
  passionfruit: "https://www.getpassionfruit.com/blog/b2b-saas-case-study-structure",
};

const SUMMARY_JA = `<h2>築32年の木造住宅で、キッチンと浴室を入れ替えた事例</h2>
<p>短く言うと、住みながら12日間で水回り2か所を入れ替え、
費用は税込286万円（設備・解体・処分を含む）でした。</p>
<table>
  <caption>例工務店の施工事例（架空の例）。2026年10月に完工、費用は税込</caption>
  <tbody>
    <tr><th>地域</th><td>東京都世田谷区（町名まで。番地は載せない）</td></tr>
    <tr><th>建物</th><td>木造2階建て・築32年・4人家族</td></tr>
    <tr><th>工事</th><td>システムキッチンとユニットバスの入れ替え、給湯管の交換</td></tr>
    <tr><th>工期</th><td>12日（うち浴室が使えなかった日：5日）</td></tr>
    <tr><th>費用</th><td>税込286万円（設備代・解体・廃材の処分を含む。仮住まいなし）</td></tr>
    <tr><th>選ばれた理由</th><td>住みながらの工事の段取りを、最初の見積もりで日ごとに示したため</td></tr>
    <tr><th>合わなかった点</th><td>床下の配管の傷みで、工期が当初の10日から2日延びた</td></tr>
    <tr><th>掲載の許可</th><td>施主の書面の同意あり（写真・地域・費用。氏名は載せない）</td></tr>
  </tbody>
</table>`;

const SUMMARY_EN = `<h2>Replacing the kitchen and bathroom in a 32-year-old wooden house</h2>
<p>In short: two wet areas replaced in 12 days while the family stayed
in the house, for 2,860,000 JPY including tax (fixtures, demolition and
disposal included).</p>
<table>
  <caption>Example Builders case study (fictional). Completed October 2026, prices include tax</caption>
  <tbody>
    <tr><th>Area</th><td>Setagaya, Tokyo (neighbourhood only, no street number)</td></tr>
    <tr><th>Building</th><td>Two-storey wooden house, 32 years old, family of four</td></tr>
    <tr><th>Work</th><td>New fitted kitchen and unit bath, hot-water pipes replaced</td></tr>
    <tr><th>Duration</th><td>12 days (bathroom out of use for 5 of them)</td></tr>
    <tr><th>Cost</th><td>2,860,000 JPY incl. tax (fixtures, demolition, waste disposal; no temporary housing)</td></tr>
    <tr><th>Why they chose us</th><td>The first quote showed a day-by-day plan for working while they lived there</td></tr>
    <tr><th>What did not go to plan</th><td>Damaged pipes under the floor added 2 days to the planned 10</td></tr>
    <tr><th>Permission</th><td>Written consent from the owner (photos, area, cost; no names)</td></tr>
  </tbody>
</table>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
// 施工事例がカスタム投稿タイプ「works」の場合の例（タイプ名はサイトに合わせる）
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $works = get_posts(array(
        'post_type'      => 'works',
        'post_status'    => 'publish',
        'posts_per_page' => 20,
        'orderby'        => 'modified',
        'order'          => 'DESC',
    ));
    if (empty($works)) {
        return $lines;
    }
    $lines[] = '## 施工事例';
    $lines[] = '';
    $lines[] = '- [施工事例の一覧](https://example.jp/works/)';
    foreach ($works as $work) {
        $lines[] = '- [' . get_the_title($work) . '](' . get_permalink($work) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
// Example for case studies kept in a custom post type "works" (use your own type name)
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $works = get_posts(array(
        'post_type'      => 'works',
        'post_status'    => 'publish',
        'posts_per_page' => 20,
        'orderby'        => 'modified',
        'order'          => 'DESC',
    ));
    if (empty($works)) {
        return $lines;
    }
    $lines[] = '## Case studies';
    $lines[] = '';
    $lines[] = '- [All case studies](https://example.com/works/)';
    foreach ($works as $work) {
        $lines[] = '- [' . get_the_title($work) . '](' . get_permalink($work) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

export default {
  slug: "case-study-pages-ai-search",
  targetQueries: [
    "導入事例 AI検索対策",
    "施工事例 LLMO 書き方",
    "事例ページ AI 引用",
    "case study pages AI search",
    "case studies AI citations",
    "customer stories ChatGPT Perplexity",
  ],
  related: ["agency-reviews-testimonials-ai-search", "comparison-pages-ai-search", "b2b-saas-ai-search", "original-research-data-page-ai-search", "llms-txt", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "導入事例・施工事例のAI検索対策：引用される書き方と掲載の許可 | Nurevo",
      description: "AIに「同じような実績はある？」と聞かれたとき、自社の事例ページで答えてもらう書き方。事例に必ず書く8つの事実、結果の数字の書き方、お客様の許可と匿名化、業種別の注意、WordPressの手順と確かめ方。",
      h1: "導入事例・施工事例のページのAI検索対策：AIに引用される事例の書き方と、お客様の許可の取り方",
      lead: "AIに「うちと同じような会社での実績はある？」「築30年の家でキッチンを替えるといくら？」と聞かれたとき、AIは、実際の仕事の事実が書かれたページを読んで答えます。事例ページは、写真と感想だけでなく、だれの（業種・規模・地域）、何を、どれくらいの期間と費用で、何が変わったか（いつ・どう測ったか）を本文の文字で書き、うまくいかなかった点と掲載の許可の範囲も書くのが基本です。結果の数字は、期間・対象・測り方を添えられるものだけを載せます。",
      intro: [
        "作成日：2026年12月13日（JST）。広告のルールは、本文にリンクした公的機関のページで確認したものです。この記事は法的な助言ではありません。個別の表示が問題ないかは、専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事例の事実を自社サイトから正しく読める状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "事例ページが答える質問",
          paragraphs: [
            "事例ページはBtoBの「導入事例」だけではありません。工務店の施工事例、制作会社の制作実績、美容室のスタイル事例、士業の解決事例も同じ役割です。AIに聞かれるのは「実績があるか」だけでなく、「自分と同じ条件だと、どれくらいかかって、何が変わるか」です。その答えは、事例1件ごとの事実からしか作れません。",
          ],
          table: {
            head: ["質問の型", "質問の例", "事例ページで答える部分"],
            rows: [
              ["実績の有無", "「歯科医院のサイトを作った実績がある制作会社は？」", "業種・規模・地域を書いた事例と、一覧ページ"],
              ["費用と期間", "「築30年の家の水回りリフォームは、いくらで何日？」", "費用（税込・含むもの）と工期を書いた事例"],
              ["結果", "「この勤怠ソフトで、締めの作業はどれくらい減る？」", "前と後の数字、期間、測り方"],
              ["向き不向き", "「社員10人の会社でも使える？」", "導入した会社の規模、合わなかった点"],
              ["選ぶ理由", "「A社に頼んだ人は、なぜ決めた？」", "お客様が選んだ理由（お客様の言葉）"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月13日に、「導入事例 AI検索」「施工事例 LLMO」「case study pages AI citations」などで上位に出る日本語と英語の記事を11本読みました。日本語では、[Uravation](${SRC.uravation})（2026年7月30日、9月5日更新）が導入事例の「数値の書き方」や匿名の事例を、[同社の工務店向けの記事](${SRC.uravationKoumuten})が許可番号や施主の声のイニシャル化を、[課題解決プラットフォーム](${SRC.kadai175})（2026年11月9日、12月4日更新）が一次情報の出し方と確かめ方を扱っています。英語では、[Passionfruit](${SRC.passionfruit})（2026年11月16日）が見出しに結果を書く・数字を表にする型を、[Blobic](${SRC.blobic})が測り方を、[Duda](${SRC.duda})（2026年3月24日）がお客様への取材の進め方を書いています。結論を先に書く、具体的な数字を書く、業種や規模を書く、という点はほぼ共通で、この記事もそれに同意します。`,
            `一方で、足りない点もはっきりしていました。WordPressでの手順やコードを書いた記事はありませんでした。施工事例をカスタム投稿タイプで作ると、llms.txtやサイトの一覧から漏れることがある、という実装の落とし穴にも触れていません。広告のルールは、日本語の一部の記事が景品表示法に触れているだけで、英語の記事は、お客様の体験を広告に使うときのFTCの指針（典型的な結果を示すこと）に触れていませんでした。また、例として出てくる「リードが340%増」のような数字が架空と書かれていなかったり（[Texta](${SRC.texta})）、「AIの引用の45%が事例」という自社分析の数字に方法が書かれていなかったり（[Texta](${SRC.textaWhy})）しました。この記事は、一次情報のルール、事例の表の例、WordPressの手順、確かめ方でこれらを埋めます。`,
          ],
        },
        {
          heading: "事例1件に書く8つの事実",
          paragraphs: [
            "事例ページは、お客様の「物語」より先に、事実の要約を置きます。AIは「〇〇の会社で、△△をして、□□になった」という形で答えることが多いので、その材料が冒頭の数行にまとまっているのが理想です。物語や写真は、その下に置けば十分です。",
          ],
          table: {
            head: ["事実", "書くこと", "よくある失敗"],
            rows: [
              ["① だれの事例か", "業種、規模（社員数・店舗数・建物の種類）、地域", "「A様邸」「B社様」だけで、条件がわからない"],
              ["② 何が困っていたか", "始める前の状態を、できれば数字で", "「課題を抱えていました」で終わる"],
              ["③ なぜ選ばれたか", "お客様が比べた点と決めた理由", "自社の言いたい強みだけを書く"],
              ["④ 何をしたか", "工事・導入・施術の内容、使ったもの、体制", "写真だけで、文字の説明がない"],
              ["⑤ 期間と費用", "期間（開始から完了まで）、費用（税込か、何を含むか）", "「お見積もりはお問い合わせください」だけ"],
              ["⑥ 結果", "前と後の数字、測った期間・対象・方法", "「大幅に改善」「満足度アップ」"],
              ["⑦ 合わなかった点・条件", "延びた工期、向かなかった使い方、前提の条件", "うまくいった点だけを書く"],
              ["⑧ 時点と掲載の許可", "完了した年月、掲載に同意した範囲", "日付がなく、古い料金の事例が残る"],
            ],
          },
          after: [
            "全部を書けない事例もあります。費用を出せないなら、「費用はお客様の希望で非公開」と書き、期間や規模は書きます。書けない理由を書くほうが、黙って省くより、読む人にもAIにも誤解されにくくなります。",
          ],
        },
        {
          heading: "冒頭の要約は本文のHTMLで書く（例）",
          paragraphs: [
            "要約は、画像やPDFではなく、本文の文章とHTMLの表で書きます。AIのクローラーは画像の中の文字を読まないことがあり、スライダーやタブの中にJavaScriptで後から出す文字は、HTMLを取得しただけでは空のことがあります。WordPressのブロックエディターなら、「段落」と「テーブル」のブロックで作れば、そのままHTMLになります。下は、架空の工務店の例です。",
          ],
          code: SUMMARY_JA,
          after: [
            "ポイントは4つです。見出しに「どんな条件で何をした事例か」を書くこと。表の前に2文の要約を置くこと。費用に「税込」と「何を含むか」を書くこと。「合わなかった点」と「掲載の許可」の行を入れること。施工事例のプラグインやテーマの機能で作る場合は、ページのソースを表示して、表の文字がHTMLに入っているかを確かめてください。JavaScriptとAIのクローラーの関係は[AIクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering)にまとめています。",
          ],
        },
        {
          heading: "結果の数字の書き方",
          paragraphs: [
            "事例の数字は、AIにそのまま引用されやすい部分です。だからこそ、条件のない数字はそのまま誤解として広がります。数字には、いつからいつまで、何を対象に、どう測ったかを添えます。添えられない数字は載せません。",
          ],
          table: {
            head: ["よく見る書き方", "問題", "代わりの書き方（架空の例）"],
            rows: [
              ["「問い合わせが3倍に」", "期間も、何件から何件かもない", "「月12件→月35件（2026年4〜9月の平均、問い合わせフォームの記録）」"],
              ["「作業時間を大幅削減」", "何の作業か、どれくらいかがない", "「月末の締め作業 1人あたり6時間→2時間（導入前後の各3か月、本人の記録）」"],
              ["「満足度98%」", "だれに、いつ、何人に聞いたかがない", "「完工後のアンケート 回答58件中57件が『満足』（2025年1月〜2026年10月）」"],
              ["「売上アップに貢献」", "ほかの要因との区別がない", "自社のおかげと言い切らず、同じ時期にお客様がしたことも書く"],
            ],
          },
          after: [
            `1件の事例の結果は、だれにでも同じように出るとは限りません。アメリカのFTCの推奨・証言の指針（16 CFR Part 255、2023年7月26日改訂）は、利用者の体験談はそれ自体が科学的な根拠にはならないとし、体験談の結果が一般的に期待できる結果を代表しない場合は、一般的に期待できる結果をはっきり示すよう求めています。「結果には個人差があります」とだけ書くのでは足りないという例も示しています（[eCFR：16 CFR Part 255](${SRC.ftc255})、§255.2）。`,
            `日本でも、消費者庁が体験談と「打消し表示」についての実態調査報告書（2017年7月14日公表）を出しています（[消費者庁：景品表示法の実態調査](${SRC.caaSurvey})）。効果を大きく見せる事例の書き方は、景品表示法の問題になることがあります。数字の大きな事例を1件だけ載せるより、典型的な事例を複数並べ、条件の違いを書くほうが、読む人にもAIにも正確です。`,
          ],
        },
        {
          heading: "お客様の許可と匿名化",
          paragraphs: [
            "事例は、お客様の情報を使って書くものです。社名、写真、地域、費用、数字の、どこまでを載せてよいかを、書面（メールでもよい）で確認します。許可の範囲は、事例ページにも短く書いておくと、後で「どこまで同意したか」がわからなくなりません。",
          ],
          list: [
            "許可をもらう範囲：社名や氏名、ロゴ、写真、地域（どこまで細かく）、費用、結果の数字、担当者のコメントと肩書き。",
            "個人のお客様（住宅・美容・医療など）は、氏名を載せず、地域は町名や区までにします。家の外観や表札、車のナンバーが写った写真は使いません。",
            "社名を出せない事例は、「関東の食品メーカー（社員約300名）」のように業種・規模・地域で書きます。匿名でも、条件と数字があればAIの答えの材料になります。",
            `掲載の代わりに値引きや謝礼を渡した場合は、そのことを書きます。日本では、事業者が依頼したことがわからない表示は、2023年10月1日からステルスマーケティングとして景品表示法の対象です（[消費者庁：ステルスマーケティング](${SRC.caaStealth})）。FTCの指針も、重要なつながりははっきり示すよう求めています（§255.5）。`,
            "契約で守秘義務がある仕事（士業の案件、BtoBの開発など）は、許可があっても、相手が特定できる組み合わせ（業種＋地域＋時期＋金額）にならないか確かめます。",
          ],
        },
        {
          heading: "業種ごとの事例の書き方",
          paragraphs: [
            "事例で書くべき事実は、業種によって少しずつ違います。AIに聞かれる質問の形に合わせて、必ず書く項目を決めておくと、担当者が変わっても事例の質がそろいます。",
          ],
          table: {
            head: ["業種", "事例の呼び名", "必ず書く事実", "気をつけること"],
            rows: [
              ["工務店・リフォーム・外壁塗装", "施工事例", "建物の種類と築年数、工事の内容、工期、費用（税込・含むもの）、地域", "番地や外観で家が特定されないようにする"],
              ["BtoB・SaaS", "導入事例", "業種・社員数、導入前の課題、使った機能、導入にかかった期間、結果と測り方", "1社の大きな結果を一般的な効果のように書かない"],
              ["Web制作会社", "制作実績", "業種、ページ数、制作期間、担当した範囲（デザインだけか、運用までか）", "公開中のサイトへのリンクは、お客様の許可を取る"],
              ["美容室・エステ", "スタイル事例", "メニュー名、所要時間、料金（税込）、担当者", "効果を約束する書き方をしない"],
              ["医療・歯科", "症例", "治療の内容、期間、費用、主なリスクや副作用", `患者の体験談は医療広告で認められない例として挙げられている（[厚生労働省：医療広告ガイドラインの事例解説書](${SRC.mhlwCases})）`],
              ["士業", "解決事例", "相談の種類、かかった期間、費用の目安、結果", "守秘義務。相手が特定できないよう事実を一般化する"],
            ],
          },
        },
        {
          heading: "構造化データ：事例のための特別な型はいらない",
          paragraphs: [
            `Googleは、AI OverviewsやAI Modeに出るために特別なschema.orgのマークアップは必要ないとしています（[Google：AI 機能とウェブサイト](${SRC.googleAiJa})）。事例ページで大事なのは、マークアップより、本文に事実が書いてあることです。SEOプラグインが投稿に出しているArticleやパンくずは、そのままで十分です。`,
            `気をつけたいのは、事例のお客様の評価を星の数としてマークアップすることです。Googleのレビューのスニペットのガイドラインでは、自社のサイトに載せた自社への評価（自己宣伝のレビュー）は、LocalBusinessやOrganizationのレビューのリッチリザルトの対象になりません（[Google：レビュー スニペット](${SRC.snippetJa})）。お客様の声や評価の扱いは[口コミ・お客様の声とAI検索](/guide/agency-reviews-testimonials-ai-search)にまとめています。事例ページに「よくある質問」を載せるなら、そのページだけのFAQとして出します。`,
          ],
        },
        {
          heading: "WordPressでの手順",
          paragraphs: [
            "WordPressでは、事例を「投稿」のカテゴリーで作るサイトと、テーマやプラグインの「カスタム投稿タイプ」（施工事例、works など）で作るサイトがあります。どちらでも、次の順で整えます。",
          ],
          list: [
            "事例の一覧ページを作り、業種・地域・工事の種類などで絞り込めるようにします。一覧ページにも、事例の件数と対象の業種・地域を文章で書きます。",
            "1件ごとに、冒頭の2文の要約と8つの事実の表を、段落とテーブルのブロックで書きます。写真のキャプションにも、何の写真かを文字で書きます。",
            "Nurevo AEOの設定で、サイトの種類を「B2B / SaaS / professional services」にしているサイトは、「Case studies page (B2B)」の欄に一覧ページのURLを入れます。llms.txtの「Key facts」に「Case studies」として載ります。店舗やネットショップの種類にはこの欄はありません。",
            "Nurevo AEOのllms.txtが自動で並べるのは、公開中の固定ページと投稿のうち、更新日の新しい30件です。カスタム投稿タイプの事例は自動では載らないので、下のフィルターで一覧ページと事例を足します。",
            "事例1件ずつのページで、投稿の右側の「Nurevo AEO」パネルから、そのページだけの質問と回答を入れられます。Nurevo FAQブロックを「This page's own questions」にして置くと、そのページだけのFAQPageとして出ます。パネルはカスタム投稿タイプにも出ます。",
            "古い事例は消さずに、完了した年月を残します。料金が今と違う事例には「2023年当時の費用です」と書き足します。",
          ],
          code: PHP_JA,
          after: [
            "フィルターの結果はllms.txtと一緒にキャッシュされ、投稿を保存したときにキャッシュが消えます。追加したら、ブラウザで /llms.txt を開いて、事例の行が出ているか確かめてください。llms.txtの全体の書き方は[llms.txtの書き方](/guide/llms-txt)にあります。",
          ],
        },
        {
          heading: "効いているかの確かめ方",
          paragraphs: [
            "事例ページの効果は、AIに実際に聞いて記録します。社名を入れない質問（「世田谷区で水回りのリフォームの実績が多い工務店は？」）と、社名を入れた質問（「例工務店の施工事例を教えて」）を分け、それぞれで、名前が出たか、事例のページが出典に出たか、費用や工期が正しく書かれたかを残します。",
            "同じ質問を、月に1回、同じ条件で聞き、結果を並べて見ます。1回だけの結果は変動が大きいので、何回かの記録で判断します。Nurevo AEOの無料のAIチェックは、業種と地域から作った社名なしの質問を毎月3つPerplexityに聞き、名前が出たか、サイトが出典に出たかを記録します。Proの登場率の計測（ベータ）は、決めた質問を繰り返し聞いて記録します（現在はPerplexity。ChatGPTは設定され次第）。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "見出しに、どんな条件（業種・規模・建物など）で何をした事例かが書いてある。",
            "冒頭の2〜3文で、結果を短く答えている。",
            "8つの事実（だれ・課題・選んだ理由・したこと・期間と費用・結果・合わなかった点・時点と許可）が本文の文字で書いてある。",
            "費用に「税込」かどうかと、含むものが書いてある。",
            "結果の数字に、期間・対象・測り方が書いてある。添えられない数字は載せていない。",
            "お客様の掲載の許可が書面で残っていて、範囲をページにも書いた。",
            "値引きや謝礼と引き換えの掲載なら、そのことを書いた。",
            "要約の表が画像やスライダーの中ではなく、HTMLに入っている。",
            "一覧ページがあり、カスタム投稿タイプの事例もllms.txtに載っている。",
            "完了した年月があり、古い費用の事例には当時の費用だと書いてある。",
          ],
        },
      ],
      faqs: [
        { q: "事例は何件あればいいですか？", a: "決まった数はありません。AIに「同じような実績は？」と聞かれたときに答えられるよう、主な業種・地域・工事やサービスの種類ごとに、少なくとも1件ずつそろえるのが現実的です。数を増やすより、1件ごとに条件と数字を書くほうを先にしてください。" },
        { q: "社名を出せない事例でも意味はありますか？", a: "あります。「関東の食品メーカー（社員約300名）」のように業種・規模・地域を書き、期間・費用・結果の数字があれば、AIが条件の近い質問に答える材料になります。社名を出せない理由をお客様の事情として一言書いておくと、読む人の不信も減ります。" },
        { q: "費用を載せたくありません。", a: "載せなくてもかまいません。その場合は「費用はお客様の希望で非公開」と書き、工期や規模、費用に影響した条件（築年数、範囲など）は書きます。料金の目安は料金ページにまとめ、事例から料金ページにリンクする方法もあります。" },
        { q: "うまくいかなかった点まで書くと、損をしませんか？", a: "延びた工期や向かなかった使い方を書くと、ページが一方的でないことが伝わり、AIも「どんな条件だと合わないか」を正しく答えられます。条件が合わないお客様からの問い合わせが減る効果もあります。" },
        { q: "事例のための構造化データはありますか？", a: "特別な型はいりません。Googleは、AI機能に出るために特別なマークアップは必要ないとしています。SEOプラグインのArticleはそのままにし、自社への評価を星としてマークアップしないでください。事例ページのFAQは、そのページだけのFAQPageとして出します。" },
        { q: "Nurevo AEOは無料ですか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定（llms.txtから外す、そのページだけのFAQ）、AIクローラーの設定、AEOスコア、毎月の無料のAIチェックは無料のプランで使えます。有料のプランは、常に最新のルール（Standard、月3,000円）と、AIでの登場率の計測（ベータ、Pro、月14,800円〜）です。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "事例ページを作れば、AIに必ず紹介されますか？", a: "いいえ。AIの回答は変動し、どんなツールや方法でも表示や順位は保証できません。できるのは、事例の事実を自社サイトに正しく書き、AIの答えがそれと合っているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIにどう読まれているかを確かめる",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラーの状態がわかります。WordPressなら、Nurevo AEOでページごとのFAQとllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Uravation、課題解決プラットフォーム、WEB NOTE、LSEO、Texta、Duda、Blobic、Passionfruitは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "Case study pages for AI search: facts, figures, consent | Nurevo",
      description: "How to write case studies AI assistants can quote: the eight facts each case needs, result figures with period and method, customer permission, and WordPress steps.",
      h1: "Case study pages for AI search: how to write cases AI can quote, and how to get the customer's permission",
      lead: "When someone asks an AI assistant \"has this company done work for a business like mine?\" or \"what does a kitchen remodel cost in a 30-year-old house?\", the AI answers from pages that state the facts of real projects. A case study page should state in plain text who the customer was (industry, size, area), what was done, how long it took, what it cost and what changed (measured when and how), plus what did not go to plan and what the customer agreed to publish. Only publish result figures you can give with a period, a base and a method.",
      intro: [
        "Written December 13, 2026 (JST). The advertising rules were checked on the official pages linked in the text. This guide is not legal advice. Ask a professional whether a particular claim is acceptable.",
        "AI answers change from day to day and with the wording of the question. The steps here make the facts of your cases readable from your own site; they do not guarantee that you will appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "The questions a case study page answers",
          paragraphs: [
            "Case studies are not only for B2B software. A builder's project gallery, a web agency's portfolio, a salon's style examples and a law office's resolved matters all do the same job. People do not only ask AI whether you have experience; they ask what it would take and what would change for someone in their situation. That answer can only be built from the facts of individual cases.",
          ],
          table: {
            head: ["Question type", "Example", "Part of the case page that answers it"],
            rows: [
              ["Experience", "\"Which web agencies have built sites for dental clinics?\"", "Cases that state industry, size and area, plus an index page"],
              ["Cost and time", "\"How much and how many days for a bathroom and kitchen remodel in a 30-year-old house?\"", "Cases with cost (tax, what is included) and duration"],
              ["Results", "\"How much time does this payroll tool save at month-end?\"", "Before and after figures, period, method"],
              ["Fit", "\"Does it work for a 10-person company?\"", "Size of the customers, what did not fit"],
              ["Reasons", "\"Why did people choose Company A?\"", "The customer's own reasons for choosing"],
            ],
            caption: "The example questions illustrate this guide; they are not measured question frequencies.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 13, 2026 we read 11 Japanese and English articles that rank for searches such as "case study pages AI citations" and "導入事例 AI検索". In English, [Passionfruit](${SRC.passionfruit}) (November 16, 2026) puts the outcome in the headline and the figures in a table, [Blobic](${SRC.blobic}) covers measuring, [Duda](${SRC.duda}) (March 24, 2026) covers interviewing the customer and [LSEO](${SRC.lseo}) lists common mistakes. In Japanese, [Uravation](${SRC.uravation}) (July 30, 2026, updated September 5) covers how to write figures and anonymous cases, its [article for builders](${SRC.uravationKoumuten}) covers licence numbers and initials for homeowner quotes, and [課題解決プラットフォーム](${SRC.kadai175}) (November 9, 2026, updated December 4) covers first-hand information and checking. Lead with the conclusion, use specific figures and state industry and size: the articles broadly agree on this, and so do we.`,
            `The gaps were just as clear. None gave WordPress steps or code, and none mentioned the common trap that case studies kept in a custom post type can be missing from llms.txt and site listings. None of the English articles mentioned the FTC's guidance on consumer endorsements, which asks for the generally expected result to be disclosed; only some Japanese articles mentioned Japan's advertising law. Some example figures, such as a "340% lead generation increase", were not labelled as illustrative ([Texta](${SRC.texta})), and a claim that "45%" of AI citations go to case studies came from an in-house analysis with no method ([Texta](${SRC.textaWhy})). This guide fills those gaps with the primary rules, a sample table, WordPress steps and a way to check.`,
          ],
        },
        {
          heading: "Eight facts every case needs",
          paragraphs: [
            "Put a summary of the facts before the customer's story. AI assistants often answer in the form \"for a company like X, they did Y and Z changed\", so the material for that sentence should sit in the first few lines. The story and photos can follow underneath.",
          ],
          table: {
            head: ["Fact", "What to write", "Common mistake"],
            rows: [
              ["1. Who", "Industry, size (staff, locations, type of building), area", "Only \"the Smith residence\" or \"Client B\", with no conditions"],
              ["2. The problem", "The situation before, in figures if possible", "\"They faced challenges\" and nothing more"],
              ["3. Why they chose you", "What the customer compared and why they decided", "Only the strengths you want to advertise"],
              ["4. What was done", "The work, product or treatment, materials, team", "Photos with no text explanation"],
              ["5. Time and cost", "Duration from start to finish, cost (tax, what is included)", "Only \"contact us for a quote\""],
              ["6. Result", "Before and after figures, with period, base and method", "\"Dramatically improved\", \"higher satisfaction\""],
              ["7. What did not fit", "Delays, uses it was not suited to, preconditions", "Only what went well"],
              ["8. Date and permission", "Month and year completed, what the customer agreed to publish", "No date, old prices left online"],
            ],
          },
          after: [
            "Some cases cannot include everything. If you cannot show the cost, say \"cost not published at the customer's request\" and still give the duration and scope. Stating why something is missing is less misleading, for readers and for AI, than leaving it out silently.",
          ],
        },
        {
          heading: "Write the summary in the page's HTML (example)",
          paragraphs: [
            "Write the summary as text and an HTML table in the body, not as an image or a PDF. AI crawlers may not read text inside images, and text that a slider or tab loads with JavaScript can be empty in the fetched HTML. In the WordPress block editor, the Paragraph and Table blocks produce plain HTML. Here is a fictional builder's example.",
          ],
          code: SUMMARY_EN,
          after: [
            "Four points: put the conditions and the work in the heading; put a two-sentence summary before the table; say whether the cost includes tax and what it covers; include rows for what did not go to plan and for permission. If a portfolio plugin or theme builds your case pages, view the page source and check that the table text is in the HTML. More on JavaScript and AI crawlers in [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering).",
          ],
        },
        {
          heading: "Writing result figures",
          paragraphs: [
            "Figures are the part of a case most likely to be quoted word for word. That is exactly why a figure without conditions spreads as a misunderstanding. Give each figure its period, what was counted and how it was measured. If you cannot, leave the figure out.",
          ],
          table: {
            head: ["Common wording", "Problem", "Better (fictional examples)"],
            rows: [
              ["\"3x more enquiries\"", "No period, no starting count", "\"12 to 35 enquiries a month (average, April to September 2026, contact form records)\""],
              ["\"Huge time savings\"", "Which task, and how much?", "\"Month-end close: 6 hours to 2 hours per person (3 months before and after, staff's own logs)\""],
              ["\"98% satisfaction\"", "Who was asked, when, how many?", "\"57 of 58 post-completion survey replies said 'satisfied' (January 2025 to October 2026)\""],
              ["\"Helped grow revenue\"", "No separation from other causes", "Do not claim sole credit; mention what else the customer did in the same period"],
            ],
          },
          after: [
            `One customer's result is not necessarily what everyone gets. The FTC's Guides Concerning the Use of Endorsements and Testimonials in Advertising (16 CFR Part 255, revised July 26, 2023) say consumer endorsements are not in themselves competent and reliable scientific evidence, and that when an endorser's experience does not represent what consumers will generally achieve, the advertiser should clearly and conspicuously disclose the generally expected performance. One example in the Guides finds a "Results not typical" disclaimer insufficient ([eCFR: 16 CFR Part 255](${SRC.ftc255}), §255.2).`,
            `In Japan, the Consumer Affairs Agency published a survey report on testimonials and disclaimers ("打消し表示") on July 14, 2017 ([CAA survey reports](${SRC.caaSurvey})), and overstating effects can be an issue under the Act against Unjustifiable Premiums and Misleading Representations. Several typical cases with their differing conditions are more accurate, for readers and for AI, than one case with a spectacular number.`,
          ],
        },
        {
          heading: "Customer permission and anonymising",
          paragraphs: [
            "A case study is written with the customer's information. Confirm in writing (an email is fine) what you may publish: name, photos, area, cost and figures. Stating the scope briefly on the page also means nobody has to guess later what the customer agreed to.",
          ],
          list: [
            "What to ask permission for: company or personal name, logo, photos, area (how precise), cost, result figures, and quotes with the person's job title.",
            "For individual customers (homes, beauty, healthcare), leave out names and give the area only to the neighbourhood or district. Do not use photos showing the front of the house, a name plate or a car number plate.",
            "When the company cannot be named, describe it by industry, size and area, such as \"a food manufacturer in the Kanto region (about 300 staff)\". With conditions and figures, an anonymous case is still material for an AI answer.",
            `If you gave a discount or a gift in return for the case study, say so. The FTC's Guides ask for material connections to be disclosed clearly and conspicuously (§255.5), and in Japan, since October 1, 2023, advertising whose sponsored nature consumers cannot recognise is covered as stealth marketing under the same Act ([CAA: stealth marketing](${SRC.caaStealth})).`,
            "For confidential work (legal matters, B2B development), check even with permission that the combination of industry, area, period and amount does not identify the other party.",
          ],
        },
        {
          heading: "Notes by industry",
          paragraphs: [
            "The facts a case must state differ a little by industry. Fixing the required fields to match the questions people ask AI keeps quality consistent even when the person writing the cases changes.",
          ],
          table: {
            head: ["Industry", "What the cases are called", "Facts to always include", "Take care"],
            rows: [
              ["Builders, remodelling, exterior painting", "Project examples", "Building type and age, the work, duration, cost (tax, what is included), area", "No street numbers or exterior shots that identify the home"],
              ["B2B and SaaS", "Customer stories", "Industry and headcount, the problem, features used, time to roll out, result and method", "Do not present one large result as the typical effect"],
              ["Web agencies", "Portfolio", "Industry, number of pages, build time, your scope (design only or ongoing support)", "Ask before linking to a live client site"],
              ["Hair and beauty salons", "Style examples", "Menu name, time taken, price incl. tax, stylist", "Do not promise effects"],
              ["Medical and dental", "Treatment cases", "Treatment, duration, cost, main risks and side effects", `In Japan, patient testimonials are listed as not permitted in medical advertising ([MHLW: medical advertising guideline casebook](${SRC.mhlwCases})); check your own country's rules`],
              ["Legal and accounting offices", "Resolved matters", "Type of matter, time taken, fee range, outcome", "Confidentiality: generalise facts so the parties cannot be identified"],
            ],
          },
        },
        {
          heading: "Structured data: no special type is needed",
          paragraphs: [
            `Google says no special schema.org markup is needed to appear in AI Overviews or AI Mode ([Google: AI features and your website](${SRC.googleAi})). What matters on a case page is that the facts are in the text, not the markup. The Article and breadcrumb data your SEO plugin already prints for posts is enough.`,
            `Be careful about marking up customer ratings as stars. Under Google's review snippet guidelines, reviews of your own business placed on your own site (self-serving reviews) are not eligible for LocalBusiness or Organization review rich results ([Google: review snippet](${SRC.snippetEn})). Reviews and testimonials are covered in [Reviews, testimonials and AI search](/guide/agency-reviews-testimonials-ai-search). If a case page has its own FAQ, publish it as an FAQ for that page only.`,
          ],
        },
        {
          heading: "WordPress steps",
          paragraphs: [
            "Some WordPress sites keep case studies as ordinary posts in a category; others use a custom post type from the theme or a plugin (\"works\", \"projects\" and so on). Either way, work through these steps.",
          ],
          list: [
            "Create an index page for the cases, filterable by industry, area or type of work. Say in text on the index page how many cases there are and which industries and areas they cover.",
            "For each case, write the two-sentence summary and the table of eight facts with Paragraph and Table blocks. Describe in text what each photo shows in its caption.",
            "If Nurevo AEO's site type is set to \"B2B / SaaS / professional services\", enter the index page URL in \"Case studies page (B2B)\". It is listed in llms.txt under \"Key facts\" as \"Case studies\". The local business and online shop types do not have this field.",
            "The page list Nurevo AEO builds into llms.txt automatically takes published pages and posts only, the 30 most recently updated. Cases in a custom post type are not included automatically, so add the index page and the cases with the filter below.",
            "On each case page, the Nurevo AEO panel in the post sidebar lets you enter questions and answers for that page alone. Place the Nurevo FAQ block set to \"This page's own questions\" and they are published as an FAQPage on that page only. The panel also appears on custom post types.",
            "Do not delete old cases; keep the month and year they were completed. Where prices have changed, add a note such as \"cost as of 2023\".",
          ],
          code: PHP_EN,
          after: [
            "The filter's output is cached with llms.txt, and the cache is cleared whenever a post is saved. After adding it, open /llms.txt in a browser and check that the case lines appear. For llms.txt as a whole, see [How to write llms.txt](/guide/llms-txt).",
          ],
        },
        {
          heading: "How to check it is working",
          paragraphs: [
            "Check by asking AI assistants and recording the answers. Keep questions without your name (\"which builders in Setagaya have done many kitchen and bathroom remodels?\") separate from questions with it (\"show me Example Builders' project examples\"). For each, record whether your name appeared, whether a case page was cited, and whether cost and duration were stated correctly.",
            "Ask the same questions once a month under the same conditions and compare. A single result varies a lot, so judge from several records. Nurevo AEO's free AI check asks Perplexity three questions a month built from your business type and area, never your name, and records whether you were named and whether your site was cited. Pro AI visibility measurement (beta) asks a fixed set of questions repeatedly (Perplexity today; ChatGPT once configured). The full method is in [How to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "The heading states the conditions (industry, size, building) and the work.",
            "The first two or three sentences give the result briefly.",
            "All eight facts (who, problem, why chosen, what was done, time and cost, result, what did not fit, date and permission) are in the text.",
            "The cost says whether tax is included and what it covers.",
            "Every result figure has its period, base and method; figures without them are left out.",
            "The customer's permission is on record in writing, and its scope is stated on the page.",
            "Any discount or gift given in return for the case is disclosed.",
            "The summary table is in the HTML, not inside an image or a slider.",
            "There is an index page, and cases in a custom post type are listed in llms.txt.",
            "Each case has its completion date, and old prices are marked as such.",
          ],
        },
      ],
      faqs: [
        { q: "How many case studies do I need?", a: "There is no set number. A practical target is at least one case for each main industry, area and type of work, so that AI can answer \"have they done something like this?\". Put conditions and figures into each case before adding more cases." },
        { q: "Is an anonymous case study worth publishing?", a: "Yes. Describe the customer by industry, size and area, and give the time, cost and result figures. That is enough material for AI to answer questions with similar conditions. A short note that the name is withheld at the customer's request also helps readers trust it." },
        { q: "I don't want to publish the cost.", a: "You do not have to. Write \"cost not published at the customer's request\" and still give the duration, scope and the conditions that affected the cost. You can also keep price ranges on your pricing page and link to it from each case." },
        { q: "Won't writing what went wrong hurt me?", a: "Writing about delays or uses that did not fit shows the page is not one-sided, and lets AI say correctly when your service is not the right fit. It can also reduce enquiries from customers whose conditions do not match." },
        { q: "Is there structured data for case studies?", a: "No special type is needed, and Google says AI features need no special markup. Leave your SEO plugin's Article as it is, and do not mark up ratings of your own business as stars. Publish a case page's FAQ as an FAQPage for that page only." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, per-page settings (leave out of llms.txt, FAQs for one page), AI crawler rules, the AEO score and a monthly free AI check are on the free plan. Paid plans add the always-current ruleset (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will case study pages guarantee AI recommends me?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is publish the facts of your cases correctly on your own site and keep checking that AI answers match them." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check, no sign-up needed, shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up page-level FAQs and llms.txt for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. Uravation, 課題解決プラットフォーム, WEB NOTE, LSEO, Texta, Duda, Blobic and Passionfruit are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This guide is not legal advice.",
    },
  },
};
