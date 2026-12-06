// Content page (all industries / site owners / agencies): connecting a
// WordPress site to AI agents. Explains the three layers that are often mixed
// up (WordPress Abilities API in core since 6.9, the official MCP Adapter
// package, and the browser-side WebMCP proposal), how they relate to AI search
// citations (they are a different layer from AEO), what is safe to expose,
// step-by-step setup with a low-privilege user, and how Nurevo's four
// read-only abilities fit in.
// Separate from llms-txt, robots-txt-ai-crawlers, aeo-wordpress (reading
// layer) and ai-crawlers-javascript-rendering.
//
// Written 2026-12-06 20時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt 0.9.2, docs/developers.md, includes/abilities.php):
// - WordPress 6.9+: category "nurevo" (label "Nurevo AIO") and four read-only
//   abilities nurevo/get-status, nurevo/get-aeo-score, nurevo/get-fixes,
//   nurevo/get-business-profile. permission_callback = manage_options; no
//   input; output_schema; meta annotations readonly/destructive:false/
//   idempotent, show_in_rest: true. No writes, no remote calls, the score is
//   the last stored one, no keys/tokens/licence/owner email.
// - They do NOT set meta.mcp.public, so the MCP Adapter default server does
//   not list them unless the site opts in (wp_register_ability_args filter).
//   Over REST: GET /wp-json/wp-abilities/v1/abilities/nurevo/get-aeo-score/run.
// - Nothing is registered on WordPress before 6.9.
//
// Outside facts (read 2026-12-06):
// - WordPress Developer Blog, "From Abilities to AI Agents: Introducing the
//   WordPress MCP Adapter" (Jonathan Bossenger, 2026-02-04): Abilities API in
//   core since 6.9 with core/get-site-info, core/get-user-info,
//   core/get-environment-info; MCP Adapter is an official package (plugin
//   from GitHub releases or Composer), not core; default server
//   mcp-adapter-default-server with discover-abilities / get-ability-info /
//   execute-ability; abilities only exposed when meta.mcp.public = true;
//   wp_register_ability_args filter ($args, $ability_name); STDIO via WP-CLI
//   (wp mcp-adapter serve --server=... --user=...); HTTP at
//   /wp-json/mcp/mcp-adapter-default-server through
//   @automattic/mcp-wordpress-remote; application passwords or custom OAuth;
//   security list (MCP client acts as the logged-in user, permission_callback,
//   avoid __return_true for destructive, dedicated low-privilege users,
//   read-only for public HTTP, logging).
// - github.com/WordPress/mcp-adapter README (stored copy 2026-11-04): private
//   by default, meta.public or meta.mcp.public; HTTP and STDIO.
// - make.wordpress.org/ai Abilities API post (2025-07-17, mod 2025-08-30).
// - Chrome for Developers, WebMCP docs (ja, published 2026-05-18, updated
//   2026-10-07): proposed standard, imperative (JS) and declarative (HTML
//   forms) APIs, origin trial from Chrome 149, may change,
//   chrome://flags/#enable-webmcp-testing, confirmation for sensitive actions,
//   permissions policy "tools" default self. English page not read.
// - Chrome blog WebMCP early preview (2026-02-10).
// - Semrush (Carlos Silva, 2026-11-04): "you don't need WebMCP to appear in
//   AI-generated answers"; browser table (Firefox no implementation, WebKit
//   opposes) quoted as Semrush's summary.
// - Themeisle (2026-10-12, upd 11-23): one test site with Adapter 0.7.0
//   showed 51 abilities incl. 5 permanent deletes. Quoted as one site.
// - Google "AI features and your website": no special optimization (read for
//   earlier guides; not re-fetched today).
// Not stated on purpose: the current MCP Adapter version number and its PHP
// minimum (not on the README we read); which AI products call WebMCP tools in
// production (ChatGPT claim in Semrush cites a help page we did not read);
// API method names (navigator vs document.modelContext; sources disagree).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";

const SRC = {
  wpBlog: "https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/",
  adapter: "https://github.com/WordPress/mcp-adapter",
  abilitiesDoc: "https://developer.wordpress.org/apis/abilities-api/",
  abilitiesPost: "https://make.wordpress.org/ai/2025/07/17/abilities-api/",
  webmcpJa: "https://developer.chrome.com/docs/ai/webmcp/?hl=ja",
  webmcpEn: "https://developer.chrome.com/docs/ai/webmcp",
  webmcpEpp: "https://developer.chrome.com/blog/webmcp-epp",
  webmcpEppJa: "https://developer.chrome.com/blog/webmcp-epp?hl=ja",
  semrush: "https://www.semrush.com/blog/webmcp",
  themeisle: "https://themeisle.com/blog/wordpress-mcp-adapter-explained/",
  elementor: "https://elementor.com/blog/webmcp-agent-ready/",
  kinstaJa: "https://kinsta.com/jp/blog/wordpress-mcp/",
  kinsta: "https://kinsta.com/blog/wordpress-mcp/",
  instawp: "https://instawp.com/how-to-connect-ai-agents-to-wordpress-using-mcp/",
  nexter: "https://nexterwp.com/blog/webmcp-wordpress/",
  sel: "https://searchengineland.com/webmcp-explained-inside-chrome-146s-agent-ready-web-preview-470630",
  weel: "https://weel.co.jp/media/tech/webmcp/",
  atmarkit: "https://atmarkit.itmedia.co.jp/ait/articles/2603/18/news058.html",
  classmethod: "https://dev.classmethod.jp/articles/exploring-webmcp-and-testing-it/",
  miniorange: "https://plugins.miniorange.com/ja/connect-wordpress-with-claude-mcp-guide",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
};

