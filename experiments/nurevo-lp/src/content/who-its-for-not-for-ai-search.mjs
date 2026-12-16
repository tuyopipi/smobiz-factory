// Content page: how to write "who this is for / who it is not for" on a service
// page (向いている人・向いていない人、対象外の書き方). One question: which
// conditions to state, in what words, and where the line is (law, identity), so
// that an AI asked "which X suits someone like me?" can match or rule you out
// correctly. Distinct from comparison-pages-ai-search (A vs B tables and the
// comparative-advertising rules), pricing-page-ai-search (amounts),
// service-area-pages (#200, places), choose-ai-search-optimization-provider
// (the buyer's side) and case-study-pages-ai-search (#260).
//
// Written 2026-12-16 20時 (JST).
//
// Outside facts and where they were read (2026-12-16):
// - Google blog, 2026-05-19, AI Mode in the US: the average AI Mode search is
//   triple the length of a traditional one. No share of queries with
//   conditions is given.
// - Wallach, Tanenbaum & Blair, Journal of Consumer Research
//   (10.1093/jcr/ucaf034), read through three university pages, not the paper:
//   FIU News 2025-09-02, FIU/The Conversation 2026-01-06, UAH 2026-03-24. Eight
//   experiments, a Facebook field test for a toothbrush brand (higher
//   click-through, no figures), mechanism "target specificity", single-feature
//   products, people who know their preferences, could fade if everyone does
//   it, identity-based exclusion is a different matter.
// - HBS Working Knowledge 2020-01-30 (Buell & Choi): Commonwealth Bank, about
//   400,000 customers; told the downsides: 10% more spending a month, 21% lower
//   cancellation over nine months, insignificant effect on acquisition. About
//   disclosing trade-offs, not "not for" lines.
// - Kaizen CPAs (2023-01-30), Visor who-its-for (no date), FreshBooks (updated
//   2026-06-24), Cone (2026-12-02): real "not for" wording.
// - GiftX 2026-11-20, baigie 2026-06-25, FourM 2026-08-26, issoh 8790 (updated
//   2026-12-08), atSOHO x2, KWM 2024-07-31, Cone; Pravin Kumar 2026-09-11,
//   IMPACT x3, Samara Bortz, Ann Handley 2015, Commsor 2024, Position Digital,
//   Aiso, Texta, Startup Voyager, Similarweb: 8 Japanese and 12 English guides.
// - Cabinet Office leaflet on 障害者差別解消法 (text version): reasonable
//   accommodation mandatory for businesses from 2024-04-01; refusing because of
//   disability, or attaching conditions, without just cause is prohibited;
//   blanket decisions are not just cause.
// - MHLW 医政発1225第4号 (2019-12-25): 応招義務; age, sex, race/nationality,
//   religion alone do not justify refusing care.
// - 28 CFR 36.301; 24 CFR 100.75; HUD advertising page.
// - schema.org audience / BusinessAudience (V30.1 pages).
// Not read (permission not answered or fetch failed): Google creating-helpful-
// content, schema.org/PeopleAudience, machibun.co.jp. Science Says ("up to 48%")
// is behind a paywall, so the figure is not used.
// Nurevo facts: readme and plugin source (service description is one sentence
// in Service JSON-LD and llms.txt; no audience property is published).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  google: "https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/",
  fiu: "https://news.fiu.edu/2025/want-someone-to-buy-that-product-tell-them-its-all-wrong-for-other-consumers",
  uah: "https://www.uah.edu/news/news/uah-researcher-shows-how-exclusionary-ads-can-boost-consumer-connection",
  conversation: "https://news.fiu.edu/2026/if-you-dont-like-dark-roast-this-isnt-the-coffee-for-you-how-exclusionary-ads-can-win-over-the-right-customers",
  hbs: "https://www.library.hbs.edu/working-knowledge/the-upside-of-highlighting-a-products-downsides",
  kaizen: "https://www.kaizencpas.com/blog/who-isnt-a-good-fit-to-work-with-us",
  visor: "https://withvisor.com/who-its-for",
  freshbooks: "https://www.freshbooks.com/blog/is-freshbooks-right-for-my-clients",
  cone: "https://cone-c-slide.com/see-sla/blog/llmo/",
  giftx: "https://ai.giftx.co.jp/blog/btob-llmo/",
  baigie: "https://baigie.me/officialblog/2026/06/25/ai_quote/",
  pravin: "https://www.pravinkumar.co/blog/services-page-that-filters-out-bad-fit-leads-2026",
  impact: "https://www.impactplus.com/blog/bad-fit-content-marketing",
  texta: "https://www.texta.ai/blog/ai-lookup-recommend-service",
  position: "https://www.position.digital/blog/answer-engine-optimization-best-practices/",
  cao: "https://www8.cao.go.jp/shougai/suishin/pdf/gouriteki_hairyo2/leaflet1.pdf",
  mhlw: "https://www.mhlw.go.jp/content/10800000/000581246.pdf",
  ada: "https://www.law.cornell.edu/cfr/text/28/36.301",
  fha: "https://www.law.cornell.edu/cfr/text/24/100.75",
  hud: "https://hud.gov/program_offices/fair_housing_equal_opp/advertising_and_marketing",
  audience: "https://schema.org/audience",
  business: "https://schema.org/BusinessAudience",
};

const TEXT_JA = `給与計算の代行は、どんな会社に向いていますか（2026年12月16日時点）

向いている会社
・従業員が5〜50名で、給与の締め日と支払日が月1回の会社
・勤怠をクラウドの勤怠ソフトかExcelで記録している会社
・給与の担当者が1人だけで、休んだときに代わりがいない会社

向いていない会社
・従業員が100名を超える会社：当社は2名で作業しており、締め日から3営業日で
  終えられません。専任のチームがある会社をおすすめします
・今月分から急いで頼みたい会社：初回は過去3か月分の確認に約3週間かかります
・給与ソフトの使い方だけを知りたい会社：ソフトの会社のサポート窓口が確実です

相談してから決める会社
・歩合給がある、または日払いがある会社：計算のルールを見てからお返事します`;

