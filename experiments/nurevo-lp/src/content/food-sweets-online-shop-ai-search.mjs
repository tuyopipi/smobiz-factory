// Content page (EC, industry): AI search for online shops that sell food and
// sweets (お菓子・お取り寄せ・ギフト). What shoppers ask AI before buying food
// online (allergens, how long it keeps, frozen or chilled, when it arrives,
// gift wrapping), the April 2026 change to Japan's mandatory allergen list
// (cashew nut, 9 items), how to write allergen / best-before / storage /
// shipping facts on the product page, in WooCommerce attributes, categories
// and Product JSON-LD, and how to check AI answers. Separate from
// online-shop-ai-search (shop-level OnlineStore, returns, shipping policy),
// cosmetics-supplements-shop-ai-search (health claims), restaurant-ai-search
// and agency-restaurant-menu-update-service (restaurant menus and allergens
// served in a restaurant), subscription-products-ai-search (定期便) and
// ec-product-variants-specs-ai-search (variants).
//
// Written 2026-12-02 11時 (JST).
//
// Outside facts and where they were read (2026-12-02):
// - CAA 意見募集 entry/044618 (2025-12-26): 食品表示基準 amendment, 施行期日
//   令和8年4月1日; 2-year 経過措置 for the allergen change, applied to products
//   製造・加工・輸入 by the end date.
// - CAA entry/044743 (2026-01-13): 消費者委員会への諮問; カシューナッツ moves from
//   特定原材料に準ずるもの to 特定原材料 (別表第14).
// - Gunma Prefecture page 200266 (updated 2026-04-02): from 2026-04-01
//   カシューナッツ added; 経過措置 until 令和10年3月31日; 9 mandatory items
//   (えび、カシューナッツ、かに、くるみ、小麦、そば、卵、乳、落花生) and 20
//   recommended items (アーモンド、あわび、いか、いくら、オレンジ、キウイフルーツ、
//   牛肉、ごま、さけ、さば、大豆、鶏肉、バナナ、ピスタチオ、豚肉、マカダミアナッツ、
//   もも、やまいも、りんご、ゼラチン).
// - Yamanashi Prefecture page (updated 2026-10-16): ピスタチオ added to the
//   recommended list.
// - CAA 事務連絡 2026-04-01 (posted by Sendai City): 2-year transition, asks
//   businesses to label as soon as possible.
// - CAA entry/029081 (2022-06-15): result of public comment on
//   「インターネット販売における食品表示の情報提供に関するガイドブック」. The
//   guidebook PDF itself could not be read, so its contents are not stated.
// - FDA Food Allergies page (content current as of 2026-03-11): 9 major food
//   allergens; FALCPA 2004 (8), FASTER Act signed 2021-04-23 (sesame),
//   sesame requirements from 2023-01-01; source in parentheses or "Contains"
//   statement.
// - schema-dts 2.1.0 type definitions: `nutrition` and `suitableForDiet`
//   exist on MenuItem and Recipe, not on Product. Product has
//   additionalProperty, countryOfOrigin, weight, hasMerchantReturnPolicy, etc.
// - Google "AI features and your website" (no special markup needed).
// Not stated (could not be read): the guidebook PDF, the CAA / MAFF pages
//   defining 消費期限・賞味期限, USDA FSIS mail-order and product dating pages,
//   Google's merchant listing page (blocked this run).
//
// Nurevo facts (plugin 0.9.2 readme and code, see
// cosmetics-supplements-shop-ai-search): Online shop site type (OnlineStore,
// no address or hours), WooCommerce suggests it; the 30 most recently
// published WooCommerce products go into llms.txt and the front-page
// OfferCatalog (name, URL, price, currency, stock, SKU, categories); product
// descriptions are not copied; WooCommerce keeps its own Product markup;
// per-page settings and per-page FAQ ([nurevo_faq source="post"]); filter
// webmcp_canary_llms_txt_lines; 0.9.1 coexists with SEO SIMPLE PACK and VK All
// in One Expansion Unit.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  caaAmend: "https://www.caa.go.jp/notice/entry/044618/",
  caaConsult: "https://www.caa.go.jp/notice/entry/044743/",
  gunma: "https://www.pref.gunma.jp/site/shokunoanzen/200266.html",
  yamanashi: "https://www.pref.yamanashi.jp/shoku-portal/shokuhinhyoji/kaisei.html",
  jimurenraku: "https://www.city.sendai.jp/sekatsuese-shokuhin/documents/jimurenraku.pdf",
  guidebook: "https://www.caa.go.jp/notice/entry/029081/",
  fdaAllergy: "https://www.fda.gov/food/food-labeling-nutrition/food-allergies",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  schemaDts: "https://www.npmjs.com/package/schema-dts",
};

