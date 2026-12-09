// Content page (agencies): AI search competitor analysis for a client.
// Which questions name which businesses, which pages and sites are cited as
// sources, how AI describes the client next to its competitors, and how to
// turn that into a report and a work plan without copying competitors.
// Separate from measure-ai-visibility (measuring the client's own appearance
// rate over time), agency-aeo-first-audit-proposal (first audit and proposal
// in general), agency-aeo-monthly-service (the monthly service and report),
// comparison-pages-ai-search (writing "A vs B" pages) and
// aeo-tools-comparison (tools).
//
// Written 2026-12-09 14時 (JST).
//
// Product facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt, docs/pro-measurement-implementation.md): free AI check for
// connected Free/Standard sites - once a month, three questions built from
// business type and area (never the name) to Perplexity, shows whether the
// business was named / site cited and who appeared instead. Pro (from 14,800
// JPY / USD 99, beta): fixed question set under the same conditions,
// competitor comparison and history, currently Perplexity. Citation order is
// the provider's source-list order, not a ranking. Share-of-citation
// denominator = own + chosen competitors' citations (same wording as
// measure-ai-visibility). /check takes any public URL.
//
// Outside facts and where they were read:
// - SparkToro / Gumshoe study as reported by Search Engine Journal
//   (Matt G. Southern, 2026-01-30): 2,961 prompts, Nov-Dec, each prompt run
//   60-100 times per platform on ChatGPT, Claude and Google AI Overviews / AI
//   Mode; <1 in 100 chance of the same list, same list in same order <0.1%;
//   not peer reviewed, partner sells AI tracking tools. Search Engine Land:
//   "track how often your brand appears across many prompts, run many times".
// - arXiv 2604.07585 "Don't Measure Once: Measuring Visibility in AI Search
//   (GEO)" (submitted 2026-04-08): answers vary across runs, prompts and time;
//   visibility as a distribution. No run count in the abstract.
// - Google "Optimizing your website for generative AI features on Google
//   Search" (read 2026-12-09): "still SEO"; page must be indexed and eligible
//   to be shown with a snippet. Only verbatim parts are used.
// - Google ai-features doc (version updated 2025-12-31, checked 2026-10-31 in
//   measure-ai-visibility): AI features counted under "Web" in Search Console.
//   Search Central blog June 2026: generative AI performance reports.
//   Search Console help 16908024 (read 2026-12-09) points to the Generative AI
//   performance report for measuring.
// - 消費者庁 comparative advertising page (checked 2026-12-01 in
//   comparison-pages-ai-search): three requirements.
// - Google spam policies apply to generative AI responses (SER 2026-05-15,
//   checked in choose-ai-search-optimization-provider).
// - Top articles' own recommendations (as their recommendations, not facts):
//   Moburst 3 runs per prompt; Frase 2-3; Jinrai 7+ runs, 3-5 competitors,
//   about 20 queries; Meltwater 3-5 competitors, record model/language/region/
//   login state; HubSpot 10-15 starter queries.
// Not stated on purpose: tool prices, citation-rate statistics from vendor
// articles (e.g. the turboaudit figures quoted by koukoku.jp), whether Google
// uses llms.txt (only in a model summary), hours or prices for the work.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";

const SRC = {
  sej: "https://www.searchenginejournal.com/ai-recommendations-change-nearly-every-query-sparktoro/566242",
  sel: "https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076",
  arxiv: "https://arxiv.org/abs/2604.07585",
  googleGuide: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleBlog: "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports",
  gscControl: "https://support.google.com/webmasters/answer/16908024?hl=en",
  caaCompare: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/comparative_advertising/",
  spam: "https://developers.google.com/search/docs/essentials/spam-policies",
  spamJa: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja",
  ser: "https://www.seroundtable.com/google-spam-policies-apply-ai-responses-41331.html",
  koukoku: "https://www.koukoku.jp/service/suketto/marketer/seo/%E7%94%9F%E6%88%90ai%E6%A4%9C%E7%B4%A2%E3%81%AE%E7%AB%B6%E5%90%88%E5%BC%95%E7%94%A8%E5%88%86%E6%9E%90%EF%BD%9C%E8%AA%BF%E6%9F%BB%E6%89%8B%E9%A0%86%E3%83%BB%E3%83%84%E3%83%BC%E3%83%AB%E6%AF%94%E8%BC%83/",
  ahrefsJa: "https://ahrefs.com/ja/blog/ai-search-competitor-analysis/",
  meltwater: "https://www.meltwater.com/jp/blog/ai-search-brand-competitor-analysis",
  jinrai: "https://jinrai.co.jp/?p=1510",
  hubspot: "https://blog.hubspot.com/marketing/aeo-competitor-analysis",
  siteimprove: "https://www.siteimprove.com/blog/aeo-competitive-benchmarking/",
  similarweb: "https://aisearch.similarweb.com/blog/ai-citation-analysis/",
  moburst: "https://www.moburst.com/blog/how-to-run-a-competitive-aeo-audit-for-ai-visibility/",
  frase: "https://www.frase.io/blog/geo-audit-template-for-agencies",
  ahrefsEn: "https://ahrefs.com/blog/ai-search-competitor-analysis",
};

