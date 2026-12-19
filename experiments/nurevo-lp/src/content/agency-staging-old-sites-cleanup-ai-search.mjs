// Content page: for web agencies / WordPress care companies - how to find a
// client's test (staging) sites, old sites and leftover domains that are still
// public, and close them so that Google and AI search do not quote dummy text,
// old prices or the wrong URL. Inventory -> find -> decide per host (401 /
// 404-410 / 301) -> removal tool -> check, plus WordPress steps and what to put
// in a care plan.
// Different from: agency-new-site-build-ai-search (prevention on a new build,
// launch day), site-renewal-ai-search (URL moves during a renewal),
// agency-ai-crawler-blocking-audit (CDN/WAF blocking the production site),
// open PR #284 old-pages-discontinued-services (old pages INSIDE the live site),
// open PR #288 agency client domain/account ownership (who owns the domain).
//
// Written 2026-12-19 14時 (JST).
//
// Nurevo AEO facts (plugin source 0.9.2, experiments/webmcp-canary/
// wordpress-plugin/webmcp-canary/nurevo-webmcp.php):
// - webmcp_canary_allow_ai_crawlers_robots_txt(): no AI crawler group in
//   robots.txt when blog_public is off ("Discourage search engines").
// - webmcp_canary_schema_request_allowed(): no Nurevo structured data while
//   blog_public is off.
// - webmcp_canary_llms_txt_body(): /llms.txt depends only on the plugin's
//   enabled / serve_llms_txt switches, so it is served on a staging copy too.
//   The "URL" fact is the business URL setting or home_url('/')
//   (agency-new-site-build-ai-search header, same source).
// - webmcp_canary_status_report(): `wp nurevo status` / GET
//   /wp-json/nurevo/v1/status report outputs.llms_txt and
//   search_engines_allowed (readme FAQ, developers.md).
//
// Outside facts and where they were read (2026-12-19 unless noted):
// - Google, block-indexing (ja, updated 2026-12-04): noindex must not be
//   blocked by robots.txt; meta or X-Robots-Tag; noindex in robots.txt not
//   supported; recrawl can take months.
// - Google, robots-meta-tag (ja, updated 2026-12-08): X-Robots-Tag for
//   non-HTML (PDF, images); rules not seen if robots.txt blocks crawling.
// - Google Search Console help 9689846 (ja, no date): temporary removal about
//   6 months; does not stop crawling; prefix removal; subdomain not covered by
//   a directory request; permanent = 404/410, password, noindex (less safe);
//   don't use robots.txt; need an owned property; usually within about 1 day.
// - Google, remove-information (ja, updated 2026-12-04): within one day; all
//   URL variants; three permanent methods, hiding/updating content safest,
//   password stops Googlebot and other crawlers, noindex only hides results.
// - Google, control-what-you-share (ja, updated 2026-12-08): password
//   protection for private content; indexed content eventually drops out.
// - Google, website-testing (ja, updated 2026-11-10): remove test URLs as soon
//   as tests end (not about staging; used only for that point).
// - OpenAI crawlers overview (read 2026-12-04 for robots-txt-ai-crawlers):
//   ChatGPT-User is user-initiated, robots.txt rules may not apply.
// - make.wordpress.org/core 2019-09-02 (read 2026-11-20 for
//   agency-new-site-build-ai-search): since WordPress 5.3 "Discourage search
//   engines" outputs noindex,nofollow and no longer Disallow: /.
// - rocket-boys.co.jp (2026-06-11): hospital test site built by the web
//   agency public from about June 2025, found 2026-04-21, gone from search
//   2026-04-25; measures: delete, removal request, password + noindex, written
//   procedure.
// Top articles read 2026-12-19: (ja) rocket-boys (2026-06-11), Wix テストサイト
// を破棄 (2025-08-12), Wix 削除したサイト・旧URL (no date), CrowdWorks 相談
// (2019-04), WPBeginner ja (upd 2026-08-31), Adobe Experience League (upd
// 2026-12-12). (en) SEJ (2019-10-29), NerdPress (upd 2022-04-08), Search
// Engine Land / Patrick Stox (undated), Conductor (2024-10-24), NameSilo
// (2026-11-20), DevOpsCube (upd 2025-03-12), SER (2017-08-15), Staging Bot
// Block plugin page. None mention AI crawlers.
// Not stated on purpose: Bing's block duration (help page not readable),
// how long ChatGPT / Perplexity keep a page after it is closed (no official
// figure), how often staging sites leak (no reliable statistic), prices.

const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  gBlockJa: "https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=ja",
  gBlockEn: "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
  gRobotsMetaJa: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag?hl=ja",
  gRobotsMetaEn: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
  gRemovalsJa: "https://support.google.com/webmasters/answer/9689846?hl=ja",
  gRemovalsEn: "https://support.google.com/webmasters/answer/9689846?hl=en",
  gRemoveInfoJa: "https://developers.google.com/search/docs/crawling-indexing/remove-information?hl=ja",
  gRemoveInfoEn: "https://developers.google.com/search/docs/crawling-indexing/remove-information",
  gShareJa: "https://developers.google.com/search/docs/crawling-indexing/control-what-you-share?hl=ja",
  gShareEn: "https://developers.google.com/search/docs/crawling-indexing/control-what-you-share",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  wpCore53: "https://make.wordpress.org/core/2019/09/02/changes-to-prevent-search-engines-indexing-sites/",
  rocketBoys: "https://rocket-boys.co.jp/security-measures-lab/zenshukai-hospital-test-site-exposed/",
  conductor: "https://www.conductor.com/academy/protect-staging-environment",
  namesilo: "https://www.namesilo.com/questions/websites-and-ai/google-shows-the-staging-domain-for-a-page-we-already-launched-what-should-we-check-on-the-live-and-staging-sites",
};

