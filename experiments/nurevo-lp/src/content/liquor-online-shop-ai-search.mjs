// Content page (EC, industry): AI search for online liquor shops (酒の通販・
// 酒屋のネットショップ・酒蔵の直販・ワインショップ). What buyers ask AI before
// ordering alcohol online (can I buy this brand here, does it ship to my
// prefecture, chilled shipping for 生酒, gift wrapping, ABV), the Japanese
// licence scope that decides what a shop may sell online (通信販売酒類小売業免許
// vs 一般酒類小売業免許, the 3,000 kl rule for domestic liquor), the display
// rules for online sales (20歳未満 wording on ads, order screen next to the age
// field, delivery notes; 酒類販売管理者 name and training record), how to write
// product facts, Product JSON-LD with hasAdultConsideration, and WooCommerce
// steps. Separate from food-sweets-online-shop-ai-search (allergens, food
// dates), online-shop-ai-search (shop-level OnlineStore, returns),
// cosmetics-supplements-shop-ai-search (health claims) and
// ec-product-variants-specs-ai-search (variants).
//
// Written 2026-12-02 20時 (JST).
//
// Outside facts and where they were read (2026-12-02):
// - NTA 告示 「二十歳未満の者の飲酒防止に関する表示基準を定める件」
//   (平成元年国税庁告示第9号, last amended 令和元年 告示第6号):
//   通信販売 must show 「20歳未満の者の飲酒は法律で禁止されている」 or
//   「20歳未満の者に対しては酒類を販売しない」 on (1) ads / catalogs incl.
//   internet, (2) the order form / order screen, next to an 申込者の年齢記載欄;
//   (3) 納品書等 (incl. internet notices): 「20歳未満の者の飲酒は法律で禁止
//   されている」 only. Type: 10 pt or larger; on the internet, the same size as
//   the price display.
// - NTA flyer 0026009-175: 成年年齢 lowered to 18 on 令和4年4月1日, drinking age
//   stays 20; use 「20歳未満の者」, not 「未成年者」.
// - NTA 通信販売酒類小売業免許申請の手引 (令和8年9月改訂): licence for consumers
//   in 2都道府県以上; single-prefecture retail needs 一般酒類小売業免許;
//   domestic liquor only from makers with 課税移出数量 under 3,000 kl per 品目
//   in the prior fiscal year (or 地方の特産品 consigned under 3,000 kl);
//   imported liquor without limit; condition: means to confirm the buyer is not
//   under 20; for 通信販売, 酒類販売管理者 name and 研修受講事績 shown in the
//   catalog (incl. internet).
// - NTA Q&A 販売業免許 Q8: 通信販売 licence for 2+ prefectures; 地酒・輸入酒など.
// - schema-dts 2.1.0 type definitions: Product and Offer have
//   hasAdultConsideration (AdultOrientedEnumeration includes
//   AlcoholConsideration); LiquorStore is a LocalBusiness/Store type; no
//   alcohol-by-volume property; Offer has eligibleRegion / ineligibleRegion.
// - Google "AI features and your website" (no special markup needed).
// Not stated (not read this run): OpenAI / Google Merchant Center policies on
// alcohol, US / EU shipping and age rules, the 手引's 表示例 section (p.63).
//
// Nurevo facts (plugin 0.9.2 code and readme): site types local / ec / b2b;
// ec publishes OnlineStore (only OnlineStore, OnlineBusiness, Organization,
// Corporation kept); local keeps the owner's schema.org type from the
// "Business type (schema.org type)" field, so a 酒屋 with a shop can enter
// LiquorStore; WooCommerce suggests ec; the 30 most recently published
// products go into llms.txt and the front-page OfferCatalog (name, URL, price,
// currency, stock, SKU, categories); descriptions are not copied; WooCommerce
// keeps its own Product markup; per-page FAQ ([nurevo_faq source="post"]);
// filter webmcp_canary_llms_txt_lines; 0.9.1 coexists with SEO SIMPLE PACK
// and VK All in One Expansion Unit.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ntaDisplay: "https://www.nta.go.jp/taxes/sake/hyoji/miseinen/kokuji891122/01.htm",
  ntaFlyer: "https://www.nta.go.jp/taxes/sake/hyoji/miseinen/pdf/0026009-175.pdf",
  ntaTebiki: "https://www.nta.go.jp/taxes/sake/menkyo/tebiki/8285.pdf",
  ntaQa: "https://www.nta.go.jp/taxes/sake/qa/03b/08.htm",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  schemaDts: "https://www.npmjs.com/package/schema-dts",
};

