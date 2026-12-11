// Content page: for web agencies / MEO companies / WordPress care companies -
// managing a client's Apple Business (formerly Apple Business Connect) location
// and place card as a third-party partner: what changed in 2026, where Apple's
// place data shows up and what is (and is not) known about AI answers, the two
// ways to get access (user in the client's org vs. partner org with shared
// access), the steps from Apple's user guide, matching the facts with the
// client's WordPress site, measuring with location insights, and what to put
// in a monthly maintenance contract.
//
// Written 2026-12-11 14時 (JST).
//
// Nurevo AEO facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt):
// - Server-rendered LocalBusiness JSON-LD with address, telephone, opening
//   hours (openingHoursSpecification from common Japanese/English forms; hours
//   it cannot read with certainty are published as typed, never guessed).
// - With Yoast / Rank Math / AIOSEO / Slim SEO it adds only missing facts to the
//   SEO plugin's graph; with SEO SIMPLE PACK / VK ExUnit no duplicate schema.
// - Plans: Free 0 JPY, Standard 3,000 JPY/month (USD 20), Pro from 14,800
//   JPY/month (USD 99) with AI visibility measurement (beta; Perplexity now).
// - Nurevo has NO connection to Apple Business; we say so.
//
// Outside facts and where they were read (2026-12-11):
// - Apple Newsroom "Introducing Apple Business" (update 2026-03-24): available
//   from 2026-04-14 in more than 200 countries and regions, some features in
//   select countries; free; Business Essentials / Manager / Connect no longer
//   available once Apple Business launches; Business Connect data (claimed
//   locations, place cards, photos) migrates automatically; place card details
//   display across Apple Maps, Safari, Spotlight and more; brand across Maps,
//   Mail, Wallet, Siri; Maps ads from summer in the U.S. and Canada, only for
//   claimed locations, clearly marked; companion app needs iOS 26 etc.
// - Apple support "Apple Business Connect is now Apple Business" (no date).
// - Apple Business User Guide (ja-jp):
//   * サードパーティのパートナーまたは代理店を登録する (2026-09-10): check "manage
//     data on behalf of other organizations"; new Apple Account, not personal or
//     another org's Managed Apple Account; legal name of the registrant (role
//     names like "IT coordinator" rejected); two-stage verification, review up
//     to 5 business days, Apple may call; partner org ID under 設定 > 組織;
//     accept under 設定 > 統合 > アクセス共有; requests expire in 30 days; change
//     log kept. The listed stage-1 IDs are largely U.S. identifiers (CIK, EIN,
//     SBA, FDIC) - we tell readers to check what the screen offers.
//   * アクセス権をサードパーティパートナーと共有する (2026-08-14): brand profile
//     (name, logo, category), location (photos, hours, actions on Maps) =
//     create/read/write; ads on Maps = view only, partner org ID only; other
//     features cannot be delegated; OAuth or partner org ID; needs 組織管理者 or
//     マーケティング管理者; 設定 > 統合 > パートナーアクセス権 > アクセスを共有 >
//     参加を依頼; removal on the same page / 接続されたアプリとWebサイト.
//   * 単一の所在地を追加する (2026-04-14): "この所在地はすでに管理されています" ->
//     transfer request with evidence, up to 5 business days; fields: preferred
//     language, display name, primary category, status (open / coming soon up to
//     6 months ahead), phone with country code, website (Facebook, Instagram,
//     TikTok pages accepted), partner org ID, hours, brand; phone verification
//     with a 4-digit code; internal location code and review date (not shown).
//   * 役割と権限 (2026-08-14): default roles 組織管理者, IT管理者,
//     マーケティング管理者, 広告管理者, 職員; up to 15 custom roles.
//   * ユーザーを手動で追加 (2026-04-14): up to 10 Organization Admins; keep a
//     second one.
//   * Use insights for a single location (en-sg, 2026-04-14): search taps
//     split into name or brand / category / other; place card views; interactions
//     Directions, Website, Call, Share, Photos, Showcase, Brand Actions; spatial
//     insights monthly only; total/daily/weekly/monthly; below a reporting
//     threshold shown as zero; up to one hour after verification; CSV export;
//     monthly recap.
// - Apple Newsroom JP 2024-10-16: listing-management partners named (DAC Group,
//   Rio SEO, SOCi, Uberall, Yext).
// - BrightLocal directory sources study (2026-08-26, mod. 11-13), read for
//   fix-business-listings-ai-search on 2026-11-27: US/UK/AU, apple.com 0.07% of
//   all citations; Apple among ChatGPT's top sources, GBP not.
// - Uberall (2026-10-15): AI systems draw on Apple Maps, but "Apple-to-AI-citations
//   pipeline is less documented" (their words) - we use only the caveat.
// Top articles read 2026-12-11: macfan (2026-05-29, upd 11-16), assist-all (no
// date), ネットショップ担当者フォーラム/口コミラボ (2023-01-23), 訪日ラボ
// (2024-11-19, partly paywalled), ライフハッカー/ギズモード (2023-01-25), Apple JP
// newsroom 2024-10-16 / BrightLocal (2023-01-12, upd 2025-10-22), Birdeye
// (2026-07-09, upd 11-12), Uberall (2026-10-15), Near Media (2024-11-10),
// Vodafone UK (2023-10-02). Uberall "why you should care" not readable.
// Not stated on purpose: whether showcases / ads / branded mail are available
// in Japan (not confirmed), Apple Maps ranking factors (unsourced in the
// articles), whether ChatGPT or Perplexity read Apple Maps data directly,
// Japanese verification document list (guide lists U.S. IDs), Apple Maps usage
// figures for Japan, how long changes take to appear on Maps.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  newsroom: "https://www.apple.com/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes/",
  renamed: "https://support.apple.com/guide/apple-business-connect/apple-business-connect-is-now-apple-business-abcb205640e7/web",
  guide: "https://support.apple.com/guide/business/",
  partnerJa: "https://support.apple.com/ja-jp/guide/business/abcbec357512/web",
  shareJa: "https://support.apple.com/ja-jp/guide/business/abcb3f4a4f2f/web",
  locationJa: "https://support.apple.com/ja-jp/guide/business/abcb98816a34/web",
  rolesJa: "https://support.apple.com/ja-jp/guide/business/axm97dd59159",
  usersJa: "https://support.apple.com/ja-jp/guide/business/axme2e2158c6/web",
  partnerEn: "https://support.apple.com/guide/business/abcbec357512/web",
  shareEn: "https://support.apple.com/guide/business/abcb3f4a4f2f/web",
  locationEn: "https://support.apple.com/guide/business/abcb98816a34/web",
  rolesEn: "https://support.apple.com/guide/business/axm97dd59159/web",
  usersEn: "https://support.apple.com/guide/business/axme2e2158c6/web",
  insights: "https://support.apple.com/en-sg/guide/business/abcbb749656b/web",
  partner2024Ja: "https://www.apple.com/jp/newsroom/2024/10/apple-expands-tools-to-help-businesses-connect-with-customers",
  partner2024: "https://www.apple.com/newsroom/2024/10/apple-expands-tools-to-help-businesses-connect-with-customers/",
  blDirectories: "https://www.brightlocal.com/resources/ai-directory-sources/",
  uberall: "https://uberall.com/en-us/resources/blog/apple-maps-business-listing",
};

