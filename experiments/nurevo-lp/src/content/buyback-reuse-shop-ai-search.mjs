// Content page: AI search (AEO) for buyback / reuse shops (買取店・リユースショップ:
// brand goods, precious metals, general secondhand). Industry page.
// Angle: the facts AI needs to answer "is this shop legitimate", "how is the price
// decided", "what do I bring" and "can they come to my home, and can I cancel":
// the 古物商 licence display (法12条2項) and the police commission's public list,
// buy prices written as a method + update time + deductions, identity checks
// (and the under-10,000-yen exceptions), 出張買取 as 訪問購入 under 特定商取引法
// (no unsolicited offers, 8-day cooling-off, right to refuse handover), shop
// purchases outside cooling-off, 宅配買取 identity checks.
// Separate from estate-cleanout-junk-removal-ai-search (household waste permits;
// buying only as a side line), pricing-page-ai-search (general), and the
// unmerged watch/jewellery shop article (#202, repair-centred).
//
// Written 2026-12-09 11時 (JST). Nurevo AEO facts from the plugin source
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2): wizard card
// "小売店" (Retail shop) sets Store; the business type setting is free text
// (sanitize_text_field) so a type such as PawnShop can be entered; Services up to
// 20 as Service + Offer and llms.txt lines; webmcp_canary_business_node filter.
// Free monthly check: three questions to Perplexity from type and area, never the
// name. Pro measurement (beta) on Perplexity. Prices: Free 0, Standard 3,000 JPY /
// USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-09):
// - 警視庁 古物商許可申請 (更新 2025-02-07): 買い受けるときは相手方の住所・氏名・
//   職業・年齢を確認; 運転免許証のコピーの送付を受けるだけでは不十分; HP上で
//   許可を受けた公安委員会名・許可証番号・氏名又は名称を表示.
// - 警視庁 令和6年4月1日施行 (更新 2024-04-17): 表示は消費者の目につきやすい箇所に明瞭に.
// - 警視庁 非対面取引 (更新 2026-02-12): 法15条1項3号・施行規則15条3項の方法
//   (本人限定受取郵便など); 1万円未満でも18歳未満からの買取でないことの確認が必要.
// - 警視庁 施行規則の改正 (更新 2025-10-06): 1万円未満は確認義務等が原則免除、ただし
//   バイク・ゲームソフトなどは除く; 2025-10-01 から室外機・ヒートポンプ・電線・
//   金属製グレーチングを追加.
// - 神奈川県警 HP取引 (更新 2025-11-13): URLの届出 (法5条1項6号・7条1項)、売買の
//   申込みの誘引がないHPは届出の対象外; 表示事項 (法12条2項) は氏名又は名称・公安
//   委員会の名称・12桁の許可証の番号; トップページか、トップからリンクしたページ
//   も可; 著しく小さい文字・分かりにくい位置は表示と認められない; 公安委員会が氏名・
//   URL・許可番号を公表 (法8条の2), 掲載まで相当な期間.
// - 愛知県公安委員会 HP利用の古物商 (令和8年12月3日現在): 届出をした事業者のみ掲載、
//   掲載されていなくても直ちに違反ではない、信用性を保証しない、最初に許可を出した
//   公安委員会のサイトに掲載.
// - 国民生活センター 訪問購入 (更新 2026-07-31): PIO-NET 2023年度 8,623 / 2024年度
//   7,909 / 2025年度 7,523 / 2026年度 826 (5月末、前年同期 823); 不用品や和服の
//   買取のはずが貴金属を買い取られた.
// - 国民生活センター 店舗での貴金属等の買取 (2026-09-02): 2020年度 165 / 2021 240 /
//   2022 349 / 2023 410 / 2024 566 / 2025 937 / 2026年度 294 (7月末、前年同期 186);
//   店舗での買取はクーリング・オフの対象外.
// - 消費者庁 資料「訪問購入」(平成25年2月 第4版、広島市掲載): 氏名等の明示、
//   不招請勧誘の禁止 (査定の依頼は勧誘の依頼に当たらない)、勧誘意思の確認、再勧誘の
//   禁止、申込み・契約書面、クーリング・オフ8日、期間中の引渡しの拒絶と告知、第三者
//   への引渡しの通知、適用除外の品目 (自動車〔二輪を除く〕、家電〔携行が容易なものを
//   除く〕、家具、書籍、有価証券、レコード・CD・DVD・ゲームソフト等).
//   静岡県の事業者向け資料・九州経済産業局の資料で同じ要点 (8日、引渡しの拒絶の告知)
//   を確かめた.
// - schema-dts 2.1.0: PawnShop is a Store subtype, "A shop that will buy, or lend
//   money against the security of, personal possessions." Offer.businessFunction
//   (default gr:Sell).
// Top articles read 2026-12-09: uravation 買取・リユース業のLLMO対策 (2026-08-15),
// uravation リサイクル買取店のAI活用ガイド (2026-06-07, upd 09-23), 課題解決プラット
// フォーム 買取・リユース店のMEO対策 (2026-07-29, upd 12-02), ASCII クチコレ PR
// (2026-07-30); Texta pawn shops / gold buyers (no dates), SEJ AI Overviews local
// (2026-07-22), BrightLocal GBP (2025-10-28), Semrush local AI search (2026-07-15).
// FindSkill pawn article returned the blog index (not read).
// Not verified, so not stated: 買取価格の相場, 帳簿の保存期間, 都道府県の青少年条例,
// 古物の13区分の一覧, US/UK secondhand-dealer and precious-metal laws, the share of
// people who use AI to find a buyer.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  mpdShinsei: "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutsu_shinsei.html",
  mpdR6: "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutu_eigyo_r6.html",
  mpdHitaimen: "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/hitaimen.html",
  mpdKisoku: "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutsu_sekoukisoku.html",
  kanagawa: "https://www.police.pref.kanagawa.jp/tetsuzuki/eigyokankei/kobutsu/mesd0045.html",
  aichi: "https://www.pref.aichi.jp/police/koan/kobutsu/index.html",
  kokusenDoorstep: "https://www.kokusen.go.jp/soudan_topics/data/doorstep_purchase.html",
  kokusenShop: "https://www.kokusen.go.jp/news/data/n-20260902_1.html",
  caaSlides: "https://www.city.hiroshima.lg.jp/_res/projects/default_project/_page_/001/006/493/30483.pdf",
  shizuoka: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/002/400/zigyoushamuke.pdf",
  kyushu: "https://www.kyushu.meti.go.jp/press/2412/241224_1_3.pdf",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
  pawnShop: "https://schema.org/PawnShop",
  store: "https://schema.org/Store",
  businessFunction: "https://schema.org/businessFunction",
  uravation: "https://uravation.com/llmo/kaitori-reuse-llmo-taisaku/",
  uravationGuide: "https://uravation.com/media/recycle-shop-kaitori-ai-guide-2026/",
  meo0120: "https://0120.co.jp/blog/shobai-ai-155/",
  ascii: "https://ascii.jp/elem/000/004/423/4423315/",
  textaPawn: "https://www.texta.ai/api/md/how-to-rank-business-on-ai/shopping/pawn-shops",
  textaGold: "https://www.texta.ai/api/md/how-to-rank-business-on-ai/shopping/gold-buyers",
  sej: "https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-get-your-business-cited/580757/",
  brightlocal: "https://www.brightlocal.com/learn/ai-google-business-profile-homepage/",
  semrush: "https://www.semrush.com/blog/ai-search-optimization-for-local-businesses/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://example.jp/#organization",
      "name": "例リユース ◯◯駅前店（例）",
      "description": "◯◯市のブランド品・貴金属・時計の買取店です。古物商許可：◯◯県公安委員会 第000000000000号（株式会社例リユース）。金・プラチナは毎営業日10時に更新する1gあたりの買取価格を掲示しています。出張買取は◯◯市内で、ご依頼いただいた品目だけを査定します。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "areaServed": { "@type": "City", "name": "◯◯市" }
    },
    {
      "@type": "Service",
      "name": "金・プラチナの店頭買取",
      "serviceType": "貴金属の買取",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "businessFunction": "http://purl.org/goodrelations/v1#Buy",
        "description": "買取価格＝その日の1gあたりの価格（毎営業日10時更新、税込）×重さ。石・金具など金以外の部分は重さから除きます。査定料・手数料は無料で、査定だけでもお断りできます。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://example.com/#organization",
      "name": "Example Buyers, Main Street",
      "description": "We buy designer bags, watches, gold and silver in Example City. Licensed secondhand dealer, licence No. 000 (Example City). Our gold buy price per gram is updated every business day at 10:00. Home visits are by appointment only, for the items you ask us to see.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Main Street"
      },
      "areaServed": { "@type": "City", "name": "Example City" }
    },
    {
      "@type": "Service",
      "name": "Gold buying in store",
      "serviceType": "Precious metal buying",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "businessFunction": "http://purl.org/goodrelations/v1#Buy",
        "description": "Offer = today's price per gram for the karat (updated every business day at 10:00) x weight. Stones and non-gold parts are weighed out. No appraisal fee; you can decline any offer."
      }
    }
  ]
}`;

const PHP_JA = `// 古物商許可と出張買取のエリアを事業者のノードに足す（値は本文と同じにする）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => '◯◯市'),
    );
    $node['hasCredential'] = array(
        '@type' => 'EducationalOccupationalCredential',
        'name' => '古物商許可（◯◯県公安委員会 第000000000000号）',
        'recognizedBy' => array('@type' => 'GovernmentOrganization', 'name' => '◯◯県公安委員会'),
    );
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add your dealer licence and home-visit area to the business node (same values as the page text)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => 'Example City'),
    );
    $node['hasCredential'] = array(
        '@type' => 'EducationalOccupationalCredential',
        'name' => 'Secondhand dealer licence No. 000 (Example City)',
        'recognizedBy' => array('@type' => 'GovernmentOrganization', 'name' => 'Example City'),
    );
    return $node;
}, 10, 2);`;

export default {
  slug: "buyback-reuse-shop-ai-search",
  targetQueries: [
    "買取店 AI検索対策",
    "リユースショップ LLMO 集客",
    "出張買取 ChatGPT 表示",
    "pawn shop AI search optimization",
    "gold buyer get recommended by ChatGPT",
    "buyback store schema markup",
  ],
  related: ["pricing-page-ai-search", "faq-page-ai-search", "estate-cleanout-junk-removal-ai-search", "agency-reviews-testimonials-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "買取店・リユースショップのAI検索対策：許可・価格・出張買取 | Nurevo",
      description: "買取店・リユースショップのAI検索対策。古物商許可の表示、買取価格の決め方と更新日、本人確認と持ち物、出張買取（訪問購入）のルール、宅配買取を、AIに正しく読ませる書き方と構造化データ・WordPressの手順。",
      h1: "買取店・リユースショップのAI検索対策：古物商許可、買取価格の決め方、出張買取のルールをAIに正しく読ませる手順",
      lead: "買取店・リユースショップのAI検索対策（AEO）でいちばん大事なのは、AIが「この店に売って大丈夫か」「いくらになるか」「何を持っていけばいいか」「家に来てもらえるか、断れるか」に答えられる事実を、サイトに文字で書くことです。具体的には、古物商許可の公安委員会名・許可証番号・名義、品目ごとの買取価格の決め方と更新日時と減額の条件、本人確認で必要な書類、出張買取（法律上の訪問購入）で守ること、宅配買取の流れです。そのうえで、同じ事実をGoogleビジネスプロフィールと構造化データ（Store＋Service）に出します。",
      intro: [
        "作成日：2026年12月9日（JST）。警視庁・神奈川県警・愛知県公安委員会・国民生活センター・消費者庁の資料は、本文のリンク先で2026年12月9日に確認しました。この記事は法的な助言ではありません。古物営業法・特定商取引法の扱いは、営業する都道府県の警察や消費生活センターで確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがあなたの店の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "買取店についてAIに聞かれること",
          paragraphs: [
            "物を売る人は、買う人よりも不安を抱えています。値段の相場がわからず、店の良し悪しも外からは見えません。そのためAIへの質問も「近くの店」だけでなく、「ちゃんとした店か」「どうやって値段が決まるか」「断れるか」に広がります。AIがこれに答えるには、その事実がどこかに文字で書かれている必要があります。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["近くの店", "「◯◯駅の近くでブランドバッグを買い取ってくれる店は？」", "買い取る品目、店の場所、営業時間、予約の要否"],
              ["価格", "「金のネックレスは1gいくらで売れる？」", "価格の決め方（1gあたりの価格×重さ等）、更新日時、手数料、減額の条件"],
              ["信用", "「この買取店はちゃんとした店？」", "古物商許可の公安委員会名・許可証番号・名義、会社情報、口コミ"],
              ["持ち物", "「売りに行くとき、何を持っていけばいい？」", "本人確認書類、18歳未満の扱い、付属品・保証書の有無による違い"],
              ["出張", "「家まで来てもらえる？あとから取り消せる？」", "出張の範囲と依頼の受け方、査定を頼んだ品目以外は勧誘しないこと、クーリング・オフと引渡しの拒絶"],
              ["宅配", "「宅配買取で査定額に納得できなかったら？」", "非対面の本人確認の方法、査定結果の連絡と承諾、返送料"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月9日に、日本語と英語で「買取店 AI検索対策」「pawn shop AI search」などの上位記事を9本読みました（1本は取得できず）。日本語では、[uravationの買取・リユース業のLLMO対策](${SRC.uravation})（2026年8月15日）が、品目別の相場を「幅と更新日」で書く考え方と、古物商許可番号を載せる場所をくわしく扱っています。ただし、出張買取に関わる特定商取引法、本人確認の具体的な方法、構造化データの例、WordPressでの手順はありません。同じサイトの[リサイクル買取店のAI活用ガイド](${SRC.uravationGuide})（2026年9月23日更新）は、投稿や問い合わせ返信にChatGPTを使う話で、AI検索に出るための対策ではありません。[課題解決プラットフォームのMEOの記事](${SRC.meo0120})（2026年12月2日更新）はGoogleビジネスプロフィールと口コミの運用が中心で、AI検索と法律の書き方には触れていません。[ASCIIに載ったクチコレのリリース](${SRC.ascii})（2026年7月30日）は、1社の事例でAIの引用率100%としていますが、測り方は書かれていません。`,
            `英語では、[Texta](${SRC.textaPawn})の質屋と[金の買取店](${SRC.textaGold})のページは同じひな形で、「50件以上の口コミ」などの基準に出典がありません。[Search Engine Journal](${SRC.sej})（2026年7月22日）は、地域のページに事実を詰め、価格の幅を書くことを勧めていますが、業種に合わせた内容ではありません。[Semrush](${SRC.semrush})（2026年7月15日）はJSON-LDの例と自社ツールでの計測を載せていますが、例はスパで、買取の例ではありません。[BrightLocal](${SRC.brightlocal})（2025年10月28日）はGoogleビジネスプロフィールの話です。どの記事にも、買取の許可・本人確認・出張買取のルールをサイトにどう書くか、WordPressでの設定はありません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "まず古物商許可を、法律の決まった形で書く",
          paragraphs: [
            `ホームページを使って古物の取引をする古物商は、ホームページに「氏名又は名称」「許可をした公安委員会の名称」「12桁の許可証の番号」を表示することが決められています（古物営業法第12条第2項）。表示は、商品のページごとに書くほか、トップページか、トップページからリンクしたページに書く方法も認められていますが、著しく小さい文字や分かりにくい位置は表示と認められません。[神奈川県警察：ホームページを利用した取引（2025年11月13日更新）](${SRC.kanagawa})。警視庁は、個人の場合は屋号だけでなく本人の氏名を書くこと、消費者の目につきやすい箇所に明瞭に書くことを説明しています。[警視庁：古物商許可申請](${SRC.mpdShinsei})・[警視庁：令和6年4月1日施行の改正](${SRC.mpdR6})`,
            `ホームページで売買の申込みを受ける場合は、そのURLを公安委員会に届け出ます（売買の申込みの誘引をしていないホームページは届出の対象外）。届け出た古物商は、公安委員会のサイトで氏名・URL・許可番号が公表されます。[神奈川県警察](${SRC.kanagawa})。愛知県公安委員会は、掲載されるまでに時間がかかること、掲載されていなくても直ちに違反ではないこと、掲載は取引の信用までは保証しないことを断っています。[愛知県公安委員会：ホームページを利用して取引を行う古物商（2026年12月3日現在）](${SRC.aichi})。AIやお客様が「本当に許可があるか」を確かめる手がかりになるので、届け出たURLとサイトのURLをそろえておきます。`,
          ],
          table: {
            head: ["書く項目", "書き方の例"],
            rows: [
              ["古物商許可", "◯◯県公安委員会 第000000000000号 株式会社例リユース。12桁の番号と、許可を受けた名義をそのまま書く"],
              ["書く場所", "全ページのフッター、会社概要、買取の流れのページ。画像ではなく文字で書く"],
              ["店舗ごとの情報", "店舗ごとの住所・営業時間・買い取る品目。複数店舗なら店舗ごとのページを作る"],
              ["公表への案内", "公安委員会のサイトに掲載されている場合は、どの公安委員会のページかを書く"],
              ["関係する資格", "鑑定士などの民間の資格は、国の許可とは別のものとして書く"],
            ],
            caption: "書き方の例です。表示の要否や形式は、営業する都道府県の警察で確かめてください。",
          },
        },
        {
          heading: "買取価格は「決め方」「更新日時」「減額の条件」で書く",
          paragraphs: [
            "買取価格は品物の状態や相場で変わるので、すべてを1つの金額で書くことはできません。AIとお客様にとって役に立つのは、「いくらになるか」の答えそのものより、「どうやって決まるか」がわかることです。品目ごとに、次のように書きます。",
          ],
          table: {
            head: ["品目の例", "書くこと"],
            rows: [
              ["金・プラチナ", "1gあたりの買取価格（品位ごと）、更新した日時、税込か、手数料の有無、石や金具を重さから除くか"],
              ["ブランドバッグ・時計", "状態の区分ごとの価格の幅の例、付属品・保証書・箱の有無でどう変わるか、例の日付"],
              ["ゲーム・家電・カメラ", "年式・動作確認・欠品で変わる点、買い取れない物（動作しない物など）"],
              ["着物・骨董など", "値段がつきにくいこともあること、査定だけでも頼めるか"],
              ["共通", "査定料・出張料・キャンセル料・宅配の返送料、支払いの方法（現金・振込）とタイミング"],
            ],
            caption: "金額の相場はこの記事では示しません。自分の店の実際の基準を書いてください。",
          },
          after: [
            "「最大◯円」「どこよりも高く」と書くと、AIがその言葉だけを答えに使うおそれがあります。上限を書く場合は、どの条件のときの金額かを同じ場所に書きます。買取の実績を載せる場合も、日付・状態・付属品を添えると、別のお客様が自分の品物と比べられます。料金ページ全般の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)をご覧ください。",
            `店舗での買取について、国民生活センターは相談が増えていると公表しています（2020年度165件から2025年度937件。2026年度は7月末までで294件、前年同期186件）。そのうえで、店舗での買取はクーリング・オフの対象外だと注意しています。[国民生活センター：店舗での貴金属等の買取（2026年9月2日）](${SRC.kokusenShop})。だからこそ店の側は、「査定だけで断れること」「成約したあとに取り消せるか・いつまでか」を、来店の前に読める場所に書いておくと、お客様の不安とAIの誤った説明を減らせます。`,
          ],
        },
        {
          heading: "本人確認と持ち物を書く",
          paragraphs: [
            `古物商は、古物を買い受けるとき、相手の住所・氏名・職業・年齢を確かめなければなりません。[警視庁：古物商許可申請](${SRC.mpdShinsei})。買い受ける代金の合計が1万円未満のときは原則として免除されますが、バイクやゲームソフトなど免除されない品目があり、2025年10月1日からはエアコンの室外機・電線などが加わりました。[警視庁：古物営業法施行規則の改正](${SRC.mpdKisoku})`,
          ],
          list: [
            "持ち物：本人確認に使える書類の種類と、住所が違うときの扱いを書きます。",
            `18歳未満：警視庁は、非対面の取引では1万円未満でも18歳未満からの買取でないことの確認が必要だと説明しています。[警視庁：非対面取引](${SRC.mpdHitaimen})。店としての18歳未満の扱い（買い取らない、保護者の同意書が必要など）を書きます。`,
            "代理の人が持ち込む場合：家族の物を売るときの扱いを書きます。",
            "付属品：箱・保証書・鑑定書があれば持ってきてほしいことと、なくても査定できることを書きます。",
          ],
        },
        {
          heading: "出張買取は「訪問購入」：書いておくべきルール",
          paragraphs: [
            `お客様の家に行って物を買い取る取引は、特定商取引法の「訪問購入」に当たります。国民生活センターに寄せられた訪問購入の相談は、2023年度8,623件、2024年度7,909件、2025年度7,523件です。「不用品や和服の買取のはずが、貴金属を買い取られた」という事例が紹介されています。[国民生活センター：訪問購入（2026年7月31日更新）](${SRC.kokusenDoorstep})`,
            `消費者庁の資料によると、訪問購入では次のことが決められています。[消費者庁：特定商取引法の訪問購入の資料（広島市掲載、2013年2月 第4版）](${SRC.caaSlides})。資料は施行前のものなので、要点は静岡県と九州経済産業局の事業者向け資料でも確かめました。[静岡県（事業者向け）](${SRC.shizuoka})・[九州経済産業局](${SRC.kyushu})`,
          ],
          table: {
            head: ["決まり", "内容", "サイトに書くこと"],
            rows: [
              ["氏名等の明示", "勧誘の前に、事業者名・購入の勧誘であること・物品の種類を伝える", "訪問するスタッフの名乗り方、社名入りの書面を渡すこと"],
              ["不招請勧誘の禁止", "頼まれていない勧誘をしてはいけない。査定の依頼は、勧誘の依頼には当たらない", "「ご依頼の品目だけを査定し、ほかの品物の売却をおすすめすることはありません」"],
              ["再勧誘の禁止", "断られたら、それ以上勧誘しない", "断っても費用がかからないこと"],
              ["書面の交付", "申込み・契約のときに、品目・価格・クーリング・オフなどを書いた書面を渡す", "書面を渡すこと、書面に何が書いてあるか"],
              ["クーリング・オフ", "書面を受け取った日から8日間は、契約を解除できる", "8日間の数え方と、解除の連絡先"],
              ["引渡しの拒絶", "8日間は品物を渡すことを拒める。事業者はそのことを告げる", "その場で品物を持ち帰るか、8日たってから受け取るかを選べること"],
            ],
            caption: "自動車（二輪を除く）、家電（持ち運びが容易な物を除く）、家具、書籍、有価証券、レコード・CD・DVD・ゲームソフトなどは、訪問購入の規定の対象外の品目です（消費者庁の資料）。対象外でも、サイトにはわかりやすく書くことをおすすめします。",
          },
          after: [
            "出張のページには、出張する地域、依頼の受け方（電話・フォーム・予約）、出張料・キャンセル料、当日の流れ、上の表の「サイトに書くこと」をまとめます。AIが「◯◯市で出張買取を頼める店」を答えるとき、地域と依頼の受け方が書かれていない店は候補にしにくくなります。",
          ],
        },
        {
          heading: "宅配買取は、非対面の本人確認と承諾の流れを書く",
          paragraphs: [
            `宅配買取のように会わずに買い取る場合、本人確認は法律で決められた方法で行います。運転免許証のコピーを送ってもらうだけでは足りず、本人限定受取郵便などの方法が示されています。[警視庁：非対面取引（2026年2月12日更新）](${SRC.mpdHitaimen})・[警視庁：古物商許可申請](${SRC.mpdShinsei})`,
          ],
          list: [
            "申し込みから入金までの流れ（申込み → 箱の送付 → 本人確認 → 査定 → 結果の連絡 → 承諾 → 入金）を順番に書きます。",
            "どの本人確認の方法を使うかと、そのために必要な物を書きます。",
            "査定額に納得できないときの返送料（店の負担か、お客様の負担か）と、返送までの日数を書きます。",
            "連絡がないときに自動で承諾とみなすかどうかを書きます。みなす場合は、その期間を書きます。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールと買取の比較サイトをそろえる",
          list: [
            "店名・住所・電話番号・営業時間・買い取る品目を、サイトとGoogleビジネスプロフィール、買取の比較サイト・予約サイトで同じにします。",
            `Googleビジネスプロフィールの名前に「◯◯駅前 金 ブランド 高価買取」のような地域名やサービス名を足すことは、ガイドラインで認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelines})`,
            "口コミのお願いのしかたには決まりがあります。[口コミ・お客様の声とAI検索](/guide/agency-reviews-testimonials-ai-search/)をご覧ください。AIが店の情報を間違えているときは、[AIが情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)の手順で直します。",
            "遺品整理や不用品回収もしている場合は、家庭のごみを運ぶ許可と古物商許可を分けて書きます。[遺品整理・不用品回収のAI検索対策](/guide/estate-cleanout-junk-removal-ai-search/)",
          ],
        },
        {
          heading: "構造化データ：Store＋Service。PawnShopという型もある",
          paragraphs: [
            `schema.orgには、店舗を表す[Store](${SRC.store})と、その下に[PawnShop](${SRC.pawnShop})という型があります。PawnShopは「個人の持ち物を買い取る、またはそれを担保にお金を貸す店」と定義されているので、買取店にも合います（schema-dts 2.1.0で確認、2026年12月9日）。ただし日本語では「質屋」の意味で受け取られることがあるので、質屋の営業をしていない店は、Storeを使い、description に「買取店」と書くほうが誤解が少なくなります。買取のサービスは Service と Offer で書き、Offer の[businessFunction](${SRC.businessFunction})に「買う」（http://purl.org/goodrelations/v1#Buy）を入れると、販売ではなく買取の申し出であることを表せます。検索エンジンやAIがこの項目をどう使うかは公開されていないので、本文にも同じことを書いておきます。`,
          ],
          code: SCHEMA_JA,
          after: [
            "金の1gあたりの価格のように毎日変わる値は、構造化データに固定の金額で入れず、本文に「何時に更新したか」と一緒に書きます。古い金額が構造化データに残ると、AIが古い値段を答えるおそれがあります。",
          ],
        },
        {
          heading: "WordPressの買取店のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「小売店」を選びます。業種の型は Store になります。PawnShop を使いたい場合は、設定の業種の欄に型の名前を入力できます。",
            "店名・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。",
            "金・プラチナ、ブランド品、時計、出張買取、宅配買取などを「サービス」に登録します（最大20件）。名前・説明・申込みのURLを入れ、説明に「価格の決め方・手数料・断れること」を書きます。サービスは構造化データ（Service）とllms.txtに載ります。",
            "古物商許可（hasCredential）と出張の地域（areaServed）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "許可・持ち物・18歳未満・出張のクーリング・オフ・宅配の返送料の答えを、よくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を買取の流れのページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
            "/llms.txt を開き、品目別の価格・買取の流れ・出張・宅配・会社概要のページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "古物商許可の公安委員会名・12桁の許可証番号・名義が、文字で、目につきやすい場所に書かれている。",
            "ホームページで売買の申込みを受けている場合、届け出たURLとサイトのURLがそろっている。",
            "品目ごとに、価格の決め方・更新日時・減額の条件が書かれている。",
            "「最大◯円」などの上限を書く場合、その条件が同じ場所に書かれている。",
            "査定料・出張料・キャンセル料・返送料と、支払いの方法とタイミングが書かれている。",
            "本人確認の書類、18歳未満の扱い、代理の持ち込みの扱いが書かれている。",
            "出張買取のページに、依頼の品目だけを査定すること、書面、8日間のクーリング・オフ、引渡しの拒絶が書かれている。",
            "店舗での買取では、査定だけで断れることと、成約後の取消しの扱いが書かれている。",
            "宅配買取の流れ、本人確認の方法、承諾のしかたが書かれている。",
            "構造化データが Store（または PawnShop）＋Service で、本文と同じ。llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯駅 ブランドバッグ 買取」「◯◯市 出張買取 金」のような地域＋品目の質問で名前が出るかに加えて、店の名前を入れて「古物商の許可はある？」「金は1gいくら？」「出張で来てもらって断れる？」と聞き、答えがサイトの事実と合っているかを見ます。古い価格を答えていないか、出張していない地域を答えていないかも確かめます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "買取店のAI検索対策は、何から始めればいいですか？", a: "まず、古物商許可の公安委員会名・12桁の許可証番号・名義を、全ページのフッターと会社概要に文字で書きます。次に、品目ごとの価格の決め方・更新日時・減額の条件と、査定料・キャンセル料を書きます。そのうえで、出張・宅配の流れ、Googleビジネスプロフィール、構造化データとllms.txtをそろえます。" },
        { q: "買取価格をサイトに載せると、あとでトラブルになりませんか？", a: "金額だけを載せると、状態や日付が違う品物にも同じ値段がつくと受け取られやすくなります。価格の決め方、更新した日時、状態や付属品による違いを一緒に書けば、AIもお客様も条件つきで読みます。" },
        { q: "古物商許可の番号は、どこに書けばいいですか？", a: "神奈川県警察の説明では、商品のページごとのほか、トップページか、トップページからリンクしたページに書く方法も認められています。著しく小さい文字や分かりにくい位置は表示と認められません。全ページのフッターに文字で書くのが確実です。" },
        { q: "出張買取で、査定を頼まれていない品物をすすめてもいいですか？", a: "消費者庁の資料では、訪問購入では頼まれていない勧誘が禁止されていて、査定の依頼は勧誘の依頼に当たらないとされています。依頼された品目だけを査定することを、サイトにも書いておくと安心です。" },
        { q: "店頭で買い取ったあと、お客様は取り消せますか？", a: "国民生活センターは、店舗での買取はクーリング・オフの対象外だと説明しています。店として成約後の取消しを受けるかどうか、受けるならいつまでかを、来店前に読める場所に書いておくことをおすすめします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、許可・価格の決め方・本人確認・出張と宅配のルールをAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの店のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで品目ごとの買取サービスとよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleとGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Buyback, Resale & Gold-Buying Shops | Nurevo",
      description: "AEO for shops that buy secondhand goods: show your dealer licence, explain how offers are priced and dated, list ID needs, and set out home-visit and mail-in rules.",
      h1: "AI search for buyback and resale shops: getting AI to read your dealer licence, how offers are priced, and your home-visit rules correctly",
      lead: "AI search optimization (AEO) for a shop that buys gold, designer goods or other secondhand items comes down to writing, as text on your own site, the facts AI needs to answer four worries a seller has: is this shop legitimate, how is the price decided, what do I need to bring, and can they come to my home, and can I say no. That means your dealer licence and who issued it, a pricing method per category with the time it was last updated and what lowers an offer, the ID you must check, the rules you follow on home visits, and how mail-in buying works. Then publish the same facts in your Google Business Profile and in structured data (Store with Service).",
      intro: [
        "Written December 9, 2026 (JST). The legal examples come from Japan, where we checked police, consumer centre and consumer agency pages on December 9, 2026. Rules for secondhand dealers, precious-metal buyers and home-visit purchases differ by country, state and city, so check the ones that apply where you trade. This article is not legal advice.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What sellers ask AI about buyback shops",
          paragraphs: [
            "Someone selling is usually more anxious than someone buying. They do not know what their item is worth, and they cannot tell a fair shop from an unfair one from the outside. So the questions they put to AI go beyond \"near me\" to \"is this shop legitimate\", \"how do they price it\" and \"can I walk away\". AI can only answer those if the facts are written somewhere it can read.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs from you"],
            rows: [
              ["Nearby", "\"Who buys designer bags near [station]?\"", "Categories you buy, location, hours, whether you need an appointment"],
              ["Price", "\"How much per gram for a gold necklace?\"", "Pricing method (price per gram x weight, etc.), when it was updated, fees, what lowers an offer"],
              ["Trust", "\"Is this gold buyer legit?\"", "Dealer licence, issuing authority and number, company details, reviews"],
              ["What to bring", "\"What do I need to sell jewellery?\"", "Accepted ID, your policy on minors, how boxes and papers change an offer"],
              ["Home visit", "\"Can they come to my house, and can I cancel later?\"", "Area and how to book, that you only appraise what was asked, cancellation rights"],
              ["Mail-in", "\"What if I don't accept a mail-in offer?\"", "How you verify identity at a distance, how offers are accepted, return shipping"],
            ],
            caption: "The example questions illustrate this article. They are not measured question frequencies.",
          },
        },
        {
          heading: "What the top articles cover, and what they leave out",
          paragraphs: [
            `On December 9, 2026 we read nine top articles in Japanese and English for searches such as \"pawn shop AI search\" (one more could not be fetched). In English, [Texta's pawn shop](${SRC.textaPawn}) and [gold buyer](${SRC.textaGold}) pages share one template and give thresholds such as \"50 verified reviews\" with no source. [Search Engine Journal](${SRC.sej}) (July 22, 2026) makes a useful case for fact-dense location pages and published price ranges, but it is not written for buyers of secondhand goods. [Semrush](${SRC.semrush}) (July 15, 2026) includes a JSON-LD example and tracking with its own tool, but the example is a spa. [BrightLocal](${SRC.brightlocal}) (October 28, 2025) is about Google Business Profile.`,
            `In Japanese, [Uravation's guide for buyback shops](${SRC.uravation}) (August 15, 2026) is the strongest: it suggests writing price ranges with an update date and placing the licence number carefully. It does not cover home-visit purchase rules, identity checks in practice, structured data examples or WordPress. The other Japanese pages we read are about using ChatGPT for posts, about Google Business Profile, or a press release with one unexplained \"100%\" citation figure. None of the nine explains how to write licensing, ID checks and home-visit rules on your site, or how to set them up in WordPress. This article fills those gaps.`,
          ],
        },
        {
          heading: "Show your dealer licence the way the rules ask",
          paragraphs: [
            `Japan's example is precise. A secondhand dealer trading through a website must show its name, the public safety commission that issued its licence, and the 12-digit licence number on the site (Article 12(2) of the Secondhand Articles Dealer Act). Kanagawa police say this can be on each product page, or on the top page or a page linked from it, but text that is tiny or hard to find does not count. [Kanagawa Prefectural Police (updated November 13, 2025)](${SRC.kanagawa}). Tokyo police add that an individual must use their own name, not only a trading name, and that the display must be clear where consumers will see it. [Tokyo Metropolitan Police Department](${SRC.mpdShinsei})`,
            `Dealers who accept offers through a website also register its URL, and the commission then publishes their name, URL and licence number. Aichi's commission notes that listing takes time, that an unlisted dealer is not automatically breaking the law, and that a listing does not vouch for a dealer's trustworthiness. [Aichi Public Safety Commission (as of December 3, 2026)](${SRC.aichi}). Wherever you trade, the lesson carries over: if a public register of licensed dealers exists, make sure your name and website match it, because that is what AI and sellers can check.`,
          ],
          table: {
            head: ["What to write", "Example"],
            rows: [
              ["Licence", "Licensed secondhand dealer, [authority], licence No. 000, held by Example Buyers LLC. Write the number and legal name exactly"],
              ["Where", "Every page footer, the about page and the how-it-works page, as text rather than an image"],
              ["Each location", "Address, hours and categories bought, with a page per location if you have several"],
              ["Public register", "If you appear on a public list of licensed dealers, say which one"],
              ["Other credentials", "Present private certifications (gemologist, appraiser) as separate from a government licence"],
            ],
            caption: "Examples only. Check what your local rules require you to display and how.",
          },
        },
        {
          heading: "Write offers as a method, a timestamp and what lowers them",
          paragraphs: [
            "Offers depend on condition and on the market, so you cannot publish a single price for everything. What helps AI and sellers is not a number but knowing how the number is reached. Write it per category:",
          ],
          table: {
            head: ["Category", "What to write"],
            rows: [
              ["Gold, platinum, silver", "Buy price per gram by purity, when it was last updated, whether fees apply, whether stones and clasps are weighed out"],
              ["Designer bags, watches", "Example ranges by condition grade with a date, how box, papers and accessories change an offer"],
              ["Games, electronics, cameras", "What model year, working condition and missing parts change; what you cannot buy"],
              ["Kimono, antiques, collectibles", "That some items may not get an offer, and whether you appraise for free"],
              ["All categories", "Appraisal, home-visit, cancellation and return-shipping fees; how and when you pay"],
            ],
            caption: "We do not quote market prices here. Write your own shop's actual rules.",
          },
          after: [
            "Phrases such as \"up to $X\" or \"we pay the most\" tend to be repeated by AI without their conditions. If you publish a maximum, put the conditions right next to it. If you show past purchases, add the date, condition and accessories so another seller can compare. For pricing pages in general, see [how to write a pricing page for AI](/guide/pricing-page-ai-search/).",
            `Japan's National Consumer Affairs Center reports a rise in complaints about in-store buying of jewellery and precious metals, from 165 in fiscal 2020 to 937 in fiscal 2025 (294 by the end of July 2026, against 186 a year earlier), and reminds sellers that in-store sales have no cooling-off period. [National Consumer Affairs Center of Japan (September 2, 2026)](${SRC.kokusenShop}). That is a reason to state, before a seller arrives, that they can decline any offer, and whether and until when they can undo a completed sale.`,
          ],
        },
        {
          heading: "Write your ID requirements and what to bring",
          paragraphs: [
            `In Japan a dealer buying secondhand goods must confirm the seller's address, name, occupation and age. [Tokyo Metropolitan Police Department](${SRC.mpdShinsei}). Purchases under 10,000 yen are generally exempt, but not for listed items such as motorcycles and video games, and from October 1, 2025 air-conditioner outdoor units and electric cable were added. [Tokyo Metropolitan Police Department, regulation changes](${SRC.mpdKisoku}). Your rules may differ, but sellers everywhere want the same answers:`,
          ],
          list: [
            "Which ID documents you accept, and what happens if the address on them is out of date.",
            `Minors: Tokyo police say that for remote purchases, even under 10,000 yen, you must confirm the seller is not under 18. [Tokyo Metropolitan Police Department, remote transactions](${SRC.mpdHitaimen}). Say what your shop does (does not buy, or needs a parent's consent).`,
            "Selling on behalf of a family member: what you need.",
            "Boxes, papers and certificates: ask sellers to bring them, and say you can still appraise without them.",
          ],
        },
        {
          heading: "Home-visit buying: the rules worth publishing",
          paragraphs: [
            `In Japan, buying goods at a consumer's home is a regulated \"home-visit purchase\" under the Act on Specified Commercial Transactions. The National Consumer Affairs Center received 8,623 consultations about it in fiscal 2023, 7,909 in fiscal 2024 and 7,523 in fiscal 2025, including cases where a buyer came for unwanted items or kimono and left with the seller's gold. [National Consumer Affairs Center of Japan (updated July 31, 2026)](${SRC.kokusenDoorstep})`,
            `The Consumer Affairs Agency's guidance sets out the rules below. [Consumer Affairs Agency slides (4th edition, February 2013, hosted by Hiroshima City)](${SRC.caaSlides}). Because that document predates the rules taking effect, we checked the key points against current guidance from [Shizuoka Prefecture](${SRC.shizuoka}) and the [Kyushu Bureau of Economy, Trade and Industry](${SRC.kyushu}). Even where these exact rules do not apply, publishing the same commitments answers what sellers ask.`,
          ],
          table: {
            head: ["Rule (Japan)", "What it says", "What to write on your site"],
            rows: [
              ["Identify yourself", "State your company, that you are there to buy, and the type of goods before any pitch", "How staff introduce themselves, and that you hand over a document with your company name"],
              ["No unsolicited offers", "Do not solicit purchases the consumer did not ask for. A request for an appraisal is not a request to be solicited", "\"We appraise only the items you asked about and will not ask to buy anything else\""],
              ["No repeat pitches", "Stop once the consumer says no", "That saying no costs nothing"],
              ["Written documents", "Give written terms listing items, price and cancellation rights", "That you give written terms, and what they contain"],
              ["Cooling-off", "The consumer can cancel within 8 days of receiving the written terms", "How the 8 days are counted and where to send a cancellation"],
              ["Right to keep the goods", "For those 8 days the consumer may refuse to hand the goods over, and you must tell them so", "That the seller can let you take the item now or hand it over after 8 days"],
            ],
            caption: "In Japan, cars (other than motorcycles), home appliances (other than easily portable ones), furniture, books, securities, and records, CDs, DVDs and games are outside these home-visit rules (Consumer Affairs Agency). Being clear on your site still helps.",
          },
          after: [
            "On your home-visit page, put the area you cover, how to book (phone, form, appointment), any visit or cancellation fee, what happens on the day, and the right-hand column of the table above. When AI answers \"who will come to my home to buy gold in [city]\", a shop that does not state its area and booking method is hard to suggest.",
          ],
        },
        {
          heading: "Mail-in buying: explain remote ID checks and how offers are accepted",
          paragraphs: [
            `When you buy without meeting the seller, identity checks have to use accepted remote methods. Tokyo police say that simply receiving a copy of a driving licence is not enough, and list methods such as restricted-delivery mail to the named person. [Tokyo Metropolitan Police Department, remote transactions (updated February 12, 2026)](${SRC.mpdHitaimen})`,
          ],
          list: [
            "Lay out each step in order: request, shipping kit, ID check, appraisal, offer, acceptance, payment.",
            "Say which ID method you use and what the seller needs for it.",
            "Say who pays return shipping if the seller declines, and how long a return takes.",
            "Say whether silence counts as acceptance, and if so after how long.",
          ],
        },
        {
          heading: "Match your Google Business Profile and marketplace listings",
          list: [
            "Keep name, address, phone, hours and categories bought identical on your site, Google Business Profile and any buyback comparison or booking sites.",
            `Adding keywords like \"Cash for Gold - Best Prices\" to your business name breaks Google's guidelines. [Google Business Profile guidelines](${SRC.gbpGuidelinesEn})`,
            "There are rules on how you may ask for reviews. See [reviews and testimonials for AI search](/guide/agency-reviews-testimonials-ai-search/). If AI gets your details wrong, follow [how to fix wrong business information in AI answers](/guide/fix-business-listings-ai-search/).",
            "If you also do house clearances, describe each licence for what it covers. See [AI search for junk removal and estate clean-outs](/guide/estate-cleanout-junk-removal-ai-search/).",
          ],
        },
        {
          heading: "Structured data: Store with Service, and the PawnShop type",
          paragraphs: [
            `schema.org has [Store](${SRC.store}) and, beneath it, [PawnShop](${SRC.pawnShop}), defined as a shop that will buy, or lend money against the security of, personal possessions, so it fits a buyback shop (checked in schema-dts 2.1.0 on December 9, 2026). If you do not make pawn loans and \"pawn shop\" would mislead your customers, use Store and say \"we buy\" in the description. Describe each buying service as a Service with an Offer, and set the Offer's [businessFunction](${SRC.businessFunction}) to Buy (http://purl.org/goodrelations/v1#Buy) to signal that you are offering to buy, not sell. How search engines and AI use that property is not published, so say the same thing in the page text.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Do not put a fixed amount in structured data for a value that changes daily, such as gold per gram. Write it in the page text with its update time. An old price left in structured data can be repeated by AI.",
          ],
        },
        {
          heading: "Setting it up on a WordPress buyback shop site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (no duplicate structured data).`,
            "In the setup wizard, choose Retail shop. The business type becomes Store. To use PawnShop instead, type it into the business type setting.",
            "Enter name, address, phone and hours exactly as on Google Business Profile.",
            "Add gold and platinum, designer goods, watches, home-visit buying and mail-in buying as Services (up to 20). Give each a name, description and booking URL, and use the description for the pricing method, fees and the right to decline. Services are published as structured data (Service) and in llms.txt.",
            "There is no field for your licence (hasCredential) or home-visit area (areaServed), so add them with the webmcp_canary_business_node filter below, using the same values as the page. If Yoast SEO or a similar plugin already outputs these, its values take precedence.",
            "Enter FAQ answers on licence, ID, minors, home-visit cancellation and return shipping, then place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your how-it-works page. See [writing FAQ pages for AI](/guide/faq-page-ai-search/).",
            "Open /llms.txt and confirm your price, how-it-works, home-visit, mail-in and about pages are listed. Run the diagnosis on the AEO score screen and fix what it reports.",
          ],
          code: PHP_EN,
          after: [
            "On other platforms the checks are the same. Put your URL into the [free check](/check), no sign-up required, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Your licence, issuing authority, number and legal name are written as text where people will see them.",
            "If you take offers online and register your website, the registered URL matches your site.",
            "Each category has a pricing method, an update time and what lowers an offer.",
            "Any \"up to\" figure has its conditions right beside it.",
            "Appraisal, visit, cancellation and return-shipping fees, and how and when you pay, are written down.",
            "Accepted ID, your policy on minors and selling for someone else are explained.",
            "Your home-visit page says you appraise only what was asked, gives written terms, and explains cooling-off and the right to keep the goods.",
            "For in-store sales, you say sellers can decline any offer and whether a sale can be undone.",
            "Mail-in steps, the remote ID method and how offers are accepted are explained.",
            "Structured data is Store (or PawnShop) with Service and matches the page, and llms.txt lists the main pages. [What is llms.txt](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once your pages are in order, ask AI what sellers would ask. Check whether you are named for questions such as \"sell designer bag near [station]\" or \"gold buyer home visit [city]\", and ask with your name, such as \"Is this shop licensed?\", \"How much per gram for gold?\" or \"Can I say no after a home appraisal?\", to see whether the answers match your site. Watch for old prices and for areas you do not visit.",
            "AI answers change between runs, so ask the same questions several times, spread over time, and keep a record. Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your name) are put to Perplexity, and the plugin records whether the answers named you or cited your site. The Pro plan (from $99/month) adds AI visibility measurement in beta, with competitor comparison and history (currently on Perplexity). Both sample answers rather than observing every response. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a buyback shop start with AI search?", a: "First, write your dealer licence, issuing authority, number and legal name in every page footer and on your about page, as text. Then write a pricing method per category with its update time, what lowers an offer, and your fees. After that, explain home-visit and mail-in buying, match your Google Business Profile, and publish structured data and llms.txt." },
        { q: "Won't publishing buy prices cause disputes?", a: "A bare number invites people to expect it for any item on any day. With the method, the update time and how condition and accessories change an offer next to it, both AI and sellers read the price with its conditions." },
        { q: "Where should our licence number go?", a: "In Japan, Kanagawa police accept it on each product page, or on the top page or a page linked from it, but not in tiny or hidden text. Putting it as text in every page footer is the safest choice anywhere." },
        { q: "On a home visit, can we offer to buy items the seller did not mention?", a: "Under Japan's home-visit purchase rules, unsolicited offers are banned and an appraisal request does not count as asking to be solicited. Saying on your site that you appraise only what was asked reassures sellers wherever you trade." },
        { q: "Can a seller cancel after selling in store?", a: "In Japan, in-store sales have no cooling-off period, according to the National Consumer Affairs Center. Decide whether you allow a sale to be undone and for how long, and say so where sellers will read it before they come in." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee ChatGPT recommends us?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your licence, pricing method, ID rules and home-visit and mail-in terms easy for AI to read, and keep checking whether you appear and whether the answers are correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your buying services and FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