const JSONLD_JA = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "純米吟醸 〇〇 生酒 720ml",
  "brand": { "@type": "Brand", "name": "（蔵元名）" },
  "manufacturer": { "@type": "Organization", "name": "（製造者名）" },
  "sku": "JG-720-NAMA",
  "category": "日本酒",
  "description": "火入れをしていない生酒。要冷蔵のためクール便（冷蔵）で発送します。",
  "image": "https://example.jp/img/jg-720-nama.jpg",
  "countryOfOrigin": "JP",
  "hasAdultConsideration": "https://schema.org/AlcoholConsideration",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "品目", "value": "清酒" },
    { "@type": "PropertyValue", "name": "アルコール分", "value": "15度" },
    { "@type": "PropertyValue", "name": "内容量", "value": "720ml" },
    { "@type": "PropertyValue", "name": "保存方法", "value": "要冷蔵" },
    { "@type": "PropertyValue", "name": "配送温度帯", "value": "冷蔵（クール便）" },
    { "@type": "PropertyValue", "name": "製造年月", "value": "2026年11月" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "1980",
    "priceCurrency": "JPY",
    "availability": "https://schema.org/InStock",
    "hasAdultConsideration": "https://schema.org/AlcoholConsideration",
    "url": "https://example.jp/products/jg-720-nama"
  }
}`;

const JSONLD_EN = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Junmai Ginjo XX Nama Sake 720 ml",
  "brand": { "@type": "Brand", "name": "(Brewery name)" },
  "manufacturer": { "@type": "Organization", "name": "(Producer name)" },
  "sku": "JG-720-NAMA",
  "category": "Sake",
  "description": "Unpasteurised (nama) sake. Keep refrigerated; ships chilled.",
  "image": "https://example.com/img/jg-720-nama.jpg",
  "countryOfOrigin": "JP",
  "hasAdultConsideration": "https://schema.org/AlcoholConsideration",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Type", "value": "Sake (seishu)" },
    { "@type": "PropertyValue", "name": "Alcohol by volume", "value": "15%" },
    { "@type": "PropertyValue", "name": "Volume", "value": "720 ml" },
    { "@type": "PropertyValue", "name": "Storage", "value": "Keep refrigerated" },
    { "@type": "PropertyValue", "name": "Ships", "value": "Chilled" },
    { "@type": "PropertyValue", "name": "Bottled", "value": "November 2026" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "28.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "hasAdultConsideration": "https://schema.org/AlcoholConsideration",
    "url": "https://example.com/products/jg-720-nama"
  }
}`;

const PHP_SNIPPET = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter( 'woocommerce_structured_data_product', function ( $markup, $product ) {
    // 「お酒」カテゴリの商品だけに付ける（カテゴリのスラッグは自分の店に合わせる）
    if ( has_term( 'sake', 'product_cat', $product->get_id() ) ) {
        $markup['hasAdultConsideration'] = 'https://schema.org/AlcoholConsideration';
    }
    return $markup;
}, 10, 2 );`;

const PHP_SNIPPET_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter( 'woocommerce_structured_data_product', function ( $markup, $product ) {
    // Only for products in your alcohol category (use your own category slug)
    if ( has_term( 'sake', 'product_cat', $product->get_id() ) ) {
        $markup['hasAdultConsideration'] = 'https://schema.org/AlcoholConsideration';
    }
    return $markup;
}, 10, 2 );`;

