// Content page (agencies): proposing AI search work (AEO / GEO / LLMO) to a
// small-business client together with a Japanese subsidy — which program can
// carry which part of the work, the 2026 rules that trip agencies up
// (ウェブサイト関連費 30万円（税込）cap in 第20回, ordering only after 交付決定,
// no cashback, no success-fee costs, no consulting/advice fees), how to write
// the work so it counts as "効果や作業内容が明確なSEO対策", the evidence to
// keep for the 実績報告, and what an agency must not do (filling in the
// application for a fee — 行政書士法 as amended from 2026-01-01).
// Separate from agency-aeo-first-audit-proposal (the proposal and first audit
// in general), agency-aeo-estimate-work-hours (pricing), agency-aeo-monthly-
// service (the retainer) and agency-white-label-aeo-service (who contracts).
//
// Written 2026-12-03 14時 (JST).
//
// Outside facts and where they were read (2026-12-03):
// - J-Net21 (SMRJ) 2026-06-02 news on 持続化補助金<一般型・通常枠> 第20回: 受付
//   11月5日開始・12月15日締切予定, 事業支援計画書の発行受付は12月4日まで, 補助率2/3
//   (賃金引上げ特例の赤字事業者は3/4), 上限50万円, インボイス特例+50万円, 賃金引上げ特例
//   +150万円, 両方で+200万円; 特例の要件を1つでも満たさないと補助金全体が交付対象外.
//   ミラサポplus 32381 (2026-05-27, 更新 06-05): 申請受付期間 11/5～12/15.
// - 第20回 新旧対照表 (第6版→第7版, 第7版 2026-05-27, official.jizokukanb.com):
//   締切 2026-12-15 17:00; 様式4 2026-12-04; 採択発表 2027年3月頃予定; 補助事業実施期限
//   2028-03-31; ウェブサイト関連費 上限 30万円（税込）(第19回は申請額の1/4・最大50万円);
//   広報費も30万円（税込）・広報費のみの申請は不可; 対象例「効果や作業内容が明確な
//   ウェブサイトのSEO対策」「商品販売のための自社ウェブサイト作成や更新」; 対象外例
//   「ウェブサイトおよびシステムに関連するコンサルティング、アドバイス費用」「既に導入
//   しているソフトウェアの更新料」「補助事業期間内に運用に至らなかったホームページ・
//   ランディングページ」; ウェブサイト・システムを50万円（税抜）以上で作成・更新すると
//   処分制限（通常5年）; 事業効果に売上高・売上総利益の増加見込みが加わった.
//   The current 公募要領 is said to be 第8版 (2026-07) — it could not be read, so the
//   page tells readers to check the latest version.
// - 第19回 公募要領 第5版 (2026-01-28): ウェブサイト関連費のみの申請はできない;
//   交付決定日前の発注・契約・支出は対象外; 自己負担を減らす・無償にする販売方法
//   (キャッシュバックを含む) は趣旨に反する; 売上や契約数に応じて課金される費用・
//   成功報酬型の費用は対象外; 高額なアドバイス料に注意、支援者を記載; GビズIDを
//   支援者に渡さない; 社外の代理人だけでは様式4を依頼できない.
//   Whether website-only applications are still barred in 第20回 is not in the
//   新旧対照表 — the page says so and tells readers to check.
// - デジタル化・AI導入補助金2026 (旧IT導入補助金): J-Net21 2026-03-18 (3月30日から受付,
//   5つの枠, 通常枠 1〜3プロセス 5万〜150万円未満・4以上 150万〜450万円, 補助率1/2・
//   賃上げ等で2/3), 中小企業庁 概要 PDF 令和8年3月 (令和7年度補正から名称変更, IT導入
//   支援事業者と ITツールを事務局に登録), ミラサポplus 31537.
//   Not stated: whether website building alone is eligible (the 公募要領 was not read).
// - 行政書士法 (令和7年法律第65号, 施行 2026-01-01): 第19条第1項に「他人の依頼を受け
//   いかなる名目によるかを問わず報酬を得て」が加わった (EY 行政書士法人 2026-01-27).
//   Penalty amounts are not stated (secondary sources only).
// - Google "AI features and your website": no extra requirements for AI features.
// Not stated on purpose: adoption rates (secondary sources only), local-government
// subsidy amounts, any claim that Nurevo is a registered IT tool.
// Top-ranking articles read 2026-12-03: crowdroid (SEO補助金, 2026-10-15更新), 仁頼
// (HP補助金, 11-10更新), お名前.com hp/20 (08-20更新) and hojokin/5 (09-18), アイミツ
// (11-15更新), 0120 aio-130 (10-20更新), new-beginnings (10-30更新); Stripe (2025-09-12),
// oflight (2026-07-09), shigyo.co.jp ×2 (2026-07), 横浜市 (2024-10-31).
// Agencies join as referral partners only (see scripts/check-static.mjs).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  jnet20: "https://j-net21.smrj.go.jp/news/nskto6000001zxd4.html",
  mirasapo20: "https://mirasapo-plus.go.jp/infomation/32381/",
  diff20: encodeURI("https://official.jizokukanb.com/wp-content/uploads/2026/05/20_通常枠_新旧対照表_第6版から第7版.pdf"),
  koubo19: "https://r6.jizokukahojokin.info/doc/r6_koubover5_ip19.pdf",
  jnetDx: "https://j-net21.smrj.go.jp/news/nskto6000001ifzj.html",
  metiDx: "https://www.chusho.meti.go.jp/koukai/yosan/r8/digital_ai_summary.pdf",
  mirasapoDx: "https://mirasapo-plus.go.jp/infomation/31537/",
  ey: "https://www.ey.com/ja_jp/technical/immigration-news/2026/immigration-news-01-27",
  aiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  aiEn: "https://developers.google.com/search/docs/appearance/ai-features",
};

