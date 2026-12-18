// Content page: for web agencies / WordPress care companies - how to sort out
// who owns (is registrant / primary owner / verified owner of) a client's
// domain, hosting, DNS, Search Console, Bing Webmaster Tools, Business Profile,
// WordPress admin and the contact details published to AI, before something
// breaks. Separate from agency-aeo-client-handover (ending AEO work: keep /
// stop / move the AI-facing output) - this page is the standing inventory and
// the order in which to move names while the contract is still running.
//
// Written 2026-12-18 14時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary):
// - nurevo-webmcp.php webmcp_canary_own_schema_bundle(): the business node's
//   url and @id use Settings > URL (business_url) when it is filled in,
//   otherwise home_url('/'). The llms.txt "URL" line does the same (line
//   ~3212). So a typed URL does not follow a domain change by itself.
// - readme.txt: the WordPress administrator email is never used as the
//   business email (since 0.7.4); the business email from Settings is
//   published in JSON-LD and llms.txt; site key management sends the home URL
//   and the owner email from Settings.
// - readme.txt: output is rendered on the site's own server.
//
// Outside facts and where they were read (2026-12-18):
// - Google Search Console Help 7687615 (stored copy 2026-12-16): Owner
//   (verified / delegated, same permissions), Full, Restricted, Associate; a
//   property must have at least one verified owner; 100 non-owners max;
//   verified owners removed by removing their token; removing an owner does
//   not delete tokens - delete all of that user's tokens; if all verified
//   owners are removed, others lose access after a grace period.
// - Google Search Central blog 2024-04-16: ownership token management update.
// - Google Business Profile Help 3403100 / 3415281: multiple owners, one
//   primary owner; managers can't add/remove users or remove the profile; new
//   owner/manager waits 7 days before transferring primary ownership,
//   removing others, deleting; primary owner can't leave before transferring;
//   steps: Business Profile settings > People and access > user > Access Edit >
//   Primary owner.
// - DNSimple support (updated 2026-10-28): 60-day inter-registrar transfer lock
//   after a change of registrant (name, organization or email), policy since
//   2016-12-01; no opt-out at DNSimple; transfer first, then change registrant.
// - SafeNames blog 2025-04-16: ICANN Transfer Policy review recommendations
//   (approved by GNSO Council at ICANN82, March 2025, sent to the Board)
//   include removing the change-of-registrant lock and 30-day locks; no
//   effective date given -> article says "check your registrar".
// - Xserver manual (stored 2026-12-17): .jp / prefecture .jp recoverable within
//   15 days (renewal + 5,217 yen), co.jp etc. within 15 days (+7,700 yen), not
//   from day 16; gTLDs renewal only within 30 days, 31-45 days +19,250 yen.
//   Stated as "one registrar's example".
// - Onamae.com guide (属性型JP): 譲渡（移転） may require certificate documents.
// - @IT 2023-10-25 (こうしす！ 第42列車 解説): lapsed domains are taken by
//   others; docomo口座 domain auction reached 4.02 million yen.
// Not stated on purpose: Google spam policy wording on expired domains (page
// could not be read in this run), Bing Webmaster Tools role names (only old
// 2011 sources found), JPRS fees, a legal opinion on who "owns" a domain.

const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  scJa: "https://support.google.com/webmasters/answer/7687615?hl=ja",
  scEn: "https://support.google.com/webmasters/answer/7687615?hl=en",
  scBlog: "https://developers.google.com/search/blog/2024/04/search-console-ownership-token-management",
  gbpRolesJa: "https://support.google.com/business/answer/3403100?hl=ja",
  gbpRolesEn: "https://support.google.com/business/answer/3403100?hl=en",
  gbpTransferJa: "https://support.google.com/business/answer/3415281?hl=ja",
  gbpTransferEn: "https://support.google.com/business/answer/3415281?hl=en",
  dnsimple: "https://support.dnsimple.com/articles/icann-60-day-lock-registrant-change/",
  safenames: "https://www.safenames.net/resources/blogs/safenames-blog/2025/04/16/how-will-proposed-changes-to-icann-s-transfer-policy-affect-domain-owners",
  xserver: "https://www.xserver.ne.jp/manual/man_domain_how_to_recovery.php",
  onamae: "https://www.onamae.com/service/dom/dom_change/jp/ownership.html",
  atmarkit: "https://atmarkit.itmedia.co.jp/ait/articles/2310/25/news001.html",
};

const WHOIS_JA = `# ドメインの登録者・期限・ネームサーバーを外から確かめる
whois example.co.jp | grep -iE "登録者|Registrant|有効期限|Expir|ネームサーバ|Name Server"

# 公開中の構造化データと llms.txt が、今のドメインを指しているか
curl -s https://example.co.jp/ | grep -o '"url":"[^"]*"' | sort -u
curl -s https://example.co.jp/llms.txt | head -20`;

const WHOIS_EN = `# Check the registrant, expiry date and name servers from outside
whois example.com | grep -iE "Registrant|Expir|Name Server"

# Do the published structured data and llms.txt point at the current domain?
curl -s https://example.com/ | grep -o '"url":"[^"]*"' | sort -u
curl -s https://example.com/llms.txt | head -20`;

