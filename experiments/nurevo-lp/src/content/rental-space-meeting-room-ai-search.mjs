// Content page: AI search (AEO) for rental spaces and meeting rooms for hire
// (貸し会議室・レンタルスペース). Industry page. Angle: AI answers "a room for 20
// near X station, under N yen, with a monitor, cancellable" by filtering on
// facts, so the site has to state capacity per layout, the total price per
// time unit, what is included, cancellation terms, house rules (food, noise,
// overnight use) and how entry works — and keep them the same as on the
// booking portals. Separate from booking-page-ai-search (予約ページ一般),
// pricing-page-ai-search (BtoB の料金ページ), business-hours-holidays-ai-search,
// access-directions-parking-ai-search and wedding-venue-ai-search.
//
// Written 2026-11-29 14時 (JST). Nurevo AEO facts come from the plugin source
// and readme (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2):
// setup wizard "Other" card sets no type, so the plugin publishes LocalBusiness
// (includes/setup-wizard.php l.356, nurevo-webmcp.php
// webmcp_canary_business_schema_type); free-text 業種（schema.org型）; services
// up to 20 as Service + Offer + ReserveAction and llms.txt lines; per-page
// settings (readme l.137); filter webmcp_canary_schema_graph with
// $bundle['core'], $bundle['extra'] and read-only $bundle['org_id'], not
// called on a page excluded from structured data (docs/developers.md); FAQ
// block / [nurevo_faq]; monthly free check (three questions to Perplexity,
// never the business name); Pro measurement (beta) on Perplexity. 0.9.1+
// coexists with SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0,
// Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-11-29):
// - schema.org V30.1 (2026-09-16): maximumAttendeeCapacity "The total number
//   of individuals that may attend an event or venue." on Event and Place;
//   maximumPhysicalAttendeeCapacity is on Event only. Place has amenityFeature
//   (LocationFeatureSpecification), openingHoursSpecification, publicAccess,
//   smokingAllowed. schema-dts 2.1.0: MeetingRoom extends Accommodation (via
//   Room) — "A meeting room, conference room, or conference hall is a room
//   provided for singular events such as business conferences and meetings";
//   Accommodation has occupancy, floorSize; EventVenue exists ("An event
//   venue.").
// - 厚生労働省 生食発0131第2号 (平成30年1月31日, 施行 6月15日): 旅館業 =
//   「宿泊料を受けて、人を宿泊させる営業」; 宿泊 = 「宿泊時間の長短にかかわらず
//   寝具を使用して前各項の施設を利用すること」.
// - 厚生労働省 資料「平成29年度改正旅館業法の施行状況②」(調査 2021-03-01〜12,
//   10自治体): 「レンタルスペース（一軒家のレンタル）」 listed among new forms
//   hard to tell apart from 旅館業; judged as a whole, regardless of hours.
// - 消費者契約法 9条1項1号 (平均的な損害の額を超える部分は無効), 9条2項 (算定の
//   根拠の説明の努力義務, 2023-06 施行) — BUSINESS LAWYERS (2024-10-23 更新).
//   消費者庁「消費者契約に関する検討会」 委員の意見書（キャンセル料条項）exists.
// - 財務省 総額表示 guideline PDF (also used in restaurant/pet articles).
// - Cvent blog (2026-05-07): 2026 Cvent Global Planner Sourcing Report — 84% of
//   planners expect a moderate-to-major impact of AI, 36% use AI for RFPs
//   (sample size not given in the text).
// - Google: no special schema.org markup needed for AI features.
// Top articles read 2026-11-29: uravation レンタルスペース (2026-09-28)・
// コワーキング (2026-09-28)・会議HACK! 集客 (2024-11-05, upd 2025-02-03)・
// 会議HACK! 会議室.COM 一覧 (2022-08-03)・ゴールドオンライン (2022-12-20)・
// Web幹事 予約数 (upd 2026-05-28)・スペースマーケットマガジン (2026-01-09)・
// キャククル (upd 2026-11-13); VenueScanner (2026-10-15), Rookoo (2026-08-10),
// OfficeRnD (2025-05-30, upd 07-10), Cvent (2026-05-07), Hospitality Net
// Falter (2026-06-02) / Pope (2026-09-09), MeetingPackage (no date, likely
// 2023), Tagvenue (2026-09-18).
// Not verified, so not stated: Google Business Profile category names for
// rental spaces; how portals feed AI; share of renters using AI; typical
// hourly prices; whether Google uses MeetingRoom for anything; fire-law
// capacity rules for small rooms (told to check with the building / fire
// department).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  maxCap: "https://schema.org/maximumAttendeeCapacity",
  maxPhys: "https://schema.org/maximumPhysicalAttendeeCapacity",
  meetingRoom: "https://schema.org/MeetingRoom",
  place: "https://schema.org/Place",
  mhlwDef: "https://www.mhlw.go.jp/content/11130500/001402018.pdf",
  mhlwSurvey: "https://www.mhlw.go.jp/content/11130500/000824221.pdf",
  bizLawyers: "https://www.businesslawyers.jp/practices/263",
  caaCancel: "https://www.caa.go.jp/policies/policy/consumer_system/meeting_materials/assets/consumer_system_cms205_260710_04.pdf",
  mofSougaku: "https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  cvent: "https://www.cvent.com/en/blog/hospitality/why-your-hotel-invisible-chatgpt-and-gemini",
  uravation: "https://uravation.com/llmo/rental-space-kaigishitsu-llmo-taisaku/",
  tagvenue: "https://www.tagvenue.com/blog/top-marketing-ideas-for-your-meeting-room",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例スペース 新宿",
      "description": "新宿駅南口から徒歩5分の貸し会議室です。会議室Aはスクール形式24名・シアター形式40名、会議室Bはロの字形式12名。1時間単位、税込の料金です。宿泊はできません。",
      "address": { "@type": "PostalAddress", "streetAddress": "東京都新宿区◯◯1-2-3 ◯◯ビル5階" },
      "telephone": "+81-3-0000-0000",
      "url": "https://example.jp/",
      "openingHours": "Mo-Su 08:00-22:00"
    },
    {
      "@type": "MeetingRoom",
      "@id": "https://example.jp/room-a/#room",
      "name": "会議室A",
      "description": "40㎡。スクール形式24名、シアター形式40名、島型4卓20名。65インチモニター（HDMI）、Wi-Fi、ホワイトボード。飲食可（アルコール不可）。",
      "maximumAttendeeCapacity": 40,
      "floorSize": { "@type": "QuantitativeValue", "value": 40, "unitCode": "MTK" },
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Wi-Fi", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "65インチモニター（HDMI）", "value": true }
      ],
      "smokingAllowed": false,
      "containedInPlace": { "@id": "https://example.jp/#organization" },
      "url": "https://example.jp/room-a/"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Rooms Central",
      "description": "Meeting rooms for hire, 5 minutes' walk from Central Station. Room A seats 24 classroom-style or 40 theatre-style; Room B seats 12 boardroom-style. Hourly prices include tax. No overnight use.",
      "address": { "@type": "PostalAddress", "streetAddress": "5th floor, 1-2-3 Example St, Example City" },
      "telephone": "+81-3-0000-0000",
      "url": "https://example.com/",
      "openingHours": "Mo-Su 08:00-22:00"
    },
    {
      "@type": "MeetingRoom",
      "@id": "https://example.com/room-a/#room",
      "name": "Room A",
      "description": "40 m². Classroom 24, theatre 40, cabaret (4 tables) 20. 65-inch screen (HDMI), Wi-Fi, whiteboard. Food allowed, no alcohol.",
      "maximumAttendeeCapacity": 40,
      "floorSize": { "@type": "QuantitativeValue", "value": 40, "unitCode": "MTK" },
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Wi-Fi", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "65-inch screen (HDMI)", "value": true }
      ],
      "smokingAllowed": false,
      "containedInPlace": { "@id": "https://example.com/#organization" },
      "url": "https://example.com/room-a/"
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_page('room-a')) {
        return $bundle; // 会議室Aのページだけに出す
    }
    $bundle['extra'][] = array(
        '@type' => 'MeetingRoom',
        '@id' => home_url('/room-a/#room'),
        'name' => '会議室A',
        'description' => '40㎡。スクール形式24名、シアター形式40名、島型4卓20名。',
        'maximumAttendeeCapacity' => 40,
        'smokingAllowed' => false,
        'containedInPlace' => array('@id' => $bundle['org_id']),
        'url' => home_url('/room-a/'),
    );
    return $bundle;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter('webmcp_canary_schema_graph', function (array $bundle) {
    if (!is_page('room-a')) {
        return $bundle; // only on the Room A page
    }
    $bundle['extra'][] = array(
        '@type' => 'MeetingRoom',
        '@id' => home_url('/room-a/#room'),
        'name' => 'Room A',
        'description' => '40 m². Classroom 24, theatre 40, cabaret (4 tables) 20.',
        'maximumAttendeeCapacity' => 40,
        'smokingAllowed' => false,
        'containedInPlace' => array('@id' => $bundle['org_id']),
        'url' => home_url('/room-a/'),
    );
    return $bundle;
});`;

export default {
  slug: "rental-space-meeting-room-ai-search",
  targetQueries: [
    "meeting room hire AI search optimization",
    "venue ChatGPT visibility capacity layout",
    "MeetingRoom schema maximumAttendeeCapacity",
    "貸し会議室 AI検索対策",
    "レンタルスペース LLMO ChatGPT 集客",
    "レンタルスペース 構造化データ 定員",
  ],
  related: ["booking-page-ai-search", "pricing-page-ai-search", "access-directions-parking-ai-search", "business-hours-holidays-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "貸し会議室・レンタルスペースのAI検索対策：定員・料金・キャンセル | Nurevo",
      description: "貸し会議室・レンタルスペースのAI検索対策は、レイアウト別の定員、時間あたりの税込総額、含まれる設備、キャンセル料、利用のルールを部屋ごとに文字と構造化データで出すこと。WordPressの手順つき。",
      h1: "貸し会議室・レンタルスペースのAI検索対策：定員・料金・キャンセル・利用ルールをAIに正しく読ませる手順",
      lead: "貸し会議室・レンタルスペースのAI検索対策（AEO）の中心は、「◯◯駅の近くで20人入る会議室、モニターあり、2時間1万円以内」のような条件つきの質問に、AIが自社サイトの事実で答えられるようにすることです。そのために、部屋ごとにレイアウト別の定員、時間あたりの税込の総額と最低利用時間、含まれる設備、キャンセル料の日数と割合、飲食・音・宿泊などのルール、入室の方法を、本文の文字で書き、同じ事実を構造化データとllms.txtでも公開します。予約サイト（ポータル）と内容をそろえることも欠かせません。",
      intro: [
        "作成日：2026年11月29日（JST）。法律・行政の情報は、本文にリンクした厚生労働省・財務省の資料と、弁護士による解説で確認したものです。この記事は法的な助言ではありません。個別の扱いは、管轄の保健所・弁護士などに確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがスペースの事実を正しく読める状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。予約ページ全般の書き方は[予約ページのAI検索対策](/guide/booking-page-ai-search/)、行き方と駐車場は[アクセス・駐車場のAI検索対策](/guide/access-directions-parking-ai-search/)で扱っています。",
      ],
      sections: [
        {
          heading: "貸し会議室・レンタルスペースについて、AIはどんな質問をされているか",
          paragraphs: [
            "会議室やスペースを探す人の質問は、人数・場所・日時・予算・設備・用途の「条件」の組み合わせです。AIはこの条件で候補を絞り込むので、条件にあたる事実がサイトに書かれていないスペースは、候補に入らないか、ポータルサイトの古い情報で答えられます。",
          ],
          table: {
            head: ["よくある質問の型", "質問の例", "AIが答えに必要な、スペース側の事実"],
            rows: [
              ["人数と形", "「30人でセミナーができる会議室は？」", "レイアウト別の定員（スクール・シアター・ロの字・島型など）、広さ（㎡）"],
              ["料金", "「3時間でいくら？土日は高い？」", "時間あたりの税込の料金、最低利用時間、曜日・時間帯の違い、清掃費などの追加料金"],
              ["設備", "「プロジェクターとWi-Fiはある？HDMIで映せる？」", "設備の一覧（端子の種類、Wi-Fiの有無）、無料か有料か、持ち込みの可否"],
              ["用途とルール", "「飲食できる？パーティーに使える？音は出せる？」", "使える用途・使えない用途、飲食・アルコール・音・撮影のルール、宿泊の可否"],
              ["予約と変更", "「当日予約できる？キャンセル料はいつから？」", "予約の方法と締め切り、キャンセル料の日数と割合、変更の扱い"],
              ["当日の流れ", "「無人？鍵はどう受け取る？」", "入室の方法（暗証番号・スマートロック・受付）、開始前に入れるか、ゴミと片付け"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            `法人のイベントの担当者もAIを使い始めています。イベント管理サービスのCventは、同社の「2026 Cvent Global Planner Sourcing Report」で、プランナーの84%がAIの影響を「中程度から大きい」と見込み、36%がRFP（会場への提案依頼）にAIを使っていると紹介しています（調査の人数は記事に記載がありません）。[Cvent：From SEO to GEO（2026年5月7日）](${SRC.cvent})`,
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年11月29日に、日本語と英語で「レンタルスペース 集客」「貸し会議室 AI検索」「venue ChatGPT」「meeting room marketing」などの上位記事を16本読みました。日本語の集客記事（会議室ポータル、ゴールドオンライン、キャククルなど）の多くは、写真・アクセス・SNS・ポータルへの掲載の話が中心で、AI検索は扱っていませんでした。AI検索を扱った日本語の記事（[Uravation：レンタルスペースのLLMO対策](${SRC.uravation})、2026年9月28日）は、用途別のページ、総額の書き方、構造化データの型をよく整理していますが、構造化データは項目の一覧だけでコードがなく、WordPressでの手順、宿泊やキャンセル料の決まり、AIの答えの確かめ方は書かれていません。`,
            `英語の記事は、ホテルの宴会場向けのものが多く、会場の検索サービスやソフトウェアの紹介が中心でした。レイアウト別の定員を出すべきだという点は複数の記事（[Tagvenue](${SRC.tagvenue})など）が書いていますが、構造化データのコード、WordPressの手順、キャンセルの条件の書き方、確かめ方まで書いた記事はありませんでした。この記事は、部屋ごとの事実の表、法律の決まり、JSON-LDとPHPのコード、WordPressの手順、確かめ方でそれらを埋めます。`,
          ],
        },
        {
          heading: "部屋ごとに書く事実：定員はレイアウト別に、料金は税込の総額で",
          paragraphs: [
            "AIは「最大40名」という一つの数字だけを見ると、「40人の会議ができる」と答えることがあります。机を並べるスクール形式では24名しか入らない部屋なら、その答えは間違いです。部屋ごとのページに、次の項目を表で書きます。",
          ],
          table: {
            head: ["項目", "書き方の例", "注意"],
            rows: [
              ["定員（レイアウト別）", "スクール形式24名／シアター形式40名／ロの字16名／島型4卓20名", "「最大◯名」だけにしない。立食がある場合は別に書く"],
              ["広さと形", "40㎡、天井高2.6m、柱なし", "撮影や展示で使われるスペースは天井高と搬入口も"],
              ["料金", "平日 1時間3,300円（税込）／土日祝 1時間4,400円（税込）、最低2時間", "曜日・時間帯で違う場合は全部書く。「〜」だけにしない"],
              ["追加料金", "清掃費1,100円（税込・1回）、プロジェクター550円（税込・1回）", "必ずかかるものと、選べば加わるものを分ける"],
              ["含まれる設備", "65インチモニター（HDMI・USB-C）、Wi-Fi、ホワイトボード、延長コード", "端子の種類まで書く。有料のものは料金を添える"],
              ["利用のルール", "飲食可・アルコール不可、音楽は小音量まで、宿泊不可、喫煙不可", "できないことも書く。AIは書いていないことを「できる」と推測しがち"],
              ["入室と退室", "開始時刻の5分前から入室可、暗証番号は前日にメールで送付、原状回復まで利用時間に含む", "無人運営なら、困ったときの連絡先と対応時間も"],
            ],
            caption: "値は書き方の例です。実際の数字を入れてください。",
          },
          after: [
            `消費者に価格を示すときは、消費税を含めた総額で表示します（総額表示）。[財務省：総額表示の義務付け（ガイドライン）](${SRC.mofSougaku}) 時間貸しの料金も対象で、AIは「1時間◯円」を税込のつもりで答えます。税抜の料金を大きく、税込を小さく書くと、AIが税抜の数字を拾うことがあります。`,
            "用途ごと（セミナー・撮影・パーティーなど）にページを作るかは、用途によってルールや料金が変わるかで決めます。変わらないなら部屋のページ1つにまとめ、用途の一覧を書く方が、同じ部屋の情報がページごとにずれる心配がありません。",
          ],
        },
        {
          heading: "法律で決まっていること：宿泊とキャンセル料",
          paragraphs: [
            "スペースの使い方のうち、AIが誤って答えると問題になりやすいのが「泊まれるか」と「キャンセル料」です。",
          ],
          table: {
            head: ["決まり", "内容（出典の要点）", "サイトに書くこと"],
            rows: [
              ["宿泊（旅館業法）", "旅館業は「宿泊料を受けて、人を宿泊させる営業」。宿泊は「宿泊時間の長短にかかわらず寝具を使用して」施設を使うこと（厚生労働省の通知）。厚生労働省の資料では、自治体の回答に「レンタルスペース（一軒家のレンタル）」が旅館業との区別が難しい形として挙がっている", "旅館業の許可がないなら「宿泊・仮眠のための利用はできません」と書く。「お泊まり会」「オールナイト」などの言葉を使うときは、事前に保健所に確認する"],
              ["キャンセル料（消費者契約法）", "消費者との契約で、解約に伴う損害賠償の予定や違約金の条項のうち、同じ種類の契約で事業者に生じる「平均的な損害」を超える部分は無効（9条1項1号）。消費者から求められたら、算定の根拠の概要を説明するよう努める（9条2項、2023年6月から）", "キャンセル料の日数と割合を表にする。「当日100%」などの数字は、自社の損害の考え方と合っているかを確かめてから書く"],
            ],
            caption: "出典：厚生労働省「旅館業における衛生等管理要領の改正について」（平成30年1月31日）、厚生労働省「平成29年度改正旅館業法の施行状況②」、BUSINESS LAWYERS「違約金条項は無効？消費者契約法9条の概要と要件を解説」（2024年10月23日更新）。",
          },
          after: [
            `出典：[厚生労働省：旅館業における衛生等管理要領の改正について](${SRC.mhlwDef})・[厚生労働省：平成29年度改正旅館業法の施行状況②](${SRC.mhlwSurvey})・[BUSINESS LAWYERS：消費者契約法9条の解説](${SRC.bizLawyers})`,
            `消費者契約法は消費者と事業者の契約が対象です。法人の会議の予約と、個人のパーティーの予約が混ざるスペースでは、どちらにも通じる条件にしておくとAIの答えも一つにそろいます。キャンセル料の条項の考え方は、消費者庁の「消費者契約に関する検討会」でも議論されています（[委員の意見書](${SRC.caaCancel})）。条件を決めるときは弁護士などに相談してください。`,
          ],
        },
        {
          heading: "キャンセル・変更の条件は、AIが一文で答えられる形で",
          paragraphs: [
            "AIは「キャンセル料はいつから？」に一文で答えようとします。条件が利用規約の長い文章の中にしかないと、AIはポータルサイトの別の条件や、一般的な目安で答えることがあります。部屋のページと料金のページに、次のような表を置きます。",
            "例：「ご利用日の7日前まで：無料／6〜2日前：利用料金の50%／前日・当日：利用料金の100%。日時の変更は、ご利用日の3日前まで1回無料。」 オプションの料金や清掃費にもキャンセル料がかかるかも書きます。予約サイトごとにキャンセルの条件が違う場合は、「予約した窓口の条件が適用されます」と書き、自社サイトから予約したときの条件を示します。",
          ],
        },
        {
          heading: "構造化データ：運営者はLocalBusiness、部屋はMeetingRoom",
          paragraphs: [
            `schema.orgには、貸し会議室の運営者を表す専用の型はありません。運営者（スペース全体）はLocalBusiness、部屋は[MeetingRoom](${SRC.meetingRoom})（会議室・会議ホール。Accommodationの下位の型）で表すのが近い形です。定員は[maximumAttendeeCapacity](${SRC.maxCap})（「イベントや会場に参加できる人数の合計」、PlaceとEventに使える）で出せます。似た名前の[maximumPhysicalAttendeeCapacity](${SRC.maxPhys})はEvent専用なので、部屋には使いません。`,
            "maximumAttendeeCapacityには一つの数字しか入らないので、最大の人数（例ではシアター形式の40名）を入れ、レイアウト別の定員は説明（description）と本文に書きます。値は例です。",
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データには、本文に見えている事実だけを入れます。料金は、日によって変わるため構造化データに無理に入れず、本文の表で示し、予約はServiceと予約URLで示すのが安全です。Googleは、AI OverviewsやAI Modeのための特別なschema.orgのマークアップは必要ないとしています。[Google：AI features and your website](" + SRC.googleAi + ")",
          ],
        },
        {
          heading: "WordPressの貸し会議室・レンタルスペースのサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を空欄のままにすると、住所・電話番号・営業時間を入れた時点でLocalBusinessとして公開されます。住所（ビル名と階）、電話番号、利用できる時間を入れます。",
            "店の説明に、最寄り駅からの徒歩分数、部屋の数、部屋ごとのレイアウト別の定員、「料金は税込」「宿泊不可」を入れます。",
            "サービスに部屋ごと・プランごとの予約を登録します（例：「会議室A 平日1時間」料金3300、通貨JPY、予約URL）。説明には最低利用時間と含まれる設備を書きます。サービスは最大20件で、llms.txtにも1行ずつ載ります。",
            "よくある質問（キャンセル料、当日予約、飲食・アルコール、音、宿泊、入室の方法、駐車場、領収書）を入力し、料金・ご利用の流れのページにNurevo FAQブロック（または[nurevo_faq]ショートコード）を置きます。",
            "部屋のMeetingRoomを出したい場合は、下のコードで、Nurevo AEOが出す構造化データに部屋のノードを足します。$bundle['org_id'] で運営者のノードにつながり、別のLocalBusinessを作らずに済みます。構造化データを出さない設定にしたページでは呼ばれません。",
            "/llms.txt を開き、部屋のページ・料金・利用規約（キャンセル）・アクセス・予約のページが載っていることを確かめます。閉めた部屋や終わったキャンペーンのページは、ページごとの設定で「llms.txtから外す」を選ぶか非公開にします。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金ページの作り方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、営業時間と休業日は[営業時間・休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "予約サイト（ポータル）・Googleビジネスプロフィールとそろえる",
          paragraphs: [
            "貸し会議室やレンタルスペースは、インスタベース・スペースマーケット・会議室.COMなどの予約サイトに載せていることが多く、AIもそれらのページを読みます。自社サイトとポータルで定員・料金・キャンセル料・設備が違うと、AIはどちらか一方で答えるため、問い合わせた人とのあいだで食い違いが起きます。",
            "料金や設備を変えた日、部屋を増やした・閉めた日には、自社サイト・各ポータル・Googleビジネスプロフィールを同じ日に直します。ポータルの掲載ページの一覧（URL）を自社で持っておくと、直し漏れを防げます。掲載先の直し方は[ポータル・地図アプリの自社情報の直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "部屋ごとのページに、レイアウト別の定員と広さ（㎡）がある。「最大◯名」だけになっていない。",
            "料金が税込の総額で、曜日・時間帯の違い、最低利用時間、必ずかかる追加料金が書かれている。",
            "設備が端子の種類まで書かれ、有料のものに料金がある。",
            "飲食・アルコール・音・撮影・喫煙のルールと、宿泊の可否が書かれている。",
            "キャンセル料の日数と割合、変更の扱いが表になっている。",
            "入室の方法、開始前に入れる時間、片付けと退室の時間、困ったときの連絡先が書かれている。",
            "構造化データで運営者がLocalBusiness、部屋がMeetingRoomになっており、定員は本文と同じ。",
            "部屋ごと・プランごとの予約がServiceと予約URLで出ている。",
            "閉めた部屋や古いキャンペーンのページが、非公開かllms.txtから外されている。",
            "自社サイト・ポータル・Googleビジネスプロフィールで、定員・料金・キャンセル料・設備がそろっている。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、借りる人が聞きそうな質問をAIに投げます。「◯◯駅 会議室 20人 モニター」「◯◯区 レンタルスペース パーティー 飲食可」のような条件つきの質問で名前が出るかに加えて、スペースの名前を入れて「会議室Aは何人入る？」「キャンセル料はいつから？」「泊まれる？」と聞き、答えがサイトと合っているかを記録します。定員や料金が違う場合は、ポータルや古いページのどこかに古い数字が残っていないかを探します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（スペースの名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "貸し会議室・レンタルスペースのAI検索対策は、何から始めればいいですか？", a: "部屋ごとのページに、レイアウト別の定員、税込の料金と最低利用時間、設備、利用のルール、キャンセル料の表を文字で書くことからです。そのうえで、同じ事実を構造化データ（運営者はLocalBusiness、部屋はMeetingRoom）とllms.txtで公開し、ポータルサイトの掲載とそろえます。" },
        { q: "定員は「最大◯名」と書けば十分ですか？", a: "十分ではありません。机を並べる形と椅子だけの形では、入る人数が大きく変わります。AIが「最大40名」だけを見ると、40人の会議ができると答えることがあります。スクール形式・シアター形式・ロの字など、レイアウト別に書いてください。" },
        { q: "構造化データの型は何を使えばいいですか？", a: "schema.orgに貸し会議室の運営者を表す専用の型はないため、運営者はLocalBusiness、部屋はMeetingRoomが近い形です。定員はmaximumAttendeeCapacity（PlaceとEventに使える）で最大の人数を出し、レイアウト別の定員は説明と本文に書きます。maximumPhysicalAttendeeCapacityはEvent専用です。" },
        { q: "レンタルスペースで宿泊はできますか？", a: "旅館業法では、宿泊料を受けて、寝具を使って人を泊める営業は旅館業にあたり、時間の長短は問いません。許可がないスペースは「宿泊・仮眠のための利用はできません」と書き、AIが「泊まれる」と答えないようにします。個別の扱いは管轄の保健所に確認してください。" },
        { q: "キャンセル料は自由に決めていいですか？", a: "消費者との契約では、同じ種類の契約で事業者に生じる平均的な損害を超えるキャンセル料の部分は無効になります（消費者契約法9条1項1号）。また、求められたら算定の根拠の概要を説明するよう努める必要があります。条件を決めるときは弁護士などに相談し、決めた条件は表で公開してください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定、AIクローラ設定、AEOスコア、月1回の無料のAIチェックは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すればChatGPTにスペースが必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、AIがスペースの事実を正しく読める状態をつくり、出ているか・正しく答えているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがスペースのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOでスペースの情報と部屋ごとの予約を無料で公開できます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、インスタベース、スペースマーケット、会議室.COM、Cvent、Tagvenueは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Meeting Rooms and Venues for Hire | Nurevo",
      description: "How meeting rooms and rental spaces get AI to answer right: capacity by layout, total hourly price, equipment, cancellation terms and house rules, with WordPress steps.",
      h1: "AI search for meeting rooms and rental spaces: get capacity, prices, cancellation terms and house rules right in AI answers",
      lead: "For a meeting room or rental space, AI search optimisation (AEO) means that when someone asks an AI for \"a room for 20 near Central Station with a screen, under 100 dollars for two hours\", your own site supplies the facts that answer it. For each room, state the capacity for each layout, the total price per hour including tax and the minimum booking, the equipment included, the cancellation terms in days and percentages, the rules on food, noise and overnight use, and how guests get in, in plain text on the page, then publish the same facts as structured data and in llms.txt. Keep them identical on the booking marketplaces you list on.",
      intro: [
        "Written November 29, 2026 (JST). Schema.org facts come from schema.org version 30.1 and the schema-dts 2.1.0 type definitions. Japanese legal facts come from Ministry of Health, Labour and Welfare documents and a lawyer's commentary, linked in the text. This article is not legal advice; check the rules where you operate.",
        "AI answers change by the day and by how a question is asked. The steps below make your facts readable to AI. They do not guarantee that you will appear in an answer or rank higher. Booking pages in general are covered in [AI search for booking pages](/guide/booking-page-ai-search/), and directions and parking in [AI search for access and parking](/guide/access-directions-parking-ai-search/).",
      ],
      sections: [
        {
          heading: "What people ask AI about meeting rooms and rental spaces",
          paragraphs: [
            "People looking for a room ask with conditions: how many people, where, when, the budget, the equipment and what they want to do. AI uses those conditions to filter. If the facts behind a condition are not on your site, your space either drops off the shortlist or is described from an old marketplace listing.",
          ],
          table: {
            head: ["Question type", "Example", "Facts AI needs from you"],
            rows: [
              ["Capacity and layout", "\"A room for a 30-person seminar?\"", "Capacity for each layout (classroom, theatre, boardroom, cabaret), floor area"],
              ["Price", "\"How much for three hours? Are weekends dearer?\"", "Price per hour including tax, minimum hours, day and time differences, cleaning or other fees"],
              ["Equipment", "\"Is there a projector and Wi-Fi? Can I connect by HDMI?\"", "Equipment list with connector types, whether it is free, whether guests may bring their own"],
              ["Use and rules", "\"Can we eat? Is it OK for a party? Can we play music?\"", "Permitted and excluded uses, rules on food, alcohol, noise and filming, overnight use"],
              ["Booking and changes", "\"Can I book today? When does a cancellation fee start?\"", "How and until when to book, cancellation fees by days, how changes work"],
              ["On the day", "\"Is it unstaffed? How do I get the key?\"", "Entry method (door code, smart lock, reception), how early guests can enter, rubbish and tidying"],
            ],
            caption: "The example questions illustrate the point. They are not measured question frequencies.",
          },
          after: [
            `Corporate event planners are using AI too. The event software company Cvent says that in its 2026 Cvent Global Planner Sourcing Report, 84% of planners expect AI to have a moderate-to-major impact and 36% use AI for RFPs (the sample size is not given in the article). [Cvent: From SEO to GEO (May 7, 2026)](${SRC.cvent})`,
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On November 29, 2026 we read sixteen top results in English and Japanese for searches such as \"venue ChatGPT\", \"meeting room marketing\" and their Japanese equivalents. Most English guides are written for hotel event spaces and promote a venue marketplace or software product. Several, such as [Tagvenue](${SRC.tagvenue}), rightly say capacity should be shown by layout. None gives structured data code, WordPress steps, guidance on writing cancellation terms, or a way to check what AI says about you.`,
            `The Japanese marketing guides mostly cover photos, directions, social media and marketplaces, not AI search. The one Japanese guide on AI search for rental spaces ([Uravation](${SRC.uravation}), September 28, 2026) organises use-case pages, total prices and schema types well, but lists properties without code and has no WordPress steps, no legal points and no checking routine. This guide fills those gaps with a per-room fact table, the rules on overnight use and cancellation fees, JSON-LD and PHP code, WordPress steps and a checking routine.`,
          ],
        },
        {
          heading: "Facts to write for each room: capacity by layout, total price",
          paragraphs: [
            "If AI sees only \"up to 40 people\", it may tell someone the room fits a 40-person meeting. If the room seats 24 at classroom-style desks, that answer is wrong. Put a table like this on each room's page.",
          ],
          table: {
            head: ["Item", "Example", "Note"],
            rows: [
              ["Capacity by layout", "Classroom 24 / theatre 40 / boardroom 16 / cabaret (4 tables) 20", "Not just \"up to N\". Give standing reception numbers separately"],
              ["Size and shape", "40 m², ceiling 2.6 m, no pillars", "For filming or exhibitions, add ceiling height and loading access"],
              ["Price", "Weekdays [amount] per hour incl. tax / weekends and holidays [amount] per hour incl. tax, minimum 2 hours", "List every day and time band. Do not give a \"from\" price only"],
              ["Extra fees", "Cleaning [amount] per booking, projector [amount] per booking", "Separate compulsory fees from optional ones"],
              ["Included equipment", "65-inch screen (HDMI, USB-C), Wi-Fi, whiteboard, extension leads", "Give connector types. Price anything that costs extra"],
              ["House rules", "Food allowed, no alcohol, music at low volume, no overnight use, no smoking", "Say what is not allowed. AI tends to assume that anything not mentioned is allowed"],
              ["Entry and exit", "Entry from 5 minutes before the start; door code emailed the day before; tidying is within the booked time", "If unstaffed, give a contact and its hours for problems on the day"],
            ],
            caption: "Values are examples. Replace them with your own.",
          },
          after: [
            "AI answers \"how much per hour\" with the number it finds. If the pre-tax price is large and the price with tax is small, AI may quote the pre-tax figure. Show the price the guest actually pays. In Japan, prices shown to consumers must include consumption tax, and hourly room prices are no exception.",
            "Whether to make separate pages for each use (seminars, filming, parties) depends on whether the rules or prices change by use. If they do not, keep one page per room with a list of uses, so the same room's facts cannot drift apart across pages.",
          ],
        },
        {
          heading: "Rules that matter: overnight use and cancellation fees",
          paragraphs: [
            "Two answers cause the most trouble when AI gets them wrong: whether guests can stay overnight, and what a cancellation costs. The rules differ by country; Japan's are summarised here as an example.",
          ],
          table: {
            head: ["Rule (Japan)", "Summary of the source", "What to put on your site"],
            rows: [
              ["Overnight stays (Hotel Business Act)", "A lodging business is one that \"receives a lodging fee and lets people stay\". A stay means using a facility with bedding, \"regardless of the length of the stay\" (Ministry of Health, Labour and Welfare notice). In a ministry survey of local governments, \"rental spaces (rental of a whole house)\" were listed among business forms hard to tell apart from lodging", "Without a lodging licence, write \"no overnight stays or sleeping\". Before using words like \"sleepover\" or \"all-night\", check with the local public health centre"],
              ["Cancellation fees (Consumer Contract Act)", "In a contract with a consumer, any part of a cancellation fee that exceeds the \"average loss\" a business suffers in that kind of contract is void (Article 9(1)(i)). When a consumer asks, the business should try to explain the outline of how the fee is calculated (Article 9(2), from June 2023)", "Publish cancellation fees as a table by days and percentages. Check that figures such as \"100% on the day\" match how you assess your loss"],
            ],
            caption: "Sources: Ministry of Health, Labour and Welfare notice on hygiene management for lodging businesses (January 31, 2018) and its survey on the 2017 amendment; BUSINESS LAWYERS commentary on Article 9 of the Consumer Contract Act (updated October 23, 2024). Other countries have their own consumer and licensing rules.",
          },
          after: [
            `Sources: [MHLW notice (Japanese)](${SRC.mhlwDef}) · [MHLW survey (Japanese)](${SRC.mhlwSurvey}) · [BUSINESS LAWYERS on Article 9 (Japanese)](${SRC.bizLawyers})`,
            "Consumer protection rules like these usually apply to bookings by consumers, not by companies. If your space takes both company meetings and private parties, terms that work for both keep AI's answer consistent. Ask a lawyer before you set your terms.",
          ],
        },
        {
          heading: "Write cancellation terms AI can answer in one sentence",
          paragraphs: [
            "AI tries to answer \"When does the cancellation fee start?\" in one sentence. If your terms sit only inside long terms and conditions, AI may answer from a marketplace's different terms or from a general rule of thumb. Put a short table on the room page and the prices page.",
            "Example: \"Up to 7 days before: free / 6 to 2 days before: 50% of the room fee / the day before or on the day: 100%. One free date change up to 3 days before.\" Say whether cancellation fees also apply to optional equipment and cleaning. If marketplaces apply different terms, write \"the terms of the site you booked through apply\" and show the terms for bookings made on your own site.",
          ],
        },
        {
          heading: "Structured data: LocalBusiness for the operator, MeetingRoom for rooms",
          paragraphs: [
            `schema.org has no dedicated type for a meeting room operator. The closest fit is LocalBusiness for the operator (the whole space) and [MeetingRoom](${SRC.meetingRoom}) (a meeting room, conference room or conference hall, an Accommodation subtype) for each room. Capacity goes in [maximumAttendeeCapacity](${SRC.maxCap}) (\"The total number of individuals that may attend an event or venue\", usable on Place and Event). The similarly named [maximumPhysicalAttendeeCapacity](${SRC.maxPhys}) is for Event only, so do not use it for a room.`,
            "maximumAttendeeCapacity takes one number, so give the largest (theatre-style 40 in the example) and state the capacity for each layout in the description and the page text. Values are examples.",
          ],
          code: SCHEMA_EN,
          after: [
            "Only mark up facts that are visible on the page. Prices that change by day are safer in a table in the page text than forced into structured data; publish bookings as a Service with a booking URL. Google says no special schema.org markup is needed for AI Overviews or AI Mode. [Google: AI features and your website](" + SRC.googleAi + ")",
          ],
        },
        {
          heading: "Setting it up on a WordPress meeting room or rental space site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (from 0.9.1) keep working; structured data is not duplicated.`,
            "In the setup wizard choose \"Other\". With the business type left empty, the plugin publishes LocalBusiness once an address, phone or opening hours are entered. Enter your address (building and floor), phone and the hours rooms can be used.",
            "In the business description, give the walking time from the nearest station, the number of rooms, each room's capacity by layout, and \"prices include tax\" and \"no overnight use\".",
            "Add a service for each room and plan (for example \"Room A, weekday, per hour\" with its price, your currency and the booking URL). In the description, give the minimum booking and the equipment included. You can add up to 20 services; each also gets a line in llms.txt.",
            "Add FAQs (cancellation fees, same-day booking, food and alcohol, noise, overnight use, entry, parking, receipts) and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your prices or how-to-book page.",
            "To publish a MeetingRoom node for a room, use the code below to add it to the structured data Nurevo AEO publishes. $bundle['org_id'] links it to the operator node, so you do not create a second LocalBusiness. The filter is not called on pages where structured data is switched off.",
            "Open /llms.txt and check that room pages, prices, terms (cancellation), directions and booking pages are listed. For closed rooms or ended offers, use the per-page setting to leave the page out of llms.txt, or unpublish it. Run the diagnosis on the AEO score screen and fix what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up required, to see your structured data, llms.txt and AI crawler access. For price pages and opening hours, see [AI search for pricing pages](/guide/pricing-page-ai-search/) and [AI search for opening hours and holidays](/guide/business-hours-holidays-ai-search/).",
          ],
        },
        {
          heading: "Keep booking marketplaces and Google Business Profile in step",
          paragraphs: [
            "Most meeting rooms and rental spaces are also listed on booking marketplaces, and AI reads those pages too. If capacity, price, cancellation terms or equipment differ between your site and a marketplace, AI answers from one of them and guests end up with conflicting information.",
            "On the day you change a price or equipment, or open or close a room, update your site, every marketplace and Google Business Profile. Keeping a list of your listing URLs prevents misses. For how to correct listings, see [fixing your business details on listing sites and maps](/guide/fix-business-listings-ai-search/).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Each room page shows capacity for each layout and floor area, not just \"up to N\".",
            "Prices are totals including tax, with day and time differences, minimum hours and compulsory extra fees.",
            "Equipment is listed down to connector types, with prices for anything extra.",
            "Rules on food, alcohol, noise, filming and smoking, and whether overnight use is allowed, are stated.",
            "Cancellation fees by days and percentages, and how changes work, are in a table.",
            "Entry method, how early guests can enter, tidying and exit times and a contact for problems are stated.",
            "Structured data shows the operator as LocalBusiness and rooms as MeetingRoom, with the same capacity as the page text.",
            "Each room and plan is published as a Service with a booking URL.",
            "Closed rooms and old offers are unpublished or left out of llms.txt.",
            "Capacity, prices, cancellation terms and equipment match across your site, marketplaces and Google Business Profile.",
          ],
        },
        {
          heading: "Check whether AI shows you, and whether it is right",
          paragraphs: [
            "Once the facts are in place, ask AI what renters ask. Try condition questions such as \"meeting room for 20 near [station] with a screen\" or \"party space in [area] where food is allowed\" to see whether you appear. Then ask with your name: \"How many people fit in Room A?\", \"When does the cancellation fee start?\", \"Can we stay overnight?\". Record whether the answers match your site. If capacity or prices are wrong, look for old figures on marketplaces or old pages.",
            "AI answers vary between runs, so ask the same questions several times over a few weeks. With Nurevo AEO, the Free and Standard plans run a monthly check: three questions built from your business type and area (never your business name) are sent to Perplexity, and the plugin records whether your name or site appears. The Pro plan (from USD 99 a month) adds beta AI visibility measurement with competitor comparison and trends (Perplexity at present). Both look at samples of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a meeting room or rental space start with AI search optimisation?", a: "Write, on each room's page, the capacity for each layout, the price including tax and minimum hours, the equipment, the house rules and a cancellation table. Then publish the same facts as structured data (LocalBusiness for the operator, MeetingRoom for rooms) and in llms.txt, and match your marketplace listings." },
        { q: "Is \"up to N people\" enough for capacity?", a: "No. Desks and chairs-only layouts hold very different numbers. If AI sees only \"up to 40\", it may say the room fits a 40-person meeting. Give classroom, theatre, boardroom and other layouts separately." },
        { q: "Which structured data type should I use?", a: "schema.org has no dedicated type for a meeting room operator, so LocalBusiness for the operator and MeetingRoom for each room are the closest fit. Put the largest capacity in maximumAttendeeCapacity (usable on Place and Event) and give capacity by layout in the description and page text. maximumPhysicalAttendeeCapacity is for Event only." },
        { q: "Can guests stay overnight in a rental space?", a: "That depends on local lodging rules. In Japan, letting people stay with bedding for a fee is a lodging business under the Hotel Business Act whatever the length of the stay, so a space without a licence should say \"no overnight stays or sleeping\". Check the rules where you operate." },
        { q: "Can I set any cancellation fee I like?", a: "Consumer law may limit it. In Japan, the part of a cancellation fee in a consumer contract that exceeds the business's average loss is void (Consumer Contract Act, Article 9(1)(i)). Ask a lawyer before you set terms, and publish the terms you choose as a table." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business, service and FAQ structured data, llms.txt, per-page settings, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add the always-current ruleset (Standard, USD 20 a month) and beta AI visibility measurement (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our space?", a: "No. AI answers vary, and no tool or method can guarantee appearance or position. What you can do is make your facts easy for AI to read correctly and keep checking whether you appear and whether the answer is right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your space details and per-room bookings for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Cvent and Tagvenue are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This article is not legal advice.",
    },
  },
};
