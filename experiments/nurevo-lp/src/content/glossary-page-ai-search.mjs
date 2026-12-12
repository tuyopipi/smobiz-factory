// Content page: glossary pages for AI search. All-industry page. Angle: most
// top-ranking articles treat a glossary as an industry dictionary built to
// rank for "X とは" keywords (often mass-produced). For a small business the
// glossary that matters is the definition of its own words: what "本体工事費",
// "標準仕様", "出張費込み", "初診料" mean in its price list and contract.
// AI assistants answer "what does X include at Company Y?" from whichever page
// defines it. Separate from faq-page-ai-search (questions and answers),
// pricing-page-ai-search (the price list itself), comparison-pages-ai-search
// (A vs B), blog-articles-ai-citations (articles), and the research pages.
//
// Written 2026-12-12 17時 (JST). Nurevo AEO facts come from the plugin readme
// and docs/developers.md (experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary, 0.9.2): all output rendered on the server; per-page settings
// (leave out of llms.txt, stop Nurevo structured data, page's own Q&A as
// FAQPage on that page only via the Nurevo FAQ block "This page's own
// questions" or [nurevo_faq source="post"]); filters
// webmcp_canary_schema_graph ($bundle['core'], $bundle['extra'],
// $bundle['org_id']; not called on a page excluded from structured data) and
// webmcp_canary_llms_txt_lines; llms.txt refreshed when posts change. Nurevo
// does not publish DefinedTerm by itself (the filter example is user code).
// Monthly free check asks Perplexity three questions from business type and
// area, never the name; Pro measurement (beta) on Perplexity. 0.9.1+
// coexists with SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free
// 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read:
// - schema.org DefinedTerm / DefinedTermSet (read 2026-12-12, V30.1
//   2026-09-16): DefinedTerm = "A word, name, acronym, phrase, etc. with a
//   formal definition"; properties name, description, termCode,
//   inDefinedTermSet, url, sameAs, alternateName; DefinedTermSet = "a
//   glossary, dictionary..." with hasDefinedTerm. Usage 100K-1M domains.
// - Google "Optimizing your website for generative AI features" (updated
//   2026-07, read 2026-11-18 for google-ai-overviews-citations; not
//   re-fetched today, permission timeout): AEO/GEO still SEO from Google's
//   view; no special markup needed; Google Search does not use llms.txt.
// - Google spam policies (updated 2026-11-23, read 2026-11-24 for
//   multilingual-site-ai-search; not re-fetched today): scaled content abuse
//   = generating many pages mainly to manipulate rankings; examples include
//   automated transformations like synonymizing, translating.
// - Search Engine Roundtable (2026-05-15): spam policies documentation now
//   applies to generative AI responses in Google Search.
// - AIOSEO case study (2024-01-19): one glossary site 3.2K -> 42.1K monthly
//   visits; vendor, single site, method not stated.
// Top articles read 2026-12-12: uravation (2026-07-30), koukoku.jp TRUE
// MARKETING (2026-06-08), SEOcrawl ja (2026-06-09), 汐塾 kyodonewsprwire
// (2026-06-26); GrowthSpree (2026-11-10), Pepper (2026-06-05), dev.to
// McNeece (2026), Profound (2026-08-20), eesel (2026-06-19), AIOSEO
// (2024-01-19), Foundation (2022, upd 2024-04-03), Flow Agency (2022, upd
// 2024-07-04), Upgrow (2023-04-10). funnel-ai.jp redirected to another
// host, not read.
// Not stated on purpose: the Princeton GEO "up to 40%" figure (second-hand),
// traffic figures quoted from Ahrefs by vendors, whether Google shows any
// rich result for DefinedTerm (Google's search gallery could not be read),
// how ChatGPT or Perplexity treat DefinedTerm (no official document found).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  definedTerm: "https://schema.org/DefinedTerm",
  definedTermSet: "https://schema.org/DefinedTermSet",
  optGuide: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  spamJa: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja",
  spam: "https://developers.google.com/search/docs/essentials/spam-policies",
  ser: "https://www.seroundtable.com/google-spam-policies-apply-ai-responses-41331.html",
  uravation: "https://uravation.com/llmo/yougoshu-glossary-ai-search-design/",
  koukoku: "https://www.koukoku.jp/truemarketing/aio/20260608b/",
  seocrawl: "https://seocrawl.ai/ja/blog/ai-terms",
  growthspree: "https://www.growthspreeofficial.com/blogs/glossary-pages-seo-aeo-b2b-saas-2026",
  pepper: "https://www.pepper.inc/blog/definedterm-schema/",
  devto: "https://dev.to/mark_mcneece_365i/using-schemaorgs-definedtermset-for-industry-terminology-a-case-study-1mm2",
  profound: "https://www.tryprofound.com/blog/ai-search-glossary",
  eesel: "https://www.eesel.ai/blog/ai-glossary-generator",
  aioseoCase: "https://aioseo.com/trends/wagering-terms-seo-case-study/",
  foundation: "https://foundationinc.co/lab/databricks-keyword-glossary",
  flow: "https://www.flow-agency.com/blog/make-a-glossary-for-seo/",
};

