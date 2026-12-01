// Content page (EC, industry): AI search for online shops that sell
// cosmetics and health foods / supplements. What AI can quote from a product
// page, how to keep every AI-facing part (product name, category, FAQ, JSON-LD,
// llms.txt, reviews, alt text) inside the claims the law allows, and how to
// check AI answers. Separate from online-shop-ai-search (shop-level facts:
// OnlineStore, returns, shipping), agency-regulated-industry-clients-ai-search
// (the agency's review workflow and contract), subscription-products-ai-search
// (定期便 conditions) and ec-product-variants-specs-ai-search (variants).
//
// Written 2026-12-01 17時 (JST).
//
// Outside facts and where they were read (2026-12-01):
// - Osaka Prefecture 化粧品の効能効果の範囲 (updated 2017-03-06): 56 items,
//   based on 平成12年12月28日 局長通知 and 平成23年7月21日 通知; items such as
//   (19) 肌を整える (20) 肌のキメを整える (23) 肌をひきしめる (24) 皮膚にうるおいを
//   与える (56) 乾燥による小ジワを目立たなくする; make-up effects
//   (化粧くずれを防ぐ, 小じわを目立たなくみせる) and feel (清涼感を与える) may be
//   shown as long as true (H13 医薬監麻288).
// - MHLW 医薬品等適正広告基準 (平成29年9月29日 薬生発0929第4号): covers
//   化粧品; 第2: all media incl. ウェブサイト and SNS; 第4 3(2) cosmetics claims
//   must stay within 平成23年7月21日 薬食発0721第1号; 第4 3(5) no guarantee of
//   efficacy or safety; 第4 3(6) no superlatives; 第4 10 no 推せん etc. by
//   医薬関係者・理容師・美容師・病院 etc.
// - MHLW 課徴金制度の導入について: 公布 令和元年12月4日, 施行 令和3年8月1日;
//   対象 = 薬機法第66条第1項 (虚偽・誇大広告); 対価合計額 × 4.5%; no order
//   when the amount is under 225万円 (≈ sales 5,000万円); 景表法 課徴金 3%
//   deduction; 50% reduction for self-reporting.
// - Shizuoka Prefecture 健康保持増進効果 page (updated 2023-09-25): 健康増進法
//   第65条第1項 text (何人も … 著しく事実に相違する表示 … 著しく人を誤認させる
//   ような表示をしてはならない); testimonials are not automatically 虚偽誇大
//   but judged on the whole; 「個人の感想です」「効果を保証するものではありません」
//   do not change the judgement; examples incl. 「消費者庁承認済み」.
// - MHLW 関東信越厚生局 page (2026-01-22): 第66条 勧告・命令.
// - CAA 健康増進法（誇大表示の禁止）index: 留意事項 令和4年12月5日一部改定;
//   internet monitoring reports, latest 令和8年9月4日 (Apr–Jun 2026).
// - FDA "Is It a Cosmetic, a Drug, or Both?" (updated 2024-09-11): intended
//   use from claims on labeling, in advertising, on the Internet; consumer
//   perception; ingredients. Drug claim examples: restore hair growth, reduce
//   cellulite, increase or decrease melanin production, regenerate cells.
// - FDA "Wrinkle Treatments and Other Anti-aging Products" (current as of
//   2022-02-25): moisturizing / making lines less noticeable = cosmetic;
//   removing wrinkles or increasing collagen production = drug or device.
// - FDA "Structure/Function Claims" (2024-03-28) and "Notifications for
//   Structure/Function…" (2023-02-09): no disease claims; disclaimer
//   "This statement has not been evaluated by the Food and Drug
//   Administration." / "This product is not intended to diagnose, treat, cure,
//   or prevent any disease."; notify FDA within 30 days after first marketing;
//   substantiation required.
// - FTC Health Products Compliance Guidance (Dec 2022), read 2026-11-27 for
//   agency-regulated-industry-clients-ai-search.
// Not stated (could not be read): text of the 令和4年 留意事項 and the 令和6年
//   第65条 Q&A (PDFs blocked), 機能性表示食品 label wording, eCFR 101.93.
//
// Nurevo facts (plugin 0.9.2 code and readme): Online shop site type; the 30
// most recently published WooCommerce products go into llms.txt (name, URL,
// price, currency, stock, SKU, categories) and the front-page OfferCatalog
// (plus brand, image, and a rating only when real reviews exist); product
// descriptions are not copied; WooCommerce keeps its own Product markup on
// product pages; per-page settings; FAQ block; 0.9.1 coexists with SEO SIMPLE
// PACK and VK All in One Expansion Unit.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  osaka: "https://www.pref.osaka.lg.jp/o100100/yakumu/shinsa/hyou1-4.html",
  adStandard: "https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/0000179264.pdf",
  surcharge: "https://www.mhlw.go.jp/content/000609186.pdf",
  shizuoka: "https://www.pref.shizuoka.jp/kenkofukushi/eiseiyakuji/shokuanzen/shokuhinhyojiinfo/1025227.html",
  kouseikyoku: "https://kouseikyoku.mhlw.go.jp/kantoshinetsu/gyomu/bu_ka/shokuhin/kenkohoji_kyoi.html",
  caaHealth: "https://www.caa.go.jp/policies/policy/representation/extravagant_advertisement/index.html",
  fdaCosmeticDrug: "https://www.fda.gov/cosmetics/laws-regulations/it-cosmetic-drug-or-both-or-it-soap",
  fdaWrinkle: "https://www.fda.gov/cosmetics/products/wrinkle-treatments-and-other-anti-aging-products",
  fdaSF: "https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/structurefunction-claims",
  fdaNotify: "https://www.fda.gov/food/information-industry/structurefunction-claim-notification-dietary-supplements",
  ftcHealth: "https://www.ftc.gov/system/files/ftc_gov/pdf/Health-Products-Compliance-Guidance.pdf",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  merchantListing: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing",
};

