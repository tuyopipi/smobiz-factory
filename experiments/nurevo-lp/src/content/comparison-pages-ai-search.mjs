// Content page: comparison pages for AI search ("What's the difference
// between A and B?", "A vs B", "alternatives to X"). All-industry page. Angle:
// AI assistants answer comparison questions from whichever page states the
// differences clearly; a business that has no comparison page of its own is
// compared using other sites' (often stale) information. Covers two kinds of
// comparison: type comparisons a local business can own (e.g. hot desk vs
// fixed desk, plan A vs plan B) and comparisons with other companies, where
// Japan's 景品表示法 comparative-advertising rules apply. Separate from
// b2b-saas-ai-search (one section on comparison pages for SaaS buyers),
// aeo-tools-comparison (our own comparison of AEO tools), pricing-page-ai-search
// and faq-page-ai-search.
//
// Written 2026-12-01 20時 (JST). Nurevo AEO facts come from the plugin readme
// and docs (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2):
// all output rendered on the server (crawlers that never run JavaScript see
// it); per-page settings (leave out of llms.txt, stop Nurevo structured data,
// page's own Q&A published as FAQPage on that page only via the Nurevo FAQ
// block "This page's own questions" or [nurevo_faq source="post"]); filter
// webmcp_canary_llms_txt_lines (docs/developers.md); llms.txt cache cleared
// when a post is saved; monthly free check (three questions to Perplexity from
// business type and area, never the name); Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY /
// USD 99.
//
// Outside facts and where they were read (2026-12-01):
// - 消費者庁 比較広告 page: 「比較広告に関する景品表示法上の考え方」; all three
//   requirements must be met: (1) claims objectively substantiated, (2)
//   substantiated figures/facts quoted accurately and appropriately (when
//   citing a survey, show who surveyed, when, where and how), (3) fair method
//   of comparison (not over-emphasising a minor item, not comparing
//   non-equivalent items, not omitting a disadvantage tied to the advantage).
//   Examples on the page include "area's cheapest" with no price survey and
//   "No.1" on a non-comparable metric. No dates shown on the page.
// - 消費者庁 guideline index: ステマ guideline (「一般消費者が事業者の表示である
//   ことを判別することが困難である表示」の運用基準); the 告示 took effect
//   2023-10-01.
// - Google: no special schema.org markup needed for AI features.
// - Ahrefs JA blog (2025-11-27, upd 2026-02-23): study of ~60,000 sites, LLM
//   referrals under 1% of total traffic.
// - Something Inc. (2026-06-24) headline "32.5% of AI citations" with no
//   source or method in the text; Texta (2026-03-18) "3.2x" from its own
//   analysis, no method or date.
// - EU: Directive 2006/114/EC on misleading and comparative advertising.
// Top articles read 2026-12-01: Uravation BtoB SaaS LLMO (2026-07-18, upd
// 09-05), Ahrefs JA LLM citations (2025-11-27, upd 2026-02-23), ITトレンド
// LLMO services 22 (upd 2026-11-20); Single Grain (no date), MADX (2026-09-02,
// upd 10-07), Duda (2026-03-18), Something Inc. (2026-06-24), Discovered Labs
// (2025-12-18, upd 2026-07-28), Digital Elevator (2026-05-01, upd 09-17),
// Texta (2026-03-18). funnel-ai.jp redirected to another host, not read.
// Not verified, so not stated: FTC comparative advertising policy details;
// share of AI citations that go to comparison pages; buyer survey figures
// quoted second-hand (G2 via MADX, TrustRadius via Duda).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  caaCompare: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/comparative_advertising/",
  caaGuidelines: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/guideline/",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  ahrefsJa: "https://ahrefs.com/ja/blog/llm-citations/",
  uravation: "https://uravation.com/llmo/btob-saas-llmo-taisaku/",
  itTrend: "https://it-trend.jp/llm-optimization-services/article/1157-6341",
  singleGrain: "https://www.singlegrain.com/search-everywhere-optimization/how-to-optimize-comparison-pages-for-ai-recommendation-engines/",
  madx: "https://www.madx.digital/learn/alternatives-comparison-pages-ai-search",
  duda: "https://blog.duda.co/how-to-write-comparison-pages-that-ai-engines-cite",
  something: "https://somethinginc.com/blog/comparison-pages-win-citations/",
  discovered: "https://discoveredlabs.com/blog/7-elements-of-comparison-pages-that-dominate-ai-results/",
  elevator: "https://thedigitalelevator.com/blog/aeo-comparison-pages",
  texta: "https://www.texta.ai/blog/comparison-content-why-ai-loves-it",
  euDirective: "https://eur-lex.europa.eu/eli/dir/2006/114/oj",
};

