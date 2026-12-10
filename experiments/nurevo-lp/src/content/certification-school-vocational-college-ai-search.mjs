// Content page: AI search (AEO) for certification schools (資格スクール・資格講座)
// and vocational colleges (専門学校). Industry page. Driving schools, lesson
// studios and cram schools have their own pages. This one is about: which
// public designations a course or school holds (教育訓練給付 designated course,
// 職業実践専門課程, 修学支援新制度 対象機関) and how to state them, the total
// tuition by year, how to define pass and job-placement rates, study modes and
// start dates, and structured data now that Google's Course info rich result
// is gone.
//
// Written 2026-12-10 8時 (JST). Product facts (plugin 0.9.2,
// experiments/webmcp-canary/wordpress-plugin/webmcp-canary/nurevo-webmcp.php):
// - "Business type (schema.org type)" takes a schema.org type name and the
//   business node is published with that @type
//   (webmcp_canary_business_schema_type); EducationalOrganization and School
//   are in the recognised list (webmcp_canary_local_business_types). With no
//   type set, the node is LocalBusiness when address, phone or hours is filled.
// - Services (up to 20): Service with name, provider, description, url,
//   category, Offer when a price is entered, ReserveAction when a reservation
//   URL is entered; one llms.txt line each. Nurevo does not publish Course or
//   EducationalOccupationalProgram.
// - FAQPage only on a page showing the Nurevo FAQ block / [nurevo_faq].
// - 0.9.1: SEO SIMPLE PACK and VK All in One Expansion Unit coexist without
//   duplicate structured data.
//
// Outside facts and where they were read (2026-12-08〜10):
// - Hello Work 教育訓練給付金 page (stored copy 2026-12-09): 専門実践 50% (年間上限
//   40万円) / 70% (56万円) / 80% (64万円, wage +5%, courses started on/after
//   2024-10-01), max 3 years 192万円; 特定一般 40% (20万円) / 50% (25万円);
//   一般 20% (10万円); insured 3 years (first time: 専門 2, others 1); none if
//   received within 3 years; 専門・特定一般 need 訓練前キャリアコンサルティング and
//   受給資格確認 at Hello Work 2 weeks before the start; designated courses can
//   be searched in the 教育訓練講座検索システム.
// - MHLW 令和6年10月から教育訓練給付金を拡充 (stored copy 2026-12-08): applies to
//   特定一般 / 専門実践 started on/after 2024-10-01.
// - MEXT 職業実践専門課程 令和7年度 (certified 令和8年3月31日付): 95 schools /
//   120 courses certified; cumulative 1,144 schools (43.0%) / 3,289 courses
//   (45.7%) against 2,658 専門学校 and 7,201 courses (令和7年度学校基本調査).
// - MEXT 修学支援新制度 確認大学等の一覧: index of confirmed institutions incl.
//   専門学校; latest 公表 linked 令和8年10月30日.
// - CAA 2024-07-19: 措置命令 to キャリカレ (通信講座), 景品表示法 5条2号 有利誤認.
//   The PDF with the representation itself could not be read, so its contents
//   are not described.
// - Google Search Central blog 2025-06-12 (update 2025-09-08): Course Info,
//   Estimated Salary, Learning Video etc. no longer supported; removed from
//   Search Console reporting from 2025-09-09 (read via a summary of the page).
// - schema-dts 2.1.0 (2026-12-10): EducationalOccupationalProgram with
//   timeToComplete, educationalProgramMode, programPrerequisites,
//   applicationDeadline, financialAidEligible, occupationalCredentialAwarded,
//   salaryUponCompletion, offers, provider; Course / CourseInstance exist.
// - Google "AI features and your website": no special markup needed (checked
//   2026-11-18 for faq-page-ai-search, not re-fetched).
// Top articles read 2026-12-10: uravation 大学・専門学校 (2026-08-29), uravation
// 社会人資格講座 (2026-10-08), uravation スクール・教室 (2026-07-21, upd 09-05),
// 仁頼 (2026-05-27, upd 12-07), coeteco ドローンスクール (2026-09-30), 0120.co.jp
// (2026-07-22, upd 10-22); UPCEA / Search Influence (2026-06-04, upd 10-15),
// Liaison (2026-08-27), Siteimprove (upd 2026-08-12), OHO (2025-09-04), CSU
// (2025-11-17), texta.ai (no date), The EvoLLLution (2026-03-19).
// Not stated on purpose: the legal rule on who may use the name 専門学校 and
// 学校教育法 article numbers (the law page could not be read), the leaflets'
// details beyond the Hello Work page, the representation in the キャリカレ case,
// any survey of how many students use AI (EAB, Carnegie etc. were not opened),
// market tuition ranges, exam-wide pass rates.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  hellowork: "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html",
  kensaku: "https://www.kyufu.mhlw.go.jp/kensaku/",
  mhlw2024: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00042.html",
  mextShokugyo: "https://www.mext.go.jp/a_menu/shougai/senshuu/mext_00023.html",
  mextShugaku: "https://www.mext.go.jp/a_menu/koutou/hutankeigen/1420041.htm",
  caa: "https://www.caa.go.jp/notice/entry/038627/",
  googleSimplify: "https://developers.google.com/search/blog/2025/06/simplifying-search-results",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  program: "https://schema.org/EducationalOccupationalProgram",
  school: "https://schema.org/School",
  course: "https://schema.org/Course",
  uravationShikaku: "https://uravation.com/llmo/shikaku-school-shakaijin-llmo-taisaku/",
  uravationSenmon: "https://uravation.com/llmo/daigaku-senmongakko-gakusei-boshu-llmo/",
  evolllution: "https://evolllution.com/students-asked-ai-where-to-go-to-school.-it-didnt-say-you",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "School",
      "@id": "https://example.jp/#business",
      "name": "例ビジネス専門学校（例）",
      "description": "◯◯県知事認可の専修学校（専門課程）。経理・情報処理・医療事務の3学科（2年制、昼間）。経理学科は文部科学大臣認定の職業実践専門課程。高等教育の修学支援新制度の対象校。",
      "telephone": "+81-00-0000-0000",
      "url": "https://example.jp/",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "例町1-2-3",
        "addressCountry": "JP"
      },
      "openingHours": "Mo-Fr 09:00-18:00"
    },
    {
      "@type": "Service",
      "@id": "https://example.jp/#nurevo-service-1",
      "name": "経理学科（2年制・昼間）2027年4月入学",
      "category": "専門学校の学科",
      "provider": { "@id": "https://example.jp/#business" },
      "description": "2年間の学費総額0,000,000円（入学金・授業料・施設費・実習費・教材費を含む、2027年度入学生）。検定料と卒業後の資格試験の受験料は含みません。職業実践専門課程（認定日は自校の記録どおりに記載）。",
      "url": "https://example.jp/course/keiri/",
      "offers": { "@type": "Offer", "price": "0000000", "priceCurrency": "JPY" },
      "potentialAction": {
        "@type": "ReserveAction",
        "target": { "@type": "EntryPoint", "urlTemplate": "https://example.jp/opencampus/" },
        "result": { "@type": "Reservation", "name": "経理学科（2年制・昼間）2027年4月入学" }
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "School",
      "@id": "https://example.com/#business",
      "name": "Example Technical College",
      "description": "State-licensed vocational college. Electrical, HVAC and medical billing programmes, day and evening. Accredited by the [name of accrediting body]; eligible for [name of aid programme].",
      "telephone": "+1-000-000-0000",
      "url": "https://example.com/",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Example Street",
        "addressLocality": "Springfield",
        "addressRegion": "IL",
        "postalCode": "62701",
        "addressCountry": "US"
      },
      "openingHours": "Mo-Fr 08:00-20:00"
    },
    {
      "@type": "Service",
      "@id": "https://example.com/#nurevo-service-1",
      "name": "Electrical technician certificate (evening, 12 months), September 2027 start",
      "category": "Certificate programme",
      "provider": { "@id": "https://example.com/#business" },
      "description": "Total cost $00,000 for the 2027-28 intake: tuition, lab fees, books and tools. Licensing exam fees are not included. Placement rate: see the outcomes page for the definition and year.",
      "url": "https://example.com/programs/electrical/",
      "offers": { "@type": "Offer", "price": "00000", "priceCurrency": "USD" },
      "potentialAction": {
        "@type": "ReserveAction",
        "target": { "@type": "EntryPoint", "urlTemplate": "https://example.com/visit/" },
        "result": { "@type": "Reservation", "name": "Electrical technician certificate (evening, 12 months), September 2027 start" }
      }
    }
  ]
}`;

export default {
  slug: "certification-school-vocational-college-ai-search",
  targetQueries: [
    "資格スクール AI検索対策",
    "専門学校 LLMO 対策",
    "教育訓練給付金 対象講座 AI",
    "vocational school AI search optimization",
    "trade school ChatGPT visibility",
    "EducationalOccupationalProgram schema",
  ],
  related: ["driving-school-ai-search", "pricing-page-ai-search", "lesson-studio-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "資格スクール・専門学校のAI検索対策：給付金・学費・合格率 | Nurevo",
      description: "資格スクール・専門学校のAI検索対策は、教育訓練給付の指定講座・職業実践専門課程・修学支援新制度の対象かどうか、学費の総額、合格率と就職率の定義を本文に書くこと。構造化データとWordPressの手順も。",
      h1: "資格スクール・専門学校のAI検索対策：給付金の対象・学費の総額・合格率と就職率をAIに正しく読ませる手順",
      lead: "資格スクールと専門学校のAI検索対策の中心は、入学や受講を考える人がAIに聞く「この講座は教育訓練給付金の対象？」「卒業までに学費は全部でいくら？」「合格率や就職率は本当？」「働きながら通える？」に、学校のページの本文で答えることです。教育訓練給付の指定講座・職業実践専門課程・修学支援新制度の対象かどうかを講座や学科ごとに書き、年度つきの学費の総額と内訳、定義と分母のある合格率・就職率、受講の形と開講日を書いて、同じ事実を構造化データ・llms.txt・Googleビジネスプロフィール・進学サイトの掲載とそろえます。",
      intro: [
        "作成日：2026年12月10日（JST）。ハローワーク・厚生労働省・文部科学省・消費者庁のページは2026年12月8日〜10日に確認しました。schema.orgの型は同日に schema-dts 2.1.0 で確認しています。この記事は法的な助言ではありません。",
        "AIの回答は日や聞き方、使うサービスによって変わります。この記事の手順は、AIが学校や講座の事実を正しく読める状態をつくり、確かめるためのもので、AIの回答に必ず出ることや順位を保証するものではありません。自動車教習所は[教習所のAI検索対策](/guide/driving-school-ai-search)、習い事の教室は[レッスン教室のAI検索対策](/guide/lesson-studio-ai-search)で扱っています。",
      ],
      sections: [
        {
          heading: "受講・入学を考える人はAIに何を聞くか",
          paragraphs: [
            "資格スクールは働きながら資格を取りたい社会人、専門学校は高校生とその保護者、学び直しの社会人が主な読み手です。聞き方は違っても、最後は「公的な支援の対象か」「全部でいくらか」「実績は本当か」「自分の生活で通えるか」の4つに集まります。",
          ],
          table: {
            head: ["質問の型", "AIへの質問の例", "答えに必要な事実"],
            rows: [
              ["探す", "「◯◯市 簿記 スクール 夜間」「◯◯県 医療事務 専門学校」", "所在地、学べる資格や職種、受講の形（通学・オンライン・夜間）"],
              ["給付金・支援", "「◯◯スクールの宅建講座は教育訓練給付金の対象？」", "講座ごとの指定の有無と給付の種類、確かめる先"],
              ["学費", "「◯◯専門学校 2年間で総額いくら？」", "年度つきの総額、入学金・授業料・実習費・教材費の内訳、含まれないもの"],
              ["実績", "「◯◯スクールの合格率は？就職率は？」", "数字の定義、分母、対象の年度、集計した人"],
              ["通い方", "「働きながら通える？途中から始められる？」", "曜日と時間帯、オンラインの形（ライブか録画か）、開講日、期間"],
              ["比べる", "「◯◯と△△、どっちがいい？」", "上のすべてを、他校と比べられる単位（講座・学科ごと）で"],
            ],
          },
        },
        {
          heading: "上位の記事に足りない点",
          paragraphs: [
            `日本語6本・英語7本の上位記事を読みました。合格率に分母と期間をつけること、学費を総額で示すこと、講座ごとにページを分けることは、[uravation の社会人資格講座の記事](${SRC.uravationShikaku})や[大学・専門学校の記事](${SRC.uravationSenmon})などですでに書かれています。英語では、[The EvoLLLution の記事](${SRC.evolllution})が学科ページの書き方とAIからの流入の測り方まで扱っています。一方、ほとんどの記事に次の点がありませんでした。`,
          ],
          list: [
            "教育訓練給付・職業実践専門課程・修学支援新制度という3つの公的な区分を、どこで確かめ、どう書き分けるか（3つすべてに触れた記事はありませんでした）",
            "教育訓練給付金の給付率と上限、受講前の手続きを、公的な出典つきで書いたもの",
            "GoogleのCourse情報のリッチリザルトが2025年に終わったあと、構造化データをどう考えるか",
            "構造化データの具体例と、WordPressでの設定手順（13本のうち、どちらもある記事はありませんでした）",
            "AIの答えが正しいかを、どの質問で、どう記録して確かめるか",
          ],
        },
        {
          heading: "最初に、学校と講座の「公的な区分」を文字で書く",
          paragraphs: [
            "AIが「この講座は給付金の対象か」「この学校は支援の対象か」を答えるには、公的な区分をページの文字で読める必要があります。区分は学校全体ではなく、講座や学科ごとに決まるものが多いので、どの講座・学科が対象かを分けて書きます。",
          ],
          table: {
            head: ["区分", "決めるところと単位", "確かめられる場所", "サイトに書くこと"],
            rows: [
              ["教育訓練給付の指定講座", "厚生労働大臣。講座ごと", `[教育訓練講座検索システム](${SRC.kensaku})`, "講座名、給付の種類（一般・特定一般・専門実践）、指定の確認先"],
              ["職業実践専門課程", "文部科学大臣。専門学校の学科ごと", `[文部科学省の認定のページ](${SRC.mextShokugyo})`, "認定を受けた学科の名前"],
              ["高等教育の修学支援新制度", "国の確認。学校ごと", `[文部科学省の対象機関リスト](${SRC.mextShugaku})`, "対象校であること"],
            ],
          },
          after: [
            `職業実践専門課程は、企業などと密接に連携して教育課程をつくり、実践的な職業教育の質の確保に組織的に取り組む専門学校の学科を、文部科学大臣が認定するものです。2026年3月31日付の令和7年度の認定では95校・120学科が新たに認定され、制度が始まってからの累計は1,144校・3,289学科で、専門学校2,658校の43.0%、2年以上の学科7,201学科の45.7%にあたります（令和7年度学校基本調査との比較、文部科学省）。[文部科学省：職業実践専門課程の認定等（令和7年度）](${SRC.mextShokugyo})`,
            `修学支援新制度の対象機関は、文部科学省がリストを公表しています。ページから最新の公表として令和8年（2026年）10月30日のものにリンクされていました。[文部科学省：修学支援新制度の確認大学等の一覧](${SRC.mextShugaku})。年度で変わることがあるので、サイトには「◯年度の対象校」のように年度を添え、毎年確かめます。`,
            "区分はロゴやバナーの画像だけで示さず、学科・講座のページの本文に文字で書きます。対象でない講座がある場合は「この講座は教育訓練給付の対象ではありません」とはっきり書くと、AIが学校全体を対象と答えてしまうのを防げます。",
          ],
        },
        {
          heading: "教育訓練給付金の対象講座は、種類・給付率・手続きを分けて書く",
          paragraphs: [
            `教育訓練給付金には3つの種類があり、給付率と上限が違います。ハローワークの案内（2026年12月に確認）では次のとおりです。[ハローワーク：教育訓練給付制度](${SRC.hellowork})`,
          ],
          table: {
            head: ["種類", "受講を修了したとき", "追加の支給", "受講前の手続き"],
            rows: [
              ["一般教育訓練", "受講費用の20%（上限10万円）", "なし", "案内のページには受講前の手続きの記載なし（事前に支給要件の照会はできる）"],
              ["特定一般教育訓練", "40%（上限20万円）", "資格を取って就職などをすると50%（上限25万円）", "訓練前キャリアコンサルティングを受け、受講開始日の2週間前までにハローワークで受給資格確認"],
              ["専門実践教育訓練", "50%（年間上限40万円）", "資格を取って就職などをすると70%（年間上限56万円）、さらに賃金が5%以上上がると80%（年間上限64万円）", "特定一般と同じ（受講開始日の2週間前まで）"],
            ],
          },
          after: [
            `特定一般の50%と専門実践の80%は、2024年10月1日以降に受講を始めた人が対象です。[厚生労働省：令和6年10月から教育訓練給付金を拡充します](${SRC.mhlw2024})。専門実践は最大3年、上限は192万円です。給付を受けられるのは、原則として雇用保険に3年以上入っていた人（初めて受ける場合、専門実践は2年以上、ほかは1年以上）で、受講開始前の3年以内に給付を受けていないことなどが条件です。`,
            "学校のサイトでは、この表を写すより、講座ごとに「この講座は専門実践教育訓練の指定講座です」のように種類を書き、給付率の説明はハローワークのページにリンクするほうが、古くなりにくく安全です。特定一般と専門実践は受講開始の2週間前までに手続きが必要なので、開講日の近くに「申し込む前にハローワークで手続きが必要です」と書くと、AIも条件つきで答えやすくなります。",
            "「給付金で最大80%戻る」のように上限だけを書くと、AIはその数字を誰にでも当てはまるものとして答えることがあります。条件（資格の取得・就職・賃金の上昇）と、受け取れるかどうかは本人の雇用保険の加入期間で決まることを、同じ段落に書きます。",
          ],
        },
        {
          heading: "学費は「年度・総額・内訳・含まれないもの」で書く",
          paragraphs: [
            "学費が募集要項のPDFや資料請求のあとにしか書かれていないと、AIは進学サイトの古い金額や推測で答えることがあります。本文に表で書き、どの年度の入学生・受講生の金額かを必ず添えます。消費者に向けた価格は税込みで書き、消費税がかからない費用があればその旨を書きます。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["年度", "どの年度の入学・受講の金額か", "「2027年4月入学生の学費」"],
              ["総額", "卒業・修了までの総額（年ごとの合計も）", "「2年間の総額0,000,000円」"],
              ["内訳", "入学金・授業料・施設費・実習費・教材費・模試代", "「教材費・模擬試験代を含みます」"],
              ["含まれないもの", "検定や本試験の受験料、実習先への交通費、再受講", "「本試験の受験料は含みません」"],
              ["支払い方", "一括・分割・学費の延納、教育ローンの案内", "「分割は最大◯回、手数料◯円」"],
              ["割引・支援", "早期申込・再受講割引、給付金の対象かどうか", "「給付金の対象講座は◯◯コースのみ」"],
              ["解約・返金", "入学辞退・途中解約のときの返金の計算", "「◯月◯日までの辞退で入学金以外を返金」"],
            ],
          },
          after: [
            "金額の「◯」の部分は、必ず自校の正しい金額に置き換えてください。この記事では相場の金額を書いていません。資格・学科・地域で大きく違い、確かめられる公的な統計を見つけられなかったためです。",
          ],
        },
        {
          heading: "合格率・就職率は、定義と分母と年度をつけて書く",
          paragraphs: [
            "「合格率90%」「就職率100%」は、AIに引用されやすい一方で、定義がないと比べられず、誤解のもとにもなります。次の5つを数字のすぐ横に書きます。",
          ],
          list: [
            "何の数字か：資格の本試験の合格率か、校内の模試か、学科の就職率か。",
            "分母：受講した全員か、本試験を受けた人だけか、修了した人か、就職を希望した人だけか。",
            "分子と人数：「受験者◯人のうち合格◯人」のように人数も書く。",
            "期間：何年度の何月の試験か、何年3月の卒業生か。",
            "集計した人：自校の集計か、外部の調査か。",
          ],
          after: [
            "資格試験そのものの全体の合格率（試験を行う団体が出す数字）と、自校の受講生の合格率は別のものです。並べて書くときは、どちらの数字かを見出しや表の列ではっきり分けます。",
            `講座の広告の表示には景品表示法がかかります。たとえば消費者庁は2024年7月19日、通信講座を提供する事業者に対し、景品表示法の有利誤認にあたるとして措置命令を出しています（表示の具体的な内容は、消費者庁のページにある措置命令書で確かめてください）。[消費者庁：株式会社キャリカレに対する措置命令（2024年7月19日）](${SRC.caa})。期間限定の割引や「業界No.1」のような表示も、根拠を説明できるものだけにし、AIに引用されたときにそのまま正しいと言える書き方にします。`,
          ],
        },
        {
          heading: "通い方・期間・開講日を、講座ごとに書く",
          paragraphs: [
            "社会人の質問は「働きながら続けられるか」に集まります。曜日と時間帯、1回の長さ、期間（何か月・何回）、オンラインの形（ライブ授業か、録画を見る形か、質問の方法）、欠席したときの振替、途中から始められるか、次の開講日と申込の締切を、講座ごとに書きます。",
            "専門学校では、学科ごとの修業年限、昼間か夜間か、入試の種類と日程、オープンキャンパスの日程を書きます。募集を止めた学科や、名前を変えた学科がある場合は、古いページを残さず、いつ変わったかを書いて新しいページへつなぎます。古い学科名のページが残っていると、AIがもう募集していない学科を案内することがあります。",
          ],
        },
        {
          heading: "構造化データ：Course情報のリッチリザルトは終わった",
          paragraphs: [
            `Googleは2025年6月12日、検索結果を簡素にするため、Course情報（Course Info）などいくつかの構造化データの表示をやめると発表しました。同じ発表で、推定給与（Estimated Salary）と学習動画（Learning Video）も対象になっています。[Google 検索セントラル ブログ（2025年6月12日）](${SRC.googleSimplify})。つまり、Course のマークアップを入れても、Google検索で講座の特別な表示は出ません。Googleは、AI機能に出るために特別な構造化データは必要ないとも説明しています。[Google：AI機能とウェブサイト](${SRC.googleAi})`,
            `それでも、構造化データは本文の事実の写しとして、名前・所在地・連絡先・講座と学費を機械に読める形で伝える役に立ちます。schema.orgには、学校を表す [School](${SRC.school})、講座を表す [Course](${SRC.course})、資格や職業につながる課程を表す [EducationalOccupationalProgram](${SRC.program}) があり、最後の型には修了までの期間（timeToComplete）、受講の形（educationalProgramMode）、入学の条件（programPrerequisites）、出願締切（applicationDeadline）、学費の支援の対象（financialAidEligible）、取れる資格（occupationalCredentialAwarded）などの項目があります（schema-dts 2.1.0で確認）。`,
            "Nurevo AEOは、学校を事業者として（設定の「業種（schema.org型）」に School と入れればその型で）、学科・講座をサービス（Service と Offer）として出力します。次のような形です（金額は例です）。",
          ],
          code: SCHEMA_JA,
          after: [
            "Nurevo AEOは Course や EducationalOccupationalProgram は出力しません。テーマや別のプラグインでこれらの型を出す場合は、同じ学科を別の名前や金額で二重に書かないようにし、本文と同じ内容にします。どの型を使っても、構造化データだけで給付金の対象やAIの回答が決まるわけではありません。",
          ],
        },
        {
          heading: "WordPressの学校・スクールのサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・Slim SEOはそのまま使えます。0.9.1からはSEO SIMPLE PACKやVK All in One Expansion Unitとも、構造化データを重複させずに併用できます。`,
            "初回の設定ウィザードで「その他」を選び、設定画面の「業種（schema.org型）」に、専門学校なら School と入れます。株式会社が運営する資格スクールで型を決めない場合は空けておくと、住所・電話番号・営業時間のどれかが入っていれば LocalBusiness として出力されます。",
            "学校名・住所・電話番号・受付時間を入れ、説明に設置の区分（例：◯◯県知事認可の専修学校）と、職業実践専門課程・修学支援新制度の対象であれば、そのことを文字で書きます。",
            "「サービス」に、学科・講座を1つずつ登録します（最大20件）。名前には「経理学科（2年制・昼間）2027年4月入学」のように形と年度を入れ、税込み（または非課税）の総額と通貨（JPY）、カテゴリ、学科・講座ページのURL、申込・説明会のURL、説明（内訳・含まれないもの・給付の種類）を入れます。サービスは Service・Offer・予約の操作（ReserveAction）として出力され、llms.txtにも1行ずつ載ります。",
            "給付金の手続き、学費の支払い方と返金、合格率・就職率の定義、オンラインの形、振替、開講日をよくある質問に入れ、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を学費のページか講座の一覧のページに置きます。FAQPageは、質問が表示されているページにだけ出力されます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search)をご覧ください。",
            "募集要項や学費表は、PDFだけでなく固定ページの本文に表で書きます。終わった年度の募集ページや、募集を止めた講座のページは、ブロックエディタのNurevo AEOパネルでllms.txtに載せない設定にできます。",
            "/llms.txt を開き、学科・講座、学費、給付金、入試・開講日、アクセス、よくある質問のページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          after: [
            "SEOプラグインと一緒に使う場合、Nurevo AEOは2つ目の構造化データを出さず、SEOプラグインのグラフに足りない住所・電話番号・営業時間・サービス・FAQだけを足します。WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "教育訓練給付の指定講座について、講座ごとに種類（一般・特定一般・専門実践）が文字で書かれ、対象でない講座もそうと書かれている。",
            "給付率の説明は、ハローワークのページへのリンクつきで、条件（資格・就職・賃金・雇用保険の加入期間）を省いていない。",
            "職業実践専門課程の学科名と、修学支援新制度の対象であることが年度つきで書かれている。",
            "学費が年度つきの総額と内訳で本文の表にあり、含まれないもの・支払い方・返金が書かれている。",
            "合格率・就職率に、何の数字か・分母・人数・期間・集計した人が添えられている。",
            "試験全体の合格率と自校の合格率が、混ざらないように分けて書かれている。",
            "講座ごとに曜日・時間帯・期間・オンラインの形・振替・開講日・締切が書かれている。",
            "募集を止めた学科・講座、名前を変えた学科のページが整理され、変わった日が書かれている。",
            "構造化データの学科・講座名と金額が本文と同じで、二重に出力されていない。",
            "Googleビジネスプロフィール・進学サイト・講座比較サイトの学費や受付時間が、公式サイトと同じ。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、受講や入学を考える人が聞きそうな質問をAIに投げます。「◯◯市 簿記 スクール 夜間」「◯◯県 医療事務 専門学校」で名前が出るかに加えて、学校の名前を入れて「この講座は教育訓練給付金の対象？」「2年間で学費は全部でいくら？」「合格率はどう数えている？」「働きながら通える？」と聞き、答えがサイトの事実と合っているかを見ます。対象でない講座を対象と答えていないか、古い年度の学費や募集を止めた学科が出ていないかも確かめます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "資格スクールや専門学校のAI検索対策は、何から始めればいいですか？", a: "まず、講座・学科ごとに、教育訓練給付の指定講座か、職業実践専門課程か、修学支援新制度の対象校かを本文に文字で書きます。次に、年度つきの学費の総額と内訳、定義と分母のある合格率・就職率、通い方と開講日を書き、同じ事実を構造化データ・llms.txt・Googleビジネスプロフィール・進学サイトとそろえます。" },
        { q: "教育訓練給付金の給付率を、サイトにくわしく書いたほうがいいですか？", a: "講座ごとに給付の種類（一般・特定一般・専門実践）を書くことが大切です。給付率や上限は制度の改正で変わるので、要点だけを書いてハローワークのページにリンクするほうが古くなりにくくなります。上限の数字だけを書くと、誰にでも当てはまるようにAIが答えることがあるので、条件を同じ段落に書いてください。" },
        { q: "講座が給付金の対象かどうかは、どこで確かめられますか？", a: "厚生労働省の教育訓練講座検索システムで、指定講座を検索できます。受講を考える人も同じ場所で確かめられるので、サイトの講座名と検索システムの講座名をそろえておくと、AIや受講生が照らし合わせやすくなります。" },
        { q: "合格率が高くない年は、書かないほうがいいですか？", a: "書く・書かないは学校の判断ですが、都合のよい年だけを選んだり、分母を変えたりすると、比べる人やAIに誤解を与えます。書くなら毎年同じ定義で、人数・期間・集計した人を添えてください。広告の表示には景品表示法がかかります。" },
        { q: "Course の構造化データを入れれば、Google検索に講座が出ますか？", a: "Googleは2025年6月にCourse情報のリッチリザルトの表示をやめると発表しており、Course のマークアップで特別な表示は出ません。構造化データは本文の事実の写しとして使い、本文に学科・講座・学費・条件を文字で書くことが先です。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・連絡先・受付時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、公的な区分・学費・実績の定義・通い方の事実をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの学校のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで学科・講座とよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ならびに本文で紹介した各社の名称は、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Vocational Schools: Funding, Fees, Outcomes | Nurevo",
      description: "AEO for certification schools and vocational colleges: state which courses get public funding, the total cost by intake year, and how pass and job rates are defined.",
      h1: "AI search for certification schools and vocational colleges: getting AI to read your funding eligibility, total fees and outcome figures correctly",
      lead: "AI search optimization (AEO) for a certification school or vocational college comes down to answering, as text on your own course pages, what prospective students ask an AI before they enrol: Does this course qualify for public funding? What will it cost in total? Are the pass and job-placement rates real? Can I study while I work? State, course by course, which public designations apply; give the total cost and breakdown for a named intake year; define every pass and placement rate with its denominator and year; and list study modes and start dates. Then publish the same facts in your structured data, llms.txt, Google Business Profile and any course directories.",
      intro: [
        "Written December 10, 2026 (JST). The official examples are from Japan, where we checked Hello Work, the Ministry of Health, Labour and Welfare (MHLW), the Ministry of Education (MEXT) and the Consumer Affairs Agency between December 8 and 10, 2026. Funding, accreditation and advertising rules differ by country and state, so use the ones that apply to you. Schema.org types were checked in schema-dts 2.1.0 on December 10, 2026. This article is not legal advice.",
        "AI answers change from day to day, with how a question is phrased and with the service used. The steps here make your facts readable to AI and help you check the answers. They do not guarantee that an AI will mention you or rank you anywhere. Driving schools are covered in [AI search for driving schools](/guide/driving-school-ai-search), and hobby and lesson studios in [AI search for lesson studios](/guide/lesson-studio-ai-search).",
      ],
      sections: [
        {
          heading: "What prospective students ask AI",
          paragraphs: [
            "Certification schools mostly serve working adults who want a qualification; vocational colleges serve school leavers, their parents and adults retraining. Their questions sound different but end up in the same four places: is it publicly funded, what does it cost in total, are the results real, and can I fit it into my life?",
          ],
          table: {
            head: ["Question type", "Example question to AI", "Facts the answer needs"],
            rows: [
              ["Finding", "\"Evening bookkeeping course in Springfield\", \"Medical billing college near me\"", "Location, the qualifications or jobs it leads to, study modes (on site, online, evening)"],
              ["Funding", "\"Is Example School's real-estate course eligible for government funding?\"", "Whether each course is designated, under which scheme, and where to check"],
              ["Cost", "\"How much does Example College cost in total for two years?\"", "Total for a named intake year; tuition, fees, lab and materials; what is excluded"],
              ["Results", "\"What is Example School's pass rate? Job placement rate?\"", "Definition, denominator, year and who compiled the figure"],
              ["Fit", "\"Can I study while working? Can I start mid-year?\"", "Days and times, online format (live or recorded), start dates, length"],
              ["Comparing", "\"Example School or Other School?\"", "All of the above, per course or programme, so they can be compared"],
            ],
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We read six top-ranking Japanese articles and seven English ones. Some of them already cover putting a denominator and period on pass rates, giving fees as a total and giving each course its own page. In English, [The EvoLLLution's article](${SRC.evolllution}) covers programme pages and measuring AI referrals. Most of them, though, lack the following:`,
          ],
          list: [
            "How to check and state public designations at course level (in Japan: funded training courses, MEXT-certified vocational courses and the tuition-support scheme; no article covered all three)",
            "Funding rates, caps and pre-enrolment steps with an official source",
            "What to do with structured data now that Google's Course info rich result has ended",
            "A structured-data example and WordPress setup steps (none of the 13 articles had both)",
            "Which questions to ask AI to check its answers, and how to record them",
          ],
        },
        {
          heading: "Start by writing your public designations as text",
          paragraphs: [
            "For AI to answer \"is this course funded?\" or \"is this college eligible for student support?\", the designation must be readable as text on the page. Many designations apply to a single course or programme rather than the whole school, so say which ones are covered. Here is how it works in Japan:",
          ],
          table: {
            head: ["Designation (Japan)", "Who decides, and for what", "Where to check", "What to write"],
            rows: [
              ["Course designated for the education and training benefit", "The Minister of Health, Labour and Welfare; per course", `[MHLW course search system (Japanese)](${SRC.kensaku})`, "Course name, benefit type (general, specified general, or professional practical training), where to check"],
              ["Professional and practical vocational course (職業実践専門課程)", "The Minister of Education; per vocational-college department", `[MEXT certification page (Japanese)](${SRC.mextShokugyo})`, "Names of the certified departments"],
              ["Higher-education tuition support scheme (修学支援新制度)", "National confirmation; per institution", `[MEXT list of eligible institutions (Japanese)](${SRC.mextShugaku})`, "That the school is eligible"],
            ],
          },
          after: [
            `The professional and practical vocational course is a certification from the Minister of Education for vocational-college departments that build their curriculum in close cooperation with employers to keep vocational education practical. In the 2025 academic-year round (certified March 31, 2026), 95 schools and 120 departments were newly certified. The cumulative total since the scheme began is 1,144 schools and 3,289 departments: 43.0% of Japan's 2,658 vocational colleges and 45.7% of their 7,201 departments of two years or longer, according to MEXT. [MEXT (Japanese)](${SRC.mextShokugyo})`,
            `MEXT publishes the list of institutions eligible for the tuition-support scheme; the latest release linked from its index page was dated October 30, 2026. [MEXT (Japanese)](${SRC.mextShugaku}). Eligibility can change from year to year, so write the year (\"eligible for the 2027 academic year\") and check it every year.`,
            "Outside Japan the schemes are different (accreditation, licensing, eligibility for public loans or grants), but the rule is the same: write the scheme's name, which programmes it covers and where a reader can verify it, as text rather than only as a badge image. If some courses are not covered, say so plainly, or AI may answer that the whole school is.",
          ],
        },
        {
          heading: "Funded courses: give the type, the rate and the steps separately",
          paragraphs: [
            `Japan's education and training benefit comes in three types with different rates and caps. As stated by Hello Work in December 2026: [Hello Work (Japanese)](${SRC.hellowork})`,
          ],
          table: {
            head: ["Type", "On completing the course", "Additional payment", "Before the course starts"],
            rows: [
              ["General training", "20% of fees (up to 100,000 yen)", "None", "The page mentions no pre-course procedure (an eligibility check is optional)"],
              ["Specified general training", "40% (up to 200,000 yen)", "50% (up to 250,000 yen) after gaining the qualification and finding work", "Pre-training career consulting, then an eligibility check at Hello Work at least two weeks before the start"],
              ["Professional practical training", "50% (up to 400,000 yen a year)", "70% (up to 560,000 yen a year) after gaining the qualification and finding work; 80% (up to 640,000 yen a year) if wages also rise by 5% or more", "Same as specified general (two weeks before the start)"],
            ],
          },
          after: [
            `The 50% tier for specified general training and the 80% tier for professional practical training apply to courses started on or after October 1, 2024. [MHLW (Japanese)](${SRC.mhlw2024}). Professional practical training is paid for up to three years, with a cap of 1.92 million yen. In principle, learners must have been in employment insurance for at least three years (first-time claimants: two years for professional practical training, one year for the others) and must not have received the benefit in the three years before the course starts.`,
            "On a school's site, rather than copying this table, write the benefit type per course (\"This course is designated for professional practical training\") and link to the official page for rates. That stays accurate when the rules change. Because two of the types need a procedure two weeks before the course begins, put \"you must complete a procedure at Hello Work before applying\" next to the start date, so AI is more likely to give the condition too.",
            "If you only write the maximum (\"get up to 80% back\"), AI may present it as something everyone receives. Put the conditions (qualification, employment, wage rise) and the fact that eligibility depends on the learner's own insurance record in the same paragraph. The same applies to any funding scheme in your country.",
          ],
        },
        {
          heading: "Fees: year, total, breakdown and exclusions",
          paragraphs: [
            "If fees only appear in a prospectus PDF or after a brochure request, AI may answer from an old directory listing or a guess. Put them in the page body as a table and always say which intake year they apply to. Show consumer prices including tax where tax applies, or say that the fee is tax-exempt.",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Year", "Which intake the fees apply to", "\"Fees for the September 2027 intake\""],
              ["Total", "Total to completion, with the yearly totals", "\"Two-year total: $00,000\""],
              ["Breakdown", "Enrolment fee, tuition, facilities, labs, materials, mock exams", "\"Includes books, tools and mock exams\""],
              ["Not included", "Exam and licensing fees, travel to placements, retakes", "\"Licensing exam fees are not included\""],
              ["Payment", "Lump sum, instalments, deferral, loans", "\"Up to 0 instalments, fee $0\""],
              ["Discounts and funding", "Early-booking or retake discounts; which courses are funded", "\"Only the evening course is eligible for funding\""],
              ["Withdrawal and refunds", "How refunds are calculated if a student withdraws", "\"Withdraw by [date] for a refund of everything except the enrolment fee\""],
            ],
          },
          after: [
            "Replace every \"0\" with your own figures. We have not given market prices: they vary widely by qualification, programme and region, and we found no public statistics to check them against.",
          ],
        },
        {
          heading: "Define pass and placement rates before you publish them",
          paragraphs: [
            "\"90% pass rate\" and \"100% job placement\" are easy for AI to quote but meaningless without a definition, and easy to misread. Put these five things right next to the figure:",
          ],
          list: [
            "What it measures: the official exam, an in-house mock exam or employment after graduation.",
            "The denominator: everyone who enrolled, only those who sat the exam, those who completed, or only graduates who sought work.",
            "The numbers: \"0 passed out of 0 who sat the exam\".",
            "The period: which exam sitting, or which graduating class.",
            "Who compiled it: the school itself or an outside survey.",
          ],
          after: [
            "The pass rate for an exam as a whole (published by the body that runs it) is not your students' pass rate. If you show both, label them clearly in the heading or the table column.",
            `Course advertising falls under consumer-protection law. In Japan, for example, the Consumer Affairs Agency issued a cease-and-desist order on July 19, 2024 to a correspondence-course provider for representations it found misleading about the terms of the deal (see the order on the agency's page for the representation itself). [Consumer Affairs Agency (Japanese)](${SRC.caa}). Use limited-time discounts and \"No. 1\" claims only when you can show the basis, and write them so they would still be accurate if an AI quoted them word for word.`,
          ],
        },
        {
          heading: "Study mode, length and start dates, course by course",
          paragraphs: [
            "Working adults want to know whether they can keep it up. For each course, write the days and times, the length of each session, the overall length, the online format (live classes, recorded lectures, how to ask questions), make-up arrangements for missed classes, whether learners can join mid-course, and the next start date and application deadline.",
            "For colleges, write each programme's length, whether it runs in the day or evening, admission routes and dates, and open-day dates. When a programme closes or is renamed, don't leave the old page as it was: say when it changed and link to the new one. Old pages are how AI ends up recommending a programme that no longer takes students.",
          ],
        },
        {
          heading: "Structured data: Google's Course info rich result has ended",
          paragraphs: [
            `On June 12, 2025, Google announced it would stop showing several structured-data features to simplify its results, including Course Info, Estimated Salary and Learning Video. [Google Search Central blog, June 12, 2025](${SRC.googleSimplify}). Course markup no longer earns a special display in Google Search. Google also says no special structured data is needed to appear in its AI features. [Google: AI features and your website](${SRC.googleAi})`,
            `Structured data is still useful as a copy of the facts on the page: name, address, contact details, programmes and fees in a machine-readable form. Schema.org has [School](${SRC.school}), [Course](${SRC.course}) and [EducationalOccupationalProgram](${SRC.program}). The last of these has properties for time to complete (timeToComplete), study mode (educationalProgramMode), entry requirements (programPrerequisites), application deadline (applicationDeadline), funding eligibility (financialAidEligible) and the credential awarded (occupationalCredentialAwarded), among others (checked in schema-dts 2.1.0).`,
            "Nurevo AEO publishes the school as the business (as a School if you enter that type) and each programme or course as a Service with an Offer. It looks like this (prices are placeholders):",
          ],
          code: SCHEMA_EN,
          after: [
            "Nurevo AEO does not publish Course or EducationalOccupationalProgram. If your theme or another plugin publishes them, make sure the same programme doesn't appear twice under different names or prices, and keep everything identical to the page text. No structured-data type decides funding eligibility or what an AI will say.",
          ],
        },
        {
          heading: "Setting it up on a WordPress school site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO and Slim SEO keep working. Since 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.`,
            "In the setup wizard, choose \"Other\". For a college, enter School in the \"Business type (schema.org type)\" field on the settings screen. For a training company where you'd rather not set a type, leave it empty: the business is published as a LocalBusiness as long as an address, phone number or opening hours is filled in.",
            "Enter the school name, address, phone and office hours, and put your licensing or accreditation status and any designations in the description as text.",
            "Add each programme or course under Services, one each (up to 20). Include the format and intake in the name (\"Electrical technician certificate (evening, 12 months), September 2027 start\"), and enter the total fee and currency, a category, the course page URL, the application or open-day URL and a description covering the breakdown, exclusions and funding type. Each is published as a Service with an Offer and a ReserveAction, and gets a line in llms.txt.",
            "Put funding procedures, payment and refunds, how pass and placement rates are defined, the online format, make-up classes and start dates into the FAQ, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees or course-list page. FAQPage is published only on a page that shows the questions. See [FAQ pages for AI search](/guide/faq-page-ai-search).",
            "Put prospectus details and fee tables in the page body, not only in a PDF. Pages for past intakes or closed courses can be left out of llms.txt from the Nurevo AEO panel in the block editor.",
            "Open /llms.txt and check that your programme, fees, funding, admissions and start dates, directions and FAQ pages are listed. Run the diagnosis on the AEO score screen and fix what is missing.",
          ],
          after: [
            "Alongside an SEO plugin, Nurevo AEO does not print a second graph; it adds only the missing address, phone, hours, services and FAQ to the SEO plugin's graph. On a site that isn't WordPress, the checks are the same: put your URL into the [free check](/check), no sign-up needed, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Each funded course states its scheme and type as text, and courses that are not funded say so.",
            "Funding rates link to the official page and keep the conditions (qualification, employment, wage rise, insurance record).",
            "Certified programmes and the school's eligibility for student support are named, with the year.",
            "Fees are in a table in the page body with the intake year, total, breakdown, exclusions, payment options and refunds.",
            "Every pass and placement rate states what it measures, the denominator, the numbers, the period and who compiled it.",
            "Exam-wide pass rates and your own students' pass rates are kept clearly apart.",
            "Each course lists days, times, length, online format, make-up classes, start dates and deadlines.",
            "Closed or renamed programmes are tidied up, with the date of the change.",
            "Programme names and fees in structured data match the page, with nothing published twice.",
            "Google Business Profile and course directories show the same fees and hours as your site.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and gets it right",
          paragraphs: [
            "Once the pages are in order, ask AI what a prospective student would ask. Check whether your name comes up for questions like \"evening bookkeeping course in Springfield\" or \"medical billing college near me\". Then ask with your school's name: \"Is this course eligible for funding?\", \"What is the total cost for two years?\", \"How is the pass rate calculated?\", \"Can I study while working?\" and compare the answers with your site. Look out for unfunded courses described as funded, old fees and closed programmes.",
            "AI answers change each time, so ask the same questions at intervals and keep a record. Nurevo AEO's Free and Standard plans ask Perplexity three questions built from your business type and area (without your business name) once a month and record whether your name or site appears. The Pro plan (from USD 99 a month) adds the beta AI visibility measurement, with competitor comparison and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a certification school or vocational college start with AI search?", a: "Start by writing, for each course or programme, which public designations apply, as text. Then add the total fees and breakdown for a named intake year, pass and placement rates with their definitions, and study modes and start dates, and keep the same facts in your structured data, llms.txt, Google Business Profile and directory listings." },
        { q: "Should we copy the funding rates onto our site in full?", a: "The important part is stating the scheme and type per course. Rates and caps change with the rules, so give the key points and link to the official page. If you only write the maximum, AI may present it as applying to everyone, so keep the conditions in the same paragraph." },
        { q: "Where can learners check whether a course is funded?", a: "In Japan, the MHLW's course search system lists designated courses. Elsewhere, use your funding body's official register. Use the same course name on your site as in the register, so AI and learners can match them." },
        { q: "Should we leave out the pass rate in a bad year?", a: "That's your decision, but choosing only good years or changing the denominator misleads people comparing schools, and AI too. If you publish it, use the same definition every year, with the numbers, period and who compiled it. Course advertising is subject to consumer-protection law." },
        { q: "Will Course markup get our courses shown in Google Search?", a: "Google announced in June 2025 that it would stop showing the Course info rich result, so Course markup no longer earns a special display. Treat structured data as a copy of your page and write programmes, fees and conditions in the page text first." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your business type, contact details, hours, services and FAQ, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the Free plan. Paid plans add always-current rules (Standard, USD 20 a month) and the beta AI visibility measurement (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your designations, fees, outcome definitions and study options in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your school's website",
        body: "The free check needs no sign-up: enter a URL to see the state of your structured data, llms.txt and AI crawler access. On WordPress, the free Nurevo AEO plugin publishes your programmes and FAQ.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and the names of the organisations cited in this guide are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
