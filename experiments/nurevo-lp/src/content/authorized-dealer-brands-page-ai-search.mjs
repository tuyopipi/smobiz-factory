// Content page: the "brands we carry" / authorized dealer page, so AI search
// can answer "where can I buy (brand) in (area)?" with the right store. All
// industries that sell other companies' brands (shops, salons selling
// products, dealers, repair shops). Separate from online-shop-ai-search (the
// shop as a whole), ec-product-variants-specs-ai-search (product specs),
// certifications-awards-page-ai-search (unmerged #295: certifications and
// awards) and fix-business-listings-ai-search (listings in general).
//
// Written 2026-12-19 20時 (JST).
//
// Outside facts and where they were read (2026-12-19):
// - Search Engine Land (Danny Goodwin), "ChatGPT and Google AI favor large
//   retailers in shopping answers": Vaer AI study for Lightspeed Commerce,
//   20,000 shopping prompts, US and Canada, 200,000 responses without web
//   search and 260,000 with; with search, large retailers top recommendation
//   in 46–58%; without search 63–70% large chains, about 10% independents;
//   one large and one small store unlabeled -> larger chosen 90–94%; broad
//   query about one third small, named product about 10%; adding
//   "independent" moved small/local share from about one third to nearly
//   four fifths. Date not shown in the copy read.
// - Entrepreneur, 2026-11-18 (Dax Dasilva, CEO of Lightspeed): same study;
//   named product: roughly one in three -> one in ten.
// - Yext Research, 2026-04-28: 265,000+ citations, 2,284 domains, OpenAI /
//   Gemini / Perplexity, US focus; about 87% of retail citations from places
//   brands control (own sites, verified directories, structured listings).
// - Seiko Watch, 重要なお知らせ 2026-09-14「正規販売店ご利用のお願い」:
//   warranty and after-service may not apply outside authorized stores; store
//   list at /jp-ja/stores/list, which says it does not cover every store.
// - Panasonic, パナソニック家電製品正規取扱店 page: stores confirmed to run
//   appropriately (installation, after-sales, quality, personal data); a
//   certification mark and a store search.
// - MTG anti-counterfeiting FAQ (English): recommends authorized stores;
//   counterfeits and modified products not covered by warranty; serial
//   numbers can also be copied.
// - JPO Q&A Q2 (updated 2024-02-14): parallel import of genuine goods is not
//   infringement when three conditions are met (Supreme Court 2003-02-27).
//   IP High Court 2018-02-07 (平成28年(ネ)10104号) summary restates them.
// - WooCommerce: Brands in core from 9.4 (2024-10-01 post), enabled for all
//   in 9.6 (2025-01-17 post); Products > Brands; fields name, slug, parent,
//   description, thumbnail; brand archive with "Product brand base" in
//   Settings > Permalinks; [product_brand_list] A–Z list shortcode
//   (woocommerce.com product brands doc, modified 2026-08-09). Taxonomy
//   product_brand (plugin source reads it).
// - schema.org (schema-dts 2.1.0): brand on Organization = "the brand(s)
//   maintained by an organization"; Organization.makesOffer (Offer),
//   hasOfferCatalog (OfferCatalog); Offer.itemOffered; Product.brand.
// - Google: general structured data guidelines (mark up visible content only).
// Not stated: how any AI company weighs brand pages or manufacturer store
// lists, the default brand base slug, whether WooCommerce prints brand in its
// own product JSON-LD, any Japanese-language share of shopping answers, and
// legal conclusions on using brand logos (left to each maker's rules).
//
// Nurevo facts: plugin source includes/site-types.php (Online shop type:
// OnlineStore with an OfferCatalog of up to 30 WooCommerce products on the
// front page; Product.brand only when the product has a brand, read from
// the product_brand taxonomy; Product and Offer left to a commerce plugin on
// product pages); docs/developers.md (webmcp_canary_business_node,
// webmcp_canary_llms_txt_lines); free AI check monthly, three Perplexity
// questions; Pro (from ¥14,800 / USD 99) on Perplexity, ChatGPT once
// configured; 0.9.1 coexists with SEO SIMPLE PACK and VK All in One Expansion
// Unit.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  sel: "https://searchengineland.com/chatgpt-google-ai-favor-large-retailers-shopping-answers-492590",
  entrepreneur: "https://www.entrepreneur.com/business-news/tech/ai-search-is-tipping-the-balance-in-favor-of-big-box-stores-heres-how-small-retailers-can-fight-back",
  yext: "https://www.yext.com/research/articles/when-ai-shops-for-you-the-retail-battle-for-citations",
  seiko: "https://www.seikowatches.com/jp-ja/news/2026/importantnotice/20260914",
  panasonic: "https://www.panasonic.com/jp/company/pmj/seikitoriatsukai/top.html",
  mtg: "https://www.mtg.gr.jp/en/anti-counterfeiting/faq.html",
  jpo: "https://www.jpo.go.jp/support/ipr/qanda/q02.html",
  ipcourt: "https://www.ip.courts.go.jp/app/files/hanrei_jp/483/087483_point.pdf",
  wooBrands: "https://woocommerce.com/document/managing-product-taxonomies/product-brands/",
  woo96: "https://developer.woocommerce.com/2025/01/17/enabling-brands-update-for-woocommerce-9-6/",
  schemaBrand: "https://schema.org/brand",
  sdPolicies: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=ja",
  sdPoliciesEn: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
};

