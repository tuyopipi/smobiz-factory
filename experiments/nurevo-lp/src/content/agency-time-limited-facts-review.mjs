// Content page (agencies / WordPress care companies / freelancers): turning
// the review of a client's time-limited facts (law changes and deadlines, tax
// measures with an end date, subsidy windows, price revisions, campaigns,
// guideline and standard revisions, seasonal intake) into a monthly service,
// so AI answers do not keep repeating a fact that has expired.
// Separate from agency-content-refresh-service (article-level review of blog
// posts: keep / update / rewrite / merge / retire), fix-business-listings-ai-
// search (fixing listings after AI already got a fact wrong),
// agency-regulated-industry-clients-ai-search (legal review of AI-facing copy)
// and business-hours-holidays-ai-search (opening hours). This page is about a
// fact-level register with an end date, a source and the "after" wording
// prepared in advance.
//
// Written 2026-12-06 14時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt 0.9.2 and the plugin source as read for earlier guides):
// - On single posts/pages without an SEO plugin article node, Nurevo publishes
//   dateModified from WordPress's modified date; with Yoast / Rank Math /
//   AIOSEO / Slim SEO the SEO plugin's WebPage/Article stay as they are.
// - /llms.txt: published pages and posts, 30 most recently modified; cached
//   and refreshed when posts or settings change (Cache-Control max-age=300);
//   pages can be left out from the editor panel; filter
//   webmcp_canary_llms_txt_lines.
// - FAQ entered in Settings, shown with the Nurevo FAQ block; per-page FAQ.
// - Free AI check: three questions a month on Perplexity, built from business
//   type and area, never the business name; records whether the business was
//   named / site cited. It does not judge whether a stated fact is current
//   (said openly). Pro measurement (beta) on Perplexity.
// - 0.9.1+: coexists with SEO SIMPLE PACK and VK All in One Expansion Unit.
//
// Outside facts (read 2026-12-06 unless noted):
// - Seer Interactive study (2026-07-24): 7,683 dated cited pages, 47,097
//   citations, ChatGPT / Gemini / Perplexity, Mar-Jun 2026; 75% updated within
//   a year; four client brands; correlational. Quoted with its limits.
// - Ahrefs (ja, published 2025-08, updated 2026-02-23): ~17M citations across
//   7 platforms; cited pages 25.7% fresher than organic results; "publication
//   date" is estimated from first crawl. Quoted with its limits.
// - SEJ, Carolyn Shelby (2026-09-07): brand claim audit (fact-level). Named
//   as the closest prior work.
// - MOJ minji05_00599 / 00693, houmukyoku page7_000017, NTA No.7191, MHLW
//   001683594.pdf: dates as verified for judicial-scrivener-office-ai-search
//   (2026-12-06 08時) and agency-regulated-industry-clients-ai-search
//   (2026-11-27). Used only as examples of facts with dates.
// - Google "Influence your byline dates" (last updated 2026-02-20, read
//   2026-11-18 for agency-content-refresh-service): visible date labelled,
//   datePublished/dateModified, agree with each other.
// - Google "AI features and your website": no special optimization required.
// - schema.org via schema-dts 2.1.0 (installed 2026-12-06): CreativeWork
//   dateModified / expires; Offer priceValidUntil / validFrom / validThrough.
// Not stated on purpose: market prices for this service; how fast ChatGPT or
// Perplexity pick up a change (no primary source); the Nerdbot article (could
// not be fetched); unsourced shelf-life figures from MarTech / AirOps.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  seer: "https://www.seerinteractive.com/blog/study-content-recencys-impact-on-ai-visibility-in-2026",
  ahrefsJa: "https://ahrefs.com/ja/blog/do-ai-assistants-prefer-to-cite-fresh-content/",
  ahrefsEn: "https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/",
  sej: "https://www.searchenginejournal.com/your-biggest-ai-search-risk-is-conflicting-information/586904/",
  pravin: "https://www.pravinkumar.co/blog/why-ai-answers-about-your-company-are-out-of-date-2026",
  thrive: "https://thriveagency.com/news/how-to-correct-outdated-business-information-in-ai/",
  siteimprove: "https://www.siteimprove.com/blog/maintaining-content-freshness-for-ai-search/",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/aio/%e7%94%9f%e6%88%90ai%e6%a4%9c%e7%b4%a2%e3%81%ab%e5%bc%95%e7%94%a8%e3%81%95%e3%82%8c%e7%b6%9a%e3%81%91%e3%82%8b%e3%82%b3%e3%83%b3%e3%83%86%e3%83%b3%e3%83%84%e6%9b%b4%e6%96%b0%e3%83%bb%e9%ae%ae%e5%ba%a6/",
  uravation: "https://uravation.com/llmo/ai-search-content-refresh/",
  inheritDuty: "https://www.moj.go.jp/MINJI/minji05_00599.html",
  addressDuty: "https://www.moj.go.jp/MINJI/minji05_00693.html",
  exempt: "https://houmukyoku.moj.go.jp/homu/page7_000017.html",
  nta7191: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7191.htm",
  mhlwAd: "https://www.mhlw.go.jp/content/001683594.pdf",
  bylineJa: "https://developers.google.com/search/docs/appearance/publication-dates?hl=ja",
  bylineEn: "https://developers.google.com/search/docs/appearance/publication-dates",
  aiFeaturesJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  aiFeaturesEn: "https://developers.google.com/search/docs/appearance/ai-features",
};