const TABLE_JA = `<h2>フリー席と固定席の違い</h2>
<p>短く言うと、週に3日以上来て荷物を置いておきたい人は固定席、
週1〜2日の人や場所を変えたい人はフリー席が向いています。</p>
<table>
  <caption>料金は税込。2026年12月1日時点（例ワークス 渋谷）</caption>
  <thead>
    <tr><th>比べる点</th><th>フリー席</th><th>固定席</th></tr>
  </thead>
  <tbody>
    <tr><th>月額</th><td>16,500円</td><td>27,500円</td></tr>
    <tr><th>席</th><td>空いている席を毎回選ぶ</td><td>自分専用（鍵付きの引き出しあり）</td></tr>
    <tr><th>法人登記</th><td>できない</td><td>できる（追加料金なし）</td></tr>
    <tr><th>向かない人</th><td>大きなモニターを置きたい人</td><td>月に数回しか来ない人</td></tr>
  </tbody>
</table>`;

const TABLE_EN = `<h2>Hot desk or fixed desk: what is the difference?</h2>
<p>In short: if you come three or more days a week and want to leave
your things, choose a fixed desk. If you come once or twice a week,
or like to move around, a hot desk suits you better.</p>
<table>
  <caption>Prices include tax. As of December 1, 2026 (Example Works Central)</caption>
  <thead>
    <tr><th>Point</th><th>Hot desk</th><th>Fixed desk</th></tr>
  </thead>
  <tbody>
    <tr><th>Monthly fee</th><td>16,500 JPY</td><td>27,500 JPY</td></tr>
    <tr><th>Desk</th><td>Any free desk, chosen each visit</td><td>Your own, with a locking drawer</td></tr>
    <tr><th>Company registration</th><td>Not available</td><td>Available (no extra fee)</td></tr>
    <tr><th>Not suited to</th><td>People who want a large monitor on the desk</td><td>People who come only a few times a month</td></tr>
  </tbody>
</table>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 比較・違いの説明';
    $lines[] = '';
    $lines[] = '- [フリー席と固定席の違い](https://example.jp/compare/desk-plans/)';
    $lines[] = '- [当社とA社の違い（2026年12月時点）](https://example.jp/compare/a-company/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Comparisons';
    $lines[] = '';
    $lines[] = '- [Hot desk vs fixed desk](https://example.com/compare/desk-plans/)';
    $lines[] = '- [Us vs Company A (as of December 2026)](https://example.com/compare/company-a/)';
    return $lines;
});`;

