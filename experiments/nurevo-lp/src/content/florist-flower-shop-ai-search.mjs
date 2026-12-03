// Content page (industry): AI search (AEO) for florists / flower shops (花屋・
// 生花店). Angle: the facts a sender decides on before ordering flowers for
// someone else - same-day delivery cut-off, delivery area and fee, budget by
// occasion, sympathy flowers (供花・立札) and stand flowers for openings,
// substitutions when a flower is out of season, and the online-order display
// rules (Japan's 特定商取引法 / the US FTC Mail Order Rule). Separate from
// online-shop-ai-search (shop-level OnlineStore, returns, shipping policy),
// food-sweets-online-shop-ai-search (food labelling), wedding-venue-ai-search,
// business-hours-holidays-ai-search and pricing-page-ai-search (linked, not
// repeated).
//
// Written 2026-12-03 11時 (JST).
//
// Nurevo facts (plugin 0.9.2 source, experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary): setup wizard "Retail shop" sets business type Store (family
// Store, ClothingStore, GroceryStore, ...); the Settings field "Business type
// (schema.org type)" is free text and a value like Florist is published as is
// for a local business (webmcp_canary_business_schema_type). Online shop site
// type publishes OnlineStore without address or opening hours and adds an
// OfferCatalog on the front page; WooCommerce products (name, URL, price,
// stock, categories) are listed under "## Products" in llms.txt whatever the
// site type. Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to
// Perplexity from business type and area, never the name. Pro measurement
// (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One
// Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-03):
// - schema-dts 2.1.0 type definitions: Store = ... | Florist | ...; StoreBase
//   extends LocalBusinessBase. Google's Gmail markup reference: Florist extends
//   Store, no properties of its own (updated 2025-07-25).
// - Practical Ecommerce, Armando Roggio, "Florist Gets 1 in 5 Orders from
//   ChatGPT" (2026-11-01): Persa Flores (Spain), owner's Shopify data, first or
//   last visit from ChatGPT. Share of orders 4% (Jul 2026), 12% (Aug), 21%
//   (Sep), 23% (to Oct 27); Sep-Oct 22%. All arrived with
//   utm_source=chatgpt.com, about 1 in 8 showed ChatGPT as referrer. 84% of
//   ChatGPT customers first landed on a city page vs about a third of Google
//   customers. All ChatGPT orders were first-time customers. One shop, self-
//   reported, no raw counts.
// - 消費者庁 特定商取引法ガイド「通信販売」: 広告の表示事項 (販売価格〔送料〕,
//   支払時期・方法, 引渡時期, 申込みの撤回・解除〔返品特約〕, 事業者名・住所・電話
//   ...); 法第15条の3: without a 特約 shown, the buyer may withdraw within 8
//   days of receipt, returning at the consumer's shipping cost; 特定申込み
//   (最終確認画面) must show 分量, 販売価格(送料), 支払, 引渡時期, 申込期間,
//   撤回・解除 (返品特約). Page version 令和7年6月1日時点.
// - 消費者庁「通信販売における返品特約の表示についてのガイドライン」(PDF
//   20220601la02_05): important return terms more prominent than others, near the
//   price; on internet shops in the ad and on the final confirmation screen; good
//   example names the goods (「飲食料品（サプリメントは含まず。）は返品不可」); a
//   vague 「価値が極めて低下するものは返品不可」 is a bad example. (The mail-order
//   page links a newer version, 20230421la02_07.pdf, not read.)
// - FTC, Business Guide to the Mail, Internet, or Telephone Order Merchandise
//   Rule (modified 2025-07-22): reasonable basis for any stated shipping time,
//   otherwise 30 days; delay notice with consent or refund; exemptions include
//   "sales of seeds and growing plants" (page does not say whether cut flowers
//   are covered - not stated).
// - Google "AI features and your website" (updated 2025-12-10): no additional
//   requirements, no special schema.org markup; structured data should match
//   visible text.
// Top articles read 2026-12-03: uravation 花屋LLMO (2026-10-09), サングローブ 花屋の
// 集客方法10選 (2024-10-15, upd 2025-10-27), アイミツ 花屋向け制作会社 (upd
// 2026-06-05), 比較ビズ 花屋向け制作会社 (upd 2024-12-23), ITmedia ヌボー生花店
// (2025-05-23); Practical Ecommerce (above), Texta florists (upd March 2025),
// Thursd AI SEO for florists (2026-02-10), SAF (2025-07-09), Instant Press AEO
// for florists (2026-05-08), WebFX florist SEO (undated). adsx.com failed,
// firstsales.io returned an index page, arenjimania redirected elsewhere.
// Not stated (not verified): market size of Japanese florists, Mother's Day
// order volumes, hospital rules on fresh flowers, Google Business Profile
// florist categories, Adobe figures quoted second-hand by SAF.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  practical: "https://practicalecommerce.com/chatgpt-sends-1-in-5-orders-to-florist",
  caaMail: "https://www.no-trouble.caa.go.jp/what/mailorder/",
  caaReturn: "https://www.no-trouble.caa.go.jp/pdf/20220601la02_05.pdf",
  ftcMail: "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  schemaDts: "https://www.npmjs.com/package/schema-dts",
  florist: "https://schema.org/Florist",
  uravation: "https://uravation.com/llmo/hanaya-flower-gift-llmo-taisaku/",
  sungrove: "https://www.sungrove.co.jp/attracting-customers-flower-shop/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/shopping/florists",
  thursd: "https://thursd.com/posts/ai-seo-florists-floriculture",
  saf: "https://safnow.org/2025/07/09/is-your-shop-showing-up-in-voice-and-ai-searches/",
  instantpress: "https://www.instantpress.co/blog/aeo-for-florists",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Florist",
      "@id": "https://example.jp/#organization",
      "name": "例フラワー（例）",
      "description": "◯◯市の花屋です。花束・アレンジメント・スタンド花・お供えの花を作ります。◯◯市内は14時までのご注文で当日18時までにお届けします（母の日の週などは除く）。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Sa 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "areaServed": ["◯◯市", "△△町"]
    },
    {
      "@type": "Service",
      "name": "当日配達（◯◯市内）",
      "serviceType": "花の配達",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "550",
        "priceCurrency": "JPY",
        "description": "配達料550円（税込）。月〜土の14時までのご注文で当日18時までにお届け。日曜と、5月の第2日曜の前の1週間は当日配達を受け付けません。"
      }
    },
    {
      "@type": "Service",
      "name": "お供えの花・供花（斎場へのお届け）",
      "serviceType": "供花",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "11000",
        "priceCurrency": "JPY",
        "description": "11,000円（税込）から。立札の名前はご注文時に入力。斎場によっては持ち込みできないため、ご注文前に斎場に確認します。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Florist",
      "@id": "https://example.com/#organization",
      "name": "Example Flowers",
      "description": "Florist in Example City. Bouquets, arrangements, sympathy and event flowers. Order by 2 pm Monday to Saturday for delivery by 6 pm the same day within Example City (not in the week before Mother's Day).",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Sa 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      },
      "areaServed": ["Example City", "Other Town"]
    },
    {
      "@type": "Service",
      "name": "Same-day delivery (Example City)",
      "serviceType": "Flower delivery",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "12",
        "priceCurrency": "USD",
        "description": "$12 delivery. Order by 2 pm Monday to Saturday for delivery by 6 pm. No same-day delivery on Sundays or in the week before Mother's Day."
      }
    },
    {
      "@type": "Service",
      "name": "Sympathy flowers (delivered to funeral homes)",
      "serviceType": "Sympathy flowers",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "85",
        "priceCurrency": "USD",
        "description": "From $85. Card message entered at checkout. We confirm with the funeral home before delivery, as some do not accept flowers."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 配達エリアと締切のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 配達エリアと締切';
    $lines[] = '';
    $lines[] = '- [◯◯市内の配達（当日配達の締切・配達料）](https://example.jp/delivery/maruma-shi/)';
    $lines[] = '- [△△町の配達（翌日以降・配達料）](https://example.jp/delivery/sankaku-cho/)';
    $lines[] = '- [母の日など繁忙期の受付と締切](https://example.jp/delivery/busy-season/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists your delivery area and cut-off pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Delivery areas and cut-off times';
    $lines[] = '';
    $lines[] = '- [Example City: same-day cut-off and fee](https://example.com/delivery/example-city/)';
    $lines[] = '- [Other Town: next-day delivery and fee](https://example.com/delivery/other-town/)';
    $lines[] = '- [Busy seasons: ordering and cut-offs](https://example.com/delivery/busy-season/)';
    return $lines;
});`;

export default {
  slug: "florist-flower-shop-ai-search",
  targetQueries: [
    "花屋 AI検索対策",
    "花屋 ChatGPT 当日配達",
    "生花店 LLMO 供花",
    "florist AI search optimization",
    "flower shop show up in ChatGPT",
    "florist schema markup",
  ],
  related: ["online-shop-ai-search", "business-hours-holidays-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "wedding-venue-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "花屋のAI検索対策：当日配達・配達エリア・供花をAIに | Nurevo",
      description: "花屋・生花店のAI検索対策。当日配達の締切、配達エリアと配達料、用途別の予算、供花と立札、ネット注文の表示を、AIに正しく読ませる書き方と構造化データ（Florist）・WordPressの設定例。",
      h1: "花屋のAI検索対策：当日配達の締切、配達エリア、供花・スタンド花をAIに正しく読ませる手順",
      lead: "花屋・生花店のAI検索対策（AEO）でいちばん大事なのは、花の写真や店の想いの前に、花を贈る人が注文の前に決めることを文字で書くことです。つまり「何時までの注文で、どこまで、何時ごろ届くか」（当日配達の締切）、配達エリアと配達料、用途ごとの予算、お供えやスタンド花の受け方、ネット注文の返品と代わりの花の扱いです。そのうえで、配達エリアを市区町村ごとのページにし、同じ事実を構造化データ（Florist）とllms.txtに出します。",
      intro: [
        "作成日：2026年12月3日（JST）。消費者庁・Googleのページと、本文で取り上げた上位記事は、リンク先で2026年12月3日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが花屋の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "花屋がAIに聞かれること：贈る人は「間に合うか」を聞く",
          paragraphs: [
            "花を買う人の多くは、自分ではなく誰かに贈るために買います。そのため、AIへの質問は「どの花がきれいか」よりも、「今日中に届くか」「この予算で失礼がないか」「斎場に直接送れるか」に集まります。質問の型ごとに、AIが答えるのに必要な事実を整理すると次のようになります。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["当日配達", "「◯◯市で今日の夕方に花束を届けてくれる花屋は？」", "締切の時刻、届く時間帯、当日配達できる地域、受けない日"],
              ["配達エリアと料金", "「△△町まで配達してくれる？配達料はいくら？」", "市区町村ごとの配達の可否、配達料、時間指定の可否"],
              ["用途と予算", "「開店祝いのスタンド花の相場は？5,000円で頼める？」", "用途ごとの価格帯、何が含まれるか、写真と実物の違いの扱い"],
              ["お供え・供花", "「斎場に供花を送りたい。立札はつけてもらえる？」", "斎場への配達、立札の書き方、色の指定、持ち込みの確認"],
              ["繁忙期", "「母の日に間に合う注文はいつまで？」", "受付の締切、配達日の指定の可否、当日配達を止める期間"],
              ["ネット注文", "「ネットで頼んだ花を返品できる？花が違ったら？」", "返品の条件、季節で花材を替える方針、写真はイメージかどうか"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "実例：ChatGPT経由の注文が「地域のページ」に着いていた花屋",
          paragraphs: [
            `米国のEC専門メディア[Practical Ecommerce](${SRC.practical})（2026年11月1日）は、スペインの花屋 Persa Flores の店主が自社のShopifyの注文データから出した数字を紹介しています。最初か最後の訪問がChatGPTからだった注文は、2026年7月に注文の4%、8月に12%、9月に21%、10月（27日まで）に23%でした。ChatGPTから来た客の84%は最初に「都市ごとのページ」に着いており、Googleから来た客では約3分の1でした。また、これらの訪問はすべて utm_source=chatgpt.com を付けて来ていましたが、参照元にChatGPTと出たのは約8件に1件だけでした。`,
            "1店舗の、店主の申告による数字で、注文の件数も公開されていないため、ほかの花屋に当てはまるとは言えません。それでも、2つのことがわかります。1つは、配達先の地域ごとに「ここに、いつ、いくらで届くか」を書いたページが、AIから来た人の入口になりうること。もう1つは、AIからの流入はアクセス解析の参照元だけでは見落としやすく、utm_source も見る必要があることです。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月3日に、「花屋 AI検索対策」「florist ChatGPT」などで上位の記事を、日本語と英語で13本選び、10本を読みました。日本語でいちばん近い[uravationの花屋の記事](${SRC.uravation})（2026年10月9日）は、開店祝い・スタンド花・胡蝶蘭・供花などの用途別ページと、価格と配達条件を同じ行に置く考え方をよくまとめていますが、構造化データのコード例とWordPressでの手順はなく、AIの答えの確かめ方も記録の方法にとどまります。[サングローブの集客の記事](${SRC.sungrove})（2025年10月更新）はSEO・MEO・SNSなどの集客方法が中心で、AI検索には触れていません。上位にはほかに、花屋向けの制作会社の紹介記事が並びます。`,
            `英語では、[Instant Press](${SRC.instantpress})（2026年5月）が、ChatGPT・Perplexityなどに毎月同じ質問をして記録する確かめ方を書いていますが、数字に出典はありません。[Texta](${SRC.texta})（2025年3月更新）は「50件以上の口コミ」「4.0以上の評価」が必要としていますが、根拠が示されていません。[Thursd](${SRC.thursd})（2026年2月）と[米国花商協会（SAF）](${SRC.saf})（2025年7月）は考え方の紹介が中心です。どの記事も、当日配達の締切の書き方、配達エリアのページの作り方、ネット注文で必要な表示（日本の特定商取引法）、Floristの構造化データの例、WordPressの設定を扱っていません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "当日配達：「何時までの注文で、どこまで、何時ごろ」を1行で書く",
          paragraphs: [
            "「当日配達できます」だけでは、AIは「今から頼んで間に合うか」に答えられません。締切・地域・届く時間・例外を、1つの文か1つの表にまとめます。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["締切", "曜日と時刻、店頭と電話・ネットで違うか", "月〜土の14時までのご注文（ネット・電話とも）"],
              ["地域", "当日配達できる市区町村", "◯◯市内全域と△△町の一部（□□地区）"],
              ["届く時間", "時間帯、時間指定の可否", "当日18時までにお届け。時間指定は2時間単位で翌日以降"],
              ["料金", "配達料、無料になる条件", "配達料550円（税込）、5,500円以上で無料"],
              ["受けない日", "定休日、繁忙期、天候", "日曜、5月の第2日曜の前の1週間、12月30日〜1月3日"],
              ["受け取れない時", "不在のときの扱い", "不在の場合は電話でご連絡し、当日中にもう一度伺います"],
            ],
            caption: "項目と金額・時刻は書き方の例です。実際の条件を書いてください。",
          },
          after: [
            "繁忙期の決まりは、毎年の日付を入れて書きます。たとえば2027年の母の日は5月9日（日）です。「母の日の週」のような書き方だけだと、AIがどの日のことか判断できません。終わった年の案内は、消すか「2026年の案内です」と最初に書きます。休業日の書き方は[営業時間と休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "配達エリアのページ：市区町村ごとに「届くか・いくら・いつ」",
          paragraphs: [
            "配達エリアを地図の画像だけで示すと、AIは読めません。主な配達先の市区町村ごとに短いページ（または1ページの中の見出し）を作り、次のことを書きます。同じ文章を地名だけ入れ替えて量産すると、読む人にもAIにも役に立たないので、その地域にしかない事実を入れます。",
          ],
          list: [
            "その地域への配達の可否、配達料、当日配達の締切（地域ごとに違う場合）。",
            "よく届ける先：斎場・式場・病院・ホテル・オフィスビルなど、その地域で実際によく届ける場所の種類と、届け方の決まり（受付に預ける、搬入口から入るなど）。",
            "スタンド花の設置と回収ができるか、回収の日と料金。",
            "店頭で受け取る場合の店の場所と、地域からの行き方。",
            "その地域で作った花の例（写真に、用途・価格・日付の説明文をつける）。",
          ],
          after: [
            "複数の店舗がある場合は、どの店舗がどの地域を受け持つかも書きます。[複数店舗のAI検索対策](/guide/multi-location-business-ai-search/)",
          ],
        },
        {
          heading: "用途別のページ：お供え・開店祝い・誕生日で、聞かれることが違う",
          paragraphs: [
            "花屋の用途は、聞かれることがそれぞれ違います。用途ごとにページを分け、価格帯と、その用途で必ず聞かれる事実を書きます。",
          ],
          table: {
            head: ["用途", "書く事実", "書き方の例"],
            rows: [
              ["お供え・供花", "斎場への配達、立札、色、持ち込みの確認、宗教の違い", "斎場によっては持ち込みできないため、ご注文前に斎場に確認します。立札の名前はご注文時に入力してください"],
              ["開店祝い・スタンド花", "設置の時間、回収の可否と日、1段・2段の価格、立札", "開店日の朝9時までに設置。回収は開店から3日後、無料"],
              ["胡蝶蘭・鉢物", "本数・輪数、ラッピング、法人の請求書払い", "3本立て・30輪以上。請求書払いは法人のみ"],
              ["誕生日・記念日", "価格帯、メッセージカード、花の指定の可否", "3,300円・5,500円・8,800円の3段階。カードは無料"],
              ["定期便・サブスク", "頻度、解約の方法、届く花の決め方", "隔週。マイページからいつでも解約できます。[定期便のAI検索対策](/guide/subscription-products-ai-search/)"],
            ],
            caption: "金額と条件は書き方の例です。",
          },
          after: [
            "「写真はイメージです」とだけ書くのではなく、「季節によって花の種類が変わります。色の系統と価格は写真のとおりにお作りします」のように、何が変わって何が変わらないかを書きます。AIが「写真と同じ花が届く」と答えてしまうことを防げます。価格の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、ブライダルの花は[結婚式場のAI検索対策](/guide/wedding-venue-ai-search/)もご覧ください。",
          ],
        },
        {
          heading: "ネット注文で必ず書くこと：特定商取引法の表示と返品の条件",
          paragraphs: [
            `ネットや電話で注文を受ける花屋は、特定商取引法の「通信販売」に当たり、広告に販売価格（送料も）、代金の支払時期と方法、商品の引渡時期、申込みの撤回・解除（返品特約がある場合はその内容）、事業者の名前・住所・電話番号などを表示する決まりがあります。返品特約を表示していない場合、買った人は商品を受け取った日から8日以内なら、送料を負担して返品できます。ネットの注文の最終確認画面には、分量、販売価格（送料を含む）、支払の時期と方法、引渡時期、返品特約などを表示します。[消費者庁 特定商取引法ガイド「通信販売」](${SRC.caaMail})`,
            `生花を返品不可にする場合は、対象をはっきり書きます。消費者庁の返品特約の表示のガイドラインは、良い例として「飲食料品（サプリメントは含まず。）は返品不可」のように対象の商品を示す書き方を挙げ、「価値が極めて低下するものは返品不可」のようにどの商品か分からない書き方を良くない例としています。また、返品の条件は価格の近くなど見やすい場所に、ほかの条件より目立つように書くこととしています。[消費者庁 通信販売における返品特約の表示についてのガイドライン（PDF）](${SRC.caaReturn})。花が傷んで届いた場合や違う商品が届いた場合の扱いは、返品特約とは分けて書きます。`,
            "AIにとっても、これらの表示は「返品できる？」「いつ届く？」に答えるための材料です。特定商取引法の表示のページを、画像ではなく文字で作り、商品ページから1クリックで行けるようにします。法律の判断が必要な点は、消費者庁のページや専門家で確かめてください。",
          ],
        },
        {
          heading: "構造化データ：Florist と、当日配達・供花を Service で",
          paragraphs: [
            `schema.orgには花屋の型 [Florist](${SRC.florist}) があり、Store（店）の下、つまり LocalBusiness の仲間です（schema-dts 2.1.0で確認、2026年12月3日）。店の主体を Florist で出し、配達する地域を areaServed に、当日配達やお供えの花のように条件を伝えたいものを Service と Offer で書きます。配達料や締切は、本文と同じ言葉で description に入れます。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件や特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています。[Google：AI 機能とウェブサイト](${SRC.googleAiJa})。構造化データは、AIが読む材料の1つで、本文に書いていない事実を構造化データだけに書くことはしません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの花屋のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「小売店」を選びます（業種は Store になります）。設定画面の「業種（schema.org型）」の欄を Florist に書き換えると、そのまま Florist として出ます。店舗を持たないネット専門の花屋なら、「ECサイト（通販）」を選びます（OnlineStore として出し、住所と営業時間は出しません）。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、作る花の種類と、当日配達の締切と地域を1〜2文で書きます。",
            "当日配達・お供えの花・スタンド花（設置と回収）・胡蝶蘭・定期便などを「サービス」に登録します（最大20件）。名前・価格・注文のURL・説明を入れ、説明に締切・地域・含まれるもの・受けない日を書きます。サービスは構造化データ（Service）とllms.txtに載ります。",
            "WooCommerceで商品を売っている場合、商品名・URL・価格・在庫・カテゴリがllms.txtの商品の一覧に載ります。カテゴリ名を「お供え」「開店祝い」「誕生日」のように用途で付けると、AIが用途と商品を結びつけやすくなります。",
            "当日配達の締切・配達エリア・立札の書き方・返品・季節の花の入れ替えの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）をご案内のページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
            "配達エリアのページを llms.txt にまとめて載せたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。/llms.txt を開いて確かめ、AEOスコアの画面で診断を実行して不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイト（Shopify・BASEなど）でも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "当日配達の締切の時刻、届く時間帯、当日配達できる地域、受けない日が1か所に文字で書かれている。",
            "繁忙期（母の日・お彼岸・年末など）の受付と締切が、その年の日付つきで書かれ、終わった年の案内が残っていない。",
            "主な配達先の市区町村ごとに、配達の可否・配達料・締切が書かれ、地名だけを入れ替えた同じ文章になっていない。",
            "お供え・開店祝い・誕生日などの用途ごとに、価格帯と含まれるものが書かれている。",
            "供花の斎場への配達、立札の入れ方、持ち込みの確認が書かれている。",
            "スタンド花の設置の時間、回収の可否と日と料金が書かれている。",
            "季節で花材が変わるときに、何が変わって何が変わらないか（色・価格・ボリューム）が書かれている。",
            "特定商取引法の表示が文字で書かれ、返品の条件が対象の商品とともに、価格の近くと最終確認画面にある。",
            "名前・住所・電話番号・営業時間が、サイトとGoogleビジネスプロフィールで同じ。",
            "構造化データが Florist（＋Service）で本文と同じ内容。llms.txtに配達・用途・ご案内のページが載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、贈る人が聞きそうな質問をAIに投げます。「◯◯市 花屋 当日配達」「◯◯斎場 供花 手配」「◯◯駅 開店祝い スタンド花」のような地域＋用途の質問で名前が出るかに加えて、店の名前を入れて「何時までに頼めば今日届く？」「△△町まで配達できる？」「返品できる？」と聞き、答えがサイトの事実と合っているかを見ます。去年の母の日の締切や、別の店の配達料が混ざっていないかも確かめます。",
            "サイトへの流入は、アクセス解析の参照元に加えて、utm_source=chatgpt.com が付いた訪問も見ます。上の実例のように、参照元だけでは見落とすことがあります。電話注文が多い店は、注文のときに「何で知りましたか（AIの答えを含む）」と聞くと、数字に出ない影響も拾えます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "花屋のAI検索対策は、何から始めればいいですか？", a: "まず、当日配達の締切の時刻・届く時間帯・地域・受けない日を、1か所に文字で書きます。次に、主な配達先の市区町村ごとに配達料と締切を書き、お供え・開店祝いなど用途ごとの価格帯を書きます。そのうえで、Googleビジネスプロフィールとそろえ、構造化データ（Florist）とllms.txtで出します。" },
        { q: "花屋の構造化データの型は何にすればいいですか？", a: "schema.orgには花屋の型 Florist があります（Store の下の、LocalBusiness の仲間です）。店の主体を Florist で出し、配達する地域を areaServed に、当日配達やお供えの花を Service と Offer で書く形をおすすめします。ネット専門で店舗がない場合は OnlineStore が向きます。" },
        { q: "配達エリアのページは、地域ごとに作るべきですか？", a: "主な配達先については、地域ごとに配達の可否・配達料・締切・よく届ける先を書いたページか見出しを作ることをおすすめします。ただし、地名だけを入れ替えた同じ文章は役に立たないので、その地域にしかない事実を入れます。" },
        { q: "生花は返品不可と書いてもいいですか？", a: "特定商取引法では、返品特約を表示すればその内容が適用されます。返品不可にする場合は、どの商品が対象かをはっきり書き、価格の近くと最終確認画面に見やすく表示します。傷んで届いた場合などの扱いは別に書きます。法律の判断が必要な点は、消費者庁のページや専門家で確かめてください。" },
        { q: "母の日などの繁忙期の案内は、どう書けばいいですか？", a: "「母の日の週」のような書き方ではなく、その年の日付（2027年なら5月9日）と、受付の締切、当日配達を止める期間、配達日の指定の可否を書きます。終わった年の案内は消すか、最初に何年の案内かを書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、締切・配達エリア・価格・返品の条件をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが花屋のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで当日配達・お供えの花などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Shopify、BASE、WooCommerce、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Florists: Same-Day Cut-Offs, Delivery Areas | Nurevo",
      description: "AEO for florists: publish same-day cut-off times, delivery areas and fees, prices by occasion, sympathy flowers and online order terms so AI answers correctly.",
      h1: "AI search for florists: getting AI to read your same-day cut-off, delivery areas, sympathy and event flowers correctly",
      lead: "AI search optimization (AEO) for a florist starts before the photo gallery. Write as plain text what a sender decides before ordering: what time an order must be in, where you deliver and roughly when it arrives (your same-day cut-off), delivery areas and fees, price ranges by occasion, how sympathy and event flowers work, and what happens with returns and substitutions on online orders. Then give each main delivery area its own page, and publish the same facts in structured data (Florist) and llms.txt.",
      intro: [
        "Written December 3, 2026 (JST). We checked the regulator and Google pages and the top-ranking articles cited here on December 3, 2026. Legal examples come from Japan and the United States; check the rules where you trade.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about florists: senders ask whether it will arrive in time",
          paragraphs: [
            "Most people who buy flowers are sending them to someone else. Their questions to AI are less about which flowers are prettiest and more about whether they can arrive today, whether the budget is right for the occasion, and whether you can deliver straight to a funeral home. Grouped by type, the questions and the facts AI needs look like this.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Same-day delivery", "\"Which florist in Example City can deliver a bouquet this evening?\"", "Cut-off time, delivery window, same-day areas, days you do not deliver"],
              ["Areas and fees", "\"Do you deliver to Other Town? How much is delivery?\"", "Whether each town is covered, fee, timed delivery"],
              ["Occasion and budget", "\"What does a grand opening flower stand usually cost?\"", "Price ranges by occasion, what is included, photo versus actual flowers"],
              ["Sympathy flowers", "\"Can I send flowers to a funeral home with a card?\"", "Funeral home delivery, card or ribbon wording, colours, checking the venue accepts flowers"],
              ["Busy seasons", "\"What's the last day to order for Mother's Day?\"", "Order deadline, choosing a delivery date, when same-day delivery stops"],
              ["Online orders", "\"Can I return flowers? What if they look different?\"", "Return terms, substitution policy, whether photos are examples"],
            ],
            caption: "The example questions illustrate the point; we did not measure how often they are asked.",
          },
        },
        {
          heading: "A real case: ChatGPT orders landed on a florist's city pages",
          paragraphs: [
            `[Practical Ecommerce](${SRC.practical}) (November 1, 2026) reported figures that the owner of Persa Flores, a florist in Spain, pulled from his own Shopify orders. Orders whose first or last visit came from ChatGPT were 4% of orders in July 2026, 12% in August, 21% in September and 23% in October (to the 27th). 84% of customers from ChatGPT first landed on a city page, against about a third of customers from Google. All of these visits carried utm_source=chatgpt.com, but only about one in eight showed ChatGPT as the referrer.`,
            "This is one shop's self-reported data, with no order counts, so it does not show what will happen for other florists. It does suggest two things. Pages that say what you deliver where, when and for how much can become the way in for people sent by AI. And AI traffic is easy to miss if you look only at referrers, so check utm_source too.",
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On December 3, 2026 we picked thirteen top articles in English and Japanese for searches such as "florist AI search" and "florist ChatGPT" and read ten. [Instant Press](${SRC.instantpress}) (May 2026) describes a useful monthly routine of asking ChatGPT, Perplexity and others the same questions and recording whether you appear, but its figures have no sources. [Texta](${SRC.texta}) (updated March 2025) says florists need "at least 50 verified reviews" and a rating above 4.0 without saying where that comes from. [Thursd](${SRC.thursd}) (February 2026) and the [Society of American Florists](${SRC.saf}) (July 2025) explain the ideas rather than the steps.`,
            `The closest Japanese article, from [uravation](${SRC.uravation}) (October 9, 2026), organizes pages by occasion and puts prices next to delivery conditions, but has no structured data example or WordPress steps. None of the articles shows how to write a same-day cut-off, how to build delivery area pages, what an online order must display, a Florist structured data example or WordPress settings. This article fills those gaps.`,
          ],
        },
        {
          heading: "Same-day delivery: order by when, delivered where, by what time, in one line",
          paragraphs: [
            "\"Same-day delivery available\" does not let AI answer \"If I order now, will it arrive?\" Put the cut-off, areas, delivery window and exceptions in one sentence or one table.",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Cut-off", "Days and time; whether web, phone and shop differ", "Order by 2 pm Monday to Saturday (web and phone)"],
              ["Areas", "Towns covered the same day", "All of Example City and the north side of Other Town"],
              ["Window", "When it arrives; timed delivery", "Delivered by 6 pm; two-hour slots from the next day"],
              ["Fee", "Delivery fee and when it is free", "$12, free on orders over $75"],
              ["Exceptions", "Closed days, busy seasons, weather", "No Sundays, no same-day in the week before Mother's Day, none December 30 to January 3"],
              ["Nobody home", "What happens if no one answers", "We call you and try again the same day"],
            ],
            caption: "Items, times and amounts show the wording only. Use your own terms.",
          },
          after: [
            "Write busy-season rules with this year's dates. In the US, Mother's Day 2027 is Sunday, May 9. \"Mother's Day week\" alone leaves AI to guess which days you mean. Delete last year's notice, or mark it at the top as \"Information for 2026\". See [AI search for business hours and holidays](/guide/business-hours-holidays-ai-search/).",
            `If you sell online in the US, the FTC's Mail, Internet, or Telephone Order Merchandise Rule requires a reasonable basis for any shipping time you state, or for shipping within 30 days if you state none, and sets rules for delay notices and refunds. Its exemptions include "sales of seeds and growing plants"; the guide does not say how cut flowers are treated. [FTC: Business Guide to the Mail, Internet, or Telephone Order Merchandise Rule](${SRC.ftcMail})`,
          ],
        },
        {
          heading: "Delivery area pages: for each town, whether, how much and when",
          paragraphs: [
            "A map image of your delivery area is unreadable to AI. Give your main delivery towns a short page each (or a heading on one page) with the facts below. Copying one text and swapping the town name helps neither readers nor AI, so include facts that are true only for that area.",
          ],
          list: [
            "Whether you deliver there, the fee, and the same-day cut-off if it differs by area.",
            "Places you often deliver to there (funeral homes, venues, hospitals, hotels, office buildings) and how delivery works (left at reception, loading entrance, and so on).",
            "Whether you set up and collect flower stands for events, and when and for how much.",
            "Where to collect from your shop if the buyer prefers, and how to get there from that area.",
            "Examples of arrangements made for that area, with captions giving the occasion, price and date.",
          ],
          after: [
            "If you have several shops, say which shop covers which area. [AI search for multi-location businesses](/guide/multi-location-business-ai-search/)",
          ],
        },
        {
          heading: "Occasion pages: sympathy, openings and birthdays raise different questions",
          paragraphs: [
            "Each occasion brings its own questions. Give each one a page with a price range and the facts that occasion always needs.",
          ],
          table: {
            head: ["Occasion", "Facts to write", "Example wording"],
            rows: [
              ["Sympathy", "Funeral home delivery, card or ribbon, colours, venue rules, faith traditions", "Some funeral homes do not accept flowers, so we check with the venue first. Enter the card message at checkout"],
              ["Openings and events", "Set-up time, collection and when, sizes and prices, card", "Set up by 9 am on opening day. Collected free three days later"],
              ["Orchids and plants", "Stems and blooms, wrapping, invoice billing for companies", "Three stems, 30+ blooms. Invoice billing for businesses only"],
              ["Birthdays and anniversaries", "Price tiers, cards, whether specific flowers can be requested", "$35, $55 and $85. Cards are free"],
              ["Subscriptions", "Frequency, how to cancel, how flowers are chosen", "Every two weeks; cancel any time in your account. [AI search for subscription products](/guide/subscription-products-ai-search/)"],
            ],
            caption: "Amounts and terms show the wording only.",
          },
          after: [
            "Instead of only \"Photos are for illustration\", say what changes and what does not: \"Flower varieties change with the season. We keep the colour scheme, size and price shown.\" That stops AI from telling people they will get exactly the flowers in the photo. See also [AI search for pricing pages](/guide/pricing-page-ai-search/) and, for wedding flowers, [AI search for wedding venues](/guide/wedding-venue-ai-search/).",
          ],
        },
        {
          heading: "Online orders: required disclosures and return terms (Japan example)",
          paragraphs: [
            `In Japan, a florist that takes orders online or by phone is doing mail-order sales under the Act on Specified Commercial Transactions. Adverts must show the price (including delivery), when and how payment is taken, when the goods are delivered, the terms for withdrawing or cancelling (including any return terms), and the seller's name, address and phone number, among other items. If no return terms are shown, the buyer may return the goods within eight days of receiving them, paying the return shipping. The final confirmation screen of an online order must show quantity, price including delivery, payment, delivery timing and return terms. [Consumer Affairs Agency: mail-order sales (Japanese)](${SRC.caaMail})`,
            `If you do not accept returns of fresh flowers, name what is covered. The agency's guideline on displaying return terms gives as a good example a line that names the goods ("food and drink, excluding supplements, cannot be returned") and calls a vague line about goods that "lose value" a poor example. It also asks that the key return terms sit somewhere easy to see, such as near the price, and stand out from other terms. [Consumer Affairs Agency guideline on return terms (PDF, Japanese)](${SRC.caaReturn}). Keep what happens when flowers arrive damaged or wrong separate from the return terms.`,
            "For AI, these disclosures are what it needs to answer \"Can I return it?\" and \"When will it arrive?\". Publish them as text, not as an image, one click from each product page. For anything that needs a legal judgement, check with your regulator or a professional.",
          ],
        },
        {
          heading: "Structured data: Florist, with same-day delivery and sympathy flowers as Services",
          paragraphs: [
            `schema.org has a [Florist](${SRC.florist}) type under Store, which makes it a kind of LocalBusiness (checked in schema-dts 2.1.0 on December 3, 2026). Publish the shop as Florist, list the areas you deliver to in areaServed, and describe what has conditions, such as same-day delivery and sympathy flowers, as a Service with an Offer. Put delivery fees and cut-offs in the description, in the same words as your page.`,
            `Google says there are no extra requirements and no special schema.org markup needed to appear in AI Overviews or AI Mode, and asks that structured data match the text visible on the page. [Google: AI features and your website](${SRC.googleAiEn}). Structured data is one thing AI reads; do not put facts there that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress florist site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Retail shop\" (the business type becomes Store). Change the \"Business type (schema.org type)\" field in Settings to Florist and it is published as Florist. If you sell only online with no shop to visit, choose \"Online shop\" instead (published as OnlineStore, without address or opening hours).",
            "Enter your name, address, phone number and opening hours exactly as on your Google Business Profile. In the description, give what you make and your same-day cut-off and area in one or two sentences.",
            "Add same-day delivery, sympathy flowers, event stands (set-up and collection), orchids and subscriptions as Services (up to 20). Give each a name, price, order URL and a description with the cut-off, area, what is included and days you do not deliver. Services are published as structured data (Service) and in llms.txt.",
            "If you sell through WooCommerce, product names, URLs, prices, stock and categories are listed in llms.txt. Naming categories by occasion (Sympathy, Openings, Birthdays) helps AI connect occasions to products.",
            "Add FAQs on the same-day cut-off, delivery areas, card wording, returns and seasonal substitutions, then place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your information page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To list your delivery area pages together in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below. Open /llms.txt to check, then run a check on the AEO score screen and fix what is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress (Shopify and others), the things to check are the same. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Same-day cut-off time, delivery window, same-day areas and days you do not deliver are written as text in one place.",
            "Busy-season deadlines (Mother's Day, Valentine's Day, holidays) give this year's dates, and last year's notice is gone.",
            "Each main delivery town has whether you deliver, the fee and the cut-off, and the pages are not one text with the town name swapped.",
            "Each occasion has a price range and what is included.",
            "Sympathy flowers cover funeral home delivery, card wording and checking the venue.",
            "Event stands state set-up time, whether and when they are collected, and the fee.",
            "Seasonal substitution says what changes and what stays (colour, size, price).",
            "Required online-order disclosures are text, and return terms name the goods and appear near the price and on the final confirmation screen.",
            "Name, address, phone and hours match on your site and Google Business Profile.",
            "Structured data is Florist (plus Service) and matches the page text, and llms.txt lists your delivery, occasion and information pages. [What llms.txt is](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the facts are in place, ask AI what senders would ask. Check local questions such as \"same-day flower delivery Example City\", \"sympathy flowers to Example Funeral Home\" or \"grand opening flowers near Example Station\" for whether you are named. Then ask about you by name: \"What time do I need to order for delivery today?\", \"Do you deliver to Other Town?\", \"Can I return flowers?\" Compare the answers with your pages, and look for last year's Mother's Day deadline or another shop's delivery fee.",
            "For visits, check utm_source=chatgpt.com as well as referrers; as the case above shows, referrers alone can miss them. If many orders come by phone, asking \"How did you hear about us (including AI answers)?\" catches influence that never shows up as a click.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a florist start with AI search?", a: "Write your same-day cut-off time, delivery window, areas and days you do not deliver as text in one place. Then give your main delivery towns their fees and cut-offs, and give each occasion a price range. After that, match your Google Business Profile and publish the facts in structured data (Florist) and llms.txt." },
        { q: "Which structured data type should a florist use?", a: "schema.org has a Florist type, under Store and so a kind of LocalBusiness. We suggest publishing the shop as Florist, listing delivery areas in areaServed, and describing same-day delivery and sympathy flowers as Services with Offers. An online-only florist with no shop to visit fits OnlineStore." },
        { q: "Should I build a page for each delivery area?", a: "For your main delivery towns, a page or heading each with coverage, fee, cut-off and the places you often deliver to is worth it. Pages that only swap the town name are not; include facts that are true only for that area." },
        { q: "Can I say fresh flowers cannot be returned?", a: "Rules differ by country. In Japan, return terms you display apply, as long as they are shown clearly; name the goods covered and show the terms near the price and on the final confirmation screen. Keep damaged or wrong deliveries separate. Check the rules where you trade, and ask a professional where a legal judgement is needed." },
        { q: "How should I announce Mother's Day and other busy seasons?", a: "Give this year's dates (Mother's Day in the US is May 9, 2027), the last order day, when same-day delivery stops and whether a delivery date can be chosen. Delete last year's notice, or say at the top which year it is for." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends my shop?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your cut-offs, delivery areas, prices and return terms in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your florist site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your delivery services, sympathy flowers and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Shopify, WooCommerce, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
