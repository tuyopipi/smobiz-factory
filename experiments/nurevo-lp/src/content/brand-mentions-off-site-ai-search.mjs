// Content page: off-site brand mentions (citations / サイテーション) and AI
// search — which kinds of third-party pages mention a business, what the
// studies say about their link to AI visibility, how to find the outside
// sites AI uses for your own category, and legitimate ways to earn mentions
// within Japan's stealth-marketing rule and the US FTC review rule. All
// industries, small businesses first.
//
// Separate from fix-business-listings-ai-search (correcting wrong facts in
// listings), media-coverage-page-ai-search (your own press page),
// wikipedia-wikidata-ai-search (Wikipedia notability, sameAs),
// agency-reviews-testimonials-ai-search (reviews on your own site) and
// agency-ai-search-manipulation-risks (what an agency should refuse).
//
// Written 2026-12-09 17時 (JST).
//
// Outside facts and where they were read (2026-12-09):
// - Ahrefs, "Which Types of Mentions Correlate the Strongest With AI
//   Visibility? (260M AI Prompts Analyzed)", 2026-11-03: 10,000 US brands,
//   260M non-branded prompts (AI Overviews, AI Mode, ChatGPT), Spearman;
//   Reddit mentions in ranking threads 0.75, webpage mentions 0.70, domain
//   mentions 0.70, news 0.67, YouTube 0.64, TikTok 0.60; 10x webpage
//   mentions ≈ 3.7x AI mentions; ChatGPT the least dependent on off-site
//   mentions in 6 of 7 factors; brands with <500 brand searches 0.54;
//   brands never mentioned: ChatGPT 46%, AI Mode 23%, AI Overviews 18%.
//   Prompt period not stated. Ahrefs sells mention-tracking tools.
// - Search Engine Journal, sponsored post by Victorious, 2026-07-29: 175
//   brands, 5 verticals, 8 AI platforms; 96% described accurately when asked
//   by name, 89% never appeared in category-research answers; 49,391
//   citations in category-research prompts, 99.99% to third-party sites.
//   Correlation method not stated.
// - Ahrefs Japan (河原田隆徳), 2025-10-21 (updated 10-27): top 10 cited
//   domains in Japan from Brand Radar, ChatGPT/Perplexity 2025-05〜09,
//   Copilot 07〜09, AI Mode 09 only. Counts as listed in the article.
// - DigitalToday (Japanese edition), 2026-12-03: report of a Trustpilot ×
//   Seer Interactive analysis (~800,000 AI answers): median citation rate 1%
//   with no Trustpilot profile vs 75% for actively reviewed brands; the
//   article notes it is correlation. Second-hand; written as such.
// - Consumer Affairs Agency stealth marketing page: from 2023-10-01, ads
//   consumers cannot tell are ads violate the Premiums and Representations
//   Act; advertising includes what a business asks or instructs third
//   parties (influencers etc.) to post; SNS and review posts included; the
//   regulated party is the business (advertiser), not the third party.
// - FTC press release 2024-08-14: final rule (16 CFR Part 465) on consumer
//   reviews and testimonials: fake reviews, buying reviews conditioned on
//   sentiment, insider reviews without disclosure, company-controlled
//   "independent" review sites, review suppression, fake social media
//   indicators; civil penalties against knowing violators.
// Not stated: any AI company's statement on weighting mentions; Reddit's or
// Yahoo! Chiebukuro's specific self-promotion thresholds (community rules
// vary; not verified on official pages); how long new mentions take to
// reach AI answers; Japanese-language correlation figures.
//
// Nurevo facts: readme (free AI check: once a month, three questions built
// from business type and area — never the business name — put to
// Perplexity; shows whether the business was named or the site cited, and
// who appeared instead); Pro from ¥14,800 / USD 99 measures on Perplexity,
// ChatGPT once configured; llms.txt and business schema; 0.9.1 coexists with
// SEO SIMPLE PACK and VK All in One Expansion Unit.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ahrefsMentions: "https://ahrefs.com/blog/mention-types-ai-visibility/",
  victorious: "https://www.searchenginejournal.com/ai-brand-mention-study-victorious-spa/582765/",
  ahrefsJp: "https://ahrefs.com/ja/blog/brand-radar-top-10-cited-domains/",
  trustpilot: "https://www.digitaltoday.co.kr/jp/view/134749/brands-missing-from-ai-search-results-customer-reviews-drive-visibility",
  caa: "https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing/",
  ftc: "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials",
};