export default {
  slug: "comparison-pages-ai-search",
  targetQueries: [
    "comparison pages AI search",
    "X vs Y page AI citations",
    "alternatives page ChatGPT",
    "比較ページ AI検索対策",
    "比較記事 LLMO 引用",
    "比較広告 景品表示法 AI検索",
  ],
  related: ["b2b-saas-ai-search", "aeo-tools-comparison", "pricing-page-ai-search", "faq-page-ai-search", "llms-txt", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "比較ページのAI検索対策：「AとBの違いは？」に答える書き方とルール | Nurevo",
      description: "AIに「AとBの違いは？」と聞かれたとき、自社サイトの比較ページで答えてもらうための書き方。冒頭の答え、条件別の向き不向き、HTMLの比較表、景品表示法の比較広告の3要件、WordPressの手順と確かめ方。",
      h1: "比較ページのAI検索対策：「AとBの違いは？」に答えるページの書き方と、比較広告のルール",
      lead: "AIに「AとBの違いは？」「どっちがいい？」と聞かれたとき、AIは違いがはっきり書かれたページを読んで答えます。自社サイトに比較のページがなければ、他社や比較サイトの、古いかもしれない情報で比べられます。比較ページは、冒頭の2〜3文で「どんな人にどちらが向くか」を答え、比べる点を本文のHTMLの表に並べ、時点と出典を書き、自社が向かない条件も書くのが基本です。他社と比べるときは、景品表示法の比較広告のルール（客観的な実証・正確な引用・公正な比べ方）を守ります。",
      intro: [
        "作成日：2026年12月1日（JST）。比較広告のルールは、本文にリンクした消費者庁のページで確認したものです。この記事は法的な助言ではありません。個別の表示が問題ないかは、専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが比べるための事実を自社サイトから正しく読める状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "「違いは？」の質問には2種類ある",
          paragraphs: [
            "比較の質問は、BtoBのソフトウェアだけのものではありません。お店や事務所にも「種類の違い」の質問がたくさん来ます。「フリー席と固定席の違いは？」「カットだけとカットカラーで時間はどれくらい違う？」「月額プランと回数券、どっちが得？」のような質問は、他社の名前が出てこないので、自社がいちばん詳しく正確に答えられる比較です。もう1つが、他社や他の製品と比べる質問です。こちらは書き方のルールが加わります。",
          ],
          table: {
            head: ["質問の型", "質問の例", "答えるページ", "書くときの注意"],
            rows: [
              ["種類・プランの違い", "「フリー席と固定席の違いは？」「通常コースと短期集中コースはどう違う？」", "自社のプラン・コースの比較ページ", "料金・時間・含まれるもの・向く人を同じ項目で並べる"],
              ["どっちが向くか", "「週2回しか行かないならどっちがいい？」", "比較ページの冒頭の答えと、条件別の表", "「〇〇な人は△△」と条件で書く。どちらかだけを勧めない"],
              ["他社との違い", "「A社とB社の違いは？」「〇〇の代わりになるサービスは？」", "自社と他社の比較ページ、乗り換えの案内", "景品表示法の比較広告のルールを守る（後の節）"],
              ["ランキング", "「〇〇でおすすめは？比べて」", "選び方の条件を書いたページ", "自社を1位にした表は信用されにくい。選ぶ条件を先に書く"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月1日に、「比較ページ AI検索」「比較記事 LLMO」「comparison pages AI citations」「alternatives page AI search」などで上位に出る日本語と英語の記事を10本読みました。英語の記事（[Discovered Labs](${SRC.discovered})、[MADX](${SRC.madx})、[Duda](${SRC.duda})、[Single Grain](${SRC.singleGrain})、[Digital Elevator](${SRC.elevator})など）は、冒頭で答える、表で比べる、自社の弱みも書く、更新日を書く、という点でほぼ共通しており、この記事もそれに同意します。日本語では、[Uravation](${SRC.uravation})（2026年7月18日、9月5日更新）が、BtoB SaaSの比較ページを「自社ランキングではなく選定条件で作る」と整理しています。`,
            `一方で、どの記事も比較広告の法律のルールをほとんど扱っていません。WordPressでの手順はなく、構造化データのコードがあっても、他社の製品に評価の点数を付ける例（[Discovered Labs](${SRC.discovered})）や、点数が仮の値の例（[Texta](${SRC.texta})）でした。お店や事務所の「種類の違い」のページを扱った記事もありませんでした。また、「比較コンテンツはAIの引用の32.5%を占める」（[Something Inc.](${SRC.something})、本文に根拠の説明なし）、「宣伝のページより3.2倍引用される」（[Texta](${SRC.texta})、自社の分析で方法と時期の記載なし）のような、確かめられない数字がよく使われています。この記事は、ルールの一次情報、表のHTMLの例、WordPressの手順、確かめ方で、これらを埋めます。`,
          ],
        },
        {
          heading: "比較ページの型：AIが答えに使いやすい6つの部品",
          paragraphs: [
            "比較ページは、勝ち負けを見せるページではなく、読む人が自分に合うほうを選べるページにします。AIも、その形のほうが答えに使いやすくなります。AIは「Aは〇〇な人向け、Bは△△な人向け」という形で答えることが多いので、その文がページの中にそのまま書かれているのが理想です。",
          ],
          table: {
            head: ["部品", "書くこと", "よくある失敗"],
            rows: [
              ["冒頭の答え（2〜3文）", "「短く言うと、〇〇な人はA、△△な人はB」", "前置きが長く、答えがページの下にある"],
              ["比べる点の表", "料金（税込）・時間・含まれるもの・条件を、両方同じ項目で", "自社に有利な項目だけを並べる"],
              ["条件別の向き不向き", "「週3日以上ならA」「登記が必要ならB」", "「どちらもおすすめ」で終わる"],
              ["向かない人", "自社のプランや製品が向かない条件", "書かないので、偏ったページに見える"],
              ["時点と出典", "「2026年12月1日時点」、他社の情報の出典リンク", "日付がなく、古い料金が残る"],
              ["よくある質問", "「途中で変えられる？」「乗り換えの手順は？」", "質問が本文とずれている"],
            ],
          },
          after: [
            "見出しは「AとBの違い」「AとBはどちらが向いているか」のように、質問の言葉に近くします。1つのページで比べるのは2〜3個までにして、比べる点が多いときは表を分けます。",
          ],
        },
        {
          heading: "比較表は本文のHTMLで書く（例）",
          paragraphs: [
            "比較表は、画像やPDFではなく、本文のHTMLの表で書きます。AIのクローラーは画像の中の文字を読まないことがあり、JavaScriptで後から表示する表も、HTMLを取得しただけでは中身が空のことがあります。WordPressのブロックエディターなら、「テーブル」ブロックで作れば、そのままHTMLの表になります。下は、架空のコワーキングスペースの例です。",
          ],
          code: TABLE_JA,
          after: [
            "ポイントは3つです。表の前に結論の文を置くこと。表の見出し（caption）に「税込」と時点を書くこと。「向かない人」の行を入れること。表のデザインで比較プラグインを使う場合は、ページのソースを表示して、表の文字がHTMLに入っているかを確かめてください。JavaScriptとAIのクローラーの関係は[AIクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering/)にまとめています。",
          ],
        },
        {
          heading: "他社と比べるときの景品表示法のルール",
          paragraphs: [
            "他社の名前を出して比べるページは、景品表示法の「比較広告」にあたることがあります。消費者庁は「比較広告に関する景品表示法上の考え方」で、比較広告が不当表示にならないためには、次の3つをすべて満たす必要があるとしています。",
          ],
          table: {
            head: ["要件", "消費者庁の説明の要点", "比較ページでの具体的な書き方"],
            rows: [
              ["① 主張が客観的に実証されている", "比べて言う内容は、客観的に実証されていること。第三者の調査は客観的なものとして扱われる", "「A社より速い」と書くなら、測った条件と結果を残す。実証できないことは書かない"],
              ["② 数値や事実を正確・適正に引用する", "実証された数値や事実を正確に引用する。調査を引用するときは、調査した機関・時期・場所・方法を示す", "他社の料金・機能は公式ページの出典リンクと確認した日付を添える"],
              ["③ 比べ方が公正", "全体への影響が小さい一部の項目を強調しすぎない、同等でないものと比べない、有利な点と切り離せない不利な点を省かない", "同じ条件（同じ人数・期間・プラン）で比べ、自社が不利な項目も残す"],
            ],
            caption: `出典：消費者庁「比較広告」のページ。同じページは、価格調査をしないまま「地域でいちばん安い」と表示した例や、比べられない指標で「No.1」と表示した例を挙げています。`,
          },
          after: [
            `出典：[消費者庁：比較広告（比較広告に関する景品表示法上の考え方）](${SRC.caaCompare})`,
            `ほかに気をつけたいのは、比較サイトや紹介記事への依頼です。自社がお金を払って書いてもらった比較記事は、広告であることがわからない書き方だと、いわゆるステルスマーケティングの規制（2023年10月1日から景品表示法の不当表示の対象）にかかることがあります。運用基準は[消費者庁の景品表示法のガイドライン一覧](${SRC.caaGuidelines})で確認できます。`,
            `日本以外で販売している場合は、その国のルールも確認します。たとえばEUには、誤認を招く広告と比較広告についての指令（[Directive 2006/114/EC](${SRC.euDirective})）があります。AIの答えは国をまたいで読まれますが、表示のルールは販売する国ごとに違います。`,
          ],
        },
        {
          heading: "比較の数字の扱い：書かないほうがいいもの",
          paragraphs: [
            "AI検索対策の記事では、比較ページの効果を数字で言い切るものが目立ちますが、調べた方法が書かれていないものが多くあります。自社の比較ページにも、同じことが言えます。出典を示せない数字は、AIに引用されると誤りが広がるだけなので、書きません。",
          ],
          table: {
            head: ["よく見る書き方", "問題", "代わりの書き方"],
            rows: [
              ["「業界No.1」「満足度98%」", "何を、いつ、誰が、どう調べたかがない", "調査の機関・時期・対象・方法を書く。書けないなら使わない"],
              ["「A社より30%安い」", "どのプラン同士の比較か、税込か税抜か、いつの料金かがない", "「2026年12月1日時点、5名・年払いの税込料金で比較」と条件を書く"],
              ["「比較ページはAI引用の〇%」", "根拠の説明がない数字の受け売り", "効果は自社で測る（後の節）"],
              ["他社の弱点だけを並べた表", "比べ方が公正でない。読む人にもAIにも偏りが見える", "両方の強みと向かない人を同じ項目で書く"],
            ],
          },
          after: [
            `期待値の目安として、Ahrefsは約6万サイトを調べ、AIからの訪問は全体のアクセスの1%未満だったと書いています（[Ahrefs：LLM引用を増やす方法](${SRC.ahrefsJa})、2025年11月27日）。比較ページは訪問数を急に増やすものではなく、比べられたときに正しい事実で答えてもらうためのものと考えるのが現実的です。`,
          ],
        },
        {
          heading: "構造化データ：比較のための特別な型はいらない",
          paragraphs: [
            `Googleは、AI OverviewsやAI Modeに出るために特別なschema.orgのマークアップは必要ないとしています。[Google：AI 機能とウェブサイト](${SRC.googleAiJa}) 比較ページで大切なのは本文の表と文章で、構造化データは補助です。`,
          ],
          list: [
            "自社の事業者の情報（LocalBusinessやOrganization）、プランや料金（Service・Offer）は、ふだんどおり出しておきます。比較ページの表の数字と同じにします。",
            "他社の製品をProductとして書いたり、他社の評価の点数（aggregateRating）を自社のページの構造化データに入れたりしません。自社が集めた評価ではなく、内容も自社が保証できないからです。",
            "比較ページのよくある質問は、そのページだけのFAQとして出します（下のWordPressの手順）。サイト全体のFAQに混ぜると、関係のないページにも比較の質問が出てしまいます。",
          ],
        },
        {
          heading: "WordPressで比較ページを作る手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。Nurevo AEOの出力はすべてサーバー側で作られるので、JavaScriptを実行しないクローラーにも見えます。`,
            "固定ページで比較ページを作ります。URLは /compare/desk-plans/ のように内容がわかるものにし、見出しは「AとBの違い」にします。",
            "冒頭の段落に結論の2〜3文を書き、その下に「テーブル」ブロックで比較表を作ります。表の見出しに税込と時点を書き、「向かない人」の行を入れます。",
            "他社と比べる場合は、他社の情報ごとに公式ページへのリンクと確認した日付を書きます。社内で、比べた条件と確認の記録を残しておきます。",
            "サイドバーの「Nurevo AEO」パネルで、そのページだけのよくある質問を入力し、Nurevo FAQブロックを「このページの質問」にして置きます（ショートコードなら [nurevo_faq source=\"post\"]）。このページのFAQPageとして、このページだけに出ます。",
            "比較ページは固定ページなので、Nurevo AEOの/llms.txtにも載ります。比較のページをまとめて目立たせたいときは、下のコードで「比較・違いの説明」の見出しを足します。/llms.txtはページを保存したときに作り直されます。",
            "終わったプランや、もう比べる意味のない古い比較ページは、非公開にするか、ページの設定で「llms.txtから外す」を選びます。古い比較が残っていると、AIが古い料金で答えることがあります。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金ページの書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、よくある質問のページは[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "更新の決まりを作る：比較ページは古くなるのが早い",
          paragraphs: [
            "比較ページは、自社か相手のどちらかが料金や内容を変えた時点で古くなります。古い比較は、読む人にとって誤りであるだけでなく、他社と比べている場合は「正確な引用」の要件からも外れていきます。次のような決まりを作っておくと、続けやすくなります。",
          ],
          list: [
            "自社の料金・プランを変えた日に、料金ページと同じ日に比較ページも直す。",
            "他社と比べているページは、3か月に1回など日を決めて、他社の公式ページを確認し、確認した日付を更新する。",
            "確認できない項目が出てきたら、推測で埋めずに「公開情報なし」と書くか、その行を外す。",
            "比較ページの一覧（URL・比べている相手・最後に確認した日）を1枚の表で持つ。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "冒頭の2〜3文で「どんな人にどちらが向くか」を答えている。",
            "比較表が画像やPDFではなく、本文のHTMLの表になっている。",
            "両方を同じ項目・同じ条件（人数・期間・税込）で比べている。",
            "自社が向かない人・条件を書いている。",
            "時点（「〇年〇月〇日時点」）と、他社の情報の出典リンクがある。",
            "「No.1」「最安」などは、調査の機関・時期・対象・方法を示せるものだけを書いている。",
            "お金を払って書いてもらった外部の比較記事は、広告であることがわかる。",
            "構造化データに他社の製品や他社の評価を入れていない。",
            "そのページだけのよくある質問を置き、llms.txtに比較ページが載っている。",
            "次に確認する日を決め、比較ページの一覧に書いた。",
          ],
        },
        {
          heading: "AIの答えで確かめる",
          paragraphs: [
            "公開したら、読む人が聞きそうな比較の質問をAIに投げます。「フリー席と固定席の違いは？（スペースの名前）」のように自社の名前を入れた質問では、答えの料金や条件が比較ページと合っているか、出典に比較ページが挙がっているかを記録します。他社と比べたページなら、「A社と（自社名）の違いは？」と聞き、古い料金や、他社が書いた不正確な比較で答えられていないかを見ます。違っていたら、その情報が書かれているページ（自社の古いページ、比較サイトなど）を探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社やお店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "比較ページは、どんな会社に必要ですか？", a: "「AとBの違いは？」と聞かれる会社すべてです。他社と比べるページだけでなく、自社のプランやコースの違い（フリー席と固定席、通常コースと短期コースなど）を説明するページも比較ページです。こちらは他社の名前を出さないので、法律の注意も少なく、自社がいちばん正確に書けます。" },
        { q: "他社の名前を出して比べても大丈夫ですか？", a: "比べること自体は禁止されていません。ただし景品表示法の比較広告のルールとして、主張が客観的に実証されていること、数値や事実を正確・適正に引用すること、比べ方が公正であることの3つをすべて満たす必要があります（消費者庁）。個別の表示は専門家に確認してください。" },
        { q: "自社の弱みを書くと不利になりませんか？", a: "向かない人や条件を書くと、比較ページが偏っていないことが伝わります。比べ方の公正さ（有利な点と切り離せない不利な点を省かない）という比較広告の要件にも合います。向かない人が書かれていれば、AIも「〇〇な人には向かない」と正しく答えられます。" },
        { q: "比較表は画像でもいいですか？", a: "本文のHTMLの表をおすすめします。AIのクローラーは画像の中の文字を読まないことがあり、JavaScriptで後から表示する表は、HTMLを取得しただけでは中身が空のことがあります。WordPressならテーブルブロックで作れば、そのままHTMLの表になります。" },
        { q: "比較ページ用の構造化データはありますか？", a: "比較のための特別な型は必要ありません。Googleも、AI機能のための特別なマークアップは不要としています。自社の事業者・サービス・料金の構造化データをふだんどおり出し、比較ページのよくある質問はそのページだけのFAQとして出します。他社の製品や評価は構造化データに入れません。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定（llms.txtから外す、そのページだけのFAQ）、AIクローラ設定、AEOスコア、月1回の無料のAIチェックは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "比較ページを作れば、AIの比較の答えに必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、比べるための正しい事実を自社サイトに書き、AIの答えが合っているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOで比較ページのFAQやllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、Ahrefs、Uravation、ITトレンド、Single Grain、MADX、Duda、Something Inc.、Discovered Labs、Digital Elevator、Textaは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "Comparison Pages for AI Search: Answer \"A or B?\" Well | Nurevo",
      description: "Write comparison pages AI can use for \"A or B?\" questions: answer first, an HTML table, who each option is not for, fair-comparison rules and WordPress steps.",
      h1: "Comparison pages for AI search: how to answer \"what's the difference between A and B?\" and the rules for comparing",
      lead: "When someone asks an AI assistant \"what's the difference between A and B?\" or \"which one should I choose?\", it answers from pages that state the differences clearly. If your own site has no comparison page, you get compared using other sites' information, which may be out of date. A good comparison page answers in its first two or three sentences who each option suits, lays out the points of comparison in an HTML table in the body, states the date and sources, and says when your own offer is not the right fit. When you compare yourself with other companies, follow the comparative advertising rules: substantiated claims, accurate quoting and a fair method.",
      intro: [
        "Written December 1, 2026 (JST). The comparative advertising rules are taken from the official pages linked in the text (Japan's Consumer Affairs Agency, and the EU directive). This guide is not legal advice; check individual claims with a professional in the country where you sell.",
        "AI answers change from day to day and with how a question is asked. The steps here make it possible for AI to read the facts it needs to compare from your own site; they do not guarantee that you will appear in an AI answer or rank higher.",
      ],
      sections: [
        {
          heading: "There are two kinds of \"what's the difference?\" question",
          paragraphs: [
            "Comparison questions are not only for B2B software. Shops, clinics and studios get plenty of questions about the difference between their own options: \"hot desk or fixed desk?\", \"how much longer is a cut and colour than a cut?\", \"monthly plan or a pack of ten visits — which is cheaper?\". No other company is named, so you are the best-placed source to answer them. The second kind compares you with other companies or products. That kind adds rules on how you may compare.",
          ],
          table: {
            head: ["Question type", "Example", "Page that answers it", "What to watch"],
            rows: [
              ["Difference between your own plans", "\"Hot desk or fixed desk?\" \"Standard course or intensive course?\"", "A comparison page for your own plans or courses", "Same points for both: price, time, what is included, who it suits"],
              ["Which suits me", "\"If I only come twice a week, which is better?\"", "The opening answer and a by-condition table", "Write \"if X, choose A\". Do not push only one option"],
              ["You versus others", "\"Company A or Company B?\" \"What are the alternatives to X?\"", "A you-versus-them page, a switching guide", "Comparative advertising rules apply (see below)"],
              ["Rankings", "\"What's the best X? Compare them\"", "A page that sets out how to choose", "A table that ranks you first is hard to trust. Lead with the criteria"],
            ],
            caption: "The example questions illustrate the types. We did not measure how often each is asked.",
          },
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 1, 2026 we read ten top results in English and Japanese for searches such as "comparison pages AI citations", "alternatives page AI search" and their Japanese equivalents. The English guides ([Discovered Labs](${SRC.discovered}), [MADX](${SRC.madx}), [Duda](${SRC.duda}), [Single Grain](${SRC.singleGrain}), [Digital Elevator](${SRC.elevator}) and others) broadly agree: answer first, compare in a table, admit your weaknesses, show an update date. We agree with all of that. In Japanese, [Uravation](${SRC.uravation}) (July 18, 2026, updated September 5) makes the point that a B2B SaaS comparison page should be built on selection criteria, not on a ranking of yourself.`,
            `What none of them covers in any depth is the law on comparative advertising. None has WordPress steps. Where structured data code appears, one example puts a rating score on a competitor's product ([Discovered Labs](${SRC.discovered})) and another uses placeholder ratings ([Texta](${SRC.texta})). None deals with the \"difference between our own options\" page that local businesses can own. And figures that cannot be checked travel widely: \"comparison pages win 32.5% of AI citations\" ([Something Inc.](${SRC.something}), with no source or method in the text), or \"cited 3.2x more than promotional content\" ([Texta](${SRC.texta}), from its own analysis, with no method or date). This guide fills those gaps with the primary rules, an HTML table example, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "The shape of a comparison page: six parts AI can use",
          paragraphs: [
            "A comparison page is not a scoreboard. It is a page that lets the reader choose what fits them, and that shape is also the easiest for AI to use. AI assistants often answer in the form \"A suits people who…, B suits people who…\", so the ideal is for that sentence to appear on your page as written.",
          ],
          table: {
            head: ["Part", "What to write", "Common mistake"],
            rows: [
              ["Opening answer (2–3 sentences)", "\"In short: if you…, choose A; if you…, choose B\"", "A long preamble, with the answer far down the page"],
              ["Comparison table", "Price (with tax where consumers buy), time, what is included, conditions — the same rows for both", "Listing only the points where you win"],
              ["By-condition guidance", "\"Three days a week or more: A\", \"Need a registered address: B\"", "Ending with \"both are great\""],
              ["Who it is not for", "Conditions under which your option is the wrong choice", "Leaving it out, so the page reads as one-sided"],
              ["Date and sources", "\"As of December 1, 2026\" and a source link for each fact about another company", "No date, so old prices linger"],
              ["FAQs", "\"Can I switch later?\" \"How do I move over?\"", "Questions that do not match the body"],
            ],
          },
          after: [
            "Word headings close to the question: \"A vs B: what's the difference\", \"A or B: which suits you\". Compare two or three things per page at most, and split the table when there are many points.",
          ],
        },
        {
          heading: "Put the table in the page's HTML (example)",
          paragraphs: [
            "Write the comparison table as an HTML table in the body, not as an image or a PDF. AI crawlers may not read text inside images, and a table drawn later by JavaScript can be empty in the HTML a crawler fetches. In the WordPress block editor, the Table block produces an HTML table. Below is an example for a fictional coworking space.",
          ],
          code: TABLE_EN,
          after: [
            "Three things matter: a conclusion sentence before the table, the tax basis and date in the caption, and a \"not suited to\" row. If you use a comparison-table plugin for the design, view the page source and check that the table's text is in the HTML. How AI crawlers deal with JavaScript is covered in [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering/).",
          ],
        },
        {
          heading: "Rules for comparing yourself with other companies",
          paragraphs: [
            "A page that names another company and compares you with it can count as comparative advertising. In Japan, the Consumer Affairs Agency's guideline on comparative advertising under the Act against Unjustifiable Premiums and Misleading Representations says a comparison must meet all three of the following conditions to avoid being a misleading representation. They make a sound checklist wherever you sell.",
          ],
          table: {
            head: ["Condition", "What the agency says, in short", "What it means on a comparison page"],
            rows: [
              ["1. Claims are objectively substantiated", "What you claim by comparison must be objectively proven; third-party testing counts as objective", "If you write \"faster than Company A\", keep the test conditions and results. Do not claim what you cannot prove"],
              ["2. Figures and facts are quoted accurately and appropriately", "Quote proven figures accurately; when citing a survey, show who ran it, when, where and how", "Give each fact about another company a link to its official page and the date you checked it"],
              ["3. The comparison method is fair", "Do not over-stress a minor point, compare with something not equivalent, or omit a disadvantage tied to the advantage you claim", "Compare like with like (same users, term, tax basis) and keep the rows where you lose"],
            ],
            caption: `Source: Consumer Affairs Agency page on comparative advertising (Japanese). The agency's examples include a shop calling itself the cheapest in the area without any price survey, and a "No.1" claim based on a measure that cannot be compared.`,
          },
          after: [
            `Source: [Consumer Affairs Agency: comparative advertising](${SRC.caaCompare}) (Japanese).`,
            `Paid placements need care too. In Japan, a comparison article you paid another site to write, presented so readers cannot tell it is an advertisement, can fall under the stealth marketing rule that has applied under the same Act since October 1, 2023. The operating standards are listed on the [agency's guideline page](${SRC.caaGuidelines}) (Japanese).`,
            `If you sell outside Japan, check the local rules as well. In the EU, for example, comparative advertising is governed by [Directive 2006/114/EC](${SRC.euDirective}) on misleading and comparative advertising. AI answers are read across borders, but advertising rules apply country by country.`,
          ],
        },
        {
          heading: "Numbers: what not to put on a comparison page",
          paragraphs: [
            "Many AEO articles state the effect of comparison pages as a hard number without saying how it was measured. The same discipline applies to your own page: a figure you cannot source only spreads an error further once AI quotes it.",
          ],
          table: {
            head: ["Common wording", "Problem", "Write instead"],
            rows: [
              ["\"No.1 in the industry\", \"98% satisfied\"", "No what, when, who or how", "State who surveyed, when, whom and how — or do not use it"],
              ["\"30% cheaper than Company A\"", "Which plans, with or without tax, as of when?", "\"As of December 1, 2026, annual price for 5 users, tax included\""],
              ["\"Comparison pages get X% of AI citations\"", "A number repeated without its basis", "Measure the effect on your own site (see below)"],
              ["A table of the rival's weak points only", "Not a fair comparison; readers and AI both see the bias", "Show both sides' strengths and who each is not for, in the same rows"],
            ],
          },
          after: [
            `For a sense of scale: Ahrefs reports that across a study of about 60,000 sites, visits from AI assistants were under 1% of total traffic ([Ahrefs, LLM citations](${SRC.ahrefsJa}), Japanese edition, November 27, 2025). A comparison page is less a way to multiply visits than a way to make sure that, when you are compared, the answer uses correct facts.`,
          ],
        },
        {
          heading: "Structured data: no special type for comparisons",
          paragraphs: [
            `Google says no special schema.org markup is needed to appear in AI Overviews or AI Mode ([Google: AI features and your website](${SRC.googleAi})). On a comparison page, the body text and table do the work; structured data is a helper.`,
          ],
          list: [
            "Keep publishing your own business details (LocalBusiness or Organization) and your plans and prices (Service, Offer) as usual, with the same numbers as the comparison table.",
            "Do not describe another company's product as a Product, or put another company's rating (aggregateRating) into your page's structured data. You did not collect those ratings and cannot vouch for them.",
            "Publish the comparison page's FAQs as FAQs for that page only (see the WordPress steps). Mixed into the site-wide FAQ, comparison questions would appear on unrelated pages.",
          ],
        },
        {
          heading: "Building a comparison page in WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (from 0.9.1) without duplicate structured data. Everything Nurevo AEO outputs is rendered on the server, so crawlers that never run JavaScript still see it.`,
            "Create the comparison as a page, with a descriptive URL such as /compare/desk-plans/ and a heading like \"A vs B: what's the difference\".",
            "Put the two-to-three-sentence conclusion in the first paragraph, then build the comparison with the Table block. State the tax basis and date in the caption and include a \"not suited to\" row.",
            "When you compare with another company, give each fact about it a link to its official page and the date you checked. Keep an internal record of the conditions you compared under.",
            "In the Nurevo AEO panel in the editor sidebar, enter questions and answers for this page alone, and place the Nurevo FAQ block set to \"This page's own questions\" (or the [nurevo_faq source=\"post\"] shortcode). They are published as FAQPage on this page only.",
            "As a page, the comparison is listed in Nurevo AEO's /llms.txt. To group your comparison pages under their own heading, use the code below. /llms.txt is rebuilt when a page is saved.",
            "Unpublish comparison pages for plans you no longer sell, or choose \"leave out of llms.txt\" in the page settings. Stale comparisons can lead AI to answer with old prices.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not built on WordPress. Enter a URL in the [free check](/check), no sign-up needed, to see the state of structured data, llms.txt and AI crawler access. For prices and FAQs, see [pricing pages for AI search](/guide/pricing-page-ai-search/) and [FAQ pages for AI search](/guide/faq-page-ai-search/).",
          ],
        },
        {
          heading: "Set an update rule: comparison pages go stale fast",
          paragraphs: [
            "A comparison page is out of date as soon as either side changes its prices or features. A stale comparison misleads readers, and when another company is involved it also drifts away from the accurate-quoting condition. A few fixed rules keep it manageable:",
          ],
          list: [
            "When you change your own prices or plans, update the comparison page on the same day as the prices page.",
            "For pages that compare you with others, check the other company's official pages on a fixed schedule (for example every three months) and update the \"as of\" date.",
            "If a point can no longer be confirmed, write \"not publicly stated\" or remove the row rather than guessing.",
            "Keep one list of comparison pages: URL, who is compared, and the date last checked.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "The first two or three sentences say who each option suits.",
            "The comparison table is an HTML table in the body, not an image or a PDF.",
            "Both sides are compared on the same points under the same conditions (users, term, tax basis).",
            "The page says who your own option is not for.",
            "There is an \"as of\" date and a source link for each fact about another company.",
            "\"No.1\" or \"cheapest\" claims appear only where you can show who surveyed, when, whom and how.",
            "Any paid comparison article on another site is clearly marked as advertising.",
            "No other company's product or rating is in your structured data.",
            "The page has its own FAQs, and the comparison page is listed in llms.txt.",
            "The next check date is set and recorded in your list of comparison pages.",
          ],
        },
        {
          heading: "Check the AI answers",
          paragraphs: [
            "Once published, ask AI assistants the comparison questions your readers would ask. With your name in the question (\"hot desk or fixed desk at Example Works?\"), record whether the prices and conditions in the answer match your page, and whether your comparison page is cited. For a you-versus-them page, ask \"Company A or [your name]: what's the difference?\" and look for old prices or someone else's inaccurate comparison. If an answer is wrong, find the page that says it (an old page of yours, a review site) and fix it.",
            "AI answers vary from run to run, so repeat the same questions at intervals. On the Free and Standard plans, Nurevo AEO sends three questions built from your business type and area (never your name) to Perplexity once a month and records whether your name or site appears. The Pro plan (from USD 99 a month) adds AI visibility measurement (beta) with competitor comparison and trends; it currently measures Perplexity. Both look at samples of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Which businesses need a comparison page?", a: "Any business that gets asked \"what's the difference between A and B?\". That includes pages explaining the difference between your own plans or courses, not only pages comparing you with other companies. Those name no one else, carry fewer legal concerns, and you can write them more accurately than anyone." },
        { q: "Can I name other companies in a comparison?", a: "Comparing is not banned. Under Japan's guideline, for example, a comparison must meet three conditions: claims objectively substantiated, figures and facts quoted accurately and appropriately, and a fair method. Other countries have their own rules, such as the EU's Directive 2006/114/EC. Check individual claims with a professional." },
        { q: "Won't admitting my weaknesses hurt me?", a: "Saying who your option is not for shows the page is not one-sided, and it matches the fairness condition of not omitting disadvantages tied to an advantage. It also lets AI answer correctly that your option is not the right fit for certain people." },
        { q: "Can the comparison table be an image?", a: "Use an HTML table in the body. AI crawlers may not read text in images, and a table rendered by JavaScript can be empty in the fetched HTML. In WordPress, the Table block gives you an HTML table." },
        { q: "Is there structured data for comparison pages?", a: "No special type is needed, and Google says AI features need no special markup. Keep publishing your own business, service and price data, publish the page's FAQs for that page only, and leave other companies' products and ratings out of your structured data." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, per-page settings (leave out of llms.txt, FAQs for one page), AI crawler rules, the AEO score and a monthly free AI check are on the free plan. Paid plans add the always-current ruleset (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will a comparison page guarantee I appear in AI comparisons?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is publish correct facts for comparing on your own site and keep checking that AI answers match them." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check, no sign-up needed, shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up page-level FAQs and llms.txt for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Ahrefs, Uravation, Single Grain, MADX, Duda, Something Inc., Discovered Labs, Digital Elevator and Texta are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This guide is not legal advice.",
    },
  },
};
