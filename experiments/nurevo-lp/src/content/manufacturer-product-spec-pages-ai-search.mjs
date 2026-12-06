// Content page (industry: manufacturing / B2B parts and equipment makers):
// how a manufacturer's product pages become usable in AI answers to the
// conditional questions engineers and buyers ask ("a gear motor under 60 mm
// wide with IP65", "replacement for model X", "is Y RoHS compliant"). One URL
// per model, the facts above the fold, how to write a spec table (units,
// conditions, tolerances, ranges), standards and certification wording
// (conform / comply / certified), catalogue PDFs, CAD and manuals, discontinued
// models and successors, matching distributors, Product JSON-LD with no
// public price (mpn, model, additionalProperty with unitCode, hasCertification
// only if held, isAccessoryOrSparePartFor) added through Nurevo's
// webmcp_canary_schema_graph filter, WordPress steps, measuring.
//
// Written 2026-12-06 11時 (JST). Kept apart from: ec-product-variants-specs-ai-search
// (online shops: sizes/colours, ProductGroup, WooCommerce, feeds),
// gated-content-whitepaper-ai-search (what to publish above a lead form),
// agency-pdf-to-html-ai-search (converting existing PDFs, old PDF handling),
// b2b-saas-ai-search (services, pricing, case studies), trade-show-exhibitor-ai-search.
//
// Product facts (plugin 0.9.2, readme.txt / nurevo-webmcp.php / docs/developers.md):
// - Site type "B2B / SaaS" publishes an Organization with the services or
//   software entered in Settings (name, one-sentence description, page URL,
//   software checkbox) as Service nodes, on the chosen page or the front page.
// - Nurevo does not create Product nodes for non-WooCommerce sites; a commerce
//   plugin's Product/Offer is left to it (coexistence per schema type).
// - Filter webmcp_canary_schema_graph: $bundle['core'] (business, WebSite,
//   page nodes), $bundle['extra'] (FAQPage, Service; never suppressed),
//   $bundle['org_id'] (read only). Not called on excluded pages.
// - llms.txt "## Pages": 30 most recently modified published pages/posts;
//   custom post types not listed unless added via webmcp_canary_llms_txt_lines.
// - SEO SIMPLE PACK / VK All in One Expansion Unit coexistence since 0.9.1.
// - Pro AI visibility measurement: Perplexity (ChatGPT once configured).
//
// Outside facts and where they were read (2026-12-06):
// - schema-dts 2.1.0 (npm): mpn = "The Manufacturer Part Number (MPN) of the
//   product"; model = "Use with the URL of a ProductModel or a textual
//   representation of the model identifier ... recommended to additionally
//   provide strong product identifiers via the gtin8/gtin13/gtin14 and mpn";
//   additionalProperty -> PropertyValue (name, value, unitCode = UN/CEFACT
//   Common Code (3 characters) or URL, unitText when no standard code,
//   propertyID); hasCertification -> Certification (issuedBy,
//   certificationIdentification, certificationStatus, ...);
//   isAccessoryOrSparePartFor, isConsumableFor, isRelatedTo, isSimilarTo;
//   ItemAvailability includes Discontinued (an Offer property). No
//   "successor" property exists on Product.
// - METI "JISマーク制度について" (last updated 2026-03-04): the JIS mark can
//   be displayed after certification by a registered third-party body.
// - MONOist 2025-06-12 (間違いだらけの製造業デジタルマーケティング 28, p.2):
//   reports a May 2024 Technoport survey, 54.1% use search engines to find
//   outsourcing suppliers (cited as reported by MONOist).
// - Google AI features page and OpenAI crawler/FAQ facts as cited in
//   gated-content-whitepaper-ai-search (developers.google.com could not be
//   fetched on 2026-12-06; Google's Product rich result requirements are
//   therefore NOT described).
// Top articles read (2026-12-06): JA uravation 製造業・BtoBメーカー (2026-07-18),
// MONOist (2025-06-12, p.2 only), 仁頼 製造業のLLMO (2026-05-27, upd 12-03),
// Surmado B2B産業・製造業 (2026-05-29); EN eSEOspace (2026-10-13, reviewed
// 11-16), New Perspective npws (2026-08-06), OneIMS (no date), Weidert
// (2025-12-17), The Commerce Shop (no date), Direct Online Marketing
// (2025-11-07). funnel-ai and stellagent redirected (not read); Global
// Sources returned no body.
// Not stated on purpose: vendor/unsourced statistics (citation uplift, share
// of buyers using AI), Googlebot PDF size limit, Google rich result rules,
// penalties for misuse of the JIS mark.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  schemaDts: "https://www.npmjs.com/package/schema-dts",
  product: "https://schema.org/Product",
  mpn: "https://schema.org/mpn",
  propertyValue: "https://schema.org/PropertyValue",
  hasCertification: "https://schema.org/hasCertification",
  spare: "https://schema.org/isAccessoryOrSparePartFor",
  jisMark: "https://www.meti.go.jp/policy/economy/hyojun/jismarkseido.html",
  monoist: "https://monoist.itmedia.co.jp/mn/articles/2506/12/news004_2.html",
  uravation: "https://uravation.com/llmo/seizogyo-btob-llmo-taisaku/",
  surmado: "https://www.surmado.com/ja/blog/industry-b2b-industrial",
  jinrai: "https://jinrai.co.jp/blog/2026/05/27/manufacturing-llmo-ai-suppliers/",
  eseospace: "https://eseospace.com/blog/geo-for-manufacturers/",
  npws: "https://www.npws.net/blog/ai-search-manufacturing",
  weidert: "https://www.weidert.com/blog/aeo-website-optimization",
  oneims: "https://oneims.com/blog/why-industrial-product-pages-stay-invisible-to-ai-and-5-fixes-you-can-make-this-week",
};

const TABLE_JA = `<!-- 仕様表は画像にせず、HTMLの表で書きます。値と単位と条件を別の列に -->
<table>
  <caption>GM-40A の主な仕様（2026年11月 改訂）</caption>
  <thead>
    <tr><th>項目</th><th>値</th><th>単位</th><th>条件・備考</th></tr>
  </thead>
  <tbody>
    <tr><td>定格出力</td><td>40</td><td>W</td><td>連続定格</td></tr>
    <tr><td>電源電圧</td><td>24</td><td>V DC</td><td>許容範囲 ±10%</td></tr>
    <tr><td>定格トルク</td><td>1.2</td><td>N·m</td><td>減速比 1/10 のとき</td></tr>
    <tr><td>外形寸法（幅×高さ×奥行き）</td><td>56 × 56 × 118</td><td>mm</td><td>軸を除く</td></tr>
    <tr><td>使用周囲温度</td><td>0〜40</td><td>℃</td><td>結露しないこと</td></tr>
    <tr><td>保護等級</td><td>IP65</td><td>—</td><td>ケーブル出口を含む</td></tr>
  </tbody>
</table>`;