const JSONLD = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://example.co.jp/#organization",
  "name": "サンプル時計店",
  "url": "https://example.co.jp/",
  "makesOffer": [
    {
      "@type": "Offer",
      "description": "ブランドA 正規販売店（腕時計の販売・電池交換・メーカー修理の受付）",
      "url": "https://example.co.jp/brands/brand-a/",
      "itemOffered": {
        "@type": "Product",
        "name": "ブランドA 腕時計",
        "brand": { "@type": "Brand", "name": "ブランドA" }
      }
    }
  ]
}
</script>`;

const JSONLD_EN = JSONLD
  .replace("サンプル時計店", "Sample Watch Shop")
  .replace("ブランドA 正規販売店（腕時計の販売・電池交換・メーカー修理の受付）", "Authorized Brand A retailer (watch sales, battery replacement, factory repair intake)")
  .replace("https://example.co.jp/", "https://example.com/")
  .replace("https://example.co.jp/#organization", "https://example.com/#organization")
  .replace("https://example.co.jp/brands/brand-a/", "https://example.com/brands/brand-a/")
  .replace("ブランドA 腕時計", "Brand A watches")
  .replace("\"name\": \"ブランドA\"", "\"name\": \"Brand A\"");

const FILTER = `// 店舗の会社情報に、取り扱うブランドを makesOffer で足す（ページに見えている一覧と同じ内容だけ）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['makesOffer'] = array(
        array(
            '@type'       => 'Offer',
            'description' => 'ブランドA 正規販売店（販売・電池交換・メーカー修理の受付）',
            'url'         => 'https://example.co.jp/brands/brand-a/',
            'itemOffered' => array(
                '@type' => 'Product',
                'name'  => 'ブランドA 腕時計',
                'brand' => array('@type' => 'Brand', 'name' => 'ブランドA'),
            ),
        ),
    );
    return $node;
}, 10, 2);

// 取扱いブランドのページを、更新日にかかわらず llms.txt に載せる
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 取扱いブランド';
    $lines[] = '';
    $lines[] = '- [取扱いブランド一覧](https://example.co.jp/brands/): ブランドごとの区分（正規販売店・並行輸入品・中古）、扱う範囲、保証と修理の受付';
    $lines[] = '';
    return $lines;
});`;

const FILTER_EN = `// Add the brands the store carries to its business node with makesOffer (only what the page shows)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['makesOffer'] = array(
        array(
            '@type'       => 'Offer',
            'description' => 'Authorized Brand A retailer (sales, battery replacement, factory repair intake)',
            'url'         => 'https://example.com/brands/brand-a/',
            'itemOffered' => array(
                '@type' => 'Product',
                'name'  => 'Brand A watches',
                'brand' => array('@type' => 'Brand', 'name' => 'Brand A'),
            ),
        ),
    );
    return $node;
}, 10, 2);

