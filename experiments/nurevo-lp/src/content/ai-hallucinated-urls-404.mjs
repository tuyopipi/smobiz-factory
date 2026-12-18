// Content page (all industries, site owners and in-house web staff): what to
// do when ChatGPT, Perplexity, Gemini and other AI assistants send visitors
// to URLs on your site that do not exist (hallucinated or outdated links).
// How to find those 404s (GA4, server logs, WordPress 404 logs), how to
// decide per URL (301 / build the page / leave the 404), the WordPress
// "guess the permalink" redirect that hides them, and a 404 page that works
// for visitors arriving from an AI answer.
// Separate from site-renewal-ai-search (planned URL changes during a
// redesign) and ai-visibility-drop-causes (why mentions fall): this page is
// about URLs the AI made up or remembers wrongly.
//
// Written 2026-12-18 17時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary):
// - nurevo-webmcp.php (llms.txt body, ~L3238-3270): the "## Pages" section
//   lists up to 30 published pages and posts, newest modified first, each
//   with get_permalink() - i.e. the current URL. Posts excluded per page are
//   left out.
// - readme.txt: llms.txt is built from WordPress content on the site's own
//   server, cached and refreshed when posts or settings change, served with
//   Cache-Control max-age=300; per-page setting "leave this page out of
//   llms.txt".
// - Nurevo does not log 404s or create redirects (no such feature in
//   readme.txt) - stated plainly in the article.
//
// Outside facts and where they were read (2026-12-18):
// - Ahrefs, Ryan Law, 2025-09-02 (ja translation 2025-09-18): 16M URLs;
//   clicked-URL 404 rates ChatGPT 1.01%, Claude 0.58%, Copilot 0.34%,
//   Perplexity 0.31%, Gemini 0.21%, Mistral 0.12%; Google-referred 0.15%;
//   AI assistants 2.87x Google; cited URLs ChatGPT 2.38% vs Google top-20
//   0.84%; the study calls itself "not a perfect test"; suggests filtering
//   404s with more than 10 visits/month.
// - SE Ranking, Yulia Deda, 2025-12-19: 159,949 ChatGPT-cited URLs (100k
//   prompts); 404 share ChatGPT 1.22%, AI Mode 0.87%, organic 0.65%,
//   AI Overviews 0.56%.
// - SE Ranking, 2025-09-24: playbook by visit counts is the author's
//   heuristic (cited as such).
// - SEJ 2025-03-17: John Mueller on Bluesky - a good 404 page, maybe use the
//   URL as a site-search query, collect data before spending much.
// - Google crawling docs "HTTP status codes" (updated 2026-02-04): soft 404;
//   all 4xx except 429 treated the same; indexed URLs returning 4xx removed;
//   301/308 strong, 302/307 weak signals.
// - Google "Troubleshoot crawling errors" (updated 2026-12-07): soft 404 ->
//   return 404 when a page no longer exists.
// - WordPress developer reference: redirect_guess_404_permalink() since
//   2.3.0, LIKE match on post_name by default; filters
//   do_redirect_guess_404_permalink / strict_redirect_guess_404_permalink /
//   pre_redirect_guess_404_permalink since 5.5.0 (make.wordpress.org
//   2020-06-26).
// - Rank Math KB 2025-07-07: 404 Monitor Advanced mode shows Referrer URL.
// - Practical Ecommerce 2025-09-22: GA4 Pages and screens + filter on
//   Session source/medium + 404 page title.
// - AIOSEO ja (updated 2024-06-17): has a "redirect 404 to home page" switch
//   but says it does not recommend it.
// Not stated on purpose: how often each AI sends no referrer, Google's view
// on home-page redirects as soft 404 (not found in the pages read), Redirection
// plugin details (wordpress.org page could not be read in this run).

const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ahrefsEn: "https://ahrefs.com/blog/how-often-do-ai-assistants-hallucinate-links",
  ahrefsJa: "https://ahrefs.com/blog/ja/how-often-do-ai-assistants-hallucinate-links/",
  seranking: "https://seranking.com/blog/broken-links-in-chatgpt/",
  serankingPlaybook: "https://seranking.com/blog/hallucinated-urls-chatgpt/",
  mueller: "https://www.searchenginejournal.com/googles-mueller-predicts-hallucinated-links-redirect-or-not/542312/",
  googleStatus: "https://developers.google.com/crawling/docs/troubleshooting/http-status-codes",
  googleTroubleshoot: "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors",
  wpGuess: "https://developer.wordpress.org/reference/functions/redirect_guess_404_permalink/",
  wpGuessMake: "https://make.wordpress.org/core/2020/06/26/wordpress-5-5-better-fine-grained-control-of-redirect_guess_404_permalink/",
  rankmath: "https://rankmath.com/kb/fix-404-errors-from-chatgpt/",
  practical: "https://www.practicalecommerce.com/recover-chatgpt-404-traffic-with-ga4",
  aioseoJa: "https://aioseo.com/ja/how-to-automatically-redirect-404-pages-to-the-homepage-in-wordpress/",
};

