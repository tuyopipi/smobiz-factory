// Content page (agencies): turning menu, price and allergen updates for
// restaurant clients into a monthly service with AI search in mind — one
// menu ledger as the source, what to agree with the restaurant (who confirms
// allergens and prices), the order of updates (site → Google Business
// Profile → gourmet / booking / delivery sites), per-channel rules, WordPress
// steps for agencies running many restaurant sites, pricing the work, and
// how to check and report. Separate from restaurant-ai-search (what a
// restaurant should publish: menu as text, tax-inclusive prices, allergen
// rules, Menu/MenuItem markup — this page links there for the rules and does
// not repeat the JSON-LD/PHP), agency-aeo-monthly-service (the general AEO
// retainer), agency-content-refresh-service (articles) and
// agency-review-reply-service-ai-search (review replies).
//
// Written 2026-12-01 11時 (JST).
//
// Outside facts and where they were read:
// - 帝国データバンク「食品主要195社」価格改定動向調査 2026年8月 (PR TIMES, 2026-07-31):
//   2026年8月 2,311品目, 9月 4,531品目, 1～11月の判明分 1万8,347品目, 原材料高 90.9%,
//   物流費 65.8%, 包装・資材 64.0%; 2025年通年 2万609品目 (TDB release 2025-12-26 via
//   財経新聞: 2万609品目, 前年 1万2,520品目). These are manufacturers' products, not
//   restaurant menu prices — the article says so. (read 2026-12-01)
// - Google Business Profile help 9455840 (en; the ja URL returned English, read
//   2026-12-01): changes can take 24–48 hours to show on Maps and Search; Google may
//   transcribe menu data from the business website, with an opt-out (webmasters
//   3035947); to update a menu across multiple profiles use the Business Profile API;
//   a menu provided by the API may not have the editor; AI menu import is experimental.
//   Search Engine Land (Claudia Tomina, undated) on PDF menu upload: multi-page PDFs
//   accepted, review before publishing; the earlier SEL article on photo import noted
//   prices added to a menu that had none (author's test).
// - Reused from restaurant-ai-search (read 2026-11-28): 消費者庁 ハンドブック (外食は義務の
//   対象外、容器包装は必要), 改正概要 R8-04-01 (カシューナッツ→特定原材料、9品目), 事務連絡
//   (ピスタチオ→準ずるもの、20品目), 外食・中食の手引き (コンタミ、把握できなければ安易に
//   出さない、最新に), 財務省 総額表示, OpenAI Businesses in ChatGPT (beta; restaurants:
//   only existing US listings), FDA FASTER Act (9), Food Code 2022 3-602.12(C), UK
//   technical guidance (14 allergens, distance selling), FSA best practice.
// - PRONIアイミツ (upd 2026-08-10; paid listings): 保守 月額5,000円〜3万円程度 (no basis
//   shown); a vendor's update plan 月額6,300円 for up to 4 changes. Used only with that
//   caveat in ja; not used in en.
// - Top articles read 2026-12-01 (structure only): JA — issoh 19944 (2026-11-17),
//   お名前.com column 79 (2026-06-25, upd 07-16), XServer bizhp (2025-12-16),
//   CrowdWorks 3189 (2019-06-11, upd 2023-09-11), マネーフォワード 2006 (2025-06-30, upd
//   2026-04-01), assist-all 4327 (2026-01-31, upd 07-13), commercepick 106835
//   (2026-11-13), アイミツ (upd 2026-08-10). EN — SEL 448434 and 444429 (undated), Google
//   help 9455840, Milestone Menu Manager (2022-05-23), Marqii x2 (2026-05-08;
//   2025-03-21), orders.co (2025-07-16), Yext (2026-06-18), ChowNow (2025-03-20, upd
//   2026-01-08).
// Not stated: market prices for menu-update retainers beyond the one caveated listing,
// the GBP user roles (help 3403100 not read), the 2027 takeout tax-rate change (not
// verified), whether any AI uses a page's "last updated" date, survey figures from
// vendor blogs without a source.
//
// Nurevo facts (readme 0.9.2, docs/developers.md): 「飲食店・カフェ」 → Restaurant;
// servesCuisine / hasMenu via webmcp_canary_business_node; services up to 20; FAQPage
// only where the Nurevo FAQ block / [nurevo_faq] is shown; per-page FAQ and llms.txt
// exclusion in the editor sidebar; llms.txt cached and rebuilt when posts or settings
// change (Cache-Control max-age=300); Settings > Tools export/import JSON (output
// switches, business details, FAQ, services; no keys); WP-CLI wp nurevo status /
// diagnose / export / import; REST GET /wp-json/nurevo/v1/status; 0.9.1 coexists with
// SEO SIMPLE PACK and VK All in One Expansion Unit. Free monthly AI check: three
// Perplexity questions built from type and area, never the name. Pro from ¥14,800 /
// USD 99 on Perplexity (ChatGPT once configured). Partner: branded monthly reports,
// multi-site dashboard, 40% referral (approval required).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  tdb2026: "https://prtimes.jp/main/html/rd/p/000001397.000043465.html",
  tdb2025: "https://www.zaikei.co.jp/releases/3244221/",
  gbpMenu: "https://support.google.com/business/answer/9455840?hl=ja",
  gbpMenuEn: "https://support.google.com/business/answer/9455840?hl=en",
  gbpOptOut: "https://support.google.com/webmasters/answer/3035947?hl=en",
  gbpApi: "https://developers.google.com/my-business/reference/rest/v4/FoodMenus",
  selPdf: "https://searchengineland.com/google-business-profiles-ai-transcribed-menu-upload-just-got-better-448434",
  selPhoto: "https://searchengineland.com/google-business-profile-ai-menu-photo-444429",
  caaHandbook: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_210514_01.pdf",
  caaReform: "https://www.caa.go.jp/policies/policy/food_labeling/food_labeling_act/assets/food_labeling_cms201_260401_06.pdf",
  caaPistachio: "https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_260401_03.pdf",
  jfGuide: encodeURI("https://www.jfnet.or.jp/wp/wp-content/uploads/2025/08/【食の安全・安心関連アレルゲン】外食・中食におけるアレルゲン情報の提供に向けた手引き.pdf"),
  mofSougaku: "https://www.mof.go.jp/tax_policy/summary/consumption/210107guideline_sougaku.pdf",
  openaiHelp: "https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt",
  imitsu: "https://imitsu.jp/list/hp-design/restaurant/",
  fdaSesame: "https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen",
  fdaFoodCode: "https://www.fda.gov/food/retail-food-industryregulatory-assistance-training/addition-2022-food-code-sesame-added-major-food-allergen",
  ukTech: "https://www.gov.uk/government/publications/food-allergen-labelling-and-information-requirements-technical-guidance/food-allergen-labelling-and-information-requirements-technical-guidance",
  ukBest: "https://www.gov.uk/government/publications/allergen-information-for-non-prepacked-foods-best-practice/allergen-information-for-non-prepacked-foods-best-practice",
};