const OPT_IN = `<?php
// wp-content/mu-plugins/nurevo-abilities-mcp.php
// Nurevo の読むだけの4つの能力を、MCP Adapter の既定のサーバーに出す
add_filter('wp_register_ability_args', function (array $args, string $ability_name) {
    if (strpos($ability_name, 'nurevo/') === 0) {
        $args['meta']['mcp']['public'] = true;
    }
    return $args;
}, 10, 2);

# 確認（サーバー上で、WP-CLI を使える場合）
# wp mcp-adapter serve --server=mcp-adapter-default-server --user=<ユーザー名>
#
# REST で1つだけ読む（管理者として認証したうえで）
# GET /wp-json/wp-abilities/v1/abilities/nurevo/get-aeo-score/run`;

const OPT_IN_EN = `<?php
// wp-content/mu-plugins/nurevo-abilities-mcp.php
// Expose Nurevo's four read-only abilities on the MCP Adapter default server
add_filter('wp_register_ability_args', function (array $args, string $ability_name) {
    if (strpos($ability_name, 'nurevo/') === 0) {
        $args['meta']['mcp']['public'] = true;
    }
    return $args;
}, 10, 2);

# Check (on the server, where WP-CLI is available)
# wp mcp-adapter serve --server=mcp-adapter-default-server --user=<username>
#
# Read one ability over REST (authenticated as an administrator)
# GET /wp-json/wp-abilities/v1/abilities/nurevo/get-aeo-score/run`;

