// Content page: campaign / sale / limited-time offer pages for AI search.
// All-industry page (shops, EC, salons, schools, SaaS). Angle: AI assistants
// are asked "is there a sale now?", "until when?", "is the first-visit
// discount still on?", and they answer from whatever page they find — often
// last year's campaign page or an offer that already ended. This page covers
// what to write on a campaign page (start/end with time and time zone, who
// qualifies, conditions, caps, relation to the regular price, status), what to
// do when it ends, the Japanese rules on "期間限定" claims and double pricing,
// sale-duration structured data, WordPress steps and how to check AI answers.
// Separate from pricing-page-ai-search (standing prices), switching-pages-
// ai-search (switching incentives and premium caps; linked only),
// business-hours-holidays-ai-search (temporary closures) and
// online-shop-ai-search (shop facts in general).
//
// Written 2026-12-03 8時 (JST). Nurevo AEO facts come from the plugin readme
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt, 0.9.2):
// output rendered on the server; per-page settings (leave out of llms.txt,
// stop Nurevo structured data, a page's own FAQ via the Nurevo FAQ block "This
// page's own questions" or [nurevo_faq source="post"]); llms.txt is cached and
// refreshed when posts or settings change (Cache-Control max-age=300); filter
// webmcp_canary_llms_txt_lines; with WooCommerce, a commerce plugin's Product
// and Offer are left to it; monthly free check (three questions to Perplexity
// from business type and area, never the name); Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY /
// USD 99.
//
// Outside facts and where they were read (2026-12-03):
// - 消費者庁「二重価格表示」page: 最近相当期間にわたって販売されていた価格 is
//   not a risk; otherwise state when and for how long; a future price without
//   十分な根拠 (never actually sold at it, or only very briefly) may be 不当表示.
// - 消費者庁「事例でわかる景品表示法」(2026年3月改訂版) pp.11–12: recent period =
//   8 weeks back from the sale start (or the sales period if shorter); price
//   in effect for more than half of it; not if under 2 weeks in total, or if 2
//   weeks or more have passed since the last day at that price.
// - JFTC/CAA 2025-03-27: ユニットコム (パソコン工房) 措置命令, 5条2号 有利誤認;
//   「決算特別感謝祭 期間限定 10/3（月）10:59迄」 with up to 10,000 yen
//   equivalent, but the same or greater benefits were given after the deadline.
// - Web担当者Forum 2026-06-12: CAA order of 2026-06-11 to ゲオストア (GEO
//   オンラインストア), 有利誤認: buyback price UP campaign stated as 2025-05-01 to
//   06-08, but prices after the period were the same or better.
// - Google merchant listing structured data: sale duration with validFrom and
//   validThrough or priceValidUntil (not both); original price as a separate
//   price specification with priceType StrikethroughPrice; only pages where a
//   shopper can purchase are eligible. Search Engine Land reported the "Sale
//   duration" addition, aligned with Merchant Center sale_price_effective_date.
// - Merchant Center sale_price help: submit sale_price_effective_date,
//   otherwise the sale price is used immediately.
// - Google "AI features and your website" (last updated 2025-12-10, as read
//   on 2026-12-02 for switching-pages-ai-search): no special structured data or
//   AI text files needed.
// - BrightEdge study reported by MediaPost (2026): about 1 in 10 holiday pages
//   cited by ChatGPT were from a past year; six US retailers, June–August 2026,
//   top 25 cited URLs per retailer.
// Top articles read 2026-12-03: MediaPost/BrightEdge, Locafy (no date),
// Conductor (upd 2026-06-09), Digital Applied (2026-11-21), CMSWire
// (2026-09-04), Alhena (2026-10-01, upd 10-31), AirOps (2025-08-04),
// Salesforce (2025-08-22, upd 09-04); Uravation 料金ページ (2026-07-25, upd
// 09-05), Uravation コンテンツ更新 (2026-07-07), 仁頼 EC AIO (2026-05-20, upd
// 12-03), SUNGROVE 302 (2025-06-16). issoh column 7887 could not be read.
// Not verified, so not stated: how long AI engines take to drop an ended
// offer; Locafy's "40% higher citation" and other unsourced vendor figures;
// WooCommerce's own structured data output for scheduled sales; Google's
// redirect guidance (page not read this run).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  caaDouble: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/double_price",
  caaGuidebook: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/assets/representation_cms201_260723_01.pdf",
  jftcUnitcom: "https://www.jftc.go.jp/houdou/pressrelease/2025/mar/250327_kinki_keihyo.html",
  geoOrder: "https://webtan.impress.co.jp/n/2026/06/12/52799",
  merchantListing: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing",
  merchantListingJa: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing?hl=ja",
  sel: "https://searchengineland.com/google-merchant-listings-support-sale-duration-and-product-category-481730",
  mcSale: "https://support.google.com/merchants/answer/6324471",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  mediapost: "https://www.mediapost.com/publications/article/418744/10-of-chatgpt-cited-holiday-pages-carry-outdated.html",
  locafy: "https://locafy.com/blog/structuring-your-website-content-for-ai-getting-summer-events-temporary-offers-cited-by-all-ai-search-engines",
  conductor: "https://www.conductor.com/academy/holiday-aeo-geo-strategy/",
  digitalApplied: "https://www.digitalapplied.com/blog/chatgpt-google-black-friday-deal-sources",
  cmswire: "https://www.cmswire.com/ecommerce/ai-search-is-now-a-deal-finding-tool-is-your-promotions-data-ready/",
  alhena: "https://alhena.ai/blog/quote-lag-ai-price-freshness/",
  airops: "https://www.airops.com/report/the-impact-of-stale-content-on-ai-visibility",
  salesforce: "https://www.salesforce.com/blog/how-ai-search-is-changing-holiday-seo/",
  uravationPrice: "https://uravation.com/llmo/ryokin-page-ai-search-design/",
  uravationRefresh: "https://uravation.com/llmo/ai-search-content-refresh/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/20/ec-aio-optimization-ai-search-strategy/",
  sungrove: "https://www.sungrove.co.jp/seo_302/",
};