const EVIDENCE = `# Before the work (after the grant decision date)
wp nurevo status > before-status.txt      # what the site publishes now
curl -s https://example.jp/llms.txt > before-llms.txt

# After the work (inside the grant period)
wp nurevo status > after-status.txt
curl -s https://example.jp/llms.txt > after-llms.txt
diff before-status.txt after-status.txt   # attach to the work log`;

export default {
  slug: "agency-subsidy-ai-search-proposal",
  targetQueries: [
    "AI検索対策 補助金",
    "LLMO 補助金 持続化補助金",
    "AIO対策 補助金 使える",
    "SEO対策 補助金 2026",
    "Japan subsidy AI search optimization",
    "Jizokuka subsidy website SEO agency",
  ],
  related: ["agency-aeo-first-audit-proposal", "agency-aeo-estimate-work-hours", "agency-aeo-monthly-service", "agency-white-label-aeo-service", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "AI検索対策は補助金で頼める？制作会社の提案の注意点 | Nurevo",
      description: "持続化補助金（第20回）でAI検索対策（AEO・LLMO）を提案するときの上限30万円・交付決定前の発注・キャッシュバック・コンサル費の扱いと、作業の書き方、実績報告の証拠をWordPressで残す手順。",
      h1: "AI検索対策（AEO・LLMO）を補助金で提案するときの注意：持続化補助金の上限、対象になる書き方、制作会社がしてはいけないこと",
      lead: "AI検索対策は、作業の中身がはっきりしていれば、小規模事業者持続化補助金の「ウェブサイト関連費」（例に「効果や作業内容が明確なウェブサイトのSEO対策」）として計上できる可能性があります。ただし第20回では、ウェブサイト関連費の上限は30万円（税込）で、交付決定より前の発注・契約は対象外、コンサルティング・アドバイスの費用や成功報酬型の費用も対象外です。制作会社は「AI対策一式」ではなく、直すページ・足す情報・公開日を書いた見積もりにし、申請書はお客様自身が書く前提で提案します。",
      intro: [
        "作成日：2026年12月3日（JST）。対象は、小規模なお客様（店舗・士業・サロン・工務店など）にAI検索対策を提案する制作会社・SEO会社・WordPress保守会社です。補助金の制度は回ごとに変わります。この記事は2026年12月3日時点で読めた資料に基づいています。申請の前に、必ず最新の公募要領で確かめてください。この記事は法律や申請の助言ではありません。",
        "AIの回答は日や聞き方によって変わります。補助金を使っても使わなくても、ChatGPTやPerplexityに必ず表示される、といった約束はできません。補助金の申請書や見積書にも、そうした成果を約束する書き方はしないでください。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていなかったこと",
          paragraphs: [
            "「SEO対策 補助金」「ホームページ 補助金 2026」「AIO対策 補助金」で上位に出る日本語7本と、英語で日本の補助金を説明する5本を読みました（2026年12月3日）。多くは制作会社やサービス会社が書いたもので、補助率・上限・申請の流れはよくまとまっています。一方で、次の点はほとんど書かれていませんでした。",
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["AI検索対策の作業を、補助対象になる書き方に落とす方法", "「LLMO対策一式」のような見積もりは、コンサルティング・アドバイス費用と区別がつかない"],
              ["月額の運用費の扱い", "AI検索対策は続ける作業が多いが、補助事業の期間を過ぎた分や、すでに使っているツールの更新料は対象にならない"],
              ["制作会社がしてはいけないこと", "キャッシュバック、成功報酬型の費用、申請書の代筆を報酬を得て行うことの扱いがまとまっていない"],
              ["実績報告に残す証拠", "作業が期間内に行われ公開されたことを、どう記録するかの手順がない"],
              ["英語の記事の情報の古さ", "旧名の「IT導入補助金」のままで、2026年の「デジタル化・AI導入補助金」に触れていないものがある"],
            ],
            caption: "個別の記事の評価ではなく、AI検索対策を補助金と組み合わせて提案するときに抜けやすい点です。",
          },
        },
        {
          heading: "どの補助金が、どの作業に関係するか",
          table: {
            head: ["制度", "AI検索対策との関係", "2026年12月時点で確認できたこと"],
            rows: [
              ["小規模事業者持続化補助金（一般型・通常枠）", "販路開拓の計画の一部として、サイトの更新やSEO対策をウェブサイト関連費に入れられる", "第20回：補助率2/3、上限50万円（特例で最大250万円）、ウェブサイト関連費は30万円（税込）まで"],
              ["デジタル化・AI導入補助金2026（旧IT導入補助金）", "事務局に登録されたITツールの導入が対象。制作会社が作るサイトの制作費をそのまま申請する形ではない", "通常枠：1〜3プロセスで5万〜150万円未満、4プロセス以上で150万〜450万円。補助率は1/2、賃上げなどの条件で2/3"],
              ["自治体の補助金", "ホームページの作成や改修を対象にするものがある", "金額・対象・締切は自治体ごとに違う。お客様の所在地の自治体や商工会・商工会議所に確かめる"],
            ],
            caption: "金額・補助率は2026年12月3日時点で読めた公的資料によります。",
          },
          after: [
            `出典：[J-Net21（持続化補助金 第20回）](${SRC.jnet20})、[第20回 新旧対照表](${SRC.diff20})、[J-Net21（デジタル化・AI導入補助金2026）](${SRC.jnetDx})、[中小企業庁 概要資料](${SRC.metiDx})、[ミラサポplus](${SRC.mirasapoDx})。`,
            "小さなお客様のAI検索対策で現実的に関係するのは、多くの場合、持続化補助金です。以下はこの制度を中心に書きます。デジタル化・AI導入補助金は、使いたいツールが事務局に登録されているか、登録された支援事業者を通すかを先に確かめる必要があり、ツールの名前だけで「対象です」とは言えません。",
          ],
        },
        {
          heading: "持続化補助金・第20回の数字と日付",
          paragraphs: [
            `第20回（一般型・通常枠）は、2026年11月5日に申請の受付が始まり、締切は2026年12月15日（17時）です。商工会・商工会議所に「事業支援計画書（様式4）」を出してもらう受付は2026年12月4日までで、申請の締切より早く終わります（[J-Net21](${SRC.jnet20})、[ミラサポplus](${SRC.mirasapo20})、[新旧対照表](${SRC.diff20})）。`,
          ],
          table: {
            head: ["項目", "第20回（第19回からの変化）"],
            rows: [
              ["補助率", "2/3。賃金引上げ特例に取り組む赤字の事業者は3/4"],
              ["補助上限", "50万円。インボイス特例で＋50万円、賃金引上げ特例で＋150万円、両方で＋200万円"],
              ["特例の注意", "特例の要件を1つでも満たさないと、上乗せ分だけでなく補助金全体が交付の対象外になる"],
              ["ウェブサイト関連費の上限", "30万円（税込）。第19回は「補助金交付申請額の1/4（最大50万円）」だった"],
              ["広報費", "新たに30万円（税込）の上限。広報費だけの申請はできない"],
              ["採択発表", "2027年3月頃の予定"],
              ["補助事業の期限", "交付決定日から2028年3月31日まで"],
              ["処分制限", "ウェブサイトやシステムを50万円（税抜）以上で作成・更新すると処分制限財産（通常5年）"],
            ],
            caption: "第20回の公募要領は改版されています（新旧対照表は第7版・2026年5月27日）。申請前に最新版で確かめてください。",
          },
          after: [
            "ウェブサイト関連費だけでの申請は、第19回の公募要領でははっきり「できない」とされていました。第20回の新旧対照表にはこの点の行がないため、最新の公募要領で確かめてください。いずれにしても、AI検索対策だけを補助金で、という提案は成り立ちにくく、新しい商品や販路の計画の中にサイトの更新を位置づける形になります。",
            "次の回の日程は、この記事の作成時点では確認できていません。",
          ],
        },
        {
          heading: "対象になりやすい書き方、なりにくい書き方",
          paragraphs: [
            "第20回の新旧対照表は、ウェブサイト関連費の対象になる例に「効果や作業内容が明確なウェブサイトのSEO対策」「商品販売のための自社ウェブサイト作成や更新」を、対象にならない例に「ウェブサイトおよびシステムに関連するコンサルティング、アドバイス費用」「既に導入しているソフトウェアの更新料」「補助事業期間内に運用に至らなかったホームページ・ランディングページ」を挙げています。AI検索対策をこの線に当てはめると、次のようになります。",
          ],
          table: {
            head: ["見積もりの書き方", "判断の目安", "理由"],
            rows: [
              ["「AI検索対策（LLMO）一式 月◯万円」", "なりにくい", "何を作り、何が公開されるかが分からず、助言の費用と区別できない"],
              ["「新メニューのページ3枚の作成（料金・所要時間・予約方法を記載）」", "なりやすい", "作るものと公開されるものがはっきりしている"],
              ["「よくある質問ページの作成（20問）と構造化データの実装」", "なりやすい", "作業内容と成果物を数えられる"],
              ["「店舗情報（営業時間・定休日・対応エリア）の構造化データの実装と llms.txt の作成」", "なりやすい", "どのファイルに何を書くかを示せる"],
              ["「AI検索の現状診断とアドバイス」", "なりにくい", "コンサルティング・アドバイス費用の例に近い"],
              ["「AIでの表示回数に応じた成果報酬」", "対象外", "成果や件数に応じて課金される費用・成功報酬型の費用は対象外（第19回の公募要領）"],
              ["「月額の運用・保守（12か月分）」", "一部だけ", "補助事業の期間内の分に限られる。すでに使っているツールの更新料は対象外"],
            ],
            caption: "あくまで目安です。対象かどうかは審査と事務局が判断します。迷う経費は、申請前に商工会・商工会議所や事務局に確かめてください。",
          },
          after: [
            `AI検索対策といっても、Googleは生成AIの機能のために特別な最適化は要らないと説明しています（[Google 検索セントラル](${SRC.aiJa})）。中身は、お客様の事実（料金・営業時間・対応エリア・よくある質問）を読み取りやすいページと構造化データにする作業で、これは「効果や作業内容が明確なSEO対策」として説明しやすい形です。逆に、AIの仕組みの説明や診断だけで終わる作業は、補助金の見積もりには入れない方が安全です。`,
            "第20回では、事業の効果として売上高・売上総利益が増える見込みも求められるようになりました。AI検索対策のページは「どの商品・サービスの問い合わせや予約を増やすためか」をお客様の計画に結びつけて書きます。ただし、AIに出る回数や順位を数字で約束しないでください。",
          ],
        },
        {
          heading: "制作会社がしてはいけないこと",
          list: [
            `交付決定の前に発注を受ける・契約する・着手する。第19回の公募要領は、交付決定日より前の発注・契約・支払いを補助の対象外としています（[第19回 公募要領](${SRC.koubo19})）。採択の発表と交付決定は別の日なので、「採択されたから始めましょう」も早すぎることがあります。`,
            "キャッシュバックや「実質無料」の提案。お客様の自己負担を減らしたり無償にしたりする売り方（キャッシュバックを含む）は、補助金の趣旨に反するとされています。",
            "成果に応じた料金を補助の対象にする。売上や件数に応じて課金される費用、成功報酬型の費用は対象外です。",
            `申請書を報酬を得て代わりに作る。2026年1月1日に施行された改正行政書士法で、行政書士でない人が「他人の依頼を受けいかなる名目によるかを問わず報酬を得て」書類の作成などの業務を行えないことが条文に明記されました（[EY 行政書士法人の解説](${SRC.ey})）。制作会社は見積書と作業の説明を出し、申請書はお客様自身が書くか、行政書士に頼むよう案内します。`,
            "お客様のGビズIDを預かる。第19回の公募要領は、GビズIDを支援者に渡さないよう求めています。また、手伝った外部の支援者は申請書に記載する決まりです。",
            "補助金が出る前提で値段を上げる。補助金がなくても同じ見積もりを出せる金額にしておくと、不採択になってもお客様と揉めません。",
          ],
        },
        {
          heading: "提案から実績報告までの流れ",
          list: [
            "お客様と、補助金を使うかどうかに関係なく必要な作業を決める（どの商品・サービスについて、どの事実をページにするか）。",
            "見積もりを、作るページ・実装する構造化データ・公開予定日ごとに分けて書く。補助事業の期間内に公開まで終わる量にする。",
            "お客様が商工会・商工会議所に相談し、事業支援計画書（様式4）を依頼する。第20回は2026年12月4日まで。",
            "お客様が自分で経営計画と補助事業計画を書き、締切までに申請する。制作会社は質問に答え、見積書を出すだけにする。",
            "採択の発表のあと、交付決定の通知が届いてから、発注書・契約書を交わす。日付が交付決定日より後であることを確かめる。",
            "作業し、期間内に公開する。作業の前後の状態を記録しておく（次の節）。",
            "請求書・振込の記録・成果物（公開したページのURLや画面）をお客様に渡し、お客様が実績報告を出す。補助金は報告のあとに支払われる後払いなので、お客様はいったん全額を払います。",
          ],
        },
        {
          heading: "WordPressで、作業の前後を証拠として残す",
          paragraphs: [
            `実績報告では、期間内に何を作り、何が公開されたかを示します。WordPressのサイトなら、ページの公開日は投稿の公開日時、構造化データや llms.txt は公開URLで確かめられます。無料のプラグイン Nurevo AIO（[WordPress.org](${WP_ORG})）を入れているサイトでは、WP-CLI の wp nurevo status で、そのサイトが公開している内容（構造化データ・llms.txt などの出力の状態）を書き出せます。プラグイン自体は0円なので、補助の対象経費にはなりません。対象になるのは、制作会社が行う作業の費用です。`,
          ],
          code: EVIDENCE,
          after: [
            "上の例のように、交付決定のあと作業の前に1回、作業のあと公開してから1回、同じ記録を取ります。あわせて、変更したページのURLと公開日時、管理画面の画面写真を作業記録に貼ります。",
            "外から見た状態は、[無料チェック](/check)で、構造化データ・llms.txt・AIクローラの許可を作業の前後で比べられます。AIでの見え方は、Free・Standardのサイトでは毎月の無料AIチェック（Perplexityに3問）で確かめられます。どちらも結果は変動するので、報告では作業の事実と分けて書きます。",
            "Yoast SEO・Rank Math・All in One SEO・Slim SEOと一緒に使え、0.9.1からはSEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データを重複させずに併用できます。お客様のサイトのSEOプラグインを入れ替える必要はありません。",
          ],
        },
        {
          heading: "補助金の期間が終わったあと",
          paragraphs: [
            "補助金で作ったページも、料金や営業時間が変われば古くなります。AIは古い情報のまま答えることがあるので、期間が終わったあとの更新は、補助金とは別の保守・月額の契約として最初から提案しておきます。値付けは[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)、続け方は[月額サービスにする方法](/guide/agency-aeo-monthly-service)にまとめています。",
            `Nurevoの有料プランは、お客様本人の同意を得てからお客様が申し込みます（Standard 月3,000円、Pro 月14,800円〜）。制作会社はパートナープログラム（紹介の形）で、紹介したお客様の利用料に応じた報酬を受け取れます（[パートナープログラム](${PARTNER})）。この報酬はNurevoから制作会社に支払われるもので、お客様の自己負担を減らすものではありません。補助金の申請書類にNurevoの利用料を入れるかどうかは、上の「すでに導入しているソフトウェアの更新料」「期間を過ぎた分」の扱いを踏まえ、お客様が公募要領で確かめて判断します。`,
          ],
        },
        {
          heading: "提案前のチェックリスト",
          list: [
            "使う補助金の最新の公募要領（版と日付）を読んだ。",
            "様式4の発行の締切と、申請の締切を、お客様と共有した。",
            "見積もりを、作るページ・実装する構造化データ・公開予定日ごとに分けた。",
            "「一式」「診断」「アドバイス」だけの行を、補助の対象にする見積もりから外した。",
            "ウェブサイト関連費が上限（第20回は30万円・税込）を超えないか確かめた。",
            "成果報酬・キャッシュバック・実質無料の提案をしていない。",
            "申請書はお客様が書く（または行政書士に頼む）ことを伝え、GビズIDを預かっていない。",
            "発注・契約は交付決定の後にすると決めた。",
            "作業の前後の記録（wp nurevo status、llms.txt、画面写真、公開日時）を取る段取りを決めた。",
            "AIの回答は変わること、表示や順位を保証しないことを、見積書と提案書に書いた。",
          ],
        },
      ],
      faqs: [
        { q: "AI検索対策（AIO・LLMO）に補助金は使えますか？", a: "持続化補助金では、ウェブサイト関連費の対象例に「効果や作業内容が明確なウェブサイトのSEO対策」があり、作るページや実装する内容がはっきりしたAI検索対策は、その形で計上できる可能性があります。ただし第20回は上限30万円（税込）で、コンサルティング・アドバイスの費用や成功報酬型の費用は対象外です。最終的な判断は審査と事務局が行います。" },
        { q: "AI検索対策だけで持続化補助金を申請できますか？", a: "第19回の公募要領では、ウェブサイト関連費だけでの申請はできないとされていました。第20回の新旧対照表にはこの点の記載がないため、最新の公募要領で確かめてください。いずれにしても、販路開拓の計画の中にサイトの更新を位置づける形になります。" },
        { q: "月額のAI検索対策サービスは対象になりますか？", a: "補助事業の期間内の分に限られ、すでに使っているソフトウェアの更新料は対象外です。期間が終わったあとの月額の費用は、補助金とは別にお客様が負担する前提で提案してください。" },
        { q: "採択されたらすぐ作業を始めてよいですか？", a: "いいえ。対象になるのは交付決定日より後の発注・契約・支払いです。採択の発表と交付決定は別なので、交付決定の通知が届いてから発注書・契約書を交わしてください。" },
        { q: "制作会社が申請書を代わりに書いてもよいですか？", a: "報酬を得て官公署に出す書類を作ることは行政書士の業務で、2026年1月1日施行の改正で「いかなる名目によるかを問わず報酬を得て」と条文に明記されました。制作会社は見積書と作業の説明を出し、申請書はお客様が書くか、行政書士に頼むよう案内してください。" },
        { q: "デジタル化・AI導入補助金でホームページやAI検索対策はできますか？", a: "この制度は、事務局に登録されたITツールとその導入が対象です。制作会社が作るサイトの制作費をそのまま申請する形ではありません。使いたいツールが登録されているか、登録された支援事業者を通すかを、事務局の情報で確かめてください。" },
        { q: "補助金を使えばAIに必ず表示されますか？", a: "いいえ。AIの回答は日や聞き方で変わり、補助金の有無とも関係ありません。補助金の書類でも、お客様への説明でも、表示や順位を約束しないでください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "提案の前に、お客様のサイトをAIがどう読んでいるか確かめる",
        body: "無料チェックは登録不要で、URLを入れるだけで構造化データ・llms.txt・AIクローラの許可の状態がわかります。作業の前後の比較にも使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressはそれぞれの権利者の商標です。Nurevoはこれらの企業や、補助金の事務局・行政機関と提携・承認の関係にありません。",
    },
    en: {
      title: "AI Search Work and Japanese Subsidies: Agency Notes | Nurevo",
      description: "For agencies in Japan: how AEO/LLMO work fits the Jizokuka subsidy round 20 (300,000 yen web cap), ordering after the grant decision, no cashback, and WordPress evidence.",
      h1: "Funding AI Search Optimization With Japanese Small-Business Subsidies: What Agencies Can Propose and What They Must Not Do",
      lead: "In Japan, AI search work (AEO, GEO, LLMO) can sometimes be claimed under the Small Business Sustainability Subsidy (Jizokuka) as a website cost, because the guidelines list \"SEO work with clear effects and tasks\" as an eligible example. In round 20, though, website costs are capped at 300,000 yen including tax, nothing ordered or contracted before the grant decision counts, and consulting or advice fees and success-based fees are excluded. Quote the work as specific pages, data and publication dates rather than an \"AI optimization package\", and expect the client, not the agency, to write the application.",
      intro: [
        "Written 3 December 2026 (JST). This guide is for web agencies, SEO firms and WordPress care companies in Japan that propose AI search work to small clients such as shops, clinics, salons, law and tax offices and builders. Subsidy rules change with every round. Everything here is based on documents we could read on 3 December 2026; check the latest application guidelines (koubo youryou) before you apply. This is not legal or application advice.",
        "AI answers change from day to day and with the wording of the question. With or without a subsidy, nobody can promise that a business will appear in ChatGPT or Perplexity. Do not write that kind of promise into a subsidy application or a quote either.",
      ],
      sections: [
        {
          heading: "What the top pages on this topic leave out",
          paragraphs: [
            "We read seven Japanese pages ranking for \"SEO subsidy\", \"website subsidy 2026\" and \"AIO subsidy\", and five English pages that explain Japanese subsidies (3 December 2026). Most are written by agencies or service companies and explain rates, caps and the application flow well. They mostly skip the following.",
          ],
          table: {
            head: ["Missing", "Why it matters"],
            rows: [
              ["How to describe AI search work so it fits the eligible categories", "A line such as \"LLMO package\" cannot be told apart from consulting or advice fees"],
              ["How monthly fees are treated", "AI search work is ongoing, but costs beyond the grant period and renewals of software already in use are not eligible"],
              ["What an agency must not do", "Cashback, success-based fees and writing the application for a fee are rarely covered together"],
              ["Evidence for the completion report", "No steps for recording that the work was done and published within the grant period"],
              ["Outdated names in English pages", "Some still say \"IT Introduction Subsidy\" and do not mention the 2026 Digitalization and AI Introduction Subsidy"],
            ],
            caption: "This lists gaps that matter when AI search work is combined with a subsidy, not a review of individual pages.",
          },
        },
        {
          heading: "Which subsidy relates to which work",
          table: {
            head: ["Program", "How it relates to AI search work", "Confirmed as of December 2026"],
            rows: [
              ["Small Business Sustainability Subsidy (general type, standard track)", "Website updates and SEO work can be included as website costs within a plan to win new customers", "Round 20: two thirds of costs, up to 500,000 yen (up to 2.5 million yen with special provisions); website costs up to 300,000 yen including tax"],
              ["Digitalization and AI Introduction Subsidy 2026 (formerly the IT Introduction Subsidy)", "Covers IT tools registered with the secretariat. It is not a way to claim an agency's site-building fee as such", "Standard track: 50,000 to under 1.5 million yen for 1 to 3 processes, 1.5 to 4.5 million yen for 4 or more; one half of costs, two thirds with wage conditions"],
              ["Local government subsidies", "Some cover building or improving a website", "Amounts, scope and deadlines differ by municipality. Ask the client's local government or chamber of commerce"],
            ],
            caption: "Amounts and rates are from public documents we could read on 3 December 2026.",
          },
          after: [
            `Sources (in Japanese): [J-Net21 (Sustainability Subsidy round 20)](${SRC.jnet20}), [round 20 change table](${SRC.diff20}), [J-Net21 (Digitalization and AI Introduction Subsidy 2026)](${SRC.jnetDx}), [SME Agency summary](${SRC.metiDx}), [Mirasapo plus](${SRC.mirasapoDx}).`,
            "For small clients, the program that usually matters is the Sustainability Subsidy, so the rest of this guide focuses on it. For the Digitalization and AI Introduction Subsidy you first need to check that the tool is registered with the secretariat and that a registered support vendor is involved; the name of a tool alone does not tell you it qualifies.",
          ],
        },
        {
          heading: "Round 20 of the Sustainability Subsidy: numbers and dates",
          paragraphs: [
            `Applications for round 20 (general type, standard track) opened on 5 November 2026 and close on 15 December 2026 at 17:00. Requests to the local society or chamber of commerce for the business support plan (Form 4) close on 4 December 2026, earlier than the application deadline ([J-Net21](${SRC.jnet20}), [Mirasapo plus](${SRC.mirasapo20}), [change table](${SRC.diff20})).`,
          ],
          table: {
            head: ["Item", "Round 20 (change from round 19)"],
            rows: [
              ["Subsidy rate", "Two thirds; three quarters for loss-making businesses using the wage-increase provision"],
              ["Cap", "500,000 yen; +500,000 yen with the invoice provision, +1.5 million yen with the wage-increase provision, +2 million yen with both"],
              ["Watch out", "If any requirement of a special provision is not met, the whole grant becomes ineligible, not just the extra amount"],
              ["Website cost cap", "300,000 yen including tax. In round 19 it was a quarter of the requested grant, up to 500,000 yen"],
              ["Advertising costs", "New cap of 300,000 yen including tax; an application with advertising costs alone is not accepted"],
              ["Results", "Expected around March 2027"],
              ["Grant period", "From the grant decision date to 31 March 2028"],
              ["Disposal restriction", "A website or system made or updated for 500,000 yen or more (excluding tax) becomes restricted property, usually for five years"],
            ],
            caption: "The round 20 guidelines have been revised (the change table is version 7, 27 May 2026). Check the latest version before applying.",
          },
          after: [
            "The round 19 guidelines stated clearly that an application with website costs alone is not accepted. The round 20 change table has no row on this point, so check the latest guidelines. Either way, an \"AI search only\" subsidy proposal rarely works; the website update has to sit inside a plan for a new product or sales channel.",
            "We could not confirm the dates of the next round when writing this guide.",
          ],
        },
        {
          heading: "How to word the quote: likely and unlikely to count",
          paragraphs: [
            "The round 20 change table lists, as eligible website costs, \"SEO work on the website with clear effects and tasks\" and \"creating or updating the company's own website to sell products\". As ineligible it lists consulting and advice fees related to websites and systems, renewal fees for software already in use, and websites or landing pages that were not in operation within the grant period. Applied to AI search work, that gives roughly the following.",
          ],
          table: {
            head: ["Line in the quote", "Rough judgement", "Why"],
            rows: [
              ["\"AI search optimization (LLMO) package, X yen a month\"", "Unlikely", "It does not say what is made or published, so it cannot be told apart from advice"],
              ["\"Three new service pages (price, duration and how to book)\"", "Likely", "What is made and published is clear"],
              ["\"FAQ page (20 questions) with structured data\"", "Likely", "The tasks and deliverables can be counted"],
              ["\"Structured data for business details (hours, closing days, service area) and an llms.txt file\"", "Likely", "You can show which file gets what"],
              ["\"AI search audit and advice\"", "Unlikely", "Close to the consulting and advice example"],
              ["\"Fee per appearance in AI answers\"", "Not eligible", "Costs charged by results or counts and success-based fees are excluded (round 19 guidelines)"],
              ["\"Monthly operation and maintenance (12 months)\"", "Partly", "Only the part inside the grant period; renewals of software already in use are excluded"],
            ],
            caption: "These are rough judgements only. The reviewers and the secretariat decide. Ask the chamber of commerce or the secretariat about unclear costs before applying.",
          },
          after: [
            `Google says its generative AI features have no extra requirements and need no special optimization ([Google Search Central](${SRC.aiEn})). In practice, AI search work means turning the client's facts (prices, hours, service area, common questions) into clear pages and structured data, which is easy to describe as SEO work with clear tasks. Work that ends with an explanation of how AI works, or with an audit alone, is safer to leave out of a subsidy quote.`,
            "Round 20 also asks for an expected increase in sales or gross profit. Tie each AI search page to the product or service whose enquiries or bookings it should support in the client's plan, but do not promise a number of AI appearances or a ranking.",
          ],
        },
        {
          heading: "What an agency must not do",
          list: [
            `Take an order, sign a contract or start work before the grant decision. The round 19 guidelines exclude orders, contracts and payments made before the grant decision date ([round 19 guidelines](${SRC.koubo19})). The results announcement and the grant decision are different days, so \"we were selected, let's start\" can still be too early.`,
            "Offer cashback or \"effectively free\" deals. Selling in a way that reduces or removes the client's own share, cashback included, is treated as contrary to the purpose of the subsidy.",
            "Put success-based fees in the claim. Costs charged according to sales or counts, and success fees, are not eligible.",
            `Write the application for a fee. The amended Administrative Scriveners Act, in force since 1 January 2026, now states that non-scriveners may not do such document work \"for a fee under any name, on request from another person\" ([EY Administrative Scrivener Corporation, Japanese](${SRC.ey})). Provide the quote and a description of the work, and suggest the client writes the application or asks an administrative scrivener (gyoseishoshi).`,
            "Hold the client's GBizID login. The round 19 guidelines ask applicants not to hand their GBizID to supporters, and outside supporters who helped must be named in the application.",
            "Raise the price because a subsidy is coming. Quote a price you would also charge without the subsidy, so a rejection does not turn into a dispute.",
          ],
        },
        {
          heading: "From proposal to completion report",
          list: [
            "Agree with the client on work that is needed with or without a subsidy: which products or services, and which facts go onto pages.",
            "Split the quote by page, by structured data and by planned publication date, and keep it to an amount that can be published within the grant period.",
            "The client consults the local society or chamber of commerce and requests the business support plan (Form 4). For round 20 the cut-off is 4 December 2026.",
            "The client writes the business plan and the project plan and applies by the deadline. The agency answers questions and provides the quote, nothing more.",
            "After the results, wait for the grant decision notice before exchanging the order and contract. Check the dates are after the decision date.",
            "Do the work and publish within the period. Record the state of the site before and after (next section).",
            "Give the client the invoice, the payment record and the deliverables (published URLs and screenshots) for the completion report. The subsidy is paid after the report, so the client pays the full amount first.",
          ],
        },
        {
          heading: "Keeping before-and-after evidence in WordPress",
          paragraphs: [
            `The completion report has to show what was made and published within the period. On a WordPress site, a page's publication date is the post's publish time, and structured data and llms.txt can be checked at their public URLs. On sites with the free Nurevo AIO plugin ([WordPress.org](${WP_ORG})), the WP-CLI command wp nurevo status writes out what the site publishes (the state of structured data, llms.txt and other output). The plugin costs nothing, so it is not an eligible cost itself; what can be eligible is the agency's work.`,
          ],
          code: EVIDENCE,
          after: [
            "As in the example, take the same record once after the grant decision and before the work, and once after the work is published. Add the URLs and publication times of changed pages and screenshots of the admin screens to the work log.",
            "From the outside, [the free check](/check) compares structured data, llms.txt and AI crawler access before and after. For how AI answers look, Free and Standard sites get a monthly free AI check (three questions on Perplexity). Both results vary, so report them separately from the facts of the work.",
            "Nurevo works alongside Yoast SEO, Rank Math, All in One SEO and Slim SEO, and from 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data. The client does not need to change SEO plugins.",
          ],
        },
        {
          heading: "After the grant period",
          paragraphs: [
            "Pages paid for with a subsidy go stale when prices or hours change, and AI answers can keep repeating the old facts. Propose the updates after the grant period from the start as a separate maintenance or monthly contract. Pricing is covered in [how to estimate AEO work](/guide/agency-aeo-estimate-work-hours) and running it in [offering AEO as a monthly service](/guide/agency-aeo-monthly-service).",
            `Paid Nurevo plans are taken out by the client, with the client's own consent (Standard USD 20 a month, Pro from USD 99 a month). Agencies can join the partner program, a referral model, and receive a commission based on referred clients' fees ([partner program](${PARTNER})). The commission is paid by Nurevo to the agency and does not reduce the client's own share. Whether to include a Nurevo fee in a subsidy claim is for the client to decide from the guidelines, given the rules on software renewals and costs beyond the grant period.`,
          ],
        },
        {
          heading: "Checklist before proposing",
          list: [
            "Read the latest guidelines for the subsidy (version and date).",
            "Shared the Form 4 cut-off and the application deadline with the client.",
            "Split the quote by page, structured data and planned publication date.",
            "Removed lines that are only \"package\", \"audit\" or \"advice\" from the part to be claimed.",
            "Checked that website costs stay under the cap (300,000 yen including tax in round 20).",
            "Offered no success fees, cashback or \"effectively free\" deals.",
            "Told the client they write the application (or use an administrative scrivener) and did not take their GBizID.",
            "Agreed that orders and contracts come after the grant decision.",
            "Planned the before-and-after records (wp nurevo status, llms.txt, screenshots, publication times).",
            "Wrote in the quote and proposal that AI answers vary and that appearance or ranking is not guaranteed.",
          ],
        },
      ],
      faqs: [
        { q: "Can a Japanese subsidy pay for AI search optimization (AIO, LLMO)?", a: "Under the Sustainability Subsidy, \"SEO work on the website with clear effects and tasks\" is an eligible example of website costs, so AI search work with clearly defined pages and implementation may be claimed that way. In round 20 the cap is 300,000 yen including tax, and consulting, advice and success-based fees are excluded. The reviewers and the secretariat make the final call." },
        { q: "Can we apply for AI search work alone?", a: "The round 19 guidelines said an application with website costs alone is not accepted. The round 20 change table does not cover this point, so check the latest guidelines. Either way the website update has to sit inside a plan to win new customers." },
        { q: "Is a monthly AI search service eligible?", a: "Only the part inside the grant period, and renewals of software already in use are excluded. Propose monthly costs after the grant period as something the client pays separately." },
        { q: "Can we start once the client has been selected?", a: "No. Only orders, contracts and payments after the grant decision date count. Selection and the grant decision are separate, so exchange the order and contract only after the grant decision notice arrives." },
        { q: "Can the agency write the application for the client?", a: "Preparing documents for government offices for a fee is administrative scriveners' work, and an amendment in force since 1 January 2026 added the words \"for a fee under any name\" to the law. Provide the quote and a description of the work, and suggest the client writes the application or uses an administrative scrivener." },
        { q: "Does the Digitalization and AI Introduction Subsidy cover websites or AI search work?", a: "It covers IT tools registered with the secretariat and their introduction. It is not a way to claim an agency's site-building fee as such. Check with the secretariat whether the tool is registered and whether a registered support vendor is involved." },
        { q: "Does a subsidy make a business appear in AI answers?", a: "No. AI answers vary by day and by wording, whatever the funding. Do not promise appearance or ranking in subsidy documents or to the client." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before proposing, see how AI reads the client's site",
        body: "The free check needs no sign-up: enter a URL to see structured data, llms.txt and AI crawler access. It also works for before-and-after comparisons.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and WordPress are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies or by any subsidy secretariat or government body.",
    },
  },
};
