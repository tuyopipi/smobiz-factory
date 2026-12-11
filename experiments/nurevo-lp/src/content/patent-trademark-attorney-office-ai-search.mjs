// Content page (industry): AI search (AEO) for 特許事務所・弁理士 (patent and
// trademark attorney) offices. Angle: the facts a small company or founder
// settles before asking an office to file a trademark or patent - the total cost
// split into the office's fee and the JPO's official fees (with worked totals per
// class / per claim), the SME reductions of examination and patent fees, what a
// 弁理士 does (第4条) and why an unlicensed filer is a risk (第75条, JPO's
// 非弁行為 page), the technical fields x procedures the office really handles, and
// registration that can be checked (弁理士ナビ). Separate from
// judicial-scrivener-office-ai-search (登記), administrative-scrivener-office-ai-search
// (許認可), tax-accountant-office-ai-search, pricing-page-ai-search,
// person-profile-page-ai-search and multilingual-site-ai-search (linked, not repeated).
//
// Written 2026-12-11 11時 (JST).
//
// Nurevo facts (plugin source, as used in the other professional-office articles):
// setup wizard "Professional services" (ja: 専門サービス) sets ProfessionalService;
// the "Business type (schema.org type)" setting is free text published as is.
// Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-11):
// - JPO 産業財産権関係料金一覧 (hyou.html; the copy read shows 更新日 2025-07-04):
//   特許出願料 14,000円; 出願審査請求料 (出願 2019-04-01以降) 138,000円＋請求項×4,000円;
//   特許料 第1〜3年 毎年 4,300円＋請求項×300円; 商標登録出願料 3,400円＋区分×8,600円;
//   商標登録料 区分×32,900円, 分納額 区分×17,200円; 意匠登録出願料 16,000円.
// - JPO 減免 (genmen20190401, 更新日 2025-05-09): requests for examination from
//   2019-04-01; 中小企業 1/2, 中小スタートアップ・小規模企業 1/3 of 審査請求料 and
//   特許料 (第1〜10年分); from 2024-04-01 a cap on the number of cases for SMEs'
//   examination fee reduction. The page says nothing about trademarks.
// - JPO 非弁行為の防止 (hiben_boushi, 更新日 2024-06-13): 第75条 forbids non-弁理士
//   doing JPO procedures for others for a fee as a business; JPO may ask the agent
//   to confirm; may order a change of agent under 特許法第13条第2項; advises
//   applicants to check the agent beforehand.
// - 弁理士法 on the hourei.net mirror (last amendment shown 令和元年法律第37号, so
//   the article cites only 第4条 and 第76条, whose substance is long-standing, and
//   names 第75条 through the JPO page): 第4条 業務 (代理 before the JPO, 鑑定,
//   税関・ADR, 相談, 契約の代理・媒介 etc.); 第76条 non-弁理士 may not use
//   「弁理士」「特許事務所」 or similar names.
// - JPO 2025 入門 text, chapter 7 (1_7.pdf): about 12,000 弁理士 registered as of
//   令和7年8月31日; 弁理士ナビ (https://www.benrishi-navi.com/) searches by
//   所在地・専門分野・技術分野, and since 2015-03 by SME support record and training.
// - US legal-marketing studies (cited as US, consumer practices): Above the Law
//   2026-08-11 citing InterCore (legal directory first-cited in 77.8% of 1,620
//   Perplexity Sonar answers); Firesign on JD Supra 2026-03-10 (one firm; ChatGPT
//   cited Wikipedia 35.6%, Perplexity Super Lawyers 50.7%, AIO Chambers 36.1%).
// - Google AI features page: content checked 2026-12-08 (no special schema;
//   structured data should match visible text).
// Top articles read 2026-12-11 (see PR): uravation 弁理士・特許事務所 (2026-08-29),
// uravation 弁護士 (07-31, upd 09-05), SHIFT AI 弁理士の事務 AI (undated) and 顧客管理
// (2025-09-09, upd 2026-10-27), JD Supra / 9Sail IP firms (2025-11-14), Clio GEO
// (upd 2026-03-13), FindLaw white paper (2026-03-02), Above the Law (2026-08-11),
// JD Supra / Firesign (2026-03-10). stellagent redirected to another host, Managing
// IP is paywalled, the ABA article returned an outage notice (not read).
// Not stated (not verified): office fee market rates, 弁理士会の広告の規程の条文,
// 付記弁理士 and litigation roles, PCT/Madrid fees, trademark fee reductions,
// how often 弁理士ナビ is updated, penalties under the current 弁理士法.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  fees: "https://www.jpo.go.jp/system/process/tesuryo/hyou.html",
  genmen: "https://www.jpo.go.jp/system/process/tesuryo/genmen/genmen20190401/",
  hiben: "https://www.jpo.go.jp/system/patent/shutugan/ryui/hiben_boushi.html",
  law: "https://hourei.net/law/412AC0000000049",
  jpoText: "https://www.jpo.go.jp/news/shinchaku/event/seminer/text/document/2025_nyumon/1_7.pdf",
  navi: "https://www.benrishi-navi.com/",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  legal: "https://schema.org/LegalService",
  uravation: "https://uravation.com/llmo/benrishi-tokkyo-jimusho-llmo-taisaku/",
  uravationLaw: "https://uravation.com/llmo/bengoshi-houritsu-llmo-taisaku/",
  shiftAi: "https://ai-keiei.shift-ai.co.jp/benrishi-customer-management-ai/",
  jdsupraIp: "https://www.jdsupra.com/legalnews/ai-search-optimization-for-ip-law-firms-5565752/",
  clio: "https://clio.com/blog/geo-for-law-firms",
  findlaw: "https://www.findlaw.com/lawyer-marketing/white-papers/website-visibility-in-google-ai-search-major-ai-tools-for-legal-services-queries/",
  atl: "https://abovethelaw.com/2026/08/law-firms-dont-have-one-ai-visibility-problem-they-have-three/",
  firesign: "https://www.jdsupra.com/legalnews/ai-and-law-firm-recommendations-what-1485329/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.jp/#organization",
      "name": "例特許事務所（例）",
      "description": "◯◯市の特許事務所です。所属弁理士2名（日本弁理士会）。商標登録出願と、ソフトウェア・機械分野の特許出願、意匠登録出願を受けています。面談は事務所かオンライン。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "JP",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "商標登録出願（1区分）",
      "serviceType": "商標登録出願",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "44000",
        "priceCurrency": "JPY",
        "description": "当事務所の手数料（税込、出願から登録まで、拒絶理由への応答は別）。特許庁に納める出願料12,000円（1区分）と登録料32,900円（1区分・10年分）は別にかかります。"
      }
    },
    {
      "@type": "Service",
      "name": "特許出願（ソフトウェア・機械、請求項10まで）",
      "serviceType": "特許出願",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "330000",
        "priceCurrency": "JPY",
        "description": "当事務所の手数料（税込、明細書の作成と出願まで）。特許庁に納める出願料14,000円、審査請求料（138,000円＋請求項×4,000円、中小企業は軽減あり）は別にかかります。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.com/#organization",
      "name": "Example Patent & Trademark Office",
      "description": "Patent and trademark office in Example City, Japan. Two registered patent attorneys (benrishi). Trademark applications, patent applications in software and mechanical engineering, and design applications. Meetings at the office or online, in Japanese and English.",
      "url": "https://example.com/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "JP",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example Prefecture",
        "addressLocality": "Example City",
        "streetAddress": "1-2-3 Example-cho"
      }
    },
    {
      "@type": "Service",
      "name": "Japanese trademark application (one class)",
      "serviceType": "Trademark application",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "44000",
        "priceCurrency": "JPY",
        "description": "Our fee, tax included, from filing to registration (responses to refusals are extra). JPO fees are paid separately: 12,000 yen to file and 32,900 yen to register for ten years, for one class."
      }
    },
    {
      "@type": "Service",
      "name": "Japanese patent application (software or mechanical, up to 10 claims)",
      "serviceType": "Patent application",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "330000",
        "priceCurrency": "JPY",
        "description": "Our fee, tax included, for drafting and filing. JPO fees are paid separately: 14,000 yen to file and 138,000 yen plus 4,000 yen per claim to request examination (reduced for qualifying small companies)."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 費用・分野・業務の範囲・所属弁理士のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 出願の費用と、受ける分野';
    $lines[] = '';
    $lines[] = '- [費用の内訳：事務所の手数料と特許庁の料金、区分・請求項ごとの総額の例](https://example.jp/fees/)';
    $lines[] = '- [中小企業の審査請求料・特許料の軽減と、当事務所での手続き](https://example.jp/reduction/)';
    $lines[] = '- [受ける技術分野と手続きの一覧（受けない分野と紹介先）](https://example.jp/fields/)';
    $lines[] = '- [所属する弁理士と登録番号・担当分野](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the cost, field, scope and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Filing costs and the fields we handle';
    $lines[] = '';
    $lines[] = '- [Cost breakdown: our fee and JPO fees, with totals per class and per claim](https://example.com/fees/)';
    $lines[] = '- [Reduced examination and patent fees for small companies](https://example.com/reduction/)';
    $lines[] = '- [Technical fields and procedures we handle, and where we refer](https://example.com/fields/)';
    $lines[] = '- [Our patent attorneys, registration numbers and fields](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "patent-trademark-attorney-office-ai-search",
  targetQueries: [
    "特許事務所 AI検索対策",
    "弁理士 LLMO",
    "商標登録 費用 弁理士 ChatGPT",
    "patent law firm AI search",
    "trademark attorney ChatGPT visibility",
    "IP law firm generative engine optimization",
  ],
  related: ["judicial-scrivener-office-ai-search", "administrative-scrivener-office-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "multilingual-site-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "特許事務所・弁理士のAI検索対策：費用の内訳と分野をAIに | Nurevo",
      description: "特許事務所・弁理士のAI検索対策。事務所の手数料と特許庁の料金を分けた総額、中小企業の軽減、受ける技術分野と手続き、登録している弁理士を、AIが正しく答えられる形で書く方法と、構造化データ・WordPressの手順。",
      h1: "特許事務所・弁理士のAI検索対策：出願費用の内訳・技術分野・業務の範囲をAIに正しく読ませる手順",
      lead: "特許事務所のAI検索対策（AEO）でいちばん大事なのは、「全部でいくらかかって、そのうち事務所の手数料と特許庁に納める料金はそれぞれいくらか、どの技術分野のどの手続きを受けるのか、誰が担当するのか」を、条件つきで事務所のページに書くことです。AIに「商標登録を弁理士に頼むと全部でいくら？」「ソフトウェアの特許に強い弁理士は？」と聞く人は、事務所の紹介文よりも、総額の内訳と分野の事実を知りたがっています。特許庁の公式の料金と合わせてこれを書き、同じ事実を構造化データとllms.txtにも出すと、AIが事務所の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月11日（JST）。特許庁の料金一覧・減免制度・非弁行為の注意のページ、特許庁のセミナーのテキスト、弁理士法、本文で取り上げた上位記事は、リンク先で2026年12月11日に確認しました（GoogleのAI機能のページは2026年12月8日に確認した内容です）。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。広告の書き方は、日本弁理士会の会則・規程で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "弁理士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "特許事務所に初めて相談する人の多くは、商品名やサービス名を決めた中小企業・個人事業主や、試作品ができた開発者です。AIへの質問は「おすすめの特許事務所は？」より先に、「自分で出せるのか」「全部でいくらか」「自分の分野を見てもらえるか」から始まり、そのあとに事務所の名前を聞く流れになります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["費用の総額", "「商標登録を弁理士に頼むと、1区分で全部でいくら？」", "事務所の手数料と特許庁の料金の内訳、区分の数・請求項の数ごとの総額の例"],
              ["自分でできるか", "「商標は自分で出願できる？弁理士に頼む違いは？」", "事務所が代わりにする作業（調査・区分と指定商品の検討・拒絶理由への応答）の一覧"],
              ["分野", "「ソフトウェアの特許に強い弁理士は？」「化学の明細書を書ける事務所は？」", "受ける技術分野×手続きの表、担当する弁理士の経歴の事実"],
              ["費用を下げる方法", "「中小企業は特許の費用が安くなる？」", "審査請求料・特許料の軽減の条件と、事務所が手続きを代わりにするか"],
              ["地域と方法・言語", "「地方でもオンラインで頼める？」「海外の会社でも頼める？」", "面談の方法、対応する言語、外国出願を受けるか"],
              ["誰が担当するか", "「この事務所の弁理士は登録している？」", "所属弁理士の氏名・登録番号、弁理士でないスタッフの役割、法人の名称"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月11日に、「特許事務所 AI検索対策」「弁理士 LLMO」「patent law firm AI search」などで上位の記事を、日本語と英語で12本選び、9本を読みました（1本は別のサイトに転送され、1本は有料記事、1本はサイトの障害のお知らせしか返らず、読めていません）。日本語でいちばん近い[uravationの弁理士・特許事務所の記事](${SRC.uravation})（2026年8月29日）は、技術分野×手続きの整理、事務所の手数料と特許庁の料金を分ける考え方、弁理士ナビとの整合、チェックリストまでよくまとまっています。一方で、中小企業の軽減の説明、区分・請求項の数を入れた総額の計算、構造化データのコード、WordPressの手順、AIでの出方の確かめ方はありません。[SHIFT AIの記事](${SRC.shiftAi})は事務所の中の作業をAIで効率化する話で、AI検索に選ばれる話ではありません。[uravationの弁護士の記事](${SRC.uravationLaw})は広告の決まりの整理が詳しいものの、弁理士の話ではありません。`,
            `英語では、[JD Supraに載った9Sailの記事](${SRC.jdsupraIp})（2025年11月14日）が知財に絞った質問の例を挙げていますが、手順はなく、数字の出典も示されていません。[Clio](${SRC.clio})（2026年3月13日更新）と[FindLawの調査](${SRC.findlaw})（2026年3月2日）は法律事務所全般の内容です。[Above the Law](${SRC.atl})（2026年8月11日）と[JD Supraに載ったFiresignの記事](${SRC.firesign})（2026年3月10日）は、AIが法律事務所を紹介するときに外部の名簿やランキングを多く引用するという米国の調査を紹介しています。この記事では、特許庁の料金で計算した総額の例、中小企業の軽減、弁理士法と特許庁の注意に沿った「何を頼めて、誰に頼んではいけないか」、照合できる登録の書き方、構造化データのJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "費用：事務所の手数料と特許庁の料金を分け、区分・請求項ごとの総額を書く",
          paragraphs: [
            `出願の費用は、事務所に払う手数料と、特許庁に納める料金（印紙代とも呼ばれます）の2つに分かれます。特許庁の料金は全国どこでも同じで、[特許庁の産業財産権関係料金一覧](${SRC.fees})で決まっています。たとえば商標登録出願料は3,400円＋区分の数×8,600円、商標の登録料は区分の数×32,900円（分納する場合は区分の数×17,200円を前期・後期に分けて納付）、特許出願料は14,000円、出願審査請求料は138,000円＋請求項の数×4,000円（2019年4月1日以降の出願）です。`,
            "「商標登録 ◯万円〜」と事務所の手数料の最低額だけを書くと、AIは「全部でいくらか」という質問に答えられず、特許庁の料金を含めた額と取り違えることもあります。区分の数や請求項の数で変わる計算を表にして、よくある条件の総額を1つずつ書きます。",
          ],
          table: {
            head: ["例", "特許庁の料金（計算）", "事務所の手数料（書き方の例）"],
            rows: [
              ["商標・1区分・10年分", "出願料 12,000円（3,400＋8,600）＋登録料 32,900円＝44,900円", "出願から登録まで44,000円（税込）。拒絶理由への応答は1回◯円"],
              ["商標・2区分・10年分", "出願料 20,600円（3,400＋8,600×2）＋登録料 65,800円＝86,400円", "1区分増えるごとに◯円"],
              ["特許・請求項10・出願と審査請求", "出願料 14,000円＋審査請求料 178,000円（138,000＋4,000×10）＝192,000円", "明細書の作成と出願330,000円（税込、分野と分量で変わる条件を書く）"],
              ["特許・登録後の特許料（請求項10）", "第1〜3年は毎年 7,300円（4,300＋300×10）", "納付の管理を受けるかと、その手数料"],
            ],
            caption: "特許庁の料金は2026年12月11日に料金一覧で確認した金額で計算したものです。料金は改定されることがあるので、最新は特許庁のページで確かめてください。事務所の手数料は書き方の例で、相場を示すものではありません。",
          },
          after: [
            `中小企業などは、特許の審査請求料と特許料（第1〜10年分）が軽減される場合があります。特許庁によると、2019年4月1日以降に審査請求をした案件では、中小企業は1/2、中小スタートアップ企業と小規模企業は1/3になります（[特許庁：減免制度](${SRC.genmen})）。2024年4月1日以降の中小企業などの審査請求料の軽減には、件数の制限が一部設けられています（同ページ）。このページの対象は特許と実用新案で、商標については書かれていません。事務所のページでは、軽減の条件を自分で書き写すより特許庁のページにリンクし、「当事務所で軽減の手続きを代わりにします」「軽減を受けた場合の総額の例」のように、事務所の対応を書きます。`,
            `手数料は税込で書き、最初の相談が無料かどうか、見積もりを出す時点、着手金と成功報酬の区切り、支払いの時期も書きます。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "業務の範囲：弁理士に頼めることと、資格のない業者に頼むリスク",
          paragraphs: [
            `弁理士法は、弁理士の業務として、特許・実用新案・意匠・商標などの特許庁での手続きの代理と、それに関する鑑定や相談などを定めています（第4条、[弁理士法](${SRC.law})）。弁理士または弁理士法人でない人が、他人の求めに応じて報酬を得て、特許庁での手続きの代理などを業とすることは、弁理士法第75条で禁じられています。特許庁は、弁理士でない人による代理があった場合に確認を求めることがあり、非弁行為が確かめられれば特許法第13条第2項によって代理人を替えるよう命じることがあるとして、依頼する前に適正な代理人かどうかを確かめるよう勧めています（[特許庁：非弁行為の防止に向けた措置](${SRC.hiben})）。`,
            "AIは「商標登録を安く代行してくれるサービスは？」という質問にも答えようとします。事務所のページで、依頼者が「誰に頼めば安全か」を判断できる事実（所属弁理士の登録、事務所が代わりにする作業、特許庁の料金は誰が納めるか）を書いておくと、AIも事務所を正しく説明しやすくなります。他社を名指しで批判する書き方は避けます。",
          ],
          list: [
            "受ける手続き：商標登録出願、特許出願、意匠登録出願、拒絶理由への応答、更新・年金の管理、（受けるなら）外国出願、異議・審判。",
            "相談として受けること：出願前の調査、ほかの人の権利に触れないかの調べ、ライセンス契約の相談など、第4条の範囲で事務所が実際に受けるもの。",
            "つなぐ先：侵害の訴訟や交渉など事務所だけで受けない仕事は、提携の弁護士に紹介すると書きます。紹介料の有無も含めて事実だけを書きます。",
            "自分で出願する人への情報：特許庁の手続きの案内にリンクし、事務所に頼むと何が変わるか（区分と指定商品の検討、拒絶理由への応答）を、断定せずに書きます。",
          ],
        },
        {
          heading: "分野と担当：技術分野×手続きの表と、照合できる登録",
          paragraphs: [
            `「幅広い分野に対応」とだけ書くと、AIは「ソフトウェアの特許に強い事務所は？」という質問で事務所を選ぶ根拠を持てません。受ける技術分野を縦に、手続きを横に並べた表を作り、受ける・受けない・提携先に紹介する、を書き分けます。分野ごとに担当する弁理士の名前と、その分野の経歴（学位・前職・扱ってきた年数）を事実で書きます。`,
            `弁理士は日本弁理士会の弁理士登録簿に登録を受ける必要があり（第17条）、弁理士でない人が「弁理士」「特許事務所」やまぎらわしい名称を使うことは禁じられています（第76条、[弁理士法](${SRC.law})）。特許庁のセミナーのテキストによると、2025年8月31日の時点で全国で約1万2千人の弁理士が登録していて、日本弁理士会の[弁理士ナビ](${SRC.navi})では所在地・専門分野・技術分野から弁理士を探せます。中小企業の支援の実績や、受けた研修からも探せるとされています（[特許庁：地域における支援サービス](${SRC.jpoText})）。`,
            `米国の法律事務所の調査では、AIが法律事務所を紹介するときに、事務所のサイトより外部の名簿やランキングを先に引用することが多いと報告されています。たとえば、ある調査ではPerplexityの回答1,620件のうち77.8%で最初に引用されたのが法律の名簿サイトでした（消費者向けの分野。[Above the Law](${SRC.atl})が紹介）。日本の弁理士にそのまま当てはまるとは限りませんが、弁理士ナビの専門分野・技術分野と、事務所のページの分野の表をそろえておくことは、どちらから読まれても食い違わないための基本です。`,
          ],
          table: {
            head: ["避けたい書き方", "AIにも会則にも向いた書き方"],
            rows: [
              ["「あらゆる技術分野に対応」", "「ソフトウェア・機械の特許出願を受けます。化学・バイオは提携の事務所を紹介します」"],
              ["「商標登録 1万円〜」（手数料だけ）", "「手数料44,000円（税込、1区分）＋特許庁の料金44,900円（1区分・10年分）＝総額88,900円」"],
              ["「登録率99%」", "「2025年に当事務所が出願した商標のうち、2026年11月末までに登録になったものは◯件中◯件（審査中の◯件を除く）」（数え方と時点つき、根拠を残す）"],
              ["「◯◯社の特許も担当」（同意なし）", "依頼者の同意がある場合だけ名前を出し、ない場合は分野と件数だけを書く"],
            ],
            caption: "書き換えの例です。金額・件数は例です。日本弁理士会の会則・規程に合っているかは、ご自身で確かめてください。",
          },
        },
        {
          heading: "地域・方法・言語と、相談の受付",
          list: [
            "地域と方法：特許庁への手続きは全国どこからでも代理できるので、面談の方法（事務所・オンライン・出張）と、オンラインだけで完結できるかを書きます。",
            "言語と外国出願：英語などで相談を受けるか、外国の依頼者の日本への出願を受けるか、日本から外国への出願を受けるか（提携先の国を含む）。英語のページの作り方は[多言語サイトのAI検索対策](/guide/multilingual-site-ai-search/)にまとめています。",
            "相談の受付：最初の相談の時間と料金、見積もりに必要な資料（商標なら名前・ロゴと使う商品・サービス、特許なら発明の説明）、依頼から出願・登録までのおおよその流れ。審査にかかる期間は特許庁の公表している情報にリンクし、事務所の言葉で断定しません。",
            "秘密の扱い：出願前の発明の相談で、秘密をどう守るか（秘密保持契約を結ぶか）を書きます。",
          ],
        },
        {
          heading: "構造化データ：LegalService と、出願の手続きを Service で",
          paragraphs: [
            `schema.orgには、特許事務所だけのための型はありません。法律事務所などの [LegalService](${SRC.legal}) は「法律に関するサービス・助言・代理」の事業で、特許庁での手続きの代理を業務とする特許事務所にはこちらが近い型です。[ProfessionalService](${SRC.professional}) も使えますが、Service と混同されやすいことから地域の事業の型としては非推奨、という注記があります（schema-dts 2.1.0で確認）。事務所を LegalService で出し、商標登録出願・特許出願などを Service と Offer で出して、本文の表と同じ事実を渡します。`,
            `Offer の price には事務所の手数料だけを入れ、特許庁の料金は description に「別にかかる」と書きます。手数料と特許庁の料金を合わせた額を price に入れると、本文の表と食い違います。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの特許事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。LegalService にしたい場合は、設定画面の「業種（schema.org型）」の欄を LegalService に書き換えると、その型で出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属弁理士の人数、受ける主な手続きと技術分野、面談の方法と対応する言語を1〜2文で書きます。",
            "商標登録出願（1区分）・特許出願・意匠登録出願・拒絶理由への応答・更新の管理などを「サービス」に登録します（最大20件）。名前・価格（事務所の手数料だけ）・URL・説明を入れ、説明に手数料に含まれる作業と、特許庁の料金が別にかかることを書きます。サービスはllms.txtにも載ります。",
            "「商標登録は全部でいくらですか」「自分で出願するのと何が違いますか」「中小企業の軽減は受けられますか」「オンラインだけで頼めますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を費用のページに置きます。",
            "費用・軽減・分野・所属弁理士のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "費用が、事務所の手数料（税込）と特許庁の料金に分けて書かれ、区分の数・請求項の数を入れた総額の例がある。",
            "特許庁の料金に、料金一覧へのリンクと確認した日が入っている。",
            "中小企業などの軽減について、特許庁のページへのリンクと、事務所が手続きを代わりにするかが書かれている。",
            "受ける技術分野×手続きの表があり、受けない分野と紹介先が書かれている。",
            "所属弁理士の氏名・登録番号、法人の正式名称が書かれ、弁理士でないスタッフの役割と分けてある。",
            "弁理士ナビの専門分野・技術分野と、事務所のページの分野の書き方がそろっている。",
            "件数や登録の割合を書く場合は数え方と時点があり、根拠を残してある。依頼者の名前は同意がある場合だけ。",
            "面談の方法、対応する言語、外国出願を受けるかが書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（LegalService＋Service、price は手数料だけ）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "広告の書き方について、日本弁理士会の最新の会則・規程で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、依頼者が聞きそうな質問をAIに投げます。「◯◯市 弁理士 商標登録 費用」「ソフトウェア 特許 弁理士 オンライン 相談」「中小企業 特許 審査請求料 軽減 弁理士」のような、地域や分野を組み合わせた質問で事務所の名前が出るか、出たときに費用の内訳・分野・担当の弁理士を正しく答えているかを見ます。手数料と特許庁の料金を合わせた額を「手数料」と答えていたり、受けていない分野を受けると答えていたり、古い料金を答えていたりしたら、どのページの書き方が原因かを探して直します。登記の事務所との違いは[司法書士事務所のAI検索対策](/guide/judicial-scrivener-office-ai-search/)も参考になります。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "特許事務所のAI検索対策は、何から始めればいいですか？", a: "まず、費用の内訳（事務所の手数料と特許庁の料金）と区分・請求項ごとの総額の例、受ける技術分野×手続きの表、所属弁理士の氏名と登録番号を、事務所のページに書きます。そのあと、同じ事実を構造化データ（LegalService＋Service）とllms.txtに出します。" },
        { q: "商標登録の費用は、どう書けばAIに正しく伝わりますか？", a: "事務所の手数料と、特許庁の料金（出願料は3,400円＋区分の数×8,600円、登録料は10年分で区分の数×32,900円）を分けて書き、1区分・2区分の総額の例を添えます。構造化データの price には手数料だけを入れ、特許庁の料金は別にかかると説明に書きます。" },
        { q: "中小企業の費用の軽減は、ページに書いたほうがいいですか？", a: "書いたほうがいいです。特許の審査請求料と特許料は、条件を満たす中小企業で1/2、中小スタートアップ企業と小規模企業で1/3になります（2019年4月1日以降の審査請求）。条件は特許庁のページにリンクし、事務所が手続きを代わりにするかと、軽減を受けた場合の総額の例を書きます。" },
        { q: "特許事務所の構造化データの型は何にすればいいですか？", a: "特許庁での手続きの代理を業務とする特許事務所には、法律に関するサービスを表す LegalService が近い型です。商標登録出願・特許出願などは Service と Offer で出します。型の名前より、本文と同じ事実を出すことのほうが大切です。" },
        { q: "実績の件数や登録率は書いてもいいですか？", a: "書くなら、数え方・期間・時点をつけ、根拠を残します。依頼者の名前は同意がある場合だけにします。書き方が会則・規程に合っているかは、日本弁理士会の最新の会則・規程で確かめてください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、費用の内訳・分野・業務の範囲・担当する弁理士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで出願の手続きなどのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Patent and Trademark Firms: Fees and Fields | Nurevo",
      description: "AEO for patent and trademark firms: split your fee from official fees with totals per class and claim, show the fields you handle, and make your attorneys verifiable.",
      h1: "AI search for patent and trademark attorney firms: getting AI to read your fee breakdown, technical fields and scope correctly",
      lead: "AI search optimization (AEO) for a patent and trademark firm comes down to writing, with conditions, \"what will it cost in total, how much of that is your fee and how much goes to the patent office, which technical fields and procedures you handle, and who will do the work\". People who ask an AI \"How much does it cost to register a trademark through an attorney?\" or \"Which patent attorney handles software inventions?\" want the cost breakdown and the facts about your fields more than a firm profile. Write those facts alongside the patent office's official fees, and publish the same facts in structured data and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 11, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's patent attorneys (benrishi) and the Japan Patent Office (JPO). The JPO's fee table, fee reduction and unauthorized-agent pages, a JPO seminar text, the Patent Attorney Act and the top-ranking articles cited here were checked on December 11, 2026 (Google's AI features page reflects a check on December 8, 2026). The page structure applies to IP firms anywhere; check the rules of your own jurisdiction and professional body.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a patent or trademark firm: six facts",
          paragraphs: [
            "Many first-time clients of a patent and trademark firm are small companies or sole traders who have just chosen a product name, or developers with a working prototype. Their questions to AI start with \"Can I file this myself?\", \"What will it cost in total?\" and \"Can someone handle my field?\", and only then move to the names of firms. The question types, and the facts AI needs to answer them, look like this.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Total cost", "\"What does a one-class trademark cost in total through an attorney?\"", "Your fee and official fees separately, with totals by number of classes and claims"],
              ["Doing it yourself", "\"Can I file a trademark myself? What does an attorney add?\"", "The work you do for the client: searches, choosing classes and goods, answering refusals"],
              ["Field", "\"Which patent attorney handles software?\" \"Who can draft chemistry patents?\"", "A table of technical fields by procedure, and the attorneys' background"],
              ["Lowering the cost", "\"Do small companies pay less for patents?\"", "The conditions for reduced fees, and whether you file the reduction for the client"],
              ["Area, method, language", "\"Can I hire a firm online from another region?\" \"Do you take foreign clients?\"", "Meeting options, languages, whether you handle foreign filings"],
              ["Who does the work", "\"Are this firm's attorneys registered?\"", "Each attorney's name and registration number, non-attorney staff roles, the firm's legal name"],
            ],
            caption: "The example questions illustrate this guide. They are not a measure of how often people ask them.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 11, 2026 we picked twelve top-ranking articles in Japanese and English for queries such as "patent law firm AI search" and "弁理士 LLMO", and read nine (one redirected to another site, one is paywalled, and one returned only a site outage notice). The closest Japanese article, [uravation's guide for patent offices](${SRC.uravation}) (August 29, 2026), covers a fields-by-procedure table, splitting the firm's fee from official fees, consistency with the attorney directory, and a checklist. It has no explanation of small-company fee reductions, no worked totals with classes or claims, no structured data code, no WordPress steps and no way to check how AI describes you. [SHIFT AI](${SRC.shiftAi}) writes about using AI inside the office, not about being chosen by AI search, and [uravation's guide for law firms](${SRC.uravationLaw}) covers advertising rules for lawyers, not patent attorneys.`,
            `In English, [9Sail's article on JD Supra](${SRC.jdsupraIp}) (November 14, 2025) lists IP-specific questions people ask AI, but gives no steps and no source for its figure. [Clio](${SRC.clio}) (updated March 13, 2026) and [FindLaw's white paper](${SRC.findlaw}) (March 2, 2026) cover law firms in general. [Above the Law](${SRC.atl}) (August 11, 2026) and [Firesign on JD Supra](${SRC.firesign}) (March 10, 2026) report US research showing that AI often cites directories and rankings when it recommends law firms. This guide adds worked totals from the official fee table, small-company reductions, what clients can ask an attorney and why an unlicensed filer is a risk, verifiable registration, JSON-LD, WordPress steps and a way to check the results.`,
          ],
        },
        {
          heading: "Costs: separate your fee from official fees, and give totals by class and claim",
          paragraphs: [
            `A filing costs two things: the firm's fee, and the fees paid to the patent office. In Japan the official fees are the same nationwide and are set out in the [JPO's fee table](${SRC.fees}). For example, a trademark application costs 3,400 yen plus 8,600 yen per class; trademark registration costs 32,900 yen per class (or 17,200 yen per class in each of two installments); a patent application costs 14,000 yen; and a request for examination costs 138,000 yen plus 4,000 yen per claim (for applications filed on or after April 1, 2019).`,
            "If you only write \"Trademark registration from X yen\" with your lowest fee, AI cannot answer \"What will it cost in total?\", and may mix up your fee with the total including official fees. Put the calculation that changes with the number of classes or claims in a table, and give a total for each common case.",
          ],
          table: {
            head: ["Case", "Official fees (calculation)", "Your fee (example wording)"],
            rows: [
              ["Trademark, one class, ten years", "Filing 12,000 yen (3,400 + 8,600) + registration 32,900 yen = 44,900 yen", "44,000 yen, tax included, from filing to registration. Each response to a refusal: X yen"],
              ["Trademark, two classes, ten years", "Filing 20,600 yen (3,400 + 8,600 × 2) + registration 65,800 yen = 86,400 yen", "X yen for each additional class"],
              ["Patent, 10 claims, filing and examination", "Filing 14,000 yen + examination 178,000 yen (138,000 + 4,000 × 10) = 192,000 yen", "330,000 yen, tax included, to draft and file (state what changes it: field, length)"],
              ["Patent, annual fees after grant (10 claims)", "Years 1 to 3: 7,300 yen a year (4,300 + 300 × 10)", "Whether you manage payments, and your fee for it"],
            ],
            caption: "Official fees were calculated from the JPO fee table as checked on December 11, 2026. Fees can change; check the JPO page for current amounts. Your fees are examples of wording, not market rates.",
          },
          after: [
            `Small companies may pay reduced examination and patent fees (years 1 to 10). According to the JPO, for requests for examination made on or after April 1, 2019, the fees are halved for small and medium-sized companies and cut to one third for small startups and very small businesses ([JPO: fee reductions](${SRC.genmen})). Since April 1, 2024 there is a partial cap on the number of cases for which small companies can get a reduced examination fee (same page). The page covers patents and utility models; it says nothing about trademarks. On your site, link to the JPO page rather than copying the conditions, and state what you do: "We file the reduction for you", plus a worked total with the reduction applied.`,
            `State fees with tax included, and say whether the first consultation is free, when you give an estimate, how fees are split between filing and success, and when payment is due. For pricing pages in general, see [pricing pages for AI search](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "Scope: what clients can ask a patent attorney, and the risk of unlicensed filers",
          paragraphs: [
            `Japan's Patent Attorney Act defines a patent attorney's work as representing clients in JPO procedures for patents, utility models, designs and trademarks, along with related opinions and consultation (Article 4, [Patent Attorney Act](${SRC.law})). Under Article 75, a person who is not a patent attorney or patent attorney corporation may not, as a business, represent others in JPO procedures for a fee. The JPO says it may ask such an agent to confirm that the work is lawful, may order a change of agent under Article 13(2) of the Patent Act, and advises applicants to check that an agent is properly qualified before hiring one ([JPO: preventing unauthorized practice](${SRC.hiben})).`,
            "AI will also answer \"Who files trademarks cheaply?\" If your pages carry the facts a client needs to judge who is safe to hire (your attorneys' registration, the work you do, who pays the official fees), AI can describe your firm correctly too. Avoid naming and criticizing other providers.",
          ],
          list: [
            "Procedures you handle: trademark applications, patent applications, design applications, responses to refusals, renewal and annuity management, and (if you do) foreign filings, oppositions and appeals.",
            "Consultation you offer: clearance searches before filing, checking whether a product may infringe others' rights, licensing advice, as far as you actually take them on within Article 4.",
            "Referrals: for infringement litigation or negotiation you do not handle alone, say you refer to partner lawyers, and state plainly whether you receive a referral fee.",
            "For people filing themselves: link to the JPO's filing guidance and explain, without overstating, what changes if they hire you (choosing classes and goods, answering refusals).",
          ],
        },
        {
          heading: "Fields and people: a fields-by-procedure table and verifiable registration",
          paragraphs: [
            "\"We cover all technical fields\" gives AI no reason to pick you for \"Which firm handles software patents?\". Build a table with technical fields down the side and procedures across the top, and mark each cell as handled, not handled, or referred to a partner. For each field, name the attorney in charge and give their background as facts: degree, previous work, years in the field.",
            `In Japan, a patent attorney must be entered in the register kept by the Japan Patent Attorneys Association (Article 17), and anyone else is barred from using the title "patent attorney" (benrishi), "patent office" (tokkyo jimusho) or similar names (Article 76, [Patent Attorney Act](${SRC.law})). According to a JPO seminar text, about 12,000 patent attorneys were registered nationwide as of August 31, 2025, and the association's [Benrishi Navi](${SRC.navi}) lets people search by location, specialty and technical field, as well as by record of supporting small companies and by training completed ([JPO seminar text, chapter 7](${SRC.jpoText})).`,
            `US research on law firms reports that when AI recommends a firm, it often cites outside directories and rankings before the firm's own site. One study found that a legal directory was the first source cited in 77.8% of 1,620 Perplexity answers (consumer practice areas, as reported by [Above the Law](${SRC.atl})). That may not carry over to patent attorneys in Japan, but keeping your directory profile's specialties and technical fields consistent with the table on your site means AI reads the same facts wherever it looks.`,
          ],
          table: {
            head: ["Wording to avoid", "Wording that suits AI and professional rules"],
            rows: [
              ["\"All technical fields covered\"", "\"We file patents in software and mechanical engineering. For chemistry and biotech we refer you to a partner firm\""],
              ["\"Trademarks from 10,000 yen\" (your fee only)", "\"Our fee 44,000 yen (tax included, one class) + JPO fees 44,900 yen (one class, ten years) = 88,900 yen in total\""],
              ["\"99% registration rate\"", "\"Of the trademarks we filed in 2025, X of Y were registered by the end of November 2026 (excluding Z still under examination)\" (with the counting method and date, and records kept)"],
              ["\"We handle Company X's patents\" (without consent)", "Name a client only with consent; otherwise give the field and the number of cases"],
            ],
            caption: "Example rewrites. Amounts and counts are examples. Check that your wording meets the rules of your professional body.",
          },
        },
        {
          heading: "Area, methods, languages and first consultations",
          list: [
            "Area and method: you can act before the patent office from anywhere in the country, so state how you meet clients (office, online, visits) and whether everything can be done online.",
            "Languages and foreign filings: whether you consult in English or other languages, whether you file in Japan for foreign clients, and whether you file abroad for Japanese clients (with the countries your partners cover). For building English pages, see [AI search for multilingual sites](/guide/multilingual-site-ai-search/).",
            "First consultation: its length and price, what you need for an estimate (for a trademark, the name or logo and the goods and services; for a patent, a description of the invention), and the rough steps from instruction to filing and registration. For examination times, link to what the patent office publishes rather than promising a period yourself.",
            "Confidentiality: say how you protect an unfiled invention during consultation, for example whether you sign a non-disclosure agreement.",
          ],
        },
        {
          heading: "Structured data: LegalService, plus filings as Service",
          paragraphs: [
            `schema.org has no type made for patent firms. [LegalService](${SRC.legal}) describes "legally-oriented services, advice and representation" such as law firms, and is the closest fit for a firm that represents clients before the patent office. [ProfessionalService](${SRC.professional}) also works, but it carries a note that it was deprecated as a local business type because it was confused with Service (checked in schema-dts 2.1.0). Publish the firm as LegalService, and trademark and patent filings as Service with Offer, matching the tables on the page.`,
            `Put only your fee in the Offer's price, and say in the description that official fees are extra. If you put your fee plus official fees in price, it will not match the tables on the page. Google says there is no special structured data for appearing in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn})).`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress patent firm site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService, change the \"Business type (schema.org type)\" field in the settings to LegalService; it is published as entered.",
            "Enter your name, address, phone number and hours exactly as in your Google Business Profile. In the description, give the number of attorneys, your main procedures and technical fields, and how and in which languages you meet clients, in one or two sentences.",
            "Add one-class trademark applications, patent applications, design applications, responses to refusals, renewal management and so on as Services (up to 20). Enter the name, price (your fee only), URL and description, and say in the description what the fee covers and that official fees are extra. Services also appear in llms.txt.",
            "Enter answers to questions such as \"What does a trademark cost in total?\", \"What changes if I hire you instead of filing myself?\", \"Can I get the small-company reduction?\" and \"Can I hire you entirely online?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees page.",
            "To group the cost, reduction, field and attorney pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check the result, run the diagnosis on the AEO score screen, and fill in whatever is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, check the same items. Enter your URL in the [free check](/check), with no sign-up, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Costs are split into your fee (tax included) and official fees, with totals that include the number of classes and claims.",
            "Official fees link to the fee table and show the date you checked them.",
            "Small-company reductions link to the patent office page and say whether you file the reduction for the client.",
            "There is a fields-by-procedure table, with the fields you do not handle and where you refer.",
            "Each attorney's name and registration number, and the firm's legal name, are listed, separately from non-attorney staff roles.",
            "The specialties and technical fields in your directory profile match the table on your site.",
            "Any counts or registration rates state the counting method and date, with records kept. Clients are named only with consent.",
            "Meeting methods, languages and whether you handle foreign filings are stated.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (LegalService + Service, with only your fee in price) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You have checked your wording against the current rules of your professional body.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions clients would ask: \"trademark attorney fees Example City\", \"software patent attorney online consultation\", \"small company patent examination fee reduction attorney\". Check whether your firm appears and, if it does, whether the cost breakdown, fields and attorneys are right. If AI reports your fee plus official fees as your fee, says you handle a field you do not, or quotes old fees, find which page caused it and fix that. For how this differs for registration offices, see [AI search for property registration offices](/guide/judicial-scrivener-office-ai-search/).",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a patent and trademark firm start with AI search?", a: "Put on your pages the cost breakdown (your fee and official fees) with totals by class and claim, a table of the technical fields and procedures you handle, and each attorney's name and registration number. Then publish the same facts in structured data (LegalService + Service) and llms.txt." },
        { q: "How should we describe trademark costs so AI gets them right?", a: "Separate your fee from official fees (in Japan, 3,400 yen plus 8,600 yen per class to file, and 32,900 yen per class for ten years' registration), and add totals for one and two classes. In structured data, put only your fee in price and say that official fees are extra." },
        { q: "Should we mention small-company fee reductions?", a: "Yes. In Japan, examination and patent fees are halved for qualifying small and medium-sized companies and cut to one third for small startups and very small businesses (requests for examination from April 1, 2019). Link to the patent office page for the conditions, and say whether you file the reduction and what the total comes to with it." },
        { q: "Which schema.org type should a patent firm use?", a: "LegalService, which covers legally-oriented services, is the closest fit for a firm that represents clients before the patent office. Publish trademark and patent filings as Service with Offer. Matching the visible facts matters more than the type name." },
        { q: "Can we publish case counts or registration rates?", a: "If you do, state the counting method, period and date, and keep the records. Name clients only with their consent. Check your wording against the current rules of your professional body." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our firm?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your cost breakdown, fields, scope and registered attorneys in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your firm's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your filing services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
