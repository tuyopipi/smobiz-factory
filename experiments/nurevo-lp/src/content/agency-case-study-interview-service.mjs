// Content page: for web agencies / WordPress care companies - how to sell a
// monthly "one customer interview, one case study" service to a client
// (roles, a four-week cycle with work overlapping across months, choosing and
// asking interviewees through the client, an interview sheet built around the
// facts AI answers use, a one-page consent form, rights to text and photos,
// WordPress publishing with Nurevo, measurement, pricing by recorded hours,
// contract wording and why such services stall).
// Separate from agency-reviews-testimonials-ai-search (reviews and the
// testimonials page), agency-content-refresh-service (reviewing existing
// posts), agency-aeo-monthly-service (the retainer as a whole) and
// b2b-saas-ai-search (a SaaS site overall). How one case study page is laid
// out is only summarised here.
//
// Written 2026-12-14 14時 (JST).
//
// Nurevo facts (plugin 0.9.2 source, readme, docs/developers.md):
// - includes/site-types.php: the B2B / SaaS / professional services site type
//   has a "Case studies page (B2B)" URL field (ja: 導入事例ページ（BtoB）),
//   "Enter only pages that exist." It is listed in llms.txt under
//   "## Key facts" as "- Case studies: <url>". Local and online-shop site
//   types have no such field.
// - nurevo-webmcp.php ~3240: the automatic page list in llms.txt takes post
//   types page and post, published, 30 most recently modified, minus pages
//   left out in the per-page panel. A custom post type is not listed
//   automatically; the filter webmcp_canary_llms_txt_lines adds lines
//   (docs/developers.md). The llms.txt cache is cleared when a post is saved
//   or deleted (docs/developers.md "Caching").
// - Per-page Nurevo AEO panel: leave out of llms.txt, stop Nurevo structured
//   data, the page's own Q&A (Nurevo FAQ block "This page's own questions").
// - Free AI check: three questions a month to Perplexity built from business
//   type and area, never the business name (readme). Pro measurement (beta)
//   on Perplexity. Partner program: branded monthly reports, multi-site
//   dashboard, referral commission 40% net of Stripe fees, approval-based;
//   the client holds its own plan. Prices: Free 0, Standard 3,000 JPY / USD 20,
//   Pro from 14,800 JPY / USD 99.
// Outside facts:
// - Google "AI features and your website": no special optimization or
//   schema needed (read 2026-11-10, used in search-console-ai-features).
// - Search Console generative AI performance report: impressions by page, no
//   clicks, all sites from 2026-08-31 (read 2026-11-10).
// - Japan stealth marketing rule from 2023-10-01; FTC 16 CFR 255 material
//   connections (both read 2026-11-26 for agency-reviews-testimonials-ai-search;
//   the primary pages could not be fetched in this run, so only that much is
//   said).
// - @SOHO cost article (published 2026-03-16, updated 2026-12-09): 1 article
//   50,000-300,000 JPY as the author's own estimate with no source; @SOHO
//   interview article (updated 2026-12-10): 60-minute interview, 1-2 months
//   from request to publication, customer review 2-3 weeks.
// - Compose.ly case study page: from USD 2,300, 5-7 business days after the
//   brief is approved (company's own offer, page read 2026-12-14).
// - AgencyAnalytics (2025-08-08): suggests about one case study a quarter.
// Not stated on purpose: wording of the Copyright Act (articles on transfer
// and moral rights could not be read in this run, so the page only says to
// put rights in the contract and check with a lawyer); market rates for the
// service; any share of AI citations that go to case studies.
// Top-ranking articles read 2026-12-14: JA - @SOHO x2, 課題解決プラットフォーム
// aio-153 (lancers listing failed; funnel-ai.jp redirected to another host,
// not read). EN - Compose.ly, AgencyAnalytics, Duda (2026-03-24), MaxAEO
// (2026-07-21, mod 11-14), Connective Web Design (upd 2026-06-22), Single
// Grain (2025-12-26).
// Agencies join as referral partners only (see scripts/check-static.mjs).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  gscReportJa: "https://support.google.com/webmasters/answer/16984139?hl=ja",
  gscReportEn: "https://support.google.com/webmasters/answer/16984139?hl=en",
  caa: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/",
  ftc255: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255",
  sohoCost: "https://atsoho.com/blog/case-study-article-writing-cost",
  sohoInterview: "https://atsoho.com/blog/case-study-interview",
  composely: "https://compose.ly/case-study-writing-service",
  agencyAnalytics: "https://agencyanalytics.com/blog/write-a-marketing-case-study-for-clients",
  duda: "https://blog.duda.co/how-to-write-case-studies-that-convince-humans-and-get-cited-by-ai",
  maxaeo: "https://maxaeo.ai/blog/case-studies-ai-search/",
};

