// Content page (industry): AI search (AEO) for 社会保険労務士 (labor and social
// security attorney, "sharoushi") offices. Angle: the facts an employer settles
// before contacting an office - how the monthly advisory fee is set (usually by
// headcount) and which procedures / payroll / rules work it includes, how
// subsidy (助成金) work is scoped and paid (retainer, success fee, what happens if
// not granted) and the legal boundaries around it (社労士法 第15条・第27条, MHLW
// warning leaflet), labour disputes and who may act as representative
// (特定社会保険労務士, 第2条第2項), and registration that can be checked
// (名簿 at 全国社会保険労務士会連合会, 第14条の2・14条の3, 名称 第26条). Separate from
// tax-accountant-office-ai-search (tax), agency-regulated-industry-clients-ai-
// search (agency side), pricing-page-ai-search, person-profile-page-ai-search and
// faq-page-ai-search (linked, not repeated).
//
// Written 2026-12-05 8時 (JST).
//
// Nurevo facts (plugin source, as used in tax-accountant-office-ai-search):
// setup wizard "Professional services" (ja: 専門サービス) sets ProfessionalService;
// the "Business type (schema.org type)" setting is free text published as is.
// Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-05):
// - 社会保険労務士法 (MHLW 法令等データベース, dataId=84020000, reflects 令和7年
//   法律第77号): 第2条第1項 1号 申請書等の作成, 1号の2 提出の手続の代行, 1号の3 事務
//   代理, 1号の4-6 紛争解決手続代理, 2号 帳簿書類の作成, 3号 相談・指導; 第2条第2項
//   紛争解決手続代理業務 only by 特定社会保険労務士; 第14条の2 名簿登録, 第14条の3
//   名簿 kept and registered by 連合会; 第14条の11の3 付記; 第15条 no instruction
//   for unlawful acts (第32条: up to 3 years / 2M yen); 第26条 name restriction;
//   第27条 non-社労士 may not do 1号-2号 for pay as business (第32条の2: up to 1
//   year / 1M yen). "1号業務" etc. are customary names, not in the statute.
// - MHLW leaflet 「助成金に関する勧誘にご注意ください」 (001316327.pdf, LL310401保05,
//   undated): employer is held liable even when a consultant or agent did the
//   fraud; 社労士・代理人 can also be liable; MHLW/労働局 never commission
//   solicitors; consequences: repay, name published in principle, 5 years barred.
// - MHLW 懲戒処分事案 page (as of 令和8年10月27日): 失格5, 業務停止24; publication
//   periods 戒告1年, 業務停止 2 years after end, 失格・解散 5 years; examples incl.
//   false applications for benefits.
// - 連合会 ADR slide deck (MHLW 001431679.pdf, 2015): 特定社労士制度 from 2007-04-01.
// - schema-dts 2.1.0: ProfessionalService "deprecated due to confusion with
//   Service" for local businesses; LegalService "legally-oriented services, advice
//   and representation, e.g. law firms". No sharoushi-specific type.
// - Google "AI features and your website" (as in earlier articles, updated
//   2025-12-10): no special markup; structured data must match visible text.
// Top articles read 2026-12-05: uravation 社労士事務所のLLMO (2026-08-28), jinrai
// 税理士・社労士のLLMO (2026-05-29, upd 12-03), jinrai 士業のGEO (2026-04-28, upd
// 12-03), uravation 社労士のAI活用 (2026-05-12, upd 09-12; about using AI at work,
// not search); The Rank Masters payroll bureaus, Texta payroll services (undated),
// WSI (2026-08-12), Intuit Tax Pro Center (2025-08-20), AnswerManiac HR & payroll
// software (2026-02-21). stellagent redirected to another host (not read).
// Not stated (not verified): number of registered 社労士, typical fee levels,
// 社労士会 advertising rules (not read - article says check your own 社労士会),
// filing periods of 年度更新 / 算定基礎届, which subsidies fall under which law.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  law: "https://www.mhlw.go.jp/web/t_doc?dataId=84020000",
  leaflet: "https://www.mhlw.go.jp/content/11600000/001316327.pdf",
  discipline: "https://www.mhlw.go.jp/bunya/roudoukijun/shahorou-tyoukai",
  adr: "https://www.mhlw.go.jp/content/11201250/001431679.pdf",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  legal: "https://schema.org/LegalService",
  uravation: "https://uravation.com/llmo/sharoshi-jimusho-llmo-taisaku/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/29/tax-accountant-llmo-advisory-contract/",
  jinraiGeo: "https://jinrai.co.jp/blog/2026/04/28/geo-shigyou-zeirishi-sharoushi/",
  rankMasters: "https://www.therankmasters.com/industries/b2b-services/payroll-services",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/business-and-professional-services/payroll-services",
  wsi: "https://www.wsiworld.com/blog/how-to-get-your-business-recommended-by-chatgpt",
  intuit: "https://accountants.intuit.com/taxprocenter/practice-management/will-chatgpt-recommend-your-firm/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.jp/#organization",
      "name": "例社会保険労務士事務所（例）",
      "description": "◯◯市の社会保険労務士事務所です。所属社労士2名（うち特定社会保険労務士1名、◯◯県社会保険労務士会）。従業員5〜100人の会社の手続き・給与計算・就業規則と、雇用関係助成金の申請を受けています。電子申請に対応し、面談は事務所かオンライン。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "◯◯県",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "労務顧問（手続き代行と相談、従業員10人未満）",
      "serviceType": "労務顧問",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "22000",
        "priceCurrency": "JPY",
        "description": "従業員10人未満の会社の月額（税込）。社会保険・労働保険の資格の取得・喪失などの手続きと、メール・オンラインでの労務相談を含みます。給与計算と就業規則の作成は別料金。"
      }
    },
    {
      "@type": "Service",
      "name": "雇用関係助成金の申請（スポット）",
      "serviceType": "助成金申請",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "33000",
        "priceCurrency": "JPY",
        "description": "着手金（税込）。支給が決まった場合に、支給額の◯%を成功報酬としていただきます。不支給の場合、着手金はお返ししません。要件の確認の結果、申請をお勧めしない場合があります。"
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
      "name": "Example HR & Payroll Compliance",
      "description": "Employment and social insurance compliance office in Example City. Two registered practitioners, one of them accredited to represent clients in labour dispute mediation. Filings, payroll and work rules for companies with 5 to 100 staff, and government employment subsidy applications. Online filing; meetings at the office or online.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "Example State",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Monthly HR retainer (filings and advice, under 10 staff)",
      "serviceType": "HR compliance retainer",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "180",
        "priceCurrency": "USD",
        "description": "Monthly fee for companies with fewer than 10 staff. Includes joiner and leaver filings for social and labour insurance and HR questions by email or online. Payroll and drafting work rules are extra."
      }
    },
    {
      "@type": "Service",
      "name": "Employment subsidy application (one-off)",
      "serviceType": "Subsidy application",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "250",
        "priceCurrency": "USD",
        "description": "Upfront fee. If the subsidy is granted, a success fee of X% of the amount paid. The upfront fee is not refunded if the application is refused. After checking eligibility we may advise you not to apply."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 顧問料・助成金・担当する社労士のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 報酬と業務の範囲';
    $lines[] = '';
    $lines[] = '- [顧問料の決まり方（従業員数）と含まれる業務](https://example.jp/fees/)';
    $lines[] = '- [助成金の申請：受ける範囲・報酬・不支給の場合](https://example.jp/subsidy/)';
    $lines[] = '- [所属する社会保険労務士と登録番号](https://example.jp/staff/)';
    $lines[] = '- [新規のご依頼の受付と流れ](https://example.jp/flow/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the fee, subsidy and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Fees and scope of work';
    $lines[] = '';
    $lines[] = '- [How the monthly fee is set (by headcount) and what it covers](https://example.com/fees/)';
    $lines[] = '- [Subsidy applications: scope, fees and what happens if refused](https://example.com/subsidy/)';
    $lines[] = '- [Our registered practitioners](https://example.com/staff/)';
    $lines[] = '- [Taking on new clients, and how it works](https://example.com/flow/)';
    return $lines;
});`;

export default {
  slug: "labor-social-security-attorney-ai-search",
  targetQueries: [
    "社労士事務所 AI検索対策",
    "社会保険労務士 LLMO",
    "社労士 ChatGPT 集客",
    "HR consultant AI search optimization",
    "payroll services ChatGPT visibility",
    "ProfessionalService schema HR firm",
  ],
  related: ["tax-accountant-office-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "faq-page-ai-search", "agency-regulated-industry-clients-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "社労士事務所のAI検索対策：顧問料・助成金・担当者をAIに | Nurevo",
      description: "社会保険労務士事務所のAI検索対策。従業員数で決まる顧問料と含まれる業務、助成金の申請の範囲と成功報酬、労務トラブルの対応、登録している社労士を、社労士法の範囲でAIに正しく読ませる書き方と構造化データ・WordPressの手順。",
      h1: "社労士事務所のAI検索対策：顧問料・助成金・担当する社労士をAIに正しく読ませる手順",
      lead: "社会保険労務士（社労士）事務所のAI検索対策（AEO）でいちばん大事なのは、「うちの従業員数だと月いくらで、どの手続きまでやってもらえて、助成金はどういう条件で頼めて、誰が担当するのか」を、事務所のページに条件つきで書くことです。AIに「◯◯市で助成金に詳しい社労士は？」「顧問料に給与計算は含まれる？」と聞く経営者は、事務所の理念よりも、報酬の決まり方・業務の範囲・助成金の扱い・登録している社労士を知りたがっています。これを社会保険労務士法の範囲で書き、同じ事実を構造化データとllms.txtにも出すと、AIが事務所の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月5日（JST）。社会保険労務士法と厚生労働省の資料、本文で取り上げた上位記事は、リンク先で2026年12月5日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。広告の書き方は、所属する社会保険労務士会の会則・規程で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "社労士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "社労士への依頼は、従業員数・頼む業務（手続きだけか、給与計算や就業規則までか）・助成金を使うかで、内容も報酬も大きく変わります。そのため、AIへの質問は「おすすめの社労士は？」から、すぐに「うちの場合はいくらで、何をしてもらえるか」に移ります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["顧問料", "「従業員15人の会社だと社労士の顧問料はいくら？」", "月額の決まり方（従業員数の段階）、含まれる業務、年1回の手続きが別料金か"],
              ["業務の範囲", "「顧問料に給与計算や就業規則の作成は含まれる？」", "含まれる業務と別料金の業務の一覧、スポットで受ける業務"],
              ["助成金", "「キャリアアップ助成金の申請を頼める？報酬は？」", "受ける助成金の種類、着手金と成功報酬、不支給のときの扱い、受けない場合"],
              ["労務トラブル", "「残業代を請求されたら社労士に相談できる？」", "相談・指導の範囲、特定社会保険労務士がいるか、弁護士につなぐ場合"],
              ["地域と方法", "「電子申請に対応していて全国対応の社労士は？」", "対応エリア、電子申請・クラウド給与ソフトへの対応、面談の方法"],
              ["誰が担当するか", "「この事務所の社労士は登録している？」", "所属社労士の氏名・登録番号・所属社労士会、法人の名称、特定の付記の有無"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月5日に、「社労士事務所 AI検索対策」「社労士 LLMO」「HR consultant AI search」などで上位の記事を、日本語と英語で10本選び、9本を読みました（1本は別のサイトに転送され、読んでいません）。日本語でいちばん近い[uravationの社労士事務所の記事](${SRC.uravation})（2026年8月28日）は、助成金の申請代行の範囲を先に書く、登録番号と所属会を照合できるようにする、といった考え方がよくまとまっています。一方で、助成金の報酬は書く項目を挙げるだけで文例がなく、構造化データのコードとWordPressの手順、社会保険労務士法の条文への言及はありません。[仁頼の税理士・社労士の記事](${SRC.jinrai})と[士業のGEOの記事](${SRC.jinraiGeo})（どちらも2026年12月3日更新）は、型の名前やプロパティを挙げていますが、コードはなく、統計の多くに出典がありません。`,
            `英語では、給与計算の代行会社向けの[The Rank Masters](${SRC.rankMasters})が、質問の一覧を毎月AIで確かめ、競合と比べるという測り方を具体的に書いていますが、ページの書き方や構造化データはありません。[Texta](${SRC.texta})、[WSI](${SRC.wsi})（2026年8月12日）、[Intuit Tax Pro Center](${SRC.intuit})（2025年8月20日）は一般論で、報酬の書き方やコードはありません。この記事では、顧問料の決まり方と業務の範囲の表、助成金の報酬の文例と書いてはいけない言い方、社労士法の条文に沿った「誰が何をできるか」、構造化データのJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "顧問料：「従業員数で何が変わり、何が含まれるか」を表にする",
          paragraphs: [
            "社労士の顧問料は、従業員数の段階で月額を分ける事務所が多く、さらに給与計算や就業規則の作成を含むかどうかで総額が変わります。「顧問料 月◯円〜」の最低額だけでは、AIは「従業員15人なら」という質問に答えられません。金額を決める要素と、含まれる業務・別料金の業務を表にします。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["月額の決まり方", "金額を決める要素と区切り", "従業員10人未満／30人未満／50人未満／それ以上の4段階。パート・アルバイトも人数に含むかを明記"],
              ["含まれる業務", "月額に含まれるもの", "社会保険・労働保険の資格の取得・喪失の手続き、メール・オンラインでの労務相談、法改正の案内"],
              ["年1回の手続き", "毎年の手続きが月額に含まれるか", "労働保険の年度更新・社会保険の算定基礎届は月額に含む（または、月額の◯か月分を別にいただく）"],
              ["別料金", "給与計算・就業規則・スポットの手続き", "給与計算は1人あたり月◯円＋基本料。就業規則の作成・変更、36協定の作成は別表"],
              ["使えるソフト", "電子申請・給与ソフトへの対応", "電子申請に対応。クラウド給与ソフト2種に対応し、お客様のアカウントで作業"],
              ["総額の例", "よくある条件の年間の合計", "従業員15人・給与計算を含む：月額33,000円＋給与計算16,500円＝月49,500円（税込）"],
            ],
            caption: "金額・区切りは書き方の例です。相場を示すものではありません。実際の条件を書いてください。",
          },
          after: [
            `報酬は税込で書き、最初の相談が無料かどうか、顧問契約の最低期間と解約の方法も書きます。「業界最安」のような言い方より、条件と根拠で書くほうがAIには使いやすく、規程の上でも安全です。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "助成金：受ける範囲・報酬・不支給のときを、先に書く",
          paragraphs: [
            "助成金は、社労士事務所がAIに聞かれやすい一方で、いちばん書き方に注意が要る業務です。AIは「◯◯助成金をもらうには？」「申請を代行してくれる社労士は？」という質問に、事務所のページの言葉をそのまま使って答えることがあります。「必ずもらえる」と書いてあれば、AIもそう答えてしまいます。",
            `社会保険労務士法は、社労士または社労士法人でない者が、報酬を得て、労働社会保険諸法令に基づく申請書等の作成や提出の代行など（第2条第1項第1号から第2号までの事務）を業として行うことを禁じています（第27条）。また、社労士が不正に給付を受けることなどを指示したり相談に応じたりすることも禁じ、違反には3年以下の拘禁刑または200万円以下の罰金があります（第15条・第32条、[社会保険労務士法](${SRC.law})）。`,
            `厚生労働省・労働局などの注意喚起のチラシ（[助成金に関する勧誘にご注意ください](${SRC.leaflet})）は、コンサルタントや申請代理人の指南で虚偽の申請をした場合でも、事業主が不正受給を問われること、不正受給と判断されると助成金の返還を求められ、事業主名が原則として公表され、5年間助成金を受けられなくなることを書いています。厚生労働省や労働局が特定の事業者に勧誘を委託することはない、とも書かれています。社労士のページには、このような事実を踏まえた、受ける範囲と条件を書きます。`,
          ],
          list: [
            "受ける助成金：扱っている助成金の名前と、扱っていないもの。年度で制度が変わるため、ページの更新日を入れます。",
            "最初にすること：要件の確認（就業規則・雇用契約・出勤簿などがそろっているか）と、その結果、申請を勧めない場合があること。",
            "報酬：着手金の額、成功報酬の率と発生する時点（支給決定のとき／入金のとき）、不支給のときに着手金を返すかどうか。",
            "顧問先との関係：顧問先だけが対象か、スポットでも受けるか。顧問先の割引があるか。",
            "事業主の役割：申請書の内容の責任は事業主にもあること、計画の期間中に必要な記録。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも法令にも向いた書き方"],
            rows: [
              ["「助成金が必ずもらえます」", "「最初に要件を確認し、受給の見込みがない場合は申請をお勧めしません」"],
              ["「受給率100％」", "「2026年度に当事務所が申請した◯件のうち◯件が支給決定（2026年11月時点）」（数え方と時点つき、根拠を残す）"],
              ["「完全成功報酬・リスクゼロ」", "「着手金33,000円（税込）、支給決定のときに支給額の◯％。不支給の場合、着手金はお返ししません」"],
              ["「国の認定パートナー」", "（根拠のない肩書きは書かない。登録している社労士であることと登録番号を書く）"],
            ],
            caption: "書き換えの例です。金額・率・件数は例で、所属する社労士会の規程に合っているかはご自身で確かめてください。",
          },
        },
        {
          heading: "労務トラブル：相談できる範囲と、特定社会保険労務士かどうかを書く",
          paragraphs: [
            `社労士の業務には、労務管理などの相談・指導（第2条第1項第3号）が含まれます。個別の労働紛争のあっせんなどで当事者の代理をする紛争解決手続代理業務は、紛争解決手続代理業務試験に合格し、その付記を受けた特定社会保険労務士だけができます（第2条第2項、[社会保険労務士法](${SRC.law})）。特定社会保険労務士の制度は2007年4月1日から始まっています（[全国社会保険労務士会連合会の資料](${SRC.adr})）。`,
            "「労務トラブルに強い」とだけ書くと、AIは事務所が何をどこまでできるかを答えられません。ページには、相談・指導として受けること（就業規則の見直し、問題社員への対応の相談など）、所属社労士のうち特定社会保険労務士は誰か、あっせんの代理を受けるか、訴訟など社労士の業務の外になる場合は弁護士に紹介すること、を分けて書きます。",
          ],
        },
        {
          heading: "担当する社労士：登録していることを、照合できる形で書く",
          paragraphs: [
            `社会保険労務士になるには、全国社会保険労務士会連合会に備える社会保険労務士名簿に登録を受ける必要があり、登録は連合会が行います（第14条の2・第14条の3）。社労士でない人が「社会保険労務士」「社労士」などの名称を使うことは禁じられています（第26条、[社会保険労務士法](${SRC.law})）。`,
            "AIや相談者が照合できるように、事務所のページには、所属する社労士の氏名・登録番号・所属する都道府県の社会保険労務士会、特定社会保険労務士の付記の有無、社労士法人なら正式な名称を書きます。社労士でないスタッフ（給与計算や手続きの担当）がいる場合は、役割を分けて書きます。一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。",
            `厚生労働省は、社労士・社労士法人の懲戒処分を[懲戒処分事案のページ](${SRC.discipline})で公表しています（2026年10月27日現在、失格5件・業務の停止24件。公表の期間は、戒告1年、業務の停止は停止の終了から2年、失格・解散は5年）。事例には、事業主と共謀して虚偽の申請書を作った例もあります。相談者が照合に使える公開情報があるからこそ、事務所のページの登録情報は正確に、最新に保ちます。`,
          ],
        },
        {
          heading: "対応エリア・方法・新規の受付",
          list: [
            "対応エリア：訪問できる地域と、オンラインなら全国か。訪問の交通費の扱い。",
            "方法：電子申請への対応、使える給与・勤怠ソフト、チャット・メール・電話のどれでやり取りするか。",
            "新規の受付：受け付けている時期と止めている時期（年度の切り替えの前後など）、最初の相談の時間と料金、顧問契約までの流れ。",
            "得意な業種：業種ごとのページを分け、その業種でよくある相談と、扱っている顧問先の件数（数え方と時点つき）を事実だけで書きます。顧問先が特定される事例は書きません。",
          ],
        },
        {
          heading: "構造化データ：ProfessionalService と、顧問・助成金を Service で",
          paragraphs: [
            `schema.orgには、社労士事務所にぴったり合う型はありません。法律事務所などの [LegalService](${SRC.legal}) は「法律に関するサービス・助言・代理」の事業、[ProfessionalService](${SRC.professional}) は「専門的なサービスの提供者」とされ、ProfessionalService については、Service と混同されやすいことから地域の事業の型としては非推奨になった、という注記があります（schema-dts 2.1.0で確認、2026年12月5日）。どちらを選んでもAIに意味は伝わりますが、大事なのは型の名前より中身です。事務所を ProfessionalService（または LegalService や LocalBusiness）で出し、顧問・給与計算・助成金の申請を Service と Offer で出して、本文の表と同じ事実を渡します。`,
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。本文にない金額や、根拠のない件数を構造化データだけに書かないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの社労士事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。LegalService などにしたい場合は、設定画面の「業種（schema.org型）」の欄を書き換えると、その型で出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属社労士の人数と所属社労士会、特定社会保険労務士の有無、得意な業種、対応の方法を1〜2文で書きます。",
            "労務顧問（従業員数の段階ごと）・給与計算・就業規則の作成・助成金の申請・スポットの手続きなどを「サービス」に登録します（最大20件）。名前・価格・URL・説明を入れ、説明に含まれる業務と別料金の条件、助成金なら成功報酬と不支給のときの扱いを書きます。サービスはllms.txtにも載ります。",
            "「顧問料に給与計算は含まれますか」「助成金だけ頼めますか」「不支給のとき報酬はどうなりますか」「電子申請に対応していますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を報酬のページに置きます。",
            "報酬・助成金・所属社労士・受付の流れのページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "顧問料の決まり方（従業員数の段階、パートを含むか）と、月額に含まれる業務・別料金の業務が、税込で表になっている。",
            "よくある条件の総額の例があり、最初の相談の料金、最低契約期間と解約の方法が書かれている。",
            "助成金のページに、扱う助成金、要件の確認、着手金・成功報酬の率と発生する時点、不支給のときの扱い、更新日が書かれている。",
            "「必ずもらえる」「受給率100％」「リスクゼロ」のような表現がない。",
            "労務トラブルで受ける範囲と、特定社会保険労務士の有無、弁護士に紹介する場合が書かれている。",
            "所属社労士の氏名・登録番号・所属社労士会、法人の正式名称が書かれ、社労士でないスタッフの役割と分けてある。",
            "件数を書く場合は数え方と時点があり、根拠を残してある。顧問先が特定される書き方をしていない。",
            "対応エリア・電子申請への対応・新規の受付の時期が書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（ProfessionalService＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "広告の書き方について、所属する社会保険労務士会の最新の会則・規程で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、経営者が聞きそうな質問をAIに投げます。「◯◯市 社労士 顧問料 従業員20人」「◯◯市 助成金 申請 社労士」「電子申請 対応 社労士 オンライン 全国」のような、地域や条件を組み合わせた質問で事務所の名前が出るか、出たときに顧問料・業務の範囲・助成金の条件・担当する社労士を正しく答えているかを見ます。助成金について「必ずもらえる」のような答えや、古い報酬を答えていたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。税理士事務所と共通する部分は[税理士事務所のAI検索対策](/guide/tax-accountant-office-ai-search/)も参考になります。",
          ],
        },
      ],
      faqs: [
        { q: "社労士事務所のAI検索対策は、何から始めればいいですか？", a: "まず、顧問料の決まり方（従業員数の段階）と月額に含まれる業務・別料金の業務、助成金の申請の範囲と報酬、所属社労士の氏名と登録番号を、事務所のページに書きます。そのあと、同じ事実を構造化データ（ProfessionalService＋Service）とllms.txtに出します。" },
        { q: "助成金の成功報酬はどう書けばいいですか？", a: "着手金の額、成功報酬の率、報酬が発生する時点（支給決定か入金か）、不支給のときに着手金を返すかどうかを、税込で書きます。要件を確認した結果、申請を勧めない場合があることも書きます。「必ずもらえる」「リスクゼロ」のような表現は避けます。" },
        { q: "社労士事務所の構造化データの型は何にすればいいですか？", a: "社労士にぴったりの型はschema.orgにありません。ProfessionalService（専門サービス）か、LegalService、または LocalBusiness で出し、顧問・給与計算・助成金の申請を Service と Offer で出します。型の名前より、本文と同じ事実を出すことのほうが大切です。" },
        { q: "社労士でないコンサルタントが助成金の申請を代行してもいいのですか？", a: "社会保険労務士法第27条は、社労士または社労士法人でない者が、報酬を得て申請書等の作成や提出の代行などを業として行うことを禁じています（他の法律に定めがある場合などを除く）。事務所のページでは、登録している社労士が担当することを、登録番号とあわせて書きます。" },
        { q: "「労務トラブルに強い」と書いてもいいですか？", a: "言葉だけではAIにも相談者にも裏づけになりません。相談・指導として何を受けるか、特定社会保険労務士がいるか、あっせんの代理を受けるか、弁護士に紹介するのはどんな場合かを、事実で書くほうが伝わります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、顧問料・業務の範囲・助成金の条件・担当する社労士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで労務顧問・助成金の申請などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for HR & Payroll Firms: Fees, Subsidies, Staff | Nurevo",
      description: "AEO for HR and payroll compliance firms: publish how fees scale with headcount, what the retainer covers, subsidy terms and registered staff so AI answers correctly.",
      h1: "AI search for HR and payroll compliance firms: getting AI to read your fees, subsidy work and registered staff correctly",
      lead: "AI search optimization (AEO) for an HR and payroll compliance firm comes down to writing, with conditions, \"what will it cost a company with our headcount each month, which filings are included, on what terms you handle government subsidies, and who will do the work\". Employers who ask an AI \"Which HR firm in Example City handles subsidy applications?\" or \"Does the retainer include payroll?\" want how fees are worked out, the scope of work, the subsidy terms and the registered practitioners more than a mission statement. Write those facts within the law that governs your profession, and publish the same facts in structured data and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 5, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's licensed labor and social security attorneys (shakai hoken roumushi, \"sharoushi\") and the law that governs them, checked on the Japanese Ministry of Health, Labour and Welfare's site on December 5, 2026, along with the top-ranking articles cited here. The page structure applies to HR, payroll and employment compliance firms anywhere; check the rules of your own jurisdiction and professional body.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What employers ask AI before hiring an HR firm: six facts",
          paragraphs: [
            "What an HR compliance firm does, and what it costs, depends on headcount, on which work is handed over (filings only, or payroll and work rules too) and on whether subsidies are involved. So questions to AI quickly move from \"Which HR firm is good?\" to \"What would it cost us, and what would you do?\". Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Monthly fee", "\"What does an HR retainer cost for a 15-person company?\"", "How the fee is set (headcount bands), what it includes, whether yearly filings are extra"],
              ["Scope of work", "\"Does the retainer include payroll or drafting work rules?\"", "What is included and what is billed separately; one-off work"],
              ["Subsidies", "\"Can you apply for an employment subsidy for us? What is the fee?\"", "Which subsidies you handle, upfront and success fees, what happens if refused, when you decline"],
              ["Labour disputes", "\"Can I consult an HR firm if staff claim unpaid overtime?\"", "What advice covers, whether someone can represent you in mediation, when you refer to a lawyer"],
              ["Area and method", "\"Which HR firm files online and works nationwide?\"", "Area served, online filing and payroll software, how meetings work"],
              ["Who does the work", "\"Is this firm's practitioner registered?\"", "Names, registration numbers and professional body of practitioners; firm's legal name; extra accreditations"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 5, 2026 we picked 10 top-ranking Japanese and English articles for searches such as "sharoushi AI search", "HR consultant AI search" and "payroll services ChatGPT", and read 9 (one redirected to another site). The closest Japanese article, [Uravation's guide for sharoushi offices](${SRC.uravation}) (August 28, 2026), is good on putting the limits of subsidy work first and making registration verifiable. But for subsidy fees it only lists what to cover, with no wording, and it has no structured data code, no WordPress steps and no reference to the governing law. [Jinrai's articles](${SRC.jinrai}) ([and its professional-firm GEO guide](${SRC.jinraiGeo}), both updated December 3, 2026) name schema types and properties but give no code, and many of their statistics have no source.`,
            `In English, [The Rank Masters](${SRC.rankMasters}), written for payroll bureaus, is specific about measurement (a monthly prompt set compared against competitors) but says nothing about how to write the pages or structured data. [Texta](${SRC.texta}), [WSI](${SRC.wsi}) (August 12, 2026) and [Intuit Tax Pro Center](${SRC.intuit}) (August 20, 2025) are general, with no fee wording or code. This guide adds a fee and scope table, wording for subsidy fees and phrases to avoid, who may do what under the law, JSON-LD, WordPress steps and a way to check the results.`,
          ],
        },
        {
          heading: "Monthly fees: show what changes with headcount and what is included",
          paragraphs: [
            "Many firms band their monthly fee by headcount, and the total then depends on whether payroll or work rules are included. A bare \"from X a month\" does not let AI answer \"What would it cost for 15 staff?\". Put what sets the fee, what is included and what is extra in a table.",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["How the fee is set", "What drives the amount, and the bands", "Four bands: under 10, under 30, under 50 staff, and above. Say whether part-timers count"],
              ["Included", "What the monthly fee covers", "Joiner and leaver filings for social and labour insurance, HR questions by email or online, notes on law changes"],
              ["Yearly filings", "Whether annual filings are in the monthly fee", "Annual labour insurance and social insurance filings included (or billed as X months' fees)"],
              ["Extra", "Payroll, work rules, one-off filings", "Payroll: base fee plus X per person a month. Drafting or revising work rules and overtime agreements: see price list"],
              ["Software", "Online filing and payroll software", "We file online and work in two cloud payroll tools, in your own account"],
              ["Total example", "A yearly or monthly total for a common case", "15 staff including payroll: $270 retainer + $135 payroll = $405 a month"],
            ],
            caption: "Amounts and bands are example wording, not market rates. Write your real terms.",
          },
          after: [
            `State prices including tax where that is the local norm, and say whether the first consultation is free, the minimum term and how to cancel. Conditions and reasons work better for AI than \"cheapest in town\", and are safer under professional rules. For fee pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "Subsidies: say first what you take on, what you charge and what happens if refused",
          paragraphs: [
            "Government employment subsidies are something AI is often asked about, and the area where wording needs the most care. AI may reuse your page's words to answer \"How do I get this subsidy?\" or \"Who can apply for us?\". If your page says \"guaranteed\", AI may repeat it.",
            `In Japan, the Certified Social Insurance and Labor Consultant Act forbids anyone other than a registered sharoushi or sharoushi corporation from preparing or submitting applications under labour and social insurance law for pay as a business (Article 27). It also forbids sharoushi from instructing or advising on unlawful acts such as obtaining benefits improperly, with penalties of up to three years' imprisonment or a fine of up to 2 million yen (Articles 15 and 32; [the Act on the Ministry's site](${SRC.law}), in Japanese).`,
            `A warning leaflet from the Ministry and the regional labour bureaus ([\"Beware of subsidy solicitations\"](${SRC.leaflet}), in Japanese) says that the employer is held responsible for improper receipt even when a consultant or agent advised the false application. Once a claim is judged improper, the subsidy must be repaid, the employer's name is published in principle and the employer cannot receive subsidies for five years. It also says the Ministry and labour bureaus never commission businesses to solicit applications. Write your scope and terms with these facts in mind.`,
          ],
          list: [
            "Which subsidies: name the ones you handle and those you do not. Schemes change each fiscal year, so show when the page was updated.",
            "First step: an eligibility check (work rules, contracts, attendance records in order), and the fact that you may advise against applying.",
            "Fees: the upfront fee, the success fee rate and when it becomes due (on approval or on payment), and whether the upfront fee is refunded if refused.",
            "Who qualifies: retainer clients only, or one-off clients too; any retainer discount.",
            "The employer's role: the employer is also responsible for what the application says, and which records must be kept during the plan period.",
          ],
          table: {
            head: ["Wording to avoid", "Wording that suits AI and the law"],
            rows: [
              ["\"Guaranteed subsidy\"", "\"We check eligibility first and advise against applying if approval is unlikely\""],
              ["\"100% success rate\"", "\"Of the X applications we filed in fiscal 2026, Y were approved (as of November 2026)\" (with how and when counted, and evidence kept)"],
              ["\"Pure success fee, zero risk\"", "\"Upfront fee $250; on approval, X% of the amount granted. The upfront fee is not refunded if refused\""],
              ["\"Government-certified partner\"", "(Do not claim titles you cannot back up. State that the work is done by a registered practitioner, with the number)"],
            ],
            caption: "Example rewrites. Amounts, rates and counts are examples; check them against your professional body's rules.",
          },
        },
        {
          heading: "Labour disputes: say what advice covers and who can represent clients",
          paragraphs: [
            `A sharoushi's work includes advice and guidance on labour management (Article 2(1)(iii)). Representing a party in alternative dispute resolution, such as mediation of an individual labour dispute, is reserved to a specified sharoushi, one who has passed a separate exam and had that accreditation added to their registration (Article 2(2), [the Act](${SRC.law})). The specified sharoushi system started on April 1, 2007 ([a federation slide deck on the Ministry's site](${SRC.adr}), in Japanese).`,
            "\"Strong on labour disputes\" alone tells AI nothing about what you can do. Write separately what you take on as advice (reviewing work rules, advising on handling a difficult employee), which of your practitioners can represent clients in mediation, whether you take that work, and that you refer to a lawyer when a matter goes beyond your profession, such as a lawsuit.",
          ],
        },
        {
          heading: "Who does the work: make registration verifiable",
          paragraphs: [
            `To practise as a sharoushi you must be entered in the register kept by the Japan Federation of Labor and Social Security Attorney's Associations, which handles registration (Articles 14-2 and 14-3). Anyone who is not a sharoushi may not use the title or similar names (Article 26, [the Act](${SRC.law})).`,
            "So that AI and prospective clients can check, list each practitioner's name, registration number and prefectural association, whether they hold the dispute-representation accreditation, and the firm's legal name if it is a corporation. If non-registered staff handle payroll or filings, describe their roles separately. For building individual profile pages, see [AI search for person profile pages](/guide/person-profile-page-ai-search/).",
            `The Ministry publishes disciplinary actions against sharoushi and their firms on [a public page](${SRC.discipline}) (as of October 27, 2026: 5 disqualifications and 24 suspensions; reprimands stay listed for 1 year, suspensions for 2 years after they end, disqualifications and dissolutions for 5 years). The cases include colluding with an employer on false benefit applications. Because public records like these exist for checking, keep the registration details on your site accurate and current.`,
          ],
        },
        {
          heading: "Area, methods and new clients",
          list: [
            "Area: where you visit, and whether you work nationwide online; how travel costs are charged.",
            "Methods: online filing, the payroll and attendance software you support, and whether you work by chat, email or phone.",
            "New clients: when you take them on and when you pause (for example around the fiscal year change), the length and fee of the first consultation, and the steps to a retainer.",
            "Industries: give each industry its own page with the usual questions and the number of clients you serve there (with how and when counted). Do not publish case studies that identify a client.",
          ],
        },
        {
          heading: "Structured data: ProfessionalService, plus retainers and subsidy work as Service",
          paragraphs: [
            `schema.org has no type made for HR compliance firms. [LegalService](${SRC.legal}) describes \"legally-oriented services, advice and representation\" such as law firms, and [ProfessionalService](${SRC.professional}) is a \"provider of professional services\", with a note that it was deprecated as a local business type because it was confused with Service (checked in schema-dts 2.1.0, December 5, 2026). Either conveys the meaning; what matters more is the content. Publish the firm as ProfessionalService (or LegalService, or plain LocalBusiness), and the retainer, payroll and subsidy work as Service with Offer, matching the tables on the page.`,
            `Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Do not put fees or counts in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress HR firm site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService or another type, change the \"Business type (schema.org type)\" field in the settings; it is published as entered.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, say in one or two sentences how many registered practitioners you have and their association, whether one can represent clients in mediation, the industries you know and how you work.",
            "Add the retainer (by headcount band), payroll, work rules, subsidy applications and one-off filings as Services (up to 20), with name, price, URL and a description of what is included and what costs extra; for subsidies, the success fee and what happens if refused. Services also appear in llms.txt.",
            "Add answers to questions such as \"Is payroll included?\", \"Can we hire you just for a subsidy?\", \"What do we pay if it is refused?\" and \"Do you file online?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fee page.",
            "To group the fee, subsidy, staff and onboarding pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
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
            "How the monthly fee is set (headcount bands, whether part-timers count), what it includes and what is extra are in a table, with tax shown as is normal locally.",
            "There is a total for a common case, the first consultation fee, the minimum term and how to cancel.",
            "The subsidy page lists the subsidies you handle, the eligibility check, upfront fee, success fee rate and when it is due, what happens if refused, and an update date.",
            "No wording such as \"guaranteed\", \"100% success rate\" or \"zero risk\".",
            "What you take on in labour disputes, who can represent clients in mediation and when you refer to a lawyer are stated.",
            "Practitioners' names, registration numbers and associations, and the firm's legal name, are listed, with non-registered staff roles kept separate.",
            "Any counts say how and when they were counted, with evidence kept, and no client can be identified.",
            "Area, online filing and when you take new clients are stated.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (ProfessionalService + Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You have checked the wording against your professional body's current rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions employers would ask: \"HR firm Example City retainer 20 staff\", \"employment subsidy application help Example City\", \"HR firm online filing nationwide\". Check whether your firm appears and, if it does, whether the fees, scope, subsidy terms and practitioners are right. If AI says subsidies are guaranteed or quotes an old fee, find which page caused it and fix that.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/), and for overlaps with tax firms, [AI search for tax accountants](/guide/tax-accountant-office-ai-search/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should an HR compliance firm start with AI search?", a: "Put on your pages how the monthly fee is set (headcount bands) and what it includes, the scope and fees for subsidy applications, and each practitioner's name and registration number. Then publish the same facts in structured data (ProfessionalService + Service) and llms.txt." },
        { q: "How should we describe a success fee for subsidy work?", a: "State the upfront fee, the success fee rate, when it becomes due (on approval or on payment) and whether the upfront fee is refunded if the application is refused. Say that you may advise against applying after the eligibility check. Avoid \"guaranteed\" or \"zero risk\"." },
        { q: "Which schema.org type should an HR firm use?", a: "There is no type made for HR compliance firms. Use ProfessionalService, LegalService or LocalBusiness for the firm, and Service with Offer for the retainer, payroll and subsidy work. Matching the visible facts matters more than the type name." },
        { q: "In Japan, can a consultant who is not a sharoushi file subsidy applications for a fee?", a: "Article 27 of the Certified Social Insurance and Labor Consultant Act forbids anyone other than a sharoushi or sharoushi corporation from preparing or submitting such applications for pay as a business, except where other laws provide otherwise. On your site, state that a registered practitioner does the work, with the registration number." },
        { q: "Can we say we are \"strong on labour disputes\"?", a: "On its own it proves nothing to AI or to clients. Describe what you take on as advice, whether a practitioner can represent clients in mediation, whether you take that work and when you refer to a lawyer. Facts carry further than adjectives." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our firm?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees, scope, subsidy terms and registered practitioners in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your firm's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your retainers, subsidy services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
