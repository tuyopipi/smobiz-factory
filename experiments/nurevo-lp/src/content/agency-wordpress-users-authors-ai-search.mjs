// Content page (agencies): tidying WordPress users and post authors on CLIENT
// sites. The public side (byline, author archive, REST API users, users
// sitemap, author in structured data) and the access side (roles, sessions,
// application passwords) are handled together, because deleting a leaver's
// account changes both. Separate from person-profile-page-ai-search (how to
// write a profile page), agency-wordpress-ai-agent-access (connecting AI
// agents), agency-aeo-client-handover (ending an AEO contract).
//
// Written 2026-12-15 14時 (JST).
//
// Product facts (nurevo-webmcp.php, read 2026-12-15): when Nurevo prints its
// own graph a post is a BlogPosting whose author is always a Person with the
// WordPress display name; pages get no author. With Yoast / Rank Math / AIOSEO
// / Slim SEO the Article and its author stay as that plugin publishes them;
// ExUnit's Article keeps its author. webmcp_canary_schema_graph filter passes
// $bundle with core / extra / org_id. No input field for author type.
//
// Outside facts read 2026-12-15:
// - wp_delete_user() (WP 7.2 source): reassign null -> wp_delete_post() on
//   posts of types that have delete_with_user or support 'author'; with an ID
//   -> $wpdb->update of post_author only (post_modified untouched); multisite
//   removes from the blog only.
// - Users screen docs (2024-10-23): the two choices; cannot delete yourself.
// - Trac #56914, fixed 2026-07-10, milestone 7.1, changeset 62688: content
//   assignment per user, a selection is required.
// - REST users reference (2026-10-14): id, name, url, description, link, slug,
//   avatar_urls in view/embed; username, email, roles edit only.
// - Core handbook (2026-05-27): usernames / user IDs are not private.
// - WP_Sitemaps_Users: users with published posts of public types except page
//   and attachment; URL is get_author_posts_url().
// - get_author_posts_url(): built from user_nicename. wp_old_slug_redirect():
//   posts only. WP::handle_404(): no 404 for authors without posts who match an
//   author on the site.
// - Application passwords docs (2026-10-14): location, last used / last IP,
//   revoke, not for wp-login.php.
// - wp user delete docs: --reassign, --network warning.
// - Google helpful content (2026-10-05): bylines encouraged, fabricated creator
//   profiles are deceptive. Google Article structured data (es page, updated
//   2026-12-04; author section read through a summary): only the name in
//   author.name, one entry per author, Organization for organisations.
// - learn.wordpress.org user management (2023-07-27): username cannot be
//   changed; "No role for this site".
// Not stated: effect on AI citations (no primary source), market prices, legal
// rules on naming former staff.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  deleteUser: "https://developer.wordpress.org/reference/functions/wp_delete_user/",
  usersScreen: "https://wordpress.org/documentation/article/users-screen/",
  trac: "https://core.trac.wordpress.org/ticket/56914",
  rest: "https://developer.wordpress.org/rest-api/reference/users/",
  security: "https://make.wordpress.org/core/handbook/testing/reporting-security-vulnerabilities/",
  sitemap: "https://developer.wordpress.org/reference/classes/wp_sitemaps_users/",
  authorUrl: "https://developer.wordpress.org/reference/functions/get_author_posts_url/",
  oldSlug: "https://developer.wordpress.org/reference/functions/wp_old_slug_redirect/",
  handle404: "https://developer.wordpress.org/reference/classes/wp/handle_404/",
  appPass: "https://developer.wordpress.org/advanced-administration/security/application-passwords/",
  cliDelete: "https://developer.wordpress.org/cli/commands/user/delete/",
  cliUser: "https://developer.wordpress.org/cli/commands/user/",
  learn: "https://learn.wordpress.org/lesson-plan/user-management/",
  helpful: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  article: "https://developers.google.com/search/docs/appearance/structured-data/article",
  acqua: "https://acqua-weboffice.com/web-operation/wordpress-user-offboarding-content-access/",
  lismo: "https://lismotech.co.jp/knowledge/wordpress-user-roles/",
  qiita: "https://qiita.com/jiis-sasaki/items/446605b855f59148a6fb",
  sahabi: "https://office-sahabi.com/2026/02/07/offboarding-web-account-access/",
  studyclip: "https://info.studyclip.jp/blog/2026/12/03/web-manager-handover/",
  kinstaJa: "https://kinsta.com/jp/blog/how-to-change-author-in-wordpress/",
  aioseoJa: "https://aioseo.com/ja/how-to-boost-your-author-seo-in-wordpress/",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/aio/%e8%91%97%e8%80%85%e3%83%bb%e7%9b%a3%e4%bf%ae%e8%80%85%e3%83%9a%e3%83%bc%e3%82%b8%e3%81%ae%e4%bd%9c%e3%82%8a%e6%96%b9%ef%bc%9a%e5%b0%82%e9%96%80%e5%ae%b6%e4%b8%8d%e5%9c%a8%e3%81%ae%e4%b8%ad%e5%b0%8f/",
  ibt: "https://www.ibtimes.co.uk/wordpress-employee-offboarding-access-checklist-1834038",
  divy: "https://www.divyweb.com/wordpress-user-role-audit-remove-stale-admin-accounts/",
  twentyi: "https://www.20i.com/blog/the-wordpress-security-gap-hardly-anyone-talks-about/",
  automattic: "https://automattic.com/for-agencies/blog/wordpress-security-checklist",
  anchor: "https://anchor.host/bulk-user-removal-for-wordpress-sites/",
  nav43: "https://nav43.com/blog/author-pages-ai-search-visibility-e-e-a-t-guide/",
  contently: "https://contently.com/2026/05/11/eeat-and-ai-search-author-credentials/",
};