const CHECK_JA = `# お客様の本番サイトに、テストサイトのホスト名が混ざっていないか
PROD="https://example.com"
STG="stg.example.com"   # テストサイトのホスト名（複数あれば1つずつ）
for P in / /llms.txt /robots.txt /wp-sitemap.xml; do
  printf '%-16s ' "$P"
  curl -s "$PROD$P" | grep -c "$STG"
done
# 0 以外なら、canonical・og:url・構造化データ・サイトマップ・llms.txt の
# どこかにテストサイトのURLが入っています。

# テストサイトの応答（ログインしていない状態で）
curl -sI "https://$STG/" | grep -iE '^(HTTP|x-robots-tag|www-authenticate|location):'
# 期待する結果：HTTP/... 401 と www-authenticate（閉じた）、
# または 404・410（消した）、301 と location（本番へ移した）。`;

const CHECK_EN = `# Does the client's live site mention a test (staging) host?
PROD="https://example.com"
STG="staging.example.com"   # test host name (repeat for each one)
for P in / /llms.txt /robots.txt /wp-sitemap.xml; do
  printf '%-16s ' "$P"
  curl -s "$PROD$P" | grep -c "$STG"
done
# Anything other than 0 means a staging URL is in the canonical, og:url,
# structured data, sitemap or llms.txt.

# How does the staging host answer a visitor who is not logged in?
curl -sI "https://$STG/" | grep -iE '^(HTTP|x-robots-tag|www-authenticate|location):'
# Expected: HTTP/... 401 with www-authenticate (closed),
# 404 or 410 (deleted), or 301 with location (moved to the live site).`;

const HTACCESS = `# テストサイトの .htaccess（Apache）：Basic認証で閉じる
AuthType Basic
AuthName "Staging"
AuthUserFile /home/xxxx/.htpasswd
Require valid-user

# 認証の手前で何かの理由で開いてしまったときの保険（HTMLもPDFも）
Header set X-Robots-Tag "noindex, nofollow"`;

const HTACCESS_EN = `# .htaccess on the staging host (Apache): close it with Basic auth
AuthType Basic
AuthName "Staging"
AuthUserFile /home/xxxx/.htpasswd
Require valid-user

# A safety net in case it is ever opened by mistake (HTML and PDF alike)
Header set X-Robots-Tag "noindex, nofollow"`;

const WPCLI = `# テストサイトで（WP-CLI）
wp option get blog_public        # 0 なら「インデックスしない」がオン
wp option get home               # テストサイトのURLになっているか
wp nurevo status                 # Nurevo AEO：outputs.llms_txt と search_engines_allowed

# 本番からテストへ複製した直後に、本番のURLが残っていないか
wp search-replace 'https://example.com' 'https://stg.example.com' --dry-run`;

const WPCLI_EN = `# On the staging copy (WP-CLI)
wp option get blog_public        # 0 means "Discourage search engines" is on
wp option get home               # should be the staging URL
wp nurevo status                 # Nurevo AEO: outputs.llms_txt and search_engines_allowed

# Right after cloning live -> staging, are live URLs left behind?
wp search-replace 'https://example.com' 'https://staging.example.com' --dry-run`;

