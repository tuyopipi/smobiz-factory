// Content page: for web agencies / WordPress care companies - how to turn a
// client's PDF documents (price lists, brochures, company profiles, manuals)
// into HTML pages for AI search, and what to do with the PDF afterwards:
// inventory, triage, conversion, canonical / noindex headers, WordPress steps,
// measurement, and how to put it in an estimate and a monthly service.
//
// Written 2026-12-05 (JST). Product facts come from the plugin readme
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt, 0.9.2),
// docs/developers.md and the plugin source:
// - /llms.txt lists published pages and posts only (post_type page/post, the
//   30 most recently modified, nurevo-webmcp.php). Media files such as PDFs
//   are not listed. Lines can be added with webmcp_canary_llms_txt_lines.
// - A page can be left out of llms.txt from the editor sidebar.
// - Nurevo does not add HTTP headers to files in /wp-content/uploads/ and does
//   not convert PDFs. Said openly.
// Outside facts (read 2026-12-05):
// - Google, File types indexable by Google (updated 2026-02-03): PDF listed.
// - Google, consolidate duplicate URLs (updated 2026-07-10): rel="canonical"
//   HTTP header works for non-HTML documents such as PDF; absolute URLs;
//   web search only; choose one method.
// - Google Search Central blog, PDFs in Google search results (2011-09-01):
//   title from PDF metadata and anchor text; images in PDFs not indexed at
//   that time; encrypted/password PDFs not indexed; X-Robots-Tag: noindex in
//   the HTTP header. Read via a summary, described as an old post.
// - TechWyse (2026-10-15) report of Search Off the Record (2026-10-13):
//   Google converts PDFs to HTML internally; PDFs can appear in AI Overviews
//   and AI Mode with no special advantage; scanned PDFs may have no text;
//   updated PDFs may take longer to be reflected. Described as a secondary
//   report.
// - MaxAEO 384-answer test (2026-07-15, updated 11-14): vendor test, numbers
//   as reported, with its own stated limits.
// - make.wordpress.org, Changes to attachment pages (2023-10-16):
//   WordPress 6.4, wp_attachment_pages_enabled, new installs 0 (redirect to
//   the file), upgraded sites 1.
// Not stated on purpose: Googlebot / PDF size limits (Googlebot page could not
// be fetched), Google's robots meta tag page examples (not fetched; the
// Apache/nginx snippets are standard server syntax written here), prices for
// conversion work, the IR Impact study figures (method not described).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  fileTypes: "https://developers.google.com/search/docs/crawling-indexing/indexable-file-types",
  canonical: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
  pdfBlogJa: "https://developers.google.com/search/blog/2011/09/pdfs-in-google-search-results?hl=ja",
  pdfBlogEn: "https://developers.google.com/search/blog/2011/09/pdfs-in-google-search-results",
  techwyse: "https://www.techwyse.com/news/search-seo/google-pdf-indexing-ai-search-seo-limitations",
  maxaeo: "https://maxaeo.ai/blog/can-ai-cite-pdfs-videos/",
  wpAttach: "https://make.wordpress.org/core/2023/10/16/changes-to-attachment-pages/",
};

const INVENTORY = `# 1. WordPress に上がっているPDFの一覧（WP-CLI）
wp post list --post_type=attachment --post_mime_type=application/pdf \\
  --fields=ID,post_title,post_date,guid --format=csv > pdf-list.csv

# 2. 1本ずつ：文字が取れるか・タイトル・暗号化・ページ数
pdftotext -l 2 price-2026.pdf - | head -20
pdfinfo price-2026.pdf | grep -E "Title|Encrypted|Pages"

# 3. AIのクローラーがPDFを取りに来ているか（アクセスログ）
grep -E "\\.pdf" access.log | grep -Ei "GPTBot|OAI-SearchBot|ChatGPT-User|PerplexityBot|ClaudeBot|Claude-SearchBot" | wc -l`;

const INVENTORY_EN = `# 1. List the PDFs uploaded to WordPress (WP-CLI)
wp post list --post_type=attachment --post_mime_type=application/pdf \\
  --fields=ID,post_title,post_date,guid --format=csv > pdf-list.csv

# 2. Per file: extractable text, title, encryption, page count
pdftotext -l 2 price-2026.pdf - | head -20
pdfinfo price-2026.pdf | grep -E "Title|Encrypted|Pages"

# 3. Are AI crawlers fetching the PDFs? (access log)
grep -E "\\.pdf" access.log | grep -Ei "GPTBot|OAI-SearchBot|ChatGPT-User|PerplexityBot|ClaudeBot|Claude-SearchBot" | wc -l`;

const HEADERS = `# Apache（.htaccess、mod_headers が必要）
# A. 1本のPDFの正規URLを、同じ内容のHTMLページにする
<Files "price-2026.pdf">
  Header set Link "<https://example.com/price/>; rel=\\"canonical\\""
</Files>

# B. または：PDFを検索の結果に出さない（Aとどちらか一方）
<Files "old-campaign-2024.pdf">
  Header set X-Robots-Tag "noindex"
</Files>

# nginx（server ブロック内）
location = /wp-content/uploads/2026/04/price-2026.pdf {
  add_header Link '<https://example.com/price/>; rel="canonical"';
}

# 確かめ方
curl -sI https://example.com/wp-content/uploads/2026/04/price-2026.pdf | grep -iE "^link|^x-robots-tag"`;

