// Content page: AI search (AEO) for 就労継続支援（A型・B型）・就労移行支援
// (employment support services for people with disabilities in Japan).
// Industry page.
//
// Written 2026-12-15 (JST). Every claim about Nurevo AEO is one the plugin's
// readme makes (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt,
// 0.9.2) or the setup wizard (includes/setup-wizard.php: the "Other" card sets
// no type, so the plugin publishes LocalBusiness when an address, phone or
// hours are set). Pro measurement runs on Perplexity.
//
// Outside facts, checked 2026-12-15 on the primary pages linked in the copy:
// - MHLW 障害者の利用者負担 (hutan1): monthly caps for 障害福祉サービス:
//   生活保護 0 / 低所得（市町村民税非課税）0 / 一般1（所得割16万円未満、収入概ね670万円以下）
//   9,300 / 一般2 37,200 yen. For 18+ (except 18-19 in residential facilities) the
//   household is the person and their spouse.
// - Hiroshima City (2025-10-01): 就労選択支援 starts 2025-10-01. New B型 users
//   from 2025-10 in principle use it first (exempt: 50+, 障害基礎年金1級, people with
//   work experience who find general employment hard due to age/strength).
//   New A型 users from 2027-04 (令和9年4月) in principle. 就労移行支援: new users as
//   they wish; renewals beyond the standard period from 2027-04 in principle.
// - Sendai City (updated 2026-07-01): 就労移行支援 標準利用期間 原則2年間; same caps.
// - Osaka Prefecture (updated 2026-04-10) and Kobe City (updated 2026-09-30):
//   就労継続支援A型 must publish the スコア（自己評価結果等） on the internet,
//   in principle in April, and notify the authority; 自己評価未公表減算 = 100分の85
//   (15%) of 所定単位数; Kobe: offices in their first year (first two if designated
//   mid-year) need not publish; basis 障発0331第28号 (last revised 2025-03-31).
// - MHLW 令和6年度工賃（賃金）の実績: B型 average monthly 工賃 24,141 yen
//   (R5 22,649), A型 average monthly 賃金 91,451 yen (R5 86,752).
// - Osaka Prefecture 情報公表制度 page (checked 2026-12-14 for
//   child-development-support-ai-search): reporting to the 障害福祉サービス等情報
//   公表システム is a legal duty; searchable by map, name, address, service area.
// - Google's "AI features and your website" and local business pages: as checked
//   for nursing-care-facility-ai-search (2026-11-14). No new Google claim here.
// Re-check these when you update the page, and update the date with them.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleLocal: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  mhlwFutan: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/shougaishahukushi/service/hutan1.html",
  hiroshimaSentaku: "https://www.city.hiroshima.lg.jp/living/fukushi-kaigo/1014921/1006099/1025774/1025776/1042840.html",
  sendaiIkou: "https://www.city.sendai.jp/shogai-sanka/syurou_syurouikou.html",
  osakaScore: "https://www.pref.osaka.lg.jp/jigyoshido/jiritu_top/syuurou_sukoa_kouhyo.html",
  kobeScore: "https://www.city.kobe.lg.jp/a20315/syuu-a/score_r8.html",
  mhlwKouchin: "https://www.mhlw.go.jp/content/12200000/001637154.pdf",
  osakaKouhyou: "https://www.pref.osaka.lg.jp/jigyoshido/jiritu_top/jyouhoukouhyou.html",
  localBusiness: "https://schema.org/LocalBusiness",
};

