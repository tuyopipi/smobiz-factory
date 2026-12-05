// Content page: AI search for companies EXHIBITING at trade shows - the
// exhibitor's own "we are exhibiting" page: which facts to write (show name,
// dates, hall, booth number, what is on display, booth talks, meeting
// booking, how visitors register), aligning facts with the organizer's
// exhibitor listing and press releases, how the page changes before / during
// / after the show, structured data that does not pretend to be the
// organizer (ExhibitionEvent as superEvent of the booth's own talks), a
// WordPress llms.txt filter, how to check.
//
// Written 2026-12-05 (JST). Kept apart from: event-seminar-page-ai-search
// (the organizer's / host's own event page), media-coverage-page-ai-search,
// agency-press-release-ai-search, b2b-saas-ai-search, comparison-pages-ai-search.
//
// Product facts come from the plugin (0.9.2):
// - nurevo-webmcp.php llms.txt: "## Pages" lists published posts of type
//   page and post (30, most recently modified first), minus posts excluded by
//   the editor; webmcp_canary_llms_txt_lines filter receives the lines array.
// - readme.txt FAQ: per-page Nurevo panel can leave a page out of llms.txt,
//   stop Nurevo structured data on it, and hold page-only Q&A published as
//   FAQPage on that page only.
// - Business node @id: home_url('/') . '#organization'. Nurevo does not
//   output Event / ExhibitionEvent.
// - Pro AI visibility measurement: Perplexity (ChatGPT once configured).
//
// Outside facts (schema-dts 2.1.0, read 2026-12-05): ExhibitionEvent "Event
// type: Exhibition event, e.g. at a museum, library, archive, tradeshow, ...";
// Event has organizer, attendee ("A person or organization attending the
// event"), sponsor, contributor, subEvent, superEvent, eventStatus, location;
// no property named "exhibitor" exists; Organization has event ("Upcoming or
// past event associated with this place, organization, or action").
// Google AI features page (updated 2025-12-10) and OpenAI publishers FAQ
// (utm_source=chatgpt.com) as already cited in event-seminar-page-ai-search;
// schema.org / developers.google.com / help.openai.com could not be fetched
// on 2026-12-05 (permission wait).
// Top articles read: uravation tenjikai-event-shukyaku-llmo (2026-08-02,
// upd 09-05), onamae AI展示会 (2026-06-07, upd 11-13), Absolute Exhibits
// exhibitor's guide to AEO/GEO (2025-09-16, upd 2026-10-16), ASP AI search
// visibility (2025-12-16), Bitly booth landing page (2024-11-12, upd
// 2026-09-29), SmartBug (2015-08-26), Stova/Nimlok (2015-08-27), Shift4Shop
// (2019/2020), Metro Exhibits (2025-08-19, upd 2026-07-24). media-radar
// detail35867 failed to load.
// Not stated on purpose: Google event rich result eligibility (by country or
// for exhibitors), share of buyers using AI to plan show visits, lead/ROI
// statistics, any organizer's specific rules.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  schemaDts: "https://www.npmjs.com/package/schema-dts",
  exhibitionEvent: "https://schema.org/ExhibitionEvent",
  superEvent: "https://schema.org/superEvent",
  orgEvent: "https://schema.org/event",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
};

