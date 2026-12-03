// Content page (all industries): AI search (AEO) for service-area pages
// (対応エリアのページ・市区町村ごとの地域ページ). Angle: a business that goes to
// the customer (出張・訪問・配達・工事) from one base, and the question "should I
// make a page for every city?". Contrasts pages that only swap the place name
// with pages that carry facts true only of that area, gives a rule for when an
// area deserves its own page, a one-page area table, the Google Business
// Profile service-area rules, structured data (areaServed) and WordPress steps.
// Separate from multi-location-business-ai-search (several real branches),
// florist-flower-shop-ai-search (delivery areas for one trade),
// agency-ai-search-manipulation-risks (what an agency should decline),
// fix-business-listings-ai-search and access-directions-parking-ai-search
// (linked, not repeated).
//
// Written 2026-12-03 20時 (JST).
//
// Nurevo facts (plugin 0.9.2 source, experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary): the address is published only when the address field is
// filled (!empty($settings['business_address'])); there is no areaServed
// field, so areaServed is added with the webmcp_canary_business_node filter
// (filter listed in scripts/test-wordpress-aeo-admin.php); Services up to 20
// (Service + Offer, also listed in llms.txt); per-page FAQ via the Nurevo FAQ
// block set to this page's own questions or [nurevo_faq source="post"],
// published as FAQPage on that page only; per-page "このページをllms.txtに載せ
// ない"; webmcp_canary_llms_txt_lines filter. Free monthly AI check: three
// questions to Perplexity built from business type and area (one area in the
// settings), never the name. Pro measurement (beta) on Perplexity. 0.9.1+
// coexists with SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0,
// Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-03):
// - Google spam policies (last updated 2026-11-23): doorway abuse = "sites or
//   pages are created to rank for specific, similar search queries"; examples
//   include "multiple domain names or pages targeted at specific regions or
//   cities that funnel users to one page" and "substantially similar pages
//   that are closer to search results than a clearly defined, browseable
//   hierarchy"; keyword stuffing example "Blocks of text that list cities and
//   regions that a web page is trying to rank for"; scaled content abuse
//   includes using generative AI to generate many pages without adding value.
// - Google Search Central blog, "An update on doorway pages" (2015-03-16):
//   questions incl. whether pages exist as an "island", whether they duplicate
//   aggregations such as locations (paraphrased in the article).
// - Google Business Profile help 9157481: up to 20 service areas; overall
//   area not more than about 2 hours of driving time from the base; no radius;
//   if customers are not served at the address, remove the address; a
//   service-area business has one profile for the whole area; hybrid
//   businesses can show an address and a service area.
// - Google "AI features and your website" could not be fetched in this run;
//   the points used (no special markup, structured data should match visible
//   text) are from the version updated 2025-12-10, read for earlier articles.
// - Backlinko, Chris Shirlow, "How to Build Location Pages..." (2026-04-26):
//   author's test of 30 "best [service] in [city]" queries, 725 citations;
//   Perplexity 73% business websites; Google AI Mode Yelp 32%, Reddit 30%;
//   ChatGPT 22% third-party roundups. No dates or raw data published.
// Top articles read 2026-12-03: SEJ Loren Baker (2026-09-21), BrightLocal
// Melissa Popp (2025-03-27, upd 2025-10), Search Engine Land guide (undated),
// Sterling Sky (2024-05-17, mod 2025-01-12), Backlinko (above), Search Engine
// Land location pages after October spam update (2022, inferred), seo-day.de
// (2026-06-02, noindex); Web担当者Forum 住太陽 (2024-12-12, 2025-03-13), GMO
// koukoku.jp ローカルAIO (2026-08-07, upd 11-27), Uravation 家電修理 (2026-10-25),
// AIOSEO ローカルSEOチェックリスト (2026-10-14), StockSun 引越し (undated),
// Web担 用語集 ドアウェイページ.
// Not stated (not verified): how often each AI service cites area pages, any
// ranking effect of area pages, Japanese municipal subsidy amounts.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  spamJa: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja",
  spamEn: "https://developers.google.com/search/docs/essentials/spam-policies",
  doorway2015: "https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages",
  gbpAreaJa: "https://support.google.com/business/answer/9157481?hl=ja",
  gbpAreaEn: "https://support.google.com/business/answer/9157481?hl=en",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  backlinko: "https://backlinko.com/location-pages",
  sej: "https://www.searchenginejournal.com/how-to-build-local-pages-ai-systems-can-find-and-trust/588097/",
  brightlocal: "https://www.brightlocal.com/learn/service-area-pages/",
  webtan: "https://webtan.impress.co.jp/e/2024/12/12/48293",
  areaServed: "https://schema.org/areaServed",
};

