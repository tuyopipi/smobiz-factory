// Content page: AI search (AEO) for rental property management companies
// (賃貸管理会社・不動産管理会社). Industry page.
// Angle: a management company has two audiences who ask AI different questions:
// owners (who to entrust a building to, what the fee covers, sublease terms, how to
// switch managers) and residents (who to call at night, move-out, renewal, repairs).
// Japan: the facts AI needs are also the facts the 賃貸住宅管理業法 already makes the
// company keep (registration number, 業務管理者, 重要事項説明 items, annual report to
// owners, segregated accounts), and the sublease advertising rules (法第28条・29条).
// en: the same two-audience structure, with US examples (California DRE licence
// note, Fair Housing Act 42 U.S.C. 3604(c) for listing text).
// Separate from real-estate-ai-search (PR #73, brokerage/listings), the mortgage
// desk article (PR #292) and pricing-page-ai-search.
//
// Written 2026-12-19 11時 (JST). Nurevo AEO facts from the plugin source (0.9.2):
// setup wizard card "Professional services" (専門サービス) lists RealEstateAgent in
// its family; the business type field takes a schema.org type name; Services up to
// 20 (WEBMCP_CANARY_MAX_SERVICES); webmcp_canary_business_node filter. Free monthly
// check: three questions to Perplexity built from type and area, never the name.
// Pro measurement (beta) on Perplexity. Prices: Free 0, Standard 3,000 JPY / USD 20,
// Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-19):
// - 関東地方整備局 賃貸住宅管理業について: 公布 2020-06-19, サブリース規定 2020-12-15
//   施行, 賃貸住宅管理業の規定 2021-06-15 施行; 200戸以上（自己所有を除く）登録義務;
//   登録事業者は 建設業者・宅建業者等企業情報検索システム で検索できる.
// - 国交省 pm_portal how_to_register: 有効期間5年, 更新は満了90日前〜30日前, 変更の届出30日以内.
// - 国交省 pm_portal administrator_duties: 業務管理者を営業所ごとに1名以上; 標識の事項
//   （登録番号・登録年月日・有効期間・商号・主たる営業所の所在地と電話番号）; 重要事項説明
//   （報酬、管理業務の内容・実施方法等）; 書面の交付; 分別管理; 定期報告 年1回以上
//   （実施状況、苦情の発生・対応状況）; 金銭管理だけの事業は賃貸住宅管理業ではない.
//   The page does not mention putting the 標識 on a website.
// - 国交省 pm_portal sublease: 法第28条 誇大広告（家賃の額・変更、維持保全、費用分担、
//   解除）, 法第29条 不当な勧誘（家賃減額リスク、契約期間中の解除、借地借家法の正当事由を
//   告げないこと 等、21時〜8時の勧誘）, 法第30条・31条 書面, 罰則 第42〜44条.
// - 42 U.S.C. 3604(c) (govinfo, USCODE-2024): notices/statements/advertisements that
//   indicate a preference, limitation or discrimination; race, color, religion, sex,
//   handicap, familial status, national origin.
// - California DRE landlord brochure (14-264): property manager's licence must be
//   valid and active to collect rent and manage; resident managers don't need one.
// Top articles read 2026-12-19: uravation 賃貸管理 (2026-09-02), uravation 不動産
// (2026-07-21), アシスト WEB NOTE (2026-01-31, upd 07-31); Birdeye (2026-04-07, upd
// 06-09), PropertyManagerWebsites (upd 2026-06-29), Yardi Breeze (2026-01-02),
// Apartment List (2026-09-08), Second Nature (2026-07-23), PropertyManagement.com
// (2025-08-14).
// Not verified, so not stated: the registration number format, the number of
// registered businesses, whether registering under 200 units is possible, typical
// management fee levels, how many owners use AI to choose a manager, and state rules
// other than the California brochure line.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ktr: "https://www.ktr.mlit.go.jp/kensan/index00000004.html",
  register: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/pm_portal/how_to_register.html",
  duties: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/pm_portal/administrator_duties.html",
  sublease: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/pm_portal/sublease.html",
  etsuran: "https://etsuran2.mlit.go.jp/TAKKEN/",
  uravation: "https://uravation.com/llmo/chintai-kanri-llmo-taisaku/",
  uravationFudosan: "https://uravation.com/llmo/fudosan-llmo-taisaku/",
  assist: "https://assist-all.co.jp/note/llmo-ai-real-estate-roadmap/",
  birdeye: "https://birdeye.com/blog/ai-search-for-property-management/",
  pmw: "https://www.propertymanagerwebsites.com/blog/property-management-ai-search-optimization",
  yardi: "https://www.yardibreeze.com/blog/2026/01/property-management-websites-ai-search/",
  apartmentList: "https://www.apartmentlist.com/rental-management/property-data-ai-search",
  secondNature: "https://www.secondnature.com/blog/creating-content-ai",
  pmCom: "https://propertymanagement.com/resources/blog/how-to-get-leads-from-ai-search-engines-like-chatgpt-claude-and-google-ai-search",
  fha: "https://www.govinfo.gov/content/pkg/USCODE-2024-title42/html/USCODE-2024-title42-chap45-subchapI-sec3604.htm",
  dre: "https://www.dre.ca.gov/files/pdf/landlord_brochure_14-264.pdf",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
  realEstateAgent: "https://schema.org/RealEstateAgent",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://example.jp/#organization",
      "name": "例ハウス管理（例）",
      "description": "◯◯市・△△市の賃貸住宅の管理会社です。賃貸住宅管理業者 登録番号 国土交通大臣（◯）第◯◯◯◯号。オーナー様からの管理の受託と、入居者様の窓口を行っています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "openingHours": "Mo-Sa 09:30-18:00",
      "areaServed": [
        { "@type": "City", "name": "◯◯市" },
        { "@type": "City", "name": "△△市" }
      ]
    },
    {
      "@type": "Service",
      "name": "賃貸住宅の管理（オーナー様向け）",
      "serviceType": "賃貸管理",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "入居者の募集、家賃の集金と送金、建物の点検と修繕の手配、入居者からの問い合わせの受付を行います。管理手数料と含まれる業務は「管理手数料」のページに書いています。"
    },
    {
      "@type": "Service",
      "name": "入居者様の窓口",
      "serviceType": "入居者サポート",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "営業時間内は当社が、夜間・休日の水漏れや鍵の紛失などは委託先のコールセンターが受け付けます。連絡先は「入居者様へ」のページに書いています。"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://example.com/#organization",
      "name": "Example Property Management (example)",
      "description": "Residential property management for single-family homes and small apartment buildings in Example County. California DRE broker license #00000000.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "CA",
        "addressLocality": "Example City",
        "streetAddress": "123 Example St"
      },
      "openingHours": "Mo-Fr 09:00-17:00",
      "areaServed": { "@type": "AdministrativeArea", "name": "Example County" }
    },
    {
      "@type": "Service",
      "name": "Residential property management (for owners)",
      "serviceType": "Property management",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Tenant placement, rent collection, maintenance coordination and monthly owner statements. What the management fee covers is listed on our Pricing page."
    },
    {
      "@type": "Service",
      "name": "Resident support",
      "serviceType": "Maintenance requests",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Submit maintenance requests online at any time. For emergencies outside office hours, call the after-hours line listed on our Residents page."
    }
  ]
}`;

const PHP_JA = `// 対応エリアと扱う業務を事業者のノードに足す（値は本文と同じにする）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => '◯◯市'),
        array('@type' => 'City', 'name' => '△△市'),
    );
    $node['knowsAbout'] = array('賃貸住宅の管理', 'サブリース', '入居者募集', '原状回復');
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add the service area and what you manage to the business node (same values as the page text)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'AdministrativeArea', 'name' => 'Example County'),
    );
    $node['knowsAbout'] = array('Single-family rentals', 'Small multifamily', 'Tenant screening', 'Maintenance coordination');
    return $node;
}, 10, 2);`;

export default {
  slug: "rental-property-management-ai-search",
  targetQueries: [
    "賃貸管理会社 AI検索対策",
    "不動産管理会社 LLMO ホームページ",
    "賃貸管理 ChatGPT 集客 オーナー",
    "property management company AI search optimization",
    "how to get a property management company recommended by ChatGPT",
    "property management schema markup",
  ],
  related: ["pricing-page-ai-search", "faq-page-ai-search", "company-profile-page-ai-search", "multi-location-business-ai-search", "agency-reviews-testimonials-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "賃貸管理会社のAI検索対策：登録番号・手数料・入居者窓口 | Nurevo",
      description: "賃貸管理会社・不動産管理会社のAI検索対策。登録番号、管理手数料に含まれる業務、サブリースの条件、入居者の緊急連絡先を、オーナー向けと入居者向けに分けてAIに正しく読ませる手順とWordPressの例。",
      h1: "賃貸管理会社のAI検索対策：オーナーと入居者の両方の質問に、登録番号・手数料・窓口の事実で答える",
      lead: "賃貸管理会社のAI検索対策（AEO）で大事なのは、AIに質問する人が「オーナー」と「入居者」の2種類いると決めて、それぞれの質問に答える事実をサイトに文字で書くことです。オーナーには、賃貸住宅管理業の登録番号、管理する地域と建物の種類、管理手数料に含まれる業務と含まれない業務、定期報告のしかた、サブリース（家賃保証）の条件を。入居者には、営業時間内と夜間・休日の連絡先、退去・更新・修繕の受付のしかたを書きます。日本では、これらの多くは賃貸住宅管理業法ですでに整えているはずの事実なので、それを同じ言葉でサイトに出すのが近道です。",
      intro: [
        "作成日：2026年12月19日（JST）。国土交通省のページは、本文に記したリンク先で2026年12月19日に確認しました。この記事は法的な助言ではありません。表示の判断は、契約書・社内の担当者と、必要に応じて専門家に確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがあなたの会社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "賃貸管理会社でAIに聞かれること：オーナーと入居者",
          paragraphs: [
            "売買・仲介の不動産会社は「◯◯駅 賃貸 おすすめ」のような物件探しの質問が中心ですが、賃貸管理会社には、管理を任せる先を探すオーナーと、いま住んでいる建物で困っている入居者の両方から質問が来ます。同じAIでも、2人が知りたいことはまったく違います。",
          ],
          table: {
            head: ["聞く人", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["オーナー", "「◯◯市でアパート1棟を任せられる管理会社は？」", "管理する地域、管理している建物の種類（アパート・マンション・戸建て・区分）、受託の条件"],
              ["オーナー", "「管理手数料5%って何が含まれる？」", "手数料の決め方（家賃の何%か、定額か）、含まれる業務、別料金の業務とその料金"],
              ["オーナー", "「この会社は登録している？」", "賃貸住宅管理業の登録番号、宅地建物取引業の免許番号（仲介もする場合）"],
              ["オーナー", "「家賃保証（サブリース）の家賃は下がる？」", "家賃の見直しの条件、契約期間中の解約の条件、維持保全の費用の分担"],
              ["オーナー", "「管理会社を変えるにはどうすればいい？」", "変更の流れ、引き継ぐ書類、入居者への案内、切り替えまでの期間の目安"],
              ["入居者", "「夜中に水漏れ。◯◯ハウス管理の連絡先は？」", "営業時間内と夜間・休日の連絡先、誰が電話に出るか（自社か委託先か）"],
              ["入居者", "「退去の連絡はいつまで？」", "解約の申し入れの方法と期限（契約書の決まり）、立ち会いの流れ、原状回復の考え方のページ"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            `米国の賃貸住宅のデータですが、[Apartment List](${SRC.apartmentList})（2026年9月8日）は、Agency Fifty3 の調べ（NAA の報道、2026年5月）として、ChatGPT の賃貸住宅の回答のリンク先は物件ポータル73%、物件・管理会社の自社サイト71%、地図の結果35%だったと紹介しています。[Birdeye](${SRC.birdeye})（2026年6月9日更新）は自社の調査として、AIの出典の約60%が物件ポータルだったとしています。どちらも事業者が自社の資料として出した数字で、日本の管理会社にそのまま当てはまるものではありませんが、「ポータルの情報」と「自社サイトの事実」の両方がAIに読まれている、という見方の参考になります。`,
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月19日に、日本語と英語で「賃貸管理会社 AI検索対策」「property management AI search」などの上位記事を9本読みました。日本語では、[uravationの賃貸管理会社の記事](${SRC.uravation})（2026年9月2日）が、オーナーの質問から考える点、登録番号を画像でなく文字で書く点、管理戸数や入居率に時点を書く点を押さえています。ただし入居者の側の質問、サブリースの広告の決まり、構造化データの例、WordPressでの手順はありません。同じサイトの[不動産会社の記事](${SRC.uravationFudosan})（2026年7月21日）と[アシストの記事](${SRC.assist})（2026年1月31日、7月31日更新）は、物件・エリアのページが中心で、管理会社の事実には触れていません。`,
            `英語では、[Birdeye](${SRC.birdeye})・[Yardi Breeze](${SRC.yardi})（2026年1月2日）・[Apartment List](${SRC.apartmentList})が入居希望者の物件探しを、[PropertyManagerWebsites](${SRC.pmw})（2026年6月29日更新）・[PropertyManagement.com](${SRC.pmCom})（2025年8月14日）がオーナーの獲得を、[Second Nature](${SRC.secondNature})（2026年7月23日）がブログの書き方を扱っています。どれも事業者が自社のサービスを紹介する記事で、オーナー向けと入居者向けを分けて設計する考え方、免許・登録や広告の決まり、構造化データのコード、WordPressの手順、測り方の具体的な方法はありません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "まず書く：登録番号と、会社が何をする会社か",
          paragraphs: [
            `賃貸住宅の管理業務等の適正化に関する法律（賃貸住宅管理業法）は2020年6月19日に公布され、サブリースの規定は2020年12月15日、賃貸住宅管理業の登録などの規定は2021年6月15日に施行されました。管理戸数（自社で持つ建物の管理を除く）が200戸以上の事業者は、国土交通大臣の登録を受ける必要があります。登録の有効期間は5年です。[関東地方整備局：賃貸住宅管理業について](${SRC.ktr})／[国土交通省：登録の方法](${SRC.register})`,
            `登録した事業者は、営業所ごとに業務管理者を1名以上置き、営業所の見やすい場所に標識を掲げます。標識に書く事項は、登録番号、登録年月日、登録の有効期間、商号、主たる営業所の所在地（電話番号を含む）です。[国土交通省：賃貸住宅管理業者の業務](${SRC.duties}) このページは営業所での掲示を定めたもので、サイトへの掲載には触れていません。それでも、同じ事項を会社概要に文字で書いておくと、AIが「この会社は登録しているか」に答える材料になり、オーナーは[建設業者・宅建業者等企業情報検索システム](${SRC.etsuran})で照らし合わせられます。`,
          ],
          table: {
            head: ["書く項目", "書き方の例"],
            rows: [
              ["何をする会社か", "当社は◯◯市・△△市の賃貸住宅の管理会社です。オーナー様から管理を受託し、入居者様の窓口を行います"],
              ["賃貸住宅管理業の登録", "賃貸住宅管理業者 登録番号、登録年月日、有効期間を、標識と同じ表記で（画像ではなく文字で）"],
              ["宅地建物取引業の免許", "入居者の募集で仲介もする場合は、宅建業の免許番号を別の行に書く。2つの登録・免許を混ぜない"],
              ["管理する建物", "アパート・マンション・戸建て・区分所有など、受託している種類と、受託しない種類"],
              ["管理戸数など", "管理戸数・入居率を書く場合は、「2026年◯月末時点」のように時点と、何を数えたか（自社所有を含むか等）を同じ文に"],
              ["業務管理者", "営業所ごとの業務管理者の名前を書く場合は、担当者のページとつなぐ"],
            ],
            caption: "書き方は例です。自社の登録の内容と契約に合わせて書いてください。",
          },
          after: [
            "管理戸数や入居率は、トップページ・会社概要・Googleビジネスプロフィール・オーナー向けの資料で同じにします。数字が違うと、AIはどれが正しいか判断できず、古い数字を答えることもあります。",
          ],
        },
        {
          heading: "オーナー向け：管理手数料に含まれる業務と、定期報告",
          paragraphs: [
            `管理受託契約を結ぶ前には、報酬と、具体的な管理業務の内容・実施方法などを書面で説明することになっています。契約を結んだら書面を渡し、家賃や敷金は自社のお金と分けて管理し、オーナーへは少なくとも年1回、管理業務の実施状況と入居者からの苦情の発生・対応状況を報告します。[国土交通省：賃貸住宅管理業者の業務](${SRC.duties})`,
            "AIに「管理手数料5%は安い？」と聞かれたとき、手数料の率だけが書かれたサイトでは、AIは何が含まれているかを答えられません。重要事項説明で使っている言葉のまま、含まれる業務と別料金の業務をサイトの「管理手数料」のページに表で書きます。",
          ],
          table: {
            head: ["書くこと", "書き方の例"],
            rows: [
              ["手数料の決め方", "「集金した家賃・共益費の◯%（税込）」または「1戸あたり月◯円」。空室の月はどうなるかも同じ文に"],
              ["含まれる業務", "家賃の集金と送金、入居者からの問い合わせの受付、定期の巡回（年◯回）、退去の立ち会い など"],
              ["別料金の業務", "入居者の募集（広告料）、更新の手続き、修繕の手配の手数料、夜間の駆けつけ など。料金か、料金の決め方を書く"],
              ["定期報告", "報告の頻度（毎月の送金明細、年1回以上の管理業務の報告）と、報告に入る項目の見本"],
              ["お金の管理", "家賃・敷金を自社のお金と分けた口座で管理していること、送金日"],
              ["契約の期間と解約", "契約期間、更新、オーナーから解約するときの予告の期間と手続き"],
            ],
            caption: "金額や回数は自社の契約の内容で書いてください。一般的な相場の数字は、この記事では示していません。",
          },
          after: [
            "「業界最安」「管理手数料0円」のような書き方は、何と比べたのか、ほかにどんな料金がかかるのかを同じ文に書けないなら避けます。AIは一文だけを抜き出して答えに使うことがあるので、条件はいつも金額と同じ文に置きます。料金ページ全般の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)をご覧ください。",
          ],
        },
        {
          heading: "サブリース（家賃保証・一括借り上げ）の書き方",
          paragraphs: [
            `サブリースの広告には、賃貸住宅管理業法の誇大広告の禁止（法第28条）がかかります。家賃の額・支払いの条件とその変更、維持保全の実施方法、維持保全の費用の分担、契約の解除について、実際より著しく優良・有利と誤認させる表示や、事実と違う表示をしてはいけません。勧誘では、将来の家賃の減額のおそれ、契約期間中でもサブリース業者から解除される可能性があること、借地借家法によりオーナーからの解約には正当な事由が必要なことを告げないことなどが、不当な勧誘（法第29条）に当たります。誇大広告の違反には30万円以下の罰金の定めがあります。[国土交通省：サブリース](${SRC.sublease})`,
            "AIは「30年一括借り上げ」「家賃保証」のような言葉だけを拾って答えることがあります。サイトには、条件を言葉の近くに、同じ文で書きます。",
          ],
          list: [
            "悪い例：「30年間 家賃保証。空室でも安心。」",
            "良い例：「契約期間は30年です。お支払いする家賃は、契約で決めた時期（例：2年ごと）に、周辺の家賃の相場などをもとに見直し、減額になることがあります。契約期間中でも、契約で定めた事由により当社から解約を申し入れることがあります。オーナー様からの解約には、借地借家法により正当な事由が必要です。」",
            "修繕の費用をどちらが持つか（オーナーか当社か）、免責期間（家賃の支払いがない期間）があればその期間を、同じページに書きます。",
            "よくある質問にも「家賃は下がりますか？」「途中でやめられますか？」を入れ、本文と同じ答えを書きます。AIがこの質問をされたとき、答えの元にできるのはこの文だけです。",
            "サブリースをしていない管理会社は、そのことを書きます。「家賃保証はありますか？」と聞かれたとき、AIが誤って「ある」と答えるのを防げます。",
          ],
        },
        {
          heading: "入居者向け：連絡先・受付時間・夜間の対応を一つのページに",
          paragraphs: [
            "入居者がAIに聞くのは、多くの場合「今すぐどこに連絡すればいいか」です。管理会社の名前を入れて「◯◯ハウス管理 夜間 連絡先」と聞かれたとき、AIが古い電話番号や、営業時間外は出ない番号を答えると、入居者もオーナーも困ります。入居者向けの事実は「入居者様へ」のような一つのページにまとめ、トップページから1クリックで行けるようにします。",
          ],
          list: [
            "営業時間内の連絡先と受付時間、定休日、年末年始の休み（期間は毎年書き直す）。",
            "夜間・休日の連絡先と、誰が受けるか（自社か委託先のコールセンターか）、受け付ける内容（水漏れ・鍵の紛失・設備の故障など）と、翌営業日に回る内容。「24時間対応」と書くのは、実際に24時間受けている場合だけにします。",
            "命や火事にかかわるときは先に119番・110番、ガスのにおいはガス会社へ、のように、管理会社より先に連絡する先。",
            "解約（退去）の申し入れの方法と期限は、契約書のとおりに書き、「くわしくはお手元の契約書をご確認ください」を添えます。建物ごとに違う場合は、違うことを書きます。",
            "更新の手続き、駐車場や自転車置き場の申し込み、ごみの出し方など、問い合わせの多い順に。",
            "入居者向けの連絡先と、オーナー向け・入居希望者向けの連絡先を分けて書きます。1つの電話番号にまとめている場合は、そのことと、つながったときの案内を書きます。",
          ],
          after: [
            "これらの答えはよくある質問の形にするとAIに読まれやすくなります。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search)をご覧ください。",
          ],
        },
        {
          heading: "管理会社の変更を考えるオーナーへのページ",
          paragraphs: [
            "「管理会社を変えたい」は、オーナーがAIに聞く代表的な質問の一つです。いまの管理会社を悪く言うのではなく、切り替えの流れを事実として書くと、AIが手順を説明するときの材料になります。",
          ],
          list: [
            "流れ：ご相談 → 管理の内容と手数料のご説明（重要事項説明） → 契約 → いまの管理会社への解約の通知（予告期間は、いまの契約書で確かめていただく） → 書類と鍵、敷金の引き継ぎ → 入居者様へのお知らせ → 切り替え。",
            "引き継ぐもの：賃貸借契約書、入居者の名簿、敷金の精算、鍵、建物の点検と修繕の記録など。",
            "切り替えまでの期間は、自社の実績の範囲で「目安」として書き、いまの契約の予告期間で変わることを同じ文に書きます。",
            "切り替えの間の家賃の送金がどうなるかを書きます。オーナーが一番気にすることの一つです。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールとポータルの掲載をそろえる",
          list: [
            `Googleビジネスプロフィールの名前は実際の会社名・店名にします。「◯◯市 賃貸管理 家賃保証」のような地域名やサービス名を足すことは、ガイドラインで認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelines})`,
            "営業時間・電話番号・説明文を、サイトと同じにします。入居者の夜間の連絡先をプロフィールに書く場合は、サイトと同じ番号にします。",
            "物件ポータルに載せている会社情報（会社名、免許・登録番号、所在地、電話番号）を、自社サイトと同じにします。物件ポータルの物件ごとの情報は、成約したら早く下げます。",
            "口コミの依頼のしかたには決まりがあります。入居者やオーナーへの特典と口コミを結びつける前に、[口コミ・お客様の声とAI検索](/guide/agency-reviews-testimonials-ai-search)を読んでください。",
          ],
        },
        {
          heading: "構造化データ：RealEstateAgent＋Service",
          paragraphs: [
            `schema.orgでは、LocalBusiness（地域の事業者）の仲間の[RealEstateAgent](${SRC.realEstateAgent})が、賃貸管理会社に一番近い型です。会社の事実は RealEstateAgent に、オーナー向けの管理と入居者の窓口は、それぞれ別の Service に書きます。対応する地域は areaServed、扱う業務は knowsAbout で書けます。`,
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データの説明文は、サイトの本文と同じ文にします。管理手数料の率や、サブリースの家賃は構造化データに入れず、本文で条件と一緒に説明するほうが、条件のない数字だけが残る心配がありません。物件ごとの情報は、物件ポータルや物件のページの側で扱います。",
          ],
        },
        {
          heading: "WordPressの賃貸管理会社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「専門サービス」を選び、設定画面の「業種（schema.org型）」に RealEstateAgent と入れます。この欄には schema.org の型の名前を入れられ、その型で出力されます。",
            "会社名・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明文の最初の一文に「どの地域の賃貸住宅の管理会社か」と、賃貸住宅管理業の登録番号を書きます。",
            "「サービス」に、賃貸住宅の管理（オーナー様向け）、サブリース（している場合）、入居者様の窓口、管理会社の変更のご相談などを登録します（最大20件）。サービスは構造化データ（Service）とllms.txtに載ります。",
            "対応する地域（areaServed）と扱う業務（knowsAbout）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "オーナー向け（手数料・定期報告・サブリース・変更の流れ）と入居者向け（連絡先・夜間・退去）の答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を、それぞれのページに分けて置きます。",
            "/llms.txt を開き、会社概要・管理手数料・サブリース・入居者様へのページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "トップページと会社概要に、どの地域の賃貸住宅の管理会社かが一文で書かれている。",
            "賃貸住宅管理業の登録番号・登録年月日・有効期間が、標識と同じ表記で、文字で書かれている（仲介もする場合は宅建業の免許番号も別に）。",
            "管理戸数・入居率を書く場合、時点と数え方が同じ文にあり、サイト・プロフィール・資料で同じ数字。",
            "管理手数料のページに、決め方、含まれる業務、別料金の業務と料金が表で書かれている。",
            "定期報告の頻度と見本、家賃・敷金の分別管理、送金日が書かれている。",
            "サブリースをする場合、家賃の見直し、契約期間中の解除、オーナーからの解約の条件、修繕費の分担が、宣伝の言葉と同じ文・同じページにある。しない場合はそのことが書かれている。",
            "入居者向けのページに、営業時間内と夜間・休日の連絡先、誰が受けるか、受け付ける内容が書かれている。",
            "解約（退去）・更新の手続きが、契約書のとおりに書かれている。",
            "よくある質問がオーナー向けと入居者向けに分かれていて、本文と同じ答え。",
            "構造化データが RealEstateAgent＋Service で、llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、オーナーと入居者の両方の立場でAIに聞きます。オーナーの立場では「◯◯市 アパート 管理会社」「◯◯市 管理会社 変更」で名前が出るか、会社の名前を入れて「管理手数料に何が含まれる？」「家賃保証の家賃は下がる？」と聞いて答えがサイトと合っているかを見ます。入居者の立場では「◯◯ハウス管理 夜間 連絡先」と聞き、正しい番号が出るかを見ます。間違っていたら、どのページのどの文が元になったかを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "賃貸管理会社のAI検索対策は、何から始めればいいですか？", a: "まず会社概要に、どの地域の賃貸住宅の管理会社かと、賃貸住宅管理業の登録番号を文字で書きます。次に、オーナー向けの「管理手数料」のページ（含まれる業務と別料金の業務）と、入居者向けの「入居者様へ」のページ（営業時間内と夜間の連絡先）を作ります。そのうえで、同じ事実をGoogleビジネスプロフィールと構造化データ（RealEstateAgent）にそろえます。" },
        { q: "賃貸住宅管理業の登録番号は、サイトに載せる決まりがありますか？", a: "国土交通省のページで確認できたのは、営業所の見やすい場所に標識（登録番号などを書いたもの）を掲げる決まりで、サイトへの掲載には触れていませんでした。それでも、同じ事項を会社概要に文字で書いておくと、AIやオーナーが登録を確かめる材料になります。" },
        { q: "オーナー向けと入居者向けで、ページを分けたほうがいいですか？", a: "分けることをおすすめします。知りたいことがまったく違い、1つのページに混ぜると、AIが入居者の質問にオーナー向けの連絡先を答えるような取り違えが起きやすくなります。トップページから両方に1クリックで行けるようにしてください。" },
        { q: "サブリースの「家賃保証」と書いてもいいですか？", a: "書く場合は、家賃が見直されて減額になることがあること、契約期間中の解除の条件、オーナーからの解約には正当な事由が必要なことを、同じ文・同じページに書いてください。サブリースの広告には、賃貸住宅管理業法の誇大広告の禁止（法第28条）がかかります。" },
        { q: "管理戸数が200戸未満でも、AI検索対策の意味はありますか？", a: "あります。AIがオーナーの質問に答えるとき、地域・建物の種類・手数料に含まれる業務がはっきり書かれた会社のほうが、合う質問で名前が挙がりやすくなる可能性があります。登録の有無は事実のとおりに書いてください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、登録・手数料・サブリースの条件・入居者の窓口をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの管理会社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで会社の情報・管理のサービス・オーナー向けと入居者向けのよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleとGeminiはGoogle LLCの商標です。Apartment List、Birdeye、Yardi Breeze、PropertyManagerWebsites、PropertyManagement.com、Second Nature、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Property Managers: Owners and Residents | Nurevo",
      description: "AI search for property managers: your license, what the fee covers, rent-guarantee terms and after-hours contacts, written for owners and residents, with WordPress steps.",
      h1: "AI search for property management companies: answer owners and residents with licensing, fee and contact facts",
      lead: "The key to AI search optimization (AEO) for a property management company is to accept that two different people ask AI about you, owners and residents, and to put the facts each of them needs on your site as plain text. Owners need your license or registration, the areas and property types you manage, what the management fee includes and what costs extra, how you report, and any master-lease or rent-guarantee terms. Residents need your office-hours and after-hours contacts and how move-out, renewal and maintenance requests work. Most of these are facts you already keep for contracts and compliance; publishing them in the same words is the shortest route.",
      intro: [
        "Written December 19, 2026 (JST). The legal sources were checked at the links in the text on December 19, 2026. This article is not legal advice. Check advertising and disclosure rules for your state or country with your broker of record or counsel.",
        "AI answers change by day and by how a question is asked. The steps here make your company's facts easy for AI to read correctly; they do not guarantee that you will appear in an AI answer or rank higher.",
      ],
      sections: [
        {
          heading: "What AI is asked about property managers: owners and residents",
          paragraphs: [
            "A brokerage mostly gets listing questions such as \"pet-friendly 2-bedroom under $2,000 in Denver\". A property management company gets questions from two very different people: an owner looking for someone to manage a rental, and a resident who already lives in one of your buildings and needs help. The same AI assistant needs different facts for each.",
          ],
          table: {
            head: ["Who asks", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Owner", "\"Who manages single-family rentals in [county]?\"", "Areas served, property types you take on (single-family, small multifamily, condos), minimums"],
              ["Owner", "\"What does an 8% management fee include?\"", "How the fee is set (percent of rent collected, flat), what is included, what is billed separately"],
              ["Owner", "\"Is [company] licensed?\"", "License type and number, broker of record, the state register where it can be checked"],
              ["Owner", "\"Does a guaranteed-rent program ever lower the rent?\"", "Rent review terms, early termination terms, who pays for repairs"],
              ["Owner", "\"How do I switch property managers?\"", "Switching steps, what is handed over, how residents are notified, typical timing"],
              ["Resident", "\"Water leak at 2 a.m. What's [company]'s emergency number?\"", "Office-hours and after-hours contacts, who answers (your team or an answering service)"],
              ["Resident", "\"How much notice do I need to give to move out?\"", "Notice method and period (per the lease), move-out inspection steps, deposit return process"],
            ],
            caption: "These questions are illustrations for this article, not a measurement of how often they are asked.",
          },
          after: [
            `[Apartment List](${SRC.apartmentList}) (September 8, 2026) cites Agency Fifty3 research reported by the NAA in May 2026: ChatGPT's rental answers linked to listing services 73% of the time, to community websites 71% and to map results 35%. [Birdeye](${SRC.birdeye}) (updated June 9, 2026) reports from its own study that listing platforms account for around 60% of AI citations. Both are vendor figures, but they support a simple point: AI reads both portal listings and your own site, so the facts in each need to match.`,
          ],
        },
        {
          heading: "What the top articles leave out",
          paragraphs: [
            `On December 19, 2026 we read nine top-ranking articles in English and Japanese for queries such as \"property management AI search\". [Birdeye](${SRC.birdeye}), [Yardi Breeze](${SRC.yardi}) (January 2, 2026) and [Apartment List](${SRC.apartmentList}) focus on renters finding apartments; Apartment List is the most concrete, naming schema types and separating training crawlers from retrieval crawlers. [PropertyManagerWebsites](${SRC.pmw}) (updated June 29, 2026) and [PropertyManagement.com](${SRC.pmCom}) (August 14, 2025) focus on winning owners, and [Second Nature](${SRC.secondNature}) (July 23, 2026) on writing blog content. All six are written by vendors to introduce their own services.`,
            `On the Japanese side, [uravation's article on rental management companies](${SRC.uravation}) (September 2, 2026) is owner-focused and recommends writing the registration number as text. None of the articles we read designs separate content for owners and residents, covers licensing and advertising rules, shows structured data code, gives WordPress steps or describes a concrete way to measure results. This guide fills those gaps.`,
          ],
        },
        {
          heading: "Start with your license and what you actually do",
          paragraphs: [
            `Licensing for property managers is set state by state in the US. In California, for example, the Department of Real Estate's guide for landlords tells owners to check that a property manager's license is valid and active to collect rent and manage the property, and notes that resident property managers don't need a real estate license. [California DRE: landlord guide](${SRC.dre}) Check your own state's rules; this article does not cover them.`,
            `In Japan, a company managing 200 or more rental units (excluding its own) must register under the Rental Housing Management Business Act, whose registration rules took effect on June 15, 2021; the registration is valid for five years. [MLIT Kanto Regional Bureau](${SRC.ktr})`,
          ],
          table: {
            head: ["What to state", "Example"],
            rows: [
              ["What you are", "Residential property management for single-family homes and small apartment buildings in [county]"],
              ["License or registration", "License type, number and broker of record, written as text (not only in an image or footer badge)"],
              ["What you take on", "Property types you manage, and the ones you don't (for example, no HOAs or commercial)"],
              ["Portfolio numbers", "If you publish doors under management or occupancy, give the date and what was counted in the same sentence"],
              ["Who runs it", "Link to profiles for the broker of record and the people owners deal with"],
            ],
            caption: "Examples only. Write what matches your license and contracts.",
          },
          after: [
            "Keep the numbers the same on your home page, About page, Google Business Profile and owner sales materials. When the figures differ, AI cannot tell which is current and may repeat an old one.",
          ],
        },
        {
          heading: "For owners: what the management fee covers, and how you report",
          paragraphs: [
            "If your site only says \"8% management fee\", AI cannot answer \"is 8% a good deal?\" because it cannot see what the fee includes. Put a table on a Pricing page in the same words your management agreement uses.",
          ],
          table: {
            head: ["What to state", "Example"],
            rows: [
              ["How the fee is set", "\"8% of rent collected\" or \"$X per door per month\", and what happens in a vacant month, in the same sentence"],
              ["Included", "Rent collection and disbursement, resident communication, routine inspections (how often), move-out inspections"],
              ["Billed separately", "Leasing or placement fee, lease renewal fee, maintenance markup, eviction coordination. Give the fee or how it is calculated"],
              ["Reporting", "Owner statements (monthly), annual summaries, what each report contains, with a sample"],
              ["Funds", "How rent and deposits are held, and the disbursement date"],
              ["Term and cancellation", "Agreement term, renewal, notice period and steps when the owner cancels"],
            ],
            caption: "Use your own contract terms. This article does not give typical market fees.",
          },
          after: [
            "Avoid phrases like \"lowest fees in town\" or \"no management fee\" unless you can state, in the same sentence, what they are compared with and what else is charged. AI sometimes lifts a single sentence into its answer, so keep conditions next to the number. See [pricing pages and AI search](/guide/pricing-page-ai-search).",
          ],
        },
        {
          heading: "Rent-guarantee and master-lease programs",
          paragraphs: [
            `Some managers lease a whole building from the owner and sublet it, paying the owner a set rent. In Japan, advertising for these programs is regulated: the Rental Housing Management Business Act prohibits misleading advertising about the rent and changes to it, maintenance and its costs, and termination (Article 28), and treats failing to tell an owner that the rent may be reduced, or that the operator may terminate during the term, as improper solicitation (Article 29). [MLIT: sublease rules](${SRC.sublease}) Rules elsewhere differ, but the writing principle travels: put the conditions in the same sentence as the promise.`,
          ],
          list: [
            "Weak: \"Guaranteed rent for 30 years. No vacancy worries.\"",
            "Better: \"The agreement runs for 30 years. The rent we pay is reviewed at set intervals (for example, every two years) against local market rents and may be reduced. We may terminate during the term for the reasons set out in the agreement.\"",
            "State who pays for repairs and any rent-free period at the start, on the same page.",
            "Add \"Can the guaranteed rent go down?\" and \"Can I end the program early?\" to your FAQs, with the same answers as the page.",
            "If you don't offer such a program, say so, so AI does not assume you do.",
          ],
        },
        {
          heading: "For residents: contacts, office hours and after-hours service on one page",
          paragraphs: [
            "What residents usually ask AI is \"who do I call right now?\" If AI gives an old number, or one nobody answers after 5 p.m., both the resident and the owner suffer. Put resident facts on one Residents page, one click from the home page.",
          ],
          list: [
            "Office-hours contacts, hours and holiday closures (update the dates every year).",
            "After-hours contacts: who answers (your on-call team or an answering service), what counts as an emergency (water leak, no heat, lockout) and what waits until the next business day. Write \"24/7\" only if someone really answers 24/7.",
            "When to call 911, the fire department or the gas company before calling you.",
            "Move-out notice method and period as the lease states them, with \"see your lease for details\"; say so if it differs between properties.",
            "How to submit maintenance requests (portal, phone), renewals, parking and trash rules, in order of how often residents ask.",
            "Keep resident contacts separate from owner and prospective-tenant contacts, or say clearly if one number serves all three.",
          ],
          after: [
            `Listing text and resident pages are also advertising. In the US, the Fair Housing Act prohibits any notice, statement or advertisement for renting a dwelling that indicates a preference, limitation or discrimination based on race, color, religion, sex, handicap, familial status or national origin. [42 U.S.C. 3604(c)](${SRC.fha}) Review FAQ answers and AI-assisted listing copy with that in mind. For FAQ formatting, see [FAQ pages and AI search](/guide/faq-page-ai-search).`,
          ],
        },
        {
          heading: "A page for owners thinking about switching managers",
          paragraphs: [
            "\"How do I switch property managers?\" is a common owner question. Instead of criticizing other companies, describe the switch as a process. That gives AI material when it explains the steps.",
          ],
          list: [
            "Steps: consultation → explanation of services and fees → signed agreement → notice to the current manager (the notice period is in the owner's current agreement) → handover of leases, keys, deposits and records → notice to residents → go-live.",
            "What is handed over: leases, resident ledger, security deposits, keys, inspection and maintenance records.",
            "Give a typical time frame from your own experience, and say in the same sentence that the current agreement's notice period can change it.",
            "Say how rent disbursements are handled during the switch. It is one of the first things owners ask.",
          ],
        },
        {
          heading: "Align your Google Business Profile and listing sites",
          list: [
            `Use your real business name in your Google Business Profile. Adding locations or services, such as \"Best Property Management [City]\", is not allowed under the guidelines. [Google: guidelines for representing your business](${SRC.gbpGuidelinesEn})`,
            "Match hours, phone numbers and description to your site. If you list an after-hours number, use the same one as your Residents page.",
            "Match company details on listing portals (name, license, address, phone) to your site, and take down leased listings promptly.",
            "Rules apply to how you ask for reviews. Read [reviews, testimonials and AI search](/guide/agency-reviews-testimonials-ai-search) before linking any incentive to a review.",
          ],
        },
        {
          heading: "Structured data: RealEstateAgent + Service",
          paragraphs: [
            `Among schema.org's LocalBusiness types, [RealEstateAgent](${SRC.realEstateAgent}) is the closest fit for a property management company. Describe the company with RealEstateAgent and describe owner services and resident support as separate Service nodes. Use areaServed for the areas you cover and knowsAbout for what you manage.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Use the same wording in structured data as in the page text. Keep fee percentages and guaranteed-rent figures out of structured data and explain them in the text with their conditions, so a bare number never travels on its own. Individual listings belong on listing pages or portals.",
          ],
        },
        {
          heading: "Setup on a WordPress property management site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Professional services\", then enter RealEstateAgent in the business type (schema.org type) field in Settings. The field accepts any schema.org type name and outputs that type.",
            "Enter your name, address, phone and hours exactly as in your Google Business Profile. Start the description with the area and kind of property you manage and your license number.",
            "Under Services, add owner management, any rent-guarantee program, resident support and switching consultations (up to 20). Services appear in structured data (Service) and in llms.txt.",
            "There is no field for service area (areaServed) or topics (knowsAbout), so add them with the webmcp_canary_business_node filter below, using the same values as your page text. If Yoast SEO or another SEO plugin is active, values it already outputs take priority.",
            "Enter owner answers (fees, reporting, guaranteed rent, switching) and resident answers (contacts, after-hours, move-out) as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on the matching pages.",
            "Open /llms.txt and check that your About, Pricing, guaranteed-rent and Residents pages are listed. Run the diagnosis on the AEO score screen and fix what it flags.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply on other platforms. Enter your URL in the [free check](/check), no sign-up required, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Your home and About pages say in one sentence which areas and property types you manage.",
            "Your license or registration (type, number, broker of record) is written as text.",
            "Portfolio numbers, if shown, carry a date and a definition, and match across site, profile and materials.",
            "A Pricing page lists how the fee is set, what is included and what is billed separately.",
            "Owner reporting frequency, a sample report, how funds are held and the disbursement date are stated.",
            "Any rent-guarantee program states rent review, early termination and repair costs on the same page as the promise; if you have none, you say so.",
            "A Residents page lists office-hours and after-hours contacts, who answers and what counts as an emergency.",
            "Move-out and renewal steps follow the lease.",
            "FAQs are split into owner and resident sets and match the page text, reviewed against fair housing rules.",
            "Structured data uses RealEstateAgent + Service, and llms.txt lists your main pages. [What is llms.txt?](/guide/llms-txt)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once your pages are in order, ask AI as both an owner and a resident. As an owner, check whether you are named for \"property management company for single-family rentals in [county]\" and \"switch property managers [city]\", then ask with your name: \"What does [company]'s management fee include?\" and \"Can [company]'s guaranteed rent go down?\" As a resident, ask \"[company] after-hours emergency number\" and check the number. When something is wrong, find the page and sentence it came from and fix that.",
            "AI answers change between runs, so ask the same questions several times, spread over time, and keep a record. Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your name) are put to Perplexity, and the plugin records whether the answers named you or cited your site. The Pro plan (from $99/month) adds AI visibility measurement in beta, with competitor comparison and history (currently on Perplexity). Both sample answers rather than observing every response. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a property management company start with AI search?", a: "First, state on your About page which areas and property types you manage and your license number, as text. Then add an owner Pricing page (what the fee includes and what costs extra) and a Residents page (office-hours and after-hours contacts). After that, align the same facts in your Google Business Profile and structured data (RealEstateAgent)." },
        { q: "Should owner and resident content be on separate pages?", a: "Yes. They want different things, and mixing them makes it more likely that AI gives a resident the owner sales line, or the other way round. Link both from the home page." },
        { q: "Can we advertise \"guaranteed rent\"?", a: "If you do, state in the same sentence and on the same page when and how the rent is reviewed, whether it can go down, and when either side can end the agreement. Japan regulates this advertising directly; elsewhere, check your local rules." },
        { q: "Is AI search worth it for a small management company?", a: "Yes. When AI answers an owner's question, a company that clearly states its area, property types and what its fee covers may be more likely to be named for questions that fit it. Size matters less than clear facts." },
        { q: "Should fees go in structured data?", a: "We do not recommend it. Fees depend on the property and the services chosen. Put company and service facts in structured data, and explain fees in the page text with their conditions." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee ChatGPT recommends us?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your license, fees, program terms and resident contacts easy for AI to read, and keep checking whether it is mentioned and correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your management company's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your company facts, management services and owner and resident FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Apartment List, Birdeye, Yardi Breeze, PropertyManagerWebsites, PropertyManagement.com, Second Nature, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