const FILTER_JA = `// 例：カスタム投稿タイプ「works」（施工事例）の新しい10件を llms.txt に足す
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $works = get_posts(array(
        'post_type'      => 'works',
        'post_status'    => 'publish',
        'posts_per_page' => 10,
        'orderby'        => 'modified',
        'order'          => 'DESC',
    ));
    if (empty($works)) {
        return $lines;
    }
    $lines[] = '## Case studies';
    $lines[] = '';
    foreach ($works as $work) {
        $lines[] = '- [' . get_the_title($work) . '](' . get_permalink($work) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

const FILTER_EN = `// Example: add the 10 newest posts of the custom post type "works" to llms.txt
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $works = get_posts(array(
        'post_type'      => 'works',
        'post_status'    => 'publish',
        'posts_per_page' => 10,
        'orderby'        => 'modified',
        'order'          => 'DESC',
    ));
    if (empty($works)) {
        return $lines;
    }
    $lines[] = '## Case studies';
    $lines[] = '';
    foreach ($works as $work) {
        $lines[] = '- [' . get_the_title($work) . '](' . get_permalink($work) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

export default {
  slug: "agency-case-study-interview-service",
  targetQueries: [
    "導入事例 取材 月額 制作会社",
    "施工事例 取材 代行 AI検索対策",
    "事例記事 取材 承諾書 項目",
    "case study interview service for clients agency",
    "monthly case study retainer AI search",
    "customer case study consent form agency",
  ],
  related: ["agency-aeo-monthly-service", "agency-reviews-testimonials-ai-search", "agency-content-refresh-service", "b2b-saas-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "事例取材を月額サービスにする方法：制作会社向け | Nurevo",
      description: "制作会社がお客様の導入事例・施工事例を毎月1件取材して書く月額サービスの作り方。役割分担、4週間の流れ、AIが使う事実を取る取材シート、承諾書の項目、WordPressでの公開、測り方、料金と契約。",
      h1: "お客様の事例を毎月1件取材して書く。制作会社の月額サービスにする方法",
      lead: "事例取材を月額にするなら、約束するのは「毎月1件、取材から公開までの段取りと記事1本」と「その記録」であり、AIに引用されることではありません。取材先への依頼はお客様（事例を載せる会社）から出してもらい、制作会社は取材シート・承諾書・原稿・公開・報告を受け持ちます。1件の依頼から公開までは1〜2か月かかることが多いので、今月の取材と先月の取材の公開を重ねて回すと、毎月1本が途切れません。",
      intro: [
        "作成日：2026年12月14日（JST）。対象は、お客様のWordPressサイトを保守・運用している制作会社・WordPress保守会社・MEO会社です。AI検索対策の月額サービス全体の設計は[月額サービスにする方法](/guide/agency-aeo-monthly-service)、口コミとお客様の声は[口コミの集め方とお客様の声ページ](/guide/agency-reviews-testimonials-ai-search)、既存記事の手入れは[既存記事の見直しを月額にする方法](/guide/agency-content-refresh-service)にまとめています。この記事は、その中の「新しい事例を毎月1件ずつ増やす仕事」をどう組み立て、どう売るかに絞っています。",
        "なぜ事例なのか。「この会社は自分と同じような案件をやったことがあるか」「築30年の家の水回りの工事はいくらくらいか」とAIに聞くと、AIは実際の案件の事実（どこで・何を・どのくらいの期間と費用で・どうなったか）が書かれたページを材料にします。写真だけの施工事例や、宣伝文だけの導入事例では、その材料になりません。AIの回答は同じ質問でも日や回によって変わるため、ここで書くのは、材料になる事実を正しく増やし続ける仕組みです。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            "「導入事例 取材 代行」「case study writing service」「case studies AI search」などで上位に出る日本語3本・英語6本を2026年12月14日に読みました。1本の事例の書き方や、取材で聞く質問はよく書かれています。一方で、制作会社が毎月続けるための次の点は、ほとんど見当たりませんでした。",
          ],
          table: {
            head: ["抜けていた点", "読んだ記事の状況"],
            rows: [
              ["毎月続けるための流れ", "日本語は1件ごとの6ステップか、依頼から公開まで1〜2か月という目安まで。英語はAgencyAnalyticsが「四半期に1本ほど」を勧める程度で、月ごとの回し方はない"],
              ["誰が取材先に頼むか", "Compose.lyは取材先との連絡を代行すると書くが、お客様と取材先の関係をどう守るかは書かれていない"],
              ["承諾書の項目、文章と写真の権利", "どの記事も「許可を取る」「顔写真の同意」程度で、項目の一覧や、記事・写真を誰がどこまで使えるかはない"],
              ["AIが答えに使う事実を取る取材シート", "英語のDuda・MaxAEO・Connectiveは数字の出し方を詳しく書くが、店舗・工務店・士業のように数字の成果が出にくい業種の聞き方はない"],
              ["WordPressでの公開と、AI向けの一覧への載せ方", "見当たらない（構造化データのJSON-LDの例が1本あるだけ）"],
              ["測り方と料金の根拠", "料金は各社の自社の価格か、出典のない目安。測り方はMaxAEOが自社の調査パネルで説明しているが、制作会社が毎月同じ条件で測る手順はない"],
            ],
            caption: "記事ごとの良し悪しではなく、月額サービスとして回すときに要る情報が抜けやすい、という傾向です。",
          },
        },
        {
          heading: "サービスの形：3者の役割を先に決める",
          paragraphs: [
            "事例取材には、制作会社・お客様・取材先（お客様の顧客）の3者がかかわります。取材先はお客様の大事な顧客なので、制作会社がいきなり連絡するのではなく、お客様から最初の依頼を出してもらうのが基本です。",
          ],
          table: {
            head: ["役割", "お客様（事例を載せる会社）", "制作会社", "取材先（お客様の顧客）"],
            rows: [
              ["取材先の候補を出す", "担う（案件の一覧から選ぶ）", "選び方の基準を渡す", "—"],
              ["最初の依頼", "担う（依頼文は制作会社が下書き）", "依頼文と承諾書の下書き", "受けるか断るかを決める"],
              ["日程調整・取材", "同席するかを決める", "担う（60分程度）", "話す"],
              ["原稿・写真", "事実の確認", "担う", "自分の発言と掲載範囲の確認"],
              ["公開・AI向けの設定", "最終の承認", "担う", "—"],
              ["報告", "受け取る", "担う（月次レポート）", "公開のお知らせを受け取る"],
            ],
          },
        },
        {
          heading: "1か月の流れ：取材と公開を1か月ずらして重ねる",
          paragraphs: [
            "取材の進め方を解説した記事では、取材は60分ほど、依頼から公開までは1〜2か月、取材先の原稿確認に2〜3週間かかることが多いとしています（[@SOHO：事例インタビューの進め方](" + SRC.sohoInterview + ")）。1件を最初から最後まで終えてから次に進むと、毎月1本にはなりません。今月取材した事例を翌月に公開する形で、2件を重ねて回します。",
          ],
          table: {
            head: ["週", "今月の取材（A件）", "先月の取材（B件）"],
            rows: [
              ["1週目", "お客様から取材先に依頼。承諾書の下書きを送る", "原稿を取材先とお客様に確認依頼（期限を書く）"],
              ["2週目", "日程を決め、事前アンケートを送る", "戻ってきた修正を反映"],
              ["3週目", "取材・写真撮影。文字起こし", "最終の承認を取り、WordPressで公開。llms.txt と事例一覧を確認"],
              ["4週目", "原稿を書く", "公開前と同じ条件で記録を取り、月次レポートに載せる"],
            ],
            caption: "取材先が見つからない月は、過去の事例の更新（数字の時点を新しくする等）に振り替えると契約に書いておくと、空振りの月が出ません。",
          },
        },
        {
          heading: "取材先の選び方と、依頼のしかた",
          list: [
            "お客様が答えてほしい質問から逆算して選ぶ（例：「築30年の家のキッチン交換」「従業員20人の会社の勤怠システムの切り替え」）。同じ種類の案件ばかりにならないよう、業種・地域・規模・工事や導入の種類を表で散らす。",
            "依頼はお客様の担当者の名前で出してもらう。依頼文には、取材の時間（60分程度）、聞く内容、社名や顔写真を出さない選択もできること、断っても取引に影響しないこと、公開前に原稿を確認できることを書く。",
            "謝礼や割引を渡す場合は、そのことを記事に書く。事業者が自分のサイトに載せる事例は事業者の表示として読まれますが、謝礼があることは読む人が判断する材料です。日本では2023年10月から、事業者の広告であることが分かりにくい表示（いわゆるステマ）が景品表示法の不当表示になりました（[消費者庁](" + SRC.caa + ")）。米国のFTCの規則は、推薦者と事業者の重要なつながりを開示するよう求めています（[16 CFR Part 255](" + SRC.ftc255 + ")）。どちらも2026年11月26日に原文を確かめた内容で、記事をほかの媒体やSNSに出すときは改めて原文を確かめてください。",
            "医療・美容・士業など、体験談の載せ方に業界の決まりがある業種では、事例の形そのものが使えるかを先にお客様と確かめる。",
          ],
        },
        {
          heading: "取材シート：AIが答えに使う事実を取る12の質問",
          paragraphs: [
            "取材で集めたいのは、感想よりも、あとで誰が読んでも同じ意味になる事実です。成果の数字が出にくい業種でも、「何を・いつ・どのくらい」は必ず書けます。",
          ],
          table: {
            head: ["聞くこと", "記事で使う事実", "数字がないときの書き方"],
            rows: [
              ["相談する前に困っていたこと", "依頼のきっかけ", "具体的な場面を1つ"],
              ["ほかに検討した方法・会社の数", "比べた条件", "「3社に見積もりを取った」など数だけ"],
              ["決めた理由（上位2つ）", "選ばれた理由", "取材先の言葉で短く"],
              ["場所・規模", "地域（市区町村まで）、建物の種類、従業員数など", "出せない場合は「県内」「20人規模」"],
              ["やったこと", "工事・導入・依頼の内容", "作業の一覧"],
              ["期間", "相談から完了までの日数・月数", "「約2か月」"],
              ["費用", "総額か、費用の範囲", "出せない場合は書かない（推測で書かない）"],
              ["途中で起きたこと", "変更・追加・つまずき", "どう対応したか"],
              ["変わったこと", "前と後の違い", "作業時間・手間・回数など測れるもの"],
              ["その数字の測り方", "期間・比べた対象・誰が測ったか", "測っていなければ数字は使わない"],
              ["向いている人・向いていない人", "同じ依頼を考えている人への助言", "取材先の言葉で"],
              ["今後", "続けて頼むこと・次の予定", "なければ省く"],
            ],
            caption: "数字を記事に載せるときは、その時点（取材日）と測り方を同じ段落に書きます。取材先が一般的に得られる結果ではない場合は、そのことも書きます。",
          },
        },
        {
          heading: "承諾書は1枚にする：入れる項目",
          paragraphs: [
            "あとで「そこまで載せるとは聞いていない」とならないよう、掲載の範囲を1枚の承諾書にまとめ、取材の前に取材先から返してもらいます。項目は次の10個です。",
          ],
          table: {
            head: ["項目", "選べるようにすること"],
            rows: [
              ["社名・店名", "出す／業種と地域だけにする"],
              ["話した人の名前・役職", "実名／役職だけ／出さない"],
              ["顔写真・建物や現場の写真", "載せる写真を確認してから決める"],
              ["ロゴ", "使う／使わない"],
              ["費用・数字", "出す／範囲で出す／出さない"],
              ["載せる場所", "お客様のサイト、営業資料、SNS、印刷物のどれに使うか"],
              ["掲載の期間", "期限なし／◯年ごとに確認"],
              ["原稿の確認", "公開前に確認できること、確認の期限"],
              ["取り下げ", "あとで掲載をやめたくなったときの連絡先と対応"],
              ["謝礼の有無", "あり（内容）／なし。ありの場合は記事に書くこと"],
            ],
          },
          after: [
            "文章と写真の権利も、制作会社とお客様の契約で決めておきます。制作会社が書いた原稿と撮った写真を、お客様がどこまで自由に使えるか（営業資料への転用、文章の書き換え、契約が終わった後の扱い）を書いておかないと、契約の終わりにもめる原因になります。権利の移し方や、書き手の名前の扱いには法律の決まりがあるため、契約の文面は弁護士に確かめてください。この記事では法律の条文の説明はしていません。",
          ],
        },
        {
          heading: "原稿の型：冒頭の3行と事実の表",
          paragraphs: [
            "1本の書き方の細部は省きますが、毎月同じ型で書くと、確認も比べるのも楽になります。冒頭の3行に「誰が・何を・どうなったか」を書き、その下に取材シートの事実を表にし、本文はその後に置きます。AIは冒頭や表の一文を抜き出して答えに使うことがあるため、抜き出しても意味が通る文にします。記事の末尾には「取材日：2026年12月◯日」「数字は取材時点」と書きます。",
            "構造化データで事例専用の型を足す必要はありません。GoogleはAIによる概要などに表示されるための特別な最適化や構造化データは要らないと説明しています（[Google 検索セントラル：AI機能とウェブサイト](" + SRC.googleAiJa + ")、2026年11月10日確認）。自社のサイトの事例に星の評価を付ける構造化データは出さないでください。",
          ],
        },
        {
          heading: "WordPressで公開する手順（Nurevo AEOを使う場合）",
          list: [
            `お客様のサイトに[Nurevo AEO](${WP_ORG})（無料）を入れ、構造化データ・llms.txt・AIクローラの許可の状態を診断する。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどと併用でき、記事の構造化データはそれらが出しているものがそのまま使われる。`,
            "お客様がBtoB・SaaS・専門サービスの会社なら、設定のサイトの種類を「BtoB」にし、「導入事例ページ（BtoB）」の欄に事例の一覧ページのURLを入れる。/llms.txt の「Key facts」に「Case studies: URL」として載る。店舗やネットショップの種類にはこの欄がないので、事例の一覧ページを固定ページで作り、グローバルメニューかフッターからリンクする。",
            "事例を通常の投稿か固定ページで公開すると、更新日時が新しい30件に入っている間は /llms.txt の一覧に自動で載る。カスタム投稿タイプ（例：works）で作っている場合は自動では載らないので、下のフィルターで足す。",
            "事例ごとのよくある質問（「工期は？」「費用に含まれないものは？」）は、ブロックエディタの「Nurevo AEO」パネルとNurevo FAQブロックの「このページの質問」で、その事例のページだけに出せる。答えは本文と同じ内容にする。",
            "取り下げた事例は、同じパネルで「llms.txtに載せない」にしたうえで非公開にし、事例一覧からも外す。",
            "公開後に /llms.txt を開き、新しい事例が載っているか、取り下げた事例が残っていないかを確かめる。llms.txt は投稿を保存・削除すると作り直される。",
          ],
          code: FILTER_JA,
          after: [
            "このフィルターは子テーマの functions.php か、サイト専用の小さなプラグインに入れます。投稿タイプ名（works）と件数は、お客様のサイトに合わせて変えてください。",
          ],
        },
        {
          heading: "測り方と月次レポート",
          paragraphs: [
            "1本の事例でAIの回答が変わったかを1回の結果で判断することはできません。決めた質問を、決めたAIに、決めた回数だけ聞き、公開前と後で同じ条件で比べます。詳しい手順は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
          ],
          table: {
            head: ["レポートの項目", "中身"],
            rows: [
              ["今月公開した事例", "タイトル、URL、答えている質問、取材日"],
              ["進行中の事例", "取材済み・確認待ち・承認待ちのどこにあるか、止まっている理由"],
              ["検索の表示回数・クリック数", "Search Consoleのページ別。事例ページと事例一覧ページ"],
              ["AI機能での表示回数", "Search Consoleの生成AIパフォーマンスレポートのページ別（クリックは出ない）"],
              ["AIでの言及・引用", "決めた質問への回答に、お客様の名前やサイトが出たか。何回聞いた結果かを書く"],
              ["次月の予定", "取材先の候補と、散らしたい案件の種類"],
            ],
          },
          after: [
            "生成AIパフォーマンスレポートは2026年8月31日から全世界のサイトで使え、ページごとの表示回数がわかります（[Search Console ヘルプ](" + SRC.gscReportJa + ")、2026年11月10日確認）。Nurevo AEOの無料のAIチェックは、接続したサイトについて業種と地域から作った3つの質問（店名や社名は入れません）を月に1回Perplexityに聞き、名前が出たか・サイトが引用されたかを記録します。Proの計測（ベータ版）も現在はPerplexityが対象です。",
          ],
        },
        {
          heading: "料金の決め方：作業時間を記録して積み上げる",
          paragraphs: [
            "事例記事1本の外注費の目安として「5万〜30万円」を挙げる記事はありますが、出典はなく書き手の見立てです（[@SOHO：導入事例記事の制作代行費用](" + SRC.sohoCost + ")）。英語圏では、取材つきの事例1本を2,300ドルからと公開している会社もあります（[Compose.ly](" + SRC.composely + ")）。どちらも1本ずつの価格で、月額の相場ではありません。月額は、作業を分けて時間を記録し、積み上げて決めるほうが説明しやすく、赤字になりにくい方法です。",
          ],
          table: {
            head: ["作業", "含めるもの"],
            rows: [
              ["段取り", "候補の整理、依頼文と承諾書の用意、日程調整、催促"],
              ["取材", "事前アンケート、取材（60分程度）、移動、撮影"],
              ["文字起こし・原稿", "文字起こし、構成、執筆、表の作成"],
              ["確認", "取材先とお客様の確認、修正（回数を決める）"],
              ["公開", "WordPressでの公開、写真の圧縮、事例一覧・llms.txt の確認"],
              ["記録と報告", "公開前後の記録、月次レポート"],
            ],
            caption: "最初の3か月は作業ごとの実際の時間を記録し、見積もりと合っているかを確かめます。訪問取材とオンライン取材で別の料金にしておくと、移動の多い月でも赤字になりません。",
          },
        },
        {
          heading: "契約書・提案書に入れる文",
          list: [
            "「毎月1件の事例について、取材の段取り・取材・原稿・公開・記録の報告を行います。AIの回答への表示・引用、検索順位、問い合わせ数の増加は保証しません。」",
            "「取材先への最初のご依頼は貴社から行っていただきます。依頼文と承諾書の下書きは当社が用意します。」",
            "「取材先が見つからない月、または確認が期限までに戻らない月は、既存の事例の更新に振り替えます。」",
            "「原稿の修正は◯回までとし、それを超える修正や再取材は別途お見積もりします。」",
            "「当社が作成した原稿と撮影した写真の利用範囲（転用・改変・契約終了後の扱い）は別紙のとおりとします。」",
            "「作業に生成AIを使う場合は、その範囲をお知らせし、公開前に担当者が事実と表現を確認します。」",
          ],
        },
        {
          heading: "続かなくなる原因と、先に打てる手",
          table: {
            head: ["止まる原因", "先に打てる手"],
            rows: [
              ["取材先の候補が尽きる", "納品・完工のときに「事例の取材にご協力いただけますか」と聞く一文を、お客様の完了報告に入れてもらう"],
              ["原稿の確認が戻らない", "確認の期限を依頼のときに伝え、期限の前日に一度だけ催促する。2回目の期限で戻らなければ翌月に回す"],
              ["お客様の担当者が忙しい", "候補の一覧を3か月分まとめて出してもらい、依頼文はそのまま送れる形で渡す"],
              ["数字の成果が出ない", "成果の数字にこだわらず、期間・費用・やったこと・途中で起きたことの事実で書く"],
              ["似た事例ばかりになる", "業種・地域・規模・案件の種類の表で、まだない組み合わせから選ぶ"],
            ],
          },
        },
        {
          heading: "Nurevoの使いどころ（正直に）",
          paragraphs: [
            `制作会社・SEO会社向けには、社名・ロゴ・ブランドカラーで送れる月次レポート（PDFにも印刷可）、複数のお客様のサイトを1つの画面で見られるダッシュボードがあります。紹介したお客様の月額の40%（Stripe手数料控除後）をお支払いする紹介報酬もあります（承認制）。有料プランはお客様ご自身が同意のうえで契約し、制作会社は取材と記事の作業に対して料金をいただく形です。詳しくは[パートナープログラム](${PARTNER})をご覧ください。`,
            "正直に書くと、取材の日程調整、文字起こし、原稿の作成を行う機能はNurevoにはありません。そうした作業は、取材の管理ツールや文字起こしのツールのほうが向いています。Nurevoは、公開した事例をAIが読める形に保つ土台（構造化データ・llms.txt・AIクローラの設定）と、月次の報告に使う、という分け方が現実的です。",
          ],
        },
        {
          heading: "毎月の事例取材のチェックリスト",
          list: [
            "3者の役割と、最初の依頼をお客様から出すことを合意した。",
            "今月の取材と先月の取材の公開を、同じ月に重ねて進めている。",
            "取材先の承諾書（10項目）が取材の前に戻っている。",
            "謝礼がある場合は、そのことを記事に書いた。",
            "取材シートの事実（場所・期間・費用・やったこと・測り方）を記事の表に書いた。",
            "数字には取材日と測り方を書いた。推測の数字を書いていない。",
            "事例一覧ページから新しい事例にリンクしている。",
            "/llms.txt に新しい事例が載り、取り下げた事例が残っていない。",
            "公開前後の記録を同じ条件で取り、月次レポートに載せた。",
            "契約書に、成果を保証しないこと、振り替えのルール、原稿と写真の利用範囲を書いた。",
          ],
        },
      ],
      faqs: [
        { q: "事例を毎月増やせば、AIに紹介されるようになりますか？", a: "保証はできません。AIの回答は同じ質問でも日や回によって変わります。月額で約束できるのは、事実の入った事例を毎月1件公開する作業と、公開前後の記録です。結果は同じ条件で測った記録として報告します。" },
        { q: "取材先には制作会社から直接連絡してもよいですか？", a: "最初の依頼はお客様（事例を載せる会社）から出してもらうのがおすすめです。取材先はお客様の大事な顧客で、関係を知っているのはお客様だからです。承諾をもらった後の日程調整や取材は、制作会社が引き受けて構いません。" },
        { q: "社名を出せない事例でも意味はありますか？", a: "あります。業種・地域（県や市区町村）・規模・やったこと・期間・費用の範囲が書かれていれば、似た相談をする人にとっての材料になります。社名を伏せる場合も、推測や作った数字は書かないでください。" },
        { q: "成果の数字がない業種（工務店・士業・店舗など）はどう書けばよいですか？", a: "成果の数字にこだわらず、期間・費用・やったこと・途中で起きたこと・前と後で変わった手間などの事実を書きます。数字を書く場合は、取材日と測り方を同じ段落に書きます。" },
        { q: "オンライン取材でも構いませんか？", a: "構いません。移動がない分、作業時間を短くできます。写真は取材先に撮って送ってもらうか、別の日に撮影に行くかを先に決め、承諾書で載せる写真の範囲を確認しておきます。" },
        { q: "取材と原稿づくりに生成AIを使ってもよいですか？", a: "文字起こしや下書きに使うことはできますが、公開前に担当者が事実と表現を確かめ、取材先にも原稿を確認してもらってください。使う範囲は契約の段階でお客様に伝えておきます。" },
        { q: "月額の料金はいくらにすればよいですか？", a: "決まった相場はありません。段取り・取材・原稿・確認・公開・報告に分けて作業時間を記録し、最初の3か月の実績から積み上げて決めるのが現実的です。訪問取材とオンライン取材で料金を分けておくと調整しやすくなります。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "最初の取材の前に、お客様のサイトをAIがどう読んでいるか確認",
        body: "無料チェックは登録不要で、URLを入れるだけで構造化データ・llms.txt・AIクローラの許可の状態がわかります。提案の最初の資料に使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Search ConsoleはGoogle LLCの商標です。WordPress、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、@SOHO、Compose.ly、AgencyAnalytics、Duda、MaxAEOはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Monthly Case Study Interviews as an Agency Service | Nurevo",
      description: "How agencies sell one customer interview and case study a month: roles, a four-week cycle, an interview sheet for the facts AI uses, a consent form, WordPress, pricing.",
      h1: "One customer interview and one case study a month: turning it into an agency service",
      lead: "If you sell case study interviews as a monthly service, what you promise is \"each month, one case study taken from request to publication, plus a record of it\", not that AI will cite it. The client (the business that publishes the case) makes the first request to its own customer; the agency handles the interview sheet, the consent form, the draft, publishing and the report. One case usually takes one to two months from request to publication, so run this month's interview alongside last month's publication and one new case goes live every month.",
      intro: [
        "Written 14 December 2026 (JST). This guide is for web agencies, WordPress care companies and local marketing firms that run client WordPress sites. The design of an AI search retainer as a whole is in [Offering AEO as a monthly service](/guide/agency-aeo-monthly-service), reviews and testimonials in [Collecting reviews and building a testimonials page](/guide/agency-reviews-testimonials-ai-search), and work on existing posts in [Selling content refresh as a monthly service](/guide/agency-content-refresh-service). This page covers one piece: how to build and sell the job of adding one new case study a month.",
        "Why case studies? Ask an AI \"has this company done a job like mine?\" or \"roughly what does replacing the kitchen in a 30-year-old house cost?\" and it answers from pages that state the facts of a real job: where, what was done, how long it took, what it cost and what changed. A gallery of photos or a sales story gives it nothing to use. AI answers change from day to day and from one ask to the next, so what this page describes is a system for steadily adding correct facts that AI can use, not a guarantee.",
      ],
      sections: [
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            "On 14 December 2026 we read three Japanese and six English pages that rank for searches like \"case study writing service\" and \"case studies AI search\". They explain how to write one case study and what to ask in the interview. Few of them cover what an agency needs to keep doing this every month.",
          ],
          table: {
            head: ["Missing piece", "What we found"],
            rows: [
              ["A monthly routine", "The Japanese pages give six steps for a single case or say request-to-publication takes one to two months. In English, AgencyAnalytics suggests about one case study a quarter; none sets out a monthly cycle"],
              ["Who asks the interviewee", "Compose.ly says it handles communication with the customer, but not how the client's relationship with that customer is protected"],
              ["Consent form fields, rights to text and photos", "Pages say \"get permission\" or \"get consent for face photos\"; none lists the fields or who may use the text and photos, and where"],
              ["An interview sheet for the facts AI uses", "Duda, MaxAEO and Connective explain how to get numbers, but not how to interview in trades where results are hard to put in numbers, such as builders, law firms or shops"],
              ["Publishing in WordPress and listing cases for AI", "Not found (one page gives a JSON-LD example)"],
              ["Measurement and the basis for pricing", "Prices are each company's own offer or unsourced ranges. MaxAEO explains measurement with its own panel, but no page gives an agency a way to measure the same way every month"],
            ],
            caption: "This is a pattern, not a verdict on any single page: what an agency needs to run the work monthly tends to be missing.",
          },
        },
        {
          heading: "Shape of the service: settle the three parties' roles first",
          paragraphs: [
            "A case study interview involves three parties: the agency, the client, and the interviewee (the client's customer). The interviewee is an important customer of the client, so the agency should not approach them cold; the client makes the first request.",
          ],
          table: {
            head: ["Task", "Client (publishes the case)", "Agency", "Interviewee (client's customer)"],
            rows: [
              ["Suggest candidates", "Does it (picks from its jobs)", "Provides selection criteria", "—"],
              ["First request", "Does it (agency drafts the message)", "Drafts the request and consent form", "Says yes or no"],
              ["Scheduling and interview", "Decides whether to sit in", "Does it (about 60 minutes)", "Talks"],
              ["Draft and photos", "Checks the facts", "Does it", "Checks their quotes and what is shown"],
              ["Publishing and AI settings", "Final approval", "Does it", "—"],
              ["Report", "Receives it", "Does it (monthly report)", "Is told when it goes live"],
            ],
          },
        },
        {
          heading: "The month: run interviews and publications one month apart",
          paragraphs: [
            "A Japanese guide to case study interviews puts the interview at about 60 minutes, request to publication at one to two months, and the interviewee's review of the draft at two to three weeks ([@SOHO: case study interviews](" + SRC.sohoInterview + ")). If you finish one case before starting the next, you will not publish one a month. Interview a case this month and publish it next month, so two cases are always in progress.",
          ],
          table: {
            head: ["Week", "This month's interview (case A)", "Last month's interview (case B)"],
            rows: [
              ["Week 1", "Client asks the interviewee. Send the draft consent form", "Send the draft to the interviewee and client for review, with a deadline"],
              ["Week 2", "Set the date and send a short pre-interview questionnaire", "Apply the edits that come back"],
              ["Week 3", "Interview and photos. Transcribe", "Get final approval and publish in WordPress. Check llms.txt and the case list"],
              ["Week 4", "Write the draft", "Record the same measurements as before publication and add them to the monthly report"],
            ],
            caption: "Write into the contract that a month with no interviewee is switched to updating an earlier case (for example, refreshing the date of its figures), so no month is wasted.",
          },
        },
        {
          heading: "Choosing interviewees and asking them",
          list: [
            "Work back from the questions the client wants answered (for example \"replacing the kitchen in a 30-year-old house\" or \"switching a 20-person company's time-tracking system\"). Keep a table of trade, area, size and type of job so the cases do not all look alike.",
            "Have the request sent in the name of the client's contact. Say how long the interview takes (about 60 minutes), what will be asked, that the company name and face photos can be left out, that saying no will not affect the business relationship, and that they can check the draft before it goes live.",
            "If you give a thank-you gift or discount, say so in the case study. A case study on the business's own site reads as the business's own content, but readers deserve to know about the incentive. In the US, the FTC's rule requires disclosure of material connections between an endorser and the business ([16 CFR Part 255](" + SRC.ftc255 + ")). In Japan, since October 2023, advertising that hides the fact that it comes from the business (stealth marketing) is an unfair representation under the Act against Unjustifiable Premiums and Misleading Representations ([Consumer Affairs Agency](" + SRC.caa + ")). We checked both originals on 26 November 2026; check them again before using a case in other media or on social networks.",
            "In fields with rules on testimonials, such as medicine, beauty treatments and legal services, check with the client first whether a case study format can be used at all.",
          ],
        },
        {
          heading: "Interview sheet: twelve questions that collect the facts AI uses",
          paragraphs: [
            "What you want from the interview is facts that mean the same thing to anyone who reads them later, more than impressions. Even in trades where results are hard to put in numbers, you can always write what was done, when and how much.",
          ],
          table: {
            head: ["Ask about", "Fact used in the case", "If there is no number"],
            rows: [
              ["The problem before they got in touch", "Why they asked", "One concrete situation"],
              ["Other options or firms considered", "What was compared", "Just the count, e.g. \"got quotes from three firms\""],
              ["Top two reasons for choosing", "Why this firm", "Short, in the interviewee's words"],
              ["Place and size", "Area (down to the town), type of building, headcount", "If it cannot be named, \"in the county\", \"about 20 staff\""],
              ["What was done", "The work, system or service", "A list of tasks"],
              ["Duration", "Days or months from first contact to completion", "\"About two months\""],
              ["Cost", "The total, or a range", "If it cannot be shown, leave it out; never guess"],
              ["What happened along the way", "Changes, additions, snags", "How they were handled"],
              ["What changed", "Before and after", "Anything measurable: time, effort, number of steps"],
              ["How that figure was measured", "Period, comparison, who measured", "If it was not measured, do not use a number"],
              ["Who it suits and who it does not", "Advice for someone considering the same", "In the interviewee's words"],
              ["What next", "Further work or plans", "Leave out if none"],
            ],
            caption: "When a figure goes into the case, put its date (the interview date) and how it was measured in the same paragraph. If the result is not what customers would generally get, say so.",
          },
        },
        {
          heading: "Keep the consent form to one page: the fields",
          paragraphs: [
            "To avoid \"I never agreed to that\" later, put what will be published on a one-page consent form and get it back from the interviewee before the interview. Ten fields are enough.",
          ],
          table: {
            head: ["Field", "Choices to offer"],
            rows: [
              ["Company or shop name", "Show it / trade and area only"],
              ["Speaker's name and title", "Full name / title only / neither"],
              ["Face photos, building or site photos", "Decide after seeing the photos"],
              ["Logo", "Use / do not use"],
              ["Cost and figures", "Show / show as a range / do not show"],
              ["Where it is used", "Client's website, sales materials, social networks, print"],
              ["How long", "No end date / review every N years"],
              ["Draft review", "Right to review before publication, and the deadline"],
              ["Withdrawal", "Who to contact and what happens if they later want it taken down"],
              ["Thank-you gift", "Yes (what) / no; if yes, it is stated in the case"],
            ],
          },
          after: [
            "Settle the rights to the text and photos in the contract between the agency and the client, too. If you do not write down how far the client may use the draft you wrote and the photos you took (reuse in sales materials, rewriting, use after the contract ends), it will cause a dispute when the contract ends. The law has rules on transferring these rights and on authors' names, so have a lawyer check the contract wording. This page does not explain the statutes.",
          ],
        },
        {
          heading: "Draft format: three opening lines and a table of facts",
          paragraphs: [
            "We skip the details of writing a single case, but writing every month to the same format makes review and comparison easier. Open with three lines on who did what and what changed, put the interview sheet's facts in a table below, then the story. AI sometimes lifts a sentence from the opening or the table into its answer, so write sentences that still make sense on their own. End with \"Interviewed: 14 December 2026\" and \"Figures as of the interview\".",
            "You do not need a special structured data type for case studies. Google says no special optimization or structured data is needed to appear in AI features such as AI Overviews ([Google Search Central: AI features and your website](" + SRC.googleAi + "), checked 10 November 2026). Do not add review-star structured data to case studies on the business's own site.",
          ],
        },
        {
          heading: "Publishing in WordPress (with Nurevo AEO)",
          list: [
            `Install [Nurevo AEO](${WP_ORG}) (free) on the client's site and run the diagnosis for structured data, llms.txt and AI crawler access. It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit, and the article structured data they publish is used as it is.`,
            "If the client is a B2B, SaaS or professional services company, set the site type to B2B and enter the URL of the case study list in \"Case studies page (B2B)\". It appears in /llms.txt under \"Key facts\" as \"Case studies: URL\". Local business and online shop site types do not have this field, so build the case list as a page and link to it from the main menu or footer.",
            "Cases published as normal posts or pages are listed automatically in /llms.txt while they are among the 30 most recently modified. If the cases are a custom post type (for example \"works\"), they are not listed automatically; add them with the filter below.",
            "Questions specific to one case (\"How long did it take?\", \"What wasn't included in the price?\") can be added to that page only with the Nurevo AEO panel in the block editor and the Nurevo FAQ block set to \"This page's own questions\". The answers must match the text.",
            "For a withdrawn case, set \"Leave out of llms.txt\" in the same panel, unpublish it and remove it from the case list.",
            "After publishing, open /llms.txt and check that the new case is there and withdrawn ones are gone. llms.txt is rebuilt when a post is saved or deleted.",
          ],
          code: FILTER_EN,
          after: [
            "Put the filter in a child theme's functions.php or in a small site-specific plugin. Change the post type name (works) and the number to fit the client's site.",
          ],
        },
        {
          heading: "Measurement and the monthly report",
          paragraphs: [
            "You cannot tell from one result whether one case study changed AI answers. Ask the questions you chose, to the AI you chose, a set number of times, and compare before and after under the same conditions. The full method is in [How to measure AI visibility](/guide/measure-ai-visibility).",
          ],
          table: {
            head: ["Report item", "Contents"],
            rows: [
              ["Cases published this month", "Title, URL, question it answers, interview date"],
              ["Cases in progress", "Interviewed, in review or awaiting approval, and why it is stuck"],
              ["Search impressions and clicks", "Search Console, by page: the case pages and the case list"],
              ["Impressions in AI features", "Search Console's generative AI performance report, by page (no clicks)"],
              ["Mentions and citations in AI", "Whether the client's name or site appeared in answers to the chosen questions, and how many times you asked"],
              ["Next month", "Candidate interviewees and the kinds of job still missing"],
            ],
          },
          after: [
            "The generative AI performance report has been available to sites worldwide since 31 August 2026 and shows impressions by page ([Search Console Help](" + SRC.gscReportEn + "), checked 10 November 2026). Nurevo AEO's free AI check asks Perplexity, once a month, three questions built from the connected site's business type and area (never its name) and records whether the business was named or the site cited. Pro measurement (beta) also covers Perplexity for now.",
          ],
        },
        {
          heading: "Pricing: record the hours and add them up",
          paragraphs: [
            "One Japanese article gives 50,000 to 300,000 yen per outsourced case study, but cites no source; it is the author's estimate ([@SOHO: case study writing costs](" + SRC.sohoCost + ")). In English, one company lists interview-based case studies from USD 2,300 each ([Compose.ly](" + SRC.composely + ")). Both are per-piece prices, not monthly rates. For a monthly fee it is easier to explain, and harder to lose money on, if you split the work, record the time each part takes and add it up.",
          ],
          table: {
            head: ["Work", "What it includes"],
            rows: [
              ["Coordination", "Sorting candidates, preparing the request and consent form, scheduling, reminders"],
              ["Interview", "Pre-interview questionnaire, the interview (about 60 minutes), travel, photos"],
              ["Transcript and draft", "Transcription, outline, writing, the table of facts"],
              ["Review", "Interviewee and client review, edits (agree how many rounds)"],
              ["Publishing", "Publishing in WordPress, compressing photos, checking the case list and llms.txt"],
              ["Records and report", "Before-and-after records, the monthly report"],
            ],
            caption: "Record the real time for each task for the first three months and check it against your estimate. Separate prices for on-site and online interviews keep months with a lot of travel from running at a loss.",
          },
        },
        {
          heading: "Wording for the contract or proposal",
          list: [
            "\"Each month, for one case study, we arrange and conduct the interview, write the draft, publish it and report the records. We do not guarantee appearance or citation in AI answers, search rankings or more enquiries.\"",
            "\"The first request to the interviewee is made by you. We prepare the draft request and consent form.\"",
            "\"In a month with no interviewee, or when a review does not come back by the deadline, the work is switched to updating an existing case.\"",
            "\"Edits are limited to N rounds; further edits or a second interview are quoted separately.\"",
            "\"The scope of use of the text we write and the photos we take (reuse, changes, use after the contract ends) is set out in the attached schedule.\"",
            "\"If we use generative AI in the work, we tell you where, and a member of staff checks facts and wording before publication.\"",
          ],
        },
        {
          heading: "Why these services stall, and what to do first",
          table: {
            head: ["What stops it", "What to do first"],
            rows: [
              ["Running out of interviewees", "Ask the client to add one line to its job completion message: \"Would you be willing to help with a short case study?\""],
              ["Reviews do not come back", "Give the deadline with the request and send one reminder the day before. If the second deadline passes, move the case to next month"],
              ["The client's contact is busy", "Get three months of candidates at once and hand over a request message they can send as it is"],
              ["No numerical results", "Do not chase numbers; write the facts of duration, cost, what was done and what happened along the way"],
              ["Every case looks the same", "Pick from combinations of trade, area, size and job type that are still missing from the table"],
            ],
          },
        },
        {
          heading: "Where Nurevo fits (honestly)",
          paragraphs: [
            `For web and SEO agencies there are monthly client reports under your own name, logo and brand color (printable as PDF) and a dashboard for all your client sites. There is also a referral commission of 40% of each referred customer's monthly fee, net of Stripe fees (approval required). The client subscribes to any paid plan themselves, with their consent; the agency charges for the interview and writing work. See the [partner program](${PARTNER}).`,
            "To be clear, Nurevo does not schedule interviews, transcribe them or write drafts. Interview management and transcription tools are better at that. A realistic split is to use Nurevo as the base that keeps published cases readable by AI (structured data, llms.txt, AI crawler settings) and for the monthly report.",
          ],
        },
        {
          heading: "Monthly case study checklist",
          list: [
            "The three parties' roles are agreed, including that the client makes the first request.",
            "This month's interview and last month's publication run in the same month.",
            "The interviewee's consent form (ten fields) came back before the interview.",
            "Any thank-you gift is stated in the case.",
            "The interview sheet's facts (place, duration, cost, work done, how figures were measured) are in the case's table.",
            "Every figure has its interview date and method. No guessed figures.",
            "The case list page links to the new case.",
            "/llms.txt lists the new case, and withdrawn cases are gone.",
            "Before-and-after records were taken the same way and added to the monthly report.",
            "The contract states that results are not guaranteed, the switching rule, and the scope of use of text and photos.",
          ],
        },
      ],
      faqs: [
        { q: "If we add a case study every month, will AI start recommending the client?", a: "That cannot be guaranteed. AI answers change from day to day and from one ask to the next. What a monthly service can promise is the work of publishing one fact-based case a month and the before-and-after records, reported as measurements taken the same way each time." },
        { q: "Can the agency contact the interviewee directly?", a: "We recommend the client makes the first request. The interviewee is an important customer of the client, and the client knows the relationship. Once they agree, the agency can handle scheduling and the interview." },
        { q: "Is a case study worth it if the customer's name cannot be shown?", a: "Yes. If it states the trade, the area, the size, what was done, how long it took and a cost range, it is useful material for people asking about similar jobs. Even when the name is hidden, do not add guesses or made-up figures." },
        { q: "How do we write cases in trades without numerical results, such as builders, law firms or shops?", a: "Do not chase results figures. Write the facts: duration, cost, what was done, what happened along the way, and changes in effort before and after. Where you do give a figure, put the interview date and how it was measured in the same paragraph." },
        { q: "Are online interviews fine?", a: "Yes, and they cut travel time. Decide up front whether the interviewee will send photos or whether you will visit on another day to take them, and confirm on the consent form which photos may be shown." },
        { q: "Can we use generative AI for the interview and the draft?", a: "You can use it for transcription and first drafts, but a member of staff must check facts and wording before publication, and the interviewee should review the draft. Tell the client at the contract stage where AI is used." },
        { q: "How much should we charge per month?", a: "There is no settled market rate. Split the work into coordination, interview, draft, review, publishing and reporting, record the hours, and set the fee from the first three months' actual time. Separate prices for on-site and online interviews make it easier to adjust." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before the first interview, see how AI reads the client's site",
        body: "The free check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access. Use it as the first page of your proposal.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Search Console of Google LLC. WordPress, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, @SOHO, Compose.ly, AgencyAnalytics, Duda and MaxAEO are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
