// Content page (agencies): AI search work on CLIENT sites built on hosted
// builders and SaaS platforms (Wix, Shopify, Webflow, Squarespace, STUDIO),
// where the agency cannot install a WordPress plugin. Focus: what AI reads is
// the same on every platform; what differs is which of those things the agency
// can change, where, and on which plan. A per-platform table, a first audit in
// five steps that works without admin access, when migration is (not) worth
// suggesting, and Nurevo's own survey data on non-WordPress agency sites.
// Separate from robots-txt-ai-crawlers / llms-txt (how to write the files),
// agency-aeo-first-audit-proposal (proposal and first audit in general),
// online-shop-ai-search (shop owner side) and site-renewal-ai-search.
//
// Written 2026-12-08 14時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt): the plugin runs on WordPress only. The free check at /check
// takes any public URL (same wording as other guides: structured data,
// llms.txt, AI crawler rules). Partner program at /partner/.
// Nurevo survey numbers come from research-wordpress-vs-non-wordpress-2026
// (agency sites, Nov 2026): JSON-LD WP 88.8% / non-WP 17.6%; llms.txt 29.6% /
// 9.8%; AI bot blocking (of sites with robots.txt) 3.7% / 13.3%; Japan non-WP
// 191 sites: JSON-LD 28.3%, robots.txt 45.0% (WP 72.9%, 95.6%).
//
// Outside facts checked 2026-12-08:
// - Wix Help (ja): robots.txt editor under SEO・GEO > ツールと設定, "advanced",
//   care team does not support problems caused by edits; AI crawler example
//   (CCBot, GPTBot, ChatGPT-User, BingAI) and per-page nosnippet robots meta;
//   llms.txt auto-generated, needs upgraded plan + custom domain + indexing,
//   view / edit (editing stops auto-updates) / reset / switch off; feature
//   request page (2025-09-24) says only some sites have it, rolling out;
//   AI Search Lab blog (2026-09-10) says premium eCommerce plans.
//   Structured markup (upd 2026-04-29): JSON-LD only, <=7,000 chars, up to 5
//   per page, static pages only. Presets (upd 2026-11-18): Stores product,
//   Bookings service (Course), blog posts, Events, Portfolio; up to 5 per page
//   type incl. presets; LocalBusiness not among presets.
//   AI visibility overview: ChatGPT, Gemini, Perplexity tabs; needs 50 unique
//   visitors in the past 30 days; up to 50 saved questions.
//   MCP (upd 2026-10-02): every Wix site acts as an MCP server at
//   <site>/_api/mcp, public information only.
// - Shopify: shopify.dev robots.txt.liquid (replaces generated output; save a
//   copy and compare; use Liquid objects); Help Center (ru): unsupported
//   customization, Support cannot help, misuse can lose all traffic; AI
//   crawlers: network-level bot management by Shopify, advises against
//   proxies; robots rules advisory; blocking AI bots does not stop Shopify
//   Catalog sending product data to activated agentic storefronts (ChatGPT,
//   Microsoft Copilot). shopify.dev llms.txt.liquid: by default Shopify manages
//   /llms.txt by mirroring /agents.md; add the template only for different
//   content; Liquid context limited to request and agents. Community thread
//   (user posts, May 2026) on the change: not official, not used for dates.
//   Shopify Japan blog (2026-07-23): theme-dependent structured data for
//   product and article pages via structured_data filter. Help Center (ja)
//   Catalog: fields title, description, images, type/vendor/collections/tags,
//   barcodes, variants; "may increase" likelihood.
// - Webflow Help: llms.txt upload Site settings > SEO > LLMs.txt, UTF-8, under
//   100 KB, served at custom domain root after publishing, not on staging
//   domain; launched 2025-07-23 (Webflow updates). robots.txt rules in Site
//   settings > SEO > Indexing; Content-Signal header option described as a
//   proposed extension, not yet a standard.
// - Squarespace: official help page could not be fetched. PetaPixel
//   (2023-11-30): Crawlers panel with search engine and AI crawler options,
//   default allows both. Collaborada (third party, upd 2026-04): robots.txt
//   cannot be edited directly; Settings > Crawlers checkboxes rewrite it.
// - STUDIO: official help pages could not be read. GORO (agency, upd
//   2026-10-20): custom code before </head> and </body> on paid plans, not on
//   the free plan; no per-article noindex for CMS; no direct HTML edit/export.
//   NOROSHI (2022-12-21): page settings include a structured data field.
//   Official community thread on robots.txt is marked resolved but the answer
//   could not be read, so robots.txt and llms.txt are written as "check it".
// Not stated on purpose: plan names and prices of any platform, CWV or speed
// claims, citation-rate statistics from vendor articles, whether any platform
// is "better" for AI search.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  wixRobots: "https://support.wix.com/ja/article/%E3%82%B5%E3%82%A4%E3%83%88%E3%81%AE-robotstxt-%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB%E3%82%92%E7%B7%A8%E9%9B%86%E3%81%99%E3%82%8B",
  wixAiBlock: "https://support.wix.com/ja/article/サイトから-ai-クローラをブロックする",
  wixLlms: "https://support.wix.com/ja/article/サイトの-llmstxt-ファイルについて",
  wixLlmsReq: "https://support.wix.com/ja/article/seo-リクエスト：すべてのサイトで-llmstxt-を利用できるようにしたい",
  wixLlmsEn: "https://support.wix.com/en/article/understanding-your-sites-llmstxt-file",
  wixGeo: "https://www.wix.com/studio/ai-search-lab/wix-geo-features",
  wixMarkup: "https://support.wix.com/ja/article/構造化マークアップをサイトのページに追加する-6322048",
  wixPreset: "https://support.wix.com/ja/article/サイトページのプリセットマークアップについて",
  wixVis: "https://support.wix.com/ja/article/ai-visibility-overview",
  wixMcp: "https://support.wix.com/ja/article/ai-ツール：wix-サイトを-ai-プラットフォームに接続する",
  shopRobots: "https://shopify.dev/docs/storefronts/themes/architecture/templates/robots-txt-liquid",
  shopRobotsHelp: "https://help.shopify.com/ru/manual/promoting-marketing/seo/editing-robots-txt",
  shopLlms: "https://shopify.dev/docs/storefronts/themes/architecture/templates/llms-txt-liquid",
  shopSchema: "https://www.shopify.com/jp/blog/ecommerce-schema",
  shopCatalog: "https://help.shopify.com/ja/manual/shopify-catalog/optimizing-products",
  wfLlms: "https://help.webflow.com/hc/en-us/articles/43240104183315-Upload-an-llms-txt-file-to-your-site",
  wfLlmsLaunch: "https://webflow.com/updates/introducing-llmstxt",
  wfRobots: "https://help.webflow.com/hc/en-us/articles/41954080897683-Set-robots-txt-rules",
  sqPeta: "https://petapixel.com/2023/11/30/photographers-alarmed-over-squarespaces-auto-opt-in-of-ai-crawlers",
  sqCollab: "https://www.collaborada.com/blog/robots-txt-guide",
  studioGoro: "https://studio-goro.com/column/knowledge/studio_cannot",
  studioNoroshi: "https://noroshi.design/blog/studio-seo",
  studioCommunity: "https://community-ja.studio.design/c/publish/studio-robots-txt",
  insidea: "https://insidea.com/blog/seo/is-wix-good-for-seo-and-aeo",
  passionfruit: "https://www.getpassionfruit.com/blog/seo-aeo-for-wix-squarespace-without-migrating-platforms",
  elementor: "https://elementor.com/blog/which-website-builder-is-best-for-ai-seo/",
  hubspot: "https://blog.hubspot.com/website/best-website-builder-for-aeo-platforms-marketers-actually-use-to-boost-llm-visibility",
  hashmeta: "https://hashmeta.com/blog/wix-ai-vs-wordpress-ai-which-builder-is-smarter/",
  wixHarmony: "https://www.wix.com/studio/ai-search-lab/ai-search-on-wix-harmony",
  webtan: "https://webtan.impress.co.jp/e/2026/01/21/51849",
  anzu: "https://blog.anzudesignlogue.com/studio-seo-settings-checklist/",
  galera: "https://galera.co.jp/blog/SaXuvSMS",
  penta: "https://www.pentaprogram.tokyo/blog/studio/",
};

