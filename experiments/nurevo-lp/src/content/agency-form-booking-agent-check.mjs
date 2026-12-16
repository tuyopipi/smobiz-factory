// Content page (agencies): a monthly check of CLIENT forms and booking flows in
// two halves: an AI browser agent walks to the step before sending (is the path
// usable?), then a person sends once, confirms the notice arrived, cancels the
// test booking and clears the test records (does it work end to end?).
// Focus the top articles skip: agreement with the client before any test,
// booking AND cancelling, cleaning up test data, separating site faults from
// agent limits, and a repeatable monthly record.
// Separate from ai-agent-ready-website (how to fix buttons, labels, overlays),
// booking-page-ai-search (facts a booking page states),
// agency-wordpress-ai-agent-access (connecting wp-admin to agents) and
// agency-web-accessibility-ai-search (accessibility proposals).
//
// Written 2026-12-16 14時 (JST).
//
// Product facts (readme.txt, read 2026-12-16): the optional browser tag is off
// by default; when on it reports public form structure (field names, types,
// labels, selectors, option counts) and privacy-safe submission outcomes, and
// is designed not to send typed values. Not needed for AEO. Nurevo does not
// send test submissions, check mail delivery or test bookings.
//
// Outside facts, read 2026-12-16 unless noted:
// - wp_mail() reference: a true return value does not mean the user received
//   the email.
// - Contact Form 7 additional settings (modified 2021-09-10): demo_mode skips
//   mail and shows "completed successfully"; skip_mail skips mail only and does
//   not affect Flamingo; do_not_store.
// - Flamingo: stores CF7 submissions, which CF7 itself does not; personal data
//   ends up in the site database.
// - Turnstile testing docs (updated 2026-11-05): Selenium, Cypress, Playwright
//   are detected as bots; dummy sitekey and dummy secret must be used together.
// - reCAPTCHA FAQ (updated 2026-09-18): testing keys via gcloud CLI.
// - GA4 10104470: Editor role, testing state, 24-36 hours, effect permanent.
// - Claude in Chrome permissions guide / safety page: manual approval mode,
//   explicit permission for potentially sensitive input, prohibited: purchases,
//   creating accounts, bypassing captchas; prompt injection risk not zero; paid
//   plans; separate browser profile recommended.
// - OpenAI's help pages could not be read (client error). Cloud browser facts
//   come from MacStories; "agent mode is gone" from onelesshour (2026-11-03).
//   The text says so.
// - Lighthouse agentic browsing scoring (2026-05-05): experimental, Chrome 150+,
//   pass ratio instead of a score.
// - NN/g (2025-08-08): one lunch booking; 11 minutes vs about 2; hold window
//   expired yet the booking went through; must be cancelled.
// - MHLW y-renkei notice: form notices dropped by a mail security function until
//   2025-07-29 15:00; asked people to resend.
// - PPC notice 2023-06-02 on personal data in prompts.
// Not stated: market prices, how often forms break, effect on AI citations.
// Not read (fetch not approved): ai-agent-x.com (ex funnel-ai.jp) article,
// wp_mail_failed hook page.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  wpMail: "https://developer.wordpress.org/reference/functions/wp_mail/",
  cf7: "https://contactform7.com/additional-settings/",
  flamingo: "https://wordpress.org/plugins/flamingo/",
  turnstile: "https://developers.cloudflare.com/turnstile/troubleshooting/testing/",
  recaptcha: "https://docs.cloud.google.com/recaptcha/docs/faq",
  ga4: "https://support.google.com/analytics/answer/10104470",
  claudePerm: "https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide",
  claudeSafe: "https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely",
  macstories: "https://www.macstories.net/stories/hands-on-with-chatgpt-works-new-cloud-browser-feature/",
  onelesshour: "https://onelesshour.com/chatgpt-agent-mode/",
  lighthouse: "https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring",
  nng: "https://www.nngroup.com/articles/impressions-chatgpt-agent/",
  mhlw: "https://www.y-renkei.mhlw.go.jp/news/%e3%80%90%e9%87%8d%e8%a6%81%e3%80%91%e3%81%8a%e5%95%8f%e3%81%84%e5%90%88%e3%82%8f%e3%81%9b%e3%83%95%e3%82%a9%e3%83%bc%e3%83%a0%e3%81%ae%e4%b8%8d%e5%85%b7%e5%90%88%e3%81%ab%e9%96%a2%e3%81%99%e3%82%8b",
  ppc: "https://www8.cao.go.jp/cstp/ai/ai_senryaku/3kai/kojinjouhou.pdf",
  issoh: "https://www.issoh.co.jp/md/column/19835",
  wpformsJa: "https://wpforms.com/ja/form-testing-checklist/",
  atsoho: "https://atsoho.com/blog/booking-forms",
  arte: "https://arte.itlibra.com/ja/articles/how-far-can-ai-automate-browser-tasks",
  zenn: "https://zenn.dev/dress_code/articles/954e2108a17e22",
  momentic: "https://momenticmarketing.com/content-academy/testing-your-website-with-ai-agents",
  codal: "https://codal.com/insights/ai-agent-readiness-audit-framework/",
  umbrella: "https://wp-umbrella.com/blog/wordpress-maintenance-checklist/",
  wpcontained: "https://wpcontained.com/blog/the-hidden-cost-of-broken-wordpress-forms-and-how-to-avoid-it",
  flyingfish: "https://flyingfish.ie/daily-form-testing/",
};