const JSONLD_JA = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "保湿化粧水 150mL",
  "brand": { "@type": "Brand", "name": "（ブランド名）" },
  "sku": "LT-150",
  "category": "化粧水",
  "description": "乾燥しやすい肌向けの化粧水。肌にうるおいを与え、キメを整えます。150mL。無香料。",
  "image": "https://example.jp/img/lt-150.jpg",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "区分", "value": "化粧品" },
    { "@type": "PropertyValue", "name": "全成分", "value": "水、グリセリン、BG、…（容器の表示と同じ順）" },
    { "@type": "PropertyValue", "name": "内容量", "value": "150mL" },
    { "@type": "PropertyValue", "name": "製造販売元", "value": "（会社名）" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "3300",
    "priceCurrency": "JPY",
    "availability": "https://schema.org/InStock",
    "url": "https://example.jp/products/lt-150"
  }
}`;

const JSONLD_EN = `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Hydrating Toner 5 fl oz",
  "brand": { "@type": "Brand", "name": "(Brand name)" },
  "sku": "LT-150",
  "category": "Toner",
  "description": "Toner for dry skin. Moisturizes and leaves skin feeling smooth. 5 fl oz. Fragrance-free.",
  "image": "https://example.com/img/lt-150.jpg",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Product type", "value": "Cosmetic" },
    { "@type": "PropertyValue", "name": "Ingredients", "value": "Water, Glycerin, Butylene Glycol, … (same order as the label)" },
    { "@type": "PropertyValue", "name": "Net contents", "value": "5 fl oz (150 mL)" },
    { "@type": "PropertyValue", "name": "Distributed by", "value": "(Company name)" }
  ],
  "offers": {
    "@type": "Offer",
    "price": "22.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://example.com/products/lt-150"
  }
}`;

export default {
  slug: "cosmetics-supplements-shop-ai-search",
  targetQueries: [
    "化粧品 ネットショップ AI検索対策 薬機法",
    "健康食品 サプリ EC LLMO 対策 健康増進法",
    "化粧品 構造化データ 効能 書き方",
    "cosmetics ecommerce AI search optimization claims",
    "supplement brand GEO FDA FTC claims",
    "skincare product page ChatGPT recommendations compliance",
  ],
  related: ["online-shop-ai-search", "agency-regulated-industry-clients-ai-search", "subscription-products-ai-search", "ec-product-variants-specs-ai-search", "faq-page-ai-search"],
  locales: {
    ja: {
      title: "化粧品・健康食品のネットショップのAI検索対策：薬機法の範囲で書く手順 | Nurevo",
      description: "化粧品・健康食品の通販サイトが、薬機法・健康増進法の範囲で商品ページ・FAQ・構造化データ・llms.txtを書き、AIに正しく読ませる手順。言い換え表とWordPressでの確認方法つき。",
      h1: "化粧品・健康食品のネットショップのAI検索対策：薬機法・健康増進法の範囲で商品情報をAIに読ませる手順",
      lead: "化粧品や健康食品のネットショップがAIの回答に正しく出るために効くのは、効能を強く書くことではなく、成分・容量・価格・使い方・区分（化粧品か、機能性表示食品かなど）といった確かめられる事実を、商品ページ・FAQ・構造化データ・llms.txtに同じ言葉でそろえることです。そのとき、商品名・カテゴリ名・FAQ・構造化データの説明文もすべて「広告・表示」として見られます。化粧品なら厚生労働省が定めた56項目の効能の範囲、健康食品なら健康増進法の誇大表示の禁止を超えないことが前提です。",
      intro: [
        "作成日：2026年12月1日（日本時間）。厚生労働省の医薬品等適正広告基準と課徴金制度の資料、大阪府の「化粧品の効能効果の範囲」、静岡県と関東信越厚生局の健康増進法の説明を同じ日に読んで確かめました。",
        "この記事は、化粧品・医薬部外品・健康食品・サプリメントを自社サイトで売る事業者と、その担当者向けです。法律に当たるかの最終判断は、事業者と専門家（薬事の担当者、弁護士、都道府県の薬務課や保健所の窓口など）が行うもので、この記事は法的な助言ではありません。また、AIの回答は日や聞き方で変わり、この記事のとおりにしてもAIに必ず出るわけではありません。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていなかったこと",
          paragraphs: [
            "「化粧品 AI検索対策」「EC LLMO 薬機法」「supplement GEO」「beauty brand AI search」などで上位に出る日本語6本・英語5本を、2026年12月1日に読みました。化粧品ブランド向けの記事は「成分の横に配合目的を書く」「効能を保証へ広げない」と書いており、英語の記事にはChatGPTが成分の質問では論文や公的機関のページを、商品の質問では掲示板やメディアを引用しやすいという調査（DataForSEOのデータを使ったもの）もありました。一方で、次のことはどの記事にもありませんでした。",
          ],
          list: [
            "化粧品の効能の範囲（56項目）や健康増進法の条文など、一次情報へのリンクと、その範囲での言い換え",
            "商品名・カテゴリ名・レビュー・画像の代替テキストのように、AIが拾うのに見落としやすい場所の確認",
            "構造化データ（JSON-LD）の具体例と、WordPress（WooCommerce）で何がどこに出るか",
            "AIが自社の商品に「効く」と言っていないかを確かめる手順",
          ],
          after: ["以下では、この4つを埋めます。"],
        },
        {
          heading: "AIに読まれる部分も「広告・表示」になる",
          paragraphs: [
            "FAQ、構造化データ、llms.txtはAIのために足す部分ですが、どれも誰でも開ける公開情報です。読んだ行政の資料で確かめられたことは次のとおりです。",
          ],
          table: {
            head: ["分かっていること", "出典"],
            rows: [
              ["医薬品等適正広告基準は化粧品も対象。新聞・テレビだけでなく「ウェブサイト及びソーシャル・ネットワーキング・サービス等のすべての媒体」の広告が対象", "医薬品等適正広告基準（平成29年9月29日 薬生発0929第4号）第1・第2"],
              ["承認を要しない化粧品の効能は、平成23年7月21日の通知（化粧品の効能の範囲の改正について）の範囲を超えてはならない", "同 第4の3(2)"],
              ["効能や安全性を保証する表現、最大級の表現、医薬関係者・理容師・美容師・病院などが推せんしているような広告はしてはならない", "同 第4の3(5)(6)、第4の10"],
              ["化粧品の効能の範囲は56項目（例：肌を整える、肌のキメを整える、皮膚にうるおいを与える、乾燥による小ジワを目立たなくする）。化粧くずれを防ぐなどのメーキャップ効果や、清涼感を与えるなどの使用感は、事実に反しない限り表示できる", "大阪府「化粧品の効能効果の範囲」"],
              ["健康増進法第65条第1項：「何人も」、食品として販売する物について広告その他の表示をするとき、健康保持増進効果等について著しく事実に相違する、または著しく人を誤認させる表示をしてはならない", "静岡県、関東信越厚生局"],
              ["体験談を使うこと自体がすぐに違反になるわけではないが、全体として実際にない効果があると思わせれば虚偽誇大広告。「個人の感想です」「効果を保証するものではありません」と書いても判断は変わらない", "静岡県"],
              ["薬機法第66条第1項（虚偽・誇大広告）の違反には、2021年8月1日から課徴金（対象期間の売上の4.5%）がある。計算した額が225万円未満なら命じられない", "厚生労働省「課徴金制度の導入について」"],
              ["消費者庁は、インターネット上の健康食品などの虚偽・誇大表示への改善指導を定期的に公表している（最新は2026年9月4日、2026年4〜6月分）", "消費者庁 健康増進法（誇大表示の禁止）"],
            ],
          },
          after: [
            `出典：[医薬品等適正広告基準](${SRC.adStandard})、[大阪府 化粧品の効能効果の範囲](${SRC.osaka})、[静岡県 健康保持増進効果の誇大広告](${SRC.shizuoka})、[関東信越厚生局 虚偽・誇大広告等の禁止](${SRC.kouseikyoku})、[厚生労働省 課徴金制度の導入について](${SRC.surcharge})、[消費者庁 健康増進法（誇大表示の禁止）](${SRC.caaHealth})。`,
            "llms.txtや構造化データを名指しした行政の説明は、読んだ資料には見当たりませんでした。それでも、基準が「すべての媒体」を対象にしている以上、「AI向けだから強く書いてよい」と考える理由はありません。むしろAIは短い文をそのまま抜き出すので、説明文に1行でも行き過ぎた言い方があると、その1行が回答に使われます。",
          ],
        },
        {
          heading: "まず商品の区分を決め、言える範囲を確かめる",
          paragraphs: [
            "同じ「肌」「健康」の商品でも、区分によって書ける内容が違います。ページを書く前に、商品ごとに区分を1つ決めて台帳に書いてください。",
          ],
          table: {
            head: ["区分", "書ける効能の範囲", "確かめる書類"],
            rows: [
              ["化粧品", "56項目の効能の範囲と、事実に合うメーキャップ効果・使用感", "大阪府などが公開している効能の範囲の一覧"],
              ["医薬部外品（薬用化粧品など）", "その商品で承認された効能効果", "製造販売元の承認内容"],
              ["機能性表示食品・特定保健用食品・栄養機能食品", "届け出た、または許可・定められた表示の範囲", "届出・許可の内容（消費者庁の各制度のページ）"],
              ["いわゆる健康食品（上のどれでもない食品）", "健康保持増進効果をうたう表示は原則として避ける。栄養成分の量や原材料などの事実を書く", "健康増進法・景品表示法の資料"],
            ],
          },
          after: [
            "区分があいまいなまま「美白」「ダイエット」のような言葉を商品名やカテゴリ名に入れると、AI向けの出力すべてにその言葉が広がります。区分と表示の範囲は、製造販売元や薬事の担当者に確かめてください。",
          ],
        },
        {
          heading: "言い換えの例：事実と使用感で伝える",
          paragraphs: [
            "AIに選ばれやすいのは、強い言い切りより、質問にそのまま答えられる具体的な事実です。たとえば「敏感肌でも使える化粧水は」と聞かれたとき、AIが答えに使えるのは「無香料」「アルコール（エタノール）不使用」「パッチテスト済み（すべての方に刺激が起きないわけではありません）」のような確かめられる事実です。次は書き方の例です。左の列は、化粧品や健康食品では範囲を超えるおそれがある書き方の例で、右の列は事実と使用感に置き換えたものです。",
          ],
          table: {
            head: ["避けたい書き方の例", "置き換えの例"],
            rows: [
              ["シミが消える美容液", "うるおいを与えてキメを整える美容液（効能は範囲の内容にとどめる）"],
              ["ニキビが治る洗顔料", "皮脂や汚れを落とす洗顔料。成分と使い方を書く"],
              ["細胞から若返る／アンチエイジング", "うるおいを与えて肌を整える。56項目の中の言葉を使い、使える根拠があるかは製造販売元に確認"],
              ["飲むだけでやせるサプリ", "1日2粒で〇〇（原材料）を△mg。内容量・原材料・飲み方を書く"],
              ["医師も推薦／No.1／副作用なし", "製造所・内容量・原材料・アレルゲンなど、確かめられる事実を書く"],
              ["花粉の季節に、鼻の不調に", "疾病や症状に効くと読める表現は避け、商品の事実だけを書く"],
            ],
          },
          after: [
            "これは考え方の例で、どの言葉が適法かを判断するものではありません。56項目の中の言葉でも、商品に合っているかの根拠は必要です。表示する前に製造販売元に確かめてください。",
          ],
        },
        {
          heading: "AIが拾う場所ごとの確認表",
          paragraphs: [
            "AI向けの出力は、商品説明の本文だけから作られるわけではありません。ネットショップで見落としやすい場所を含めて、確かめる場所を並べました。",
          ],
          table: {
            head: ["場所", "起きやすいこと", "確かめ方"],
            rows: [
              ["商品名", "「美白」「やせる」「〇〇に効く」が名前に入り、llms.txt・構造化データ・カートにも広がる", "名前は商品の種類・容量・特徴（無香料など）にする"],
              ["カテゴリ名・タグ名", "「シミ対策」「便秘対策」のような症状名のカテゴリ", "「化粧水」「美容液」「ビタミン」など商品の種類で分ける"],
              ["商品説明・FAQ", "答えを短くして条件（使い方、個人差）が抜ける", "FAQの答えにも量・使い方・注意事項を残す"],
              ["構造化データの説明文", "本文にない効果が説明文だけに入る", "本文から写す。本文を直した日に構造化データも直す"],
              ["レビュー", "「シミが消えた」「血圧が下がった」などのレビューを、店が選んで目立つ場所に出す", "店が選んで載せるレビューは広告として見る。打ち消しの一文では直らない"],
              ["画像と代替テキスト", "使用前後の写真に「劇的に改善」などと書く", "画像の内容（容器、テクスチャー）だけを書く"],
              ["ブログ・コラム", "成分の一般的な効果の記事から、自社の商品ページへ直接つなぐ", "記事と商品の関係を確かめる。症状や病気の記事から商品へ誘導しない"],
            ],
          },
        },
        {
          heading: "商品ページに書く事実（AIが答えに使えるもの）",
          paragraphs: [
            "AIは「〇〇が入っていない化粧水は」「1日あたりいくらのサプリは」「定期便の解約条件は」のような質問に答えるとき、商品ページの具体的な事実を使います。効能の言葉を増やすより、次の事実を本文と構造化データにそろえて書くほうが、答えの材料になります。",
          ],
          list: [
            "区分（化粧品、医薬部外品、機能性表示食品など）と、機能性表示食品なら届出番号",
            "全成分または原材料（容器の表示と同じ順）、アレルゲン",
            "内容量、1回・1日あたりの量、何日分か",
            "税込の価格、定期便ならその条件（[定期便の条件の書き方](/guide/subscription-products-ai-search)）",
            "使い方、使用上の注意、保管方法",
            "製造販売元・販売者の名前、問い合わせ先",
            "返品・交換の条件（[ネットショップのAI検索対策](/guide/online-shop-ai-search)）",
          ],
        },
        {
          heading: "構造化データの例（化粧品の商品ページ）",
          paragraphs: [
            "Googleは、AI Overviewsのために特別な構造化データは要らず、構造化データはページに見える内容と合わせるよう書いています。商品ページの構造化データは、本文と同じ事実だけで書きます。説明文（description）に効能を足さないこと、成分や区分を additionalProperty に事実として書くことがポイントです。",
          ],
          code: JSONLD_JA,
          after: [
            `価格・在庫・区分などはページに見えている内容と同じにしてください。Googleの商品の構造化データでは、Offer の price と priceCurrency が必要です（[Googleの説明](${SRC.merchantListing})、[AI機能とウェブサイト](${SRC.googleAi})）。WooCommerceの商品ページでは、WooCommerceが商品の構造化データを出します。上の例は、その中身を確かめるときの見本として使ってください。`,
          ],
        },
        {
          heading: "WordPress（WooCommerce）での手順",
          paragraphs: [
            "無料のNurevo AEOをWooCommerceのショップで使う場合、何がどこに出るかは次のとおりです。",
          ],
          list: [
            "設定のサイトの種類で「ネットショップ」を選ぶと、住所や営業時間のない OnlineStore として出ます。WooCommerceが有効なら「ネットショップ」が提案されます（保存するまで何も変わりません）。",
            "最近公開した商品30件が、llms.txt とトップページの商品一覧（OfferCatalog）に載ります。載るのは商品名・URL・価格・通貨・在庫・SKU・カテゴリ名（構造化データにはブランドと画像、実際のレビューがあるときだけ評価の平均と件数）です。商品説明の本文は写しません。つまり、商品名とカテゴリ名がそのままAI向けに出るので、ここに効能の言葉を入れないでください。",
            "商品ページの構造化データはWooCommerceのものをそのまま使い、Nurevo AEOは重ねて出しません。",
            "FAQは「Nurevo FAQ」ブロックを置いたページにだけ表示され、そのページにだけ FAQPage として出ます。見えない質問が構造化データだけに入ることはありません。",
            "確認が済んでいないページは、編集画面のサイドバー「Nurevo AEO」で llms.txt から外したり、Nurevo の構造化データを出さない設定にしたりできます。",
            "0.9.1 から SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データは重なりません。",
          ],
          after: [
            `プラグインは[WordPress.orgから無料で入れられます](${WP_ORG})。Nurevo は文章の適法性を判断しません。確かめるのは事業者と専門家です。`,
          ],
        },
        {
          heading: "AIの回答を確かめる",
          paragraphs: [
            "化粧品・健康食品で気をつけたいのは、AIが自社の商品について「シミが消える」「〇〇に効く」のように、店が言っていない効果を答えることです。月に1回、お客様が聞きそうな質問（「乾燥肌向けの無香料の化粧水は」「〇〇（成分）のサプリはどれがいい」など）でAIに聞き、答えと出典を記録してください。",
            "誤った説明があれば、まず出典になったページを確かめます。自社サイトなら商品名・カテゴリ・レビュー・古いコラムを直し、モールや比較サイトなら掲載先の情報を直してもらいます（[掲載先の情報の直し方](/guide/fix-business-listings-ai-search)）。AIの回答は変わるため、直してもすぐ反映されるとは限りません。",
            "Nurevo の無料のAI診断では、ネットショップの場合、店名を入れずに商品の種類で聞く質問を月に1回 Perplexity に3つ聞いて、結果を残せます。Pro（月14,800円〜）では Perplexity での登場を続けて測り（ChatGPT は設定され次第）、回答の抜粋を残します。抜粋は、AIが誤った効果を言っていないかを薬事の担当者と確かめる材料になります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "商品ごとに区分（化粧品・医薬部外品・機能性表示食品など）が決まっている",
            "効能の言葉が、区分ごとの範囲（56項目、承認、届出など）に収まっている",
            "商品名とカテゴリ名に、効能・症状・病気の言葉が入っていない",
            "FAQの答えに、量・使い方・注意事項が残っている",
            "構造化データの説明文と価格が、本文と同じ",
            "「No.1」「医師推薦」「副作用なし」「必ず」などの言葉がない",
            "店が選んで載せるレビューに、効能を言い切るものがない",
            "使用前後の写真と代替テキストに、効果をうたう言葉がない",
            "製造販売元や薬事の担当者が確認し、確認した日を記録した",
            "月に1回、AIの回答で誤った効果が言われていないかを確かめる",
          ],
        },
      ],
      faqs: [
        { q: "AIに選ばれるには、効能をはっきり書いたほうがいいですか？", a: "いいえ。効能の言葉は法律で書ける範囲が決まっています。AIが答えに使いやすいのは、成分・容量・価格・使い方・区分などの確かめられる事実です。事実を本文・FAQ・構造化データに同じ言葉でそろえてください。" },
        { q: "構造化データやllms.txtも薬機法の対象ですか？", a: "読んだ行政の資料に、これらを名指しした説明はありませんでした。ただ、医薬品等適正広告基準はウェブサイトやSNSを含むすべての媒体の広告を対象にしています。誰でも開ける公開情報なので、ページと同じ基準で確かめるのが安全です。" },
        { q: "「個人の感想です」と書けば、レビューに効果が書かれていても大丈夫ですか？", a: "静岡県の説明では、「個人の感想です」「効果を保証するものではありません」と書いても、虚偽誇大広告に当たるかの判断は変わりません。店が選んで目立たせるレビューは広告として見てください。" },
        { q: "成分の一般的な効果を説明する記事は書けますか？", a: "記事の内容と商品ページへのつなぎ方によっては、商品の広告と見られることがあります。症状や病気の記事から商品へ誘導しない、記事の中で商品が効くと読めるようにしない、を守り、迷う場合は専門家に確かめてください。" },
        { q: "違反するとどうなりますか？", a: "薬機法の虚偽・誇大広告には、2021年8月から売上の4.5%の課徴金があります（計算した額が225万円未満なら命じられません）。健康食品の誇大表示には、健康増進法に基づく勧告や命令があります。" },
        { q: "AIが自社の商品に効能があると答えていたら？", a: "出典になったページを確かめ、自社サイトの商品名・カテゴリ・レビュー・古い記事、モールや比較サイトの掲載情報を直してください。AIの回答は変わるため、月に1回、同じ質問で確かめます。" },
        { q: "海外向けに英語のページも作るときは？", a: "国によって決まりが違います。たとえば米国では、FDAは広告やウェブサイトでの表現から化粧品か医薬品かを判断し、サプリメントの構造・機能の表示には決まった注意書きを求めています。販売する国の決まりを確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、ショップがAIにどう読まれているかを見る",
        body: "無料のAI診断は登録不要で、構造化データ・llms.txt・AI検索のクローラーを許可しているかを確かめられます。WooCommerceのショップなら、Nurevo AEOで商品の一覧と返品の条件を無料で整えられます。",
        label: "AIへの読まれやすさを無料で診断",
        href: "/check",
        secondary: { label: "WordPress.orgから無料で入れる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの商標、PerplexityはPerplexity AIの商標、GoogleはGoogle LLCの商標です。WordPress、WooCommerce、SEO SIMPLE PACK、VK All in One Expansion Unit、DataForSEOはそれぞれの権利者の商標です。名称は公開情報を伝えるためにだけ使っており、Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Cosmetics & Supplement Shops: AI Search Within the Rules | Nurevo",
      description: "How online shops selling skincare and supplements get product facts into AI answers while keeping names, FAQ, schema and llms.txt within FDA and FTC rules.",
      h1: "AI search for cosmetics and supplement shops: getting product facts into AI answers without crossing the claims line",
      lead: "For an online shop selling skincare or supplements, what gets a product into AI answers is not stronger claims. It is checkable facts (ingredients, size, price, directions and what kind of product it is) written the same way on the product page, in the FAQ, in structured data and in llms.txt. Every one of those places, including product names and category names, is part of your marketing. In the U.S., the FDA judges whether a product is a cosmetic or a drug from claims on labels, in advertising and on the internet, and supplement structure/function claims need a disclaimer and FDA notification.",
      intro: [
        "Written December 1, 2026 (JST). We read the FDA's pages on cosmetics versus drugs, anti-aging products and structure/function claims on the same day, and the FTC's Health Products Compliance Guidance on November 27, 2026.",
        "This guide is for brands and retailers selling cosmetics, skincare, dietary supplements or other health products on their own site. It is not legal advice: whether a claim is allowed is for you and your regulatory adviser or counsel to decide. AI answers also change from day to day, and following this guide does not guarantee that an AI will mention your products.",
      ],
      sections: [
        {
          heading: "What the top articles leave out",
          paragraphs: [
            "On December 1, 2026 we read five English and six Japanese articles that rank for searches such as \"supplement GEO\", \"beauty brand AI search\" and \"cosmetics AI search optimization\". The strongest found that ChatGPT tends to cite PubMed and FDA pages for ingredient questions and Reddit for product-category questions (using DataForSEO data), and one beauty article recommends putting each ingredient's purpose next to its name. None of them covered:",
          ],
          list: [
            "where the line between a cosmetic and a drug claim (or a structure/function and a disease claim) sits, with links to the FDA's own pages",
            "the places AI reads that shops overlook: product names, category names, reviews and image alt text",
            "a worked JSON-LD example and what a WordPress (WooCommerce) shop actually publishes where",
            "how to check whether an AI is stating benefits for your product that you never claimed",
          ],
          after: ["The rest of this guide fills those four gaps."],
        },
        {
          heading: "The AI-facing parts are still marketing",
          paragraphs: [
            "FAQ, structured data and llms.txt are added for AI systems, but all of them are public. Here is what the primary sources say.",
          ],
          table: {
            head: ["What the source says", "Source"],
            rows: [
              ["Whether a product is a cosmetic or a drug depends on its intended use, which can be shown by claims on labeling, in advertising, on the internet or in other promotional materials, by consumer perception, and by ingredients with a well-known therapeutic use", "FDA, Is It a Cosmetic, a Drug, or Both? (updated September 11, 2024)"],
              ["Claims such as restoring hair growth, reducing cellulite, increasing or decreasing melanin production, or regenerating cells make a product a drug, even if it is marketed as a cosmetic", "Same"],
              ["Moisturizing and making lines less noticeable by moisturizing are cosmetic claims. Removing wrinkles or increasing the skin's collagen production makes a product a drug or a medical device", "FDA, Wrinkle Treatments and Other Anti-aging Products"],
              ["Supplements may make structure/function claims (for example, \"calcium builds strong bones\") but not claims to diagnose, treat, cure or prevent disease. The maker must have substantiation", "FDA, Structure/Function Claims"],
              ["Structure/function claims need the disclaimer \"This statement has not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.\" and an FDA notification within 30 days after first marketing with the claim", "FDA, Notifications for Structure/Function Claims"],
              ["Health claims generally need competent and reliable scientific evidence. Anecdotal evidence, such as consumer testimonials, is never enough, and anyone who takes part in deceptive marketing is potentially liable", "FTC Health Products Compliance Guidance (December 2022)"],
            ],
          },
          after: [
            `Sources: [FDA: cosmetic, drug or both](${SRC.fdaCosmeticDrug}), [FDA: anti-aging products](${SRC.fdaWrinkle}), [FDA: structure/function claims](${SRC.fdaSF}), [FDA: structure/function notifications](${SRC.fdaNotify}), [FTC Health Products Compliance Guidance](${SRC.ftcHealth}).`,
            "None of these pages names llms.txt or structured data. But the FDA explicitly counts claims made on the internet, and an AI system lifts short sentences word for word. One overreaching line in a schema description can become the line an AI quotes.",
          ],
        },
        {
          heading: "Decide each product's category first",
          paragraphs: [
            "Two products for the same skin or health concern can carry very different claims depending on their category. Record one category per product before writing anything.",
          ],
          table: {
            head: ["Category (U.S.)", "What you can say", "What to check"],
            rows: [
              ["Cosmetic", "Cleansing, moisturizing, appearance and feel claims (\"hides the look of fine lines\")", "That no claim describes changing the structure or function of the skin or body"],
              ["Cosmetic and drug (e.g. SPF moisturizer, anti-dandruff shampoo)", "The cosmetic claims plus the drug claims the product is allowed to make", "That the product meets the drug rules for those claims"],
              ["Dietary supplement", "Structure/function claims with the disclaimer, substantiated", "Substantiation on file, FDA notification sent, no disease claims"],
              ["Other countries", "Rules differ (Japan, for example, limits cosmetics to a list of 56 permitted claims)", "The rules of each country you sell to"],
            ],
          },
          after: [
            `Japan's list is published by prefectures such as [Osaka](${SRC.osaka}) (in Japanese). If you sell into several countries, write to the strictest rule that applies, or keep separate pages per market.`,
          ],
        },
        {
          heading: "Rewrites: say it with facts and feel",
          paragraphs: [
            "AI assistants answer questions such as \"fragrance-free toner for sensitive skin\" with facts they can check: fragrance-free, alcohol-free, patch-tested (with the usual note that it may not suit everyone). The left column shows wording that risks crossing the line for a cosmetic or supplement. The right column replaces it with facts and feel.",
          ],
          table: {
            head: ["Wording to avoid", "Rewrite"],
            rows: [
              ["Erases dark spots", "Moisturizes; describe how skin looks and feels, not what the product changes"],
              ["Cures acne", "Removes excess oil and dirt; list the ingredients and how to use it"],
              ["Boosts collagen / reverses aging", "Moisturizes so fine lines look less noticeable"],
              ["Melts fat, no diet needed", "2 capsules a day provide X mg of [ingredient]; net contents and directions"],
              ["Doctor recommended / #1 / no side effects", "Where it is made, net contents, ingredients, allergens: facts you can show"],
              ["Relief from allergy symptoms", "Avoid anything that reads as treating a condition; give product facts only"],
            ],
          },
          after: [
            "These are illustrations of the approach, not a ruling on any specific wording. Check every claim with your regulatory adviser before you publish it.",
          ],
        },
        {
          heading: "Where AI picks up claims: a checklist by location",
          paragraphs: [
            "What AI reads about a shop is not only the product description. Here are the places to check, including the ones shops tend to miss.",
          ],
          table: {
            head: ["Location", "What tends to go wrong", "How to check"],
            rows: [
              ["Product name", "\"Brightening\", \"slimming\" or \"for [condition]\" in the name spreads to llms.txt, structured data and the cart", "Name products by type, size and plain features (fragrance-free)"],
              ["Category and tag names", "Categories named after conditions (\"acne treatment\", \"joint pain\")", "Group by product type: toner, serum, vitamins"],
              ["Description and FAQ", "Short answers lose directions, amounts and the note that results vary", "Keep amounts, directions and cautions in FAQ answers too"],
              ["Structured data description", "A benefit claim appears only in the markup", "Copy from the page; update the markup the day the page changes"],
              ["Reviews", "Featuring reviews that say \"my eczema cleared\" or \"my blood pressure dropped\"", "Reviews you choose to feature are your marketing; a \"results not typical\" line doesn't fix them"],
              ["Images and alt text", "\"Dramatic results\" on before-and-after photos", "Describe what the image shows (the bottle, the texture)"],
              ["Blog posts", "An article on an ingredient's health effects linking straight to the product", "Check how the article and the product connect; don't route condition content to a product"],
            ],
          },
        },
        {
          heading: "Facts to put on every product page",
          paragraphs: [
            "When an AI answers \"which toner has no added fragrance\" or \"which magnesium supplement costs least per day\", it uses concrete facts from product pages. These are worth more than additional benefit words:",
          ],
          list: [
            "Product category (cosmetic, cosmetic and drug, dietary supplement)",
            "Full ingredient list in label order, and allergens",
            "Net contents, serving size and servings per container",
            "Price, and for subscriptions the terms (see [subscription terms for AI answers](/guide/subscription-products-ai-search))",
            "Directions, warnings and storage",
            "Manufacturer or distributor and contact details",
            "Return and exchange terms (see [AI search for online shops](/guide/online-shop-ai-search))",
          ],
        },
        {
          heading: "Structured data example (cosmetic product page)",
          paragraphs: [
            "Google says AI Overviews need no special structured data and that structured data should match what is visible on the page. Write product markup from the same facts as the page. Don't add benefit claims to the description, and put the ingredients and category in additionalProperty as plain facts.",
          ],
          code: JSONLD_EN,
          after: [
            `Keep the price, stock and category identical to what the page shows. Google's product markup needs price and priceCurrency on the Offer ([merchant listing documentation](${SRC.merchantListing}), [AI features and your website](${SRC.googleAi})). On WooCommerce product pages, WooCommerce prints the product markup itself; use this example as a reference when you check what it outputs.`,
          ],
        },
        {
          heading: "WordPress (WooCommerce) steps with Nurevo AEO",
          paragraphs: [
            "If you run the free Nurevo AEO plugin on a WooCommerce shop, this is what it publishes and where.",
          ],
          list: [
            "Choose Online shop as the site type and the shop is published as an OnlineStore with no address or opening hours. With WooCommerce active, Online shop is suggested; nothing changes until you save.",
            "Your 30 most recently published products go into llms.txt and the front-page OfferCatalog: product name, URL, price, currency, stock, SKU and category names (the structured data also gets the brand, the image and, only when real reviews exist, the average rating and count). Product descriptions are not copied. So product names and category names go to AI systems exactly as written: keep benefit words out of them.",
            "Product pages keep WooCommerce's own product markup. Nurevo AEO does not add a second copy.",
            "The FAQ is shown only where you place the Nurevo FAQ block and is published as FAQPage on that page only, so no question ends up in markup without being visible.",
            "In the editor sidebar, the Nurevo AEO panel can leave a page out of llms.txt or stop Nurevo structured data on it while it is still in review.",
            "With Yoast SEO, Rank Math or All in One SEO, Nurevo AEO adds only the facts missing from that plugin's structured data.",
          ],
          after: [
            `The plugin is [free on WordPress.org](${WP_ORG}). Nurevo does not judge whether a claim is allowed. That is for you and your advisers.`,
          ],
        },
        {
          heading: "Checking what AI says about your products",
          paragraphs: [
            "The real risk for a cosmetics or supplement shop is an AI saying your product \"fades dark spots\" or \"helps with [condition]\" when you never claimed it. Once a month, ask AI assistants the questions your customers ask (\"fragrance-free toner for dry skin\", \"best magnesium supplement for [goal]\") and record each answer and its sources.",
            "If an answer is wrong, find the source it cites. On your own site, fix product names, categories, featured reviews and old blog posts. On marketplaces and review sites, ask for the listing to be corrected (see [fixing listings AI reads](/guide/fix-business-listings-ai-search)). AI answers change over time, so a fix may not show up straight away.",
            "For online shops, Nurevo's free AI check asks Perplexity three product-category questions once a month without naming your shop, and keeps the results. Pro (from USD 99/month) measures appearances on Perplexity continuously (ChatGPT once configured) and keeps answer excerpts, which you can review with your regulatory adviser for wrong benefit statements.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Every product has one category (cosmetic, cosmetic and drug, supplement)",
            "Every benefit claim fits that category, with substantiation on file",
            "Supplement structure/function claims carry the disclaimer, and the FDA notification has been sent",
            "No product or category name contains a benefit, condition or disease word",
            "FAQ answers keep amounts, directions and cautions",
            "Structured data descriptions and prices match the page",
            "No \"#1\", \"doctor recommended\", \"no side effects\" or \"guaranteed\"",
            "Featured reviews don't state benefits you couldn't claim yourself",
            "Before-and-after images and alt text make no benefit claims",
            "Someone checks AI answers for wrong benefit claims every month",
          ],
        },
      ],
      faqs: [
        { q: "Will stronger benefit claims make AI recommend my product?", a: "No. What you can claim is set by law. What AI assistants can use in an answer are checkable facts: ingredients, size, price, directions and product category. Write them the same way on the page, in the FAQ and in structured data." },
        { q: "Do claims rules apply to structured data and llms.txt?", a: "The FDA and FTC pages we read don't name them. But the FDA counts claims made on the internet when it decides a product's intended use, and these are public files. Review them to the same standard as the page." },
        { q: "Is it fine to feature reviews if I add \"results not typical\"?", a: "No. The FTC says anecdotal evidence such as testimonials is never enough to support a health claim. A review you choose to feature is your marketing, so don't feature one that states a benefit you couldn't claim yourself." },
        { q: "Can I write blog posts about an ingredient's health effects?", a: "Be careful. Depending on the content and how it links to your product, it can read as a claim about the product. Don't route condition or disease content to a product page, and check with your adviser when unsure." },
        { q: "What does the supplement disclaimer say?", a: "\"This statement has not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.\" The FDA also needs a notification within 30 days after you first market a product with the claim." },
        { q: "An AI says my product treats a condition. What now?", a: "Find the source it cites. Fix your own product names, categories, featured reviews and old posts, and ask marketplaces and review sites to correct listings. Re-ask the same questions monthly, since AI answers change." },
        { q: "I also sell in Japan. Is anything different?", a: "Yes. Japan limits cosmetics to a list of 56 permitted claims, and its advertising standard covers websites and social media. Check the rules of each country you sell to." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your shop",
        body: "The free check needs no sign-up and shows structured data, llms.txt and whether AI search crawlers are allowed. On WooCommerce, Nurevo AEO publishes your product list and return policy for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI; Perplexity is a trademark of Perplexity AI; Google is a trademark of Google LLC. WordPress, WooCommerce, Yoast SEO, Rank Math, All in One SEO, Reddit and DataForSEO are trademarks of their respective owners. Names are mentioned only to report published information. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
