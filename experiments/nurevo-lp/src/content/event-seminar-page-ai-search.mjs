// Content page: event and seminar pages for AI search - what an event page
// must state so ChatGPT, Perplexity and Google AI answer "when / where /
// online or not / how much / still open?" correctly, how to mark
// cancellation, postponement, a new date or a move online, what to do with
// the page after the event, recurring seminars (EventSeries), an Event
// JSON-LD example, WordPress steps, Nurevo's llms.txt filter, how to check.
//
// Written 2026-12-04 (JST). Kept apart from: booking-page-ai-search
// (reservations for a business), business-hours-holidays-ai-search,
// pricing-page-ai-search, faq-page-ai-search, person-profile-page-ai-search
// (speaker profiles in depth) and the campaign/limited-time page guide
// (PR #196, promotions rather than dated events).
//
// Product facts come from the plugin (0.9.2):
// - nurevo-webmcp.php llms.txt: "## Pages" lists published posts of type
//   page and post only (30, most recently modified first), minus posts the
//   editor excluded; custom post types used by event plugins are not listed;
//   webmcp_canary_llms_txt_lines filter adds lines.
// - readme.txt FAQ: per-page Nurevo panel can leave a page out of llms.txt,
//   stop Nurevo structured data on it, and hold page-only Q&A shown by the
//   Nurevo FAQ block and published as FAQPage on that page only.
// - Business node @id: home_url('/') . '#organization', or the SEO plugin's
//   business node id when Nurevo fills a partial node
//   (webmcp_canary_business_node_id). Nurevo does not output Event.
// - Pro AI visibility measurement: Perplexity (ChatGPT once configured).
//
// Outside facts:
// - schema-dts 2.1.0 (schema.org type definitions, read 2026-12-04):
//   eventStatus values EventScheduled / EventCancelled / EventPostponed /
//   EventRescheduled / EventMovedOnline; previousStartDate "used in
//   conjunction with eventStatus for rescheduled or cancelled events ... For
//   rescheduled events, the startDate property should be used for the newly
//   scheduled start date"; eventAttendanceMode Offline / Online / Mixed;
//   location accepts Place, PostalAddress, Text or VirtualLocation;
//   EventSeries + superEvent; subEvent; recordedIn; isAccessibleForFree;
//   inLanguage; Offer.validThrough; remainingAttendeeCapacity; BusinessEvent,
//   EducationEvent are Event subtypes.
// - Google "AI features and your website" (updated 2025-12-10, as cited in
//   other guides): no extra requirements or special schema for AI Overviews
//   / AI Mode; structured data should match visible text; page must be
//   indexed and eligible to show a snippet.
// - OpenAI publishers and developers FAQ: ChatGPT search adds
//   utm_source=chatgpt.com to links.
// - Top articles read: uravation seminar/webinar LLMO (2026-09-08),
//   uravation trade show/event (2026-08-02, upd 09-05), GMO koukoku AIO
//   (2026-07-15, upd 11-27), uravation LLMO seminar choice (07-13), Web担
//   event notice (04-22) / TickPick (2026-09-04), Zoho Backstage (no date),
//   Themewinter (2025-09-21, upd 2026-11-02), Cvent podcast page (no date),
//   Converve (08-19, upd 10-12), ASP (2025-08-27).
// Not stated on purpose: Google's event rich result eligibility, regions and
// online-only rules (Google's event documentation could not be read on
// 2026-12-04), which event plugins output which schema, any share of
// event discovery happening in AI.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  schemaDts: "https://www.npmjs.com/package/schema-dts",
  eventStatus: "https://schema.org/eventStatus",
  previousStartDate: "https://schema.org/previousStartDate",
  attendance: "https://schema.org/eventAttendanceMode",
  eventSeries: "https://schema.org/EventSeries",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  googleEventJa: "https://developers.google.com/search/docs/appearance/structured-data/event?hl=ja",
  googleEventEn: "https://developers.google.com/search/docs/appearance/structured-data/event",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
};

const JSONLD_JA = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BusinessEvent",
  "@id": "https://example.jp/seminar/2027-01-ai-search/#event",
  "name": "小さな会社のためのAI検索対策セミナー（2027年1月）",
  "description": "ChatGPTやGoogleのAIに自社の情報を正しく答えてもらうための、ページの直し方を90分で説明します。",
  "startDate": "2027-01-21T14:00:00+09:00",
  "endDate": "2027-01-21T15:30:00+09:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
  "location": [
    {
      "@type": "Place",
      "name": "◯◯ビル 5階 会議室A",
      "address": {
        "@type": "PostalAddress",
        "postalCode": "100-0000",
        "addressRegion": "東京都",
        "addressLocality": "千代田区",
        "streetAddress": "◯◯1-2-3",
        "addressCountry": "JP"
      }
    },
    {
      "@type": "VirtualLocation",
      "url": "https://example.jp/seminar/2027-01-ai-search/"
    }
  ],
  "inLanguage": "ja",
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "JPY",
    "availability": "https://schema.org/InStock",
    "url": "https://example.jp/seminar/2027-01-ai-search/apply/",
    "validThrough": "2027-01-20T17:00:00+09:00"
  },
  "organizer": { "@id": "https://example.jp/#organization" },
  "performer": { "@type": "Person", "name": "山田 花子", "jobTitle": "Webディレクター" },
  "superEvent": {
    "@type": "EventSeries",
    "@id": "https://example.jp/seminar/#series",
    "name": "AI検索対策セミナー（毎月開催）"
  }
}
</script>`;

const JSONLD_EN = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BusinessEvent",
  "@id": "https://example.com/seminar/2027-01-ai-search/#event",
  "name": "AI Search for Small Businesses: Live Seminar (January 2027)",
  "description": "A 90-minute session on fixing your pages so ChatGPT and Google's AI describe your business correctly.",
  "startDate": "2027-01-21T14:00:00-05:00",
  "endDate": "2027-01-21T15:30:00-05:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
  "location": [
    {
      "@type": "Place",
      "name": "Example Building, Room 5A",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Main St",
        "addressLocality": "Springfield",
        "addressRegion": "NY",
        "postalCode": "10000",
        "addressCountry": "US"
      }
    },
    {
      "@type": "VirtualLocation",
      "url": "https://example.com/seminar/2027-01-ai-search/"
    }
  ],
  "inLanguage": "en",
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://example.com/seminar/2027-01-ai-search/register/",
    "validThrough": "2027-01-20T17:00:00-05:00"
  },
  "organizer": { "@id": "https://example.com/#organization" },
  "performer": { "@type": "Person", "name": "Jane Smith", "jobTitle": "Web director" },
  "superEvent": {
    "@type": "EventSeries",
    "@id": "https://example.com/seminar/#series",
    "name": "AI Search Seminar (monthly)"
  }
}
</script>`;