const HTML_JA = `<h2 id="hontai">本体工事費</h2>
<p>本体工事費とは、例工務店の見積もりでは、建物そのものをつくる工事の費用を指します。
基礎・構造・屋根・外壁・内装・標準仕様の住宅設備が入ります。</p>
<p>入らないもの：屋外の給排水工事、地盤改良、外構、照明・カーテン、登記などの諸費用。
これらは「付帯工事費」と「諸費用」として別に見積もります。</p>
<p>似た言葉：「坪単価」は本体工事費を延床面積（坪）で割った金額です（当社の計算方法）。</p>
<p>2026年12月1日時点の定義です。<a href="/price/">料金の目安</a>もご覧ください。</p>`;

const HTML_EN = `<h2 id="base-construction">Base construction cost</h2>
<p>At Example Homes, the base construction cost means the cost of building the house itself:
foundation, structure, roof, exterior walls, interior finish and the standard-spec fixtures.</p>
<p>Not included: outdoor water and drainage work, ground improvement, landscaping,
lighting and curtains, and fees such as registration. We quote these separately as
"ancillary work" and "other costs".</p>
<p>Related term: our "price per floor area" is the base construction cost divided by the
total floor area (our own calculation).</p>
<p>Definition as of December 1, 2026. See also <a href="/price/">our price guide</a>.</p>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
// 用語集のページ（スラッグ glossary）にだけ DefinedTermSet を足す例
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_page('glossary')) {
        return $bundle;
    }
    $url = get_permalink();
    $bundle['extra'][] = array(
        '@type'     => 'DefinedTermSet',
        '@id'       => $url . '#terms',
        'name'      => '例工務店の用語集',
        'url'       => $url,
        'publisher' => array('@id' => $bundle['org_id']),
        'hasDefinedTerm' => array(
            array(
                '@type'       => 'DefinedTerm',
                '@id'         => $url . '#hontai',
                'name'        => '本体工事費',
                'description' => '例工務店の見積もりでは、建物そのものをつくる工事の費用。屋外の給排水工事・地盤改良・外構・諸費用は含みません。',
                'url'         => $url . '#hontai',
                'inDefinedTermSet' => array('@id' => $url . '#terms'),
            ),
            // 用語をここに足す。description はページに見えている定義と同じ内容にする
        ),
    );
    return $bundle;
});

// llms.txt に用語集の見出しを足す
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 用語の定義（見積もり・契約で使う言葉）';
    $lines[] = '';
    $lines[] = '- [用語集](https://example.jp/glossary/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
// Adds a DefinedTermSet only on the glossary page (slug "glossary")
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_page('glossary')) {
        return $bundle;
    }
    $url = get_permalink();
    $bundle['extra'][] = array(
        '@type'     => 'DefinedTermSet',
        '@id'       => $url . '#terms',
        'name'      => 'Example Homes glossary',
        'url'       => $url,
        'publisher' => array('@id' => $bundle['org_id']),
        'hasDefinedTerm' => array(
            array(
                '@type'       => 'DefinedTerm',
                '@id'         => $url . '#base-construction',
                'name'        => 'Base construction cost',
                'description' => 'At Example Homes, the cost of building the house itself. Outdoor water and drainage work, ground improvement, landscaping and fees are not included.',
                'url'         => $url . '#base-construction',
                'inDefinedTermSet' => array('@id' => $url . '#terms'),
            ),
            // Add more terms here. Keep each description identical in meaning to the visible definition
        ),
    );
    return $bundle;
});

// Add a glossary heading to llms.txt
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Definitions (words used in our quotes and contracts)';
    $lines[] = '';
    $lines[] = '- [Glossary](https://example.com/glossary/)';
    return $lines;
});`;