const HTML_JA = `<!-- △△町のページ（例）。数字と内容は書き方の例です。 -->
<h1>△△町の給湯器の交換・修理｜例設備サービス</h1>
<p>△△町へは、◯◯市の事務所から車で約30分です。出張費は1,100円（税込）、
訪問はお申し込みの翌日以降です。△△町の北部（□□地区）は対象外です。</p>

<h2>△△町での受付の条件</h2>
<table>
  <tr><th>出張費</th><td>1,100円（税込）。工事をご依頼の場合も同じ</td></tr>
  <tr><th>訪問の目安</th><td>お申し込みの翌日以降（当日の訪問は◯◯市内のみ）</td></tr>
  <tr><th>受付</th><td>月〜土 9:00〜18:00（日曜・祝日は休み）</td></tr>
  <tr><th>対象外</th><td>□□地区（ご相談ください。提携先をご案内します）</td></tr>
</table>

<h2>△△町で多いご相談</h2>
<p>当社が2026年に△△町で受けたご相談◯件のうち、◯件は設置から
15年以上たった給湯器の交換でした。（実際の件数を書きます）</p>

<h2>△△町での工事の例</h2>
<p><a href="/works/2026-10-sankaku/">2026年10月：△△町の戸建て、エコキュートへの交換</a></p>

<h2>△△町の補助金</h2>
<p>省エネ型の給湯器の補助金は、町のページ（リンク）で年度と締切をご確認ください。
当社は申請の書類の準備をお手伝いします（申請するのはお客様です）。</p>`;

const HTML_EN = `<!-- Example page for Riverside. Figures are placeholders. -->
<h1>Water heater replacement and repair in Riverside | Example Plumbing</h1>
<p>Riverside is about 30 minutes by car from our Example City base. The trip
fee is $25 and visits are booked from the next business day. North Riverside
(Hill District) is outside our area.</p>

<h2>How we work in Riverside</h2>
<table>
  <tr><th>Trip fee</th><td>$25, also charged when you book the job</td></tr>
  <tr><th>Visits</th><td>Next business day or later (same day in Example City only)</td></tr>
  <tr><th>Hours</th><td>Mon-Sat 9:00-18:00 (closed Sundays and holidays)</td></tr>
  <tr><th>Not covered</th><td>Hill District (call us and we will refer a partner)</td></tr>
</table>

<h2>What we see most in Riverside</h2>
<p>Of the [number] Riverside calls we took in 2026, [number] were for
water heaters more than 15 years old. (Use your real counts.)</p>

<h2>Recent Riverside jobs</h2>
<p><a href="/work/2026-10-riverside/">October 2026: heat pump water heater, detached house</a></p>

<h2>Local rebates</h2>
<p>Check the city's rebate page (link) for this year's amounts and deadlines.
We help prepare the paperwork; the homeowner applies.</p>`;

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例設備サービス（例）",
      "description": "◯◯市を拠点に、給湯器とエアコンの交換・修理でお客様のお宅に伺います。◯◯市内は出張費無料、△△町・☆☆市は出張費1,100円です。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市"
      },
      "areaServed": [
        { "@type": "City", "name": "◯◯市" },
        { "@type": "City", "name": "△△町" },
        { "@type": "City", "name": "☆☆市" }
      ]
    },
    {
      "@type": "Service",
      "name": "給湯器の交換（△△町）",
      "serviceType": "給湯器の交換",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": { "@type": "City", "name": "△△町" },
      "url": "https://example.jp/area/sankaku-cho/",
      "offers": {
        "@type": "Offer",
        "price": "1100",
        "priceCurrency": "JPY",
        "description": "出張費1,100円（税込）。訪問はお申し込みの翌日以降。□□地区は対象外。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Plumbing",
      "description": "Water heater and HVAC repair and replacement at your home, based in Example City. No trip fee in Example City; $25 in Riverside and North Town.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City"
      },
      "areaServed": [
        { "@type": "City", "name": "Example City" },
        { "@type": "City", "name": "Riverside" },
        { "@type": "City", "name": "North Town" }
      ]
    },
    {
      "@type": "Service",
      "name": "Water heater replacement (Riverside)",
      "serviceType": "Water heater replacement",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": { "@type": "City", "name": "Riverside" },
      "url": "https://example.com/areas/riverside/",
      "offers": {
        "@type": "Offer",
        "price": "25",
        "priceCurrency": "USD",
        "description": "$25 trip fee. Visits from the next business day. Hill District not covered."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、子テーマ・コードスニペットのプラグインに追加します。
// 1) 事業者の情報に対応エリア（areaServed）を足します。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => '◯◯市'),
        array('@type' => 'City', 'name' => '△△町'),
        array('@type' => 'City', 'name' => '☆☆市'),
    );
    return $node;
}, 10, 2);

// 2) 地域のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 対応エリア';
    $lines[] = '';
    $lines[] = '- [対応エリアの一覧（出張費・訪問の目安）](https://example.jp/area/)';
    $lines[] = '- [△△町（出張費・対象外の地区・工事の例）](https://example.jp/area/sankaku-cho/)';
    return $lines;
});`;

const PHP_EN = `// Add to your child theme's functions.php or a code-snippets plugin.
// 1) Add your service area (areaServed) to the business node.
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => 'Example City'),
        array('@type' => 'City', 'name' => 'Riverside'),
        array('@type' => 'City', 'name' => 'North Town'),
    );
    return $node;
}, 10, 2);