const HTML_JA = `<h2>年末年始セール（2026年12月26日〜2027年1月5日）</h2>
<p>短く言うと、12月26日（土）0:00から1月5日（火）23:59（日本時間）まで、
対象のコーヒー豆が通常価格から20%引きです。クーポンは不要で、1回の注文につき各商品5袋まで。</p>
<table>
  <caption>2026年12月3日時点の内容です（例珈琲店）</caption>
  <tbody>
    <tr><th>期間</th><td>2026年12月26日 0:00 〜 2027年1月5日 23:59（日本時間）</td></tr>
    <tr><th>対象</th><td>コーヒー豆（200g）全12種。ギフトセットと定期便は対象外</td></tr>
    <tr><th>値引き</th><td>通常価格（税込 1,620円）から20%引き＝税込 1,296円</td></tr>
    <tr><th>条件</th><td>クーポン不要。1回の注文につき各商品5袋まで</td></tr>
    <tr><th>通常価格について</th><td>2026年10月1日から販売している価格です</td></tr>
  </tbody>
</table>
<p>状態：開始前（12月26日に始まります）</p>`;

const HTML_EN = `<h2>Year-end sale (December 26, 2026 – January 5, 2027)</h2>
<p>In short: from 00:00 on Saturday, December 26 to 23:59 on Tuesday, January 5
(Eastern Time), selected coffee beans are 20% off the regular price.
No code needed; up to 5 bags of each product per order.</p>
<table>
  <caption>As of December 3, 2026 (Example Coffee Co.)</caption>
  <tbody>
    <tr><th>Dates</th><td>December 26, 2026 00:00 – January 5, 2027 23:59 (Eastern Time)</td></tr>
    <tr><th>Products</th><td>All 12 coffee beans (200 g). Gift sets and subscriptions excluded</td></tr>
    <tr><th>Discount</th><td>20% off the regular price of USD 16.00 = USD 12.80</td></tr>
    <tr><th>Conditions</th><td>No code needed. Up to 5 bags of each product per order</td></tr>
    <tr><th>Regular price</th><td>Sold at this price since October 1, 2026</td></tr>
  </tbody>
</table>
<p>Status: not started yet (starts December 26)</p>`;

const JSONLD_JA = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "コーヒー豆 ブレンドA 200g",
  "sku": "BEAN-A-200",
  "offers": {
    "@type": "Offer",
    "url": "https://example.jp/products/bean-a/",
    "price": 1296,
    "priceCurrency": "JPY",
    "validFrom": "2026-12-26T00:00:00+09:00",
    "priceValidUntil": "2027-01-05T23:59:59+09:00",
    "availability": "https://schema.org/InStock",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "priceType": "https://schema.org/StrikethroughPrice",
      "price": 1620,
      "priceCurrency": "JPY"
    }
  }
}
</script>`;

const JSONLD_EN = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Coffee beans Blend A 200 g",
  "sku": "BEAN-A-200",
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/bean-a/",
    "price": 12.80,
    "priceCurrency": "USD",
    "validFrom": "2026-12-26T00:00:00-05:00",
    "priceValidUntil": "2027-01-05T23:59:59-05:00",
    "availability": "https://schema.org/InStock",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "priceType": "https://schema.org/StrikethroughPrice",
      "price": 16.00,
      "priceCurrency": "USD"
    }
  }
}
</script>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
// 終了日時を過ぎたら、キャンペーンの行を llms.txt に入れない
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $ends = new DateTimeImmutable('2027-01-05 23:59:59', new DateTimeZone('Asia/Tokyo'));
    if (new DateTimeImmutable('now', new DateTimeZone('Asia/Tokyo')) > $ends) {
        return $lines;
    }
    $lines[] = '## 実施中・予定のキャンペーン';
    $lines[] = '';
    $lines[] = '- [年末年始セール（2026-12-26〜2027-01-05、日本時間）](https://example.jp/sale/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
// Leave the campaign out of llms.txt once its end time has passed
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $ends = new DateTimeImmutable('2027-01-05 23:59:59', new DateTimeZone('America/New_York'));
    if (new DateTimeImmutable('now', new DateTimeZone('America/New_York')) > $ends) {
        return $lines;
    }
    $lines[] = '## Current and upcoming offers';
    $lines[] = '';
    $lines[] = '- [Year-end sale (2026-12-26 to 2027-01-05, Eastern Time)](https://example.com/sale/)';
    return $lines;
});`;

