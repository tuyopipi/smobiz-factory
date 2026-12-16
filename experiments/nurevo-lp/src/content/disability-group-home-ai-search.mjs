// Content page: AI search (AEO) for 障害者グループホーム（共同生活援助）
// (group homes for people with disabilities in Japan). Industry page.
//
// Written 2026-12-16 (JST). Every claim about Nurevo AEO is one the plugin's
// readme makes (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt,
// 0.9.2) or the setup wizard (includes/setup-wizard.php: the "Other" card sets
// no type, so the plugin publishes LocalBusiness when an address, phone or
// hours are set). Pro measurement runs on Perplexity.
//
// Outside facts, checked 2026-12-16 on the pages linked in the copy:
// - MHLW 障害者の利用者負担 (hutan1): caps 0 / 0 / 9,300 / 37,200 yen, but 一般1
//   (9,300) excludes group home users: a taxed household is 一般2 (37,200).
//   18+: household = the person and their spouse. Rent subsidy (補足給付) for
//   生活保護・低所得 households: up to 10,000 yen a month per person; the actual
//   rent when it is under 10,000. Itabashi City says the same about 37,200.
// - MHLW ガイドライン第1版 (Feb 2026, 001669957.pdf): what may be charged (food,
//   rent, utilities, daily goods); explain use and reason in writing and get
//   consent; unspent food money is returned or spent on food; no uniform charge
//   to everyone for daily goods / leisure; reduce charges for hospital stays and
//   nights away; visits and trial stays are desirable; people living with their
//   family can use trial stays; photos/names on a website need permission;
//   satellite homes; 移行支援住居. Pages after p.40 were not read in the original.
// - Yokohama City 集団指導 (2026-07-15): trial stays are charged pro rata and need
//   the same explanation and contract; settle charges at least once a year.
// - MHLW 障害者部会 第161回 資料4 (2026-11-30): users in April 2026: 221,489
//   (包括型 183,051 / 日中サービス支援型 25,073 / 外部サービス利用型 13,365).
// - MHLW 第40回検討チーム 資料2 (2023-10-23): the three types; 日中サービス支援型
//   has at least one staff member on duty day and night.
// - Tochigi (2025-11-17) and Hiroshima City (2026-02-17): 地域連携推進会議.
// - Gifu 453585.pdf: 情報公表未報告減算 is 10% for 共同生活援助. WAM NET mail
//   2026-05: yearly report.
// NOT written because it could not be confirmed on a primary page: the start date
// of 総量規制 for group homes, the items the public system shows for group homes
// (vacancies, rent), and average rents.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleLocal: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  futan: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/shougaishahukushi/service/hutan1.html",
  itabashi: "https://www.city.itabashi.tokyo.jp/kenko/shogai/shien/1003309.html",
  guideline: "https://www.mhlw.go.jp/content/12401000/001669957.pdf",
  yokohama: "https://www.city.yokohama.lg.jp/business/bunyabetsu/fukushi-kaigo/fukushi/syuudannsidou.files/0104_20260715.pdf",
  users: "https://www.mhlw.go.jp/content/12201000/001773826.pdf",
  types: "https://www.mhlw.go.jp/content/12401000/001159437.pdf",
  wam: "https://www.wam.go.jp/wamappl/seidokaisetsu.nsf/vdoc/syogai_03_09",
  dementia: "https://www.kaigokensaku.mhlw.go.jp/publish/group18.html",
  tochigi: "https://www.pref.tochigi.lg.jp/e05/welfare/shougaisha/service/chiikirenkeisuisinkaigi.html",
  hiroshima: "https://www.city.hiroshima.lg.jp/business/shogai/1026871/1026876/1037692.html",
  gifu: "https://www.pref.gifu.lg.jp/uploaded/attachment/453585.pdf",
  wamMail: "https://www.wam.go.jp/content/wamnet/pcpub/top/shofukuinfopub/shofukumail/shofukusys_mail2605.html",
  ndis: "https://www.ndis.gov.au/participants/home-and-living/types-home-and-living-supports/find-specialist-disability-accommodation-sda",
};

const schema = (c) => `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#office",
      "name": "${c.name}",
      "description": "${c.desc}",
      "url": "https://example.com/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "${c.street}",
        "addressLocality": "${c.city}",
        "addressRegion": "${c.region}",
        "postalCode": "000-0000",
        "addressCountry": "JP"
      }
    },
    {
      "@type": "Service",
      "name": "${c.service}",
      "serviceType": "${c.type}",
      "provider": { "@id": "https://example.com/#office" },
      "areaServed": "${c.area}",
      "url": "https://example.com/group-home/"
    }
  ]
}
</script>`;

const SCHEMA_JA = schema({
  name: "グループホーム○○ 事業所",
  desc: "障害のある人のグループホーム（共同生活援助・介護サービス包括型）。○○市内に3つの住居があります。",
  street: "○○町1-2-3", city: "○○市", region: "○○県",
  service: "共同生活援助（介護サービス包括型）",
  type: "障害者グループホーム",
  area: "○○市",
});
const SCHEMA_EN = schema({
  name: "Example Group Home Office",
  desc: "Group homes for people with disabilities (kyodo seikatsu enjo, in-house care type). Three homes in Example City.",
  street: "1-2-3 Example-cho", city: "Example City", region: "Example Prefecture",
  service: "Group home support (kyodo seikatsu enjo), in-house care type",
  type: "Group home for people with disabilities",
  area: "Example City",
});

