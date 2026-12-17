// Content page (all industries, owner side): what to do with pages about ended
// services, discontinued products and old announcements so that AI answers do not
// pick up facts that are no longer true: keep with an "ended" note, redirect, or
// delete. Separate from campaign-pages-ai-search (offers with an end date),
// agency-content-refresh-service (agencies reviewing blog posts),
// agency-time-limited-facts-review (agency register of expiring facts),
// site-renewal-ai-search (redesigns and domain moves) and
// website-chatbot-answers-ai-search (the bot on your own site).
//
// Written 2026-12-17 20時 (JST).
//
// Product facts (readme.txt and nurevo-webmcp.php): /llms.txt lists the 30 most
// recently MODIFIED published posts and pages, so saving an old page can bring it
// back into the list; a page can be left out of llms.txt; drafts and trashed posts
// are not listed; typed values are never overwritten; the free AI check asks
// Perplexity three questions a month for connected sites. Nurevo does not create
// redirects and does not find old pages.
//
// Outside facts, read 2026-12-17 unless noted:
// - Google "Troubleshoot crawling errors" (ja 2026-12-01, en 2026-12-07): 404 or
//   410 for removed pages, redirect only to an equivalent page, home page
//   redirects are soft 404, do not block 404 URLs in robots.txt, remove from
//   sitemap, 410 generally leads to less frequent crawling, no harm to the site.
// - Google Removals tool help: about six months; 404/410, password or noindex to
//   make it permanent; non-HTML files should be completely removed from the server.
// - UK DBT blog (2026-04-20): 150 pages, £40/£13 vs £124/£100, redirect not banner.
// - GOV.UK withdraw/unpublish guidance: explanation templates (paraphrased).
// - Ahrefs (2025-09-02), SE Ranking (2025-12-19): broken links in AI answers.
// - iMark Infotech (2026-12-14): second-hand report of one site's pruning.
// - WordPress: wp_old_slug_redirect (301, not for hierarchical types),
//   redirect_guess_404_permalink (prefix match on the slug), post statuses.
// Not read (permission pending): OpenAI publisher FAQ, Google product snippet
// docs. So how ChatGPT treats noindex and schema.org/Discontinued are not stated.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";

const SRC = {
  g404: "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors",
  g404Ja: "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors?hl=ja",
  removals: "https://support.google.com/webmasters/answer/9689846?hl=en",
  dbt: "https://digitaltrade.blog.gov.uk/2026/04/20/how-were-preventing-ai-misinformation-at-dbt/",
  govuk: "https://guidance.publishing.service.gov.uk/publish-update-retire-content/standard-content-types/withdraw-unpublish-standard",
  ahrefs: "https://ahrefs.com/blog/how-often-do-ai-assistants-hallucinate-links",
  seranking: "https://seranking.com/blog/broken-links-in-chatgpt/",
  imark: "https://www.imarkinfotech.com/deleting-old-blog-posts-cost-ai-visibility-but-not-clicks-what-that-tells-you/",
  oldSlug: "https://developer.wordpress.org/reference/functions/wp_old_slug_redirect/",
  guess: "https://developer.wordpress.org/reference/functions/redirect_guess_404_permalink/",
  guessPost: "https://make.wordpress.org/core/2020/06/26/wordpress-5-5-better-fine-grained-control-of-redirect_guess_404_permalink/",
};

const NOTE_JA = `【題名】出張着付けサービス（2026年9月30日で終了しました）

【冒頭】
出張着付けは、2026年9月30日の受付分で終了しました。
新しいお申し込みは受け付けていません。
店内での着付けは続けています。料金と予約は「店内着付け」をご覧ください。
終了前に予約された方の変更は、○○-○○○○-○○○○で承ります。

【その下】
以下は、終了前の案内の記録です（当時の料金や時間は削除しました）。`;

const NOTE_EN = `Title: Home kimono dressing (ended 30 September 2026)

Opening lines:
We stopped taking bookings for home kimono dressing on 30 September 2026.
New requests are not accepted.
Dressing at our shop continues. See "In-shop dressing" for prices and booking.
If you booked before the service ended, call [phone number] to make changes.

Below that:
The text below is kept as a record. Old prices and hours have been removed.`;

const CURL = `curl -I https://example.com/old-service/

HTTP/2 200   → the page is still live
HTTP/2 301   → redirected; check the "location:" line
HTTP/2 404   → gone (410 is also fine)`;

const CURL_JA = `curl -I https://example.com/old-service/

HTTP/2 200   → まだ公開されている
HTTP/2 301   → 転送されている。「location:」の行で行き先を見る
HTTP/2 404   → なくなっている（410 でもよい）`;