const JSONLD_JA = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "焼き菓子の詰め合わせ 12個入り",
  "brand": { "@type": "Brand", "name": "（店名）" },
  "sku": "YK-12",
  "category": "焼き菓子",
  "description": "フィナンシェとマドレーヌ各6個の詰め合わせ。常温で発送。賞味期限は製造日から30日、お届け時点で20日以上。",
  "image": "https://example.jp/img/yk-12.jpg",
  "countryOfOrigin": "JP",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "アレルゲン（特定原材料等）", "value": "小麦、卵、乳、アーモンド" },
    { "@type": "PropertyValue", "name": "同じ工場で扱う特定原材料", "value": "くるみ、落花生" },
    { "@type": "PropertyValue", "name": "期限の種類", "value": "賞味期限" },
    { "@type": "PropertyValue", "name": "お届け時点の残り日数", "value": "20日以上" },
    { "@type": "PropertyValue", "name": "保存方法", "value": "直射日光・高温多湿を避けて常温で保存" },
    { "@type": "PropertyValue", "name": "配送温度帯", "value": "常温" },
    { "@type": "PropertyValue", "name": "内容量", "value": "12個（フィナンシェ6個、マドレーヌ6個）" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "3240",
    "priceCurrency": "JPY",
    "availability": "https://schema.org/InStock",
    "url": "https://example.jp/products/yk-12"
  }
}`;

const JSONLD_EN = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Baked Gift Box, 12 pieces",
  "brand": { "@type": "Brand", "name": "(Shop name)" },
  "sku": "YK-12",
  "category": "Baked goods",
  "description": "Six financiers and six madeleines. Ships at room temperature. Best by 30 days from baking; at least 20 days left on arrival.",
  "image": "https://example.com/img/yk-12.jpg",
  "countryOfOrigin": "US",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Contains", "value": "Wheat, Eggs, Milk, Tree nuts (almond)" },
    { "@type": "PropertyValue", "name": "Made in a facility that also handles", "value": "Peanuts, Tree nuts (walnut)" },
    { "@type": "PropertyValue", "name": "Date type", "value": "Best by" },
    { "@type": "PropertyValue", "name": "Days left on arrival", "value": "At least 20 days" },
    { "@type": "PropertyValue", "name": "Storage", "value": "Room temperature, away from heat and direct sun" },
    { "@type": "PropertyValue", "name": "Ships", "value": "Room temperature" },
    { "@type": "PropertyValue", "name": "Net contents", "value": "12 pieces (6 financiers, 6 madeleines)" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "32.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://example.com/products/yk-12"
  }
}`;

