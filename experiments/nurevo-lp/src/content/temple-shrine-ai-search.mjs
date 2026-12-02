// Content page: AI search (AEO) for Buddhist temples and Shinto shrines.
// Industry page. Angle: the facts a visitor decides on before going -
// prayer (ご祈祷) and memorial service (法要) booking, 初穂料・祈祷料, viewing
// hours and fee (拝観), 御朱印 (hours, 書き置き, mail), parking, and the
// temporary changes around 初詣・祭礼・お盆. Separate from
// cemetery-columbarium-ai-search (the temple graveyard / 永代供養 - linked, not
// repeated), butsudan-gravestone-shop-ai-search, wedding-venue-ai-search
// (shrine weddings are only mentioned), business-hours-holidays-ai-search and
// access-directions-parking-ai-search (general how-to, linked).
//
// Written 2026-12-02 8時 (JST). Nurevo AEO facts from the plugin source
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2):
// webmcp_canary_business_schema_type() publishes a typed-in schema.org type name
// as is, otherwise LocalBusiness when address/phone/hours are set; the
// webmcp_canary_business_node filter runs after normalisation. Services up to 20
// (Service + Offer, provider = business node), also listed in llms.txt. Free
// monthly check: three questions to Perplexity built from type and area, never
// the name. Pro measurement (beta) on Perplexity. Prices: Free 0, Standard 3,000
// JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-02):
// - 文化庁「宗教統計調査の主な結果」(令和7年12月, r07nenkan_gaiyo.pdf), as of
//   2024-12-31: 単位宗教法人のうち 神道系 84,014、仏教系 76,493、キリスト教系 4,791、
//   諸教 12,852; all religious corporations 178,537 (prev. 178,921, -384).
//   These are corporations by tradition, not a count of buildings.
// - schema-dts 2.1.0 (schema.org types): PlaceOfWorship extends CivicStructure;
//   subtypes BuddhistTemple, Church, HinduTemple, Mosque, Synagogue; no Shinto
//   shrine type. (schema.org pages themselves could not be fetched.)
// - Google「AI 機能とウェブサイト」: no extra requirements; structured data
//   should match visible text. Google business information guidelines: no
//   descriptive words added to the business name.
// - REACHRIGHT「How to Show Up When People Ask ChatGPT for Church
//   Recommendations」(2026-04-12, upd 2026-11-30): their own 2026 study reports
//   81% of cited links in ChatGPT church answers were church websites. US
//   churches, vendor's own study.
// Top articles read 2026-12-02: uravation 神社・寺院 AI検索 (2026-10-14), sungrove
// お寺・神社の集客 (2019-03-20, upd 2026-07-17), キャククル お寺（神社）の集客
// (upd 2026-11-12), aipicks 寺社のAI活用 / AIツール7選 (undated), アシスト
// ChatGPT 中小企業 (2025-12-31); REACHRIGHT ChatGPT church (above) and AI SEO for
// churches (2026-04-08, upd 11-30), Nucleus SEO guide (upd 2026-08-16), Texta
// Buddhist temples / shrines (2025-03), Yoast church SEO (mod 2025-08-14).
// resourceumc.org failed to load. Not verified, so not stated: visitor numbers
// of any temple or shrine, inbound tourist figures, a Google Business Profile
// category list for temples/shrines, tax treatment of 初穂料.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  bunka: "https://www.bunka.go.jp/tokei_hakusho_shuppan/hakusho_nenjihokokusho/shukyo_nenkan/pdf/r07nenkan_gaiyo.pdf",
  bunkaIndex: "https://www.bunka.go.jp/tokei_hakusho_shuppan/hakusho_nenjihokokusho/shukyo_nenkan/index.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-overviews?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-overviews",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
  placeOfWorship: "https://schema.org/PlaceOfWorship",
  buddhistTemple: "https://schema.org/BuddhistTemple",
  uravation: "https://uravation.com/llmo/jinja-jiin-llmo-taisaku/",
  sungrove: "https://www.sungrove.co.jp/sanpai_marketing/",
  caqucle: "https://www.shopowner-support.net/attracting_customers/leisure/play/temple/",
  reachright: "https://reachrightstudios.com/blog/chatgpt-church-recommendations/",
  reachrightGuide: "https://reachrightstudios.com/blog/ai-seo-for-churches/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/religious-organizations/buddhist-temples",
  yoast: "https://yoast.com/church-seo/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "additionalType": "https://schema.org/PlaceOfWorship",
      "@id": "https://example.jp/#organization",
      "name": "例神社（例）",
      "description": "◯◯市の神社です（宗教法人例神社）。ご祈祷は予約なしで9時から16時まで受け付けます。御朱印は社務所で9時から16時まで。年末年始と例祭の日は時間が変わり、お知らせのページに載せます。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Su 09:00-16:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "ご祈祷（厄除け・安産・七五三など）",
      "serviceType": "ご祈祷",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "5000",
        "priceCurrency": "JPY",
        "description": "初穂料は5,000円から（1件）。受付は9時〜16時、予約は不要です。七五三の時期（10月〜11月）の土日祝は予約制。所要時間は約30分。授与品のお札が含まれます。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "additionalType": "https://schema.org/BuddhistTemple",
      "@id": "https://example.com/#organization",
      "name": "Example Temple",
      "description": "Buddhist temple in Example City. Grounds open 9:00-16:30; entry $5 for adults, free for under-12s. Temple seal stamps at the office until 16:00. Memorial services by appointment. Holiday and festival hours are posted on the News page.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Su 09:00-16:30",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Memorial service (by appointment)",
      "serviceType": "Memorial service",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "description": "About 40 minutes in the main hall, up to 20 attendees. Book at least two weeks ahead by phone or form. There is no fixed fee; the offering is left to the family. Food and flowers are not included."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、子テーマ・コードスニペットのプラグインに追加します。
