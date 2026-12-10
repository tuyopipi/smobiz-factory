// Content page: what to put on the pages that people reach after clicking a
// link in an AI answer (ChatGPT, Perplexity, Copilot, Gemini, Claude), so that
// the visit turns into a booking, a call or an enquiry. Covers what the
// published studies on AI-referred conversion actually say (they disagree),
// how to find your own AI landing pages in GA4, what to show first, next steps
// by stage and business type, WordPress steps, how to measure with small
// numbers, and what not to do. Distinct from measure-ai-visibility (how often
// you appear in answers), pricing-page-ai-search / booking-page-ai-search
// (which facts to write on one page type) and google-ai-overviews-citations
// (being cited): this page is about the visit after the click.
//
// Written 2026-12-10 17時 (JST).
//
// Outside facts and where they were read (2026-12-10):
// - Seer Interactive, 2025-06-03, case study, one client, GA4, 2024-10-01 to
//   2025-04-30: conversion rate ChatGPT 15.9%, Perplexity 10.5%, Claude 5%,
//   Gemini 3%, Google organic 1.76%; AI sessions about 11,000 vs about 14M
//   organic (0.07%); pages per session ChatGPT 2.3 vs organic about 1.2;
//   ChatGPT conversions across many page types (solution pages to contact
//   forms), Gemini on tools and calculators. "This is just one client's data."
// - Wix Studio AI Search Lab, Nick Haigler (Seer): 50 Seer clients, Jan-Jul
//   2025, AI-referred average conversion rate 13.8% vs organic 9.3%; AI 0.08%
//   of sessions. Date shown ambiguously (not stated in the article).
// - Ahrefs (JA), 2025-06-30, own site, 2025-05-16 to 06-14, Ahrefs Web
//   Analytics: AI search 0.5% of traffic, 12.1% of signups, conversion 23x
//   organic. Single site.
// - Ahrefs (JA), 2025-07-03, 81,947 sites, May-June 2025: pages per session AI
//   2.27 vs search 2.79; bounce rate AI 67.8% vs search 63.7%; no conversions.
// - Orbit Media, 2026-07-22 (updated 08-18), Andy Crestodina: 97 B2B lead-gen
//   GA4 accounts, about 28.9M sessions, 2025-07-01 to 2026-06-30, at least 100
//   AI sessions per site, about 141,000 AI sessions (ChatGPT 82.3%); AI visitors
//   about 3x more likely to become leads than other organic sources; pattern on
//   about two-thirds of sites; blog pages receive most AI traffic, case studies
//   convert best; AI Mode / AI Overviews counted as Organic Search, AI apps often
//   Direct; mentions GA4's AI Assistant medium from mid-May 2026 (Google's own
//   help page could not be read in this run, so the channel name is not stated
//   as Google's wording).
// - Microsoft Clarity blog, 2025-11-06 (modified 2026-03-06): over 1,200
//   publisher and news sites, one month: sign-up rate LLMs 1.66% vs search
//   0.15%; subscription 1.34% vs 0.55%; AI under 1% of traffic.
// - Kaiser & Schulze, Marketing Science (INFORMS), Articles in Advance
//   2026-04-21: 973 e-commerce sites, Aug 2024-Jul 2025, 50,000+ ChatGPT
//   transactions vs 164M; ChatGPT referrals convert below organic search (about
//   13% lower likelihood) and affiliate (86%), above paid social only; under
//   0.2% of sessions; last-click, descriptive not causal.
// - Search Engine Land on Visibility Labs: 94 e-commerce brands, GA4 Jan-Dec
//   2025, homepage and blog excluded: ChatGPT 1.81% vs non-branded organic
//   1.39% (+31%); AOV $204 vs $238; recommends post-purchase surveys.
// - PLAN-B (Commerce Pick), 2025-07-14: client sites, Feb-Apr 2025, AI CVR
//   higher than other channels on 35.1% of sites; AI under 1% of sessions.
// - PLAN-B (Commerce Pick), 2025-08-18: own domains, CVR natural search 0.45%
//   vs LLM 1.24%; LLM share highest on industry-specific, case-study and
//   research pages.
// - Netshop Tantosha Forum (Impress), 2026-03-05: Criteo, 500 US retailers,
//   Feb 2026, LLM referrals about 1.5x the CVR of other referral channels.
//
// Nurevo facts (readme): the plugin adds no third-party script and sends no
// visitor data by default; the optional browser tag (off by default) reports
// form structure and submission outcomes without typed values; Free/Standard
// get a monthly free AI check (three questions to Perplexity); Pro measures
// AI visibility (beta). The plugin does not change page layouts or CTAs.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SOURCE_REGEX = `^(chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|www\\.perplexity\\.ai|copilot\\.microsoft\\.com|gemini\\.google\\.com|claude\\.ai)$`;
const SRC = {
  seer: "https://www.seerinteractive.com/insights/case-study-6-learnings-about-how-traffic-from-chatgpt-converts",
  wixSeer: "https://www.wix.com/studio/ai-search-lab/llm-conversion-rates",
  ahrefsConvJa: "https://ahrefs.com/ja/blog/ai-search-traffic-conversions-ahrefs/",
  ahrefsQualityJa: "https://ahrefs.com/ja/blog/ai-traffic-quality-study/",
  orbit: "https://www.orbitmedia.com/blog/conversion-rates-ai-search/",
  clarity: "https://clarity.microsoft.com/blog/ai-traffic-converts-at-3x-the-rate-of-other-channels-study/",
  informs: "https://pubsonline.informs.org/doi/full/10.1287/mksc.2025.0489",
  visibilityLabs: "https://searchengineland.com/chatgpt-vs-non-branded-organic-search-conversions-470321",
  planbClients: "https://www.commercepick.com/archives/69462",
  planbOwn: "https://www.commercepick.com/archives/71331",
  criteo: "https://netshop.impress.co.jp/n/2026/03/05/15693",
};

