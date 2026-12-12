// Content page: how to see visits from AI search (ChatGPT, Perplexity, Gemini,
// Copilot, Claude...) in Google Analytics 4, after GA4 added the built-in
// "AI Assistant" default channel (May 2026). What the built-in channel counts
// and misses, a custom channel group that matches on session source, landing
// pages and key events, the traffic GA4 cannot see (Direct, AI Overviews in
// Organic Search, mentions without a click), WordPress tagging checks, and a
// monthly record. Distinct from measure-ai-visibility (mention rate in
// answers), search-console-ai-features (Google side), bing-webmaster-ai-
// performance (Bing citations) and how-to-appear-in-chatgpt (getting cited):
// this page is only about reading clicks from AI in GA4.
//
// Written 2026-12-12 20時 (JST).
//
// Outside facts and where they were read (2026-12-12):
// - Google Analytics Help, default channel group (ja, answer 9756891): "AI
//   アシスタント" channel = sources such as ChatGPT, Gemini, Deepseek, Copilot,
//   Grok; Google AI Overviews and AI Mode excluded. Rule: medium exactly
//   matches "ai-assistant"; when the referrer URL matches the AI assistant
//   list, medium is set to "ai-assistant" and campaign to "(ai-assistant)".
//   Organic Search explicitly includes AI Overviews and AI Mode. Referral =
//   medium referral / app / link. Channel definitions cannot be changed.
//   The English version was not readable (permission not granted).
// - Google Analytics Help, campaigns and traffic sources (ja, 11242841):
//   source / medium dimensions; sessions with no referrer information are
//   processed as no-referrer (Direct).
// - SEJ, 2026-05-14 (Matt G. Southern): channel added; ChatGPT, Gemini,
//   Claude named; full referrer list not published; no-referrer traffic
//   still Direct.
// - SEJ, 2026-07-15 (Itamar Blauer): chatgpt.com split across AI Assistant,
//   Referral and Unassigned (medium (not set)); not retroactive; Perplexity
//   lands in Referral in their data; AI Overviews in Organic; fix = custom
//   channel that matches on source; warns against bare "google" / "gpt".
// - Clique Studios, 2026-09-19: Claude not on the live definition page as of
//   that date; medium overwritten to ai-assistant; not retroactive; post-click
//   only. koukoku.jp (2026-12-10 update) says Perplexity is classified into AI
//   Assistant on its own property — conflicting reports, so the page tells
//   readers to check their own data.
// - OpenAI publishers and developers FAQ (12627856, read 2026-11 for
//   how-to-appear-in-chatgpt): ChatGPT search links carry utm_source=
//   chatgpt.com.
// - Ahrefs (2025-04-04, updated 2026-05-31): LLMs about 0.1% of traffic in
//   their research; wordcount.com example Nov 2024 - Mar 2025: search 2.3M,
//   direct 1.3M, LLM 3.7K unique visitors.
// - Analytics Mania (2026-05-12, modified 2026-11-13): custom channel groups
//   limited to two per property (vendor statement, not verified on Google).
// Not used: unsourced "35-70% of AI visits have no referrer" (ITmedia blog),
// vendor benchmarks quoted second-hand (Conductor via Swydo), the reported
// ChatGPT referral drop in Oct 2026 (not verified at the source).
//
// Nurevo facts (readme 0.9.x): Free AI check — once a month, connected Free
// and Standard sites ask Perplexity three customer-style questions and show
// whether the business was named or the site cited; Pro (beta) AI visibility
// measurement with competitor comparison and history; currently Perplexity.
// The plugin does not install a GA4 tag and does not read GA4 data.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const REGEX = String.raw`^(.*\.)?(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com|grok\.com|meta\.ai)$`;
const SRC = {
  channelJa: "https://support.google.com/analytics/answer/9756891?hl=ja",
  channelEn: "https://support.google.com/analytics/answer/9756891?hl=en",
  sourcesJa: "https://support.google.com/analytics/answer/11242841?hl=ja",
  sourcesEn: "https://support.google.com/analytics/answer/11242841?hl=en",
  sejNews: "https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/",
  sejHow: "https://www.searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133/",
  clique: "https://cliquestudios.com/university/resources/ga4-ai-assistant-channel",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/seo/%e7%94%9f%e6%88%90ai%e6%a4%9c%e7%b4%a2%e3%81%8b%e3%82%89%e3%81%ae%e6%b5%81%e5%85%a5%e3%82%92ga4%e3%81%a7%e8%a8%88%e6%b8%ac%e3%81%97aio%e6%96%bd%e7%ad%96%e3%81%ae%e5%8a%b9%e6%9e%9c%e3%82%92%e6%a4%9c/",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  ahrefsEn: "https://ahrefs.com/blog/track-analyze-ai-traffic/",
  ahrefsJa: "https://ahrefs.com/ja/blog/track-analyze-ai-traffic/",
  mania: "https://www.analyticsmania.com/post/ai-traffic-in-google-analytics-4/",
};

