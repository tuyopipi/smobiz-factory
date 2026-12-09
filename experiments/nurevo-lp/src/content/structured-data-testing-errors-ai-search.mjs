// Content page: how to test structured data (JSON-LD) and fix its errors, and
// what "no errors" does and does not mean for AI search. Which of the three
// tools to use when (Rich Results Test, Schema Markup Validator, Search
// Console / URL Inspection), how to read the common error messages, the
// WordPress causes (duplicates from theme + plugins, template errors, stale
// facts, markup that does not match the page), and the validate-fix flow.
// Distinct from local-business-schema-seo-plugins (which plugin publishes the
// business facts), faq-page-ai-search (FAQPage only) and
// ai-crawlers-javascript-rendering (JS-injected content): this page is the
// testing-and-fixing workflow.
//
// Written 2026-12-09 20時 (JST).
//
// Outside facts and where they were read (2026-12-09):
// - Google "構造化データをテスト" (developers.google.com/search/docs/appearance/
//   structured-data, ja): start with the Rich Results Test, which shows the
//   Google rich results the page can produce and a preview; the Schema Markup
//   Validator checks all schema.org-based markup but shows no Google-specific
//   warnings; the old Structured Data Testing Tool dropped Google-specific
//   checks and moved to validator.schema.org.
// - schema.org blog, 2021-05-21, "Announcing Schema Markup Validator":
//   validator.schema.org is the new home of the validator previously known as
//   the Structured Data Testing Tool; checks JSON-LD, RDFa and Microdata are
//   used in widely understood ways; does not check content against the needs
//   of specific services.
// - Google Search Console Help 13300208 "Fix structured data issues": find
//   issue in the rich result report, fix, check with Rich Results Test and URL
//   Inspection ("Test live URL"), make sure not blocked by robots.txt or
//   noindex, press "Validate fix"; validation can take two weeks or more;
//   states Not started / Started / Looking good / Passed / Failed; an issue
//   stays until 90 days pass with no new instances.
// - Search Console Help 13300873 (ja) error messages: missing field, invalid
//   value, invalid value type, out of range, date not ISO 8601, duplicate
//   unique value, no global identifier (gtin/mpn/isbn), unrecognised field,
//   invalid URL, rating out of range, data-vocabulary.org ended, @context
//   invalid (supported: schema.org, schema.googleapis.com, gs1.org/voc).
// - Search Console Help 9166415 (ja) unparsable structured data report: all
//   items are critical, no warnings; one error across many pages usually a
//   template error; invalid JSON, missing ":" / "," / "}", invalid escape,
//   duplicate unique property, invalid top-level item.
// - Google general structured data guidelines (sd-policies; read for
//   media-coverage-page-ai-search): do not mark up content hidden from readers.
// - Google "AI features and your website" (checked 2026-11-18 for
//   faq-page-ai-search; the page could not be fetched in this run): no special
//   structured data is needed for AI features; structured data must match the
//   visible text.
// - FAQ rich results: not shown since 2026-05-07 (Search Engine Journal
//   2026-05-10); Search Console FAQ report and Rich Results Test support
//   announced to end June 2026 (Google notice quoted by TechWyse 2026-05-11).
//   Read for faq-page-ai-search.
// Not read in this run (fetch not permitted): Google's June 2025
// "simplifying search results" post and its November 2025 follow-up, so no
// list of other retired rich result types is given; Bing's markup validator
// (its location in Bing Webmaster Tools differs between sources) is not
// described.
//
// Nurevo facts: research-japan-web-agencies-ai-search-2026 (2,357 Japanese
// agency sites, aggregated 2026-11-05): JSON-LD on 1,624 (68.9%), 27 of them
// (1.7%) with JSON-LD that does not parse; PostalAddress on 16.3% and
// LocalBusiness on 5.3% of the 2,357. docs/score-v2.md: the validation study
// found no measurable correlation between the on-site AEO score and
// Perplexity appearance. Plugin 0.9.2 source/readme: server-rendered JSON-LD
// in <script id="nurevo-aeo-server">; with Yoast SEO, Rank Math, AIOSEO and
// Slim SEO it adds missing facts into their graph instead of a second one;
// a daily loopback request reads the JSON-LD other plugins publish; JSON-LD
// from others that does not parse is skipped, not repaired; per-page switch
// to stop Nurevo structured data; 0.9.1 SEO SIMPLE PACK / VK All in One
// Expansion Unit without duplicates.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  testJa: "https://developers.google.com/search/docs/appearance/structured-data?hl=ja",
  testEn: "https://developers.google.com/search/docs/appearance/structured-data",
  schemaBlog: "https://blog.schema.org/2021/05/21/announcing-schema-markup-validator-validator-schema-org-beta/",
  validator: "https://validator.schema.org/",
  rrt: "https://search.google.com/test/rich-results",
  fixJa: "https://support.google.com/webmasters/answer/13300208?hl=ja",
  fixEn: "https://support.google.com/webmasters/answer/13300208?hl=en",
  errorsJa: "https://support.google.com/webmasters/answer/13300873?hl=ja",
  errorsEn: "https://support.google.com/webmasters/answer/13300873?hl=en",
  unparsableJa: "https://support.google.com/webmasters/answer/9166415?hl=ja",
  unparsableEn: "https://support.google.com/webmasters/answer/9166415?hl=en",
  sdPoliciesJa: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=ja",
  sdPoliciesEn: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
  aiFeaturesJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  aiFeaturesEn: "https://developers.google.com/search/docs/appearance/ai-features",
  sej: "https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/",
  techwyse: "https://www.techwyse.com/news/ai-search/google-faq-rich-results-deprecated-2026",
};
const COUNT_BLOCKS = `curl -s https://example.jp/ | grep -o 'application/ld+json' | wc -l
curl -s https://example.jp/ | grep -o '"@type":"[A-Za-z]*"' | sort | uniq -c`;