const LEDGER_JA = `【メニュー台帳（1店舗1枚。サイト・GBP・各サイトはここから直す）】
品目ID    ：L-03（品名が変わっても変えない）
品名      ：日替わり焼き魚定食
説明      ：ご飯・味噌汁・小鉢つき。魚は日によって変わります
価格      ：店内 1,200円（税込）／持ち帰り 1,180円（税込）
提供      ：平日 11:30〜14:00、売り切れ次第終了
アレルギー：店が確認したもの「小麦・大豆（味噌汁）」／魚は日によって異なる
          ：同じ調理場で えび・かに・くるみ・カシューナッツ を扱います
確認      ：店長 山田（2026-12-01、メールで確認）
掲載先    ：サイト／Googleビジネスプロフィール／グルメサイトA／デリバリーB
変更履歴  ：2026-12-01 店内 1,100円→1,200円（仕入れ値の上昇）`;

const LEDGER_EN = `[Menu ledger — one per location; every channel is updated from it]
Item ID   : L-03 (never changes, even if the name does)
Name      : Grilled fish set (daily)
Desc.     : With rice, miso soup and a side; the fish changes daily
Price     : Dine-in $16.00 / Takeout $15.50 (state whether tax is included)
Served    : Mon–Fri 11:30–14:00, until sold out
Allergens : Confirmed by the restaurant: wheat, soy (miso soup); fish varies by day
          : Shrimp, crab, tree nuts are handled in the same kitchen
Confirmed : Store manager, by email, 2026-12-01
Channels  : Website / Google Business Profile / Booking site A / Delivery app B
History   : 2026-12-01 dine-in $15.00 → $16.00 (ingredient costs)`;

const RULES_JA = `【メニュー更新の取り決め（店と合意する1枚）】
依頼の窓口：店側1人（店長など）。LINE・メールのどちらかに決め、口頭の依頼は受けない
制作会社だけで直してよいもの：誤字、写真の差し替え、品切れの一時表示
店の文面での確認が要るもの：価格、品目の追加・終了、アレルギー情報、
  産地・「国産」「手作り」などの言葉、提供時間、店内と持ち帰りの価格の違い
制作会社が決めないこと：アレルゲンの有無、産地の表示、割引・キャンペーンの条件
期限：通常の依頼は◯営業日以内／アレルギー情報の変更と提供中止は受けた当日
掲載先の範囲：サイト・Googleビジネスプロフィール・（契約した）グルメ・予約・デリバリー
  ※各サイトの管理画面は店のアカウントに制作会社を担当者として追加してもらう
記録：依頼日・内容・確認した人・反映した日（掲載先ごと）`;

const RULES_EN = `[Menu update agreement — one page signed off with the restaurant]
Requests come from: one named person (e.g. the manager), by one channel (email or chat); no verbal requests
We change without asking: typos, photo swaps, temporary "sold out" notes
Written confirmation needed: prices, new or dropped items, allergen information,
  origin or "homemade"/"local" claims, serving times, dine-in vs takeout price differences
We never decide: whether an allergen is present, origin claims, discount terms
Deadlines: normal requests within X business days; allergen changes and withdrawn items the same day
Channels in scope: website, Google Business Profile, and the booking/delivery sites in the contract
  (we are added as a user on the restaurant's own accounts — no shared passwords)
Log: request date, change, who confirmed, date published on each channel`;