const php = (c1, name, id) => `// ${c1}
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    $editorial_user_id = ${id};
    if (!is_singular('post')
        || (int) get_post_field('post_author', get_queried_object_id()) !== $editorial_user_id) {
        return $bundle;
    }
    foreach ($bundle['core'] as $i => $node) {
        if (($node['@type'] ?? '') === 'BlogPosting') {
            $bundle['core'][$i]['author'] = array(
                '@type' => 'Organization',
                'name'  => '${name}',
                'url'   => home_url('/about/editorial/'),
            );
        }
    }
    return $bundle;
});`;

const cli = (a, b, c, d, e) => `# ${a}
wp user list --fields=ID,user_login,user_nicename,display_name,roles,user_registered

# ${b}
wp post list --author=5 --post_type=any --format=count

# ${c}
wp user application-password list 5
wp user session list 5

# ${d}
wp user session destroy 5 --all
wp user application-password delete 5 --all

# ${e}
wp user delete 5 --reassign=12`;

export default {
  slug: "agency-wordpress-users-authors-ai-search",
  targetQueries: [
    "WordPress ユーザー 棚卸し 制作会社",
    "WordPress 退職者 投稿者 著者名 どうする",
    "WordPress 投稿者 admin 変更 AI検索",
    "WordPress user audit agency client sites",
    "WordPress former employee posts author what to do",
    "WordPress author byline admin AI search",
  ],
  related: ["person-profile-page-ai-search", "agency-aeo-client-handover", "agency-wordpress-ai-agent-access", "agency-content-refresh-service", "blog-articles-ai-citations"],
  locales: {
    ja: {
      title: "お客様のWordPressのユーザーと著者の整理：退職者の投稿とAI検索 | Nurevo",
      description: "制作会社がお客様のWordPressのユーザーと投稿者を整理する手順。退職者のアカウントを消すと著者名・著者ページ・構造化データがどう変わるか、3つの選び方と確認表。",
      h1: "お客様のWordPressのユーザーと投稿者を整理する手順：退職者の記事・「admin」の署名・権限をまとめて直す",
      lead: "退職者のアカウントは、すぐ消すのではなく「入れなくする」と「記事の著者を誰にするか」を分けて決めます。順番は、①ログインの手段を止める、②その人の記事の署名を残すか、編集部の名義にするかをお客様と決める、③必要なときだけアカウントを消し、古い著者ページのURLを転送する、の3段階です。後任者への付け替えだけで終えると、書いていない人が著者として表示され、検索エンジンやAIが読む構造化データにもその名前が出ます。",
      intro: [
        "作成日：2026年12月15日（JST）。対象は、お客様のWordPressを保守している制作会社とフリーランスです。WordPressの動きは、同じ日に公式の文書と関数リファレンス（WordPress 7.2 のソース）で確かめました。",
        "著者名を整えればAIの回答に出る、という一次情報は見つかっていません。AIの回答は日や聞き方でも変わります。この作業の目的は、公開されている著者の情報を事実に合わせることと、使っていない入口を閉じることです。",
        "プロフィールページに何を書くかは「[人物ページのAI検索対策](/guide/person-profile-page-ai-search)」で説明しています。この記事は、その手前にあるユーザーの整理を、制作会社が仕事として行う手順に絞ります。",
      ],
      sections: [
        {
          heading: "上位の記事を読んで分かった抜け",
          paragraphs: [
            `「退職者 WordPress アカウント」「WordPress 著者 変更」「WordPress user audit」などで上位に出る記事を19本読みました。権限の側では、[Acqua](${SRC.acqua})が引き継ぎの確認表を、[LiSMOtech](${SRC.lismo})が役割の分け方を、[Qiitaの記事](${SRC.qiita})がWP-CLIでの棚卸しを、[サーハビー](${SRC.sahabi})と[STUDYCLIP](${SRC.studyclip})がWordPress以外も含む確認を、それぞれ詳しく書いています。著者の側では、[Kinsta](${SRC.kinstaJa})が投稿者の変え方を、[AIOSEO](${SRC.aioseoJa})と[GMOの記事](${SRC.koukoku})が著者ページの作り方を扱っています。`,
            "ただし、2つの側がつながっていません。次の点は、お客様のサイトで作業するときに抜けやすいところです。",
          ],
          table: {
            head: ["抜けていた点", "起きること"],
            rows: [
              ["アカウントを消した後の著者ページ", "古い著者ページのURLをどこへ転送するかに触れた退職対応の記事がない。リンク切れが残る"],
              ["構造化データの著者", "記事を付け替えると、署名だけでなく構造化データの著者名も変わることに触れていない"],
              ["消さずに残す選び方", "「消す」か「後任者に付け替える」の2択で終わる記事が多い"],
              ["更新日への影響", "付け替えの方法によって、記事の更新日が変わることがある"],
              ["お客様との取り決め", "誰の名前を、いつまで出すかを決める書面の話がない"],
            ],
            caption: "19本をまとめて見たときの傾向です。個々の記事の評価ではありません。",
          },
        },
        {
          heading: "ユーザー1人が、公開側のどこに出ているか",
          paragraphs: [
            "WordPressのユーザーは、ログインの鍵であると同時に、公開ページに出る「著者」でもあります。整理する前に、次の5か所を見ます。ログアウトした状態のブラウザで確認してください。",
          ],
          table: {
            head: ["場所", "出るもの", "確かめ方"],
            rows: [
              ["記事の署名", "「ブログ上の表示名」。テーマによっては出ない", "記事を開く"],
              ["著者ページ", `URLは、ユーザーごとの nicename という値から作られる（[公式](${SRC.authorUrl})）`, "署名のリンク、または /author/ で始まるURLを開く"],
              ["構造化データ", "記事の author。SEOプラグインやテーマが出す", "ページのソースで「author」を探す"],
              ["サイトマップ", `WordPress標準のサイトマップには、公開した投稿を持つユーザーの著者ページが並ぶ（[公式](${SRC.sitemap})）`, "/wp-sitemap.xml を開く。SEOプラグインのサイトマップに替わっている場合はその設定"],
              ["REST API", `表示名・プロフィール文・サイトURL・著者ページのURL・スラッグが公開側の項目。メールアドレス・ログイン名・役割は編集の権限がある場合だけ（[公式](${SRC.rest})）`, "/wp-json/wp/v2/users を開く"],
            ],
          },
          after: [
            "見落としやすいのはREST APIです。テーマが署名を出していなくても、退職者のプロフィール文や個人サイトのURLがここに残っていることがあります。",
            `なお、ユーザー名やIDが外から分かることを、WordPressのプロジェクトは脆弱性と扱っていません。ユーザー名は本人を示すもので、確かめるのはパスワードの役目だという考え方です（[公式](${SRC.security})）。お客様には「漏えい」と伝えて不安にさせず、「公開される名前を適切なものにし、パスワードと権限で守る」と説明します。`,
          ],
        },
        {
          heading: "退職者の記事をどうするか：3つの選び方",
          paragraphs: [
            "アカウントを消す前に、記事の署名をどうするかをお客様に選んでもらいます。迷ったときの基準は、実際に書いた人が誰かと、その人の名前を出し続けてよいかの2つです。",
          ],
          table: {
            head: ["選び方", "向いている場合", "やること", "注意"],
            rows: [
              ["A. 名前を残す", "本人の経験や資格が記事の内容を支えていて、本人も掲載に同意している", "アカウントは消さず、ログインの手段を全部止めて役割を外す。プロフィールに「2026年11月まで在籍」のように書く", "著者ページは公開のまま残る。在籍中のように読める文は直す"],
              ["B. 編集部の名義にする", "会社として書いた記事で、個人名を出す理由がない。本人が掲載を望まない", "編集部用のユーザーを作り、記事を付け替えてから元のアカウントを消す", "編集部のページに、誰がどんな体制で書いて確認しているかを書く。このユーザーは普段のログインに使わない"],
              ["C. 後任者の名義にする", "後任者が内容を確かめて実際に書き直した記事だけ", "書き直した記事を1本ずつ付け替え、残りはAかBにする", "まとめてCにしない。書いていない人が著者として表示される"],
            ],
          },
          after: [
            `Googleは、読者が期待する場所に正確な署名を付けることを勧め、架空の名前や偽の資格で作り手のプロフィールを作ることを欺瞞だとしています（[Google](${SRC.helpful})）。実在する体制を説明した「編集部」の名義と、見栄えのために架空の担当者を作ることは別のことです。`,
            "退職者の氏名や写真を出し続けてよいかは、お客様と本人との取り決めによります。制作会社が判断せず、お客様に確認してもらい、必要なら専門家に相談するよう伝えてください。",
          ],
        },
        {
          heading: "アカウントを消すと何が起きるか",
          list: [
            `付け替え先を選ばないと、投稿も消える：削除の画面では「投稿とリンクをすべて消す」か「別のユーザーに付け替える」かを選びます（[公式](${SRC.usersScreen})）。プログラムから消す場合も、付け替え先を渡さなければ、そのユーザーの投稿が削除の対象になります（[wp_delete_user](${SRC.deleteUser})）。`,
            `古いWordPressほど慎重に：削除の画面は改善され、ユーザーごとに付け替え先を選び、選ばなければ進めない形になりました。改善は WordPress 7.1 向けとして2026年7月に取り込まれています（[公式の記録](${SRC.trac})）。それより古いサイトでは、選択の初期状態をよく見てください。`,
            "記事の更新日は、削除と同時の付け替えでは変わらない：このとき書き換わるのは、投稿の著者の欄だけです。一方、投稿一覧の一括編集で著者を替えると、投稿の更新として扱われ、更新日が変わることがあります。中身を直していない記事の更新日だけが新しくなるのを避けたいときは、1件で試してから進めます。",
            `著者ページは自動では転送されない：WordPressには古い投稿のURLを新しいURLへ送る仕組みがありますが、対象は投稿です（[公式](${SRC.oldSlug})）。消した人の著者ページは、自分で転送を設定します。`,
            `消さない場合は、空のページに注意：投稿が1件もない著者でも、そのサイトのユーザーであれば404にしない作りになっています（[公式](${SRC.handle404})）。全部を付け替えてアカウントだけ残すと、中身のない著者ページが開けることがあります。`,
            `マルチサイトでは「外れる」だけ：1つのサイトで削除しても、ネットワークのユーザーとしては残ります。完全に消すには別の操作が必要です（[WP-CLIの説明](${SRC.cliDelete})）。`,
          ],
        },
        {
          heading: "作業の手順（1サイト分）",
          paragraphs: [
            "バックアップを取り、できればテスト環境で一度通してから、本番で行います。",
          ],
          list: [
            "一覧を作る。ユーザーごとに、表示名・役割・公開中の記事の数・持ち主・最後に使った時期・対応（残す／役割を下げる／消す）を書く。WordPress標準のユーザー一覧に最終ログインの列はないので、持ち主にも聞く。",
            "お客様に、持ち主が分からないアカウントと、退職者・以前の制作会社のアカウントを確認してもらう。プラグインや外部サービスの連携用に見えるものは、用途が分かるまで消さない。",
            `退職者のログインの手段を止める。パスワードを変え、ログイン中の端末をすべてログアウトさせ、アプリケーションパスワードを取り消す。アプリケーションパスワードは「ユーザー」のプロフィール画面で、最後に使った日時とIPを確かめて1つずつ取り消せる（[公式](${SRC.appPass})）。`,
            "役割を下げる。選び方Aの人は「このサイトでの権限なし」にする。今いる人も、記事を書くだけなら投稿者か寄稿者にし、管理者は必要な人だけにする。",
            "公開される名前を直す。「ブログ上の表示名」が admin やメールアドレスの人を、本名か編集部の名前に変える。表示名を変えると、過去の記事の署名にも反映される。",
            "記事を付け替える。選び方BとCの記事を対象にし、件数を作業の前後で数えて一致を確かめる。",
            "必要ならアカウントを消す。削除の画面で付け替え先をもう一度確かめる。",
            "古い著者ページのURLを転送する。Bなら編集部のページ、ほかに合う行き先がなければ記事の一覧へ301で送る。関係のないトップページへまとめて送らない。",
            "公開側の5か所をもう一度見る。キャッシュを消してから、署名・著者ページ・構造化データ・サイトマップ・REST APIを確かめる。",
            "変更の記録をお客様に渡す。誰のアカウントをどうしたか、記事を何件どこへ移したか、転送したURLを書く。",
          ],
          after: [
            `ログイン名は、作った後に管理画面からは変えられません（[公式の教材](${SRC.learn})）。ログイン名が admin の管理者は、新しい管理者を作ってそちらでログインし、記事を付け替えてから古いほうを消します。ログイン中の自分自身は消せません。`,
          ],
        },
        {
          heading: "WP-CLI が使えるサイトなら",
          paragraphs: [
            `お客様の数が多いと、画面での確認は時間がかかります。サーバーで [WP-CLI](${SRC.cliUser}) が使えれば、調べる作業はコマンドでまとめられます。例の「5」は退職者、「12」は編集部のユーザーIDです。`,
          ],
          code: cli("ユーザーの一覧", "ID 5 の人の投稿の数", "アプリケーションパスワードとログイン中の端末", "全部の端末からログアウトさせ、アプリケーションパスワードを取り消す", "記事を ID 12 に付け替えてから消す（--reassign を必ず付ける）"),
          after: [
            "最後の行は取り消せません。複数のサイトに同じ番号で流さないでください。ユーザーIDはサイトごとに違います。まず上の3つで調べ、消す操作は1サイトずつ行います。",
          ],
        },
        {
          heading: "構造化データの著者をそろえる",
          paragraphs: [
            `Googleの記事の構造化データの説明では、著者の名前の欄には名前だけを入れ、肩書きや「投稿者：」のような言葉は入れないこと、著者が複数なら1人ずつ分けること、人は Person、組織は Organization にすることを勧めています（[Google](${SRC.article})）。表示名を「山田花子（税理士）」のようにすると、そのまま構造化データの名前にも入りやすいので、肩書きはプロフィールに書きます。`,
            `[Nurevo AEO](${WP_ORG})（無料）が自分の構造化データを出しているサイトでは、投稿の著者はWordPressの表示名を使った Person になります。固定ページには著者を付けません。Yoast SEO・Rank Math・All in One SEO・Slim SEO を使うサイトでは、記事と著者はそのプラグインが出すままで、Nurevoは変えません。`,
            "正直に書くと、選び方Bの「編集部」も、Nurevoの初期状態では Person として出ます。画面の設定項目はないため、組織として出したいときは次のようなコードを子テーマか自作のプラグインに入れます。Nurevoが自分の構造化データを出しているサイト向けで、上の4つのSEOプラグインを使うサイトでは、そのプラグインの設定で変えてください。",
          ],
          code: php("編集部のユーザー（例：ID 12）の投稿だけ、著者を組織にする", "株式会社サンプル 編集部", 12),
        },
        {
          heading: "保守のメニューに入れる",
          paragraphs: [
            "初回の整理は単発の作業、その後の確認は保守の一部に分けると、お客様に説明しやすくなります。金額の相場は示しません。ユーザーの数、付け替える記事の数、転送するURLの数から作業時間を出してください。",
          ],
          table: {
            head: ["時期", "作業", "お客様に出すもの"],
            rows: [
              ["初回", "一覧づくり、持ち主の確認、権限の整理、名義の決定、付け替え、転送", "作業前と後の一覧、変更の記録"],
              ["退職・異動の連絡があったとき", "当日にログインの手段を止める。名義は後日に相談して決める", "止めた日時と、決めてほしいことの一覧"],
              ["半年に1回", "管理者の数、使われていないアカウント、アプリケーションパスワードの最後の使用、公開される名前", "変わった点だけの短い報告"],
              ["契約の終了時", "自社のアカウントを消す。自社の名義の記事を、お客様と決めた名義に付け替える", "消したアカウントの一覧"],
            ],
          },
          after: [
            "契約や保守の書面には、次の4つを入れておきます。①退職者が出たときに誰が制作会社へ連絡するか、②署名を残すか編集部にするかを決める人、③制作会社の担当者が代わりに投稿した記事を誰の名義で公開するか、④契約の終了時に制作会社のアカウントをいつ消すか。文言は必要に応じて専門家に確認してください。",
            "③は見落とされがちです。制作会社の担当者のアカウントで公開を続けると、お客様の記事の著者がすべて制作会社の人になります。",
          ],
        },
        {
          heading: "作業後の確認表",
          list: [
            "持ち主の分からないアカウントがない。",
            "管理者は必要な人だけで、1人に1つのアカウントがある。",
            "退職者のパスワード・ログイン中の端末・アプリケーションパスワードを止めた。",
            "署名に admin、メールアドレス、以前の制作会社の名前が残っていない。",
            "付け替えの前後で、公開中の記事の数が同じ。",
            "書いていない人が著者になっている記事がない。",
            "古い著者ページのURLが、意図したページへ転送される。",
            "構造化データの著者が、画面の署名と同じ。",
            "REST APIとサイトマップに、退職者の情報が意図せず残っていない。",
            "変更の記録をお客様に渡した。",
          ],
        },
        {
          heading: "AIの答えへの影響を確かめる",
          paragraphs: [
            "作業の前に、お客様の会社名と著者の名前を入れた質問を3つほど決め、答えと出典を記録しておきます。例は「〇〇株式会社のブログは誰が書いていますか」「〇〇さんは〇〇株式会社の人ですか」です。作業の後、日を空けて同じ質問を繰り返し、退職者が今もいるように紹介されていないかを見ます。",
            "AIが古い内容をいつまで使うかは決まっていません。変わらないときは、SNSや外部の寄稿など、サイトの外に残っている紹介も探します。記録のつけ方は「[AIでの登場率の測り方](/guide/measure-ai-visibility)」にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "退職者のアカウントは、すぐ消すべきですか？", a: "すぐ行うのは、ログインの手段を止めることです。パスワードの変更、全端末のログアウト、アプリケーションパスワードの取り消し、役割の変更を先に済ませます。削除は、記事の名義を決めて付け替えてからでも間に合います。" },
        { q: "アカウントを消すと、その人の記事も消えますか？", a: "削除のときの選び方によります。別のユーザーに付け替えれば記事は残り、投稿を消すほうを選ぶと記事も消えます。作業の前にバックアップを取り、記事の数を数えておきます。" },
        { q: "著者が「admin」のままだと、AI検索で不利になりますか？", a: "不利になるという一次情報は確かめられませんでした。ただ、誰が書いたか読者に分からない状態です。Googleは、読者が期待する場所に正確な署名を付けることを勧めているので、本名か、体制を説明した編集部の名前に直すのがよいでしょう。" },
        { q: "ユーザー名が外から見えるのは危険ですか？", a: "WordPressのプロジェクトは、ユーザー名やIDの公開を脆弱性とは扱っていません。守るのはパスワードと権限の役目です。気になる場合は、公開する記事の著者と、管理者のアカウントを分けます。" },
        { q: "著者ページは非公開にしたほうがよいですか？", a: "サイトによります。複数の人が書いていて、プロフィールに中身があるなら残す価値があります。1人か編集部だけで、記事一覧と同じ内容になるなら、検索結果に出さない設定にするか、編集部のページへ転送する方法があります。" },
        { q: "著者を付け替えると、記事の更新日は変わりますか？", a: "ユーザーを削除するときの付け替えでは、著者の欄だけが書き換わります。投稿一覧の一括編集では更新日が変わることがあるので、1件で試してから進めてください。" },
        { q: "制作会社が代わりに書いた記事は、誰の名義にしますか？", a: "お客様と先に決めます。お客様の担当者が内容を確かめて責任を持つならその人か編集部、というのが分かりやすい形です。書いても確かめてもいない人の名前は使いません。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "整理の前に、お客様のサイトが今どう読まれているかを見る",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。著者名そのものは、この記事の5か所を見て確かめてください。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "WordPress、Google、Yoast SEO、Rank Math、All in One SEO（AIOSEO）、Slim SEO、Kinsta、Qiita は、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "WordPress Users and Authors on Client Sites: Agency Guide | Nurevo",
      description: "How agencies tidy WordPress users and post authors on client sites: leavers' posts, \"admin\" bylines, author URLs, structured data and access, with a checklist.",
      h1: "Tidying WordPress users and authors on client sites: leavers' posts, \"admin\" bylines and access in one job",
      lead: "When someone leaves a client's company, do not delete the WordPress account first. Treat access and authorship as two decisions: (1) shut off every way to log in, today; (2) agree with the client whether the person's byline stays or the posts move to an editorial account; (3) delete the account only if it is no longer needed, and redirect the old author URL. If you simply reassign everything to the successor, the site names someone who did not write those posts, both in the byline and in the structured data that search engines and AI systems can read.",
      intro: [
        "Written 15 December 2026 (JST). For agencies and freelancers who maintain WordPress sites for clients. WordPress behaviour was checked the same day against the official documentation and the function reference (WordPress 7.2 source).",
        "We found no primary source showing that tidy bylines make a site appear in AI answers, and those answers change by day and by wording. The purpose of this job is to make public author information true and to close logins nobody uses.",
        "What to write on a profile page is covered in [AI search for people pages](/guide/person-profile-page-ai-search). This guide covers the step before it: the user clean-up, done as agency work.",
      ],
      sections: [
        {
          heading: "What the top articles leave out",
          paragraphs: [
            `We read 19 ranking articles in Japanese and English on user audits, staff departures and author settings. On access, [IBTimes UK](${SRC.ibt}) is strong on what lies beyond the user list, [DivyWeb](${SRC.divy}) on which admins to demote, [20i](${SRC.twentyi}) on why audits get skipped when a site changes hands, [Automattic's agency checklist](${SRC.automattic}) on wider security, and [Anchor](${SRC.anchor}) on removing accounts across many sites. On authorship, [NAV43](${SRC.nav43}) and [Contently](${SRC.contently}) explain author pages for AI search.`,
            "The two halves rarely meet. These are the points most likely to be missed on a client site.",
          ],
          table: {
            head: ["Gap", "What goes wrong"],
            rows: [
              ["The author page after deletion", "None of the leaver guides says where to redirect the old author URL, so dead links remain"],
              ["The author in structured data", "Reassigning a post changes the author name in the markup as well as the visible byline"],
              ["Keeping the author without the access", "Most guides offer only \"delete\" or \"reassign to the successor\""],
              ["The modified date", "Depending on how you reassign, a post's modified date can change"],
              ["Agreement with the client", "Nobody covers whose name is shown, for how long, and who decides"],
            ],
            caption: "A pattern across the 19 articles, not a verdict on any one of them.",
          },
        },
        {
          heading: "Where one WordPress user shows up in public",
          paragraphs: [
            "A WordPress user is both a login and a public author. Before changing anything, look at these five places in a browser that is logged out.",
          ],
          table: {
            head: ["Place", "What it shows", "How to check"],
            rows: [
              ["Byline", "The \"Display name publicly as\" value. Some themes hide it", "Open a post"],
              ["Author page", `The URL is built from a per-user value called the nicename ([reference](${SRC.authorUrl}))`, "Follow the byline link, or open a URL starting /author/"],
              ["Structured data", "The article's author, printed by the SEO plugin or theme", "Search the page source for \"author\""],
              ["Sitemap", `The built-in sitemap lists author pages of users who have published posts ([reference](${SRC.sitemap}))`, "Open /wp-sitemap.xml, or the SEO plugin's sitemap if it replaces it"],
              ["REST API", `Display name, bio, website URL, author page URL and slug are public fields. Email, login name and roles need edit access ([reference](${SRC.rest}))`, "Open /wp-json/wp/v2/users"],
            ],
          },
          after: [
            "The REST API is the one people forget. Even when the theme prints no byline, a leaver's bio and personal website may still be readable there.",
            `The WordPress project does not treat visible usernames or user IDs as a vulnerability: a username identifies someone, and the password verifies them ([handbook](${SRC.security})). So do not alarm a client with talk of a leak. Say that the public name should be a sensible one, and that passwords and roles do the protecting.`,
          ],
        },
        {
          heading: "Three options for a leaver's posts",
          paragraphs: [
            "Have the client choose before any account is deleted. Two questions settle most cases: who actually wrote the post, and may that person's name still be shown?",
          ],
          table: {
            head: ["Option", "When it fits", "What to do", "Watch for"],
            rows: [
              ["A. Keep the name", "The person's experience or qualification supports the content, and they agree to stay named", "Keep the account, shut off every login route and remove the role. Update the bio, e.g. \"with the company until November 2026\"", "The author page stays public. Fix any wording that implies they still work there"],
              ["B. Move to an editorial account", "The post speaks for the company, or the person does not want to be named", "Create an editorial user, reassign the posts, then delete the old account", "Publish a page saying who writes and checks the content. Do not use this user for daily logins"],
              ["C. Move to the successor", "Only posts the successor has checked and genuinely rewritten", "Reassign those posts one by one; use A or B for the rest", "Never do this in bulk: it credits someone who did not write the posts"],
            ],
          },
          after: [
            `Google strongly encourages accurate authorship information, such as bylines where readers expect them, and calls fabricated creator profiles deceptive, naming made-up names and false credentials as examples ([Google](${SRC.helpful})). An editorial byline that describes a real team is a different thing from inventing a staff writer for appearances.`,
            "Whether a former employee's name and photo may stay online depends on what the client has agreed with that person. That is not the agency's call. Ask the client to confirm, and to take professional advice if unsure.",
          ],
        },
        {
          heading: "What happens when you delete a user",
          list: [
            `Posts can go with the account. The delete screen asks whether to delete the user's posts and links or attribute them to someone else ([documentation](${SRC.usersScreen})). In code, if no new owner is passed, that user's posts are deleted too ([wp_delete_user](${SRC.deleteUser})).`,
            `Older versions need more care. The delete screen was improved so that you assign content per user and cannot continue without choosing. The change was merged in July 2026 for WordPress 7.1 ([ticket](${SRC.trac})). On older sites, look carefully at what is selected by default.`,
            "Reassigning during deletion does not touch the modified date: only the post's author field is rewritten. Changing authors through bulk edit in the post list counts as a post update and may change the date. Try one post first if you do not want untouched articles to look freshly updated.",
            `The author page is not redirected for you. WordPress can send old post URLs to new ones, but that feature works on posts ([reference](${SRC.oldSlug})). Set up the redirect for a deleted author yourself.`,
            `An account with no posts can leave an empty page. WordPress deliberately avoids a 404 for authors without posts when they are a user on the site ([reference](${SRC.handle404})). If you move every post but keep the account, check whether a blank author page still opens.`,
            `On multisite, deleting only removes the user from that site. They remain on the network until removed there too ([WP-CLI documentation](${SRC.cliDelete})).`,
          ],
        },
        {
          heading: "The job, step by step, for one site",
          paragraphs: [
            "Take a backup, and rehearse on a staging copy if you can.",
          ],
          list: [
            "List every user: display name, role, number of published posts, owner, when last used, and the action (keep, demote, delete). The standard user list has no last-login column, so ask the owners as well.",
            "Ask the client about accounts with no known owner, and about former staff and previous agencies. Do not delete anything that looks like a plugin or integration account until you know what it does.",
            `Shut off the leaver's access. Change the password, log out all sessions and revoke application passwords. The user's profile screen shows when and from which IP each application password was last used, and lets you revoke them one at a time ([documentation](${SRC.appPass})).`,
            "Lower roles. Option A people get \"No role for this site\". Current staff who only write need Author or Contributor; keep Administrator for those who need it.",
            "Fix public names. Change any display name that reads \"admin\" or is an email address to a real name or the editorial name. Past posts pick up the new display name.",
            "Reassign posts under options B and C. Count posts before and after and make sure the totals match.",
            "Delete the account if it is no longer needed, checking the new owner once more on the delete screen.",
            "Redirect the old author URL with a 301: to the editorial page for option B, otherwise to the article index. Do not send everything to an unrelated home page.",
            "Clear caches and look at the five public places again.",
            "Give the client a change log: which accounts changed, how many posts moved and where, and which URLs redirect.",
          ],
          after: [
            `A username cannot be changed once the account exists ([Learn WordPress](${SRC.learn})). To retire an administrator called \"admin\", create a new administrator, log in as that user, reassign the posts and then delete the old one. You cannot delete the account you are logged in with.`,
          ],
        },
        {
          heading: "If the site has WP-CLI",
          paragraphs: [
            `With many clients, checking by hand is slow. Where the server offers [WP-CLI](${SRC.cliUser}), the survey can be done from the command line. In this example, 5 is the leaver and 12 is the editorial user.`,
          ],
          code: cli("List users", "Count posts by user 5", "Application passwords and active sessions", "Log out everywhere and revoke application passwords", "Reassign posts to user 12, then delete (always pass --reassign)"),
          after: [
            "The last line cannot be undone. Never run it across several sites with the same numbers, because user IDs differ from site to site. Survey first, then delete one site at a time.",
          ],
        },
        {
          heading: "Make the structured data match",
          paragraphs: [
            `Google's guidance for article markup is to put only the name in the author name field, without job titles or words like \"posted by\"; to list several authors separately; and to use Person for people and Organization for organisations ([Google](${SRC.article})). A display name such as \"Jane Doe, CPA\" tends to flow straight into the markup, so keep credentials in the bio.`,
            `Where [Nurevo AEO](${WP_ORG}) (free) prints its own structured data, a post's author is a Person using the WordPress display name, and pages carry no author. On sites running Yoast SEO, Rank Math, All in One SEO or Slim SEO, the article and its author stay exactly as that plugin publishes them.`,
            "One limitation to know about: an editorial account from option B is also printed as a Person by default, and Nurevo has no setting for it. To publish it as an organisation, add code like this to a child theme or a small plugin. It is for sites where Nurevo prints its own markup; with the four SEO plugins above, use that plugin's settings.",
          ],
          code: php("Posts by the editorial user (here ID 12): make the author an organisation", "Example Ltd Editorial Team", 12),
        },
        {
          heading: "Turn it into a maintenance item",
          paragraphs: [
            "The first clean-up is a one-off job and the follow-up belongs in the maintenance plan. We give no market price. Estimate hours from the number of users, posts to move and URLs to redirect.",
          ],
          table: {
            head: ["When", "Work", "What the client gets"],
            rows: [
              ["First time", "User list, owner check, roles, byline decisions, reassignment, redirects", "Before and after lists, change log"],
              ["Someone leaves or moves", "Shut off access the same day; settle the byline later", "Time access ended, and decisions needed"],
              ["Every six months", "Number of administrators, unused accounts, last use of application passwords, public names", "A short note of what changed"],
              ["End of contract", "Delete the agency's accounts; move posts under agency names to the agreed byline", "List of deleted accounts"],
            ],
          },
          after: [
            "Put four things in the maintenance agreement: who tells the agency when someone leaves; who decides between keeping the name and using the editorial account; whose name goes on posts the agency publishes for the client; and when agency accounts are deleted at the end. Have the wording checked by a professional where needed.",
            "The third is easy to miss. If agency staff publish from their own accounts, every article on the client's site ends up credited to the agency.",
          ],
        },
        {
          heading: "Checklist after the work",
          list: [
            "No account is without a known owner.",
            "Only people who need it are administrators, with one account per person.",
            "The leaver's password, sessions and application passwords are all shut off.",
            "No byline shows \"admin\", an email address or a previous agency.",
            "The number of published posts is the same before and after.",
            "No post credits someone who did not write it.",
            "Old author URLs redirect where you intended.",
            "The author in the structured data matches the visible byline.",
            "The REST API and sitemap hold no leaver details you meant to remove.",
            "The client has the change log.",
          ],
        },
        {
          heading: "See whether AI answers change",
          paragraphs: [
            "Before you start, pick about three questions that name the client and the author, and record the answers and sources. For example: \"Who writes the Example Ltd blog?\" or \"Does Jane Doe work at Example Ltd?\" Repeat them on different days afterwards and look for answers that still present the leaver as current staff.",
            "There is no fixed time by which AI systems drop old information. If nothing changes, look for mentions outside the site, such as social profiles and guest posts. [How to measure AI visibility](/guide/measure-ai-visibility) explains how to keep the record.",
          ],
        },
      ],
      faqs: [
        { q: "Should I delete a former employee's WordPress account straight away?", a: "Shut off access straight away: change the password, log out all sessions, revoke application passwords and remove the role. Deletion can wait until the client has decided on the byline and the posts have been reassigned." },
        { q: "Does deleting a user delete their posts?", a: "It depends on what you choose. If you attribute the content to another user, the posts stay. If you choose to delete the content, they go. Take a backup and count the posts first." },
        { q: "Does an \"admin\" byline hurt AI search visibility?", a: "We found no primary source saying so. It does leave readers unable to tell who wrote the article. Google encourages accurate bylines where readers expect them, so use a real name or an editorial name backed by a page about the team." },
        { q: "Is it dangerous that usernames are visible?", a: "The WordPress project does not consider usernames or user IDs private. Passwords and roles protect the site. If the client is uneasy, use one account for publishing and a separate one for administration." },
        { q: "Should author pages be hidden?", a: "It depends on the site. With several writers and real bios, they are worth keeping. If there is one author and the page repeats the article index, you can keep it out of search results or redirect it to the editorial page." },
        { q: "Does changing the author change the modified date?", a: "Reassigning as part of deleting a user rewrites only the author field. Bulk edit in the post list may change the date, so test it on one post." },
        { q: "Whose name goes on articles the agency writes?", a: "Agree it with the client first. A clear arrangement is to name the client's staff member who checks and takes responsibility for the content, or the editorial team. Do not use the name of someone who neither wrote nor checked it." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how a client's site reads today, before you tidy it",
        body: "The free check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access. For author names themselves, use the five places listed in this guide.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: PARTNER },
      },
      footnote: "WordPress, Google, Yoast SEO, Rank Math, All in One SEO and Slim SEO are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
