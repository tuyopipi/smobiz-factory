// Content page (industry): AI search (AEO) for English conversation schools and
// language schools (英会話教室・語学スクール, including kids' English and schools
// that also teach online). Angle: the facts a learner or parent asks an AI
// before signing up - the total cost (入会金・月謝/チケット・教材費・有効期限),
// lesson format and instructors, make-up rules, and above all the contract
// rules that apply to 外国語会話教室 as a 特定継続的役務提供 (cooling-off and the
// caps on mid-term cancellation charges) - written on the school's own site.
// Separate from lesson-studio-ai-search (music/cooking/hobby classes, which
// only mentions the 特定継続的役務 list in passing), driving-school-ai-search,
// and the unmerged #78 (学習塾) and #238 (資格スクール・専門学校).
//
// Written 2026-12-11 8時 (JST).
//
// Nurevo facts (plugin source, as in lesson-studio-ai-search): the wizard has
// no education card; "Other" leaves the type empty and publishes LocalBusiness
// when address, phone or hours are set (nurevo-webmcp.php
// webmcp_canary_business_schema_type); services up to 20 (Service + Offer +
// duration, also in llms.txt); filter webmcp_canary_llms_txt_lines; FAQ block /
// [nurevo_faq]; free monthly check: three questions to Perplexity built from
// business type and area, never the name; Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-11 unless noted):
// - 京都府消費生活安全センター (updated 2025-04-30): 特定継続的役務提供, 外国語会話教室
//   = over 2 months and over 50,000 yen; cooling-off within 8 days of receiving
//   the contract document; mid-term cancellation: before start 15,000 yen;
//   after start the price of lessons already given plus the lower of 50,000 yen
//   or 20% of the unused balance; related goods (books, teaching materials, CDs
//   etc.) covered; business duties include 書面交付, no improper solicitation.
// - 大阪府 FAQ (updated 2026-11-13): the amount includes 入会金・受講料・教材費;
//   same caps (「2割」).
// - 広島県 (posted 2024-08-01): related goods settled separately; amount
//   includes related goods.
// - 札幌市 PDF (no date): sample case of a prepaid one-year course and a school
//   that went bankrupt; cooling-off notice may be posted within 8 days.
//   None of these pages mention online lessons -> the article does not say
//   whether online-only courses are covered; it tells the reader to check.
// - Google Search Central blog 2025-06-12 "Simplifying the search results":
//   Course Info is among the structured data features phased out.
// - Google "AI features and your website" (read 2026-12-08 for
//   lifetime-support-guarantor-service-ai-search): no special markup for AI
//   features; structured data should match visible text.
// - schema.org via schema-dts 2.1.0 (checked 2026-12-11): no LanguageSchool
//   type; Course (CreativeWork, has inLanguage) and CourseInstance (courseMode).
// Top articles (see PR): uravation 英会話教室 (2026-08-12, upd 09-05), uravation
// スクール・教室 (2026-07-21, upd 09-05), 0120.co.jp aio-150 (2026-07-22, upd
// 10-22), coeteco ドローンスクール (2026-09-30), assist-all (2026-01-30, upd 06-08) /
// Bili AI (2026-03-11), Enrollment Catalyst (2025-08-20), texta.ai language
// schools (undated), shahababbasi language schools (undated); FirstSales URLs
// served only a hub page.
// Not stated (not verified): market size, AI usage statistics, whether online
// lessons fall under 特定継続的役務提供, 景品表示法 rulings on score claims,
// 教育訓練給付 eligibility of specific courses, fee ranges.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  kyoto: "https://www.pref.kyoto.jp/shohise/15400050.html",
  osaka: "https://www.pref.osaka.lg.jp/faq/o070120/faq_002099.html",
  hiroshima: "https://www.pref.hiroshima.lg.jp/soshiki/41/chuutokaiyaku.html",
  sapporo: "https://www.city.sapporo.jp/shohi/01-shohi/06-keihatsu/details/documents/03-01-gogaku.pdf",
  googleSimplify: "https://developers.google.com/search/blog/2025/06/simplifying-search-results",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  localBusiness: "https://schema.org/LocalBusiness",
  service: "https://schema.org/Service",
  course: "https://schema.org/Course",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.jp/#school",
      "name": "例えいご教室（例）",
      "description": "◯◯駅から徒歩3分の英会話教室です。対象は年少（3歳）から大人まで。1クラス最大6人のグループレッスン（50分）と、マンツーマン（40分）があり、同じ講師のオンラインレッスンも選べます。講師は英語を母語とする講師3人と日本人講師2人（2026年12月時点）。入会金・月謝・教材費は料金表に税込で載せ、中途解約と返金の計算方法も同じページに書いています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3 ◯◯ビル2階"
      }
    },
    {
      "@type": "Service",
      "name": "大人のグループ英会話（週1回・50分・最大6人）",
      "serviceType": "英会話レッスン",
      "provider": { "@id": "https://example.jp/#school" },
      "offers": {
        "@type": "Offer",
        "price": "11000",
        "priceCurrency": "JPY",
        "description": "月謝（税込、月4回）。入会金と年1回の教材費は別で、料金表に記載。振替は前日18時までの連絡で月2回まで。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#school",
      "name": "Example English School",
      "description": "An English conversation school three minutes' walk from Example Station. Ages 3 to adult. Group lessons of up to 6 students (50 minutes) and one-to-one lessons (40 minutes), also available online with the same teachers. Teachers: 3 native English speakers and 2 Japanese teachers (as of December 2026). Enrollment fee, monthly fee and materials are listed with tax on our fees page, together with how cancellations and refunds are calculated.",
      "url": "https://example.com/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example Prefecture",
        "addressLocality": "Example City",
        "streetAddress": "2F Example Building, 1-2-3 Example"
      }
    },
    {
      "@type": "Service",
      "name": "Adult group English (weekly, 50 minutes, up to 6 students)",
      "serviceType": "English conversation lessons",
      "provider": { "@id": "https://example.com/#school" },
      "offers": {
        "@type": "Offer",
        "price": "11000",
        "priceCurrency": "JPY",
        "description": "Monthly fee including tax, 4 lessons a month. Enrollment fee and the yearly materials fee are separate and on the fees page. Make-up lessons: up to 2 a month if you tell us by 6 pm the day before."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 料金・講師・振替・契約と解約のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 入会の前に';
    $lines[] = '';
    $lines[] = '- [料金表：入会金・月謝・教材費・有効期限（税込・確認日つき）](https://example.jp/fees/)';
    $lines[] = '- [コースの一覧：対象年齢・人数・時間・オンラインの有無](https://example.jp/courses/)';
    $lines[] = '- [講師の紹介（在籍人数と時点つき）](https://example.jp/teachers/)';
    $lines[] = '- [振替・休会のルール](https://example.jp/make-up/)';
    $lines[] = '- [契約・クーリング・オフ・中途解約と返金の計算](https://example.jp/contract/)';
    $lines[] = '- [無料体験レッスンの申し込み](https://example.jp/trial/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the fees, courses, teachers, make-up and contract pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Before you enroll';
    $lines[] = '';
    $lines[] = '- [Fees: enrollment, monthly fee, materials and validity (tax included, date checked)](https://example.com/fees/)';
    $lines[] = '- [Courses: ages, class size, length, online or in person](https://example.com/courses/)';
    $lines[] = '- [Our teachers (headcount and date)](https://example.com/teachers/)';
    $lines[] = '- [Make-up lessons and pausing your membership](https://example.com/make-up/)';
    $lines[] = '- [Contract, cooling-off, cancellation and how refunds are calculated](https://example.com/contract/)';
    $lines[] = '- [Book a free trial lesson](https://example.com/trial/)';
    return $lines;
});`;

export default {
  slug: "language-school-ai-search",
  targetQueries: [
    "英会話教室 AI検索対策",
    "語学スクール LLMO 集客",
    "英会話教室 ChatGPT おすすめ 表示",
    "language school AI search optimization",
    "English school ChatGPT visibility",
    "language school AEO",
  ],
  related: ["lesson-studio-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "booking-page-ai-search", "multilingual-site-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "英会話教室・語学スクールのAI検索対策：料金と解約 | Nurevo",
      description: "英会話教室・語学スクールのAI検索対策。入会金から教材費までの総額、レッスンの形と講師、振替、特定継続的役務提供のクーリング・オフと中途解約の上限の書き方と、構造化データ・WordPressの手順。",
      h1: "英会話教室・語学スクールのAI検索対策：料金の総額・講師・解約のルールをAIに正しく読ませる手順",
      lead: "英会話教室・語学スクールのAI検索対策（AEO）でいちばん大事なのは、入会を決める人がAIに聞く事実、つまり入会金から教材費までを含めた総額、レッスンの形（人数・時間・オンラインの有無）と講師、振替のルール、そして途中でやめたときの返金を、教室のサイトに時点つきで書くことです。外国語会話教室は、期間が2か月を超え、金額が5万円を超える契約が特定商取引法の「特定継続的役務提供」にあたり、クーリング・オフと中途解約の上限が決まっています。上位の記事の多くは料金や講師の書き方には触れていても、このルールをどうページに書くか、構造化データやWordPressでどう出すかまでは書いていません。この記事では、その全部を手順にします。",
      intro: [
        "作成日：2026年12月11日（JST）。京都府・大阪府・広島県・札幌市の消費生活のページ、Google検索セントラルのブログ、schema.org の型、本文で取り上げた上位記事は、2026年12月11日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが教室の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。契約書面や解約の計算は、特定商取引法の本文や消費生活センター、弁護士などの専門家に確かめてください。",
      ],
      sections: [
        {
          heading: "生徒と保護者がAIに聞くこと：6つの質問の型",
          paragraphs: [
            "英会話教室を探す人は、大人の学び直し、仕事で英語が必要になった人、子どもに英語を習わせたい保護者に分かれます。どの人も最初は「近くでおすすめは？」と聞きますが、比べる段階に入ると、総額・講師・続けやすさ・やめやすさを聞きます。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            caption: "質問の型と、ページに書く事実",
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["探す", "「◯◯駅の近くで大人向けの英会話教室は？」", "所在地と最寄り駅、対象（年齢・レベル）、扱う言語、教室名の表記"],
              ["総額", "「英会話教室って年間いくらかかる？」", "入会金・月謝またはチケット・教材費・施設費の内訳、税込、有効期限"],
              ["形", "「少人数でマンツーマンも選べる教室は？」", "1クラスの最大人数、1回の時間、月の回数、オンラインの有無"],
              ["講師", "「ネイティブの先生がいる？」", "講師の人数と構成、母語・資格・指導歴、在籍の時点"],
              ["続けやすさ", "「休んだら振替できる？」", "振替の期限と回数、休会の条件、営業日と時間"],
              ["やめやすさ", "「途中で解約したら返金される？」", "クーリング・オフ、中途解約の方法と返金の計算、教材の扱い"],
            ],
          },
          after: [
            "6つ目の「やめやすさ」は、上位の記事ではあまり扱われていませんが、入会の直前に必ず確かめられる質問です。ここに教室自身の言葉で答えておくと、AIが第三者の口コミや推測で答える余地が減ります。",
          ],
        },
        {
          heading: "料金：月謝だけでなく、総額と条件を書く",
          paragraphs: [
            "AIに「年間いくら？」と聞かれたとき、月謝しか書かれていないと、AIは月謝を12倍した数字を答えるか、ほかのサイトの数字を使います。入会金・教材費・施設費などを含めた総額がわかるように、内訳と払う時期を書きます。チケット制やポイント制の場合は、有効期限と、期限が切れたときの扱いが特に大事です。",
          ],
          table: {
            caption: "料金の書き方：AIが誤読しやすい例と、読みやすい例",
            head: ["項目", "誤読されやすい書き方", "読みやすい書き方"],
            rows: [
              ["月謝", "「月謝 8,800円〜」", "「大人グループ 週1回50分 月4回：11,000円（税込）」とコースごとに"],
              ["入会金", "「入会金は別途」", "「入会金 11,000円（税込）。キャンペーンで無料になる場合は期間を記載」"],
              ["教材費", "「教材費がかかります」", "「教材費 年1回 4,400円（税込）、4月に請求」"],
              ["チケット", "「回数券あり」", "「20回券 66,000円（税込）、購入から6か月有効、期限後の返金の扱い」"],
              ["時点", "（なし）", "「2026年12月1日時点の料金です」と確認日を書く"],
            ],
          },
          after: [
            "上の金額は書き方の例で、相場を示すものではありません。総額が2か月を超えて5万円を超える契約になるコースは、次の節の契約のルールにかかわるので、料金表のすぐ近くに契約と解約のページへのリンクを置きます。料金ページ全般の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "契約のルール：特定継続的役務提供の事実をそのまま書く",
          paragraphs: [
            `外国語会話教室は、特定商取引法の「特定継続的役務提供」の対象のひとつです。[京都府消費生活安全センター](${SRC.kyoto})（2025年4月30日更新）と[大阪府の消費生活のよくある質問](${SRC.osaka})（2026年11月13日更新）によると、要点は次のとおりです。金額には入会金・受講料・教材費などが含まれると大阪府は説明しています。`,
          ],
          table: {
            caption: "外国語会話教室の特定継続的役務提供の要点（自治体の解説より）",
            head: ["項目", "内容"],
            rows: [
              ["対象になる契約", "期間が2か月を超え、かつ金額が5万円を超える契約"],
              ["書面", "事業者は法律で決まった書面を渡す義務がある"],
              ["クーリング・オフ", "契約書面を受け取ってから8日以内なら、理由を問わず解約できる"],
              ["中途解約（レッスン開始前）", "事業者が請求できるのは1万5千円まで"],
              ["中途解約（レッスン開始後）", "受けたレッスンの対価に加えて、5万円か契約残額の20%のどちらか低い額まで"],
              ["関連商品", "教材・書籍・CDなどの関連商品もクーリング・オフと中途解約の対象（精算は別）"],
            ],
          },
          after: [
            `[広島県のページ](${SRC.hiroshima})は、関連商品は別に精算されることを説明しています。[札幌市の資料](${SRC.sapporo})は、1年分を前払いした教室が倒産してレッスンを受けられなくなった例を挙げ、前払いの大きな契約のリスクに触れています。ここで読んだ自治体のページには、オンラインだけのレッスンの扱いは書かれていませんでした。オンラインのコースがある教室は、どう扱うかを専門家に確かめてから書いてください。`,
            "サイトには「契約・解約」のページを1つ作り、対象になるコースの名前、クーリング・オフの期間と方法、中途解約の方法、返金の計算を例つきで書きます。たとえば「12か月コースを4か月受講したあとに解約した場合」の計算を1つ載せるだけで、AIは「途中でやめたらどうなる？」に教室の言葉で答えられます。法律で決まっている上限より不利な条件を書かないことは当然です。",
          ],
        },
        {
          heading: "レッスンの形と講師：比べられる単位で書く",
          paragraphs: [
            "「少人数」「経験豊富な講師」のような言葉は、AIが比べるときの材料になりません。1クラスの最大人数、1回の分数、月の回数、オンラインの有無と、講師の人数・母語・資格・指導歴を、コースごと・講師ごとに書きます。講師は入れ替わるので、「2026年12月時点」のように時点を添え、退職した講師のページは消すか更新します。",
            "子ども向けのコースでは、保護者は対象年齢、送迎や待ち合わせの場所、レッスン中に保護者が見学できるか、発表会や検定の受験のサポートがあるかを聞きます。大人向けでは、仕事の時間に合わせた夜や土日の枠、レベルの分け方、目的（旅行・仕事・試験）ごとのコースを聞かれます。それぞれ1つのページか、コースのページの決まった場所に書くと、AIが拾いやすくなります。",
            "振替と休会のルールは、続けられるかどうかを決める事実です。振替の連絡の期限、月に何回まで、有効期間、休会の条件と費用を、料金表と同じくらいはっきり書きます。",
          ],
        },
        {
          heading: "成果と口コミ：数字は母数と条件つきで",
          paragraphs: [
            "英検の合格者数やTOEICのスコアの伸びは、AIが「実績のある教室は？」に答えるときの材料になります。ただし、数字だけを大きく書くと、読む人もAIも条件を取り違えます。何人のうちの何人か、どの期間か、受験した人だけか、受講の回数はどれくらいかを、数字のすぐそばに書きます。根拠を示せない数字は書かないでください。",
            "口コミや体験談は、本人の同意を取り、日付と受講したコースを添えます。点数の高い声だけを選んで並べるより、レベルや目的の違う生徒の声があるほうが、AIが「どんな人に向いているか」を答える材料になります。口コミの集め方と返し方は[口コミ・お客様の声のAI検索対策](/guide/agency-reviews-testimonials-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "オンライン英会話と比べられたとき：通学の事実で答えを用意する",
          paragraphs: [
            "「オンライン英会話と英会話教室、どっちがいい？」はよくある質問です。AIはこの質問に、一般的な比較で答えることが多く、教室の名前が出るとは限りません。教室ができるのは、通学ならではの事実（同じ講師に継続して習えるか、少人数で話す相手がいるか、子どもが通える距離か、対面の体験レッスン）と、オンラインも選べるならその条件を、比べられる形で書いておくことです。",
            "他社のオンラインサービスの料金や品質を推測で書いたり、貶めたりするのは避けます。自分の教室の事実だけを、時点つきで書けば十分です。",
          ],
        },
        {
          heading: "構造化データ：LocalBusiness と、コースごとの Service で",
          paragraphs: [
            `schema.orgには語学スクールだけの型はありません（schema-dts 2.1.0 で2026年12月11日に確認）。教室は [LocalBusiness](${SRC.localBusiness}) で出し、コースを [Service](${SRC.service}) と Offer で出して、料金表と同じ事実を渡すのが素直な形です。[Course](${SRC.course}) という型もありますが、Googleは2025年6月に、講座情報（Course Info）のリッチリザルトを段階的に終えると発表しています（[Google 検索セントラル ブログ](${SRC.googleSimplify})）。Course を使っても誤りではありませんが、検索結果の見た目が変わることは期待しないでください。`,
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例です。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの教室のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていれば LocalBusiness として出力されます。",
            "教室名・住所・電話番号を、Googleビジネスプロフィールと同じ表記で入れます。説明には、最寄り駅、対象年齢、扱う言語、レッスンの形（人数・時間・オンラインの有無）、講師の構成を1〜3文で書きます。",
            "コースを「サービス」に分けて登録します（最大20件）。価格には月謝やチケットの金額を税込で入れ、説明に月の回数・入会金や教材費が別であること・振替のルールを書きます。サービスはllms.txtにも載ります。",
            "「年間の総額はいくらですか」「振替はできますか」「途中で解約したら返金されますか」「オンラインでも受けられますか」「子どもは何歳から通えますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金やコースのページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "料金・コース・講師・振替・契約と解約のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。料金や講師が変わったら、ページの確認日も書き換えます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。体験レッスンの申し込みの作り方は[予約ページのAI検索対策](/guide/booking-page-ai-search/)、英語のページも用意する場合は[多言語サイトのAI検索対策](/guide/multilingual-site-ai-search/)が参考になります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "所在地・最寄り駅・対象年齢・扱う言語が、トップページか教室の紹介ページに書かれている。",
            "コースごとに、1クラスの最大人数・1回の時間・月の回数・オンラインの有無が書かれている。",
            "入会金・月謝またはチケット・教材費・施設費が税込で分けて書かれ、チケットの有効期限と確認日がある。",
            "講師の人数・母語・資格・指導歴が、時点つきで書かれている。",
            "振替の期限と回数、休会の条件と費用が書かれている。",
            "特定継続的役務提供にあたるコースについて、クーリング・オフと中途解約の方法、返金の計算の例が書かれている。",
            "教材などの関連商品の扱い（解約のときの精算）が書かれている。",
            "合格者数やスコアの伸びを書く場合は、母数・期間・条件がそばにある。",
            "名前・住所・電話番号がGoogleビジネスプロフィールと同じで、構造化データ（LocalBusiness＋Service）が本文と同じ内容。",
            "料金・コース・講師・契約のページが llms.txt に載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、生徒や保護者が聞きそうな質問をAIに投げます。「◯◯駅 英会話教室 大人 少人数」「◯◯市 子ども 英語教室 3歳から」「◯◯（教室名） 料金 年間」「◯◯（教室名） 解約 返金」のような質問で教室の名前が出るか、出たときに総額・振替・解約を正しく答えているかを見ます。AIが古い月謝や、終わったキャンペーンの価格を答えていたら、どのページが原因かを探して直します。間違いの直し方は[AIが情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（教室の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "英会話教室のAI検索対策は、何から始めればいいですか？", a: "料金表から始めます。入会金・月謝またはチケット・教材費・施設費を税込で分け、確認日を書きます。次に、コースごとの人数・時間・オンラインの有無、講師の構成、振替のルール、契約と解約のページを書き、同じ事実を構造化データ（LocalBusiness＋Service）とllms.txtに出します。" },
        { q: "クーリング・オフや中途解約のことをサイトに書くと、入会が減りませんか？", a: "法律で決まっているルールなので、書かなくても生徒の権利は変わりません。書いておくと、AIが「途中でやめたらどうなる？」に教室の言葉で答えられ、比べている人に安心の材料を渡せます。返金の計算の例を1つ載せると、誤解も減らせます。" },
        { q: "どの契約が特定継続的役務提供になりますか？", a: "自治体の解説によると、外国語会話教室では、期間が2か月を超え、入会金・受講料・教材費などを含めた金額が5万円を超える契約が対象です。オンラインだけのコースの扱いなど、迷うものは消費生活センターや専門家に確かめてください。" },
        { q: "Course の構造化データは使ったほうがいいですか？", a: "使っても誤りではありませんが、Googleは2025年6月に講座情報のリッチリザルトを段階的に終えると発表しています。教室は LocalBusiness、コースは Service と Offer で、料金表と同じ事実を出すのがわかりやすい形です。AI向けの特別な構造化データはないとGoogleは説明しています。" },
        { q: "講師が入れ替わったら、どうすればいいですか？", a: "講師の紹介ページに時点（「2026年12月時点」など）を書き、退職した講師のページは消すか更新します。古い講師の名前がAIの回答に残ることがあるので、構造化データの説明やよくある質問も同じ日に直します。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、料金・講師・振替・解約の事実をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが教室のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでコースごとの料金と、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。英検は公益財団法人日本英語検定協会の、TOEICはETSの登録商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Language Schools: Fees, Teachers, Refunds | Nurevo",
      description: "AEO for language schools: publish the full cost, class format, teachers, make-up rules and how cancellations and refunds work, with schema and WordPress steps.",
      h1: "AI Search for Language Schools: Getting AI to Read Your Full Cost, Teachers and Cancellation Rules Correctly",
      lead: "AI search optimization (AEO) for an English conversation school or language school comes down to publishing, with dates, the facts people ask an AI before they enroll: the full cost from enrollment fee to materials, the lesson format (class size, length, online or in person) and your teachers, make-up rules, and what happens to their money if they quit. In Japan, a language school contract that runs longer than two months and costs more than 50,000 yen is a \"specified continuous service\" under the Act on Specified Commercial Transactions, with a fixed cooling-off period and caps on what a school may charge on mid-term cancellation. Most top-ranking articles talk about fees and teachers but stop short of how to put these rules on your site, or how to publish them as structured data and in WordPress. This guide walks through all of it.",
      intro: [
        "Written 11 December 2026 (JST). The consumer affairs pages of Kyoto, Osaka, Hiroshima and Sapporo, the Google Search Central blog, the schema.org types and the top-ranking articles discussed here were checked on 11 December 2026.",
        "AI answers change from day to day and with how a question is asked. What this guide describes makes your school's facts easy for AI to read correctly. It does not guarantee that you will appear in AI answers or rank higher. It is not legal advice either: the rules below are Japan's and come from local government explanations, so check contract documents and refund calculations against the law itself, your consumer affairs centre or a lawyer, and follow the rules of your own country if you operate elsewhere.",
      ],
      sections: [
        {
          heading: "What learners and parents ask AI: six types of question",
          paragraphs: [
            "People looking for a language school fall into a few groups: adults going back to learning, people who suddenly need English for work, and parents who want their children to learn. They all start with \"any good schools near me?\", but once they compare, they ask about the total cost, the teachers, how easy it is to keep going and how easy it is to stop. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            caption: "Question types and the facts to put on your pages",
            head: ["Question type", "Example", "Facts AI needs"],
            rows: [
              ["Finding", "\"Adult English classes near Example Station?\"", "Address and nearest station, who it is for (age, level), languages taught, the school's name written consistently"],
              ["Total cost", "\"How much does an English school cost per year?\"", "Enrollment fee, monthly fee or tickets, materials and facility fees itemised, tax included, validity"],
              ["Format", "\"A small-group school that also offers one-to-one?\"", "Maximum class size, lesson length, lessons per month, online option"],
              ["Teachers", "\"Do they have native-speaker teachers?\"", "Number and mix of teachers, first language, qualifications, teaching experience, as of which date"],
              ["Keeping going", "\"Can I make up a missed lesson?\"", "Make-up deadline and limit, pausing membership, opening days and hours"],
              ["Stopping", "\"Do I get a refund if I quit halfway?\"", "Cooling-off, how to cancel, how refunds are calculated, what happens to materials"],
            ],
          },
          after: [
            "The sixth type, stopping, is rarely covered in top-ranking articles, yet it is the question people check just before they sign. If you answer it in your own words, there is less room for AI to fill the gap with third-party reviews or guesses.",
          ],
        },
        {
          heading: "Fees: publish the full cost and the conditions, not just the monthly fee",
          paragraphs: [
            "If someone asks AI \"how much per year?\" and your site shows only a monthly fee, AI will multiply it by twelve or borrow a figure from another site. Itemise the enrollment fee, materials, facility fees and anything else, and say when each is paid, so the total is clear. With ticket or point systems, the validity period and what happens when tickets expire matter most.",
          ],
          table: {
            caption: "Writing fees: what AI tends to misread, and what it reads well",
            head: ["Item", "Easy to misread", "Easy to read"],
            rows: [
              ["Monthly fee", "\"From 8,800 yen a month\"", "\"Adult group, weekly 50 minutes, 4 lessons a month: 11,000 yen incl. tax\", per course"],
              ["Enrollment fee", "\"Enrollment fee extra\"", "\"Enrollment fee 11,000 yen incl. tax; if a campaign waives it, give the dates\""],
              ["Materials", "\"Materials are charged\"", "\"Materials 4,400 yen incl. tax once a year, billed in April\""],
              ["Tickets", "\"Lesson tickets available\"", "\"20 lessons 66,000 yen incl. tax, valid 6 months from purchase, and the refund rule after expiry\""],
              ["Date", "(none)", "\"Fees as of 1 December 2026\", with the date checked"],
            ],
          },
          after: [
            "These amounts show how to write fees; they are not market rates. Courses whose total runs over two months and over 50,000 yen fall under the contract rules in the next section, so put a link to your contract and cancellation page right next to the fee table. For fee pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Contract rules: state the specified continuous service facts as they are",
          paragraphs: [
            `Language conversation schools are one of the services covered by the \"specified continuous services\" rules of Japan's Act on Specified Commercial Transactions. According to the [Kyoto Prefecture consumer centre](${SRC.kyoto}) (updated 30 April 2025) and [Osaka Prefecture's consumer FAQ](${SRC.osaka}) (updated 13 November 2026), the key points are as follows. Osaka explains that the amount includes the enrollment fee, tuition and materials.`,
          ],
          table: {
            caption: "Specified continuous service rules for language schools (from local government explanations)",
            head: ["Item", "Rule"],
            rows: [
              ["Contracts covered", "Longer than two months and more than 50,000 yen"],
              ["Documents", "The school must hand over the documents the law requires"],
              ["Cooling-off", "Within 8 days of receiving the contract document, the learner can cancel for any reason"],
              ["Mid-term cancellation before lessons start", "The school may charge at most 15,000 yen"],
              ["Mid-term cancellation after lessons start", "The price of lessons already given, plus at most the lower of 50,000 yen or 20% of the unused balance"],
              ["Related goods", "Materials, books, CDs and similar goods are also covered by cooling-off and mid-term cancellation (settled separately)"],
            ],
          },
          after: [
            `[Hiroshima Prefecture](${SRC.hiroshima}) explains that related goods are settled separately. [Sapporo City's leaflet](${SRC.sapporo}) describes a school that went bankrupt after a learner had prepaid a year, leaving the lessons unused, and warns about large prepaid contracts. None of the local government pages read for this guide say how online-only lessons are treated. If you sell online courses, check with an expert before you write about them.`,
            "Create one \"contract and cancellation\" page on your site. Name the courses that are covered, give the cooling-off period and how to use it, explain how to cancel mid-term, and show how a refund is calculated with an example. A single worked example, such as \"cancelling a 12-month course after 4 months\", lets AI answer \"what happens if I quit halfway?\" in your school's words. It goes without saying that the terms must not be worse for the learner than the legal caps.",
          ],
        },
        {
          heading: "Lesson format and teachers: write in units people can compare",
          paragraphs: [
            "Words like \"small classes\" and \"experienced teachers\" give AI nothing to compare. For each course, give the maximum class size, lesson length, lessons per month and whether it is online; for each teacher, give their first language, qualifications and teaching experience, and say how many teachers you have. Teachers change, so add a date such as \"as of December 2026\" and remove or update pages for teachers who have left.",
            "For children's courses, parents ask about the age range, where to drop off and pick up, whether they can watch lessons, and whether the school supports recitals or proficiency tests. Adults ask about evening and weekend slots, how levels are set, and courses by goal (travel, work, exams). Put each of these on one page or in a fixed place on the course page so AI can find it.",
            "Make-up and pause rules decide whether people can keep going. State the deadline for asking for a make-up lesson, how many per month, how long they remain valid, and the conditions and cost of pausing, as clearly as your fees.",
          ],
        },
        {
          heading: "Results and reviews: numbers with their base and conditions",
          paragraphs: [
            "Pass counts for proficiency tests and TOEIC score gains are material AI uses to answer \"which school gets results?\". But a big number on its own gets misread by people and AI alike. Next to the number, say how many out of how many, over what period, whether it counts only those who took the test, and how many lessons they had. Do not publish numbers you cannot back up.",
            "For reviews and testimonials, get the learner's consent and add the date and the course they took. A range of voices from learners with different levels and goals tells AI more about who the school suits than a row of top scores. For collecting and replying to reviews, see [AI search and reviews](/guide/agency-reviews-testimonials-ai-search/).",
          ],
        },
        {
          heading: "When people compare you with online lessons: prepare an answer from your own facts",
          paragraphs: [
            "\"Online English or a language school - which is better?\" is a common question. AI often answers it with a general comparison, and your school's name may not come up. What you can do is set out, in a comparable form, the facts of learning in person (whether learners stay with the same teacher, whether there are classmates to talk with, whether children can get there easily, face-to-face trial lessons), and if you also offer online lessons, their terms.",
            "Avoid guessing at or disparaging other companies' online services, their prices or quality. Your own facts, with dates, are enough.",
          ],
        },
        {
          heading: "Structured data: LocalBusiness, and a Service for each course",
          paragraphs: [
            `schema.org has no type just for language schools (checked in schema-dts 2.1.0 on 11 December 2026). The straightforward approach is to publish the school as a [LocalBusiness](${SRC.localBusiness}) and each course as a [Service](${SRC.service}) with an Offer, carrying the same facts as your fee table. There is also a [Course](${SRC.course}) type, but in June 2025 Google announced it was phasing out Course Info rich results ([Google Search Central blog](${SRC.googleSimplify})). Using Course is not wrong, but do not expect it to change how you look in search results.`,
            `Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the text visible on the page ([Google: AI features and your website](${SRC.googleAiEn})). The amounts in the example below are illustrations.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress school site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the first-run setup wizard, choose \"Other\". This leaves the business type unset, and the site is published as a LocalBusiness when an address, phone number or opening hours are filled in.",
            "Enter the school's name, address and phone number exactly as they appear on your Google Business Profile. In the description, give the nearest station, ages, languages taught, lesson format (class size, length, online option) and the mix of teachers in one to three sentences.",
            "Register each course as a separate service (up to 20). Put the monthly or ticket price including tax in the price, and in the description note lessons per month, that the enrollment and materials fees are separate, and the make-up rule. Services are also listed in llms.txt.",
            "Add answers to questions such as \"What is the total cost per year?\", \"Can I make up a missed lesson?\", \"Do I get a refund if I cancel?\", \"Can I take lessons online?\" and \"From what age can children join?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees and course pages. For writing FAQs, see [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To group the fees, courses, teachers, make-up and contract pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in what is missing. When fees or teachers change, update the date checked on the page too.",
          ],
          code: PHP_EN,
          after: [
            "The checks are the same for sites not built on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see your structured data, llms.txt and AI crawler access. For trial-lesson sign-up, see [AI search for booking pages](/guide/booking-page-ai-search/); if you also publish pages in English, see [AI search for multilingual sites](/guide/multilingual-site-ai-search/).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "Address, nearest station, ages and languages taught are on the home page or the school's about page.",
            "Each course states maximum class size, lesson length, lessons per month and whether it is online.",
            "Enrollment fee, monthly fee or tickets, materials and facility fees are itemised with tax, with ticket validity and the date checked.",
            "The number of teachers, first languages, qualifications and experience are stated with a date.",
            "Make-up deadlines and limits, and the conditions and cost of pausing, are stated.",
            "For courses covered by the specified continuous service rules, cooling-off, how to cancel mid-term and a worked refund example are stated.",
            "How materials and other related goods are settled on cancellation is stated.",
            "Any pass counts or score gains have their base, period and conditions next to them.",
            "Name, address and phone match your Google Business Profile, and the structured data (LocalBusiness + Service) matches the page text.",
            "The fees, courses, teachers and contract pages are in llms.txt. [What is llms.txt?](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and answers correctly",
          paragraphs: [
            "Once your pages are in order, ask AI the questions learners and parents would ask: \"adult English school near Example Station small classes\", \"English classes for children from age 3 in Example City\", \"Example School fees per year\", \"Example School cancellation refund\". See whether your school is named, and when it is, whether the total cost, make-up rules and cancellation terms are right. If AI quotes an old monthly fee or an expired campaign price, find the page causing it and fix it. See [Fixing wrong information about your business in AI answers](/guide/fix-business-listings-ai-search/).",
            "AI answers vary from one run to the next, so ask the same questions at intervals and record the results. With Nurevo AEO, even the Free and Standard plans send three questions built from your business type and area (never your school's name) to Perplexity once a month and record whether your name or site appears. The Pro plan (from USD 99 a month) adds beta AI visibility measurement for comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [How to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a language school start with AI search optimization?", a: "Start with the fee table. Itemise the enrollment fee, monthly fee or tickets, materials and facility fees with tax, and add the date checked. Then write each course's class size, length and online option, your teachers, make-up rules and a contract and cancellation page, and publish the same facts as structured data (LocalBusiness + Service) and in llms.txt." },
        { q: "Won't publishing cooling-off and cancellation rules put people off enrolling?", a: "These rules are set by law, so learners have the same rights whether you write them down or not. Writing them lets AI answer \"what happens if I quit?\" in your words and gives people comparing schools a reason to trust you. One worked refund example also prevents misunderstandings." },
        { q: "Which contracts count as specified continuous services in Japan?", a: "According to local government explanations, for language conversation schools it is a contract longer than two months whose amount, including enrollment fee, tuition and materials, is over 50,000 yen. For anything unclear, such as online-only courses, check with a consumer affairs centre or an expert." },
        { q: "Should I use Course structured data?", a: "It is not wrong, but in June 2025 Google announced it was phasing out Course Info rich results. Publishing the school as a LocalBusiness and courses as a Service with an Offer, carrying the same facts as your fee table, is the clearer approach. Google says there is no special structured data for AI features." },
        { q: "What should I do when teachers change?", a: "Put a date on the teachers page (\"as of December 2026\") and remove or update pages for teachers who have left. Old names can linger in AI answers, so fix the structured data description and FAQs on the same day." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20 a month) and beta AI visibility measurement (Pro, from USD 99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends my school?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your fees, teachers, make-up rules and cancellation terms in a form AI can read, and keep checking whether it mentions you and gets them right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your school's website",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your course fees and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Eiken is a registered trademark of the Eiken Foundation of Japan, and TOEIC of ETS. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