export default {
  slug: "ga4-ai-referral-traffic",
  targetQueries: [
    "GA4 AI 流入 確認",
    "GA4 AIアシスタント チャネル",
    "ChatGPT 流入 GA4 正規表現",
    "track AI traffic GA4",
    "GA4 AI assistant channel",
    "GA4 custom channel group AI regex",
  ],
  related: ["measure-ai-visibility", "search-console-ai-features", "bing-webmaster-ai-performance", "how-to-appear-in-chatgpt", "perplexity-citations"],
  locales: {
    ja: {
      title: "AI検索からのアクセスをGA4で確認する方法と正規表現 | Nurevo",
      description: "GA4の「AIアシスタント」チャネルが数えるもの・数えないもの、参照元で絞る自作チャネルの正規表現、着地ページとキーイベントの見方、WordPressでの確認と毎月の記録の仕方。",
      h1: "AI検索からのアクセスをGA4で確認する方法：「AIアシスタント」チャネルと自作チャネル、数えられない訪問",
      lead: "GA4では、2026年5月に追加されたデフォルトチャネル「AIアシスタント」を見れば、ChatGPT・Gemini・Copilotなどから来た訪問の多くがわかります。ただし、同じChatGPTからの訪問が「参照」や「Unassigned」にも分かれること、Perplexityなど一部のサービスが入らない場合があること、GoogleのAIによる概要・AIモードは「オーガニック検索」に数えられることから、この数字だけでは足りません。参照元（セッションの参照元）で絞る自作のチャネルを1つ作り、着地ページとキーイベントまで見るのが確実です。",
      intro: [
        "作成日：2026年12月12日（JST）。GA4のチャネルの定義は、同日にGoogleアナリティクスのヘルプ（日本語版）で確かめました。英語版のヘルプは今回読めていないため、日本語版の記述をもとにしています。",
        "この記事は「AIの回答からクリックされて来た訪問を、GA4でどう読むか」に絞っています。AIの回答に名前が出たかどうか（クリックされない登場）の測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)、Google側の見方は[Search ConsoleでAIによる概要を見る](/guide/search-console-ai-features)、Bingの引用数は[Bing Webmaster ToolsのAI Performance](/guide/bing-webmaster-ai-performance)にまとめています。",
        "先に大事な前提を書きます。AIの回答は日々変わり、AIからの訪問はまだ多くのサイトで全体のごく一部です。少ない数字の上下で一喜一憂せず、毎月同じ条件で記録して傾向を見てください。",
      ],
      sections: [
        {
          heading: "GA4の「AIアシスタント」チャネルとは",
          paragraphs: [
            `Googleアナリティクスのヘルプでは、「AIアシスタント」を、ChatGPT・Gemini・Deepseek・Copilot・Grok などのソースからユーザーがサイトに来るときのチャネルと説明しています。判定のしくみは、参照元のURLがGoogleの持つAIアシスタントの一覧に当たると、メディアを「ai-assistant」、キャンペーンを「(ai-assistant)」に書き換え、そのメディアでチャネルを決めるというものです。GoogleのAIによる概要とAIモードは除外され、「オーガニック検索」に入ると明記されています（[Googleアナリティクス ヘルプ：デフォルト チャネル グループ](${SRC.channelJa})）。`,
            `このチャネルは2026年5月に追加されたと報じられています。それまでAIからの訪問は、ふつう「参照」に入っていました。Googleは判定に使う一覧の全体を公開していません（[Search Engine Journal、2026-05-14](${SRC.sejNews})）。デフォルトのチャネルの定義は、利用者が変えることはできません。`,
          ],
        },
        {
          heading: "「AIアシスタント」だけを見ると少なく出る理由",
          paragraphs: [
            "上位の記事や実際のデータで指摘されている「漏れ」は、次の6つです。自社のGA4で、どれがどのくらい起きているかを最初に確かめます。",
          ],
          table: {
            head: ["漏れ", "何が起きるか", "どこに入るか"],
            rows: [
              ["同じサービスが3つに分かれる", "chatgpt.com からの訪問が、判定されたもの・されなかったもの・メディアが空のものに分かれる", "AIアシスタント／参照／Unassigned"],
              ["一覧にないサービス", "Googleの説明に名前がないサービス（Perplexityなど）は判定されないことがある。Perplexityが入ったという報告と、参照に残るという報告の両方がある", "参照"],
              ["参照元が付かない訪問", "AIのアプリからブラウザに移ったとき、URLをコピーして貼ったときなど", "ノーリファラー（Direct）"],
              ["GoogleのAI機能", "AIによる概要・AIモードからのクリック", "オーガニック検索（分けられない）"],
              ["追加前のデータ", "さかのぼって振り分け直されない", "2026年5月より前は参照のまま"],
              ["クリックされない登場", "回答に名前が出ても、クリックがなければGA4には何も残らない", "どこにも入らない"],
            ],
            caption: "出典：Googleアナリティクス ヘルプ、Search Engine Journal（2026-07-15）、Clique Studios（2026-09-19）、koukoku.jp（2026-12-10更新）。Perplexityの扱いは記事によって違うため、自社のデータで確かめてください。",
          },
          after: [
            `表の出典：[Search Engine Journal（2026-07-15）](${SRC.sejHow})、[Clique Studios（2026-09-19）](${SRC.clique})、[koukoku.jp（2026-12-10更新）](${SRC.koukoku})。`,
            `「Unassigned」に入る理由の一つは、ChatGPTの検索結果のリンクに utm_source=chatgpt.com が付くことです（[OpenAI：パブリッシャー向けFAQ](${SRC.openaiFaq})）。GA4は参照元よりURLのパラメータを優先するため、utm_source だけが付いてメディアがない訪問は、参照元が chatgpt.com、メディアが (not set) になり、どのチャネルの条件にも当たらないことがあります（[Search Engine Journal](${SRC.sejHow})）。`,
            "もう一つの注意は、判定された訪問のメディアが「ai-assistant」に書き換わることです。以前に「メディアが referral で参照元が chatgpt.com」という条件でセグメントや絞り込みを作っていた場合、2026年5月以降はその条件に当たらなくなっています。",
          ],
        },
        {
          heading: "まず5分で確かめる：今あるレポートの見方",
          list: [
            "［レポート］＞［集客］＞［トラフィック獲得］を開き、期間を直近28日にする。",
            "表の左上のディメンションが「セッションのデフォルト チャネル グループ」になっていることを確かめ、「AI アシスタント」の行を見る。",
            "ディメンションを「セッションの参照元 / メディア」に切り替え、検索窓に chatgpt と入れる。chatgpt.com / ai-assistant、chatgpt.com / referral、chatgpt.com / (not set) の3つが並んでいれば、上の表の「3つに分かれる」が起きています。",
            "同じように perplexity、gemini、copilot、claude と入れ、どのメディアに入っているかをメモする。",
            "「AI アシスタント」の行の数字と、メモした行を全部足した数字を比べる。差が大きいほど、次の自作チャネルが役に立ちます。",
          ],
        },
        {
          heading: "参照元で絞る自作チャネルを作る",
          paragraphs: [
            "デフォルトの定義は変えられないので、カスタムのチャネルグループを作ります。条件を「メディア」ではなく「参照元」にするのがポイントです。参照元はメディアの書き換えや (not set) の影響を受けないため、3つに分かれた訪問を1つにまとめられます。",
          ],
          list: [
            "［管理］＞［データの表示］＞［チャネル グループ］を開き、新しいチャネルグループを作る（既定のグループをコピーして作ると、他のチャネルの条件がそのまま使えます）。",
            "「新しいチャネルを追加」で、名前を「AI検索（自作）」などにする。",
            "条件を「セッションの参照元」「正規表現に一致」にして、下の正規表現を貼る。",
            "このチャネルを並び順のいちばん上に移す。チャネルは上から順に判定され、先に「参照」や「Unassigned」の条件に当たると、自作チャネルまで届かないためです。",
            "保存し、［トラフィック獲得］のディメンションの選択から、作ったチャネルグループに切り替えて数字を見る。",
          ],
          after: [
            `作れるカスタムのチャネルグループの数には上限があります（Analytics Maniaは1プロパティ2つと説明しています：[Analytics Mania](${SRC.mania})）。他の用途ですでに使っている場合は、そのグループに「AI検索（自作）」のチャネルを足すほうが無理がありません。カスタムのチャネルグループは過去のデータにもさかのぼって適用されるため、2026年5月より前の「参照」の分も同じ物差しで並べられます。`,
          ],
        },
        {
          heading: "そのまま使える正規表現と、書くときの注意",
          paragraphs: [
            "セッションの参照元に入るのは、chatgpt.com のようなホスト名です（https:// やパスは付きません）。サブドメイン付き（www. など）にも当たり、関係のないサイトに当たらないよう、前後を固定した形にしています。",
          ],
          code: REGEX,
          after: [
            "「google」や「gpt」だけの短い語を入れないでください。google.com や google.co.jp（オーガニック検索）や、名前に gpt を含む関係のないサイトまで拾ってしまいます。Gemini は gemini.google.com と完全に書きます。",
            "一覧は増えたり変わったりします。毎月、［トラフィック獲得］を「セッションの参照元」で並べ、知らないAIサービスのホスト名が出ていないかを確かめ、必要なら足します。自社のGA4に実際に出た値を足すのが確実です。",
            "bing.com はオーガニック検索として扱われるため、この正規表現には入れていません。BingのCopilotの回答からの訪問と、通常のBing検索からの訪問はGA4では分けられないため、Bing側の数字は[Bing Webmaster ToolsのAI Performance](/guide/bing-webmaster-ai-performance)で見ます。",
          ],
        },
        {
          heading: "どのページに来て、何をしたか：着地ページとキーイベント",
          paragraphs: [
            "人数より役に立つのは、AIから来た人が「どのページに着いて」「問い合わせや予約をしたか」です。AIがどのページを出典に選んでいるかの手がかりにもなります。",
          ],
          list: [
            "問い合わせ・予約・電話タップなど、成果にあたるイベントを［管理］＞［データの表示］＞［イベント］でキーイベントにしておく（すでにある場合は、正しく記録されているかを［リアルタイム］で自分で試して確かめる）。",
            "［探索］＞［自由形式］を作り、ディメンションに「セッションの参照元」と「ランディング ページ + クエリ文字列」、指標に「セッション」「エンゲージメント率」「キーイベント」を入れる。",
            "フィルタで「セッションの参照元」が上の正規表現に一致するものだけにする。",
            "行に「ランディング ページ」、列に「セッションの参照元」を置くと、AIごとにどのページへ人が来ているかが一目でわかる。",
            "トップページ以外が多く並んでいれば、AIはそのページを出典にしています。そのページの事実（料金・営業時間・対応エリアなど）が最新かを先に確かめます。",
          ],
          after: [
            "ランディングページが「(not set)」になる行が多いときは、ページを表示する前にセッションが始まっている可能性があり、タグの入れ方を見直します。",
          ],
        },
        {
          heading: "GA4に見えない分を補う",
          table: {
            head: ["見えないもの", "補う方法"],
            rows: [
              ["GoogleのAIによる概要・AIモードからのクリック", "GA4では分けられない。Search Consoleで見る（[Search ConsoleでAIによる概要を見る](/guide/search-console-ai-features)）"],
              ["BingのCopilotの回答に出た回数", "Bing Webmaster ToolsのAI Performance"],
              ["参照元が付かずDirectに入った訪問", "問い合わせフォームに「当社を何で知りましたか」の選択肢（ChatGPTなどのAI）を足す。電話の受付でも同じことを聞く"],
              ["回答に名前が出たが、クリックされなかった", "決めた質問をAIに定期的に聞いて記録する（[AIでの登場率の測り方](/guide/measure-ai-visibility)）"],
              ["AIのクローラーがページを読んだか", "サーバーのアクセスログで OAI-SearchBot・PerplexityBot などの来訪を探す（[robots.txtとAIクローラー](/guide/robots-txt-ai-crawlers)）"],
            ],
          },
          after: [
            `数の大きさの感覚として、Ahrefsは2025年の時点で、LLM（AIチャット）からの訪問は同社の調べでトラフィックのおよそ0.1%とし、例に挙げたサイトでは検索が約230万、LLMが約3,700ユニークユーザーでした（[Ahrefs](${SRC.ahrefsJa})）。業種やサイトによって大きく違いますが、AIからの訪問が全体のごく一部でも、問い合わせにつながっている割合が高ければ見る価値があります。`,
          ],
        },
        {
          heading: "WordPressで先に確かめること",
          paragraphs: [
            "数字がおかしいときの原因は、AIではなくタグの入れ方であることがよくあります。WordPressでは次の点を確かめます。",
          ],
          list: [
            "GA4のタグが1つだけ入っている：Site Kit by Google、テーマの設定欄（SWELL・Lightningなどの「アクセス解析」の項目）、Googleタグマネージャー、ヘッダーに直接貼ったコードのうち、2か所以上で同じ測定IDを入れていると、ページビューが二重になります。ブラウザでページのソースを開き、測定ID（G-から始まる値）がいくつ出るかを数えます。",
            "リダイレクトでURLのパラメータが消えていない：http から https、末尾のスラッシュの有無、旧URLから新URLへの転送などで、utm_source が落ちていないかを、?utm_source=test を付けたURLを開いて確かめます。",
            "Cookieの同意バナーの設定：同意を得るまで計測しない設定の場合、AIから来た人も同意しなければ数に入りません。設定どおりの動きかどうかを知っておきます。",
            "キャッシュ系のプラグイン：タグをあとから入れた場合、キャッシュを消さないと古いページが配られ、タグのないページが残ることがあります。",
            "社内のアクセス：自分たちのアクセスを除外していないと、テストでChatGPTのリンクを何度も押した分が数字に入ります。",
          ],
        },
        {
          heading: "毎月の記録の雛形",
          table: {
            head: ["項目", "見る場所", "例"],
            rows: [
              ["AI検索（自作）のセッション", "トラフィック獲得（自作のチャネルグループ）", "AIごとの内訳も書く"],
              ["うちデフォルトの「AIアシスタント」", "トラフィック獲得（デフォルト）", "差が大きければ漏れが多い"],
              ["AIから来た人のキーイベント", "探索（自由形式）", "問い合わせ・予約の数"],
              ["AIからの着地ページ上位5つ", "探索（自由形式）", "そのページの事実を更新したか"],
              ["新しく出たAIのホスト名", "参照元の一覧", "正規表現に足したか"],
              ["フォームの「AIで知った」の数", "問い合わせの記録", "GA4に見えない分"],
              ["その月にしたこと", "作業の記録", "料金ページを直した、など"],
            ],
          },
          after: [
            "AIからのセッションは数が少ないため、1か月の増減は偶然の影響を強く受けます。3か月以上並べて、作業をした月の前後で変化があったかを見るようにします。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン）は、GA4のタグを入れたり、GA4のデータを読んだりはしません。GA4は「クリックされて来た訪問」を見る道具で、Nurevo AEOは「AIが正しく読める状態か」と「AIの回答に名前が出ているか」を見る道具、と役割が分かれています。",
            "無料プランと Standard（月3,000円）では、月に1回、業種と地域から作ったお客様が聞きそうな質問を3つ Perplexity に聞き、回答に店や会社の名前が出たか、サイトが出典に使われたかを表示します。Pro（月14,800円〜、ベータ）では、登場率を競合と比べて推移で見られます（現在の計測は Perplexity）。GA4の数字と並べると、「名前は出ているのにクリックが少ない」「クリックは来ているのに名前が出る質問が少ない」といった違いがわかります。",
            `まずは[無料のチェック](/check)で、構造化データ・llms.txt・AIクローラーの許可など、AIが読む情報の状態を確かめられます。WordPressなら[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "トラフィック獲得で「AI アシスタント」の行を確認した",
            "「セッションの参照元 / メディア」で chatgpt.com などが何行に分かれているかを見た",
            "参照元で絞る自作チャネルを作り、並び順のいちばん上に置いた",
            "正規表現に「google」「gpt」だけの短い語を入れていない",
            "問い合わせ・予約などをキーイベントにして、AIから来た人の成果を見ている",
            "AIからの着地ページ上位のページの事実が最新である",
            "GA4のタグが二重に入っていない",
            "AIによる概要はSearch Console、CopilotはBing Webmaster Toolsで別に見ている",
            "問い合わせフォームに「何で知ったか」の選択肢がある",
            "毎月同じ項目を記録し、3か月以上で傾向を見ている",
          ],
        },
      ],
      faqs: [
        { q: "GA4でAIからの流入はどこで見られますか？", a: "［集客］＞［トラフィック獲得］で、デフォルトのチャネルグループの「AI アシスタント」を見ます。ただし同じサービスが参照やUnassignedにも分かれるため、「セッションの参照元」で絞る自作のチャネルを作ると漏れが少なくなります。" },
        { q: "PerplexityはAIアシスタントのチャネルに入りますか？", a: "Googleのヘルプの説明には名前がなく、入ったという報告と参照に残るという報告の両方があります。自社のGA4で「セッションの参照元 / メディア」を perplexity で絞り、メディアが ai-assistant か referral かを確かめてください。" },
        { q: "AIによる概要やAIモードからのアクセスは分けられますか？", a: "GA4では分けられません。Googleのヘルプでは、AIによる概要とAIモードはオーガニック検索に含まれると説明されています。Search Consoleで見てください。" },
        { q: "過去のChatGPTからの流入も「AIアシスタント」に入りますか？", a: "さかのぼって振り分け直されないため、2026年5月の追加より前は参照のままです。参照元で絞るカスタムのチャネルグループなら、過去の分も同じ条件で並べられます。" },
        { q: "正規表現はどこに貼りますか？", a: "カスタムのチャネルグループのチャネルの条件で、「セッションの参照元」「正規表現に一致」を選んで貼ります。探索のフィルタでも同じ正規表現を使えます。" },
        { q: "AIからの訪問がとても少ないのですが、対策は失敗ですか？", a: "そうとは限りません。参照元が付かずDirectに入る訪問や、名前を見てから検索して来る人はAIの数に入りません。回答への登場の記録や、問い合わせ時の「何で知ったか」と合わせて判断してください。" },
        { q: "Nurevo AEOを入れるとGA4にAIの数字が出ますか？", a: "出ません。Nurevo AEOはGA4とは連携せず、AIが読む情報の整備と、AIの回答への登場の確認を担当します。GA4の数字と並べて使ってください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Google、Googleアナリティクス、Search Console、Gemini、Site Kit、Microsoft、Bing、Copilot、Bing Webmaster Tools、ChatGPT、OpenAI、Perplexity、Claude、DeepSeek、Grok、Meta AI、Ahrefs、Analytics Mania、Search Engine Journal、Clique Studios、SWELL、Lightning、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },

    en: {
      title: "Track AI Search Traffic in GA4: Built-in Channel and Regex | Nurevo",
      description: "What GA4's AI Assistant channel counts and misses, a source-based custom channel with a ready regex, landing pages and key events, WordPress checks and a monthly record.",
      h1: "How to track AI search traffic in GA4: the AI Assistant channel, a custom channel, and the visits you cannot see",
      lead: "Since May 2026, GA4's default channel group has an \"AI Assistant\" channel, and it shows most visits from ChatGPT, Gemini, Copilot and similar tools. It is not enough on its own: visits from the same ChatGPT source also land in Referral and Unassigned, some services such as Perplexity may not be classified, and Google's AI Overviews and AI Mode are counted as Organic Search. The reliable approach is one custom channel that matches on session source, followed by a look at landing pages and key events.",
      intro: [
        "Written December 12, 2026 (JST). GA4's channel definitions were checked that day in the Google Analytics Help Center (Japanese version). We could not read the English version this time, so the descriptions below follow the Japanese page.",
        "This guide is only about reading clicks from AI answers in GA4. For whether your name appears in answers (mentions without a click), see [how to measure AI visibility](/guide/measure-ai-visibility); for Google's side, [AI Overviews in Search Console](/guide/search-console-ai-features); for Bing citations, [Bing Webmaster Tools AI Performance](/guide/bing-webmaster-ai-performance).",
        "One caveat first. AI answers change from day to day, and for most sites AI visits are still a small share of the total. Do not read much into small swings; record the same numbers every month and look at the trend.",
      ],
      sections: [
        {
          heading: "What GA4's AI Assistant channel is",
          paragraphs: [
            `The Google Analytics Help Center describes \"AI Assistant\" as the channel for visits from sources such as ChatGPT, Gemini, Deepseek, Copilot and Grok. When the referrer URL matches Google's list of AI assistants, GA4 sets the medium to \"ai-assistant\" and the campaign to \"(ai-assistant)\", and the channel is decided by that medium. Google AI Overviews and AI Mode are excluded and are stated to be part of Organic Search ([Google Analytics Help: default channel group](${SRC.channelEn})).`,
            `The channel was reported as added in May 2026. Before that, AI visits normally landed in Referral. Google has not published its full list of recognised referrers ([Search Engine Journal, 2026-05-14](${SRC.sejNews})). Default channel definitions cannot be edited.`,
          ],
        },
        {
          heading: "Why the AI Assistant channel alone undercounts",
          paragraphs: [
            "Top articles and real data point to six gaps. Start by checking which of them happen in your own property, and how much.",
          ],
          table: {
            head: ["Gap", "What happens", "Where it goes"],
            rows: [
              ["One source, three channels", "Visits from chatgpt.com split into classified, unclassified and empty-medium sessions", "AI Assistant / Referral / Unassigned"],
              ["Services not on the list", "Services not named in Google's description (such as Perplexity) may not be classified. There are reports both that Perplexity is now included and that it stays in Referral", "Referral"],
              ["Visits with no referrer", "Moving from an AI app to a browser, copying and pasting a URL", "Direct (no referrer)"],
              ["Google's AI features", "Clicks from AI Overviews and AI Mode", "Organic Search (cannot be split out)"],
              ["Data from before the change", "Not reprocessed", "Stays in Referral before May 2026"],
              ["Mentions without a click", "Your name appears in an answer, but nobody clicks: GA4 records nothing", "Nowhere"],
            ],
            caption: "Sources: Google Analytics Help, Search Engine Journal (2026-07-15), Clique Studios (2026-09-19), koukoku.jp (updated 2026-12-10, Japanese). Reports on Perplexity differ, so check your own data.",
          },
          after: [
            `Table sources: [Search Engine Journal (2026-07-15)](${SRC.sejHow}), [Clique Studios (2026-09-19)](${SRC.clique}), [koukoku.jp (updated 2026-12-10, Japanese)](${SRC.koukoku}).`,
            `One reason for Unassigned: links in ChatGPT search results carry utm_source=chatgpt.com ([OpenAI: publishers and developers FAQ](${SRC.openaiFaq})). GA4 gives URL parameters priority over the referrer, so a visit with utm_source but no medium can end up as source chatgpt.com with medium (not set), which matches no channel rule ([Search Engine Journal](${SRC.sejHow})).`,
            "The other trap: classified visits have their medium rewritten to \"ai-assistant\". If you built segments or filters on \"medium is referral and source is chatgpt.com\", they stopped matching those visits from May 2026.",
          ],
        },
        {
          heading: "A five-minute first check with the reports you already have",
          list: [
            "Open Reports > Acquisition > Traffic acquisition and set the range to the last 28 days.",
            "Make sure the primary dimension is \"Session default channel group\" and find the \"AI Assistant\" row.",
            "Switch the dimension to \"Session source / medium\" and type chatgpt in the search box. If you see chatgpt.com / ai-assistant, chatgpt.com / referral and chatgpt.com / (not set), the three-way split is happening.",
            "Do the same for perplexity, gemini, copilot and claude, and note which medium each lands in.",
            "Compare the AI Assistant row with the sum of every row you noted. The bigger the gap, the more a custom channel will help.",
          ],
        },
        {
          heading: "Build a custom channel that matches on source",
          paragraphs: [
            "Since the default definitions cannot be changed, create a custom channel group. The key is to match on source, not medium. Source is not affected by the medium rewrite or by (not set), so it pulls the split visits back into one channel.",
          ],
          list: [
            "Go to Admin > Data display > Channel groups and create a new channel group (copying the default group keeps the rules for every other channel).",
            "Add a new channel and name it, for example, \"AI search (custom)\".",
            "Set the condition to \"Session source\" \"matches regex\" and paste the pattern below.",
            "Move this channel to the top of the list. Channels are evaluated from the top, and a visit that matches Referral or Unassigned first never reaches your custom channel.",
            "Save, then switch the dimension in Traffic acquisition to your new channel group.",
          ],
          after: [
            `There is a limit on how many custom channel groups a property can have (Analytics Mania says two: [Analytics Mania](${SRC.mania})). If you already use them for something else, add the \"AI search (custom)\" channel to an existing group. Custom channel groups also apply to historical data, so sessions in Referral from before May 2026 can be compared on the same basis.`,
          ],
        },
        {
          heading: "A regex you can paste, and what to watch when writing your own",
          paragraphs: [
            "Session source holds a host name such as chatgpt.com, with no https:// or path. The pattern below is anchored at both ends so it also matches subdomains (such as www.) without catching unrelated sites.",
          ],
          code: REGEX,
          after: [
            "Do not add short tokens such as \"google\" or \"gpt\" on their own. They pick up google.com (organic search) and unrelated sites with gpt in their name. Write Gemini in full as gemini.google.com.",
            "The list grows and changes. Every month, sort Traffic acquisition by session source, look for AI host names you do not recognise, and add them. Adding values that actually appear in your own GA4 is the safest approach.",
            "bing.com is treated as organic search and is not in this pattern. GA4 cannot separate visits from Copilot answers in Bing from ordinary Bing search, so look at Bing's numbers in [Bing Webmaster Tools AI Performance](/guide/bing-webmaster-ai-performance).",
          ],
        },
        {
          heading: "Where they landed and what they did: landing pages and key events",
          paragraphs: [
            "More useful than the number of visitors is which page AI visitors land on and whether they enquire or book. Landing pages are also a clue to which pages AI chooses as sources.",
          ],
          list: [
            "Mark the events that count as results (enquiries, bookings, phone taps) as key events in Admin > Data display > Events. If they already exist, test them yourself in Realtime to make sure they record.",
            "Create an Explore > Free form exploration with the dimensions \"Session source\" and \"Landing page + query string\", and the metrics Sessions, Engagement rate and Key events.",
            "Add a filter so that only sessions whose session source matches the regex above are included.",
            "Put landing page in rows and session source in columns to see, for each AI, which pages people arrive on.",
            "If pages other than the home page show up, AI is using them as sources. Check first that the facts on those pages (prices, hours, service area) are current.",
          ],
          after: [
            "If many rows show a landing page of \"(not set)\", sessions may be starting before a page view is recorded, and the way the tag is installed should be reviewed.",
          ],
        },
        {
          heading: "Filling in what GA4 cannot see",
          table: {
            head: ["What GA4 misses", "How to fill the gap"],
            rows: [
              ["Clicks from Google AI Overviews and AI Mode", "Cannot be split out in GA4. Use Search Console ([AI Overviews in Search Console](/guide/search-console-ai-features))"],
              ["How often you appear in Copilot answers in Bing", "Bing Webmaster Tools AI Performance"],
              ["Visits with no referrer that land in Direct", "Add \"How did you hear about us?\" to your enquiry form with an AI option (ChatGPT etc.), and ask the same on the phone"],
              ["Mentioned in an answer but not clicked", "Ask a fixed set of questions regularly and record the answers ([how to measure AI visibility](/guide/measure-ai-visibility))"],
              ["Whether AI crawlers read the page", "Look for OAI-SearchBot, PerplexityBot and others in your server logs ([robots.txt and AI crawlers](/guide/robots-txt-ai-crawlers))"],
            ],
          },
          after: [
            `For a sense of scale, Ahrefs said in 2025 that LLMs (AI chat) account for about 0.1% of traffic in its research, and in its example site search brought about 2.3 million unique visitors against about 3,700 from LLMs ([Ahrefs](${SRC.ahrefsEn})). It varies widely by industry and site, but even a small share of visits is worth watching if a high proportion of them turn into enquiries.`,
          ],
        },
        {
          heading: "Check these first on WordPress",
          paragraphs: [
            "When the numbers look wrong, the cause is often the tag setup, not AI. On WordPress, check the following.",
          ],
          list: [
            "Only one GA4 tag is installed: if two or more of Site Kit by Google, your theme's analytics field, Google Tag Manager and code pasted into the header use the same measurement ID, page views are counted twice. View the page source and count how many times your measurement ID (starting with G-) appears.",
            "Redirects keep URL parameters: open a URL with ?utm_source=test and check that utm_source survives redirects from http to https, trailing-slash changes and old-to-new URL forwards.",
            "Cookie consent settings: if you do not measure until consent is given, AI visitors who do not consent are not counted. Know whether the behaviour matches your settings.",
            "Caching plugins: if you added the tag later, cached pages without the tag may still be served until the cache is cleared.",
            "Internal traffic: if you do not exclude your own visits, every test click on a ChatGPT link ends up in the numbers.",
          ],
        },
        {
          heading: "A monthly record template",
          table: {
            head: ["Item", "Where to look", "Note"],
            rows: [
              ["AI search (custom) sessions", "Traffic acquisition (custom channel group)", "Include the breakdown by AI"],
              ["Of which, default AI Assistant", "Traffic acquisition (default)", "A big gap means many misses"],
              ["Key events from AI visitors", "Free form exploration", "Enquiries and bookings"],
              ["Top 5 landing pages from AI", "Free form exploration", "Were their facts updated?"],
              ["New AI host names", "Session source list", "Added to the regex?"],
              ["\"Heard about us from AI\" on forms", "Enquiry records", "What GA4 cannot see"],
              ["What you changed that month", "Work log", "For example, updated the pricing page"],
            ],
          },
          after: [
            "AI sessions are few, so one month's change is heavily affected by chance. Lay out at least three months and look at whether things changed around the months you did work.",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "Nurevo AEO (a WordPress plugin) does not install a GA4 tag and does not read GA4 data. GA4 shows visits that came from a click; Nurevo AEO shows whether AI can read your site correctly and whether your name appears in AI answers. The roles are separate.",
            "On the Free and Standard (USD 20/month) plans, once a month Nurevo asks Perplexity three questions a customer might ask, built from your business type and area, and shows whether your business was named or your site cited. Pro (from USD 99/month, beta) lets you compare your visibility with competitors over time (measurement currently uses Perplexity). Placed next to GA4, it shows differences such as \"named often but few clicks\" or \"clicks arrive but few questions name us\".",
            `Start with the [free check](/check) to see the state of what AI reads: structured data, llms.txt and access for AI crawlers. On WordPress, you can also [install Nurevo AEO free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Looked at the AI Assistant row in Traffic acquisition",
            "Checked how many rows chatgpt.com and others split into under Session source / medium",
            "Built a custom channel that matches on source and placed it at the top",
            "The regex contains no short tokens such as \"google\" or \"gpt\"",
            "Enquiries and bookings are key events, and you look at results from AI visitors",
            "The facts on the top AI landing pages are current",
            "The GA4 tag is not installed twice",
            "AI Overviews are checked in Search Console and Copilot in Bing Webmaster Tools",
            "The enquiry form asks how people heard about you",
            "The same items are recorded every month and read over three months or more",
          ],
        },
      ],
      faqs: [
        { q: "Where do I see AI traffic in GA4?", a: "In Acquisition > Traffic acquisition, look at the AI Assistant row of the default channel group. Because the same service also splits into Referral and Unassigned, a custom channel that matches on session source misses less." },
        { q: "Does Perplexity land in the AI Assistant channel?", a: "It is not named in Google's help page, and there are reports both that it is included and that it stays in Referral. Filter Session source / medium by perplexity in your own GA4 and check whether the medium is ai-assistant or referral." },
        { q: "Can I separate traffic from AI Overviews or AI Mode?", a: "Not in GA4. Google's help says AI Overviews and AI Mode are included in Organic Search. Use Search Console instead." },
        { q: "Is past ChatGPT traffic moved into AI Assistant?", a: "No. Data from before the May 2026 change is not reprocessed and stays in Referral. A custom channel group based on source can show past data on the same basis." },
        { q: "Where do I paste the regex?", a: "In the channel condition of a custom channel group: choose \"Session source\" and \"matches regex\". The same pattern also works in an exploration filter." },
        { q: "We get very few AI visits. Has our optimisation failed?", a: "Not necessarily. Visits with no referrer that land in Direct, and people who see your name and then search for you, are not counted as AI. Judge it together with records of mentions in answers and with \"how did you hear about us\" on enquiries." },
        { q: "Will installing Nurevo AEO show AI numbers in GA4?", a: "No. Nurevo AEO does not connect to GA4; it handles what AI reads and checks whether you appear in AI answers. Use it alongside your GA4 numbers." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Google Analytics, Search Console, Gemini, Site Kit, Microsoft, Bing, Copilot, Bing Webmaster Tools, ChatGPT, OpenAI, Perplexity, Claude, DeepSeek, Grok, Meta AI, Ahrefs, Analytics Mania, Search Engine Journal, Clique Studios, SWELL, Lightning, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
