// Content page (industry: metalworking / contract machining job shops, B2B):
// how a shop that machines, fabricates or welds to the customer's drawing gets
// read correctly by AI when engineers and buyers ask conditional questions
// ("SUS304, φ200, 10 pieces, two weeks", "5-axis aluminium near Nagoya",
// "can you take a STEP file and quote in 2 days?"). The capability matrix
// (process × material × size × tolerance × lot × lead time), writing
// tolerances with the conditions they hold under (and the general tolerance
// class used when none is given), "in-house / partner / not offered", machine
// list translated into capability, quality documents wording, case studies
// under NDA, drawing intake and quotation, Nurevo's Service entries per
// process plus a filter that adds serviceType / areaServed, WordPress steps,
// measuring.
//
// Written 2026-12-06 17時 (JST). Kept apart from:
// manufacturer-product-spec-pages-ai-search (makers' own model pages: spec
// tables, standards, discontinued models), gated-content-whitepaper-ai-search,
// agency-pdf-to-html-ai-search, b2b-saas-ai-search, trade-show-exhibitor-ai-search.
//
// Product facts (plugin 0.9.2, readme.txt / nurevo-webmcp.php):
// - Site types Local business / Online shop / B2B / SaaS. B2B publishes an
//   Organization (business_type may refine it); local business publishes
//   LocalBusiness (or the configured schema.org type) with address/hours.
// - Hand-entered services: name, description, page URL, category, minutes,
//   software checkbox -> Service nodes with provider -> business @id, in
//   $bundle['extra'] with @id "<page>/#nurevo-service-N".
// - Filter webmcp_canary_schema_graph ($bundle['core'], ['extra'], ['org_id']).
// - llms.txt: 30 most recently modified published pages/posts; B2B type adds
//   pricing, case study and FAQ pages; webmcp_canary_llms_txt_lines to add.
// - FAQ block / [nurevo_faq]: FAQPage only on pages that show the questions.
// - SEO SIMPLE PACK / VK All in One Expansion Unit coexistence since 0.9.1.
// - Pro AI visibility measurement: Perplexity (ChatGPT once configured).
//
// Outside facts (2026-12-06):
// - JIS B 0405-1991 general tolerances, classes f (精級), m (中級), c (粗級),
//   v (極粗級): Miki Pulley's excerpt page.
// - MONOist 2025-06-12 p.2: Technoport survey (May 2024), 54.1% use search
//   engines to find outsourcing suppliers (cited as reported by MONOist).
// - Google AI features page, OpenAI crawlers and publishers FAQ (utm_source=
//   chatgpt.com): as cited in manufacturer-product-spec-pages-ai-search.
// Top articles read (2026-12-06): JA uravation 金属加工・町工場 (2026-10-06),
// 0120 製造業のAIO (07-16, upd 12-04), 仁頼 製造業のLLMO (05-27, upd 12-03),
// ビジネス+IT 185554 / 185553 (06-10 / 06-08, members-only, opening only);
// EN Bootstrap Creative (08-17, upd 11-24), Catalyst Connection (2025-12-04),
// Xometry (2025-08-04, upd 09-10), Texta machine shops (upd 2025-03),
// heattreat.net / MTI (02-19), Paperless Parts (gated webinar page).
// webtan PR and industrynet returned errors (not read).
// Not stated on purpose: vendor/unsourced statistics (zero-click shares,
// review-count thresholds, inquiry uplift), market prices for machining,
// legal rules on trade secrets.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  service: "https://schema.org/Service",
  serviceType: "https://schema.org/serviceType",
  areaServed: "https://schema.org/areaServed",
  jisGeneral: "https://www.mikipulley.co.jp/en/resources/standards-general-tolerances",
  monoist: "https://monoist.itmedia.co.jp/mn/articles/2506/12/news004_2.html",
  uravation: "https://uravation.com/llmo/kinzoku-kakou-machikouba-llmo-taisaku/",
  aio0120: "https://0120.co.jp/blog/aio-144/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/27/manufacturing-llmo-ai-suppliers/",
  bootstrap: "https://bootstrapcreative.com/structure-manufacturing-website-ai-search/",
  catalyst: "https://blog.catalystconnection.org/from-shop-floor-to-ai-search-results-ai-visibility-tips-for-manufacturers",
  xometry: "https://www.xometry.com/resources/shop-tips/5-ways-optimize-machine-shop-website-seo-discoverability/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/shopping/machine-shops",
};

const TABLE_JA = `<!-- 加工の種類ごとのページに置く「加工できる範囲」の表（値は例） -->
<table>
  <caption>マシニング加工で対応できる範囲（2026年12月 時点）</caption>
  <thead>
    <tr><th>項目</th><th>対応できる範囲</th><th>条件・備考</th></tr>
  </thead>
  <tbody>
    <tr><td>最大ワーク寸法</td><td>X 1,000 × Y 500 × Z 450 mm</td><td>質量 500 kg まで</td></tr>
    <tr><td>材質</td><td>S45C、SS400、SUS304、SUS316、A5052、A7075、C3604</td><td>チタン・インコネルは要相談</td></tr>
    <tr><td>寸法公差</td><td>±0.01 mm まで</td><td>アルミ・100 mm 以下の部位。指示のない寸法は JIS B 0405 m級</td></tr>
    <tr><td>表面粗さ</td><td>Ra 0.8 まで</td><td>研削は協力会社</td></tr>
    <tr><td>数量</td><td>1個〜300個</td><td>月産1,000個以上は要相談</td></tr>
    <tr><td>納期の目安</td><td>図面受領から10営業日</td><td>材料の在庫・表面処理の有無で変わる</td></tr>
    <tr><td>表面処理</td><td>アルマイト・無電解ニッケルめっき</td><td>協力会社で処理し、一括で納品</td></tr>
  </tbody>
</table>`;

