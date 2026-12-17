// Content page (agencies): a client says "enquiries are not reaching us".
// Find the hop where the notification was lost, recover the enquiries already
// missed, tell the people affected, and report it. The top articles jump to
// "install an SMTP plugin"; this one starts with stored entries and the logs
// that expire, and treats the receiving side (Workspace / Microsoft 365) and
// "website and mailbox on different servers" as first-class cases.
// Separate from ai-agent-ready-website (form usability), site-renewal-ai-search
// (moving a site), fix-business-listings-ai-search (wrong facts in listings) and
// the unmerged #276 agency-form-booking-agent-check (the monthly test that finds
// the problem; this is what to do afterwards).
//
// Written 2026-12-17 14時 (JST).
//
// Product facts (readme.txt): the WordPress administrator email is never used as
// the business email; values typed by the user are never overwritten; business
// details are published as JSON-LD and llms.txt. Nurevo does not send test mail,
// check delivery or store form entries.
//
// Outside facts, all read 2026-12-17:
// - wp_mail(): true does not mean received; default From wordpress@<host>.
// - wp_mail_failed (4.4.0): fires when PHPMailer throws.
// - Contact Form 7: does not store messages; From should be on the site domain;
//   the configuration validator is a syntax check only and sends nothing.
// - WPForms Lite: entries are not saved in the WordPress database; Lite Connect
//   backs up only entries sent after it is enabled, 1 year, restore needs a paid
//   licence (doc updated 2026-12-11).
// - Google contact-form page (updated 2026-12-10), Email Log Search (updated
//   2026-12-10): 30 days for normal searches; older needs address + message ID.
// - Google sender guidelines: SPF or DKIM for all senders; FAQ: they apply to
//   personal Gmail accounts, not to mail sent to Workspace accounts.
// - Microsoft message trace (2026-09-16 / 2026-08-11): under 10 days instant,
//   data kept 90 days; status names.
// - cPanel Email Routing (2026-07-08): Local / Remote definitions.
// - Xserver: after pointing MX to Google, delete the mail accounts on the server.
//   The page does not state the consequence, so the text does not claim it does.
// - Ishikawa Prefecture 2022-06-06: 2022-03-24 to 06-03, 88 departments, 717
//   enquiries, contractor's server setting after a server update; all senders
//   were emailed with an explanation and apology.
// - Nihon University 2024-07 (ScanNetSecurity): auto-replies went out while
//   enquiries were not received. Yuken Kogyo 2026 (ScanNetSecurity): security
//   system misjudged the sender address, 05-22 13:00 to 06-04 10:00.
// Not read: Sakura FAQ 000001139 (empty shell), Flamingo plugin page, Google's
// ELS status definitions, Nihon University's own notice. Flamingo's behaviour
// when mail fails is therefore described as "confirm with one test".
// Not stated: how often forms fail, market prices, any effect on AI citations.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  wpMail: "https://developer.wordpress.org/reference/functions/wp_mail/",
  wpFailed: "https://developer.wordpress.org/reference/hooks/wp_mail_failed/",
  cf7Best: "https://contactform7.com/best-practice-to-set-up-mail/",
  cf7Faq: "https://contactform7.com/configuration-validator-faq/",
  cf7Flamingo: "https://contactform7.com/save-submitted-messages-with-flamingo/",
  liteConnect: "https://wpforms.com/docs/how-to-use-lite-connect-for-wpforms/",
  gForm: "https://knowledge.workspace.google.com/admin/support/troubleshooting/troubleshoot-gmail-not-getting-contact-form-messages",
  els: "https://knowledge.workspace.google.com/admin/support/troubleshooting/find-messages-with-email-log-search",
  gSender: "https://support.google.com/a/answer/81126",
  gSenderFaq: "https://support.google.com/a/answer/14229414",
  msTrace: "https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-modern-eac",
  msFaq: "https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-faq",
  cpanel: "https://docs.cpanel.net/cpanel/email/email-routing/",
  xserverG: "https://www.xserver.ne.jp/manual/man_domain_dns_setting_google_apps.php",
  xserverMail: "https://www.xserver.ne.jp/manual/man_domain_dns_setting_mail_server.php",
  xserverGmail: "https://www.xserver.ne.jp/support/faq/service_mail_trouble_err_mail_sender_gmail.php",
  ishikawa: "https://www.pref.ishikawa.lg.jp/kisya/r4/documents/0606digital.pdf",
  nihon: "https://scan.netsecurity.ne.jp/article/2024/08/01/51408.html",
  yuken: "https://scan.netsecurity.ne.jp/article/2026/06/26/55580.html",
  smtpGuideJa: "https://wpmailsmtp.com/ja/troubleshooting-wordpress-emails-not-arriving/",
  smtpGuide: "https://wpmailsmtp.com/troubleshooting-wordpress-emails-not-arriving/",
  gautam: "https://gautamkhorana.com/ja/blog/contact-form-7-not-sending-email/",
  issoh: "https://www.issoh.co.jp/column/details/19835/",
  surmado: "https://www.surmado.com/ja/blog/wordpress-contact-form-not-sending-emails",
  gtstu: "https://gtstu.com/contact-form-not-sending-email-how-to-fix/",
  namesilo: "https://www.namesilo.com/blog/en/websites-hosting/why-your-contact-form-stops-sending-emails-and-how-to-fix-it",
  dreamhost: "https://www.dreamhost.com/blog/how-to-fix-wordpress-not-sending-email/",
  practical: "https://practical365.com/emails-from-website-not-received-in-exchange-or-exchange-online/",
};

const DNS = `dig +short MX client.example
dig +short TXT client.example
dig +short TXT _dmarc.client.example`;

const HOOK_JA = `// 送信の失敗だけを、サーバーのエラーログに残す（本文は残さない）
add_action( 'wp_mail_failed', function ( $error ) {
    error_log( 'wp_mail_failed: ' . $error->get_error_message() );
} );`;

const HOOK_EN = `// Record failed sends in the server error log (never the message body)
add_action( 'wp_mail_failed', function ( $error ) {
    error_log( 'wp_mail_failed: ' . $error->get_error_message() );
} );`;