const VACANCY_JA = `空き状況（2026年12月16日 時点。毎月1日と、変わったときに更新）

住居A（○○市△△地区、戸建て、男性、定員5人）：空き1室（2階、階段あり、エレベーターなし）
住居B（○○市△△地区、アパート型、女性、定員6人）：満室。見学と待機の相談はできます
住居C（○○市□□地区、戸建て、男性、定員4人）：2027年2月に1室空く予定

体験利用：住居Aで受付中。日数と費用は「体験利用」のページへ
入居の可否は、見学と面談のあとに決めます。
問い合わせ：000-000-0000（平日9時〜17時、担当：サービス管理責任者）`;

const VACANCY_EN = `Vacancies as of December 16, 2026 (updated on the 1st of each month and whenever something changes)

Home A (△△ district, house, men, 5 places): 1 room free (2nd floor, stairs, no lift)
Home B (△△ district, apartment style, women, 6 places): full. Visits and waiting list open
Home C (□□ district, house, men, 4 places): 1 room expected in February 2027

Trial stays: available in Home A. See "Trial stays" for length and cost.
We decide on a move-in after a visit and an interview.
Contact: 000-000-0000 (weekdays 9:00-17:00, ask for the service manager)`;

export default {
  slug: "disability-group-home-ai-search",
  targetQueries: [
    "障害者グループホーム AI検索対策",
    "障害者グループホーム ホームページ 集客",
    "共同生活援助 入居者募集 空室 LLMO",
    "disability group home AI search",
    "supported living provider ChatGPT visibility",
    "group home vacancies website SEO",
  ],
  related: ["nursing-care-facility-ai-search", "pricing-page-ai-search", "booking-page-ai-search", "images-video-ai-search", "local-business-schema-seo-plugins", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "障害者グループホームのAI検索対策：費用・空室・体験利用 | Nurevo",
      description: "障害者グループホーム（共同生活援助）のAI検索対策。毎月の費用の内訳、家賃助成と負担上限、日付つきの空室、体験利用、夜間の体制をAIに正しく読ませる書き方とWordPressの設定。",
      h1: "障害者グループホーム（共同生活援助）のAI検索対策：費用・空室・体験利用・夜間の体制を正しく読ませる手順",
      lead: "障害者グループホームのAI検索対策（AEO）で最初にすることは、毎月の費用を「家賃・食費・光熱水費・日用品費・サービスの利用者負担」に分けて書き、空室に更新日を付けることです。費用では、グループホームだけの例外に注意します。市町村民税が課税される世帯の人は、通所サービスなどで使われる月9,300円の上限の対象にならず、上限は37,200円です。ここを一般的な表のまま載せると、AIにも家族にも誤った金額が伝わります。",
      intro: [
        "作成日：2026年12月16日（JST）。厚生労働省・自治体の資料は、この日に確認しました。対象は、障害者総合支援法の共同生活援助を運営する事業所です。運用は自治体によって違うことがあるので、掲載の前に指定を受けた自治体の案内で確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、事業所の事実をAIが読める状態にするもので、回答への表示や順位を保証するものではありません。",
      ],
      sections: [
        {
          heading: "まず「どのグループホームか」を1行目に書く",
          paragraphs: [
            `「グループホーム」という言葉は、2つの別のサービスに使われています。1つは障害のある人の[共同生活援助](${SRC.wam})、もう1つは認知症の人の[認知症対応型共同生活介護](${SRC.dementia})です。ページに「グループホーム○○」「家庭的な暮らし」としか書かれていないと、AIも家族も取り違えるおそれがあります。`,
            "トップページの最初の文を「○○市にある、障害のある人のためのグループホーム（共同生活援助・介護サービス包括型）です」のように、対象・地域・制度の名前・類型がそろった形にします。次に、類型の違いを自分の事業所の体制で説明します。",
          ],
          table: {
            head: ["類型", "制度上の特徴", "自分のページに書くこと"],
            rows: [
              ["介護サービス包括型", "事業所の職員が介護も行う", "介護できる内容、職員がいる時間帯、夜間は夜勤・宿直・巡回のどれか"],
              ["日中サービス支援型", "昼夜を通じて1人以上の職員を置く。短期入所を併設する", "日中を住居で過ごす人の1日の流れ、短期入所の受け付け"],
              ["外部サービス利用型", "介護は外部の居宅介護事業所に委託する", "委託先との役割の分け方、介護が必要になったときの流れ"],
            ],
          },
          after: [
            `類型の説明の出典は[厚生労働省の検討資料（2023年10月）](${SRC.types})と[運営や支援に関するガイドライン（2026年2月）](${SRC.guideline})です。2026年4月の利用者は全国で221,489人、そのうち包括型が183,051人、日中サービス支援型が25,073人、外部サービス利用型が13,365人でした（[厚生労働省、2026年11月](${SRC.users})）。多数派の包括型を前提に答えられやすいと考えられるので、ほかの類型の事業所ほど明記する意味があります。`,
          ],
        },
        {
          heading: "本人・家族・相談支援専門員がAIに聞くこと",
          paragraphs: [
            "探す人によって、AIへの質問は変わります。1ページで全部に答えようとせず、どのページがどの質問に答えるかを決めます。",
          ],
          table: {
            head: ["聞く人", "質問の例", "答えになるページ"],
            rows: [
              ["本人", "「一人暮らしの練習ができるグループホームはある？」「スマホやゲームは自由に使える？」", "暮らしのルール、サテライト型や一人暮らしへの支援"],
              ["家族", "「障害基礎年金だけで暮らせるグループホームは？」「親が元気なうちに体験だけできる？」", "費用の内訳、体験利用"],
              ["相談支援専門員", "「○○市で区分5、車いす、女性、空きのあるグループホーム」", "住居ごとの設備と空室"],
              ["病院・施設の職員", "「退院後に入れて、服薬の見守りがあるところ」", "夜間の体制、医療機関との連携"],
            ],
          },
          after: [
            `Googleは、AI OverviewsやAI Modeに出るための特別な構造化データや追加の要件はなく、通常のSEOの基本が当てはまると説明しています（[AI features and your website](${SRC.googleAi})）。条件の重なった質問に文章で答えているページを用意することが、対策の中心です。`,
          ],
        },
        {
          heading: "費用の書き方：5つに分け、グループホームの例外を書く",
          paragraphs: [
            "「月額6万円〜」という1つの数字では、何が含まれるかが伝わりません。支払う理由ごとに分けます。",
          ],
          table: {
            head: ["費目", "決まっていること", "ページでの書き方"],
            rows: [
              ["家賃", `生活保護・低所得（市町村民税非課税）の世帯の人には、1人月1万円を上限に補足給付がある。家賃が1万円未満なら実費（[厚生労働省](${SRC.futan})）`, "住居ごとの家賃と、補足給付を引いたあとの額の両方"],
              ["食材料費", `余った分は返すか、今後の食材料費に使う。事業者の収入にはできない（[ガイドライン](${SRC.guideline})）`, "朝・昼・夕の1食の額、食べない日の扱い、精算の時期"],
              ["光熱水費・日用品費", `食材料費に準じて扱う。日用品などを全員に一律に提供して一律に徴収することは認められない（同上）`, "定額か実費か、精算の時期、自分で買う物"],
              ["サービスの利用者負担", `生活保護・低所得は0円。課税世帯は、グループホームの場合「一般2」になり、上限は月37,200円（[厚生労働省](${SRC.futan})、[板橋区](${SRC.itabashi})）`, "上限額と、18歳以上の「世帯」は本人と配偶者で見ること"],
              ["個人の支払い", "医療費、携帯電話、日中に通う事業所の昼食など", "「月額に含まれないもの」として一覧にする"],
            ],
          },
          after: [
            "特に間違えやすいのが4行目です。障害福祉サービスの上限額の表には「一般1：9,300円」の行がありますが、厚生労働省の注記で、グループホームの利用者は除かれています。通所サービスの案内から表を写していないか確かめてください。",
            "読む人が自分の場合を想像できるように、計算例も置きます。次は説明のために作った数字で、相場ではありません。家賃45,000円、食材料費24,000円、光熱水費12,000円、日用品費3,000円なら、合計は84,000円です。低所得の世帯の人は補足給付の1万円を引いて74,000円、利用者負担は0円です。課税世帯の人は補足給付がなく、84,000円に最大37,200円が加わって、最大121,200円です。市区町村に独自の助成があるかどうかは、窓口で確かめてから書きます。",
            `横浜市の集団指導の資料は、利用者から受け取る費用を年1回以上精算するよう求めています（[横浜市、2026年7月](${SRC.yokohama})）。いつ精算し、入院や外泊の日はどう減額するかまで書くと、家族が契約の前に聞きたいことに答えられます。`,
          ],
        },
        {
          heading: "空室の書き方：住居ごとに、日付と「入れる条件」を付ける",
          paragraphs: [
            "空室は、探す人がいちばん知りたく、いちばん早く古くなる情報です。今回読んだ介護施設向けのAI検索対策の記事では、空きの段階と最終更新日を並べるよう勧めたものは1本だけでした。障害者グループホームの検索サイトでも、一覧に空室の表示はあるものの、物件ごとの日付は見当たらないものがありました。自社のサイトに日付つきの情報があれば、読む人は新しいほうを選べます。",
            "「空きあり」だけでなく、その部屋に入れる条件まで書きます。階段の有無、性別、定員がわかれば、相談支援専門員は電話の前に候補を絞れます。次の文面は、画像やPDFにせず、本文の文字としてそのまま使えます。",
          ],
          code: VACANCY_JA,
          after: [
            "満室のときもページを消さず、「満室（日付）」と次に空く見込み、体験や待機の受け付けを書きます。予定表を埋め込む方法だと、文字がページの本文に入らず、AIのクローラが読めないことがあります。文章でも同じ内容を書いてください。",
          ],
        },
        {
          heading: "見学と体験利用：入居と別のページにする",
          paragraphs: [
            `ガイドラインは、希望する人に見学や体験利用の機会を提供することが望ましいとしています。体験利用は、施設に入所している人や入院中の人だけでなく、家族と暮らしている人も使えます（[ガイドライン](${SRC.guideline})）。「親が元気なうちに試せるか」という質問に、はっきり「はい」と答えられる根拠になります。`,
            `横浜市の資料では、体験利用のときも本入居と同じように説明と契約が必要で、費用は利用日数で按分するなど適切な額にするとされています（[横浜市](${SRC.yokohama})）。ページには次の5つを書きます。`,
          ],
          list: [
            "受け付けている住居と、1回に泊まれる日数。",
            "申し込みから利用までの流れ。市区町村への手続きが必要なこと、相談支援専門員がいない場合の相談先。",
            "1泊あたりの家賃・食費・光熱水費の計算のしかた。",
            "体験のときの夜間の体制と、服薬や発作などを事前に伝える方法。",
            "体験のあと、入居を決める時期と、断ってもよいこと。",
          ],
        },
        {
          heading: "夜間の体制と、受け入れの範囲を言い切る",
          paragraphs: [
            "「24時間サポート」は、AIにも家族にも伝わり方が大きくぶれる言葉です。住居に職員が起きている夜勤、泊まり込む宿直、複数の住居を回る巡回、電話での連絡体制は、それぞれ違います。住居ごとに、何時から何時まで、誰が、どこにいるかを書きます。",
            "受け入れの範囲も同じです。「どなたでもご相談ください」の前に、いまの設備と職員で対応できることと、できないことを書きます。たとえば「車いすの方は住居Cの1階2室のみ」「たんの吸引には対応していません」「服薬は声かけと確認まで」のような文です。できないことを書くと問い合わせが減るように見えますが、合わない入居を防ぎ、条件つきの質問に正確に答える材料になります。障害の名前だけで断る書き方は避け、面談で一緒に確かめることを添えます。",
          ],
        },
        {
          heading: "公表が必要な資料を、サイトの強みに変える",
          paragraphs: [
            `グループホームには、外の目を入れるための地域連携推進会議があります。2025年度から開催が義務になり、おおむね年1回以上の会議と、構成員がおおむね年1回以上住居を見学する機会が必要です。記録を作って公表する必要もあり、方法の例にはホームページへの掲載が挙がっています（[栃木県](${SRC.tochigi})、[広島市](${SRC.hiroshima})）。`,
            "この記録は、宣伝ではない事実が書かれた、ほかの事業所のサイトには載っていない文章です。PDFを置くだけでなく、開催日、参加した人の立場（氏名は不要）、出た意見、そのあと変えたことを、本文に短く書きます。利用者が特定される内容は外します。",
            `もう1つが障害福祉サービス等情報公表制度です。事業者は年1回報告することになっており（[WAM NET、2026年5月](${SRC.wamMail})）、共同生活援助で報告がない場合は、所定単位数の10%が減算されます（[岐阜県](${SRC.gifu})）。報告する時期に合わせて、サイト、Googleビジネスプロフィール、検索サイトの掲載情報も、名称・電話番号・定員・類型をそろえます。`,
          ],
        },
        {
          heading: "住所・写真・利用者の声：暮らしの場として守る",
          list: [
            "住居は利用者の自宅です。サイトでは事業所の所在地を詳しく書き、住居は「○○市△△地区、駅から徒歩10分」までにする方法があります。番地まで載せるかは、利用者と家族の意向を確かめて決めます。",
            `ホームページや会報に利用者の写真や氏名を載せるには、本人や家族の許諾が必要です（[ガイドライン](${SRC.guideline})）。許諾を得た日と使う場所を記録し、退居したときに外す手順も決めます。`,
            "部屋の写真には、広さ、階、設備、撮影した月を文章で添えます。空室の写真を使い、いま住んでいる人の部屋や表札、予定表は写さないようにします。",
            "実在しない利用者の声や、生成AIで作った「入居者」の写真は使いません。作った例を載せるなら、例だと書きます。",
            "「必ず自立できる」「障害が改善する」のような結果の約束はしません。",
          ],
        },
        {
          heading: "構造化データ：事業所をLocalBusiness、共同生活援助をServiceで表す",
          paragraphs: [
            `schema.orgに、障害者グループホームを表す専用の型は見当たりません。事業所をLocalBusiness、共同生活援助をServiceとして出し、providerでつなぐ形が無理のない方法です。Googleのローカルビジネスの構造化データでは、nameとaddressが必須です（[Google](${SRC.googleLocal})）。addressには事業所の住所を入れ、住居の番地を出す必要はありません。`,
            "空室や家賃は変わりやすいので、構造化データには入れず、更新日のある本文に書きます。次の例の○○と0の部分を、自分の事業所の情報に置き換えてください。",
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・Slim SEOはそのまま使えます。0.9.1からは、SEO SIMPLE PACKやVK All in One Expansion Unitとも、構造化データを重複させずに併用できます。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていればLocalBusinessとして出力されます。",
            "名称・住所・電話番号を、情報公表の報告内容と同じ表記で入れます。住所は住居ではなく事業所のものにします。説明の1文目に「障害のある人のためのグループホーム（共同生活援助）」と類型を書きます。",
            "「共同生活援助（介護サービス包括型）」「体験利用」「短期入所」など、実際に行っているものだけをサービスに登録します。",
            "固定ページを「費用」「空室」「体験利用」「住居の紹介（住居ごと）」「夜間の体制と受け入れの範囲」「地域連携推進会議の記録」に分けます。空室のページは、更新する人と曜日を決めます。",
            "よくある質問を登録し、費用のページなどにNurevo FAQブロック（または[nurevo_faq]ショートコード）を置きます。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、足りない項目を埋めます。外からの見え方は[無料のAI可読性チェック](/check)で確かめます。",
          ],
          after: [
            "SEOプラグインを使っている場合、Nurevo AEOは2つ目の構造化データを出さず、足りない住所・電話番号・営業時間を既存のデータに足します。くわしくは[SEOプラグインに店舗情報を追加する方法](/guide/local-business-schema-seo-plugins)をご覧ください。上のJSON-LDの例は、プラグインを使わないサイト向けです。両方を入れると重複します。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "最初の文に、障害のある人のグループホームであること、地域、類型がある。",
            "費用が、家賃・食材料費・光熱水費・日用品費・利用者負担に分かれている。",
            "課税世帯の上限が37,200円になっていて、9,300円の表を写していない。",
            "補足給付の対象（生活保護・低所得）と上限の月1万円が書かれている。",
            "入院・外泊の日の減額と、精算の時期が書かれている。",
            "空室は住居ごとに、日付・性別・定員・階段の有無つきで、文字で書かれている。",
            "体験利用のページに、日数・費用の計算・手続きがある。",
            "夜間の体制が、夜勤・宿直・巡回・電話のどれかわかる。",
            "地域連携推進会議の開催日と、出た意見への対応が本文で読める。",
            "写真と氏名は許諾の記録があり、住居の番地の扱いを利用者と決めてある。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "「○○市 障害者グループホーム 女性 空き」「○○市 グループホーム 体験利用 家族と同居」「日中サービス支援型 ○○市」のように、地域と条件を組み合わせた質問を5〜10個作り、月に1回、ChatGPTやPerplexityに聞きます。名前が出たかだけでなく、認知症のグループホームと混同されていないか、費用の上限と空室の日付が合っているかも記録します。間違いがあれば、回答の出典を開き、自社の古いページか、外の掲載情報かを見分けて直します。問い合わせの電話で「何を見て知りましたか」と聞くことも続けます。",
            "Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業所の名前は含めません）をPerplexityに投げ、名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるものです。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "障害者グループホームのAI検索対策は、何から始めればいいですか？", a: "トップページの1文目に「障害のある人のためのグループホーム（共同生活援助）」と地域・類型を書き、費用の内訳と、日付つきの空室を本文の文字で載せることからです。そのあと、名称・住所・電話番号を構造化データや外の掲載情報とそろえます。" },
        { q: "グループホームの利用者負担の上限は9,300円ですか？", a: `いいえ。グループホームの利用者は、市町村民税の課税世帯の場合「一般2」になり、上限は月37,200円です。生活保護と市町村民税非課税の世帯は0円です。家賃や食材料費は別にかかります。[厚生労働省：障害者の利用者負担](${SRC.futan})` },
        { q: "家賃の助成は誰が受けられますか？", a: "国の制度の補足給付は、生活保護または市町村民税非課税の世帯のグループホーム利用者が対象で、1人月1万円が上限です。家賃が1万円未満なら実費です。市区町村独自の助成があるかは、窓口で確かめてください。" },
        { q: "満室のときも、空室のページは必要ですか？", a: "残すことをおすすめします。「満室（日付）」、次に空く見込み、見学・体験・待機の受け付けを書いておくと、AIや検索サイトに残った古い「空きあり」と見分けられます。" },
        { q: "住居の住所は公開しなければいけませんか？", a: "構造化データとサイトには、事業所の所在地を書けば十分に役立ちます。住居は利用者の自宅なので、市区町村や地区までにとどめる方法があります。指定や情報公表の手続きで必要な届け出は、自治体の案内に従ってください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。住所・連絡先・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコアは無料プランで使えます。有料プランは、常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すれば、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、事業所の事実を正しく読める状態にして、出ているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事業所のサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unitはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・協賛関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Disability Group Homes: Costs and Vacancies | Nurevo",
      description: "How a disability group home gets costs, dated vacancies, trial stays and night staffing read correctly by AI search, with a vacancy template and WordPress steps.",
      h1: "AI search for disability group homes: getting costs, vacancies, trial stays and night staffing read correctly",
      lead: "For a group home for people with disabilities, AI search optimization (AEO) starts with two things: split the monthly cost into rent, food, utilities, daily goods and the service charge, and put a date on every vacancy. In Japan there is also a trap in the cost figures. The 9,300 yen monthly cap shown in general tables of disability service charges does not apply to group home residents. If their household pays municipal tax, the cap is 37,200 yen. Copy the general table and both AI and families will get the wrong amount.",
      intro: [
        "Written December 16, 2026 (JST). The Japanese ministry, prefecture and city documents cited here were checked that day. The rules described are those for kyodo seikatsu enjo (共同生活援助), Japan's group home service for people with disabilities. If you run supported living or group homes in another country, the page structure, vacancy template and checks still apply, but replace the cost rules with your own funding scheme's.",
        "AI answers change from day to day and with the wording of the question. These steps make your facts readable. They do not guarantee that you appear in an answer or rank higher.",
      ],
      sections: [
        {
          heading: "Say which kind of group home you are in the first line",
          paragraphs: [
            `In Japan, "group home" names two different services: [homes for people with disabilities](${SRC.wam}) and [homes for people with dementia](${SRC.dementia}). Elsewhere the phrase is just as loose. A page that says only "Sunny Group Home, a family atmosphere" can be mistaken for either one, by AI and by families.`,
            "Make the first sentence carry the people you serve, the area, the official service name and the type: \"We run group homes for people with disabilities in Example City (kyodo seikatsu enjo, in-house care type).\" Then explain the type through your own staffing.",
          ],
          table: {
            head: ["Type in Japan", "What the system says", "What to write on your page"],
            rows: [
              ["In-house care (介護サービス包括型)", "The provider's own staff also give personal care", "The care you can give, the hours staff are present, and whether nights are awake, sleep-in or by patrol"],
              ["Day and night support (日中サービス支援型)", "At least one staff member on duty day and night; runs short stays as well", "A day in the life of someone who stays home in the daytime; how to book a short stay"],
              ["External care (外部サービス利用型)", "Personal care is contracted to an outside home-care office", "Who does what, and what happens when someone starts to need care"],
            ],
          },
          after: [
            `Sources for the types: a [ministry working paper from October 2023](${SRC.types}) and the [operating and support guideline of February 2026](${SRC.guideline}). In April 2026 Japan had 221,489 group home residents: 183,051 in the in-house type, 25,073 in the day and night type and 13,365 in the external care type ([Ministry of Health, Labour and Welfare, November 2026](${SRC.users})). An AI answer is likely to assume the majority type, so the other two have the most to gain from saying what they are.`,
          ],
        },
        {
          heading: "What residents, families and care coordinators ask AI",
          paragraphs: [
            "The question changes with the person asking. Rather than answering everything on one page, decide which page answers which question.",
          ],
          table: {
            head: ["Who asks", "Example question", "Page that answers it"],
            rows: [
              ["The person", "\"Is there a group home where I can practise living alone?\" \"Can I use my phone and games when I like?\"", "House rules; satellite flats and support to move out"],
              ["Family", "\"Which group homes can you afford on a disability pension?\" \"Can my son try a few nights while we are still healthy?\"", "Cost breakdown; trial stays"],
              ["Care coordinator", "\"Group home in Example City with a vacancy for a woman who uses a wheelchair, support level 5\"", "Facilities and vacancies for each home"],
              ["Hospital or facility staff", "\"Somewhere to move to after discharge that will watch over medication\"", "Night staffing; links with medical providers"],
            ],
          },
          after: [
            `Google says there is no special structured data and no extra requirement for appearing in AI Overviews or AI Mode, and that ordinary SEO fundamentals apply ([AI features and your website](${SRC.googleAi})). The core of the work is having pages that answer these layered questions in plain text.`,
          ],
        },
        {
          heading: "Costs: five parts, plus the group home exception",
          paragraphs: [
            "A single figure such as \"from 60,000 yen a month\" does not say what is included. Split it by what the money is for.",
          ],
          table: {
            head: ["Cost", "What the rules say", "How to write it"],
            rows: [
              ["Rent", `People on public assistance or in households exempt from municipal tax get a rent subsidy of up to 10,000 yen a month, or the actual rent if it is lower ([MHLW](${SRC.futan}))`, "The rent for each home, and the amount after the subsidy"],
              ["Food", `Money left over is returned or spent on later food costs. It cannot become the provider's income ([guideline](${SRC.guideline}))`, "Price per breakfast, lunch and dinner; what happens on days someone does not eat; when you settle up"],
              ["Utilities and daily goods", "Treated in the same way as food. Supplying daily goods to everyone and charging everyone a flat amount is not allowed (same guideline)", "Flat or actual cost, when you settle up, and what residents buy themselves"],
              ["Service charge", `0 yen for public assistance and tax-exempt households. For taxed households, group home residents fall in the top band, with a cap of 37,200 yen a month ([MHLW](${SRC.futan}), [Itabashi City, Tokyo](${SRC.itabashi}))`, "The cap, and the fact that for people aged 18 or over the household is the person and their spouse"],
              ["Personal spending", "Medical costs, phone, lunch at a day service and so on", "A list headed \"Not included in the monthly amount\""],
            ],
          },
          after: [
            "The fourth row is the one that goes wrong. The general table has a 9,300 yen band, but the ministry's note excludes group home residents from it. Check that your page was not copied from a day service.",
            "Add a worked example so readers can picture their own case. These numbers are invented to show the method and are not typical prices. Rent 45,000 yen, food 24,000, utilities 12,000 and daily goods 3,000 come to 84,000 yen. Someone in a tax-exempt household takes off the 10,000 yen subsidy and pays 74,000 yen, with no service charge. Someone in a taxed household gets no subsidy and pays 84,000 yen plus up to 37,200 yen, so at most 121,200 yen. Ask your city office whether there is a local subsidy before you write about one.",
            `Yokohama City tells providers to settle the money they collect from residents at least once a year ([Yokohama City, July 2026](${SRC.yokohama})). Say when you settle, and how you reduce charges for hospital stays and nights away. Families want to know this before they sign.`,
          ],
        },
        {
          heading: "Vacancies: by home, with a date and the conditions",
          paragraphs: [
            `A vacancy is what people most want to know and what goes out of date fastest. Of the Japanese guides on AI search for care homes that we read, only one advised showing a vacancy status with a last-updated date. One directory of disability group homes showed vacancies in its list but no date for each home. In Australia, the [NDIS finder for specialist disability accommodation](${SRC.ndis}) lets people filter by building type, design category, number of residents and price, and states that not all vacancies are advertised there. A dated page on your own site fills that gap.`,
            "Do not stop at \"vacancy available\". Give the conditions of that room. With stairs, gender and number of places, a care coordinator can shortlist before calling. Use the text below as page text, not as an image or a PDF.",
          ],
          code: VACANCY_EN,
          after: [
            "When you are full, keep the page. Write \"full\" with the date, when you next expect a room, and whether you take visits, trial stays or a waiting list. With an embedded calendar, the text may not be part of your page, and AI crawlers may not read it. Write the same information in sentences too.",
          ],
        },
        {
          heading: "Visits and trial stays: give them their own page",
          paragraphs: [
            `The Japanese guideline says it is desirable to offer visits and trial stays to people who want them. Trial stays are open to people living with their family, not only to those leaving a facility or hospital ([guideline](${SRC.guideline})). That lets you answer "can we try it while we are still healthy?" with a clear yes.`,
            `Yokohama City's guidance says a trial stay needs the same explanation and contract as moving in, and that charges should be a fair amount, for example pro rata by day ([Yokohama City](${SRC.yokohama})). Put these five things on the page.`,
          ],
          list: [
            "Which homes take trial stays, and how many nights at a time.",
            "The steps from request to stay, including the city office procedure, and who to ask if the person has no care coordinator.",
            "How rent, food and utilities are worked out per night.",
            "Night staffing during a trial, and how to tell you in advance about medication or seizures.",
            "When a decision about moving in is made, and that it is fine to say no.",
          ],
        },
        {
          heading: "Be exact about nights and about who you can support",
          paragraphs: [
            "\"24-hour support\" means very different things to different readers. Staff awake in the home, staff sleeping in, a patrol between several homes and a phone line are four different arrangements. For each home, write the hours, who is there and where they are.",
            "Do the same for the support you can give. Before \"please feel free to ask\", say what your building and staff can and cannot do now: \"Wheelchair users: the two ground-floor rooms in Home C only\", \"We cannot provide suctioning\", \"Medication: we remind and check\". This may look as if it will cost you enquiries. It prevents moves that do not work out, and it gives AI an accurate basis for questions with conditions. Do not turn people away by the name of a diagnosis alone. Add that you will go through their needs together at an interview.",
          ],
        },
        {
          heading: "Turn required publications into useful pages",
          paragraphs: [
            `Japanese group homes must hold a community liaison meeting (地域連携推進会議), which brings in outside eyes. It has been mandatory since fiscal 2025: a meeting about once a year or more, and a chance for members to visit the homes about once a year or more. Providers must keep a record and publish it, and posting it on a website is one of the methods named ([Tochigi Prefecture](${SRC.tochigi}), [Hiroshima City](${SRC.hiroshima})).`,
            "That record is factual, is not advertising and exists on no other provider's site. Do not leave it as a PDF only. Write a short version as text: the date, the roles of the people who attended (names are not needed), what they said and what you changed. Leave out anything that identifies a resident. Providers in other countries can do the same with inspection reports and resident council notes.",
            `The second source is the public information system for disability services. Providers report once a year ([WAM NET, May 2026](${SRC.wamMail})), and a group home that has not reported has 10% taken off its set units ([Gifu Prefecture](${SRC.gifu})). Use that date to bring your site, Google Business Profile and directory listings into line on name, phone number, capacity and type.`,
          ],
        },
        {
          heading: "Addresses, photos and stories: protect people's home",
          list: [
            "A group home is where people live. One option is to give the office address in full and describe each home only as \"△△ district, 10 minutes' walk from the station\". Decide whether to publish a street address after asking residents and families.",
            `In Japan, photos and names of residents on a website or newsletter need permission from the person or family ([guideline](${SRC.guideline})). Record the date and where each image is used, and have a step for taking it down when someone moves out.`,
            "Describe each room photo in text: size, floor, equipment and the month it was taken. Photograph empty rooms, and keep current residents' rooms, nameplates and schedules out of the picture.",
            "Do not use testimonials from people who do not exist, or AI-generated photos of \"residents\". If you show an invented example, say so.",
            "Do not promise results such as \"you will become independent\" or \"your condition will improve\".",
          ],
        },
        {
          heading: "Structured data: LocalBusiness for the office, Service for the support",
          paragraphs: [
            `We found no schema.org type made for disability group homes. A sound approach is to publish the office as LocalBusiness and the support as a Service, joined by provider. Google's local business structured data requires name and address ([Google](${SRC.googleLocal})). Use the office address; there is no need to publish the street address of each home.`,
            "Vacancies and rent change often, so keep them out of the structured data and in page text with an update date. Replace the example values below with your own.",
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up in WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO and Slim SEO keep working. From 0.9.1 it also runs alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard choose \"Other\". This sets no business type, and the plugin publishes LocalBusiness when an address, phone number or opening hours are filled in.",
            "Enter the name, address and phone number exactly as you reported them to the public system. Use the office address, not a home's. Start the description with \"group homes for people with disabilities\" and your type.",
            "Register only the services you actually run, such as group home support, trial stays or short stays.",
            "Make separate pages for costs, vacancies, trial stays, each home, night staffing and who you can support, and liaison meeting records. Name the person and the day for updating vacancies.",
            "Add your common questions, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on pages such as costs.",
            "Open /llms.txt and read it, then run the diagnosis on the AEO score screen and fill the gaps. See how your site looks from outside with the [free AI readability check](/check).",
          ],
          after: [
            "When an SEO plugin is active, Nurevo AEO does not output a second set of structured data. It adds the missing address, phone and opening hours to what is already there. See [adding business details to SEO plugins](/guide/local-business-schema-seo-plugins). The JSON-LD above is for sites without such a plugin. Using both would duplicate it.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The first sentence says the home is for people with disabilities, where it is and which type it is.",
            "Costs are split into rent, food, utilities, daily goods and the service charge.",
            "In Japan, the cap for taxed households is given as 37,200 yen, not copied from the 9,300 yen band.",
            "The rent subsidy is explained: who gets it, and the limit of 10,000 yen a month.",
            "Reductions for hospital stays and nights away, and the settlement date, are stated.",
            "Vacancies are in text, home by home, with date, gender, number of places and stairs.",
            "The trial stay page covers nights, how cost is worked out and the procedure.",
            "Night cover is stated as awake, sleep-in, patrol or phone.",
            "The date of the liaison meeting and your response to comments can be read as text.",
            "There is a permission record for photos and names, and residents had a say on publishing addresses.",
          ],
        },
        {
          heading: "Check whether AI names you, and whether it is right",
          paragraphs: [
            "Write 5 to 10 questions that combine area and conditions, such as \"disability group home in Example City with a vacancy for a woman\", \"group home trial stay while living with family\" or \"group home with staff day and night in Example City\". Ask ChatGPT and Perplexity once a month. Record more than whether you were named: note whether you were confused with a dementia home, and whether the cost cap and vacancy date were right. If something is wrong, open the source the answer cites and see whether it is an old page of yours or an outside listing, then fix that. Keep asking callers how they found you.",
            "On the Free and Standard plans, Nurevo AEO asks Perplexity three questions built from your business type and area (never your name) once a month and records whether you were named or your site cited. The Pro plan (from $99 a month) adds beta AI visibility measurement with competitors and trends, on Perplexity for now. Both look at samples, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a disability group home start with AI search?", a: "Start with the first sentence of your home page: say that you run group homes for people with disabilities, where, and which type. Then publish a cost breakdown and dated vacancies as text. After that, match your name, address and phone number across structured data and outside listings." },
        { q: "Is the monthly cap for group home residents in Japan 9,300 yen?", a: `No. Group home residents in households that pay municipal tax are in the top band, with a cap of 37,200 yen a month. Households on public assistance or exempt from municipal tax pay 0 yen. Rent and food are separate. [MHLW: user charges for people with disabilities](${SRC.futan})` },
        { q: "Who can get the rent subsidy in Japan?", a: "The national subsidy is for group home residents on public assistance or in households exempt from municipal tax. It is up to 10,000 yen a month per person, or the actual rent if that is lower. Ask the city office whether there is a local subsidy as well." },
        { q: "Do we need a vacancy page when we are full?", a: "We recommend keeping it. \"Full\" with a date, the next expected room and whether you take visits, trials or a waiting list lets readers tell your page from an old \"vacancy\" notice left on a directory or in an AI answer." },
        { q: "Do we have to publish the address of each home?", a: "For your site and structured data, the office address does the job. Each home is someone's residence, so you can stop at the city or district. Follow your authority's guidance on what must be filed for designation and the public system." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for address, contact details, services and FAQ, plus llms.txt, AI crawler settings and the AEO score, are on the free plan. Paid plans add the always-current rule set (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will ChatGPT be sure to recommend us?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is make your facts readable and keep checking whether you appear." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your group home's site",
        body: "The free check needs no sign-up and shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This article is not legal advice.",
    },
  },
};