const REPORT = `【Appleのマップの点検結果】◯◯様（2026年◯月◯日）

1. 管理の状態
   ・お客様の組織：組織管理者 ◯名（お客様側）
   ・当社への共有：所在地・ブランドのプロフィール（◯年◯月◯日に承諾）
2. 所在地の情報（サイト・Googleと比べて）
   ・表示名／電話／営業時間／URL／カテゴリ：一致（または、直した項目）
   ・年末年始・臨時休業の反映：済み
3. インサイト（先月）
   ・検索でのタップ：◯回（店名・ブランド ◯%／カテゴリ ◯%）
   ・プレイスカードの表示：◯回
   ・経路 ◯回／Webサイト ◯回／電話 ◯回
   ・しきい値より少ない数は 0 と表示されます
4. お客様に決めていただきたいこと
   ・◯◯`;

const REPORT_EN = `Apple Maps check - <client> (<date>)

1. Access
   - Client organization: <n> Organization Admins (client staff)
   - Shared with us: locations and brand profile (accepted <date>)
2. Location facts (compared with the website and Google)
   - Display name / phone / hours / URL / category: match (or what we fixed)
   - Holiday and temporary closures: entered
3. Insights (last month)
   - Search taps: <n> (name or brand <x>% / category <y>%)
   - Place card views: <n>
   - Directions <n> / Website <n> / Call <n>
   - Numbers below Apple's reporting threshold show as zero
4. What we need you to decide
   - ...`;