export default {
  slug: "campaign-pages-ai-search",
  targetQueries: [
    "campaign page AI search",
    "limited-time offer AI Overviews outdated",
    "expired promotion ChatGPT answer",
    "キャンペーンページ AI検索対策",
    "期間限定 キャンペーン 終了 AI",
    "セール ページ LLMO",
  ],
  related: ["pricing-page-ai-search", "switching-pages-ai-search", "business-hours-holidays-ai-search", "online-shop-ai-search", "llms-txt", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "キャンペーンページのAI検索対策：期間・終了・期間限定の表示 | Nurevo",
      description: "終わったセールや去年のキャンペーンでAIが答えないように。期間の書き方、終わった後の扱い、「期間限定」と二重価格のルール、構造化データ、WordPressの手順と確かめ方。",
      h1: "キャンペーンページのAI検索対策：終わった特典がAIの答えに残らない書き方",
      lead: "「今セールやってる？」「初回割引はまだある？」と聞かれたとき、AIは見つけたページの中から答えます。そのページが去年のキャンペーンや、もう終わった特典のページだと、AIは古い条件で答えることがあります。キャンペーンページは、冒頭の2〜3文で「いつからいつまで（日時とタイムゾーン）、誰に、何が、どれだけ」を答え、終わったら日付と一緒に終了を書くか、案内から外すのが基本です。日本では、期間を過ぎても同じ条件で続けると「期間限定」の表示が有利誤認とされた例があるので、期間は守れる形で書きます。",
      intro: [
        "作成日：2026年12月3日（JST）。景品表示法の考え方と措置命令の例、構造化データの仕様は、本文にリンクした公式のページや報道で確認したものです。この記事は法的な助言ではありません。個別の表示が問題ないかは、専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、キャンペーンについての質問に、AIが自社サイトの正しい事実で答えられる状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "なぜ、終わったキャンペーンがAIの答えに残るのか",
          paragraphs: [
            "AIの検索は、質問のたびにWebを調べて、見つかったページの文章をもとに答えます。キャンペーンのページは、毎年同じような名前で作られ、終わった後も公開されたままのことが多いページです。終わったことがページに書かれていなければ、AIには「実施中」のページと見分けがつきません。",
            `実際に、BrightEdgeの調査（[MediaPost](${SRC.mediapost})の報道）では、2026年6〜8月に米国の小売6社でChatGPTが引用した年末商戦のページのうち、約1割が過去の年のページでした（各社で引用の多いURL上位25件を調べたもの）。日本のお店や会社でも、同じことは起こりえます。`,
          ],
          table: {
            head: ["質問の型", "質問の例", "答えに必要な事実"],
            rows: [
              ["実施中か", "「〇〇（店名）は今セールやってる？」", "期間（開始と終了の日時）と、今の状態"],
              ["いつまで", "「年末セールはいつまで？」", "終了の日時とタイムゾーン"],
              ["対象と条件", "「定期便も対象？」「クーポンはいる？」", "対象・対象外、条件、上限"],
              ["いくら", "「セール中はいくら？」", "通常価格と値引き後の価格（税込）"],
              ["次はいつ", "「次のセールはいつ？」「去年の福袋はいつだった？」", "決まっていれば次回の日程、決まっていなければ「未定」"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月3日に、「キャンペーンページ AI検索」「limited-time offer AI search」「expired promotions AI Overviews」などで上位に出る日本語と英語の記事を12本読みました。英語では、[Locafy](${SRC.locafy})が期間限定のオファーの書き方と終了後の扱いを、[Alhena](${SRC.alhena})が価格の変更がAIの答えに届くまでの遅れの測り方を、[Conductor](${SRC.conductor})・[Salesforce](${SRC.salesforce})・[CMSWire](${SRC.cmswire})・[Digital Applied](${SRC.digitalApplied})が年末商戦とAI検索を扱っています。日本語では、[Uravation](${SRC.uravationPrice})が料金ページの鮮度の管理を、同じく[Uravation](${SRC.uravationRefresh})が古い情報を「更新・統合・閉じる・残す」で分ける判断を、[仁頼](${SRC.jinrai})がECのAI検索対策を、[SUNGROVE](${SRC.sungrove})がキャンペーンでの302リダイレクトを解説しています。`,
            `どの記事も、キャンペーンの「日付」を書くことには触れていますが、終了の日時をタイムゾーン付きで書く具体的な例、終わった後に何をするかの手順、そして日本の「期間限定」と二重価格の決まりを扱った記事はありませんでした。WordPressでの手順もなく、一部には出典や測り方のない数字（[Locafy](${SRC.locafy})の引用率の数字など）もありました。この記事は、架空のお店のページの例、終了後の扱いの表、景品表示法の一次情報と措置命令の例、構造化データ、WordPressの手順、確かめ方で、これらを埋めます。`,
          ],
        },
        {
          heading: "キャンペーンページに書く6つの事実",
          paragraphs: [
            "AIは「12月26日から1月5日まで、対象の商品が20%引きです。クーポンは不要です」のような形で答えます。その文が、ページの冒頭にそのまま書かれているのが理想です。下の6つがそろうと、キャンペーンの質問のほとんどに、自社のページで答えられます。",
          ],
          table: {
            head: ["事実", "書くこと", "よくある失敗"],
            rows: [
              ["① 期間", "開始と終了の日付と時刻、タイムゾーン（日本時間など）、年", "「期間限定」「今だけ」とだけ書き、いつまでかがない。年がない"],
              ["② 対象", "対象の商品・サービス・お客さま（新規のみ、会員のみなど）と対象外", "「一部対象外」とだけ書き、何が対象外かがわからない"],
              ["③ 中身", "値引きの率か額、特典の中身、値引き後の価格（税込）", "「最大〇%オフ」だけで、何がいくらになるかがわからない"],
              ["④ 条件と上限", "クーポンの要否、最低金額、1人・1回あたりの上限、先着の数", "条件がバナー画像の中だけにある"],
              ["⑤ 通常価格との関係", "比べる価格が、いつから売っている価格か", "根拠のない「通常価格」や「定価」と比べている"],
              ["⑥ 状態と時点", "開始前・実施中・終了のどれか、確認した日付", "終わった後も「開催中！」のまま残っている"],
            ],
          },
          after: [
            "時刻とタイムゾーンは、海外からの注文や、海外のサーバーで動くAIの答えで日付がずれるのを防ぎます。「1月5日まで」だけだと、5日の0時までなのか23時59分までなのかがわかりません。",
          ],
        },
        {
          heading: "キャンペーンページの例（HTML）",
          paragraphs: [
            "条件は、バナー画像やPDFではなく、本文のHTMLで書きます。AIのクローラーは画像の中の文字を読まないことがあり、JavaScriptで後から表示するカウントダウンなどの部品は、HTMLを取得しただけでは中身が空のことがあります。下は、架空のコーヒー豆のお店の例です。価格と日付は説明のための例です。",
          ],
          code: HTML_JA,
          after: [
            "ポイントは4つです。見出しに期間を入れること。表の前に結論の2文を置くこと。「状態」の行を作り、始まる前・実施中・終わった後で書き換えること。通常価格がいつから売っている価格かを書くこと。WordPressのブロックエディターなら、「テーブル」ブロックと「段落」ブロックで、そのままHTMLになります。",
          ],
        },
        {
          heading: "「期間限定」と二重価格：日本の景品表示法で気をつけること",
          paragraphs: [
            `「期間限定」と書いたのに、期間が過ぎても同じか、もっと良い条件で続けると、景品表示法の有利誤認（第5条第2号）とされることがあります。2025年3月27日には、パソコンの通販サイトで「決算特別感謝祭　期間限定」と表示して最大1万円分相当の還元をうたったのに、期限の後も同じかそれ以上の還元をしていたとして、措置命令が出ています（[公正取引委員会・消費者庁：株式会社ユニットコムに対する措置命令](${SRC.jftcUnitcom})）。2026年6月11日にも、スマートフォンの買取価格を期間限定で上げるとした表示について、期間の後も同じか有利な価格だったとして措置命令が出ました（[Web担当者Forum](${SRC.geoOrder})）。`,
            "AI検索の対策としても、これは大事な点です。期間を守らないキャンペーンは、ページの「終了」とお店の実際の条件がずれ、AIがどちらを答えても間違いになります。延長するなら、延長した事実と新しい終了日をページに書きます。ただし、延長をくり返すと最初の「期間限定」の表示が問題になりえるので、期間は守れる長さで決めます。",
            `セール価格と「通常価格」を並べる二重価格にも決まりがあります。消費者庁は、同じ商品が「最近相当期間にわたって販売されていた価格」と比べるなら不当表示のおそれはなく、そうでない価格と比べるなら、いつ、どのくらいの期間売っていた価格かを正確に書かないと不当表示のおそれがある、としています。「セール後の価格」のような将来の価格と比べる場合も、十分な根拠がないと不当表示のおそれがあります（[消費者庁：二重価格表示](${SRC.caaDouble})）。`,
          ],
          list: [
            `「最近相当期間」の目安は、セールを始める時点からさかのぼる8週間（売っていた期間が8週間より短いならその期間）です（[消費者庁：事例でわかる景品表示法、2026年3月改訂版](${SRC.caaGuidebook})）。`,
            "その期間の過半でその価格で売っていれば、原則として「最近相当期間にわたって販売されていた価格」と認められます。",
            "その価格で売っていた期間が通算2週間未満のときや、その価格で最後に売った日からセールを始めるまでに2週間以上たっているときは、認められません。",
          ],
          after: [
            `乗り換え特典やプレゼントのような景品の上限は、[乗り換えページのAI検索対策](/guide/switching-pages-ai-search/)にまとめています。海外で売る場合は、その国の決まりを確かめてください。`,
          ],
        },
        {
          heading: "終わった後の扱い：残す・書き換える・外す",
          paragraphs: [
            "キャンペーンが終わったときに何もしないのが、いちばんAIの答えを古くします。毎年くり返すキャンペーンか、1回きりかで、扱いを分けると迷いません。",
          ],
          table: {
            head: ["場合", "おすすめの扱い", "理由"],
            rows: [
              ["毎年くり返す（年末セール、福袋など）", "年号のない同じURL（/sale/year-end/ など）を使い続け、終わったら「2026年の年末セールは1月5日で終了しました。次回は未定です」と書き換える", "毎年のページが並ばず、AIが去年のページを今年のものと取り違えにくい"],
              ["1回きり（周年記念など）", "終了の日付と一緒に「終了しました」と書き、しばらく残した後、非公開にするか、llms.txtから外す", "終わったことを答えられるページを残しつつ、案内からは外せる"],
              ["期間中に条件が変わった（在庫切れ・延長）", "変わった日時と新しい条件を、ページの冒頭に書く", "AIが古い条件のまま答えるのを防ぐ"],
              ["常に続ける割引（初回割引など）", "キャンペーンではなく料金ページに書き、終わる予定がないことと、変えるときの告知の方法を書く", "「期間限定」と書かないので、有利誤認の心配が減る"],
            ],
          },
          after: [
            "終わった後は、サイトの中の他のページ（トップページのバナー、お知らせ、よくある質問、Googleビジネスプロフィールの投稿、SNSの固定の投稿）も同じ日に直します。AIは、キャンペーンのページではなく、そうした別の場所に残った古い文から答えることもあります。",
          ],
        },
        {
          heading: "構造化データ：セールの期間を書く項目がある",
          paragraphs: [
            `Googleは、AI OverviewsやAI Modeに出るために、新しいファイルや特別なschema.orgの構造化データは必要ないとしています（[Google：AI 機能とウェブサイト](${SRC.googleAiJa})、2025年12月10日更新）。キャンペーンで大切なのは本文の文章と表で、構造化データは補助です。`,
            `ただ、ネットショップの商品ページには、セールの期間を書く項目があります。Googleの販売者リスティングの構造化データでは、セールの開始を validFrom、終わりを validThrough か priceValidUntil（どちらか一方）で書き、元の価格は priceType が StrikethroughPrice の価格として別に書きます（[Google：販売者リスティング（Product、Offer）の構造化データ](${SRC.merchantListingJa})、[Search Engine Landの解説](${SRC.sel})）。対象は、その商品を買えるページだけです。Merchant Centerの商品データでも、セール価格には期間（sale_price_effective_date）を付けるよう案内されていて、付けないとセール価格はすぐに使われます（[Merchant Center ヘルプ：セール価格](${SRC.mcSale})）。`,
          ],
          code: JSONLD_JA,
          after: [
            "日時はタイムゾーン付きで書きます（日本時間なら +09:00）。取り消し線の価格（この例では1,620円）は、上の二重価格の決まりに合う「最近相当期間にわたって販売されていた価格」にします。WooCommerceなどのカートを使っているなら、構造化データはカートが出すので、自分で書き足さず、カートの設定でセールの期間を入れます。",
          ],
        },
        {
          heading: "WordPressでキャンペーンページを作る手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。WooCommerceの商品（Product・Offer）はWooCommerceに任せ、重ねて出しません。Nurevo AEOの出力はすべてサーバー側で作られるので、JavaScriptを実行しないクローラーにも見えます。`,
            "毎年くり返すキャンペーンは、年号のないURLの固定ページ（/sale/year-end/ など）で作ります。見出しに期間（年・月日）を入れます。",
            "冒頭に結論の2〜3文を書き、その下に「テーブル」ブロックで期間・対象・値引き・条件・通常価格を書きます。表の見出しに時点を書き、「状態」の行を作ります。",
            "WooCommerceの商品は、商品の編集画面でセール価格の「スケジュール」に開始日と終了日を入れます。ページの文章の期間と同じにします。",
            "サイドバーの「Nurevo AEO」パネルで、そのページだけのよくある質問（「いつまで？」「クーポンはいる？」「定期便は対象？」）を入力し、Nurevo FAQブロックを「このページの質問」にして置きます（ショートコードなら [nurevo_faq source=\"post\"]）。",
            "/llms.txtでキャンペーンを目立たせたいときは、下のコードで、終了の日時までだけ「実施中・予定のキャンペーン」の行を足します。Nurevo AEOの/llms.txtは、投稿や設定を保存したときに作り直される仕組みなので、終了の日時を過ぎたら、ページを1回保存して作り直してください。",
            "終わったら、ページの「状態」を「終了」に書き換えて保存します。1回きりのキャンペーンは、しばらく後に非公開にするか、ページの設定で「llms.txtから外す」を選びます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。ふだんの料金の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、年末年始の休業の書き方は[営業時間・休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "公開前と終了日のチェックリスト",
          list: [
            "冒頭の2〜3文で、期間・対象・中身を答えている。",
            "開始と終了に、年・日付・時刻・タイムゾーンがある。",
            "対象外と、クーポンの要否・上限・先着の数を本文に書いている（画像の中だけにしていない）。",
            "比べる「通常価格」は、セール開始前の8週間の過半で売っていた価格か、売っていた時期と期間を書いている。",
            "期間を守れる長さで決めていて、延長するなら新しい終了日を書く手順を決めている。",
            "商品ページの構造化データやカートのセール期間が、ページの文章と同じ日時になっている。",
            "そのページだけのよくある質問を置いている。",
            "終了日に、ページの「状態」、トップのバナー、お知らせ、Googleビジネスプロフィールの投稿を直す担当と時刻を決めている。",
            "終了日の後に、ページを保存してllms.txtを作り直す。",
            "終わった後のAIの答えを、日付を入れた質問で確かめる予定を入れている。",
          ],
        },
        {
          heading: "AIの答えで確かめる",
          paragraphs: [
            "キャンペーンを始めた日と、終わった翌日に、AIに質問します。「（自社名）は今セールをやってる？いつまで？」のような名前を入れた質問と、「（地域）のコーヒー豆のお店で、年末にセールをしているところは？」のような名前を入れない質問の両方です。終わった翌日の質問で「実施中」と答えられたら、出典に挙がったページ（自社の古いページ、お知らせ、他のサイトなど）を探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社やお店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "終わったキャンペーンのページは削除したほうがいいですか？", a: "毎年くり返すキャンペーンなら、年号のない同じURLを残し、「〇年の分は〇月〇日で終了しました」と書き換えるのがおすすめです。1回きりなら、終了を書いてしばらく残した後、非公開にするか、llms.txtから外します。何もしないで残すのがいちばんよくありません。" },
        { q: "「期間限定」と書いたキャンペーンを延長してもいいですか？", a: "延長した事実と新しい終了日をページに書けば、AIにも正しく伝わります。ただ、期間の後も同じか有利な条件で続けたことが有利誤認とされた措置命令の例があるので、延長をくり返さず、期間は守れる長さで決めてください。迷うときは専門家に確認してください。" },
        { q: "セール価格と並べる「通常価格」は、どの価格でもいいですか？", a: "いいえ。消費者庁の考え方では、セールを始める前の8週間の過半で売っていた価格なら原則として問題になりにくく、通算2週間未満しか売っていない価格や、最後に売ってから2週間以上たった価格は認められません。そうでない価格なら、いつ、どのくらいの期間売っていたかを書きます。" },
        { q: "キャンペーンのための構造化データはありますか？", a: "AIのための特別な型は必要ありません。ネットショップの商品ページなら、Googleの販売者リスティングで、セールの開始を validFrom、終わりを validThrough か priceValidUntil で書けます。カートを使っているなら、カートの設定でセールの期間を入れます。" },
        { q: "バナー画像に条件を書けば十分ですか？", a: "十分ではありません。AIのクローラーは画像の中の文字を読まないことがあります。期間・対象・条件・上限は、本文のHTMLの文章か表で書いてください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定（llms.txtから外す、そのページだけのFAQ）、AIクローラ設定、AEOスコア、月1回の無料のAIチェックは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "キャンペーンページを作れば、AIの答えに必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、キャンペーンの期間と条件を自社サイトに正しく書き、終わったら直し、AIの答えが合っているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOでキャンペーンページのFAQやllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleとMerchant CenterはGoogle LLCの商標です。WordPressはWordPress Foundation、WooCommerceはAutomatticの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、BrightEdge、MediaPost、Locafy、Conductor、Salesforce、CMSWire、Digital Applied、Alhena、AirOps、Uravation、仁頼、SUNGROVEは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "Campaign & Sale Pages for AI Search: Dates, Endings, Rules | Nurevo",
      description: "Keep AI from quoting last year's sale or an ended offer: campaign dates, what to do when it ends, limited-time and double-pricing rules, sale schema and WordPress steps.",
      h1: "Campaign and sale pages for AI search: keep ended offers out of AI answers",
      lead: "When someone asks an AI assistant \"is there a sale on right now?\" or \"is the first-order discount still available?\", it answers from whatever pages it finds. If that page is last year's campaign or an offer that has already ended, the assistant may answer with old terms. A good campaign page answers in its first two or three sentences when the offer starts and ends (date, time and time zone), who it is for, what it gives and how much; when it ends, the page says so with the date, or it is taken out of what you point AI to. In Japan, regulators have treated \"limited-time\" claims as misleading when the same terms continued after the deadline, so set a period you can actually keep.",
      intro: [
        "Written December 3, 2026 (JST). The Japanese rules, enforcement examples and structured data specs were checked on the official pages and reports linked in the text. This guide is not legal advice; check individual claims with a professional and with the rules of each country where you sell.",
        "AI answers vary by day and by how the question is asked. The steps here help AI answer questions about your offers with correct facts from your own site; they do not guarantee that AI will mention you or rank you higher.",
      ],
      sections: [
        {
          heading: "Why ended campaigns stay in AI answers",
          paragraphs: [
            "AI search looks up the web for each question and answers from the text of the pages it finds. Campaign pages are created every year under similar names and often stay online after the offer ends. If a page does not say it has ended, an AI system has no way to tell it apart from a live offer.",
            `This happens in practice. In a BrightEdge study reported by [MediaPost](${SRC.mediapost}), about one in ten holiday pages that ChatGPT cited for six US retailers between June and August 2026 were from a past year (the study looked at each retailer's top 25 cited URLs). Small shops and local businesses can run into the same problem.`,
          ],
          table: {
            head: ["Question type", "Example", "Facts the answer needs"],
            rows: [
              ["Is it on?", "\"Is (shop name) having a sale right now?\"", "Start and end date/time, and the current status"],
              ["Until when?", "\"When does the year-end sale end?\"", "End date, time and time zone"],
              ["Who and what", "\"Are subscriptions included?\" \"Do I need a code?\"", "What is included and excluded, conditions, limits"],
              ["How much", "\"How much is it during the sale?\"", "Regular price and sale price (incl. tax where relevant)"],
              ["What's next", "\"When is the next sale?\" \"When was last year's?\"", "Next dates if decided; otherwise \"not decided yet\""],
            ],
            caption: "The examples illustrate this guide; they are not a measurement of how often people ask them.",
          },
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 3, 2026 we read twelve top-ranking Japanese and English articles for queries such as "limited-time offer AI search", "expired promotions AI Overviews" and "キャンペーンページ AI検索". In English, [Locafy](${SRC.locafy}) covers how to structure temporary offers and what to do after they end, [Alhena](${SRC.alhena}) explains how to measure the lag before a price change reaches AI answers, and [Conductor](${SRC.conductor}), [Salesforce](${SRC.salesforce}), [CMSWire](${SRC.cmswire}) and [Digital Applied](${SRC.digitalApplied}) cover holiday shopping in AI search. In Japanese, [Uravation](${SRC.uravationPrice}) covers keeping price pages fresh, a second [Uravation](${SRC.uravationRefresh}) piece sorts stale pages into update, merge, close or keep, [Jinrai](${SRC.jinrai}) covers AI search for online shops and [SUNGROVE](${SRC.sungrove}) explains 302 redirects for campaigns.`,
            `Most of them say to put dates on offers, but none shows a concrete page with the end time and time zone, gives a step-by-step routine for the day an offer ends, or covers Japan's rules on "limited-time" claims and double pricing. None has WordPress steps, and some quote figures without a source or method (for example Locafy's citation-rate figure). This guide fills those gaps with an example page, a table for what to do after an offer ends, primary sources on the rules and enforcement, structured data, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "Six facts every campaign page needs",
          paragraphs: [
            "AI assistants answer in sentences like \"From December 26 to January 5, selected products are 20% off; no code is needed.\" Ideally that sentence is already at the top of your page. With the six facts below, your own page can answer almost every question about the offer.",
          ],
          table: {
            head: ["Fact", "What to write", "Common mistake"],
            rows: [
              ["1. Dates", "Start and end date and time, time zone, and the year", "Only \"limited time\" or \"today only\"; no year"],
              ["2. Who and what", "Products, services or customers included (new customers only, members only) and what is excluded", "\"Some exclusions apply\" with no list"],
              ["3. The offer", "Percentage or amount off, what the gift is, the sale price", "Only \"up to X% off\", so nobody knows what costs what"],
              ["4. Conditions and limits", "Whether a code is needed, minimum spend, limits per person or order, first-come quantities", "Conditions only inside a banner image"],
              ["5. Regular price", "Since when the comparison price has actually been charged", "Comparing with an unsupported \"regular\" or \"list\" price"],
              ["6. Status and date", "Not started, running or ended, and the date you last checked", "\"On now!\" still showing after the end"],
            ],
          },
          after: [
            "The time and time zone stop dates from shifting for customers abroad or for AI systems running on servers in other time zones. \"Until January 5\" alone does not say whether that means midnight at the start of the 5th or 23:59 at the end of it.",
          ],
        },
        {
          heading: "Example campaign page (HTML)",
          paragraphs: [
            "Write the terms in the page's HTML, not in a banner image or a PDF. AI crawlers may not read text inside images, and countdown widgets that JavaScript fills in later can be empty when only the HTML is fetched. Below is a fictional coffee shop; prices and dates are illustrative.",
          ],
          code: HTML_EN,
          after: [
            "Four things matter here: the dates are in the heading; two sentences with the answer come before the table; a \"Status\" line is updated before, during and after the offer; and the page says since when the regular price has been charged. In the WordPress block editor, the Table and Paragraph blocks produce this HTML as is.",
          ],
        },
        {
          heading: "\"Limited time\" and double pricing: Japan's rules as a worked example",
          paragraphs: [
            `Under Japan's Act against Unjustifiable Premiums and Misleading Representations, saying \"limited time\" and then continuing the same or better terms after the deadline can be treated as a misleading representation about price or terms (Article 5(ii)). On March 27, 2025, an order was issued against a PC retailer whose website advertised a \"limited-time\" fiscal-year-end campaign worth up to JPY 10,000 in rewards, but gave the same or greater rewards after the deadline ([Japan Fair Trade Commission and Consumer Affairs Agency, Japanese](${SRC.jftcUnitcom})). On June 11, 2026, another order concerned a smartphone buyback \"price-up\" campaign with a stated period, after which buyback prices were the same or better ([Web Tantousha Forum, Japanese](${SRC.geoOrder})).`,
            "This matters for AI search too. When a campaign does not keep its own deadline, the page's \"ended\" and the shop's real terms disagree, and whichever one an AI repeats is wrong. If you extend an offer, state the extension and the new end date on the page. Repeated extensions can make the original \"limited-time\" claim a problem, so choose a period you can keep.",
            `Comparing a sale price with a \"regular price\" has rules as well. Japan's Consumer Affairs Agency says comparing with the price at which the same product was sold \"over a recent substantial period\" is not a risk; comparing with any other price is a risk unless you state accurately when and for how long that price applied. Comparing with a future price (\"price after the sale\") is also a risk without sufficient grounds ([Consumer Affairs Agency: double pricing, Japanese](${SRC.caaDouble})).`,
          ],
          list: [
            `The \"recent period\" is the eight weeks before the sale starts (or the whole selling period if shorter than eight weeks) ([Consumer Affairs Agency guidebook, March 2026 revision, Japanese](${SRC.caaGuidebook})).`,
            "If the price applied for more than half of that period, it generally counts as the price sold over a recent substantial period.",
            "It does not count if it applied for less than two weeks in total, or if two weeks or more passed between the last day at that price and the start of the sale.",
          ],
          after: [
            `Caps on gifts and premiums (such as switching incentives) are covered in [switching pages for AI search](/guide/switching-pages-ai-search/). Other countries have their own rules on reference prices and sale claims, so check those where you sell.`,
          ],
        },
        {
          heading: "After the offer ends: keep, rewrite or remove",
          paragraphs: [
            "Doing nothing when an offer ends is what keeps AI answers out of date. Decide by whether the campaign repeats every year or runs once.",
          ],
          table: {
            head: ["Situation", "Recommended handling", "Why"],
            rows: [
              ["Repeats every year (year-end sale, lucky bags)", "Keep one URL without a year (such as /sale/year-end/); when it ends, rewrite it to \"The 2026 year-end sale ended on January 5. Next dates not decided yet\"", "No pile of yearly pages, so AI is less likely to mistake last year's page for this year's"],
              ["Runs once (an anniversary)", "Write \"ended\" with the date, keep it for a while, then unpublish it or leave it out of llms.txt", "A page can still answer \"did it end?\" while no longer being promoted"],
              ["Terms changed mid-campaign (sold out, extended)", "Put the time of the change and the new terms at the top of the page", "Stops AI repeating the old terms"],
              ["Ongoing discount (first-order discount)", "Put it on the pricing page, not a campaign page, with no end date and how you will announce changes", "No \"limited-time\" claim to keep"],
            ],
          },
          after: [
            "On the same day, fix the other places that mention the offer: home page banners, news posts, FAQs, Google Business Profile posts and pinned social posts. AI can answer from an old sentence left in one of those, not from the campaign page.",
          ],
        },
        {
          heading: "Structured data: there are fields for sale dates",
          paragraphs: [
            `Google says that appearing in AI Overviews and AI Mode requires no new files or special schema.org structured data ([Google: AI features and your website](${SRC.googleAi}), updated December 10, 2025). For campaigns, the page text and tables matter most; structured data supports them.`,
            `Product pages in online shops do have fields for sale dates. In Google's merchant listing structured data, the sale start goes in validFrom and the end in either validThrough or priceValidUntil (not both), and the original price goes in a separate price specification with priceType StrikethroughPrice ([Google: merchant listing (Product, Offer) structured data](${SRC.merchantListing}); [Search Engine Land](${SRC.sel})). Only pages where a shopper can buy the product are eligible. Merchant Center also recommends a date range (sale_price_effective_date) for sale prices; without it, the sale price is used immediately ([Merchant Center Help: sale price](${SRC.mcSale})).`,
          ],
          code: JSONLD_EN,
          after: [
            "Write dates with a time zone offset. The strikethrough price (USD 16.00 here) should be a price you really charged before the sale. If you use a cart such as WooCommerce, it outputs the product structured data, so set the sale dates in the cart rather than adding markup by hand.",
          ],
        },
        {
          heading: "WordPress steps for a campaign page",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (0.9.1 and later) keep working, with no duplicate structured data. WooCommerce's Product and Offer are left to WooCommerce. All Nurevo AEO output is rendered on the server, so crawlers that run no JavaScript see it.`,
            "Build a repeating campaign as a page with a URL that has no year (such as /sale/year-end/). Put the dates, with the year, in the heading.",
            "Write two or three sentences with the answer at the top, then a Table block with dates, what is included, the discount, conditions and the regular price. Put the as-of date in the table caption and add a \"Status\" line.",
            "For WooCommerce products, set the start and end dates under the sale price \"Schedule\" on the product edit screen. Use the same dates as the page text.",
            "In the Nurevo AEO panel in the sidebar, enter questions for that page only (\"until when?\", \"do I need a code?\", \"are subscriptions included?\") and place the Nurevo FAQ block set to \"This page's own questions\" (or the [nurevo_faq source=\"post\"] shortcode).",
            "To highlight the campaign in /llms.txt, the code below adds a \"Current and upcoming offers\" line only until the end time. Nurevo AEO rebuilds /llms.txt when posts or settings are saved, so after the end time, save the page once to rebuild it.",
            "When it ends, change the page's status line to \"ended\" and save. For a one-off campaign, unpublish it after a while or choose \"leave out of llms.txt\" in the page settings.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter a URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access. For standing prices see [pricing pages for AI search](/guide/pricing-page-ai-search/), and for holiday closures see [business hours and holidays for AI search](/guide/business-hours-holidays-ai-search/).",
          ],
        },
        {
          heading: "Checklist before launch and on the end date",
          list: [
            "The first two or three sentences give the dates, who it is for and what it offers.",
            "Start and end have a year, date, time and time zone.",
            "Exclusions, code requirements, limits and first-come quantities are in the page text, not only in an image.",
            "The comparison \"regular price\" was charged for more than half of the eight weeks before the sale (in Japan), or you state when and for how long it applied.",
            "The period is one you can keep, and you know how you would publish a new end date if you extend.",
            "Product structured data and cart sale dates match the page text.",
            "The page has its own FAQ.",
            "Someone is assigned, with a time, to update the status line, home page banner, news posts and Google Business Profile posts on the end date.",
            "After the end time, the page is saved again so llms.txt is rebuilt.",
            "A check of AI answers with dated questions is scheduled for after the end.",
          ],
        },
        {
          heading: "Check the answers AI gives",
          paragraphs: [
            "Ask AI assistants on the day the offer starts and on the day after it ends. Ask with your name (\"Is (your shop) running a sale now? Until when?\") and without it (\"Which coffee bean shops in (area) have a year-end sale?\"). If an answer the day after the end still says the offer is running, find the page cited as the source (an old page of yours, a news post, another site) and fix it.",
            "AI answers change from one run to the next, so repeat the same questions over time. Nurevo AEO's Free and Standard plans ask Perplexity three questions built from your business type and area (never your name) once a month and record whether your name or site appears. The Pro plan (from USD 99 a month) adds beta AI visibility measurement with competitor comparison and trends (currently measured on Perplexity). Both look at samples of answers, not at every answer. For the full method see [measuring AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Should I delete a campaign page after it ends?", a: "For a campaign that repeats every year, keep one URL without a year and rewrite it to say this year's offer ended on a given date. For a one-off, state that it ended, keep it for a while, then unpublish it or leave it out of llms.txt. Leaving it unchanged is the worst option." },
        { q: "Can I extend a \"limited-time\" offer?", a: "If you state the extension and the new end date on the page, AI can pass on the correct terms. But in Japan, orders have been issued where the same or better terms continued after the stated period, so avoid repeated extensions and choose a period you can keep. Check with a professional when in doubt." },
        { q: "Can any price be shown as the \"regular price\"?", a: "No. Under Japan's Consumer Affairs Agency guidance, a price charged for more than half of the eight weeks before the sale is generally fine, but a price charged for under two weeks in total, or last charged two weeks or more before the sale, does not count. Otherwise, state when and for how long it applied. Other countries have their own rules." },
        { q: "Is there structured data for campaigns?", a: "No special type is needed for AI. On product pages, Google's merchant listing markup lets you give the sale start in validFrom and the end in validThrough or priceValidUntil. If you use a cart, set the sale dates in the cart." },
        { q: "Is it enough to put the terms in a banner image?", a: "No. AI crawlers may not read text inside images. Put the dates, who it is for, conditions and limits in the page's HTML text or a table." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQ, llms.txt, per-page settings (leave out of llms.txt, a page's own FAQ), AI crawler settings, the AEO score and the monthly free AI check are all in the free plan. Paid plans add the always-current rule set (Standard, USD 20 a month) and beta AI visibility measurement (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will a campaign page guarantee that AI mentions us?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is state the dates and terms correctly on your own site, update them when the offer ends and keep checking that AI answers match." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check (no sign-up) shows your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up the campaign page's FAQ and llms.txt for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Merchant Center of Google LLC. WordPress is a trademark of the WordPress Foundation and WooCommerce of Automattic. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, BrightEdge, MediaPost, Locafy, Conductor, Salesforce, CMSWire, Digital Applied, Alhena, AirOps, Uravation, Jinrai and SUNGROVE are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This guide is not legal advice.",
    },
  },
};