const JSONLD_JA = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  "@id": "https://example.jp/exhibitions/2027-factory-expo/#booth-talk-1",
  "name": "ブースセミナー：小さな工場の検査工程を自動化した3つの事例",
  "startDate": "2027-02-17T13:00:00+09:00",
  "endDate": "2027-02-17T13:20:00+09:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "東京ビッグサイト 東4ホール ブース E4-12（◯◯株式会社）",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "東京都",
      "addressLocality": "江東区",
      "streetAddress": "有明3-11-1",
      "addressCountry": "JP"
    }
  },
  "isAccessibleForFree": true,
  "organizer": { "@id": "https://example.jp/#organization" },
  "superEvent": {
    "@type": "ExhibitionEvent",
    "name": "第10回 ◯◯ものづくり展",
    "url": "https://example-expo.jp/",
    "startDate": "2027-02-17",
    "endDate": "2027-02-19",
    "organizer": { "@type": "Organization", "name": "◯◯展示会事務局", "url": "https://example-expo.jp/" }
  }
}
</script>`;

const JSONLD_EN = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  "@id": "https://example.com/trade-shows/2027-factory-expo/#booth-talk-1",
  "name": "Booth talk: three ways small plants automated visual inspection",
  "startDate": "2027-02-17T13:00:00-06:00",
  "endDate": "2027-02-17T13:20:00-06:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Example Convention Center, Hall B, Booth B1214 (Example Inc.)",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "100 Example Ave",
      "addressLocality": "Chicago",
      "addressRegion": "IL",
      "addressCountry": "US"
    }
  },
  "isAccessibleForFree": true,
  "organizer": { "@id": "https://example.com/#organization" },
  "superEvent": {
    "@type": "ExhibitionEvent",
    "name": "Example Manufacturing Expo 2027",
    "url": "https://example-expo.com/",
    "startDate": "2027-02-17",
    "endDate": "2027-02-19",
    "organizer": { "@type": "Organization", "name": "Example Expo LLC", "url": "https://example-expo.com/" }
  }
}
</script>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します（Nurevo 0.9.2）。
// 「exhibition」カテゴリーの投稿を、会期が終わっていないものと終わったものに分けて
// llms.txt に並べます。会期の最終日はカスタムフィールド show_end（例：2027-02-19）に
// 入れている前提です。カテゴリー名・フィールド名は自分のサイトに合わせてください。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $base = array(
        'post_type'     => 'post',
        'category_name' => 'exhibition',
        'meta_key'      => 'show_end',
        'orderby'       => 'meta_value',
    );
    $today    = wp_date('Y-m-d');
    $upcoming = get_posts($base + array('posts_per_page' => 5, 'order' => 'ASC',
        'meta_query' => array(array('key' => 'show_end', 'value' => $today, 'compare' => '>=', 'type' => 'DATE'))));
    $past     = get_posts($base + array('posts_per_page' => 5, 'order' => 'DESC',
        'meta_query' => array(array('key' => 'show_end', 'value' => $today, 'compare' => '<', 'type' => 'DATE'))));
    if ($upcoming) {
        $lines[] = '## 出展予定の展示会';
        $lines[] = '';
        foreach ($upcoming as $p) {
            $lines[] = '- [' . get_the_title($p) . '](' . get_permalink($p) . ')';
        }
        $lines[] = '';
    }
    if ($past) {
        $lines[] = '## 出展報告（終了した展示会）';
        $lines[] = '';
        foreach ($past as $p) {
            $lines[] = '- [' . get_the_title($p) . '](' . get_permalink($p) . ')';
        }
        $lines[] = '';
    }
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin (Nurevo 0.9.2).
// Lists posts in the "exhibition" category in llms.txt, split into shows that
// have not ended yet and shows that have. Assumes the last show day is stored
// in a custom field named show_end (e.g. 2027-02-19). Change the category and
// field names to match your site.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $base = array(
        'post_type'     => 'post',
        'category_name' => 'exhibition',
        'meta_key'      => 'show_end',
        'orderby'       => 'meta_value',
    );
    $today    = wp_date('Y-m-d');
    $upcoming = get_posts($base + array('posts_per_page' => 5, 'order' => 'ASC',
        'meta_query' => array(array('key' => 'show_end', 'value' => $today, 'compare' => '>=', 'type' => 'DATE'))));
    $past     = get_posts($base + array('posts_per_page' => 5, 'order' => 'DESC',
        'meta_query' => array(array('key' => 'show_end', 'value' => $today, 'compare' => '<', 'type' => 'DATE'))));
    if ($upcoming) {
        $lines[] = '## Upcoming trade shows';
        $lines[] = '';
        foreach ($upcoming as $p) {
            $lines[] = '- [' . get_the_title($p) . '](' . get_permalink($p) . ')';
        }
        $lines[] = '';
    }
    if ($past) {
        $lines[] = '## Past trade shows (show reports)';
        $lines[] = '';
        foreach ($past as $p) {
            $lines[] = '- [' . get_the_title($p) . '](' . get_permalink($p) . ')';
        }
        $lines[] = '';
    }
    return $lines;
});`;

const CHECK_JA = `# 1) 出展ページの本文に、ブース番号と会期が文字で入っているか（画像だけになっていないか）
curl -s https://example.jp/exhibitions/2027-factory-expo/ | grep -o 'E4-12' | head -1
curl -s https://example.jp/exhibitions/2027-factory-expo/ | grep -o '2027年2月17日[^<]*' | head -1

# 2) 構造化データの型と、主催者を自社にしていないか
curl -s https://example.jp/exhibitions/2027-factory-expo/ | grep -o '"@type": *"[A-Za-z]*Event"'
curl -s https://example.jp/exhibitions/2027-factory-expo/ | grep -o '"organizer": *{[^}]*}'

# 3) llms.txt で、終わった展示会が「出展予定」に残っていないか
curl -s https://example.jp/llms.txt | grep -A8 "出展予定"`;

const CHECK_EN = `# 1) Are the booth number and show dates in the page text (not only in an image)?
curl -s https://example.com/trade-shows/2027-factory-expo/ | grep -o 'B1214' | head -1
curl -s https://example.com/trade-shows/2027-factory-expo/ | grep -o 'February 17[^<]*' | head -1

# 2) Which Event types are published, and is the organizer the real organizer?
curl -s https://example.com/trade-shows/2027-factory-expo/ | grep -o '"@type": *"[A-Za-z]*Event"'
curl -s https://example.com/trade-shows/2027-factory-expo/ | grep -o '"organizer": *{[^}]*}'

# 3) Is a finished show still listed under "Upcoming" in llms.txt?
curl -s https://example.com/llms.txt | grep -A8 "Upcoming trade shows"`;

const FOOT_JA = "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google、Google 検索はGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Nurevoはこれらの企業・団体と提携・承認関係にありません。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Google Search of Google LLC. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by these companies or organizations.";

