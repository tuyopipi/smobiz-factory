// Content page: switching pages for AI search ("How do I switch from X to
// you?", "Can I bring my data?", "When is the best time to change?"). All-
// industry page. Angle: comparison pages answer "which one?"; a switching page
// answers "how do I move, what comes with me, when, what does it cost and what
// stops in between". AI assistants asked by someone mid-switch need those
// facts and otherwise guess or quote third parties. Separate from
// comparison-pages-ai-search (difference tables and 比較広告 rules; this page
// only links there), b2b-saas-ai-search, pricing-page-ai-search,
// faq-page-ai-search and agency-aeo-client-handover (how an agency hands a
// client's AEO work over at the end of a contract).
//
// Written 2026-12-02 17時 (JST). Nurevo AEO facts come from the plugin readme
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt, 0.9.2):
// all output rendered on the server; per-page settings (leave out of
// llms.txt, stop Nurevo structured data, page's own Q&A published as FAQPage
// on that page only via the Nurevo FAQ block "This page's own questions" or
// [nurevo_faq source="post"]); filter webmcp_canary_llms_txt_lines
// (docs/developers.md); monthly free check (three questions to Perplexity from
// business type and area, never the name); Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY /
// USD 99.
//
// Outside facts and where they were read (2026-12-02):
// - 消費者庁「景品規制の概要」: 総付景品 — 取引価額1,000円未満は最高額200円、
//   1,000円以上は取引価額の10分の2. 景品類 = 顧客を誘引する手段として取引に付随
//   して提供する物品・金銭その他の経済上の利益. No page date shown.
// - 消費者庁 景品規制 Q&A Q38: selling 5,500円分 vouchers for 5,000円 is a
//   値引と認められる経済上の利益 and not 景品類 (if within 取引通念上妥当な基準).
//   Q36: no specific criteria for 正常な商慣習, judged case by case.
// - Bundesnetzagentur Data Act fact sheet 4 (switching): from 12 January 2027
//   no switching charges may be imposed; provider has max two months for
//   technical preparation after notice; transitional period max 30 calendar
//   days (customer may extend once); data retrievable at least 30 calendar
//   days after switching.
// - GDPR Art. 20 (legislation.gov.uk, as adopted): structured, commonly used
//   and machine-readable format; transmit to another controller; directly
//   where technically feasible; only for processing based on consent or
//   contract and carried out by automated means.
// - Google "AI features and your website" (last updated 2025-12-10): no
//   special schema.org structured data, AI text files or markup needed.
// Top articles read 2026-12-02: MADX (2026-09-02 / 10-07), Parse (06-01, upd
// 11-20), GEORankers (08-20, upd 10-08), Outline (09-20), Stackmatix (09-04),
// MaxAEO (07-20, upd 11-14), Pravin Kumar (09-18); GEORank (10-14), AI
// Strategic Insight (08-02), WeDesignLandingPages (2025-05-25), Uravation BtoB
// SaaS (2026-07-18, upd 09-05). viewership.ai returned a services page and
// funnel-ai.jp redirected to another host; neither was read.
// Not verified, so not stated: Japanese law on data portability or electronic
// disclosure; any share of AI answers that cite switching pages; conversion
// rates quoted by the top articles (Stackmatix figures have no source).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  caaPremium: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/premium_regulation/",
  caaPremiumFaq: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/premium/premium_regulation",
  dataAct: "https://www.bundesnetzagentur.de/EN/Areas/Digitalisation/DataAct/DL/Factsheet4.html?nn=1108436",
  gdpr20: "https://www.legislation.gov.uk/eur/2016/679/article/20/adopted",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  madx: "https://www.madx.digital/learn/alternatives-comparison-pages-ai-search",
  parse: "https://parse.gl/blog/comparison-alternatives-pages-ai-search",
  georankers: "https://blog.georankers.ai/saas-alternative-pages-ai-search/",
  outline: "https://outline.ad/blog/alternatives-pages-ai-citations/",
  stackmatix: "https://www.stackmatix.com/blog/alternatives-page-seo-startups",
  maxaeo: "https://maxaeo.ai/blog/alternatives-pages-for-ai-search/",
  pravin: "https://www.pravinkumar.co/blog/migration-page-for-buyers-switching-tools-2026",
  georank: "https://www.georank.jp/blog/btob-saas-ai-search-comparison-observation",
  aiStrategic: "https://aistrategicinsight.com/blog/saas/saas-data-migration-anxiety-content",
  wedesign: "https://wedesignlandingpages.com/blog/saas-hikaku-page-no-tsukurikata",
  uravation: "https://uravation.com/llmo/btob-saas-llmo-taisaku/",
};

const HTML_JA = `<h2>今のWordPress保守会社から乗り換える手順</h2>
<p>短く言うと、お申し込みから切り替えまで約3週間で、サイトを止めずに移れます。
今の会社への解約のご連絡だけはお客さまからお願いします。</p>
<table>
  <caption>2026年12月2日時点（例ネット保守）。日数は目安です</caption>
  <thead>
    <tr><th>手順</th><th>誰が</th><th>日数の目安</th><th>費用</th></tr>
  </thead>
  <tbody>
    <tr><th>1. 現状の確認（管理者権限・サーバーとドメインの名義）</th><td>当社</td><td>約1週間</td><td>無料</td></tr>
    <tr><th>2. 今の保守会社へ解約のご連絡</th><td>お客さま</td><td>今の契約の解約予告の期間による</td><td>今の契約による</td></tr>
    <tr><th>3. バックアップとログイン情報の変更</th><td>当社</td><td>約2週間</td><td>初期費用 33,000円（税込）</td></tr>
    <tr><th>4. 切り替え日（サイトは止まりません）</th><td>当社</td><td>1日</td><td>翌月から月額</td></tr>
  </tbody>
</table>
<h3>持っていけるもの・持っていけないもの</h3>
<ul>
  <li>持っていける：サイトの中身（記事・画像）、ドメイン、お問い合わせの履歴</li>
  <li>持っていけない：今の会社が独自に作った有料のテーマや機能（ライセンスによる）</li>
</ul>`;

