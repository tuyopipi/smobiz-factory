// Content page (industry): AI search (AEO) for staffing and recruitment
// agencies (人材派遣会社・人材紹介会社). Angle: one company, three readers (people
// who want work, client companies that need staff, people checking whether the
// agency is trustworthy), and the figures the law already makes a Japanese
// agency disclose (マージン率 etc. for dispatch; fees, refund scheme, placements
// and early leavers, collected-fee results for placement) as answers AI can
// read. Separate from recruiting-page-ai-search (an employer's own careers
// page), labor-social-security-attorney-ai-search (社労士) and
// employment-support-office-ai-search (unmerged #268, disability services).
//
// Written 2026-12-15 11時 (JST).
//
// Nurevo facts (plugin 0.9.2): includes/setup-wizard.php - no card for staffing;
// "その他" sets no type and keeps the owner's own type; nurevo-webmcp.php -
// the setting 業種（schema.org型） is free text and any alphanumeric type name is
// published (webmcp_canary_business_schema_type); docs/developers.md - filters
// webmcp_canary_business_node and webmcp_canary_llms_txt_lines; services are
// Service nodes and listed in llms.txt; Nurevo publishes no JobPosting.
//
// Outside facts and where they were read (2026-12-15):
// - MHLW leaflet 000949318.pdf: items a dispatch agency provides; since
//   2021-04-01 in principle always on the internet; 人材サービス総合サイト.
// - 大阪労働局 001765773.pdf p.8-9: margin formula, one decimal place rounded;
//   p.9 items; p.37 日雇派遣 ban in principle and exceptions.
// - 宮城労働局 002069022.pdf p.9-12: per office, previous business year, one day
//   (8 hours); say what the margin includes; sample breakdown.
// - MHLW 001696945.pdf / 大阪労働局 202608ddkaisei.html: 2026-10-01 changes.
// - MHLW 001094350.pdf: placement agency items on 人材サービス総合サイト; fee
//   table by PDF or by registering the URL on the agency's own site.
// - MHLW r0604anteisokukaisei1_00002.html, 001328410.pdf: collected-fee results
//   (top five occupations, not needed at 10 or fewer regular placements) and
//   penalty terms, from 2025-04-01.
// - MHLW 001327688.pdf: permit conditions from 2025-01-01.
// - Google JobPosting docs (2026-09-08 version, also read for recruiting-page-ai-search).
// - GOV.UK fees / basic information / KID guidance.
// - schema.org LocalBusiness: EmploymentAgency among more specific types.
// Not stated (not verified): permit number format, market margin or fee ranges,
// deadlines for each item, fees from job seekers in Japan, rules outside Japan
// and the UK. jinrai.co.jp could not be read (robots.txt unreachable).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  hakenLeaflet: "https://www.mhlw.go.jp/content/000949318.pdf",
  osaka: "https://jsite.mhlw.go.jp/osaka-roudoukyoku/content/contents/001765773.pdf",
  miyagi: "https://jsite.mhlw.go.jp/miyagi-roudoukyoku/content/contents/002069022.pdf",
  osaka2026: "https://jsite.mhlw.go.jp/osaka-roudoukyoku/mokuteki_naiyou/haken_yuuryousyoukai/202608ddkaisei.html",
  shokaiItems: "https://www.mhlw.go.jp/content/001094350.pdf",
  shokai2025: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/r0604anteisokukaisei1_00002.html",
  shokaiFees: "https://www.mhlw.go.jp/content/001328410.pdf",
  permit: "https://www.mhlw.go.jp/content/001327688.pdf",
  jinzaiSite: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/",
  googleJob: "https://developers.google.com/search/docs/appearance/structured-data/job-posting",
  localBusiness: "https://schema.org/LocalBusiness",
  employmentAgency: "https://schema.org/EmploymentAgency",
  ukFees: "https://www.gov.uk/employment-agencies-and-businesses/fees",
  ukKid: "https://www.gov.uk/guidance/key-information-document-guidance-for-agency-workers-paid-through-umbrella-companies",
  ukInfo: "https://www.gov.uk/agency-workers-your-rights/basic-information-you-should-receive",
  uravationHaken: "https://uravation.com/llmo/jinzai-haken-kaisha-llmo-taisaku/",
  uravationShokai: "https://uravation.com/llmo/jinzai-shokai-llmo-taisaku/",
  kyakukuruHaken: "https://www.shopowner-support.net/attracting_customers/recruitment/talent/seo-dispatch/",
  kyakukuruShokai: "https://www.shopowner-support.net/attracting_customers/recruitment/recruitment-agency/seo-recruit/",
  joveo: "https://www.joveo.com/blog/geo-for-staffing-agencies/",
  singleGrain: "https://www.singlegrain.com/hiring/geo-for-recruiting-agencies-ranking-in-ai-powered-hiring-queries/",
  ignite: "https://ignitedigital.com/resources/blog/seo/next-gen-recruitment-seo-strategies-for-agencies-in-2026/",
  mondo: "https://mondo.com/insights/candidates-using-chatgpt-to-find-jobs-employers-rethink-visibility/",
  hrBrew: "https://www.hr-brew.com/stories/2026/04/02/ai-is-changing-how-people-look-for-jobs-forcing-recruiters-to-keep-up",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://example.jp/#organization",
      "name": "例スタッフ株式会社（例）",
      "description": "◯◯県◯◯市・◯◯市の物流と製造の仕事を中心に扱う人材会社です。労働者派遣と有料職業紹介の両方の許可を受けています。派遣で働く方の登録は来社とオンラインで受け付けています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "identifier": [
        { "@type": "PropertyValue", "name": "労働者派遣事業 許可番号", "value": "（許可証のとおりに）" },
        { "@type": "PropertyValue", "name": "有料職業紹介事業 許可番号", "value": "（許可証のとおりに）" }
      ],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "人材派遣（物流・製造）",
      "serviceType": "労働者派遣",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": ["◯◯市", "◯◯市"],
      "description": "倉庫内作業・検品・フォークリフトの仕事に、登録スタッフを派遣します。派遣料金の平均額とマージン率は事業所ごとに公開しています。"
    },
    {
      "@type": "Service",
      "name": "人材紹介（施工管理）",
      "serviceType": "有料職業紹介",
      "provider": { "@id": "https://example.jp/#organization" },
      "description": "施工管理の経験者を、直接雇用の求人に紹介します。手数料と返戻金制度は料金のページに載せています。"
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": "https://example.com/#organization",
      "name": "Example Staffing Ltd",
      "description": "A staffing agency for warehouse and manufacturing work in Example City and Riverside. We supply temporary workers and also recruit for permanent roles. Register online or at our office.",
      "url": "https://example.com/",
      "telephone": "+00-0000-000000",
      "identifier": [
        { "@type": "PropertyValue", "name": "Licence number (if your country issues one)", "value": "(exactly as on the licence)" }
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Street"
      }
    },
    {
      "@type": "Service",
      "name": "Temporary staffing for warehouses and factories",
      "serviceType": "Temporary staffing",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": ["Example City", "Riverside"],
      "description": "We supply workers for picking, inspection and forklift work. How our charge rate is made up is explained on the fees page."
    },
    {
      "@type": "Service",
      "name": "Permanent recruitment for construction managers",
      "serviceType": "Permanent recruitment",
      "provider": { "@id": "https://example.com/#organization" },
      "description": "We introduce experienced construction managers to employers who hire them directly. Fees and refund terms are on the fees page."
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 1) 許可番号を、会社の構造化データに足します。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['identifier'] = array(
        array('@type' => 'PropertyValue', 'name' => '労働者派遣事業 許可番号', 'value' => '許可証のとおりに'),
        array('@type' => 'PropertyValue', 'name' => '有料職業紹介事業 許可番号', 'value' => '許可証のとおりに'),
    );
    return $node;
}, 10, 2);