const STATUS_JA = `// 中止：startDate は元の日時のまま、状態だけ変える
"eventStatus": "https://schema.org/EventCancelled",
"startDate": "2027-01-21T14:00:00+09:00",

// 日程変更（新しい日が決まった）：startDate に新しい日時、previousStartDate に元の日時
"eventStatus": "https://schema.org/EventRescheduled",
"startDate": "2027-02-18T14:00:00+09:00",
"previousStartDate": "2027-01-21T14:00:00+09:00",

// 会場からオンラインだけに変更
"eventStatus": "https://schema.org/EventMovedOnline",
"eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
"location": { "@type": "VirtualLocation", "url": "https://example.jp/seminar/2027-01-ai-search/" },`;

const STATUS_EN = `// Cancelled: keep the original startDate, change only the status
"eventStatus": "https://schema.org/EventCancelled",
"startDate": "2027-01-21T14:00:00-05:00",

// Rescheduled (new date known): new date in startDate, old one in previousStartDate
"eventStatus": "https://schema.org/EventRescheduled",
"startDate": "2027-02-18T14:00:00-05:00",
"previousStartDate": "2027-01-21T14:00:00-05:00",

// Moved from a venue to online only
"eventStatus": "https://schema.org/EventMovedOnline",
"eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
"location": { "@type": "VirtualLocation", "url": "https://example.com/seminar/2027-01-ai-search/" },`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します（Nurevo 0.9.2）。
// 「seminar」カテゴリーの投稿のうち、開催日がまだ来ていないものを llms.txt に並べます。
// 開催日はカスタムフィールド event_start（例：2027-01-21）に入れている前提です。
// フィールド名・カテゴリー名は、自分のサイトに合わせて書き換えてください。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $events = get_posts(array(
        'post_type'      => 'post',
        'category_name'  => 'seminar',
        'posts_per_page' => 10,
        'meta_key'       => 'event_start',
        'orderby'        => 'meta_value',
        'order'          => 'ASC',
        'meta_query'     => array(array(
            'key'     => 'event_start',
            'value'   => wp_date('Y-m-d'),
            'compare' => '>=',
            'type'    => 'DATE',
        )),
    ));
    if (empty($events)) {
        return $lines;
    }
    $lines[] = '## これから開催するセミナー';
    $lines[] = '';
    foreach ($events as $event) {
        $lines[] = '- [' . get_post_meta($event->ID, 'event_start', true) . ' '
            . get_the_title($event) . '](' . get_permalink($event) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin (Nurevo 0.9.2).
// Lists posts in the "seminar" category whose date has not passed yet in llms.txt.
// Assumes the date is stored in a custom field named event_start (e.g. 2027-01-21).
// Change the field and category names to match your site.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $events = get_posts(array(
        'post_type'      => 'post',
        'category_name'  => 'seminar',
        'posts_per_page' => 10,
        'meta_key'       => 'event_start',
        'orderby'        => 'meta_value',
        'order'          => 'ASC',
        'meta_query'     => array(array(
            'key'     => 'event_start',
            'value'   => wp_date('Y-m-d'),
            'compare' => '>=',
            'type'    => 'DATE',
        )),
    ));
    if (empty($events)) {
        return $lines;
    }
    $lines[] = '## Upcoming seminars';
    $lines[] = '';
    foreach ($events as $event) {
        $lines[] = '- [' . get_post_meta($event->ID, 'event_start', true) . ' '
            . get_the_title($event) . '](' . get_permalink($event) . ')';
    }
    $lines[] = '';
    return $lines;
});`;

const CHECK_JA = `# 1) 開催ページの JSON-LD に Event（または BusinessEvent など）があるか
curl -s https://example.jp/seminar/2027-01-ai-search/ | grep -o '"@type": *"[A-Za-z]*Event[A-Za-z]*"'

# 2) 日時にタイムゾーンが付いているか（+09:00 など）
curl -s https://example.jp/seminar/2027-01-ai-search/ | grep -o '"startDate": *"[^"]*"'

# 3) 状態（中止・延期など）が本文と同じか
curl -s https://example.jp/seminar/2027-01-ai-search/ | grep -o '"eventStatus": *"[^"]*"'

# 4) llms.txt に、これからの回が載り、終わった回が「受付中」として残っていないか
curl -s https://example.jp/llms.txt | grep -i -A12 "セミナー"`;

const CHECK_EN = `# 1) Does the event page's JSON-LD include Event (or BusinessEvent and so on)?
curl -s https://example.com/seminar/2027-01-ai-search/ | grep -o '"@type": *"[A-Za-z]*Event[A-Za-z]*"'

# 2) Do the dates carry a time zone offset (-05:00 and so on)?
curl -s https://example.com/seminar/2027-01-ai-search/ | grep -o '"startDate": *"[^"]*"'

# 3) Does the status (cancelled, postponed...) match the visible text?
curl -s https://example.com/seminar/2027-01-ai-search/ | grep -o '"eventStatus": *"[^"]*"'

# 4) Are upcoming sessions in llms.txt, and no finished ones still listed as open?
curl -s https://example.com/llms.txt | grep -i -A12 "seminar"`;