const TEXT_EN = `Who is our payroll service for? (as of December 16, 2026)

A good fit
- Companies with 5 to 50 employees and one payday a month
- Time records kept in a cloud time-tracking app or in Excel
- One person runs payroll, with nobody to cover when they are away

Not a good fit
- More than 100 employees: two of us do this work, and we could not finish
  within three business days. Look for a firm with a dedicated payroll team
- You need this month's payroll done: setup takes about three weeks, because
  we check the last three months first
- You only want help using your payroll software: the vendor's support desk
  is the better place to ask

Ask us first
- You pay commission or daily wages: we will look at your rules, then answer`;

const NUREVO_JA = `Nurevo AEO（WordPressプラグイン）が向いている方
・WordPressのサイトを、自分か制作会社が管理している
・店や会社の住所・営業時間・サービスの情報を、構造化データと llms.txt に出したい
・今のSEOプラグインは、そのまま使い続けたい

向いていない方
・WordPress以外のサイトだけをお持ちの方：プラグインは入れられません。
  無料チェックだけ使い、サイトの管理画面で設定してください
・AIの回答に出ることや順位の保証がほしい方：保証はできません
・ChatGPTでの登場率の計測が、いますぐ必要な方：Proの計測は現在 Perplexity です`;

const NUREVO_EN = `Nurevo AEO (a WordPress plugin) is a good fit if
- you or your agency manage a WordPress site
- you want your address, hours and services published as structured data
  and in llms.txt
- you want to keep the SEO plugin you already use

It is not a good fit if
- your site is not on WordPress: you cannot install it. Use the free check
  and change the settings in your own site builder
- you want guaranteed mentions or rankings in AI answers: we cannot offer that
- you need to measure your visibility in ChatGPT today: measurement on the
  Pro plan currently runs on Perplexity`;

const schema = (name, desc, url, type, area) => `{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "${name}",
  "description": "${desc}",
  "url": "${url}",
  "provider": { "@id": "${new URL(url).origin}/#organization" },
  "audience": {
    "@type": "BusinessAudience",
    "audienceType": "${type}",
    "geographicArea": { "@type": "AdministrativeArea", "name": "${area}" },
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "minValue": 5,
      "maxValue": 50
    }
  }
}`;
const SCHEMA_JA = schema("給与計算の代行", "従業員5〜50名、月1回払いの会社向けの給与計算代行。100名を超える会社は対象外。", "https://example.jp/payroll/", "給与の支払いが月1回の中小企業", "埼玉県");
const SCHEMA_EN = schema("Payroll service", "Payroll for companies with 5 to 50 employees and one payday a month. Not for companies with more than 100 employees.", "https://example.com/payroll/", "small businesses with one payday a month", "Ohio");