// お寺なら BuddhistTemple、神社なら PlaceOfWorship（神社の専用の型はありません）。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['additionalType'] = 'https://schema.org/PlaceOfWorship';
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add to your child theme's functions.php or a code-snippets plugin.
// Use BuddhistTemple, HinduTemple, Church, Mosque or Synagogue where one fits,
// otherwise PlaceOfWorship (there is no Shinto shrine type).
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['additionalType'] = 'https://schema.org/BuddhistTemple';
    return $node;
}, 10, 2);`;

export default {
  slug: "temple-shrine-ai-search",
  targetQueries: [
    "お寺 AI検索対策",
    "神社 ホームページ ChatGPT ご祈祷 御朱印",
    "寺院 神社 LLMO 拝観時間",
    "temple AI search optimization",
    "church show up in ChatGPT",
    "place of worship schema markup",
  ],
  related: ["cemetery-columbarium-ai-search", "business-hours-holidays-ai-search", "access-directions-parking-ai-search", "faq-page-ai-search", "multilingual-site-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "お寺・神社のAI検索対策：ご祈祷・御朱印・拝観時間 | Nurevo",
      description: "お寺・神社のAI検索対策。ご祈祷と法要の受付、初穂料、拝観時間と拝観料、御朱印、駐車場、年末年始や祭礼の臨時の変更を、AIに正しく読ませる書き方と構造化データ・WordPressの設定例。",
      h1: "お寺・神社のAI検索対策：ご祈祷・法要の受付、拝観時間、御朱印、臨時の変更をAIに正しく読ませる手順",
      lead: "お寺・神社のAI検索対策（AEO）でいちばん大事なのは、由緒や歴史の前に、参拝する人が出かける前に決めること、つまりご祈祷や法要の受付時間と予約の要否、初穂料・祈祷料の目安、拝観時間と拝観料、御朱印の受付時間と方法、駐車場を、1つずつ文字で書くことです。そして、初詣・例祭・お盆などで変わる時間を、決まった場所に、決まった書き方で、早めに出します。そのうえで、同じ事実をGoogleビジネスプロフィールと構造化データに出します。",
      intro: [
        "作成日：2026年12月2日（JST）。文化庁・Googleのページと、本文で取り上げた上位記事は、リンク先で2026年12月2日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがお寺や神社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "お寺・神社がAIに聞かれること",
          paragraphs: [
            `文化庁の宗教統計調査では、2024年12月31日時点で、単位宗教法人のうち神道系が84,014法人、仏教系が76,493法人あります。[文化庁「宗教統計調査の主な結果」（令和7年12月）](${SRC.bunka})。これは法人の数で、建物や境内の数ではありませんが、同じ市の中に名前の似た神社やお寺がいくつもあることは珍しくありません。AIが「◯◯神社」の受付時間を、別の◯◯神社のページから答えてしまう取り違えが起きやすい分野です。`,
            "参拝する人の質問は、由緒よりも「行ってから困らないか」に集まります。AIに聞かれやすい質問を、型ごとに整理すると次のようになります。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["ご祈祷", "「◯◯神社の厄除けは予約がいる？初穂料はいくら？」", "受付時間、予約の要否、初穂料の目安、所要時間、混む時期の決まり"],
              ["法要", "「◯◯寺で一周忌の法要はできる？檀家でなくても頼める？」", "受け付ける法要の種類、檀家以外の可否、予約の方法、お布施の考え方、会食や供物"],
              ["拝観", "「◯◯寺は何時まで入れる？拝観料は？」", "拝観時間と最終受付、拝観料（大人・子ども・団体）、本堂や庭園の別料金、撮影のルール"],
              ["御朱印", "「◯◯神社の御朱印は何時まで？書き置き？郵送は？」", "受付時間と場所、直書きか書き置きか、限定御朱印の期間、郵送の可否"],
              ["行事と臨時の変更", "「初詣の時間は？大晦日の夜は入れる？」", "年末年始・例祭・お盆・お彼岸の時間、交通規制、臨時駐車場"],
              ["アクセス", "「車で行ける？駐車場は何台？」", "最寄り駅とバス、駐車場の台数と料金、坂や石段、車いすで入れる範囲"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月2日に、「お寺 AI検索対策」「神社 ホームページ 集客」「church ChatGPT」などで上位の記事を、日本語と英語で12本読みました。日本語でいちばん近い[uravationの神社・寺院の記事](${SRC.uravation})（2026年10月）は、祈祷ページに願意・金額・受付を並べることや、御朱印を「変わる情報」として扱うことを丁寧に説明していますが、構造化データの例とWordPressでの手順はなく、AIの答えを確かめる方法もチェックの1行にとどまります。[サングローブの集客の記事](${SRC.sungrove})（2019年公開、2026年7月更新）と[キャククルの記事](${SRC.caqucle})（2026年11月更新）は、MEOやSNS、イベントなどの集客の方法が中心で、AI検索には触れていません。`,
            `英語では、[REACHRIGHTの記事](${SRC.reachright})（2026年4月公開、11月更新）が、自社の2026年の調査として、ChatGPTが教会をすすめる回答で引用したリンクの81%が教会自身のサイトだったと報告しています。米国の教会についての、制作会社自身の調査です。ほかの英語の記事（[REACHRIGHTの総合ガイド](${SRC.reachrightGuide})、[Texta](${SRC.texta})、[Yoast](${SRC.yoast})）は、型の名前を挙げるか一般的なSEOの説明で、構造化データの例はありません。どの記事も、schema.orgに神社の型がないことや、臨時の変更の出し方、WordPressの設定、AIの答えの確かめ方を扱っていません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "まず「どこの、どのお寺・神社か」をはっきりさせる",
          paragraphs: [
            "名前の似たお寺や神社と取り違えられないように、トップページと「ご案内」のページの最初に、次のことを書きます。",
          ],
          list: [
            "正式な名前と、よく呼ばれる名前（通称）。「◯◯八幡宮（通称：◯◯の八幡さま）」のように両方書きます。",
            "所在地（市区町村まで）と、宗派（お寺）またはご祭神（神社）。宗教法人の名前がサイトの名前と違う場合は、それも書きます。",
            "同じ名前の別のお寺・神社と間違われやすい場合は、「◯◯市の◯◯神社です。△△市の◯◯神社とは別の神社です」と一文で書きます。",
            "Googleビジネスプロフィールの名前は、看板どおりの正式な名前にします。Googleのガイドラインでは、名前に「厄除け」「御朱印」のような説明の言葉を足すことは認められていません。[Google：ビジネス情報のガイドライン](" + SRC.gbpGuidelines + ")",
          ],
        },
        {
          heading: "ご祈祷・法要：受付時間、予約、初穂料・祈祷料を1つの表に",
          paragraphs: [
            "ご祈祷や法要のページは、願いごとの種類の説明だけで終わりがちです。AIに聞かれるのは「いつ行けば受けられるか」「いくら包めばよいか」なので、次の項目を1つの表にまとめます。初穂料やお布施に決まった金額がない場合は、「お気持ちで」とだけ書くより、目安を書くか、「金額は決めていません。お問い合わせいただければお答えします」と書くほうが、AIは答えやすくなります。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["種類", "受けるご祈祷・法要の名前", "厄除け・八方除け・安産祈願・初宮参り・七五三・車のお祓い"],
              ["受付時間", "曜日と時刻、最終受付", "毎日9時〜16時（最終受付15時30分）"],
              ["予約", "要否、方法、混む時期の決まり", "予約は不要。10月〜11月の土日祝の七五三は予約制（電話・フォーム）"],
              ["初穂料・祈祷料", "目安の金額、何に対してか", "1件5,000円から。家族の名前を並べる場合も1件"],
              ["所要時間と人数", "時間、一緒に入れる人数", "約30分。ご家族は何人でも昇殿できます"],
              ["含まれるもの", "授与品、記念品", "お札とお守り。七五三は千歳飴も"],
              ["出張", "地鎮祭・家祓い・法要の出張", "地鎮祭は◯◯市内に出張します。日程は2週間前までにご相談ください"],
            ],
            caption: "項目と金額は書き方の例です。実際の時間と金額を書いてください。",
          },
          after: [
            "お寺の法要では、檀家でない人も頼めるか、宗派が違っても頼めるか、会食や供物を用意するかも書きます。お墓や永代供養の条件は、[霊園・納骨堂のAI検索対策](/guide/cemetery-columbarium-ai-search/)で書き方をまとめています。",
          ],
        },
        {
          heading: "拝観と御朱印：時間・料金・方法を、変わらない部分と変わる部分に分ける",
          paragraphs: [
            "拝観時間や御朱印は、ふだんの決まりと、季節や行事で変わる部分が混ざっています。ふだんの決まりは「ご案内」のページの表に、変わる部分はお知らせのページに、と置き場所を分けると、AIも人も古い情報を拾いにくくなります。",
          ],
          list: [
            "拝観：開門と閉門の時刻、最終受付、拝観料（大人・中高生・小学生・団体・障害者手帳）、本堂・庭園・宝物館の別料金、休みの日、撮影できる場所とできない場所。",
            "御朱印：受付の場所（社務所・納経所）と時間、直書きか書き置きか、初穂料・納経料、月替わりや行事の限定の期間、郵送の可否と申し込み方法、御朱印帳の授与。",
            "混む時期の決まり：初詣・例祭・紅葉の時期などに、受付時間を変えるか、整理券を出すか、書き置きだけにするか。",
            "外国から来る人が多い場合は、英語のページを用意し、拝観料・時間・撮影とマナーの決まりを日本語と同じ内容で書きます。[多言語サイトのAI検索対策](/guide/multilingual-site-ai-search/)",
          ],
        },
        {
          heading: "年末年始・例祭・お盆：臨時の変更は「いつから・何が・どう変わるか」で書く",
          paragraphs: [
            "初詣や例祭の時期は、AIにもっとも多く時間や交通を聞かれる時期で、しかもふだんと違う決まりになります。古い年の情報が残っていると、AIがそれを今年の答えとして返すことがあります。臨時の変更は、次の形で書きます。",
          ],
          table: {
            head: ["書くこと", "書き方の例"],
            rows: [
              ["対象の年と日付", "2026年12月31日（木）〜2027年1月3日（日）"],
              ["何が変わるか", "大晦日は夜通し参拝できます。ご祈祷は1月1日0時から受け付けます"],
              ["ふだんと何が違うか", "期間中の御朱印は書き置きだけになります"],
              ["交通と駐車場", "1月1日〜3日は境内の駐車場を閉め、◯◯小学校に臨時駐車場を設けます"],
              ["終わった後", "1月4日からは、ふだんの時間に戻ります"],
            ],
            caption: "日付と内容は書き方の例です。",
          },
          after: [
            "去年のお知らせは、消すか、ページの最初に「2025年の情報です」と書きます。同じ内容をGoogleビジネスプロフィールの特別営業時間にも入れます。くわしくは[営業時間と休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)と[アクセスと駐車場のAI検索対策](/guide/access-directions-parking-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "構造化データ：お寺は BuddhistTemple、神社は PlaceOfWorship",
          paragraphs: [
            `schema.orgには、礼拝の場所の型 [PlaceOfWorship](${SRC.placeOfWorship}) があり、その下に [BuddhistTemple](${SRC.buddhistTemple})・Church・HinduTemple・Mosque・Synagogue があります。神社の専用の型はありません（schema-dts 2.1.0で確認、2026年12月2日）。これらは「場所」（CivicStructure）の型で、ご祈祷や法要を受け付ける主体としては扱いにくいため、霊園の記事と同じく、主体を LocalBusiness で出し、additionalType にお寺なら BuddhistTemple、神社なら PlaceOfWorship のURLを入れ、ご祈祷・法要・御朱印などを Service で書く形にします。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件はないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています。[Google：AI 機能とウェブサイト](${SRC.googleAiJa})。初穂料に決まった金額がない場合は、Offer に price を入れず、説明（description）に本文と同じ言葉で書きます。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressのお寺・神社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「その他」を選びます。住所・電話番号・受付時間を入れると、業種（schema.org型）は LocalBusiness になります。",
            "名前・住所・電話番号・受付時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、宗派またはご祭神、ご祈祷と御朱印の受付時間、臨時の変更を載せるページを1〜2文で書きます。",
            "ご祈祷・法要・御朱印・出張祭典などを「サービス」に登録します（最大20件）。名前・初穂料の目安・予約のURL・説明を入れ、説明に受付時間・予約の要否・所要時間・含まれるものを書きます。サービスは構造化データ（Service）とllms.txtに載ります。",
            "お寺か神社であることを構造化データでも示したい場合は、下の webmcp_canary_business_node フィルターで additionalType を足します。",
            "予約の要否・初穂料の包み方・檀家でなくても頼めるか・御朱印の郵送・ペットや車いすでの参拝の答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）をご案内のページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
            "/llms.txt を開き、ご案内・ご祈祷・御朱印・アクセス・お知らせのページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "正式な名前と通称、所在地、宗派またはご祭神が、トップページとご案内のページの最初に書かれている。",
            "名前の似たお寺・神社と取り違えられやすい場合、別であることが一文で書かれている。",
            "ご祈祷・法要の種類、受付時間と最終受付、予約の要否、初穂料・祈祷料の目安、所要時間が1つの表にある。",
            "檀家でなくても法要を頼めるか、宗派の条件が書かれている。",
            "拝観時間・最終受付・拝観料（区分ごと）・別料金の場所・撮影のルールが書かれている。",
            "御朱印の受付時間と場所、直書きか書き置きか、限定の期間、郵送の可否が書かれている。",
            "年末年始・例祭・お盆の臨時の変更が、年と日付、変わる内容、終わる日とともに書かれ、去年のお知らせが残っていない。",
            "駐車場の台数と臨時駐車場、石段や車いすで入れる範囲が書かれている。",
            "名前・住所・時間・特別営業時間が、サイトとGoogleビジネスプロフィールで同じ。",
            "構造化データが LocalBusiness（＋BuddhistTemple または PlaceOfWorship）＋Service で本文と同じ内容。llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、参拝する人が聞きそうな質問をAIに投げます。「◯◯市 厄除け 神社」「◯◯駅 近く 御朱印」のような地域＋目的の質問で名前が出るかに加えて、名前を入れて「ご祈祷は予約がいる？」「初穂料はいくら？」「拝観は何時まで？」「初詣の駐車場は？」と聞き、答えがサイトの事実と合っているかを見ます。名前の似た別のお寺・神社の時間や料金が混ざっていないか、去年の年末年始の時間が答えられていないかも確かめます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（お寺・神社の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "お寺・神社のAI検索対策は、何から始めればいいですか？", a: "まず、ご祈祷・法要の受付時間と予約の要否、初穂料・祈祷料の目安、拝観時間と拝観料、御朱印の受付時間と方法を、ご案内のページの表に書きます。次に、年末年始や例祭の臨時の変更を、年と日付つきでお知らせのページに出します。そのうえで、Googleビジネスプロフィールとそろえ、構造化データとllms.txtで出します。" },
        { q: "初穂料やお布施の金額をサイトに書いてもいいのですか？", a: "書くかどうかはそれぞれのお寺・神社の考え方しだいです。決まった金額がない場合も、目安を書くか、「金額は決めていません。お問い合わせいただければお答えします」と書いておくと、AIが「◯円です」と根拠のない金額を答えることを減らせます。" },
        { q: "神社の構造化データの型は何にすればいいですか？", a: "schema.orgには神社の専用の型がありません。主体を LocalBusiness で出し、additionalType に https://schema.org/PlaceOfWorship を入れ、ご祈祷や御朱印を Service で書く形をおすすめします。お寺なら additionalType に https://schema.org/BuddhistTemple を入れます。" },
        { q: "名前の似た神社と間違えられます。どうすればいいですか？", a: "トップページとご案内のページの最初に、所在地とご祭神、通称を書き、「△△市の◯◯神社とは別の神社です」と一文で書きます。Googleビジネスプロフィールの名前と住所もサイトと同じ表記にします。そのうえで、AIに名前と地域を入れて聞き、別の神社の情報が混ざっていないか確かめます。" },
        { q: "観光の人が多いお寺です。英語のページも必要ですか？", a: "外国から来る人が多いなら、拝観料・時間・撮影とマナーの決まりを、日本語と同じ内容で英語のページにも書くことをおすすめします。英語で聞かれたときに、AIが英語の公式の情報を見つけやすくなります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・受付時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、受付時間や料金、臨時の変更をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがお寺・神社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでご祈祷・御朱印などの受付と、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Temples, Shrines & Churches: Hours, Fees | Nurevo",
      description: "AEO for temples, shrines and other places of worship: publish service booking, offerings, visiting hours and fees, and holiday changes so AI answers correctly.",
      h1: "AI search for temples, shrines and places of worship: getting AI to read your service bookings, visiting hours, fees and holiday changes correctly",
      lead: "AI search optimization (AEO) for a temple, shrine, church or other place of worship starts before the history page. Write as plain text the things visitors decide on before they set out: when blessings, prayers or memorial services can be booked and whether booking is needed, what offering or fee is expected, visiting hours and entry fees, how seal stamps or souvenirs work, and where to park. Then publish the changes around new year, festivals and holy days in one fixed place, in one fixed format, early. Finally, publish the same facts in your Google Business Profile and in structured data.",
      intro: [
        "Written December 2, 2026 (JST). Many examples come from Buddhist temples and Shinto shrines in Japan, where we checked the public records on December 2, 2026; the same steps apply to churches, mosques, gurdwaras and other places of worship.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about temples and shrines",
          paragraphs: [
            `Japan's Agency for Cultural Affairs counted, as of December 31, 2024, 84,014 Shinto and 76,493 Buddhist religious corporations at the local level. [Agency for Cultural Affairs, main results of the religious statistics survey (December 2025, Japanese)](${SRC.bunka}). Those are corporations, not buildings, but they show how often places with similar names sit in the same city. That makes mix-ups common: an AI can answer the hours of one Hachiman shrine from another shrine's page.`,
            "Visitors' questions are less about history and more about whether the visit will go smoothly. Grouped by type, they look like this.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Blessings and prayers", "\"Do I need to book a blessing at Example Shrine? How much is the offering?\"", "Hours, whether booking is needed, expected offering, length, rules for busy seasons"],
              ["Memorial services", "\"Can I hold a memorial service there if we are not members?\"", "Services offered, whether non-members can book, how to book, offerings, food and flowers"],
              ["Visiting", "\"What time does Example Temple close? Is there an entry fee?\"", "Opening hours and last entry, fees by group, separately charged areas, photo rules"],
              ["Seal stamps and souvenirs", "\"Until when can I get a goshuin stamp? Pre-written only? By mail?\"", "Hours and place, hand-written or pre-written, limited editions, mail orders"],
              ["Festivals and changes", "\"What are the new year hours? Is it open on New Year's Eve?\"", "Holiday and festival hours, road closures, temporary parking"],
              ["Getting there", "\"Can I drive? How many parking spaces are there?\"", "Nearest station and bus, parking spaces and fees, slopes and steps, step-free areas"],
            ],
            caption: "The example questions illustrate the point; we did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On December 2, 2026 we read twelve top articles in Japanese and English for searches such as "temple AI search" and "church ChatGPT". [REACHRIGHT](${SRC.reachright}) (April 2026, updated November 30, 2026) reports from its own 2026 study that 81% of the links ChatGPT cited when recommending churches were the churches' own websites. It covers US churches and is the agency's own study. Its [broader guide](${SRC.reachrightGuide}), [Texta's temple page](${SRC.texta}) and [Yoast's church SEO article](${SRC.yoast}) name schema types or give general SEO advice, without a structured data example.`,
            `The closest Japanese article, from [uravation](${SRC.uravation}) (October 2026), explains well how to put the type of prayer, the offering and booking on one page and how to treat seal stamps as information that changes, but it gives no structured data example, no WordPress steps and only a checklist line on checking AI answers. Marketing articles such as [Sungrove's](${SRC.sungrove}) focus on maps, social media and events. None of them notes that schema.org has no Shinto shrine type, shows how to publish temporary changes, gives WordPress steps or explains how to check what AI says. This article fills those gaps.`,
          ],
        },
        {
          heading: "First, make clear exactly which temple or shrine you are",
          paragraphs: [
            "To avoid being confused with a place of the same or a similar name, put these at the top of your home page and your visitor information page.",
          ],
          list: [
            "Your full name and the name people commonly use, for example \"Example Hachimangu (known locally as Example Hachiman)\".",
            "Your town or city, and your school or denomination (temples, churches) or enshrined deity (shrines). If your legal name differs from the site name, give it too.",
            "If you are often mixed up with another place, say so in one sentence: \"This is Example Shrine in Example City, not Example Shrine in Other City.\"",
            "Use your real name, as on your sign, in your Google Business Profile. Google's guidelines do not allow descriptive words such as \"blessings\" or \"seal stamps\" to be added to the business name. [Google: guidelines for representing your business](" + SRC.gbpGuidelinesEn + ")",
          ],
        },
        {
          heading: "Blessings and services: hours, booking and offerings in one table",
          paragraphs: [
            "Pages about blessings and services often stop at describing each type of prayer. What people ask AI is when they can come and what to give, so put the following in one table. If there is no fixed amount, writing only \"by donation\" leaves AI to guess; give a guide amount, or write \"We do not set an amount. Ask us and we will tell you what is usual.\"",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Types", "The blessings and services you offer", "New year blessings, safe birth, baby's first visit, car blessings, memorial services"],
              ["Hours", "Days, times, last booking", "Daily 9:00-16:00 (last booking 15:30)"],
              ["Booking", "Whether needed, how, busy-season rules", "No booking needed; weekends in October and November are by booking (phone or form)"],
              ["Offering or fee", "Guide amount, and what it covers", "From $40 per blessing; one blessing can name the whole family"],
              ["Length and group size", "Duration, who can attend", "About 30 minutes; any number of family members may attend"],
              ["Included", "Charms, certificates, gifts", "A talisman and a charm"],
              ["Off-site", "House blessings, ground-breaking, home services", "Within Example City; please ask at least two weeks ahead"],
            ],
            caption: "Items and amounts show the wording only. Use your own hours and amounts.",
          },
          after: [
            "For memorial services, also say whether non-members or people of other traditions can book, and whether you arrange food or flowers. Graves and fixed-term interment are covered in [AI search for cemeteries and columbaria](/guide/cemetery-columbarium-ai-search/).",
          ],
        },
        {
          heading: "Visiting and seal stamps: split what stays the same from what changes",
          paragraphs: [
            "Visiting hours and seal stamps mix standing rules with seasonal changes. Put the standing rules in a table on your visitor information page and the changes on your news page. Keeping the two apart makes it less likely that AI, or a person, picks up an old notice.",
          ],
          list: [
            "Visiting: opening and closing times, last entry, fees (adult, student, child, group, disability), separately charged halls, gardens or museums, closed days, and where photos are and are not allowed.",
            "Seal stamps (goshuin) or souvenirs: where and when, hand-written or pre-written, the fee, monthly or festival editions and their dates, mail orders and how to apply.",
            "Busy-season rules: whether hours change, numbered tickets are issued or only pre-written stamps are offered at new year, festivals or peak foliage.",
            "If many visitors come from abroad, publish an English page with the same fees, hours, photo and etiquette rules as your main language. [AI search for multilingual sites](/guide/multilingual-site-ai-search/)",
          ],
        },
        {
          heading: "New year, festivals and holy days: write changes as when, what and how",
          paragraphs: [
            "Festival seasons are when people ask AI most about hours and transport, and when the rules differ most from normal. If last year's notice is still online, AI may give it as this year's answer. Write each temporary change like this.",
          ],
          table: {
            head: ["What to write", "Example wording"],
            rows: [
              ["Year and dates", "Thursday, December 31, 2026 to Sunday, January 3, 2027"],
              ["What changes", "Open all night on New Year's Eve; blessings from midnight on January 1"],
              ["How it differs from normal", "Only pre-written seal stamps during this period"],
              ["Transport and parking", "The car park is closed January 1-3; temporary parking at Example School"],
              ["When it ends", "Normal hours resume on January 4"],
            ],
            caption: "Dates and details show the wording only.",
          },
          after: [
            "Delete last year's notice, or mark it at the top as \"Information for 2025\". Enter the same dates as special hours in your Google Business Profile. See [AI search for business hours and holidays](/guide/business-hours-holidays-ai-search/) and [AI search for access and parking](/guide/access-directions-parking-ai-search/).",
          ],
        },
        {
          heading: "Structured data: BuddhistTemple, Church and the rest, or PlaceOfWorship",
          paragraphs: [
            `schema.org has a [PlaceOfWorship](${SRC.placeOfWorship}) type with the subtypes [BuddhistTemple](${SRC.buddhistTemple}), Church, HinduTemple, Mosque and Synagogue. There is no Shinto shrine type (checked in schema-dts 2.1.0 on December 2, 2026). These are place types (CivicStructure), awkward for the body that takes bookings and runs services. So, as in our cemetery guide, publish that body as LocalBusiness, add the fitting place type URL as additionalType (PlaceOfWorship for a shrine or anything without its own type), and describe blessings, services and seal stamps as Services.`,
            `Google says there are no extra requirements to appear in AI Overviews or AI Mode, and asks that structured data match the text visible on the page. [Google: AI features and your website](${SRC.googleAiEn}). If an offering has no fixed amount, leave price out of the Offer and state the terms in its description, in the same words as your page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Other\". Once you enter an address, phone number or hours, the business type (schema.org type) becomes LocalBusiness.",
            "Enter your name, address, phone number and office hours exactly as on your Google Business Profile. In the description, give your tradition or deity, the hours for blessings and seal stamps, and the page where changes are posted, in one or two sentences.",
            "Add blessings, memorial services, seal stamps and off-site services as Services (up to 20). Give each a name, guide offering, booking URL and a description with hours, whether booking is needed, duration and what is included. Services are published as structured data (Service) and in llms.txt.",
            "To mark the site as a temple, church or place of worship in structured data too, add additionalType with the webmcp_canary_business_node filter below.",
            "Add FAQs on booking, offerings, whether non-members can book, seal stamps by mail and step-free or pet access, then place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your visitor information page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "Open /llms.txt and check that your visitor information, blessings, seal stamps, access and news pages are listed. Run a check on the AEO score screen and fix what is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, the things to check are the same. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Your full and common names, town and tradition or deity are at the top of the home and visitor information pages.",
            "If you are often confused with another place, one sentence says you are not it.",
            "Types of blessings and services, hours, last booking, whether booking is needed, guide offerings and duration are in one table.",
            "Whether non-members can book services, and any tradition conditions, are stated.",
            "Visiting hours, last entry, fees by group, separately charged areas and photo rules are stated.",
            "Seal stamp hours and place, hand-written or pre-written, limited editions and mail orders are stated.",
            "Changes for new year, festivals and holy days give the year, dates, what changes and when it ends, and last year's notice is gone.",
            "Parking spaces, temporary parking, steps and step-free areas are stated.",
            "Name, address, hours and special hours match on your site and Google Business Profile.",
            "Structured data is LocalBusiness (with BuddhistTemple, Church, PlaceOfWorship or similar) plus Service, matching the page text, and llms.txt lists your main pages. [What llms.txt is](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the facts are in place, ask AI what visitors would ask. Check local questions such as \"temple with seal stamps near Example Station\" or \"church with a Sunday service in Example City\" for whether you are named. Then ask about you by name, for example \"Do I need to book a blessing?\", \"How much is the offering?\", \"What time does it close?\" or \"Where do I park at new year?\", and compare the answers with your page. Look for hours or fees taken from a similarly named place, and for last year's holiday hours.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a temple or shrine start with AI search?", a: "Put the hours for blessings and services, whether booking is needed, guide offerings, visiting hours and fees, and how seal stamps work in one table on your visitor information page. Then post festival and holiday changes on your news page with the year and dates. After that, match your Google Business Profile and publish the facts in structured data and llms.txt." },
        { q: "Should we publish offering amounts?", a: "That is each community's decision. If there is no fixed amount, a guide amount, or a line such as \"We do not set an amount; ask us and we will tell you what is usual\", stops AI from inventing a figure." },
        { q: "Which structured data type should a Shinto shrine use?", a: "schema.org has no Shinto shrine type. We suggest publishing the body that runs the shrine as LocalBusiness with additionalType set to https://schema.org/PlaceOfWorship, and blessings and seal stamps as Services. A Buddhist temple can use https://schema.org/BuddhistTemple; churches, mosques and synagogues have their own types." },
        { q: "AI keeps confusing us with a place of the same name. What can we do?", a: "State your town, tradition or deity and common name at the top of your home and visitor pages, and add one sentence saying you are not the other place. Match your Google Business Profile name and address to your site. Then ask AI about you by name and area, and check that no facts from the other place appear." },
        { q: "We get many overseas visitors. Do we need an English page?", a: "If many visitors come from abroad, we recommend an English page with the same fees, hours, photo and etiquette rules as your main language. When someone asks in English, AI can then find your official information in English." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your hours, offerings and temporary changes in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your temple or shrine's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your blessings, services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
