// Content page: how to get an update on your site (a price change, new hours,
// a corrected fact) picked up by search engines and AI search sooner:
// sitemap <lastmod>, IndexNow, Search Console / Bing Webmaster Tools, and what
// is and is not possible for ChatGPT and Perplexity. WordPress core sitemap
// facts, a step-by-step for "we changed a fact", checks with curl and logs,
// and what not to do. Distinct from agency-content-refresh-service (which
// articles to refresh and how to sell it) and bing-webmaster-ai-performance
// (reading the citation report): this page is about the delivery channel.
//
// Written 2026-12-08 17時 (JST).
//
// Outside facts and where they were read (2026-12-08):
// - Bing Webmaster Blog, 2025-07-31, "Keeping Content Discoverable with
//   Sitemaps in AI Powered Search" (Fabrice Canel, Krishna Madhavan): lastmod
//   "remains a key signal"; ISO 8601 date and time; set to the true last
//   modification of the content, not the sitemap generation time; XML
//   preferred; 50,000 URLs per file; submit via robots.txt or Bing Webmaster
//   Tools; fetched on submission, revisited typically at least once a day;
//   check status / Last read date in BWT; changefreq and priority ignored;
//   combine with IndexNow.
// - Bing Webmaster Blog, 2023-02, "The Importance of Setting the lastmod Tag
//   in Your Sitemap": 84% of sitemaps set lastmod, 79% of those correct, 18%
//   wrong, 3% only some URLs; commonest error identical dates; dates that are
//   always "now" may be disregarded; regenerate at least daily.
// - Google Search Central Blog, 2023-06-26, "Sitemaps ping endpoint is going
//   away": ping endpoint retired; lastmod used as a signal to schedule
//   recrawls of known URLs if it keeps matching reality; a change to the main
//   text, structured data or links is significant, sidebar/footer text is
//   not; changefreq and priority not used; submit sitemaps via robots.txt or
//   Search Console.
// - Google "Influence your byline dates" (read 2026-11-18 for
//   agency-content-refresh-service): visible labelled date, matching
//   datePublished / dateModified; no future dates.
// - indexnow.org documentation and FAQ: key 8-128 chars (a-z, A-Z, 0-9, -),
//   {key}.txt at the root, UTF-8; up to 10,000 URLs per POST; 200 / 202 (key
//   validation pending) / 400 / 403 / 422 / 429; URLs submitted to one engine
//   are shared with all participants; endpoints listed: api.indexnow.org,
//   Amazon, Bing, Naver, Seznam.cz, Yandex, Yep; Google not listed; submit
//   only when content changed. Yandex reference: 404/410 and redirects may be
//   submitted; avoid sending the same URL too often (10-minute intervals).
// - AIOSEO "speed up indexing" page (vendor): XML sitemap free, IndexNow on
//   paid plans; says IndexNow is not used by Google.
// - Ahrefs, 2025-07-28 (JA 2025-08-05), 17M cited URLs (Brand Radar): cited
//   URLs average 1064 days since first seen vs 1432 for organic results
//   (25.7% fresher); first-seen date is Ahrefs' crawler, not a true publish
//   date; correlation, not a citation uplift.
// - Seer Interactive, 2026-07-24: 4 anonymised brands, ChatGPT / Gemini /
//   Perplexity, March-June 2026, 7,683 dated pages: 75% of cited pages
//   updated within a year; Gemini 78%, ChatGPT 73%, Perplexity 65%.
// - WordPress core (wordpress-develop trunk, sitemaps/): wp-sitemap.xml;
//   posts and pages carry lastmod from post_modified_gmt; when the front page
//   shows latest posts, its lastmod is the newest modified time among them;
//   no lastmod for taxonomy and user sitemaps; 2,000 URLs per sitemap
//   (wp_sitemaps_max_urls); disabled (404) when blog_public is 0; the
//   Sitemap line is added to the virtual robots.txt.
// - OpenAI / Perplexity crawler pages (read 2026-12-04 for
//   robots-txt-ai-crawlers): OAI-SearchBot, PerplexityBot. No public way to
//   notify them of an update was found in what we read; "ChatGPT uses Bing's
//   index" is not stated here because no OpenAI page we read says it.
// Not read (fetch not permitted): Google's build-sitemap and
// ask-google-to-recrawl pages, Bing's IndexNow get-started page. No quota for
// URL Inspection requests and no crawl-time figures are given.
//
// Nurevo facts (plugin source 0.9.2 / readme): BlogPosting / WebPage with
// dateModified from get_the_modified_date() when Nurevo publishes the page's
// structured data; diagnosis item "Consistency and freshness"; llms.txt lists
// up to 30 published posts/pages ordered by last modified, cache dropped on
// save_post (otherwise kept up to a day); the plugin does not make sitemaps
// or send IndexNow. nurevo.jp itself submits its pages to IndexNow
// (api.indexnow.org) after each deploy.
const LOG_CHECK = `grep -E "OAI-SearchBot|PerplexityBot|bingbot|Googlebot" access.log | grep "/price/" | tail -20`;
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  bing2025: "https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search",
  bing2023: "https://blogs.bing.com/webmaster/february-2023/The-Importance-of-Setting-the-lastmod-Tag-in-Your-Sitemap",
  googlePing: "https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping",
  googlePingJa: "https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping?hl=ja",
  datesEn: "https://developers.google.com/search/docs/appearance/publication-dates",
  datesJa: "https://developers.google.com/search/docs/appearance/publication-dates?hl=ja",
  indexnowDoc: "https://www.indexnow.org/documentation",
  indexnowFaq: "https://www.indexnow.org/faq",
  yandexRef: "https://yandex.com/support/webmaster/indexnow/reference.html",
  aioseo: "https://aioseo.com/ja/speed-up-indexing/",
  ahrefsEn: "https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/",
  ahrefsJa: "https://ahrefs.com/ja/blog/do-ai-assistants-prefer-to-cite-fresh-content/",
  seer: "https://www.seerinteractive.com/insights/study-content-recencys-impact-on-ai-visibility-in-2026",
  wpPosts: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/sitemaps/providers/class-wp-sitemaps-posts.php",
  wpSitemaps: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/sitemaps/class-wp-sitemaps.php",
  wpMax: "https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/sitemaps.php",
  openai: "https://developers.openai.com/api/docs/bots",
  perplexity: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
};

