// Content page: "AI names my business but does not link my site" (and the
// reverse, "AI links my page but never says my name") - the four outcomes of
// one AI answer (named only / cited only / both / neither), when each AI shows
// source links at all, what the published vendor studies say and how far they
// can be trusted, causes and fixes per outcome, a recording sheet that keeps
// the two apart, WordPress steps with Nurevo AEO, checklist and FAQ.
// Distinct from measure-ai-visibility (how to measure in general: questions,
// runs, rates), appear-in-chatgpt / perplexity-citations /
// gemini-claude-citations / google-ai-overviews-citations (one engine each),
// ai-visibility-drop-causes (a drop over time) and fix-business-listings-ai-
// search (wrong facts in listings): this page is the diagnosis of the gap
// between being named and being linked, across engines.
//
// Written 2026-12-14 20時 (JST).
//
// Outside facts and where they were read:
// - Semrush "AI citations vs mentions" (byline 2026-12-03), read 2026-12-14:
//   own "ghost citations" study (June 2026), 3,981 domain appearances across
//   ChatGPT, Gemini, AI Overviews and AI Mode: 61.7% cited only, 25.1%
//   mentioned only, 13.2% both; ChatGPT 87% cited / 20.7% named; Gemini 83.7%
//   named / 21.4% cited; 454 prompt-domain pairs, 22% disagreement across
//   platforms. Sampling/brand detection not described.
// - Search Engine Land "ghost citation problem" (no date in the copy read),
//   Writesonic data, 30 days, about 16 million brand appearances: about 40% of
//   citations did not name the cited brand; Perplexity 52%, AI Mode 49%, AI
//   Overviews 41%, ChatGPT 37%, Gemini 25%, Grok 22%, Copilot 19%. Vendor
//   study; causes not fully explained; fixes are hypotheses.
// - BuzzStream "AI citations vs mentions" (2026-05-19, upd 2026-09-30): own
//   study, 23.1% of brand mentions backed by a citation; 69.9% of citations
//   include the brand name (sample not described on the page).
// - BrightEdge weekly insight (2025-08-14): ChatGPT mentions brands 3.2x more
//   than it cites them; "thousands of prompts", no exact count.
// - Ahrefs (ja, 2025-07-24, upd 2026-02-23): Spearman correlation between web
//   brand mentions and AI mentions over the top 50 domains: AI Overviews 0.65,
//   Perplexity 0.3, ChatGPT 0.15. Correlation, not causation.
// - OpenAI "Introducing ChatGPT search" (2024-10-31, upd 2025-02-05), read
//   2026-12-14 (stored copy): ChatGPT chooses to search based on the question
//   or the user clicks the web search icon; Sources button opens a sidebar.
// - OpenAI help 9237897 (read 2026-12-07 for appear-in-chatgpt; could not be
//   re-fetched today): searches automatically or manually; inline citations
//   and a Sources button.
// - Gemini Apps Help 14143489 (read 2026-11-19): Sources button; not all
//   responses include related links or sources.
// - Claude help 10684626 (read 2026-11-19): web-search responses include
//   citations.
// - Google "AI features and your website" (last updated 2025-12-10, read
//   2026-11-18): eligible = indexed and eligible to be shown with a snippet;
//   nosnippet / max-snippet limit what is shown; no special markup needed.
// - Perplexity crawlers docs (read 2026-11-18): PerplexityBot surfaces and
//   links sites in search results; Perplexity-User fetches for user questions.
// Top articles read 2026-12-14 (for the PR, not quoted): Semrush, HubSpot
// (upd 2026-11-03), Yoast (2026-05-28), Search Engine Land, BrightEdge,
// Similarweb (upd 2026-10-04), BuzzStream, Adobe Experience League (video);
// Ahrefs ja x3 (llm-citations, aeo/brand-mentions, branded web mentions),
// giftx (2026-11-20), Web担当者Forum (2026-09-01), issoh (upd 2026-12-02).
// Not stated on purpose: Microsoft Copilot's citation behaviour (no official
// page read), why an engine drops brand names (no source explains it), any
// claim that a fix will make an engine name or link you.
//
// Nurevo facts (readme 0.9.2, worker/aeo-sov.mjs, docs/learning.md,
// worker/aeo-score-v2.mjs): free AI check asks Perplexity three unbranded
// questions a month and stores whether the answers named the business or
// cited its site, and who appeared instead; "named" = business name or alias
// in the answer text, "cited" = own host among the engine's citations or URLs
// in the text; own-site citation is reported first; AEO score v2 counts an
// answer that only names the business 0.75 and one that cites the site 1.0.
// Pro (beta) measures Perplexity now, ChatGPT once configured.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  semrush: "https://www.semrush.com/blog/ai-citations-vs-mentions/",
  sel: "https://searchengineland.com/ghost-citation-problem-ai-483794",
  buzz: "https://www.buzzstream.com/blog/ai-citations-vs-mentions/",
  brightedge: "https://www.brightedge.com/resources/weekly-ai-search-insights/chatgpt-brand-mentions-vs-citations-what-triggers-visibility",
  ahrefsJa: "https://ahrefs.com/ja/blog/branded-web-mentions-visibility-ai-search/",
  openaiSearch: "https://openai.com/index/introducing-chatgpt-search/",
  openaiHelp: "https://help.openai.com/en/articles/9237897-chatgpt-search",
  gemini: "https://support.google.com/gemini/answer/14143489?hl=en",
  claude: "https://support.claude.com/en/articles/10684626-enabling-and-using-web-search",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  perplexity: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
};

