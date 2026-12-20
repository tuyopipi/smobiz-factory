// Content page: AI search (AEO) for smartphone repair shops (スマホ修理店). Industry page.
// Angle: the questions people ask AI about a phone repair shop are not only "near me"
// but "is it legal / registered?", "will my data survive?", "what part do you use and
// what will my iPhone show afterwards?", "what warranty do I keep?". The page shows
// how a shop writes those facts so AI can answer without guessing, and why this
// matters more for repair shops: Google Ads does not allow third-party hardware repair
// services, so organic pages, the Business Profile and AI answers are the main way in.
// Separate from online-shop-ai-search (EC), local-business-schema-seo-plugins (schema
// in general), pricing-page-ai-search (price pages in general) and the unmerged
// auto-repair-shop-ai-search (cars).
//
// Written 2026-12-20 8時 (JST). Nurevo AEO facts from the plugin source (0.9.2):
// setup wizard card "Retail shop" (小売店, type Store); the business type field
// (業種（schema.org型）) takes a schema.org type name; Services up to 20
// (WEBMCP_CANARY_MAX_SERVICES), each with name, duration, price, currency, category,
// booking URL and description, published as Service + Offer + ReserveAction and an
// llms.txt line; webmcp_canary_business_node filter. Free monthly check: three
// questions to Perplexity built from type and area, never the name. Pro measurement
// (beta) on Perplexity. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
// schema-dts 2.1.0 (checked 2026-12-20): MobilePhoneStore and ElectronicsStore are
// Store subtypes; the only *Repair types are AutoRepair and MotorcycleRepair, so there
// is no dedicated type for phone repair.
//
// Outside facts and where they were read (2026-12-20):
// - 総務省 端末機器に関する基準認証制度（8 登録修理業者制度）: 電気通信事業法の改正
//   （平成26年6月11日 法律第63号）、平成27年4月1日施行。修理業者は総務大臣の登録を
//   「受けることができます」。登録のない修理は「登録修理業者制度に基づかない修理」。
//   性能が変わった場合は新たな認定等か接続の検査を受けない限り回線に接続して使用できない。
//   登録修理業者は元の表示と同一の表示を付すことができる（様式第19号、場所の制限なし）。
//   「登録修理業者の登録情報」を掲載。電波法の制度にもまたがる。
// - 総務省 平成28年版情報通信白書（無線設備の信頼性確保）: 平成27年4月に関係省令を施行。
// - Google Ads policy "Third-party consumer technical support" (answer 13527027):
//   not allowed for third-party providers; examples include hardware repair services.
// - Apple "iPhone Parts and Service History" (102658, published 2026-10-22): iOS 15.2+,
//   Settings > General > About; Genuine / Unknown / Unverified / Used; iPhone 12 and
//   later: battery, display, logic board, cameras; iPhone 11: battery and display.
//   Repairs by Independent Repair Providers are not covered by Apple's warranty or
//   AppleCare plans, but might be covered by the provider's own repair warranty.
// - Apple "About genuine iPhone displays" (103256, 2026-10-22): an Unknown part might
//   affect the trade-in value; nongenuine displays may affect True Tone, brightness, colour.
// - Apple Independent Repair Provider program (irp-program): out-of-warranty iPhone and
//   Mac repair; Apple-certified technicians; applications currently from US businesses.
// - FTC consumer alert 2022-07-07: voiding a warranty for using an independent shop
//   "may be breaking the law"; companies may refuse coverage for damage caused by
//   third-party parts or services.
// - Google "AI features and your website": no special optimisation or schema needed.
// Not read (permission not granted in time): tele.soumu.go.jp repairer page, the
// registered-repairer PDF, Apple's Japanese support page. So the page does not state
// what columns the registration list has or whether registration is per model.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  soumu: "https://www.soumu.go.jp/main_sosiki/joho_tsusin/tanmatu/index.html",
  soumuWp: "https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h28/html/nc263330.html",
  adsPolicy: "https://support.google.com/adspolicy/answer/13527027",
  appleParts: "https://support.apple.com/en-us/102658",
  appleDisplay: "https://support.apple.com/en-us/103256",
  appleIrp: "https://support.apple.com/irp-program",
  ftc: "https://consumer.ftc.gov/consumer-alerts/2022/07/ftc-says-companies-warranty-restrictions-were-illegal",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  gbpGuidelinesJa: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelines: "https://support.google.com/business/answer/3038177",
  uravation: "https://uravation.com/llmo/sumaho-pc-shuri-llmo-taisaku/",
  kuchikomi: "https://www.techno-edge.net/release/prtimes2/20260918/24638.html",
  allabout: "https://news.allabout.co.jp/articles/o/95422/",
  appllio: "https://appllio.com/iphone-repair-thirdparty-vendor",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/?p=29451",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/handyman-and-assembly/phone-or-tablet-repair",
  ranktracker: "https://www.ranktracker.com/blog/smartphone-repair-seo",
  rankai: "https://rankai.ai/blog/cell-phone-repair-seo-company-guide",
  webtonic: "https://www.webtonic.io/blog/phone-tech-retail-local-seo-statistics",
  repairdesk: "https://blog.repairdesk.co/2024/12/06/get-your-repair-shop-noticed-on-google-with-products-nearby",
  sagnik: "https://sagnikbhattacharya.com/blog/phone-repair-shop-local-search-trade-ins",
  jobber: "https://www.getjobber.com/academy/how-do-i-get-my-business-to-appear-in-ai/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobilePhoneStore",
      "@id": "https://example.jp/#organization",
      "name": "例スマホ修理 ◯◯駅前店（例）",
      "description": "◯◯駅前のスマートフォン修理店です。総務省の登録修理業者です（登録の内容は総務省の登録情報で確かめられます）。画面とバッテリーの交換は予約なら当日30〜60分。データは消さずに修理します（症状によっては消える場合があり、事前にお伝えします）。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3 ◯◯ビル2階"
      },
      "openingHours": "Mo-Su 10:00-20:00",
      "knowsAbout": ["iPhoneの画面交換", "iPhoneのバッテリー交換", "Androidの画面交換", "水没したスマートフォンの診断"]
    },
    {
      "@type": "Service",
      "name": "iPhone 13 画面交換（互換パネル）",
      "serviceType": "スマートフォンの画面交換",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "互換の画面パネルを使います。交換後、iPhoneの「部品と修理の履歴」には純正でない部品として表示されることがあります。修理後90日間の店舗保証つき。所要時間の目安は40分。",
      "offers": {
        "@type": "Offer",
        "price": "16500",
        "priceCurrency": "JPY"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobilePhoneStore",
      "@id": "https://example.com/#organization",
      "name": "Example Phone Repair - Main Street (example)",
      "description": "Independent phone repair shop on Main Street. Screen and battery replacements usually take 30-60 minutes with a booking. We repair without wiping your phone; if a repair could erase data, we tell you before we start. We are not an Apple Authorized Service Provider.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "CA",
        "addressLocality": "Example City",
        "streetAddress": "123 Main St"
      },
      "openingHours": "Mo-Sa 10:00-19:00",
      "knowsAbout": ["iPhone screen replacement", "iPhone battery replacement", "Samsung Galaxy screen repair", "Water damage diagnosis"]
    },
    {
      "@type": "Service",
      "name": "iPhone 13 screen replacement (aftermarket panel)",
      "serviceType": "Phone screen replacement",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Uses an aftermarket display panel. After the repair, the iPhone's Parts and Service History may show the display as an Unknown part. 90-day shop warranty. Usually about 40 minutes.",
      "offers": {
        "@type": "Offer",
        "price": "129",
        "priceCurrency": "USD"
      }
    }
  ]
}`;

const PHP_JA = `// 扱う修理の種類と対応エリアを店のノードに足す（値は本文と同じにする）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['knowsAbout'] = array('iPhoneの画面交換', 'iPhoneのバッテリー交換', 'Androidの画面交換', '水没したスマートフォンの診断');
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => '◯◯市'),
    );
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add the repair types you handle and the area you serve (same values as the page text)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['knowsAbout'] = array('iPhone screen replacement', 'iPhone battery replacement', 'Samsung Galaxy screen repair', 'Water damage diagnosis');
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => 'Example City'),
    );
    return $node;
}, 10, 2);`;

export default {
  slug: "smartphone-repair-shop-ai-search",
  targetQueries: [
    "スマホ修理店 AI検索対策",
    "iPhone修理店 ChatGPT 表示 集客",
    "スマホ修理 LLMO MEO",
    "phone repair shop AI search optimization",
    "how to get a phone repair shop recommended by ChatGPT",
    "cell phone repair shop schema markup",
  ],
  related: ["local-business-schema-seo-plugins", "pricing-page-ai-search", "faq-page-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility", "appear-in-chatgpt"],
  locales: {
    ja: {
      title: "スマホ修理店のAI検索対策：登録・部品・データ・保証の書き方 | Nurevo",
      description: "スマホ修理店のAI検索対策。総務省の登録修理業者かどうか、使う部品とiPhoneの表示、データの扱い、店の保証、機種ごとの料金と時間を、構造化データとWordPressの手順つきで解説します。",
      h1: "スマホ修理店のAI検索対策：登録修理業者・部品・データ・保証をAIに正しく読ませる手順",
      lead: "スマホ修理店のAI検索対策で大切なのは、「近くで直せる店」として名前が出ることに加えて、AIに聞かれる不安の質問に、店のサイトの文で答えられるようにしておくことです。総務省の登録修理業者かどうか、使う部品が純正か互換か（iPhoneの設定画面に何と表示されうるか）、データは消えるのか、店の保証は何日で何が対象か、機種ごとの料金と所要時間を、ページ本文とGoogleビジネスプロフィールと構造化データに同じ言葉で書きます。第三者のハードウェア修理はGoogle広告に出せないため、修理店にとっては、サイトとプロフィールの事実がAIと検索からの主な入口になります。",
      intro: [
        "作成日：2026年12月20日（JST）。総務省・Google・Appleの情報は、本文に記したリンク先で2026年12月20日に確かめたものです。Appleのサポートページは英語版で確かめました。この記事は法的な助言ではありません。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがあなたの店の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "スマホ修理でAIに聞かれること",
          paragraphs: [
            "画面が割れた人やバッテリーが持たなくなった人は、AIに「近くで今日直せる店」を聞くだけでなく、「非正規の店で直しても大丈夫？」「データは消える？」「直したあとに『不明な部品』と出るのはなぜ？」と、修理の前の不安も聞きます。AIがこれに店の名前を挙げて答えられるのは、その店のサイトなどに、答えにあたる事実が文字で書かれているときです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["場所と時間", "「◯◯駅の近くで、今日iPhoneの画面を直せる店は？」", "住所・営業時間・予約なしで受け付けるか・当日の所要時間・受付の締め切り"],
              ["料金", "「iPhone 13の画面交換はいくら？」", "機種ごと・修理内容ごと・部品の種類ごとの税込料金、診断料・キャンセル料"],
              ["安全と法律", "「非正規店で直すのは違法？登録修理業者って何？」", "登録修理業者かどうか、登録の内容を確かめられる場所"],
              ["部品", "「純正部品？直したあとiPhoneに何か表示される？」", "使う部品の種類（純正・互換・中古）と、iPhoneの表示が変わりうること"],
              ["データ", "「修理でデータは消える？バックアップは必要？」", "データを消さずに直す修理と消えうる修理、預かる前の確認、中身を見ない方針"],
              ["保証", "「修理後に壊れたら？Appleの保証はどうなる？」", "店の保証の期間と対象、メーカーの保証との関係"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月20日に、日本語と英語で「スマホ修理店 AI検索対策」「phone repair shop AI search」などの上位記事を12本読みました。日本語では、[uravationのスマホ・パソコン修理店の記事](${SRC.uravation})（2026年9月1日）が、料金表を列に分けて書く考え方と登録修理業者・データの扱いに触れていて、一番近い内容です。ただし、構造化データのコードとWordPressでの手順はなく、iPhoneの部品の表示や保証の書き方は扱っていません。[口コミロボのプレスリリース](${SRC.kuchikomi})（2026年9月18日）はGoogle広告の制限を理由に口コミ集めをすすめる製品の案内です。[All Aboutの記事](${SRC.allabout})（2025年6月7日）と[アプリオの記事](${SRC.appllio})（2019年5月28日）は利用者向けの店の選び方で、店がサイトに何を書くかは書いていません。[GMOの記事](${SRC.koukoku})（2026年11月26日更新）は地域の店全般のAI対策で、数字の多くに出典がありません。`,
            `英語では、[Texta](${SRC.texta})（2025年3月）が口コミの数や評価の目安を挙げていますが、出典がありません。[Ranktracker](${SRC.ranktracker})（2025年6月17日）と[RankAI](${SRC.rankai})は地域SEOの手順が中心で、構造化データは型の名前だけです。[Webtonic](${SRC.webtonic})（2026年10月9日更新）は統計のまとめで、出典のない数字が混ざっています。[RepairDesk](${SRC.repairdesk})（2024年12月）はGoogleの在庫表示の案内、[Sagnik Bhattacharya](${SRC.sagnik})（2026年10月28日）は修理ページと口コミの頼み方が具体的ですが英国向け、[Jobber](${SRC.jobber})（2026年12月11日更新）は地域の事業全般の話です。どの記事にも、登録や部品の表示や保証という修理店ならではの質問への答え方、構造化データの例、WordPressの手順、正しく答えているかの確かめ方がそろっていません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "修理店は広告に頼れない：サイトとプロフィールの事実が入口になる",
          paragraphs: [
            `Google広告のポリシーでは、第三者が提供する消費者向けのテクニカルサポートの広告は認められておらず、例として「ハードウェアの修理サービス」が挙がっています（[Google広告のポリシー：第三者による消費者向けテクニカルサポート](${SRC.adsPolicy})）。メーカーの正規の修理窓口ではない修理店は、検索広告で「iPhone 修理」の上に出るという手が使いにくいということです。`,
            `そのぶん、通常の検索結果・Googleマップ・AIの回答で、店の事実が正しく読まれていることが大切になります。Googleは、AIによる概要やAIモードに出るために特別な最適化や特別な構造化データは必要ないとしています（[Google：AI機能とウェブサイト](${SRC.googleAi})）。やることは、お客様の質問の答えをページに書き、同じ事実をプロフィールと構造化データにそろえることです。`,
          ],
        },
        {
          heading: "登録修理業者かどうかを、正しい言葉で書く",
          paragraphs: [
            `日本では、電気通信事業法の改正（平成26年法律第63号）で登録修理業者制度ができ、2015年4月1日に施行されました。スマートフォンなどの修理業者は、修理の方法などが基準に合えば、総務大臣の登録を「受けることができます」。登録は任意で、登録のない修理は「登録修理業者制度に基づかない修理」とされます。修理で性能が変わった場合は、新たに認定を受けるなどしない限り回線につないで使えない、とも書かれています。登録修理業者は、決められた方法で修理し確認した端末に、元の端末についていた技術基準適合の表示と同じ表示をつけることができます。制度は電波法にもまたがっています。[総務省：端末機器に関する基準認証制度（登録修理業者制度）](${SRC.soumu})、[平成28年版情報通信白書](${SRC.soumuWp})`,
            `総務省のページには「登録修理業者の登録情報」が載っています。AIに「登録している店？」と聞かれたときのために、店のサイトには次のように書きます。`,
          ],
          list: [
            "登録している店：「当店は総務省の登録修理業者です」と書き、登録の内容（登録の名前・番号など、総務省の登録情報に載っている事実）と、総務省の登録情報へのリンクを添えます。登録の名前が店名と違う（運営会社の名前など）なら、その関係も書きます。",
            "登録していない店：無理に触れなくてもかまいませんが、聞かれたときの答えをよくある質問に用意しておくと、AIがあいまいに推測しにくくなります。「登録修理業者ではありません」と事実を書き、どんな修理をしているかを説明します。",
            "書かないこと：「総務省認定」「国の認可店」のように、登録を認定や許可のように見せる言葉は使いません。登録は修理の方法などの基準に合っていることの登録で、店の品質を国が保証するものではありません。",
          ],
        },
        {
          heading: "使う部品と、iPhoneに出る表示を先に伝える",
          paragraphs: [
            `iOS 15.2以降のiPhoneでは、設定の「一般」の情報画面に「部品と修理の履歴」が出ることがあります（英語表示では Settings > General > About の Parts and Service History）。Appleのページによると、iPhone 12以降ではバッテリー・ディスプレイ・ロジックボード・カメラ、iPhone 11ではバッテリーとディスプレイが対象で、純正の部品と手順で直したものは「Genuine」、純正でない部品に替えたときなどは「Unknown」と表示されます。ほかに使用済み（Used）・未確認（Unverified）の表示もあります。[Apple：iPhoneの部品と修理の履歴](${SRC.appleParts})`,
            `Appleは、純正でないディスプレイではTrue Toneや明るさ・色に問題が出ることがあり、Unknownの部品は下取り価格に影響しうるとしています。[Apple：純正のiPhoneディスプレイについて](${SRC.appleDisplay}) お客様が修理のあとにこの表示を見て驚かないように、そしてAIに「直したあと何と出る？」と聞かれても正しく答えられるように、料金表とよくある質問に部品の種類と表示の可能性を書きます。`,
          ],
          table: {
            head: ["部品の種類", "サイトに書くこと"],
            rows: [
              ["純正部品", "どこから手に入れた部品か（書ける範囲で）、iPhoneの表示がどうなるかは機種と修理の手順で変わること"],
              ["互換部品", "純正でないこと、iPhoneの「部品と修理の履歴」に純正でない部品として表示されうること、純正との違い（わかっている範囲で）"],
              ["中古・取り外し部品", "別の端末から外した部品であること、表示が「Used」などになりうること"],
            ],
            caption: "表示の名前と対象の部品は、Appleのページ（2026年10月22日公開の版）で確かめたものです。機種やiOSで変わることがあるので、公開のたびに確かめてください。",
          },
        },
        {
          heading: "保証：メーカーの保証との関係と、店の保証を分けて書く",
          paragraphs: [
            `Appleは、Appleと正規サービスプロバイダの修理はAppleの保証の対象で、独立系修理業者（Independent Repair Provider）の修理はAppleの保証やAppleCareの対象外、ただしその業者自身の修理保証の対象になりうる、と書いています。[Apple：iPhoneの部品と修理の履歴](${SRC.appleParts}) なお、独立系修理業者のプログラムへの申し込みは、Appleのページでは現在、米国の事業者が対象とされています。[Apple：Independent Repair Provider program](${SRC.appleIrp})`,
            "このため、修理店のサイトでは次の2つを分けて書きます。1つ目は、店の保証の期間・対象（同じ部品の不具合など）・対象外（落下や水没など）・受け方。2つ目は、メーカーの保証期間中の端末やAppleCareに入っている端末は、メーカーの窓口での修理のほうが向いている場合があることです。正規の窓口ではない店が、メーカーの保証が続くかのように書くのは避けます。",
          ],
        },
        {
          heading: "データの扱いを書く",
          list: [
            "データを消さずに直す修理（画面・バッテリーなど）と、初期化やデータが消えるおそれがある修理（基板の修理、水没、ロジックボードの交換など、店が実際にそうなる修理）を分けて書きます。",
            "消えるおそれがある場合は、作業の前に伝えて同意をもらうことを書きます。",
            "修理の前のバックアップのすすめと、パスコードを預かるかどうか、預かる場合の扱い、写真などの中身を見ない方針（実際にしていることだけ）を書きます。",
            "データの復旧を受けるかどうかと、その料金・成功しなかったときの料金を書きます。",
          ],
        },
        {
          heading: "料金表は「機種×修理内容×部品×時間」で書く",
          paragraphs: [
            "AIが料金を答えるときに困るのは、「画面交換 ◯◯円〜」のように、機種も部品の種類もわからない書き方です。料金表は機種ごとに、修理内容・部品の種類・税込の料金・所要時間の目安・店の保証の日数を1行に書きます。日本では、お客様に示す料金は税込で書きます。",
          ],
          table: {
            head: ["機種", "修理内容", "部品", "料金（税込）", "所要時間", "店の保証"],
            rows: [
              ["iPhone 13", "画面交換", "互換パネル", "16,500円（例）", "約40分", "90日"],
              ["iPhone 13", "バッテリー交換", "互換バッテリー", "8,800円（例）", "約30分", "180日"],
              ["Galaxy S23", "画面交換", "取り寄せ", "見積もり（例）", "部品の到着から約2時間", "90日"],
            ],
            caption: "料金・時間・保証の値は、表の書き方を示すための例です。実際の料金ではありません。",
          },
          after: [
            "表の下に、診断料・見積もりだけのときの料金・修理できなかったときの料金・郵送修理の送料を書きます。料金が変わったら、表と更新日をすぐに直します。古い料金がAIの答えに残るのを防ぐため、同じ料金を別のページに何度も書かず、料金表のページにまとめてリンクします。料金ページ全般の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)をご覧ください。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールとポータルの情報をそろえる",
          list: [
            `Googleビジネスプロフィールの名前は、看板どおりの店名にします。「iPhone修理 ◯◯駅 即日」のような言葉を名前に足すことは、ガイドラインで認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelinesJa})`,
            "営業時間・受付の締め切り・予約なしの受け付け・郵送修理の有無を、サイトと同じにします。祝日や年末年始の営業も、決まったら両方に書きます。",
            "修理の予約サイトや地域の店の一覧に載っている場合は、店名・住所・電話番号・扱う機種を、サイトと同じ表記にします。ずれを直す手順は[掲載先の情報の直し方](/guide/fix-business-listings-ai-search)をご覧ください。",
            "口コミの返信では、修理の内容と、保証の受け方などの事実を短く書きます。口コミをお願いするときに、謝礼と引き換えにしたり、よい評価だけを頼んだりしないでください。",
          ],
        },
        {
          heading: "構造化データ：MobilePhoneStore（またはLocalBusiness）＋修理ごとのService",
          paragraphs: [
            "schema.orgには、スマホ修理だけの型はありません（修理の型は自動車とバイクのものだけです。schema-dts 2.1.0で確認）。端末や付属品も売っている店は、店の型として MobilePhoneStore（Storeの仲間）を、修理だけの店は LocalBusiness を使い、修理の内容ごとに Service と料金の Offer を書くのがわかりやすい形です。説明文には、登録・データ・正規の窓口かどうかなど、AIが間違えやすい事実を最初に書きます。",
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データの説明文と料金は、ページの本文と同じにします。本文にない料金や「登録」の言葉を構造化データだけに書くことはしません。",
          ],
        },
        {
          heading: "WordPressのスマホ修理店のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「小売店」を選び、端末も売る店なら、設定画面の「業種（schema.org型）」に MobilePhoneStore と入れます。修理だけの店は LocalBusiness と入れます。この欄には schema.org の型の名前を入れられ、その型で出力されます。",
            "店名・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明文の最初に、登録修理業者かどうか・データの扱い・当日の修理の目安を書きます。",
            "「iPhone 13 画面交換（互換パネル）」のように、機種・修理内容・部品の種類がわかる名前で、修理を「サービス」に登録します（最大20件）。所要時間・料金・通貨・予約のURL・説明（部品と表示・店の保証）を入れると、構造化データ（ServiceとOffer、予約の操作）とllms.txtに載ります。20件を超える機種は、よく聞かれる修理だけを登録し、残りは料金表のページに書きます。",
            "扱う修理の種類（knowsAbout）と対応エリア（areaServed）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "「登録修理業者ですか」「データは消えますか」「直したあとiPhoneに何と表示されますか」「店の保証は」「メーカーの保証は」の答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金表のページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search)をご覧ください。",
            "/llms.txt を開き、料金表・よくある質問・アクセスのページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "トップページか店の紹介に、登録修理業者かどうかが正しい言葉で書かれ、登録している店は総務省の登録情報へのリンクがある。",
            "「認定」「認可」など、登録を別のものに見せる言葉がない。",
            "料金表が機種×修理内容×部品の種類で分かれ、税込の料金・所要時間・店の保証の日数がある。",
            "診断料・修理できなかったときの料金・郵送修理の送料が書かれている。",
            "使う部品の種類と、iPhoneの「部品と修理の履歴」の表示が変わりうることが書かれている。",
            "データを消さずに直す修理と、消えうる修理が分けて書かれ、作業前に確認することが書かれている。",
            "店の保証の期間・対象・対象外・受け方が書かれ、メーカーの保証が続くかのような書き方がない。",
            "営業時間・受付の締め切り・予約なしの受け付けが、サイトとGoogleビジネスプロフィールで同じ。",
            "構造化データが MobilePhoneStore（または LocalBusiness）＋修理ごとの Service で、本文と同じ料金になっている。",
            "llms.txtに料金表・よくある質問・アクセスのページが載っている。[llms.txtとは](/guide/llms-txt)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯駅 iPhone 画面修理 当日」のような地域＋修理の質問で名前が出るかに加えて、店の名前を入れて「ここは登録修理業者？」「iPhone 13の画面交換はいくら？」「データは消える？」「保証は何日？」と聞き、答えがサイトと合っているかを見ます。特に、互換部品を使う店が「純正部品で修理」と答えられていないか、登録していない店が「登録修理業者」と答えられていないかは必ず確かめます。間違っていたら、どのページのどの文が元になったかを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "スマホ修理店のAI検索対策は、何から始めればいいですか？", a: "まず、機種×修理内容×部品の種類で分けた税込の料金表を作り、所要時間と店の保証の日数を同じ行に書きます。次に、登録修理業者かどうか・データの扱い・部品と表示の答えをよくある質問に書き、同じ事実をGoogleビジネスプロフィールと構造化データにそろえます。" },
        { q: "登録修理業者でない店がスマホを修理するのは違法ですか？", a: "総務省のページでは、登録は修理業者が「受けることができる」ものとされ、登録のない修理は「登録修理業者制度に基づかない修理」とされています。ただし、修理で性能が変わった場合は、新たに認定を受けるなどしない限り回線につないで使えない、とも書かれています。自店の修理がどう扱われるかは、総務省のページと専門家に確かめてください。" },
        { q: "互換部品を使っていることを書くと、お客様が減りませんか？", a: "iPhoneでは、修理のあとに設定の「部品と修理の履歴」に純正でない部品として表示されることがあり、お客様は修理のあとで気づきます。先に書いておけば、料金と部品を比べて選んでもらえ、AIにも正しく答えてもらえます。純正と互換の両方を扱うなら、両方の料金を並べて書くのがわかりやすい方法です。" },
        { q: "店で修理すると、Appleの保証はなくなりますか？", a: "Appleは、独立系修理業者の修理はAppleの保証やAppleCareの対象外で、業者自身の修理保証の対象になりうると書いています。店のサイトでは、店の保証の内容をはっきり書き、メーカーの保証期間中の端末はメーカーの窓口が向いている場合があることも書いておくと、AIもお客様も誤解しにくくなります。" },
        { q: "構造化データの型は何にすればいいですか？", a: "schema.orgにはスマホ修理だけの型はありません。端末や付属品も売る店は MobilePhoneStore、修理だけの店は LocalBusiness を使い、修理の内容ごとに Service と料金の Offer を書くのがわかりやすい形です。値はページの本文と同じにします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、登録・部品・データ・保証・料金と時間をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの修理店のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで店の情報・修理ごとの料金・よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの、iPhone・AppleCare・True ToneはApple Inc.の、GalaxyはSamsung Electronicsの商標です。Uravation、口コミロボ、All About、アプリオ、GMO、Texta、Ranktracker、RankAI、Webtonic、RepairDesk、Jobber、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Phone Repair Shops: Parts, Data, Warranty | Nurevo",
      description: "AEO for phone repair shops: state which parts you use and what the iPhone will show, how you handle data, your own warranty and prices by model, so AI answers correctly.",
      h1: "AI search for phone repair shops: getting AI to read your parts, data handling, warranty and prices correctly",
      lead: "AI search optimization (AEO) for a phone repair shop is about more than appearing for \"phone repair near me\". People also ask AI the worried questions they have before handing over a phone: is an independent shop safe, will I lose my data, which part will you use and what will my iPhone say afterwards, what warranty do I keep? Answer those on your own site, in plain sentences: the type of part (genuine, aftermarket or used) and that the iPhone's Parts and Service History may flag it, which repairs keep data and which can erase it, your own warranty period and what it covers, and prices and repair times by model. Then keep the same facts in your Google Business Profile and structured data. Because Google Ads does not allow third-party hardware repair services, these organic facts are the main way into search and AI answers for an independent shop.",
      intro: [
        "Written on December 20, 2026 (JST). We read the Google, Apple and FTC pages linked below on December 20, 2026. This article is not legal advice; repair rules differ by country and state, so check the ones that apply to you.",
        "AI answers change from day to day and with how a question is asked. These steps make your shop's facts easy for AI to read correctly. They do not guarantee that AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about phone repair shops",
          paragraphs: [
            "Someone with a cracked screen or a battery that dies by lunchtime does not only ask AI where to get it fixed today. They also ask whether an independent shop is a good idea, whether their photos will survive, and why their iPhone now says \"Unknown Part\". AI can name your shop in those answers only when the facts it needs are written down somewhere, ideally on your own site.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Place and time", "\"Where near Main Street can I get an iPhone screen fixed today?\"", "Address, hours, whether walk-ins are accepted, same-day repair times, last drop-off time"],
              ["Price", "\"How much is an iPhone 13 screen replacement?\"", "Price by model, by repair and by part type; diagnostic and cancellation fees"],
              ["Trust", "\"Is it safe to use an independent repair shop?\"", "Who you are, training, whether you are an Apple Authorized Service Provider or an Independent Repair Provider, or neither"],
              ["Parts", "\"Do you use genuine parts? Will my iPhone show a warning?\"", "Part type (genuine, aftermarket, used) and that the iPhone's parts history may change"],
              ["Data", "\"Will I lose my data? Do I need a backup?\"", "Which repairs keep data and which can erase it, what you check first, your no-browsing policy"],
              ["Warranty", "\"What if it breaks again? What happens to my Apple warranty?\"", "Your own warranty period and scope, and how it relates to the manufacturer's"],
            ],
            caption: "The example questions illustrate this article. They are not a measurement of how often people ask them.",
          },
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 20, 2026 we read 12 top-ranking articles in English and Japanese for searches such as \"phone repair shop AI search\". In English, [Texta](${SRC.texta}) (March 2025) gives review-count and star-rating targets without a source. [Ranktracker](${SRC.ranktracker}) (June 17, 2025) and [RankAI](${SRC.rankai}) cover local SEO steps and name schema types without showing markup. [Webtonic](${SRC.webtonic}) (updated October 9, 2026) collects statistics, some of them unsourced. [RepairDesk](${SRC.repairdesk}) (December 2024) explains Google's in-store product listings. [Sagnik Bhattacharya](${SRC.sagnik}) (October 28, 2026) is the most concrete on repair pages and asking for reviews, with a UK focus. [Jobber](${SRC.jobber}) (updated December 11, 2026) covers local businesses in general.`,
            `In Japanese, [Uravation](${SRC.uravation}) (September 1, 2026) comes closest: it splits the price table into columns and mentions Japan's registered repairer scheme and data handling, but has no markup or WordPress steps and does not cover parts history or warranty wording. The others are a product press release, consumer guides on choosing a shop, and a general local-business article. None of the 12 brings together the answers a repair shop specifically needs (parts and what the phone will show, data, warranty), a structured data example, WordPress steps and a way to check whether AI gets it right. This article fills those gaps.`,
          ],
        },
        {
          heading: "Why ads won't carry you: your site and profile are the way in",
          paragraphs: [
            `Google Ads policy does not allow ads for consumer technical support offered by third-party providers, and it lists hardware repair services among the examples ([Google Ads policy: Third-party consumer technical support](${SRC.adsPolicy})). For an independent shop, buying the top spot for \"iPhone repair\" is largely off the table.`,
            `That makes it more important that organic results, Google Maps and AI answers read your facts correctly. Google says there are no extra requirements or special structured data needed to appear in AI Overviews or AI Mode ([Google: AI features and your website](${SRC.googleAi})). The work is to write the answers to your customers' questions on your pages and keep the same facts in your profile and markup.`,
          ],
        },
        {
          heading: "Say exactly what you are: authorized, Independent Repair Provider, or independent",
          paragraphs: [
            `Apple distinguishes three routes. Repairs by Apple and Apple Authorized Service Providers are covered by Apple's warranty. Repairs by Independent Repair Providers are not covered by Apple's warranty or AppleCare plans, but might be covered by the provider's own repair warranty ([Apple: iPhone Parts and Service History](${SRC.appleParts})). The Independent Repair Provider program is for out-of-warranty iPhone and Mac repair, requires Apple-certified technicians for repairs with genuine parts, and Apple's page says it currently accepts applications from businesses in the United States ([Apple: Independent Repair Provider program](${SRC.appleIrp})). Many shops are in none of these programs.`,
            "Write the one that is true for you in a single sentence on your home page and About page, and use the program's name only if you are in it. If you are fully independent, say so plainly and describe your training and experience instead. In Japan, also say whether you are a registered repairer under the Ministry of Internal Affairs and Communications scheme, and use the word \"registered\", not \"certified\" or \"approved\".",
          ],
        },
        {
          heading: "Name the part type, and what the iPhone will show",
          paragraphs: [
            `On iOS 15.2 and later, Settings > General > About can show a Parts and Service History section. According to Apple, on iPhone 12 and later it covers the battery, display, logic board and cameras, and on iPhone 11 the battery and display. Parts replaced with genuine parts and processes show as Genuine; a nongenuine part, or one that is not working as expected, can show as Unknown. There are also Used and Unverified labels. [Apple: iPhone Parts and Service History](${SRC.appleParts})`,
            `Apple also says a nongenuine display may cause problems such as True Tone not working correctly or brightness and colour issues, and that an Unknown part might affect trade-in value ([Apple: About genuine iPhone displays](${SRC.appleDisplay})). Put the part type and this possible label in your price table and FAQ, so customers are not surprised and AI can answer \"what will my phone show after the repair?\" correctly.`,
          ],
          table: {
            head: ["Part type", "What to write"],
            rows: [
              ["Genuine", "Where the part comes from (as far as you can say), and that what the iPhone shows depends on the model and the repair process"],
              ["Aftermarket", "That it is not genuine, that Parts and Service History may list it as an Unknown part, and the known differences"],
              ["Used or reclaimed", "That it was taken from another device, and that it may show as Used"],
            ],
            caption: "Labels and covered parts were checked on Apple's page (version published October 22, 2026). They can change with models and iOS versions, so re-check before you publish.",
          },
        },
        {
          heading: "Warranty: keep yours separate from the manufacturer's",
          paragraphs: [
            `Write two things separately. First, your own warranty: how long it lasts, what it covers (for example, a fault in the part you fitted), what it does not cover (drops, liquid) and how to claim. Second, how your repair relates to the manufacturer's warranty. Apple states that Independent Repair Provider repairs are not covered by Apple's warranty or AppleCare; do not imply otherwise. In the US, the FTC has said that companies that void a warranty for choosing an independent shop \"may be breaking the law\", while companies may refuse coverage for damage caused by third-party parts or services ([FTC consumer alert, July 7, 2022](${SRC.ftc})). That is a statement about manufacturers' conduct, not a promise you can make on their behalf, so link to it rather than paraphrasing it as a guarantee.`,
            "It is also honest, and helpful, to say that a phone still under the manufacturer's warranty or AppleCare may be better served by the manufacturer for a covered fault.",
          ],
        },
        {
          heading: "Explain how you handle data",
          list: [
            "Separate repairs that normally keep data (screens, batteries) from repairs that can erase it (board-level work, liquid damage, or whichever repairs actually carry that risk in your shop).",
            "Say that when a repair could erase data, you tell the customer and get their agreement before you start.",
            "Recommend a backup before the repair, say whether you ask for the passcode and how you handle it, and state your no-browsing policy (only what you actually do).",
            "Say whether you offer data recovery, what it costs, and what you charge if it does not succeed.",
          ],
        },
        {
          heading: "Build the price table by model, repair, part and time",
          paragraphs: [
            "AI struggles with prices written as \"screen repair from $X\", with no model and no part type. Give each model its own rows: the repair, the part type, the price, the usual repair time and your warranty period, on one line.",
          ],
          table: {
            head: ["Model", "Repair", "Part", "Price", "Time", "Shop warranty"],
            rows: [
              ["iPhone 13", "Screen replacement", "Aftermarket panel", "$129 (example)", "About 40 min", "90 days"],
              ["iPhone 13", "Battery replacement", "Aftermarket battery", "$69 (example)", "About 30 min", "180 days"],
              ["Galaxy S23", "Screen replacement", "Ordered in", "Quote (example)", "About 2 hours after the part arrives", "90 days"],
            ],
            caption: "Prices, times and warranty periods illustrate the format only. They are not real prices.",
          },
          after: [
            "Under the table, state the diagnostic fee, what you charge for a quote only or when a repair cannot be done, and mail-in shipping costs. When a price changes, update the table and its date at once. Keep prices in one place and link to it, rather than repeating them across pages where old figures linger. For price pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search).",
          ],
        },
        {
          heading: "Keep your Google Business Profile and listings in line",
          list: [
            `Use your real-world shop name in your Google Business Profile. Adding phrases such as \"iPhone Repair Same Day\" to the name is not allowed by the guidelines. [Google: Guidelines for representing your business](${SRC.gbpGuidelines})`,
            "Match hours, last drop-off time, walk-in policy and mail-in service between your site and profile, including holiday hours as soon as you set them.",
            "If you appear on booking sites or local directories, match the name, address, phone and models you handle to your site. For the steps, see [how to fix business listings](/guide/fix-business-listings-ai-search).",
            "In review replies, state the repair and facts such as how to use your warranty, briefly. When asking for reviews, do not offer anything in exchange and do not ask only happy customers.",
          ],
        },
        {
          heading: "Structured data: MobilePhoneStore (or LocalBusiness) plus a Service per repair",
          paragraphs: [
            "schema.org has no type just for phone repair (its only repair types are for cars and motorcycles; checked in schema-dts 2.1.0). If you also sell phones or accessories, use MobilePhoneStore (a kind of Store) for the shop; if you only repair, use LocalBusiness. Then describe each repair as a Service with an Offer for the price. Put the facts AI most often gets wrong (your status, data handling) at the start of the description.",
          ],
          code: SCHEMA_EN,
          after: [
            "Keep the descriptions and prices in your markup identical to the page text. Never put a price or a programme name in the markup that the page does not show.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit can stay on; structured data is not duplicated.`,
            "In the setup wizard, choose \"Retail shop\". If you also sell devices, enter MobilePhoneStore in the \"Business type (schema.org type)\" setting; if you only repair, enter LocalBusiness. The field takes a schema.org type name and the business is published as that type.",
            "Enter the shop name, address, phone and hours exactly as in your Google Business Profile. Start the description with your status, how you handle data and typical same-day times.",
            "Add each repair as a Service with a name that shows the model, repair and part type, such as \"iPhone 13 screen replacement (aftermarket panel)\" (up to 20). With duration, price, currency, booking URL and a description (part, possible label, warranty), it is published as structured data (Service, Offer and a booking action) and in llms.txt. If you handle more than 20, add the most-asked repairs and keep the rest in the price table.",
            "There is no field for repair types (knowsAbout) or service area (areaServed), so add them with the webmcp_canary_business_node filter below, using the same values as the page text. If Yoast SEO or a similar plugin is active, values it already outputs take precedence.",
            "Add FAQ answers for \"Are you authorized?\", \"Will I lose my data?\", \"What will my iPhone show afterwards?\", \"What is your warranty?\" and \"What about my manufacturer's warranty?\", and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your price page. See [AI search for FAQ pages](/guide/faq-page-ai-search).",
            "Open /llms.txt and check that the price, FAQ and directions pages are listed. Run the diagnosis on the AEO score screen and fix what it flags.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress the checks are the same. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Your home or About page states in one sentence whether you are an authorized provider, an Independent Repair Provider or independent, using programme names only if you are in them.",
            "No wording suggests an approval or certification you do not have.",
            "The price table is split by model, repair and part type, with price, time and warranty period.",
            "Diagnostic fees, no-fix charges and mail-in shipping are stated.",
            "The part type and the possible change in the iPhone's Parts and Service History are stated.",
            "Repairs that keep data and repairs that can erase it are separated, and you say you check before you start.",
            "Your warranty's period, scope, exclusions and claim process are stated, with nothing implying the manufacturer's warranty continues.",
            "Hours, last drop-off and walk-in policy match between your site and Google Business Profile.",
            "Structured data is MobilePhoneStore (or LocalBusiness) plus a Service per repair, with the same prices as the page.",
            "llms.txt lists your price, FAQ and directions pages. [What llms.txt is](/guide/llms-txt)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions your customers would. Check whether your name appears for area-plus-repair questions such as \"iPhone screen repair same day near Main Street\", then ask with your shop's name: \"Is this shop an Apple authorized provider?\", \"How much is an iPhone 13 screen?\", \"Will I lose my data?\", \"How long is the warranty?\". Compare each answer with your site. Above all, check that AI does not say you use genuine parts if you use aftermarket ones, or call you authorized if you are not. When an answer is wrong, find the page and sentence it came from and fix it.",
            "AI answers vary from one run to the next, so repeat the same questions over time and keep a record. Nurevo AEO's Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appears. The Pro plan (from $99/month) adds AI visibility measurement in beta, with competitor comparison and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a phone repair shop start with AI search?", a: "Start with a price table split by model, repair and part type, with the repair time and your warranty period on the same line. Then answer the questions about your status, data and parts in an FAQ, and keep the same facts in your Google Business Profile and structured data." },
        { q: "Should we say we use aftermarket parts? Won't that put customers off?", a: "On iPhone, the Parts and Service History may list a nongenuine part as Unknown after the repair, so customers find out anyway. Saying it up front lets them choose between price and part type, and lets AI answer correctly. If you offer both genuine and aftermarket parts, list both prices side by side." },
        { q: "Does a repair at our shop void the customer's Apple warranty?", a: "Apple says repairs by Independent Repair Providers are not covered by Apple's warranty or AppleCare, but may be covered by the provider's own warranty. In the US, the FTC has said that voiding a warranty just for using an independent shop may be illegal, while damage caused by third-party parts or service may be refused. Do not promise anything about the manufacturer's warranty; state your own warranty clearly and link to the official pages." },
        { q: "Do we need to join Apple's Independent Repair Provider program?", a: "No, but if you are in it, say so, because it is one of the facts AI uses to answer trust questions. Apple's page says the program is for out-of-warranty iPhone and Mac repair with Apple-certified technicians and currently accepts applications from US businesses." },
        { q: "Which schema.org type should we use?", a: "There is no type just for phone repair. Use MobilePhoneStore if you also sell devices or accessories, LocalBusiness if you only repair, and describe each repair as a Service with an Offer for the price. Keep the values identical to the page text." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee ChatGPT recommends our shop?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your status, parts, data handling, warranty, prices and times easy for AI to read, and keep checking whether it is mentioned and correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your repair shop's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your shop details, prices per repair and FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. iPhone, AppleCare and True Tone are trademarks of Apple Inc., and Galaxy of Samsung Electronics. Uravation, Texta, Ranktracker, RankAI, Webtonic, RepairDesk, Jobber, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