const LOG_JA = `URL：/old-service/
中身：出張着付けの案内（2026年9月30日で終了）
まだ必要な人：終了前に予約した方（2027年3月まで）
代わりのページ：なし（店内着付けは別のサービス）
判断：残す（終了の注記を入れる）
直した場所：題名、冒頭、料金表の削除、メニュー、よくある質問
llms.txt：外した
状態の確認：200（○月○日）
次に見直す日：2027年4月1日 → 404 にする予定`;

const LOG_EN = `URL: /old-service/
What it is: home kimono dressing (ended 30 September 2026)
Who still needs it: people who booked before it ended (until March 2027)
Equivalent page: none (in-shop dressing is a different service)
Decision: keep, with an "ended" note
Changed: title, opening lines, price table removed, menu, FAQ
llms.txt: left out
Status checked: 200 ([date])
Review again: 1 April 2027, then return 404`;

export default {
  slug: "old-pages-discontinued-services-ai-search",
  targetQueries: [
    "終了したサービス ページ 削除 残す",
    "古いお知らせ ホームページ 消すべきか",
    "AI 古い情報 ホームページ 答える",
    "discontinued service page keep or delete",
    "old web pages AI search outdated information",
    "should I redirect or 404 old pages",
  ],
  related: ["fix-business-listings-ai-search", "pricing-page-ai-search", "sitemap-lastmod-indexnow-ai-search", "site-renewal-ai-search", "business-hours-holidays-ai-search"],
  locales: {
    ja: {
      title: "終わったサービス・古いお知らせは残す？消す？AI検索対策 | Nurevo",
      description: "終わったサービスや古いお知らせのページを、残す・転送する・消すのどれにするかの決め方。AIに古い情報を答えさせない注記の文例、WordPressの落とし穴、確認の手順をまとめました。",
      h1: "終わったサービス・古いお知らせのページは残す？消す？AIに古い情報を答えさせない決め方",
      lead: "まだ必要とする人がいるページは、題名と冒頭に「終了しました」と日付を書いて残します。同じ用が足りる後継のページがあれば、そこへ301で転送します。どちらでもなければ消して、404か410を返します。避けたいのは、何も書かずに公開し続けることと、消したページを全部トップページへ転送することの2つです。",
      intro: [
        "作成日：2026年12月17日（JST）。対象は、サービスの終了、商品の廃番、古いお知らせがサイトに残っている店舗・会社です。Google と WordPress の仕様は同じ日に公式ページで確かめました。",
        "期間の決まったセールは扱いません。また、地図や口コミサイトなど外の情報が古い場合は、[AIの回答にある店舗情報の誤りを直す手順](/guide/fix-business-listings-ai-search)を先に読んでください。",
      ],
      sections: [
        {
          heading: "誰も見ていない古いページでも、AIは拾うことがある",
          paragraphs: [
            `分かりやすい実例が、英国のビジネス・貿易省が2026年4月に公開した記事にあります。非営利の法人の設立費用を調べたところ、Google のAIによる概要は、郵送40ポンド・オンライン13ポンドと答えました。実際は、2026年2月1日から郵送124ポンド・オンライン100ポンドです。同省は、手入れされず使われてもいない政府サイトのページから、AIが情報を拾ったと説明しています（[英国ビジネス・貿易省](${SRC.dbt})、英語）。`,
            "正しいページは別にありました。それでも、古いページが公開されたままだったために、間違いが起きています。つまり「正しいページを作ったから大丈夫」とは言えません。",
            "同省はその後、5年間更新がなく、5年間の閲覧が11回未満で、担当者もいないといった条件に合う150ページを見つけ、別のページへ転送しました。「撤回しました」という帯を付ける方法は選ばなかったそうです。利用者が帯を読み飛ばすのを調査で見てきたことと、AIに拾わせないことを確実にしたかったことが理由です。",
          ],
          after: [
            "これは転送した後にAIの答えがどう変わったかを測った報告ではありません。ただ、「見られていないから放っておいてよい」とは言えないことと、注記だけでは足りない場合があることは、小さなサイトにも当てはまります。",
          ],
        },
        {
          heading: "3つの質問で決める",
          paragraphs: ["1ページずつ、上から順に答えます。最初に「はい」になったところで決まりです。"],
          table: {
            head: ["質問", "「はい」なら", "例"],
            rows: [
              ["まだ必要とする人がいるか", "残す。題名と冒頭に終了を書く", "廃番商品の説明書、保証の条件、終了前に予約した人への案内"],
              ["同じ用が足りるページが今あるか", "そのページへ301で転送する", "名前だけ変わったコース、新しい型番、統合した2つの案内"],
              ["どちらも「いいえ」", "消して404か410を返す", "何年も前の臨時休業のお知らせ、やめたサービス、終わった採用情報"],
            ],
          },
          after: [
            "2つ目の「同じ用が足りる」は厳しめに見ます。出張サービスをやめて店内だけにしたなら、店内のページは後継ではありません。転送すると、出張を探していた人は、やめたことを知らないまま別のページに着きます。",
            "迷ったら残すほうを選び、見直す日を決めます。消したページを元に戻すより、残したページを後で消すほうが簡単です。",
          ],
        },
        {
          heading: "ページの種類ごとの目安",
          table: {
            head: ["ページ", "おすすめ", "気をつけること"],
            rows: [
              ["終了したサービス", "しばらく残す → 404", "料金表と予約ボタンを先に外す"],
              ["廃番の商品", "説明書や部品が要るなら残す。後継機があれば案内する", "在庫と価格を出し続けない"],
              ["名前を変えたサービス", "新しいページへ301", "新しいページに「旧○○」と1行書く"],
              ["古い料金改定のお知らせ", "料金ページへ案内し、古い金額を消す", "「改定前」「改定後」の表が残ると、どちらも拾われうる"],
              ["過去の臨時休業・年末年始", "消す、または年を題名に入れて残す", "「12月30日〜1月3日休業」だけでは、どの年か分からない"],
              ["沿革・受賞・プレスリリース", "残す", "当時の記録だと分かる日付を本文に書く"],
              ["退職した担当者の紹介", "消すか、一覧へ301", "本人との取り決めも確かめる"],
              ["古いPDFの料金表", "ファイルごと消す", "リンクを外すだけではURLが残る"],
            ],
            caption: "目安です。契約や法律で掲載・保存が必要なページは、先に担当の専門家に確かめてください。",
          },
        },
        {
          heading: "残すとき：題名と冒頭に書く（文例）",
          paragraphs: [
            "AIは、ページの一部だけを抜き出して使うことがあります。ページの下のほうに小さく「終了しました」と書いても、抜き出された部分には入りません。次の4つを、題名と冒頭の文章に書きます。",
          ],
          list: [
            "何が終わったか（サービスの名前を省略しない）",
            "いつ終わったか（年を入れる）",
            "今はどうすればよいか（代わりのページ、またはないこと）",
            "終了前のお客様の連絡先",
          ],
          code: NOTE_JA,
          after: [
            "内容は架空の例です。大事なのは、注記を足すだけで終わらせず、古い料金・時間・予約ボタンを本文から取り除くことです。「終了しました」の下に「8,800円、所要60分」と残っていれば、その行だけが使われることもありえます。",
            `英国政府のサイトの担当者向けの手引きにも、撤回の理由と、新しいページの名前とリンクを書く説明文のひな形が載っています（[GOV.UK の手引き](${SRC.govuk})、英語）。画像の帯に書くのではなく、文字で書いてください。`,
          ],
        },
        {
          heading: "転送するとき：後継のページに1行足す",
          paragraphs: [
            `Google は、同等の代わりのページがあるときだけ転送するよう案内しています。消したページをトップページなどへ転送すると、soft 404（中身がないのと同じ扱い）とみなします（[Google 検索セントラル](${SRC.g404Ja})、2026年12月1日更新）。`,
            "見落としやすいのは、転送すると「終わった」「名前が変わった」という説明が消えることです。古い名前で聞いた人に、AIが答える材料がなくなります。後継のページの本文に、次のような1行を足しておきます。",
          ],
          list: [
            "「『はじめてコース』は、2026年4月1日に『体験コース』へ名前を変えました。内容は同じです。」",
            "「AB-100 は2026年6月で販売を終え、後継機は AB-200 です。AB-100 の替え刃は引き続き販売しています。」",
          ],
        },
        {
          heading: "消すとき：404と410はどちらでもよい",
          list: [
            `Google は、代わりのないページには404か410を返すよう案内しています。登録から外れるという点では同じ扱いで、410のほうがその後の巡回は一般に少なくなります（[Google 検索セントラル](${SRC.g404})、英語版、2026年12月7日更新）。WordPress の標準は404なので、わざわざ410にする設定を足さなくても困りません。`,
            "404が増えてもサイト全体の評価は下がらない、と同じページに書かれています。Search Console に404が並んでも、意図して消したものなら直す必要はありません。",
            "robots.txt で止めないでください。止めると、Google はそのページがなくなったことを確かめられません。",
            "サイトマップ、メニュー、ほかのページからのリンクは外します。",
            `急いで検索結果から隠したいときは、Search Console の削除ツールがあります。ただし効果は約6か月で、Google だけが対象です。続けて隠すには、404・410を返す、パスワードをかける、noindex を入れるのどれかが必要です。PDFなどのファイルは、サーバーから完全に消すよう案内しています（[Search Console ヘルプ](${SRC.removals})、英語）。`,
          ],
          after: [
            "noindex は、「サイトに来た人には見せたいが、検索には出したくない」ページ向けです。Google のAIの機能は検索に登録されたページを使うので、noindex のページは出典になりません（[Google のAIによる概要の条件](/guide/google-ai-overviews-citations)）。ほかのAIが noindex をどう扱うかは、今回は公式の説明を確かめられませんでした。確実に古い情報をなくしたいなら、本文から消すのがいちばんです。",
          ],
        },
        {
          heading: "WordPressで起きやすい3つの落とし穴",
          paragraphs: ["ここは、読み比べた記事のどれにも説明がなかった部分です。次の1行は、1つ目の落とし穴を止める設定です。使う前に、表の下の注意を読んでください。"],
          table: {
            head: ["落とし穴", "何が起きるか", "対策"],
            rows: [
              [`推測による転送（[公式](${SRC.guess})）`, "消したページのURLを開くと、WordPress が似たURLのページを探して転送することがある。標準では「前半が同じ」なら当てはまる。/course/ を消したら /course-kids/ に飛ぶ、など", "消した後に必ずURLを開く。違うページに飛ぶなら、転送のプラグインで行き先を決めるか、推測を止める"],
              [`固定ページのURL変更（[公式](${SRC.oldSlug})）`, "投稿は、URLの末尾を変えても古いURLから自動で301になる。固定ページのような親子関係を持つ種類は、この仕組みの対象外", "固定ページのURLを変えたら、転送を自分で設定する"],
              ["保存すると「新しいページ」になる", "終了の注記を入れて保存すると、更新日が今日になる。更新の新しい順に並べる一覧や llms.txt では、終わったページが上に来ることがある", "注記を入れた後、一覧と llms.txt を見て、要らなければ外す"],
            ],
          },
          code: "add_filter( 'do_redirect_guess_404_permalink', '__return_false' );",
          after: [
            `推測による転送を止めるには、WordPress 5.5 で入ったフィルターを使い、上の1行を子テーマの functions.php などに書きます（[WordPress 開発チームの説明](${SRC.guessPost})、英語）。サイト全体に効き、今まで偶然うまく転送されていたURLも404になります。1〜2ページのことなら、行き先を個別に決めるほうが安全です。`,
            "「下書きに戻す」も、訪問者から見れば公開をやめたのと同じです。文章は管理画面に残るので、消す前の様子見に使えます。ただし、ページに貼っていたPDFや画像は、メディアに残っている限りURLで開けます。",
          ],
        },
        {
          heading: "作業の手順（最初は10ページだけ）",
          list: [
            "古い事実を書き出す。やめたサービス名、廃番の型番、前の料金、前の住所や電話番号、退職した人の名前。",
            "管理画面の投稿・固定ページ・メディアの検索で、その言葉を1つずつ探す。見つかったURLを表に書く。",
            "ChatGPT や Perplexity に「（店名）の（やめたサービス名）はいくら？」と聞き、出典に自社のURLが出たら、表の一番上に置く。",
            "Search Console とアクセス解析で、今も見られているか、ほかのサイトからリンクされているかを見る。",
            "お金・安全・契約・場所に関わるものから10ページを選び、3つの質問で決める。",
            "直して、キャッシュを消し、ログアウトした画面と下のコマンドで確かめる。",
            "同じ言葉でもう一度サイトの中を検索し、残りがないかを見る。",
          ],
          code: CURL_JA,
          after: [
            "Mac のターミナルや Windows のコマンドプロンプトで使えます。難しければ、ログアウトしたブラウザで開き、見えているURLが変わったか、「見つかりません」と出るかを見るだけでも、多くの間違いに気づけます。",
          ],
        },
        {
          heading: "記録のひな形",
          paragraphs: ["後で「なぜ残したのか」が分かるように、1ページにつき1つ残します。内容は架空の例です。"],
          code: LOG_JA,
        },
        {
          heading: "消す前に知っておきたい数字",
          list: [
            `AIの答えには、すでにないページへのリンクが混ざります。Ahrefs の調査（2025年9月）では、ChatGPT からのクリックの1.01%が404のページに着き、Google 検索からは0.15%でした（[Ahrefs](${SRC.ahrefs})、英語）。原因には、AIが作り出したURLのほか、以前はあったのに転送なしで消されたページも挙げられています。`,
            `SE Ranking の調査（2025年12月）では、ChatGPT が引用した145,463件のURLのうち、404は1.22%でした（[SE Ranking](${SRC.seranking})、英語）。`,
            `まとめて消すと、AIの画面での表示が減ることもあります。ロンドンのある会社では、ブログの整理の前後で、Google のAI機能での表示が1日1,535回から591回に減り、検索からのクリックは235回から268回に増えました（[iMark Infotech が紹介した事例](${SRC.imark})、英語）。1社だけの、人づての数字です。`,
          ],
          after: [
            "ここから言えるのは、「古いから」だけで消さないことです。今も正しく、質問に答えているページは、日付が古くても残します。消す理由は、古さではなく、事実が違っていることです。",
            "消したURLに今も人が来ているなら、404のページにも手を入れます。今あるサービスの一覧、電話番号、サイト内の検索を置くと、AIのリンクから来た人が行き止まりになりません。このとき、表示は案内でも、返す番号は404のままにします。",
          ],
        },
        {
          heading: "直した後、AIの答えはいつ変わるか",
          paragraphs: [
            "決まった日数はありません。それぞれのAIが読み直す時期は公開されておらず、答えは日や聞き方でも変わります。直した日、1か月後、3か月後に、同じ質問を3回ずつ聞いて記録するのが現実的です。",
            "3か月たっても古い答えが続くなら、出典のURLを見ます。自社のページなら、どこかに古い事実が残っています。外のサイトなら、そちらに修正を頼みます。更新を早く知らせる方法は[サイトマップとIndexNowの記事](/guide/sitemap-lastmod-indexnow-ai-search)で説明しています。",
          ],
        },
        {
          heading: "Nurevo でできること、できないこと",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG}) は、サイトの事実を外のAIが読める形で出す無料のWordPressプラグインです。古いページを探す機能と、転送を設定する機能はありません。そこは、この記事の手順と、転送用のプラグインを使ってください。`,
          ],
          list: [
            "Nurevo が作る llms.txt には、公開中の投稿と固定ページが、更新の新しい順に30件載ります。終了の注記を入れて保存したページは、この一覧に入ってくることがあります。",
            "残すと決めたページは、編集画面の Nurevo AEO の設定で、1ページずつ llms.txt から外せます。下書きに戻したページやゴミ箱のページは載りません。",
            "設定画面に入力したサービスとよくある質問は、勝手に消えません。サービスをやめたら、ページだけでなく、設定画面の項目も消してください。",
            "接続したサイトでは、月に1回、業種と地域から作った3つの質問を Perplexity に聞き、店名やサイトが出たかを記録します。古い情報を答えていないかまでは調べないので、手順3の質問は自分で試してください。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "やめたサービス・廃番・前の料金の言葉で、サイトの中を検索した。",
            "残すページは、題名と冒頭に「何が・いつ」終わったかを書いた。",
            "残すページから、古い料金・時間・予約ボタンを取り除いた。",
            "転送先は、同じ用が足りるページだけにした。トップページへまとめて送っていない。",
            "転送先の本文に、古い名前と変わった日を1行書いた。",
            "消したURLを開き、404か410が返ること、関係のないページに飛ばないことを見た。",
            "古いPDFを、メディアのファイルごと消した。",
            "メニュー・サイトマップ・llms.txt・よくある質問からも外した。",
            "見直す日を表に書いた。",
          ],
        },
      ],
      faqs: [
        { q: "古いブログ記事は、全部消したほうがAIに評価されますか？", a: "いいえ。日付が古いだけなら消す理由になりません。今も正しい答えは残し、事実が変わったものだけを直すか消します。まとめて消した後にAIでの表示が減った例もあります。" },
        { q: "「終了しました」と書けば、残しても安全ですか？", a: "危険は減りますが、なくなりはしません。英国のビジネス・貿易省は、帯を読み飛ばす人がいることなどを理由に、注記ではなく転送を選びました。残すなら、古い金額や時間を本文から取り除くところまで行ってください。" },
        { q: "消したページは、全部トップページへ転送すればよいですか？", a: "おすすめしません。Google は soft 404 とみなすと説明しています。来た人も、探していたサービスが終わったことに気づけません。同じ用が足りるページがなければ、404か410を返します。" },
        { q: "robots.txt で古いページを止めれば、AIは読まなくなりますか？", a: "消す方法としては使えません。Google はページがなくなったことを確かめられなくなりますし、ページ自体は公開されたままです。すでに読んだ内容がすぐ消えるわけでもありません。ページを直すか、消してください。" },
        { q: "転送はいつまで残せばよいですか？", a: "[サイトのリニューアルの記事](/guide/site-renewal-ai-search)で確かめたとおり、サイトの移転について Google はできるだけ長く、一般に1年以上を勧めています。1ページだけの転送も、邪魔にならない限り残しておくのが無難です。" },
        { q: "会社の歴史や昔のお知らせも消すべきですか？", a: "記録として意味があるものは残して構いません。年の入った日付を本文に書き、今の情報のページへリンクします。今の料金や営業時間と読み違えられる部分だけを直せば十分です。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "整理したら、AIが今のページを読めるか確かめる",
        body: "URLを入れると、構造化データ・llms.txt・AIクローラーの許可の状態を無料で確認できます。登録は要りません。古いページを探す機能はないので、この記事の手順を使ってください。",
        label: "無料でAI対応をチェックする",
        href: "/check",
        secondary: { label: "WordPressに無料で入れてみる", href: WP_ORG },
      },
      footnote: "Google、Search Console、ChatGPT、Perplexity、WordPress、Ahrefs、SE Ranking、iMark Infotech、Mac、Windows は、各社の商標または名称です。Nurevo は、これらの会社や英国政府と提携しておらず、推奨も受けていません。",
    },
    en: {
      title: "Old Pages and AI Search: Keep, Redirect or Delete? | Nurevo",
      description: "Decide whether to keep, redirect or delete pages about ended services and old notices, so AI stops repeating them. Sample wording and WordPress traps.",
      h1: "Ended services and old announcements: keep, redirect or delete, so AI does not repeat outdated facts",
      lead: "If someone still needs the page, keep it and say in the title and first lines what ended and when. If another page now does the same job, redirect to it with a 301. If neither is true, delete the page and return a 404 or 410. Avoid two things: leaving the page live with no note, and sending every deleted page to your home page.",
      intro: [
        "Written 17 December 2026 (JST) for businesses whose websites still carry ended services, discontinued products or old announcements. We checked how Google and WordPress behave on their official pages the same day.",
        "Sales with a fixed end date are a separate subject. If the outdated information is on maps or review sites rather than your own pages, start with [fixing wrong business information in AI answers](/guide/fix-business-listings-ai-search).",
      ],
      sections: [
        {
          heading: "AI can pick up an old page that nobody visits",
          paragraphs: [
            `The UK's Department for Business and Trade (DBT) published a clear example in April 2026. Asked what it costs to set up a type of non-profit company, Google's AI Overview said £40 by post or £13 online. Since 1 February 2026 the real figures have been £124 and £100. DBT says the AI had drawn on an unmaintained, unused page on the government's own website ([DBT](${SRC.dbt})).`,
            "The correct page existed. The wrong answer came from an old page that was still live, so publishing the right information was not enough.",
            "DBT then found 150 pages that met a set of conditions, including no update in five years, fewer than 11 views in five years and no owner. It redirected them. It decided against a \"withdrawn\" banner for two reasons: it had seen people in user research skip past banners, and it wanted to be certain that AI bots would not pick the pages up.",
          ],
          after: [
            "The article does not measure how AI answers changed afterwards. But two lessons carry over to a small website: low traffic does not make an old page harmless, and a note alone is sometimes too little.",
          ],
        },
        {
          heading: "Decide with three questions",
          paragraphs: ["Take one page at a time and answer from the top. Stop at the first row that fits."],
          table: {
            head: ["Question", "What to do", "Examples"],
            rows: [
              ["Does anyone still need it?", "Keep it. State in the title and first lines that it has ended", "Manuals for discontinued products, warranty terms, help for people who booked before the end date"],
              ["Does another page now do the same job?", "Redirect to that page with a 301", "A course that was only renamed, a new model, two guides merged into one"],
              ["Neither?", "Delete it and return a 404 or 410", "A closure notice from years ago, a service you dropped, a filled job vacancy"],
            ],
          },
          after: [
            "Be strict about \"the same job\". If you stopped home visits and now work only at your shop, the shop page is not a replacement. A redirect would land people looking for home visits on a different service without telling them that visits have ended.",
            "When unsure, keep the page and set a date to look again. Deleting later is easier than bringing a page back.",
          ],
        },
        {
          heading: "Suggestions by type of page",
          table: {
            head: ["Page", "Suggestion", "Watch out for"],
            rows: [
              ["Ended service", "Keep for a while, then 404", "Remove the price table and booking button first"],
              ["Discontinued product", "Keep if people need manuals or parts; point to a successor if there is one", "Do not go on showing stock and price"],
              ["Renamed service", "301 to the new page", "Add a line with the former name to the new page"],
              ["Old price-change notice", "Link to the pricing page and remove the old figures", "In a \"before and after\" table, either price can be picked up"],
              ["Past holiday closures", "Delete, or keep with the year in the title", "\"Closed 30 December to 3 January\" does not say which year"],
              ["History, awards, press releases", "Keep", "Put a full date in the text so it reads as a record"],
              ["Profile of someone who has left", "Delete, or 301 to the team page", "Check what you agreed with that person"],
              ["Old PDF price list", "Delete the file itself", "Removing the link leaves the file's address working"],
            ],
            caption: "These are starting points. If a contract or law requires you to publish or keep a page, check with an adviser first.",
          },
        },
        {
          heading: "If you keep it: put the news in the title and first lines",
          paragraphs: [
            "AI tools may use only a passage from a page. A small \"no longer available\" near the bottom will not travel with that passage. Put these four facts in the title and opening text.",
          ],
          list: [
            "What ended, using the full name of the service",
            "When it ended, including the year",
            "What to do now: the alternative page, or a plain statement that there is none",
            "Who earlier customers should contact",
          ],
          code: NOTE_EN,
          after: [
            "The example is invented. The note is only half the job: also take the old prices, times and booking buttons out of the body. If \"8,800 yen, 60 minutes\" is still there under the notice, that line could be used on its own.",
            `The UK government's guidance for its web publishers includes short templates that give the reason for withdrawal and the name and link of the newer page ([GOV.UK guidance](${SRC.govuk})). Write your notice as text, not as words inside a banner image.`,
          ],
        },
        {
          heading: "If you redirect: add one line to the new page",
          paragraphs: [
            `Google says to redirect only when you have an equivalent replacement. If you send removed pages to your home page, it treats them as soft 404 errors, which means as pages that do not exist ([Google Search Central](${SRC.g404}), updated 7 December 2026).`,
            "One side effect is easy to miss. A redirect also removes the explanation that something ended or changed its name, so an AI has nothing to go on when someone asks about the old name. Add a line like one of these to the new page.",
          ],
          list: [
            "\"Our Starter Course was renamed Trial Course on 1 April 2026. The content is the same.\"",
            "\"The AB-100 was discontinued in June 2026 and replaced by the AB-200. We still sell blades for the AB-100.\"",
          ],
        },
        {
          heading: "If you delete: 404 and 410 both work",
          list: [
            `For a page with no replacement, Google says to return a 404 or 410. It treats them the same for indexing, and a 410 generally leads to less frequent crawling afterwards ([Google Search Central](${SRC.g404})). WordPress returns a 404 by default, so there is no need to add anything just to get a 410.`,
            "The same page says 404s do not harm your site's overall indexing or ranking. If Search Console lists 404s for pages you removed on purpose, you can leave them.",
            "Do not block the address in robots.txt. Google would then be unable to see that the page has gone.",
            "Remove the page from your sitemap, menus and links on other pages.",
            `If you need something out of Google's results quickly, Search Console has a Removals tool. It lasts about six months and covers only Google. To make the removal last, return a 404 or 410, add a password or use noindex. PDFs and other files should be removed from the server completely ([Search Console Help](${SRC.removals})).`,
          ],
          after: [
            "Use noindex for pages that visitors should see but search should not. Google's AI features draw on pages in its search index, so a noindexed page will not be a source there ([how AI Overviews choose sources](/guide/google-ai-overviews-citations)). We could not confirm from official documentation how other AI tools treat noindex. The surest way to retire an old fact is to take it off the page.",
          ],
        },
        {
          heading: "Three WordPress traps",
          paragraphs: ["None of the guides we compared explained these. The line of code below turns off the first one; read the caution under the table before using it."],
          table: {
            head: ["Trap", "What happens", "What to do"],
            rows: [
              [`Guessed redirects ([reference](${SRC.guess}))`, "When an address is not found, WordPress may look for a similar one and redirect there. By default it accepts any address that starts the same way: delete /course/ and visitors could land on /course-kids/", "Open the address after deleting. If it goes to the wrong page, set the destination in a redirect plugin or turn guessing off"],
              [`Changing a page's address ([reference](${SRC.oldSlug}))`, "Posts redirect automatically with a 301 when you change the last part of the address. Types with parents and children, such as Pages, are not covered", "Set up the redirect yourself when you change a Page's address"],
              ["Saving makes it look new", "Adding an \"ended\" note sets the modified date to today. Lists and llms.txt files ordered by latest update may then put the ended page near the top", "Check those lists and llms.txt after adding the note, and take the page out if you do not want it there"],
            ],
          },
          code: "add_filter( 'do_redirect_guess_404_permalink', '__return_false' );",
          after: [
            `To turn guessing off, use the filter added in WordPress 5.5, shown above, for example in your child theme's functions.php ([WordPress core team](${SRC.guessPost})). It applies to the whole site, so any address that happened to be redirected correctly will become a 404 too. For one or two pages, setting each destination is safer.`,
            "Switching a page back to draft also takes it away from visitors while keeping the text in your admin screen, which is useful while you decide. PDFs and images used on the page can still be opened at their own addresses as long as they are in the media library.",
          ],
        },
        {
          heading: "How to do it, starting with ten pages",
          list: [
            "List the old facts: services you dropped, discontinued model numbers, former prices, old addresses and phone numbers, people who have left.",
            "Search Posts, Pages and Media in your admin screen for each one. Record every address you find in a spreadsheet.",
            "Ask ChatGPT and Perplexity, \"How much is [old service] at [your business]?\" If one of your own pages appears as a source, move it to the top of the list.",
            "In Search Console and your analytics, see whether the page still gets visits or links from other sites.",
            "Pick ten pages, beginning with those about money, safety, contracts or location, and apply the three questions.",
            "Make the changes, clear the cache, then check while logged out and with the command below.",
            "Search your site for the same words again to find anything you missed.",
          ],
          code: CURL,
          after: [
            "The command works in Terminal on a Mac and in Command Prompt on Windows. If you would rather not use it, open the address in a browser while logged out. Seeing whether the address changes, or whether a \"not found\" page appears, will catch most mistakes.",
          ],
        },
        {
          heading: "A record you can copy",
          paragraphs: ["Keep one entry per page so that you can tell later why it was kept. The details are invented."],
          code: LOG_EN,
        },
        {
          heading: "Numbers worth knowing before you delete",
          list: [
            `AI answers sometimes link to pages that no longer exist. In an Ahrefs study from September 2025, 1.01% of clicked links from ChatGPT led to a 404 page, against 0.15% from Google Search ([Ahrefs](${SRC.ahrefs})). Some of those addresses were made up by the AI. Others had been real pages, removed without a redirect.`,
            `SE Ranking found in December 2025 that 1.22% of 145,463 addresses cited by ChatGPT returned a 404 ([SE Ranking](${SRC.seranking})).`,
            `Deleting many pages at once can reduce how often you appear in AI features. At one London company, daily impressions in Google's AI features went from 1,535 to 591 after a blog clean-up, while daily clicks from search rose from 235 to 268 ([case described by iMark Infotech](${SRC.imark})). That is a single company, reported second-hand.`,
          ],
          after: [
            "So age alone is not a reason to delete. Keep a page that is still correct and still answers a question, however old its date. The reason to remove a page is that its facts are wrong.",
            "If people still arrive at a deleted address, improve your 404 page. A list of current services, a phone number and a search box give visitors from AI links somewhere to go. The page can be helpful, but the status it returns must still be 404.",
          ],
        },
        {
          heading: "How long before AI answers change?",
          paragraphs: [
            "There is no fixed time. AI companies do not publish when they will re-read a given page, and answers vary by day and by wording. A practical routine is to ask the same question three times on the day of the fix, again after one month and again after three, and write down the results.",
            "If the old answer is still there after three months, look at the source it cites. If it is your own page, the old fact survives somewhere on your site. If it is another website, ask them to correct it. For ways to announce updates sooner, see [sitemaps and IndexNow](/guide/sitemap-lastmod-indexnow-ai-search).",
          ],
        },
        {
          heading: "What Nurevo does and does not do here",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG}) is a free WordPress plugin that publishes your business facts in forms outside AI tools can read. It does not find old pages or create redirects. Use the steps above and a redirect plugin for that.`,
          ],
          list: [
            "The llms.txt file Nurevo builds lists 30 published posts and pages, most recently updated first. A page you have just saved with an \"ended\" note can therefore enter the list.",
            "You can leave any page you decide to keep out of llms.txt from the Nurevo AEO panel in the editor. Drafts and pages in the trash are not listed.",
            "Services and FAQs you typed into the settings are not removed for you. When you end a service, delete it there as well as on the page.",
            "For connected sites, Nurevo asks Perplexity three questions a month based on your type of business and area, and records whether your business or site appeared. It does not check for outdated facts, so ask the question in step 3 yourself.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "You searched the site for dropped services, discontinued models and former prices.",
            "Pages you kept say in the title and first lines what ended and when.",
            "Old prices, times and booking buttons are gone from those pages.",
            "Redirects go only to pages that do the same job, not to the home page in bulk.",
            "The new page mentions the former name and the date it changed.",
            "You opened each deleted address and saw a 404 or 410, not an unrelated page.",
            "Old PDFs are deleted from the media library, not just unlinked.",
            "Menus, sitemap, llms.txt and FAQs no longer point to removed pages.",
            "Each page you kept has a review date.",
          ],
        },
      ],
      faqs: [
        { q: "Will AI rate my site better if I delete all my old blog posts?", a: "No. An old date alone is no reason to delete. Keep answers that are still right, and fix or remove only those whose facts have changed. In one reported case, a site appeared less often in AI features after a clean-up." },
        { q: "Is it safe to keep a page if it says the service has ended?", a: "It is safer, but not risk-free. The UK's DBT chose redirects over a banner, partly because people skip banners. If you keep the page, also remove the old prices and times from its text." },
        { q: "Can I redirect every deleted page to my home page?", a: "We advise against it. Google says it treats this as a soft 404, and visitors will not learn that the service they wanted has ended. If no page does the same job, return a 404 or 410." },
        { q: "Can I block old pages in robots.txt so that AI stops reading them?", a: "That is not a way to remove a page. Google can no longer see that the page has gone, and the page itself stays public. Nor does it erase what has already been read. Correct the page or delete it." },
        { q: "How long should I keep a redirect?", a: "As covered in our [website redesign guide](/guide/site-renewal-ai-search), Google's advice for site moves is as long as possible, and generally at least a year. For a single page, leaving the redirect in place is the cautious choice unless it causes a problem." },
        { q: "Should I delete company history and old news too?", a: "You can keep anything that has value as a record. Include a full date with the year, and link to the page with current information. Change only the parts that could be mistaken for today's prices or hours." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "After the clean-up, see whether AI can read your current pages",
        body: "Enter a URL to check structured data, llms.txt and AI crawler access. It is free and needs no sign-up. It does not look for old pages, so use the steps above for that.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: "Google, Search Console, ChatGPT, Perplexity, WordPress, Ahrefs, SE Ranking, iMark Infotech, Mac and Windows are trademarks or names of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies or the UK government.",
    },
  },
};
