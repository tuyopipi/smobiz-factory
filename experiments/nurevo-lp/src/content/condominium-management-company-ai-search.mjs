// Content page (industry): AI search (AEO) for condominium management companies
// (分譲マンションの管理会社 / community association management companies).
// Angle: three people ask AI about a condo management company - the 管理組合
// (board / repair committee) choosing or replacing a company, residents who need a
// contact now, and buyers checking how a building is run. In Japan most of the facts
// AI needs are already fixed by the マンション管理適正化法 (registration sign,
// 管理業務主任者 per 30 組合, 重要事項説明 one week ahead, segregated accounts, monthly
// statements, 管理事務の報告, no bulk subcontracting of 基幹事務), plus the industry's
// 管理適正評価制度 and MLIT's 外部管理者方式 guideline (revised 2026-04-01).
// en: the same three-audience structure for US community association management,
// with CAI's AAMC accreditation criteria and AppFolio's 2022 board survey.
// Separate from rental-property-management-ai-search (unmerged #293: 賃貸住宅の管理,
// owners and tenants), real-estate-ai-search (#73, brokerage), switching-pages-ai-search
// (switching pages in general) and pricing-page-ai-search.
//
// Written 2026-12-20 11時 (JST).
//
// Nurevo facts (plugin source 0.9.2): wizard card "Professional services" (専門サービス)
// defaults to ProfessionalService; business type field takes a schema.org type name;
// Services up to 20; webmcp_canary_business_node filter; FAQ block / [nurevo_faq];
// free monthly check: three questions to Perplexity from type and area, never the name;
// Pro measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All
// in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-20):
// - 中部地方整備局 pamphlet (令和6年6月30日改訂): 管理業務主任者 事務所ごと専任、
//   30組合に1名以上 (第56条); 重要事項説明 at 説明会 by 管理業務主任者, documents and
//   date/place to all 区分所有者 1 week before, also posted; 記名 (第72条); same-terms
//   renewal still needs the document to all; 自動更新 not possible; 契約成立時の書面
//   (第73条); 基幹事務の一括再委託禁止 (第74条); 分別管理 (第76条): 収納口座→保管口座
//   翌月末日まで, 保証契約 1か月分, no 印鑑等 of 保管口座; 会計の収支の書面 monthly by
//   翌月末日 (規則87条5項); 管理事務の報告 定期に by 管理業務主任者 (第77条); 標識
//   (第71条); 帳簿 5 years.
// - 中国地方整備局 points pamphlet (2020.12, 令和6年 rule change noted): 規則61条
//   count = 組合数 ÷ 30 rounded up; 重要事項 items 規則84条; 財産分別管理の方法の変更 is
//   not 同一条件; penalties by item.
// - マンション管理業協会 press release 2025-10-10: 管理適正評価制度 registrations 9,702
//   (2025-09-30), ★5 3,133 (32%), ★4 4,080 (42%), ★3 2,114 (22%), ★2 370 (4%);
//   slides 2023-02-20 (posted on MLIT): five categories (管理体制20・建築設備20・
//   管理組合収支40・耐震性10・生活関連10), assessed by trained 管理業務主任者 or
//   マンション管理士, disclosed after the 総会 decides.
// - MLIT press 2024-06-07 (外部管理者方式等に関するガイドライン策定) and 2026-04-01
//   (改訂, aligned with the 2025 law amendment): 管理業者管理者方式 - 自己取引・グループ
//   会社との取引 explained beforehand at a 説明会 with the 重要な事実; at least one
//   監事 an outside expert and one a 区分所有者 (望ましい); manager does not hold the
//   組合's 印鑑等 (原則); 分譲業者's 重要事項説明 says whether the method is used.
// - 吹田市 seminar slides (大阪府マンション管理士会, 2025-03-08): evaluation viewpoints
//   (フロント担当, 標準管理委託契約書, 緊急対応, 会計報告, 相見積もり, 近隣物件).
// - ゴールドオンライン (2026-11-25, マンション管理士 村上智史): one building, 15%超 cut
//   after replacing the company.
// - CAI Common Ground Sept/Oct 2025 "The Perfect Match": AAMC criteria (3 years,
//   PCAM senior manager, 50% CMCA among managers with 2+ years, insurance, code of
//   ethics); directory at caionline.org/credpro.
// - AppFolio blog 2022-03-15 (with HOA-USA): 75% top three = funds management and
//   financial reporting; 23% would recommend current/most recent company; switching
//   reasons 66% unresponsiveness, 65% follow-through, 61% service.
// Top articles read (see PR): uravation 賃貸管理 (2026-09-02), uravation 大規模修繕・
// 防水 (09-08), assist マンション買取 (01-31), ai-market マンション管理×AI (upd 08-08),
// ゴールドオンライン (11-25), 吹田市 seminar (2025-03-08) / Vantaca (2026-04-20),
// PropertyManagerWebsites (upd 07-10), Condo Control (2021-10-07), CAI blog
// (2025-09-25), FirstService Residential (2026-11-06), AppFolio (2022-03-15), Trakkr
// (2026-07-01). mansion-review.jp refused (robots.txt).
// Not stated (not verified): typical 管理委託費 levels, how many 管理組合 replace
// their company each year, registration validity period, 管理計画認定制度 counts,
// the full 2025 区分所有法 amendment, US state licensing rules.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  cbr: "https://www.cbr.mlit.go.jp/kensei/info/pdf/mansionpanf_r060630.pdf",
  cgr: "https://www.cgr.mlit.go.jp/chiki/Kensei/kensetu/pdf/mansion_point.pdf",
  kanrikyo: "https://www.kanrikyo.or.jp/news/data/20251010presschousa.pdf",
  kanrikyoSlides: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001588475.pdf",
  gaibu2024: "https://www.mlit.go.jp/report/press/house03_hh_000205.html",
  gaibu2026: "https://www.mlit.go.jp/report/press/house03_hh_000262.html",
  gaibuSummary: "https://www.mlit.go.jp/report/press/content/001993951.pdf",
  suita: "https://www.city.suita.osaka.jp/_res/projects/default_project/_page_/001/041/937/2026012402.pdf",
  gentosha: "https://gentosha-go.com/articles/-/82519?page=2",
  uravation: "https://uravation.com/llmo/chintai-kanri-llmo-taisaku/",
  uravationShuzen: "https://uravation.com/llmo/daikibo-shuzen-bosui-llmo-taisaku/",
  assist: "https://assist-all.co.jp/note/mansion-buyout-llmo-ai-strategy-ng/",
  aiMarket: "https://ai-market.jp/industry/ai-condominium-management/",
  vantaca: "https://www.vantaca.com/blog/how-community-association-management-companies-grow-beyond-referrals",
  pmw: "https://www.propertymanagerwebsites.com/blog/ai-recommends-property-managers-website",
  condoControl: "https://www.condocontrol.com/blog/how-to-choose-the-right-homeowner-association-management-company/",
  caiBlog: "https://blog.caionline.org/hiring-a-community-management-company/",
  caiPdf: "https://www.caionline.org/getmedia/9839f324-3fad-4ab3-9853-2313b83033bd/the-perfect-match-cg-sept-oct-2025-reprint.pdf",
  fsr: "https://www.fsresidential.com/corporate/news-and-articles/articles/how-to-find-an-hoa-management-company/",
  appfolio: "https://www.appfolio.com/blog/new-research-reveals-what-hoa-board-members-want",
  trakkr: "https://trakkr.ai/resources/industry-tools/best-ai-search-optimization-tools-for-property-management-companies",
  professionalService: "https://schema.org/ProfessionalService",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.jp/#organization",
      "name": "例マンションサービス（例）",
      "description": "◯◯県で分譲マンションの管理組合から管理を受託している管理会社です。マンション管理業者 登録番号 国土交通大臣（◯）第◯◯◯◯◯◯号。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": { "@type": "AdministrativeArea", "name": "◯◯県" }
    },
    {
      "@type": "Service",
      "name": "マンション管理の受託（管理組合様向け）",
      "serviceType": "分譲マンション管理",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "事務管理業務（会計・出納・理事会と総会の支援）、管理員業務、清掃業務、建物・設備の点検を行います。委託費に含まれる業務は「管理委託の内容」のページに書いています。"
    },
    {
      "@type": "Service",
      "name": "居住者様の窓口・緊急受付",
      "serviceType": "居住者サポート",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "営業時間内はフロント担当が、夜間・休日の漏水や設備の故障は緊急受付センターが受け付けます。連絡先は「居住者の皆様へ」のページに書いています。"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.com/#organization",
      "name": "Example Community Management (example)",
      "description": "Community association management for condominium and HOA communities in Example County. AAMC-accredited by CAI (example).",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "FL",
        "addressLocality": "Example City",
        "streetAddress": "123 Example St"
      },
      "openingHours": "Mo-Fr 09:00-17:00",
      "areaServed": { "@type": "AdministrativeArea", "name": "Example County" }
    },
    {
      "@type": "Service",
      "name": "Full-service association management (for boards)",
      "serviceType": "Community association management",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Financial management and reporting, assessment collection, vendor management, board meeting support and on-site or portfolio management. What the fee covers is listed on our Services page."
    },
    {
      "@type": "Service",
      "name": "Resident support and after-hours emergencies",
      "serviceType": "Resident services",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Office-hours support by your community manager; after-hours emergencies such as leaks are taken by our emergency line, listed on the Residents page."
    }
  ]
}`;

const PHP_JA = `// 対応エリアと扱う業務を事業者のノードに足す（値は本文と同じにする）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'AdministrativeArea', 'name' => '◯◯県'),
    );
    $node['knowsAbout'] = array('分譲マンション管理', '管理組合の会計', '長期修繕計画', '大規模修繕の支援');
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add the service area and what you manage to the business node (same values as the page text)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'AdministrativeArea', 'name' => 'Example County'),
    );
    $node['knowsAbout'] = array('Condominium association management', 'HOA management', 'Reserve studies coordination', 'Assessment collection');
    return $node;
}, 10, 2);`;

export default {
  slug: "condominium-management-company-ai-search",
  targetQueries: [
    "マンション管理会社 AI検索対策",
    "マンション管理会社 LLMO ホームページ",
    "マンション管理会社 変更 ChatGPT",
    "HOA management company AI search optimization",
    "condo management company ChatGPT recommendations",
    "community association management company marketing AI",
  ],
  related: ["switching-pages-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "company-profile-page-ai-search", "multi-location-business-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "マンション管理会社のAI検索対策：管理組合・居住者・購入検討者 | Nurevo",
      description: "分譲マンションの管理会社のAI検索対策。登録番号・管理業務主任者・委託費の内訳・お金の管理・緊急受付を、管理組合・居住者・購入検討者の質問ごとにAIに正しく読ませる手順とWordPressの例。",
      h1: "マンション管理会社のAI検索対策：管理組合・居住者・購入検討者の質問に、法律で決まった事実で答える",
      lead: "分譲マンションの管理会社のAI検索対策（AEO）は、AIに聞く人を「管理組合（理事会）」「居住者」「購入を考えている人」の3人に分け、それぞれの質問に答える事実を文字でサイトに書くことから始まります。管理組合には、マンション管理業者の登録番号、管理業務主任者の体制、管理委託費に含まれる業務、お金の管理のしかた、報告のしかた、管理会社を変えるときの流れを。居住者には営業時間内と夜間の連絡先を。購入検討者には、管理適正評価などを公開しているかどうかを書きます。その多くはマンション管理適正化法で、重要事項説明や契約書面にすでに書いているはずの事実です。",
      intro: [
        "作成日：2026年12月20日（JST）。国土交通省・地方整備局・マンション管理業協会の資料は、本文のリンク先で2026年12月20日に確認しました。この記事は法的な助言ではありません。表示の判断は、契約書・社内の担当者と、必要に応じて専門家に確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがあなたの会社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "マンション管理会社でAIに聞かれること：3人の質問",
          paragraphs: [
            "賃貸の管理会社がオーナーと入居者を相手にするのに対し、分譲マンションの管理会社の契約の相手は管理組合です。管理会社を選ぶのは理事会と総会で、日々困って連絡してくるのは居住者、さらにマンションを買う前の人が「このマンションの管理はどうか」を調べます。同じAIに、3人がまったく違う質問をします。",
          ],
          table: {
            head: ["聞く人", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["管理組合（理事・修繕委員）", "「管理会社を変えたい。◯◯市で30戸くらいのマンションを受けてくれる会社は？」", "受託する地域と規模、受託している棟数・戸数（時点つき）、変更の流れ"],
              ["管理組合", "「管理委託費に何が含まれる？」", "事務管理・管理員・清掃・建物設備の点検の区分、別料金の業務とその料金"],
              ["管理組合", "「この管理会社は登録している？主任者は足りている？」", "マンション管理業者の登録番号、管理業務主任者の人数と受託組合数"],
              ["管理組合", "「管理会社に理事長をやってもらう方式は大丈夫？」", "管理業者管理者方式を受けるか、受けるなら利益相反の説明・監事・印鑑の扱い"],
              ["居住者", "「夜中に上の階から漏水。◯◯マンションの管理会社の連絡先は？」", "営業時間内と夜間・休日の連絡先、誰が受けるか、受け付ける内容"],
              ["購入検討者", "「◯◯マンションの管理はちゃんとしている？」", "管理適正評価などを公開しているか、公開している場合の見方の説明"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            "このうち、管理会社が自社のサイトで答えを用意できるのは、主に管理組合と居住者の質問です。購入検討者の質問は個別のマンションの事実で、管理組合が公開を決めるものなので、管理会社は「どこで何を公開できるか」を説明する役になります。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月20日に、日本語と英語で「マンション管理会社 AI検索対策」「HOA management company AI search」などの上位記事を13本読みました。日本語では、AI検索の観点で分譲マンションの管理会社を扱った記事は見つからず、近いのは[uravationの賃貸管理会社の記事](${SRC.uravation})（2026年9月2日）と、管理組合が修繕会社をAIに聞くことを扱った[同じサイトの大規模修繕・防水工事の記事](${SRC.uravationShuzen})（2026年9月8日）でした。どちらも登録番号を文字で書く点や数えられる形で書く点は押さえていますが、マンション管理適正化法の開示の項目、構造化データの例、WordPressの手順はありません。[アシストのマンション買取の記事](${SRC.assist})（2026年1月31日）は売主の質問が中心で、出典がありません。[AI Marketの記事](${SRC.aiMarket})（2026年8月8日更新）は管理業務へのAIの活用で、選ばれ方の話ではありません。`,
            `管理組合の側の記事として、[大阪府マンション管理士会の吹田市のセミナー資料](${SRC.suita})（2025年3月8日）は、管理会社を評価する観点（フロント担当、標準管理委託契約書との違い、緊急対応、会計報告、相見積もりへの姿勢）を挙げ、[ゴールドオンラインの記事](${SRC.gentosha})（2026年11月25日）は1棟の管理会社の変更の例を紹介しています。英語では、[Vantaca](${SRC.vantaca})（2026年4月20日）・[PropertyManagerWebsites](${SRC.pmw})（2026年7月10日更新）・[Trakkr](${SRC.trakkr})（2026年7月1日）がAIに選ばれることを、[CAI](${SRC.caiBlog})・[FirstService Residential](${SRC.fsr})・[Condo Control](${SRC.condoControl})が理事会の選び方を扱っています。どの記事も、管理組合が見る観点と、会社のサイトに書く事実を結びつけておらず、3人の質問を分けた設計、日本の法定の項目、構造化データ、WordPressの手順、測り方は書かれていません。この記事はそれを埋めます。`,
          ],
        },
        {
          heading: "まず書く：登録番号と、管理業務主任者の体制",
          paragraphs: [
            `マンション管理業者は、事務所ごとに標識を掲げ（第71条）、管理業務主任者を事務所ごとに専任で、受託している管理組合30組合に1名以上の割合で置きます（第56条）。[中部地方整備局：マンション管理業者の業務（令和6年6月30日改訂）](${SRC.cbr}) 数え方は組合数を30で割って切り上げ（1〜30組合で1名、31〜60組合で2名）です。[中国地方整備局：マンション管理業務のポイント](${SRC.cgr})`,
            "どちらの資料も、サイトに載せることまでは決めていません。それでも同じ事実を会社概要に文字で書くと、AIが「この会社は登録しているか」「主任者は足りているか」に答える材料になり、理事は書類と照らし合わせられます。",
          ],
          table: {
            head: ["書く項目", "書き方の例"],
            rows: [
              ["何をする会社か", "当社は◯◯県で、分譲マンションの管理組合から管理を受託している管理会社です"],
              ["マンション管理業者の登録", "登録番号と登録の有効期間を、標識と同じ表記で、画像ではなく文字で"],
              ["管理業務主任者", "在籍人数と受託管理組合数を、「2026年◯月末時点」と時点つきで。事務所ごとの専任の主任者"],
              ["受託の実績", "受託棟数・戸数、受託する規模（小規模・大規模・複合用途）と地域。数えた時点と数え方を同じ文に"],
              ["ほかの登録・許可", "建設業の許可、宅地建物取引業の免許など、別の業務の登録は別の行に。マンション管理業の登録と混ぜない"],
              ["業界団体", "加入している団体の名前。団体の名前を出すときは、それが国の登録ではないことがわかる書き方に"],
            ],
            caption: "書き方は例です。自社の登録と契約の内容に合わせて書いてください。",
          },
          after: [
            "受託棟数・戸数は、トップページ・会社概要・Googleビジネスプロフィール・提案書で同じにします。数字がページごとに違うと、AIはどれが正しいか判断できず、古い数字を答えることがあります。",
          ],
        },
        {
          heading: "管理組合向け：委託費に含まれる業務と、別料金の業務",
          paragraphs: [
            "「委託費が月◯円」とだけ書かれたサイトでは、AIは「何が含まれるのか」「高いのか安いのか」に答えられません。理事会が比べたいのは、金額よりも、その金額で何をしてくれるかです。重要事項説明と契約書で使っている業務の区分のまま、含まれる業務と別料金の業務を書きます。",
          ],
          table: {
            head: ["業務の区分", "書くこと"],
            rows: [
              ["事務管理業務", "会計（収入・支出の調定、出納）、理事会・総会の支援（資料の作成、議事録の案）、長期修繕計画の見直しの提案の範囲"],
              ["管理員業務", "勤務の形（常駐・日勤・巡回）、曜日と時間、休みの日の扱い"],
              ["清掃業務", "日常清掃の頻度、定期清掃（床の洗浄など）の回数"],
              ["建物・設備の管理", "法定点検と日常の点検のうち、委託費に含まれるもの。含まれない点検は料金か料金の決め方"],
              ["緊急対応", "夜間・休日の受付と駆けつけの体制。誰が受けるか（自社か委託先か）"],
              ["別料金の業務", "大規模修繕の発注の支援、総会の追加開催、駐車場の募集など。料金か、料金の決め方"],
            ],
            caption: "業務の区分は説明のための例です。自社の契約書の区分で書いてください。一般的な委託費の相場の数字は、この記事では示していません。",
          },
          after: [
            `サイトに載せる一般的な説明と、個別の管理組合への見積もりは分けます。サイトでは「1戸あたり月◯円から」のような数字より、「委託費は戸数・管理員の勤務の形・設備で決まります。見積もりでは業務ごとの内訳をお出しします」と、決まり方と内訳の出し方を書くほうが、条件のない数字が独り歩きしません。料金ページ全般の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)をご覧ください。`,
          ],
        },
        {
          heading: "お金の管理と報告：理事会がいちばん気にすること",
          paragraphs: [
            `管理組合のお金の管理には、具体的な決まりがあります。収納口座に入った修繕積立金などは翌月末日までに保管口座に移し、収納口座の方式では原則として1か月分の保証契約を結び、管理会社は保管口座の印鑑などを持たない、というものです（第76条）。毎月の会計の収支の書面は翌月末日までに管理者等に渡し、管理事務の報告は管理業務主任者が定期に行います（第77条）。[中部地方整備局のパンフレット](${SRC.cbr})`,
            "これらは、理事が「この会社にお金を任せて大丈夫か」をAIに聞いたときの答えの元になる事実です。自社が採っている方式を、法律の言葉で書きます。",
          ],
          list: [
            "お金の管理の方式（法律の区分のどれか）、保管口座の名義は管理組合であること、印鑑・通帳の保管者。",
            "保証契約の有無と、保証の額の考え方（1か月分）。",
            "毎月の会計報告の届け方（書面・オンライン）と届く時期、年に一度の管理事務の報告の流れと、報告する人（管理業務主任者）。",
            "基幹事務（会計・出納・修繕の企画などの基本的な業務）を一括して他社に再委託していないこと（第74条）と、再委託している業務があればその範囲。",
            "報告書の見本（数字を伏せたもの）を1枚載せると、理事は「どんな報告が来るか」を事前に見られます。",
          ],
        },
        {
          heading: "重要事項説明と契約の更新：AIに誤解させない書き方",
          paragraphs: [
            `新しく契約するときや条件を変えて更新するときは、管理業務主任者が説明会を開いて重要事項を説明し、その1週間前までに区分所有者全員に重要事項の書面と説明会の日時・場所を届け、掲示もします（第72条）。同じ条件で更新するときも、区分所有者全員に書面を届けます。管理委託契約の自動更新はできません。[中部地方整備局のパンフレット](${SRC.cbr}) お金の管理の方法を変える更新は、同じ条件とはみなされません。[中国地方整備局の資料](${SRC.cgr})`,
            "サイトのよくある質問で「契約は自動で更新されますか？」「管理会社を変えるにはどれくらい前に決めればいいですか？」に答えるときは、この決まりと矛盾しない書き方にします。たとえば「契約の更新や新しい契約の前には、管理業務主任者が説明会を開き、その1週間前までに区分所有者の皆様に書面をお届けします」のように書きます。",
          ],
        },
        {
          heading: "管理会社を変えたい管理組合へのページ",
          paragraphs: [
            "「管理会社を変えたい」は、管理組合がAIに聞く代表的な質問です。いまの管理会社を悪く言うのではなく、変更の流れを事実として書くと、AIが手順を説明するときの材料になります。変更のページ全般の作り方は[乗り換えページのAI検索対策](/guide/switching-pages-ai-search)をご覧ください。",
          ],
          list: [
            "流れ：理事会でのご相談 → 現地の確認と見積もり（業務ごとの内訳） → 理事会での比較 → 重要事項説明会（1週間前までに書面） → 総会での決議 → いまの管理会社への解約の通知（予告の期間は、いまの契約書で確かめていただく） → 書類・会計・鍵の引き継ぎ → 居住者の皆様へのお知らせ → 切り替え。",
            "引き継ぐもの：管理規約・使用細則、総会と理事会の議事録、会計の帳簿と通帳、長期修繕計画と修繕の記録、設備の点検の記録、鍵、居住者の名簿。",
            "切り替えまでの期間は、自社の実績の範囲で「目安」として書き、いまの契約の予告期間と総会の時期で変わることを同じ文に書きます。",
            "見積もりは無料か、現地の確認にどれくらいかかるか、理事会の資料を作るかを書きます。理事は「相談すると断りにくくなるか」も気にしています。",
            "変更してコストが下がった例を載せる場合は、1棟の事例であることと、何が変わったか（業務の内容も変えたか）を同じ文に書きます。「必ず◯%下がる」とは書きません。",
          ],
        },
        {
          heading: "管理会社が管理者になる方式（管理業者管理者方式）を受ける場合",
          paragraphs: [
            `理事のなり手が少ないマンションでは、管理会社が管理者（理事長の役）を務める方式を検討することがあります。国土交通省は2024年6月7日に「マンションにおける外部管理者方式等に関するガイドライン」を作り、2026年4月1日に法改正に合わせて改訂しました。[国土交通省：策定](${SRC.gaibu2024})／[国土交通省：改訂](${SRC.gaibu2026}) 改訂の概要では、管理業者が管理者として自社やグループ会社と取引するときは、事前に説明会で重要な事実を区分所有者に説明すること、監事のうち1人は外部の専門家、1人は区分所有者が望ましいこと、管理者は管理組合の口座の印鑑などを原則として持たないことなどが示されています。[改訂の概要](${SRC.gaibuSummary})`,
            "この方式を受ける会社は、サイトにも同じ項目を書きます。受けない会社は「受けていません」と書くと、AIが誤って「受けている」と答えるのを防げます。",
          ],
          list: [
            "受けるかどうか、受ける場合の対象（既存のマンション・新築）。",
            "自社やグループ会社に工事などを発注するときの説明のしかた（事前の説明会、相見積もり）。",
            "監事の置き方と監査のしかた、通帳・印鑑の保管者。",
            "管理者をやめるときの手続き。",
          ],
        },
        {
          heading: "居住者向け：連絡先と夜間の受付を一つのページに",
          paragraphs: [
            "居住者がAIに聞くのは、多くの場合「今どこに連絡すればいいか」です。AIが古い番号や、夜は出ない番号を答えると、居住者も管理組合も困ります。居住者向けの事実は「居住者の皆様へ」のような一つのページにまとめ、トップページから1クリックで行けるようにします。",
          ],
          list: [
            "営業時間内の連絡先（フロント担当・管理員室）と受付時間、年末年始の休み（期間は毎年書き直す）。",
            "夜間・休日の連絡先と、誰が受けるか、受け付ける内容（漏水・設備の故障・エレベーターの停止など）。「24時間対応」と書くのは、実際に24時間受けている場合だけにします。",
            "火事や命にかかわるときは先に119番・110番、ガスのにおいはガス会社へ、のように管理会社より先に連絡する先。",
            "専有部分（部屋の中）の故障は誰に連絡するか、共用部分とどう分かれるか。分かれ方は管理規約で決まるので「くわしくは管理規約をご確認ください」を添えます。",
            "マンションごとに連絡先が違う場合は、マンション名で探せるようにするか、共用部の掲示を見るよう案内します。",
          ],
        },
        {
          heading: "購入検討者向け：管理適正評価などの説明",
          paragraphs: [
            `マンション管理業協会の「マンション管理適正評価制度」は、管理体制・建築設備・管理組合収支・耐震性・生活関連の5つの区分を点数にし、星の数で表す仕組みです。研修を受けた管理業務主任者かマンション管理士が評価し、管理組合が総会で決めてから公開します。[マンション管理業協会の資料（2023年2月20日）](${SRC.kanrikyoSlides}) 2025年9月30日時点で9,702件が登録され、星5つが3,133件（32%）、星4つが4,080件（42%）でした。[マンション管理業協会（2025年10月10日）](${SRC.kanrikyo})`,
            "公開するかどうかは管理組合が決めることです。管理会社のサイトでは、制度の説明、自社が評価の登録を支援していること（している場合）、公開を決めた管理組合のマンションをどこで確かめられるかを書きます。これは業界団体の制度で、国の認定とは別のものなので、混ぜない書き方にします。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールと支店のページをそろえる",
          list: [
            `Googleビジネスプロフィールの名前は実際の会社名・支店名にします。「◯◯市 マンション管理 変更相談」のような言葉を足すことは、ガイドラインで認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelines})`,
            "支店ごとにプロフィールがある場合は、住所・電話番号・営業時間を、支店のページと同じにします。支店のページの作り方は[複数店舗のAI検索対策](/guide/multi-location-business-ai-search)をご覧ください。",
            "居住者の夜間の連絡先をプロフィールに書く場合は、サイトと同じ番号にします。",
            "口コミの依頼のしかたには決まりがあります。特典と口コミを結びつける前に、[口コミ・お客様の声とAI検索](/guide/agency-reviews-testimonials-ai-search)を読んでください。",
          ],
        },
        {
          heading: "構造化データ：ProfessionalService＋Service",
          paragraphs: [
            `schema.orgには管理会社専用の型がないため、地域の事業者（LocalBusiness）の仲間の[ProfessionalService](${SRC.professionalService})で会社の事実を書き、管理組合向けの管理の受託と居住者の窓口を、それぞれ別の Service に書きます。対応する地域は areaServed、扱う業務は knowsAbout で書けます。`,
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データの説明文は、サイトの本文と同じ文にします。委託費の金額や、個別のマンションの評価は構造化データに入れず、本文で条件と一緒に説明します。",
          ],
        },
        {
          heading: "WordPressのマンション管理会社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「専門サービス」を選びます。業種は ProfessionalService で出力されます。設定画面の「業種（schema.org型）」には schema.org の型の名前を入れられます。",
            "会社名・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明文の最初の一文に「どの地域で分譲マンションの管理を受託している会社か」と、マンション管理業者の登録番号を書きます。",
            "「サービス」に、マンション管理の受託、管理会社の変更のご相談、大規模修繕の支援、居住者様の窓口などを登録します（最大20件）。サービスは構造化データ（Service）とllms.txtに載ります。",
            "対応する地域（areaServed）と扱う業務（knowsAbout）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "管理組合向け（委託費の内訳・お金の管理・報告・変更の流れ）と居住者向け（連絡先・夜間）の答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を、それぞれのページに分けて置きます。",
            "/llms.txt を開き、会社概要・管理委託の内容・変更のご相談・居住者の皆様へのページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "トップページと会社概要に、どの地域で分譲マンションの管理を受託している会社かが一文で書かれている。",
            "マンション管理業者の登録番号が、標識と同じ表記で、文字で書かれている。",
            "管理業務主任者の人数と受託管理組合数が、時点つきで書かれている。",
            "受託棟数・戸数の時点と数え方が同じ文にあり、サイト・プロフィール・提案書で同じ数字。",
            "管理委託の内容のページに、業務の区分ごとの中身と、別料金の業務と料金の決め方が書かれている。",
            "お金の管理の方式、保証契約、印鑑・通帳の保管者、毎月の会計報告と管理事務の報告の流れが書かれている。",
            "管理会社の変更の流れ（重要事項説明会と総会を含む）と、引き継ぐものが書かれている。",
            "管理業者管理者方式を受けるかどうかが書かれ、受ける場合は利益相反の説明・監事・印鑑の扱いがある。",
            "居住者向けのページに、営業時間内と夜間・休日の連絡先、誰が受けるか、専有部分と共用部分の連絡先の違いがある。",
            "構造化データが ProfessionalService＋Service で、llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、3人の立場でAIに聞きます。管理組合の立場では「◯◯市 マンション 管理会社 変更」「◯◯市 小規模マンション 管理会社」で名前が出るか、会社の名前を入れて「委託費に何が含まれる？」「お金の管理はどうしている？」と聞いて答えがサイトと合っているかを見ます。居住者の立場では「◯◯マンションサービス 夜間 連絡先」と聞き、正しい番号が出るかを見ます。間違っていたら、どのページのどの文が元になったかを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "マンション管理会社のAI検索対策は、何から始めればいいですか？", a: "まず会社概要に、どの地域で分譲マンションの管理を受託している会社かと、マンション管理業者の登録番号、管理業務主任者の人数と受託管理組合数を、時点つきで文字で書きます。次に、管理組合向けの「管理委託の内容」と「お金の管理と報告」、居住者向けの「連絡先と夜間の受付」のページを作り、同じ事実をGoogleビジネスプロフィールと構造化データにそろえます。" },
        { q: "賃貸の管理会社の対策と何が違いますか？", a: "契約の相手が管理組合で、選ぶのが理事会と総会である点です。そのため、オーナー1人に向けた手数料の説明より、理事会が比べやすい業務の内訳、お金の管理の方式、報告のしかた、重要事項説明会と総会を含む変更の流れが大事になります。" },
        { q: "管理委託費の金額をサイトに載せたほうがいいですか？", a: "マンションごとに戸数・管理員の勤務の形・設備で決まるため、一律の金額より、決まり方と見積もりでの内訳の出し方を書くことをおすすめします。金額を載せる場合は、どんな条件の例か、何が含まれるかを同じ文に書いてください。" },
        { q: "マンション管理適正評価の星を、管理会社のサイトに載せてもいいですか？", a: "評価の公開は管理組合が総会で決めるものです。管理会社のサイトでは、制度の説明と自社の支援の内容、公開を決めた管理組合のマンションをどこで確かめられるかを書き、個別の評価は管理組合の了承の範囲で扱ってください。業界団体の制度で、国の認定とは別であることもわかるように書きます。" },
        { q: "小規模なマンションを中心に受けている会社でも、意味はありますか？", a: "あります。AIが「小規模マンション 管理会社」のような質問に答えるとき、受託する規模と地域、委託費に含まれる業務がはっきり書かれた会社のほうが、合う質問で名前が挙がりやすくなる可能性があります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、登録・体制・委託の内容・お金の管理・連絡先をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの管理会社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで会社の情報・管理のサービス・管理組合向けと居住者向けのよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Vantaca、PropertyManagerWebsites、Trakkr、Condo Control、FirstService Residential、AppFolio、CAI、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社・団体と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Condo and HOA Management Companies | Nurevo",
      description: "AI search for condo and HOA management companies: credentials, fee scope, how funds are held, switching steps and after-hours contacts for boards and residents.",
      h1: "AI search for condo and HOA management companies: answer boards, residents and buyers with facts they can check",
      lead: "AI search optimization (AEO) for a community association management company starts by separating the three people who ask AI about you: the board choosing or replacing a manager, residents who need help now, and buyers checking how a community is run. Boards need your credentials and accreditation, what the management fee covers, how association funds are held and reported, and how a switch works. Residents need office-hours and after-hours contacts. Buyers need to know what information an association publishes and where. Most of these are facts you already put in proposals and contracts; publishing them as plain text in the same words is the shortest route.",
      intro: [
        "Written December 20, 2026 (JST). Sources were checked at the links in the text on December 20, 2026. This article is not legal advice. Licensing and disclosure rules for community association managers differ by state and country; check yours with counsel.",
        "AI answers change by day and by how a question is asked. The steps here make your company's facts easy for AI to read correctly; they do not guarantee that you will appear in an AI answer or rank higher.",
      ],
      sections: [
        {
          heading: "Three people ask AI about a management company",
          paragraphs: [
            "A rental property manager answers to owners and tenants. A community association manager's client is the association, so the decision is made by a board, the day-to-day calls come from residents, and buyers research the community before they purchase. Each asks the same AI assistant very different questions.",
          ],
          table: {
            head: ["Who asks", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Board member", "\"We want to replace our HOA manager. Who manages 40-unit condos in [county]?\"", "Areas and community sizes you take on, portfolio size with a date, switching steps"],
              ["Board member", "\"What does a management fee usually include?\"", "Financial management, meetings, vendor management, on-site staff, and what is billed separately"],
              ["Board member", "\"Is [company] accredited? Are its managers credentialed?\"", "Accreditation, manager credentials, state license where required"],
              ["Board member", "\"How does [company] handle our reserve funds?\"", "Account ownership, signing authority, insurance, monthly statements"],
              ["Resident", "\"Water leak from the unit above at 2 a.m. Who do I call at [community]?\"", "Office-hours and after-hours contacts, who answers, what counts as an emergency"],
              ["Buyer", "\"How well run is [community]?\"", "Which documents the association shares and where, and who to ask"],
            ],
            caption: "These questions are illustrations for this article, not a measurement of how often they are asked.",
          },
          after: [
            `What boards weigh is no secret. In an AppFolio survey of current and former HOA and condo board members with HOA-USA, 75% put funds management and financial reporting in their top three expectations, only 23% would recommend their current or most recent management company, and the most cited reasons for switching were unresponsiveness (66%), failure to follow through on projects (65%) and poor customer service (61%). [AppFolio, March 15, 2022](${SRC.appfolio}) The survey is from 2022 and the sample size is not shown on the page, but it points to the facts a board will look for: money, reporting and responsiveness.`,
          ],
        },
        {
          heading: "What the top articles leave out",
          paragraphs: [
            `On December 20, 2026 we read thirteen top-ranking articles in English and Japanese. [Vantaca](${SRC.vantaca}) (April 20, 2026) argues that management companies need to show up in AI answers as boards change how they research, and [PropertyManagerWebsites](${SRC.pmw}) (updated July 10, 2026) and [Trakkr](${SRC.trakkr}) (July 1, 2026) cover being recommended by AI for property managers in general. [CAI](${SRC.caiBlog}) (September 25, 2025), [FirstService Residential](${SRC.fsr}) (November 6, 2026) and [Condo Control](${SRC.condoControl}) (2021) explain how boards should choose a manager. Several are written by vendors to introduce their own products or services.`,
            "None of them connects the board's checklist to what a management company should write on its own site. None separates content for boards, residents and buyers, shows structured data code, gives WordPress steps, or describes a concrete way to check whether AI answers about you correctly. The Japanese articles we read cover rental managers and repair contractors, not condominium managers. This guide fills those gaps.",
          ],
        },
        {
          heading: "Start with credentials and what you actually do",
          paragraphs: [
            `Boards often ask about accreditation and credentials. CAI offers management companies the Accredited Association Management Company (AAMC) designation; its requirements include at least three years of community association management experience, a Professional Community Association Manager (PCAM) designee as the company's senior manager, and CMCA credentials for 50% of managers and supervisors who have been with the company at least two years, along with insurance and CAI's code of ethics. [CAI Common Ground, Sept/Oct 2025](${SRC.caiPdf}) Accredited companies are listed in CAI's directory of credentialed professionals. Some states also license community association managers; check yours.`,
            `Japan regulates condominium management directly: a registered management company must post a sign at each office and keep at least one full-time certified manager (kanri gyōmu shunin-sha) per 30 associations it manages. [MLIT Chubu Regional Bureau pamphlet, revised June 30, 2024](${SRC.cbr})`,
          ],
          table: {
            head: ["What to state", "Example"],
            rows: [
              ["What you are", "Community association management for condominium and HOA communities in [county]"],
              ["Accreditation", "Accreditation name and the directory where a board can check it, as text, not only a badge image"],
              ["Manager credentials", "How many managers hold which credentials, with a date"],
              ["State license", "License type and number where your state requires one"],
              ["Portfolio", "Communities and doors under management, with the date and what was counted in the same sentence"],
              ["What you take on", "Community types and sizes you manage, and those you don't (for example, no commercial or mixed-use)"],
            ],
            caption: "Examples only. Write what matches your company and contracts.",
          },
          after: [
            "Keep these numbers the same on your home page, About page, Google Business Profile and proposals. When the figures differ, AI cannot tell which is current and may repeat an old one.",
          ],
        },
        {
          heading: "For boards: what the management fee covers",
          paragraphs: [
            "If your site only says \"management fees from $X per door\", AI cannot answer \"what does that include?\". Boards compare scope more than price. List what is included and what is billed separately, in the same categories your management agreement uses.",
          ],
          table: {
            head: ["Category", "What to state"],
            rows: [
              ["Financial management", "Budget preparation, assessment collection, accounts payable, monthly financial statements"],
              ["Governance support", "Board and annual meetings (how many are included), agendas, minutes drafts, elections"],
              ["Vendor and maintenance", "Bidding, contract management, routine inspections, and how many site visits are included"],
              ["On-site staff", "Whether the fee includes on-site staff, and their hours"],
              ["After-hours", "Who takes emergency calls and how fast someone responds"],
              ["Billed separately", "Additional meetings, special projects, collections work, resale documents. Give the fee or how it is calculated"],
            ],
            caption: "Use your own contract categories. This article does not give typical market fees.",
          },
          after: [
            "Fees depend on community size, staffing and services, so it is usually clearer to explain how a fee is set and how you itemize proposals than to publish a single per-door number. If you do publish one, state what example it applies to and what it includes in the same sentence. See [pricing pages and AI search](/guide/pricing-page-ai-search).",
          ],
        },
        {
          heading: "Money and reporting: what boards care about most",
          paragraphs: [
            "Boards ask AI whether they can trust a company with association funds. Write the facts plainly:",
          ],
          list: [
            "Accounts are in the association's name; who has signing authority and what approvals are needed for payments above a threshold.",
            "Insurance that protects association funds (for example, crime or fidelity coverage), stated as the type and whether the association is named.",
            "When monthly financial statements arrive and what they contain, with a sample report with the numbers blanked out.",
            "How reserve funds are held and how reserve studies are coordinated.",
            `For comparison, Japan's rules are specific: funds received in a collection account must move to the association's custody account by the end of the following month, the company generally needs a guarantee covering one month of collections, it must not hold the custody account's seal, and it sends monthly statements by the end of the following month. [MLIT Chubu pamphlet](${SRC.cbr})`,
          ],
        },
        {
          heading: "A page for boards thinking about switching",
          paragraphs: [
            "\"How do we change management companies?\" is one of the most common board questions. Instead of criticizing other companies, describe the switch as a process, so AI has material when it explains the steps. See also [switching pages and AI search](/guide/switching-pages-ai-search).",
          ],
          list: [
            "Steps: first conversation with the board → site visit and itemized proposal → board comparison and interviews → board vote → notice to the current manager (the notice period is in your current agreement) → transfer of records, funds and keys → resident announcement → go-live.",
            "What is handed over: governing documents, minutes, financial records and bank accounts, reserve study, maintenance and inspection records, vendor contracts, owner roster, keys and access devices.",
            "Give a typical time frame from your own experience, and say in the same sentence that the current agreement's notice period and the board's meeting schedule can change it.",
            "Say whether proposals are free and what the site visit involves. Board members also want to know whether asking commits them to anything.",
            "If you show a cost saving from a switch, say it is one community's example and what changed besides the price. Never promise a percentage.",
          ],
          after: [
            `CAI's guidance suggests giving a new company almost a full year to settle in. [CAI blog](${SRC.caiBlog}) Writing what the first 90 days and the first year look like helps AI describe realistic expectations.`,
          ],
        },
        {
          heading: "For residents: contacts and after-hours service on one page",
          paragraphs: [
            "What residents ask AI is usually \"who do I call right now?\" If AI gives an old number, or one nobody answers after 5 p.m., both residents and the board suffer. Put resident facts on one Residents page, one click from the home page.",
          ],
          list: [
            "Office-hours contacts (community manager, on-site office) and holiday closures; update the dates every year.",
            "After-hours contacts, who answers, and what counts as an emergency (leaks, elevator outage, fire alarm). Write \"24/7\" only if someone really answers 24/7.",
            "When to call 911, the fire department or the gas company first.",
            "Who to call for problems inside a unit versus common areas; the split is set by each community's governing documents, so add \"see your governing documents\".",
            "If contacts differ by community, let residents find theirs by community name.",
          ],
        },
        {
          heading: "For buyers: what the association shares",
          paragraphs: [
            `Buyers ask AI how well a community is run. The answer depends on documents the association decides to share, not on the management company's marketing. On your site, explain which documents buyers and their agents can request (for example, resale or estoppel documents where your state uses them), how to request them, the fee, and the turnaround. In Japan, for example, the condominium management industry association runs a five-category star rating that each association decides to publish by a vote at its general meeting; 9,702 condominiums were registered as of September 30, 2025. [Industry association press release (Japanese), October 10, 2025](${SRC.kanrikyo})`,
          ],
        },
        {
          heading: "Align your Google Business Profile and office pages",
          list: [
            `Use your real business name in your Google Business Profile. Adding keywords such as \"HOA Management [City]\" is not allowed under the guidelines. [Google: guidelines for representing your business](${SRC.gbpGuidelinesEn})`,
            "If each office has a profile, match its address, phone and hours to its office page. See [multi-location businesses and AI search](/guide/multi-location-business-ai-search).",
            "If you list an after-hours number, use the same one as your Residents page.",
            "Rules apply to how you ask for reviews. Read [reviews, testimonials and AI search](/guide/agency-reviews-testimonials-ai-search) before linking any incentive to a review.",
          ],
        },
        {
          heading: "Structured data: ProfessionalService + Service",
          paragraphs: [
            `schema.org has no dedicated type for association management, so describe the company with [ProfessionalService](${SRC.professionalService}), a LocalBusiness type, and describe board services and resident support as separate Service nodes. Use areaServed for the areas you cover and knowsAbout for what you manage.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Use the same wording in structured data as in the page text. Keep fees and individual community details out of structured data and explain them in the text with their conditions.",
          ],
        },
        {
          heading: "Setup on a WordPress management company site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Professional services\". The business is published as ProfessionalService; the business type (schema.org type) field in Settings accepts any schema.org type name.",
            "Enter your name, address, phone and hours exactly as in your Google Business Profile. Start the description with the area and kind of communities you manage and your accreditation or license.",
            "Under Services, add full-service management, financial-only management if you offer it, switching consultations and resident support (up to 20). Services appear in structured data (Service) and in llms.txt.",
            "There is no field for service area (areaServed) or topics (knowsAbout), so add them with the webmcp_canary_business_node filter below, using the same values as your page text. If Yoast SEO or another SEO plugin is active, values it already outputs take priority.",
            "Enter board answers (fee scope, funds, reporting, switching) and resident answers (contacts, after-hours) as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on the matching pages.",
            "Open /llms.txt and check that your About, Services, Switching and Residents pages are listed. Run the diagnosis on the AEO score screen and fix what it flags.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply on other platforms. Enter your URL in the [free check](/check), no sign-up required, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Your home and About pages say in one sentence which areas and community types you manage.",
            "Accreditation, manager credentials and any state license are written as text, with where to check them.",
            "Portfolio numbers carry a date and a definition, and match across site, profile and proposals.",
            "A Services page lists what the fee includes by category and what is billed separately.",
            "Account ownership, signing authority, insurance and monthly reporting are stated, with a sample report.",
            "A Switching page lists the steps, what is handed over and a realistic time frame.",
            "A Residents page lists office-hours and after-hours contacts, who answers and the unit-versus-common-area split.",
            "Buyers can find how to request association documents, the fee and the turnaround.",
            "FAQs are split into board and resident sets and match the page text.",
            "Structured data uses ProfessionalService + Service, and llms.txt lists your main pages. [What is llms.txt?](/guide/llms-txt)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once your pages are in order, ask AI as each of the three people. As a board member, check whether you are named for \"HOA management company for small condos in [county]\" and \"switch HOA management company [city]\", then ask with your name: \"What does [company]'s management fee include?\" and \"How does [company] handle association funds?\" As a resident, ask \"[company] after-hours emergency number\" and check the number. When something is wrong, find the page and sentence it came from and fix that.",
            "AI answers change between runs, so ask the same questions several times, spread over time, and keep a record. Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your name) are put to Perplexity, and the plugin records whether the answers named you or cited your site. The Pro plan (from $99/month) adds AI visibility measurement in beta, with competitor comparison and history (currently on Perplexity). Both sample answers rather than observing every response. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should an HOA or condo management company start with AI search?", a: "First, state on your About page which areas and community types you manage, plus your accreditation, manager credentials and any license, as text with a date. Then add a Services page (what the fee covers), a funds-and-reporting section, a Switching page and a Residents page, and align the same facts in your Google Business Profile and structured data." },
        { q: "How is this different from AI search for rental property managers?", a: "Your client is the association, and the decision is made by a board. Boards compare scope, financial controls, reporting and responsiveness, so those facts matter more than a single owner-facing fee." },
        { q: "Should we publish our management fee?", a: "Fees depend on size, staffing and services, so explaining how a fee is set and how proposals are itemized is usually clearer than one number. If you publish a figure, state what it applies to and what it includes in the same sentence." },
        { q: "Does accreditation help with AI answers?", a: "It is a fact a board can check, so writing it as text with the directory where it can be verified gives AI something concrete to repeat. It does not guarantee a mention; AI answers vary." },
        { q: "Is AI search worth it for a small management company?", a: "Yes. When AI answers a question like \"HOA management for small communities in [county]\", a company that clearly states its area, community sizes and fee scope may be more likely to be named for questions that fit it." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee ChatGPT recommends us?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your credentials, fee scope, financial controls and resident contacts easy for AI to read, and keep checking whether it is mentioned and correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your management company's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your company facts, management services and board and resident FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. CAI, AAMC, PCAM and CMCA are marks of their respective owners. Vantaca, PropertyManagerWebsites, Trakkr, Condo Control, FirstService Residential, AppFolio, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