const REPORT_JA = `件名：お問い合わせの通知が届いていなかった件のご報告

1. 起きたこと
   問い合わせフォームの通知が、○月○日○時から○月○日○時まで、
   ○○@client.example に届いていませんでした。
2. 影響
   この間の問い合わせ：○件（保存された記録 ○件／検疫 ○件）
   内容を確認できなかったもの：○件、または「件数は分かりません」
3. 原因（確かめた証拠）
   ○○のため。証拠：○○の記録（○月○日○時、状態 ○○）
4. 直したこと
   ○月○日○時に○○を変更。○時○分の試験送信が、○時○分に
   ○○様の受信箱に届いたことを確認。
5. お願いしたいこと
   添付の一覧の方へのご連絡（文面の案を添えています）
6. 再発を防ぐこと
   ○○を毎月確認します。担当：○○`;

const REPORT_EN = `Subject: Report - enquiry notifications that did not arrive

1. What happened
   Notifications from the contact form did not reach
   name@client.example from [date, time] to [date, time].
2. Impact
   Enquiries in that period: [n] ([n] from stored entries, [n] from quarantine)
   Enquiries we could not recover: [n], or "the number is unknown"
3. Cause, and the evidence
   [Cause]. Evidence: [which log], [date, time], status [status]
4. What we changed
   [Change] at [date, time]. A test sent at [time] was seen in
   [person]'s inbox at [time].
5. What we need from you
   Please contact the people on the attached list (draft text enclosed).
6. Preventing a repeat
   We will check [item] every month. Owner: [name]`;