export default {
  slug: "agency-client-domain-account-ownership",
  targetQueries: [
    "制作会社 ドメイン 名義 お客様",
    "ホームページ ドメイン 所有者 制作会社 管理",
    "サーチコンソール オーナー 制作会社 権限",
    "who should own the domain web agency client",
    "agency client account ownership checklist",
    "Search Console Business Profile ownership agency",
  ],
  related: ["agency-aeo-client-handover", "agency-aeo-monthly-service", "fix-business-listings-ai-search", "bing-webmaster-ai-performance", "site-renewal-ai-search"],
  locales: {
    ja: {
      title: "お客様のドメイン・アカウントの名義を整理する手順（制作会社向け） | Nurevo",
      description: "制作会社がお客様のドメイン・サーバー・Search Console・Googleビジネスプロフィール・WordPressの名義を整理する手順。名義が欠けるとAI検索で何が起きるか、棚卸しの表、移す順番、契約書の条項、チェックリスト。",
      h1: "お客様のドメイン・サーバー・Googleのアカウントの名義を整理する手順：AI検索の事実を失わないために（制作会社向け）",
      lead: "お客様のサイトの名義は「ドメインの登録者・サーバーの契約者・Search Consoleの確認済みオーナー・ビジネスプロフィールのメインオーナーはお客様本人、制作会社は下位の権限で入る」に揃えるのが基本です。順番は、①全アカウントの棚卸し、②ドメインの更新日と連絡先の確認、③Googleのアカウントにお客様のオーナーを足す、④サイトに書かれた連絡先とURLを直す、⑤制作会社の名義を外す、です。名義が欠けると、ドメインの失効でサイトが消えたり、AIが古い連絡先を答えたりしても、直せる人がいなくなります。",
      intro: [
        "作成日：2026年12月18日（JST）。対象は、お客様のサイトの制作・保守・AI検索対策をしている制作会社・WordPress保守会社・SEO会社です。契約を終えるときの手順は[AI検索対策の解約・引き継ぎの手順](/guide/agency-aeo-client-handover)で扱いました。この記事は、契約が続いているうちに名義を整えておく作業です。",
        "AIの回答は日や聞き方によって変わります。名義を整えてもAIの回答に表示されることは約束できませんが、事実が消えたり、間違いを直せなくなったりする原因は減らせます。この記事は法律の助言ではありません。契約の解釈で迷うときは、弁護士に相談してください。",
      ],
      sections: [
        {
          heading: "よく読まれている名義の記事に書かれていないこと",
          paragraphs: [
            "「ホームページ ドメイン 名義 制作会社」「who should own the domain agency」で上位に出る日本語と英語の記事を14本読みました（2026年12月18日）。ドメインの登録者とサーバーの契約者をお客様にすること、契約書に書くこと、乗り換えの順番は、どの記事も扱っています。一方で、次の項目はほとんどの記事にありませんでした。",
          ],
          table: {
            head: ["抜けていた項目", "なぜ困るか"],
            rows: [
              ["Search Console・ビジネスプロフィールの名義", "ドメインを取り戻しても、Googleのアカウントが制作会社の名義のままだと、検索とマップの情報を直せない"],
              ["ドメインの失効後に戻せる日数", "「更新を忘れないように」とだけ書かれ、何日で戻せなくなるかが書かれていない"],
              ["登録者を変えたときの移管の制限", "登録者を変えた直後に別の会社へ移管しようとして止まる"],
              ["サイトの中に書かれた名義", "構造化データやllms.txtに制作会社のメールや古いURLが残り、AIがそれを答える"],
              ["AI検索との関係", "名義の話は「乗り換えのとき困る」で終わり、普段の検索やAIの回答への影響に触れていない"],
            ],
            caption: "読んだ記事：@SOHO（2本、2026年12月10日更新）、オブライト（2026年10月30日）、アイミツ（2025年1月8日更新）、ITトレンド（2026年12月4日更新）、Web担当者Forum（2012年）、@IT（2023年10月25日）、GoDaddy、NameSilo（2025年9月18日）、Safeguard（2026年10月19日）、HostAdvice（2026年11月23日）、Rocket.net（2026年4月17日）、InMotion Hosting（2026年12月6日更新）ほか。",
          },
          after: [
            "なかでもオブライトの乗り換えの記事は、引き継ぐものの表と非IT担当者向けのチェックリストがあり、いちばん実務的でした。この記事は、それを前提に「Googleのアカウント」「失効と移管の期限」「サイトの中の名義」を足します。",
          ],
        },
        {
          heading: "名義が欠けると、AI検索で何が起きるか",
          paragraphs: [
            "AI検索は、サイトの本文・構造化データ・llms.txt と、Googleビジネスプロフィールなど外の情報を合わせて答えを作ります。どれかの名義が制作会社や退職した担当者のままだと、次のことが起きます。",
          ],
          table: {
            head: ["名義が欠けるもの", "起きること", "AIの回答への影響"],
            rows: [
              ["ドメイン", "更新されずに失効する。期限を過ぎると他人に取られることがある", "サイトが表示されなくなり、引用元を失う。別人が同じドメインで別の内容を出すおそれもある"],
              ["DNS・サーバー", "障害や移転のときに誰も触れない", "AIのクローラが読みに来たときにエラーが続く"],
              ["Search Console", "インデックスの問題や手動による対策の通知を、お客様が受け取れない", "Google検索のAI機能はインデックスされたページを使うため、問題に気づくのが遅れる"],
              ["ビジネスプロフィール", "営業時間や電話番号を直せない、他人の編集に気づかない", "AIがマップの情報をもとに古い営業時間を答える"],
              ["サイトに書かれた連絡先", "構造化データやllms.txtに制作会社のメール・旧ドメインのURLが残る", "AIが問い合わせ先として制作会社のアドレスや古いURLを答える"],
            ],
          },
          after: [
            "どれも、普段は表示に何も出ないので気づかれにくい問題です。年に1回の棚卸しで見つけるのが現実的です。",
          ],
        },
        {
          heading: "棚卸しの表：お客様ごとに埋める12項目",
          paragraphs: [
            "お客様ごとに、次の表を1枚作ります。「今の名義」と「あるべき名義」が違う行が、直す対象です。パスワードは表に書かず、お客様のパスワード管理の仕組みに入れます。",
            "外から確かめられる項目は、管理画面に入る前に次のコマンドで見ておくと、お客様との打ち合わせが早く済みます。属性型JPドメイン（co.jp など）は、whois に登録者の組織名が出ます。",
          ],
          table: {
            head: ["項目", "あるべき名義（お客様）", "制作会社の入り方", "確かめる場所"],
            rows: [
              ["ドメインの登録者", "お客様の会社名・本人", "管理の代行（レジストラのアカウントの共有ではなく、可能なら担当者の追加）", "whois、レジストラの管理画面"],
              ["レジストラのアカウント", "お客様のメールで作る", "更新の通知を自社にも転送", "レジストラの管理画面"],
              ["ドメインの有効期限・自動更新", "自動更新を有効、支払い方法はお客様", "期限の60日前に確認", "レジストラの管理画面"],
              ["DNSの管理", "お客様のアカウント", "編集の権限", "ネームサーバーの設定"],
              ["サーバーの契約者", "お客様", "管理画面の担当者・SFTPの個別アカウント", "サーバーの契約情報"],
              ["SSL証明書", "サーバーの自動更新", "期限の確認", "ブラウザの証明書表示"],
              ["メール（独自ドメイン）", "お客様", "設定の代行", "メールサービスの管理画面"],
              ["WordPressの管理者", "お客様の担当者が管理者", "自社は個人ごとのアカウント（共有しない）", "ユーザー一覧"],
              ["WordPressの管理者メールアドレス", "お客様の部署のアドレス", "—", "設定 → 一般"],
              ["Search Console", "お客様が確認済みオーナー", "委任オーナーまたはフルユーザー", "設定 → ユーザーと権限"],
              ["Googleビジネスプロフィール", "お客様がメインオーナー", "オーナーまたは管理者", "ビジネスプロフィールの設定 → ユーザーと権限"],
              ["サイトに書かれた連絡先とURL", "お客様の窓口", "—", "構造化データ・llms.txt・お問い合わせページ"],
            ],
            caption: "Bing Webmaster Tools・GA4・広告アカウント・SNSも、使っていれば同じ形で行を足します。",
          },
          code: WHOIS_JA,
        },
        {
          heading: "ドメイン：登録者・更新日・失効したときの日数",
          paragraphs: [
            "ドメインは、失効すると取り返しがつかなくなる唯一の項目です。失効後に戻せる日数と費用はドメインの種類とレジストラで違います。たとえばエックスサーバーの案内では、.jp と都道府県型JPは失効から15日以内なら更新料に5,217円を足して戻せ、co.jp などの属性型JPは15日以内なら7,700円を足して戻せますが、どちらも16日目以降は戻せません。.com などは30日以内なら更新料だけ、31〜45日は19,250円の手数料がかかります（[エックスサーバー マニュアル](" + SRC.xserver + ")）。お客様のレジストラの案内で、必ず同じ表を確かめてください。",
            "失効したドメインは他人が取ることがあります。@ITの解説は、期限切れで手放されたドメインが第三者に取られる例として、サービス終了後のドメインがオークションで402万円になった件を紹介しています（[@IT、2023年10月25日](" + SRC.atmarkit + ")）。AIや検索エンジンが過去にそのドメインを引用していた場合、別人の内容が同じ住所に置かれることになります。",
          ],
          list: [
            "有効期限を棚卸しの表に書き、期限の60日前と30日前に確認する予定を入れる。",
            "自動更新を有効にし、支払い方法がお客様のカードや口座になっているか確かめる（制作会社のカードだと、契約が終わったときに止まる）。",
            "レジストラからの更新の通知が届くメールアドレスが、お客様の受け取れるアドレスか確かめる。退職者の個人アドレスは避ける。",
            "登録者を変える前に、別のレジストラへの移管が必要かを決める。gTLD（.com など）は、登録者の名前・組織・メールを変えると60日間ほかのレジストラへ移管できなくなるのが、2016年12月からのICANNのルールです。DNSimpleは、移管を先に済ませてから登録者を変えるよう案内しています（[DNSimple](" + SRC.dnsimple + ")）。ICANNの移管ルールの見直しではこの制限をなくす勧告が出ていますが（[SafeNames、2025年4月16日](" + SRC.safenames + ")）、適用の時期はレジストラによって案内が違うため、手続きの前にレジストラに確かめてください。",
            "属性型JPドメイン（co.jp など）を別の組織に譲るときは、証明書類が求められることがあります（[お名前.com 属性型JPドメイン情報変更](" + SRC.onamae + ")）。社名変更や移転のときは「登録者情報の変更」になり、譲渡とは手続きが違います。",
          ],
        },
        {
          heading: "Search Console：お客様を「確認済みオーナー」にする",
          paragraphs: [
            "Search Consoleの権限は、オーナー（確認済み・委任）、フルユーザー、制限付きユーザー、関係者に分かれます。確認済みオーナーと委任オーナーは同じことができ、ユーザーの追加や削除はオーナーにしかできません。プロパティには少なくとも1人の確認済みオーナーが必要で、確認済みオーナーが全員いなくなると、残りのユーザーも猶予期間の後に使えなくなります（[Search Console ヘルプ](" + SRC.scJa + ")）。",
            "制作会社がDNSやHTMLファイルで確認したままのプロパティは、確認済みオーナーが制作会社だけ、ということがよくあります。お客様のGoogleアカウントで確認を済ませてもらい、制作会社は委任オーナーかフルユーザーに下がります。",
          ],
          list: [
            "お客様のGoogleアカウント（個人の私用アカウントではなく、会社で管理するもの）で、DNSのTXTレコードなどを使って確認済みオーナーになってもらう。",
            "「設定 → ユーザーと権限」で、お客様が確認済みオーナーとして表示されることを確かめる。",
            "制作会社の担当者を、必要な範囲の権限（委任オーナーかフルユーザー）に変える。",
            "制作会社が置いた確認用のトークン（HTMLファイル、metaタグ、DNSのレコード）を消す。オーナーを外してもトークンは消えず、残っていれば再び確認できてしまうため、そのユーザーのトークンをすべて消すよう案内されています（[同ヘルプ](" + SRC.scJa + ")、[2024年4月の更新](" + SRC.scBlog + ")）。",
          ],
          after: [
            "Bing Webmaster Tools も、Copilot などでの引用を見る「AI パフォーマンス」の報告がここにあります（[見方の記事](/guide/bing-webmaster-ai-performance)）。お客様のMicrosoftアカウントで登録し、制作会社は追加のユーザーとして入る形に揃えます。",
          ],
        },
        {
          heading: "Googleビジネスプロフィール：メインオーナーはお客様に",
          paragraphs: [
            "ビジネスプロフィールはオーナーを何人でも置けますが、メインオーナーは1人です。管理者はオーナーとほぼ同じことができますが、ユーザーの追加・削除とプロフィールの削除はできません。メインオーナーは、メインオーナーの権限を譲るまで自分を外せません（[ビジネスプロフィール ヘルプ](" + SRC.gbpRolesJa + ")）。",
            "注意したいのは7日の待ち時間です。新しく追加されたオーナーや管理者は、7日たつまでメインオーナーの移行、他のユーザーの削除、プロフィールの削除ができず、その間に移行しようとするとエラーになります（[メインオーナーの移行](" + SRC.gbpTransferJa + ")）。お客様を追加した日に移行は終わらないので、打ち合わせの予定は2回に分けます。",
          ],
          list: [
            "お客様のGoogleアカウントをオーナーとして追加し、お客様に招待を承認してもらう。",
            "7日以上たってから、「ビジネスプロフィールの設定 → ユーザーと権限」でお客様を選び、アクセス権の「編集」から「メインオーナー」にして保存する。",
            "制作会社の担当者は、契約の内容に合わせてオーナーか管理者に残す。退職者のアカウントは外す。",
            "名前・住所・電話・営業時間がサイトと同じか確かめる（揃え方は[店舗情報の直し方](/guide/fix-business-listings-ai-search)）。",
          ],
        },
        {
          heading: "サイトの中の名義：構造化データ・llms.txt・WordPressの設定",
          paragraphs: [
            "見落としやすいのが、サイトの中に書かれた連絡先とURLです。AIはサイトに書かれた問い合わせ先をそのまま答えることがあるため、ここに制作会社のメールや旧ドメインが残っていると、表示されないまま間違いが広がります。",
            "WordPressの「設定 → 一般」の管理者メールアドレスは、更新の通知や復旧の連絡が届く先です。変えると新しいアドレスに確認のメールが届き、承認するまで切り替わりません。お客様の部署で受け取れるアドレスに変えます。",
            "Nurevo AEO の場合、設定の「URL」を入力していると、構造化データの会社の url と @id、llms.txt の URL の行はその値を使い、空欄ならWordPressのサイトのURLを使います（プラグインのソースで確かめました）。ドメインを変えたときに手で入力したURLは自動では変わらないので、空欄に戻すか新しいURLに直してください。メールアドレスは、設定に入力したものが構造化データとllms.txtに出ます。WordPressの管理者メールアドレスは使いません。",
          ],
          list: [
            "トップページのソースで application/ld+json を探し、url・email・telephone がお客様の今の窓口か確かめる。",
            "https://ドメイン/llms.txt を開き、URL と連絡先の行を確かめる。",
            "お問い合わせページ、会社概要、フッターのメールと電話を、構造化データと同じにする。",
            "制作会社のクレジット（「制作：〇〇」）に連絡先を書いている場合は、お客様の問い合わせ先と取り違えられない書き方にする。",
          ],
        },
        {
          heading: "名義を移す順番",
          paragraphs: [
            "順番を間違えると、途中で誰も触れない期間ができます。お客様の名義を足してから、制作会社の名義を外します。",
          ],
          list: [
            "棚卸しの表を作り、お客様と「あるべき名義」を確認する（1回目の打ち合わせ）。",
            "ドメインの有効期限と自動更新を確かめる。期限が近ければ、名義の変更より先に更新する。",
            "お客様のGoogleアカウントを、Search Consoleの確認済みオーナーとビジネスプロフィールのオーナーに足す。",
            "サイトの中の連絡先とURLを直し、公開中のページで確かめる。",
            "7日以上たってから、ビジネスプロフィールのメインオーナーを移す（2回目の打ち合わせ）。",
            "ドメインの登録者・サーバーの契約者を変える。別のレジストラへ移すなら、登録者の変更より先に移管する。",
            "制作会社の確認用トークン、共有アカウント、不要な権限を外し、棚卸しの表に日付を書く。",
          ],
        },
        {
          heading: "契約書に入れておくこと",
          list: [
            "ドメイン・サーバー・Googleのアカウントの名義はお客様とし、制作会社は代行として権限を受けること。",
            "制作会社が一時的に名義を持つ場合（取得の代行など）は、その範囲と、お客様の求めに応じて移す期限。",
            "更新の費用と支払い方法、更新の通知を誰が受け取るか。",
            "契約が終わるときに、制作会社が外す権限と、渡す資料（棚卸しの表）。",
            "年に1回、棚卸しの表をお客様と見直すこと。",
          ],
          after: [
            "保守やAI検索対策を月額で受けている場合は、この見直しを月次の作業の一つにすると忘れません（[AI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)）。Nurevo のパートナーの仕組みも、有料プランはお客様自身の同意で使う形です（[パートナー制度](" + PARTNER + ")）。",
          ],
        },
        {
          heading: "名義の整理のチェックリスト",
          list: [
            "棚卸しの表がお客様ごとにあり、最後に見直した日が書いてある。",
            "ドメインの登録者がお客様で、自動更新が有効、支払い方法がお客様のもの。",
            "更新の通知が、お客様が受け取れるアドレスに届く。",
            "Search Console の確認済みオーナーにお客様がいる。",
            "制作会社が置いた確認用のトークンのうち、不要なものを消した。",
            "ビジネスプロフィールのメインオーナーがお客様。",
            "WordPressの管理者が個人ごとのアカウントで、退職者が残っていない。",
            "WordPressの管理者メールアドレスがお客様の部署のアドレス。",
            "構造化データとllms.txtのURL・メール・電話が、今の窓口と同じ。",
            "契約書に名義と、終わるときに外す権限が書いてある。",
          ],
        },
      ],
      faqs: [
        { q: "ドメインを制作会社の名義で取ったままでも問題ありませんか？", a: "動いている間は問題に見えません。ただし契約が終わるとき、制作会社が廃業したとき、更新を忘れたときに、お客様だけでは直せなくなります。登録者はお客様にしておき、制作会社は代行として入る形をおすすめします。" },
        { q: "ドメインの更新を忘れて失効しました。どうすればいいですか？", a: "すぐにレジストラに連絡してください。戻せる日数はドメインの種類とレジストラで違い、ある大手の案内では .jp と co.jp などは失効から15日を過ぎると戻せません。戻せた後は、自動更新と通知先のアドレスを見直してください。" },
        { q: "Search Consoleで制作会社を外すと、過去のデータは消えますか？", a: "データはプロパティにひも付くため、お客様が確認済みオーナーとして残っていれば引き続き見られます。確認済みオーナーが1人もいなくなると、全員が猶予期間の後に使えなくなるので、外す前にお客様が確認済みオーナーになっていることを確かめてください。" },
        { q: "ビジネスプロフィールのメインオーナーをすぐに移せません。", a: "新しく追加されたオーナーや管理者は、7日たつまでメインオーナーの移行ができません。お客様を追加してから7日以上たってから移してください。" },
        { q: "登録者を変えたら、別のレジストラに移せなくなりました。", a: "gTLD では、登録者の名前・組織・メールを変えると60日間、ほかのレジストラへの移管が止まるルールがあります。レジストラによっては事前に外す選択肢がありますが、ないこともあります。移管と登録者の変更の両方が必要なら、移管を先にするのが安全です。" },
        { q: "名義を整えると、AIの回答に出やすくなりますか？", a: "名義そのものがAIの回答を変えるわけではありません。ただ、サイトが消える、古い連絡先が残る、間違いを直せない、といった原因を減らせます。AIの回答は日や聞き方で変わるため、結果は定期的に確かめてください。" },
        { q: "お客様がGoogleアカウントを持っていません。", a: "会社で管理できるアカウント（共有の部署のアドレスなど）を一緒に作ってもらいます。担当者の私用アカウントにすると、その人が辞めたときに同じ問題が起きます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "お客様のサイトがAIにどう読まれているか、無料で確かめる",
        body: "登録不要の無料チェックで、URLを入れるだけで構造化データ・llms.txt・AIのクローラの状態がわかります。名義を整えた後に、URLや連絡先が今のものになっているかの確認に使えます。WordPressなら、無料のプラグインで足りない情報を足せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "無料でプラグインを入れてみる", href: WP_ORG },
      },
      footnote: "Google、Search Console、Googleビジネスプロフィールは Google LLC の商標です。Bing、Microsoft、Copilot は Microsoft Corporation の商標です。WordPress、エックスサーバー、お名前.com、DNSimple、その他の名称はそれぞれの権利者の商標です。Nurevo はこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Who Should Own a Client's Domain and Accounts? Agency Guide | Nurevo",
      description: "How agencies sort out who owns a client's domain, hosting, Search Console and Business Profile: what breaks in AI search, an inventory, the order of steps, a checklist.",
      h1: "Who should own a client's domain, hosting and Google accounts: an agency guide to sorting out ownership without losing facts in AI search",
      lead: "The client should be the domain registrant, the hosting account holder, a verified owner in Search Console and the primary owner of the Business Profile; the agency works through lower-level access. Do it in this order: inventory every account, check the domain's expiry and contacts, add the client as owner in the Google tools, fix the contact details and URLs the site publishes, then remove the agency's names. When ownership is missing, nobody can fix it when the domain lapses and the site disappears, or when AI keeps giving out an old contact.",
      intro: [
        "Written 18 December 2026 (JST). This is for web agencies, WordPress care companies and SEO firms that build, maintain or optimise client sites for AI search. Ending a contract is covered in [ending or handing over AEO work](/guide/agency-aeo-client-handover); this guide is about putting ownership right while the contract is still running.",
        "AI answers change by day and by wording. Sorting out ownership cannot guarantee that a business appears in AI answers, but it removes common reasons why facts disappear or cannot be corrected. This is not legal advice; ask a lawyer if a contract is unclear.",
      ],
      sections: [
        {
          heading: "What the popular ownership articles leave out",
          paragraphs: [
            "On 18 December 2026 we read fourteen Japanese and English articles that rank for queries like \"who should own the domain agency\" and \"domain registrant web agency\". All of them say the client should be the registrant and the hosting account holder, and most cover contract wording and the order of a switch. Few of them cover the following.",
          ],
          table: {
            head: ["Missing item", "Why it matters"],
            rows: [
              ["Ownership of Search Console and the Business Profile", "Even with the domain back, the client cannot correct search and map facts if the Google tools are in the agency's name"],
              ["How many days a lapsed domain can still be recovered", "Articles say \"don't forget to renew\" but not when recovery stops being possible"],
              ["Transfer locks after a registrant change", "A transfer to another registrar fails right after the registrant was changed"],
              ["Ownership written inside the site", "The agency's email or an old URL stays in the structured data or llms.txt, and AI repeats it"],
              ["The link to AI search", "Ownership is treated as a problem for the day you switch agencies, not as something that affects search and AI answers every day"],
            ],
            caption: "Articles read include GoDaddy, NameSilo (18 Sep 2025), Safeguard (19 Oct 2026), HostAdvice (23 Nov 2026), Rocket.net (17 Apr 2026), InMotion Hosting (updated 6 Dec 2026), and Japanese articles from @SOHO (two, updated 10 Dec 2026), Oflight (30 Oct 2026), PRONI Imitsu, IT Trend, Web Tantousha Forum (2012) and @IT (25 Oct 2023).",
          },
          after: [
            "Safeguard's table of who owns each account and Rocket.net's offboarding checklist are the most practical of the English pieces. This guide assumes that groundwork and adds the Google tools, the expiry and transfer deadlines, and the ownership written inside the site.",
          ],
        },
        {
          heading: "What goes wrong in AI search when ownership is missing",
          paragraphs: [
            "AI search builds answers from a site's text, structured data and llms.txt together with outside sources such as the Business Profile. When any of these is held by the agency or by someone who has left, this is what happens.",
          ],
          table: {
            head: ["Missing ownership", "What happens", "Effect on AI answers"],
            rows: [
              ["Domain", "It is not renewed and lapses; after the deadline someone else can register it", "The site stops loading and the cited source disappears; a stranger may publish different content at the same address"],
              ["DNS and hosting", "Nobody can act during an outage or a move", "AI crawlers keep hitting errors when they visit"],
              ["Search Console", "The client never sees indexing problems or manual action notices", "Google's AI features draw on indexed pages, so problems are noticed late"],
              ["Business Profile", "Hours and phone cannot be corrected, and edits by others go unnoticed", "AI repeats outdated hours taken from the map listing"],
              ["Contact details on the site", "The agency's email or the old domain stays in structured data or llms.txt", "AI gives the agency's address or an old URL as the way to get in touch"],
            ],
          },
          after: [
            "None of these show on the page, which is why they go unnoticed. A yearly inventory is the practical way to catch them.",
          ],
        },
        {
          heading: "The inventory: twelve rows per client",
          paragraphs: [
            "Make one table per client. Every row where the current owner differs from the right owner is something to fix. Keep passwords out of the table; they belong in the client's password manager.",
            "Check what can be checked from outside with the commands below before you log in to anything; it shortens the meeting with the client.",
          ],
          table: {
            head: ["Item", "Right owner (client)", "Agency's access", "Where to check"],
            rows: [
              ["Domain registrant", "The client's company or the client", "Managing on their behalf (an added user where the registrar allows it, not a shared login)", "whois, registrar dashboard"],
              ["Registrar account", "Created with the client's email", "Renewal notices forwarded to the agency too", "Registrar dashboard"],
              ["Expiry date and auto-renew", "Auto-renew on, client's payment method", "Check 60 days before expiry", "Registrar dashboard"],
              ["DNS", "Client's account", "Edit access", "Name server settings"],
              ["Hosting account", "Client", "Named user in the panel, individual SFTP account", "Hosting contract"],
              ["TLS certificate", "Auto-renewed by the host", "Watch the expiry", "Certificate details in the browser"],
              ["Email on the domain", "Client", "Set up on their behalf", "Email service admin"],
              ["WordPress administrator", "Someone at the client", "One account per agency staff member, never shared", "Users list"],
              ["WordPress administration email", "A team address at the client", "—", "Settings > General"],
              ["Search Console", "Client as verified owner", "Delegated owner or full user", "Settings > Users and permissions"],
              ["Google Business Profile", "Client as primary owner", "Owner or manager", "Business Profile settings > People and access"],
              ["Contact details and URLs on the site", "The client's real contact point", "—", "Structured data, llms.txt, contact page"],
            ],
            caption: "Add rows in the same form for Bing Webmaster Tools, GA4, ad accounts and social profiles if the client uses them.",
          },
          code: WHOIS_EN,
        },
        {
          heading: "The domain: registrant, renewal and how long a lapse can be undone",
          paragraphs: [
            "The domain is the one item that can be lost for good. How long a lapsed domain can be recovered, and at what cost, depends on the extension and the registrar. One Japanese registrar, Xserver, lets .com and similar domains be recovered for the renewal fee alone within 30 days of expiry and for an extra 19,250 yen between days 31 and 45; .jp domains can be recovered within 15 days for an extra fee and not at all from day 16 ([Xserver manual](" + SRC.xserver + ")). Look up the same table for the client's registrar.",
            "Lapsed domains do get taken. @IT's commentary on lapsed domains mentions a domain from a closed service that reached 4.02 million yen at auction ([@IT, 25 Oct 2023](" + SRC.atmarkit + ")). If search engines and AI cited the old site, someone else's content would then sit at the same address.",
          ],
          list: [
            "Put the expiry date in the inventory and schedule checks 60 and 30 days before it.",
            "Turn auto-renew on and make sure the payment method is the client's card or account. An agency card stops paying when the contract ends.",
            "Make sure renewal notices go to an address the client actually reads, not a former employee's mailbox.",
            "Decide whether the domain should move to another registrar before you change the registrant. For gTLDs such as .com, changing the registrant's name, organisation or email has locked the domain against inter-registrar transfer for 60 days under an ICANN rule in force since 1 December 2016. DNSimple advises completing the transfer first and changing the registrant afterwards ([DNSimple](" + SRC.dnsimple + ")). ICANN's transfer policy review recommends removing that lock ([SafeNames, 16 Apr 2025](" + SRC.safenames + ")), but registrars differ on when changes apply, so ask the registrar before you start.",
            "For Japanese organisational domains such as co.jp, a transfer to another organisation can require supporting documents, and a company name change or move is a different procedure from a transfer ([Onamae.com](" + SRC.onamae + ")).",
          ],
        },
        {
          heading: "Search Console: make the client a verified owner",
          paragraphs: [
            "Search Console has owners (verified and delegated), full users, restricted users and associates. Verified and delegated owners have the same permissions, and only owners can add or remove users. A property must have at least one verified owner; if all verified owners are removed, the remaining users and delegated owners lose access after a grace period ([Search Console Help](" + SRC.scEn + ")).",
            "Properties the agency verified by DNS record or HTML file often have the agency as the only verified owner. Have the client verify with their own Google account, then move the agency down to delegated owner or full user.",
          ],
          list: [
            "Have the client verify with a Google account the company controls (not a personal one), for example with a DNS TXT record.",
            "Check under Settings > Users and permissions that the client is listed as a verified owner.",
            "Set agency staff to the access they need: delegated owner or full user.",
            "Remove the verification tokens the agency placed (HTML file, meta tag, DNS record). Removing an owner does not delete their tokens, and a remaining token lets them verify again, so Google says to delete all of that user's tokens ([Help](" + SRC.scEn + "), [April 2024 update](" + SRC.scBlog + ")).",
          ],
          after: [
            "Bing Webmaster Tools holds the AI Performance report on citations in Copilot and Bing ([how to read it](/guide/bing-webmaster-ai-performance)). Register it under the client's Microsoft account and add agency staff as users.",
          ],
        },
        {
          heading: "Google Business Profile: the client as primary owner",
          paragraphs: [
            "A Business Profile can have several owners but only one primary owner. Managers can do almost everything owners can, except add or remove users and remove the profile. A primary owner cannot leave until they have transferred primary ownership ([Business Profile Help](" + SRC.gbpRolesEn + ")).",
            "Watch the seven-day wait. A newly added owner or manager cannot become primary owner, remove other users or delete the profile for seven days, and an attempt to transfer primary ownership in that period returns an error ([transfer primary ownership](" + SRC.gbpTransferEn + ")). It cannot be finished on the day the client is added, so plan two sessions.",
          ],
          list: [
            "Add the client's Google account as an owner and have them accept the invitation.",
            "After at least seven days, go to Business Profile settings > People and access, select the client, choose Edit next to Access, pick Primary owner and save.",
            "Keep agency staff as owner or manager according to the contract, and remove anyone who has left.",
            "Check that name, address, phone and hours match the site ([fixing business listings](/guide/fix-business-listings-ai-search)).",
          ],
        },
        {
          heading: "Ownership inside the site: structured data, llms.txt and WordPress settings",
          paragraphs: [
            "The easiest thing to miss is the contact details and URLs the site itself publishes. AI can repeat the contact point a site states, so an agency email or an old domain left there spreads quietly.",
            "The administration email under Settings > General in WordPress receives update notices and recovery messages. Changing it sends a confirmation to the new address, and the change only takes effect once confirmed. Use a team address the client reads.",
            "In Nurevo AEO, when the URL field in Settings is filled in, the business node's url and @id in the structured data and the URL line in llms.txt use that value; when it is empty, they use the WordPress site address (we checked this in the plugin source). A typed URL does not follow a domain change by itself, so clear it or update it. The email published in structured data and llms.txt is the one entered in Settings; the WordPress administration email is never used.",
          ],
          list: [
            "Find application/ld+json in the home page source and check that url, email and telephone are the client's current contact points.",
            "Open https://domain/llms.txt and check the URL and contact lines.",
            "Make the contact page, company page and footer match the structured data.",
            "If the site credits the agency with contact details, word it so it cannot be mistaken for the client's contact point.",
          ],
        },
        {
          heading: "The order to move names",
          paragraphs: [
            "Get the order wrong and there is a gap where nobody can act. Add the client first, then remove the agency.",
          ],
          list: [
            "Build the inventory and agree the right owner of each row with the client (first meeting).",
            "Check the domain's expiry and auto-renew. If expiry is close, renew before changing any names.",
            "Add the client's Google account as verified owner in Search Console and as owner of the Business Profile.",
            "Fix the contact details and URLs inside the site and check them on the live pages.",
            "After at least seven days, transfer Business Profile primary ownership (second meeting).",
            "Change the domain registrant and hosting account holder. If the domain moves to another registrar, transfer before changing the registrant.",
            "Remove the agency's verification tokens, shared logins and unneeded access, and date the inventory.",
          ],
        },
        {
          heading: "What to put in the contract",
          list: [
            "The domain, hosting and Google accounts are held in the client's name; the agency acts on the client's behalf with granted access.",
            "If the agency temporarily holds something (for example, registering the domain for the client), the scope and the deadline for moving it on request.",
            "Who pays renewals, by what method, and who receives renewal notices.",
            "Which access the agency removes and which documents (the inventory) it hands over when the contract ends.",
            "A yearly review of the inventory with the client.",
          ],
          after: [
            "If you sell care or AI search work as a monthly service, make the review one of the monthly tasks ([turning AEO into a monthly service](/guide/agency-aeo-monthly-service)). Nurevo's partner program works the same way: paid plans are used only with the client's own consent ([partner program](" + PARTNER + ")).",
          ],
        },
        {
          heading: "Ownership checklist",
          list: [
            "Each client has an inventory with the date it was last reviewed.",
            "The client is the domain registrant, auto-renew is on and the payment method is theirs.",
            "Renewal notices reach an address the client reads.",
            "The client is a verified owner in Search Console.",
            "Verification tokens the agency no longer needs are deleted.",
            "The client is primary owner of the Business Profile.",
            "WordPress administrators have individual accounts and nobody who has left remains.",
            "The WordPress administration email is a team address at the client.",
            "URL, email and phone in structured data and llms.txt match the current contact points.",
            "The contract states ownership and the access removed at the end.",
          ],
        },
      ],
      faqs: [
        { q: "Is it a problem if the agency registered the domain in its own name?", a: "Not while everything runs. But when the contract ends, the agency closes or a renewal is missed, the client cannot fix it alone. Make the client the registrant and let the agency manage it on their behalf." },
        { q: "The domain lapsed because nobody renewed it. What now?", a: "Contact the registrar at once. Recovery windows depend on the extension and the registrar; at one large Japanese registrar, .jp domains cannot be recovered after 15 days. Once it is back, check auto-renew and the notice address." },
        { q: "Does removing the agency from Search Console delete the data?", a: "The data belongs to the property, so the client keeps seeing it as long as they remain a verified owner. If no verified owner is left, everyone loses access after a grace period, so confirm the client is a verified owner before removing anyone." },
        { q: "Why can't we transfer Business Profile primary ownership straight away?", a: "A newly added owner or manager has to wait seven days before primary ownership can be transferred to them. Transfer it once the client has been on the profile for at least seven days." },
        { q: "After changing the registrant, we cannot move the domain to another registrar.", a: "For gTLDs, changing the registrant's name, organisation or email locks inter-registrar transfers for 60 days. Some registrars let you opt out beforehand and some do not. If you need both, transfer first." },
        { q: "Will sorting out ownership make the client appear more in AI answers?", a: "Ownership itself does not change AI answers. It removes causes such as the site disappearing, an old contact staying online or a mistake nobody can correct. AI answers vary by day and wording, so check the results regularly." },
        { q: "The client has no Google account.", a: "Create one together that the company controls, such as one on a team address. A staff member's personal account brings the same problem back when that person leaves." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads a client's site, for free",
        body: "The free check needs no sign-up: enter the URL to see the state of structured data, llms.txt and AI crawler access. Use it after sorting out ownership to confirm the URLs and contact details are current. On WordPress, the free plugin adds the missing facts.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Try the free plugin", href: WP_ORG },
      },
      footnote: "Google, Search Console and Google Business Profile are trademarks of Google LLC. Bing, Microsoft and Copilot are trademarks of Microsoft Corporation. WordPress, Xserver, Onamae.com, DNSimple and other names are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
