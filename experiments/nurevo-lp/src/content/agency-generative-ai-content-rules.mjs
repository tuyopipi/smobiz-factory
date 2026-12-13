// Content page: for web agencies / SEO firms / WordPress care companies that
// use generative AI to write articles and pages for clients. Answers "is AI
// written content bad for SEO / AI search?" from the agency's side and turns
// it into a working rule set: where AI may be used, the review stages, what
// to fact-check (including title, meta description, structured data, alt),
// bylines in WordPress, disclosure, images, copyright, contract wording and
// a monthly check.
//
// Written 2026-12-13 (JST). Product facts come from the plugin itself
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary):
// - nurevo-webmcp.php (~6633-6668): on single posts (when no SEO plugin
//   publishes the article node) Nurevo publishes BlogPosting with
//   author = Person, name = the WordPress post author's display_name;
//   description = the excerpt, or the first 40 words of the post body when
//   there is no excerpt; datePublished / dateModified from WordPress.
// - readme 0.9.1: WebSite, WebPage, Article and breadcrumbs stay as the SEO
//   plugin publishes them (Yoast, Rank Math, AIOSEO, Slim SEO, SEO SIMPLE
//   PACK, VK ExUnit).
// - llms.txt: 30 most recently modified published posts/pages, per-page
//   "leave out of llms.txt" setting.
// - Nurevo does not write or rewrite articles.
// Outside facts (read 2026-12-13 unless noted):
// - Google 「ウェブサイトで生成 AI によるコンテンツを使用するための Google 検索の
//   ガイダンス」 (ja, last updated 2026-12-08): mass-generating pages without
//   adding value may violate the scaled content abuse policy; models predict
//   likely word sequences rather than retrieve facts; manually fact-check
//   before publishing; title, meta description, structured data, image alt
//   are included; give context on how content was created / automation;
//   consider image metadata; Merchant Center: AI images need IPTC
//   DigitalSourceType TrainedAlgorithmicMedia, AI product titles/descriptions
//   must be labelled; QRG 4.6.5/4.6.6 do not directly affect ranking.
//   The English version could not be read in this run.
// - Google "Creating helpful, reliable, people-first content": explain how
//   content was made, including automation / AI (read 2026-11-16 for
//   agency-content-refresh-service; could not be re-read in this run).
// - Search Engine Land (2025-04-09, mod. 2026-01-02): January 2025 QRG,
//   Lowest for MC "auto or AI generated" with little effort, originality,
//   added value; 4.6.7 paraphrased content signs.
// - Ahrefs (2026-03-24, mod. 2026-08-21): 100,000 keywords, top 20 pages,
//   own AI detector: pure human 13.5%, human+AI 81.9%, pure AI 4.6%.
// - 文化審議会著作権分科会法制度小委員会「AIと著作権に関する考え方について」
//   (2024-03-15): p.6 responsibility lies with the person using AI as a tool;
//   pp.16-17 infringement by generation/use is considered via 類似性・依拠性.
// Not read in this run: Google spam policies (en/ja), creating-helpful-content
// (re-read), 2023 Google blog post on AI content. Their wording is not quoted.
// Top-ranking articles read 2026-12-13: マネーフォワード (2026-02-06),
// AX (2026-08-18), AIsmiley (2026-12-02 updated), JAPAN AI (2026-11-27),
// GMO AIかんたん集客 (2026-11-27 updated), マイナビ TECH+ (2026-05-22) /
// Ahrefs, WebFX (2026-08-25), SEO.com (2026-11-05), Search Engine Land x3,
// Rahul Sharma Substack (2026-06-15), Mangools (2026-09-23).
// Agencies join as referral partners only (see scripts/check-static.mjs).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  genAiJa: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=ja",
  genAiEn: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
  helpfulJa: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=ja",
  helpfulEn: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  spamJa: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja",
  spamEn: "https://developers.google.com/search/docs/essentials/spam-policies",
  merchant: "https://support.google.com/merchants/answer/14743464",
  selQrg: "https://searchengineland.com/google-quality-raters-content-ai-generated-lowest-quality-454161",
  ahrefs: "https://www.ahrefs.com/blog/ai-content-is-not-bad-for-seo",
  bunka: "https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/hoseido/r05_07/pdf/94021801_03.pdf",
};