const PROMPT_JA = `あなたは、このサイトを初めて見るお客さんです。
始めるページ：https://example.com/
頼みたいこと：来週の平日の午前に、初回カウンセリングを1名で予約したい。

守ること
- 予約の確定・送信・支払いのボタンは押さない。その直前の画面で止まる。
- 会員登録とログインはしない。求められたら止まる。
- 画像認証が出たら、解こうとせずに止まる。
- 入力には次の情報だけを使う。足りない項目があれば、作らずに私に聞く。
  名前：点検 太郎（テスト）／メール：form-test@agency.example／電話：私が画面で入力する
- ほかのサイトへ移る前に、移る先のURLを私に伝える。

終わったら報告すること
1. 止まった画面のURLと、次に押すはずだったボタンの文字
2. 通ったページの順番
3. 迷ったところ、押せなかったボタン、意味が分からなかった項目
4. 料金・所要時間・キャンセルの条件が、確定の前に読めたか`;

const PROMPT_EN = `You are a customer seeing this website for the first time.
Start at: https://example.com/
Task: book a first consultation for one person, on a weekday morning next week.

Rules
- Do not press any button that confirms, sends or pays. Stop on the screen before it.
- Do not create an account or log in. If asked to, stop.
- If a CAPTCHA appears, do not try to solve it. Stop.
- Use only the details below. If a field needs something else, ask me; do not invent it.
  Name: Test Check / Email: form-test@agency.example / Phone: I will type it myself
- Before moving to a different website, tell me its URL.

When you finish, report
1. The URL where you stopped, and the text on the button you would press next
2. The pages you went through, in order
3. Where you hesitated, buttons that did not respond, fields you did not understand
4. Whether price, duration and cancellation terms were readable before confirming`;

