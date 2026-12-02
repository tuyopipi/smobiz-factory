// Content page: for web agencies / SEO firms / WordPress care companies - how
// to offer AI search optimization (AEO/GEO/LLMO) under their own brand: the
// three delivery models (referral, white-label outsourcing, in-house
// with a tool), what can and cannot be hidden from the client, what to agree
// with the provider, Japan's subcontracting rules when work is passed on,
// branded reports, and a WordPress set-up with Nurevo.
//
// Written 2026-12-02 (JST). Product facts come from the partner page
// (public/partner/index.html), the terms (public/terms.html, art. 3, 5, 6),
// the plugin readme (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt, 0.9.2):
// - Partner reward: 40% of the referred client's payment after Stripe fees,
//   while the client is on a paid plan; approval required; the first referred
//   client is not counted, rewards start from the second; Japan: paid on the
//   25th via Stripe Connect; overseas: Wise, terms confirmed individually.
// - Clients pay Nurevo directly (Standard payment link from the dashboard);
//   paid plans only with the client's own consent.
// - Branded monthly report: company name, logo, brand colour; emailed after
//   the recipient consents; printable to PDF; "Powered by Nurevo" can be
//   hidden only on Pro sites. Free/Standard: free monthly AI check
//   (Perplexity, 3 questions); Pro: continuous Perplexity measurement.
// - The plugin is "Nurevo AIO" on WordPress.org; activation sends nothing;
//   the diagnosis asks for consent; pairing counts as consent.
// - WP-CLI: wp nurevo export --file / import / status / diagnose --consent;
//   keys, tokens, plan are not exported; pairing codes are not carried.
// - Terms art. 3: no guarantee of display/ranking in any AI service; art. 5:
//   cancel any time, effective at period end, no refund; art. 6: prohibits
//   making AI read facts that differ from reality.
// Outside facts (read 2026-12-02):
// - gov-online 202511/entry-9983 and JFTC toriteki_siryo.pdf: the Act
//   (取適法) in force 2026-01-01; renamed terms; employee thresholds added
//   (300 for programs, 100 for other information products); 4 duties
//   (written/electronic order terms, records kept 2 years, payment within 60
//   days of receipt, 14.6% late interest); 11 prohibited acts incl. the new
//   "deciding the price unilaterally without consultation"; promissory notes
//   banned. Examples of information products: programs, films/broadcasts/
//   animation, drawings and poster designs. Websites are NOT named.
// - Chiba Labour Bureau freelance page: Freelance Act in force 2024-11-01;
//   freelancer = business without employees; 7 rules, (1)-(3) under JFTC/SME
//   Agency. Day counts for this Act were not read and are not stated.
// - Google "Do you need an SEO?" (read 2026-11-15 for
//   agency-aeo-first-audit-proposal): ask whether the SEO shares all changes.
// Not stated on purpose: market prices for white-label AEO (the top pages'
// ranges are mostly uncited), other countries' subcontracting law, competitor
// white-label prices.
// check-static.mjs bans some partner-channel words site-wide, so the guide
// covers referral, outsourcing and in-house only.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const TERMS = "https://nurevo.jp/terms";
const SRC = {
  govOnline: "https://www.gov-online.go.jp/article/202511/entry-9983.html",
  jftc: "https://www.jftc.go.jp/point_kaisetsu/toriteki_siryo.pdf",
  freelance: "https://jsite.mhlw.go.jp/chiba-roudoukyoku/hourei_seido_tetsuzuki/koyou_kintou/freelancegaiyou_00001.html",
  hireJa: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=ja",
  hireEn: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
};

const CLI = `# 1. Base site: install, set up in wp-admin, export the shared settings
wp plugin install nurevo-webmcp --activate
wp nurevo export --file=nurevo.json   # no keys, tokens or plan

# 2. Edit nurevo.json: delete business_* and other per-client values,
#    set "enabled": "0" until the client has been told

# 3. Each client site
wp plugin install nurevo-webmcp --activate
wp nurevo import nurevo.json
wp nurevo status                      # what the site publishes now

# 4. Only after the client agreed (sends the site URL to Nurevo)
wp nurevo diagnose --consent`;

