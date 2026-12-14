// Content page: what AEO (answer engine optimization) is — a direct
// definition, which AI answer features it covers and through which crawler a
// site gets into each, the four stages from question to cited source (and
// where a site drops out at each), what official documentation says and does
// not say, how strong the evidence is behind claims common in top articles,
// seven things to do in order (with WordPress steps), facts to write by
// business type, how to measure without a paid tool, what not to do, a
// checklist and FAQ.
//
// Rewritten 2026-12-14 (JST, Monday skyscraper rewrite of the short 2026-10
// page). Kept separate from aeo-vs-seo-vs-geo (the terminology and the SEO
// comparison, which this page only summarises in one section), appear-in-
// chatgpt / perplexity-citations / google-ai-overviews-citations /
// gemini-claude-citations (one engine each), measure-ai-visibility (the
// measuring method in depth), llms-txt and aeo-wordpress.
//
// Top articles read 2026-12-14 (summaries by a reading agent):
// JA: Ahrefs JA "回答エンジン最適化（AEO）とは？" (2025-08-28, mod. 2026-09-17;
// figures such as "88% of ChatGPT cited URLs from its search index", "44.2%
// from the first 30% of a page", "97% of llms.txt files got no requests" are
// given without a linked source), Ahrefs JA AEO/SEO/GEO/LLMO (2026-07-17,
// mod. 08-20; no figures), Semrush JA AEO vs SEO (2025-05-13), AIOSEO JA
// (upd. 2026-05-05; plugin-centred), Fyve AIO対策 (2026-11-23; own data:
// 3-7 in 10 cited sources changed when the same question was asked two days
// later). Jinrai and Stellagent could not be read (robots / redirect).
// EN: Ahrefs "What is AEO" (same page as JA), Salesforce (2026-11-05),
// Similarweb (2026-03-16, mod. 10-04), AirOps (mod. 2026-11-27), SE Ranking
// Visible (2026-09-07, mod. 11-12; own data: pages with FAQ schema averaged
// 3.6 ChatGPT citations vs 4.2 without; 10.13% of domains use llms.txt with no
// correlation to citations), IONOS Digital Guide (2026-10-28). HubSpot could
// not be read.
//
// Outside facts reused from pages already on this site, because the official
// pages could not be re-fetched on 2026-12-14 (permission prompts timed out):
// - Google "AI features and your website" (last updated 2025-12-10, read
//   2026-11-18): no additional requirements or special optimizations; page
//   must be indexed and eligible to be shown with a snippet; query fan-out;
//   structured data must match visible text; nosnippet etc. limit display.
// - Google "Optimizing your website for generative AI features" (read
//   2026-11-18): Google Search ignores LLMS.txt, neither harms nor helps.
// - Search Console generative AI performance report: all sites from
//   2026-08-31, impressions (read 2026-11-10).
// - OpenAI crawlers (read 2026-12-04): OAI-SearchBot opt-out -> not shown in
//   ChatGPT search answers, ~24 h; GPTBot independent. OpenAI help 9237897:
//   searches automatically when useful; sources. Publishers FAQ:
//   utm_source=chatgpt.com.
// - Perplexity crawlers (read 2026-11-18): PerplexityBot surfaces and links
//   sites in Perplexity search results; Perplexity-User for user requests.
// - Bing Webmaster AI Performance (2026-02-10 blog): citations in Microsoft
//   Copilot and Bing AI summaries.
// - Aggarwal et al. arXiv 2311.09735 (KDD '24): "up to 40%" visibility on
//   GEO-bench, an experimental benchmark.
// - Pew Research Center 2025-07-22: 8% vs 15% link clicks with / without an
//   AI summary; 1% on links inside the summary (900 US adults, March 2025).
// Product facts: readme.txt 0.9.2 (AEO score 0-100, server-rendered JSON-LD,
// llms.txt, AI search crawlers allowed, training crawlers left to the owner,
// coexistence with Yoast SEO / Rank Math / AIOSEO / Slim SEO, SEO SIMPLE PACK
// and VK All in One Expansion Unit from 0.9.1, free monthly AI check: three
// questions to Perplexity; Pro from 14,800 JPY / USD 99, Perplexity now,
// ChatGPT once configured). Nurevo study: 62 local businesses, rho = 0.03.
// Not stated on purpose: market sizes, user counts, "weeks to months"
// timelines, word counts for answer blocks, any ranking weights.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  optGuide: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  scReportJa: "https://support.google.com/webmasters/answer/16984139?hl=ja",
  scReportEn: "https://support.google.com/webmasters/answer/16984139?hl=en",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  openaiSearch: "https://help.openai.com/en/articles/9237897-chatgpt-search",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  pplx: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
  bingAiPerf: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview",
  geoPaper: "https://arxiv.org/abs/2311.09735",
  pew: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
  ahrefsJa: "https://ahrefs.com/ja/blog/answer-engine-optimization/",
  ahrefsEn: "https://ahrefs.com/aeo/what-is-aeo",
  seranking: "https://visible.seranking.com/blog/answer-engine-optimization/",
  fyve: "https://fyve.co.jp/web/blog/aio-optimization-guide",
};

const FOOT_JA = "ChatGPTはOpenAIの商標です。Google・GeminiはGoogle LLC、Bing・CopilotはMicrosoft Corporation、PerplexityはPerplexity AI、ClaudeはAnthropic、AhrefsはAhrefs Pte. Ltd.、SemrushはSemrush Inc.、SE RankingはSE Ranking、SimilarwebはSimilarweb Ltd.の商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressはそれぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI. Google and Gemini are trademarks of Google LLC, Bing and Copilot of Microsoft Corporation, Perplexity of Perplexity AI, Claude of Anthropic, Ahrefs of Ahrefs Pte. Ltd., Semrush of Semrush Inc., SE Ranking of SE Ranking and Similarweb of Similarweb Ltd. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and WordPress are trademarks or registered trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.";

