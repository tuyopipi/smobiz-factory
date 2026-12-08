// Content page (industry): AI search (AEO) for firms and professionals that
// support small businesses with subsidy (補助金) applications - 中小企業診断士,
// 行政書士, 認定経営革新等支援機関, consulting firms. Angle: what a business owner
// settles before hiring a supporter - who may do what (the applicant writes the
// plan; the supporter advises; the 2026-01-01 行政書士法 amendment), how fees are
// built (着手金・成功報酬 and what the base is), which subsidy rounds are open
// (written per round with the guideline version and the date checked, and
// marked closed afterwards), results written with denominators, and the
// certifications that can be checked. Separate from
// administrative-scrivener-office-ai-search (行政書士 offices in general),
// tax-accountant-office-ai-search, agency-time-limited-facts-review (an agency's
// monthly review service) and the unmerged #198 (agencies proposing AEO paid for
// with subsidies).
//
// Written 2026-12-08 8時 (JST).
//
// Nurevo facts (plugin source, as in the other professional-office articles):
// setup wizard "Professional services" (ja: 専門サービス) sets ProfessionalService;
// services up to 20 (Service + Offer, also in llms.txt); filter
// webmcp_canary_llms_txt_lines; FAQ block / [nurevo_faq]; free monthly check: three
// questions to Perplexity from business type and area, never the name; Pro
// measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All
// in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-08):
// - 総務省 行政書士制度 page: the amendment took effect 令和8年1月1日; violators
//   face 1年以下の拘禁刑又は100万円以下の罰金, and the corporation or person also
//   100万円以下の罰金.
// - 総務省 notice 総行行第281号 (令和7年6月13日): 令和7年法律第65号 promulgated that
//   day; new 第19条第1項 「行政書士又は行政書士法人でない者は、他人の依頼を受けいかなる
//   名目によるかを問わず報酬を得て、業として第一条の三に規定する業務を行うことができ
//   ない。」; 施行 令和8年1月1日. The pages do not mention 補助金.
// - 中小企業庁 kikan.html: list published under 中小企業等経営強化法第31条第1項;
//   検索システム shows each body's certification expiry; list made from the bodies'
//   own declarations; 420 bodies newly certified on 2026-06-23.
// - 中小機構 中小企業新事業進出促進補助金 公募要領（第4回）1.0版 令和8年3月: supporter
//   fields 「事業計画作成支援者名」「支援内容」「報酬（予定）額」「契約期間」, missing
//   entries → 不採択・採択取消・交付決定取消; 「作成自体を申請者以外が行うことは認め
//   られず」; no delegation function for 代理申請, 申請者自身による申請; GビズID must not
//   be disclosed to outside supporters (利用規約第10条); warning about 「提供する
//   サービスの内容とかい離した高額な成功報酬等」; no orders to the supporter;
//   通報窓口.
// - 新事業進出・ものづくり商業サービス補助金 公募要領（第1回）1.2版 令和8年8月:
//   公募期間 2026-06-29 to 2026-10-30 18:00; same supporter warnings; 「事業計画書
//   の作成支援者に対する経費は、専門家経費の対象外」.
// Top articles (see PR): koukoku.jp interview (2026-11-02), 伊藤塾 column
// (2025-12-11, upd 2026-09-30), 創業手帳 law revision (2026-01-15, upd 03-24),
// 創業手帳 申請代行 (2023-03-22, upd 2024-06-26), atsoho 費用 (2026-03-05, upd
// 08-19), atsoho 選び方 (2026-02-09, upd 07-29), 課題解決プラットフォーム aio-130
// (2026-07-02, upd 10-20) / Ranktracker (2025-04-20), Gracker (2025-12-23, upd
// 2026-09-21), OpenGrants (2025-08-06), Squarespace Circle (date unclear),
// Insites (2025-10-22), EY Japan (2026-01-27). stock-sun not readable.
// Not stated (not verified): market fee ranges (articles disagree, unsourced),
// adoption rates, whether a given subsidy document is a 行政書士 document (a legal
// judgement this article does not make), the METI gray-zone answer cited by 伊藤塾.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  soumu: "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/gyouseishoshi/index.html",
  soumuNotice: "https://www.soumu.go.jp/main_content/001014708.pdf",
  nintei: "https://www.chusho.meti.go.jp/keiei/kakushin/nintei/kikan.html",
  shinjigyo4: "https://mirasapo-plus.go.jp/wordpress/wp-content/uploads/2026/03/30185809/shinjigyou_koubo_4.pdf",
  shinmono1: "https://mirasapo-plus.go.jp/wordpress/wp-content/uploads/2026/08/17165003/shinmono_application_guidelines_01v3.pdf",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  service: "https://schema.org/Service",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/share/%e3%80%8c%e4%bd%bf%e3%81%88%e3%82%8b%e8%a3%9c%e5%8a%a9%e9%87%91%e3%80%8d%e3%82%92%e6%8e%a2%e3%81%99%e5%89%8d%e3%81%ab%e8%80%83%e3%81%88%e3%82%8b%e3%81%93%e3%81%a8%ef%bd%9c%e8%a3%9c%e5%8a%a9%e9%87%91/",
  itojuku: "https://column.itojuku.co.jp/gyosei/basic/shindanshi-hojokin/",
  sogyoLaw: "https://sogyotecho.jp/gyoseishoshi-law-revision-2026/",
  sogyoAgency: "https://sogyotecho.jp/subsidy-application-agency/",
  atsohoFee: "https://atsoho.com/blog/subsidy-daikou-hiyou-2026",
  atsohoChoose: "https://atsoho.com/blog/subsidy-consultant-erabikata",
  aio130: "https://0120.co.jp/blog/aio-130/",
  ranktracker: "https://www.ranktracker.com/blog/grant-writing-services-seo",
  gracker: "https://gracker.ai/blog/professional-services-discovery-ai-search",
  opengrants: "https://opengrants.io/grant-application-consultants/",
  insites: "https://insites.com/blog/how-to-help-your-local-business-clients-rank-in-ai-engines-like-chatgpt/",
  ey: "https://www.ey.com/ja_jp/technical/immigration-news/2026/immigration-news-01-27",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://example.jp/#organization",
      "name": "例経営支援事務所（例）",
      "description": "◯◯県の中小企業の補助金の活用を支援する事務所です。中小企業診断士2名・行政書士1名（◯◯県行政書士会）。認定経営革新等支援機関（認定の有効期限は中小企業庁の検索システムで確認できます）。制度の選び方と事業計画への助言、採択後の交付申請・実績報告の支援をします。事業計画は申請者ご本人が作成し、電子申請も申請者ご本人が行います。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "areaServed": ["◯◯県"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "事業計画への助言（新事業進出・ものづくり商業サービス補助金）",
      "serviceType": "補助金の申請支援",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "110000",
        "priceCurrency": "JPY",
        "description": "着手金（税込）。面談4回までの助言と、計画の読み合わせを含みます。成功報酬は交付決定額の◯%（税込）で、交付決定の後に請求します。不採択のときは成功報酬はかかりません。支援者名・支援内容・報酬額は、申請時に電子申請システムに記載が必要です。"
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
      "name": "Example Business Grants Advisory",
      "description": "We help small businesses in Example State use government subsidies. Two certified business consultants and one licensed administrative filing specialist. Officially certified support body (expiry date checkable in the government search system). We advise on choosing a programme and on the business plan, and support the grant and results reports after award. The applicant writes the plan and submits the application personally.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "areaServed": ["Example State"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Business plan advice for a capital investment subsidy",
      "serviceType": "Subsidy application support",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "750",
        "priceCurrency": "USD",
        "description": "Upfront fee. Includes up to four advisory meetings and a read-through of the plan. Success fee: ◯% of the amount in the grant decision, billed after the decision. No success fee if the application is not selected. Our name, the support given and our fee must be entered in the application."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 公募中の制度・支援の範囲・料金・実績・担当者のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 補助金の申請支援';
    $lines[] = '';
    $lines[] = '- [いま公募中の補助金と締切（公募要領の版と確認日つき）](https://example.jp/open-calls/)';
    $lines[] = '- [支援の範囲：私たちがすること・申請者ご本人がすること](https://example.jp/scope/)';
    $lines[] = '- [料金：着手金・成功報酬の計算の基準と、不採択のとき](https://example.jp/fees/)';
    $lines[] = '- [支援の実績：件数・採択の数と数え方](https://example.jp/results/)';
    $lines[] = '- [担当者の資格と登録番号・認定支援機関の確認方法](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the open-calls, scope, fees, results and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Subsidy application support';
    $lines[] = '';
    $lines[] = '- [Programmes open now and deadlines (guideline version and date checked)](https://example.com/open-calls/)';
    $lines[] = '- [Scope: what we do and what the applicant does](https://example.com/scope/)';
    $lines[] = '- [Fees: upfront fee, success fee base, and what happens if not selected](https://example.com/fees/)';
    $lines[] = '- [Results: counts, selections and how we count](https://example.com/results/)';
    $lines[] = '- [Our consultants, licences and how to check our certification](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "subsidy-application-support-ai-search",
  targetQueries: [
    "補助金 申請支援 AI検索対策",
    "補助金コンサル LLMO",
    "補助金 申請代行 ChatGPT",
    "grant consultant AI search optimization",
    "subsidy application support ChatGPT visibility",
    "grant writing services SEO",
  ],
  related: ["administrative-scrivener-office-ai-search", "tax-accountant-office-ai-search", "agency-time-limited-facts-review", "pricing-page-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "補助金の申請支援のAI検索対策：範囲・成功報酬・公募回 | Nurevo",
      description: "補助金の申請を支援する事務所・会社のAI検索対策。2026年の行政書士法改正と公募要領に合う支援の範囲、成功報酬の基準、公募回ごとの締切、実績と資格の書き方と、構造化データ・WordPressの手順。",
      h1: "補助金の申請支援をする事務所・会社のAI検索対策：支援の範囲・成功報酬・公募回ごとの締切をAIに正しく読ませる手順",
      lead: "補助金の申請を支援する事務所や会社のAI検索対策（AEO）でいちばん大事なのは、「どこまで手伝い、何は申請者本人がするのか、料金はいつ・何を基準にかかり、いまどの公募回が受付中で、誰が担当するのか」を、公募要領と法律に合う言葉で、時点つきでページに書くことです。AIに「補助金の申請、誰に頼めばいい？」「申請代行は違法？」「成功報酬はいくら？」と聞く経営者は、宣伝文より、頼んでも問題のない範囲と総額を知りたがっています。これを書き、同じ事実を構造化データとllms.txtにも出すと、AIが「申請を丸ごと代行する業者」と取り違えたり、締切の過ぎた公募回を案内したりしにくくなります。",
      intro: [
        "作成日：2026年12月8日（JST）。総務省の行政書士制度のページと改正法の通知、中小企業庁の認定経営革新等支援機関のページ、中小機構の2つの公募要領、本文で取り上げた上位記事は、2026年12月8日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。自分の支援のしかたが法律に合うかは、総務省・行政書士会、各補助金の事務局の案内で確かめてください。",
      ],
      sections: [
        {
          heading: "補助金の支援者を探す経営者がAIに聞くこと：6つの質問の型",
          paragraphs: [
            "補助金の支援を頼もうとする経営者は、たいてい「設備を入れたい」「新しい事業を始めたい」という計画が先にあり、使える制度と頼み先を同時に探しています。最近は「申請の代行は頼んでいいのか」という不安も加わりました。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["頼み先", "「設備投資の補助金、誰に相談すればいい？」", "支援する制度、対象の業種・地域、担当者の資格（中小企業診断士・行政書士など）"],
              ["頼んでいい範囲", "「補助金の申請代行は違法になった？」", "支援者がすること・申請者本人がすることの区別と、その根拠（法律・公募要領）"],
              ["料金", "「成功報酬はいくら？不採択だとどうなる？」", "着手金・成功報酬の金額と基準（採択額・交付決定額・確定額のどれか）、請求の時期、不採択のとき"],
              ["いつまでか", "「いま申請できる補助金は？締切は？」", "公募回ごとの公募期間、公募要領の版、確認した日、受付が終わったかどうか"],
              ["実績", "「この会社は採択されている？」", "支援の件数・採択の件数と数え方、期間"],
              ["採択の後", "「採択されたあとも手伝ってくれる？」", "交付申請・実績報告・事業化状況の報告を支援するか、その料金"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月8日に、「補助金 申請支援 AI検索対策」「補助金コンサル 集客」「補助金 申請代行 選び方」「grant consultant AI search」「grant writing services SEO」などで上位の記事を日本語と英語で14本選び、13本を読みました（1本は取得できず）。補助金の支援者の集客でAI検索に触れていたのは、[koukoku.jpのインタビュー](${SRC.koukoku})（2026年11月2日）だけで、支援の範囲や料金をウェブとAIの相談の入口に出す考え方は参考になりますが、ページの書き方の手順や構造化データはなく、成果もまだ測れていないと書いています。`,
            `[伊藤塾のコラム](${SRC.itojuku})（2025年12月11日、2026年9月30日更新）と[創業手帳の法改正の記事](${SRC.sogyoLaw})（2026年1月15日、3月24日更新）は2026年1月の行政書士法改正を、[atsoho](${SRC.atsohoFee})（2026年8月19日更新）や[創業手帳の申請代行の記事](${SRC.sogyoAgency})（2024年6月26日更新）は料金の相場を扱っていますが、相場の数字は記事ごとに違い、出典もありません。申請代行の記事には改正前のままのものや、「資格がなくても誰でも支援できる」と改正の記事と食い違う記事（[atsohoの選び方](${SRC.atsohoChoose})）もあります。英語の[Ranktracker](${SRC.ranktracker})（2025年4月20日）は従来のSEOの基本、[Gracker](${SRC.gracker})（2026年9月21日更新）と[Insites](${SRC.insites})（2025年10月22日）はAI検索の一般論で、支援の範囲や料金の書き方には触れていません。この記事では、法律と公募要領の原文に沿った支援の範囲の表、料金の書き方、公募回ごとの書き方と終わった回の扱い、実績と資格の書き方、構造化データ、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "支援の範囲：法律と公募要領に合う言葉で書く",
          paragraphs: [
            `2026年1月1日に改正行政書士法が施行され、第19条第1項は「行政書士又は行政書士法人でない者は、他人の依頼を受けいかなる名目によるかを問わず報酬を得て、業として第一条の三に規定する業務を行うことができない」となりました。違反した人には1年以下の拘禁刑または100万円以下の罰金が科され、その法人にも100万円以下の罰金が科されます（[総務省：行政書士制度](${SRC.soumu})、[改正法の通知（令和7年6月13日）](${SRC.soumuNotice})）。「コンサル料」「サポート費」のように名目を変えても、報酬を得て書類を作る仕事にはあたりうる、ということです。補助金のどの書類がこの業務にあたるかは、書類と関わり方で判断が分かれるため、この記事では判断しません。`,
            `それとは別に、中小機構の公募要領ははっきり書いています。中小企業新事業進出促進補助金の公募要領（第4回）は、事業計画について「作成自体を申請者以外が行うことは認められず」、助言を受けることは差し支えないが、必ず申請者自身で作成するよう求めています。電子申請システムには代理申請のための機能はなく、GビズIDとパスワードを外部の支援者に教えることは利用規約に反するとしています（[公募要領 第4回](${SRC.shinjigyo4})、1.0版・令和8年3月）。つまり、支援者のページに「申請を丸ごと代行します」「IDを預かって申請します」と書くと、AIはそのまま経営者に伝え、公募要領に反する頼み方をすすめることになります。`,
          ],
          table: {
            head: ["項目", "支援者がすること（書き方の例）", "申請者本人がすること"],
            rows: [
              ["制度の選び方", "事業の計画を聞き、使える制度と公募回、対象になる経費を案内する", "どの制度に申請するかを決める"],
              ["事業計画", "計画の考え方・構成への助言、読み合わせ、足りない点の指摘", "事業計画を自分で作成する"],
              ["電子申請", "手順の説明、提出前の確認の手伝い", "自分のGビズIDで申請する（IDは人に教えない）"],
              ["支援者の記載", "支援者名・支援内容・報酬（予定）額・契約期間を申請者に伝える", "電子申請システムに支援者の情報を記載する"],
              ["官公署に出す書類", "行政書士が受ける場合は、その範囲と担当する行政書士を書く", "行政書士に頼むかどうかを決める"],
              ["採択の後", "交付申請・実績報告の手順への助言", "交付申請・実績報告を行い、証拠書類を保管する"],
            ],
            caption: "表は書き方の例です。自分の事務所の支援のしかたと、申請する制度の公募要領に合わせて書き換えてください。",
          },
          after: [
            `公募要領は、支援を受けたのに支援者の情報を記載していない申請は、不採択・採択取消・交付決定取消になるとしています。支援者のページに「申請時に支援者名と報酬額の記載が必要です」と1行書いておくと、AIもその前提で答えられます。`,
          ],
        },
        {
          heading: "料金：着手金・成功報酬の基準と、かからない場合を書く",
          paragraphs: [
            `公募要領は、「提供するサービスの内容とかい離した高額な成功報酬等を請求する」「経費の水増しを提案する」などの悪質な業者に注意するよう呼びかけ、トラブルの通報窓口を設けています（[公募要領 第4回](${SRC.shinjigyo4})、[新事業進出・ものづくり商業サービス補助金 公募要領 第1回](${SRC.shinmono1})）。後者は、事業計画書の作成支援者への経費は補助の対象（専門家経費）にならないとも書いています。料金の上限は定められていませんが、経営者がAIに聞くのは「何にいくら払うのか」です。`,
            "相場の数字は記事によって違い、出典のあるものは見当たらなかったため、この記事では書きません。そのかわり、自分の料金を次の項目で書くと、AIが「着手金だけ」「成功報酬だけ」を総額と取り違えにくくなります。",
          ],
          table: {
            head: ["書く項目", "書き方の例"],
            rows: [
              ["着手金", "「11万円（税込）。契約時にお支払いいただきます。不採択でも返金しません」"],
              ["成功報酬の基準", "「交付決定額の◯%（税込）」。採択の通知の額・交付決定額・確定した補助金の額のどれを基準にするかを明記する"],
              ["請求の時期", "「交付決定の後」「補助金の入金の後」など"],
              ["不採択のとき", "「成功報酬はかかりません。次の公募回への再申請は◯円」"],
              ["含む作業", "面談の回数、計画の読み合わせ、電子申請の手順の説明"],
              ["別料金の作業", "交付申請・実績報告・事業化状況の報告の支援、行政書士が受ける書類"],
              ["しないこと", "「事業計画の代筆、GビズIDの預かり、経費の水増しの提案はしません」"],
            ],
            caption: "金額は書き方の例で、相場を示すものではありません。",
          },
          after: [
            "補助金は、採択の後に交付申請、事業の実施、実績報告と確定検査を経てから支払われ、採択された額と最後に受け取る額が違うことがあります。成功報酬の基準をどの額にするかで経営者の負担が変わるので、ページにははっきり書きます。料金ページ全体の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "公募回ごとの事実：締切・版・確認日を書き、終わった回は終わったと書く",
          paragraphs: [
            "補助金の支援者のページでいちばん古くなりやすいのが、公募の情報です。AIは過去に読んだページをもとに答えることがあり、締切の過ぎた回を「受付中」と答える原因になります。制度ごとに1ページを作り、公募回ごとに次の表の形で書きます。",
          ],
          table: {
            head: ["項目", "書き方の例"],
            rows: [
              ["制度の正式な名前", "新事業進出・ものづくり商業サービス補助金（略称ではなく公募要領の表記）"],
              ["公募回", "第1回"],
              ["公募期間", "2026年6月29日〜2026年10月30日18:00（公募要領による）"],
              ["公募要領の版", "1.2版（令和8年8月）"],
              ["状態", "受付終了（2026年10月30日）。次の回の公募要領が出たら更新します"],
              ["確認した日", "2026年12月8日"],
              ["事務所の受付", "次の回の相談の受付：◯月から。1回の公募で受ける件数：◯件まで"],
            ],
            caption: "公募期間と版は、上の公募要領（第1回）の記載です。次の回の日程はこの記事では書いていません。",
          },
          after: [
            "受付が終わった回のページは消さず、「受付終了」と日付を書いたうえで次の回への案内を足すほうが、AIにも経営者にも伝わります。消すと、古い情報を載せた別のサイトだけが残ることがあります。期限つきの事実を定期的に見直す仕事は、[期限つきの事実の見直し（制作会社向け）](/guide/agency-time-limited-facts-review/)でも扱っています。",
          ],
        },
        {
          heading: "実績と担当者：数え方と、照合できる資格を書く",
          paragraphs: [
            `「採択率◯%」は、分母（支援した件数か、申請まで進んだ件数か）と期間がないと比べられず、AIも根拠のない数字として繰り返します。「2025年4月〜2026年3月に事業計画への助言をした◯件のうち、申請まで進んだ◯件、採択◯件（採択の通知の件数）」のように、期間・数え方・制度を添えて書き、根拠を残します。「必ず採択」「採択保証」のような書き方は、採択を決めるのが審査である以上、事実として書けません。`,
            `担当者は、氏名と資格（中小企業診断士の登録、行政書士なら登録番号と所属する行政書士会）を書きます。認定経営革新等支援機関であれば、そう書いたうえで、中小企業庁の検索システムで認定の有効期限を確かめられることを添えます。中小企業庁の一覧は各機関の申告に基づいて作られ、2026年6月23日にも420の機関が新たに認定されています（[中小企業庁：経営革新等支援機関認定一覧](${SRC.nintei})）。行政書士事務所としての書き方の全体は[行政書士事務所のAI検索対策](/guide/administrative-scrivener-office-ai-search/)にまとめています。`,
          ],
          list: [
            "事例は、会社名を出してよいと許可を得たものだけにし、業種・投資の内容・制度・公募回・支援の範囲を書きます。",
            "対応する地域と、オンラインで受けるかどうか。",
            "1回の公募で受ける件数に上限がある場合は、その件数。",
            "税理士・金融機関と組む場合は、誰が何をするか。",
          ],
        },
        {
          heading: "構造化データ：ProfessionalService と、支援ごとの Service で",
          paragraphs: [
            `schema.orgには補助金の支援者だけのための型はありません。事務所や会社は [ProfessionalService](${SRC.professional}) で出し、制度ごとの支援を [Service](${SRC.service}) と Offer で出して、本文の表と同じ事実を渡すのが素直な形です。説明（description）には、事業計画と電子申請は申請者本人が行うこと、担当者の資格、認定支援機関かどうかを書き、AIが「丸ごと代行する業者」と読まないようにします。`,
            `Offer の price には着手金のように金額が決まっているものを入れ、成功報酬の基準・請求の時期・不採択のときは description に書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの支援者のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。",
            "名前・住所・電話番号を、Googleビジネスプロフィールと同じ表記で入れます。説明には、担当者の資格、認定支援機関かどうか、支援する制度、事業計画と電子申請は申請者本人が行うことを1〜2文で書きます。",
            "制度ごとの支援（事業計画への助言、採択後の実績報告の支援など）を「サービス」に登録します（最大20件）。価格には着手金を入れ、説明に成功報酬の基準・請求の時期・不採択のとき・含む作業を書きます。サービスはllms.txtにも載ります。",
            "「申請の代行は頼めますか」「成功報酬は何を基準にしますか」「不採択のときの費用は」「いま受付中の補助金は」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金や支援の範囲のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "公募中の制度・支援の範囲・料金・実績・担当者のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。公募回のページを更新したら、確認した日も書き換えます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "支援者がすることと申請者本人がすることが表で分けて書かれ、「申請を丸ごと代行」「IDをお預かり」のような表現がない。",
            "2026年1月の行政書士法改正と、申請する制度の公募要領に合う書き方かを、総務省・行政書士会・事務局の案内で確かめた。",
            "申請時に支援者名・支援内容・報酬（予定）額・契約期間の記載が必要なことを、公募要領へのリンクつきで書いている。",
            "着手金・成功報酬が税込で書かれ、成功報酬の基準（採択額・交付決定額・確定額）、請求の時期、不採択のときが書かれている。",
            "含む作業と別料金の作業（交付申請・実績報告など）が分かれている。",
            "公募回ごとに、正式な制度名・公募期間・公募要領の版・確認した日・状態が書かれ、終わった回は「受付終了」と日付がある。",
            "実績の件数に、期間・分母・数え方がある。「必ず採択」のような表現がない。",
            "担当者の氏名と資格、行政書士なら登録番号と所属する会、認定支援機関なら確認の方法が書かれている。",
            "名前・住所・電話番号がGoogleビジネスプロフィールと同じで、構造化データ（ProfessionalService＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "事例に載せた会社の許可を得ている。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、経営者が聞きそうな質問をAIに投げます。「◯◯県 補助金 申請支援 中小企業診断士」「◯◯市 設備投資 補助金 相談先」「補助金 申請代行 頼んでいい範囲」のような質問で事務所の名前が出るか、出たときに支援の範囲・料金の基準・受付中の公募回・担当者の資格を正しく答えているかを見ます。AIが「申請を代行してくれる」と答えていたり、締切の過ぎた回を受付中と答えていたり、成功報酬の基準を取り違えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "補助金の申請支援をする事務所のAI検索対策は、何から始めればいいですか？", a: "まず、支援者がすることと申請者本人がすることの表、着手金・成功報酬の基準と不採択のとき、公募回ごとの公募期間・公募要領の版・確認日、実績の数え方、担当者の資格を、ページに書きます。そのあと、同じ事実を構造化データ（ProfessionalService＋Service）とllms.txtに出します。" },
        { q: "「申請代行」という言葉は使わないほうがいいですか？", a: "中小機構の公募要領は、事業計画の作成自体を申請者以外が行うことを認めておらず、電子申請も申請者本人が行う前提です。「代行」と書くと、AIが「計画も申請も任せられる」と伝えるおそれがあります。助言・読み合わせ・手順の説明など、実際にすることを具体的に書くほうが正確です。" },
        { q: "2026年の行政書士法改正で、何が変わりましたか？", a: "2026年1月1日に施行され、第19条第1項に「他人の依頼を受けいかなる名目によるかを問わず報酬を得て」という言葉が加わりました。行政書士でない人が名目を変えて報酬を得ても、法の定める業務にあたれば違反になりえます。違反した人には1年以下の拘禁刑または100万円以下の罰金、その法人にも100万円以下の罰金が科されます。自分の支援が当たるかは、総務省や行政書士会の案内で確かめてください。" },
        { q: "成功報酬は何を基準に書けばいいですか？", a: "採択の通知の額、交付決定額、確定した補助金の額のどれを基準にするかを明記し、請求の時期と不採択のときの扱いも書きます。採択の額と最後に受け取る額が違うことがあるため、基準が書かれていないと、AIも経営者も総額を取り違えます。" },
        { q: "締切が過ぎた公募回のページは消したほうがいいですか？", a: "消さずに「受付終了」と日付を書き、次の回の案内を足すほうがおすすめです。公募回ごとに、正式な制度名・公募期間・公募要領の版・確認した日を書いておくと、AIが古い回を受付中と答えにくくなります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、支援の範囲・料金・公募回・担当者をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで支援のサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Subsidy Consultants: Scope, Fees, Deadlines | Nurevo",
      description: "AEO for firms that help businesses apply for subsidies: say what you do and what the applicant does, how success fees work, which rounds are open, and who you are.",
      h1: "AI search for subsidy application consultants: getting AI to read your scope, success fees and deadlines correctly",
      lead: "AI search optimization (AEO) for a firm that helps small businesses apply for government subsidies comes down to writing, in words that match the law and the programme rules and with dates, \"how far we help and what the applicant does, when fees are charged and on what basis, which funding rounds are open now, and who does the work\". Owners who ask an AI \"Who can help me apply for a subsidy?\", \"Is it legal to pay someone to apply for me?\" or \"How much is the success fee?\" want to know what they can safely hire you for and what it costs in total. Write those facts and publish them in structured data and llms.txt as well, so AI is less likely to describe you as a firm that files everything for the client, or to send people to a round that has already closed.",
      intro: [
        "Written December 8, 2026 (JST). Nurevo is based in Japan, so the examples use Japanese subsidy programmes and the rules that apply to people who help with them. We checked the Ministry of Internal Affairs and Communications pages on the Gyoseishoshi (administrative scrivener) Act and its amendment notice, the Small and Medium Enterprise Agency's page on certified support bodies, two application guidelines from the Organization for Small & Medium Enterprises and Regional Innovation (SMRJ), and the top-ranking articles cited here, all on December 8, 2026. The page structure applies to grant consultants anywhere; check the rules of your own country and of each programme.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What business owners ask AI before hiring a subsidy consultant: six question types",
          paragraphs: [
            "Owners looking for subsidy help usually have a plan first (new equipment, a new line of business) and are looking for a programme and a helper at the same time. In Japan they now also worry whether paying someone to apply is allowed. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Who to ask", "\"Who can help me get a subsidy for new equipment?\"", "Programmes you support, sectors and areas, your staff's qualifications"],
              ["What can be hired out", "\"Is paying someone to file my subsidy application illegal now?\"", "What you do versus what the applicant does, and the basis (law, programme rules)"],
              ["Fees", "\"What is the success fee? What if I am not selected?\"", "Upfront and success fees, the amount the success fee is based on, when it is billed, what happens if not selected"],
              ["Deadlines", "\"Which subsidies can I apply for now? When is the deadline?\"", "Each round's call period, guideline version, date checked, and whether it has closed"],
              ["Track record", "\"Have this firm's clients been selected?\"", "Number of clients supported and selected, how you count, the period"],
              ["After selection", "\"Will they help after the award?\"", "Whether you support the grant application and results reports, and the fee"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 8, 2026 we picked 14 top-ranking Japanese and English articles for queries such as "grant consultant AI search", "grant writing services SEO" and their Japanese equivalents, and read 13 (one could not be fetched). Only a Japanese [interview on koukoku.jp](${SRC.koukoku}) (November 2, 2026) touches on AI search for subsidy consultants. Its idea of putting scope and fees at the web and AI entry point is useful, but it gives no page-writing steps or structured data and says results are not yet measured.`,
            `In English, [Ranktracker](${SRC.ranktracker}) (April 20, 2025) covers classic SEO for grant writers, [Gracker](${SRC.gracker}) (updated September 21, 2026) and [Insites](${SRC.insites}) (October 22, 2025) cover AI search in general, and [OpenGrants](${SRC.opengrants}) (August 6, 2025) lists consultants and their fee models without discussing how to present fees honestly. None explains how to write scope, fees or deadlines. The Japanese articles on the 2026 legal change ([Itojuku](${SRC.itojuku}), [Sogyo Techo](${SRC.sogyoLaw}), [EY Japan](${SRC.ey})) and on fee levels ([atsoho](${SRC.atsohoFee}), [Sogyo Techo](${SRC.sogyoAgency})) give unsourced fee ranges that disagree with each other, and one ([atsoho](${SRC.atsohoChoose})) says anyone may help without a licence, which conflicts with the legal-change articles. This guide adds a scope table based on the law and the programme rules, a way to write fees, per-round deadlines and how to handle closed rounds, results and credentials, structured data, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "Scope: write it in words that match the law and the programme rules",
          paragraphs: [
            `On January 1, 2026 Japan's amended Gyoseishoshi Act took effect. Article 19(1) now says that a person who is not an administrative scrivener (gyoseishoshi) or scrivener corporation may not, at another's request and for payment under any name whatsoever, carry out the work the Act reserves for scriveners as a business. Violators face up to one year's imprisonment or a fine of up to 1 million yen, and the corporation behind them a fine of up to 1 million yen ([Ministry of Internal Affairs and Communications](${SRC.soumu}), [amendment notice, June 13, 2025](${SRC.soumuNotice})). In short, calling the payment a "consulting fee" does not change what the work is. Which subsidy documents count as reserved work depends on the document and how you are involved; this guide does not decide that.`,
            `Separately, the SMRJ application guidelines are explicit. The guidelines for the SME New Business Advancement Subsidy (round 4) say the business plan may not be prepared by anyone other than the applicant; receiving advice is fine, but the applicant must write it. The online application system has no function for applying on someone's behalf, and sharing the applicant's GBizID login with an outside supporter breaks its terms of use ([guidelines, round 4](${SRC.shinjigyo4}), version 1.0, March 2026). So if your page says "we file the whole application for you" or "we use your login to apply", AI will repeat that and point owners towards something the rules do not allow.`,
          ],
          table: {
            head: ["Item", "What the consultant does (example wording)", "What the applicant does"],
            rows: [
              ["Choosing a programme", "Hear the plan, explain which programmes, rounds and costs may fit", "Decide which programme to apply for"],
              ["Business plan", "Advise on approach and structure, read it through, point out gaps", "Write the business plan"],
              ["Online application", "Explain the steps, help check before submission", "Apply with their own GBizID (never share the login)"],
              ["Disclosing the supporter", "Give the applicant your name, support provided, fee and contract period", "Enter the supporter's details in the application system"],
              ["Filings with authorities", "If a licensed scrivener handles them, say which and who", "Decide whether to hire a licensed scrivener"],
              ["After selection", "Advise on the grant application and results report steps", "Submit the grant application and results report, keep the evidence"],
            ],
            caption: "Example wording. Rewrite it to match how you work and the guidelines of each programme.",
          },
          after: [
            "The guidelines also say that an application that received support but does not disclose the supporter will be rejected, or have its selection or grant decision cancelled. One line on your page, \"Our name and fee must be entered in your application\", lets AI answer with that in mind.",
          ],
        },
        {
          heading: "Fees: state the base of the success fee and when nothing is charged",
          paragraphs: [
            `The guidelines warn applicants about bad actors who "charge high success fees out of line with the service provided" or suggest inflating costs, and set up a reporting desk ([guidelines, round 4](${SRC.shinjigyo4}); [New Business Advancement and Manufacturing, Commerce and Service Subsidy guidelines, round 1](${SRC.shinmono1})). The latter also says fees paid to whoever helped prepare the business plan are not eligible as expert costs. There is no cap on fees, but what owners ask AI is "what do I pay, for what?"`,
            "Market fee ranges differ from article to article and none we found had a source, so this guide does not give any. Instead, write your own fees with the items below so AI does not mistake the upfront fee or the success fee alone for the total.",
          ],
          table: {
            head: ["Item", "Example wording"],
            rows: [
              ["Upfront fee", "\"USD 750, paid on signing. Not refunded if the application is not selected.\""],
              ["Success fee base", "\"◯% of the amount in the grant decision.\" Say whether it is the selection notice, the grant decision or the final confirmed amount"],
              ["When billed", "\"After the grant decision\" or \"after the subsidy is paid\""],
              ["If not selected", "\"No success fee. Reapplying in the next round costs ◯.\""],
              ["Included", "Number of meetings, plan read-through, explanation of the online steps"],
              ["Charged separately", "Grant application, results and follow-up reports, documents a licensed scrivener prepares"],
              ["What we don't do", "\"We do not write your plan, hold your login, or suggest inflating costs.\""],
            ],
            caption: "Amounts are examples of wording, not market rates.",
          },
          after: [
            "A subsidy is paid only after the grant application, the project itself, the results report and an inspection, and the amount finally paid can differ from the amount selected. Which amount your success fee is based on changes what the owner pays, so say it plainly. For pricing pages in general, see [pricing pages and AI search](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Facts per funding round: deadline, version and date checked, and say when a round has closed",
          paragraphs: [
            "Call information is what goes stale fastest on a subsidy consultant's site. AI may answer from pages it read earlier and tell owners a closed round is still open. Make one page per programme and write each round in this shape.",
          ],
          table: {
            head: ["Item", "Example"],
            rows: [
              ["Official programme name", "New Business Advancement and Manufacturing, Commerce and Service Subsidy (the guideline's name, not a nickname)"],
              ["Round", "Round 1"],
              ["Call period", "June 29, 2026 to October 30, 2026, 18:00 (per the guidelines)"],
              ["Guideline version", "Version 1.2 (August 2026)"],
              ["Status", "Closed (October 30, 2026). We will update this when the next round's guidelines are published"],
              ["Date checked", "December 8, 2026"],
              ["Our intake", "Consultations for the next round from ◯. Applications we take per round: up to ◯"],
            ],
            caption: "The call period and version are from the round 1 guidelines cited above. This guide does not give dates for the next round.",
          },
          after: [
            "Keep the page of a closed round, mark it \"closed\" with the date and add a pointer to the next round. Deleting it can leave only other sites with stale information. For reviewing time-limited facts as a regular service, see [time-limited facts review for agencies](/guide/agency-time-limited-facts-review/).",
          ],
        },
        {
          heading: "Results and staff: how you count, and credentials that can be checked",
          paragraphs: [
            `A "◯% success rate" means little without the denominator (clients advised, or applications submitted) and the period, and AI repeats it as an unsupported number. Write "From April 2025 to March 2026 we advised ◯ clients on their plans; ◯ applied and ◯ were selected (counted by selection notices)", with the period, method and programme, and keep the evidence. Since selection is decided by the reviewers, "guaranteed selection" cannot be stated as a fact.`,
            `List each consultant's name and qualifications (for a licensed scrivener, the registration number and association). If you are a certified support body, say so and add that the certification's expiry date can be checked in the Small and Medium Enterprise Agency's search system. The agency's list is compiled from the bodies' own declarations, and 420 bodies were newly certified on June 23, 2026 alone ([SME Agency: list of certified support bodies](${SRC.nintei})). For administrative scrivener offices in general, see [AI search for administrative scrivener offices](/guide/administrative-scrivener-office-ai-search/).`,
          ],
          list: [
            "Publish case studies only with the client's permission, giving the sector, investment, programme, round and the support you gave.",
            "Areas you cover and whether you work online.",
            "Any limit on how many applications you take per round.",
            "If you work with tax accountants or banks, who does what.",
          ],
        },
        {
          heading: "Structured data: ProfessionalService plus a Service per kind of support",
          paragraphs: [
            `schema.org has no type just for subsidy consultants. A natural shape is the firm as [ProfessionalService](${SRC.professional}) and each kind of support as [Service](${SRC.service}) with an Offer, carrying the same facts as your page. In the description, say that the applicant writes the plan and submits the application, list your staff's qualifications and any certification, so AI does not read you as a firm that files everything.`,
            `Put fixed amounts such as the upfront fee in the Offer price, and the success fee base, billing time and what happens if not selected in the description. Google says no special structured data is needed for AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Amounts in the example are wording examples, not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Professional services\". The business type becomes ProfessionalService.",
            "Enter your name, address and phone exactly as in your Google Business Profile. In the description, say in one or two sentences what qualifications your staff hold, whether you are a certified support body, which programmes you support, and that the applicant writes the plan and submits the application.",
            "Add each kind of support (plan advice, help with the results report after award) as a Service (up to 20). Put the upfront fee in the price and the success fee base, billing time, what happens if not selected and what is included in the description. Services also appear in llms.txt.",
            "Add answers to questions such as \"Can you file the application for me?\", \"What is the success fee based on?\", \"What do I pay if not selected?\" and \"Which subsidies are open now?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees and scope pages. See [FAQ pages and AI search](/guide/faq-page-ai-search/).",
            "To group your open-calls, scope, fees, results and staff pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in what is missing. When you update a round's page, update the date checked too.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not built on WordPress. Enter your URL in the [free check](/check), with no sign-up, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "What you do and what the applicant does are separated in a table, with no wording like \"we file everything for you\" or \"we hold your login\".",
            "You checked your wording against the current law and each programme's guidelines (in Japan, the January 2026 Gyoseishoshi Act amendment).",
            "You state, with a link to the guidelines, that your name, support, fee and contract period must be entered in the application.",
            "Upfront and success fees are stated including tax, with the success fee base, billing time and what happens if not selected.",
            "Included work is separated from work charged separately (grant application, results reports).",
            "Each round shows the official programme name, call period, guideline version, date checked and status; closed rounds say \"closed\" with a date.",
            "Results give the period, denominator and counting method, with no \"guaranteed selection\".",
            "Staff names and qualifications are listed, with registration numbers where they exist and how to check any certification.",
            "Name, address and phone match your Google Business Profile, and structured data (ProfessionalService plus Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "Clients named in case studies gave permission.",
          ],
        },
        {
          heading: "Check whether AI mentions you and answers correctly",
          paragraphs: [
            "Then ask AI the questions owners would ask: \"subsidy consultant in ◯◯\", \"who can help with an equipment subsidy in ◯◯\", \"what can I pay someone to do for a subsidy application\". See whether your firm appears and, when it does, whether AI gets your scope, fee base, open rounds and staff qualifications right. If AI says you file applications for clients, lists a closed round as open, or gets your success fee base wrong, find the page wording behind it and fix it.",
            "AI answers vary from one run to the next, so ask the same questions several times over a period and keep a record. With Nurevo AEO, the Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appears. The Pro plan (from USD 99 a month) adds AI visibility measurement (beta) for comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a subsidy consultant start with AI search?", a: "Write a table of what you do and what the applicant does, your upfront and success fees with the base and what happens if not selected, each round's call period, guideline version and date checked, how you count results, and your staff's qualifications. Then publish the same facts in structured data (ProfessionalService plus Service) and llms.txt." },
        { q: "Should I avoid saying \"we file applications for you\"?", a: "In Japan, the SMRJ guidelines do not allow anyone other than the applicant to prepare the business plan, and expect the applicant to submit the application personally. Saying you file for clients can lead AI to tell owners they can hand over both plan and application. Describing what you actually do (advice, read-through, explaining the steps) is more accurate." },
        { q: "What changed with Japan's 2026 Gyoseishoshi Act amendment?", a: "From January 1, 2026, Article 19(1) adds the words \"for payment under any name whatsoever\". A person who is not a licensed scrivener can break the law by doing reserved work for a fee called something else. Violators face up to one year's imprisonment or a fine of up to 1 million yen, and their corporation a fine of up to 1 million yen. Check with the ministry or the scriveners' association whether your work is covered." },
        { q: "What should my success fee be based on?", a: "Say whether it is based on the selection notice, the grant decision or the final confirmed amount, and state when it is billed and what happens if the application is not selected. The amount selected and the amount finally paid can differ, so without a stated base, AI and owners may misread the total." },
        { q: "Should I delete pages for rounds that have closed?", a: "Keep them, mark them \"closed\" with the date and point to the next round. Writing each round's official name, call period, guideline version and date checked makes it less likely that AI calls an old round open." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee a mention or position. What you can do is publish your scope, fees, rounds and staff in a form AI can read, and keep checking whether it shows you and answers correctly." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your support services and FAQs for free.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