const HTML_EN = `<h2>Switching from your current WordPress care provider</h2>
<p>In short: about three weeks from sign-up to switch-over, with no downtime.
The one step we cannot do for you is giving notice to your current provider.</p>
<table>
  <caption>As of December 2, 2026 (Example Web Care). Durations are estimates</caption>
  <thead>
    <tr><th>Step</th><th>Who</th><th>Typical time</th><th>Cost</th></tr>
  </thead>
  <tbody>
    <tr><th>1. Review access, hosting and domain ownership</th><td>Us</td><td>About 1 week</td><td>Free</td></tr>
    <tr><th>2. Give notice to your current provider</th><td>You</td><td>Depends on your current notice period</td><td>Per your current contract</td></tr>
    <tr><th>3. Backups and new login credentials</th><td>Us</td><td>About 2 weeks</td><td>Setup fee USD 220 (incl. tax)</td></tr>
    <tr><th>4. Switch-over day (site stays online)</th><td>Us</td><td>1 day</td><td>Monthly fee from next month</td></tr>
  </tbody>
</table>
<h3>What comes with you and what does not</h3>
<ul>
  <li>Comes with you: site content (posts, images), your domain, enquiry history</li>
  <li>Does not: paid themes or features your current provider built themselves (depends on the licence)</li>
</ul>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 乗り換えの案内';
    $lines[] = '';
    $lines[] = '- [他社から乗り換える手順と日数](https://example.jp/switch/)';
    $lines[] = '- [乗り換えで持っていけるデータ](https://example.jp/switch/data/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Switching to us';
    $lines[] = '';
    $lines[] = '- [How to switch: steps and timing](https://example.com/switch/)';
    $lines[] = '- [What data you can bring](https://example.com/switch/data/)';
    return $lines;
});`;

