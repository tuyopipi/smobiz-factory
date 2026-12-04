// Content page (industry): AI search (AEO) for watch & jewellery shops (時計店・
// 宝飾店) that also repair and buy. Angle: the facts a customer settles before
// bringing a watch or ring in - battery replacement (on the spot or left with
// the shop, price, which watches are refused), overhaul / repair (estimate fee,
// days, what makes it longer, warranty), jewellery work (resizing, remakes),
// buying (古物商 display duties, ID, the 200万円 threshold for 貴金属等), and how
// metals / stones are described. Separate from eyewear-optical-shop-ai-search,
// online-shop-ai-search / ec-product-variants-specs-ai-search (product pages),
// pricing-page-ai-search and local-business-schema-seo-plugins (linked, not
// repeated).
//
// Written 2026-12-04 8時 (JST).
//
// Nurevo facts (plugin 0.9.2 source, experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary): "Business type (schema.org type)" is free text; any value
// matching ^[A-Za-z][A-Za-z0-9]*$ (e.g. JewelryStore) is published as is
// (webmcp_canary_business_schema_type). Services up to 20
// (WEBMCP_CANARY_MAX_SERVICES; Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to
// Perplexity from business type and area, never the name. Pro measurement (beta)
// on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-04):
// - 警視庁 古物営業法の一部改正 (令和6年4月1日施行, 更新 2024-04-17): 古物商 must publish
//   on their website 氏名又は名称, 許可をした公安委員会の名称, 許可証の番号 (法12条2項);
//   exempt if 常時使用する従業員 5人以下 or no website they manage (施行規則13条の2),
//   but not 特定古物商 (internet transactions, 法5条1項6号).
// - 静岡県警 インターネット利用の古物商 (2026-10-26): ホームページ利用取引 dealers
//   notify the URL (法5条1項6号) and display 氏名又は名称 / URL-related item / 許可証の番号
//   (法8条の2 as quoted on the page).
// - 山梨県警 貴金属等の売買を行う古物商の皆さんへ (更新 2025-07-23): 犯罪収益移転防止法;
//   for 200万円を超える貴金属等: 本人確認, 本人確認記録, 取引記録; 疑わしい取引の届出.
//   貴金属等 = 金・白金・銀・合金, ダイヤモンド等の貴石・半貴石・真珠, and their products.
//   (Page does not say cash only or the retention years - not written.)
// - MHLW 3級技能検定受検案内 (FY2011 PDF): 「時計修理（時計修理作業）」 is a 技能検定
//   occupation. Which grades exist now: not confirmed - not written.
// - eCFR 16 CFR Part 23 (up to date as of 2026-07-20): §23.3 karat designation
//   must precede "gold"; unqualified "gold" misleading unless 24 karat;
//   §23.12(c)(3) "cultured" for lab-created diamonds only with a clear
//   disclosure such as "laboratory-grown"; §23.14 diamond treatments disclosed as
//   in §23.24.
// - schema.org: JewelryStore is a Store (schema-dts 1.1.5 type definitions:
//   Store = ... | JewelryStore | ... | PawnShop ...).
// - Google AI features page: no extra requirements / special schema; structured
//   data should match visible text (same wording as earlier guides).
// Top-ranking articles read: uravation 時計・宝飾店のAI活用ガイド (2026-06-06, upd
// 09-24), uravation 買取・リユース業のLLMO対策 (2026-08-15), @SOHO 時計修理技能士の
// AI集客 (2026-06-10, upd 08-24), AI PICKS 宝飾・時計店向けAIツール (undated),
// なんぼや 時計修理 page (shop example); National Jeweler / Technology Therapy
// (2026-09-15), Branvas GEO for Jewelers (2026-04-19), INSTORE (2026-02-17),
// Jewelry Store Marketers (2026-07-08, upd 07-28), Texta watch repair (last
// updated March 2025), Digital Commerce 360 Draco Diamond (2026-08-26).
// firstsales returned an index page.
// Not stated (not verified): market size, typical repair prices in general,
// 古物営業法 ID-check thresholds by amount, 技能検定 grades for 時計修理, the
// difference between 鑑定書 and 鑑別書.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  mpdKobutsu: "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutu_eigyo_r6.html",
  shizuokaNet: "https://www.pref.shizuoka.jp/police/shinse/seikatsu/kobutsu/internet/index.html",
  yamanashiKikinzoku: "https://www.pref.yamanashi.jp/police/p_seikankyo/kobutsu/kobutsu_kikinzoku.html",
  mhlwGinou3: "https://www.mhlw.go.jp/bunya/nouryoku/class3/dl/ginoukenteiannai3.pdf",
  mhlwGinouIndex: "https://www.mhlw.go.jp/bunya/nouryoku/ginoukentei/",
  ecfr23: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-23",
  jewelryStore: "https://schema.org/JewelryStore",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  nanboya: "https://nanboya.com/watch-repair/",
  uravationShop: "https://uravation.com/media/watch-jewelry-shop-ai-guide-2026/",
  uravationKaitori: "https://uravation.com/llmo/kaitori-reuse-llmo-taisaku/",
  atsoho: "https://atsoho.com/blog/watch-repair-technician-ai-marketing-monetization",
  nationalJeweler: "https://nationaljeweler.com/articles/15315-the-levels-your-website-must-clear-before-ai-recommends-you",
  branvas: "https://branvas.com/blogs/news/generative-engine-optimization-geo-jewelers",
  instore: "https://instoremag.com/from-optional-to-essential-how-ai-search-is-raising-the-standard-for-jewelry-seo/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/automotive/watch-repair",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "JewelryStore",
      "@id": "https://example.jp/#organization",
      "name": "例時計宝飾店（例）",
      "description": "◯◯駅前の時計・宝飾店です。電池交換は一般的なクオーツ時計なら約15分でその場でお渡し。オーバーホールは見積もり無料・お預かり3〜5週間。金・プラチナ・ダイヤモンドの買取もしています（古物商許可：◯◯県公安委員会 第000000000000号）。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Tu,Th-Su 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "時計の電池交換",
      "serviceType": "電池交換",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "1650",
        "priceCurrency": "JPY",
        "description": "一般的なクオーツ時計、税込1,650円、約15分。防水検査が必要な時計・一部のブランドはお預かり（7〜10日）。"
      }
    },
    {
      "@type": "Service",
      "name": "機械式時計のオーバーホール",
      "serviceType": "時計修理",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "33000",
        "priceCurrency": "JPY",
        "description": "税込33,000円から（部品代は別、見積もり後に確定）。見積もり無料、お預かり3〜5週間、修理後1年の保証。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "JewelryStore",
      "@id": "https://example.com/#organization",
      "name": "Example Watch & Jewelry",
      "description": "Watch and jewelry shop by Example Station. Battery replacement for most quartz watches in about 15 minutes while you wait. Overhauls: free estimate, 3 to 5 weeks. We also buy gold, platinum and diamonds.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Tu,Th-Su 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Watch battery replacement",
      "serviceType": "Battery replacement",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "15",
        "priceCurrency": "USD",
        "description": "Most quartz watches, $15, about 15 minutes. Watches that need a water-resistance test, and some brands, stay with us for 7 to 10 days."
      }
    },
    {
      "@type": "Service",
      "name": "Mechanical watch overhaul",
      "serviceType": "Watch repair",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "250",
        "priceCurrency": "USD",
        "description": "From $250 (parts extra, confirmed after the estimate). Free estimate, 3 to 5 weeks, 1-year warranty on the work."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 修理・電池交換・買取のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 修理・電池交換・買取';
    $lines[] = '';
    $lines[] = '- [電池交換の料金と、その場でできない時計](https://example.jp/repair/battery/)';
    $lines[] = '- [オーバーホール・修理の見積もりと日数、保証](https://example.jp/repair/overhaul/)';
    $lines[] = '- [指輪のサイズ直し・リフォームの料金と日数](https://example.jp/jewelry/remake/)';
    $lines[] = '- [買取の流れと必要書類（古物商許可番号）](https://example.jp/kaitori/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists your repair, battery and buying pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Repairs, batteries and buying';
    $lines[] = '';
    $lines[] = '- [Battery replacement: price and which watches we keep](https://example.com/repair/battery/)';
    $lines[] = '- [Overhaul and repair: estimate, turnaround, warranty](https://example.com/repair/overhaul/)';
    $lines[] = '- [Ring resizing and remakes: prices and timing](https://example.com/jewelry/remake/)';
    $lines[] = '- [Selling to us: how it works and what to bring](https://example.com/we-buy/)';
    return $lines;
});`;

export default {
  slug: "watch-jewelry-shop-ai-search",
  targetQueries: [
    "時計店 AI検索対策",
    "宝飾店 LLMO",
    "時計修理 ChatGPT 集客",
    "jewelry store AI search optimization",
    "watch repair shop ChatGPT",
    "jewelry store schema markup",
  ],
  related: ["eyewear-optical-shop-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "local-business-schema-seo-plugins", "ec-product-variants-specs-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "時計店・宝飾店のAI検索対策：修理・電池交換・買取をAIに | Nurevo",
      description: "時計店・宝飾店のAI検索対策。電池交換の料金と所要時間、オーバーホールの見積もりと日数、サイズ直し、買取の条件と古物商の表示を、AIに正しく読ませる書き方と構造化データ（JewelryStore）・WordPressの手順。",
      h1: "時計店・宝飾店のAI検索対策：修理の日数と見積もり、電池交換、買取の条件をAIに正しく読ませる手順",
      lead: "時計店・宝飾店のAI検索対策（AEO）で最初にやることは、「持ち込んだら、いくらで、いつ返ってくるか」を条件つきで文字にすることです。AIに「◯◯駅の近くで今日電池交換できる店は？」「ロレックスのオーバーホールは何週間かかる？」「金の指輪を売るとき何を持っていけばいい？」と聞く人は、店の雰囲気よりも、料金の決まり方・お預かりの日数・保証・必要な書類を知りたがっています。これを店のページに書き、同じ事実を構造化データ（JewelryStore）とllms.txtにも出すと、AIが店の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月4日（JST）。警視庁・静岡県警察・山梨県警察・厚生労働省・米国連邦規則（eCFR）のページと、本文で取り上げた上位記事は、リンク先で2026年12月4日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが店の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "時計店・宝飾店がAIに聞かれること：持ち込む前に決める6つの事実",
          paragraphs: [
            "時計や宝飾品の修理・買取は、品物によって料金も日数も変わります。そのため、AIへの質問は「おすすめの店は？」だけでなく、「自分の時計（指輪）ならいくらで、いつ返ってくるか」に寄ります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["電池交換", "「今日その場で電池交換してくれる店は？いくら？」", "その場でできる時計の条件、料金、所要時間、お預かりになる時計"],
              ["オーバーホール・修理", "「機械式時計のオーバーホールは何週間？見積もりは無料？」", "見積もりの料金とキャンセルの扱い、日数の目安と延びる場合、保証"],
              ["宝飾の加工", "「指輪のサイズ直しは何日で、いくら？」", "できる素材とできない加工、料金の決まり方、日数"],
              ["買取", "「金のネックレスを売りたい。何を持っていけばいい？」", "買い取る品物、査定の方法、必要な本人確認書類、古物商の許可"],
              ["素材と書類", "「この店のダイヤモンドは天然？鑑定書は付く？」", "素材・品位の表記、天然か合成（ラボグロウン）か、付く書類の名前と発行元"],
              ["保証・預かり", "「修理中に壊れたら？預けた時計はどこで直す？」", "保証の期間と対象、店内で直すかメーカーに送るか、預かり証"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月4日に、「時計店 AI検索対策」「宝飾店 LLMO」「jewelry store AI search」などで上位の記事を、日本語と英語で12本選び、11本を読みました（1本は記事ではなく一覧ページでした）。日本語でいちばん近い[uravationの時計・宝飾店の記事](${SRC.uravationShop})（2026年6月6日、9月24日更新）は、接客や投稿文にAIを使う方法の解説で、AI検索に店がどう読まれるかは扱っておらず、料金や日数は「要記入」のままです。[同社の買取・リユース業の記事](${SRC.uravationKaitori})（2026年8月15日）は古物商許可番号の掲示と相場の書き方まで扱っていますが、構造化データのコードやWordPressの手順はありません。[@SOHOの時計修理技能士の記事](${SRC.atsoho})（2026年8月24日更新）は工賃の目安を載せていますが、出典が示されていません。`,
            `英語では、[National Jeweler のコラム](${SRC.nationalJeweler})（2026年9月15日）が「形容詞より事実」を勧めていて考え方は近いものの、書き方の例やコードはありません。[Branvas](${SRC.branvas})（2026年4月19日）は構造化データの例がShopify向けだけで、数字の多くが支援会社のブログからの孫引きです。[INSTORE のコラム](${SRC.instore})（2026年2月17日）には数字も出典もなく、[Texta の時計修理の記事](${SRC.texta})は最終更新が2025年3月で、「口コミ50件以上」などの基準に出典がありません。この記事では、電池交換・修理・加工・買取の書き方の表、古物商と犯罪収益移転防止法の公的な条件、JewelryStore のJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "電池交換：「その場でできる時計」と「お預かりになる時計」を分ける",
          paragraphs: [
            "「電池交換 ◯◯円〜」だけでは、AIは「自分の時計も今日その場で替えてもらえるか」に答えられません。その場でできる条件と、お預かりになる条件を分けて書きます。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["その場でできる時計", "時計の種類と所要時間", "一般的なクオーツ時計は約15分。混雑時は30分ほど"],
              ["料金", "基本の料金と、上がる条件（税込）", "1,650円。裏ぶたがねじ込み式のものは2,200円"],
              ["お預かりになる時計", "防水検査が必要なもの、受けないブランドなど", "防水検査つき（10気圧以上）は7〜10日お預かり。一部のブランドはメーカーに送ります"],
              ["受けられない時計", "店で扱わない種類", "ソーラー時計の二次電池の交換はメーカー修理のみ"],
              ["受付の締切", "その場でできる受付の時刻", "閉店30分前までの受付で当日お渡し"],
            ],
            caption: "金額・時間・条件は書き方の例です。実際の条件を書いてください。",
          },
          after: [
            "受けられない時計を書いておくと、AIが「どの時計でもその場で替えられる」と答えるのを防げます。来店して断られるお客様も減ります。",
          ],
        },
        {
          heading: "オーバーホール・修理：見積もり、日数、保証を1つの流れで書く",
          paragraphs: [
            "修理は、見てみないと料金が決まらないことが多い分野です。だからこそ、「料金がいつ、どう決まるか」を書きます。決まっていないことを決まっているように書く必要はありません。",
            `実際の店のページでは、たとえば[大手買取店グループの時計修理のページ](${SRC.nanboya})が、料金表に「参考価格」と明記したうえで、機械式・クオーツのオーバーホール、電池交換の税込価格、オーバーホールの目安の期間、修理保証の期間を載せています（2026年12月4日に確認）。小さな店でも、同じ項目を自分の条件で書けます。`,
          ],
          list: [
            "見積もり：無料か有料か、見積もり後に断った場合の料金と返送料、見積もりが出るまでの日数。",
            "料金の決まり方：基本の料金（「◯◯円から」）と、部品代・外装の仕上げなど別にかかるもの。見積もり後に確定することをはっきり書く。",
            "日数：店内で直す場合の目安と、メーカーや代理店に送る場合の目安。部品の取り寄せや年末年始で延びる場合。",
            "保証：期間（例：修理後1年）、対象（直した箇所か、時計全体か）、対象外（落下・水の侵入・ほかの店での修理のあと）。",
            "誰が直すか：店内の工房か、提携の工房か、メーカーか。資格を書く場合は正しい名前で書く。",
            "預かり：預かり証を出すこと、預けた時計の付属品（箱・保証書）の扱い、受け取りの期限。",
          ],
          after: [
            `資格を書く場合、国の技能検定には「時計修理」の職種があります（[厚生労働省の受検案内](${SRC.mhlwGinou3})、[技能検定制度](${SRC.mhlwGinouIndex})）。持っている級を正しい名前で、在籍する店舗とともに書きます。持っていない資格や、メーカーの正規の修理店でないのに「正規」と読める書き方はしないようにします。`,
          ],
        },
        {
          heading: "宝飾の加工：サイズ直し・リフォーム・修理は「できない」も書く",
          paragraphs: [
            "指輪のサイズ直し、チェーンの修理、石留めの直し、古いジュエリーのリフォームは、素材やデザインでできることが変わります。次の4つを書きます。",
          ],
          list: [
            "できる加工とできない加工：例「全周に石があるエタニティリングのサイズ直しはできません」「ステンレス・チタンのサイズ直しは受けていません」。",
            "料金の決まり方：素材（金・プラチナ・銀）と、何号上げる（下げる）かで決まるなら、その表。地金の追加が必要な場合は、地金代が別にかかること。",
            "日数：サイズ直しの目安、リフォーム（デザインから作る場合）の目安、外部の工房に出す場合。",
            "他店で買った品物：受けるか、受ける場合の条件（刻印や品位がわからないものは見積もりの前に確認、など）。",
          ],
        },
        {
          heading: "買取：古物商の表示と、本人確認に必要なものを書く",
          paragraphs: [
            `買取をしている店は、古物商の許可に関わる表示を、法律の決まりに沿ってサイトに出します。警視庁によると、2024年4月1日施行の改正で、古物商は氏名又は名称、許可をした公安委員会の名称、許可証の番号をウェブサイトで公開しなければならなくなりました（古物営業法第12条第2項）。常時使用する従業員が5人以下の事業者や、自分で管理するウェブサイトがない事業者は対象外ですが、インターネットで取引をする古物商はこの例外を受けられません（[警視庁：古物営業法の一部改正](${SRC.mpdKobutsu})）。ホームページを使って取引をする古物商は、そのURLを届け出て、サイトに氏名又は名称や許可証の番号などを表示します（[静岡県警察：インターネット利用の古物商](${SRC.shizuokaNet})）。`,
            `金・プラチナ・銀や、ダイヤモンドなどの宝石・真珠と、これらを使った製品は、犯罪収益移転防止法の「貴金属等」に当たります。山梨県警察の案内では、200万円を超える貴金属等の売買で、本人確認、本人確認記録と取引記録の作成・保存が求められ、疑わしい取引は届け出ることになっています（[山梨県警察：貴金属等の売買を行う古物商の皆さんへ](${SRC.yamanashiKikinzoku})）。`,
            "これらの表示は、AIにとっても「この店は許可を受けた買取店か」を確かめる材料になります。そのうえで、お客様が持ち込む前に知りたいことを書きます。",
          ],
          list: [
            "買い取る品物と買い取らない品物：例「金・プラチナの地金と製品、ダイヤモンド、ブランド時計。動かない時計も査定します。メッキ製品は買取できません」。",
            "査定の方法：比重や刻印の確認、石の検査など、何を見るか。所要時間と、査定料・キャンセル料の有無。",
            "価格の決まり方：金・プラチナはその日の相場をもとにすること、相場の表示がいつ更新されるか。過去の価格を「買取保証」のように書かない。",
            "持ち物：本人確認書類として受け付けるもの、保証書や箱があると評価が変わる場合。",
            "受付の方法：店頭・宅配・出張のどれをしているか、それぞれの対象地域と条件。",
          ],
        },
        {
          heading: "素材・品位と書類：AIが言い換えても意味が変わらない書き方にする",
          paragraphs: [
            "「18金」「K18」「プラチナ900」「Pt900」のような品位の表記は、ページの中でそろえます。ダイヤモンドなら天然か、合成（ラボグロウン）か、処理がされているかを、商品名か説明の最初に書きます。付く書類は「鑑定書付き」だけでなく、書類の名前と発行した機関を書きます。",
            "AIは商品説明を要約して答えます。「ダイヤモンドのネックレス」とだけ書かれ、合成であることがページの下のほうにしかないと、要約で抜け落ちるおそれがあります。大事な区別は、要約されても残る場所（商品名・見出し・説明の1文目）に置きます。商品ページの仕様の書き方は[商品のバリエーションと仕様のAI検索対策](/guide/ec-product-variants-specs-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "海外の例：米国では、金の品位や合成ダイヤモンドの表示に指針がある",
          paragraphs: [
            `米国のFTCの「宝飾品・貴金属・ピューター業界のためのガイド」（16 CFR Part 23）では、金の合金に「Gold」と書くときは、その前にカラットの表示を付けることとされ、24金でないものを単に「Gold」と書くのは誤解を招くとされています（§23.3）。研究所で作られたダイヤモンドに「cultured」と書くのは、「laboratory-grown」「laboratory-created」などの明確な表示と一緒の場合に限られます（§23.12）。ダイヤモンドの処理の表示は §23.24 の方法によるとされています（§23.14）（[eCFR](${SRC.ecfr23})）。米国で販売する店は、サイトの商品名と説明をこの表示に合わせておくと、AIが要約しても区別が残ります。国ごとに決まりは違うので、営業する国のルールを確認してください。`,
          ],
        },
        {
          heading: "構造化データ：JewelryStore と、電池交換・修理・買取を Service で",
          paragraphs: [
            `schema.orgには宝飾店の型 [JewelryStore](${SRC.jewelryStore}) があり、Store（店舗）の仲間です（schema-dts 1.1.5 の型定義で確認、2026年12月4日）。時計店の専用の型はないため、時計と宝飾品を扱う店は JewelryStore、時計だけを扱う店は Store を使い、電池交換・オーバーホール・サイズ直し・買取査定を Service と Offer で出します。こうすると、本文の表と同じ事実をAIに渡せます。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件や特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。構造化データだけに書いて本文にない料金や保証は出さないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの時計店・宝飾店のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「小売店」を選びます（業種は Store になります）。宝飾品も扱う店は、設定画面の「業種（schema.org型）」の欄を JewelryStore に書き換えると、そのまま JewelryStore として出ます。",
            "名前・住所・電話番号・営業時間・定休日を、Googleビジネスプロフィールと同じ表記で入れます。説明には、電池交換がその場でできる条件と、修理・買取をしていることを1〜2文で書きます。買取をしている場合は、古物商の許可の表示もサイトのフッターや会社情報のページに出します。",
            "電池交換・オーバーホール・サイズ直し・リフォーム・買取査定などを「サービス」に登録します（最大20件）。名前・価格・URL・説明を入れ、説明に日数と条件を書きます。サービスはllms.txtにも載ります。",
            "「今日その場で電池交換できますか」「見積もりは無料ですか」「何週間かかりますか」「買取に何を持っていけばいいですか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を修理・買取のページに置きます。",
            "修理・電池交換・買取のページを llms.txt にまとめて載せたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金表の書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "電池交換の料金（税込）と所要時間、その場でできる条件、お預かりになる時計、受けられない時計が書かれている。",
            "オーバーホール・修理の見積もりの料金とキャンセルの扱い、日数の目安と延びる場合が書かれている。",
            "料金は「◯◯円から」と、見積もり後に確定することが書かれ、終わったキャンペーンの価格が残っていない。",
            "修理の保証の期間・対象・対象外と、誰が直すか（店内・提携工房・メーカー）が書かれている。",
            "サイズ直し・リフォームの、できる加工とできない加工、料金の決まり方、日数が書かれている。",
            "買取をしている場合、古物商の許可の表示（氏名又は名称・許可をした公安委員会・許可証の番号）がサイトにある。",
            "買い取る品物と買い取らない品物、査定の方法、本人確認書類、受付の方法が書かれている。",
            "品位の表記がそろい、ダイヤモンドの天然・合成・処理の区別が商品名か説明の1文目にある。",
            "資格は正しい名前で書かれ、正規の修理店でないのに「正規」と読める書き方をしていない。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（JewelryStore＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯駅 電池交換 その場で」「◯◯市 時計 オーバーホール」「◯◯ 金 買取 持ち物」のような地域＋条件の質問で名前が出るか、出たときに料金・日数・保証・必要書類を正しく答えているかを見ます。間違っていたら、どのページのどの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "時計店・宝飾店のAI検索対策は、何から始めればいいですか？", a: "まず、電池交換がその場でできる条件と料金、オーバーホールの見積もりと日数と保証、買取の条件と必要な書類を、それぞれ1つの表やリストにして店のページに書きます。そのあと、同じ事実を構造化データ（JewelryStore＋Service）とllms.txtに出します。" },
        { q: "時計店の構造化データの型は何にすればいいですか？", a: "schema.orgには時計店の専用の型はありません。宝飾品も扱う店は JewelryStore、時計だけの店は Store を使い、電池交換・オーバーホール・買取査定などを Service と Offer で出します。本文と同じ内容にします。" },
        { q: "修理の料金が見積もりまで決まらない場合、どう書けばいいですか？", a: "「◯◯円から」の基本の料金と、部品代など別にかかるもの、見積もりが無料か、断った場合の料金を書きます。見積もり後に確定することをはっきり書けば、決まっていない料金を決まっているように書く必要はありません。" },
        { q: "買取をしている場合、サイトに何を表示する必要がありますか？", a: "警視庁によると、2024年4月1日からの改正で、古物商は氏名又は名称、許可をした公安委員会の名称、許可証の番号をウェブサイトで公開することになりました（従業員5人以下などの例外があり、インターネットで取引する古物商は例外になりません）。ホームページで取引をする場合はURLの届出も必要です。くわしくは管轄の警察に確認してください。" },
        { q: "合成（ラボグロウン）ダイヤモンドはどう書けばいいですか？", a: "合成であることを商品名か説明の1文目に書き、AIが要約しても区別が残るようにします。米国ではFTCのガイドで、研究所で作られたダイヤモンドに「cultured」と書くときは「laboratory-grown」などの明確な表示と一緒にすることとされています。営業する国のルールを確認してください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、電池交換・修理・買取の条件をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが時計店・宝飾店のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで電池交換・修理・買取査定などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。ロレックス、なんぼや、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Watch & Jewelry Shops: Repairs, Buying | Nurevo",
      description: "AEO for watch and jewelry shops: publish battery service, overhaul estimates and turnaround, ring resizing, buying terms and stone details so AI answers correctly.",
      h1: "AI search for watch and jewelry shops: getting AI to read your repair turnaround, estimates, battery service and buying terms correctly",
      lead: "AI search optimization (AEO) for a watch or jewelry shop starts with one thing: write down, with the conditions attached, what it costs and when the customer gets their item back. People who ask an AI \"Where near Example Station can I get a watch battery changed today?\", \"How long does a mechanical watch overhaul take?\" or \"What do I need to bring to sell a gold necklace?\" want how the price is set, how long you keep the item, the warranty and the paperwork more than the look of your showroom. Put those facts on your pages, and publish the same facts in structured data (JewelryStore) and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 4, 2026 (JST). We checked the official pages cited here (Tokyo Metropolitan Police, Shizuoka and Yamanashi prefectural police, Japan's labour ministry and the US eCFR) and the top-ranking articles on December 4, 2026. Examples come from Japan, where Nurevo is based, and the United States; check the rules where you trade.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about watch and jewelry shops: six facts they settle before coming in",
          paragraphs: [
            "Repair and buying prices depend on the item, and so does the turnaround. So questions to AI go beyond \"which shop is good?\" to \"what will my watch (or ring) cost, and when do I get it back?\". Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Battery", "\"Who can change my watch battery today while I wait? How much?\"", "Which watches are done on the spot, price, time taken, which watches stay with you"],
              ["Overhaul and repair", "\"How many weeks for a mechanical watch overhaul? Is the estimate free?\"", "Estimate fee and what a refusal costs, typical turnaround and what makes it longer, warranty"],
              ["Jewelry work", "\"How long does ring resizing take, and what does it cost?\"", "Which metals and jobs you take or refuse, how the price is set, timing"],
              ["Buying", "\"I want to sell a gold necklace. What should I bring?\"", "What you buy, how items are appraised, accepted ID, your dealer licence"],
              ["Materials and papers", "\"Are this shop's diamonds natural? Do they come with a certificate?\"", "Metal and fineness marks, natural or laboratory-grown, the name and issuer of any report"],
              ["Warranty and custody", "\"What if it breaks during repair? Where is my watch actually repaired?\"", "Warranty period and cover, in-house or sent to the maker, the receipt you give"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 4, 2026 we picked 12 top results in Japanese and English for searches such as "jewelry store AI search" and "watch repair shop ChatGPT", and read 11 (one was an index page, not an article). [National Jeweler's column](${SRC.nationalJeweler}) (September 15, 2026) makes the right point, that facts beat adjectives, but gives no example wording or code. [Branvas](${SRC.branvas}) (April 19, 2026) shows structured data for Shopify only, and many of its figures are second-hand from a vendor blog. [INSTORE's column](${SRC.instore}) (February 17, 2026) has no data or sources. [Texta's watch repair guide](${SRC.texta}) was last updated in March 2025 and gives review thresholds such as "at least 50 reviews" without a source.`,
            `In Japanese, the closest article, [uravation's guide for watch and jewelry shops](${SRC.uravationShop}) (June 6, 2026, updated September 24), is about using AI for posts and customer service, not about how AI search reads a shop, and leaves prices and turnaround as blanks to fill in. [Its guide for buying and resale shops](${SRC.uravationKaitori}) (August 15, 2026) covers showing the dealer licence number and price ranges but has no structured data code or WordPress steps. This guide adds wording tables for batteries, repairs, jewelry work and buying, the official rules on dealer licences and high-value precious metal deals, JewelryStore JSON-LD, WordPress steps and a way to check the results.`,
          ],
        },
        {
          heading: "Battery replacement: separate \"done while you wait\" from \"we keep it\"",
          paragraphs: [
            "\"Watch batteries from $X\" does not let AI answer \"can mine be done today?\". Write the conditions for on-the-spot service and for watches you keep, separately.",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Done while you wait", "Watch types and time taken", "Most quartz watches in about 15 minutes; around 30 when busy"],
              ["Price", "Base price and what raises it", "$15; screw-down case backs $20"],
              ["Watches we keep", "Ones needing a water-resistance test, brands sent away", "Watches rated 100 m or more are tested and kept 7 to 10 days. Some brands go to the maker"],
              ["Watches we do not take", "Types you do not service", "Rechargeable cells in solar watches: maker service only"],
              ["Cut-off time", "Latest drop-off for same-day", "Hand it in 30 minutes before closing to collect the same day"],
            ],
            caption: "Prices, times and conditions are examples. Write your own.",
          },
          after: [
            "Listing what you do not take stops AI from saying any watch can be done on the spot, and saves customers a wasted trip.",
          ],
        },
        {
          heading: "Overhauls and repairs: estimate, turnaround and warranty in one flow",
          paragraphs: [
            "With repairs the price is often unknown until the watch is opened. That is exactly why you should explain when and how the price is set. You do not need to present an open price as fixed.",
            `As an example of a real shop page, [a large Japanese buying chain's watch repair page](${SRC.nanboya}) marks its price list as reference prices and lists tax-inclusive prices for mechanical and quartz overhauls and battery replacement, the typical overhaul turnaround and the repair warranty period (checked December 4, 2026). A small shop can cover the same points with its own terms.`,
          ],
          list: [
            "Estimate: free or paid, what it costs (including return postage) if the customer declines, and how many days until the estimate.",
            "How the price is set: the base price (\"from $X\") and what is extra, such as parts or case refinishing. Say clearly that the price is confirmed after the estimate.",
            "Turnaround: typical time for in-house work and for work sent to the maker or an agent, and what makes it longer (parts on order, holidays).",
            "Warranty: period (e.g. one year after repair), what it covers (the repaired part or the whole watch), and exclusions (drops, water ingress, later work by another shop).",
            "Who does the work: your own workshop, a partner workshop or the maker. If you list qualifications, use their exact names.",
            "Custody: that you issue a receipt, how boxes and warranty cards are handled, and how long you hold uncollected items.",
          ],
          after: [
            `On qualifications: in Japan, the national trade skills test includes a watch repair occupation ([labour ministry guide](${SRC.mhlwGinou3}), [trade skills test overview](${SRC.mhlwGinouIndex})). Elsewhere, list the certifications that apply where you trade. State the exact level held and the shop where that person works, and avoid wording that suggests you are an authorised service centre for a brand when you are not.`,
          ],
        },
        {
          heading: "Jewelry work: for resizing, remakes and repairs, say what you cannot do",
          paragraphs: [
            "Ring resizing, chain repairs, resetting stones and remaking old pieces all depend on the metal and the design. Write four things.",
          ],
          list: [
            "Jobs you take and refuse, e.g. \"We cannot resize full eternity rings\" or \"We do not resize stainless steel or titanium\".",
            "How the price is set: if it depends on the metal (gold, platinum, silver) and how many sizes up or down, give the table. If extra metal is needed, say it is charged separately.",
            "Timing: typical days for resizing, for a remake designed from scratch, and when work goes to an outside workshop.",
            "Items bought elsewhere: whether you take them, and on what terms (for example, pieces with no hallmark are checked before the estimate).",
          ],
        },
        {
          heading: "Buying: show your dealer licence and what customers must bring",
          paragraphs: [
            `Shops that buy second-hand goods must show their licence details as the law requires. In Japan, according to the Tokyo Metropolitan Police, an amendment in force from April 1, 2024 requires second-hand dealers to publish on their website their name, the public safety commission that issued the licence, and the licence number (Article 12(2) of the Secondhand Articles Dealer Act). Businesses with five or fewer regular employees or no website of their own are exempt, but dealers who trade online are not ([Tokyo Metropolitan Police](${SRC.mpdKobutsu})). Dealers who transact through their website notify its URL and display their name and licence number on the site ([Shizuoka Prefectural Police](${SRC.shizuokaNet})).`,
            `Gold, platinum, silver and their alloys, diamonds and other gemstones, pearls, and products made from them count as "precious metals and stones" under Japan's Act on Prevention of Transfer of Criminal Proceeds. Yamanashi Prefectural Police explain that a sale or purchase of such items over 2 million yen requires identity verification and records of the verification and the transaction, and that suspicious transactions must be reported ([Yamanashi Prefectural Police](${SRC.yamanashiKikinzoku})). Other countries have their own dealer and anti-money-laundering rules; check yours.`,
            "These notices also help AI confirm that you are a licensed buyer. Then write what customers want to know before they come in.",
          ],
          list: [
            "What you buy and do not buy, e.g. \"Gold and platinum bullion and jewelry, diamonds, branded watches. We appraise watches that do not run. We do not buy plated items.\"",
            "How you appraise: what you check (specific gravity, hallmarks, stone tests), how long it takes, and whether there is any appraisal or cancellation fee.",
            "How prices are set: that gold and platinum follow the day's market price, and when your posted prices are updated. Do not present past prices as guaranteed offers.",
            "What to bring: the ID you accept, and whether warranty cards or boxes affect the offer.",
            "How to sell: in store, by post or by home visit, with the area and conditions for each.",
          ],
        },
        {
          heading: "Metals, stones and papers: wording that survives an AI summary",
          paragraphs: [
            "Use one consistent way to write fineness (\"18K\", \"Pt900\") across your pages. For diamonds, say whether they are natural or laboratory-grown, and whether they are treated, in the product name or the first sentence of the description. For papers, do not stop at \"comes with a certificate\": give the report's name and the lab that issued it.",
            "AI answers by summarising your descriptions. If a page says only \"diamond necklace\" and mentions lab-grown far down the page, the summary may drop it. Put key distinctions where a summary keeps them: the product name, a heading or the first sentence. How to write product specifications is covered in [product variants and specs for AI search](/guide/ec-product-variants-specs-ai-search/).",
          ],
        },
        {
          heading: "In the US: the FTC Jewelry Guides cover gold marks and lab-grown diamonds",
          paragraphs: [
            `The FTC's Guides for the Jewelry, Precious Metals, and Pewter Industries (16 CFR Part 23) say that the word "gold" on a gold alloy should be preceded by the karat designation, and that calling an item simply "gold" is misleading unless it is 24 karat throughout (§23.3). "Cultured" may be used for laboratory-created diamonds only together with a clear disclosure such as "laboratory-grown" or "laboratory-created" (§23.12). Treatments of diamonds are to be disclosed as set out in §23.24 (§23.14) ([eCFR](${SRC.ecfr23})). If you sell in the US, matching your product names and descriptions to these terms keeps the distinction intact when AI summarises them. Rules differ by country, so check the ones where you trade.`,
          ],
        },
        {
          heading: "Structured data: JewelryStore, with battery, repair and buying as Service",
          paragraphs: [
            `schema.org has a type for jewelry shops, [JewelryStore](${SRC.jewelryStore}), which is a kind of Store (confirmed in the schema-dts 1.1.5 type definitions on December 4, 2026). There is no dedicated type for watch shops, so a shop selling watches and jewelry can use JewelryStore and a watch-only shop Store. Then publish battery replacement, overhauls, resizing and buying appraisals as Service with an Offer, so AI gets the same facts as your tables.`,
            `Google says there are no extra requirements or special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn})). Do not put prices or warranty terms in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress watch or jewelry shop site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (since 0.9.1, structured data no longer overlaps with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Retail shop\" (the business type becomes Store). If you also sell jewelry, change \"Business type (schema.org type)\" in Settings to JewelryStore and it is published as JewelryStore.",
            "Enter your name, address, phone, opening hours and closing days exactly as in your Google Business Profile. In the description, say in one or two sentences when batteries are done while you wait and that you repair and buy. If you buy second-hand goods, also show your dealer licence details in the footer or on your company page.",
            "Add battery replacement, overhaul, resizing, remakes and buying appraisals as Services (up to 20), with name, price, URL and a description that includes timing and conditions. Services also appear in llms.txt.",
            "Answer questions such as \"Can you change my battery today?\", \"Is the estimate free?\", \"How many weeks will it take?\" and \"What do I bring to sell?\" in the FAQ, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your repair and buying pages.",
            "To list your repair, battery and buying pages together in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in anything missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see your structured data, llms.txt and AI crawler access. For price tables in general, see [pricing pages for AI search](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Battery replacement price and time, what is done while you wait, which watches you keep and which you do not take.",
            "Overhaul and repair estimate fee and what a refusal costs, typical turnaround and what makes it longer.",
            "Prices shown as \"from\", with the note that they are confirmed after the estimate, and no expired offer prices left on the site.",
            "Repair warranty period, cover and exclusions, and who does the work (in-house, partner workshop or maker).",
            "Resizing and remakes: jobs you take and refuse, how prices are set, timing.",
            "If you buy second-hand goods, the licence details the law requires are on the site.",
            "What you buy and do not buy, how you appraise, accepted ID and how customers can sell to you.",
            "Consistent fineness marks, and natural, lab-grown or treated stated in the product name or first sentence.",
            "Qualifications under their exact names, and no wording that suggests authorised service status you do not have.",
            "Name, address, phone and hours match your Google Business Profile, and structured data (JewelryStore + Service) matches the page. [What is llms.txt?](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once your pages are in order, ask AI the questions customers ask. Try local questions with a condition, such as \"watch battery while you wait near Example Station\", \"watch overhaul Example City\" or \"sell gold jewelry Example City what to bring\". See whether your shop is named, and whether prices, turnaround, warranty and paperwork are right. If something is wrong, find the page and wording behind it and fix that.",
            "AI answers vary from one run to the next, so repeat the same questions over time and keep a record. Nurevo AEO, even on the Free and Standard plans, sends three questions built from your business type and area (never your shop name) to Perplexity once a month and records whether the answers named you or cited your site. On Pro (from $99 a month), beta AI visibility measurement shows comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a watch or jewelry shop start with AI search?", a: "Start by writing, as a table or list on your pages, when batteries are done while customers wait and what it costs, how overhaul estimates, turnaround and warranty work, and what you buy and what sellers need to bring. Then publish the same facts in structured data (JewelryStore + Service) and llms.txt." },
        { q: "Which schema.org type should a watch shop use?", a: "There is no dedicated watch shop type. A shop selling jewelry too can use JewelryStore, and a watch-only shop Store. Publish battery replacement, overhauls and buying appraisals as Service with an Offer, matching your page text." },
        { q: "How do I write repair prices that are only set after an estimate?", a: "Give the base price (\"from $X\"), what is extra such as parts, whether the estimate is free and what it costs to decline. Say clearly that the price is confirmed after the estimate. You do not need to present an open price as fixed." },
        { q: "What must a shop that buys second-hand goods show on its site?", a: "It depends on the country. In Japan, since April 1, 2024, second-hand dealers must publish their name, the issuing public safety commission and their licence number on their website (with exemptions such as five or fewer employees, which do not apply to dealers who trade online), and dealers trading through their website must also notify its URL. Check with the authority where you trade." },
        { q: "How should I describe lab-grown diamonds?", a: "Say so in the product name or the first sentence so the distinction survives an AI summary. In the US, the FTC Jewelry Guides say \"cultured\" may be used for laboratory-created diamonds only with a clear disclosure such as \"laboratory-grown\". Check the rules where you sell." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends my shop?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your battery, repair and buying terms in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your watch or jewelry shop site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your battery, repair and buying services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Nanboya, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
