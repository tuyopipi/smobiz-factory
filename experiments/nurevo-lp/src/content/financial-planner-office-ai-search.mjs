// Content page (industry): AI search (AEO) for independent financial planner (FP)
// offices. Angle: the facts a household checks before booking a money consultation
// - the consultation fee and where the planner's income comes from (fee-only, or
// free consultations paid for by product commissions), what "neutral" means as a
// disclosure (J-FLEC certified adviser requirements), the boundaries with tax
// (税理士法), investment advice (投資助言・代理業 registration), insurance
// solicitation and legal work, and credentials stated so they can be checked.
// Separate from insurance-agency-ai-search (agency selling insurance),
// tax-accountant-office-ai-search, labor-social-security-attorney-ai-search,
// person-profile-page-ai-search and pricing-page-ai-search (linked, not repeated).
//
// Written 2026-12-18 11時 (JST).
//
// Nurevo facts (plugin source 0.9.2, as used in insurance-agency-ai-search):
// wizard card 専門サービス (ProfessionalService); the "業種（schema.org型）" field takes
// any schema.org type name and publishes it (so FinancialService is typed there);
// Services up to 20 (Service + Offer, also in llms.txt); webmcp_canary_business_node
// filter (existing values from Yoast etc. take priority); webmcp_canary_llms_txt_lines
// filter. Free monthly check: three questions to Perplexity built from type and
// area, never the name. Pro measurement (beta) on Perplexity. 0.9.1+ coexists with
// SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY
// / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-18):
// - J-FLEC 認定アドバイザー flyer (advisorFlyer_202605.pdf, 発行 2026年5月): 認定要件 =
//   金融機関等（金融商品の組成・販売等を行う事業者、投資助言・代理業のうち代理業、貸金業者、
//   宅地建物取引業者とそのグループ会社。自ら営む場合を含む）に属さない; 助言の信頼性・公正性に
//   影響しうる報酬を受け取らない（金銭以外も）; 資格（CFP®, AFP, FP技能検定2級以上, 外務員1種,
//   士業, 消費生活相談員 等）＋一定の業務経験; 法令違反の処分なし（5年）; 反社でない.
//   Steps: 書類・面接審査→研修→プロフィール提出→ホームページ掲載.
// - J-FLEC FAQ (FAQ.pdf, 2025年6月13日時点): individuals only; employed by 金融機関等 =
//   not eligible; 投資助言・代理業者 only if 投資顧問契約に基づく助言のみ; rewards =
//   紹介料・リベート (seminar/column fees excluded, but fees from 金融機関 must be
//   notified in advance); renewal yearly with 倫理・コンプライアンス研修 and 基礎知識研修
//   and 実施報告書; may put the 称号 on business cards; profile on J-FLEC search shows
//   name, age group, prefecture, may include 相談料の目安.
// - 金融庁 20241023: list published 2024-10-23; 637 certified as of 2024-10-21; search
//   by 都道府県・保有資格・得意分野; profile shows 相談料の目安.
// - 国税庁 税理士制度Q&A 6: 法52 non-税理士 may not do 税理士業務; 業とする does not
//   require 有償 (基通2-1); 相談に応ずる = 具体的な質問に対して答弁し、指示し又は意見を
//   表明する (基通2-6); 法54の2 stop order. 通達 02.htm (令和7年6月1日現在).
//   Leaflet 「その税務相談、違法です」: 2年以内の拘禁刑又は100万円以下の罰金; 税理士情報検索サイト.
// - 関東財務局 投資助言・代理業 page: prior registration required; 投資助言業 = 投資顧問契約
//   に基づき分析に基づく投資判断に関し助言.
// - 金融庁 無登録業者 list (令和8年11月26日更新): cases of unregistered 投資助言 incl. via
//   SNS, and misuse of other firms' 登録番号.
// - Wealthtender (2026-10-21, upd 12-10): its 2025 study of 500 households: 25% of
//   $100K+ households plan to use AI to start an advisor search; 96% research online
//   after a referral; 83% want reviews; 97% contact 2+. 2026 Kitces Marketing Report
//   (506 advisors): 10% pursue AEO.
// - Wealth Management (2026-10-28): Gregory PR study, 8,389 answers to 248 questions
//   (ChatGPT, Gemini, AI Overviews): 84 of CNBC's top 100 RIAs never named; sources
//   cited: firm websites 89.5%, directories 24.5%, business/financial media 24%.
// - schema-dts 2.1.0: FinancialService ⊂ LocalBusiness, has
//   feesAndCommissionsSpecification; Person/Organization hasCredential, knowsAbout;
//   Credential has credentialCategory, recognizedBy.
// Top articles read 2026-12-18: uravation FP相談 (2026-10-15), Sungrove FP集客
// (upd 2026-05-21), キャククル FP集客 (upd 2026-11-20), 吉和の森 FPのHP集客 (upd
// 2026-06-28); Kitces (guest post, date not shown), Wealthtender, InvestmentNews
// (2025-08-25), Wealth Management, ThinkAdvisor (upd 2026-10-20), Financial Advisor
// magazine (2026-09-10), Professional Adviser (2025-07-17, upd 2026-01-16).
// Not stated (not verified): 弁護士法 article wording, insurance registration
// article numbers, number of FPs in Japan, typical fee levels, how many Japanese
// households use AI to find an FP, the US SEC Marketing Rule details.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  jflecFlyer: "https://j-flec.go.jp/wpimages/uploads/advisorFlyer_202605.pdf",
  jflecFaq: "https://www.j-flec.go.jp/wpimages/uploads/FAQ.pdf",
  fsaJflec: "https://www.fsa.go.jp/news/r6/sonota/20241023/20241023.html",
  ntaQa: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/qa/06.htm",
  ntaTsutatsu: "https://www.nta.go.jp/law/tsutatsu/kihon/zeirishi/02.htm",
  ntaLeaflet: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/pdf/0025012-041.pdf",
  kantoAdvice: "https://lfb.mof.go.jp/kantou/kinyuu/toushijogen/annai.htm",
  fsaUnregistered: "https://www.fsa.go.jp/ordinary/chuui/mutouroku/04.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  financialService: "https://schema.org/FinancialService",
  uravation: "https://uravation.com/llmo/fp-jimusho-dokuritsu-llmo-taisaku/",
  sungrove: "https://www.sungrove.co.jp/fp-marketing/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/finance/financial-planner/",
  yoshikazu: "https://yoshikazunomori.com/blog/digitalmarketing/fp-website-visitor-acquisition/",
  kitces: "https://www.kitces.com/blog/artificial-intelligence-ai-search-engine-optimization-seo-financial-advisor-marketing-content-strategy/",
  wealthtender: "https://wealthtender.com/advisors/marketing/how-financial-advisors-appear-in-chatgpt-ai-search/",
  investmentNews: "https://www.investmentnews.com/practice-management/from-seo-to-geo-how-advisors-can-be-discoverable-in-the-age-of-ai/261837",
  wealthManagement: "https://www.wealthmanagement.com/artificial-intelligence/report-finds-ria-industry-rankings-scale-dont-guarantee-ai-search-visibility",
  thinkAdvisor: "https://thinkadvisor.com/tax-facts/2026/02/02/4-ways-advisors-can-boost-their-presence-in-ai-search-results/",
  faMag: "https://www.fa-mag.com/news/who-s-showing-up-in-ai-88279.html?section=3",
  profAdviser: "https://www.professionaladviser.com/news-analysis/4516206/chatgpt-changing-clients-advisers",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": "https://example.jp/#organization",
      "name": "例FP事務所（例）",
      "description": "◯◯市のファイナンシャルプランナー事務所です。相談料だけをいただく有料相談の事務所で、保険や投資信託などの金融商品の販売・紹介はしていません。住宅購入・教育費・老後の資金計画の相談を、事務所かオンラインで受けています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Tu-Sa 10:00-18:00",
      "areaServed": "◯◯県",
      "feesAndCommissionsSpecification": "https://example.jp/fees/",
      "knowsAbout": ["家計の見直し", "住宅ローン", "教育資金", "老後の資金計画"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "employee": {
        "@type": "Person",
        "name": "例 花子",
        "jobTitle": "ファイナンシャルプランナー",
        "hasCredential": [
          { "@type": "EducationalOccupationalCredential", "name": "CFP®", "credentialCategory": "民間資格（日本FP協会の認定）" },
          { "@type": "EducationalOccupationalCredential", "name": "1級ファイナンシャル・プランニング技能士", "credentialCategory": "技能検定" }
        ]
      }
    },
    {
      "@type": "Service",
      "name": "個別相談（60分）",
      "serviceType": "家計・ライフプランの相談",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "5500",
        "priceCurrency": "JPY",
        "description": "60分の相談料（税込）。延長は30分ごとに2,750円。相談のあとに商品の勧誘はしません。"
      }
    },
    {
      "@type": "Service",
      "name": "ライフプラン表の作成",
      "serviceType": "ライフプランの作成",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "33000",
        "priceCurrency": "JPY",
        "description": "面談2回とキャッシュフロー表の作成を含みます（税込）。個別の税額の計算や申告書の作成は含まず、必要な場合は税理士をご紹介します。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": "https://example.com/#organization",
      "name": "Example Financial Planning",
      "description": "Fee-only financial planning office in Example City. We are paid by our clients only and do not sell or refer insurance, funds or other financial products. Planning for home buying, education costs and retirement, at the office or online.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Tu-Sa 10:00-18:00",
      "areaServed": "Example State",
      "feesAndCommissionsSpecification": "https://example.com/fees/",
      "knowsAbout": ["Household budgeting", "Mortgages", "Education costs", "Retirement planning"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      },
      "employee": {
        "@type": "Person",
        "name": "Alex Example",
        "jobTitle": "Financial planner",
        "hasCredential": [
          { "@type": "EducationalOccupationalCredential", "name": "CFP®", "credentialCategory": "Professional certification" }
        ]
      }
    },
    {
      "@type": "Service",
      "name": "One-to-one consultation (60 minutes)",
      "serviceType": "Financial planning consultation",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "150",
        "priceCurrency": "USD",
        "description": "Fee for 60 minutes. Extensions are $75 per 30 minutes. No product sales pitch after the meeting."
      }
    },
    {
      "@type": "Service",
      "name": "Written financial plan",
      "serviceType": "Financial plan",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "900",
        "priceCurrency": "USD",
        "description": "Two meetings and a cash-flow plan. Does not include calculating your tax or preparing returns; we refer you to a tax professional when needed."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 1) 事業者のノードに、料金の説明ページと得意な相談の分野を足します（値は本文と同じに）。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['feesAndCommissionsSpecification'] = 'https://example.jp/fees/';
    $node['knowsAbout'] = array('家計の見直し', '住宅ローン', '教育資金', '老後の資金計画');
    return $node;
}, 10, 2);