export default {
  slug: "agency-white-label-aeo-service",
  targetQueries: [
    "AI検索対策 代理店 ホワイトラベル",
    "LLMO 外注 自社ブランド",
    "AIO対策 代理店 自社ブランド",
    "white label AEO services agency",
    "white label GEO for agencies",
    "outsource AI search optimization agency",
  ],
  related: ["agency-aeo-monthly-service", "agency-aeo-estimate-work-hours", "agency-aeo-client-handover", "measure-ai-visibility", "aeo-tools-comparison"],
  locales: {
    ja: {
      title: "AI検索対策を自社ブランドで提供する方法：紹介・外注・自社作業 | Nurevo",
      description: "制作会社・SEO会社がAI検索対策（AEO・GEO・LLMO）を自社の名前で提供する3つの形の違い、お客様に隠せないこと、提供元との取り決め、取適法・フリーランス法、自社ブランドのレポートとWordPressでの手順。",
      h1: "AI検索対策（AEO・GEO）を自社ブランドで提供する方法：紹介・外注・自社作業の違いと、契約で決めること",
      lead: "制作会社がAI検索対策を自社の名前で提供する形は、①紹介（お客様が提供元と契約し、自社は報酬を受け取る）、②ホワイトラベルの外注（作業を外に出し、自社の名前で納める）、③自社で作業してツールのレポートだけ自社ブランドにする、の3つです。どれを選んでも、お客様のサイトに何が入り、データがどこへ送られ、誰が何を保証しないのかは、お客様に隠さずに書面で伝えます。名前を出さないのはレポートの見た目までで、事実まで伏せる形にはしないのが安全です。",
      intro: [
        "作成日：2026年12月2日（JST）。対象は、AI検索対策をメニューに加えたい制作会社・SEO会社・MEO会社・WordPress保守会社と、そうした会社から作業を受けるフリーランスです。値付けは[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)、続け方は[月額サービスにする方法](/guide/agency-aeo-monthly-service)、終わり方は[解約・引き継ぎの手順](/guide/agency-aeo-client-handover)で扱っています。この記事は「誰の名前で、誰と誰が契約するか」に絞ります。",
        "AIの回答は日や聞き方によって変わります。どの形を選んでも、ChatGPTやPerplexityに必ず表示される、順位が上がる、といった約束はできません。この前提をお客様との契約にも、提供元との契約にも書いておきます。",
      ],
      sections: [
        {
          heading: "よく読まれている「ホワイトラベル」の記事に書かれていないこと",
          paragraphs: [
            "「white label AEO」「white label GEO」「LLMO 代理店」で上位に出る英語7本・日本語5本を読みました（2026年12月2日）。多くは提供会社自身の営業ページで、ホワイトラベルの利点、提供できる作業の一覧、ツールの比較、相場の金額を扱っています。一方で、次の点はほぼ書かれていませんでした。",
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["3つの形（紹介・外注・自社作業）の違い", "誰がお客様と契約し、誰が請求し、誰が責任を持つかが形ごとに違うのに、まとめて「ホワイトラベル」と呼ばれている"],
              ["お客様に隠せないもの", "サイトに入るプラグイン名、robots.txtの記述、データの送信先は、お客様やその次の制作会社から見える"],
              ["提供元と決めること", "データの持ち主、解約したときの出力の扱い、作業の記録の受け渡しが書かれていない"],
              ["外注するときの法律", "読んだ記事の中に、2026年1月施行の取適法（旧下請法）やフリーランス法に触れたものは見当たらなかった"],
              ["相場の根拠", "月額や割合の数字の多くに出典がない。自社の原価から組み立てる方が確か"],
              ["WordPressでの具体的な手順", "複数のお客様のサイトに同じ設定を入れる方法、出力を止めたまま導入する方法がない"],
            ],
            caption: "読んだ記事の個別の評価ではなく、AI検索対策を自社の名前で提供するときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "3つの形の違い：誰と誰が契約し、誰の名前が出るか",
          table: {
            head: ["", "①紹介", "②外注（ホワイトラベル）", "③自社作業＋ツール"],
            rows: [
              ["お客様が契約する相手", "提供元（＋作業は自社と別契約）", "自社", "自社（ツールはお客様か自社の契約）"],
              ["請求", "提供元がお客様に直接", "自社が請求し、外注先に支払う", "自社の作業料。ツール代は契約による"],
              ["作業する人", "お客様または自社", "外注先", "自社"],
              ["お客様に見える名前", "提供元の名前が出る", "原則は自社だけ", "自社。ツール名はサイトや画面に出ることがある"],
              ["自社の収入", "紹介報酬＋自社の作業料", "作業料と外注費の差", "作業料"],
              ["自社が負う責任", "自社の作業の範囲", "外注先の作業もお客様に対しては自社", "すべて自社"],
              ["向いている会社", "保守・MEOなど既存のお客様が多い会社", "人手が足りないが窓口は持ちたい会社", "技術の担当がいる会社"],
            ],
            caption: "一般的な整理です。実際の権利と責任は、それぞれの契約書の内容で決まります。",
          },
          after: [
            "迷ったら、最初は①か③から始めるのが分かりやすいです。②はお客様への責任がすべて自社に来るので、外注先との契約を先に固めてからにします。",
            "どの形でも、自社の作業料は自社で決めて請求できます。AI検索対策の多くは、事実の確認、ページの書き直し、毎月の確認と報告という人の作業なので、作業の時間で値付けするとお客様にも説明しやすくなります。",
          ],
        },
        {
          heading: "自社ブランドにしてよいもの、隠してはいけないもの",
          paragraphs: [
            "ホワイトラベルで伏せられるのは、主にレポートや画面の見た目です。お客様のサイトに入るものや、お客様のデータの扱いは、見えてしまうか、伏せると後で信頼を失います。",
          ],
          table: {
            head: ["項目", "自社ブランドにできるか", "理由"],
            rows: [
              ["月次レポートの社名・ロゴ・色", "できる", "見た目の問題。ただし数字の取り方（どのAIに・何問・いつ）は書く"],
              ["お客様向けの説明資料・提案書", "できる", "自社の言葉で書いてよい"],
              ["WordPressのプラグイン名", "できない", "管理画面のプラグイン一覧に出る。保守を替えたときに次の会社にも見える"],
              ["robots.txt・/llms.txt・構造化データ", "できない", "誰でも開いて読める公開のファイル"],
              ["お客様の情報を送る先", "伏せない", "サイトのURLや会社の情報を外のサービスに送るなら、送る前にお客様に伝えて同意を得る"],
              ["有料のツールの契約", "伏せない", "お客様の名前で契約するなら、お客様本人の同意が要る"],
              ["成果を保証しないこと", "伏せない", "提供元が保証していないものを、自社が保証する形にしない"],
            ],
          },
          after: [
            `Googleは、SEOを頼むときに「サイトに加えた変更をすべて共有してくれるか」を確かめるよう勧めています（[Google 検索セントラル](${SRC.hireJa})）。お客様はこの質問をあなたにする前提で、変更の一覧を出せるようにしておきます。`,
          ],
        },
        {
          heading: "提供元・外注先と決めておくこと",
          paragraphs: [
            "②外注では、お客様との約束を守れるかどうかが、外注先（作業を受ける会社やツールの提供元）との取り決めで決まります。最低限、次を書面にします。",
          ],
          table: {
            head: ["項目", "決めておくこと"],
            rows: [
              ["作業の範囲", "構造化データ、llms.txt、ページの書き直し、計測、報告のうち、どれを誰がするか"],
              ["お客様と直接話すか", "外注先がお客様に連絡してよいか。連絡しない約束なら、質問はすべて自社経由にする"],
              ["データの持ち主", "設定、書いた文章、計測の記録はお客様（または自社）のもので、求めたら書き出して渡すこと"],
              ["アカウント", "WordPress・Search Console などの最上位の権限はお客様が持ち、外注先は必要な期間だけ追加の利用者で入ること"],
              ["保証しないこと", "AIでの表示や順位を保証しないこと。提供元の規約と同じ線で、自社とお客様の契約にも書く"],
              ["してはいけない作業", "実体と違う情報をAIに読ませる、架空の口コミを作るなどの手法をしないこと"],
              ["秘密と再委託", "お客様の情報を他の目的に使わない。外注先がさらに外に出してよいか"],
              ["料金と支払い", "金額、支払期日、価格を見直すときの協議の仕方"],
              ["解約したとき", "出力を残すか止めるか、記録をいつまでに渡すか、アカウントをいつ外すか"],
              ["提供元がサービスを止めたとき", "お客様のサイトの出力がどうなるか（止まるのか、残るのか）"],
            ],
          },
          after: [
            `例として、Nurevoの規約は、特定のAIサービスでの表示・掲載・上位化などの成果を保証しないこと（第3条）、いつでも解約でき請求期間の末日に効力が生じること（第5条）、実体と異なる情報をAIに意図的に読み取らせる行為の禁止（第6条）を定めています（[利用規約](${TERMS})）。お客様との契約はこれより強い約束にしないようにします。`,
            "解約の手順そのものは[解約・引き継ぎの手順](/guide/agency-aeo-client-handover)にまとめています。",
          ],
        },
        {
          heading: "作業を外に出すとき：取適法とフリーランス法（日本）",
          paragraphs: [
            `日本では、2026年1月1日に下請法が改正され、「中小受託取引適正化法（取適法）」になりました。「親事業者」は「委託事業者」、「下請事業者」は「中小受託事業者」と呼び方が変わり、資本金の基準に加えて従業員数の基準が足されています（[政府広報オンライン](${SRC.govOnline})、[公正取引委員会の資料](${SRC.jftc})）。`,
            "対象の取引の1つが「情報成果物作成委託」です。公正取引委員会の資料は例として、プログラム、映画・放送番組・アニメーション、設計図やポスターのデザインを挙げています。Webサイトや記事、構造化データの作成が当たるかは資料の例には書かれていないので、自社の取引が当たるかは資料や窓口で確かめてください。当たる場合、委託する側の主な義務は次のとおりです。",
          ],
          list: [
            "発注の内容（給付の内容、代金の額、支払期日など）を、書面または電子メールなどで明示する。",
            "取引の書類を作って2年間保存する。",
            "支払期日を、受け取った日から60日以内のできるだけ短い期間で定める。遅れたら年14.6%の遅延利息がかかる。",
            "受領拒否、代金の減額、買いたたき、やり直しの押しつけなど11の禁止行為をしない。新しく、受託側が価格の協議を求めたのに応じず一方的に代金を決めることも禁止された。手形での支払いも禁止。",
          ],
          after: [
            "情報成果物作成委託（プログラムを除く）で対象になるのは、委託する側が資本金5千万円超で受ける側が5千万円以下、または委託する側が1千万円超5千万円以下で受ける側が1千万円以下の場合です。従業員数では、委託する側が100人超で受ける側が100人以下の場合です（プログラムの作成は3億円・300人の基準）。",
            `従業員のいないフリーランスに頼む場合は、2024年11月1日施行のフリーランス法もかかります。取引条件の書面などでの明示、報酬の支払期日の設定と期日内の支払い、受領拒否や減額などの禁止のほか、従業員を使う発注事業者には中途解除の事前予告などのルールがあります（[千葉労働局](${SRC.freelance})）。取適法とフリーランス法の両方に違反する場合は、原則としてフリーランス法が優先されると政府広報オンラインは説明しています。`,
            "この記事は法律の助言ではありません。日本以外の国の受発注のルールは国ごとに違うので、その国の当局や専門家に確かめてください。",
          ],
        },
        {
          heading: "自社ブランドのレポートで守ること",
          list: [
            "数字の取り方を毎月同じにして書く：どのAIに、どの質問を、何回、いつ聞いたか。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
            "AIの回答は変わるため、1回の結果で良し悪しを言わない。何か月かの並びで見せる。",
            "作業したこと（直したページ、足した事実）と、AIの回答の変化を分けて書く。作業がそのまま回答の変化の原因だとは書かない。",
            "ツールが出した数字は、ツールが出したと分かるように書く。自社で計測したように見せない。",
            "送り先の担当者に、毎月メールで届けてよいか先に確かめる。",
          ],
        },
        {
          heading: "WordPressでの手順：Nurevoを使う場合",
          paragraphs: [
            `Nurevoのパートナープログラムは①紹介の形です。お客様がNurevoと直接契約し、紹介したお客様が有料プランを使っている間、Stripeの手数料を引いた利用料の40%が毎月パートナーに支払われます。承認制で、承認後に紹介したお客様が対象、最初の1社は対象外で2社目からです。国内は毎月25日にStripe Connectで、海外はWiseで条件を個別に確かめて支払われます（[パートナープログラム](${PARTNER})）。自社の作業料（設定、事実の確認、報告など）は、自社で別に決めてお客様に請求します。`,
            "参考までに、紹介報酬は手数料を引く前の目安で、Standard（月3,000円）なら1サイト月1,200円、Pro（月14,800円〜）なら1サイト月5,920円〜です。実際の額はStripeの手数料の分だけ少なくなります。",
          ],
          list: [
            `パートナー登録を申請し、承認を待つ（[パートナープログラム](${PARTNER})）。`,
            "お客様に導入を知らせる。パートナーページにある、変わること・変わらないことを書いたお知らせの文面を使える。プラグイン名（Nurevo AIO）はWordPressの管理画面に出るので、隠さずに伝える。",
            `基準にするサイトに無料のプラグインを入れて設定し、共通の設定を書き出す（[WordPress.org](${WP_ORG})）。キー・トークン・プランは書き出されない。`,
            "書き出したファイルから、店名・住所などお客様ごとに違う項目を消し、お知らせの期間が終わるまで出力を止めておくなら enabled を 0 にする。",
            "各サイトで読み込み、wp nurevo status で何を公開しているか確かめる。店名・住所・営業時間は各サイトの初期設定で入れる。",
            "無料のAI診断はサイトのURLをNurevoに送るので、お客様に伝えたサイトでだけ実行する。",
            "月次レポートを送るなら、ダッシュボードでサイトを追加し、ペアリングコードを各サイトに入れる（ペアリングコードは設定ファイルでは引き継がれない）。レポートは社名・ロゴ・ブランドカラーで送れ、送り先の受信の同意を確かめてから届く。",
            "有料プランは、お客様本人の同意を得てから、お客様が申し込む。ダッシュボードからお客様に送るStandardの支払いリンクを発行できる。",
          ],
          code: CLI,
          after: [
            "見た目について：レポートの「Powered by Nurevo」の表記を消せるのはProのサイトだけです。Free・Standardのサイトでは表記が残ります。AIでの見え方は、Free・Standardのサイトは毎月の無料AIチェック（Perplexityに3問）、ProはPerplexityでのAI登場率を続けて測ります。",
            "既存のSEOプラグインとの関係：Yoast SEO・Rank Math・All in One SEO・Slim SEOと一緒に使え、0.9.1からはSEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データを重複させずに併用できます。お客様のサイトのSEOプラグインを入れ替える必要はありません。",
          ],
        },
        {
          heading: "始める前のチェックリスト",
          list: [
            "①紹介・②外注・③自社作業のどれで提供するか決めた。",
            "お客様との契約書に、作業の範囲、保証しないこと、データの持ち主、解約したときの扱いを書いた。",
            "提供元・外注先との契約に、上の表の10項目を書いた。",
            "外注するなら、取適法・フリーランス法が当たるか確かめ、発注の内容を書面かメールで明示した。",
            "お客様のサイトに入るプラグインやファイルの名前と、データの送信先をお客様に伝えた。",
            "有料のツールは、お客様本人の同意を得てから契約した。",
            "レポートに、どのAIに・何を・いつ聞いたかを書く欄を作った。",
            "AIの回答は変わること、表示や順位を保証しないことを、提案書とレポートの両方に書いた。",
            "複数のサイトに入れるときは、出力を止めた状態で入れ、お知らせの期間のあとに有効にした。",
            "解約の手順（出力を残すか止めるか、記録の受け渡し、アカウントを外す日）を決めた。",
          ],
        },
      ],
      faqs: [
        { q: "ホワイトラベルとは何ですか？", a: "決まった定義はありませんが、この記事では、作業を外に出して自社の名前で納める形や、ツールのレポートを自社の社名・ロゴで出すことを指しています。大事なのは呼び方ではなく、誰がお客様と契約し、誰が請求し、誰が責任を持つかを契約書に書くことです。" },
        { q: "提供元の名前をお客様に一切出さずに済みますか？", a: "レポートや提案書は自社の名前にできますが、WordPressのプラグイン名、robots.txt や /llms.txt、構造化データは誰でも見られます。お客様の情報を外のサービスに送る場合も、送る前に伝える必要があります。伏せるのは見た目までにして、事実は聞かれたら答えられるようにしておくのが安全です。" },
        { q: "AI検索対策の相場はいくらですか？", a: "上位の記事には月額や割合の数字が並んでいますが、多くは出典が示されていません。作業の中身（事実の確認、ページの書き直し、毎月の確認と報告）ごとに時間を出し、自社の時間単価から組み立てる方法を[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)にまとめています。" },
        { q: "フリーランスにAI検索対策の作業を頼むとき、何に気をつけますか？", a: "従業員のいないフリーランスに頼むならフリーランス法がかかり、取引条件を書面やメールで明示し、決めた期日までに報酬を払う必要があります。資本金や従業員数によっては取適法もかかります。作業の範囲、AIでの表示を保証しないこと、お客様の情報の扱いも、発注書に書いておきます。" },
        { q: "Nurevoのパートナープログラムはどの形ですか？", a: "①紹介の形です。お客様がNurevoと直接契約し、パートナーには紹介報酬が支払われます。自社の作業料（設定、事実の確認、報告など）は自社で別に決めて請求できます。" },
        { q: "お客様の代わりに有料プランを申し込んでもよいですか？", a: "いいえ。有料プランはお客様本人の同意を得てから申し込んでください。制作会社の判断だけで有料プランを契約しないよう、パートナーページでもお願いしています。" },
        { q: "外注先がAIに不正な手法を使ったら、誰の責任ですか？", a: "お客様から見れば、提供した自社の責任です。外注先との契約で禁止する手法を書き、作業の記録を受け取って確かめます。判断の目安は[不正な手法を頼まれたとき](/guide/agency-ai-search-manipulation-risks)にまとめています。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず1社のサイトで、AIがどう読んでいるか確かめる",
        body: "無料チェックは登録不要で、URLを入れるだけで構造化データ・llms.txt・AIクローラの許可の状態がわかります。提案前の確認に使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、Google・Search ConsoleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPress、Stripe、Wiseはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "White-Label AEO and GEO: Three Models for Agencies | Nurevo",
      description: "Three ways agencies offer AEO/GEO under their own brand: what clients must be told, what to agree with subcontractors, Japan's subcontracting rules and WordPress steps.",
      h1: "White-Label AEO and GEO for Agencies: Referral, Outsourcing or In-House, and What to Put in the Contract",
      lead: "There are three ways for an agency to offer AI search optimization under its own name: (1) referral, where the client contracts the provider and you earn a commission; (2) white-label outsourcing, where someone else does the work and you deliver it as yours; and (3) doing the work in-house and only branding the tool's reports. Whichever you pick, tell the client in writing what goes onto their site, where their data is sent and what nobody guarantees. Brand the presentation, not the facts.",
      intro: [
        "Written 2 December 2026 (JST). This guide is for web agencies, SEO firms, local-listing (MEO) companies and WordPress care providers adding AI search work (AEO, GEO, LLMO) to their menu, and for freelancers who take that work from them. Pricing is covered in [how to estimate AEO work](/guide/agency-aeo-estimate-work-hours), running it in [offering AEO as a monthly service](/guide/agency-aeo-monthly-service), and ending it in [the handover guide](/guide/agency-aeo-client-handover). This one is about whose name is on the work and who contracts with whom.",
        "AI answers change from day to day and with the wording of the question. No delivery model lets you promise that a client will appear in ChatGPT or Perplexity or move up. Put that in the client contract and in the provider contract alike.",
      ],
      sections: [
        {
          heading: "What the top white-label pages leave out",
          paragraphs: [
            "We read seven English and five Japanese pages that rank for 'white label AEO', 'white label GEO' and the Japanese 'LLMO agency' queries (2 December 2026). Most are the provider's own sales pages. They cover the benefits of white label, task lists, tool comparisons and price ranges. They mostly skip the following.",
          ],
          table: {
            head: ["Missing", "Why it matters"],
            rows: [
              ["How the models differ", "Who contracts, invoices and carries responsibility changes with each model, yet all of them get called 'white label'"],
              ["What you cannot hide", "The plugin name, robots.txt lines and the places data is sent are visible to the client and to the next agency"],
              ["What to agree with the provider", "Data ownership, what happens to the output on cancellation, and handing over work records are not covered"],
              ["Rules for subcontracting", "We found no mention of subcontracting or freelancer law in the pages we read"],
              ["Where the prices come from", "Most monthly fees and percentages have no source. Building the price from your own costs is more reliable"],
              ["WordPress steps", "Nothing on rolling the same settings out to many client sites, or installing with the output switched off"],
            ],
            caption: "This is a list of gaps that tend to be missed when offering AI search work under your own brand, not a review of individual pages.",
          },
        },
        {
          heading: "The three models: who contracts with whom, and whose name shows",
          table: {
            head: ["", "(1) Referral", "(2) White-label outsourcing", "(3) In-house + tool"],
            rows: [
              ["Client's contract is with", "The provider (your own work under a separate contract)", "You", "You (the tool is on the client's or your account)"],
              ["Invoicing", "Provider bills the client directly", "You bill, then pay the subcontractor", "Your fee; tool cost depends on the account"],
              ["Who does the work", "Client or you", "Subcontractor", "You"],
              ["Name the client sees", "The provider's", "Usually yours only", "Yours; the tool name may show on the site or in screens"],
              ["Your income", "Commission plus your own fee", "Your fee minus the subcontract cost", "Your fee"],
              ["Your responsibility", "Your own work", "Toward the client, the subcontractor's work too", "Everything"],
              ["Suits", "Care and listing firms with many existing clients", "Firms short on hands that keep the client relationship", "Firms with a technical person"],
            ],
            caption: "A general picture. Actual rights and responsibilities are set by each contract.",
          },
          after: [
            "If in doubt, start with (1) or (3). With (2) every problem lands on you as far as the client is concerned, so settle the subcontractor contract first.",
            "In every model you can set and invoice your own fee. Most AI search work is human work: checking facts, rewriting pages, monthly checks and reports. Pricing it by time is easy to explain to a client.",
          ],
        },
        {
          heading: "What you can brand, and what you should not hide",
          paragraphs: [
            "White label mostly hides the look of reports and screens. What goes onto the client's site and how the client's data is handled either shows anyway or costs you trust later if it was hidden.",
          ],
          table: {
            head: ["Item", "Can it carry your brand?", "Why"],
            rows: [
              ["Company name, logo and colours on monthly reports", "Yes", "Presentation only. Still state how the numbers were taken (which AI, how many questions, when)"],
              ["Explanations and proposals for the client", "Yes", "Write them in your own words"],
              ["WordPress plugin name", "No", "It is listed under Plugins in wp-admin, and the next care provider will see it too"],
              ["robots.txt, /llms.txt, structured data", "No", "Public files anyone can open"],
              ["Where client data is sent", "Do not hide", "If the site URL or business details go to an outside service, tell the client and get agreement first"],
              ["Paid tool subscriptions", "Do not hide", "A subscription in the client's name needs the client's own consent"],
              ["That results are not guaranteed", "Do not hide", "Do not guarantee what your provider does not"],
            ],
          },
          after: [
            `Google suggests asking an SEO whether they will explain all the changes they make to your site ([Google Search Central](${SRC.hireEn})). Assume your client will ask you that, and keep a list of changes ready.`,
          ],
        },
        {
          heading: "What to agree with the provider or subcontractor",
          paragraphs: [
            "With outsourcing, whether you can keep your promises to the client depends on your agreement with the subcontractor (the company doing the work or the tool provider). Put at least the following in writing.",
          ],
          table: {
            head: ["Item", "What to agree"],
            rows: [
              ["Scope", "Who does what among structured data, llms.txt, page rewrites, measurement and reporting"],
              ["Client contact", "Whether the subcontractor may contact the client. If not, every question goes through you"],
              ["Data ownership", "Settings, written content and measurement records belong to the client (or you) and are exported on request"],
              ["Accounts", "The client holds the top role in WordPress, Search Console and similar; the subcontractor is an added user for as long as needed"],
              ["No guarantees", "No guarantee of AI visibility or ranking, in the same terms as the provider's own terms, and the same in your client contract"],
              ["Banned methods", "No feeding AI facts that differ from reality, no fake reviews and similar"],
              ["Confidentiality and sub-subcontracting", "Client data is used for nothing else; whether the work may be passed on again"],
              ["Fees and payment", "Amount, due date and how a price review is negotiated"],
              ["On cancellation", "Keep or stop the output, when records are handed over, when accounts are removed"],
              ["If the provider shuts down", "What happens to the output on the client's site: does it stop or stay"],
            ],
          },
          after: [
            `As an example, Nurevo's terms state that no display, listing, ranking or other result in any particular AI service is guaranteed (art. 3), that users may cancel at any time with effect at the end of the billing period (art. 5), and that deliberately making AI read information that differs from reality is prohibited (art. 6) ([terms, in Japanese](${TERMS})). Do not make your client contract promise more than that.`,
            "The cancellation steps themselves are in [the handover guide](/guide/agency-aeo-client-handover).",
          ],
        },
        {
          heading: "Passing work on: Japan's subcontracting and freelance rules",
          paragraphs: [
            `Rules on subcontracting differ by country. As an example, in Japan the Subcontract Act was amended on 1 January 2026 and renamed the Act on the Proper Conduct of Transactions with Small and Medium-sized Contractors (commonly 'Toriteki Act'). The terms for the two parties changed, and employee-count thresholds were added to the capital thresholds ([Government of Japan public relations](${SRC.govOnline}), [Japan Fair Trade Commission material, in Japanese](${SRC.jftc})).`,
            "One covered type of transaction is commissioning the creation of information products. The JFTC material gives programs, films, broadcasts and animation, and drawings and poster designs as examples. Websites, articles and structured data are not named, so check with the material or the authorities whether your work is covered. Where it is, the commissioning company's main duties are these.",
          ],
          list: [
            "State the order terms (what is delivered, the price, the payment date and so on) in writing or by email or other electronic means.",
            "Make and keep the transaction records for two years.",
            "Set the payment date within 60 days of receipt, as short as possible. Late payment carries 14.6% annual interest.",
            "Avoid the eleven prohibited acts, such as refusing delivery, cutting the price, forcing a low price or imposing unjustified redos. Newly prohibited: setting the price unilaterally after refusing the contractor's request to negotiate. Payment by promissory note is also banned.",
          ],
          after: [
            "For information products other than programs, the Act applies when the commissioning company has capital over 50 million yen and the contractor 50 million yen or less, or the commissioning company has 10 to 50 million yen and the contractor 10 million yen or less. By employees, it applies when the commissioning company has more than 100 and the contractor 100 or fewer (programs use 300 million yen and 300 employees).",
            `When the contractor is a freelancer with no employees, Japan's Freelance Act, in force since 1 November 2024, also applies: written or electronic statement of terms, a set payment date and payment by it, a ban on refusing delivery or cutting fees, and, for commissioning companies with employees, further rules such as advance notice before ending a contract early ([Chiba Labour Bureau, in Japanese](${SRC.freelance})). Where an act breaks both laws, the Freelance Act is applied first in principle, according to the government page above.`,
            "This guide is not legal advice. Outside Japan, check your own country's rules on subcontracting and freelancers with the authorities or a professional.",
          ],
        },
        {
          heading: "Rules for branded reports",
          list: [
            "Measure the same way every month and say how: which AI, which questions, how many times, when. See [how to measure AI visibility](/guide/measure-ai-visibility).",
            "AI answers vary, so do not judge on a single run. Show the trend over several months.",
            "Report the work done (pages fixed, facts added) separately from changes in AI answers. Do not claim the work caused the change.",
            "Mark numbers produced by a tool as coming from the tool. Do not present them as your own measurement.",
            "Ask the recipient first whether they agree to get the report by email every month.",
          ],
        },
        {
          heading: "WordPress steps with Nurevo",
          paragraphs: [
            `Nurevo's partner program is model (1), referral. The client contracts Nurevo directly, and while a referred client is on a paid plan the partner receives 40% of the fee after Stripe fees every month. Partners are approved first; clients referred after approval count, except the first one, so rewards start from the second client. Partners in Japan are paid on the 25th through Stripe Connect; partners outside Japan through Wise, with the conditions confirmed individually ([partner program](${PARTNER})). Set and invoice your own fee for your own work (set-up, fact checks, reporting) separately.`,
            "For reference, before fees the commission is USD 8 per site per month on Standard (USD 20) and from USD 39.60 on Pro (from USD 99). Actual amounts are lower by the Stripe fee.",
          ],
          list: [
            `Apply for the partner program and wait for approval ([partner program](${PARTNER})).`,
            "Tell the client before installing. The partner page has a notice listing what changes and what does not. The plugin name (Nurevo AIO) shows in wp-admin, so say so openly.",
            `Install the free plugin on a base site, configure it and export the shared settings ([WordPress.org](${WP_ORG})). Keys, tokens and the plan are never exported.`,
            "Remove per-client values such as business name and address from the file, and set enabled to 0 if the output should stay off until the notice period ends.",
            "Import on each site and check with wp nurevo status what it publishes. Enter name, address and hours in each site's setup.",
            "The free AI diagnosis sends the site URL to Nurevo, so run it only on sites whose owners were told.",
            "For monthly reports, add the site in the dashboard and enter a pairing code on each site (pairing codes are not carried by the settings file). Reports carry your company name, logo and brand colour, and are sent once the recipient has agreed to receive them.",
            "Paid plans are taken out by the client, with their own consent. You can issue a Standard payment link from the dashboard to send to the client.",
          ],
          code: CLI,
          after: [
            "On branding: the 'Powered by Nurevo' line can be removed from reports only on Pro sites. It stays on Free and Standard sites. For AI visibility, Free and Standard sites get a free monthly AI check (three questions in Perplexity); Pro tracks the AI appearance rate in Perplexity continuously.",
            "Existing SEO plugins: Nurevo works alongside Yoast SEO, Rank Math, All in One SEO and Slim SEO, and from 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data. The client does not need to change SEO plugins.",
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Chose referral, outsourcing or in-house.",
            "Wrote scope, no guarantees, data ownership and cancellation into the client contract.",
            "Wrote the ten items in the table above into the provider or subcontractor contract.",
            "If subcontracting, checked which subcontracting or freelancer rules apply and stated the order terms in writing or by email.",
            "Told the client the names of plugins and files going onto their site and where data is sent.",
            "Took out paid tools only with the client's own consent.",
            "Added a field to reports for which AI, which questions and when.",
            "Stated in both the proposal and the reports that AI answers vary and nothing is guaranteed.",
            "On multi-site roll-outs, installed with output off and switched it on after the notice period.",
            "Agreed the exit: keep or stop the output, hand over records, date for removing accounts.",
          ],
        },
      ],
      faqs: [
        { q: "What does white label mean here?", a: "There is no fixed definition. Here it means having someone else do the work and delivering it under your name, or sending a tool's reports with your company name and logo. What matters is not the label but a contract that says who contracts with the client, who invoices and who is responsible." },
        { q: "Can the client never see the provider's name?", a: "Reports and proposals can carry your name, but the WordPress plugin name, robots.txt, /llms.txt and structured data are visible to anyone. If client data goes to an outside service, the client must be told first. Brand the presentation, and be ready to answer about the facts when asked." },
        { q: "What does white-label AEO cost?", a: "The top pages list monthly fees and percentages, but most give no source. Estimating time per task (fact checks, rewrites, monthly checks and reports) and pricing from your own hourly rate is more reliable; see [how to estimate AEO work](/guide/agency-aeo-estimate-work-hours)." },
        { q: "What should I watch when hiring a freelancer for AEO work?", a: "Depending on your country there may be rules on written terms and payment deadlines; in Japan the Freelance Act and, depending on size, the Toriteki Act apply. Also write the scope, the fact that AI visibility is not guaranteed and how client data is handled into the order." },
        { q: "Which model is Nurevo's partner program?", a: "Referral, model (1): the client contracts Nurevo directly and the partner receives a commission. You can set and invoice your own fee for set-up, fact checks and reporting separately." },
        { q: "Can I sign up for a paid plan on the client's behalf?", a: "No. Paid plans should be taken out with the client's own consent. The partner page asks agencies not to subscribe clients on their own judgement." },
        { q: "If a subcontractor uses manipulative AI tactics, who is responsible?", a: "To the client, you are. Ban those methods in the subcontract and check the work records you receive. See [when clients ask for AI search tricks](/guide/agency-ai-search-manipulation-risks)." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Start by checking how AI reads one client site",
        body: "The free check needs no sign-up: enter the URL to see the state of structured data, llms.txt and AI crawler access. Use it before a proposal.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Search Console of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WordPress, Stripe and Wise are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