const TABLE_EN = `<!-- A "what we can machine" table for each process page (values are examples) -->
<table>
  <caption>CNC milling capability (as of December 2026)</caption>
  <thead>
    <tr><th>Item</th><th>Range we handle</th><th>Conditions / notes</th></tr>
  </thead>
  <tbody>
    <tr><td>Max. part size</td><td>X 1,000 × Y 500 × Z 450 mm</td><td>Up to 500 kg</td></tr>
    <tr><td>Materials</td><td>Carbon steel (S45C), mild steel (SS400), stainless 304/316, aluminium 5052/7075, free-cutting brass</td><td>Titanium and Inconel on request</td></tr>
    <tr><td>Dimensional tolerance</td><td>Down to ±0.01 mm</td><td>Aluminium, features up to 100 mm. Untoleranced dimensions to ISO 2768-m / JIS B 0405 class m</td></tr>
    <tr><td>Surface roughness</td><td>Down to Ra 0.8</td><td>Grinding by a partner shop</td></tr>
    <tr><td>Quantity</td><td>1 to 300 pieces</td><td>1,000+ per month on request</td></tr>
    <tr><td>Typical lead time</td><td>10 business days from drawing</td><td>Depends on material stock and finishing</td></tr>
    <tr><td>Finishing</td><td>Anodizing, electroless nickel plating</td><td>Done by partner shops, delivered as one order</td></tr>
  </tbody>
</table>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します（Nurevo 0.9.2）。
// Nurevo の設定で入れた「サービス」（加工の種類ごと）に、
// 加工の分類（serviceType）と対応地域（areaServed）を足す例です。
// 名前は設定画面のサービス名と同じにします。本文に書いた内容だけを出します。
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    $extra = array(
        'マシニング加工' => array('type' => 'CNC machining', 'area' => '日本'),
        '旋盤加工'       => array('type' => 'CNC turning',   'area' => '日本'),
        '溶接・製缶'     => array('type' => 'Welding and fabrication', 'area' => '愛知県'),
    );
    foreach ($bundle['extra'] as $i => $node) {
        if (($node['@type'] ?? '') !== 'Service' || !isset($extra[$node['name'] ?? ''])) {
            continue;
        }
        $add = $extra[$node['name']];
        $bundle['extra'][$i]['serviceType'] = $add['type'];
        $bundle['extra'][$i]['areaServed']  = $add['area'];
    }
    return $bundle;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin (Nurevo 0.9.2).
// Adds a service type and the area served to the services entered in
// Nurevo's settings (one per process). Names must match the service names in
// Settings. Publish only what the page text also says.
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    $extra = array(
        'CNC milling'             => array('type' => 'CNC machining', 'area' => 'United States'),
        'CNC turning'             => array('type' => 'CNC turning',   'area' => 'United States'),
        'Welding and fabrication' => array('type' => 'Welding and fabrication', 'area' => 'Ohio'),
    );
    foreach ($bundle['extra'] as $i => $node) {
        if (($node['@type'] ?? '') !== 'Service' || !isset($extra[$node['name'] ?? ''])) {
            continue;
        }
        $add = $extra[$node['name']];
        $bundle['extra'][$i]['serviceType'] = $add['type'];
        $bundle['extra'][$i]['areaServed']  = $add['area'];
    }
    return $bundle;
});`;

const FOOT_JA = "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google、Google 検索はGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。記事中の他社名は、各社の記事の内容を説明するためにだけ使っています。Nurevoはこれらの企業・団体と提携・承認関係にありません。記事中の寸法・公差・数量・納期の値はすべて説明のための例です。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Google Search of Google LLC. WordPress is a trademark of the WordPress Foundation. Other company names are used only to describe what their articles say. Nurevo is not affiliated with or endorsed by these companies or organizations. All sizes, tolerances, quantities and lead times in this guide are examples.";