export default {
  slug: "agency-ai-search-competitor-analysis",
  targetQueries: [
    "AI検索 競合分析 やり方",
    "LLMO 競合調査 制作会社",
    "ChatGPT 競合 引用 調べ方",
    "AI search competitor analysis for clients",
    "AEO competitor analysis agency",
    "AI share of voice competitors ChatGPT Perplexity",
  ],
  related: ["measure-ai-visibility", "agency-aeo-first-audit-proposal", "agency-aeo-monthly-service", "comparison-pages-ai-search", "aeo-tools-comparison"],
  locales: {
    ja: {
      title: "AI検索の競合分析のやり方：制作会社がお客様に出す調査の手順 | Nurevo",
      description: "ChatGPT・Perplexity・GoogleのAIでお客様の競合が選ばれる理由を調べる手順。質問の作り方、回数、記録表、出典ページの読み方、報告書の型、してはいけないこと。",
      h1: "AI検索の競合分析のやり方：お客様の競合がAIに選ばれている理由を調べ、報告書と作業計画にする手順",
      lead: "AI検索の競合分析では、「お客様の業種の質問で、AIがどの会社の名前を出し、どのページを出典にしているか」を、同じ質問を何回か聞いて記録し、出典になったページを読んで、お客様のサイトに足りない事実を見つけます。AIの回答は毎回変わるので、1回の結果で「競合に負けている」とは言えません。順位ではなく「何回のうち何回出たか」で比べ、競合の文章をまねるのではなく、お客様自身の事実を書き足す作業計画にするのが、この記事の手順です。",
      intro: [
        "作成日：2026年12月9日（JST）。対象は、お客様（店舗・医院・事務所・中小のBtoB）からAI検索対策を頼まれた、または提案したい制作会社とフリーランスです。お客様が自分で調べる場合にも使えます。",
        "AIの回答は、同じ質問でも日や聞き方、聞いた回によって変わります。この記事の手順は、いまの傾向をつかむためのものです。この調査や作業で、お客様がAIの回答に出ることを約束はできません。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「AI検索 競合分析」「AEO competitor analysis」などで上位に出る記事を11本選び、10本を読みました（2026年12月9日）。日本語は [GMO AIかんたん集客](${SRC.koukoku})（2026年11月更新）、[Ahrefs 日本語版](${SRC.ahrefsJa})（6月更新）、[Meltwater](${SRC.meltwater})（9月更新）、[仁頼](${SRC.jinrai})（12月更新）、英語は [HubSpot](${SRC.hubspot})（9月更新）、[Siteimprove](${SRC.siteimprove})（7月更新）、[Similarweb](${SRC.similarweb})（9月更新）、[Moburst](${SRC.moburst})（11月更新）、[Frase](${SRC.frase})（7月）、[Ahrefs](${SRC.ahrefsEn})（6月更新）です。Web担当者Forumの記事は取得できませんでした。`,
            "どの記事も「質問を決める→AIに聞く→競合と比べる→足りない内容を作る」という流れは共通です。多くは自社の計測ツールを使う前提で書かれていて、ツールなしで制作会社がお客様のために行う手順としては、次の点が抜けていました。",
          ],
          table: {
            head: ["抜けていた点", "なぜ制作会社が困るか"],
            rows: [
              ["地域の店舗・医院・事務所の例", "例はほぼ全部が全国区のブランドやSaaS。地域のお客様では、競合は近くの同業だけでなく、ポータルサイトや口コミサイトになることが多い"],
              ["同じ質問を何回聞くか", "回数を書いていたのは3本（2〜3回、3回、7回以上）だけで、理由の説明も記事によって違う。回数を決めないと、月ごとの比較ができない"],
              ["「名前が出た」と「出典になった」を分けた記録", "混ぜて数えると、AIが名前は出すがサイトを読んでいない会社と、サイトを出典にしている会社の区別がつかない"],
              ["お客様に出す報告書の形", "報告書のテンプレートがあったのは Ahrefs（日本語版・英語版）と Frase だけで、Ahrefs は自社ツールの画面を使う前提。ツールを持たない制作会社が、調べた条件と「約束しないこと」まで含めてお客様に渡す形はまとまっていない"],
              ["してはいけないこと", "競合の構成や形式をまねるよう勧める記事はあったが、文章のコピーや比較広告のルールにはっきり触れた記事はなかった（公正な比較に一言触れた記事が1本）"],
            ],
            caption: "個別の記事の評価ではなく、制作会社がお客様の仕事としてこの調査をするときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "競合分析で調べる3つのこと",
          paragraphs: [
            "SEOの競合分析は「検索結果で何位か」を比べますが、AIの回答には決まった順位がありません。AI検索の競合分析で調べるのは次の3つです。",
          ],
          list: [
            "名前：お客様の業種の質問で、AIの回答本文にどの会社・お店の名前が出るか。",
            "出典：回答の出典（引用元）として、どのサイトのどのページが示されるか。競合の公式サイトか、ポータル・口コミサイト・比較記事か。",
            "説明：AIがお客様と競合をそれぞれどう説明しているか。料金・対応エリア・営業時間などに誤りや古い情報がないか。",
          ],
          after: [
            "名前と出典は別々に数えます。名前は出るのに出典になっていない会社は、ポータルや口コミなどほかのサイトの情報で語られている可能性があります。出典になっている会社は、そのページの書き方を読む価値があります（読み方は後の節で説明します）。",
          ],
        },
        {
          heading: "手順1：競合を決める（お客様が思う競合とAIの競合は違う）",
          paragraphs: [
            "最初にお客様に「競合だと思う会社」を3〜5社聞きます。そのうえで、後の手順でAIに聞いた結果から、実際に名前が出た会社と出典になったサイトを足します。お客様が意識していない会社や、同業ではないサイト（地域のポータル、予約サイト、口コミサイト、まとめ記事）がAIの回答では競合になっていることがよくあります。",
            "競合の数は、上位の記事でも3〜5社を勧めるものが多く（[Meltwater](" + SRC.meltwater + ")、[仁頼](" + SRC.jinrai + ")）、制作会社がお客様に説明できる量としても妥当です。ポータルや口コミサイトは「競合」と別の列に分けて記録すると、報告のときに「この質問では、AIは店のサイトではなく口コミサイトを読んでいる」と説明できます。",
          ],
        },
        {
          heading: "手順2：お客様の客が聞く質問を作る",
          paragraphs: [
            "質問は、お客様の客が実際にAIに聞きそうな文にします。お客様の名前を入れた質問（指名の質問）は、名前が出るのが当たり前なので、競合との比較の数字からは外し、「説明に誤りがないか」を見るためだけに使います。最初は15〜20問が扱いやすい量です。",
          ],
          table: {
            head: ["質問の型", "地域の店舗・医院の例", "BtoB・SaaSの例"],
            rows: [
              ["地域×業種", "「〇〇駅の近くで評判のいい歯医者は？」", "「大阪で中小企業向けの勤怠管理の導入支援をしている会社は？」"],
              ["条件つき", "「土日も診療している〇〇区の歯科は？」", "「30人規模の会社で使える、月額の安い勤怠管理システムは？」"],
              ["比較", "「〇〇区の矯正歯科、選び方と候補は？」", "「勤怠管理のAとBの違いは？」"],
              ["料金・手続き", "「〇〇区でマウスピース矯正の費用はいくら？」", "「勤怠管理システムの導入費用と期間の目安は？」"],
              ["指名（比較の数字から外す）", "「〇〇歯科の診療時間は？」", "「〇〇社のサービスの料金は？」"],
            ],
            caption: "例の地名・会社名は置き換えて使ってください。業種に合わない型は省きます。",
          },
          after: [
            "質問の一覧は、次の月も同じものを使います。途中で質問を変えると、前の月の数字と比べられなくなります。変えるときは、変えた日と理由を記録に残します。",
          ],
        },
        {
          heading: "手順3：同じ質問を何回か、同じ条件で聞く",
          paragraphs: [
            `AIの回答の変わりやすさは、数字でも示されています。SparkToro が AI の計測ツールの会社 Gumshoe と行った調査では、同じ質問を ChatGPT・Claude・Google の AI に1つにつき60〜100回ずつ聞いたところ、同じおすすめの一覧が返る確率は100回に1回未満、同じ順番で返る確率は0.1%未満でした（[Search Engine Journal、2026年1月30日](${SRC.sej})。査読を経た研究ではなく、協力した会社は計測ツールを売っている点に注意）。[Search Engine Land](${SRC.sel}) は、この調査から「多くの質問を何回も聞いて、名前が出る頻度を追う」ことを勧めています。2026年4月の論文「Don't Measure Once」も、回答は回・聞き方・時期によって変わるため、1回の観測では信頼できず、見え方を「分布」として捉える必要があるとしています（[arXiv 2604.07585](${SRC.arxiv})）。`,
            `上位の記事が勧める回数は、2〜3回（[Frase](${SRC.frase})）、3回（[Moburst](${SRC.moburst})）、7回以上（[仁頼](${SRC.jinrai})）と幅があります。この記事では、提案前の調査なら1つの質問を別々の会話で3回、月ごとの比較なら同じ回数を毎月、という決め方を勧めます。回数が少ないほど、1回の偶然で数字が大きく動くので、報告書にも回数を書きます。`,
          ],
          list: [
            "聞くたびに新しい会話（チャット）を始める。前の質問の流れが回答に影響するため。",
            "ログインの有無、記憶（メモリ）や過去の会話の設定、使ったモデルを記録する。個人の設定が回答に入ることがあるため、調査用の状態をそろえる。",
            "地域が関わる質問では、地名を質問に書く。どこから聞いたかに頼らない。",
            "日時と、使ったサービス（ChatGPT、Perplexity、GoogleのAIによる概要・AIモードなど）を記録する。",
            "回答の画面を保存する（スクリーンショットか、回答と出典の一覧のコピー）。報告書の証拠になる。",
          ],
          after: [
            "回答の数は「質問数×サービス数×回数」です。15問を2つのサービスで3回ずつ聞くと90回答になります。お客様と、どのサービスで何問・何回聞くかを最初に決めておくと、作業の量と報告の範囲がはっきりします。",
          ],
        },
        {
          heading: "手順4：記録表に書く",
          paragraphs: [
            "1つの回答を1行にします。スプレッドシートで十分です。名前と出典を別の列にするのが大事な点です。",
          ],
          table: {
            head: ["列", "書くこと", "例"],
            rows: [
              ["日時・サービス・条件", "聞いた日時、サービス名、ログインの有無、モデル", "2026-12-09 15:10、Perplexity、ログインなし"],
              ["質問・回", "質問の一覧の番号と、何回目か", "Q03・2回目"],
              ["名前が出た会社", "回答本文に名前が出た会社・お店（出た順）", "A歯科、B歯科、お客様"],
              ["出典のURL", "回答に示された出典のURL（表示された順）", "ポータルの店舗ページ、A歯科の料金ページ"],
              ["お客様の扱い", "名前が出たか、サイトが出典になったか", "名前○・出典×"],
              ["説明の誤り", "お客様や競合について、事実と違う・古い説明", "休診日が古い"],
              ["メモ", "回答が出なかった、エラーなど", "—"],
            ],
            caption: "出典の「表示された順」は、そのサービスが出典を並べた順であって、検索順位やおすすめの順位ではありません。",
          },
        },
        {
          heading: "手順5：集計する（順位ではなく割合で）",
          paragraphs: [
            "集計は次の3つの割合で行います。エラーで回答が得られなかった回は分母に入れません。指名の質問は、名前が出た割合の計算から外します。",
          ],
          table: {
            head: ["数字", "計算", "分かること"],
            rows: [
              ["名前が出た割合", "その会社の名前が出た回答の数 ÷ 回答の数", "AIの回答の中で、どれだけ候補として挙がるか"],
              ["出典になった割合", "その会社のサイトが出典に入った回答の数 ÷ 回答の数", "AIが、その会社のサイトをどれだけ読んで使っているか"],
              ["引用シェア", "その会社のドメインの引用回数 ÷（お客様＋決めた競合のドメインの引用回数の合計）", "決めた競合の中で、出典としてどれだけ選ばれているか"],
            ],
            caption: "1つの回答に複数のドメインが引用されるため、引用シェアの分母は回答の数とは一致しません。同じ回答の中で同じドメインが何度出ても1回と数えます。",
          },
          after: [
            "「AIでの順位○位」という数字は使いません。上の調査のとおり、一覧の順番は回ごとに大きく変わるからです。数字は質問の型ごとにも分けて見ます。「地域×業種の質問ではAが多いが、料金の質問ではお客様の料金ページが出典になっている」のように、型ごとの違いが作業の優先順位になります。",
            `測り方そのもの（回数と誤差の考え方、毎月の比べ方）は「[AIでの登場率の測り方](/guide/measure-ai-visibility)」で詳しく説明しています。`,
          ],
        },
        {
          heading: "手順6：出典になったページを読み、理由の候補を見つける",
          paragraphs: [
            "集計で、競合やポータルがよく出典になっている質問が分かったら、そのページを開いて、お客様のサイトと比べます。AIがなぜそのページを選んだかは外からは分かりません。ここで見つけるのは「理由の候補」で、確かめられるのは「お客様のサイトに、その質問に答える事実が書かれているか」です。",
          ],
          table: {
            head: ["出典になったページで見ること", "お客様のサイトで確かめること", "作業の例"],
            rows: [
              ["質問への答えが本文に文字で書かれているか（料金、対応エリア、営業時間、対象）", "同じ事実が、画像やPDFではなく本文の文字で書かれているか", "料金表を画像から文字の表にする"],
              ["質問に1ページで答えているか（料金ページ、よくある質問、比較のページ）", "その質問に答えるページがあるか。あっても、ほかの話と混ざっていないか", "料金とよくある質問のページを分けて作る"],
              ["日付と出典（いつの情報か、何に基づくか）", "料金や体制に更新日があるか。古い情報が残っていないか", "更新日を入れ、古いキャンペーンを消す"],
              ["構造化データ（ページのソースのJSON-LD）", "業種・住所・電話・営業時間などが構造化データにもあり、本文と一致しているか", "LocalBusiness や Organization を足す・直す"],
              ["ポータル・口コミサイトでの情報", "お客様のポータルやGoogleビジネスプロフィールの情報がサイトと一致しているか", "営業時間や住所の食い違いを直す"],
              ["AIのクローラーが読めるか", "お客様の /robots.txt で、AI検索のクローラーを止めていないか", "意図しない遮断を外す（お客様の了承を得て）"],
            ],
            caption: "競合のページは「何の事実が書かれているか」を見るために読みます。文章や表の作り方をまねるためではありません。",
          },
          after: [
            `お客様と競合のサイトの構造化データ・llms.txt・AIのクローラーの許可の状態は、[無料のAI読み取りチェック](/check)で、公開されているURLを入れれば確かめられます。同じ項目で並べると、技術面の差がお客様にも分かりやすくなります。ただし、技術面の差だけで出典の差を説明できるとは限りません。`,
          ],
        },
        {
          heading: "GoogleのAIの分は、お客様のSearch Consoleでも見る",
          paragraphs: [
            `Google は、生成AIの機能に向けた最適化について「Google 検索の観点では、生成AI検索の最適化は検索体験の最適化であり、SEOのままだ」と説明し、生成AIの機能に表示されるには、ページがインデックスされ、スニペット付きで表示できる状態である必要があるとしています（[Google 検索の生成AI機能に向けたウェブサイトの最適化](${SRC.googleGuide})、2026年12月9日に確認）。Google の AI による概要・AIモードでの競合分析は、通常の検索で競合がどのページで上位にいるかの確認と合わせて行います。`,
            `お客様自身の数字は、Search Console で見られます。GoogleのAI機能に表示されたサイトは、検索パフォーマンスの「ウェブ」の数字に含まれます（[Google：AI機能とウェブサイト](${SRC.googleAiJa})、2025年12月31日更新版で確認）。Google は2026年6月に生成AIのパフォーマンスレポートを発表し（[Search Central ブログ](${SRC.googleBlog})）、Search Console のヘルプも、生成AIの機能での成果はこのレポートで測るよう案内しています（[ヘルプ](${SRC.gscControl})、2026年12月9日に確認）。Search Console で見られるのはお客様のサイトの数字だけで、競合の数字は見られません。競合との比較は、この記事の手順の記録で行います。`,
          ],
        },
        {
          heading: "してはいけないこと",
          list: [
            `競合の文章や表をコピーする・言い換えて使う：著作権の問題に加えて、Google のスパムに関するポリシーは、ほかのサイトのコンテンツを独自の価値を加えずに転載すること（無断複製されたコンテンツ）を対象にしています。このポリシーは Google 検索の生成AIの回答にも当てはまると明記されました（[スパムに関するポリシー](${SRC.spamJa})、[Search Engine Roundtable、2026年5月15日](${SRC.ser})）。`,
            `競合を名指しで比べて、お客様を有利に見せる：日本では、比較広告は景品表示法の考え方に沿う必要があり、消費者庁は「主張する内容が客観的に実証されている」「実証された数値や事実を正確・適正に引用する」「比較の方法が公正である」の3つをすべて満たすことを求めています（[消費者庁：比較広告](${SRC.caaCompare})）。比較のページを作るときは「[比較ページのAI検索対策](/guide/comparison-pages-ai-search)」を参照してください。`,
            "AIにだけ見せる文章、隠した文字、お客様のことを書いた偽の口コミやまとめ記事を作る。",
            "1回の回答の画面だけで「競合に負けている」「AIに出ていない」と報告する。",
            "「AIでの順位」や「〇か月でAIに出る」といった数字を約束する。",
          ],
        },
        {
          heading: "お客様に出す報告書の型",
          paragraphs: [
            "報告書は、お客様が読んで「何が分かり、何をするか、何を約束しないか」が分かる形にします。次の6つの項目で、本文は2〜4ページに収まります。",
          ],
          list: [
            "調べた条件：期間、サービス（ChatGPT・Perplexity など）、質問の数、1問あたりの回数、ログインの有無。回答は変わるため、結果は傾向であることを一文で書く。",
            "全体の結果：お客様と競合ごとの「名前が出た割合」「出典になった割合」を1つの表で。順位は書かない。",
            "質問の型ごとの結果：どの型の質問でお客様が出ていない・出典になっていないか。",
            "出典になったサイト：競合の公式サイト、ポータル、口コミサイト、記事の別。お客様が直せるもの（自社サイト・ポータルの登録情報）と直せないもの（他社の記事）を分ける。",
            "AIの説明の誤り：お客様について、事実と違う・古い説明があれば、画面と正しい事実を並べて。",
            "作業計画：お客様のサイトに足す事実とページ、直す設定を、優先順に。次に同じ条件で測る時期。",
          ],
          after: [
            `報告書の作業を見積もりや月額のサービスにする方法は「[AI検索対策の見積もりの出し方](/guide/agency-aeo-estimate-work-hours)」と「[制作会社がAI検索対策を月額サービスにする方法](/guide/agency-aeo-monthly-service)」で、初回の提案の進め方は「[AI検索対策の初回診断と提案書の作り方](/guide/agency-aeo-first-audit-proposal)」で説明しています。`,
          ],
        },
        {
          heading: "お客様のサイトがWordPressの場合",
          paragraphs: [
            "見つかった作業のうち、本文の事実を書き足す作業はどのサイトでも同じです。WordPress なら、構造化データ・llms.txt・AIのクローラーの許可は、プラグインでまとめて整えられます。",
          ],
          list: [
            `[Nurevo AEO（WordPress.org で無料）](${WP_ORG})を入れ、設定画面で業種と、自動で読み取られた会社・お店の情報（住所・電話・営業時間など）を確かめる。`,
            "AEOの画面で、送る内容を読んで同意し、診断を実行する。足りないもの（構造化データ・llms.txt・AIのクローラーの許可）は、画面から無料で直せる。",
            "Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っていれば、その構造化データに足りない事実だけが足される。SEO SIMPLE PACK・VK All in One Expansion Unit とも、0.9.1 から構造化データを重複させずに併用できる。",
            "手順6で見つけた「答えるページ」（料金、よくある質問など）を作る。よくある質問は、設定画面に入力し、Nurevo FAQ ブロックを置いたページで構造化データとして出す。",
            "サイトを接続すると、Free・Standard プランでも月に1回、業種と地域から作った3つの質問（お客様の名前は含めない）を Perplexity に聞き、名前が出たか・サイトが出典になったか・代わりに誰が出たかが表示される。",
            "決めた質問のセットを同じ条件で繰り返し測り、競合との比較と推移を記録する継続計測は Pro（月14,800円〜、ベータ）で、現在の計測先は Perplexity。どちらも回答のサンプルを見るもので、すべての回答を観測するものではない。",
          ],
          after: [
            `複数のお客様のサイトを扱う制作会社には、[パートナー制度](${PARTNER})があります。`,
          ],
        },
        {
          heading: "始める前のチェックリスト",
          list: [
            "お客様に競合だと思う会社を3〜5社聞いた。",
            "質問を15〜20問、型ごとに作り、指名の質問を分けた。",
            "聞くサービス、1問あたりの回数、ログインの有無などの条件を決めて記録した。",
            "聞くたびに新しい会話を始め、回答の画面を保存した。",
            "名前が出た会社と出典のURLを別の列に記録した。",
            "エラーの回を分母から外し、割合で集計した。順位は使っていない。",
            "出典になったページを読み、お客様のサイトに足りない事実を書き出した。",
            "競合の文章や表をまねた作業が計画に入っていない。",
            "お客様について、AIの説明の誤りを画面と正しい事実で記録した。",
            "報告書に、回答は変わること、AIに出ることは約束できないことを書いた。",
          ],
        },
      ],
      faqs: [
        { q: "競合分析は、ツールがないとできませんか？", a: "できます。15〜20問を1つのサービスで3回ずつ聞き、スプレッドシートに記録すれば、提案前の調査には十分です。毎月同じ条件で続ける、サービスを増やす、といった段階で、手作業の量とツールの費用を比べて決めます。" },
        { q: "同じ質問を何回聞けばよいですか？", a: "決まった正解はなく、上位の記事でも2〜3回から7回以上まで幅があります。この記事では、提案前の調査は別々の会話で3回、月ごとの比較は毎月同じ回数を勧めます。大事なのは、回数を決めて変えないことと、報告書に回数を書くことです。" },
        { q: "競合がAIに選ばれている理由は分かりますか？", a: "外からは分かりません。分かるのは、出典になったページに何が書かれていて、お客様のサイトに何が足りないかです。報告書では「理由」ではなく「理由の候補」と「お客様のサイトで足す事実」として書きます。" },
        { q: "ポータルサイトや口コミサイトばかり出典になります。どうすればよいですか？", a: "まず、お客様のポータルやGoogleビジネスプロフィールの登録情報が、サイトと一致しているかを確かめて直します。そのうえで、その質問に答えるページがお客様のサイトにあるかを確かめ、なければ作ります。他社のサイトの記事は、お客様には変えられません。" },
        { q: "競合の名前を出した比較のページを作ってもよいですか？", a: "作れますが、日本では景品表示法の比較広告の考え方（客観的な実証、正確な引用、公正な比べ方）を満たす必要があります。競合の悪い点を強調するより、条件ごとの向き不向きを事実で書くほうが安全です。個別の表示は専門家に確認してください。" },
        { q: "Search Console で競合の数字は見られますか？", a: "見られません。Search Console で見られるのはお客様のサイトの数字だけです。GoogleのAI機能での表示はお客様の「ウェブ」の数字や生成AIのパフォーマンスレポートで見て、競合との比較はこの記事の記録で行います。" },
        { q: "どのくらいの頻度で調べ直せばよいですか？", a: "サイトに手を入れたあと、同じ条件で測り直すのが基本です。月額のサービスなら毎月、そうでなければ作業の前と、作業から1〜2か月後に測り、変化を報告します。AIの回答は作業以外の理由でも変わるので、変化を作業の成果と断定はしません。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "お客様と競合のサイトを、同じ項目で並べる",
        body: "無料のAI読み取りチェックは登録不要です。公開されているURLを入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。お客様と競合のサイトを同じ項目で比べる最初の一歩に使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "制作会社向けのパートナー制度", href: PARTNER },
      },
      footnote: "ChatGPT、Perplexity、Google、Gemini、Claude、Search Console、WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、HubSpot、Ahrefs、Meltwater、Similarweb、Siteimprove、Frase は、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "AI Search Competitor Analysis for Clients: Agency Guide | Nurevo",
      description: "How agencies find out why competitors get named and cited by ChatGPT, Perplexity and Google AI: questions, repeat runs, a log sheet, cited pages and a report outline.",
      h1: "AI Search Competitor Analysis: How Agencies Find Out Why a Client's Competitors Get Chosen, and Turn It into a Report and a Work Plan",
      lead: "An AI search competitor analysis records, over several runs of the same questions, which businesses an AI names and which pages it cites as sources for questions in your client's field. You then read the cited pages and find the facts missing from your client's site. AI answers change every time, so one run cannot tell you the client is \"losing\" to a competitor. This guide compares businesses by how often they appear, not by position, and turns the findings into a plan to publish the client's own facts rather than to copy competitors.",
      intro: [
        "Written 9 December 2026 (JST). It is for agencies and freelancers whose clients (local shops, clinics, professional offices, small B2B companies) have asked for AI search work, or who want to propose it. Business owners can follow it for their own site too.",
        "AI answers change with the day, the wording and the run, even for the same question. The steps here show the current pattern. Neither this analysis nor the work that follows can guarantee that a client will appear in AI answers.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We picked 11 top results for searches such as "AEO competitor analysis" and "AI search competitor analysis" and read 10 of them on 9 December 2026. In English: [HubSpot](${SRC.hubspot}) (updated September 2026), [Siteimprove](${SRC.siteimprove}) (updated July), [Similarweb](${SRC.similarweb}) (updated September), [Moburst](${SRC.moburst}) (updated November), [Frase](${SRC.frase}) (July) and [Ahrefs](${SRC.ahrefsEn}) (updated June). In Japanese: [GMO AI Kantan Shukyaku](${SRC.koukoku}) (updated November), [Ahrefs Japan](${SRC.ahrefsJa}) (updated June), [Meltwater Japan](${SRC.meltwater}) (updated September) and [Jinrai](${SRC.jinrai}) (updated December). One article on Web Tantousha Forum could not be fetched.`,
            "They share the same flow: pick questions, ask the AI, compare with competitors, create the missing content. Most assume you are using the author's own tracking tool. As a procedure an agency can run for a client without a tool, these points were missing:",
          ],
          table: {
            head: ["What was missing", "Why it matters for an agency"],
            rows: [
              ["Examples for local shops, clinics and offices", "Almost every example is a national brand or a SaaS product. For a local client, the competition in AI answers is often directories and review sites, not only nearby businesses"],
              ["How many times to ask each question", "Only three articles gave a number (2-3, 3, 7 or more), each with a different reason. Without a fixed number, month-to-month comparison breaks"],
              ["Logging \"named\" and \"cited\" separately", "Counted together, you cannot tell a business the AI names without reading its site from one whose site the AI uses as a source"],
              ["A report format for the client", "Only Ahrefs (English and Japanese) and Frase offered a report template, and Ahrefs assumes its own tool. There was no format for an agency without a tool to hand over the conditions it used and what it cannot promise"],
              ["What not to do", "Some articles recommend replicating competitors' formats. None clearly covered copying text or comparative advertising rules (one mentioned fair comparisons in a line)"],
            ],
            caption: "This is not a review of any single article, only a list of points that tend to be missed when an agency runs this work for a client.",
          },
        },
        {
          heading: "The three things a competitor analysis looks at",
          paragraphs: [
            "An SEO competitor analysis compares rankings. AI answers have no fixed ranking. An AI search competitor analysis looks at three things:",
          ],
          list: [
            "Names: which businesses are named in the body of the answer to questions in the client's field.",
            "Sources: which pages on which sites are shown as sources (citations). The competitor's own site, or a directory, review site or comparison article?",
            "Descriptions: how the AI describes the client and each competitor, and whether prices, service area, opening hours and similar facts are wrong or out of date.",
          ],
          after: [
            "Count names and sources separately. A business that is named but never cited may be described from other sites such as directories or reviews. A business whose site is cited is worth a close look at how that page is written (covered below).",
          ],
        },
        {
          heading: "Step 1: Choose the competitors (the client's list and the AI's list differ)",
          paragraphs: [
            "Start by asking the client for three to five businesses they see as competitors. Then add the businesses that are actually named and the sites that are actually cited when you run the questions. AI answers often include businesses the client never thought of, and sites that are not in the same trade at all: local directories, booking sites, review sites and listicles.",
            "Several top articles also suggest three to five competitors ([Meltwater](" + SRC.meltwater + "), [Jinrai](" + SRC.jinrai + ")), and it is a sensible amount to explain to a client. Log directories and review sites in a separate column from competitors. That lets you tell the client, \"for this question, the AI reads a review site, not your website\".",
          ],
        },
        {
          heading: "Step 2: Write the questions your client's customers ask",
          paragraphs: [
            "Write each question the way a customer would actually ask an AI. Questions that contain the client's name (branded questions) will of course name the client, so leave them out of the competitor numbers and use them only to check the description for errors. Fifteen to twenty questions is a workable start.",
          ],
          table: {
            head: ["Question type", "Local shop or clinic", "B2B or SaaS"],
            rows: [
              ["Area + trade", "\"Which dentists near [station] have a good reputation?\"", "\"Which firms in [city] help small businesses roll out time-tracking software?\""],
              ["With conditions", "\"Dentists in [district] open on weekends?\"", "\"Affordable monthly time-tracking software for a 30-person company?\""],
              ["Comparison", "\"How do I choose an orthodontist in [district], and who should I consider?\"", "\"What is the difference between time-tracking tools A and B?\""],
              ["Price or process", "\"How much do clear aligners cost in [district]?\"", "\"How much does time-tracking software cost to set up, and how long does it take?\""],
              ["Branded (excluded from comparison)", "\"What are [clinic name]'s opening hours?\"", "\"What does [company] charge for its service?\""],
            ],
            caption: "Replace the place and company names. Leave out types that do not fit the trade.",
          },
          after: [
            "Use the same question list next month. If you change questions, you can no longer compare with last month. When you do change them, log the date and the reason.",
          ],
        },
        {
          heading: "Step 3: Ask each question several times under the same conditions",
          paragraphs: [
            `There are numbers on how much AI answers vary. In a study SparkToro ran with Gumshoe, an AI tracking company, each prompt was run 60 to 100 times per platform on ChatGPT, Claude and Google's AI. The chance of getting the same list of recommendations twice was under 1 in 100, and the same list in the same order appeared less than 0.1% of the time ([Search Engine Journal, 30 January 2026](${SRC.sej}); note that it is not peer-reviewed research and the partner sells tracking tools). [Search Engine Land](${SRC.sel}) draws the lesson to track how often a brand appears across many prompts, run many times. An April 2026 paper, "Don't Measure Once", also finds that answers vary across runs, prompts and time, so one-off observations are unreliable and visibility should be treated as a distribution ([arXiv 2604.07585](${SRC.arxiv})).`,
            `The top articles recommend anything from 2-3 runs ([Frase](${SRC.frase})) or 3 runs ([Moburst](${SRC.moburst})) to 7 or more ([Jinrai](${SRC.jinrai})). This guide suggests three runs of each question in separate conversations for a pre-proposal analysis, and the same number every month for monthly comparison. The fewer the runs, the more a single chance result moves the numbers, so put the run count in the report.`,
          ],
          list: [
            "Start a new conversation (chat) for every run, so the earlier question does not shape the answer.",
            "Log whether you were signed in, the memory or chat history settings, and the model. Personal settings can affect answers, so keep a consistent research setup.",
            "For local questions, put the place name in the question rather than relying on where you are asking from.",
            "Log the date and time and the service (ChatGPT, Perplexity, Google AI Overviews or AI Mode, and so on).",
            "Save the answer screen (a screenshot, or a copy of the answer and its source list). It is your evidence for the report.",
          ],
          after: [
            "The number of answers is questions × services × runs. Fifteen questions on two services, three runs each, gives 90 answers. Agreeing with the client up front on services, questions and runs makes the workload and the report's scope clear.",
          ],
        },
        {
          heading: "Step 4: Fill in the log sheet",
          paragraphs: [
            "One answer per row. A spreadsheet is enough. The key point is keeping names and sources in separate columns.",
          ],
          table: {
            head: ["Column", "What to write", "Example"],
            rows: [
              ["Date, service, conditions", "When you asked, which service, signed in or not, model", "2026-12-09 15:10, Perplexity, signed out"],
              ["Question and run", "Question number from your list and which run", "Q03, run 2"],
              ["Businesses named", "Businesses named in the answer body, in order", "Dentist A, Dentist B, client"],
              ["Source URLs", "Source URLs shown with the answer, in the order shown", "Directory listing page, Dentist A's price page"],
              ["Client result", "Named or not; site cited or not", "Named yes, cited no"],
              ["Description errors", "Wrong or outdated statements about the client or competitors", "Old closing day"],
              ["Notes", "No answer, errors and so on", "—"],
            ],
            caption: "The order of sources is the order in which that service listed them. It is not a search ranking or a recommendation rank.",
          },
        },
        {
          heading: "Step 5: Count shares, not positions",
          paragraphs: [
            "Use these three shares. Runs that returned an error are left out of the denominator. Branded questions are left out of the naming share.",
          ],
          table: {
            head: ["Figure", "Calculation", "What it shows"],
            rows: [
              ["Naming share", "Answers that name the business ÷ all answers", "How often it is put forward as an option"],
              ["Citation share of answers", "Answers that cite the business's site ÷ all answers", "How often the AI reads and uses its site"],
              ["Share of citations", "Citations of its domain ÷ (citations of the client's and chosen competitors' domains combined)", "How often it is chosen as a source among the businesses you compare"],
            ],
            caption: "One answer can cite several domains, so the share-of-citations denominator does not equal the number of answers. A domain cited more than once in the same answer counts once.",
          },
          after: [
            "Do not report an \"AI ranking\". As the study above shows, the order changes widely from run to run. Break the figures down by question type as well. A finding such as \"Dentist A dominates area questions, but the client's price page is cited for price questions\" is what sets the work priorities.",
            `The measurement method itself (runs, error margins, comparing month to month) is covered in [How to measure AI visibility](/guide/measure-ai-visibility).`,
          ],
        },
        {
          heading: "Step 6: Read the cited pages and list possible reasons",
          paragraphs: [
            "Once you know which questions cite competitors or directories, open those pages and compare them with the client's site. From the outside you cannot know why the AI chose a page. What you find here are possible reasons. What you can check is whether the client's site states the facts that answer the question.",
          ],
          table: {
            head: ["What to look at on the cited page", "What to check on the client's site", "Example work"],
            rows: [
              ["Is the answer written in text (prices, service area, hours, who it is for)?", "Are the same facts in body text, not in images or PDFs?", "Turn a price list image into a text table"],
              ["Does one page answer the question (price page, FAQ, comparison page)?", "Is there a page that answers it, and is it not mixed with other topics?", "Create separate price and FAQ pages"],
              ["Dates and sources (how recent, based on what)?", "Do prices and staffing show an update date? Is old information left up?", "Add update dates; remove expired offers"],
              ["Structured data (JSON-LD in the page source)", "Are trade, address, phone and hours also in structured data, and do they match the text?", "Add or fix LocalBusiness or Organization"],
              ["Information on directories and review sites", "Do the client's directory listings and Google Business Profile match the site?", "Fix mismatched hours or addresses"],
              ["Can AI crawlers read it?", "Does the client's /robots.txt block AI search crawlers?", "Remove unintended blocks (with the client's approval)"],
            ],
            caption: "Read competitors' pages to see which facts they state, not to copy how their text or tables are written.",
          },
          after: [
            `The [free AI readability check](/check) shows the state of structured data, llms.txt and AI crawler access for any public URL, so you can run it on the client's site and the competitors' sites and put the results side by side for the client. Technical differences alone do not necessarily explain differences in citations.`,
          ],
        },
        {
          heading: "For Google's AI, also check the client's Search Console",
          paragraphs: [
            `Google says that "from Google Search's perspective, optimizing for generative AI search is optimizing for the search experience, and thus still SEO", and that to be shown in generative AI features "a page must be indexed and eligible to be shown in Google Search with a snippet" ([Optimizing your website for generative AI features on Google Search](${SRC.googleGuide}), checked 9 December 2026). So analyse competitors in Google AI Overviews and AI Mode together with which of their pages rank in ordinary search.`,
            `The client's own figures are in Search Console. Sites shown in Google's AI features are counted in the Performance report under the "Web" search type ([Google: AI features and your website](${SRC.googleAi}), version updated 31 December 2025). Google announced generative AI performance reports in June 2026 ([Search Central blog](${SRC.googleBlog})), and the Search Console help points to that report for measuring performance in generative AI features ([help page](${SRC.gscControl}), checked 9 December 2026). Search Console only shows the client's own site, not competitors. Compare against competitors with the log from this guide.`,
          ],
        },
        {
          heading: "What not to do",
          list: [
            `Copy or reword competitors' text or tables. Besides copyright, Google's spam policies cover republishing content from other sites without adding original value (scraped content), and Google's documentation now states the policies apply to generative AI responses in Google Search ([spam policies](${SRC.spam}), [Search Engine Roundtable, 15 May 2026](${SRC.ser})).`,
            `Name competitors in comparisons that make the client look better. Comparative advertising is regulated in many countries. In Japan, for example, the Consumer Affairs Agency requires all three of: claims that are objectively substantiated, substantiated figures and facts quoted accurately and appropriately, and a fair method of comparison ([Consumer Affairs Agency: comparative advertising](${SRC.caaCompare}), in Japanese). Check the rules where your client operates, and see [Comparison pages for AI search](/guide/comparison-pages-ai-search).`,
            "Publish text shown only to AI, hidden text, or fake reviews and listicles about the client.",
            "Report that the client is \"losing to competitors\" or \"not in AI\" from one answer screen.",
            "Promise an \"AI ranking\" or \"appearing in AI within N months\".",
          ],
        },
        {
          heading: "A report outline for the client",
          paragraphs: [
            "Write the report so the client can see what was found, what will be done and what is not promised. These six parts fit in two to four pages.",
          ],
          list: [
            "Conditions: period, services (ChatGPT, Perplexity and so on), number of questions, runs per question, signed in or not. One sentence saying answers vary, so results show a pattern.",
            "Overall results: one table of naming share and citation share for the client and each competitor. No positions.",
            "Results by question type: where the client is not named or not cited.",
            "Cited sites: competitors' own sites, directories, review sites, articles. Separate what the client can fix (its own site and directory listings) from what it cannot (other people's articles).",
            "Errors in AI descriptions: for any wrong or outdated statement about the client, the screen next to the correct fact.",
            "Work plan: facts and pages to add to the client's site and settings to fix, in priority order, plus when you will measure again under the same conditions.",
          ],
          after: [
            `To turn this into an estimate or a monthly service, see [How to estimate AI search work](/guide/agency-aeo-estimate-work-hours) and [How agencies can offer AI search optimization monthly](/guide/agency-aeo-monthly-service). For running the first proposal, see [First AEO audit and proposal](/guide/agency-aeo-first-audit-proposal).`,
          ],
        },
        {
          heading: "If the client's site runs on WordPress",
          paragraphs: [
            "Adding facts to body text is the same on any platform. On WordPress, structured data, llms.txt and AI crawler access can be handled together with a plugin.",
          ],
          list: [
            `Install [Nurevo AEO (free on WordPress.org)](${WP_ORG}) and, in Settings, check the business type and the business details it read automatically (address, phone, opening hours and so on).`,
            "On the AEO screen, read what the diagnosis sends, agree and run it. Missing items (structured data, llms.txt, AI crawler access) can be fixed from the screen for free.",
            "With Yoast SEO, Rank Math, All in One SEO or Slim SEO, only the facts missing from their structured data are added. Since 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.",
            "Create the answer pages found in step 6 (prices, FAQ and so on). Enter FAQ questions in Settings and place the Nurevo FAQ block on the page to publish them as structured data there.",
            "Once the site is connected, even on the Free and Standard plans, three questions built from the business type and area (never the business name) are put to Perplexity once a month, showing whether the business was named, whether the site was cited and who appeared instead.",
            "Ongoing measurement of a fixed question set under the same conditions, with competitor comparison and history, is Pro (from USD 99/month, beta) and currently runs on Perplexity. Both look at samples of answers, not every answer.",
          ],
          after: [
            `Agencies working on several client sites can join the [partner programme](${PARTNER}).`,
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Asked the client for three to five competitors.",
            "Wrote 15-20 questions by type and separated the branded ones.",
            "Agreed and logged the services, runs per question, sign-in state and other conditions.",
            "Started a new conversation for each run and saved the answer screens.",
            "Logged named businesses and source URLs in separate columns.",
            "Left error runs out of the denominator and counted shares, not positions.",
            "Read the cited pages and listed the facts missing from the client's site.",
            "Made sure the plan contains no copying of competitors' text or tables.",
            "Logged any errors in AI descriptions of the client, with the screen and the correct fact.",
            "Stated in the report that answers vary and that appearing in AI cannot be promised.",
          ],
        },
      ],
      faqs: [
        { q: "Can I run a competitor analysis without a tool?", a: "Yes. Fifteen to twenty questions, three runs each on one service, logged in a spreadsheet, is enough for a pre-proposal analysis. When you start repeating it monthly or adding services, compare the manual workload with the cost of a tool." },
        { q: "How many times should I ask each question?", a: "There is no single right number. The top articles range from 2-3 runs to 7 or more. This guide suggests three runs in separate conversations before a proposal and the same number every month afterwards. What matters is fixing the number and stating it in the report." },
        { q: "Can I find out why the AI chooses a competitor?", a: "Not from the outside. What you can see is what the cited pages say and what is missing from the client's site. In the report, present them as possible reasons and facts to add, not as the reason." },
        { q: "Directories and review sites are cited instead of the client. What can we do?", a: "First check that the client's directory listings and Google Business Profile match the website, and fix any differences. Then check whether the client's site has a page that answers the question, and create one if not. Articles on other people's sites are outside the client's control." },
        { q: "Can we publish a comparison page that names competitors?", a: "You can, but comparative advertising rules apply in many countries. In Japan, claims must be objectively substantiated, quoted accurately and compared fairly. Stating who each option suits, based on facts, is safer than stressing competitors' weaknesses. Check individual claims with a professional." },
        { q: "Can I see competitors' figures in Search Console?", a: "No. Search Console only shows the client's own site. Look at Google AI features through the client's Web figures and the generative AI performance report, and compare with competitors using the log from this guide." },
        { q: "How often should we repeat the analysis?", a: "Measure again under the same conditions after changing the site. For a monthly service, every month; otherwise before the work and one to two months after, reporting the change. AI answers also change for reasons unrelated to your work, so do not present a change as proof of results." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Put the client's site and competitors' sites side by side",
        body: "The free AI readability check needs no sign-up. Enter any public URL to see the state of structured data, llms.txt and AI crawler access. Use it as the first step in comparing the client's site with competitors on the same items.",
        label: "Run the free AI check",
        href: "/check",
        secondary: { label: "Partner programme for agencies", href: PARTNER },
      },
      footnote: "ChatGPT, Perplexity, Google, Gemini, Claude, Search Console, WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, HubSpot, Ahrefs, Meltwater, Similarweb, Siteimprove and Frase are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