const TABLE_EN = `<!-- Write the spec table as an HTML table, not an image. Value, unit and conditions in separate columns -->
<table>
  <caption>GM-40A key specifications (revised November 2026)</caption>
  <thead>
    <tr><th>Item</th><th>Value</th><th>Unit</th><th>Conditions / notes</th></tr>
  </thead>
  <tbody>
    <tr><td>Rated output</td><td>40</td><td>W</td><td>Continuous rating</td></tr>
    <tr><td>Supply voltage</td><td>24</td><td>V DC</td><td>Tolerance ±10%</td></tr>
    <tr><td>Rated torque</td><td>1.2</td><td>N·m</td><td>At 1:10 reduction ratio</td></tr>
    <tr><td>Dimensions (W × H × D)</td><td>56 × 56 × 118</td><td>mm</td><td>Excluding shaft</td></tr>
    <tr><td>Ambient operating temperature</td><td>0–40</td><td>°C</td><td>Non-condensing</td></tr>
    <tr><td>Ingress protection</td><td>IP65</td><td>—</td><td>Including cable exit</td></tr>
  </tbody>
</table>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します（Nurevo 0.9.2）。
// 製品ページ（投稿タイプ product_model）に、価格を持たない Product を足します。
// 値はカスタムフィールド（ACF など）から読み、ページの仕様表と同じ値だけを出します。
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_singular('product_model')) {
        return $bundle;
    }
    $id = get_queried_object_id();
    $node = array(
        '@type'        => 'Product',
        '@id'          => get_permalink($id) . '#product',
        'name'         => get_the_title($id),
        'url'          => get_permalink($id),
        'description'  => wp_strip_all_tags(get_the_excerpt($id)),
        'model'        => get_post_meta($id, 'model_number', true),
        'mpn'          => get_post_meta($id, 'model_number', true),
        'manufacturer' => array('@id' => $bundle['org_id']),
        'brand'        => array('@id' => $bundle['org_id']),
    );
    // 仕様：spec_rows に「項目|値|UN/CEFACT の単位コード」を1行ずつ入れておく例
    $rows = array_filter(array_map('trim', explode("\\n", (string) get_post_meta($id, 'spec_rows', true))));
    foreach ($rows as $row) {
        $parts = array_map('trim', explode('|', $row));
        if (count($parts) < 2) {
            continue;
        }
        $prop = array('@type' => 'PropertyValue', 'name' => $parts[0], 'value' => $parts[1]);
        if (!empty($parts[2])) {
            $prop['unitCode'] = $parts[2];
        }
        $node['additionalProperty'][] = $prop;
    }
    $bundle['extra'][] = $node;
    return $bundle;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin (Nurevo 0.9.2).
// Adds a Product with no price to product pages (post type product_model).
// Values come from custom fields (ACF or similar); publish only values that
// also appear in the page's spec table.
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_singular('product_model')) {
        return $bundle;
    }
    $id = get_queried_object_id();
    $node = array(
        '@type'        => 'Product',
        '@id'          => get_permalink($id) . '#product',
        'name'         => get_the_title($id),
        'url'          => get_permalink($id),
        'description'  => wp_strip_all_tags(get_the_excerpt($id)),
        'model'        => get_post_meta($id, 'model_number', true),
        'mpn'          => get_post_meta($id, 'model_number', true),
        'manufacturer' => array('@id' => $bundle['org_id']),
        'brand'        => array('@id' => $bundle['org_id']),
    );
    // Specs: one "item|value|UN/CEFACT unit code" per line in spec_rows
    $rows = array_filter(array_map('trim', explode("\\n", (string) get_post_meta($id, 'spec_rows', true))));
    foreach ($rows as $row) {
        $parts = array_map('trim', explode('|', $row));
        if (count($parts) < 2) {
            continue;
        }
        $prop = array('@type' => 'PropertyValue', 'name' => $parts[0], 'value' => $parts[1]);
        if (!empty($parts[2])) {
            $prop['unitCode'] = $parts[2];
        }
        $node['additionalProperty'][] = $prop;
    }
    $bundle['extra'][] = $node;
    return $bundle;
});`;

const FOOT_JA = "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google、Google 検索はGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。記事中の他社名は、各社の記事の内容を説明するためにだけ使っています。Nurevoはこれらの企業・団体と提携・承認関係にありません。記事中の型番・仕様の値はすべて説明のための例です。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Google Search of Google LLC. WordPress is a trademark of the WordPress Foundation. Other company names are used only to describe what their articles say. Nurevo is not affiliated with or endorsed by these companies or organizations. All model numbers and spec values in this guide are examples.";

