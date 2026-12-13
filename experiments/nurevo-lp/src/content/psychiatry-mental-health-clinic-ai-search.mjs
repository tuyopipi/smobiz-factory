// Content page (industry): AI search (AEO) for 心療内科・精神科 clinics.
// Angle: the facts a person settles before booking a first psychiatric visit -
// how long the wait for a first appointment is (and as of when), how to book,
// who the clinic sees and does not see, what it costs (insurance, 自立支援医療
// 精神通院医療, medical certificates, self-pay counselling), whether online
// visits are possible (first online visits are tightly limited), and where to
// turn at night or in a crisis. Separate from medical-clinic-ai-search (general
// primary care), dermatology-clinic-ai-search (self-pay and risks),
// booking-page-ai-search (booking pages in general) and
// business-hours-holidays-ai-search.
//
// Written 2026-12-13 11時 (JST).
//
// Nurevo facts (plugin source): webmcp_canary_business_schema_type() accepts any
// schema.org type name in the "Business type (schema.org type)" setting
// (nurevo-webmcp.php ~1905); the setup wizard "Clinic or dental" card sets
// MedicalBusiness (as used in dermatology-clinic-ai-search); the business node
// passes through apply_filters('webmcp_canary_business_node', $org, $settings)
// (~6618). The plugin does not output medicalSpecialty or
// isAcceptingNewPatients by itself. schema-dts 2.1.0 (installed 2026-12-13):
// Psychiatric is a MedicalBusiness subtype and a MedicalSpecialty value;
// MedicalClinic extends LocalBusiness and MedicalOrganization, and
// isAcceptingNewPatients / medicalSpecialty are MedicalOrganization properties.
//
// Outside facts and where they were read (2026-12-13):
// - NCNP 藤井千代「精神科診療所の機能に関する調査（速報値）」(MHLW content PDF
//   001485986): 日精診 member clinics N=1,608, responses 787 (48.9%), practice in
//   令和6年12月; 初診待機日数 N=784 mean 20.9 days, median 14 days; differs by
//   prefecture. Preliminary.
// - MHLW 自立支援医療（精神通院医療）: index page; 社会保障審議会障害者部会 第144回
//   資料3 (R6.12.23, 001360391.pdf): target = 精神保健福祉法5条の精神疾患（てんかん
//   を含む）で通院による精神医療を継続的に要する者; insurance first, the gap between
//   the 3割 and the monthly cap is paid; 1割 if lower than the cap; caps by
//   income bracket; 実施主体 都道府県・指定都市; 重度かつ継続 interim measure to
//   令和9年3月31日. Bracket amounts NOT tabled (extraction unclear); validity
//   period and application window NOT stated (pages not readable).
// - MHLW 情報通信機器を用いた精神療法の適切な実施に関する指針 (令和7年12月26日,
//   001628572.pdf): online first-visit psychotherapy only when all conditions
//   hold (untreated / interrupted / 引きこもり with public agency support,
//   linkage, 保健師 etc. present, patient wishes, doctor experienced); no 麻薬 or
//   向精神薬 on an online first visit; under-8-day limit for unknown patients.
// - MHLW まもろうよ こころ 電話相談窓口 (no date shown): こころの健康相談統一ダイヤル
//   0570-064-556 (hours vary by prefecture), よりそいホットライン 0120-279-338
//   (24h), いのちの電話 0120-783-556 (16-21時 daily), #いのちSOS 0120-061-338.
// - MHLW 医療広告ガイドラインQ&A (001683595.pdf), as checked 2026-11-16 for
//   dermatology-clinic-ai-search: testimonials on treatment content or effect
//   may not be published (A1-18 / A2-9); contact must be a real enquiry line
//   (A6-10); self-pay sites state usual content, fees and main risks (A6-12).
// - Mayui クリニックAI可視性調査 (Web担当者Forum, 2026-09-28): 5,460 ChatGPT
//   answers; 99% showed a map with clinic names; official sites cited in 96% of
//   price answers vs 31% of reputation answers; psychiatry left out of the
//   city-level analysis (too few prompts).
// - MGMA, Nathan Woo (2026-05-20, author's company Halcy): 0 of 200 sampled
//   independent US practices mentioned or cited by ChatGPT (GPT-5.5 API, May
//   2026).
// Top articles (see PR): uravation 医療クリニック (2026-09-05), Mayui/Web担
// (2026-09-28), アシスト (undated), 課題解決プラットフォーム (2026-10-20),
// StockSun 内科 (2026-11-11) / APA-hosted TherapySites webinar (2026-10-07),
// Texta psychiatrists (2025-03), MGMA (2026-05-20), The Search Sherpa (undated),
// Seobility therapists (2026-06-30).
// Not stated (not verified): 自立支援医療 cap amounts per bracket, validity
// period, application window; certificate price levels; counselling price
// levels; how AI tools handle crisis queries.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ncnpSurvey: "https://www.mhlw.go.jp/content/11121000/001485986.pdf",
  jiritsuIndex: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/shougaishahukushi/jiritsu/index.html",
  jiritsuBukai: "https://www.mhlw.go.jp/content/12201000/001360391.pdf",
  onlinePsy: "https://www.mhlw.go.jp/content/12200000/001628572.pdf",
  mamorouyo: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/index.html",
  mhlwQa: "https://www.mhlw.go.jp/content/001683595.pdf",
  mayui: "https://webtan.impress.co.jp/r/prtimes/items/000000003.000158967",
  mgma: "https://www.mgma.com/articles/why-chatgpt-has-probably-never-named-your-practice",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  psychiatric: "https://schema.org/Psychiatric",
  medicalClinic: "https://schema.org/MedicalClinic",
  uravation: "https://uravation.com/llmo/iryo-clinic-llmo-taisaku/",
  assist: "https://assist-all.co.jp/search-engines/aio-clinic-ai-recommendation-website-strategy/",
  kadai: "https://0120.co.jp/blog/aio-142/",
  stocksun: "https://stock-sun.com/column/internalmedicine-attracting-customers/",
  apa: "https://www.apa.org/education-career/training/promotions/therapysites-ai-search-mental-health-professionals",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/health-and-medical/psychiatrists",
  sherpa: "https://thesearchsherpa.com/?p=2021",
  seobility: "https://www.seobility.net/en/blog/seo-for-therapists/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": "https://example.jp/#organization",
      "name": "例こころのクリニック（例）",
      "description": "◯◯駅から徒歩3分の心療内科・精神科です。対象は16歳以上の方で、うつ病、不安障害、不眠、適応障害などの外来診療を行っています。入院の設備はありません。初診は予約制で、2026年12月13日時点で、初診の予約はおよそ2週間先です。自立支援医療（精神通院医療）を利用できます。夜間・休日の急な相談には対応していません。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": ["Mo-Fr 09:30-12:30", "Mo-Fr 15:00-19:00", "Sa 09:30-13:00"],
      "medicalSpecialty": "Psychiatric",
      "isAcceptingNewPatients": true,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3 ◯◯ビル4階"
      }
    },
    {
      "@type": "Service",
      "name": "診断書の発行（休職・復職用）",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "3300",
        "priceCurrency": "JPY",
        "description": "当院の料金の例（税込、自費）。医師が診察したうえで必要と判断した場合に発行します。初診の日には発行できないことがあります。お渡しまでの日数は受付でお伝えします。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": "https://example.com/#organization",
      "name": "Example Mind Clinic",
      "description": "Outpatient psychiatry clinic three minutes' walk from Example Station. We see patients aged 16 and over for depression, anxiety, insomnia, adjustment disorder and similar conditions. No inpatient beds. First visits are by appointment; as of December 13, 2026, the next first-visit slot is about two weeks away. We cannot respond to urgent calls at night or on holidays.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": ["Mo-Fr 09:30-12:30", "Mo-Fr 15:00-19:00", "Sa 09:30-13:00"],
      "medicalSpecialty": "Psychiatric",
      "isAcceptingNewPatients": true,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "EX",
        "addressLocality": "Example City",
        "streetAddress": "4F, 1-2-3 Example Street"
      }
    },
    {
      "@type": "Service",
      "name": "Medical certificate (for sick leave or return to work)",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "22",
        "priceCurrency": "USD",
        "description": "Our example fee, tax included, not covered by insurance. Issued when the doctor judges it necessary after an examination; it may not be possible on the first visit. Reception tells you how many days it takes."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 診療分野と、新しい患者さんを受け付けているかを、事業の構造化データに足します。
// 初診の受付を止めたら、false に変えるか、この行を消してください（本文と合わせます）。
add_filter('webmcp_canary_business_node', function ($org, $settings) {
    $org['medicalSpecialty'] = 'Psychiatric';
    $org['isAcceptingNewPatients'] = true;
    return $org;
}, 10, 2);`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Adds the specialty and whether you accept new patients to the business node.
// When you stop taking first visits, set false or remove the line (match the page).
add_filter('webmcp_canary_business_node', function ($org, $settings) {
    $org['medicalSpecialty'] = 'Psychiatric';
    $org['isAcceptingNewPatients'] = true;
    return $org;
}, 10, 2);`;

export default {
  slug: "psychiatry-mental-health-clinic-ai-search",
  targetQueries: [
    "心療内科 AI検索対策",
    "精神科 クリニック LLMO",
    "心療内科 初診 予約 ChatGPT",
    "psychiatry practice AI search optimization",
    "mental health clinic ChatGPT visibility",
    "psychiatrist AEO",
  ],
  related: ["medical-clinic-ai-search", "dermatology-clinic-ai-search", "booking-page-ai-search", "business-hours-holidays-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "心療内科・精神科のAI検索対策：初診待ち・費用・緊急時の案内 | Nurevo",
      description: "心療内科・精神科クリニックのAI検索対策。初診の予約の目安、対象と対応しないこと、自立支援医療と診断書、オンライン診療の範囲、夜間の相談先を、構造化データとWordPressの手順つきで。",
      h1: "心療内科・精神科のAI検索対策：初診の予約状況、費用、オンライン診療、緊急時の相談先をAIに正しく読ませる手順",
      lead: "心療内科・精神科のAI検索対策（AEO）でいちばん大事なのは、「初診はいつごろ受けられるか（何日時点の情報か）、どう予約するか、誰を診て誰を診ないか、費用と使える制度、オンラインでできること、夜間や急なときにどこへ相談すればいいか」を、自院のページに日付と条件つきで書くことです。AIに「近くの心療内科で、すぐ診てもらえるところは？」と聞く人は、つらさを抱えたまま、すぐに行ける場所を探しています。古い受付状況や、あいまいな対象を書いたままにすると、AIがそのまま伝えて、受診をあきらめさせてしまうことがあります。事実を日付つきで書き、同じ内容を構造化データとllms.txtにも出すと、AIが受付状況や診療の範囲を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月13日（JST）。厚生労働省の資料と、本文で取り上げた上位の記事は、リンク先で2026年12月13日に確認しました（医療広告ガイドラインのQ&Aは2026年11月16日に確認した内容です）。制度の細かな条件や手続きは、都道府県・市区町村の窓口で必ず確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが医院の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は医療・法律の助言ではありません。",
      ],
      sections: [
        {
          heading: "心療内科・精神科を探す人がAIに聞くこと：受診の前に知りたい6つの事実",
          paragraphs: [
            "心療内科・精神科を探す人は、眠れない日が続いている、仕事に行けなくなった、会社から受診を勧められた、家族の様子が心配、といった場面にいます。はじめての受診では、どこも同じに見えて比べる手がかりが少なく、しかも電話をかけること自体が負担になりがちです。そのため、AIへの質問は「いつ診てもらえるか」「自分は対象か」「いくらかかるか」に集中します。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["初診の時期", "「◯◯駅の近くで、今週中に初診を受けられる心療内科は？」", "初診の予約のおよその待ち、その情報の日付、予約外の初診の有無、キャンセル待ち"],
              ["予約の方法", "「電話が苦手。ネットで予約できる精神科は？」", "電話・ウェブ・LINEなど予約の方法と受付の時間、紹介状の要否"],
              ["対象と範囲", "「高校生でも診てもらえる？」「入院できる？」", "対象の年齢、主に診ている症状、行っていないこと（入院・児童・依存症の専門治療など）"],
              ["費用と制度", "「初診はいくら？自立支援医療は使える？」", "保険診療の目安、自立支援医療を使えるか、診断書の料金と日数、自費のカウンセリングの料金"],
              ["オンライン", "「オンラインで診察してもらえる？」", "オンラインでできること・できないこと（初診の扱い、処方の制限）"],
              ["緊急時", "「夜中につらくなったらどうすればいい？」", "院として対応できる時間、対応できないときの公的な相談先"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月13日に、「心療内科 AI検索対策」「クリニック LLMO」「psychiatry practice AI search」「mental health practice SEO」などで上位の記事を、日本語と英語で11本読みました。日本語では、[uravationの記事](${SRC.uravation})（2026年9月5日更新）が診療時間・診療科目の表記・保険と自費の書き分けを30項目の点検表にしていて最も具体的ですが、構造化データのコードとWordPressの手順はありません。[アシストの記事](${SRC.assist})（日付なし）はWordPressのプラグインの名前まで挙げていますが、数字の多くに出典がありません。[課題解決プラットフォームの記事](${SRC.kadai})（2026年10月20日更新）は医療広告の規制とGoogleビジネスプロフィールの連携を扱い、[StockSunの記事](${SRC.stocksun})（2026年11月11日更新）は内科の集客で、AI検索には触れていません。どれも心療内科・精神科に固有の話（初診待ち、自立支援医療、診断書、オンライン初診の制限、緊急時の相談先）は扱っていません。`,
            `英語では、[APAのサイトで公開された TherapySites のウェビナー](${SRC.apa})（2026年10月7日、同社の有料の告知）が、患者が「当日に予約できる」「オンラインで診てもらえる」と条件つきで聞く例を挙げていますが、示す数字の多くに出典がありません。[MGMAの記事](${SRC.mgma})（2026年5月20日）は計測の方法がいちばん具体的です。[The Search Sherpa](${SRC.sherpa})（日付なし）は保険・オンライン・プライバシーに触れ、[Texta](${SRC.texta})（2025年3月）と[Seobility](${SRC.seobility})（2026年6月30日更新）は構造化データの型の名前を挙げていますが、コードはありません。緊急時の相談先や初診待ちの書き方を扱った記事はありませんでした。この記事では、受付状況の書き方、費用と制度、オンライン診療の範囲、緊急時の案内、構造化データ、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "AIの回答は「地図に出る医院名」と「引用されるページ」の2つでできている",
          paragraphs: [
            `株式会社Mayuiは、19の診療科・6つの都市で作った546の質問を10回ずつChatGPTに聞き、5,460件の回答を調べました。99%の回答に医院名の入った地図が表示され、料金を聞く質問では96%の回答が医院の公式サイトを引用した一方、評判を聞く質問では公式サイトの引用は31%にとどまりました（[Web担当者Forum：Mayuiの調査](${SRC.mayui})、2026年9月28日。同社による調査で、精神科・心療内科は質問の数が少なく、都市別の分析からは外れています）。米国では、医療機関の経営者団体MGMAのサイトに載った記事で、筆者の会社が独立系の200の診療所をChatGPT（GPT-5.5のAPI、2026年5月）に聞いたところ、どの診療所の名前も出なかったと報告しています（[MGMA](${SRC.mgma})、2026年5月20日。筆者は関連サービスの会社の創業者です）。`,
            "心療内科・精神科にそのまま当てはまるかは確かめられていませんが、2つのことが言えます。1つは、地図に出る名前・住所・診療時間は、Googleビジネスプロフィールとサイトで同じでなければならないこと。もう1つは、「いつ・いくら・誰が対象か」のような事実を聞く質問では、その事実をいちばんはっきり書いた公式のページが引用されやすいことです。評判は自院では書けませんが、事実は自院にしか書けません。",
          ],
        },
        {
          heading: "初診の受付状況：「およそ何週間先」を、日付つきで書く",
          paragraphs: [
            `精神科の診療所では、初診まで待つことが珍しくありません。国立精神・神経医療研究センターの藤井千代氏らが、日本精神神経科診療所協会の会員の診療所に2024年12月の診療の状況をたずねた調査（速報値、回答787件・回答率48.9%）では、初診までの待機日数は平均20.9日、中央値14日で、都道府県によって差がありました（[精神科診療所の機能に関する調査（速報値）](${SRC.ncnpSurvey})、厚生労働省のサイトに掲載）。`,
            "だからこそ、初診の受付状況は、AIにも人にも最も伝えたい事実です。「初診はご予約が必要です」だけでは、AIは「すぐ受けられる」とも「何か月も待つ」とも答えかねません。ページのいちばん上に、「2026年12月13日時点で、初診のご予約はおよそ2週間先です」のように、目安と日付をいっしょに書き、更新したら日付も変えます。初診の受付を一時的に止めているときは、止めていることと、再開の見込み（わからなければ、わからないこと）を書きます。古い「すぐ予約できます」が残っていると、AIはそれを繰り返します。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも患者さんにも正しく伝わる書き方"],
            rows: [
              ["「初診随時受付中」（日付なし）", "「2026年12月13日時点で、初診のご予約はおよそ2週間先です。キャンセルが出たときは早まることがあります」"],
              ["「予約制です」だけ", "「初診は予約制です。電話（平日9:30〜18:00）とウェブ予約（24時間）で受け付けます。紹介状はなくても受診できます」"],
              ["「どんなお悩みでもご相談ください」", "「16歳以上の方が対象です。入院の設備はなく、アルコール・薬物の依存症の専門治療は行っていません。その場合は◯◯をご案内します」"],
              ["「新患受付を停止しています」（それだけ）", "「12月中は初診の受付を止めています。1月の受付の開始日は、このページで12月20日にお知らせします」"],
            ],
            caption: "書き換えの例です。自院の実際の運用に合わせてください。",
          },
          after: [
            "予約の方法は、電話が負担な人がいることを前提に、電話以外の手段があるか、ある場合はその方法を書きます。予約ページ全般の書き方は[予約ページのAI検索対策](/guide/booking-page-ai-search/)に、診療時間と休診日の書き方は[営業時間・定休日のAI検索対策](/guide/business-hours-holidays-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "費用と制度：保険診療、自立支援医療、診断書、自費のカウンセリングを分けて書く",
          paragraphs: [
            `通院の費用で多い質問が、自立支援医療（精神通院医療）が使えるかです。厚生労働省の資料では、対象は精神保健福祉法第5条に規定する精神疾患（てんかんを含む）があり、通院による精神医療を続けて受ける必要がある人です。医療保険が先に使われ、保険の自己負担（3割）と、所得に応じた月ごとの負担の上限額との差が支給されます（月の医療費の1割が上限額より少なければ1割）。精神通院医療の実施主体は都道府県と指定都市です（[厚生労働省：自立支援医療](${SRC.jiritsuIndex})、[社会保障審議会障害者部会 第144回 資料3](${SRC.jiritsuBukai})、2024年12月23日）。上限額は所得の区分や「重度かつ継続」に当たるかで変わるので、ページに金額の一覧を自分で作るより、「当院で自立支援医療（精神通院医療）を利用できます。申請の方法は、お住まいの自治体の窓口でご確認ください」と書き、自治体のページにリンクするほうが誤りを生みません。`,
            "診断書は、休職・復職、傷病手当金、各種の手続きなど、受診の理由そのものになっていることがあります。「診断書は書いてもらえる？初診の日にもらえる？」という質問に答えられるように、発行の条件（医師が診察して必要と判断した場合）、初診の日に発行できるか、お渡しまでの日数、料金（自費・税込）を書きます。公認心理師・臨床心理士などによるカウンセリングを自費で行う場合は、誰が行うか、1回の時間と料金、医師の診察との関係（受診中の方のみか）を書きます。自費の診療を載せるときの決まりは、下の「広告の決まり」で触れます。",
          ],
        },
        {
          heading: "オンライン診療：初診の扱いと処方の制限を正しく書く",
          paragraphs: [
            `「オンラインで診てもらえる？」は多い質問ですが、精神科の初診をオンラインで行うことには厳しい条件があります。厚生労働省の「情報通信機器を用いた精神療法の適切な実施に関する指針」（2025年12月26日）は、オンラインでの初診の精神療法を、未治療・治療中断・ひきこもりなどで公的な機関の支援を受けている人について、医療機関と公的機関が連携し、保健師などが同席し、本人が希望し、医師がオンラインの再診の経験を十分に持っている、という条件がすべてそろう場合に限っています。また、オンライン診療指針を引いて、オンラインの初診では麻薬や向精神薬を処方しないこととしています（[厚生労働省：情報通信機器を用いた精神療法の適切な実施に関する指針](${SRC.onlinePsy})）。`,
            "ページには、「オンライン診療は、当院に通院中の方の再診で、医師が適していると判断した場合に行います。初診はご来院をお願いしています」のように、自院でできることを書きます。「オンラインで初診からお薬まで」のような書き方は、AIがそのまま伝えると、受診する人に誤った期待を持たせます。オンラインで行う場合の料金（保険・自費）と、使う仕組み（アプリなど）も書きます。",
          ],
        },
        {
          heading: "夜間・急なときの相談先：院として対応できないことと、公的な窓口を書く",
          paragraphs: [
            `AIに心療内科を聞く人の中には、今まさにつらい状態の人もいます。多くの診療所は夜間や休日に対応できませんが、それを書かずにいると、AIは診療時間外でも「電話で相談できます」と答えるかもしれません。ページには、「当院は夜間・休日の急な相談や救急には対応していません」と、まずはっきり書きます。そのうえで、厚生労働省の「まもろうよ こころ」が案内している公的な相談窓口を載せます。こころの健康相談統一ダイヤル（0570-064-556、つながる日時は都道府県によって違います）、よりそいホットライン（0120-279-338、24時間）、いのちの電話（0120-783-556、毎日16時〜21時）などです（[厚生労働省：電話相談窓口](${SRC.mamorouyo})、2026年12月13日に確認）。番号と時間は変わることがあるので、載せるならリンク先と同じ表記にし、確認した日を書いて、定期的に見直します。`,
            "命に関わるような緊急のときは119番、ということも合わせて書いておくと、AIが時間外の質問に答えるときの手がかりになります。この案内は集客のためではなく、受診する人の安全のための情報です。ほかのページより目立たせる必要はありませんが、トップページ・初診案内・よくある質問から見つけられる場所に置きます。",
          ],
        },
        {
          heading: "広告の決まり：体験談、口コミ、プライバシー",
          paragraphs: [
            `医院のサイトは医療広告ガイドラインの対象です。厚生労働省のQ&Aでは、治療の内容や効果についての患者の体験談は掲載できず、問い合わせ先は実際に相談に応じる窓口である必要があり、自費の診療を載せるときは通常の内容・費用・主なリスクや副作用を書く必要があるとしています（[厚生労働省：医療広告ガイドラインに関するQ&A](${SRC.mhlwQa})、2026年11月16日に確認）。「◯◯が治った」という声をサイトに載せる代わりに、診療の流れや、受診した人がよく聞くことへの答えを、よくある質問として書くほうが、決まりにも合い、AIにも事実として伝わります。`,
            "口コミのサイトやGoogleの口コミへの返信では、相手が患者であることや病名・薬の名前に触れないようにします。精神科の受診は、知られたくない人が多い情報です。サイトのフォームや計測のタグで、病名や相談の内容を外部の広告サービスに送らない設定にしておくことも、サイトを作る側の大事な仕事です。",
          ],
        },
        {
          heading: "構造化データ：MedicalClinic に診療分野と新患の受付を足す",
          paragraphs: [
            `schema.orgには精神科を表す [Psychiatric](${SRC.psychiatric}) という型と、同じ名前の診療分野の値があります。この記事の例では、型を [MedicalClinic](${SRC.medicalClinic}) にして、medicalSpecialty に Psychiatric、isAcceptingNewPatients（新しい患者を受け付けているか）に true を入れています。isAcceptingNewPatients は医療機関（MedicalOrganization）の項目で、MedicalClinic は医療機関でもあり地域の事業所でもある型なので、両方を一緒に使えます（schema-dts 2.1.0 の定義で確認）。`,
            `説明（description）には、対象の年齢、主に診ている症状、行っていないこと、初診の目安とその日付、夜間に対応していないことを、本文と同じ言葉で書きます。Googleは、AIによる概要やAIモードのための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})、2026年12月7日に確認）。初診の受付を止めたら、本文と同じ日に isAcceptingNewPatients も変えてください。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの心療内科・精神科のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「クリニック・歯科」を選びます（型はMedicalBusinessになります）。そのあと設定画面の「業種（schema.org型）」欄を MedicalClinic に変えます。この欄にはschema.orgの型名をそのまま入れられます。",
            "名前・住所・電話番号・診療時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、対象の年齢、主に診ている症状、行っていないこと、初診の目安と日付を1〜2文で書きます。",
            "初診、再診、オンライン診療（再診のみ、など条件つきで）、診断書の発行、自費のカウンセリングなどを「サービス」に登録します（最大20件）。保険診療は「保険診療（3割負担の場合の目安は受付でお伝えします）」のように条件を説明に書き、自費のものは税込の料金を入れます。サービスはllms.txtにも載ります。",
            "「初診はどのくらい待ちますか」「紹介状は必要ですか」「自立支援医療は使えますか」「診断書は初診の日にもらえますか」「オンラインで初診を受けられますか」「夜間につらくなったらどうすればいいですか」の答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を初診案内のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "診療分野と新患の受付を構造化データに足したい場合は、下の webmcp_canary_business_node フィルターを使います。Nurevo AEOはこの2つを自動では出しません。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。一般の内科・クリニックのサイトの手順は[クリニックのAI検索対策](/guide/medical-clinic-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "初診の予約のおよその待ちが、確認した日付といっしょに書かれている。受付を止めているときは、そのことと再開の見込みが書かれている。",
            "予約の方法（電話・ウェブなど）と受付の時間、紹介状の要否が書かれている。",
            "対象の年齢、主に診ている症状、行っていないこと（入院・児童・依存症の専門治療など）と、その場合の案内先が書かれている。",
            "自立支援医療（精神通院医療）を使えるかが書かれ、手続きは自治体の窓口へ案内している。",
            "診断書の発行の条件、初診の日に発行できるか、日数、料金（税込）が書かれている。",
            "オンライン診療で、できること・できないこと（初診の扱い、処方の制限）が書かれている。",
            "夜間・休日に対応していないことと、公的な相談窓口（番号・時間・確認した日）が、見つけやすい場所にある。",
            "治療の効果についての体験談を載せていない。自費の診療には、内容・料金・主なリスクが書かれている。",
            "名前・住所・電話番号・診療時間がGoogleビジネスプロフィールと同じで、構造化データ（MedicalClinic＋medicalSpecialty＋isAcceptingNewPatients）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "フォームや計測のタグで、病名や相談の内容を外部に送っていない。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、受診する人が聞きそうな質問をAIに投げます。「◯◯駅 心療内科 初診 予約」「◯◯市 精神科 自立支援医療」「◯◯市 心療内科 土曜」のような、場所と条件を組み合わせた質問で医院の名前が出るか、出たときに初診の目安、対象、オンラインの範囲、夜間の対応を正しく答えているかを見ます。古い受付状況を答えていたり、行っていない入院や児童の診療を行うと答えていたり、オンラインで初診から処方まで受けられると答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（医院の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "心療内科・精神科のAI検索対策は、何から始めればいいですか？", a: "まず、初診の予約のおよその待ちとその日付、予約の方法、対象と行っていないこと、自立支援医療を使えるか、診断書の扱い、オンライン診療の範囲、夜間の相談先を、初診案内のページに書きます。そのあと、同じ事実を構造化データ（MedicalClinic）とllms.txtに出します。" },
        { q: "初診の待ちの日数は、書いたほうがいいですか？", a: "はい。「およそ2週間先（12月13日時点）」のように目安と日付を書くと、AIも人も正しく判断できます。国立精神・神経医療研究センターの調査の速報値では、精神科の診療所の初診までの待機日数は平均20.9日、中央値14日でした。日付のない古い情報は、AIが繰り返すので、更新を続けられる形で書きます。" },
        { q: "自立支援医療の上限額の表を載せてもいいですか？", a: "上限額は所得の区分や「重度かつ継続」に当たるかで変わり、制度の見直しもあります。自院で使えることを書いたうえで、申請と金額はお住まいの自治体の窓口や公式のページで確かめるよう案内するほうが、誤りを生みません。" },
        { q: "オンラインで初診を受け付けていると書いてもいいですか？", a: "厚生労働省の指針（2025年12月26日）は、精神科のオンラインの初診を、公的な機関と連携し保健師などが同席するなどの条件がそろう場合に限り、オンラインの初診では向精神薬を処方しないとしています。自院が実際にできる範囲だけを、条件つきで書いてください。" },
        { q: "患者さんの声を載せてもいいですか？", a: "医療広告ガイドラインのQ&Aでは、治療の内容や効果についての患者の体験談は掲載できません。代わりに、診療の流れや、よく聞かれる質問への答えを書きます。口コミへの返信でも、病名や薬の名前、患者であることに触れないようにします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・診療時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、初診の受付状況・対象・費用・オンラインの範囲・緊急時の案内をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが医院のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで診療の内容とよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社や、記事で触れた会社・団体と提携していません。",
    },
    en: {
      title: "Psychiatry Clinic AI Search: Waits, Costs, Crisis Info | Nurevo",
      description: "AEO for psychiatry clinics: give first-visit waits with a date, who you see, costs and support schemes, what online visits allow, and where to turn at night.",
      h1: "AI search for psychiatry and mental health clinics: getting AI to read your first-visit availability, costs, online care and crisis contacts correctly",
      lead: "AI search optimization (AEO) for a psychiatry or mental health clinic comes down to writing, with dates and conditions, \"when a first visit is likely to be possible (and as of when), how to book, whom you see and don't see, what it costs and which support schemes apply, what you can do online, and where to turn at night or in an emergency\". People who ask an AI \"Is there a psychiatrist near me who can see me soon?\" are often struggling and looking for somewhere they can actually go. If outdated availability or a vague scope stays on your site, AI may repeat it and put someone off seeking care. Write the facts with dates, and publish the same facts in structured data and llms.txt, so AI is less likely to get your availability or scope wrong.",
      intro: [
        "Written December 13, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's rules on public support for outpatient psychiatric care, online psychotherapy, medical advertising and the government's crisis lines. We checked the Ministry of Health, Labour and Welfare (MHLW) materials and the top-ranking articles cited here on December 13, 2026 (the medical advertising Q&A was checked on November 16, 2026). The page structure applies to clinics anywhere; check your own country's rules and crisis services.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not medical or legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before a first psychiatric visit: six facts",
          paragraphs: [
            "People looking for a psychiatrist have often not slept properly for weeks, can no longer get to work, have been told by their employer to see a doctor, or are worried about a family member. On a first visit, clinics look alike and there is little to compare, and even making a phone call can feel hard. So their questions to AI centre on when they can be seen, whether they are eligible and what it will cost.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["First-visit timing", "\"Which psychiatrist near (station) can see a new patient this week?\"", "Rough wait for a first appointment, the date of that information, walk-in first visits, cancellation lists"],
              ["How to book", "\"I find phone calls hard. Which clinics take online bookings?\"", "Phone, web or messaging booking and their hours, whether a referral letter is needed"],
              ["Eligibility and scope", "\"Do they see high school students?\" \"Do they have beds?\"", "Age range, main conditions treated, what you don't do (inpatient care, children, specialist addiction treatment)"],
              ["Costs and schemes", "\"How much is a first visit? Can I use public support?\"", "Insured care, whether public support schemes apply, certificate fees and lead time, self-pay counselling fees"],
              ["Online care", "\"Can I be seen online?\"", "What can and can't be done online (first visits, prescribing limits)"],
              ["Crisis", "\"What should I do if I feel terrible in the middle of the night?\"", "When the clinic can respond, and public helplines for when it can't"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 13, 2026 we read eleven top-ranking articles in Japanese and English for searches such as "psychiatry practice AI search", "mental health practice SEO", "心療内科 AI検索対策" and "クリニック LLMO". The most specific Japanese one, from [uravation](${SRC.uravation}) (updated September 5, 2026), turns hours, department naming and insured versus self-pay care into a 30-point checklist, but has no structured data code or WordPress steps. [Assist](${SRC.assist}) (undated) names WordPress plugins but gives most figures without a source; [Kadai Kaiketsu Platform](${SRC.kadai}) (updated October 20, 2026) covers advertising rules and Google Business Profile; [StockSun](${SRC.stocksun}) (updated November 11, 2026) is about internal-medicine marketing and does not mention AI search. None covers what is specific to psychiatry: first-visit waits, public support for outpatient care, medical certificates, limits on online first visits and crisis contacts.`,
            `In English, a [TherapySites webinar hosted on the APA website](${SRC.apa}) (October 7, 2026, a paid promotion) gives examples of patients asking AI with conditions such as "same-day appointments" and "will see me virtually", but most of its figures are unsourced. [MGMA](${SRC.mgma}) (May 20, 2026) has the most concrete measurement method. [The Search Sherpa](${SRC.sherpa}) (undated) touches on insurance, telepsychiatry and privacy, while [Texta](${SRC.texta}) (March 2025) and [Seobility](${SRC.seobility}) (updated June 30, 2026) name schema types without code. None explains how to state wait times or crisis contacts. This guide adds availability wording, costs and schemes, the limits of online care, crisis information, structured data, WordPress steps and a way to check AI answers.`,
          ],
        },
        {
          heading: "AI answers have two parts: clinic names on the map, and the pages they cite",
          paragraphs: [
            `The Japanese company Mayui asked ChatGPT 546 questions across 19 specialties and six cities, ten times each, and examined 5,460 answers. 99% of answers showed a map with clinic names; for questions about price, 96% of answers cited a clinic's official site, but for questions about reputation only 31% did ([Web Tan Forum: Mayui survey](${SRC.mayui}), September 28, 2026, in Japanese; run by the company itself, and psychiatry was left out of the city-level analysis because it had too few questions). In the US, an article on the site of MGMA, the medical group management association, reports that when the author's company asked ChatGPT (GPT-5.5 API, May 2026) about 200 independent practices, none was named ([MGMA](${SRC.mgma}), May 20, 2026; the author founded a company selling related services).`,
            "We have not verified that this holds for psychiatry, but two points follow. First, the name, address and hours shown on the map must match between your Google Business Profile and your site. Second, for factual questions such as when, how much and who is eligible, the official page that states the fact most clearly is the one likely to be cited. You can't write your own reputation, but only you can write your facts.",
          ],
        },
        {
          heading: "First-visit availability: give a rough wait, with a date",
          paragraphs: [
            `Waiting for a first psychiatric appointment is common. In a survey by Chiyo Fujii and colleagues at Japan's National Center of Neurology and Psychiatry, asking member clinics of the Japanese Association of Neuro-Psychiatric Clinics about December 2024 (preliminary figures, 787 responses, 48.9% response rate), the wait for a first visit averaged 20.9 days with a median of 14 days, and varied by prefecture ([survey of psychiatric clinic functions, preliminary](${SRC.ncnpSurvey}), on the MHLW site, in Japanese).`,
            "That makes first-visit availability the fact you most need to convey, to AI and to people. \"First visits by appointment\" alone lets AI say you can see someone at once, or that the wait is months. At the top of the page, write a rough wait together with a date, such as \"As of December 13, 2026, the next first-visit appointment is about two weeks away\", and update the date when you update the wait. If you have paused first visits, say so and give the expected restart (or say you don't know yet). An old \"book now, no wait\" left on the page is what AI will repeat.",
          ],
          table: {
            head: ["Wording to avoid", "Wording AI and patients read correctly"],
            rows: [
              ["\"New patients welcome anytime\" (no date)", "\"As of December 13, 2026, the next first-visit slot is about two weeks away. Cancellations can bring it forward\""],
              ["\"By appointment\" only", "\"First visits are by appointment, by phone (weekdays 9:30 to 18:00) or online (24 hours). No referral letter needed\""],
              ["\"We help with any concern\"", "\"We see patients aged 16 and over. We have no beds and don't provide specialist treatment for alcohol or drug dependence; we can refer you to (service)\""],
              ["\"Not accepting new patients\" (nothing else)", "\"We are not taking first visits in December. We will post the January start date on this page by December 20\""],
            ],
            caption: "Example rewrites. Match them to how your clinic actually works.",
          },
          after: [
            "Assume that phone calls are a burden for some people: say whether there is another way to book, and how. For booking pages in general, see [AI search for booking pages](/guide/booking-page-ai-search/); for hours and closures, see [AI search for business hours and holidays](/guide/business-hours-holidays-ai-search/).",
          ],
        },
        {
          heading: "Costs and schemes: separate insured care, public support, certificates and self-pay counselling",
          paragraphs: [
            `In Japan, a common cost question is whether the public support scheme for outpatient psychiatric care (jiritsu shien iryo, seishin tsuin iryo) can be used. MHLW materials say it covers people with a mental illness as defined in Article 5 of the Mental Health and Welfare Act (including epilepsy) who need ongoing outpatient psychiatric care. Health insurance applies first, and the scheme pays the difference between the insured co-payment (30%) and a monthly cap set by income (or 10% of the month's costs, if lower than the cap). The scheme is run by prefectures and designated cities ([MHLW: support for medical care](${SRC.jiritsuIndex}), [Social Security Council disability subcommittee, 144th meeting, document 3](${SRC.jiritsuBukai}), December 23, 2024, both in Japanese). Because the caps depend on income bracket and on whether the case counts as \"severe and continuing\", writing \"You can use the outpatient psychiatric support scheme at our clinic; please check how to apply with your local government\" and linking to the official page is safer than building your own table of amounts.`,
            "Medical certificates are often the reason for the visit itself: sick leave, return to work, sickness benefit claims and other procedures. So that AI can answer \"Will they write a certificate? Can I get it on the first visit?\", state the conditions (issued when the doctor judges it necessary after an examination), whether it can be issued on the first visit, how many days it takes and the fee (self-pay, tax included). If you offer self-pay counselling by licensed psychologists, state who provides it, the session length and fee, and how it relates to the doctor's care (for example, only for current patients). The rules for listing self-pay care are covered under advertising below.",
          ],
        },
        {
          heading: "Online care: state how first visits and prescribing are handled",
          paragraphs: [
            `\"Can I be seen online?\" is a common question, but in Japan online first psychiatric visits face strict conditions. MHLW's guideline on psychotherapy using information and communication technology (December 26, 2025) limits online first-visit psychotherapy to cases where all conditions hold: the person is untreated, has dropped out of treatment or is socially withdrawn and is supported by a public agency; the clinic and the agency work together; a public health nurse or similar is present; the person wishes it; and the doctor has ample experience of online follow-up visits. Citing the general online care guideline, it also says narcotics and psychotropic drugs are not prescribed on an online first visit ([MHLW guideline on online psychotherapy](${SRC.onlinePsy}), in Japanese).`,
            "On your page, state what you actually do, for example \"Online visits are for follow-ups with current patients when the doctor judges them suitable. Please come in person for your first visit.\" Wording such as \"from first visit to medication, all online\" gives people false expectations when AI repeats it. If you offer online visits, state the fee (insured or self-pay) and the system used (an app, for example).",
          ],
        },
        {
          heading: "Night-time and crisis contacts: what you can't do, and the public helplines",
          paragraphs: [
            `Some people asking AI about a psychiatrist are in distress right now. Most clinics cannot respond at night or on holidays, but if your site doesn't say so, AI may tell someone they can call you out of hours. State it plainly first: \"We cannot respond to urgent calls or emergencies at night or on holidays.\" Then list the public helplines. In Japan, MHLW's \"Mamorouyo Kokoro\" site lists, among others, the unified mental health consultation line (0570-064-556; days and hours vary by prefecture), the Yorisoi Hotline (0120-279-338, 24 hours) and the Inochi no Denwa line (0120-783-556, daily 16:00 to 21:00) ([MHLW: phone consultation lines](${SRC.mamorouyo}), in Japanese, checked December 13, 2026). Numbers and hours can change, so copy them exactly from the official page, write the date you checked, and review them regularly. Outside Japan, use your own country's official crisis services.`,
            "Adding that in a life-threatening emergency people should call the emergency number (119 in Japan) also gives AI something to work with when answering out-of-hours questions. This information is there for people's safety, not for marketing. It need not be louder than other content, but it should be easy to find from the home page, the first-visit page and the FAQ.",
          ],
        },
        {
          heading: "Advertising rules: testimonials, reviews and privacy",
          paragraphs: [
            `In Japan, clinic websites fall under the medical advertising guideline. MHLW's Q&A says patient testimonials about treatment content or effects may not be published, that the contact point must be one that actually handles enquiries, and that self-pay care must be shown with its usual content, fees and main risks or side effects ([MHLW: Q&A on the medical advertising guideline](${SRC.mhlwQa}), in Japanese, checked November 16, 2026). Instead of \"I got better\" stories, write how a visit works and answers to what patients often ask as an FAQ. That fits the rules and reaches AI as facts.`,
            "When replying to reviews on review sites or Google, don't confirm that the reviewer is a patient or mention conditions or medication. Psychiatric care is something many people want kept private. Making sure the site's forms and analytics tags don't send conditions or enquiry content to outside advertising services is also an important part of building the site.",
          ],
        },
        {
          heading: "Structured data: MedicalClinic with specialty and new-patient status",
          paragraphs: [
            `schema.org has a [Psychiatric](${SRC.psychiatric}) type and a specialty value of the same name. In this example we use [MedicalClinic](${SRC.medicalClinic}) as the type, with Psychiatric as medicalSpecialty and true for isAcceptingNewPatients. isAcceptingNewPatients is a property of medical organisations (MedicalOrganization), and MedicalClinic is both a medical organisation and a local business, so the two can be used together (checked against the schema-dts 2.1.0 definitions).`,
            `In the description, use the same words as the page for age range, main conditions, what you don't do, the first-visit wait with its date, and that you don't respond at night. Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn}), checked December 7, 2026). When you stop taking first visits, change isAcceptingNewPatients on the same day as the page. The amounts below show the format; they are not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setup steps on a WordPress psychiatry clinic site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data no longer overlaps with SEO SIMPLE PACK or VK All in One Expansion Unit).`,
            "In the setup wizard, choose \"Clinic or dental\" (the type becomes MedicalBusiness). Then change \"Business type (schema.org type)\" in the settings to MedicalClinic. The field accepts schema.org type names as they are.",
            "Enter your name, address, phone number and hours exactly as on your Google Business Profile. In the description, state the age range, main conditions, what you don't do and the first-visit wait with its date in one or two sentences.",
            "Register first visits, follow-ups, online visits (with conditions such as follow-ups only), medical certificates and self-pay counselling as Services (up to 20). For insured care, put the conditions in the description; for self-pay items, enter the tax-inclusive fee. Services also appear in llms.txt.",
            "Enter answers to \"How long is the wait for a first visit?\", \"Do I need a referral?\", \"Can I use public support?\", \"Can I get a certificate on the first visit?\", \"Can I have my first visit online?\" and \"What should I do if I feel terrible at night?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on the first-visit page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To add the specialty and new-patient status to the structured data, use the webmcp_canary_business_node filter below. Nurevo AEO does not output either on its own.",
            "Open /llms.txt to check its contents, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, the same items apply. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access. For general practice and other clinics, see [AI search for medical clinics](/guide/medical-clinic-ai-search/).",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "The rough wait for a first appointment is stated with the date it was checked; if first visits are paused, that and the expected restart are stated.",
            "Booking methods (phone, web and so on), their hours and whether a referral is needed are stated.",
            "Age range, main conditions and what you don't do (inpatient care, children, specialist addiction treatment), with where to go instead, are stated.",
            "Whether public support for outpatient care can be used is stated, with applications directed to the local government.",
            "Certificate conditions, whether they can be issued on a first visit, lead time and fee (tax included) are stated.",
            "What can and can't be done online (first visits, prescribing limits) is stated.",
            "That you don't respond at night or on holidays, and public helplines (numbers, hours, date checked), are easy to find.",
            "No testimonials about treatment effects. Self-pay care shows content, fees and main risks.",
            "Name, address, phone number and hours match your Google Business Profile, and structured data (MedicalClinic + medicalSpecialty + isAcceptingNewPatients) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "Forms and analytics tags don't send conditions or enquiry content to outside services.",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it gets the facts right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions patients would ask. Try combinations of place and condition such as \"psychiatrist near (station) first visit booking\", \"psychiatry clinic in (city) open Saturdays\" or \"mental health clinic in (city) public support\", and see whether your clinic appears and whether the answer gets your first-visit wait, eligibility, online scope and night-time policy right. If it gives outdated availability, says you offer inpatient or child care when you don't, or says first visits and prescriptions are available online, find the page wording behind it and fix it.",
            "AI answers change from run to run, so ask the same questions several times over a period and keep a record. Nurevo AEO's Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appeared. The Pro plan (from USD 99/month) adds beta AI visibility measurement with comparisons and trends (currently Perplexity). Both sample a subset of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a psychiatry clinic start with AI search?", a: "First, put the rough first-visit wait with its date, booking methods, eligibility and what you don't do, whether public support can be used, how certificates work, what online care covers and where to turn at night on your first-visit page. Then publish the same facts in structured data (MedicalClinic) and llms.txt." },
        { q: "Should we publish how long the wait for a first visit is?", a: "Yes. A rough wait with a date, such as \"about two weeks (as of December 13)\", lets AI and people judge correctly. In preliminary figures from a Japanese national survey, the wait for a first visit at psychiatric clinics averaged 20.9 days with a median of 14 days. AI repeats undated old information, so write it in a form you can keep updating." },
        { q: "Can we publish a table of public support caps?", a: "Caps depend on income bracket and on whether the case counts as severe and continuing, and the scheme is revised from time to time. It is safer to state that the scheme can be used at your clinic and direct people to their local government or the official page for applications and amounts." },
        { q: "Can we say we take first visits online?", a: "In Japan, MHLW's guideline (December 26, 2025) limits online first psychiatric visits to cases meeting conditions such as working with a public agency and having a public health nurse present, and says psychotropic drugs are not prescribed on an online first visit. State only what your clinic actually does, with its conditions." },
        { q: "Can we publish patient testimonials?", a: "Under the Q&A on Japan's medical advertising guideline, testimonials about treatment content or effects may not be published. Write how a visit works and answers to common questions instead. When replying to reviews, don't mention conditions, medication or that the reviewer is a patient." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our clinic?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your availability, eligibility, costs, online scope and crisis information in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your clinic's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services and FAQs for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with these companies or with any company or organisation mentioned in this article.",
    },
  },
};
