// Content page: "How long does AI search optimization (AEO / LLMO / GEO) take
// to work?" Answers the timing question by splitting "results" into four
// stages (readable -> re-read -> appears in answers -> inquiries), explains
// why the answer differs by where the AI answer comes from (live search,
// trained knowledge, map/listing data), shows that the timelines in top
// articles disagree and rarely cite data, uses the Ahrefs citation-stability
// study to explain why one check proves nothing, and gives a dated check
// schedule, WordPress steps and a continue / change / stop table.
// Distinct from measure-ai-visibility (how to compute visibility),
// sitemap-lastmod-indexnow-ai-search (the channels that deliver an update),
// ai-visibility-drop-causes (why visibility fell) and
// choose-ai-search-optimization-provider (choosing a vendor).
//
// Written 2026-12-11 20時 (JST).
//
// Outside facts and where they were read:
// - OpenAI "Overview of OpenAI Crawlers" (stored copy retrieved 2026-12-10,
//   read 2026-12-11; also read 2026-12-04 for robots-txt-ai-crawlers):
//   OAI-SearchBot surfaces sites in ChatGPT search; it can take ~24 hours from
//   a robots.txt update for the systems to adjust; GPTBot is for training.
// - Perplexity crawlers doc (read 2026-12-04 for robots-txt-ai-crawlers):
//   PerplexityBot surfaces and links sites; changes up to 24 hours.
// - Google "AI features and your website" (last updated 2025-12-10, read
//   2026-11-18 for google-ai-overviews-citations): no additional requirements
//   beyond being indexed and snippet-eligible; recrawl can take several days
//   to several months. Not re-readable on 2026-12-11 (fetch not permitted),
//   so the read date is stated in the text.
// - Ahrefs, "How stable are AI citations" (JA, 2026-11-03): 5 AI tools, same
//   queries daily for 20 days; 50-83% of citations gone the next day; about
//   75% of lost citations return within 20 days, about half within 3 days;
//   citations that lasted 8-14 days almost always came back (96-99%);
//   Gemini gave no citation in 64% of answers, Copilot in 53%; pages ranking
//   on Google about 7x more likely to stay cited 7+ days; correlational.
// - Top articles read for timelines (2026-12-11): TaTap (2026-11-18 updated:
//   settings days-weeks, AI answers 1-3 months, outcomes ~6 months), WebFX
//   (2026-07-10: first signals 4-8 weeks, ChatGPT/Gemini first citations
//   5-6 weeks), Goodie (2026-06-18: ChatGPT 1-3 weeks, Perplexity days),
//   Addlly (2026-06-01: ChatGPT 4-8 weeks, Perplexity days-2 weeks), Lean
//   Labs (no date: 60-90 days), AirOps (2026-07-22: first mentions 30-60
//   days), ProvenROI (no date: first citation 3-14 days), stock-sun
//   (2026-09-14: no timeline). None publishes the data behind its ranges.
//
// Nurevo facts (readme 0.9.x): structured data / llms.txt / AI crawler rules
// published on save; free AI check once a month asks Perplexity three
// questions built from business type and area (not the business name); Pro
// AI visibility measurement is beta, samples answers, read as direction.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  openai: "https://developers.openai.com/api/docs/bots",
  perplexity: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  ahrefsStability: "https://ahrefs.com/ja/blog/how-stable-are-ai-citations/",
  tatap: "https://tatap.jp/knowledge/llmo-timeline/",
  webfx: "https://www.webfx.com/blog/ai/how-long-geo-results/",
  goodie: "https://higoodie.com/blog/how-long-does-aeo-take/",
  addlly: "https://addlly.ai/blog/how-long-does-geo-take-to-show-results/",
  leanlabs: "https://www.leanlabs.com/faq/answer-engine-optimization/how-long-does-aeo-take-to-show-results",
  airops: "https://www.airops.com/blog/results-from-aeo",
};