export default {
  slug: "contract-machining-job-shop-ai-search",
  targetQueries: [
    "金属加工 AI検索 対策",
    "受託加工 町工場 LLMO",
    "加工会社 ChatGPT 外注先 探す",
    "machine shop AI search optimization",
    "job shop ChatGPT visibility capabilities",
    "contract manufacturing GEO tolerances materials",
  ],
  related: ["manufacturer-product-spec-pages-ai-search", "gated-content-whitepaper-ai-search", "trade-show-exhibitor-ai-search", "b2b-saas-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "金属加工・受託加工のAI検索対策：加工・材質・公差・ロットの書き方 | Nurevo",
      description: "AIは「SUS304でφ200、10個を2週間」のような条件で加工先を探します。加工の種類ごとに、材質・寸法・公差・数量・納期と、自社か協力会社かを本文に書く手順をまとめました。",
      h1: "金属加工・受託加工のAI検索対策：加工の種類・材質・公差・ロット・納期をAIに正しく読ませる手順",
      lead: "図面どおりに加工する会社がAIの答えで候補に入るかは、「どの加工を、どの材質で、どの大きさ・精度・数量まで、何日で」できるかが、加工の種類ごとのページに文字で書かれているかでほぼ決まります。設計や購買の担当者は ChatGPT や Perplexity に「SUS304 で φ200 の旋盤加工を10個、2週間で頼める会社」のような条件つきで聞くので、「精密加工ならお任せください」と設備の写真だけのサイトは、条件に合うかを判断する材料がありません。この記事では、加工できる範囲の表の作り方、公差の条件の書き方、自社でやること・協力会社に出すこと・やらないことの書き分け、品質書類、守秘義務のある事例の書き方、図面の受付、構造化データ、WordPress での手順をまとめます。AIの回答は日によって変わり、出典になる保証はありませんが、「読めないから候補に入らない」原因はサイトの側でなくせます。",
      intro: [
        "作成日：2026年12月6日（JST）。普通公差の等級は JIS B 0405-1991 の抜粋ページで、Nurevo の仕様はプラグイン 0.9.2 の readme とコードで、2026年12月6日に確かめました。記事中の寸法・公差・数量・納期・設備の値はすべて説明のための例です。",
        "この記事は、旋盤・マシニング・板金・溶接・研削など、お客さまの図面で部品を作る受託加工の会社に絞ります。自社製品の型番ページは[製造業の製品ページの記事](/guide/manufacturer-product-spec-pages-ai-search)、展示会の出展ページは[展示会の記事](/guide/trade-show-exhibitor-ai-search)、資料請求の前に何を出すかは[ホワイトペーパーの記事](/guide/gated-content-whitepaper-ai-search)にまとめました。",
      ],
      sections: [
        {
          heading: "加工先を探す質問は「条件の組み合わせ」",
          paragraphs: [
            "外注先を探す手段として検索は以前から大きく、MONOist の記事はテクノポートの2024年5月の調査として、外注先を探すときに検索エンジンを使う人が54.1%だったと紹介しています（[MONOist](" + SRC.monoist + ")）。同じ調べものをAIにすると、加工方法・材質・寸法・精度・数量・納期・地域がひとつの質問に入ります。答えに必要なのは「この会社はこの条件の仕事を受けられるか」を判断できる事実です。",
          ],
          table: {
            head: ["質問の例", "答えに必要な事実", "よくある欠け"],
            rows: [
              ["「SUS304 で φ200 の旋盤加工を10個、2週間で」", "旋盤の最大加工径・材質・数量の範囲・納期の目安", "設備名だけで、加工できる大きさがない"],
              ["「アルミの5軸加工ができる会社 名古屋」", "5軸加工の有無・材質・所在地と対応地域", "所在地が会社概要の画像の中"],
              ["「±0.005 の公差を出せる？」", "どの材質・大きさ・部位でどこまでの公差か", "「高精度」「ミクロン単位」とだけ書いている"],
              ["「1個から頼める？」「月1,000個は？」", "受けられる数量の範囲と、試作・量産の区別", "「小ロットから量産まで」とだけ書いている"],
              ["「めっきまで一括で頼める？」", "表面処理・熱処理を自社でやるか、協力会社に出すか", "一貫生産とだけあり、どこまで自社か分からない"],
              ["「STEP で送って、見積もりは何日？」", "受け付けるファイル形式・回答の目安・守秘義務契約", "「お気軽にお問い合わせ」だけ"],
            ],
          },
          after: [
            "どれも答えは「受けられる・受けられない・相談」と、その条件です。会社の想いや沿革より、条件に照らせる数字を、加工の種類ごとのページの最初に置くことが大事です。",
          ],
        },
        {
          heading: "上位の記事を読んで分かった、足りない点",
          paragraphs: [
            "この記事を書く前に、「金属加工 AI検索 対策」「町工場 LLMO」「machine shop AI search」「contract manufacturer GEO」などで上位の記事を日本語・英語あわせて13本選び、11本を読みました（2本は取得エラー）。[Uravation の記事](" + SRC.uravation + ")は「対応可能」を判定の状態に分ける考え方や、設備表を加工能力に言い換える方法、公開前のテストまで詳しく、日本語では最もよくまとまっています。英語の [Bootstrap Creative の記事](" + SRC.bootstrap + ")は、AIのクローラーが読めるかの確認と、質問を決めて測る方法を手順で書いています。そのうえで、共通して足りなかったのは次の点です。",
          ],
          list: [
            "公差を「どの材質・大きさ・部位で」出せるかという条件の書き方と、指示のない寸法の普通公差の扱いがない",
            "表面処理・熱処理などを協力会社に出す場合の書き分けがなく、「一貫生産」がAIに「自社で全部できる」と要約されうる点に触れていない",
            "構造化データは型の名前を並べるだけで、加工の種類ごとの Service を実際に出す例がない（例：[0120 の記事](" + SRC.aio0120 + ")、[仁頼の記事](" + SRC.jinrai + ")）",
            "WordPress で加工の種類ごとのページを作る手順がない（[Xometry の記事](" + SRC.xometry + ")は WordPress をすすめる専門家の発言の紹介だけ）",
            "数字の多くが出典のない値か売り手の事例で（例：[Texta の記事](" + SRC.texta + ")の「レビュー100件以上」、[Catalyst Connection の記事](" + SRC.catalyst + ")の問い合わせ37%増は顧客名も出典もない）、自社で確かめる方法が弱い",
          ],
        },
        {
          heading: "ページの単位：加工の種類ごとに1ページ＋対応表",
          paragraphs: [
            "「事業内容」の1ページに旋盤・マシニング・溶接・板金をまとめると、AIはどの数字がどの加工のものかを読み違えることがあります。主な加工の種類ごとに1ページを作り、トップページか「加工の対応表」のページに、加工×材質の表を置いてリンクします。",
          ],
          table: {
            head: ["ページ", "最初に書くこと", "避けたい書き方"],
            rows: [
              ["旋盤加工", "最大加工径・長さ、材質、公差の目安、数量、納期の目安", "「NC旋盤◯台保有」だけ"],
              ["マシニング・5軸加工", "最大ワーク寸法・質量、軸数、材質、公差・面粗さの目安", "機械の写真と型式だけ"],
              ["板金・溶接・製缶", "板厚の範囲、溶接の方法と材質、最大の大きさ、資格者の有無", "「溶接全般」"],
              ["研削・仕上げ", "平面・円筒などの種類、面粗さ、寸法の範囲", "「鏡面仕上げ可」とだけ"],
              ["加工の対応表", "加工×材質の表（◯：自社、△：相談、協：協力会社、×：対応外）", "◯だけを並べる"],
              ["図面・見積もりの受付", "ファイル形式、回答の目安、守秘義務、1個からの可否", "フォームだけ"],
            ],
          },
          after: [
            "所在地と対応地域（「全国から図面を受け付け、配送で納品」「引き取り・持ち込みは愛知県内」など）も、会社概要とあわせて文字で書きます。「近くの加工会社」を聞かれたときの材料になります。",
          ],
        },
        {
          heading: "「加工できる範囲」の表の書き方：値と条件を分ける",
          paragraphs: [
            "加工の種類ごとのページに、受けられる範囲を表で書きます。画像やPDFにせず、HTMLの表にします。大事なのは、公差や面粗さを「最良の値」だけで書かず、どの条件でその値なのかを横に書くことです。条件のない「±0.005mm」は、AIが「どんな部品でも±0.005mm」と答える材料になってしまいます。",
          ],
          list: [
            "寸法は「最大ワーク寸法」「最大加工径×長さ」「板厚の範囲」のように、加工できる大きさで書く（機械のストロークのままにしない）",
            "公差は、材質・大きさ・部位の条件をつけて書く。図面に指示のない寸法は、どの普通公差で仕上げるか（JIS B 0405 の f・m・c・v の等級など。[JIS B 0405 の抜粋](" + SRC.jisGeneral + ")）を書くと、見積もりの前の確認が減る",
            "材質は、一般名と JIS の記号の両方で書く（ステンレス SUS304、アルミ A5052 など）。AIは両方の言い方で聞かれる",
            "数量は「1個〜300個」のような範囲で。試作と量産で窓口や納期が違うなら分けて書く",
            "納期は「図面受領から◯営業日が目安」と、変わる条件（材料の在庫・表面処理）を添える",
            "表の上に「◯年◯月時点」と書き、設備を入れ替えたら同じ日に直す",
          ],
          code: TABLE_JA,
        },
        {
          heading: "自社・協力会社・対応外を書き分ける",
          paragraphs: [
            "受託加工では、めっき・熱処理・塗装などを協力会社に出して一括で納めることがよくあります。お客さまにとっては便利な強みですが、「一貫生産」とだけ書くと、AIが「熱処理も自社工場で行っている」と答えることがあります。自社の工程と協力会社の工程を分けて書けば、強みはそのままで、事実と違う答えを防げます。",
          ],
          table: {
            head: ["書き方", "意味", "向いている場面"],
            rows: [
              ["自社で加工", "自社の工場・設備で行う", "主な加工の種類"],
              ["協力会社で対応（一括で納品）", "窓口と品質の確認は自社、工程は外", "めっき・熱処理・塗装など"],
              ["相談", "条件によって受けられる", "難削材・大型品・短納期"],
              ["対応していない", "受けていない", "鋳造・樹脂成形など、よく聞かれるがやらないこと"],
            ],
          },
          after: [
            "「対応していない」を書くのは損に見えますが、AIが条件に合わない会社として外してくれるので、合わない問い合わせが減ります。やらない加工の紹介先（取引のある協力会社）があるなら、その旨を書いてもかまいません。",
          ],
        },
        {
          heading: "設備一覧は「何ができるか」に言い換える",
          paragraphs: [
            "設備一覧はAIにとっても大事な材料ですが、メーカー名と型式だけでは、加工できる大きさや精度に結びつきません。設備の表に「この機械で何ができるか」の列を足します。",
          ],
          list: [
            "列の例：設備の種類／メーカー・型式／台数／加工できる大きさ（ストロークではなくワーク寸法）／主な用途",
            "測定機（三次元測定機・表面粗さ計など）も並べ、「どの寸法を何で測るか」を1行添える",
            "古い設備を手放したら、その日のうちに表から消す。AIは残った表から答える",
          ],
        },
        {
          heading: "品質と書類：持っているものを、範囲つきで",
          paragraphs: [
            "購買の担当者は「ミルシート（材料の検査証明書）は出せる？」「検査成績書は付く？」「ISO 9001 は？」と聞きます。答えられるように、出せる書類と条件を書きます。ISO 9001 は会社の品質マネジメントシステムの認証で、個々の部品の精度を保証するものではないので、「ISO 9001 認証取得（対象：◯◯工場の機械加工）」のように範囲を書き、製品が認証を受けたように見える書き方は避けます。",
          ],
          table: {
            head: ["書類・認証", "書いておくこと"],
            rows: [
              ["ISO 9001 などの認証", "認証の範囲（事業所・工程）、認証機関、有効期限"],
              ["検査成績書", "標準で付くか、依頼があれば付けるか、測定機"],
              ["ミルシート", "材料の仕入れ先から取り寄せられるか、費用の有無"],
              ["溶接の資格", "資格の種類と人数（個人名は不要）"],
              ["守秘義務契約", "図面を受け取る前に結べるか、ひな形の有無"],
            ],
          },
        },
        {
          heading: "守秘義務のある加工事例の書き方",
          paragraphs: [
            "受託加工の事例は、お客さまの名前や図面を出せないことがほとんどです。それでも、AIが「この会社はこういう仕事を受けた実績がある」と判断できる事実は、名前を出さずに書けます。",
          ],
          list: [
            "業界と用途（「半導体製造装置のフレーム部品」）",
            "材質・大きさ・数量（「A5052、500×300mm、20個」）",
            "難しかった点と解決（「薄肉で反りやすいため、加工の順番と固定方法を変えて平面度0.05mmに収めた」）",
            "納期（「図面受領から8営業日」）",
            "写真はお客さまの許可を取ったものだけ。許可がなければ、形が分からない部分写真か、写真なし",
          ],
          after: [
            "1つの事例を1ページか、加工の種類のページの中の小見出しにし、同じ書式でそろえると、AIが事例同士を比べて読みやすくなります。",
          ],
        },
        {
          heading: "図面の受付と見積もりの流れを文字で書く",
          paragraphs: [
            "「見積もりは何日？」「図面がなくても相談できる？」は、AIによく聞かれる質問です。問い合わせフォームの上に、次の事実を書きます。",
          ],
          list: [
            "受け付けるファイル形式（2D：PDF・DXF、3D：STEP・IGES など）と、手書きのスケッチや現物からの相談の可否",
            "見積もりの回答の目安（「通常2営業日、複雑なものは相談」）",
            "守秘義務契約を先に結べるか",
            "1個からの可否、最低の金額があるか（決まっていれば）",
            "送ってほしい情報（材質・数量・希望納期・表面処理・公差の指示）",
          ],
        },
        {
          heading: "構造化データ：加工の種類ごとの Service",
          paragraphs: [
            "Google は、AI機能に出るために特別な構造化データは要らないとしています（[Google：AI 機能とウェブサイト](" + SRC.googleAiJa + ")）。構造化データは、本文に書いた事実を機械が取り違えにくくする補いです。受託加工の会社なら、会社を1つ（Organization か LocalBusiness）、加工の種類ごとに [Service](" + SRC.service + ") を1つずつ出し、Service から会社を provider で指す形が素直です。",
          ],
          list: [
            "Nurevo は、サイトの種類が「B2B / SaaS」なら会社を Organization として、「Local business」なら LocalBusiness（または設定した schema.org の型）として、住所・電話・営業時間とともに出す",
            "設定画面の「サービス」に、加工の種類ごとに名前・1文の説明・そのページのURL・カテゴリーを入れると、それぞれが Service になり、会社を provider として指す",
            "説明の1文には、材質と大きさ・数量の範囲を入れる（例：「SUS・アルミ・鉄の旋盤加工。φ5〜φ300、1個〜500個」）",
            "加工の分類（[serviceType](" + SRC.serviceType + ")）や対応地域（[areaServed](" + SRC.areaServed + ")）を足したいときは、次のフィルターで Nurevo の Service に追加できる",
          ],
          after: [
            "全国から図面を受けるなら「B2B / SaaS」、工場への持ち込みや近くのお客さまが中心なら「Local business」が合います。どちらでも、構造化データの値は本文と同じにし、本文にない公差や認証を構造化データだけに書かないでください。",
          ],
          code: PHP_JA,
        },
        {
          heading: "WordPress での手順",
          list: [
            "1. 主な加工の種類ごとに固定ページを作る（例：/machining/turning/、/machining/milling/）",
            "2. 各ページの最初に、1文の要約と「加工できる範囲」の表を置く（上の表の例をブロックエディターの「テーブル」ブロックで作れる）",
            "3. 自社・協力会社・対応外を分けた「加工の対応表」のページを作り、各ページからリンクする",
            "4. 設備一覧に「加工できる大きさ」「主な用途」の列を足す",
            "5. 図面・見積もりの受付ページに、ファイル形式・回答の目安・守秘義務契約を書く",
            "6. Nurevo の設定でサイトの種類を選び、「サービス」に加工の種類ごとの名前・説明・URLを入れる。必要なら上のフィルターで serviceType・areaServed を足す",
            "7. よく聞かれる質問（1個からの可否・見積もりの日数・図面なしの相談）は、Nurevo の投稿ごとのパネルにそのページのQ&Aとして入れ、Nurevo FAQ ブロックで表示する（表示した質問だけが FAQPage になる）",
            "8. Nurevo の llms.txt は、公開中の固定ページと投稿を更新の新しい順に30件まで並べる。加工のページがそこから外れる場合は webmcp_canary_llms_txt_lines フィルターで足す",
          ],
          after: [
            "robots.txt で OAI-SearchBot や PerplexityBot を止めていないかも確かめてください（[OpenAI：クローラーの概要](" + SRC.openaiBots + ")、[robots.txt の記事](/guide/robots-txt-ai-crawlers)）。",
          ],
        },
        {
          heading: "効果の測り方：条件つきの質問で記録する",
          paragraphs: [
            "受託加工の問い合わせは図面がそろってから来るので、AIで調べた人が後日メールや電話で来ることも多くあります。訪問数だけでなく、次の4つを月ごとに並べます。",
          ],
          table: {
            head: ["見るもの", "どこで見るか", "読み方"],
            rows: [
              ["決めた質問へのAIの答え", "加工×材質×大きさ×地域の質問を5〜10問、月に1回聞いて答えと出典URLを記録", "自社が候補に出るか、加工できる範囲が正しく書かれているか"],
              ["AIからの訪問", "GA4 の参照元（chatgpt.com・perplexity.ai など）", "ChatGPT の検索からの訪問には utm_source=chatgpt.com が付く（[OpenAI：パブリッシャー向けFAQ](" + SRC.openaiFaq + ")）"],
              ["図面つきの問い合わせ", "フォームの添付の有無、受付ページの表示回数", "条件に合う問い合わせが増えたか、合わない問い合わせが減ったか"],
              ["「何で知りましたか」", "フォームに「AI（ChatGPTなど）」の選択肢を足す", "サイトを経由しない認知も拾える"],
            ],
          },
          after: [
            "AIの回答は日によって変わるので、1回の結果ではなく記録の並びで判断してください。Nurevo の Pro プラン（月14,800円〜）では、決めた質問への Perplexity での登場率を定期的に計測できます（ChatGPT は設定され次第）。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめました。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "主な加工の種類ごとに、1つずつページがある",
            "各ページの最初に、1文の要約と「加工できる範囲」の表がある",
            "寸法は機械のストロークではなく、加工できる大きさで書いている",
            "公差・面粗さに、材質・大きさ・部位の条件がついている",
            "図面に指示のない寸法の普通公差を書いている",
            "自社・協力会社・相談・対応外を分けて書いている",
            "品質の認証は範囲と有効期限つきで、出せる書類と条件を書いている",
            "事例は名前を出さずに、業界・材質・大きさ・数量・難しかった点・納期を書いている",
            "図面の形式・見積もりの日数・守秘義務契約が受付ページに書いてある",
            "構造化データの値が本文と同じで、条件つきの質問へのAIの答えを月ごとに記録している",
          ],
        },
      ],
      faqs: [
        { q: "加工の価格を公開しないとAIに出ませんか？", a: "受託加工は図面ごとに価格が変わるので、公開していない会社がほとんどです。価格がなくても、加工の種類・材質・大きさ・公差・数量・納期の範囲が本文にあれば、条件に合う会社として答えの材料になります。見積もりの回答の目安と、価格が何で変わるかを書いておくと、AIが正しく説明できます。" },
        { q: "公差を書くと、その精度を保証したことになりませんか？", a: "「どの材質・大きさ・部位で、どこまでが目安か」を書き、図面ごとに確認する旨を添えれば、条件のない保証のようには読まれにくくなります。条件をつけずに最良の値だけを書くほうが、AIに「どんな部品でもその精度」と要約されやすく危険です。" },
        { q: "協力会社に出している工程は書かないほうがよいですか？", a: "書いたほうが安全です。「一貫生産」とだけ書くと、AIが「熱処理も自社で行う」と答えることがあります。「めっきは協力会社で処理し、一括で納品」と書けば、一括で頼めるという強みはそのまま伝わります。" },
        { q: "お客さまの名前が出せない事例でも意味がありますか？", a: "あります。業界・用途・材質・大きさ・数量・難しかった点・納期を書けば、AIが「こういう仕事の実績がある会社」と判断する材料になります。写真は許可を取ったものだけにしてください。" },
        { q: "設備一覧はそのまま載せていればよいですか？", a: "メーカー名と型式だけでは、加工できる大きさや精度に結びつきません。「加工できる大きさ」「主な用途」の列を足し、手放した設備はすぐに消してください。" },
        { q: "サイトの種類は「B2B / SaaS」と「Local business」のどちらがよいですか？", a: "全国から図面を受けて配送で納めるなら「B2B / SaaS」、工場への持ち込みや近くのお客さまが中心なら「Local business」が合います。どちらでも、加工の種類ごとのサービスを Service として出せます。" },
        { q: "SEO SIMPLE PACK や VK All in One Expansion Unit と一緒に使えますか？", a: "Nurevo 0.9.1 から、どちらとも構造化データが重ならない形で併用できます。ページのソースで application/ld+json を見て、会社のデータが1つだけ出ているかを確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "加工のページがAIに読める形か確かめる",
        body: "無料チェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの設定の状態が分かります。WordPressなら無料のプラグインで、会社の情報・加工の種類ごとのサービス・FAQを構造化データにし、llms.txt を出せます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "Machine Shops and Job Shops in AI Search | Nurevo",
      description: "AI finds machine shops by condition: 304 stainless, 200 mm diameter, 10 parts in two weeks. Put material, size, tolerance, quantity and lead time on each process page.",
      h1: "Machine shops and contract machining in AI search: getting processes, materials, tolerances, quantities and lead times read correctly",
      lead: "Whether a shop that machines to customer drawings becomes a candidate in AI answers depends largely on one thing: does each process page say in text which work it takes, in which materials, up to what size, precision and quantity, and how fast? Engineers and buyers ask ChatGPT and Perplexity things like \"a shop that can turn 10 parts in 304 stainless, 200 mm diameter, within two weeks\", so a site that says \"precision machining is our specialty\" next to photos of machines gives AI nothing to check those conditions against. This guide covers the capability table, how to state tolerances with their conditions, separating in-house work from partner work and work you don't take, quality documents, case studies under NDA, drawing intake, structured data and the WordPress steps. AI answers change from day to day and nothing guarantees a citation, but you can remove the reason you are never considered: AI simply can't read what you can make.",
      intro: [
        "Written December 6, 2026 (JST). General tolerance classes were checked against an excerpt of JIS B 0405-1991, and Nurevo's behaviour against the plugin 0.9.2 readme and code, both on December 6, 2026. All sizes, tolerances, quantities, lead times and machines in this guide are examples.",
        "This guide is for job shops that turn, mill, cut, bend, weld or grind parts to the customer's drawing. For a manufacturer's own model pages, see [the product spec pages guide](/guide/manufacturer-product-spec-pages-ai-search). For exhibitor pages, see [the trade show guide](/guide/trade-show-exhibitor-ai-search). For what to publish before a lead form, see [the gated content guide](/guide/gated-content-whitepaper-ai-search).",
      ],
      sections: [
        {
          heading: "Buyers ask with a stack of conditions",
          paragraphs: [
            "Search has long been a main way to find suppliers: MONOist reports a May 2024 Technoport survey in Japan in which 54.1% of respondents used search engines to find outsourcing partners ([MONOist](" + SRC.monoist + "), Japanese). When the same research moves to AI, process, material, size, precision, quantity, lead time and location all go into one question. The answer needs facts that show whether your shop can take that job.",
          ],
          table: {
            head: ["Example question", "Facts the answer needs", "What's often missing"],
            rows: [
              ["\"Turn 10 parts in 304 stainless, 200 mm diameter, in two weeks?\"", "Max. turning diameter, materials, quantity range, typical lead time", "Machine names, but no part sizes"],
              ["\"5-axis aluminium machining near Cleveland?\"", "Whether you do 5-axis, materials, location and area served", "The address is only in an image"],
              ["\"Can you hold ±0.005 mm?\"", "Which tolerance, on which material, size and feature", "Only \"high precision\" or \"micron-level\""],
              ["\"One-offs? 1,000 a month?\"", "Quantity range, and prototype vs. production", "Only \"from prototypes to production\""],
              ["\"Can you handle plating too?\"", "Whether finishing and heat treatment are in-house or by partners", "Only \"one-stop shop\""],
              ["\"Can I send a STEP file? How fast is a quote?\"", "Accepted file formats, quote turnaround, NDA", "Only \"Contact us\""],
            ],
          },
          after: [
            "Every answer here is \"yes, no or ask\" plus the conditions. Numbers that can be checked against a request belong at the top of each process page, ahead of your history and mission.",
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            "Before writing this, we picked 13 top-ranking articles in English and Japanese for queries such as \"machine shop AI search optimization\", \"contract manufacturer GEO\" and their Japanese equivalents, and read 11 (two returned errors). [Bootstrap Creative's article](" + SRC.bootstrap + ") walks through checking AI crawler access and measuring with a fixed set of prompts. In Japanese, [Uravation's article](" + SRC.uravation + ") is the most thorough: it splits \"we can do it\" into feasibility states, translates machine lists into capabilities and tests pages before publishing. The common gaps were:",
          ],
          list: [
            "No way to state tolerances with the material, size and feature they hold for, and nothing on the general tolerance class used for untoleranced dimensions",
            "No guidance on work sent out to partner shops, and no warning that \"one-stop shop\" can be summarized by AI as \"does everything in-house\"",
            "Structured data is a list of type names; none shows Service output per process (e.g. [0120](" + SRC.aio0120 + ") and [Jinrai](" + SRC.jinrai + "), both Japanese)",
            "No WordPress steps for process pages ([Xometry's article](" + SRC.xometry + ") only quotes an expert recommending WordPress)",
            "Many figures are unsourced or vendor anecdotes (the \"100+ verified reviews\" in [Texta's page](" + SRC.texta + "), the unnamed client's 37% inquiry increase in [Catalyst Connection's article](" + SRC.catalyst + ")), and there is little on measuring it yourself",
          ],
        },
        {
          heading: "Page structure: one page per process, plus a capability matrix",
          paragraphs: [
            "Put turning, milling, welding and sheet metal on one \"What we do\" page and AI can attach a number to the wrong process. Give each main process its own page, and link to them from a process-by-material matrix on the home page or a \"Capabilities\" page.",
          ],
          table: {
            head: ["Page", "What goes first", "What to avoid"],
            rows: [
              ["CNC turning", "Max. diameter and length, materials, typical tolerance, quantity, lead time", "Only \"N CNC lathes\""],
              ["CNC milling / 5-axis", "Max. part size and weight, axes, materials, typical tolerance and finish", "Machine photos and model names only"],
              ["Sheet metal / welding / fabrication", "Thickness range, welding methods and materials, max. size, certified welders", "\"All types of welding\""],
              ["Grinding / finishing", "Surface or cylindrical, roughness, size range", "Only \"mirror finish available\""],
              ["Capability matrix", "Process × material grid (in-house / on request / partner / not offered)", "A grid of ticks only"],
              ["Drawings and quotes", "File formats, quote turnaround, NDA, one-offs", "A form and nothing else"],
            ],
          },
          after: [
            "State your location and service area in text too (\"drawings accepted nationwide, shipped to you\"; \"pickup and drop-off within the county\"). That's what AI uses when asked for a shop nearby.",
          ],
        },
        {
          heading: "Writing the capability table: separate values from conditions",
          paragraphs: [
            "Each process page should carry a table of what you can take on, as an HTML table rather than an image or PDF. The key is not to state tolerance or surface finish as your single best number, but to put the conditions next to it. A bare \"±0.005 mm\" invites AI to say you hold ±0.005 mm on anything.",
          ],
          list: [
            "Give sizes as part sizes (\"max. part size\", \"max. diameter × length\", \"sheet thickness range\"), not machine travel",
            "Give tolerances with the material, size and feature they apply to. Saying which general tolerance class you work to for untoleranced dimensions (ISO 2768-1 or JIS B 0405 classes f, m, c, v; [excerpt of JIS B 0405](" + SRC.jisGeneral + ")) saves questions before quoting",
            "Name materials both ways: the common name and the grade (304 stainless, 6061 aluminium). AI gets asked both ways",
            "Give quantity as a range (\"1 to 300 pieces\"), and split prototype and production if they work differently",
            "Give lead time as \"typically N business days from drawing\" and say what changes it (material stock, finishing)",
            "Put \"as of month/year\" above the table, and update it the day you add or retire a machine",
          ],
          code: TABLE_EN,
        },
        {
          heading: "In-house, partner, or not offered: say which",
          paragraphs: [
            "Job shops often send plating, heat treatment or painting to partner shops and deliver the finished part as one order. That's a real strength for customers, but write only \"one-stop shop\" and AI may say you heat-treat in your own plant. Separating your own processes from partner processes keeps the strength and avoids the wrong answer.",
          ],
          table: {
            head: ["Wording", "What it means", "Typical use"],
            rows: [
              ["In-house", "Done in your own plant on your own equipment", "Your main processes"],
              ["Through partners (delivered as one order)", "You manage the order and quality; the process is outside", "Plating, heat treatment, painting"],
              ["On request", "Possible depending on conditions", "Hard materials, large parts, rush jobs"],
              ["Not offered", "You don't take this work", "Casting, injection moulding and other things people often ask about"],
            ],
          },
          after: [
            "Listing what you don't do looks like a loss, but it lets AI rule you out for jobs that don't fit, which means fewer inquiries you'd turn down anyway. If you can refer such work to a partner you trust, say so.",
          ],
        },
        {
          heading: "Turn the machine list into what it can make",
          paragraphs: [
            "AI reads equipment lists too, but a maker and model number alone don't tell it what size or precision you can handle. Add a column saying what each machine is used for.",
          ],
          list: [
            "Example columns: type / maker and model / quantity / part size it can take (not travel) / typical work",
            "List inspection equipment as well (CMM, surface roughness tester) with a line on what you measure with it",
            "Remove retired machines the same day. AI answers from whatever list is left",
          ],
        },
        {
          heading: "Quality and paperwork: what you hold, with scope",
          paragraphs: [
            "Buyers ask \"Do you supply material certs?\", \"Do parts come with an inspection report?\", \"Are you ISO 9001 certified?\". Write down which documents you can supply and on what terms. ISO 9001 certifies a company's quality management system, not the precision of a given part, so give its scope (\"ISO 9001 certified, scope: machining at our Main Street plant\") and avoid wording that makes a part look certified.",
          ],
          table: {
            head: ["Document or certification", "What to state"],
            rows: [
              ["ISO 9001 and similar", "Scope (site, processes), certification body, expiry"],
              ["Inspection report", "Included as standard or on request, and the equipment used"],
              ["Material certificates", "Whether you can obtain them from your material supplier, and any charge"],
              ["Welding qualifications", "Types and number of qualified welders (no names needed)"],
              ["NDA", "Whether you sign before receiving drawings, and whether you have a template"],
            ],
          },
        },
        {
          heading: "Case studies under NDA",
          paragraphs: [
            "Most job shop work can't name the customer or show the drawing. You can still give AI enough to judge that you've done this kind of job before.",
          ],
          list: [
            "Industry and use (\"frame parts for semiconductor equipment\")",
            "Material, size and quantity (\"5052 aluminium, 500 × 300 mm, 20 pieces\")",
            "What was hard and how you solved it (\"thin walls warped, so we changed the machining order and fixturing to hold flatness within 0.05 mm\")",
            "Lead time (\"8 business days from drawing\")",
            "Photos only with the customer's permission; otherwise a detail shot that doesn't reveal the part, or none",
          ],
          after: [
            "Give each case its own page or its own subheading on the process page, in the same format every time, so AI can compare them.",
          ],
        },
        {
          heading: "Spell out drawing intake and quoting",
          paragraphs: [
            "\"How long does a quote take?\" and \"Can I ask without a drawing?\" are common AI questions. Put these facts above your inquiry form:",
          ],
          list: [
            "Accepted file formats (2D: PDF, DXF; 3D: STEP, IGES) and whether you work from sketches or a sample part",
            "Typical quote turnaround (\"usually 2 business days; complex parts on request\")",
            "Whether you sign an NDA first",
            "Whether you take one-offs, and any minimum order value (if you have one)",
            "What to send (material, quantity, target date, finishing, tolerance callouts)",
          ],
        },
        {
          heading: "Structured data: one Service per process",
          paragraphs: [
            "Google says no special structured data is needed to appear in AI features ([Google: AI features and your website](" + SRC.googleAiEn + ")). Structured data only helps machines read the facts in your text correctly. For a job shop, the natural shape is one business node (Organization or LocalBusiness) and one [Service](" + SRC.service + ") per process, each pointing to the business as its provider.",
          ],
          list: [
            "With the site type set to \"B2B / SaaS\", Nurevo publishes your company as an Organization; with \"Local business\", as a LocalBusiness (or the schema.org type you set), with address, phone and hours",
            "Enter each process under Services in Settings with a name, one-sentence description, page URL and category; each becomes a Service pointing to your business as provider",
            "Put materials and size and quantity ranges in that sentence (\"Turning in stainless, aluminium and steel, 5 to 300 mm diameter, 1 to 500 pieces\")",
            "To add a service type ([serviceType](" + SRC.serviceType + ")) or the area served ([areaServed](" + SRC.areaServed + ")), extend Nurevo's Service nodes with the filter below",
          ],
          after: [
            "If you take drawings from anywhere and ship, \"B2B / SaaS\" fits; if customers mostly drop in or are local, \"Local business\" fits. Either way, keep the structured data values identical to the page text, and never put a tolerance or certification only in structured data.",
          ],
          code: PHP_EN,
        },
        {
          heading: "Steps in WordPress",
          list: [
            "1. Create a page per main process (e.g. /capabilities/turning/, /capabilities/milling/)",
            "2. Open each page with a one-sentence summary and the capability table (the block editor's Table block is enough)",
            "3. Create a capability matrix page that separates in-house, partner, on request and not offered, and link it from every process page",
            "4. Add \"part size it can take\" and \"typical work\" columns to your equipment list",
            "5. On the drawings and quotes page, state file formats, quote turnaround and NDA terms",
            "6. In Nurevo's settings, choose your site type and enter each process as a service with name, description and URL; add serviceType and areaServed with the filter above if needed",
            "7. Put common questions (one-offs, quote turnaround, no drawing yet) into Nurevo's per-page panel as that page's Q&A and show them with the Nurevo FAQ block (only visible questions become FAQPage)",
            "8. Nurevo's llms.txt lists up to 30 published pages and posts, most recently modified first. If process pages drop out, add them with the webmcp_canary_llms_txt_lines filter",
          ],
          after: [
            "Also check that robots.txt doesn't block OAI-SearchBot or PerplexityBot ([OpenAI: overview of crawlers](" + SRC.openaiBots + "), [robots.txt guide](/guide/robots-txt-ai-crawlers)).",
          ],
        },
        {
          heading: "Measuring it: log answers to condition-based questions",
          paragraphs: [
            "Job shop inquiries come once drawings are ready, so someone who researched with AI may email or call days later. Track more than visits; put these four side by side each month.",
          ],
          table: {
            head: ["Metric", "Where", "How to read it"],
            rows: [
              ["AI answers to fixed questions", "Ask 5–10 process × material × size × location questions monthly; log answers and cited URLs", "Are you a candidate, and is your capability described correctly?"],
              ["Visits from AI", "GA4 referrers (chatgpt.com, perplexity.ai and others)", "Visits from ChatGPT search carry utm_source=chatgpt.com ([OpenAI: publishers FAQ](" + SRC.openaiFaq + "))"],
              ["Inquiries with drawings", "Attachments on the form, views of the intake page", "More inquiries that fit, fewer that don't"],
              ["\"How did you hear about us?\"", "Add \"AI (ChatGPT etc.)\" as an option on the form", "Catches awareness that never passed through your site"],
            ],
          },
          after: [
            "AI answers change from day to day, so judge by the trend in your log, not a single check. Nurevo's Pro plan (from $99/month) measures how often you appear in Perplexity for the questions you choose (ChatGPT once configured). See [measuring AI visibility](/guide/measure-ai-visibility) for the full method.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Each main process has its own page",
            "Each page opens with a one-sentence summary and a capability table",
            "Sizes are given as part sizes, not machine travel",
            "Tolerances and surface finish carry material, size and feature conditions",
            "The general tolerance class for untoleranced dimensions is stated",
            "In-house, partner, on request and not offered are separated",
            "Certifications are given with scope and expiry, and supplied documents with their terms",
            "Case studies give industry, material, size, quantity, the hard part and lead time, without names",
            "The intake page states file formats, quote turnaround and NDA terms",
            "Structured data matches the page text, and AI answers to condition-based questions are logged monthly",
          ],
        },
      ],
      faqs: [
        { q: "Will AI ignore us if we don't publish prices?", a: "Most job shops don't publish prices because every drawing is different. Without prices, the process, material, size, tolerance, quantity and lead-time ranges in your page text are still material for answers about which shop fits a job. State your quote turnaround and what drives the price, so AI can describe it correctly." },
        { q: "If we publish tolerances, are we promising them?", a: "Say which material, size and feature a figure applies to, that it's a typical capability, and that each drawing is reviewed. That reads far less like an unconditional promise than a single best number, which AI may summarize as \"holds that tolerance on anything\"." },
        { q: "Should we hide work done by partner shops?", a: "It's safer to say it. With only \"one-stop shop\", AI may say you heat-treat in-house. \"Plating by partner shops, delivered as one order\" keeps the one-order convenience and stays accurate." },
        { q: "Are case studies useful if we can't name the customer?", a: "Yes. Industry, use, material, size, quantity, the hard part and lead time give AI enough to judge that you've done this kind of work. Use photos only with permission." },
        { q: "Is our equipment list enough as it is?", a: "Maker and model alone don't say what size or precision you can handle. Add part size and typical work columns, and remove retired machines right away." },
        { q: "Should we choose \"B2B / SaaS\" or \"Local business\" as the site type?", a: "If you take drawings from anywhere and ship, \"B2B / SaaS\" fits; if customers drop in or are mostly local, \"Local business\" fits. Either way, each process can be published as a Service." },
        { q: "Does Nurevo clash with the SEO plugin we already use?", a: "Nurevo works alongside Yoast SEO, Rank Math and AIOSEO, and since 0.9.1 also SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicating structured data. Check application/ld+json in the page source to make sure only one business node is published." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI can read your capability pages",
        body: "The free check needs no sign-up. Enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free plugin turns your company details, per-process services and FAQ into structured data and publishes llms.txt.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