export default {
  slug: "glossary-page-ai-search",
  targetQueries: [
    "glossary page AI search",
    "glossary SEO AI citations",
    "DefinedTerm schema WordPress",
    "用語集ページ AI検索",
    "用語集 SEO LLMO",
    "DefinedTerm 構造化データ",
  ],
  related: ["faq-page-ai-search", "pricing-page-ai-search", "comparison-pages-ai-search", "blog-articles-ai-citations", "llms-txt", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "用語集ページのAI検索対策：自社の言葉の定義を書く | Nurevo",
      description: "用語集はAI検索に効く？業界の辞書を量産するより、見積もりや契約で使う自社の言葉（本体工事費・出張費込みなど）の定義を書くほうがAIの答えに役立ちます。型・HTML・DefinedTerm・WordPressの手順。",
      h1: "用語集ページのAI検索対策：業界の辞書ではなく「自社の言葉の定義」を書く",
      lead: "用語集ページは、AIに「〇〇とは？」「この会社の〇〇には何が含まれる？」と聞かれたときの答えのもとになります。ただし、お店や中小企業にとって役に立つのは、業界の用語を何百語も並べた辞書ではなく、自社の料金表・見積もり・契約で使う言葉が「自社では何を指し、何を含まないか」を書いたページです。1語ごとに見出しと定義の1文を置き、含まれるもの・含まれないもの・時点を本文のHTMLに書き、構造化データ（DefinedTerm）は見えている定義と同じ内容で補助として足します。",
      intro: [
        "作成日：2026年12月12日（JST）。schema.org の説明はこの日に確認したものです。Googleの説明は、本文に書いた日に確認した内容です。",
        "AIの回答は日や聞き方によって変わります。この記事の方法は、AIが自社の言葉の意味を自社サイトから正しく読める状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "なぜ「自社の言葉の定義」がAIの答えに効くのか",
          paragraphs: [
            "AIに「例工務店の坪単価には何が含まれる？」「この歯医者の初診料はいくら？」「出張費込みって本当に全部込み？」と聞く人がいます。同じ言葉でも、会社によって意味が違うのが問題です。坪単価に付帯工事を入れる会社もあれば入れない会社もあり、「出張費込み」の範囲も店ごとに違います。自社サイトに定義がなければ、AIは一般的な意味や、他社・比較サイトの説明で答えます。その答えは、あなたの会社については間違いかもしれません。",
            "用語集は、料金ページやFAQとは役割が違います。料金ページは「いくらか」、FAQは「どうなるか」に答えます。用語集は、その2つのページで使っている言葉の意味を1か所で決めるページです。料金ページの「本体工事費」から用語集の定義へリンクすれば、読む人もAIも同じ意味で読めます。",
          ],
          table: {
            head: ["業種", "意味が会社ごとに違う言葉の例", "定義に書くこと"],
            rows: [
              ["工務店・リフォーム", "本体工事費、坪単価、標準仕様、引き渡し", "含む工事・含まない工事、計算の方法"],
              ["歯科・クリニック", "初診、自費診療、保証期間", "何をすると初診になるか、保証の条件"],
              ["美容室・サロン", "カット込み、指名料、オフ", "含まれる作業、別料金になる条件"],
              ["修理・出張サービス", "出張費込み、作業費、見積もり無料", "込みの範囲、追加になる条件"],
              ["士業・BtoB", "着手金、成功報酬、初期費用、月額に含む作業", "いつ・何に対して払うか、含まない作業"],
            ],
            caption: "例は説明のためのものです。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月12日に、「用語集ページ SEO」「用語集 AI検索」「glossary page AI citations」「DefinedTerm schema」などで上位に出る日本語と英語の記事を13本読みました。日本語では[Uravation](${SRC.uravation})（2026年7月30日）が、中心の用語は1語1ページ、周辺の用語は一覧のページにまとめる二層の設計と、「〇〇とは、〜を指す」から始める定義文を勧めていて、この記事もその考え方に同意します。英語の[GrowthSpree](${SRC.growthspree})（2026年11月10日）は、測り方（Search Consoleの表示回数、AIの回答での引用の確認）まで書いています。`,
            `一方で、ほとんどの記事は業界の辞書を作って「〇〇とは」の検索で集客する前提で、BtoB SaaSやマーケティングの用語が例でした。[TRUE MARKETING](${SRC.koukoku})・[SEOcrawl](${SRC.seocrawl})・[Profound](${SRC.profound})は、それ自体がAI検索の用語集です。お店や事務所が自社の料金・契約の言葉を定義する例は見つかりませんでした。DefinedTerm のコードを載せていたのは[dev.to の事例](${SRC.devto})だけで、WordPressでの手順はどの記事にもありませんでした。AIで用語のページを大量に作る危険に触れていたのは、Uravation と[eesel](${SRC.eesel})（2026年6月19日）の2本だけでした。この記事は、自社の言葉の定義という切り口、HTMLの例、WordPressでのDefinedTermの足し方、量産の注意、確かめ方でこれらを埋めます。`,
          ],
        },
        {
          heading: "1語の定義の型：5つの部品",
          paragraphs: [
            "1つの言葉の説明は、次の5つでできています。AIは「〇〇とは、△△のことです。□□は含みません」のように答えることが多いので、その文がページの中にそのまま書かれているのが理想です。",
          ],
          table: {
            head: ["部品", "書くこと", "よくある失敗"],
            rows: [
              ["見出し", "言葉そのもの（「本体工事費」）", "「費用について」のような、言葉が入っていない見出し"],
              ["定義の1文", "「本体工事費とは、当社の見積もりでは〜を指します」", "一般的な辞書の意味だけで、自社での意味がない"],
              ["含むもの・含まないもの", "具体的な項目を並べる", "「など」で終わり、境目がわからない"],
              ["似た言葉との違い", "「坪単価は本体工事費を延床面積で割った金額」", "同じページの中で言葉の使い方がぶれる"],
              ["時点とリンク", "「2026年12月1日時点」、料金ページ・契約のページへのリンク", "日付がなく、改定後も古い定義が残る"],
            ],
          },
          after: [
            "長さに決まりはありません。定義の1文は短く言い切り、条件や例はその後に書きます。言葉の数は、料金表と見積書と契約書に出てくる言葉から始めれば、多くの会社で10〜30語ほどに収まります（目安で、調べた数字ではありません）。",
          ],
        },
        {
          heading: "定義は本文のHTMLで書く（例）",
          paragraphs: [
            "定義は、画像やPDFではなく本文のHTMLで書きます。開くと中身が出るアコーディオンやタブを使う場合は、ページのソースに定義の文字が入っているかを確かめてください。JavaScriptで後から読み込む中身は、HTMLを取得しただけのAIのクローラーには空に見えることがあります。下は、架空の工務店の例です。見出しに id を付けると、料金ページなどから「/glossary/#hontai」のように、その言葉へ直接リンクできます。",
          ],
          code: HTML_JA,
          after: [
            "1つのページにまとめるか、1語1ページにするかは、言葉の数と説明の長さで決めます。30語ほどまでで、それぞれ数段落の説明なら1ページで十分です。1語で手順や事例まで説明する言葉（「地盤改良」など）だけを別のページにし、一覧からリンクします。中身が2〜3行しかないページを言葉の数だけ作るのはやめます。",
          ],
        },
        {
          heading: "作ってはいけない用語集：量産と受け売り",
          paragraphs: [
            `Googleのスパムに関するポリシーは、主に検索順位を操作するために多くのページを作ること（大量生成されたコンテンツの不正使用）を対象にしていて、例として、同義語への置き換えや翻訳などの自動の変換を挙げています（[スパムに関するポリシー](${SRC.spamJa})、2026年11月23日更新、11月24日に確認）。このポリシーは、Google検索の生成AIの回答にも適用されると文書に書かれました（[Search Engine Roundtable](${SRC.ser})、2026年5月15日）。AIで業界の用語を数百語書かせて、言葉だけ替えたページを並べる作り方は、この形に近づきます。`,
          ],
          table: {
            head: ["避ける作り方", "問題", "代わりに"],
            rows: [
              ["業界の用語を数百語、AIに書かせて公開", "一般的な説明ばかりで、自社の情報がない。量産と見られやすい", "自社の料金・契約で使う言葉から始める"],
              ["他サイトの定義を言い換える", "受け売りで、自社での意味がない。誤りもそのまま広がる", "自社での意味を自分の言葉で書く。一般の定義は公的な出典にリンク"],
              ["言葉ごとに2〜3行のページを作る", "中身の薄いページが増える", "一覧の1ページにまとめ、見出しの id でリンクする"],
              ["見えない構造化データだけに定義を書く", "ページに見えている内容と食い違う", "定義はまず本文に書き、構造化データは同じ内容にする"],
            ],
          },
          after: [
            `ツールの会社の記事には、用語集でアクセスが大きく伸びた事例が載っています。たとえば[AIOSEO](${SRC.aioseoCase})（2024年1月19日）は、1つの用語集サイトの月間訪問数が3.2千から4.21万に増えたと書いていますが、1サイトの事例で、何が効いたかは確かめられていません。お店や中小企業の用語集は、集客のページというより、問い合わせの前に誤解を減らすページと考えるのが現実的です。`,
          ],
        },
        {
          heading: "構造化データ：DefinedTerm は補助として足す",
          paragraphs: [
            `schema.org には、用語集のための型があります。[DefinedTerm](${SRC.definedTerm}) は「正式な定義がある言葉・名前・略語・語句など」で、name（言葉）、description（定義）、termCode（コード）、inDefinedTermSet（属する用語集）、url などを持ちます。[DefinedTermSet](${SRC.definedTermSet}) は用語集や辞書そのもので、hasDefinedTerm で中の言葉を並べます（どちらも2026年12月12日に確認）。`,
            `ただし、Googleは、検索の生成AI機能のために特別なマークアップは必要ないとしています（[検索の生成AI機能に向けたサイトの最適化](${SRC.optGuide})、英語、2026年7月更新、11月18日に確認）。ChatGPTやPerplexityがDefinedTermをどう扱うかを書いた公式の文書は見つかりませんでした。DefinedTermを入れればAIに引用されるという根拠はないので、まず本文の定義を整え、構造化データはその内容を機械にも同じ形で伝える補助と考えます。`,
          ],
          list: [
            "description は、ページに見えている定義と同じ内容にします。ページにない説明を足しません。",
            "publisher に自社の事業者の情報（Organization や LocalBusiness）をつなぎ、誰の定義かをはっきりさせます。",
            "料金の数字は DefinedTerm に入れず、料金ページとその構造化データに任せます。定義と料金を分けておくと、改定のときに直す場所が1か所で済みます。",
          ],
        },
        {
          heading: "WordPressで用語集ページを作る手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。Nurevo AEOの出力はすべてサーバー側で作られるので、JavaScriptを実行しないクローラーにも見えます。`,
            "料金表・見積書・契約書・申込書から、お客様に説明が必要な言葉を書き出します。お客様からよく聞かれる言葉も足します。",
            "固定ページで「用語集」（スラッグ glossary）を作り、言葉ごとに「見出し」ブロックを置きます。見出しの「高度な設定」→「HTMLアンカー」に hontai のような id を入れます。",
            "見出しの下に、定義の1文・含むもの・含まないもの・似た言葉・時点を「段落」ブロックで書きます。",
            "料金ページや FAQ でその言葉が出てくる場所から、/glossary/#hontai のように定義へリンクします。",
            "用語集だけのよくある質問（「坪単価に消費税は入っていますか？」など）は、サイドバーの「Nurevo AEO」パネルに入力し、Nurevo FAQブロックを「このページの質問」にして置きます（ショートコードなら [nurevo_faq source=\"post\"]）。このページのFAQPageとして、このページだけに出ます。",
            "DefinedTermSet を出したいときは、下のコードを functions.php などに足します。Nurevo AEO は DefinedTerm を自動では出さないので、これは自分で足すコードです。ページの設定で「Nurevoの構造化データを出さない」にしたページでは、このフィルターは呼ばれません。",
            "用語集は固定ページなので、Nurevo AEOの /llms.txt にも載ります。目立たせたいときは、同じコードの後半で見出しを足します。/llms.txt はページを保存したときに作り直されます。",
          ],
          code: PHP_JA,
          after: [
            "コードを足したら、ページのソースで JSON-LD に DefinedTermSet が入っていること、schema.org の検証ツール（validator.schema.org）でエラーがないことを確かめます。WordPress以外のサイトでも考え方は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "効いているかを確かめる",
          paragraphs: [
            "用語集の効果は、訪問数よりも、AIの答えが自社の定義に沿っているかで見ます。次の順に確かめます。",
          ],
          list: [
            "公開の前に、ChatGPT・Perplexity・Google の AI モードなどで「（社名）の本体工事費には何が含まれる？」と聞き、答えを記録します。公開して数週間後に同じ聞き方で比べます。答えは日によって変わるので、1回の結果で判断しません。",
            "答えに出典が付く場合は、用語集や料金ページが出典になっているかを見ます。",
            "Search Console で、「とは」や言葉の名前を含む検索で用語集のページが表示されているかを見ます。",
            "問い合わせや見積もりの面談で、言葉の誤解（「坪単価に全部入っていると思った」など）が減ったかを、営業の担当者に聞きます。",
            "Nurevo の無料の月1回のチェックは、社名ではなく業種と地域から Perplexity に3つの質問をします。社名を入れた質問の記録は上のように手で行うか、Pro の計測（ベータ、現在は Perplexity）で質問を決めて続けて測ります。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
          ],
        },
        {
          heading: "更新の決まり：料金を変えた日に定義も直す",
          paragraphs: [
            "用語集は、料金表や契約書を変えた時点で古くなります。古い定義が残ると、AIが古い条件で答えることがあります。次の決まりを作っておきます。",
          ],
          list: [
            "料金表・見積書・契約書を変えたら、同じ日に用語集の該当する言葉と時点の日付を直す。",
            "使わなくなった言葉（終わったプランの名前など）は消すか、「2026年3月で終了」と書く。",
            "半年に1回、料金ページ・FAQ・用語集で同じ言葉が同じ意味で使われているかを見る。",
            "構造化データを足している場合は、description も同じ日に直す。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "料金表・見積書・契約書に出てくる、説明が必要な言葉から始めている",
            "言葉ごとに、言葉そのものの見出しがある",
            "定義の1文が「〇〇とは、当社では〜を指します」と自社での意味を言い切っている",
            "含むもの・含まないものを具体的に書いている",
            "時点の日付と、料金ページ・契約のページへのリンクがある",
            "定義が本文のHTMLにあり、ページのソースで読める",
            "中身の薄いページを言葉の数だけ作っていない。AIで量産していない",
            "料金ページやFAQから、定義へリンクしている",
            "構造化データを足すなら、見えている定義と同じ内容にしている",
            "料金を変えた日に定義も直す担当を決めている",
          ],
        },
      ],
      faqs: [
        {
          q: "用語集ページはAI検索に効きますか？",
          a: "自社で意味が決まっている言葉（料金・見積もり・契約で使う言葉）の定義は、AIが「この会社の〇〇とは？」に答えるときの材料になります。ただし、AIの回答に必ず使われる保証はなく、業界の一般的な用語を並べただけのページは、ほかのサイトと同じ内容になりやすく効果は期待しにくいです。",
        },
        {
          q: "1語1ページと一覧のページ、どちらがいいですか？",
          a: "数十語までで、それぞれ数段落の説明なら一覧の1ページで十分です。手順や事例まで説明する言葉だけを別のページにして、一覧からリンクします。中身が2〜3行のページを言葉の数だけ作るのは避けます。",
        },
        {
          q: "DefinedTerm の構造化データは必要ですか？",
          a: "必須ではありません。Googleは生成AI機能のために特別なマークアップは必要ないとしています。まず本文の定義を整え、足す場合は見えている定義と同じ内容にします。Nurevo AEO は DefinedTerm を自動では出さないので、この記事のコードのように自分で足します。",
        },
        {
          q: "AIで用語の説明を書いてもいいですか？",
          a: "下書きに使うのはかまいませんが、自社での意味・含むもの・含まないものは自分で確かめて書き直します。AIで業界の用語を大量に書かせて、言葉だけ替えたページを並べる作り方は、Googleのスパムに関するポリシーの「大量生成されたコンテンツの不正使用」に近づきます。",
        },
        {
          q: "FAQページとの違いは何ですか？",
          a: "FAQは「〜するとどうなる？」という質問に答え、用語集は料金ページやFAQで使っている言葉の意味を決めます。FAQの答えの中に出てくる言葉から、用語集の定義へリンクすると、両方が同じ意味で読まれます。",
        },
        {
          q: "どれくらいで効果がわかりますか？",
          a: "決まった期間はありません。公開の前にAIへの質問と答えを記録し、数週間ごとに同じ聞き方で比べます。AIの答えは日によって変わるので、1回の結果ではなく続けて見ます。",
        },
        {
          q: "WordPress以外のサイトでも同じですか？",
          a: "はい。見出し・定義の1文・含むもの・含まないもの・時点を本文のHTMLに書くという点は、どのサイトでも同じです。構造化データは、サイトの仕組みに合わせて JSON-LD で足します。",
        },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOで用語集のFAQやllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、Uravation、TRUE MARKETING、SEOcrawl、GrowthSpree、Profound、eesel、AIOSEOは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Glossary pages for AI search: define your own terms | Nurevo",
      description: "Do glossary pages help in AI search? Define the words in your own quotes and contracts instead of mass-producing an industry dictionary. Template, DefinedTerm, WordPress.",
      h1: "Glossary pages for AI search: define your own terms, not the whole industry's",
      lead: "A glossary page gives AI assistants something to answer from when people ask \"what is X?\" or \"what does X include at this company?\". For a shop or small business, though, the useful glossary is not a dictionary of hundreds of industry terms. It is a page that says what the words in your own price list, quotes and contracts mean at your business, and what they do not include. Give each word a heading and a one-sentence definition, write what is included, what is not and the date in the page's HTML, and add structured data (DefinedTerm) only as a supplement that says the same thing as the visible text.",
      intro: [
        "Written 12 December 2026 (JST). The schema.org descriptions were checked that day; Google's guidance was checked on the dates given in the text.",
        "AI answers change from day to day and with the wording of a question. The steps here help AI read what your words mean from your own site; they do not guarantee that you will appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "Why defining your own words helps AI answers",
          paragraphs: [
            "People ask AI things like \"what does Example Homes' price per floor area include?\", \"how much is the first visit at this dentist?\" or \"does 'call-out fee included' really cover everything?\". The problem is that the same word means different things at different businesses. One builder includes ancillary work in its price per square metre and another does not; what \"call-out included\" covers varies from shop to shop. If your site does not define the word, AI answers from the general meaning or from other companies' and comparison sites' explanations, which may be wrong about you.",
            "A glossary does a different job from a price page or an FAQ. The price page says how much; the FAQ says what happens. The glossary fixes, in one place, what the words used on those two pages mean. Link \"base construction cost\" on your price page to its definition, and readers and AI read it the same way.",
          ],
          table: {
            head: ["Business", "Words that mean different things at different businesses", "What the definition says"],
            rows: [
              ["Home builder, renovation", "Base construction cost, price per floor area, standard spec, handover", "Which work is included and which is not; how the figure is calculated"],
              ["Dental or medical clinic", "First visit, self-pay treatment, warranty period", "What counts as a first visit; warranty conditions"],
              ["Hair or beauty salon", "Cut included, stylist nomination fee, removal", "Which work is included; when an extra charge applies"],
              ["Repair or call-out service", "Call-out included, labour charge, free estimate", "What \"included\" covers; when extras are added"],
              ["Professional services, B2B", "Retainer, success fee, setup fee, work covered by the monthly fee", "When and for what each is paid; work not covered"],
            ],
            caption: "Examples for illustration only. We did not measure how often these questions are asked.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On 12 December 2026 we read 13 Japanese and English articles that rank for queries such as \"glossary page SEO\", \"glossary AI search\", \"glossary page AI citations\" and \"DefinedTerm schema\". In Japanese, [Uravation](${SRC.uravation}) (30 July 2026) recommends a two-tier design (one page for each core term, a list page with anchors for the rest) and definitions that open with \"X is ...\"; we agree. In English, [GrowthSpree](${SRC.growthspree}) (10 November 2026) goes as far as measurement: Search Console impressions and checking AI answers for citations.`,
            `Almost all of them assume you are building an industry dictionary to win \"what is X\" traffic, with B2B SaaS or marketing terms as examples. [TRUE MARKETING](${SRC.koukoku}), [SEOcrawl](${SRC.seocrawl}) and [Profound](${SRC.profound}) are themselves glossaries of AI search terms. We found no example of a shop or practice defining the words in its own prices and contracts. Only the [dev.to case study](${SRC.devto}) showed DefinedTerm code, and none gave WordPress steps. Only Uravation and [eesel](${SRC.eesel}) (19 June 2026) addressed the risk of mass-producing term pages with AI. This guide fills those gaps with the own-terms approach, an HTML example, a WordPress way to add DefinedTerm, the mass-production caution and a way to check results.`,
          ],
        },
        {
          heading: "The shape of one definition: five parts",
          paragraphs: [
            "Each word's entry has five parts. AI often answers in the form \"X means Y; it does not include Z\", so the ideal is for that sentence to be on the page as written.",
          ],
          table: {
            head: ["Part", "What to write", "Common mistake"],
            rows: [
              ["Heading", "The word itself (\"Base construction cost\")", "A heading without the word, such as \"About our costs\""],
              ["One-sentence definition", "\"At our company, base construction cost means ...\"", "Only the dictionary meaning, not what it means at your business"],
              ["Included and not included", "List the actual items", "Ending with \"etc.\", so the boundary is unclear"],
              ["Difference from similar words", "\"Price per floor area is base construction cost divided by floor area\"", "Using the word inconsistently on the same page"],
              ["Date and links", "\"As of 1 December 2026\", links to the price and contract pages", "No date, so an old definition survives a price change"],
            ],
          },
          after: [
            "There is no set length. State the definition in one short sentence, then add conditions and examples. If you start from the words in your price list, quotes and contracts, many businesses end up with 10 to 30 terms (a rough guide, not a measured figure).",
          ],
        },
        {
          heading: "Write definitions in the page's HTML (example)",
          paragraphs: [
            "Write definitions as HTML text, not images or PDFs. If you use accordions or tabs, check that the definition text is in the page source: content loaded later by JavaScript can look empty to AI crawlers that only fetch the HTML. Below is an example for a fictional home builder. Give each heading an id, and pages such as your price list can link straight to the word, as in /glossary/#base-construction.",
          ],
          code: HTML_EN,
          after: [
            "Whether to use one list page or one page per term depends on how many words you have and how long each explanation is. Up to about 30 words, each a few paragraphs long, one page is enough. Give a separate page only to words that need steps or examples (such as ground improvement) and link to it from the list. Do not create a two-line page for every word.",
          ],
        },
        {
          heading: "Glossaries not to build: mass-produced and borrowed",
          paragraphs: [
            `Google's spam policies cover generating many pages mainly to manipulate search rankings (scaled content abuse), and list automated transformations such as synonymizing and translating as examples ([spam policies](${SRC.spam}), updated 23 November 2026, checked 24 November). The documentation now states that the policies apply to generative AI responses in Google Search ([Search Engine Roundtable](${SRC.ser}), 15 May 2026). Having AI write hundreds of industry terms and publishing near-identical pages that differ only in the word moves toward that pattern.`,
          ],
          table: {
            head: ["Avoid", "Problem", "Instead"],
            rows: [
              ["Hundreds of industry terms written by AI and published", "Generic text with nothing about your business; easily seen as mass-produced", "Start from the words in your own prices and contracts"],
              ["Rewording other sites' definitions", "Second-hand, says nothing about your meaning, spreads their errors", "Write your own meaning in your own words; link to official sources for general definitions"],
              ["A two-line page for every word", "Adds thin pages", "One list page, with links to each heading's id"],
              ["Definitions only in invisible structured data", "Disagrees with what the page shows", "Write the definition in the text first; make the structured data say the same"],
            ],
          },
          after: [
            `Tool vendors publish cases where a glossary grew traffic sharply. [AIOSEO](${SRC.aioseoCase}) (19 January 2024), for example, reports one glossary site going from 3.2K to 42.1K monthly visits, but it is a single site and what caused the growth is not established. For a shop or small business, it is more realistic to treat a glossary as a page that reduces misunderstandings before an enquiry than as a traffic page.`,
          ],
        },
        {
          heading: "Structured data: add DefinedTerm as a supplement",
          paragraphs: [
            `schema.org has types for glossaries. [DefinedTerm](${SRC.definedTerm}) is \"a word, name, acronym, phrase, etc. with a formal definition\", with properties such as name, description, termCode, inDefinedTermSet and url. [DefinedTermSet](${SRC.definedTermSet}) is the glossary or dictionary itself, listing its words with hasDefinedTerm (both checked 12 December 2026).`,
            `Google, however, says no special markup is needed for its generative AI features ([Optimizing your website for generative AI features](${SRC.optGuide}), updated July 2026, checked 18 November). We found no official document on how ChatGPT or Perplexity treat DefinedTerm. There is no evidence that adding DefinedTerm gets you cited, so fix the visible definitions first and treat structured data as a way to give machines the same content in a fixed form.`,
          ],
          list: [
            "Make each description say the same as the definition shown on the page. Do not add explanations the page does not have.",
            "Point publisher at your business node (Organization or LocalBusiness) so it is clear whose definitions they are.",
            "Keep prices out of DefinedTerm and leave them to the price page and its structured data. Keeping definitions and prices apart means one place to change when prices change.",
          ],
        },
        {
          heading: "Building a glossary page in WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (0.9.1 and later) keep working, with no duplicated structured data. Everything Nurevo AEO outputs is rendered on the server, so crawlers that never run JavaScript see it.`,
            "Go through your price list, quotes, contracts and order forms and list the words customers need explained. Add words customers often ask about.",
            "Create a page called Glossary (slug glossary) and add a Heading block for each word. In the heading's Advanced settings, put an id such as base-construction in \"HTML anchor\".",
            "Under each heading, use Paragraph blocks for the one-sentence definition, what is included, what is not, similar words and the date.",
            "Wherever the word appears on your price page or FAQ, link to its definition, as in /glossary/#base-construction.",
            "For questions about the glossary itself (such as \"does the price per floor area include tax?\"), enter them in the Nurevo AEO panel in the sidebar and place the Nurevo FAQ block set to \"This page's own questions\" (or the [nurevo_faq source=\"post\"] shortcode). They are published as FAQPage on that page only.",
            "To publish a DefinedTermSet, add the code below to functions.php or a snippets plugin. Nurevo AEO does not output DefinedTerm by itself, so this is code you add. The filter is not called on a page set to publish no Nurevo structured data.",
            "As a page, the glossary is also listed in Nurevo AEO's /llms.txt. To give it its own heading, use the second half of the same code. /llms.txt is rebuilt when you save a page.",
          ],
          code: PHP_EN,
          after: [
            "After adding the code, check the page source for a DefinedTermSet in the JSON-LD and run the page through validator.schema.org. The same approach works outside WordPress. Put your URL into our [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checking whether it works",
          paragraphs: [
            "Judge a glossary less by visits than by whether AI answers follow your definitions. Check in this order.",
          ],
          list: [
            "Before publishing, ask ChatGPT, Perplexity and Google's AI Mode something like \"what does (your business)'s base construction cost include?\" and record the answers. A few weeks after publishing, ask the same way and compare. Answers change from day to day, so do not judge on one result.",
            "Where answers show sources, see whether your glossary or price page is among them.",
            "In Search Console, see whether the glossary page gets impressions for searches containing \"what is\" or the term itself.",
            "Ask whoever handles enquiries and meetings whether misunderstandings (\"I thought everything was in the price per floor area\") have become less common.",
            "Nurevo's free monthly check asks Perplexity three questions built from your business type and area, never your name. Record questions that include your name by hand as above, or set the questions in Pro measurement (beta, currently on Perplexity) and measure them over time. For the full method, see [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
        {
          heading: "An update rule: change the definition the day you change the price",
          paragraphs: [
            "A glossary goes out of date the moment your price list or contract changes, and an old definition can lead AI to answer with old terms. Set rules like these.",
          ],
          list: [
            "When the price list, quotes or contract change, update the affected definitions and their date on the same day.",
            "Remove words you no longer use (such as names of discontinued plans), or mark them \"ended March 2026\".",
            "Every six months, check that the price page, FAQ and glossary use each word with the same meaning.",
            "If you added structured data, update the description on the same day.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "It starts from words in your price list, quotes and contracts that need explaining",
            "Each word has a heading that is the word itself",
            "Each one-sentence definition states what the word means at your business",
            "What is included and not included is spelled out",
            "Each entry has a date and links to the price and contract pages",
            "Definitions are in the page's HTML and readable in the source",
            "No thin page per word; nothing mass-produced with AI",
            "The price page and FAQ link to the definitions",
            "Any structured data says the same as the visible definitions",
            "Someone is responsible for updating definitions on the day prices change",
          ],
        },
      ],
      faqs: [
        {
          q: "Do glossary pages help in AI search?",
          a: "Definitions of words whose meaning your business sets (words in your prices, quotes and contracts) give AI something to use when asked \"what does X mean at this company?\". There is no guarantee AI will use them, and a page that only lists general industry terms tends to repeat what other sites say, so expect little from it.",
        },
        {
          q: "One page per term, or one list page?",
          a: "Up to a few dozen terms, each a few paragraphs long, one list page is enough. Give separate pages only to terms that need steps or examples, and link to them from the list. Avoid a two-line page for every word.",
        },
        {
          q: "Do I need DefinedTerm structured data?",
          a: "No. Google says no special markup is needed for its generative AI features. Fix the visible definitions first; if you add markup, make it say the same as the page. Nurevo AEO does not output DefinedTerm by itself, so you add it with code like the example in this guide.",
        },
        {
          q: "Can I use AI to write the definitions?",
          a: "Using it for a draft is fine, but check and rewrite what the word means at your business and what it includes and excludes. Having AI write large numbers of industry terms and publishing near-identical pages moves toward what Google's spam policies call scaled content abuse.",
        },
        {
          q: "How is this different from an FAQ page?",
          a: "An FAQ answers \"what happens if...?\" questions; a glossary fixes the meaning of the words the price page and FAQ use. Link words in your FAQ answers to their definitions so both are read with the same meaning.",
        },
        {
          q: "How long until I see an effect?",
          a: "There is no set period. Record your questions to AI and the answers before publishing, then compare every few weeks using the same wording. Answers change from day to day, so watch the trend rather than a single result.",
        },
        {
          q: "Does this apply to sites not built with WordPress?",
          a: "Yes. A heading, a one-sentence definition, what is included and not, and a date in the page's HTML work on any site. Add structured data as JSON-LD in whatever way your platform allows.",
        },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check, no sign-up needed, shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up your glossary's FAQ and llms.txt for free.",
        label: "Check your AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Uravation, TRUE MARKETING, SEOcrawl, GrowthSpree, Profound, eesel and AIOSEO are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
