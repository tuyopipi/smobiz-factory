// Content page (agencies): taking on the job of connecting a CLIENT's
// WordPress site to AI agents through the Abilities API and the MCP Adapter.
// Focus is the agency-client side the top articles skip: what to agree before
// starting, three service levels, which WordPress user and role, how to handle
// application passwords, logging (off by default on the default server),
// prompt injection and write access, contract items, monthly work, offboarding
// and incident steps.
// Separate from wordpress-mcp-abilities-webmcp (the site-owner explainer of the
// three layers), agency-aeo-monthly-service, agency-aeo-client-handover and
// agency-aeo-estimate-work-hours.
//
// Written 2026-12-07 14時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt 0.9.2; same facts as wordpress-mcp-abilities-webmcp):
// - WordPress 6.9+: four read-only abilities nurevo/get-status,
//   nurevo/get-aeo-score, nurevo/get-fixes, nurevo/get-business-profile, for
//   administrators (manage_options). No writes, no remote calls, no keys or
//   tokens returned. No meta.mcp.public, so the default server does not list
//   them until the site opts in.
// - Partner program: referral, client contracts Nurevo directly (partner page).
//
// Outside facts checked 2026-12-07 from source code / official repositories:
// - WordPress core (wordpress-develop trunk):
//   class-wp-application-passwords.php: since 5.6.0; stores last_used and
//   last_ip, last_used updated at most once a day (record_application_password_usage);
//   delete one or delete all per user; no expiry field.
//   user.php wp_authenticate_application_password: only for REST API and
//   XML-RPC requests (application_password_is_api_request filter);
//   wp_is_application_passwords_supported: SSL or local environment type;
//   filters wp_is_application_passwords_available(_for_user).
//   schema.php populate_roles: Editor has unfiltered_html, edit_others_posts,
//   publish_posts, edit_pages, upload_files; Author publish_posts,
//   upload_files, edit_published_posts; Contributor edit_posts, read (no
//   publish, no upload); Subscriber read.
//   capabilities.php: unfiltered_html denied when DISALLOW_UNFILTERED_HTML or
//   on multisite for non-super-admins.
//   default-constants.php: EMPTY_TRASH_DAYS 30.
// - WordPress/mcp-adapter (trunk) README and docs/guides/default-server.md,
//   observability.md, transport-permissions.md: abilities private by default,
//   meta.public or meta.mcp.public; default server id
//   mcp-adapter-default-server, endpoint /wp-json/mcp/mcp-adapter-default-server;
//   requires logged-in user with read capability for the three meta tools
//   (filters mcp_adapter_*_capability); execute-ability also runs the
//   ability's own permission callback; default server uses
//   ErrorLogMcpErrorHandler and NullMcpObservabilityHandler (no request
//   events recorded); mcp_adapter_default_server_config filter can set
//   observability_handler; ErrorLogMcpObservabilityHandler writes events with
//   user_id and timestamp to the PHP error log; mcp_adapter_create_default_server
//   filter disables the default server.
// - modelcontextprotocol/modelcontextprotocol docs "Security Best Practices"
//   (draft tutorial): scope minimization (start with low-risk read scopes,
//   broad tokens widen the blast radius), token passthrough MUST NOT.
// - WP Engine blog (2026-11-05, upd 11-10): one client's access must never
//   imply another's; Contributor + own application password.
// - WP Umbrella (2026-07-10): application passwords do not expire; rotate and
//   revoke on staff changes.
// - MainWP (2026-07-21): a dedicated user and unique application password per
//   integration; model provider retains prompts under its own policy.
// - WordPress VIP docs (2026-07-08): every MCP tool call recorded in a call log
//   (VIP platform feature, not core).
// - Pressable blog (2026-05-27): MCP actions tagged in Activity Logs (host feature).
// - miniOrange blog (2026-11-27): dedicated user with Author or Editor.
// Not stated on purpose: market prices for this service, any statistics on
// agency AI adoption (vendor surveys), Japanese personal-information law
// specifics (PPC page could not be fetched), OWASP wording (not fetched).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  appPw: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/class-wp-application-passwords.php",
  userPhp: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/user.php",
  roles: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-admin/includes/schema.php",
  rolesDoc: "https://wordpress.org/documentation/article/roles-and-capabilities/",
  adapter: "https://github.com/WordPress/mcp-adapter",
  adapterDefault: "https://github.com/WordPress/mcp-adapter/blob/trunk/docs/guides/default-server.md",
  adapterObs: "https://github.com/WordPress/mcp-adapter/blob/trunk/docs/guides/observability.md",
  mcpSec: "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/docs/draft/tutorials/security/security_best_practices.mdx",
  wpengine: "https://wpengine.com/blog/what-is-mcp-wordpress/",
  umbrella: "https://wp-umbrella.com/blog/best-wordpress-mcp-servers-2026-7-ranked-2-to-avoid/",
  mainwp: "https://mainwp.com/bring-ai-to-your-wordpress-workflow-with-the-mainwp-mcp-server/",
  vip: "https://docs.wpvip.com/integrations/center/secure-mcp/",
  pressable: "https://pressable.com/blog/how-pressable-mcp-is-changing-the-game-for-wordpress-agencies-a-live-breakdown-with-matt-medeiros-and-phill-clapham/",
  pressableGuide: "https://pressable.com/pressable-mcp-agency-field-guide/",
  seahawk: "https://seahawkmedia.com/development/integrate-mcp-with-wordpress/",
  miniorangeBlog: "https://www.miniorange.com/blog/mcp-security-for-wordpress/",
  miniorangeJa: "https://plugins.miniorange.com/ja/connect-wordpress-with-claude-mcp-guide",
  miniorangeEndpoint: "https://plugins.miniorange.com/ja/native-mcp-server-endpoint-wordpress",
  kinstaJa: "https://kinsta.com/jp/blog/wordpress-mcp/",
};

const LOG_CODE = `<?php
// wp-content/mu-plugins/agency-mcp-log.php
// MCP Adapter の既定のサーバーは、リクエストの記録（イベント）を既定では残しません。
// 次の設定で、PHP のエラーログに記録を残します（user_id と時刻が入ります）。
add_filter('mcp_adapter_default_server_config', function ($config) {
    $config['observability_handler'] =
        \\WP\\MCP\\Infrastructure\\Observability\\ErrorLogMcpObservabilityHandler::class;
    return $config;
});

// 止めるとき（事故の対応・契約の終了）：既定のサーバーそのものを作らない
// add_filter('mcp_adapter_create_default_server', '__return_false');`;

