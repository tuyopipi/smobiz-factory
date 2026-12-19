// Content page: AI search (AEO) for housing-loan advisers and mortgage brokers
// (住宅ローンの相談窓口・住宅ローン代理店). Industry page.
// Angle: the one fact AI most often gets wrong about a mortgage desk is its role:
// can it arrange the loan (a licensed bank agent / licensed broker), does it only
// introduce a lender (link, flat advertising fee), or does it only advise (paid
// consultation, private qualifications)? Then: what a licensed agent must state
// (bank names, agent or intermediary, sign, fee differences between banks), the
// trap that an "our recommended loan" page written in your own words can itself be
// 媒介, how to write rates and fees with their conditions in the same sentence, and
// (en) US advertising rules (Reg Z 1026.24, Reg N, state NMLS ID rules).
// Separate from insurance-agency-ai-search (insurance), financial-planner-office
// (PR #287, FP の相談料・資格) and pricing-page-ai-search (price pages in general).
//
// Written 2026-12-19 8時 (JST). Nurevo AEO facts from the plugin source (0.9.2):
// setup wizard card "Professional services" (専門サービス) has FinancialService in its
// family; the business type field (業種（schema.org型）) takes a schema.org type name;
// Services up to 20 (WEBMCP_CANARY_MAX_SERVICES); webmcp_canary_business_node filter.
// Free monthly check: three questions to Perplexity built from type and area, never
// the name. Pro measurement (beta) on Perplexity. Prices: Free 0, Standard 3,000 JPY /
// USD 20, Pro from 14,800 JPY / USD 99. FinancialService ⊂ LocalBusiness and its
// feesAndCommissionsSpecification were checked in schema-dts 2.1.0 on 2026-11-27
// (insurance-agency-ai-search); schema.org itself could not be fetched on 2026-12-19.
//
// Outside facts and where they were read (2026-12-19):
// - 衆議院 法律第106号（平成17年）銀行法等の一部を改正する法律: 52条の36 許可, 52条の40
//   標識の掲示（類似の標識の禁止）, 52条の41 名義貸しの禁止, 52条の44 顧客への説明
//   （所属銀行の商号、代理か媒介かの別、内閣府令で定める事項）, 52条の45 禁止行為
//   （虚偽、不確実な事項についての断定的判断、取引を条件とする行為 等）. 施行規則は読めていない.
// - 金融庁 主要行等向けの総合的な監督指針 VIII 銀行代理業: VIII-3-2-1-1(2)注
//   （インターネット上の表示でも媒介になりうる、サービスの名称の誤認防止）, (3)(ロ)注
//   （比較サイト：加工したコンテンツ・推奨の順位づけは媒介になりうる）, (3)(ニ)
//   （紹介：ウェブサイトでの銀行の説明・リンク。ただし独自の見解として推奨・説明する場合は別）,
//   VIII-3-2-2-4（住宅ローンの例）, VIII-4-2-1（兼業・優越的地位）, VIII-4-2-3（誤認防止、
//   顧客情報の兼業への流用）, VIII-4-2-4（標識、非対面のインターネット取引では目につきやすく）,
//   VIII-4-2-5-1（2行以上の所属銀行：手数料の違い・同種の契約・最終の相手方の商号）.
//   The second half of the page was read only as a summary.
// - 金融庁 新事業活動に係る確認制度の回答（grayzone/04.pdf）: 照会 令和2年3月2日・回答
//   3月27日。不動産情報サイトが銀行代理業者のURLを示して紹介し、成約にかかわらず定額の
//   広告料を受ける → 銀行代理業にも貸金業にも当たらない（媒介に至らない）.
// - 関東財務局 銀行代理業関係（2026-05-29更新）: 申請・届出の案内、主たる営業所の所在地で窓口.
// - シエンプレ LLMO調査レポートVol.1（北海道新聞デジタル掲載のプレスリリース 2026-11-17）:
//   注文住宅15社、AI回答3,753件（ChatGPT・Gemini）、引用14,839件、2026-09-02〜10-29、
//   社名なしの質問で自社サイト引用 中央値0.6%、住宅ポータル・比較サイト21.7%、社名ありで12%.
// - CFPB Reg Z 12 CFR 1026.24 (version 2026-04-08): (c) rate → APR; (d) triggering
//   terms; (e) electronic ads, link to the table (comment 24(e)-4); (f) dwelling-secured;
//   (i)(1) "fixed", (i)(3) government loan program, (i)(6) "counselor" for a for-profit broker.
// - Reg N 12 CFR 1014.2 (web pages are commercial communications), 1014.3 (misrepresentation
//   list), 1014.5 (records for 24 months). 1014.1 scope NOT read.
// - WAC 208-660-446 (Washington): NMLS name, licence number and NMLS Consumer Access link on
//   the primary landing page; originator licence numbers closely follow names.
// - N.C. G.S. 53-244.107: unique identifier on advertisements, websites; link to NMLS
//   Consumer Access on websites.
// Top articles read 2026-12-19: 仁頼（2026-05-27, upd 12-07）, uravation FP（2026-10-15）,
// Ranktracker ja（2026-01-29）, @SOHO（2026-02-18, upd 12-09）, オリコン（no date）, シエンプレ;
// HousingWire (2026-09-02), MPA (2026-11-24; 2025-06-20), BNTouch (2026-05-12),
// Financial Reporter (2025-10-08), Web Tonic (2026-08-10, upd 11-17), National Mortgage
// News x2 (only the opening paragraphs were readable).
// Not verified, so not stated: the 施行規則 items under 52条の44 and the sign's form, the
// format of the licence number, フラット35 rules, 住宅ローン代行手数料 and 宅建業法, whether
// Reg Z 1026.24 reaches a given broker's site, Reg N scope, other states, UK rules.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  bankAct: "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/16320051102106.htm",
  fsaGuide: "https://www.fsa.go.jp/common/law/guide/city/08.html",
  fsaGrayzone: "https://www.fsa.go.jp/policy/kyousouryokukyouka/grayzone/04.pdf",
  kantoLfb: "https://lfb.mof.go.jp/kantou/kinyuu/pagekt_cnt_20260401001.html",
  siempre: "https://www.hokkaido-np.co.jp/article/1409751/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/27/finance-llmo-ai-recommends-conditions/",
  uravationFp: "https://uravation.com/llmo/fp-jimusho-dokuritsu-llmo-taisaku/",
  ranktracker: "https://www.ranktracker.com/ja/blog/google-ai-mode-for-mortgage-and-loan-sites/",
  atsoho: "https://atsoho.com/blog/mortgage-advisor-ai-adoption-guide",
  oricon: "https://life.oricon.co.jp/rank_housingloan/special/knowledge/adviser/",
  housingwire: "https://www.housingwire.com/articles/mortgage-aeo-still-seo/",
  mpaSpecific: "https://www.mpamag.com/us/specialty/transformation/why-brokers-need-to-get-specific-to-be-found-in-ai-search/598624",
  mpaLeads: "https://www.mpamag.com/us/specialty/transformation/how-one-mortgage-broker-is-getting-more-leads-from-chatgpt/539973",
  bntouch: "https://bntouch.com/?p=17321",
  financialReporter: "https://www.financialreporter.co.uk/blogs/optimising-your-website-for-google-and-ai.html",
  webtonic: "https://www.webtonic.io/blog/best-geo-gen-engine-opt-agencies-for-mortgage-brokerage",
  regZ24: "https://www.consumerfinance.gov/rules-policy/regulations/1026/2026-04-08/24/",
  regN2: "https://www.law.cornell.edu/cfr/text/12/1014.2",
  regN3: "https://www.law.cornell.edu/cfr/text/12/1014.3",
  regN5: "https://www.law.cornell.edu/cfr/text/12/1014.5",
  waAds: "https://app.leg.wa.gov/WAC/default.aspx?cite=208-660-446",
  ncAds: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_53/GS_53-244.107.html",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
  financialService: "https://schema.org/FinancialService",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": "https://example.jp/#organization",
      "name": "例住宅ローン相談室（例）",
      "description": "◯◯市の住宅ローンの相談窓口です。当社は◯◯銀行・△△銀行の銀行代理業者（媒介）で、銀行とは別の会社です。審査と融資の判断は各銀行が行います。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "openingHours": "Tu-Su 10:00-18:00",
      "areaServed": { "@type": "City", "name": "◯◯市" },
      "knowsAbout": ["住宅ローン", "借り換え", "住宅ローンの返済計画"]
    },
    {
      "@type": "Service",
      "name": "住宅ローンの相談と申し込みの取り次ぎ",
      "serviceType": "住宅ローンの相談",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "相談は無料です。所属銀行の住宅ローンの中から、ご希望に合うものを比べてご説明します。手数料と銀行ごとの違いは「手数料と取扱銀行」のページに書いています。"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": "https://example.com/#organization",
      "name": "Example Home Loans (example)",
      "description": "Mortgage broker in Example City. We compare loans from the lenders we work with; the lender makes the credit decision. NMLS #0000000.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "WA",
        "addressLocality": "Example City",
        "streetAddress": "123 Example St"
      },
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": [
        { "@type": "State", "name": "Washington" },
        { "@type": "State", "name": "Oregon" }
      ],
      "knowsAbout": ["Purchase mortgages", "Refinancing", "VA loans", "First-time buyer loans"]
    },
    {
      "@type": "Service",
      "name": "Mortgage comparison and application",
      "serviceType": "Mortgage brokerage",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "We compare loan options from our lenders and explain how we are paid. Rates and terms are set by the lender and depend on your application."
    }
  ]
}`;

const PHP_JA = `// 対応エリアと扱う相談の種類を事業者のノードに足す（値は本文と同じにする）
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'City', 'name' => '◯◯市'),
        array('@type' => 'City', 'name' => '△△市'),
    );
    $node['knowsAbout'] = array('住宅ローン', '借り換え', '住宅ローンの返済計画');
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add the states you are licensed in and the loan types you handle (same values as the page text)
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['areaServed'] = array(
        array('@type' => 'State', 'name' => 'Washington'),
        array('@type' => 'State', 'name' => 'Oregon'),
    );
    $node['knowsAbout'] = array('Purchase mortgages', 'Refinancing', 'VA loans');
    return $node;
}, 10, 2);`;

export default {
  slug: "mortgage-advisor-broker-ai-search",
  targetQueries: [
    "住宅ローン 相談窓口 AI検索対策",
    "住宅ローン代理店 ホームページ 集客 ChatGPT",
    "銀行代理業 住宅ローン LLMO",
    "mortgage broker AI search optimization",
    "how to get a mortgage broker recommended by ChatGPT",
    "mortgage website NMLS ID AI search",
  ],
  related: ["insurance-agency-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "company-profile-page-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "住宅ローンの相談窓口・代理店のAI検索対策：立場と金利の書き方 | Nurevo",
      description: "住宅ローンの相談窓口・代理店のAI検索対策。銀行代理業か紹介だけか相談だけかの立場、所属銀行と手数料、金利の条件、「おすすめ」の書き方の注意を、構造化データとWordPressの手順つきで。",
      h1: "住宅ローンの相談窓口・代理店のAI検索対策：立場、取扱銀行、金利と手数料の条件をAIに正しく読ませる手順",
      lead: "住宅ローンの相談窓口のAI検索対策で最初にすることは、「この窓口は住宅ローンの申し込みまで扱えるのか、銀行を紹介するだけか、相談だけか」という立場を、サイトに一つの言葉で書くことです。銀行代理業の許可を受けているなら所属銀行の名前と代理か媒介かを、紹介だけなら紹介先と受け取るお金の形を、相談だけなら相談料と扱わないことを書きます。そのうえで、金利と手数料は条件と時点を同じ文に書き、同じ事実をGoogleビジネスプロフィールと構造化データにそろえます。許可がない窓口は、AI対策のつもりで「当社のおすすめローン」を自分の言葉で書き足す前に、それが銀行代理業の「媒介」に当たらないかを確かめてください。",
      intro: [
        "作成日：2026年12月19日（JST）。銀行法の条文（平成17年の改正法の本文）と金融庁の監督指針・確認制度の回答は、本文に記したリンク先で2026年12月19日に読みました。監督指針は後半を要約でしか確かめられていないため、この記事は前半の項目だけを使っています。この記事は法的な助言ではありません。自社の業務が許可の対象になるかは、所管の財務局と専門家に確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがあなたの窓口の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "住宅ローンの相談でAIに聞かれること",
          paragraphs: [
            "住宅ローンの相談先をAIに聞く人は、「近くの相談窓口」だけでなく、「そこで申し込みまでできるのか」「どの銀行のローンを比べられるのか」「相談料や手数料はいくらか」「勧められるローンに偏りはないか」を知りたがります。AIがこれに答えられるのは、窓口の立場と扱う範囲が、どこかに文字で書かれているときだけです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["立場", "「この住宅ローンの窓口は銀行の支店？申し込みもできる？」", "銀行代理業者か、紹介だけか、相談だけか。銀行とは別の会社であること"],
              ["扱う銀行", "「◯◯市でA銀行とB銀行の住宅ローンを比べられる窓口は？」", "所属銀行（または紹介先）の一覧と更新日、代理か媒介か"],
              ["お金", "「相談は無料？手数料はかかる？」", "相談料、銀行に払う手数料と窓口に払う手数料の区別、銀行ごとの違い"],
              ["金利", "「変動金利はいま何%くらい？」", "金利の種類、適用の条件（引き下げの条件・審査）、時点。窓口が金利を決めないこと"],
              ["選び方", "「勧められるローンはどうやって決めているの？」", "比べる基準、勧める理由の説明のしかた、特定の銀行との関係"],
              ["流れ", "「物件が決まる前でも相談できる？オンラインは？」", "相談できる時期、相談の流れ、来店・オンライン、予約の方法、審査の判断は銀行が行うこと"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
          after: [
            `住宅ローンそのものではなく注文住宅の相談の調査ですが、[シエンプレの調査](${SRC.siempre})（2026年11月17日発表、ChatGPTとGeminiの回答3,753件、2026年9月2日〜10月29日）は、地域の工務店15社について、社名を入れない質問では自社サイトが引用された割合が中央値で0.6%、住宅ポータル・比較サイトが引用の21.7%を占めたとしています。社名を入れた質問では、自社サイトの引用は12%に上がりました。15社は調査会社が選んだもので業界全体の値ではありませんが、住宅の分野では「自社サイトより外のサイトが読まれやすい」「名前で聞かれたときに自社サイトが効く」という見方の参考になります。住宅ローンの窓口でも、自社サイトの事実と、ポータルや銀行の代理店一覧に載っている事実をそろえることが大切です。`,
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月19日に、日本語と英語で「住宅ローン 相談 AI検索対策」「mortgage broker AI search」などの上位記事を13本読みました。日本語では、[仁頼の金融機関のLLMOの記事](${SRC.jinrai})（2026年5月27日、12月7日更新）が、総コストの見せ方や FinancialService の構造化データを挙げていますが、銀行代理業・紹介・相談の区別はなく、コードの例もありません。[uravationのFP相談の記事](${SRC.uravationFp})（2026年10月15日）は、住宅ローンの相談を段階と業務範囲に分ける考え方と、金融庁の監督指針への言及があり、一番近い内容です。ただし、許可のある窓口が書くべき項目と、金利・手数料の書き方、WordPressでの手順はありません。[Ranktrackerの住宅ローンサイトの記事](${SRC.ranktracker})（2026年1月29日）は米国の例が中心で、日本の決まりには触れていません。[@SOHOの記事](${SRC.atsoho})（2026年12月9日更新）と[オリコンの住宅ローンアドバイザーの解説](${SRC.oricon})は、相談料の目安や資格の説明が中心です。`,
            `英語では、[HousingWire](${SRC.housingwire})（2026年9月2日）が7つのAIに地域の住宅ローンの紹介を頼んだ体験を書き、個人のローン担当者のプロフィールの弱さを指摘しています。[MPA](${SRC.mpaSpecific})（2026年11月24日）と[MPAの事例](${SRC.mpaLeads})（2025年6月20日）は、得意な分野と州を絞ったページの効果を語りますが、数字は本人の話です。[BNTouch](${SRC.bntouch})（2026年5月12日）は質問への短い答え方を説明しますが、数字に出典がありません。[Financial Reporter](${SRC.financialReporter})（2025年10月8日、英国）は「FCAの番号を載せる」と書く程度です。[Web Tonic](${SRC.webtonic})（2026年11月17日更新）は依頼先の比較です。どの記事にも、窓口の立場と許可の書き方、金利の広告の決まりと条件の書き方、構造化データの例、WordPressの手順、正しく答えているかの確かめ方がそろっていません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "まず、窓口の立場を3つのどれかに決めて書く",
          paragraphs: [
            `銀行法では、銀行のために預金や貸し付けなどの契約の締結の代理・媒介をする「銀行代理業」は、内閣総理大臣の許可を受けた者でなければ営めません（第52条の36）。申請の窓口は、主たる営業所の所在地を管轄する財務局です（[関東財務局：銀行代理業関係](${SRC.kantoLfb})）。住宅ローンの窓口は、大きく次の3つに分かれます。AIが一番間違えやすいのはこの区別なので、トップページと会社概要に、自社がどれに当たるかを一文で書きます。[銀行法（平成17年改正法の本文）](${SRC.bankAct})`,
          ],
          table: {
            head: ["立場", "できること", "サイトに書くこと"],
            rows: [
              ["銀行代理業者（許可あり）", "所属銀行のために、住宅ローンの契約の代理または媒介をする", "銀行代理業の許可を受けていること、所属銀行の名前、代理か媒介か、銀行とは別の会社であること、審査と融資の判断は銀行が行うこと"],
              ["紹介だけ（許可なし）", "銀行や銀行代理業者を紹介し、リンクや連絡先を伝える。商品の説明や条件の交渉はしない", "紹介先の名前、紹介だけで申し込みの取り次ぎはしないこと、紹介先から受け取るお金があればその形（成約にかかわらない定額の広告料など）"],
              ["相談だけ", "家計や返済計画の相談、ローンの仕組みの説明。特定の銀行のローンの勧誘はしない", "相談料、相談でできることとできないこと、金融機関から報酬を受けているかどうか"],
            ],
            caption: "この記事が、銀行法と監督指針の区分をもとに整理したものです。自社の業務がどれに当たるかは、財務局と専門家に確かめてください。",
          },
          after: [
            `「紹介だけ」の例として、金融庁は2020年3月27日の確認制度の回答で、不動産情報サイトが会員に銀行代理業者のURLを示して紹介し、商品の説明や条件の交渉はすべて銀行代理業者が行い、サイトは成約にかかわらず定額の広告料を受け取るという事業について、銀行代理業にも貸金業にも当たらないと答えています（媒介に至らない行為と認められる、としています）。回答は照会された事実を前提にしたもので、中身が違えば結論も変わりうる点に注意してください。[金融庁：新事業活動に係る確認制度の回答](${SRC.fsaGrayzone})`,
            "住宅ローンアドバイザーなどの民間の資格は、銀行代理業の許可とは別のものです。資格を書くときは、許可と並べず、「◯◯の資格を持つ担当者が相談を受けます」のように相談の質の説明として書きます。",
          ],
        },
        {
          heading: "注意：AI対策の「おすすめローン」記事が媒介になることがある",
          paragraphs: [
            `AI検索対策でよく勧められるのは、比較表やおすすめの理由を書いた記事を増やすことです。住宅ローンでは、ここに落とし穴があります。金融庁の監督指針は、インターネット上の表示を使う場合でも、一連の行為として契約の成立に向けた勧誘などに当たれば媒介になりうるとしています。比較サイトについても、銀行から受け取った内容をそのまま載せるのではなく、加工した内容を載せたり、特定の商品を推奨する順位づけやデザインにしたりすると、媒介に当たりうるとしています。[金融庁：監督指針 VIII-3-2-1-1](${SRC.fsaGuide})`,
            "一方で、ウェブサイトで銀行のことを説明したり、銀行のサイトにリンクしたりするのは、媒介に至らない「紹介」の例として挙げられています。ただし、独自の見解としてそのサービスを推奨・説明する場合は別、とも書かれています。",
          ],
          list: [
            "許可のない窓口や不動産会社のサイトは、「当社がおすすめする住宅ローン3選」「A銀行とB銀行どちらがお得か」のように、自分の言葉で特定のローンを勧めるページを、AI対策として足す前に確かめます。",
            "紹介だけの窓口のページは、「◯◯銀行の住宅ローンについては、◯◯銀行のページをご覧ください」のように、銀行の公式ページへの案内にとどめるのが安全です。",
            "ローンの仕組み（変動と固定の違い、団体信用生命保険とは何か、返済比率の考え方）の一般的な説明は、特定の銀行の商品を勧めない書き方にします。",
            "サービスの名前にも気をつけます。監督指針は、サービスの名前などで誤認を防ぐ手当てがされているかを確認の項目にしています。「◯◯銀行 住宅ローンセンター」のように、銀行そのものと誤解される名前は避けます。",
          ],
        },
        {
          heading: "銀行代理業者がサイトに書くこと",
          paragraphs: [
            `銀行法は、銀行代理業者が銀行代理行為を行うときは、あらかじめ顧客に、所属銀行の商号、代理か媒介かの別などを明らかにしなければならないとしています（第52条の44）。営業所ごとに、公衆の見やすい場所に決まった様式の標識を掲げることも求められ、許可のない者が同じような標識を掲げることは禁じられています（第52条の40）。監督指針は、標識が誤認を招くおそれのない形になっているかを確かめるとし、非対面のインターネット取引では、銀行代理業者であることの表示を顧客の目につきやすいようにしているかにも触れています（VIII-4-2-4）。[銀行法](${SRC.bankAct})／[金融庁：監督指針](${SRC.fsaGuide})`,
            "サイトでは、これらの事実を、AIが一つのページから拾えるように「会社概要」か「取扱銀行と手数料」のページにまとめます。",
          ],
          table: {
            head: ["書く項目", "書き方の例"],
            rows: [
              ["許可を受けていること", "当社は銀行代理業の許可を受けた銀行代理業者です（許可番号を、許可の通知のとおりに書く）"],
              ["所属銀行", "住宅ローンを取り次ぐ銀行の正式な名前を一覧にし、更新した日を書く"],
              ["代理か媒介か", "銀行ごとに、契約の締結の代理を行うのか、媒介を行うのかを書く"],
              ["銀行とは別の会社", "当社は銀行ではありません。審査と融資の判断は各銀行が行います"],
              ["銀行ごとの手数料の違い", "所属銀行が2つ以上ある場合、同じ種類の契約で銀行によって手数料が違うときはその違いを書く"],
              ["兼業との関係", "不動産会社などが兼ねる場合、物件の購入と特定のローンの利用を結びつけないこと（実際の方針だけ）"],
            ],
            caption: "書き方は例です。説明事項の細目は銀行法施行規則で決まっており、この記事では施行規則を読めていません。所属銀行の決まりと合わせて確かめてください。",
          },
          after: [
            "所属銀行が2つ以上ある銀行代理業者について、監督指針は、顧客が払う手数料が銀行によって違う場合のその違い、同じ種類の契約を他の所属銀行とも結べること、最終的に契約の相手方となる銀行の商号などを、あらかじめ明らかにしているかを確かめるとしています（VIII-4-2-5-1）。この内容をサイトに表で書いておくと、AIに「この窓口でどの銀行のローンを比べられる？」と聞かれたときの答えの材料にもなります。",
            "不動産会社などが銀行代理業を兼ねる場合、監督指針は、兼業の取引を条件にするなどの優越的地位の不当な利用と誤解される説明を防ぐこと、銀行代理業で得た顧客情報を同意なく兼業に流用しないことを確認の項目にしています（VIII-4-2-1、VIII-4-2-3）。サイトのよくある質問にも、「物件をご購入いただかなくても住宅ローンの相談はできますか」のような問いに、実際の方針どおりに答えておきます。",
          ],
        },
        {
          heading: "金利と手数料は、条件と時点を同じ文に書く",
          paragraphs: [
            "AIは、ページの一文だけを抜き出して答えに使うことがあります。「変動金利0.◯%〜」と書いて、引き下げの条件や時点をページの下の注記に置くと、AIの答えには一番低い金利だけが残るかもしれません。金利を書くなら、銀行の名前、金利の種類、適用の条件、時点、審査で変わることを、金利と同じ文に書きます。",
          ],
          list: [
            "悪い例：「変動金利0.◯%〜！」（条件は注記に）",
            "良い例：「◯◯銀行の住宅ローン（変動金利型）の2026年12月の適用金利は、所定の条件をすべて満たした場合で年0.◯%です。条件と審査の結果によって金利は変わり、最終的な金利は銀行が決めます。」",
            "金利は銀行の公式ページにリンクし、窓口のページには「どの銀行のどの種類のローンを扱うか」を中心に書くと、古い金利が残る心配が減ります。金利を載せるなら、見直す日を決めておきます。",
            "銀行法は、銀行代理業者が不確実な事項について断定的な判断を示すことや、確実だと誤解させるおそれのあることを告げることを禁止行為に挙げています（第52条の45）。「必ず審査に通る」「最低金利で借りられます」のような書き方は、よくある質問やAI向けの説明文でも使いません。",
            "手数料は、誰に払うお金かで分けます。銀行に払う融資の手数料・保証料と、窓口に払う相談料や手数料を同じ表に混ぜず、窓口に払うものは、何の対価か・金額・払う時期・払わなくてもよいものかを書きます。",
          ],
        },
        {
          heading: "相談の流れ・担当者・店舗を書く",
          list: [
            "相談できる時期（物件が決まる前でもよいか、借り換えの相談を受けるか）、相談料、1回の時間の目安、予約の方法、来店・オンライン・訪問のどれができるか。",
            "流れ：ご希望と家計のおうかがい → 扱う銀行のローンを比べてご説明 → 勧める理由のご説明 → 事前審査・本審査の申し込み（銀行代理業者の場合）→ 銀行の審査 → 契約。審査と融資の判断は銀行が行うことを、流れの中に書きます。",
            "相談しても申し込まなくてよいこと、連絡の方針（実際にしていることだけ）。",
            "担当者のプロフィール：名前、住宅ローンの仕事の年数、扱える範囲、持っている資格（民間の資格は許可とは別のものとして）。書き方は[担当者プロフィールのAI検索対策](/guide/person-profile-page-ai-search)をご覧ください。",
            "苦情・相談の窓口：連絡先と受付時間。",
          ],
        },
        {
          heading: "Googleビジネスプロフィールとポータル・銀行の一覧をそろえる",
          list: [
            `Googleビジネスプロフィールの名前は実際の店名にします。「◯◯市 住宅ローン 無料相談」のような地域名やサービス名を足すことは、ガイドラインで認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelines})`,
            "説明文の最初の一文に立場（銀行代理業者か、紹介だけか、相談だけか）を書き、受付時間と相談の方法をサイトと同じにします。",
            "銀行のサイトの代理店一覧や、住宅ポータル・相談予約サイトに載っている場合は、店名・住所・扱う銀行・相談の方法を自社サイトと同じにします。上の調査のように、住宅の分野ではポータルの情報がAIに読まれやすいため、ずれは早めに直します。",
          ],
        },
        {
          heading: "構造化データ：FinancialService＋Service",
          paragraphs: [
            `schema.orgの[FinancialService](${SRC.financialService})は、金融サービスの事業者のための型で、LocalBusiness の仲間です（schema-dts 2.1.0で確認）。窓口の事実は FinancialService に、相談などのサービスは Service に書きます。扱う相談の種類は knowsAbout、対応エリアは areaServed で書けます。説明文の最初に立場を書くのがこつです。`,
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データの説明文は、サイトの本文と同じ文にします。金利は構造化データに入れず、本文で条件と時点と一緒に書くほうが、古い金利や条件のない金利が残る心配がありません。",
          ],
        },
        {
          heading: "WordPressの住宅ローン相談窓口のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「専門サービス」を選び、設定画面の「業種（schema.org型）」に FinancialService と入れます。この欄には schema.org の型の名前を入れられ、その型で出力されます。",
            "窓口の名前・住所・電話番号・受付時間を、Googleビジネスプロフィールと同じ表記で入れます。説明文の最初の一文に立場と、銀行とは別の会社であることを書きます。",
            "住宅ローンの相談・借り換えの相談・返済計画の相談など、窓口が行うサービスを「サービス」に登録します（最大20件）。サービスは構造化データ（Service）とllms.txtに載ります。銀行ごとのローンの商品を並べるより、相談の種類で登録するほうが、古い金利が残りにくくなります。",
            "対応エリア（areaServed）と相談の種類（knowsAbout）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "立場・取扱銀行・手数料・相談料・物件を買わなくても相談できるか・審査は誰がするかの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を相談の流れのページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search)をご覧ください。",
            "/llms.txt を開き、会社概要・取扱銀行と手数料・相談の流れのページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金のページの書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)もご覧ください。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "トップページと会社概要に、立場（銀行代理業者か、紹介だけか、相談だけか）と、銀行とは別の会社であることが書かれている。",
            "銀行代理業者は、許可を受けていること、所属銀行の一覧（更新日つき）、銀行ごとに代理か媒介かが書かれている。",
            "所属銀行が2つ以上なら、銀行ごとの手数料の違いが書かれている。",
            "紹介だけの窓口は、紹介先と受け取るお金の形が書かれ、自分の言葉で特定のローンを勧めるページがない（または確かめてある）。",
            "サービスの名前が、銀行そのものと誤解されない。",
            "金利は、銀行・種類・条件・時点と同じ文に書かれ、銀行のページにリンクしている。「必ず通る」などの断定がない。",
            "銀行に払う手数料と窓口に払う手数料が分けて書かれている。",
            "相談の流れ・相談料・審査は銀行が行うこと・申し込まなくてよいことが書かれている。",
            "店名・立場・扱う銀行が、サイト・Googleビジネスプロフィール・銀行の代理店一覧・ポータルで同じ。",
            "構造化データが FinancialService＋Service で、llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯市 住宅ローン 相談窓口」のような地域＋サービスの質問で名前が出るかに加えて、窓口の名前を入れて「ここで申し込みまでできる？」「どの銀行のローンを扱っている？」「銀行の支店？」「手数料はかかる？」と聞き、答えの事実がサイトと合っているかを見ます。特に、紹介だけ・相談だけの窓口が「申し込みができる」と答えられていないかは必ず確かめます。間違っていたら、どのページのどの文が元になったかを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（窓口の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "住宅ローンの相談窓口のAI検索対策は、何から始めればいいですか？", a: "まず、トップページと会社概要に、窓口の立場（銀行代理業の許可を受けて申し込みまで扱うのか、銀行を紹介するだけか、相談だけか）と、銀行とは別の会社であることを書きます。次に、扱う銀行と手数料、相談の流れを書き、同じ事実をGoogleビジネスプロフィールと構造化データ（FinancialService）にそろえます。" },
        { q: "許可がない窓口が、住宅ローンの比較記事を書いてもいいですか？", a: "書く前に確かめてください。金融庁の監督指針は、インターネット上の表示でも、内容を加工したり特定の商品を推奨する順位づけをしたりすると媒介に当たりうるとし、独自の見解として推奨・説明する場合は「紹介」の例から外しています。ローンの仕組みの一般的な説明と、銀行の公式ページへの案内にとどめるのが安全です。" },
        { q: "金利をサイトに載せるべきですか？", a: "載せるなら、銀行・金利の種類・適用の条件・時点・審査で変わることを、金利と同じ文に書いてください。金利は変わるので、銀行の公式ページへのリンクを中心にし、構造化データには入れないほうが安全です。" },
        { q: "住宅ローンアドバイザーの資格を書けば、AIに信頼されますか？", a: "資格は相談の質の説明として役に立ちますが、民間の資格は銀行代理業の許可とは別のものです。許可と並べず、担当者のプロフィールに、資格・経験の年数・扱える範囲と一緒に書いてください。資格を書いたからAIに紹介される、という保証はありません。" },
        { q: "不動産会社が住宅ローンの窓口も兼ねている場合、何に気をつけますか？", a: "立場（銀行代理業者か、紹介だけか）をはっきり書き、物件の購入と特定のローンの利用を結びつけない方針（実際にしていることだけ）を書きます。銀行代理業を兼ねる場合、監督指針は、優越的地位の不当な利用と誤解される説明を防ぐことと、顧客情報を同意なく兼業に流用しないことを確認の項目にしています。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、窓口の立場・扱う銀行・手数料・金利の条件・相談の流れをAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの窓口のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで窓口の情報・相談のサービス・よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleとGeminiはGoogle LLCの商標です。仁頼、Uravation、Ranktracker、@SOHO、オリコン、シエンプレ、HousingWire、MPA（Mortgage Professional America）、BNTouch、Financial Reporter、Web Tonic、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Mortgage Brokers: Licences, Lenders, Rates | Nurevo",
      description: "AEO for mortgage brokers and loan advisers: state your role and licence, your lenders, how you are paid, and rates with their conditions, so AI answers correctly.",
      h1: "AI search for mortgage brokers and loan advisers: getting AI to read your role, your licence, your lenders and your rate conditions correctly",
      lead: "AI search optimization (AEO) for a mortgage business starts with one sentence on your own site: whether you can take a loan application (a licensed broker, lender or bank agent), whether you only refer people to a lender, or whether you only give advice. Then publish the facts AI needs to answer follow-up questions: your licence and NMLS number where the rules ask for them, the lenders you work with, how you are paid, and any rate or payment with its conditions in the same sentence. Keep the same facts in your Google Business Profile and structured data. And before you add \"best loan\" comparison pages for AI, check that they stay inside the advertising rules for your market.",
      intro: [
        "Written December 19, 2026 (JST). We read Regulation Z §1026.24 and the commentary on the CFPB site, Regulation N on the Cornell LII site, Washington WAC 208-660-446, North Carolina G.S. 53-244.107, and Japan's Banking Act and Financial Services Agency guidance on December 19, 2026. Licensing and advertising rules differ by country and state, and we did not confirm which federal rules reach every kind of broker site, so check the ones that apply to you with your compliance adviser. This article is not legal advice.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about mortgage brokers and advisers",
          paragraphs: [
            "People who ask AI for mortgage help do not only want the nearest office. They want to know whether you can actually get them a loan, which lenders you can compare, what it costs them, whether your recommendation leans toward one lender, and what rate they might see. AI can only answer those questions if your role and your terms are written down somewhere it can read.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs from you"],
            rows: [
              ["Role", "\"Is [business] a lender or a broker? Can I apply there?\"", "Broker, lender, bank agent, referral only or advice only; that the lender makes the credit decision"],
              ["Licence", "\"Is [broker] licensed in Oregon?\"", "Company and loan officer licence numbers and NMLS IDs, the states you are licensed in"],
              ["Lenders", "\"Which brokers in [city] can compare VA loans from several lenders?\"", "How many lenders you work with, by loan type, and when that was last updated"],
              ["Cost", "\"Does a mortgage broker charge a fee?\"", "How you are paid (by the borrower, by the lender), any fee you charge and when"],
              ["Rates", "\"What are 30-year fixed rates at [broker] right now?\"", "Any rate with its APR, the assumptions behind it and the date; that rates depend on the application"],
              ["Process", "\"Can I get pre-approved before I find a house? Online?\"", "When people can start, the steps, in person or online, how to book"],
            ],
            caption: "These are illustrative examples for this article, not measured question frequencies.",
          },
          after: [
            `A Japanese study of custom home builders gives a useful hint about housing questions in general. [Siempre](${SRC.siempre}) (published November 17, 2026) analysed 3,753 ChatGPT and Gemini answers about 15 local builders between September 2 and October 29, 2026. For questions without the company name, the median share of citations pointing to the builder's own site was 0.6%, and housing portals and comparison sites took 21.7% of citations. With the company name in the question, the builder's own site rose to 12%. The 15 firms were chosen by the researcher, so this is not an industry figure, but it suggests two things that likely carry over to mortgages: third-party listings are read heavily, and your own site matters most when people ask about you by name. Keep the facts on both the same.`,
          ],
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 19, 2026 we read 13 top results for searches such as "mortgage broker AI search" and the Japanese equivalents. [HousingWire](${SRC.housingwire}) (September 2, 2026) asked seven AI engines for a local mortgage recommendation and found the answers looked like classic SEO; it points out that individual loan officers have weak online identities. [MPA](${SRC.mpaSpecific}) (November 24, 2026) and an earlier [MPA case story](${SRC.mpaLeads}) (June 20, 2025) argue for pages on a specific niche and state; the lead counts are the broker's own account. [BNTouch](${SRC.bntouch}) (May 12, 2026) explains short direct answers, but its timing and percentage figures carry no sources. [Financial Reporter](${SRC.financialReporter}) (October 8, 2025, UK) advises showing your FCA number. [Web Tonic](${SRC.webtonic}) (updated November 17, 2026) compares agencies, including itself.`,
            `In Japanese, [Uravation](${SRC.uravationFp}) (October 15, 2026) separates housing-loan advice into stages and scope, and [Jinrai](${SRC.jinrai}) (updated December 7, 2026) names FinancialService markup without showing any. None of the 13 shows how to state your role and licence, how advertising rules shape the way you write rates, a working structured data example, WordPress steps, or how to check that AI states your facts correctly. This article fills those gaps.`,
          ],
        },
        {
          heading: "Decide which of these you are, and say it in one sentence",
          paragraphs: [
            "AI most often gets the role wrong: it calls a broker a bank, tells people they can apply at a referral site, or calls an adviser a lender. Put your role on the home page and in full on your About page.",
          ],
          table: {
            head: ["Role", "What you do", "What to write"],
            rows: [
              ["Licensed broker or bank agent", "Take applications and arrange loans with the lenders you work with", "Your licence and NMLS IDs, the lenders, that you are a separate business, that the lender makes the credit decision, how you are paid"],
              ["Lender", "Fund the loan yourself", "That you are the lender, your licence and NMLS ID, the loan types you offer, where rates are published"],
              ["Referral only", "Point people to a lender or broker; no applications, no explaining terms", "Who you refer to, that you do not take applications, and any payment you receive for referrals"],
              ["Advice only", "Budget and repayment advice, how loans work; no promoting a lender's product", "Your fee, what you do and do not do, whether any lender pays you"],
            ],
            caption: "Our own grouping for this article. Which licence your activity needs depends on your market; check with your regulator or adviser.",
          },
          after: [
            `Japan's rules show why the line matters online. The Financial Services Agency's guidance says showing information on the internet can still count as arranging a bank loan if it is part of steering a customer toward a contract, that a comparison site which reworks a bank's content or ranks products to favour one may be arranging, and that describing a bank or linking to it is mere introduction, unless the site recommends or explains the product in its own view. [FSA supervisory guidelines, VIII-3-2-1-1](${SRC.fsaGuide}) In 2020 the FSA confirmed that a property site linking members to a licensed bank agent for a flat advertising fee, with the agent doing all explanation, was not a bank agency business. [FSA answer, March 27, 2020](${SRC.fsaGrayzone}) Your own rules will differ, but the lesson is general: \"our top 3 loans\" pages written for AI can change what the law thinks you do.`,
          ],
        },
        {
          heading: "Licence numbers and NMLS IDs: the Washington and North Carolina examples",
          paragraphs: [
            `Some US states spell out what a mortgage website must show. Washington's rule on internet and electronic advertising applies to web pages, social media pages the licensee controls and any medium where it offers its services. The company's NMLS name, its licence number and a link to its NMLS Consumer Access page must be on the primary landing page of the company and of any loan originator, and loan originators' licence numbers must closely follow their names. [WAC 208-660-446](${SRC.waAds})`,
            `North Carolina requires the unique identifier of a mortgage loan originator or mortgage business to be clearly shown on application forms, solicitations, advertisements, business cards and websites, and requires lenders and brokers to link to NMLS Consumer Access on their websites. [N.C. G.S. 53-244.107](${SRC.ncAds})`,
          ],
          after: [
            "Whatever your state requires, put the same licence and NMLS numbers in your footer, on your About page and on each loan officer's profile, in the same format. AI then has one consistent fact to repeat when someone asks whether you are licensed. Check your own state's rule before deciding what is required.",
          ],
        },
        {
          heading: "Rates and payments: what US advertising rules ask for",
          paragraphs: [
            `Regulation Z's advertising section sets the pattern for rate claims in credit advertising. If an ad states a rate of finance charge, it must state it as an \"annual percentage rate\", using that term, and say if the rate may increase after consummation; for dwelling-secured credit it may not state any other rate except a simple annual rate, which may not be more conspicuous than the APR (§1026.24(c)). Stating a down payment, the number or period of payments, a payment amount or a finance charge triggers more disclosures, including the repayment terms over the full term and the APR (§1026.24(d)). Ads secured by a dwelling must give each rate and payment that applies with equal prominence and close to the advertised figure, and say when payments exclude taxes and insurance (§1026.24(f)). [12 CFR 1026.24](${SRC.regZ24})`,
            "The same section lists prohibited practices for dwelling-secured ads, including calling a variable product \"fixed\" without the required statements, comparing against a rate available only for part of the term, implying a government loan program when it is not one, and using the term \"counselor\" for a for-profit mortgage broker or creditor (§1026.24(i)). For a website, the commentary allows an electronic ad to put the required terms in a table, with a link from the trigger to where the table begins (comment 24(e)-4).",
          ],
          after: [
            `Regulation N covers \"commercial communications\" about mortgage credit, and its definition includes web pages. It prohibits material misrepresentations about, among other things, rates, the existence or amount of fees, whether a rate is fixed, association with a government program, the source of the communication and the ability to get a loan or pre-approval, and it requires records of materially different communications for 24 months. [12 CFR 1014.2](${SRC.regN2}) / [1014.3](${SRC.regN3}) / [1014.5](${SRC.regN5}) We did not read its scope section, so confirm how it applies to your business.`,
          ],
        },
        {
          heading: "Put the conditions in the same sentence as the rate",
          paragraphs: [
            "AI often lifts a single sentence from a page. If your rate is in a hero banner and the assumptions are in a footnote, the AI answer may keep only the lowest number. Writing the conditions into the same sentence protects both your customers and you.",
          ],
          list: [
            "Weak: \"Rates from 5.5%!\" (the assumptions live in a footnote)",
            "Better: \"On [date], a 30-year fixed purchase loan of $400,000 with 20% down and a 760 credit score was quoted at [rate]% ([APR]% APR) with [lender]; your rate depends on your application and the lender's approval.\"",
            "Link to a dated rate table rather than scattering rates across pages, and set a review date. An old rate left on a page is the rate AI repeats.",
            "Do not write \"guaranteed approval\", \"lowest rate in town\" or \"no fees\" unless every word is true and you can show it. Regulation N lists misrepresenting fees and the ability to get a loan among prohibited claims.",
            "Separate who is paid what: lender fees, your broker fee or lender-paid compensation, third-party costs. Say which you charge, how much and when.",
          ],
        },
        {
          heading: "Describe the process, your people and your office",
          list: [
            "When people can start (before finding a home, for refinancing), what a first meeting costs, how long it takes, how to book, and whether you meet in person or online.",
            "The steps: we ask about your goals and finances, compare loan options from our lenders, explain why we suggest one, you apply, the lender underwrites and decides, you close. Say plainly that the lender makes the credit decision.",
            "That a consultation does not oblige anyone to apply, and how you follow up (only what you actually do).",
            "Loan officer profiles: name, NMLS ID and licence numbers next to the name, the states and loan types they handle, years in mortgages, and any designations, shown as designations rather than licences. See [AI search for person profile pages](/guide/person-profile-page-ai-search).",
            "How to complain, and to whom.",
          ],
        },
        {
          heading: "Align your Google Business Profile, directories and lender listings",
          list: [
            `Use your real business name in your Google Business Profile. Adding a city or a service (\"Example Home Loans | Best Mortgage Rates [City]\") is not allowed by the guidelines. [Google: Business Profile guidelines](${SRC.gbpGuidelinesEn})`,
            "Start the description with your role and licence, and keep hours and meeting options the same as your site.",
            "Keep your name, address, role, licence numbers and lenders the same on review sites, real estate portals, lender \"find a broker\" pages and NMLS Consumer Access. As the study above suggests, those listings are read heavily.",
          ],
        },
        {
          heading: "Structured data: FinancialService plus Service",
          paragraphs: [
            `schema.org's [FinancialService](${SRC.financialService}) type is for financial service businesses and is a kind of LocalBusiness (checked in schema-dts 2.1.0). Put your office facts in FinancialService and your consultations and applications in Service. knowsAbout can list the loan types you handle and areaServed the states you are licensed in. Start the description with your role and NMLS number.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Keep structured data descriptions identical to your page text. Leave rates out of structured data and give them in the page text with their APR, assumptions and date, so an old or unconditioned rate is not left behind.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working, without duplicate structured data.`,
            "In the setup wizard choose \"Professional services\", then enter FinancialService in Settings under \"Business type (schema.org type)\". The field takes any schema.org type name and publishes your business as that type.",
            "Enter your business name, address, phone and hours exactly as in your Google Business Profile. Start the description with your role, that the lender makes the credit decision, and your NMLS number.",
            "Add what you do as Services (up to 20): purchase loan consultation, refinance review, first-time buyer consultation. Services are published as structured data (Service) and in llms.txt. Listing consultation types rather than rate offers keeps old rates from lingering.",
            "There are no fields for areaServed or knowsAbout. Add them with the webmcp_canary_business_node filter below, using the same values as your pages. If Yoast SEO or a similar plugin is active, values that plugin already sets take precedence.",
            "Enter answers about your role, licence, lenders, how you are paid, fees and who decides on the loan as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your process page. See [AI search for FAQ pages](/guide/faq-page-ai-search).",
            "Open /llms.txt and check that your About, licences and lenders, fees and process pages are listed. Run the diagnosis on the AEO score screen and fix what it finds.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up required, to see the state of your structured data, llms.txt and AI crawler access. For fee and price pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Your home and About pages state your role (broker, lender, bank agent, referral only or advice only) and that the lender makes the credit decision.",
            "Licence numbers and NMLS IDs appear where your state requires them, in the same format everywhere, with a link to NMLS Consumer Access where required.",
            "The lenders you work with are listed or counted, by loan type, with an update date.",
            "How you are paid, and any fee you charge, is written down.",
            "Referral-only and advice-only businesses do not have pages that read as arranging or promoting a specific loan, or have checked them.",
            "Any rate carries its APR, assumptions and date in the same sentence; no \"guaranteed approval\" or unexplained \"no fees\".",
            "Variable products are never called \"fixed\" without the required statements, and \"counselor\" is not used for a for-profit broker.",
            "The process, meeting options and \"no obligation\" are written down.",
            "Name, role, licences and lenders match across your site, Google Business Profile, portals and NMLS Consumer Access.",
            "Structured data uses FinancialService plus Service, and llms.txt lists the main pages. [What is llms.txt?](/guide/llms-txt)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once your pages are in order, ask AI what customers would ask. Check whether you are named for questions such as \"mortgage broker in [city] for first-time buyers\", then ask with your name: \"Is [business] a lender or a broker?\", \"Is [business] licensed in [state]?\", \"Which lenders does [business] work with?\", \"Does [business] charge a fee?\" If you only refer or only advise, check that AI does not say people can apply with you. When something is wrong, find the page and sentence it came from and fix that.",
            "AI answers change between runs, so ask the same questions several times, spread over time, and keep a record. Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your name) are put to Perplexity, and the plugin records whether the answers named you or cited your site. The Pro plan (from $99/month) adds AI visibility measurement in beta, with competitor comparison and history (currently on Perplexity). Both sample answers rather than observing every response. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a mortgage broker start with AI search?", a: "First, say on your home and About pages what you are (broker, lender, bank agent, referral only or advice only), that the lender makes the credit decision, and your licence and NMLS numbers where required. Then add your lenders, how you are paid and your process, and align the same facts in your Google Business Profile and structured data (FinancialService)." },
        { q: "Can we publish \"best mortgage rates\" comparison pages for AI?", a: "Only if they follow the advertising rules that apply to you. In the US, Regulation Z sets how rates and payments are stated in ads, and Regulation N prohibits misrepresenting rates, fees and loan availability. If you only refer or advise, check that a page recommending specific loans in your own words does not change how your activity is classified." },
        { q: "Should rates go in structured data?", a: "We do not recommend it. Rates change and depend on the application. Put business and consultation facts in structured data, and give rates in the page text with their APR, assumptions and date." },
        { q: "Does showing our NMLS ID help with AI?", a: "It gives AI a consistent, checkable fact when someone asks whether you are licensed, and some states require it on websites. Show it the same way in your footer, About page and loan officer profiles. It does not guarantee that AI will recommend you." },
        { q: "We are a real estate brokerage that also helps with mortgages. What should we watch?", a: "State clearly whether you arrange loans under a licence or only refer people, who you refer to and whether you are paid for it. Do not tie buying a home through you to using a particular lender unless that is truly your policy and permitted, and keep mortgage pages within your market's rules." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee ChatGPT recommends us?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your role, licence, lenders, fees, rate conditions and process easy for AI to read, and keep checking whether it is mentioned and correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your mortgage site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO publishes your business facts, consultation services and FAQs for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Siempre, Jinrai, Uravation, Ranktracker, HousingWire, MPA (Mortgage Professional America), BNTouch, Financial Reporter, Web Tonic, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