// Keep the brands page in llms.txt whatever its modified date
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Brands we carry';
    $lines[] = '';
    $lines[] = '- [Brands we carry](https://example.com/brands/): for each brand, the type (authorized, parallel import, pre-owned), what we stock, and warranty and repair intake';
    $lines[] = '';
    return $lines;
});`;

export default {
  slug: "authorized-dealer-brands-page-ai-search",
  targetQueries: [
    "authorized dealer page AI search",
    "brands we carry page SEO",
    "where to buy brand near me ChatGPT",
    "正規取扱店 ホームページ 書き方",
    "取扱いブランド ページ AI検索",
    "正規販売店 並行輸入品 表示",
  ],
  related: ["online-shop-ai-search", "ec-product-variants-specs-ai-search", "fix-business-listings-ai-search", "local-business-schema-seo-plugins", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "取扱いブランド・正規取扱店のページ：AIに「買える店」と答えてもらう | Nurevo",
      description: "「◯◯（ブランド）を近くで買える店は？」とAIに聞かれたときに店の名前が出るように、取扱いブランドのページに書く7項目、正規品と並行輸入品の書き分け、構造化データとWordPressの手順をまとめました。",
      h1: "取扱いブランド・正規取扱店のページのAI検索対策：「◯◯を買える店は？」にAIが答えられる形にする手順",
      lead: "「（地域）で（ブランド）を買える店は？」とAIに聞かれたとき、AIが答えに使えるのは、ブランド名と店の関係が文字で確かめられるページです。取扱いブランドのページには、ブランドごとに「正規販売店か、並行輸入品か、中古か」の区分、扱う範囲、在庫か取り寄せか、保証と修理の受付、メーカーの正規店一覧へのリンク、確認日を書きます。ロゴを並べただけのページや、根拠のない「正規店」の表示は、AIにも買う人にも役に立ちません。",
      intro: [
        "作成日：2026年12月19日（日本時間）。AIの買い物の答えに関する調査は Search Engine Land・Entrepreneur・Yext の公開記事、正規販売店と並行輸入品の扱いはメーカー各社の案内と特許庁・知的財産高等裁判所の資料、WooCommerce の機能は公式の文書を同日に読んで確認しました。",
        "取扱いブランドのページを整えても、AIの回答に店が必ず出るわけではありません。AIの回答は日々変わり、どのページを選ぶかの基準も公表されていません。この記事は、すでに扱っているブランドの事実を、AIと買う人が確かめられる形で書くための手順です。",
      ],
      sections: [
        {
          heading: "AIに聞かれる「買える店」の質問と、答えに必要な事実",
          paragraphs: [
            "ブランドに関わる買い物の質問は、だいたい次の5つの型に分かれます。どの型でも、AIは「その店がそのブランドを扱っている」ことと「どんな条件で扱っているか」を探します。",
          ],
          table: {
            head: ["質問の型", "例", "AIが探す事実", "ページに書くこと"],
            rows: [
              ["近くで買える店", "「（地域）で（ブランド）の腕時計を見られる店は？」", "取扱いの有無、所在地、店頭で見られるか", "ブランド名、店頭在庫か取り寄せか、店の住所"],
              ["正規店かどうか", "「（店名）は（ブランド）の正規販売店？」", "メーカーや代理店から認められているか", "区分（正規販売店／並行輸入品／中古）と、メーカーの一覧へのリンク"],
              ["保証・修理", "「（ブランド）の修理をどこに出せばいい？」", "メーカー保証の扱い、修理の受付", "保証の条件、修理の受付と預かり期間の目安"],
              ["品ぞろえ", "「（ブランド）の◯◯シリーズを置いている店は？」", "扱うカテゴリ・シリーズ", "扱う範囲と、扱っていないもの"],
              ["くらべて選ぶ", "「（地域）で（業種）を選ぶなら？」", "店の特徴、扱うブランドの組み合わせ", "ブランドごとの強み（試着・調整・専門スタッフなど）を事実で"],
            ],
          },
        },
        {
          heading: "調査：AIの買い物の答えは大手に偏りやすい",
          paragraphs: [
            `POSレジの会社 Lightspeed が委託した調査（米国・カナダ、2万の買い物の質問）では、検索を使わない答えの63〜70%が大手チェーンを勧め、地元の個人店は約10%でした。検索を使った答えでも、大手が一番に勧められたのは46〜58%です。広く聞いた質問では小さな店が一番に勧められる割合は約3分の1でしたが、商品名を指定すると約10%に下がりました。一方、質問に「independent（個人経営の）」を加えると、小さな店・地元の店の割合は約3分の1から5分の4近くまで上がりました（[Search Engine Land](${SRC.sel})、[Entrepreneur 2026-11-18](${SRC.entrepreneur})）。`,
            `Yext の調査（2026-04-28、ChatGPT・Gemini・Perplexity の引用26万5,000件超、米国中心）では、小売の質問でAIが出典にしたページの約87%が、ブランドや店が自分で管理できる場所（自社サイト、確認済みのディレクトリ、構造化された店舗情報）でした（[Yext](${SRC.yext})）。`,
          ],
          after: [
            "どちらも販売元の会社による英語圏の調査で、日本語の質問での割合を示した調査は見つかりませんでした。言えるのは、①商品名・ブランド名を指定した質問ほど大手が選ばれやすい、②それでも出典の多くは店が自分で直せる場所にある、という傾向までです。だからこそ、自社サイトに「このブランドを、この条件で扱っている」と確かめられる形で書いておく意味があります。",
          ],
        },
        {
          heading: "「正規取扱店」と書いてよい場合と、区分の書き分け",
          paragraphs: [
            `「正規販売店」「正規取扱店」は、メーカーや国内の代理店から販売店として認められている店の呼び方です。メーカーの多くは自社サイトで正規販売店の一覧や検索を公開しています。たとえばセイコーは2026年9月14日のお知らせで、正規販売店以外での購入では保証やアフターサービスが受けられない場合があるとして、正規販売店の利用を勧め、一覧を案内しています（一覧はすべての正規販売店を網羅していないと注記しています。[セイコー](${SRC.seiko})）。パナソニックは、設置・工事やアフターフォロー、品質対応、個人情報の管理などが適切と確認された店を「正規取扱店」とし、認定マークと店舗の検索を用意しています（[パナソニック](${SRC.panasonic})）。`,
            `正規の経路でない商品にも、適法なものがあります。特許庁のQ&Aは、海外で適法に付された商標であること、海外と日本の商標権者が同じか同じと見なせる関係にあること、品質に実質的な差がないことの3つを満たす真正商品の並行輸入は、商標権の侵害にならないと説明しています（2003年2月27日の最高裁判決による。[特許庁](${SRC.jpo})、[知的財産高等裁判所 2018年2月7日判決の要旨](${SRC.ipcourt})）。ただし、メーカーの保証やサービスの扱いが正規品と違うことがあります。`,
          ],
          table: {
            head: ["区分", "書いてよい条件", "ページに書くこと"],
            rows: [
              ["正規販売店・正規取扱店", "メーカーまたは国内の代理店と契約・認定がある", "「正規販売店」の表示、メーカーの正規店一覧へのリンク、認定の範囲（店舗・商品）"],
              ["取扱店（国内の問屋・代理店から仕入れ）", "正規の流通の商品を扱うが、店として認定はない", "「取扱いあり」と書き、「正規販売店」とは書かない。仕入れ経路を書ける範囲で"],
              ["並行輸入品", "海外の正規の流通から輸入した真正商品", "「並行輸入品」と明記、保証の扱い（メーカー保証の有無、店独自の保証）"],
              ["中古・リユース", "古物として仕入れたもの", "「中古」と明記、状態の基準、付属品・保証書の有無"],
            ],
          },
          after: [
            "同じブランドで正規品と並行輸入品の両方を扱う場合は、商品ごとに区分を書き、ブランドのページにもその旨を書きます。AIは一文を切り取って答えることがあるため、「当店は（ブランド）正規販売店です」と並行輸入品の説明を離れた場所に書くと、条件が落ちて伝わるおそれがあります。",
            `MTG は、偽物はシリアル番号まで真似されることがあり見分けにくいこと、偽物や改造品はメーカーの保証の対象外であることを案内しています（[MTG](${SRC.mtg})）。正規の経路で仕入れていることは、買う人が気にする事実です。`,
          ],
        },
        {
          heading: "ブランドごとに書く7つの項目",
          table: {
            head: ["項目", "書き方の例", "理由"],
            rows: [
              ["ブランド名", "ブランドA（Brand A／ぶらんどえー）", "AIは英字・カタカナ・略称のどれで聞かれても結び付ける必要がある"],
              ["区分", "正規販売店（2019年から）", "正規か並行輸入か中古かで、買う人の判断が変わる"],
              ["扱う範囲", "腕時計（メンズ・レディース）、◯◯シリーズ。ジュエリーは扱っていません", "「置いていない」ことも答えになる"],
              ["在庫と取り寄せ", "店頭に常時20本前後。ほかのモデルは取り寄せ（目安1〜2週間）", "「見に行けるか」に答える"],
              ["保証と修理", "メーカー保証1年（正規販売店で購入した場合）。メーカー修理の受付可、預かり期間の目安", "保証の条件を落とさずに書く"],
              ["確かめ先", "メーカーの正規販売店一覧のURL", "AIと買う人が裏付けを取れる"],
              ["確認日", "2026年12月時点", "取扱いの終了・追加に気づける"],
            ],
          },
          after: [
            "在庫の本数や取り寄せの日数、保証の期間は例です。実際の数字はメーカーとの契約や店の運用に合わせて書き、わからないことは書かないでください。",
          ],
        },
        {
          heading: "ページの構成：一覧ページとブランドごとのページ",
          list: [
            "一覧ページ（/brands/ など）：扱うブランドを表で並べ、ブランドごとに区分・扱う範囲・詳しいページへのリンクを書きます。五十音やアルファベット順に並べ、取扱いをやめたブランドは消すか「取扱い終了（2026年10月）」と書きます。",
            "ブランドごとのページ：扱いの多いブランドだけで十分です。7項目に加えて、そのブランドで店ができること（試着、サイズ調整、専門の研修を受けたスタッフ、メーカーのイベント）を事実で書きます。ロゴと商品画像だけのページは作らないでください。",
            "店舗の情報とつなぐ：住所・営業時間・電話番号は店の基本情報のページと同じ表記にし、ブランドのページからリンクします。Googleビジネスプロフィールや地図アプリの説明文でも、扱うブランドの書き方をそろえます（[店の情報をAI検索に正しく伝える手順](/guide/fix-business-listings-ai-search)）。",
            "メーカーの正規店一覧を確かめる：自店の名前・住所がメーカーの一覧に正しく載っているか見ます。間違っていれば、メーカーや代理店の担当に直してもらいます。一覧は買う人とAIが「正規かどうか」を確かめる外の情報源になります。",
            "ネットショップの場合：ブランドのページに、そのブランドの商品一覧と、配送・返品・保証の条件へのリンクを置きます。商品ページの書き方は[ネットショップのAI検索対策](/guide/online-shop-ai-search)にあります。",
          ],
        },
        {
          heading: "構造化データ：brand は「自社のブランド」の意味",
          paragraphs: [
            `schema.org の brand は、Organization に付けると「その組織が管理するブランド」という意味になります（[schema.org：brand](${SRC.schemaBrand})）。取り扱っているだけのブランドを店の brand に入れると、店がそのブランドの持ち主であるかのように読めてしまいます。店がブランドの商品を扱っていることは、makesOffer（店が出している提供）や hasOfferCatalog の Offer の中で、商品（Product）の brand として書きます。`,
            `Googleは、ページに見えていない内容を構造化データに書かないよう求めています（[Google：構造化データの一般的なガイドライン](${SRC.sdPolicies})）。ページの一覧にあるブランドと区分だけを書き、正規販売店でないブランドの description に「正規」と書かないでください。AIがこの項目を使うと公表している会社はありません。`,
          ],
          code: JSONLD,
        },
        {
          heading: "WordPressでの手順",
          list: [
            "固定ページで「取扱いブランド」（URLは /brands/）を作り、ブランドの表を文字で書きます。ロゴの画像を使う場合も、ブランド名と区分は文字で書きます。",
            `WooCommerce のネットショップでは、9.4 から本体に入った「ブランド」の機能が 9.6 で全員に有効になりました（[WooCommerce 9.6 のお知らせ](${SRC.woo96})）。「商品 > ブランド」で名前・説明・画像を登録し、商品の編集画面でブランドを選ぶと、ブランドごとのアーカイブページができます。URLの前半は「設定 > パーマリンク」の「商品ブランドベース」で変えられ、ショートコード [product_brand_list] でブランドの一覧（A〜Z）を出せます（[WooCommerce：商品のブランド](${SRC.wooBrands})）。ブランドの説明欄には、区分と保証の条件を書きます。`,
            "Nurevo AEO（無料のWordPressプラグイン）でサイトの種類を「ネットショップ」にすると、トップページに OnlineStore と、WooCommerce の商品30件までの OfferCatalog を出します。商品にブランドが設定されていれば、その商品の brand として書き出します（ブランドのない商品には付けません）。商品ページの Product と Offer は WooCommerce などのプラグインにまかせ、重ねて出しません。",
            "実店舗の場合は、フィルター webmcp_canary_business_node で、店の情報に makesOffer を足せます（下の例）。Yoast SEO・Rank Math・All in One SEO・Slim SEO が有効な場合、値はそれらの会社の情報にまとめられ、プラグインがすでに出している値が優先されます。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データは重複しません。",
            "llms.txt は最近更新したページを30件まで並べるため、ブランドの一覧を長く更新しないと外れることがあります。残したい場合は、フィルター webmcp_canary_llms_txt_lines で行を足します（下の例）。",
            `入れたら、/llms.txt とページのソース（application/ld+json）で、一覧と同じ内容が出ているかを確かめます。[WordPress.orgで入手](${WP_ORG})`,
          ],
          code: FILTER,
        },
        {
          heading: "やってはいけないこと",
          list: [
            "認められていないのに「正規販売店」「正規代理店」と書く：買う人を誤らせ、メーカーとの関係も損ないます。問屋経由の取扱いなら「取扱いあり」と書きます。",
            "メーカーのロゴを規定を確かめずに並べる：ロゴの使い方はメーカーごとに決まりがあります。販売店向けの規定や素材があるか、担当に確かめてから使います。",
            "取扱いをやめたブランドを残したままにする：AIは古いページから「扱っている」と答えることがあります。終了したら一覧から外すか、終了の時期を書きます。",
            "ブランド名を大量に並べただけのページを作る：扱っていないブランドの名前を入れる、地名とブランド名を入れ替えただけのページを量産する、といった書き方は、買う人にもAIにも役に立ちません。",
            "保証の条件を省く：「メーカー保証付き」とだけ書かず、正規品か並行輸入品か、どこで修理を受けるかまで書きます。",
            "他店やメーカーのページの文章を写す：ブランドの紹介文は自分の言葉で短く書き、詳しい説明はメーカーの公式ページにリンクします。",
          ],
        },
        {
          heading: "確かめ方",
          list: [
            "ChatGPT・Perplexity・GoogleのAIモードに「（地域）で（ブランド）を買える店は？」「（ブランド）の正規販売店は（地域）のどこ？」「（店名）で（ブランド）は扱っている？」と聞き、答えと出典のURLを日付付きで記録します。",
            "調査では「個人経営の」と付けるだけで小さな店の割合が大きく変わりました。「地元の」「個人店の」を付けた質問も同じセットに入れ、付けない質問とくらべます。",
            "答えに店が出ないとき、出典がメーカーの正規店一覧か、大手の通販か、比較サイトかを見ます。メーカーの一覧に店が載っていなければ、まずそこを直します。",
            "AIの回答は日によって変わるため、同じ質問を毎月同じ日に聞きます。決めた質問のセットで記録する方法は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。",
            "Nurevo AEO の無料のAIチェックは、接続したサイトに月1回、業種と地域から作った3つの質問を Perplexity に聞きます。継続して測る Pro（月14,800円〜）も現在は Perplexity で測っています（ChatGPTは設定され次第）。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "取扱いブランドの一覧ページを文字で作り、ブランドごとに区分を書いた",
            "「正規販売店」と書いたブランドは、メーカーまたは代理店に認められている",
            "並行輸入品・中古は、商品ごととブランドのページの両方で区分を書いた",
            "扱う範囲と、扱っていないものを書いた",
            "在庫か取り寄せか、取り寄せの目安を書いた",
            "保証と修理の受付の条件を、省かずに書いた",
            "メーカーの正規店一覧へのリンクを付け、自店が正しく載っているか確かめた",
            "取扱いをやめたブランドを外すか、終了の時期を書いた",
            "構造化データでは、取り扱うブランドを店の brand ではなく商品の brand として書いた",
            "AIへの質問と答え・出典を、日付を付けて記録した",
          ],
        },
        {
          heading: "制作会社が取扱いブランドの整理を保守に入れるには",
          paragraphs: [
            "販売店のお客様のサイトには、ロゴ画像を並べただけの「取扱いブランド」ページがよくあります。保守の作業として、①ロゴの一覧を7項目の文字の表に直す、②正規品・並行輸入品・中古の区分をお客様に確かめて書く、③メーカーの正規店一覧で店名と住所を照らし合わせる、④四半期ごとに取扱いの追加と終了を確かめる、を提案すると、作業の範囲が説明しやすくなります。区分はお客様の契約に関わる事実なので、制作会社が推測で書かず、必ずお客様に確認を取ってください。",
            "AI検索の整備を月額の保守に入れる方法は[パートナーのページ](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "取扱いブランドのページを作れば、AIに「買える店」として出ますか？", a: "必ずとは言えません。AIの回答は変わり、選び方も公表されていません。ただ、ブランド名と区分・扱う範囲・保証が文字で書かれていれば、AIと買う人が「この店で扱っている」と確かめやすくなります。" },
        { q: "問屋から仕入れている場合、「正規品」と書いてもいいですか？", a: "国内の正規の流通の商品であっても、店がメーカーや代理店から認められていなければ「正規販売店」とは書かないでください。「取扱いあり」と書き、仕入れの経路や保証の扱いを書ける範囲で書きます。" },
        { q: "並行輸入品を扱っていることは書かないほうがいいですか？", a: "書いてください。真正商品の並行輸入は一定の条件で適法ですが、メーカー保証の扱いが違うことがあります。商品ごとに「並行輸入品」と明記し、保証の条件を書くほうが、問い合わせやトラブルを減らせます。" },
        { q: "メーカーのロゴを使ってもいいですか？", a: "メーカーごとに決まりがあります。販売店向けのロゴの規定や素材があるか、メーカーや代理店の担当に確かめてから使ってください。ロゴを使う場合も、ブランド名と区分は文字で書きます。" },
        { q: "ブランドごとのページは全部作るべきですか？", a: "扱いの多いブランドだけで十分です。中身のないページを数だけ増やすより、一覧ページに全ブランドの区分と範囲を書き、主なブランドだけ詳しいページを作るほうが役に立ちます。" },
        { q: "取扱いをやめたブランドのページはどうすればいいですか？", a: "一覧から外すか、「取扱い終了（年月）」と書きます。修理やアフターサービスだけ続ける場合は、その範囲を書いて残します。" },
        { q: "構造化データの brand に取扱いブランドを入れてもいいですか？", a: "店（Organization）の brand は「その組織が管理するブランド」の意味なので、取り扱うだけのブランドには使わないでください。makesOffer の Offer の中で、商品の brand として書きます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの店のサイトを読めるか確認",
        body: "登録不要の無料チェックで、店の構造化データ、llms.txt、AI検索のクローラーの許可の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "セイコー、パナソニック、MTG、Lightspeed、Yext、Search Engine Land、Entrepreneur、Google、Googleビジネスプロフィール、ChatGPT、OpenAI、Gemini、Perplexity、WooCommerce、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressおよび各製品名・ブランド名は、それぞれの権利者の商標または登録商標です。記事中の「ブランドA」は架空の例です。Nurevoはこれらの団体・企業と提携・協賛関係にありません。",
    },
    en: {
      title: "Authorized Dealer and Brands Pages for AI Search | Nurevo",
      description: "Help AI answer \"where can I buy this brand near me?\" with your store: seven facts per brand, authorized vs parallel import vs pre-owned, schema and WordPress steps.",
      h1: "Authorized Dealer and \"Brands We Carry\" Pages: Getting AI to Answer \"Where Can I Buy It?\" With Your Store",
      lead: "When someone asks an AI \"where can I buy (brand) in (area)?\", what it can use is a page where the link between the brand and your store can be checked in text. On your brands page, give each brand its type (authorized retailer, parallel import or pre-owned), what you stock, whether it is in store or to order, warranty and repair intake, a link to the maker's authorized-retailer list, and the date you last checked. A wall of logos, or an \"authorized\" claim with nothing behind it, helps neither AI nor shoppers.",
      intro: [
        "Written 2026-12-19 (JST). The research on AI shopping answers comes from public articles by Search Engine Land, Entrepreneur and Yext; the points on authorized retailers and parallel imports come from manufacturers' notices and from Japan's Patent Office and IP High Court; the WooCommerce features come from its official documentation, all read on the same day. The legal points describe Japan; if you sell elsewhere, check the rules where you operate.",
        "A well-built brands page does not guarantee that AI will name your store. AI answers change day to day, and no AI company publishes how it picks pages. This guide is about stating the brands you already carry in a form AI and shoppers can verify.",
      ],
      sections: [
        {
          heading: "The \"where can I buy it\" questions AI gets, and the facts each needs",
          paragraphs: [
            "Shopping questions that involve a brand fall into roughly five patterns. In each, AI looks for two things: that the store carries the brand, and on what terms.",
          ],
          table: {
            head: ["Pattern", "Example", "What AI looks for", "What to write"],
            rows: [
              ["Nearby stores", "\"Where can I see (brand) watches in (area)?\"", "Whether the store carries it, where it is, whether it is on display", "Brand name, in stock or to order, store address"],
              ["Authorized or not", "\"Is (store) an authorized (brand) dealer?\"", "Whether the maker or its distributor recognises the store", "Type (authorized / parallel import / pre-owned) and a link to the maker's list"],
              ["Warranty and repair", "\"Where do I send my (brand) for repair?\"", "How the maker's warranty applies, repair intake", "Warranty terms, repair intake and typical turnaround"],
              ["Range", "\"Who stocks the (brand) X series?\"", "Categories and lines carried", "What you carry, and what you don't"],
              ["Comparing", "\"Which (type of shop) should I choose in (area)?\"", "What sets the store apart, its mix of brands", "What you can do for each brand (fittings, adjustments, trained staff), as facts"],
            ],
          },
        },
        {
          heading: "Research: AI shopping answers lean toward large retailers",
          paragraphs: [
            `In a study commissioned by the point-of-sale company Lightspeed (20,000 shopping prompts, US and Canada), 63–70% of answers given without web search recommended large chains, and about 10% local independents. Even with search, a large retailer was the top recommendation in 46–58% of answers. For broad questions, small stores were the top pick about a third of the time; when a specific product was named, that fell to about 10%. Adding the word \"independent\" to the prompt raised the share of small and local stores from about a third to nearly four fifths ([Search Engine Land](${SRC.sel}), [Entrepreneur, 2026-11-18](${SRC.entrepreneur})).`,
            `In Yext's study (2026-04-28; more than 265,000 citations from ChatGPT, Gemini and Perplexity, mostly US), about 87% of the sources cited for retail questions were places brands and stores control themselves: their own sites, verified directories and structured location listings ([Yext](${SRC.yext})).`,
          ],
          after: [
            "Both studies come from vendors and cover English-language markets; we found none measuring Japanese-language prompts. What they support is a tendency: (1) the more a question names a product or brand, the more large retailers win, and (2) even so, most cited sources are places a store can fix itself. That is why it pays to state, on your own site and in checkable form, that you carry this brand on these terms.",
          ],
        },
        {
          heading: "When you can say \"authorized\", and how to label the rest",
          paragraphs: [
            `\"Authorized retailer\" (in Japanese, 正規販売店 or 正規取扱店) means the maker or its national distributor recognises the store as a seller. Many makers publish a list or search of authorized stores. Seiko, in a notice dated 14 September 2026, said that warranty and after-sales service may not apply to purchases outside its authorized stores, recommended buying from them and pointed to its list, while noting the list does not cover every authorized store ([Seiko](${SRC.seiko})). Panasonic gives its \"authorized dealer\" status to stores confirmed to handle installation, after-sales follow-up, quality issues and personal data properly, with a certification mark and a store search ([Panasonic](${SRC.panasonic})).`,
            `Goods outside the authorized channel can still be lawful. Japan's Patent Office explains that parallel imports of genuine goods do not infringe a trademark when three conditions are met: the mark was lawfully applied abroad, the foreign and Japanese owners are the same or can be treated as the same, and there is no substantial difference in quality (from a 27 February 2003 Supreme Court ruling; [Japan Patent Office](${SRC.jpo}), [IP High Court summary of a 7 February 2018 judgment](${SRC.ipcourt})). The maker's warranty and service may still differ from authorized stock.`,
          ],
          table: {
            head: ["Type", "When it applies", "What to write"],
            rows: [
              ["Authorized retailer / dealer", "You have a contract or certification with the maker or its national distributor", "\"Authorized retailer\", a link to the maker's list, and what the authorization covers (stores, products)"],
              ["Stockist (bought from a domestic distributor or trade supplier)", "Goods from the official channel, but the store itself is not authorized", "Write \"we stock\", not \"authorized\"; say where you source from if you can"],
              ["Parallel import", "Genuine goods imported from an official channel abroad", "Say \"parallel import\" plainly, and how warranty works (maker's warranty or not, your own warranty)"],
              ["Pre-owned", "Bought in as second-hand goods", "Say \"pre-owned\", your condition grades, and whether box, papers and warranty card are included"],
            ],
          },
          after: [
            "If you sell both authorized and parallel-import stock of the same brand, label each product and say so on the brand page too. AI may lift a single sentence into its answer, so a line saying \"we are an authorized (brand) dealer\" placed far from the parallel-import note can travel without its conditions.",
            `MTG warns that counterfeits can copy even serial numbers, making them hard to spot, and that counterfeit or modified products are not covered by its warranty ([MTG](${SRC.mtg})). Buying through the official channel is a fact shoppers care about.`,
          ],
        },
        {
          heading: "Seven facts to give for each brand",
          table: {
            head: ["Item", "Example", "Why"],
            rows: [
              ["Brand name", "Brand A (and any other spelling or script people use)", "AI has to connect the brand however people write it"],
              ["Type", "Authorized retailer (since 2019)", "Authorized, parallel import or pre-owned changes the shopper's decision"],
              ["Range", "Watches (men's and women's), X series. We don't carry the jewellery line", "\"We don't stock it\" is an answer too"],
              ["In stock or to order", "About 20 pieces on display; other models to order (usually 1–2 weeks)", "Answers \"can I go and see it?\""],
              ["Warranty and repair", "1-year maker's warranty (when bought from an authorized store); factory repairs accepted, typical turnaround", "Keep the warranty conditions attached"],
              ["Where to verify", "URL of the maker's authorized-retailer list", "AI and shoppers can confirm it"],
              ["Date checked", "As of December 2026", "So you notice brands added or dropped"],
            ],
          },
          after: [
            "The stock count, lead time and warranty period above are examples. Write the real figures from your agreement and how you work, and leave out anything you don't know.",
          ],
        },
        {
          heading: "Page structure: one list page and pages for key brands",
          list: [
            "A list page (such as /brands/): a table of every brand you carry, with type, range and a link to its own page. Sort alphabetically. When you drop a brand, remove it or mark it \"no longer carried (October 2026)\".",
            "Brand pages: only for the brands that matter most. Beyond the seven facts, say what your store can do for that brand (try-ons, fitting and adjustment, staff trained by the maker, maker events). Don't build pages that are only a logo and product photos.",
            "Connect them to your store details: use the same address, hours and phone format as your main store page and link to it. Describe the brands you carry the same way in Google Business Profile and map listings ([fixing business listings for AI search](/guide/fix-business-listings-ai-search)).",
            "Check the maker's authorized-retailer list: make sure your store name and address appear correctly. If not, ask your contact at the maker or distributor to fix it. That list is the outside source AI and shoppers use to check whether you are authorized.",
            "For online shops: put the brand's product list on its page, with links to shipping, returns and warranty terms. Product pages are covered in [AI search for online shops](/guide/online-shop-ai-search).",
          ],
        },
        {
          heading: "Structured data: brand means a brand you own",
          paragraphs: [
            `On an Organization, schema.org's brand property means \"the brand(s) maintained by an organization\" ([schema.org: brand](${SRC.schemaBrand})). Putting brands you merely sell into your store's brand reads as though you own them. Show that you sell a brand's products inside makesOffer (what the store offers) or hasOfferCatalog, as the brand of the Product in each Offer.`,
            `Google asks you not to mark up content that is not visible on the page ([Google: general structured data guidelines](${SRC.sdPoliciesEn})). Include only the brands and types shown in your list, and never put \"authorized\" in the description of a brand you are not authorized for. No AI company has said it uses these properties.`,
          ],
          code: JSONLD_EN,
        },
        {
          heading: "Steps in WordPress",
          list: [
            "Create a page called \"Brands we carry\" at /brands/ and write the brand table as text. If you use logos, still write each brand's name and type as text.",
            `In WooCommerce shops, the Brands feature that moved into core in 9.4 was switched on for everyone in 9.6 ([WooCommerce 9.6 announcement](${SRC.woo96})). Add a brand's name, description and image under Products > Brands, choose the brand on each product, and WooCommerce creates an archive page for each brand. You can change the start of the URL with \"Product brand base\" under Settings > Permalinks, and the [product_brand_list] shortcode shows an A–Z list of brands ([WooCommerce: product brands](${SRC.wooBrands})). Use the brand description to state the type and warranty terms.`,
            "In Nurevo AEO (a free WordPress plugin), choosing the Online shop site type publishes an OnlineStore on the front page with an OfferCatalog of up to 30 WooCommerce products. When a product has a brand set, it is published as that product's brand (products without one get none). Product and Offer markup on product pages is left to WooCommerce or your commerce plugin, so nothing is duplicated.",
            "For a physical store, the webmcp_canary_business_node filter lets you add makesOffer to the store's details (example below). When Yoast SEO, Rank Math, All in One SEO or Slim SEO is active, the values are merged into that plugin's company data and the values it already publishes win. Since 0.9.1, using it alongside SEO SIMPLE PACK or VK All in One Expansion Unit does not duplicate structured data.",
            "llms.txt lists up to 30 of the most recently modified pages, so a brands page left unedited for a long time can drop off. To keep it there, add a line with the webmcp_canary_llms_txt_lines filter (example below).",
            `Then check /llms.txt and the page source (application/ld+json) to confirm they match the list on the page. [Get it on WordPress.org](${WP_ORG})`,
          ],
          code: FILTER_EN,
        },
        {
          heading: "What not to do",
          list: [
            "Don't call yourself an authorized retailer or dealer without the maker's or distributor's recognition. It misleads shoppers and damages the relationship with the maker. If you buy through a trade supplier, write \"we stock\".",
            "Don't line up makers' logos without checking their rules. Each maker sets its own terms for logo use; ask your contact whether there are retailer guidelines or assets first.",
            "Don't leave dropped brands on the page. AI can answer \"they carry it\" from an old page. Remove the brand or say when you stopped.",
            "Don't build pages that are just piles of brand names: listing brands you don't carry, or mass-producing pages that only swap place names and brand names, helps neither shoppers nor AI.",
            "Don't drop warranty conditions. Instead of \"comes with warranty\", say whether it is authorized or parallel-import stock and where repairs are handled.",
            "Don't copy text from other stores' or makers' pages. Write a short introduction to each brand in your own words and link to the maker's official page for the rest.",
          ],
        },
        {
          heading: "How to check",
          list: [
            "Ask ChatGPT, Perplexity and Google AI Mode questions such as \"Where can I buy (brand) in (area)?\", \"Who are the authorized (brand) dealers in (area)?\" and \"Does (store) carry (brand)?\". Record the answers and source URLs with the date.",
            "In the study above, adding \"independent\" changed the share of small stores sharply. Include versions with \"local\" or \"independent\" in the same question set and compare them with the plain versions.",
            "When your store doesn't appear, look at what was cited: the maker's authorized list, a large online retailer or a comparison site. If you are missing from the maker's list, fix that first.",
            "AI answers vary from day to day, so ask the same questions on the same day each month. How to track a fixed question set is in [measuring AI visibility](/guide/measure-ai-visibility).",
            "Nurevo AEO's free AI check asks Perplexity three questions built from your business type and area, once a month, for each connected site. Pro (from USD 99/month), which measures continuously, also uses Perplexity today (ChatGPT once configured).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "A text list page of the brands we carry, with a type for each brand",
            "Every brand marked \"authorized\" is recognised by the maker or its distributor",
            "Parallel-import and pre-owned items are labelled on each product and on the brand page",
            "What we carry, and what we don't, is stated",
            "In stock or to order, with a typical lead time",
            "Warranty and repair intake terms are written in full",
            "Links to makers' authorized lists, and our listing on them checked",
            "Dropped brands removed or marked with the end date",
            "In structured data, carried brands appear as the product's brand, not the store's",
            "AI questions, answers and sources recorded with dates",
          ],
        },
        {
          heading: "Adding brand page clean-up to an agency's maintenance plan",
          paragraphs: [
            "Retail client sites often have a \"brands\" page that is nothing but logos. As a maintenance task you can offer to (1) turn the logo wall into a seven-item text table, (2) confirm with the client which brands are authorized, parallel import or pre-owned, and write that down, (3) check the store's name and address against each maker's authorized list, and (4) review additions and drops every quarter. That makes the scope easy to explain. The type of each brand depends on the client's contracts, so never fill it in by guesswork: get the client to confirm it.",
            "To add AI search work to monthly maintenance, see the [partner page](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Will a brands page make AI name us as a place to buy?", a: "Not necessarily. AI answers change and the way they choose sources is not published. But when brand name, type, range and warranty are written as text, AI and shoppers can more easily confirm that your store carries the brand." },
        { q: "We buy from a trade supplier. Can we say \"authorized\"?", a: "Even if the goods come through the official domestic channel, don't call the store an authorized retailer unless the maker or distributor recognises it. Write \"we stock\", and say where you source from and how warranty works where you can." },
        { q: "Should we hide that we sell parallel imports?", a: "No, say so. In Japan, parallel imports of genuine goods are lawful under certain conditions, but the maker's warranty may work differently. Labelling each item \"parallel import\" with its warranty terms cuts down on questions and disputes." },
        { q: "Can we use the makers' logos?", a: "Each maker has its own rules. Ask your contact at the maker or distributor whether there are retailer logo guidelines or assets before using them. Even with logos, write each brand's name and type as text." },
        { q: "Do we need a page for every brand?", a: "Only for the brands that matter most. A list page giving every brand's type and range, plus detailed pages for the main ones, helps more than many thin pages." },
        { q: "What do we do with a brand we no longer carry?", a: "Remove it from the list or mark it \"no longer carried (month and year)\". If you still handle repairs or after-sales service, say exactly what you still do and keep it." },
        { q: "Can we put the brands we carry in our structured data's brand property?", a: "On your store's Organization, brand means a brand the organization maintains, so don't use it for brands you only sell. Give them as the brand of the Product inside a makesOffer Offer instead." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your store's site",
        body: "A free check with no sign-up shows the state of your store's structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Seiko, Panasonic, MTG, Lightspeed, Yext, Search Engine Land, Entrepreneur, Google, Google Business Profile, ChatGPT, OpenAI, Gemini, Perplexity, WooCommerce, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WordPress and their product and brand names are trademarks of their respective owners. \"Brand A\" in this guide is a fictional example. Nurevo is not affiliated with these organizations.",
    },
  },
};
