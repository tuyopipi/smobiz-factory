// Content page: AI search (AEO) for coworking spaces, shared offices and
// virtual offices (コワーキングスペース・シェアオフィス). Industry page. Angle: people
// ask AI "a coworking space near X where I can register my company address,
// with a phone booth, open 24 hours, under N yen a month" — AI filters on
// plan-by-plan facts (drop-in vs monthly vs fixed desk vs private room vs
// address-only), address use and company registration conditions, mail
// handling (and the ID check the AML law requires), staffed hours vs member
// access hours, and what is included. Separate from
// rental-space-meeting-room-ai-search (時間貸しの会議室・スペース: capacity by
// layout, cancellation, overnight use), pricing-page-ai-search (BtoB pricing),
// business-hours-holidays-ai-search and multi-location-business-ai-search.
//
// Written 2026-12-01 14時 (JST). Nurevo AEO facts come from the plugin readme
// and docs (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2):
// setup wizard "Other" card sets no type -> LocalBusiness
// (includes/setup-wizard.php l.356); opening hours in common forms
// ("Mon-Fri 9:00-18:00 / Sat 10:00-15:00") published as
// openingHoursSpecification, unreadable hours published as typed (readme
// changelog); services up to 20 as Service + Offer + ReserveAction and llms.txt
// lines; FAQ block / [nurevo_faq]; per-page settings; filter
// webmcp_canary_business_node (docs/developers.md: merged into an SEO plugin's
// business node, that plugin's values win); monthly free check (three
// questions to Perplexity from business type and area, never the name); Pro
// measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK
// All in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro
// from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-01):
// - METI 郵便物受取サービス業 page: definition (three conditions: lets customers
//   use its address as the place to receive mail; receives mail addressed to
//   customers on their behalf; hands it over), 特定事業者 under 犯罪収益移転防止法,
//   obligations: 取引時確認, 確認記録・取引記録の作成・保存（7年間）, 疑わしい取引の届出.
// - METI Q&A PDF (令和2年4月): Q2 the name does not matter (「私設私書箱」
//   「バーチャルオフィス」「レンタルオフィス」「電話秘書代行」等いかなる名称をもって);
//   items checked: individual — 氏名・住居・生年月日, 取引を行う目的, 職業;
//   corporation — 名称・本店又は主たる事務所の所在地, 取引を行う目的, 事業の内容,
//   実質的支配者, and the person handling the transaction.
// - 大阪府 宅建業の事務所の独立性 (updated 2023-07-07): 他の法人等の事務所との混在は
//   免許できない; 一部屋を共同で使用している場合は認められない; exception: fixed
//   partitions of 170cm or more and direct entry without passing other offices.
// - 商業登記法27条 (同一の所在場所における同一の商号の登記の禁止), e-Gov.
// - schema-dts 2.1.0 type definitions: no coworking type; LocalBusiness extends
//   Place and Organization; amenityFeature, openingHoursSpecification,
//   publicAccess on Place; hasOfferCatalog on Organization.
// - 財務省 総額表示 guideline (also used in rental-space article).
// - Google: no special schema.org markup needed for AI features.
// - Cobot newsletter #70 (2026-07-09, modified 09-24): cites a SOCi 2026 study
//   of 350,000+ locations — ChatGPT recommends 1.2% of locations vs 35.9% in
//   Google local results.
// Top articles read 2026-12-01: Uravation コワーキング (2026-09-28)・アットホーム
// シェアオフィス (upd 2023-03-30)・マネーフォワード VO 許認可 (2024-09-26, upd
// 2026-10-22)・マネーフォワード VO 法人登記 (2020-01-30, upd 2026-10-22)・GMO
// AIかんたん集客 ローカルAIO (2026-08-07, upd 11-27); OfficeRnD (2025-05-30, upd
// 07-10), Cobot #70 (2026-07-09), Allwork.Space (2026-01-03).
// Not verified, so not stated: Google Business Profile category names; market
// prices for desks; bank account opening rules; licence-by-licence office
// requirements other than Osaka's 宅建業 page (told to check with the
// licensing authority); share of members who find spaces via AI.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  metiMail: "https://www.meti.go.jp/policy/commercial_mail_receiving/",
  metiQa: "https://www.meti.go.jp/policy/commercial_mail_receiving/pdf/questionandanswer.pdf",
  osakaTakken: "https://www.pref.osaka.lg.jp/o130200/kenshin/takuchitatemonotorih/jimusho-dokuritu.html",
  shogyoTouki: "https://laws.e-gov.go.jp/law/338AC0000000125",
  localBusiness: "https://schema.org/LocalBusiness",
  amenity: "https://schema.org/amenityFeature",
  ohs: "https://schema.org/openingHoursSpecification",
  mofSougaku: "https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  cobot: "https://www.cobot.me/en/coworking-marketing-weekly-archive/70-be-the-space-ai-recommends",
  officernd: "https://www.officernd.com/blog/ai-powered-search-and-coworking-spaces/",
  uravation: "https://uravation.com/llmo/coworking-space-llmo-taisaku/",
  mfLicence: "https://biz.moneyforward.com/establish/basic/68944/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://example.jp/#organization",
  "name": "例ワークス 渋谷",
  "description": "渋谷駅から徒歩4分のコワーキングスペースです。ドロップイン、月額のフリー席・固定席・個室、住所利用プランがあります。法人登記は固定席・個室・住所利用プランで可能です（許認可の要件は事業によります）。月額会員は24時間利用できます。料金は税込です。",
  "address": { "@type": "PostalAddress", "streetAddress": "東京都渋谷区◯◯1-2-3 ◯◯ビル3階" },
  "telephone": "+81-3-0000-0000",
  "url": "https://example.jp/",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "19:00" }
  ],
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "Wi-Fi（有線LANあり）", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "電話ブース（2室・予約不要）", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "会議室（6名・会員は月4時間まで無料）", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "郵便物の受け取り（住所利用プラン・固定席・個室）", "value": true }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "料金プラン（税込）",
    "itemListElement": [
      { "@type": "Offer", "name": "ドロップイン 1日", "price": 2200, "priceCurrency": "JPY" },
      { "@type": "Offer", "name": "フリー席 月額", "price": 16500, "priceCurrency": "JPY" },
      { "@type": "Offer", "name": "住所利用プラン 月額", "price": 5500, "priceCurrency": "JPY" }
    ]
  }
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://example.com/#organization",
  "name": "Example Works Central",
  "description": "Coworking space 4 minutes' walk from Central Station. Day passes, monthly hot desks, fixed desks, private offices and an address-only plan. Company registration at our address is available on fixed desk, private office and address plans (licence requirements depend on your business). Monthly members have 24-hour access. Prices include tax.",
  "address": { "@type": "PostalAddress", "streetAddress": "3rd floor, 1-2-3 Example St, Example City" },
  "telephone": "+81-3-0000-0000",
  "url": "https://example.com/",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "19:00" }
  ],
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "Wi-Fi (wired LAN available)", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Phone booths (2, no booking needed)", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Meeting room (6 people, 4 free hours a month for members)", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "Mail handling (address plan, fixed desk, private office)", "value": true }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Plans (tax included)",
    "itemListElement": [
      { "@type": "Offer", "name": "Day pass", "price": 2200, "priceCurrency": "JPY" },
      { "@type": "Offer", "name": "Hot desk, monthly", "price": 16500, "priceCurrency": "JPY" },
      { "@type": "Offer", "name": "Address plan, monthly", "price": 5500, "priceCurrency": "JPY" }
    ]
  }
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['amenityFeature'] = array(
        array('@type' => 'LocationFeatureSpecification', 'name' => '電話ブース（2室・予約不要）', 'value' => true),
        array('@type' => 'LocationFeatureSpecification', 'name' => '郵便物の受け取り（住所利用プラン・固定席・個室）', 'value' => true),
    );
    $node['hasOfferCatalog'] = array(
        '@type' => 'OfferCatalog',
        'name' => '料金プラン（税込）',
        'itemListElement' => array(
            array('@type' => 'Offer', 'name' => 'フリー席 月額', 'price' => 16500, 'priceCurrency' => 'JPY'),
            array('@type' => 'Offer', 'name' => '住所利用プラン 月額', 'price' => 5500, 'priceCurrency' => 'JPY'),
        ),
    );
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['amenityFeature'] = array(
        array('@type' => 'LocationFeatureSpecification', 'name' => 'Phone booths (2, no booking needed)', 'value' => true),
        array('@type' => 'LocationFeatureSpecification', 'name' => 'Mail handling (address plan, fixed desk, private office)', 'value' => true),
    );
    $node['hasOfferCatalog'] = array(
        '@type' => 'OfferCatalog',
        'name' => 'Plans (tax included)',
        'itemListElement' => array(
            array('@type' => 'Offer', 'name' => 'Hot desk, monthly', 'price' => 16500, 'priceCurrency' => 'JPY'),
            array('@type' => 'Offer', 'name' => 'Address plan, monthly', 'price' => 5500, 'priceCurrency' => 'JPY'),
        ),
    );
    return $node;
}, 10, 2);`;

export default {
  slug: "coworking-shared-office-ai-search",
  targetQueries: [
    "coworking space AI search optimization",
    "coworking ChatGPT visibility",
    "coworking space schema markup",
    "コワーキングスペース AI検索対策",
    "シェアオフィス LLMO 集客",
    "バーチャルオフィス AI検索 法人登記",
  ],
  related: ["rental-space-meeting-room-ai-search", "pricing-page-ai-search", "business-hours-holidays-ai-search", "multi-location-business-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "コワーキングスペース・シェアオフィスのAI検索対策：料金・住所利用・登記 | Nurevo",
      description: "コワーキングスペース・シェアオフィスのAI検索対策は、プランごとの税込料金、住所利用と法人登記の条件、郵便物の扱い、スタッフのいる時間と会員の利用時間を分けて書くこと。WordPressの手順つき。",
      h1: "コワーキングスペース・シェアオフィスのAI検索対策：プラン・住所利用・法人登記・利用時間をAIに正しく読ませる手順",
      lead: "コワーキングスペース・シェアオフィスのAI検索対策（AEO）の中心は、「◯◯駅の近くで法人登記ができて、電話ブースがあり、24時間使えるコワーキング」のような条件つきの質問に、AIが自社サイトの事実で答えられるようにすることです。そのために、ドロップイン・月額のフリー席・固定席・個室・住所利用プランのプランごとに、税込の料金と初期費用、住所利用と法人登記の可否、郵便物の扱い、利用できる時間、含まれる設備を本文の表で書き、同じ事実を構造化データとllms.txtでも公開します。登記や郵便物の受け取りには法律の決まりがあるため、条件を正確に書くことがAIの誤答を防ぎます。",
      intro: [
        "作成日：2026年12月1日（JST）。法律・行政の情報は、本文にリンクした経済産業省・大阪府・e-Gov法令検索の資料で確認したものです。この記事は法的な助言ではありません。登記や許認可の個別の扱いは、法務局・許認可の窓口・専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがスペースの事実を正しく読める状態をつくるもので、AIの回答に必ず表示されることや順位が上がることを保証するものではありません。時間貸しの会議室・レンタルスペースは[貸し会議室・レンタルスペースのAI検索対策](/guide/rental-space-meeting-room-ai-search/)で扱っています。",
      ],
      sections: [
        {
          heading: "コワーキングスペースについて、AIはどんな質問をされているか",
          paragraphs: [
            "コワーキングスペースやシェアオフィスを探す人の質問は、「1日だけ使いたい」人と「事務所として契約したい」人で大きく違います。前者は料金・時間・電源・Wi-Fi・通話の可否を、後者は住所利用・法人登記・郵便物・個室・契約期間を聞きます。AIはこれらの条件で候補を絞るので、プランごとの事実が書かれていないスペースは候補から外れるか、比較サイトの古い情報で答えられます。",
          ],
          table: {
            head: ["よくある質問の型", "質問の例", "AIが答えに必要な、スペース側の事実"],
            rows: [
              ["1日だけ使う", "「◯◯駅で今日1日だけ使えるコワーキングは？いくら？」", "ドロップインの有無、1時間・1日の税込料金、受付の時間、予約の要否"],
              ["月額で使う", "「月2万円以内で通えるところは？固定席はある？」", "プランごとの月額（税込）、入会金・保証金、最低契約期間、解約の予告期間"],
              ["住所と登記", "「法人登記できるシェアオフィスは？住所だけ借りられる？」", "どのプランで住所利用・登記ができるか、追加料金、登記の条件（許認可の注意）"],
              ["郵便物", "「郵便物は受け取ってくれる？転送できる？」", "受け取る郵便物の種類、保管期間、転送の頻度と費用、契約時の本人確認"],
              ["時間", "「夜や土日も使える？24時間？」", "スタッフのいる時間と、会員が入れる時間を分けた表、休館日"],
              ["設備と作業環境", "「Web会議できる？電話ブースは？静かに作業できる？」", "電話ブース・会議室の数と予約方法、通話できる場所、会話のルール、Wi-Fi・電源・モニター"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            `AIの答えに入れる場所の数は、地図検索より少ないという調査もあります。コワーキングの運営ソフトのCobotは、SOCiの2026年の調査（35万以上の拠点が対象）として、ChatGPTが推薦した拠点は1.2%で、Googleのローカル検索の結果に出た35.9%より大きく少ないと紹介しています。[Cobot：How to get AI to recommend your coworking space（2026年7月9日）](${SRC.cobot}) 候補が少ないぶん、条件にあう事実がはっきり書かれているかが差になります。`,
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月1日に、日本語と英語で「コワーキングスペース AI検索対策」「シェアオフィス 集客」「バーチャルオフィス 法人登記」「coworking ChatGPT visibility」などの上位記事を8本読みました。AI検索を扱った日本語の記事（[Uravation：コワーキングスペースのAI検索設計](${SRC.uravation})、2026年9月28日）は、会員種別の階層、ドロップインと月額の分け方、登記の条件を書く必要性をよく整理しています。ただ、構造化データはプロパティの表だけでコードがなく、WordPressでの手順、登記・郵便物にかかわる法律の根拠、AIの答えの確かめ方は書かれていません。`,
            `英語の記事（[OfficeRnD](${SRC.officernd})、[Cobot](${SRC.cobot}) など）は、AI検索で見え方が変わる理由と、FAQ・口コミ・クローラーの許可の大切さを説明していますが、プランごとに書く事実の表、構造化データのコード、住所や郵便物の決まりはありません。法人登記と許認可を詳しく扱う日本語の記事（[マネーフォワード クラウド会社設立](${SRC.mfLicence})など）は、利用者向けの説明で、運営者がサイトにどう書くかは扱っていません。この記事は、プランごとの事実の表、登記・郵便物・許認可の決まりと書き方、時間の書き分け、JSON-LDとPHPのコード、WordPressの手順、確かめ方でそれらを埋めます。`,
          ],
        },
        {
          heading: "プランごとに書く事実：料金は税込、住所と登記は「できる・できない」で",
          paragraphs: [
            "AIは「月額1万円〜」「法人登記OK」のような一言だけを見ると、どのプランでも1万円で登記できると答えることがあります。登記できるのが固定席と住所利用プランだけなら、その答えは間違いです。料金ページに、プランを横に並べた表を置きます。",
          ],
          table: {
            head: ["項目", "書き方の例", "注意"],
            rows: [
              ["プランの名前と中身", "ドロップイン／フリー席／固定席／個室（1〜3名）／住所利用プラン", "名前だけでなく「席は決まっていない」「鍵付き」など中身を一言で"],
              ["料金", "ドロップイン 1時間550円・1日2,200円、フリー席 月16,500円（いずれも税込）", "「〜」だけにしない。土日・夜間の違いがあれば全部書く"],
              ["初期費用", "入会金11,000円、保証金なし、事務手数料なし（税込）", "保証金の返金の条件も"],
              ["契約期間と解約", "最低契約1か月、解約は前月末までに連絡", "日割りの有無、プラン変更の扱いも"],
              ["住所利用・法人登記", "固定席・個室・住所利用プラン：可（追加料金なし）／フリー席：不可", "「できない」プランも書く。許認可の注意を添える（次の節）"],
              ["郵便物", "受け取り：普通郵便・書留（本人確認のうえ）、保管30日、転送 週1回・実費", "受け取れない物（大型の荷物、代引きなど）も書く"],
              ["利用時間", "スタッフ常駐 平日9:00〜19:00／月額会員は24時間（入館カード）／ドロップインは常駐時間のみ", "スタッフのいる時間と会員の時間を分ける（後の節）"],
              ["含まれる設備", "Wi-Fi・電源、電話ブース2室、会議室（会員は月4時間まで無料）、複合機（1枚◯円）", "有料のものは料金を添える"],
            ],
            caption: "値は書き方の例です。実際の数字を入れてください。",
          },
          after: [
            `消費者に価格を示すときは、消費税を含めた総額で表示します（総額表示）。この義務は消費者向けの価格表示が対象で、事業者間の取引は対象外ですが、コワーキングは個人のフリーランスも使うので、税込の金額を基本に書くと迷いがありません。[財務省：総額表示の義務付け（ガイドライン）](${SRC.mofSougaku}) AIは表の中の数字をそのまま答えに使うので、税抜を大きく税込を小さく書くと、税抜の数字が広まることがあります。`,
          ],
        },
        {
          heading: "住所利用・法人登記・郵便物：法律で決まっていることと書き方",
          paragraphs: [
            "住所や郵便物は、借りる人にとって事業の土台です。AIが「どこでも登記できる」「郵便物は誰でも受け取れる」と答えると、契約後のトラブルになります。次の決まりを踏まえて、サイトに条件を書きます。",
          ],
          table: {
            head: ["決まり", "内容（出典の要点）", "サイトに書くこと"],
            rows: [
              ["郵便物の受け取り（犯罪収益移転防止法）", "自分の住所を顧客の郵便物の受取場所として使わせ、顧客あての郵便物を受け取り、顧客に渡す事業者は「郵便物受取サービス業者」で、犯罪収益移転防止法の特定事業者。契約のときの取引時確認、確認記録・取引記録の作成と保存（7年間）、疑わしい取引の届出が義務（経済産業省）。「バーチャルオフィス」「レンタルオフィス」などの名前にかかわらず、条件にあてはまれば対象（経済産業省のQ&A）", "契約のときに本人確認があること、必要な書類（個人：氏名・住居・生年月日がわかる本人確認書類など／法人：登記事項証明書、取引担当者の本人確認書類など）、確認する事項（取引の目的、職業や事業の内容、法人の実質的支配者）"],
              ["法人登記（商業登記法27条）", "ほかの会社がすでに同じ所在場所で同じ商号を登記していると、その商号では登記できない", "「同じ住所に同じ商号の会社がある場合は登記できません。法務局で確認してください」と書く"],
              ["許認可の事務所の要件（例：宅建業）", "大阪府は、宅建業の事務所について、ほかの法人の事務所と混在している場合や、一部屋を共同で使っている場合は認めないとしている（高さ170cm以上の固定式の仕切りで区切られ、ほかの事務所を通らずに入れる場合などを除く）", "「許認可が必要な事業は、事務所の要件を満たさない場合があります。申請先に確認してください」と書く。個室で要件を満たした例があっても「必ず取れる」とは書かない"],
            ],
            caption: "出典：経済産業省「郵便物受取サービス業者の皆様へ」と同Q&A（令和2年4月）、e-Gov法令検索「商業登記法」、大阪府「宅地建物取引業の事務所の独立性について」（2023年7月7日更新）。許認可の要件は業種と自治体によって違います。",
          },
          after: [
            `出典：[経済産業省：郵便物受取サービス業者](${SRC.metiMail})・[同Q&A（PDF）](${SRC.metiQa})・[e-Gov法令検索：商業登記法](${SRC.shogyoTouki})・[大阪府：宅建業の事務所の独立性](${SRC.osakaTakken})`,
            "本人確認の書類と手順は、FAQにも「契約に必要なもの」として書いておくと、AIが「何を持って行けばいいか」という質問にそのまま答えられます。郵便物の受け取りをしないプランがあるなら、そのプランは郵便物を受け取らないと明記します。",
          ],
        },
        {
          heading: "時間は2つに分ける：スタッフのいる時間と、会員が入れる時間",
          paragraphs: [
            "「24時間営業」とだけ書くと、AIはドロップインの人にも「夜中に使える」と答えることがあります。実際には、夜間は月額会員だけが入館カードで入れて、ドロップインや見学はスタッフのいる時間だけ、という運営が多いはずです。時間は次の3つを分けて表にします。",
          ],
          list: [
            "スタッフのいる時間（受付・見学・ドロップインの受け付け）。例：平日9:00〜19:00、土日祝は無人。",
            "会員が入れる時間（プラン別）。例：フリー席・固定席・個室は24時間365日、ドロップインは受付時間内のみ。",
            "休館日と、年末年始・設備点検の休み。例：年末年始（12月29日〜1月3日）はスタッフ不在、会員は利用可。",
          ],
          after: [
            `構造化データの営業時間（[openingHoursSpecification](${SRC.ohs})）には、だれでも来られる時間、つまりスタッフのいる時間を入れ、会員の24時間利用は説明と本文に書くのが、AIに誤解されにくい形です。年末年始などの一時的な変更は[営業時間・休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)の手順で出します。`,
          ],
        },
        {
          heading: "構造化データ：LocalBusinessに設備と料金プランを足す",
          paragraphs: [
            `schema.orgには、コワーキングスペース専用の型はありません（schema-dts 2.1.0の型定義で確認）。スペース全体は[LocalBusiness](${SRC.localBusiness})で表すのが近い形です。LocalBusinessはPlace（場所）とOrganization（組織）の両方の性質を持つので、場所の設備は[amenityFeature](${SRC.amenity})、料金プランはOrganizationのhasOfferCatalog（Offerの一覧）で出せます。値は例で、本文の表と同じ数字にします。`,
          ],
          code: SCHEMA_JA,
          after: [
            `構造化データには、本文に見えている事実だけを入れます。住所利用・登記の条件や許認可の注意のように文章でしか言えないことは、description と本文・FAQに書きます。Googleは、AI OverviewsやAI Modeのための特別なschema.orgのマークアップは必要ないとしています。[Google：AI features and your website](${SRC.googleAi}) 構造化データは、本文の事実を機械が読み違えないための補助と考えてください。`,
          ],
        },
        {
          heading: "WordPressのコワーキングスペースのサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit（0.9.1以降）などはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を空欄のままにすると、住所・電話番号・営業時間を入れた時点でLocalBusinessとして公開されます。住所はビル名と階まで入れます。",
            "営業時間には、スタッフのいる時間を「月-金 9:00-19:00」のような形で入れます。よくある書き方は営業時間の構造化データ（openingHoursSpecification）として出され、読み取れない書き方は入力したとおりに出されます。会員の24時間利用は店の説明に書きます。",
            "店の説明に、最寄り駅からの徒歩分数、プランの種類、「法人登記は固定席・個室・住所利用プランで可」「料金は税込」「月額会員は24時間」を入れます。",
            "サービスにプランを登録します（例：「ドロップイン 1日」料金2200、通貨JPY、申し込みURL）。説明には利用時間・含まれる設備・登記の可否を書きます。サービスは最大20件で、llms.txtにも1行ずつ載ります。",
            "よくある質問（法人登記できるプラン、許認可の注意、郵便物の受け取りと転送、契約に必要な書類、24時間利用、通話・Web会議、見学、解約）を入力し、料金ページにNurevo FAQブロック（または[nurevo_faq]ショートコード）を置きます。",
            "設備と料金プランを構造化データに足したい場合は、下のコードを使います。webmcp_canary_business_node フィルターは、Nurevo AEOが出す事業者のノードに項目を足すもので、別のLocalBusinessは作りません。Yoast SEOなどが有効な場合は、そのプラグインの事業者のノードに統合され、そのプラグインがすでに出している値が優先されます。",
            "/llms.txt を開き、料金・プランの比較・住所利用と登記・郵便物・利用規約・アクセス・見学予約のページが載っていることを確かめます。終わったキャンペーンや閉めた拠点のページは、ページごとの設定で「llms.txtから外す」を選ぶか非公開にします。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金ページの作り方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)、拠点が複数ある場合は[複数店舗・多拠点のAI検索対策](/guide/multi-location-business-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "比較サイト・Googleビジネスプロフィールとそろえる",
          paragraphs: [
            "コワーキングスペースやシェアオフィスは、比較サイトやドロップインの予約サービスに載っていることが多く、AIもそれらのページを読みます。自社サイトと比較サイトで料金・登記の可否・利用時間が違うと、AIはどちらか一方で答えるため、見学に来た人とのあいだで食い違いが起きます。",
            "料金を改定した日、プランを増やした・やめた日、24時間利用を始めた・やめた日には、自社サイト・各比較サイト・Googleビジネスプロフィールを同じ日に直します。掲載先の一覧（URL）を自社で持っておくと、直し漏れを防げます。掲載先の直し方は[ポータル・地図アプリの自社情報の直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "料金ページに、プランを並べた表があり、料金は税込で、入会金・保証金・最低契約期間・解約の予告期間が書かれている。",
            "住所利用・法人登記ができるプランと、できないプランが分けて書かれている。",
            "許認可が必要な事業は事務所の要件を満たさない場合がある、と注意が書かれている。",
            "郵便物の受け取りの範囲・保管期間・転送の頻度と費用、契約時の本人確認と必要な書類が書かれている。",
            "スタッフのいる時間と、プラン別の会員が入れる時間、休館日が分けて書かれている。",
            "電話ブース・会議室の数、予約方法、会員の無料時間、通話・会話のルールが書かれている。",
            "構造化データでスペースがLocalBusinessになっており、営業時間・設備・料金が本文と同じ。",
            "プランがServiceと申し込みURLで出ており、llms.txtに料金・登記・郵便物・規約のページが載っている。",
            "自社サイト・比較サイト・Googleビジネスプロフィールで、料金・登記の可否・利用時間がそろっている。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、探す人が聞きそうな質問をAIに投げます。「◯◯駅 コワーキング ドロップイン」「◯◯区 法人登記できる シェアオフィス 個室」のような条件つきの質問で名前が出るかに加えて、スペースの名前を入れて「フリー席で法人登記できる？」「夜は使える？」「郵便物は転送してくれる？」と聞き、答えがサイトと合っているかを記録します。違う場合は、比較サイトや古いキャンペーンのページに古い条件が残っていないかを探します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（スペースの名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "コワーキングスペースのAI検索対策は、何から始めればいいですか？", a: "料金ページに、プランごとの税込料金・初期費用・契約期間・住所利用と登記の可否・郵便物・利用時間・設備を並べた表を置くことからです。そのうえで、同じ事実を構造化データ（LocalBusiness）とllms.txtで公開し、比較サイトやGoogleビジネスプロフィールの掲載とそろえます。" },
        { q: "「法人登記OK」と書けば十分ですか？", a: "十分ではありません。どのプランで登記できるか、追加料金があるか、許認可が必要な事業では事務所の要件を満たさない場合があることを書きます。一言だけだと、AIがすべてのプランで登記できると答えることがあります。また、同じ住所に同じ商号の会社がすでにあると登記できません（商業登記法27条）。" },
        { q: "郵便物の受け取りをするとき、何に気をつければいいですか？", a: "顧客に住所を受取場所として使わせ、郵便物を受け取って渡す事業者は、名前にかかわらず犯罪収益移転防止法の「郵便物受取サービス業者」にあたり、契約時の取引時確認と記録の7年間の保存などが義務です（経済産業省）。サイトには本人確認があることと必要な書類を書いておきます。" },
        { q: "24時間使えることは、どう書けばいいですか？", a: "スタッフのいる時間と、会員がプラン別に入れる時間を分けて書きます。構造化データの営業時間にはスタッフのいる時間を入れ、月額会員の24時間利用は説明と本文に書くと、ドロップインの人にAIが「夜も使える」と誤って答えにくくなります。" },
        { q: "コワーキングスペース用の構造化データの型はありますか？", a: "schema.orgには専用の型はありません。LocalBusinessを使い、設備はamenityFeature、料金プランはhasOfferCatalog（Offerの一覧）、営業時間はopeningHoursSpecificationで出すのが近い形です。値は本文と同じにします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、ページごとの設定、AIクローラ設定、AEOスコア、月1回の無料のAIチェックは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すればChatGPTにスペースが必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、AIがスペースの事実を正しく読める状態をつくり、出ているか・正しく答えているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがスペースのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOでスペースの情報とプランを無料で公開できます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、Cobot、OfficeRnD、SOCi、マネーフォワード、Uravationは、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Coworking Spaces: Plans, Address and Hours | Nurevo",
      description: "How coworking spaces and shared offices get AI to answer right: prices per plan, address use, company registration, mail and access hours, with WordPress steps.",
      h1: "AI search for coworking spaces and shared offices: get plans, address use, company registration and hours right in AI answers",
      lead: "For a coworking space or shared office, AI search optimisation (AEO) means that when someone asks an AI for \"a coworking space near Central Station where I can register my company, with phone booths, open 24 hours\", your own site supplies the facts that answer it. For each plan (day pass, monthly hot desk, fixed desk, private office, address-only plan), state the price including tax and the start-up fees, whether the address can be used and a company registered there, how mail is handled, the hours, and what is included, in a table on the page, then publish the same facts as structured data and in llms.txt. Company registration and mail handling are governed by law, so stating the conditions precisely is what stops AI from getting them wrong.",
      intro: [
        "Written December 1, 2026 (JST). Legal facts are Japanese rules, checked in documents from the Ministry of Economy, Trade and Industry (METI), Osaka Prefecture and the e-Gov law database, linked in the text. Rules differ by country; this article is not legal advice. Check registration and licensing questions with the registry, the licensing authority or a professional.",
        "AI answers change by the day and by how a question is asked. The steps below make your facts readable to AI. They do not guarantee that you will appear in an answer or rank higher. Meeting rooms and spaces hired by the hour are covered in [AI search for meeting rooms and rental spaces](/guide/rental-space-meeting-room-ai-search/).",
      ],
      sections: [
        {
          heading: "What people ask AI about coworking spaces",
          paragraphs: [
            "Questions split between people who want a desk for a day and people who want an office. The first group asks about price, hours, power, Wi-Fi and whether calls are allowed. The second asks about using the address, registering a company, mail, private offices and contract terms. AI filters on these conditions, so a space whose site does not state the facts for each plan either drops off the shortlist or is described from an old listing on a comparison site.",
          ],
          table: {
            head: ["Question type", "Example", "Facts AI needs from you"],
            rows: [
              ["A day's work", "\"A coworking space near Central Station I can use today? How much?\"", "Whether day passes exist, hourly and daily price incl. tax, staffed hours, whether booking is needed"],
              ["Monthly use", "\"Somewhere under 200 dollars a month? With a fixed desk?\"", "Monthly price per plan incl. tax, joining fee and deposit, minimum term, notice period"],
              ["Address and registration", "\"A shared office where I can register my company? Address only?\"", "Which plans allow address use and registration, any extra fee, conditions (licensing caveats)"],
              ["Mail", "\"Do they accept mail? Can they forward it?\"", "What mail is accepted, how long it is kept, forwarding frequency and cost, the ID check at sign-up"],
              ["Hours", "\"Can I use it at night or on weekends? 24 hours?\"", "A table separating staffed hours from member access hours, closure days"],
              ["Facilities", "\"Can I take video calls? Are there phone booths? Is it quiet?\"", "Number of phone booths and meeting rooms and how to book them, where calls are allowed, noise rules, Wi-Fi, power, monitors"],
            ],
            caption: "The example questions illustrate the point. They are not measured question frequencies.",
          },
          after: [
            `AI answers name fewer places than map results do. The coworking software company Cobot cites a 2026 SOCi study of more than 350,000 locations: ChatGPT recommended 1.2% of locations, against 35.9% that appeared in Google's local results. [Cobot: How to get AI to recommend your coworking space (July 9, 2026)](${SRC.cobot}) With so few places named, whether the facts behind each condition are stated clearly makes the difference.`,
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 1, 2026 we read eight top results in English and Japanese for searches such as \"coworking ChatGPT visibility\", \"coworking AI search\" and Japanese searches on shared offices and company registration at a virtual office. The English guides ([OfficeRnD](${SRC.officernd}), [Cobot](${SRC.cobot}) and others) explain why AI search changes visibility and why FAQs, reviews and crawler access matter, but none gives a table of facts to state for each plan, structured data code, or the rules on addresses and mail.`,
            `The one Japanese guide on AI search for coworking spaces ([Uravation](${SRC.uravation}), September 28, 2026) organises membership tiers, the split between day passes and monthly plans, and the need to state registration conditions well. It lists properties without code and has no WordPress steps, no legal basis for registration or mail handling, and no way to check AI answers. Japanese guides on registration and licensing (such as [Money Forward](${SRC.mfLicence})) are written for tenants, not for operators deciding what to put on their site. This guide fills those gaps with a per-plan fact table, the rules on registration, mail and licensing and how to word them, a way to separate hours, JSON-LD and PHP code, WordPress steps and a checking routine.`,
          ],
        },
        {
          heading: "Facts to state for each plan: prices with tax, address use as yes or no",
          paragraphs: [
            "If AI sees only \"from 100 a month\" and \"company registration OK\", it may tell someone they can register a company on any plan for that price. If only fixed desks and the address plan allow registration, that answer is wrong. Put a table comparing plans side by side on your prices page.",
          ],
          table: {
            head: ["Item", "Example", "Note"],
            rows: [
              ["Plan name and what it is", "Day pass / hot desk / fixed desk / private office (1-3 people) / address plan", "Add a few words on what each means: \"no assigned seat\", \"lockable\""],
              ["Price", "Day pass [amount] per hour or [amount] per day; hot desk [amount] a month (all incl. tax)", "Not just \"from\". List weekend or evening differences"],
              ["Start-up fees", "Joining fee [amount], no deposit, no admin fee", "Say when a deposit is refunded"],
              ["Term and notice", "Minimum one month; give notice by the end of the previous month", "Say whether fees are prorated and how plan changes work"],
              ["Address use and registration", "Fixed desk, private office, address plan: yes (no extra fee) / hot desk: no", "Say which plans do not allow it. Add the licensing caveat (next section)"],
              ["Mail", "Accepted: letters and registered mail (after ID check); kept 30 days; forwarded weekly at cost", "Say what is not accepted (large parcels, cash on delivery)"],
              ["Hours", "Staffed weekdays 9:00-19:00 / monthly members 24 hours (key card) / day passes during staffed hours only", "Separate staffed hours from member access (see below)"],
              ["What is included", "Wi-Fi and power, 2 phone booths, meeting room (4 free hours a month for members), printer ([amount] per page)", "Price anything that costs extra"],
            ],
            caption: "Values are examples. Replace them with your own.",
          },
          after: [
            "AI repeats the numbers it finds in a table. If the pre-tax price is large and the price with tax is small, the pre-tax figure may be what spreads. In Japan, prices shown to consumers must include consumption tax; the rule covers consumer-facing prices and not business-to-business deals, but coworking spaces serve freelancers as individuals too, so showing prices with tax avoids confusion.",
          ],
        },
        {
          heading: "Address use, company registration and mail: the rules and how to word them",
          paragraphs: [
            "For members, the address and the mail are the foundation of the business. If AI says \"you can register anywhere\" or \"anyone can receive mail there\", trouble follows after signing. The rules differ by country; Japan's are summarised here as an example of what to check where you operate.",
          ],
          table: {
            head: ["Rule (Japan)", "Summary of the source", "What to put on your site"],
            rows: [
              ["Mail handling (Act on Prevention of Transfer of Criminal Proceeds)", "A business that lets customers use its address to receive mail, receives mail addressed to them and hands it over is a \"mail receiving service\" and a specified business under the Act. It must verify customers at contract, create and keep verification and transaction records for 7 years, and report suspicious transactions (METI). The name does not matter: \"virtual office\", \"rental office\" and similar services are covered if they meet the conditions (METI Q&A)", "That ID checks are made at sign-up, the documents needed (individuals: ID showing name, address and date of birth; companies: certificate of registered matters and the ID of the person signing), and what is asked (purpose, occupation or business, beneficial owner for companies)"],
              ["Company registration (Commercial Registration Act, Article 27)", "A trade name cannot be registered if another company has already registered the same trade name at the same location", "\"If a company with the same name is already registered at this address, you cannot register. Check with the Legal Affairs Bureau.\""],
              ["Office rules for licences (example: real estate brokerage)", "Osaka Prefecture does not accept a real estate brokerage office that is mixed with another company's office or shares one room, unless it is separated by fixed partitions at least 170 cm high and can be entered directly without passing through another office", "\"Businesses that need a licence may not meet the office requirements here. Check with the licensing authority.\" Even if a private office has met them before, do not promise it always will"],
            ],
            caption: "Sources: METI page for mail receiving services and its Q&A (April 2020), the Commercial Registration Act on e-Gov, and Osaka Prefecture's page on the independence of real estate brokerage offices (updated July 7, 2023). Licence requirements vary by business and by local government.",
          },
          after: [
            `Sources: [METI: mail receiving services (Japanese)](${SRC.metiMail}) · [METI Q&A (PDF, Japanese)](${SRC.metiQa}) · [e-Gov: Commercial Registration Act (Japanese)](${SRC.shogyoTouki}) · [Osaka Prefecture (Japanese)](${SRC.osakaTakken})`,
            "Put the ID documents and steps in your FAQ as \"what to bring to sign up\" too, so AI can answer that question directly. If a plan does not include mail handling, say so plainly.",
          ],
        },
        {
          heading: "Split the hours in two: staffed hours and member access",
          paragraphs: [
            "Write only \"open 24 hours\" and AI may tell a day-pass visitor they can come at midnight. In practice many spaces let monthly members in with a key card at night, while day passes and tours run only when staff are there. Put these three in a table.",
          ],
          list: [
            "Staffed hours (reception, tours, day passes). Example: weekdays 9:00-19:00, unstaffed at weekends and on holidays.",
            "Member access by plan. Example: hot desk, fixed desk and private office 24/7; day passes during staffed hours only.",
            "Closure days and holiday or maintenance breaks. Example: no staff from December 29 to January 3; members can still use the space.",
          ],
          after: [
            `In structured data, put the hours anyone can come in, that is the staffed hours, in [openingHoursSpecification](${SRC.ohs}), and describe 24-hour member access in the description and page text. That is the form AI is least likely to misread. For temporary changes such as year-end closures, follow [AI search for opening hours and holidays](/guide/business-hours-holidays-ai-search/).`,
          ],
        },
        {
          heading: "Structured data: LocalBusiness with facilities and plans",
          paragraphs: [
            `schema.org has no type for coworking spaces (checked in the schema-dts 2.1.0 type definitions). The closest fit for the space is [LocalBusiness](${SRC.localBusiness}). LocalBusiness is both a Place and an Organization, so facilities go in [amenityFeature](${SRC.amenity}) and plans in hasOfferCatalog (a list of Offers) from Organization. Values are examples; use the same numbers as your page.`,
          ],
          code: SCHEMA_EN,
          after: [
            `Only mark up facts that are visible on the page. Things that only a sentence can say, such as registration conditions or the licensing caveat, belong in the description, the page text and the FAQ. Google says no special schema.org markup is needed for AI Overviews or AI Mode. [Google: AI features and your website](${SRC.googleAi}) Treat structured data as a way to keep machines from misreading the facts on the page.`,
          ],
        },
        {
          heading: "Setting it up on a WordPress coworking space site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (from 0.9.1) keep working; structured data is not duplicated.`,
            "In the setup wizard choose \"Other\". With the business type left empty, the plugin publishes LocalBusiness once an address, phone or opening hours are entered. Give the address down to the building and floor.",
            "For opening hours, enter the staffed hours in a form such as \"Mon-Fri 9:00-18:00\". Common forms are published as openingHoursSpecification; anything the plugin cannot read with certainty is published exactly as typed. Describe 24-hour member access in the business description.",
            "In the business description, give the walking time from the nearest station, the plan types, \"company registration on fixed desk, private office and address plans\", \"prices include tax\" and \"24-hour access for monthly members\".",
            "Add each plan as a service (for example \"Day pass\" with its price, your currency and the sign-up URL). In the description, give the hours, what is included and whether registration is allowed. Up to 20 services are published, each also listed in llms.txt.",
            "Add FAQs (which plans allow registration, the licensing caveat, mail receipt and forwarding, documents needed to sign up, 24-hour access, calls and video meetings, tours, cancellation) and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your prices page.",
            "To add facilities and plans to the structured data, use the code below. The webmcp_canary_business_node filter adds properties to the business node Nurevo AEO publishes, so no second LocalBusiness is created. With Yoast SEO or a similar plugin active, the node is merged into that plugin's business node, and values the plugin already sets win.",
            "Open /llms.txt and check that pages for prices, plan comparison, address use and registration, mail, terms, directions and tour booking are listed. For ended offers or closed locations, use the per-page setting to leave the page out of llms.txt, or unpublish it. Run the diagnosis on the AEO score screen and fix what it finds.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up required, to see your structured data, llms.txt and AI crawler access. For price pages see [AI search for pricing pages](/guide/pricing-page-ai-search/), and for several locations [AI search for multi-location businesses](/guide/multi-location-business-ai-search/).",
          ],
        },
        {
          heading: "Keep comparison sites and Google Business Profile in step",
          paragraphs: [
            "Coworking spaces and shared offices are usually listed on comparison sites and day-pass booking apps, and AI reads those pages too. If prices, registration conditions or hours differ between your site and a listing, AI answers from one of them, and the person who comes to visit hears something different from what AI told them.",
            "On the day you change prices, add or drop a plan, or start or stop 24-hour access, update your site, every listing and Google Business Profile. Keeping a list of your listing URLs prevents misses. How to correct listings is covered in [fixing your business listings for AI search](/guide/fix-business-listings-ai-search/).",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "The prices page has a plan comparison table with prices including tax, joining fee, deposit, minimum term and notice period.",
            "Plans that allow address use and company registration are listed separately from those that do not.",
            "There is a caveat that licensed businesses may not meet office requirements.",
            "Mail handling is described: what is accepted, how long it is kept, forwarding frequency and cost, the ID check at sign-up and the documents needed.",
            "Staffed hours, member access by plan and closure days are listed separately.",
            "The number of phone booths and meeting rooms, how to book them, members' free hours and rules on calls and conversation are stated.",
            "The structured data shows the space as LocalBusiness, with hours, facilities and prices matching the page.",
            "Plans are published as services with sign-up URLs, and llms.txt lists the prices, registration, mail and terms pages.",
            "Prices, registration conditions and hours match across your site, comparison sites and Google Business Profile.",
          ],
        },
        {
          heading: "Check whether AI mentions you and gets the facts right",
          paragraphs: [
            "Once the facts are in place, ask AI the questions a prospective member would. Check whether your name comes up for conditional questions such as \"coworking day pass near Central Station\" or \"shared office with private room where I can register a company in [district]\". Then ask with your space's name, such as \"Can I register a company on a hot desk?\", \"Is it open at night?\" or \"Do they forward mail?\", and record whether the answers match your site. Where they differ, look for old terms left on comparison sites or old campaign pages.",
            "AI answers change from one run to the next, so repeat the same questions over time. With Nurevo AEO, Free and Standard sites get a monthly check: three questions built from your business type and area (never your business name) are put to Perplexity, and the result records whether your name or site appeared. The Pro plan (from USD 99 a month) adds AI visibility measurement (beta) with competitor comparison and trends; it currently measures Perplexity. Both look at samples of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a coworking space start with AI search?", a: "Start with a table on your prices page that lists, for each plan, the price including tax, start-up fees, contract term, whether address use and company registration are allowed, mail handling, hours and facilities. Then publish the same facts as structured data (LocalBusiness) and in llms.txt, and make your comparison-site listings and Google Business Profile match." },
        { q: "Is \"company registration OK\" enough?", a: "No. Say which plans allow registration, whether it costs extra, and that businesses needing a licence may not meet office requirements. A single phrase can lead AI to say every plan allows registration. In Japan, a trade name also cannot be registered if a company with the same name is already registered at the same address (Commercial Registration Act, Article 27)." },
        { q: "What should we watch for when we accept members' mail?", a: "In Japan, a business that lets customers use its address to receive mail and receives and hands over that mail is a mail receiving service under the Act on Prevention of Transfer of Criminal Proceeds, whatever it calls itself. It must verify customers at contract and keep records for 7 years, among other duties (METI). State on your site that ID checks are made and which documents are needed." },
        { q: "How should we describe 24-hour access?", a: "Separate staffed hours from the hours each plan's members can get in. Put staffed hours in the structured data opening hours, and describe 24-hour member access in the description and page text, so AI is less likely to tell day-pass visitors they can come at night." },
        { q: "Is there a structured data type for coworking spaces?", a: "No, schema.org has none. Use LocalBusiness, with facilities in amenityFeature, plans in hasOfferCatalog (a list of Offers) and hours in openingHoursSpecification. Keep the values the same as the page." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your business type, address, hours, services and FAQ, llms.txt, per-page settings, AI crawler rules, the AEO score and a free monthly AI check are in the free plan. Paid plans add the always-current ruleset (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee our space appears in ChatGPT?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is make your space's facts readable to AI, and keep checking whether it appears and answers correctly." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your space's site",
        body: "The free check, no sign-up required, shows your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO publishes your space's details and plans for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Cobot, OfficeRnD, SOCi, Money Forward and Uravation are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This article is not legal advice.",
    },
  },
};