export default {
  slug: "wordpress-mcp-abilities-webmcp",
  targetQueries: [
    "WordPress MCP 接続",
    "WebMCP とは WordPress",
    "Abilities API MCP Adapter 違い",
    "WordPress MCP Adapter setup",
    "WebMCP vs MCP WordPress",
    "is WebMCP needed for AI search",
  ],
  related: ["aeo-wordpress", "llms-txt", "robots-txt-ai-crawlers", "ai-crawlers-javascript-rendering", "aeo-vs-seo-vs-geo"],
  locales: {
    ja: {
      title: "WordPressとAIエージェント：MCP・WebMCPの違いと安全な範囲 | Nurevo",
      description: "WordPress 6.9のAbilities API、公式のMCP Adapter、ChromeのWebMCPは別のものです。AI検索の引用との関係、公開してよい範囲、専用ユーザーでつなぐ手順、確認表をまとめました。",
      h1: "WordPressをAIエージェントにつなぐ：Abilities API・MCP Adapter・WebMCPの違いと、公開してよい範囲",
      lead: "WordPressをAIエージェントにつなぐ仕組みは3つあります。WordPress本体（6.9以降）の Abilities API が「サイトでできること」を登録し、公式の MCP Adapter がそれを Claude などのAIアシスタントに渡し、Chrome の WebMCP はブラウザで開いているページの機能をエージェントに渡します。どれも「AIに操作させる」ための仕組みで、ChatGPT や Perplexity の回答に出典として選ばれるための仕組み（AEO）とは別の層です。先に読ませる準備を整え、エージェントに渡すのは読むだけの能力から始めるのが安全です。",
      intro: [
        "作成日：2026年12月6日（JST）。対象は、WordPressサイトを持つ事業者と、サイトを保守する制作会社です。仕様は動いている途中で、この記事の内容は2026年12月6日に公式のページで確かめた時点のものです。",
        "AIの回答は日や聞き方によって変わります。この記事の手順を行えばAIの回答に出る、という約束はできません。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「WordPress MCP」「WebMCP とは」「WordPress MCP Adapter」などで上位に出る日本語6本・英語7本を選び、読めた12本を比べました（2026年12月6日）。日本語は [WEEL](${SRC.weel})（2026年10月）、[＠IT](${SRC.atmarkit})（3月）、[DevelopersIO](${SRC.classmethod})（3月）、[Kinsta 日本語版](${SRC.kinstaJa})（8月）、[miniOrange](${SRC.miniorange})（12月更新）。英語は [Search Engine Land](${SRC.sel})、[Semrush](${SRC.semrush})（11月）、[Elementor](${SRC.elementor})（11月）、[Themeisle](${SRC.themeisle})（10月、11月更新）、[Kinsta](${SRC.kinsta})（8月）、[InstaWP](${SRC.instawp})（4月、11月更新）、[Nexter](${SRC.nexter})（6月）です。`,
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["3つの仕組みを並べた説明", "WebMCP の記事は WordPress を、WordPress の記事は WebMCP を扱っていない。同じ「MCP」という言葉で別の層の話が混ざる"],
              ["AI検索の引用との関係", "「AIに対応」という言葉で、エージェント対応とAI検索対策が同じものとして売られやすい。両方をはっきり分けていたのは Nexter と Semrush の2本だけ"],
              ["何を公開してよいかの判断", "接続の手順はあっても、読む・下書き・公開・削除のどこまで渡すかの線引きがない記事が多い"],
              ["権限の小さい専用ユーザー", "管理者のままつなぐ例が多い。アプリケーションパスワードがそのユーザーの権限をすべて持つことに触れたのは一部だけ"],
              ["公開前の確認表", "どの記事にも、つなぐ前と後に見る項目の一覧がない"],
              ["時点の明記", "3月の記事は Chrome 146 のフラグの手順のまま。いまの状態（Chrome 149 からのオリジントライアル）とずれている"],
            ],
            caption: "個別の記事の評価ではなく、事業者のサイトでこの仕組みを考えるときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "3つの仕組みの違い",
          table: {
            head: ["", "Abilities API", "MCP Adapter", "WebMCP"],
            rows: [
              ["何か", "サイトで「できること」を名前・説明・入出力の形・権限つきで登録する、WordPress本体の仕組み", "登録された能力を、MCP（AIアシスタントが外部の道具を使う共通の約束ごと）の道具として渡す公式のパッケージ", "Webページが、開いているブラウザのエージェントに道具を渡すための、ブラウザ側の標準案"],
              ["どこで動くか", "サイトのサーバー（WordPress本体）", "サイトのサーバー（プラグインまたは Composer で追加）", "訪問者のブラウザ（そのページのタブの中）"],
              ["誰が使うか", "プラグインやテーマ、管理画面、他の仕組み", "サイトの持ち主や担当者が設定した Claude などのAIアシスタント", "訪問者が使うブラウザのエージェント"],
              ["いまの状態", `WordPress 6.9 から本体に入っている（[WordPress 開発者ブログ](${SRC.wpBlog})）`, `本体には入っていない。公式のパッケージとして配布（[GitHub](${SRC.adapter})）`, `提案中の標準。Chrome 149 からオリジントライアル、仕様は変わることがある（[Chrome for Developers](${SRC.webmcpJa})、2026年10月7日更新）`],
              ["誰の権限で動くか", "能力ごとの permission_callback で決める", "つないだ WordPress のユーザーとして動く", "訪問者がそのページで持っている権限（ログイン中ならその状態）"],
            ],
          },
          after: [
            `WordPress 6.9 には、サイトの情報・ユーザーの情報・環境の情報を読む3つの能力（core/get-site-info など）が最初から入っています（[WordPress 開発者ブログ](${SRC.wpBlog})、2026年2月4日）。プラグインは自分の能力を足せます。MCP Adapter は、その能力を「探す」「中身を見る」「実行する」の3つの道具として AIアシスタントに見せます。`,
            `WebMCP は、ページを開いている人のブラウザで動く点がほかの2つと大きく違います。Chrome のドキュメントは、JavaScript で道具を定義する方法（命令型）と、HTMLのフォームに属性を足して道具にする方法（宣言型）の2つを説明し、議論が続いていて変わることがあると書いています（[Chrome for Developers](${SRC.webmcpJa})）。Firefox は実装がなく、WebKit は反対の立場だと [Semrush](${SRC.semrush}) はまとめています。`,
          ],
        },
        {
          heading: "AI検索の引用とは別の層：先にやるのは「読ませる」こと",
          paragraphs: [
            `ChatGPT・Perplexity・Google のAIによる概要が回答を書くときに使うのは、クロールしたページの本文や構造化データです。Google は、AIによる概要やAIモードに出るための特別な対策や新しいファイルは必要ないと説明しています（[Google 検索セントラル](${SRC.googleAiJa})）。MCP や WebMCP を使っていることを、AI検索が出典を選ぶ条件にしているという公式の説明は、確かめた範囲では見つかりませんでした。[Semrush](${SRC.semrush}) も、AIの回答に出るために WebMCP は必要ないと書いています。`,
            "つまり、エージェント対応は「AIに操作してもらう」準備で、AEO は「AIに正しく読んで引用してもらう」準備です。お店や会社のサイトで先に整えるのは後者です。営業時間・料金・所在地が本文と構造化データにそろって書かれ、AIのクローラーが読め、llms.txt に要点がまとまっていれば、エージェントが来たときにも同じ事実を使えます。",
          ],
          table: {
            head: ["やりたいこと", "使う仕組み", "この記事以外の参考"],
            rows: [
              ["AIの回答に正しく出たい", "本文・構造化データ・robots.txt・llms.txt", "[WordPressのAEO](/guide/aeo-wordpress)、[llms.txt](/guide/llms-txt)"],
              ["AIのクローラーに読ませたい", "robots.txt、サーバーやWAFの設定", "[robots.txt の書き方](/guide/robots-txt-ai-crawlers)"],
              ["担当者のAIアシスタントにサイトの状態を聞きたい", "Abilities API ＋ MCP Adapter", "この記事"],
              ["訪問者のブラウザのエージェントに予約や検索をさせたい", "WebMCP（試験中）", "この記事"],
            ],
          },
        },
        {
          heading: "何を公開してよいか：能力の4段階",
          paragraphs: [
            `MCP Adapter の既定のサーバーは、能力に meta.mcp.public = true が付いたものだけを出します（[WordPress 開発者ブログ](${SRC.wpBlog})、[README](${SRC.adapter})）。何も設定しなければ出ないので、「どれを出すか」を1つずつ決めることになります。[Themeisle](${SRC.themeisle}) が試した1つのサイトでは、プラグインが登録した能力が51個あり、うち5個が完全な削除でした。入れているプラグインによって、出せるものの中身は大きく変わります。`,
          ],
          table: {
            head: ["段階", "例", "判断"],
            rows: [
              ["読むだけ（公開情報）", "サイト名、公開中の店舗情報、公開済みの記事の一覧", "最初に出してよい。それでも、つなぐユーザーの権限は小さくする"],
              ["読むだけ（管理情報）", "設定の状態、診断の結果、プラグインの一覧、ユーザーの情報", "担当者だけが使う接続に限る。インターネットに開いたHTTPの接続では慎重に"],
              ["書く（元に戻せる）", "下書きの作成、メタ情報の更新", "人が確認してから公開する流れにする。編集者などの権限で足りるか確かめる"],
              ["取り消せない・お金が動く", "公開、削除、注文、支払い、ユーザーの追加", "出さない。出すなら必ず人の確認を入れる。WordPress 開発者ブログも、破壊的な操作に誰でも通す権限確認を使わないよう勧めている"],
            ],
          },
        },
        {
          heading: "MCP Adapter でつなぐ手順（安全な順番）",
          list: [
            "テスト環境で始める：本番の前に、ステージングやローカルのコピーで試します。",
            "WordPress 6.9 以降か確かめる：Abilities API は 6.9 から本体に入っています。それより前では能力そのものがありません。",
            `MCP Adapter を入れる：[GitHub のリリース](${SRC.adapter})からプラグインとして入れるか、Composer で入れます。WordPress 本体には入っていません。`,
            "出す能力を決める：上の4段階で、読むだけの能力から選び、meta.mcp.public を付けます。自分で登録する能力は登録時に、他のプラグインや本体の能力は wp_register_ability_args のフィルターで付けます。",
            "専用のユーザーを作る：AIアシスタントは、つないだ WordPress のユーザーとして動きます。必要な権限だけを持つ専用のユーザーを作り、普段のアカウントは使いません。",
            "つなぎ方を選ぶ：サーバーに WP-CLI で入れるなら STDIO（wp mcp-adapter serve --server=mcp-adapter-default-server --user=ユーザー名）。離れた場所からは HTTP（/wp-json/mcp/mcp-adapter-default-server）で、Node.js の @automattic/mcp-wordpress-remote を介してつなぎます。",
            "認証を用意する：HTTP では、そのユーザーのアプリケーションパスワード（または独自の OAuth）を使います。アプリケーションパスワードはユーザーごとに名前をつけて発行・取り消しができ、そのユーザーの権限をすべて持ちます。AIアシスタントの設定ファイルに書いたら、ファイルの置き場所も管理します。",
            "記録を残す：誰がいつ何を実行したかを見られるようにし、使わなくなったアプリケーションパスワードは取り消します。",
          ],
          after: [
            `手順の詳しいコードは [WordPress 開発者ブログ](${SRC.wpBlog})と [Kinsta の解説](${SRC.kinstaJa})にあります。AIが読んだページやコメントに書かれた指示に従ってしまう問題（プロンプトインジェクション）は、まだ解決していない課題として [Elementor](${SRC.elementor}) なども挙げています。書く能力を出すほど、この影響が大きくなります。`,
          ],
        },
        {
          heading: "Nurevo の4つの能力",
          paragraphs: [
            `Nurevo のプラグイン（[WordPress.org](${WP_ORG})、無料）は、WordPress 6.9 以降で「Nurevo AIO」という分類に4つの能力を登録します。どれも読むだけで、設定を書き換えず、Nurevo のサービスや他の有料のAPIにも接続しません。サイトキー・トークン・ライセンス・管理者のメールアドレスは返しません。6.9 より前の WordPress では何も登録しません。`,
          ],
          table: {
            head: ["能力", "返すもの"],
            rows: [
              ["nurevo/get-status", "AI向けの出力（構造化データ・llms.txt・robots.txt のルール）がオンか、AI学習のクローラーの扱い、検索エンジンに公開しているか、llms.txt のURL、接続とプランの状態、バージョン"],
              ["nurevo/get-aeo-score", "最後に保存された診断のスコアと各項目の状態。新しい診断は実行しない"],
              ["nurevo/get-fixes", "その診断で警告・要対応だった項目と、次にやること、操作する管理画面"],
              ["nurevo/get-business-profile", "Nurevo の構造化データが出している事業者の情報（名前・住所・電話・営業時間など）。公開している事実だけ"],
            ],
            caption: "どれも manage_options（通常は管理者）の権限が必要で、入力はありません。",
          },
        },
        {
          heading: "Nurevo の能力を MCP Adapter の既定のサーバーに出す設定",
          paragraphs: [
            "この4つには meta.mcp.public を付けていないため、MCP Adapter の既定のサーバーには、そのままでは出ません。出したいサイトだけが、次のフィルターを must-use プラグインとして置きます。REST API（wp-abilities/v1）からは、管理者として認証すればそのまま読めます。",
          ],
          code: OPT_IN,
        },
        {
          heading: "Nurevo の能力を使うときの注意：管理者の権限",
          paragraphs: [
            "4つの能力は管理者の権限で読むため、つなぐユーザーも管理者になります。管理者のアプリケーションパスワードは、MCP で出している能力だけでなく、そのユーザーで使える REST API のすべてに使えます。そのため次のように分けます。",
          ],
          list: [
            "できればサーバー上の WP-CLI（STDIO）でつなぎ、管理者のアプリケーションパスワードをインターネット越しに使わない。",
            "既定のサーバーに出す能力は、読むだけのものに絞る（Nurevo の4つは書き込みをしない）。",
            "HTTP でつなぐ場合は、このためだけのアプリケーションパスワードを発行し、使い終わったら取り消す。",
            "制作会社がお客様のサイトでつなぐ場合は、誰のAIアシスタントが、どのユーザーとしてつながるかを書面で決める。",
          ],
          after: [
            "AIアシスタントに「このサイトのAI向けの設定で、次に直すことは？」と聞くと、保存済みの診断から直す項目と管理画面の場所が返ります。診断そのものは管理画面で実行します。",
          ],
        },
        {
          heading: "WebMCP は事業者のサイトでいま入れるべきか",
          paragraphs: [
            `2026年12月時点で、WebMCP は Chrome のオリジントライアル（Chrome 149 から）の段階で、手元で試すには chrome://flags/#enable-webmcp-testing を有効にします（[Chrome for Developers](${SRC.webmcpJa})）。購入などの大事な操作では、利用者に確認のダイアログを出す方法が用意されています。ほかのサイトの iframe の中では、既定では道具を使えません。`,
            "予約・在庫検索・問い合わせのように、訪問者がブラウザの中のエージェントに頼みそうな操作があるサイトでは、テスト環境で試す価値があります。一方、店舗や会社の紹介が中心のサイトでは、いま急いで入れる理由は小さく、先に本文・構造化データ・llms.txt を整える方が、AI検索にも将来のエージェントにも効きます。API の名前や書き方はこの1年で変わっているので、記事の古いコードをそのまま本番に入れないでください。",
          ],
        },
        {
          heading: "つなぐ前の確認表",
          list: [
            "目的を書いた：AI検索に出たいのか（AEO）、担当者のAIに作業させたいのか（MCP）、訪問者のエージェントに操作させたいのか（WebMCP）。",
            "AEO の土台（本文・構造化データ・AIのクローラーの許可・llms.txt）が整っている。",
            "WordPress が 6.9 以降で、テスト環境で先に試した。",
            "出す能力の一覧を作り、4段階のどれかに分けた。取り消せない操作は出していない。",
            "MCP 専用のユーザーを作り、権限を必要な分だけにした。",
            "アプリケーションパスワードは接続ごとに分けて発行し、置き場所と取り消す日を決めた。",
            "インターネットに開いたHTTPの接続では、読むだけの能力に絞った。",
            "書く能力には、人が確認してから公開する流れを入れた。",
            "実行の記録を見られるようにした。",
            "制作会社の場合：接続の範囲と責任をお客様と書面で決めた。",
          ],
        },
      ],
      faqs: [
        { q: "WordPress の MCP と WebMCP は同じものですか？", a: "違います。MCP Adapter はサイトのサーバーで動き、担当者が設定したAIアシスタントに WordPress の能力を渡します。WebMCP は訪問者のブラウザで動き、開いているページの機能をブラウザのエージェントに渡す標準案です。" },
        { q: "MCP や WebMCP に対応すると、ChatGPT や Perplexity に出やすくなりますか？", a: "そうした公式の説明は、確かめた範囲では見つかりませんでした。AI検索が使うのはページの本文や構造化データです。出典として選ばれたいなら、先にそちらを整えてください。" },
        { q: "MCP Adapter は WordPress に最初から入っていますか？", a: "入っていません。本体に入っているのは 6.9 からの Abilities API で、MCP Adapter は公式のパッケージとして GitHub や Composer から追加します。" },
        { q: "能力を登録したのに、AIアシスタントに出てきません。", a: "MCP Adapter の既定のサーバーは、meta.mcp.public が true の能力だけを出します。自分の能力なら登録時に、他のプラグインの能力なら wp_register_ability_args のフィルターで付けます。権限の確認でつないだユーザーが外れていないかも確かめます。" },
        { q: "管理者のアカウントでつないでもよいですか？", a: "勧めません。AIアシスタントはつないだユーザーとして動き、アプリケーションパスワードはそのユーザーの権限をすべて持ちます。必要な権限だけの専用ユーザーを作り、管理者が必要な読むだけの能力はサーバー上の WP-CLI でつなぐなど、範囲を狭くします。" },
        { q: "Nurevo の能力でAIにサイトを直させることはできますか？", a: "できません。Nurevo の4つの能力は読むだけで、状態・保存済みのスコア・直す項目・公開中の事業者情報を返します。直す作業は管理画面で人が行います。" },
        { q: "WebMCP はいつ使えるようになりますか？", a: "2026年12月時点では Chrome のオリジントライアルの段階で、仕様は変わることがあると Chrome のドキュメントに書かれています。正式な提供の時期は確かめられませんでした。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "エージェントの前に、AIに読まれる状態かを確かめる",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "Nurevo を WordPress.org で入手（無料）", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Chrome・GeminiはGoogle LLC、ClaudeはAnthropicの商標です。WordPress、Semrush、Elementor、Themeisle、Kinsta、InstaWP、Nexter、miniOrangeはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "WordPress MCP vs WebMCP: what to expose to AI agents | Nurevo",
      description: "Abilities API, MCP Adapter and WebMCP are different things. How they relate to AI search, what is safe to expose, and a setup checklist for WordPress.",
      h1: "Connecting WordPress to AI agents: Abilities API, MCP Adapter and WebMCP compared, and what is safe to expose",
      lead: "There are three pieces. The Abilities API in WordPress core (6.9 and later) registers what a site can do; the official MCP Adapter hands those abilities to AI assistants such as Claude; and Chrome's WebMCP lets a page offer its functions to the agent in the visitor's browser. All three are about letting AI take actions. They are a different layer from being chosen as a source in ChatGPT or Perplexity answers (AEO). Get the reading layer right first, and start agents on read-only abilities.",
      intro: [
        "Written December 6, 2026 (JST), for business owners with WordPress sites and the agencies that maintain them. The specifications are still moving; everything here was checked against official pages on December 6, 2026.",
        "AI answers vary by day and by wording. Nothing here guarantees that a site will appear in AI answers.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We picked six Japanese and seven English articles ranking for "WordPress MCP", "what is WebMCP" and "WordPress MCP Adapter", and compared the twelve we could read (December 6, 2026). In English: [Search Engine Land](${SRC.sel}), [Semrush](${SRC.semrush}) (November), [Elementor](${SRC.elementor}) (November), [Themeisle](${SRC.themeisle}) (October, updated November), [Kinsta](${SRC.kinsta}) (August), [InstaWP](${SRC.instawp}) (April, updated November) and [Nexter](${SRC.nexter}) (June). In Japanese: WEEL, ITmedia @IT, DevelopersIO, Kinsta Japan and miniOrange.`,
          ],
          table: {
            head: ["What was missing", "Why it matters"],
            rows: [
              ["The three pieces side by side", "WebMCP articles skip WordPress and WordPress articles skip WebMCP. The shared word \"MCP\" mixes up different layers"],
              ["The link to AI search citations", "\"AI-ready\" gets sold as if agent support and AI search optimization were the same. Only Nexter and Semrush separated them clearly"],
              ["Deciding what to expose", "Most give connection steps but no line between reading, drafting, publishing and deleting"],
              ["A low-privilege user", "Many examples connect as an administrator. Few mention that an application password carries all of that user's capabilities"],
              ["A checklist", "None has a before-and-after list"],
              ["Dates", "March articles still describe the Chrome 146 flag, not the current origin trial from Chrome 149"],
            ],
            caption: "Not a rating of any single article; these are the gaps that matter when a business site considers these tools.",
          },
        },
        {
          heading: "How the three pieces differ",
          table: {
            head: ["", "Abilities API", "MCP Adapter", "WebMCP"],
            rows: [
              ["What it is", "A WordPress core registry of what a site can do, with a name, description, input/output schema and permissions", "An official package that hands registered abilities to AI assistants as MCP tools (MCP is a common protocol for assistants to use outside tools)", "A proposed browser standard for a web page to offer tools to the agent in the browser that has it open"],
              ["Where it runs", "The site's server (core)", "The site's server (added as a plugin or with Composer)", "The visitor's browser, inside that tab"],
              ["Who uses it", "Plugins, themes, admin screens, other code", "AI assistants set up by the site owner or staff, such as Claude", "The visitor's browser agent"],
              ["Status", `In core since WordPress 6.9 ([WordPress Developer Blog](${SRC.wpBlog}))`, `Not in core; distributed as an official package ([GitHub](${SRC.adapter}))`, `A proposal. Origin trial from Chrome 149; may change ([Chrome for Developers](${SRC.webmcpEn}))`],
              ["Whose permissions", "Each ability's permission_callback", "The WordPress user it connects as", "Whatever the visitor can do on that page (logged in or not)"],
            ],
          },
          after: [
            `WordPress 6.9 ships three abilities for reading site, user and environment information (core/get-site-info and others), according to the [WordPress Developer Blog](${SRC.wpBlog}) (February 4, 2026). Plugins can add their own. The MCP Adapter shows them to an assistant as three tools: discover abilities, get ability info and execute an ability.`,
            `WebMCP differs from the other two because it runs in the browser of whoever has the page open. Chrome's documentation describes an imperative API (tools defined in JavaScript) and a declarative API (attributes added to HTML forms), and says the design may still change ([Chrome for Developers](${SRC.webmcpEn})). [Semrush](${SRC.semrush}) summarizes that Firefox has no implementation and WebKit opposes it.`,
          ],
        },
        {
          heading: "A different layer from AI search citations: get read first",
          paragraphs: [
            `ChatGPT, Perplexity and Google's AI Overviews write answers from the text and structured data of pages they crawl. Google says there are no special optimizations or new files needed to appear in AI Overviews or AI Mode ([Google Search Central](${SRC.googleAi})). We found no official statement that using MCP or WebMCP is a condition for being chosen as a source. [Semrush](${SRC.semrush}) also says you do not need WebMCP to appear in AI-generated answers.`,
            "Agent support prepares a site for AI to act on it. AEO prepares it for AI to read and cite it correctly. For a local business or a company site, the second comes first. If opening hours, prices and address are consistent in the text and the structured data, AI crawlers are allowed and llms.txt sums up the key pages, an agent that arrives later can use the same facts.",
          ],
          table: {
            head: ["Goal", "What to use", "Further reading"],
            rows: [
              ["Appear correctly in AI answers", "Page text, structured data, robots.txt, llms.txt", "[AEO for WordPress](/guide/aeo-wordpress), [llms.txt](/guide/llms-txt)"],
              ["Let AI crawlers read the site", "robots.txt, server and WAF settings", "[robots.txt for AI crawlers](/guide/robots-txt-ai-crawlers)"],
              ["Ask your own AI assistant about the site", "Abilities API + MCP Adapter", "This guide"],
              ["Let visitors' browser agents book or search", "WebMCP (in trial)", "This guide"],
            ],
          },
        },
        {
          heading: "What to expose: four levels of ability",
          paragraphs: [
            `The MCP Adapter's default server only lists abilities marked meta.mcp.public = true ([WordPress Developer Blog](${SRC.wpBlog}), [README](${SRC.adapter})). Nothing is exposed until you choose. On one test site described by [Themeisle](${SRC.themeisle}), installed plugins had registered 51 abilities, five of them permanent deletes. What is available depends heavily on the plugins you run.`,
          ],
          table: {
            head: ["Level", "Examples", "Decision"],
            rows: [
              ["Read only (public facts)", "Site name, published business details, list of published posts", "Fine to start with. Still connect as a low-privilege user"],
              ["Read only (admin information)", "Settings status, diagnosis results, plugin list, user details", "Only for connections used by staff. Be careful over HTTP on the open internet"],
              ["Write (reversible)", "Create drafts, update metadata", "Keep a human review before publishing. Check whether an Editor-level user is enough"],
              ["Irreversible or money", "Publish, delete, order, pay, add users", "Do not expose. If you must, require human confirmation. The WordPress Developer Blog also advises against an allow-all permission check on destructive operations"],
            ],
          },
        },
        {
          heading: "Connecting with the MCP Adapter, in a safe order",
          list: [
            "Start on staging: try it on a staging or local copy before production.",
            "Confirm WordPress 6.9 or later: the Abilities API is in core from 6.9; earlier versions have no abilities at all.",
            `Install the MCP Adapter: as a plugin from the [GitHub releases](${SRC.adapter}) or with Composer. It is not part of core.`,
            "Choose the abilities: pick read-only ones first and mark them meta.mcp.public. Set it when you register your own abilities; use the wp_register_ability_args filter for core or other plugins.",
            "Create a dedicated user: the assistant acts as the WordPress user it connects as. Give that user only the capabilities it needs, and never use your everyday account.",
            "Choose the transport: on the server with WP-CLI, use STDIO (wp mcp-adapter serve --server=mcp-adapter-default-server --user=username). From elsewhere, use HTTP (/wp-json/mcp/mcp-adapter-default-server) through the Node.js package @automattic/mcp-wordpress-remote.",
            "Set up authentication: over HTTP, use that user's application password (or your own OAuth). Application passwords are named, issued and revoked per user, and carry all of that user's capabilities. Once it is in an assistant's config file, look after where that file lives.",
            "Keep a record: make it possible to see who ran what and when, and revoke application passwords you no longer use.",
          ],
          after: [
            `Full code is in the [WordPress Developer Blog](${SRC.wpBlog}) and [Kinsta's walkthrough](${SRC.kinsta}). [Elementor](${SRC.elementor}) and others name prompt injection (AI following instructions hidden in pages or comments it reads) as an unsolved problem. The more write abilities you expose, the bigger that risk.`,
          ],
        },
        {
          heading: "Nurevo's four abilities",
          paragraphs: [
            `The Nurevo plugin (free on [WordPress.org](${WP_ORG})) registers four abilities under the "Nurevo AIO" category on WordPress 6.9 and later. All of them only read: they change no settings and contact neither the Nurevo service nor any other paid API. They never return the site key, tokens, licence or the administrator's email. On WordPress before 6.9 nothing is registered.`,
          ],
          table: {
            head: ["Ability", "Returns"],
            rows: [
              ["nurevo/get-status", "Whether AI-facing output (structured data, llms.txt, robots.txt rules) is on, how AI training crawlers are handled, whether search engines are allowed, the llms.txt URL, connection and plan, version"],
              ["nurevo/get-aeo-score", "The last stored diagnosis: score and the status of each check. It never runs a new diagnosis"],
              ["nurevo/get-fixes", "Items flagged in that diagnosis, with the next step and the admin screen to do it on"],
              ["nurevo/get-business-profile", "The business facts Nurevo's structured data publishes (name, address, phone, opening hours and so on). Published facts only"],
            ],
            caption: "All require manage_options (normally an administrator) and take no input.",
          },
        },
        {
          heading: "Putting Nurevo's abilities on the MCP Adapter default server",
          paragraphs: [
            "These four are not marked meta.mcp.public, so the MCP Adapter's default server does not list them out of the box. Sites that want them there add the filter below as a must-use plugin. Over the REST API (wp-abilities/v1) they can be read as they are by an authenticated administrator.",
          ],
          code: OPT_IN_EN,
        },
        {
          heading: "A caution with Nurevo's abilities: administrator rights",
          paragraphs: [
            "Because the four abilities need administrator rights, the connecting user must be an administrator too. An administrator's application password works for every REST API that user can reach, not only the abilities exposed through MCP. So:",
          ],
          list: [
            "Prefer WP-CLI on the server (STDIO), so an administrator application password is not used over the internet.",
            "Keep the abilities on the default server read-only (Nurevo's four never write).",
            "If you connect over HTTP, issue an application password just for this and revoke it when you are done.",
            "If an agency connects on a client's site, agree in writing whose assistant connects as which user.",
          ],
          after: [
            "Ask the assistant \"What should I fix next in this site's AI settings?\" and it returns the items from the stored diagnosis and where to fix them. The diagnosis itself is run from the admin screen.",
          ],
        },
        {
          heading: "Should a business site add WebMCP now?",
          paragraphs: [
            `As of December 2026, WebMCP is in a Chrome origin trial (from Chrome 149). To try it locally, enable chrome://flags/#enable-webmcp-testing ([Chrome for Developers](${SRC.webmcpEn})). Sensitive actions such as purchases can ask the user to confirm in a dialog, and tools are blocked inside cross-origin iframes by default.`,
            "If visitors are likely to ask a browser agent to book, search stock or send an enquiry, it is worth trying on staging. For a site that mostly introduces a shop or a company, there is little reason to rush; fixing the text, structured data and llms.txt first helps both AI search and any future agent. The API names and syntax have changed during 2026, so do not paste code from older articles into production.",
          ],
        },
        {
          heading: "Checklist before you connect",
          list: [
            "Wrote down the goal: appear in AI search (AEO), let staff's assistant do work (MCP), or let visitors' agents act (WebMCP).",
            "The AEO basics are in place: page text, structured data, AI crawlers allowed, llms.txt.",
            "WordPress is 6.9 or later and you tried it on staging first.",
            "Listed every ability to expose and sorted it into one of the four levels. Nothing irreversible is exposed.",
            "Created a dedicated MCP user with only the capabilities it needs.",
            "Issued a separate application password per connection, and decided where it lives and when it is revoked.",
            "Kept HTTP connections on the open internet to read-only abilities.",
            "Put a human review in front of anything that writes.",
            "Made the activity visible in a log.",
            "For agencies: agreed the scope and responsibility with the client in writing.",
          ],
        },
      ],
      faqs: [
        { q: "Are WordPress MCP and WebMCP the same thing?", a: "No. The MCP Adapter runs on the site's server and gives an assistant set up by the owner access to WordPress abilities. WebMCP is a proposed standard that runs in the visitor's browser and offers the open page's functions to the browser's agent." },
        { q: "Will MCP or WebMCP help me appear in ChatGPT or Perplexity?", a: "We found no official statement saying so. AI search uses page text and structured data. If you want to be cited, work on those first." },
        { q: "Is the MCP Adapter built into WordPress?", a: "No. Core has the Abilities API from 6.9. The MCP Adapter is an official package you add from GitHub or with Composer." },
        { q: "I registered an ability but my assistant cannot see it.", a: "The MCP Adapter's default server only lists abilities with meta.mcp.public set to true. Set it when registering your own abilities, or with the wp_register_ability_args filter for other plugins'. Also check that the permission callback allows the connecting user." },
        { q: "Can I connect with my administrator account?", a: "We advise against it. The assistant acts as the connected user, and an application password carries all of that user's capabilities. Create a dedicated user with only what is needed, and for read-only abilities that need an administrator, connect through WP-CLI on the server to keep the exposure small." },
        { q: "Can Nurevo's abilities let an AI fix my site?", a: "No. Nurevo's four abilities only read: status, the stored score, what to fix and the published business facts. Changes are made by a person in the admin screen." },
        { q: "When will WebMCP be generally available?", a: "As of December 2026 it is in a Chrome origin trial, and Chrome's documentation says it may change. We could not confirm a release date." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before agents, check that AI can read your site",
        body: "The free AI readability check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo on WordPress.org (free)", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, Google, Chrome and Gemini of Google LLC, and Claude of Anthropic. WordPress, Semrush, Elementor, Themeisle, Kinsta, InstaWP, Nexter and miniOrange are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