export default {
  slug: "ai-mentions-vs-citations",
  targetQueries: [
    "AI 言及 引用 違い",
    "ChatGPT 名前は出るのに リンクされない",
    "AI検索 引用されない 原因",
    "brand mentioned but not cited by AI",
    "AI mentions vs citations",
    "ghost citations AI search",
  ],
  related: ["measure-ai-visibility", "appear-in-chatgpt", "perplexity-citations", "google-ai-overviews-citations", "gemini-claude-citations"],
  locales: {
    ja: {
      title: "AIに名前は出るのにリンクされない理由と直し方 | Nurevo",
      description: "AIの回答で「名前だけ出る」「リンクだけ付く」のはなぜか。AIごとに出典リンクが付く条件、公開された調査の数字、4つの結果別の原因と直し方、記録表とWordPressでの手順。",
      h1: "AIに名前は出るのに自社サイトがリンクされない理由：言及と引用の違いと、結果別の直し方",
      lead: "AIの回答に店や会社の名前が出ても、出典のリンクが自社サイトとは限りません。名前は学習した知識や口コミサイト・まとめ記事から出せますが、リンクはAIがその場で検索して読んだページにしか付かないからです。逆に、自社のページが出典に使われても本文に名前が出ないこともあります。直し方は「名前だけ」「リンクだけ」「両方なし」で違うので、まず1回ごとの回答を4つに分けて記録します。",
      intro: [
        "作成日：2026年12月14日（JST）。各社の調査とヘルプは、出典に書いた日付で確かめた内容です。",
        "AIの回答は、同じ質問でも日や回によって変わります。この記事の手順は、名前やリンクが出る見込みを上げるためのもので、必ず出る・順位が上がるという保証はありません。",
        "測り方の全体（質問の選び方・回数・率の出し方）は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。この記事は、その記録で「名前とリンクがずれている」とわかったときの原因の見分け方と直し方に絞ります。",
      ],
      sections: [
        {
          heading: "1回の回答は4つの結果に分かれる",
          paragraphs: [
            "「言及（mention）」は回答の本文に名前が出ること、「引用（citation）」は出典として自社サイトのURLが付くことです。この2つは別々に起きるので、組み合わせは4通りあります。",
          ],
          table: {
            head: ["結果", "回答で起きていること", "よくある原因", "最初に見る場所"],
            rows: [
              ["名前だけ（言及のみ）", "本文に名前は出るが、出典は口コミサイト・地図・まとめ記事など", "AIが検索せず知識から答えた／検索したが自社ページより他サイトのほうが答えに使いやすかった", "出典の一覧で、代わりに引用されたページに何が書いてあるか"],
              ["リンクだけ（引用のみ）", "出典に自社ページがあるが、本文に名前がない", "ページの事実（料金・手順・定義など）だけが使われた。名前がページの中で目立たない", "引用されたページのタイトル・見出し・最初の段落に名前があるか"],
              ["両方", "名前が出て、自社ページも出典にある", "—", "引用されたのがトップページか、答えに合ったページか"],
              ["どちらもなし", "名前も自社ページも出ない", "AIの検索のクローラーを止めている／答えになる事実がページにない／検索結果にまだ載っていない", "robots.txt とファイアウォール、ページの中身"],
            ],
            caption: "Nurevo作成。原因は候補で、1回の回答から断定はできません。同じ質問を何回か聞いて傾向を見ます。",
          },
          after: [
            "どれが一番良いかは目的で変わります。来店や指名の相談につなげたいなら名前、サイトへの訪問や事実の正確さを重視するならリンクです。Nurevo の AEOスコア（v2）では、名前だけの回答を0.75、自社サイトが引用された回答を1.0として数えています。引用された出典は、回答が正しいかを利用者が確かめられる場所になるからです。",
          ],
        },
        {
          heading: "AIごとに、出典リンクが付く条件は違う",
          paragraphs: [
            "リンクが付くのは、AIがその回答のためにウェブを検索したり、ページを読んだりしたときです。検索しない回答は学習した知識から作られるため、名前は出せても、出典のリンクは付かないことがあります。各社が公開している説明は次のとおりです（出典の日付で確認）。",
          ],
          table: {
            head: ["AI", "検索するとき", "リンクの出る場所", "公式の説明"],
            rows: [
              ["ChatGPT", "質問の内容に応じてChatGPTが検索するかを決める。利用者が検索ボタンを押して検索させることもできる", "本文の中の出典と、回答の下の「情報源（Sources）」ボタン", "[OpenAI：ChatGPT search の紹介](" + SRC.openaiSearch + ")（2025-02-05更新）、[ヘルプ](" + SRC.openaiHelp + ")（2026-12-07確認）"],
              ["Perplexity", "質問ごとにウェブを検索するのが基本の形", "番号付きの出典の一覧", "[Perplexity のクローラーの説明](" + SRC.perplexity + ")（2026-11-18確認）"],
              ["Gemini アプリ", "回答によって異なる", "「ソース」ボタン。すべての回答に関連リンクや出典が付くわけではない", "[Gemini アプリのヘルプ](" + SRC.gemini + ")（2026-11-19確認）"],
              ["GoogleのAIによる概要・AIモード", "Google検索の中で表示される", "回答の横や下のリンク。対象は索引に登録され、スニペットを表示できるページ", "[Google：AI機能とウェブサイト](" + SRC.googleAiJa + ")（2025-12-10更新）"],
              ["Claude", "ウェブ検索を使ったとき", "ウェブ検索を使った回答には出典が付く", "[Claude のヘルプ](" + SRC.claude + ")（2026-11-19確認）"],
            ],
            caption: "Microsoft Copilot など、ここにないAIは公式の説明を確認できなかったため載せていません。各社とも、どのページを出典に選ぶかの基準は公開していません。",
          },
          after: [
            "このため、記録するときは「検索した回答か（出典の一覧があるか）」も一緒に残します。出典が1つもない回答で自社サイトがリンクされなかったのは、サイトの問題ではなく、その回答が検索を使わなかったからかもしれません。",
          ],
        },
        {
          heading: "公開された調査が示すこと：名前とリンクはずれるのが普通",
          paragraphs: [
            "2026年に入って、言及と引用のずれを数えた調査がいくつか公開されています。いずれもツール会社自身の調査で、母数や「名前が出た」の判定方法が十分に書かれていないものもあります。数字どうしを比べるのではなく、「ずれはよくあること」「AIによって傾向が違う」という方向をつかむ材料として読んでください。",
          ],
          table: {
            head: ["調査", "数字", "注意点"],
            rows: [
              ["Semrush（2026年6月、ChatGPT・Gemini・AIによる概要・AIモードで3,981件のドメインの登場）", "引用だけ61.7%、言及だけ25.1%、両方13.2%。ChatGPTは引用87%・名前20.7%、Geminiは名前83.7%・引用21.4%", "[Semrush](" + SRC.semrush + ")（2026-12-03）。抽出の方法は記事に書かれていない"],
              ["Writesonic のデータ（30日、約1,600万件のブランドの登場）", "引用の約40%で、引用元のブランド名が本文に出なかった。Perplexity 52%、AIモード49%、AIによる概要41%、ChatGPT 37%、Gemini 25%", "[Search Engine Land](" + SRC.sel + ")。原因は解明されておらず、対策は仮説とされている"],
              ["BuzzStream の調査", "ブランドの言及のうち引用が伴うのは23.1%。引用のうちブランド名が出るのは69.9%", "[BuzzStream](" + SRC.buzz + ")（2026-09-30更新）。母数は記事に書かれていない"],
              ["BrightEdge（ChatGPT）", "ChatGPTはブランドを引用する回数の3.2倍、名前を挙げる", "[BrightEdge](" + SRC.brightedge + ")（2025-08-14）。「数千のプロンプト」とだけ記載"],
              ["Ahrefs（上位50ドメイン）", "ウェブ上の言及の多さとAIでの言及の相関：AIによる概要0.65、Perplexity 0.3、ChatGPT 0.15", "[Ahrefs](" + SRC.ahrefsJa + ")。相関で、因果ではない"],
            ],
            caption: "各社の公開記事から。定義・期間・質問の種類が違うため、同じ表の数字を足したり比べたりはできません。",
          },
          after: [
            "読み取れるのは2点です。1つは、名前とリンクが一致しない回答が多数派だということ。もう1つは、同じ会社でもAIによって「名前が出やすい」「リンクが付きやすい」が逆になりうることです。1つのAIだけを見て全体を判断しないでください。",
          ],
        },
        {
          heading: "「名前だけ」のときの原因と直し方",
          paragraphs: [
            "名前は出るのに自社サイトがリンクされないとき、AIは自社のことを知っていますが、答えの根拠には別のページを使っています。出典の一覧を開き、代わりに引用されたページを見るのが最初の作業です。",
          ],
          list: [
            "出典が1つもない：検索を使わない回答です。同じ質問を検索ボタンを押して（ChatGPTの場合）聞き直し、検索した回答と分けて記録します。",
            "口コミサイト・地図・予約サイトが出典：そのページには、質問の答え（料金・営業時間・対応地域など）が一覧で書いてあることが多いはずです。同じ事実を、自社サイトの該当ページに本文として書きます。画像やPDFだけに書いた料金は、読まれにくくなります。",
            "まとめ記事・比較記事が出典：記事が挙げている比べる観点（価格・対応範囲・実績など）に、自社サイトが答えているかを見ます。他社の記事に載せてもらう工作ではなく、自社のページで観点に答えることが先です。",
            "自社の古いページ・別ドメインが出典：移転前のドメイン、閉じたキャンペーンページ、ブログの古い記事などです。301リダイレクト、内容の更新、canonical の設定を確かめます。",
            "AIの検索のクローラーを止めている：robots.txt や WAF（ファイアウォール）で OAI-SearchBot・PerplexityBot・Claude-SearchBot などを止めていると、知識からは名前が出ても、ページは出典に使われにくくなります。GoogleのAI機能では、Googlebot が読めて、スニペットの表示を制限していないことが条件です。",
          ],
        },
        {
          heading: "「リンクだけ」のときの原因と直し方",
          paragraphs: [
            "自社のページが出典に使われているのに名前が出ない状態は、英語圏の記事で「ゴーストサイテーション（ghost citation）」と呼ばれています。AIはページの事実だけを取り出し、誰の情報かは書かなかった、という状態です。なぜ名前が落ちるのかは、どの会社も公式に説明していません。次の手当ては、名前とページの結び付きをはっきりさせるもので、効果が確かめられた方法ではありません。",
          ],
          list: [
            "引用されたページのタイトル・見出し・最初の段落に、店名や社名を自然に入れる。とくに料金表や手順のページは、名前がフッターにしかないことがよくあります。",
            "名前の書き方をそろえる。サイト・Googleビジネスプロフィール・SNSで「株式会社◯◯」「◯◯」「英語表記」がばらばらなら、正式名と通称を決めて、構造化データの name と alternateName にも同じ表記を入れます。",
            "事実の文の主語を自社にする。「初回の相談は無料です」より「◯◯法律事務所の初回の相談は30分無料です」のほうが、抜き出されたときにも誰の情報かが残ります。",
            "自社のデータや調査には、ページの中で出典の名前を書く。数字だけが引用され、名前が落ちる典型の場所です。",
          ],
          after: [
            "リンクだけでも、出典の一覧を開いた人はサイトに来られます。名前が出ないことを理由にページの内容を減らす必要はありません。",
          ],
        },
        {
          heading: "「どちらもなし」「両方」のときに見ること",
          paragraphs: [
            "どちらもないときは、サイトの外から順に確かめます。(1) robots.txt とWAFでAIの検索のクローラーを止めていないか、(2) 質問の答えになる事実がページの本文にあるか、(3) Google検索やBingで自社のページが検索に出るか、(4) 質問の地域や業種が自社の実態と合っているか。ここまでそろっていても出ないことはあり、それはAIが他の出典を選んだ結果です。",
            "両方そろっているときも、引用されたのがどのページかを見ます。答えに合ったページ（料金の質問なら料金のページ）ではなくトップページばかりなら、そのページに答えが書かれていない可能性があります。また、名前とリンクが出ていても、回答の中の事実（料金や営業時間）が間違っていることがあります。事実の誤りは、登場とは別に記録します。",
          ],
        },
        {
          heading: "名前とリンクを分けて残す記録表",
          paragraphs: [
            "表計算ソフトに、1回の回答を1行として次の列を作ります。率の出し方は[登場率の測り方](/guide/measure-ai-visibility)と同じで、エラーで回答が得られなかった回は分母に入れません。",
          ],
          table: {
            head: ["列", "書き方", "なぜ必要か"],
            rows: [
              ["日時・AI・モード", "例：12/14 20:50、ChatGPT、検索あり", "検索しない回答はリンクが付かないことがあるため"],
              ["質問", "店名を入れない文面をそのまま", "同じ質問で比べるため"],
              ["名前", "出た／出ない（通称・英語表記も含めて判定）", "言及の記録"],
              ["自社サイトの引用", "出典の一覧または本文に自社ドメインのURLがあれば、そのURL", "どのページが使われたかまで残すため"],
              ["代わりに引用されたページ", "上位2〜3件のドメインとURL", "「名前だけ」の原因を探すため"],
              ["事実の誤り", "あれば、誤っている内容と正しい内容", "登場とは別の問題として直すため"],
            ],
            caption: "Nurevo作成。Nurevo の計測でも「名前」は本文に名前・別名があること、「引用」はAIの出典の一覧か本文のURLに自社のホストがあることとして、分けて数えています。",
          },
        },
        {
          heading: "WordPressでの手順（Nurevo AEO の場合）",
          list: [
            "WordPress.org から Nurevo AEO（無料）を入れ、サイトの種類（店舗・ネットショップ・BtoB/SaaS）と事業情報を入力します。正式名と通称は、ここで1つに決めます。",
            "「AIクローラー」の設定で、AIの検索のクローラー（OAI-SearchBot・ChatGPT-User・Claude-SearchBot・Claude-User・PerplexityBot・Perplexity-User）を仮想 robots.txt で許可します。/wp-admin/ などサイトのルールはそのまま残ります。学習用のクローラーの扱いは別に選べます。",
            "Yoast SEO・Rank Math・AIOSEO・Slim SEO、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit とも併用でき、足りない事業情報だけを構造化データに足します（重複は出しません）。",
            "よく聞かれる質問は Nurevo のFAQブロックでページに書きます。FAQPage の構造化データは、そのブロックを表示したページにだけ出ます。",
            "無料・Standard のサイトでは、月1回、業種と地域から作った店名を含まない3つの質問を Nurevo のサービスが Perplexity に聞き、回答に名前が出たか・サイトが引用されたか、代わりに誰が出たかをAEOの画面に表示します（診断への同意が必要）。",
            "Pro（ベータ、月14,800円〜）は、決めた質問を繰り返し聞いて推移と競合との比較を出します。計測できるのは現在 Perplexity で、ChatGPT は設定され次第です。ほかのAIは上の記録表で手作業で確かめます。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "回答ごとに「名前」と「自社サイトの引用」を別の列で記録している",
            "検索した回答か（出典の一覧があるか）も記録している",
            "「名前だけ」の回答で、代わりに引用されたページを開いて見た",
            "そのページにある答え（料金・時間・地域など）を、自社のページの本文にも書いた",
            "AIの検索のクローラーを robots.txt とWAFで止めていない",
            "引用されやすいページのタイトル・見出し・最初の段落に名前がある",
            "サイト・地図・SNS・構造化データで名前の表記がそろっている",
            "古いページや旧ドメインからリダイレクトしている",
            "回答の中の事実の誤りを、登場とは別に記録している",
            "1つのAIの結果だけで全体を判断していない",
          ],
        },
      ],
      faqs: [
        { q: "言及と引用はどちらが大事ですか？", a: "目的で変わります。来店や指名の問い合わせにつなげたいなら名前、サイトへの訪問や情報の正確さを重視するならリンクです。両方を別々に記録し、どちらが欠けているかで直す場所を決めます。" },
        { q: "ChatGPTで名前は出るのに出典が1つもありません。", a: "その回答は検索を使わず、学習した知識から作られた可能性があります。検索ボタンを押して同じ質問をすると、出典付きの回答になることがあります。記録では2つを分けてください。" },
        { q: "口コミサイトばかり出典になります。口コミサイトに力を入れるべきですか？", a: "口コミサイトの情報を正しく保つことは大切ですが、まず自社サイトに同じ答え（料金・時間・対応範囲など）が本文で書かれているかを確かめます。答えがないページは出典に選ばれにくくなります。" },
        { q: "自社のページが引用されているのに名前が出ないのは損ですか？", a: "出典の一覧からサイトに来る人はいるので、無意味ではありません。ページのタイトルや最初の段落に名前を入れ、名前の表記をそろえると、名前とページの結び付きがはっきりします。ただし名前が出るようになる保証はありません。" },
        { q: "llms.txt を置けば引用されますか？", a: "引用されるという公式の説明はありません。Google検索は llms.txt を使わないと説明しています。置くこと自体は害になりませんが、ページの本文に答えを書くことと、クローラーを止めないことが先です。" },
        { q: "調査の数字は自社にも当てはまりますか？", a: "当てはまるとは限りません。どの調査もツール会社が自社のデータで出したもので、業種・地域・質問の種類が違います。自社の質問で記録をつけて判断してください。" },
        { q: "Nurevoは ChatGPT や Gemini での登場も測れますか？", a: "現在、自動で測れるのは Perplexity です（ChatGPT は Pro で設定され次第）。Gemini・Claude・GoogleのAIによる概要は、この記事の記録表で手作業で確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "AIの検索がサイトを読めるかを、まず確かめる",
        body: "登録不要の無料チェックで、AIの検索のクローラーが止められていないか、構造化データと llms.txt があるかがわかります。WordPressなら、Nurevo AEO で足りない部分を無料で整えられます。",
        label: "AIの読み取りを無料でチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで Nurevo AEO を入れる", href: WP_ORG },
      },
      footnote: "ChatGPT、OpenAI、Perplexity、Gemini、Google、Claude、Anthropic、Microsoft Copilot、Semrush、Ahrefs、BuzzStream、BrightEdge、Writesonic、Search Engine Land、Yoast SEO、Rank Math、AIOSEO、WordPress および各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },
    en: {
      title: "Mentioned but Not Cited by AI? Causes and Fixes | Nurevo",
      description: "Why AI answers name you without linking your site, or link you without your name: when each AI shows sources, what studies found, fixes for each outcome.",
      h1: "Named by AI but not linked: mentions vs citations, and how to fix each outcome",
      lead: "An AI answer can name your business without linking your site, because a name can come from what the model learned or from review sites and lists, while a link only goes to pages the AI actually searched and read for that answer. The reverse also happens: your page is cited as a source, but your name never appears in the text. The fix depends on which case you are in, so start by sorting each answer into one of four outcomes.",
      intro: [
        "Written 14 December 2026 (JST). Vendor studies and help pages are as checked on the dates given in the sources.",
        "AI answers change from day to day, even for the same question. The steps here improve your chances of being named and linked; they cannot guarantee either.",
        "For measurement in general (choosing questions, how many runs, working out rates), see [how to measure AI visibility](/guide/measure-ai-visibility). This page is about what to do once your records show that being named and being linked do not line up.",
      ],
      sections: [
        {
          heading: "Every answer falls into one of four outcomes",
          paragraphs: [
            "A mention is your name in the text of the answer. A citation is your site's URL among the sources. They happen independently, so there are four combinations.",
          ],
          table: {
            head: ["Outcome", "What the answer shows", "Common causes", "Where to look first"],
            rows: [
              ["Named only", "Your name is in the text, but the sources are review sites, maps or list articles", "The AI answered from what it learned without searching, or searched and found other pages easier to answer from", "The source list: what the pages cited instead of yours actually say"],
              ["Cited only", "Your page is a source, but your name is not in the text", "Only the facts on the page (prices, steps, definitions) were used, and the name is not prominent on that page", "Whether the cited page has your name in its title, headings and first paragraph"],
              ["Both", "You are named and your page is a source", "—", "Whether the cited page is the one that answers the question, or just your home page"],
              ["Neither", "No name, no page", "AI search crawlers are blocked, the answer is not on your pages, or the page is not in search results yet", "robots.txt, the firewall, and the page content"],
            ],
            caption: "Nurevo. Causes are candidates; one answer cannot prove any of them. Ask the same question several times and look at the pattern.",
          },
          after: [
            "Which outcome matters most depends on your goal. A name brings people who ask for you by name; a link brings visits and lets people check the facts. Nurevo's AEO score (v2) counts an answer that only names a business as 0.75 and one that cites its site as 1.0, because a cited source is what an AI answer can be checked against.",
          ],
        },
        {
          heading: "When each AI shows source links",
          paragraphs: [
            "Links appear when the AI searches the web or reads pages for that particular answer. An answer written from what the model learned can name you without any source link. Here is what each company has published (checked on the dates shown).",
          ],
          table: {
            head: ["AI", "When it searches", "Where links appear", "Official source"],
            rows: [
              ["ChatGPT", "ChatGPT decides based on the question; the user can also force a search with the web search button", "Inline citations, plus a Sources button below the answer", "[OpenAI: introducing ChatGPT search](" + SRC.openaiSearch + ") (updated 2025-02-05), [help article](" + SRC.openaiHelp + ") (checked 2026-12-07)"],
              ["Perplexity", "Searches the web for each question as its normal mode", "A numbered list of sources", "[Perplexity crawler documentation](" + SRC.perplexity + ") (checked 2026-11-18)"],
              ["Gemini app", "Varies by answer", "A Sources button; not every response includes related links or sources", "[Gemini Apps Help](" + SRC.gemini + ") (checked 2026-11-19)"],
              ["Google AI Overviews and AI Mode", "Shown inside Google Search", "Links beside or below the answer, drawn from pages that are indexed and eligible to show a snippet", "[Google: AI features and your website](" + SRC.googleAi + ") (updated 2025-12-10)"],
              ["Claude", "When web search is used", "Answers that use web search include citations", "[Claude help](" + SRC.claude + ") (checked 2026-11-19)"],
            ],
            caption: "Microsoft Copilot and other AIs are not listed because we could not confirm an official description. None of these companies publishes how it chooses which pages to cite.",
          },
          after: [
            "So when you record answers, note whether the answer searched (whether it has a source list). If an answer has no sources at all, your site not being linked may say nothing about your site; that answer simply did not search.",
          ],
        },
        {
          heading: "What published studies show: names and links usually diverge",
          paragraphs: [
            "Several studies published in 2026 count how often mentions and citations come apart. All of them were run by tool vendors on their own data, and some do not describe their sample or how they detected a brand name. Read them for direction (divergence is normal, and engines differ), not as numbers to compare.",
          ],
          table: {
            head: ["Study", "Figures", "Caveats"],
            rows: [
              ["Semrush (June 2026; 3,981 domain appearances across ChatGPT, Gemini, AI Overviews and AI Mode)", "Cited only 61.7%, mentioned only 25.1%, both 13.2%. ChatGPT: 87% cited, 20.7% named. Gemini: 83.7% named, 21.4% cited", "[Semrush](" + SRC.semrush + ") (3 Dec 2026). Sampling method not described"],
              ["Writesonic data (30 days, about 16 million brand appearances)", "About 40% of citations did not name the cited brand. Perplexity 52%, AI Mode 49%, AI Overviews 41%, ChatGPT 37%, Gemini 25%", "[Search Engine Land](" + SRC.sel + "). The cause is not explained; suggested fixes are hypotheses"],
              ["BuzzStream study", "23.1% of brand mentions were backed by a citation; 69.9% of citations included the brand name", "[BuzzStream](" + SRC.buzz + ") (updated 30 Sep 2026). Sample not described on the page"],
              ["BrightEdge (ChatGPT)", "ChatGPT mentions brands 3.2 times as often as it cites them", "[BrightEdge](" + SRC.brightedge + ") (14 Aug 2025). Sample given only as thousands of prompts"],
              ["Ahrefs (top 50 domains)", "Correlation between web mentions and AI mentions: AI Overviews 0.65, Perplexity 0.3, ChatGPT 0.15", "[Ahrefs](" + SRC.ahrefsJa + ") (Japanese edition). Correlation, not causation"],
            ],
            caption: "From each company's published article. Definitions, periods and question types differ, so figures in this table cannot be added up or compared directly.",
          },
          after: [
            "Two things are safe to take away. Answers where the name and the link do not match are the majority, not an edge case. And the same business can be named more often on one AI and linked more often on another, so do not judge from a single AI.",
          ],
        },
        {
          heading: "Named only: causes and fixes",
          paragraphs: [
            "When the AI names you but links somewhere else, it knows about you but used another page as evidence. Open the source list and read the pages it cited instead; that is where the work starts.",
          ],
          list: [
            "No sources at all: the answer did not search. Ask again with search switched on (in ChatGPT, the web search button) and record the two kinds of answer separately.",
            "Review, map or booking sites as sources: these pages usually list the answer (prices, opening hours, service area) in one place. Put the same facts in the body text of the matching page on your own site. Prices that exist only in images or PDFs are harder to read.",
            "List or comparison articles as sources: check whether your site answers the points the article compares (price, scope, track record). Answering those points on your own pages comes first; arranging placements on other sites does not.",
            "Your own old page or another domain as a source: a pre-migration domain, a finished campaign page, an outdated blog post. Check 301 redirects, update the content, and check canonical tags.",
            "AI search crawlers blocked: if robots.txt or a firewall (WAF) blocks OAI-SearchBot, PerplexityBot, Claude-SearchBot and similar, the AI may still name you from what it learned, but is less able to use your pages as sources. For Google's AI features, Googlebot must be able to crawl the page and snippets must not be restricted.",
          ],
        },
        {
          heading: "Cited only: causes and fixes",
          paragraphs: [
            "Your page is a source, but your name is missing from the answer. English-language articles call this a ghost citation: the AI took the facts and left out whose facts they were. No AI company has explained why names get dropped. The steps below make the link between your name and your page clearer; they are not proven to change what an AI writes.",
          ],
          list: [
            "Put your business name naturally in the title, headings and first paragraph of the pages that get cited. Price lists and how-to pages often carry the name only in the footer.",
            "Use one consistent name. If your site, Google Business Profile and social accounts mix the legal name, a short name and an English spelling, choose an official name and an alternate, and use the same spellings in the name and alternateName of your structured data.",
            "Make your business the subject of factual sentences. ‘The first consultation at Smith Law is free for 30 minutes’ keeps the owner of the fact when it is lifted out; ‘The first consultation is free’ does not.",
            "Name the source on the page for your own data and surveys. A bare figure is the classic thing that gets cited without a name.",
          ],
          after: [
            "A citation without a name still sends visitors who open the source list. There is no reason to remove content from a page because it is cited without your name.",
          ],
        },
        {
          heading: "Neither, or both: what to check",
          paragraphs: [
            "When neither appears, work from the outside in: (1) robots.txt and the WAF do not block AI search crawlers; (2) the answer to the question is in the body text of a page; (3) your page shows up in Google or Bing search; (4) the area and type of business in the question match what you actually do. Even with all four in order, you may not appear; that is the AI choosing other sources.",
            "When both appear, still look at which page was cited. If it is always your home page rather than the page that answers the question (the pricing page for a price question), that page may not contain the answer. And an answer can name and link you while getting a fact wrong, such as a price or opening hours. Record factual errors separately from appearance.",
          ],
        },
        {
          heading: "A recording sheet that keeps names and links apart",
          paragraphs: [
            "In a spreadsheet, make one row per answer with the columns below. Rates are worked out as in [how to measure AI visibility](/guide/measure-ai-visibility); runs that failed with an error are left out of the denominator.",
          ],
          table: {
            head: ["Column", "What to write", "Why"],
            rows: [
              ["Time, AI, mode", "e.g. 14 Dec 20:50, ChatGPT, search on", "Answers that do not search may carry no links"],
              ["Question", "The exact wording, without your business name", "To compare like with like"],
              ["Named", "Yes / no (short names and other spellings count)", "The mention record"],
              ["Own site cited", "If your domain is in the source list or the text, the URL", "To know which page was used"],
              ["Cited instead", "The top two or three domains and URLs", "To find the cause of named-only answers"],
              ["Factual errors", "If any, what was wrong and what is right", "To fix them as a separate problem"],
            ],
            caption: "Nurevo. Nurevo's own measurement counts the same way: named means the name or an alias is in the answer text; cited means your host is in the AI's source list or in a URL in the text.",
          },
        },
        {
          heading: "Steps in WordPress (with Nurevo AEO)",
          list: [
            "Install Nurevo AEO (free) from WordPress.org, choose the site type (local business, online shop, B2B/SaaS) and enter your business details. Settle on one official name and one alternate here.",
            "In the AI crawler settings, allow the AI search crawlers (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) in the virtual robots.txt. Your own rules such as /wp-admin/ stay in place, and training crawlers are a separate choice.",
            "It works alongside Yoast SEO, Rank Math, AIOSEO and Slim SEO, and since 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit, adding only the missing business facts to the structured data without duplicates.",
            "Write common questions on the page with the Nurevo FAQ block. FAQPage structured data is output only on the page that shows the block.",
            "On Free and Standard sites, once a month the Nurevo service asks Perplexity three questions built from your business type and area (never your name) and shows on the AEO screen whether the answers named you or cited your site, and who appeared instead. You need to agree to the diagnosis first.",
            "Pro (beta, from USD 99 a month) asks a fixed set of questions repeatedly and shows trends and competitor comparison. It measures Perplexity today, and ChatGPT once configured. Check other AIs by hand with the sheet above.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Named and own-site cited are recorded in separate columns for every answer",
            "Whether the answer searched (has a source list) is recorded too",
            "For named-only answers, the pages cited instead have been opened and read",
            "The answers those pages give (prices, hours, area) are also in the body text of your own pages",
            "AI search crawlers are not blocked in robots.txt or the WAF",
            "Pages that get cited carry your name in the title, headings and first paragraph",
            "Your name is spelled the same on the site, maps, social accounts and structured data",
            "Old pages and old domains redirect to current ones",
            "Factual errors in answers are recorded separately from appearance",
            "No conclusions are drawn from one AI alone",
          ],
        },
      ],
      faqs: [
        { q: "Which matters more, mentions or citations?", a: "It depends on your goal. A name brings people who ask for you; a link brings visits and lets people check facts. Record both separately and let the missing one tell you where to work." },
        { q: "ChatGPT names us but shows no sources at all. Why?", a: "That answer probably did not search and came from what the model learned. Asking again with the web search button may give an answer with sources. Keep the two kinds apart in your records." },
        { q: "Review sites keep being cited instead of us. Should we focus on review sites?", a: "Keeping review sites accurate matters, but first check that your own pages state the same answers (prices, hours, scope) in body text. Pages without the answer are less likely to be chosen as sources." },
        { q: "Our page is cited but our name is not mentioned. Is that a loss?", a: "Not entirely: people who open the source list can still reach you. Putting your name in the page title and first paragraph and keeping its spelling consistent makes the connection clearer, though it cannot guarantee you will be named." },
        { q: "Will adding llms.txt get us cited?", a: "No AI company says so. Google says Search does not use llms.txt. Having one does no harm, but writing the answer on the page and not blocking crawlers come first." },
        { q: "Do the study figures apply to our business?", a: "Not necessarily. Each study is a vendor's own data, with different industries, regions and question types. Judge from your own records with your own questions." },
        { q: "Can Nurevo measure ChatGPT or Gemini?", a: "Automatic measurement covers Perplexity today (ChatGPT in Pro once configured). Check Gemini, Claude and Google AI Overviews by hand with the recording sheet on this page." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check that AI search can read your site",
        body: "A free check with no sign-up shows whether AI search crawlers are blocked and whether structured data and llms.txt are in place. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT, OpenAI, Perplexity, Gemini, Google, Claude, Anthropic, Microsoft Copilot, Semrush, Ahrefs, BuzzStream, BrightEdge, Writesonic, Search Engine Land, Yoast SEO, Rank Math, AIOSEO, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
