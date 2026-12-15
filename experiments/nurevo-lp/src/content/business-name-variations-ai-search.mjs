// Content page (every industry): one business, many spellings of its name -
// registered name, trading name, kana / kanji / romanised forms, "(株)",
// abbreviations - and how to tie them together for AI search. The point of
// the page: "make it identical everywhere" cannot be done, because the
// register, Google Business Profile and Google's site-name guide each ask for
// a different form. So decide three roles (registered / display / also known
// as), keep a ledger, join them in one sentence and in name / alternateName /
// legalName.
// Distinct from company-profile-page-ai-search (the whole About page, with a
// five-row variant table), fix-business-listings-ai-search (wrong facts in
// listings), multilingual-site-ai-search (language versions of a site),
// bing-places-ai-search (one listing).
//
// Written 2026-12-15 17時 (JST).
//
// Outside facts, read 2026-12-15:
// - Google site names (last updated 2026-12-09): WebSite markup on the home
//   page; name and url required, alternateName recommended, several values in
//   order of preference; og:site_name, <title>, headings and other home page
//   text are also considered; one name per domain or subdomain, none for a
//   subdirectory; prefers the concise well-known form ("Google", not "Google,
//   Inc."); generic names less likely; same name in markup and page; days to
//   weeks to update; Rich Results Test does not support site names.
// - Google Organization structured data (last updated 2026-09-08 in the copy
//   read): name / alternateName should be the same as the site name's;
//   alternateName = another common name; legalName = registered name if
//   different from name; no required properties; home page or one About page.
// - Google Business Profile guidelines (Japanese page): the real-world name
//   used consistently on the shopfront, site and letterhead; no taglines, no
//   legal terms (LLC, LTD, INC) unless proven part of the name, no location,
//   no hours, no two-script repetition ("Kafiex / カフィエクス"); same name at
//   every location in a country, with exceptions.
// - 法務省 "商号にローマ字等を用いることについて": roman letters, digits and six
//   symbols allowed in a registered name; a company must use the words for its
//   type (株式会社 etc.), and "K.K." or "Co.,Ltd." cannot replace them.
// - 国税庁 法人番号 page: name, address and number are published; the English
//   form appears only after the corporation registers it. Pamphlet: furigana
//   only where it was given to the Legal Affairs Bureau.
// - schema.org legalName "The official name of the organization, e.g. the
//   registered company name"; alternateName "An alias for the item".
// - Yoast help (2026-03-10): Settings > Site basics > Website name / Alternate
//   website name -> WebSite; Settings > Site representation > Organization /
//   Alternate organization name -> Organization.
// - Rank Math Local SEO KB (modified 2024-04-22): Website Name, Website
//   Alternate Name, Person/Organization Name.
// - WP-CLI search-replace: handles serialized data; --dry-run reports without
//   saving; table and --include-columns limits.
//
// Nurevo facts (nurevo-webmcp.php and worker/aeo-sov.mjs, read 2026-12-15):
// - The "Name" field is used for the business node, the WebSite node and the
//   heading of llms.txt; blank is filled from SEO plugins or the WordPress
//   site title. No field for alternateName / legalName: filters
//   webmcp_canary_business_node and webmcp_canary_schema_graph.
// - Yoast SEO / Rank Math / AIOSEO / Slim SEO: their WebSite node stays as it
//   is, their business node only gets properties it lacks.
// - Name matching in answers: the name as entered, the name without
//   株式会社 / 有限会社 / 合同会社 / Inc / LLC / Co., Ltd., the published schema
//   name, and the domain label. Width, case, spaces and middle dots ignored;
//   Latin accents folded, & read as "and". alternateName is not read.
//   The match tables below are the real output of buildBrandProfile() and
//   mentionsBrand() run on the fictional names on 2026-12-15.
//
// Not stated on purpose: how any AI engine merges spellings (none publishes
// it), any claim that alternateName changes AI answers, percentages.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  siteName: "https://developers.google.com/search/docs/appearance/site-names",
  siteNameJa: "https://developers.google.com/search/docs/appearance/site-names?hl=ja",
  org: "https://developers.google.com/search/docs/appearance/structured-data/organization",
  orgJa: "https://developers.google.com/search/docs/appearance/structured-data/organization?hl=ja",
  gbp: "https://support.google.com/business/answer/3038177?hl=en",
  gbpJa: "https://support.google.com/business/answer/3038177?hl=ja",
  moj: "https://www.moj.go.jp/MINJI/minji44.html",
  nta: "https://www.nta.go.jp/taxes/tetsuzuki/mynumberinfo/houjinbangou/index.htm",
  ntaPdf: "https://www.houjin-bangou.nta.go.jp/setsumei/pamphlet/images/houjinbangou_use_pamphlet.pdf",
  legalName: "https://schema.org/legalName",
  yoast: "https://yoast.com/help/website-name-alternate-website-name-and-alternate-organization-name/",
  rankmath: "https://rankmath.com/kb/local-seo/",
  wpcli: "https://developer.wordpress.org/cli/commands/search-replace/",
  validator: "https://validator.schema.org/",
};

const JSONLD_JA = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Bakery",
      "@id": "https://example.jp/#organization",
      "name": "みほん堂ベーカリー",
      "alternateName": ["みほん堂", "Mihondo Bakery"],
      "legalName": "株式会社見本堂",
      "url": "https://example.jp/"
    },
    {
      "@type": "WebSite",
      "@id": "https://example.jp/#website",
      "name": "みほん堂ベーカリー",
      "alternateName": ["みほん堂", "Mihondo Bakery"],
      "url": "https://example.jp/",
      "publisher": { "@id": "https://example.jp/#organization" }
    }
  ]
}
</script>`;

const JSONLD_EN = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CafeOrCoffeeShop",
      "@id": "https://example.com/#organization",
      "name": "Harbor & Pine Coffee",
      "alternateName": ["Harbor & Pine", "H&P Coffee"],
      "legalName": "Harbor and Pine Roasters LLC",
      "url": "https://example.com/"
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "name": "Harbor & Pine Coffee",
      "alternateName": ["Harbor & Pine", "H&P Coffee"],
      "url": "https://example.com/",
      "publisher": { "@id": "https://example.com/#organization" }
    }
  ]
}
</script>`;