export default {
  slug: "agency-apple-business-place-cards",
  targetQueries: [
    "Apple Business 代理管理 制作会社",
    "Apple Business Connect 代理店 登録",
    "Appleマップ 店舗情報 管理 AI検索",
    "Apple Business third-party partner agency access",
    "manage client Apple Maps listing agency",
    "Apple Business Connect now Apple Business agency",
  ],
  related: ["fix-business-listings-ai-search", "bing-places-ai-search", "agency-aeo-monthly-service", "multi-location-business-ai-search", "business-hours-holidays-ai-search"],
  locales: {
    ja: {
      title: "Apple Businessの代理管理：制作会社がAppleマップの情報を整える手順 | Nurevo",
      description: "Apple Business Connect は2026年4月に Apple Business に。制作会社がお客様のAppleマップの情報をパートナーとして管理する手順、サイトとのそろえ方、インサイトの見方。",
      h1: "Apple Businessの代理管理：制作会社がお客様のAppleマップの情報を整える手順",
      lead: "制作会社がお客様のAppleマップの店舗情報を管理するときは、お客様のApple Accountを借りるのではなく、自社を「サードパーティパートナー」として Apple Business に登録し、お客様からアクセスを共有してもらう形にしてください。Apple Business Connect は2026年4月14日から Apple Business に統合され、Appleのユーザガイドには、代理店がパートナー組織を登録する手順と、お客様が共有する範囲（ブランドのプロフィール、所在地の写真・営業時間・アクション）が載っています。この記事では、その手順と、お客様のWordPressのサイト・Googleの情報と事実をそろえる方法、インサイトでの確かめ方、保守契約に入れる月次の作業をまとめます。",
      intro: [
        "作成日：2026年12月11日（JST）。対象は、お客様のサイトや地図の情報を預かる制作会社、MEO会社、WordPressの保守会社、フリーランスの方です。Appleの画面の名前は、この記事の作成時点の日本語のユーザガイドに合わせています。画面は変わることがあるので、作業の前に各リンク先を確かめてください。",
        "Appleのマップの情報を整えることは、AIの回答に出ることを保証するものではありません。AIの回答は日や聞き方で変わります。この記事は、お客様の事実をAppleの側でも正しく保つための作業として書いています。",
      ],
      sections: [
        {
          heading: "上位の記事と、足りないこと",
          paragraphs: [
            "「Apple Business Connect 登録」「Appleマップ 店舗 登録」「Apple Business Connect agency」などで上位に出る日本語6本・英語5本を、2026年12月11日に読みました。日本語では、Mac Fan（2026年5月29日、11月16日更新）、アシストの登録ガイド（日付なし）、ネットショップ担当者フォーラムに転載された口コミラボの記事（2023年1月）、訪日ラボ（2024年11月、後半は会員限定）、ライフハッカー（2023年1月）、Appleのニュースリリース（2024年10月16日）。英語では、BrightLocal（2023年1月、2025年10月更新）、Birdeye（2026年7月、11月更新）、Uberall（2026年10月15日）、Near Media（2024年11月）、Vodafone UK（2023年10月）です。",
            "登録の流れと、Googleビジネスプロフィールとの違いは多くの記事にありました。一方で、お客様のサイトを預かる制作会社に必要な次の点は、ほとんど書かれていませんでした。",
          ],
          table: {
            head: ["足りない点", "この記事で書いていること"],
            rows: [
              ["日本語の記事の多くが2023〜2024年のままで、2026年の Apple Business への統合が書かれていない", "Appleの発表とユーザガイドで確かめた2026年の変更"],
              ["代理で管理する方法が、一般論か、特定の会社のツールの手順だけ", "Appleのガイドにある、パートナー組織の登録とアクセスの共有の手順、共有できる範囲"],
              ["お客様のアカウントを借りる・管理者を制作会社だけにする、といった危ない形への注意がない", "2つの管理の形の比較と、やってはいけないこと"],
              ["サイト（WordPress）の情報とそろえる手順がない", "項目ごとに、サイト・Apple・Googleのどこを見るかの表"],
              ["AIとの関係が、根拠のない「AIはAppleマップを読む」で終わっている", "Appleが書いている表示先と、調査で分かっていること・分かっていないことの区別"],
              ["効果の測り方がない", "インサイトの項目と、月次で見る数字"],
            ],
            caption: "上位の記事にあった、Appleのマップの利用者数や表示順位の決まり方などの数字・説明のうち、出典が示されていないものは使っていません。",
          },
        },
        {
          heading: "2026年に変わったこと：Apple Business Connect は Apple Business に",
          paragraphs: [
            "Appleは2026年3月に、Apple Business Connect・Apple Business Manager・Apple Business Essentials をまとめた Apple Business を発表しました。古い記事の手順や画面の名前は、今と合わないことがあります。",
          ],
          table: {
            head: ["項目", "内容", "出典"],
            rows: [
              ["提供の開始", "2026年4月14日から、200以上の国と地域で。機能によっては一部の国と地域のみ", `[Apple Newsroom](${SRC.newsroom})`],
              ["料金", "無料（米国ほか200以上の国と地域）。米国では iCloud の容量などの有料の追加あり", `[Apple Newsroom](${SRC.newsroom})`],
              ["旧サービス", "Apple Business Connect・Manager・Essentials は Apple Business の開始後は使えなくなり、Business Connect で管理していた所在地・プレイスカード・写真は自動で移行", `[Apple Newsroom](${SRC.newsroom})、[Apple サポート](${SRC.renamed})`],
              ["表示先", "写真・所在地の情報・営業時間などは Appleのマップ・Safari・Spotlight などに表示。ブランドは マップ・メール・Wallet・Siri など", `[Apple Newsroom](${SRC.newsroom})`],
              ["マップの広告", "2026年夏から米国とカナダで。所在地の申請（クレーム）が済んでいることが前提で、広告と分かる表示が付く", `[Apple Newsroom](${SRC.newsroom})`],
            ],
            caption: "日本で使える機能の一覧は、この記事で読んだAppleのページには載っていませんでした。日本のお客様には、マップの広告を前提にした提案はしないでください。",
          },
          after: [
            "2023〜2024年に Business Connect に登録していたお客様は、情報が移行されているはずです。まず business.apple.com にお客様と一緒にサインインし、所在地が残っているか、誰が組織管理者になっているかを確かめるところから始めます。",
          ],
        },
        {
          heading: "Appleの情報とAI検索：分かっていることと、分かっていないこと",
          paragraphs: [
            "Appleは、所在地とプレイスカードの情報が、マップのほか Safari・Spotlight・Siri などにも表示されると書いています（[Apple Newsroom](" + SRC.newsroom + ")）。iPhoneで店名や「近くの◯◯」を調べる人には、Appleの情報がそのまま答えになります。",
            "ChatGPTやPerplexityなど、Apple以外のAIとの関係ははっきりしていません。米国・英国・豪州の店舗を対象にした BrightLocal の調査では、AIの回答の出典全体に占める apple.com は0.07%でしたが、ChatGPTの出典の上位にはAppleが入り、Googleビジネスプロフィールは入っていなかったとしています（[BrightLocal](" + SRC.blDirectories + ")、2026年8月26日、11月13日更新。2026年11月27日に確認）。地図の情報を扱う Uberall も、Appleの情報がAIの出典になる道筋は「あまり記録されていない」と書いています（[Uberall](" + SRC.uberall + ")、2026年10月15日）。日本の店舗についての調査は見つかりませんでした。",
            "ですから、お客様には「Appleに登録すればAIに出る」とは言わないでください。説明は次のくらいが正確です。「iPhoneのマップやSiriで調べる人には、Appleの情報がそのまま出ます。AIは複数の場所の情報を読むので、Apple・Google・サイトの事実が食い違っていないことが大切です」。",
          ],
        },
        {
          heading: "代理で管理する2つの形",
          paragraphs: [
            "制作会社がお客様のAppleの情報を触る方法は、大きく2つあります。Appleのガイドに、代理店がパートナーとして登録する手順が用意されているので、複数のお客様を預かるなら2つめの形が向いています。",
          ],
          table: {
            head: ["形", "やり方", "向いている場合", "気をつけること"],
            rows: [
              ["A. お客様の組織に、担当者をユーザーとして入れてもらう", `お客様の組織管理者が、制作会社の担当者に役割（マーケティング管理者など）を付けて追加する（[役割と権限](${SRC.rolesJa})）`, "お客様が1社だけ・短期間の作業", "担当者が替わるたびに追加・削除が要る。組織管理者は最大10人で、お客様側に必ず1人以上残す（[ユーザーの追加](" + SRC.usersJa + ")）"],
              ["B. 制作会社がパートナー組織を作り、お客様から共有してもらう", `制作会社が「ほかの組織に代わってデータを管理する」組織として登録し、お客様がその組織IDに共有する（[パートナーの登録](${SRC.partnerJa})、[アクセスの共有](${SRC.shareJa})）`, "複数のお客様を預かる・保守として続ける", "共有できる範囲は決まっている（次の表）。契約が終わったらお客様側で共有を外す"],
            ],
            caption: "どちらの形でも、お客様の Apple Account のIDとパスワードを預かる必要はありません。",
          },
          after: [
            "Appleのガイドには、OAuthで連携するパートナーのサービス（店舗情報の一括管理ツールなど）を通して共有する方法もあります。2024年のAppleの発表では、複数の店舗を持つ会社向けの提携先として、DAC Group・Rio SEO・SOCi・Uberall・Yext が挙がっていました（[Apple Newsroom](" + SRC.partner2024Ja + ")）。対応はパートナーによって違うとガイドに書かれています。",
          ],
        },
        {
          heading: "お客様から共有してもらえる範囲",
          table: {
            head: ["機能", "中身", "共有できる権限"],
            rows: [
              ["ブランドのプロフィール", "名前・ロゴ・カテゴリ。すべてのブランド（今後のものも含む）か、選んだブランド", "作成・閲覧・書き込み"],
              ["所在地", "マップの写真・営業時間・アクション。ブランドのプロフィールの設定を引き継ぐ", "作成・閲覧・書き込み"],
              ["マップの広告", "プレイスの広告の作成・管理", "閲覧のみ（パートナー組織のIDで共有した場合）"],
            ],
            caption: "出典：Appleのガイド「Apple Businessのアクセス権をサードパーティパートナーと共有する」（2026年8月14日）。表にない機能は共有できない、とガイドに書かれています。",
          },
          after: [
            "出典のページ：[アクセスの共有](" + SRC.shareJa + ")。つまり、パートナーとして共有を受けても、お客様の組織のユーザーや端末の管理、組織の設定は触れません。所在地の情報を直す作業には足りますが、組織そのものの管理はお客様に残ります。この分担は、保守契約に書いておくと誤解が起きにくくなります。",
          ],
        },
        {
          heading: "手順1：制作会社をパートナーとして登録する",
          list: [
            "business.apple.com で登録を始め、組織名・所在地・住所を入れる（[パートナーの登録](" + SRC.partnerJa + ")、2026年9月10日）。",
            "「ほかの組織に代わってデータを管理する」ことを示すチェックを入れる。",
            "Apple Account は、個人のものや、ほかの組織の管理対象の Apple Account ではなく、新しく作る。",
            "登録する人の法的な氏名を入れる。ガイドには、「IT担当」のような役職名だけの名前は受け付けられないと書かれています。",
            "メールと電話の確認コードを入れ、組織の情報を確かめて、規約に同意する。",
            "組織の確認（2段階）を済ませる。ガイドの1段階めの例は米国の番号（法人番号・EINなど）が中心なので、日本の会社は画面に出る選択肢と必要な書類を確かめてください。2段階めは、営業許可・賃貸契約・公共料金の請求書などの書類です。審査は最大5営業日で、Appleから電話が来ることがあります。apple.com からのメールを受け取れるようにしておきます。",
            "確認が済んだら、組織管理者が「設定」＞「組織」でパートナーの組織IDを確かめ、お客様に伝える。",
          ],
        },
        {
          heading: "手順2：お客様に共有してもらい、承諾する",
          list: [
            "お客様側で、組織管理者かマーケティング管理者の役割を持つ人が、「設定」＞「統合」＞「パートナーアクセス権」で「アクセスを共有」を選ぶ（[アクセスの共有](" + SRC.shareJa + ")）。",
            "制作会社の組織IDを入れ、共有する機能（所在地・ブランドのプロフィール）とブランドを選んで「参加を依頼」を押す。",
            "制作会社側で、組織管理者が「設定」＞「統合」＞「アクセス共有」から保留中の依頼を開き、組織・ブランド・機能・範囲を確かめて「同意する」を選ぶ。依頼は30日で期限が切れます（[パートナーの登録](" + SRC.partnerJa + ")）。",
            "アクセスの変更は記録に残ります。契約の開始日と、共有を受けた範囲を、お客様との書類にも書いておく。",
            "契約が終わったら、お客様側の同じ「パートナーアクセス権」の画面で共有を外してもらう。OAuthで連携した場合は「接続されたアプリとWebサイト」から外します。",
          ],
          after: [
            "画面の名前は、お客様側では「パートナーアクセス権」、制作会社側では「アクセス共有」と、日本語のガイドで呼び方が違います。お客様に手順を送るときは、どちら側の画面かを書き分けてください。",
          ],
        },
        {
          heading: "手順3：所在地を確かめる・追加する・譲渡を頼む",
          list: [
            "「ブランド」＞「所在地」で、お客様の店舗がすでにあるかを見る。ない場合は「ロケーションを追加」＞「1か所の所在地を追加」（[所在地の追加](" + SRC.locationJa + ")、2026年4月14日）。",
            "名前を入れて「この所在地はすでに管理されています」と出たら、前の担当の制作会社や別の組織が管理しています。「譲渡をリクエストする」で、理由と証拠（営業許可や公共料金の請求書など）を出します。審査は最大5営業日です。",
            "地図のピンの位置を確かめ、ずれていればドラッグするか座標を入れる。",
            "表示名・主なカテゴリ・状態（営業中、または6か月先までの開業日を入れた「まもなく開業」）・国番号つきの電話・Webサイト・営業時間を入れる。第三者が作る場合はパートナーの組織IDも入れる欄があります。",
            "電話での確認を選んだ場合は、かかってきた電話で伝えられる4桁のコードを入れる。お客様の店の電話に出る人に、事前に伝えておく。",
            "顧客には見えない設定として、社内の所在地コードと見直しの日を入れられます。お客様の管理番号と、次の点検日を入れておくと便利です。",
          ],
        },
        {
          heading: "サイト・Apple・Googleの事実をそろえる",
          paragraphs: [
            "AIは複数の場所の情報を読むので、どこか1か所だけ古いと、食い違ったまま答えられることがあります。次の項目は、お客様のWordPressのサイトを正として、Appleとほかの掲載先を合わせます。",
          ],
          table: {
            head: ["項目", "サイト（WordPress）で見る場所", "Appleで見る場所", "よくある食い違い"],
            rows: [
              ["店名", "会社概要・店舗ページ、構造化データの name", "所在地の表示名・ブランドの名前", "旧店名、支店名の付け方の違い"],
              ["電話", "フッター・店舗ページ、構造化データの telephone", "所在地の電話（国番号つき）", "代表番号と店舗の番号、予約専用の番号"],
              ["営業時間・定休日", "店舗ページ、構造化データの営業時間", "所在地の営業時間", "年末年始・臨時休業の反映漏れ"],
              ["住所・地図の位置", "アクセスページ、構造化データの address", "所在地の住所とピン", "移転前の住所、ビル名の有無、ピンのずれ"],
              ["Webサイト", "店舗ページのURL", "所在地のWebサイト", "トップページのみ／http のまま／リニューアル前のURL"],
              ["業種", "サービス紹介、構造化データの種類", "主なカテゴリ", "広すぎるカテゴリ（「店舗」など）"],
            ],
          },
          after: [
            "Googleビジネスプロフィールやポータルサイトの直し方は、[地図・掲載先の情報を直す手順](/guide/fix-business-listings-ai-search)にまとめています。Bingの地図は[Bing PlacesとAI検索](/guide/bing-places-ai-search)、支店の多いお客様は[複数の店舗を持つ会社のAI検索対策](/guide/multi-location-business-ai-search)を参照してください。",
          ],
        },
        {
          heading: "インサイトで確かめる：月次で見る数字",
          paragraphs: [
            "Apple Business には所在地ごとのインサイトがあり、お客様への報告にそのまま使えます（[Use insights for a single location](" + SRC.insights + ")、2026年4月14日）。",
          ],
          table: {
            head: ["数字", "中身", "読み方"],
            rows: [
              ["検索でのタップ", "検索結果でその所在地がタップされた回数。「店名・ブランドの検索」「カテゴリの検索」「その他」に分かれる", "カテゴリの検索の割合は、店名を知らない人に見つけられているかの目安"],
              ["プレイスカードの表示", "検索や地図のタップ、Appleやほかのアプリからの紹介で表示された回数", "情報を直した月の前後で比べる"],
              ["プレイスカードでの操作", "経路・Webサイト・電話・共有・写真・ショーケース・ブランドのアクション（予約・注文・メニューなど）", "電話や経路が多い業種か、サイトに行く業種かが分かる"],
              ["場所の分布", "検索や経路の多い地域（郵便番号）。月ごとのみ", "お客様の想定する商圏と比べる"],
            ],
            caption: "期間は日・週（日曜〜土曜）・月で集計でき、CSVで書き出せます。報告のしきい値より少ない数は、個人を守るため 0 と表示されます。所在地やブランドの確認のあと、データが出るまで最大1時間かかります。",
          },
          after: [
            "小さな店では、しきい値のために多くの数字が 0 になることがあります。その場合は月ではなく四半期で見る、または「0 はしきい値未満という意味」と報告に書いておくと、お客様が誤解しません。",
            "プレイスカードの「Webサイト」から来た人をGA4などで分けたいときは、URLに計測用のパラメータを付けてよいかを、Appleの「Action URL standards and guidelines」で先に確かめてください（[Apple Business ユーザガイド](" + SRC.guide + ")）。",
          ],
        },
        {
          heading: "保守契約に入れる月次の作業",
          list: [
            "営業時間・定休日・臨時休業を、サイトとAppleとGoogleで同じ日に直す（季節の休みは前の月のうちに）。",
            "所在地の情報（表示名・電話・URL・カテゴリ）を、サイトの会社概要・店舗ページと見比べる。",
            "写真が古くなっていないかを見る（改装・メニュー変更のあと）。",
            "インサイトの検索でのタップ・表示・操作を前の月と比べ、CSVを保存する。",
            "共有の範囲と、お客様側の組織管理者が2人以上いるかを、半年に1回確かめる。",
            "変えたことと、お客様に決めていただきたいことを月次の報告に書く。",
          ],
          after: [
            "報告は次のような形にすると、お客様が何を決めればよいかがはっきりします。月次の報告全体の作り方は[AI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)を参照してください。",
          ],
          code: REPORT,
        },
        {
          heading: "やってはいけないこと",
          list: [
            "お客様の Apple Account のIDとパスワードを預かって作業する。パートナーとして共有を受ける形があります。",
            "制作会社の担当者だけを組織管理者にする。契約が終わったときに、お客様が自分の情報を管理できなくなります。",
            "実在しない名前や役職名で登録する。ガイドでは受け付けられないとされています。",
            "別の組織が管理している所在地を、新しく作り直して重複させる。譲渡のリクエストを使います。",
            "日本のお客様に、マップの広告や、日本で使えるか確かめていない機能を約束する。",
            "「Appleに登録すればChatGPTに出る」「マップで1位にする」と約束する。",
          ],
        },
        {
          heading: "WordPressのサイトの側（Nurevo AEOを使う場合）",
          paragraphs: [
            `Nurevo AEO は Apple Business とはつながっていません。Appleの情報は上の手順で Apple Business の画面から直します。サイトの側の事実をAIに読みやすく出す部分を、無料のプラグイン[Nurevo AEO](${WP_ORG})が受け持ちます。`,
          ],
          list: [
            "店名・住所・電話・営業時間を、構造化データ（LocalBusiness）としてサーバー側でページに出します。JavaScriptを実行しないクローラーにも読めます。",
            "「10:00-19:00、火曜定休」のような日本語・英語の書き方の営業時間を、openingHoursSpecification として出します。確実に読めない書き方は、推測せずに入力どおりに出します。",
            "Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っていれば、そのプラグインの構造化データに足りない事実だけを足します。SEO SIMPLE PACK や VK All in One Expansion Unit と一緒でも、構造化データは重複しません。",
            "Appleに入れた営業時間とサイトの営業時間を同じ日に直す運用にしておくと、食い違いが起きにくくなります。",
            "AIの回答にお客様がどのくらい出ているかの計測は、Proプラン（月14,800円〜、ベータ）で、今は Perplexity を対象にしています。",
          ],
        },
        {
          heading: "作業のチェックリスト",
          list: [
            "お客様の組織が Apple Business にあり、所在地が移行されている（または新しく追加した）。",
            "お客様側に組織管理者が2人以上いる。",
            "制作会社はパートナー組織として登録し、組織の確認が済んでいる。",
            "共有を受けた範囲（所在地・ブランド）と開始日を書面に残した。",
            "お客様のApple Accountのパスワードを預かっていない。",
            "表示名・電話・営業時間・住所・URL・カテゴリが、サイトと一致している。",
            "地図のピンの位置を確かめた。",
            "重複した所在地がない（あれば譲渡か削除の手続きをした）。",
            "インサイトの数字を保存し、0 の意味を報告に書いた。",
            "契約が終わるときに共有を外す手順を、お客様に渡した。",
          ],
        },
      ],
      faqs: [
        { q: "Apple Business Connect はもう使えないのですか？", a: "Appleの発表では、2026年4月14日に Apple Business が始まったあと、Apple Business Connect は使えなくなり、登録していた所在地やプレイスカードは Apple Business に自動で移行されるとされています。今は business.apple.com の Apple Business で管理します。" },
        { q: "Apple Business は有料ですか？", a: "Appleの発表では無料です。米国では iCloud の容量などの有料の追加があります。マップの広告は2026年夏から米国とカナダで始まるとされ、日本での提供は発表に書かれていません。" },
        { q: "制作会社がお客様のアカウントでログインして作業してもよいですか？", a: "おすすめしません。Appleのガイドには、代理店がパートナー組織を登録し、お客様からアクセスを共有してもらう手順があります。この形なら、お客様のパスワードを預からずに、所在地とブランドのプロフィールを管理できます。" },
        { q: "お客様の店舗を追加しようとしたら「すでに管理されています」と出ました。", a: "前の制作会社や別の組織が管理しています。まずお客様に心当たりを聞き、分からなければ「譲渡をリクエストする」で、理由と営業許可や公共料金の請求書などの証拠を出します。審査は最大5営業日です。新しく作り直して重複させないでください。" },
        { q: "Appleマップの情報を整えると、ChatGPTに出やすくなりますか？", a: "保証はできません。米国などの調査では、ChatGPTの出典にAppleが入っていたという結果がありますが、Appleの情報がAIの出典になる道筋はよく分かっていません。Apple・Google・サイトの事実をそろえておくことが、確実にできることです。" },
        { q: "インサイトの数字が 0 ばかりです。", a: "Appleは、報告のしきい値より少ない数を、個人を守るために 0 と表示します。小さな店では起きやすいので、四半期で見るか、報告に「0 はしきい値未満」と書いておいてください。所在地を確認した直後は、データが出るまで最大1時間かかります。" },
        { q: "共有を受けると、お客様の組織のすべてを触れますか？", a: "いいえ。共有できるのは、ブランドのプロフィール、所在地（写真・営業時間・アクション）、マップの広告の閲覧だけで、表にない機能は共有できないとガイドに書かれています。ユーザーや端末の管理はお客様に残ります。" },
      ],
      relatedHeading: "あわせて読みたい",
      cta: {
        heading: "お客様のサイトの事実を、AIがどう読んでいるか確認",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ（住所・電話・営業時間）・llms.txt・AIのクローラーの扱いを確かめられます。Appleやほかの地図と見比べる前の確認に使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "Apple、Appleマップ、Siri、Safari、Spotlight、Wallet、iCloud、iPhoneは Apple Inc. の商標です。ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleとGA4はGoogle LLCの商標です。Bing、BrightLocal、Uberall、Birdeye、DAC Group、Rio SEO、SOCi、Yext、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。WordPressは WordPress Foundation の商標です。Nurevoはこれらの会社と提携しておらず、推奨を受けていません。",
    },
    en: {
      title: "Managing a client's Apple Business listing: an agency guide | Nurevo",
      description: "Apple Business Connect became Apple Business in 2026. How an agency manages a client's Apple Maps listing as a partner, matches it to the website and reads insights.",
      h1: "Managing a client's Apple Business listing: an agency guide to Apple Maps place cards",
      lead: "To manage a client's Apple Maps listing, do not borrow the client's Apple Account. Register your agency in Apple Business as a third-party partner and have the client share access with you. Apple Business Connect was folded into Apple Business on 14 April 2026, and Apple's user guide now documents how an agency registers a partner organization and what a client can share: the brand profile, and each location's photos, hours and actions. This guide covers those steps, how to keep the Apple facts in line with the client's WordPress site and Google listing, how to read location insights, and what to add to a monthly maintenance contract.",
      intro: [
        "Written 11 December 2026 (JST). For web agencies, local-listing (MEO) companies, WordPress care companies and freelancers who look after clients' sites and map listings. Screen names follow Apple's user guide as of this date. Screens change, so check the linked pages before you start.",
        "Tidying a client's Apple Maps listing does not guarantee that the client will appear in AI answers, which change by day and by wording. This guide treats it as keeping the client's facts correct on Apple's side too.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            "On 11 December 2026 we read six Japanese and five English articles that rank for searches such as \"Apple Business Connect setup\", \"Apple Maps business listing\" and \"Apple Business Connect agency\": in Japanese, Mac Fan (29 May 2026, updated 16 November), Assist's registration guide (undated), a Kuchikomi Lab piece republished by Netshop Tanto (January 2023), Honichi Lab (November 2024, partly members-only), Lifehacker Japan (January 2023) and Apple's press release (16 October 2024); in English, BrightLocal (January 2023, updated October 2025), Birdeye (July 2026, updated November), Uberall (15 October 2026), Near Media (November 2024) and Vodafone UK (October 2023).",
            "Most explain the sign-up flow and the differences from Google Business Profile. Few cover what an agency that looks after a client's website needs:",
          ],
          table: {
            head: ["Gap", "What this guide covers"],
            rows: [
              ["Many articles still describe 2023–2024 and miss the 2026 move to Apple Business", "The 2026 changes, checked against Apple's announcement and user guide"],
              ["Delegated management is either generic or the steps for one vendor's tool", "Apple's own steps for registering a partner organization and sharing access, and what can be shared"],
              ["No warning against risky set-ups such as using the client's login or making the agency the only admin", "A comparison of the two access models and a list of things not to do"],
              ["No steps for matching the listing with the client's (WordPress) website", "A field-by-field table of where to check on the site, on Apple and on Google"],
              ["AI is covered with an unsourced \"AI reads Apple Maps\"", "What Apple says about where its data appears, and what studies do and do not show"],
              ["No way to measure the work", "The insight metrics and which ones to report monthly"],
            ],
            caption: "We have not used figures from these articles that came without a source, such as Apple Maps user numbers or claims about ranking factors.",
          },
        },
        {
          heading: "What changed in 2026: Apple Business Connect is now Apple Business",
          paragraphs: [
            "In March 2026 Apple announced Apple Business, which combines Apple Business Connect, Apple Business Manager and Apple Business Essentials. Older guides may use screen names that no longer exist.",
          ],
          table: {
            head: ["Item", "Detail", "Source"],
            rows: [
              ["Availability", "From 14 April 2026 in more than 200 countries and regions; some features only in select countries and regions", `[Apple Newsroom](${SRC.newsroom})`],
              ["Price", "Free in the U.S. and 200+ countries and regions; paid add-ons such as iCloud storage in the U.S.", `[Apple Newsroom](${SRC.newsroom})`],
              ["Old services", "Business Connect, Manager and Essentials are no longer available once Apple Business launches; claimed locations, place cards and photos in Business Connect migrate automatically", `[Apple Newsroom](${SRC.newsroom}), [Apple Support](${SRC.renamed})`],
              ["Where it shows", "Photos, location details and hours display across Apple Maps, Safari, Spotlight and more; the brand across Maps, Mail, Wallet, Siri and more", `[Apple Newsroom](${SRC.newsroom})`],
              ["Ads on Maps", "From summer 2026 in the U.S. and Canada, for claimed locations, clearly marked as ads", `[Apple Newsroom](${SRC.newsroom})`],
            ],
            caption: "The Apple pages we read do not list which features are available in each country. Outside the U.S. and Canada, do not build a proposal around Maps ads.",
          },
          after: [
            "Clients who registered with Business Connect in 2023–2024 should have had their data migrated. Start by signing in to business.apple.com with the client and checking that the locations are there and who the Organization Admins are.",
          ],
        },
        {
          heading: "Apple's data and AI search: what is known and what is not",
          paragraphs: [
            "Apple says location and place card details appear in Maps and also in Safari, Spotlight and Siri ([Apple Newsroom](" + SRC.newsroom + ")). For someone searching for a business name or \"near me\" on an iPhone, Apple's data is the answer.",
            "The link to AI assistants outside Apple, such as ChatGPT or Perplexity, is less clear. In BrightLocal's study of businesses in the U.S., U.K. and Australia, apple.com made up 0.07% of all AI citations, yet Apple was among ChatGPT's top sources while Google Business Profile was not ([BrightLocal](" + SRC.blDirectories + "), 26 August 2026, updated 13 November; checked 27 November). Uberall, which supplies listing data, writes that the path from Apple data to AI citations is \"less documented\" ([Uberall](" + SRC.uberall + "), 15 October 2026). We found no study of Japanese businesses.",
            "So do not tell clients that an Apple listing will put them in AI answers. A more accurate line is: \"People who search in Apple Maps or Siri see Apple's data directly. AI tools read several sources, so the facts on Apple, Google and your website need to agree.\"",
          ],
        },
        {
          heading: "Two ways to manage a client's listing",
          paragraphs: [
            "There are two main ways for an agency to work on a client's Apple data. Apple's guide has steps for agencies registering as partners, so the second model suits agencies with several clients.",
          ],
          table: {
            head: ["Model", "How", "Suits", "Watch out for"],
            rows: [
              ["A. The client adds your staff as users in their organization", `The client's Organization Admin adds your staff member with a role such as Marketing Admin ([roles and permissions](${SRC.rolesEn}))`, "One client, short projects", "Users must be added and removed as staff change. Up to 10 Organization Admins; the client should always keep at least one of their own ([adding users](" + SRC.usersEn + "))"],
              ["B. Your agency registers a partner organization and the client shares access", `You register an organization that manages data on behalf of others, and the client shares access to your organization ID ([register a partner](${SRC.partnerEn}), [share access](${SRC.shareEn}))`, "Several clients, ongoing maintenance", "What can be shared is fixed (next table). The client removes the share when the contract ends"],
            ],
            caption: "In neither model do you need the client's Apple Account username or password.",
          },
          after: [
            "Apple's guide also describes sharing through a partner service connected by OAuth, such as a listing-management platform. Apple's 2024 announcement named DAC Group, Rio SEO, SOCi, Uberall and Yext as partners for multi-location businesses ([Apple Newsroom](" + SRC.partner2024 + ")). The guide notes that support varies by partner.",
          ],
        },
        {
          heading: "What a client can share with you",
          table: {
            head: ["Feature", "What it covers", "Access"],
            rows: [
              ["Brand profile", "Name, logo, category; all current and future brands, or selected brands", "Create, read, write"],
              ["Locations", "Photos, hours and actions on Maps; inherits the brand profile", "Create, read, write"],
              ["Ads on Maps", "Creating and managing place ads", "View only (when shared via partner organization ID)"],
            ],
            caption: "Source: Apple's guide \"Share Apple Business access with a third-party partner\" (14 August 2026). Features not in the table cannot be shared.",
          },
          after: [
            "Source page: [share access](" + SRC.shareEn + "). So a partner share does not reach the client's users, devices or organization settings. It is enough to keep location details correct, while running the organization stays with the client. Writing this split into the maintenance contract avoids misunderstandings.",
          ],
        },
        {
          heading: "Step 1: register your agency as a partner",
          list: [
            "Start sign-up at business.apple.com and enter your organization name, location and address ([register a partner](" + SRC.partnerEn + "), 10 September 2026).",
            "Tick the box saying you manage data on behalf of other organizations.",
            "Create a new Apple Account for it, not a personal one or another organization's Managed Apple Account.",
            "Enter the legal name of the person registering. The guide says job-title names such as \"IT coordinator\" are rejected.",
            "Enter the email and phone codes, confirm your organization details and accept the terms.",
            "Complete the two-stage organization verification. The guide's first-stage examples are mainly U.S. identifiers (EIN and others), so agencies elsewhere should check which options the screen offers. The second stage uses documents such as a business permit, a lease or a utility bill. Review takes up to five business days and Apple may phone you. Make sure mail from apple.com reaches you.",
            "Once verified, an Organization Admin finds your partner organization ID under Settings > Organization and sends it to the client.",
          ],
        },
        {
          heading: "Step 2: the client shares access and you accept",
          list: [
            "On the client's side, someone with the Organization Admin or Marketing Admin role goes to Settings > Integrations > Partner Access and chooses Share Access ([share access](" + SRC.shareEn + ")).",
            "They enter your organization ID, choose the features (locations, brand profile) and brands, and select Request to Join.",
            "On your side, an Organization Admin opens the pending request under Settings > Integrations > Shared Access, checks the organization, brands, features and scope, and agrees. Requests expire after 30 days ([register a partner](" + SRC.partnerEn + ")).",
            "Access changes are logged. Record the start date and the scope you were given in your paperwork with the client as well.",
            "When the contract ends, the client removes the share on the same Partner Access page; for an OAuth connection, under connected apps and websites.",
          ],
          after: [
            "The Japanese guide uses different labels for the two sides (Partner Access for the client, Shared Access for the partner). When you send the client instructions, say which side's screen you mean.",
          ],
        },
        {
          heading: "Step 3: check, add or transfer the location",
          list: [
            "Under Brands > Locations, see whether the client's location is already there. If not, choose Add Location > Add a single location ([add a location](" + SRC.locationEn + "), 14 April 2026).",
            "If entering the name shows that the location is already managed, a previous agency or another organization holds it. Request a transfer with a reason and evidence such as a business licence or utility bill. Review takes up to five business days.",
            "Check the map pin; drag it or enter coordinates if it is off.",
            "Enter the display name, primary category, status (open, or coming soon with an opening date up to six months ahead), phone with country code, website and hours. There is also a field for the partner organization ID when a third party creates the location.",
            "If you choose phone verification, enter the four-digit code read out in the call. Warn whoever answers the client's phone beforehand.",
            "Settings customers never see include an internal location code and a review date. Use them for your client reference and the next check date.",
          ],
        },
        {
          heading: "Make the website, Apple and Google agree",
          paragraphs: [
            "AI tools read several sources, so one outdated listing can leave conflicting facts in an answer. Treat the client's WordPress site as the source of truth and bring Apple and other listings in line with it.",
          ],
          table: {
            head: ["Fact", "Where to check on the site (WordPress)", "Where on Apple", "Common mismatch"],
            rows: [
              ["Name", "About and location pages, structured data name", "Location display name, brand name", "Old name, different branch naming"],
              ["Phone", "Footer and location page, structured data telephone", "Location phone (with country code)", "Head office vs branch number, booking-only lines"],
              ["Hours and closed days", "Location page, structured data opening hours", "Location hours", "Holidays and temporary closures not entered"],
              ["Address and pin", "Access page, structured data address", "Location address and pin", "Pre-move address, missing building name, pin offset"],
              ["Website", "Location page URL", "Location website", "Home page only, still http, pre-redesign URL"],
              ["Business type", "Service pages, structured data type", "Primary category", "A category that is too broad"],
            ],
          },
          after: [
            "For Google Business Profile and directory sites see [how to fix business listings for AI search](/guide/fix-business-listings-ai-search); for Bing's map see [Bing Places and AI search](/guide/bing-places-ai-search); for clients with many branches see [AI search for multi-location businesses](/guide/multi-location-business-ai-search).",
          ],
        },
        {
          heading: "Check with insights: the numbers to report monthly",
          paragraphs: [
            "Apple Business has insights for each location that you can put straight into a client report ([Use insights for a single location](" + SRC.insights + "), 14 April 2026).",
          ],
          table: {
            head: ["Metric", "What it counts", "How to read it"],
            rows: [
              ["Search taps", "Taps on the location in search results, split into name or brand search, category search and other", "The category share shows whether people who do not know the name are finding the business"],
              ["Place card views", "Views from search, map taps and referrals from Apple or other apps", "Compare before and after the month you fixed the details"],
              ["Place card interactions", "Directions, Website, Call, Share, Photos, Showcase and brand actions (reserve, order, view menu)", "Shows whether customers call and drive, or go to the website"],
              ["Spatial insights", "Areas (postcodes) with the most searches or direction requests; monthly only", "Compare with the trading area the client expects"],
            ],
            caption: "Data can be broken down by day, week (Sunday to Saturday) or month and exported as CSV. Numbers below Apple's reporting threshold show as zero to protect individuals. After a location or brand is verified, data can take up to an hour to appear.",
          },
          after: [
            "For small businesses the threshold can turn many numbers into zero. Look at quarters instead of months, or say in the report that zero means below the threshold, so the client does not misread it.",
            "If you want to separate visitors from the place card's Website link in GA4 or similar, check Apple's \"Action URL standards and guidelines\" first to see whether tracking parameters are allowed ([Apple Business User Guide](" + SRC.guide + ")).",
          ],
        },
        {
          heading: "Monthly tasks for a maintenance contract",
          list: [
            "Update hours, closed days and temporary closures on the site, Apple and Google on the same day (seasonal closures the month before).",
            "Compare the location details (display name, phone, URL, category) with the site's about and location pages.",
            "Check whether photos are out of date after a refit or menu change.",
            "Compare insight search taps, views and interactions with last month and save the CSV.",
            "Every six months, check the shared scope and that the client still has at least two Organization Admins.",
            "Put what you changed and what the client needs to decide in the monthly report.",
          ],
          after: [
            "A report along these lines makes the client's decisions clear. For the monthly report as a whole see [how to turn AI search optimization into a monthly service](/guide/agency-aeo-monthly-service).",
          ],
          code: REPORT_EN,
        },
        {
          heading: "What not to do",
          list: [
            "Work from the client's Apple Account username and password. A partner share does the job.",
            "Make your own staff the only Organization Admins. When the contract ends the client could not manage their own data.",
            "Register with a made-up name or a job title. The guide says these are rejected.",
            "Create a duplicate of a location another organization manages. Use the transfer request.",
            "Promise Maps ads, or features you have not confirmed in the client's country.",
            "Promise that an Apple listing will put the client in ChatGPT, or at the top of Maps.",
          ],
        },
        {
          heading: "The WordPress side (with Nurevo AEO)",
          paragraphs: [
            `Nurevo AEO does not connect to Apple Business; Apple's data is edited in Apple Business as above. The free plugin [Nurevo AEO](${WP_ORG}) handles the website side: publishing the same facts in a form AI can read.`,
          ],
          list: [
            "It publishes name, address, phone and opening hours as LocalBusiness structured data, rendered on the server so crawlers that run no JavaScript still read it.",
            "Opening hours written in common Japanese or English forms (\"Mon-Fri 9:00-18:00 / Sat 10:00-15:00\") are published as openingHoursSpecification; anything it cannot read with certainty is published as typed, never guessed.",
            "With Yoast SEO, Rank Math, All in One SEO or Slim SEO it adds only the missing facts to that plugin's structured data. It also works with SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.",
            "Make it a rule to change hours on Apple and on the site on the same day, so the two never drift apart.",
            "Measuring how often the client appears in AI answers is part of the Pro plan (from USD 99/month, beta), currently on Perplexity.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "The client's organization exists in Apple Business and the location was migrated (or added).",
            "The client has at least two Organization Admins of their own.",
            "Your agency is registered and verified as a partner organization.",
            "The shared scope (locations, brands) and start date are recorded in writing.",
            "You do not hold the client's Apple Account password.",
            "Display name, phone, hours, address, URL and category match the website.",
            "The map pin is in the right place.",
            "There are no duplicate locations (or a transfer or removal is under way).",
            "Insight numbers are saved and the report explains what zero means.",
            "The client has the steps to remove your access when the contract ends.",
          ],
        },
      ],
      faqs: [
        { q: "Can we still use Apple Business Connect?", a: "According to Apple, Business Connect is no longer available now that Apple Business launched on 14 April 2026, and claimed locations and place cards migrated to Apple Business automatically. Listings are now managed in Apple Business at business.apple.com." },
        { q: "Does Apple Business cost anything?", a: "Apple says it is free. In the U.S. there are paid add-ons such as iCloud storage. Ads on Maps start in summer 2026 in the U.S. and Canada; the announcement does not mention other countries." },
        { q: "Can our agency just sign in with the client's account?", a: "We do not recommend it. Apple's guide has steps for an agency to register as a partner organization and for the client to share access, so you can manage locations and the brand profile without holding the client's password." },
        { q: "Adding the client's location says it is already managed.", a: "A previous agency or another organization holds it. Ask the client first; if nobody knows, request a transfer with a reason and evidence such as a business licence or utility bill. Review takes up to five business days. Do not create a duplicate." },
        { q: "Will a tidy Apple Maps listing make the client show up in ChatGPT?", a: "That cannot be guaranteed. A study of U.S., U.K. and Australian businesses found Apple among ChatGPT's sources, but how Apple data reaches AI answers is not well documented. Keeping the facts on Apple, Google and the website consistent is the part you can control." },
        { q: "The insights are nearly all zeros.", a: "Apple shows numbers below its reporting threshold as zero to protect individuals. This is common for small businesses, so look at quarters or say in the report that zero means below the threshold. Right after verification, data can take up to an hour to appear." },
        { q: "Does a partner share give us access to everything in the client's organization?", a: "No. Only the brand profile, locations (photos, hours, actions) and a view of Maps ads can be shared; the guide says other features cannot be. Users and devices stay with the client." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your client's website facts",
        body: "The free check needs no sign-up: enter a URL to see its structured data (address, phone, hours), llms.txt and AI crawler access. Run it before comparing the site with Apple and other maps.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "Apple, Apple Maps, Siri, Safari, Spotlight, Wallet, iCloud and iPhone are trademarks of Apple Inc.; ChatGPT of OpenAI; Perplexity of Perplexity AI; Google and GA4 of Google LLC. Bing, BrightLocal, Uberall, Birdeye, DAC Group, Rio SEO, SOCi, Yext, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