export default {
  slug: "ai-referral-landing-pages",
  targetQueries: [
    "AI検索 流入 コンバージョン 着地ページ",
    "ChatGPT 流入 CVR 問い合わせ 増やす",
    "AI検索から来た人 ランディングページ",
    "AI referral traffic landing page conversion",
    "ChatGPT referral traffic conversion rate",
    "optimize landing pages for AI search visitors",
  ],
  related: ["measure-ai-visibility", "pricing-page-ai-search", "booking-page-ai-search", "comparison-pages-ai-search", "google-ai-overviews-citations"],
  locales: {
    ja: {
      title: "AI検索から来た人を問い合わせにつなげる着地ページの作り方 | Nurevo",
      description: "ChatGPTやPerplexityから来た人は、何を確かめに来るのか。AI経由の成約率の調査が割れている理由、GA4で着地ページを調べる手順、最初の画面に置くもの、WordPressでの直し方と測り方。",
      h1: "AI検索から来た人を問い合わせにつなげる：着地ページの作り方と測り方",
      lead: "ChatGPTやPerplexityのリンクから来る人の多くは、AIの答えでおおよその比較を済ませ、「本当にそうか」を確かめに来ます。着地ページでは、AIが答えた事実（料金・対象・場所・条件）を最初の画面で確かめられるようにし、検討の段階に合った次の一歩を2〜3個置き、自社のデータで成果を見ることが基本です。AI経由の訪問は「成約率が高い」という調査と「低い」という調査の両方があり、数もまだ全体の1%前後かそれ以下のことが多いため、他社の数字ではなく自社の着地ページの記録で判断してください。",
      intro: [
        "作成日：2026年12月10日（JST）。この記事で使った調査は、同日にそれぞれの公開ページで内容を確かめました。",
        "この記事は「AIの答えでリンクをクリックしたあと」に絞っています。AIの答えに自社が出ているかの測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)、料金や予約のページに書く事実は[料金ページの書き方](/guide/pricing-page-ai-search)と[予約ページの書き方](/guide/booking-page-ai-search)にまとめています。",
        "AIの回答は日々変わり、どのページが引用されるかも一定ではありません。ここで紹介する作り方は、成約や引用を約束するものではありません。",
      ],
      sections: [
        {
          heading: "調査の数字は割れている：AI経由の訪問は成約しやすいのか",
          paragraphs: [
            "「AIからの訪問は成約率が何倍も高い」という話をよく見かけます。主な調査を並べると、結果はかなり割れています。",
          ],
          table: {
            head: ["調査", "対象", "結果", "注意点"],
            rows: [
              [`Seer Interactive（[事例](${SRC.seer})、2025年6月）`, "1社のサイト、2024年10月〜2025年4月", "成約率 ChatGPT 15.9%、Perplexity 10.5%、Googleの自然検索 1.76%", "1社だけ。AI経由は自然検索の0.07%の量"],
              [`Seer Interactive（[Wix AI Search Lab に寄稿](${SRC.wixSeer})）`, "Seerの顧客50社、2025年1〜7月", "AI経由の平均成約率 13.8%、自然検索 9.3%", "AI経由はセッションの0.08%"],
              [`Ahrefs（[日本語版](${SRC.ahrefsConvJa})、2025年6月）`, "Ahrefs自社サイト、30日間", "AI検索は訪問の0.5%で、新規申し込みの12.1%", "1社（SaaS）だけ"],
              [`Orbit Media（[調査](${SRC.orbit})、2026年7月）`, "BtoBの97サイト・約2,890万セッション、2025年7月〜2026年6月", "AI経由は他の自然流入よりリード（問い合わせ等）になりやすく、約3倍。約3分の2のサイトで同じ傾向", "AIによる概要・AIモードは自然検索に、AIアプリからの訪問はノーリファラーに入りやすく、AI経由は少なめに数えられる"],
              [`Microsoft Clarity（[ブログ](${SRC.clarity})、2025年11月）`, "1,200超のニュース・メディアのサイト、1か月", "会員登録の率 AI 1.66%、検索 0.15%", "AIは訪問の1%未満"],
              [`Kaiser・Schulze（[Marketing Science](${SRC.informs})、2026年4月）`, "ネットショップ973サイト、2024年8月〜2025年7月", "ChatGPT経由の購入率は、自然検索・アフィリエイトなどより低く、有料SNSより高い", "最後のクリックだけで数えている。因果ではなく記述"],
              [`Visibility Labs（[Search Engine Land](${SRC.visibilityLabs})）`, "ネットショップ94ブランド、2025年", "ChatGPT 1.81%、社名を含まない自然検索 1.39%", "トップページとブログは除外。客単価はChatGPTのほうが低い"],
              [`PLAN-B（[顧客サイト](${SRC.planbClients})、2025年7月）`, "顧客の複数サイト、2025年2〜4月", "AI経由の成約率が他より高かったサイトは35.1%", "サイト数は非公開"],
              [`PLAN-B（[自社ドメイン](${SRC.planbOwn})、2025年8月）`, "自社サイト（1,200本超の記事）", "成約率 自然検索 0.45%、AI 1.24%", "期間は非公開"],
              [`Criteo（[ネットショップ担当者フォーラム](${SRC.criteo})、2026年3月）`, "米国の小売500社、2026年2月", "AI経由の成約率は、他のリファラルの約1.5倍", "米国の小売のみ"],
            ],
            caption: "各調査の公開ページをもとに作成（2026年12月10日に確認）。成約の定義（購入・申し込み・問い合わせ・会員登録）は調査ごとに違います。",
          },
          after: [
            `読み取れるのは3つです。1つ目に、量はどの調査でも小さく、全体の1%未満のことが多いこと。2つ目に、BtoBの問い合わせやSaaSの申し込みでは「高い」という結果が多く、ネットショップの購入では「自然検索より低い」という大規模な研究もあること。3つ目に、AI経由の訪問は数え方で大きく変わることです。Ahrefsの別の調査（約8万2千サイト、2025年5〜6月）では、AI経由の訪問は1回あたりの閲覧ページ数が少なく（2.27ページ、検索は2.79ページ）、直帰率は高い（67.8%、検索は63.7%）という結果でした（[Ahrefs](${SRC.ahrefsQualityJa})）。`,
            "つまり、「AIから来た人は買う気が高いから、何もしなくても成約する」とは言えません。答えで目的を果たして1ページで帰る人もいれば、比較を終えて申し込みに来る人もいます。どちらの人にも、着地したページで必要なことがすぐわかる作りが要ります。",
          ],
        },
        {
          heading: "AIから来た人は何を確かめに来るのか",
          paragraphs: [
            "AIの答えの中のリンクをクリックする人は、たいてい、すでにAIから要点を聞いています。だから、着地ページで知りたいのは「AIが言ったことは本当か」「自分の場合はどうか」「次に何をすればよいか」です。質問の型ごとに、確かめたいことを整理します。",
          ],
          table: {
            head: ["AIに聞いた質問の例", "クリックして確かめたいこと", "最初の画面に置くもの"],
            rows: [
              ["「駅の近くで土曜も診てくれる歯医者は？」", "本当に土曜に開いているか、場所、予約の方法", "診療時間（土曜）、最寄り駅からの道順、予約ボタン・電話"],
              ["「〇〇の費用はいくら？」", "自分の場合の総額、追加料金の条件", "料金表（税込）、総額の例、追加料金がかかる条件、いつ時点の料金か"],
              ["「AとBの違いは？」", "AIの比較が正しいか、自分に合うのはどちらか", "違いの表、向いている人・向いていない人"],
              ["「〇〇を頼める会社は？」", "自分の業種・地域・規模に対応しているか、実績", "対応範囲と対応外、近い業種の事例、相談の流れ"],
              ["「〇〇のやり方は？」", "手順の詳細、自分でできないときの頼み先", "手順と注意、手に負えないときの相談先"],
            ],
          },
          after: [
            "Orbit Mediaの調査では、AI経由の訪問を多く受けていたのはブログの記事で、成約率が高かったのは事例のページでした（[Orbit Media](" + SRC.orbit + ")）。PLAN-Bの自社サイトの調査でも、AI経由の比率が高かったのは業界特化・事例・調査のページでした（[PLAN-B](" + SRC.planbOwn + ")）。トップページではなく、記事や事例のページに着地することが多い前提で、そのページの中に次の一歩を用意しておく必要があります。",
          ],
        },
        {
          heading: "まず自社のデータで、AIからの着地ページを調べる",
          paragraphs: [
            "直す前に、AIから来た人がどのページに着地しているかを調べます。Googleアナリティクス4（GA4）での手順の例です。",
          ],
          list: [
            "期間を決める：少なくとも直近3か月。AI経由の訪問は少ないため、1か月では偏りやすい。",
            "AI経由の訪問を絞り込む：［レポート］＞［エンゲージメント］＞［ランディング ページ］を開き、セッションの参照元でAIサービスのドメインに当てはまるものだけに絞る（正規表現の例は下に載せます）。",
            "着地ページの上位10件を書き出す：ページごとに、セッション数・キーイベント（問い合わせ・予約・電話タップなど）の数を記録する。",
            "キーイベントが設定されているか確かめる：問い合わせフォームの送信、電話リンクのタップ、予約ボタンのクリックがキーイベントになっていなければ、先に設定する。ここがないと、直した効果が測れない。",
            "同じ質問をAIにする：上位のページごとに、そのページが答えていそうな質問をChatGPTやPerplexityにして、答えの内容とリンクされたページを記録する。",
          ],
          code: SOURCE_REGEX,
          after: [
            "上の正規表現は、参照元を「完全に一致」で絞るときの例です。AIサービスのドメインは変わることがあるため、自社のGA4に実際に記録されている参照元を見て足し引きしてください。Orbit Mediaの調査が書いているとおり、AIによる概要・AIモードからの訪問はGoogleの自然検索に、AIのアプリからの訪問はノーリファラー（direct）に入ることが多く、ここで見えるのは一部です。",
          ],
        },
        {
          heading: "着地ページの最初の画面に置く6つ",
          paragraphs: [
            "調べた上位のページについて、最初の画面（スマートフォンでスクロールせずに見える範囲）に次の6つがあるかを見ます。全部を詰め込む必要はありませんが、AIの答えと同じ事実がすぐ確かめられることと、次の一歩が見えることは外せません。",
          ],
          table: {
            head: ["置くもの", "理由", "例"],
            rows: [
              ["質問への答え（1〜2文）", "AIの答えと同じことが書いてあれば、すぐ安心できる", "「土曜は9時〜13時まで診療しています（日曜・祝日は休診）」"],
              ["確かめたい事実と、いつ時点か", "料金や時間は変わる。時点があれば古い情報と見分けられる", "「2026年12月1日からの料金（税込）」「最終更新：2026年12月10日」"],
              ["対象と対象外", "自分が当てはまるかが、問い合わせ前にわかる", "「対応地域：〇〇市・△△市」「法人のみ」「〇〇は扱っていません」"],
              ["根拠", "AIの答えを読んだ人は、裏付けを探しに来ている", "事例、資格・許可の番号、実績の数と数え方"],
              ["次の一歩（2〜3個）", "検討の段階が人によって違う", "「料金表を見る」「事例を見る」「予約する」"],
              ["問い合わせの前に聞かれること", "フォームの手前で迷う理由をなくす", "「見積もりは無料」「返事は1営業日以内」「しつこい営業はしません」"],
            ],
          },
        },
        {
          heading: "次の一歩は、業種と検討の段階で変える",
          paragraphs: [
            "AIから来た人がすでに決めているとは限りません。まだ比べている人には軽い一歩を、決めた人にはすぐ申し込める一歩を用意します。",
          ],
          table: {
            head: ["業種", "比べている人への一歩", "決めた人への一歩"],
            rows: [
              ["店舗・医院・サロン", "メニューと料金、アクセス、店内や設備の写真", "予約ボタン、電話（タップで発信）、空き状況"],
              ["士業・コンサル・BtoBのサービス", "料金表、事例、進め方と期間", "無料相談の申し込み、日程の予約、見積もりの依頼"],
              ["SaaS・ソフトウェア", "機能の比較表、導入事例、料金プラン", "無料トライアル、デモの申し込み"],
              ["ネットショップ", "仕様・サイズ表、送料・返品の条件、レビュー", "カートに入れる、在庫と届く日の表示"],
            ],
          },
          after: [
            "ボタンの文言は「お問い合わせ」だけにせず、押したら何が起きるかを書きます（「料金の見積もりを依頼する（無料・3分）」など）。記事のページなら、結論のすぐ後と記事の最後の2か所に置くと、答えだけ読んで帰る人にも、最後まで読んだ人にも見えます。",
          ],
        },
        {
          heading: "やってはいけないこと",
          list: [
            "着地した瞬間にポップアップやフォームで本文をふさぐ：確かめに来た人が事実を読めないまま帰ってしまいます。",
            "料金を「お問い合わせください」だけにする：AIが料金を答えている業種では、ページに目安もないと比べる材料になりません。決められない場合は「〇〇円〜（条件で変わります）」と条件を書きます。",
            "AIの答えとページの事実が食い違ったまま放置する：古い料金や営業時間がページのどこかに残っていると、AIも人も迷います。",
            "AIのクローラーにだけ別の内容を見せる：人が見るページとAIが読むページは同じにします。見せ分けは、検索エンジンのスパムの扱いになるおそれがあります。",
            "AI経由の成約率が高いという他社の数字を、そのまま自社の目標にする：調査によって結果は逆になり、数も少ないため、自社の記録で判断します。",
            "「AIが選んだNo.1」などの表現を使う：AIの答えは日々変わり、根拠のない最上級の表現は誤解を招きます。",
          ],
        },
        {
          heading: "WordPressでの手順",
          list: [
            "上の手順でAI経由の着地ページの上位10件を決め、それぞれの「確かめたいこと」を1行で書き出す。",
            "各ページの冒頭（タイトルのすぐ下）に、グループブロックで「要点」の枠を作り、答え・事実・時点・対象を3〜5行で書く。ページの中の他の記述と数字が同じか確かめる。",
            "次の一歩のボタンを「同期パターン」（WordPress 6.3より前の名前は再利用ブロック）で作る。料金表・予約・相談のボタンを1か所で管理でき、料金や電話番号を変えたときの直し漏れを防げる。",
            "電話番号は tel: のリンクにし、予約や問い合わせのボタンと一緒に、結論の後と記事の最後に置く。",
            "フォームの送信、電話リンクのタップ、予約ボタンのクリックをGA4のキーイベントに設定する（Site KitやGoogleタグマネージャーなど、使っている方法で）。",
            "ページに出している料金・時間・住所が、構造化データやGoogleビジネスプロフィールの値と同じか確かめる。",
            "直した日とページを記録し、4〜8週間後に、同じ条件（期間・参照元の絞り込み）でキーイベントの数を比べる。",
          ],
        },
        {
          heading: "測り方：少ない数でも判断できるようにする",
          paragraphs: [
            "AI経由の訪問は少ないため、率（パーセント）だけを見ると、1件の問い合わせで大きく上下します。Orbit Mediaの調査も、AI経由が100セッション以上あるサイトだけを集計しています。月の訪問が少ないうちは、率より件数と中身を見ます。",
          ],
          table: {
            head: ["見るもの", "どこで", "読み方"],
            rows: [
              ["AI経由の訪問数と着地ページ", "GA4（参照元で絞り込み）", "どのページが入口になっているか。増えたページは引用が増えた可能性"],
              ["キーイベントの件数", "GA4", "率より件数。四半期ごとに合計して比べる"],
              ["社名での検索の数", "Search Console（検索キーワードで社名を含むもの）", "AIで知って、あとから社名で検索して来る人がいる"],
              ["「何で知りましたか」の回答", "問い合わせフォームの選択肢・電話の聞き取り", "選択肢に「ChatGPTなどのAI」を足す。GA4で見えない分を補える"],
              ["AIの答えへの登場", "決めた質問を毎月記録", "クリックの前の段階。[AIでの登場率の測り方](/guide/measure-ai-visibility)"],
            ],
          },
          after: [
            "Visibility Labsの調査を紹介したSearch Engine Landの記事も、AIで知ったあとに社名で検索して買う人はGA4ではAI経由に数えられないため、購入後のアンケートを勧めています（[Search Engine Land](" + SRC.visibilityLabs + ")）。小さな会社では、フォームの選択肢を1つ足すのがいちばん手軽です。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、無料）は、AIがサイトの事実を正しく読めるようにする道具です。店舗・会社の構造化データ、llms.txt、AI検索のクローラーの許可を整え、診断で本文と構造化データの食い違いなどを知らせます。着地ページの見た目やボタンの配置は変えません。",
            "初期設定では、公開ページに外部のスクリプトを読み込まず、訪問者のデータも送りません。任意のブラウザタグ（初期はオフ）を有効にすると、フォームの項目の構造と送信の結果を報告します（入力された名前やメールアドレスなどの値は送らない設計です）。フォームが壊れていないかを見たい場合の選択肢です。",
            "AIの答えに自社が出ているかは、FreeとStandardでは月1回の無料AIチェック（Perplexityに3つの質問）で、Pro（月14,800円〜）ではAI登場率の計測（ベータ、現在はPerplexity）で確かめられます。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データが重複しません。",
            `まずは[無料のチェック](/check)で、AIが読む情報の状態を確かめられます。WordPressなら[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "AI経由の着地ページの上位10件を、直近3か月のGA4で書き出した",
            "問い合わせ・予約・電話タップがキーイベントになっている",
            "各ページの最初の画面に、質問への答えが1〜2文で書いてある",
            "料金・時間などの事実に、いつ時点かが書いてある",
            "対象と対象外が書いてある",
            "事例・資格・実績などの根拠がページの中か、すぐ行ける場所にある",
            "次の一歩が、比べている人向けと決めた人向けの2種類以上ある",
            "着地した瞬間に本文をふさぐポップアップがない",
            "ページの事実が、構造化データ・外部の掲載先と一致している",
            "問い合わせフォームに「何で知りましたか」の選択肢があり、AIを選べる",
          ],
        },
      ],
      faqs: [
        { q: "AIから来た人は、検索から来た人より成約しやすいですか？", a: "調査によって違います。BtoBやSaaSでは高いという結果が多い一方、ネットショップ973サイトの研究ではChatGPT経由の購入率は自然検索より低いという結果でした。数も少ないため、自社のデータで判断してください。" },
        { q: "AIから何人来ているかは、どうやって調べますか？", a: "GA4で、セッションの参照元を chatgpt.com や perplexity.ai などAIサービスのドメインで絞り込みます。ただし、AIによる概要・AIモードからの訪問は自然検索に、AIアプリからの訪問はノーリファラーに入ることが多く、見えるのは一部です。" },
        { q: "AIから来た人専用の着地ページを作るべきですか？", a: "おすすめしません。AIが引用するのは既存のページで、人とAIに別の内容を見せることもできません。いま着地しているページの最初の画面に、答え・事実・次の一歩を足すほうが確実です。" },
        { q: "直帰率が高いのは悪いことですか？", a: "必ずしも悪くありません。AIの答えを確かめて目的を果たした人も直帰に数えられます。直帰率より、キーイベントの件数と「何で知りましたか」の回答を見てください。" },
        { q: "どのくらいで効果がわかりますか？", a: "AI経由の訪問が月に数十件以下なら、1〜2か月では判断できません。直した日を記録し、四半期ごとに件数を比べるのが現実的です。" },
        { q: "小さなお店でもやる意味はありますか？", a: "あります。AIで店を知った人が確かめたいのは、営業時間・場所・予約の方法など、もともとページに必要な事実です。最初の画面でそれが見つかれば、AI以外から来た人にも役立ちます。" },
        { q: "Nurevo AEOで着地ページを作れますか？", a: "作れません。Nurevo AEOは構造化データ・llms.txt・AIクローラーの設定など、AIがサイトの事実を読むための部分を担当します。ページの文章やボタンは、WordPressの編集画面で直してください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPT、OpenAI、Perplexity、Microsoft、Copilot、Microsoft Clarity、Google、Googleアナリティクス、Search Console、Gemini、Claude、Anthropic、Ahrefs、Seer Interactive、Orbit Media、Wix、Criteo、Visibility Labs、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },

    en: {
      title: "Turn AI Search Visitors Into Enquiries: Landing Pages | Nurevo",
      description: "What visitors from ChatGPT or Perplexity come to check, why AI conversion studies disagree, how to find your AI landing pages in GA4, and what to fix in WordPress.",
      h1: "Turning AI search visitors into enquiries: how to build and measure the pages they land on",
      lead: "Most people who click a link in a ChatGPT or Perplexity answer have already done rough comparison inside the AI and are coming to check whether it holds. The page they land on should let them confirm the facts the AI gave (price, who it is for, location, conditions) on the first screen, offer two or three next steps that fit their stage, and be measured with your own data. Some studies find AI-referred visits convert better and others find they convert worse, and they are often around 1% of traffic or less, so judge by your own landing-page records rather than other companies' numbers.",
      intro: [
        "Written 10 December 2026 (JST). Each study cited here was checked on its published page on that day.",
        "This guide is about what happens after the click in an AI answer. How to measure whether you appear in AI answers at all is in [how to measure AI visibility](/guide/measure-ai-visibility); which facts to put on price and booking pages is in [writing a pricing page](/guide/pricing-page-ai-search) and [writing a booking page](/guide/booking-page-ai-search).",
        "AI answers change from day to day, and which page gets cited is not fixed. Nothing here guarantees conversions or citations.",
      ],
      sections: [
        {
          heading: "The studies disagree: do AI-referred visitors convert better?",
          paragraphs: [
            "You often hear that visitors from AI convert several times better. Put the main studies side by side and the results point in different directions.",
          ],
          table: {
            head: ["Study", "What was measured", "Result", "Caveats"],
            rows: [
              [`Seer Interactive ([case study](${SRC.seer}), June 2025)`, "One client site, Oct 2024 to Apr 2025", "Conversion rate ChatGPT 15.9%, Perplexity 10.5%, Google organic 1.76%", "One site. AI traffic was 0.07% of organic"],
              [`Seer Interactive ([on Wix AI Search Lab](${SRC.wixSeer}))`, "50 Seer clients, Jan to Jul 2025", "AI-referred average 13.8%, organic 9.3%", "AI was 0.08% of sessions"],
              [`Ahrefs ([Japanese edition](${SRC.ahrefsConvJa}), June 2025)`, "Ahrefs' own site, 30 days", "AI search was 0.5% of visits and 12.1% of new signups", "One SaaS site"],
              [`Orbit Media ([research](${SRC.orbit}), July 2026)`, "97 B2B sites, about 28.9M sessions, Jul 2025 to Jun 2026", "AI visitors about 3x more likely to become leads than other organic sources; same pattern on about two-thirds of sites", "AI Overviews and AI Mode count as organic search, AI apps often show as direct, so AI is undercounted"],
              [`Microsoft Clarity ([blog](${SRC.clarity}), Nov 2025)`, "1,200+ publisher and news sites, one month", "Sign-up rate AI 1.66%, search 0.15%", "AI under 1% of traffic"],
              [`Kaiser and Schulze ([Marketing Science](${SRC.informs}), Apr 2026)`, "973 online shops, Aug 2024 to Jul 2025", "ChatGPT referrals convert below organic search, affiliate and others; above paid social only", "Last-click only. Descriptive, not causal"],
              [`Visibility Labs ([Search Engine Land](${SRC.visibilityLabs}))`, "94 ecommerce brands, 2025", "ChatGPT 1.81% vs non-branded organic 1.39%", "Homepage and blog excluded. Lower average order value from ChatGPT"],
              [`PLAN-B ([client sites](${SRC.planbClients}), July 2025)`, "Several client sites in Japan, Feb to Apr 2025", "AI converted better than other channels on 35.1% of sites", "Number of sites not disclosed"],
              [`PLAN-B ([own domains](${SRC.planbOwn}), Aug 2025)`, "Own sites, 1,200+ articles", "Conversion rate organic 0.45%, AI 1.24%", "Period not disclosed"],
              [`Criteo ([Netshop Tantosha Forum](${SRC.criteo}), Mar 2026)`, "500 US retailers, Feb 2026", "AI referrals about 1.5x the conversion rate of other referral channels", "US retail only"],
            ],
            caption: "Compiled from each study's published page (checked 10 December 2026). What counts as a conversion (purchase, signup, lead, registration) differs between studies.",
          },
          after: [
            `Three things stand out. First, the volume is small in every study, often under 1% of all traffic. Second, B2B leads and SaaS signups mostly come out higher, while a large study of online shops found ChatGPT purchases converting below organic search. Third, how AI visits are counted changes the result a lot. In a separate Ahrefs study (about 82,000 sites, May to June 2025), AI-referred visits viewed fewer pages per session (2.27 vs 2.79 for search) and bounced more often (67.8% vs 63.7%) ([Ahrefs](${SRC.ahrefsQualityJa})).`,
            "So you cannot assume that AI visitors are ready to buy and will convert on their own. Some confirm the answer and leave after one page; others have finished comparing and arrive ready to sign up. Both need a page where what they came for is obvious straight away.",
          ],
        },
        {
          heading: "What AI visitors come to check",
          paragraphs: [
            "Someone who clicks a link inside an AI answer has usually already heard the gist from the AI. On your page they want to know: is what the AI said true, does it apply to me, and what do I do next. Here is what that looks like for common types of question.",
          ],
          table: {
            head: ["Example question to the AI", "What they click through to check", "What to put on the first screen"],
            rows: [
              ["\"A dentist near the station that's open on Saturdays?\"", "Whether it really opens on Saturday, where it is, how to book", "Saturday hours, directions from the nearest station, booking button and phone"],
              ["\"How much does X cost?\"", "The total for their case and when extra charges apply", "Price list including tax, a worked total, conditions for extra charges, the date prices apply from"],
              ["\"What's the difference between A and B?\"", "Whether the AI's comparison is right and which suits them", "A comparison table, who each option suits and does not suit"],
              ["\"Who can do X for me?\"", "Whether you cover their industry, area and size, and your track record", "What you do and do not cover, a case from a similar business, how an enquiry proceeds"],
              ["\"How do I do X?\"", "The full steps and who to ask if they cannot do it themselves", "Steps and cautions, and where to get help if it is beyond them"],
            ],
          },
          after: [
            "In Orbit Media's study, blog posts received the most AI visits while case-study pages had the highest conversion rate ([Orbit Media](" + SRC.orbit + ")). PLAN-B's study of its own sites also found the AI share highest on industry-specific, case-study and research pages ([PLAN-B](" + SRC.planbOwn + ")). Expect people to land on articles and case studies rather than your homepage, and put the next step inside those pages.",
          ],
        },
        {
          heading: "Start with your own data: find your AI landing pages",
          paragraphs: [
            "Before changing anything, find out which pages AI visitors actually land on. Here is one way to do it in Google Analytics 4 (GA4).",
          ],
          list: [
            "Pick a period: at least the last three months. AI visits are few, so a single month is easily skewed.",
            "Filter to AI visits: open Reports > Engagement > Landing page and filter session source to the AI services' domains (an example regular expression is below).",
            "Write down the top 10 landing pages: for each, record sessions and key events (enquiries, bookings, phone taps and so on).",
            "Check key events exist: if form submissions, phone-link taps and booking-button clicks are not key events, set them up first. Without them you cannot measure the effect of your changes.",
            "Ask the AI the same question: for each top page, put the question it seems to answer to ChatGPT or Perplexity, and record the answer and which page is linked.",
          ],
          code: SOURCE_REGEX,
          after: [
            "The regular expression above is an example for filtering source with an exact match. AI services' domains change, so add or remove entries based on the sources that actually appear in your GA4. As Orbit Media's study notes, visits from AI Overviews and AI Mode usually appear as Google organic search and visits from AI apps often appear as direct, so this shows only part of the picture.",
          ],
        },
        {
          heading: "Six things for the first screen of the landing page",
          paragraphs: [
            "For each top page, check whether the first screen (what a phone shows without scrolling) has these six things. You do not have to cram in all of them, but the facts the AI gave must be easy to confirm and the next step must be visible.",
          ],
          table: {
            head: ["What to include", "Why", "Example"],
            rows: [
              ["The answer to the question (one or two sentences)", "If it matches what the AI said, the visitor relaxes straight away", "\"We are open on Saturdays from 9:00 to 13:00 (closed Sundays and public holidays).\""],
              ["The facts they want to check, with a date", "Prices and hours change; a date separates current information from old", "\"Prices from 1 December 2026, tax included\", \"Last updated: 10 December 2026\""],
              ["Who it is for and not for", "Visitors know whether they qualify before enquiring", "\"Areas covered: X City and Y City\", \"Businesses only\", \"We do not handle Z\""],
              ["Evidence", "People who read an AI answer are looking for proof", "Case studies, licence or registration numbers, track-record figures with how they were counted"],
              ["Next steps (two or three)", "Visitors are at different stages", "\"See prices\", \"Read case studies\", \"Book now\""],
              ["Answers to pre-enquiry worries", "Removes reasons to hesitate before the form", "\"Free quote\", \"Reply within one business day\", \"No pushy follow-up\""],
            ],
          },
        },
        {
          heading: "Match the next step to the business and the stage",
          paragraphs: [
            "AI visitors have not necessarily decided. Give a light step to people still comparing and a direct step to people who have chosen.",
          ],
          table: {
            head: ["Business type", "Step for people still comparing", "Step for people who have decided"],
            rows: [
              ["Shops, clinics, salons", "Menu and prices, directions, photos of the premises", "Booking button, tap-to-call phone, availability"],
              ["Professional services, consultancies, B2B services", "Price list, case studies, process and timeline", "Free consultation request, meeting booking, quote request"],
              ["SaaS and software", "Feature comparison, customer stories, pricing plans", "Free trial, demo request"],
              ["Online shops", "Specs and size charts, shipping and returns, reviews", "Add to cart, stock and delivery date"],
            ],
          },
          after: [
            "Do not label buttons just \"Contact us\"; say what happens when they are pressed (for example \"Request a price estimate (free, 3 minutes)\"). On an article, place them right after the conclusion and again at the end, so both the people who read only the answer and those who read to the bottom see them.",
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Cover the content with a pop-up or form the moment someone arrives: people who came to check a fact leave without reading it.",
            "Answer prices only with \"please contact us\": where AI already quotes prices in your industry, a page without even a range gives people nothing to compare. If you cannot fix a price, write \"from X (varies with conditions)\" and state the conditions.",
            "Leave the AI's answer and your page out of step: if an old price or opening time survives somewhere on the page, both AI and people get confused.",
            "Show AI crawlers different content: keep the page people see and the page AI reads the same. Serving different content can be treated as search spam.",
            "Adopt another company's AI conversion rate as your target: studies point in opposite directions and volumes are small, so decide from your own records.",
            "Use claims like \"AI's No. 1 pick\": AI answers change daily, and unsupported superlatives mislead.",
          ],
        },
        {
          heading: "Steps in WordPress",
          list: [
            "Using the steps above, choose your top 10 AI landing pages and write one line for each on what visitors come to check.",
            "At the top of each page (just below the title), add a Group block as a \"key points\" box with the answer, facts, date and who it is for, in three to five lines. Check that the numbers match the rest of the page.",
            "Build the next-step buttons as a synced pattern (called a reusable block before WordPress 6.3). Price list, booking and consultation buttons are then managed in one place, so a change to a price or phone number is not missed anywhere.",
            "Make phone numbers tel: links and place them with the booking or enquiry buttons after the conclusion and at the end of the article.",
            "Set form submissions, phone-link taps and booking-button clicks as GA4 key events (with Site Kit, Google Tag Manager or whatever you already use).",
            "Check that the prices, hours and address on the page match your structured data and your Google Business Profile.",
            "Record the date and pages you changed, and after four to eight weeks compare key-event counts under the same conditions (period and source filter).",
          ],
        },
        {
          heading: "Measuring: make small numbers usable",
          paragraphs: [
            "Because AI visits are few, a rate (percentage) swings widely on a single enquiry. Orbit Media's study only included sites with at least 100 AI sessions. While your monthly visits are low, look at counts and content rather than rates.",
          ],
          table: {
            head: ["What to look at", "Where", "How to read it"],
            rows: [
              ["AI visits and landing pages", "GA4 (filtered by source)", "Which pages act as entry points. A page that grows may be cited more"],
              ["Key-event counts", "GA4", "Counts, not rates. Add up by quarter and compare"],
              ["Searches for your business name", "Search Console (queries containing your name)", "Some people learn of you in AI, then search your name later"],
              ["\"How did you hear about us?\" answers", "An option on the enquiry form, or asked on the phone", "Add \"ChatGPT or another AI\" as an option. Covers what GA4 cannot see"],
              ["Appearing in AI answers", "Record set questions every month", "The stage before the click. See [how to measure AI visibility](/guide/measure-ai-visibility)"],
            ],
          },
          after: [
            "The Search Engine Land write-up of the Visibility Labs study also recommends post-purchase surveys, because people who discover a brand in AI and later buy after searching its name are not counted as AI in GA4 ([Search Engine Land](" + SRC.visibilityLabs + ")). For a small business, adding one option to the form is the easiest start.",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "Nurevo AEO (a free WordPress plugin) helps AI read your site's facts correctly. It publishes business structured data, llms.txt and the AI search crawler rules, and its diagnosis flags things such as mismatches between your text and your structured data. It does not change your page layout or buttons.",
            "By default it loads no third-party script on public pages and sends no visitor data. If you enable the optional browser tag (off by default), it reports the structure of your forms and submission outcomes, and is designed not to send the values people type, such as names or email addresses. It is an option if you want to know whether a form is broken.",
            "To see whether you appear in AI answers, Free and Standard include a monthly free AI check (three questions put to Perplexity), and Pro (from USD 99/month) adds AI visibility measurement (beta, currently on Perplexity). Since 0.9.1 it works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.",
            `Start with the [free check](/check) to see the state of what AI reads on your site. On WordPress you can also [install it free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Listed the top 10 AI landing pages from the last three months in GA4",
            "Enquiries, bookings and phone taps are key events",
            "Each page's first screen answers the question in one or two sentences",
            "Facts such as prices and hours show the date they apply from",
            "Who it is for and not for is stated",
            "Evidence such as case studies, licences or track record is on the page or one click away",
            "There are at least two kinds of next step: for people comparing and for people who have decided",
            "No pop-up covers the content on arrival",
            "Facts on the page match the structured data and external listings",
            "The enquiry form asks \"How did you hear about us?\" with AI as an option",
          ],
        },
      ],
      faqs: [
        { q: "Do visitors from AI convert better than visitors from search?", a: "It depends on the study. B2B and SaaS studies mostly find higher rates, but a study of 973 online shops found ChatGPT referrals converting below organic search. Volumes are small too, so judge from your own data." },
        { q: "How do I find out how many visitors come from AI?", a: "In GA4, filter session source to AI services' domains such as chatgpt.com and perplexity.ai. Visits from AI Overviews and AI Mode usually count as organic search, and visits from AI apps often show as direct, so you only see part of it." },
        { q: "Should I build a separate landing page just for AI visitors?", a: "We do not recommend it. AI cites your existing pages, and you should not show AI and people different content. Adding the answer, facts and next steps to the first screen of the pages people already land on is more reliable." },
        { q: "Is a high bounce rate bad?", a: "Not necessarily. People who confirm the AI's answer and get what they need also count as bounces. Look at key-event counts and \"How did you hear about us?\" answers instead." },
        { q: "How long until I see results?", a: "If you get a few dozen AI visits a month or fewer, one or two months is not enough to tell. Record when you made changes and compare counts by quarter." },
        { q: "Is this worth it for a small shop?", a: "Yes. What people who found you through AI want to check is hours, location and how to book: facts your page needs anyway. If they are on the first screen, visitors from everywhere else benefit too." },
        { q: "Can Nurevo AEO build landing pages?", a: "No. Nurevo AEO handles the parts AI uses to read your facts, such as structured data, llms.txt and AI crawler rules. Edit the page text and buttons in the WordPress editor." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and AI search crawler access. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT, OpenAI, Perplexity, Microsoft, Copilot, Microsoft Clarity, Google, Google Analytics, Search Console, Gemini, Claude, Anthropic, Ahrefs, Seer Interactive, Orbit Media, Wix, Criteo, Visibility Labs, WordPress and other product names are trademarks or registered trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
