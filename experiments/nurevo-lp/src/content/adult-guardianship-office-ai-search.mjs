// Content page (industry): AI search (AEO) for offices that take enquiries about
// 成年後見・任意後見 (adult guardianship): 司法書士, 弁護士, 社会福祉士, 行政書士.
// Angle: the rules are changing (令和8年法律第45号) and AI mixes old and new, so
// the page states "now / after the change / as of". Separate from
// judicial-scrivener-office-ai-search (相続登記), administrative-scrivener-office-
// ai-search (許認可), lifetime-support-guarantor-service-ai-search (身元保証).
//
// Written 2026-12-16 8時 (JST).
//
// Nurevo facts: as in judicial-scrivener-office-ai-search (readme 0.9.2 and the
// setup wizard: "Professional services" sets ProfessionalService; the type field
// is free text; Services up to 20; webmcp_canary_llms_txt_lines; free monthly
// check with three questions on Perplexity; Pro measurement on Perplexity).
//
// Outside facts, read 2026-12-16:
// - MOJ minji07_00410 (2026-06-30), 001465481.pdf (2026-06), MOJ slides on MHLW
//   001721401.pdf (2026-07): passed 2026-06-17, promulgated 2026-06-24, 令和8年
//   法律第45号; guardianship part in force on a date set by cabinet order within
//   2 years 6 months of promulgation (no date in these pages); 後見・保佐 abolished,
//   unified into 補助; acts granted one by one, with need and the person's consent;
//   ends when no longer needed; yearly report; 特定補助人; existing 後見・保佐 users
//   can in principle continue, or apply to move or to end; 任意後見: the person can
//   name in a notarial deed who may apply, court may supervise directly without a
//   supervisor where clearly unnecessary, can coexist with 補助.
// - Supreme Court 概況 令和7年 (2026-03): 43,159 applications (+3.2%); 71.1% closed
//   within 2 months, 93.8% within 4; 鑑定 3.4% of closed cases, 85.8% of those at
//   100,000 yen or less; motives 預貯金等の管理・解約 93.4%, 身上保護 74.2%; guardians
//   who are not relatives 83.6% (司法書士 33.5%, 弁護士 24.9%, 社会福祉士 20.4%,
//   行政書士 6.3% of those); relatives named as candidates in 19.7% of cases;
//   259,901 users at end of 2025, 任意後見 2,833.
// - Yokohama Family Court 手引 (令和8年1月 第13版): who can apply, stamps 800 /
//   1,600 / 2,400 yen, registration 2,600, 鑑定 5万〜10万円 in general, court's
//   permission to withdraw, candidates not always appointed, pay set by the court
//   and taken from the person's assets.
// - MHLW 成年後見はやわかり ?p=701 (modified 2026-09-10): deed 11,000, 登記嘱託
//   1,400, stamps 2,600; supervisor application 800 + 1,400; takes effect when the
//   supervisor is appointed. 日本公証人連合会 PDF (2025-08-20): notary fees revised
//   from 2025-10-01.
// - DOJ Guardianship Overview (updated 2024-09-30): alternatives; last resort.
// Not stated (not verified): whether 11,000 yen is the fee after the 2025-10
// revision (the sources do not say), who may draft court papers (司法書士法 on e-Gov
// was not readable today), 取消権 of a 任意後見人, market rates for fees.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  moj: "https://www.moj.go.jp/MINJI/minji07_00410.html",
  mojPdf: "https://www.moj.go.jp/content/001465481.pdf",
  mojSlides: "https://www.mhlw.go.jp/content/12000000/001721401.pdf",
  stats: "https://www.courts.go.jp/assets/20260316koukengaikyou-r7.pdf",
  yokohama: "https://www.courts.go.jp/yokohama/vc-files/yokohama/fc-01_tebikiR802.pdf",
  voluntary: "https://guardianship.mhlw.go.jp/?p=701",
  notary: "https://www.koshonin.gr.jp/images/a7dec3e940673a536a7edd1f4e56b250.pdf",
  doj: "https://www.justice.gov/elderjustice/guardianship-overview",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  legal: "https://schema.org/LegalService",
  professional: "https://schema.org/ProfessionalService",
  fukuoka: "https://fukuokashosi.com/k-kaise/",
  sansel: "https://koyama-shiho.com/seinen-kouken-kaisei/",
  vsg: "https://vs-group.jp/sozokuzei/vsnews_assistant/",
  uravation: "https://uravation.com/llmo/shiho-gyoseishoshi-llmo-taisaku/",
  uravationShigyo: "https://uravation.com/llmo/shigyo-aio-taisaku/",
  nifty: "https://niftymarketing.com/elder-law-attorney-marketing/",
  clio: "https://clio.com/blog/geo-for-law-firms",
  juris: "https://jurisdigital.com/guides/the-law-firm-guide-to-generative-engine-optimization-geo/",
  hackard: "https://www.hackardlaw.com/understanding-the-cost-and-value-of-a-guardianship-lawyer",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.jp/#organization",
      "name": "例司法書士事務所（例）",
      "description": "◯◯市の司法書士事務所です。成年後見（後見・保佐・補助）の申立てと任意後見契約の相談を、事務所・ご自宅・施設で受けています。初回の相談は60分まで無料です。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "◯◯市、◯◯町",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "成年後見の申立ての支援",
      "serviceType": "成年後見の申立ての支援",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "110000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。家庭裁判所に納める収入印紙・郵便切手、診断書の費用、鑑定になった場合の費用は別にかかります。選任後の後見人の報酬は家庭裁判所が決めます。"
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
      "name": "Example Guardianship & Elder Law Office",
      "description": "Law office in Example City. We advise families on adult guardianship applications, alternatives to guardianship and advance planning, at the office, at home or in a care facility. The first 60 minutes are free.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "Example County",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Help with a guardianship application",
      "serviceType": "Guardianship application",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "900",
        "priceCurrency": "USD",
        "description": "Our fee. Court filing fees, the medical certificate and any court-ordered evaluation are paid separately. Once a guardian is appointed, their pay is decided by the court."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 成年後見のページを llms.txt の1つの見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 成年後見・任意後見の相談';
    $lines[] = '';
    $lines[] = '- [いまの制度と2026年の法改正（確認日つき）](https://example.jp/guardianship/reform/)';
    $lines[] = '- [費用：裁判所に納めるお金・当事務所の報酬・後見人の報酬](https://example.jp/guardianship/fees/)';
    $lines[] = '- [相談から申立て、選任後までの流れ](https://example.jp/guardianship/steps/)';
    $lines[] = '- [受けられる相談・受けられない相談と、公的な相談窓口](https://example.jp/guardianship/scope/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the guardianship pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Adult guardianship';
    $lines[] = '';
    $lines[] = '- [The rules now, and what changes (with the date we checked)](https://example.com/guardianship/reform/)';
    $lines[] = '- [Costs: court fees, our fee, and the guardian\\'s pay](https://example.com/guardianship/fees/)';
    $lines[] = '- [From first meeting to application and after the appointment](https://example.com/guardianship/steps/)';
    $lines[] = '- [What we take on, what we refer, and public help desks](https://example.com/guardianship/scope/)';
    return $lines;
});`;

export default {
  slug: "adult-guardianship-office-ai-search",
  targetQueries: [
    "成年後見 相談 事務所 AI検索対策",
    "成年後見 ホームページ 集客",
    "任意後見 司法書士 LLMO",
    "guardianship attorney AI search",
    "elder law firm ChatGPT visibility",
    "guardianship lawyer website costs page",
  ],
  related: ["judicial-scrivener-office-ai-search", "lifetime-support-guarantor-service-ai-search", "administrative-scrivener-office-ai-search", "pricing-page-ai-search", "agency-time-limited-facts-review", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "成年後見の相談を受ける事務所のAI検索対策：法改正と費用 | Nurevo",
      description: "成年後見・任意後見の相談を受ける事務所のAI検索対策。2026年成立の法改正を「いま・改正後・確認日」で書き分け、裁判所の費用と事務所の報酬を分けて示す手順と、構造化データ・WordPressの設定。",
      h1: "成年後見・任意後見の相談を受ける事務所のAI検索対策：法改正と費用をAIに正しく読ませる手順",
      lead: "成年後見の相談を受ける事務所がAI検索対策（AEO）で最初にすることは、「いまの制度」と「2026年に成立した改正法の内容」を確認日つきで書き分け、裁判所に納めるお金・事務所の報酬・後見人の報酬を別々に示すことです。改正法は成立しましたが、成年後見の部分はまだ始まっていません。「後見は廃止された」と古い説明や早すぎる説明が混ざりやすい分野なので、日付と条件のある事務所のページは、AIにも家族にも読み違えられにくい材料になります。",
      intro: [
        "作成日：2026年12月16日（JST）。法務省・最高裁判所・横浜家庭裁判所・厚生労働省の資料と、本文で取り上げた記事は、この日に確認しました。対象は、成年後見・任意後見の相談を受ける司法書士・弁護士・社会福祉士・行政書士などの事務所です。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は事務所の事実をAIが読める状態にするもので、表示や順位を保証するものではありません。また、法律の助言ではありません。掲載の前に、最新の公式資料と所属する会の規程を確かめてください。",
      ],
      sections: [
        {
          heading: "家族や本人がAIに聞くこと：6つの質問の型",
          paragraphs: [
            `最高裁判所の統計では、2025年の申立ては43,159件で、前の年より約3.2％増えました。申立ての動機は「預貯金等の管理・解約」が93.4％、「身上保護」が74.2％です（複数回答、[成年後見関係事件の概況](${SRC.stats})）。つまり相談の入口は制度の名前ではなく、「親の口座からお金を下ろせない」という困りごとであることが多いと考えられます。ページの見出しも、制度名と困りごとの両方の言葉で書きます。`,
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["困りごと", "「認知症の親の定期預金を解約したい。どうすればいい？」", "成年後見でできること、ほかの方法、最初の相談先"],
              ["法改正", "「成年後見は廃止される？いま申し立てても大丈夫？」", "成立日、まだ始まっていないこと、いま利用中の人の扱い、確認日"],
              ["費用", "「成年後見の申立ては全部でいくら？」", "裁判所に納めるお金、事務所の報酬、選任後の後見人の報酬"],
              ["期間", "「申立てから決まるまでどのくらい？」", "統計の期間と、書類の準備にかかる事務所の目安"],
              ["誰がなるか", "「家族が後見人になれる？」", "候補者が必ず選ばれるとは限らないこと、決めるのは家庭裁判所であること"],
              ["相談先", "「◯◯市で施設まで来てくれる事務所は？」", "対応する地域、訪問の可否、相談料、担当する人の資格"],
            ],
            caption: "質問の例は説明のために作ったもので、実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の記事に足りないこと",
          paragraphs: [
            `法改正の解説では、[福岡南高垣司法書士事務所](${SRC.fukuoka})（2026年11月3日更新）、[司法書士法人サンセル](${SRC.sansel})（10月6日更新）、[VSG相続税理士法人](${SRC.vsg})（10月1日更新）の記事が、成立日と施行の時期を正しく書いていて参考になります。一方、どの記事も費用の金額は示していません。事務所向けのAI検索対策の記事では、[uravationの司法書士・行政書士の記事](${SRC.uravation})と[士業の記事](${SRC.uravationShigyo})が費用の内訳や資格の書き方を説明していますが、成年後見には触れていません。`,
            `英語の記事では、[Juris Digital](${SRC.juris})（2026年10月4日更新）と[Clio](${SRC.clio})がAIの答えの測り方まで書いていますが、後見は扱っていません。[Nifty Marketing](${SRC.nifty})は高齢者分野のSEO、[Hackard Law](${SRC.hackard})は後見の弁護士費用の記事で、裁判所の費用の金額は書いていません。この記事では、改正の前後の書き分け、費用を3つに分けた表、構造化データのコード、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "2026年の法改正：「いま」「改正後」「確認日」を分けて書く",
          paragraphs: [
            `法務省によると、成年後見と遺言の制度を見直す「民法等の一部を改正する法律」（令和8年法律第45号）は、2026年6月17日に成立し、6月24日に公布されました。成年後見の部分が始まるのは「公布の日から起算して2年6月を超えない範囲内において政令で定める日」です（[法務省](${SRC.moj})）。公布日から数えると、遅くとも2028年12月24日までに始まる計算です。この記事で確認した資料には、具体的な日付は載っていませんでした。`,
            `AIが混同しやすい点を、[法務省の概要](${SRC.mojPdf})と[2026年7月の説明資料](${SRC.mojSlides})をもとに並べると次のとおりです。`,
          ],
          table: {
            head: ["項目", "いまの制度", "改正後（施行日から）"],
            rows: [
              ["種類", "後見・保佐・補助の3つ", "後見・保佐を廃止し、補助にまとめる"],
              ["権限", "後見は包括的な代理権・取消権", "必要な行為ごとに、本人の同意と必要性を確かめて付ける。判断能力を欠く常況の人には「特定補助人」の仕組みがある"],
              ["終わり方", "後見・保佐は、判断能力が回復しない限りやめられない", "利用の必要がなくなったと家庭裁判所が認めれば終えられる"],
              ["報告", "家庭裁判所の監督のもとで行う", "補助人に、本人の状況を毎年1回報告する義務"],
              ["任意後見", "効力が生じるには任意後見監督人の選任が必要", "明らかに必要がないと認められるときは、監督人を選ばず家庭裁判所が直接監督できる。補助との併用も可能"],
              ["すでに後見・保佐を利用している人", "—", "基本的にいまの内容で続けられる。新しい補助への移行や、取消しの申立てもできる"],
            ],
            caption: "2026年12月16日に確認した内容の要約です。細かな条件は法務省の資料で確かめてください。",
          },
          after: [
            "事務所のページには、次のような1段落を置きます。「成年後見制度を見直す法律が2026年6月17日に成立しました。成年後見の部分はまだ始まっておらず、いまは後見・保佐・補助の3つの制度で申し立てます。施行日は政令で決まります（2026年12月16日確認、出典：法務省）」。「成年後見が廃止」「一生やめられない」とだけ書くと、どの時点の話かがAIに伝わりません。",
            "施行日が政令で決まったら、このページ・よくある質問・構造化データを同じ日に直します。期限のある情報の管理は[期限つきの事実の見直し](/guide/agency-time-limited-facts-review/)にまとめています。",
          ],
        },
        {
          heading: "費用：裁判所に納めるお金・事務所の報酬・後見人の報酬を分ける",
          paragraphs: [
            "「成年後見の費用は◯万円から」とだけ書くと、AIは申立てのときの費用と、選任後に続く報酬を混ぜて答えかねません。支払う相手と時期で分けます。",
          ],
          table: {
            head: ["支払うもの", "公式の資料で確かめられる金額", "事務所のページに書くこと"],
            rows: [
              ["申立ての手数料", "収入印紙800円（後見・保佐の開始）。代理権や同意権の付与を合わせて申し立てると1,600円か2,400円", "相談の多い例での金額"],
              ["登記の手数料", "収入印紙2,600円", "同じ"],
              ["郵便切手", "裁判所ごとに違う", "管轄の家庭裁判所の案内へのリンク"],
              ["鑑定の費用", "一般的に5万〜10万円程度。2025年に鑑定をした事件は全体の約3.4％", "鑑定になった場合だけかかること"],
              ["事務所の報酬", "—（事務所ごとに決める）", "税込の金額、含まれる作業、追加になる条件"],
              ["選任後の後見人の報酬", "家庭裁判所が決め、本人の財産から支払う", "事務所が自由に決める金額ではないこと"],
            ],
          },
          after: [
            `金額は[横浜家庭裁判所の申立ての手引](${SRC.yokohama})（令和8年1月、第13版）、鑑定の割合は[最高裁判所の統計](${SRC.stats})によります。`,
            `任意後見は別の表にします。厚生労働省の[任意後見制度のページ](${SRC.voluntary})（2026年9月10日更新）は、公正証書の基本手数料11,000円、登記嘱託手数料1,400円、印紙代2,600円を挙げ、契約の効力を生じさせる監督人選任の申立てには収入印紙800円と1,400円がかかるとしています。ただし、公証人の手数料は[2025年10月1日に改定](${SRC.notary})されています。11,000円が改定後の額かどうかは確認できなかったので、掲載の前に公証役場に聞き、「◯年◯月に◯◯公証役場で確認」と添えてください。`,
            "「報酬の相場」を書くときは、調査の名前と年を添えます。出典がなければ書かず、自分の事務所の金額を具体的に出すほうが、家族にもAIにも役に立ちます。書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "申立ての流れと「約束できないこと」を書く",
          paragraphs: [
            `家族が後悔しやすい点は、申立てのあとに分かることです。[横浜家庭裁判所の手引](${SRC.yokohama})は、申立てを取り下げるには家庭裁判所の許可が必要で、希望した候補者が選ばれないという不満による取下げは原則として許可されないこと、候補者以外の第三者が選ばれる場合もあることを説明しています。先に書いておけば、AIが「家族が後見人になれますか」に答えるときの材料になります。`,
          ],
          list: [
            "申立てができる人：本人、配偶者、四親等内の親族、市町村長など。",
            "期間：2025年の統計では、約71.1％が2か月以内、約93.8％が4か月以内に終わっています。これは裁判所での期間なので、書類をそろえる期間は事務所の目安として別に書きます。",
            "誰が選ばれるか：2025年に選ばれた人のうち親族は16.4％、親族以外は83.6％でした。ただし、申立書に親族が候補者として書かれていた事件が約19.7％しかないため、「家族は選ばれない」という意味ではありません。",
            "書かないこと：「必ず家族が後見人になれます」「当事務所が後見人になります」。決めるのは家庭裁判所です。「候補者としてお引き受けできます」なら事実として書けます。",
            "選任後の関わり：事務所が候補者になる場合、家族が後見人になって事務所が相談を受ける場合を分けて書きます。",
          ],
        },
        {
          heading: "受けられる相談・つなぐ相談と、公的な窓口",
          paragraphs: [
            "成年後見には複数の資格の人が関わります。2025年に選ばれた親族以外の人の内訳は、司法書士33.5％、弁護士24.9％、社会福祉士20.4％、行政書士6.3％などです。後見人になることと、裁判所に出す書類を作ること、争いの代理をすることは別の仕事で、資格によって受けられる範囲が違います。自分の資格で何を受け、何をほかの専門家につなぐかを、所属する会の案内で確かめてから表にします。",
            "後見が最善とは限らないことも書きます。日常的なお金の管理の支援、任意後見、家族信託などを、それぞれ「向いている場合」「使えない場合」と一緒に並べます。判断能力がすでに下がっている場合に選べない方法は、そのことを先に書きます。",
            "公的な相談先として、市区町村の権利擁護の相談窓口、地域包括支援センター、社会福祉協議会へのリンクも載せます。事務所に来ない人を案内するページは、信頼できる説明として家族に読まれます。身寄りのない方の相談が多い事務所は、[身元保証・終身サポート事業のAI検索対策](/guide/lifetime-support-guarantor-service-ai-search/)も確かめてください。",
          ],
        },
        {
          heading: "事例と個人の情報：書いてよい形に直す",
          paragraphs: [
            "後見の事例は、病気・財産・家族の争いが重なるので、地域・年代・家族構成・時期を組み合わせるだけで誰のことか分かる場合があります。実際の事例を載せるより、「よくある相談の形」として作った例であると明記して、相談の内容、使える制度、かかる費用の項目、決まるまでの流れを書くほうが安全です。口コミの返信でも、その人が相談者であることや、家族の状態を書かないようにします。",
          ],
        },
        {
          heading: "構造化データ：LegalService と、相談ごとの Service",
          paragraphs: [
            `司法書士・弁護士の事務所には [LegalService](${SRC.legal}) が近い型です。社会福祉士など、法律事務所ではない事務所は LocalBusiness を使い、仕事の内容を説明に書きます。申立ての支援、任意後見契約の相談などを Service と Offer で出し、price には事務所の報酬だけを入れます。裁判所に納めるお金と後見人の報酬は、別にかかることを description に書きます。`,
            `Googleは、AIによる概要やAIモードのための特別な構造化データはないとし、構造化データをページに見えるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の金額は例で、相場ではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの事務所サイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」を選びます。業種は ProfessionalService になります。LegalService にしたい場合は、設定画面の「業種（schema.org型）」の欄を書き換えます。",
            "名前・住所・電話番号・営業時間をGoogleビジネスプロフィールと同じ表記で入れ、説明に、担当する人の資格、対応する地域、施設や自宅への訪問の可否を1〜2文で書きます。",
            "「成年後見の申立ての支援」「任意後見契約の相談」などを「サービス」に登録します（最大20件）。価格は事務所の報酬だけにし、別にかかる費用を説明に書きます。サービスはllms.txtにも載ります。",
            "「成年後見は廃止されたのですか」「全部でいくらかかりますか」「家族が後見人になれますか」の答えをよくある質問に入れ、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を成年後見のページに置きます。",
            "改正・費用・流れ・受けられる相談のページをllms.txtにまとめる場合は、下のフィルターを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "いまの制度と改正後の制度を分け、成立日・公布日・「施行日は政令で決まる」ことを書いた。",
            "改正の説明に、確認日と法務省のページへのリンクがある。",
            "すでに後見・保佐を利用している人の扱いを書いた。",
            "裁判所に納めるお金・事務所の報酬・選任後の報酬を分けた。",
            "任意後見の公証人の手数料を、公証役場で確かめた日つきで書いた。",
            "取下げには許可が必要なこと、候補者が選ばれない場合があることを書いた。",
            "受けられる相談と、ほかの専門家・公的な窓口につなぐ相談を分けた。",
            "担当する人の氏名・資格・所属する会を、公式の名簿と照合できる形で書いた。",
            "事例は作った例だと明記し、個人が分かる組み合わせがない。",
            "構造化データの金額と説明が、ページの表と一致している。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "「◯◯市 成年後見 相談 司法書士」「親の定期預金 解約 認知症 ◯◯市 相談先」「成年後見 法改正 いつから」のように、地域の質問と制度の質問を分けてAIに聞きます。地域の質問では事務所の名前が出るか、制度の質問では「もう始まった」「施行日が決まった」などの誤りがないかを見ます。事務所の答えが違っていたら、古いブログ記事が残っていないかを探し、直すか、新しいページへの案内を先頭に入れます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて確かめ、日付と出典を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるものです。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "成年後見の相談を受ける事務所のAI検索対策は、何から始めればいいですか？", a: "いまの制度と2026年の改正法の内容を、確認日つきで1ページに書き分けることからです。次に、裁判所に納めるお金・事務所の報酬・選任後の報酬を分けた表を置き、同じ内容を構造化データとllms.txtに出します。" },
        { q: "成年後見制度はもう廃止されたのですか？", a: `いいえ。後見と保佐を廃止して補助にまとめる法律は2026年6月17日に成立しましたが、成年後見の部分はまだ始まっていません（2026年12月16日確認）。公布から2年6か月以内の、政令で定める日に始まります。[法務省の説明](${SRC.moj})` },
        { q: "いま後見を利用している人は、改正後にどうなりますか？", a: `法務省の資料では、後見・保佐を利用中の人は、基本的にいまの内容で続けられます。新しい補助への移行や、後見開始などの審判の取消しを申し立てることもできます。[法務省の説明資料](${SRC.mojSlides})` },
        { q: "申立ての費用は、ページにどう書けばいいですか？", a: "申立ての手数料、登記の手数料、郵便切手、鑑定になった場合の費用、事務所の報酬を行に分けます。選任後の後見人の報酬は家庭裁判所が決めるものなので、別の行にして、事務所の報酬と混ざらないようにします。" },
        { q: "「当事務所が後見人になります」と書いてもいいですか？", a: "誰を選ぶかは家庭裁判所が決めるので、約束としては書けません。「候補者としてお引き受けできます」と書き、ほかの人が選ばれる場合もあることを添えます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも表示や順位は保証できません。できるのは、制度の時点・費用の内訳・受けられる相談をAIが読める形で出し、正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連するガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで相談のサービスとよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Guardianship Law Offices: Reform and Costs | Nurevo",
      description: "AEO for offices advising on adult guardianship: separate today's rules from coming changes, split court costs from your fees, add schema, set up WordPress.",
      h1: "AI search for adult guardianship offices: getting law changes and costs read correctly",
      lead: "If your office advises families on adult guardianship, AI search optimization (AEO) starts with two things: stating today's rules and upcoming changes separately, each with the date you checked, and showing court costs, your fee and the guardian's pay as three different amounts. Japan is a clear example. A law replacing its guardianship system passed in June 2026, but that part has not yet taken effect, so explanations of the old and new systems now sit side by side online. A dated page with clear conditions is harder for AI, and for a worried family, to misread.",
      intro: [
        "Written 16 December 2026 (JST). Material from Japan's Ministry of Justice, Supreme Court, Yokohama Family Court and Ministry of Health, Labour and Welfare, the US Department of Justice page and the articles discussed below were checked that day. The guide is for lawyers, judicial scriveners, social workers and other offices that take guardianship enquiries.",
        "Guardianship law differs by country, and in the US by state. This guide uses Japan's rules as its worked example; replace the facts with those of your own courts. AI answers change by day and by wording. This work makes your facts readable to AI; it does not guarantee that you will appear or rank higher, and it is not legal advice.",
      ],
      sections: [
        {
          heading: "What families ask AI: six question types",
          paragraphs: [
            `Japan's courts received 43,159 applications in 2025, about 3.2% more than the year before. The most common reasons given were managing or closing bank accounts (93.4%) and arranging care and daily life (74.2%), with more than one reason allowed ([Supreme Court statistics](${SRC.stats}), in Japanese). That suggests many enquiries start with a problem, such as "I can't get into my mother's account", rather than with the word guardianship. Use both the problem and the legal term in your headings.`,
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["The problem", "\"My father has dementia and the bank won't let me close his account. What can I do?\"", "What guardianship can do, the alternatives, who to contact first"],
              ["Law changes", "\"Is guardianship being abolished? Should I still apply now?\"", "When the law passed, that it is not yet in force, what happens to current users, the date checked"],
              ["Cost", "\"What does a guardianship application cost in total?\"", "Court costs, your fee, the guardian's pay after appointment"],
              ["Time", "\"How long does it take?\"", "Published court statistics, plus your own estimate for preparing documents"],
              ["Who is appointed", "\"Can a family member be the guardian?\"", "That the court decides, and that the person proposed is not always chosen"],
              ["Who to call", "\"Which office in Example City will visit a care home?\"", "Area served, home visits, consultation fee, the adviser's qualification"],
            ],
            caption: "The example questions illustrate this guide; they are not measured question frequencies.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `For law firms in general, [Juris Digital](${SRC.juris}) (updated 4 October 2026) and [Clio](${SRC.clio}) (13 March 2026) are strong, and both explain how to measure AI answers, but neither covers guardianship. [Nifty Marketing](${SRC.nifty}) (11 June 2026) covers elder law SEO and mentions guardianship only as a sample search. [Hackard Law](${SRC.hackard}) (1 October 2025) explains how guardianship lawyers charge, but gives no amounts for court costs. None of them shows structured data code.`,
            `In Japanese, articles by [a judicial scrivener office in Fukuoka](${SRC.fukuoka}) (updated 3 November 2026), [Sansel](${SRC.sansel}) (updated 6 October 2026) and [VSG](${SRC.vsg}) (updated 1 October 2026) get the dates of the reform right, but give no cost figures. This guide adds a before-and-after table for the reform, a cost table split by who is paid, structured data code, WordPress steps and a way to check the answers.`,
          ],
        },
        {
          heading: "Law changes: write \"now\", \"after the change\" and \"date checked\" separately",
          paragraphs: [
            `According to Japan's Ministry of Justice, the law revising the guardianship and will systems (Act No. 45 of 2026) passed on 17 June 2026 and was promulgated on 24 June 2026. The guardianship part takes effect on a date to be set by cabinet order, within two years and six months of promulgation ([Ministry of Justice](${SRC.moj}), in Japanese). Counting from that day, the latest date would be 24 December 2028. The documents checked for this guide gave no specific date.`,
            `These are the points AI is likely to mix up, based on the ministry's [overview](${SRC.mojPdf}) and [July 2026 slides](${SRC.mojSlides}) (both in Japanese):`,
          ],
          table: {
            head: ["Item", "The system now", "After the change takes effect"],
            rows: [
              ["Types", "Three: guardianship, curatorship and assistance", "Guardianship and curatorship are abolished and merged into assistance"],
              ["Powers", "A guardian has broad powers to represent the person and cancel transactions", "Powers are granted for specific acts, based on need and the person's consent. A \"special assistant\" scheme covers people who generally lack capacity"],
              ["How it ends", "Guardianship and curatorship cannot end unless the person's capacity recovers", "It can end when the family court finds it is no longer needed"],
              ["Reporting", "Carried out under family court supervision", "The assistant must report on the person's situation once a year"],
              ["Voluntary guardianship (agreed in advance)", "Takes effect only when a supervisor is appointed", "Where a supervisor is clearly unnecessary, the court can supervise directly. It can run alongside assistance"],
              ["People already under guardianship or curatorship", "—", "Can in principle continue on the current terms, or apply to move to the new system or to end it"],
            ],
            caption: "A summary checked on 16 December 2026. See the Ministry of Justice documents for the detailed conditions.",
          },
          after: [
            "Put one dated paragraph on your own page, for example: \"A law revising the guardianship system passed on 17 June 2026. The guardianship part is not yet in force, so applications are still made under the current three types. The start date will be set by cabinet order (checked 16 December 2026; source: Ministry of Justice).\" Phrases such as \"guardianship abolished\" or \"it can never be ended\", with no date, do not tell AI which system you mean.",
            "When the start date is set, update the page, the FAQ and the structured data on the same day. See [reviewing time-limited facts](/guide/agency-time-limited-facts-review/) for a way to manage this.",
          ],
        },
        {
          heading: "Costs: separate what goes to the court, to you and to the guardian",
          paragraphs: [
            "A line such as \"guardianship from $900\" invites AI to mix the one-off cost of applying with pay that continues after the appointment. Split costs by who is paid and when. Japan's figures show how the table works:",
          ],
          table: {
            head: ["Cost", "Amount in official documents (Japan)", "What to write on your page"],
            rows: [
              ["Application fee", "800 yen for guardianship or curatorship; 1,600 or 2,400 yen when powers are requested at the same time", "The amount for your most common type of case"],
              ["Registration fee", "2,600 yen", "The same"],
              ["Postage", "Varies by court", "A link to your local court's instructions"],
              ["Expert evaluation", "Generally about 50,000 to 100,000 yen; carried out in about 3.4% of cases closed in 2025", "That it applies only if the court orders one"],
              ["Your fee", "— (each office sets its own)", "The amount including tax, what is included, and what costs extra"],
              ["The guardian's pay", "Set by the family court and paid from the person's assets", "That your office does not set this amount freely"],
            ],
          },
          after: [
            `Amounts are from the [Yokohama Family Court guide](${SRC.yokohama}) (13th edition, January 2026); the evaluation rate is from the [Supreme Court statistics](${SRC.stats}). Both are in Japanese.`,
            `Give advance planning its own table. Japan's health ministry [lists](${SRC.voluntary}) a basic fee of 11,000 yen for the notarial deed, 1,400 yen for the registration request and 2,600 yen in stamps (page updated 10 September 2026). But notary fees were [revised on 1 October 2025](${SRC.notary}), and we could not confirm whether 11,000 yen is the revised amount. This is exactly the kind of figure to confirm at the source before you publish it, with a note of when and where you checked.`,
            "If you quote a \"typical fee\", name the survey and its year. If there is no source, leave it out and publish your own fee instead. See [pricing pages for AI search](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Explain the process, and what you cannot promise",
          paragraphs: [
            `Families often learn the hardest facts after applying. The [Yokohama Family Court guide](${SRC.yokohama}) explains that withdrawing an application needs the court's permission, that permission is in principle not given just because the proposed person was not chosen, and that the court may appoint someone else. Saying so early gives AI something accurate to use when asked "Can I be my mother's guardian?"`,
          ],
          list: [
            "Who can apply: in Japan, the person, their spouse, relatives within the fourth degree, the mayor of the municipality and some others.",
            "Time: in 2025, about 71.1% of cases closed within two months and 93.8% within four. That is time at the court; give your own estimate for preparing the documents separately.",
            "Who is appointed: in 2025, 16.4% were relatives and 83.6% were not. But a relative was proposed in only about 19.7% of cases, so this does not mean that courts refuse families.",
            "What not to write: \"A family member will be appointed\" or \"We will be the guardian\". The court decides. \"We can be proposed as guardian\" is a fact you can state.",
            "After the appointment: separate cases where your office is proposed as guardian from cases where a relative is guardian and you advise them.",
          ],
        },
        {
          heading: "What you take on, what you refer, and the alternatives",
          paragraphs: [
            "Several professions work in guardianship. Among the non-relatives appointed in Japan in 2025, 33.5% were judicial scriveners, 24.9% lawyers, 20.4% social workers and 6.3% administrative scriveners. Acting as guardian, preparing court documents and representing someone in a dispute are different jobs, and what you may do depends on your qualification. Check your professional body's guidance, then list what you take on and what you refer.",
            `Say when guardianship is not the best answer. The US Department of Justice lists alternatives such as a power of attorney for finances, a health care advance directive, a trust, supported decision-making and a representative payee, and notes that state laws treat guardianship as a last resort ([Guardianship Overview](${SRC.doj}), updated 30 September 2024). For each option available where you work, write when it fits and when it is too late to use it.`,
            "Link to public help desks too, such as your local court, the municipality or a community support centre. If many of your clients have no close family, see [AI search for guarantor and lifetime support services](/guide/lifetime-support-guarantor-service-ai-search/).",
          ],
        },
        {
          heading: "Case stories and privacy",
          paragraphs: [
            "Guardianship cases combine illness, money and family conflict, so town, age, family structure and date together can identify someone even without a name. Instead of a real case, write a made-up example, say clearly that it is made up, and cover the problem, the options, the cost items and the steps. In replies to reviews, do not confirm that the writer was a client or mention a relative's condition.",
          ],
        },
        {
          heading: "Structured data: LegalService plus a Service for each type of help",
          paragraphs: [
            `[LegalService](${SRC.legal}) is the closest type for a law office. An office that is not a law practice, such as an independent social worker, can use LocalBusiness and describe its work in the description. Publish application support and advance planning as Service with an Offer, and put only your own fee in price. Say in the description that court costs and the guardian's pay are separate.`,
            `Google says there is no special structured data for AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn})). The amounts below are examples, not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService, change the \"Business type (schema.org type)\" field in the settings.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, give the adviser's qualification, the area served and whether you visit homes and care facilities, in one or two sentences.",
            "Add \"Help with a guardianship application\", \"Advance planning\" and so on as Services (up to 20). Put only your fee in the price, and the separate costs in the description. Services also appear in llms.txt.",
            "Add answers to \"Has guardianship been abolished?\", \"What does it cost in total?\" and \"Can a family member be the guardian?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your guardianship page.",
            "To group the reform, cost, process and scope pages in llms.txt, add the filter below.",
            "Open /llms.txt to check it, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publication checklist",
          list: [
            "The current rules and the coming changes are separate, with the dates the law passed and takes effect (or \"not yet set\").",
            "The explanation of the change has the date checked and a link to the official page.",
            "What happens to people already under guardianship is stated.",
            "Court costs, your fee and the guardian's pay are separated.",
            "Notary or registration fees were confirmed at the source, with the date.",
            "The page says whether an application can be withdrawn, and that the person proposed may not be appointed.",
            "What you take on is separate from what you refer to other professionals or public help desks.",
            "The adviser's name, qualification and professional body can be checked against an official register.",
            "Example cases are marked as made up, and no combination of details identifies anyone.",
            "Amounts and descriptions in the structured data match the tables on the page.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Ask AI local questions and rule questions separately: \"guardianship help Example City home visit\", \"parent with dementia bank account Example City who to ask\", \"when does the new guardianship law start\". For local questions, see whether your office appears. For rule questions, look for errors such as \"the new law is already in force\". If the answer about your office is wrong, look for an old blog post that caused it, then correct it or put a pointer to the current page at the top.",
            "AI answers change from one run to the next, so repeat the same questions over time and record the date and the sources cited. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both look at a sample of answers. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a guardianship office start with AI search?", a: "Start with one page that separates the current rules from coming changes, with the date you checked. Then add a table that separates court costs, your fee and the guardian's pay, and publish the same facts in structured data and llms.txt." },
        { q: "Has Japan abolished adult guardianship?", a: `Not yet. A law that abolishes guardianship and curatorship and merges them into assistance passed on 17 June 2026, but the guardianship part was not in force as of 16 December 2026. It starts on a date set by cabinet order within two years and six months of promulgation. [Ministry of Justice, in Japanese](${SRC.moj})` },
        { q: "What happens to people who already have a guardian in Japan?", a: `According to the Ministry of Justice, people under guardianship or curatorship can in principle continue on the current terms. They can also apply to move to the new assistance system or to have the current order cancelled. [Ministry slides, in Japanese](${SRC.mojSlides})` },
        { q: "How should we show the cost of an application?", a: "Use separate rows for the application fee, registration, postage, an evaluation if ordered, and your own fee. In Japan the court sets the guardian's pay after the appointment, so give it its own row, away from your fee." },
        { q: "Can we write \"we will act as guardian\"?", a: "Not as a promise, because the court decides who is appointed. Write that you can be proposed as guardian, and add that the court may appoint someone else." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our office?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish dated rules, itemised costs and your scope in a form AI can read, and keep checking whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