const HEADERS_EN = `# Apache (.htaccess, needs mod_headers)
# A. Make the matching HTML page the canonical URL of one PDF
<Files "price-2026.pdf">
  Header set Link "<https://example.com/price/>; rel=\\"canonical\\""
</Files>

# B. Or keep a PDF out of search results (use A or B, not both)
<Files "old-campaign-2024.pdf">
  Header set X-Robots-Tag "noindex"
</Files>

# nginx (inside the server block)
location = /wp-content/uploads/2026/04/price-2026.pdf {
  add_header Link '<https://example.com/price/>; rel="canonical"';
}

# Check
curl -sI https://example.com/wp-content/uploads/2026/04/price-2026.pdf | grep -iE "^link|^x-robots-tag"`;

export default {
  slug: "agency-pdf-to-html-ai-search",
  targetQueries: [
    "PDF AI検索 対策",
    "PDF HTML化 LLMO",
    "PDF AIに読まれる",
    "PDF vs HTML AI search citations",
    "convert PDF to HTML for AI search",
    "PDF canonical header SEO",
  ],
  related: ["agency-web-accessibility-ai-search", "ai-crawlers-javascript-rendering", "llms-txt", "agency-content-refresh-service", "agency-aeo-estimate-work-hours"],
  locales: {
    ja: {
      title: "PDFの資料をHTMLにするAI検索対策（制作会社向け） | Nurevo",
      description: "料金表・パンフレット・会社案内のPDFを、どれからHTMLにし、元のPDFをどう残すか。棚卸しの手順、判断表、canonical と noindex のヘッダー、WordPressでの作業、測り方、見積もりの分け方。",
      h1: "PDFの資料をHTMLにするAI検索対策：どれを変えて、元のPDFをどう残すか（制作会社向け）",
      lead: "PDFはGoogleにも登録され、AIの回答に使われることもあります。ただ、スキャンした画像だけのPDFは文字が取れず、表や段組みは読み取りの順番が崩れやすく、構造化データやページの中のリンクの役目も果たせません。料金・サービスの範囲・申込の手順など、お客様がAIに聞かれる事実がPDFにしかないなら、同じ内容のHTMLページを作り、PDFはそのページから「印刷用」として渡す形が扱いやすくなります。元のPDFは消さずにURLを残し、HTMLを正規のページにするか、PDFを検索に出さないかを1本ずつ決めます。",
      intro: [
        "作成日：2026年12月5日（JST）。対象は、お客様のサイトにPDFの資料がたまっている制作会社・WordPress保守会社・フリーランスです。アクセシビリティの作業と一緒に提案する場合は[アクセシビリティ対応とAI検索対策](/guide/agency-web-accessibility-ai-search)、JavaScriptで本文を出すページは[AIのクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering)を参照してください。この記事は、PDFの棚卸しから、変換、元のPDFの扱い、見積もりまでの作業に絞ります。",
        "AIの回答は日や聞き方によって変わります。HTMLにすればChatGPTやPerplexityに必ず表示される、といった約束はできません。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「PDF AI検索」「PDF HTML化」「PDF vs HTML AI search」などで上位に出る日本語5本・英語6本を読みました（2026年12月5日）。日本語は uravation の3本（PDFの読みやすさ、自治体、製造業。2026年7〜9月）、[Web担当者Forum](https://webtan.impress.co.jp/e/2024/06/06/47091)（2024年6月）、Zenn の個人の検証、英語は [Analyze AI](https://www.tryanalyze.ai/blog/seo-for-pdfs)（2026年4月）、[MaxAEO](${SRC.maxaeo})（2026年7月、11月更新）、[Siteimprove](https://www.siteimprove.com/blog/why-pdfs-are-not-ideal-for-seo/)（2026年11月更新）、[Found](https://www.found.co.uk/blog/dealing-with-pdfs-an-seos-guide/)（2024年11月）、[IR Impact](https://www.ir-impact.com/2026/02/how-can-iros-increase-annual-report-visibility-in-generative-ai/)（2026年2月）、[GreenBanana SEO](https://greenbananaseo.com/4-file-types-ai-prefers-citations-video-31/)（2026年11月更新）です。`,
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["元のPDFの扱い（canonical のヘッダー・noindex）", "PDFに正規URLを指定する方法を具体的に書いていたのは2024年の Found だけ。AI検索の記事は「HTMLも作る」で終わり、PDFとHTMLのどちらが検索に出るかを決めていない"],
              ["WordPressでの手順", "PDFがメディアに上がる場所、ヘッダーがPHPでは付かないこと、添付ファイルのページの扱いを書いた記事がない"],
              ["どの資料から変えるか", "資料の種類ごとの判断は一部の記事だけ。お客様のサイトの何十本ものPDFを並べて順番を決める手順がない"],
              ["測り方", "「AIに聞いてみる」が中心。AIからPDFへ直接来た人はGA4に出ないことに触れた記事がない"],
              ["制作会社の見積もりと毎月の運用", "変換の作業をどう分けて見積もり、お客様が新しいPDFを上げたときにどうするかがない"],
              ["数字の根拠", "「AIはHTMLを強く好む」などの言い切りに出典がない記事が多い。測った記事は売り手自身の小さな試験だった"],
            ],
            caption: "読んだ記事の個別の評価ではなく、PDFをHTMLにする作業を請けるときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "公式の情報で分かっていること、分かっていないこと",
          paragraphs: [
            `Googleは、登録できるファイルの種類としてPDFを挙げています（[Google によるインデックス登録が可能なファイル形式](${SRC.fileTypes})、2026年2月3日更新）。2011年の公式ブログでは、PDFの検索結果のタイトルは主にPDFのタイトル情報（メタデータ）とリンクの文字から決まること、PDFの中の画像は当時は登録していないこと、パスワードや暗号化のかかったPDFは登録しないこと、検索に出したくないPDFはHTTPヘッダーの X-Robots-Tag: noindex で止められることが説明されています（[Google 検索結果における PDF](${SRC.pdfBlogJa})）。古い記事なので、細かな扱いは今と違う可能性があります。`,
            `2026年10月13日のGoogleのポッドキャスト「Search Off the Record」を報じた[TechWyse の記事](${SRC.techwyse})（10月15日）によると、GoogleはPDFを内部でHTMLのような形に変えてから処理し、PDFはAI OverviewsやAI モードに出ることはあるが特別に有利なわけではなく、スキャンした画像だけのPDFは文字が取れないことがあり、PDFを差し替えても反映に時間がかかることがある、と話されています。番組そのものではなく報道の要約です。`,
            "ChatGPTやPerplexityが、PDFをどこまで取得し、どう文字にしているかを説明した公式の資料は見つけられませんでした。分からないことは分からないまま、取得の記録（アクセスログ）と実際の答えで確かめるのが現実的です。",
          ],
        },
        {
          heading: "売り手の試験：PDFだけより、HTMLのページを添えた方が引用された",
          paragraphs: [
            `AEOツールの MaxAEO は、PDF・動画・音声・ウェビナーを公開し、8つのAI（ChatGPT の検索、Gemini、Perplexity、Claude、Copilot、Grok、Google のAI モードとAI Overviews）に1つの形式あたり48回ずつ聞く試験をしています（2026年7月8〜10日、米国、[MaxAEO の記事](${SRC.maxaeo})）。PDFだけのときに引用されたのは48回中17回（35.4%）、同じ内容のHTMLのページを添えると48回中29回（60.4%）でした。4つの形式を合わせると、HTMLを添えたときの引用109回のうち82回（75.2%）はHTMLのページの方が引用されています。`,
            "同社自身、1回の試験で2回ずつしか聞いていないこと、HTMLを添えた条件ではURLと文字の両方が増えていて形式の効果を分けられないことを限界として書いています。売り手自身の、方向を示す程度の結果として読みます。それでも、「PDFだけ」より「HTMLのページ＋PDF」の方が答えに使われる入口が増える、という作業の考え方とは合っています。",
          ],
        },
        {
          heading: "手順1：お客様のサイトのPDFを棚卸しする",
          paragraphs: [
            "最初にPDFを全部並べ、1本ずつ「中身」「文字が取れるか」「今も正しいか」「どこからリンクされているか」を表にします。WordPressなら、メディアに上がったPDFは WP-CLI で一覧にできます。テーマやプラグインの外に置いたPDFは、サイトのクロールツールやサーバーのファイル一覧で拾います。",
          ],
          code: INVENTORY,
          after: [
            "pdftotext で文字がほとんど出ないPDFは、スキャンした画像か、文字を図形にしたものです。pdfinfo の Title が空か「Microsoft Word - 文書1」のようなものなら、検索結果のタイトルが意図しないものになりやすい状態です。Encrypted が yes で開くのにパスワードが要るPDFは、検索にもAIにも読まれない前提で扱います。",
            "Search Console の検索パフォーマンスで「ページ」に .pdf を含むものに絞ると、どのPDFに検索から人が来ているかが分かります。AIのクローラーの取得は、上のようにアクセスログのユーザーエージェントで数えます（名前の一覧は[robots.txt の書き方](/guide/robots-txt-ai-crawlers)にまとめています）。",
          ],
        },
        {
          heading: "手順2：どれをHTMLにするか決める",
          table: {
            head: ["資料", "おすすめ", "理由"],
            rows: [
              ["料金表・メニュー表", "HTMLにする（最優先）", "AIに最も聞かれる事実。改定のたびに直すのでHTMLの方が更新しやすい"],
              ["サービス案内・パンフレット", "HTMLにする", "対応範囲・流れ・対象者がPDFにしかないことが多い。サービスごとのページに分ける"],
              ["会社案内", "HTMLにする（会社概要のページへ）", "所在地・設立・代表者・許認可は会社概要のページに文字で書く"],
              ["よくある質問・手順書・取扱説明", "HTMLにする", "質問ごとに見出しを付けると、答えの場所がはっきりする"],
              ["製品カタログ・仕様書", "主要な製品からHTMLに", "全部は大変。問い合わせの多い製品の仕様表から"],
              ["申込書・記入用の様式", "PDFのまま", "印刷して書く用途。手続きの説明だけをHTMLにする"],
              ["約款・規約・契約書のひな形", "PDFのまま＋HTMLの要約", "正式な文面はPDF。要約のページに「正式な内容はPDF」と書き、版と日付を合わせる"],
              ["決算公告・IR資料", "PDFのまま（数字の要点はHTMLにしてもよい）", "原本としての役目がある"],
              ["終わったキャンペーンのチラシ・古い版", "消すか noindex", "古い料金がAIの答えに混ざる原因になる"],
            ],
            caption: "一般的な目安です。どの資料から変えるかは、お客様に寄せられる質問と、棚卸しの表のアクセスの数で決めます。",
          },
          after: [
            "古い版のPDFは特に注意が必要です。2023年版と2026年版の料金表が両方とも公開されていると、どちらが今の料金かを機械は判断しにくくなります。古い版は、内部のリンクを外して noindex にするか、今の版のページへ転送します。",
          ],
        },
        {
          heading: "手順3：HTMLのページの作り方",
          list: [
            "1つの資料を1ページに流し込まず、話題ごとにページを分ける（パンフレット1冊 → サービスごとのページ＋会社概要）。",
            "見出しを h2→h3 の順に付け、料金や仕様は画像にせず表ブロックで書く。",
            "ページの上に「最終更新日」と、どの版のPDFと同じ内容かを書く（例：2026年4月版のパンフレットと同じ内容）。",
            "PDFへのリンクは「印刷用のPDF（2.1MB、2026年4月版）」のように、ファイルの種類・大きさ・版を書く。",
            "PDFの中にしかなかった図や写真は、代替テキストを付けて載せ、図の中の数字は本文にも書く。",
            "PDFの側も直せるなら、文書のタイトル情報を正しく入れ、HTMLのページのURLを1ページ目か最後に書いておく。",
          ],
          after: [
            "PDFからの変換ツールで自動でHTMLにすると、段組みの順番が崩れたり、表が画像になったりします。料金や仕様の数字は、変換後に元のPDFと1つずつ照らし合わせてからお客様に確認してもらいます。",
          ],
        },
        {
          heading: "手順4：元のPDFをどう残すか",
          paragraphs: [
            `PDFのURLは消さずに残すのが基本です。外部のサイトやメール、印刷物のQRコードからリンクされていることがあり、消すとリンク切れになります。そのうえで、PDFとHTMLのどちらを検索に出すかを1本ずつ決めます。Googleは、PDFのようなHTMLでない文書には、HTTPヘッダーの Link: <URL>; rel="canonical" で正規のURLを伝えられるとしており、URLは絶対URLで書き、方法は1つに絞るよう勧めています（[正規URLを指定する方法](${SRC.canonical})、2026年7月10日更新。ヘッダーの方法はウェブ検索の結果だけが対象）。`,
          ],
          table: {
            head: ["やり方", "向いている場合", "注意"],
            rows: [
              ["A. PDFに canonical のヘッダー（HTMLを正規に）", "HTMLとPDFが同じ内容で、PDFも配布し続ける", "内容がずれるとHTMLが正規として扱われないことがある。改定のたびに両方を直す"],
              ["B. PDFに noindex のヘッダー", "PDFは印刷用・配布用だけにしたい、古い版を検索から外したい", "robots.txt でPDFを止めると、noindex のヘッダー自体が読まれなくなる"],
              ["C. 今の版のページへ転送（301）", "古い版で、もう配る必要がない", "印刷物のQRコードのリンク先なら、転送先で何が変わったかを書く"],
              ["D. 何もしない", "PDFにしかない価値があり、HTMLは要約だけ", "PDFが検索に出続ける。PDFのタイトル情報は直しておく"],
            ],
            caption: "どれを選んでも、AIの回答にPDFが出なくなる、HTMLだけが引用される、という保証はありません。",
          },
          code: HEADERS,
          after: [
            "WordPressでは、PDFは /wp-content/uploads/ に置かれ、ふつうはPHPを通らずにWebサーバーがそのまま返します。そのため、WordPressのプラグインの設定ではPDFのヘッダーを付けられないことが多く、.htaccess か nginx の設定、ホスティングの管理画面で付けます。共用サーバーでは mod_headers が使えるかを先に確かめ、付けたあと curl -sI で実際に返っているかを見ます。",
          ],
        },
        {
          heading: "WordPressでの手順（Nurevoを使う場合）",
          list: [
            "棚卸し：上の WP-CLI でPDFの一覧を出す。PDFを差し替えると同じ名前でもURLの末尾に -1 などが付いて変わることがあるので、「どのURLがどこからリンクされているか」を一覧に入れておく。",
            `添付ファイルのページ：WordPress 6.4 から、新しく作ったサイトでは添付ファイルのページが無効になり、ファイルそのものへ転送されます。古いサイトからの更新では有効のまま残ります（option の wp_attachment_pages_enabled、[WordPress の開発者向けのお知らせ](${SRC.wpAttach})）。PDFごとに中身の薄いページが公開されていないか確かめ、必要なら0にする。`,
            "HTMLのページ：固定ページでサービスや料金のページを作り、表ブロックで料金を書き、印刷用のPDFへのリンクを置く。本文中のPDFへのリンクは、新しいHTMLのページへ張り替える。",
            "ヘッダー：PDFの canonical か noindex を .htaccess か nginx で付ける（上の例）。",
            "llms.txt：Nurevo の /llms.txt は、公開中の固定ページと投稿（更新の新しい30件）を載せ、メディアのPDFは載せません。HTMLにしたページは自動で入ります。印刷用のPDFも案内したいときは、webmcp_canary_llms_txt_lines フィルターで行を足せます。",
            "よくある質問：PDFの「よくある質問」は、Nurevo の設定で質問と答えを入れ、「Nurevo FAQ」ブロックでページに出す。FAQPage の構造化データはそのページにだけ出る。",
            `プラグインは無料です（[WordPress.org](${WP_ORG})）。Yoast SEO・Rank Math・All in One SEO・Slim SEO、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と併用しても構造化データは重複しません。なお、Nurevo はPDFをHTMLに変換せず、PDFのヘッダーも付けません。`,
          ],
        },
        {
          heading: "確かめ方：変換の前と後で同じものを測る",
          list: [
            "検索：Search Console で、PDFとHTMLのページそれぞれの表示回数・クリック数を、変換の前後4週間で比べる。canonical を付けたPDFが、しばらくして結果に出にくくなるかも見る。",
            "AIのクローラー：アクセスログで、PDFとHTMLのページへのAIのクローラーの取得回数を数える。",
            "人の流入：GA4の参照元で chatgpt.com・perplexity.ai などからの流入を見る。ただし、AIの回答からPDFへ直接来た人は、PDFにGA4のタグが入らないためGA4には出ない。HTMLにすると、AIからの流入が初めて数えられるようになる面もある。",
            "AIの答え：料金や対応範囲について、同じ質問を同じAIに同じ回数だけ聞き、答えと出典のURLを記録する。Nurevo の無料のAIチェック（月3問、Perplexity）や Pro の計測（ベータ、Perplexity）も使える。1回の結果で判断しない。",
          ],
        },
        {
          heading: "見積もりと毎月の作業にする",
          table: {
            head: ["項目", "中身", "数え方の例"],
            rows: [
              ["棚卸し", "PDFの一覧・文字の有無・リンク元・アクセス数の表", "サイト1つあたり"],
              ["判断の打ち合わせ", "どれをHTMLにし、元のPDFをどう扱うかを決める", "1回"],
              ["HTMLのページ作成", "見出し・表・画像の代替テキスト・数字の照合", "ページ数（PDFのページ数ではなく、作るHTMLのページ数）"],
              ["ヘッダーの設定", "canonical / noindex / 転送、curl での確認", "PDFの本数"],
              ["内部リンクの張り替え", "本文中のPDFへのリンクをHTMLのページへ", "サイト1つあたり"],
              ["前後の計測", "Search Console・ログ・AIの答えの記録", "変換の前と4週間後"],
            ],
            caption: "金額は自社の作業時間から組み立てます。この記事では相場は示していません。",
          },
          after: [
            "見積もりの組み立て方は[AI検索対策の見積もりの出し方](/guide/agency-aeo-estimate-work-hours)にまとめています。",
            "納品後は、お客様が新しいPDFを上げることで元に戻りがちです。毎月の保守に「新しく上がったPDFの確認（HTMLのページが要るか、古い版を外したか）」を1行入れておくと、続けやすくなります。既存のページの定期的な見直しの組み方は[既存記事の更新サービス](/guide/agency-content-refresh-service)を参照してください。",
          ],
        },
        {
          heading: "始める前の確認表",
          list: [
            "お客様のサイトのPDFを全部一覧にし、リンク元とアクセス数を入れた。",
            "pdftotext と pdfinfo で、文字が取れないPDF・タイトルが空のPDF・暗号化されたPDFを分けた。",
            "料金表・サービス案内・会社案内からHTMLにする順番を決めた。",
            "申込書や約款のように、PDFのまま残す資料と理由をお客様と決めた。",
            "HTMLのページに最終更新日と、どの版のPDFと同じ内容かを書いた。",
            "PDFのURLは消さず、canonical・noindex・転送のどれにするかを1本ずつ決めた。",
            "ヘッダーを付けたあと、curl -sI で実際に返っていることを確かめた。",
            "古い版のPDFが公開されたままになっていないことを確かめた。",
            "本文中のPDFへのリンクを、新しいHTMLのページへ張り替えた。",
            "変換の前のSearch Console・ログ・AIの答えを記録し、4週間後に同じ条件で比べる日を決めた。",
          ],
        },
      ],
      faqs: [
        { q: "PDFはAIに読まれないのですか？", a: "読まれることはあります。GoogleはPDFを登録しており、AI OverviewsなどにPDFが出ることもあると報じられています。ただ、スキャンした画像だけのPDFは文字が取れず、表や段組みは読み取りが崩れやすいため、AIに聞かれる事実はHTMLにも書く方が確実です。" },
        { q: "HTMLにしたら、元のPDFは消した方がよいですか？", a: "消さずにURLを残すのが基本です。外部や印刷物からのリンクが切れるためです。HTMLを正規にする canonical のヘッダーを付けるか、PDFを検索に出さない noindex のヘッダーを付けるかを、1本ずつ決めます。" },
        { q: "PDFとHTMLで同じ内容を公開すると重複になりますか？", a: "同じ内容が2つのURLにある状態にはなります。GoogleはPDFのようなファイルにHTTPヘッダーで正規のURLを伝える方法を案内しているので、どちらを正規にするかを決めて伝えます。" },
        { q: "robots.txt でPDFを止めればよいですか？", a: "勧めません。robots.txt で取得を止めると、noindex のヘッダーも読まれず、他のサイトからのリンクだけでURLが残ることがあります。検索から外したいなら、取得はさせたうえで noindex のヘッダーを付けます。" },
        { q: "WordPressのプラグインでPDFにヘッダーを付けられますか？", a: "多くの場合できません。PDFは /wp-content/uploads/ からWebサーバーがそのまま返すため、PHPが動かないからです。.htaccess や nginx の設定、ホスティングの管理画面で付けます。" },
        { q: "パンフレットが50ページあります。全部HTMLにすべきですか？", a: "全部でなくてかまいません。料金・サービスの範囲・会社の情報など、お客様に聞かれる事実の部分から、話題ごとのページに分けて作ります。デザインを見せるためのページはPDFのままでよいことが多いです。" },
        { q: "NurevoはPDFをHTMLにしてくれますか？", a: "しません。Nurevo は、作ったHTMLのページを llms.txt に載せ、構造化データやよくある質問を出す側の作業を受け持ちます。PDFの変換とPDFのヘッダーの設定は、制作の作業として別に行います。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず1つのお客様のサイトで、AIから読める状態を確かめる",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの許可の状態が分かります。PDFの棚卸しの表と並べて、提案の最初の資料に使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Gemini・Search ConsoleはGoogle LLCの商標です。Claude、Microsoft Copilot、Grok、Adobe Acrobat、WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、MaxAEOはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Client PDFs to HTML pages for AI search: an agency guide | Nurevo",
      description: "Which client PDFs to convert to HTML first and what to do with the original: inventory, decision table, canonical and noindex headers, WordPress steps, measurement.",
      h1: "Turning a client's PDFs into HTML pages for AI search: which to convert, and what to do with the original PDF (for agencies)",
      lead: "PDFs are indexed by Google and sometimes end up in AI answers. But a scanned, image-only PDF has no text to extract, tables and columns are easily read in the wrong order, and a PDF cannot carry structured data or the internal links a page has. When the facts customers ask AI about (prices, service scope, how to apply) live only in a PDF, it is easier to publish the same content as an HTML page and offer the PDF from that page as the print version. Keep the PDF's URL alive and decide, file by file, whether the HTML page becomes the canonical one or the PDF is kept out of search.",
      intro: [
        "Written 5 December 2026 (JST). This guide is for web agencies, WordPress care companies and freelancers whose clients have piled up PDF documents. If you are pitching it together with accessibility work, see [accessibility and AI search](/guide/agency-web-accessibility-ai-search); for pages that render their content with JavaScript, see [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering). This guide covers the work itself: inventory, conversion, handling the original PDF, and estimating.",
        "AI answers change by day and by wording. No conversion can promise that ChatGPT or Perplexity will show a site.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We read five Japanese and six English articles that rank for queries such as "PDF AI search" and "PDF vs HTML AI search" (5 December 2026). The Japanese set: three Uravation posts (PDF readability, local government, manufacturing; July to September 2026), [Web Tantousha Forum](https://webtan.impress.co.jp/e/2024/06/06/47091) (June 2024) and a personal Zenn experiment. The English set: [Analyze AI](https://www.tryanalyze.ai/blog/seo-for-pdfs) (April 2026), [MaxAEO](${SRC.maxaeo}) (July 2026, updated November), [Siteimprove](https://www.siteimprove.com/blog/why-pdfs-are-not-ideal-for-seo/) (updated November 2026), [Found](https://www.found.co.uk/blog/dealing-with-pdfs-an-seos-guide/) (November 2024), [IR Impact](https://www.ir-impact.com/2026/02/how-can-iros-increase-annual-report-visibility-in-generative-ai/) (February 2026) and [GreenBanana SEO](https://greenbananaseo.com/4-file-types-ai-prefers-citations-video-31/) (updated November 2026).`,
          ],
          table: {
            head: ["Gap", "Why it matters"],
            rows: [
              ["What to do with the original PDF (canonical header, noindex)", "Only Found (2024) explained how to set a canonical URL for a PDF. The AI search articles stop at 'add an HTML version' and never decide which of the two should appear in search"],
              ["WordPress steps", "None says where PDFs live in WordPress, that PHP plugins usually cannot add headers to them, or how attachment pages behave"],
              ["Which documents to convert first", "Only some give a per-document view. None shows how to line up dozens of client PDFs and set an order"],
              ["Measurement", "Mostly 'ask the AI'. None mentions that people who reach a PDF straight from an AI answer never show up in GA4"],
              ["Agency estimate and monthly upkeep", "No breakdown of the work, and nothing on what happens when the client uploads the next PDF"],
              ["Evidence for numbers", "Claims such as 'AI strongly prefers HTML' are often unsourced. The one measured result is a vendor's own small test"],
            ],
            caption: "Not a review of each article; these are the gaps that matter when you take on PDF-to-HTML work.",
          },
        },
        {
          heading: "What official sources say, and what they do not",
          paragraphs: [
            `Google lists PDF among the file types it can index ([File types indexable by Google](${SRC.fileTypes}), updated 3 February 2026). A 2011 Search Central blog post explained that a PDF's title in results comes mainly from its title metadata and the anchor text of links to it, that images inside PDFs were not indexed at the time, that password-protected or encrypted PDFs are not indexed, and that a PDF can be kept out of search with an X-Robots-Tag: noindex HTTP header ([PDFs in Google search results](${SRC.pdfBlogEn})). The post is old, so details may have changed.`,
            `According to [TechWyse's report](${SRC.techwyse}) (15 October 2026) on the 13 October 2026 episode of Google's Search Off the Record podcast, Google converts PDFs to an HTML-like form internally; PDFs can appear in AI Overviews and AI Mode with no special advantage; scanned, image-only PDFs may have no extractable text; and an updated PDF can take longer to be reflected. That is a summary by a news site, not the episode itself.`,
            "We found no official documentation explaining how far ChatGPT or Perplexity fetch PDFs or how they extract their text. Treat that as unknown and check it with access logs and real answers.",
          ],
        },
        {
          heading: "A vendor test: an HTML page next to the PDF got cited more",
          paragraphs: [
            `The AEO tool MaxAEO published a PDF, a video, a podcast and a webinar and asked eight AI surfaces (ChatGPT search, Gemini, Perplexity, Claude, Copilot, Grok, Google AI Mode and AI Overviews) 48 times per format (8 to 10 July 2026, US; [MaxAEO's write-up](${SRC.maxaeo})). The PDF alone was cited in 17 of 48 answers (35.4%); with a matching HTML page added, 29 of 48 (60.4%). Across all four formats, 82 of the 109 citations (75.2%) in the HTML condition pointed to the HTML page rather than the original file.`,
            "The company itself lists the limits: two runs per prompt, and the HTML condition added both a URL and more text, so the effect of format cannot be separated. Read it as a vendor's directional result. It still fits the working idea that 'HTML page plus PDF' gives AI more ways in than 'PDF only'.",
          ],
        },
        {
          heading: "Step 1: inventory the client's PDFs",
          paragraphs: [
            "Start by listing every PDF and recording, per file, what it contains, whether its text can be extracted, whether it is still correct and where it is linked from. On WordPress, PDFs in the media library can be listed with WP-CLI. PDFs placed outside WordPress can be found with a site crawler or a server file listing.",
          ],
          code: INVENTORY_EN,
          after: [
            "A PDF that yields almost no text from pdftotext is a scan or has its text turned into outlines. If pdfinfo shows an empty Title or something like 'Microsoft Word - Document1', the search result title is likely to be wrong. Treat a PDF that is encrypted and needs a password to open as unreadable by search and AI alike.",
            "In Search Console's performance report, filter pages containing .pdf to see which PDFs get search visits. Count AI crawler fetches by user agent in the access log, as above (the names are listed in [the robots.txt guide](/guide/robots-txt-ai-crawlers)).",
          ],
        },
        {
          heading: "Step 2: decide which documents to convert",
          table: {
            head: ["Document", "Recommendation", "Why"],
            rows: [
              ["Price list, menu", "Convert (first)", "The facts AI is asked about most. Prices change, and HTML is easier to update"],
              ["Service guide, brochure", "Convert", "Scope, process and who it is for often exist only in the PDF. Split it into one page per service"],
              ["Company profile", "Convert (into the company page)", "Address, founding year, representative and licences belong in text on the company page"],
              ["FAQ, how-to, manual", "Convert", "A heading per question shows where each answer is"],
              ["Product catalogue, spec sheet", "Convert the main products first", "Converting everything is heavy. Start with the spec tables of the most asked-about products"],
              ["Application form to fill in", "Keep as PDF", "Meant for printing. Put only the explanation of the procedure in HTML"],
              ["Terms, policies, contract templates", "Keep as PDF plus an HTML summary", "The PDF is the formal text. Say on the summary page that the PDF governs, and keep version and date in step"],
              ["Statutory notices, investor documents", "Keep as PDF (an HTML summary of key figures is fine)", "They serve as the original record"],
              ["Ended campaign flyers, old versions", "Remove or noindex", "Old prices leak into AI answers"],
            ],
            caption: "A general guide. Set the order from the questions the client actually receives and the visit counts in your inventory.",
          },
          after: [
            "Old versions deserve special care. If the 2023 and 2026 price lists are both public, a machine has a hard time telling which is current. Unlink old versions and noindex them, or redirect them to the current page.",
          ],
        },
        {
          heading: "Step 3: how to build the HTML page",
          list: [
            "Do not pour one document into one page; split by topic (one brochure becomes a page per service plus the company page).",
            "Use headings in order (h2, then h3) and put prices and specs in a table block, not an image.",
            "At the top, state the last-updated date and which PDF version the page matches (for example, 'same content as the April 2026 brochure').",
            "Label the PDF link with type, size and version, such as 'Print version (PDF, 2.1 MB, April 2026)'.",
            "Bring over figures and photos that existed only in the PDF with alt text, and write any numbers in them into the text too.",
            "If you can edit the PDF, set its document title properly and print the HTML page's URL on the first or last page.",
          ],
          after: [
            "Automatic PDF-to-HTML converters often scramble column order or turn tables into images. Check every price and spec against the original PDF after conversion, then have the client confirm them.",
          ],
        },
        {
          heading: "Step 4: what to do with the original PDF",
          paragraphs: [
            `As a rule, keep the PDF's URL. Other sites, emails and QR codes on printed material may link to it, and deleting it breaks those links. Then decide, file by file, whether the PDF or the HTML page should appear in search. Google says that for non-HTML documents such as PDFs you can state the canonical URL with an HTTP header, Link: <URL>; rel="canonical", using an absolute URL, and recommends choosing one method ([How to specify a canonical URL](${SRC.canonical}), updated 10 July 2026; the header method applies to web search results only).`,
          ],
          table: {
            head: ["Approach", "When it fits", "Watch out for"],
            rows: [
              ["A. Canonical header on the PDF (HTML is canonical)", "HTML and PDF have the same content and you keep distributing the PDF", "If the two drift apart, the HTML may not be treated as canonical. Update both on every revision"],
              ["B. Noindex header on the PDF", "The PDF is only for printing or handouts, or you want an old version out of search", "If robots.txt blocks the PDF, the noindex header is never read"],
              ["C. 301 redirect to the current page", "An old version nobody needs any more", "If printed QR codes point to it, say on the target page what changed"],
              ["D. Leave it", "The PDF has value of its own and the HTML is only a summary", "The PDF keeps appearing in search. At least fix its title metadata"],
            ],
            caption: "None of these guarantees that the PDF disappears from AI answers or that only the HTML page gets cited.",
          },
          code: HEADERS_EN,
          after: [
            "On WordPress, PDFs live under /wp-content/uploads/ and are usually served straight by the web server without going through PHP. A WordPress plugin setting therefore often cannot add headers to them; use .htaccess, the nginx config or the host's control panel. On shared hosting, first check that mod_headers is available, and afterwards confirm with curl -sI that the header is actually returned.",
          ],
        },
        {
          heading: "WordPress steps (with Nurevo)",
          list: [
            "Inventory: list the PDFs with the WP-CLI command above. Replacing a PDF, even with the same file name, can change its URL (a suffix such as -1 is added), so record which URL is linked from where.",
            `Attachment pages: since WordPress 6.4, new installs have attachment pages disabled and redirected to the file itself, while upgraded sites keep them enabled (the wp_attachment_pages_enabled option; see [the WordPress core note](${SRC.wpAttach})). Check whether a thin page is published for each PDF and set the option to 0 if needed.`,
            "HTML pages: build service and price pages as WordPress pages, write prices in a table block and link to the print PDF. Repoint links to the PDF inside your content to the new HTML pages.",
            "Headers: add the canonical or noindex header to PDFs in .htaccess or nginx (examples above).",
            "llms.txt: Nurevo's /llms.txt lists published pages and posts (the 30 most recently modified) and does not list PDFs from the media library. Your new HTML pages are included automatically. To mention the print PDFs too, add lines with the webmcp_canary_llms_txt_lines filter.",
            "FAQ: move a PDF's FAQ into Nurevo's settings and show it with the 'Nurevo FAQ' block. FAQPage structured data is published on that page only.",
            `The plugin is free ([WordPress.org](${WP_ORG})) and works alongside Yoast SEO, Rank Math, All in One SEO, Slim SEO and, from 0.9.1, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data. Nurevo does not convert PDFs to HTML and does not add headers to PDFs.`,
          ],
        },
        {
          heading: "Measuring: the same things before and after",
          list: [
            "Search: in Search Console, compare impressions and clicks for the PDF and the HTML page over four weeks before and after. Watch whether a PDF with a canonical header gradually appears less.",
            "AI crawlers: count AI crawler fetches of the PDF and the HTML page in the access log.",
            "Visitors: look at chatgpt.com, perplexity.ai and similar referrers in GA4. People who open a PDF straight from an AI answer do not appear in GA4, because a PDF carries no GA4 tag; converting to HTML is also what makes that traffic countable.",
            "AI answers: ask the same AI the same questions about prices and scope the same number of times and record the answers and source URLs. Nurevo's free AI check (three questions a month, Perplexity) and Pro measurement (beta, Perplexity) can help. Do not judge from a single run.",
          ],
        },
        {
          heading: "Estimating it and making it monthly work",
          table: {
            head: ["Line item", "What it covers", "How to count it"],
            rows: [
              ["Inventory", "Table of PDFs with text check, linking pages and visits", "Per site"],
              ["Decision meeting", "Which documents to convert and how to handle each original PDF", "Once"],
              ["Building HTML pages", "Headings, tables, alt text, checking every number", "Per HTML page built (not per PDF page)"],
              ["Header setup", "Canonical, noindex or redirect, verified with curl", "Per PDF"],
              ["Relinking", "Point in-content PDF links to the HTML pages", "Per site"],
              ["Before/after measurement", "Search Console, logs, recorded AI answers", "Before and four weeks after"],
            ],
            caption: "Build prices from your own hours. This guide gives no market rates. Outside Japan, Nurevo's plans are priced in USD (Standard USD 20/month, Pro from USD 99/month).",
          },
          after: [
            "For building the estimate, see [how to estimate AI search work](/guide/agency-aeo-estimate-work-hours).",
            "After delivery, the next PDF the client uploads tends to undo the work. Adding one line to the monthly care plan, 'check newly uploaded PDFs (does it need an HTML page; was the old version removed)', keeps it going. For scheduled reviews of existing pages, see [the content refresh service](/guide/agency-content-refresh-service).",
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Listed every PDF on the client's site with linking pages and visit counts.",
            "Used pdftotext and pdfinfo to flag PDFs with no text, an empty title or encryption.",
            "Set the conversion order, starting with price lists, service guides and the company profile.",
            "Agreed with the client which documents stay PDF-only (forms, terms) and why.",
            "Put a last-updated date and the matching PDF version on each HTML page.",
            "Kept every PDF URL and chose canonical, noindex or redirect for each one.",
            "Confirmed with curl -sI that the headers are actually returned.",
            "Confirmed no old versions are still public.",
            "Repointed in-content PDF links to the new HTML pages.",
            "Recorded Search Console, log and AI answer baselines and set a date four weeks out to compare under the same conditions.",
          ],
        },
      ],
      faqs: [
        { q: "Can AI read PDFs at all?", a: "Sometimes. Google indexes PDFs, and PDFs have been reported to appear in AI Overviews. But scanned, image-only PDFs have no extractable text and tables or columns are easily misread, so the facts people ask AI about are safer in HTML too." },
        { q: "Should we delete the PDF once the HTML page exists?", a: "Usually not. Keep the URL so links from other sites and printed material do not break. Then decide per file whether to add a canonical header pointing to the HTML page or a noindex header." },
        { q: "Is publishing the same content as PDF and HTML duplicate content?", a: "The same content does sit at two URLs. Google documents an HTTP header that states the canonical URL for files such as PDFs, so decide which one is canonical and say so." },
        { q: "Can we just block PDFs in robots.txt?", a: "We advise against it. If robots.txt blocks fetching, a noindex header is never read and the URL can remain known through links from elsewhere. To keep a PDF out of search, let it be fetched and send a noindex header." },
        { q: "Can a WordPress plugin add headers to PDFs?", a: "Often not. PDFs are served from /wp-content/uploads/ directly by the web server, so PHP never runs. Use .htaccess, the nginx config or the host's control panel." },
        { q: "The brochure is 50 pages. Do we convert all of it?", a: "No. Start with the facts customers ask about (prices, scope, company details) and split them into pages by topic. Pages that exist to show design can often stay in the PDF." },
        { q: "Does Nurevo convert PDFs to HTML?", a: "No. Nurevo handles the other side: listing your HTML pages in llms.txt and publishing structured data and FAQs. Converting PDFs and setting PDF headers is separate build work." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Start by checking one client site from the AI side",
        body: "The free AI readability check needs no sign-up: enter a URL to see the state of structured data, llms.txt and AI crawler access. Put it next to your PDF inventory as the first page of a proposal.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google, Gemini and Search Console of Google LLC. Claude, Microsoft Copilot, Grok, Adobe Acrobat, WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and MaxAEO are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