export default {
  slug: "manufacturer-product-spec-pages-ai-search",
  targetQueries: [
    "製造業 製品ページ AI検索 対策",
    "メーカー 仕様表 LLMO 型番",
    "部品メーカー ChatGPT 製品 表示",
    "manufacturer product page AI search",
    "industrial spec sheet GEO part numbers",
    "B2B product specifications ChatGPT visibility",
  ],
  related: ["gated-content-whitepaper-ai-search", "agency-pdf-to-html-ai-search", "ec-product-variants-specs-ai-search", "b2b-saas-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "製造業の製品ページのAI検索対策：型番・仕様・規格の書き方 | Nurevo",
      description: "AIは「幅60mm以下でIP65のモーター」のような条件で製品を探します。型番ごとのページに仕様を単位と条件つきの表で書き、規格・CAD・生産終了の情報を本文に出す手順をまとめました。",
      h1: "製造業の製品ページのAI検索対策：型番・仕様・対応規格・生産終了をAIに正しく読ませる手順",
      lead: "メーカーの製品がAIの答えに出るかどうかは、型番ごとのページに、仕様が単位と条件つきの文字の表で書かれているかでほぼ決まります。ChatGPT や Perplexity は「24V で幅60mm以下、IP65 のギアモーター」のような条件つきの質問に、読める本文から答えるので、カタログPDFや画像の表にしか仕様がないと候補に入りません。この記事では、型番ページに置く事実、仕様表・規格の書き方、カタログPDFとCADの扱い、生産終了品と後継機、価格を出さない製品の構造化データ、WordPress での手順を、製造業のサイト向けにまとめます。AIの回答は日によって変わるので出典になる保証はありませんが、「読めないから使われない」という原因はページの側でなくせます。",
      intro: [
        "作成日：2026年12月6日（JST）。schema.org の型と項目は [schema-dts 2.1.0](" + SRC.schemaDts + ") で、JISマークの制度は経済産業省のページ（2026年3月4日更新）で、2026年12月6日に確かめました。記事中の型番（GM-40A など）と仕様の値はすべて説明のための例です。",
        "この記事は、部品・機械・材料のメーカーが自社サイトの製品ページを整えることに絞ります。ネットショップの色・サイズのバリエーションは[商品のバリエーションの記事](/guide/ec-product-variants-specs-ai-search)、資料請求フォームの前に何を出すかは[ホワイトペーパーの記事](/guide/gated-content-whitepaper-ai-search)、既存のPDFをHTMLにする作業は[PDFをHTMLにする記事](/guide/agency-pdf-to-html-ai-search)にまとめました。",
      ],
      sections: [
        {
          heading: "AIに聞かれる製造業の質問は「条件つき」",
          paragraphs: [
            "設計や購買の担当者がAIに聞くのは、「おすすめのモーターは？」より、寸法・電圧・環境・規格を指定した質問です。外注先を探す手段としての検索は以前から大きく、MONOist の記事はテクノポートの2024年5月の調査として、外注先を探すときに検索エンジンを使う人が54.1%だったと紹介しています（[MONOist](" + SRC.monoist + ")）。その調べ方がAIに移ると、条件をそのまま入れた質問になります。答えに必要なのは、条件に当てはまるかを判断できる事実です。",
          ],
          table: {
            head: ["質問の例", "答えに必要な事実", "よくある欠け"],
            rows: [
              ["「24V で幅60mm以下、IP65 のギアモーターは？」", "電源電圧・外形寸法・保護等級を数字で", "寸法がPDFの図面にしかない"],
              ["「GM-30 の後継機は？」", "生産終了の時期と後継の型番、違い", "旧型番のページを消している"],
              ["「この部品は RoHS 指令に対応している？」", "対応の範囲と、確認できる書類", "「環境に配慮」とだけ書いている"],
              ["「◯◯の交換用のベルトは？」", "対応する本体の型番の一覧", "対応表が画像"],
              ["「−20℃で使える◯◯は？」", "使用温度の範囲と条件", "「寒冷地対応」とだけ書いている"],
              ["「◯◯の CAD データはある？」", "ファイル形式と入手方法", "ログインの先に何があるか書いていない"],
            ],
          },
          after: [
            "どの質問も、答えは「はい・いいえ」と「どの型番か」です。AIは数字と型番が文字で書かれたページを材料にするので、製品の魅力を説明する文章より、条件に照らせる事実を先に置くことが大事です。",
          ],
        },
        {
          heading: "上位の記事を読んで分かった、足りない点",
          paragraphs: [
            "この記事を書く前に、「製造業 製品ページ AI検索」「製造業 LLMO」「manufacturer product page AI search」「industrial spec sheet GEO」などで上位の記事を日本語・英語あわせて13本選び、10本を読みました（3本は転送先が別のサイトか本文が取得できず）。[Uravation の記事](" + SRC.uravation + ")はカタログPDFとHTMLの使い分け、[Surmado の記事](" + SRC.surmado + ")は仕様を先に置く製品ページの例、英語の [eSEOspace の記事](" + SRC.eseospace + ")は PDF・識別子・原産国の表示の注意を、一次資料を引いて詳しく書いています。共通して足りなかったのは次の点です。",
          ],
          list: [
            "「仕様表を載せる」とあっても、単位・測定条件・公差・範囲をどう書くかの具体例がない",
            "価格を公開しない製品の構造化データの例（JSON-LD）がない。項目名を並べるだけの記事が多い（例：[仁頼の記事](" + SRC.jinrai + ")）",
            "「準拠」「適合」「認証取得」の書き分けや、持っていない認証を構造化データに書かない注意が、日本語の記事にはない",
            "生産終了品と後継機の扱いが、失敗例の1行か、まったくない",
            "WordPress で型番ページを作る手順や、仕様をカスタムフィールドから構造化データに出す方法がない",
            "数字の多くが売り手の自社データか出典のない値で（例：[OneIMS の記事](" + SRC.oneims + ")の調査は自社のもの）、自社で測る方法がない",
          ],
        },
        {
          heading: "型番ごとに1ページ：最初に置く8つの事実",
          paragraphs: [
            "AIが「GM-40A」と聞かれたとき、シリーズのページに10機種がまとめて載っていると、どの値がどの型番のものか読み違えることがあります。主要な型番には1つずつURLを持たせ、シリーズのページからリンクします。型番が数百ある部品は、シリーズのページに型番ごとの比較表を置き、売れ筋や問い合わせの多い型番から個別のページを作ります。",
          ],
          table: {
            head: ["項目", "書き方の例", "よくある失敗"],
            rows: [
              ["型番と製品名", "小型ギアモーター GM-40A（型番の読み方の説明へのリンク）", "見出しが「高性能モーター」だけ"],
              ["1文の説明", "24V DC・40W の小型ギアモーター。搬送装置の駆動向け", "「業界最高クラス」などの形容だけ"],
              ["主な仕様（5〜8項目）", "出力・電圧・トルク・寸法・質量・使用温度・保護等級", "全仕様がPDFにしかない"],
              ["用途と使えない用途", "屋内の搬送装置向け。食品に直接触れる場所には不可", "用途の写真だけ"],
              ["対応規格・認証", "CE マーキング（自己宣言）、RoHS 指令対応（適合宣言書あり）", "マークの画像だけ"],
              ["発売と状態", "2024年4月発売、現行品", "生産終了でもページが変わらない"],
              ["入手方法", "直販・代理店・納期の目安・最小発注数（決まっていれば）", "「お問い合わせください」だけ"],
              ["資料", "仕様書PDF・2D/3D CAD（STEP・DXF）・取扱説明書、版と日付", "どの形式があるか書いていない"],
            ],
          },
          after: [
            "価格は公開しなくてもかまいません。公開しない場合も、「価格はお見積もり。数量・オプションで変わります。目安は◯営業日で回答」と、決まり方と問い合わせの先を書くと、AIは「価格は問い合わせ」と正しく答えられます。",
          ],
        },
        {
          heading: "仕様表の書き方：値・単位・条件を分ける",
          paragraphs: [
            "仕様表は画像やPDFにせず、HTMLの表で書きます。AIは表の行を読んで値を取り出すので、1つのセルに値と条件を詰め込むより、値・単位・条件を別の列に分けたほうが読み違えません。",
          ],
          list: [
            "単位は必ず書く。mm と inch、N·m と kgf·cm のように複数の単位系がある業界では、主な単位で書き、もう一方を括弧で添える",
            "条件を書く。トルクなら減速比、寿命なら負荷と温度、精度なら測定方法。条件のない数字は比べられない",
            "範囲と公差を書き分ける。「0〜40℃」（使える範囲）と「±0.01mm」（ばらつき）は意味が違う",
            "「最大」「標準」「定格」を区別する。最大値だけを書くと、AIが通常の値として答えることがある",
            "シリーズの比較表は、行を型番、列を項目にし、型番が違えば値も行ごとに書く（「同上」「—」を多用しない）",
            "改訂日を表の上に書く。仕様を変えたら、ページ・PDF・代理店に渡すデータを同じ日に直す",
          ],
          code: TABLE_JA,
        },
        {
          heading: "対応規格・認証の書き方：持っているものだけ、範囲と書類つきで",
          paragraphs: [
            "規格や認証は、AIが「この条件を満たすか」を判断する材料です。同時に、事実と違う書き方をすると、AIがそのまま答えてしまいます。たとえば JISマークは、国に登録された第三者の認証機関から認証を受けて表示できる制度です（[経済産業省：JISマーク制度について](" + SRC.jisMark + ")）。「JIS 規格の試験方法で測った」ことと、「JISマークの認証を受けている」ことは違います。",
          ],
          table: {
            head: ["書き方", "意味", "本文に添えるもの"],
            rows: [
              ["◯◯の認証を取得", "第三者の機関から認証を受けている", "認証機関・認証番号・対象の型番"],
              ["◯◯に適合（自己宣言）", "自社で確認し、宣言している", "適合宣言書の有無と入手方法"],
              ["◯◯の試験方法で測定", "測り方として規格を使っている", "測定条件と結果"],
              ["◯◯相当", "同等と自社が判断している", "何を比べてそう判断したか。誤解を招くなら使わない"],
            ],
          },
          after: [
            "認証には対象の型番と有効期限があります。シリーズの一部の型番だけが認証を受けているなら、型番ごとのページにだけ書きます。会社として取得している ISO 9001 などのマネジメントシステムの認証は、製品の認証とは別なので、会社概要や品質のページに書き、製品が認証を受けたように見える書き方は避けます。",
          ],
        },
        {
          heading: "カタログPDF・CAD・取扱説明書の扱い",
          paragraphs: [
            "カタログPDFや仕様書を消す必要はありません。PDFは印刷や社内の稟議で使われます。大事なのは、AIに答えてほしい事実（主な仕様・対応規格・用途）を、PDFだけでなく製品ページの本文にも書くことです。PDFの中身をそのまま全部HTMLにする必要はなく、主な項目をページに出し、全部はPDFで、という分け方でかまいません。",
          ],
          list: [
            "PDFへのリンクには、資料の名前・版・発行日・ページ数を文字で書く（例：GM-40A 仕様書 第3版 2026年11月 PDF 4ページ）",
            "PDFのファイル名に型番と版を入れる（gm-40a-spec-v3.pdf）。古い版を同じURLで上書きするなら、ページの版の表記も同じ日に直す",
            "CAD は、ログインや登録の先にあっても、ページの本文に「2D：DXF・PDF／3D：STEP・IGES」のように形式を書く。AIは「CAD はあるか」に答えられる",
            "取扱説明書・保守部品の一覧は、問い合わせの多い項目（設置の条件・交換の目安）だけでもHTMLにする",
            "画像の寸法図には、主な寸法を本文にも書く。画像の中の数字はAIが読み取らないことがある",
          ],
          after: [
            "資料をフォームの奥に置く場合の判断は[ホワイトペーパーの記事](/guide/gated-content-whitepaper-ai-search)、既存のPDFをHTMLにするときの元のPDFの扱いは[PDFをHTMLにする記事](/guide/agency-pdf-to-html-ai-search)を見てください。",
          ],
        },
        {
          heading: "生産終了品と後継機：ページを消さずに切り替える",
          paragraphs: [
            "製造業の製品は長く使われるので、生産終了した型番を探す人がいます。旧型番のページを消すと、AIは古い情報（他社のサイトや中古の出品）から答えるか、「情報がない」と答えます。ページは残し、状態を切り替えます。",
          ],
          table: {
            head: ["時期", "ページで変えること"],
            rows: [
              ["生産終了の告知", "ページの最初に「2027年3月 生産終了予定。後継機：GM-40B」と書き、後継機のページへリンク"],
              ["生産終了後", "見出しに「生産終了品」を足す。最終の仕様表と資料は残す"],
              ["保守の期間", "補修部品の供給期限、修理の受付期限を書く（決まっていれば）"],
              ["後継機との違い", "取り付け寸法・電気の仕様・性能の差を表で。そのまま置き換えられるかを書く"],
              ["後継機のページ", "「GM-40A の後継機」と書き、旧型番からの置き換えの注意を載せる"],
            ],
          },
          after: [
            "旧型番のページを後継機へ転送（301）すると、旧型番の仕様を探す人とAIが情報にたどり着けません。転送は、旧型番のページを残す価値がない場合（ほとんど同じ製品の名前を変えただけ）に限ります。schema.org の Product には「後継機」を表す項目がないので、後継機の関係は本文とリンクで示します。",
          ],
        },
        {
          heading: "代理店・商社・カタログサイトと値をそろえる",
          paragraphs: [
            "製造業の製品は、メーカーのサイトより、代理店・商社・部品のカタログサイトのページが多く出回ります。AIはそれらも読むので、値が食い違うとどれかを答えに使います。",
          ],
          list: [
            "代理店に渡す製品データ（型番・仕様・画像・資料のURL）を1つの表で管理し、改訂のたびに同じ表を送る",
            "製品ページに「取り扱い代理店」の一覧と、代理店のページへのリンクを置く（AIが「どこで買えるか」に答えやすくなる）",
            "代理店のページに古い仕様が残っていたら、改訂日を添えて直しを頼む",
            "旧社名・旧ブランド名で出回っている型番は、製品ページに旧名を1行書く",
          ],
        },
        {
          heading: "構造化データ：価格を出さない Product の書き方",
          paragraphs: [
            "Google は、AI機能に出るために特別な構造化データは要らないとしています（[Google：AI 機能とウェブサイト](" + SRC.googleAiJa + ")）。構造化データは、本文に書いた事実を機械が読み違えにくくする補いです。価格を公開しない製品でも、[Product](" + SRC.product + ") に型番と仕様を書けます。Google のリッチリザルトに表示されるかどうかは Google の商品の構造化データの条件によるので、この記事では扱いません。目的は、本文の仕様表と同じ値を、取り違えにくい形で出すことです。",
          ],
          list: [
            "[mpn](" + SRC.mpn + ")：メーカーの部品番号（Manufacturer Part Number）。自社の型番を入れる",
            "model：型番。schema.org は、mpn や GTIN などの識別子もあわせて出すことを勧めている",
            "additionalProperty：仕様の1項目ずつを [PropertyValue](" + SRC.propertyValue + ") で。unitCode には UN/CEFACT の3文字の単位コード（W なら WTT、mm なら MMT）を入れ、標準のコードがなければ unitText に単位を書く",
            "[hasCertification](" + SRC.hasCertification + ")：認証。認証機関（issuedBy）や認証番号（certificationIdentification）を書ける。持っている認証だけを書く",
            "[isAccessoryOrSparePartFor](" + SRC.spare + ")：交換部品・付属品なら、対応する本体の製品を指す",
            "offers：価格を公開しないなら出さない。値段のない offers を作らない",
          ],
          after: [
            "Nurevo は、サイトの種類を「B2B / SaaS」にすると、会社を Organization として出し、設定画面で入れたサービス（名前・1文の説明・ページのURL）を Service として出します。WooCommerce を使っていないサイトの製品ページに Product は作らないので、製品の Product は次のフィルターで足すか、SEOプラグインの機能で出します。フィルターで足した Product は、Nurevo の会社のデータ（@id）を manufacturer として指すので、1つのページの中で会社と製品がつながります。",
          ],
          code: PHP_JA,
        },
        {
          heading: "WordPress での手順",
          list: [
            "1. 製品のための投稿タイプ（例：product_model）を作り、型番ごとに1ページにする（Custom Post Type UI などのプラグインでも作れる）",
            "2. カスタムフィールドに、型番・仕様の行・状態（現行・生産終了予定・生産終了）・後継機・資料のURLを持たせる",
            "3. テンプレートで、ページの最初に型番・1文の説明・主な仕様の表・対応規格・状態・入手方法を出す（仕様表はカスタムフィールドからHTMLの表で）",
            "4. 抜粋に「何の製品で、主な仕様は何か」を1〜2文で書く（上のフィルターの description と、llms.txt の要約に使える）",
            "5. 上のフィルターで Product を足し、ページのソースで application/ld+json の値が表と同じかを確かめる",
            "6. Nurevo の設定でサイトの種類を「B2B / SaaS」にし、サービスに製品のシリーズ（またはカテゴリー）とそのページのURLを入れる",
            "7. Nurevo の llms.txt は、公開中の固定ページと投稿を更新の新しい順に30件まで並べ、独自の投稿タイプは載せない。製品ページを載せたいときは webmcp_canary_llms_txt_lines フィルターで、シリーズのページや主要な型番を足す（書き方は[ホワイトペーパーの記事](/guide/gated-content-whitepaper-ai-search)のフィルターの例と同じ）",
          ],
          after: [
            "製品のよくある質問（納期の目安・最小発注数・特注の可否・保守の期間）は、Nurevo の投稿ごとのパネルにそのページだけのQ&Aとして入れ、Nurevo FAQ ブロックで表示すると、見えている質問だけが FAQPage になります。robots.txt で OAI-SearchBot や PerplexityBot を止めていないかも確かめてください（[OpenAI：クローラーの概要](" + SRC.openaiBots + ")、[robots.txt の記事](/guide/robots-txt-ai-crawlers)）。",
          ],
        },
        {
          heading: "効果の測り方：型番と条件で聞いて記録する",
          paragraphs: [
            "製造業の問い合わせは検討の期間が長く、AIで調べた人が後日、電話や代理店経由で来ることもあります。アクセス数だけでなく、次の4つを月ごとに並べます。",
          ],
          table: {
            head: ["見るもの", "どこで見るか", "読み方"],
            rows: [
              ["決めた質問へのAIの答え", "型番の質問・条件の質問・後継機の質問を5〜10問、月に1回聞いて答えと出典URLを記録", "自社の製品ページが出典に出るか、値が正しいか"],
              ["AIからの訪問", "GA4 の参照元（chatgpt.com・perplexity.ai など）", "ChatGPT の検索からの訪問には utm_source=chatgpt.com が付く（[OpenAI：パブリッシャー向けFAQ](" + SRC.openaiFaq + ")）"],
              ["資料・CAD のダウンロード", "GA4 のイベント、CAD の配布の管理画面", "型番ページを整えた前後で比べる"],
              ["「何で知りましたか」の回答", "問い合わせフォームに「AI（ChatGPTなど）」の選択肢を足す", "サイトを経由しない認知も拾える"],
            ],
          },
          after: [
            "AIの回答は日によって変わるので、1回の結果ではなく記録の並びで判断してください。Nurevo の Pro プラン（月14,800円〜）では、決めた質問への Perplexity での登場率を定期的に計測できます（ChatGPT は設定され次第）。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめました。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "主要な型番に、1つずつURLがある",
            "型番ページの最初に、1文の説明と主な仕様の表がある",
            "仕様表がHTMLの表で、値・単位・条件が分かれている",
            "最大・標準・定格、範囲と公差を書き分けている",
            "対応規格・認証は持っているものだけを、範囲と書類（認証番号・適合宣言書）つきで書いている",
            "PDF・CAD のリンクに、資料の名前・版・日付・形式が文字で書いてある",
            "生産終了品のページを残し、後継機と違いを書いている",
            "代理店に渡す製品データとページの値が同じ",
            "構造化データの値が仕様表と同じで、価格のない offers を作っていない",
            "型番と条件の質問へのAIの答えを、月ごとに記録している",
          ],
        },
      ],
      faqs: [
        { q: "製品の価格を公開しないとAIに出ませんか？", a: "価格がなくても、型番・仕様・用途・対応規格が本文にあれば、条件に合う製品として答えに使われる材料になります。価格を出さない場合は、見積もりで決まること、何で変わるか、回答の目安を書いておくと、AIが「価格は問い合わせ」と正しく答えられます。" },
        { q: "カタログPDFは削除してHTMLだけにしたほうがよいですか？", a: "削除する必要はありません。PDFは印刷や社内の検討で使われます。主な仕様・対応規格・用途を製品ページの本文に書き、全部の内容はPDFで配る、という分け方で十分です。PDFのリンクには版と日付を書いてください。" },
        { q: "型番が数百ある場合、全部に個別ページが必要ですか？", a: "最初から全部でなくてかまいません。シリーズのページに型番ごとの比較表を置き、問い合わせや売れ筋の多い型番から個別のページを作ります。比較表は、型番ごとに行を分け、値を省略せずに書くと、AIが型番と値を取り違えにくくなります。" },
        { q: "CAD データはAIに読ませる必要がありますか？", a: "CAD のファイルそのものをAIに読ませる必要はありません。どの形式（2D の DXF、3D の STEP など）があり、どうすれば手に入るかを本文に書けば、「CAD はあるか」という質問に答えられます。" },
        { q: "生産終了した製品のページは削除してよいですか？", a: "残すことをおすすめします。旧型番を探す人は多く、ページがないとAIは他のサイトの古い情報から答えます。生産終了の時期、後継機、違い、保守の期間を書いて切り替えてください。" },
        { q: "「◯◯規格相当」と書いてもよいですか？", a: "何を比べてそう判断したかを書けないなら、避けたほうが安全です。AIは「相当」を「対応している」と要約することがあります。認証を受けているのか、自社で適合を確認したのか、試験方法として規格を使ったのかを書き分けてください。" },
        { q: "SEO SIMPLE PACK や VK All in One Expansion Unit と一緒に使えますか？", a: "Nurevo 0.9.1 から、どちらとも構造化データが重ならない形で併用できます。製品の Product を自分で足す場合は、ページのソースで application/ld+json を見て、Product が1つだけ出ているかを確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "製品ページがAIに読める形か確かめる",
        body: "無料チェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの設定の状態が分かります。WordPressなら無料のプラグインで、会社の情報・サービス・FAQを構造化データにし、llms.txt を出せます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "Manufacturer Spec Pages for AI Search | Nurevo",
      description: "AI finds products by condition, like a 24 V gear motor under 60 mm wide with IP65. Give each model a page with a text spec table, standards, CAD and end-of-life facts.",
      h1: "Manufacturer product pages and AI search: getting model numbers, specs, standards and end-of-life status read correctly",
      lead: "Whether a manufacturer's products show up in AI answers comes down largely to one thing: does each model have a page with its specs written as a text table, with units and conditions? ChatGPT and Perplexity answer conditional questions such as \"a 24 V gear motor under 60 mm wide with IP65\" from text they can read, so a product whose specs live only in a catalogue PDF or an image of a table never becomes a candidate. This guide covers the facts to put on each model page, how to write the spec table and standards, catalogue PDFs and CAD, discontinued models and successors, structured data for products with no public price, and the WordPress steps. AI answers change from day to day, so nothing guarantees a citation, but you can remove the most basic reason you are never cited: AI simply can't read your specs.",
      intro: [
        "Written December 6, 2026 (JST). schema.org types and properties were checked in [schema-dts 2.1.0](" + SRC.schemaDts + ") and Japan's JIS mark scheme on the Ministry of Economy, Trade and Industry page (updated March 4, 2026), both on December 6, 2026. All model numbers (such as GM-40A) and spec values in this guide are examples.",
        "This guide is for makers of parts, machinery and materials who want to fix the product pages on their own site. For colour and size variants in an online shop, see [the product variants guide](/guide/ec-product-variants-specs-ai-search). For what to publish above a lead form, see [the gated content guide](/guide/gated-content-whitepaper-ai-search). For converting existing PDFs, see [the PDF to HTML guide](/guide/agency-pdf-to-html-ai-search).",
      ],
      sections: [
        {
          heading: "Manufacturing questions come with conditions",
          paragraphs: [
            "Engineers and buyers rarely ask AI \"What's a good motor?\". They ask with dimensions, voltage, environment and standards attached. Search has long been a main way to find suppliers: MONOist reports a May 2024 Technoport survey in Japan in which 54.1% of respondents used search engines to find outsourcing partners ([MONOist](" + SRC.monoist + "), Japanese). When that research moves to AI, the conditions go straight into the question, and the answer needs facts that show whether a product meets them.",
          ],
          table: {
            head: ["Example question", "Facts the answer needs", "What's often missing"],
            rows: [
              ["\"A 24 V gear motor under 60 mm wide with IP65?\"", "Supply voltage, dimensions and IP rating as numbers", "Dimensions only in a PDF drawing"],
              ["\"What replaced the GM-30?\"", "When it was discontinued, the successor model, the differences", "The old model's page was deleted"],
              ["\"Is this part RoHS compliant?\"", "The scope of compliance and the document that proves it", "Only \"environmentally friendly\""],
              ["\"Replacement belt for model X?\"", "The list of compatible main units", "The compatibility chart is an image"],
              ["\"A sensor that works at −20 °C?\"", "The operating temperature range and conditions", "Only \"suitable for cold climates\""],
              ["\"Is there CAD for this?\"", "File formats and how to get them", "No word on what's behind the login"],
            ],
          },
          after: [
            "Every one of these answers is \"yes or no\" plus \"which model\". AI builds answers from pages where numbers and model numbers are written as text, so facts that can be checked against conditions should come before copy about why the product is great.",
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            "Before writing this, we picked 13 top-ranking articles in English and Japanese for queries such as \"manufacturer product page AI search\", \"industrial spec sheet GEO\" and their Japanese equivalents, and read 10 (three redirected to other sites or returned no body). [eSEOspace's article](" + SRC.eseospace + ") is the most thorough in English on PDFs, identifiers and origin claims, citing primary sources; [New Perspective](" + SRC.npws + ") lists ten page types to rewrite; [Weidert](" + SRC.weidert + ") offers a useful reader-mode test. In Japanese, [Uravation](" + SRC.uravation + ") covers PDFs versus HTML well and [Surmado](" + SRC.surmado + ") shows a spec-first page layout. The common gaps were:",
          ],
          list: [
            "\"Add a spec table\" without examples of how to write units, test conditions, tolerances and ranges",
            "No JSON-LD example for a product with no public price; most list property names only",
            "Little on wording standards claims (certified, conforms, tested to) or on not marking up certifications you don't hold",
            "Discontinued models and successors get one line in a list of mistakes, or nothing",
            "No WordPress steps for model pages, or for outputting specs from custom fields as structured data",
            "Many figures are vendor data or unsourced (the survey in [OneIMS's article](" + SRC.oneims + ") is its own), and there is no way to measure for yourself",
          ],
        },
        {
          heading: "One page per model: eight facts to put first",
          paragraphs: [
            "If a series page lists ten models together, AI asked about \"GM-40A\" can attach a value to the wrong model. Give each main model its own URL and link to it from the series page. For parts with hundreds of variants, put a model-by-model comparison table on the series page and create individual pages starting with the models people ask about most.",
          ],
          table: {
            head: ["Item", "Example", "Common mistake"],
            rows: [
              ["Model number and name", "GM-40A compact gear motor (link to how to read model codes)", "Heading says only \"High-performance motor\""],
              ["One-sentence description", "A 24 V DC, 40 W compact gear motor for conveyor drives", "Only adjectives like \"industry-leading\""],
              ["Key specs (5–8 items)", "Output, voltage, torque, dimensions, mass, operating temperature, IP rating", "All specs only in a PDF"],
              ["Uses, and where not to use it", "For indoor conveyors; not for direct food contact", "Only application photos"],
              ["Standards and certifications", "CE marking (self-declared), RoHS compliant (declaration available)", "Only logo images"],
              ["Launch and status", "Launched April 2024, current model", "The page doesn't change when it's discontinued"],
              ["How to buy", "Direct or via distributors, typical lead time, minimum order (if set)", "Only \"Contact us\""],
              ["Documents", "Spec sheet PDF, 2D/3D CAD (STEP, DXF), manual, with edition and date", "No word on which formats exist"],
            ],
          },
          after: [
            "You don't have to publish prices. If you don't, say how pricing works and where to ask: \"Price on quotation; varies with quantity and options; we reply within N business days.\" Then AI can correctly say the price is on request.",
          ],
        },
        {
          heading: "Writing the spec table: separate value, unit and conditions",
          paragraphs: [
            "Write the spec table as an HTML table, not an image or a PDF. AI pulls values out of table rows, so value, unit and conditions in separate columns are read more reliably than one cell packed with all three.",
          ],
          list: [
            "Always give units. In industries with two unit systems (mm and inches, N·m and lbf·in), use your main one and add the other in brackets",
            "State conditions: reduction ratio for torque, load and temperature for service life, the measuring method for accuracy. A number without conditions can't be compared",
            "Keep ranges and tolerances apart: \"0–40 °C\" (operating range) and \"±0.01 mm\" (variation) mean different things",
            "Distinguish maximum, typical and rated. If you give only the maximum, AI may quote it as the normal value",
            "In series comparison tables, use a row per model and a column per item, and write each model's values out (avoid \"same as above\" and dashes)",
            "Put the revision date above the table. When a spec changes, update the page, the PDF and the data you send distributors on the same day",
          ],
          code: TABLE_EN,
        },
        {
          heading: "Standards and certifications: only what you hold, with scope and documents",
          paragraphs: [
            "Standards and certifications are how AI decides whether a product meets a condition, and an inaccurate claim gets repeated in answers just as it is written. In Japan, for example, the JIS mark may be displayed only after certification by a third-party body registered with the government ([METI: JIS mark scheme](" + SRC.jisMark + "), Japanese). \"Measured using a JIS test method\" and \"JIS mark certified\" are different claims, and the same distinction applies to other national and international schemes.",
          ],
          table: {
            head: ["Wording", "What it means", "What to add on the page"],
            rows: [
              ["Certified to X", "A third-party body has certified it", "Certifying body, certificate number, models covered"],
              ["Conforms to X (self-declared)", "You have checked and declared it yourself", "Whether a declaration of conformity is available, and how to get it"],
              ["Tested to X", "You use the standard as a test method", "Test conditions and results"],
              ["Equivalent to X", "Your own judgement of equivalence", "What you compared; drop it if it could mislead"],
            ],
          },
          after: [
            "Certifications cover specific models and expire. If only some models in a series are certified, say so on those model pages only. Company-level management system certifications such as ISO 9001 are not product certifications; put them on your company or quality page and avoid wording that makes a product look certified.",
          ],
        },
        {
          heading: "Catalogue PDFs, CAD and manuals",
          paragraphs: [
            "You don't need to delete catalogue PDFs or spec sheets; people print them and pass them around for approval. What matters is that the facts you want AI to answer with (key specs, standards, uses) are also in the product page text, not only in the PDF. You don't have to turn the whole PDF into HTML: key items on the page, everything in the PDF, is a fine split.",
          ],
          list: [
            "Label PDF links with the document name, edition, date and page count (e.g. GM-40A spec sheet, 3rd edition, November 2026, PDF, 4 pages)",
            "Put the model and edition in the file name (gm-40a-spec-v3.pdf). If you overwrite an old edition at the same URL, update the edition on the page the same day",
            "Even if CAD sits behind a login or registration, say on the page which formats exist (\"2D: DXF, PDF / 3D: STEP, IGES\"), so AI can answer \"is there CAD?\"",
            "Turn at least the most-asked parts of manuals and spare parts lists (installation conditions, replacement intervals) into HTML",
            "If dimensions are in an image of a drawing, write the main ones in the text too. AI may not read numbers inside images",
          ],
          after: [
            "For deciding what stays behind a form, see [the gated content guide](/guide/gated-content-whitepaper-ai-search). For what to do with the old PDF after converting it, see [the PDF to HTML guide](/guide/agency-pdf-to-html-ai-search).",
          ],
        },
        {
          heading: "Discontinued models and successors: switch the page, don't delete it",
          paragraphs: [
            "Industrial products stay in service for years, so people look up discontinued models. Delete the old model's page and AI either answers from stale information elsewhere (other sites, used listings) or says it has nothing. Keep the page and change its status.",
          ],
          table: {
            head: ["Stage", "What changes on the page"],
            rows: [
              ["End-of-life notice", "At the top: \"Production ends March 2027. Successor: GM-40B\", with a link to the successor"],
              ["After discontinuation", "Add \"Discontinued\" to the heading; keep the final spec table and documents"],
              ["Support period", "Give the last date for spare parts and repairs (if decided)"],
              ["Differences from the successor", "A table of mounting dimensions, electrical specs and performance; say whether it's a drop-in replacement"],
              ["The successor's page", "Say \"Successor to GM-40A\" and note what to watch when replacing"],
            ],
          },
          after: [
            "Redirecting (301) the old model's page to the successor stops people and AI from finding the old specs. Redirect only when there is nothing worth keeping, for example when the product was simply renamed. schema.org's Product has no property for a successor, so show that relationship in the text and with links.",
          ],
        },
        {
          heading: "Match the numbers with distributors and catalogue sites",
          paragraphs: [
            "Industrial products often have more pages on distributor, trading company and parts catalogue sites than on the maker's own site. AI reads those too, and where values disagree it will use one of them.",
          ],
          list: [
            "Keep the product data you send distributors (models, specs, images, document URLs) in one sheet, and send the same sheet with each revision",
            "List your distributors on the product page with links to their pages (it helps AI answer \"where can I buy it?\")",
            "When a distributor page still shows old specs, ask for a correction and give the revision date",
            "If a model still circulates under a former company or brand name, mention the old name in one line on the product page",
          ],
        },
        {
          heading: "Structured data: a Product with no public price",
          paragraphs: [
            "Google says no special structured data is needed to appear in AI features ([Google: AI features and your website](" + SRC.googleAiEn + ")). Structured data only helps machines read the facts in your text correctly. Even without a public price, you can describe a model and its specs with [Product](" + SRC.product + "). Whether it qualifies for Google's rich results depends on Google's own product structured data rules, which this guide doesn't cover. The goal here is to publish the same values as your spec table in a form that can't be misread.",
          ],
          list: [
            "[mpn](" + SRC.mpn + "): the Manufacturer Part Number. Use your own model or part number",
            "model: the model identifier. schema.org recommends also giving strong identifiers such as mpn or GTIN",
            "additionalProperty: one [PropertyValue](" + SRC.propertyValue + ") per spec. Put the three-character UN/CEFACT code in unitCode (WTT for watts, MMT for millimetres), or the unit in unitText when there is no standard code",
            "[hasCertification](" + SRC.hasCertification + "): certifications, with the issuing body (issuedBy) and certificate number (certificationIdentification). Only ones you actually hold",
            "[isAccessoryOrSparePartFor](" + SRC.spare + "): for spare parts and accessories, point to the main product",
            "offers: leave it out if you don't publish a price. Don't create an offer with no price",
          ],
          after: [
            "With the site type set to \"B2B / SaaS\", Nurevo publishes your company as an Organization and the services you enter in Settings (name, one-sentence description, page URL) as Service nodes. It does not create Product nodes on product pages of sites without WooCommerce, so add the Product with the filter below or with your SEO plugin. A Product added this way points to Nurevo's company node (@id) as its manufacturer, so the company and the product are linked on the same page.",
          ],
          code: PHP_EN,
        },
        {
          heading: "Steps in WordPress",
          list: [
            "1. Create a post type for products (e.g. product_model), one page per model (a plugin such as Custom Post Type UI works)",
            "2. Give it custom fields for the model number, spec rows, status (current, end-of-life announced, discontinued), successor and document URLs",
            "3. In the template, show the model number, one-sentence description, key spec table, standards, status and how to buy at the top (render the spec table from the custom fields as an HTML table)",
            "4. Write a one- or two-sentence excerpt saying what the product is and its key specs (used as the description in the filter above and as the llms.txt summary)",
            "5. Add the Product with the filter above, and check in the page source that the application/ld+json values match the table",
            "6. In Nurevo's settings, set the site type to \"B2B / SaaS\" and enter your product series (or categories) as services with their page URLs",
            "7. Nurevo's llms.txt lists up to 30 published pages and posts, most recently modified first, and leaves out custom post types. To include product pages, add your series pages or main models with the webmcp_canary_llms_txt_lines filter (the same pattern as the filter in [the gated content guide](/guide/gated-content-whitepaper-ai-search))",
          ],
          after: [
            "Put common product questions (typical lead time, minimum order, custom builds, support period) into Nurevo's per-page panel as that page's own Q&A and show them with the Nurevo FAQ block, so only visible questions become FAQPage. Also check that robots.txt doesn't block OAI-SearchBot or PerplexityBot ([OpenAI: overview of crawlers](" + SRC.openaiBots + "), [robots.txt guide](/guide/robots-txt-ai-crawlers)).",
          ],
        },
        {
          heading: "Measuring it: ask by model and by condition, and keep a log",
          paragraphs: [
            "Industrial sales cycles are long, and someone who researched with AI may come back weeks later by phone or through a distributor. Track more than visits; put these four side by side each month.",
          ],
          table: {
            head: ["Metric", "Where", "How to read it"],
            rows: [
              ["AI answers to fixed questions", "Ask 5–10 questions monthly (by model, by condition, about successors); log answers and cited URLs", "Is your product page cited, and are the values right?"],
              ["Visits from AI", "GA4 referrers (chatgpt.com, perplexity.ai and others)", "Visits from ChatGPT search carry utm_source=chatgpt.com ([OpenAI: publishers FAQ](" + SRC.openaiFaq + "))"],
              ["Document and CAD downloads", "GA4 events, your CAD portal", "Compare before and after fixing model pages"],
              ["\"How did you hear about us?\"", "Add \"AI (ChatGPT etc.)\" as an option on your inquiry form", "Catches awareness that never passed through your site"],
            ],
          },
          after: [
            "AI answers change from day to day, so judge by the trend in your log, not a single check. Nurevo's Pro plan (from $99/month) measures how often you appear in Perplexity for the questions you choose (ChatGPT once configured). See [measuring AI visibility](/guide/measure-ai-visibility) for the full method.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Each main model has its own URL",
            "Each model page opens with a one-sentence description and a key spec table",
            "The spec table is an HTML table with value, unit and conditions separated",
            "Maximum, typical and rated values, and ranges and tolerances, are kept apart",
            "Only standards and certifications you hold are listed, with scope and documents (certificate number, declaration)",
            "PDF and CAD links state the document name, edition, date and format in text",
            "Discontinued models keep their pages, with the successor and the differences",
            "The data sent to distributors matches the page",
            "Structured data values match the spec table, and there are no offers without a price",
            "AI answers to model and condition questions are logged monthly",
          ],
        },
      ],
      faqs: [
        { q: "Will AI ignore our products if we don't publish prices?", a: "No. Without prices, the model number, specs, uses and standards in your page text are still material for answers about which product fits a need. If you don't publish prices, say that prices are quoted, what they depend on and how quickly you reply, so AI can correctly say the price is on request." },
        { q: "Should we delete catalogue PDFs and keep only HTML?", a: "There's no need. PDFs are printed and used in internal reviews. Put the key specs, standards and uses in the product page text and keep the full content in the PDF. Label PDF links with the edition and date." },
        { q: "We have hundreds of part numbers. Does each need its own page?", a: "Not at first. Put a model-by-model comparison table on the series page and create individual pages for the models people ask about or buy most. In the table, give each model its own row and write every value out, so AI doesn't mix up models and values." },
        { q: "Does AI need to read our CAD files?", a: "No. Say on the page which formats exist (2D DXF, 3D STEP and so on) and how to get them, and AI can answer \"is there CAD for this?\"." },
        { q: "Can we delete pages for discontinued products?", a: "We recommend keeping them. Many people look up old models, and without a page AI answers from stale information elsewhere. Add the discontinuation date, the successor, the differences and the support period." },
        { q: "Is it fine to write \"equivalent to standard X\"?", a: "Avoid it unless you can say what you compared. AI may summarize \"equivalent\" as \"compliant\". Make clear whether the product is certified, self-declared as conforming, or tested using the standard's method." },
        { q: "Does Nurevo clash with the SEO plugin we already use?", a: "Nurevo works alongside Yoast SEO, Rank Math and AIOSEO, and since 0.9.1 also SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicating structured data. If you add your own Product, check application/ld+json in the page source to make sure only one Product is published." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI can read your product pages",
        body: "The free check needs no sign-up. Enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free plugin turns your company details, services and FAQ into structured data and publishes llms.txt.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