export default {
  slug: "structured-data-testing-errors-ai-search",
  targetQueries: [
    "構造化データ テスト 方法",
    "構造化データ エラー 修正 WordPress",
    "リッチリザルトテスト Schema Markup Validator 違い",
    "how to test structured data",
    "fix structured data errors WordPress",
    "schema markup validator vs rich results test",
  ],
  related: ["local-business-schema-seo-plugins", "faq-page-ai-search", "ai-crawlers-javascript-rendering", "search-console-ai-features", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "構造化データのテスト方法とエラーの直し方（WordPress） | Nurevo",
      description: "リッチリザルトテスト・Schema Markup Validator・Search Consoleの使い分け、よくあるエラーの意味と直し方、プラグインの重複の見つけ方。AI検索で「エラーなし」が意味することも整理。",
      h1: "構造化データのテスト方法とエラーの直し方：3つのツールの使い分けとWordPressでの手順",
      lead: "構造化データの確認には、目的の違う3つの道具を使い分けます。schema.org の書き方として正しいかは Schema Markup Validator、Googleの検索機能（リッチリザルト）の条件を満たすかはリッチリザルトテスト、公開後にサイト全体で問題が出ていないかは Search Console です。AI検索のための専用の検証ツールはありません。AI向けに確かめるべきなのは、壊れていないこと、同じ会社や店が二重に書かれていないこと、そして中身がページの本文と一致していることの3つです。",
      intro: [
        "作成日：2026年12月9日（JST）。ツールの役割とエラーの意味は、同日に Google の検索セントラルと Search Console ヘルプ、schema.org の公式ブログで確かめました。",
        "この記事は「確かめて、直す」作業に絞っています。どのプラグインに住所や営業時間を出させるかは[SEOプラグインと店舗の構造化データ](/guide/local-business-schema-seo-plugins)、FAQPage だけの話は[FAQページとFAQ構造化データ](/guide/faq-page-ai-search)にまとめています。",
        "先にお断りすると、エラーがゼロになってもAIの回答に出ることは約束されません。AIの回答は日々変わり、どのページを出典にするかは各社が決めます。",
      ],
      sections: [
        {
          heading: "上位の解説記事を読んでわかった抜け",
          paragraphs: [
            "「構造化データ テスト」「schema markup validator」などで上位の日本語5本・英語7本を読みました。ツールの紹介はどれも丁寧ですが、次の点が足りていませんでした。",
          ],
          table: {
            head: ["足りなかった点", "この記事で書くこと"],
            rows: [
              ["2020年に終わった「構造化データ テストツール」を今も勧めている記事が2本あった", "今使う3つの道具と、それぞれが見ないもの"],
              ["2026年のFAQリッチリザルトの終了に触れた記事がなかった", "リッチリザルトテストで「何も出ない」ことの読み方"],
              ["テーマとSEOプラグインの二重出力の調べ方を書いた記事は1本だけ", "WordPressでの数え方と、どちらを残すか"],
              ["「直したあと」の流れ（修正を検証、反映までの期間）がほぼない", "Search Console の検証の状態と期間"],
              ["AI検索への効果を、出典なしで言い切る記事があった", "公式に言えることと、Nurevo の調査でわかったこと"],
            ],
          },
        },
        {
          heading: "3つの道具の違い：それぞれ何を見て、何を見ないか",
          table: {
            head: ["道具", "見るもの", "見ないもの", "使う場面"],
            rows: [
              ["Schema Markup Validator（validator.schema.org）", "JSON-LD・RDFa・Microdata が schema.org として読めるか。ページ内のすべての型", "Googleの機能ごとの条件。必須項目が足りなくても警告しない", "どの型でも。Googleのリッチリザルトにない型（Service、FAQPage など）の確認"],
              ["リッチリザルトテスト", "Googleのリッチリザルトの対象になる型と、その必須・推奨の項目。表示の見本", "対象外の型。対象外の型は何も表示されないことがある", "店舗（LocalBusiness）、商品、レシピ、イベントなど、Googleの機能があるページ"],
              ["Search Console（各レポートとURL検査）", "Googleが実際にクロールしたページの問題を、サイト全体で。公開中のURLのテスト", "公開前のコード。Googleの機能にない型の細かい確認", "公開後の見張り。テンプレートの誤りで多くのページに出た問題の発見"],
            ],
            caption: "Google 検索セントラル「構造化データをテスト」、schema.org ブログ（2021-05-21）、Search Console ヘルプをもとに作成。",
          },
          after: [
            `Googleは、まずリッチリザルトテストで確かめるよう案内しています。一方、Schema Markup Validator は schema.org の型をすべて検証しますが、Google固有の警告は出しません（[Google：構造化データをテスト](${SRC.testJa})）。`,
            `以前の「構造化データ テストツール」は、Google固有の確認を外して validator.schema.org に移りました。schema.org は2021年5月、この検証ツールが JSON-LD・RDFa・Microdata が広く理解される形で使われているかを確かめるもので、特定のサービスが必要とする情報までは確かめない、と説明しています（[schema.org ブログ](${SRC.schemaBlog})）。古い記事やプラグインに残っている旧ツールへのリンクは使わないでください。`,
            `注意したいのは、リッチリザルトテストで「何も検出されない」ことが、壊れているという意味ではない点です。FAQのリッチリザルトは2026年5月7日から表示されなくなったと報じられ（[Search Engine Journal](${SRC.sej})）、リッチリザルトテストでのFAQの扱いも2026年6月に終わるとGoogleの告知で予告されていました（[TechWyse が引用](${SRC.techwyse})）。FAQPage や Service のように、Googleのリッチリザルトの対象でない型は、Schema Markup Validator で確かめます。`,
          ],
        },
        {
          heading: "「エラーなし」とAI検索の関係：言えることと言えないこと",
          paragraphs: [
            `GoogleはAIによる概要などのAI機能について、そのための特別な構造化データは必要なく、構造化データはページに見えている本文と一致させるよう求めています（[AI機能とウェブサイト](${SRC.aiFeaturesJa})、2026年11月18日に確認）。OpenAI（ChatGPT）や Perplexity が、出典を選ぶときに構造化データを使うと説明した公式の資料は、この記事を書く時点で確かめられていません。`,
            "Nurevo が自社で行った検証でも、サイト上の準備の点数（構造化データ・llms.txt などを含む）と、Perplexity の回答に実際に出る割合のあいだに、測れるほどの相関は見つかりませんでした。構造化データを整えることは、AIに会社や店の事実（名前・住所・電話・営業時間・料金）を取り違えにくくする土台ですが、それだけで出典に選ばれるわけではありません。",
            "そのうえで、AIのために確かめる価値があるのは次の3つです。1つ目は、壊れていないこと（読めない JSON-LD は、何も書いていないのと同じです）。2つ目は、同じ会社や店が別々の名前・住所で二重に書かれていないこと。3つ目は、マークアップの事実がページの本文や Googleビジネスプロフィールと食い違っていないことです。",
          ],
        },
        {
          heading: "データで見る：壊れているより「足りない」ほうが多い",
          paragraphs: [
            "Nurevo が2026年11月に国内のWeb制作会社の自社サイト2,357件のトップページを調べたところ、JSON-LD があったのは1,624件（68.9%）で、そのうち JSON として読めない（壊れている）ものを含むのは1.7%（27件）でした。一方、住所（PostalAddress）が入っていたのは全体の16.3%、LocalBusiness は5.3%でした（[国内Web制作会社サイトのAI検索対応状況](/guide/research-japan-web-agencies-ai-search-2026)）。",
            "つまり、文法の誤りよりも、「エラーは出ていないが、AIが知りたい事実が入っていない」状態のほうがはるかに多いということです。ツールでエラーをゼロにしたら終わりではなく、自分の業種で聞かれる事実が入っているかまで見てください。",
          ],
        },
        {
          heading: "WordPressで確かめる順番",
          list: [
            "ログアウトした状態（またはシークレットウィンドウ）でページを開き、ページのソースを表示して application/ld+json を検索する。ブロックがいくつあるか、それぞれどのテーマ・プラグインが出しているか（id や前後のコメント）を控える。管理者でログインしたままだと、キャッシュされていないページを見ていることがある。",
            `[Schema Markup Validator](${SRC.validator}) に URL を入れて実行する。読めないブロックがないか、同じ型（Organization、LocalBusiness など）が別々のブロックに2つ以上ないかを見る。公開前の変更は、ソースのコードを貼り付けて確かめられる。`,
            `店舗・商品・イベントなど、Googleの機能があるページは[リッチリザルトテスト](${SRC.rrt})でも確かめる。エラー（必須項目の不足など）があれば、その機能は使われない。推奨項目の不足は、わかっている事実なら足す。`,
            `公開後、Search Console の「URL検査」で同じページを調べ、「公開URLをテスト」で Google から見た構造化データを確かめる（[Search Console ヘルプ](${SRC.fixJa})）。robots.txt や noindex で止めていないことも、ここで見る。`,
            "Search Console の左のメニューで、構造化データの各レポートと「解析できない構造化データ」を見る。同じエラーが多くのページに出ていれば、個々の記事ではなくテーマやプラグインのテンプレートを疑う。",
            "直したら、レポートの問題のページで「修正を検証」を押す。",
            "直した日・ページ・内容を記録し、数週間後にAIの答えも確かめる（[AIでの登場率の測り方](/guide/measure-ai-visibility)）。",
          ],
        },
        {
          heading: "ターミナルで数える例",
          paragraphs: [
            "多くのページを見るときは、コマンドで JSON-LD のブロック数と型を数えると早く済みます（example.jp は自分のサイトに置き換えます。JSONの書き方によっては型の数え方がずれるので、目安として使います）。",
          ],
          code: COUNT_BLOCKS,
        },
        {
          heading: "よく出るエラーの意味と、WordPressでの直し方",
          paragraphs: [
            `Search Console のヘルプには、リッチリザルトのエラーメッセージと解決策の一覧があります（[リッチリザルトのエラー メッセージと解決策](${SRC.errorsJa})）。よく出るものを、WordPressでの直し方と合わせて表にします。`,
          ],
          table: {
            head: ["メッセージ（要旨）", "意味", "WordPressでの直し方"],
            rows: [
              ["項目「〜」がありません", "その機能の必須項目が入っていない", "SEOプラグインや構造化データのプラグインの設定画面で、住所・電話などを入れる。入れる欄がなければ、その項目を出せるプラグインに任せる"],
              ["項目「〜」の値が無効です／値の型が無効です", "形式が違う（数値の欄に文字、URLの欄に文字など）", "価格に「円」や「〜」を入れない。電話番号・URL は欄の形式に合わせる"],
              ["日時が ISO 8601 形式ではありません", "日付が「2026年12月9日」のような書き方になっている", "2026-12-09 や 2026-12-09T10:00:00+09:00 の形にする。イベント用のプラグインなら日付の欄を使う"],
              ["グローバル ID が指定されていません", "商品の GTIN（JANコード）・MPN・ISBN がない", "商品にJANコードがあれば、ネットショップのプラグインの欄に入れる。ないものは作らない"],
              ["項目「〜」を認識できません", "綴りの誤り、または schema.org にない項目", "手書きの JSON-LD の綴りを直す。独自の項目は外す"],
              ["評価値が範囲外です", "評価の数値が最低・最高の範囲を超えている", "ratingValue と bestRating・worstRating をそろえる。自分で書いた評価は出さない"],
              ["@context 値が無効です", "@context が schema.org などの対応する値になっていない", "\"https://schema.org\" にする"],
              ["Data-vocabulary.org のサポート終了", "古い書き方が残っている", "古いテーマ・プラグインを更新するか、その出力を止める"],
            ],
            caption: "Search Console ヘルプ（13300873）のメッセージをもとに作成。直し方は WordPress での一般的な例。",
          },
          after: [
            `「解析できない構造化データ」のレポートに出るのは、型を判断できないほどの文法の誤りで、すべて重大なエラーとして扱われ、警告はありません。無効な JSON、「:」や「,」「}」の不足、文字列の中の誤ったエスケープ、一意であるべき項目の重複などです。多くのページで同じエラーが出るときは、テンプレートの誤りが多いとされています（[解析できない構造化データのレポート](${SRC.unparsableJa})）。WordPressでは、カスタムHTMLブロックやテーマの header.php に手で書いた JSON-LD で、引用符（"）が全角になっていたり、本文に入った改行や引用符がそのまま入ったりして起きることがあります。`,
          ],
        },
        {
          heading: "WordPressでよく起きる原因と対策",
          table: {
            head: ["原因", "見分け方", "対策"],
            rows: [
              ["テーマとSEOプラグインが、それぞれ会社や店を出している", "ソースに Organization や LocalBusiness が2つ以上あり、名前や住所が違う", "どれか1つに任せ、他の出力を止める。同じものを指すなら @id をそろえる"],
              ["プラグインを入れ替えたあと、古い設定が残っている", "使っていないはずのプラグイン名が id やコメントに残っている", "古いプラグインを無効化・削除し、キャッシュを消して見直す"],
              ["手書きの JSON-LD の誤り", "Schema Markup Validator で解析エラーになる", "プラグインの欄で出せるものはプラグインに移す。手書きは最小限にする"],
              ["事実が古い", "移転・電話番号の変更・営業時間の変更のあと、構造化データだけ古い", "本文・構造化データ・Googleビジネスプロフィールを同じ日に直す"],
              ["本文に見えない内容をマークアップしている", "ページにない質問や評価が JSON-LD にだけある", "本文に出すか、マークアップから外す（[Google：構造化データの一般的なガイドライン](" + SRC.sdPoliciesJa + ")）"],
              ["JavaScript で後から入れている", "ソースにはなく、ブラウザの開発ツールで見たときだけある", "サーバー側でHTMLに出す。[AIのクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering)"],
            ],
          },
          after: [
            "二重の出力は、エラーにならないことが多いのが厄介です。それぞれのブロックが文法として正しければ、どのツールも「有効」と表示します。名前・住所・電話が違う2つの会社が書かれていないかは、人の目で確かめる必要があります。",
          ],
        },
        {
          heading: "直したあと：Search Console の「修正を検証」",
          paragraphs: [
            `「修正を検証」を押すと、Google がそのエラーのあったページを順に読み直します。検証はクロールの頻度によって2週間以上かかることがあり、状態は「開始前」「開始」「問題なし（見込み）」「合格」「不合格」のように進みます。新しい問題が90日間見つからなければ、その問題は過去のものとして扱われます（[Search Console ヘルプ：構造化データの問題を修正する](${SRC.fixJa})）。`,
            "急ぐページは、URL検査の「公開URLをテスト」で直ったことを先に確かめ、「インデックス登録をリクエスト」を使います。AIの回答に反映される時期は各社が決めるため、直した日を記録し、数週間単位で答えを確かめてください。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、無料）は、構造化データを JavaScript ではなくサーバー側でHTMLに出します。ソースでは <script type=\"application/ld+json\" id=\"nurevo-aeo-server\"> として見つかるので、どのブロックが Nurevo の出力かすぐわかります。",
            "Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っている場合は、2つ目のブロックを出さず、そのプラグインのグラフに足りない事実（住所・電話・営業時間など）だけを足します。それ以外の構成では、1日1回自分のトップページを読み、他のプラグインやテーマがすでに出しているものは出さないようにしています。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データが重複しません。ページごとに Nurevo の構造化データを止めることもできます。",
            "できないこともあります。他のプラグインやテーマが出している、読めない JSON-LD を直すことはしません（読み飛ばします）。また、構造化データが正しくてもAIの回答に出ることは保証できません。",
            `まずは[無料のチェック](/check)で、構造化データ・llms.txt・AIクローラーの許可の状態を確かめられます。WordPressなら[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "ページのソースで JSON-LD のブロック数と、出しているテーマ・プラグインを把握した",
            "Schema Markup Validator で、読めないブロックがない",
            "Organization・LocalBusiness など会社や店を表す型が、1ページに1つ（同じ @id）になっている",
            "Googleの機能があるページは、リッチリザルトテストで必須項目のエラーがない",
            "名前・住所・電話・営業時間が、本文・構造化データ・Googleビジネスプロフィールで一致している",
            "本文に見えない質問・評価・料金をマークアップしていない",
            "日付が ISO 8601 の形になっている",
            "Search Console の「解析できない構造化データ」に問題がない",
            "直した問題は「修正を検証」を押し、直した日を記録した",
            "古い「構造化データ テストツール」へのリンクを手順書やブックマークから外した",
          ],
        },
      ],
      faqs: [
        { q: "リッチリザルトテストと Schema Markup Validator のどちらを使えばよいですか？", a: "両方です。Schema Markup Validator は schema.org としての書き方を、すべての型について確かめます。リッチリザルトテストは、Googleのリッチリザルトの対象になる型について、必須・推奨の項目を確かめます。Googleの機能がない型（Service、FAQPage など）は Schema Markup Validator で見ます。" },
        { q: "リッチリザルトテストで「何も検出されませんでした」と出ます。壊れていますか？", a: "そうとは限りません。ページの型がGoogleのリッチリザルトの対象でなければ、何も表示されないことがあります。Schema Markup Validator で、ブロックが読めているかを確かめてください。" },
        { q: "警告（推奨項目の不足）は直すべきですか？", a: "わかっている事実なら足すのがおすすめです。必須項目の不足と違い、その機能が使えなくなるわけではありません。わからない値や事実でない値を、警告を消すために入れてはいけません。" },
        { q: "構造化データのエラーを直すと、ChatGPT や Perplexity に出やすくなりますか？", a: "わかりません。OpenAI や Perplexity が出典選びに構造化データを使うと説明した公式の資料は確かめられていません。Nurevo の検証でも、サイト上の準備の点数と Perplexity での登場率に測れる相関は見つかりませんでした。正しい事実を読み取りやすくする土台として整えてください。" },
        { q: "「修正を検証」はどのくらいで終わりますか？", a: "Search Console のヘルプでは、クロールの頻度によって2週間以上かかることがあるとされています。" },
        { q: "同じ会社の構造化データが2つ出ていますが、エラーは出ていません。直す必要はありますか？", a: "名前や住所が違う場合は直してください。文法が正しければエラーにはなりませんが、どちらが正しい事実かわかりにくくなります。出力をどれか1つにまとめるか、同じ @id でそろえます。" },
        { q: "Nurevo AEOを入れると構造化データが重複しませんか？", a: "Yoast SEO・Rank Math・All in One SEO・Slim SEO とは、そのプラグインのグラフに足りない事実を足す形で、2つ目は出しません。その他の構成でも、すでに出ている型は出さないようにしています。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Google、Search Console、ChatGPT、OpenAI、Perplexity、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },
    en: {
      title: "How to Test Structured Data and Fix Schema Errors | Nurevo",
      description: "Rich Results Test vs Schema Markup Validator vs Search Console, common errors and fixes, finding duplicate schema in WordPress, and what \"no errors\" means for AI search.",
      h1: "How to test structured data and fix its errors: three tools, what each misses, and the WordPress steps",
      lead: "Testing structured data takes three tools with different jobs. The Schema Markup Validator tells you whether the markup is valid schema.org. The Rich Results Test tells you whether it meets the requirements of Google's search features. Search Console tells you whether problems appear across the live site. There is no dedicated validator for AI search. For AI, check three things: the markup parses, the same business is not described twice, and the facts match the text on the page.",
      intro: [
        "Written December 9, 2026 (JST). The tools' roles and error meanings were checked that day in Google Search Central, Search Console Help and the schema.org blog.",
        "This guide is about testing and fixing. Which plugin should publish your address and opening hours is covered in [local business schema and SEO plugins](/guide/local-business-schema-seo-plugins); FAQPage alone is covered in [FAQ pages and FAQ structured data](/guide/faq-page-ai-search).",
        "One caveat up front: zero errors does not promise a place in AI answers. AI answers change daily, and each company decides which pages to cite.",
      ],
      sections: [
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            "We read the top five Japanese and seven English results for queries such as \"structured data test\" and \"schema markup validator\". Their tool lists are thorough, but they miss the following.",
          ],
          table: {
            head: ["Gap", "What this guide covers"],
            rows: [
              ["Two still point to the Structured Data Testing Tool, retired in 2020", "The three tools to use now, and what each one does not check"],
              ["None mention FAQ rich results ending in 2026", "How to read a Rich Results Test that finds nothing"],
              ["Only one explains how to find duplicate schema from a theme plus an SEO plugin", "How to count blocks in WordPress and which to keep"],
              ["Almost none cover what happens after the fix (Validate fix, timing)", "Search Console validation states and timing"],
              ["Some claim AI search benefits with no source", "What official sources say, and what Nurevo's own data shows"],
            ],
          },
        },
        {
          heading: "The three tools: what each checks and what it does not",
          table: {
            head: ["Tool", "Checks", "Does not check", "Use it for"],
            rows: [
              ["Schema Markup Validator (validator.schema.org)", "Whether JSON-LD, RDFa and Microdata read as schema.org. Every type on the page", "Google's feature requirements. No warning when a required property is missing", "Any type, including types with no Google rich result (Service, FAQPage)"],
              ["Rich Results Test", "Types eligible for Google rich results, their required and recommended properties, and a preview", "Types outside Google's features. These may show nothing at all", "Pages with a Google feature: local business, product, recipe, event"],
              ["Search Console (reports and URL Inspection)", "Problems on pages Google actually crawled, site-wide. Tests of the live URL", "Code before it is published. Fine detail on types with no Google feature", "Watching after launch. Spotting template errors that hit many pages"],
            ],
            caption: "Based on Google Search Central \"Test your structured data\", the schema.org blog (2021-05-21) and Search Console Help.",
          },
          after: [
            `Google tells you to start with the Rich Results Test. The Schema Markup Validator checks all schema.org types but shows no Google-specific warnings ([Google: Test your structured data](${SRC.testEn})).`,
            `The old Structured Data Testing Tool dropped its Google-specific checks and moved to validator.schema.org. In May 2021 schema.org said the validator checks that JSON-LD, RDFa and Microdata are used in widely understood ways, and does not check content against what specific services need ([schema.org blog](${SRC.schemaBlog})). Do not use links to the old tool that are still in older articles and plugins.`,
            `A Rich Results Test that "detects nothing" does not mean the markup is broken. FAQ rich results were reported as no longer shown from May 7, 2026 ([Search Engine Journal](${SRC.sej})), and Google's notice said the Rich Results Test would stop handling FAQ in June 2026 ([as quoted by TechWyse](${SRC.techwyse})). Check types with no Google rich result, such as FAQPage and Service, in the Schema Markup Validator.`,
          ],
        },
        {
          heading: "\"No errors\" and AI search: what can and cannot be said",
          paragraphs: [
            `For AI Overviews and other AI features, Google says no special structured data is needed and that structured data must match the visible text ([AI features and your website](${SRC.aiFeaturesEn}), checked November 18, 2026). At the time of writing we could not find an official statement from OpenAI (ChatGPT) or Perplexity that they use structured data to choose sources.`,
            "Nurevo's own validation study found no measurable correlation between the on-site readiness score (which covers structured data, llms.txt and more) and how often a site actually appeared in Perplexity's answers. Clean structured data makes it harder for AI to get your business facts wrong (name, address, phone, hours, prices), but it does not on its own get you cited.",
            "So the checks worth doing for AI are three. The markup parses (JSON-LD that cannot be read is the same as none). The same business is not described twice with different names or addresses. And the facts in the markup do not contradict the page text or your Google Business Profile.",
          ],
        },
        {
          heading: "What the data shows: missing facts are more common than broken markup",
          paragraphs: [
            "In November 2026 Nurevo checked the home pages of 2,357 websites of Japanese web design agencies. 1,624 (68.9%) had JSON-LD, and 1.7% of those (27) included JSON-LD that did not parse. By contrast, PostalAddress appeared on only 16.3% of all sites and LocalBusiness on 5.3% ([AI search readiness of Japanese web agency sites](/guide/research-japan-web-agencies-ai-search-2026)).",
            "In other words, \"no errors, but the facts AI needs are missing\" is far more common than syntax errors. Getting the tools to zero errors is not the finish line: check that the facts people ask about in your industry are actually there.",
          ],
        },
        {
          heading: "The order to check things in WordPress",
          list: [
            "Open the page logged out (or in a private window), view the source and search for application/ld+json. Note how many blocks there are and which theme or plugin prints each one (from its id or nearby comments). Logged in as an admin, you may be looking at an uncached page.",
            `Run the URL through the [Schema Markup Validator](${SRC.validator}). Look for blocks that do not parse and for the same type (Organization, LocalBusiness) appearing in two or more blocks. For changes not yet published, paste the code instead.`,
            `For pages with a Google feature (business, product, event), also run the [Rich Results Test](${SRC.rrt}). An error (a missing required property) means that feature will not be used. Add missing recommended properties when you know the facts.`,
            `After publishing, inspect the same page with Search Console's URL Inspection and use "Test live URL" to see the structured data as Google sees it ([Search Console Help](${SRC.fixEn})). Check here that robots.txt or noindex is not blocking it.`,
            "In Search Console's menu, open each structured data report and the \"Unparsable structured data\" report. If the same error appears on many pages, suspect the theme or plugin template, not individual posts.",
            "Once fixed, press \"Validate fix\" on the issue's page in the report.",
            "Record the date, page and change, and check AI answers again a few weeks later ([how to measure AI visibility](/guide/measure-ai-visibility)).",
          ],
        },
        {
          heading: "Counting blocks from the terminal",
          paragraphs: [
            "When you have many pages, counting JSON-LD blocks and types with a command is quicker (replace example.jp with your site; depending on how the JSON is formatted the type count can be off, so treat it as a guide).",
          ],
          code: COUNT_BLOCKS,
        },
        {
          heading: "Common errors, what they mean and how to fix them in WordPress",
          paragraphs: [
            `Search Console Help lists rich result error messages and their fixes ([Rich result error messages and solutions](${SRC.errorsEn})). The common ones, with WordPress fixes:`,
          ],
          table: {
            head: ["Message (gist)", "Meaning", "Fix in WordPress"],
            rows: [
              ["Missing field \"…\"", "A required property for that feature is absent", "Fill in the address, phone and so on in your SEO or schema plugin. If there is no field for it, let a plugin that can publish it handle it"],
              ["Invalid value / invalid value type in field \"…\"", "Wrong format (text in a number field, text in a URL field)", "No currency symbols or ranges in a price. Match phone numbers and URLs to the field's format"],
              ["Date not in ISO 8601", "A date written like \"December 9, 2026\"", "Use 2026-12-09 or 2026-12-09T10:00:00+09:00. In an events plugin, use its date fields"],
              ["No global identifier provided", "The product has no GTIN, MPN or ISBN", "Enter the GTIN/barcode in your shop plugin if the product has one. Do not invent one"],
              ["Unrecognised field \"…\"", "A typo, or a property not in schema.org", "Fix the spelling in hand-written JSON-LD. Remove made-up properties"],
              ["Rating value out of range", "The rating is outside the best/worst range", "Align ratingValue with bestRating and worstRating. Do not publish ratings you wrote yourself"],
              ["Invalid @context value", "@context is not a supported value such as schema.org", "Use \"https://schema.org\""],
              ["Data-vocabulary.org support ended", "An old format is still in place", "Update the old theme or plugin, or turn its output off"],
            ],
            caption: "Based on the messages in Search Console Help (13300873). Fixes are typical WordPress examples.",
          },
          after: [
            `The "Unparsable structured data" report lists syntax errors so severe that Google cannot tell the type. Every item is a critical error; there are no warnings. Examples are invalid JSON, a missing ":", "," or "}", an invalid escape sequence inside a string, and a duplicated property that must be unique. When the same error appears on many pages, it is usually a template error ([Unparsable structured data report](${SRC.unparsableEn})). In WordPress this often comes from JSON-LD written by hand in a Custom HTML block or in the theme's header.php: curly quotes instead of straight ones, or line breaks and quotes from the post text pasted in unescaped.`,
          ],
        },
        {
          heading: "Common causes in WordPress and what to do",
          table: {
            head: ["Cause", "How to spot it", "What to do"],
            rows: [
              ["The theme and the SEO plugin each publish the business", "Two or more Organization or LocalBusiness nodes in the source, with different names or addresses", "Let one publish it and turn the others off. If they describe the same thing, give them the same @id"],
              ["Old settings left after switching plugins", "The name of a plugin you no longer use still appears in an id or comment", "Deactivate and delete the old plugin, clear caches and check again"],
              ["Errors in hand-written JSON-LD", "Parse errors in the Schema Markup Validator", "Move whatever a plugin can publish into the plugin. Keep hand-written code to a minimum"],
              ["Out-of-date facts", "After a move, a new phone number or new hours, only the structured data is old", "Fix the page text, the structured data and your Google Business Profile on the same day"],
              ["Marking up content that is not visible", "Questions or ratings exist only in the JSON-LD, not on the page", "Show them on the page or remove them from the markup ([Google: general structured data guidelines](" + SRC.sdPoliciesEn + "))"],
              ["Inserted later with JavaScript", "Not in the source, only visible in the browser's developer tools", "Print it in the server's HTML. See [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering)"],
            ],
          },
          after: [
            "The awkward thing about duplicates is that they usually raise no error. If each block is valid on its own, every tool reports it as valid. Whether two businesses with different names, addresses or phone numbers are described has to be checked by eye.",
          ],
        },
        {
          heading: "After the fix: \"Validate fix\" in Search Console",
          paragraphs: [
            `When you press "Validate fix", Google rereads the affected pages. Validation can take two weeks or more depending on crawl frequency, and moves through states such as Not started, Started, Looking good, Passed and Failed. An issue is treated as past once 90 days go by with no new instances ([Search Console Help: Fix structured data issues](${SRC.fixEn})).`,
            "For urgent pages, confirm the fix first with \"Test live URL\" in URL Inspection, then use \"Request indexing\". When the change reaches AI answers is up to each company, so record the date of the fix and check answers over a few weeks.",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "Nurevo AEO (a free WordPress plugin) prints its structured data in the server's HTML, not with JavaScript. In the source it appears as <script type=\"application/ld+json\" id=\"nurevo-aeo-server\">, so you can tell at once which block is Nurevo's.",
            "With Yoast SEO, Rank Math, All in One SEO or Slim SEO, it does not print a second block; it adds only the missing facts (address, phone, opening hours and so on) to that plugin's graph. In other setups it reads your own front page once a day and leaves out what other plugins or the theme already publish. Since 0.9.1 it also runs alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data. You can also turn Nurevo's structured data off for a single page.",
            "There are limits. It does not repair JSON-LD from other plugins or the theme that fails to parse (it skips it). And correct structured data does not guarantee a place in AI answers.",
            `Start with the [free check](/check) to see the state of your structured data, llms.txt and AI crawler access. On WordPress, you can also [try it free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "You know how many JSON-LD blocks each page has and which theme or plugin prints each",
            "No block fails to parse in the Schema Markup Validator",
            "Only one node describes the business per page (Organization, LocalBusiness and so on), with one @id",
            "Pages with a Google feature show no missing-required-property errors in the Rich Results Test",
            "Name, address, phone and hours match across page text, structured data and Google Business Profile",
            "No questions, ratings or prices are marked up that are not visible on the page",
            "Dates are in ISO 8601",
            "Search Console's \"Unparsable structured data\" report shows no problems",
            "Fixed issues have had \"Validate fix\" pressed, and the date is recorded",
            "Links to the old Structured Data Testing Tool are gone from your runbooks and bookmarks",
          ],
        },
      ],
      faqs: [
        { q: "Should I use the Rich Results Test or the Schema Markup Validator?", a: "Both. The Schema Markup Validator checks schema.org syntax for every type. The Rich Results Test checks required and recommended properties for types eligible for Google rich results. Types with no Google feature, such as Service and FAQPage, are checked in the Schema Markup Validator." },
        { q: "The Rich Results Test says nothing was detected. Is my markup broken?", a: "Not necessarily. If the page's types are not eligible for a Google rich result, nothing may be shown. Check in the Schema Markup Validator that the blocks parse." },
        { q: "Should I fix warnings (missing recommended properties)?", a: "Add them when you know the facts. Unlike a missing required property, a warning does not stop the feature from being used. Never fill in unknown or untrue values just to clear a warning." },
        { q: "Will fixing structured data errors help me appear in ChatGPT or Perplexity?", a: "Unknown. We could not find an official statement from OpenAI or Perplexity that they use structured data to choose sources, and Nurevo's own study found no measurable correlation between the on-site readiness score and Perplexity appearance. Treat it as groundwork that makes your facts easy to read correctly." },
        { q: "How long does \"Validate fix\" take?", a: "Search Console Help says it can take two weeks or more, depending on crawl frequency." },
        { q: "My business appears in two structured data blocks, but there are no errors. Do I need to fix it?", a: "Yes, if the names or addresses differ. Valid syntax raises no error, but it becomes unclear which facts are right. Keep one output, or give both the same @id." },
        { q: "Will Nurevo AEO duplicate my structured data?", a: "With Yoast SEO, Rank Math, All in One SEO and Slim SEO it adds the missing facts to that plugin's graph and prints no second block. In other setups it leaves out types that are already published." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Search Console, ChatGPT, OpenAI, Perplexity, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