// 2) 相談料・お金の出どころ・相談の範囲・担当者のページを llms.txt にまとめます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 相談料と事務所の立場';
    $lines[] = '';
    $lines[] = '- [相談料と、事務所の収入の出どころ（商品の販売をしない理由）](https://example.jp/fees/)';
    $lines[] = '- [相談できること・税理士や弁護士におつなぎすること](https://example.jp/scope/)';
    $lines[] = '- [担当するFPの資格と経歴](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// 1) Add the fee page and your planning topics to the business node (same values as the page).
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['feesAndCommissionsSpecification'] = 'https://example.com/fees/';
    $node['knowsAbout'] = array('Household budgeting', 'Mortgages', 'Education costs', 'Retirement planning');
    return $node;
}, 10, 2);

// 2) Group the fee, scope and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Fees and how we are paid';
    $lines[] = '';
    $lines[] = '- [Fees, and where our income comes from (why we sell no products)](https://example.com/fees/)';
    $lines[] = '- [What we advise on, and when we refer you to a tax or legal professional](https://example.com/scope/)';
    $lines[] = '- [Our planners: credentials and experience](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "financial-planner-office-ai-search",
  targetQueries: [
    "FP事務所 AI検索対策",
    "ファイナンシャルプランナー LLMO",
    "独立系FP ChatGPT 集客",
    "financial planner AI search visibility",
    "how financial advisors appear in ChatGPT",
    "FinancialService schema financial planner",
  ],
  related: ["insurance-agency-ai-search", "tax-accountant-office-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "FP事務所のAI検索対策：相談料・販売の有無・資格をAIに | Nurevo",
      description: "独立系FP・FP事務所のAI検索対策。相談料と収入の出どころ（商品を売るか）、中立性の示し方（J-FLEC認定アドバイザーの要件）、税理士法・投資助言の線引き、資格の書き方を、構造化データとWordPressの手順つきで。",
      h1: "FP事務所のAI検索対策：相談料・商品を売るかどうか・資格をAIに正しく読ませる手順",
      lead: "ファイナンシャルプランナー（FP）事務所のAI検索対策（AEO）でいちばん大事なのは、「相談料はいくらか」「事務所の収入はどこから来るのか（相談料か、保険や投資信託の販売手数料か）」「何を相談できて、何は税理士などにつなぐのか」「担当者はどの資格を持っているか」を、事務所のページに事実で書くことです。AIに「◯◯市で中立的なFPに相談したい」「FPの無料相談はなぜ無料？」と聞く人は、この4つで事務所を比べます。「中立」「独立系」と形容詞で書くより、お金の出どころと受けない報酬を開示し、同じ事実を構造化データとllms.txtにも出すと、AIが事務所の立場を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月18日（JST）。J-FLEC（金融経済教育推進機構）・金融庁・国税庁・関東財務局の資料と、本文で取り上げた上位記事は、リンク先で2026年12月18日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。業務の範囲や広告の書き方は、所属する団体の規程や専門家にご確認ください。",
      ],
      sections: [
        {
          heading: "FPを探す人がAIに聞くこと：相談の前に確かめる6つの事実",
          paragraphs: [
            "FPへの相談は、相談料を払う有料相談か、保険や金融商品の販売で収入を得る無料相談かで、相談の進み方が大きく変わります。そのため、AIへの質問は「おすすめのFPは？」から、すぐに「相談料はいくら？」「商品を勧められない？」に移ります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["相談料", "「FPの個別相談の料金は1時間いくら？」", "相談料（時間・税込）、延長料金、プラン作成の料金、初回の扱い"],
              ["お金の出どころ", "「FPの無料相談はなぜ無料？勧誘される？」", "相談料のみか、販売手数料・紹介料を受け取るか、扱う商品と会社"],
              ["中立性", "「保険を売らない独立系のFPは？」", "販売・紹介をしない事実、受け取らない報酬、J-FLEC認定アドバイザーかどうか"],
              ["相談の範囲", "「相続税の計算までFPに頼める？」", "FPとして受けること、税理士・弁護士などにつなぐこと、登録が要る業務"],
              ["担当者", "「CFP®を持っているFPに相談したい」", "担当者の氏名、資格の正式な名前と認定する団体、経験、得意な分野"],
              ["地域と方法", "「オンラインで相談できるFPは？土日は？」", "対応エリア、オンライン・訪問の可否、相談日、予約の方法"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月18日に、「FP事務所 AI検索対策」「ファイナンシャルプランナー 集客」「financial advisor AI search」などで上位の記事を、日本語4本・英語7本読みました。日本語でいちばん近い[uravationのFP相談の記事](${SRC.uravation})（2026年10月15日）は、独立系・有料・無料・資格を混同しない、中立性を「開示項目で示す」という考え方がよくまとまっています。一方で、投資助言や保険募集との線引きは名前を挙げて専門家に任せており、WordPressでの手順や構造化データのコードはありません。[サングローブ](${SRC.sungrove})（2026年5月21日更新）、[キャククル](${SRC.kyakukuru})（2026年11月20日更新）、[吉和の森](${SRC.yoshikazu})（2026年6月28日更新）は集客全般の記事で、AI検索や、相談料・お金の出どころの書き方、法令の線引きには触れていません。`,
            `英語では、[Wealthtender](${SRC.wealthtender})（2026年12月10日更新）が、AIが助言者を選ぶときの手がかりと「推薦されない7つの理由」を具体的に書いていますが、構造化データは型の名前だけで実装の手順はありません。[Wealth Management](${SRC.wealthManagement})（2026年10月28日）はPR会社の調査の紹介、[Kitces](${SRC.kitces})（寄稿）・[InvestmentNews](${SRC.investmentNews})（2025年8月25日）・[ThinkAdvisor](${SRC.thinkAdvisor})（2026年10月20日更新）・[Financial Advisor誌](${SRC.faMag})（2026年9月10日）・[Professional Adviser](${SRC.profAdviser})（2025年7月17日）は、どれも米国・英国の規制を前提にした一般論で、日本の税理士法や投資助言の登録には触れていません。この記事では、お金の出どころの書き方、J-FLEC認定アドバイザーの要件に沿った中立性の示し方、税理士法・投資助言の線引きの表、資格の書き方、構造化データのJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "AIで助言者を探す人と、AIが参照するもの（海外の調査）",
          paragraphs: [
            `日本でAIを使ってFPを探す人の数を示す公的な統計は、確かめられませんでした。参考として米国の調査を挙げます。Wealthtenderが500世帯に聞いた2025年の調査では、世帯収入10万ドル以上の世帯の25％が、助言者探しをAIで始めるつもりだと答え、紹介を受けた人の96％がネットで下調べをし、97％が2人以上の助言者に連絡していました（[Wealthtender](${SRC.wealthtender})）。同じ記事は、2026年のKitcesの調査（助言者506人）で、AI検索への対策（AEO）に取り組んでいる助言者は10％だったと紹介しています。`,
            `PR会社のGregoryが、ChatGPT・Gemini・GoogleのAIによる概要の8,389件の回答を調べた調査では、米CNBCの上位100社のうち84社が一度も名前を挙げられず、回答が出典にしたものは、会社自身のサイトが89.5％、紹介サイトなどのディレクトリが24.5％でした（[Wealth Management](${SRC.wealthManagement})、2026年10月28日）。規模やランキングよりも、自分のサイトに何が書いてあるかが効いている、ということです。ただし、どちらも米国の調査で、質問の作り方も公開されていないため、日本のFP事務所にそのまま当てはまるとは限りません。`,
          ],
        },
        {
          heading: "相談料：金額と「お金の出どころ」を一緒に書く",
          paragraphs: [
            "FPの事務所は、収入の得方で大きく3つに分かれます。どれが良い悪いではありませんが、相談する人にとっては、勧められる商品に販売の利害があるかどうかが大事な事実です。AIに「なぜ無料なの？」と聞かれて答えられるように、自分の事務所がどれかをはっきり書きます。",
          ],
          table: {
            head: ["収入の得方", "ページに書くこと", "書き方の例"],
            rows: [
              ["相談料のみ（有料相談）", "相談料、プラン作成料、顧問の料金と、販売・紹介をしないこと", "「60分5,500円（税込）。保険・投資信託などの販売や紹介はしておらず、手数料・紹介料は受け取りません」"],
              ["販売・紹介で収入を得る（無料相談）", "無料である理由、扱う商品と会社、受け取る報酬の種類、勧誘の方針", "「相談は無料です。保険の契約が成立した場合、当社は保険会社から手数料を受け取ります。取扱保険会社は◯社（一覧）」"],
              ["併用", "有料の業務と販売の業務の分け方、どちらを選べるか", "「有料相談（60分5,500円）では商品の提案をしません。保険の加入を希望される場合は別の面談で、手数料を受け取る旨を説明します」"],
            ],
            caption: "金額は書き方の例です。相場を示すものではありません。実際の条件を書いてください。",
          },
          after: [
            `相談料は税込で書き、延長料金、オンラインと対面で違うか、キャンセルの扱いも書きます。保険の販売をする場合は保険代理店としての立場（1社専属か乗合か、取扱保険会社）を書く必要があり、その書き方は[保険代理店のAI検索対策](/guide/insurance-agency-ai-search/)にまとめています。料金ページ全体の作り方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)をご覧ください。`,
          ],
        },
        {
          heading: "「中立」は形容詞でなく、受けない報酬で示す：J-FLEC認定アドバイザーの要件",
          paragraphs: [
            `「中立」「独立系」が何を意味するかを考えるとき、公的な目安になるのが、J-FLEC（金融経済教育推進機構）の「J-FLEC認定アドバイザー」の要件です。2026年5月発行のチラシは、要件として、金融機関等（金融商品の組成・販売などを行う事業者や、そのグループ会社。自分で営む場合を含む）に属さないこと、助言の信頼性・公正性に影響しうる報酬（金銭以外を含む）を受け取らないこと、CFP®・AFP・FP技能検定2級以上などの資格と一定の業務経験があること、などを挙げています（[J-FLEC認定アドバイザーのチラシ](${SRC.jflecFlyer})）。`,
            `J-FLECのFAQ（2025年6月13日時点）によると、認定は個人が対象で、金融機関等に雇われている人は業務の内容にかかわらず要件を満たしません。更新は毎年で、倫理・コンプライアンス研修と基礎知識研修の受講、実施報告書の提出が必要です。認定を受けた人は「J-FLEC認定アドバイザー」の称号を自分の名刺などに使えます（[J-FLECのFAQ](${SRC.jflecFaq})）。金融庁の発表では、2024年10月23日に認定アドバイザーの一覧と検索の仕組みが公開され、10月21日時点の認定者は637名でした。検索では都道府県・保有資格・得意分野で探せ、プロフィールには相談料の目安が載ります（[金融庁](${SRC.fsaJflec})）。`,
          ],
          list: [
            "認定を受けている場合：氏名とあわせて「J-FLEC認定アドバイザー」と書き、J-FLECの検索ページにある自分のプロフィールへリンクします。事務所のページとJ-FLECのプロフィールの相談料の目安・得意分野をそろえます。更新を続けているかを、年に1回確かめます。",
            "認定を受けていない場合：認定を受けているように見える書き方をしません。代わりに、要件と同じ観点（どの金融機関にも属さない、販売手数料・紹介料を受け取らない、など）のうち、事実として言えることを書きます。",
            "販売・紹介で収入を得ている場合：「中立」とは書かず、扱う商品と受け取る報酬を開示します。開示されていることが、相談する人にもAIにもいちばんの判断材料になります。",
          ],
        },
        {
          heading: "相談の範囲：FPとして受けることと、ほかの専門家につなぐことを分ける",
          paragraphs: [
            `FPの相談は、税金・投資・保険・相続にまたがるため、ほかの法律で資格や登録が要る業務との境目を書いておくことが、AIの誤った答えを防ぐことにもなります。税金について、税理士法は、税理士または税理士法人でない者が税理士業務（税務代理・税務書類の作成・税務相談）を行うことを禁じています（第52条）。国税庁は、「業とする」には必ずしも有償であることを要しないとし（基本通達2-1）、税務相談の「相談に応ずる」を、租税の課税標準等の計算に関する事項について「具体的な質問に対して答弁し、指示し又は意見を表明すること」と説明しています（基本通達2-6、[国税庁 税理士制度のQ&A](${SRC.ntaQa})、[基本通達](${SRC.ntaTsutatsu})）。国税庁のチラシ「その税務相談、違法です」は、にせ税理士行為に2年以内の拘禁刑または100万円以下の罰金が科される場合があるとしています（[国税庁](${SRC.ntaLeaflet})）。`,
            `投資について、関東財務局は、投資顧問契約に基づいて有価証券の価値や分析に基づく投資判断について助言する投資助言業を始めるには、事前に法律に基づく登録が必要だとしています（[関東財務局](${SRC.kantoAdvice})）。金融庁は、無登録で投資助言を行っていた業者や、他社の登録番号をかたった業者を公表しています（[金融庁 無登録業者の一覧](${SRC.fsaUnregistered})、2026年11月26日更新）。`,
          ],
          table: {
            head: ["相談のテーマ", "ページに書けること（例）", "つなぐ先・必要な登録をはっきり書くこと"],
            rows: [
              ["税金", "制度の一般的な説明、ライフプランへの影響の考え方", "個別の税額の計算・申告書の作成・具体的な税務相談は税理士へ（提携先があれば書く）"],
              ["投資・資産運用", "NISA・iDeCoなど制度の説明、家計に合う積立額の考え方", "個別の銘柄・売買の助言を有償で受けるなら投資助言・代理業の登録番号を書く。登録がなければ受けないと書く"],
              ["保険", "必要な保障の考え方、いま入っている保険の内容の整理", "保険の販売をするなら保険代理店としての立場と取扱保険会社を書く"],
              ["相続・離婚など", "お金の流れの整理、準備しておくこと", "法律の判断や交渉は弁護士へ、登記は司法書士へ"],
              ["住宅ローン", "返済計画、借入額の考え方", "ローンの媒介・紹介をするなら、その立場と報酬を書く"],
            ],
            caption: "線引きの書き方の例です。個々の業務が法令に触れないかは、専門家や所属団体にご確認ください。",
          },
          after: [
            "この線引きを書いておくと、AIが「このFPに相続税の申告まで頼める」のような誤った答えを作りにくくなり、相談する人にも事務所の役割が伝わります。税理士事務所側の書き方は[税理士事務所のAI検索対策](/guide/tax-accountant-office-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "担当者：資格の正式な名前と、照合できる先を書く",
          paragraphs: [
            "FPの資格は名前が似ていて、AIが取り違えやすい分野です。プロフィールには、資格の正式な名前と、それを認定する団体・試験の種類を書きます。たとえば、CFP®とAFPは日本FP協会が認定する資格、「1級ファイナンシャル・プランニング技能士」は技能検定の合格で名乗れる資格です。「FP1級」「上級FP」のような略し方だけで書くと、AIが別の資格と混同することがあります。",
          ],
          list: [
            "氏名（ふりがな）と、事務所での役割（代表、相談担当など）。",
            "資格の正式な名前・認定する団体・取得した年。複数あれば全部。",
            "ほかの登録：J-FLEC認定アドバイザー、投資助言・代理業の登録、保険募集人の登録、宅地建物取引士など、あるものだけを正確に。登録番号があるものは番号も。",
            "経験：FPとしての年数、前職（金融機関の出身なら、いまは属していないこと）。",
            "得意な相談：住宅購入・教育費・老後・個人事業主など。相談件数を書くなら数え方と時点つきで。",
          ],
          after: [
            "一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "構造化データ：FinancialService と、担当者の資格を hasCredential で",
          paragraphs: [
            `schema.orgの [FinancialService](${SRC.financialService}) は金融サービスの事業の型で、LocalBusiness の一種です。手数料などの条件を説明する feesAndCommissionsSpecification というプロパティがあり、料金とお金の出どころを書いたページのURLを入れられます。担当者は Person で出し、資格は hasCredential（EducationalOccupationalCredential）で出せます（schema-dts 2.1.0で確認、2026年12月18日）。相談の種類は Service と Offer で出します。`,
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。本文にない資格や「中立」などの表現を、構造化データだけに書かないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressのFP事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」を選びます。業種は ProfessionalService になるので、設定画面の「業種（schema.org型）」の欄を FinancialService に書き換えます。入れた型の名前のまま出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明の最初の一文に、有料相談の事務所か、販売・紹介で収入を得るかを書きます。",
            "個別相談・ライフプランの作成・顧問など、相談の種類を「サービス」に登録します（最大20件）。名前・価格・URL・説明を入れ、説明に時間・延長料金・含まれないこと（税額の計算など）を書きます。サービスはllms.txtにも載ります。",
            "料金のページのURL（feesAndCommissionsSpecification）と得意な相談の分野（knowsAbout）の入力欄はないので、下の webmcp_canary_business_node フィルターで足します。値は本文と同じにします。Yoast SEOなどが有効な場合は、そのプラグインがすでに出している値が優先されます。",
            "「相談料はいくらですか」「商品を勧められますか」「相続税の申告まで頼めますか」「オンラインで相談できますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金のページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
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
            "相談料（時間・税込）、延長料金、プラン作成や顧問の料金、キャンセルの扱いが書かれている。",
            "事務所の収入の出どころ（相談料のみ／販売・紹介の手数料／併用）が、料金と同じページに書かれている。",
            "販売・紹介をする場合は、扱う商品・会社と受け取る報酬の種類が開示されている。",
            "「中立」「独立系」と書く場合は、その根拠（属さない・受け取らない事実）が書かれている。J-FLEC認定アドバイザーなら、J-FLECのプロフィールへのリンクがあり、内容がそろっている。",
            "税金・投資・保険・法律の相談について、FPとして受けることと、つなぐ先・必要な登録が分けて書かれている。",
            "担当者の資格が正式な名前と認定する団体で書かれ、登録番号があるものは番号がある。",
            "相談件数などを書く場合は、数え方と時点があり、相談者が特定されない。",
            "対応エリア・オンラインの可否・相談日・予約の方法が書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（FinancialService＋Person＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "所属する団体（日本FP協会など）の規程で、広告や資格の表示の仕方を確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、相談する人が聞きそうな質問をAIに投げます。「◯◯市 FP 有料相談」「保険を売らない FP オンライン」「住宅購入 相談 FP ◯◯市」のような、地域や条件を組み合わせた質問で事務所の名前が出るか、出たときに相談料・お金の出どころ・相談の範囲・資格を正しく答えているかを見ます。販売をしていないのに「保険の相談窓口」と紹介されたり、古い相談料を答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "FP事務所のAI検索対策は、何から始めればいいですか？", a: "まず、相談料と、事務所の収入の出どころ（相談料のみか、商品の販売・紹介の手数料か）を、同じページに書きます。次に、相談できることとほかの専門家につなぐこと、担当者の資格の正式な名前を書き、同じ事実を構造化データ（FinancialService＋Person＋Service）とllms.txtに出します。" },
        { q: "「中立なFP」と書いてもいいですか？", a: "言葉だけではAIにも相談者にも裏づけになりません。どの金融機関にも属さない、販売手数料や紹介料を受け取らない、といった事実を書くほうが伝わります。J-FLEC認定アドバイザーの要件（金融機関等に属さない、助言の公正性に影響しうる報酬を受け取らない、など）が、何を書けばよいかの目安になります。" },
        { q: "無料相談のFPは、ページに何を書けばいいですか？", a: "無料である理由（保険などの契約が成立すると会社から手数料を受け取る、など）、扱う商品と会社、勧誘の方針を書きます。開示されていれば、相談する人は納得して選べ、AIも事務所の立場を正しく答えやすくなります。" },
        { q: "FPは税金の相談に答えてもいいのですか？", a: "税理士法は、税理士でない者が税務相談を含む税理士業務を行うことを禁じており、国税庁は、業として行う場合は無償でも対象になりうるとしています。制度の一般的な説明と、具体的な税額の計算や申告の相談は分け、後者は税理士につなぐことをページに書きます。個々のケースは専門家にご確認ください。" },
        { q: "FP事務所の構造化データの型は何にすればいいですか？", a: "schema.orgの FinancialService（金融サービスの事業、LocalBusiness の一種）が合います。料金の説明ページを feesAndCommissionsSpecification に、担当者の資格を Person の hasCredential に、相談の種類を Service と Offer で出します。どれも本文と同じ事実にします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、相談料・お金の出どころ・相談の範囲・資格をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで相談の種類と料金、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。CFP®、AFP、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社・団体と提携していません。",
    },
    en: {
      title: "AI Search for Financial Planners: Fees, Independence | Nurevo",
      description: "AEO for financial planners: publish your fees, how you are paid, what independence means, where your advice stops and your credentials, so AI answers correctly.",
      h1: "AI search for financial planners: getting AI to read your fees, how you are paid and your credentials correctly",
      lead: "AI search optimization (AEO) for a financial planning office comes down to stating, as facts on your own pages: what a consultation costs, where your income comes from (client fees, or commissions on insurance and funds), what you advise on and what you refer to tax or legal professionals, and which credentials your planners hold. People who ask an AI \"Which independent financial planner near me doesn't sell products?\" or \"Why is this financial consultation free?\" compare offices on exactly these four points. Disclosing how you are paid and which payments you refuse works better than calling yourself \"independent\", and publishing the same facts in structured data and llms.txt makes it less likely that AI misdescribes you.",
      intro: [
        "Written December 18, 2026 (JST). Nurevo is based in Japan, so the examples use Japanese rules: the certified adviser scheme of J-FLEC (the Japan Financial Literacy and Education Corporation), the Certified Public Tax Accountant Act and investment adviser registration, checked on the official sites on December 18, 2026, along with the top-ranking articles cited here. The page structure applies to financial planners anywhere; check the rules of your own jurisdiction and professional body.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before booking a financial planner: six facts",
          paragraphs: [
            "A financial consultation works very differently depending on whether you pay a fee or the consultation is free because the planner earns commissions on products. So questions to AI move quickly from \"Who is a good financial planner?\" to \"What does it cost?\" and \"Will they try to sell me something?\". Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Fees", "\"How much does an hour with a financial planner cost?\"", "Consultation fee (per hour), extensions, fee for a written plan, first-meeting terms"],
              ["How you are paid", "\"Why is this consultation free? Will I be sold to?\"", "Client fees only, or commissions and referral fees; which products and providers"],
              ["Independence", "\"Which independent planners don't sell insurance?\"", "The fact that you sell and refer nothing, which payments you refuse, any formal certification"],
              ["Scope", "\"Can a financial planner work out my inheritance tax?\"", "What you advise on, what you refer to tax or legal professionals, work that needs registration"],
              ["Who advises", "\"I want a planner with the CFP® certification\"", "Planner names, the full name of each credential and who awards it, experience, specialties"],
              ["Area and method", "\"Is there a planner who meets online at weekends?\"", "Area served, online or home visits, consultation days, how to book"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 18, 2026 we read 4 Japanese and 7 English top-ranking articles for searches such as "FP office AI search", "financial planner marketing" and "financial advisor AI search". The closest Japanese article, [Uravation's guide to FP consultations](${SRC.uravation}) (October 15, 2026), makes the good point that independence should be shown through disclosures rather than adjectives, but it only names the boundaries with investment advice and insurance sales and leaves them to experts, and it has no WordPress steps or structured data code. [Sungrove](${SRC.sungrove}) (updated May 21, 2026), [Kyakukuru](${SRC.kyakukuru}) (updated November 20, 2026) and [Yoshikazu no Mori](${SRC.yoshikazu}) (updated June 28, 2026) cover marketing in general, without AI search, fee and payment disclosures or legal boundaries.`,
            `In English, [Wealthtender](${SRC.wealthtender}) (updated December 10, 2026) is specific about the signals AI uses to pick advisers and seven reasons a firm is not recommended, but structured data stops at type names. [Wealth Management](${SRC.wealthManagement}) (October 28, 2026) reports one PR firm's study, and [Kitces](${SRC.kitces}) (guest post), [InvestmentNews](${SRC.investmentNews}) (August 25, 2025), [ThinkAdvisor](${SRC.thinkAdvisor}) (updated October 20, 2026), [Financial Advisor magazine](${SRC.faMag}) (September 10, 2026) and [Professional Adviser](${SRC.profAdviser}) (July 17, 2025) give general advice framed by US or UK regulation. This guide adds wording for how you are paid, a way to show independence based on published certification requirements, a table of where your advice stops, how to write credentials, JSON-LD, WordPress steps and a way to check results.`,
          ],
        },
        {
          heading: "Who uses AI to find an adviser, and what AI cites (US studies)",
          paragraphs: [
            `We could not find official figures on how many people in Japan use AI to find a financial planner, so here are US studies for reference. Wealthtender's 2025 survey of 500 households found that 25% of households earning $100,000 or more plan to start their search for an adviser with AI, 96% of people who get a referral research online, and 97% contact two or more advisers ([Wealthtender](${SRC.wealthtender})). The same article cites the 2026 Kitces marketing study (506 advisers): 10% of advisers were working on AI search optimization.`,
            `A study by the PR firm Gregory of 8,389 answers from ChatGPT, Gemini and Google AI Overviews found that 84 of CNBC's top 100 advisory firms were never named, and that the sources the answers drew on were the firms' own websites in 89.5% of cases and directories in 24.5% ([Wealth Management](${SRC.wealthManagement}), October 28, 2026). What is on your own site appears to matter more than size or rankings. Both studies are American and neither publishes its question set, so they may not carry over to other markets.`,
          ],
        },
        {
          heading: "Fees: state the amount and where your income comes from, together",
          paragraphs: [
            "Financial planning offices earn their income in roughly three ways. None is right or wrong, but for the client, whether a recommendation carries a sales interest is an important fact. Say plainly which model you use, so AI can answer \"Why is it free?\".",
          ],
          table: {
            head: ["How you are paid", "What to write", "Example wording"],
            rows: [
              ["Client fees only", "Consultation, plan and retainer fees, and that you sell and refer nothing", "\"$150 for 60 minutes. We do not sell or refer insurance or funds and receive no commissions or referral fees.\""],
              ["Commissions (free consultation)", "Why it is free, products and providers, types of payment, your sales policy", "\"Consultations are free. If you take out a policy, we receive a commission from the insurer. We work with X insurers (list).\""],
              ["Both", "How fee work and sales are separated, and that the client can choose", "\"Paid consultations ($150 for 60 minutes) include no product proposals. If you want insurance, we meet separately and explain the commission we receive.\""],
            ],
            caption: "Amounts are example wording, not market rates. Write your real terms.",
          },
          after: [
            `Show fees as is normal locally (including tax where that is the norm), plus extensions, whether online and in-person differ, and cancellation terms. If you sell insurance, you also need to state your standing as an agency (tied or multi-insurer, and which insurers); see [AI search for insurance agencies](/guide/insurance-agency-ai-search/). For fee pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "Show independence through the payments you refuse: a published benchmark",
          paragraphs: [
            `A useful public benchmark for what \"independent\" means is Japan's J-FLEC certified adviser scheme. Its flyer (May 2026) lists among the requirements: not belonging to a financial institution or similar business (firms that create or sell financial products, and their group companies, including running such a business yourself); not receiving payments, cash or otherwise, that could affect the reliability or fairness of advice; and holding a relevant credential such as CFP® or AFP, with relevant experience ([J-FLEC flyer](${SRC.jflecFlyer}), in Japanese).`,
            `J-FLEC's FAQ (as of June 13, 2025) says certification is for individuals only, that anyone employed by a financial institution is not eligible whatever their role, and that renewal is yearly, with ethics and compliance training, a knowledge course and an annual activity report. Certified advisers may use the title on their own business cards ([J-FLEC FAQ](${SRC.jflecFaq}), in Japanese). Japan's Financial Services Agency announced that the list and search of certified advisers went live on October 23, 2024, with 637 advisers certified as of October 21; the search filters by prefecture, credential and specialty, and profiles show an indicative fee ([FSA](${SRC.fsaJflec}), in Japanese).`,
          ],
          list: [
            "If you hold such a certification: name it next to your name and link to your profile on the certifying body's site. Keep the fee and specialties on your site and on that profile the same, and check once a year that renewal is current.",
            "If you do not: do not write anything that looks like a certification. Instead, state the facts you can stand behind on the same points (you belong to no financial institution, you take no commissions or referral fees).",
            "If you earn commissions: do not call yourself neutral. Disclose the products and the payments. Disclosure is what clients and AI can actually use.",
          ],
        },
        {
          heading: "Scope: separate what you advise on from what you refer on",
          paragraphs: [
            `Financial planning touches tax, investments, insurance and estates, so stating where your advice stops also stops AI from giving wrong answers about you. On tax, Japan's Certified Public Tax Accountant Act forbids anyone other than a licensed tax accountant or tax accountant corporation from doing tax accountant work, which includes tax consultation (Article 52). The National Tax Agency says that doing this \"as a business\" does not require being paid (Basic Circular 2-1), and defines tax consultation as answering, instructing or giving opinions \"in response to specific questions\" about how the tax base and similar items are calculated (Basic Circular 2-6; [NTA Q&A](${SRC.ntaQa}) and [circular](${SRC.ntaTsutatsu}), in Japanese). Its leaflet warns that acting as an unlicensed tax accountant can be punished with up to two years' imprisonment or a fine of up to 1 million yen ([NTA leaflet](${SRC.ntaLeaflet}), in Japanese).`,
            `On investments, the Kanto Local Finance Bureau says that anyone starting an investment advisory business, giving advice on investment decisions under an advisory contract, must register in advance ([Kanto Local Finance Bureau](${SRC.kantoAdvice}), in Japanese). The FSA publishes the names of businesses found advising without registration, including some that misused another firm's registration number ([FSA list](${SRC.fsaUnregistered}), updated November 26, 2026, in Japanese).`,
          ],
          table: {
            head: ["Topic", "What you can describe (examples)", "Where you refer, or what registration to state"],
            rows: [
              ["Tax", "How the rules work in general, how tax affects a life plan", "Calculating someone's tax, preparing returns and specific tax advice go to a tax professional (name a partner if you have one)"],
              ["Investing", "How tax-advantaged accounts work, how much a household can set aside", "Advice on specific securities for a fee needs registration: show the number, or say you do not give it"],
              ["Insurance", "How to think about cover, reviewing existing policies", "If you sell insurance, state your standing as an agency and your insurers"],
              ["Estates, divorce", "Mapping the money, what to prepare", "Legal judgment and negotiation go to a lawyer"],
              ["Mortgages", "Repayment plans, how much to borrow", "If you broker or refer loans, state that and how you are paid"],
            ],
            caption: "Example wording for boundaries. Whether a particular service is lawful is for professionals or your professional body to confirm.",
          },
          after: [
            "With these boundaries on the page, AI is less likely to say \"this planner will file your inheritance tax return\", and clients understand your role. For the tax firm's side, see [AI search for tax accountants](/guide/tax-accountant-office-ai-search/).",
          ],
        },
        {
          heading: "Who advises: write credentials in full, with somewhere to check them",
          paragraphs: [
            "Financial planning credentials have similar names, and AI mixes them up easily. On each profile, write the full name of every credential and the body that awards it, or the kind of exam behind it. In Japan, for example, CFP® and AFP are awarded by the Japan Association for Financial Planners, while \"Certified Skilled Worker of Financial Planning, Grade 1\" comes from a national skills test. Abbreviations alone, such as \"FP Grade 1\" or \"senior FP\", can lead AI to confuse one credential with another.",
          ],
          list: [
            "Name, and role in the office (principal, consultant).",
            "Each credential's full name, the awarding body and the year obtained.",
            "Other registrations, only those you actually hold, such as a certified adviser title, investment adviser registration, insurance agent registration or real estate licence, with numbers where they exist.",
            "Experience: years as a planner and previous work (if you came from a financial institution, say that you no longer belong to it).",
            "Specialties: home buying, education costs, retirement, the self-employed. If you give a number of consultations, say how and when it was counted.",
          ],
          after: [
            "For building individual profile pages, see [AI search for person profile pages](/guide/person-profile-page-ai-search/).",
          ],
        },
        {
          heading: "Structured data: FinancialService, with credentials as hasCredential",
          paragraphs: [
            `schema.org's [FinancialService](${SRC.financialService}) is the type for financial services businesses and a kind of LocalBusiness. It has a feesAndCommissionsSpecification property for describing fees and commissions, which can point to the page that sets out your fees and how you are paid. Planners can be published as Person, with credentials as hasCredential (EducationalOccupationalCredential) (checked in schema-dts 2.1.0, December 18, 2026). Consultation types go in Service with Offer.`,
            `Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Do not put credentials or claims such as \"independent\" in structured data unless they are on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress financial planning site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService; change the \"Business type (schema.org type)\" field in the settings to FinancialService. It is published as entered.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. Make the first sentence of the description say whether you are fee-only or earn commissions.",
            "Add consultation types, such as a one-to-one session, a written plan or a retainer, as Services (up to 20), with name, price, URL and a description of length, extension fees and what is not included (such as calculating tax). Services also appear in llms.txt.",
            "There are no fields for the fee page URL (feesAndCommissionsSpecification) or your planning topics (knowsAbout), so add them with the webmcp_canary_business_node filter below, using the same values as the page. If Yoast SEO or a similar plugin already outputs a value, that value takes priority.",
            "Add answers to questions such as \"How much is a consultation?\", \"Will you sell me products?\", \"Can you file my inheritance tax?\" and \"Can we meet online?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fee page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "Open /llms.txt to check it, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Consultation fees (per hour), extensions, plan and retainer fees and cancellation terms are stated.",
            "Where your income comes from (client fees only, commissions, or both) is on the same page as the fees.",
            "If you earn commissions, the products, providers and types of payment are disclosed.",
            "If you say \"independent\", the facts behind it (what you do not belong to, what you do not accept) are on the page. If you hold a certification, you link to its public profile and the details match.",
            "For tax, investments, insurance and legal questions, what you advise on is separated from where you refer and what registration applies.",
            "Each planner's credentials are written in full with the awarding body, and registration numbers are shown where they exist.",
            "Any counts say how and when they were counted, and no client can be identified.",
            "Area, online meetings, consultation days and how to book are stated.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (FinancialService + Person + Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You have checked how you advertise and display credentials against your professional body's rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions clients would ask: \"fee-only financial planner Example City\", \"financial planner who doesn't sell insurance online\", \"home buying financial advice Example City\". Check whether your office appears and, if it does, whether the fees, how you are paid, your scope and credentials are right. If AI calls you an insurance shop when you sell nothing, or quotes an old fee, find which page caused it and fix that.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a financial planning office start with AI search?", a: "Put your consultation fees and where your income comes from (client fees only, or commissions on products) on the same page. Then state what you advise on and what you refer on, and each planner's credentials in full, and publish the same facts in structured data (FinancialService + Person + Service) and llms.txt." },
        { q: "Can we call ourselves an independent or neutral planner?", a: "The word alone proves nothing to AI or clients. State the facts behind it: you belong to no financial institution, you take no commissions or referral fees. Published certification requirements, such as those of Japan's J-FLEC certified adviser scheme, are a good guide to what to disclose." },
        { q: "What should a planner offering free consultations write?", a: "Why it is free (for example, you receive a commission from the insurer when a policy is taken out), which products and providers you work with, and your sales policy. With that disclosed, clients can choose with open eyes and AI can describe your standing correctly." },
        { q: "Can a financial planner answer tax questions?", a: "It depends on your jurisdiction. In Japan, the Certified Public Tax Accountant Act forbids anyone other than a licensed tax accountant from tax consultation, and the National Tax Agency says this can apply even when no fee is charged. Keep general explanations separate from calculating a client's tax, and say on your page that you refer the latter to a tax professional." },
        { q: "Which schema.org type should a financial planner use?", a: "FinancialService, a kind of LocalBusiness, fits. Point feesAndCommissionsSpecification to your fee page, publish planners as Person with hasCredential, and consultation types as Service with Offer, all matching the page." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our office?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees, how you are paid, your scope and credentials in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your consultation types, fees and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. CFP®, AFP, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with these companies or organizations.",
    },
  },
};