export default {
  slug: "agency-form-email-not-arriving",
  targetQueries: [
    "問い合わせフォーム 通知メール 届かない 調べ方",
    "WordPress フォーム メール 届かない 原因 制作会社",
    "Google Workspace 移行後 フォーム メール 届かない",
    "client not receiving contact form emails",
    "WordPress contact form email not arriving troubleshooting agency",
    "contact form stopped working after moving to Google Workspace",
  ],
  related: ["site-renewal-ai-search", "ai-agent-ready-website", "fix-business-listings-ai-search", "agency-aeo-client-handover", "agency-aeo-estimate-work-hours"],
  locales: {
    ja: {
      title: "問い合わせの通知メールが届かないときの調べ方：制作会社向け | Nurevo",
      description: "お客様に問い合わせの通知メールが届かないとき、どこで止まったかを5つの区間で調べる手順。消える記録の優先順位、届かなかった問い合わせの探し方、報告書のひな形まで。",
      h1: "お客様に問い合わせの通知メールが届かないときの調べ方（制作会社向け）",
      lead: "最初にするのは、設定の変更ではなく記録の確保です。フォームの送信内容が保存されているかを見て、届いていない問い合わせを先に救います。次に、サイト・送信サーバー・受信サーバー・受信箱・担当者の5つの区間のうち、どこで止まったかを、宛先を変えた試験送信と受信側の記録で絞ります。直した後は、お客様の受信箱に届いたことを確かめ、届かなかった期間の問い合わせた人へ連絡して、はじめて完了です。",
      intro: [
        "作成日：2026年12月17日（JST）。対象は、お客様のWordPressサイトを保守している制作会社とフリーランスです。各サービスの仕様は、同じ日に公式ページで確かめました。画面や保存期間は変わることがあるので、作業の前に見直してください。",
        "AI検索対策の記事でメールを扱うのは、成果の判断を誤らないためです。AIの回答で会社を知った人が問い合わせても、通知が届かなければ「AI検索対策は効果がない」と見えます。なお、フォームのメールを直すとAIの回答に出やすくなる、という一次情報は見つかっていません。AIの回答は日や質問の言葉でも変わります。",
      ],
      sections: [
        {
          heading: "最初の15分：消える記録から押さえる",
          paragraphs: [
            "「届かない」と連絡を受けると、すぐに送信用のプラグインを入れたくなります。しかし、先に設定を変えると、いつから何が原因で止まっていたかが分からなくなります。期限のある記録から順に見ます。",
          ],
          list: [
            "お客様に3つ聞く。最後に届いた通知の日時、その前後に変えたこと、受信に使っているサービス（Google Workspace、Microsoft 365、サーバー付属のメールなど）。",
            "フォームの保存記録を開き、最後に届いた通知より後の送信があるかを見る。あれば、その場で書き出してお客様に渡す。原因の調査より、待っている人への返信が先。",
            `受信側の記録を検索してもらう。Google Workspace のメールログ検索は、通常の検索で過去30日までです。それより前は、受信者のアドレスとメッセージIDがそろわないと探せません（[Google](${SRC.els})）。Microsoft 365 のメッセージ追跡は、10日以内ならすぐに結果が出て、データは90日で消えます（[Microsoft](${SRC.msFaq})）。`,
            "サーバーのメールログとエラーログを保存する。保存期間はサーバー会社と契約で違うので、その日のうちに取っておく。",
            "フォームの近くに、電話番号など別の連絡先を一時的に出すかをお客様と決める。直るまでの間も問い合わせは来る。",
          ],
        },
        {
          heading: "止まる場所は5つの区間",
          table: {
            head: ["区間", "ここで止まる例", "確かめる場所"],
            rows: [
              ["1. サイト（フォーム）", "送信エラー、通知の無効化、宛先の打ち間違い、退職した人のアドレス", "フォームの保存記録と、メールの設定画面"],
              ["2. 送信サーバー", "認証の失敗、送信数の上限、同じサーバー内への配達", "送信の記録、サーバーのメールログ"],
              ["3. 受信サーバー", "なりすましの判定による拒否、検疫", "Google Workspace のメールログ検索、Microsoft 365 のメッセージ追跡"],
              ["4. 受信箱", "迷惑メール、振り分けルール、転送の設定", "お客様本人の画面"],
              ["5. 担当者", "見る人がいない、共有アドレスで全員が誰かの返信を待つ", "お客様への聞き取り"],
            ],
          },
          after: [
            `画面の「送信しました」で分かるのは、区間1の途中までです。WordPressの公式文書は、メールを送る関数 wp_mail() が成功を返しても、相手が受け取ったことを自動的には意味しないと書いています（[WordPress](${SRC.wpMail})）。`,
            `自動返信が届くことも、通知が届いた証拠にはなりません。宛先が違えば、通る道も違うからです。日本大学の問い合わせ窓口では、2024年7月1日から26日まで一部の問い合わせを受け取れていませんでしたが、自動返信は送られていました（[ScanNetSecurity](${SRC.nihon})）。油研工業では2026年、通知メールの送信元アドレスを自社のセキュリティシステムが誤って検知し、5月22日から6月4日まで通知が不通になりました（[ScanNetSecurity](${SRC.yuken})）。サイトの側だけを見ていては、区間3の問題は見つかりません。`,
          ],
        },
        {
          heading: "保存された記録があるかは、フォームの種類で違う",
          list: [
            `Contact Form 7：送信された内容を、自分ではどこにも保存しません。作者が配っている Flamingo を入れると、フォームの送信内容がデータベースに残ります（[公式](${SRC.cf7Flamingo})）。入れていなかった期間の分は、Flamingo からは取り出せません。メールが失敗したときにも残るかは公式ページに書かれていないので、導入のときにテスト環境で1度確かめてください。`,
            `WPForms の無料版：送信内容をWordPressのデータベースに保存しません。「Lite Connect」をオンにすると外部に控えが取られますが、対象はオンにした後の送信だけで、期限は1年、WordPressに戻すには有料ライセンスが必要です（[公式](${SRC.liteConnect})）。`,
            "そのほかのフォーム：管理画面に「送信履歴」「エントリー」にあたる画面があるかを見ます。お客様が使っている版で保存されるかどうかまで確かめます。",
          ],
          after: [
            "記録があれば「区間1は通った」と言えます。記録がなく、保存の設定はオンだったなら、フォームの送信そのものが失敗しています。画像認証、入力チェック、キャッシュ、直前の更新を疑います。保存の設定がなかったなら、この時点では何も言えません。次の試験送信で調べます。",
          ],
        },
        {
          heading: "宛先を変えた試験送信で、区間を絞る",
          paragraphs: [
            "お客様に時刻を知らせたうえで、同じフォームから、通知先だけを変えて1件ずつ送ります。本番の通知先を変えるのが難しければ、宛先違いの点検用フォームを、検索に出ない非公開のページに作ります。件名に送信時刻を入れると、後で記録と照らし合わせられます。",
          ],
          table: {
            head: ["お客様のアドレス", "制作会社のアドレス（別のサービス）", "個人のGmail", "まず疑うこと"],
            rows: [
              ["届かない", "届かない", "届かない", "区間1〜2。送信の失敗、サーバーの制限、認証情報の期限切れ"],
              ["届かない", "届く", "届く", "サイトと同じドメインへの配達（次の章）、お客様側の検疫、宛先の間違い"],
              ["届く", "届く", "届かない、または迷惑メール", "SPF・DKIMの不足"],
              ["届く", "届く", "届く", "区間4〜5。振り分け、転送、見る人。条件で通知先が変わるフォームなら、その条件"],
              ["ときどき届く", "届く", "届く", "本文や添付による判定、送信数の上限。届いた分と届かない分の違いを並べる"],
            ],
            caption: "切り分けの出発点です。1回の試験で決めず、同じ結果が2回出るかを見てください。",
          },
        },
        {
          heading: "見落としやすい原因：サイトとメールが別のサーバーにある",
          paragraphs: [
            "「外部には届くのに、お客様の自社ドメインにだけ届かない」なら、最初にここを見ます。メールだけを Google Workspace や Microsoft 365 に移したお客様で起きやすい形です。",
            `サイトのサーバーに、そのドメインのメールを受け取る設定が残っていると、サーバーは外に送らず、自分の中の古い受信箱に配達します。cPanel の公式文書では、Local Mail Exchanger の設定について、サーバーはそのドメインのメールを常に受け付け、ローカルの受信箱に配達すると説明しています。外に送るのは Remote Mail Exchanger です（[cPanel](${SRC.cpanel})）。エックスサーバーの Google Workspace 用の手順にも、MXレコードを設定した後にサーバー側のメール機能を無効にする工程があり（[手順](${SRC.xserverG})）、そのドメインのメールアカウントなどをすべて削除するよう案内しています（[手順](${SRC.xserverMail})）。`,
            "ただし、古いメールアカウントは、調べ終わるまで消さないでください。届かなかった通知が、その中にたまっている可能性があるからです。サーバーの管理画面かウェブメールで中を見て、通知を書き出してから設定を変えます。",
            "MX・SPF・DMARCの現在の値は、次の3行で見られます（client.example をお客様のドメインに変える）。",
          ],
          code: DNS,
          after: [
            "1行目がメールの本当の行き先です。サイトのサーバーと違う会社を指しているなら、サーバー側の受信の設定が残っていないかを確かめます。",
          ],
        },
        {
          heading: "送信元と認証を直す：WordPressでの手順",
          list: [
            `送信元（From）を、サイトと同じドメインの実在するアドレスにする。Contact Form 7 の公式も、Fromには同じドメインのアドレスを使うよう勧めています（[公式](${SRC.cf7Best})）。WordPressの初期値は「wordpress@ドメイン」なので、そのアドレスが実在しないままのサイトもあります。`,
            `問い合わせた人のアドレスは、Fromではなく返信先（Reply-To）に入れる。Contact Form 7 なら「追加ヘッダー」に Reply-To: [your-email] と書く。設定画面の警告は書式の点検だけで、試験送信はしていません（[公式](${SRC.cf7Faq})）。警告が消えても、届く証拠にはなりません。`,
            `SPFに、サイトから送る経路を加える。Google Workspace の標準的なSPFは Google の分だけなので、サイトのサーバーや配信サービスから送るなら、その分の include を足す必要があります（[Google](${SRC.gForm})）。すでにSPFがあれば、新しい行を増やさず、いまの1行に加えます。`,
            `DKIMを、実際に送信するサービスの側で有効にする。Gmailの送信者ガイドラインは、個人のGmailあてのすべての送信者に、SPFかDKIMのどちらかを求めています（[Google](${SRC.gSender})）。エックスサーバーは、Gmailに送れないときの対処として、DKIMの設定と、SPFへのGmailの許可を挙げ、反映に数時間から最大24時間ほどかかるとしています（[エックスサーバー](${SRC.xserverGmail})）。`,
            "サーバーの標準の送信で安定しなければ、SMTPかAPIで認証して送るプラグインに切り替える。送信に使うアカウントは、制作会社の担当者個人のものにせず、お客様の会社で管理できるものにする。担当が変わった日に止まるのを防ぐためです。",
            `送信の失敗を記録に残す。WordPressには、送信の処理が失敗したときに動く wp_mail_failed というフックがあります（[WordPress](${SRC.wpFailed})）。下のコードは、子テーマではなく小さな自作プラグインに入れます。`,
          ],
          code: HOOK_JA,
          after: [
            "エラーの文には宛先のアドレスが入ることがあります。ログを見られる人と保存期間を決めておいてください。このフックで分かるのは送り出すまでの失敗だけで、受信側で止まったメールは記録されません。",
          ],
        },
        {
          heading: "受信側はお客様に見てもらう：頼み方と読み方",
          paragraphs: [
            "受信側の記録は、お客様の会社の管理者しか見られないことがほとんどです。「迷惑メールを見てください」だけでは、検疫や拒否を見落とします。送信元のアドレス、宛先、試験送信の時刻の3つを添えて、次のように頼みます。",
          ],
          table: {
            head: ["サービス", "見る場所", "読み方"],
            rows: [
              ["Google Workspace", `管理コンソール → レポート → メールログ検索（[Google](${SRC.els})）`, "550-5.7.26 とDMARCのポリシーを理由にした拒否が出たら、SPFの不足を疑う。結果が出ないなら、Googleまで来ていない可能性が高い"],
              ["Microsoft 365", `Exchange 管理センター → メールフロー → メッセージ追跡（[Microsoft](${SRC.msTrace})）`, "Quarantined は検疫、Filtered as spam は拒否かブロック、Failed は配達の失敗。検疫なら、管理者が中身を見て解放を判断する"],
              ["サーバー付属のメール", "サーバーの管理画面の迷惑メール設定とメールログ", "サーバー会社への問い合わせには、送信元・宛先・時刻・エラーの文を添える"],
            ],
          },
          after: [
            `Googleの公式ページは、原因はフォームそのものではなく、メールの送り方にあることが多いと説明しています（[Google](${SRC.gForm})）。また、送信者ガイドラインの対象は個人のGmailあてで、Google Workspace のアカウントあてには適用されないとしています（[よくある質問](${SRC.gSenderFaq})）。ただし、お客様のドメインが自分でDMARCの「拒否」を設定していれば、認証されていないフォームのメールは、自社の規則で拒否されることがあります。`,
            "急ぐときに、お客様側で送信元を「許可リスト」に入れる方法もあります。応急処置として使い、認証を直したら外してください。許可したままだと、そのアドレスを装ったメールまで通りやすくなります。",
          ],
        },
        {
          heading: "届かなかった問い合わせを救う",
          paragraphs: [
            "直した時点で終わりにすると、待っている人が残ります。次の順に探し、見つかったものを1つの一覧にまとめます。",
          ],
          list: [
            "フォームの保存記録。日時・名前・連絡先・内容がそろう。",
            "サイトのサーバーに残った古い受信箱。別サーバーの配達が原因なら、通知がそのまま残っている可能性がある。",
            "受信側の検疫と迷惑メール。",
            "自動返信の送信記録。内容は分からなくても、問い合わせた人のアドレスと時刻が分かることがある。",
            "アクセス解析とサーバーのアクセスログ。完了ページの表示や送信のイベントから、件数と時刻だけは推定できる。誰かは分からない。",
          ],
          after: [
            `公表された例では、石川県が参考になります。2022年3月24日のサーバー更新の後、受託した事業者の設定の誤りで、6月3日まで各部署の代表アドレスに問い合わせが届いていませんでした。対象は88の部署、717件です。県は、問い合わせた全員に経緯の説明とお詫びのメールを送り、各部署から内容に応じて返信するとしました（[石川県](${SRC.ishikawa})）。届かない期間が2か月あまり続いても、件数と相手が分かれば、全員に連絡できます。`,
            "お客様から送る文面は、短くて構いません。例：「○月○日にお問い合わせをいただいていましたが、当社の設定の不具合で確認が遅れました。申し訳ありません。ご用件がまだお済みでなければ、本日中にお返事します。お済みの場合は、ご返信は不要です。」全員の連絡先が分からないときは、期間を書いて再送をお願いするお知らせをサイトに出します。",
          ],
        },
        {
          heading: "役割の分担を先に決める",
          table: {
            head: ["作業", "制作会社", "お客様", "サーバー・メールの会社"],
            rows: [
              ["フォームの設定、保存、試験送信", "担当", "着信を見る", "—"],
              ["DNS（SPF・DKIM・MX）の変更", "案を作る。権限があれば作業", "承認する。ほかに使っている送信サービスを伝える", "値を示す"],
              ["受信側の記録と検疫", "見る場所と条件を伝える", "担当（管理者）", "技術的な質問に答える"],
              ["問い合わせた人への連絡", "一覧と文面の案を渡す", "担当", "—"],
              ["通知先の担当者の変更", "設定を変える", "退職・異動の前に知らせる", "—"],
            ],
          },
          after: [
            "DNSを変える前には、請求書の送付、予約システム、メールマガジンなど、同じドメインで送っているほかのサービスをお客様に聞きます。フォームを直すためにSPFを書き換えて、請求書が届かなくなっては困ります。変更前の値は必ず控えます。",
            "保守の契約には、調査が月額に含まれるか、受信側の調査は何時間までか、営業時間外の扱いはどうするかを書いておきます。時間の見積もり方は「[AI検索対策の作業時間の見積もり](/guide/agency-aeo-estimate-work-hours)」と同じ考え方が使えます。",
          ],
        },
        {
          heading: "お客様への報告書のひな形",
          paragraphs: [
            "原因の専門用語より、「いつからいつまで」「何件」「誰に連絡が必要か」を先に書きます。分からないことは、分からないと書きます。",
          ],
          code: REPORT_JA,
        },
        {
          heading: "上位の記事との違い",
          paragraphs: [
            `この記事を書く前に、同じテーマで上位に出る記事を、日本語8本、英語9本読みました。[WP Mail SMTP](${SRC.smtpGuideJa})は返ってきたエラーコードの読み方、[Gautam Khorana](${SRC.gautam})は Contact Form 7 の点検の順番、[Surmado](${SRC.surmado})は10分でできる試し方、[一創](${SRC.issoh})は公開前の7項目の確認が詳しく、設定を直す段階で役に立ちます。`,
            "一方で、すでに届かなかった問い合わせを探して相手に連絡する手順、制作会社とお客様の分担、報告書のひな形まで書いた記事は、17本の中にありませんでした。受信側の管理者向けの記録に触れたものも少数です。この記事は、その部分に重点を置いています。",
          ],
        },
        {
          heading: "再発を防ぐ：保守に入れる確認",
          table: {
            head: ["時期", "確認すること"],
            rows: [
              ["毎月", "試験送信を1件行い、お客様本人に受信箱で見てもらう。保存記録の件数と、お客様が受け取った件数を比べる"],
              ["更新・サーバー移転の当日", "試験送信。石川県の例も、サーバーの更新がきっかけだった"],
              ["メールの移行の前後", "サーバー側の受信の設定、SPF・DKIM、フォームの通知先"],
              ["お客様の人事異動のとき", "通知先、共有アドレスの見る人、自動返信に出ている担当者の名前"],
              ["半年に1回", "保存した問い合わせの整理。個人情報なので、残す期間と見られる人を決めておく"],
            ],
          },
          after: [
            "件数の比較がいちばん効きます。試験送信だけでは、「ときどき届かない」を見つけられないからです。保存記録が12件で、お客様の受信箱に10件なら、その月のうちに2件を救えます。",
            "サイトを作り直すときの引き継ぎは「[サイトリニューアルとAI検索](/guide/site-renewal-ai-search)」に、フォームを操作しやすくする方法は「[AIエージェントが操作できるサイトの作り方](/guide/ai-agent-ready-website)」にまとめています。",
          ],
        },
        {
          heading: "AIが案内する連絡先も、届くかを確かめる",
          paragraphs: [
            "AIの回答で会社を知った人は、フォームを開かずに、回答や地図に出ているメールアドレスや電話番号へ直接連絡することもあります。フォームを直したら、サイトの本文、構造化データ、llms.txt、地図の登録に出ているアドレスにも1通ずつ送り、届くかを見てください。使っていない info@ が残っていることがあります。外部の登録情報の直し方は「[AIに間違った情報が出るときの直し方](/guide/fix-business-listings-ai-search)」にあります。",
            `[Nurevo AEO](${WP_ORG})（無料のWordPressプラグイン）は、事業者の情報を構造化データと llms.txt に出します。WordPressの管理者のメールアドレスを、事業者のメールアドレスとして使うことはありません。入力した値も上書きしません。そのため、載せるアドレスは設定画面で自分で確かめる必要があります。試験送信、着信の確認、問い合わせの保存はしないので、この記事の作業の代わりにはなりません。`,
          ],
        },
        {
          heading: "作業のチェックリスト",
          list: [
            "設定を変える前に、最後に届いた日時と、その前後の変更を聞いた。",
            "保存記録を見て、未対応の問い合わせをすぐにお客様に渡した。",
            "受信側の記録（30日・90日などの期限がある）を先に検索してもらった。",
            "宛先を変えた試験送信を2回行い、止まった区間を絞った。",
            "MXの行き先と、サイトのサーバーに残った受信の設定を確かめた。",
            "古い受信箱の中身を書き出してから、設定を変えた。",
            "Fromを自社ドメインの実在するアドレスに、問い合わせた人をReply-Toにした。",
            "ほかの送信サービスを確かめ、変更前のDNSの値を控えた。",
            "お客様本人が、自分の受信箱で着信を確認した。",
            "届かなかった期間の人の一覧と、連絡の文面を渡した。",
            "報告書を送り、毎月の確認を保守の予定に入れた。",
          ],
        },
      ],
      faqs: [
        { q: "SMTPのプラグインを入れれば直りますか？", a: "送信の認証が原因なら直ることが多いですが、すべてではありません。宛先の間違い、サイトのサーバーに残った受信の設定、お客様側の検疫や振り分けは、送信の方法を変えても残ることがあります。先に試験送信で区間を絞ってください。" },
        { q: "送信ログに「成功」と出ているのに届きません。", a: "WordPressの側の「成功」は、次の送信の仕組みに渡せたという意味で、相手が受け取ったことは示しません。送信時刻と宛先を控え、受信側のメールログ検索やメッセージ追跡で同じメールを探します。" },
        { q: "自動返信は届くのに、会社への通知だけが届かないのはなぜですか？", a: "宛先と送信元の組み合わせが違うためです。通知は自社ドメインから自社ドメインへ送る形になりやすく、サーバー内の配達や、なりすましの判定で止まることがあります。サイトとメールのサーバーが別なら、サーバー側の受信の設定から確かめます。" },
        { q: "保存機能がなかった期間の問い合わせは、取り戻せますか？", a: "フォームからは取り戻せないことがあります。古い受信箱、検疫、迷惑メール、自動返信の送信記録を順に見てください。それでも分からなければ、期間を示して再送をお願いするお知らせをサイトに出すかを、お客様と決めます。" },
        { q: "通知先を個人のGmailに変えて、しのいでもよいですか？", a: "数日の応急処置にとどめてください。個人のアカウントに顧客の情報がたまり、担当者が辞めたときに引き継げません。個人のGmailあてには送信者ガイドラインも適用されるので、認証が足りなければ、そこでも止まります。" },
        { q: "問い合わせた人に、届いていなかったことを伝えるべきですか？", a: "最後に決めるのはお客様ですが、返信が遅れた理由を短く伝えて対応するほうが、黙って遅れて返信するより誤解が少なくなります。内容に個人情報や契約上の期限が含まれる場合の法的な扱いは、専門家に確かめてください。" },
        { q: "問い合わせの内容を、AIに貼り付けて原因を調べてもよいですか？", a: "問い合わせた人の名前や連絡先、本文は貼り付けないでください。エラーの文やヘッダーを調べるときも、アドレスを架空のものに置き換えます。AIの説明は、受信側の記録と照らし合わせてから使います。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "連絡先が届くことを確かめたら、AIがサイトを読めるかも見る",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。メールの着信は調べないので、この記事の手順で別に確かめてください。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "Google、Gmail、Google Workspace、Microsoft 365、Exchange、cPanel、エックスサーバー、WordPress、Contact Form 7、Flamingo、WPForms、WP Mail SMTP、Surmado は、それぞれの権利者の商標または名称です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Client Not Getting Contact Form Emails? Agency Guide | Nurevo",
      description: "A step-by-step guide for agencies: find where form notifications stop, save the logs that expire, recover missed enquiries and report it to the client.",
      h1: "Client not receiving contact form emails? How agencies find the cause and recover missed enquiries",
      lead: "Secure the evidence before you change any settings. Look for stored form entries first, and pass on every enquiry nobody has answered. Then work out which of five stages lost the email: the site, the sending server, the receiving server, the inbox or the person. Test sends to different addresses and the receiving side's logs will narrow it down. The job is finished when the client has seen a test arrive in their own inbox and the people who were missed have been contacted.",
      intro: [
        "Written 17 December 2026 (JST), for agencies and freelancers who maintain WordPress sites for clients. We checked each service's behaviour on its official pages the same day. Screens and retention periods change, so look again before you rely on them.",
        "Why is email covered on a site about AI search? Because lost email distorts the result. If someone finds your client through an AI answer and their enquiry never arrives, it looks as though the AI search work did nothing. We found no primary source saying that fixing form email makes a site appear more often in AI answers, and those answers vary by day and by wording.",
      ],
      sections: [
        {
          heading: "The first 15 minutes: save what will disappear",
          paragraphs: [
            "The tempting first move is to install an SMTP plugin. Change the settings first, though, and you may never learn when the problem began or what caused it. Start with the records that expire.",
          ],
          list: [
            "Ask the client three things: when the last notification arrived, what changed around that time, and which service receives their mail (Google Workspace, Microsoft 365, the web host's own mailboxes).",
            "Open the form's stored entries and look for anything sent after that last notification. Export it and hand it over at once. Replying to people who are waiting comes before finding the cause.",
            `Have the client search the receiving side. Email Log Search in Google Workspace covers the past 30 days in a normal search; for anything older you need the recipient's full address and the message ID ([Google](${SRC.els})). Message trace in Microsoft 365 returns results immediately for messages under 10 days old, and the data is kept for 90 days ([Microsoft](${SRC.msFaq})).`,
            "Save the server's mail log and error log the same day. Retention depends on the host and the plan.",
            "Agree whether to show a phone number or another contact route beside the form until it is fixed. Enquiries keep coming in the meantime.",
          ],
        },
        {
          heading: "Five stages where a notification can stop",
          table: {
            head: ["Stage", "Typical causes", "Where to look"],
            rows: [
              ["1. The site (form)", "Submission error, notification switched off, mistyped recipient, address of someone who has left", "Stored entries and the form's mail settings"],
              ["2. Sending server", "Failed authentication, sending limits, delivery inside the same server", "Send log, server mail log"],
              ["3. Receiving server", "Rejected as spoofing, quarantined", "Email Log Search (Google Workspace), message trace (Microsoft 365)"],
              ["4. Inbox", "Spam folder, filter rules, forwarding", "The client's own screen"],
              ["5. The person", "Nobody watches the mailbox, or everyone assumes a colleague replied", "A conversation with the client"],
            ],
          },
          after: [
            `A "message sent" screen only covers part of stage 1. WordPress documents that when its mail function, wp_mail(), returns true, that does not automatically mean the recipient received the email ([WordPress](${SRC.wpMail})).`,
            `An auto-reply proves little either, because it goes to a different address by a different route. At Nihon University in Japan, some enquiries were not received between 1 and 26 July 2024, yet the auto-replies went out ([ScanNetSecurity, in Japanese](${SRC.nihon})). At the manufacturer Yuken Kogyo, the company's own security system misjudged the address that sent form notifications, and they failed from 22 May to 4 June 2026 ([ScanNetSecurity, in Japanese](${SRC.yuken})). Looking only at the website would not have revealed that second problem.`,
          ],
        },
        {
          heading: "Whether entries were stored depends on the form plugin",
          list: [
            `Contact Form 7 does not store submitted messages anywhere. Flamingo, a free plugin by the same author, saves form messages to the database ([official guide](${SRC.cf7Flamingo})). It cannot bring back messages from before it was installed. The guide does not say what happens when the email itself fails, so test that once on a staging copy when you install it.`,
            `WPForms Lite does not save entries to the WordPress database. Turning on Lite Connect creates an off-site backup, but only of entries sent after that point. Each is kept for one year, and restoring them to WordPress needs a paid licence ([official guide](${SRC.liteConnect})).`,
            "For other forms, look for a screen called Entries or Submissions, and confirm that the edition your client uses does store them.",
          ],
          after: [
            "If the entry is there, the form accepted it. If storage was on and the entry is missing, the submission itself failed: suspect the CAPTCHA, validation, caching or a recent update. If storage was never on, you cannot tell yet, and the test sends below will have to answer it.",
          ],
        },
        {
          heading: "Narrow it down with test sends to different addresses",
          paragraphs: [
            "Tell the client when you will test. Then send one message at a time from the same form, changing only the notification address. If you cannot touch the live recipient, build a copy of the form on an unlisted page. Put the sending time in the subject so you can match it to the logs later.",
          ],
          table: {
            head: ["Client's address", "Agency address (other provider)", "Personal Gmail", "Suspect first"],
            rows: [
              ["No", "No", "No", "Stages 1 and 2: failed sends, host limits, expired credentials"],
              ["No", "Yes", "Yes", "Delivery to the site's own domain (next section), client-side quarantine, wrong address"],
              ["Yes", "Yes", "No, or in spam", "Missing SPF or DKIM"],
              ["Yes", "Yes", "Yes", "Stages 4 and 5: filters, forwarding, who is watching. Also any conditional routing in the form"],
              ["Sometimes", "Yes", "Yes", "Content or attachment filtering, sending limits. Compare what arrived with what did not"],
            ],
            caption: "A starting point, not a verdict. See the same result twice before you act on it.",
          },
        },
        {
          heading: "The cause people miss: website and mailboxes on different servers",
          paragraphs: [
            "If mail reaches outside addresses but not the client's own domain, look here first. It tends to affect clients who moved only their email to Google Workspace or Microsoft 365.",
            `If the web server is still set to receive mail for the domain, it never sends the notification out. It drops it into an old mailbox on the same machine. cPanel's documentation says that under Local Mail Exchanger the server always accepts mail for the domain and delivers it to the local mailbox, while Remote Mail Exchanger sends it on to the lowest-numbered mail exchanger ([cPanel](${SRC.cpanel})). Practical 365 described the same trap for Exchange users back in 2016 ([article](${SRC.practical})).`,
            "Do not delete those old mailboxes until you have finished. The missing notifications may be sitting in them. Open them through the hosting panel or webmail, export what you find, and only then change the routing.",
            "These three commands show the current MX, SPF and DMARC records. Replace client.example with the client's domain.",
          ],
          code: DNS,
          after: [
            "The first line is where the domain's mail really goes. If it names a different company from the web host, check whether the web host is still accepting mail for that domain.",
          ],
        },
        {
          heading: "Fix the sender and the authentication in WordPress",
          list: [
            `Set From to a real address on the site's own domain. Contact Form 7 gives the same advice ([official guide](${SRC.cf7Best})). WordPress defaults to wordpress@ plus the domain, and on many sites nobody has created that mailbox.`,
            `Put the visitor's address in Reply-To, never in From. In Contact Form 7, add Reply-To: [your-email] to Additional headers. The plugin's configuration warnings are a syntax check and send no test mail ([official FAQ](${SRC.cf7Faq})), so a clean screen does not prove delivery.`,
            `Add the site's sending route to SPF. The default record for Google Workspace lists only Google, so a web server or mail service that sends for the domain needs its own include ([Google](${SRC.gForm})). Extend the existing record; do not add a second one.`,
            `Turn on DKIM at the service that actually sends the mail. Gmail's guidelines ask every sender to personal Gmail accounts for SPF or DKIM ([Google](${SRC.gSender})).`,
            "If the host's default mail stays unreliable, switch to a plugin that sends through authenticated SMTP or an API. Use an account the client's company controls, not one belonging to a person at your agency, or the form will stop on the day that person leaves.",
            `Record failures. WordPress fires a hook called wp_mail_failed when sending throws an error ([WordPress](${SRC.wpFailed})). Put the code below in a small custom plugin, not in the theme.`,
          ],
          code: HOOK_EN,
          after: [
            "Error messages can contain recipient addresses, so decide who may read the log and how long it is kept. The hook only sees failures up to the point of sending. It will not record mail that the receiving side blocked.",
          ],
        },
        {
          heading: "Ask the client to check the receiving side, precisely",
          paragraphs: [
            "Usually only the client's administrator can see these logs. \"Please check your spam folder\" will miss quarantined and rejected mail. Send three facts (the From address, the recipient and the exact time of your test) and say where to look.",
          ],
          table: {
            head: ["Service", "Where to look", "How to read it"],
            rows: [
              ["Google Workspace", `Admin console > Reporting > Email Log Search ([Google](${SRC.els}))`, "A 550-5.7.26 rejection that mentions the domain's DMARC policy points to a gap in SPF. No result at all suggests the message never reached Google"],
              ["Microsoft 365", `Exchange admin center > Mail flow > Message trace ([Microsoft](${SRC.msTrace}))`, "Quarantined means held. Filtered as spam means rejected or blocked. Failed means not delivered. An administrator should look at a quarantined message before releasing it"],
              ["Mailboxes at the web host", "Spam settings and mail log in the hosting panel", "When you contact support, include the sender, recipient, time and error text"],
            ],
          },
          after: [
            `Google's own page says the form is usually not the cause; the way the message is sent is ([Google](${SRC.gForm})). It also says its sender guidelines apply to personal Gmail accounts, not to mail sent to Google Workspace accounts ([FAQ](${SRC.gSenderFaq})). Even so, a client whose domain publishes a DMARC policy of reject can end up rejecting its own unauthenticated form mail.`,
            "Adding the sender to an allow list on the client's side can help for a day or two. Remove it once authentication works, because it also lets through mail that imitates that address.",
          ],
        },
        {
          heading: "Recover the enquiries that were missed",
          paragraphs: [
            "If you stop at the repair, people are still waiting for a reply. Search in this order and put everything into one list.",
          ],
          list: [
            "Stored form entries: date, name, contact details and message in one place.",
            "Old mailboxes on the web server. If local delivery was the cause, the notifications may still be there.",
            "Quarantine and spam on the receiving side.",
            "The send log for auto-replies. It may not show the message, but it can show the person's address and the time.",
            "Analytics and server access logs. Thank-you page views or form events give you an estimate of the number and times, not the names.",
          ],
          after: [
            `A published case from Japan shows what good recovery looks like. After a server update on 24 March 2022, a contractor's configuration error stopped enquiries from reaching departments of Ishikawa Prefecture until 3 June. It affected 88 departments and 717 enquiries. The prefecture emailed every person who had written, explained what happened and apologised, and said each department would reply to them ([notice, in Japanese](${SRC.ishikawa})). Even after more than two months, everyone could be contacted because the senders were known.`,
            "The client's message can be short. For example: \"You wrote to us on [date]. A fault in our settings meant we did not see it until today, and we are sorry. If you still need help, we will reply today. If it is already sorted, there is no need to answer.\" If you cannot identify everyone, post a notice on the site that gives the dates and asks people to write again.",
          ],
        },
        {
          heading: "Agree who does what",
          table: {
            head: ["Task", "Agency", "Client", "Web or mail host"],
            rows: [
              ["Form settings, storage, test sends", "Does it", "Confirms arrival", "-"],
              ["DNS changes (SPF, DKIM, MX)", "Drafts them; applies them if it has access", "Approves, and lists every other service that sends mail", "Supplies the values"],
              ["Receiving-side logs and quarantine", "Says where to look and for what", "Does it (administrator)", "Answers technical questions"],
              ["Contacting the people who were missed", "Supplies the list and draft text", "Does it", "-"],
              ["Changing who gets notifications", "Updates the setting", "Gives notice before someone leaves", "-"],
            ],
          },
          after: [
            "Before touching DNS, ask what else sends mail from the domain: invoicing, bookings, newsletters. You do not want to repair a form and break the invoices. Keep a copy of the old values.",
            "In the maintenance contract, state whether this investigation is included, how many hours of receiving-side help it covers, and what happens outside office hours. The method in [estimating hours for AI search work](/guide/agency-aeo-estimate-work-hours) works here too.",
          ],
        },
        {
          heading: "A report template for the client",
          paragraphs: [
            "Lead with the dates, the number of enquiries and who needs a call. Technical causes come later. Where you do not know something, say so.",
          ],
          code: REPORT_EN,
        },
        {
          heading: "How this differs from the top-ranking articles",
          paragraphs: [
            `Before writing, we read 17 ranking articles on this problem, nine in English and eight in Japanese. Several are strong on the repair itself. [DreamHost](${SRC.dreamhost}) explains common SMTP rejection errors, [GTStudios](${SRC.gtstu}) tells you to check stored submissions first, [NameSilo](${SRC.namesilo}) lists what to send your host, and [WP Mail SMTP](${SRC.smtpGuide}) goes through bounce codes.`,
            "None of the 17 covers how to find enquiries already lost and contact the senders, how to split the work between agency and client, or how to report it. Few mention the administrator logs on the receiving side. Those are the parts this guide concentrates on.",
          ],
        },
        {
          heading: "Prevent a repeat: what to add to maintenance",
          table: {
            head: ["When", "What to check"],
            rows: [
              ["Every month", "Send one test and have the client see it in their own inbox. Compare the number of stored entries with the number the client received"],
              ["On the day of an update or server move", "Send a test. The Ishikawa case also began with a server update"],
              ["Before and after an email migration", "Mail routing on the web server, SPF and DKIM, the form's recipient"],
              ["When the client's staff change", "Recipients, who watches shared mailboxes, names shown in auto-replies"],
              ["Every six months", "Tidy stored enquiries. They are personal data, so set a retention period and limit access"],
            ],
          },
          after: [
            "Comparing the two counts is the most useful item, because a single test will not reveal mail that only fails sometimes. If 12 entries were stored and the client received 10, you can still rescue two enquiries that month.",
            "For handover during a rebuild, see [site renewals and AI search](/guide/site-renewal-ai-search). For forms that are easier to complete, see [making a website usable by AI agents](/guide/ai-agent-ready-website).",
          ],
        },
        {
          heading: "Test the contact details AI gives out, too",
          paragraphs: [
            "Someone who finds a business in an AI answer may skip the form and use the email address or phone number shown there or on a map. Once the form works, write to every address that appears in the page text, the structured data, llms.txt and map listings. An unused info@ address often survives somewhere. [Fixing wrong business information in AI answers](/guide/fix-business-listings-ai-search) covers outside listings.",
            `[Nurevo AEO](${WP_ORG}), a free WordPress plugin, publishes business details as structured data and llms.txt. It never uses the WordPress administrator's email as the business email, and it does not overwrite what you typed, so check the address in its settings yourself. It does not send test mail, confirm delivery or store enquiries, and it does not replace the steps in this guide.`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Before changing settings, you asked when the last notification arrived and what changed around then.",
            "You checked stored entries and passed on unanswered enquiries straight away.",
            "The client searched the receiving-side logs before they expired (30 or 90 days).",
            "You sent tests to different addresses, twice, and identified the stage.",
            "You checked where MX points and whether the web server still accepts mail for the domain.",
            "You exported old mailboxes before changing the routing.",
            "From is a real address on the site's domain, and the visitor is in Reply-To.",
            "You listed other services that send mail and saved the old DNS values.",
            "The client saw the test arrive in their own inbox.",
            "The client has the list of missed people and a draft message.",
            "The report is sent, and the monthly check is in the maintenance calendar.",
          ],
        },
      ],
      faqs: [
        { q: "Will an SMTP plugin fix it?", a: "Often, if authentication is the cause. It may not help with a mistyped recipient, mail routing left over on the web server, or quarantine and filters on the client's side. Find the stage with test sends first." },
        { q: "The log says sent, but nothing arrived. Why?", a: "On the WordPress side, sent means the message was handed to the next system. It does not show that anyone received it. Note the time and recipient, then look for the same message in Email Log Search or message trace." },
        { q: "Why do auto-replies arrive when notifications do not?", a: "They use different addresses. A notification often goes from the client's domain to the same domain, so it can be caught by local delivery on the web server or by spoofing checks. If the website and mailboxes are on different servers, check mail routing first." },
        { q: "Can we recover enquiries if nothing was stored?", a: "Not always. Check old mailboxes, quarantine, spam and the auto-reply log in that order. If that fails, decide with the client whether to post a notice that gives the dates and asks people to write again." },
        { q: "Can we send notifications to a personal Gmail account for now?", a: "Only for a few days. Customer details build up in one person's private account and cannot be handed over when they leave. Gmail's sender guidelines also apply to personal accounts, so unauthenticated mail can fail there as well." },
        { q: "Should the client tell people their enquiry was missed?", a: "That is the client's decision, but a short explanation with the reply usually causes less confusion than a late answer with none. If the enquiry involved sensitive data or a contractual deadline, ask a legal professional." },
        { q: "Can we paste an enquiry into an AI assistant to find the cause?", a: "Leave out names, contact details and the message. If you paste error text or headers, replace real addresses with invented ones. Check what the assistant says against the receiving-side log before acting." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Once the contact details work, see whether AI can read the site",
        body: "The free check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access. It does not test email delivery, so use the steps in this guide for that.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: PARTNER },
      },
      footnote: "Google, Gmail, Google Workspace, Microsoft 365, Exchange, cPanel, WordPress, Contact Form 7, Flamingo, WPForms, WP Mail SMTP, DreamHost, NameSilo, GTStudios and Practical 365 are trademarks or names of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
