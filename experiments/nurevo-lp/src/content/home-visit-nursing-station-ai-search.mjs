// Content page (industry): AI search (AEO) for 訪問看護ステーション (home-visit
// nursing stations) in Japan. Angle: the conditional questions families,
// hospital discharge staff, care managers and doctors ask AI before choosing a
// station ("a home nursing station in X that answers at night", "one that does
// psychiatric home nursing", "can my mother use medical insurance for this"),
// answered with facts the station already holds: service area in towns, the
// 24-hour arrangement split into phone consultation and emergency visits, the
// 精神科訪問看護 届出, which insurance applies and who issues the 指示書, staff and
// therapists, and how to start. Separate from home-care-agency-ai-search
// (unmerged #232: 訪問介護・居宅介護支援), nursing-care-facility-ai-search
// (residential homes), medical-clinic-ai-search (clinics), recruiting-page-ai-
// search (hiring nurses).
//
// Written 2026-12-14 11時 (JST).
//
// Nurevo facts (plugin 0.9.2 includes/setup-wizard.php, readme.txt): wizard
// card "クリニック・歯科" (Clinic or dental) publishes MedicalBusiness; services
// (Service + Offer, also listed in llms.txt); FAQ block / [nurevo_faq]; filter
// webmcp_canary_llms_txt_lines; the plugin does not output areaServed; free
// monthly check: three questions to Perplexity built from business type and
// area, never the name; Pro measurement (beta) on Perplexity. 0.9.1+ coexists
// with SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0,
// Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-14):
// - 全国訪問看護事業協会「令和7年度 訪問看護ステーション数 調査結果」: 稼働 18,754
//   (令和7年4月1日現在; 指定 19,314, 休止 560); 令和6年4月1日 17,329.
// - eWeLL press release (PR TIMES, 2026-06-19), citing the association's 令和8年度
//   survey: 20,051 at 2026-04-01 (+1,297). Primary PDF not opened -> stated as
//   "reported by".
// - 近畿厚生局「訪問看護」資料 (000427700.pdf): 医療保険 or 介護保険 by age,
//   disease and condition; 要介護・要支援 -> 介護保険 first, except 特別訪問看護
//   指示書 (急性増悪等), 厚生労働大臣が定める疾病等 (別表第7: 末期の悪性腫瘍 etc.),
//   精神疾患 (認知症以外); 主治医 issues the 訪問看護指示書 to the station the
//   user chooses.
// - 厚労省 保険局医療課「令和6年度診療報酬改定の概要（訪問看護）」(001251538.pdf):
//   24時間対応体制加算 split into イ (負担軽減の取組, two or more items incl. ア or
//   イ) and ロ; staff other than 保健師・看護師 may take the 連絡相談 under
//   conditions incl. 届出 (別紙様式2); 特別訪問看護指示書 = 一時的に頻回（週4日以上）,
//   14 days.
// - 四国厚生支局 届出 page (kijun_r6): 精神科訪問看護基本療養費 is a 届出 item;
//   24時間対応体制加算イ/ロ are 届出 items.
// - 厚労省「令和8年度診療報酬改定について【訪問看護ステーション向け】」(令和8年9月4日版,
//   001745825.pdf): new 機能強化型訪問看護管理療養費4 for stations providing
//   精神科訪問看護 in cooperation with the community; 訪問看護医療情報連携加算
//   requires 掲示 and, in principle, web posting (grace to 2026-09-30).
// - 介護報酬（令和6年度）愛知県資料: 緊急時訪問看護加算 (I) 600単位/月 / (II) 574単位/月
//   for stations; (I) adds 負担軽減の体制.
// - 日本訪問看護財団 報告書 (令和8年3月, 001712374.pdf, 2025年7月時点, 2,259 stations
//   answered): 介護保険 visit users median 44, 医療保険 median 18, 精神科訪問看護基本
//   療養費 users mean 5.6 / median 1.
// Not stated (not verified): 2026 amounts for 24時間対応体制加算, any rule that
// applies the medical advertising guideline to stations, copayment percentages,
// market fee ranges, the 2025-04 介護 web posting duty for 訪問看護 specifically.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  zenhokanR7: "https://www.zenhokan.or.jp/wp-content/uploads/r7-research.pdf",
  ewell: "https://prtimes.jp/main/html/rd/p/000000141.000026391.html",
  kinkiInsurance: "https://kouseikyoku.mhlw.go.jp/kinki/000427700.pdf",
  revision2024: "https://www.mhlw.go.jp/content/12400000/001251538.pdf",
  revision2026: "https://www.mhlw.go.jp/content/12400000/001745825.pdf",
  shikokuForms: "https://kouseikyoku.mhlw.go.jp/shikoku/shinsei/shido_kansa/kango/kijun_r6.html",
  aichiKaigo: "https://www.pref.aichi.jp/uploaded/attachment/505215.pdf",
  jvnfReport: "https://www.mhlw.go.jp/content/001712374.pdf",
  kaigokensaku: "https://www.kaigokensaku.mhlw.go.jp/",
  medicalBusiness: "https://schema.org/MedicalBusiness",
  service: "https://schema.org/Service",
  sungrove: "https://www.sungrove.co.jp/visit-nursing-marketing/",
  uravation: "https://uravation.com/llmo/houmon-kango-llmo-taisaku/",
  stocksun: "https://stock-sun.com/column/home-nursing-marketing/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/service/nursing/home-nursing-station-priority/",
  ascii: "https://ascii.jp/elem/000/004/423/4423273/",
  medbridge: "https://www.medbridge.com/blog/best-seo-practices-home-health-agencies",
  birdeye: "https://birdeye.com/blog/healthcare-ai-search-visibility/",
  mgma: "https://www.mgma.com/articles/why-chatgpt-has-probably-never-named-your-practice",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例訪問看護ステーション（例）",
      "description": "◯◯市東部（◯◯町・◯◯町・◯◯町）にご自宅を訪問する訪問看護ステーションです。医療保険・介護保険の訪問看護を行い、精神科訪問看護の届出をしています。24時間、看護師が電話で相談を受け、必要なときは緊急で訪問します（ご契約の方のみ）。理学療法士2名が在籍し、リハビリの訪問もできます。新しいご利用の受け入れ状況は毎週月曜に更新しています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "areaServed": ["◯◯市◯◯町", "◯◯市◯◯町", "◯◯市◯◯町"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    {
      "@type": "Service",
      "name": "精神科訪問看護",
      "serviceType": "訪問看護",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "精神科訪問看護の届出をしています。主治医の精神科訪問看護指示書にもとづいて訪問します。費用は加入している保険の利用者負担のとおりで、保険外の費用は料金のページに書いています。"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Home Nursing Station",
      "description": "A home-visit nursing station serving the east of Example City (North, Central and Riverside districts). We provide home nursing under both medical and long-term care insurance and are registered for psychiatric home nursing. A nurse answers the phone 24 hours a day and makes an emergency visit when needed (contracted clients only). Two physiotherapists on staff also make rehabilitation visits. Our availability for new clients is updated every Monday.",
      "url": "https://example.com/",
      "telephone": "+81-00-0000-0000",
      "areaServed": ["North district", "Central district", "Riverside district"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example Prefecture",
        "addressLocality": "Example City",
        "streetAddress": "1-2-3 Example-cho"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    {
      "@type": "Service",
      "name": "Psychiatric home nursing",
      "serviceType": "Home nursing",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "Registered for psychiatric home nursing. Visits follow the doctor's psychiatric home nursing instruction. Charges follow the copayment of your insurance; charges outside insurance are listed on our fees page."
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// ご家族・病院・ケアマネジャー・主治医が最初に確かめるページを、llms.txt の1つの見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## ご利用の相談の前に（ご家族・病院の退院支援の方・ケアマネジャー・主治医の方へ）';
    $lines[] = '';
    $lines[] = '- [新しいご利用の受け入れ状況（曜日・地域ごと、毎週月曜更新）](https://example.jp/availability/)';
    $lines[] = '- [訪問する地域（町名まで）と、地域外のご相談](https://example.jp/area/)';
    $lines[] = '- [24時間の電話相談と緊急訪問のしくみ](https://example.jp/24h/)';
    $lines[] = '- [精神科訪問看護・リハビリ・小児の対応](https://example.jp/services/)';
    $lines[] = '- [医療保険と介護保険、指示書、ご利用までの流れ](https://example.jp/start/)';
    $lines[] = '- [料金（保険外の費用・キャンセル）](https://example.jp/fees/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the pages families, discharge staff, care managers and doctors check first under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Before you ask about a new client (families, hospital discharge staff, care managers, doctors)';
    $lines[] = '';
    $lines[] = '- [Availability for new clients by weekday and district (updated every Monday)](https://example.com/availability/)';
    $lines[] = '- [Visiting area, down to district, and requests from outside it](https://example.com/area/)';
    $lines[] = '- [How 24-hour phone consultation and emergency visits work](https://example.com/24h/)';
    $lines[] = '- [Psychiatric home nursing, rehabilitation and children](https://example.com/services/)';
    $lines[] = '- [Medical or long-term care insurance, the instruction form, and how to start](https://example.com/start/)';
    $lines[] = '- [Fees (charges outside insurance, cancellation)](https://example.com/fees/)';
    return $lines;
});`;

export default {
  slug: "home-visit-nursing-station-ai-search",
  targetQueries: [
    "訪問看護ステーション AI検索対策",
    "訪問看護 集客 ChatGPT",
    "訪問看護 ホームページ 書くこと 24時間対応",
    "home health agency AI search",
    "home nursing agency ChatGPT visibility",
    "home health AEO",
  ],
  related: ["medical-clinic-ai-search", "nursing-care-facility-ai-search", "recruiting-page-ai-search", "faq-page-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "訪問看護ステーションのAI検索対策：地域・24時間・精神科 | Nurevo",
      description: "訪問看護ステーションのAI検索対策。対応地域を町名で、24時間対応を「電話相談」と「緊急訪問」に分けて、精神科訪問看護の届出、医療保険と介護保険、指示書と利用までの流れを書く方法と、構造化データ・WordPressの手順。",
      h1: "訪問看護ステーションのAI検索対策：対応地域・24時間対応の体制・精神科訪問看護の有無をAIに正しく読ませる手順",
      lead: "訪問看護ステーションのAI検索対策（AEO）でいちばん大事なのは、ご家族や病院の退院支援の担当者、ケアマネジャーがAIに聞く「条件つきの質問」に答えられる事実を、ページに書いておくことです。具体的には、訪問する地域を町名まで、24時間対応を「電話で相談を受ける」と「緊急で訪問する」に分けて、精神科訪問看護の届出の有無、医療保険と介護保険のどちらで使えるか、主治医の指示書から始まる利用までの流れ、新しい利用者の受け入れ状況を日付つきで書きます。全国のステーションは2万か所を超えたと報じられており、AIが比べるときに「書いてあるか」がそのまま差になります。",
      intro: [
        "作成日：2026年12月14日（JST）。厚生労働省・地方厚生局の資料、全国訪問看護事業協会の調査、本文で取り上げた上位記事は、2026年12月14日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがステーションの事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、報酬の算定や届出の要件は、この記事ではなく、最新の告示・通知と地方厚生局・自治体の案内で確かめてください。",
      ],
      sections: [
        {
          heading: "誰が、AIに何を聞くのか：5つの質問の型",
          paragraphs: [
            "訪問看護を探すのは、本人より周りの人であることが多いサービスです。退院の日が決まって急いで探すご家族、受け入れ先を探す病院の退院支援の担当者、ケアプランに入れるステーションを探すケアマネジャー、指示書を出す主治医の医療機関。どの人も「◯◯町に来てくれて、夜も対応できて、精神科もできるところ」のように、条件をいくつも重ねて聞きます。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["地域", "「◯◯市◯◯町に来てくれる訪問看護は？」", "訪問する地域（町名）、地域外の相談の可否、事業所の所在地"],
              ["夜間・休日", "「夜中に具合が悪くなったら電話できる訪問看護ステーションは？」", "24時間の電話相談の有無、緊急訪問の有無、休日の計画的な訪問の有無"],
              ["対応できる人", "「精神科の訪問看護をしているところは？」「小児も見てくれる？」「リハビリだけでも？」", "精神科訪問看護の届出、小児・難病・終末期の対応、理学療法士などの在籍"],
              ["保険と始め方", "「母は要介護2。医療保険と介護保険のどっちになる？」「指示書は誰が書く？」", "保険の使い分けの説明、主治医の訪問看護指示書、相談から初回訪問までの流れ"],
              ["空き", "「今月から入れる？」「週3回来てもらえる？」", "受け入れ状況（曜日・地域ごと）と、その更新日"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月14日に、「訪問看護ステーション 集客」「訪問看護 AI検索 対策」「home health agency AI search」などで上位の記事を日本語と英語で8本読みました。日本語では[サングローブ](${SRC.sungrove})（2026年7月24日更新）、[StockSun](${SRC.stocksun})（2026年9月24日更新）、[キャククル](${SRC.kyakukuru})（2026年12月7日更新）が、MEO・SEO・SNS・営業など集客の手段を並べています。紹介に頼る状態から抜け出す、という問題意識は役に立ちますが、AI検索の話はなく、24時間対応や医療保険・介護保険の書き方にも触れていません。一部の記事には出典のない費用の目安や、2012年の資料にもとづく古い推計が残っていました。`,
            `AI検索に絞った記事では[uravation](${SRC.uravation})（2026年9月19日）が最も近く、家族は費用、看護師は働き方を聞くという整理や、24時間対応と対応地域を具体的に書く考え方はこの記事と同じです。ただし、指示書や保険の使い分けを公的な資料で示しておらず、構造化データは項目名だけで、WordPressでの手順や確かめ方はありません。英語では[Medbridge](${SRC.medbridge})（2026年8月15日）が、サービス地域ごと・サービスごとのページと「問い合わせと紹介の件数で測る」ことを勧めていて有益ですが、米国のMedicareの制度が前提です。[Birdeye](${SRC.birdeye})と[MGMA](${SRC.mgma})（2026年5月20日、筆者は自社サービスの創業者と開示）は医療機関全般で、MGMAは200の診療所をAIに聞いても1件も名前が出なかったという調査を載せています。この記事は、日本の制度に沿って書く項目、24時間対応の分け方、構造化データとWordPressの手順、確かめ方を補います。`,
          ],
        },
        {
          heading: "制度の事実：AIが取り違えやすい3つ",
          paragraphs: [
            `訪問看護の質問には、制度の知識が混ざります。ページの説明があいまいだと、AIが一般論で補って間違えることがあります。次の3つは、公的な資料に沿って、自分のステーションの言葉で書いておきます。`,
          ],
          list: [
            `保険の使い分け：近畿厚生局の資料は、訪問看護は年齢・病気・状態によって医療保険か介護保険が使われ、要介護・要支援の人は原則として介護保険が優先されるが、急性増悪などで主治医から特別訪問看護指示書が出た場合や、厚生労働大臣が定める疾病等（末期の悪性腫瘍など）の場合は医療保険になると説明しています（[近畿厚生局の資料](${SRC.kinkiInsurance})）。精神疾患（認知症以外）の人も医療保険の対象として挙げられています。ページには「どちらになるかは状態によって決まり、初回の相談で一緒に確かめます」と書き、決めつけた表現は避けます。`,
            `始め方：同じ資料は、主治医が訪問看護の必要を認め、利用者が選んだステーションに訪問看護指示書を出すと説明しています。「指示書は主治医が書くこと」「主治医に頼みにくいときは、ステーションから連絡できるか」「病院の退院前に相談できるか」を、相談から初回訪問までの流れとして書きます。特別訪問看護指示書は、急性増悪などで一時的に頻回（週4日以上）の訪問が必要なときのもので、有効期間は14日間と説明されています（[令和6年度診療報酬改定の概要・訪問看護](${SRC.revision2024})、40ページ）。`,
            `24時間対応：令和6年度の改定で、医療保険の24時間対応体制加算は、夜間対応の負担を軽くする取り組みをしているかどうかで2つに分かれ、条件を満たして届け出れば、保健師・看護師以外の職員が電話の連絡相談を受ける形も認められました（同資料26・28ページ）。介護保険の緊急時訪問看護加算も、負担軽減の体制の有無で（Ⅰ）と（Ⅱ）に分かれています（[介護報酬の改定資料（愛知県）](${SRC.aichiKaigo})）。つまり「24時間対応」と書くだけでは、誰が電話を受けるのか、訪問まで来てくれるのかが読む人にもAIにも伝わりません。次の節の書き方で分けます。`,
          ],
          after: [
            `精神科訪問看護を行うには届出が必要で、地方厚生局の届出の一覧にも載っています（[四国厚生支局の届出の案内](${SRC.shikokuForms})）。令和8年度の改定では、地域と連携して精神科訪問看護を行うステーションを評価する機能強化型訪問看護管理療養費4が新しく設けられました（[令和8年度診療報酬改定について・訪問看護ステーション向け](${SRC.revision2026})、令和8年9月4日版）。日本訪問看護財団の調査（2025年7月時点、2,259事業所が回答）では、精神科訪問看護基本療養費を算定した利用者数は1事業所あたり平均5.6人、中央値1人で、行っているステーションと行っていないステーションの差が大きいことがわかります（[報告書](${SRC.jvnfReport})）。だからこそ「精神科訪問看護の届出をしています」と書くことが、AIが条件に合うステーションを選ぶ材料になります。`,
          ],
        },
        {
          heading: "ページに書く事実の一覧と、書き方の例",
          paragraphs: [
            "次の表は、AIの質問に答えるためにページに書いておきたい事実です。どれも、ステーションがすでに持っている情報です。",
          ],
          table: {
            head: ["項目", "書き方の例", "避けたい書き方"],
            rows: [
              ["訪問する地域", "「◯◯市の◯◯町・◯◯町・◯◯町。それ以外の地域もご相談ください（片道30分以内が目安）」", "「◯◯市周辺」だけ"],
              ["24時間の電話相談", "「契約している方からの電話に、24時間、看護師が出ます」（看護師以外が受ける体制なら、その旨と、看護師へのつなぎ方）", "「24時間365日安心」だけ"],
              ["緊急訪問", "「電話で相談したうえで、必要なときは夜間・休日も訪問します。初めての方の夜間の受け入れはしていません」", "電話相談と訪問の区別がない"],
              ["休日の計画的な訪問", "「土日・祝日も、計画に入っていれば訪問します」", "営業時間だけ書いて休日の訪問が不明"],
              ["精神科訪問看護", "「精神科訪問看護の届出をしています。精神科の主治医の指示書で訪問します」", "「こころのケアもします」だけ"],
              ["対象とできること", "小児、難病、がんの終末期、人工呼吸器、看取り、リハビリ（理学療法士◯名）など、受けられるものと受けられないもの", "「どんな方でも」"],
              ["保険と始め方", "「医療保険・介護保険のどちらでも使えます。どちらになるかは状態によって決まります。主治医に訪問看護指示書を書いてもらって始めます」", "保険の説明がない、決めつける"],
              ["受け入れ状況", "「2026年12月14日時点：平日午前は◯◯町のみ受け入れ可、夜間対応の新規は1名まで」", "日付のない「空きあり」"],
              ["保険外の費用", "交通費、保険の対象にならない長時間の訪問、キャンセルの扱いなどを料金のページに", "「別途」だけ"],
              ["スタッフ", "看護師・准看護師・理学療法士などの人数と、専門の資格（認定看護師など）がある場合はその分野", "顔写真と名前だけ"],
            ],
            caption: "表は書き方の例です。報酬の算定要件の説明ではありません。費用の相場も示していません。",
          },
          after: [
            "受け入れ状況は、AIに一番聞かれやすく、一番古くなりやすい事実です。「満員です」と書いたまま半年たつと、AIは空いていても候補から外すかもしれません。週に1回など決まった間隔で更新し、更新した日をページに書きます。",
          ],
        },
        {
          heading: "紹介する人向けのページを1枚つくる",
          paragraphs: [
            "訪問看護の新しい利用者の多くは、病院やケアマネジャー、主治医からの紹介で来ます。これらの人がAIや検索で知りたいのは、ご家族とは違う事実です。「病院・ケアマネジャー・主治医の方へ」というページを1枚つくり、次のことをまとめておくと、AIが「紹介先」を聞かれたときにも答えの材料になります。",
          ],
          list: [
            "相談の窓口（電話・FAX・メール）と受付時間、退院前カンファレンスへの参加の可否",
            "受け入れ状況（曜日・地域ごと）と更新日",
            "受けられる医療処置（例：点滴、在宅酸素、胃ろう、人工呼吸器、ストーマ）と、受けられないもの",
            "精神科訪問看護の届出、小児の対応、リハビリ職の人数",
            "指示書の送り先と、報告書・計画書を送る方法",
            "ICTでの情報連携をしている場合は、使っている仕組み",
          ],
          after: [
            `令和8年度の改定資料では、ICTを使った連携の体制を評価する訪問看護医療情報連携加算の要件に、その体制をステーションに掲示し、掲示事項を原則としてウェブサイトにも載せることが含まれています（[改定資料](${SRC.revision2026})、33ページ）。この加算を届け出ている場合は、このページがその掲載先にもなります。要件の詳細は最新の通知で確かめてください。`,
          ],
        },
        {
          heading: "構造化データ：MedicalBusiness と Service で事実をそろえる",
          paragraphs: [
            `AIはページの本文を読みますが、構造化データ（JSON-LD）があると、事業所名・住所・電話・時間・サービスを取り違えにくくなります。訪問看護ステーションには、schema.org の [MedicalBusiness](${SRC.medicalBusiness}) を使い、精神科訪問看護やリハビリは [Service](${SRC.service}) として分けて書くのがわかりやすい形です。訪問看護だけを表す専用の型はありません。下は例です（架空のステーション）。`,
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データの中身は、ページの本文、Googleビジネスプロフィール、介護サービス情報公表システムに載せている内容と同じにします。どこかが古いと、AIが古いほうを答えることがあります。営業時間（事務所の受付時間）と、24時間の電話相談は別のものなので、営業時間を「24時間」にはせず、24時間の体制は説明と本文に書きます。",
          ],
        },
        {
          heading: "WordPressのステーションのサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「クリニック・歯科」を選びます。業種の型は MedicalBusiness として出力されます。",
            "ステーション名・住所・電話番号を、Googleビジネスプロフィールと介護サービス情報公表システムと同じ表記で入れます。営業時間には事務所の受付時間を入れ、説明には訪問する地域・24時間の電話相談と緊急訪問の有無・精神科訪問看護の届出を1〜3文で書きます。",
            "訪問看護（医療保険・介護保険）、精神科訪問看護、リハビリの訪問、小児の訪問看護などを「サービス」に分けて登録します。サービスは llms.txt にも載ります。",
            "「◯◯町は来てもらえますか」「夜中に電話していいですか」「精神科の訪問看護はできますか」「医療保険と介護保険のどちらになりますか」「指示書はどうすればいいですか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を各ページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "受け入れ状況・地域・24時間の体制・始め方のページを llms.txt の見出しにまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで足します。Nurevo AEO は areaServed を出力しないので、訪問する地域は説明と本文に書きます。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。受け入れ状況を更新したら、ページの更新日も書き換えます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。看護師の採用ページは[採用ページのAI検索対策](/guide/recruiting-page-ai-search/)、診療所を併設している場合は[クリニックのAI検索対策](/guide/medical-clinic-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "訪問する地域が町名まで書いてあり、地域外の相談の可否もわかる",
            "24時間対応が「電話相談」と「緊急訪問」に分けて書いてあり、誰が電話を受けるかがわかる",
            "休日の計画的な訪問の有無が書いてある",
            "精神科訪問看護の届出の有無、小児・難病・終末期・リハビリの対応が書いてある",
            "医療保険と介護保険について、決めつけずに、状態で決まることと確かめ方が書いてある",
            "主治医の訪問看護指示書から初回訪問までの流れが書いてある",
            "受け入れ状況に日付があり、決まった間隔で更新している",
            "保険外の費用とキャンセルの扱いが料金のページにある",
            "病院・ケアマネジャー・主治医向けのページがある",
            "名前・住所・電話・時間が、サイト・構造化データ・Googleビジネスプロフィール・公表システムでそろっている",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            `ページを整えたら、紹介する人やご家族が聞きそうな質問をAIに聞いてみます。「◯◯市◯◯町 訪問看護 24時間」「◯◯市 精神科訪問看護」「◯◯市 訪問看護 リハビリ 土日」などです。名前が出るか、出たときに地域・24時間の体制・精神科の届出・受け入れ状況を正しく答えているかを見ます。「24時間訪問します」と言い過ぎていたり、古い受け入れ状況を答えていたりしたら、原因のページを直します。直し方は[AIが自社の情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)にまとめています。全国のステーション数は、全国訪問看護事業協会の調査で2025年4月1日に稼働18,754か所（[令和7年度の調査結果](${SRC.zenhokanR7})）、2026年4月1日には20,051か所と報じられています（[同協会の令和8年度の調査を引いたeWeLLの発表](${SRC.ewell})）。同じ地域に候補が多いほど、AIは条件に合う事実が書いてあるところを選びやすくなります。`,
            "AIの回答は聞くたびに変わるので、同じ質問を時間をおいて繰り返し、記録を残します。Nurevo AEO では、無料・Standard でも、業種と地域から作った3つの質問（名前は入れません）を月1回 Perplexity に聞き、名前やサイトが出たかを記録します。Pro（月14,800円〜）では、ベータ版のAI登場率の計測で、比較や推移も見られます（現在は Perplexity）。どちらも回答の一部を見る計測で、すべての回答を見るものではありません。あわせて、紹介の件数と問い合わせの件数も毎月記録すると、AIでの見え方と実際の相談の関係がわかります。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "訪問看護ステーションのAI検索対策は、何から始めればいいですか？", a: "訪問する地域を町名で、24時間対応を「電話相談」と「緊急訪問」に分けて、精神科訪問看護の届出の有無、保険と始め方、日付つきの受け入れ状況をページに書くことから始めます。そのうえで、同じ事実を構造化データ（MedicalBusiness＋Service）と llms.txt にも出し、Googleビジネスプロフィールと介護サービス情報公表システムの内容とそろえます。" },
        { q: "「24時間対応」とだけ書くのはだめですか？", a: "だめではありませんが、伝わりません。24時間の体制には、電話で相談を受けることと、必要なときに訪問することがあり、令和6年度の改定では看護師以外の職員が電話を受ける形も条件つきで認められました。誰が電話を受けるのか、訪問まで来るのか、契約している人だけか、を分けて書くと、AIも正しく答えやすくなります。" },
        { q: "医療保険か介護保険かを、ページで言い切ってもいいですか？", a: "言い切らないほうが安全です。公的な資料では、要介護・要支援の人は原則として介護保険ですが、特別訪問看護指示書が出た場合や、厚生労働大臣が定める疾病等、精神疾患（認知症以外）などでは医療保険になると説明されています。「状態によって決まり、初回の相談で一緒に確かめます」と書き、制度の説明は公的な資料へリンクします。" },
        { q: "受け入れがいっぱいのときは、ページから消したほうがいいですか？", a: "消すより、日付つきで「いまは◯◯町の平日午前のみ受け入れ可」「新規は◯月から」と書くほうが役に立ちます。決まった間隔で更新し、更新日を書きます。古い「満員」がAIに残ると、空いたあとも候補から外れることがあります。" },
        { q: "構造化データの型は何を使えばいいですか？", a: "訪問看護だけを表す専用の型はないので、MedicalBusiness を使い、精神科訪問看護やリハビリなどを Service として分けるのがわかりやすい形です。中身はページの本文と同じにします。Nurevo AEO では、設定ウィザードで「クリニック・歯科」を選ぶと MedicalBusiness として出力されます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "これでChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わり、表示や順位を保証できるツールや方法はありません。できるのは、地域・24時間の体制・精神科の届出・受け入れ状況をAIが読める形で書き、出ているか、正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIにどう読まれているかを確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでサービスとよくある質問を無料で出せます。",
        label: "無料でAI対応度をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPT は OpenAI の、Perplexity は Perplexity AI の、Google は Google LLC の商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit はそれぞれの権利者の商標です。Nurevo はこれらの企業と提携していません。",
    },
    en: {
      title: "AI search for home nursing stations in Japan | Nurevo",
      description: "AI search for home nursing stations in Japan: visiting area by district, 24-hour cover split into phone and visits, psychiatric nursing, insurance, and WordPress steps.",
      h1: "AI search for home-visit nursing stations: getting AI to read your visiting area, 24-hour cover and psychiatric home nursing correctly",
      lead: "The most important part of AI search optimisation (AEO) for a home-visit nursing station in Japan is to publish the facts that answer the conditional questions families, hospital discharge staff and care managers put to AI. Write your visiting area down to the district, split 24-hour cover into \"we answer the phone\" and \"we come out\", say whether you are registered for psychiatric home nursing, explain whether medical or long-term care insurance applies and how a doctor's instruction starts the service, and post your availability for new clients with a date. More than 20,000 stations are now reported to be operating across Japan, so when AI compares them, whether a fact is written down is itself the difference.",
      intro: [
        "Written 14 December 2026 (JST). The Ministry of Health, Labour and Welfare and regional bureau documents, the National Association for Visiting Nurse Service survey and the top-ranking articles discussed here were checked on 14 December 2026.",
        "AI answers vary by day and by how the question is asked. The steps here help AI read your station's facts correctly; they do not guarantee that you will appear in AI answers or rank higher. Check fee and registration requirements against the latest official notices and your regional bureau or local government, not this article.",
      ],
      sections: [
        {
          heading: "Who asks AI, and what they ask: five kinds of question",
          paragraphs: [
            "Home nursing is usually found by the people around the patient: a family member whose parent is about to be discharged, a hospital discharge planner looking for a station to hand over to, a care manager adding nursing to a care plan, or the doctor's clinic that writes the instruction. Each of them stacks conditions: \"a station that visits this district, takes night calls and does psychiatric nursing\". The kinds of question, and the facts AI needs to answer them, are below.",
          ],
          table: {
            head: ["Kind of question", "Example", "Facts AI needs"],
            rows: [
              ["Area", "\"Which home nursing station visits [district] in [city]?\"", "Visiting area by district, whether you consider requests from outside it, office address"],
              ["Nights and weekends", "\"A home nursing station I can phone in the middle of the night\"", "Whether you take phone calls 24 hours, whether you make emergency visits, whether planned visits continue at weekends"],
              ["Who you can care for", "\"Which stations do psychiatric home nursing?\" \"Do they see children?\" \"Rehab only?\"", "Psychiatric home nursing registration; children, rare diseases, end-of-life care; physiotherapists on staff"],
              ["Insurance and starting", "\"My mother needs level-2 care. Is this medical or care insurance?\" \"Who writes the instruction?\"", "How the two insurances apply, the doctor's home nursing instruction, the steps from first call to first visit"],
              ["Openings", "\"Can you start this month?\" \"Can you come three times a week?\"", "Availability by weekday and district, with the date it was last updated"],
            ],
            caption: "The example questions illustrate this article. They are not based on a study of how often each is asked.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On 14 December 2026 we read eight top-ranking articles in Japanese and English for searches such as \"訪問看護ステーション 集客\", \"訪問看護 AI検索 対策\" and \"home health agency AI search\". The Japanese guides from [Sungrove](${SRC.sungrove}) (updated 24 July 2026), [StockSun](${SRC.stocksun}) (updated 24 September 2026) and [Kyakukuru](${SRC.kyakukuru}) (updated 7 December 2026) list marketing channels: local listings, SEO, social media and visits to referrers. Their point about depending less on referrals is useful, but they say nothing about AI search, 24-hour cover or how to explain insurance. Some include cost figures with no source, or estimates built on a 2012 document.`,
            `The closest article on AI search is from [uravation](${SRC.uravation}) (19 September 2026). It shares this article's idea of writing 24-hour cover and the visiting area concretely, and notes that families ask about cost while nurses ask about working conditions. It does not back the insurance rules or the instruction form with official sources, names structured data only as a checklist item, and gives no WordPress steps or way to check results. In English, [Medbridge](${SRC.medbridge}) (15 August 2026) recommends pages per service area and per service, and measuring by inquiries and referrals, which is sound, but it assumes US Medicare. [Birdeye](${SRC.birdeye}) and [MGMA](${SRC.mgma}) (20 May 2026; the author discloses he founded a vendor) cover healthcare in general; the MGMA piece reports that none of 200 sampled practices was named when AI was asked. This article adds what is missing: the facts to write under Japan's system, how to split 24-hour cover, structured data and WordPress steps, and how to check the result.`,
          ],
        },
        {
          heading: "Three system facts AI often gets wrong",
          paragraphs: [
            "Questions about home nursing mix in questions about the system. If your page is vague, AI may fill the gap with generalities and get it wrong. Write these three in your own words, in line with the official documents.",
          ],
          list: [
            `Which insurance: a Kinki Regional Bureau document explains that home nursing is covered by medical or long-term care insurance depending on age, illness and condition. People certified for care or support use long-term care insurance first in principle, but medical insurance applies when the doctor issues a special home nursing instruction because of an acute worsening, or for diseases designated by the Minister, such as terminal cancer ([Kinki Regional Bureau document](${SRC.kinkiInsurance})). People with mental illness other than dementia are also listed under medical insurance. On your page, write \"which one applies depends on your condition, and we check it with you at the first consultation\" rather than a flat statement.`,
            `How it starts: the same document explains that the patient's doctor, having found home nursing necessary, issues a home nursing instruction to the station the patient chooses. Describe this as your steps from first call to first visit: the doctor writes the instruction, whether you can contact the doctor on the family's behalf, and whether you can be consulted before discharge. The special instruction is for a temporary period of frequent visits (four or more days a week) after an acute worsening and is valid for 14 days ([2024 fee revision overview for home nursing](${SRC.revision2024}), p.40).`,
            `24-hour cover: the 2024 revision split the medical insurance 24-hour cover add-on into two levels depending on whether the station reduces the burden of night work, and, with notification and conditions, allowed staff other than nurses to take the phone calls (same document, pp.26 and 28). The long-term care insurance add-on for emergency visits was also split into levels (I) and (II) by the same kind of condition ([care fee revision slides, Aichi Prefecture](${SRC.aichiKaigo})). So \"24-hour cover\" on its own tells neither readers nor AI who answers the phone or whether anyone will come. Split it as in the next section.`,
          ],
          after: [
            `Psychiatric home nursing requires notification, and it appears in the regional bureaus' list of registrations ([Shikoku branch registration page](${SRC.shikokuForms})). The 2026 revision added a new enhanced-function management fee (type 4) for stations that provide psychiatric home nursing in cooperation with the community ([2026 fee revision for home nursing stations](${SRC.revision2026}), 4 September 2026 version). In a Japan Visiting Nursing Foundation survey (as of July 2025, 2,259 stations answered), the number of clients billed for psychiatric home nursing per station averaged 5.6 with a median of 1, which shows a large gap between stations that do it and those that do not ([report](${SRC.jvnfReport})). That is why the sentence \"we are registered for psychiatric home nursing\" helps AI pick a station that matches the question.`,
          ],
        },
        {
          heading: "The facts to publish, with example wording",
          paragraphs: [
            "The table lists the facts worth putting on your pages so AI can answer these questions. All of them are things your station already knows.",
          ],
          table: {
            head: ["Item", "Example wording", "Avoid"],
            rows: [
              ["Visiting area", "\"North, Central and Riverside districts of Example City. Ask us about other areas (roughly within 30 minutes' drive)\"", "\"Example City and surroundings\" only"],
              ["24-hour phone", "\"A nurse answers calls from contracted clients 24 hours a day\" (if other staff answer, say so and how they pass you to a nurse)", "\"Peace of mind 24/7\" only"],
              ["Emergency visits", "\"After talking on the phone, we visit at night and at weekends when needed. We do not take first-time clients at night\"", "No distinction between phone and visits"],
              ["Planned weekend visits", "\"We visit on Saturdays, Sundays and holidays when it is in the plan\"", "Office hours only, weekends unclear"],
              ["Psychiatric home nursing", "\"Registered for psychiatric home nursing. We visit on a psychiatrist's instruction\"", "\"We also care for mental wellbeing\" only"],
              ["Who and what", "Children, rare diseases, end-of-life care, ventilators, care at the end of life at home, rehabilitation (number of physiotherapists): what you can and cannot take", "\"Anyone welcome\""],
              ["Insurance and starting", "\"Both medical and long-term care insurance can be used; which one depends on your condition. Your doctor writes a home nursing instruction to start\"", "No explanation, or a flat rule"],
              ["Availability", "\"As of 14 December 2026: weekday mornings in North district only; one new client needing night cover\"", "\"Places available\" with no date"],
              ["Charges outside insurance", "Travel costs, long visits not covered by insurance, cancellations, on the fees page", "\"Extra charges apply\" only"],
              ["Staff", "Numbers of nurses, assistant nurses and physiotherapists, and fields of any specialist certifications", "Photos and names only"],
            ],
            caption: "The table shows example wording. It does not explain billing requirements or suggest market prices.",
          },
          after: [
            "Availability is the fact AI is most likely to be asked about and the one that goes stale fastest. If \"we are full\" stays up for six months, AI may leave you out even after places open. Update it on a fixed schedule, such as weekly, and show the date of the update on the page.",
          ],
        },
        {
          heading: "Write one page for referrers",
          paragraphs: [
            "Many new clients come through hospitals, care managers and doctors, and they need different facts from families. One page \"for hospitals, care managers and doctors\" that gathers the following also gives AI material when it is asked where to refer.",
          ],
          list: [
            "The contact point (phone, fax, email) and hours, and whether you join pre-discharge conferences",
            "Availability by weekday and district, with the update date",
            "Medical procedures you can take on (for example drips, home oxygen, tube feeding, ventilators, stomas) and those you cannot",
            "Psychiatric home nursing registration, care for children, number of rehabilitation staff",
            "Where to send the instruction, and how you send reports and care plans back",
            "If you share information by ICT, which system you use",
          ],
          after: [
            `In the 2026 revision materials, one condition for the add-on for medical information sharing by ICT is that the station displays this arrangement on its premises and, in principle, also posts it on its website ([revision materials](${SRC.revision2026}), p.33). If you have registered for this add-on, this page can be where you post it. Check the details against the latest notice.`,
          ],
        },
        {
          heading: "Structured data: aligning facts with MedicalBusiness and Service",
          paragraphs: [
            `AI reads the page text, but structured data (JSON-LD) makes it harder to mix up your name, address, phone, hours and services. For a home nursing station, use schema.org [MedicalBusiness](${SRC.medicalBusiness}) and list psychiatric home nursing and rehabilitation as separate [Service](${SRC.service}) items. There is no type specifically for home nursing. Below is an example for a fictional station.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Keep the structured data the same as your page text, your Google Business Profile and your entry on the government care service register. If one of them is out of date, AI may repeat the old version. Office hours and 24-hour phone cover are different things: do not set your opening hours to 24 hours; describe the 24-hour arrangement in the description and on the page.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Clinic or dental\". The business type is published as MedicalBusiness.",
            "Enter the station's name, address and phone exactly as on your Google Business Profile and the government care service register. Put your office hours as opening hours, and in the description write, in one to three sentences, your visiting area, whether you take calls and make emergency visits 24 hours, and your psychiatric home nursing registration.",
            "Add home nursing (medical and long-term care insurance), psychiatric home nursing, rehabilitation visits and home nursing for children as separate services. Services are also listed in llms.txt.",
            "Enter answers to questions such as \"Do you visit [district]?\", \"Can I phone at night?\", \"Do you do psychiatric home nursing?\", \"Is it medical or care insurance?\" and \"What do I do about the instruction?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on the relevant pages. See [FAQ pages for AI search](/guide/faq-page-ai-search/).",
            "To group the availability, area, 24-hour and getting-started pages under one heading in llms.txt, add them with the webmcp_canary_llms_txt_lines filter below. Nurevo AEO does not output areaServed, so write the visiting area in the description and on the page.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in anything missing. When you update availability, update the page's date too.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, check the same things. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access. For hiring nurses, see [AI search for recruiting pages](/guide/recruiting-page-ai-search/); if you also run a clinic, see [AI search for clinics](/guide/medical-clinic-ai-search/).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The visiting area is written down to district, with whether you consider requests from outside it",
            "24-hour cover is split into phone consultation and emergency visits, and says who answers the phone",
            "Whether planned visits continue at weekends and on holidays is stated",
            "Psychiatric home nursing registration and care for children, rare diseases, end of life and rehabilitation are stated",
            "Insurance is explained without a flat rule: it depends on the condition, and how you check it",
            "The steps from the doctor's instruction to the first visit are written",
            "Availability carries a date and is updated on a fixed schedule",
            "Charges outside insurance and cancellations are on the fees page",
            "There is a page for hospitals, care managers and doctors",
            "Name, address, phone and hours match across the site, structured data, Google Business Profile and the public register",
          ],
        },
        {
          heading: "Checking whether AI shows you, and answers correctly",
          paragraphs: [
            `Once the pages are in place, ask AI what referrers and families would ask: \"home nursing [district] [city] 24 hours\", \"psychiatric home nursing [city]\", \"home nursing rehabilitation weekends [city]\". See whether your name appears and, if it does, whether AI gets your area, 24-hour arrangement, psychiatric registration and availability right. If it overstates (\"they visit 24 hours\") or repeats old availability, find the page that caused it and fix it. See [fixing wrong business information in AI answers](/guide/fix-business-listings-ai-search/). The National Association for Visiting Nurse Service counted 18,754 operating stations on 1 April 2025 ([2025 survey results](${SRC.zenhokanR7})), and 20,051 were reported for 1 April 2026 ([eWeLL's release citing the association's 2026 survey](${SRC.ewell})). The more candidates in one area, the more AI tends to favour stations whose pages state the facts that match the question.`,
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appeared. The Pro plan (from USD 99 a month) adds AI visibility measurement in beta, with comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. Record the number of referrals and inquiries each month as well, so you can see how AI visibility relates to actual requests. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a home nursing station start with AI search?", a: "Publish your visiting area by district, split 24-hour cover into phone consultation and emergency visits, and state your psychiatric home nursing registration, how insurance and starting work, and your availability with a date. Then publish the same facts in structured data (MedicalBusiness + Service) and llms.txt, and make them match your Google Business Profile and the government care service register." },
        { q: "Is it wrong to just write \"24-hour cover\"?", a: "It is not wrong, but it does not say enough. A 24-hour arrangement can mean answering the phone, coming out when needed, or both, and since the 2024 revision staff other than nurses may answer the phone under conditions. Say who answers, whether someone will visit, and whether it is for contracted clients only, so AI can answer correctly." },
        { q: "Can our page state flatly whether medical or care insurance applies?", a: "It is safer not to. Official documents explain that people certified for care or support use long-term care insurance in principle, but medical insurance applies after a special instruction, for designated diseases, for mental illness other than dementia, and in other cases. Write that it depends on the condition and that you check it at the first consultation, and link to the official explanation." },
        { q: "When we are full, should we take availability off the page?", a: "It is more useful to leave it with a date: \"weekday mornings in North district only for now\" or \"new clients from [month]\". Update it on a fixed schedule and show the date. An old \"full\" message left for AI to find can keep you out of answers after places open." },
        { q: "Which structured data type should we use?", a: "There is no type just for home nursing, so use MedicalBusiness and list psychiatric home nursing and rehabilitation as separate Service items. Keep the content the same as the page. In Nurevo AEO, choosing \"Clinic or dental\" in the setup wizard publishes MedicalBusiness." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, USD 20 a month) and AI visibility measurement in beta (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your area, 24-hour arrangement, psychiatric registration and availability in a form AI can read, and keep checking whether it shows you and answers correctly." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services and FAQs for free.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
