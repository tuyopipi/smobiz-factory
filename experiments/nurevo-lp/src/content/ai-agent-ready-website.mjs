// Content page (all businesses): making a site usable by AI agents and AI
// browsers that ACT on pages for a person (fill forms, press buttons, book,
// buy), as opposed to AI search that only READS and cites.
// Focus the top articles skip: a "read vs act" split, a business-task list,
// Japanese-site specifics (CAPTCHA on contact forms, phone-only booking,
// cookie banners and chat widgets covering buttons), bot protection vs signed
// agents, WordPress checks, and a repeatable test with a record sheet.
// Separate from wordpress-mcp-abilities-webmcp (Abilities API / MCP Adapter /
// WebMCP explainer), agency-wordpress-ai-agent-access (agency contracts for
// connecting wp-admin to agents), agency-web-accessibility-ai-search
// (accessibility as an agency service) and booking-page-ai-search (what facts
// a booking page states).
//
// Written 2026-12-07 20時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt 0.9.2):
// - Server-rendered JSON-LD, llms.txt, AI crawler rules (OAI-SearchBot,
//   ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot,
//   Perplexity-User). Free.
// - WordPress 6.9+: read-only abilities through the Abilities API for the
//   official MCP Adapter.
// - Optional browser tag, off by default: when turned on, reports public form
//   structure (field names, types, labels, selectors, option counts) and
//   privacy-safe submission outcomes, designed not to send typed values.
// - Plans: Free 0 JPY, Standard 3,000 JPY/month (USD 20), Pro from 14,800
//   JPY/month (USD 99); Pro AI visibility measurement is beta.
// - Nurevo does not rewrite theme buttons or forms.
//
// Outside facts, read 2026-12-07 unless noted:
// - web.dev "Build agent-friendly websites" (Kulikowski, More; no date
//   shown): agents see screenshots, HTML, accessibility tree, WebMCP tools;
//   screenshots slow and token-expensive; avoid transparent overlays; use
//   <button>/<a> or role+tabindex; label for; cursor:pointer; interactive
//   elements visible and larger than 8 square pixels; stable layout (Add to
//   cart moving); WebMCP proposed, origin trial in Chrome.
// - Chrome for Developers "A developer toolkit to make your website
//   agent-ready" (2026-06-22): Lighthouse "Agentic browsing" category from
//   M150 with accessibility (programmatic name), stability (CLS) and WebMCP
//   audits, informational and unbenchmarked; Chrome DevTools for agents
//   (chrome-devtools-mcp, lighthouse_audit).
// - @IT 2026-06-03 on Cloudflare Agent Readiness (isitagentready.com), top
//   200,000 domains: robots.txt 78%, Content Signals 4%, Markdown negotiation
//   3.9%, MCP server card + API catalog fewer than 15 sites; four dimensions
//   (discoverability, content, bot access control incl. Web Bot Auth,
//   capabilities incl. WebMCP).
// - Cloudflare Radar bot directory "ChatGPT agent": verified, operator
//   OpenAI, signature directory https://chatgpt.com/.well-known/http-message-signatures-directory
//   (Web Bot Auth).
// - Search Engine Journal (Slobodan Manic, 2026-04-12): cites a UC Berkeley /
//   University of Michigan CHI 2026 study (arXiv 2602.09310), Claude Sonnet
//   4.5 on 60 web tasks: 78.33% standard, 41.67% keyboard-only, 28.33%
//   magnified viewport.
// - OpenAI publishers and developers FAQ via Adrian Roselli's post (we could
//   not read OpenAI's page): accessibility helps the ChatGPT agent in Atlas;
//   it uses ARIA to interpret structure and interactive elements.
// - OpenAI "Overview of OpenAI crawlers" (read 2026-12-04 for
//   robots-txt-ai-crawlers): ChatGPT-User is user-initiated and robots.txt
//   rules may not apply.
// - Cloudflare blog ja "ランク付けから推奨へ" (2026-08-10): human requests to
//   HTML pages are now under half (no exact figure).
// Not stated on purpose: OpenAI's agent-access page (redirect target could not
// be fetched), Cloudflare's own agent-readiness post (not fetched; numbers come
// from @IT), browser-support claims for WebMCP beyond Chrome's own docs,
// statistics on agent shopping (vendor projections without links).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";

const SRC = {
  webdevJa: "https://web.dev/articles/ai-agent-site-ux?hl=ja",
  webdevEn: "https://web.dev/articles/ai-agent-site-ux",
  toolkitJa: "https://developer.chrome.com/blog/agent-ready-toolkit?hl=ja",
  toolkitEn: "https://developer.chrome.com/blog/agent-ready-toolkit",
  webmcpJa: "https://developer.chrome.com/docs/ai/webmcp/?hl=ja",
  webmcpEn: "https://developer.chrome.com/docs/ai/webmcp",
  atmarkit: "https://atmarkit.itmedia.co.jp/ait/articles/2606/03/news057.html",
  isItAgentReady: "https://isitagentready.com/",
  radarAgent: "https://radar.cloudflare.com/bots/directory/chatgpt-agent",
  sej: "https://www.searchenginejournal.com/how-ai-agents-see-your-website-and-how-to-build-for-them/570443/",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  roselli: "https://adrianroselli.com/2025/10/openai-aria-and-seo-making-the-web-worse.html",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  cfAeoJa: "https://blog.cloudflare.com/ja-jp/aeo/",
  cfAeoEn: "https://blog.cloudflare.com/aeo/",
  wix: "https://www.wix.com/studio/ai-search-lab/agentic-web-website-optimizations",
  elementor: "https://elementor.com/blog/what-agent-ready-means/",
  cookieyes: "https://cookieyes.com/blog/agent-readiness-websites",
  devto: "https://dev.to/richardecholsai/how-to-make-your-website-ai-agent-compatible-in-2026-2c7p",
};