export default {
  slug: "ai-search-optimization-timeline",
  targetQueries: [
    "AI検索対策 効果 期間",
    "LLMO 効果 いつ出る",
    "AEO 効果が出るまで",
    "how long does AEO take to work",
    "how long does GEO take to show results",
    "AI search optimization timeline",
  ],
  related: ["measure-ai-visibility", "sitemap-lastmod-indexnow-ai-search", "ai-visibility-drop-causes", "choose-ai-search-optimization-provider", "google-ai-overviews-citations"],
  locales: {
    ja: {
      title: "AI検索対策の効果はいつ出る？反映の期間と判断の目安 | Nurevo",
      description: "LLMO・AEOの効果が出るまでの期間を、設定の反映・読み直し・AIの回答・問い合わせの4段階に分けて整理。公式に書かれた日数、日々の変動のデータ、確認の日程、続ける・やめるの判断表。",
      h1: "AI検索対策（LLMO・AEO・GEO）の効果はいつ出る？段階ごとの期間と、判断の目安",
      lead: "AI検索対策の効果が「何日で出る」と決まった数字はありません。公式に日数が書かれているのは入口だけで、robots.txt の変更はChatGPTの検索・Perplexityとも約24時間で反映され、Googleの読み直しは数日から数か月かかるとされています。その先の「AIの回答に安定して出るか」は回答が日々入れ替わるため、1回の確認では判断できず、同じ質問を数週間〜数か月記録して見ます。期間を聞かれたら、「どの段階の効果か」を分けて考えるのが近道です。",
      intro: [
        "作成日：2026年12月11日（JST）。OpenAIのクローラーの説明は同日に、Perplexityのクローラーの説明は2026年12月4日に、Googleの「AI機能とウェブサイト」は2026年11月18日に読んだ内容です。",
        "AIの回答は、同じ質問でも日や人によって変わります。この記事の日程は確認の予定を立てるための目安で、AIに出ることや期間を約束するものではありません。",
        "登場率の計算のしかたは[AIでの登場率の測り方](/guide/measure-ai-visibility)、更新をGoogleやBingに知らせる方法は[サイトの更新をAI検索に早く届ける方法](/guide/sitemap-lastmod-indexnow-ai-search)にまとめています。この記事は「いつ、何を見て判断するか」に絞ります。",
      ],
      sections: [
        {
          heading: "よく読まれている記事の「期間」は、なぜばらばらなのか",
          paragraphs: [
            "「AI検索対策 効果 期間」「how long does GEO take」で上位に出る日本語と英語の記事を読み比べると、同じAIについても示す期間が大きく違います。",
          ],
          table: {
            head: ["記事", "示している期間（要約）", "根拠のデータ"],
            rows: [
              [`[TaTap](${SRC.tatap})（2026-11-18更新）`, "設定は数日〜数週間、AIの回答の変化は1〜3か月、問い合わせなどの成果は約6か月", "設定の日数はGoogle・OpenAIの文書を引用。回答と成果の期間は示されず"],
              [`[WebFX](${SRC.webfx})（2026-07-10更新）`, "最初の兆しは4〜8週、ChatGPT・Geminiの最初の引用は5〜6週", "示されず"],
              [`[Goodie](${SRC.goodie})（2026-06-18更新）`, "ChatGPTの最初の引用は1〜3週、Perplexityは数日", "自社の調査とするが方法は示されず"],
              [`[Addlly](${SRC.addlly})（2026-06-01更新）`, "ChatGPTは4〜8週、Perplexityは数日〜2週", "示されず"],
              [`[Lean Labs](${SRC.leanlabs})（日付なし）`, "準備のあと60〜90日", "自社の経験とするが方法は示されず"],
            ],
            caption: "2026年12月11日に読んだ内容を要約。",
          },
          after: [
            "ChatGPTの最初の引用だけでも「1〜3週」と「4〜8週」に分かれ、どの記事も期間の元になったデータ（何社・何問・どの業種か）を示していません。多くは対策サービスを売る会社の記事で、うそとは限りませんが、自社にそのまま当てはめられる数字ではありません。",
            "一方で、どの記事にも共通している点もあります。設定の反映は早く、回答に安定して出るまでは長く、問い合わせなどの成果はさらに長い、という順番です。この記事では、その順番を公式に書かれた事実と、公開されている測定のデータで裏づけます。",
          ],
        },
        {
          heading: "「効果」を4つの段階に分ける",
          paragraphs: [
            "「効果はいつ出るか」という質問には、性質の違う4つの質問が混ざっています。段階ごとに、公式に書かれていることと確かめ方を並べます。",
          ],
          table: {
            head: ["段階", "変わること", "公式に書かれている期間", "確かめ方"],
            rows: [
              ["1. 読める状態になる", "robots.txt でAIのクローラーを止めていない、構造化データや llms.txt が出ている", "自分のサイトでは保存した時点。AI側の robots.txt の反映は、OpenAI・Perplexityとも約24時間", "自分のサイトのURLを開く、無料のチェックを使う"],
              ["2. 読み直される", "直したページをクローラーがもう一度読む", "Googleは数日〜数か月。ChatGPT・Perplexityには公開された目安や通知の手段が見当たらない", "Search ConsoleのURL検査、アクセスログのクローラーの来訪"],
              ["3. AIの回答に出る", "質問への回答で名前が出る・出典に選ばれる", "どの社も期間を書いていない", "同じ質問を決まった日に聞き、記録する"],
              ["4. 問い合わせ・売上につながる", "AIから来た人の問い合わせ・予約", "なし（業種・地域・質問の数で大きく違う）", "アクセス解析の参照元、問い合わせ時の「何で知りましたか」"],
            ],
            caption: "OpenAI・Perplexityのクローラーの説明と、Googleの「AI機能とウェブサイト」をもとに作成。",
          },
          after: [
            `出典：[OpenAIのクローラーの説明](${SRC.openai})、[Perplexityのクローラーの説明](${SRC.perplexity})、[Google「AI機能とウェブサイト」](${SRC.googleAiJa})。`,
            "1と2は「サイト側の作業が届いたか」、3と4は「AIや人の行動が変わったか」です。1と2は日〜週の単位で確かめられますが、3と4は月の単位で見る必要があります。「1か月たったのにAIに出ない」と悩む前に、1と2が済んでいるかを確かめてください。1でつまずいていると、何か月待っても変わりません。",
            "Googleは、AIによる概要・AIモードに出るための追加の条件はなく、インデックスに登録されスニペットを表示できるページであることが条件だと説明しています。つまりGoogleのAIに関しては、段階2の期間は通常の検索と同じ仕組みで決まります。",
          ],
        },
        {
          heading: "AIの答えの出どころによって、待つ時間が違う",
          paragraphs: [
            "AIが答えを作る材料は大きく3つあり、どれを使った答えかで、直したことが届くまでの時間が変わります。",
          ],
          table: {
            head: ["答えの出どころ", "例", "直したことが届くまで", "サイト側でできること"],
            rows: [
              ["その場でウェブを検索して答える", "ChatGPTの検索、Perplexity、GoogleのAIによる概要・AIモード", "クローラーが読み直した後。もっとも早く変わりうる", "クローラーを止めない、本文に事実を書く、更新を知らせる"],
              ["学習済みの知識だけで答える", "検索を使わないときのAIの答え", "次にモデルが学習し直され、公開されるまで変わらない。時期はサイト側で選べない", "長く残る事実（社名・所在地・事業内容）を各所でそろえておく"],
              ["地図・店舗の掲載データを使う", "店の営業時間・住所・電話番号の答え", "掲載先（Googleビジネスプロフィールなど）を直し、反映された後", "掲載先の情報を自社サイトと同じにする"],
            ],
          },
          after: [
            "同じChatGPTでも、検索を使った答えと使わない答えでは、届くまでの時間がまったく違います。確かめるときは、回答に出典のリンクが付いているか（＝検索した答えか）を記録しておくと、「直したのに変わらない」の原因を分けられます。掲載先の直し方は[AIに古い住所や営業時間が出るときの直し方](/guide/fix-business-listings-ai-search)にまとめています。",
          ],
        },
        {
          heading: "1回の確認で判断してはいけない理由：引用は毎日入れ替わる",
          paragraphs: [
            `Ahrefsは、GoogleのAIモード・AIによる概要、ChatGPT、Gemini、Copilotの5つで同じ質問を20日間毎日聞き、引用されたサイトの入れ替わりを調べました（[Ahrefs](${SRC.ahrefsStability})、2026年11月3日）。翌日には引用の50〜83%が消えていました。ただし消えた引用の約75%は20日以内に戻り、約半分は3日以内に戻っています。8〜14日続いた引用は、消えてもほぼ確実（96〜99%）に戻りました。`,
            "また、Geminiの回答の64%、Copilotの53%には出典が1つも付いていませんでした。Googleの検索で上位にあるページは、7日以上続けて引用される割合が約7倍高かったとも報告されています（相関で、原因とは限らないと記事自体が断っています）。",
          ],
          list: [
            "1回聞いて出なかった＝効果がない、とは言えない。翌日には出ることがある。",
            "1回出た＝効果が出た、とも言えない。翌日には消えることがある。",
            "判断の単位は「1回の結果」ではなく、「同じ質問を何回聞いて、何回出たか」の割合と、その変化。",
            "出典を出さないことが多いAIでは、「名前が出たか」と「出典に選ばれたか」を分けて記録する。",
          ],
        },
        {
          heading: "確認の日程：いつ、何を見るか",
          paragraphs: [
            "上の事実から、次のような日程で確かめるのが現実的です。日数は公式の数字（約24時間、数日〜数か月）と日々の入れ替わりのデータをもとにした確認の予定で、この日までに結果が出るという意味ではありません。",
          ],
          table: {
            head: ["時期", "見ること", "この時点での判断"],
            rows: [
              ["直した当日", "ページ・構造化データ・llms.txt・robots.txt が意図どおり出ているか", "出ていなければ、AIを待つ前に直す"],
              ["1〜2日後", "robots.txt を変えた場合、AI側の反映（約24時間）を過ぎたか。アクセスログにクローラーが来ているか", "クローラーが来ていなければ、サーバーやCDNで止めていないか確かめる"],
              ["1〜2週間後", "Search ConsoleのURL検査で、Googleが新しい内容を読んだか", "読まれていなければ、URL検査から登録をリクエストする"],
              ["1か月後", "決めた質問を同じ手順で聞いた記録が、数回分そろったか", "まだ割合は読まない。記録の取り方がそろっているかを見る"],
              ["3か月後", "登場の割合が、始める前と比べて上がったか・変わらないか", "変わらなければ、段階1・2と、質問の選び方を見直す"],
              ["6か月後", "AIからの来訪と問い合わせの数、質問ごとの割合の流れ", "続ける・変える・やめるを決める"],
            ],
          },
          after: [
            "記録の表の作り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。質問は、社名を入れない「発見の質問」（例：「〇〇市で土曜に開いている歯医者」）と、社名を入れた「名指しの質問」に分けておきます。名指しの質問は直した事実が正しく出るかを、発見の質問は選ばれるかを見るためのものです。",
          ],
        },
        {
          heading: "WordPressでの手順：直した日を記録して、届いたかを確かめる",
          list: [
            "直す前に、決めた質問（5〜10問）をAIに聞き、日付・AIの名前・回答の要点・出典のURLを記録する（始める前の値）。",
            "ページを直して保存する。直した日・ページ・何を変えたかを、同じ表に1行書く。",
            "ブラウザでページを開き、表示の内容を確かめる。ページのソースで application/ld+json を検索し、構造化データの事実が本文と同じかを見る。",
            "https://（自分のドメイン）/robots.txt を開き、OAI-SearchBot・PerplexityBot・Googlebot を止める行がないか確かめる。CDNやセキュリティ系のプラグインでボットを止めていないかも見る。",
            "Search Consoleで直したURLをURL検査にかけ、必要ならインデックス登録をリクエストする。",
            "サーバーのアクセスログが見られる場合は、直したページへのクローラーの来訪を探す。",
            "確認の日程どおりに同じ質問を聞き、表に追記する。間の日に気になって聞いた結果は、別の欄に分けて書く。",
          ],
        },
        {
          heading: "続ける・変える・やめるの判断表",
          table: {
            head: ["3〜6か月後の状態", "考えられること", "次にやること"],
            rows: [
              ["名指しの質問で、古い情報や間違いが出続ける", "掲載先や他のサイトに古い情報が残っている、学習済みの知識で答えている", "掲載先をそろえる。出典のリンクが付いた答えかを記録して分ける"],
              ["名指しは正しいが、発見の質問に出ない", "その質問に答えるページがない、比較される他社のほうが情報が多い", "質問に直接答えるページを作る。料金・対応範囲などの事実を足す"],
              ["発見の質問で出たり出なかったりする", "日々の入れ替わりの範囲かもしれない", "記録を続け、月ごとの割合で見る"],
              ["出るようになったが、来訪や問い合わせが増えない", "出典のリンクが押されない答えが多い、着地のページで迷う", "着地のページから予約・問い合わせへの道を短くする"],
              ["段階1・2が済み、6か月記録しても割合が変わらない", "その質問ではサイト以外の要素（口コミ、外部の記事）の比重が大きい", "費用をかけ続けるかを見直す。外部の掲載先や口コミへの対応に予算を移すことも検討する"],
            ],
          },
          after: [
            "外注している場合は、「何か月で出るか」ではなく、段階ごとに何をいつ報告するかを契約の前に決めておくと、判断がしやすくなります。依頼先の選び方は[AI検索対策の会社の選び方](/guide/choose-ai-search-optimization-provider)にまとめています。",
          ],
        },
        {
          heading: "期間を短くするためにできること・できないこと",
          paragraphs: ["できること："],
          list: [
            "段階1（読める状態）を最初に終わらせる。止めているクローラーがあると、ほかの対策は届きません。",
            "直す事実を一度にまとめて直し、日付は中身を変えたときだけ動かす。",
            "Googleにはサイトマップと URL検査、Bingには IndexNow で、変わったページを知らせる。",
            "自社サイトと掲載先（地図、業界のポータル）の事実を同じ日にそろえる。",
          ],
          after: [
            "できないこと：ChatGPTやPerplexityに「読み直して」と頼む公開の仕組みは、読んだ公式文書には見当たりませんでした。また、お金を払ってAIの自然な回答に早く出る方法として公式に用意されたものもありません。「◯日でAIに出す」「順位を保証する」という約束をする依頼先には注意してください。",
          ],
        },
        {
          heading: "Nurevo AEOでわかること・わからないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、無料）は、段階1を担当します。構造化データ・llms.txt・AI検索のクローラーを許可する robots.txt の行は、設定を保存した時点でサイトに出ます。AEOスコアの診断で、AIが読めない項目をその場で確かめられます。0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても、構造化データが重複しません。",
            "段階3の確認には、無料のAIチェックがあります。月に1回、業種と地域から作った3つの質問（店名は入れません）をPerplexityに聞き、店名が出たか・サイトが出典に選ばれたか、代わりに誰が出たかを表示します。Pro（月14,800円〜）のAI登場率の計測はベータ版で、現在はPerplexityで計測しています（ChatGPTは設定され次第）。回答を抜き出して数えるため、数字は正確な割合ではなく、流れを見るためのものです。",
            "Nurevo AEOはAIの回答を直接変えることはできず、期間も約束できません。段階4（問い合わせ）は、アクセス解析と問い合わせ時の聞き取りで確かめてください。",
            `まずは[無料のチェック](/check)で、段階1が済んでいるかを確かめられます。WordPressなら[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "「効果」をどの段階で見るか（読める・読み直される・回答に出る・問い合わせ）を決めた",
            "始める前に、決めた質問の回答を記録した",
            "質問を、社名なしの発見の質問と、社名ありの名指しの質問に分けた",
            "robots.txt・CDN・セキュリティ系のプラグインでAIのクローラーを止めていない",
            "直した日・ページ・内容を記録している",
            "Search ConsoleのURL検査で、Googleが新しい内容を読んだかを確かめた",
            "自社サイトと掲載先の事実が同じ",
            "回答ごとに、出典のリンクがあるか・名前が出たかを分けて記録している",
            "1回の結果ではなく、月ごとの割合で判断している",
            "3か月後と6か月後に、続ける・変える・やめるを決める日を予定に入れた",
          ],
        },
      ],
      faqs: [
        { q: "AI検索対策の効果は何か月で出ますか？", a: "決まった期間はありません。robots.txt の反映は約24時間、Googleの読み直しは数日〜数か月と公式に書かれていますが、AIの回答に安定して出るまでの期間はどの社も示していません。同じ質問を記録し、3か月・6か月の時点で割合の変化を見て判断するのが現実的です。" },
        { q: "上位の記事に「2週間で出る」とありましたが本当ですか？", a: "そうなることもありえますが、元になったデータが示されていない数字です。同じChatGPTについて「1〜3週」と「4〜8週」のように記事によって大きく違います。自社の記録で確かめてください。" },
        { q: "昨日はAIに出たのに、今日は出ません。対策が失敗したのですか？", a: "そうとは限りません。Ahrefsの調査では、引用の50〜83%が翌日には消え、そのうち約75%が20日以内に戻っていました。1回ごとの結果ではなく、何回聞いて何回出たかで見てください。" },
        { q: "ChatGPTに直した情報を早く読ませる方法はありますか？", a: "読んだOpenAIの文書には、更新を知らせる公開の仕組みは見当たりませんでした。できるのは、OAI-SearchBotを止めず、ページに正しい事実を書いておくことです。robots.txt を変えた場合は、反映に約24時間かかるとされています。" },
        { q: "直したのに、ずっと古い情報が出ます。", a: "出典のリンクが付いていない答えなら、学習済みの知識で答えている可能性があり、モデルが新しくなるまで変わらないことがあります。リンクが付いているなら、そのリンク先（掲載先や他のサイト）に古い情報が残っていないかを確かめてください。" },
        { q: "効果が出るまで、対策を止めずに続けるべきですか？", a: "段階1・2が済んでいるかを先に確かめます。済んでいて6か月記録しても変わらない場合は、外部の掲載先や口コミへの対応など、ほかに予算を回すことも考えてください。" },
        { q: "Nurevo AEOを入れたら、いつAIに出ますか？", a: "お約束できません。Nurevo AEOは、AIが読む情報（構造化データ・llms.txt・クローラーの許可）を保存した時点で出すところまでを担当します。その先はAI側が決めるため、無料のAIチェックや記録で確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPT、OpenAI、Perplexity、Google、Gemini、Search Console、Microsoft、Copilot、Bing、IndexNow、Ahrefs、TaTap、WebFX、Goodie、Addlly、Lean Labs、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },

    en: {
      title: "How Long Does AI Search Optimization Take to Work? | Nurevo",
      description: "How long AEO and GEO take, in four stages: settings, recrawl, AI answers, inquiries. Official timings, citation churn data, a check schedule and a decision table.",
      h1: "How long does AI search optimization (AEO, GEO, LLMO) take to work? Timelines by stage, and when to decide",
      lead: "There is no fixed number of days. Official timings exist only for the first steps: a robots.txt change takes about 24 hours to reach ChatGPT search and Perplexity, and Google says recrawling can take several days to several months. Whether you then appear in AI answers consistently cannot be judged from one check, because citations change from day to day, so you record the same questions over weeks and months. When someone asks how long it takes, the useful first move is to ask which stage of results they mean.",
      intro: [
        "Written 11 December 2026 (JST). OpenAI's crawler documentation was read that day, Perplexity's crawler documentation on 4 December 2026, and Google's \"AI features and your website\" on 18 November 2026.",
        "AI answers vary by day and by person, even for the same question. The schedule here is for planning checks. It is not a promise that you will appear in AI answers, or by when.",
        "How to calculate visibility is in [How to measure AI visibility](/guide/measure-ai-visibility), and how to tell Google and Bing about an update is in [How to get site updates into AI search faster](/guide/sitemap-lastmod-indexnow-ai-search). This guide is about when to check, and what to look at.",
      ],
      sections: [
        {
          heading: "Why the timelines in popular articles disagree",
          paragraphs: [
            "Read the top Japanese and English results for \"how long does GEO take\" side by side, and the ranges differ widely, even for the same AI.",
          ],
          table: {
            head: ["Article", "Timeline given (summary)", "Data behind it"],
            rows: [
              [`[TaTap](${SRC.tatap}) (updated 2026-11-18, Japanese)`, "Settings: days to weeks. Changes in AI answers: 1-3 months. Inquiries and other outcomes: about 6 months", "Cites Google and OpenAI for settings. None shown for answers or outcomes"],
              [`[WebFX](${SRC.webfx}) (updated 2026-07-10)`, "First signals in 4-8 weeks; first ChatGPT and Gemini citations in 5-6 weeks", "None shown"],
              [`[Goodie](${SRC.goodie}) (updated 2026-06-18)`, "First ChatGPT citations in 1-3 weeks; Perplexity within days", "Refers to its own research, method not shown"],
              [`[Addlly](${SRC.addlly}) (updated 2026-06-01)`, "ChatGPT 4-8 weeks; Perplexity days to 2 weeks", "None shown"],
              [`[Lean Labs](${SRC.leanlabs}) (no date)`, "60-90 days after setup", "Refers to its own experience, method not shown"],
            ],
            caption: "Summarised from the pages as read on 11 December 2026.",
          },
          after: [
            "For the first ChatGPT citation alone, the estimates range from \"1-3 weeks\" to \"4-8 weeks\", and none of these articles shows the data behind its range: how many companies, how many questions, which industries. Most come from companies that sell the service. That does not make them wrong, but you cannot apply their numbers to your own business as they stand.",
            "The articles do agree on the order of events: settings take effect quickly, appearing consistently in answers takes longer, and inquiries or sales take longer still. This guide backs that order with official documentation and published measurement data.",
          ],
        },
        {
          heading: "Split \"results\" into four stages",
          paragraphs: [
            "\"When will it work?\" bundles four different questions. Here is each stage, what the providers officially say, and how to check it.",
          ],
          table: {
            head: ["Stage", "What changes", "Official timing", "How to check"],
            rows: [
              ["1. Readable", "AI crawlers are not blocked in robots.txt; structured data and llms.txt are published", "On your site, as soon as you save. For robots.txt changes, OpenAI and Perplexity both say about 24 hours", "Open your own URLs, or run a free check"],
              ["2. Re-read", "Crawlers read the corrected page again", "Google: several days to several months. ChatGPT and Perplexity: no public estimate or notification method found", "Search Console URL Inspection; crawler visits in your access logs"],
              ["3. In AI answers", "Your name appears in answers, or your page is cited", "No provider states a timeline", "Ask the same questions on set dates and record the answers"],
              ["4. Inquiries and sales", "Visits, bookings and inquiries that came from AI", "None (it varies a lot by industry, area and question volume)", "Referrers in analytics; asking \"how did you hear about us?\""],
            ],
            caption: "Based on OpenAI's and Perplexity's crawler documentation and Google's \"AI features and your website\".",
          },
          after: [
            `Sources: [OpenAI crawler overview](${SRC.openai}), [Perplexity crawler documentation](${SRC.perplexity}), [Google: AI features and your website](${SRC.googleAiEn}).`,
            "Stages 1 and 2 tell you whether your work arrived. Stages 3 and 4 tell you whether AI systems and people behave differently. You can check 1 and 2 within days or weeks; 3 and 4 need months. Before worrying that \"a month has passed and AI still doesn't mention us\", confirm that stages 1 and 2 are done. If you are stuck at stage 1, waiting longer will not change anything.",
            "Google says there are no additional requirements for appearing in AI Overviews or AI Mode: the page needs to be indexed and eligible to be shown with a snippet. For Google's AI features, stage 2 therefore follows the same crawling and indexing process as ordinary search.",
          ],
        },
        {
          heading: "Where the answer comes from decides how long you wait",
          paragraphs: [
            "AI answers draw on three broad sources, and which one an answer used decides how long a correction takes to show.",
          ],
          table: {
            head: ["Source of the answer", "Examples", "When a correction can show", "What your site can do"],
            rows: [
              ["A live web search at question time", "ChatGPT search, Perplexity, Google AI Overviews and AI Mode", "After the crawler re-reads the page. This is the fastest to change", "Don't block crawlers, state facts in the page text, signal updates"],
              ["Trained knowledge only", "AI answers given without searching", "Not until a newly trained model is released. You can't choose when", "Keep long-lived facts (name, location, what you do) consistent everywhere"],
              ["Map and listing data", "Answers about opening hours, address or phone number", "After you fix the listing (for example your Google Business Profile) and it updates", "Make the listing match your own site"],
            ],
          },
          after: [
            "Even within ChatGPT, an answer built from search and one built without it will update on very different timescales. When you check, note whether the answer carries source links, which suggests it searched. That separates the reasons behind \"we fixed it and nothing changed\". How to fix listings is covered in [How to fix outdated business info in AI answers](/guide/fix-business-listings-ai-search).",
          ],
        },
        {
          heading: "Why one check proves nothing: citations change every day",
          paragraphs: [
            `Ahrefs asked the same questions every day for 20 days in five tools (Google AI Mode, AI Overviews, ChatGPT, Gemini and Copilot) and tracked which sites were cited ([Ahrefs](${SRC.ahrefsStability}), 3 November 2026). By the next day, 50-83% of citations had gone. But about 75% of the lost citations came back within 20 days, and about half within 3 days. Citations that had lasted 8-14 days almost always returned after a drop (96-99%).`,
            "Gemini gave no source at all in 64% of its answers, and Copilot in 53%. Pages ranking in Google search were about seven times more likely to stay cited for seven or more days, which the study itself describes as a correlation, not proof of cause.",
          ],
          list: [
            "Not appearing once does not mean the work failed. You may appear the next day.",
            "Appearing once does not mean it worked. You may be gone the next day.",
            "Judge by the share of repeated checks in which you appear, and how that share moves, not by single results.",
            "For AIs that often give no sources, record \"named in the answer\" and \"cited as a source\" separately.",
          ],
        },
        {
          heading: "A check schedule: when to look, and at what",
          paragraphs: [
            "Given those facts, the schedule below is a practical way to check. The timings come from the official figures (about 24 hours; several days to several months) and from the day-to-day churn data. They are dates to check, not dates by which results will appear.",
          ],
          table: {
            head: ["When", "What to look at", "Decision at this point"],
            rows: [
              ["The day you make the change", "Whether the page, structured data, llms.txt and robots.txt show what you intended", "If not, fix that before waiting on AI"],
              ["1-2 days later", "If you changed robots.txt, whether the ~24 hours have passed; whether crawlers appear in your access logs", "If no crawler has visited, check your server and CDN for blocks"],
              ["1-2 weeks later", "Whether Google has read the new content, in Search Console URL Inspection", "If not, request indexing from URL Inspection"],
              ["1 month later", "Whether you have several rounds of answers recorded the same way", "Don't read the share yet; check that your recording is consistent"],
              ["3 months later", "Whether your share of appearances has risen compared with the start", "If not, revisit stages 1 and 2 and how you chose the questions"],
              ["6 months later", "Visits and inquiries from AI, and the trend for each question", "Decide whether to continue, change course or stop"],
            ],
          },
          after: [
            "How to set up the recording sheet is in [How to measure AI visibility](/guide/measure-ai-visibility). Split your questions into discovery questions that leave out your name (for example \"dentist open on Saturdays in [city]\") and named questions that include it. Named questions show whether your corrected facts come through; discovery questions show whether you are chosen.",
          ],
        },
        {
          heading: "On WordPress: record the date of each change and check it arrived",
          list: [
            "Before changing anything, ask the AI your chosen questions (5-10) and record the date, the AI, the gist of the answer and any source URLs. This is your starting point.",
            "Edit and save the page. Add a line to the same sheet: date, page and what changed.",
            "Open the page in a browser and check what it shows. In the page source, search for application/ld+json and confirm the structured data says the same as the visible text.",
            "Open https://(your domain)/robots.txt and check there is no rule blocking OAI-SearchBot, PerplexityBot or Googlebot. Check your CDN and any security plugin for bot blocking too.",
            "Run the changed URL through URL Inspection in Search Console and request indexing if needed.",
            "If you can read your server access logs, look for crawler visits to the changed page.",
            "Ask the same questions on schedule and add them to the sheet. If you check out of curiosity between dates, keep those results in a separate column.",
          ],
        },
        {
          heading: "Continue, change course or stop: a decision table",
          table: {
            head: ["Situation after 3-6 months", "Likely reasons", "Next step"],
            rows: [
              ["Named questions keep returning old or wrong facts", "Old facts remain on listings or other sites; the AI is answering from trained knowledge", "Align your listings. Record whether answers carry source links to tell the two apart"],
              ["Named questions are right, but you don't appear for discovery questions", "No page answers that question; competitors publish more facts", "Create a page that answers the question directly; add facts such as prices and service range"],
              ["You appear for discovery questions on some days and not others", "This may be within normal daily churn", "Keep recording and read the monthly share"],
              ["You appear, but visits and inquiries don't rise", "Many answers don't get their source links clicked; visitors get lost on the landing page", "Shorten the path from the landing page to booking or inquiry"],
              ["Stages 1 and 2 are done and the share hasn't moved after 6 months of records", "For these questions, things beyond your site (reviews, outside articles) carry more weight", "Reconsider ongoing spend; consider moving budget to listings and reviews"],
            ],
          },
          after: [
            "If you work with an agency, agree before signing on what will be reported at each stage and when, rather than on \"how many months until we appear\". That makes these decisions much easier. How to choose a provider is in [How to choose an AI search optimization provider](/guide/choose-ai-search-optimization-provider).",
          ],
        },
        {
          heading: "What can shorten the timeline, and what can't",
          paragraphs: ["What helps:"],
          list: [
            "Finish stage 1 (readable) first. If a crawler is blocked, nothing else you do will reach it.",
            "Batch corrections into one change, and move dates only when content actually changes.",
            "Signal changed pages: a sitemap and URL Inspection for Google, IndexNow for Bing.",
            "Update your site and your listings (maps, industry directories) on the same day.",
          ],
          after: [
            "What doesn't exist: in the official documents we read, neither ChatGPT nor Perplexity offers a public way to ask for a page to be re-read. Nor is there any official paid route into AI systems' organic answers. Be careful with any provider that promises \"in AI answers within X days\" or a guaranteed position.",
          ],
        },
        {
          heading: "What Nurevo AEO can and cannot tell you",
          paragraphs: [
            "Nurevo AEO (a free WordPress plugin) handles stage 1. Structured data, llms.txt and the robots.txt rules that allow AI search crawlers go live as soon as you save your settings, and the AEO Score diagnosis shows straight away what AI cannot read. From version 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.",
            "For stage 3, there is a free AI check. Once a month it asks Perplexity three questions built from your business type and area (never your business name) and shows whether your business was named, whether your site was cited, and who appeared instead. AI visibility measurement in Pro (from USD 99/month) is in beta and currently measures Perplexity (ChatGPT will follow once it is set up). It samples answers, so read the figures as a direction of travel, not an exact share.",
            "Nurevo AEO cannot change AI answers directly, and it cannot promise a timeline. For stage 4 (inquiries), use your analytics and ask customers how they found you.",
            `Start with the [free check](/check) to see whether stage 1 is done. On WordPress, you can also [install Nurevo AEO for free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "We decided which stage counts as \"results\": readable, re-read, in answers, or inquiries",
            "We recorded answers to our chosen questions before starting",
            "Our questions are split into discovery questions (no name) and named questions",
            "robots.txt, our CDN and security plugins don't block AI crawlers",
            "We log the date, page and content of every change",
            "We checked in Search Console URL Inspection that Google read the new content",
            "Our site and our listings show the same facts",
            "For each answer, we record separately whether we were named and whether we were cited",
            "We judge by monthly share, not by single results",
            "We have dates in the calendar, at 3 and 6 months, to decide whether to continue",
          ],
        },
      ],
      faqs: [
        { q: "How many months does AI search optimization take to work?", a: "There is no fixed period. Official documents say about 24 hours for robots.txt changes and several days to several months for Google to recrawl, but no provider states how long it takes to appear consistently in AI answers. Record the same questions and judge the change in share at three and six months." },
        { q: "An article said results come in two weeks. Is that true?", a: "It can happen, but that figure is not backed by published data. Estimates for ChatGPT alone range from 1-3 weeks to 4-8 weeks depending on the article. Check with your own records." },
        { q: "We appeared in AI yesterday but not today. Did it fail?", a: "Not necessarily. In the Ahrefs study, 50-83% of citations were gone the next day, and about 75% of those came back within 20 days. Look at how many times you appeared out of how many checks, not at single results." },
        { q: "Can I make ChatGPT read my corrected page sooner?", a: "We found no public way to notify OpenAI of an update in its documentation. What you can do is leave OAI-SearchBot unblocked and keep the correct facts on the page. If you change robots.txt, OpenAI says it takes about 24 hours to take effect." },
        { q: "We fixed it, but AI keeps giving the old information.", a: "If the answer has no source links, it may come from trained knowledge, which may not change until a new model is released. If it has links, check whether those pages (listings or other sites) still show the old facts." },
        { q: "Should we keep going until it works?", a: "First confirm that stages 1 and 2 are done. If they are and six months of records show no change, consider moving budget elsewhere, for example to listings and reviews." },
        { q: "When will we appear in AI after installing Nurevo AEO?", a: "We can't promise that. Nurevo AEO publishes what AI reads (structured data, llms.txt, crawler access) as soon as you save. What happens after that is decided by the AI providers, so check with the free AI check and your own records." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT, OpenAI, Perplexity, Google, Gemini, Search Console, Microsoft, Copilot, Bing, IndexNow, Ahrefs, TaTap, WebFX, Goodie, Addlly, Lean Labs, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