export default {
  slug: "switching-pages-ai-search",
  targetQueries: [
    "switching page AI search",
    "migration page for customers switching from a competitor",
    "alternatives page ChatGPT switching",
    "乗り換えページ AI検索対策",
    "乗り換え 手順 ページ 書き方",
    "他社から乗り換え LLMO",
  ],
  related: ["comparison-pages-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "b2b-saas-ai-search", "llms-txt", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "乗り換えページのAI検索対策：手順・日数・持ち出せるもの | Nurevo",
      description: "AIに「今の会社から乗り換えるには？」と聞かれたとき、自社の乗り換えページで答えてもらう書き方。手順と日数、持っていけるもの、切り替えの時期、特典と景品表示法、WordPressの手順と確かめ方。",
      h1: "乗り換えページのAI検索対策：「今の会社から変えるには？」にAIが答えられるページの書き方",
      lead: "「今の税理士から変えるには？」「別のカートに移したら商品データは持っていける？」のような乗り換えの質問に、AIは手順・日数・持っていけるもの・費用がはっきり書かれたページを読んで答えます。そのページがなければ、AIは一般論か、他のサイトの情報で答えます。乗り換えページは、冒頭の2〜3文で「どれくらいの期間で、何を、誰がするか」を答え、手順を表にし、持っていけないものと向かない人も書くのが基本です。乗り換え特典を出すなら、景品表示法の景品の上限に収まる形にします。",
      intro: [
        "作成日：2026年12月2日（JST）。景品のルールとEUのデータのルールは、本文にリンクした公式のページで確認したものです。この記事は法的な助言ではありません。個別の表示や契約が問題ないかは、専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、乗り換えを考えている人の質問に、AIが自社サイトの正しい事実で答えられる状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "乗り換えの質問は、比較の質問とは違う",
          paragraphs: [
            "「AとBの違いは？」は、どちらにするかを決める前の質問です。乗り換えの質問は、もう変えると決めかけた人の質問で、知りたいことが違います。何日かかるか、その間に止まるものはあるか、今のデータや履歴は持っていけるか、今の契約はいつ、誰が解約するか、です。比較の書き方は[比較ページのAI検索対策](/guide/comparison-pages-ai-search/)にまとめたので、この記事は「移る人の手順」に絞ります。",
            "乗り換えはソフトウェアだけの話ではありません。税理士事務所、学習塾、美容室、Web制作・保守、清掃や警備などの契約型のサービスにも、「今のところから変えたい」という質問が来ます。",
          ],
          table: {
            head: ["質問の型", "質問の例", "答えに必要な事実"],
            rows: [
              ["手順と期間", "「今の保守会社から変えるのに何日かかる？」", "手順・誰がするか・日数の目安"],
              ["持っていけるもの", "「商品と顧客のデータは移せる？」「カラーの履歴はどう伝える？」", "持っていけるもの・持っていけないもの・形式"],
              ["切り替えの時期", "「決算の途中でも税理士を変えられる？」「学期の途中で移れる？」", "おすすめの時期と、時期による違い"],
              ["費用", "「乗り換えの初期費用は？」「前の契約と二重払いになる？」", "初期費用（税込）・月額が始まる日"],
              ["止まるもの", "「切り替えの日にサイトやお店は止まる？」", "止まる時間・止まらないもの"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月2日に、「乗り換え AI検索」「alternatives page AI citations」「migration page switching」などで上位に出る日本語と英語の記事を11本読みました。英語の記事（[GEORankers](${SRC.georankers})、[Parse](${SRC.parse})、[Outline](${SRC.outline})、[MADX](${SRC.madx})、[MaxAEO](${SRC.maxaeo})など）は「〇〇の代わり」のページを、公平に書く・向かない人を書く・更新日を書くという点で整理しており、この記事もそれに同意します。乗り換える人に絞った記事は[Pravin Kumar](${SRC.pravin})の1本で、持っていけないものを正直に書くべきだと説いています。日本語では[AI Strategic Insight](${SRC.aiStrategic})が、SaaSのデータ移行の不安を3つに分けてコンテンツの型を示しています。[GEORank](${SRC.georank})・[Uravation](${SRC.uravation})・[WeDesignLandingPages](${SRC.wedesign})は、BtoB SaaSが比較の候補に入るための情報や比較表の作り方を扱っています。`,
            `一方で、どの記事にも、手順・日数・費用を並べた具体的な乗り換えページの例はありませんでした。乗り換え特典と景品のルール、データの持ち出しの決まり、WordPressでの作り方を扱った記事もなく、例はほぼSaaSだけです。[Stackmatix](${SRC.stackmatix})の成約率の数字のように、出典のない数字も見られました。この記事は、架空のWeb保守会社のページの例、業種ごとの書く事実、景品とデータのルールの一次情報、WordPressの手順、確かめ方で、これらを埋めます。`,
          ],
        },
        {
          heading: "乗り換えページに書く7つの事実",
          paragraphs: [
            "AIは「約3週間で、サイトを止めずに移れます。解約の連絡だけはご自身で」のような形で答えます。その文が、ページの冒頭にそのまま書かれているのが理想です。下の7つがそろうと、乗り換えの質問のほとんどに、自社のページで答えられます。",
          ],
          table: {
            head: ["事実", "書くこと", "よくある失敗"],
            rows: [
              ["① 冒頭の答え", "期間・止まるもの・お客さまがすること", "「お気軽にご相談ください」だけで、何も答えていない"],
              ["② 手順", "番号付きで、誰がするかと日数の目安", "「当社がすべて対応」とだけ書き、解約の連絡など本人の作業を書かない"],
              ["③ 持っていけるもの", "データ・履歴・ドメインなど、形式（CSVなど）も", "「データ移行に対応」とだけ書き、何が移るかがわからない"],
              ["④ 持っていけないもの", "移らないもの、移すと形が変わるもの", "書かないので、乗り換えた後に問い合わせが来る"],
              ["⑤ 切り替えの時期", "おすすめの時期と、時期で変わること", "時期の話がない"],
              ["⑥ 費用", "初期費用（税込）、月額が始まる日、時点", "古い料金や特典が残っている"],
              ["⑦ 向かない人", "乗り換えないほうがいい条件", "書かないので、どの人にも勧めるページに見える"],
            ],
          },
          after: [
            "今の会社の解約の条件（解約予告の期間、違約金など）は、相手の契約の中身なので、自社のページで断定しません。「今の契約書で解約予告の期間を確認してください」と書き、確認のしかたを案内します。",
          ],
        },
        {
          heading: "業種ごとに、乗り換えの質問は変わる",
          paragraphs: [
            "乗り換えで聞かれることは、業種によって違います。下の表は、よく聞かれそうな質問と、ページに書いておく事実の例です。自社のお客さまから実際に来た質問（問い合わせ・初回の面談・電話）を集めて、表を作り直すのがいちばん確実です。",
          ],
          table: {
            head: ["業種", "乗り換えで聞かれそうなこと", "ページに書く事実の例"],
            rows: [
              ["税理士・会計事務所", "期の途中でも変えられるか、前の事務所から何を受け取るか", "おすすめの時期、受け取る書類の一覧（申告書の控え、帳簿のデータなど）、会計ソフトが変わるか"],
              ["学習塾", "学期の途中で移れるか、入会金や教材費はどうなるか", "途中入会の扱い、入会金・教材費（税込）、前の塾の教材を使えるか"],
              ["美容室", "前の店での施術の履歴をどう伝えるか", "初回に聞くこと（カラー・パーマ・縮毛矯正の時期）、初回の所要時間"],
              ["ネットショップのカート・SaaS", "商品・顧客・注文のデータを移せるか、移行中に止まるか", "移せるデータと形式（CSVなど）、止まる時間、移せないもの"],
              ["Web制作・保守", "ドメインとサーバーは誰の名義か、管理者の権限はどうするか", "確認する項目、引き継ぎの日数、止まらないこと"],
              ["清掃・警備などの契約型サービス", "今の契約が切れる前に始められるか", "開始までの日数、下見の有無、前の会社と重なる期間の扱い"],
            ],
            caption: "表の内容は、ページに書く事実の例です。業種ごとの法律の手続きを説明したものではありません。",
          },
        },
        {
          heading: "乗り換えページの例（HTML）",
          paragraphs: [
            "手順は、画像やPDFではなく、本文のHTMLの表とリストで書きます。AIのクローラーは画像の中の文字を読まないことがあり、JavaScriptで後から表示する部品は、HTMLを取得しただけでは中身が空のことがあります。下は、架空のWordPress保守会社の例です。料金と日数は説明のための例です。",
          ],
          code: HTML_JA,
          after: [
            "ポイントは4つです。表の前に結論の2文を置くこと。「誰が」の列で、お客さまの作業をはっきり分けること。表の見出し（caption）に時点と「目安」を書くこと。持っていけないものを書くこと。WordPressのブロックエディターなら、「テーブル」ブロックと「リスト」ブロックで、そのままHTMLになります。",
          ],
        },
        {
          heading: "今の会社の名前を出すときの注意",
          paragraphs: [
            "「〇〇社からの乗り換え」のように他社の名前を出したページは、他社と比べる表示になることが多く、景品表示法の比較広告の考え方（主張の客観的な実証、数字や事実の正確な引用、公正な比べ方）が関わります。中身は[比較ページのAI検索対策](/guide/comparison-pages-ai-search/)の「他社と比べるときの景品表示法のルール」にまとめています。",
          ],
          list: [
            "他社の名前は、事実を書くためだけに使います。他社のロゴは使わず、提携しているように見える書き方もしません。",
            "他社の機能・料金・解約の条件を書くときは、公式ページへのリンクと確認した日付を添えます。確認できないことは書きません。",
            "「〇〇社は使いにくい」のような評価ではなく、「〇〇社のCSVの書き出しから移せます」のような、移る人に役立つ事実を書きます。",
            "特定の会社の名前を出さず、「他社から」「今の事務所から」とまとめて書くページでも、乗り換えの質問には十分に答えられます。",
          ],
        },
        {
          heading: "乗り換え特典と景品表示法",
          paragraphs: [
            "「乗り換えの方に〇〇をプレゼント」のような特典は、景品表示法の景品のルールが関わることがあります。消費者庁は、景品類を、お客さまを誘う手段として、取引に付いて提供する物品・金銭その他の経済上の利益と説明しています。申し込んだ人全員に渡す景品（総付景品）には、上限があります。",
          ],
          table: {
            head: ["取引の価額", "総付景品の最高額"],
            rows: [
              ["1,000円未満", "200円"],
              ["1,000円以上", "取引の価額の10分の2"],
            ],
            caption: "出典：消費者庁「景品規制の概要」。抽選で当たる景品（懸賞）には、別の上限があります。",
          },
          after: [
            `出典：[消費者庁：景品規制の概要](${SRC.caaPremium})`,
            `一方で、値引きは景品類にあたらない場合があります。消費者庁のQ&A（Q38）は、5,500円分の商品券を5,000円で売る例を、取引の通念上妥当な基準による値引きと認められる経済上の利益として、景品類にあたらないとしています（[消費者庁：景品規制についてのQ&A](${SRC.caaPremiumFaq})）。初期費用の割引のような特典が値引きか景品かは形によって変わり、消費者庁も正常な商慣習かどうかは個別に判断するとしているので、迷うときは専門家か消費者庁に確認してください。`,
            "AIは特典の条件を省いて答えることがあります。特典を書くときは、期間（終わる日）・対象・上限を同じ段落にまとめ、終わったら日付と一緒に「終了しました」と書くか、ページから消します。古い特典が残っていると、AIが終わった特典で答えることがあります。",
          ],
        },
        {
          heading: "データの持ち出しについて書くこと",
          paragraphs: [
            "データを預かるサービス（カート、予約システム、会計、顧客管理など）では、「移せるか」と同じくらい「やめるときに持ち出せるか」が聞かれます。乗り換えページには、受け入れる側の話（他社から移せるもの）と、出ていく側の話（自社をやめるときに持ち出せるもの・期限）を両方書くと、誠実なページになります。",
          ],
          list: [
            "移せるデータの種類（商品・顧客・注文・予約・履歴など）と、形式（CSV、JSONなど）。",
            "移せないもの、移すと形が変わるもの（独自の項目、画像の置き場所、レビューなど）。",
            "自社をやめるときに、どのデータを、どの形式で、いつまで持ち出せるか。",
            `EUのお客さまの個人データを扱う場合、GDPRの第20条（データポータビリティの権利）では、同意または契約にもとづき自動で処理しているデータを、構造化され、一般に使われ、機械で読める形式で受け取り、別の管理者に移す権利があります。技術的に可能なら、直接移すことを求める権利もあります（[GDPR 第20条](${SRC.gdpr20})）。`,
            `EUでクラウドのサービスを提供している場合、Data Actの乗り換えのルールも関わります。ドイツの連邦ネットワーク庁の資料では、2027年1月12日からは乗り換えの費用を請求できず、移行の期間は原則として最長30日（お客さまは1回延長可）、乗り換えの後も少なくとも30日はデータを取り出せるとされています（[Bundesnetzagentur：Data Act fact sheet](${SRC.dataAct})）。`,
          ],
        },
        {
          heading: "構造化データ：乗り換えのための特別な型はいらない",
          paragraphs: [
            `Googleは、AI OverviewsやAI Modeに出るために、新しいファイルや特別なschema.orgの構造化データは必要ないとしています（[Google：AI 機能とウェブサイト](${SRC.googleAiJa})、2025年12月10日更新）。乗り換えページで大切なのは本文の表とリストで、構造化データは補助です。`,
          ],
          list: [
            "事業者の情報（LocalBusinessやOrganization）、サービスと料金（Service・Offer）はふだんどおり出し、乗り換えページの料金と同じにします。",
            "他社の名前や製品を、自社のページの構造化データに入れません。",
            "乗り換えのよくある質問（「解約の連絡は誰がする？」「何日かかる？」）は、そのページだけのFAQとして出します。サイト全体のFAQに混ぜると、関係のないページにも乗り換えの質問が出てしまいます。",
          ],
        },
        {
          heading: "WordPressで乗り換えページを作る手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。Nurevo AEOの出力はすべてサーバー側で作られるので、JavaScriptを実行しないクローラーにも見えます。`,
            "固定ページで乗り換えページを作ります。URLは /switch/ のように内容がわかるものにし、見出しは「今の〇〇から乗り換える手順」にします。",
            "冒頭に結論の2〜3文を書き、その下に「テーブル」ブロックで手順の表（手順・誰が・日数・費用）を作ります。表の見出しに時点と「目安」を書きます。",
            "「リスト」ブロックで、持っていけるもの・持っていけないものを書きます。データを預かるサービスなら、やめるときに持ち出せるものと期限も書きます。",
            "サイドバーの「Nurevo AEO」パネルで、そのページだけのよくある質問を入力し、Nurevo FAQブロックを「このページの質問」にして置きます（ショートコードなら [nurevo_faq source=\"post\"]）。このページのFAQPageとして、このページだけに出ます。",
            "固定ページなので、Nurevo AEOの/llms.txtにも載ります。乗り換えのページをまとめて目立たせたいときは、下のコードで「乗り換えの案内」の見出しを足します。/llms.txtはページを保存したときに作り直されます。",
            "終わった乗り換え特典のページは、非公開にするか、ページの設定で「llms.txtから外す」を選びます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、よくある質問の書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "冒頭の2〜3文で、期間・止まるもの・お客さまがすることを答えている。",
            "手順が本文のHTMLの表かリストになっていて、「誰が」と日数の目安がある。",
            "持っていけるものと、持っていけないものの両方を書いている。",
            "おすすめの切り替えの時期と、時期で変わることを書いている。",
            "初期費用（税込）、月額が始まる日、時点を書いている。",
            "今の会社の解約の条件を断定せず、確認のしかたを案内している。",
            "他社の名前を出す場合は、事実だけを、出典リンクと確認した日付付きで書いている。",
            "乗り換え特典は、期間・対象・上限が同じ段落にあり、景品の上限を確認した。",
            "そのページだけのよくある質問を置き、llms.txtに乗り換えページが載っている。",
            "向かない人（乗り換えないほうがいい条件）を書いている。",
          ],
        },
        {
          heading: "AIの答えで確かめる",
          paragraphs: [
            "公開したら、乗り換えを考えている人が聞きそうな質問をAIに投げます。「（地域）で今の税理士から変えたい。何を準備すればいい？」のような名前を入れない質問と、「（自社名）に乗り換えると何日かかる？データは持っていける？」のような名前を入れた質問の両方です。名前を入れた質問では、日数・費用・持っていけるものが乗り換えページと合っているか、出典に乗り換えページが挙がっているかを記録します。違っていたら、その情報が書かれているページ（自社の古いページ、終わった特典のページ、他のサイトなど）を探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社やお店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。Bingでの引用は[Bing Webmaster ToolsのAIパフォーマンス](/guide/bing-webmaster-ai-performance/)、測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "乗り換えページと比較ページは、別に作るべきですか？", a: "分けるのがおすすめです。比較ページは「どちらにするか」を決める前の人に、乗り換えページは「どう移るか」を知りたい人に答えます。乗り換えページには、手順・日数・持っていけるもの・切り替えの時期・費用を書き、比較ページからリンクします。" },
        { q: "他社の名前を出さないと、乗り換えの質問に答えられませんか？", a: "答えられます。「他社から」「今の事務所から」とまとめて書いても、手順・日数・持っていけるものは書けます。他社の名前を出す場合は、事実だけを、公式ページへのリンクと確認した日付付きで書き、景品表示法の比較広告の考え方に沿うようにします。" },
        { q: "今の会社の解約の条件も書いたほうがいいですか？", a: "相手の契約の中身なので、自社のページで断定しないほうが安全です。「今の契約書で解約予告の期間と違約金を確認してください」と書き、確認のしかたを案内します。" },
        { q: "乗り換え特典を出しても大丈夫ですか？", a: "出せますが、景品表示法の景品のルールが関わることがあります。申し込んだ人全員に渡す景品は、取引の価額が1,000円未満なら200円、1,000円以上なら取引の価額の10分の2が上限です（消費者庁）。値引きは景品類にあたらない場合もありますが、形によって変わるので、迷うときは専門家に確認してください。" },
        { q: "乗り換えページ用の構造化データはありますか？", a: "特別な型は必要ありません。Googleも、AI機能のための特別な構造化データは不要としています。事業者・サービス・料金の構造化データをふだんどおり出し、乗り換えのよくある質問はそのページだけのFAQとして出します。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定（llms.txtから外す、そのページだけのFAQ）、AIクローラ設定、AEOスコア、月1回の無料のAIチェックは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "乗り換えページを作れば、AIの答えに必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、乗り換えの手順と事実を自社サイトに正しく書き、AIの答えが合っているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOで乗り換えページのFAQやllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLC、BingはMicrosoft Corporationの商標です。WordPressはWordPress Foundationの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、MADX、Parse、GEORankers、Outline、Stackmatix、MaxAEO、GEORank、AI Strategic Insight、WeDesignLandingPages、Uravationは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "Switching Pages for AI Search: Steps, Timing, Data | Nurevo",
      description: "Write a switching page AI can use when people ask how to move from their current provider: steps and timing, what data comes with them, offer rules and WordPress steps.",
      h1: "Switching pages for AI search: how to answer \"how do I switch from my current provider?\"",
      lead: "When someone asks an AI assistant \"how do I change accountants?\" or \"if I move to another shop platform, can I bring my product data?\", it answers from pages that state the steps, the timing, what comes with you and what it costs. If your site has no such page, the assistant answers with generalities or with other sites' information. A good switching page answers in its first two or three sentences how long the move takes, what stops in between and what the customer must do themselves; it lays the steps out in a table, and it also says what does not transfer and who should not switch. If you offer a switching incentive, keep it within the premium rules of the country where you sell.",
      intro: [
        "Written December 2, 2026 (JST). The premium rules and the EU data rules are taken from the official pages linked in the text. This guide is not legal advice; check individual offers and contracts with a professional in the country where you sell.",
        "AI answers change from day to day and with the wording of the question. This guide helps AI answer switching questions with the correct facts from your own site; it does not guarantee that you will appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "A switching question is not a comparison question",
          paragraphs: [
            "\"What's the difference between A and B?\" is asked before someone decides. A switching question comes from someone who has nearly decided, and they want different facts: how many days it takes, whether anything stops in between, whether their data and history come with them, and when and by whom the current contract is cancelled. How to write comparisons is covered in [Comparison pages for AI search](/guide/comparison-pages-ai-search/); this guide stays with the steps of moving.",
            "Switching is not only about software. Accounting firms, tutoring schools, hair salons, web design and maintenance companies, and contract services such as cleaning or security all get \"I want to move from my current provider\" questions.",
          ],
          table: {
            head: ["Question type", "Example", "Facts the answer needs"],
            rows: [
              ["Steps and time", "\"How many days does it take to change website care provider?\"", "Steps, who does each, typical time"],
              ["What comes with you", "\"Can I move my product and customer data?\" \"How do I tell a new salon about my colour history?\"", "What transfers, what does not, in which format"],
              ["Timing", "\"Can I change accountants mid-year?\" \"Can my child move schools mid-term?\"", "Best time to switch, and what changes with timing"],
              ["Cost", "\"Is there a setup fee?\" \"Will I pay twice for a month?\"", "Setup fee (incl. tax), when the monthly fee starts"],
              ["What stops", "\"Will my site or shop go offline on the day?\"", "Downtime, and what keeps running"],
            ],
            caption: "The example questions illustrate this guide; they are not a measurement of how often each is asked.",
          },
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 2, 2026 we read eleven top-ranking Japanese and English articles for searches such as \"alternatives page AI citations\", \"migration page switching\" and their Japanese equivalents. The English guides ([GEORankers](${SRC.georankers}), [Parse](${SRC.parse}), [Outline](${SRC.outline}), [MADX](${SRC.madx}), [MaxAEO](${SRC.maxaeo}) and others) agree that an \"alternatives to X\" page should be fair, say who it is not for and show an update date, and we agree. Only one, [Pravin Kumar](${SRC.pravin}), is written for people mid-switch, and it argues for being honest about what does not transfer. In Japanese, [AI Strategic Insight](${SRC.aiStrategic}) sorts SaaS buyers' fear of data migration into three kinds and suggests content for each, while [GEORank](${SRC.georank}), [Uravation](${SRC.uravation}) and [WeDesignLandingPages](${SRC.wedesign}) cover how B2B SaaS gets into AI shortlists and how to build comparison tables.`,
            `None of them shows a concrete switching page with steps, timing and cost side by side. None covers the rules on switching incentives, data portability, or how to build the page in WordPress, and the examples are almost all SaaS. Some quote figures with no source, such as the conversion rates in [Stackmatix](${SRC.stackmatix}). This guide fills those gaps with an example page for a fictional website care company, facts to write by industry, primary sources for the premium and data rules, WordPress steps and a way to check the result.`,
          ],
        },
        {
          heading: "Seven facts a switching page should state",
          paragraphs: [
            "AI tends to answer in a form like \"about three weeks, with no downtime; you only need to give notice to your current provider yourself\". Ideally that sentence sits at the top of your page. With the seven facts below, your own page can answer most switching questions.",
          ],
          table: {
            head: ["Fact", "What to write", "Common mistake"],
            rows: [
              ["1. The answer up front", "Time, what stops, what the customer does", "\"Feel free to contact us\" and nothing else"],
              ["2. Steps", "Numbered, with who does each and typical time", "\"We handle everything\", hiding tasks only the customer can do"],
              ["3. What comes with you", "Data, history, domain, with formats (CSV etc.)", "\"Data migration supported\" without saying what moves"],
              ["4. What does not", "What will not transfer or changes shape", "Left out, so questions arrive after the switch"],
              ["5. Timing", "When to switch, and what changes with timing", "No mention of timing"],
              ["6. Cost", "Setup fee (incl. tax), start of monthly fee, date", "Old prices or expired offers left on the page"],
              ["7. Who should not switch", "Conditions where staying is better", "Missing, so the page reads as a pitch to everyone"],
            ],
          },
          after: [
            "Do not state your competitor's cancellation terms (notice period, early termination fees) as fact: they are in someone else's contract. Write \"check the notice period in your current contract\" and explain how to check.",
          ],
        },
        {
          heading: "Switching questions differ by industry",
          paragraphs: [
            "What people ask when switching depends on the industry. The table gives likely questions and the facts to put on the page. The most reliable way to build your own version is to collect the questions your customers actually ask in enquiries, first meetings and phone calls.",
          ],
          table: {
            head: ["Industry", "Likely switching questions", "Facts to write"],
            rows: [
              ["Accounting firm", "Can I change mid-year? What do I collect from my current firm?", "Best timing, a list of documents to collect (copies of past returns, bookkeeping data), whether the accounting software changes"],
              ["Tutoring school", "Can my child join mid-term? What about enrolment and materials fees?", "Mid-term joining, fees (incl. tax), whether the previous school's materials still work"],
              ["Hair salon", "How do I pass on my treatment history?", "What you ask at the first visit (dates of colour, perms, straightening), first-visit length"],
              ["Shop platform or SaaS", "Can I move products, customers and orders? Will the shop go offline?", "Data that moves and its format (CSV etc.), downtime, what does not move"],
              ["Web design or maintenance", "Who owns the domain and hosting? What about admin access?", "Items you check, handover time, that the site stays online"],
              ["Cleaning, security and other contracts", "Can you start before my current contract ends?", "Lead time, site visit, how an overlap with the old provider is handled"],
            ],
            caption: "These are examples of facts to write, not an explanation of any legal procedure in these industries.",
          },
        },
        {
          heading: "Example switching page (HTML)",
          paragraphs: [
            "Write the steps as an HTML table and list in the page body, not as an image or PDF. AI crawlers may not read text inside images, and parts drawn later by JavaScript can be empty in the HTML a crawler fetches. Below is an example for a fictional WordPress care company; prices and durations are for illustration only.",
          ],
          code: HTML_EN,
          after: [
            "Four things matter: two sentences of answer before the table; a \"Who\" column that separates the customer's tasks; a caption with the date and the word \"estimates\"; and an honest list of what does not transfer. In the WordPress block editor, the Table and List blocks produce this HTML as is.",
          ],
        },
        {
          heading: "Naming the provider people are leaving",
          paragraphs: [
            "A page titled \"Switching from Company X\" usually compares you with that company, so comparative advertising rules apply: claims must be substantiated, figures quoted accurately and the comparison fair. In Japan these come from the Consumer Affairs Agency, and the EU has its own directive; both are summarised in [Comparison pages for AI search](/guide/comparison-pages-ai-search/).",
          ],
          list: [
            "Use another company's name only to state facts. Do not use its logo or imply a partnership.",
            "When you state another company's features, prices or cancellation terms, link to its official page and give the date you checked. Leave out what you cannot verify.",
            "Instead of judgements such as \"Company X is hard to use\", write facts that help someone move, such as \"we import Company X's CSV export\".",
            "A page that says \"from another provider\" or \"from your current accountant\" without naming anyone can still answer switching questions well.",
          ],
        },
        {
          heading: "Switching incentives and premium rules",
          paragraphs: [
            "A \"gift for customers who switch\" can fall under premium rules. If you sell in Japan, the Consumer Affairs Agency defines premiums as goods, money or other economic benefits offered alongside a transaction as a means of attracting customers, and caps premiums given to every customer who signs up.",
          ],
          table: {
            head: ["Transaction value", "Maximum premium given to all customers"],
            rows: [
              ["Under JPY 1,000", "JPY 200"],
              ["JPY 1,000 or more", "20% of the transaction value"],
            ],
            caption: "Source: Consumer Affairs Agency, overview of premium regulation (Japan). Prize draws have separate caps.",
          },
          after: [
            `Source: [Consumer Affairs Agency: overview of premium regulation](${SRC.caaPremium}) (Japanese)`,
            `A discount may not count as a premium. In its Q&A (Q38), the agency treats selling JPY 5,500 of vouchers for JPY 5,000 as an economic benefit recognised as a discount under normal trade practice, not a premium ([Consumer Affairs Agency: premium regulation Q&A](${SRC.caaPremiumFaq}), Japanese). Whether a setup-fee waiver is a discount or a premium depends on its form, and the agency judges normal trade practice case by case, so check with a professional when unsure. Other countries have their own rules on incentives; check those where you sell.`,
            "AI sometimes drops an offer's conditions when it answers. Put the period (end date), eligibility and cap in one paragraph, and when the offer ends, mark it as ended with the date or remove it. An expired offer left on the page can be quoted as current.",
          ],
        },
        {
          heading: "What to say about taking data with you",
          paragraphs: [
            "For services that hold customer data (shop platforms, booking systems, accounting, CRM), \"can I leave with my data?\" is asked as often as \"can I bring it?\". A fair switching page covers both directions: what you import from other providers, and what customers can export when they leave you, and until when.",
          ],
          list: [
            "The kinds of data you can import (products, customers, orders, bookings, history) and the formats (CSV, JSON and so on).",
            "What will not transfer or will change shape (custom fields, image locations, reviews).",
            "What customers can export when they leave you, in which format, and for how long.",
            `If you process personal data of people in the EU, Article 20 of the GDPR gives them the right to receive data they provided, where processing is based on consent or contract and carried out by automated means, in a structured, commonly used and machine-readable format, and to transmit it to another controller, directly where technically feasible ([GDPR Article 20](${SRC.gdpr20})).`,
            `If you provide cloud services in the EU, the Data Act's switching rules also apply. Germany's Federal Network Agency summarises them: from January 12, 2027 no switching charges may be imposed; the transition period is in principle a maximum of 30 calendar days (the customer may extend it once); and data must remain retrievable for at least 30 calendar days after the switch ([Bundesnetzagentur: Data Act fact sheet](${SRC.dataAct})).`,
          ],
        },
        {
          heading: "Structured data: no special type for switching",
          paragraphs: [
            `Google says you do not need new machine-readable files, AI text files or special schema.org structured data to appear in AI Overviews or AI Mode ([Google: AI features and your website](${SRC.googleAi}), last updated December 10, 2025). What matters on a switching page is the table and lists in the body; structured data is support.`,
          ],
          list: [
            "Keep publishing your business (LocalBusiness or Organization) and services and prices (Service, Offer) as usual, matching the switching page.",
            "Do not put other companies' names or products in your page's structured data.",
            "Publish switching questions (\"who gives notice?\", \"how many days?\") as that page's own FAQ. Mixed into a site-wide FAQ, they appear on unrelated pages.",
          ],
        },
        {
          heading: "Building a switching page in WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (0.9.1 and later) keep working, with no duplicate structured data. Nurevo AEO renders everything on the server, so crawlers that never run JavaScript see it.`,
            "Create the switching page as a page, with a descriptive URL such as /switch/ and a heading like \"How to switch from your current provider\".",
            "Put a two-to-three-sentence answer at the top, then a Table block with the steps (step, who, time, cost). Put the date and \"estimates\" in the caption.",
            "Use a List block for what comes with the customer and what does not. If you hold customer data, also say what they can export when they leave and for how long.",
            "In the Nurevo AEO panel in the sidebar, enter questions and answers for this page, and place the Nurevo FAQ block set to \"This page's own questions\" (or the [nurevo_faq source=\"post\"] shortcode). They are published as FAQPage on this page only.",
            "As a page, it is listed in Nurevo AEO's /llms.txt. To group switching pages under their own heading, use the code below. /llms.txt is rebuilt when a page is saved.",
            "When a switching offer ends, unpublish its page or choose \"leave out of llms.txt\" in the page settings.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not built on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access. For prices see [Pricing pages for AI search](/guide/pricing-page-ai-search/), and for questions and answers see [FAQ pages for AI search](/guide/faq-page-ai-search/).",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "The first two or three sentences answer the time, what stops and what the customer does.",
            "The steps are an HTML table or list in the body, with who does each and typical time.",
            "Both what comes with the customer and what does not are written down.",
            "The best time to switch, and what changes with timing, is stated.",
            "The setup fee (incl. tax), the start of the monthly fee and the date are stated.",
            "The current provider's cancellation terms are not stated as fact; the page explains how to check them.",
            "Any named company is described with facts only, with source links and dates checked.",
            "Any switching offer has its period, eligibility and cap in one paragraph, and the premium rules were checked.",
            "The page has its own FAQ, and it appears in llms.txt.",
            "Who should not switch is written down.",
          ],
        },
        {
          heading: "Check the AI answers",
          paragraphs: [
            "Once the page is live, ask AI assistants what someone about to switch would ask. Use questions without your name, such as \"I want to change accountants in (area). What should I prepare?\", and questions with it, such as \"How long does switching to (your business) take? Can I bring my data?\". For the named questions, record whether the time, cost and transferable data match your page and whether the page is cited. Where they differ, find the page that carries the wrong information (an old page of yours, an expired offer, another site) and fix it.",
            "AI answers vary between runs, so ask the same questions several times over a period. Nurevo AEO's Free and Standard plans ask Perplexity three questions once a month, built from your business type and area (never your business name), and record whether your name or site appeared. The Pro plan (from USD 99 a month) adds beta AI visibility measurement with competitor comparison and trends (currently on Perplexity). Both look at samples of answers, not every answer. For Bing citations see [Bing Webmaster Tools AI performance](/guide/bing-webmaster-ai-performance/), and for measurement overall see [How to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Should a switching page be separate from a comparison page?", a: "Yes, we recommend it. A comparison page serves people still choosing; a switching page serves people who want to know how to move. Put the steps, timing, transferable data, best time to switch and cost on the switching page, and link to it from the comparison page." },
        { q: "Do I have to name competitors to answer switching questions?", a: "No. \"From another provider\" or \"from your current accountant\" still lets you state steps, timing and what transfers. If you do name a company, state facts only, with a link to its official page and the date you checked, in line with comparative advertising rules." },
        { q: "Should I describe my competitor's cancellation terms?", a: "It is safer not to state them as fact, since they are in someone else's contract. Write \"check the notice period and any early termination fee in your current contract\" and explain how to check." },
        { q: "Can I offer a gift to people who switch?", a: "Yes, but premium rules may apply. In Japan, premiums given to every customer are capped at JPY 200 for transactions under JPY 1,000 and at 20% of the transaction value from JPY 1,000 (Consumer Affairs Agency). A discount may not count as a premium, but it depends on the form, so check with a professional. Other countries have their own rules." },
        { q: "Is there structured data for switching pages?", a: "No special type is needed. Google says AI features need no special structured data. Publish your business, service and price data as usual, and publish switching questions as that page's own FAQ." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQ, llms.txt, per-page settings (leave out of llms.txt, a page's own FAQ), AI crawler settings, the AEO score and the monthly free AI check are all in the free plan. Paid plans add the always-current rule set (Standard, USD 20 a month) and beta AI visibility measurement (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will a switching page guarantee that AI mentions us?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is state the switching steps and facts correctly on your own site and keep checking that AI answers match." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check (no sign-up) shows your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up the switching page's FAQ and llms.txt for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, Google of Google LLC and Bing of Microsoft Corporation. WordPress is a trademark of the WordPress Foundation. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, MADX, Parse, GEORankers, Outline, Stackmatix, MaxAEO, GEORank, AI Strategic Insight, WeDesignLandingPages and Uravation are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This guide is not legal advice.",
    },
  },
};