export default {
  slug: "liquor-online-shop-ai-search",
  targetQueries: [
    "酒 通販 AI検索対策",
    "酒屋 ネットショップ LLMO 通信販売酒類小売業免許",
    "日本酒 ECサイト AIO ChatGPT",
    "online liquor store AI search optimization",
    "wine shop ecommerce ChatGPT recommendations",
    "sake online shop AI answers age verification",
  ],
  related: ["food-sweets-online-shop-ai-search", "online-shop-ai-search", "ec-product-variants-specs-ai-search", "subscription-products-ai-search", "faq-page-ai-search"],
  locales: {
    ja: {
      title: "酒のネットショップのAI検索対策：免許の範囲・年齢確認・商品の事実 | Nurevo",
      description: "酒屋・酒蔵・ワインショップの通販サイトが、売れるお酒の範囲、20歳未満の飲酒防止の表示、アルコール分・温度帯・配送地域を、ページと構造化データに書いてAIに正しく答えさせる手順。",
      h1: "酒のネットショップのAI検索対策：免許の範囲、20歳未満の表示、銘柄・温度帯・配送をAIに正しく読ませる手順",
      lead: "酒のネットショップがAIの答えに正しく出るために大事なのは、「この銘柄はここで買えるか」「自分の県まで送ってくれるか」「生酒は冷蔵で届くか」という、注文の前の質問に答えられる事実を、商品ページ・商品の属性・構造化データに同じ言葉で書くことです。酒には、ほかの食品にはない決まりが2つあります。通販で売れるお酒の範囲が免許で決まっていること、そして広告・注文画面・納品書に20歳未満の飲酒防止の表示が要ることです。この2つをサイトに正しく書いておくと、AIが「売っていないもの」や「送れない地域」を答えてしまうことを防ぎやすくなります。",
      intro: [
        "作成日：2026年12月2日（JST）。国税庁の表示基準の告示、通信販売酒類小売業免許の申請の手引（令和8年9月改訂）、販売業免許のQ&A、20歳未満の飲酒防止のチラシは同じ日に読んで確かめました。",
        "この記事は、自社サイトで日本酒・焼酎・ワイン・クラフトビールなどを売る酒屋、酒蔵の直販、ワインショップ向けです。免許の取り方や、表示が足りているかの判断の解説ではありません。自分の店の免許の範囲や表示は、所轄の税務署や専門家に確かめてください。AIの回答は日によって変わり、この記事のとおりにしてもAIに必ず出るわけではありません。",
      ],
      sections: [
        {
          heading: "酒の通販でAIに聞かれる質問と、答えに使われる事実",
          paragraphs: [
            "お酒をネットで買う人がAIに聞く質問は、たいてい条件つきです。銘柄、贈る相手、届く日、温度、地域。AIがその条件に答えるには、ページのどこかにその事実が文字で書かれている必要があります。ラベルの写真の中の文字だけでは読まれない場合があります。",
          ],
          table: {
            head: ["聞かれ方の例", "答えに使われる事実", "書く場所"],
            rows: [
              ["〇〇（銘柄）を通販で買える店は", "取り扱い銘柄の一覧と在庫、蔵元名", "商品ページ、蔵元別のカテゴリ"],
              ["生酒をクール便で送ってくれる酒屋は", "保存方法（要冷蔵）、配送温度帯、クール便の料金", "商品ページ、配送ページ"],
              ["父の日に贈る焼酎のギフト、名入れできる？", "ギフト包装・のし・名入れの対応と料金、締切日", "商品ページ、ギフトのページ"],
              ["アルコール度数の低い日本酒は", "アルコール分（〇度）を文字で", "商品ページ、商品の属性"],
              ["〇〇県の地酒を全国に送ってくれる店は", "販売・配送できる地域、蔵元の所在地", "会社概要、配送ページ、商品ページ"],
              ["海外のクラフトビールを扱う通販は", "輸入酒の取り扱い、原産国、輸入者", "商品ページ、カテゴリ"],
            ],
          },
          after: [
            "どの質問でも、AIが答えに使えるのは店がはっきり書いた事実です。「人気の」「こだわりの」のような言葉は、条件に答える材料になりません。",
          ],
        },
        {
          heading: "先に確かめること：通販で売れるお酒の範囲は免許で決まる",
          paragraphs: [
            `国税庁の手引では、2つ以上の都道府県の消費者を相手に、インターネットやカタログで条件を示して注文を受けて売る場合は「通信販売酒類小売業免許」が要ります。1つの都道府県の中だけで売る場合は「一般酒類小売業免許」です（[申請の手引](${SRC.ntaTebiki})、[販売業免許のQ&A](${SRC.ntaQa})）。`,
            "そして、通信販売酒類小売業免許で売れるお酒には範囲があります。AI検索の面で大事なのは、この範囲が「どの銘柄を通販で買えるか」という答えに直結することです。",
          ],
          table: {
            head: ["区分", "通信販売酒類小売業免許で売れるもの（手引による）"],
            rows: [
              ["国産のお酒", "前の会計年度の課税移出数量が、品目ごとにすべて3,000キロリットル未満の製造者のお酒（または、地方の特産品で他の製造者に委託した量が3,000キロリットル未満のもの）"],
              ["輸入のお酒", "品目や量の制限なし"],
              ["条件", "配達で売ること。注文する人が20歳未満でないことを確かめる手段をとること"],
            ],
          },
          after: [
            "つまり、通信販売酒類小売業免許だけの店が、大手の製造者の銘柄を他県に通販することはできません。古い商品ページや、取り扱っていない銘柄名を並べた記事が残っていると、AIが「この店で買える」と答えてしまうおそれがあります。取り扱える銘柄だけを商品として載せ、扱えない銘柄の名前を「取り扱い銘柄」のように並べないでください。",
            "反対に、一般酒類小売業免許で県内だけに配達している店は、「配送できる地域：〇〇県内のみ」とはっきり書きます。書いていないと、AIは全国に送れる店として答えることがあります。",
          ],
        },
        {
          heading: "サイトに出す表示：20歳未満の飲酒防止と酒類販売管理者",
          paragraphs: [
            `国税庁の表示基準では、酒類の通信販売をする場合、次の場所に表示が要ります（[表示基準の告示](${SRC.ntaDisplay})）。インターネットでは、文字の大きさは酒類の価格表示と同じ大きさです（カタログなどの紙は10ポイント以上）。`,
          ],
          table: {
            head: ["場所", "書く文言", "メモ"],
            rows: [
              ["広告・カタログ（インターネットを含む）", "「20歳未満の者の飲酒は法律で禁止されている」または「20歳未満の者に対しては酒類を販売しない」", "商品ページ・商品一覧にも出しておくと漏れがない"],
              ["注文の画面", "上のどちらかの文言を、申込者の年齢を書く欄のすぐ近くに", "年齢を書く欄そのものも必要"],
              ["納品書・発送のお知らせ（インターネットでの通知を含む）", "「20歳未満の者の飲酒は法律で禁止されている」", "こちらは「販売しない」の文言は使えない"],
            ],
          },
          after: [
            `2022年4月1日に成年年齢は18歳に下がりましたが、お酒を飲める年齢は20歳のままです。国税庁は、表示に「未成年者」ではなく「20歳未満の者」を使うよう案内しています（[国税庁のチラシ](${SRC.ntaFlyer})）。「未成年の方には販売しません」という古い文言が残っていないか確かめてください。AIがその文をそのまま答えに使うと、「18歳から買える」と読まれるおそれもあります。`,
            `また手引では、インターネットを含むカタログで通信販売をする場合、酒類販売管理者の氏名と、販売管理研修の受講の記録などを表示する必要があるとしています（[申請の手引](${SRC.ntaTebiki})）。特定商取引法の表記のページの近くなど、見つけやすい場所にまとめておくと、免許と販売者の情報をAIも人も読み取りやすくなります。`,
          ],
        },
        {
          heading: "商品ページに書く事実の一覧",
          paragraphs: [
            "次の表は、AIに聞かれやすい事実を、商品ページで書く形にしたものです。ラベルの写真に写っていても、文字でも書いてください。",
          ],
          table: {
            head: ["項目", "書き方の例", "よくある抜け"],
            rows: [
              ["品目・種類", "清酒（純米吟醸）、単式蒸留焼酎（芋）、果実酒（赤ワイン）", "「日本酒」だけで、特定名称や原料がない"],
              ["アルコール分", "15度、25度、12.5%", "ラベル写真の中だけ"],
              ["容量", "720ml、1.8L、750ml", "セット商品の本数と容量の内訳がない"],
              ["製造者・蔵元", "会社名と所在地。輸入酒なら原産国と輸入者", "ブランド名だけ"],
              ["保存方法と温度帯", "要冷蔵の生酒はクール便（冷蔵）で発送。常温品と同梱できるか", "配送ページにしかない"],
              ["製造年月・ヴィンテージ", "製造年月（例：2026年11月）、ワインの収穫年", "古いヴィンテージのまま在庫ありの表示"],
              ["配送できる地域と日数", "全国、または「〇〇県内のみ」。注文から発送までの日数", "地域の制限が書いていない"],
              ["ギフト", "のし・包装・名入れ・メッセージカードの対応と料金、季節の締切（年と日付）", "「ギフト対応可」だけ"],
              ["味わいの説明", "甘口・辛口の目安、合う料理。数値（日本酒度など）があれば添える", "「すっきり」だけ"],
            ],
          },
          after: [
            "限定品・季節の酒は、年と出荷時期を書き、売り切れたら「2026年の出荷は終了しました」と書きます。ページを消すより、終わったことを書いたほうが、AIが古い在庫を答えにくくなります。",
          ],
        },
        {
          heading: "書き方の例：あいまいな言葉を事実に置き換える",
          paragraphs: [
            "左はAIが条件に答えるときに使いにくい書き方、右は事実に置き換えた例です。数字は例なので、自分の商品の値に置き換えてください。",
          ],
          table: {
            head: ["使いにくい書き方", "置き換えの例"],
            rows: [
              ["冷やしてお届け", "要冷蔵の生酒のため、クール便（冷蔵）で発送します。クール便の料金は1件330円です。"],
              ["全国の地酒をお届け", "長野県・新潟県の蔵元8社のお酒を扱っています。配送は全国（離島は別料金）。"],
              ["飲みやすい", "アルコール分13度の原酒ではない純米酒。やや甘口で、冷やしても燗でも飲めます。"],
              ["未成年の方には販売しません", "20歳未満の者に対しては酒類を販売しません。"],
              ["ギフトにおすすめ", "化粧箱（無料）、のし（無地・御歳暮・御祝）無料、名入れラベルは1本1,100円・注文から7日で発送。"],
            ],
          },
          after: [
            "健康によい、酔いにくい、のように飲む人の判断に関わる言い方は避けてください。AIはその一文をそのまま答えに使うことがあります。",
          ],
        },
        {
          heading: "構造化データの例（日本酒の商品ページ）",
          paragraphs: [
            `Googleは、AIの機能のために特別な構造化データは要らないと書いています（[AI機能とウェブサイト](${SRC.googleAi})）。構造化データは、ページに見えている事実を機械が読みやすい形でもう一度書くものです。`,
            `schema.org の Product と Offer には、大人向けの商品であることを示す hasAdultConsideration があり、その値に AlcoholConsideration（お酒）があります。一方、アルコール分の専用の項目はないので、品目・アルコール分・保存方法・温度帯は additionalProperty に、ページと同じ言葉で書きます（[schema-dts](${SRC.schemaDts}) 2.1.0 の型定義で確認）。`,
          ],
          code: JSONLD_JA,
          after: [
            "価格・在庫・アルコール分は、ページに見えている内容と同じにしてください。WooCommerce の商品ページでは WooCommerce が商品の構造化データを出すので、上の例は中身を確かめたり、属性の名前を決めたりするときの見本として使います。店舗もある酒屋なら、店の型として schema.org の LiquorStore（酒店）が使えます。",
          ],
        },
        {
          heading: "WordPress（WooCommerce）での手順",
          list: [
            "品目・アルコール分・容量・保存方法・配送温度帯を、WooCommerce の商品の「属性」に登録します。属性は商品ページの「追加情報」に表として出るので、本文と同じ値にそろえます。",
            "カテゴリは「日本酒」「焼酎」「ワイン」のような種類と、「蔵元別」「要冷蔵」のようにお客様が条件にする分け方で作ります。",
            "20歳未満の飲酒防止の文言を、商品ページ（例：価格の下）・カート・注文の画面・注文確認メール・納品書に入れます。注文の画面には年齢（または生年月日）を書く欄を足し、その近くに文言を置きます。WooCommerce に標準の年齢の欄はないので、決済の画面の項目を足せるプラグインかテーマの機能を使います。文字の大きさは価格の表示と同じにします。",
            "WooCommerce が出す商品の構造化データに hasAdultConsideration を足したい場合は、WooCommerce のフィルター woocommerce_structured_data_product を使えます（下のコード例）。",
            "Nurevo AEO の設定でサイトの種類を「ECサイト（通販）」にすると、住所や営業時間のない OnlineStore として出ます。WooCommerce が有効なら「ECサイト（通販）」が提案されます（保存するまで何も変わりません）。店舗が中心の酒屋なら「店舗・地域ビジネス」を選び、「業種（schema.org型）」に LiquorStore と入れると、その型で出ます。",
            "最近公開した商品30件が、llms.txt とトップページの商品一覧（OfferCatalog）に載ります。載るのは商品名・URL・価格・通貨・在庫・SKU・カテゴリ名で、商品説明の本文は写しません。限定品が売り切れたら WooCommerce の在庫の状態を変えれば、llms.txt にも反映されます。",
            "免許の区分・配送できる地域・酒類販売管理者の表示ページへのリンクを llms.txt にまとめて載せたい場合は、開発者向けのフィルター webmcp_canary_llms_txt_lines で行を足せます。よくある質問は、商品ページに「Nurevo FAQ」ブロック（このページの質問）を置くと、そのページにだけ FAQPage として出ます。",
            "0.9.1 から SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データは重なりません。",
          ],
          after: [
            `プラグインは[WordPress.orgから無料で入れられます](${WP_ORG})。Nurevo は、免許の範囲や表示が法令に合っているかは判断しません。確かめるのは店です。`,
          ],
        },
        {
          heading: "コード例：WooCommerce の商品の構造化データに AlcoholConsideration を足す",
          paragraphs: [
            "次の例は、「sake」というスラッグのカテゴリに入っている商品だけに hasAdultConsideration を足します。カテゴリのスラッグは自分の店に合わせてください。入れた後は、商品ページのソースか Google のリッチリザルトテストで、商品の構造化データに値が入っていることを確かめます。",
          ],
          code: PHP_SNIPPET,
        },
        {
          heading: "AIの回答を確かめる",
          paragraphs: [
            "月に1回、お客様が聞きそうな質問（「〇〇（扱っている銘柄）を通販で買える店」「生酒をクール便で送ってくれる酒屋」「〇〇県の地酒の通販」など）をAIに聞き、答えと出典を記録してください。あわせて、扱っていない銘柄で自分の店が答えに出ていないか、配送できない地域が「送れる」と答えられていないかも見ます。",
            "間違いがあれば出典のページを確かめます。自社サイトなら古い商品ページ・取り扱い銘柄の一覧・配送ページを直し、モールや比較サイトなら掲載先の情報を直してもらいます（[掲載先の情報の直し方](/guide/fix-business-listings-ai-search)）。AIの回答は変わるため、直してもすぐ反映されるとは限りません。",
            "Nurevo の無料のAI診断では、ネットショップの場合、店名を入れずに商品の種類で聞く質問を月に1回 Perplexity に3つ聞いて、結果を残せます。Pro（月14,800円〜）では Perplexity での登場を続けて測り（ChatGPT は設定され次第）、回答の抜粋を残します。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "自分の免許で通販できるお酒だけを商品として載せている（取り扱えない銘柄の名前を並べていない）",
            "配送できる地域が書かれている（県内だけの店は「〇〇県内のみ」）",
            "商品ページ・商品一覧に20歳未満の飲酒防止の文言がある",
            "注文の画面に年齢を書く欄があり、そのすぐ近くに文言がある",
            "注文確認メール・納品書に「20歳未満の者の飲酒は法律で禁止されている」がある",
            "「未成年」ではなく「20歳未満の者」と書いている",
            "酒類販売管理者の氏名と研修の受講の記録が、見つけやすい場所にある",
            "品目・アルコール分・容量・製造者が文字で書かれている",
            "要冷蔵の商品に配送温度帯と同梱の可否が書かれている",
            "商品の属性・構造化データ・本文の値が同じで、月に1回AIの回答を確かめている",
          ],
        },
      ],
      faqs: [
        { q: "通販で大手メーカーのお酒を売ってもいいですか？", a: "通信販売酒類小売業免許で売れる国産のお酒は、国税庁の手引によると、前の会計年度の課税移出数量が品目ごとに3,000キロリットル未満の製造者のものです。輸入のお酒には制限がありません。自分の免許の範囲は所轄の税務署に確かめ、売れないお酒を商品ページや取り扱い一覧に載せないでください。" },
        { q: "県内だけに配達する場合も、通信販売の免許が要りますか？", a: "国税庁の手引とQ&Aでは、1つの都道府県の中の消費者だけを相手にする場合は一般酒類小売業免許の範囲とされています。サイトには「配送は〇〇県内のみ」とはっきり書いておくと、AIが全国に送れる店として答えにくくなります。" },
        { q: "20歳未満の飲酒防止の表示は、商品ページにも要りますか？", a: "表示基準では、インターネットを含む広告・カタログに表示が要るとされています。どこまでが広告に当たるかは店ごとに税務署に確かめてください。商品ページ・商品一覧にも入れておけば漏れがなく、AIにも販売の条件として読まれます。" },
        { q: "年齢の確認は、チェックボックスだけでいいですか？", a: "表示基準では、注文の画面に申込者の年齢を書く欄を設けることが求められています。チェックボックスだけで足りるかどうかは、この記事では判断しません。所轄の税務署に確かめてください。" },
        { q: "構造化データでお酒だと示す方法はありますか？", a: "Product と Offer の hasAdultConsideration に AlcoholConsideration を入れられます。アルコール分の専用の項目はないので、additionalProperty に「アルコール分」として、ページと同じ値を書いてください。" },
        { q: "酒屋の店舗もあります。Nurevo のサイトの種類はどちらですか？", a: "売上の中心が店舗なら「店舗・地域ビジネス」を選び、「業種（schema.org型）」に LiquorStore と入れられます。通販が中心なら「ECサイト（通販）」を選ぶと OnlineStore として出ます。どちらの場合も、WooCommerce の商品は llms.txt と商品一覧に載ります。" },
        { q: "季節限定のお酒のページは、売り切れたら消すべきですか？", a: "消すより、その年の出荷が終わったことと、次の案内の時期を書いておくほうが安全です。消したページの古い情報がAIに残ることがあるためです。在庫の状態も「在庫なし」に変えてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、ショップがAIにどう読まれているかを見る",
        body: "無料のAI診断は登録不要で、構造化データ・llms.txt・AI検索のクローラーを許可しているかを確かめられます。WooCommerce のショップなら、Nurevo AEO で商品の一覧と返品の条件を無料で整えられます。",
        label: "AIへの読まれやすさを無料で診断",
        href: "/check",
        secondary: { label: "WordPress.orgから無料で入れる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの商標、PerplexityはPerplexity AIの商標、GoogleはGoogle LLCの商標です。WordPress、WooCommerce、SEO SIMPLE PACK、VK All in One Expansion Unitはそれぞれの権利者の商標です。名称は公開情報を伝えるためにだけ使っており、Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "AI Search for Online Liquor Shops: Licences & Age Notices | Nurevo",
      description: "How online liquor, sake and wine shops get licence scope, delivery areas, age notices, ABV and shipping temperature into AI answers, with JSON-LD and WooCommerce steps.",
      h1: "AI search for online liquor and wine shops: licence scope, age notices, ABV, shipping temperature and delivery areas AI can read",
      lead: "What gets an online liquor shop into AI answers correctly is answering the questions people ask before ordering: can I buy this brand here, will you ship to my area, does the unpasteurised sake arrive chilled. Write those facts the same way in the product page text, the product attributes and the structured data. Alcohol also has two things most products do not: a licence that limits what you may sell online, and required age notices. Stating both clearly makes it less likely that an AI says you sell something you cannot, or ship somewhere you do not.",
      intro: [
        "Written December 2, 2026 (JST). This guide uses Japan's rules as the worked example, because they are what we read and checked on that day: the National Tax Agency's display standard, its guide to the online liquor retail licence (revised September 2026), its licence Q&A and its leaflet on the drinking age.",
        "Rules for selling alcohol online differ by country, and within some countries by state or region. We did not read other countries' rules for this guide, so outside Japan, use the structure here and check the requirements with your own regulator or adviser. This is not legal advice. AI answers change from day to day, and following this guide does not guarantee that an AI will mention your shop.",
      ],
      sections: [
        {
          heading: "What people ask AI before buying alcohol online, and which facts answer it",
          paragraphs: [
            "Questions about buying alcohol online usually come with conditions: a brand, a gift, a date, a temperature, a place. For an AI to answer a condition, the fact has to be written as text somewhere on your page. Text that only appears on a label photo may not be read.",
          ],
          table: {
            head: ["Example question", "Fact used in the answer", "Where to write it"],
            rows: [
              ["Where can I buy (brand) online?", "The brands you actually carry, stock status, producer", "Product pages, producer categories"],
              ["Which shop ships unpasteurised sake chilled?", "Storage (keep refrigerated), shipping temperature, chilled shipping fee", "Product page, shipping page"],
              ["Shochu gift for Father's Day with an engraved label?", "Gift wrapping, engraving, prices and order cutoffs", "Product page, gift page"],
              ["Low-alcohol sake?", "Alcohol by volume, written as text", "Product page, product attributes"],
              ["Shop that ships local sake from (region) nationwide?", "Where you can sell and deliver, producer location", "About page, shipping page, product page"],
              ["Online shop for imported craft beer?", "Imported products, country of origin, importer", "Product page, categories"],
            ],
          },
          after: [
            "In every case the AI can only use facts the shop states plainly. Words like \"popular\" or \"carefully selected\" answer none of these conditions.",
          ],
        },
        {
          heading: "Check first: your licence decides what you may sell online",
          paragraphs: [
            `In Japan, the National Tax Agency's guide says that selling to consumers in two or more prefectures by showing terms on the internet or in a catalogue and taking orders requires the online liquor retail licence (通信販売酒類小売業免許). Selling only within one prefecture falls under the general retail licence (一般酒類小売業免許) ([licence guide](${SRC.ntaTebiki}), [licence Q&A](${SRC.ntaQa})).`,
            "The online licence also limits which drinks you may sell. For AI search this matters directly, because it decides the honest answer to \"where can I buy this brand online\".",
          ],
          table: {
            head: ["Category", "What the online licence allows (per the guide)"],
            rows: [
              ["Domestic alcohol", "Products from makers whose taxable shipments in the previous fiscal year were under 3,000 kilolitres for every product category (or regional specialities whose contracted production was under 3,000 kilolitres)"],
              ["Imported alcohol", "No limit on product or volume"],
              ["Conditions", "Sales by delivery, with a means of confirming that the buyer is not under 20"],
            ],
          },
          after: [
            "So a shop holding only the online licence cannot ship a large brewer's products to other prefectures. If old product pages, or articles listing brands you cannot sell, stay on your site, an AI may say those brands are available from you. List only what you may sell, and do not publish \"brands we carry\" lists that include anything else.",
            "Shops that deliver only within one prefecture should say so plainly, for example \"Delivery within (prefecture) only\". Otherwise an AI may describe you as shipping nationwide. The same principle applies anywhere delivery is restricted: write the areas you serve, not just the areas you would like to.",
          ],
        },
        {
          heading: "Required notices: the under-20 statement and the sales manager",
          paragraphs: [
            `Japan's display standard requires a shop selling alcohol by mail order or online to show the following ([display standard](${SRC.ntaDisplay})). On the internet the text must be the same size as the price display (printed catalogues: 10 point or larger).`,
          ],
          table: {
            head: ["Where", "Required wording (Japanese)", "Note"],
            rows: [
              ["Advertising and catalogues, including the internet", "「20歳未満の者の飲酒は法律で禁止されている」 (drinking by persons under 20 is prohibited by law) or 「20歳未満の者に対しては酒類を販売しない」 (we do not sell alcohol to persons under 20)", "Putting it on product and listing pages avoids gaps"],
              ["Order screen", "Either statement, next to a field where the buyer enters their age", "The age field itself is also required"],
              ["Delivery notes and shipping notices, including online notices", "「20歳未満の者の飲酒は法律で禁止されている」 only", "The \"we do not sell\" wording is not allowed here"],
            ],
          },
          after: [
            `Japan lowered the age of majority to 18 on April 1, 2022, but the drinking age stayed at 20. The National Tax Agency asks shops to write 「20歳未満の者」 (persons under 20), not 「未成年者」 (minors) ([NTA leaflet](${SRC.ntaFlyer})). Check that no old \"we do not sell to minors\" wording remains: if an AI repeats it, it can read as \"18 and over may buy\".`,
            `The licence guide also says that shops selling through catalogues, including the internet, must show the name of their liquor sales manager (酒類販売管理者) and their training record ([licence guide](${SRC.ntaTebiki})). Putting this next to your legal notice page makes the seller and licence information easy for both people and AI to find.`,
          ],
        },
        {
          heading: "Facts to write on each product page",
          paragraphs: [
            "These are the facts AI is most often asked about, in the form you would write them on a product page. Even if they appear on the label photo, write them as text too.",
          ],
          table: {
            head: ["Item", "Example", "Common gap"],
            rows: [
              ["Type", "Sake (junmai ginjo), honkaku shochu (sweet potato), red wine", "Just \"sake\", with no grade or base ingredient"],
              ["Alcohol by volume", "15%, 25%, 12.5%", "Only on the label photo"],
              ["Volume", "720 ml, 1.8 l, 750 ml", "Sets without the number and size of bottles"],
              ["Producer", "Company and location; for imports, country of origin and importer", "Brand name only"],
              ["Storage and shipping temperature", "Unpasteurised sake ships chilled; whether it can ship with room-temperature items", "Only on the shipping page"],
              ["Bottling date or vintage", "Bottled November 2026; harvest year for wine", "An old vintage still shown as in stock"],
              ["Delivery areas and lead time", "Nationwide, or a named region only; days from order to dispatch", "No area restriction stated"],
              ["Gifts", "Wrapping, gift labels, engraving, message cards and prices; seasonal cutoffs with the year", "Just \"gift options available\""],
              ["Taste", "Dry or sweet, food pairings; add measured values if you have them", "Just \"smooth\""],
            ],
          },
          after: [
            "For limited and seasonal releases, write the year and shipping period, and when they sell out, say \"2026 release sold out\". Keeping the page with that line makes it less likely that an AI quotes old stock than deleting it.",
          ],
        },
        {
          heading: "Rewrites: from vague wording to facts",
          paragraphs: [
            "On the left, wording an AI struggles to use for a conditional question; on the right, the same idea as facts. The numbers are examples; use your own.",
          ],
          table: {
            head: ["Hard to use", "Rewritten"],
            rows: [
              ["Delivered cold", "This unpasteurised sake must be kept refrigerated, so it ships chilled. Chilled shipping costs JPY 330 per order."],
              ["Local sake from all over", "We carry sake from eight breweries in Nagano and Niigata. We ship nationwide (remote islands extra)."],
              ["Easy drinking", "Junmai sake at 13% ABV, not undiluted. Slightly sweet; good chilled or warm."],
              ["Not sold to minors", "We do not sell alcohol to persons under 20."],
              ["Great as a gift", "Gift box free; gift wrap free; personalised label USD 7 per bottle, ships 7 days after order."],
            ],
          },
          after: [
            "Avoid claims that bear on the drinker's judgment, such as \"good for your health\" or \"won't give you a hangover\". An AI may repeat that sentence as it stands.",
          ],
        },
        {
          heading: "Structured data example (a sake product page)",
          paragraphs: [
            `Google says no special structured data is needed for its AI features ([AI features and your website](${SRC.googleAi})). Structured data restates facts already visible on the page in a form machines read easily.`,
            `schema.org's Product and Offer have hasAdultConsideration, which marks an item as intended for adults, and one of its values is AlcoholConsideration. There is no dedicated alcohol-by-volume property, so put type, ABV, storage and shipping temperature in additionalProperty with the same wording as the page (checked against the [schema-dts](${SRC.schemaDts}) 2.1.0 type definitions).`,
          ],
          code: JSONLD_EN,
          after: [
            "Keep price, stock and ABV identical to what the page shows. On WooCommerce product pages, WooCommerce outputs the product markup, so use the example above to check its contents and choose attribute names. A liquor shop with a physical store can use schema.org's LiquorStore type for the business.",
          ],
        },
        {
          heading: "Steps in WordPress (WooCommerce)",
          list: [
            "Register type, ABV, volume, storage and shipping temperature as WooCommerce product attributes. They appear as a table under \"Additional information\", so keep them identical to the page text.",
            "Create categories by type (sake, shochu, wine) and by the conditions customers use (by brewery, keep refrigerated).",
            "Put the required age statement on product pages (for example under the price), the cart, the checkout, order confirmation emails and delivery notes. Add an age (or date of birth) field to checkout with the statement next to it. WooCommerce has no built-in age field, so use a checkout field plugin or your theme's feature. Make the text the same size as the price.",
            "To add hasAdultConsideration to WooCommerce's product markup, use WooCommerce's woocommerce_structured_data_product filter (code below).",
            "In Nurevo AEO, setting the site type to \"Online shop\" publishes the business as an OnlineStore with no address or hours. With WooCommerce active, \"Online shop\" is suggested (nothing changes until you save). A liquor shop that mainly serves walk-in customers can choose \"Local business\" and enter LiquorStore in \"Business type (schema.org type)\".",
            "Your 30 most recently published products go into llms.txt and a product catalogue (OfferCatalog) on the front page: name, URL, price, currency, stock, SKU and category names. Product descriptions are not copied. When a limited release sells out, changing its stock status in WooCommerce updates llms.txt too.",
            "To add lines to llms.txt, such as your licence type, delivery areas or the page with your sales manager details, developers can use the webmcp_canary_llms_txt_lines filter. FAQs placed with the \"Nurevo FAQ\" block (questions for this page) appear as FAQPage on that page only.",
            "Since 0.9.1, Nurevo AEO works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.",
          ],
          after: [
            `The plugin is [free on WordPress.org](${WP_ORG}). Nurevo does not judge whether your licence scope or notices meet the law; that is the shop's responsibility.`,
          ],
        },
        {
          heading: "Code example: add AlcoholConsideration to WooCommerce product markup",
          paragraphs: [
            "This example adds hasAdultConsideration only to products in the category with the slug \"sake\". Change the slug to match your shop. Afterwards, check the page source or Google's Rich Results Test to confirm the value is in the product markup.",
          ],
          code: PHP_SNIPPET_EN,
        },
        {
          heading: "Check what AI answers",
          paragraphs: [
            "Once a month, ask AI the questions your customers would ask (\"where can I buy (a brand you carry) online\", \"shop that ships unpasteurised sake chilled\", \"online shop for sake from (region)\") and record the answers and sources. Also check that you do not appear for brands you do not carry, and that no answer says you ship to areas you do not serve.",
            "If something is wrong, check the cited page. On your own site, fix old product pages, brand lists and shipping pages; on marketplaces and comparison sites, ask them to correct the listing ([fixing listings](/guide/fix-business-listings-ai-search)). AI answers change, so a fix may not show up straight away.",
            "For online shops, Nurevo's free AI check asks Perplexity three product-category questions once a month without naming your shop, and keeps the results. Pro (from USD 99/month) measures appearances on Perplexity continuously (ChatGPT once configured) and keeps answer excerpts.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Only products your licence allows you to sell online are listed (no lists of brands you cannot sell)",
            "Delivery areas are stated (a single-region shop says so)",
            "The age statement appears on product and listing pages",
            "Checkout has an age field with the statement right next to it",
            "Order emails and delivery notes carry the required statement",
            "Wording says \"under 20\" (in Japan), not \"minors\"",
            "The sales manager's name and training record are easy to find",
            "Type, ABV, volume and producer are written as text",
            "Refrigerated items state shipping temperature and whether they ship with other items",
            "Attributes, structured data and page text match, and someone checks AI answers monthly",
          ],
        },
      ],
      faqs: [
        { q: "Can a Japanese online shop sell big-brand sake?", a: "According to the National Tax Agency's guide, the online liquor retail licence covers domestic alcohol only from makers whose taxable shipments in the previous fiscal year were under 3,000 kilolitres for each product category. Imported alcohol is not limited. Check your own licence with your tax office, and do not list products you cannot sell." },
        { q: "Do I need the online licence if I only deliver within one prefecture?", a: "The guide and Q&A place sales to consumers within a single prefecture under the general retail licence. State \"delivery within (prefecture) only\" on your site so AI is less likely to describe you as shipping nationwide." },
        { q: "Does the age statement have to be on product pages?", a: "Japan's standard requires it on advertising and catalogues, including the internet. Ask your tax office what counts as advertising for your shop. Putting it on product and listing pages avoids gaps and lets AI read it as a sales condition." },
        { q: "Is an \"I am over 20\" checkbox enough?", a: "The standard requires an age field on the order screen. Whether a checkbox alone is enough is not something this guide decides; ask your tax office. Outside Japan, check your own regulator's rules." },
        { q: "How do I mark a product as alcohol in structured data?", a: "Set hasAdultConsideration to AlcoholConsideration on Product and Offer. There is no dedicated ABV property, so add it in additionalProperty with the same value as the page." },
        { q: "I also have a physical shop. Which Nurevo site type should I pick?", a: "If most sales are in the shop, choose \"Local business\" and enter LiquorStore as the business type. If most are online, choose \"Online shop\", published as OnlineStore. Either way, WooCommerce products go into llms.txt and the product catalogue." },
        { q: "Should I delete pages for sold-out seasonal releases?", a: "It is usually safer to keep them and say this year's release has sold out and when the next one is planned, because old information from a deleted page can stay in AI answers. Set the stock status to out of stock too." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your shop",
        body: "The free check needs no sign-up and shows structured data, llms.txt and whether AI search crawlers are allowed. On WooCommerce, Nurevo AEO publishes your product list and return policy for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI; Perplexity is a trademark of Perplexity AI; Google is a trademark of Google LLC. WordPress and WooCommerce are trademarks of their respective owners. Names are mentioned only to report public information; Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