const FILTER_JA = `// 会社・店の情報に、別名と登記の名前を足す
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['alternateName'] = array('みほん堂', 'Mihondo Bakery');
    $node['legalName']     = '株式会社見本堂';
    return $node;
}, 10, 2);

// サイトの情報（WebSite）にも、同じ別名を足す
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    foreach ($bundle['core'] as $i => $node) {
        if (($node['@type'] ?? '') === 'WebSite') {
            $bundle['core'][$i]['alternateName'] = array('みほん堂', 'Mihondo Bakery');
        }
    }
    return $bundle;
});`;

const FILTER_EN = `// Add the other names and the registered name to the business
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['alternateName'] = array('Harbor & Pine', 'H&P Coffee');
    $node['legalName']     = 'Harbor and Pine Roasters LLC';
    return $node;
}, 10, 2);

// Give the WebSite node the same other names
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    foreach ($bundle['core'] as $i => $node) {
        if (($node['@type'] ?? '') === 'WebSite') {
            $bundle['core'][$i]['alternateName'] = array('Harbor & Pine', 'H&P Coffee');
        }
    }
    return $bundle;
});`;

const CLI_JA = `# 何件あるかを数えるだけ（--dry-run は保存しない）
wp search-replace '見本堂ベーカリー' 'みほん堂ベーカリー' wp_posts \\
  --include-columns=post_title,post_content,post_excerpt --dry-run`;

const CLI_EN = `# Count only: --dry-run saves nothing
wp search-replace 'Harbour & Pine' 'Harbor & Pine' wp_posts \\
  --include-columns=post_title,post_content,post_excerpt --dry-run`;