export default {
  slug: "employment-support-office-ai-search",
  targetQueries: [
    "vocational support center for people with disabilities AI search",
    "employment support service ChatGPT visibility",
    "sheltered workshop website what to publish",
    "就労継続支援B型 AI検索対策",
    "就労移行支援 ChatGPT 表示",
    "就労継続支援 ホームページ 集客",
  ],
  related: ["nursing-care-facility-ai-search", "faq-page-ai-search", "measure-ai-visibility", "appear-in-chatgpt", "local-business-schema-seo-plugins"],
  locales: {
    ja: {
      title: "就労継続支援（A型・B型）・就労移行支援のAI検索対策 | Nurevo",
      description: "就労継続支援・就労移行支援のAI検索対策は、サービスの種類、工賃・賃金、作業内容、利用料の上限、就労選択支援、A型のスコア公表を本文で正確に書くこと。手順を解説。",
      h1: "就労継続支援（A型・B型）・就労移行支援のAI検索対策：工賃・作業内容・利用料・就労選択支援をAIに正しく読ませる手順",
      lead: "就労継続支援（A型・B型）と就労移行支援のAI検索対策の中心は、利用を考える本人・家族・相談支援専門員がAIに聞く「どんな作業をするのか」「工賃はいくらか」「利用料はかかるか」「何年通えるか」「いまから使えるか」に、ページ本文で条件と数字を書いて答えることです。2025年10月に始まった就労選択支援で、B型を新しく使うときの流れが変わりました。また、A型にはスコア（自己評価結果等）をインターネットで公表する決まりがあります。こうした制度の事実を、自分の事業所に当てはめて正確に書くことが、AIに正しく読まれる近道になります。",
      intro: [
        "作成日：2026年12月15日（JST）。厚生労働省・自治体のページは同日に確認しました。制度の細かい運用は、事業所を指定した自治体ごとに違うことがあります。必ず自分の事業所の指定権者の案内で確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事業所の事実を正しく読める状態をつくるものです。AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "利用を考える人は、AIに何を聞くか",
          paragraphs: [
            "就労系の障害福祉サービスを探すのは、本人、家族、そして支援の計画をつくる相談支援専門員です。AIへの質問は「◯◯市のB型でパソコン作業ができるところ」「工賃が高いB型」「週3日から通える就労移行支援」「精神障害のある人が多く通うA型」「就労移行支援は何年使えるか」「B型を使うには何が必要か」のように、地域・作業内容・お金・通い方・制度の手続きが重なったものになりがちです。",
            "制度の質問（「A型とB型の違いは？」など）には、AIは厚生労働省や自治体のページを使って答えることが多いはずです。事業所のページが答えの材料になるのは、条件つきの質問で「この事業所はその条件を満たす」と文字で読み取れるときです。「一人ひとりに合った働き方を」だけで作業の中身がない、工賃は「お問い合わせください」だけ、というページは、条件つきの質問に使いにくくなります。",
            `Googleは、AI OverviewsやAI Modeに出るための追加の要件や特別な構造化データはなく、通常のSEOの基本が大切だとしています。[Google：AI features and your website](${SRC.googleAi})。この業種のAI検索対策も、裏技ではなく、利用を判断するための事実を正確に書くことが本体です。`,
          ],
        },
        {
          heading: "上位の記事に足りないこと",
          paragraphs: [
            "「就労継続支援B型 集客」「就労移行支援 集客」で上位に出る記事を読むと、ホームページ・MEO・SNS・広告・相談支援事業所への営業・見学会といった集客の手段はよく整理されています。AI検索（LLMO）を扱う記事もあり、A型とB型の違いや工賃の全国平均、就労選択支援にまで触れたものもありました。一方で、構造化データの具体的な出し方、WordPressでの設定、A型のスコア公表を自社サイトでどう生かすか、AIに出ているかの測り方を手順として書いた記事は見つかりませんでした。英語圏の障害者支援・リハビリ施設向けの記事も、地域SEOと口コミが中心で、利用者の写真の扱いや構造化データには触れていないものがほとんどでした。",
            "この記事では、制度で決まっている事実と、事業所ごとに違う事実を分け、後者を「AIが読める事業所の説明」として書く順番で整理します。",
          ],
        },
        {
          heading: "3つのサービスの違いを、自分の事業所の言葉で書く",
          paragraphs: [
            "AIが事業所を取り違えやすいのは、サービスの種類です。「就労支援事業所」「障がい者就労施設」だけでは、A型・B型・就労移行支援のどれかがわかりません。ページの冒頭で、正式な名前で書きます。多機能型なら、組み合わせと定員を分けて書きます。",
          ],
          table: {
            head: ["サービス", "事業所のページで書くこと", "制度の事実（出典）"],
            rows: [
              ["就労継続支援B型", "作業の種類、1日の時間・週の日数の目安、工賃の平均額（月額・時間額）と計算の期間、新しく使うときの就労選択支援の案内", `令和6年度の全国平均工賃は月額24,141円（[厚生労働省](${SRC.mhlwKouchin})）。2025年10月以降、新しくB型を使う人は原則として就労選択支援を先に使う（[広島市](${SRC.hiroshimaSentaku})）`],
              ["就労継続支援A型", "仕事の内容、勤務時間、賃金の平均額と計算の期間、スコアの公表ページへのリンク", `令和6年度の全国平均賃金は月額91,451円（[厚生労働省](${SRC.mhlwKouchin})）。スコアを公表していないと所定単位数の100分の85で算定（[大阪府](${SRC.osakaScore})）`],
              ["就労移行支援", "訓練の内容、就職先の業種、就職者数と分母・期間、就職後の定着の支援", `標準利用期間は原則2年間（[仙台市](${SRC.sendaiIkou})）`],
            ],
          },
          after: [
            "全国平均の数字は、制度の説明として引用するものです。自分の事業所の工賃・賃金は、全国平均と並べて「高い」と書くのではなく、実際の金額と計算した期間（例：2025年4月〜2026年3月の月額平均）をそのまま書きます。",
          ],
        },
        {
          heading: "公開しておきたい事実と、書き方",
          table: {
            head: ["事実", "ページ本文での書き方", "注意点"],
            rows: [
              ["作業内容", "「軽作業（部品の袋詰め）」「パソコン入力」「カフェでの調理と接客」「農作業」のように、具体的に", "季節によって変わる作業は、その旨と時期を書く"],
              ["工賃・賃金", "月額の平均と時間額の平均、計算した年度、支払日", "最高額だけを書かない。分母（何人の平均か）を書く"],
              ["通い方", "開所日と時間、週何日・1日何時間から通えるか、休憩・昼食", "短い時間から始められるなら、その条件も書く"],
              ["送迎", "送迎する範囲（市区町村・駅名）と時間", "「送迎あり」だけにせず、範囲外の扱いも書く"],
              ["対象と受け入れ", "受け入れている障害の種類、手帳がなくても相談できるか、受給者証の手続きの流れ", "診断名だけを並べて言い切らない。面談で判断することも書く"],
              ["利用料", "原則1割負担と、月の上限額（0円・9,300円・37,200円）が世帯の所得で決まること、昼食代などの実費", "「無料」と言い切らない。上限額は公的な出典にリンク"],
              ["就職の実績（就労移行）", "就職者数・期間・分母、主な業種、就職後の定着の支援", "割合だけ、期間なし、分母なしの数字は書かない"],
              ["空き状況・見学", "定員の空きの有無とその更新日、見学・体験の申し込み方法", "更新日のない「空きあり」は古い情報と区別できない"],
            ],
          },
          after: [
            "作業の写真は、利用者が特定できない撮り方（手元・作業物）を基本にし、顔が写るものは本人の同意を確かめたものだけにします。AIは写真から作業の中身を読み取りにくいので、写真には必ず文章の説明を添えます。",
          ],
        },
        {
          heading: "就労選択支援：B型の入口が変わったことをページに反映する",
          paragraphs: [
            `2025年10月1日から、障害福祉サービスに「就労選択支援」が加わりました。本人の強みや課題を一緒に整理し、働き方の進路を選ぶのを助けるサービスです。広島市の案内では、2025年10月以降に新しく就労継続支援B型を使う意向がある人は、あらかじめ就労選択支援を使うことになります（50歳以上の人、障害基礎年金1級を受けている人などは対象外）。A型を新しく使う人は2027年4月から、就労移行支援で標準利用期間を超えて更新する人も2027年4月から、原則として利用する流れになります。[広島市：就労選択支援について](${SRC.hiroshimaSentaku})`,
            "AIに「B型を使うには何が必要？」と聞かれたとき、事業所のページの「見学→体験→契約」という古い流れの説明が答えの材料になると、手続きを誤って伝えるおそれがあります。利用までの流れのページに、就労選択支援の段階を入れ、詳しい手続きは市区町村の窓口で確かめるよう書いておきます。自分の事業所が就労選択支援も行っているなら、そのことも別のサービスとして書きます。",
          ],
        },
        {
          heading: "A型のスコア公表：義務のページを、AIが読める説明にする",
          paragraphs: [
            `就労継続支援A型の事業所は、スコア方式で評価した自己評価結果等を、原則として毎年4月中にインターネット等で公表し、指定権者に届け出ることになっています。公表していない場合は「自己評価未公表減算」として所定単位数の100分の85で算定されます。[大阪府：スコアの公表](${SRC.osakaScore})。神戸市の案内では、指定を受けて1年目（年度の途中の指定なら2年目まで）の事業所は、スコアを出せないため公表は不要とされています。[神戸市：令和8年度のスコア表の公表](${SRC.kobeScore})`,
            "スコアの様式をPDFで1つ置くだけでは、AIにも利用者にも中身が伝わりにくくなります。公表ページに、合計点と項目ごとの点数、評価の年度、公表日を本文でも書き、様式のPDFにもリンクします。点数の高い項目だけを抜き出したり、前年の点数を今年のものとして残したりしないでください。",
          ],
        },
        {
          heading: "利用料の書き方：上限額を正確に",
          paragraphs: [
            `障害福祉サービスの利用者負担は、原則としてサービスにかかった費用の1割で、世帯の所得に応じて月の上限額が決まっています。生活保護世帯と市町村民税非課税世帯は0円、市町村民税の所得割が16万円未満の世帯（収入がおおむね670万円以下）は9,300円、それ以外は37,200円です。18歳以上の人の「世帯」は、本人とその配偶者で数えます。[厚生労働省：障害者の利用者負担](${SRC.mhlwFutan})`,
            "AIに「B型の利用料はいくら？」と聞かれたとき、事業所のページに「無料で通えます」とだけ書いてあると、誤った答えの材料になりかねません。「上限額は世帯の所得で決まります（0円・9,300円・37,200円）」「昼食は1食◯円です」のように、条件と実費を分けて書きます。",
          ],
        },
        {
          heading: "公的な情報とサイトの事実をそろえる",
          paragraphs: [
            `事業所の情報は、障害福祉サービス等情報公表システム（WAM NET）にも載っています。地図・名称・所在地・サービス提供地域などで全国の事業所を検索できる仕組みで、事業者には都道府県等に報告する法律上の義務があります。[大阪府：障がい福祉サービス等情報公表制度](${SRC.osakaKouhyou})`,
            "AIは、公表システム・自治体の事業所一覧・ポータルサイト・Googleビジネスプロフィール・自社サイトなど、複数の場所の情報を組み合わせて答えることがあります。事業所名の表記、住所、電話番号、開所時間、定員、サービスの種類が場所によって違うと、古い情報が答えに使われるおそれがあります。公表システムの更新やA型のスコアの公表と同じ時期に、サイトとGoogleビジネスプロフィールも見直す、と決めておくと漏れが減ります。",
          ],
        },
        {
          heading: "企業や自治体に向けたページは分ける",
          paragraphs: [
            "B型やA型の事業所には、利用者を探す人のほかに、仕事を頼みたい企業や、商品を買いたい人も来ます。「部品の袋詰めを請け負える事業所」「自治体の優先調達で発注できる事業所」のような質問に答えるには、受けられる作業・量・納期・品質の管理・見積もりの方法を、利用者向けのページとは別のページに書きます。1つのページに両方を混ぜると、AIがどちらの質問の答えにも使いにくくなります。",
          ],
        },
        {
          heading: "書かないこと・載せないこと",
          list: [
            "「必ず就職できる」「◯か月で一般就労」のような、結果を約束する言い方。",
            "分母や期間のない就職率、最高額だけの工賃。",
            "本人の同意を確かめていない利用者の写真・名前・体験談。実在しない利用者の声。",
            "他の事業所を名指しで比べたり、劣っているように書いたりすること。",
            "「利用料無料」と条件なしで言い切ること。",
          ],
          after: [
            "AIは、サイトに書かれた言葉をそのまま要約に使うことがあります。誇張した表現は、そのまま誤解を広げる材料になります。表現の規制や個人情報の扱いは、指定権者のガイドラインや専門家の助言で確かめてください。",
          ],
        },
        {
          heading: "構造化データ：就労系の障害福祉サービスを表す専用の型はない",
          paragraphs: [
            `schema.orgには、就労継続支援や就労移行支援を表す専用の型がありません。事業所は[LocalBusiness](${SRC.localBusiness})として名前・住所・電話・開所時間・URLを出し、A型・B型・就労移行支援はサービスとして紐づけ、作業内容や工賃などの詳しい中身は本文に書くのが安全です。Googleのローカルビジネスの構造化データでは、nameとaddressが必須です。[Google：ローカルビジネスの構造化データ](${SRC.googleLocal})`,
            "工賃・空き状況のように変わりやすい数字は、構造化データに入れる決まった場所もないため、本文の表で計算した期間・更新日と一緒に書くのが現実的です。",
          ],
        },
        {
          heading: "WordPressの事業所サイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・Slim SEOはそのまま使えます。0.9.1からはSEO SIMPLE PACKやVK All in One Expansion Unitとも、構造化データを重複させずに併用できます。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていればLocalBusinessとして出力されます。事業所名・住所・電話番号・説明を、公表システムの登録内容と同じ表記で確認します。空欄の項目だけが既存の設定から補われ、入力済みの値は上書きされません。",
            "設定画面で、就労継続支援B型・A型・就労移行支援・就労選択支援など、提供しているサービスを登録し、よく聞かれる質問をFAQに入れます。FAQは、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を置いたページのFAQPageに追加されます。",
            "「作業内容と工賃」「利用までの流れ（就労選択支援を含む）」「利用料」「A型のスコア」「空き状況（更新日つき）」を固定ページの本文に書き、届出済みのPDFにもリンクします。企業向けの受注のページは別に作ります。",
            "AEOスコアの画面で診断を実行し、不足をワンクリック修正で直します。外からどう見えるかは[無料のAI可読性チェック](/check)で確かめます。",
          ],
          after: [
            "SEOプラグインと一緒に使う場合、Nurevo AEOは2つ目の構造化データを出さず、SEOプラグインのグラフに足りない住所・電話番号・営業時間だけを足します。詳しくは[Yoast・Rank Math・AIOSEOに店舗情報を追加する方法](/guide/local-business-schema-seo-plugins)をご覧ください。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "サービスの種類（A型・B型・就労移行支援・多機能型）と定員が、正式な名前で書かれている。",
            "作業内容が具体的に書かれ、写真には文章の説明がある。",
            "工賃・賃金は、平均額・時間額・計算した期間・分母が書かれている。",
            "開所日・時間、通える日数と時間の目安、送迎の範囲が書かれている。",
            "利用までの流れに、就労選択支援の段階が入っている（B型の新規利用）。",
            "A型なら、今年度のスコアが本文とPDFで公表され、公表日が書かれている。",
            "就労移行支援なら、標準利用期間（原則2年）と、就職者数の分母・期間が書かれている。",
            "利用料は、1割負担・月の上限額・実費を分けて書き、公的な出典にリンクしている。",
            "事業所名・住所・電話番号・開所時間が、公表システム・Googleビジネスプロフィール・構造化データで一致している。",
            "利用者の写真・体験談は本人の同意を確かめたものだけで、結果を約束する言い方がない。",
          ],
        },
        {
          heading: "AIに出ているかを確かめる",
          paragraphs: [
            "整えたあとは、利用を考える人が聞きそうな質問を、地域・作業内容・工賃・通い方・サービスの種類の組み合わせで5〜10個つくり、ChatGPTやPerplexityに投げて、事業所が名前やURLで出るか、工賃や利用料が正しく書かれているかを記録します。AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。測り方の詳細は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
            "Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業所名は含めません）をPerplexityに投げ、回答に事業所の名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、AIの回答に事業所が出る割合を競合との比較・推移とあわせて見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。",
          ],
        },
      ],
      faqs: [
        { q: "就労継続支援B型のAI検索対策は、何から始めればいいですか？", a: "作業内容を具体的に書くことと、工賃の平均額・計算した期間、開所時間、送迎の範囲、利用料の上限額、利用までの流れ（就労選択支援を含む）を本文に書くことからです。そのうえで、事業所名・住所・電話番号を公表システム・Googleビジネスプロフィール・構造化データでそろえます。" },
        { q: "工賃が全国平均より低いと、書かないほうがいいですか？", a: "工賃は利用を考える人がよく比べる事実なので、実際の金額と計算した期間を書くのがおすすめです。あわせて、作業の内容、短い時間から通えること、体調に合わせた通い方など、工賃以外の判断材料も具体的に書きます。" },
        { q: "就労選択支援が始まって、B型の案内は何を変えればいいですか？", a: "2025年10月以降、新しくB型を使う人は原則として就労選択支援を先に使います（対象外の人もいます）。利用までの流れのページにその段階を入れ、詳しい手続きは市区町村の窓口で確かめるよう案内してください。" },
        { q: "A型のスコアはPDFで公表していれば十分ですか？", a: "公表の方法は指定権者の案内に従ってください。AIと利用者に読まれやすくするには、PDFに加えて、合計点・項目ごとの点数・評価の年度・公表日を本文にも書いておくのがおすすめです。" },
        { q: "構造化データの型は何を使えばいいですか？", a: "schema.orgには就労系の障害福祉サービスを表す専用の型がないため、LocalBusinessを使い、A型・B型・就労移行支援はサービスとして紐づけるのがおすすめです。工賃や空き状況は本文に書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。事業所の住所・連絡先・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラ設定、AEOスコアは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すればChatGPTに事業所が必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、AIが事業所の事実を正しく読める状態をつくり、出ているかを継続して確かめることです。" },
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
      title: "AEO for Disability Employment Support Services in Japan | Nurevo",
      description: "AEO for employment support services (就労継続支援 A/B, 就労移行支援): write your work, wages, fees, the new intake step and Type A scores as text, and match your schema.",
      h1: "AI search for disability employment support services: getting your work, wages, fees and intake steps read correctly",
      lead: "For an employment support service for people with disabilities in Japan, whether continuous employment support (就労継続支援, Type A or Type B) or employment transition support (就労移行支援), AI search optimization comes down to answering, in plain text on your pages, what people and their families and care coordinators ask AI: what work you do, what it pays, what it costs, how long they can attend, and whether they can start now. Since October 2025 a new service, employment choice support (就労選択支援), sits in front of new Type B users, and Type A offices must publish a yearly score online. Writing these facts as they apply to your own office is one of the most direct ways to be understood correctly by AI.",
      intro: [
        "Written December 15, 2026 (JST). The Ministry of Health, Labour and Welfare and the city and prefectural pages cited here were checked the same day. Local rules differ between the authorities that designate each office, so always check your own authority's guidance. The approach of writing verifiable facts as text applies to disability service providers anywhere.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that you appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "What people ask AI when they look for a service",
          paragraphs: [
            "The people looking for these services are the person themselves, their family, and the care coordinator (相談支援専門員) who writes their service plan. Their questions combine several conditions: \"a Type B service in my city where I can do computer work\", \"a Type B service that pays well\", \"employment transition support I can attend three days a week\", \"how many years can I use employment transition support\", \"what do I need to start Type B\".",
            "For questions about the system itself, such as the difference between Type A and Type B, AI will mostly draw on ministry and city pages. Your pages become material for an answer when a question has conditions and AI can read that you meet them. A page that says only \"a way of working that suits each person\" with no description of the work, or \"please contact us\" about wages, is hard to use in such an answer.",
            `Google says there are no extra requirements or special structured data for appearing in AI Overviews or AI Mode, and that the usual SEO fundamentals apply. [Google: AI features and your website](${SRC.googleAi}). For these services, too, the work is not a trick: it is writing down, accurately, the facts people use to decide.`,
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            "The Japanese guides that rank for attracting users to Type B or transition services cover the channels well: the website, local map listings, social media, ads, visits to care coordinators and open days. One guide on AI search even covers the Type A and Type B difference, national average wages and the new employment choice support. None of the guides we read set out, step by step, how to publish structured data, what to set in WordPress, how to use the Type A score publication on your own site, or how to check whether you appear in AI answers. The English guides for disability and rehabilitation providers focus on local SEO and reviews, and most say nothing about consent for photos of participants or structured data.",
            "This guide separates the facts the system fixes from the facts that differ by office, and shows how to write the second kind as a description of your office that AI can read.",
          ],
        },
        {
          heading: "Name the service, in your own office's terms",
          paragraphs: [
            "The service type is what AI most easily gets wrong. \"Employment support office\" or \"workplace for people with disabilities\" alone does not say whether you are Type A, Type B or a transition service. Name it exactly at the top of the page. If you run several services, give each one with its capacity.",
          ],
          table: {
            head: ["Service", "What to write on your page", "System facts (source)"],
            rows: [
              ["Continuous employment support, Type B (就労継続支援B型)", "The kinds of work, typical hours and days, your average pay (monthly and hourly) and the period it covers, a note on employment choice support for new users", `National average monthly pay (工賃) in fiscal 2024: 24,141 yen ([MHLW](${SRC.mhlwKouchin})). From October 2025, new Type B users in principle use employment choice support first ([Hiroshima City](${SRC.hiroshimaSentaku}))`],
              ["Continuous employment support, Type A (就労継続支援A型)", "The work, working hours, average wages and the period they cover, a link to your published score", `National average monthly wage (賃金) in fiscal 2024: 91,451 yen ([MHLW](${SRC.mhlwKouchin})). An office that has not published its score is paid 85/100 of the set units ([Osaka Prefecture](${SRC.osakaScore}))`],
              ["Employment transition support (就労移行支援)", "The training, the industries people found jobs in, the number hired with the denominator and period, support after hiring", `Standard period of use: two years in principle ([Sendai City](${SRC.sendaiIkou}))`],
            ],
          },
          after: [
            "National averages are for explaining the system. For your own office, do not write \"above average\"; write the actual amount and the period it was calculated over (for example, the monthly average from April 2025 to March 2026).",
          ],
        },
        {
          heading: "The facts to publish, and how to write them",
          table: {
            head: ["Fact", "How to write it on the page", "Watch out for"],
            rows: [
              ["The work", "Concrete tasks: \"light assembly (bagging parts)\", \"data entry\", \"cooking and serving in our café\", \"farm work\"", "If work changes with the season, say so and when"],
              ["Pay", "Average monthly and hourly pay, the fiscal year it covers, payday", "Do not give only the highest figure. Say how many people the average covers"],
              ["Attendance", "Opening days and hours, the minimum days per week and hours per day, breaks and lunch", "If people can start with short hours, give the conditions"],
              ["Transport", "The area you cover (towns, stations) and the times", "Do not stop at \"transport available\"; say what happens outside the area"],
              ["Who you serve", "The disabilities you accept, whether people without a disability certificate can ask, how the recipient certificate (受給者証) process works", "Do not list diagnoses as hard rules; say that you decide in an interview"],
              ["Fees", "In principle 10% of the cost, with a monthly cap set by household income (0, 9,300 or 37,200 yen), plus actual costs such as lunch", "Do not just say \"free\". Link the caps to an official source"],
              ["Job results (transition)", "Number hired, period, denominator, main industries, support to stay in work", "No percentages without a period or a denominator"],
              ["Openings and visits", "Whether you have places, with the date that was last updated; how to book a visit or trial", "\"Places available\" with no date cannot be told apart from old information"],
            ],
          },
          after: [
            "Photograph the work so that participants cannot be identified (hands and products), and use photos showing faces only when the person has agreed. AI struggles to read what work is being done from a photo, so always add a text description.",
          ],
        },
        {
          heading: "Employment choice support: update your intake steps",
          paragraphs: [
            `Since October 1, 2025, Japan's disability services include employment choice support (就労選択支援), which helps a person sort out their strengths and challenges and choose a working path. According to Hiroshima City, anyone who intends to start Type B from October 2025 onward will use employment choice support first (people aged 50 or over and those receiving a first-grade disability basic pension, among others, are exempt). New Type A users will in principle use it from April 2027, as will transition support users renewing beyond the standard period. [Hiroshima City: employment choice support](${SRC.hiroshimaSentaku})`,
            "If AI is asked \"what do I need to start Type B?\" and your page still describes the old \"visit, trial, contract\" path, it can pass on the wrong procedure. Add the employment choice support step to your \"how to start\" page and tell readers to confirm the details with their city or ward office. If your office also provides employment choice support, describe it as a separate service.",
          ],
        },
        {
          heading: "Type A score publication: turn the required page into readable text",
          paragraphs: [
            `Type A offices must publish their self-evaluation results, scored under a set method, on the internet, in principle every April, and notify the authority that designated them. An office that does not publish is paid 85/100 of the set units under a reduction for non-publication. [Osaka Prefecture: score publication](${SRC.osakaScore}). Kobe City notes that offices in their first year (or their first two years, if designated mid-year) do not need to publish, because no score can be calculated yet. [Kobe City: fiscal 2026 score publication](${SRC.kobeScore})`,
            "A single PDF of the form tells neither AI nor readers much. On the publication page, also write the total score, the score for each item, the fiscal year evaluated and the date of publication as text, and link the PDF. Do not pick out only your best items, and do not leave last year's score up as this year's.",
          ],
        },
        {
          heading: "Fees: give the caps accurately",
          paragraphs: [
            `People using disability services pay, in principle, 10% of the cost, with a monthly cap set by household income: 0 yen for households on public assistance and households exempt from municipal tax, 9,300 yen for households whose income-based municipal tax is under 160,000 yen (income of roughly 6.7 million yen or less), and 37,200 yen otherwise. For people aged 18 or over, the household is the person and their spouse. [MHLW: user charges for people with disabilities](${SRC.mhlwFutan})`,
            "If AI is asked \"how much does Type B cost?\" and your page says only \"free to attend\", it can produce a wrong answer. Separate the conditions from the actual costs: \"The monthly cap depends on household income (0, 9,300 or 37,200 yen)\", \"Lunch is ◯ yen per meal\".",
          ],
        },
        {
          heading: "Keep public listings and your site consistent",
          paragraphs: [
            `Your office is also listed in Japan's public information system for disability services (障害福祉サービス等情報公表システム, on WAM NET), searchable by map, name, address and service area. Providers have a legal duty to report to the prefecture. [Osaka Prefecture: the disability services information system](${SRC.osakaKouhyou})`,
            "AI may combine that system, the city's list of offices, directory sites, your Google Business Profile and your own site. If the office name, address, phone number, hours, capacity or service type differ between them, old information can end up in answers. Review your site and Google Business Profile at the same time as you update the public system or publish your Type A score.",
          ],
        },
        {
          heading: "Keep pages for businesses and buyers separate",
          paragraphs: [
            "Type A and Type B offices are visited not only by people looking for a service but also by companies that want to outsource work and by people who want to buy your products. To answer questions like \"an office that can take on bagging work\" or \"an office the city can order from under preferential procurement\", describe the work you can take on, volumes, lead times, quality control and how to get a quote on a page separate from the pages for service users. Mixing both on one page makes it harder for AI to use it for either question.",
          ],
        },
        {
          heading: "What not to write or post",
          list: [
            "Promises of outcomes, such as \"guaranteed job\" or \"general employment in ◯ months\".",
            "Job placement rates without a denominator or period, or pay given only as the highest figure.",
            "Photos, names or stories of participants without their consent, or testimonials from people who do not exist.",
            "Naming other offices to compare with or disparage them.",
            "\"No fees\" stated without conditions.",
          ],
          after: [
            "AI may reuse the words on your site in its summaries, so exaggeration spreads as misunderstanding. Check rules on advertising and personal information against your authority's guidelines or with a professional.",
          ],
        },
        {
          heading: "Structured data: there is no dedicated type",
          paragraphs: [
            `schema.org has no type for employment support services for people with disabilities. The safe approach is to publish the office as [LocalBusiness](${SRC.localBusiness}) with its name, address, phone, opening hours and URL, link Type A, Type B or transition support as services, and put the details such as the work and pay in the page text. Google's local business structured data requires name and address. [Google: local business structured data](${SRC.googleLocal})`,
            "Figures that change often, like pay and openings, have no fixed place in structured data, so it is practical to give them in a table in the text with the period or update date.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO and Slim SEO keep working. From 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the first-run setup wizard, choose \"Other\". This sets no business type: if an address, phone number or opening hours are filled in, the plugin publishes LocalBusiness. Check that the office name, address, phone and description match how they are written in the public information system. Only empty fields are filled from existing settings; values you have entered are not overwritten.",
            "In the settings, register the services you provide (Type B, Type A, transition support, employment choice support) and add common questions to the FAQ. The FAQ is added to the FAQPage of any page with the Nurevo FAQ block (or the [nurevo_faq] shortcode).",
            "Write \"Work and pay\", \"How to start (including employment choice support)\", \"Fees\", \"Type A score\" and \"Openings (with update date)\" as page text, and link the PDFs you filed. Make a separate page for business orders.",
            "Run the diagnosis on the AEO score screen and fix gaps with one-click fixes. Check how your site looks from outside with the [free AI readability check](/check).",
          ],
          after: [
            "When an SEO plugin is active, Nurevo AEO does not output a second set of structured data. It adds only the address, phone and opening hours missing from the SEO plugin's graph. See [adding business details to Yoast, Rank Math and AIOSEO](/guide/local-business-schema-seo-plugins).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The service type (Type A, Type B, transition support or multi-function) and capacity are given by their official names.",
            "The work is described concretely, and photos have a text description.",
            "Pay is given as an average, an hourly figure, the period and the number of people covered.",
            "Opening days and hours, minimum attendance and the transport area are written.",
            "The \"how to start\" page includes the employment choice support step (new Type B users).",
            "For Type A, this year's score is published as text and PDF, with the publication date.",
            "For transition support, the standard period (two years in principle) and job numbers with denominator and period are given.",
            "Fees separate the 10% charge, the monthly caps and actual costs, with a link to an official source.",
            "Office name, address, phone and hours match across the public system, Google Business Profile and structured data.",
            "Participant photos and stories are used only with consent, and nothing promises an outcome.",
          ],
        },
        {
          heading: "Check whether you appear in AI answers",
          paragraphs: [
            "Once your pages are in order, write 5 to 10 questions people might ask, combining area, type of work, pay, attendance and service type. Ask them in ChatGPT and Perplexity and record whether your office appears by name or URL and whether pay and fees are stated correctly. AI answers vary from one run to the next, so ask the same questions several times over a period. For details, see [how to measure AI visibility](/guide/measure-ai-visibility).",
            "On the Free and Standard plans, Nurevo AEO asks Perplexity three questions built from your business type and area (never your office name) once a month and records whether the answers named your office or cited your site. The Pro plan (from $99/month) adds beta AI visibility measurement: how often your office appears in AI answers, compared with competitors over time (Perplexity for now). Both look at samples of answers, not every answer.",
          ],
        },
      ],
      faqs: [
        { q: "Where should a Type B office start with AI search?", a: "Describe the work concretely, and put your average pay with its period, opening hours, transport area, fee caps and the steps to start (including employment choice support) in the page text. Then make sure the office name, address and phone match across the public information system, Google Business Profile and structured data." },
        { q: "Our pay is below the national average. Should we leave it out?", a: "Pay is one of the facts people compare most, so we recommend giving the actual amount and the period. Alongside it, describe the other things people decide on: the work itself, starting with short hours, and attending in a way that suits their health." },
        { q: "What should a Type B office change now that employment choice support has started?", a: "From October 2025, new Type B users in principle use employment choice support first (some people are exempt). Add that step to your \"how to start\" page and tell readers to confirm the procedure with their city or ward office." },
        { q: "Is publishing the Type A score as a PDF enough?", a: "Follow your designating authority's guidance on how to publish. To make it easier for AI and readers, also write the total score, the item scores, the fiscal year and the publication date as text." },
        { q: "Which structured data type should we use?", a: "schema.org has no dedicated type for these services, so use LocalBusiness and link Type A, Type B or transition support as services. Put pay and openings in the page text." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your address, contact details, hours, services and FAQ, plus llms.txt, AI crawler settings and the AEO score, are on the free plan. Paid plans add the always-current rule set (Standard, $20/month) and beta AI visibility measurement (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT shows our office?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is make your facts readable to AI and keep checking whether you appear." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check, no sign-up needed, shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies. This article is not legal advice.",
    },
  },
};