const FORM_CODE = `<!-- 悪い例：見た目だけのボタンと、ラベルのない入力欄 -->
<div class="btn" onclick="send()">送信</div>
<input type="text" placeholder="お名前">

<!-- 良い例：本物のボタンと、for で結びついたラベル -->
<label for="contact-name">お名前（必須）</label>
<input id="contact-name" name="name" type="text" required>
<button type="submit">内容を確認する</button>`;

const FORM_CODE_EN = `<!-- Bad: a styled div as a button, and an input with no label -->
<div class="btn" onclick="send()">Send</div>
<input type="text" placeholder="Your name">

<!-- Good: a real button, and a label tied to the input with for -->
<label for="contact-name">Your name (required)</label>
<input id="contact-name" name="name" type="text" required>
<button type="submit">Review your message</button>`;

export default {
  slug: "ai-agent-ready-website",
  targetQueries: [
    "AIエージェント 対応 サイト 作り方",
    "AIブラウザ 対策 フォーム ボタン",
    "エージェント対応 Webサイト チェック",
    "make website ready for AI agents",
    "agent-friendly website forms buttons",
    "AI browser agent website checklist",
  ],
  related: ["wordpress-mcp-abilities-webmcp", "agency-web-accessibility-ai-search", "booking-page-ai-search", "robots-txt-ai-crawlers", "ai-crawlers-javascript-rendering"],
  locales: {
    ja: {
      title: "AIエージェントが操作できるサイトの作り方：フォームとボタン | Nurevo",
      description: "AIブラウザやエージェントが予約・問い合わせ・購入を代わりに行うときに止まる原因と直し方。ボタンとラベル、重なる表示、ボット対策、WordPressでの確認、試し方の記録表までまとめました。",
      h1: "AIエージェントが操作できるサイトにする手順：フォーム・ボタン・ボット対策・試し方",
      lead: "AIエージェントに「このお店に予約して」「この会社に問い合わせて」と頼まれたとき、エージェントはサイトの画面・HTML・アクセシビリティツリー（画面の部品と名前の一覧）を読んで操作します。止まる原因の多くは、名前のないボタン、ラベルのない入力欄、ボタンに重なるバナー、読み込み後に動くレイアウト、エージェントを締め出すボット対策の5つです。まず自分のサイトで頼まれそうな作業を3〜5個決め、その作業の通り道だけを直し、実際に頼んで試す——この順で進めるのが近道です。",
      intro: [
        "作成日：2026年12月7日（JST）。対象は、予約・問い合わせ・資料請求・ネットショップの購入など、訪問者に何かをしてもらうページを持つ事業者と、そのサイトを作る制作会社です。仕様やツールは2026年12月7日に公式のページで確かめた時点のもので、まだ変わり続けています。",
        "この記事は「AIに読まれて引用される」こと（AI検索の対策）ではなく、「AIがあなたのサイトで操作をする」ことを扱います。2つは別の層で、操作できるようにしてもAI検索に出やすくなるという公式の説明は見当たりません。AIの回答や動作は日や聞き方で変わり、この手順で必ずエージェントが成功することも約束できません。",
        `WordPressの管理画面をMCPでAIにつなぐ話は「[WordPressをAIエージェントにつなぐ](/guide/wordpress-mcp-abilities-webmcp)」、予約ページに書く事実は「[予約ページをAIに正しく読ませる書き方](/guide/booking-page-ai-search)」で説明しています。`,
      ],
      sections: [
        {
          heading: "まず結論：「読む」AIと「操作する」AIは別に考える",
          paragraphs: [
            `Cloudflare は、HTMLページへのリクエストのうち人によるものは半分を下回ったと書いています（[Cloudflare ブログ](${SRC.cfAeoJa}、2026年8月10日）。人以外の訪問には、ページを読むだけのクローラーも、人に頼まれて操作するエージェントも含まれます。サイトで起きることは、次の2つに分けて考えると整理しやすくなります。`,
          ],
          table: {
            head: ["", "読むAI（AI検索）", "操作するAI（エージェント・AIブラウザ）"],
            rows: [
              ["何をするか", "ページを読み、回答の中で引用・紹介する", "人に頼まれて、ボタンを押す・入力する・予約や購入を進める"],
              ["来るもの", "OAI-SearchBot、PerplexityBot、Claude-SearchBot などのクローラー", "ChatGPT のエージェント、ブラウザに入ったAIなど。人の頼みを受けて動く"],
              ["見るもの", "本文・構造化データ・llms.txt", "画面のスクリーンショット・HTML・アクセシビリティツリー"],
              ["止まる原因", "クローラーの拒否、JavaScriptでしか出ない本文、事実の不足", "名前のないボタン、ラベルのない入力欄、重なる表示、動くレイアウト、ボット対策"],
              ["先にやること", "事実を本文と構造化データに書く", "頼まれそうな作業の通り道を直して試す"],
            ],
            caption: "2つは重なる部分（本文がHTMLにあること、ボットを締め出さないこと）もあります。読むAIの対策は「AIクローラーとrobots.txt」の記事で扱っています。",
          },
        },
        {
          heading: "上位の記事で分かったこと・足りなかったこと",
          paragraphs: [
            `「AIエージェント 対応 サイト」「make website ready for AI agents」などで上位に出た記事のうち、[web.dev](${SRC.webdevJa})、[Chrome for Developers](${SRC.toolkitJa})、[@IT](${SRC.atmarkit})、[Cloudflare ブログ](${SRC.cfAeoJa})、[Search Engine Journal](${SRC.sej})、[Wix](${SRC.wix})、[Elementor](${SRC.elementor})、[CookieYes](${SRC.cookieyes})、[DEV Community](${SRC.devto}) の9本を読みました（2026年12月7日）。仕組みの説明（エージェントは画面・HTML・アクセシビリティツリーを読む）と、セマンティックなHTMLを使うという方向はほぼ共通です。一方で、次の点はどの記事にもないか、ごく一部でした。`,
          ],
          table: {
            head: ["足りなかった点", "なぜ困るか"],
            rows: [
              ["どの作業を直すかの決め方", "「サイト全体をエージェント対応に」と書く記事が多く、小さな事業者がどこから手を付けるかが分からない"],
              ["日本のサイトに多い作りへの言及", "問い合わせフォームの画像認証、電話だけの予約、ボタンに重なるCookieのバナーやチャットの窓など、よく止まる場所の話がない"],
              ["ボット対策との関係", "エージェントを止めるのが自社のボット対策だった、という場合の確かめ方と、署名で名乗るエージェントの話が分かれている"],
              ["WordPressでの確認", "WordPress のテーマ・ページビルダー・フォームのプラグインでどこを見るかを書いた記事は見当たらない"],
              ["試し方と記録", "ツールの名前は出ても、作業ごとに頼んで、どこで止まったかを記録して直す手順はない"],
            ],
            caption: "個別の記事の評価ではなく、事業者が自分のサイトで進めるときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "エージェントはページをどう見ているか",
          paragraphs: [
            `web.dev の記事は、エージェントがページを知る方法として、スクリーンショット、HTML、アクセシビリティツリー、WebMCP の道具を挙げ、いまのエージェントはこれらを組み合わせると説明しています。スクリーンショットは時間とトークン（処理の量）がかかるため、補助として使うのが向いている、とも書いています（[web.dev](${SRC.webdevJa})）。`,
            `OpenAI の発行者向けFAQは、サイトをアクセシブルにすると ChatGPT の Atlas のエージェントがサイトを理解しやすくなり、エージェントは ARIA でページの構造と操作できる部品を読み取る、と説明しています（[OpenAI のFAQ](${SRC.openaiFaq})。私たちは OpenAI のページを直接読めず、[Adrian Roselli 氏の記事](${SRC.roselli})の引用によります）。`,
            `操作のしにくさが結果に出ることを示す研究もあります。Search Engine Journal の記事が紹介する UC Berkeley と University of Michigan の研究（CHI 2026）では、Claude Sonnet 4.5 に60個のWeb上の作業をさせたところ、成功率は通常の条件で78.33%、キーボードだけの条件で41.67%、画面を拡大した条件で28.33%でした（[Search Engine Journal](${SRC.sej})）。人にとって使いにくい条件は、エージェントにとっても使いにくいということです。`,
          ],
        },
        {
          heading: "手順1：頼まれそうな作業を3〜5個決める",
          paragraphs: [
            "全部のページを直す必要はありません。訪問者がAIに頼みそうな作業を決め、その通り道（入口のページから完了の画面まで）だけを見ます。",
          ],
          table: {
            head: ["業種の例", "頼まれそうな作業", "通り道"],
            rows: [
              ["美容室・整体・クリニック", "空いている日時を調べて予約する", "メニュー → 予約ボタン → 予約システム → 確認画面"],
              ["飲食店", "人数と時間を指定して予約する。テイクアウトを注文する", "トップ → 予約・注文 → 外部の予約サイト"],
              ["士業・BtoB・制作会社", "問い合わせる。資料を請求する", "サービスのページ → 問い合わせフォーム → 送信完了"],
              ["ネットショップ", "条件に合う商品を探して、カートに入れる", "検索・絞り込み → 商品ページ → カート"],
              ["教室・スクール", "体験レッスンに申し込む", "コースのページ → 申込フォーム"],
            ],
            caption: "予約や決済が外部のサービスにある場合、その画面は自社では直せません。自社で直せるのは、そこまでの道とボタンの名前です。",
          },
        },
        {
          heading: "手順2：通り道の10項目を確かめて直す",
          table: {
            head: ["項目", "止まる例", "直し方"],
            rows: [
              ["ボタンが本物か", "div や span に色を付けただけの「送信」", "button 要素かリンク（a 要素）にする。できないときは role=\"button\" と tabindex を付ける"],
              ["ボタンの名前", "アイコンだけの「→」「＋」、どれも「こちら」", "「予約に進む」「カートに入れる」のように、押すと何が起きるかを文字で書く。アイコンだけなら aria-label を付ける"],
              ["入力欄のラベル", "placeholder だけで、ラベルがない", "label 要素を for で入力欄の id に結びつける"],
              ["必須とエラーの書き方", "必須が赤い＊だけ。エラーが色だけで出る", "「必須」を文字で書き、エラーは何をどう直すかを入力欄の近くに文字で出す"],
              ["重なる表示", "Cookie のバナー、チャットの窓、キャンペーンのポップアップがボタンを覆う", "通り道のページでは小さくするか、閉じるボタンに名前を付ける。透明な重なりを作らない"],
              ["レイアウトの動き", "画像や広告の読み込みでボタンの位置がずれる", "画像に width と height を書き、後から差し込む要素の場所を先に確保する"],
              ["ボタンの大きさと見え方", "小さすぎる、ホバーしないと出ない", "作業に必要な部品は常に見えるようにし、十分な大きさにする"],
              ["電話だけの手続き", "「ご予約はお電話で」だけ", "電話しか受けない場合は、そう明記し、受付時間と番号を文字で書く（エージェントは電話をかけられない場合が多い）"],
              ["画像認証", "問い合わせフォームに画像を選ばせる認証", "送信の前に置く場合は、人の確認が要ることを前提にする（下の「ボット対策」）"],
              ["完了の表示", "送信後に何も変わらない、画面の色だけ変わる", "「送信しました。2営業日以内に返信します」のように完了を文字で出す"],
            ],
            caption: "上の3行と「重なる表示」「レイアウトの動き」「大きさ」は web.dev と Chrome for Developers の推奨に沿っています。残りは事業者のサイトでよく止まる場所として私たちが加えたものです。",
          },
          code: FORM_CODE,
          after: [
            `web.dev は、ほかにも、押せる部品に CSS の cursor: pointer を付けること、作業に必要な部品を見える状態で8平方ピクセルより大きくすることを挙げ、「エージェントのためにすることは人にとってもサイトを良くする」としています（[web.dev](${SRC.webdevJa})）。`,
          ],
        },
        {
          heading: "手順3：ボット対策がエージェントを止めていないか",
          paragraphs: [
            "エージェントが入口で止まる場合、原因が自社のボット対策（WAF、セキュリティのプラグイン、CDN のボット管理、画像認証）であることがあります。ここは「全部通す」「全部止める」ではなく、何を通すかを決める場面です。",
            `ChatGPT のエージェントは、Cloudflare Radar のボットの一覧で「確認済み」とされ、Web Bot Auth という仕組みで、リクエストに署名を付けて名乗ります。署名を確かめる鍵の置き場所は https://chatgpt.com/.well-known/http-message-signatures-directory です（[Cloudflare Radar](${SRC.radarAgent})）。ボット対策のサービスがこの仕組みに対応していれば、名乗ったエージェントを見分けて扱いを決められます。`,
            `robots.txt は、エージェントには効かない場合があります。OpenAI は、人の操作で動く ChatGPT-User には robots.txt のルールが当てはまらない場合があると説明しています（[OpenAI のクローラーの説明](${SRC.openaiBots})、2026年12月4日に確認）。エージェントを止めたいときも通したいときも、robots.txt だけでは決まらないと考えてください。`,
          ],
          list: [
            "サーバーやCDNのログで、通り道のページへのアクセスが 403 や画像認証で止まっていないかを見る。",
            "ボット対策のサービスに「確認済みのボット」「署名を確かめる」設定があれば、その中でエージェントをどう扱うかを決める。",
            "画像認証は、送信の直前だけに置く。エージェントは人に確認を頼んで止まることがある前提で、手前の入力までは進められるようにする。",
            "決済とログインは、エージェントに任せず人が行う前提にし、その手前の画面までを分かりやすくする。",
          ],
        },
        {
          heading: "WordPressでの確かめ方",
          list: [
            "テーマ・ページビルダーのボタン：通り道のページで右クリック →「検証」を開き、ボタンが a 要素か button 要素かを見る。div に onclick が付いている場合は、ビルダーのボタン部品か WordPress のボタンブロックに置き換える。",
            "フォームのプラグイン：出力された HTML で、label の for と入力欄の id が対応しているか、必須とエラーが文字で出るかを見る。対応していなければ、プラグインの設定でラベルを表示するか、別のフォームの書き方を検討する。",
            "Cookie のバナー・チャット・ポップアップのプラグイン：スマホの幅でも、予約や送信のボタンを覆っていないかを見る。",
            "セキュリティのプラグイン・WAF：ブロックの記録に、通り道のページへのアクセスが出ていないかを見る。",
            "画像の大きさ：メディアから入れた画像に width と height が出ているかを見る（後からずれる原因になるため）。",
          ],
          after: [
            `Chrome のデベロッパーツールでは、「要素」パネルのユーザー補助（アクセシビリティ）の欄で、選んだボタンや入力欄に名前が付いているかを確かめられます。`,
          ],
        },
        {
          heading: "手順4：ツールで点検し、実際に頼んで試す",
          paragraphs: [
            `Chrome for Developers は、Lighthouse に「Agentic browsing」の分類を M150 から追加したと書いています。操作できる部品にプログラムから読める名前があるか（アクセシビリティ）、部品が予期せず動かないか（CLS による安定性）、WebMCP の道具が登録されているか、の3つを決まった基準で点検します。点数は参考の扱いで、順位付けではありません（[Chrome for Developers](${SRC.toolkitJa})、2026年6月22日）。`,
            `Cloudflare の Agent Readiness（[isitagentready.com](${SRC.isItAgentReady})）は、URLを入れると、見つけやすさ（robots.txt・サイトマップ）、コンテンツ（Markdownの配信、llms.txt）、ボットの扱い（Web Bot Auth など）、機能（WebMCP・API カタログなど）を点数にします。上位20万ドメインの調査では、robots.txt があるのは78%、Markdown を返すのは3.9%、MCP のサーバーカードと API カタログの両方を持つのは15サイト未満でした（[@IT](${SRC.atmarkit})、2026年6月3日）。この点数は大きなサイト向けの項目も多いので、小さな事業者は「ボットの扱い」と「見つけやすさ」を中心に見れば十分です。`,
            "ツールの点検とは別に、実際にAIブラウザやエージェントに作業を頼んで試します。結果は回によって変わるので、同じ作業を2〜3回頼み、止まった場所を記録します。",
          ],
          table: {
            head: ["日付", "使ったAI", "頼んだ作業", "結果", "止まった場所", "直したこと"],
            rows: [
              ["12/7", "ブラウザのエージェント", "「来週土曜の午前に予約して」", "途中で停止", "予約ボタンがアイコンだけで見つからない", "ボタンに「予約に進む」と書いた"],
              ["12/14", "同じ", "同じ", "確認画面まで進んだ", "—", "—"],
            ],
            caption: "記入例です。送信や決済の直前で止めるよう頼み、本当に予約や注文を確定させないでください。",
          },
        },
        {
          heading: "WebMCP は入れるべきか",
          paragraphs: [
            `WebMCP は、サイトがエージェントに「この操作はこう呼んでください」と道具を渡すための提案中の仕組みで、Chrome ではオリジントライアルで試せます。購入のような大事な操作では、利用者に確認を求めることもできます（[Chrome for Developers](${SRC.webmcpJa})）。ただし仕様はまだ変わっており、web.dev も変わる可能性があると注意しています。`,
            "予約・在庫検索・問い合わせを自社のサイトの中で完結させていて、開発の手がある場合は、テスト環境で試す価値があります。それ以外の事業者は、上の手順2・3でHTMLの部品を直す方が、エージェント・人・AI検索のどれにも効きます。仕組みの違いは「WordPressをAIエージェントにつなぐ」の記事にまとめています。",
          ],
        },
        {
          heading: "Nurevo でできること・できないこと",
          paragraphs: [
            `Nurevo のプラグイン（[WordPress.org](${WP_ORG})、無料）は「読むAI」の側を整えます。事業者の情報を構造化データとしてサーバー側でHTMLに出し、llms.txt を作り、AI検索のクローラー（OAI-SearchBot、ChatGPT-User、Claude-SearchBot、Claude-User、PerplexityBot、Perplexity-User）が読めるよう robots.txt を整えます。WordPress 6.9 以降では、MCP Adapter でつないだAIアシスタントが状態と事業者情報を読める、読むだけの能力も出します。`,
            "テーマのボタンやフォームの HTML を書き換える機能はありません。手順2の直しは、テーマ・ビルダー・フォームの設定で行ってください。",
            "設定画面には、初期値ではオフの「ブラウザタグ」があります。オンにすると、公開ページのフォームの構造（項目の名前・種類・ラベルなど）と送信の結果を、入力された値を送らない形で報告します。ラベルのない入力欄を見つける助けにはなりますが、AI検索の対策には必要ありません。",
            "料金は、無料プランが0円、最新の判定基準を受け取る Standard が月3,000円、AIの回答での登場率を測る Pro が月14,800円からです（Pro の計測はベータ版で、現在は Perplexity が対象です）。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "頼まれそうな作業を3〜5個決め、それぞれの通り道を書き出した。",
            "通り道のボタンが a 要素か button 要素で、押すと何が起きるかが文字で分かる。",
            "入力欄に label が for で結びついていて、必須とエラーが文字で出る。",
            "Cookie のバナー・チャット・ポップアップがボタンを覆っていない（スマホの幅でも）。",
            "画像に width と height があり、読み込み後にボタンがずれない。",
            "電話だけで受ける手続きは、そう明記し、受付時間と番号を文字で書いた。",
            "ボット対策の記録で、通り道へのアクセスが止められていないことを確かめ、エージェントの扱いを決めた。",
            "決済・ログインは人が行う前提にした。",
            "Lighthouse や Agent Readiness で点検し、実際に頼んで試した結果を記録した。",
            "月に1回、同じ作業を頼み直して記録を続ける。",
          ],
        },
      ],
      faqs: [
        { q: "AIエージェントに対応すると、AI検索に出やすくなりますか？", a: "そう示す公式の説明は見当たりません。AI検索は本文や構造化データを読んで答えを作り、エージェントは画面の部品を操作します。別の対策として考え、AI検索の対策は事実を本文と構造化データに書くことから始めてください。" },
        { q: "小さなお店でも対応が必要ですか？", a: "予約・問い合わせ・注文をサイトで受けているなら、その通り道だけ確かめる価値があります。直す内容（本物のボタン、ラベル、重ならない表示）は人にとっての使いやすさとも同じです。紹介だけのサイトなら、急ぐ必要はありません。" },
        { q: "robots.txt でエージェントを止められますか？", a: "止められない場合があります。OpenAI は、人の操作で動く ChatGPT-User には robots.txt のルールが当てはまらない場合があると説明しています。止めたい・通したいときは、ボット対策のサービスの設定で決めます。" },
        { q: "画像認証は外したほうがいいですか？", a: "外す必要はありません。迷惑な送信を防ぐ役割があるので、送信の直前だけに置き、手前の入力まではエージェントが進めるようにします。最後は人が確認する前提です。" },
        { q: "予約システムが外部のサービスでも、できることはありますか？", a: "あります。外部の画面は直せませんが、そこへ行くボタンの名前・位置、予約の方法と受付時間を自社のページに文字で書くことはできます。外部のサービスの画面で止まる場合は、提供元に伝えます。" },
        { q: "どのくらいの頻度で試せばいいですか？", a: "サイトの変更の後と、月に1回が目安です。エージェントの動きは変わるので、同じ作業を同じ言い方で頼み、結果を記録して比べます。" },
      ],
      relatedHeading: "関連するガイド",
      cta: {
        heading: "エージェントの前に、AIがサイトを読めるかを確かめる",
        body: "無料のAI可読性チェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの許可を確認できます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "プラグインを無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPT、Atlas、OpenAI、Claude、Anthropic、Perplexity、Chrome、Lighthouse、Google、Cloudflare、Wix、Elementor、CookieYes、WordPress は各社の商標です。Nurevo はこれらの会社と提携・推奨の関係にありません。",
    },
    en: {
      title: "How to make your website usable by AI agents | Nurevo",
      description: "Why AI agents and AI browsers get stuck booking, enquiring or buying on your site, and how to fix it: buttons, labels, overlays, bot protection, WordPress and testing.",
      h1: "How to make your website usable by AI agents: forms, buttons, bot protection and testing",
      lead: "When someone asks an AI agent to \"book me in at this salon\" or \"send this company an enquiry\", the agent reads your page through screenshots, the HTML and the accessibility tree (the list of on-screen controls and their names), and then acts. Most failures come from five things: buttons with no name, inputs with no label, banners covering buttons, layouts that shift after loading, and bot protection that shuts the agent out. Pick the three to five tasks people are likely to delegate on your site, fix only the path each task takes, then ask an agent to do them and record what happens.",
      intro: [
        "Written December 7, 2026 (JST), for businesses whose sites take bookings, enquiries, brochure requests or orders, and for the agencies that build those sites. Specifications and tools were checked against official pages on December 7, 2026 and are still changing.",
        "This guide is about AI acting on your site, not about AI search reading and citing it. They are separate layers, and we found no official statement that being easy to operate makes a site more likely to appear in AI answers. AI behaviour also varies from day to day and with how a request is phrased, so no checklist can guarantee an agent will succeed.",
        `Connecting wp-admin to AI assistants over MCP is covered in [connecting WordPress to AI agents](/guide/wordpress-mcp-abilities-webmcp); the facts a booking page should state are in [how to write a booking page AI reads correctly](/guide/booking-page-ai-search).`,
      ],
      sections: [
        {
          heading: "The short answer: treat AI that reads and AI that acts separately",
          paragraphs: [
            `Cloudflare writes that requests from people now make up less than half of requests to HTML pages ([Cloudflare blog](${SRC.cfAeoEn}), August 10, 2026). Non-human visits include crawlers that only read and agents acting for a person. It helps to split what happens on your site in two.`,
          ],
          table: {
            head: ["", "AI that reads (AI search)", "AI that acts (agents, AI browsers)"],
            rows: [
              ["What it does", "Reads pages and cites or recommends them in answers", "Presses buttons, fills in fields and moves a booking or purchase forward for a person"],
              ["Who arrives", "Crawlers such as OAI-SearchBot, PerplexityBot and Claude-SearchBot", "ChatGPT's agent, AI built into browsers and similar, acting on a person's request"],
              ["What it looks at", "Page text, structured data, llms.txt", "Screenshots, HTML, the accessibility tree"],
              ["Why it fails", "Crawlers blocked, text only rendered by JavaScript, missing facts", "Unnamed buttons, unlabelled inputs, overlays, shifting layouts, bot protection"],
              ["Where to start", "Write the facts in page text and structured data", "Fix and test the path of the tasks people delegate"],
            ],
            caption: "The two overlap in places (text present in the HTML, not shutting bots out). AI search crawlers are covered in our robots.txt guide.",
          },
        },
        {
          heading: "What the top articles cover, and what they leave out",
          paragraphs: [
            `We read nine pages that rank for queries such as \"make website ready for AI agents\" and its Japanese equivalents on December 7, 2026: [web.dev](${SRC.webdevEn}), [Chrome for Developers](${SRC.toolkitEn}), [@IT](${SRC.atmarkit}), [the Cloudflare blog](${SRC.cfAeoEn}), [Search Engine Journal](${SRC.sej}), [Wix](${SRC.wix}), [Elementor](${SRC.elementor}), [CookieYes](${SRC.cookieyes}) and [DEV Community](${SRC.devto}). They broadly agree on how agents see a page and on using semantic HTML. These points were missing or thin.`,
          ],
          table: {
            head: ["Missing point", "Why it matters"],
            rows: [
              ["How to choose what to fix", "Most say \"make your site agent-ready\" without telling a small business where to start"],
              ["Common real-world blockers", "Image CAPTCHAs on contact forms, phone-only booking, cookie banners and chat widgets covering buttons are rarely mentioned"],
              ["Bot protection", "How to tell whether your own bot protection is blocking agents, and how signed agents fit in, are discussed separately if at all"],
              ["WordPress checks", "None says where to look in a WordPress theme, page builder or form plugin"],
              ["A test procedure", "Tools are named, but not a routine of delegating each task, logging where it stopped and fixing it"],
            ],
            caption: "These are gaps for a business working on its own site, not ratings of individual articles.",
          },
        },
        {
          heading: "How agents see a page",
          paragraphs: [
            `web.dev lists screenshots, HTML, the accessibility tree and WebMCP tools as the ways agents learn about a page, and says current agents combine them. Screenshots are slow and cost many tokens, so they work best as a fallback ([web.dev](${SRC.webdevEn})).`,
            `OpenAI's publishers and developers FAQ says that making a site more accessible helps the ChatGPT agent in Atlas understand it, and that the agent uses ARIA to interpret page structure and interactive elements ([OpenAI FAQ](${SRC.openaiFaq}); we could not read OpenAI's page itself and rely on [Adrian Roselli's quotation](${SRC.roselli})).`,
            `Difficulty shows up in results. Search Engine Journal describes a UC Berkeley and University of Michigan study (CHI 2026) in which Claude Sonnet 4.5 attempted 60 real web tasks: it succeeded 78.33% of the time under standard conditions, 41.67% keyboard-only and 28.33% with a magnified viewport ([Search Engine Journal](${SRC.sej})). Conditions that make a site hard for people make it hard for agents too.`,
          ],
        },
        {
          heading: "Step 1: choose three to five tasks people will delegate",
          paragraphs: [
            "You do not need to fix every page. Decide which tasks visitors are likely to hand to an AI and check only their path, from the entry page to the confirmation screen.",
          ],
          table: {
            head: ["Business", "Likely task", "Path"],
            rows: [
              ["Salon, clinic, therapist", "Find a free slot and book", "Menu → book button → booking system → confirmation"],
              ["Restaurant", "Book a table for a party size and time, or order takeaway", "Home → reserve or order → external booking site"],
              ["Professional services, B2B, agencies", "Send an enquiry or request a brochure", "Service page → contact form → sent"],
              ["Online shop", "Find a product matching criteria and add it to the cart", "Search or filters → product page → cart"],
              ["School or studio", "Sign up for a trial lesson", "Course page → sign-up form"],
            ],
            caption: "If booking or payment happens on an external service, you cannot fix that screen. You can fix the route to it and the names of your buttons.",
          },
        },
        {
          heading: "Step 2: check and fix ten things along the path",
          table: {
            head: ["Check", "Where it breaks", "Fix"],
            rows: [
              ["Real buttons", "A coloured div or span labelled \"Send\"", "Use a button or a link (a element). If you cannot, add role=\"button\" and tabindex"],
              ["Button names", "Icon-only arrows or plus signs; every link says \"here\"", "Say what happens in words: \"Continue to booking\", \"Add to cart\". Give icon-only buttons an aria-label"],
              ["Input labels", "Placeholder text only, no label", "Tie a label element to the input's id with for"],
              ["Required fields and errors", "A red asterisk only; errors shown by colour", "Write \"required\" in text and show errors in words next to the field, saying how to fix them"],
              ["Overlays", "Cookie banners, chat widgets or pop-ups covering buttons", "Shrink them on task pages, name the close button, avoid transparent layers"],
              ["Layout shifts", "Buttons move as images or ads load", "Give images width and height and reserve space for late-loading elements"],
              ["Size and visibility", "Tiny controls, or controls that appear only on hover", "Keep controls needed for the task visible and large enough"],
              ["Phone-only steps", "\"Call us to book\" and nothing else", "If you only take phone bookings, say so and give the hours and number in text (agents often cannot make calls)"],
              ["CAPTCHAs", "An image puzzle on the contact form", "Expect a person to confirm at that point (see bot protection below)"],
              ["Confirmation", "Nothing changes after sending, or only a colour changes", "Show completion in words: \"Sent. We reply within two business days.\""],
            ],
            caption: "The first three rows, overlays, layout shifts and size follow web.dev and Chrome for Developers. The rest are places we see business sites stall.",
          },
          code: FORM_CODE_EN,
          after: [
            `web.dev also recommends cursor: pointer on clickable elements and keeping controls needed for a task visible and larger than 8 square pixels, adding that what makes a site agent-ready also makes it better for people ([web.dev](${SRC.webdevEn})).`,
          ],
        },
        {
          heading: "Step 3: is your bot protection stopping agents?",
          paragraphs: [
            "When an agent stops at the door, the cause may be your own bot protection: a WAF, a security plugin, CDN bot management or a CAPTCHA. The choice is not all or nothing; it is deciding what to let through.",
            `Cloudflare Radar lists ChatGPT agent as a verified bot that signs its requests using Web Bot Auth, with its key directory at https://chatgpt.com/.well-known/http-message-signatures-directory ([Cloudflare Radar](${SRC.radarAgent})). If your bot protection supports this, it can recognise agents that identify themselves and let you decide how to treat them.`,
            `robots.txt may not apply to agents. OpenAI says robots.txt rules may not apply to ChatGPT-User, which acts on user requests ([OpenAI crawler overview](${SRC.openaiBots}), checked December 4, 2026). Whether you want to block or allow agents, robots.txt alone will not settle it.`,
          ],
          list: [
            "Check server or CDN logs for 403 responses or CAPTCHAs on the task path.",
            "If your bot protection has \"verified bots\" or signature checks, decide there how agents are treated.",
            "Put a CAPTCHA only right before submission, so an agent can fill in everything before handing the last step to a person.",
            "Assume people, not agents, handle payment and sign-in, and make the screens before those steps clear.",
          ],
        },
        {
          heading: "Checks on a WordPress site",
          list: [
            "Theme and page-builder buttons: right-click a button on the task path, choose Inspect, and see whether it is an a or button element. If it is a div with onclick, replace it with the builder's button component or the WordPress Buttons block.",
            "Form plugins: in the rendered HTML, check that each label's for matches an input id and that required fields and errors appear as text. If not, turn on visible labels in the plugin settings or consider another way to build the form.",
            "Cookie banner, chat and pop-up plugins: check at phone width that they do not cover booking or send buttons.",
            "Security plugins and WAF: check the block log for requests to task pages.",
            "Image sizes: check that images inserted from the Media Library carry width and height, since missing sizes cause layout shifts.",
          ],
          after: [
            "In Chrome DevTools, the Accessibility pane in the Elements panel shows whether the selected button or field has a name.",
          ],
        },
        {
          heading: "Step 4: audit with tools, then delegate the tasks",
          paragraphs: [
            `Chrome for Developers says Lighthouse added an \"Agentic browsing\" category from M150. It runs deterministic audits on whether interactive elements have a programmatic name (accessibility), whether elements move unexpectedly (stability, using CLS) and whether WebMCP tools are registered. Scores are informational, not rankings ([Chrome for Developers](${SRC.toolkitEn}), June 22, 2026).`,
            `Cloudflare's Agent Readiness score ([isitagentready.com](${SRC.isItAgentReady})) scores a URL on discoverability (robots.txt, sitemaps), content (Markdown delivery, llms.txt), bot access control (including Web Bot Auth) and capabilities (WebMCP, API catalogs and more). In a scan of the top 200,000 domains, 78% had robots.txt, 3.9% returned Markdown and fewer than 15 sites had both an MCP server card and an API catalog ([@IT](${SRC.atmarkit}), June 3, 2026). Many checks target large sites; a small business can focus on bot access control and discoverability.`,
            "Separately, ask an AI browser or agent to do each task. Results vary between attempts, so run each two or three times and log where it stopped.",
          ],
          table: {
            head: ["Date", "AI used", "Task", "Result", "Where it stopped", "Fix made"],
            rows: [
              ["Dec 7", "Browser agent", "\"Book me in next Saturday morning\"", "Stopped", "Book button was icon-only", "Added the text \"Continue to booking\""],
              ["Dec 14", "Same", "Same", "Reached confirmation", "—", "—"],
            ],
            caption: "Example entries. Tell the agent to stop before submitting or paying, so no real booking or order is made.",
          },
        },
        {
          heading: "Should you add WebMCP?",
          paragraphs: [
            `WebMCP is a proposed way for a site to hand agents tools that say \"call this action like this\". Chrome offers it through an origin trial, and important actions such as purchases can ask the user to confirm ([Chrome for Developers](${SRC.webmcpEn})). The specification is still changing, and web.dev warns that it may change.`,
            "If bookings, stock search or enquiries run entirely on your own site and you have developers, it is worth trying on staging. For everyone else, fixing the HTML controls in steps 2 and 3 helps agents, people and AI search alike. The differences between the mechanisms are explained in our WordPress and AI agents guide.",
          ],
        },
        {
          heading: "What Nurevo does and does not do",
          paragraphs: [
            `The Nurevo plugin ([WordPress.org](${WP_ORG}), free) works on the reading side. It renders your business facts as structured data in the page HTML on your server, builds llms.txt, and sets robots.txt so AI search crawlers (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) can read your pages. On WordPress 6.9 and later it also offers read-only abilities, so AI assistants connected through the MCP Adapter can read its status and your business facts.`,
            "It does not rewrite your theme's buttons or forms. Make the fixes in step 2 in your theme, builder or form settings.",
            "Settings include a browser tag that is off by default. When turned on, it reports public form structure (field names, types, labels and so on) and submission outcomes, designed not to send what visitors type. It can help find unlabelled fields, but you do not need it for AI search.",
            "Plans: Free at USD 0, Standard at USD 20/month for the latest criteria, and Pro from USD 99/month to measure how often you appear in AI answers (Pro measurement is a beta and currently covers Perplexity).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Chose three to five delegated tasks and wrote down each path.",
            "Buttons on each path are a or button elements whose text says what happens.",
            "Inputs have labels tied with for; required fields and errors appear as text.",
            "Cookie banners, chat and pop-ups do not cover buttons, including at phone width.",
            "Images have width and height, and buttons do not move after loading.",
            "Phone-only steps say so, with hours and number in text.",
            "Checked bot-protection logs for blocked task pages and decided how agents are treated.",
            "Payment and sign-in are left to people.",
            "Audited with Lighthouse or Agent Readiness and logged real delegated attempts.",
            "Repeat the same tasks monthly and keep the log.",
          ],
        },
      ],
      faqs: [
        { q: "Will making my site agent-friendly help it appear in AI search?", a: "We found no official statement that it does. AI search builds answers from page text and structured data, while agents operate on-screen controls. Treat them as separate work, and start AI search work by stating your facts in text and structured data." },
        { q: "Does a small shop need to do this?", a: "If you take bookings, enquiries or orders on your site, it is worth checking that path. The fixes (real buttons, labels, nothing covering them) also make the site easier for people. A brochure-only site has no need to hurry." },
        { q: "Can robots.txt block agents?", a: "Not always. OpenAI says robots.txt rules may not apply to ChatGPT-User, which acts on user requests. Use your bot-protection settings to block or allow them." },
        { q: "Should I remove my CAPTCHA?", a: "No. It protects you from spam. Place it right before submission so an agent can complete the fields, and expect a person to confirm the last step." },
        { q: "My booking system is an external service. Can I still do anything?", a: "Yes. You cannot change its screens, but you can name and place the button that leads there clearly and state the booking method and hours in text on your own page. If agents stall on the provider's screens, tell the provider." },
        { q: "How often should I test?", a: "After site changes and about once a month. Agents change, so delegate the same tasks with the same wording and compare the log." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before agents, check that AI can read your site",
        body: "The free AI readability check needs no sign-up. Enter a URL to see structured data, llms.txt and AI crawler access.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Try the free plugin", href: WP_ORG },
      },
      footnote: "ChatGPT, Atlas, OpenAI, Claude, Anthropic, Perplexity, Chrome, Lighthouse, Google, Cloudflare, Wix, Elementor, CookieYes and WordPress are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