const FIND_JA = `# GA4 の「探索」で使う、AIからの参照元の正規表現（参照元／メディアに対して「正規表現に一致」）
chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai

# サーバーのアクセスログ（Apache・nginx の combined 形式）から、AIのサイトから来て 404 になったURLを数える
grep -E '" 404 ' access.log \\
  | grep -Ei 'chatgpt\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai' \\
  | awk '{print $7}' | sort | uniq -c | sort -rn | head -30

# 直したあと、状態番号を確かめる（404・301 と転送先が出る）
curl -sI https://example.jp/存在しないURL/ | grep -iE '^HTTP|^location'`;

const FIND_EN = `# Regex for AI referrers in a GA4 exploration (Session source / medium, "matches regex")
chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai

# Count URLs that came from an AI site and returned 404 (Apache / nginx combined log format)
grep -E '" 404 ' access.log \\
  | grep -Ei 'chatgpt\\.com|perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai' \\
  | awk '{print $7}' | sort | uniq -c | sort -rn | head -30

# After fixing, check the status code (shows 404 or 301 and the target)
curl -sI https://example.com/missing-url/ | grep -iE '^HTTP|^location'`;

const WP_GUESS = `<?php
// 子テーマの functions.php か、小さなプラグインに書く。
// WordPress は 404 の URL に似た投稿名を探して自動で転送することがある（2.3 から）。
// 完全に同じ投稿名のときだけ転送するようにする（5.5 からのフィルター）。
add_filter( 'strict_redirect_guess_404_permalink', '__return_true' );

// 推測による転送そのものを止める場合はこちら（上とどちらか一つ）。
// add_filter( 'do_redirect_guess_404_permalink', '__return_false' );`;

const WP_GUESS_EN = `<?php
// In a child theme's functions.php or a small plugin.
// WordPress may redirect a 404 URL to a post with a similar slug (since 2.3).
// Redirect only on an exact slug match (filter available since 5.5).
add_filter( 'strict_redirect_guess_404_permalink', '__return_true' );

// Or switch the guessing off entirely (use one of the two).
// add_filter( 'do_redirect_guess_404_permalink', '__return_false' );`;

const PAGE_404 = `<?php
// 404.php（子テーマ）の本文の中に置く例：URLの最後の部分の語でサイト内を探して、近いページを5件出す。
$path  = (string) wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ?? '' ) ), PHP_URL_PATH );
$words = trim( preg_replace( '/[-_]+/', ' ', sanitize_text_field( urldecode( basename( $path ) ) ) ) );
if ( '' !== $words ) {
	$near = new WP_Query( array( 's' => $words, 'posts_per_page' => 5, 'no_found_rows' => true ) );
	if ( $near->have_posts() ) {
		echo '<h2>' . esc_html__( 'お探しのページはこちらかもしれません', 'your-theme' ) . '</h2><ul>';
		while ( $near->have_posts() ) {
			$near->the_post();
			echo '<li><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></li>';
		}
		echo '</ul>';
		wp_reset_postdata();
	}
}
get_search_form();`;

const PAGE_404_EN = `<?php
// Inside the body of a child theme's 404.php: search the site for the words in
// the last part of the URL and show up to five nearby pages.
$path  = (string) wp_parse_url( esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ?? '' ) ), PHP_URL_PATH );
$words = trim( preg_replace( '/[-_]+/', ' ', sanitize_text_field( urldecode( basename( $path ) ) ) ) );
if ( '' !== $words ) {
	$near = new WP_Query( array( 's' => $words, 'posts_per_page' => 5, 'no_found_rows' => true ) );
	if ( $near->have_posts() ) {
		echo '<h2>' . esc_html__( 'You may be looking for one of these', 'your-theme' ) . '</h2><ul>';
		while ( $near->have_posts() ) {
			$near->the_post();
			echo '<li><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></li>';
		}
		echo '</ul>';
		wp_reset_postdata();
	}
}
get_search_form();`;