export default {
  slug: "trade-show-exhibitor-ai-search",
  targetQueries: [
    "展示会 出展 AI検索 対策",
    "展示会 出展のお知らせ ページ 書き方",
    "展示会 集客 ChatGPT LLMO 出展企業",
    "trade show exhibitor AI search",
    "trade show landing page booth number SEO",
    "exhibitor GEO ChatGPT Perplexity",
  ],
  related: ["event-seminar-page-ai-search", "b2b-saas-ai-search", "media-coverage-page-ai-search", "agency-press-release-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "展示会に出展する会社のAI検索対策：出展ページとブース番号 | Nurevo",
      description: "AIに「◯◯社は△△展に出る？ブースはどこ？何を展示？」と聞かれたときに正しく答えてもらう出展ページの書き方。会期前・会期後の切り替え、主催者との表記合わせ、構造化データ、WordPressの手順。",
      h1: "展示会に出展する会社のAI検索対策：出展ページ・ブース番号・会期後の報告をAIに正しく読ませる手順",
      lead: "展示会に出展するなら、自社サイトに展示会ごとの「出展のお知らせ」ページを1つ作り、展示会の正式名称・会期・会場とホール・ブース番号・展示する製品・ブースでのセミナーの時刻・商談の予約方法を、最初の画面に文章で書きます。会社名・製品名・ブース番号は主催者の出展者一覧やプレスリリースと同じ表記にそろえ、会期が終わったら同じURLのまま「出展報告」に書き換えて残します。AIの回答は日によって変わるので「必ず出る」ものではありませんが、AIが古い回の情報や別の会社のブースを答える原因は、ページの側でかなり減らせます。",
      intro: [
        "作成日：2026年12月5日（JST）。schema.org の型と項目は、schema.org の型定義を収めた [schema-dts 2.1.0](" + SRC.schemaDts + ") で2026年12月5日に確かめました。Google のAI機能についての記述は、2025年12月10日更新の公式ページによります。",
        "展示会やセミナーを自分で主催する側の開催ページは、[セミナー・イベントページの記事](/guide/event-seminar-page-ai-search)にまとめました。この記事は、他社が主催する展示会に「出展する側」の会社が、自社サイトで何を書き、会期の前後でどう直すかに絞ります。BtoBのサービスページ全体の作り方は[BtoB・SaaSの記事](/guide/b2b-saas-ai-search)を見てください。",
      ],
      sections: [
        {
          heading: "AIに聞かれる質問と、出展ページに必要な事実",
          paragraphs: [
            "展示会の前後には、来場を考えている人や取引先が「◯◯社は今年の△△展に出る？」「ブースはどこ？」とAIに聞きます。主催者のサイトには出展者一覧がありますが、そこにあるのは社名と短い紹介文だけのことが多く、何を展示するか、いつデモがあるか、商談を予約できるかは、出展する会社のサイトにしか書かれていません。自社サイトに書いていなければ、AIは去年の出展の記事や、取引先のブログの古い紹介から答えを作ることがあります。",
          ],
          table: {
            head: ["聞かれる質問", "答えに必要な事実", "書く場所"],
            rows: [
              ["「◯◯社は△△展に出る？」", "展示会の正式名称と回（第◯回・年）、会期、出展が決まっていること", "出展ページの見出しと概要"],
              ["「ブースはどこ？」", "会場名、ホール、ブース番号（小間番号）、入口からの目安", "概要の表"],
              ["「何を展示する？新製品は？」", "展示する製品・サービスの名前、新製品か参考出品か、製品ページへのリンク", "「展示内容」"],
              ["「デモやセミナーは何時？」", "ブース内のセミナー・デモの日時と所要時間、予約の要否", "「ブースセミナー」"],
              ["「会場で商談できる？」", "商談の予約方法、担当者、予約の締切", "概要と「商談のご予約」"],
              ["「入場料は？どうやって入る？」", "来場の登録方法と入場の条件（主催者の公式ページへのリンク）", "概要（主催者のページへの案内）"],
              ["「前回は何を発表した？」", "過去の出展報告（展示した製品、発表の資料）", "出展の一覧ページと各回の報告"],
            ],
          },
          after: [
            "入場料や来場登録の条件は主催者が決めることなので、自社のページには書き写しすぎず、「来場には事前登録が必要です（主催者の公式ページ）」のように、主催者のページへのリンクを主にします。書き写した条件が変わると、自社のページだけが古いまま残るからです。",
          ],
        },
        {
          heading: "上位の記事を読んで分かった、足りない点",
          paragraphs: [
            "この記事を書く前に、「展示会 AI検索」「展示会 集客 LLMO」「trade show exhibitor AI search」「trade show landing page」などで上位の記事を日本語・英語あわせて9本読みました（1本は読み込めませんでした）。英語の記事の多くはブースの集客やリード獲得の話で、AI検索に触れているのは2〜3本でした。共通して足りなかったのは次の点です。",
          ],
          list: [
            "出展する会社の自社サイトに何を書くかが、数行の説明で終わっている（主催者側の開催ページの話が中心）",
            "構造化データの例がない、または主催者でない会社が展示会そのものを自社のイベントとして書く形になっていて、主催者をどう示すかの説明がない",
            "会期が終わったあとの出展ページの扱い（消す・残す・書き換える）がほとんど書かれていない",
            "主催者の出展者一覧・プレスリリース・自社サイトで社名や製品名の表記がずれる問題に触れていない",
            "WordPressでの手順や、llms.txt での出展予定と出展報告の分け方がない",
            "AIでの見え方の確かめ方が「AIに聞いてみる」だけで、2015年前後に書かれた記事もそのまま上位に残っている",
          ],
        },
        {
          heading: "出展ページの置き場所とURL",
          paragraphs: [
            "出展のお知らせは、トップページのバナーやお知らせの1行だけで済ませず、展示会ごとに1ページを作ります。URLには年か回を入れ、毎年同じ展示会に出る場合も、去年のページを書き換えずに新しいページを作ります。去年のページは出展報告として残すので、URLが年ごとに分かれていると、AIも人も「今年の話」と「去年の話」を取り違えにくくなります。",
          ],
          list: [
            "例：/exhibitions/2027-factory-expo/（第10回）、/exhibitions/2026-factory-expo/（第9回・出展報告）",
            "出展の一覧ページ（/exhibitions/）を作り、「出展予定」と「過去の出展」を分けて並べる",
            "出展ページから、展示する製品のページと会社概要へリンクする。製品ページからも「◯月の△△展で展示します」と出展ページへリンクを返す",
            "トップページのバナーは出展ページへのリンクにとどめ、事実（会期やブース番号）は出展ページの本文に書く",
          ],
        },
        {
          heading: "出展ページの最初の画面に書く事実",
          paragraphs: [
            "AIの検索は本文を読んで答えを作ります。ブース番号や会期が、チラシの画像やPDFの中にしかないと読まれません。次の項目を見出しのすぐ下に、表か短い箇条書きで、文字で書きます。",
          ],
          table: {
            head: ["項目", "書き方の例", "よくある失敗"],
            rows: [
              ["展示会の名前", "第10回 ◯◯ものづくり展（主催：◯◯展示会事務局）", "略称だけ（「ものづくり展」）で、どの展示会か分からない"],
              ["会期と時間", "2027年2月17日（水）〜19日（金）10:00〜17:00（最終日は16:00まで）", "年がない。最終日の終了時刻の違いが書かれていない"],
              ["会場とブース", "東京ビッグサイト 東4ホール、ブース番号 E4-12", "ブース番号が小間図の画像の中だけにある"],
              ["展示内容", "検査装置「◯◯ V2」（新製品）、検査ソフト「◯◯」（参考出品）", "「最新ソリューションを展示」だけで、製品名がない"],
              ["ブースセミナー", "各日13:00と15:00、20分、予約不要", "時刻が会期中に変わっても直していない"],
              ["商談の予約", "予約フォーム（2月16日17:00まで）、担当：営業部 山田", "会期が終わっても予約フォームが開いたまま"],
              ["来場の方法", "来場には事前登録が必要です（主催者の公式ページへのリンク）", "招待券の条件を書き写し、変更に追いつかない"],
              ["共同出展", "◯◯株式会社と共同で出展します（同じブース）", "パートナーの社名がなく、どちらのブースか分からない"],
            ],
          },
          after: [
            "ブース番号は主催者の小間図で確定してから書きます。確定前は「ブース番号は決まりしだい掲載します」と書き、確定した日にページを直します。",
          ],
        },
        {
          heading: "主催者・プレスリリースと事実をそろえる",
          paragraphs: [
            "AIは、主催者の出展者一覧、ニュースサイトに配信したプレスリリース、自社サイトを読み合わせて答えを作ります。どこかで社名や製品名、ブース番号の表記がずれていると、別の会社の情報と混ざったり、古い番号が答えに出たりします。出展の準備の中に「表記合わせ」を1つの作業として入れておきます。",
          ],
          list: [
            "社名：主催者に登録する出展者名と、自社サイトの会社概要の正式名称をそろえる（「株式会社」の位置、英字表記も）",
            "製品名：出展者一覧の紹介文、プレスリリース、出展ページで同じ製品名を使う（略称だけにしない）",
            "ブース番号：変更があったら、出展ページ・プレスリリースの配信先・SNSの固定投稿を同じ日に直す",
            "リンク：出展者一覧の紹介文に入れられるURLは、トップページではなく出展ページにする（主催者の入力欄が許す範囲で）",
            "プレスリリースの書き方は[プレスリリースの記事](/guide/agency-press-release-ai-search)、記事に取り上げられたときの掲載実績のまとめ方は[掲載実績ページの記事](/guide/media-coverage-page-ai-search)にまとめました",
          ],
        },
        {
          heading: "会期の前・会期中・会期のあと：ページの切り替え",
          paragraphs: [
            "出展ページは一度作って終わりではなく、会期に合わせて書き換えます。一番多い失敗は、会期が終わったあとも「出展します」「ご予約ください」のまま残ることです。AIがそれを読むと、終わった展示会を「これから」として答えることがあります。",
          ],
          table: {
            head: ["時期", "ページでやること"],
            rows: [
              ["出展が決まったとき", "展示会の名前・会期・会場を書いて公開。ブース番号は「決まりしだい掲載」と書く"],
              ["ブース番号が決まったとき", "ブース番号とホールを追加。出展の一覧ページとプレスリリースも直す"],
              ["会期の1か月前ごろ", "展示内容、ブースセミナーの時刻、商談の予約フォームを追加"],
              ["会期中", "セミナーの時刻の変更、満席、配布物の終了などを、その日のうちに本文へ反映"],
              ["会期が終わった日〜1週間", "同じURLのまま「出展報告」に書き換える：来場へのお礼、展示した製品、発表の資料、問い合わせ先。予約フォームを閉じる"],
              ["次の出展が決まったとき", "出展報告から次回の出展ページへリンクする"],
              ["主催者の中止・自社の出展取りやめ", "ページの一番上に「中止になりました」「出展を取りやめました」と決まった日を書き、残す"],
            ],
          },
          after: [
            "出展報告は消さずに残します。過去の出展の記録は「この会社はこの分野の展示会に毎年出ている」という事実になり、AIが会社を説明するときの材料にもなります。タイトルも「出展のお知らせ」から「出展報告」に変え、見出しの時制を過去形に直してください。",
          ],
        },
        {
          heading: "構造化データ：主催者のふりをしない書き方",
          paragraphs: [
            "まず前提として、Google はAIによる概要などに出るために特別な構造化データは要らないとし、構造化データはページに見えている文章と一致させるよう求めています（[Google：AI 機能とウェブサイト](" + SRC.googleAiJa + ")）。構造化データは本文の事実を読み違えにくくする補いで、本文に書いていないことは入れません。",
            "schema.org には展示会を表す [ExhibitionEvent](" + SRC.exhibitionEvent + ") があり、定義には展示会（tradeshow）の例が挙げられています。一方、「出展者」を表す項目は Event にありません。展示会そのものを自社のイベントとして書き、organizer に自社を入れると、主催者でないのに主催者だと読める形になってしまいます。出展する会社に向くのは、次の形です。",
          ],
          list: [
            "自社が開くブースセミナーやデモを Event（例では EducationEvent）として書き、organizer は自社にする",
            "その Event の [superEvent](" + SRC.superEvent + ") に展示会（ExhibitionEvent）を入れ、展示会の organizer には本当の主催者の名前と公式URLを書く",
            "ブースセミナーがない場合は、構造化データを無理に足さず、本文の事実を整えることを優先する",
          ],
          code: JSONLD_JA,
          after: [
            "organizer の @id は、Nurevo を使っている場合は事業者のノード（トップページのURL＋#organization）にそろえます。Nurevo は Event や ExhibitionEvent を出さないので、二重になることはありません。日時には「+09:00」などのタイムゾーンを付け、セミナーが中止になったら eventStatus を EventCancelled にして本文と同じ日に直します。",
          ],
        },
        {
          heading: "WordPress での手順",
          paragraphs: [
            "WordPress では、出展ページを投稿の「exhibition」カテゴリー（名前は自由）で作り、会期の最終日をカスタムフィールドに入れておくと、一覧や llms.txt を自動で切り替えられます。",
          ],
          list: [
            "1. 「出展情報」などのカテゴリーを作り、展示会ごとに投稿を1つ作る（スラッグに年を入れる）",
            "2. 会期の最終日をカスタムフィールド show_end に入れる（例：2027-02-19）",
            "3. 本文の最初に概要の表（展示会の名前・会期・会場とブース・展示内容・セミナー・商談の予約・来場の方法）を置く",
            "4. よく聞かれる質問（駐車場、名刺交換だけでもよいか、資料の送付など）は、Nurevo の投稿ごとのパネルにそのページだけのQ&Aとして入れ、Nurevo FAQ ブロックで表示する（そのページだけに FAQPage が出ます）",
            "5. ブースセミナーがあるときは、上の JSON-LD をカスタムHTMLブロックかコードスニペットで追加する",
            "6. 会期が終わったら、タイトルと本文を出展報告に書き換え、予約フォームを外す",
          ],
          after: [
            "Nurevo の llms.txt は、公開中の固定ページと投稿を、更新の新しい順に30件まで「## Pages」に並べます。出展ページを書き換えると上に来るので、終わった展示会のページが「これから」に見えないよう、次のフィルターで出展予定と出展報告を分けた見出しを足せます。",
          ],
          code: PHP_JA,
        },
        {
          heading: "確かめ方：ページとAIの答え",
          paragraphs: [
            "見るのは、①ブース番号と会期が本文に文字で入っているか、②構造化データの主催者が本当の主催者か、③llms.txt で終わった展示会が「出展予定」に残っていないか、の3つです。出展ページを公開した日、ブース番号が決まった日、会期が終わった日に見ます。",
          ],
          code: CHECK_JA,
          after: [
            "AIでの見え方は、決まった質問（「◯◯社は2027年の△△展に出展する？」「△△展で検査装置を展示する会社は？」「◯◯社のブース番号は？」など3〜5問）を、会期の1か月前・1週間前・会期後に ChatGPT・Perplexity・Google で聞き、答えと出典のURLを表に記録します。AIの回答は日によって変わるので、1回の結果ではなく記録の並びで見ます。",
            "ChatGPT の検索から来た訪問には、OpenAI の説明では utm_source=chatgpt.com が付きます（[OpenAI：パブリッシャー向けFAQ](" + SRC.openaiFaq + ")）。商談の予約フォームやブースのアンケートに「何で知りましたか」の選択肢として「AI（ChatGPTなど）」を足すと、サイトを経由しない来場も拾えます。Nurevo の Pro プランでは、決めた質問への Perplexity での登場率を定期的に計測できます（ChatGPT は設定され次第）。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめました。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "展示会ごとに出展ページがあり、URLに年か回が入っている",
            "展示会の正式名称・会期（年・曜日・時間）・会場・ホール・ブース番号が、最初の画面に文字で書かれている",
            "展示する製品の名前と、製品ページへのリンクがある",
            "ブースセミナーの時刻と、商談の予約方法・締切が書かれている",
            "来場の登録方法は、主催者の公式ページへのリンクで案内している",
            "社名・製品名・ブース番号が、主催者の出展者一覧・プレスリリースと同じ表記",
            "構造化データで主催者を自社にしていない（自社のセミナーの superEvent に展示会を入れている）",
            "会期が終わったら、同じURLで出展報告に書き換え、予約フォームを閉じている",
            "llms.txt で、終わった展示会が「出展予定」に残っていない",
            "決まった質問でAIの答えと出典を、会期の前後に記録している",
          ],
        },
      ],
      faqs: [
        { q: "出展ページを作れば、ChatGPT や Perplexity に「△△展の出展企業」として出ますか？", a: "出ると約束はできません。AIは主催者の出展者一覧やニュース記事もあわせて答えを作ります。出展ページは、AIが自社について答えるときに正しい会期・ブース・展示内容を使えるようにするためのものと考えてください。" },
        { q: "主催者のサイトに出展者一覧があるのに、自社サイトにもページが要りますか？", a: "要ります。出展者一覧に載るのは社名と短い紹介が中心で、展示する製品、セミナーの時刻、商談の予約は自社サイトにしか書けません。出展者一覧の紹介文からは、入力できる範囲で自社の出展ページへリンクしてください。" },
        { q: "終わった展示会のページは消したほうがよいですか？", a: "消さずに、同じURLのまま出展報告に書き換えるのがおすすめです。消すと、AIや検索に残った古い告知から正しい情報へたどり着けなくなります。過去の出展の記録は、会社がどの分野で活動しているかを示す材料にもなります。" },
        { q: "展示会そのものを Event の構造化データで書いてもよいですか？", a: "展示会を開くのは主催者なので、自社のページで展示会を自社のイベントとして書き、organizer に自社を入れるのは避けます。自社のブースセミナーを Event にして、superEvent に展示会（ExhibitionEvent）と本当の主催者を書く形が、事実に合った書き方です。" },
        { q: "毎年同じ展示会に出ています。ページは1つで日付だけ書き換えてもよいですか？", a: "読まれた時期によって違う年の情報が答えに出る原因になります。年ごとにURLを分け、出展の一覧ページで「出展予定」と「過去の出展」を分けて並べるほうが、AIにも人にも分かりやすくなります。" },
        { q: "海外の展示会に出展する場合は、何を足せばよいですか？", a: "会期と時間に現地のタイムゾーンを書き、英語のページも用意すると、現地の来場者が使うAIにも読まれやすくなります。多言語のページの作り方は多言語サイトの記事にまとめています。" },
        { q: "SEO SIMPLE PACK や VK All in One Expansion Unit と一緒に使えますか？", a: "Nurevo 0.9.1 から、どちらとも構造化データが重ならない形で併用できます。出展ページのブースセミナーの JSON-LD は自分で足す部分なので、ページのソースで application/ld+json を見て、二重になっていないか確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "出展ページがAIに読める形か確かめる",
        body: "無料チェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの設定の状態が分かります。WordPressなら無料のプラグインで、会社の情報とFAQを構造化データにし、llms.txt を出せます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "AI Search for Trade Show Exhibitors: Show Pages & Booths | Nurevo",
      description: "Write a trade show page AI can answer from: show name, dates, hall, booth number, demos and meeting booking, then turn it into a show report. Schema and WordPress steps.",
      h1: "AI search for trade show exhibitors: show pages, booth numbers and post-show reports AI reads correctly",
      lead: "If you exhibit at a trade show, give each show its own page on your website and write the facts in plain text at the top: the show's full name, dates, venue and hall, booth number, what you are showing, booth talk times and how to book a meeting. Spell your company name, product names and booth number exactly as they appear in the organizer's exhibitor list and your press release, and when the show ends, rewrite the same URL as a show report instead of deleting it. AI answers change from day to day, so nothing guarantees you will be mentioned, but your own page can remove most of the reasons AI quotes last year's booth or confuses you with another exhibitor.",
      intro: [
        "Written December 5, 2026 (JST). schema.org types and properties were checked on December 5, 2026 in [schema-dts 2.1.0](" + SRC.schemaDts + "), which packages the schema.org type definitions. Statements about Google's AI features come from its official page as updated December 10, 2025.",
        "If you host the event yourself, see [the event and seminar page guide](/guide/event-seminar-page-ai-search). This guide is for the other side: a company exhibiting at someone else's show, what it should publish on its own site, and how that page should change before, during and after the show. For B2B service pages in general, see [the B2B and SaaS guide](/guide/b2b-saas-ai-search).",
      ],
      sections: [
        {
          heading: "The questions AI gets, and the facts your show page needs",
          paragraphs: [
            "Before and after a show, prospects and partners ask AI things like \"Is Example Inc. at the Manufacturing Expo this year?\" or \"What's their booth number?\" The organizer's exhibitor directory usually holds a company name and a short blurb. What you are demoing, when your booth talks run and whether visitors can book a meeting only exist on your own site. If you have not written them there, AI may answer from last year's announcement or an old partner blog post.",
          ],
          table: {
            head: ["Question", "Facts needed", "Where to write it"],
            rows: [
              ["\"Is Example Inc. exhibiting at X?\"", "The show's full name and edition (year), dates, confirmation that you are exhibiting", "Page heading and summary"],
              ["\"Where is their booth?\"", "Venue, hall, booth number, a rough pointer from the entrance", "Summary table"],
              ["\"What are they showing? Anything new?\"", "Product and service names, whether new or a preview, links to product pages", "\"What we're showing\""],
              ["\"When are the demos or talks?\"", "Dates, times and length of booth talks and demos, whether booking is needed", "\"Booth talks\""],
              ["\"Can I meet them at the show?\"", "How to book a meeting, who you will meet, booking deadline", "Summary and \"Book a meeting\""],
              ["\"How do I get in?\"", "How to register and attend (link to the organizer's official page)", "Summary (pointing to the organizer)"],
              ["\"What did they launch last time?\"", "Past show reports: products shown, slides, announcements", "Show list page and each show report"],
            ],
          },
          after: [
            "Registration rules and badge prices belong to the organizer, so link to the organizer's official page rather than copying the details. Copied conditions go stale on your page the moment the organizer changes them.",
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            "Before writing this, we read nine top-ranking articles in English and Japanese for queries such as \"trade show exhibitor AI search\", \"trade show landing page\" and their Japanese equivalents (one more would not load). Most English articles were about booth traffic and lead capture; only two or three touched AI search. The common gaps were:",
          ],
          list: [
            "What the exhibitor should publish on its own site gets a few lines at most; most AI-search advice is written for organizers",
            "No structured data example, or one where a company that is not the organizer describes the whole show as its own event, with nothing about how to name the real organizer",
            "Almost nothing on what to do with the page after the show: delete it, keep it or rewrite it",
            "No mention of names drifting between the organizer's directory, press releases and your site",
            "No WordPress steps, and nothing on separating upcoming shows from past ones in llms.txt",
            "Measurement limited to \"ask the AI\", and several articles ranking today were written around 2015",
          ],
        },
        {
          heading: "Where the show page lives, and its URL",
          paragraphs: [
            "Don't settle for a homepage banner or a one-line news item. Give each show its own page with the year or edition in the URL. If you exhibit at the same show every year, create a new page each year instead of overwriting last year's. Last year's page stays as a show report, and separate URLs make it much harder for AI and people to mix up this year and last year.",
          ],
          list: [
            "Example: /trade-shows/2027-factory-expo/ (this year), /trade-shows/2026-factory-expo/ (last year's report)",
            "Add a list page (/trade-shows/) with \"Upcoming\" and \"Past shows\" kept apart",
            "Link the show page to the product pages and your About page, and link back from each product page (\"See it at Factory Expo, Booth B1214\")",
            "Keep the homepage banner as a link only; the facts (dates, booth number) belong in the show page text",
          ],
        },
        {
          heading: "Facts for the first screen of the show page",
          paragraphs: [
            "AI search builds answers from page text. A booth number that only appears in a flyer image or a PDF floor plan will not be read. Put these items directly under the heading, as text, in a table or short list.",
          ],
          table: {
            head: ["Item", "Example", "Common mistake"],
            rows: [
              ["Show name", "Example Manufacturing Expo 2027 (organized by Example Expo LLC)", "Only an abbreviation, so it is unclear which show"],
              ["Dates and hours", "Wednesday Feb 17 to Friday Feb 19, 2027, 10am to 5pm (closes 4pm on the last day)", "No year; the shorter last day is missing"],
              ["Venue and booth", "Example Convention Center, Hall B, Booth B1214", "Booth number only inside a floor plan image"],
              ["What you're showing", "Inspection system X2 (new), inspection software Y (preview)", "\"Our latest solutions\" with no product names"],
              ["Booth talks", "Daily at 1pm and 3pm, 20 minutes, no booking needed", "Times changed during the show but the page was not updated"],
              ["Meetings", "Booking form (closes Feb 16, 5pm), with Jane Smith, Sales", "Booking form still open after the show"],
              ["Getting in", "Registration is required (link to the organizer's official page)", "Pass rules copied in and never updated"],
              ["Shared booth", "Exhibiting together with Partner Co. (same booth)", "Partner not named, so whose booth it is is unclear"],
            ],
          },
          after: [
            "Publish the booth number once the organizer's floor plan confirms it. Until then, write \"Booth number to be announced\" and update the page the day it is confirmed.",
          ],
        },
        {
          heading: "Keep your facts in line with the organizer and your press release",
          paragraphs: [
            "AI reads the organizer's exhibitor directory, press releases picked up by news sites and your own site together. If your company name, product names or booth number differ between them, your details can get mixed up with another exhibitor's, or an outdated booth number can show up in answers. Make \"align the names\" a task in your show prep.",
          ],
          list: [
            "Company name: register the same legal name with the organizer as on your About page",
            "Product names: use the same names in the directory blurb, press release and show page, not just abbreviations",
            "Booth number: if it changes, update the show page, the press release distribution and pinned social posts on the same day",
            "Links: where the organizer's form allows a URL, point it at your show page rather than your homepage",
            "For press releases see [the press release guide](/guide/agency-press-release-ai-search); for listing coverage you receive, see [the media coverage page guide](/guide/media-coverage-page-ai-search)",
          ],
        },
        {
          heading: "Before, during and after the show: how the page changes",
          paragraphs: [
            "A show page is not publish-and-forget. The most common mistake is leaving \"We're exhibiting!\" and \"Book a meeting\" up after the show has ended. When AI reads that, it may present a finished show as upcoming.",
          ],
          table: {
            head: ["When", "What to do on the page"],
            rows: [
              ["You sign up to exhibit", "Publish the show name, dates and venue; write \"Booth number to be announced\""],
              ["Booth number confirmed", "Add the booth number and hall; update the show list page and press release"],
              ["About a month before", "Add what you are showing, booth talk times and the meeting booking form"],
              ["During the show", "Reflect changed talk times, full sessions or giveaways running out the same day"],
              ["Show end to one week after", "Rewrite the same URL as a show report: thanks, products shown, slides, contact. Close the booking form"],
              ["Next show confirmed", "Link from the report to the new show page"],
              ["Show cancelled or you withdraw", "State \"Cancelled\" or \"We are no longer exhibiting\" with the date at the top, and keep the page"],
            ],
          },
          after: [
            "Keep show reports rather than deleting them. A record of past shows is itself a fact (\"this company exhibits in this field every year\") that AI can use when describing you. Change the title from \"We're exhibiting\" to a show report and switch the headings to past tense.",
          ],
        },
        {
          heading: "Structured data that doesn't claim to be the organizer",
          paragraphs: [
            "First, Google says no special structured data is needed to appear in its AI features, and asks that structured data match the visible text ([Google: AI features and your website](" + SRC.googleAiEn + ")). Treat structured data as a way to make the facts in your text harder to misread, and never put anything in it that the page does not say.",
            "schema.org has [ExhibitionEvent](" + SRC.exhibitionEvent + "), whose definition lists trade shows as an example. Event has no \"exhibitor\" property, though. If you describe the whole show as your own event with your company as organizer, the markup says you run a show you only exhibit at. The shape that fits an exhibitor is:",
          ],
          list: [
            "Mark up your own booth talk or demo as an Event (EducationEvent in the example), with your company as organizer",
            "Put the show in that event's [superEvent](" + SRC.superEvent + ") as an ExhibitionEvent, naming the real organizer and its official URL",
            "If you hold no booth talks, don't add markup for the sake of it; get the page text right first",
          ],
          code: JSONLD_EN,
          after: [
            "If you use Nurevo, point organizer's @id at its business node (your homepage URL plus #organization). Nurevo does not publish Event or ExhibitionEvent, so nothing is duplicated. Give dates a time zone offset (such as -06:00), and if a talk is cancelled, set eventStatus to EventCancelled on the same day you change the text.",
          ],
        },
        {
          heading: "WordPress steps",
          paragraphs: [
            "On WordPress, create show pages as posts in an \"exhibition\" category (any name works) and store the last show day in a custom field. Lists and llms.txt can then switch over automatically.",
          ],
          list: [
            "1. Create a category such as \"Trade shows\" and one post per show, with the year in the slug",
            "2. Put the last show day in a custom field named show_end (e.g. 2027-02-19)",
            "3. Open the post with a summary table: show name, dates, venue and booth, what you're showing, talks, meeting booking, how to attend",
            "4. Put common questions (parking, whether visitors can just swap business cards, getting materials sent) into Nurevo's per-post panel as page-only Q&A and show them with the Nurevo FAQ block; FAQPage is then published on that page only",
            "5. If you run booth talks, add the JSON-LD above with a Custom HTML block or a code snippet",
            "6. After the show, rewrite the title and text as a show report and remove the booking form",
          ],
          after: [
            "Nurevo's llms.txt lists up to 30 published pages and posts under \"## Pages\", most recently modified first. Rewriting a show page moves it up that list, so to keep finished shows from looking current, this filter adds separate headings for upcoming shows and show reports.",
          ],
          code: PHP_EN,
        },
        {
          heading: "How to check the page and the AI answers",
          paragraphs: [
            "Check three things: (1) the booth number and dates are in the page text, (2) the organizer in your structured data is the real organizer, and (3) a finished show is not listed as upcoming in llms.txt. Check on the day you publish, the day the booth number is confirmed and the day the show ends.",
          ],
          code: CHECK_EN,
          after: [
            "For AI answers, pick three to five fixed questions (\"Is Example Inc. exhibiting at Manufacturing Expo 2027?\", \"Which companies are showing inspection systems at Manufacturing Expo?\", \"What is Example Inc.'s booth number?\"). Ask ChatGPT, Perplexity and Google a month before, a week before and after the show, and log the answers and cited URLs. AI answers change from day to day, so read the trend across your log, not a single result.",
            "Visits from ChatGPT search carry utm_source=chatgpt.com, according to OpenAI ([OpenAI: publishers and developers FAQ](" + SRC.openaiFaq + ")). Adding \"AI (ChatGPT etc.)\" as an option to \"How did you hear about us?\" on your booking form and booth survey also catches visitors who never came through your site. Nurevo's Pro plan measures how often you appear in Perplexity for the questions you choose (ChatGPT once configured). For the full approach, see [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Each show has its own page with the year or edition in the URL",
            "The show's full name, dates (year, weekday, hours), venue, hall and booth number are text on the first screen",
            "Products on display are named and linked to their product pages",
            "Booth talk times and how to book a meeting, with a deadline, are stated",
            "Attendance and registration link to the organizer's official page",
            "Company name, product names and booth number match the organizer's directory and your press release",
            "Structured data does not name you as the show's organizer (your talk's superEvent is the show)",
            "After the show, the same URL becomes a show report and the booking form is closed",
            "No finished show is listed as upcoming in llms.txt",
            "Fixed questions, AI answers and cited URLs are logged before and after the show",
          ],
        },
      ],
      faqs: [
        { q: "If we publish a show page, will ChatGPT or Perplexity list us as an exhibitor?", a: "No one can promise that. AI also draws on the organizer's directory and news coverage. Think of the show page as making sure that when AI does talk about you, it uses the right dates, booth and products." },
        { q: "The organizer already lists exhibitors. Do we still need our own page?", a: "Yes. The directory mostly holds your name and a short blurb. What you are demoing, when your talks run and how to book a meeting can only live on your site. Where the directory allows a URL, link it to your show page." },
        { q: "Should we delete the page after the show?", a: "Rewrite it at the same URL as a show report instead. Deleting it leaves old announcements in AI and search with nowhere correct to land, and the record of past shows also shows which field you are active in." },
        { q: "Can we mark up the whole trade show as an Event?", a: "The show belongs to its organizer, so avoid describing it as your own event with yourself as organizer. Mark up your booth talk as an Event and put the show (ExhibitionEvent) and its real organizer in superEvent. That matches the facts." },
        { q: "We exhibit at the same show every year. Can we keep one page and change the dates?", a: "That is how different years' details end up in answers depending on when the page was read. Use a URL per year, and keep upcoming and past shows apart on a list page. It is clearer for both AI and people." },
        { q: "What should we add for a show abroad?", a: "Give dates and hours in the local time zone and publish the page in the local language too, so the AI visitors there use can read it. Our multilingual site guide covers how to set that up." },
        { q: "Does Nurevo clash with the SEO plugin we already use?", a: "Nurevo works alongside Yoast SEO, Rank Math and AIOSEO, and since 0.9.1 also SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicating structured data. The booth talk JSON-LD is something you add yourself, so check application/ld+json in the page source to make sure it appears once." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI can read your show pages",
        body: "The free check needs no sign-up. Enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free plugin turns your company details and FAQ into structured data and publishes llms.txt.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