export default {
  slug: "brand-mentions-off-site-ai-search",
  targetQueries: [
    "brand mentions AI search",
    "how to get mentioned in AI answers",
    "off-site AEO citations",
    "ブランドメンション AI検索",
    "サイテーション LLMO",
    "AI 言及 増やす方法",
  ],
  related: ["fix-business-listings-ai-search", "media-coverage-page-ai-search", "wikipedia-wikidata-ai-search", "agency-ai-search-manipulation-risks", "measure-ai-visibility", "perplexity-citations"],
  locales: {
    ja: {
      title: "サイト外の言及とAI検索：効く場所と正当な増やし方 | Nurevo",
      description: "AIが会社名を挙げるかどうかは、自社サイトの外で名前が出ているかと強く関係するという調査があります。日本のAIが出典にする場所、業種ごとの調べ方、ステマ規制を守った増やし方をまとめました。",
      h1: "サイト外の言及（サイテーション）とAI検索：どこで名前が出ると効くのか、規則を守った増やし方",
      lead: "「（地域）で（業種）を選ぶならどこ？」のような質問にAIが会社名を挙げるかどうかは、自社サイトの出来だけでなく、ほかのサイトで名前が出ているかと強く関係する、という調査が続いています。ただしそれは相関で、言及を買ったり自作したりすれば出るという意味ではありません。やることは、①自分の業種の質問でAIが使っている外のサイトを調べ、②そこに載る事実を正しくそろえ、③業界団体・取引先・地域の報道・口コミなど、本当の関係から言及が生まれるように動くことです。人に頼んで書いてもらう投稿は、広告と分かるようにしないと2023年10月からステマ規制の対象です。",
      intro: [
        "作成日：2026年12月9日（日本時間）。調査の数字は Ahrefs（2026年11月・2025年10月）、Victorious（Search Engine Journal の協賛記事、2026年7月）、Trustpilot の分析を伝えた DigitalToday の記事（2026年12月）を、規則は消費者庁と米国連邦取引委員会（FTC）のページを、同じ日に読んで確かめました。",
        "サイト外で名前が出ても、AIの回答に必ず出る・順位が上がるということはありません。AIの回答は日々変わり、どの言及をどれだけ重く見るかはどのAIの会社も公表していません。この記事は「どこで、どんな関係から名前が出ているか」を把握し、正しい事実で言及が増えるようにするための手順です。",
      ],
      sections: [
        {
          heading: "よく読まれている記事が答えていることと、足りないこと",
          paragraphs: [
            "「ブランドメンション」「サイテーション」で上位に出る日本語・英語の記事（Ahrefs、Meltwater、Kinsta、Exploding Topics、Search Engine Journal、Writesonic、Seer Interactive など）は、言及がAIの登場と関係すること、PR・Reddit・Wikipedia・比較記事が大事なことを説明しています。一方で、次の点はほとんど書かれていません。",
          ],
          table: {
            head: ["足りない点", "この記事で書くこと"],
            rows: [
              ["数字が大手ブランドと米国中心", "日本のAIが出典にしているサイトの一覧と、小さな会社・店舗での当てはめ方"],
              ["自分の業種で、どの外のサイトが効いているかの調べ方がない", "質問の作り方、出典の記録表、種類ごとの分け方"],
              ["「Redditに投稿」「レビューを集める」で止まっている", "言及の種類ごとに、正当な増やし方としてはいけないことを表で整理"],
              ["ステマ規制・FTCの規則に触れていない", "人に頼む投稿・口コミの依頼で守ること（日本と米国）"],
              ["自社サイト側の作業がない", "WordPressで、外の言及と事実を一致させる手順"],
            ],
          },
        },
        {
          heading: "わかっている数字：言及とAIの登場の関係",
          table: {
            head: ["調査", "対象", "わかったこと"],
            rows: [
              ["Ahrefs（2026-11-03）", "米国の1万ブランド、ブランド名を含まない2.6億の質問、GoogleのAIによる概要・AIモード・ChatGPT", "AIでの登場との相関（スピアマン）は、検索上位のRedditのスレッドでの言及 0.75、ウェブページでの言及 0.70、ニュース記事 0.67、YouTube 0.64。ページでの言及が10倍の会社は、AIでの登場がおよそ3.7倍。ChatGPTは他の2つより外の言及との関係が弱く、一度も名前が出なかったブランドは ChatGPT で46%"],
              ["Victorious（Search Engine Journal の協賛記事、2026-07-29）", "5業種175ブランド、8つのAI", "名前を出して聞けば96%のブランドを正しく説明できたが、89%は「おすすめは？」型の質問の答えに一度も出なかった。その型の質問で集めた49,391件の引用のうち99.99%は第三者のサイト"],
              ["Trustpilot と Seer Interactive の分析（DigitalToday の報道、2026-12-03）", "約80万件のAIの回答（ChatGPT・Gemini・Perplexity・GoogleのAIモード）", "Trustpilot にページがないブランドの引用率の中央値は1%、口コミが活発なブランドは75%と報じられた。元の資料は確認できておらず、口コミサイト自身の分析"],
            ],
          },
          after: [
            `出典：[Ahrefs](${SRC.ahrefsMentions})、[Search Engine Journal（Victorious）](${SRC.victorious})、[DigitalToday](${SRC.trustpilot})。いずれも言及を測るツールや口コミの場を売る会社の調査で、相関であって「言及を増やせば出る」ことを示したものではありません。Ahrefs 自身も、会社の規模（指名検索の多さ）で説明できる部分があると書いています。`,
            "3つから言えるのは、①AIは会社のことを「知っている」ことと「おすすめに挙げる」ことが別で、後者は外のページに左右されやすい、②報道だけでなく、掲示板・一般のページ・動画・口コミなど幅広い言及が関係する、③AIの種類によって関係の強さが違う、という傾向までです。",
          ],
        },
        {
          heading: "日本のAIが出典にしやすい場所",
          paragraphs: [
            "日本語の質問で、AIがどのドメインを多く引用しているかを示した公開の数字は多くありません。Ahrefs の日本版の記事が、自社ツールのデータから各AIの上位10ドメインを出しています（ChatGPT・Perplexityは2025年5〜9月、Copilotは7〜9月、AIモードは9月のみ）。上位5つを抜き出します。",
          ],
          table: {
            head: ["AI", "引用の多いドメイン（上位5）"],
            rows: [
              ["ChatGPT", "Reddit、Wikipedia（英語版）、Ameba ブログ、PR TIMES、note"],
              ["GoogleのAIモード", "YouTube、Google.com、Wikipedia（日本語版）、Instagram、Amazon.co.jp"],
              ["Copilot", "Wikipedia（日本語版）、Bing.com、note、Ameba ブログ、価格.com"],
              ["Perplexity", "Yahoo!知恵袋、YouTube、Wikipedia（日本語版）、note、Ameba ブログ"],
            ],
          },
          after: [
            `出典：[Ahrefs「AI 検索エンジンの日本国内の情報源を徹底比較」](${SRC.ahrefsJp})（2025-10-21、10-27更新）。6〜10位には楽天市場、Yahoo!知恵袋、mybest、価格.com、じゃらん、楽天トラベルなども入っています。1年以上前のデータで、件数の数え方は記事に書かれていません。`,
            "地域の店や中小企業にとって大事なのは、「全体の上位」よりも「自分の業種の質問で出てくるサイト」です。飲食ならグルメサイトや地域のブログ、BtoBなら業界の比較記事や導入事例、士業なら業界団体の名簿や相談のQ&Aなど、業種ごとに顔ぶれが変わります。次の手順で、自分の業種の出典を調べます。",
          ],
        },
        {
          heading: "手順1：自分の業種で、AIが使っている外のサイトを調べる",
          list: [
            "お客様が実際にしそうな質問を10個作ります。「（地域）で（業種）のおすすめは？」「（悩み）はどこに相談すればいい？」「（業種）を選ぶときのポイントは？」など、会社名を入れない質問が中心です。",
            "ChatGPT・Perplexity・GoogleのAIモードにそれぞれ聞き、答えに出た会社名と、出典のURLを全部書き写します。日付も残します。",
            "出典のURLを、下の表の6つの種類に分けます。自社サイトの割合、自社の名前が出ているページ、競合だけが出ているページに印を付けます。",
            "競合だけが出ているページを開き、「なぜ競合は載っていて、自社は載っていないか」を1行で書きます。団体の会員だから、取材を受けたから、口コミが多いから、比較記事の調査対象に入っているから、など理由はたいてい具体的です。",
            "AIの回答は日によって変わるため、同じ質問を月に1回、同じやり方で聞き、変化を見ます。質問の決め方と記録表は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。",
          ],
          after: [
            "Nurevo AEO の無料のAIチェックは、接続したサイトについて月1回、業種と地域から作った3つの質問（会社名は入れません）を Perplexity に聞き、会社名が出たか・サイトが引用されたかと、代わりに出た会社を表示します。手順1の入り口として使えます。",
          ],
        },
        {
          heading: "言及の6つの種類と、正当な増やし方",
          table: {
            head: ["種類", "日本での例", "正当な増やし方", "してはいけないこと"],
            rows: [
              ["Q&A・掲示板", "Yahoo!知恵袋、Reddit、業界の掲示板", "社員が答えるなら所属を明かし、質問への答えとして役に立つ内容を書く。各コミュニティの規則を先に読む", "身元を隠した宣伝、複数のアカウントでの自作自演"],
              ["口コミ・レビュー", "Googleマップ、業種の予約・口コミサイト", "利用したお客様に、良い悪いを問わず感想をお願いする。悪い口コミにも事実で返信する", "高評価を条件にした謝礼、社員や家族の口コミを関係を隠して載せる、悪い口コミを脅して消させる"],
              ["比較・ランキング記事", "mybest、価格.com、業界の比較メディア", "掲載基準を確かめ、正確な資料（料金・仕様・対応地域）を提供する。誤りは根拠を付けて訂正を依頼する", "お金を払った掲載を、独立した評価のように見せる"],
              ["団体・取引先・自治体", "業界団体の会員名簿、取引先の導入事例、自治体の事業者一覧、認証機関の登録一覧", "加入・認証・取引の事実があるところに、正しい名前と事業内容で載せてもらう", "実際の関係がない団体名やロゴを自社サイトに並べる"],
              ["報道・ブログ・note", "地域紙、業界紙、note、Ameba ブログ", "取材に応じられる事実（数字・事例・調査）を用意する。依頼して書いてもらう記事は「PR」「広告」と明示してもらう", "記事広告を取材記事のように見せる"],
              ["動画・SNS", "YouTube、Instagram", "手順や事例を自分のアカウントで公開する。紹介を依頼するなら広告表示を付けてもらう", "依頼した紹介を、個人の感想のように見せる"],
            ],
          },
          after: [
            "どの種類でも、言及の「量」より、会社名・所在地・事業内容が正しく、自社サイトと一致していることが先です。間違った情報が載っている掲載先の直し方は[掲載先の情報を直す手順](/guide/fix-business-listings-ai-search)にまとめています。",
          ],
        },
        {
          heading: "手順2：言及に載る事実を1枚にまとめる",
          paragraphs: [
            "取材を受けるとき、団体に登録するとき、比較サイトに資料を出すときに、毎回違う書き方をすると、AIには別の会社や古い情報に見えます。正式な会社名（よみ・英語表記）、ブランド名、所在地、電話、事業内容の1文、対応地域、料金の考え方、主な実績（出典つき）、問い合わせ先を1枚にまとめ、外に出すときはこの1枚から写します。",
            "数字（「導入○社」「満足度○%」）を外に出すなら、いつ・何を数えたかを一緒に書きます。外のページに数字だけが残ると、時間がたって事実と食い違い、AIがその古い数字を使い続けることがあります。",
          ],
        },
        {
          heading: "手順3：小さな会社でもできる、関係から生まれる言及",
          list: [
            "業界団体・商工会・認証：加入している団体の会員ページに、正しい名前・URL・事業内容で載っているか確かめ、古ければ更新を依頼します。",
            "取引先・仕入れ先：お互いの導入事例・取扱店一覧・協力会社のページに、実際の取引の範囲で載せ合います。",
            "地域の報道：新しいサービス、地域の調査、イベントなど、記者が書ける事実ができたら、地域紙や自治体の広報に知らせます。プレスリリースの書き方は[プレスリリースのAI検索対策](/guide/agency-press-release-ai-search)を参考にしてください。",
            "口コミ：サービスを終えたお客様に、条件を付けずに感想をお願いする仕組み（お礼のメールに口コミのページへのリンク）を作ります。",
            "専門家としての発信：業界の質問に答える記事やQ&Aを、自社のサイトとnoteなどの外の場の両方で、名前を出して書きます。",
            "比較記事への資料提供：自社の業種の比較記事を探し、掲載基準を読んだうえで、料金・仕様の正確な資料を送ります。掲載料を求められたら、広告として表示されるかを確かめます。",
          ],
        },
        {
          heading: "守るべき決まり：ステマ規制と、米国の口コミの規則",
          paragraphs: [
            `日本では2023年10月1日から、広告であることが一般の消費者にわからない広告は景品表示法の違反になりました。消費者庁は、企業がインフルエンサーなどの第三者に依頼・指示して投稿させるものも広告に含まれ、SNSや口コミの投稿も対象で、規制されるのは依頼した事業者（広告主）だと説明しています（[消費者庁](${SRC.caa})）。「AIに拾われるように知恵袋やブログに書いてもらう」依頼は、広告と分かる表示がなければこれに当たるおそれがあります。`,
            `米国では、連邦取引委員会（FTC）が2024年8月14日に、偽の口コミ、評価の内容を条件にした謝礼、関係を明かさない社員の口コミ、自社が運営するのに独立をうたうレビューサイト、悪い口コミの抑え込み、偽のフォロワー数などを禁じる規則を発表しました（[FTC](${SRC.ftc})）。海外のお客様向けに英語のサイトを持つ会社は、こちらも確かめてください。`,
            "掲示板やQ&Aサイトには、それぞれ独自の宣伝の規則があります。投稿の前に、そのコミュニティの規則を必ず読んでください。人に頼んで言及を増やす依頼を受けたときの判断は[AI検索の不正な手法を頼まれたら](/guide/agency-ai-search-manipulation-risks)にあります。",
          ],
        },
        {
          heading: "WordPressでやること：外の言及と自社サイトをつなぐ",
          list: [
            "会社概要のページに、手順2の1枚と同じ事実を本文で書きます。外のページと表記が違う箇所は、どちらかに合わせます。",
            "加入している団体・認証・受賞を、名前・登録番号・年と、確かめられるページへのリンク付きで会社概要に書きます。",
            "取引先の事例・取材の記事・団体の会員ページなど、自社が載っている外のページを一覧にします。報道の一覧の作り方は[メディア掲載ページの作り方](/guide/media-coverage-page-ai-search)にあります。",
            "会社の構造化データ（Organization や LocalBusiness）の sameAs に、自社が管理する公式アカウント（SNS、Googleビジネスプロフィールなど）のURLを入れます。第三者の記事は sameAs ではなく本文のリンクで示します。",
            "Nurevo AEO を入れると、会社の構造化データと llms.txt を自動で作ります。Yoast SEO・Rank Math・All in One SEO・Slim SEO があればその出力に合わせ、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit とも重複せずに使えます。",
          ],
        },
        {
          heading: "確かめ方",
          list: [
            "手順1の質問を月1回聞き、①会社名が出た回数、②自社に触れている外のページの数、③競合だけが出ているページの数を記録します。",
            "新しい言及（団体ページへの掲載、取材記事など）ができた月を記録表に書き、その後の変化と並べます。ただし変化の理由は1つに決められません。",
            "Googleアナリティクス4の参照元で、外のページからの流入と、AIのサービスからの流入を見ます。",
            "Nurevo AEO の無料のAIチェック（月1回、Perplexity）で、代わりに出た会社の顔ぶれの変化を見ます。継続して測る Pro（月14,800円〜）も現在は Perplexity で測っています（ChatGPTは設定され次第）。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "会社名を入れない質問を10個作り、3つのAIの答えと出典を記録した",
            "出典を6つの種類に分け、競合だけが載っているページに理由を書いた",
            "外に出す事実を1枚にまとめ、数字には時点と数え方を付けた",
            "団体・認証・取引先のページの掲載内容を確かめ、古いものの更新を依頼した",
            "口コミのお願いに、評価の内容を条件にした謝礼を付けていない",
            "依頼した投稿・記事・紹介に「広告」「PR」の表示を付けてもらった",
            "掲示板・Q&Aで社員が答えるときは所属を明かしている",
            "会社概要に団体・認証・受賞を確かめられる形で書いた",
            "sameAs に自社が管理する公式アカウントだけを入れた",
            "月1回、同じ質問で記録を続けている",
          ],
        },
      ],
      faqs: [
        { q: "サイト外の言及（サイテーション）とは何ですか？", a: "自社サイト以外のページで、会社名やブランド名が書かれていることです。リンクがなくても言及に数えます。口コミ、掲示板、比較記事、報道、団体の名簿、取引先の事例などがあります。" },
        { q: "言及を増やせば、ChatGPTに出るようになりますか？", a: "必ずとは言えません。言及の多さとAIでの登場には強い相関があるという調査がありますが、会社の規模など別の理由も含まれます。Ahrefs の調査では、ChatGPTは他のAIより外の言及との関係が弱く出ています。" },
        { q: "被リンクと言及は、どちらが大事ですか？", a: "どちらか一方とは言えません。調査ではリンクのない言及も含めて相関が見られます。いずれにしても、関係のないサイトからリンクや言及を買うことは、検索エンジンの規則や広告の規制に反するおそれがあります。" },
        { q: "知恵袋やRedditに自分で書き込んでもいいですか？", a: "所属を明かし、質問への答えとして役に立つ内容なら書けます。身元を隠した宣伝や複数のアカウントでの自作自演は、各サイトの規則に反し、人に頼んだ場合はステマ規制の対象になるおそれがあります。" },
        { q: "お客様に口コミをお願いしてもいいですか？", a: "お願いすること自体は問題ありません。高評価を条件にした謝礼、社員や家族の口コミを関係を隠して載せること、悪い口コミを消させることは避けてください。米国ではFTCの規則で禁じられています。" },
        { q: "比較サイトに有料で載るのは意味がありますか？", a: "広告として表示されるなら問題はありませんが、独立した評価として扱われるとは限りません。お金を払った掲載を独立した評価のように見せると、ステマ規制に当たるおそれがあります。" },
        { q: "小さな店でも、言及は増やせますか？", a: "増やせます。商工会や業界団体の会員ページ、取引先の取扱店一覧、地域紙、口コミなど、実際の関係から生まれる言及は、規模に関係なく作れます。まず、今どこに載っていて、内容が正しいかを確かめることから始めてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトの事実を読めるか確認",
        body: "外の言及と並んでAIが読むのは、自社サイトの事実です。登録不要の無料チェックで、会社の構造化データ、llms.txt、AI検索のクローラーの許可の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Ahrefs、Victorious、Search Engine Journal、Trustpilot、Seer Interactive、DigitalToday、Meltwater、Kinsta、Exploding Topics、Writesonic、Reddit、Yahoo!知恵袋、Wikipedia、Ameba、PR TIMES、note、mybest、価格.com、YouTube、Instagram、Amazon、Google、Googleアナリティクス、ChatGPT、OpenAI、Copilot、Microsoft、Bing、Gemini、Perplexity、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressおよび各製品名・サービス名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの団体・企業と提携・協賛関係にありません。",
    },
    en: {
      title: "Off-Site Brand Mentions and AI Search: Where and How | Nurevo",
      description: "Studies link AI naming a business to mentions on other sites. Where AI finds them, how to research your category, and how to earn mentions within ad-disclosure rules.",
      h1: "Off-Site Brand Mentions and AI Search: Which Mentions Matter, and How to Earn Them Within the Rules",
      lead: "Whether an AI names your business when someone asks \"who's the best (service) in (area)?\" depends not only on your own site but, according to a growing set of studies, on whether other sites mention you. That is a correlation, not a sign that you can buy or manufacture your way in. The work is: (1) find which outside sites AI uses for questions in your own category, (2) make sure the facts on them are correct, and (3) earn mentions through real relationships — trade associations, partners, local press, customer reviews. Mentions you ask or pay others to post must be disclosed as ads, under both the US FTC's review rule and Japan's stealth-marketing rule.",
      intro: [
        "Written 2026-12-09 (JST). The figures come from Ahrefs (November 2026 and October 2025), Victorious (a sponsored post on Search Engine Journal, July 2026) and a DigitalToday report of a Trustpilot analysis (December 2026); the rules come from the US Federal Trade Commission (FTC) and Japan's Consumer Affairs Agency. All were read on the same day.",
        "Being mentioned elsewhere does not guarantee that AI will name you or rank you higher. AI answers change from day to day, and no AI company publishes how much weight it gives to mentions. This guide is about knowing where and through which relationships you are mentioned, and helping accurate mentions grow.",
      ],
      sections: [
        {
          heading: "What the top-ranking guides cover, and what they leave out",
          paragraphs: [
            "The guides that rank for \"brand mentions\" and \"citations\" in English and Japanese (Ahrefs, Meltwater, Kinsta, Exploding Topics, Search Engine Journal, Writesonic, Seer Interactive and others) explain that mentions correlate with AI visibility and that PR, Reddit, Wikipedia and comparison articles matter. Most of them leave out the following.",
          ],
          table: {
            head: ["What's missing", "What this guide adds"],
            rows: [
              ["The data is about large, mostly US brands", "Which sites AI cites in Japan, and how a small business or local shop applies the findings"],
              ["No way to find which outside sites matter in your own category", "How to write the questions, a source log, and how to sort sources by type"],
              ["Advice stops at \"post on Reddit\" or \"get reviews\"", "A table of legitimate ways to earn each type of mention, and what not to do"],
              ["No mention of the FTC rule or ad-disclosure law", "What to observe when you ask others to post or review (US and Japan)"],
              ["Nothing on your own site", "WordPress steps to keep your site consistent with outside mentions"],
            ],
          },
        },
        {
          heading: "What the numbers say about mentions and AI visibility",
          table: {
            head: ["Study", "Scope", "Findings"],
            rows: [
              ["Ahrefs (2026-11-03)", "10,000 US brands; 260M non-branded prompts; Google AI Overviews, AI Mode, ChatGPT", "Spearman correlation with AI visibility: Reddit mentions in ranking threads 0.75, webpage mentions 0.70, news articles 0.67, YouTube 0.64. Brands with 10x the webpage mentions got about 3.7x the AI mentions. ChatGPT was the least tied to off-site mentions; 46% of brands were never named by ChatGPT"],
              ["Victorious (sponsored post on Search Engine Journal, 2026-07-29)", "175 brands in 5 verticals; 8 AI platforms", "Asked by name, AI described 96% of brands accurately, but 89% never appeared in answers to category-research questions. Of 49,391 citations in those answers, 99.99% went to third-party sites"],
              ["Trustpilot and Seer Interactive analysis (reported by DigitalToday, 2026-12-03)", "About 800,000 AI answers (ChatGPT, Gemini, Perplexity, Google AI Mode)", "Reported median citation rate of 1% for brands with no Trustpilot profile vs 75% for brands with active reviews. We could not check the original report, and it is a review platform's own analysis"],
            ],
          },
          after: [
            `Sources: [Ahrefs](${SRC.ahrefsMentions}), [Search Engine Journal (Victorious)](${SRC.victorious}), [DigitalToday](${SRC.trustpilot}). Each comes from a company that sells mention tracking or review services, and each is a correlation, not proof that more mentions cause more AI visibility. Ahrefs itself notes that brand size (branded search demand) explains part of the link.`,
            "What the three support: (1) AI \"knowing\" a business and AI \"recommending\" it are different, and the second depends more on outside pages; (2) a broad mix of mentions matters — forums, ordinary web pages, video and reviews, not only news; (3) the strength of the link differs from one AI to another.",
          ],
        },
        {
          heading: "Where AI finds sources in Japan",
          paragraphs: [
            "Few public figures show which domains AI cites for Japanese-language questions. Ahrefs' Japanese blog published the top 10 cited domains per AI from its own tool's data (ChatGPT and Perplexity May–September 2025, Copilot July–September, AI Mode September only). Here are the top five for each.",
          ],
          table: {
            head: ["AI", "Most-cited domains (top 5)"],
            rows: [
              ["ChatGPT", "Reddit, Wikipedia (English), Ameba Blog, PR TIMES, note"],
              ["Google AI Mode", "YouTube, Google.com, Wikipedia (Japanese), Instagram, Amazon.co.jp"],
              ["Copilot", "Wikipedia (Japanese), Bing.com, note, Ameba Blog, Kakaku.com"],
              ["Perplexity", "Yahoo! Chiebukuro (Q&A), YouTube, Wikipedia (Japanese), note, Ameba Blog"],
            ],
          },
          after: [
            `Source: [Ahrefs Japan, top 10 cited domains by AI search engine](${SRC.ahrefsJp}) (2025-10-21, updated 10-27). Places 6–10 include Rakuten, Yahoo! Chiebukuro, mybest, Kakaku.com, Jalan and Rakuten Travel. The data is more than a year old, and the article does not explain how the counts were made.`,
            "For a local shop or small company, the list that matters is not the overall top but the sites that appear for questions in your own category: restaurant guides and local blogs for restaurants, industry comparison articles and case studies for B2B, association directories and advice Q&A for professional firms. The step below shows how to find yours, wherever you operate.",
          ],
        },
        {
          heading: "Step 1: Find the outside sites AI uses in your category",
          list: [
            "Write ten questions a customer would actually ask: \"best (service) in (area)\", \"who should I ask about (problem)\", \"what to look for when choosing a (service)\". Mostly questions without your business name.",
            "Ask each in ChatGPT, Perplexity and Google AI Mode. Copy down every business named and every source URL, with the date.",
            "Sort the source URLs into the six types in the table below. Mark your own site's share, pages that mention you, and pages that mention only competitors.",
            "Open each page that mentions only competitors and write one line on why they are there and you are not: membership of an association, a press interview, more reviews, inclusion in a comparison test. The reason is usually concrete.",
            "AI answers vary from day to day, so ask the same questions once a month in the same way and watch the trend. The question set and log are described in [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
          after: [
            "Nurevo AEO's free AI check asks Perplexity three questions built from your business type and area (never your business name) once a month for each connected site, and shows whether you were named or your site cited, and who appeared instead. It is a starting point for step 1.",
          ],
        },
        {
          heading: "Six types of mention, and legitimate ways to earn them",
          table: {
            head: ["Type", "Examples", "Legitimate ways", "Don't"],
            rows: [
              ["Q&A and forums", "Reddit, Yahoo! Chiebukuro, industry forums", "If staff answer, say who they work for and give a genuinely useful answer. Read each community's rules first", "Hidden promotion; multiple accounts talking up the business"],
              ["Reviews", "Google Maps, booking and review sites for your trade", "Ask every customer for feedback, good or bad. Reply to negative reviews with facts", "Rewards conditioned on positive reviews; staff or family reviews without disclosure; pressuring people to remove bad reviews"],
              ["Comparison and \"best of\" articles", "Industry comparison sites, review roundups", "Check the inclusion criteria and supply accurate pricing, specs and service areas. Ask for corrections with evidence", "Presenting a paid placement as an independent rating"],
              ["Associations, partners, public bodies", "Trade association directories, partner case studies, local government business lists, certification registers", "Make sure you are listed with the right name and description wherever a real membership, certification or business relationship exists", "Showing names or logos of bodies you have no real relationship with"],
              ["Press, blogs, note", "Local papers, trade press, blogs", "Have reportable facts ready (figures, cases, surveys). Ask that commissioned pieces be labelled \"ad\" or \"sponsored\"", "Passing off advertorials as editorial coverage"],
              ["Video and social", "YouTube, Instagram", "Publish how-tos and cases on your own channels. If you ask creators to feature you, have them disclose it", "Presenting a commissioned feature as a personal opinion"],
            ],
          },
          after: [
            "Whatever the type, accuracy comes before volume: your name, address and description should be correct and match your own site. For fixing wrong facts on listings, see [how to fix business listings for AI search](/guide/fix-business-listings-ai-search).",
          ],
        },
        {
          heading: "Step 2: Put the facts you share on one sheet",
          paragraphs: [
            "If you describe the business differently for every interview, directory and comparison site, AI may read it as a different company or as outdated information. Put your legal name (and any other-language spelling), brand name, address, phone, one-sentence description, service area, how you price, key achievements (with sources) and contact on one sheet, and copy from that sheet every time you share facts outside.",
            "When you share figures (\"used by X companies\", \"Y% satisfaction\"), give the date and what was counted. A bare number left on someone else's page drifts out of date, and AI may keep repeating it.",
          ],
        },
        {
          heading: "Step 3: Mentions a small business can earn through real relationships",
          list: [
            "Associations, chambers of commerce, certifications: check that each member page lists your correct name, URL and description, and ask for updates where it is out of date.",
            "Customers and suppliers: list each other on case-study, stockist or partner pages, within the scope of the real relationship.",
            "Local press: when you have something a reporter can write about — a new service, local data, an event — tell local papers and local government newsletters. See [press releases for AI search](/guide/agency-press-release-ai-search).",
            "Reviews: build a routine that asks every finished customer for feedback without conditions, such as a link to your review page in the thank-you email.",
            "Expert answers: write answers to common questions in your field, under your own name, both on your site and on outside platforms.",
            "Comparison articles: find the ones for your category, read their inclusion criteria, and send accurate pricing and specs. If they ask for a fee, check whether the placement will be labelled as an ad.",
          ],
        },
        {
          heading: "The rules: the FTC review rule and Japan's stealth-marketing rule",
          paragraphs: [
            `In the US, the FTC announced on 14 August 2024 a final rule banning fake reviews and testimonials, rewards conditioned on a review's sentiment, undisclosed insider reviews, company-controlled review sites presented as independent, review suppression through threats or intimidation, and fake social media indicators such as bought followers ([FTC](${SRC.ftc})). It allows civil penalties against knowing violators.`,
            `In Japan, since 1 October 2023, ads that consumers cannot recognise as ads violate the Act against Unjustifiable Premiums and Misleading Representations. The Consumer Affairs Agency says this includes posts a business asks or instructs third parties such as influencers to make, covers social media and review posts, and that the business (the advertiser), not the third party, is the one regulated ([Consumer Affairs Agency, in Japanese](${SRC.caa})). Asking people to post about you on Q&A sites or blogs \"so AI picks it up\" can fall under this unless the posts are labelled as ads.`,
            "Forums and Q&A sites also have their own rules on promotion; read them before posting. Check the equivalent rules wherever you operate. For agencies deciding whether to take on such requests, see [when clients ask for AI search manipulation](/guide/agency-ai-search-manipulation-risks).",
          ],
        },
        {
          heading: "On WordPress: connect outside mentions to your own site",
          list: [
            "Write the same facts as your step 2 sheet in the text of your About page. Where an outside page spells things differently, align one with the other.",
            "List associations, certifications and awards on the About page with name, registration number and year, and a link to a page where each can be checked.",
            "List outside pages that feature you: partner case studies, press articles, association member pages. For press, see [how to build a press coverage page](/guide/media-coverage-page-ai-search).",
            "In your organization structured data (Organization or LocalBusiness), put the URLs of official accounts you control (social profiles, your Google Business Profile) in sameAs. Point to third-party articles with ordinary links in the text, not sameAs.",
            "Nurevo AEO generates your business structured data and llms.txt automatically. It follows Yoast SEO, Rank Math, All in One SEO or Slim SEO if one is installed, and from 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.",
          ],
        },
        {
          heading: "How to check progress",
          list: [
            "Ask the step 1 questions once a month and record (1) how often you are named, (2) how many outside pages mention you, (3) how many pages mention only competitors.",
            "Note the month each new mention appeared (an association listing, a press piece) next to the results. A change can rarely be put down to one cause.",
            "In Google Analytics 4, look at referrals from outside pages and from AI services.",
            "Use Nurevo AEO's free AI check (monthly, Perplexity) to watch how the list of businesses named instead of you changes. Pro (from USD 99/month), which measures continuously, also uses Perplexity today (ChatGPT once configured).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Wrote ten questions without your business name and logged answers and sources from three AIs",
            "Sorted sources into the six types and noted why competitors appear where you don't",
            "Put the facts you share on one sheet, with dates and definitions for any figures",
            "Checked association, certification and partner listings and asked for outdated ones to be fixed",
            "Review requests carry no reward conditioned on a positive rating",
            "Commissioned posts, articles and features are labelled as ads or sponsored",
            "Staff answering on forums or Q&A sites disclose who they work for",
            "Associations, certifications and awards are listed on the About page in a checkable form",
            "sameAs contains only official accounts you control",
            "The same questions are logged every month",
          ],
        },
      ],
      faqs: [
        { q: "What is an off-site brand mention?", a: "Your business or brand name appearing on a page that is not your own site, with or without a link. Reviews, forum posts, comparison articles, press, association directories and partner case studies all count." },
        { q: "Will more mentions get us into ChatGPT's answers?", a: "Not necessarily. Studies find a strong correlation between mentions and AI visibility, but it also reflects other things such as company size. In Ahrefs' study, ChatGPT was less tied to off-site mentions than Google's AI features." },
        { q: "Which matters more, backlinks or mentions?", a: "Neither alone. The studies find correlation with mentions even without links. Either way, buying links or mentions from unrelated sites can break search engine rules and advertising law." },
        { q: "Can we post on Reddit or Q&A sites ourselves?", a: "Yes, if you disclose who you are and give a useful answer to the question. Hidden promotion or multiple accounts break most communities' rules, and commissioning such posts can breach ad-disclosure law." },
        { q: "Can we ask customers for reviews?", a: "Yes. Avoid rewards conditioned on a positive review, undisclosed reviews from staff or family, and pressuring people to remove bad reviews. In the US these are banned by the FTC's rule." },
        { q: "Is it worth paying to be listed on a comparison site?", a: "It is fine if it is shown as an ad, but it may not be treated as an independent rating. Presenting a paid placement as independent can breach ad-disclosure rules." },
        { q: "Can a small shop really earn mentions?", a: "Yes. Member pages of local business associations, suppliers' stockist lists, local papers and reviews come from real relationships, whatever your size. Start by checking where you already appear and whether it is correct." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your site's facts",
        body: "Alongside outside mentions, AI reads the facts on your own site. A free check with no sign-up shows the state of your business structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Ahrefs, Victorious, Search Engine Journal, Trustpilot, Seer Interactive, DigitalToday, Meltwater, Kinsta, Exploding Topics, Writesonic, Reddit, Yahoo! Chiebukuro, Wikipedia, Ameba, PR TIMES, note, mybest, Kakaku.com, YouTube, Instagram, Amazon, Google, Google Analytics, ChatGPT, OpenAI, Copilot, Microsoft, Bing, Gemini, Perplexity, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WordPress and their product and service names are trademarks of their respective owners. Nurevo is not affiliated with these organizations.",
    },
  },
};