export default {
  slug: "agency-restaurant-menu-update-service",
  targetQueries: [
    "飲食店 メニュー更新 代行 月額",
    "飲食店 ホームページ 更新代行 制作会社 AI検索",
    "メニュー 価格改定 Googleビジネスプロフィール 反映",
    "restaurant menu update service agency",
    "keep restaurant menu consistent Google Business Profile website",
    "restaurant menu management retainer AI search",
  ],
  related: ["restaurant-ai-search", "agency-aeo-monthly-service", "agency-review-reply-service-ai-search", "fix-business-listings-ai-search", "multi-location-business-ai-search"],
  locales: {
    ja: {
      title: "飲食店のメニュー更新を月額サービスにする：制作会社の手順と確認表 | Nurevo",
      description: "メニューは毎月変わり、サイト・Googleビジネスプロフィール・グルメサイトの食い違いはAIの誤答の原因になります。制作会社がメニュー更新を月額で受けるときの台帳、取り決め、更新の順番、アレルギー情報の扱いをまとめました。",
      h1: "飲食店のメニュー更新を月額サービスにする：台帳・取り決め・更新の順番と確認表",
      lead: "飲食店のメニュー更新を月額サービスにするなら、「1枚のメニュー台帳を正本にし、価格とアレルギー情報は店の文面での確認を取ってから、自社サイト→Googleビジネスプロフィール→グルメ・予約・デリバリーの順に同じ日に直し、何をいつ直したかを毎月報告する」形にしてください。AIはサイトと各サイトの両方を読むので、どこか1か所に古い価格が残ると、それが答えに出ることがあります。アレルギー情報の有無を決めるのは店で、制作会社は確認の記録を残す役です。",
      intro: [
        "作成日：2026年12月1日（日本時間）。帝国データバンクの発表、Googleビジネスプロフィールのヘルプ（メニューエディタ）を同じ日に読み、消費者庁のアレルギー表示の資料と財務省の総額表示は2026年11月28日に読んで確認しました。",
        "この記事は、飲食店のホームページを作った後の保守や更新を受けている制作会社・Web担当の代行会社向けです。店が何を載せるべきか（メニューを文字で書く、税込価格、アレルギー情報の書き方、構造化データ）は[飲食店のAI検索対策](/guide/restaurant-ai-search)にまとめたので、ここでは「それを毎月どう回し、どう料金にするか」を扱います。更新を続けても、AIの回答に店が必ず出るわけではありません。AIの回答は日や聞き方で変わります。",
      ],
      sections: [
        {
          heading: "なぜメニュー更新は「月額」に向いているのか",
          paragraphs: [
            "帝国データバンクの調査では、主要な食品メーカー195社の値上げは2025年の1年間で2万609品目でした。2026年も、7月31日の発表時点で1〜11月の判明分が1万8,347品目あり、9月だけで4,531品目です。理由は原材料高（90.9%）、物流費（65.8%）、包装・資材（64.0%）が上位でした。これは飲食店のメニュー価格そのものの統計ではありませんが、仕入れの値上がりが続き、店の価格改定が一度で終わらないことを示しています。",
            "さらに、価格の載る場所は1つではありません。自社サイト、Googleビジネスプロフィール、グルメサイト、予約サイト、デリバリーアプリ、店内の紙のメニュー。Googleのヘルプによると、Googleビジネスプロフィールのメニューの変更はマップと検索に出るまで24〜48時間かかることがあり、Googleが店のサイトからメニューを読み取ってプロフィールに載せることもあります。つまり、サイトが古いままだと、直したはずのプロフィールに古い情報が戻りかねません。",
          ],
          after: [
            `出典：[帝国データバンク 2026年8月の値上げ（2026-07-31）](${SRC.tdb2026})、[帝国データバンク 2025年通年（2025-12-26）](${SRC.tdb2025})、[Googleビジネスプロフィール ヘルプ：メニューエディタ](${SRC.gbpMenu})。`,
            "毎回のスポット対応では、どこを直したかの記録が残らず、掲載先の一部が漏れがちです。月額にする価値は「直す作業」より、「どこに何が載っているかを制作会社が把握し続けること」にあります。",
          ],
        },
        {
          heading: "上位の記事に書かれていなかったこと",
          paragraphs: [
            "「飲食店 ホームページ 更新代行」「飲食店 メニュー更新」「restaurant menu management」などで上位に出る日本語8本と英語9本を、2026年12月1日に読みました。サイトの作り方やメニュー管理ツールの紹介は多いのですが、更新を受ける側の運用は抜けていました。",
          ],
          table: {
            head: ["抜けていたこと", "この記事で書いたこと"],
            rows: [
              ["毎月の更新の流れ（誰が頼み、誰が確認し、どの順に直すか）がない", "台帳1枚、取り決め1枚、更新の7手順"],
              ["アレルギー情報を誰が確かめるかに触れた記事がない", "店の文面での確認と記録。制作会社は有無を判断しない"],
              ["Googleビジネスプロフィールの反映時間やサイトからの読み取りに触れた記事が少ない", "掲載先ごとの直し方の表（24〜48時間、複数店舗はAPI）"],
              ["日本語の記事は制作費が中心で、更新の料金の組み立てがない。英語はツールの宣伝が中心", "作業の単位で組むメニュー表。相場は根拠が示されたものがないと明記"],
              ["WordPressでの作り方と、何店舗も受け持つときの管理がない", "メニューのページの作り方、設定の書き出し、WP-CLIでの一括確認"],
            ],
          },
        },
        {
          heading: "元データを1つにする：メニュー台帳",
          paragraphs: [
            "最初に、店舗ごとにメニュー台帳を1枚作ります。スプレッドシートで十分です。サイトもGoogleビジネスプロフィールも各サイトも、この台帳から直します。店から「ランチを100円上げたい」と言われたら、まず台帳を直し、そこから掲載先に広げます。",
          ],
          code: LEDGER_JA,
          after: [
            "品目IDは品名が変わっても変えません。どの掲載先のどの品目が同じものかを追えるようにするためです。",
            "価格は税込の総額で書きます。財務省の説明では、総額表示はメニュー表やウェブを含め、表示する媒体を問いません。店内と持ち帰りで価格が違うなら、両方を書きます。",
            "アレルギー情報は「店が確認したもの」と「同じ調理場で扱うもの」を分け、確認した人と日付を必ず残します。",
          ],
        },
        {
          heading: "始める前に、店と決めること",
          paragraphs: [
            "メニューは店の名前で公開され、価格もアレルギー情報も店の責任です。制作会社が良かれと思って直した一文が、店の決めていない約束になることがあります。最初に次の1枚を作って合意しておきます。",
          ],
          code: RULES_JA,
          after: [
            "各サイトの管理画面は、店のパスワードを預かるのではなく、店のアカウントに制作会社を担当者として追加してもらいます（Googleビジネスプロフィールの権限の種類はGoogleのヘルプで確認してください）。契約が終わったら外してもらうことも、取り決めに書いておきます。",
          ],
        },
        {
          heading: "1回の更新の流れ",
          list: [
            "受け付け：決めた窓口からの依頼だけを受け、台帳の変更履歴に書きます。",
            "台帳を直す：価格・提供時間・アレルギー情報など、変わる列をすべて直します。値上げなら店内と持ち帰りの両方を確かめます。",
            "店に確認する：価格・品目・アレルギー情報・産地などの言葉は、直した台帳の行を送り、文面で「これで良い」をもらいます。確認した人と日付を台帳に書きます。",
            "自社サイトを直す：サイトを正本にします。メニューのページの本文（HTMLの文字）を直し、ページの「最終更新日」も更新します。",
            "Googleビジネスプロフィールを直す：メニューエディタで同じ品目・価格に直します。反映まで24〜48時間かかることがあるので、翌々日に表示を確かめます。",
            "グルメ・予約・デリバリーを直す：契約した掲載先を、台帳の「掲載先」の列の順に直します。各サイトの規約や入力の決まりは、それぞれの管理画面のヘルプに従います。",
            "記録する：掲載先ごとに反映した日を台帳に書き、月次の報告に入れます。",
          ],
          after: [
            "アレルギー情報の変更（仕入れ先が変わってナッツを使うようになった、など）と、提供の中止は、この流れを待たずにその日のうちに直します。古い情報のまま「使っていません」と読まれる時間をなくすためです。",
          ],
        },
        {
          heading: "掲載先ごとの直し方",
          table: {
            head: ["掲載先", "役割", "直すときの注意"],
            rows: [
              ["自社サイト", "正本。AIも人も最後に確かめに来る場所", "メニューを画像やPDFだけにせず、本文の文字で。税込の総額。最終更新日を表示"],
              ["Googleビジネスプロフィール", "地図と検索に出る。AIの回答の材料にもなる", "メニューエディタで品目と価格を直す。反映は24〜48時間かかることがある。Googleがサイトからメニューを読み取ることがあり、止める方法もヘルプにある。複数のプロフィールのメニューをまとめて直すにはBusiness Profile APIが必要で、APIで入れたメニューは管理画面で編集できないことがある"],
              ["Googleビジネスプロフィールの写真・PDFからの取り込み", "手入力を減らせる", "AIでの取り込みは試験的な機能。元のメニューになかった価格が入った例が報告されているので、公開前に1品ずつ確かめる"],
              ["グルメサイト・予約サイト", "比較のときに読まれる", "店のアカウントで直す。コースの内容と価格を台帳とそろえる"],
              ["デリバリーアプリ", "店内と価格が違うことが多い", "「デリバリー価格は店内と異なります」と台帳とサイトにも書いておく"],
              ["店内の紙のメニュー・黒板", "店が直す", "差し替えたら写真を送ってもらい、台帳と照らし合わせる"],
              ["ChatGPT のビジネス掲載", "2026年11月に始まったベータ", "飲食店は米国の既存の掲載を申請できるだけ（2026年11月時点）。日本の店は対象外として扱う"],
            ],
          },
          after: [
            `出典：[Googleビジネスプロフィール ヘルプ：メニューエディタ](${SRC.gbpMenu})、[メニューの読み取りを止める方法（英語）](${SRC.gbpOptOut})、[Business Profile API：FoodMenus](${SRC.gbpApi})、[Search Engine Land：PDFのメニューの取り込み](${SRC.selPdf})、[Search Engine Land：写真からの取り込み](${SRC.selPhoto})、[OpenAI ヘルプ：ChatGPT へのビジネスの登録（英語）](${SRC.openaiHelp})、[財務省：総額表示](${SRC.mofSougaku})。`,
          ],
        },
        {
          heading: "アレルギー情報は、店の確認があるものだけを載せる",
          paragraphs: [
            "消費者庁のハンドブックでは、飲食店で出す料理はアレルギー表示の義務の対象外です（容器包装に入れて売るものは対象）。ただ、義務がないからといって、何を書いてもよいわけではありません。外食・中食の業界向けの手引きは、調理場での混入（コンタミネーション）のおそれを伝えること、正確に把握できないなら安易に情報を出さないこと、情報を最新に保つことを求めています。",
            "2026年4月1日からはカシューナッツが表示義務のある特定原材料に加わって9品目に、ピスタチオが表示を勧める品目に加わって20品目になりました。店がこの変更を知らないまま古い一覧を使っていることがあります。台帳の列を見直すときに、店に一言伝えてください。",
          ],
          list: [
            "制作会社は「入っているか」を判断しません。台帳の行を店に送り、文面で確認をもらったものだけを載せます。",
            "1品ごとに「同じ調理場で扱う食材」と「最終確認日」を書きます。AIは1文だけを抜き出すことがあるので、その1文だけで誤解されない書き方にします。",
            "「アレルギーをお持ちの方は、ご来店前に店にお問い合わせください」と、問い合わせ先を同じページに書きます。",
            "日替わり・季節の品は「日によって異なります」と書き、固定の情報のように見せません。",
          ],
          after: [
            `出典：[消費者庁 食物アレルギー表示ハンドブック](${SRC.caaHandbook})、[改正の概要（2026-04-01）](${SRC.caaReform})、[ピスタチオの追加](${SRC.caaPistachio})、[外食・中食におけるアレルゲン情報の提供に向けた手引き](${SRC.jfGuide})。書き方の詳しい例は[飲食店のAI検索対策](/guide/restaurant-ai-search)にあります。`,
          ],
        },
        {
          heading: "WordPressでの作り方と、何店舗も受け持つときの管理",
          list: [
            "メニューは固定ページ1枚に、品目ごとの見出しか表で文字として書きます。PDFや写真は「印刷用」として添えるだけにします。",
            "ページの上に「最終更新：2026年12月1日」と書き、台帳を直した日と合わせます。",
            "Nurevo AEO を使う場合は、設定のサイト種類で「飲食店・カフェ」を選ぶと Restaurant として出ます。料理のジャンルやメニューのページのURLは、開発者向けのフィルターで足せます（コード例は[飲食店のAI検索対策](/guide/restaurant-ai-search)）。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と併用しても構造化データが重複しません。",
            "コースや貸切プランは「サービス」として入れられます（最大20件）。llms.txt はページや設定を変えると作り直されるので、メニューのページを直せば llms.txt の中身も追いつきます。",
            "「アレルギーの対応はできますか」「持ち帰りの価格は違いますか」のようによく聞かれる質問は、メニューのページに Nurevo FAQ ブロックで載せます。そのページだけに FAQPage が出ます。",
            "何店舗も受け持つときは、更新の前後に「設定 → ツール」で設定を書き出しておくと、元に戻せます（鍵や接続情報は書き出されません）。WP-CLI が使えるサーバーなら `wp nurevo status` で各サイトの出力の状態をまとめて確かめられます。",
          ],
        },
        {
          heading: "料金の組み立て方",
          paragraphs: [
            "メニュー更新の料金の相場を示す公的な資料は見つかりませんでした。制作会社の比較サイトには「保守は月額5,000円〜3万円程度」という記載がありますが、根拠は示されておらず、掲載は広告契約にもとづくものです。自社の作業時間から、次のような単位で組むのが説明しやすくなります。",
          ],
          table: {
            head: ["単位", "中身", "決めておくこと"],
            rows: [
              ["基本の更新", "月◯回までの価格・品目の変更を、契約した掲載先すべてに反映", "1回の範囲（品目数）、掲載先の数"],
              ["季節の入れ替え", "メニューの大きな入れ替え（年に数回）", "写真の撮影を含むか、別料金か"],
              ["当日対応", "アレルギー情報の変更・提供中止", "基本料金に含めるのが安全（後回しにする理由を作らない）"],
              ["掲載先の追加", "新しいデリバリーアプリなどへの登録と更新", "1掲載先ごとの月額"],
              ["月次の報告", "変更の記録、掲載先ごとの反映日、AIの回答の抜粋", "AIの回答は変わるので、登場や順位は約束しない"],
            ],
          },
          after: [
            `出典：[PRONIアイミツ 飲食店のホームページ制作会社（2026-08-10更新）](${SRC.imitsu})。`,
            "Nurevo のパートナー向けには、社名・ロゴ入りの月次レポート、複数サイトをまとめて見るダッシュボード、紹介したお客様の月額の40%（Stripe手数料控除後、承認制）の紹介報酬があります。詳しくは[パートナープログラム](/partner/)をご覧ください。",
          ],
        },
        {
          heading: "確かめ方と、月次の報告",
          list: [
            "台帳の「掲載先」の列を見て、すべての掲載先で反映日が埋まっているかを確かめます。",
            "Googleマップで店名を検索し、メニューと価格が台帳と同じかを見ます（直してから2日後）。",
            "毎月同じ言い方でAIに聞きます。例：「（店名）のランチはいくら？」「（店名）は持ち帰りできる？」「（地域）で（料理）の店を教えて」。回答の抜粋と日付を残し、古い価格や終わった品目が出ていないかを見ます。",
            "アレルギーについてAIに聞いたとき、AIが「安全です」と言い切っていないかも見ます。言い切っていたら、サイトの書き方（調理場の共通・問い合わせ先）を見直します。",
            "Nurevo の無料のAI診断では、月に1回、業種と地域から作った3つの質問を Perplexity に聞いて結果を残せます。Pro（月14,800円〜）では Perplexity での登場を続けて測り（ChatGPT は設定され次第）、回答の抜粋に誤りがあるかどうかを人が印付けできます。メニューの更新だけの効果を切り分けて測ることはできません。",
          ],
          after: [
            "報告は「何回直したか」より、「どの掲載先で、いつ、何を直したか」と「AIの回答に古い情報が残っていたか」を中心にします。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "店舗ごとにメニュー台帳が1枚あり、品目IDが振ってある",
            "取り決め1枚を店と合意している（窓口、確認が要るもの、期限）",
            "価格・アレルギー情報・産地の言葉は、店の文面での確認を記録している",
            "価格は税込の総額で、店内と持ち帰りの違いを書いている",
            "自社サイトを最初に直し、最終更新日を更新している",
            "Googleビジネスプロフィールの反映を2日後に確かめている",
            "契約した掲載先すべての反映日を台帳に書いている",
            "アレルギー情報の変更と提供中止は当日に直している",
            "管理画面はパスワードではなく、担当者の追加でアクセスしている",
            "月次の報告で、AIの回答に古い情報が残っていないかを伝えている",
          ],
        },
      ],
      faqs: [
        { q: "メニューはPDFで載せてはいけませんか？", a: "PDFを添えるのは構いませんが、それだけにしないでください。本文の文字で品目と価格を書いておくと、AIも人も確実に読めます。Googleビジネスプロフィールも店のサイトからメニューを読み取ることがあります。" },
        { q: "Googleビジネスプロフィールを直したのに、古い価格が出ます。", a: "反映まで24〜48時間かかることがあります。2日たっても直らないときは、自社サイトやグルメサイトに古い価格が残っていないかを確かめてください。Googleはサイトからメニューを読み取ることがあります。" },
        { q: "アレルギー情報を制作会社が書いてもいいですか？", a: "文章を整えるのは構いませんが、何が入っているかは店が決めることです。台帳の行を店に送り、文面で確認をもらったものだけを載せ、確認した人と日付を残してください。" },
        { q: "飲食店にはアレルギー表示の義務がないなら、書かなくてもいいのでは？", a: "義務の対象外ですが、消費者庁の検討会の中間報告は来店前に見られるウェブでの情報提供が望ましいとし、業界の手引きも情報提供を勧めています。正確に把握できない品は書かず、問い合わせ先を示す方が安全です。" },
        { q: "何店舗もあるチェーンのメニューをまとめて直せますか？", a: "Googleのヘルプでは、複数のプロフィールのメニューをまとめて直すにはBusiness Profile APIを使う必要があります。店舗ごとの台帳と、全店共通の品目を分けて管理してください。" },
        { q: "月額でメニュー更新を受けると、AIに出やすくなりますか？", a: "それを約束することはできません。AIの回答は日や聞き方で変わります。言えるのは、掲載先の食い違いが減れば、古い価格や終わった品目が答えに出る原因が減るということです。" },
        { q: "ChatGPT にも店のメニューを登録できますか？", a: "2026年11月に始まった ChatGPT のビジネス掲載は、飲食店については米国の既存の掲載を申請できるだけです（2026年11月時点）。日本の店は、自社サイトとGoogleビジネスプロフィールを正しく保つことが先です。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、お客様の店のサイトをAIがどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ、llms.txt、AI検索のクローラーの許可の状態がわかります。WordPressなら、Nurevo AEOで店の事実とFAQを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "Google、Googleマップ、Googleビジネスプロフィールは Google LLC の、ChatGPT は OpenAI の、Perplexity は Perplexity AI の商標です。WordPress、SEO SIMPLE PACK、VK All in One Expansion Unit、Search Engine Land、PRONIアイミツおよび各製品名・サービス名は、それぞれの権利者の商標または登録商標です。公開された情報を紹介するためにだけ名前を挙げています。Nurevo はこれらの企業と提携・協賛関係にありません。",
    },
    en: {
      title: "Restaurant Menu Updates as a Monthly Agency Service | Nurevo",
      description: "A stale price on one channel can end up in an AI answer. How agencies run menu, price and allergen updates as a retainer: one ledger, sign-off, update order.",
      h1: "Running restaurant menu updates as a monthly agency service: ledger, sign-off, update order and checklist",
      lead: "If you sell menu updates to restaurant clients as a monthly service, build it around one menu ledger as the source of truth: get written sign-off from the restaurant on prices and allergen information, update the website first, then Google Business Profile, then booking and delivery sites on the same day, and report each month what changed where. AI assistants read the website and the other listings, so one stale price left on one channel can surface in an answer. The restaurant decides what allergens a dish contains; the agency's job is to record that confirmation and publish it consistently.",
      intro: [
        "Written 1 December 2026 (JST). Teikoku Databank's release and Google's Business Profile menu editor help were read that day; the Japanese allergen and tax-display sources and the US and UK allergen guidance were read on 28 November 2026.",
        "This guide is for web agencies and freelancers who maintain restaurant websites after launch. What a restaurant should publish (menus as text, prices, allergen wording, Menu markup) is covered in [AI search for restaurants](/guide/restaurant-ai-search); this page is about running it every month and pricing the work. Keeping menus current does not guarantee that AI assistants will mention the restaurant — their answers change with the day and the wording of the question.",
      ],
      sections: [
        {
          heading: "Why menu updates suit a monthly retainer",
          paragraphs: [
            "Food costs have not settled. In Japan, Teikoku Databank counted 20,609 price increases across the products of 195 major food manufacturers in 2025, and as of its 31 July 2026 release it already knew of 18,347 for January–November 2026, with 4,531 in September alone. Raw materials (90.9%), logistics (65.8%) and packaging (64.0%) were the most cited causes. These are manufacturers' products, not restaurant menu prices, but they show why a restaurant's price list rarely changes just once a year.",
            "And a price lives in many places: the website, Google Business Profile, booking sites, delivery apps and the printed menu. Google's help says menu changes can take 24–48 hours to show on Maps and Search, and that Google may transcribe menu data from the business website onto the profile. If the website is left stale, an old price can find its way back onto a profile you already fixed.",
          ],
          after: [
            `Sources: [Teikoku Databank, August 2026 release (Japanese, 2026-07-31)](${SRC.tdb2026}); [Teikoku Databank, full-year 2025 (Japanese, 2025-12-26)](${SRC.tdb2025}); [Google Business Profile Help: About the menu editor](${SRC.gbpMenuEn}).`,
            "One-off requests leave no record of which channels were changed, and some always get missed. The value of a retainer is not the typing — it is that the agency always knows what is published where.",
          ],
        },
        {
          heading: "What the top-ranking articles left out",
          paragraphs: [
            "On 1 December 2026 we read eight Japanese and nine English articles that rank for queries like \"restaurant website update service\", \"restaurant menu management\" and \"keep menu consistent across platforms\". Most cover building a site or promote menu-management software. The agency's side of the work was missing.",
          ],
          table: {
            head: ["Missing", "Covered here"],
            rows: [
              ["A monthly workflow: who requests, who confirms, in what order channels are updated", "One ledger, one agreement, seven update steps"],
              ["Who confirms allergen information", "Written sign-off from the restaurant, logged; the agency never decides"],
              ["Google Business Profile timing and website transcription", "A per-channel table (24–48 hours; the API for multiple profiles)"],
              ["How to price the service (Japanese articles price builds; English ones sell tools)", "Work units you can explain; no unsourced market rates"],
              ["WordPress steps and managing many restaurant sites", "The menu page, settings export, WP-CLI status checks"],
            ],
          },
        },
        {
          heading: "One source of truth: the menu ledger",
          paragraphs: [
            "Start with one ledger per location — a spreadsheet is enough. Every channel is updated from it. When the restaurant asks to raise the lunch price, change the ledger first, then roll it out.",
          ],
          code: LEDGER_EN,
          after: [
            "Item IDs never change, even when a dish is renamed, so you can tell which listing on which channel is the same dish.",
            "Show the price the customer actually pays and say whether tax is included. Some countries require tax-inclusive prices on menus and websites (Japan has since April 2021). List dine-in and takeout prices separately when they differ.",
            "Keep \"contains\" and \"handled in the same kitchen\" apart, and always record who confirmed the allergen information and when.",
          ],
        },
        {
          heading: "What to agree with the restaurant first",
          paragraphs: [
            "The menu is published under the restaurant's name; prices and allergen statements are its responsibility. A well-meant edit by the agency can turn into a promise the restaurant never made. Agree on one page like this before you start.",
          ],
          code: RULES_EN,
          after: [
            "Ask to be added as a user on the restaurant's own accounts rather than holding its passwords (check Google's help for the Business Profile user roles), and write down that access is removed when the contract ends.",
          ],
        },
        {
          heading: "One update, step by step",
          list: [
            "Intake: accept requests only from the agreed person and channel, and log them in the ledger history.",
            "Update the ledger: every column that changes — price, serving times, allergens. For a price rise, check both dine-in and takeout.",
            "Get sign-off: for prices, items, allergens and origin claims, send the changed ledger rows and get a written \"yes\". Record who and when.",
            "Update the website first: it is the source of truth. Change the menu page text (HTML, not just an image) and its \"last updated\" date.",
            "Update Google Business Profile: same items and prices in the menu editor. It can take 24–48 hours, so check two days later.",
            "Update booking and delivery sites: work down the ledger's Channels column, following each platform's own rules.",
            "Log it: record the publish date for each channel and include it in the monthly report.",
          ],
          after: [
            "Allergen changes (a new supplier means nuts are now used) and withdrawn dishes skip the queue and go live the same day, so there is no window in which an old \"does not contain\" can be read.",
          ],
        },
        {
          heading: "Channel by channel",
          table: {
            head: ["Channel", "Role", "What to watch"],
            rows: [
              ["Website", "Source of truth — where people and AI go to check", "Menu as text, not only PDF or photos; the price customers pay; a visible last-updated date"],
              ["Google Business Profile", "Maps and Search; also material for AI answers", "Edit items and prices in the menu editor; changes can take 24–48 hours. Google may transcribe the menu from the website (there is an opt-out). Updating menus across multiple profiles requires the Business Profile API, and API-provided menus may not be editable in the dashboard"],
              ["Profile menu import from photo or PDF", "Saves typing", "The AI import is experimental; a test reported prices added to a menu that had none, so check every item before publishing"],
              ["Booking and review sites", "Read when people compare", "Edit through the restaurant's own account; keep set menus and prices in line with the ledger"],
              ["Delivery apps", "Often priced differently", "Say \"delivery prices differ from dine-in\" in the ledger and on the website"],
              ["Printed menus and boards", "The restaurant changes them", "Ask for a photo after each change and compare it with the ledger"],
              ["Businesses in ChatGPT", "Beta launched November 2026", "Restaurants can only claim an existing US listing (as of November 2026)"],
            ],
          },
          after: [
            `Sources: [Google Business Profile Help: About the menu editor](${SRC.gbpMenuEn}); [opting out of menu transcription](${SRC.gbpOptOut}); [Business Profile API: FoodMenus](${SRC.gbpApi}); [Search Engine Land on PDF menu upload](${SRC.selPdf}); [Search Engine Land on photo import](${SRC.selPhoto}); [OpenAI Help: setting up your business on ChatGPT](${SRC.openaiHelp}).`,
          ],
        },
        {
          heading: "Allergen information: publish only what the restaurant has confirmed",
          paragraphs: [
            "Rules differ by country. In the US, the FASTER Act made sesame the ninth major food allergen from 1 January 2023, and the FDA Food Code 2022 includes written notification of major allergens for unpackaged food — but the Food Code is a model that applies only where a state or local authority has adopted it. In the UK, businesses must give information on 14 allergens, including for food sold at a distance (online or by phone), and the FSA's best-practice guidance recommends written information backed by a conversation. In Japan, food served in restaurants is outside mandatory labeling, but industry guidance asks restaurants to state cross-contact risk, not to publish what they cannot confirm, and to keep information current.",
          ],
          list: [
            "The agency never decides whether a dish contains an allergen. Send the ledger rows; publish only what the restaurant confirms in writing.",
            "For each dish, add what is handled in the same kitchen and the date it was last confirmed. AI may lift a single sentence, so each sentence must be safe on its own.",
            "Put \"If you have an allergy, please contact us before your visit\" and a phone number on the same page.",
            "Mark daily or seasonal dishes as \"varies by day\" so they do not read as fixed facts.",
          ],
          after: [
            `Sources: [FDA: FASTER Act](${SRC.fdaSesame}); [FDA: 2022 Food Code](${SRC.fdaFoodCode}); [UK technical guidance](${SRC.ukTech}); [FSA best practice for non-prepacked food](${SRC.ukBest}); [Japan Consumer Affairs Agency handbook (Japanese)](${SRC.caaHandbook}). Wording examples are in [AI search for restaurants](/guide/restaurant-ai-search).`,
          ],
        },
        {
          heading: "WordPress setup, and managing many restaurant sites",
          list: [
            "Put the menu on one page as text — headings or a table per dish. A PDF or photo is only the printable extra.",
            "Show \"Last updated: 1 December 2026\" at the top and keep it in step with the ledger.",
            "With Nurevo AEO, choosing \"Restaurant or café\" as the site type publishes a Restaurant node. Cuisine and the menu URL can be added with a developer filter (example in [AI search for restaurants](/guide/restaurant-ai-search)). From 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.",
            "Set menus and private-hire plans can be entered as services (up to 20). llms.txt is rebuilt when pages or settings change, so updating the menu page brings llms.txt along with it.",
            "Answer recurring questions (\"Can you handle allergies?\", \"Is takeout priced differently?\") on the menu page with the Nurevo FAQ block; FAQPage is published on that page only.",
            "With many client sites, export the settings (Settings > Tools) before and after each update so you can roll back; keys and connection details are never exported. Where WP-CLI is available, `wp nurevo status` reports each site's output state.",
          ],
        },
        {
          heading: "Pricing the service",
          paragraphs: [
            "We found no reliable public benchmark for menu-update retainers. Price by work units you can explain from your own hours:",
          ],
          table: {
            head: ["Unit", "What it covers", "Agree in advance"],
            rows: [
              ["Base updates", "Up to N price or item changes a month, published to every contracted channel", "Scope per change (number of dishes), number of channels"],
              ["Seasonal change-over", "A large menu swap a few times a year", "Whether photography is included"],
              ["Same-day changes", "Allergen changes and withdrawn dishes", "Include them in the base fee so there is never a reason to delay"],
              ["Extra channel", "Listing and maintaining a new delivery app", "A monthly fee per channel"],
              ["Monthly report", "Change log, publish date per channel, AI answer excerpts", "No promise of AI visibility or ranking — answers change"],
            ],
          },
          after: [
            "Nurevo partners get monthly client reports under their own name and logo, all client sites in one dashboard, and a referral commission of 40% of each referred customer's monthly fee, net of Stripe fees (approval required). See the [partner program](/partner/).",
          ],
        },
        {
          heading: "Checking and reporting",
          list: [
            "Check that every channel in the ledger has a publish date.",
            "Search the restaurant on Google Maps two days after a change and compare the menu with the ledger.",
            "Ask AI assistants the same questions every month — \"How much is lunch at (name)?\", \"Does (name) do takeout?\", \"Where can I get (dish) in (area)?\" — and keep the excerpts and dates. Look for old prices and dropped dishes.",
            "If an assistant states that a dish is \"safe\" for an allergy, revisit the page wording (shared kitchen, contact line).",
            "Nurevo's free AI check asks Perplexity three questions a month built from the business type and area and keeps the results. Pro (from USD 99/month) measures appearances on Perplexity continuously (ChatGPT once configured) and lets a person mark whether an answer excerpt contains an error. The effect of menu updates alone cannot be isolated.",
          ],
          after: [
            "Report what changed, where and when, and whether AI answers still carried stale facts — not just the number of edits.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "One menu ledger per location, with item IDs",
            "A one-page agreement with the restaurant (contact, what needs sign-off, deadlines)",
            "Written sign-off logged for prices, allergens and origin claims",
            "Prices shown as customers pay them, with dine-in and takeout differences",
            "Website updated first, with its last-updated date",
            "Google Business Profile checked two days after each change",
            "Publish dates logged for every contracted channel",
            "Allergen changes and withdrawn dishes published the same day",
            "Access through added users, not shared passwords",
            "Monthly report says whether AI answers still carried stale facts",
          ],
        },
      ],
      faqs: [
        { q: "Can the menu just be a PDF?", a: "Attach one if you like, but do not rely on it. Dishes and prices written as page text are read reliably by people and AI, and Google may transcribe the menu from the website onto the Business Profile." },
        { q: "We fixed Google Business Profile but the old price still shows.", a: "Changes can take 24–48 hours. If it persists after two days, look for the old price on the website or other listings — Google may transcribe the menu from the website." },
        { q: "Can the agency write the allergen information?", a: "You can tidy the wording, but what a dish contains is the restaurant's call. Publish only what it confirms in writing, and log who confirmed it and when." },
        { q: "Can we update menus for a chain in one go?", a: "Google's help says updating menus across multiple Business Profiles requires the Business Profile API. Keep per-location ledgers and a separate list of dishes shared by all locations." },
        { q: "Will a menu-update retainer make AI recommend the restaurant?", a: "No one can promise that; AI answers change with the day and the question. What it does is remove a common cause of wrong answers: stale prices and dishes left on one channel." },
        { q: "Can restaurants add their menu to ChatGPT?", a: "Businesses in ChatGPT, launched in beta in November 2026, only lets restaurants claim an existing US listing (as of November 2026). Elsewhere, keep the website and Google Business Profile accurate first." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your client's restaurant site",
        body: "The free check needs no sign-up and shows structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO publishes the restaurant's facts and FAQ for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Google Maps and Google Business Profile are trademarks of Google LLC; ChatGPT is a trademark of OpenAI; Perplexity is a trademark of Perplexity AI. WordPress, SEO SIMPLE PACK, VK All in One Expansion Unit, Search Engine Land and other product and service names are trademarks or registered trademarks of their respective owners. They are named only to describe publicly available information. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
