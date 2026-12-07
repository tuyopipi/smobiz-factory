// Content page (industry): AI search (AEO) for 土地家屋調査士 (land and house
// surveyor) offices. Angle: the facts a person settles before asking an office
// to survey a boundary or file a description registration - what the office may
// do (表示に関する登記・筆界特定・認定者のADR) versus a 司法書士 (rights
// registration) or a 測量士, the one-month filing duties (建物表題・滅失・地目変更),
// the difference between 筆界 and 所有権界 and what 筆界特定 does not decide,
// fees split into 報酬 and 実費 with the national survey as a reference point,
// how long the work takes written as steps with conditions (no invented numbers),
// and the 職務倫理規程 rules on advertising, fee explanation and guarantees.
// Separate from judicial-scrivener-office-ai-search (相続登記・司法書士),
// administrative-scrivener-office-ai-search, pricing-page-ai-search,
// person-profile-page-ai-search (linked, not repeated).
//
// Written 2026-12-07 11時 (JST).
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
// Outside facts and where they were read (2026-12-07):
// - 土地家屋調査士法 (hourei.net mirror, latest amendment 令和元年法律第37号; e-Gov
//   linked, e-Gov itself not fetchable): 第3条第1項 1-3号 表示に関する登記の調査・
//   測量・申請の代理・書類作成, 4-5号 筆界特定の手続の代理・書類作成, 6号 相談,
//   7-8号 ADR代理・相談; 第3条第2項 7・8号 only for those who completed training,
//   were certified by the 法務大臣 and are association members (7号: jointly with a
//   lawyer who has the same case); 第8条 名簿 at 日本土地家屋調査士会連合会;
//   第68条 restrictions on work and name by non-members. Penalty amounts not stated
//   (拘禁刑 change not verified).
// - MOJ minji117 土地家屋調査士の業務 (no date).
// - 不動産登記法 (hourei.net; 衆議院 original text): 第36条 土地の表題登記 1か月,
//   第37条第1項 地目・地積の変更 1か月, 第47条第1項 建物の表題登記 1か月,
//   第57条 建物の滅失 1か月, 第164条 10万円以下の過料.
// - MOJ minji104 筆界特定制度: 筆界 is fixed at registration and cannot be changed
//   by agreement; the system does not decide how far ownership extends; fee by land
//   value (e.g. total 4,000万円 → 8,000円); survey costs may be separate; can still
//   go to court. houmukyoku hikkaiSeido2: 筆界 (公法上) vs 所有権界 (私法上, can be
//   changed by agreement), usually the same but not always.
// - 日調連 ADR境界問題相談センター page: run by each 調査士会, 調査士 and 弁護士 as
//   mediators.
// - 日調連 報酬ガイド (2025年度アンケート, 令和8年6月1日現在, 税抜): 報酬規定 abolished
//   2003-08-01, each office sets fees; 報酬 and 実費 (収入印紙・交通費・境界杭 etc.)
//   separate; medians: 分筆 461,415 (宅地264㎡を2筆、隣接5筆、筆界確認あり),
//   建物表題（居宅）89,200, 建物滅失 50,000, 地積更正 421,000; no time estimates; no
//   standalone 境界確定 item.
// - 日調連 土地家屋調査士職務倫理規程 (施行 令和7年8月22日): 第14条 紹介の対価の
//   授受禁止, 第17条 虚偽・誇大・品位を欠く広告の禁止, 第29条 受任前の報酬の基準の
//   説明, 第34条 有利な結果の請け合い・保証の禁止.
// - MOJ minji05_00491 相続土地国庫帰属制度: 申請書の作成代行は弁護士・司法書士・
//   行政書士; 境界が不明瞭なら申請前に土地家屋調査士に相談.
// Top articles (see PR): uravation 測量・土地家屋調査士 (2026-09-09), キャククル
// (upd 2026-10-29, content c.2020), 比較ビズ (2020-12-01), Sungrove 士業 (upd
// 2026-06-25), LINEヤフー (2021-08-19), GENAI (upd 2026-10-22) / Clicks Geek (upd
// 2026-12-05), Texta land surveying (2025-03), RICS Property Journal (2024-01-19),
// FirstSales (2025-01-10), USA Land Surveyor (undated), MarketKeep (undated),
// Artemis (2025-03). Complete SEO case study redirected (not read).
// Not stated (not verified): 登録免許税 on 分筆・合筆 and whether 表題登記 is taxed,
// national standard processing time of 筆界特定, the 調査士検索 URL, survey
// durations (written as placeholders with conditions only).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  law: "https://laws.e-gov.go.jp/law/325AC1000000228",
  work: "https://www.moj.go.jp/MINJI/minji117.html",
  fudosan: "https://laws.e-gov.go.jp/law/416AC0000000123",
  hikkai: "https://www.moj.go.jp/MINJI/minji104.html",
  hikkaiKai: "https://houmukyoku.moj.go.jp/homu2/static/hikkaiSeido2.html",
  adr: "https://www.chosashi.or.jp/consulting/adr/",
  feeGuide: "https://www.chosashi.or.jp/media/hoshuguide_single_r07.pdf",
  ethics: "https://www.chosashi.or.jp/media/syokumurinri.pdf",
  kokko: "https://www.moj.go.jp/MINJI/minji05_00491.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  service: "https://schema.org/Service",
  uravation: "https://uravation.com/llmo/sokuryo-tochikaoku-chosashi-llmo-taisaku/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/legal-industry/land-house-investigator/",
  hikakubiz: "https://www.biz.ne.jp/subject/blog/2006443/",
  sungrove: "https://www.sungrove.co.jp/web_shigyo/",
  clicksgeek: "https://clicksgeek.com/seo-for-land-surveyors/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/specialty-and-other-services/land-surveying",
  rics: "https://ww3.rics.org/uk/en/journals/property-journal/seo-optimisation-sme-surveying-firms.html",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.jp/#organization",
      "name": "例土地家屋調査士事務所（例）",
      "description": "◯◯市の土地家屋調査士事務所です。所属する土地家屋調査士2名（◯◯土地家屋調査士会、うちADR代理の認定を受けた調査士1名）。分筆登記・地積更正登記と、そのための境界の確認・測量、建物の表題登記・滅失登記、筆界特定の申請の代理を受けています。所有権の移転などの権利の登記は、司法書士を紹介します。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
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
      "name": "分筆登記（宅地300㎡まで・2筆に分ける・隣接地5筆まで）",
      "serviceType": "分筆登記",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "506000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。資料の調査、測量、隣接地の所有者との筆界の確認の立会い、地積測量図の作成、登記の申請を含みます。境界標の費用・交通費・登記事項証明書などの実費は別にかかります。隣接地が多い場合や、立会いがまとまらない場合は追加になります。"
      }
    },
    {
      "@type": "Service",
      "name": "建物表題登記（木造2階建の住宅）",
      "serviceType": "建物表題登記",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "99000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。建物の調査・測量、建物図面と各階平面図の作成、登記の申請を含みます。実費は別。新築から1か月以内の申請が義務です（不動産登記法第47条）。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.com/#organization",
      "name": "Example Land Survey & Registration Office",
      "description": "Land and building surveyors in Example City. Two licensed surveyors, one also certified to act in boundary mediation together with a lawyer. Lot splits and area corrections with the boundary confirmation and survey they need, building registrations and removals, and applications to the official boundary determination procedure. Ownership transfers are referred to a property registration specialist.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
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
      "name": "Lot split (residential lot up to 300 m², into two lots, up to five neighbouring lots)",
      "serviceType": "Lot split registration",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "3400",
        "priceCurrency": "USD",
        "description": "Our fee. Includes records research, field survey, boundary confirmation on site with neighbouring owners, the survey plan and the filing. Boundary markers, travel and certificate fees are charged separately. More neighbouring lots, or a confirmation that cannot be agreed, cost extra."
      }
    },
    {
      "@type": "Service",
      "name": "New building registration (two-storey timber house)",
      "serviceType": "Building title registration",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "660",
        "priceCurrency": "USD",
        "description": "Our fee. Includes the building survey, building and floor plans and the filing. Other costs are separate. In Japan the filing is required within one month of completion."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 業務の範囲・費用・期間・筆界特定・所属調査士のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 境界・測量・表示の登記';
    $lines[] = '';
    $lines[] = '- [受ける業務と、司法書士・測量会社につなぐ場合](https://example.jp/scope/)';
    $lines[] = '- [費用：報酬と実費の内訳、条件ごとの例](https://example.jp/fees/)';
    $lines[] = '- [期間：依頼から登記の完了までの流れと、延びる場合](https://example.jp/process/)';
    $lines[] = '- [境界でもめたとき：筆界特定とADRの違い](https://example.jp/boundary-dispute/)';
    $lines[] = '- [所属する土地家屋調査士と登録番号・認定の有無](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the scope, cost, timeline, boundary-dispute and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Boundaries, surveys and land registration';
    $lines[] = '';
    $lines[] = '- [What we handle, and when we refer you elsewhere](https://example.com/scope/)';
    $lines[] = '- [Costs: our fee and other costs, with examples by condition](https://example.com/fees/)';
    $lines[] = '- [Timeline: from request to completed registration, and what slows it](https://example.com/process/)';
    $lines[] = '- [Boundary disputes: official determination versus mediation](https://example.com/boundary-dispute/)';
    $lines[] = '- [Our surveyors, registration numbers and certifications](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "land-surveyor-office-ai-search",
  targetQueries: [
    "土地家屋調査士 AI検索対策",
    "土地家屋調査士 LLMO",
    "境界確定測量 費用 ChatGPT",
    "land surveyor AI search optimization",
    "boundary survey company ChatGPT visibility",
    "SEO for land surveyors schema",
  ],
  related: ["judicial-scrivener-office-ai-search", "administrative-scrivener-office-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "土地家屋調査士のAI検索対策：境界・登記の費用と期間をAIに | Nurevo",
      description: "土地家屋調査士事務所のAI検索対策。業務の範囲（司法書士・測量士との違い）、1か月の申請義務、筆界と所有権界、報酬と実費を分けた費用、期間の書き方と、構造化データ・WordPressの手順。",
      h1: "土地家屋調査士事務所のAI検索対策：業務の範囲・費用・期間・境界の違いをAIに正しく読ませる手順",
      lead: "土地家屋調査士事務所のAI検索対策（AEO）でいちばん大事なのは、「この事務所に何を頼めて、何は別の専門家なのか、全部でいくらかかり、どのくらいの期間で、何があると延びるのか」を、条件つきで事務所のページに書くことです。AIに「土地を2つに分けたい。誰に頼めばいい？」「境界の測量はいくらかかる？」と聞く人は、事務所の紹介文より、頼み先の区別と費用・期間の目安を知りたがっています。法務省や日本土地家屋調査士会連合会の公式の情報と合わせてこれを書き、同じ事実を構造化データとllms.txtにも出すと、AIが司法書士や測量会社と取り違えにくくなります。",
      intro: [
        "作成日：2026年12月7日（JST）。法務省・法務局のページ、日本土地家屋調査士会連合会（日調連）の報酬ガイドと職務倫理規程、土地家屋調査士法・不動産登記法、本文で取り上げた上位記事は、リンク先で2026年12月7日に確認しました（法令は e-Gov を直接読めなかったため、条文の写しのサイトで確かめ、リンクは e-Gov にしています）。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。広告の書き方は、日調連の職務倫理規程と所属する土地家屋調査士会の会則で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "土地家屋調査士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "土地家屋調査士に頼む人の多くは、「土地を売る・分ける・相続する」「家を建てた・壊した」「隣と境界でもめている」のどれかの場面にいます。そして、その時点では「土地家屋調査士」という名前を知らないことも多く、AIへの質問は「誰に頼めばいいか」から始まります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["頼み先", "「土地を2つに分けたい。司法書士と土地家屋調査士のどっち？」", "受ける業務（表示の登記・測量）と、権利の登記は司法書士につなぐこと"],
              ["義務と期限", "「家を壊したら登記は必要？いつまでに？」", "建物の滅失・表題、地目変更の申請義務（1か月）と、事務所の受け方"],
              ["費用の総額", "「境界の確定測量と分筆で全部いくら？」", "報酬と実費の内訳、何で増えるか（隣接地の数・立会い・道路との境界）"],
              ["期間", "「売却の決済に間に合う？どのくらいかかる？」", "依頼から完了までの段階、延びる条件、急ぎの受け方"],
              ["境界の争い", "「隣が境界に納得しない。どうすればいい？」", "筆界と所有権界の違い、筆界特定とADRの違い、弁護士につなぐ場合"],
              ["誰が担当するか", "「この事務所の調査士は登録している？」", "所属する調査士の氏名・登録番号・所属する調査士会、ADRの認定の有無"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月7日に、「土地家屋調査士 AI検索対策」「土地家屋調査士 LLMO」「土地家屋調査士 SEO」「land surveyor AI search optimization」「SEO for land surveyors」などで上位の記事を、日本語と英語で14本選び、13本を読みました（1本は別のページに転送され、読んでいません）。土地家屋調査士のAI検索対策をはっきり扱っていたのは、日本語の[uravationの記事](${SRC.uravation})（2026年9月9日）だけでした。司法書士・行政書士・測量士との業務の違いをAIが取り違える点、条文番号つきの申請の期限、筆界の説明は丁寧です。一方で、費用の数字や内訳の例、期間の書き方、構造化データのコード、WordPressの手順、AIでの出方の確かめ方はなく、日調連の職務倫理規程にも触れていません。`,
            `ほかの日本語の記事は、[キャククル](${SRC.kyakukuru})（2026年10月29日更新、本文の数字は2017〜2018年のもの）、[比較ビズ](${SRC.hikakubiz})（2020年12月1日）、士業全般の[Sungrove](${SRC.sungrove})（2026年6月25日更新）など、従来のSEO・MEO・広告の集客の記事で、AI検索は扱っていません。英語では、[Clicks Geek](${SRC.clicksgeek})（2026年12月5日更新）が測量の種類ごとのページや、不動産の取引に間に合うかという期間の書き方を勧めていて参考になりますが、数字の多くは出典がなく、AI検索はほとんど扱っていません。[Texta](${SRC.texta})は業種名を入れ替えた定型の記事で、[RICS Property Journal](${SRC.rics})（2024年1月19日）は従来のSEOの基本です。この記事では、業務の範囲の表、1か月の申請義務、筆界と所有権界・筆界特定の書き方、日調連の報酬ガイドを使った費用の書き方、期間の書き方、職務倫理規程に合わせた言い換え、構造化データ、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "業務の範囲：頼めること・頼めないことと、つなぐ先を書く",
          paragraphs: [
            `土地家屋調査士法は、土地家屋調査士の業務として、不動産の表示に関する登記に必要な調査・測量、その申請の代理と書類の作成、筆界特定の手続きの代理と書類の作成、これらの相談などを定めています（第3条第1項）。境界の争いを民間の紛争解決手続き（ADR）で解決するときの代理は、研修を終えて法務大臣の認定を受けた調査士だけができ、弁護士と一緒に受ける事件に限られます（第3条第2項。[土地家屋調査士法](${SRC.law})、[法務省：土地家屋調査士の業務](${SRC.work})）。`,
            "AIがよく取り違えるのは、「土地を分けて売る」「家を建てて登記する」のように、表示の登記と権利の登記（所有権の移転・保存、抵当権の設定など）が続けて必要になる場面です。権利の登記は司法書士の業務なので、事務所のページで「登記のことは何でも」と書くと、AIは土地家屋調査士が所有権の移転まで扱えるかのように答えかねません。受ける業務と、つなぐ先を表で分けて書きます。",
          ],
          table: {
            head: ["依頼の場面", "土地家屋調査士がすること", "ほかの専門家につなぐこと"],
            rows: [
              ["土地を分けて一部を売る", "境界の確認・測量、地積測量図の作成、分筆登記の申請", "売った部分の所有権の移転登記は司法書士"],
              ["家を新築した", "建物の調査・測量、建物表題登記の申請", "所有権の保存登記・住宅ローンの抵当権設定は司法書士"],
              ["家を取り壊した", "建物滅失登記の申請", "（通常はなし）"],
              ["隣地との境界がわからない・もめている", "資料の調査、測量、立会い、筆界特定の申請の代理、認定調査士はADRの代理（弁護士と共同）", "所有権の範囲を裁判で争う場合は弁護士"],
              ["相続した土地を国に引き取ってもらいたい", "境界がはっきりしない場合の調査・測量の相談", "承認申請書の作成の代行は弁護士・司法書士・行政書士"],
              ["工事や開発のための測量", "（登記を伴わない測量だけを受けるかは事務所の方針）", "公共測量などは測量業者・測量士の業務の場合がある"],
            ],
            caption: "最後の行は事務所の方針によるため、自分の事務所の受け方に書き換えてください。",
          },
          after: [
            `相続土地国庫帰属制度の承認申請書の作成を代行できるのは弁護士・司法書士・行政書士で、土地の境界が不明瞭な場合は、申請の前に土地家屋調査士に相談できると法務省は案内しています（[法務省：相続土地国庫帰属制度](${SRC.kokko})）。`,
          ],
        },
        {
          heading: "1か月の申請義務：表示の登記の期限を条文つきで書く",
          paragraphs: [
            `不動産登記法は、表示の登記の一部に申請の義務を定めています。建物を新築したときの建物表題登記は所有権を取得した日から1か月以内（第47条第1項）、建物を取り壊したときの滅失登記は滅失の日から1か月以内（第57条）、土地の地目や地積が変わったときの変更登記は変更の日から1か月以内（第37条第1項）、新たに生じた土地などの表題登記は取得の日から1か月以内（第36条）です。正当な理由なくこれらの申請を怠ると、10万円以下の過料の対象になります（第164条。[不動産登記法](${SRC.fudosan})）。`,
            "事務所のページには、この期限を条文と確認した日つきで1行で書き、そのうえで「事務所としてどう受けるか」を書きます。たとえば「解体業者の取壊証明書があれば、滅失登記は◯日ほどで申請します（条件つき）」のように、依頼者が次に何を用意すればいいかまで書くと、AIが「何を持って誰に頼めばいいか」を答えやすくなります。不安をあおる言い方（「過料を取られます」）は避け、「正当な理由なく怠ると、過料の対象になります」と法律の言い方に合わせます。",
          ],
        },
        {
          heading: "筆界と所有権界、筆界特定とADR：境界の言葉を正しく書く",
          paragraphs: [
            `境界の相談では、AIが言葉の違いを取り違えると、依頼者に誤った期待を持たせます。法務局の説明では、筆界は登記された土地の区画を分ける公法上の線で、関係者の合意では変えられず、分筆や合筆の登記によってだけ変わります。所有権界は所有権の範囲の境目（私法上の境界）で、合意で変えられます。通常は一致しますが、一部を売ったあと分筆していない場合などは一致しないことがあります（[法務局：筆界と所有権界](${SRC.hikkaiKai})）。`,
            `筆界特定制度は、筆界特定登記官が外部の専門家の意見をふまえて筆界の位置を示す制度で、土地の所有権がどこまで及ぶかを決めるものではありません。申請の手数料は土地の価額をもとに決まり（法務省の例では、対象の土地の価額の合計が4,000万円なら8,000円）、測量の費用が別にかかる場合があります。結果に納得できない場合は、あとから裁判で争うこともできます（[法務省：筆界特定制度](${SRC.hikkai})）。一方、各地の土地家屋調査士会が運営する境界問題相談センターは、調査士と弁護士が調停人になって話し合いでの解決を目指すADRの窓口です（[日調連：ADR境界問題相談センター](${SRC.adr})）。`,
          ],
          table: {
            head: ["避けたい書き方", "AIにも依頼者にも正しく伝わる書き方"],
            rows: [
              ["「境界トラブルは筆界特定で解決します」", "「筆界特定は、登記された境界（筆界）の位置を法務局が示す制度です。所有権の範囲は決めません。話し合いでの解決は、境界問題相談センター（ADR）も使えます」"],
              ["「境界確定測量で境界が法的に確定します」", "「隣接地の所有者と立会いで境界を確認し、境界標を設置して確認書を取り交わします。合意できない場合は、筆界特定や話し合いの手続きを案内します」"],
              ["「どんな境界問題も必ず解決」", "「当事務所が代理できる手続きは◯と◯です。所有権の範囲を裁判で争う場合は、弁護士を紹介します」"],
            ],
            caption: "書き換えの例です。「境界確定測量」は日常的に使われる言い方で、何をするか（立会い・境界標・確認書）を添えて書くのが安全です。",
          },
        },
        {
          heading: "費用：報酬と実費を分け、条件ごとの例を書く",
          paragraphs: [
            `日調連の報酬ガイドによると、土地家屋調査士の報酬の規定は2003年8月1日に廃止され、報酬は事務所ごとに決められるようになりました。費用は報酬と実費に分かれ、実費には収入印紙・交通費・通信費・境界杭の費用などが入ります。ガイドは2025年度の会員へのアンケートから、条件を決めたモデルの事案ごとの報酬の平均と中央値（税抜）を載せています（[日調連：報酬ガイド](${SRC.feeGuide})、2026年6月1日現在）。主なものの中央値は次のとおりです。`,
          ],
          table: {
            head: ["登記の種類", "報酬の中央値（税抜）", "ガイドが置いている条件（要約）"],
            rows: [
              ["分筆登記", "461,415円", "市街地の宅地264㎡を2筆に分ける。隣接地5筆、道路と隣接する民有地との筆界の確認を行う"],
              ["地積更正登記", "421,000円", "市街地の宅地（更正後180㎡）。隣接地6筆、道路と隣接する民有地との筆界の確認を行う"],
              ["建物表題登記（居宅）", "89,200円", "木造2階建の住宅（1階約104㎡・2階約45㎡）"],
              ["建物滅失登記", "50,000円", "木造2階建の住宅と物置を取り壊した場合"],
            ],
            caption: "日調連の報酬ガイド（2025年度アンケートによる、税抜、実費は含まない）から抜き出し、条件は要約しました。ガイドは全国の目安で、見積もりだけで判断しないよう注意を添えています。",
          },
          after: [
            "AIに「境界の測量はいくら？」と聞かれたとき、AIは全国の目安を答えることはできても、あなたの事務所でいくらかは答えられません。事務所のページには、全国の目安と同じ形で「どんな条件で、報酬がいくらで、何で増えるか」を書きます。分筆なら、土地の面積、分ける筆数、隣接地の数、道路（官民）との境界の確認が要るか、過去の地積測量図があるか、が金額を大きく動かす条件です。",
            "「分筆 ◯万円〜」と最低額だけを書くと、AIは実費や境界の確認を含めた総額と取り違えます。報酬は税込で書き、報酬に含む作業、実費の項目、追加になる条件、見積もりを出す時点を並べます。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。日調連の職務倫理規程は、受任の前に報酬の算定の方法などを説明するよう定めているので（第29条）、ページに書いた内訳はそのまま面談の説明にも使えます。",
          ],
        },
        {
          heading: "期間：日数を約束せず、段階と延びる条件で書く",
          paragraphs: [
            "依頼者がAIに聞く「どのくらいかかる？」は、売却の決済や建築の着工に間に合うかという質問です。境界の確認を伴う測量の期間は、隣接地の数、所有者と連絡が取れるか、道路や水路との境界の確認に役所の手続きが要るかで大きく変わり、全国でまとまった公式の統計は見当たりません（報酬ガイドも期間は載せていません）。そのため、事務所のページには「◯日で完了」と1つの数字を書くより、段階ごとの目安と延びる条件を、事務所の実績の範囲で書きます。",
          ],
          table: {
            head: ["段階", "することと依頼者に頼むこと", "延びる条件（書き方の例）"],
            rows: [
              ["1. 資料の調査", "法務局の地図・地積測量図・登記の記録、役所の道路台帳などを集める", "古い図面しかない、資料と現地が合わない"],
              ["2. 現地の測量", "境界標の確認、現況の測量、資料との照らし合わせ", "天候、現地に入れない区画がある"],
              ["3. 隣接地の立会い", "隣接地の所有者と境界を確認し、確認書を取り交わす", "所有者が遠方・不明、相続登記がされていない、合意できない"],
              ["4. 道路・水路との境界", "役所に境界の確認を申請する", "役所の手続きの期間（自治体ごとに違う）"],
              ["5. 境界標と登記の申請", "境界標を設置し、地積測量図を作って申請する", "法務局の審査、補正"],
            ],
            caption: "段階は一般的な流れの例です。各段階の日数は、事務所の実績の範囲で「◯週間程度（隣接地5筆まで、所有者と連絡が取れる場合）」のように条件つきで書いてください。",
          },
          after: [
            "急ぎの依頼を受けるかどうか、受けるなら追加の費用がかかるかも書きます。報酬ガイドも、費用や作業の時間は現地の状況や相続登記が済んでいるかで変わると注意を添えています。",
          ],
        },
        {
          heading: "担当する調査士：登録と認定を、照合できる形で書く",
          paragraphs: [
            `土地家屋調査士になるには、日調連に備える土地家屋調査士名簿に登録を受ける必要があり（第8条）、調査士会の会員でない人が業務をしたり、土地家屋調査士やまぎらわしい名称を使ったりすることは法律で制限されています（第68条。[土地家屋調査士法](${SRC.law})）。AIや依頼者が照合できるように、所属する調査士の氏名・登録番号・所属する土地家屋調査士会、ADRの代理の認定の有無、土地家屋調査士法人なら正式な名称を書きます。測量の補助をするスタッフがいる場合は、役割を分けて書きます。`,
            `広告では、日調連の職務倫理規程が、虚偽・誇大・品位を欠く内容の広告（第17条）、有利な結果の請け合いや保証（第34条）、依頼者の紹介の対価の受け渡し（第14条）を禁じています（[日調連：土地家屋調査士職務倫理規程](${SRC.ethics})、2025年8月22日施行）。AIは誇張した表現をそのまま事実として繰り返すことがあるので、「地域No.1」「必ず解決」より、件数と数え方、受ける手続きを書くほうが、AIにも規程にも向いています。一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。`,
          ],
          list: [
            "件数：「2025年に当事務所が申請した分筆登記は◯件（申請の件数）」のように、時点と数え方を添え、根拠を残します。",
            "事例：土地の所在地や依頼者が特定されない形で、「隣接地8筆・所有者の1人が遠方」「道路との境界の確認が必要」のような条件と、かかった期間・費用の範囲を書きます。",
            "対応エリア：測量に出向く地域と、出張の費用の扱い。",
            "紹介：司法書士などを紹介する場合、紹介料を受け取らないことを書きます（職務倫理規程 第14条）。",
          ],
        },
        {
          heading: "構造化データ：ProfessionalService と、業務ごとの Service で",
          paragraphs: [
            `schema.orgには、土地家屋調査士や測量の事務所だけのための型はありません。事務所は [ProfessionalService](${SRC.professional}) で出し、分筆登記・建物表題登記・筆界特定の申請の代理などを [Service](${SRC.service}) と Offer で出して、本文の表と同じ事実を渡すのが素直な形です（ProfessionalService には、Service と混同されやすいとして非推奨の注記がありますが、Nurevo の「専門サービス」はこの型を出します。schema-dts 2.1.0で確認）。説明（description）には、権利の登記は司法書士を紹介すること、ADRの認定の有無を書き、AIが業務の範囲を取り違えないようにします。`,
            `Offer の price には事務所の報酬だけを入れ、実費と追加の条件は description に書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの土地家屋調査士事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属する調査士の人数と所属する調査士会、主な業務、権利の登記は司法書士を紹介すること、ADRの認定の有無を1〜2文で書きます。",
            "分筆登記・地積更正登記・建物表題登記・建物滅失登記・地目変更登記・筆界特定の申請の代理などを「サービス」に登録します（最大20件）。名前・価格（報酬だけ）・URL・説明を入れ、説明に報酬に含む作業、実費が別にかかること、追加になる条件を書きます。サービスはllms.txtにも載ります。",
            "「土地家屋調査士と司法書士の違いは？」「境界の測量はどのくらいかかりますか」「隣の人が立会いに来ないときは？」「家を壊したら登記は必要ですか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を費用や業務のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "業務の範囲・費用・期間・境界の争い・所属する調査士のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "受ける業務（表示の登記・測量・筆界特定の代理など）と、司法書士・弁護士などにつなぐ場合が表で分けて書かれ、「登記のことは何でも」のような表現がない。",
            "建物表題・滅失・地目変更などの1か月の申請義務が、条文と確認した日つきで書かれ、あおる言い方をしていない。",
            "筆界と所有権界の違い、筆界特定が所有権の範囲を決めないことが、法務省・法務局のページへのリンクつきで書かれている。",
            "費用が報酬と実費に分けて税込で書かれ、条件ごとの例と、何で増えるか（隣接地の数・道路との境界・資料の有無）がある。",
            "全国の目安を引く場合は、日調連の報酬ガイドの年度・条件・税抜であることを添えている。",
            "期間を1つの数字で約束せず、段階ごとの目安と延びる条件を書いている。",
            "所属する調査士の氏名・登録番号・所属する調査士会、ADRの認定の有無、法人の正式な名称が書かれている。",
            "「No.1」「必ず解決」のような表現がなく、件数には時点と数え方がある。事例から土地や依頼者が特定されない。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（ProfessionalService＋Service、price は報酬だけ）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "広告の書き方を、日調連の職務倫理規程と所属する調査士会の会則で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、依頼者が聞きそうな質問をAIに投げます。「◯◯市 分筆 土地家屋調査士 費用」「◯◯市 建物滅失登記 頼む」「◯◯市 境界 隣とトラブル 相談先」のような、地域と場面を組み合わせた質問で事務所の名前が出るか、出たときに業務の範囲・費用の内訳・期間・担当する調査士を正しく答えているかを見ます。土地家屋調査士が所有権の移転登記もすると答えていたり、筆界特定で所有権の範囲が決まると答えていたり、全国の目安を事務所の料金として答えていたりしたら、どのページの書き方が原因かを探して直します。相続の登記を扱う司法書士の書き方は[司法書士事務所のAI検索対策](/guide/judicial-scrivener-office-ai-search/)も参考になります。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "土地家屋調査士事務所のAI検索対策は、何から始めればいいですか？", a: "まず、受ける業務と司法書士などにつなぐ場合の表、1か月の申請義務、報酬と実費を分けた費用の例、段階ごとの期間と延びる条件、所属する調査士の氏名と登録番号を、事務所のページに書きます。そのあと、同じ事実を構造化データ（ProfessionalService＋Service）とllms.txtに出します。" },
        { q: "土地家屋調査士と司法書士の違いは、どう書けばAIに伝わりますか？", a: "場面ごとの表で書きます。たとえば「土地を分けて売る」なら、境界の確認・測量と分筆登記は土地家屋調査士、売った部分の所有権の移転登記は司法書士、のように分けます。「登記のことは何でも」とまとめて書くと、AIが業務の範囲を取り違えます。" },
        { q: "境界の測量の費用は、ページに書いたほうがいいですか？", a: "書いたほうが、AIが事務所の費用として答えやすくなります。報酬と実費を分け、土地の面積・隣接地の数・道路との境界の確認の有無など、金額を動かす条件と一緒に書きます。全国の目安を引く場合は、日調連の報酬ガイドの年度と条件、税抜であることを添えます。" },
        { q: "筆界特定とADRの違いは、なぜ書く必要があるのですか？", a: "筆界特定は登記された境界（筆界）の位置を法務局が示す制度で、所有権の範囲は決めません。ADRは話し合いでの解決を目指す手続きです。違いを書かないと、AIが「筆界特定で境界トラブルが解決する」と答え、依頼者に誤った期待を持たせることがあります。" },
        { q: "期間は「◯日で完了」と書いてもいいですか？", a: "1つの数字で約束するより、資料の調査・測量・立会い・道路との境界・申請の段階ごとの目安を、隣接地の数などの条件つきで書くほうが正確です。所有者と連絡が取れない場合や、役所の手続きで延びる場合も書いておきます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、業務の範囲・費用・期間・担当する調査士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで分筆登記などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Land Surveyors: Scope, Costs and Timelines | Nurevo",
      description: "AEO for land surveying offices: separate your work from other professions, state filing deadlines, explain boundary terms, and show fees, timelines and licensed staff.",
      h1: "AI search for land surveyor offices: getting AI to read your scope, costs, timelines and boundary terms correctly",
      lead: "AI search optimization (AEO) for a land surveying office comes down to writing, with conditions, \"what you can be hired for and what belongs to another profession, what it costs in total, how long it takes and what makes it longer\". People who ask an AI \"I want to split my land. Who do I hire?\" or \"How much does a boundary survey cost?\" want to know whom to call and what to expect more than they want an office profile. Write those facts alongside the official government and professional-body information, and publish the same facts in structured data and llms.txt, so AI is less likely to confuse you with a conveyancer or a general survey firm.",
      intro: [
        "Written December 7, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's land and house surveyors (tochi kaoku chosashi), the licensed professionals who survey boundaries and file the descriptive part of the land register, and the rules that apply to them. We checked the Ministry of Justice and Legal Affairs Bureau pages, the fee guide and code of conduct of the Japan Federation of Land and House Investigators' Associations, the relevant statutes and the top-ranking articles cited here on December 7, 2026. The page structure applies to land surveying offices anywhere; check the rules of your own jurisdiction and licensing board.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a surveyor: six facts",
          paragraphs: [
            "Most people who hire a land surveyor are selling, splitting or inheriting land, have built or demolished a building, or are in a boundary disagreement with a neighbour. Many do not know the name of the profession, so their first question to AI is who to hire. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Who to hire", "\"I want to split my lot. Do I need a surveyor or a conveyancer?\"", "What you handle (survey and descriptive registration) and that ownership transfers go to another professional"],
              ["Duties and deadlines", "\"Do I have to register that I demolished my house? By when?\"", "Filing duties for building registration, removal and land use changes, and how you take that work"],
              ["Total cost", "\"What does a boundary survey and lot split cost in total?\"", "Fee and other costs, and what raises them (number of neighbours, site meetings, road boundaries)"],
              ["Timeline", "\"Will it be done before closing? How long does it take?\"", "Stages from request to completion, what makes it longer, rush work"],
              ["Boundary dispute", "\"My neighbour disagrees with the line. What now?\"", "Registered boundary versus ownership line, official determination versus mediation, when to involve a lawyer"],
              ["Who does the work", "\"Is this surveyor licensed?\"", "Names, registration numbers and association of your surveyors, any mediation certification"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 7, 2026 we picked 14 top-ranking Japanese and English articles for queries such as "land surveyor AI search optimization", "SEO for land surveyors" and their Japanese equivalents, and read 13 (one redirected to another page). Only one, a Japanese article by [Uravation](${SRC.uravation}) (September 9, 2026), clearly covers AI search for land surveyors. It explains well how AI confuses surveyors with other professions, cites filing deadlines with statute numbers and defines the registered boundary. It has no cost figures or breakdowns, no way of writing timelines, no structured data code, no WordPress steps, no way of checking AI answers, and does not mention the profession's code of conduct.`,
            `In English, [Clicks Geek](${SRC.clicksgeek}) (updated December 5, 2026) usefully recommends a page per survey type and writing turnaround for buyers who need to close on time, but most of its numbers have no source and it barely touches AI search. [Texta](${SRC.texta}) is a templated page with the industry name swapped in, and the [RICS Property Journal](${SRC.rics}) piece (January 19, 2024) covers classic SEO basics. The Japanese marketing articles ([Kyakukuru](${SRC.kyakukuru}), [Hikaku Biz](${SRC.hikakubiz}), [Sungrove](${SRC.sungrove})) are traditional SEO, map and ad advice. This guide adds a scope table, filing deadlines, how to word boundary terms and dispute procedures, fees written against the national fee guide, timelines written as stages, wording that fits the code of conduct, structured data, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "Scope of work: what you do, what you don't, and where you refer",
          paragraphs: [
            `Japan's Land and House Surveyor Act lists the surveyor's work as the research and surveying needed for the descriptive part of the land register, filing those registrations for clients and preparing the documents, acting in the official boundary determination procedure, and advising on these (Article 3(1)). Acting for a client in boundary mediation (ADR) is limited to surveyors who completed training and were certified by the Minister of Justice, and only in cases taken jointly with a lawyer (Article 3(2); [the Act](${SRC.law}), [Ministry of Justice: surveyors' work](${SRC.work})).`,
            "AI most often gets this wrong where a descriptive registration and a rights registration (ownership transfer, mortgage) follow one another, such as splitting a lot to sell part of it or registering a new house. Rights registrations belong to a different profession, so if your page says \"we handle all registrations\", AI may tell people you can transfer ownership. Separate what you do and where you refer in a table.",
          ],
          table: {
            head: ["Situation", "What the land surveyor does", "Referred to another professional"],
            rows: [
              ["Split a lot and sell part", "Boundary confirmation and survey, survey plan, lot split filing", "Ownership transfer of the sold part (judicial scrivener in Japan)"],
              ["Built a new house", "Building survey, building title registration", "Ownership and mortgage registration (judicial scrivener)"],
              ["Demolished a house", "Building removal registration", "(usually none)"],
              ["Unclear or disputed boundary", "Records research, survey, site meetings, applying to the official boundary determination, mediation as a certified surveyor jointly with a lawyer", "A lawyer if ownership is fought in court"],
              ["Hand inherited land over to the state", "Advice and survey where the boundary is unclear", "The application itself is prepared by a lawyer, judicial scrivener or administrative scrivener"],
              ["Survey for construction or development", "(whether you take survey-only work is your policy)", "Public surveys may belong to registered survey firms"],
            ],
            caption: "The last row depends on your office; rewrite it to match how you work.",
          },
          after: [
            `For handing inherited land over to the state, the Ministry of Justice says the application may be prepared on someone's behalf only by a lawyer, judicial scrivener or administrative scrivener, and suggests consulting a land surveyor first if the boundary is unclear ([Ministry of Justice](${SRC.kokko})).`,
          ],
        },
        {
          heading: "One-month filing duties: state the deadline with the statute",
          paragraphs: [
            `Japan's Real Property Registration Act requires some descriptive registrations: a new building within one month of acquiring ownership (Article 47(1)), a demolished building within one month of its removal (Article 57), a change of land category or area within one month of the change (Article 37(1)), and newly created land within one month of acquisition (Article 36). Failing to apply without good reason can lead to a non-criminal fine of up to 100,000 yen (Article 164; [the Act](${SRC.fudosan})).`,
            "On your pages, state the deadline in one line with the article and the date you checked it, then say how you take the work, for example \"with the demolition contractor's certificate, we file a removal within about ◯ days (conditions apply)\". Saying what the client should bring helps AI answer \"what do I need and who do I call\". Avoid scare wording; follow the law's wording: \"failing to apply without good reason can lead to a fine\".",
          ],
        },
        {
          heading: "Registered boundary versus ownership line: get the words right",
          paragraphs: [
            `When AI mixes up boundary terms, clients form the wrong expectations. The Legal Affairs Bureau explains that the registered boundary (hikkai) is a public-law line dividing registered parcels; owners cannot change it by agreement, only by registering a split or merger. The ownership line is a private-law line that owners can change by agreement. They usually coincide, but not always, for example after part of a lot is sold without a split ([Legal Affairs Bureau](${SRC.hikkaiKai})).`,
            `In the official boundary determination procedure, a registrar shows where the registered boundary lies after hearing outside experts. It does not decide how far ownership extends. The fee depends on the land value (the ministry's example: 8,000 yen for land worth 40 million yen in total), survey costs may be extra, and the result can still be challenged in court ([Ministry of Justice](${SRC.hikkai})). Separately, the boundary dispute centres run by each prefectural surveyors' association offer mediation with a surveyor and a lawyer as mediators ([Japan Federation: ADR centres](${SRC.adr})).`,
          ],
          table: {
            head: ["Wording to avoid", "Wording that AI and clients read correctly"],
            rows: [
              ["\"We resolve boundary disputes through official determination\"", "\"Official boundary determination shows where the registered boundary lies. It does not decide ownership. Mediation through the boundary dispute centre is another option.\""],
              ["\"A boundary survey makes your boundary legally final\"", "\"We confirm the line with neighbouring owners on site, set markers and exchange signed confirmations. If no agreement is reached, we explain determination and mediation.\""],
              ["\"We solve any boundary problem\"", "\"We can act for you in ◯ and ◯. If ownership is to be fought in court, we refer you to a lawyer.\""],
            ],
            caption: "Rewrite examples. \"Boundary survey\" is everyday wording; say what it involves (site meetings, markers, confirmations) to stay accurate.",
          },
        },
        {
          heading: "Costs: separate the fee from other costs and give examples by condition",
          paragraphs: [
            `According to the fee guide of the Japan Federation of Land and House Investigators' Associations, the fixed fee schedule was abolished on August 1, 2003, and each office now sets its own fees. Costs split into the fee and other costs such as revenue stamps, travel, communication and boundary markers. From a 2025 member survey, the guide lists the mean and median fee (excluding tax) for model cases with fixed conditions ([fee guide](${SRC.feeGuide}), as of June 1, 2026). The medians for the main items are:`,
          ],
          table: {
            head: ["Registration", "Median fee (excl. tax)", "Conditions in the guide (summary)"],
            rows: [
              ["Lot split", "461,415 yen", "Urban residential lot of 264 m² split in two; five neighbouring lots; boundary confirmed with the road and neighbouring private land"],
              ["Area correction", "421,000 yen", "Urban residential lot (180 m² after correction); six neighbouring lots; boundary confirmed with the road and neighbouring private land"],
              ["Building title (house)", "89,200 yen", "Two-storey timber house (about 104 m² and 45 m²)"],
              ["Building removal", "50,000 yen", "Demolished two-storey timber house and shed"],
            ],
            caption: "Taken from the Federation's fee guide (2025 survey, excluding tax and other costs); conditions summarised. The guide presents these as national reference points and warns against deciding on an estimate alone.",
          },
          after: [
            "If someone asks AI what a boundary survey costs, it can give a national reference point but cannot know your price. Write your own fees in the same shape: under what conditions, what the fee is, and what raises it. For a lot split, the things that move the price most are lot size, number of new lots, number of neighbours, whether a road or public boundary must be confirmed, and whether an earlier survey plan exists.",
            "A bare \"lot split from ¥◯\" invites AI to confuse your minimum with the full cost. Show the fee including tax, what it covers, the other costs, what costs extra, and when you give a quote. For pricing pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/). The code of conduct requires explaining how the fee is calculated before accepting a case (Article 29), so the breakdown on your page doubles as that explanation.",
          ],
        },
        {
          heading: "Timelines: no single promise; write stages and what slows them",
          paragraphs: [
            "\"How long will it take?\" usually means \"will it be done before closing or before building starts?\". A survey with boundary confirmation depends on how many neighbours there are, whether they can be reached, and whether a road or waterway boundary needs a municipal procedure. We found no official national figures (the fee guide gives none). So rather than one number, give a typical range per stage from your own track record, with conditions.",
          ],
          table: {
            head: ["Stage", "What happens, what the client provides", "What slows it (examples)"],
            rows: [
              ["1. Records research", "Collect registry maps, survey plans and records, and municipal road ledgers", "Only old plans exist; records and site do not match"],
              ["2. Field survey", "Check markers, survey the site, compare with records", "Weather; parts of the site are inaccessible"],
              ["3. Neighbour meetings", "Confirm the line with neighbouring owners and exchange confirmations", "Owners far away or unknown, unregistered inheritance, no agreement"],
              ["4. Road and waterway boundaries", "Apply to the municipality for confirmation", "The municipality's own processing time"],
              ["5. Markers and filing", "Set markers, prepare the survey plan, file", "Registry review and corrections"],
            ],
            caption: "A typical sequence. Write each stage's duration from your own record with conditions, for example \"about ◯ weeks (up to five neighbours, all reachable)\".",
          },
          after: [
            "Say whether you take rush work and whether it costs more. The fee guide also notes that cost and working time vary with site conditions and with whether inheritance registrations are complete.",
          ],
        },
        {
          heading: "Who does the work: licensing that can be checked",
          paragraphs: [
            `In Japan a land surveyor must be entered on the register kept by the national federation (Article 8), and non-members are restricted from doing the work or using the title (Article 68; [the Act](${SRC.law})). So that AI and clients can check, list each surveyor's name, registration number, association and any mediation certification, and the legal name of the firm if it is a surveyor corporation. Show survey assistants' roles separately.`,
            `The Federation's code of conduct forbids false, exaggerated or undignified advertising (Article 17), promising or guaranteeing a favourable result (Article 34), and giving or receiving payment for referrals (Article 14) ([code of conduct](${SRC.ethics}), in force since August 22, 2025). AI may repeat exaggerations as fact, so counts with a method and a list of the procedures you take suit both AI and the rules better than \"No. 1 in the area\". For individual profiles, see [AI search for person profile pages](/guide/person-profile-page-ai-search/).`,
          ],
          list: [
            "Counts: \"In 2025 we filed ◯ lot splits (counted by filing)\", with the period and method, and keep the evidence.",
            "Cases: without identifying the land or the client, give conditions such as \"eight neighbouring lots, one owner overseas\" or \"road boundary needed\", with the time and cost range.",
            "Area: where you travel to survey, and how travel is charged.",
            "Referrals: if you refer clients to other professionals, say you take no referral fee.",
          ],
        },
        {
          heading: "Structured data: ProfessionalService plus a Service per type of work",
          paragraphs: [
            `schema.org has no type just for land surveyors. A natural shape is the office as [ProfessionalService](${SRC.professional}) and each type of work (lot split, building title registration, applying for boundary determination) as [Service](${SRC.service}) with an Offer, carrying the same facts as your page. (ProfessionalService carries a note discouraging it because it is easily confused with Service, but Nurevo's "Professional services" option publishes this type; checked in schema-dts 2.1.0.) In the description, say which registrations you refer elsewhere and whether anyone is certified for mediation, so AI does not misread your scope.`,
            `Put only your fee in the Offer price and describe other costs and extra conditions in the description. Google says no special structured data is needed for AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). The amounts below are examples, not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress surveyor site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Professional services\" (licensed professionals, accountants, agencies, construction and repair). The type becomes ProfessionalService.",
            "Enter your name, address, phone and hours exactly as in your Google Business Profile. In the description, state how many surveyors you have and their association, your main work, which registrations you refer elsewhere, and any mediation certification, in one or two sentences.",
            "Add lot splits, area corrections, building title and removal registrations, land category changes and boundary determination applications as Services (up to 20). Give each a name, price (your fee only), URL and description listing what the fee covers, that other costs are extra, and what costs more. Services also appear in llms.txt.",
            "Add answers to \"What is the difference between a surveyor and a conveyancer?\", \"How long does a boundary survey take?\", \"What if a neighbour won't attend?\" and \"Do I have to register a demolition?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your cost or services page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To group the scope, cost, timeline, dispute and staff pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the check on the AEO score screen, and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same items apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "What you do (survey, descriptive registration, boundary determination) and where you refer (rights registration, lawsuits) are separated in a table, with no \"we handle all registrations\".",
            "The one-month filing duties are stated with the article and the date checked, without scare wording.",
            "The difference between the registered boundary and the ownership line, and that official determination does not decide ownership, are stated with links to the official pages.",
            "Costs are split into fee and other costs, including tax, with examples by condition and what raises them.",
            "Any national reference point names the fee guide's survey year, conditions and that it excludes tax.",
            "Timelines are given per stage with conditions, not as one promised number.",
            "Each surveyor's name, registration number, association, any mediation certification, and the firm's legal name are listed.",
            "No \"No. 1\" or \"guaranteed\"; counts carry a period and method; cases do not identify land or clients.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (ProfessionalService + Service, price = fee only) matches the page. [What is llms.txt?](/guide/llms-txt/)",
            "Your advertising wording has been checked against the code of conduct and your association's rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions clients would ask: \"lot split surveyor cost Example City\", \"register house demolition Example City\", \"boundary dispute with neighbour who to contact Example City\". Check whether your office appears and, if it does, whether the scope, cost breakdown, timeline and surveyors are right. If AI says you also transfer ownership, says official determination decides ownership, or quotes the national reference point as your price, find which page caused it and fix that. For the conveyancing side, see [AI search for property registration offices](/guide/judicial-scrivener-office-ai-search/).",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a land surveying office start with AI search?", a: "Put on your pages a table of what you do and where you refer, the filing deadlines, fees split from other costs with examples, timelines by stage with what slows them, and each surveyor's name and registration number. Then publish the same facts in structured data (ProfessionalService + Service) and llms.txt." },
        { q: "How do we explain the difference from a conveyancer so AI gets it right?", a: "Use a table by situation. For \"split a lot and sell part\", the boundary survey and lot split are the surveyor's work and the ownership transfer goes to the conveyancer. A line like \"we handle all registrations\" leads AI to misstate your scope." },
        { q: "Should we publish boundary survey prices?", a: "Yes, it makes it easier for AI to quote your price rather than a guess. Separate the fee from other costs and state the conditions that move it, such as lot size, number of neighbours and whether a road boundary must be confirmed. If you cite a national reference point, give its source, survey year, conditions and tax basis." },
        { q: "Why explain official boundary determination versus mediation?", a: "Official determination shows where the registered boundary lies and does not decide ownership; mediation aims at an agreement. Without that distinction, AI may tell people that determination settles their dispute, which sets the wrong expectation." },
        { q: "Can we write \"completed in ◯ days\"?", a: "A range per stage (records, field survey, neighbour meetings, road boundary, filing), with conditions such as the number of neighbours, is more accurate than one promised number. Also say what happens when owners cannot be reached or a municipal procedure takes longer." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our office?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your scope, costs, timelines and licensed surveyors in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your survey and registration services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