export default {
  slug: "agency-generative-ai-content-rules",
  targetQueries: [
    "生成AI 記事作成 制作会社 ルール",
    "AIで書いた記事 SEO AI検索 評価",
    "生成AI コンテンツ Google ガイダンス 確認",
    "AI generated content agency policy SEO",
    "is AI written content bad for AI search",
    "AI content review workflow for client websites",
  ],
  related: ["agency-content-refresh-service", "blog-articles-ai-citations", "agency-ai-search-manipulation-risks", "agency-regulated-industry-clients-ai-search", "person-profile-page-ai-search"],
  locales: {
    ja: {
      title: "生成AIで記事を作る制作会社のルール：確認の工程と契約 | Nurevo",
      description: "生成AIで書いた記事はAI検索で不利になるのか。Googleの生成AIガイダンスに沿って、制作会社がお客様の記事を作るときの使ってよい範囲・事実確認の工程・著者の表示・画像・著作権・契約の書き方をまとめます。",
      h1: "生成AIでお客様の記事を作るときの、制作会社のルールと確認の工程",
      lead: "生成AIで書いたこと自体で、検索やAI検索から外されるわけではありません。Googleが問題にしているのは、価値を足さずに大量のページを作ることと、確かめていない誤りです。制作会社が決めておくべきなのは「どこまでAIに任せるか」「誰が何を確かめてから公開するか」「お客様に何を伝え、何を承認してもらうか」の3つで、この記事はそれを社内ルールと契約の文に落とします。",
      intro: [
        "作成日：2026年12月13日（JST）。対象は、お客様のWordPressサイトの記事や固定ページを作っている制作会社・SEO会社・WordPress保守会社です。記事1本の書き方は[AIに引用される記事の書き方](/guide/blog-articles-ai-citations)、既存記事の見直しを売る方法は[既存記事の見直しを月額サービスにする方法](/guide/agency-content-refresh-service)にあります。この記事は、その前提になる「生成AIを使って作るときの決まりごと」に絞っています。",
        "AIの回答は同じ質問でも日や回によって変わります。ここで書くルールは、誤りのない記事を出し続けるためのもので、AIへの表示や引用を保証するものではありません。",
      ],
      sections: [
        {
          heading: "まず結論：AIを使うかどうかより、何を確かめたか",
          paragraphs: [
            "Googleの「ウェブサイトで生成 AI によるコンテンツを使用するための Google 検索のガイダンス」（2026年12月8日更新）は、生成AIで「ユーザーにとっての価値を付加することなく大量のページを生成」すると、スパムに関するポリシーの「大量生成されたコンテンツの不正使用」に当たるおそれがあると書いています。同じページは、生成モデルは事実を取り出すのではなく、ありそうな単語の並びを予測するものだと説明し、公開前に正確さを手で確かめることを求めています（[Google 検索セントラル](" + SRC.genAiJa + ")）。",
            "つまり、制作会社が守るべき線は「AIを使ったか」ではなく、「1本ごとに価値を足したか」「事実を人が確かめたか」です。Ahrefsは10万キーワードの上位20ページを自社のAI判定ツールで分けた結果、人だけで書いたページは13.5%、人とAIの両方が81.9%、AIだけが4.6%だったと公表しています（[Ahrefs](" + SRC.ahrefs + ")、2026年8月21日更新）。判定ツールの精度には限界がありますが、AIを使った記事が上位にあることは珍しくありません。",
          ],
        },
        {
          heading: "上位の記事で分かったこと・足りなかったこと",
          paragraphs: [
            "「生成AI 記事作成 SEO」「AI generated content SEO」などで上位に出る日本語6本・英語8本を2026年12月13日に読みました。Googleの見解、ハルシネーションの注意、ツールの紹介、書く手順はどの記事にもあります。一方で、制作会社がお客様のサイトで回すときに必要な次の点は、ほぼ抜けていました。",
          ],
          table: {
            head: ["抜けていた点", "上位記事の状況"],
            rows: [
              ["お客様との契約・承認の手順", "日本語・英語とも見当たらず。Search Engine Landの運用の記事が社内の承認を扱うのみ"],
              ["AIを使ったことの伝え方", "日本語6本では扱いなし。英語はWebFX・Mangoolsが1問か例文1つで触れる程度"],
              ["title・メタディスクリプション・構造化データ・altの確認", "本文の事実確認だけを書く記事がほとんど。Googleのガイダンスはこれらも確認の対象にしている"],
              ["WordPressで著者がどう出るか", "どの記事にもない"],
              ["著作権", "日本語はAX・AIsmileyが文化庁のページへ案内。英語では具体的な扱いなし"],
              ["数字の出典", "「制作時間30〜50%削減」など出典のない数字や、ツール会社自身の事例が多い。AI判定を通すことを目的にする記事もある"],
            ],
            caption: "記事ごとの良し悪しではなく、制作会社の運用に必要な情報が抜けやすいという傾向です。",
          },
        },
        {
          heading: "AIに任せてよい作業・人が持つ作業",
          table: {
            head: ["工程", "AIに任せてよい", "人が持つ（任せない）"],
            rows: [
              ["質問の洗い出し", "お客様の業種で聞かれそうな質問の候補出し", "どの質問に答えるかの決定（お客様の事業に合うか）"],
              ["構成", "見出し案、比較表の枠", "答えの順番、載せない話題の判断"],
              ["下書き", "一般的な説明、言い回しの案", "料金・制度・営業時間・資格・実績などお客様固有の事実"],
              ["一次情報", "—", "お客様への取材、写真、事例、数字（AIに作らせない）"],
              ["事実確認", "出典の候補を探す補助", "出典を開いて読み、合っているかを決める"],
              ["メタ情報", "titleとメタディスクリプションの案", "本文と合っているかの確認、構造化データの中身の確認"],
              ["公開", "—", "お客様の承認、公開ボタン"],
            ],
            caption: "「AIに任せてよい」の列も、出てきたものは必ず人が読みます。",
          },
          after: [
            "線を引く基準は、間違えたときにお客様の事業に害が出るかどうかです。料金や診療内容、法律の扱いを誤った記事は、AIの回答を通じて誤りが広がるおそれがあります。医療・士業・金融などのお客様の場合は、[規制のある業種のお客様のAI検索対策](/guide/agency-regulated-industry-clients-ai-search)の確認も重ねてください。",
          ],
        },
        {
          heading: "公開までの7つの工程",
          list: [
            "質問を1つに決める：記事が答える質問を1文で書き、お客様に確認する。同じ質問に答える既存記事がないかも見る（重複を作らない）。",
            "お客様から一次情報を集める：料金・手順・事例・写真・よくある相談など、AIが知らない事実を先に集める。ここがないなら、記事を書く前にお客様と話す。",
            "下書きを作る：AIに渡すのは、集めた一次情報と、答える質問。お客様の個人情報や未公開の情報を入れてよいかは、使うAIの利用条件とお客様の了解で決める。",
            "事実を確かめる：数字・固有名詞・制度・日付ごとに出典を開いて照らし合わせ、確認表に「出典URL・確認日・確認者」を残す。出典が見つからない文は消す。",
            "メタ情報を確かめる：title、メタディスクリプション、構造化データ、画像の代替テキストも確認の対象にする（Googleのガイダンスが明記している）。",
            "お客様の承認を取る：事実の部分に印を付けて送り、承認の記録（日付と担当者）を残す。",
            "公開後に確かめる：表示された記事、構造化データ、/llms.txt の一覧を開いて確かめ、月次の記録に載せる。",
          ],
          after: [
            "工程4の確認表は、そのまま月次報告や引き継ぎの資料になります。事実の確認に時間がかかる記事ほど、見積もりの工数も増やしておきます（[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)）。",
          ],
        },
        {
          heading: "数を増やす依頼は、本数ではなく質問で受ける",
          paragraphs: [
            "「AIで毎月50本書いてほしい」という依頼は、生成AIの普及でよく聞くようになりました。本数を約束すると、1本ごとの価値が薄くなりがちです。Googleの品質評価ガイドラインは2025年1月の改訂で、ほとんど手間・独自性・付加価値がない「自動またはAIで生成された」メインコンテンツを最低の評価に当たるものとして挙げたと報じられています（[Search Engine Land](" + SRC.selQrg + ")）。評価者のガイドラインは順位に直接影響しないとGoogle自身が説明していますが、何を低品質と見るかの目安にはなります。",
            "依頼は「お客様のお客様が実際に聞く質問の数」で受け、質問ごとに一次情報があるかを確かめてから本数を決めます。地名だけを替えたページや、同じ内容の言い換えを並べる提案は断ります。断り方は[AI検索の不正な手法を頼まれたら](/guide/agency-ai-search-manipulation-risks)にまとめています。スパムに関するポリシーの文言は、この記事を書いた日に原文を読めなかったため引用していません。サービスを始める前に[原文](" + SRC.spamJa + ")を読んでください。",
          ],
        },
        {
          heading: "著者の表示：WordPressの「投稿者」に気をつける",
          paragraphs: [
            "AIの回答は、記事が誰の知見なのかを手がかりにすることがあります。ここで見落としやすいのが、WordPressの投稿者です。制作会社のアカウントで記事を投稿すると、テーマの著者欄や構造化データの著者に、制作会社の担当者名や管理用のユーザー名が出ることがあります。",
            "Nurevo AEOは、SEOプラグインが記事の構造化データを出していない場合、投稿に BlogPosting を出し、その著者（author）にはWordPressの投稿者の「表示名」を入れます。説明（description）には抜粋を使い、抜粋がなければ本文の最初の40語を使います。つまり、投稿者と抜粋をどう設定するかが、そのままAIの読む情報になります。",
          ],
          table: {
            head: ["状況", "投稿者の設定", "本文に書くこと"],
            rows: [
              ["お客様の担当者が内容を監修した", "お客様の担当者のユーザーを投稿者にする（表示名は実名か役職つきの名前）", "監修者の名前と役割。詳しくは[人物のプロフィールページ](/guide/person-profile-page-ai-search)"],
              ["制作会社が取材して書いた", "取材・執筆した担当者、またはお客様の事業者名の編集アカウント", "取材した日、話を聞いた人"],
              ["AIで下書きし、人が確認した", "確認した人。AIを投稿者にはしない", "必要に応じて、作り方の一文（次の節）"],
            ],
            caption: "表示名が「admin」やログイン名のままになっていないかも確かめます。",
          },
        },
        {
          heading: "AIを使ったことを伝えるか",
          paragraphs: [
            "Googleは、読む人が作り方を知りたいと思う場合には、自動化やAIをどう使ったかを含めて、コンテンツがどのように作られたかを説明することを勧めています（[有用で信頼性の高い、ユーザー第一のコンテンツの作成](" + SRC.helpfulJa + ")、2026年11月16日に確認）。生成AIのガイダンスも、自動で作ったコンテンツについて使った仕組みの背景を伝えることを挙げています。",
            "制作会社としては、全記事に一律の注記を付けるより、次の基準をお客様と決めておくのが現実的です。",
          ],
          list: [
            "AIが下書きした部分が大きく、読む人が作り方を気にする内容（比較・調査・手順の解説など）：末尾に「下書きに生成AIを使い、◯◯（担当者）が事実を確認しました」のように書く。",
            "お客様の一次情報が中心で、AIは言い回しの補助だけ：注記は必須にしない。社内の記録には残す。",
            "どちらの場合も：AIの使い方をお客様に事前に伝え、契約か作業指示書に書く。",
          ],
        },
        {
          heading: "画像：AIで作った画像のメタデータ",
          paragraphs: [
            "Googleの生成AIのガイダンスは、AIで作った画像に画像のメタデータを付けることを検討するよう勧めています。Merchant Centerに出す商品データでは、AIで作った画像に IPTC の DigitalSourceType（TrainedAlgorithmicMedia）のメタデータを含めること、AIで作った商品名や説明はAI生成として示すことが求められています（[Merchant Center のポリシー](" + SRC.merchant + ")へのリンクも同じページにあります）。",
            "お客様の店や施設の写真をAIで作った画像に置き換えることは勧めません。実在する場所や商品の見た目を誤って伝えるおそれがあるためです。AIの画像は、説明用の図やイメージに限り、アップロード後に元のファイルのメタデータが残っているかを確かめます。",
          ],
        },
        {
          heading: "著作権：責任は使う側にある",
          paragraphs: [
            "文化審議会著作権分科会法制度小委員会の「AIと著作権に関する考え方について」（2024年3月15日）は、人がAIを道具として使う以上、それに伴う行為の責任はAIを使う人にあるという前提で整理しています。生成や利用が著作権侵害になるかは、類似性と依拠性という従来の考え方に沿って検討されています（[文化庁の資料PDF](" + SRC.bunka + ")）。",
            "制作会社の実務としては、競合の記事やほかのサイトの文章をAIに貼り付けて「言い換えて」と頼まないこと、出てきた文章が特定の記事に似すぎていないかを確かめること、引用するときは短くして出典を示すこと、の3つを社内ルールにします。法的な判断が必要な場合は、専門家に相談してください。",
          ],
        },
        {
          heading: "契約書・作業指示書に入れる文",
          list: [
            "「記事の作成に生成AIを使う場合があります。使う工程は、質問の候補出し・構成案・下書き・title等の案に限り、料金・制度・実績など貴社固有の事実は貴社から伺った情報をもとに担当者が書きます。」",
            "「公開前に、担当者が本文・title・メタディスクリプション・構造化データ・画像の代替テキストの事実を出典と照らし合わせて確認し、確認表をお渡しします。」",
            "「貴社の未公開情報や個人情報を生成AIに入力する場合は、事前にご了解をいただきます。」",
            "「記事は貴社のご承認をいただいてから公開します。AIの回答への表示・引用、検索順位、アクセス数は保証しません。」",
            "「記事の本数は、貴社のお客様から寄せられる質問をもとに毎月ご相談して決めます。」",
          ],
        },
        {
          heading: "WordPressでの手順（Nurevo AEOを使う場合）",
          list: [
            `お客様のサイトに[Nurevo AEO](${WP_ORG})（無料）を入れ、構造化データ・llms.txt・AIクローラの許可の状態を診断する。Yoast SEO・Rank Math・All in One SEO・Slim SEO・SEO SIMPLE PACK・VK All in One Expansion Unitと併用でき、記事の構造化データはそれらが出しているものがそのまま使われる。`,
            "ユーザー一覧で、記事の投稿者にするユーザーの表示名（「ブログ上の表示名」）を確かめる。ログイン名や「admin」が表示されないようにする。",
            "記事ごとに抜粋を書く。抜粋がないと、構造化データの説明に本文の冒頭がそのまま使われる。AIが作った抜粋も本文と合っているかを確かめる。",
            "記事にお客様固有の質問と答えがある場合は、ブロックエディタの「Nurevo AEO」パネルとNurevo FAQブロックで、その記事だけの質問として出す。答えは本文と同じにする。",
            "下書きのまま残った記事やテスト用の記事が公開されていないか、/llms.txt を開いて確かめる。/llms.txt には更新日時が新しい順に30件の投稿・固定ページが載るため、外したい記事はページごとの設定で外す。",
          ],
          after: [
            "正直に書くと、Nurevoは記事を書いたり書き直したりする機能を持っていません。記事の下書きは文章作成のツールで行い、Nurevoは構造化データ・llms.txt・AIクローラの設定を正しく保ち、月次の記録を取る側で使う、という分け方になります。",
          ],
        },
        {
          heading: "制作会社がNurevoを使う場合",
          paragraphs: [
            `制作会社・SEO会社向けには、社名・ロゴ・ブランドカラーで送れる月次レポート（PDFにも印刷可）、複数のお客様のサイトを1つの画面で見られるダッシュボードがあります。紹介したお客様の月額の40%（Stripe手数料控除後）をお支払いする紹介報酬もあります（承認制）。有料プランはお客様ご自身が同意のうえで契約し、制作会社は記事の制作と確認に対して料金をいただく形です。詳しくは[パートナープログラム](${PARTNER})をご覧ください。`,
          ],
        },
        {
          heading: "社内ルールのチェックリスト",
          list: [
            "AIに任せる工程と、人が持つ工程を表にして共有した。",
            "記事ごとに、答える質問とお客様の一次情報がある。",
            "数字・固有名詞・制度・日付の確認表（出典URL・確認日・確認者）を残している。",
            "title・メタディスクリプション・構造化データ・画像の代替テキストも確認した。",
            "投稿者の表示名が、監修者か書いた人になっている（adminやログイン名ではない）。",
            "抜粋を書き、本文と合っている。",
            "AIを使ったことを伝える基準をお客様と決めた。",
            "AIで作った画像を、実在の店や商品の写真の代わりにしていない。",
            "ほかの記事を貼り付けて言い換えさせていない。",
            "お客様の承認の記録がある。",
            "契約書・作業指示書に、AIの使い方と、成果を保証しないことを書いた。",
          ],
        },
      ],
      faqs: [
        { q: "生成AIで書いた記事は、検索やAI検索で不利になりますか？", a: "AIで書いたこと自体で除外されるという公式の説明はありません。Googleが問題にしているのは、価値を足さずに大量に作ることと、確かめていない誤りです。お客様固有の事実と、人による事実確認があるかどうかが分かれ目です。" },
        { q: "AI判定ツールで「人が書いた」と出るように直すべきですか？", a: "勧めません。判定ツールの結果は、検索やAIの評価の基準ではありません。判定を通すための言い換えに時間を使うより、一次情報を足し、事実を確かめることに時間を使ってください。" },
        { q: "記事に「AIを使いました」と書かなければいけませんか？", a: "一律の決まりはこの記事では確かめていません。Googleは、読む人が知りたいと思う場合に、AIの使い方を含めて作り方を説明することを勧めています。AIの比重が大きい記事は注記する、などの基準をお客様と決めておくのが現実的です。" },
        { q: "お客様の資料をAIに入れてもよいですか？", a: "使うAIの利用条件と、お客様の了解しだいです。未公開の情報や個人情報を入れる場合は、事前に了解をもらい、契約か作業指示書に書いておきます。" },
        { q: "AIで作った画像を記事に使ってもよいですか？", a: "説明用の図やイメージには使えますが、実在の店・施設・商品の写真の代わりにはしないでください。Googleは画像のメタデータを付けることを検討するよう勧めており、Merchant Centerの商品画像ではAI生成を示すメタデータが求められています。" },
        { q: "月に何本まで書けば安全ですか？", a: "安全な本数という基準はありません。本数ではなく、お客様のお客様が実際に聞く質問と、それに答える一次情報があるかで決めてください。答える質問のない記事を数合わせで作らないことが大切です。" },
        { q: "Nurevoで記事をAIに書かせることはできますか？", a: "できません。Nurevoは記事を書く機能を持っておらず、構造化データ・llms.txt・AIクローラの設定と、AIでの表示の記録を受け持ちます。記事の作成は文章作成のツールと人の確認で行ってください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "記事を増やす前に、お客様のサイトをAIがどう読んでいるか確認",
        body: "無料チェックは登録不要で、URLを入れるだけで構造化データ・llms.txt・AIクローラの許可の状態がわかります。記事の制作を提案する前の資料に使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "Google・Search Console・Merchant CenterはGoogle LLCの商標です。Ahrefs、WebFX、SEO.com、Search Engine Land、Mangools、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPressはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Agency Rules for Writing Client Content with AI | Nurevo",
      description: "Is AI-written content bad for search and AI answers? An agency rule set: what AI may draft, review stages, WordPress bylines, disclosure, images, copyright, contracts.",
      h1: "Writing client content with generative AI: rules and review stages for agencies",
      lead: "Content is not excluded from search or AI answers just because AI helped write it. What Google objects to is producing pages at scale without adding value, and errors nobody checked. An agency needs to settle three things: how much it hands to AI, who checks what before anything goes live, and what it tells the client and asks the client to approve. This guide turns those into an internal rule set and contract wording.",
      intro: [
        "Written 13 December 2026 (JST). This guide is for web agencies, SEO firms and WordPress care companies that write posts and pages for client sites. How to write a single article is covered in [How to write blog posts that AI search cites](/guide/blog-articles-ai-citations), and selling reviews of existing posts in [Selling content refresh as a monthly service](/guide/agency-content-refresh-service). This page covers what sits underneath both: the house rules for producing content with generative AI.",
        "AI answers change from day to day and from one ask to the next. These rules are about publishing content without errors, consistently; they do not guarantee that a site is shown or cited.",
      ],
      sections: [
        {
          heading: "The short answer: what you checked matters more than whether you used AI",
          paragraphs: [
            "Google's guidance on using generative AI content on your website (Japanese version, last updated 8 December 2026) says that using generative AI to produce many pages without adding value for users may violate the spam policy on scaled content abuse. The same page explains that generative models predict likely sequences of words rather than retrieving facts, and asks publishers to check accuracy by hand before publishing ([Google Search Central](" + SRC.genAiEn + "); we read the Japanese version of this page).",
            "So the line an agency has to hold is not \"did we use AI?\" but \"did each page add something?\" and \"did a person check the facts?\". Ahrefs classified the top 20 pages for 100,000 keywords with its own AI detector and reported 13.5% written by people alone, 81.9% by people and AI together and 4.6% by AI alone ([Ahrefs](" + SRC.ahrefs + "), updated 21 August 2026). Detectors have limits, but AI-assisted pages ranking well is not unusual.",
          ],
        },
        {
          heading: "What the top-ranking guides cover, and what they leave out",
          paragraphs: [
            "On 13 December 2026 we read six Japanese and eight English pages that rank for searches like \"AI generated content SEO\". Google's position, warnings about hallucinations, tool lists and writing steps are everywhere. What an agency needs to run this on client sites is mostly missing.",
          ],
          table: {
            head: ["Missing piece", "What we found"],
            rows: [
              ["Contracts and client approval", "Not in the Japanese or English pages; a Search Engine Land governance guide covers internal sign-off only"],
              ["Telling readers that AI was used", "Not in the six Japanese pages. In English, WebFX and Mangools give it one FAQ or one sample sentence"],
              ["Checking titles, meta descriptions, structured data and alt text", "Most pages check only the body text. Google's guidance names these too"],
              ["How the author appears in WordPress", "Not in any of them"],
              ["Copyright", "Two Japanese pages link to the Agency for Cultural Affairs. Nothing concrete in English"],
              ["Sources for numbers", "Many figures, such as \"30 to 50% less writing time\", come without a source or from the vendor's own case studies. One guide treats passing AI detectors as the goal"],
            ],
            caption: "This is a pattern, not a verdict on any single page: what an agency needs for day-to-day operation tends to be missing.",
          },
        },
        {
          heading: "What AI may do, and what people keep",
          table: {
            head: ["Stage", "Fine to hand to AI", "Kept by people"],
            rows: [
              ["Finding questions", "Candidate questions customers in the client's trade might ask", "Deciding which question to answer, and whether it fits the business"],
              ["Outline", "Heading ideas, the frame of a comparison table", "The order of the answer, and topics to leave out"],
              ["Draft", "General explanations, alternative wording", "Facts specific to the client: prices, rules, opening hours, qualifications, track record"],
              ["First-hand material", "—", "Interviews with the client, photos, cases, figures (never generated)"],
              ["Fact-checking", "Help finding candidate sources", "Opening and reading the source, and deciding whether it matches"],
              ["Metadata", "Drafts of the title and meta description", "Checking they match the text, and checking the structured data"],
              ["Publishing", "—", "The client's approval, and pressing Publish"],
            ],
            caption: "Everything in the \"fine to hand to AI\" column is still read by a person.",
          },
          after: [
            "The test for drawing the line is whether a mistake would harm the client's business. An article with wrong prices, treatments or legal points can spread that error through AI answers. For clients in medicine, law, finance and similar fields, also apply the checks in [AI search for clients in regulated industries](/guide/agency-regulated-industry-clients-ai-search).",
          ],
        },
        {
          heading: "Seven stages before publishing",
          list: [
            "Settle on one question: write the question the article answers in one sentence and confirm it with the client. Check that no existing post already answers it, so you do not create a duplicate.",
            "Collect first-hand material from the client: prices, procedures, cases, photos, common enquiries, the facts AI does not know. If there are none, talk to the client before writing.",
            "Draft: give the AI the material you collected and the question. Whether client personal data or unpublished information may go in depends on the AI service's terms and the client's consent.",
            "Check the facts: for every figure, name, rule and date, open the source and compare. Keep a check sheet with the source URL, the date checked and who checked it. Delete any sentence you cannot source.",
            "Check the metadata: the title, meta description, structured data and image alt text are part of the check (Google's guidance says so explicitly).",
            "Get the client's approval: send the draft with the factual parts marked and record the approval (date and name).",
            "Check after publishing: open the live page, its structured data and the /llms.txt list, and add the result to the monthly record.",
          ],
          after: [
            "The check sheet from stage 4 doubles as material for the monthly report and for handover. The longer the facts take to verify, the more hours the estimate needs ([estimating AEO work](/guide/agency-aeo-estimate-work-hours)).",
          ],
        },
        {
          heading: "Take volume requests as questions, not article counts",
          paragraphs: [
            "Requests like \"write 50 posts a month with AI\" have become common. Promising a count tends to thin out each page. Search Engine Land reports that the January 2025 revision of Google's Search Quality Rater Guidelines lists main content that is \"auto or AI generated\" with little effort, originality or added value as deserving the Lowest rating ([Search Engine Land](" + SRC.selQrg + ")). Google says the rater guidelines do not directly affect ranking, but they show what Google considers low quality.",
            "Take the work in terms of the questions the client's customers actually ask, check that there is first-hand material for each, and only then agree a number. Decline proposals that swap only the place name or line up rewordings of the same content; [When clients ask for manipulative AI search tactics](/guide/agency-ai-search-manipulation-risks) covers how. We could not read the spam policies themselves on the day this was written, so their wording is not quoted here; read the [original](" + SRC.spamEn + ") before you start offering the service.",
          ],
        },
        {
          heading: "Bylines: watch the WordPress post author",
          paragraphs: [
            "AI answers can use who stands behind an article as a clue. The easy thing to miss is the WordPress post author. Publish from the agency's account and the theme's author box or the structured data author may show an agency staff name or an admin username.",
            "When no SEO plugin publishes the article's structured data, Nurevo AEO publishes BlogPosting for posts and sets the author to the WordPress post author's display name. The description is the excerpt, or the first 40 words of the post when there is no excerpt. How you set the author and the excerpt is exactly what AI reads.",
          ],
          table: {
            head: ["Situation", "Post author", "What to say in the post"],
            rows: [
              ["A person at the client reviewed the content", "That person's user account (display name as their real name, or name and role)", "The reviewer's name and role; see [person profile pages](/guide/person-profile-page-ai-search)"],
              ["The agency interviewed and wrote it", "The writer, or an editorial account in the client's business name", "When the interview took place and who was interviewed"],
              ["AI drafted it and a person checked it", "The person who checked it; never \"AI\" as the author", "If appropriate, a line on how it was made (next section)"],
            ],
            caption: "Also check that the display name is not \"admin\" or a login name.",
          },
        },
        {
          heading: "Should you say that AI was used?",
          paragraphs: [
            "Google encourages explaining how content was produced, including how automation or AI was used, where readers would reasonably want to know ([Creating helpful, reliable, people-first content](" + SRC.helpfulEn + "), checked 16 November 2026). Its generative AI guidance also mentions giving background on the automation used for automatically generated content.",
            "Rather than a blanket note on every page, agree a rule like this with the client:",
          ],
          list: [
            "Where AI drafted a large part and readers will care how it was made (comparisons, research, step-by-step guides): add a line at the end such as \"Drafted with generative AI; facts checked by [name].\"",
            "Where the client's first-hand material is the core and AI only helped with wording: no note required, but keep it in your internal records.",
            "Either way: tell the client in advance how you use AI, and put it in the contract or work order.",
          ],
        },
        {
          heading: "Images: metadata for AI-generated images",
          paragraphs: [
            "Google's generative AI guidance suggests considering image metadata for AI-generated images. For product data in Merchant Center, AI-generated images must carry the IPTC DigitalSourceType metadata TrainedAlgorithmicMedia, and AI-generated product titles and descriptions must be labelled as such ([Merchant Center policy](" + SRC.merchant + "), linked from the same page).",
            "We advise against replacing photos of the client's real shop, premises or products with AI images, because they can misrepresent what is really there. Keep AI images to explanatory diagrams and illustrations, and check after upload that the original file's metadata is still present.",
          ],
        },
        {
          heading: "Copyright: responsibility stays with the user",
          paragraphs: [
            "In Japan, the Copyright Subcommittee of the Council for Cultural Affairs set out its \"General Understanding on AI and Copyright\" on 15 March 2024. It starts from the premise that people use AI as a tool, so responsibility for what is done with it lies with the person using it, and it considers whether generating or using output infringes in terms of the established tests of similarity and reliance ([Agency for Cultural Affairs, PDF in Japanese](" + SRC.bunka + ")). Rules differ by country.",
            "In practice, make three house rules: never paste a competitor's article or another site's text into AI and ask it to reword; check that output is not too close to a particular existing article; and when quoting, keep it short and name the source. Where a legal judgement is needed, ask a lawyer.",
          ],
        },
        {
          heading: "Wording for contracts and work orders",
          list: [
            "\"We may use generative AI in producing articles, limited to suggesting questions, outlines, drafts and draft titles. Facts specific to your business, such as prices, rules and track record, are written by our staff from information you provide.\"",
            "\"Before publishing, our staff check the facts in the body, title, meta description, structured data and image alt text against sources, and we provide the check sheet.\"",
            "\"We will ask your permission before entering unpublished information or personal data into generative AI.\"",
            "\"Articles are published after your approval. We do not guarantee appearance or citation in AI answers, search rankings or traffic.\"",
            "\"The number of articles is agreed each month based on the questions your customers ask.\"",
          ],
        },
        {
          heading: "Steps in WordPress (with Nurevo AEO)",
          list: [
            `Install [Nurevo AEO](${WP_ORG}) (free) on the client's site and run the diagnosis for structured data, llms.txt and AI crawler access. It works alongside Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit, and the article structured data they publish is used as it is.`,
            "In Users, check the display name (\"Display name publicly as\") of the user who will be the post author, so that no login name or \"admin\" is shown.",
            "Write an excerpt for each post. Without one, the start of the body is used as the description in the structured data. If AI wrote the excerpt, check it matches the post.",
            "If a post has questions and answers specific to the client, publish them as that post's own questions with the \"Nurevo AEO\" panel and the Nurevo FAQ block in the block editor. Keep the answers the same as the text.",
            "Open /llms.txt to check that no leftover draft or test post has been published. /llms.txt lists the 30 most recently modified posts and pages, so leave out unwanted ones with the per-page setting.",
          ],
          after: [
            "To be clear about the limits: Nurevo does not write or rewrite articles. Draft with a writing tool, and use Nurevo to keep structured data, llms.txt and AI crawler settings correct and to keep the monthly record.",
          ],
        },
        {
          heading: "If your agency uses Nurevo",
          paragraphs: [
            `For web and SEO agencies there are monthly reports sent under your company name, logo and brand colours (printable to PDF) and a dashboard that shows several client sites on one screen. There is also a referral commission of 40% of the monthly fee of clients you refer, net of Stripe fees (subject to approval). Clients take out paid plans themselves, with their own consent, and the agency charges for writing and checking content. See the [partner program](${PARTNER}) for details.`,
          ],
        },
        {
          heading: "House rules checklist",
          list: [
            "The stages handed to AI and the stages kept by people are written down and shared.",
            "Each article has a question it answers and first-hand material from the client.",
            "A check sheet (source URL, date checked, checker) exists for figures, names, rules and dates.",
            "The title, meta description, structured data and image alt text were checked too.",
            "The post author's display name is the reviewer or the writer, not \"admin\" or a login name.",
            "An excerpt is written and matches the post.",
            "The rule for telling readers about AI use is agreed with the client.",
            "AI images are not standing in for photos of real premises or products.",
            "No other site's article was pasted in to be reworded.",
            "The client's approval is recorded.",
            "The contract or work order sets out how AI is used and that results are not guaranteed.",
          ],
        },
      ],
      faqs: [
        { q: "Is AI-written content penalised in search or AI answers?", a: "There is no official statement that content is excluded because AI was used. What Google objects to is mass-producing pages without adding value, and unchecked errors. The deciding factors are facts specific to the client and a human fact-check." },
        { q: "Should we edit until AI detectors say \"human\"?", a: "We advise against it. Detector scores are not what search or AI answers judge by. Spend the time adding first-hand material and checking facts instead of rewording to pass a detector." },
        { q: "Do we have to label articles as written with AI?", a: "We have not verified any universal rule for this guide. Google encourages explaining how content was made, including AI use, where readers would want to know. A practical approach is to agree with the client that articles with heavy AI involvement carry a note." },
        { q: "Can we put the client's documents into AI?", a: "That depends on the AI service's terms and the client's consent. Get permission in advance before entering unpublished information or personal data, and write it into the contract or work order." },
        { q: "Can we use AI-generated images in articles?", a: "For diagrams and illustrations, yes, but not in place of photos of real shops, premises or products. Google suggests considering image metadata, and Merchant Center requires metadata marking AI-generated product images." },
        { q: "How many articles a month is safe?", a: "There is no safe number. Decide by the questions the client's customers actually ask and whether there is first-hand material to answer them. The point is not to write articles that answer no question just to hit a count." },
        { q: "Can Nurevo write articles with AI?", a: "No. Nurevo has no writing feature. It looks after structured data, llms.txt and AI crawler settings and records how the site appears in AI. Write articles with a writing tool and a human check." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before adding content, see how AI reads the client's site",
        body: "The free check needs no sign-up: enter the URL to see the state of structured data, llms.txt and AI crawler access. Use it as background before proposing content work.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "Google, Search Console and Merchant Center are trademarks of Google LLC. Ahrefs, WebFX, SEO.com, Search Engine Land, Mangools, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and WordPress are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