const FIND = `# 1. 期限・年度・「現在」を含む記載を、投稿と固定ページの本文から探す
#    （テーブル名の wp_ は、wp db prefix の結果に合わせる）
wp db search '(まで|期限|締切|延長|期間限定|現在|時点|年度)' wp_posts --regex --stats

# 2. 公開中のページを「最後に更新した日」が古い順に並べる
wp post list --post_type=page,post --post_status=publish \\
  --fields=ID,post_title,post_modified,url --orderby=modified --order=ASC --format=csv > pages.csv

# 3. 過ぎた年の日付が残っていないか（例：2025年の日付）
wp db search '2025年[0-9]+月[0-9]+日' wp_posts --regex --stats`;

const FIND_EN = `# 1. Find wording that carries a deadline or an "as of" date in posts and pages
#    (replace wp_ with the result of: wp db prefix)
wp db search '(until|deadline|ends|extended|limited time|as of|currently|valid through)' wp_posts --regex --regex-flags=i --stats

# 2. List published pages by last modified date, oldest first
wp post list --post_type=page,post --post_status=publish \\
  --fields=ID,post_title,post_modified,url --orderby=modified --order=ASC --format=csv > pages.csv

# 3. Dates from a past year still on the site (example: 2025)
wp db search '(January|February|March|April|May|June|July|August|September|October|November|December) [0-9]{1,2}, 2025' wp_posts --regex --stats`;