export default {
  slug: "food-sweets-online-shop-ai-search",
  targetQueries: [
    "食品 ネットショップ AI検索対策",
    "お菓子 通販 LLMO アレルギー表示",
    "お取り寄せ 商品ページ AIO 賞味期限 温度帯",
    "food ecommerce AI search optimization",
    "specialty food online store ChatGPT allergens",
    "bakery online shop AI answers shipping best by",
  ],
  related: ["online-shop-ai-search", "cosmetics-supplements-shop-ai-search", "ec-product-variants-specs-ai-search", "subscription-products-ai-search", "faq-page-ai-search"],
  locales: {
    ja: {
      title: "食品・お菓子のネットショップのAI検索対策：アレルゲン・期限・温度帯の書き方 | Nurevo",
      description: "食品・お菓子の通販サイトが、アレルゲン・期限・保存方法・配送温度帯・ギフト対応を商品ページと構造化データに書き、AIに正しく答えさせる手順。2026年4月のカシューナッツ追加にも対応。",
      h1: "食品・お菓子のネットショップのAI検索対策：アレルゲン・期限・温度帯・ギフト対応をAIに正しく読ませる手順",
      lead: "食品のネットショップがAIの答えに出るために効くのは、おいしさの言葉を増やすことではありません。「卵を使っていないか」「何日もつか」「冷凍で届くか」「いつまでに頼めば間に合うか」という、買う前の質問に答えられる事実を、商品ページの本文・商品の属性・構造化データに同じ言葉で書くことです。アレルゲンは2026年4月1日にカシューナッツが表示義務の品目に加わり9品目になったので、サイトの表も合わせて直してください。",
      intro: [
        "作成日：2026年12月2日（JST）。消費者庁の改正案と諮問のページ、群馬県・山梨県のページ、消費者庁の事務連絡は同じ日に読んで確かめました。",
        "この記事は、自社サイトで焼き菓子・和菓子・お取り寄せグルメ・調味料・加工食品などを売る店とメーカー向けです。容器包装の表示そのもの（何を、どの文字で書くか）の解説ではありません。表示の判断は保健所や専門家に確かめてください。AIの回答は日によって変わり、この記事のとおりにしてもAIに必ず出るわけではありません。",
      ],
      sections: [
        {
          heading: "食品の通販でAIに聞かれる質問と、答えに使われる事実",
          paragraphs: [
            "食品は、買う前に確かめることが他の商品より多い分野です。AIに聞かれる質問は、たいてい「条件つきで探す」形になります。AIがその条件に答えるには、ページのどこかにその事実が文字で書かれている必要があります。写真の中の文字や、画像にした成分表だけでは読まれない場合があります。",
          ],
          table: {
            head: ["聞かれ方の例", "答えに使われる事実", "書く場所"],
            rows: [
              ["卵を使っていない焼き菓子のギフトは", "アレルゲン（使っている品目と、使っていない品目）", "商品ページの表、商品の属性"],
              ["日持ちする手土産のお菓子は", "期限の種類と、お届け時点の残り日数", "商品ページ、FAQ"],
              ["冷凍で届くお取り寄せの〇〇は", "配送温度帯（常温・冷蔵・冷凍）と解凍の方法", "商品ページ、カテゴリ名"],
              ["〇日までに届くお歳暮は", "発送までの日数、受付の締切日、配達日指定の可否", "商品ページ、お知らせ、配送ページ"],
              ["のし対応できる和菓子の通販は", "のし・包装・手提げ袋・メッセージカードの対応と料金", "商品ページ、ギフトのページ"],
              ["〇〇県の名産の通販", "製造所の所在地、原料の産地", "商品ページ、会社概要"],
            ],
          },
          after: [
            "どの質問でも、AIが答えに使うのは「店がはっきり書いた事実」です。「こだわりの」「安心の」のような言葉は、条件に答える材料になりません。",
          ],
        },
        {
          heading: "2026年4月の変更：アレルゲンの表示義務は9品目に",
          paragraphs: [
            `食品表示基準の改正が2026年4月1日に施行され、カシューナッツが「特定原材料」（表示が義務の品目）に加わりました。経過措置は2年で、群馬県の説明では2028年3月31日（令和10年3月31日）までです（[消費者庁の改正案の意見募集](${SRC.caaAmend})、[消費者委員会への諮問](${SRC.caaConsult})、[群馬県](${SRC.gunma})）。消費者庁は事業者に、経過措置の期間中でもできるだけ早く表示するよう求めています（[消費者庁の事務連絡](${SRC.jimurenraku})）。`,
            `あわせて、表示が勧められている品目（特定原材料に準ずるもの）にピスタチオが加わりました（[山梨県](${SRC.yamanashi})、[消費者庁の事務連絡](${SRC.jimurenraku})）。2026年4月以降の品目は次のとおりです。`,
          ],
          table: {
            head: ["区分", "品目"],
            rows: [
              ["表示が義務（特定原材料・9品目）", "えび、カシューナッツ、かに、くるみ、小麦、そば、卵、乳、落花生（ピーナッツ）"],
              ["表示が勧められている（20品目）", "アーモンド、あわび、いか、いくら、オレンジ、キウイフルーツ、牛肉、ごま、さけ、さば、大豆、鶏肉、バナナ、ピスタチオ、豚肉、マカダミアナッツ、もも、やまいも、りんご、ゼラチン"],
            ],
          },
          after: [
            "サイトのアレルゲン表が「特定原材料8品目」のままになっていないか、まず確かめてください。古い表がAIに読まれると、カシューナッツの有無がわからないまま「8品目不使用」と答えられるおそれがあります。表は29品目すべての行を作り、「使用」「不使用」「同じ工場で扱う」を書き分けると、AIにも人にも読み違えが起きにくくなります。",
          ],
        },
        {
          heading: "商品ページに書く事実の一覧",
          paragraphs: [
            `消費者庁は2022年6月に「インターネット販売における食品表示の情報提供に関するガイドブック」を公表しています（[公表のページ](${SRC.guidebook})）。どの項目をどう出すかの詳しい考え方は、原文を確かめてください。AI検索の面から見ると、容器の表示と同じ事実をページの文字で出しておくことが、そのまま答えの材料になります。次の表は、AIに聞かれやすい順に並べたものです。`,
          ],
          table: {
            head: ["項目", "書き方の例", "よくある抜け"],
            rows: [
              ["アレルゲン", "29品目の表で「使用・不使用・同じ工場で扱う」を書き分ける", "画像だけ、8品目の古い表のまま"],
              ["原材料名", "容器の表示と同じ順で、文字で書く", "パッケージの写真だけ"],
              ["期限", "期限の種類（消費期限か賞味期限か）、製造日からの日数、お届け時点の残り日数の目安", "「日持ちします」だけ"],
              ["保存方法", "容器の表示と同じ文。冷凍品は解凍の方法と解凍後の扱い", "届いた後のことが書いていない"],
              ["配送温度帯", "常温・冷蔵・冷凍のどれで送るか。温度帯の違う商品の同梱の可否", "配送ページにしかない"],
              ["届くまでの日数", "注文から発送までの日数、受付の締切日（年と日付）", "季節商品の締切が古い年のまま"],
              ["内容量", "個数・重さ・1個あたりの大きさ", "「たっぷり」"],
              ["ギフト", "のし（表書きの種類）・包装・手提げ袋・メッセージカード、それぞれの料金", "「ギフト対応可」だけ"],
              ["製造者・製造所", "会社名と所在地。名産として売るなら原料の産地", "会社概要にしかない"],
            ],
          },
          after: [
            "期限の日数やお届け時点の残り日数は、実際の運用どおりの数字にしてください。製造日によって変わるなら「お届け時点で〇日以上」のように最小の値を書きます。",
          ],
        },
        {
          heading: "書き方の例：あいまいな言葉を事実に置き換える",
          paragraphs: [
            "左は、AIが条件に答えるときに使いにくい書き方の例、右は事実に置き換えた例です。数字は例なので、自分の商品の値に置き換えてください。",
          ],
          table: {
            head: ["使いにくい書き方", "置き換えの例"],
            rows: [
              ["日持ちするので手土産に", "賞味期限は製造日から30日。お届け時点で20日以上あります。"],
              ["アレルギーの方も安心", "卵・乳・小麦は使っていません。同じ工場でくるみと落花生を扱っています。"],
              ["冷凍でお届け", "冷凍便で発送します。届いたら冷凍庫で保存し、食べる前に冷蔵庫で6時間解凍してください。解凍後は冷蔵で2日以内に。"],
              ["お歳暮にぴったり", "2026年のお歳暮は12月20日（日）注文分まで、12月28日（月）までにお届けします。"],
              ["ギフト対応可", "のし（無地・御歳暮・内祝）は無料、包装は1個110円、手提げ袋は1枚55円です。"],
            ],
          },
          after: [
            "「アレルギーの方も安心」のように、誰にとっても安全だと読める言い方は避けてください。AIはその一文をそのまま答えに使うことがあり、食べる人の判断を誤らせるおそれがあります。",
          ],
        },
        {
          heading: "構造化データの例（焼き菓子の商品ページ）",
          paragraphs: [
            `Googleは、AIの機能のために特別な構造化データは要らないと書いています（[AI機能とウェブサイト](${SRC.googleAi})）。構造化データは、ページに見えている事実を機械が読みやすい形にもう一度書くものです。schema.org の Product には、アレルゲンや栄養成分の専用の項目がありません（nutrition と suitableForDiet は MenuItem と Recipe の項目です。[schema-dts](${SRC.schemaDts}) 2.1.0 の型定義で確認）。そのため、アレルゲン・期限・保存方法・温度帯は additionalProperty に、ページと同じ言葉で書きます。`,
          ],
          code: JSONLD_JA,
          after: [
            "価格・在庫・アレルゲン・期限はページに見えている内容と同じにしてください。本文にないことを構造化データだけに足さないこと、アレルゲンを変えた日に構造化データも直すことが大切です。WooCommerce の商品ページでは WooCommerce が商品の構造化データを出すので、上の例は、その中身を確かめたり、属性の名前を決めたりするときの見本として使ってください。",
          ],
        },
        {
          heading: "WordPress（WooCommerce）での手順",
          list: [
            "アレルゲン・期限の種類・配送温度帯・保存方法を、WooCommerce の商品の「属性」として登録します。属性は商品ページの「追加情報」に表として出るので、本文の表と同じ値にそろえます。",
            "カテゴリは「焼き菓子」「冷凍のお取り寄せ」「卵不使用」のように、お客様の条件で分けます。「卵不使用」のようなカテゴリは、属するすべての商品で確かめられたときだけ作ります。",
            "Nurevo AEO の設定でサイトの種類を「ネットショップ」にすると、住所や営業時間のない OnlineStore として出ます。WooCommerce が有効なら「ネットショップ」が提案されます（保存するまで何も変わりません）。",
            "最近公開した商品30件が、llms.txt とトップページの商品一覧（OfferCatalog）に載ります。載るのは商品名・URL・価格・通貨・在庫・SKU・カテゴリ名で、商品説明の本文は写しません。つまりカテゴリ名がそのままAI向けに出るので、温度帯や「卵不使用」のカテゴリは正確さがいっそう大事になります。品切れや季節の終了は、WooCommerce の在庫の状態を変えれば llms.txt にも反映されます。",
            "アレルギー・期限・配送のよくある質問は、商品ページに「Nurevo FAQ」ブロック（このページの質問）を置くと、そのページにだけ FAQPage として出ます。",
            "配送温度帯や締切日を llms.txt にまとめて載せたい場合は、開発者向けのフィルター webmcp_canary_llms_txt_lines で行を足せます。",
            "0.9.1 から SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データは重なりません。",
          ],
          after: [
            `プラグインは[WordPress.orgから無料で入れられます](${WP_ORG})。Nurevo はアレルゲンや期限の内容が正しいかは判断しません。確かめるのは店とメーカーです。`,
          ],
        },
        {
          heading: "季節商品・予約・品切れの書き方",
          paragraphs: [
            "お歳暮・クリスマスケーキ・おせち・バレンタインのような季節商品は、締切が過ぎた後も古いページがAIに読まれ続けることがあります。季節商品のページには、年・受付期間・お届け期間をはっきり書き、終わったら「2026年の受付は終了しました。2027年は〇月に案内します」のように終わったことを書きます。ページを消すより、終わったことを書いたほうが、AIが古い締切を答えにくくなります。",
            "予約の商品は「予約受付中」「受付終了」を在庫の状態とそろえてください。在庫のある・なしは llms.txt と商品一覧にも出るので、ページの文と在庫の状態が食い違わないようにします。",
          ],
        },
        {
          heading: "AIの回答を確かめる",
          paragraphs: [
            "月に1回、お客様が聞きそうな質問（「卵を使っていない焼き菓子のギフト」「冷凍で届く〇〇のお取り寄せ」「12月28日までに届くお歳暮」など）をAIに聞き、答えと出典を記録してください。とくに、アレルゲンと締切の答えが間違っていないかを見ます。",
            "間違いがあれば出典のページを確かめます。自社サイトなら古いアレルゲン表・季節商品のページ・カテゴリ名を直し、モールやグルメサイトなら掲載先の情報を直してもらいます（[掲載先の情報の直し方](/guide/fix-business-listings-ai-search)）。AIの回答は変わるため、直してもすぐ反映されるとは限りません。",
            "Nurevo の無料のAI診断では、ネットショップの場合、店名を入れずに商品の種類で聞く質問を月に1回 Perplexity に3つ聞いて、結果を残せます。Pro（月14,800円〜）では Perplexity での登場を続けて測り（ChatGPT は設定され次第）、回答の抜粋を残します。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "アレルゲン表が9品目（カシューナッツを含む）と推奨20品目（ピスタチオを含む）になっている",
            "アレルゲンが画像だけでなく、文字の表で書かれている",
            "「使用」「不使用」「同じ工場で扱う」が書き分けられている",
            "期限の種類と、お届け時点の残り日数の目安が書かれている",
            "配送温度帯と、温度帯の違う商品の同梱の可否が書かれている",
            "冷凍品に解凍の方法と解凍後の扱いが書かれている",
            "季節商品の締切に年が入っていて、終わったページには終了と書かれている",
            "のし・包装の対応と料金が書かれている",
            "商品の属性・構造化データ・本文の値が同じ",
            "月に1回、AIの回答でアレルゲンと締切が正しいかを確かめる",
          ],
        },
      ],
      faqs: [
        { q: "アレルゲン表は画像でもいいですか？", a: "画像だけだと、AIが読めない場合があります。画像を使うなら、同じ内容を文字の表でもページに書いてください。商品の属性と構造化データにも同じ値を入れると、どこから読まれても答えがそろいます。" },
        { q: "カシューナッツの表示はいつまでに直せばいいですか？", a: "容器包装の表示は、2026年4月1日から2年の経過措置があり、群馬県の説明では2028年3月31日までです。ただ消費者庁は、できるだけ早く表示するよう求めています。サイトの表は、古いままだとAIが誤って答えるおそれがあるので、早めに直すのがおすすめです。" },
        { q: "「〇〇不使用」のカテゴリを作ってもいいですか？", a: "そのカテゴリのすべての商品で確かめられたときだけにしてください。Nurevo AEO ではカテゴリ名が llms.txt と商品一覧にそのまま出るので、間違ったカテゴリはAI向けの情報にも広がります。同じ工場で扱っている場合は、そのことも商品ページに書きます。" },
        { q: "期限は何を書けばいいですか？", a: "期限の種類（消費期限か賞味期限か）、製造日からの日数、お届け時点で残っている日数の目安です。製造日によって変わるなら、最小の値を「〇日以上」と書きます。" },
        { q: "構造化データにアレルゲンの専用の項目はありますか？", a: "schema.org の Product にはありません（nutrition などは MenuItem と Recipe の項目です）。additionalProperty に「アレルゲン」「期限の種類」などの名前で、ページと同じ値を書いてください。" },
        { q: "お歳暮の締切を過ぎたページは消すべきですか？", a: "消すより、受付が終わったことと次の案内の時期を書いておくほうが安全です。消したページの古い情報がAIに残ることがあるためです。" },
        { q: "海外へ送る商品の英語ページは？", a: "国によってアレルゲンの品目が違います。たとえば米国の主要アレルゲンは、ごまを含む9品目です。売る国の決まりを確かめて、その国の品目で表を作ってください。" },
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
      title: "AI Search for Food & Sweets Shops: Allergens, Dates, Shipping | Nurevo",
      description: "How online food and sweets shops get allergens, best-by dates, storage, shipping temperature and gift options into AI answers, with Product JSON-LD and WooCommerce steps.",
      h1: "AI search for online food and sweets shops: getting allergens, dates, shipping temperature and gift options into AI answers",
      lead: "What gets an online food shop into AI answers is not more appetizing adjectives. It is the facts people check before ordering food: does it contain egg, how long does it keep, does it arrive frozen, will it arrive by a given date. Write those facts the same way in the product page text, the product attributes and the structured data. If you sell in the U.S., build your allergen table on the nine major food allergens, which include sesame since January 1, 2023.",
      intro: [
        "Written December 2, 2026 (JST). We read the FDA's food allergies page and Japan's Consumer Affairs Agency notices on the 2026 allergen change on the same day.",
        "This guide is for bakeries, confectioners, specialty food brands and gift-box shops that sell on their own site. It is not a guide to package labeling rules, and it is not legal advice: check labeling questions with your regulator or adviser. AI answers also change from day to day, and following this guide does not guarantee that an AI will mention your shop.",
      ],
      sections: [
        {
          heading: "What shoppers ask AI about food, and which facts answer it",
          paragraphs: [
            "Food is a category where buyers check more before ordering than almost anywhere else. Their AI questions usually come with conditions. For an AI to answer a condition, the fact has to be written as text somewhere on your page. Text inside a photo, or an ingredient panel uploaded only as an image, may not be read.",
          ],
          table: {
            head: ["Example question", "Fact that answers it", "Where to write it"],
            rows: [
              ["Egg-free baked gift box", "Allergens: what is in it and what is not", "Product page table, product attributes"],
              ["Cookies that keep well for a gift", "Date type and days left on arrival", "Product page, FAQ"],
              ["Frozen mochi delivered", "Shipping temperature and how to thaw", "Product page, category name"],
              ["Holiday gift that arrives by Dec 23", "Days to ship, order cutoff (with the year), delivery date options", "Product page, notices, shipping page"],
              ["Gift wrap and message card", "Wrapping, cards and their prices", "Product page, gifts page"],
              ["Regional specialty food online", "Where it is made, where ingredients come from", "Product page, about page"],
            ],
          },
          after: [
            "In every case, what an AI can use is a fact the shop stated plainly. Words like \"artisan\" or \"worry-free\" don't answer a condition.",
          ],
        },
        {
          heading: "Allergens: build the table on the rules of the country you ship to",
          paragraphs: [
            `In the U.S., the FDA lists nine major food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame. The 2004 FALCPA named the first eight; the FASTER Act, signed April 23, 2021, added sesame, and the requirements apply to sesame from January 1, 2023. On labels, the allergen's food source appears in parentheses after the ingredient or in a \"Contains\" statement ([FDA](${SRC.fdaAllergy})).`,
            `Other countries use other lists. Japan, for example, added cashew nut to its mandatory list on April 1, 2026, making nine mandatory items (shrimp, cashew nut, crab, walnut, wheat, buckwheat, egg, milk, peanut) plus 20 recommended items, with a two-year transition ([Consumer Affairs Agency](${SRC.caaAmend}), [Gunma Prefecture](${SRC.gunma})). If you ship to more than one country, keep one table per market.`,
          ],
          table: {
            head: ["Write this", "Example"],
            rows: [
              ["Contains", "Wheat, Eggs, Milk, Tree nuts (almond)"],
              ["Does not contain", "Peanuts, Sesame, Soy, Fish, Crustacean shellfish"],
              ["Shared facility", "Made in a facility that also handles peanuts and walnuts"],
            ],
          },
          after: [
            "Give every allergen its own row, and say \"contains\", \"does not contain\" or \"shared facility\" for each. A table that is out of date, or only says \"nut-free\" without naming tree nuts and peanuts separately, can lead an AI to answer a safety question wrongly.",
          ],
        },
        {
          heading: "The facts to put on every product page",
          paragraphs: [
            "From an AI search point of view, writing the same facts as your package label in page text is what turns them into answer material. The table below is ordered roughly by how often these come up in questions.",
          ],
          table: {
            head: ["Item", "How to write it", "Common gap"],
            rows: [
              ["Allergens", "One row per allergen: contains / does not contain / shared facility", "Image only, or a list missing sesame"],
              ["Ingredients", "As text, in the same order as the label", "Packaging photo only"],
              ["Dates", "Date type as printed (best by, use by), days from production, minimum days left on arrival", "\"Keeps well\""],
              ["Storage", "Same wording as the label; for frozen items, how to thaw and how long after thawing", "Nothing about after delivery"],
              ["Shipping temperature", "Ambient, chilled or frozen, and whether mixed-temperature orders ship together", "Only on the shipping page"],
              ["Lead time", "Days to ship and order cutoffs with the year", "Last year's holiday cutoff still live"],
              ["Net contents", "Count, weight, size per piece", "\"Generous box\""],
              ["Gifts", "Wrapping, message cards, gift receipts, and their prices", "\"Gift options available\""],
              ["Made by", "Company name and location; ingredient origin if you sell it as a regional specialty", "Only on the about page"],
            ],
          },
          after: [
            "Use the numbers you actually ship with. If the days left on arrival vary by batch, state the minimum, such as \"at least 20 days\".",
          ],
        },
        {
          heading: "Rewrite vague copy as facts",
          paragraphs: [
            "Left: wording that an AI can't use to answer a condition. Right: the same message as facts. The numbers are examples; use your own.",
          ],
          table: {
            head: ["Hard to use", "Rewritten"],
            rows: [
              ["Keeps well, perfect for gifting", "Best by 30 days from baking. At least 20 days left when it arrives."],
              ["Allergy-friendly", "Made without egg, milk or wheat. Our kitchen also handles walnuts and peanuts."],
              ["Ships frozen", "Ships frozen. Keep in the freezer; thaw in the fridge for 6 hours before eating and eat within 2 days."],
              ["Order now for the holidays", "Order by December 16, 2026 for delivery by December 23."],
              ["Gift options available", "Gift wrap $4, message card free, gift receipt on request."],
            ],
          },
          after: [
            "Avoid lines like \"safe for everyone with allergies\". An AI may quote that sentence as is, and it can lead someone to a wrong decision about what they eat.",
          ],
        },
        {
          heading: "Structured data example (a baked goods product page)",
          paragraphs: [
            `Google says no special markup is needed for its AI features ([AI features and your website](${SRC.googleAi})). Structured data restates what is already visible on the page in a form machines read easily. schema.org's Product has no dedicated property for allergens or nutrition (nutrition and suitableForDiet belong to MenuItem and Recipe, as the [schema-dts](${SRC.schemaDts}) 2.1.0 type definitions show). So put allergens, date type, storage and shipping temperature in additionalProperty, using the same words as the page.`,
          ],
          code: JSONLD_EN,
          after: [
            "Keep price, stock, allergens and dates identical to the visible page. Don't add anything to structured data that the page doesn't say, and update it the same day you change a recipe. On WooCommerce product pages, WooCommerce outputs its own Product markup; use the example above to check that markup and to name your attributes.",
          ],
        },
        {
          heading: "WordPress (WooCommerce) steps",
          list: [
            "Add allergens, date type, shipping temperature and storage as WooCommerce product attributes. Attributes appear as a table under \"Additional information\" on the product page, so keep them identical to the table in your description.",
            "Organize categories by the conditions shoppers ask about: \"Baked goods\", \"Frozen\", \"Egg-free\". Create a category like \"Egg-free\" only when every product in it has been checked.",
            "In Nurevo AEO settings, choose the Online shop site type. Your shop is published as an OnlineStore with no address or hours. With WooCommerce active, Online shop is suggested (nothing changes until you save).",
            "Your 30 most recently published products go into llms.txt and the front-page product catalogue (OfferCatalog): name, URL, price, currency, stock, SKU and category names. Product descriptions are not copied. Category names go out to AI as they are, which is why accurate temperature and \"egg-free\" categories matter. When a product sells out or a season ends, changing its WooCommerce stock status updates llms.txt too.",
            "Put allergy, date and shipping FAQs on the product page with the Nurevo FAQ block set to \"This page's own questions\". They are published as FAQPage on that page only.",
            "To add a block of shipping temperatures or holiday cutoffs to llms.txt, developers can use the webmcp_canary_llms_txt_lines filter.",
          ],
          after: [
            `The plugin is [free on WordPress.org](${WP_ORG}). Nurevo does not check whether your allergen or date information is correct. That is for the shop and the manufacturer.`,
          ],
        },
        {
          heading: "Seasonal items, preorders and sold-out products",
          paragraphs: [
            "Holiday gift boxes, Christmas cakes and Valentine's chocolates can keep being read by AI long after the cutoff. On seasonal pages, write the year, the order window and the delivery window. When the season ends, say so: \"Orders for 2026 are closed. 2027 orders open in October.\" A page that says it has ended is less likely to produce an old cutoff in an AI answer than a deleted page whose copies live on elsewhere.",
            "For preorders, keep \"taking preorders\" and \"closed\" in step with the stock status. Stock status also goes into llms.txt and the product catalogue, so the page text and stock status should never disagree.",
          ],
        },
        {
          heading: "Checking AI answers",
          paragraphs: [
            "Once a month, ask AI assistants the questions your customers would ask (\"egg-free baked gift box\", \"frozen mochi delivered\", \"holiday cookies that arrive by December 23\") and record the answers and sources. Pay most attention to allergens and cutoffs.",
            "If an answer is wrong, find the page it cites. On your own site, fix old allergen tables, seasonal pages and category names. On marketplaces and food sites, ask for the listing to be corrected (see [fixing listings AI reads](/guide/fix-business-listings-ai-search)). AI answers change, so a fix may not show up right away.",
            "For online shops, Nurevo's free AI check asks Perplexity three product-category questions once a month without naming your shop, and keeps the results. Pro (from USD 99/month) measures appearances on Perplexity continuously (ChatGPT once configured) and keeps answer excerpts.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The allergen table follows the list of each country you ship to (in the U.S., the nine major allergens including sesame)",
            "Allergens are written as text, not only in an image",
            "Each allergen says contains, does not contain or shared facility",
            "Date type and minimum days left on arrival are stated",
            "Shipping temperature, and whether mixed-temperature orders ship together, are stated",
            "Frozen items say how to thaw and how long they keep after thawing",
            "Seasonal cutoffs include the year, and ended seasons say they have ended",
            "Gift options and their prices are listed",
            "Product attributes, structured data and page text match",
            "Someone checks AI answers for allergens and cutoffs every month",
          ],
        },
      ],
      faqs: [
        { q: "Is an allergen chart image enough?", a: "An image alone may not be read by AI. If you use one, write the same table as text on the page, and put the same values in product attributes and structured data so every source gives the same answer." },
        { q: "Which allergens should a U.S. shop list?", a: "The FDA's nine major food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame. Sesame has been covered since January 1, 2023. Name the specific tree nut, fish or shellfish." },
        { q: "Can I create an \"egg-free\" category?", a: "Only if every product in it has been checked. Nurevo AEO publishes category names to llms.txt and the product catalogue as they are, so a wrong category spreads into AI-facing data. If the kitchen also handles egg, say so on the product page." },
        { q: "What should I write about dates?", a: "The date type as printed on the package, the number of days from production, and the minimum number of days left on arrival. If it varies by batch, write the minimum." },
        { q: "Does schema.org have an allergen property for products?", a: "Not on Product. nutrition and suitableForDiet belong to MenuItem and Recipe. Use additionalProperty with names like \"Contains\" and \"Date type\", and the same values as the page." },
        { q: "Should I delete holiday pages after the cutoff?", a: "It is usually safer to keep them and say the season has ended and when the next one opens, because old information from a deleted page can stay in AI answers." },
        { q: "I also ship to Japan. Anything different?", a: "Yes. Japan's mandatory list has nine items and includes buckwheat and cashew nut (from April 1, 2026), and does not include sesame, which is on the recommended list. Keep a table per market." },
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