// 2) List your area pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Service area';
    $lines[] = '';
    $lines[] = '- [All areas we cover (trip fees, visit times)](https://example.com/areas/)';
    $lines[] = '- [Riverside (trip fee, areas not covered, recent jobs)](https://example.com/areas/riverside/)';
    return $lines;
});`;

export default {
  slug: "service-area-pages-ai-search",
  targetQueries: [
    "地域ページ AI検索対策",
    "対応エリア ページ 作り方 LLMO",
    "市区町村ごとのページ 量産 ドアウェイ",
    "service area pages AI search",
    "city pages doorway pages local SEO",
    "location pages ChatGPT citations",
  ],
  related: ["multi-location-business-ai-search", "fix-business-listings-ai-search", "agency-ai-search-manipulation-risks", "emergency-home-repair-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "対応エリアのページのAI検索対策：地名だけ替えたページとの違い | Nurevo",
      description: "出張・訪問・配達の事業者が市区町村ごとのページを作るべきかの判断基準と、AIが答えに使える対応エリアのページの書き方。Googleのスパムポリシー、ビジネスプロフィールのサービス提供地域、areaServed、WordPressの手順。",
      h1: "対応エリアのページのAI検索対策：地名だけ替えたページと、その地域の事実があるページの違い",
      lead: "出張・訪問・配達で仕事をする事業者がAI検索で「◯◯市で来てくれる△△は？」に正しく答えてもらうには、市区町村ごとのページを数多く作るより、まず「どこまで行くか・出張費・いつ来られるか・行かない地域」を1ページの表に文字で書くことが大切です。地域ごとのページは、その地域でだけ条件が違う、その地域での実績がある、その地域特有の事情がある、のどれかを書けるときに作ります。地名だけを入れ替えた同じ文章のページは、Googleがスパムポリシーで挙げる「誘導ページ」に当たるおそれがあり、AIにとっても新しい事実がありません。",
      intro: [
        "作成日：2026年12月3日（JST）。Googleのページと、本文で取り上げた上位記事は、リンク先で2026年12月3日に確認しました（Googleの「AI 機能とウェブサイト」は2025年12月10日更新の版で確認した内容です）。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが対応エリアの事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
        "店舗が複数ある場合は[多店舗・チェーンのAI検索対策](/guide/multi-location-business-ai-search)を、この記事は1つの拠点からお客様のところへ行く事業者（水回り・電気・リフォーム・清掃・出張買取・訪問サービス・配達など）を対象にしています。",
      ],
      sections: [
        {
          heading: "AIは地域について何を聞かれるか",
          paragraphs: [
            "お客様のところへ行く仕事では、AIへの質問の多くに地名が入ります。そして、名前が出るかどうかだけでなく、出たあとの答えが合っているかが大事です。「対応しています」とAIが答えたのに、実際には行けない地域だった、ということが起こりうるからです。質問の型ごとに、AIが答えるのに必要な事実を整理します。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["来てくれるか", "「△△町で給湯器を交換してくれる業者は？」", "対応する市区町村の一覧、対象外の地区"],
              ["費用", "「△△町まで来てもらうと出張費はかかる？」", "地域ごとの出張費、工事を頼んだ場合の扱い"],
              ["いつ来られるか", "「◯◯市で今日来られる水道屋は？」", "地域ごとの訪問の目安（当日・翌日以降）、受付時間"],
              ["実績", "「△△町で施工したことがある会社は？」", "その地域での工事の例（日付つき）、件数（実数）"],
              ["地域の事情", "「△△町の補助金に対応している？」", "地域特有の制度や建物の事情、自治体のページへのリンク"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            "上の表の右の列は、地名を替えても同じ文章になるものと、地域ごとに違うものに分かれます。対応エリアのページで書くべきなのは後者です。",
          ],
        },
        {
          heading: "地名だけ替えたページと、その地域の事実があるページの違い",
          paragraphs: [
            "「◯◯市の給湯器交換なら当社へ」という同じ文章を、地名だけ替えて何十ページも作るやり方は、以前からよく見られます。AI検索の時代にこれがなぜ役に立たないかを、ページの中身で比べます。",
          ],
          table: {
            head: ["項目", "地名だけ替えたページ", "その地域の事実があるページ"],
            rows: [
              ["本文", "地名以外は他のページと同じ", "出張費・訪問の目安・対象外の地区がその地域の数字で書かれている"],
              ["実績", "「地域密着」「多数の実績」などの言葉だけ", "その地域での工事の例が日付とともにあり、件数は実数"],
              ["地域の事情", "なし", "建物の年代、自治体の制度、道路や駐車の事情など、その地域で実際に起きていること"],
              ["行けない場合", "書かれていない", "対象外の地区と、その場合の案内が書かれている"],
              ["AIにとって", "新しい事実がなく、どの地域でも同じ答えになる", "「△△町は出張費1,100円、翌日以降」のように答えの材料になる"],
              ["Google検索で", "誘導ページ・大量生成のコンテンツに当たるおそれ", "地域の人の役に立つページとして扱える"],
            ],
          },
          after: [
            "上位の記事でも、地名を入れ替えたページを大量に作る方法を紹介するものと、それを避けるよう勧めるものがあります。例えば、2024年の記事で「ChatGPTで地域ページを量産しても上位に出た」という体験談を書いたものもありますが、数字の裏づけは示されていません。この記事では、Googleが公開しているポリシーを基準にします。",
          ],
        },
        {
          heading: "Googleのスパムポリシーが地域ページについて言っていること",
          paragraphs: [
            `Googleのスパムポリシーは、「誘導ページ（ドアウェイ）の悪用」を、特定の似た検索語で上位に出すために作られたサイトやページと説明し、その例の1つに「特定の地域や都市を対象にした複数のドメイン名やページで、ユーザーを1つのページに誘導するもの」を挙げています。また、ページが上位に出ようとしている都市や地域を並べただけの文章のかたまりを、キーワードの乱用の例としています。生成AIなどで価値を加えずに大量のページを作ることは「大量生成されたコンテンツの悪用」の例です（2026年11月23日更新の版で確認）。[Google 検索のスパムに関するポリシー](${SRC.spamJa})`,
            `Googleは2015年のブログで、誘導ページかどうかを見分けるための問いを示しています。たとえば、ページがサイトのほかの部分から行きにくい「島」になっていないか、店舗の一覧のような、すでにある便利なまとめを複製しているだけではないか、といった問いです。[Google 検索セントラル ブログ：An update on doorway pages（2015年3月16日、英語）](${SRC.doorway2015})`,
            "ここから言えるのは、「地域ごとのページを作ってはいけない」ではなく、「その地域の人にとって、他のページにない役に立つ情報があるか」が分かれ目だということです。AI検索でも同じで、地名以外が同じ文章は、AIが答えに使える新しい事実を持っていません。",
          ],
        },
        {
          heading: "地域ごとのページを作るかの判断基準",
          paragraphs: [
            "次の表で、地域ごとに「専用のページを作る」「一覧のページの1行にする」「書かない」を決めます。迷ったら一覧のページの1行にし、書ける事実が増えたら専用のページにします。",
          ],
          table: {
            head: ["その地域について書けること", "おすすめ", "理由"],
            rows: [
              ["出張費・訪問の目安・受付の条件が、他の地域と違う", "専用のページ（または一覧の中の見出し）", "AIが「その地域ではいくら・いつ」と答える材料になる"],
              ["その地域での工事の例・件数（実数）がある", "専用のページ", "実績はその地域にしかない事実"],
              ["その地域特有の制度・建物・道路の事情がある", "専用のページ", "地域の人が知りたいことに答えられる"],
              ["条件は他と同じで、実績もまだない", "一覧のページの1行", "書けることが「対応しています」だけなので、ページを分けても中身が増えない"],
              ["実際には行かない、または行けるか分からない", "書かない（対象外として書く）", "AIが「対応している」と答える原因になる"],
            ],
          },
          after: [
            "全国から注文を受ける通販や、オンラインで完結するサービスは、そもそも地域ごとのページがいらない場合がほとんどです。Web担当者Forumの連載でも、商圏が全国のサイトが地名のページを並べることには注意が必要と説明されています。[Web担当者Forum（2024年12月12日）](" + SRC.webtan + ")",
          ],
        },
        {
          heading: "まず作る1ページ：対応エリアの一覧",
          paragraphs: [
            "すべての地域に専用のページを作る前に、対応エリアの一覧のページを1枚作ります。AIにとっても人にとっても、いちばん使われるのはこのページです。地図の画像だけで示すと、AIは読めないので、必ず文字の表にします。",
          ],
          table: {
            head: ["市区町村", "出張費", "訪問の目安", "備考"],
            rows: [
              ["◯◯市", "無料", "最短で当日（14時までの受付）", "事務所の所在地"],
              ["△△町", "1,100円", "翌日以降", "□□地区は対象外（△△町のページで詳しく）"],
              ["☆☆市", "1,100円", "翌日以降", "東部のみ"],
              ["上記以外", "ご相談", "ご相談", "対応できない場合は、その旨をお伝えします"],
            ],
            caption: "表の地域・金額は書き方の例です（架空の事業者）。実際の条件を書いてください。",
          },
          after: [
            "表の下に、「出張費は工事をご依頼の場合もかかるか」「見積もりだけでも出張費がかかるか」「夜間・休日の扱い」を文章で書きます。料金の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)、急ぎの対応の書き方は[緊急の出張修理のAI検索対策](/guide/emergency-home-repair-ai-search)をご覧ください。",
            "一覧のページから地域のページへ、地域のページから一覧と事例へ、リンクでつなぎます。どこからも行けない地域のページは、Googleが挙げる「島」の状態です。",
          ],
        },
        {
          heading: "地域のページに書く事実（例つき）",
          paragraphs: [
            "専用のページを作る地域では、次のような構成にします。下は架空の給湯器の会社の△△町のページの例です。件数は「◯」のままにしてあります。実際の数字が分からない場合は、数字を書かずに工事の例だけを載せます。",
          ],
          code: HTML_JA,
          after: [
            "書くべき事実：拠点からの距離や時間、出張費、訪問の目安、受付時間、対象外の地区、その地域で多い相談（実数で）、日付つきの工事の例、地域の制度（自治体のページへのリンクと年度）、その地域のお客様からよく聞かれる質問。",
            "書かないこと：地名を並べただけの文章、根拠のない「◯◯市で選ばれています」「地域No.1」、その地域にない事務所の住所、他の地域の写真や事例の流用、自分で書いた（または頼んで書いてもらった）口コミ。",
            "地域のよくある質問は、そのページだけの質問として書きます。全ページに同じ質問を置くと、地名だけ替えたページと同じ問題が起きます。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールのサービス提供地域とそろえる",
          paragraphs: [
            `Googleビジネスプロフィールでは、サービス提供地域を市区町村や郵便番号で最大20件まで設定できます。地域全体は、拠点から車でおよそ2時間以内に収めるよう案内されており、拠点からの半径で設定することはできません。お客様を住所で迎えない場合は住所を削除し、サービス提供地域だけを入れます。お客様のところへ行く事業者は、対応する地域全体で1つのプロフィールしか持てません。店舗でも迎え、訪問もする場合（ハイブリッド）は、住所とサービス提供地域の両方を出せます。[Googleビジネスプロフィール ヘルプ：サービス提供地域を管理する](${SRC.gbpAreaJa})`,
            "サイトの対応エリアの一覧と、プロフィールのサービス提供地域は、同じ地域にそろえます。プロフィールに20件まで入れられるからといって、実際に行かない地域まで入れないでください。ほかの情報サイトや予約サイトの対応エリアも、ずれていれば直します。直し方は[AIが自社の情報を間違えるときの直し方](/guide/fix-business-listings-ai-search)をご覧ください。",
            `AIの答えの出典は、自社のサイトだけではありません。Backlinkoの筆者が「◯◯市でいちばんの△△」型の30の質問で調べた結果では、Googleの AI モードの引用は Yelp と Reddit が多く、Perplexity は事業者のサイトの引用が7割を超えていました（質問の日付や元のデータは公開されていない、1つの調査です）。[Backlinko（2026年4月26日）](${SRC.backlinko})。自社のサイトを整えたうえで、外の情報もそろえておくのが安全です。`,
          ],
        },
        {
          heading: "構造化データ：areaServed と、地域ごとの Service",
          paragraphs: [
            `schema.orgでは、事業者がサービスを提供する地域を [areaServed](${SRC.areaServed}) で書けます。事業者の情報に対応する市区町村を並べ、地域ごとに条件が違う場合は、その地域のページに Service と Offer で出張費や条件を書きます。下は架空の設備会社の例です。住所は、会社の情報のページに出している範囲と同じにします。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件や特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています。[Google：AI 機能とウェブサイト](${SRC.googleAiJa})。本文の表にない地域を、構造化データにだけ書くことはしません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "設定画面で、名前・電話番号・業種を、Googleビジネスプロフィールと同じ表記で入れます。Nurevo AEOは住所の欄に入力したときだけ住所を出すので、事務所の住所を公開していない場合は空のままにします。設備・リフォームの会社なら、業種（schema.org型）に HomeAndConstructionBusiness などを入れます。",
            "「サービス」に、地域ごとに条件が違うもの（「給湯器の交換（△△町）」など）や、主なサービスを登録します（最大20件）。名前・価格・URL・説明を入れると、構造化データ（Service）とllms.txtに載ります。説明には、出張費・訪問の目安・対象外の地区を本文と同じ言葉で書きます。",
            "対応する市区町村（areaServed）は設定画面に欄がないので、下の webmcp_canary_business_node フィルターで足します。同じコードの後半の webmcp_canary_llms_txt_lines フィルターで、対応エリアの一覧と地域のページを llms.txt にまとめます。",
            "地域のページには、その地域だけのよくある質問を入力し、Nurevo FAQブロックを「このページの質問」にして置きます（または[nurevo_faq source=\"post\"]ショートコード）。FAQPageはそのページにだけ出ます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search)をご覧ください。",
            "すでに地名だけ替えたページがたくさんある場合は、事実を書ける地域のページだけを書き直し、それ以外は一覧のページにまとめます。整理が終わるまでの間、中身の薄いページは各ページの設定の「このページをllms.txtに載せない」で llms.txt から外せます。",
            "/llms.txt と、地域のページのソースの構造化データを開いて確かめ、AEOスコアの画面で診断を実行して不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "制作会社がお客様から「全部の市区町村のページを」と頼まれたら",
          paragraphs: [
            "制作会社やSEO会社が、お客様から「対応している市区町村すべてのページを作ってほしい」と頼まれることがあります。そのときは、上の判断基準の表を見せて、事実を書ける地域から作る提案にします。お客様に、地域ごとの出張費・訪問の目安・その地域での工事の例（日付と写真の使用の許可）を出してもらう表を用意すると、作業が早く進みます。断ったほうがよい作業の考え方は[AI検索対策で制作会社が引き受けないほうがよい作業](/guide/agency-ai-search-manipulation-risks)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "対応エリアの一覧のページが、文字の表（市区町村・出張費・訪問の目安・備考）で書かれている。",
            "対象外の地区と、「上記以外」の地域の扱いが書かれている。",
            "地域ごとの専用のページは、出張費・実績・地域の事情のどれかが、その地域の事実で書かれている。",
            "地名以外が同じ文章のページ、地名を並べただけの文章がない。",
            "実績の件数は実数で、工事の例には日付がある。他の地域の写真や事例を流用していない。",
            "一覧と地域のページ、事例のページが互いにリンクでつながり、どこからも行けないページがない。",
            "Googleビジネスプロフィールのサービス提供地域（最大20件・車でおよそ2時間以内）が、サイトの一覧と同じ。",
            "お客様を迎えない住所を、プロフィールやサイトに店舗として出していない。",
            "構造化データの areaServed と Service が本文と同じ内容。本文にない地域が入っていない。",
            "llms.txtに対応エリアの一覧と地域のページが載り、中身の薄いページは外れている。[llms.txtとは](/guide/llms-txt)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "地域ごとに、名前を入れない質問（「△△町 給湯器 交換 業者」など）で名前が出るかを見ます。次に、名前を入れて「△△町まで来てくれる？出張費は？」「□□地区は対応している？」と聞き、答えがサイトの表と合っているかを見ます。特に、対象外の地域を「対応している」と答えていないか、古い出張費が残っていないかを確かめます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、地域ごとに結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、設定の業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。設定の地域は1つなので、ほかの地域は上の方法で手で確かめます。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "対応している市区町村ごとにページを作るべきですか？", a: "全部の市区町村に作る必要はありません。まず対応エリアの一覧のページを1枚作り、出張費や訪問の目安が違う、その地域での実績がある、その地域特有の事情がある、のどれかを書ける地域だけ専用のページにします。" },
        { q: "地名だけ替えたページはペナルティになりますか？", a: "Googleのスパムポリシーは、特定の地域や都市を対象にしたページでユーザーを1つのページに誘導するものを誘導ページの例に挙げています。どう扱われるかはGoogleが判断することですが、地名以外が同じ文章のページは、人にもAIにも新しい情報がないので、作らないことをおすすめします。" },
        { q: "すでに地名だけ替えたページがたくさんあります。どうすればいいですか？", a: "事実を書ける地域のページは書き直し、それ以外は対応エリアの一覧のページにまとめます。まとめたページのURLは、一覧のページへ転送しておくと、リンクやブックマークから来た人が迷いません。" },
        { q: "事務所の住所は公開したほうがいいですか？", a: "Googleビジネスプロフィールでは、お客様を住所で迎えない場合は住所を削除し、サービス提供地域だけを入れるよう案内されています。サイトの会社情報や特定商取引法の表示で住所を出す必要がある場合は、それとは別に考えます。Nurevo AEOは、住所の欄に入力したときだけ構造化データに住所を出します。" },
        { q: "Googleビジネスプロフィールのサービス提供地域は何件まで入れられますか？", a: "市区町村や郵便番号で最大20件です。地域全体は拠点から車でおよそ2時間以内に収めるよう案内されており、半径での設定はできません。実際に行く地域だけを入れ、サイトの一覧と同じにします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・連絡先・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、AIに「◯◯市の業者」として必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、対応エリア・出張費・訪問の目安・対象外の地区をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが対応エリアのページをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで地域ごとのサービスと、ページごとのよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yelp、Reddit、Backlinko、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "Service Area Pages for AI Search, Without Doorway Pages | Nurevo",
      description: "Do you need a page for every town you serve? When an area earns its own page, an area table AI can quote, Google's doorway rules, areaServed and WordPress steps.",
      h1: "Service area pages for AI search: city pages that only swap the name vs pages with facts about that area",
      lead: "If you travel to customers (plumbing, electrical, cleaning, repairs, delivery), the way to get AI to answer \"who comes out to Riverside?\" correctly is not to publish a page for every town. Start with one page that lists, in text, where you go, the trip fee, how soon you can come and where you don't go. Give an area its own page only when you can write something true of that area alone: different terms, real local work, or a local issue. Pages that repeat the same text with a different town name can fall under what Google's spam policies call doorway abuse, and they give AI nothing new to say.",
      intro: [
        "Written December 3, 2026 (JST). Google's pages and the top articles discussed here were checked at their links on December 3, 2026 (Google's \"AI features and your website\" points are from the version updated December 10, 2025).",
        "AI answers change by day and by wording. These steps help AI read your service area correctly; they do not guarantee that you will appear in AI answers or rank higher.",
        "If you run several real branches, see [AI search for multi-location businesses](/guide/multi-location-business-ai-search). This guide is for businesses that work from one base and go to the customer.",
      ],
      sections: [
        {
          heading: "What people ask AI about your area",
          paragraphs: [
            "For businesses that travel, most questions to AI include a place name. Being named is only half of it; the answer also has to be right. An AI that says you cover a town you never drive to creates a bad call for both sides. Here are the question types and the facts AI needs for each.",
          ],
          table: {
            head: ["Question type", "Example", "Facts AI needs"],
            rows: [
              ["Do you come here?", "\"Who replaces water heaters in Riverside?\"", "List of towns covered, districts not covered"],
              ["Cost", "\"Is there a trip fee to Riverside?\"", "Trip fee by area, whether it applies when you book the job"],
              ["How soon", "\"Which plumber in Example City can come today?\"", "Visit times by area (same day / next day), booking hours"],
              ["Track record", "\"Has anyone done heat pump installs in Riverside?\"", "Dated local jobs, real counts"],
              ["Local issues", "\"Do you help with Riverside's rebate?\"", "Local programs or housing types, link to the official page"],
            ],
            caption: "Example questions are illustrations, not measured query volumes.",
          },
          after: [
            "The right-hand column splits into things that read the same in every town and things that change by town. Your area pages should be about the second kind.",
          ],
        },
        {
          heading: "Name-swapped pages vs pages with real local facts",
          paragraphs: [
            "Publishing \"Best water heater repair in [town]\" dozens of times with only the town changed is an old habit. Here is why it does not help in AI search, compared side by side.",
          ],
          table: {
            head: ["", "Name-swapped page", "Page with local facts"],
            rows: [
              ["Body text", "Same as every other page except the town", "Trip fee, visit times and excluded districts for that town"],
              ["Track record", "\"Trusted locally\", \"hundreds of jobs\"", "Dated jobs in that town, real counts"],
              ["Local issues", "None", "Housing age, local rebates, parking or access, things that actually happen there"],
              ["Where you don't go", "Not mentioned", "Excluded districts and what to do instead"],
              ["For AI", "Nothing new; the same answer for every town", "Material for \"$25 trip fee to Riverside, next day\""],
              ["For Google Search", "Risk of doorway or scaled content abuse", "A page that helps local customers"],
            ],
          },
          after: [
            "Top-ranking articles disagree here. A 2024 post reported that near-identical service area pages written with ChatGPT still ranked, but showed no ranking data. This guide uses Google's published policies as the line.",
          ],
        },
        {
          heading: "What Google's spam policies say about city pages",
          paragraphs: [
            `Google's spam policies describe doorway abuse as sites or pages "created to rank for specific, similar search queries". One listed example is "multiple domain names or pages targeted at specific regions or cities that funnel users to one page". The same page lists "blocks of text that list cities and regions that a web page is trying to rank for" as keyword stuffing, and names using generative AI to make many pages without adding value as scaled content abuse (checked in the version last updated November 23, 2026). [Google Search spam policies](${SRC.spamEn})`,
            `In a 2015 post Google gave questions for spotting doorway pages, such as whether pages are an "island" that is hard to reach from the rest of the site, and whether they only duplicate useful aggregations such as location lists. [Google Search Central Blog: An update on doorway pages (March 16, 2015)](${SRC.doorway2015})`,
            "The takeaway is not \"never make area pages\". It is \"does this page give people in that area something no other page gives them?\" The same holds for AI: text that is identical except for the town name has no new fact for an answer.",
          ],
        },
        {
          heading: "When an area deserves its own page",
          paragraphs: [
            "Use this table to decide, area by area, between a dedicated page, a row on the overview page, or nothing. When unsure, start with a row and promote it to a page when you have facts to write.",
          ],
          table: {
            head: ["What you can say about the area", "Recommendation", "Why"],
            rows: [
              ["Trip fee, visit times or terms differ from elsewhere", "Own page (or own heading on the overview)", "AI can answer \"how much and when, there\""],
              ["You have dated jobs or real counts there", "Own page", "Local work is a fact only that area has"],
              ["There is a local program, housing type or access issue", "Own page", "Answers what local people actually ask"],
              ["Same terms, no local work yet", "One row on the overview", "All you can say is \"we cover it\"; a separate page adds nothing"],
              ["You don't go there, or aren't sure", "Leave it out (or list it as not covered)", "Otherwise AI may say you cover it"],
            ],
          },
          after: [
            "Online shops and remote services that sell nationwide rarely need area pages at all.",
          ],
        },
        {
          heading: "The first page to build: your service area overview",
          paragraphs: [
            "Before any town page, build one overview page. It is the page people and AI use most. A map image alone cannot be read by AI, so always include a text table.",
          ],
          table: {
            head: ["Town", "Trip fee", "Visit time", "Notes"],
            rows: [
              ["Example City", "None", "Same day if booked by 2 pm", "Our base"],
              ["Riverside", "$25", "Next business day or later", "Hill District not covered (see the Riverside page)"],
              ["North Town", "$25", "Next business day or later", "East side only"],
              ["Anywhere else", "Ask us", "Ask us", "We'll tell you if we can't come"],
            ],
            caption: "Towns and fees are placeholders for a fictional business. Use your real terms.",
          },
          after: [
            "Under the table, state whether the trip fee applies when the customer books the job, whether quotes are free, and how nights and holidays work. See [AI search for pricing pages](/guide/pricing-page-ai-search) and [AI search for emergency home repair](/guide/emergency-home-repair-ai-search).",
            "Link the overview to each town page, and each town page back to the overview and to your job write-ups. A town page nothing links to is the \"island\" Google warns about.",
          ],
        },
        {
          heading: "What a town page should say (with an example)",
          paragraphs: [
            "For towns that earn a page, use a structure like this one for a fictional plumbing company. Counts are left as placeholders; if you don't know the real number, leave the number out and list the jobs instead.",
          ],
          code: HTML_EN,
          after: [
            "Include: distance or drive time from your base, trip fee, visit times, hours, excluded districts, the most common local jobs (real counts), dated local work, local programs (official link and year), and questions people in that town actually ask.",
            "Leave out: lists of town names, unsupported \"#1 in Riverside\" or \"Riverside's favorite\", addresses you don't operate from, photos or jobs from other towns, and reviews you wrote or commissioned.",
            "Write each town's FAQs for that town only. Putting the same questions on every page recreates the name-swap problem.",
          ],
        },
        {
          heading: "Keep Google Business Profile service areas in step",
          paragraphs: [
            `Google Business Profile lets you set up to 20 service areas by city, postal code or other area. Google says the overall area shouldn't extend more than about 2 hours of driving time from your base, and you can't set it as a radius. If you don't serve customers at your address, remove the address and enter only the service area. A service-area business can have only one profile for the whole area; hybrid businesses can show both an address and a service area. [Google Business Profile Help: Manage your service areas](${SRC.gbpAreaEn})`,
            "Make the service areas in your profile match the overview table on your site. Twenty slots is a limit, not a target; leave out towns you don't serve. Fix directory and booking listings that show a different area too. See [how to fix wrong business facts in AI answers](/guide/fix-business-listings-ai-search).",
            `AI doesn't only cite your site. In Backlinko's author's test of 30 "best [service] in [city]" questions, Google AI Mode cited Yelp and Reddit most, while over 70% of Perplexity's citations were business websites (one test, with no query dates or raw data published). [Backlinko (April 26, 2026)](${SRC.backlinko}). Get your own site right first, then make outside listings agree with it.`,
          ],
        },
        {
          heading: "Structured data: areaServed and per-area Service",
          paragraphs: [
            `schema.org's [areaServed](${SRC.areaServed}) states where a business provides its service. List the towns on the business node, and where terms differ by area, describe the fee and terms on that town's page with Service and Offer. The example below is for a fictional company; keep the address to what your contact page already shows.`,
            `Google says there are no additional requirements or special schema.org markup needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text. [Google: AI features and your website](${SRC.googleAiEn}). Don't add towns to structured data that your page text doesn't list.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (no duplicate structured data).`,
            "In Settings, enter your name, phone and business type exactly as in your Google Business Profile. Nurevo AEO publishes an address only when the address field is filled, so leave it empty if you don't show your base address. A trade business can use HomeAndConstructionBusiness or a more specific type.",
            "Add services under Services (up to 20), including ones whose terms differ by area, such as \"Water heater replacement (Riverside)\". Name, price, URL and description go into structured data (Service) and llms.txt. Put the trip fee, visit times and excluded districts in the description, in the same words as the page.",
            "There is no field for areaServed, so add your towns with the webmcp_canary_business_node filter below. The second half of the snippet uses webmcp_canary_llms_txt_lines to list your overview and town pages in llms.txt.",
            "On each town page, enter that town's own FAQs and place the Nurevo FAQ block set to this page's questions (or [nurevo_faq source=\"post\"]). FAQPage is published on that page only. See [AI search for FAQ pages](/guide/faq-page-ai-search).",
            "If you already have many name-swapped pages, rewrite the towns you have facts for and fold the rest into the overview. While you clean up, you can keep thin pages out of llms.txt with the per-page setting that excludes a page from llms.txt.",
            "Open /llms.txt and a town page's source to check the structured data, then run the diagnosis on the AEO score screen and fix what it flags.",
          ],
          code: PHP_EN,
          after: [
            "Not on WordPress? The checks are the same. Paste your URL into the [free check](/check), no sign-up, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "If a client asks an agency for \"a page for every town\"",
          paragraphs: [
            "Agencies and SEO firms are often asked to build a page for every town a client covers. Show the client the decision table above and propose starting with the towns you can write facts for. A simple sheet for the client to fill in (trip fee, visit times, dated local jobs and permission to use photos) speeds this up. For work agencies are better off declining, see [AI search manipulation risks for agencies](/guide/agency-ai-search-manipulation-risks).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The service area overview is a text table (town, trip fee, visit time, notes).",
            "Excluded districts and \"anywhere else\" are stated.",
            "Each dedicated town page has local terms, local work or a local issue written as facts.",
            "No pages that are identical except for the town name, and no blocks of town names.",
            "Counts are real and local jobs are dated. No photos or jobs borrowed from other towns.",
            "Overview, town pages and job write-ups link to each other; no page is an island.",
            "Business Profile service areas (up to 20, within about 2 hours' drive) match the site.",
            "No address shown as a storefront where you don't serve customers.",
            "areaServed and Service in structured data match the text; no towns that the text doesn't list.",
            "llms.txt lists the overview and town pages and leaves out thin pages. [What is llms.txt?](/guide/llms-txt)",
          ],
        },
        {
          heading: "Check whether AI names you and gets it right",
          paragraphs: [
            "For each town, ask questions without your name (\"water heater replacement Riverside\") and see if you are named. Then ask with your name: \"Do they come to Riverside? Is there a trip fee?\" \"Do they cover Hill District?\" Compare the answers with your table. Watch especially for AI saying you cover places you don't, and for old fees.",
            "AI answers vary from run to run, so repeat the same questions over time and record results by town. Nurevo AEO's free monthly AI check (Free and Standard) asks Perplexity three questions built from the business type and area in your settings, without your name, and records whether the answers named your business or cited your site. Settings hold one area, so check other towns by hand as above. Pro (from USD 99/month) adds beta AI visibility measurement for comparison and trends (currently Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Should I make a page for every town I serve?", a: "No. Start with one service area overview page. Give a town its own page only when you can write something true of that town: different fees or visit times, real local work, or a local issue." },
        { q: "Will name-swapped city pages get penalized?", a: "Google's spam policies list pages targeted at specific regions or cities that funnel users to one page as an example of doorway abuse. How Google treats a given site is Google's call, but pages identical except for the town name give people and AI nothing new, so we recommend not making them." },
        { q: "I already have dozens of name-swapped pages. What now?", a: "Rewrite the towns you have real facts for and fold the rest into the overview page. Redirect the removed URLs to the overview so links and bookmarks still land somewhere useful." },
        { q: "Should I show my base address?", a: "Google Business Profile asks service-area businesses that don't serve customers at their address to remove it and enter only the service area. Whether your site must show an address for legal reasons is a separate question. Nurevo AEO publishes an address in structured data only when the address field is filled." },
        { q: "How many service areas can I add in Google Business Profile?", a: "Up to 20, by city, postal code or other area. Google says the overall area shouldn't be more than about 2 hours' drive from your base, and radius areas aren't possible. List only places you actually serve, matching your site." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your business, services and FAQs, llms.txt, AI crawler settings, the AEO score and a monthly free AI check are in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee AI recommends me for my town?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your area, fees, visit times and exclusions in a form AI reads easily, and keep checking whether answers name you and are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your service area pages",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes per-area services and per-page FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yelp, Reddit, Backlinko, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and WordPress are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