export default {
  slug: "agency-staging-old-sites-cleanup-ai-search",
  targetQueries: [
    "テストサイト 検索に出る 消す 制作会社",
    "ステージング インデックス 削除 Basic認証",
    "旧サイト 残っている AI検索 古い情報",
    "staging site indexed remove agency",
    "old website still showing in ChatGPT answers",
    "close staging site from AI crawlers",
  ],
  related: ["agency-new-site-build-ai-search", "site-renewal-ai-search", "agency-ai-crawler-blocking-audit", "agency-aeo-monthly-service", "ai-visibility-drop-causes"],
  locales: {
    ja: {
      title: "公開されたままのテストサイト・旧サイトを閉じる手順（制作会社向け） | Nurevo",
      description: "お客様のテストサイトや旧サイトが公開されたままだと、GoogleやAI検索がダミーの文章や古い料金を答えることがあります。見つけ方、401・404・301の選び方、削除ツール、WordPressでの手順、保守契約に入れる点検。",
      h1: "公開されたままのテストサイト・旧サイトを見つけて閉じる：制作会社のための手順",
      lead: "お客様のテストサイト（ステージング）は、noindex や robots.txt ではなく、Basic認証などのパスワードで閉じるのが基本です。もう使わないテストサイトは消して 404・410 を返し、お客様がリンクされている旧サイトや旧ドメインは、本番の同じ内容のページへ 301 で転送します。すでに検索に出ているものは、Search Console の削除ツールで約6か月だけ隠し、その間に恒久的な対処を済ませます。この記事では、お客様ごとにホスト名の台帳を作るところから、確かめ方、毎月の点検までをまとめます。",
      intro: [
        "作成日：2026年12月19日（JST）。対象は、お客様のサイトを作る・保守する制作会社、WordPressの保守会社、フリーランスの方です。新しく作るサイトで公開前に防ぐ手順は[新規サイト制作のAI検索対策](/guide/agency-new-site-build-ai-search)、リニューアルでURLが変わるときは[サイトリニューアルのAI検索対策](/guide/site-renewal-ai-search)にまとめています。この記事は、すでに抱えているお客様のサイトの「後片付け」に絞ります。",
        "AIの回答は日や聞き方によって変わり、閉じたページがAIの回答からいつ消えるかを各社は公表していません。この記事の手順は、古い情報が読まれ続ける原因を取り除くためのもので、回答の内容を保証するものではありません。",
      ],
      sections: [
        {
          heading: "よく読まれている記事と、足りないこと",
          paragraphs: [
            "「テストサイト 検索 消す」「ステージング インデックス」「staging site indexed」などで上位に出る日本語6本・英語8本を、2026年12月19日に読みました。日本語では、ロケットボーイズの事故の解説（2026年6月11日）、Wixのヘルプ2本、CrowdWorksの相談（2019年）、WPBeginner日本語版（2026年8月31日更新）、AdobeのAEMのヘルプ（12月12日更新）。英語では、Search Engine Journal（2019年）、NerdPress（2022年更新）、Search Engine Land（Patrick Stox）、Conductor（2024年10月24日）、NameSilo（2026年11月20日）、DevOpsCube（2025年3月更新）、Search Engine Roundtable（2017年）、WordPressのプラグインのページです。",
            "「robots.txt より認証で閉じる」「すでに出ているなら削除ツール」という点は、古い記事でもほぼ一致していました。一方で、次の点はどの記事にもありませんでした。",
          ],
          table: {
            head: ["足りない点", "この記事で書いていること"],
            rows: [
              ["AIのクローラー（ChatGPT・Perplexityなど）に一言も触れていない", "AIのクローラーにとっての違いと、robots.txt が当てにならないボットがあること"],
              ["テストサイトだけを扱い、旧サイト・旧ドメイン・キャンペーンのドメイン・制作会社のデモ環境を扱わない", "ホスト名の台帳と、種類ごとの閉じ方（401・404/410・301）の表"],
              ["本番側にテストサイトのURLが混ざる（canonical・構造化データ・llms.txt）点を確かめる方法がない", "curl で本番を調べるコマンドと、WordPressで混ざる場所"],
              ["2017〜2019年の情報のまま（削除ツールの期間が今のヘルプと違う記事もある）", "2026年12月に読んだGoogleのヘルプの内容と確認日"],
              ["一度片付けて終わり。お客様が増えるたびに同じことが起きる", "保守契約に入れる毎月の点検と、お客様への報告の項目"],
            ],
            caption: "「テストサイトの◯%が検索に出ている」といった信頼できる統計は見つからなかったので、数字は書いていません。",
          },
        },
        {
          heading: "なぜAI検索で問題になるのか",
          paragraphs: [
            "テストサイトは本番の複製なので、中身は本番とほぼ同じです。違うのは、作りかけの料金、ダミーの文章、終わったキャンペーン、まだ発表していないサービスが混ざっていることです。旧サイトには、何年も前の営業時間や担当者の名前が残っています。検索やAIのクローラーから見ると、これらは「お客様の名前で書かれた、もう1つの公式らしいページ」です。",
            "実際の事故として、制作会社が作った病院のテストサイトが2025年6月ごろから公開状態になり、2026年4月21日に見つかって、4月25日に検索から消えたことを確かめた例が報告されています。対応は、テスト用ページの削除、Googleへの削除の依頼、パスワードと noindex の設定、運用手順を文書にすることでした（[ロケットボーイズ](" + SRC.rocketBoys + ")、2026年6月11日）。",
          ],
          list: [
            "AIの回答に、テストサイトの料金やダミーの文章がそのまま出る。",
            "AIが、本番ではなくテストサイトや旧ドメインのURLを出典として示す（本番の canonical や構造化データがテストサイトを指していると起きやすい。[NameSilo](" + SRC.namesilo + ")）。",
            "同じ内容のページが2つあるので、どちらが本物かの判断がぶれる。",
            "発表前のサービスや、お客様の社内向けの情報が外に出る。",
          ],
        },
        {
          heading: "手順1：お客様ごとのホスト名の台帳を作る",
          paragraphs: [
            "最初にやるのは、閉じる作業ではなく、お客様1社ごとに「外から見えている可能性のある場所」を書き出すことです。担当者の記憶に頼ると、辞めた人が作ったテストサイトや、昔のキャンペーンのドメインが抜けます。",
          ],
          table: {
            head: ["種類", "例", "どこで見つけるか"],
            rows: [
              ["テストサイト（サブドメイン）", "stg.example.com、dev.example.com、test.example.com", "お客様のドメインのDNSの設定、サーバーの管理画面のサブドメインの一覧"],
              ["テストサイト（制作会社のサーバー）", "client-a.制作会社のドメイン、サーバー会社の初期ドメイン", "自社のサーバーの一覧、過去の見積もり・納品メール"],
              ["テストサイト（サブディレクトリ）", "example.com/new/、example.com/test/", "本番のサーバーのファイルの一覧"],
              ["旧サイト・旧ドメイン", "リニューアル前のドメイン、社名変更前のドメイン", "お客様への聞き取り、ドメインの契約の一覧"],
              ["キャンペーン・採用などの別ドメイン", "終わったキャンペーンや採用の特設サイト", "お客様への聞き取り、過去の制作物の一覧"],
              ["WordPressの複製・バックアップの公開場所", "ホスティングのステージング機能、移転の作業用URL", "ホスティングの管理画面、WordPressのステージング・移行プラグインの設定"],
            ],
            caption: "Search Console は、DNSで確認するドメインプロパティにすると、サブドメインもまとめて1つのプロパティで見られます。お客様のアカウントの権限は、お客様の名義で受け取ってください。",
          },
          after: [
            "見つける手がかりとしては、Googleで「site:example.com -www」や「site:stg.example.com」と検索する、Search Console のドメインプロパティの検索パフォーマンスやページのレポートで、本番以外のホスト名のURLがないかを見る、お客様の社名と特徴的な言葉（料金表の一文など）で検索して本番以外のURLが出ないかを見る、の3つが手軽です。ChatGPTやPerplexityで「お客様の名前 料金」などと聞き、出典に本番以外のURLが出ていないかも確かめます。",
          ],
        },
        {
          heading: "手順2：閉じ方を選ぶ（401・404/410・301）",
          paragraphs: [
            "閉じ方は、そのホストを今後も使うかと、外からリンクされているかで決めます。どの方法が何に効くかは次のとおりです。",
          ],
          table: {
            head: ["方法", "Googleの検索結果", "AIのクローラー", "人", "向いている場面"],
            rows: [
              ["Basic認証・IP制限（401・403）", "載らない。載っているものはいずれ外れる（[Google](" + SRC.gShareJa + ")）", "読めない", "パスワードを知る人だけ", "今後も使うテストサイト"],
              ["削除して 404・410", "恒久的な削除の方法の1つ（[Google](" + SRC.gRemovalsJa + ")）", "読めない", "見られない", "もう使わないテストサイト、旧サイトでリンクのないもの"],
              ["本番へ 301 で転送", "本番のURLに置き換わっていく", "本番を読む", "本番に着く", "旧サイト・旧ドメイン・終わった特設サイト"],
              ["noindex（meta・X-Robots-Tag）", "載らない（クロールできることが条件。[Google](" + SRC.gBlockJa + ")）", "従うかはクローラーによる", "見られる", "認証をかけられない場合の補助"],
              ["robots.txt の Disallow", "外されない。リンクがあれば載ることがある", "守るかはクローラー次第", "見られる", "閉じる方法としては使わない"],
              ["WordPressの「検索エンジンがインデックスしないようにする」", "noindex と同じ扱い", "従うかはクローラーによる", "見られる", "認証の補助"],
            ],
            caption: "Googleは、削除の目的で robots.txt を使わないように、また noindex は他の方法に比べて安全性が低いと書いています（Googleの非表示ツールのヘルプ）。",
          },
          after: [
            "AIのクローラーにとって大事なのは、robots.txt や noindex が「お願い」だという点です。OpenAIは、ChatGPT-User（利用者の操作でページを取りに来るもの）には robots.txt のルールが当てはまらない場合があると説明しています（[OpenAI：クローラー](" + SRC.openaiBots + ")、2026年12月4日に確認）。誰かがテストサイトのURLをChatGPTに貼れば、読まれる可能性があるということです。人にもボットにも見せたくないページは、認証で閉じるか、消すしかありません。",
            "noindex と robots.txt の Disallow を同時に使うと、クローラーが noindex を読めなくなり、かえって外れません（[Google](" + SRC.gBlockJa + ")）。Basic認証をかけた場合も、Googleの「パスワードで保護する」に当たるので、robots.txt で止める必要はありません。",
          ],
        },
        {
          heading: "手順3：すでに出ているものを検索から外す",
          paragraphs: [
            "テストサイトや旧サイトがすでに検索に出ているときは、次の順で進めます。",
          ],
          list: [
            "そのホストを Search Console で確認する（ドメインプロパティならサブドメインも含まれる）。削除ツールは、自分が所有するプロパティのURLにしか使えません（[Google](" + SRC.gRemovalsJa + ")）。",
            "削除ツールで「このプレフィックスで始まるURLをすべて非表示」を選び、ホストの先頭（https://stg.example.com/ など）を指定する。通常は1日ほどで検索結果から隠れます。ディレクトリの指定はサブドメインには及ばないので、サブドメインごとに出します。",
            "隠れている期間は約6か月で、その間にクロールは止まりません（[Google](" + SRC.gRemovalsJa + ")）。期限までに、手順2の恒久的な方法（認証・404/410・301）を済ませる。",
            "同じページの別のURL（http と https、www の有無、末尾のスラッシュなど）もまとめて閉じる（[Google](" + SRC.gRemoveInfoJa + ")）。",
            "Bing Webmaster Tools にも、確認したサイトのURLを検索結果から止める機能があります。お客様のサイトを登録している場合は同じように出しておきます（期間などはBingのヘルプで確かめてください）。",
            "1〜2週間後に「site:stg.example.com」で検索し、出なくなったことと、ログで認証や404を返していることを確かめる。",
          ],
          after: [
            "削除ツールを使ってから、noindex を読ませようとして認証を外すのは逆効果です。認証をかけたままでも、パスワードで保護されたページは検索結果からいずれ外れます（[Google](" + SRC.gShareJa + ")）。一方、ChatGPTやPerplexityには、Googleの削除ツールに当たる仕組みは公開されていません。閉じたあとは、AIの回答にテストサイトのURLや古い料金が出ていないかを、毎月の点検で見ていきます。",
          ],
        },
        {
          heading: "手順4：本番にテストサイトのURLが混ざっていないか確かめる",
          paragraphs: [
            "テストサイトから本番へ移したときに、canonical、og:url、構造化データの url、サイトマップ、llms.txt にテストサイトのURLが残ることがあります。本番がテストサイトを指していると、閉じたはずのテストサイトのURLが、出典として扱われ続けるおそれがあります。次のコマンドで、本番の主なファイルにテストサイトのホスト名が出てこないかを数えます。",
          ],
          code: CHECK_JA,
          after: [
            "WordPressでは、記事の本文に貼った画像やリンク、テーマのカスタマイザー、ウィジェット、SEOプラグインの設定にテストサイトのURLが残りやすいので、出てきた場合は WP-CLI の search-replace（必ず --dry-run で先に確かめる）で直します。",
          ],
        },
        {
          heading: "WordPressでの手順",
          paragraphs: [
            "WordPressの「設定」→「表示設定」の「検索エンジンがサイトをインデックスしないようにする」は、WordPress 5.3 以降、ページに noindex, nofollow の meta を出し、robots.txt に Disallow は書かなくなりました（[WordPress.org](" + SRC.wpCore53 + ")）。テストサイトでオンにしておくのは良いことですが、これだけでは人もAIのボットもページを読めます。必ずサーバー側の認証と組み合わせます。",
          ],
          code: HTACCESS,
          list: [
            "テストサイトを作るたびに、サーバーの管理画面かこの .htaccess で Basic認証をかける。サーバー会社のステージング機能なら、その機能のアクセス制限の設定を確かめる。",
            "X-Robots-Tag の noindex は、HTML以外のPDFや画像にも効きます（[Google](" + SRC.gRobotsMetaJa + ")）。認証が外れたときの保険として入れておく。",
            "本番からテストサイトへ複製したら、すぐに「表示設定」と home・siteurl を確かめる（下の WP-CLI）。複製の作業中だけ本番の設定のまま公開されている時間を作らない。",
            "[Nurevo AEO（無料のプラグイン）](" + WP_ORG + ")を入れている場合：「インデックスしない」がオンのあいだは、robots.txt にAIのクローラーのグループを足さず、Nurevo の構造化データも出しません。ただし /llms.txt はプラグインの「llms.txt を出す」の設定だけで決まるので、テストサイトでも出ます。テストサイトでは llms.txt をオフにするか、認証で閉じてください。llms.txt の URL の行は、事業者情報のURLが空ならそのサイトの home の URL になります。",
            "`wp nurevo status` か、管理者だけが読める /wp-json/nurevo/v1/status で、出力の状態（llms.txt を出しているか、検索エンジンを許可しているか）を確かめられます。テストサイトを何件も抱える場合に便利です。",
            "もう使わないテストサイトは、データベースとファイルを削除し、DNSのサブドメインの設定も外す。残す場合は台帳に「誰が・いつまで使うか」を書く。",
          ],
        },
        {
          heading: "WP-CLIでの確認",
          paragraphs: [
            "テストサイトの状態は、管理画面を開かなくても次のコマンドで確かめられます。",
          ],
          code: WPCLI,
        },
        {
          heading: "旧サイト・旧ドメインの扱い",
          paragraphs: [
            "旧サイトは、テストサイトと違って、外からリンクされていたり、お客様の名刺やチラシに載っていたりします。消して 404 にすると、そのリンクから来た人もクローラーも行き先を失います。旧サイトのページごとに、本番の同じ内容のページへ 301 で転送するのが基本です。対応するページがないものだけ 404・410 にします。",
            "旧ドメインの契約を切ると、そのドメインを第三者が取得し、お客様の名前で別の内容を載せることもありえます。転送のために旧ドメインを何年持つか、費用を誰が負担するかを、お客様と決めて台帳に書いておきます。リニューアルのときの転送表の作り方は[サイトリニューアルのAI検索対策](/guide/site-renewal-ai-search)を見てください。",
          ],
        },
        {
          heading: "保守契約に入れる毎月の点検",
          paragraphs: [
            "テストサイトは、お客様の新しい依頼のたびに増えます。1回片付けて終わりにせず、毎月の保守に次の点検を入れておくと、事故の前に見つけられます。[AI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)と組み合わせて報告できます。",
          ],
          table: {
            head: ["点検の項目", "見るところ", "報告に書くこと"],
            rows: [
              ["台帳にないホストが増えていないか", "DNSの設定、サーバーのサブドメイン、Search Console のホスト名", "新しく見つけたホストと、閉じたかどうか"],
              ["テストサイトが閉じているか", "ログインしない状態での応答（401・404・301）", "ホストごとの応答コード"],
              ["検索に出ていないか", "site: 検索、Search Console", "出ていたURLと、削除ツールを出した日（約6か月の期限）"],
              ["本番にテストサイトのURLが混ざっていないか", "手順4のコマンド", "見つけた場所と直したこと"],
              ["AIの回答に本番以外のURLや古い料金が出ていないか", "ChatGPT・Perplexityで決まった質問を聞く", "出典のURLと、答えの中の古い情報"],
            ],
          },
          after: [
            "制作会社としてAI検索の点検を月額にまとめる場合は、[パートナー制度](" + PARTNER + ")も参考にしてください。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "お客様ごとに、テストサイト・旧サイト・別ドメインのホスト名の台帳がある。",
            "使っているテストサイトは、すべて Basic認証かIP制限で閉じている。",
            "使わないテストサイトは消して 404・410 を返し、DNSの設定も外した。",
            "旧サイト・旧ドメインは、本番の同じ内容のページへ 301 で転送している。",
            "閉じる目的で robots.txt の Disallow だけに頼っていない。",
            "検索に出ていたものは削除ツールで隠し、約6か月の期限を台帳に書いた。",
            "本番の canonical・構造化データ・サイトマップ・llms.txt にテストサイトのURLがない。",
            "テストサイトの WordPress は「インデックスしない」がオンで、Nurevo AEO の llms.txt はオフか認証の内側。",
            "ChatGPT・Perplexityで聞いたとき、出典に本番以外のURLが出ていない。",
            "毎月の保守の報告に、この点検の結果を入れている。",
          ],
        },
      ],
      faqs: [
        { q: "テストサイトは robots.txt で Disallow にしておけば大丈夫ですか？", a: "いいえ。robots.txt はクローラーへのお願いで、守るかどうかはクローラー次第です。Googleも、リンクがあればブロックしたページが検索に出ることがあり、削除の目的で robots.txt を使わないよう書いています。Basic認証などで閉じてください。" },
        { q: "WordPressの「検索エンジンがインデックスしないようにする」だけでは足りませんか？", a: "足りません。この設定は noindex の meta を出すだけで、人もAIのボットもページを読めます。利用者の操作で取りに来るボットには、robots.txt や noindex が当てはまらない場合もあります。サーバー側の認証と組み合わせてください。" },
        { q: "削除ツールを使えば、ずっと検索から消えますか？", a: "いいえ。削除ツールで隠れるのは約6か月です。その間に、認証で閉じる、404・410を返す、本番へ転送する、のどれかを済ませないと、また出てくることがあります。" },
        { q: "ChatGPTやPerplexityにも削除の依頼を出せますか？", a: "Googleの削除ツールに当たる、ページを指定して回答から外す仕組みは公開されていません。テストサイトを閉じ、本番の情報を正しくしたうえで、AIの回答を毎月確かめていくのが現実的です。" },
        { q: "旧サイトは消してしまっていいですか？", a: "外からリンクされていたり、名刺やチラシにURLが載っていたりするなら、消すより本番の同じ内容のページへ 301 で転送してください。対応するページがないものだけ 404・410 にします。" },
        { q: "制作会社の自社サーバーにあるデモ環境も対象ですか？", a: "はい。お客様のドメインでなくても、お客様の名前と料金が載ったページは、検索やAIからはお客様の情報として読まれえます。台帳に入れ、同じように閉じてください。" },
        { q: "閉じれば、AIの回答から古い情報はすぐ消えますか？", a: "すぐとは限りません。AIの各社は、閉じたページが回答に使われなくなるまでの期間を公表していません。閉じることは、古い情報が読まれ続ける原因を取り除く作業で、回答の内容を保証するものではありません。" },
      ],
      relatedHeading: "あわせて読みたい",
      cta: {
        heading: "お客様の本番サイトがAIにどう読まれているか確かめる",
        body: "無料の診断は登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの扱いの状態がわかります。テストサイトを閉じたあとの本番の確認に使ってください。",
        label: "AIの読みやすさを無料で確かめる",
        href: "/check",
        secondary: { label: "パートナー制度を見る", href: PARTNER },
      },
      footnote: "ChatGPT・ChatGPT-UserはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLC、BingはMicrosoft Corporationの商標です。WordPressは WordPress Foundation の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "How agencies find and close forgotten staging and old sites | Nurevo",
      description: "Public staging copies and old sites can make Google and AI search quote dummy text, old prices or wrong URLs. Find them, pick 401, 404 or 301, and check monthly.",
      h1: "Forgotten staging and old sites: how agencies find them and close them for search and AI",
      lead: "Close a client's staging site with a password (HTTP Basic auth or an IP allowlist), not with noindex or robots.txt. Delete staging copies nobody uses so they return 404 or 410, and send old sites and old domains that still have links to the matching live page with a 301. Anything already in search can be hidden with Search Console's Removals tool for about six months while the permanent fix is done. This guide starts with a list of every host name per client and ends with a monthly check you can put in a care plan.",
      intro: [
        "Written 19 December 2026 (JST). It is for web agencies, WordPress care companies and freelancers who build or maintain client sites. Preventing leaks on a new build is covered in [AI search for new client builds](/guide/agency-new-site-build-ai-search), and URL changes during a redesign in [AI search during a site renewal](/guide/site-renewal-ai-search). This guide is about cleaning up the sites you already look after.",
        "AI answers change by day and wording, and no AI company publishes how long a closed page keeps appearing in answers. These steps remove the reason old information keeps being read; they do not guarantee what any answer will say.",
      ],
      sections: [
        {
          heading: "What the top articles cover, and what they miss",
          paragraphs: [
            "On 19 December 2026 we read six Japanese and eight English articles that rank for queries such as \"staging site indexed\" and \"remove test site from Google\": in English, Search Engine Journal (2019), NerdPress (updated 2022), Search Engine Land (Patrick Stox), Conductor (24 October 2024), NameSilo (20 November 2026), DevOpsCube (updated March 2025), Search Engine Roundtable (2017) and a WordPress plugin page; in Japanese, an incident write-up by Rocket Boys (11 June 2026), two Wix help pages, a 2019 CrowdWorks thread, WPBeginner's Japanese edition (updated 31 August 2026) and an Adobe AEM help page (updated 12 December 2026).",
            "They agree that authentication beats robots.txt and that the Removals tool helps once a page is indexed. None of them covers the following.",
          ],
          table: {
            head: ["Gap", "What this guide adds"],
            rows: [
              ["No mention of AI crawlers (ChatGPT, Perplexity and others)", "What changes for AI crawlers, and which bots may ignore robots.txt"],
              ["Staging only; no old sites, old domains, campaign domains or agency demo servers", "A host inventory and a table of how to close each type (401, 404/410, 301)"],
              ["No way to check whether the live site points at staging (canonical, structured data, llms.txt)", "curl commands against the live site, and where WordPress leaves staging URLs"],
              ["Written in 2017-2019; some give a Removals duration that no longer matches Google's help", "What Google's help pages said when read in December 2026"],
              ["A one-off cleanup; it happens again with every new client", "A monthly check for care plans and what to report"],
            ],
            caption: "We found no reliable statistic on how many staging sites are indexed, so this guide gives none.",
          },
        },
        {
          heading: "Why this matters for AI search",
          paragraphs: [
            "A staging site is a copy of the live site, so it looks just as official. The difference is what else is on it: draft prices, placeholder copy, finished campaigns, services not yet announced. Old sites keep opening hours and staff names from years ago. To a search or AI crawler, each one is another page that speaks in the client's name.",
            "A Japanese example: a hospital's test site built by its web agency was public from around June 2025, found on 21 April 2026 and confirmed gone from search on 25 April. The fix was deleting the test pages, asking Google to remove them, adding a password and noindex, and writing the procedure down ([Rocket Boys](" + SRC.rocketBoys + "), 11 June 2026, in Japanese).",
          ],
          list: [
            "AI answers repeat staging prices or placeholder text.",
            "AI cites a staging or old-domain URL instead of the live page, which is more likely when the live site's canonical or structured data points at staging ([NameSilo](" + SRC.namesilo + ")).",
            "Two pages with the same content blur which one is the real source.",
            "Unannounced services or internal information become public.",
          ],
        },
        {
          heading: "Step 1: list every host name for each client",
          paragraphs: [
            "Start with a list, not with closing things. For each client, write down every place that might be visible from outside. Memory is not enough: staging sites made by people who have left and old campaign domains are the ones that slip through.",
          ],
          table: {
            head: ["Type", "Examples", "Where to find it"],
            rows: [
              ["Staging on a subdomain", "staging.example.com, dev.example.com, test.example.com", "The client domain's DNS records; the host's list of subdomains"],
              ["Staging on the agency's server", "client-a.agency-domain, the host's default domain", "Your own server list; old quotes and handover emails"],
              ["Staging in a subfolder", "example.com/new/, example.com/test/", "The file list on the live server"],
              ["Old sites and old domains", "The domain before a redesign or a name change", "Ask the client; the domain contract list"],
              ["Campaign or recruiting domains", "Microsites for finished campaigns or hiring", "Ask the client; your list of past projects"],
              ["WordPress copies and migration URLs", "The host's staging feature; temporary URLs used while moving", "The hosting dashboard; staging or migration plugin settings"],
            ],
            caption: "A Search Console domain property (verified through DNS) covers all subdomains in one property. Have the client grant access in their own name.",
          },
          after: [
            "Three quick ways to find leaks: search Google for \"site:example.com -www\" or \"site:staging.example.com\"; look for non-live host names among the URLs in a Search Console domain property's performance and page indexing reports; and search for the client's name with a distinctive phrase from the live site (a line from the price list) to see whether any non-live URL appears. Then ask ChatGPT or Perplexity something like \"<client> prices\" and check the cited URLs.",
          ],
        },
        {
          heading: "Step 2: choose how to close each host (401, 404/410, 301)",
          paragraphs: [
            "The choice depends on whether the host is still used and whether anything links to it. Here is what each method does.",
          ],
          table: {
            head: ["Method", "Google results", "AI crawlers", "People", "Best for"],
            rows: [
              ["Basic auth or IP allowlist (401, 403)", "Not indexed; indexed pages drop out over time ([Google](" + SRC.gShareEn + "))", "Cannot read it", "Only people with the password", "Staging you still use"],
              ["Delete, return 404 or 410", "One of the permanent removal methods ([Google](" + SRC.gRemovalsEn + "))", "Cannot read it", "Cannot see it", "Staging nobody uses; old sites with no links"],
              ["301 to the live site", "Gradually replaced by the live URL", "Read the live page", "Arrive at the live page", "Old sites, old domains, finished microsites"],
              ["noindex (meta or X-Robots-Tag)", "Not shown, if the page can be crawled ([Google](" + SRC.gBlockEn + "))", "Depends on the crawler", "Can see it", "Backup when auth is not possible"],
              ["robots.txt Disallow", "Not removed; may appear if linked", "Up to the crawler", "Can see it", "Not a way to close a site"],
              ["WordPress \"Discourage search engines\"", "Same as noindex", "Depends on the crawler", "Can see it", "Backup to auth"],
            ],
            caption: "Google says not to use robots.txt to remove content and that noindex is less secure than the other methods (Google's Removals tool help).",
          },
          after: [
            "For AI crawlers the key point is that robots.txt and noindex are requests. OpenAI says robots.txt rules may not apply to ChatGPT-User, which fetches pages because a user asked ([OpenAI: crawlers](" + SRC.openaiBots + "), checked 4 December 2026). If someone pastes a staging URL into ChatGPT, it may be read. A page that neither people nor bots should see has to be behind authentication or gone.",
            "Using noindex and a robots.txt Disallow together stops crawlers from seeing the noindex, so the page stays indexed ([Google](" + SRC.gBlockEn + ")). Basic auth already counts as password protection in Google's terms, so there is no need to add a robots.txt block.",
          ],
        },
        {
          heading: "Step 3: remove what is already in search",
          paragraphs: [
            "If a staging or old site already shows in search, work in this order.",
          ],
          list: [
            "Verify the host in Search Console (a domain property includes subdomains). The Removals tool works only for URLs in a property you own ([Google](" + SRC.gRemovalsEn + ")).",
            "In Removals, choose to remove all URLs with the prefix and enter the start of the host, such as https://staging.example.com/. It usually takes about a day. A directory request does not reach subdomains, so file one per subdomain.",
            "The block lasts about six months and does not stop crawling ([Google](" + SRC.gRemovalsEn + ")). Finish a permanent fix from step 2 (auth, 404/410 or 301) before it runs out.",
            "Close every variant of the same page: http and https, with and without www, with and without a trailing slash ([Google](" + SRC.gRemoveInfoEn + ")).",
            "Bing Webmaster Tools also lets a verified site block URLs from Bing results. If the client's site is registered there, do the same (check Bing's help for the duration).",
            "After one or two weeks, search \"site:staging.example.com\" again and confirm in the logs that the host returns 401, 404 or 301.",
          ],
          after: [
            "Do not remove the password so Google can see a noindex: password-protected pages drop out of results on their own over time ([Google](" + SRC.gShareEn + ")). ChatGPT and Perplexity publish no equivalent of Google's Removals tool, so after closing a host, keep checking AI answers for staging URLs or old prices in the monthly check.",
          ],
        },
        {
          heading: "Step 4: make sure the live site does not point at staging",
          paragraphs: [
            "When a site moves from staging to live, staging URLs can stay behind in the canonical, og:url, the structured data url, the sitemap and llms.txt. If the live site points at staging, the closed staging URL may keep being treated as the source. These commands count how often the staging host appears in the live site's main files.",
          ],
          code: CHECK_EN,
          after: [
            "In WordPress, staging URLs tend to remain in images and links inside posts, the theme customizer, widgets and SEO plugin settings. Fix them with WP-CLI's search-replace, always running it with --dry-run first.",
          ],
        },
        {
          heading: "WordPress steps",
          paragraphs: [
            "Since WordPress 5.3, Settings > Reading > \"Discourage search engines from indexing this site\" outputs a noindex, nofollow meta tag and no longer writes Disallow to robots.txt ([WordPress.org](" + SRC.wpCore53 + ")). Turning it on for staging is good, but people and AI bots can still read every page. Always pair it with authentication on the server.",
          ],
          code: HTACCESS_EN,
          list: [
            "Every time you create a staging site, add Basic auth in the hosting panel or with this .htaccess. If you use the host's staging feature, check its access restriction setting.",
            "An X-Robots-Tag noindex header also works for PDFs and images ([Google](" + SRC.gRobotsMetaEn + ")). Keep it as a safety net in case authentication is ever removed.",
            "Right after cloning live to staging, check the Reading setting and home and siteurl (WP-CLI below). Do not leave a window where the copy is public with the live settings.",
            "With [Nurevo AEO (free plugin)](" + WP_ORG + ") installed: while \"Discourage search engines\" is on, Nurevo adds no AI crawler group to robots.txt and outputs none of its structured data. /llms.txt, however, depends only on the plugin's \"Serve llms.txt\" switch, so it is served on staging too. On staging, turn llms.txt off or keep it behind authentication. Its URL line uses the business URL setting, or the site's home URL when that field is empty.",
            "`wp nurevo status`, or the administrator-only /wp-json/nurevo/v1/status, shows the output state (whether llms.txt is served and whether search engines are allowed). It saves time when you manage many staging copies.",
            "For staging sites nobody uses, delete the database and files and remove the subdomain from DNS. If one stays, write in the inventory who uses it and until when.",
          ],
        },
        {
          heading: "Checking with WP-CLI",
          paragraphs: [
            "You can check a staging copy without opening the dashboard.",
          ],
          code: WPCLI_EN,
        },
        {
          heading: "Old sites and old domains",
          paragraphs: [
            "Unlike staging, an old site usually has links pointing to it and may be printed on business cards and flyers. Deleting it to a 404 strands both visitors and crawlers who follow those links. The usual approach is a page-by-page 301 to the live page with the same content, and 404 or 410 only for pages with no counterpart.",
            "If the old domain is allowed to lapse, someone else could register it and publish other content under the client's name. Agree with the client how many years to keep the old domain for redirects and who pays, and record it in the inventory. For building a redirect map, see [AI search during a site renewal](/guide/site-renewal-ai-search).",
          ],
        },
        {
          heading: "A monthly check for care plans",
          paragraphs: [
            "New staging sites appear with every new request from a client. Rather than cleaning up once, add these checks to the monthly care plan so leaks are found before they cause trouble. They fit into the report described in [turning AEO into a monthly service](/guide/agency-aeo-monthly-service).",
          ],
          table: {
            head: ["Check", "Where to look", "What to report"],
            rows: [
              ["New hosts not in the inventory", "DNS records, hosting subdomains, Search Console host names", "New hosts found and whether they were closed"],
              ["Staging is closed", "The response to a visitor who is not logged in (401, 404, 301)", "Status code per host"],
              ["Nothing shows in search", "site: searches, Search Console", "URLs found and the date a removal was filed (about six months)"],
              ["The live site does not point at staging", "The commands in step 4", "Where it was found and what was fixed"],
              ["AI answers cite no non-live URL and no old price", "A fixed set of questions in ChatGPT and Perplexity", "Cited URLs and any outdated details in the answers"],
            ],
          },
          after: [
            "If you package AI search checks as a monthly service for clients, see the [partner program](" + PARTNER + ").",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Each client has an inventory of staging, old and extra host names.",
            "Every staging site in use is behind Basic auth or an IP allowlist.",
            "Unused staging sites are deleted, return 404 or 410, and are removed from DNS.",
            "Old sites and old domains 301 to the matching live pages.",
            "No host relies on a robots.txt Disallow alone to stay closed.",
            "Anything that was in search has a removal filed, with the six-month date in the inventory.",
            "The live site's canonical, structured data, sitemap and llms.txt contain no staging URL.",
            "Staging WordPress has \"Discourage search engines\" on, and Nurevo AEO's llms.txt is off or behind auth.",
            "ChatGPT and Perplexity cite no non-live URL for the client's key questions.",
            "The monthly care report includes the results of this check.",
          ],
        },
      ],
      faqs: [
        { q: "Is a robots.txt Disallow enough for a staging site?", a: "No. robots.txt is a request that crawlers may or may not follow. Google says a blocked page can still appear in results if it is linked, and advises against using robots.txt for removal. Close the site with Basic auth or similar." },
        { q: "Is WordPress's \"Discourage search engines\" setting enough?", a: "No. It only adds a noindex meta tag; people and AI bots can still read the pages, and bots that fetch pages on a user's request may not follow robots.txt or noindex. Pair it with authentication on the server." },
        { q: "Does the Removals tool remove pages for good?", a: "No. It hides them for about six months. Unless you close the host with auth, return 404 or 410, or redirect it to the live site in that time, the pages can come back." },
        { q: "Can we ask ChatGPT or Perplexity to remove a page?", a: "Neither publishes a tool like Google's Removals for taking specific pages out of answers. The practical route is to close the staging site, keep the live facts correct and check AI answers each month." },
        { q: "Can we just delete the old site?", a: "If it has links pointing to it or its URL is printed on cards and flyers, redirect each page with a 301 to the matching live page instead. Use 404 or 410 only for pages with no counterpart." },
        { q: "Do demo sites on the agency's own server count?", a: "Yes. Even on your domain, a page with the client's name and prices can be read by search and AI as information about the client. Add it to the inventory and close it the same way." },
        { q: "Once closed, does old information disappear from AI answers right away?", a: "Not necessarily. AI companies do not publish how long a closed page keeps being used in answers. Closing the host removes the cause; it does not guarantee what the answers will say." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your client's live site",
        body: "The free check needs no sign-up: enter a URL to see the state of its structured data, llms.txt and AI crawler access. Use it on the live site after closing staging copies.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT and ChatGPT-User are trademarks of OpenAI; Perplexity of Perplexity AI; Google of Google LLC; Bing of Microsoft Corporation. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