// 2) 読む人ごとの入口を、llms.txt に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 仕事を探している方へ';
    $lines[] = '';
    $lines[] = '- [登録から就業までの流れと、登録に必要なもの](https://example.jp/register/)';
    $lines[] = '- [扱っている仕事と地域](https://example.jp/jobs/)';
    $lines[] = '';
    $lines[] = '## 人材を探している企業の方へ';
    $lines[] = '';
    $lines[] = '- [派遣と紹介の料金、返戻金制度](https://example.jp/fees/)';
    $lines[] = '';
    $lines[] = '## 公開情報';
    $lines[] = '';
    $lines[] = '- [許可番号、マージン率、労使協定（事業所ごと）](https://example.jp/disclosure/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// 1) Add licence numbers to the business node.
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['identifier'] = array(
        array('@type' => 'PropertyValue', 'name' => 'Licence number', 'value' => 'exactly as on the licence'),
    );
    return $node;
}, 10, 2);

// 2) List one entrance per reader in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## For people looking for work';
    $lines[] = '';
    $lines[] = '- [How to register, and what to bring](https://example.com/register/)';
    $lines[] = '- [Kinds of work and areas we cover](https://example.com/jobs/)';
    $lines[] = '';
    $lines[] = '## For employers';
    $lines[] = '';
    $lines[] = '- [Temporary and permanent fees, refund terms](https://example.com/fees/)';
    $lines[] = '';
    $lines[] = '## Disclosures';
    $lines[] = '';
    $lines[] = '- [Licences, average charge and pay, margin by office](https://example.com/disclosure/)';
    return $lines;
});`;

export default {
  slug: "staffing-agency-ai-search",
  targetQueries: [
    "staffing agency AI search optimization",
    "recruitment agency GEO AEO",
    "staffing agency ChatGPT visibility",
    "人材派遣会社 AI検索対策",
    "人材紹介会社 LLMO",
    "派遣会社 マージン率 公開 ホームページ",
  ],
  related: ["recruiting-page-ai-search", "pricing-page-ai-search", "company-profile-page-ai-search", "b2b-saas-ai-search", "labor-social-security-attorney-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "人材派遣・人材紹介会社のAI検索対策：公開情報の書き方 | Nurevo",
      description: "人材派遣・人材紹介会社のAI検索対策。求職者向けと企業向けのページの分け方、マージン率・手数料・返戻金の本文での書き方、終了した求人の処理、EmploymentAgencyの構造化データとWordPressの手順。",
      h1: "人材派遣会社・人材紹介会社のAI検索対策：マージン率・手数料・求人をAIに正しく読ませる手順",
      lead: "人材会社のAI検索対策（AEO・LLMO）は、仕事を探す人向けと、人材を探す企業向けのページを分け、どちらにも「職種・地域・料金・許可」を文字で書くことから始めます。日本の人材会社は、マージン率や紹介手数料などを公開することがすでに決められています。その数字をPDFに入れたままにせず、事業所・年度・含まれるものを添えて本文に書けば、「この派遣会社は信頼できる？」と聞かれたAIが、推測ではなく御社の公開情報で答えられるようになります。",
      intro: [
        "作成日：2026年12月15日（JST）。厚生労働省・労働局・Google・英国政府の資料と、本文で取り上げた上位記事は、2026年12月15日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の手順は、AIが会社の事実を正しく読める状態をつくるもので、AIの回答に必ず出ること・順位が上がることを保証するものではありません。制度の適用は、最新の法令と管轄の労働局で確かめてください。",
      ],
      sections: [
        {
          heading: "人材会社のサイトには、読む人が3人いる",
          paragraphs: [
            "人材会社のサイトが読み違えられやすいのは、1つの会社に別々の目的の人が来るからです。「登録は無料です」は求職者への説明ですが、企業が読めば料金の話に見えます。AIも同じで、誰に向けた文かが書かれていないと、派遣の話と紹介の話、求職者の話と企業の話を混ぜて答えることがあります。",
          ],
          table: {
            head: ["読む人", "AIに聞く質問の例", "答えになる事実", "置くページ"],
            rows: [
              ["仕事を探す人", "「◯◯市で、日勤だけの倉庫の派遣に強い会社は？」「登録に何がいる？」", "扱う職種・地域・勤務時間帯、登録の方法、就業までの流れ、社会保険や有給の扱い", "求職者向けの入口と、求人1件ごとのページ"],
              ["人材を探す企業", "「施工管理を紹介してくれる会社の手数料は？」「派遣は何日で来てもらえる？」", "対応職種・地域、派遣と紹介の違い、料金の決まり方、返戻金制度、依頼から開始までの流れ", "企業向けの入口と料金のページ"],
              ["会社を確かめる人", "「◯◯スタッフは許可を受けた会社？」「マージン率は高い？」", "許可番号、運営会社、事業所ごとの公開情報、苦情の窓口", "会社概要と公開情報のページ"],
            ],
            caption: "質問は説明のための例です。実際に聞かれる頻度を調べたものではありません。",
          },
          after: [
            "入口を2つに分け、各ページの最初の1文に「このページは、人材をお探しの企業の方への説明です」のように相手を書きます。ページの一部だけがAIに読まれても、誰への説明かが残ります。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `「人材派遣会社 AI検索対策」「人材紹介会社 LLMO」「staffing agency AEO」などで上位に出る記事を、日本語と英語で10本ほど読みました。日本語でいちばん詳しいのはuravationの2本です。[派遣会社向け](${SRC.uravationHaken})（2026年10月3日）は派遣先と登録者で答えを分ける考え方とマージン率の注意を、[紹介会社向け](${SRC.uravationShokai})（2026年7月22日）は求人ページと手数料の公開を整理していて、この記事と方向は同じです。ただし、数字をどう文章にするかの例や、WordPressでの手順はありません。キャククルの[派遣](${SRC.kyakukuruHaken})と[紹介](${SRC.kyakukuruShokai})の記事は更新日こそ2026年11月ですが、内容はタイトルの文字数などSEOの基本が中心で、AI検索にも公開義務にも触れていません。`,
            `英語では[Joveo](${SRC.joveo})（2026年9月24日更新）がPew Research Centerなどの出典を示し、測り方まで書いています。[Single Grain](${SRC.singleGrain})は求人ページの型、[Ignite Digital](${SRC.ignite})は終了した求人の扱い、[Mondo](${SRC.mondo})はAIに質問して自社を点検する方法、[HR Brew](${SRC.hrBrew})は採用管理システムの古いデータが複製した求人に残る問題が参考になります。一方で、手数料・マージンや許可の書き方、EmploymentAgencyという型に触れたものは英語の記事にはありませんでした。この記事は、その部分を一次情報と手順で補います。`,
          ],
        },
        {
          heading: "公開が決められている数字を、そのまま「答え」にする",
          paragraphs: [
            "多くの会社は、公開情報をPDFで1枚置いて終わりにしています。それで義務を果たせる場合もありますが、AIや初めて見る人には、どの事業所の何年度の数字かが伝わりにくくなります。まず、何が対象かを整理します。",
          ],
          table: {
            head: ["", "労働者派遣", "有料職業紹介"],
            rows: [
              ["公開する主な項目", "派遣労働者の数、派遣先の数、派遣料金の平均額、賃金の平均額、マージン率、教育訓練・キャリア形成支援、労使協定の締結の有無（締結している場合は対象の範囲と有効期間の終期）", "紹介で就職した人の数、うち無期雇用の数、無期雇用のうち6か月以内に離職した人の数と、離職したか不明な人の数、手数料、返戻金制度の有無と内容"],
              ["公開の場所", "2021年4月1日から、原則として常時インターネットで。自社サイトのほか、人材サービス総合サイトの活用が勧められている", "人材サービス総合サイト。手数料は、PDFの登録か、自社サイトのURLの登録で載せる"],
              ["2025年4月からの追加", "（この欄の対象外）", "徴収した手数料の実績の公開（常用就職の多い上位5職種。常用就職が10件以下なら不要）と、違約金の定めを求人者に事前に明示すること"],
            ],
            caption: "派遣は厚生労働省と大阪労働局、紹介は厚生労働省の資料から要点をまとめました。例外や細かい要件は原文で確かめてください。",
          },
          after: [
            `出典：[派遣元事業主の皆さまへ](${SRC.hakenLeaflet})、[大阪労働局の資料](${SRC.osaka})（9ページ）、[職業紹介事業者の情報提供](${SRC.shokaiItems})、[雇用仲介事業者の新たなルール](${SRC.shokai2025})、[手数料実績の公開と違約金の明示](${SRC.shokaiFees})。紹介の手数料をURLで登録できるということは、自社の料金ページをきちんと文字で作れば、公的なサイトからも、AIからも、同じページが参照先になるということです。`,
          ],
        },
        {
          heading: "マージン率の書き方：数字だけにしない",
          paragraphs: [
            `マージン率は、派遣料金の平均額から派遣労働者の賃金の平均額を引き、派遣料金の平均額で割った割合です。大阪労働局の資料では、小数点以下1位未満を四捨五入するとされ、切り捨ては誤りの例に挙げられています（[8〜9ページ](${SRC.osaka})）。宮城労働局は、事業所ごとに、前の事業年度の1人1日（8時間）あたりの平均額で計算し、教育訓練費・福利厚生費・社会保険料など、マージンに含まれるものも示すよう説明しています（[9ページ](${SRC.miyagi})）。`,
            "たとえば派遣料金の平均が20,000円、賃金の平均が14,000円なら、（20,000−14,000）÷20,000＝30.0％です（計算の説明のための架空の数字で、相場ではありません）。ここで「マージン率30.0％」とだけ書くと、30％がそのまま会社の利益だと読まれかねません。次のような文にします。",
          ],
          list: [
            "避けたい例：「マージン率 30.0％」（事業所も年度もなく、何が入っているかもわからない）",
            "よい例：「◯◯事業所の2025年度（2025年4月〜2026年3月）のマージン率は30.0％です。1日8時間あたりの平均で、派遣料金20,000円から賃金14,000円を引いた6,000円にあたります。この中には、会社が負担する社会保険料、有給休暇の費用、教育訓練費、福利厚生費、事務所の経費が含まれ、残りが会社の利益です」",
            "複数の事業所がある場合は、事業所名を行の見出しにした表にする。会社全体の平均だけを載せない",
            "前の年度の数字を残すなら、年度を見出しにつけて分ける。古いPDFだけが検索に残らないよう、リンクは最新のページに集める",
          ],
        },
        {
          heading: "紹介の手数料と実績の書き方",
          paragraphs: [
            "企業が知りたいのは「いくらか」より先に「何に対して、いつ払うのか」です。料金のページには次の5つを、表と文の両方で書きます。",
          ],
          list: [
            "計算のもと：理論年収の何％か、定額か。理論年収に何を含めるか",
            "支払いの時期：内定の時か、入社の時か",
            "返戻金制度：あるか、ないか。あるなら、入社から何か月以内に何％か。自分の都合の退職と会社の都合で違うか",
            "違約金の定め：ある場合は、金額・発生する条件・解除の方法。厚生労働省の資料では、書面か電子メールで事前に明示することとされ、ウェブページのリンクを示すだけでは足りないと説明されています。サイトに載せたうえで、契約の前に渡します",
            "実績：就職者の数と、無期雇用で6か月以内に離職した人の数。率にするなら、期間と、分母が何人かを書く",
          ],
          after: [
            `「業界トップクラスの定着率」のような言葉は、AIが比べる材料になりません。「2025年度、無期雇用で就職した40人のうち、6か月以内に離職したのは2人、不明が1人」（架空の例）と書けば、そのまま答えになります。都合の悪い数字だけ別の場所に置くと、人材サービス総合サイトの数字と食い違って見えるので、両方を同じ内容にします。`,
            `なお、2025年1月1日から、職業紹介の許可の条件に、紹介した無期雇用の人に就職から2年間は転職を勧めないことと、社会通念上相当な程度を超える「お祝い金」などで求職の申込みを勧めないことが加わっています（[厚生労働省の資料](${SRC.permit})）。昔のキャンペーンのページに「転職お祝い金」が残っていると、AIがいまの特典として答えるおそれがあります。公開中のページを「お祝い金」「祝い金」「ギフト券」で検索し、残っていれば消すか直します。`,
          ],
        },
        {
          heading: "求人ページ：終わった求人を残さない、社名を出せない求人は正直に書く",
          paragraphs: [
            "求人は、人材会社のサイトでいちばん数が多く、いちばん早く古くなる情報です。終わった求人が残っていると、求職者は「AIに聞いて来たのに、もうない」という経験をします。",
          ],
          list: [
            `1求人1ページにする。Googleは、JobPostingの構造化データを求人1件のページだけに付け、一覧ページには付けないよう求めています（[求人情報の構造化データ](${SRC.googleJob})）。`,
            "終わったらすぐ閉じる。同じ説明では、validThrough（募集の期限）を過去の日付にする、ページを消して404か410を返す、JobPostingを外す、のどれかが必要で、放置すると手動による対策の対象になることがあるとされています。",
            "社名を出せない求人は、本文に「会社名は面談でお伝えします」と書き、業種・規模・地域・仕事の内容は具体的に書く。Googleの説明では、匿名の求人では hiringOrganization の name に confidential を入れます。架空の社名や、自社が雇うように読める書き方はしません。",
            "派遣の求人は、雇い主が派遣会社で、働く場所は派遣先であることを本文で書く。直接雇用の紹介求人と、見出しで区別する。",
            "給与は実際に支払われる額の幅を書く。Googleは baseSalary に、推定ではなく雇用主が示した基本給を入れるよう求めています。",
            `短期の派遣を扱う場合は、30日以内の労働契約の派遣（日雇派遣）が原則禁止で、例外があることも書く（[大阪労働局の資料](${SRC.osaka})、37ページ）。「1日だけの派遣」を聞かれたAIが、条件を抜かして答えるのを防ぎます。`,
            "非公開求人が多い場合は、「非公開求人80％」ではなく、公開している求人の件数と、扱っている職種・年収帯を、数えた日付つきで書く。",
          ],
          after: [
            "終わった求人のページを見に来る人が多いときは、職種と地域のページ（例：「◯◯市の倉庫の仕事」）を常設にし、そこに仕事の内容・時給の幅・必要な資格の説明を置きます。求人は入れ替わっても、このページの説明は残り、AIの答えの材料になります。地名だけを替えた同じ文章のページは作りません。自社の社員を募集するページの作り方は[採用ページのAI検索対策](/guide/recruiting-page-ai-search)にまとめています。",
          ],
        },
        {
          heading: "2026年10月の改正：古い説明が残っていないか",
          paragraphs: [
            `派遣で働く人への説明のルールは、2026年10月1日に変わりました。大阪労働局の案内では、雇い入れの時と派遣の時に書面などで示す事項に、待遇の違いの内容と理由などについて派遣元に説明を求められることが加わっています（[案内](${SRC.osaka2026})）。サイトの「派遣で働くとは」「よくある質問」に古い説明があると、AIはそちらを読みます。制度の説明のページには「2026年10月1日からの内容です」と日付を書き、詳しい内容は労働局のページへリンクします。`,
          ],
        },
        {
          heading: "構造化データ：EmploymentAgency と Service を使う",
          paragraphs: [
            `schema.orgには、人材会社を表す [EmploymentAgency](${SRC.employmentAgency}) という型があり、[LocalBusiness](${SRC.localBusiness}) のより具体的な型の1つです。派遣と紹介は Service として分けると、「派遣の会社」か「紹介の会社」か「両方」かがはっきりします。下は架空の会社の例です。`,
          ],
          code: SCHEMA_JA,
          after: [
            "許可番号は、許可証のとおりに、本文（フッターか会社概要）にも書きます。構造化データだけに書いて、ページに書かないのは避けます。この型を付けたからといって、AIに出ることが約束されるわけではありません。会社の種類を取り違えられにくくするためのものです。",
          ],
        },
        {
          heading: "WordPressでの設定手順（Nurevo AEOの場合）",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitとは併用できます（後ろの2つは0.9.1から対応）。`,
            "設定ウィザードでは「その他」を選びます。人材会社の専用カードはありません。",
            "設定画面の「業種（schema.org型）」に EmploymentAgency と入力します。大文字と小文字もこのとおりに入れます。",
            "会社名・住所・電話番号を許可証とそろえ、説明に、扱う職種・地域・派遣と紹介のどちらを行うかを1〜3文で書きます。",
            "「サービス」に、人材派遣と人材紹介を、職種がわかる名前で別々に登録します。サービスは llms.txt にも載ります。",
            "「マージン率には何が含まれますか」「紹介の手数料はいつ払いますか」「早期に退職したら返金はありますか」などの答えをよくある質問に入れ、Nurevo FAQブロックで該当するページに置きます。求職者向けと企業向けの質問は混ぜません。",
            "許可番号を構造化データに足す場合と、llms.txt に読む人ごとの見出しを作る場合は、下のコードを使います。",
            "ページのソースで EmploymentAgency が1つだけ出ていることを確かめ、/llms.txt とAEOスコアを見て、足りない項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "Nurevo AEO は JobPosting を出力しません。求人の構造化データは、求人用のプラグインやテーマ、採用管理システムの側で出し、終了の処理もそちらで行います。また、自動で作る llms.txt には投稿と固定ページだけが載り、「求人」という独自の投稿タイプは載りません。入れ替わりの早い求人は載せず、職種と地域の常設ページを載せるほうが管理しやすくなります。",
            "WordPress以外のサイトでも、確かめることは同じです。登録不要の[無料チェック](/check)で、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "求職者向けと企業向けの入口が分かれ、各ページの最初に誰への説明かが書いてある",
            "派遣と紹介を、別々のページか見出しで説明している",
            "許可番号が許可証のとおりに本文に書いてある",
            "マージン率に、事業所・年度・含まれるものが書いてある",
            "手数料・支払いの時期・返戻金制度が文字で書いてある",
            "サイトの数字が、人材サービス総合サイトの数字と同じ",
            "終わった求人が残っておらず、JobPostingは1件ごとのページだけにある",
            "社名を出せない求人に、その理由と伝える時期が書いてある",
            "「お祝い金」など、いまのルールに合わない古いページが残っていない",
            "制度の説明に、いつ時点の内容かが書いてある",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "質問は、読む人ごとに3〜5個ずつ決めます。求職者なら「◯◯市 倉庫 派遣 日勤 おすすめの会社」、企業なら「◯◯県 施工管理 人材紹介 手数料」、確かめる人なら「◯◯スタッフ 許可 マージン率」です。前の2つには社名を入れず、名前が出るかを見ます。最後の1つは社名を入れて、答えが合っているかを見ます。この2種類を混ぜると、社名で聞いたから出ただけの結果を、見つけてもらえたと誤解します。",
            "記録するのは、日付・AIの名前・質問・社名が出たか・どのページが出典か・間違いの内容です。求人サイトや口コミサイトばかりが出典になっているなら、自社の職種と地域のページに、比べるための事実が足りないのかもしれません。AIの回答は聞くたびに変わるので、1回で判断せず、月に1回ほど同じ質問を繰り返します。",
            "Nurevo AEO では、無料・Standardでも、業種と地域から作った3つの質問（社名は入れません）を月1回 Perplexity に聞いて記録します。Pro（月14,800円〜）では、ベータ版のAI登場率の計測で、推移を見られます（現在は Perplexity）。どれも回答の一部を見る計測です。登録者数と企業からの問い合わせ数も並べて記録すると、どちらの入口が弱いかがわかります。詳しくは[AIでの登場率の測り方](/guide/measure-ai-visibility)へ。",
          ],
        },
      ],
      faqs: [
        { q: "人材会社のAI検索対策は、何から始めればいいですか？", a: "求職者向けと企業向けの入口を分け、派遣なら事業所ごとのマージン率、紹介なら手数料と返戻金制度を、PDFだけでなく本文に書くことから始めます。どれもすでに社内にある情報なので、新しい記事を増やすより早く取りかかれます。" },
        { q: "マージン率が高いと、AIに悪く書かれませんか？", a: "どう答えるかは決められません。ただ、数字だけが載っているより、社会保険料・有給休暇・教育訓練費などが含まれることを同じ場所に書いておくほうが、誤解は減らせます。公開しないという選択はできない項目なので、説明を添えるのが現実的です。" },
        { q: "マージン率は人材サービス総合サイトに載せれば、自社サイトには不要ですか？", a: "派遣の情報提供は原則インターネットで行うこととされ、厚生労働省は自社サイトに加えて人材サービス総合サイトの活用を勧めています。AIと求職者に読んでもらう点では、説明を自由に書ける自社サイトにも載せることをおすすめします。義務の範囲は管轄の労働局に確かめてください。" },
        { q: "求人ページが何千件もあります。全部AI向けに直すべきですか？", a: "いいえ。まず終わった求人を確実に閉じる仕組みを作り、次に、扱いの多い職種と地域の常設ページを数本、丁寧に作ります。入れ替わりの早い求人を1件ずつ直すより、長く残る説明に手をかけるほうが続きます。" },
        { q: "非公開求人はどう書けばいいですか？", a: "公開できる事実（業種・職種・地域・年収の幅）と、公開できない理由、いつ伝えるかを書きます。件数や割合を書くなら、数えた日付をつけます。根拠のない「非公開求人多数」は、比べる材料になりません。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・会社情報・サービス・よくある質問の構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料は Standard（月3,000円）と Pro（月14,800円〜）です。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "対策すれば、ChatGPTで必ずおすすめされますか？", a: "いいえ。AIの回答は変わり、表示や順位を保証できる方法はありません。できるのは、職種・地域・料金・許可を正しく読める形で公開し、答えが合っているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIにどう読まれているかを確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで会社情報とよくある質問を無料で出せます。",
        label: "無料でAI対応度をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPT は OpenAI の、Perplexity は Perplexity AI の、Google は Google LLC の商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、そのほか本文に出てくる会社名・サービス名は、それぞれの権利者の商標です。Nurevo はこれらの企業と提携していません。",
    },
    en: {
      title: "AI search for staffing and recruitment agencies | Nurevo",
      description: "AI search for staffing agencies: separate pages for workers and employers, fees and margins written as answers, expired jobs, EmploymentAgency schema and WordPress steps.",
      h1: "AI search for staffing and recruitment agencies: getting AI to read your fees, licence and jobs correctly",
      lead: "AI search optimisation (AEO, also called GEO) for a staffing agency starts with two separate sets of pages, one for people who want work and one for employers who need staff, each stating roles, areas, fees and licences in plain text. The most useful facts are often ones you already disclose: how your charge is made up, what you refund if a hire leaves, and which licence you hold. Move them out of PDFs, say which office and year they cover and what they include, and AI can answer \"is this agency trustworthy?\" from your own page instead of guessing.",
      intro: [
        "Written 15 December 2026 (JST). Documents from Japan's labour ministry and labour bureaus, Google and the UK government, and the top-ranking articles discussed here, were checked on 15 December 2026.",
        "AI answers vary by day and by wording. These steps help AI read your facts correctly; they do not guarantee that you will appear in answers or rank higher. Rules differ by country. This article uses Japan and the UK as examples, so check the current law where you operate.",
      ],
      sections: [
        {
          heading: "A staffing site has three readers",
          paragraphs: [
            "Agency sites are easy to misread because people come with opposite needs. \"Registration is free\" is aimed at workers, but an employer may take it as a statement about price. AI has the same problem: if a page does not say who it is for, temporary staffing gets mixed with permanent recruitment, and worker terms with client terms.",
          ],
          table: {
            head: ["Reader", "Example question to AI", "Facts that answer it", "Where to put them"],
            rows: [
              ["Person looking for work", "\"Which agencies in [city] have day-shift warehouse work?\" \"What do I need to register?\"", "Roles, areas, shifts, how to register, steps to the first day, holiday pay and insurance", "A jobseeker entrance and one page per job"],
              ["Employer looking for staff", "\"What does an agency charge to find a construction manager?\" \"How fast can temps start?\"", "Roles and areas covered, temporary versus permanent, how fees work, refund terms, steps from request to start", "An employer entrance and a fees page"],
              ["Someone checking you", "\"Is [agency] licensed?\" \"How much of the charge does it keep?\"", "Licence details, legal entity, disclosures by office, complaints contact", "Company profile and a disclosures page"],
            ],
            caption: "The questions are illustrations, not findings about how often each is asked.",
          },
          after: [
            "Build two entrances, and name the reader in the first sentence of each page: \"This page is for employers looking for staff.\" Even if AI reads only part of the page, it still knows who the statement is for.",
          ],
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We read about ten top-ranking articles in English and Japanese for searches such as "staffing agency AI search optimization" and "recruitment agency GEO". [Joveo](${SRC.joveo}) (updated 24 September 2026) is the best sourced and includes how to measure. [Single Grain](${SRC.singleGrain}) offers a usable job page template, [Ignite Digital](${SRC.ignite}) covers expired jobs, [Mondo](${SRC.mondo}) shows how to audit yourself by asking AI, and [HR Brew](${SRC.hrBrew}) reports how old data in an applicant tracking system can carry over when a posting is duplicated. None of these explains how to write about fees, margins or licences, and none mentions the EmploymentAgency type.`,
            `In Japanese, two uravation guides, for [temporary staffing](${SRC.uravationHaken}) (3 October 2026) and [recruitment](${SRC.uravationShokai}) (22 July 2026), do cover disclosure and separating readers, which is the same direction as this article, but without example wording for the figures or WordPress steps. This article fills those gaps with primary sources and working steps.`,
          ],
        },
        {
          heading: "Turn required disclosures into answers",
          paragraphs: [
            "Many agencies publish their required information as one PDF and stop there. That may satisfy a rule, but it rarely tells a newcomer, or AI, which office and which year a number belongs to. What must be disclosed depends on the country:",
          ],
          table: {
            head: ["Country", "What the official guidance says", "What to put in page text"],
            rows: [
              ["Japan, temporary staffing", "Number of workers and clients, average charge, average pay, margin rate, training, and whether there is a labour-management agreement, in principle always available online since 1 April 2021", "The figures by office and year, with what the margin includes"],
              ["Japan, permanent recruitment", "Placements, permanent placements, those who left within six months, fees and refund scheme on a government site; since 1 April 2025, also the average fee actually collected, for the top five occupations", "Fee basis, refund terms and placement results, matching the government site"],
              ["United Kingdom", "Agencies cannot charge a work-seeker a fee for finding work. Before looking for work for someone, an agency must give a key information document and written terms", "That finding work is free to the worker, what the key information document covers, and when workers receive it"],
            ],
            caption: "A summary, not legal advice. Exceptions and detailed conditions are in the sources below.",
          },
          after: [
            `Sources: Japan's labour ministry on [temporary staffing](${SRC.hakenLeaflet}), [recruitment agency disclosures](${SRC.shokaiItems}) and the [2025 rules](${SRC.shokai2025}) (all in Japanese); GOV.UK on [fees](${SRC.ukFees}) and [information agency workers should receive](${SRC.ukInfo}). In the UK the key information document includes the minimum rate of pay, who pays the worker, any fees and a sample payslip. Explaining that on a page gives AI a direct answer to \"what will I actually take home?\"`,
          ],
        },
        {
          heading: "Writing about margins: never the number alone",
          paragraphs: [
            `In Japan, the margin rate is the average charge minus average pay, divided by the average charge, rounded to one decimal place ([Osaka Labour Bureau, pp.8-9](${SRC.osaka})). It is calculated per office from the previous business year's averages for one eight-hour day, and agencies are asked to show what it includes, such as training, welfare costs and social insurance ([Miyagi Labour Bureau, p.9](${SRC.miyagi})). Even where no rule applies, the same form answers a question that both workers and employers ask.`,
            "Suppose the average charge is 200 a day and average pay is 140: (200 - 140) / 200 = 30.0%. These are invented figures to show the sum, not a market rate. Publish only \"margin 30.0%\" and readers may take it all as profit. Write it like this instead.",
          ],
          list: [
            "Avoid: \"Margin: 30.0%\" (no office, no year, nothing about what it covers)",
            "Better: \"At our Example City office, the margin for April 2025 to March 2026 was 30.0%. On an average eight-hour day, that is 60 of a 200 charge, with 140 paid to the worker. The 60 covers the employer's share of social insurance, paid leave, training, welfare and office costs. What is left is our profit.\"",
            "If you have several offices, use a table with the office name at the start of each row, not just a company average",
            "If you keep earlier years, put the year in each heading, and point links at the current page so that an old PDF is not the only version found",
          ],
        },
        {
          heading: "Writing about recruitment fees and results",
          paragraphs: [
            "Before \"how much\", employers want to know \"on what, and when\". Put these five points on the fees page, both in a table and in sentences.",
          ],
          list: [
            "Basis: a percentage of first-year salary or a fixed amount, and what counts as salary",
            "When it is due: on offer or on the start date",
            "Refunds: whether you give them and, if so, what share within how many months, and whether the reason for leaving matters",
            `Penalty terms, if you have any: the amount, what triggers it and how to cancel. In Japan, these must be made clear to the employer in advance, in writing or by email, and a link to a web page is not enough on its own ([ministry leaflet](${SRC.shokaiFees}), in Japanese). Publish them and also hand them over before the contract`,
            "Results: how many people you placed and how many left within six months, with the period and the total they are counted from",
          ],
          after: [
            "\"Industry-leading retention\" gives AI nothing to compare. \"Of 40 people placed in permanent jobs in 2025, 2 left within six months and 1 is unknown\" (an invented example) is an answer as it stands. If the same figures appear on a government register, keep both the same.",
            `Look for old promotions too. Since 1 January 2025, Japanese recruitment agency permits carry conditions against encouraging people you placed in permanent jobs to move again within two years, and against attracting jobseekers with cash gifts beyond what is socially reasonable ([ministry leaflet](${SRC.permit}), in Japanese). Wherever you operate, an old "sign-up bonus" page can be repeated by AI as a current offer. Search your own site for such pages and remove or correct them.`,
          ],
        },
        {
          heading: "Job pages: close finished jobs, be honest about unnamed employers",
          paragraphs: [
            "Jobs are the largest part of an agency site and go out of date fastest. If finished jobs stay up, people arrive from an AI answer to find nothing there.",
          ],
          list: [
            `One page per job. Google asks for JobPosting structured data only on pages with a single job, not on lists ([job posting documentation](${SRC.googleJob})).`,
            "Close jobs at once. The same page gives three ways: set validThrough to a past date, remove the page so that it returns 404 or 410, or remove the JobPosting markup. It warns that failing to act may lead to a manual action.",
            "If the employer must stay unnamed, say so: \"We share the company name at interview.\" Be specific about industry, size, area and duties. Google's documentation uses \"confidential\" as the hiringOrganization name for anonymous postings. Never invent a name or imply that you are the employer.",
            "For temporary jobs, state who employs the worker and where the work takes place, and use headings to separate them from permanent jobs.",
            "Give the actual pay range. Google asks for the base salary provided by the employer in baseSalary, not an estimate.",
            "State any conditions on short assignments. In Japan, for example, temporary staffing under contracts of 30 days or less is banned in principle, with exceptions. A page that says so stops AI from leaving the condition out.",
            "Instead of \"80% of our jobs are unadvertised\", give the number of jobs you do advertise and the roles and salary bands you handle, with the date you counted.",
          ],
          after: [
            "Where finished jobs still attract visitors, keep a permanent page for each main role and area, such as \"Warehouse work in Example City\", covering duties, pay range and qualifications. Jobs come and go, but that explanation stays available to AI. Do not publish copies that differ only in the place name. For hiring your own staff, see [AI search for recruiting pages](/guide/recruiting-page-ai-search).",
          ],
        },
        {
          heading: "When the rules change, date your explanations",
          paragraphs: [
            `Pages such as "How temporary work works" go stale quietly. In Japan, what agencies must tell temporary workers changed on 1 October 2026: the items given at hiring and at assignment now include the worker's right to ask for an explanation of differences in treatment ([Osaka Labour Bureau](${SRC.osaka2026}), in Japanese). In the UK, [GOV.UK's guidance on key information documents](${SRC.ukKid}) says the Fair Work Agency replaced the previous inspectorate on 7 April 2026, so a page that still names the old body for complaints is out of date. Put "as of [date]" on each page about the rules and link to the official source.`,
          ],
        },
        {
          heading: "Structured data: use EmploymentAgency and Service",
          paragraphs: [
            `Schema.org has a type for this industry: [EmploymentAgency](${SRC.employmentAgency}), one of the more specific types of [LocalBusiness](${SRC.localBusiness}). List temporary staffing and permanent recruitment as separate Service items so it is clear whether you do one or both. This example is for a fictional agency.`,
          ],
          code: SCHEMA_EN,
          after: [
            "If you hold a licence, show its number in the page text as well, in the footer or company profile. Do not put it in structured data alone. Using this type does not mean AI will show you. It makes it harder to mistake what kind of company you are.",
          ],
        },
        {
          heading: "Setting it up on WordPress with Nurevo AEO",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit (the last two from version 0.9.1).`,
            "In the setup wizard, choose \"Other\". There is no card for staffing agencies.",
            "In Settings, enter EmploymentAgency under \"Business type (schema.org type)\", with the capitals exactly as shown.",
            "Enter your name, address and phone as on your licence or company registration. In the description, say in one to three sentences which roles and areas you cover and whether you do temporary, permanent or both.",
            "Add temporary staffing and permanent recruitment as separate services, with the role in the name. Services are also listed in llms.txt.",
            "Add FAQs such as \"What does your margin cover?\", \"When is the recruitment fee due?\" and \"Do you refund if someone leaves early?\", and place them with the Nurevo FAQ block. Keep worker and employer questions on separate pages.",
            "To add a licence number to the structured data, or a heading per reader in llms.txt, use the code below.",
            "Check the page source for exactly one EmploymentAgency node, open /llms.txt, look at the AEO score and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "Nurevo AEO does not publish JobPosting. Leave that, and closing finished jobs, to your job board plugin, theme or applicant tracking system. The generated llms.txt lists posts and pages only, not a custom \"job\" post type. That suits fast-changing jobs: list the permanent role and area pages instead.",
            "On other platforms the checks are the same. The [free check](/check) shows your structured data, llms.txt and AI crawler access, with no sign-up.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Workers and employers have separate entrances, and each page says who it is for",
            "Temporary and permanent services are explained on separate pages or under separate headings",
            "Any licence number is in the page text, exactly as issued",
            "Margin figures state the office, the year and what is included",
            "Fees, when they are due and refund terms are in text, not only in a PDF",
            "Figures match any government register you appear on",
            "Finished jobs are closed, and JobPosting is only on single-job pages",
            "Jobs with unnamed employers say why, and when the name is shared",
            "No old sign-up bonus or promotion page is still live",
            "Explanations of the rules say what date they describe",
          ],
        },
        {
          heading: "Checking whether AI shows you, and gets it right",
          paragraphs: [
            "Choose three to five questions per reader. For workers: \"best agencies for day-shift warehouse work in [city]\". For employers: \"recruitment agency for construction managers in [region], fees\". For people checking you: \"is [your agency] licensed, and what margin does it take?\" Leave your name out of the first two and see whether it comes up. Use your name in the last and see whether the answer is right. Mixing the two makes it look as if AI found you when you had given it the name.",
            "Record the date, the AI, the question, whether you were named, which page was cited and any mistake. If job boards and review sites are the only sources, your own role and area pages may lack facts to compare. Answers change every time, so repeat the same questions about once a month rather than judging from one run.",
            "With Nurevo AEO, the Free and Standard plans also ask Perplexity three questions a month built from your business type and area, never your name, and record the result. Pro (from USD 99 a month) adds AI visibility measurement in beta, with trends (currently on Perplexity). All of these look at a sample of answers. Track worker registrations and employer enquiries alongside, to see which entrance is weaker. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a staffing agency start with AI search?", a: "Separate the worker and employer entrances, then move your fees, margin, refund terms and licence details from PDFs into page text. You already have all of this, so it is quicker than writing new articles." },
        { q: "Will AI criticise us if we publish our margin?", a: "Nobody can control what AI says. But a figure next to a clear explanation of what it covers, such as social insurance, paid leave and training, is less likely to be misread than the figure alone. In Japan, publishing it is not optional for temporary staffing agencies, so the practical choice is to explain it well." },
        { q: "Which schema type should a recruitment agency use?", a: "EmploymentAgency for the company, Service for each line of business, and JobPosting only on pages for a single open job. The content must match what the page says." },
        { q: "We have thousands of job pages. Must we rewrite them all?", a: "No. First make sure finished jobs close reliably. Then write a few good permanent pages for your busiest roles and areas. Explanations that last are a better use of time than individual jobs that will be gone in weeks." },
        { q: "How should we describe confidential jobs?", a: "Give what you can (industry, role, area, pay range), why the name is withheld and when you will share it. If you quote a number or share of unadvertised jobs, add the date you counted." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your business, services and FAQs, llms.txt, AI crawler rules, the AEO score and a monthly free AI check are in the free plan. Paid plans are Standard (USD 20 a month) and Pro (from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our agency?", a: "No. AI answers change, and no method can guarantee appearance or ranking. What you can do is publish your roles, areas, fees and licences in a form AI can read, and keep checking that the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your company details and FAQs for free.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and the other company and service names mentioned are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