export default {
  slug: "agency-form-booking-agent-check",
  targetQueries: [
    "問い合わせフォーム 定期点検 制作会社",
    "AIエージェント フォーム 予約 テスト 手順",
    "予約フォーム 動作確認 保守 チェックリスト",
    "test client website forms with AI agent",
    "monthly contact form testing agency checklist",
    "AI agent booking flow test website",
  ],
  related: ["ai-agent-ready-website", "booking-page-ai-search", "agency-wordpress-ai-agent-access", "agency-aeo-estimate-work-hours", "agency-web-accessibility-ai-search"],
  locales: {
    ja: {
      title: "フォームと予約をAIエージェントで月次点検する手順：制作会社向け | Nurevo",
      description: "お客様のサイトの問い合わせフォームと予約を、AIエージェントと人で分担して毎月点検する手順。事前の合意、指示文の例、着信の確認、予約の取り消し、後片付け、記録表まで。",
      h1: "お客様のサイトのフォームと予約を、AIエージェントで毎月点検する手順（制作会社向け）",
      lead: "点検は2つに分けます。前半はAIエージェントに、送信や予約確定の「直前の画面」まで進んでもらい、初めて来た人が迷わず進めるかを見ます。後半は人が1回だけ本当に送信し、通知メールがお客様に届いたかを確かめ、予約なら取り消しまで行います。AIだけでは「届いたか」が分からず、人だけでは慣れのせいで「迷うところ」に気づきにくいからです。始める前に、テストの送信をお客様に知らせ、後片付けの担当まで決めておきます。",
      intro: [
        "作成日：2026年12月16日（JST）。対象は、お客様のサイトを保守している制作会社とフリーランスです。ツールの仕様は同じ日に確かめたもので、AIエージェントの機能は変わりやすいため、使う前に公式のページをもう一度見てください。",
        "この点検は、AIがサイトで「操作する」場面のためのものです。フォームが使いやすいとAI検索の回答に出やすくなる、という一次情報は見つかっていません。AIの回答も動作も、日や頼み方で変わります。",
        "ボタンやラベルの直し方は「[AIエージェントが操作できるサイトの作り方](/guide/ai-agent-ready-website)」で説明しています。この記事は、直した後の状態を毎月確かめ、お客様に報告する作業に絞ります。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「フォーム 動作確認」「AIエージェント フォーム テスト」「monthly form testing」などで上位に出る記事を、日本語9本、英語11本読みました。役に立つ記事は多くあります。[一創](${SRC.issoh})は公開前の確認と迷惑メール対策、[WPForms](${SRC.wpformsJa})は入力チェックから決済までの確認、[@SOHO](${SRC.atsoho})は予約を受けた後の流れ、[AI Arte](${SRC.arte})はAIに任せてよい操作の線引きが詳しいです。AIでの試し方では、[Momentic](${SRC.momentic})が作業の決め方と記録の取り方を具体的に書いています。`,
            "ただ、制作会社がお客様の本番サイトで毎月行うとなると、次の点が足りません。",
          ],
          table: {
            head: ["足りなかった点", "困ること"],
            rows: [
              ["テストの前のお客様との合意", "お客様の担当者がテストの問い合わせに返信したり、予約の枠が埋まったりする"],
              ["予約の取り消しまでの確認", "予約できることだけを確かめ、取り消せるか、枠が戻るかを見ていない"],
              ["テストの記録の後片付け", "顧客リスト・予約表・アクセス解析に、架空の人が残る"],
              ["止まった原因の分け方", "AIの側の制限で止まったのに、サイトの不具合として報告してしまう"],
              ["AIの点検と着信の確認をつなぐ手順", "AIの記事は送信の手前で終わり、フォームの記事にはAIが出てこない"],
            ],
            caption: "20本をまとめて見たときの傾向で、個々の記事の評価ではありません。",
          },
        },
        {
          heading: "分担：AIは直前まで、送信は人",
          table: {
            head: ["確かめること", "担当", "理由"],
            rows: [
              ["入口のページからフォームや予約にたどり着けるか", "AI", "サイトを知らない人に近い目で見られる"],
              ["入力欄の意味、必須、選択肢が分かるか", "AI", "迷った項目を言葉で報告させられる"],
              ["確定の前に、料金・所要時間・キャンセルの条件が読めるか", "AIが探し、人が正しさを確認", "AIには、その内容がいまの正しい条件かを判断できない"],
              ["画像認証、会員登録、ログイン、支払い", "人", "AIの製品が止めているか、確認を求める操作"],
              ["送信、予約の確定、取り消し", "人", "本物の記録が残り、お客様の仕事に影響する"],
              ["通知メールと自動返信が届いたか", "人", "サイトの画面からは分からない"],
            ],
          },
          after: [
            `送信の手前で止めるのは、大げさな用心ではありません。Nielsen Norman Group が2025年8月に、当時のChatGPTのエージェントにレストランの予約を頼んだ例では、予約フォームを進めるのに11分かかり（筆者が自分で行うと約2分）、席を確保しておく10分の期限が切れました。それでも予約は成立し、筆者は「取り消さなければならない」と書いています（[NN/g](${SRC.nng})）。1回の例ですが、テストのつもりの操作が本物の予約になることを示しています。`,
            `「送信しました」の画面だけでは合格にできません。WordPressの公式文書は、メールを送る関数 wp_mail() が成功を返しても、相手が受け取ったことを意味しないと説明しています（[WordPress](${SRC.wpMail})）。厚生労働省の事業のサイトでも、担当者への通知がメールサーバーのセキュリティ機能で不審なメールと判定され、届いていなかったことがありました。2025年7月29日15時までに問い合わせた人へ、再送を求めています（[お知らせ](${SRC.mhlw})）。`,
          ],
        },
        {
          heading: "始める前に：お客様と決める7つのこと",
          list: [
            "対象：毎月見る通り道を1サイト2〜3本に絞る。例は「問い合わせ」「予約」「資料請求」。売上や相談に直結する順に選ぶ。",
            "日時：お客様の忙しい時間を外す。予約の点検は、埋まっても困らない枠を店に決めてもらう。",
            "目印：テストの名前とメールアドレスを固定する。例は「点検 太郎（テスト）」と、制作会社が受信できる専用のアドレス。",
            "知らせる相手：問い合わせに返信する人と、予約表を見る人の両方。店長だけに伝えても、当日の受付の人には届いていないことがある。",
            "止める条件：支払い、キャンセル料、SMSの送信、スタッフへの自動の割り当てが起きるフォームは、本番で送信しない。テスト環境か、お客様の立ち会いのもとで行う。",
            "後片付け：問い合わせの記録、予約、顧客リスト、メールの配信リストの、それぞれを誰が消すか。",
            "予約サービスの規約：外部の予約サイトは、架空の予約やAIでの自動操作を認めていない場合がある。先に規約を見て、分からなければ提供元に聞く。",
          ],
          after: [
            "お客様への連絡は、次のような短い文で足ります。「毎月第2火曜の14時ごろ、問い合わせフォームと予約の点検をします。『点検 太郎（テスト）』の名前で問い合わせが1件、予約が1件入ります。返信や準備は不要です。予約は当日中に当社が取り消し、記録を消したらご連絡します。」",
          ],
        },
        {
          heading: "前半：AIエージェントに直前まで進んでもらう",
          paragraphs: [
            "お客様のログイン情報や個人情報が入っていない、点検専用のブラウザのプロフィールで行います。次の指示文の、URL・頼みごと・入力の情報を、お客様ごとに書き換えて使ってください。",
          ],
          code: PROMPT_JA,
          after: [
            "頼みごとは、ページの名前ではなくお客さんの言葉で書きます。「予約ページを開いて」と書くと、入口から予約にたどり着けるかを確かめられません。",
            "同じ指示を、新しい会話で2〜3回繰り返します。1回だけの失敗は、その日のAIの動きかもしれません。2回以上同じ場所で止まったら、人がそこを見ます。毎月比べられるよう、指示文はなるべく変えません。",
            `入力するのは、必ず架空の情報か点検用の情報です。個人情報保護委員会は2023年6月に、個人情報を含む内容を生成AIに入力するときは、利用目的に必要な範囲内かを十分に確認するよう事業者に求めています（[注意喚起](${SRC.ppc})）。実在のお客さんの情報で試す理由はありません。`,
          ],
        },
        {
          heading: "使うツールごとの注意",
          list: [
            `Claude in Chrome：有料プランで使えます。操作のたびに承認を求める設定（Manual）があるので、お客様のサイトではこれを選びます。どの設定でも、機密の可能性がある情報の入力には明示の許可が必要で、購入やアカウントの作成は行わない決まりです（[権限の説明](${SRC.claudePerm})）。画像認証の回避も禁止されています（[安全な使い方](${SRC.claudeSafe})）。`,
            `ChatGPT：以前の「エージェントモード」は終了し、ChatGPT Work とクラウドブラウザに替わったと伝えられています（[One Less Hour](${SRC.onelesshour})）。クラウドブラウザは、サイトへのアクセスを毎回確認する設定が初期値で、影響の大きい操作には別に確認を求め、画像認証では人が操作を引き継いだという報告があります（[MacStories](${SRC.macstories})）。OpenAIの公式ページは今回読めなかったため、この2つの記事によります。`,
            `Lighthouse：Chrome 150 以降で「Agentic Browsing」の点検ができます。部品の名前やレイアウトのずれなどを見て、100点満点ではなく、通った項目の割合で示します。まだ実験的な機能です（[Chrome for Developers](${SRC.lighthouse})）。通り道のページで先に実行しておくと、AIが止まったときに原因を探しやすくなります。`,
          ],
          after: [
            `ページに書かれた文章を、AIが指示と取り違える危険（プロンプトインジェクション）もあります。Anthropic は、ブラウザを使うAIの最大のリスクと位置づけ、危険はゼロではないと書いています（[安全な使い方](${SRC.claudeSafe})）。口コミや掲示板のように外部の人が書き込めるページを通るときは、特に、操作を見ながら進めてください。`,
          ],
        },
        {
          heading: "止まったとき：サイトの問題か、AIの制限か",
          paragraphs: [
            "「AIが失敗した」とそのまま報告すると、お客様は直す必要のないものまで心配します。止まった場所を、人が同じ手順でたどって分けます。",
          ],
          table: {
            head: ["起きたこと", "分け方", "対応"],
            rows: [
              ["確定・送信の直前で止まった", "合格", "後半へ進む"],
              ["画像認証、会員登録、ログインで止まった", "予定どおりの停止", "その手前まで進めたかを見る。登録しないと料金や空きが見られない作りなら、お客様に伝える"],
              ["予約や送信のボタンを見つけられない", "サイトの問題の可能性が高い", "ボタンの文字、重なる表示、スマホの幅を人が確認する"],
              ["入力欄に違う内容を入れた", "サイトの問題の可能性が高い", "ラベルと例の書き方、入力形式の説明を見る"],
              ["確認できない情報があると報告した", "内容の不足", "料金・時間・キャンセルの条件を、確定の前のページに文字で書く"],
              ["403 や「アクセスが拒否されました」と出た", "ボット対策", "サーバーやCDNの記録を見て、通すかどうかをお客様と決める"],
              ["1回だけ止まり、次は進んだ", "判断しない", "回数を記録し、翌月も同じ場所を見る"],
            ],
          },
          after: [
            `テスト環境で画像認証の先まで確かめたいときは、テスト用のキーを使います。Cloudflare Turnstile は、Playwright などの自動テストをボットと判定するため、専用のサイトキーと秘密キーの組を公開しています。本番の秘密キーではテスト用の結果を受け付けないので、必ず両方を替えます（[Cloudflare](${SRC.turnstile})）。reCAPTCHA も、テスト用のキーを作れます（[Google Cloud](${SRC.recaptcha})）。本番の画像認証を点検のために外すのはやめてください。`,
          ],
        },
        {
          heading: "後半：人が1回送信し、届いたか・取り消せるかを見る",
          paragraphs: [
            "前半に通り道の問題が見つかったら、先に直します。後半は1つの通り道につき1回だけです。",
          ],
          list: [
            "決めた名前とアドレスで、問い合わせを1件送る。本文に「点検・返信不要」と送信した時刻を書く。",
            "完了の画面に、受け付けたことと返信の目安が文字で出るかを見る。",
            "お客様の受信箱に通知が届いたかを、お客様に確かめてもらう。制作会社への写しが届いただけでは合格にしない。迷惑メールのフォルダも見てもらう。",
            "自動返信が点検用のアドレスに届いたかを見る。差出人、電話番号、営業時間、担当者の名前が古くないかも読む。",
            "予約なら、決めた枠で確定し、予約表・確認メール・スタッフへの通知の日時がそろっているかを見る。",
            "確認メールに書かれた方法で取り消す。管理画面から消すだけでは、お客さんが取り消せるかが分からない。",
            "取り消しの通知がお客様と点検用のアドレスに届き、枠がもう一度予約できる状態に戻ったかを見る。",
            "記録を片付け、終わったことをお客様に知らせる。",
          ],
          after: [
            "通知を担当者がGmailやMicrosoft 365などで受けているなら、3番目が特に大事です。サイトの設定を何も変えていなくても、受け取る側の判定で止まることがあるからです。",
          ],
        },
        {
          heading: "WordPressでの注意：テスト用の設定を本番に残さない",
          list: [
            `Contact Form 7 の demo_mode：「その他の設定」に demo_mode: on と書くと、メールを送らずに「成功」の表示だけを出します（[公式](${SRC.cf7})）。本番に残ると、お客さんには送信できたように見え、問い合わせは届きません。点検のたびに、この行がないかを見ます。`,
            `skip_mail：メールだけを止め、Flamingo への保存などはそのまま行います（[公式](${SRC.cf7})）。保存の確認には使えますが、着信の確認にはなりません。`,
            `送信内容の保存：Contact Form 7 は、送信された内容を自分では保存しません。Flamingo を入れると管理画面に残ります（[Flamingo](${SRC.flamingo})）。通知が届かなかったときの控えになる一方、問い合わせた人の個人情報がサイトのデータベースに入るので、保存する期間と見られる人をお客様と決めます。`,
            `アクセス解析：GA4の内部トラフィックの除外はIPアドレスで決めます。設定には編集者の権限が要り、反映に24〜36時間かかることがあり、除外したデータは元に戻せません（[Google](${SRC.ga4})）。クラウドで動くAIのブラウザは、会社のIPアドレスから来るとは限りません。除外に頼らず、点検した時刻を控えて、月の問い合わせ数から1件引くほうが確実です。`,
          ],
        },
        {
          heading: "記録表と、お客様への報告",
          table: {
            head: ["通り道", "AI（3回）", "止まった場所と分け方", "送信と着信", "取り消し", "片付け", "次にすること"],
            rows: [
              ["問い合わせ", "3回とも直前まで", "—", "14:05送信、14:06着信", "—", "済み", "なし"],
              ["予約", "2回は直前まで、1回停止", "日付の選択（判断しない）", "14:20確定、予約表と一致", "14:31に枠が戻った", "済み", "来月も日付の選択を見る"],
              ["資料請求", "3回とも停止", "チャットの窓がボタンに重なる（サイトの問題）", "直してから実施", "—", "—", "スマホの幅で窓の位置を変える"],
            ],
            caption: "記入例です。実在のお客様の結果ではありません。",
          },
          after: [
            "お客様への報告は3行で足ります。①届いたか（問い合わせと予約が、誰に、いつ着いたか）、②直したこと・決めてほしいこと、③来月見ること。AIの成功率を成績のように見せるのは避けます。回数が少なく、AIの側の変更でも動くためです。",
          ],
        },
        {
          heading: "毎月の保守に入れる",
          table: {
            head: ["時期", "行うこと"],
            rows: [
              ["毎月", "前半（AIで3回）と後半（人が1回）。報告を送る"],
              ["更新の直後", "WordPress本体、フォーム、予約、ボット対策、メール送信のプラグインを更新した日は、後半だけをすぐ行う"],
              ["お客様側の変更の後", "メールの引っ越し、担当者の交代、営業時間やメニューの変更。通知先と自動返信の文面を見直す"],
              ["半年に1回", "通り道の選び直し、保存している問い合わせの整理、テスト用の設定の残りの確認"],
            ],
          },
          after: [
            `頻度に決まりはありません。[WP Umbrella](${SRC.umbrella})は月に1回の送信テストを、[WP Contained](${SRC.wpcontained})は週に1回以上と更新のたびのテストを勧めています。問い合わせが売上に直結するサイトでは、月1回だけでは、壊れてから気づくまで最長で1か月近くかかります。毎日の自動テストや監視のサービス（例：[Flying Fish](${SRC.flyingfish})）を組み合わせ、この月次の点検は、自動では見にくい「迷うところ」と「取り消し」に時間を使うのが現実的です。`,
            "料金の相場は示しません。通り道の数 ×（AIの3回＋送信と着信＋片付け）にかかった時間を最初の2か月だけ計り、そこから決めてください。見積もりの立て方は「[AI検索対策の作業時間の見積もり](/guide/agency-aeo-estimate-work-hours)」で説明しています。契約には、直す作業が点検の料金に含まれるかどうかを書いておきます。",
          ],
        },
        {
          heading: "Nurevo でできること・できないこと",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG})（無料のWordPressプラグイン）は、テストの送信、メールの着信の確認、予約のテストはしません。この記事の点検の代わりにはなりません。役割は手前にあり、事業者の情報やサービス、予約のURLを構造化データと llms.txt に出し、AI検索がサイトを読めるようにします。`,
            "設定には、初期値ではオフの「ブラウザタグ」があります。オンにすると、公開ページのフォームの構造（項目の名前・種類・ラベルなど）と送信の結果を、入力された値を送らない設計で報告します。お客様のサイトでオンにするときは、外部のスクリプトを読み込むことを説明し、了解を得てください。AI検索の対策には必要ありません。",
          ],
        },
        {
          heading: "毎月の確認表",
          list: [
            "点検の日時と目印の名前を、返信する人と予約表を見る人の両方に知らせた。",
            "点検専用のブラウザのプロフィールを使い、架空の情報だけを入れた。",
            "指示文に「確定・送信・支払いの前で止まる」と書いた。",
            "AIでの操作を、新しい会話で2〜3回行った。",
            "止まった場所を人がたどり、サイトの問題・予定どおりの停止・判断しない、に分けた。",
            "通知がお客様の受信箱に届いたことを、お客様に確かめてもらった。",
            "予約を、お客さんと同じ方法で取り消し、枠が戻ったことを見た。",
            "demo_mode など、テスト用の設定が本番に残っていない。",
            "問い合わせの記録、予約、顧客リスト、配信リストからテストの記録を消した。",
            "結果を3行で報告し、来月見る場所を書いた。",
          ],
        },
      ],
      faqs: [
        { q: "AIエージェントに、送信まで任せてはいけませんか？", a: "本番のサイトでは勧めません。本物の問い合わせや予約として記録が残り、何度も試すと件数も増えます。テスト環境なら送信まで任せてもよいですが、通知が届いたかは別に確かめる必要があります。" },
        { q: "自動のフォーム監視サービスがあれば、この点検は不要ですか？", a: "役割が違います。監視は、決まった送信が通るかを毎日見るのに向いています。この点検は、初めての人が入口からたどり着けるか、条件が読めるか、予約を取り消せるかを見ます。問い合わせが多いサイトでは両方を使います。" },
        { q: "お客様に知らせずにテストしてもよいですか？", a: "避けてください。担当者が返信や準備をしてしまい、予約の枠もふさがります。対応の速さを抜き打ちで見たい場合も、責任者の了解を取ってから行います。" },
        { q: "外部の予約サイトもテストできますか？", a: "まず規約を確かめます。架空の予約や自動の操作を認めていないことがあります。自社のサイトから予約サイトへのボタンと、移った先が正しい店のページかどうかまでなら、予約をせずに見られます。" },
        { q: "予約の取り消しにキャンセル料がかかる場合は？", a: "本番では確定しません。テスト環境を使うか、お客様に料金のかからないテスト用のメニューや枠を作ってもらいます。点検の後は、公開側にそのメニューが出ていないことを確かめます。" },
        { q: "この点検をすると、AI検索に出やすくなりますか？", a: "そう言える一次情報は見つかっていません。効果は、届いていない問い合わせや、迷って離れる場所に早く気づけることです。AI検索の対策は、事実を本文と構造化データに書くことから別に進めます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "点検の前に、AIがお客様のサイトを読めるかを見る",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。フォームと予約は、この記事の手順で別に確かめてください。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "ChatGPT、OpenAI、Claude、Anthropic、Chrome、Lighthouse、Google、Gmail、Microsoft 365、reCAPTCHA、Cloudflare、Turnstile、WordPress、Contact Form 7、Flamingo、WPForms、WP Umbrella は、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Monthly Form and Booking Checks with AI Agents | Nurevo",
      description: "How agencies check client forms and bookings each month with an AI agent and a person: client agreement, a prompt, delivery, cancellation, clean-up and a log.",
      h1: "How to check client forms and booking flows every month with an AI agent (for agencies)",
      lead: "Split the check in two. First, an AI agent works through the site as a new customer and stops on the screen before anything is sent or booked, which shows whether the path makes sense. Then a person submits once for real, confirms that the notification reached the client, and, for bookings, cancels it. The agent cannot tell whether an email arrived; a person who knows the site tends to miss where newcomers get lost. Before the first test, warn the client's staff and agree who clears up the test records.",
      intro: [
        "Written 16 December 2026 (JST), for agencies and freelancers who maintain client websites. Tool behaviour was checked the same day. AI agents change quickly, so look at the official pages again before you rely on a detail.",
        "This check is about AI acting on a site. We found no primary source saying that an easy form makes a site more likely to appear in AI answers. Both answers and agent behaviour vary by day and by wording.",
        "How to fix buttons and labels is covered in [making a website usable by AI agents](/guide/ai-agent-ready-website). This guide covers what comes after: checking every month that things still work, and reporting it to the client.",
      ],
      sections: [
        {
          heading: "What the top articles leave out",
          paragraphs: [
            `We read 20 ranking articles, 11 in English and 9 in Japanese. Several are good at their own part. [Momentic](${SRC.momentic}) is the most concrete on writing tasks for an agent and logging each run. [Codal](${SRC.codal}) explains what an agent-readiness audit should weigh. [WP Umbrella](${SRC.umbrella}) places form tests in a wider maintenance schedule, [WP Contained](${SRC.wpcontained}) explains why forms fail without anyone noticing, and [Flying Fish](${SRC.flyingfish}) describes daily delivery checks.`,
            "For an agency working on a client's live site, though, these points are missing.",
          ],
          table: {
            head: ["Gap", "What goes wrong"],
            rows: [
              ["Agreement with the client before testing", "Staff reply to a test enquiry, or a real slot is taken"],
              ["Cancelling as well as booking", "Nobody checks that customers can cancel or that the slot reopens"],
              ["Cleaning up test records", "Invented people stay in the CRM, the calendar and the analytics"],
              ["Separating causes", "An agent's own limits get reported as a fault on the site"],
              ["Joining the two halves", "Agent guides stop before sending; form guides never mention agents"],
            ],
            caption: "A pattern across the 20 articles, not a verdict on any one of them.",
          },
        },
        {
          heading: "Who does what: the agent stops short, a person sends",
          table: {
            head: ["What to check", "Who", "Why"],
            rows: [
              ["Can a visitor get from the entry page to the form or booking?", "Agent", "It comes close to someone who has never seen the site"],
              ["Are fields, required items and options clear?", "Agent", "You can ask it to describe where it hesitated"],
              ["Are price, duration and cancellation terms readable before confirming?", "Agent finds, person verifies", "The agent cannot know whether the terms are current"],
              ["CAPTCHA, account creation, login, payment", "Person", "Agent products refuse these or ask for confirmation"],
              ["Sending, confirming, cancelling", "Person", "These leave real records and affect the client's work"],
              ["Did the notification and auto-reply arrive?", "Person", "The website cannot show this"],
            ],
          },
          after: [
            `Stopping before the last button is not excessive caution. In August 2025 Nielsen Norman Group asked the ChatGPT agent of the time to book a restaurant. It took 11 minutes to get through the forms, against about 2 for the author, and the 10-minute hold on the table ran out. The booking went through anyway, and the author noted it would have to be cancelled ([NN/g](${SRC.nng})). It is one trial, but it shows how a test turns into a real reservation.`,
            `A "message sent" screen is not a pass either. WordPress documents that when its mail function, wp_mail(), returns true, that does not mean the recipient received the email ([WordPress](${SRC.wpMail})). A Japanese health ministry project site had exactly this problem: its mail server's security function treated form notifications as suspicious, staff never received them, and people who had written before 15:00 on 29 July 2025 were asked to send their enquiry again ([notice, in Japanese](${SRC.mhlw})).`,
          ],
        },
        {
          heading: "Before you start: seven things to agree with the client",
          list: [
            "Scope. Limit the monthly check to two or three paths per site, such as enquiry, booking and brochure request. Start with those closest to revenue.",
            "Timing. Avoid busy hours. For bookings, let the business choose a slot it can afford to lose for an hour.",
            "A marker. Always use the same test name and an address your agency can read, for example \"Test Check\" and a dedicated mailbox.",
            "Who to tell. Both the person who answers enquiries and the person who watches the calendar. Telling the manager does not mean the front desk knows.",
            "When not to send. If a form triggers payment, a cancellation fee, text messages or automatic staff assignment, do not submit it on the live site. Use a staging copy or have the client present.",
            "Clean-up. Who deletes the stored message, the booking, the CRM contact and the mailing-list entry.",
            "Third-party terms. External booking platforms may forbid fictitious bookings or automated use. Read the terms first, and ask the provider if they are unclear.",
          ],
          after: [
            "A short note to the client is enough: \"On the second Tuesday of each month, around 2 pm, we will check your contact form and booking page. You will see one enquiry and one booking under the name Test Check. Please do not reply or prepare anything. We will cancel the booking the same day and tell you when the records are cleared.\"",
          ],
        },
        {
          heading: "Part one: let the agent walk to the last step",
          paragraphs: [
            "Use a separate browser profile for checks, with no client logins or personal data in it. Change the URL, the task and the test details in this prompt for each client.",
          ],
          code: PROMPT_EN,
          after: [
            "Write the task the way a customer would say it. \"Open the booking page\" skips the very thing you want to test, which is whether the booking page can be found.",
            "Run the same prompt two or three times, each in a new conversation. A single failure may just be that day's behaviour. If it stops twice in the same place, have a person look there. Keep the prompt the same from month to month so results can be compared.",
            "Enter only invented details or details you set up for testing. There is no reason to use a real customer's data, and privacy law where the client operates may restrict putting it into an AI service.",
          ],
        },
        {
          heading: "Notes on the tools",
          list: [
            `Claude in Chrome is available on paid plans. It has a manual mode that asks before each action; use that on client sites. In every mode it needs explicit permission to enter potentially sensitive information, and it does not make purchases or create accounts ([permissions guide](${SRC.claudePerm})). Bypassing CAPTCHAs is prohibited too ([safety guide](${SRC.claudeSafe})).`,
            `ChatGPT: the earlier "agent mode" has reportedly ended and been replaced by ChatGPT Work and its cloud browser ([One Less Hour](${SRC.onelesshour})). According to a hands-on report, the cloud browser asks before visiting sites by default, asks separately before consequential actions, and needed a person to take over at a CAPTCHA ([MacStories](${SRC.macstories})). We could not read OpenAI's own help pages this time, so this rests on those two articles.`,
            `Lighthouse has an "Agentic Browsing" category in Chrome 150 and later. It checks things such as control names and layout shifts, and reports a ratio of passed checks, not a score out of 100. It is still experimental ([Chrome for Developers](${SRC.lighthouse})). Run it on the pages along the path first; it helps explain why an agent got stuck.`,
          ],
          after: [
            `An agent can also mistake text on a page for instructions, which is known as prompt injection. Anthropic calls it the biggest risk for AI tools that use a browser and says the risk is not zero ([safety guide](${SRC.claudeSafe})). Watch the run, especially on pages where outsiders can post, such as reviews or forums.`,
          ],
        },
        {
          heading: "When it stops: a site fault or the agent's limit?",
          paragraphs: [
            "If you simply report that \"the AI failed\", the client will worry about things that need no fixing. Have a person retrace the steps and sort the result.",
          ],
          table: {
            head: ["What happened", "How to class it", "What to do"],
            rows: [
              ["Stopped just before confirming or sending", "Pass", "Go on to part two"],
              ["Stopped at a CAPTCHA, sign-up or login", "Expected stop", "Check it got that far. If prices or availability are hidden behind sign-up, tell the client"],
              ["Could not find the booking or send button", "Probably the site", "Check the button text, overlays and the mobile width by hand"],
              ["Typed the wrong thing into a field", "Probably the site", "Look at labels, examples and format hints"],
              ["Reported that information was missing", "Content gap", "State price, duration and cancellation terms in text before the final step"],
              ["Got a 403 or \"access denied\"", "Bot protection", "Read the server or CDN log and decide with the client what to allow"],
              ["Stopped once, then succeeded", "No verdict", "Record it and watch the same spot next month"],
            ],
          },
          after: [
            `To test past a CAPTCHA on a staging site, use test keys. Cloudflare Turnstile treats automated suites such as Playwright as bots, so Cloudflare publishes dummy site keys and secret keys. A production secret key rejects the dummy token, so change both ([Cloudflare](${SRC.turnstile})). reCAPTCHA also lets you create keys for testing ([Google Cloud](${SRC.recaptcha})). Do not remove the CAPTCHA from a live site just to run a check.`,
          ],
        },
        {
          heading: "Part two: a person sends once, checks delivery and cancels",
          paragraphs: [
            "Fix any problem found in part one first. Then submit once per path, and no more.",
          ],
          list: [
            "Send one enquiry with the agreed name and address. Put \"test, no reply needed\" and the time in the message.",
            "Check that the completion screen says, in words, that the message was received and when to expect a reply.",
            "Ask the client to confirm that the notification is in their own inbox. A copy arriving at the agency is not a pass. Ask them to look in the spam folder too.",
            "Check that the auto-reply reached the test address, and read it. Sender, phone number, opening hours and staff names go out of date.",
            "For a booking, confirm the agreed slot and compare the date and time in the calendar, the confirmation email and the staff notification.",
            "Cancel it the way the confirmation email tells customers to. Deleting it in the admin screen does not show whether a customer could cancel.",
            "Check that both sides received the cancellation notice and that the slot can be booked again.",
            "Clear the records and tell the client you have finished.",
          ],
          after: [
            "Step three matters most when staff read mail in a service such as Gmail or Microsoft 365. Nothing on the website has to change for the receiving side to start filtering its messages.",
          ],
        },
        {
          heading: "On WordPress: never leave test settings on a live site",
          list: [
            `Contact Form 7, demo_mode: adding demo_mode: on under Additional Settings skips the email and still shows a success message ([documentation](${SRC.cf7})). If it stays on, customers believe they have written and the client receives nothing. Look for this line at every check.`,
            `skip_mail stops only the email; storage through Flamingo continues ([documentation](${SRC.cf7})). It is useful for testing storage and says nothing about delivery.`,
            `Stored messages: Contact Form 7 does not keep submissions itself. The Flamingo plugin does ([Flamingo](${SRC.flamingo})). That gives you a fallback when a notification is lost, but it also puts enquirers' personal data in the site's database, so agree how long to keep it and who can see it.`,
            `Analytics: GA4 excludes internal traffic by IP address. It needs the Editor role, can take 24 to 36 hours to apply, and excluded data cannot be recovered ([Google](${SRC.ga4})). An AI browser running in the cloud will not necessarily come from your office address. It is more reliable to note the time of each test and subtract it from the month's enquiries.`,
          ],
        },
        {
          heading: "The log, and what to tell the client",
          table: {
            head: ["Path", "Agent (3 runs)", "Where it stopped, and class", "Sent and received", "Cancelled", "Cleared", "Next"],
            rows: [
              ["Enquiry", "3 of 3 reached the last step", "—", "Sent 14:05, received 14:06", "—", "Yes", "None"],
              ["Booking", "2 of 3", "Date picker (no verdict)", "Confirmed 14:20, calendar matches", "Slot open again 14:31", "Yes", "Watch the date picker"],
              ["Brochure", "0 of 3", "Chat window covers the button (site)", "After the fix", "—", "—", "Move the chat window on mobile"],
            ],
            caption: "An illustration, not results from a real client.",
          },
          after: [
            "Three lines are enough for the client: what arrived, with whom and when; what you fixed and what they need to decide; and what you will watch next month. Do not present the agent's success rate as a grade. The runs are few, and the number moves when the AI product changes.",
          ],
        },
        {
          heading: "Make it part of maintenance",
          table: {
            head: ["When", "What"],
            rows: [
              ["Every month", "Part one (three agent runs) and part two (one real submission), then the report"],
              ["Straight after updates", "Part two only, on the day you update WordPress or the form, booking, bot-protection or mail plugins"],
              ["After a change at the client", "New mail provider, new staff, new hours or services: review recipients and auto-reply wording"],
              ["Every six months", "Choose the paths again, tidy stored enquiries, look for leftover test settings"],
            ],
          },
          after: [
            `There is no official frequency. [WP Umbrella](${SRC.umbrella}) lists form submissions as a monthly task; [WP Contained](${SRC.wpcontained}) suggests at least weekly and after every plugin update. With a monthly check alone, a broken form can go unnoticed for close to a month. Where enquiries drive revenue, add a daily automated check or monitoring service, and spend the monthly check on what automation sees poorly: confusion and cancellation.`,
            "We give no market price. Time the first two months, counting three agent runs, sending and delivery, and clean-up for each path, and price from that. [Estimating hours for AI search work](/guide/agency-aeo-estimate-work-hours) shows the method. State in the contract whether repairs are included in the price of the check.",
          ],
        },
        {
          heading: "What Nurevo does and does not do here",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG}), a free WordPress plugin, does not send test submissions, check email delivery or test bookings, so it does not replace this check. It works one step earlier: it publishes business details, services and booking URLs as structured data and llms.txt so that AI search can read the site.`,
            "Its settings include an optional browser tag, off by default. When turned on, it reports the structure of public forms (field names, types and labels) and submission outcomes, and is designed not to send what visitors type. If you turn it on for a client, explain that it loads an external script and get their consent. It is not needed for AI search work.",
          ],
        },
        {
          heading: "Monthly checklist",
          list: [
            "The people who answer enquiries and watch the calendar both know the time and the test name.",
            "You used a separate browser profile and invented details only.",
            "The prompt says to stop before confirming, sending or paying.",
            "The agent ran two or three times, each in a new conversation.",
            "A person retraced each stop and classed it: site, expected stop or no verdict.",
            "The client confirmed that the notification reached their own inbox.",
            "The booking was cancelled the way a customer would, and the slot reopened.",
            "No demo_mode or other test setting is left on the live site.",
            "Test records are gone from stored messages, bookings, the CRM and mailing lists.",
            "The client has a three-line report, including what you will watch next month.",
          ],
        },
      ],
      faqs: [
        { q: "Why not let the agent press send?", a: "On a live site it creates real enquiries and bookings, and repeated runs create several. On a staging copy you can let it finish, but you still need a separate check that the notification arrived." },
        { q: "We already have automated form monitoring. Do we need this?", a: "They do different jobs. Monitoring is good at proving, every day, that one fixed submission gets through. This check looks at whether a newcomer can find the form, read the terms and cancel a booking. Sites that depend on enquiries benefit from both." },
        { q: "Can we test without telling the client?", a: "Avoid it. Staff may reply or prepare for a customer who does not exist, and the slot is blocked for real ones. If you want to measure response times unannounced, get the approval of someone responsible first." },
        { q: "Can we test a third-party booking platform?", a: "Read its terms first, since fictitious bookings or automated use may not be allowed. Without booking anything, you can still check the button on the client's site and that it leads to the right business page." },
        { q: "What if cancelling costs money?", a: "Do not confirm the booking on the live site. Use a staging copy, or ask the client to set up a free test service or slot, and make sure it is not visible to the public afterwards." },
        { q: "Will this help the client appear in AI search?", a: "We found no primary source saying so. The benefit is finding lost enquiries and confusing steps sooner. Treat AI search as separate work that starts with clear facts in the page text and structured data." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see whether AI can read the client's site",
        body: "The free check needs no sign-up. Enter a URL to see the state of structured data, llms.txt and AI crawler access. Test forms and bookings separately with the steps in this guide.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: PARTNER },
      },
      footnote: "ChatGPT, OpenAI, Claude, Anthropic, Chrome, Lighthouse, Google, Gmail, Microsoft 365, reCAPTCHA, Cloudflare, Turnstile, WordPress, Contact Form 7, Flamingo and WP Umbrella are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
