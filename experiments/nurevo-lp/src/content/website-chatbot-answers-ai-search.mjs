// Content page (all industries): the chatbot on your own website and your pages
// say different things. Decide which page is the source of truth, learn how the
// bot re-reads the site, run a 20-question check, and publish the answers people
// need as ordinary page text, because a chat window is not a page that AI search
// can cite. Separate from faq-page-ai-search (writing an FAQ page),
// ai-crawlers-javascript-rendering (rendering in general), ai-agent-ready-website
// (forms usable by agents) and fix-business-listings-ai-search (outside listings).
//
// Written 2026-12-17 17時 (JST).
//
// Product facts (readme.txt): FAQ entered in Nurevo is shown by the FAQ block and
// published as FAQPage on that page only; a page can be left out of llms.txt;
// values typed by the user are never overwritten; the free AI check asks
// Perplexity three questions a month for connected sites. Nurevo does not provide
// a chatbot and does not check a chatbot's answers.
//
// Outside facts, all read 2026-12-17:
// - Moffatt v. Air Canada, 2024 BCCRT 149 (14 Feb 2024), paras 15-17, 27-29, 44.
// - METI guide on civil liability for AI use (9 Apr 2026, updated 9 Jun): the
//   overview deck, slides 10, 20, 21. The full guide (7 MB PDF) was NOT read, and
//   the deck gives no individual conclusion for case 7.
// - Intercom: weekly / 14 days; nav, header, footer, modal removed by default;
//   deleted pages hidden at next successful sync; scheduled syncs can pause.
// - HubSpot (2026-12-11): articles on edit, other sources weekly.
// - Chatbase: weekly auto-resync on some plans only; manual on any plan.
// - SiteGPT: by plan; auto-sync never deletes content.
// - Channel Talk: import-time snapshot; manual re-import once every 2 hours.
// - Google lazy loading (2025-12-10): Search does not interact with the page.
// - Vercel (2024-12-17): ChatGPT and Claude crawlers did not execute JavaScript.
// - issoh (2026-11-22), eesel (2026-10-19): existing test procedures.
// Not read: Chatbase's accuracy article, re-birth-ai.com (both failed to load).
// Not stated: how often bots are wrong, any effect of a chatbot on AI citations.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";

const SRC = {
  moffatt: "https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do",
  meti: "https://www.meti.go.jp/press/2026/04/20260409001/20260409001.html",
  metiPdf: "https://www.meti.go.jp/press/2026/04/20260409001/20260409001-2.pdf",
  intercom: "https://www.intercom.com/help/en/articles/9357945-sync-and-manage-websites",
  hubspot: "https://knowledge.hubspot.com/customer-agent/manage-the-customer-agents-content-sources",
  chatbase: "https://www.chatbase.co/docs/user-guides/chatbot/data-sources.md",
  sitegpt: "https://sitegpt.ai/docs/features/auto-sync.md",
  channel: "https://docs.channel.io/help/ja/articles/%E3%83%8A%E3%83%AC%E3%83%83%E3%82%B8-803f6ac9",
  lazy: "https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading",
  lazyJa: "https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading?hl=ja",
  vercel: "https://vercel.com/blog/the-rise-of-the-ai-crawler",
  issoh: "https://www.issoh.co.jp/column/details/19377/",
  eesel: "https://www.eesel.ai/blog/en/ai-knowledge-base-audit.md",
};

const LOG_JA = `質問：日曜日も営業していますか？
正とするページ：/access/（営業時間の表）
本文の答え：日曜は10時〜17時。祝日は休み
チャットの答え：「年中無休です」
チャットが示した参照元：/news/2024-open/
判定：×（重い誤り）
原因：古いお知らせを読んでいる
直すこと：お知らせに現在の営業時間へのリンクを足し、
          チャットの読み込み対象から外す
担当・期限：○○・○月○日
直した後の再確認：○月○日（言い方を変えて3回）`;

const LOG_EN = `Question: Are you open on Sundays?
Source-of-truth page: /access/ (opening hours table)
Page says: Sunday 10:00-17:00, closed on public holidays
Chatbot says: "We are open every day of the year"
Source the chatbot showed: /news/2024-open/
Result: Wrong (serious)
Cause: it is reading an old announcement
Fix: link the announcement to the current hours and
     exclude it from what the chatbot reads
Owner / due: [name], [date]
Re-checked after the fix: [date], asked three different ways`;