export default {
  slug: "agency-time-limited-facts-review",
  targetQueries: [
    "AI 古い情報 ホームページ 更新",
    "AI検索 情報の鮮度 制作会社",
    "ホームページ 法改正 記載 見直し 保守",
    "AI outdated information about my business",
    "content freshness AI search agency service",
    "time-sensitive content audit AI answers",
  ],
  related: ["agency-content-refresh-service", "fix-business-listings-ai-search", "agency-regulated-industry-clients-ai-search", "business-hours-holidays-ai-search", "agency-aeo-monthly-service"],
  locales: {
    ja: {
      title: "期限のある記載の見直しを月額にする方法（制作会社向け） | Nurevo",
      description: "法改正の期限、税の特例、補助金の公募、料金改定、キャンペーン。お客様のサイトの「期限のある記載」を台帳にし、期限の前に書き換えて、AIが古い事実を答え続けるのを防ぐ月額の作業の組み方。",
      h1: "期限のある記載の見直しを月額のサービスにする：法改正・特例・料金改定をAIに古いまま答えさせない（制作会社向け）",
      lead: "AIが古い情報を答える原因の多くは、お客様のサイト自身に、期限の過ぎた記載が残っていることです。記事を丸ごと見直す前に、「いつまで正しいか」が決まっている事実（法律の期限、税の特例、補助金の公募、料金、キャンペーン、ガイドラインの版）を1行ずつ台帳にし、根拠と期限後の文言を先に用意しておけば、毎月の保守で漏れなく直せます。この記事は、その台帳の作り方、WordPressでの探し方と直し方、確かめ方、契約への入れ方をまとめます。",
      intro: [
        "作成日：2026年12月6日（JST）。対象は、士業・医療・不動産・製造業・店舗などのサイトを保守している制作会社・WordPress保守会社・フリーランスです。ブログ記事を丸ごと見直すサービスは[既存記事の更新サービス](/guide/agency-content-refresh-service)、AIがすでに間違えている情報の直し方は[AIが自社の情報を間違えるときの直し方](/guide/fix-business-listings-ai-search)にまとめています。この記事は、ページではなく「事実1つ」を単位に、期限で管理する作業に絞ります。",
        "AIの回答は日や聞き方によって変わります。記載を直せば、すぐにChatGPTやPerplexityの答えが変わる、とは約束できません。直した日と、確かめた日を記録して比べます。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「AI 古い情報 更新」「AI検索 鮮度」「AI outdated information business」などで上位に出る日本語6本・英語7本を読みました（2026年12月6日）。日本語は [GMO AIかんたん集客](${SRC.koukoku})（2026年8月、11月更新）、[uravation](${SRC.uravation})（2026年7月）、Ahrefs の日本語版2本、Adobe の製品ドキュメント、SUNGROVE。英語は [Search Engine Journal（Carolyn Shelby 氏）](${SRC.sej})（2026年9月）、[Thrive](${SRC.thrive})（9月）、[Siteimprove](${SRC.siteimprove})（11月更新）、[Seer Interactive](${SRC.seer})（7月）、[Pravin Kumar 氏](${SRC.pravin})（9月）、MarTech（2025年11月）、AirOps（2025年8月）です。`,
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["期限が先に決まっている事実の扱い", "多くの記事は「定期的に更新する」「90日ごと」と書くだけ。法律や特例のように、変わる日が前から分かっている事実を、その日に合わせて直す方法がない"],
              ["ページではなく事実を単位にした管理", "見直しの単位が記事になっている。1つの料金や期限が10ページに書かれていると、記事単位の見直しでは漏れる。事実単位の監査を書いていたのは SEJ の記事だけで、期限の管理はなかった"],
              ["期限後の文言を先に用意する", "期限が来てから文言を考えると、お客様や専門家の確認が間に合わない。先に用意して確認しておく手順がない"],
              ["WordPressでの探し方・直し方", "WordPressでの具体的な作業を書いた記事がない。データベースの検索、同期パターン、更新日の扱いなど"],
              ["制作会社の役割と責任の分け方", "根拠が正しいかを判断するのはお客様や専門家で、制作会社は期限の管理と反映を受け持つ、という線引きを書いた記事がない"],
              ["確かめ方", "「AIに聞いてみる」止まりが多い。名前が出たかではなく、古い値を答えた回数を数える方法がない"],
            ],
            caption: "個別の記事の評価ではなく、期限のある記載を保守で扱うときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "数字で分かっていること：AIは新しく更新されたページを引用しやすい傾向",
          paragraphs: [
            `[Seer Interactive の調査](${SRC.seer})（2026年7月24日）は、2026年3〜6月に ChatGPT・Gemini・Perplexity が引用した、日付の分かる7,683ページ（引用47,097回）を調べ、75%が1年以内に更新されていたと報告しています。同社の顧客4ブランドの範囲での相関で、更新すれば引用されるという因果を示したものではありません。`,
            `[Ahrefs の調査](${SRC.ahrefsJa})（2025年8月、2026年2月更新）は、7つのAIの約1,700万件の引用を調べ、AIに引用されたページは、Googleの通常の検索結果のページより平均25.7%新しいと報告しています。公開日を最初にクロールした日で推定している点は、同社も限界として書いています。`,
            "どちらも「新しいページの方が引用されやすい傾向」を示すもので、日付だけを新しくすればよいという意味ではありません。この記事が扱うのは、もっと手前の問題です。期限の過ぎた事実がサイトに残っていれば、AIはそれを根拠にして古いことを答えます。新しさを競う前に、間違いの元を消すことが先です。",
          ],
        },
        {
          heading: "期限のある記載とは：種類と、見直しのきっかけ",
          table: {
            head: ["種類", "例", "変わる日の分かり方", "確かめる先"],
            rows: [
              ["法律の施行・経過措置", `相続登記の義務化は2024年4月1日に始まり、それ以前の相続は2027年3月31日までに登記が必要（[法務省](${SRC.inheritDuty})）。住所等変更登記の義務は2026年4月1日から（[法務省](${SRC.addressDuty})）`, "前から分かる", "省庁のページ・官報"],
              ["税の特例・免税措置", `一部の土地の相続登記の登録免許税の免税は2027年3月31日まで（[法務局](${SRC.exempt})）`, "期限は分かるが、延長されることがある", "国税庁・法務局・自治体"],
              ["補助金・助成金", "公募の期間、対象、上限額", "回ごとに変わる", "事務局の公募要領"],
              ["料金・報酬・送料", "4月からの料金改定、原材料による値上げ", "お客様が決める", "お客様の社内の決定"],
              ["キャンペーン・期間限定", "初回割引、期間限定のメニュー", "始まりと終わりが決まっている", "お客様の企画"],
              ["ガイドライン・規格の版", `医療広告ガイドライン（[厚生労働省](${SRC.mhlwAd})、令和8年3月30日最終改正）、JISなどの規格の改訂`, "改正の告知で分かる", "所管の省庁・団体"],
              ["季節の受付", "確定申告の相談、年末年始の営業、入学・入塾の申込", "毎年同じ時期", "お客様"],
              ["人・資格・体制", "在籍する専門家、認定・登録、担当エリア", "変わったときに知らされないことが多い", "お客様・登録の検索"],
            ],
            caption: "例の日付は、2026年12月6日に各ページで確かめたものです。実際の作業では、そのつど一次情報を確かめてください。",
          },
          after: [
            "このうち、制作会社が自分で日付を知っていて先に動けるのは、上の4つ（法律、特例、補助金、季節）です。料金・キャンペーン・人の変更は、お客様から知らせてもらう仕組み（毎月の確認の連絡）がないと拾えません。",
          ],
        },
        {
          heading: "台帳に入れる列",
          paragraphs: [
            "台帳はスプレッドシート1枚で足ります。1行に事実を1つ書き、その事実が載っている場所をすべて並べます。",
          ],
          table: {
            head: ["列", "書く内容", "例"],
            rows: [
              ["事実", "サイトに書いてある文を、そのまま短く", "相続登記の登録免許税の免税措置は2027年3月31日まで"],
              ["載っている場所", "ページのURL、よくある質問、PDF、Googleビジネスプロフィール、ポータルサイト", "/fee/、/faq/、料金表PDF、GBPの説明文"],
              ["根拠", "一次情報のURLと、確かめた日", "法務局のページ（2026-12-06確認）"],
              ["期限・次に確かめる日", "期限の日と、その30日前の確認日", "2027-03-31／2027-03-01"],
              ["期限後の文言", "期限が来たら差し替える文を先に書いておく", "「免税措置は2027年3月31日で終了しました（延長の有無は確認中）」"],
              ["確認する人", "お客様側で内容を判断する人", "所長（司法書士）"],
              ["状態", "未対応・文言確認済み・反映済み・外部も反映済み", "文言確認済み"],
            ],
          },
          after: [
            "「期限後の文言」の列が、この台帳のいちばん大事な部分です。期限が来てから文を考えると、専門家の確認が間に合わず、古い記載が何週間も残ります。延長の可能性がある特例は、「終了」と「延長」の2つの文を用意しておきます。",
          ],
        },
        {
          heading: "書き方：期限のある事実を、AIが取り違えにくい文にする",
          list: [
            "日付は年から書く：「3月末まで」ではなく「2027年3月31日まで」。年度は「2026年度（2026年4月〜2027年3月）」のように中身も書く。",
            "「現在」「最新」だけで書かない：「2026年12月時点」のように、いつの時点の話かを文の中に入れる。ページの下の更新日だけでは、どの文がいつの話か分からない。",
            "根拠を文の近くに置く：省庁や事務局のページへのリンクを、その事実の段落に置く。",
            "同じ事実は1か所に寄せる：料金や期限を10ページに書くと、直し漏れが出る。詳しくは1ページに書き、他のページからはリンクする。",
            "終わったことは、終わったと書く：キャンペーンや受付の終了は、ページを消すより「終了しました」と書いて残す方が、古い情報だけが外に残るのを防げる場合がある。",
            "変わる予定も書く：「2027年4月から料金を改定します（新料金は下の表）」のように、前と後の両方を、日付と一緒に書く。",
          ],
          after: [
            "前と後の例：期限の前は「相続登記の登録免許税は、一定の土地について2027年3月31日まで免税になります（根拠）」。期限の後は「この免税措置は2027年3月31日までの登記が対象でした。2027年4月以降の扱いは、法務局の最新の案内をご確認ください（根拠）」。延長が決まれば、延長後の期限に書き換えます。",
          ],
        },
        {
          heading: "WordPressで探す：期限らしい記載を一覧にする",
          paragraphs: [
            "最初の棚卸しでは、本文から期限らしい表現を機械的に拾い、人が読んで台帳に入れます。WP-CLIが使えるサーバーなら、次のように探せます。",
          ],
          code: FIND,
          after: [
            "拾えるのは本文（wp_posts）だけです。テーマの設定、ウィジェット、カスタムフィールド、ページビルダーの保存形式によっては別の場所に入っているので、表示されたページも目で確かめます。wp db search は読むだけで、書き換えはしません。",
            "PDF、画像の中の文字、Googleビジネスプロフィール、ポータルサイト、過去のプレスリリースには、この方法は届きません。台帳の「載っている場所」の列には、これらも書きます。",
          ],
        },
        {
          heading: "WordPressで直す：漏れなく、同じ日に",
          list: [
            "同じ事実が複数のページに要るときは、同期パターン（以前の再利用ブロック）にしておくと、1か所を直せば全ページが変わる。料金の表や期限の注意書きに向いている。",
            "期限後の文言は、下書きの段階でお客様に確認してもらっておく。WordPress本体には、公開中のページの書き換えを予約する機能がないため、期限の日に手で差し替える作業を予定に入れる。",
            "更新日は、中身を変えたときだけ変わるようにする。見た目の更新日と構造化データの dateModified がそろっていることが大事で、中身を変えずに日付だけ新しくしない（Google の[日付の説明](" + SRC.bylineJa + ")）。",
            "よくある質問に期限のある答えが入っていないかも見る。Nurevo の設定で入れた質問と答えは、プラグインの画面で直すと、Nurevo FAQ ブロックを置いたページと FAQPage の構造化データに同時に反映される。",
            "終わった情報だけのページは、AIの答えの元にならないように、本文を「終了しました」に直すか、Nurevo のページごとの設定で llms.txt から外す。",
          ],
          after: [
            "構造化データには、期限を表す項目もあります（schema.org の Offer の priceValidUntil・validThrough、CreativeWork の expires など）。ただ、AIがこれらを読んで答えを変えるという公式の説明は見つけられませんでした。本文の文に期限を書くことが先で、構造化データは本文と同じ値のときだけ足します。Google はAIの機能に出るために特別な最適化は要らないとしています（[AI機能とウェブサイト](" + SRC.aiFeaturesJa + ")）。",
          ],
        },
        {
          heading: "毎月の流れ",
          list: [
            "月初：台帳で、30日以内に期限が来る行を抜き出す。期限後の文言が未確認なら、お客様に送る。",
            "月初：お客様に「今月、料金・キャンペーン・人・営業の変更はありますか」と決まった形で聞く。返事がなくても記録する。",
            "期限の日：差し替える。サイト、よくある質問、PDF、Googleビジネスプロフィール、ポータルの順で、同じ日に。",
            "期限の1〜2週間後：AIに決めた質問をして、古い値を答えるかを記録する。",
            "月末：台帳の状態を更新し、レポートに「今月反映した期限」「来月の期限」「確認待ち」を載せる。",
            "年に1回：一次情報のリンクが切れていないか、根拠のページの日付が変わっていないかを全行確かめる。",
          ],
        },
        {
          heading: "サイトの外：古い記載の元はサイトだけではない",
          paragraphs: [
            `[Pravin Kumar 氏](${SRC.pravin})は、変わる事実を載せているすべてのページを同じ日に直すことを勧めています。[SEJ の記事](${SRC.sej})は、新しいページだけでなく、古い情報が残っている根拠のつながり全体を直すべきだとしています。お客様のサイトだけ直しても、Googleビジネスプロフィール、ポータルサイト、過去のプレスリリース、業界団体の名簿に古い値が残っていれば、AIはそちらを拾うことがあります。`,
            "制作会社がログインできない掲載先は、台帳に「お客様が直す」と書き、直す場所と文をお客様に渡します。どこまで代行するかは、契約の段階で決めておきます。",
          ],
        },
        {
          heading: "確かめ方：名前が出たかではなく、古い値を答えたか",
          list: [
            "台帳の行ごとに、AIに聞く質問を1つ決める（例：「〇〇市で相続登記を頼むと、登録免許税の免税は使えますか」）。",
            "期限を変えた日の前と、1〜2週間後・4週間後に、同じAIに同じ質問を同じ回数だけ聞く。",
            "答えを「今の値」「古い値」「触れない」に分けて数え、引用されたURLも記録する。古い値の引用元がお客様のサイトか外部かで、次に直す場所が分かる。",
            "1回の結果で判断しない。AIの回答は日や聞き方で変わる。",
          ],
          after: [
            "Nurevo の無料のAIチェック（月3問、Perplexity）と Pro の計測（ベータ、Perplexity）は、お客様の名前が出たか・サイトが引用されたかを記録するもので、答えの中の事実が今の値かどうかは判定しません。値の正しさは、上の手順で人が確かめます。",
          ],
        },
        {
          heading: "契約と料金の決め方",
          table: {
            head: ["作業", "中身", "数え方の例"],
            rows: [
              ["最初の棚卸し", "サイト・PDF・外部の掲載先から期限のある記載を拾い、台帳を作る", "サイト1つあたり"],
              ["毎月の期限の管理", "30日以内の期限の抽出、お客様への確認、月次の連絡", "毎月"],
              ["差し替え", "期限の日の書き換え、同期パターン、よくある質問、llms.txt の確認", "行数または時間"],
              ["外部の掲載先", "GBP・ポータルの更新代行、またはお客様への手順の送付", "掲載先の数"],
              ["確かめ", "決めた質問をAIに聞き、古い値の回数を記録", "質問数×回数"],
            ],
            caption: "金額は自社の作業時間から組み立てます。この記事では相場は示していません。",
          },
          after: [
            "契約には、責任の分け方を書いておきます。法律や特例の中身が正しいか、お客様に当てはまるかを判断するのはお客様（士業・医療などでは有資格者）で、制作会社は「期限を管理し、確認された文言を期限の日に反映する」役割です。規制の多い業種での確認の流れは[規制のある業種のお客様のAI検索対策](/guide/agency-regulated-industry-clients-ai-search)を、月額サービス全体の組み方は[AI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)を参照してください。",
            `Nurevo を使う制作会社には、[パートナープログラム](${PARTNER})で複数のお客様のサイトをまとめて見る画面と月次のレポートを用意しています。台帳そのものは Nurevo の機能ではないので、スプレッドシートなどで持ちます。`,
          ],
        },
        {
          heading: "WordPressでの手順（Nurevo AEOを使う場合）",
          list: [
            `プラグインは無料です（[WordPress.org](${WP_ORG})）。Yoast SEO・Rank Math・All in One SEO・Slim SEO、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と併用しても、構造化データは重複しません。`,
            "/llms.txt は、公開中の固定ページと投稿のうち、更新の新しい30件を載せ、ページを更新すると作り直されます。期限を直したページは上の方に来ます。終わった情報だけのページは、ページごとの設定で外せます。",
            "SEOプラグインが記事の構造化データを出していないサイトでは、Nurevo が投稿の dateModified にWordPressの更新日を使います。中身を変えた日に更新日が変わるので、日付だけを動かす作業は要りません。",
            "よくある質問の答えに期限がある場合は、Nurevo の設定の質問と答えも台帳の「載っている場所」に入れる。",
          ],
        },
        {
          heading: "始める前のチェックリスト",
          list: [
            "お客様と、台帳の対象（法律・特例・補助金・料金・キャンペーン・ガイドライン・季節・人）を決めた。",
            "wp db search と目視で、本文・PDF・外部の掲載先から期限のある記載を拾った。",
            "1行に1つの事実、載っている場所をすべて、根拠のURLと確かめた日を書いた。",
            "期限と、その30日前の確認日を入れた。",
            "期限後の文言を用意し、お客様（必要なら有資格者）に確認してもらった。延長がありうるものは2通り用意した。",
            "日付を年から書き、「現在」を「〇年〇月時点」に直した。",
            "同じ事実を複数ページに書いている所を、1ページと同期パターンにまとめた。",
            "外部の掲載先で、制作会社が直す所とお客様が直す所を分けた。",
            "行ごとにAIに聞く質問を決め、期限の前の答えを記録した。",
            "契約に、内容の判断はお客様、期限の管理と反映は制作会社、と書いた。",
          ],
        },
      ],
      faqs: [
        { q: "AIが古い情報を答えるのはなぜですか？", a: "原因はいくつかあります。お客様のサイトやGoogleビジネスプロフィール、ポータルサイトに古い記載が残っている、AIが学習した時点の情報で答えている、検索で古いページを拾っている、などです。制作会社がすぐに手を打てるのは、サイトとその周りの掲載先に残っている古い記載を消すことです。" },
        { q: "更新日を新しくすれば、AIは新しい情報として扱いますか？", a: "日付だけを変えても中身が古ければ意味がありません。Googleは、見た目の日付と構造化データの日付をそろえることを案内しています。中身を変えたときに更新日が変わるようにし、期限のある事実は本文に年から日付を書きます。" },
        { q: "記事の見直しサービスとは何が違いますか？", a: "記事の見直しは、ページ単位で「残す・更新・書き直し・統合・外す」を決めます。この記事の台帳は、料金や期限などの事実を1つずつ、変わる日で管理します。同じ事実が何ページにも載っていても漏れにくく、期限の日に合わせて動けます。両方を組み合わせることもできます。" },
        { q: "法律や特例の内容が正しいかは、制作会社が判断するのですか？", a: "いいえ。内容とお客様への当てはまりはお客様や専門家が判断します。制作会社は、期限を管理し、確認された文言を期限の日に反映する役割です。契約にこの分け方を書いておきます。" },
        { q: "直したら、どのくらいでAIの答えは変わりますか？", a: "ChatGPTやPerplexityが変更をいつ反映するかを示した公式の説明は見つけられませんでした。直した日を記録し、1〜2週間後と4週間後に同じ質問をして、古い値を答える回数が減ったかで確かめます。" },
        { q: "期限の過ぎたキャンペーンのページは消すべきですか？", a: "一律ではありません。外からのリンクが多いページは、「終了しました」と書いて残し、今のページへの案内を置く方が、古い内容だけが外に残るのを防げることがあります。中身の薄いページは、llms.txt から外したり、検索から外したりします。" },
        { q: "Nurevo は期限を自動で管理してくれますか？", a: "しません。Nurevo は、直したページを llms.txt と構造化データに反映し、AIでの登場を計測する側を受け持ちます。期限の台帳はスプレッドシートなどで持ち、毎月の保守の作業として回します。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず1つのお客様のサイトで、AIから読める状態を確かめる",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの許可の状態が分かります。期限の台帳と並べて、保守の提案の最初の資料に使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Gemini・Googleビジネスプロフィール・Search ConsoleはGoogle LLCの商標です。WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、Ahrefs、Adobe、Seer Interactive、Siteimprove、AirOpsはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Reviewing time-limited facts as a monthly agency service | Nurevo",
      description: "Keep a register of a client's time-limited facts (legal deadlines, tax relief, grants, prices, promotions); update them on the day, so AI stops citing expired facts.",
      h1: "Turn time-limited facts into a monthly service: stop AI answers repeating expired deadlines, prices and promotions (for agencies)",
      lead: "When AI gives an outdated answer about a business, the source is often the business's own site: a deadline, a tax measure or a promotion that has already ended is still written there. Before reviewing whole articles, list every fact that is only true until a known date, one per row, with its source and the wording that replaces it after the date. Then the monthly maintenance can change it on time. This guide covers the register, how to find and fix these facts in WordPress, how to check AI answers, and how to put the work in a contract.",
      intro: [
        "Written 6 December 2026 (JST). It is for agencies, WordPress care companies and freelancers who maintain sites for law firms, clinics, real estate, manufacturers and local businesses. For reviewing whole blog posts, see [selling a content refresh service](/guide/agency-content-refresh-service); for facts AI already gets wrong, see [fixing wrong information in AI answers](/guide/fix-business-listings-ai-search). This guide works at the level of a single fact, managed by its end date.",
        "AI answers vary by day and by wording. Nobody can promise that ChatGPT or Perplexity will change their answer as soon as the page is fixed. Record the day you changed it and the days you checked.",
      ],
      sections: [
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On 6 December 2026 we read six Japanese and seven English pages that rank for searches such as "AI outdated information business" and "content freshness AI search". In English: [Search Engine Journal (Carolyn Shelby)](${SRC.sej}) (September 2026), [Thrive](${SRC.thrive}) (September), [Siteimprove](${SRC.siteimprove}) (updated November), [Seer Interactive](${SRC.seer}) (July), [Pravin Kumar](${SRC.pravin}) (September), MarTech (November 2025) and AirOps (August 2025). In Japanese: GMO, uravation, two Ahrefs pages, Adobe's product documentation and SUNGROVE.`,
          ],
          table: {
            head: ["Missing piece", "Why it matters"],
            rows: [
              ["Facts whose end date is known in advance", "Most guides say \"refresh regularly\" or \"every 90 days\". None explains how to change a fact on the day a law, tax measure or promotion is known to change"],
              ["Managing facts, not pages", "Reviews are organised by article. If one price or deadline appears on ten pages, an article review misses some. Only the SEJ piece audits individual claims, and it does not track end dates"],
              ["Writing the after-wording in advance", "If the replacement text is drafted on the day, the client's or a professional's approval comes weeks late"],
              ["WordPress steps", "No guide shows how to find and fix these facts in WordPress: database search, synced patterns, modified dates"],
              ["The agency's role and liability", "None separates who judges whether a legal fact is right (the client or a professional) from who tracks the date and publishes the change (the agency)"],
              ["Measurement", "Most stop at \"ask the AI\". None counts how often an answer repeats the old value"],
            ],
            caption: "This is not a review of individual articles. It lists what is easy to miss when time-limited facts become maintenance work.",
          },
        },
        {
          heading: "What the numbers say: AI tends to cite recently updated pages",
          paragraphs: [
            `[Seer Interactive](${SRC.seer}) (24 July 2026) looked at 7,683 dated pages cited 47,097 times by ChatGPT, Gemini and Perplexity between March and June 2026 and reports that 75% had been updated within the past year. The data comes from four client brands and shows a correlation, not that updating causes citations.`,
            `[Ahrefs](${SRC.ahrefsEn}) (August 2025, updated February 2026) analysed about 17 million citations across seven AI platforms and reports that cited pages were on average 25.7% fresher than pages in Google's organic results. Ahrefs notes that publication dates were estimated from the first crawl.`,
            "Both point to a tendency for newer pages to be cited. Neither means that changing a date is enough. This guide deals with an earlier problem: if an expired fact is still on the site, AI can use it as a source and repeat it. Remove the source of the error before competing on freshness.",
          ],
        },
        {
          heading: "Which facts are time-limited, and what triggers a review",
          table: {
            head: ["Type", "Example", "How you learn the date", "Where to check"],
            rows: [
              ["Laws coming into force, transition periods", `In Japan, mandatory inheritance registration started on 1 April 2024, and inheritances before then must be registered by 31 March 2027 ([Ministry of Justice](${SRC.inheritDuty})). The duty to register address changes started on 1 April 2026 ([Ministry of Justice](${SRC.addressDuty}))`, "Known in advance", "Ministry pages, official gazette"],
              ["Tax relief with an end date", `Registration tax exemption for some inherited land, until 31 March 2027 ([Legal Affairs Bureau](${SRC.exempt}))`, "Known, but may be extended", "Tax office, legal affairs bureau, local government"],
              ["Grants and subsidies", "Application window, who qualifies, upper limit", "Changes each round", "The programme's official call"],
              ["Prices, fees, shipping", "A price change from April", "Decided by the client", "The client's internal decision"],
              ["Promotions", "First-visit discount, a limited menu", "Start and end set in advance", "The client's plan"],
              ["Guidelines and standards", `Japan's medical advertising guidelines ([MHLW](${SRC.mhlwAd}), last revised 30 March 2026), revisions of JIS and other standards`, "Announced when revised", "The ministry or standards body"],
              ["Seasonal intake", "Tax-return season, year-end hours, school enrolment", "Same time every year", "The client"],
              ["People and credentials", "Professionals on staff, certifications, service areas", "Often not reported when it changes", "The client, public registers"],
            ],
            caption: "The example dates were checked on the linked pages on 6 December 2026. Check the primary source again each time you do the work.",
          },
          after: [
            "The agency can know the date and act first only for the first four types (laws, tax relief, grants, seasons). Prices, promotions and staff changes are only caught if the client is asked at a fixed point every month.",
          ],
        },
        {
          heading: "Columns for the register",
          paragraphs: [
            "One spreadsheet is enough. Put one fact on each row and list every place that fact appears.",
          ],
          table: {
            head: ["Column", "What goes in", "Example"],
            rows: [
              ["Fact", "The sentence as it appears on the site, shortened", "Registration tax exemption for inherited land runs until 31 March 2027"],
              ["Where it appears", "Page URLs, FAQ, PDFs, Google Business Profile, directory listings", "/fees/, /faq/, fee PDF, GBP description"],
              ["Source", "Primary source URL and the date you checked it", "Legal Affairs Bureau page (checked 2026-12-06)"],
              ["End date / next check", "The end date and a check 30 days before", "2027-03-31 / 2027-03-01"],
              ["After-wording", "The sentence that replaces it after the date, written now", "\"The exemption applied to registrations until 31 March 2027 (extension under review)\""],
              ["Approver", "The person on the client side who decides the content", "Managing partner"],
              ["Status", "Open / wording approved / changed on site / changed everywhere", "Wording approved"],
            ],
          },
          after: [
            "The after-wording column is the core of the register. If you draft it on the day, the approval arrives late and the old text stays up for weeks. For measures that may be extended, prepare two versions: ended and extended.",
          ],
        },
        {
          heading: "How to write time-limited facts so AI is less likely to misread them",
          list: [
            "Write the year: \"until 31 March 2027\", not \"until the end of March\". For fiscal years, add the months: \"FY2026 (April 2026 to March 2027)\".",
            "Avoid a bare \"currently\" or \"latest\": put the point in time in the sentence, such as \"as of December 2026\". A modified date at the foot of the page does not say which sentence it applies to.",
            "Put the source next to the fact: link the ministry or programme page in the same paragraph.",
            "Keep each fact in one place: if a price or deadline is on ten pages, some will be missed. Write the detail on one page and link to it from the others.",
            "Say when something has ended: for a finished promotion or intake, writing \"This has ended\" and keeping the page can stop the old version being the only one left elsewhere.",
            "Say what is coming: \"Prices change from April 2027 (new prices in the table below)\", with both the old and new values and the date.",
          ],
          after: [
            "Before and after, for example: before the date, \"Registration tax is exempt for certain inherited land until 31 March 2027 (source).\" After the date, \"This exemption applied to registrations up to 31 March 2027. For the current rules, see the Legal Affairs Bureau's latest notice (source).\" If an extension is announced, change it to the new end date.",
          ],
        },
        {
          heading: "Finding these facts in WordPress",
          paragraphs: [
            "For the first inventory, pull out wording that looks like a deadline, then have a person read each hit and add it to the register. On a server with WP-CLI:",
          ],
          code: FIND_EN,
          after: [
            "This only searches post content (wp_posts). Theme settings, widgets, custom fields and some page builders store text elsewhere, so look at the rendered pages too. wp db search only reads; it changes nothing.",
            "PDFs, text inside images, Google Business Profile, directory listings and old press releases are out of reach of this search. List them in the register's \"where it appears\" column as well.",
          ],
        },
        {
          heading: "Fixing them in WordPress: everywhere, on the same day",
          list: [
            "When one fact is needed on several pages, make it a synced pattern (formerly a reusable block). Change it once and every page updates. It suits fee tables and deadline notices.",
            "Get the after-wording approved while it is still a draft. WordPress itself has no feature to schedule a change to a published page, so put the swap on the calendar and do it by hand on the day.",
            "Let the modified date change only when the content changes. The visible date and the dateModified in structured data should agree, and the date should not move without a real change (Google's [guidance on dates](" + SRC.bylineEn + ")).",
            "Check FAQ answers for deadlines too. Questions and answers entered in Nurevo's settings update both the pages with the Nurevo FAQ block and the FAQPage structured data when you edit them in the plugin screen.",
            "For pages that only describe something finished, either rewrite them to say it has ended or leave them out of llms.txt using Nurevo's per-page setting.",
          ],
          after: [
            "Structured data has properties for validity (schema.org Offer priceValidUntil and validThrough, CreativeWork expires and others). We found no official statement that AI systems read these to change their answers. Write the date in the visible text first, and add structured data only when it carries the same value. Google says no special optimization is needed to appear in its AI features ([AI features and your website](" + SRC.aiFeaturesEn + ")).",
          ],
        },
        {
          heading: "The monthly routine",
          list: [
            "Start of month: pull the rows whose end date is within 30 days. Send any unapproved after-wording to the client.",
            "Start of month: ask the client the same fixed question: \"Any changes this month to prices, promotions, staff or hours?\" Record it even if there is no reply.",
            "On the date: make the change on the site, the FAQ, PDFs, Google Business Profile and directory listings, in that order, on the same day.",
            "One to two weeks later: ask AI the questions you set and record whether it repeats the old value.",
            "End of month: update the status column and report \"end dates handled this month\", \"end dates next month\" and \"awaiting approval\".",
            "Once a year: check every row's source link still works and whether the source page's date has changed.",
          ],
        },
        {
          heading: "Off the site: the old fact may live elsewhere",
          paragraphs: [
            `[Pravin Kumar](${SRC.pravin}) recommends changing every page that carries a changing fact on the same day. [The SEJ article](${SRC.sej}) argues for correcting the whole chain of evidence, not only the newest page. If the client's site is fixed but the Google Business Profile, directory listings, old press releases or an industry association's member list still carry the old value, AI may pick that up instead.`,
            "For listings the agency cannot log in to, write \"client to change\" in the register and send the client the exact place and sentence. Decide in the contract how far the agency handles these.",
          ],
        },
        {
          heading: "Checking: count old values, not mentions",
          list: [
            "Set one question per row (for example, \"Can I still get the registration tax exemption for inherited land in [city]?\").",
            "Ask the same AI the same question the same number of times before the change, and one to two weeks and four weeks after.",
            "Sort answers into \"current value\", \"old value\" and \"not mentioned\", and record the cited URLs. Whether the old value comes from the client's site or from elsewhere tells you what to fix next.",
            "Do not judge from a single run. AI answers vary by day and by wording.",
          ],
          after: [
            "Nurevo's free AI check (three questions a month on Perplexity) and Pro measurement (beta, Perplexity) record whether the business was named or its site cited. They do not judge whether a fact in the answer is current. Check that by hand with the steps above.",
          ],
        },
        {
          heading: "Contracts and pricing",
          table: {
            head: ["Work", "What it covers", "How to count it"],
            rows: [
              ["First inventory", "Find time-limited facts on the site, in PDFs and in outside listings, and build the register", "Per site"],
              ["Monthly date tracking", "Pull end dates within 30 days, ask the client, send the monthly note", "Per month"],
              ["Changes", "Swap wording on the date, synced patterns, FAQ, llms.txt check", "Per row or per hour"],
              ["Outside listings", "Update GBP and directories, or send the client instructions", "Per listing"],
              ["Checking", "Ask the set questions and record old values", "Questions × runs"],
            ],
            caption: "Build prices from your own hours. This guide gives no market rates.",
          },
          after: [
            "Write the split of responsibility into the contract. Whether a legal or tax fact is correct, and whether it applies to the client, is for the client (and, in regulated fields, a qualified professional) to decide. The agency's role is to track the dates and publish approved wording on the day. For approval workflows in regulated fields, see [AI search work for clients in regulated industries](/guide/agency-regulated-industry-clients-ai-search); for the whole monthly service, see [selling AI search optimization as a monthly service](/guide/agency-aeo-monthly-service).",
            `Agencies using Nurevo can use the [partner program](${PARTNER}) for a view across several client sites and monthly reports. The register itself is not a Nurevo feature; keep it in a spreadsheet or similar.`,
          ],
        },
        {
          heading: "WordPress steps (with Nurevo AEO)",
          list: [
            `The plugin is free ([WordPress.org](${WP_ORG})). It works alongside Yoast SEO, Rank Math, All in One SEO and Slim SEO, and from 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicate structured data.`,
            "/llms.txt lists the 30 most recently modified published pages and posts and is rebuilt when a page changes, so a page whose deadline you fixed moves up. Pages that only describe something finished can be left out with the per-page setting.",
            "On sites where no SEO plugin publishes article structured data, Nurevo uses WordPress's modified date for the post's dateModified. The date changes when you change the content, so there is no need to move dates by hand.",
            "If FAQ answers carry a deadline, add Nurevo's settings screen to the register's \"where it appears\" column.",
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Agreed with the client which types go in the register (laws, tax relief, grants, prices, promotions, guidelines, seasons, people).",
            "Pulled time-limited wording from post content, PDFs and outside listings with wp db search and by eye.",
            "One fact per row, every place it appears, the source URL and the date checked.",
            "Entered the end date and a check date 30 days before.",
            "Prepared the after-wording and had it approved by the client (and a professional where needed); two versions where an extension is possible.",
            "Wrote dates with the year and replaced \"currently\" with \"as of [month year]\".",
            "Merged facts repeated across pages into one page plus a synced pattern.",
            "Split outside listings into those the agency changes and those the client changes.",
            "Set one AI question per row and recorded the answers before the change.",
            "Wrote into the contract: the client decides the content; the agency tracks dates and publishes changes.",
          ],
        },
      ],
      faqs: [
        { q: "Why does AI give outdated information about a business?", a: "There are several reasons: old wording is still on the business's site, Google Business Profile or directory listings; the AI answers from what it learned at training time; or search returns an old page. What an agency can fix right away is the old wording on the site and the listings around it." },
        { q: "If I update the modified date, will AI treat the page as current?", a: "Changing only the date does not help if the content is old. Google asks that the visible date and the structured-data date agree. Let the modified date change when the content changes, and write time-limited facts in the text with the year." },
        { q: "How is this different from a content refresh service?", a: "A content refresh decides, page by page, whether to keep, update, rewrite, merge or retire. This register tracks individual facts, such as a price or a deadline, by the date they change. It catches a fact that appears on many pages and lets you act on the day. The two can be combined." },
        { q: "Does the agency decide whether a legal or tax fact is correct?", a: "No. The client or a professional decides the content and whether it applies. The agency tracks the dates and publishes approved wording on the day. Put this split in the contract." },
        { q: "How long until AI answers change after a fix?", a: "We found no official statement from ChatGPT or Perplexity on when changes are picked up. Record the date of the change, ask the same questions one to two weeks and four weeks later, and see whether the old value appears less often." },
        { q: "Should we delete pages for promotions that have ended?", a: "Not always. A page with many outside links can say the promotion has ended and point to the current page, which can stop the old version being the only one left. Thin pages can be left out of llms.txt or out of search." },
        { q: "Does Nurevo manage the deadlines automatically?", a: "No. Nurevo reflects the fixed pages in llms.txt and structured data and measures appearances in AI answers. Keep the register in a spreadsheet and run it as part of monthly maintenance." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Start by checking one client site from the AI side",
        body: "The free AI readability check needs no sign-up: enter a URL to see the state of structured data, llms.txt and AI crawler access. Put it next to the register as the first page of a maintenance proposal.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google, Gemini, Google Business Profile and Search Console of Google LLC. WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Ahrefs, Adobe, Seer Interactive, Siteimprove and AirOps are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