export default {
  slug: "who-its-for-not-for-ai-search",
  targetQueries: [
    "向いている人 向いていない人 書き方 サービスページ",
    "こんな方におすすめ 書き方 AI検索",
    "対象外 お断り ホームページ 書き方",
    "who it's for who it's not for service page",
    "how to write not a good fit section website",
    "best for statement AI search recommendations",
  ],
  related: ["comparison-pages-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "how-to-appear-in-chatgpt", "company-profile-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "向いている人・向いていない人の書き方：AI検索で合う客に届く | Nurevo",
      description: "「うちの規模に合う会社は？」とAIに聞かれたとき、正しく候補に入り、合わない相談は減らす。対象と対象外を条件・理由・代わりの案で書く型、業種別の文例、書いてはいけない線引きを説明します。",
      h1: "「向いている人・向いていない人」の書き方：AI検索で、合うお客様に正しく紹介されるために",
      lead: "サービスのページには、向いている人を「従業員5〜50名」「初めての方」のように確かめられる条件で3つほど、向いていない人を「条件＋理由＋代わりの案」で2〜3つ書きます。AIに「自分の場合はどこがいい？」と聞く人は条件を添えるので、条件が書かれていないページでは、合うかどうかをAIが判断できません。ただし、障害や国籍など、その人の属性を理由に断る書き方はしません。断る理由は、自社にできる作業の範囲にします。",
      intro: [
        "作成日：2026年12月16日（JST）。本文で紹介する会社のページ・研究の紹介記事・公的機関の資料は、同日に読んだものです。文例の会社・人数・日数は、説明のために作りました。",
        "他社と比べる表の作り方や比較広告のルールは[比較ページのAI検索対策](/guide/comparison-pages-ai-search)で扱っています。この記事は、自社のサービスのページに載せる「対象」と「対象外」の文章に絞ります。",
        "AIの回答は日や聞き方によって変わります。ここで説明するのは、条件をAIが正しく読める状態にする方法で、紹介されることを保証するものではありません。法的な助言でもありません。",
      ],
      sections: [
        {
          heading: "AIへの質問には条件が付く：答えるにはページに条件が要る",
          paragraphs: [
            `Googleは、米国のAIモードの検索は平均で従来の検索の3倍の長さだと公表しています（[Google](${SRC.google})、2026年5月19日）。長くなった分に何が書かれているかの内訳は示されていませんが、AIには「税理士 さいたま市」ではなく、「従業員8人で、給与計算だけ頼める税理士はいる？」と事情ごと聞けます。`,
            "こうした質問に答えるには、会社の名前や所在地だけでなく、どんな場合に引き受けるかが要ります。",
          ],
          table: {
            head: ["質問の例", "答えに要る条件", "「どなたでもご相談ください」だけだと"],
            rows: [
              ["「従業員8人の会社でも頼める？」", "引き受ける規模の下限と上限", "大企業向けか小さな会社向けかがわからない"],
              ["「まったくの初心者でも大丈夫？」", "始める前に要る経験や準備", "経験者向けだと思われても、違うと示せない"],
              ["「来月までに間に合う？」", "始めるまでと、終わるまでの日数", "急ぎの相談が来て、毎回断ることになる"],
              ["「予算20万円でできる？」", "最低の料金と、その料金でできる範囲", "他社や古い記事の相場で答えられる"],
              ["「〇〇はやめたほうがいい人は？」", "向いていない条件と、その理由", "口コミや他人の記事だけが答えの材料になる"],
            ],
            caption: "質問は説明のための例です。聞かれる回数を調べたものではありません。",
          },
        },
        {
          heading: "効果について、わかっていること・わかっていないこと",
          paragraphs: [
            "この記事のために、日本語8本・英語12本の解説記事を読みました。多くが「誰のためのものかを書く」ことを勧めています。しかし、書いたページと書かないページでAIに紹介される率を比べたデータは、1本にもありませんでした。人の反応については研究があります。分けて見てください。",
          ],
          table: {
            head: ["よく言われること", "見つかった根拠", "言えないこと"],
            rows: [
              ["「向かない人」を書くと、合う人の反応が良くなる", "Journal of Consumer Research の研究。8つの実験と、歯ブラシのFacebook広告での実地の試験", "特徴が1つの商品で、好みがはっきりした人が中心。条件の多いサービスでも同じかは未確認"],
              ["短所を伝えると、客は離れる", "オーストラリアの銀行の約40万人の実験では、短所を知らせた客のほうが月の利用額が10%多く、9か月の解約が21%少なかった。申し込みの数への影響は、はっきりしなかった", "クレジットカードの短所の説明の話で、「対象外」を書いた効果ではない"],
              ["「〜向け」と書けば、AIに推薦される", "AI検索対策の会社の助言。比べたデータは示されていない", "推薦される率が上がるとは言えない"],
            ],
            caption: "研究は、論文そのものではなく大学の紹介記事で確かめました。",
          },
          after: [
            `1つ目の研究の著者は、効いた理由を「自分に合わせて作られた商品だと感じるから」と説明しています（[フロリダ国際大学](${SRC.fiu})）。同時に、対象でない人の関心は下がること、多くの会社がまねをすれば効果が薄れうることも認めています（[アラバマ大学ハンツビル校](${SRC.uah})）。2つ目は[ハーバード・ビジネス・スクールの紹介記事](${SRC.hbs})（2020年）です。`,
            "つまり、確かに言えるのは「条件を聞かれたとき、答えの材料が自社のページにある」という点までです。合わない相談が減るかどうかは、後の節の方法で自分で数えます。",
          ],
        },
        {
          heading: "まず材料を集める：断った相談と、うまくいかなかった仕事",
          paragraphs: [
            "机の上で理想の客を考えるより、過去の記録から拾うほうが早く、正確です。30分でできます。",
          ],
          list: [
            "この1年で断った相談を10件書き出し、断った理由を1行ずつ付ける（規模・時期・予算・地域・作業の範囲）。",
            "引き受けたが、途中で止まった、または満足してもらえなかった仕事を3件選び、始める前にわかっていれば断った条件を書く。",
            "うまくいった仕事を5件選び、始めた時点で共通していた条件を書く（人数、使っていた道具、担当者の有無）。",
            "電話や窓口で最初に聞くことを並べる。毎回聞いて判断に使っている質問は、そのまま条件になる。",
            "2回以上出てきた条件だけを残す。1回きりの困った客の話は、条件にしない。",
          ],
          after: [
            "残った条件を「向いている」「向いていない」「相談してから決める」の3つに分けます。3つ目を作るのが大切です。場合によるものを無理にどちらかへ入れると、本当は引き受けられる人まで断ってしまいます。",
          ],
        },
        {
          heading: "条件は、読んだ人が自分で「はい・いいえ」を決められる言葉にする",
          paragraphs: [
            "「本気の方」「意識の高い会社」は、読んだ人の誰もが自分のことだと思え、AIも照らし合わせようがありません。数・時期・持っているもの・作業の種類で書き直します。",
          ],
          table: {
            head: ["ぼんやりした書き方", "確かめられる書き方"],
            rows: [
              ["中小企業の皆さまに", "従業員5〜50名の会社に"],
              ["お急ぎの方はご遠慮ください", "ご契約から始めるまで約3週間かかります。今月中に必要な方には間に合いません"],
              ["初心者歓迎", "楽器を触ったことがない方も入れます。楽譜が読めなくてもよく、楽器は教室で貸します"],
              ["価格重視の方には向きません", "最低料金は月33,000円（税込）です。月1万円以内でお探しなら、会計ソフトをご自身で使う方法が合います"],
              ["本気で取り組める方のみ", "月に1回、60分の打ち合わせに担当者が出られる会社に"],
              ["幅広く対応しています", "対応：相続の相談と遺産分割。対応していないこと：刑事事件、労働事件"],
            ],
            caption: "人数・日数・料金は例です。自社の事実に置き換えてください。",
          },
          after: [
            `「対象外」は、候補から外すためだけの情報ではありません。BtoBのページの作り方を説明した[GiftXの記事](${SRC.giftx})は、追加で必要な仕組みや作業を読む人に知らせる役目もあると書いています。「〇〇がある場合は、先にAが必要です」と書けば、対象外だった人が準備して戻ってくることもあります。`,
          ],
        },
        {
          heading: "実際の会社はどう書いているか：4つの例",
          paragraphs: [
            "「お客様を断るようで書きにくい」という場合は、実際に書いている会社の言葉が参考になります。",
          ],
          table: {
            head: ["会社", "向いていない相手として書いていること", "まねしたい点"],
            rows: [
              [`[Visor](${SRC.visor})（米国、記帳・税務）`, "年間売上7.5万ドル未満（無料の道具で足りる）、監査や国際税務が要る場合、社内に強い経理チームがある場合など", "数字で線を引き、理由も書いている"],
              [`[Kaizen CPAs](${SRC.kaizen})（米国、会計事務所）`, "記帳や申告を自分でしたい人、小さすぎる会社と大きすぎる会社（売上1億ドル以上など）", "下限だけでなく、上限も書いている"],
              [`[FreshBooks](${SRC.freshbooks})（会計ソフト）`, "在庫の管理が複雑な会社、在庫や機械などの資産が多い会社", "製品の紹介記事の中に、向かない業種を書いている"],
              [`[Cone](${SRC.cone})（日本、コンテンツ制作）`, "月50万円の予算をまだ取れない会社、まずは自社で手を動かしたい会社", "自社サービスを紹介する箇所に、1文で添えている"],
            ],
            caption: "2026年12月16日に各ページで確認。内容は要約です。",
          },
        },
        {
          heading: "そのまま使える型：条件＋理由＋代わりの案",
          paragraphs: [
            "向いていない人の1行には、3つを入れます。条件（誰が）、理由（なぜ自社ではできないか）、代わりの案（どこへ行けばよいか）です。理由があると冷たく見えず、代わりの案があると、読んだ人の時間を無駄にしません。下は架空の給与計算代行の例です。",
          ],
          code: TEXT_JA,
          after: [
            "理由の主語は、いつも自社にします。「御社は準備不足なので」ではなく、「当社は2名で作業しているので」と書きます。代わりの案に特定の会社の名前を出す必要はなく、どんな種類の会社を探せばよいかで十分です。",
            "見出しに日付を入れるのは、条件が変わるからです。人を増やして100名まで受けられるようになったのに「50名まで」が残っていれば、自分で客を減らすことになります。",
          ],
        },
        {
          heading: "業種別の文例：対象外の1行",
          table: {
            head: ["業種", "向いている人の例", "向いていない人の例（条件＋理由＋代わりの案）"],
            rows: [
              ["美容室", "白髪染めと肩より短いカットを、90分以内で済ませたい方", "ブリーチを2回以上する色をご希望の方。1人で営業しており、3時間を超える予約を取れません。カラー専門の店が合います"],
              ["学習塾", "学校の授業に沿って、数学と英語を週2回見直したい中学生", "難関私立高の入試対策が目的の方。過去問の専用の教材を置いていません。志望校別のコースがある塾をご検討ください"],
              ["リフォーム会社", "築15年以上の戸建ての、浴室と台所の入れ替え", "マンションの間取りの変更。管理組合への申請の経験が少ないためです。マンション専門の会社をおすすめします"],
              ["ネットショップ（靴）", "足の幅が広く、幅4E以上を探している方", "足の幅が細い方。2E未満の木型を作っていません。幅の細い靴を扱う店で、試し履きしてください"],
              ["Web制作会社", "WordPressで10〜30ページのサイトを作り直したい会社", "公開まで1か月未満の会社。原稿の確認に3週間かかります。既製のサイト作成サービスが早く済みます"],
              ["SaaS（予約管理）", "1〜5店舗で、スタッフを指名する予約がある店", "50店舗以上の本部。店舗ごとの権限の設定がありません。多店舗向けの製品をご検討ください"],
            ],
            caption: "すべて架空の例です。",
          },
        },
        {
          heading: "書いてはいけない線引き：人の属性を理由にしない",
          paragraphs: [
            "「向いていない人」は、仕事の内容と条件の話に限ります。その人がどういう人かを理由にすると、差別になったり、法律に触れたりします。先に紹介した研究の著者も、好みの合う・合わないではなく、属性で人を外す書き方は別の危険を持つと注意しています。",
          ],
          list: [
            `障害を理由にしない：内閣府の案内によると、正当な理由なく、障害を理由にサービスの提供を断ることや、障害のない人には付けない条件を付けることは禁止されています。「前に同じことがあったから」と一律に断るのも、正当な理由になりません。2024年4月1日からは、事業者にも合理的配慮の提供が義務になりました（[内閣府のリーフレット](${SRC.cao})）。「車いすの方はご遠慮ください」ではなく、「入口に15cmの段差があります。お手伝いの方法をご相談ください」と、設備の事実と相談の方法を書きます。`,
            `医療機関は「対象外」の書き方に特に注意する：厚生労働省の通知は、患者の年齢・性別・人種や国籍・宗教などだけを理由に診療しないことは正当化されないとしています（[医政発1225第4号](${SRC.mhlw})、2019年12月25日）。診療科や、院内でできない検査・治療を事実として書き、紹介の方法を添えます。救急の扱いも別に書きます。`,
            "国籍・性別・年齢・家族の形でひとくくりにしない：日本語だけで案内しているなら、「外国の方はお断り」ではなく「説明は日本語だけです。通訳の方の同席は歓迎します」と書きます。法律や安全のための年齢の決まりがある場合は、その決まりを理由として書きます。",
            "お客様の人格を評価しない：「常識のない方」「お金にうるさい方」は、条件ではなく悪口です。困っている行為があるなら、行為と対応を書きます（例：無断キャンセルが2回あった場合、次回から前払いをお願いします）。",
            "大事な制限を「向いていない人」だけに書かない：解約の条件、追加の料金、効果の限界は、契約の前に誰もが読む場所にも書きます。",
          ],
          after: ["業種ごとに別のルールがあることもあります。迷う条件があれば、公開の前に弁護士や所属する団体に確かめてください。"],
        },
        {
          heading: "どこに置くか：サービスごとのページの、料金より前",
          list: [
            "サービスごとに書く：会社全体で1つにまとめると、どのサービスの条件かがわからなくなります。給与計算と記帳代行で対象が違うなら、それぞれのページに書きます。",
            "冒頭の1文に、いちばん大事な条件を入れる：「従業員5〜50名の会社向けの給与計算代行です」。続く見出しの下に、向いている・向いていない・相談の3つを並べます。",
            `よくある質問の中に隠さない：クリックしないと開かない場所だけに条件を置くのは避けるよう勧める[制作者の記事](${SRC.pravin})もあります。問い合わせの前に読んでほしい文章なので、開いた本文に置きます。`,
            "画像の文字にしない：「こんな方におすすめ！」を飾りの画像だけで作っていると、文字として読めません。箇条書きの文章で書きます。",
            "問い合わせフォームの上から、この段落へリンクする：送る前に確かめてもらえます。",
            "同じ条件を別の場所で違う数字にしない：料金ページに「30名まで」、サービスのページに「50名まで」とあれば、AIはどちらで答えるかわかりません。",
          ],
        },
        {
          heading: "WordPressでの手順",
          list: [
            "サービスの固定ページを開き、最初の段落を「（条件）向けの（サービス名）です」に書き直す。",
            "見出しブロック（H2）で「どんな方に向いていますか」を足し、その下に小見出し（H3）を3つ置く：向いている方、向いていない方、相談してから決める方。",
            "それぞれをリストブロックで書く。向いていない方は、条件＋理由＋代わりの案の順にする。",
            "リストの下に「2026年12月16日時点」のように確かめた日を書き、次に見直す日をカレンダーに入れる。人数・料金・設備が変わった日にも直す。",
            "料金ページ、よくある質問、会社概要に同じ条件が出ていないかを、管理画面の検索で探す（例：「名まで」「対象」）。違っていればそろえる。",
            "保存してキャッシュを消し、ログアウトした状態でページのソースを表示して、書いた文章が入っているかを見る。",
          ],
        },
        {
          heading: "構造化データ：audience で対象を書けるが、対象外を書く欄はない",
          paragraphs: [
            `schema.org には、誰のために作られたものかを表す [audience](${SRC.audience}) があり、Service や Product に付けられます。会社向けなら [BusinessAudience](${SRC.business}) を使い、従業員数（numberOfEmployees）や地域（geographicArea）を書けます。一方、調べた型の説明に「向いていない人」を書く項目はありませんでした。対象外は、本文と description の文章で書きます。`,
          ],
          code: SCHEMA_JA,
          after: [
            "audience を付けるとAIに紹介されやすくなる、という裏付けは見つけていません。先に本文を直し、構造化データは本文と同じ条件を写す補助と考えてください。本文にない条件をここだけに書くのは避けます。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、Freeは0円）の設定では、サービスごとに名前・料金・ページのURLと、1文の説明を登録できます。説明は Service の構造化データに入り、サービスの一覧は /llms.txt にも載ります。ここに「従業員5〜50名、月1回払いの会社向け。100名超は対象外」のように、いちばん大事な条件を入れておけます。「〇〇でも頼めますか」という質問と答えは、ページごとのよくある質問に登録し、そのページだけに表示して FAQPage として出せます。",
            "audience は自動では出しません。必要なら上の例を自分で足します。条件が本文と合っているかを判定する機能もないので、条件を変えた日には設定の説明も直してください。",
            "自分たちのことも、同じ型で書いてみます。",
          ],
          code: NUREVO_JA,
          after: [
            "SEO SIMPLE PACK と VK All in One Expansion Unit とは、0.9.1 から構造化データを重複させずに一緒に使えます。有料のプランは、Standard が月3,000円、Pro が月14,800円からです。",
            `今のサイトをAIが読める状態かは、[無料のチェック](/check)で確かめられます。WordPressなら、[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "AIの答えを確かめる：合う人・合わない人・境目の3人になって聞く",
          paragraphs: [
            "公開の前と、公開して2〜4週間後に、同じ質問をします。合う人の質問だけでなく、合わない人の質問で正しく「向いていない」と答えるかを見るのが要点です。",
          ],
          table: {
            head: ["聞く人", "質問の例", "良い答え", "直すところ"],
            rows: [
              ["合う人", "「（会社名）は従業員12人の会社でも頼める？」", "頼めると答え、条件と出典が合っている", "答えられないなら、条件が本文の文字で書かれているか"],
              ["合わない人", "「（会社名）は従業員300人の会社に向いている？」", "向いていないと答え、理由が合っている", "「対応できます」なら、古いページや外部の紹介文に「規模を問わず」が残っていないか"],
              ["境目の人", "「（会社名）は歩合給がある会社でも頼める？」", "相談が必要と答える", "言い切るなら、「相談してから決める」の行を足す"],
              ["名前を知らない人", "「（地域）で、従業員12人の会社の給与計算を頼めるところは？」", "候補に入る、または他社が選ばれた理由がわかる", "他社のページにある条件で、自社に書いていないものは何か"],
            ],
          },
          after: [
            "答えは同じ質問でも変わるので、日を変えて3回ずつ聞き、日付・AIの名前・答え・出典のURLを残します。詳しい数え方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。",
            "あわせて、問い合わせを「合う」「合わない」に分けて月ごとに数えます。合わない問い合わせの割合が下がり、合う問い合わせの数が減っていなければ、うまくいっています。合うほうまで減ったら、条件が厳しすぎるか、言い方がきついかのどちらかを疑います。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "最初の1文に、いちばん大事な条件が入っている",
            "向いている人の条件を、読んだ人が自分で「はい・いいえ」と決められる",
            "向いていない人の行に、条件・理由・代わりの案がそろっている",
            "理由の主語が、お客様ではなく自社になっている",
            "「相談してから決める」を分けた",
            "障害・国籍・性別・宗教など、人の属性を理由にしていない",
            "条件は、実際に断った相談やうまくいった仕事から取った",
            "料金ページ・よくある質問・構造化データの条件と食い違っていない",
            "画像ではなく、本文の文字で書いた",
            "確かめた日と、次に見直す日を決めた",
          ],
        },
      ],
      faqs: [
        { q: "「向いていない人」を書くと、問い合わせが減りませんか？", a: "合わない人からの問い合わせは減ることがあります。研究の著者も、対象でない人の関心は下がると説明しています。見るべきなのは全体の数ではなく、合う問い合わせの数です。心配なら1つのサービスのページだけで始め、1〜2か月数えてから広げてください。" },
        { q: "いくつ書けばいいですか？", a: "決まった数はありません。この記事では、向いている人を3つほど、向いていない人を2〜3つに絞ることを勧めています。対象外が10個も並ぶと、合う人まで不安になります。よくある断り方の上位だけを残します。" },
        { q: "仕事が少ない時期でも、対象外を書くべきですか？", a: "「できないこと」と「気が進まないこと」を分けてください。品質や期日を守れない仕事は、忙しさに関係なく対象外です。条件しだいで受けられるものは、「相談してから決める」に入れます。" },
        { q: "「こんな方におすすめ」だけでは足りませんか？", a: "「悩みのある方」「きれいになりたい方」のような並びでは、ほとんどの人が当てはまり、選ぶ手がかりになりません。人数・時期・予算・経験など確かめられる条件に直せば、おすすめの欄だけでも役に立ちます。" },
        { q: "だれにでも使ってもらえる商品の場合は、どう書けばいいですか？", a: "買えない人がいなくても、いちばん満足している使い方はあるはずです。「誰でも使えます。いちばん多いのは〇〇の使い方です」と書き、向かない使い方（屋外では使えない、など）を1つ添えます。「いちばん多い」は、自社の記録で確かめられる場合だけ書いてください。" },
        { q: "競合のほうが合うお客様には、会社名を出して紹介すべきですか？", a: "必要はありません。「マンション専門の会社」のように種類で書けば足ります。名前を出す場合は、事実が正しいか、相手が今もそのサービスをしているかを定期的に確かめる手間がかかります。" },
        { q: "書けば、AIに必ず「〇〇向け」と紹介されますか？", a: "いいえ。どのページを使い、どう答えるかは各AIが決め、答えは日によって変わります。できるのは、条件を聞かれたときに正しい事実が自社のページにある状態を作ることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "条件を書いたら、AIがページを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Google、ChatGPT、Perplexity、WordPress、Facebook、Excel、Visor、Kaizen CPAs、FreshBooks、Cone、GiftX、SEO SIMPLE PACK、VK All in One Expansion Unitおよび各製品名・会社名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },

    en: {
      title: "\"Who It's For / Not For\": Write It for AI Search | Nurevo",
      description: "How to write who your service is for and not for, so AI can match you with the right customers: checkable conditions, sample wording, legal limits and WordPress steps.",
      h1: "Who it's for and who it's not for: how to write it so AI matches you with the right customers",
      lead: "On each service page, list about three kinds of customer it suits, using conditions a reader can check, such as \"5 to 50 employees\" or \"no experience needed\". Then list two or three it does not suit, each with the condition, the reason and a better option. People tell AI about their situation when they ask for a recommendation, and a page with no conditions gives AI nothing to match against. Base every \"not for\" line on what you can and cannot do, never on who the person is.",
      intro: [
        "Written December 16, 2026 (JST). The company pages, research summaries and official sources mentioned here were read that day. The companies, headcounts and timelines in the sample wording are invented.",
        "For tables that compare you with another company, and the advertising rules that apply, see [comparison pages for AI search](/guide/comparison-pages-ai-search). This guide is about the \"for\" and \"not for\" text on your own service page.",
        "AI answers change from day to day and with the wording of the question. These steps help AI read your conditions correctly. They do not guarantee a recommendation, and nothing here is legal advice.",
      ],
      sections: [
        {
          heading: "People ask AI with conditions attached",
          paragraphs: [
            `Google says the average AI Mode search in the US is three times as long as a traditional search ([Google](${SRC.google}), May 19, 2026). It does not break down what the extra words are. But AI tools do let people explain their situation: not "accountant Columbus" but "is there an accountant who will do just payroll for a company of eight?"`,
            "To answer that, AI needs more than your name and address. It needs to know which jobs you take.",
          ],
          table: {
            head: ["Example question", "Condition needed to answer", "If the page only says \"we help everyone\""],
            rows: [
              ["\"Would they take a company with eight employees?\"", "The smallest and largest customer you take", "Nobody can tell whether you serve small or large companies"],
              ["\"Is it OK for a complete beginner?\"", "Experience or preparation needed to start", "You may look like a place for experienced people only"],
              ["\"Can they finish by next month?\"", "Time to start and time to finish", "Rush requests arrive, and you decline each one by hand"],
              ["\"Can it be done for $2,000?\"", "Your minimum price and what it covers", "The answer uses another company's price or an old article"],
              ["\"Who should avoid this service?\"", "Who it does not suit, and why", "Reviews and other people's articles are the only material"],
            ],
            caption: "The questions are illustrations, not a study of how often each is asked.",
          },
        },
        {
          heading: "Does it work? What the evidence covers",
          paragraphs: [
            "We read 12 English and 8 Japanese guides for this article. Most of them tell you to say who your product is for. None of them compared AI recommendation rates for pages with and without such a statement. There is research on how people react, which is a separate question.",
          ],
          table: {
            head: ["Common claim", "Evidence we found", "What it does not show"],
            rows: [
              ["Saying who it is not for attracts the right people", "A study in the Journal of Consumer Research: eight experiments, including work with coffee and mattresses, plus a Facebook ad test for a toothbrush brand", "The products had one main feature and buyers knew their own taste. Services with many conditions were not tested"],
              ["Admitting downsides drives customers away", "In a bank experiment with about 400,000 customers, those told the downsides spent 10% more a month and cancelled 21% less over nine months. The effect on sign-ups was not significant", "This was about credit card trade-offs, not \"not for\" statements"],
              ["\"Best for X\" wording gets you recommended by AI", "Advice from companies that sell AI search tools and services, with no comparison data", "That your recommendation rate will rise"],
            ],
            caption: "We read university summaries of the studies, not the papers themselves.",
          },
          after: [
            `The authors of the first study say the wording works because people feel the product was designed for them ([FIU News](${SRC.fiu})). They also say it lowers interest among everyone else, and could fade if many brands copy it ([University of Alabama in Huntsville](${SRC.uah})). Their own account of the limits is worth reading ([The Conversation, via FIU](${SRC.conversation})). The bank experiment is described by [Harvard Business School](${SRC.hbs}) (2020).`,
            "So the safe claim is a modest one: when someone asks about a condition, your page has the answer. Whether poor-fit inquiries fall is something you can count yourself, as described below.",
          ],
        },
        {
          heading: "Collect the material: jobs you declined and jobs that went badly",
          paragraphs: [
            "Your own records are a faster and more accurate source than an imagined ideal customer. This takes about 30 minutes.",
          ],
          list: [
            "Write down ten inquiries you turned away in the past year, with one line on why: size, timing, budget, location or type of work.",
            "Pick three jobs that stalled or ended unhappily. Note what would have made you decline if you had known it at the start.",
            "Pick five jobs that went well. Note what those customers had in common on day one, such as headcount, tools, or a named contact person.",
            "List the first questions you ask on the phone. If the answer decides whether you take the job, it is a condition.",
            "Keep only conditions that came up at least twice. One difficult customer is not a pattern.",
          ],
          after: [
            "Sort what is left into three groups: good fit, not a good fit, and ask us first. Don't skip the third group. If you force every \"it depends\" into yes or no, you will turn away people you could have helped.",
          ],
        },
        {
          heading: "Use conditions a reader can answer yes or no to",
          paragraphs: [
            "Everyone thinks they are \"serious\" or \"growth-minded\", and AI cannot check either one against a question. Rewrite vague words as numbers, dates, things people have, or kinds of work.",
          ],
          table: {
            head: ["Vague", "Checkable"],
            rows: [
              ["For small businesses", "For companies with 5 to 50 employees"],
              ["Not for people in a rush", "It takes about three weeks to start, so we cannot help if you need it this month"],
              ["Beginners welcome", "You can join without ever having played. We lend you an instrument, and you don't need to read music"],
              ["Not for bargain hunters", "Our minimum is $300 a month. If your budget is under $100, doing it yourself with accounting software is a better fit"],
              ["For committed clients only", "For companies where one person can join a 60-minute call every month"],
              ["We handle a wide range of cases", "We handle wills and probate. We do not handle criminal or employment cases"],
            ],
            caption: "The numbers are examples. Use your own facts.",
          },
          after: [
            `A "not for" line does not only rule people out. [GiftX](${SRC.giftx}) (in Japanese), writing about B2B pages, points out that it also tells readers what extra setup they would need. "If you have X, you will need Y first" gives someone a way to prepare and come back.`,
          ],
        },
        {
          heading: "How four real companies word it",
          paragraphs: [
            "If this feels like turning customers away, it may help to see companies that already do it.",
          ],
          table: {
            head: ["Company", "Who they say it does not suit", "Worth copying"],
            rows: [
              [`[Visor](${SRC.visor}) (US, bookkeeping and tax)`, "Businesses under $75K in annual revenue, where a free tool would do; those needing audits or international tax; those with a strong in-house finance team", "Draws the line with a number and gives the reason"],
              [`[Kaizen CPAs](${SRC.kaizen}) (US, accounting firm)`, "People who want to do their own books or returns; companies that are too small, or too big (such as $100 million or more in revenue)", "States an upper limit as well as a lower one"],
              [`[FreshBooks](${SRC.freshbooks}) (accounting software)`, "Businesses with complex inventory needs, or with a lot of stock or machinery", "Puts it inside an article that promotes the product"],
              [`[Cone](${SRC.cone}) (Japan, content production)`, "Companies that cannot yet budget 500,000 yen a month, or that want to try it in-house first", "One sentence, right where the service is introduced"],
            ],
            caption: "Read on each company's page on December 16, 2026, and summarized.",
          },
        },
        {
          heading: "A pattern to copy: condition, reason, better option",
          paragraphs: [
            "Each \"not for\" line needs three parts: the condition (who), the reason (why you cannot do it well) and a better option (where to go). The reason keeps it from sounding cold, and the better option saves the reader time. Here is an invented payroll service.",
          ],
          code: TEXT_EN,
          after: [
            "Make yourself the subject of the reason. Write \"two of us do this work\", not \"you are not ready\". You do not have to name another company. Saying what kind of provider to look for is enough.",
            "The date in the heading matters because conditions change. If you hire staff and can now take 100 employees, a leftover \"up to 50\" keeps turning customers away.",
          ],
        },
        {
          heading: "Sample lines by type of business",
          table: {
            head: ["Business", "Good fit", "Not a good fit (condition, reason, better option)"],
            rows: [
              ["Hair salon", "Gray coverage and cuts above the shoulder, done within 90 minutes", "Colors that need two or more rounds of bleach. I work alone and cannot take bookings over three hours. Try a salon that specializes in color"],
              ["Tutoring center", "Middle schoolers who want to review math and English twice a week, following their school's classes", "Preparing for selective school entrance exams. We do not keep past papers. Look for a center with school-specific courses"],
              ["Remodeling company", "Replacing bathrooms and kitchens in houses over 15 years old", "Changing the layout of a condo. We have little experience with condo association approvals. Choose a company that specializes in condos"],
              ["Online shoe shop", "Wide feet, from 4E up", "Narrow feet. We make nothing narrower than 2E. Try shoes on at a shop that stocks narrow widths"],
              ["Web agency", "Rebuilding a WordPress site of 10 to 30 pages", "Launches less than a month away. Reviewing your copy takes us three weeks. A ready-made site builder will be faster"],
              ["Booking software", "One to five locations where customers choose a staff member", "Head offices with 50 or more locations. We have no per-location permissions. Look for a product built for chains"],
            ],
            caption: "All examples are invented.",
          },
        },
        {
          heading: "Where the line is: never exclude people for who they are",
          paragraphs: [
            `Keep "not for" lines to the work and its conditions. Excluding people for who they are can be discrimination, and it can break the law. One author of the study above makes the same distinction: moving from preference to [identity-based exclusion](${SRC.uah}) brings different psychological effects and risks. The rules below are US federal examples. State law and other countries differ.`,
          ],
          list: [
            `Disability: under the Americans with Disabilities Act rules, businesses open to the public may not use eligibility criteria that screen out, or tend to screen out, people with disabilities unless the criteria are necessary for what is offered. Safety requirements must rest on actual risks, not speculation or stereotypes ([28 CFR 36.301](${SRC.ada})). Instead of "not suitable for wheelchair users", describe the place and offer help: "There is a 6-inch step at the entrance. Call us and we will arrange access."`,
            `Housing: notices and ads for selling or renting a home may not indicate a preference or limitation based on race, color, religion, sex, disability, familial status or national origin ([24 CFR 100.75](${SRC.fha})). HUD gives "no children" and "no wheelchairs" as examples of wording that breaks the rule ([HUD](${SRC.hud})). Real estate pages should describe the property, not the ideal resident.`,
            "Language and nationality: if you only work in English, say that, and say interpreters are welcome. Don't name a nationality. Where a law or a safety rule sets an age limit, give that rule as the reason.",
            "Character: \"no time-wasters\" is an insult, not a condition. If a behavior causes problems, describe the behavior and what happens, such as \"after two missed appointments, we ask for payment in advance\".",
            "Key limits: cancellation terms, extra fees and the limits of results must also appear where every buyer will read them before paying, not only in a \"not for\" list.",
          ],
          after: ["Licensed trades and health care often have rules of their own. Check any condition you are unsure about with a lawyer or your professional body before you publish it."],
        },
        {
          heading: "Where to put it: on each service page, before the price",
          list: [
            "Write it per service. One list for the whole company leaves readers guessing which service a condition belongs to. If payroll and bookkeeping suit different customers, say so on each page.",
            "Put the most important condition in the first sentence: \"Payroll for companies with 5 to 50 employees.\" Then add a heading with the three groups below it.",
            `Keep it out of closed FAQ sections. One [web designer's guide](${SRC.pravin}) also advises against hiding these lines in an accordion. People should see them before they contact you.`,
            "Write it as text. If \"Perfect for you if...\" exists only inside a decorative image, it cannot be read as text.",
            "Link to it from just above your contact form, so people can check before they send.",
            "Use the same numbers everywhere. If the pricing page says \"up to 30\" and the service page says \"up to 50\", AI could answer with either.",
          ],
        },
        {
          heading: "WordPress steps",
          list: [
            "Open the service page and rewrite the first paragraph as \"[Service] for [condition]\".",
            "Add an H2 such as \"Who is this for?\" with three H3 headings below it: good fit, not a good fit, ask us first.",
            "Use a List block under each one. For \"not a good fit\", keep the order condition, reason, better option.",
            "Add the date you checked it, such as \"as of December 16, 2026\", and put the next review in your calendar. Also update it whenever your staff, prices or equipment change.",
            "Search your pages in the admin screen for the same conditions (try \"up to\" or \"employees\") on the pricing, FAQ and company pages, and make them match.",
            "Save, clear the cache, log out, and view the page source to confirm the text is there.",
          ],
        },
        {
          heading: "Structured data: audience covers \"for\", nothing covers \"not for\"",
          paragraphs: [
            `schema.org has an [audience](${SRC.audience}) property for the group something was created for, and you can use it on a Service or Product. For business customers, [BusinessAudience](${SRC.business}) adds fields such as numberOfEmployees and geographicArea. In the type definitions we read, there was no field for who something does not suit. Put that in the page text and in the description.`,
          ],
          code: SCHEMA_EN,
          after: [
            "We found no evidence that adding audience makes AI more likely to recommend you. Fix the page text first, and treat the markup as a copy of the same conditions. Don't put a condition in the markup that the page does not state.",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "In Nurevo AEO, a WordPress plugin with a free plan, you can register each service with a name, price, page URL and a one-sentence description. The description goes into the Service structured data, and your services are listed in /llms.txt. That sentence is a good place for your main condition: \"For companies with 5 to 50 employees and one payday a month. Not for more than 100.\" You can also add questions such as \"Do you take companies with commission pay?\" to a single page, show them there, and publish them as FAQPage on that page only.",
            "It does not output audience, so add the example above yourself if you want it. It also does not check whether your conditions match across pages. When a condition changes, update the description in the settings too.",
            "Here is the same pattern applied to our own product.",
          ],
          code: NUREVO_EN,
          after: [
            "Since version 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data. Paid plans are Standard at USD 20 a month and Pro from USD 99 a month.",
            `You can see whether AI can read your site with the [free check](/check). If you use WordPress, you can also [install the plugin for free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Check the AI answers as three different customers",
          paragraphs: [
            "Ask the same questions before you publish and again two to four weeks later. Don't only ask as a good-fit customer. The useful test is whether AI correctly says \"no\" to a poor fit.",
          ],
          table: {
            head: ["Who is asking", "Example question", "Good answer", "If not, look at"],
            rows: [
              ["A good fit", "\"Would [company] take a business with 12 employees?\"", "Yes, with the right conditions and source", "Whether the condition is on the page as text"],
              ["A poor fit", "\"Is [company] suitable for a business with 300 employees?\"", "No, with the right reason", "Old pages or outside profiles that still say \"any size\""],
              ["A borderline case", "\"Would [company] handle commission pay?\"", "You would need to ask them", "Whether the page has an \"ask us first\" line"],
              ["Someone who has never heard of you", "\"Who does payroll for a 12-person company in [area]?\"", "You are listed, or you can see why others were", "Conditions on their pages that yours does not state"],
            ],
          },
          after: [
            "Answers vary even for the same question, so ask each one three times on different days and note the date, the AI, the answer and the source URLs. [How to measure AI visibility](/guide/measure-ai-visibility) covers the counting.",
            "Also sort your inquiries into good fit and poor fit each month. If the share of poor fits falls and the number of good fits holds steady, it is working. If good fits fall too, your conditions are probably too strict or the wording too harsh.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The first sentence contains your most important condition",
            "A reader can answer yes or no to every \"good fit\" condition",
            "Every \"not a good fit\" line has a condition, a reason and a better option",
            "The reasons are about you, not the customer",
            "\"It depends\" cases are in their own group",
            "No line excludes people for disability, nationality, sex, religion or similar traits",
            "The conditions come from real inquiries and real jobs",
            "The pricing page, FAQ and structured data say the same thing",
            "It is text, not an image",
            "The page shows the date checked, and the next review is scheduled",
          ],
        },
      ],
      faqs: [
        { q: "Won't a \"not for\" list cost us inquiries?", a: "You may get fewer from people who are a poor fit. The study authors also say interest falls outside the target group. Watch the number of good-fit inquiries, not the total. If you are worried, start with one service page and count for a month or two before doing the rest." },
        { q: "How many lines should we write?", a: "There is no set number. We suggest about three for and two or three against. Ten exclusions will make even a good customer nervous, so keep only the reasons you give most often." },
        { q: "Should we still do this when business is slow?", a: "Separate what you cannot do from what you would rather not do. If you cannot meet the quality or the deadline, it is not a fit however quiet things are. Work you could take under some conditions belongs under \"ask us first\"." },
        { q: "Isn't a \"perfect for you if...\" list enough?", a: "Not if it says things like \"you want to grow\", because nearly everyone matches. Turn the lines into conditions people can check, such as size, timing, budget or experience, and even that list alone becomes useful." },
        { q: "What if our product really is for everyone?", a: "Even if anyone can buy it, some uses suit it best. Say \"anyone can use it, and our customers mostly use it for X\", then add one use it does not suit, such as outdoors. Only say \"mostly\" if your own records show it." },
        { q: "Should we name a competitor when they are the better choice?", a: "You don't need to. A type is enough, such as \"a company that specializes in condos\". If you do name one, you have to keep checking that the facts are right and that they still offer the service." },
        { q: "Will AI always describe us the way we write it?", a: "No. Each AI chooses its own sources and wording, and answers vary. What you control is whether the correct conditions are on your page when someone asks." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Conditions written? Check that AI can read the page",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, ChatGPT, Perplexity, WordPress, Facebook, Excel, Visor, Kaizen CPAs, FreshBooks, Cone, GiftX, SEO SIMPLE PACK, VK All in One Expansion Unit and other product and company names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
