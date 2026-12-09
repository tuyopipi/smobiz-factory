// Content page (industry): AI search (AEO) for home-visit care providers in
// Japan's long-term care insurance - 訪問介護事業所 (home help: 身体介護・生活援助・
// 通院等乗降介助) and 居宅介護支援事業所 (care-management offices whose care managers
// write care plans). Angle: the conditional questions families, hospital
// discharge staff and care managers ask AI ("a home help agency in X ward that
// can come on Sunday mornings", "a care-management office taking new clients"),
// answered with the facts a provider already has to publish since April 2025
// (重要事項 on a website or the MHLW 公表 system) plus the ones it does not:
// weekday/time-slot availability with a date, the 通常の事業の実施地域 in towns,
// what is inside and outside insurance, staff counts, and for care-management
// offices the 公正中立性 figures and 介護予防支援 designation.
// Kept apart from nursing-care-facility-ai-search (residential homes: fees,
// admission conditions, vacancies), lifetime-support-guarantor-service-ai-search
// (guarantor businesses), recruiting-page-ai-search (hiring), and the 訪問看護
// (medical home nursing) topic, which is not covered here.
//
// Written 2026-12-09 8時 (JST).
//
// Nurevo facts (plugin 0.9.2 readme / includes/setup-wizard.php, as in
// lifetime-support-guarantor-service-ai-search): wizard card "その他" (Other)
// leaves the type empty and publishes LocalBusiness when address, phone or
// hours are set; services (Service + Offer, also listed in llms.txt); FAQ block
// / [nurevo_faq]; filter webmcp_canary_llms_txt_lines; the plugin does not
// output areaServed; free monthly check: three questions to Perplexity built
// from business type and area, never the name; Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-09):
// - 豊明市 研修資料「掲示における重要事項説明書のWeb掲載について」(令和7年度): from
//   令和7年4月1日, 重要事項 (運営規程の概要, 勤務体制, 事故発生時の対応, 苦情処理の体制,
//   第三者評価の実施状況 etc.) on 法人のホームページ等 or 介護サービス情報公表システム;
//   if web posting cannot be confirmed 「運営基準違反として指導の対象」; the paper
//   notice / 備え付け in the office still applies.
// - 静岡市 資料 ⑤「書面掲示」規制の見直し: 令和7年4月1日, all providers, 「法人のホーム
//   ページ等又は介護サービス情報公表システム」; in the 公表 system, upload under
//   「事業所の特色」→「法令・通知書等で「書面掲示」を求めている事項の一覧」.
// - 厚労省「「介護サービス情報の公表」制度の施行について」(最終改正 令和8年8月14日):
//   重要事項 to be posted on the web in principle; publishing them in 本システム
//   「当該掲載を行ったとみなして差し支えない」; report target = providers paid more
//   than 100万円 in 介護報酬 in the year before the plan's base date (not a posting
//   exemption; not stated in the copy).
// - 介護サービス情報公表システム 記入要領「居宅介護支援」: items incl. 介護予防支援の
//   指定, 生活保護法の介護機関指定, 主な利用交通手段, ケアプランデータ連携システムの
//   利用登録, 通常時に提供する地域, 提供している日時, 加算状況, 1人当たり利用者数,
//   「ケアマネジメントの公正中立性の確保」 (前6ヶ月: 訪問介護・通所介護・地域密着型通所
//   介護・福祉用具貸与 ratio and same-provider share, top 3), キャンセル料.
// - 介護給付費分科会 第182回 (R2.8.19) 資料2: 老計10号 (平成12年3月17日): 身体介護 =
//   「利用者の身体に直接接触して行われるサービス等」(入浴・排せつ・食事介助), 生活援助 =
//   「身体介護以外で、利用者が日常生活を営むことを支援するサービス」(調理・洗濯・掃除),
//   通院等乗降介助.
// - 京都市「令和6年度介護報酬改定について」: 居宅介護支援事業所 can be designated for
//   介護予防支援 (令和6年4月1日施行).
// - 介護サービス情報公表システム「サービスにかかる利用料」: 1割 (一定以上所得者 2割又は3割).
// - schema-dts 2.1.0 type list (2026-12-09): no type for home care / home help /
//   care management; HomeAndConstructionBusiness is building trades; Nursing is
//   a MedicalSpecialty.
// Not stated (not verified): whether 居宅介護支援 has a copayment, the 2024
// change to the 前6か月 explanation duty, 取扱件数 limits, 特定事業所加算 rules,
// 老振発76号 (what is outside 生活援助), market size and staffing statistics.
// Top articles (see PR): uravation 訪問・通所介護LLMO (2026-10-07), uravation 介護施設
// (2026-08-01, upd 09-05), 仁頼 (2026-04-14, upd 11-27), エックスサーバー (2026-01-15),
// キャククル (upd 2023-09-23), サングローブ 訪問看護 (upd 2026-07-24), StockSun (no date) /
// Homecare Boost research (2026-05), care.com post (2026-04-14), ChatGPT post
// (2026-05-07), AI Overview post (2026-04-07), Bili AI (2026-03-11), Sagapixel
// (upd 2026-02-27). trakkr.ai could not be fetched.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  toyoake: "https://www.city.toyoake.lg.jp/secure/26317/2.webkeisai.pdf",
  shizuokaCity: "https://www.city.shizuoka.lg.jp/documents/2983/ss_1-3-2-5~7.pdf",
  kouhyouNotice: "https://www.mhlw.go.jp/content/12300000/001738741.pdf",
  kisaiKyotaku: "https://www.kaigokensaku.mhlw.go.jp/kisaiyoryo/023.html",
  kaigokensaku: "https://www.kaigokensaku.mhlw.go.jp/",
  fee: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html",
  rokei10: "https://www.mhlw.go.jp/content/12300000/000660330.pdf",
  kyoto: "https://www.city.kyoto.lg.jp/hokenfukushi/cmsfiles/contents/0000330/330970/8_R6kaigohosyuukaitei.pdf",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  localBusiness: "https://schema.org/LocalBusiness",
  service: "https://schema.org/Service",
  uravationHome: "https://uravation.com/llmo/houmon-kaigo-day-service-llmo-taisaku/",
  uravationFacility: "https://uravation.com/llmo/kaigo-shisetsu-llmo-taisaku/",
  jinrai: "https://jinrai.co.jp/blog/kaigo-homepage-shukyaku/",
  xserver: "https://www.xserver.ne.jp/bizhp/nursing-homepage/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/service/nursing/visiting-care/",
  sungrove: "https://www.sungrove.co.jp/visit-nursing-marketing/",
  hcbResearch: "https://hcb-website.vercel.app/research/home-care-ai-search-visibility",
  hcbCarecom: "https://hcb-website.vercel.app/posts/care-com-dominates-home-care-ai-answers",
  hcbChatgpt: "https://hcb-website.vercel.app/posts/can-your-agency-show-up-in-chatgpt",
  hcbOverview: "https://hcb-website.vercel.app/posts/google-ai-overview-home-care-search",
  bili: "https://bili-ai-nextjsnl-p.netlify.app/blog/how-home-health-care-agencies-can-show-up-in-ai-search-results",
  sagapixel: "https://sagapixel.com/home-care-marketing-agency/seo/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例ヘルパーステーション（例）",
      "description": "◯◯市◯◯区・◯◯区を中心に、介護保険の訪問介護（身体介護・生活援助・通院等乗降介助）を行う事業所です。提供時間は毎日7時〜21時（年末年始を含む）。新しいご利用の受け入れ状況は、曜日・時間帯ごとに「受け入れ状況」のページで毎週月曜に更新しています。介護保険外の家事代行・付き添いは、料金を分けて料金表に載せています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "areaServed": ["◯◯市◯◯区", "◯◯市◯◯区"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市◯◯区",
        "streetAddress": "◯◯町1-2-3"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    {
      "@type": "Service",
      "name": "訪問介護（介護保険）",
      "serviceType": "訪問介護",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": ["◯◯市◯◯区", "◯◯市◯◯区"],
      "description": "身体介護（入浴・排せつ・食事の介助など）、生活援助（調理・洗濯・掃除など）、通院等乗降介助。利用者負担は介護保険の負担割合（1割・2割・3割）によります。営業時間は相談・契約の受付時間で、サービスの提供時間とは異なります。"
    },
    {
      "@type": "Service",
      "name": "介護保険外の家事代行・付き添い（自費）",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "3300",
        "priceCurrency": "JPY",
        "description": "1時間あたり（税込）。介護保険のサービスとは別の契約です。交通費は料金表のとおり。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Home Help Station",
      "description": "A home help agency serving North Ward and East Ward of Example City under long-term care insurance: personal care, help with housework and help getting in and out of a vehicle for medical visits. Visits run every day from 7:00 to 21:00, including the New Year holidays. Which weekdays and time slots can take new clients is shown on our availability page, updated every Monday. Private (non-insurance) housework and escort services are priced separately in our fee table.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "areaServed": ["North Ward, Example City", "East Ward, Example City"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    {
      "@type": "Service",
      "name": "Home help under long-term care insurance",
      "serviceType": "Home help",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": ["North Ward, Example City", "East Ward, Example City"],
      "description": "Personal care (bathing, toileting, eating), help with daily living (cooking, laundry, cleaning) and help getting in and out of a vehicle for medical visits. The client's share follows their insurance co-payment rate. Opening hours are for enquiries and contracts, not visit hours."
    },
    {
      "@type": "Service",
      "name": "Private housework and escort service (not covered by insurance)",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "25",
        "priceCurrency": "USD",
        "description": "Per hour. A separate contract from the insured service. Travel costs as shown in the fee table."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 受け入れ状況・対応地域・重要事項・公表システムのページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## ご利用の相談の前に（ケアマネジャー・ご家族向け）';
    $lines[] = '';
    $lines[] = '- [新しいご利用の受け入れ状況（曜日・時間帯ごと、毎週月曜更新）](https://example.jp/availability/)';
    $lines[] = '- [対応地域（町名まで）と、地域外の相談](https://example.jp/area/)';
    $lines[] = '- [できること・できないこと（介護保険と自費のサービス）](https://example.jp/services/)';
    $lines[] = '- [重要事項説明書・運営規程の概要（PDF）](https://example.jp/juyo-jiko.pdf)';
    $lines[] = '- [介護サービス情報公表システムの当事業所のページ](https://www.kaigokensaku.mhlw.go.jp/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the availability, service area, key terms and public register pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Before you ask about a new client (for care managers and families)';
    $lines[] = '';
    $lines[] = '- [Which weekdays and time slots can take new clients (updated every Monday)](https://example.com/availability/)';
    $lines[] = '- [Service area, down to neighbourhood, and requests from outside it](https://example.com/area/)';
    $lines[] = '- [What we can and cannot do (insured and private services)](https://example.com/services/)';
    $lines[] = '- [Statement of key terms and summary of operating rules (PDF)](https://example.com/key-terms.pdf)';
    $lines[] = '- [Our entry on the government care service register](https://www.kaigokensaku.mhlw.go.jp/)';
    return $lines;
});`;

export default {
  slug: "home-care-agency-ai-search",
  targetQueries: [
    "訪問介護 AI検索対策",
    "居宅介護支援事業所 ホームページ ChatGPT",
    "訪問介護 事業所 集客 ケアマネ",
    "home care agency AI search",
    "home care agency ChatGPT visibility",
    "home help agency schema markup",
  ],
  related: ["nursing-care-facility-ai-search", "lifetime-support-guarantor-service-ai-search", "faq-page-ai-search", "fix-business-listings-ai-search", "recruiting-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "訪問介護・居宅介護支援のAI検索対策：地域・空き・体制 | Nurevo",
      description: "訪問介護事業所・居宅介護支援事業所のAI検索対策。対応地域を町名まで、受け入れ状況を曜日と時間帯ごとに更新日つきで、体制と保険外サービスを分けて書く手順と、重要事項の掲載・公表システムとのそろえ方。",
      h1: "訪問介護・居宅介護支援事業所のAI検索対策：対応地域・受け入れ状況・体制をAIに正しく読ませる手順",
      lead: "訪問介護事業所と居宅介護支援事業所のAI検索対策（AEO）でいちばん大事なのは、「どの町まで来てくれるか」「何曜日の何時なら新しく受けられるか」「何ができて何ができないか」を、ページの本文に町名・曜日・時間帯・更新日で書くことです。家族や病院の退院支援の担当者、ケアマネジャーがAIに聞くのは「◯◯区で日曜の朝に来てくれるヘルパー」「新規を受けている居宅介護支援事業所」のような条件つきの質問で、「お気軽にご相談ください」だけのページは答えに使えません。2025年4月からウェブサイトへの掲載が義務になった重要事項と、介護サービス情報公表システムの内容をそろえたうえで、同じ事実を構造化データとllms.txtにも出すと、AIが事業所の事実を読み違えにくくなります。",
      intro: [
        "作成日：2026年12月9日（JST）。厚生労働省の通知、市の研修資料、介護サービス情報公表システムの記入要領と解説ページ、schema.orgの型の一覧、本文で取り上げた上位記事は、2026年12月9日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事業所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法令の解釈を示すものではありません。運営基準や掲示の扱いは、指定権者（都道府県・市町村）の案内で確かめてください。",
      ],
      sections: [
        {
          heading: "家族・退院支援の担当者・ケアマネジャーがAIに聞くこと",
          paragraphs: [
            "訪問介護や居宅介護支援の事業所を探すのは、本人よりも、離れて住む家族、病院で退院の調整をする担当者、利用者を担当するケアマネジャーであることが多くあります。入院中の親が来週退院する、いまの事業所が日曜に入れない、といった急ぎの場面で、条件をそのままAIに聞きます。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["地域", "「◯◯市◯◯町に来てくれる訪問介護」", "通常の事業の実施地域を町名まで。地域外の相談の受け方"],
              ["曜日・時間", "「日曜の朝と夕方に入れるヘルパー」", "提供している曜日と時間帯（早朝・夜間・土日祝・年末年始）"],
              ["新規の受け入れ", "「いま新規を受けている居宅介護支援事業所」", "曜日・時間帯ごとの受け入れ状況と、その更新日"],
              ["できること", "「ヘルパーに通院の付き添いを頼める？」", "身体介護・生活援助・通院等乗降介助のどれを行うか、保険外の自費サービスの有無と料金"],
              ["体制・専門性", "「認知症の人に慣れた事業所」「主任ケアマネがいる事業所」", "職種ごとの人数（常勤・非常勤）、資格、研修、得意な支援"],
              ["費用", "「訪問介護の自己負担はいくら？」", "介護保険の負担割合、加算の算定状況、キャンセル料、交通費、自費サービスの料金"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            `Googleは、AIによる概要やAIモードに出るための特別な要件や特別な構造化データはなく、通常の検索と同じ基本が大切だとしています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。訪問系の事業所のAI検索対策も、裏技ではなく、探す人が判断に使う事実を本文に正確に書くことが本体です。`,
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月9日に、「訪問介護 集客」「居宅介護支援事業所 ホームページ」「訪問介護 AI検索 対策」「home care agency AI search」などで上位の記事を日本語と英語で14本選び、13本を読みました。訪問・通所介護に絞ってAI検索を扱った記事は[uravation](${SRC.uravationHome})（2026年10月7日）だけで、空き状況を「時点・条件・確認先」で書く、ケアマネジャー向けのページを作るという考え方はこの記事と同じです。ただし、WordPressでの手順、構造化データの具体例、2025年4月からの重要事項の掲載義務には触れていません。[介護施設向けの同じサイトの記事](${SRC.uravationFacility})も入所施設が中心です。`,
            `集客の記事は、[キャククル](${SRC.kyakukuru})（最終更新2023年9月）がチラシ・SNS・SEOの概要、[仁頼](${SRC.jinrai})（2026年11月更新）と[エックスサーバー](${SRC.xserver})（2026年1月）が入所施設のホームページの作り方で、訪問系の「地域・曜日・時間帯」の書き方はありません。重要事項の掲載義務に触れていたのはエックスサーバーの記事だけでした。[サングローブ](${SRC.sungrove})などの上位記事は訪問看護（医療）の集客で、訪問介護とは制度が違います。`,
            `英語の記事では、[Homecare Boostの調査](${SRC.hcbResearch})（2026年5月、54のキーワード）が、AIの回答には個々の事業所より比較サイトや紹介サイトが多く出ると報告し、同じ会社の記事は[care.comが32%の検索に出た](${SRC.hcbCarecom})、[GoogleのAIによる概要が37%の検索で出た](${SRC.hcbOverview})としています。ただし、生のデータは公開されておらず、記事ごとに分母が違います。[Bili AI](${SRC.bili})や[Sagapixel](${SRC.sagapixel})は自社のサービスの案内で、構造化データの例や測り方の手順はありません。この記事では、これらに足りない、日本の制度に沿った書く項目、受け入れ状況の表の作り方、公表システムとのそろえ方、構造化データとWordPressの手順、確かめ方を補います。`,
          ],
        },
        {
          heading: "訪問介護事業所がページに書く事実",
          paragraphs: [
            `訪問介護のサービスは、厚生労働省の通知（いわゆる老計10号）で、身体介護（「利用者の身体に直接接触して行われるサービス等」、入浴・排せつ・食事の介助など）、生活援助（「身体介護以外で、利用者が日常生活を営むことを支援するサービス」、調理・洗濯・掃除など）、通院等乗降介助に分けられています（[介護給付費分科会 第182回 資料2](${SRC.rokei10})）。ページでも、この区分で何を行うかを書くと、AIが「通院の付き添いはできるか」のような質問に答えやすくなります。`,
          ],
          table: {
            head: ["事実", "ページ本文での書き方", "注意点"],
            rows: [
              ["対応地域", "「◯◯市◯◯区の全域と、◯◯区の◯◯町・◯◯町」のように町名まで", "「◯◯市近郊」だけにしない。地域外は相談できるか、交通費がかかるかも書く"],
              ["提供日時", "曜日ごとの提供時間（例：毎日7時〜21時）と、年末年始・祝日の扱い", "相談の受付時間と、訪問できる時間を分けて書く"],
              ["サービスの区分", "身体介護・生活援助・通院等乗降介助のどれを行うか", "行わない区分があれば、それも書く"],
              ["保険外の自費サービス", "内容・1時間あたりの料金・交通費を、介護保険のサービスと別の表で", "保険のサービスと同じ料金表に混ぜない"],
              ["受け入れ状況", "曜日・時間帯ごとの受け入れの可否と更新日（次の節）", "更新日のない「空きあり」は書かない"],
              ["体制", "職種ごとの人数（常勤・非常勤）、介護福祉士などの資格、男性ヘルパーの有無", "「経験豊富なスタッフ」ではなく数字で。氏名は不要"],
              ["費用", "利用者負担は介護保険の負担割合（1割、一定以上所得者は2割又は3割）によること、算定している加算、キャンセル料", "負担割合は介護サービス情報公表システムの解説ページの表現で"],
            ],
            caption: "負担割合は[介護サービス情報公表システム「サービスにかかる利用料」](https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html)による。項目は、後述の公表システムの記入項目と、重要事項の掲載義務をもとにまとめた。",
          },
        },
        {
          heading: "居宅介護支援事業所がページに書く事実",
          paragraphs: [
            "居宅介護支援事業所を探す人がAIに聞くのは、「新規を受けてもらえるか」「どの地域まで担当するか」「どんなケアマネジャーがいるか」です。介護サービス情報公表システムの居宅介護支援の記入項目には、ほかの事業所のページにはあまり書かれていない事実が並んでいて、これをそのまま自社のページにも書くと、ほかの事業所と比べたときの違いがAIに伝わります。",
          ],
          list: [
            "ケアマネジャーの人数（常勤・非常勤）、主任介護支援専門員の有無、経験年数、研修の取り組み。",
            "通常時に担当する地域（町名まで）と、相談・訪問の受付日時。",
            `介護予防支援の指定を受けているか。2024年4月1日から、居宅介護支援事業所も介護予防支援の指定を受けられるようになりました（[京都市：令和6年度介護報酬改定について](${SRC.kyoto})）。要支援の方の相談を受けるかどうかは、探す人が最初に知りたいことです。`,
            "生活保護法の介護機関の指定、ケアプランデータ連携システムの利用登録、主な交通手段（訪問の範囲の目安になる）。",
            `ケアマネジメントの公正中立性の確保：直近の前期（3月1日〜8月末日）か後期（9月1日〜2月末日）に作ったケアプランで、訪問介護・通所介護・地域密着型通所介護・福祉用具貸与の利用割合と、同じ事業者が提供した割合（上位3つ）。公表システムの記入項目です（[記入要領「居宅介護支援」](${SRC.kisaiKyotaku})）。数字をページにも期間つきで書くと、「特定の会社のサービスばかり勧められないか」という家族の不安に、AIが事実で答えられます。`,
            "同じ法人が訪問介護やデイサービスも運営している場合は、そのことと、ほかの事業所のサービスも選べることを書きます。",
          ],
          after: [
            "居宅介護支援の利用者負担の扱いや、ケアマネジャー1人あたりの担当件数の基準は、この記事では確かめた資料に書かれていなかったため扱いません。ページに書く場合は、指定権者や厚生労働省の資料で確かめた表現を使ってください。",
          ],
        },
        {
          heading: "「空き」の書き方：曜日・時間帯ごとの受け入れ状況に更新日をつける",
          paragraphs: [
            "入所施設の空きは「空室◯室」で表せますが、訪問介護の空きはヘルパーの予定で決まるので、曜日と時間帯ごとに違います。「空きあり」とだけ書くと、AIは日曜の早朝も受けられると読むかもしれず、断る電話が増えます。おすすめは、次のような表を本文に置き、毎週など決まった頻度で更新し、更新日を表のすぐ上に書くことです。",
          ],
          table: {
            head: ["曜日", "7時〜9時", "9時〜12時", "12時〜17時", "17時〜21時"],
            rows: [
              ["月〜金", "△ 要相談", "○ 受け入れ可", "○ 受け入れ可", "× 受け入れ停止中"],
              ["土", "× 受け入れ停止中", "○ 受け入れ可", "△ 要相談", "× 受け入れ停止中"],
              ["日・祝", "× 受け入れ停止中", "△ 要相談", "△ 要相談", "× 受け入れ停止中"],
            ],
            caption: "書き方の例。「2026年12月7日（月）更新。最新の状況はお電話で確かめてください」のように、表の上に更新日と確認先を書く。記号だけにせず、言葉も添える。",
          },
          after: [
            "居宅介護支援事業所なら、「新規の受け入れ：可（要支援・要介護とも）／12月7日更新」のように、受け入れの可否・対象・更新日の3つを書きます。更新できない週が続くなら、表を消して「受け入れ状況はお電話でお答えします」と書くほうが、古い情報がAIに残り続けるより安全です。",
          ],
        },
        {
          heading: "2025年4月からの重要事項の掲載と、介護サービス情報公表システムとのそろえ方",
          paragraphs: [
            `令和6年度の介護報酬改定にともない、2025年4月1日から、介護サービス事業者は運営規程の概要などの重要事項を、事業所での掲示に加えて、原則としてウェブサイトに掲載することになりました。掲載先は法人のホームページ等か、介護サービス情報公表システムです。市の研修資料は、ウェブサイトへの掲載が確認できない場合は「運営基準違反として指導の対象」となること、事業所での掲示や備え付けも引き続き必要なことを示しています（[豊明市：掲示における重要事項説明書のWeb掲載について](${SRC.toyoake})、[静岡市の資料](${SRC.shizuokaCity})）。`,
            `厚生労働省の通知は、公表システムで重要事項を公表したことをもって、ウェブサイトへの掲載を行ったと「みなして差し支えない」としています（[「介護サービス情報の公表」制度の施行について](${SRC.kouhyouNotice})、最終改正2026年8月14日）。静岡市の資料は、公表システムでは「事業所の特色」の「法令・通知書等で「書面掲示」を求めている事項の一覧」にアップロードすると案内しています。`,
            "AI検索の面では、義務を満たすことと、AIに読まれることは別の話です。重要事項説明書のPDFを置くだけでは、対応地域や提供時間がPDFの中に埋もれます。自社のサイトにも、対応地域・提供日時・サービスの区分・体制・費用の要点をHTMLの本文で書き、そこから重要事項のPDFと、公表システムの自社のページへリンクします。そして、本文・PDF・公表システム・Googleビジネスプロフィールの値（事業所名、所在地、電話番号、対応地域、提供時間）をそろえます。AIは複数の場所を読むので、どこかが古いと、古いほうが答えに使われることがあります。",
          ],
        },
        {
          heading: "構造化データ：LocalBusiness と、サービスごとの Service で",
          paragraphs: [
            `schema.orgには、訪問介護や居宅介護支援の事業所を表す専用の型はありません（2026年12月9日にschema-dts 2.1.0の型の一覧で確認）。NursingはMedicalSpecialty（医療の専門分野）で、HomeAndConstructionBusinessは住宅や建設の業種です。病院や工事業者と読み違えられないよう、事業所は [LocalBusiness](${SRC.localBusiness}) で出し、訪問介護（保険）と保険外の自費サービスをそれぞれ [Service](${SRC.service}) で出して、本文と同じ事実を渡すのが素直な形です。`,
            "営業時間（openingHoursSpecification）には相談・契約の受付時間を入れ、訪問できる時間と違うことを説明（description）に書きます。対応地域は areaServed に入れられます。受け入れ状況のように毎週変わる事実は、構造化データに入れる決まった場所がないので、本文の表で更新日と一緒に書きます。Googleは構造化データをページに表示されている内容と一致させるよう求めています。下の例の金額は書き方の例で、相場を示すものではありません。",
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの事業所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていれば LocalBusiness として出力されます。",
            "事業所名・住所・電話番号を、Googleビジネスプロフィールと公表システムと同じ表記で入れます。営業時間には相談の受付時間を入れ、説明には対応地域・提供時間・行うサービスの区分を1〜3文で書きます。",
            "訪問介護（保険）、保険外の自費サービス、居宅介護支援、介護予防支援などを「サービス」に分けて登録します。自費サービスは価格と、保険のサービスと別の契約であることを説明に書きます。サービスはllms.txtにも載ります。",
            "「◯◯町は対象地域ですか」「日曜も来てもらえますか」「通院の付き添いはできますか」「要支援でも相談できますか」「キャンセル料はかかりますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）をサービスや受け入れ状況のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "受け入れ状況・対応地域・重要事項・公表システムのページを llms.txt の見出しにまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで足します。Nurevo AEO は areaServed を出力しないので、対応地域は説明と本文に書きます。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。受け入れ状況の表を更新したら、ページの更新日も書き換えます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。入所施設を併設している場合は[老人ホーム・介護施設のAI検索対策](/guide/nursing-care-facility-ai-search/)、ヘルパーやケアマネジャーの採用ページは[採用ページのAI検索対策](/guide/recruiting-page-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "対応地域が町名まで書かれ、地域外の相談の受け方と交通費の扱いが書かれている。",
            "相談の受付時間と、訪問できる曜日・時間帯（早朝・夜間・土日祝・年末年始）が分けて書かれている。",
            "身体介護・生活援助・通院等乗降介助のどれを行うかが書かれている。",
            "保険外の自費サービスが、内容・料金・交通費つきで、保険のサービスと別の表に書かれている。",
            "受け入れ状況が曜日・時間帯ごと（居宅介護支援なら可否と対象）に書かれ、更新日と確認先が表の上にある。",
            "職種ごとの人数（常勤・非常勤）と資格が数字で書かれ、「充実」「経験豊富」だけになっていない。",
            "居宅介護支援なら、主任介護支援専門員の有無、介護予防支援の指定、公正中立性の割合（期間つき）が書かれている。",
            "重要事項説明書（運営規程の概要など）がウェブで見られ、本文から公表システムの自社のページへリンクしている。",
            "事業所名・所在地・電話番号・対応地域・提供時間が、本文・PDF・公表システム・Googleビジネスプロフィールで同じ。",
            "構造化データ（LocalBusiness＋Service）が本文と同じ内容で、llms.txtに受け入れ状況と対応地域のページが載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、家族やケアマネジャーが聞きそうな質問をAIに投げます。「◯◯市◯◯区 訪問介護 日曜」「◯◯町 居宅介護支援事業所 新規受け入れ」「◯◯区 訪問介護 通院 付き添い」のような質問で事業所の名前が出るか、出たときに対応地域・提供時間・受け入れ状況を正しく答えているかを見ます。AIが対応外の地域を答えていたり、古い提供時間を答えていたりしたら、どのページ（本文、PDF、公表システム、Googleビジネスプロフィール）が原因かを探して直します。間違いの直し方は[AIが情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
            "上位の英語の記事が示すように、AIの回答には個々の事業所より、比較サイトや紹介サイトが出ることもあります。自社の名前が出ない場合も、介護サービス情報公表システムや地域包括支援センターの一覧など、AIが参照する場所の情報が正しいかを確かめておくと、そこを経由して正しく伝わります。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "訪問介護事業所のAI検索対策は、何から始めればいいですか？", a: "対応地域を町名まで、訪問できる曜日と時間帯、行うサービスの区分、受け入れ状況（更新日つき）を本文に書くことから始めます。そのあと、同じ事実を構造化データ（LocalBusiness＋Service）とllms.txtに出し、介護サービス情報公表システムとGoogleビジネスプロフィールの値とそろえます。" },
        { q: "重要事項を介護サービス情報公表システムに載せていれば、自社サイトには何も書かなくていいですか？", a: "厚生労働省の通知は、公表システムでの公表をもってウェブサイトへの掲載とみなしてよいとしています。ただ、AIに選ばれるには、対応地域や提供時間、受け入れ状況を自社のサイトの本文にも書き、公表システムの自社のページへリンクしておくほうが、AIにも人にも読みやすくなります。" },
        { q: "受け入れ状況は毎日更新しないといけませんか？", a: "毎日でなくてかまいません。大切なのは、決めた頻度（たとえば毎週月曜）で更新し、更新日を表の上に書くことです。更新できない期間が続くなら、表を外して「お電話でお答えします」とするほうが、古い情報がAIに残るより安全です。" },
        { q: "保険外の自費サービスは書いたほうがいいですか？", a: "行っているなら書いたほうが、AIが「通院の付き添いを頼めるか」のような質問に答えやすくなります。ただし、内容・料金・交通費を介護保険のサービスと別の表に書き、別の契約であることがわかるようにします。" },
        { q: "居宅介護支援事業所は、ケアマネジャーの名前を載せたほうがいいですか？", a: "氏名は必須ではありません。AIや家族にとって役立つのは、人数（常勤・非常勤）、主任介護支援専門員の有無、経験年数、介護予防支援の指定、受け入れ状況のような事実です。顔写真や氏名を載せるかは、本人の同意を得たうえで決めます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、対応地域・提供時間・受け入れ状況をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事業所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでサービスとよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Home Care Agencies: Area, Openings, Staff | Nurevo",
      description: "AEO for home care agencies and care-management offices: publish your area by neighbourhood, openings by weekday and time slot with a date, staffing and private services.",
      h1: "AI search for home care agencies and care-management offices: service area, openings and staffing that AI can read correctly",
      lead: "AI search optimization (AEO) for a home care agency or a care-management office comes down to writing, in the body of your pages, which neighbourhoods you cover, which weekdays and time slots can take a new client, and what you can and cannot do, each with a date. Families, hospital discharge staff and care managers ask AI conditional questions such as \"a home help agency in North Ward that can come on Sunday mornings\" or \"a care-management office taking new clients\", and a page that only says \"feel free to contact us\" gives AI nothing to answer with. Align those facts with the key terms you already have to publish and with any public register of providers, then put the same facts in structured data and llms.txt, and AI is less likely to misread you.",
      intro: [
        "Written 9 December 2026 (JST). The Ministry of Health, Labour and Welfare notice, the city training materials, the government care service register's guidance and explainer pages, the schema.org type list and the top-ranking articles discussed here were checked on 9 December 2026.",
        "This guide uses Japan's long-term care insurance as its worked example: home help agencies (訪問介護) send care workers to people's homes, and care-management offices (居宅介護支援) employ the care managers who write each person's care plan. The same facts are what any home care provider needs to publish. AI answers change by day and by wording. This work makes your facts easy for AI to read correctly; it cannot guarantee that AI will name you or rank you. This article is not legal advice: check posting rules with the authority that licenses you.",
      ],
      sections: [
        {
          heading: "What families, discharge staff and care managers ask AI",
          paragraphs: [
            "The person looking for a home care agency or a care-management office is usually not the client. It is a family member who lives elsewhere, a hospital discharge coordinator, or the client's care manager, often in a hurry: a parent leaves hospital next week, or the current agency cannot come on Sundays. They type the conditions straight into AI. The question types, and the facts AI needs to answer them, are below.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Area", "\"Home help that covers Example Town in North Ward\"", "Your normal service area down to neighbourhood, and how you handle requests from outside it"],
              ["Days and times", "\"A care worker who can come on Sunday mornings and evenings\"", "Which weekdays and hours you visit (early morning, night, weekends, holidays)"],
              ["New clients", "\"A care-management office taking new clients now\"", "Openings by weekday and time slot, and the date you last updated them"],
              ["What you do", "\"Can a care worker take my mother to the doctor?\"", "Which service categories you provide, and any private (non-insurance) services with prices"],
              ["Staff and skills", "\"An agency used to clients with dementia\", \"an office with a senior care manager\"", "Staff numbers by role (full-time and part-time), qualifications, training, what you are good at"],
              ["Cost", "\"How much will I pay for home help?\"", "The insurance co-payment rate, add-on charges, cancellation fees, travel costs, private service prices"],
            ],
            caption: "The example questions illustrate this article. They are not measured question frequencies.",
          },
          after: [
            `Google says there are no extra requirements or special structured data for appearing in AI Overviews or AI Mode, and that the usual search fundamentals apply ([Google: AI features and your website](${SRC.googleAiEn})). AI search for home care providers is not a trick: it is writing down, accurately, the facts people use to decide.`,
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On 9 December 2026 we chose 14 top-ranking articles in Japanese and English for searches such as \"home care agency AI search\", \"訪問介護 集客\" and \"居宅介護支援事業所 ホームページ\", and read 13. Only one Japanese article, from [uravation](${SRC.uravationHome}) (7 October 2026), deals with AI search for home and day care specifically; it shares this article's idea of stating openings with a date, conditions and a contact, and of writing a page for care managers. It gives no WordPress steps, no structured data example and nothing on the April 2025 posting duty. [The same site's article on care homes](${SRC.uravationFacility}) is about residential facilities.`,
            `The Japanese marketing articles cover flyers, social media and SEO in general ([Kyakukuru](${SRC.kyakukuru}), last updated September 2023) or how to build a website for a residential home ([Jinrai](${SRC.jinrai}), updated November 2026; [Xserver](${SRC.xserver}), January 2026); none shows how to write area, weekdays and time slots for home visits. Only Xserver mentions the duty to post key terms online. Several top results, such as [Sungrove](${SRC.sungrove}), are about visiting nurses, a medical service with different rules.`,
            `In English, [Homecare Boost's study](${SRC.hcbResearch}) (May 2026, 54 keywords) reports that AI answers show directories and review sites more often than individual agencies, and the same company's posts say [care.com appeared in 32% of searches](${SRC.hcbCarecom}) and [Google's AI Overview appeared on 37%](${SRC.hcbOverview}). The raw data is not published and the posts use different denominators. [Bili AI](${SRC.bili}) and [Sagapixel](${SRC.sagapixel}) are service pages, with no markup example and no way to measure. This article adds what they lack: the facts to write, how to build an openings table, how to align with the public register, structured data and WordPress steps, and how to check the result.`,
          ],
        },
        {
          heading: "Facts a home help agency should write on its pages",
          paragraphs: [
            `Japan's Ministry of Health, Labour and Welfare divides home help into personal care (\"services delivered in direct physical contact with the client\", such as help with bathing, toileting and eating), help with daily living (\"support for the client's daily life other than personal care\", such as cooking, laundry and cleaning) and help getting in and out of a vehicle for medical visits ([Long-term care benefits subcommittee, meeting 182, document 2](${SRC.rokei10})). Saying on your page which of these you provide lets AI answer questions such as \"can a care worker take my mother to the doctor?\"`,
          ],
          table: {
            head: ["Fact", "How to write it in the page body", "Watch out for"],
            rows: [
              ["Service area", "Name the neighbourhoods: \"all of North Ward, plus Example Town and Sample Town in East Ward\"", "Not just \"Example City and surroundings\". Say whether you take requests from outside the area and whether travel costs apply"],
              ["Visit days and hours", "Hours by weekday (e.g. every day 7:00 to 21:00) and how holidays are handled", "Keep enquiry hours and visit hours separate"],
              ["Service categories", "Which of personal care, daily living and vehicle help you provide", "If you do not provide one, say so"],
              ["Private services", "What they are, the hourly price and travel costs, in a table separate from insured services", "Do not mix them into the insured fee table"],
              ["Openings", "Whether you can take new clients by weekday and time slot, with the update date (next section)", "Never write \"openings available\" without a date"],
              ["Staffing", "Numbers by role (full-time and part-time), qualifications such as certified care worker, whether male care workers are available", "Use numbers, not \"experienced staff\". Names are not needed"],
              ["Cost", "The client pays their insurance co-payment rate (10%, or 20% or 30% for higher incomes), plus the add-ons you charge and cancellation fees", "Use the wording of the government register's explainer page"],
            ],
            caption: "Co-payment rates from the [government care service register's page on fees](https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html). The items follow the register's entry fields and the key-terms posting duty described below.",
          },
        },
        {
          heading: "Facts a care-management office should write on its pages",
          paragraphs: [
            "People looking for a care-management office ask AI three things: will you take a new client, which areas do you cover, and what kind of care managers do you have. The register's entry fields for care-management offices include facts that most office websites never mention. Writing them on your own pages tells AI how you differ from other offices.",
          ],
          list: [
            "Number of care managers (full-time and part-time), whether you have a senior (chief) care manager, years of experience and training.",
            "The area you normally cover, down to neighbourhood, and the days and hours for enquiries and home visits.",
            `Whether you are designated to support people certified as needing support (the lighter level). Since 1 April 2024, care-management offices in Japan can receive this designation ([Kyoto City: the 2024 long-term care fee revision](${SRC.kyoto})). Whether you take these clients is one of the first things a family wants to know.`,
            "Whether you are designated under the public assistance law, whether you are registered for the care plan data exchange system, and your main means of transport (a rough guide to how far you travel).",
            `Neutrality in care management: for the care plans written in the most recent half-year (1 March to 31 August, or 1 September to the end of February), the share using home help, day care, community day care and equipment rental, and the share provided by the same company (top three). These are entry fields in the register ([entry guide for care-management offices](${SRC.kisaiKyotaku})). Writing the figures on your page, with the period, lets AI answer a family's worry - \"will they only recommend their own company's services?\" - with facts.`,
            "If the same company also runs home help or day care, say so, and say that clients can choose other providers' services.",
          ],
          after: [
            "Whether clients pay anything for care management, and the limit on clients per care manager, were not stated in the documents checked for this article, so they are not covered here. If you write about them, use wording you have checked with your licensing authority or the ministry.",
          ],
        },
        {
          heading: "Writing openings: availability by weekday and time slot, with a date",
          paragraphs: [
            "A care home can say \"three rooms free\". A home help agency's openings depend on its care workers' schedules, so they differ by weekday and time of day. If you only write \"openings available\", AI may read it as covering Sunday at 7 a.m., and you will spend time turning callers away. A better approach is a table like the one below in the page body, updated on a fixed schedule such as weekly, with the update date right above it.",
          ],
          table: {
            head: ["Day", "7:00-9:00", "9:00-12:00", "12:00-17:00", "17:00-21:00"],
            rows: [
              ["Mon-Fri", "△ Ask us", "○ Taking new clients", "○ Taking new clients", "× Full"],
              ["Sat", "× Full", "○ Taking new clients", "△ Ask us", "× Full"],
              ["Sun and holidays", "× Full", "△ Ask us", "△ Ask us", "× Full"],
            ],
            caption: "An example. Above the table, write the update date and where to check, e.g. \"Updated Monday 7 December 2026. Please call to confirm the latest situation.\" Add words next to the symbols.",
          },
          after: [
            "A care-management office can write three things: whether it is taking new clients, which clients (support level, care level) and the update date, e.g. \"New clients: yes (both support and care levels), updated 7 December\". If you cannot keep it updated for several weeks, remove the table and write \"we will tell you our availability by phone\". That is safer than leaving an old status for AI to repeat.",
          ],
        },
        {
          heading: "The April 2025 duty to post key terms, and aligning with the public register",
          paragraphs: [
            `Following the 2024 revision of long-term care fees, from 1 April 2025 care providers in Japan must, in principle, post their key terms (a summary of their operating rules and similar) on a website as well as on the notice board in their office. The website can be the company's own site or the government care service register. City training materials state that if web posting cannot be confirmed it is treated as a breach of the operating standards and becomes subject to guidance, and that the office notice board or copies kept for inspection are still required ([Toyoake City training slides](${SRC.toyoake}), [Shizuoka City materials](${SRC.shizuokaCity})).`,
            `The ministry's notice says that publishing the key terms in the register may be treated as having posted them on a website ([notice on the care service information publication system](${SRC.kouhyouNotice}), last revised 14 August 2026). Shizuoka City's materials explain where to upload them in the register.`,
            "For AI search, meeting the duty and being read by AI are different things. A key-terms PDF alone buries your area and hours inside a document. Write the essentials - area, visit days and hours, service categories, staffing, cost - in HTML on your own site, then link from there to the PDF and to your entry in the register. Keep the values (name, address, phone, area, hours) the same in the page body, the PDF, the register and your Google Business Profile. AI reads several sources, and if one is out of date, the old value can end up in the answer.",
          ],
        },
        {
          heading: "Structured data: LocalBusiness, plus a Service for each service",
          paragraphs: [
            `schema.org has no type for home care agencies or care-management offices (checked in the schema-dts 2.1.0 type list on 9 December 2026). Nursing is a MedicalSpecialty, and HomeAndConstructionBusiness is for building trades. So that AI does not mistake you for a hospital or a builder, publish the agency as a [LocalBusiness](${SRC.localBusiness}) and each service - insured home help, private services - as a [Service](${SRC.service}), carrying the same facts as the page body.`,
            "Put your enquiry hours in openingHoursSpecification and say in the description that visit hours differ. The service area can go in areaServed. Facts that change weekly, such as openings, have no set place in structured data, so keep them in the page table with the update date. Google asks that structured data match what is visible on the page. The prices below show the format, not market rates.",
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Other\". It sets no business type, and once an address, phone number or opening hours are entered the plugin publishes a LocalBusiness.",
            "Enter the name, address and phone number exactly as in your Google Business Profile and the public register. Put enquiry hours in opening hours, and write one to three sentences in the description covering area, visit hours and the service categories you provide.",
            "Add insured home help, private services, care management and support-level care management as separate services. For private services, enter the price and say in the description that it is a separate contract. Services are also listed in llms.txt.",
            "Enter answers to questions such as \"Do you cover Example Town?\", \"Can you come on Sundays?\", \"Can you take my mother to the doctor?\", \"Do you take clients at support level?\" and \"Is there a cancellation fee?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your services or availability page. See [AI search for FAQ pages](/guide/faq-page-ai-search/) for how to write them.",
            "To group your availability, area, key terms and register pages under one heading in llms.txt, add them with the webmcp_canary_llms_txt_lines filter below. Nurevo AEO does not output areaServed, so write your area in the description and page body.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in what is missing. Each time you update the openings table, change the page's update date too.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, check the same things. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access. If you also run a residential home, see [AI search for care homes](/guide/nursing-care-facility-ai-search/); for hiring care workers and care managers, see [AI search for recruiting pages](/guide/recruiting-page-ai-search/).",
          ],
        },
        {
          heading: "Pre-publication checklist",
          list: [
            "Your service area is named down to neighbourhood, with how you handle requests from outside it and travel costs.",
            "Enquiry hours and visit days and hours (early morning, night, weekends, holidays) are written separately.",
            "The page says which of personal care, daily living help and vehicle help you provide.",
            "Private services are listed with content, price and travel costs, in a table separate from insured services.",
            "Openings are shown by weekday and time slot (for a care-management office: yes or no, and for whom), with the update date and where to check above the table.",
            "Staff numbers by role (full-time and part-time) and qualifications are given as numbers, not just \"well staffed\" or \"experienced\".",
            "For a care-management office: whether you have a senior care manager, the support-level designation, and the neutrality figures with their period.",
            "The key terms (summary of operating rules etc.) can be read online, and the page links to your entry in the public register.",
            "Name, address, phone, area and hours match across the page body, the PDF, the register and your Google Business Profile.",
            "Structured data (LocalBusiness + Service) matches the page, and llms.txt lists your availability and area pages. [What is llms.txt](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Checking whether AI shows you, and answers correctly",
          paragraphs: [
            "Once the pages are in place, ask AI the questions families and care managers would ask: \"home help North Ward Example City Sunday\", \"care-management office Example Town taking new clients\", \"home help North Ward escort to doctor\". See whether your name comes up and, when it does, whether AI gives your area, visit hours and openings correctly. If AI names an area you do not cover or old hours, find the source - page body, PDF, register or Google Business Profile - and fix it. See [how to fix AI answers that get your business wrong](/guide/fix-business-listings-ai-search/).",
            "As the English studies above suggest, AI answers sometimes show directories and review sites rather than individual agencies. Even when your name does not appear, checking that the register and local directories AI may read carry the right facts helps the right information reach people that way.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appeared. The Pro plan (from USD 99 a month) adds AI visibility measurement (beta) to see comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a home care agency start with AI search?", a: "Write your service area down to neighbourhood, the weekdays and hours you visit, the service categories you provide and your openings, with an update date, in the page body. Then publish the same facts in structured data (LocalBusiness + Service) and llms.txt, and keep them in line with the public register and your Google Business Profile." },
        { q: "If our key terms are in the government register, do we need to write anything on our own site?", a: "In Japan, the ministry's notice says publishing them in the register may count as posting them online. But to be chosen by AI, it helps to also write your area, visit hours and openings in the body of your own site and link to your register entry. That is easier for both AI and people to read." },
        { q: "Do we have to update openings every day?", a: "No. What matters is updating on a schedule you can keep, such as every Monday, and showing the update date above the table. If you cannot keep it up for a while, remove the table and say you will answer by phone; that is safer than leaving an old status for AI to repeat." },
        { q: "Should we write about private (non-insurance) services?", a: "If you offer them, yes: AI can then answer questions such as \"can a care worker take my mother to the doctor?\" Put the content, price and travel costs in a table separate from insured services, and make clear it is a separate contract." },
        { q: "Should a care-management office list its care managers' names?", a: "Names are not required. What helps AI and families is facts: how many care managers (full-time and part-time), whether you have a senior care manager, experience, whether you take support-level clients and whether you are taking new clients. Decide on names and photos with each person's consent." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your area, visit hours and openings in a form AI can read, and keep checking whether you appear and whether the answer is right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your agency's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services and FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