export default {
  slug: "what-is-aeo",
  targetQueries: [
    "AEOとは",
    "AEO対策 やり方",
    "アンサーエンジン最適化",
    "what is AEO",
    "answer engine optimization",
    "how to do AEO",
  ],
  related: ["aeo-vs-seo-vs-geo", "measure-ai-visibility", "aeo-wordpress", "appear-in-chatgpt", "google-ai-overviews-citations", "llms-txt"],
  locales: {
    ja: {
      title: "AEO（アンサーエンジン最適化）とは？仕組み・やること7つ・測り方 | Nurevo",
      description: "AEOとは、ChatGPT・Perplexity・GoogleのAIによる概要などが答えを作るときに、自社のページが読まれ、出典に選ばれる状態にすること。仕組み、公式に分かっていること、やること7つ、測り方。",
      h1: "AEO（アンサーエンジン最適化）とは？仕組み、やること7つ、測り方",
      lead: "AEO（Answer Engine Optimization、アンサーエンジン最適化）とは、ChatGPT・Perplexity・GoogleのAIによる概要のように質問に直接答えるAIに、自社のページを読ませ、答えの出典や名前として選ばれやすくする取り組みです。中心になるのは、AI検索のクローラーを止めないこと、答えになる事実（料金・地域・時間・条件）を本文に書くこと、その事実を構造化データやサイト外の情報とそろえること、そして同じ質問で定期的に確かめることの4つです。特別な裏技はなく、AIに出ることを保証する方法もありません。",
      intro: [
        "作成日：2026年12月14日（JST）。2026年10月に公開した短い版を、日本語と英語の上位の記事11本と、Google・OpenAI・Perplexity・Microsoftの資料を読み直して全面的に書き直しました。AEO・GEO・LLMO・AIOといった言葉の違いは[AEO・GEO・SEOの違い](/guide/aeo-vs-seo-vs-geo)で詳しく扱い、この記事では「AEOとは何で、何をするのか」に絞ります。",
        "AIの回答は、日・聞き方・ログインの有無・地域によって変わります。この記事の手順は、AIが自社の事実を読めて、正しく答えられる状態にするためのもので、回答に出ることや順番を保証するものではありません。",
      ],
      sections: [
        {
          heading: "AEOとは：ひとことで言うと",
          paragraphs: [
            "SEOが「検索結果のリンクの一覧で上に出ること」を目指すのに対して、AEOは「AIが書いた答えの中で、自社の名前やページが使われること」を目指します。答えの中に出るものは2種類あります。答えの文章に社名や店名が出る「言及」と、答えの根拠として自社のページへのリンクが付く「出典（引用）」です。AEOでは、この2つを分けて考え、分けて測ります。",
            "AEOは新しい技術というより、AIがページを探して読む流れに合わせて、サイトの「読める・分かる・確かめられる」を整える作業です。そのため、土台はSEOと重なります。Googleも、AIによる概要やAIモードに出るための追加の条件や特別な最適化はなく、検索に出るための基本がそのまま当てはまると説明しています（[Google：AI機能とウェブサイト](" + SRC.googleAiJa + ")、2026年11月18日に確認）。",
          ],
        },
        {
          heading: "AEOの対象になるAIと、サイトへの入口",
          paragraphs: [
            "「AIに出る」といっても、AIごとにページを読む仕組みが違います。サイトの持ち主が関われるのは、主に各社の検索用のクローラーと、検索の索引です。",
          ],
          table: {
            head: ["AIの機能", "答えの作り方", "サイトへの入口（読むもの）", "持ち主が確かめられる場所"],
            rows: [
              ["GoogleのAIによる概要・AIモード", "Googleの検索の索引から、関連する複数の検索（クエリ ファンアウト）でページを集めて答える", "Googlebot。インデックスされ、スニペット付きで表示できるページが対象", `Search Console の生成AIのパフォーマンス レポート（表示回数。[ヘルプ](${SRC.scReportJa})）`],
              ["ChatGPT（検索）", "必要なときにウェブを検索し、読んだページを出典として示す", `OAI-SearchBot。拒否したサイトは ChatGPT の検索の回答に出ない（[OpenAI](${SRC.openaiBots})）`, "アクセス解析の utm_source=chatgpt.com"],
              ["Perplexity", "質問ごとに検索し、出典の一覧を付けて答える", `PerplexityBot（検索結果に出すため）と Perplexity-User（[Perplexity](${SRC.pplx})）`, "サーバーのログ、手で聞いた記録"],
              ["Microsoft Copilot・BingのAIの要約", "Bingの索引をもとに答える", "Bingbot", `Bing Webmaster Tools の AI Performance（引用の数。[Bing](${SRC.bingAiPerf})）`],
              ["Gemini・Claude など", "アプリによって検索の使い方が違う", "各社のクローラー（[GeminiとClaudeのガイド](/guide/gemini-claude-citations)）", "手で聞いた記録"],
            ],
          },
          after: [
            "どのAIでも、学習した知識だけで答える場合と、その場で検索して答える場合があります。地域の店や中小の会社は、学習した知識に十分に入っていないことが多いので、AEOで手を入れられるのは主に「その場で検索して答える」経路です。",
          ],
        },
        {
          heading: "AIが答えを作り、出典を選ぶまでの4つの段階",
          paragraphs: [
            "検索して答えるAIの流れは、おおまかに次の4段階に分けられます。各社は出典の選び方の細かい基準を公開していませんが、どの段階で落ちているかを考えると、やることが決まります。",
          ],
          table: {
            head: ["段階", "AIがしていること", "ここで落ちる主な原因", "サイト側でやること"],
            rows: [
              ["1. 質問を分ける", "「土曜に開いている小児歯科」を、地域・曜日・診療内容などの検索に分ける", "答えに必要な条件（曜日・地域・対象）がサイトのどこにもない", "お客様が条件つきで聞く質問を書き出し、その条件の事実をページに書く"],
              ["2. 候補のページを集める", "検索の索引から候補を取る", "クローラーを止めている、インデックスされていない、WAFやCookieの画面でクローラーが本文を読めない", "AI検索のクローラーを許可し、索引に入っているか確かめる"],
              ["3. ページを読む", "本文から答えに使える部分を取り出す", "大事な事実が画像やPDFの中だけにある、JavaScriptを動かさないと出ない、ページによって書いてあることが違う", "事実をHTMLの文字で書き、数字に時点を付け、構造化データを本文と一致させる"],
              ["4. 答えに載せる", "取り出した事実で文章を作り、名前や出典を付ける", "ほかのサイトの方が条件に合う、サイト外の情報と食い違っていて信頼しにくい", "サイト外の掲載先（地図・業界サイト）の情報をそろえ、比べられる事実（料金の総額・対応しないこと）も書く"],
            ],
          },
          after: [
            "1と4の段階は、各社の仕組みの外からは見えません。手を入れられるのは、2と3の「読めるか」と、ページに答えになる事実があるかどうかです。",
          ],
        },
        {
          heading: "公式の資料で分かっていること・分かっていないこと",
          paragraphs: [
            "上位の記事には「AIはこういうページを選ぶ」という断定がよく出てきますが、各社が公開している情報は限られています。この記事では、各社の資料で確かめられることだけを事実として扱います。",
          ],
          table: {
            head: ["項目", "資料にあるか", "内容"],
            rows: [
              ["GoogleのAI機能に出る条件", "ある", `インデックスされ、スニペット付きで表示できること。追加の条件や特別な最適化はない（[Google](${SRC.googleAiJa})）`],
              ["AI用のファイルやマークアップ", "ある（Google）", `Google 検索は llms.txt を使わず、置いても良くも悪くもならない（[Google：生成AI機能のための最適化](${SRC.optGuide})）。AI用の特別な schema.org も要らない`],
              ["構造化データと本文の関係", "ある（Google）", "構造化データは、ページに見えている文章と一致させる"],
              ["ChatGPTの検索に出るためのクローラー", "ある", `OAI-SearchBot を拒否すると ChatGPT の検索の回答に出ない。学習用の GPTBot とは別に設定できる（[OpenAI](${SRC.openaiBots})）`],
              ["Perplexityの検索のクローラー", "ある", `PerplexityBot は検索結果にサイトを出してリンクするためのもの（[Perplexity](${SRC.pplx})）`],
              ["AIからの訪問の見分け方", "一部ある", `ChatGPT はリンクに utm_source=chatgpt.com を付ける（[OpenAI](${SRC.openaiFaq})）。Google のAI機能からのクリックは、Search Console では通常の「ウェブ」に含まれる`],
              ["出典を選ぶ基準・件数・順番", "ない", "どの社も公開していない"],
              ["ChatGPT・Perplexityが llms.txt や構造化データを使うか", "見つからず", "使うという公式の説明は見つからなかった"],
            ],
          },
        },
        {
          heading: "上位の記事でよく見る主張と、根拠の強さ",
          paragraphs: [
            "AEOの記事には多くの数字が出てきます。数字そのものが間違いとは限りませんが、出典・調べ方・何と何の相関かを確かめてから使ってください。",
          ],
          table: {
            head: ["よく見る主張", "根拠", "この記事での扱い"],
            rows: [
              ["「ChatGPTが引用するURLの88%は検索の索引から」「引用の44%はページの冒頭30%から」", `[Ahrefs](${SRC.ahrefsJa})の記事に数字があるが、元の調査へのリンクがない`, "使わない。冒頭に答えを書くのは、読む人にとっても良いので勧める"],
              ["「工夫で生成AIでの見え方が最大40%上がる」", `[GEOの論文](${SRC.geoPaper})（KDD '24）。研究用のテスト環境での結果`, "実在の店や会社のサイトで同じ効果が出るとは書かない"],
              ["「FAQの構造化データで引用が増える」", `[SE Ranking](${SRC.seranking})の自社データでは、FAQPage がある方の ChatGPT の引用の平均が少なかった（3.6回と4.2回）。どちらも相関`, "構造化データは引用のためではなく、本文の事実を正しく伝えるために入れる"],
              ["「llms.txt を置くとAIに出やすい」", `Googleは使わないと明記。SE Ranking のデータでは llms.txt の有無と引用に相関なし`, "Google以外のAIへの要約として置くのは自由。効果は未確認と書く"],
              ["「AIの答えは毎回変わる」", `[Fyve](${SRC.fyve})の自社調査では、同じ質問を2日後に聞くと出典の3〜7割が入れ替わった（1サイトの記録）`, "1回聞いた結果で判断しない。複数回の割合で見る"],
              ["「サイトを整えればAIに出る」", "Nurevoが地域の店や会社62件を調べた結果、サイトの点数とPerplexityでの登場には、ほぼ相関がなかった（順位相関 0.03）", "整備は「読める・正しく答えられる」ための前提で、出ることの保証ではないと書く"],
            ],
          },
          after: [
            "Nurevoの調査の方法と限界は[サイトの点数とAIの回答の調査](/guide/aeo-signals-ai-answers-study)にまとめています。",
          ],
        },
        {
          heading: "AEOでやること7つ（小さな事業者向けの順番）",
          paragraphs: [
            "費用をかける前に、次の順番で進めると、どこで止まっているかが分かりやすくなります。1〜4は無料ででき、どのAIにも共通します。",
          ],
          table: {
            head: ["順番", "やること", "理由", "確かめ方"],
            rows: [
              ["1", "お客様がAIに聞きそうな質問を10個書き出す（社名を入れない質問。例：「◯◯市 小児歯科 土曜」）", "答える質問が決まらないと、ページに何を書くかも、何を測るかも決まらない", "質問ごとに、答えになるページのURLを書き出せるか"],
              ["2", "AI検索のクローラーを止めていないか確かめる", "止めていると、その会社の検索の答えには出られない", `robots.txt に OAI-SearchBot・PerplexityBot・Bingbot・Googlebot を拒否する行がないか。WAFでも止めていないか（[robots.txtのガイド](/guide/robots-txt-ai-crawlers)）`],
              ["3", "答えになる事実を本文の文字で書く（料金の総額、対応地域、営業時間、資格、対応しないこと）", "AIは本文から事実を取り出す。画像やPDFの中だけの事実は読まれにくい", "ページの文字を選択してコピーできるか。数字に「2026年12月時点」などの時点があるか"],
              ["4", "構造化データを本文と一致させる（住所・電話・営業時間・サービス）", "本文とずれた構造化データは使われにくく、Googleも一致を求めている", "リッチリザルトテストやスキーマの検証ツールで、エラーと値のずれがないか"],
              ["5", "サイト外の情報をそろえる（Googleビジネスプロフィール、Bing Places、業界のポータル）", "AIはサイト外の情報も読む。食い違いがあると、古い方が答えに出ることがある", `社名・住所・電話・営業時間が全部の掲載先で同じか（[掲載情報の直し方](/guide/fix-business-listings-ai-search)）`],
              ["6", "llms.txt でサイトの要点と主なページを示す（任意）", "Google 検索は使わない。ほかのAIが読むかどうかは公表されていない", `/llms.txt が開けて、中のURLが実在するか（[llms.txtのガイド](/guide/llms-txt)）`],
              ["7", "毎月、同じ質問・同じ条件でAIに聞いて記録する", "答えは変わるので、1回では判断できない", "名前が出たか・出典に自社のURLがあったか・代わりに出た会社を、別々の列に記録"],
            ],
          },
        },
        {
          heading: "業種別：AEOで本文に書いておく事実",
          paragraphs: [
            "AIに聞かれる質問は、業種ごとに条件が決まっています。条件に答える事実がページにないと、ほかの店や会社の情報で答えが作られます。",
          ],
          table: {
            head: ["業種", "よく聞かれる条件", "本文に書く事実"],
            rows: [
              ["歯科・医院", "土曜・夜間、小児、予約の要否、費用", "診療時間（曜日別）、対応する診療、予約の方法、自費の料金の目安と時点（[歯科のガイド](/guide/dental-clinic-ai-search)）"],
              ["美容室・サロン", "メニューの料金、駐車場、予約", "メニューごとの料金（税込み・時点）、所要時間、予約の方法、アクセス"],
              ["飲食店", "個室、子ども連れ、予約、定休日", "席の種類と数、定休日と臨時休業の案内、予約の方法、アレルギーの対応の範囲"],
              ["士業の事務所", "相談の料金、対応分野、地域", "初回相談の料金と時間、扱う分野と扱わない分野、対応地域、資格と登録番号"],
              ["ネットショップ・BtoB", "価格、送料、返品、導入事例、他社との違い", "価格と送料の条件、返品の条件、仕様、料金表、事例の数字と時点"],
            ],
          },
        },
        {
          heading: "WordPressでの手順",
          paragraphs: [
            "WordPressのサイトなら、テーマやSEOプラグインを替えずに、次の順でAEOの土台を整えられます。",
          ],
          list: [
            `[Nurevo AEO（無料）](${WP_ORG})を入れ、サイトの種類（店舗・ネットショップ・BtoB/SaaS）を選ぶ。管理画面の AEO スコア（0〜100）と、直す項目の一覧が出ます。`,
            "AIクローラーの設定で、AI検索のクローラー（OAI-SearchBot・ChatGPT-User・PerplexityBot・Perplexity-User・Claude-SearchBot・Claude-User）を許可する。学習用のクローラー（GPTBot・ClaudeBot・Google-Extended など）は、初期設定ではサイトの robots.txt のままで、許可するか止めるかは別に選べます。止めても AI検索や AEO スコアには影響しません。",
            "事業の情報（住所・電話・営業時間・サービス）を入れる。Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っていれば、そのプラグインの構造化データに足りない事実だけを足し、二重には出しません。SEO SIMPLE PACK と VK All in One Expansion Unit とは 0.9.1 から併用でき、構造化データは重複しません。",
            "同じ事実を、固定ページの本文にも書く。構造化データは本文と一致させる必要があるためです。よくある質問は Nurevo の FAQ ブロックを置いたページにだけ FAQPage として出ます（[FAQページのガイド](/guide/faq-page-ai-search)）。",
            "llms.txt を出す（/llms.txt に、WordPressの内容から作られます）。",
            "無料チェックとAIチェックで確かめる。サイトを接続すると、月に1回、事業の種類と地域から作った3つの質問を Perplexity に聞き、名前が出たか・サイトが出典になったか・代わりに誰が出たかを表示します。",
          ],
          after: [
            "テーマごとの注意（SWELL・Lightning など）は[WordPressのAEO](/guide/aeo-wordpress)にまとめています。",
          ],
        },
        {
          heading: "AEOの成果の測り方：有料のツールがなくてもできること",
          paragraphs: [
            "AEOの成果は、検索の順位のように1つの数字では出ません。見る場所を分けて記録します。",
          ],
          table: {
            head: ["見るもの", "場所", "分かること・分からないこと"],
            rows: [
              ["GoogleのAI機能での表示", `Search Console の生成AIのパフォーマンス レポート（2026年8月31日から全サイト。[ヘルプ](${SRC.scReportJa})）`, "表示回数は分かる。クリックはこのレポートには出ない"],
              ["CopilotとBingのAIの要約での引用", `Bing Webmaster Tools の AI Performance（[Bing](${SRC.bingAiPerf})）`, "引用の数と、引用されたページが分かる"],
              ["ChatGPTからの訪問", "GA4 などで utm_source=chatgpt.com の訪問を見る", "訪問と着地ページは分かる。表示されただけの回数は分からない"],
              ["名前と出典が出たか", "社名なしの質問を決め、日付・AI・ログインの有無・結果を表に記録する", "AIごとの傾向が分かる。答えは変わるので、1つの質問を複数回聞いて割合で見る"],
              ["AIが事実を間違えていないか", "社名を入れた質問（「◯◯歯科の土曜の診療時間は？」）", `誤りの発見に使う。見つけたら、サイトとサイト外の掲載先の古い情報を直す`],
            ],
          },
          after: [
            `Pewの調査では、Googleの検索でAIの要約が出たとき、ふつうのリンクが押されたのは8%で、要約が出ないとき（15%）より少なく、要約の中のリンクが押されたのは1%でした（[Pew Research Center](${SRC.pew})、2025年3月の米国の利用者900人）。クリックだけで測ると、AIの答えに出ていることを見落とすので、表示や言及も別に記録します。詳しい測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。`,
            "Nurevo の Pro（月14,800円〜、ベータ）は、決めた質問を繰り返し聞いて、登場率・競合との比較・推移を表示します。いまの計測先は Perplexity で、ChatGPT は設定され次第です。",
          ],
        },
        {
          heading: "AEOでやってはいけないこと",
          list: [
            "「必ずAIに出る」「順位を保証する」という約束を信じる、または自分のお客様にする。出典の選び方は公開されておらず、答えは変わります（[依頼先の選び方](/guide/choose-ai-search-optimization-provider)）。",
            "本文にない事実を構造化データだけに書く、または見えない文字で質問の言葉を詰め込む。",
            "地名や業種だけを替えた、中身の同じページを大量に作る。",
            "自作の口コミや、根拠のない「No.1」を載せる。",
            "AI用だと言われたファイルや別のページだけを作り、本文を直さない。",
          ],
        },
        {
          heading: "AEOのチェックリスト",
          list: [
            "社名を入れない質問を10個書き出し、それぞれに答えるページがある",
            "robots.txt と WAF で、AI検索のクローラーと検索エンジンのクローラーを止めていない",
            "料金・地域・時間・条件・対応しないことが、本文の文字で書かれている",
            "数字や料金に時点がある",
            "構造化データの住所・電話・営業時間が本文と一致し、エラーがない",
            "サイト外の掲載先の情報がサイトと同じ",
            "llms.txt を置く場合、中のURLが実在する",
            "Search Console と Bing Webmaster Tools を登録している",
            "毎月、同じ質問・同じ条件でAIに聞き、名前と出典を分けて記録している",
          ],
        },
      ],
      faqs: [
        { q: "AEOとSEOは別々にやる必要がありますか？", a: "土台は同じです。クロールされ、インデックスされ、本文に答えがあることは、どちらにも必要です。AEOで足すのは、条件つきの質問に答える事実を書くこと、サイト外の情報をそろえること、AIの答えでの名前と出典を測ることです。言葉の違いは[AEO・GEO・SEOの違い](/guide/aeo-vs-seo-vs-geo)をご覧ください。" },
        { q: "AEOとGEO・LLMOは何が違いますか？", a: "どれも「AIの答えに選ばれること」を目指す言葉で、使う人や会社によって呼び方が違います。中身の作業はほぼ同じです。" },
        { q: "AEOの効果はどれくらいで出ますか？", a: "決まった期間はありません。クローラーの設定のように反映の目安が公表されているもの（OpenAI は OAI-SearchBot の設定の反映に約24時間）もありますが、答えに出るかどうかと、その時期は各社の仕組みしだいです。毎月の記録で変化を見てください。" },
        { q: "小さな店や事務所にもAEOは必要ですか？", a: "お客様がAIに「近くの◯◯」「◯◯できるところ」と聞くなら、関係があります。費用をかける前に、無料でできる4つ（質問の書き出し、クローラーの確認、本文の事実、構造化データの一致）から始められます。" },
        { q: "構造化データを入れればAIに出ますか？", a: "出るとは限りません。構造化データは、本文の事実を機械に正しく伝えるためのもので、出典に選ばれる条件として公表されているものではありません。本文と一致させることが前提です。" },
        { q: "AEOのツールは必要ですか？", a: "始めるだけなら要りません。Search Console、Bing Webmaster Tools、アクセス解析、手で聞いた記録で基本は分かります。質問の数や回数が増えて手で記録しきれなくなったら、ツールを検討してください（[AEOツールの比較](/guide/aeo-tools-comparison)）。" },
        { q: "AIが自社の情報を間違えて答えたら、どうしますか？", a: "まず、サイトとサイト外の掲載先で、古い情報や食い違いがないかを探して直します。AIの答えを直接書き換える方法はありません。ポータルや比較サイトの直し方は[掲載情報の直し方](/guide/fix-business-listings-ai-search)にあります。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "自分のサイトがAIに読めるかを確かめる",
        body: "無料チェックは登録不要です。URLを入れると、AIクローラーの許可、構造化データ、llms.txt の状態が分かります。WordPressなら無料のプラグインで、AI検索のクローラーの許可と事業の事実の構造化データをまとめて整えられます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "What Is AEO? How It Works, 7 Steps and How to Measure | Nurevo",
      description: "AEO means making your pages readable and citable when ChatGPT, Perplexity or Google AI Overviews answer questions: how it works, what is documented, 7 steps, measuring.",
      h1: "What Is AEO (Answer Engine Optimization)? How It Works, 7 Steps and How to Measure",
      lead: "AEO (answer engine optimization) is the work of making your pages readable to AI tools that answer questions directly, such as ChatGPT, Perplexity and Google's AI Overviews, so that your business is more likely to be named or cited as a source in their answers. The core is four things: don't block the crawlers AI search uses, write the facts that answer questions (prices, area, hours, conditions) in your page text, keep those facts consistent with your structured data and your listings elsewhere, and check regularly with the same questions. There is no trick, and no method guarantees that an AI will mention you.",
      intro: [
        "Written 14 December 2026 (JST). This is a full rewrite of the short page published in October 2026, after re-reading eleven top-ranking Japanese and English articles and the documentation from Google, OpenAI, Perplexity and Microsoft. The differences between AEO, GEO, LLMO and AIO are covered in [AEO vs GEO vs SEO](/guide/aeo-vs-seo-vs-geo); this page sticks to what AEO is and what you actually do.",
        "AI answers change by day, wording, login state and location. The steps here make sure AI can read your facts and answer correctly; they do not guarantee that you appear, or in what position.",
      ],
      sections: [
        {
          heading: "What is AEO, in one paragraph",
          paragraphs: [
            "SEO aims to rank in a list of links. AEO aims to have your business name or your page used inside the answer an AI writes. Two different things can appear in that answer: a mention, where your name is in the answer text, and a citation, where a link to your page is given as a source. AEO treats them separately and measures them separately.",
            "AEO is less a new technology than tidying your site for the way AI finds and reads pages: can it read them, understand them, and check them. That is why the foundation overlaps with SEO. Google says there are no additional requirements or special optimizations for appearing in AI Overviews or AI Mode, and that the usual search fundamentals apply ([Google: AI features and your website](" + SRC.googleAi + "), checked 18 November 2026).",
          ],
        },
        {
          heading: "Which AI tools AEO covers, and how a site gets in",
          paragraphs: [
            "\"Appearing in AI\" works differently for each tool. What a site owner can influence is mainly each company's search crawler and search index.",
          ],
          table: {
            head: ["AI feature", "How it answers", "Way in (what reads your site)", "Where the owner can check"],
            rows: [
              ["Google AI Overviews and AI Mode", "Gathers pages from Google's search index, using several related searches (query fan-out)", "Googlebot. Pages must be indexed and eligible to show with a snippet", `Search Console's generative AI performance report (impressions; [help](${SRC.scReportEn}))`],
              ["ChatGPT (search)", "Searches the web when useful and shows the pages it read as sources", `OAI-SearchBot. Sites that block it are not shown in ChatGPT search answers ([OpenAI](${SRC.openaiBots}))`, "utm_source=chatgpt.com in your analytics"],
              ["Perplexity", "Searches for each question and answers with a list of sources", `PerplexityBot (to surface sites in search results) and Perplexity-User ([Perplexity](${SRC.pplx}))`, "Server logs, your own manual log"],
              ["Microsoft Copilot and Bing AI summaries", "Answers from Bing's index", "Bingbot", `AI Performance in Bing Webmaster Tools (citation counts; [Bing](${SRC.bingAiPerf}))`],
              ["Gemini, Claude and others", "Each app uses search differently", "Each company's crawlers ([Gemini and Claude guide](/guide/gemini-claude-citations))", "Your own manual log"],
            ],
          },
          after: [
            "Every one of these can answer from what the model learned in training or from a live search. Local businesses and small companies are often thin in training data, so the route AEO can actually work on is mainly the live-search one.",
          ],
        },
        {
          heading: "Four stages from question to cited source",
          paragraphs: [
            "An AI that searches before answering goes roughly through four stages. No company publishes its detailed selection criteria, but asking at which stage you drop out tells you what to fix.",
          ],
          table: {
            head: ["Stage", "What the AI does", "Main reasons a site drops out", "What to do on your site"],
            rows: [
              ["1. Break up the question", "Splits \"pediatric dentist open Saturday\" into searches for area, day and service", "The conditions in the question (day, area, who it's for) appear nowhere on your site", "List the conditional questions customers ask and write those facts on your pages"],
              ["2. Collect candidate pages", "Pulls candidates from a search index", "Crawler blocked, page not indexed, WAF or cookie wall stops the crawler from reading the text", "Allow AI search crawlers and check you are indexed"],
              ["3. Read the pages", "Extracts the parts that answer the question", "Key facts only in images or PDFs, only rendered by JavaScript, or different on different pages", "Put facts in HTML text, date your numbers, match structured data to the text"],
              ["4. Put them in the answer", "Writes the answer from extracted facts and adds names or sources", "Another site fits the conditions better; your listings elsewhere disagree with your site", "Align your listings (maps, directories) and write comparable facts too (total price, what you don't do)"],
            ],
          },
          after: [
            "Stages 1 and 4 are invisible from outside. What you can work on is stages 2 and 3 — whether your pages can be read — and whether the facts that answer the question are there at all.",
          ],
        },
        {
          heading: "What official documentation says, and what it doesn't",
          paragraphs: [
            "Top articles often state flatly that \"AI picks pages like this\", but what the companies publish is limited. This page treats as fact only what their own documentation confirms.",
          ],
          table: {
            head: ["Topic", "Documented?", "What it says"],
            rows: [
              ["Conditions for Google AI features", "Yes", `Indexed and eligible to show with a snippet. No additional requirements or special optimizations ([Google](${SRC.googleAi}))`],
              ["AI-specific files or markup", "Yes (Google)", `Google Search does not use llms.txt; it neither helps nor harms ([Google: optimizing for generative AI features](${SRC.optGuide})). No special schema.org is needed for AI`],
              ["Structured data vs page text", "Yes (Google)", "Structured data must match the text visible on the page"],
              ["Crawler for ChatGPT search", "Yes", `Blocking OAI-SearchBot keeps you out of ChatGPT search answers; it is set separately from the training crawler GPTBot ([OpenAI](${SRC.openaiBots}))`],
              ["Perplexity's search crawler", "Yes", `PerplexityBot is for surfacing and linking sites in search results ([Perplexity](${SRC.pplx}))`],
              ["Telling AI visits apart", "Partly", `ChatGPT adds utm_source=chatgpt.com to links ([OpenAI](${SRC.openaiFaq})). Clicks from Google AI features count as ordinary \"Web\" in Search Console`],
              ["Criteria, number and order of sources", "No", "Not published by any of them"],
              ["Whether ChatGPT or Perplexity use llms.txt or structured data", "Not found", "No official statement found that they do"],
            ],
          },
        },
        {
          heading: "Claims common in top articles, and how strong the evidence is",
          paragraphs: [
            "AEO articles are full of numbers. They are not necessarily wrong, but check the source, the method, and what was correlated with what before you rely on them.",
          ],
          table: {
            head: ["Common claim", "Evidence", "How this page treats it"],
            rows: [
              ["\"88% of URLs ChatGPT cites come from its search index\", \"44% of citations come from the first 30% of a page\"", `Figures appear in [Ahrefs](${SRC.ahrefsEn}) with no link to the underlying study`, "Not used. Putting the answer first is still recommended, because it helps readers"],
              ["\"Optimization lifts visibility in generative AI by up to 40%\"", `[The GEO paper](${SRC.geoPaper}) (KDD '24), measured on a research benchmark`, "Not presented as an effect real business sites will see"],
              ["\"FAQ structured data increases citations\"", `In [SE Ranking](${SRC.seranking})'s own data, pages with FAQPage averaged fewer ChatGPT citations (3.6 vs 4.2). Both are correlations`, "Add structured data to state your facts correctly, not to win citations"],
              ["\"llms.txt makes you appear in AI\"", "Google says it does not use it. SE Ranking found no correlation between having llms.txt and citations", "Fine as a summary for non-Google AI; its effect is unconfirmed"],
              ["\"AI answers change every time\"", `In [Fyve](${SRC.fyve})'s own records, 30–70% of cited sources changed when the same question was asked two days later (one site's log)`, "Don't judge from one answer; look at rates over several runs"],
              ["\"Fix your site and AI will mention you\"", "Nurevo's study of 62 local businesses found almost no correlation between the site score and appearing in Perplexity (rank correlation 0.03)", "Site work is a precondition for being read and answered correctly, not a guarantee of appearing"],
            ],
          },
          after: [
            "The method and limits of Nurevo's study are in [Site scores vs AI answers: the study](/guide/aeo-signals-ai-answers-study).",
          ],
        },
        {
          heading: "Seven things to do for AEO, in order (for small businesses)",
          paragraphs: [
            "Before you spend money, work through these in order so you can see where you are stuck. Steps 1 to 4 are free and apply to every AI tool.",
          ],
          table: {
            head: ["Step", "What to do", "Why", "How to check"],
            rows: [
              ["1", "Write down ten questions customers might ask an AI, without your business name (e.g. \"pediatric dentist [town] Saturday\")", "Until the questions are fixed, you can't decide what to write or what to measure", "Can you name the page on your site that answers each one?"],
              ["2", "Check you are not blocking AI search crawlers", "If you block them, you cannot appear in that company's search answers", `No Disallow for OAI-SearchBot, PerplexityBot, Bingbot or Googlebot in robots.txt, and no WAF block either ([robots.txt guide](/guide/robots-txt-ai-crawlers))`],
              ["3", "Write the answering facts as page text: total price, service area, hours, qualifications, what you don't do", "AI extracts facts from the text. Facts only inside images or PDFs are hard to read", "Can you select and copy the text? Do numbers carry a date such as \"as of December 2026\"?"],
              ["4", "Match structured data to the text (address, phone, hours, services)", "Structured data that disagrees with the page is less useful, and Google requires them to match", "Run the Rich Results Test or a schema validator for errors and mismatched values"],
              ["5", "Align off-site listings (Google Business Profile, Bing Places, industry directories)", "AI reads those too. Where they disagree, the outdated one can end up in the answer", `Same name, address, phone and hours everywhere ([fixing listings](/guide/fix-business-listings-ai-search))`],
              ["6", "Optionally, publish llms.txt with a summary and your main pages", "Google Search does not use it; whether other AI tools do is not published", `/llms.txt opens and every URL in it exists ([llms.txt guide](/guide/llms-txt))`],
              ["7", "Every month, ask the AI tools the same questions under the same conditions and record the results", "Answers change, so one run tells you little", "Record mention, citation of your URL, and who appeared instead in separate columns"],
            ],
          },
        },
        {
          heading: "By business type: facts to write on the page",
          paragraphs: [
            "Each type of business gets questions with predictable conditions. If your pages lack the facts that meet them, the answer gets built from other businesses' information.",
          ],
          table: {
            head: ["Business", "Common conditions", "Facts to write in the text"],
            rows: [
              ["Dentist or clinic", "Saturday or evening hours, children, booking, cost", "Hours by weekday, treatments offered, how to book, self-pay price ranges with a date ([dental guide](/guide/dental-clinic-ai-search))"],
              ["Hair or beauty salon", "Menu prices, parking, booking", "Price per menu item (tax included, dated), time taken, how to book, directions"],
              ["Restaurant", "Private rooms, children, reservations, closing days", "Seating types and numbers, regular and irregular closing days, how to reserve, how far you handle allergies"],
              ["Law or accounting office", "Consultation fee, practice areas, area", "First consultation fee and length, areas you do and don't handle, area served, licences and registration numbers"],
              ["Online shop or B2B", "Price, shipping, returns, case studies, differences from competitors", "Price and shipping conditions, return terms, specs, pricing page, case-study figures with a date"],
            ],
          },
        },
        {
          heading: "On WordPress",
          paragraphs: [
            "On a WordPress site you can lay the AEO foundation without changing your theme or SEO plugin, in this order.",
          ],
          list: [
            `Install [Nurevo AEO (free)](${WP_ORG}) and choose your site type (local business, online shop, B2B/SaaS). The dashboard shows an AEO score from 0 to 100 and a list of what to fix.`,
            "In the AI crawler settings, allow the AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User). Training crawlers (GPTBot, ClaudeBot, Google-Extended and others) are left to your robots.txt by default, and you can allow or block them separately. Blocking them does not affect AI search or your AEO score.",
            "Enter your business facts (address, phone, hours, services). If you use Yoast SEO, Rank Math, All in One SEO or Slim SEO, only the missing facts are added to that plugin's structured data, with no duplicate. SEO SIMPLE PACK and VK All in One Expansion Unit are supported from 0.9.1, also without duplicate structured data.",
            "Write the same facts in the text of your pages, because structured data has to match the text. FAQs are published as FAQPage only on the page where you place the Nurevo FAQ block ([FAQ page guide](/guide/faq-page-ai-search)).",
            "Publish llms.txt (served at /llms.txt and built from your WordPress content).",
            "Check with the free check and the AI check. Once your site is connected, it asks Perplexity three questions built from your business type and area once a month, and shows whether you were named, whether your site was cited, and who appeared instead.",
          ],
          after: [
            "Notes for particular themes and setups are in [AEO for WordPress](/guide/aeo-wordpress).",
          ],
        },
        {
          heading: "How to measure AEO without a paid tool",
          paragraphs: [
            "AEO results don't come as a single number like a ranking. Record them from separate places.",
          ],
          table: {
            head: ["What", "Where", "What it tells you, and what it doesn't"],
            rows: [
              ["Impressions in Google AI features", `Search Console's generative AI performance report (all sites since 31 August 2026; [help](${SRC.scReportEn}))`, "Shows impressions. Clicks are not in this report"],
              ["Citations in Copilot and Bing AI summaries", `AI Performance in Bing Webmaster Tools ([Bing](${SRC.bingAiPerf}))`, "Shows citation counts and the pages cited"],
              ["Visits from ChatGPT", "Visits with utm_source=chatgpt.com in GA4 or similar", "Shows visits and landing pages, not how often you were shown"],
              ["Whether you were named or cited", "Fix unbranded questions and log date, tool, login state and result", "Shows patterns per tool. Answers change, so ask each question several times and use the rate"],
              ["Whether AI gets your facts wrong", "Branded questions (\"What are [clinic]'s Saturday hours?\")", `Use them to find errors, then fix outdated facts on your site and your listings`],
            ],
          },
          after: [
            `In Pew's study, when a Google search showed an AI summary, people clicked an ordinary result link in 8% of visits, against 15% when no summary appeared, and clicked a link inside the summary in 1% ([Pew Research Center](${SRC.pew}); 900 US adults, March 2025). Measuring clicks alone misses the times you were in the answer, so log impressions and mentions separately. The full method is in [How to measure AI visibility](/guide/measure-ai-visibility).`,
            "Nurevo Pro (from USD 99 a month, beta) asks a fixed set of questions repeatedly and shows your appearance rate, competitor comparison and history. It measures Perplexity today; ChatGPT will follow once configured.",
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Believe, or make, promises that you will \"definitely appear in AI\" or are \"guaranteed a position\". Source selection is not published and answers change ([choosing a provider](/guide/choose-ai-search-optimization-provider)).",
            "Put facts in structured data that are not in the page text, or stuff question keywords into hidden text.",
            "Mass-produce near-identical pages that only swap the place name or trade.",
            "Post reviews you wrote yourself, or \"No. 1\" claims you can't back up.",
            "Create only a file or a separate page \"for AI\" and leave the real page text unchanged.",
          ],
        },
        {
          heading: "AEO checklist",
          list: [
            "Ten unbranded questions written down, each with a page that answers it",
            "AI search crawlers and search engine crawlers not blocked in robots.txt or the WAF",
            "Prices, area, hours, conditions and what you don't do written as page text",
            "Numbers and prices carry a date",
            "Address, phone and hours in structured data match the text, with no errors",
            "Off-site listings match the site",
            "If you publish llms.txt, every URL in it exists",
            "Search Console and Bing Webmaster Tools set up",
            "The same questions asked monthly under the same conditions, with mention and citation logged separately",
          ],
        },
      ],
      faqs: [
        { q: "Do I need to do AEO and SEO separately?", a: "The foundation is the same: being crawled, being indexed, and having the answer in your text. AEO adds writing facts that answer conditional questions, aligning your off-site listings, and measuring mentions and citations in AI answers. For the terms, see [AEO vs GEO vs SEO](/guide/aeo-vs-seo-vs-geo)." },
        { q: "How is AEO different from GEO or LLMO?", a: "They all describe being chosen in AI answers; different people and companies use different names. The actual work is almost the same." },
        { q: "How long does AEO take to work?", a: "There is no set period. Some things have a published delay (OpenAI says changes to OAI-SearchBot settings take about 24 hours), but whether and when you appear in answers depends on each company's system. Track change with a monthly log." },
        { q: "Does a small shop or office need AEO?", a: "If your customers ask an AI for \"a [service] near me\" or \"somewhere that does [X]\", it matters. You can start with the four free steps: list the questions, check crawler access, write the facts in your text, and match your structured data." },
        { q: "Will structured data get me into AI answers?", a: "Not necessarily. Structured data tells machines your facts accurately; it is not a published condition for being cited. It must match the page text." },
        { q: "Do I need an AEO tool?", a: "Not to get started. Search Console, Bing Webmaster Tools, your analytics and a manual log cover the basics. Consider a tool when the number of questions and runs is more than you can log by hand ([AEO tools compared](/guide/aeo-tools-comparison))." },
        { q: "What if an AI gets my business facts wrong?", a: "First look for outdated or conflicting information on your site and your listings elsewhere, and fix it. There is no way to edit an AI's answer directly. How to correct directories and comparison sites is in [Fixing business listings](/guide/fix-business-listings-ai-search)." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI can read your site",
        body: "The free check needs no sign-up. Enter a URL to see AI crawler access, structured data and llms.txt. On WordPress, the free plugin allows the AI search crawlers and publishes your business facts as structured data in one place.",
        label: "Run the free AI readiness check",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