export default {
  slug: "ai-hallucinated-urls-404",
  targetQueries: [
    "ChatGPT 存在しないURL 404",
    "AI 404 ハルシネーション URL 対策",
    "AI検索 404 リダイレクト",
    "ChatGPT 404 errors fix",
    "AI hallucinated URLs redirect",
    "AI assistants broken links 404",
  ],
  related: ["site-renewal-ai-search", "ai-visibility-drop-causes", "llms-txt", "measure-ai-visibility", "search-console-ai-features"],
  locales: {
    ja: {
      title: "AIが存在しないURLに案内するときの対策：404の見つけ方と直し方 | Nurevo",
      description: "ChatGPT・Perplexityなどが存在しないURLにお客様を案内したときの対策。GA4とアクセスログでの見つけ方、転送するかの決め方、WordPressの自動転送の注意、AIから来た人向けの404ページ。",
      h1: "AIが存在しないURLにお客様を案内するときの対策：404の見つけ方、転送するかの決め方、404ページの作り方",
      lead: "ChatGPTやPerplexityなどのAIは、あなたのサイトにない「ありそうなURL」や古いURLを回答に載せることがあり、クリックした人は404ページに着きます。対策は、①AIのサイトから来て404になったURLを月に1回集める、②URLごとに「近いページへ301で転送」「中身を作る」「404のまま」のどれかに決める、③404ページを、AIから来た人が次のページへ進める作りにする、の3つです。全部の404をトップページへ転送するのはおすすめしません。",
      intro: [
        "作成日：2026年12月18日（JST）。対象は、自社のサイトを管理している事業者と、サイトの担当者です。リニューアルでURLを変える計画の立て方は[サイトリニューアルのAI検索対策](/guide/site-renewal-ai-search)で扱いました。この記事は、AIが作ったURLや、AIが覚えている古いURLへの対処です。",
        "AIの回答は日や聞き方によって変わり、同じ質問でも毎回同じURLが出るわけではありません。ここで書く作業は、AIに正しいURLを載せてもらうことを約束するものではありませんが、AIから来た人を行き止まりにしないことはできます。",
      ],
      sections: [
        {
          heading: "よく読まれている記事に書かれていないこと",
          paragraphs: [
            "「ChatGPT 404」「AI hallucinated URLs」などで上位に出る日本語と英語の記事を、2026年12月18日に16本読みました。日本語で出てくるのは、Ahrefsの調査の翻訳と、WordPressの404ページの作り方の記事がほとんどで、AIから来た404に絞った手順はほぼありません。英語の記事は数字と考え方は詳しい一方で、次の点が抜けていました。",
          ],
          table: {
            head: ["抜けていた項目", "なぜ困るか"],
            rows: [
              ["ChatGPT以外のAIもまとめて見る方法", "「ChatGPT」だけで絞ると、PerplexityやGeminiから来た404を見落とす"],
              ["アクセスログでの見つけ方", "GA4を入れていない、または404ページにGA4が入っていないサイトでは何も見えない"],
              ["WordPressが似たURLへ勝手に転送する仕組み", "404にならずに関係のないページへ転送され、問題に気づけない"],
              ["URLごとの決め方の具体例", "「関連するページがあれば転送」とだけ書かれ、迷うURLの扱いがわからない"],
              ["404ページに置くものの実装", "「役に立つ404ページを」とあるが、WordPressでどう作るかがない"],
            ],
          },
        },
        {
          heading: "AIはどのくらい存在しないURLに案内しているか",
          paragraphs: [
            "Ahrefsは、1,600万件のURLを調べ、AIのアシスタントから実際にクリックされたURLのうち404だった割合を出しています。ChatGPTが1.01%、Claudeが0.58%、Copilotが0.34%、Perplexityが0.31%、Geminiが0.21%、Mistralが0.12%で、Google検索から来たURLの0.15%と比べて、AIの平均は約2.87倍でした（[Ahrefs、2025年9月2日](" + SRC.ahrefsEn + ")、[日本語版](" + SRC.ahrefsJa + ")）。Ahrefs自身が「完璧な調べ方ではない」と書いており、404の判定はページのタイトルによるものです。",
            "SE Rankingは、10万件の質問でChatGPTが出典に挙げた159,949件のURLを調べ、404の割合をChatGPTで1.22%、GoogleのAIモードで0.87%、通常の検索結果で0.65%、AIによる概要で0.56%としています（[SE Ranking、2025年12月19日](" + SRC.seranking + ")）。",
            "割合で見ると小さな数字ですが、AIから来る人は、回答を読んで「この店のこのページを見たい」と思ってクリックした人です。その人が404で止まると、問い合わせや予約の手前で離れてしまいます。GoogleのJohn Mueller氏は、こうしたURLについて、まずは良い404ページを用意し、大きな手間をかける前にデータを集めることを勧めています（[Search Engine Journal、2025年3月17日](" + SRC.mueller + ")）。",
          ],
        },
        {
          heading: "AIが存在しないURLを載せる主な理由",
          list: [
            "ありそうなURLを組み立てる：AIは文章と同じように、サイトのURLの並び方から「/menu/」「/price/」のようなURLを作ってしまうことがある。",
            "古いURLを覚えている：リニューアルやパーマリンクの変更の前のURLが、学習した情報や他のサイトのリンクに残っている。",
            "少しだけ違う：末尾のスラッシュ、大文字と小文字、日本語のURLのエンコード、カテゴリ名の有無などが一字違う。",
            "他のサイトの間違ったリンク：ポータルサイトやブログが間違ったURLを載せていて、AIがそれを出典にしている。",
          ],
          after: [
            "どれが原因でも、あなたのサイトでできることは同じで、「来た人を正しいページへ通す」ことと「正しいURLを読みやすく公開しておく」ことです。",
          ],
        },
        {
          heading: "AIから来て404になったURLの見つけ方",
          paragraphs: [
            "見つけ方は3つあります。サイトに合うものを1つ選び、月に1回、同じ方法で見てください。",
          ],
          table: {
            head: ["方法", "向いているサイト", "やること", "注意"],
            rows: [
              ["GA4", "GA4が404ページにも入っているサイト", "「探索」で、行に「ページタイトル」と「ページパス」、フィルタに「セッションの参照元/メディア」を下の正規表現で指定し、404ページのタイトルで絞る", "404ページのタイトルはテーマごとに違う。まず存在しないURLを開いてタイトルを確かめる"],
              ["サーバーのアクセスログ", "レンタルサーバーでログをダウンロードできるサイト", "ログから「404」と「AIのサイトの参照元」を両方含む行を数える", "参照元が残らないアクセスは数えられない"],
              ["WordPressの404ログ", "SEOプラグインを入れているサイト", "Rank Mathは404モニターを「詳細」にすると参照元が見える（[Rank Math](" + SRC.rankmath + ")）。AIOSEOにも404ログがある", "ログをためすぎるとデータベースが大きくなる。期間を決めて消す"],
            ],
          },
          code: FIND_JA,
          after: [
            "GA4での手順は、Practical Ecommerceの記事が「ページとスクリーン」で参照元に「ChatGPT」を含むものに絞り、404ページのタイトルで探す方法を紹介しています（[Practical Ecommerce、2025年9月22日](" + SRC.practical + ")）。この記事では、ChatGPT以外のAIも一度に見られるように、正規表現で参照元をまとめました。参照元の名前はAIのサービス側で変わることがあるので、見つからないときはGA4の参照元の一覧で実際の表記を確かめてください。",
          ],
        },
        {
          heading: "URLごとの決め方：転送する・作る・404のまま",
          paragraphs: [
            "集めたURLを1本ずつ、次の表で決めます。回数の目安はサイトの規模で変わるので、Ahrefsが例に挙げている「月10回を超える404」から始め、少なければ回数を下げてください（[Ahrefs](" + SRC.ahrefsEn + ")）。SE Rankingも訪問回数と被リンクの有無で分ける考え方を紹介していますが、筆者の経験に基づく目安だと断っています（[SE Ranking](" + SRC.serankingPlaybook + ")）。",
          ],
          table: {
            head: ["URLの様子", "例", "やること"],
            rows: [
              ["同じ中身のページが別のURLにある", "/price/ に来ているが、料金は /ryokin/ にある", "そのページへ301で転送する"],
              ["昔あったページで、後継のページがある", "リニューアル前の /menu.html", "後継のページへ301で転送する"],
              ["何度も来るが、その中身のページがない", "/faq/parking/ に毎月来るが、駐車場の説明がどこにもない", "その中身をページにする価値があるか考え、作るなら同じURLか近いURLで作る"],
              ["昔あったが、今は提供していない", "終わったサービスのページ", "404のままにして、404ページから今のサービスへ案内する"],
              ["1〜2回だけ・意味のないURL", "/abc123/ など", "何もしない（404のまま）"],
            ],
          },
          after: [
            "全部の404をトップページへ転送する設定は、AIから来た人が「探していたページがない」ことに気づけず、トップページで迷う原因になります。AIOSEOの日本語の記事も、その設定を紹介しつつ「お勧めしません」と書いています（[AIOSEO](" + SRC.aioseoJa + ")）。Googleの資料は、ページがもう存在しないときは404を返すよう書いています（[Google 検索セントラル](" + SRC.googleTroubleshoot + ")）。",
            "転送は301（恒久的な転送）を使います。Googleは301と308を強い転送の合図、302と307を弱い合図として扱います。404と410はどちらも同じ扱いで、すでに登録されているURLが4xxを返すと検索の登録から外れます（[Google の HTTP ステータスコードの説明](" + SRC.googleStatus + ")）。",
          ],
        },
        {
          heading: "WordPressの注意：似たURLへ勝手に転送される",
          paragraphs: [
            "WordPressには、404になるURLを受けたとき、投稿名が似た投稿を探して転送する仕組みがあります（バージョン2.3から）。初期設定では投稿名の部分一致で探すため、AIが作ったURLが、関係のない投稿へ転送されることがあります。404にならないので、上の方法で見つからず、来た人は「違うページ」に着きます（[WordPress 開発者リファレンス](" + SRC.wpGuess + ")）。",
            "5.5からは、この動きを変えるフィルターがあります。完全に同じ投稿名のときだけ転送する、または推測による転送をやめる、のどちらかにできます（[Make WordPress Core、2020年6月26日](" + SRC.wpGuessMake + ")）。",
          ],
          code: WP_GUESS,
          after: [
            "変える前に、存在しないURLを3つほど開いて、今どこへ転送されているかを上のcurlで確かめてください。テーマや転送のプラグインが同じことをしている場合もあります。",
          ],
        },
        {
          heading: "AIから来た人のための404ページ",
          paragraphs: [
            "404ページは、状態番号を404のまま返したうえで、来た人が次へ進める作りにします。中身が「ページが見つかりません」だけで状態番号が200のページは、Googleでソフト404として扱われます（[Google](" + SRC.googleStatus + ")）。",
          ],
          list: [
            "最初の1行で、ページが見つからないことと、どこへ行けばよいかを書く（「AIの回答から来た方は、下の一覧からお探しのページを選んでください」など）。",
            "URLの語でサイト内を検索した結果を出す。Mueller氏も、URLをサイト内検索の言葉として使う案に触れています（[Search Engine Journal](" + SRC.mueller + ")）。",
            "よく聞かれる事実のページへのリンクを置く：料金、営業時間、アクセス、予約、問い合わせ。",
            "検索窓と、ふだんと同じメニュー・フッターを残す。",
            "問い合わせのリンクと電話番号を置く。AIから来た人は、もともと問い合わせの手前にいることが多いため。",
          ],
          code: PAGE_404,
          after: [
            "ブロックテーマでは「外観 → エディター → テンプレート → 404」で同じ要素（検索、リンクの一覧）を置けます。上のコードはクラシックテーマの子テーマの例です。入れたあと、存在しないURLを開いて、状態番号が404のままであることをcurlで確かめてください。",
          ],
        },
        {
          heading: "正しいURLをAIに読みやすく公開しておく",
          paragraphs: [
            "AIが正しいURLを使うかどうかはAIの側で決まりますが、正しいURLを読みやすい形で公開しておくことはできます。",
          ],
          list: [
            "サイトマップを最新にし、転送元のURLを載せない。",
            "料金・営業時間・予約など、よく聞かれる事実のページのURLを短く、わかりやすくする（URLを変えるなら転送を必ず設定する）。",
            "llms.txtに、主なページのタイトルと今のURLを並べる（[llms.txtの書き方](/guide/llms-txt)）。",
            "ポータルサイトや地図サービスに載っている自社サイトのURLが古くないか確かめる。",
          ],
          after: [
            "Nurevo の無料プラグイン（WordPress用）は、/llms.txt の「Pages」の欄に、公開中の固定ページと投稿を、更新の新しい順に最大30件、WordPressが今使っているURLで書き出します。投稿や設定を変えると作り直されるので、URLを変えたあとに古いURLが残りません。ページごとに llms.txt から外すこともできます。なお、Nurevo には404の記録や転送の設定の機能はないため、転送はSEOプラグインやサーバーの設定で行ってください。",
          ],
        },
        {
          heading: "月1回の点検のチェックリスト",
          list: [
            "AIのサイトから来て404になったURLの一覧を、同じ方法で集めた。",
            "回数の多いURLから、転送・作る・404のままを決めて、表に日付と理由を書いた。",
            "転送したURLをcurlで開き、301と転送先が正しいことを確かめた。",
            "存在しないURLを開いて、404ページが状態番号404を返すことを確かめた。",
            "WordPressの推測による転送が、関係のないページへ送っていないことを確かめた。",
            "404ページに、検索・主なページへのリンク・問い合わせ先がある。",
            "サイトマップとllms.txtに、転送元や消したURLが残っていない。",
            "Search Consoleの「ページ」のレポートで、ソフト404が増えていない。",
          ],
        },
      ],
      faqs: [
        { q: "AIから来た404は、放っておいても問題ありませんか？", a: "数が少なければ急ぐ必要はありません。ただ、同じURLに何度も来ている場合は、AIの回答に繰り返し載っている可能性があります。月に1回一覧を見て、回数の多いものから決めてください。" },
        { q: "AIに「そのURLは間違いです」と伝える方法はありますか？", a: "多くのAIには回答への評価やフィードバックのボタンがありますが、それで直るとは限りません。自分のサイトでできるのは、来た人を正しいページへ通すことと、正しいURLを読みやすく公開しておくことです。" },
        { q: "404と410はどちらがよいですか？", a: "Googleは、429を除く4xxをすべて同じに扱うと説明しています。どちらでも構いません。大切なのは、存在しないページで200を返さないことと、404ページから次のページへ進めることです。" },
        { q: "存在しないURLへのアクセスのために、新しいページを作るべきですか？", a: "その中身を知りたい人が実際にいて、自社が答えられる内容なら作る価値があります。AIが作ったURLだからという理由だけで、中身の薄いページを作るのはおすすめしません。" },
        { q: "GA4で参照元が「(direct)」になっているアクセスはAIからですか？", a: "わかりません。アプリからのアクセスなどでは参照元が残らないことがあり、AIからのものかどうか区別できません。この記事の方法は、参照元が残っているアクセスだけを数えます。" },
        { q: "転送を増やすとサイトが遅くなりませんか？", a: "数十件の転送で目に見えて遅くなることはまずありませんが、転送が何段にも続く（AからB、BからC）形は避けてください。転送先はいつも最終のページにします。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "AIがあなたのサイトをどう読むか、無料で確かめる",
        body: "登録なしでURLを入れるだけで、構造化データ・llms.txt・AIクローラーの許可の状態がわかります。WordPressなら、無料のプラグインで足りない事実と今のURLの一覧を足せます。",
        label: "無料でAI読み取り診断をする",
        href: "/check",
        secondary: { label: "無料のプラグインを入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの商標です。Google、Gemini、Google Analytics、Search ConsoleはGoogle LLCの商標です。Microsoft、CopilotはMicrosoft Corporationの商標です。Perplexity、Claude、Ahrefs、SE Ranking、Rank Math、AIOSEO、WordPressなどの名称は各社の商標です。Nurevo はこれらの企業と提携・推奨の関係にありません。",
    },
    en: {
      title: "Fixing 404s from ChatGPT and Other AI Links | Nurevo",
      description: "When ChatGPT, Perplexity or Gemini send visitors to URLs on your site that do not exist: find them in GA4 and logs, decide per URL, fix WordPress, improve the 404 page.",
      h1: "When AI assistants link to pages that don't exist: how to find those 404s, decide what to do with each URL, and build a 404 page that works",
      lead: "ChatGPT, Perplexity and other AI assistants sometimes put a plausible-looking or outdated URL from your site in their answers, and the people who click it land on a 404. The fix has three parts: collect, once a month, the URLs that arrived from an AI site and returned 404; decide for each one whether to 301-redirect it to a close page, create the content, or leave it as a 404; and make your 404 page one that lets a visitor from an AI answer carry on. Redirecting every 404 to the home page is not recommended.",
      intro: [
        "Written 18 December 2026 (JST). This guide is for business owners and the people who run their websites. Planning URL changes during a redesign is covered in [AI search and site redesigns](/guide/site-renewal-ai-search); this page deals with URLs an AI made up or remembers wrongly.",
        "AI answers change by day and by wording, and the same question does not always produce the same URL. Nothing here guarantees that an AI will cite your correct URLs, but you can make sure visitors arriving from an AI answer don't hit a dead end.",
      ],
      sections: [
        {
          heading: "What the popular articles leave out",
          paragraphs: [
            "On 18 December 2026 we read 16 top-ranking articles in English and Japanese for searches such as \"ChatGPT 404\" and \"AI hallucinated URLs\". The English pieces are strong on numbers and on the idea of redirecting useful URLs; the Japanese results are mostly a translation of the Ahrefs study and generic WordPress 404 tutorials. Across both, these points were missing:",
          ],
          table: {
            head: ["Missing", "Why it matters"],
            rows: [
              ["One filter for all AI assistants", "Filtering on \"ChatGPT\" alone misses 404s that came from Perplexity or Gemini"],
              ["Finding them in server logs", "Sites without GA4, or without GA4 on the 404 page, see nothing"],
              ["WordPress silently redirecting to a similar URL", "The request never becomes a 404, so the problem stays hidden while visitors land on an unrelated page"],
              ["Worked examples for each decision", "\"Redirect if a relevant page exists\" does not help with the borderline URLs"],
              ["How to build the 404 page in WordPress", "\"Make a helpful 404 page\" with no implementation"],
            ],
          },
        },
        {
          heading: "How often do AI assistants send people to missing pages?",
          paragraphs: [
            "Ahrefs looked at 16 million URLs and measured the share of URLs clicked from AI assistants that were 404s: ChatGPT 1.01%, Claude 0.58%, Copilot 0.34%, Perplexity 0.31%, Gemini 0.21% and Mistral 0.12%, against 0.15% for URLs reached from Google Search. On average the assistants sent visitors to 404s about 2.87 times as often as Google ([Ahrefs, 2 Sep 2025](" + SRC.ahrefsEn + ")). Ahrefs itself calls it \"not a perfect test\": a 404 was detected from the page title.",
            "SE Ranking checked 159,949 URLs that ChatGPT cited across 100,000 prompts and found 404 rates of 1.22% for ChatGPT, 0.87% for Google's AI Mode, 0.65% for organic results and 0.56% for AI Overviews ([SE Ranking, 19 Dec 2025](" + SRC.seranking + ")).",
            "The percentages are small, but someone clicking through from an AI answer has already decided they want to see that page of your business. Stopping them with a bare error loses them just before an enquiry or a booking. Google's John Mueller suggested starting with a good 404 page and collecting data before spending much effort ([Search Engine Journal, 17 Mar 2025](" + SRC.mueller + ")).",
          ],
        },
        {
          heading: "Why AI assistants cite URLs that don't exist",
          list: [
            "They assemble a plausible URL: just as with text, a model can build a path such as /menu/ or /pricing/ from the pattern of your other URLs.",
            "They remember an old URL: addresses from before a redesign or a permalink change survive in training data and in other sites' links.",
            "They are one character off: a trailing slash, letter case, the encoding of non-English characters or a missing category segment.",
            "Another site links wrongly: a directory or blog published the wrong address and the AI uses it as a source.",
          ],
          after: [
            "Whatever the cause, what you can do on your own site is the same: route the visitor to the right page, and publish your correct URLs in a form that is easy to read.",
          ],
        },
        {
          heading: "Finding the 404s that came from AI assistants",
          paragraphs: [
            "There are three ways. Pick the one that suits your site and use the same one every month.",
          ],
          table: {
            head: ["Method", "Best for", "What to do", "Watch out for"],
            rows: [
              ["GA4", "Sites where GA4 also runs on the 404 page", "In Explore, use Page title and Page path as rows, filter Session source / medium with the regex below, then narrow to your 404 page title", "The 404 title depends on the theme; open a missing URL first to see it"],
              ["Server access logs", "Hosting that lets you download logs", "Count lines that contain both a 404 and an AI referrer", "Visits that carry no referrer cannot be counted"],
              ["WordPress 404 log", "Sites with an SEO plugin", "Rank Math's 404 Monitor shows the referrer in Advanced mode ([Rank Math](" + SRC.rankmath + ")); AIOSEO also has a 404 log", "Logs grow the database; set a retention period"],
            ],
          },
          code: FIND_EN,
          after: [
            "For GA4, Practical Ecommerce describes filtering Pages and screens to sources containing \"ChatGPT\" and then searching for the 404 page title ([Practical Ecommerce, 22 Sep 2025](" + SRC.practical + ")). Here the referrers are combined in one regex so the other assistants show up too. Services sometimes change how they appear as a source, so if nothing matches, check the actual names in GA4's source list.",
          ],
        },
        {
          heading: "Deciding per URL: redirect, create, or leave the 404",
          paragraphs: [
            "Go through the list one URL at a time with the table below. The right threshold depends on your traffic: start with Ahrefs' example of 404s with more than 10 visits a month and go lower if you see fewer ([Ahrefs](" + SRC.ahrefsEn + ")). SE Ranking also sorts URLs by visits and backlinks, while noting that its thresholds are the author's own rule of thumb ([SE Ranking](" + SRC.serankingPlaybook + ")).",
          ],
          table: {
            head: ["What the URL looks like", "Example", "What to do"],
            rows: [
              ["The same content lives at another URL", "Visitors hit /pricing/ but prices are at /plans/", "301-redirect to that page"],
              ["An old page with a successor", "/menu.html from before the redesign", "301-redirect to the successor"],
              ["Requested again and again, but the content does not exist", "/faq/parking/ every month, with parking explained nowhere", "Decide whether the content is worth a page; if so, create it at that URL or a close one"],
              ["An old page for something you no longer offer", "A discontinued service", "Leave the 404 and point to current services from the 404 page"],
              ["One or two hits, or a meaningless path", "/abc123/", "Nothing (leave the 404)"],
            ],
          },
          after: [
            "Redirecting every 404 to the home page leaves visitors from an AI answer unaware that the page they wanted is not there, and lost on the home page. AIOSEO, which offers such a switch, says in its own article that it does not recommend it ([AIOSEO](" + SRC.aioseoJa + ")). Google's documentation says to return a 404 when a page no longer exists ([Google Search Central](" + SRC.googleTroubleshoot + ")).",
            "Use 301 (permanent) redirects. Google treats 301 and 308 as strong signals and 302 and 307 as weak ones. All 4xx codes except 429 are handled the same way, so 404 and 410 are equivalent, and indexed URLs that return a 4xx are dropped from the index ([Google, HTTP status codes](" + SRC.googleStatus + ")).",
          ],
        },
        {
          heading: "WordPress: redirects to a similar URL you never set up",
          paragraphs: [
            "When WordPress receives a URL that would be a 404, it looks for a post with a similar slug and redirects there (since version 2.3). By default it matches part of the slug, so a made-up URL can be sent to an unrelated post. Because it never becomes a 404, the methods above don't find it and the visitor simply lands on the wrong page ([WordPress developer reference](" + SRC.wpGuess + ")).",
            "Since 5.5, filters let you change this: redirect only on an exact slug match, or stop the guessing altogether ([Make WordPress Core, 26 Jun 2020](" + SRC.wpGuessMake + ")).",
          ],
          code: WP_GUESS_EN,
          after: [
            "Before changing it, open three missing URLs and check with the curl command above where they go today. A theme or a redirect plugin may be doing the same thing.",
          ],
        },
        {
          heading: "A 404 page for visitors coming from an AI answer",
          paragraphs: [
            "Keep returning status 404, and give visitors a way forward. A page that only says \"not found\" but returns 200 is treated by Google as a soft 404 ([Google](" + SRC.googleStatus + ")).",
          ],
          list: [
            "Say in the first line that the page is missing and where to go (for example: \"If you came from an AI answer, pick the page you need from the list below\").",
            "Show site search results for the words in the URL. Mueller also mentioned using the URL as a site-search query ([Search Engine Journal](" + SRC.mueller + ")).",
            "Link the pages people most often ask about: prices, opening hours, directions, booking, contact.",
            "Keep the search box and the usual menu and footer.",
            "Show the contact link and phone number; visitors from AI answers are often one step away from getting in touch.",
          ],
          code: PAGE_404_EN,
          after: [
            "In a block theme you can place the same elements (search, a list of links) under Appearance → Editor → Templates → 404. The code above is for a child theme of a classic theme. Afterwards, open a missing URL and confirm with curl that the status is still 404.",
          ],
        },
        {
          heading: "Publish your correct URLs where AI can read them",
          paragraphs: [
            "Whether an assistant uses your correct URL is up to the assistant, but you can publish the correct URLs in a readable form.",
          ],
          list: [
            "Keep the sitemap current and leave redirected URLs out of it.",
            "Keep the URLs of frequently asked pages (prices, hours, booking) short and clear, and always add a redirect if you change one.",
            "List your main pages with their current URLs in llms.txt ([how to write llms.txt](/guide/llms-txt)).",
            "Check that directories and map listings link to your current URLs.",
          ],
          after: [
            "Nurevo's free WordPress plugin writes the \"Pages\" section of /llms.txt from your published pages and posts, up to 30 of them, most recently updated first, each with the URL WordPress uses now. The file is rebuilt when posts or settings change, so an old URL does not linger after you change one, and you can leave any page out of llms.txt. Nurevo does not log 404s or manage redirects, so set redirects in your SEO plugin or server.",
          ],
        },
        {
          heading: "Monthly checklist",
          list: [
            "Collected the URLs that came from an AI site and returned 404, with the same method as last month.",
            "Decided redirect, create or leave for the most frequent ones, and recorded the date and reason.",
            "Opened each redirected URL with curl and confirmed a 301 to the right target.",
            "Opened a missing URL and confirmed the 404 page returns status 404.",
            "Confirmed WordPress's slug guessing is not sending visitors to unrelated pages.",
            "The 404 page has search, links to key pages and contact details.",
            "No redirected or removed URLs remain in the sitemap or llms.txt.",
            "Soft 404s are not increasing in Search Console's Pages report.",
          ],
        },
      ],
      faqs: [
        { q: "Can I just ignore 404s from AI assistants?", a: "If there are only a few, there is no rush. If the same URL keeps getting visits, it may be appearing in AI answers repeatedly. Review the list monthly and handle the most frequent ones first." },
        { q: "Can I tell the AI that a URL is wrong?", a: "Most assistants have a feedback button on answers, but that does not guarantee a fix. What you control is routing visitors to the right page and publishing your correct URLs clearly." },
        { q: "Should I return 404 or 410?", a: "Google says it treats all 4xx codes except 429 the same, so either works. What matters is not returning 200 for missing pages and giving visitors a way forward from the 404 page." },
        { q: "Should I create a page for a URL an AI invented?", a: "Only if people really want that content and you can answer it well. Creating a thin page just because an AI made up the URL is not recommended." },
        { q: "Is \"(direct)\" traffic in GA4 coming from AI?", a: "You can't tell. Visits from apps, for example, may carry no referrer, so they can't be attributed. The methods here only count visits whose referrer was kept." },
        { q: "Will lots of redirects slow the site down?", a: "A few dozen redirects rarely make a visible difference, but avoid chains (A to B, then B to C). Always point a redirect at the final page." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your site, for free",
        body: "No sign-up: enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free plugin adds the missing facts and a list of your current URLs.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Try the free plugin", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI. Google, Gemini, Google Analytics and Search Console are trademarks of Google LLC. Microsoft and Copilot are trademarks of Microsoft Corporation. Perplexity, Claude, Ahrefs, SE Ranking, Rank Math, AIOSEO, WordPress and other names are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