export default {
  slug: "agency-non-wordpress-client-sites-ai-search",
  targetQueries: [
    "Wix AI検索対策 制作会社",
    "Shopify llms.txt robots.txt AI クローラー",
    "STUDIO AI検索 LLMO 対策",
    "AEO for Wix Squarespace Shopify client sites agency",
    "non-WordPress website AI search optimization",
    "Webflow llms.txt robots.txt AI crawlers",
  ],
  related: ["robots-txt-ai-crawlers", "llms-txt", "agency-aeo-first-audit-proposal", "online-shop-ai-search", "research-wordpress-vs-non-wordpress-2026"],
  locales: {
    ja: {
      title: "Wix・Shopify・STUDIOのAI検索対策：制作会社の点検表 | Nurevo",
      description: "WordPress以外のお客様のサイトで制作会社が変えられる場所（robots.txt・llms.txt・構造化データ）を、Wix・Shopify・Webflow・Squarespace・STUDIOで比べました。",
      h1: "WordPress以外のお客様のサイトのAI検索対策：Wix・Shopify・Webflow・Squarespace・STUDIOで制作会社ができること",
      lead: "AIが読むもの（ページの本文、構造化データ、robots.txt、llms.txt）は、どのサービスで作ったサイトでも同じです。違うのは「制作会社がそのどれを、どの画面から、どこまで変えられるか」です。Wix と Shopify は robots.txt・llms.txt・構造化データのどれにも手が入りますが、制限と注意書きがあります。Squarespace は robots.txt を直接は書けず、STUDIO は公式の情報で確かめられない点が残ります。まずお客様のサイトの /robots.txt・/llms.txt・ページのソースを外から確かめ、変えられる場所と変えられない場所を表にしてから提案します。",
      intro: [
        "作成日：2026年12月8日（JST）。対象は、WordPress 以外のサービスで作ったお客様のサイトを持っている制作会社とフリーランスです。各サービスの画面や仕様は、2026年12月8日に公式のヘルプ（読めなかったものは第三者の記事、その旨を明記）で確かめた時点のものです。サービスの仕様は予告なく変わるので、作業の前にお客様の管理画面で確かめてください。",
        "どのサービスでも、この作業でAIの回答に出ることを約束はできません。AIの回答は日や聞き方で変わります。この記事は「どれがAI検索に強いか」を決める比較ではなく、いまのサービスのまま何ができるかを整理するためのものです。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「Wix AI検索対策」「STUDIO LLMO」「AEO Wix Squarespace」などで上位に出る記事を10本読みました（2026年12月8日）。英語では [INSIDEA](${SRC.insidea})（10月更新）、[Passionfruit](${SRC.passionfruit})（11月）、[Elementor](${SRC.elementor})（6月更新）、[HubSpot](${SRC.hubspot})（3月更新）、[Hashmeta](${SRC.hashmeta})（11月更新）、[Wix AI Search Lab](${SRC.wixHarmony})（9月）、日本語では [Web担当者Forum のイベント記事](${SRC.webtan})（1月）、[anzuDESIGN](${SRC.anzu})（2025年6月）、[Galera](${SRC.galera})（2023年10月）、[Pentaprogram](${SRC.penta})（2022年、2026年10月に追記）です。`,
            "多くはサービスの会社自身か、そのサービスへの移行や運用を売る会社が書いたもので、記事どうしで事実が食い違う点もありました（Wix の robots.txt を「編集できる」とする記事と「限られる」とする記事など）。",
          ],
          table: {
            head: ["抜けていた点", "なぜ制作会社が困るか"],
            rows: [
              ["5つのサービスを同じ物差しで並べた表", "Shopify を表に入れた記事は1本だけ、STUDIO を AI 検索の観点で扱った記事はなかった。お客様のサービスが混ざっている制作会社は、サービスごとに調べ直すことになる"],
              ["管理画面に入れなくてもできる点検", "どの記事も管理画面の操作から始まる。提案前の段階では、外から見える /robots.txt・/llms.txt・ソースで確かめる手順が要る"],
              ["サービスが自動で出すものと、上書きしたときの影響", "Wix の llms.txt は編集すると自動更新が止まる、Shopify の robots.txt.liquid は生成された内容を置き換える、といった「触ると何が止まるか」がまとまっていない"],
              ["日本の制作会社がよく使うサービス", "STUDIO の記事は従来の SEO 設定だけで、AI のクローラーや llms.txt には触れていない"],
              ["移行を勧める・勧めない基準", "WordPress のプラグインの会社は移行を勧め、サービスの会社は移行不要と書く。お客様の負担から判断する基準がない"],
            ],
            caption: "個別の記事の評価ではなく、お客様のサイトでこの作業をするときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "まず結論：AIが読むものは同じ、触れる場所が違う",
          paragraphs: [
            "ChatGPT や Perplexity、Google の AI による概要が回答に使うのは、どのサービスで作ったかに関係なく、公開されているページの中身です。制作会社が確かめて整えるのは次の4つで、これは WordPress でも同じです。",
          ],
          list: [
            "ページの本文：店名・住所・料金・営業時間・サービスの範囲などの事実が、画像の中ではなく文字として書かれているか。",
            "構造化データ（JSON-LD）：その事実が、機械が読める形でも書かれているか。本文と食い違っていないか。",
            "robots.txt：AI 検索の回答に使われるクローラーを、意図せず止めていないか。",
            "llms.txt：主なページの案内を AI 向けに置くか。置く場合、中身が古くなっていないか。",
          ],
          after: [
            `書き方そのものは「[robots.txt でAIクローラーを許可する方法](/guide/robots-txt-ai-crawlers)」と「[llms.txt の書き方](/guide/llms-txt)」で説明しています。この記事は、WordPress のようにプラグインやファイルで直接手を入れられないサービスで、どこまで変えられるかを整理します。`,
          ],
        },
        {
          heading: "サービスごとの「変えられる場所」の比較表",
          paragraphs: [
            "2026年12月8日に確かめた内容です。料金プランの名前と価格はサービスごとに変わるので、表には入れていません。「確かめられず」は、公式の情報を読めなかった、または書かれていなかったものです。",
          ],
          table: {
            head: ["サービス", "robots.txt", "AI のクローラーの扱い", "llms.txt", "構造化データ"],
            rows: [
              ["Wix", "管理画面の robots.txt エディタで編集できる。公式は「高度な機能」とし、編集で起きた問題はサポートの対象外", "robots.txt に書くか、ページごとの robots メタタグ（nosnippet）。既定の方針は書かれていない", "自動で作られ、表示・編集・停止ができる。編集すると自動更新が止まる。使えるサイトは一部で、順に広げているとされる", "JSON-LD のみ。1ページ5つまで・1つ7,000文字まで・静的なページだけ。商品・予約・ブログ・イベントなどはプリセットあり"],
              ["Shopify", "テーマに robots.txt.liquid を足すと、生成された内容を置き換えられる。公式はサポート対象外の設定とし、誤用で流入をすべて失うおそれがあると注意", "Shopify がネットワーク側でボットを管理。robots.txt の指示は守られない場合もある。ブロックしても、有効にした AI の販売チャネルへの商品データの送信は止まらない", "既定で Shopify が /agents.md の中身を /llms.txt に出す。別の中身が必要なときだけ llms.txt.liquid を足す", "テーマによって、商品と記事のページに基本の構造化データが自動で出る。足りないものはテーマのコードかアプリで足す"],
              ["Webflow", "サイトの設定の SEO > Indexing でルールを書ける", "robots.txt のルールで指定。Content-Signal の行も書けるが、公式も「まだ標準ではない」と説明", "サイトの設定の SEO > LLMs.txt からファイルをアップロード（UTF-8・100KB 未満）。独自ドメインで公開した後に置かれる", "今回は公式の説明を確かめられず"],
              ["Squarespace", "直接は編集できない（第三者の記事）", "設定の「Crawlers」で AI のクローラーをまとめて止めるかどうかを選ぶ。既定は許可", "確かめられず", "確かめられず"],
              ["STUDIO", "確かめられず（公式コミュニティに質問はあるが、回答を読めなかった）", "確かめられず", "確かめられず", "有料プランで head の末尾にコードを入れられる（第三者の記事）。ページ設定に構造化データの欄（2022年の第三者の記事）"],
            ],
            caption: "出典は各節のリンクを参照。Squarespace と STUDIO は公式のヘルプを読めなかったため、第三者の記事によるものを含みます。",
          },
        },
        {
          heading: "Wix：変えられる場所が多い。自動のものを上書きするかを決める",
          paragraphs: [
            `Wix は robots.txt を管理画面の「SEO・GEO」>「ツールと設定」>「robots.txt エディタ」で編集できます。公式のヘルプは、これを高度な機能とし、編集でサイトが検索結果から消えることがある、編集で起きた問題はカスタマーケアの対象外、と書いています（[Wix ヘルプ：robots.txt](${SRC.wixRobots})）。AI のクローラーを止める例として CCBot・GPTBot・ChatGPT-User などを挙げていますが（[Wix ヘルプ：AI クローラー](${SRC.wixAiBlock})）、お客様の目的が「AI 検索に出たい」なら、止めるのは学習用と考えられるボットだけにするか、何も足さないのが基本です。ChatGPT-User のように、ユーザーの質問に答えるためにページを取りに来るボットを止めると、回答で読まれにくくなります。`,
            `llms.txt は Wix が自動で作り、管理画面で表示・編集・停止ができます。前提として、プランのアップグレード、独自ドメインの接続、検索エンジンのインデックスの許可が要ります。編集して保存すると自動の更新が止まり、「初期設定に戻す」で自動に戻ります（[Wix ヘルプ：llms.txt](${SRC.wixLlms})）。一方、要望を集めるページ（2025年9月更新）は「一部の Wix サイトでのみ使用できる」としており（[Wix ヘルプ：要望](${SRC.wixLlmsReq})）、Wix の AI Search Lab のブログ（2026年9月）は対象を上位の ECプランとしています（[Wix AI Search Lab](${SRC.wixGeo})）。お客様のサイトで使えるかは、管理画面で確かめるのが確実です。`,
            `構造化データは JSON-LD だけを受け付け、1ページに5つまで、1つ7,000文字まで、追加できるのは静的なページだけです（[Wix ヘルプ：構造化マークアップ](${SRC.wixMarkup})）。ストアの商品、予約サービス、ブログ記事、イベント、ポートフォリオにはプリセットが自動で付きますが、店舗の情報（LocalBusiness）はプリセットの一覧にありません（[Wix ヘルプ：プリセット](${SRC.wixPreset})）。店舗のお客様なら、トップページか会社概要のページに LocalBusiness の JSON-LD を自分で足すのが主な作業になります。`,
            `このほか、Wix には ChatGPT・Gemini・Perplexity での登場を見る「AI 検索結果概要」があります。過去30日のユニークな訪問者が50人以上のサイトで表示され、質問は50個まで保存できます（[Wix ヘルプ：AI 検索結果概要](${SRC.wixVis})）。また、すべての Wix サイトは「<サイトのURL>/_api/mcp」で MCP のサーバーとして動き、公開されている情報だけを AI に渡すと説明されています（[Wix ヘルプ：AI プラットフォームに接続](${SRC.wixMcp})）。お客様に説明するときは、これらがサービス側の機能であり、出し方や数え方はサービスが決めていることも添えます。`,
          ],
        },
        {
          heading: "Shopify：既定のままで足りることが多い。上書きは最後の手段",
          paragraphs: [
            `Shopify は robots.txt を既定で作り、多くのストアにはそれで足りるとしています。変えるときはテーマに robots.txt.liquid を足し、生成された内容を置き換えます。公式の開発者向け文書は、公開前に今の /robots.txt を保存して比べること、用意された Liquid のオブジェクトを使うことを強く勧めています（[shopify.dev：robots.txt.liquid](${SRC.shopRobots})）。ヘルプセンターは、これをサポート対象外の設定とし、誤った使い方で流入をすべて失うおそれがあると注意しています（[Shopify ヘルプ](${SRC.shopRobotsHelp})）。`,
            "同じヘルプには AI のクローラーの説明もあります。ボットの管理は Shopify がネットワーク側で行い、Shopify の前にプロキシを置くことは勧めていません。robots.txt の指示は守らないクローラーもあります。また、robots.txt で AI のボットを止めても、ストアが有効にした AI の販売チャネル（ChatGPT や Microsoft Copilot）への、Shopify Catalog を通じた商品データの送信は止まりません。お客様が「AI に商品を出したくない」と言うときは、robots.txt ではなく販売チャネルの設定の話になります。",
            `llms.txt は、既定で Shopify が /agents.md の中身を /llms.txt にも出す形になっています。テーマに llms.txt.liquid を足すと /llms.txt だけを別の中身にできますが、公式は「ほとんどの場合、足さない」と書き、使える Liquid のオブジェクトも request と agents に限られます（[shopify.dev：llms.txt.liquid](${SRC.shopLlms})）。以前に自分で /llms.txt を置いていたストアは、今どの中身が出ているかを一度開いて確かめます。`,
            `構造化データは、テーマによって商品と記事のページに基本のものが自動で出ます（[Shopify ブログ（2026年7月）](${SRC.shopSchema})）。制作会社の作業は、テーマが何を出しているかを確かめ、アプリやテーマの改修で同じ型を二重に出していないかを見ることです。AI の販売チャネル向けには、商品名・説明・画像・種類やタグ・バーコード・バリエーションを整えることが勧められています（[Shopify ヘルプ：AI プラットフォーム向けの商品の最適化](${SRC.shopCatalog})）。商品ページの書き方は「[ネットショップのAI検索対策](/guide/online-shop-ai-search)」にまとめています。`,
          ],
        },
        {
          heading: "Webflow と Squarespace",
          paragraphs: [
            `Webflow は2025年7月23日から、サイトの設定の SEO > LLMs.txt で llms.txt をアップロードできます（[Webflow のお知らせ](${SRC.wfLlmsLaunch})）。UTF-8 で100KB 未満のファイルが、公開後に独自ドメインの直下に置かれ、Webflow の仮のドメインには置かれません（[Webflow ヘルプ：llms.txt](${SRC.wfLlms})）。自動では作られないので、ページを増やしたら制作会社が書き直す運用になります。robots.txt はサイトの設定の SEO > Indexing でルールを書けます。同じ画面の Content-Signal の行は、公式も提案中の拡張でまだ標準ではないと説明しています（[Webflow ヘルプ：robots.txt](${SRC.wfRobots})）。`,
            `Squarespace は、設定の「Crawlers」で検索エンジンと AI のクローラーを止めるかどうかを選ぶ形で、既定はどちらも許可です（[PetaPixel（2023年11月）](${SRC.sqPeta})）。第三者の解説（2026年4月更新）によると robots.txt は直接は編集できず、AI のクローラーの選択は GPTBot・ClaudeBot・CCBot・Google-Extended などをまとめて止めるものです（[Collaborada](${SRC.sqCollab})）。ボットを1つずつ選べないので、お客様がこの選択をオンにしている場合は、AI 検索で読まれにくくなる影響と、学習に使われたくないという意向のどちらを取るかを、お客様と話して決めます。公式のヘルプは今回読めなかったので、作業の前に管理画面で確かめてください。`,
          ],
        },
        {
          heading: "STUDIO：確かめられなかった点は、外から確かめる",
          paragraphs: [
            `STUDIO の公式のヘルプは今回読めませんでした。第三者の記事では、有料プランで head と body の末尾にコードを入れられ、無料プランでは入れられないこと、CMS の記事ごとの noindex は設定できないこと、HTML を直接編集・書き出しできないことが挙げられています（[GORO（2026年10月更新）](${SRC.studioGoro})）。ページ設定に構造化データの欄があるとする記事もありますが、2022年のものです（[NOROSHI](${SRC.studioNoroshi})）。`,
            `robots.txt を設定できるかは、公式コミュニティに「解決済み」の質問がありますが、回答を読めませんでした（[STUDIO コミュニティ](${SRC.studioCommunity})）。llms.txt の対応は、確かめた範囲では書かれたものがありません。STUDIO のお客様では、管理画面で探す前に、公開中のサイトの /robots.txt と /llms.txt をブラウザで開き、何が出ているかを記録するところから始めます。構造化データは、head にコードを入れられるプランかどうかで、できる作業が大きく変わります。`,
          ],
        },
        {
          heading: "管理画面に入る前にできる、初回の点検5手順",
          paragraphs: [
            "提案の前は、お客様の管理画面に入れないことがほとんどです。次の5つは、公開中のサイトだけで確かめられます。結果はお客様ごとに1枚の表に残し、どのサービスでも同じ項目で比べます。",
          ],
          list: [
            "サービスを特定する：ページのソースやフッター、お客様への聞き取りで、どのサービスのどのプランかを確かめる。プランで使える機能が変わるサービスが多い。",
            "/robots.txt を開く：AI 検索の回答に使われるクローラー（OAI-SearchBot・ChatGPT-User・PerplexityBot など）を止めていないか。止めているなら、お客様が意図して選んだ設定か、サービスの選択肢をオンにしただけかを聞く。",
            "/llms.txt を開く：あるか、だれが作ったもの（サービスの自動・以前の担当者）か、中身が今のページと合っているか。",
            "ページのソースで「application/ld+json」を探す：主なページ（トップ・会社概要・料金・商品）に構造化データがあるか、型は何か、店名・住所・電話番号が本文と同じか。Google のリッチリザルト テストなどの検証ツールで壊れていないかも見る。",
            "変えられる場所を表にする：上の比較表をもとに、お客様のプランで「変えられる」「変えられるが自動のものを止める」「変えられない」に分け、作業の見積もりと提案の前提にする。",
          ],
          after: [
            `ページの本文が JavaScript を動かさないと出てこない作りになっていないかも、ソースで確かめます。くわしくは「[AIのクローラーと JavaScript](/guide/ai-crawlers-javascript-rendering)」で説明しています。提案書への落とし込みは「[AI検索対策の提案書と初回診断の進め方](/guide/agency-aeo-first-audit-proposal)」が参考になります。`,
          ],
        },
        {
          heading: "移行を勧めるとき、勧めないとき",
          paragraphs: [
            "AI 検索対策だけを理由に、WordPress などへの移行を勧める必要はほとんどありません。上の表のとおり、Wix・Shopify・Webflow では主な4つに手が入ります。移行はお客様の費用と、URL の変更による検索への影響が大きい作業です。",
          ],
          table: {
            head: ["状況", "判断の目安"],
            rows: [
              ["本文の事実が古い・足りない", "移行は不要。どのサービスでも本文を直すのが最初の作業"],
              ["構造化データを足したいが、サービスの上限や対象のページに収まらない", "まず上限内で優先する型（LocalBusiness・Product など）を決める。収まらない量があるなら移行も選択肢"],
              ["robots.txt を直接書けず、止めたくないボットまで止まる", "まずお客様の意向を確かめる。選択肢がまとめての許可・停止だけで、意向と合わないなら移行も選択肢"],
              ["head にコードを入れられないプラン", "上位のプランへの変更と、移行の費用を比べて示す"],
              ["サイトの作り直しが別の理由で決まっている", "移行と同時に整える。「[サイトリニューアルのAI検索対策](/guide/site-renewal-ai-search)」の手順を使う"],
            ],
            caption: "移行するかはお客様の判断です。制作会社は、変えられる・変えられないを事実として示します。",
          },
        },
        {
          heading: "Nurevo の調査で見る、WordPress 以外のサイトの差",
          paragraphs: [
            `Nurevo が2026年11月に Web 制作会社の自社サイト14,361件を調べたところ、トップページに構造化データ（JSON-LD）があったのは WordPress で88.8%、それ以外で17.6%でした。llms.txt は29.6%と9.8%です。robots.txt で AI のボットを止めていたのは WordPress 以外のほうが多く（13.3%と3.7%）、そのほとんどは学習用とされるボットでした。日本の WordPress 以外のサイト（191件）では、JSON-LD が28.3%、robots.txt があったのは45.0%でした（[調査の詳細](/guide/research-wordpress-vs-non-wordpress-2026)）。`,
            "これは制作会社の自社サイトの調査で、サービスごとには分けていません。それでも、WordPress 以外のサイトでは「サービスが自動で出すもの以外は、だれも足していない」ことが多いと読めます。お客様のサイトでも、同じ抜けがあるかを最初に確かめる価値があります。",
          ],
        },
        {
          heading: "Nurevo でできること・できないこと",
          paragraphs: [
            `Nurevo のプラグイン（[WordPress.org で無料](${WP_ORG})）は WordPress 専用で、Wix・Shopify・Webflow・Squarespace・STUDIO には入れられません。これらのサービスでは、この記事の手順で、サービスの管理画面から作業します。`,
            `登録不要の[無料チェック](/check)は、どのサービスで作ったサイトでも URL を入れれば使えます。構造化データ・llms.txt・AI のクローラーの許可の状態が分かるので、上の点検の2〜4番目をまとめて確かめ、お客様への最初の報告に使えます。お客様に WordPress のサイトと WordPress 以外のサイトが混ざっている制作会社向けには、[パートナー制度](${PARTNER})があります。`,
          ],
        },
        {
          heading: "作業前のチェックリスト",
          list: [
            "お客様のサイトのサービスとプランを確かめた。",
            "公開中の /robots.txt を開き、AI 検索のクローラーを止めていないか確かめた。",
            "止めている場合、それがお客様の意図か、サービスの選択肢をオンにしただけかを聞いた。",
            "/llms.txt の有無と、だれが作ったものかを確かめた。",
            "サービスが自動で作る llms.txt や robots.txt を上書きすると何が止まるかを、お客様に説明した。",
            "主なページのソースで JSON-LD の型と中身を確かめ、本文と食い違いがないか見た。",
            "サービスの上限（Wix なら1ページ5つ・7,000文字・静的なページだけ）の中で、足す型の優先順位を決めた。",
            "Shopify では robots.txt.liquid・llms.txt.liquid を足す前に、今の出力を保存した。",
            "変えられる・変えられないを表にして、見積もりと提案の前提にした。",
            "AI の回答は変わること、出ることは約束できないことを、お客様に伝えた。",
          ],
        },
      ],
      faqs: [
        { q: "WordPress 以外のサイトは、AI 検索で不利ですか？", a: "サービスの種類だけで不利になるという公式の説明は、確かめた範囲では見つかりませんでした。AI が読むのはページの中身です。違うのは制作会社が手を入れられる場所で、その差はサービスとプランによります。" },
        { q: "Wix の llms.txt は自分で書き直したほうがよいですか？", a: "自動の内容で足りるなら、書き直さないほうが手間がかかりません。Wix では編集して保存すると自動の更新が止まるため、書き直すなら、ページを増やすたびに直す運用とセットにします。" },
        { q: "Shopify で robots.txt を直せば、ChatGPT への商品の掲載を止められますか？", a: "Shopify のヘルプによると、robots.txt で AI のボットを止めても、ストアが有効にした AI の販売チャネルへの Shopify Catalog を通じた商品データの送信は止まりません。掲載を止めたいときは、販売チャネルの設定を確かめます。" },
        { q: "Squarespace で AI のクローラーを止める設定がオンになっていました。オフにすべきですか？", a: "お客様の意向しだいです。この設定はボットをまとめて止めるため、学習に使われたくない意向と、AI 検索で読まれたい意向がぶつかります。両方の影響を説明して、お客様に決めてもらいます。" },
        { q: "STUDIO で構造化データを入れられますか？", a: "第三者の記事では、有料プランで head の末尾にコードを入れられ、無料プランでは入れられないとされています。公式のヘルプは今回確かめられなかったので、お客様のプランと管理画面で確かめてください。" },
        { q: "管理画面のアカウントは、制作会社用にもらうべきですか？", a: "作業するならもらいます。お客様のアカウントを共有してもらうのではなく、サービスが用意している共同作業者の招待などで、制作会社の担当者ごとに入れるようにし、契約の終了で外せるようにします。" },
        { q: "無料チェックは WordPress 以外のサイトにも使えますか？", a: "使えます。URL を入れると、構造化データ・llms.txt・AI のクローラーの許可の状態が分かります。プラグインは WordPress 専用ですが、チェックはどのサービスのサイトでも同じ項目を見ます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "お客様のサイトを、サービスに関係なく同じ項目で点検する",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。Wix・Shopify・STUDIO のサイトでも使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "Wix、Shopify、Webflow、Squarespace、STUDIO、WordPress、ChatGPT、Perplexity、Google、Gemini、Microsoft Copilot、HubSpot、Elementor は、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "AI Search on Non-WordPress Client Sites: Agency Guide | Nurevo",
      description: "What agencies can change for AI search on client sites built with Wix, Shopify, Webflow, Squarespace or STUDIO: robots.txt, llms.txt and structured data.",
      h1: "AI search for client sites not on WordPress: what agencies can change on Wix, Shopify, Webflow, Squarespace and STUDIO",
      lead: "What AI reads is the same whichever platform built the site: the page text, structured data, robots.txt and llms.txt. What differs is which of those an agency can change, from which screen, and how far. On Wix and Shopify you can reach all three files or settings, with limits and warnings. Squarespace does not let you write robots.txt directly, and for STUDIO some points could not be confirmed from official sources. Check the client's live /robots.txt, /llms.txt and page source from outside first, map what can and cannot be changed, then make your proposal.",
      intro: [
        "Written 8 December 2026 (JST). For agencies and freelancers whose clients have sites on platforms other than WordPress. Screens and behaviour were checked on 8 December 2026 against each platform's official help; where that could not be read, a third-party article is used and labelled as such. Platforms change without notice, so check the client's dashboard before you start.",
        "No platform and no piece of work can promise that a business appears in AI answers. Answers change by day and by how a question is asked. This is not a ranking of which platform is best for AI search; it sets out what you can do on the platform the client already has.",
      ],
      sections: [
        {
          heading: "What the top articles leave out",
          paragraphs: [
            `We read ten articles that rank for queries such as "AEO Wix Squarespace" and "Wix AI search" (8 December 2026): [INSIDEA](${SRC.insidea}) (updated October), [Passionfruit](${SRC.passionfruit}) (November), [Elementor](${SRC.elementor}) (updated June), [HubSpot](${SRC.hubspot}) (updated March), [Hashmeta](${SRC.hashmeta}) (updated November), [Wix AI Search Lab](${SRC.wixHarmony}) (September), and in Japanese an [event report on Web Tan](${SRC.webtan}) (January), [anzuDESIGN](${SRC.anzu}) (June 2025), [Galera](${SRC.galera}) (October 2023) and [Pentaprogram](${SRC.penta}) (2022, amended October 2026).`,
            "Most were written by a platform vendor or by a firm selling migrations or services on one platform, and they disagree on some facts (one calls Wix robots.txt editable, another calls it limited).",
          ],
          table: {
            head: ["Missing", "Why it matters to an agency"],
            rows: [
              ["One table across five platforms", "Only one article had Shopify as a real row; none covered STUDIO from an AI search angle. An agency with mixed clients has to research each platform again"],
              ["An audit you can run without dashboard access", "Every article starts inside the dashboard. Before a proposal you need checks from the outside: /robots.txt, /llms.txt and the page source"],
              ["What the platform generates, and what stops when you override it", "Editing Wix's llms.txt stops its automatic updates; Shopify's robots.txt.liquid replaces the generated file. None brings these side effects together"],
              ["Platforms common in Japan", "STUDIO articles cover classic SEO settings only, not AI crawlers or llms.txt"],
              ["When to suggest a migration, and when not", "WordPress plugin vendors recommend moving; platform vendors say you need not. Neither gives criteria based on the client's costs"],
            ],
            caption: "Not a review of individual articles: these are the points most often missing when doing this work on a client site.",
          },
        },
        {
          heading: "The short answer: AI reads the same things; where you can change them differs",
          paragraphs: [
            "ChatGPT, Perplexity and Google's AI Overviews answer from the public content of a page, whatever built it. An agency checks and tidies four things, exactly as on WordPress.",
          ],
          list: [
            "Page text: are the facts (name, address, prices, hours, service area) written as text, not inside images?",
            "Structured data (JSON-LD): are the same facts also machine-readable, and do they match the text?",
            "robots.txt: are the crawlers that AI search answers rely on blocked by accident?",
            "llms.txt: is there a guide to the main pages for AI, and if so, is it up to date?",
          ],
          after: [
            `How to write these files is covered in [How to allow AI crawlers in robots.txt](/guide/robots-txt-ai-crawlers) and [How to write llms.txt](/guide/llms-txt). This guide is about how far you can change them on platforms where you cannot add a plugin or upload files as you would on WordPress.`,
          ],
        },
        {
          heading: "What you can change, platform by platform",
          paragraphs: [
            "Checked on 8 December 2026. Plan names and prices change, so they are left out. \"Not confirmed\" means we could not read an official source or it did not say.",
          ],
          table: {
            head: ["Platform", "robots.txt", "AI crawlers", "llms.txt", "Structured data"],
            rows: [
              ["Wix", "Editable in the robots.txt editor. Wix calls it an advanced feature; problems caused by edits are not supported", "Rules in robots.txt, or a per-page robots meta tag (nosnippet). No default AI-bot policy stated", "Generated automatically; can be viewed, edited or switched off. Editing stops automatic updates. Available on some sites only, being rolled out", "JSON-LD only. Up to 5 per page, 7,000 characters each, static pages only. Presets for products, bookings, blog posts, events and more"],
              ["Shopify", "Add robots.txt.liquid to the theme to replace the generated file. Shopify calls this unsupported and warns misuse can lose all traffic", "Shopify manages bots at network level. robots.txt rules are advisory. Blocking does not stop product data going to activated AI sales channels", "By default Shopify serves the content of /agents.md at /llms.txt. Add llms.txt.liquid only if it must differ", "Depending on the theme, basic structured data is output on product and article pages. Add the rest via theme code or an app"],
              ["Webflow", "Write rules under Site settings > SEO > Indexing", "Via robots.txt rules. A Content-Signal line is available; Webflow says it is not yet a standard", "Upload under Site settings > SEO > LLMs.txt (UTF-8, under 100 KB). Served on the custom domain after publishing", "Not confirmed this time"],
              ["Squarespace", "Cannot be edited directly (third-party source)", "A Crawlers setting blocks AI crawlers as a group, or not. Default is allow", "Not confirmed", "Not confirmed"],
              ["STUDIO", "Not confirmed (an official community thread exists, but the answer could not be read)", "Not confirmed", "Not confirmed", "Code can be added before </head> on paid plans (third-party). A structured data field in page settings (third-party, 2022)"],
            ],
            caption: "Sources are linked in each section below. Squarespace and STUDIO rely partly on third-party articles because the official help could not be read.",
          },
        },
        {
          heading: "Wix: many things are editable; decide whether to override the automatic ones",
          paragraphs: [
            `Wix lets you edit robots.txt under SEO & GEO > Tools and settings > robots.txt editor. Its help calls this an advanced feature, warns that edits can remove the site from search results, and says customer care does not support problems caused by them ([Wix Help: robots.txt](${SRC.wixRobots})). Its example of blocking AI crawlers lists CCBot, GPTBot, ChatGPT-User and others ([Wix Help: AI crawlers](${SRC.wixAiBlock})). If the client wants to appear in AI search, block only bots understood to be for training, or add nothing. Blocking a bot such as ChatGPT-User, which fetches pages to answer a user's question, makes the site harder to read at answer time.`,
            `Wix generates llms.txt itself, and you can view, edit or switch it off in the dashboard. It requires an upgraded plan, a connected custom domain and search indexing switched on. Saving an edit stops automatic updates; "Reset to default" restarts them ([Wix Help: llms.txt](${SRC.wixLlmsEn})). A feature-request page (updated September 2025) says only some Wix sites have it so far ([Wix Help: feature request](${SRC.wixLlmsReq})), and a Wix AI Search Lab post (September 2026) names premium eCommerce plans ([Wix AI Search Lab](${SRC.wixGeo})). The client's dashboard is the reliable place to check.`,
            `Structured data is accepted as JSON-LD only: up to five markups per page, 7,000 characters each, on static pages only ([Wix Help: structured markup](${SRC.wixMarkup})). Presets are applied automatically to store products, booking services, blog posts, events and portfolios, but LocalBusiness is not among them ([Wix Help: presets](${SRC.wixPreset})). For a local business client, the main task is usually adding your own LocalBusiness JSON-LD to the home or about page.`,
            `Wix also offers an AI visibility overview with ChatGPT, Gemini and Perplexity tabs. It needs at least 50 unique visitors in the past 30 days and stores up to 50 questions ([Wix Help: AI visibility overview](${SRC.wixVis})). And every Wix site acts as an MCP server at "<your-site>/_api/mcp", sharing only public information ([Wix Help: connect to AI platforms](${SRC.wixMcp})). When you report these to a client, say that they are platform features whose method the platform decides.`,
          ],
        },
        {
          heading: "Shopify: the defaults are often enough; overriding is a last resort",
          paragraphs: [
            `Shopify generates robots.txt by default and says it suits most stores. To change it you add robots.txt.liquid to the theme, which replaces the generated output. The developer docs say to save the current /robots.txt and compare before publishing, and strongly recommend using the provided Liquid objects ([shopify.dev: robots.txt.liquid](${SRC.shopRobots})). The Help Center calls it an unsupported customization and warns that misuse can lose all traffic ([Shopify Help](${SRC.shopRobotsHelp})).`,
            "The same help page covers AI crawlers. Shopify manages bots at network level and advises against putting a proxy in front of the store. Some crawlers do not follow robots.txt. And blocking AI bots in robots.txt does not stop Shopify Catalog sending product data to the AI sales channels the store has activated, such as ChatGPT and Microsoft Copilot. If a client says they do not want products in AI, that is a sales channel setting, not a robots.txt edit.",
            `For llms.txt, Shopify by default serves the content of /agents.md at /llms.txt. Adding llms.txt.liquid to the theme changes /llms.txt alone, but Shopify says that in most cases you should not, and the template can use only the request and agents objects ([shopify.dev: llms.txt.liquid](${SRC.shopLlms})). If the store once had a hand-made /llms.txt, open it and check what is served now.`,
            `Depending on the theme, basic structured data is output on product and article pages ([Shopify blog, July 2026](${SRC.shopSchema})). The agency's job is to check what the theme outputs and make sure an app or a theme edit does not output the same type twice. For AI sales channels, Shopify recommends complete titles, descriptions, images, product type and tags, barcodes and variants ([Shopify Help: optimizing products for AI platforms](${SRC.shopCatalog})). Product page content is covered in [AI search for online shops](/guide/online-shop-ai-search).`,
          ],
        },
        {
          heading: "Webflow and Squarespace",
          paragraphs: [
            `Since 23 July 2025, Webflow lets you upload llms.txt under Site settings > SEO > LLMs.txt ([Webflow update](${SRC.wfLlmsLaunch})). The file must be UTF-8 and under 100 KB, and is served at the root of the custom domain after publishing, not on the Webflow staging domain ([Webflow Help: llms.txt](${SRC.wfLlms})). It is not generated, so the agency rewrites it when pages are added. robots.txt rules go under Site settings > SEO > Indexing. The Content-Signal option on the same screen is, in Webflow's words, a proposed extension and not yet a standard ([Webflow Help: robots.txt](${SRC.wfRobots})).`,
            `Squarespace has a Crawlers setting where the owner chooses whether to block search engines and AI crawlers; both are allowed by default ([PetaPixel, November 2023](${SRC.sqPeta})). A third-party guide (updated April 2026) says robots.txt cannot be edited directly and that the AI option blocks a group of bots including GPTBot, ClaudeBot, CCBot and Google-Extended ([Collaborada](${SRC.sqCollab})). Because bots cannot be chosen one by one, if the client has it switched on, discuss the trade-off between not wanting content used for training and wanting to be read by AI search, and let them decide. We could not read Squarespace's own help this time, so confirm in the dashboard first.`,
          ],
        },
        {
          heading: "STUDIO: check from the outside what we could not confirm",
          paragraphs: [
            `We could not read STUDIO's official help. A third-party article says paid plans can add code before </head> and </body> but the free plan cannot, that CMS articles cannot be set to noindex one by one, and that HTML cannot be edited or exported directly ([GORO, updated October 2026](${SRC.studioGoro})). Another describes a structured data field in page settings, but it is from 2022 ([NOROSHI](${SRC.studioNoroshi})).`,
            `On robots.txt, the official community has a question marked as resolved, but we could not read the answer ([STUDIO community](${SRC.studioCommunity})). We found nothing on llms.txt. For STUDIO clients, start by opening the live /robots.txt and /llms.txt in a browser and recording what is there. For structured data, what you can do depends heavily on whether the plan allows code in the head.`,
          ],
        },
        {
          heading: "A first audit in five steps, before dashboard access",
          paragraphs: [
            "Before a proposal you rarely have access to the client's dashboard. These five checks need only the live site. Keep one sheet per client and use the same items on every platform.",
          ],
          list: [
            "Identify the platform: from the source, the footer or by asking, find the platform and plan. On many platforms, features depend on the plan.",
            "Open /robots.txt: are crawlers used for AI search answers (OAI-SearchBot, ChatGPT-User, PerplexityBot and others) blocked? If so, ask whether the client chose that or simply ticked a platform option.",
            "Open /llms.txt: does it exist, who made it (the platform or a previous developer), and does it match the current pages?",
            "Search the source for \"application/ld+json\": do the main pages (home, about, pricing, products) have structured data, of which types, and do name, address and phone match the text? Run a validator such as Google's Rich Results Test to check it is not broken.",
            "Map what can change: using the table above, sort each item into \"can change\", \"can change but stops an automatic feature\" and \"cannot change\" for the client's plan, and base your estimate and proposal on it.",
          ],
          after: [
            `Also check in the source that the main text does not appear only after JavaScript runs; see [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering). To turn the results into a proposal, see [AI search proposals and first audits for agencies](/guide/agency-aeo-first-audit-proposal).`,
          ],
        },
        {
          heading: "When to suggest a migration, and when not to",
          paragraphs: [
            "AI search alone is rarely a reason to move a client to WordPress or anywhere else. As the table shows, Wix, Shopify and Webflow give you access to the main four items. A migration costs the client money and changes URLs, which affects search.",
          ],
          table: {
            head: ["Situation", "Guideline"],
            rows: [
              ["Facts in the page text are old or missing", "No migration needed. Fixing the text comes first on any platform"],
              ["Structured data you need does not fit the platform's limits or page types", "First choose priority types within the limits (LocalBusiness, Product and so on). If a lot still does not fit, migration becomes an option"],
              ["robots.txt cannot be written and bots you want are blocked", "Confirm what the client wants first. If the only choice is all-or-nothing and it conflicts with their wishes, migration becomes an option"],
              ["The plan does not allow code in the head", "Show the cost of a plan upgrade next to the cost of a migration"],
              ["A rebuild is already decided for other reasons", "Do the work as part of the move, following [AI search during a site redesign](/guide/site-renewal-ai-search)"],
            ],
            caption: "Whether to move is the client's decision. The agency sets out, as fact, what can and cannot be changed.",
          },
        },
        {
          heading: "What Nurevo's survey shows about non-WordPress sites",
          paragraphs: [
            `In November 2026 Nurevo examined 14,361 web agencies' own websites. JSON-LD appeared on the home page of 88.8% of WordPress sites and 17.6% of the rest; llms.txt on 29.6% and 9.8%. Non-WordPress sites blocked AI bots in robots.txt more often (13.3% against 3.7%), almost always bots understood to be for training. Among non-WordPress sites in Japan (191), 28.3% had JSON-LD and 45.0% had a robots.txt ([full report](/guide/research-wordpress-vs-non-wordpress-2026)).`,
            "These are agencies' own sites and are not split by platform. Even so, they suggest that on non-WordPress sites, often nothing has been added beyond what the platform outputs by itself. It is worth checking first whether a client's site has the same gaps.",
          ],
        },
        {
          heading: "What Nurevo does and does not do",
          paragraphs: [
            `The Nurevo plugin ([free on WordPress.org](${WP_ORG})) is for WordPress only and cannot be installed on Wix, Shopify, Webflow, Squarespace or STUDIO. On those platforms, follow this guide and work in the platform's own dashboard.`,
            `The [free check](/check) needs no sign-up and works for any public URL, whatever built the site. It shows the state of structured data, llms.txt and AI crawler access, covering steps 2 to 4 of the audit above in one go, and is useful for a first report to the client. Agencies with a mix of WordPress and other clients can join the [partner programme](${PARTNER}).`,
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Confirmed the client's platform and plan.",
            "Opened the live /robots.txt and checked that AI search crawlers are not blocked.",
            "If they are, asked whether that was the client's intention or just a platform option.",
            "Checked whether /llms.txt exists and who made it.",
            "Explained to the client what stops if you override a platform-generated llms.txt or robots.txt.",
            "Checked the JSON-LD types and content in the source of the main pages against the text.",
            "Set priorities for the types to add within the platform's limits (on Wix: five per page, 7,000 characters, static pages only).",
            "On Shopify, saved the current output before adding robots.txt.liquid or llms.txt.liquid.",
            "Mapped what can and cannot change, and based the estimate and proposal on it.",
            "Told the client that AI answers change and appearing in them cannot be promised.",
          ],
        },
      ],
      faqs: [
        { q: "Are non-WordPress sites at a disadvantage in AI search?", a: "We found no official statement that the platform alone puts a site at a disadvantage. AI reads the page content. What differs is where an agency can make changes, and that depends on the platform and plan." },
        { q: "Should I rewrite the llms.txt Wix generates?", a: "If the generated content is enough, leaving it saves work. On Wix, saving an edit stops automatic updates, so if you rewrite it, also commit to updating it whenever pages are added." },
        { q: "Can I keep products out of ChatGPT by editing robots.txt on Shopify?", a: "According to Shopify's help, blocking AI bots in robots.txt does not stop Shopify Catalog sending product data to the AI sales channels the store has activated. To stop listings, check the sales channel settings." },
        { q: "A Squarespace client has AI crawlers blocked. Should I switch it off?", a: "It is the client's call. The setting blocks a group of bots, so not wanting content used for training conflicts with wanting to be read by AI search. Explain both effects and let the client decide." },
        { q: "Can I add structured data on STUDIO?", a: "A third-party article says paid plans can add code before </head> and the free plan cannot. We could not confirm this in STUDIO's official help, so check the client's plan and dashboard." },
        { q: "Should the agency get its own dashboard login?", a: "If you are doing the work, yes. Rather than sharing the client's account, use the platform's collaborator invitation or similar, one login per agency staff member, so access can be removed when the contract ends." },
        { q: "Does the free check work on non-WordPress sites?", a: "Yes. Enter the URL to see the state of structured data, llms.txt and AI crawler access. The plugin is WordPress-only, but the check looks at the same items on any platform." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check every client site against the same items, whatever the platform",
        body: "The free AI readability check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access. It works on Wix, Shopify and STUDIO sites too.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: PARTNER },
      },
      footnote: "Wix, Shopify, Webflow, Squarespace, STUDIO, WordPress, ChatGPT, Perplexity, Google, Gemini, Microsoft Copilot, HubSpot and Elementor are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