export default {
  slug: "business-name-variations-ai-search",
  targetQueries: [
    "会社名 表記ゆれ AI検索",
    "店名 表記ゆれ 統一 やり方",
    "alternateName legalName 使い分け",
    "business name variations AI search",
    "alternateName vs legalName",
    "inconsistent business name ChatGPT",
  ],
  related: ["company-profile-page-ai-search", "fix-business-listings-ai-search", "multilingual-site-ai-search", "bing-places-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "会社名・店名の表記ゆれとAI検索：そろえ方の手順 | Nurevo",
      description: "登記名・看板の名前・英語表記がばらばらな会社や店が、AIに同じ相手だと伝える手順。場所ごとの公式ルール、3つの名前の決め方、name・alternateName・legalNameの使い分け、WordPressでの直し方。",
      h1: "会社名・店名の表記ゆれをそろえる手順：登記名・看板の名前・英語表記をAI検索に同じ会社だと伝える",
      lead: "表記ゆれの対策は、すべての場所を同じ文字にすることではありません。登記、Googleビジネスプロフィール、Googleの検索結果に出るサイト名は、求められる名前の形がそれぞれ違うからです。先に「正式名（登記の名前）」「表示名（看板の名前）」「別名（略称・英語表記など）」の3つを1つずつ決め、会社概要に「〇〇は株式会社△△が運営する店です」と結ぶ文を書き、構造化データの legalName・name・alternateName に同じ値を入れます。そのうえで、3つのどれにも当てはまらない書き方だけを直します。",
      intro: [
        "作成日：2026年12月15日（JST）。Google・法務省・国税庁・各プラグインの説明は、同じ日に確かめた内容です。",
        "AIの各社は、違う書き方の名前をどうやって同じ会社だと判断しているかを公開していません。この記事の手順は、読み違えの原因を減らすためのものです。AIの回答は日や聞き方で変わり、名前が必ず出る・正しく出るという保証はありません。",
        "会社概要ページ全体の作り方は[会社概要ページのAI検索対策](/guide/company-profile-page-ai-search)にあります。この記事は「名前」だけを扱います。例に出てくる会社と店は架空です。",
      ],
      sections: [
        {
          heading: "表記ゆれは5種類。急いで直すのは下の3つ",
          paragraphs: [
            "「表記ゆれ」とひとくくりにされがちですが、全角と半角の違いと、漢字とローマ字の違いでは、読み違えの起きやすさが違います。まず自社のゆれがどれに当たるかを分けます。",
          ],
          table: {
            head: ["種類", "例", "直す急ぎ度"],
            rows: [
              ["文字の幅・空白・記号", "みほん堂ベーカリー／みほん堂 ベーカリー／みほん堂ﾍﾞｰｶﾘｰ", "低い。見つけたときに直す"],
              ["法人格の書き方", "株式会社見本堂／(株)見本堂／見本堂", "低い。ただし前後の位置（前株・後株）の間違いは直す"],
              ["文字の種類", "みほん堂／見本堂／ミホンドウ／Mihondo", "高い。つながりを書かないと別の名前に見える"],
              ["略称・つづり", "ベーカリー／ベイカリー、Mihondo／Mihon-do／Mihondoh", "高い。使う形を1つに決める"],
              ["登記名と店名が別", "株式会社見本堂（会社）と、みほん堂ベーカリー（店）", "高い。運営の関係を文で書く"],
            ],
            caption: "Nurevo作成。急ぎ度は、文字の照合で同じ名前と扱えるかどうかを基準にした目安です。",
          },
        },
        {
          heading: "「全部同じ表記に統一」ができない理由：場所ごとに公式のルールが違う",
          paragraphs: [
            "「すべて正式名称に統一する」と決めると、Googleビジネスプロフィールで困ります。反対に看板の名前だけに統一すると、登記や契約の名前とのつながりが消えます。公式の説明を並べると、求められている形の違いがわかります。",
          ],
          table: {
            head: ["場所", "求められる名前", "避けること"],
            rows: [
              ["登記（商号）", `会社は種類に応じて「株式会社」などの文字を入れる。ローマ字・数字・「&」「・」など6つの符号も使える（[法務省](${SRC.moj})）`, "「K.K.」「Co.,Ltd.」で「株式会社」の代わりにすること"],
              ["Googleビジネスプロフィール", `看板・サイト・レターヘッドで一貫して使い、お客様に知られている実際の名前（[ガイドライン](${SRC.gbpJa})）`, "宣伝文句、場所や営業時間、法人格の語（名前の一部だと示せる場合を除く）、「Kafiex / カフィエクス」のような2つの文字での繰り返し"],
              ["Google検索のサイト名", `短くて広く知られた名前。「Google, Inc.」ではなく「Google」（[サイト名の説明](${SRC.siteNameJa})、2026-12-09更新）`, "「アイオワで一番の歯医者」のような一般的な語だけの名前"],
              ["構造化データ（Organization）", `name と alternateName はサイト名と同じものを使う。登記の名前が name と違うときは legalName（[Googleの説明](${SRC.orgJa})）`, "本文に出てこない名前を入れること"],
              ["国税庁の法人番号公表サイト", `登記の商号。英語表記は、会社が登録したときだけ英語版に載る（[国税庁](${SRC.nta})）`, "店名・通称がここに載ると考えること"],
            ],
          },
          after: [
            "つまり、店舗や中小企業のサイトで name に入れるのは、多くの場合「株式会社」を外した看板の名前です。社名そのものが広く知られている会社なら、社名を表示名にして構いません。大事なのは、どの場所にどの形を使うかを先に決めておくことです。",
          ],
        },
        {
          heading: "手順1：3つの名前を決めて「名前の台帳」を作る",
          paragraphs: [
            "表計算ソフトに次の4行を作り、社内と制作会社で共有します。新しいSNSや予約サイトに登録するときは、この台帳からコピーします。手で打ち直さないことが、いちばん簡単な予防です。",
          ],
          table: {
            head: ["名前の役割", "決め方", "例（架空）", "使う場所"],
            rows: [
              ["正式名", "登記のとおり。前株・後株、旧字体も写す。個人事業なら屋号と事業主の名前", "株式会社見本堂", "会社概要、特定商取引法に基づく表記、プライバシーポリシー、契約書、legalName"],
              ["表示名", "看板に出ていて、お客様が呼ぶ名前を1つだけ", "みほん堂ベーカリー", "サイトのタイトル、ロゴの代替テキスト、Googleビジネスプロフィール、SNS、予約サイト、name"],
              ["別名", "実際に使われている略称・英語表記・旧名。多くても3〜4個", "みほん堂、Mihondo Bakery", "会社概要の文、英語ページ、alternateName"],
              ["使わない書き方", "間違い・古いつづり。見つけたら直す対象", "見本堂ベーカリー、ベイカリー、Mihon-do", "どこにも使わない"],
            ],
            caption: "読みがな（みほんどうベーカリー）も台帳に書いておくと、電話や音声での問い合わせに備えられます。",
          },
          after: [
            "表示名を2つの候補で迷ったら、看板の写真を基準にします。Googleビジネスプロフィールが見るのも、実際の看板やレターヘッドで使っている名前です。看板と違う名前をネットだけで使っているなら、ネット側を看板に合わせます。",
            "英語表記は、自分で使うつづりを1つに決めてください。国税庁の公表サイトの英語版に載るのは会社が英語表記を登録したときだけなので、登録するなら台帳と同じつづりにします。フリガナも、法務局に届けた場合だけ公表されます（[国税庁のパンフレット](" + SRC.ntaPdf + ")）。",
          ],
        },
        {
          heading: "手順2：3つの名前を結ぶ文を、会社概要とトップページに書く",
          paragraphs: [
            "構造化データより先に、人が読む本文に書きます。名前が並んでいるだけの表では「同じ会社の別名」なのか「別の会社」なのかがわかりません。動詞のある1文にします。",
          ],
          list: [
            "会社と店の名前が違う：「みほん堂ベーカリーは、株式会社見本堂（横浜市）が運営するパン屋です。」",
            "略称と英語表記がある：「お客様からは『みほん堂』と呼ばれています。英語表記は Mihondo Bakery です。」",
            "店名を変えた：「2024年4月に、店名を『見本堂製パン』から『みほん堂ベーカリー』に変更しました。運営会社と住所は変わっていません。」",
            "似た名前の別の会社がある：「川崎市の『みほん堂製菓』とは別の会社です。」相手を悪く書かず、違う会社だという事実だけにします。",
            "2店舗以上ある：表示名に支店名を足す形を決めます（みほん堂ベーカリー 横浜駅前店）。Googleビジネスプロフィールでは、同じ国の中の店舗は原則として同じ名前にし、場所を名前に足さないルールなので、支店名を付けるのは自社サイトの側だけです。",
          ],
          after: [
            "名前が変わった事実は消さずに残します。古い名前で聞かれたときに、AIも人も今の名前へたどれるのは、両方の名前が書かれたページがあるからです。",
          ],
        },
        {
          heading: "機械はどのゆれを同じ名前と扱えるか：Nurevoの照合で試した結果",
          paragraphs: [
            "Nurevoには、AIの回答の文章に店の名前が出たかを調べる照合の仕組みがあります。全角と半角、大文字と小文字、空白、中点をそろえてから、登録した名前が含まれるかを見ます。似ているだけの名前は数えません。この仕組みに、表示名を「みほん堂ベーカリー」として登録し、違う書き方を入れて動かした結果が次の表です（2026年12月15日）。",
          ],
          table: {
            head: ["回答の中の書き方", "同じ名前と扱えたか", "理由"],
            rows: [
              ["みほん堂 ベーカリー（空白あり）", "○", "空白を無視する"],
              ["みほん堂ﾍﾞｰｶﾘｰ（半角カナ）", "○", "全角にそろえる"],
              ["みほん堂・ベーカリー", "○", "中点を無視する"],
              ["みほん堂ベーカリー 駅前店", "○", "登録した名前を含む"],
              ["株式会社みほん堂ベーカリー", "○", "登録した名前を含む"],
              ["見本堂ベーカリー（漢字）", "×", "文字が違う"],
              ["ミホンドウベーカリー", "×", "文字が違う"],
              ["みほん堂ベイカリー", "×", "つづりが違う"],
              ["Mihondo Bakery", "×", "文字の種類が違う"],
              ["みほん堂（略称）", "×", "登録した名前より短い"],
            ],
            caption: "Nurevoの照合プログラムを架空の店名で動かした結果。ChatGPTやPerplexityなど、AIの側がどう判断しているかを示すものではありません。",
          },
          after: [
            "AIは文章の意味も読むので、これより賢く結び付けることもあれば、似た名前の別の店と混ぜることもあります。それでも、この表からは手をつける順番がわかります。全角・半角の直しに何日もかけるより、文字の種類と略称のつながりを1文書くほうが先です。",
            "測るときの注意もあります。登場率を数えるツールや自分の記録表に表示名しか入れていないと、英語表記や略称で紹介された回答を「出ていない」と数えてしまいます。台帳の別名も判定に入れてください。",
          ],
        },
        {
          heading: "手順3：サイトの中で、使わない書き方を探して直す",
          paragraphs: [
            "Googleで「site:自社ドメイン \"見本堂ベーカリー\"」のように検索すると、検索に載っているページから古い書き方が見つかります。ただし、すべてのページは出ません。WordPressなら、管理画面の固定ページ・投稿の検索欄でも同じ語を探します。",
            `サーバーでWP-CLIが使えるなら、[search-replace コマンド](${SRC.wpcli})に --dry-run を付けて、保存せずに件数だけを数えられます。`,
          ],
          code: CLI_JA,
          after: [
            "表の名前（wp_posts）は、サイトの設定によって違います。件数を見たら、まず1ページずつ中身を確かめます。一括で置き換えるのは、バックアップを取り、残すべき文がないとわかってからです。",
            "直してはいけないものもあります。沿革の旧社名、当時のプレスリリース、お客様の口コミや記事の引用は、そのときの事実なのでそのまま残します。",
            "見落としやすい場所は、フッターの著作権表示、ロゴ画像の代替テキスト、問い合わせの自動返信メール、PDFの会社案内、WordPressの「設定 → 一般」の「サイトのタイトル」、SNSで共有されたときに出る og:site_name です。Googleはサイト名を決めるとき、構造化データのほかに og:site_name・title・見出しなども見ると説明しています。",
          ],
        },
        {
          heading: "手順4：構造化データの name・alternateName・legalName を使い分ける",
          paragraphs: [
            "台帳の3つの名前は、そのまま3つのプロパティに対応します。表示名を name、別名を alternateName、登記の名前を legalName に入れます。",
          ],
          code: JSONLD_JA,
          after: [
            `legalName は、schema.org で「登記された会社名など、組織の公式な名前」とされています（[schema.org](${SRC.legalName})）。Googleは、name と違うときに入れる項目だと説明しています。表示名と登記の名前が同じ会社なら、legalName は要りません。`,
            "WebSite の name は、サイト全体で1つです。Googleは、ドメインかサブドメインごとに1つのサイト名を扱い、「example.jp/shop/」のような下の階層には別のサイト名を付けられないと説明しています。会社と店でサイト名を分けたいなら、サブドメインか別のドメインが必要です。",
            "alternateName は、望ましい順に並べます。検索されたい語（「横浜 パン屋」など）や、誰も使っていない名前を入れる場所ではありません。",
            `サイト名の構造化データは、リッチリザルトテストの対象外です。文法は [Schema Markup Validator](${SRC.validator}) で確かめます。検索結果のサイト名が変わるまでには、数日から数週間かかることがあります。`,
          ],
        },
        {
          heading: "手順5：WordPressで名前を入れる場所",
          paragraphs: [
            "WordPressでは、名前を入れる欄がいくつもあります。どれか1つだけ直しても、ほかの欄の古い名前が出続けることがあります。使っているプラグインの行を見て、台帳からコピーします。",
          ],
          table: {
            head: ["場所", "入れる名前", "どこに出るか"],
            rows: [
              ["設定 → 一般 →「サイトのタイトル」", "表示名", "テーマのヘッダー、ページのタイトルなど"],
              ["Yoast SEO → 設定 → Site basics の Website name／Alternate website name", "表示名／別名", `WebSite の name・alternateName（[Yoastのヘルプ](${SRC.yoast})）`],
              ["Yoast SEO → 設定 → Site representation の Organization／Alternate organization name", "表示名／別名", "Organization の name・alternateName"],
              ["Rank Math の Local SEO の Website Name／Website Alternate Name", "表示名／別名", `WebSite の name・alternateName（[Rank Mathの説明](${SRC.rankmath})）`],
              ["Rank Math の Person/Organization Name", "表示名", "会社・店の名前"],
              ["Nurevo AIO の「名前」", "表示名", "会社・店と WebSite の name、llms.txt の見出し"],
            ],
            caption: "Yoast SEOとRank Mathの画面の名前は、ヘルプに書かれた英語のままです。日本語の画面では訳されていることがあります。",
          },
        },
        {
          heading: "Nurevo AIO を使うとき：別名と正式名を足すコード",
          paragraphs: [
            `[Nurevo AIO（無料）](${WP_ORG})は、「名前」の欄の値を、会社・店の構造化データ、WebSite の構造化データ、llms.txt の見出しの3か所に同じ文字で出します。欄が空のときは、SEOプラグインの設定やサイトのタイトルから候補を入れるので、台帳の表示名になっているかを確かめてください。入力済みの名前は上書きしません。`,
            "別名と登記の名前を入れる欄はありません。必要な場合は、開発者向けのフィルターで足します。子テーマの functions.php か、コードを追加するプラグインに書きます。",
          ],
          code: FILTER_JA,
          after: [
            "Yoast SEO・Rank Math・All in One SEO・Slim SEOと一緒に使う場合、会社・店の情報は、そのプラグインがまだ出していない項目だけが足されます。SEOプラグインの側で名前や別名を入れていれば、そちらが優先です。WebSite はSEOプラグインのものがそのまま残るので、サイトの別名はSEOプラグインの欄に入れます。",
            "0.9.1からは、SEO SIMPLE PACK、VK All in One Expansion Unit とも併用できます。どの組み合わせでも、最後に公開ページのソースで、名前が台帳どおりに出ているかを見てください。",
          ],
        },
        {
          heading: "手順6：サイトの外は、自分で直せる順に進める",
          list: [
            "自分で編集できるもの：Googleビジネスプロフィール、Bing Places、Appleのマップの店舗情報、SNSのプロフィール、予約サイト、求人の掲載。名前の欄には表示名だけを入れ、法人名と英語表記は説明文で触れる。",
            "頼めば直るもの：業界団体・商店街・自治体の名簿、取引先の紹介ページ、取材記事。「正しくは〇〇です」と、台帳の表示名とサイトのURLを添えて1回でお願いする。",
            "自分では直せないもの：個人のブログ、古いニュース、口コミの中の書き方。直そうとせず、自社サイトの「結ぶ文」で受け止める。",
          ],
          after: [
            "ビジネスプロフィールの名前を大きく変えると、Googleに新しいビジネスと見なされ、今のプロフィールを閉業にして作り直すことになる場合があります。小さな表記の直しか、店そのものが変わったのかを分けてから編集してください。掲載先ごとの住所や電話の誤りは[AIの答えの間違いを直す手順](/guide/fix-business-listings-ai-search)を、英語ページでの名前の扱いは[多言語サイトのAI検索対策](/guide/multilingual-site-ai-search)を見てください。",
          ],
        },
        {
          heading: "確かめ方：名前の種類ごとに同じ質問をする",
          paragraphs: [
            "直す前と、直して1か月後に、次の5つをChatGPT・Perplexity・GoogleのAIモードなどで聞きます。1回の答えでは決めず、日を変えて3回ほど聞いて記録します。",
          ],
          table: {
            head: ["質問", "見ること"],
            rows: [
              ["「みほん堂ベーカリーはどんな店？」（表示名）", "運営会社・場所・業種が合っているか"],
              ["「株式会社見本堂は何の会社？」（正式名）", "店の名前にたどり着くか"],
              ["「Mihondo Bakery in Yokohama?」（英語表記）", "日本語の店と同じ住所が出るか"],
              ["「見本堂製パンは今もある？」（旧名）", "今の名前への変更が説明されるか"],
              ["「みほん堂ベーカリーとみほん堂製菓は同じ会社？」（似た名前）", "別の会社だと答えるか。出典はどのページか"],
            ],
          },
          after: [
            "間違っていたら、出典に出たページを開きます。自社のページなら本文を、社外のページなら掲載元への依頼を考えます。出典がない答えは、学習した古い情報から作られている可能性があり、すぐには変わらないことがあります。",
            "Nurevoの無料のAIチェック（月1回）は、業種と地域から作った店名を含まない質問で、名前が出たかを見ます。判定に使うのは、入力した名前、そこから「株式会社」などを外した形、公開中の構造化データの name、ドメインの名前です。alternateName は今の判定には使っていないので、別名で紹介されたかどうかは上の表を使って手で確かめてください。Pro（月14,800円〜）の計測も、現在の対象はPerplexityです（ChatGPTは設定され次第）。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "正式名・表示名・別名・使わない書き方の4行がある台帳を作った",
            "表示名が、実際の看板の名前と同じ",
            "会社概要とトップページに、3つの名前を結ぶ文がある",
            "旧名がある場合、変更した年月と、変わっていないことを書いた",
            "name・alternateName・legalName が台帳と同じで、本文にも同じ名前が出ている",
            "WebSite と会社・店の name が同じ",
            "WordPressの「サイトのタイトル」とSEOプラグインの名前の欄がそろっている",
            "Googleビジネスプロフィールの名前に、宣伝文句・場所・2つの文字の繰り返しがない",
            "フッター、自動返信メール、PDFの会社案内も見た",
            "名前の種類ごとに5つの質問をして、直す前の答えを残した",
          ],
        },
      ],
      faqs: [
        { q: "「(株)」と「株式会社」が混ざっていると、AI検索で不利になりますか？", a: "不利になるという公式の説明はありません。法人格の略し方は、文字の照合では問題になりにくいゆれです。正式名を書く場所では「株式会社」と書き、ほかは見つけたときに直せば足ります。店名と会社名のつながりを書くほうを先に進めてください。" },
        { q: "構造化データの name には「株式会社」を付けるべきですか？", a: "看板やロゴに「株式会社」が入っていなければ、付けない名前を name に、登記の名前を legalName に入れる形をおすすめします。Googleは name をサイト名と同じにするよう勧めていて、サイト名は短くよく知られた形がよいと説明しています。" },
        { q: "alternateName はいくつまで入れてよいですか？", a: "Googleの説明に上限の数は書かれておらず、複数入れる場合は望ましい順に並べるよう案内されています。実際に使われている略称・英語表記・旧名に絞ると、3〜4個で足りることがほとんどです。ありえる書き間違いを並べる必要はありません。" },
        { q: "Googleビジネスプロフィールの名前に、英語表記も並べていいですか？", a: "並べられません。Googleのガイドラインは「Kafiex / カフィエクス」のように2つの文字で繰り返す名前を認めておらず、看板にそう書いてあっても同じです。どちらか1つにし、もう一方は自社サイトと説明文で触れます。" },
        { q: "店名を変えたばかりです。旧名は消したほうがよいですか？", a: "消さずに、会社概要の沿革やお知らせに「いつ、何から何に変えたか」を残します。旧名で調べる人とAIが、今の名前にたどり着けるようにするためです。一方で、フッターやプロフィールの名前の欄は新しい名前だけにします。" },
        { q: "似た名前の会社と混ざって答えられます。名前をそろえれば直りますか？", a: "名前だけでは足りないことがあります。所在地・設立年・代表者・事業内容など、相手と重ならない事実を名前の近くに書き、必要なら「〇〇とは別の会社です」と1文入れます。それでもAIの答えがいつ変わるかは決まっていません。" },
        { q: "個人事業で、登記の名前がありません。legalName はどうしますか？", a: "legalName は入れなくて構いません。Googleの組織の構造化データに必須の項目はありません。屋号を name に入れ、事業主の名前は、公開してよければ本文に「〇〇は、△△が営む店です」と書きます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "サイトが今、どの名前を出しているかを確かめる",
        body: "登録不要の無料チェックにURLを入れると、会社・店の構造化データと llms.txt があるか、AI検索のクローラーが読めるかがわかります。台帳を作る前の現状確認に使えます。WordPressなら、無料のプラグインで表示名を構造化データと llms.txt にそろえて出せます。",
        label: "無料でサイトをチェック",
        href: "/check",
        secondary: { label: "WordPressプラグインを無料で入れてみる", href: WP_ORG },
      },
      footnote: "Google、Googleビジネスプロフィール、Google 検索は Google LLC、ChatGPTは OpenAI、Perplexityは Perplexity AI、Bing は Microsoft、Apple は Apple Inc. の商標です。WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ならびに本文で紹介した各社の名称は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。例に使った会社名・店名は架空のものです。",
    },
    en: {
      title: "Business Name Variations and AI Search: How to Fix Them | Nurevo",
      description: "Registered name, shop sign and abbreviations differ? How to tell AI search they are one business: three name roles, alternateName vs legalName, WordPress steps.",
      h1: "Business name variations and AI search: how to tie your legal name, trading name and abbreviations together",
      lead: "Fixing name variations does not mean typing the same string everywhere. The company register, Google Business Profile and Google's site names each ask for a different form of your name. Decide three roles first: the registered name, the display name on your sign, and the other names people really use. Join them in one sentence on your About page (\"Harbor & Pine Coffee is run by Harbor and Pine Roasters LLC\"), put the same values in legalName, name and alternateName, and then correct only the spellings that fit none of the three.",
      intro: [
        "Written December 15, 2026 (JST). The Google, plugin and government pages cited here were read the same day.",
        "No AI company publishes how it decides that two spellings are the same business. These steps remove causes of confusion. AI answers change from day to day and with the wording of the question, so nothing here guarantees that your name will appear or be correct.",
        "For the whole About page, see [AI search for company profile pages](/guide/company-profile-page-ai-search). This guide covers the name only. The businesses in the examples are fictional.",
      ],
      sections: [
        {
          heading: "Five kinds of variation, and the three to fix first",
          paragraphs: [
            "A missing space and a different spelling are both called \"inconsistent\", but they do not cause the same trouble. Sort yours into these groups before you change anything.",
          ],
          table: {
            head: ["Kind", "Example", "Urgency"],
            rows: [
              ["Case, spacing", "HARBOR & PINE COFFEE / Harbor&Pine Coffee", "Low. Correct it when you see it"],
              ["Legal suffix", "Harbor & Pine Coffee / Harbor & Pine Coffee, LLC", "Low. Keep the suffix where the legal name belongs"],
              ["Spelling", "Harbor / Harbour, Coffee / Coffees", "High. Choose one spelling"],
              ["Short forms", "Harbor & Pine / H&P Coffee", "High. Say that they are the same business"],
              ["Legal name differs from trading name", "Harbor and Pine Roasters LLC (company) and Harbor & Pine Coffee (shop)", "High. State who runs what"],
            ],
            caption: "Compiled by Nurevo. Urgency reflects whether plain text matching can treat the two forms as one name. Names written in two scripts, such as Japanese and Latin letters, also belong in the high group.",
          },
        },
        {
          heading: "Why \"use the exact same name everywhere\" does not work",
          paragraphs: [
            "Use the full legal name everywhere and you run into Google Business Profile's rules. Use only the sign name everywhere and the link to the company on your contracts disappears. Here is what each place asks for.",
          ],
          table: {
            head: ["Place", "Form it asks for", "What to avoid"],
            rows: [
              ["Company register", "The registered name, including the words your jurisdiction requires for the company type", `Assuming a translation counts. In Japan, for example, "Co.,Ltd." cannot stand in for 株式会社 in a registered name ([Ministry of Justice, Japanese](${SRC.moj}))`],
              ["Google Business Profile", `The real-world name used consistently on your shopfront, website and stationery, and known to customers ([guidelines](${SRC.gbp}))`, "Taglines, locations, opening hours, legal terms such as LLC unless you can show they are part of the name, and the same name repeated in two scripts"],
              ["Site name in Google Search", `A concise, well-known name: "Google", not "Google, Inc." ([site names](${SRC.siteName}), updated 2026-12-09)`, "Generic phrases that could describe any business, such as calling yourself the best dentist in a state"],
              ["Organization structured data", `The same name and alternateName as your site name, and legalName when the registered name differs ([Google](${SRC.org}))`, "Names that never appear in the page text"],
            ],
          },
          after: [
            "For most shops and small companies, then, name holds the name on the sign, without the legal suffix. If the company name itself is what customers know, use that as the display name. What matters is deciding which form goes where before you start editing.",
          ],
        },
        {
          heading: "Step 1: decide three names and keep a name ledger",
          paragraphs: [
            "Make a four-row sheet and share it with everyone who edits your site, including your agency. When you register on a new social network or booking site, copy from the ledger. Never retyping the name is the cheapest prevention there is.",
          ],
          table: {
            head: ["Role", "How to decide", "Example (fictional)", "Where it goes"],
            rows: [
              ["Registered name", "Exactly as on the register. A sole trader can use the trading name and the owner's name", "Harbor and Pine Roasters LLC", "About page, terms, privacy policy, contracts, legalName"],
              ["Display name", "The one name on the sign that customers say", "Harbor & Pine Coffee", "Site title, logo alt text, Google Business Profile, social profiles, booking sites, name"],
              ["Other names", "Short forms, former names and other-language names in real use. Three or four at most", "Harbor & Pine, H&P Coffee", "A sentence on the About page, alternateName"],
              ["Do not use", "Misspellings and old forms to correct on sight", "Harbour & Pine, Harbor & Pine Coffees", "Nowhere"],
            ],
          },
          after: [
            "If you cannot choose between two display names, look at a photo of your sign. The name used on real signs and stationery is also what Google Business Profile goes by. If you use a different name online only, bring the online name into line with the sign.",
          ],
        },
        {
          heading: "Step 2: write the sentence that joins the names",
          paragraphs: [
            "Do this in the visible text before touching structured data. A table that lists several names does not say whether they are one business or three. A sentence with a verb does.",
          ],
          list: [
            "Company and shop have different names: \"Harbor & Pine Coffee is a cafe in Portland, Maine, run by Harbor and Pine Roasters LLC.\"",
            "Short forms: \"Regulars call us Harbor & Pine, and our bags say H&P Coffee.\"",
            "Renamed: \"In April 2024 we changed our name from Pier Street Coffee to Harbor & Pine Coffee. The owner and address are the same.\"",
            "A similar name nearby: \"We are not connected with Harbor Pines Catering in Bangor.\" State the fact and leave it there.",
            "Several locations: on your own site, choose one pattern for branch names (Harbor & Pine Coffee, Old Port). On Google Business Profile, locations in one country normally share one name, and the place is not added to it.",
          ],
          after: [
            "Do not delete the old name after a rebrand. People and AI can get from the old name to the new one only if some page carries both.",
          ],
        },
        {
          heading: "Which variations can software match? A test with Nurevo's name matcher",
          paragraphs: [
            "Nurevo checks whether an AI answer names a business. Its matcher evens out case, full-width letters, spacing and accents, reads \"&\" as \"and\", and then looks for the registered name as whole words. Names that are merely similar do not count. We entered \"Harbor & Pine Coffee\" and ran the matcher on other spellings on December 15, 2026.",
          ],
          table: {
            head: ["Spelling in the answer", "Matched?", "Why"],
            rows: [
              ["HARBOR & PINE COFFEE", "Yes", "Case is ignored"],
              ["Harbor&Pine Coffee", "Yes", "Spacing is ignored"],
              ["Harbor and Pine Coffee", "Yes", "& is read as \"and\""],
              ["Harbor & Pine Coffee, LLC", "Yes", "Contains the name"],
              ["Harbor & Pine Coffee Roasters", "Yes", "Contains the name, even if it is another business"],
              ["Harbor-Pine Coffee", "No", "The \"and\" is missing"],
              ["Harbour & Pine Coffee", "No", "Different spelling"],
              ["Harbor & Pine Coffees", "No", "Different word"],
              ["H&P Coffee", "No", "Abbreviation"],
              ["Harbor & Pine", "No", "Shorter than the name entered"],
            ],
            caption: "Output of Nurevo's own matching code on a fictional name. It does not show how ChatGPT, Perplexity or any other AI makes the decision.",
          },
          after: [
            "AI models also read meaning, so they may connect names this matcher cannot, and they may also merge you with a similar business. The table still gives a working order: one sentence that explains your short form is worth more than a week of correcting capitals.",
            "It is also a warning about measurement. If your tracking tool or spreadsheet looks for the display name only, an answer that recommends \"H&P Coffee\" is counted as a miss. Include the other names from your ledger.",
          ],
        },
        {
          heading: "Step 3: find and correct stray spellings on your own site",
          paragraphs: [
            "Search Google for site:yourdomain.com \"Harbour & Pine\" to find stray spellings on indexed pages. It will not list every page, so use the search box on the Pages and Posts screens in WordPress as well.",
            `If your server has WP-CLI, the [search-replace command](${SRC.wpcli}) with --dry-run counts matches without saving anything.`,
          ],
          code: CLI_EN,
          after: [
            "Your table name may not be wp_posts. Look at the matches page by page first, and run a real replacement only after taking a backup and checking that nothing should stay as it is.",
            "Some text must stay: the former name in your history, old press releases, customer reviews and quotations. They were true when written.",
            "Places that are easy to miss: the copyright line in the footer, logo alt text, automatic reply emails, PDF brochures, the Site Title under Settings > General, and og:site_name. Google says it looks at og:site_name, the title element, headings and other home page text as well as structured data when it chooses a site name.",
          ],
        },
        {
          heading: "Step 4: name vs alternateName vs legalName",
          paragraphs: [
            "The three roles in your ledger map onto three properties: the display name is name, the other names are alternateName, and the registered name is legalName.",
          ],
          code: JSONLD_EN,
          after: [
            `schema.org defines [legalName](${SRC.legalName}) as "The official name of the organization, e.g. the registered company name." Google describes it as the field to use when the registered name differs from name. If they are the same, leave it out.`,
            "There is one WebSite name for the whole site. Google supports one site name per domain or subdomain and none for a subdirectory such as example.com/shop/. A shop that needs its own site name needs its own subdomain or domain.",
            "List alternateName values in order of preference. It is not a place for search phrases such as \"best coffee Portland\" or for names nobody uses.",
            `The Rich Results Test does not cover site names, so check the syntax with the [Schema Markup Validator](${SRC.validator}). Google says a changed site name can take days to weeks to show.`,
          ],
        },
        {
          heading: "Step 5: where the name lives in WordPress",
          paragraphs: [
            "WordPress sites have several name fields, and correcting one can leave an old name in another. Find the rows for the plugins you use and paste from the ledger.",
          ],
          table: {
            head: ["Field", "Enter", "Where it appears"],
            rows: [
              ["Settings > General > Site Title", "Display name", "Theme header, page titles"],
              ["Yoast SEO > Settings > Site basics: Website name / Alternate website name", "Display name / other name", `name and alternateName of WebSite ([Yoast help](${SRC.yoast}))`],
              ["Yoast SEO > Settings > Site representation: Organization / Alternate organization name", "Display name / other name", "name and alternateName of Organization"],
              ["Rank Math, Local SEO: Website Name / Website Alternate Name", "Display name / other name", `name and alternateName of WebSite ([Rank Math](${SRC.rankmath}))`],
              ["Rank Math: Person/Organization Name", "Display name", "The business name"],
              ["Nurevo AIO: Name", "Display name", "name of the business and of WebSite, and the heading of llms.txt"],
            ],
          },
        },
        {
          heading: "Using Nurevo AIO: adding other names and the legal name",
          paragraphs: [
            `[Nurevo AIO (free)](${WP_ORG}) publishes its Name field in three places with the same spelling: the business's structured data, the WebSite structured data and the heading of llms.txt. If the field is empty, it suggests a value from your SEO plugin or site title, so check that it is the display name from your ledger. A name you typed is never overwritten.`,
            "There is no field for other names or the registered name. If you need them, add them with the developer filters, in a child theme's functions.php or a code snippets plugin.",
          ],
          code: FILTER_EN,
          after: [
            "With Yoast SEO, Rank Math, All in One SEO or Slim SEO active, only the business details that plugin does not already publish are added, so names you set there win. The SEO plugin's WebSite data stays as it is, so enter the site's alternate name in the SEO plugin's own field.",
            "Since version 0.9.1 Nurevo AIO also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit. Whatever the combination, finish by viewing the source of a public page and checking the names against the ledger.",
          ],
        },
        {
          heading: "Step 6: outside your site, start with what you control",
          list: [
            "Profiles you can edit: Google Business Profile, Bing Places, your business details on Apple Maps, social profiles, booking sites and job listings. Put only the display name in the name field, and mention the company name in the description.",
            "Pages others will correct if asked: trade associations, local directories, partner pages and articles. Send one request with the correct display name and your site's URL.",
            "Pages you cannot change: personal blogs, old news and the wording of reviews. Leave them, and let the joining sentence on your own site explain the connection.",
          ],
          after: [
            "A large change to the name on a Business Profile can make Google treat it as a new business, which means marking the old profile closed and creating another. Decide first whether you are correcting a spelling or the business itself has changed. For wrong addresses and phone numbers in listings, see [how to fix business listings](/guide/fix-business-listings-ai-search). For names on translated pages, see [multilingual sites](/guide/multilingual-site-ai-search).",
          ],
        },
        {
          heading: "How to check: ask about each kind of name",
          paragraphs: [
            "Ask these five questions in ChatGPT, Perplexity and Google's AI Mode before you start and again a month after the changes. Ask each about three times on different days and write down the answers.",
          ],
          table: {
            head: ["Question", "What to look for"],
            rows: [
              ["\"What is Harbor & Pine Coffee?\" (display name)", "Correct owner, place and type of business"],
              ["\"What does Harbor and Pine Roasters LLC do?\" (registered name)", "Does it lead to the shop?"],
              ["\"Where is H&P Coffee in Portland?\" (short form)", "The same address as the display name"],
              ["\"Is Pier Street Coffee still open?\" (former name)", "Is the change of name explained?"],
              ["\"Are Harbor & Pine Coffee and Harbor Pines Catering the same company?\" (similar name)", "Does it say no, and which page is cited?"],
            ],
          },
          after: [
            "When an answer is wrong, open the cited page. If it is yours, correct the text. If it is not, consider asking the publisher. An answer with no source may come from older training data and may not change soon.",
            "Nurevo's free monthly AI check asks questions built from your business type and area, without your name, and looks for the name in the answers. It counts the name you entered, that name without a suffix such as Inc. or LLC, the name in your published structured data, and your domain name. It does not use alternateName today, so check short forms by hand with the table above. Measurement on Pro (from USD 99 a month) currently covers Perplexity, with ChatGPT once it is configured.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "A ledger exists with the registered name, display name, other names and spellings not to use",
            "The display name matches the physical sign",
            "The About page and home page have a sentence that joins the names",
            "A former name is recorded with the date of the change and what stayed the same",
            "name, alternateName and legalName match the ledger, and the same names appear in the page text",
            "WebSite and the business have the same name",
            "The WordPress Site Title and the SEO plugin's name fields agree",
            "The Google Business Profile name has no tagline, location or second script",
            "The footer, automatic emails and PDF brochures have been checked",
            "Answers to the five questions were saved before any change",
          ],
        },
      ],
      faqs: [
        { q: "Does mixing \"Inc.\" and no \"Inc.\" hurt AI visibility?", a: "No official source says so, and a legal suffix is one of the easier variations for text matching. Use the full form where the legal name belongs and correct the rest when you see it. Explaining how the shop name and company name relate comes first." },
        { q: "Should name in structured data include LLC or Inc.?", a: "If the suffix is not on your sign or logo, we suggest leaving it out of name and putting the registered name in legalName. Google recommends using the same name as your site name, and for site names it prefers the concise, well-known form." },
        { q: "How many alternateName values can I add?", a: "Google's site name page gives no maximum and asks you to list several values in order of preference. Keep to short forms, former names and other-language names that are really in use. Three or four is usually enough, and there is no need to list possible typos." },
        { q: "Can I put my name in two languages on Google Business Profile?", a: "No. Google's guidelines do not allow a name repeated in two scripts, even when the sign shows both. Choose one for the profile and mention the other on your site and in the description." },
        { q: "We just rebranded. Should we remove the old name?", a: "Keep it in one or two places, such as your history and the announcement, with the date and both names. Use only the new name in footers, profiles and name fields. That way someone who searches for the old name can still find the new one." },
        { q: "AI confuses us with a company that has a similar name. Will consistent naming fix it?", a: "It may not be enough. Put facts the other company does not share, such as location, founding year, owner and services, close to your name, and add one sentence saying you are not connected. There is no set time for AI answers to change." },
        { q: "I am a sole trader with no registered company name. What goes in legalName?", a: "Leave it out. Google's Organization structured data has no required properties. Put your trading name in name and, if you are happy to publish it, say who runs the business in the page text." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See what your site tells AI today",
        body: "Enter your URL in the free check, with no sign-up, to see whether your site has business structured data and llms.txt and whether AI search crawlers can read it. On WordPress, the free plugin publishes your display name with the same spelling in structured data and llms.txt.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install the free WordPress plugin", href: WP_ORG },
      },
      footnote: "Google, Google Business Profile and Google Search are trademarks of Google LLC, ChatGPT of OpenAI, Perplexity of Perplexity AI, Bing of Microsoft and Apple of Apple Inc. WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and the names of other companies cited in this guide are trademarks or registered trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies. The businesses used as examples are fictional.",
    },
  },
};
