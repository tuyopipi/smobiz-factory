// Content page (industry): AI search (AEO) for 解体工事会社 (demolition
// contractors). Angle: the facts a person settles before ordering a house or
// building demolition - which licence or registration the company holds
// (解体工事業の登録 vs 建設業許可, the 500万円 line incl. tax), the 建設リサイクル法
// notice (80㎡, 7 days before work, filed by the 発注者) and the 元請's
// explanation and completion report, the asbestos pre-survey (qualified surveyor
// since 2023-10-01, report to the authority since 2022-04-01, scope 80㎡ /
// 100万円), a quote split into items with what changes it, the 滅失登記 handoff
// (1 month, a 土地家屋調査士 matter), and how to write timelines and
// neighbour/waste handling without promises.
// Separate from land-surveyor-office-ai-search (the 登記 side, linked),
// estate-cleanout-junk-removal-ai-search (household goods), emergency-home-repair
// (repairs), pricing-page-ai-search (linked, not repeated). Open PR #79
// (工務店・リフォーム) covers builders/renovation, not demolition.
//
// Written 2026-12-07 17時 (JST).
//
// Nurevo facts (plugin source includes/setup-wizard.php): wizard "Professional
// services" (ja: 専門サービス, hint "Lawyers, accountants, agencies and trades")
// sets ProfessionalService; its family includes HomeAndConstructionBusiness and
// GeneralContractor, and the "Business type (schema.org type)" setting accepts
// them. Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-07):
// - 沖縄県「解体工事業の登録」(updated 2026-04-03): register with the 知事 of the
//   area where you operate, whether 元請 or 下請; not needed with 建設業許可 for
//   土木・建築・解体工事業; 解体 only: under 500万円 → 登録, 500万円 or more →
//   建設業許可（解体工事業）; amounts incl. tax; valid 5 years, renew 30 days
//   before; 技術管理者 (第24条); 標識 at office and every site; 帳簿 5 years;
//   とび・土工 transitional measure ended 2019-05-31; operating without
//   registration 第48条 penalty (amount not quoted here: 懲役→拘禁刑 change not
//   verified).
// - 国交省 建設リサイクル法の概要: 発注者の事前届出, 元請業者から発注者への事後報告,
//   標識, 分別解体等・再資源化; prefectures can lower the size threshold by
//   ordinance.
// - 広島市 建設リサイクル法の届出 (updated 2025-02-24): building demolition with
//   floor area 80㎡ or more; 発注者 files 7 days before work; 元請 explains to the
//   発注者 beforehand; 元請's written completion report to the 発注者. 杉並区
//   (updated 2025-06-13) also 80㎡ and 7 days.
// - 環境省 石綿事前調査結果の報告: 元請 or self-performer surveys; report scope:
//   demolition with floor area 80㎡+, building alteration/repair 100万円+,
//   structures 100万円+ (incl. materials and tax, excl. survey cost, split
//   contracts counted as one); report via 石綿事前調査結果報告システム (paper to
//   the local authority possible).
// - 神奈川県 (updated 2026-06-25): reporting from 令和4年4月1日, qualified survey
//   from 令和5年10月1日; 元請 reports work results to the 発注者. 広島県
//   (2025-04-18) / 福島労働局: qualified surveyors (特定・一般・一戸建て等
//   建築物石綿含有建材調査者 etc.) from 2023-10-01.
// - 不動産登記法 第57条: 建物滅失登記 within 1 month (verified in
//   land-surveyor-office-ai-search, 2026-12-07).
// Top articles (see PR): uravation 解体業者 (2026-09-05), uravation 建設業
// (2026-07-23), assist-all (upd 2026-07-31), キャククル (upd 2026-11-24) /
// Texta (2025-03), Gushwork (2026-01-08), Clicks Geek (upd 2026-12-05),
// Ranktracker (2025-05-26), Servgrow (undated), Jobber (2026-08-27).
// stock-sun not readable.
// Not stated (not verified): national price per tsubo, date 解体工事業 was added
// to 建設業許可, penalty amounts, asbestos on-site posting and record retention,
// local subsidy amounts.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  okinawa: "https://www.pref.okinawa.jp/machizukuri/kenchiku/1023167/1013358/1028169.html",
  mlitRecycle: "https://www.mlit.go.jp/sogoseisaku/region/recycle/d03project/d0301/page_030110recyclelaw.htm",
  hiroshimaCity: "https://www.city.hiroshima.lg.jp/soshiki/140/464.html",
  envAsbestos: "https://www.env.go.jp/air/asbestos/post_87.html",
  kanagawa: "https://www.pref.kanagawa.jp/docs/pf7/kaiseitaibouhou.html",
  hiroshimaPref: "https://www.pref.hiroshima.lg.jp/site/eco/r05asbesuto-kaisei-houkoku.html",
  fudosan: "https://laws.e-gov.go.jp/law/416AC0000000123",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  homeConstruction: "https://schema.org/HomeAndConstructionBusiness",
  service: "https://schema.org/Service",
  uravation: "https://uravation.com/llmo/kaitai-gyosha-llmo-taisaku/",
  uravationKensetsu: "https://uravation.com/llmo/kensetsugyo-llmo-aio-taisaku/",
  assistAll: "https://assist-all.co.jp/note/llmo-countermeasure-portal-ai-meo-seo-roadmap/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/construction/construction-industry/demolition/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/specialty-and-other-services/demolition-services",
  gushwork: "https://gushwork.ai/blog/seo-for-demolition-contractors",
  clicksgeek: "https://clicksgeek.com/seo-for-demolition-contractors/",
  ranktracker: "https://www.ranktracker.com/blog/demolition-contractor-seo",
  jobber: "https://www.getjobber.com/academy/how-do-i-get-my-business-to-appear-in-ai/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例解体工業株式会社（例）",
      "description": "◯◯市の解体工事会社です。建設業許可（解体工事業、◯◯県知事許可 第◯◯号）。木造・鉄骨造の住宅と店舗の解体、内装の解体、ブロック塀の撤去を受けています。石綿の事前調査は社内の建築物石綿含有建材調査者が行います。建物滅失登記は土地家屋調査士を案内します（紹介料は受け取りません）。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Sa 08:00-18:00",
      "areaServed": ["◯◯市", "◯◯郡"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "木造2階建住宅の解体（延床100㎡まで・重機が入れる敷地）",
      "serviceType": "建物解体工事",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "1980000",
        "priceCurrency": "JPY",
        "description": "当社の工事費の例（税込）。建物本体の解体、分別、廃材の運搬と処分、整地、足場と養生シート、近隣へのあいさつを含みます。石綿の事前調査の費用、石綿を含む建材の除去、家財の処分、ブロック塀・樹木・地中から出た物の撤去は別です。道路が狭く重機が入らない場合は追加になります。現地調査のうえ見積書を出します。"
      }
    },
    {
      "@type": "Service",
      "name": "石綿（アスベスト）の事前調査と報告",
      "serviceType": "石綿事前調査",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "55000",
        "priceCurrency": "JPY",
        "description": "当社の費用の例（税込、木造住宅の書面調査と目視調査）。分析が必要な場合の費用は別です。報告の対象になる工事では、結果を石綿事前調査結果報告システムで報告します。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Demolition Co.",
      "description": "Demolition contractor in Example City. Licensed for demolition work (state licence no. 0000). Timber and steel-frame houses and shops, interior strip-outs and wall removal. Asbestos surveys by our own certified surveyor. After demolition we refer you to a land surveyor for the deregistration filing (no referral fee).",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Sa 08:00-18:00",
      "areaServed": ["Example City", "Example County"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Two-storey timber house demolition (up to 100 m² floor area, machine access)",
      "serviceType": "Building demolition",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "13500",
        "priceCurrency": "USD",
        "description": "Example of our price. Includes demolition of the building, sorting, hauling and disposal of debris, grading, scaffolding and dust sheets, and notifying neighbours. The asbestos survey, removal of asbestos-containing materials, household contents, walls, trees and anything found underground are extra. Narrow access without machines costs extra. Written quote after a site visit."
      }
    },
    {
      "@type": "Service",
      "name": "Asbestos pre-demolition survey and report",
      "serviceType": "Asbestos survey",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "380",
        "priceCurrency": "USD",
        "description": "Example of our price (document review and visual survey of a timber house). Lab analysis, if needed, is extra. Where reporting is required, we file the result with the authority."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 許可・登録、費用の内訳、石綿、届出、工程のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 解体工事の許可・費用・手続き';
    $lines[] = '';
    $lines[] = '- [許可・登録の番号と、受けられる工事の範囲](https://example.jp/license/)';
    $lines[] = '- [費用：見積もりの項目と、追加になる条件](https://example.jp/price/)';
    $lines[] = '- [石綿（アスベスト）の事前調査と報告](https://example.jp/asbestos/)';
    $lines[] = '- [建設リサイクル法の届出と、解体後の滅失登記](https://example.jp/procedures/)';
    $lines[] = '- [工程：現地調査から整地までと、延びる条件](https://example.jp/process/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the licence, price, asbestos, notices and process pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Demolition: licences, prices and procedures';
    $lines[] = '';
    $lines[] = '- [Licence and registration numbers, and the work they cover](https://example.com/license/)';
    $lines[] = '- [Prices: quote items and what costs extra](https://example.com/price/)';
    $lines[] = '- [Asbestos pre-demolition survey and report](https://example.com/asbestos/)';
    $lines[] = '- [Notices before work and deregistration after it](https://example.com/procedures/)';
    $lines[] = '- [Process: from site visit to a cleared lot, and what slows it](https://example.com/process/)';
    return $lines;
});`;

export default {
  slug: "demolition-contractor-ai-search",
  targetQueries: [
    "解体工事 AI検索対策",
    "解体業者 LLMO",
    "家 解体 費用 ChatGPT",
    "demolition contractor AI search optimization",
    "demolition company ChatGPT visibility",
    "SEO for demolition contractors schema",
  ],
  related: ["land-surveyor-office-ai-search", "estate-cleanout-junk-removal-ai-search", "pricing-page-ai-search", "emergency-home-repair-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "解体工事会社のAI検索対策：許可・費用の内訳・石綿をAIに | Nurevo",
      description: "解体工事会社のAI検索対策。解体工事業の登録と建設業許可の区分、建設リサイクル法の届出、石綿の事前調査、項目に分けた費用、滅失登記の案内を、構造化データとWordPressの手順つきで。",
      h1: "解体工事会社のAI検索対策：許可・登録、費用の内訳、石綿の事前調査、届出をAIに正しく読ませる手順",
      lead: "解体工事会社のAI検索対策（AEO）でいちばん大事なのは、「この会社はどの許可・登録で、どこまでの工事を受けられ、見積もりには何が入っていて何が別で、石綿の調査や役所への届出、解体後の登記は誰が何をするのか」を、会社のページに条件つきで書くことです。AIに「家を壊したい。費用はいくら？何に気をつける？」と聞く人は、会社の紹介文より、頼んでいい会社かどうかと、総額がいくらになりそうかを知りたがっています。国や自治体の公式の情報と合わせてこれを書き、同じ事実を構造化データとllms.txtにも出すと、AIが会社の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月7日（JST）。国土交通省・環境省・都道府県と市の公式のページ、本文で取り上げた上位の記事は、リンク先で2026年12月7日に確認しました。届出の窓口や手数料、条例で決まる対象の規模は自治体ごとに違うので、営業する地域の都道府県・市区町村のページで必ず確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが会社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。",
      ],
      sections: [
        {
          heading: "解体を頼む人がAIに聞くこと：発注の前に決める6つの事実",
          paragraphs: [
            "解体工事を頼む人の多くは、空き家を相続した、建て替える、土地を売る、店を閉めて原状に戻す、のどれかの場面にいて、解体を頼むのは一生に一度か二度です。だからこそ、AIへの質問は「どこに頼めばいいか」と「全部でいくらか」に集中します。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["頼んでいい会社か", "「解体業者に許可は必要？この会社は大丈夫？」", "解体工事業の登録か建設業許可か、番号、受けられる工事の金額の範囲"],
              ["費用の総額", "「木造30坪の家を壊すといくら？見積もりに何が入る？」", "見積もりの項目、含むもの・別のもの、何で増えるか（道路の幅・石綿・地中の物・家財）"],
              ["石綿（アスベスト）", "「古い家の解体でアスベストの調査は必要？」", "事前調査を誰がするか、調査者の資格、報告の対象かどうか、費用の扱い"],
              ["届出と書類", "「解体の前に役所への届出は要る？誰が出す？」", "建設リサイクル法の届出（発注者が出す）と、会社がどう手伝うか、終わったあとの報告"],
              ["解体のあと", "「家を壊したら登記はどうする？」", "建物滅失登記の期限と、土地家屋調査士への案内、取壊しの証明書を出すか"],
              ["期間と近隣", "「何日かかる？近所への説明は？」", "現地調査から整地までの段階、延びる条件、あいさつ・騒音・粉じん・道路の使い方"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月7日に、「解体工事 AI検索対策」「解体業者 LLMO」「解体業者 SEO 集客」「demolition contractor SEO」「demolition company AI search」などで上位の記事を、日本語と英語で11本選び、10本を読みました（1本は取得できず）。解体業者のAI検索対策をいちばん具体的に扱っていたのは、日本語の[uravationの記事](${SRC.uravation})（2026年9月5日更新）です。費用ページの項目の型、解体工事業の登録と建設業許可の区分、石綿の事前調査の日付を、国や自治体の出典つきで書いています。一方で、構造化データのコード、WordPressの手順、解体後の滅失登記、AIでの出方の確かめ方はありません。同じ会社の[建設業全般の記事](${SRC.uravationKensetsu})（2026年7月23日）は、解体に固有の内容（石綿・届出・登記）を扱っていません。`,
            `[アシストオールの記事](${SRC.assistAll})（2026年7月31日更新）はポータルに頼らない集客の道筋を広く書いていますが、数字の多くに出典がなく、許可と登録の区分は整理されていません。[キャククル](${SRC.kyakukuru})（2026年11月24日更新）は集客の手段の比較で、AI検索はほとんど扱っていません。英語では、[Clicks Geek](${SRC.clicksgeek})（2026年12月5日更新）が地図の検索結果について調査会社の数字を出典つきで引いていますが、ほかの数字の多くは出典がなく、AI検索はほとんど扱っていません。[Texta](${SRC.texta})（2025年3月）は口コミの件数や星の数の基準を出典なしで示し、[Gushwork](${SRC.gushwork})（2026年1月8日）と[Ranktracker](${SRC.ranktracker})（2025年5月26日）は従来のローカルSEOの基本です。[Jobber](${SRC.jobber})（2026年8月27日）はAIでの出方の確かめ方まで書いていますが、解体の業種には触れていません。この記事では、許可・登録の表、届出と説明・報告の分担、石綿の書き方、見積もりの項目と追加条件、滅失登記の案内、工程の書き方、構造化データ、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "許可と登録：どれを持っていて、どこまで受けられるかを書く",
          paragraphs: [
            `解体工事を営むには、建設業法の許可か、建設リサイクル法の解体工事業の登録が必要です。沖縄県の案内によると、元請・下請を問わず、解体工事業を営む人は営業する区域の都道府県知事の登録を受ける必要があり、建設業許可の土木工事業・建築工事業・解体工事業を持っていれば登録は要りません。解体工事だけを請け負う場合、請負金額が500万円未満なら登録で足り、500万円以上なら建設業許可（解体工事業）が必要です。金額はすべて消費税込みです（[沖縄県：解体工事業の登録](${SRC.okinawa})、2026年4月3日更新）。`,
            "AIに「この会社は許可を持っている？」と聞かれても、ページに番号がなければAIは答えられず、「登録」と「許可」を取り違えることもあります。持っているものを1つずつ、番号・許可をした行政庁・有効期間と一緒に書き、その許可・登録で受けられる工事の範囲を1行で添えます。",
          ],
          table: {
            head: ["持っているもの", "ページに書くこと", "受けられる解体工事（書き方の例）"],
            rows: [
              ["解体工事業の登録（建設リサイクル法）", "登録をした都道府県知事、登録番号、有効期間（5年）、技術管理者の氏名", "「請負金額500万円（税込）未満の解体工事」"],
              ["建設業許可（解体工事業）", "許可番号、知事許可か大臣許可か、一般か特定か、有効期間", "「金額の上限なく解体工事を請け負えます」（ほかの条件は許可の内容どおりに）"],
              ["建設業許可（土木工事業・建築工事業）", "許可番号と許可の業種", "「解体工事は500万円（税込）未満まで」と、それを超える場合の対応"],
              ["産業廃棄物の収集運搬の許可（持っている場合）", "許可をした自治体、許可番号、運べる廃棄物の種類", "自社で運ぶか、委託するか"],
            ],
            caption: "区分は沖縄県の案内による要約です。手数料や申請の窓口は都道府県ごとに違います。産業廃棄物の許可の要否は、運搬・処分の仕方によって変わるので、自治体の案内で確かめてください。",
          },
          after: [
            "登録には、営業所と解体工事の現場のすべてで、見えやすい場所に標識を掲げる決まりがあり、工事ごとに帳簿を作って5年間保存する必要もあります（同ページ）。ページに標識と同じ番号を書いておくと、AIにも、現場で標識を見た人にも、同じ会社だと照合しやすくなります。とび・土工工事業の許可で解体工事を請け負える経過措置は、2019年5月31日で終わっています（同ページ）。古いページに「とび・土工の許可で解体も可能」と残っていたら直します。",
          ],
        },
        {
          heading: "建設リサイクル法の届出：誰が出し、会社は何をするかを分けて書く",
          paragraphs: [
            `床面積の合計が80㎡以上の建築物の解体工事は、建設リサイクル法の対象建設工事になり、発注者が工事に着手する7日前までに届け出ます。元請業者は工事の前に発注者に説明し、工事が終わったら書面で発注者に報告します（[広島市：建設リサイクル法に基づく対象建設工事の届出](${SRC.hiroshimaCity})、2025年2月24日更新）。国土交通省の概要は、分別解体と再資源化、現場の標識の掲示も義務として挙げ、対象の規模は都道府県の条例で引き下げられるとしています（[国土交通省：建設リサイクル法の概要](${SRC.mlitRecycle})）。`,
            "ここでAIが取り違えやすいのは、届け出るのが会社ではなく発注者（施主）だという点です。会社のページでは、「届出は施主様の義務ですが、書類は当社が用意し、委任状をいただいて提出を代行します」のように、法律上の義務と会社がする手伝いを分けて書きます。届出先（市区町村の窓口）と、工事の何日前までに書類をそろえてほしいかも書いておくと、AIが「何をいつまでに用意すればいいか」まで答えやすくなります。",
          ],
        },
        {
          heading: "石綿（アスベスト）の事前調査：誰が調べ、何を報告し、費用はどうなるか",
          paragraphs: [
            `環境省によると、解体や改修の工事では、元請業者（自分で施工する場合はその人）が、石綿を含む建材が使われているかを事前に調べます。建築物の解体で対象の床面積の合計が80㎡以上、建築物の改造・補修で請負代金の合計が100万円以上、工作物の解体・改造・補修で請負代金の合計が100万円以上の工事は、石綿の有無に関わらず、調査の結果を報告する対象です。請負代金には材料費と消費税を含み、事前調査の費用は含みません。報告は原則として「石綿事前調査結果報告システム」で行います（[環境省：石綿事前調査結果の報告について](${SRC.envAsbestos})）。`,
            `報告の義務は2022年4月1日から、一定の知見を有する者による調査の義務は2023年10月1日からです（[神奈川県：大気汚染防止法の改正](${SRC.kanagawa})、2026年6月25日更新）。2023年10月1日以降、建築物の事前調査は、特定建築物石綿含有建材調査者・一般建築物石綿含有建材調査者・一戸建て等石綿含有建材調査者（一戸建て住宅と共同住宅の住戸の内部に限る）などが行う必要があります（[広島県：解体及び改修工事を行う際の資格について](${SRC.hiroshimaPref})）。`,
          ],
          table: {
            head: ["避けたい書き方", "AIにも施主にも正しく伝わる書き方"],
            rows: [
              ["「アスベストもおまかせ」", "「事前調査は社内の一般建築物石綿含有建材調査者（氏名）が行います。報告の対象の工事では、結果を当社が報告システムで報告します」"],
              ["「アスベスト調査無料」（条件なし）", "「書面と目視の調査は見積もりに含みます。分析が必要な場合は1検体ごとに費用がかかり、事前にお知らせします」"],
              ["「古い家は必ずアスベストがあります」", "「建てた年代や建材によって、含まれている場合があります。調査の結果をお見せしてから、除去の要否と費用をご説明します」"],
            ],
            caption: "書き換えの例です。金額や担当者は自社の実際の内容にしてください。",
          },
        },
        {
          heading: "費用：総額ではなく、項目と追加になる条件を書く",
          paragraphs: [
            "AIに「家の解体はいくら？」と聞かれたとき、AIは一般論の幅を答えることはできても、あなたの会社でいくらかは答えられません。しかも、全国でまとまった公式の相場の統計は見当たらないため、出典のない「坪◯万円」がAIの回答で繰り返されがちです。会社のページでは、坪単価の数字だけを書くより、見積もりの項目ごとに、何が含まれ、何が別で、何で増えるかを書きます。",
          ],
          table: {
            head: ["見積もりの項目", "含む・別の書き方", "金額が動く条件"],
            rows: [
              ["建物本体の解体", "構造（木造・鉄骨・RC）と延床面積ごとの例を、税込で", "構造、階数、重機が入るか（前面道路の幅）、隣家との距離"],
              ["足場・養生シート", "本体に含むか、別の項目か", "建物の高さ、隣家との距離"],
              ["廃材の運搬・処分", "分別して処分すること、処分先の種類", "廃材の量、混ざり具合、運搬の距離"],
              ["石綿の事前調査・除去", "調査は含むか、除去は別か", "分析の要否、石綿を含む建材の種類と量"],
              ["付帯工事", "ブロック塀・カーポート・庭木・浄化槽などの撤去を別に", "数と大きさ"],
              ["家財・残置物の処分", "当社で受けるか、別の業者を案内するか", "量、分別の手間"],
              ["地中から出た物", "見積もりに含まないこと、出たときの連絡と追加の決め方", "古い基礎・井戸・浄化槽・ガラなど"],
              ["整地・届出の書類", "整地の仕上げ方、書類の作成・提出の代行を含むか", "整地の程度、代行の範囲"],
            ],
            caption: "項目は書き方の例です。自社の見積書の項目名とそろえてください。",
          },
          after: [
            "追加の費用でもめやすいのは、地中から出た物と家財です。「地中から出た物は、写真でお見せし、費用の見積もりにご了承いただいてから撤去します」のように、出たときに何をするかを書いておくと、AIもその手順をそのまま説明できます。自治体の空き家の除却の補助を案内する場合は、制度の名前と自治体のページへのリンク、確認した日を書き、金額は自治体のページに合わせます。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。家財の整理は[遺品整理・不用品回収のAI検索対策](/guide/estate-cleanout-junk-removal-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "解体のあと：滅失登記と、施主に渡す書類",
          paragraphs: [
            `建物を取り壊したら、所有者は滅失の日から1か月以内に建物滅失登記を申請する必要があります（不動産登記法第57条。[不動産登記法](${SRC.fudosan})）。この登記は解体工事会社の業務ではなく、所有者本人か、代理する土地家屋調査士が行います。AIが「解体業者が登記までしてくれる」と答えないように、会社のページでは「取壊しの証明書（取毀証明書）と印鑑証明書などをお渡しします。登記は、ご自身で申請するか、土地家屋調査士に依頼できます」のように、会社が渡す書類と、誰が登記をするかを分けて書きます。`,
            "土地家屋調査士を紹介する場合は、紹介料を受け取るかどうかも書きます。登記の側の書き方は[土地家屋調査士事務所のAI検索対策](/guide/land-surveyor-office-ai-search/)にまとめています。建設リサイクル法の完了の報告や、石綿の作業結果の報告など、工事のあとに施主に渡す書類も一覧にしておくと、売却や建て替えの準備をしている人がAIに聞いたときに答えやすくなります。",
          ],
        },
        {
          heading: "工程と近隣：日数を約束せず、段階と延びる条件で書く",
          paragraphs: [
            "「何日で終わる？」は、建て替えの着工や土地の引き渡しに間に合うかという質問です。解体の期間は、建物の大きさと構造、石綿の有無、重機が入るか、天候、届出から着工までの日数で大きく変わります。1つの数字で約束するより、段階ごとの目安を、自社の実績の範囲で条件つきで書きます。",
          ],
          table: {
            head: ["段階", "することと施主に頼むこと", "延びる条件（書き方の例）"],
            rows: [
              ["1. 現地調査と見積もり", "建物・道路・隣家の確認、見積書の提出", "図面がない、建物に入れない"],
              ["2. 契約と事前調査", "契約、石綿の事前調査、届出の書類の準備", "分析が必要、届出は着工の7日前まで"],
              ["3. 近隣へのあいさつ・ライフラインの停止", "あいさつの範囲、電気・ガスの停止の手配（施主に頼むこと）", "停止の手配が遅れる"],
              ["4. 解体と分別", "足場・養生、内装材の撤去、本体の解体", "石綿を含む建材の除去、雨や強風"],
              ["5. 地中の確認・整地・書類", "地中の物の確認、整地、完了の報告と書類の受け渡し", "地中から物が出る"],
            ],
            caption: "段階は一般的な流れの例です。各段階の日数は「木造2階建・延床100㎡まで・重機が入る場合で◯日程度」のように条件つきで書いてください。",
          },
          after: [
            "近隣への配慮は、「誠実に対応」と書くより、あいさつに回る範囲と時期、作業の時間帯、粉じんを抑える方法（散水・養生シート）、道路を使う日と車の止め方、苦情の連絡先を書くほうが、AIにも施主にも伝わります。施工事例は、所在地や施主が特定されない形で、構造・面積・条件と、かかった日数・費用の範囲を書きます。「地域No.1」「最安値保証」のような表現は、根拠の書けないものは避けます。",
          ],
        },
        {
          heading: "構造化データ：HomeAndConstructionBusiness と、工事ごとの Service で",
          paragraphs: [
            `schema.orgには、解体工事会社だけのための型はありません。会社は住宅・建設関係の [HomeAndConstructionBusiness](${SRC.homeConstruction})（新築も受ける会社なら GeneralContractor）で出し、木造住宅の解体・内装の解体・石綿の事前調査などを [Service](${SRC.service}) と Offer で出して、本文の表と同じ事実を渡すのが素直な形です。説明（description）には、許可・登録の番号、石綿の調査者がいること、滅失登記は土地家屋調査士を案内することを書き、AIが会社の範囲を取り違えないようにします。`,
            `Offer の price には条件を決めた例の金額を入れ、含むもの・別のもの・追加の条件は description に書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの解体工事会社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選び、設定画面の「業種（schema.org型）」を HomeAndConstructionBusiness（新築も受けるなら GeneralContractor）にします。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、許可・登録の種類と番号、主な工事、対応エリア、石綿の調査者の有無、滅失登記の案内を1〜2文で書きます。",
            "木造住宅の解体・鉄骨造の解体・内装の解体・ブロック塀の撤去・石綿の事前調査などを「サービス」に登録します（最大20件）。名前に条件（構造・面積・重機が入るか）を入れ、価格・URL・説明を入れて、説明に含むもの・別のもの・追加の条件を書きます。サービスはllms.txtにも載ります。",
            "「解体の前に届出は必要ですか」「アスベストの調査は必要ですか」「地中から物が出たらどうなりますか」「解体後の登記は誰がしますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を費用や工程のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "許可・費用・石綿・届出・工程のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "解体工事業の登録・建設業許可の種類と番号、行政庁、有効期間が書かれ、受けられる工事の金額の範囲（500万円・税込）がわかる。",
            "とび・土工工事業の許可で解体を受けられるという古い記述が残っていない。",
            "建設リサイクル法の届出は発注者の義務で、会社は書類の用意や代行をすることが、分けて書かれている。",
            "石綿の事前調査を誰が行うか（調査者の資格）、報告の対象かどうか、分析・除去の費用の扱いが書かれている。",
            "費用が項目ごとに税込で書かれ、含むもの・別のもの・追加になる条件（道路・地中の物・家財・付帯工事）がある。",
            "地中から物が出たときの連絡と、追加の費用の決め方が書かれている。",
            "滅失登記は1か月以内に所有者か土地家屋調査士がすること、会社が渡す書類が書かれている。",
            "期間を1つの数字で約束せず、段階ごとの目安と延びる条件を書いている。近隣への配慮が具体的に書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（HomeAndConstructionBusiness＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "届出の窓口・対象の規模・補助制度を、営業する自治体のページで確かめ、確認した日を書いた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、施主が聞きそうな質問をAIに投げます。「◯◯市 木造 解体 費用」「◯◯市 空き家 解体 業者」「◯◯市 解体 アスベスト調査」のような、地域と場面を組み合わせた質問で会社の名前が出るか、出たときに許可・登録、見積もりの項目、石綿の調査、届出と登記の分担を正しく答えているかを見ます。会社が届出の義務を負うと答えていたり、解体業者が滅失登記をすると答えていたり、出典のない坪単価を会社の料金として答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "解体工事会社のAI検索対策は、何から始めればいいですか？", a: "まず、許可・登録の種類と番号、見積もりの項目と追加になる条件、石綿の事前調査を誰がするか、建設リサイクル法の届出と滅失登記の分担、段階ごとの工程を、会社のページに書きます。そのあと、同じ事実を構造化データ（HomeAndConstructionBusiness＋Service）とllms.txtに出します。" },
        { q: "解体工事業の登録と建設業許可の違いは、どう書けばいいですか？", a: "持っているものを番号・行政庁・有効期間と一緒に書き、受けられる工事の範囲を1行で添えます。沖縄県の案内では、解体工事だけなら請負金額500万円（税込）未満は登録、500万円以上は建設業許可（解体工事業）が必要で、土木・建築・解体工事業の許可があれば登録は要りません。" },
        { q: "解体費用の坪単価は書いたほうがいいですか？", a: "坪単価だけを書くと、AIが付帯工事や石綿、地中の物を含めた総額と取り違えます。構造・面積・重機が入るかなどの条件を決めた例の金額を税込で書き、含むもの・別のもの・追加の条件を項目ごとに並べるほうが正確に伝わります。" },
        { q: "建設リサイクル法の届出は、解体業者が出すのですか？", a: "床面積の合計が80㎡以上の建築物の解体では、発注者（施主）が工事着手の7日前までに届け出ます。会社が書類を用意したり、委任状をもらって提出を代行したりする場合は、法律上の義務と会社の手伝いを分けて書きます。" },
        { q: "アスベストの事前調査について、何を書けばいいですか？", a: "調査を誰が行うか（建築物石綿含有建材調査者などの資格）、報告の対象になる工事かどうか（解体なら床面積80㎡以上など）、報告を会社がシステムで行うこと、分析や除去の費用の扱いを書きます。2023年10月1日から、建築物の調査は資格者が行う必要があります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、許可・費用の内訳・石綿・届出の事実をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが会社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで解体工事などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社や、記事で触れた会社と提携していません。",
    },
    en: {
      title: "AI Search for Demolition Firms: Licence, Cost, Asbestos | Nurevo",
      description: "AEO for demolition contractors: state your licence and its limits, split who files which notice, explain the asbestos survey, itemise quotes and hand off deregistration.",
      h1: "AI search for demolition contractors: getting AI to read your licence, cost breakdown, asbestos survey and notices correctly",
      lead: "AI search optimization (AEO) for a demolition contractor comes down to writing, with conditions, \"which licence or registration you hold and what work it covers, what your quote includes and what is extra, and who handles the asbestos survey, the notices before work and the registration after it\". People who ask an AI \"I want to tear down a house. What does it cost and what should I watch for?\" want to know whether a company is safe to hire and what the total will be, more than they want a company profile. Write those facts alongside official government information, and publish the same facts in structured data and llms.txt, so AI is less likely to get your facts wrong.",
      intro: [
        "Written December 7, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's demolition rules: the registration or construction licence a contractor needs, the construction recycling notice, the asbestos pre-demolition survey and the building deregistration that follows. We checked the Ministry of Land, Infrastructure, Transport and Tourism, the Ministry of the Environment, prefectural and city pages and the top-ranking articles cited here on December 7, 2026. The page structure applies to demolition contractors anywhere; check the rules of your own country and local authority.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a demolition contractor: six facts",
          paragraphs: [
            "Most people who order a demolition have inherited an empty house, are rebuilding, are selling land, or are handing back a shop. They do it once or twice in a lifetime, so their questions to AI centre on whom to hire and what it will cost in total. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Safe to hire?", "\"Does a demolition company need a licence? Is this one licensed?\"", "Registration or licence, its number, and the contract size it covers"],
              ["Total cost", "\"How much to demolish a 100 m² timber house? What does the quote include?\"", "Quote items, what is included or extra, what raises the price (road width, asbestos, buried objects, contents)"],
              ["Asbestos", "\"Do I need an asbestos survey for an old house?\"", "Who surveys, their qualification, whether reporting applies, how costs are handled"],
              ["Notices and paperwork", "\"Do I have to notify the city before demolition? Who files it?\"", "The recycling notice (filed by the client), how you help, the report after the work"],
              ["After demolition", "\"What do I do about the land register once the house is gone?\"", "The deregistration deadline, the referral to a land surveyor, the demolition certificate you issue"],
              ["Time and neighbours", "\"How many days? Who tells the neighbours?\"", "Stages from site visit to cleared lot, what slows it, notices, noise, dust and road use"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 7, 2026 we picked 11 top-ranking Japanese and English articles for queries such as "demolition contractor SEO", "demolition company AI search" and their Japanese equivalents, and read 10 (one could not be fetched). The most specific on AI search for demolition is a Japanese article by [Uravation](${SRC.uravation}) (updated September 5, 2026). It gives a template for cost pages, separates registration from licensing and dates the asbestos rules, all with government sources. It has no structured data code, no WordPress steps, nothing on deregistration after demolition, and no way of checking AI answers.`,
            `In English, [Clicks Geek](${SRC.clicksgeek}) (updated December 5, 2026) cites a research firm for map-pack figures, but most of its other numbers have no source and it barely touches AI search. [Texta](${SRC.texta}) (March 2025) gives review-count and star thresholds without sources. [Gushwork](${SRC.gushwork}) (January 8, 2026) and [Ranktracker](${SRC.ranktracker}) (May 26, 2025) cover classic local SEO. [Jobber](${SRC.jobber}) (August 27, 2026) explains how to check AI visibility but does not cover demolition. The Japanese marketing articles ([Assist All](${SRC.assistAll}), [Kyakukuru](${SRC.kyakukuru})) focus on lead channels and leave licensing unclear. This guide adds a licence table, who files and who reports, how to word asbestos, quote items and extra-cost conditions, the deregistration handoff, timelines written as stages, structured data, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "Licences and registration: what you hold and what it covers",
          paragraphs: [
            `In Japan, demolition work requires either a construction business licence or a demolition business registration under the construction recycling law. According to Okinawa Prefecture, anyone in the demolition business, whether prime contractor or subcontractor, must register with the governor of each prefecture where they operate, unless they hold a construction licence for civil engineering, building or demolition work. For demolition-only contracts, registration covers jobs under 5 million yen; 5 million yen or more needs the demolition construction licence. All amounts include consumption tax ([Okinawa Prefecture: demolition business registration](${SRC.okinawa}), updated April 3, 2026).`,
            "If your page has no numbers, AI cannot answer \"is this company licensed?\" and may mix up registration and licensing. List each licence or registration with its number, the issuing authority and validity, and add one line on what work it covers.",
          ],
          table: {
            head: ["What you hold", "What to write", "Demolition work covered (example wording)"],
            rows: [
              ["Demolition registration", "Issuing governor, registration number, five-year validity, name of the technical manager", "\"Demolition contracts under 5 million yen including tax\""],
              ["Construction licence (demolition)", "Licence number, prefectural or national, general or special, validity", "\"Demolition contracts with no amount limit\" (other conditions as licensed)"],
              ["Construction licence (civil engineering or building)", "Licence number and trades", "\"Demolition up to 5 million yen including tax\" and what you do above that"],
              ["Waste hauling permit (if held)", "Issuing authority, permit number, waste types", "Whether you haul yourself or subcontract"],
            ],
            caption: "Summary based on Okinawa Prefecture's guidance. Fees and offices differ by prefecture. Whether a waste permit is needed depends on how waste is hauled and processed; check with your local authority.",
          },
          after: [
            "Registered contractors must display a sign in a visible place at every office and every demolition site, and keep a ledger for each job for five years (same page). Using the same number on your website makes it easy for AI and for anyone reading the site sign to match the two. A transitional rule that let scaffolding and earthwork licence holders take demolition jobs ended on May 31, 2019 (same page); remove any old page that still says otherwise.",
          ],
        },
        {
          heading: "The recycling notice: who files and what the contractor does",
          paragraphs: [
            `Demolishing a building with a total floor area of 80 m² or more is covered by the construction recycling law. The client files a notice at least seven days before work starts. The prime contractor explains the plan to the client beforehand and reports to the client in writing when the work is finished ([Hiroshima City: notices under the construction recycling law](${SRC.hiroshimaCity}), updated February 24, 2025). The national ministry's overview also lists sorted demolition, recycling and a site sign as duties, and notes that prefectures can lower the size threshold by ordinance ([MLIT: construction recycling law overview](${SRC.mlitRecycle})).`,
            "AI often gets wrong that the client, not the contractor, files the notice. Separate the legal duty from your help: \"The notice is the owner's duty; we prepare the documents and, with your power of attorney, submit them for you.\" Add where it is filed and how many days before work you need the papers, so AI can tell people what to prepare and when.",
          ],
        },
        {
          heading: "Asbestos survey: who surveys, what is reported and what it costs",
          paragraphs: [
            `According to the Ministry of the Environment, before demolition or renovation the prime contractor (or a self-performing owner) must survey whether asbestos-containing materials are present. Demolition of buildings with a floor area of 80 m² or more, building alterations or repairs worth 1 million yen or more, and work on other structures worth 1 million yen or more must report the survey result whether or not asbestos is found. The contract amount includes materials and tax but not the survey fee. Reports go through the online asbestos survey reporting system in principle ([Ministry of the Environment: reporting asbestos survey results](${SRC.envAsbestos})).`,
            `Reporting has been required since April 1, 2022, and surveys by qualified people since October 1, 2023 ([Kanagawa Prefecture: amended Air Pollution Control Act](${SRC.kanagawa}), updated June 25, 2026). Since October 1, 2023, building surveys must be done by certified building asbestos surveyors, including a detached-house class limited to detached houses and the interiors of apartment units ([Hiroshima Prefecture: qualifications for demolition and renovation](${SRC.hiroshimaPref})).`,
          ],
          table: {
            head: ["Wording to avoid", "Wording that AI and clients read correctly"],
            rows: [
              ["\"We handle asbestos too\"", "\"Surveys are done by our certified building asbestos surveyor (name). Where reporting applies, we file the result in the reporting system.\""],
              ["\"Free asbestos survey\" (no conditions)", "\"Document review and visual inspection are included in the quote. Lab analysis, if needed, is charged per sample and we tell you before it is done.\""],
              ["\"Old houses always contain asbestos\"", "\"Depending on the year and materials, asbestos may be present. We show you the survey result before explaining whether removal is needed and what it costs.\""],
            ],
            caption: "Example rewrites. Use your own prices and staff.",
          },
        },
        {
          heading: "Costs: write the items and what adds to them, not one total",
          paragraphs: [
            "When asked \"how much does demolition cost?\", AI can give a general range but cannot say what you charge. We found no official national price statistics, so unsourced per-area prices tend to get repeated in AI answers. Rather than a single price per square metre, list each quote item with what it includes, what is extra and what changes it.",
          ],
          table: {
            head: ["Quote item", "Included or extra", "What changes the amount"],
            rows: [
              ["Main structure", "Examples by structure (timber, steel, concrete) and floor area, tax included", "Structure, storeys, machine access (road width), distance to neighbours"],
              ["Scaffolding and dust sheets", "Included or a separate line", "Building height, distance to neighbours"],
              ["Hauling and disposal", "Sorted disposal, types of disposal site", "Volume, how mixed it is, distance"],
              ["Asbestos survey and removal", "Survey included or not, removal separate", "Whether analysis is needed, type and amount of material"],
              ["Ancillary work", "Walls, carports, trees, septic tanks listed separately", "Number and size"],
              ["Household contents", "Whether you take them or refer another firm", "Volume, sorting effort"],
              ["Buried objects", "Not in the quote; how you notify and agree extra costs", "Old foundations, wells, septic tanks, rubble"],
              ["Grading and paperwork", "Finish of the lot, whether filing help is included", "Level of finish, scope of filing help"],
            ],
            caption: "Example items. Match them to the item names on your own quotes.",
          },
          after: [
            "Extra costs cause the most disputes over buried objects and household contents. Write what happens if something is found, for example \"we show you photos and remove it only after you approve the cost\", so AI can explain that process as is. If you mention local subsidies for removing empty houses, give the programme name, a link to the local authority page and the date you checked, and use the amounts on that page. The full approach to price pages is in [AI search for pricing pages](/guide/pricing-page-ai-search/). For clearing contents, see [AI search for estate cleanout and junk removal](/guide/estate-cleanout-junk-removal-ai-search/).",
          ],
        },
        {
          heading: "After demolition: deregistration and the papers you hand over",
          paragraphs: [
            `In Japan, once a building is demolished the owner must apply to remove it from the land register within one month (Real Property Registration Act, Article 57; [Real Property Registration Act](${SRC.fudosan})). This is not the demolition contractor's job; the owner or a land surveyor acting for them files it. So AI does not say \"the demolition company handles the registration\", separate what you hand over from who files: \"We give you a demolition certificate and our company's seal certificate. You can file yourself or ask a land surveyor.\"`,
            "If you refer a land surveyor, say whether you receive a referral fee. The registration side is covered in [AI search for land surveyor offices](/guide/land-surveyor-office-ai-search/). A list of everything you hand over after the job, including the recycling completion report and the asbestos work report, helps AI answer people preparing to sell or rebuild.",
          ],
        },
        {
          heading: "Timeline and neighbours: stages and conditions, not a promised number",
          paragraphs: [
            "\"How many days?\" really means \"will it be done before the build starts or the land is handed over?\". Duration depends on size and structure, asbestos, machine access, weather and the days between the notice and the start. Instead of promising one number, write each stage with a range from your own record and its conditions.",
          ],
          table: {
            head: ["Stage", "What happens and what the client does", "What slows it (example wording)"],
            rows: [
              ["1. Site visit and quote", "Check the building, road and neighbours, issue a quote", "No drawings, no access inside"],
              ["2. Contract and survey", "Contract, asbestos survey, notice documents", "Lab analysis needed; notice due seven days before work"],
              ["3. Neighbours and utilities", "Who you notify and when; client arranges power and gas shut-off", "Shut-off arranged late"],
              ["4. Demolition and sorting", "Scaffolding and sheets, interior strip-out, main structure", "Asbestos removal, rain or strong wind"],
              ["5. Ground check, grading, papers", "Check for buried objects, grade, completion report and documents", "Buried objects found"],
            ],
            caption: "A typical sequence. Write each stage as \"about X days for a two-storey timber house up to 100 m² with machine access\".",
          },
          after: [
            "For neighbours, instead of \"we take care\", write how far and when you visit neighbours, working hours, how you control dust (water spraying, sheets), which days you use the road and where vehicles park, and a contact for complaints. Write case studies without identifying the address or client: structure, floor area, conditions, and the range of days and cost. Avoid \"number one locally\" or \"lowest price guaranteed\" unless you can show the basis.",
          ],
        },
        {
          heading: "Structured data: HomeAndConstructionBusiness plus a Service per job type",
          paragraphs: [
            `schema.org has no type just for demolition contractors. Describe the company as [HomeAndConstructionBusiness](${SRC.homeConstruction}) (or GeneralContractor if you also build), and each job type, such as timber house demolition, interior strip-out or asbestos survey, as a [Service](${SRC.service}) with an Offer carrying the same facts as your page. Put your licence number, your asbestos surveyor and the land-surveyor referral in the description so AI does not overstate your scope.`,
            `Put a conditioned example amount in the Offer price, and what is included, extra and conditional in its description. Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn})). The prices below show the format; they are not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress demolition contractor site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Professional services\" (lawyers, accountants, agencies and trades), then set \"Business type (schema.org type)\" to HomeAndConstructionBusiness (GeneralContractor if you also build).",
            "Enter your name, address, phone and hours exactly as in your Google Business Profile. In the description, write your licence or registration and number, main work, service area, whether you have an asbestos surveyor and the deregistration referral in one or two sentences.",
            "Add timber house demolition, steel-frame demolition, interior strip-out, wall removal, asbestos survey and so on as Services (up to 20). Put the conditions (structure, floor area, machine access) in the name, add price, URL and a description of what is included, extra and conditional. Services also appear in llms.txt.",
            "Add answers to questions such as \"Do I need to file a notice before demolition?\", \"Do I need an asbestos survey?\", \"What if something is found underground?\" and \"Who handles the registration afterwards?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your price and process pages. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To group your licence, price, asbestos, notices and process pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, then run the check on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Your registration or licence type, number, issuing authority and validity are stated, with the contract size it covers (5 million yen including tax).",
            "No old text says that a scaffolding or earthwork licence covers demolition.",
            "The recycling notice is described as the client's duty, separately from the document help or filing you provide.",
            "Who does the asbestos survey (their qualification), whether reporting applies, and how analysis and removal are charged are stated.",
            "Costs are itemised with tax included, with what is included, extra and conditional (road, buried objects, contents, ancillary work).",
            "What happens when something is found underground, and how extra costs are agreed, is written down.",
            "Deregistration within one month by the owner or a land surveyor, and the documents you hand over, are stated.",
            "No single promised duration; stages with conditions instead. Neighbour care is concrete.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (HomeAndConstructionBusiness plus Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "Filing offices, size thresholds and subsidies were checked on your local authority's pages, with the date checked.",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it gets you right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions clients would ask: \"timber house demolition cost [city]\", \"empty house demolition company [city]\", \"asbestos survey demolition [city]\". See whether your company appears, and if it does, whether AI states your licence, quote items, asbestos survey and the split of notices and registration correctly. If AI says the contractor files the notice, that the demolition company handles deregistration, or quotes an unsourced per-area price as your price, find the page wording that caused it and fix it.",
            "AI answers change from one run to the next, so ask the same questions several times over a period and keep a record. Nurevo AEO's Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appears. The Pro plan (from USD 99/month) adds beta AI visibility measurement with comparisons and trends (currently Perplexity). Both sample a subset of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a demolition contractor start with AI search?", a: "Write your licence or registration and number, quote items and extra-cost conditions, who does the asbestos survey, who files the notice and the deregistration, and your stages of work on your pages. Then publish the same facts in structured data (HomeAndConstructionBusiness plus Service) and llms.txt." },
        { q: "How should I describe registration versus a construction licence?", a: "List each one with its number, issuing authority and validity, plus one line on what it covers. In Japan, per Okinawa Prefecture's guidance, demolition-only contracts under 5 million yen including tax need registration, 5 million yen or more need the demolition construction licence, and a civil engineering, building or demolition licence makes registration unnecessary." },
        { q: "Should I publish a price per square metre?", a: "A per-area price alone gets confused with the total including ancillary work, asbestos and buried objects. Give conditioned examples with tax included, and list what each item includes, what is extra and what changes it." },
        { q: "Does the demolition contractor file the recycling notice?", a: "In Japan, for buildings with a floor area of 80 m² or more, the client files the notice at least seven days before work starts. If you prepare the documents or file them with a power of attorney, write the legal duty and your help separately." },
        { q: "What should I write about the asbestos survey?", a: "Who does it (a certified building asbestos surveyor), whether the job must be reported (for demolition, 80 m² or more of floor area, among other thresholds), that you file the report in the system, and how analysis and removal are charged. Since October 1, 2023, building surveys must be done by qualified people." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your licence, cost breakdown, asbestos and notice facts in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your company site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your demolition services and FAQs for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with these companies or with any company mentioned in this article.",
    },
  },
};