const FOOT_JA = "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google、Google 検索、Search ConsoleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Nurevoはこれらの企業・団体と提携・承認関係にありません。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google, Google Search and Search Console of Google LLC. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by these companies or organizations.";

export default {
  slug: "event-seminar-page-ai-search",
  targetQueries: [
    "セミナー イベントページ AI検索 対策",
    "イベント 構造化データ 中止 延期 eventStatus",
    "ウェビナー 集客 ChatGPT LLMO",
    "event page AI search optimization",
    "event schema eventStatus cancelled postponed",
    "webinar page ChatGPT Perplexity visibility",
  ],
  related: ["booking-page-ai-search", "business-hours-holidays-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "faq-page-ai-search"],
  locales: {
    ja: {
      title: "セミナー・イベントページのAI検索対策：日時・形式・中止の書き方 | Nurevo",
      description: "AIに「いつ・どこで・オンラインか・いくら・まだ申し込めるか」を正しく答えてもらう開催ページの書き方。中止・延期・日程変更の示し方、終わったあとのページ、Eventの例、WordPressの手順。",
      h1: "セミナー・イベントページのAI検索対策：日時・形式・申込締切・中止をAIに正しく読ませる手順",
      lead: "AIが開催ページから答えを作るとき、つまずくのは「いつ・どこで（会場かオンラインか）・いくら・まだ申し込めるか・予定どおり開くか」の5つです。この5つを本文の最初の画面に文章で書き、同じ内容を Event の構造化データ（JSON-LD）にも入れ、中止・延期・日程変更のときは本文と eventStatus を同じ日に直し、終わった回は「開催報告」に切り替えて次回へつなぐ。これが基本です。AIの回答は日によって変わるので、「必ず出る」ものではありませんが、間違った日時や終わった回を答えられる原因は、ページの側でかなり減らせます。",
      intro: [
        "作成日：2026年12月4日（JST）。schema.org の型と項目は、schema.org の型定義を収めた [schema-dts 2.1.0](" + SRC.schemaDts + ") で2026年12月4日に確かめました。Google のAI機能についての記述は、2025年12月10日更新の公式ページによります。",
        "店や医院の予約の受け方は[予約ページの記事](/guide/booking-page-ai-search)、休業日や年末年始の営業時間は[営業時間・休業日の記事](/guide/business-hours-holidays-ai-search)、料金表の書き方は[料金ページの記事](/guide/pricing-page-ai-search)にまとめました。この記事は、日付の決まった「回」があるもの（セミナー・ウェビナー・説明会・展示会・体験会・地域のイベント）の開催ページに絞ります。",
      ],
      sections: [
        {
          heading: "AIに聞かれる質問と、ページに必要な事実",
          paragraphs: [
            "開催ページについてAIに届く質問は、だいたい次の6つの型に分かれます。どの質問も、答えに必要な事実は決まっています。その事実がページに文章で書かれていなければ、AIは別のサイトの古い告知や、去年の同じ名前の回から答えを作ることがあります。",
          ],
          table: {
            head: ["質問の型", "答えに必要な事実", "ページのどこに書くか"],
            rows: [
              ["「◯◯のセミナーはいつ？」", "開始と終了の日時、曜日、タイムゾーン（海外向けなら）", "見出しのすぐ下の概要"],
              ["「オンラインで参加できる？」", "会場・オンライン・両方のどれか、オンラインの視聴方法、録画の有無", "概要と「参加方法」"],
              ["「参加費はいくら？何が含まれる？」", "金額（税込か）、無料か、資料・懇親会・録画の扱い", "概要と「参加費」"],
              ["「まだ申し込める？」", "申込の締切日時、定員、満席・受付終了の表示", "概要（状態は一番上に）"],
              ["「誰向け？何が分かる？」", "対象者、前提知識、内容（時間割）、登壇者", "「内容」「登壇者」"],
              ["「中止・延期になった？」", "状態、変更した日、新しい日時、返金や振替", "ページの一番上の告知と概要"],
            ],
          },
        },
        {
          heading: "上位の記事を読んで分かった、足りない点",
          paragraphs: [
            "この記事を書く前に、「セミナー集客 LLMO」「イベント AI検索」「event page AI search」などで上位の記事を日本語・英語あわせて11本読みました。開催ページに文章で事実を書く、構造化データを入れる、終わったページを残す、という方向はほぼ共通でした。一方で、次の点はほとんどの記事に欠けていました。",
          ],
          list: [
            "Event の JSON-LD のコード例がない（あっても名前・日時・場所の3項目だけで、料金・状態・オンラインの扱いがない）",
            "中止・延期・日程変更・オンラインへの変更を、本文と構造化データでどう同時に直すかの手順がない（詳しかったのは日本語の1本だけ）",
            "WordPress での手順がない（イベント用プラグインの話はあっても、llms.txt や確かめ方まではない）",
            "毎回開催のセミナーで、回ごとのページとシリーズのページをどう分けるかの説明が少ない",
            "AIでの見え方の確かめ方が「AIに聞いてみる」だけで、記録の仕方や、ChatGPT からの訪問の見分け方がない",
            "出典のない利用者数や割合の数字が多い",
          ],
        },
        {
          heading: "開催ページの最初の画面に書く事実",
          paragraphs: [
            "まず本文です。構造化データはあくまで補いで、Google は構造化データをページに見えている文章と一致させるよう求めています（[Google：AI 機能とウェブサイト](" + SRC.googleAiJa + ")）。AIの検索は本文を読んで答えを作るので、次の項目を見出しのすぐ下に、表か短い箇条書きで書きます。",
          ],
          table: {
            head: ["項目", "書き方の例", "よくある失敗"],
            rows: [
              ["状態", "「受付中」「満席（キャンセル待ち受付中）」「受付終了」「中止」", "状態がバナー画像の中だけにあり、文章で書かれていない"],
              ["日時", "2027年1月21日（木）14:00〜15:30（日本時間）", "終了時刻がない。年が書かれていない（去年の回と区別できない）"],
              ["形式", "会場とオンライン（Zoom）の両方。録画は申込者に後日配信", "「ハイブリッド」とだけ書き、どちらで何ができるか分からない"],
              ["会場", "◯◯ビル5階 会議室A（東京都千代田区◯◯1-2-3）、◯◯駅から徒歩3分", "地図の埋め込みだけで住所の文字がない"],
              ["参加費", "無料（資料つき）／3,000円（税込、懇親会は別途1,000円）", "税込か税抜かが分からない。含まれるものがない"],
              ["定員と締切", "会場20名・オンライン100名、申込締切 1月20日（水）17:00", "締切を過ぎてもフォームが開いたまま"],
              ["対象者", "WordPressでサイトを運営している小さな会社の担当者。専門知識は不要", "「どなたでも」だけで、内容の水準が分からない"],
              ["登壇者", "名前、肩書き、担当する内容、プロフィールのページへのリンク", "写真と名前だけ"],
              ["主催", "主催・共催・協賛の会社名と、問い合わせ先", "共催が多く、誰に問い合わせるか分からない"],
              ["キャンセル", "前日17:00までは全額返金、以降は録画の配信で代替", "規定が申込フォームの中にしかない"],
            ],
          },
          after: [
            "オンラインの参加用URL（会議室のURLなど）は、申込者だけに送るのが普通です。ページには「申込後にメールで送ります」と書き、構造化データの VirtualLocation にも、参加用URLではなく開催ページのURLを入れておけば十分です。",
          ],
        },
        {
          heading: "中止・延期・日程変更・オンラインへの変更",
          paragraphs: [
            "開催ページでいちばん害が大きいのは、中止や変更がページの一部にしか反映されていない状態です。AIは本文・構造化データ・llms.txt・ほかのサイトの告知をまとめて読むため、どこかに古い日時が残っていると、それを答えに使うことがあります。schema.org では、状態を eventStatus で表し、値は EventScheduled（予定どおり）・EventCancelled（中止）・EventPostponed（延期、新しい日は未定）・EventRescheduled（日程変更、新しい日が決定）・EventMovedOnline（オンラインに変更）の5つです（[eventStatus](" + SRC.eventStatus + ")）。",
            "previousStartDate は「日程変更や中止のときに eventStatus と一緒に使い、もとの開始日時を入れる。日程変更では startDate に新しい日時を入れる」と定義されています（[previousStartDate](" + SRC.previousStartDate + ")）。つまり、日付を消して書き換えるのではなく、「もとの日」と「新しい日」の両方を残します。",
          ],
          table: {
            head: ["状況", "本文に書くこと", "構造化データ"],
            rows: [
              ["中止", "一番上に「中止しました（◯月◯日決定）」、理由（書ける範囲で）、返金の方法と期限", "eventStatus を EventCancelled。startDate はもとのまま"],
              ["延期（新しい日は未定）", "「延期します。新しい日程は決まり次第このページでお知らせします」、申込の扱い", "eventStatus を EventPostponed"],
              ["日程変更（新しい日が決定）", "新しい日時を大きく、もとの日時を「変更前」として併記、申込はそのまま有効か", "EventRescheduled。startDate に新しい日時、previousStartDate にもとの日時"],
              ["会場からオンラインに変更", "「会場での開催はやめ、オンラインのみにします」、視聴方法、参加費の変更", "EventMovedOnline。eventAttendanceMode を Online に、location を VirtualLocation に"],
              ["満席", "「満席です。キャンセル待ちを受け付けています」", "offers の availability を SoldOut など実態に合わせる"],
            ],
          },
          code: STATUS_JA,
          after: [
            "変更した日は、本文・構造化データに加えて、llms.txt、お知らせ一覧、外部の告知サイト（イベントの掲載サイトや共催者のページ）も同じ日に直します。外部のページは自分で直せないので、問い合わせ先と変更の内容を1行で送れるように用意しておくと早く済みます。",
          ],
        },
        {
          heading: "終わったあとのページをどうするか",
          paragraphs: [
            "終わった回のページを消すと、そのページへのリンクや、AIの回答の出典として使われていた分が行き場を失います。逆に、終わったのに「受付中」のまま残すと、AIが終わった回をこれからの回として答えることがあります。おすすめは、ページを残したまま中身を「開催報告」に切り替えることです。",
          ],
          list: [
            "一番上の状態を「このセミナーは2027年1月21日に終了しました」に変え、次回のページへのリンクを置く",
            "申込フォームとボタンを外す（締切後に開いたままのフォームは、AIに「申し込める」と読まれる原因になる）",
            "当日の内容の要約、よく出た質問と答え、資料や録画の公開範囲を書く（質問と答えは、次回の集客にも効く一次情報になる）",
            "録画を公開するなら、その動画のページを作り、構造化データでは recordedIn で開催の回とつなげられる",
            "構造化データは残してよいが、offers の availability など、終わった事実と食い違う値は直す",
            "llms.txt の「これから開催」の一覧からは外す（下の WordPress の手順で自動にできる）",
          ],
        },
        {
          heading: "毎回開催のセミナーは、回ごとのページとシリーズのページに分ける",
          paragraphs: [
            "毎月の説明会や定例のウェビナーで、1つのページの日付だけを毎回書き換えていると、AIや検索エンジンが読んだ時点によって違う日付が答えに出ます。回ごとにURLを分け（/seminar/2027-01-ai-search/ のように年月を入れる）、全体をまとめるシリーズのページ（/seminar/）を1つ作るのが分かりやすい形です。",
            "schema.org には、繰り返し開かれる催しのまとまりを表す EventSeries があり、各回は superEvent でシリーズを指せます（[EventSeries](" + SRC.eventSeries + ")）。シリーズのページには、開催の頻度、毎回変わる点と変わらない点、これからの回の一覧、過去の開催報告の一覧を書きます。「次はいつ？」という質問には、シリーズのページが答えになります。",
          ],
        },
        {
          heading: "構造化データ（JSON-LD）の例",
          paragraphs: [
            "会場とオンラインの両方で開く無料セミナーの例です。@type は Event でもかまいませんが、schema.org には BusinessEvent・EducationEvent など Event の下の型もあるので、内容に合うものを選びます。日時は「+09:00」のようにタイムゾーンを付けて書くと、海外向けの検索やAIが時差で読み違えにくくなります。",
          ],
          code: JSONLD_JA,
          after: [
            "organizer の @id は、サイト全体で事業者を表しているノードの @id にそろえます。Nurevo のプラグインだけで構造化データを出しているなら、通常は「サイトのURL + #organization」です。Yoast SEO・Rank Math などと併用している場合は、そのプラグインが出している事業者のノードの @id を使います。どちらもページのソースの application/ld+json で確かめられます。",
            "Google 検索でイベントとして特別に表示される条件（対象の地域、オンラインだけの催しの扱いなど）は、AIによる概要の条件とは別で、変わることがあります。Google のリッチリザルトを狙う場合は、[Google のイベントの構造化データのページ](" + SRC.googleEventJa + ")で最新の条件を確かめてください。Google はAIによる概要やAIモードに出るための特別な構造化データはないとしています（[Google：AI 機能とウェブサイト](" + SRC.googleAiJa + ")）。",
          ],
        },
        {
          heading: "WordPress での手順",
          list: [
            "セミナーの回ごとに投稿（またはイベント用プラグインのイベント）を作り、URLに年月を入れる。シリーズのページを固定ページで1つ作る",
            "本文の最初に、上の表の10項目（状態・日時・形式・会場・参加費・定員と締切・対象者・登壇者・主催・キャンセル）を表か箇条書きで書く",
            "イベント用プラグインを使っているなら、開催ページのソースで application/ld+json を探し、Event の JSON-LD が出ているか、eventStatus やオンラインの項目を入力できるかを確かめる。出ていなければ、上の例を参考に自分で足す",
            "申込フォームに締切を設定し、締切後は自動で閉じるようにする（フォームのプラグインの「受付期間」などの設定）",
            "中止・延期のときに直す場所（本文の一番上・構造化データ・お知らせ・llms.txt・外部の告知サイト）を、担当者向けの手順として1枚に書いておく",
            "開催が終わったら、その日のうちに状態を「終了」に変え、フォームを外し、次回へのリンクを置く",
            "下の「確かめ方」で、本文と構造化データと llms.txt が同じことを言っているかを見る",
          ],
        },
        {
          heading: "Nurevo のプラグインを使う場合",
          paragraphs: [
            "Nurevo の無料のWordPressプラグインは、事業者の情報・サービス・FAQ などの構造化データと llms.txt をサーバー側で出しますが、Event の構造化データは出しません。開催ページの Event は、イベント用プラグインか自分で足したものを使い、organizer で Nurevo（または SEOプラグイン）が出している事業者のノードを指す、という分担になります。",
            "Nurevo の llms.txt は、公開中の固定ページと投稿を、更新の新しい順に30件まで「Pages」として並べます。イベント用プラグインが作る独自の投稿タイプは並びません。また、終わった回の投稿も更新が新しければ並びます。そこで、これからの回だけを決まった見出しの下に並べたいときは、webmcp_canary_llms_txt_lines フィルターで行を足します。終わった回を llms.txt から外したいときは、投稿の編集画面の Nurevo のパネルで、そのページだけ llms.txt から外せます。",
          ],
          code: PHP_JA,
          after: [
            "回ごとの「よくある質問」（録画はあるか、途中参加はできるか、領収書は出るか）は、Nurevo のパネルにそのページだけの質問と答えとして入れ、Nurevo FAQ ブロックを置くと、ページに表示され、そのページだけの FAQPage として出ます。",
          ],
        },
        {
          heading: "確かめ方",
          paragraphs: [
            "見るのは、①開催ページの JSON-LD、②日時のタイムゾーン、③状態が本文と同じか、④llms.txt の一覧、の4つです。プラグインの更新やテーマの変更で、構造化データが消えたり二重になったりすることがあるので、開催ページを公開した日と、状態を変えた日に見ます。",
          ],
          code: CHECK_JA,
          after: [
            "AIでの見え方は、決まった質問（「◯◯社の次のセミナーはいつ？」「◯◯のウェビナーはオンラインで参加できる？」など3〜5問）を、ChatGPT・Perplexity・Google で月に1回聞き、答えと出典のURLを表に記録します。AIの回答は日によって変わるので、1回の結果ではなく、記録の並びで見ます。",
            "ChatGPT の検索から来た訪問には、OpenAI の説明では utm_source=chatgpt.com が付きます（[OpenAI：パブリッシャー向けFAQ](" + SRC.openaiFaq + ")）。申込フォームに「何で知りましたか」の選択肢として「AI（ChatGPTなど）」を足すと、電話やあとからの申込も拾えます。Nurevo の Pro プランでは、決めた質問への Perplexity での登場率を定期的に計測できます（ChatGPT は設定され次第）。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "状態（受付中・満席・終了・中止）が、最初の画面に文章で書かれている",
            "日時に年・曜日・終了時刻があり、構造化データの日時にタイムゾーンが付いている",
            "会場・オンライン・両方のどれかと、それぞれの参加方法が書かれている",
            "参加費が税込か税抜か、何が含まれるかが書かれている",
            "申込の締切があり、締切後はフォームが閉じる",
            "構造化データの名前・日時・場所・料金が、本文と同じ",
            "中止・延期・日程変更のときは eventStatus を変え、日程変更では previousStartDate にもとの日時を残す",
            "終わった回は「開催報告」に切り替え、次回とシリーズのページにリンクしている",
            "llms.txt に、終わった回が「これから」として残っていない",
            "決まった質問でAIの答えと出典を月に1回記録している",
          ],
        },
      ],
      faqs: [
        { q: "Event の構造化データを入れれば、ChatGPT や Perplexity におすすめされますか？", a: "構造化データだけで出るとは言えません。AIは本文やほかのサイトの情報もあわせて答えを作ります。構造化データは、本文に書いた日時や状態を読み違えにくくする補いと考え、まず本文に事実を書いてください。" },
        { q: "オンラインだけのウェビナーでも、Event の構造化データを入れてよいですか？", a: "schema.org では eventAttendanceMode を OnlineEventAttendanceMode にし、location に VirtualLocation を入れる形で表せます。Google 検索でイベントとして特別に表示されるかは別の条件なので、Google のイベントの構造化データのページで確かめてください。" },
        { q: "中止したセミナーのページは消したほうがよいですか？", a: "消すより、一番上に「中止しました」と決定日・返金の方法を書き、eventStatus を EventCancelled にして残すほうが、AIや検索に古い告知が残ったときに正しい情報へたどり着けます。一定の期間がたったら、シリーズのページへ案内する形にしてもかまいません。" },
        { q: "毎月同じ内容のセミナーです。1つのページの日付を書き換えるだけではだめですか？", a: "読まれた時期によって違う日付が答えに出る原因になります。回ごとにURLを分け、シリーズのページで「これからの回」と「過去の回」を一覧にするほうが、AIにも人にも分かりやすくなります。" },
        { q: "満席になったら、ページはどう変えればよいですか？", a: "状態を「満席（キャンセル待ち受付中）」などと文章で書き、構造化データの offers の availability を実態に合わせて変えます。次の回が決まっていればリンクを置きます。" },
        { q: "海外の参加者もいるオンラインセミナーの日時はどう書けばよいですか？", a: "本文に「日本時間」と書き、可能なら主な地域の時刻も併記します。構造化データでは「2027-01-21T14:00:00+09:00」のようにタイムゾーンを付けた形で書きます。" },
        { q: "イベント用プラグインの構造化データと、Nurevo の構造化データは重なりませんか？", a: "Nurevo は Event を出さないので、Event が二重になることはありません。事業者のノードはどちらかが出しているものに organizer の @id をそろえてください。ページのソースで application/ld+json を見ると確かめられます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "開催ページがAIに読める形か確かめる",
        body: "無料チェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの設定の状態が分かります。WordPressなら無料のプラグインで、事業者の情報とFAQを構造化データにし、llms.txt を出せます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "Event and Webinar Pages for AI Search: Dates and Changes | Nurevo",
      description: "Write event and webinar pages so AI gets the date, format, price and status right: cancellations, new dates, past events, Event JSON-LD and WordPress steps.",
      h1: "Event and seminar pages for AI search: dates, format, deadlines and cancellations AI can read correctly",
      lead: "When AI builds an answer from an event page, it trips over five things: when it is, where it is (venue or online), what it costs, whether you can still sign up, and whether it is going ahead as planned. Write those five as text in the first screen of the page, put the same facts into Event structured data (JSON-LD), update the visible text and eventStatus on the same day when an event is cancelled, postponed or rescheduled, and turn finished sessions into event reports that link to the next one. That is the core of it. AI answers change from day to day, so nothing guarantees you will appear, but the page itself can remove most of the reasons AI gives wrong dates or recommends sessions that are already over.",
      intro: [
        "Written December 4, 2026 (JST). schema.org types and properties were checked on December 4, 2026 in [schema-dts 2.1.0](" + SRC.schemaDts + "), which packages the schema.org type definitions. Statements about Google's AI features come from its official page as updated December 10, 2025.",
        "How a shop or clinic takes reservations is covered in [the booking page guide](/guide/booking-page-ai-search), holiday hours in [the business hours guide](/guide/business-hours-holidays-ai-search), and price tables in [the pricing page guide](/guide/pricing-page-ai-search). This guide is only about pages for things with a dated session: seminars, webinars, information sessions, trade shows, workshops and local events.",
      ],
      sections: [
        {
          heading: "The questions AI gets, and the facts a page needs",
          paragraphs: [
            "Questions about events fall into roughly six types, and each needs specific facts. If those facts are not written on your page, AI may answer from an old listing on another site or from last year's session with the same name.",
          ],
          table: {
            head: ["Question type", "Facts needed", "Where on the page"],
            rows: [
              ["\"When is the X seminar?\"", "Start and end date and time, weekday, time zone (for an international audience)", "The summary right under the heading"],
              ["\"Can I attend online?\"", "Venue, online or both; how to watch online; whether there is a recording", "Summary and \"How to attend\""],
              ["\"How much is it, and what's included?\"", "Price (with or without tax), free or not, materials, networking, recording", "Summary and \"Price\""],
              ["\"Can I still register?\"", "Registration deadline, capacity, sold out or closed", "Summary (status first)"],
              ["\"Who is it for, and what will I learn?\"", "Audience, prerequisites, agenda, speakers", "\"Agenda\" and \"Speakers\""],
              ["\"Was it cancelled or postponed?\"", "Status, date of the change, new date, refunds or transfers", "A notice at the very top and the summary"],
            ],
          },
        },
        {
          heading: "What the top articles leave out",
          paragraphs: [
            "Before writing this, we read 11 top-ranking articles in Japanese and English for searches such as \"event page AI search\" and \"seminar marketing LLMO\". Most agree on the direction: state facts in text, add structured data, keep past pages. Most of them miss the following.",
          ],
          list: [
            "No Event JSON-LD code, or only name, date and place, with nothing on price, status or online attendance",
            "No procedure for updating visible text and structured data together when an event is cancelled, postponed, rescheduled or moved online (only one Japanese article went into this)",
            "No WordPress steps beyond naming an event plugin, and nothing on llms.txt or checking the output",
            "Little on recurring seminars: when to give each session its own page and how to tie them together",
            "Measuring AI visibility stops at \"ask the AI\", with no way of recording it or spotting visits from ChatGPT",
            "Many usage figures and percentages with no source",
          ],
        },
        {
          heading: "Facts for the first screen of an event page",
          paragraphs: [
            "Start with the visible text. Structured data is a supplement, and Google asks that structured data match the text people can see ([Google: AI features and your website](" + SRC.googleAiEn + ")). AI search reads the text to build its answer, so put these items right under the heading as a table or a short list.",
          ],
          table: {
            head: ["Item", "Example", "Common mistake"],
            rows: [
              ["Status", "\"Open\", \"Full (waiting list open)\", \"Registration closed\", \"Cancelled\"", "The status only appears inside a banner image"],
              ["Date and time", "Thursday, January 21, 2027, 2:00-3:30 pm Eastern Time", "No end time, or no year, so it can't be told apart from last year's session"],
              ["Format", "At the venue and online (Zoom); recording sent to registrants afterwards", "Just \"hybrid\", with no word on what each option includes"],
              ["Venue", "Example Building, Room 5A, 123 Main St, Springfield; 3 minutes from the station", "A map embed with no address in text"],
              ["Price", "Free (materials included) / $30 including tax, networking dinner $10 extra", "Unclear whether tax is included or what the price covers"],
              ["Capacity and deadline", "20 at the venue, 100 online; register by January 20, 5:00 pm", "The form stays open after the deadline"],
              ["Audience", "Staff at small companies running their site on WordPress; no technical knowledge needed", "Only \"everyone welcome\", so the level is unclear"],
              ["Speakers", "Name, title, what they will cover, link to a profile page", "Photo and name only"],
              ["Organizer", "Organizer, co-hosts and sponsors, plus who to contact", "So many co-hosts that it is unclear who to ask"],
              ["Cancellation", "Full refund until 5:00 pm the day before; after that, the recording instead", "The policy only appears inside the registration form"],
            ],
          },
          after: [
            "The link to the online room is usually sent only to people who register. Say \"We'll email the link after you register\" on the page, and in the structured data's VirtualLocation use the event page URL rather than the meeting link.",
          ],
        },
        {
          heading: "Cancellations, postponements, new dates and moving online",
          paragraphs: [
            "The most harmful state for an event page is a change that only reached part of the page. AI reads the visible text, structured data, llms.txt and other sites' listings together, so an old date left anywhere can end up in the answer. schema.org expresses status with eventStatus, which has five values: EventScheduled, EventCancelled, EventPostponed (no new date yet), EventRescheduled (new date set) and EventMovedOnline ([eventStatus](" + SRC.eventStatus + ")).",
            "previousStartDate is defined as \"used in conjunction with eventStatus for rescheduled or cancelled events\", holding the previously scheduled start date, and for rescheduled events startDate holds the new date ([previousStartDate](" + SRC.previousStartDate + ")). So rather than overwriting the date, keep both the original and the new one.",
          ],
          table: {
            head: ["Situation", "What the text says", "Structured data"],
            rows: [
              ["Cancelled", "At the top: \"Cancelled (decided on [date])\", the reason if you can share it, how and by when refunds are made", "eventStatus EventCancelled; keep the original startDate"],
              ["Postponed (no new date)", "\"Postponed. We'll post the new date on this page\", and what happens to registrations", "eventStatus EventPostponed"],
              ["Rescheduled (new date set)", "The new date prominently, the old one marked \"previously\", whether registrations still stand", "EventRescheduled; new date in startDate, old one in previousStartDate"],
              ["Moved from venue to online", "\"The venue session is replaced by an online-only session\", how to watch, any price change", "EventMovedOnline; eventAttendanceMode Online; location a VirtualLocation"],
              ["Sold out", "\"Full. Waiting list open\"", "Set offers availability to SoldOut or whatever matches reality"],
            ],
          },
          code: STATUS_EN,
          after: [
            "On the day of a change, also update llms.txt, your news list and outside listings (event directories, co-hosts' pages). You can't edit outside pages yourself, so keep a one-line summary of the change and the contacts ready to send.",
          ],
        },
        {
          heading: "What to do with the page after the event",
          paragraphs: [
            "Deleting a finished event page throws away the links to it and its use as a source in AI answers. Leaving it as \"open\" can lead AI to present a finished session as upcoming. The better option is to keep the page and turn it into an event report.",
          ],
          list: [
            "Change the status at the top to \"This seminar took place on January 21, 2027\" and link to the next session",
            "Remove the registration form and button (a form left open after the deadline tells AI you can still sign up)",
            "Add a summary of the session, the questions people asked with answers, and who can access the slides or recording (those questions and answers are first-hand material for the next session too)",
            "If you publish the recording, give it its own page; in structured data, recordedIn can link it to the session",
            "Structured data can stay, but fix values that contradict the facts, such as offers availability",
            "Take the session off the \"upcoming\" list in llms.txt (the WordPress steps below can automate this)",
          ],
        },
        {
          heading: "Recurring seminars: one page per session plus a series page",
          paragraphs: [
            "If you run a monthly webinar by editing the date on a single page each time, AI and search engines will repeat whichever date they read last. Give each session its own URL (with the year and month, such as /seminar/2027-01-ai-search/) and create one series page (/seminar/) that ties them together.",
            "schema.org has EventSeries for a set of events that repeat, and each session can point to its series with superEvent ([EventSeries](" + SRC.eventSeries + ")). On the series page, state how often it runs, what changes and what stays the same, the upcoming sessions and the past reports. For \"when is the next one?\", the series page is the answer.",
          ],
        },
        {
          heading: "Structured data (JSON-LD) example",
          paragraphs: [
            "A free seminar held at a venue and online. @type can be Event, but schema.org also has subtypes such as BusinessEvent and EducationEvent; pick the one that fits. Write dates with a time zone offset (such as -05:00) so search engines and AI in other regions do not misread the time.",
          ],
          code: JSONLD_EN,
          after: [
            "Set organizer's @id to the node that represents your business across the site. If Nurevo's plugin alone publishes your structured data, that is usually \"your site URL + #organization\". If you also run Yoast SEO, Rank Math or similar, use the @id of the business node that plugin publishes. Both can be checked in the page source under application/ld+json.",
            "The conditions for special event display in Google Search (which regions, how online-only events are treated) are separate from AI Overviews and can change. If you want Google's rich results, check the current rules on [Google's event structured data page](" + SRC.googleEventEn + "). Google says there is no special structured data needed to appear in AI Overviews or AI Mode ([Google: AI features and your website](" + SRC.googleAiEn + ")).",
          ],
        },
        {
          heading: "Steps in WordPress",
          list: [
            "Create one post (or one event in your event plugin) per session, with the year and month in the URL, and one page for the series",
            "At the top of the content, add the ten items from the table above (status, date and time, format, venue, price, capacity and deadline, audience, speakers, organizer, cancellation) as a table or list",
            "If you use an event plugin, look for application/ld+json in the page source to see whether it outputs Event JSON-LD and whether you can set eventStatus and online attendance. If not, add it yourself using the example above",
            "Give the registration form a deadline so it closes automatically (your form plugin's \"entry period\" or similar setting)",
            "Write a one-page procedure for staff listing everything to update when an event is cancelled or postponed: the notice at the top, structured data, news, llms.txt, outside listings",
            "On the day the event ends, change the status to finished, remove the form and link to the next session",
            "Use the checks below to confirm that the text, structured data and llms.txt say the same thing",
          ],
        },
        {
          heading: "If you use Nurevo's plugin",
          paragraphs: [
            "Nurevo's free WordPress plugin publishes structured data for your business, services and FAQ, plus llms.txt, from your own server, but it does not publish Event structured data. The split is: Event comes from your event plugin or your own code, and its organizer points to the business node published by Nurevo (or your SEO plugin).",
            "Nurevo's llms.txt lists published pages and posts under \"Pages\", up to 30, most recently modified first. Custom post types created by event plugins are not listed, and a finished session's post is listed if it was edited recently. To list only upcoming sessions under a heading of your own, add lines with the webmcp_canary_llms_txt_lines filter. To leave a finished session out of llms.txt, use the Nurevo panel on that post's edit screen.",
          ],
          code: PHP_EN,
          after: [
            "For questions specific to one session (is there a recording, can I join late, do you issue receipts), enter them in the Nurevo panel as that page's own questions and add the Nurevo FAQ block: they are shown on the page and published as FAQPage on that page only.",
          ],
        },
        {
          heading: "How to check",
          paragraphs: [
            "Check four things: (1) the JSON-LD on the event page, (2) the time zone on the dates, (3) whether the status matches the text, and (4) the list in llms.txt. Plugin updates or theme changes can remove or duplicate structured data, so check on the day you publish the page and on any day you change its status.",
          ],
          code: CHECK_EN,
          after: [
            "For AI visibility, ask the same three to five questions (\"When is X's next seminar?\", \"Can I attend X's webinar online?\") in ChatGPT, Perplexity and Google once a month, and record the answers and cited URLs in a table. AI answers vary from day to day, so look at the trend across records rather than a single result.",
            "OpenAI says visits from ChatGPT search carry utm_source=chatgpt.com ([OpenAI: publishers and developers FAQ](" + SRC.openaiFaq + ")). Adding \"AI (ChatGPT and so on)\" as an option to \"How did you hear about us?\" on the registration form catches phone and later sign-ups too. Nurevo's Pro plan measures how often you appear in Perplexity for the questions you set (ChatGPT once it is configured).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "The status (open, full, finished, cancelled) is written as text on the first screen",
            "The date has a year, weekday and end time, and structured data dates carry a time zone",
            "Venue, online or both is stated, with how to attend each way",
            "The price says whether tax is included and what it covers",
            "Registration has a deadline and the form closes after it",
            "Name, dates, place and price in structured data match the text",
            "On cancellation, postponement or a new date, eventStatus changes, and previousStartDate keeps the original date when rescheduled",
            "Finished sessions become event reports linking to the next session and the series page",
            "No finished session is still listed as upcoming in llms.txt",
            "AI answers and cited URLs for a fixed set of questions are recorded monthly",
          ],
        },
      ],
      faqs: [
        { q: "If I add Event structured data, will ChatGPT or Perplexity recommend my event?", a: "Structured data alone does not make that happen. AI combines your text with information from other sites. Treat structured data as a way to make the dates and status in your text harder to misread, and write the facts in the text first." },
        { q: "Can an online-only webinar use Event structured data?", a: "Yes. In schema.org you set eventAttendanceMode to OnlineEventAttendanceMode and put a VirtualLocation in location. Whether Google Search shows it as an event is a separate question; check Google's event structured data page." },
        { q: "Should I delete the page of a cancelled seminar?", a: "Rather than deleting it, put \"Cancelled\" at the top with the decision date and refund details, set eventStatus to EventCancelled and keep it. When old listings linger in AI or search, people then reach the correct information. After a while you can point it to the series page." },
        { q: "Our seminar is the same every month. Can't I just change the date on one page?", a: "That is how different dates end up in answers depending on when the page was read. Separate URLs per session, plus a series page listing upcoming and past sessions, are clearer for both AI and people." },
        { q: "What should change on the page when an event sells out?", a: "Write the status as text, such as \"Full (waiting list open)\", and update offers availability in structured data to match. Link to the next session if one is scheduled." },
        { q: "How should I write the time for an online seminar with attendees abroad?", a: "State the time zone in the text and, if you can, the time in your main audience regions. In structured data, write dates with an offset, such as 2027-01-21T14:00:00-05:00." },
        { q: "Will my event plugin's structured data clash with Nurevo's?", a: "Nurevo does not publish Event, so Event will not be duplicated. Point organizer's @id at whichever business node is published. You can check it under application/ld+json in the page source." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI can read your event pages",
        body: "The free check needs no sign-up. Enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free plugin turns your business details and FAQ into structured data and publishes llms.txt.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