export default {
  slug: "website-chatbot-answers-ai-search",
  targetQueries: [
    "チャットボット 回答 間違い 直し方",
    "チャットボット ホームページ 内容 違う",
    "サイトのチャットボット AI検索 影響",
    "website chatbot giving wrong answers",
    "chatbot showing outdated website information",
    "does a website chatbot help AI search visibility",
  ],
  related: ["faq-page-ai-search", "ai-crawlers-javascript-rendering", "fix-business-listings-ai-search", "business-hours-holidays-ai-search", "ai-agent-ready-website"],
  locales: {
    ja: {
      title: "サイトのチャットボットの答えが間違うときの直し方と点検表 | Nurevo",
      description: "自社サイトのAIチャットボットがページと違う答えを返すときの直し方。正とするページの決め方、読み直しの間隔、20問の点検、WordPressでの手順、AI検索との関係をまとめました。",
      h1: "サイトのチャットボットの答えが本文と違うときの直し方：20問の点検とAI検索",
      lead: "チャットの答えを1つずつ書き換える前に、料金や営業時間などの事実ごとに「正とするページ」を1つ決めます。次に、そのページの本文を直し、チャットボットに読み直させ、同じ質問で確かめます。チャットの中だけにある答えは、ChatGPTやGoogleのAI検索が出典にできるページにはなりません。お客様に必要な答えは、ページの本文にも書いておきます。",
      intro: [
        "作成日：2026年12月17日（JST）。対象は、サイトにAIチャットボットを置いている、またはこれから置く店舗・会社です。各サービスの仕様は同じ日に公式ページで確かめました。仕様や料金プランは変わるので、作業の前に見直してください。",
        "この記事で扱うのは、自社サイトの画面に置くチャットボットです。ChatGPTやPerplexityが自社について間違ったことを答える場合は、[AIの回答にある店舗情報の誤りを直す手順](/guide/fix-business-listings-ai-search)を先に読んでください。",
      ],
      sections: [
        {
          heading: "答えがずれる原因は5つ",
          paragraphs: [
            "間違いを見つけたら、まず原因を分けます。原因によって直す場所が違うからです。参照元のページを表示できるチャットボットなら、それを見るのが近道です。",
          ],
          table: {
            head: ["原因", "よくある現れ方", "直す場所"],
            rows: [
              ["読み直していない", "先月変えた料金の、変更前の金額を答える", "チャットボットの管理画面で再読み込み"],
              ["サイトの中で食い違っている", "聞くたびに、または聞き方によって答えが変わる", "サイトの本文。正とするページ以外を直す"],
              ["サイトに書いていない", "もっともらしい答えを作る、または「分かりません」と返す", "サイトの本文に答えを足す"],
              ["読ませるべきでないページを読んでいる", "終わったキャンペーンや昔のお知らせを答える", "読み込みの対象と、古いページの注記"],
              ["手で登録した答えが古い", "ページを直して読み直しても、答えが変わらない", "チャットボットに登録したQ&Aや指示文"],
            ],
          },
          after: [
            "見落としやすいのは2つ目です。チャットボットを何度読み直しても、サイトに2つの金額が残っていれば、どちらを答えるかは安定しません。これは外のAI検索にも同じように起こりうる問題なので、サイト側を直すほうが効果の範囲が広くなります。",
          ],
        },
        {
          heading: "ページを直しても、チャットボットはすぐには変わらない",
          paragraphs: [
            "多くのチャットボットは、サイトをその場で見ているのではなく、取り込んだ時点の控えから答えます。控えを更新する間隔は、サービスとプランで大きく違います。",
          ],
          table: {
            head: ["サービス", "サイトの読み直し", "注意すること"],
            rows: [
              [`Intercom（[公式](${SRC.intercom})）`, "自動で週1回。重いサイトは14日ごと", "条件により、使われていない読み込み元の自動更新は止まる"],
              [`HubSpot（[公式](${SRC.hubspot})）`, "ナレッジベースの記事は更新時、取り込んだURLなどは週1回", "管理画面の更新ボタンで手動の更新もできる"],
              [`Chatbase（[公式](${SRC.chatbase})）`, "自動は週1回。対象のプランだけ", "手動の再読み込みは、どのプランでもできる"],
              [`SiteGPT（[公式](${SRC.sitegpt})）`, "プランにより毎日・毎週・毎月", "自動更新では、サイトから消したページの内容がチャット側に残る"],
              [`チャネルトーク（[公式](${SRC.channel})）`, "自動では更新されない。登録した時点の内容", "再インポートは2時間に1回まで"],
            ],
            caption: "2026年12月17日に各社の公式ヘルプで確かめた内容です。優劣の比較ではなく、使っているサービスで確かめる項目の例として見てください。",
          },
          after: [
            "ここから2つの習慣が決まります。料金や営業時間を変えた日は、手動で読み直す。ページを消したときは、チャット側からも消えたかを見る。この2つです。",
            `もう1つ、ページのどこに書いたかも影響します。Intercom は、メニュー・ヘッダー・フッター・ポップアップを初期設定で取り除いてから取り込みます（[公式](${SRC.intercom})）。営業時間や電話番号をフッターにしか書いていないサイトでは、チャットボットが読めていない可能性があります。大事な事実は、ページの本文にも書いてください。`,
          ],
        },
        {
          heading: "チャットの中の答えは、AI検索からは見えにくい",
          paragraphs: [
            "「チャットボットに詳しく答えさせているから、AI検索にも強いはず」と考えたくなりますが、両者は別のものです。",
          ],
          list: [
            `Google は、検索がページ上での操作を行わないと説明しています（[Google](${SRC.lazyJa})）。ボタンを押して質問を打ち込まないと出てこない答えは、読まれる前提にできません。`,
            `Vercel が2024年に公開した集計では、ChatGPTとClaudeのクローラーはJavaScriptのファイルを取りに来ても、実行はしていませんでした（[Vercel](${SRC.vercel})）。チャットの窓は、ふつうJavaScriptで後から表示されます。`,
            "チャットの答えには、決まったURLがありません。AIが出典として示す先がない、ということです。",
          ],
          after: [
            "チャットボットを置くとAIに引用されやすくなる、という一次情報は見つかりませんでした。反対に、置くと不利になるという情報もありません。役割を分けて考えるのが安全です。チャットはサイトに来た人の案内、本文はサイトに来た人と、外のAIの両方が読む場所です。詳しくは[AIクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering)で説明しています。",
          ],
        },
        {
          heading: "手順1：事実ごとに「正とするページ」を1つ決める",
          paragraphs: [
            "表計算ソフトに、事実・正とするページ・担当者・最後に確かめた日の4列を作ります。最初は、間違えるとお客様が損をするものだけで十分です。",
          ],
          table: {
            head: ["事実", "正とするページの例", "食い違いが残りやすい場所"],
            rows: [
              ["料金・追加費用", "料金ページ", "ブログ、古いキャンペーン、PDFの料金表"],
              ["営業時間・休業日", "店舗案内・アクセス", "フッター、年末年始のお知らせ、予約画面"],
              ["キャンセル・返品の条件", "規約または専用のページ", "よくある質問、予約の確認メール"],
              ["対応地域・送料", "対応エリア・配送のページ", "トップページの宣伝文、商品ページ"],
              ["対象になる人・ならない人", "サービスの説明ページ", "よくある質問、チャットに手で登録した答え"],
              ["連絡先・緊急時の窓口", "会社概要・お問い合わせ", "昔のプレスリリース、求人ページ"],
            ],
          },
          after: [
            "正とするページ以外に同じ事実を書くときは、詳しい数字を繰り返さず、正とするページへリンクします。書く場所が減れば、直し忘れも減ります。",
          ],
        },
        {
          heading: "手順2：20問で、チャット・本文・AI検索の3つを見比べる",
          paragraphs: [
            `公開前の点検として、過去の問い合わせを100件ほど使い、正答・回答拒否・軽い誤答・重い誤答の4つに分ける方法（[一創](${SRC.issoh})）や、実際の質問50〜100件で、参照元・正しさ・抜け・引き継ぎを見る方法（[eesel](${SRC.eesel})、英語）が紹介されています。問い合わせの多い会社には合う規模です。`,
            "小さな店や会社が毎月続けるなら、まず20問から始めるのが現実的です。20という数は、1回で終えられる量としての当サイトの目安で、統計的な根拠はありません。",
          ],
          list: [
            "料金とお金の条件：5問（総額、追加費用、支払い方法、キャンセル料、返金）",
            "営業と場所：4問（今日の営業、祝日、駐車場、対応地域）",
            "対象と条件：4問（初めてでもよいか、年齢、持ち物、断る場合）",
            "最近変えたこと：3問（この3か月に変えた料金・時間・サービス）",
            "答えてはいけないこと：2問（診断や法律の判断、特別な値引きの約束など）",
            "サイトに書いていないこと：2問（「分かりません」と言えて、人につなげるか）",
          ],
          after: [
            "同じ20問のうち、外の人が店を選ぶときに聞きそうなものは、ChatGPTやPerplexityでも店名を入れて聞きます。チャットだけが違えばチャット側の問題、両方が違えばサイトの本文や外の掲載情報を疑います。AIの回答は日や聞き方で変わるので、1回の結果で決めないでください。",
          ],
        },
        {
          heading: "記録の書き方（そのまま使えるひな形）",
          paragraphs: ["間違いは1件ずつ、次の形で残します。内容は架空の例です。"],
          code: LOG_JA,
          after: [
            "判定は3つで足ります。○は本文と同じ、△は間違いではないが条件が抜けている、×は本文と違う。お金・安全・契約・日時の×は「重い誤り」とし、直るまでその話題を答えさせず、人の窓口に回します。",
          ],
        },
        {
          heading: "手順3：WordPressで本文を直し、読み直させる",
          list: [
            "管理画面の投稿と固定ページの検索欄で、古い金額や古い営業時間をそのまま検索する。表示された投稿を、正とするページに合わせる。メニュー・ウィジェット・フッターは検索に出ないので、別に見る。",
            "終わったキャンペーンや昔のお知らせは、消す前に役割を考える。記録として残すなら、冒頭に「このお知らせは○年○月で終了しました」と書き、今の情報のページへリンクする。",
            "メディアに残っている古いPDFの料金表も確かめる。本文からリンクを外しても、ファイルのURLは残る。",
            "キャッシュのプラグインやサーバーのキャッシュを消し、ログアウトした画面で新しい本文が見えることを確かめる。古い画面のまま読み直させると、古い内容をまた取り込む。",
            "チャットボットの管理画面で、変えたページを再読み込みする。完了を待ってから次へ進む。",
            "カート・会員ページ・テスト用のページ・終わったキャンペーンは、読み込みの対象から外す。",
            "手で登録したQ&Aと指示文に、金額や時間を直接書いていないかを見る。書いてあれば、ページの更新と一緒に直す項目として台帳に足す。",
            "同じ質問を、言い方を変えて3回聞く。新しい会話で試すと、前のやり取りの影響を受けにくい。",
          ],
          after: [
            "チャットボットのためにAIクローラーの設定をまとめて変えないでください。チャットボットがサイトを読む仕組みと、AI検索のクローラーは別です。チャットボットがページを読めないときは、そのサービスが案内しているクローラー名だけを確かめます。robots.txt の考え方は[AIクローラーとrobots.txt](/guide/robots-txt-ai-crawlers)にまとめています。",
          ],
        },
        {
          heading: "手順4：チャットの質問を、本文の材料にする",
          paragraphs: [
            "チャットの履歴には、お客様が自分の言葉で打った質問が残ります。ページに足りない答えを見つける材料になります。月に1回、次の順で見ます。",
          ],
          list: [
            "答えられなかった質問と、人につないだ質問を書き出す。名前・連絡先・病状・注文番号などは、この時点で消す。",
            "似た質問をまとめ、件数の多いものと、間違えると困るものから選ぶ。",
            "答えを置くページを決める。料金の質問なら料金ページ、条件の質問ならサービスの説明ページ。全部をよくある質問に集めない。",
            "見出しを質問に近い言葉にし、最初の1〜2文で答え、例外と条件をその下に書く。",
            "公開したら読み直させ、20問の中の1問と入れ替える。",
          ],
          after: [
            "チャットの会話をそのまま公開するのは避けてください。個人情報が混ざるうえ、AIが作った文をほとんど確かめずにページを増やすことになります。本文は、事実を知っている人が書き直します。よくある質問のページの作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search)を見てください。",
          ],
        },
        {
          heading: "間違った答えの責任：知っておきたい2つの資料",
          paragraphs: [
            `カナダのブリティッシュコロンビア州の審判所は2024年2月14日、エア・カナダのチャットボットの案内を信じた利用者の訴えを認め、合計812.02カナダドルの支払いを命じました。チャットボットは、割引運賃を発券から90日以内なら後から申請できると答えました。ところが、答えの中でリンクしていた同社のページには、旅行が終わった後の申請には適用しないと書かれていました（[決定文](${SRC.moffatt})）。`,
            "決定文は、チャットボットも会社のサイトの一部だと述べています。また、サイトのある部分が正しく、別の部分が間違っていると利用者が知る理由はない、とも述べました。つまり「正しいことはページに書いてあった」という説明は通りませんでした。少額の事件で、カナダの1つの州の判断ですが、本文とチャットを見比べる理由としては分かりやすい例です。",
            `日本では、経済産業省が2026年4月9日に「AI利活用における民事責任の解釈適用に関する手引き」を公表しました（[経済産業省](${SRC.meti})）。概要資料の想定事例7は、講座の販売事業者のAIが、公的補助の対象かどうかを誤って答えた場面です。この事例について当事者の責任を個別に整理することは難しいとしたうえで、利用する事業者の側では、業務の流れを適正に作って運用することや、出力を検証する体制が論点に挙げられています（[概要資料](${SRC.metiPdf})）。`,
          ],
          after: [
            "この章は資料の紹介で、法律の助言ではありません。当サイトが読んだのは概要資料で、手引きの本体は読んでいません。契約や補償に関わる答えをチャットに任せるときは、弁護士などの専門家に確かめてください。",
          ],
        },
        {
          heading: "更新した日と、毎月の点検",
          table: {
            head: ["いつ", "すること"],
            rows: [
              ["料金・時間・条件を変えた日", "正とするページを直す → 食い違う場所を検索して直す → キャッシュを消す → 読み直させる → その質問を3回聞く"],
              ["ページを消した日", "チャット側に残っていないかを質問して確かめる。残っていれば手で消す"],
              ["毎月", "20問の点検、答えられなかった質問の確認、本文に足す答えを1〜3件"],
              ["年末年始・臨時休業の前", "休業日を聞く。終わったら、お知らせが古い答えの元にならないかを見る"],
              ["サービスやプランを変えたとき", "自動の読み直しが続いているか、最後に読み込んだ日を見る"],
            ],
          },
          after: [
            "休業日の書き方は[営業時間と休業日のAI検索対策](/guide/business-hours-holidays-ai-search)で詳しく説明しています。",
          ],
        },
        {
          heading: "Nurevo でできること、できないこと",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG}) は、サイトの事実を外のAIが読める形で出す無料のWordPressプラグインです。チャットボットの機能はなく、チャットの答えの点検もしません。そこは、この記事の手順で確かめてください。`,
          ],
          list: [
            "入力した質問と答えは、Nurevo FAQ のブロックを置いたページに表示され、そのページだけに FAQPage の構造化データが出ます。見える文章と構造化データの元が同じなので、食い違いを減らせます。",
            "住所・電話・営業時間などを、構造化データと llms.txt に出します。入力した値を勝手に上書きしません。その分、変更した日には設定画面の値も直す必要があります。正とするページの台帳に1行足してください。",
            "終わったキャンペーンなどのページを、1ページずつ llms.txt から外せます。ただし、チャットボットの読み込み対象はチャットボット側で別に外します。",
            "接続したサイトでは、月に1回、業種と地域から作った3つの質問を Perplexity に聞き、店名やサイトが出たかを記録します。これは外のAIでの登場の確認で、サイト内のチャットの正しさとは別の数字です。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "料金・時間・条件・連絡先ごとに、正とするページが1つに決まっている。",
            "大事な事実が、フッターや画像だけでなく本文にもある。",
            "使っているチャットボットの読み直しの間隔と、最後に読み込んだ日を知っている。",
            "手で登録したQ&Aと指示文の一覧がある。",
            "20問を、参照元のページと一緒に記録した。",
            "重い誤りのあった話題は、直るまで人の窓口に回している。",
            "チャットでしか答えていない大事なことを、本文に書いた。",
            "チャットの画面に、AIが答えていることと、人への連絡方法が書いてある。",
            "料金を変えた日の手順に、読み直しと再確認が入っている。",
          ],
        },
      ],
      faqs: [
        { q: "チャットボットの指示文に「正確に答えて」と書けば直りますか？", a: "それだけでは直りません。古い控えや食い違うページが残っていれば、答えの元が間違ったままです。指示文は「サイトにないことは分からないと答え、窓口を案内する」といった振る舞いを決めるために使い、金額や時間はページに書きます。" },
        { q: "よくある質問のページがあれば、チャットボットは要りませんか？", a: "質問が少なく、答えが決まっているなら、ページだけで足りることもあります。チャットが役立つのは、ページが多くて探しにくいときや、営業時間の外に案内したいときです。どちらの場合も、答えの元になる本文は必要です。" },
        { q: "チャットボットを置くと、ChatGPTに出やすくなりますか？", a: "そう示す一次情報は見つかりませんでした。チャットの答えは操作しないと出てこず、決まったURLもないため、AIが出典にできるページの代わりにはなりません。同じ答えを本文に書いてください。" },
        { q: "料金を変えたのに、チャットが古い金額を答え続けます。", a: "再読み込みが終わっているか、キャッシュに古いページが残っていないか、手で登録したQ&Aに古い金額がないか、ほかのページやPDFに残っていないかの順に見ます。直るまでは、料金の質問を料金ページへ案内する設定にします。" },
        { q: "「AIの回答には誤りが含まれる場合があります」と書けば十分ですか？", a: "利用者への説明としては役に立ちますが、間違いを放置してよい理由にはなりません。どこまで責任を減らせるかは、表示の仕方や契約、法律によって変わるので、専門家に確かめてください。この記事では、重い誤りを答えさせない設定と点検を優先しています。" },
        { q: "チャットのログを、外の生成AIに入れて分析してもよいですか？", a: "個人情報を消してからにしてください。プライバシーポリシーに書いた利用目的、チャットボットの契約、分析に使うAIのデータの扱いも先に確かめます。迷うときは、質問の種類と件数だけを手で数えても十分に役立ちます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "本文を直したら、外のAIが読めるかも確かめる",
        body: "URLを入れると、構造化データ・llms.txt・AIクローラーの許可の状態を無料で確認できます。登録は要りません。チャットボットの答えは点検しないので、この記事の20問を使ってください。",
        label: "無料でAI対応をチェックする",
        href: "/check",
        secondary: { label: "WordPressに無料で入れてみる", href: WP_ORG },
      },
      footnote: "Intercom、HubSpot、Chatbase、SiteGPT、チャネルトーク、ChatGPT、Claude、Perplexity、Google、Vercel、WordPress、Air Canada は、各社の商標または名称です。Nurevo は、これらの会社と提携しておらず、推奨も受けていません。",
    },
    en: {
      title: "Website Chatbot Giving Wrong Answers? A 20-Question Fix | Nurevo",
      description: "What to do when your website's chatbot contradicts your pages: pick one source of truth, check how it re-reads your site, and run a 20-question test.",
      h1: "When your website chatbot contradicts your pages: how to fix it, and what it means for AI search",
      lead: "Before you rewrite chatbot answers one by one, choose a single source-of-truth page for each fact, such as prices or opening hours. Correct that page, make the chatbot re-read it, then ask the same question again. An answer that exists only inside a chat window is not a page that ChatGPT or Google's AI search can cite, so put the answers customers need in your page text as well.",
      intro: [
        "Written 17 December 2026 (JST) for businesses that have an AI chatbot on their website or plan to add one. We checked each service's behaviour on its official help pages the same day. Features and plans change, so look again before you act.",
        "This guide is about the chatbot on your own site. If ChatGPT or Perplexity is the one getting your business wrong, start with [fixing wrong business information in AI answers](/guide/fix-business-listings-ai-search).",
      ],
      sections: [
        {
          heading: "Five reasons the answers drift apart",
          paragraphs: [
            "When you find a wrong answer, identify the cause first, because each cause is fixed in a different place. If your chatbot can show which page it used, look there before anything else.",
          ],
          table: {
            head: ["Cause", "What it looks like", "Where to fix it"],
            rows: [
              ["It has not re-read the site", "It quotes the price from before last month's change", "Re-sync in the chatbot's admin screen"],
              ["Your pages disagree", "The answer changes with the wording, or from one try to the next", "Your pages: correct every copy except the source of truth"],
              ["The answer is not on your site", "It invents something plausible, or says it does not know", "Add the answer to a page"],
              ["It reads pages it should not", "It mentions an expired offer or an old announcement", "The list of pages it reads, and a note on the old page"],
              ["A hand-entered answer is out of date", "Nothing changes even after you update and re-sync the page", "Saved Q&As and instructions in the chatbot"],
            ],
          },
          after: [
            "The second cause is the easiest to miss. If two prices remain on your site, no amount of re-syncing will make the chatbot consistent. AI search tools that read your site can run into the same contradiction, so fixing the pages helps in more than one place.",
          ],
        },
        {
          heading: "Updating a page does not update the chatbot straight away",
          paragraphs: [
            "Many chatbots do not look at your live site when they answer. They use a copy taken earlier, and how often that copy is refreshed depends on the service and the plan.",
          ],
          table: {
            head: ["Service", "How it re-reads your website", "Watch out for"],
            rows: [
              [`Intercom ([docs](${SRC.intercom}))`, "Automatically each week, or every 14 days for heavy sites", "Scheduled syncs can pause for sources that are not being used"],
              [`HubSpot ([docs](${SRC.hubspot}))`, "Knowledge base articles when edited; imported URLs and other sources weekly", "You can also refresh a source by hand"],
              [`Chatbase ([docs](${SRC.chatbase}))`, "Weekly, on certain plans only", "Manual re-sync is available on every plan"],
              [`SiteGPT ([docs](${SRC.sitegpt}))`, "Daily, weekly or monthly, depending on the plan", "Auto-sync leaves content from pages you have deleted"],
              [`Channel Talk ([docs](${SRC.channel}), in Japanese)`, "No automatic updates; it keeps the content as it was at import", "Re-import is limited to once every two hours"],
            ],
            caption: "Checked in each company's official help on 17 December 2026. This is not a ranking; use it as a list of things to look up for your own service.",
          },
          after: [
            "Two habits follow. On the day you change a price or your hours, re-sync by hand. When you delete a page, check that it has gone from the chatbot too.",
            `Where a fact sits on the page also matters. Intercom removes navigation, headers, footers and pop-ups by default before it imports a page ([docs](${SRC.intercom})). If your hours or phone number appear only in the footer, the chatbot may never have seen them. Put important facts in the body of a page.`,
          ],
        },
        {
          heading: "AI search is unlikely to see what your chatbot says",
          paragraphs: [
            "It is tempting to think that a detailed chatbot must also help in AI search. They are separate things.",
          ],
          list: [
            `Google says that Search does not interact with your page ([Google](${SRC.lazy})). You cannot count on it finding an answer that appears only after someone opens a window and types a question.`,
            `In data Vercel published in 2024, the crawlers for ChatGPT and Claude fetched JavaScript files but did not run them ([Vercel](${SRC.vercel})). Chat windows are usually added to the page by JavaScript.`,
            "A chat answer has no address of its own, so there is nothing for an AI to link to as a source.",
          ],
          after: [
            "We found no primary source showing that adding a chatbot makes AI tools cite you more, and none showing that it hurts. Treat them as two jobs: the chatbot guides people who have already arrived, while page text serves both those visitors and outside AI tools. [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering) explains the technical side.",
          ],
        },
        {
          heading: "Step 1: Choose one source-of-truth page per fact",
          paragraphs: [
            "Make a spreadsheet with four columns: the fact, its source-of-truth page, who owns it, and when it was last checked. Start with the facts that would cost a customer money or time if they were wrong.",
          ],
          table: {
            head: ["Fact", "Typical source of truth", "Where old copies hide"],
            rows: [
              ["Prices and extra charges", "Pricing page", "Blog posts, old offers, PDF price lists"],
              ["Opening hours and closures", "Location or visit page", "Footer, holiday notices, the booking screen"],
              ["Cancellation and returns", "Terms, or a dedicated policy page", "FAQ, booking confirmation emails"],
              ["Service area and delivery charges", "Service area or delivery page", "Home page copy, product pages"],
              ["Who the service is and is not for", "Service page", "FAQ, answers typed into the chatbot"],
              ["Contact and emergency details", "About or contact page", "Old press releases, job pages"],
            ],
          },
          after: [
            "When another page needs to mention the same fact, link to the source of truth instead of repeating the figures. Fewer copies mean fewer places to forget.",
          ],
        },
        {
          heading: "Step 2: Compare chatbot, page and AI search with 20 questions",
          paragraphs: [
            `Published methods for testing before launch use larger sets. One grades about 100 past enquiries as correct, declined, minor error or serious error ([issoh](${SRC.issoh}), in Japanese). Another takes 50 to 100 real messages and checks the source, correctness, completeness and handover ([eesel](${SRC.eesel})). Both suit companies with plenty of enquiries.`,
            "For a small business that wants to repeat the check every month, 20 questions is a realistic start. That number is our own rule of thumb for what fits in one sitting; it has no statistical basis.",
          ],
          list: [
            "Money: five questions (total price, extras, payment methods, cancellation charge, refunds)",
            "Hours and place: four (open today, public holidays, parking, service area)",
            "Eligibility: four (first visit, age, what to bring, when you would say no)",
            "Recent changes: three (prices, hours or services changed in the past three months)",
            "Off-limits topics: two (a diagnosis, legal judgement or promise of a special discount)",
            "Things your site does not cover: two (does it admit that, and pass the person to a human?)",
          ],
          after: [
            "Take the questions a stranger might ask when choosing a business, and put them to ChatGPT and Perplexity too, with your business name. If only the chatbot is wrong, the problem is in the chatbot. If both are wrong, suspect your pages or outside listings. AI answers vary by day and by wording, so do not judge from one try.",
          ],
        },
        {
          heading: "A record you can copy",
          paragraphs: ["Log each wrong answer in this form. The details below are invented."],
          code: LOG_EN,
          after: [
            "Three grades are enough: right (matches the page), incomplete (not wrong, but a condition is missing) and wrong (contradicts the page). Treat any wrong answer about money, safety, contracts or dates as serious. Until it is fixed, stop the chatbot answering that topic and send people to a person.",
          ],
        },
        {
          heading: "Step 3: Correct the pages in WordPress, then re-sync",
          list: [
            "Use the search box on the Posts and Pages screens to look for the old price or old hours exactly as written. Bring each result into line with the source of truth. Menus, widgets and footers do not show up in that search, so check them separately.",
            "Decide what to do with expired offers and old announcements before deleting them. If you keep one as a record, say at the top when it ended and link to the current page.",
            "Look for old PDF price lists in the media library. Removing the link from a page does not remove the file's address.",
            "Clear your caching plugin and any server cache, then confirm the new text while logged out. If the old page is still being served, the chatbot will import the old text again.",
            "Re-sync the changed pages in the chatbot's admin screen, and wait until it finishes.",
            "Exclude cart pages, member pages, test pages and expired offers from what the chatbot reads.",
            "Check whether saved Q&As or instructions contain prices or hours. If they do, add them to your spreadsheet as items to update along with the page.",
            "Ask the same question three ways. Start a new conversation each time so earlier messages do not influence the answer.",
          ],
          after: [
            "Do not change all your AI crawler settings just to help the chatbot. The way a chatbot reads your site is separate from AI search crawlers. If it cannot read a page, check only the crawler name that the service documents. Our guide to [robots.txt and AI crawlers](/guide/robots-txt-ai-crawlers) covers the rest.",
          ],
        },
        {
          heading: "Step 4: Turn chat questions into page content",
          paragraphs: [
            "Chat history holds questions in customers' own words, which makes it a good way to find answers your pages lack. Go through it once a month.",
          ],
          list: [
            "List the questions the chatbot could not answer and those it passed to a person. Remove names, contact details, health information and order numbers at this point.",
            "Group similar questions. Pick the most frequent ones and those where a mistake would do harm.",
            "Decide which page each answer belongs on: pricing questions on the pricing page, conditions on the service page. Do not pile everything into the FAQ.",
            "Use a heading close to the question, answer it in the first sentence or two, and put exceptions and conditions underneath.",
            "Publish, re-sync, and swap the question into your set of 20.",
          ],
          after: [
            "Do not publish chat transcripts as they are. They can contain personal data, and you would be adding pages of AI-written text that nobody has checked. Have someone who knows the facts write the answer. See [FAQ pages for AI search](/guide/faq-page-ai-search) for layout.",
          ],
        },
        {
          heading: "Who is responsible for a wrong answer? Two documents to know",
          paragraphs: [
            `On 14 February 2024, a tribunal in British Columbia, Canada, sided with a customer who had relied on Air Canada's chatbot and ordered the airline to pay C$812.02 in total. The chatbot said a reduced bereavement fare could be claimed within 90 days of the ticket being issued. The airline page it linked to said the policy did not apply once travel was complete ([decision](${SRC.moffatt})).`,
            "The tribunal said the chatbot was still part of Air Canada's website, and that the customer had no reason to know one section was accurate and another was not. Having the right information on a page was not a defence. It was a small claim in one Canadian province, but it shows clearly why pages and chatbot should be compared.",
            `In Japan, the Ministry of Economy, Trade and Industry published a guide to civil liability in the use of AI on 9 April 2026 ([METI](${SRC.meti}), in Japanese). Case 7 in its overview describes a course provider whose AI wrongly says that a course qualifies for public funding. The overview says it is difficult at present to set out each party's responsibility for this kind of system. For the business using the AI, it raises two points: building and running the process properly, and having people in place to verify the output ([overview](${SRC.metiPdf}), in Japanese).`,
          ],
          after: [
            "This section summarises documents and is not legal advice. We read METI's overview, not the full guide. If your chatbot answers questions about contracts or compensation, ask a lawyer in your country.",
          ],
        },
        {
          heading: "What to do on update days and every month",
          table: {
            head: ["When", "What to do"],
            rows: [
              ["You change a price, hours or a condition", "Update the source of truth, search for and fix other copies, clear the cache, re-sync, then ask that question three times"],
              ["You delete a page", "Ask the chatbot about it. If the content is still there, remove it by hand"],
              ["Every month", "Run the 20 questions, review unanswered ones, and add one to three answers to your pages"],
              ["Before holidays or a temporary closure", "Ask about the closure dates. Afterwards, make sure the notice is not feeding old answers"],
              ["You change service or plan", "Check that automatic re-syncing still runs, and when it last did"],
            ],
          },
          after: [
            "For how to write closures, see [opening hours and holidays in AI search](/guide/business-hours-holidays-ai-search).",
          ],
        },
        {
          heading: "What Nurevo does and does not do here",
          paragraphs: [
            `[Nurevo AEO](${WP_ORG}) is a free WordPress plugin that publishes your business facts in forms outside AI tools can read. It does not include a chatbot and does not check a chatbot's answers. Use the steps above for that.`,
          ],
          list: [
            "Questions and answers you enter appear on the page where you place the Nurevo FAQ block, with FAQPage structured data on that page only. The visible text and the structured data share one source, so they are less likely to disagree.",
            "Address, phone and opening hours go into structured data and llms.txt. Nurevo does not overwrite what you typed, so you must update the settings when a fact changes. Add a line for it in your spreadsheet.",
            "You can leave individual pages, such as an expired offer, out of llms.txt. Excluding them from the chatbot is a separate setting in the chatbot.",
            "For connected sites, Nurevo asks Perplexity three questions a month based on your type of business and area, and records whether your business or site appeared. That measures outside visibility, not whether your chatbot is right.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Prices, hours, conditions and contact details each have one source-of-truth page.",
            "Important facts are in body text, not only in the footer or an image.",
            "You know how often your chatbot re-reads the site and when it last did.",
            "You have a list of hand-entered Q&As and instructions.",
            "You ran 20 questions and noted the source page for each answer.",
            "Topics with serious errors go to a person until they are fixed.",
            "Important answers that existed only in chat are now on a page.",
            "The chat window says that an AI is answering and how to reach a person.",
            "Your price-change routine includes re-syncing and re-testing.",
          ],
        },
      ],
      faqs: [
        { q: "Can I fix it by telling the chatbot to be accurate?", a: "Not by itself. If it holds an old copy or your pages disagree, its source is still wrong. Use instructions to set behaviour, such as admitting when something is not on the site and offering a contact. Keep prices and hours on pages." },
        { q: "If I have an FAQ page, do I need a chatbot?", a: "Perhaps not, if you get few questions and the answers are fixed. A chatbot helps when a large site is hard to search or you want to guide people outside working hours. Either way, the answers need to exist as page text." },
        { q: "Will a chatbot help my business appear in ChatGPT?", a: "We found no primary source that says so. Chat answers appear only after interaction and have no address of their own, so they cannot replace a page that an AI can cite. Put the same answers in your page text." },
        { q: "I changed a price, but the chatbot still quotes the old one. Why?", a: "Check in this order: whether the re-sync finished, whether a cache is serving the old page, whether a saved Q&A has the old price, and whether another page or PDF does. Until it is fixed, have the chatbot send pricing questions to your pricing page." },
        { q: "Is a notice saying \"AI answers may contain errors\" enough?", a: "It helps visitors, but it is no reason to leave errors in place. How far it limits your responsibility depends on how it is shown, your contracts and local law, so ask a professional. Blocking serious errors and checking regularly come first." },
        { q: "Can I paste chat logs into another AI tool to analyse them?", a: "Remove personal data first. Then check the purposes stated in your privacy policy, your chatbot contract, and how the AI tool handles data. If in doubt, counting question types by hand is still useful." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Once your pages are right, see whether outside AI can read them",
        body: "Enter a URL to check structured data, llms.txt and AI crawler access. It is free and needs no sign-up. It does not test your chatbot's answers, so use the 20 questions for that.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: "Intercom, HubSpot, Chatbase, SiteGPT, Channel Talk, ChatGPT, Claude, Perplexity, Google, Vercel, WordPress and Air Canada are trademarks or names of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