export default {
  slug: "sitemap-lastmod-indexnow-ai-search",
  targetQueries: [
    "サイト 更新 AI検索 反映 方法",
    "lastmod IndexNow AI検索",
    "WordPress サイトマップ lastmod 更新日",
    "how to get updated content into AI search faster",
    "sitemap lastmod IndexNow AI search",
    "IndexNow WordPress ChatGPT Copilot",
  ],
  related: ["agency-content-refresh-service", "bing-webmaster-ai-performance", "search-console-ai-features", "robots-txt-ai-crawlers", "llms-txt"],
  locales: {
    ja: {
      title: "サイトの更新をAI検索に早く届ける：lastmod・IndexNow | Nurevo",
      description: "料金や営業時間を直したのに、AIが古い情報を答える。サイトマップのlastmod、IndexNow、Search Consoleで更新を知らせる方法と、ChatGPT・Perplexityで言えること、WordPressでの手順。",
      h1: "サイトの更新をAI検索に早く届ける方法：サイトマップのlastmod・IndexNow・WordPressでの手順",
      lead: "ページを直したことを検索エンジンに知らせる方法は、主に3つです。サイトマップの lastmod（最終更新日時）を正しく出すこと、IndexNowで変わったURLを送ること（Bingなど参加している検索エンジン向け。Googleは参加していません）、Search ConsoleのURL検査で再クロールを頼むことです。ChatGPTやPerplexityに「更新したので読み直して」と知らせる公開の仕組みは、今回読んだ公式文書には見当たりませんでした。どのAIに対しても土台になるのは、本文の事実を正しく直し、日付は実際に中身を変えたときだけ動かすことです。",
      intro: [
        "作成日：2026年12月8日（JST）。Bing・Google・IndexNowの仕様は、同日にそれぞれの公式ブログと文書で確かめました。WordPressのサイトマップの動きは、WordPress本体のソースコード（開発版）で確かめています。",
        "この記事は「更新を届ける通り道」に絞っています。どの記事を直すべきかの選び方は[既存記事を見直す月額サービスの作り方](/guide/agency-content-refresh-service)、BingのAIでの引用数の見方は[Bing Webmaster ToolsのAI Performanceの見方](/guide/bing-webmaster-ai-performance)にまとめています。",
        "先にお断りすると、どの方法も「すぐにAIの回答が変わる」ことを約束するものではありません。再クロールの時期や回答への反映は各社が決め、AIの回答は日々変わります。",
      ],
      sections: [
        {
          heading: "更新が届くまでの道筋：AIごとに、こちらから知らせる手段が違う",
          paragraphs: [
            "「AI検索」とひとまとめにされがちですが、ページを読みに来る仕組みと、サイト側から更新を知らせる手段は、サービスごとに違います。まず全体を表にします。",
          ],
          table: {
            head: ["回答の出どころ", "ページを読む仕組み", "サイト側から知らせる手段", "届いたかを確かめる場所"],
            rows: [
              ["GoogleのAIによる概要・AIモード", "Googlebot（Google検索の索引）", "サイトマップの lastmod、Search ConsoleのURL検査（インデックス登録をリクエスト）。サイトマップの ping は終了", "Search Console（サイトマップ、URL検査、生成AIのレポート）"],
              ["Microsoft Copilot・BingのAIによる要約", "Bingbot（Bingの索引）", "サイトマップの lastmod、IndexNow", "Bing Webmaster Tools（サイトマップの最終読み込み日、AI Performance）"],
              ["IndexNowに参加する他の検索（Yandex、Naver、Seznam.cz、Yep、Amazon）", "各社のクローラー", "IndexNow（1か所に送れば参加各社に共有）", "各社のウェブマスターツール"],
              ["ChatGPTの検索", "OAI-SearchBot など", "公開された通知の仕組みは見当たらず。robots.txt で止めていないこと、ページが読める状態であることが前提", "アクセスログ（OAI-SearchBot の来訪）、アクセス解析の参照元"],
              ["Perplexity", "PerplexityBot など", "同上", "アクセスログ（PerplexityBot の来訪）、アクセス解析の参照元"],
            ],
            caption: "Bing Webmaster Blog（2025-07-31）、Google 検索セントラル ブログ（2023-06-26）、indexnow.org、OpenAI・Perplexityのクローラーの説明をもとに作成。",
          },
          after: [
            `「ChatGPTはBingの索引を使っているので、IndexNowを送ればChatGPTにも早く届く」と書く記事は多くあります。ただ、今回読んだOpenAIの公式文書（[OpenAIのクローラーの説明](${SRC.openai})）にはそうした記述がなく、この記事ではそれを前提にしません。ChatGPTやPerplexityに対してサイト側ができるのは、自社のクローラー（[Perplexityのクローラーの説明](${SRC.perplexity})）を止めず、読みに来たときに正しい事実が書いてある状態にしておくことです。止めていないかの確かめ方は[robots.txtとAIクローラー](/guide/robots-txt-ai-crawlers)にまとめています。`,
          ],
        },
        {
          heading: "データが示すこと：AIは「新しいページ」を引用しやすいのか",
          paragraphs: [
            `Ahrefsは2025年、AIアシスタントが引用した約1,700万のURLを調べ、引用されたページはGoogleの通常の検索結果のページより平均で25.7%新しい（初めて見つかってからの日数が、1,064日と1,432日）と報告しました（[Ahrefs](${SRC.ahrefsJa})）。ただし「公開日」はAhrefsのクローラーが初めてそのページを見つけた日で、本当の公開日ではありません。また、これは「引用されたページの古さ」の比較で、「更新すると引用が25.7%増える」という意味ではありません。`,
            `Seer Interactiveは2026年3〜6月、匿名の4ブランドについて、ChatGPT・Gemini・Perplexityで3回以上引用されたページのうち日付がわかる7,683ページを調べ、75%が1年以内に更新されていたと報告しています。1年以内に更新されていた割合は、Geminiで78%、ChatGPTで73%、Perplexityで65%でした（[Seer Interactive](${SRC.seer})）。4ブランドだけの調査で、日付がわかるページだけを数えている点には注意が要ります。`,
            "どちらも「新しく更新されたページが多く引用されている」という相関を示すもので、日付を新しくすれば引用されるという因果は示していません。中身の古いページの日付だけを新しくしても、質問に答える力は変わりません。大切なのは、事実が変わったときに本文を直し、その更新を検索エンジンが早く拾える状態にしておくことです。",
          ],
        },
        {
          heading: "lastmod の正しい付け方：GoogleとBingが言っていること",
          paragraphs: [
            `Googleは2023年6月、サイトマップの ping（送信用のURL）の受け付けを終えると発表し、あわせて lastmod の扱いを説明しました。lastmod は、すでに知っているURLの再クロールの予定を立てる手がかりとして使い、値が実際と合い続けている場合に信頼するという趣旨です。本文・構造化データ・リンクの変更は「意味のある変更」、サイドバーやフッターの小さな文言の変更はそうではない、という例も挙げています。changefreq と priority は使っていません（[Google 検索セントラル ブログ](${SRC.googlePingJa})）。`,
            `Bingは2025年7月、AIを使った検索でもサイトマップの lastmod は「重要な手がかり」だとし、日付と時刻を含むISO 8601の形式で、ページの中身が実際に変わった時刻を入れるよう求めました。サイトマップを作った時刻を入れないこと、1ファイル5万URLまで、robots.txt か Bing Webmaster Tools で送ること、送られたサイトマップはすぐ取得し、その後はふつう少なくとも1日1回読み直すこと、changefreq と priority は使わないことも書かれています（[Bing Webmaster Blog 2025](${SRC.bing2025})）。`,
            `Bingの2023年の記事によると、調べたサイトマップの84%が lastmod を付けていましたが、正しかったのはそのうち79%で、18%は誤っていました。多かった誤りは、全URLに同じ日付が入っているものです。いつも「今日の日付」になっている lastmod は疑わしいとして無視されることがある、とも書いています（[Bing Webmaster Blog 2023](${SRC.bing2023})）。`,
          ],
          table: {
            head: ["状態", "例", "評価"],
            rows: [
              ["ページごとに、中身を変えた時刻が入っている", "料金ページだけ 2026-12-08T10:15:00+09:00、他は以前の日時", "良い"],
              ["全URLが同じ日時", "サイトマップを作るたびに全ページが今日の日付になる", "悪い。信頼されなくなるおそれ"],
              ["フッターの年号やウィジェットを変えただけで全ページが更新扱い", "テーマの設定変更で全ページの更新日時が動く", "悪い。意味のある変更ではない"],
              ["未来の日時", "予約投稿の日付の設定ミス", "悪い"],
              ["lastmod がない", "カテゴリやタグのサイトマップ（WordPress本体）", "それだけで問題ではない。大事なページに付いているかを見る"],
              ["changefreq・priority を細かく設定", "毎日・0.8 など", "GoogleもBingも使っていない。手間をかけなくてよい"],
            ],
          },
        },
        {
          heading: "WordPress本体のサイトマップは lastmod をどう出しているか",
          paragraphs: [
            `WordPressは本体だけで /wp-sitemap.xml にサイトマップを出します。開発版のソースコードで確かめると、投稿と固定ページのURLには、それぞれの最終更新日時（post_modified_gmt）が lastmod として入ります。トップページが「最新の投稿」を表示する設定の場合、トップページの lastmod は、表示される最新の投稿のうちいちばん新しい更新日時です。カテゴリ・タグ・投稿者のサイトマップには lastmod は入りません（[WordPressのソース：投稿のサイトマップ](${SRC.wpPosts})）。`,
            `1つのサイトマップに入るURLは標準で2,000件までで、超えると自動で分かれます（[WordPressのソース](${SRC.wpMax})）。［設定］＞［表示設定］の「検索エンジンがサイトをインデックスしないようにする」にチェックが入っていると、本体のサイトマップは出ません（404になります）。サイトが公開されていれば、WordPressが返す仮想の robots.txt に Sitemap の行が足されます（[WordPressのソース：サイトマップの本体](${SRC.wpSitemaps})）。`,
            "SEOプラグインが自分のサイトマップを出している場合は、そちらが使われていることが多いので、どのURL（例：/sitemap.xml、/sitemap_index.xml）が実際に送られているかを確かめてから、以下の確認をします。",
            "注意したいのは、WordPressは保存するたびに更新日時を新しくすることです。誤字を1文字直して保存しても、lastmod も構造化データの dateModified も、その時刻になります。WordPressには「意味のある変更かどうか」を見分ける仕組みはないため、運用で補います。小さな直しは何度も分けて保存せず、まとめて1回で保存する。本文を変えていないのに全ページを保存し直す作業（一括の再保存など）は避ける。この2つだけでも、全URLが同じ日時になる状態を防げます。",
          ],
        },
        {
          heading: "IndexNow の仕組みと使い方",
          paragraphs: [
            `IndexNowは、追加・更新・削除したURLを検索エンジンに直接知らせる仕組みです。参加している検索エンジンは、受け取ったURLを他の参加各社と共有することになっていて、1か所に送れば足ります。indexnow.org に載っている送り先は、api.indexnow.org、Amazon、Bing、Naver、Seznam.cz、Yandex、Yep です。Googleは載っていません（[IndexNow FAQ](${SRC.indexnowFaq})）。`,
          ],
          table: {
            head: ["項目", "内容"],
            rows: [
              ["キー", "8〜128文字（英数字とハイフン）。キーと同じ名前の .txt ファイル（UTF-8、中身はキー）をサイトのルートに置く"],
              ["1回で送れる数", "POSTで最大10,000URL"],
              ["200", "受け付けた"],
              ["202", "受け取った。キーの確認待ち（初回に返ることがある）"],
              ["400", "形式が正しくない"],
              ["403", "キーが無効（ファイルが見つからない、中身が合わない）"],
              ["422", "送ったURLがそのホストのものでない、またはキーが形式に合わない"],
              ["429", "送りすぎ（スパムの可能性）"],
            ],
            caption: "出典：indexnow.org のドキュメント。",
          },
          after: [
            `送るのは中身が変わったURLだけにします（表の出典：[IndexNow のドキュメント](${SRC.indexnowDoc})）。IndexNowのFAQは、変わっていないURLを送り直さないよう書いています。Yandexの説明では、削除したページ（404・410）やリダイレクトしたURLも送れること、同じURLを短い間隔で何度も送らないこと（必要なら10分以上あける）が書かれています（[Yandex の IndexNow リファレンス](${SRC.yandexRef})）。`,
            `WordPressでは、使っているSEOプラグインや、IndexNow用のプラグインの機能で、公開・更新のたびに自動で送る形が一般的です。プランによって使える機能が違うことがあり、たとえばAIOSEOの案内ページでは、XMLサイトマップは無料、IndexNowは有料プランの機能とされています（[AIOSEO](${SRC.aioseo})）。手元のプラグインに機能があるか、設定画面と説明を確かめてください。2つのプラグインで同じ送信を二重にしないことも大切です。`,
            "参考までに、このサイト（nurevo.jp）も、公開の作業のあとに IndexNow でページの一覧を送っています。",
          ],
        },
        {
          heading: "事実を変えたときの手順：料金改定を例に",
          paragraphs: [
            "たとえば美容室が、12月からカットの料金を変えたとします。AIに古い料金を答え続けられないよう、次の順で作業します。",
          ],
          list: [
            "本文を直す：料金表と、料金に触れている文章をすべて直す。「2026年12月1日から、カット 5,500円（税込）」のように、いつからの料金かを書く。サイト内検索で旧料金の数字を探し、ブログやよくある質問に残っていないか確かめる。",
            "構造化データの値をそろえる：料金や営業時間を構造化データで出しているなら、その値も同じにする。本文と構造化データが食い違うと、どちらを信じればよいかわからなくなる。",
            "更新日を見える形にする：ページに「最終更新日」を出し、構造化データの dateModified と一致させる（[Google：検索結果の日付](" + SRC.datesJa + ")）。",
            "1回で保存する：直しをまとめて保存し、更新日時が実際の変更の時刻になるようにする。",
            "サイトマップを確かめる：サイトマップを開き、料金ページの lastmod が今日の日時になっているか、他のページまで動いていないかを見る。",
            "IndexNowを確かめる：プラグインの送信履歴があれば、料金ページが送られたかを見る。なければ、プラグインの設定でIndexNowが有効かを確かめる。",
            "Googleに頼む：Search Consoleの「URL検査」で料金ページを調べ、「インデックス登録をリクエスト」を押す。",
            "外の情報もそろえる：Googleビジネスプロフィール、Bing Places、予約サイトなど、料金や営業時間を載せている外部の掲載先も同じ日に直す。",
            "記録して、あとで確かめる：直した日・ページ・内容を記録し、1〜4週間後に、料金を聞く質問をAIにして答えを記録する。変わっていなくてもすぐ慌てず、アクセスログでクローラーが読みに来たかを見る。",
          ],
        },
        {
          heading: "届いたかの確かめ方：画面・コマンド・ログ",
          table: {
            head: ["確かめること", "方法"],
            rows: [
              ["lastmod が正しく出ているか", "ブラウザでサイトマップ（例：/wp-sitemap-posts-page-1.xml）を開き、直したページの <lastmod> を見る。全URLが同じ日時なら設定を見直す"],
              ["IndexNowのキーが置かれているか", "https://あなたのサイト/キー.txt を開き、キーが表示されるか見る"],
              ["Bingがサイトマップを読んだか", "Bing Webmaster Tools のサイトマップの画面で、状態・最終読み込み日・エラーを見る"],
              ["Googleがサイトマップを読んだか", "Search Console のサイトマップの画面で、最終読み込み日と状態を見る。URL検査で直したページのクロール日時を見る"],
              ["AIのクローラーが読みに来たか", "サーバーのアクセスログで、直したページへの OAI-SearchBot・PerplexityBot・Bingbot・Googlebot のアクセスを探す"],
              ["AIの答えが変わったか", "決めた質問をAIに聞き、日付とともに記録する。[AIでの登場率の測り方](/guide/measure-ai-visibility)"],
            ],
          },
        },
        {
          heading: "アクセスログでクローラーの来訪を探す例",
          paragraphs: [
            "サーバーにSSHで入れる場合に、直したページ（例：/price/）へのクローラーのアクセスを探す例です。ログの場所とファイル名はサーバーによって違います。",
          ],
          code: LOG_CHECK,
          after: [
            "クローラーの名前（User-Agent）は名乗るだけなら誰でもできるため、本物かどうかは各社が公開しているIPアドレスの一覧などで確かめます。共用サーバーでログが見られない場合は、Search ConsoleとBing Webmaster Toolsの画面での確認を中心にします。",
          ],
        },
        {
          heading: "やってはいけないこと",
          list: [
            "中身を変えずに日付だけ新しくする：本文が同じなら、日付を新しくしても質問に答える力は変わらず、日付そのものが信頼されなくなるおそれがあります。",
            "サイトマップを作った時刻を全URLの lastmod に入れる：GoogleもBingも、実際に中身が変わった時刻を求めています。",
            "変わっていないURLを毎回まとめてIndexNowで送る：送るのは変わったURLだけにします。",
            "タイトルの年号だけを毎年書き換える：本文の数字や事実が去年のままなら、読む人にもAIにも誤解を与えます。",
            "誤字直しなどの小さな保存を何度も繰り返す：WordPressでは保存のたびに更新日時が動きます。",
            "古い料金や終わったキャンペーンをページに残したまま新しい情報を足す：どちらが今の情報か、AIにも人にもわかりにくくなります。古い情報は消すか、「2026年11月までの料金」のように時点をはっきり書きます。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、無料）が構造化データを出しているページでは、記事は BlogPosting、固定ページは WebPage として、WordPressの最終更新日時を dateModified に入れています。診断の「一貫性・鮮度」の項目では、構造化データと本文の食い違いや、表示の更新日・dateModified がないことを知らせます。",
            "/llms.txt には、公開中の投稿・固定ページを更新日時の新しい順に最大30件載せます（llms.txt から外すよう設定したページは除きます）。ページを保存すると llms.txt の控えが作り直されるので、直したページはすぐ一覧の上に来ます。",
            "一方で、Nurevo AEOはサイトマップを作らず、IndexNowも送りません。サイトマップはWordPress本体かSEOプラグイン、IndexNowはSEOプラグインやIndexNow用のプラグインを使ってください。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データが重複しません。",
            `まずは[無料のチェック](/check)で、AIが読む情報（構造化データ・llms.txt・AIクローラーの許可）の状態を確かめられます。WordPressなら[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "サイトマップのURLを把握し、robots.txt に Sitemap の行がある",
            "サイトマップを Search Console と Bing Webmaster Tools に登録した",
            "直したページの lastmod が、実際に直した日時になっている",
            "全URLが同じ lastmod になっていない",
            "IndexNowを使うなら、キーのファイルが開け、送信が二重になっていない",
            "変わったURLだけをIndexNowで送る設定になっている",
            "ページに見える最終更新日と、構造化データの dateModified が一致している",
            "本文・構造化データ・外部の掲載先の事実（料金・時間・住所）がそろっている",
            "AIのクローラーを robots.txt や CDN の設定で止めていない",
            "直した日・ページ・内容を記録し、数週間後にAIの答えを確かめる予定を入れた",
          ],
        },
      ],
      faqs: [
        { q: "IndexNowを使えばChatGPTに早く反映されますか？", a: "わかりません。IndexNowに参加しているのはBing・Yandex・Naver・Seznam.cz・Yep・Amazonなどで、OpenAIの公式文書では、ChatGPTの検索がIndexNowやBingの索引を使うとは確かめられませんでした。ChatGPTに対しては、OAI-SearchBotを止めず、正しい事実を書いておくことが土台です。" },
        { q: "Googleに更新を知らせるには？", a: "Googleは IndexNow に参加していません。サイトマップの lastmod を正しく出し、Search Console にサイトマップを登録します。急ぐページは URL検査で「インデックス登録をリクエスト」を使います。サイトマップの ping は2023年に受け付けが終わっています。" },
        { q: "lastmod は日付だけでよいですか？", a: "Bingは2023年の記事で日付だけの形も認めていましたが、2025年の記事では日付と時刻を含むISO 8601の形を勧めています。WordPress本体のサイトマップは時刻まで出しています。" },
        { q: "誤字を直しただけでも lastmod は変わりますか？", a: "WordPressでは保存のたびに更新日時が新しくなるため、変わります。Googleは本文の変更を意味のある変更としていますが、細かい直しを何度も保存しないよう、まとめて1回で保存するのがおすすめです。" },
        { q: "更新したら、どのくらいでAIの答えに反映されますか？", a: "決まった日数はありません。Bingは送られたサイトマップをすぐ取得し、ふつう少なくとも1日1回読み直すとしていますが、AIの回答に使われる時期は各社が決めます。直した日を記録し、数週間単位で確かめてください。" },
        { q: "changefreq や priority は設定したほうがよいですか？", a: "GoogleもBingも使っていないと説明しているため、時間をかける必要はありません。lastmod を正しくするほうが大切です。" },
        { q: "Nurevo AEOでIndexNowは送れますか？", a: "送れません。Nurevo AEOは構造化データ（dateModified を含む）・llms.txt・AIクローラーの設定を担当し、サイトマップとIndexNowはWordPress本体やSEOプラグインなどを使う前提です。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Google、Search Console、Microsoft、Bing、Copilot、Bing Webmaster Tools、Bing Places、IndexNow、ChatGPT、OpenAI、Perplexity、Yandex、Naver、Seznam.cz、Yep、Amazon、Ahrefs、Seer Interactive、AIOSEO、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },

    en: {
      title: "Get Site Updates Into AI Search Faster: lastmod, IndexNow | Nurevo",
      description: "You changed your prices, but AI still gives the old ones. How sitemap lastmod, IndexNow and Search Console signal updates, plus limits for ChatGPT and WordPress steps.",
      h1: "How to get site updates into AI search faster: sitemap lastmod, IndexNow and WordPress steps",
      lead: "There are three main ways to tell search engines a page changed: publish an accurate sitemap lastmod, send the changed URLs with IndexNow (for Bing and the other participating engines; Google does not take part), and ask Google to recrawl through Search Console's URL Inspection. In the official documents we read, neither ChatGPT nor Perplexity publishes a way to say \"this page changed, read it again\". For every AI, the foundation is the same: fix the facts in the page text, and move the date only when the content really changed.",
      intro: [
        "Written December 8, 2026 (JST). Bing, Google and IndexNow behaviour was checked that day against their official blogs and documentation. WordPress sitemap behaviour was checked in the WordPress core source code (development version).",
        "This guide is about the delivery channel for updates. For choosing which articles to refresh, see [running a content refresh service](/guide/agency-content-refresh-service); for reading Bing's AI citation report, see [Bing Webmaster Tools AI Performance](/guide/bing-webmaster-ai-performance).",
        "None of these methods promises that an AI answer will change right away. Each company decides when to recrawl and when an update reaches its answers, and AI answers change from day to day.",
      ],
      sections: [
        {
          heading: "How an update travels: each AI offers different ways to notify it",
          paragraphs: [
            "\"AI search\" is often treated as one thing, but the way pages are read, and what you can do to signal an update, differ by service. Here is the overall picture.",
          ],
          table: {
            head: ["Where the answer comes from", "What reads your pages", "How your site can signal an update", "Where to check it arrived"],
            rows: [
              ["Google AI Overviews and AI Mode", "Googlebot (Google Search index)", "Sitemap lastmod; Search Console URL Inspection (Request indexing). Sitemap ping has been retired", "Search Console (Sitemaps, URL Inspection, generative AI report)"],
              ["Microsoft Copilot and Bing AI summaries", "Bingbot (Bing index)", "Sitemap lastmod; IndexNow", "Bing Webmaster Tools (sitemap last read date, AI Performance)"],
              ["Other IndexNow engines (Yandex, Naver, Seznam.cz, Yep, Amazon)", "Their own crawlers", "IndexNow (send once, shared with all participants)", "Each engine's webmaster tools"],
              ["ChatGPT search", "OAI-SearchBot and others", "No public notification method found. The basics: do not block it in robots.txt and keep the page readable", "Server logs (OAI-SearchBot visits), analytics referrers"],
              ["Perplexity", "PerplexityBot and others", "Same as above", "Server logs (PerplexityBot visits), analytics referrers"],
            ],
            caption: "Based on the Bing Webmaster Blog (2025-07-31), Google Search Central Blog (2023-06-26), indexnow.org, and OpenAI's and Perplexity's crawler pages.",
          },
          after: [
            `Many articles say "ChatGPT uses Bing's index, so IndexNow reaches ChatGPT faster." The OpenAI document we read ([OpenAI crawlers](${SRC.openai})) does not say so, so this guide does not assume it. What your site can do for ChatGPT and Perplexity is to let their crawlers in ([Perplexity crawlers](${SRC.perplexity})) and make sure the correct facts are on the page when they arrive. To check you are not blocking them, see [robots.txt and AI crawlers](/guide/robots-txt-ai-crawlers).`,
          ],
        },
        {
          heading: "What the data says: do AI assistants cite newer pages?",
          paragraphs: [
            `In 2025 Ahrefs analysed about 17 million URLs cited by AI assistants and reported that cited pages were on average 25.7% newer than Google's organic results (1,064 versus 1,432 days since first seen) ([Ahrefs](${SRC.ahrefsEn})). The "published" date is when Ahrefs' crawler first found the page, not the true publication date. And the study compares the age of cited pages; it does not say that updating a page raises citations by 25.7%.`,
            `Seer Interactive looked at four anonymised brands from March to June 2026: of 7,683 datable pages cited three or more times by ChatGPT, Gemini and Perplexity, 75% had been updated within a year. By engine, the share updated within a year was 78% for Gemini, 73% for ChatGPT and 65% for Perplexity ([Seer Interactive](${SRC.seer})). It covers four brands and counts only pages whose dates could be read.`,
            "Both show a correlation — recently updated pages are cited often — not that a newer date causes citations. Moving the date on a page whose content is old does not make it answer questions any better. What matters is fixing the text when a fact changes, and making that update easy for search engines to pick up.",
          ],
        },
        {
          heading: "Getting lastmod right: what Google and Bing say",
          paragraphs: [
            `In June 2023 Google announced it was retiring the sitemap ping endpoint and explained how it uses lastmod: as a signal for scheduling recrawls of URLs it already knows, trusted when the value keeps matching reality. Changes to the main text, structured data or links count as significant; small changes to sidebar or footer text do not. Google does not use changefreq or priority ([Google Search Central Blog](${SRC.googlePing})).`,
            `In July 2025 Bing said lastmod "remains a key signal" for AI-powered search too, and asked for ISO 8601 with date and time, set to when the page content actually changed — not when the sitemap was generated. The same post gives 50,000 URLs per file, submission through robots.txt or Bing Webmaster Tools, an immediate fetch on submission followed by rereads typically at least once a day, and says changefreq and priority are ignored ([Bing Webmaster Blog 2025](${SRC.bing2025})).`,
            `Bing's 2023 post reported that 84% of the sitemaps it looked at set lastmod, but only 79% of those were correct and 18% were wrong. The most common error was the same date on every URL. A lastmod that is always "now" may be treated as suspect and disregarded ([Bing Webmaster Blog 2023](${SRC.bing2023})).`,
          ],
          table: {
            head: ["State", "Example", "Verdict"],
            rows: [
              ["Each URL carries the time its content changed", "Only the pricing page shows 2026-12-08T10:15:00+09:00; others keep earlier times", "Good"],
              ["Every URL has the same time", "Each sitemap build stamps today's date on all pages", "Bad. May stop being trusted"],
              ["A footer year or widget change marks every page as updated", "A theme setting change moves every page's modified time", "Bad. Not a significant change"],
              ["A future time", "A misconfigured scheduled post", "Bad"],
              ["No lastmod", "Category and tag sitemaps (WordPress core)", "Not a problem in itself. Check your important pages have it"],
              ["Carefully tuned changefreq and priority", "daily, 0.8, etc.", "Neither Google nor Bing uses them. Skip the effort"],
            ],
          },
        },
        {
          heading: "How WordPress core's sitemap outputs lastmod",
          paragraphs: [
            `WordPress core serves a sitemap at /wp-sitemap.xml. In the development source, every post and page URL carries its last modified time (post_modified_gmt) as lastmod. When the front page shows your latest posts, its lastmod is the newest modified time among those posts. Category, tag and author sitemaps carry no lastmod ([WordPress source: posts sitemap](${SRC.wpPosts})).`,
            `Each sitemap holds 2,000 URLs by default and splits automatically beyond that ([WordPress source](${SRC.wpMax})). If Settings > Reading > "Discourage search engines from indexing this site" is ticked, the core sitemap is not served (it returns 404). When the site is public, a Sitemap line is added to the virtual robots.txt WordPress returns ([WordPress source: sitemaps](${SRC.wpSitemaps})).`,
            "If an SEO plugin serves its own sitemap, that one is usually what search engines receive, so first confirm which URL (for example /sitemap.xml or /sitemap_index.xml) you actually submitted, then run the checks below.",
            "One thing to watch: WordPress updates the modified time every time you save. Fix a single typo and save, and both lastmod and the structured data's dateModified move to that moment. WordPress cannot tell a significant change from a trivial one, so handle it in how you work: batch small fixes into one save, and avoid re-saving every page when the text has not changed (bulk re-saves and similar). Those two habits alone prevent the \"same time on every URL\" pattern.",
          ],
        },
        {
          heading: "How IndexNow works and how to use it",
          paragraphs: [
            `IndexNow lets you tell search engines directly which URLs were added, updated or deleted. Participating engines share the URLs they receive with the other participants, so sending to one endpoint is enough. The endpoints listed on indexnow.org are api.indexnow.org, Amazon, Bing, Naver, Seznam.cz, Yandex and Yep. Google is not listed ([IndexNow FAQ](${SRC.indexnowFaq})).`,
          ],
          table: {
            head: ["Item", "Detail"],
            rows: [
              ["Key", "8 to 128 characters (letters, digits, hyphens). Place a UTF-8 .txt file named after the key, containing the key, at your site root"],
              ["URLs per request", "Up to 10,000 per POST"],
              ["200", "Submitted successfully"],
              ["202", "Received; key validation pending (can happen on the first request)"],
              ["400", "Invalid format"],
              ["403", "Key not valid (file not found, or contents do not match)"],
              ["422", "URLs do not belong to the host, or the key does not match the schema"],
              ["429", "Too many requests (potential spam)"],
            ],
            caption: "Source: indexnow.org documentation.",
          },
          after: [
            `Send only URLs whose content changed (table source: [IndexNow documentation](${SRC.indexnowDoc})); the IndexNow FAQ asks you not to resubmit unchanged URLs. Yandex's reference adds that deleted pages (404, 410) and redirected URLs can be submitted, and that you should not send the same URL too often (leave at least 10 minutes if needed) ([Yandex IndexNow reference](${SRC.yandexRef})).`,
            `On WordPress, the usual setup is an SEO plugin or a dedicated IndexNow plugin that submits automatically on publish and update. Features can depend on the plan: AIOSEO's product page, for example, lists the XML sitemap as free and IndexNow as a paid-plan feature ([AIOSEO](${SRC.aioseo})). Check your own plugin's settings and documentation, and make sure two plugins are not sending the same submissions twice.`,
            "For reference, this site (nurevo.jp) also submits its page list to IndexNow after each publish.",
          ],
        },
        {
          heading: "When a fact changes: a step-by-step, using a price change",
          paragraphs: [
            "Say a hair salon changes its haircut price from December. To keep AI from repeating the old price, work in this order.",
          ],
          list: [
            "Fix the text: update the price table and every sentence that mentions the price. Say when it applies, such as \"From December 1, 2026: haircut ¥5,500 (tax included)\". Search the site for the old figure and make sure it is not left in a blog post or FAQ.",
            "Match the structured data: if you publish prices or hours as structured data, use the same values. When text and structured data disagree, neither is clearly trustworthy.",
            "Show the update date: display a \"Last updated\" date on the page and make it match the structured data's dateModified ([Google: byline dates](" + SRC.datesEn + ")).",
            "Save once: batch the edits into one save so the modified time reflects the real change.",
            "Check the sitemap: open it and confirm the pricing page's lastmod shows today, and that other pages did not move.",
            "Check IndexNow: if your plugin keeps a submission log, confirm the pricing page was sent. If not, confirm IndexNow is enabled in the plugin.",
            "Ask Google: inspect the pricing page with Search Console's URL Inspection and click \"Request indexing\".",
            "Align outside listings: on the same day, update Google Business Profile, Bing Places, booking sites and anywhere else that lists your prices or hours.",
            "Record and recheck: note the date, page and change, then one to four weeks later ask an AI the price question and record its answer. If nothing changed yet, check your server logs to see whether crawlers have visited before worrying.",
          ],
        },
        {
          heading: "Checking that the update arrived: screens, commands and logs",
          table: {
            head: ["What to check", "How"],
            rows: [
              ["lastmod is correct", "Open the sitemap (for example /wp-sitemap-posts-page-1.xml) and read the <lastmod> of the page you fixed. If every URL shares one time, revisit your setup"],
              ["The IndexNow key is in place", "Open https://your-site/your-key.txt and confirm the key is shown"],
              ["Bing read the sitemap", "In Bing Webmaster Tools' sitemap screen, check status, last read date and errors"],
              ["Google read the sitemap", "In Search Console's Sitemaps report, check last read date and status; use URL Inspection to see when the fixed page was crawled"],
              ["AI crawlers visited", "Search your server logs for OAI-SearchBot, PerplexityBot, Bingbot and Googlebot requests to the fixed page"],
              ["The AI answer changed", "Ask your fixed questions and record the answers with dates. See [measuring AI visibility](/guide/measure-ai-visibility)"],
            ],
          },
        },
        {
          heading: "Example: finding crawler visits in your server logs",
          paragraphs: [
            "With SSH access, this finds crawler requests to the page you fixed (for example /price/). Log locations and file names vary by server.",
          ],
          code: LOG_CHECK,
          after: [
            "Anyone can claim a crawler's name in the User-Agent, so confirm real visits against the IP ranges each company publishes. On shared hosting without log access, rely on the Search Console and Bing Webmaster Tools screens instead.",
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Moving only the date without changing content: if the text is the same, a newer date does not make it answer questions better, and the date itself may stop being trusted.",
            "Stamping the sitemap build time on every URL's lastmod: Google and Bing both want the time the content really changed.",
            "Sending every URL to IndexNow on each run: send only the ones that changed.",
            "Updating only the year in the title each January: if the figures and facts in the text are last year's, it misleads readers and AI alike.",
            "Saving small edits over and over: in WordPress, every save moves the modified time.",
            "Adding new information while leaving old prices or finished campaigns on the page: neither people nor AI can tell which is current. Remove the old information, or date it clearly, such as \"prices until November 2026\".",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "Where Nurevo AEO (free WordPress plugin) publishes a page's structured data, posts are marked up as BlogPosting and pages as WebPage, with WordPress's last modified time as dateModified. The diagnosis item \"Consistency and freshness\" flags disagreements between structured data and page text, and a missing visible update date or dateModified.",
            "/llms.txt lists up to 30 published posts and pages, newest modified first (pages you excluded from llms.txt are left out). Saving a page rebuilds the cached llms.txt, so a page you just fixed moves to the top of the list right away.",
            "Nurevo AEO does not build sitemaps or send IndexNow. Use WordPress core or your SEO plugin for sitemaps, and your SEO plugin or an IndexNow plugin for IndexNow. Since 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.",
            `Start with the [free check](/check) to see the state of what AI reads (structured data, llms.txt, AI crawler access). On WordPress, you can [try Nurevo AEO free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "You know your sitemap URL, and robots.txt has a Sitemap line",
            "The sitemap is submitted to Search Console and Bing Webmaster Tools",
            "The fixed page's lastmod matches when you actually changed it",
            "Not every URL shares the same lastmod",
            "If you use IndexNow, the key file opens and submissions are not duplicated",
            "IndexNow sends only changed URLs",
            "The visible last-updated date matches the structured data's dateModified",
            "Facts (prices, hours, address) agree across page text, structured data and outside listings",
            "AI crawlers are not blocked in robots.txt or CDN settings",
            "You recorded the date, page and change, and scheduled a check of AI answers in a few weeks",
          ],
        },
      ],
      faqs: [
        { q: "Will IndexNow get my update into ChatGPT faster?", a: "Unknown. IndexNow participants include Bing, Yandex, Naver, Seznam.cz, Yep and Amazon, and we could not confirm from OpenAI's official documents that ChatGPT search uses IndexNow or Bing's index. For ChatGPT, the foundation is not blocking OAI-SearchBot and keeping the correct facts on the page." },
        { q: "How do I tell Google about an update?", a: "Google does not take part in IndexNow. Publish an accurate sitemap lastmod and submit the sitemap in Search Console. For urgent pages, use URL Inspection and \"Request indexing\". The sitemap ping endpoint was retired in 2023." },
        { q: "Is a date-only lastmod enough?", a: "Bing's 2023 post accepted date-only values, but its 2025 post recommends ISO 8601 with date and time. WordPress core's sitemap already includes the time." },
        { q: "Does fixing a typo change lastmod?", a: "Yes. WordPress updates the modified time on every save. Google treats main-text changes as significant, but it is still better to batch small fixes into one save rather than saving many times." },
        { q: "How long until AI answers reflect my update?", a: "There is no fixed time. Bing says it fetches a submitted sitemap immediately and typically rereads it at least once a day, but when an update reaches AI answers is up to each company. Record the date you fixed it and check over a few weeks." },
        { q: "Should I set changefreq and priority?", a: "Both Google and Bing say they do not use them, so there is no need to spend time on them. Getting lastmod right matters more." },
        { q: "Can Nurevo AEO send IndexNow?", a: "No. Nurevo AEO handles structured data (including dateModified), llms.txt and AI crawler settings; sitemaps and IndexNow come from WordPress core, your SEO plugin or a dedicated plugin." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Search Console, Microsoft, Bing, Copilot, Bing Webmaster Tools, Bing Places, IndexNow, ChatGPT, OpenAI, Perplexity, Yandex, Naver, Seznam.cz, Yep, Amazon, Ahrefs, Seer Interactive, AIOSEO, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