const LOG_CODE_EN = `<?php
// wp-content/mu-plugins/agency-mcp-log.php
// The MCP Adapter default server records no request events by default.
// This writes them to the PHP error log (with user_id and a timestamp).
add_filter('mcp_adapter_default_server_config', function ($config) {
    $config['observability_handler'] =
        \\WP\\MCP\\Infrastructure\\Observability\\ErrorLogMcpObservabilityHandler::class;
    return $config;
});

// To stop it (incident or end of contract): do not create the default server
// add_filter('mcp_adapter_create_default_server', '__return_false');`;

export default {
  slug: "agency-wordpress-ai-agent-access",
  targetQueries: [
    "WordPress MCP 導入 代行 制作会社",
    "WordPress AIエージェント 接続 権限 アプリケーションパスワード",
    "MCP 導入支援 契約 責任範囲",
    "agency connect client WordPress to AI agents",
    "WordPress MCP application password client site",
    "MCP access agency client contract offboarding",
  ],
  related: ["wordpress-mcp-abilities-webmcp", "agency-aeo-monthly-service", "agency-aeo-client-handover", "agency-aeo-estimate-work-hours", "agency-ai-search-manipulation-risks"],
  locales: {
    ja: {
      title: "お客様のWordPressをAIエージェントにつなぐ：制作会社の範囲と権限 | Nurevo",
      description: "制作会社がお客様のWordPressをMCPでAIにつなぐ前に決める、作業の範囲・使うユーザーと権限・アプリケーションパスワードの持ち方・記録・終了と事故の手順を、WordPressの実装に沿ってまとめました。",
      h1: "お客様のWordPressをAIエージェントにつなぐ仕事を受けるとき：範囲・権限・責任の決め方",
      lead: "制作会社がお客様のWordPressをAIエージェントにつなぐときは、接続の手順より先に「何をさせるか」「どのユーザーとしてつなぐか」「認証情報を誰が持つか」「記録をどう残すか」「やめるときと事故のときに何をするか」の5つをお客様と書面で決めます。最初は読むだけの能力に絞り、つなぐユーザーはお客様のサイトに作る専用のユーザー、認証はそのユーザーの名前つきのアプリケーションパスワードにします。MCP Adapter の既定のサーバーは呼び出しの記録を既定では残さないので、記録の設定も作業に含めます。",
      intro: [
        "作成日：2026年12月7日（JST）。対象は、お客様のWordPressを保守・運用している制作会社とフリーランスです。WordPress本体と MCP Adapter の動きは、2026年12月7日に公式のソースコードと文書で確かめた時点のものです。",
        "この記事は契約書のひな形ではなく、決めておく項目の一覧です。契約の文言は、必要に応じて弁護士などの専門家に確認してください。また、AI検索での表示は日や聞き方で変わり、この作業でAIの回答に出ることを約束するものでもありません。",
        `仕組みそのもの（Abilities API・MCP Adapter・WebMCP の違い）は「[WordPressをAIエージェントにつなぐ](/guide/wordpress-mcp-abilities-webmcp)」で説明しています。この記事は、それをお客様のサイトで仕事として引き受ける側の話です。`,
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「WordPress MCP 導入」「WordPress AIエージェント 権限」「agency WordPress MCP client」などで上位に出る記事を13本選び、読めた12本を比べました（2026年12月7日）。日本語の検索で上位に出たのは、[Kinsta 日本語版](${SRC.kinstaJa})（8月）、miniOrange の[接続ガイド](${SRC.miniorangeJa})（12月更新）と[製品ページ](${SRC.miniorangeEndpoint})、[Seahawk](${SRC.seahawk})（6月、英語の本文）など、配布元や海外の記事が中心でした。英語は [WP Engine](${SRC.wpengine})（11月）、[WP Umbrella](${SRC.umbrella})（7月）、[MainWP](${SRC.mainwp})（7月）、[WordPress VIP の文書](${SRC.vip})（7月）、[Pressable](${SRC.pressable})（5月）と[同社の制作会社向けガイド](${SRC.pressableGuide})（7月）、[miniOrange のブログ](${SRC.miniorangeBlog})（11月）です。WPBeginner の記事は取得を拒否されて読めませんでした。`,
          ],
          table: {
            head: ["抜けていた点", "なぜ制作会社が困るか"],
            rows: [
              ["お客様との取り決め", "12本とも、作業の範囲・責任の分け方・費用・契約に触れていない。技術の手順だけでは、事故が起きたときに誰が何をするかが決まらない"],
              ["契約が終わるときの取り消し", "担当者が替わったときにパスワードを替える話はあっても、契約の終了で接続を全部外す手順がない"],
              ["記録が既定で残るか", "「記録を残す」と勧める記事は多いが、MCP Adapter の既定のサーバーが呼び出しの記録を既定では残さないことに触れた記事はない。記録を出すのはホスティングや有料のプラグインの機能として書かれている"],
              ["役割ごとの具体的な差", "「編集者」「投稿者」を勧める記事はあるが、編集者が単一のサイトで HTML をそのまま書ける（unfiltered_html）権限を持つことに触れていない"],
              ["アプリケーションパスワードの仕様", "有効期限がないことは一部の記事にあるが、使える場所（REST API と XML-RPC だけ）、HTTPS が必要なこと、最後に使った日と IP が残ることをまとめた記事はない"],
              ["日本語の実務の情報", "日本語で上位に出るのは製品の説明が中心で、制作会社が受ける仕事として書かれたものが見当たらない"],
            ],
            caption: "個別の記事の評価ではなく、お客様のサイトでこの作業を受けるときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "引き受ける前に決める7つのこと",
          paragraphs: [
            "お客様のサイトをAIエージェントにつなぐと、AIアシスタントは「つないだ WordPress のユーザー」として動きます。誰のアシスタントが、どのユーザーとして、何をできるかを決めないまま始めると、後から責任の線を引けません。最初の打ち合わせで次の7つを決め、書面に残します。",
          ],
          table: {
            head: ["項目", "決めること", "おすすめの初期値"],
            rows: [
              ["目的", "担当者のAIにサイトの状態を聞きたいのか、下書きを作らせたいのか、公開まで任せたいのか", "状態の確認と下書きまで。公開は人が行う"],
              ["出す能力", "どの能力（abilities）をAIに見せるか。一覧にしてお客様の了承を取る", "読むだけの能力から始める"],
              ["つなぐユーザー", "お客様のサイトに作る専用のユーザーと、その役割（権限）", "制作会社の担当者ごと・用途ごとに1人。管理者は避ける"],
              ["認証情報の持ち主", "アプリケーションパスワードを誰が発行し、どこに保管し、いつ取り消すか", "お客様の了承のもとで発行し、制作会社のパスワード管理ツールに保管。取り消す日を決める"],
              ["使うAIサービス", "どの会社のAIアシスタントを使い、サイトの内容がそこへ送られることをお客様が了承しているか", "サービス名と、送ってよい情報・送らない情報を書く"],
              ["記録", "誰がいつ何を実行したかを、どこに、どれだけの期間残すか", "記録を出す設定を入れ、月に1回見る"],
              ["終わり方と事故", "契約の終了・担当者の交代・事故のときに、誰が何をどの順で止めるか", "下の「終わるとき」「事故のとき」の手順をそのまま付ける"],
            ],
          },
        },
        {
          heading: "提供する作業を3段階に分ける",
          paragraphs: [
            "お客様ごとに「どこまでやるか」を毎回ゼロから相談すると、見積もりも責任も揺れます。段階を決めておき、お客様に選んでもらいます。",
          ],
          table: {
            head: ["段階", "作業の中身", "お客様が決めること", "制作会社の責任の重さ"],
            rows: [
              ["1. 診断だけ", "WordPress の版、入っているプラグインが登録している能力の一覧、取り消せない操作が含まれていないかを調べて報告する。接続はしない", "つなぐかどうか", "小さい"],
              ["2. 読むだけの接続", "専用ユーザーを作り、読むだけの能力だけを出し、記録の設定を入れて、お客様の担当者または制作会社のAIからつなぐ", "出す能力の一覧、使うAIサービス", "中くらい。認証情報の管理が責任に入る"],
              ["3. 書く作業を含む運用", "下書きの作成や項目の更新を能力として出し、人が確認してから公開する流れを作って毎月運用する", "書いてよい範囲、確認する人、公開の承認のしかた", "大きい。変更の内容と記録を説明できる必要がある"],
            ],
            caption: "3段階目の「公開・削除・注文・支払い・ユーザーの追加」のような取り消せない操作は、どの段階でも出さないことを勧めます。",
          },
          after: [
            `1段階目は、どの制作会社でもすぐ始められる作業です。入っているプラグインによって、AIに出せる能力の中身は大きく変わります。プラグインの更新で能力が増えることもあるので、2段階目以降は毎月の棚卸しを作業に含めます。`,
          ],
        },
        {
          heading: "どのユーザーとしてつなぐか：役割ごとの違い",
          paragraphs: [
            `MCP Adapter の既定のサーバーは、ログインしていて read の権限を持つユーザーなら「能力を探す」「能力の中身を見る」「能力を実行する」の3つの道具を使えます。実行のときは、その能力ごとの権限の確認（permission callback）がもう一度行われます（[MCP Adapter の文書](${SRC.adapterDefault})）。つまり、AIができることの上限は「つないだユーザーの役割」と「出した能力」で決まります。WordPress の標準の役割は次のとおりです（[WordPress 本体のソースコード](${SRC.roles})、[役割と権限の説明](${SRC.rolesDoc})）。`,
          ],
          table: {
            head: ["役割", "主にできること", "AIにつなぐときの判断"],
            rows: [
              ["管理者", "プラグインやテーマの追加、ユーザーの追加・削除、設定の変更を含むすべて", "避ける。管理者が必要な読むだけの能力は、サーバー上の WP-CLI でつなぐなど、インターネット越しに管理者の認証情報を使わない形にする"],
              ["編集者", "他の人の投稿や固定ページの編集・公開・削除、メディアのアップロード。単一のサイトでは HTML をそのまま書ける権限（unfiltered_html）もある", "書く作業を任せる場合でも慎重に。スクリプトを含む HTML を書けるため、wp-config.php の DISALLOW_UNFILTERED_HTML で止めることも検討する"],
              ["投稿者", "自分の投稿の作成・公開・削除、メディアのアップロード", "自分の投稿だけを公開できる。公開まで任せる場合の候補だが、人の確認を挟む"],
              ["寄稿者", "自分の投稿の作成と編集（公開とアップロードはできない）", "下書きを作らせるだけなら第一候補。WP Engine も寄稿者と専用のアプリケーションパスワードを例に挙げている"],
              ["購読者", "読むこと（read）だけ", "公開されている情報を読むだけの能力に向く。能力ごとの権限の確認で、何を返すかを決める"],
            ],
          },
          after: [
            `[WP Engine](${SRC.wpengine}) は、あるお客様のサイトへの接続が、別のお客様のサイトへの接続を兼ねてはいけないと書いています。制作会社のアカウント1つで多くのお客様のサイトにつなぐのではなく、お客様のサイトごとに専用のユーザーを作り、担当者や用途が変われば分けます。`,
          ],
        },
        {
          heading: "アプリケーションパスワードの持ち方",
          paragraphs: [
            `MCP Adapter に HTTP でつなぐときの認証は、多くの場合 WordPress のアプリケーションパスワードです。本体のソースコードで確かめた仕様は次のとおりです（[class-wp-application-passwords.php](${SRC.appPw})、[user.php](${SRC.userPhp})）。`,
          ],
          table: {
            head: ["仕様", "制作会社の運用"],
            rows: [
              ["WordPress 5.6 から本体の機能", "古いサイトでは使えない。まず版を確かめる"],
              ["使えるのは REST API と XML-RPC へのリクエストだけで、管理画面のログインには使えない", "管理画面に入る必要がある作業とは、アカウントを分けて考える"],
              ["HTTPS のサイト（またはローカルの開発環境）でだけ使える", "HTTPS になっていないお客様のサイトでは、先に HTTPS 化を作業に入れる"],
              ["有効期限がない", "取り消す日を契約やチケットに書き、カレンダーで管理する"],
              ["名前をつけて発行し、1つずつ、またはユーザーの分をまとめて取り消せる", "「制作会社名・用途・発行日」で名前をつけ、接続ごとに1つ発行する"],
              ["最後に使った日時（1日に1回まで更新）と IP アドレスが残る", "毎月の棚卸しで、使われていないものや見覚えのない IP を見つけて取り消す"],
              ["発行したユーザーの権限をすべて持つ", "パスワードの強さではなく、ユーザーの役割で被害の大きさが決まる。役割を小さくする"],
            ],
          },
          after: [
            `発行した値はその場でしか表示されません。チャットやメールに貼らず、制作会社のパスワード管理ツールに直接保存します。AIアシスタントの設定ファイルに書く場合は、そのファイルが置かれるパソコンも管理の範囲に入ります。サイト全体やユーザーごとにアプリケーションパスワードを使わせない設定（wp_is_application_passwords_available、wp_is_application_passwords_available_for_user のフィルター）もあるので、接続をやめたお客様のサイトでは使えないようにしておく方法もあります。`,
            `MCP の公式の「Security Best Practices」も、最初は危険の少ない読む操作だけの範囲で許可し、必要になったときに広げる考え方を勧め、広い権限の認証情報が漏れると被害が大きくなると書いています（[MCP Security Best Practices](${SRC.mcpSec})）。`,
          ],
        },
        {
          heading: "記録：既定のサーバーは呼び出しの記録を残さない",
          paragraphs: [
            `MCP Adapter の既定のサーバーは、エラーの診断はPHPのエラーログに書きますが、リクエストの記録（どのユーザーがいつどの道具を呼んだか）は既定では何もしない設定（NullMcpObservabilityHandler）になっています（[既定のサーバーの文書](${SRC.adapterDefault})、[記録の文書](${SRC.adapterObs})）。「AIが何をしたか」をお客様に説明できるように、記録を出す設定を作業に含めます。`,
            `次の must-use プラグインで、記録が PHP のエラーログに出るようになります。エラーログの場所と保存期間はサーバーによって違い、レンタルサーバーでは見られる期間が短いこともあるので、月に1回取り出して保管するか、記録を別の場所に送る仕組みにします。ホスティング会社によっては、MCP の呼び出しを管理画面の記録に残す機能があります（[WordPress VIP](${SRC.vip})、[Pressable](${SRC.pressable})）。`,
          ],
          code: LOG_CODE,
          after: [
            "書く能力を出す場合は、これに加えて投稿のリビジョン（版の履歴）を有効のままにし、どのユーザーが変えたかを投稿の画面で追えるようにします。ゴミ箱に入った投稿は、既定では30日で完全に消えます。",
          ],
        },
        {
          heading: "AIが読んだ内容に従ってしまう問題と、書く作業",
          paragraphs: [
            "AIアシスタントは、読んだページやコメント、問い合わせの本文に紛れ込んだ指示に従ってしまうことがあります（プロンプトインジェクション）。読むだけの接続でも、AIが読んだ内容を担当者がそのまま信じれば誤った判断につながります。書く能力を出すと、AIがその指示どおりにサイトを書き換える可能性が出てきます。",
          ],
          list: [
            "書く能力は「下書きを作る」までにし、公開は人が管理画面で行う。",
            "お客様が書いた文章、口コミ、問い合わせの本文など、外から入ってくる内容を読ませる能力と、書く能力を、同じ接続で出さない。",
            "書く能力を使った作業は、作業のたびに記録と変更の内容をお客様に報告する。",
            "AIの出力に、価格・営業時間・資格・医療や法律の表現が含まれる場合は、事実と表現の確認を人の作業として残す。",
          ],
          after: [
            `[MainWP](${SRC.mainwp}) は、AIアシスタントの提供元が、送られた指示や結果を自社の方針で保存することがあるので、お客様のデータを出す前に確認するよう書いています。お客様の個人情報や非公開の情報を読む能力を出す場合は、使うAIサービスの利用規約と、お客様の社内の決まりを先に確認します。`,
          ],
        },
        {
          heading: "契約や覚書に書く項目",
          paragraphs: [
            "既存の保守契約に「AIエージェントの接続」を足す形でかまいません。次の項目が書かれていれば、事故のときに誰が何をするかが決まります。",
          ],
          list: [
            "目的と段階（診断だけ／読むだけの接続／書く作業を含む運用）。",
            "出す能力の一覧と、一覧を変えるときにお客様の了承を取る方法。",
            "つなぐユーザー名・役割と、そのユーザーを作った人。",
            "アプリケーションパスワードの発行者・保管場所・取り消す日。",
            "使うAIサービスと、送ってよい情報・送らない情報。",
            "記録の場所・保存期間・報告の頻度。",
            "AIが作った下書きを確認する人と、公開を承認する人。",
            "事故のときの連絡先・連絡までの時間・止める手順。",
            "契約の終了や担当者の交代のときに外す作業と、その確認のしかた。",
            "費用（初回の作業と毎月の作業を分ける）。",
          ],
        },
        {
          heading: "毎月の作業にする",
          paragraphs: [
            `つないだ後の作業は、毎月の保守に組み込むと漏れません。費用は作業時間から決め、相場の数字は使いません。作業時間の見積もり方は「[AI検索対策の見積もりと作業時間](/guide/agency-aeo-estimate-work-hours)」、月額の組み立て方は「[AI検索対策を月額サービスにする](/guide/agency-aeo-monthly-service)」を参考にしてください。`,
          ],
          table: {
            head: ["毎月の作業", "見るもの"],
            rows: [
              ["能力の棚卸し", "プラグインの更新で、AIに見える能力が増えていないか。取り消せない操作が出ていないか"],
              ["アプリケーションパスワードの棚卸し", "最後に使った日時と IP。使っていないものは取り消す"],
              ["ユーザーの棚卸し", "専用ユーザーの役割が変わっていないか。辞めた担当者のユーザーが残っていないか"],
              ["記録の確認と保管", "見覚えのない時間帯やユーザーの呼び出しがないか。記録を取り出して保管する"],
              ["報告", "AIで行った作業、変更した箇所、次の月に変えること"],
            ],
          },
        },
        {
          heading: "契約が終わるとき・担当者が替わるとき",
          list: [
            "そのお客様のサイトで発行した、制作会社のアプリケーションパスワードをすべて取り消す（ユーザーの画面で1つずつ、またはまとめて）。",
            "専用ユーザーを削除するか、役割を外す。削除するときは、そのユーザーが作った投稿を誰に引き継ぐかを選ぶ。",
            "制作会社が置いた must-use プラグインやフィルター（能力を出す設定、記録の設定）を外すか、お客様に引き継ぐ。",
            "MCP Adapter を使い続けないなら、プラグインを停止するか、mcp_adapter_create_default_server のフィルターで既定のサーバーを止める。",
            "制作会社のパソコンにある AIアシスタントの設定ファイルから、そのサイトの接続と認証情報を消す。",
            "最後の記録と、外した作業の一覧をお客様に渡す。",
          ],
          after: [
            `担当者が替わるだけの場合も、前の担当者のアプリケーションパスワードは取り消して新しく発行します。[WP Umbrella](${SRC.umbrella}) も、有効期限がないため、定期的に替え、担当者の交代では取り消すよう勧めています。引き継ぎ全体の進め方は「[AI検索対策の引き継ぎ](/guide/agency-aeo-client-handover)」にまとめています。`,
          ],
        },
        {
          heading: "事故のとき：止める順番",
          list: [
            "接続を止める：該当するアプリケーションパスワードを取り消す。原因が分からないときは、そのユーザーの分をまとめて取り消す。",
            "広がりを止める：既定のサーバーを止めるか、MCP Adapter のプラグインを停止する。",
            "何が起きたかを見る：記録、投稿のリビジョン、ゴミ箱（既定で30日で完全に消える）、ユーザーの一覧を確かめる。",
            "戻す：リビジョンやバックアップから戻す。公開されてしまった内容は、AI検索やほかのサイトに残る可能性があることも伝える。",
            "お客様に報告する：契約で決めた時間までに、起きたこと・止めた手順・戻した内容・再発を防ぐ変更を伝える。",
          ],
        },
        {
          heading: "Nurevo をお客様のサイトで使う場合",
          paragraphs: [
            `Nurevo のプラグイン（[WordPress.org](${WP_ORG})、無料）は、WordPress 6.9 以降で読むだけの4つの能力（状態、保存済みのスコア、直す項目、公開中の事業者情報）を登録します。設定を書き換えず、Nurevo のサービスにも他のAPIにも接続せず、キーやトークンは返しません。MCP Adapter の既定のサーバーには、サイト側で公開の設定をしない限り出ません。`,
            "4つとも管理者の権限が必要なので、お客様のサイトでつなぐときは、サーバー上の WP-CLI（STDIO）でつなぐ形を勧めます。HTTP でつなぐ場合は、この用途だけのアプリケーションパスワードを発行し、使い終わったら取り消します。毎月の報告では、AIアシスタントに「このサイトで次に直すことは？」と聞いて、保存済みの診断から直す項目と管理画面の場所を取り出せます。直す作業そのものは管理画面で人が行います。",
            `お客様に Nurevo を紹介する制作会社向けには、紹介の形のパートナー制度があります。お客様は Nurevo と直接契約し、設定や報告の作業費は制作会社が別に決めて請求できます（[パートナー制度](${PARTNER})）。`,
          ],
        },
        {
          heading: "引き受ける前の確認表",
          list: [
            "目的と段階をお客様と決め、書面に残した。",
            "お客様のサイトが WordPress 6.9 以降・HTTPS で、テスト環境で先に試した。",
            "入っているプラグインが登録している能力の一覧を作り、出すものに印をつけた。取り消せない操作は出していない。",
            "お客様のサイトごと・用途ごとに専用ユーザーを作り、役割を必要な分だけにした（管理者は使わない）。",
            "アプリケーションパスワードに名前をつけ、パスワード管理ツールに保管し、取り消す日を決めた。",
            "使うAIサービスと、送ってよい情報をお客様が了承した。",
            "記録を出す設定を入れ、保管の場所と期間を決めた。",
            "書く作業には、人が確認してから公開する流れを入れた。",
            "終わるときと事故のときの手順を契約に付けた。",
            "毎月の棚卸し（能力・パスワード・ユーザー・記録）を保守の作業に入れた。",
          ],
        },
      ],
      faqs: [
        { q: "制作会社の管理者アカウントでつないではいけませんか？", a: "勧めません。AIアシスタントはつないだユーザーとして動き、アプリケーションパスワードはそのユーザーの権限をすべて持ちます。お客様のサイトごとに必要な権限だけの専用ユーザーを作り、管理者が必要な読むだけの能力はサーバー上の WP-CLI でつなぐなど、範囲を狭くします。" },
        { q: "アプリケーションパスワードに有効期限はありますか？", a: "WordPress 本体の機能としては、有効期限はありません。取り消すまで使えるので、取り消す日を契約やチケットに書き、毎月の棚卸しで最後に使った日時と IP を確かめます。" },
        { q: "アプリケーションパスワードで管理画面にログインできますか？", a: "できません。使えるのは REST API と XML-RPC へのリクエストだけです。また、HTTPS のサイトかローカルの開発環境でしか使えません。" },
        { q: "MCP Adapter は、AIが何をしたかを自動で記録しますか？", a: "既定のサーバーは、エラーの診断はPHPのエラーログに書きますが、リクエストの記録は既定では残しません。mcp_adapter_default_server_config のフィルターで記録の設定を入れるか、ホスティング会社の記録の機能を使います。" },
        { q: "下書きを作らせるなら、どの役割がよいですか？", a: "公開とアップロードができない寄稿者が第一候補です。編集者は他の人の投稿の公開や削除、単一のサイトでは HTML をそのまま書くこともできるため、書く作業でも慎重に選びます。" },
        { q: "契約が終わったら、何を外せばよいですか？", a: "制作会社が発行したアプリケーションパスワードの取り消し、専用ユーザーの削除か役割の変更、制作会社が置いた設定の撤去か引き継ぎ、使わないなら MCP Adapter の停止、制作会社のパソコンの設定ファイルからの削除です。外した一覧をお客様に渡します。" },
        { q: "AIエージェントにつなぐと、お客様のサイトはAI検索に出やすくなりますか？", a: "そうした公式の説明は確かめた範囲では見つかりませんでした。AI検索が回答に使うのはページの本文や構造化データです。お客様にこの作業を提案するときは、AI検索対策とは別の作業として説明してください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "つなぐ前に、お客様のサイトがAIに読まれる状態かを確かめる",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。お客様への最初の報告にも使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "WordPress、WP Engine、WP Umbrella、MainWP、WordPress VIP、Pressable、Seahawk、miniOrange、Kinstaはそれぞれの権利者の商標です。Model Context Protocol と MCP は LF Projects, LLC の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "AI agent access to client WordPress sites: agency guide | Nurevo",
      description: "What agencies should agree before connecting a client's WordPress to AI agents over MCP: scope, user and role, application passwords, logs, offboarding.",
      h1: "Taking on AI agent access for a client's WordPress site: scope, permissions and responsibility",
      lead: "Before an agency connects a client's WordPress site to an AI agent, agree five things with the client in writing: what the agent may do, which WordPress user it connects as, who holds the credentials, how activity is logged, and what happens at the end of the contract or after an incident. Start with read-only abilities, connect as a dedicated user created on the client's site, and authenticate with a named application password for that user. The MCP Adapter's default server records no request events out of the box, so turning logging on is part of the job.",
      intro: [
        "Written December 7, 2026 (JST), for agencies and freelancers who maintain clients' WordPress sites. Everything about WordPress core and the MCP Adapter was checked against the official source code and documentation on December 7, 2026.",
        "This is a list of things to agree, not a contract template; have the wording checked by a lawyer where needed. AI search results also vary by day and wording, and this work does not guarantee appearing in AI answers.",
        `How the pieces fit together (Abilities API, MCP Adapter, WebMCP) is covered in [Connecting WordPress to AI agents](/guide/wordpress-mcp-abilities-webmcp). This guide is about doing that work for a client.`,
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We picked thirteen articles ranking for "WordPress MCP setup", "WordPress AI agent permissions" and "agency WordPress MCP client", and compared the twelve we could read (December 7, 2026). In English: [WP Engine](${SRC.wpengine}) (November), [WP Umbrella](${SRC.umbrella}) (July), [MainWP](${SRC.mainwp}) (July), [WordPress VIP's documentation](${SRC.vip}) (July), [Pressable](${SRC.pressable}) (May) and its [agency field guide](${SRC.pressableGuide}) (July), and [miniOrange's blog](${SRC.miniorangeBlog}) (November). The Japanese results were mostly vendor pages and translated articles: [Kinsta Japan](${SRC.kinstaJa}), miniOrange's [connection guide](${SRC.miniorangeJa}) and [product page](${SRC.miniorangeEndpoint}), and [Seahawk](${SRC.seahawk}). WPBeginner refused our request, so we could not read it.`,
          ],
          table: {
            head: ["What was missing", "Why it matters to an agency"],
            rows: [
              ["Agreements with the client", "None of the twelve covers scope, responsibility, pricing or contracts. Technical steps alone do not decide who does what when something goes wrong"],
              ["Revoking access at contract end", "Some mention rotating passwords when staff change; none gives a procedure for removing every connection when the contract ends"],
              ["Whether logging is on by default", "Many say \"keep logs\", but none notes that the MCP Adapter default server records no request events by default. Logs are described as hosting or paid plugin features"],
              ["Concrete differences between roles", "Some recommend Editor or Author, without noting that an Editor on a single site can post unfiltered HTML"],
              ["How application passwords actually work", "A few say they never expire; none brings together where they work (REST API and XML-RPC only), the HTTPS requirement and the last-used date and IP"],
              ["Practical material in Japanese", "Japanese results are mostly product pages; none is written as agency work"],
            ],
            caption: "Not a rating of any single article; these are the gaps that matter when doing this work on a client's site.",
          },
        },
        {
          heading: "Seven things to agree before you start",
          paragraphs: [
            "Once a client's site is connected, the AI assistant acts as the WordPress user it connects as. If nobody decides whose assistant connects as which user and can do what, there is no line of responsibility to draw later. Settle these seven at the first meeting and put them in writing.",
          ],
          table: {
            head: ["Item", "What to decide", "Suggested default"],
            rows: [
              ["Goal", "Ask an assistant about the site's state, have it draft content, or let it publish", "State checks and drafts. A person publishes"],
              ["Abilities exposed", "Which abilities the assistant can see. List them and get the client's sign-off", "Read-only abilities first"],
              ["Connecting user", "A dedicated user on the client's site and its role", "One per agency staff member and purpose. No administrator"],
              ["Credential owner", "Who issues the application password, where it is stored, when it is revoked", "Issued with the client's consent, stored in the agency's password manager, with a revoke date"],
              ["AI service", "Which company's assistant is used, and whether the client agrees to site content being sent there", "Name the service and what may and may not be sent"],
              ["Logging", "Where and for how long to record who ran what and when", "Turn logging on and review it monthly"],
              ["Ending and incidents", "Who stops what, in which order, at contract end, staff change or incident", "Attach the procedures below as they are"],
            ],
          },
        },
        {
          heading: "Offer the work in three levels",
          paragraphs: [
            "Negotiating the scope from scratch for every client makes both quotes and responsibility drift. Define levels and let the client choose.",
          ],
          table: {
            head: ["Level", "Work", "Client decides", "Agency responsibility"],
            rows: [
              ["1. Assessment only", "Check the WordPress version, list the abilities the installed plugins register, flag anything irreversible, report. No connection", "Whether to connect", "Low"],
              ["2. Read-only connection", "Create a dedicated user, expose read-only abilities only, turn on logging, connect the client's or the agency's assistant", "The ability list, the AI service", "Medium. Credential handling becomes your responsibility"],
              ["3. Operation including writes", "Expose abilities that draft or update, set up human review before publishing, run it monthly", "What may be written, who reviews, how publishing is approved", "High. You must be able to explain every change and its record"],
            ],
            caption: "At every level we suggest never exposing irreversible actions such as publishing, deleting, ordering, paying or adding users.",
          },
          after: [
            "Level 1 is work any agency can start today. What can be exposed depends heavily on the plugins installed, and plugin updates can add abilities, so from level 2 upward include a monthly inventory.",
          ],
        },
        {
          heading: "Which user to connect as: the roles compared",
          paragraphs: [
            `On the MCP Adapter's default server, any logged-in user with the read capability can use its three tools: discover abilities, get ability info and execute an ability. Execution runs each ability's own permission callback again ([MCP Adapter documentation](${SRC.adapterDefault})). So what the assistant can do is capped by the connecting user's role and by the abilities you expose. WordPress's default roles ([core source code](${SRC.roles}), [Roles and Capabilities](${SRC.rolesDoc})):`,
          ],
          table: {
            head: ["Role", "Main capabilities", "For an AI connection"],
            rows: [
              ["Administrator", "Everything, including plugins, themes, users and settings", "Avoid. For read-only abilities that need an administrator, connect through WP-CLI on the server rather than sending administrator credentials over the internet"],
              ["Editor", "Edit, publish and delete anyone's posts and pages, upload media. On a single site, also unfiltered_html (raw HTML, including scripts)", "Be careful even for write work. Consider DISALLOW_UNFILTERED_HTML in wp-config.php"],
              ["Author", "Create, publish and delete their own posts, upload media", "Can publish only its own posts. A candidate if publishing is delegated, with human review"],
              ["Contributor", "Create and edit their own posts; cannot publish or upload", "First choice for drafting. WP Engine also gives a Contributor with its own application password as the example"],
              ["Subscriber", "Read only", "Suits abilities that read public information. Each ability's permission check decides what it returns"],
            ],
          },
          after: [
            `[WP Engine](${SRC.wpengine}) says access to one client's content should never implicitly grant access to another's. Instead of one agency account connected to many client sites, create a dedicated user on each client's site, and split it again when staff or purposes differ.`,
          ],
        },
        {
          heading: "Handling application passwords",
          paragraphs: [
            `Over HTTP, the MCP Adapter is usually authenticated with a WordPress application password. Here is what WordPress core actually does ([class-wp-application-passwords.php](${SRC.appPw}), [user.php](${SRC.userPhp})):`,
          ],
          table: {
            head: ["How it works", "Agency practice"],
            rows: [
              ["Part of core since WordPress 5.6", "Not available on older sites. Check the version first"],
              ["Only works for REST API and XML-RPC requests, not for logging into wp-admin", "Treat admin-screen work as a separate account question"],
              ["Only available on HTTPS sites (or local development environments)", "If the client's site is not on HTTPS, add that to the work first"],
              ["No expiry", "Write the revoke date in the contract or ticket and track it in a calendar"],
              ["Issued with a name; revoked one by one or all at once for a user", "Name it \"agency, purpose, date\" and issue one per connection"],
              ["Records the last-used time (updated at most once a day) and IP address", "Use the monthly inventory to revoke unused ones and spot unfamiliar IPs"],
              ["Carries all of the issuing user's capabilities", "The role, not the password strength, decides the damage. Keep the role small"],
            ],
          },
          after: [
            "The value is shown only once. Do not paste it into chat or email; save it straight into the agency's password manager. If it goes into an assistant's configuration file, the computer holding that file is now in scope. Core also has filters to switch application passwords off for a whole site or per user (wp_is_application_passwords_available and wp_is_application_passwords_available_for_user), which is one way to close the door on a site you no longer connect to.",
            `The MCP project's own Security Best Practices recommend starting with a minimal, low-risk read scope and elevating only when needed, and note that a leaked broad credential widens the damage ([MCP Security Best Practices](${SRC.mcpSec})).`,
          ],
        },
        {
          heading: "Logging: the default server records no request events",
          paragraphs: [
            `The MCP Adapter's default server writes error diagnostics to the PHP error log, but its request events (which user called which tool, when) go to a no-op handler (NullMcpObservabilityHandler) by default ([default server](${SRC.adapterDefault}), [observability](${SRC.adapterObs})). To be able to explain to a client what the assistant did, include turning logging on in the job.`,
            `The must-use plugin below writes those events to the PHP error log. Where that log lives and how long it is kept depends on the server, and on shared hosting it may be short, so export it monthly or forward events elsewhere. Some hosts record MCP calls in their own activity logs ([WordPress VIP](${SRC.vip}), [Pressable](${SRC.pressable})).`,
          ],
          code: LOG_CODE_EN,
          after: [
            "If you expose write abilities, also keep post revisions on so you can see who changed what from the edit screen. Trashed posts are permanently deleted after 30 days by default.",
          ],
        },
        {
          heading: "Prompt injection and write access",
          paragraphs: [
            "AI assistants can follow instructions hidden in pages, comments or enquiry messages they read (prompt injection). Even with a read-only connection, staff who trust what the assistant read can make wrong decisions. With write abilities, the assistant may rewrite the site along those instructions.",
          ],
          list: [
            "Limit write abilities to creating drafts; a person publishes from wp-admin.",
            "Do not expose abilities that read outside input (client copy, reviews, enquiry text) and abilities that write on the same connection.",
            "Report every piece of write work to the client, with the log and the changes.",
            "Where output includes prices, opening hours, qualifications or medical or legal wording, keep fact and wording checks as human work.",
          ],
          after: [
            `[MainWP](${SRC.mainwp}) notes that the AI client's model provider may retain prompts and results under its own policy, and advises reviewing that before exposing client data. If you expose abilities that read personal or non-public information, check the AI service's terms and the client's internal rules first.`,
          ],
        },
        {
          heading: "Items for the contract or memorandum",
          paragraphs: [
            "Adding \"AI agent access\" to an existing maintenance contract is fine. With these items written down, it is clear who does what when something goes wrong.",
          ],
          list: [
            "Goal and level (assessment only, read-only connection, operation including writes).",
            "The list of exposed abilities, and how the client approves changes to it.",
            "The connecting username and role, and who created that user.",
            "Who issues the application password, where it is stored, when it is revoked.",
            "The AI service used, and what may and may not be sent to it.",
            "Where logs are kept, for how long, and how often they are reported.",
            "Who reviews AI drafts and who approves publishing.",
            "Incident contacts, the time to notify and the steps to stop access.",
            "What is removed at contract end or staff change, and how that is confirmed.",
            "Fees, with set-up and monthly work priced separately.",
          ],
        },
        {
          heading: "Make it monthly work",
          paragraphs: [
            `After the connection, fold the work into monthly maintenance so nothing slips. Price it from hours, not from market rates. See [estimating AEO work hours](/guide/agency-aeo-estimate-work-hours) and [turning AEO into a monthly service](/guide/agency-aeo-monthly-service).`,
          ],
          table: {
            head: ["Monthly task", "What to check"],
            rows: [
              ["Ability inventory", "Whether plugin updates added abilities the assistant can see, and whether anything irreversible appeared"],
              ["Application password inventory", "Last-used time and IP. Revoke anything unused"],
              ["User inventory", "Whether the dedicated user's role changed, and whether users of departed staff remain"],
              ["Log review and storage", "Calls at unusual hours or from unexpected users. Export and store the log"],
              ["Report", "Work done with the assistant, what changed, what changes next month"],
            ],
          },
        },
        {
          heading: "When the contract ends or staff change",
          list: [
            "Revoke every application password the agency issued on that site (one by one on the user screen, or all at once).",
            "Delete the dedicated user or remove its role. When deleting, choose who inherits its posts.",
            "Remove the must-use plugins and filters you added (exposing abilities, logging), or hand them over to the client.",
            "If the MCP Adapter is no longer used, deactivate it or stop the default server with the mcp_adapter_create_default_server filter.",
            "Delete the site's connection and credentials from the assistant configuration files on agency computers.",
            "Give the client the final log and the list of what was removed.",
          ],
          after: [
            `When only the staff member changes, still revoke the previous person's application password and issue a new one. [WP Umbrella](${SRC.umbrella}) also advises rotating on a schedule and revoking on staff changes, because they never expire. For the handover as a whole, see [handing over AEO work](/guide/agency-aeo-client-handover).`,
          ],
        },
        {
          heading: "If something goes wrong: the order to stop it",
          list: [
            "Cut the connection: revoke the application password involved. If the cause is unclear, revoke all of that user's passwords.",
            "Stop it spreading: stop the default server or deactivate the MCP Adapter plugin.",
            "Find out what happened: check the log, post revisions, the trash (permanently emptied after 30 days by default) and the user list.",
            "Restore: roll back from revisions or backups. Tell the client that content that was public may persist in AI search or on other sites.",
            "Report to the client: within the agreed time, explain what happened, how it was stopped, what was restored and what changes prevent a repeat.",
          ],
        },
        {
          heading: "Using Nurevo on a client's site",
          paragraphs: [
            `The Nurevo plugin (free on [WordPress.org](${WP_ORG})) registers four read-only abilities on WordPress 6.9 and later: status, the stored score, what to fix and the published business facts. They change no settings, contact neither the Nurevo service nor any other API, and return no keys or tokens. They do not appear on the MCP Adapter default server unless the site opts in.`,
            "All four need administrator rights, so on a client's site we recommend connecting through WP-CLI on the server (STDIO). If you connect over HTTP, issue an application password just for this and revoke it when done. For the monthly report, ask the assistant \"What should be fixed next on this site?\" to pull the items and admin screens from the stored diagnosis. The fixes themselves are made by a person in wp-admin.",
            `For agencies that introduce Nurevo to clients there is a referral partner program. The client contracts Nurevo directly, and the agency sets and invoices its own fee for set-up and reporting ([partner program](${PARTNER})).`,
          ],
        },
        {
          heading: "Checklist before you take it on",
          list: [
            "Agreed the goal and level with the client, in writing.",
            "The client's site runs WordPress 6.9 or later on HTTPS, and you tried it on staging first.",
            "Listed the abilities the installed plugins register and marked what to expose. Nothing irreversible is exposed.",
            "Created a dedicated user per client site and purpose, with only the capabilities it needs (no administrator).",
            "Named each application password, stored it in a password manager and set a revoke date.",
            "The client agreed to the AI service used and to what may be sent.",
            "Turned on logging and decided where and how long logs are kept.",
            "Put human review in front of publishing anything written by the assistant.",
            "Attached the ending and incident procedures to the contract.",
            "Added a monthly inventory (abilities, passwords, users, logs) to maintenance.",
          ],
        },
      ],
      faqs: [
        { q: "Can we connect with the agency's administrator account?", a: "We advise against it. The assistant acts as the connected user, and an application password carries all of that user's capabilities. Create a dedicated user with only the needed capabilities on each client site, and for read-only abilities that need an administrator, connect through WP-CLI on the server." },
        { q: "Do application passwords expire?", a: "Not in WordPress core. They work until revoked, so write the revoke date into the contract or ticket and check the last-used time and IP in a monthly inventory." },
        { q: "Can an application password log into wp-admin?", a: "No. It only works for REST API and XML-RPC requests, and only on HTTPS sites or local development environments." },
        { q: "Does the MCP Adapter log what the assistant did?", a: "The default server writes error diagnostics to the PHP error log but records no request events by default. Turn logging on with the mcp_adapter_default_server_config filter, or use your host's activity log if it has one." },
        { q: "Which role should draft content?", a: "Contributor is the first choice, since it cannot publish or upload. An Editor can publish and delete anyone's posts and, on a single site, post raw HTML, so choose it with care even for write work." },
        { q: "What should be removed when the contract ends?", a: "Revoke the application passwords the agency issued, delete the dedicated user or change its role, remove or hand over the settings you added, stop the MCP Adapter if it is no longer used, and delete the connection from configuration files on agency computers. Give the client the list of what was removed." },
        { q: "Does connecting to AI agents help the client's site appear in AI search?", a: "We found no official statement saying so. AI search answers are built from page text and structured data. When proposing this work, present it as separate from AI search optimization." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before connecting, check that AI can read the client's site",
        body: "The free AI readability check needs no sign-up. Enter a URL to see structured data, llms.txt and AI crawler access. It also works as a first report for a client.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: PARTNER },
      },
      footnote: "WordPress, WP Engine, WP Umbrella, MainWP, WordPress VIP, Pressable, Seahawk, miniOrange and Kinsta are trademarks of their respective owners. Model Context Protocol and MCP are trademarks of LF Projects, LLC. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
