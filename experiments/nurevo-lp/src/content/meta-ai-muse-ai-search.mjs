// Content page: AI search optimization for Meta AI (in Instagram, Facebook,
// Messenger, WhatsApp and meta.ai) and Muse (Meta's personal AI agent) for
// businesses in Japan: what the two products are, what is and is not known
// about where Meta AI's web answers come from, Meta's crawlers and robots.txt,
// WordPress steps, Instagram/Facebook facts, the agent side (forms, checkout),
// and how to measure by hand.
//
// Written 2026-12-11 17時 (JST).
//
// Nurevo AEO facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt, docs/developers.md):
// - robots.txt rules allow OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
//   Claude-User, PerplexityBot, Perplexity-User; training crawlers (GPTBot,
//   ClaudeBot, Google-Extended, Applebot-Extended, CCBot) left to the owner.
//   Meta's crawlers are NOT in the default list - we say so.
// - Filter webmcp_canary_robots_search_agents adds tokens; search agents get an
//   Allow: / group repeating the site's User-agent: * rules.
// - Free AI check / Pro measurement use Perplexity (ChatGPT when configured);
//   Meta AI is not measured - we say so.
// - Plans: Free 0 JPY, Standard 3,000 JPY/month (USD 20), Pro from 14,800
//   JPY/month (USD 99).
//
// Outside facts and where they were read (2026-12-11):
// - Meta newsroom JP 2025-11-25: Meta AI gradual rollout in Japan; Instagram,
//   Facebook, Messenger, WhatsApp, and meta.ai; icon or "@Meta AI" in group
//   chats; recommendations, advice, everyday questions, images. No mention of
//   web search, business information or citations.
// - Meta newsroom JP 2026-10-23 (JST): Muse in Japan on iOS, Android, muse.ai,
//   first outside North America; many basic features free, subscriptions;
//   sends email, books travel, opens a browser and fills forms, asks approval
//   before sending email or buying; connectors Gmail, Google Calendar,
//   Instagram, Stripe, Shopify, Trip.com, Agoda, Klook; Mercari, Money Forward
//   ME, Ticket Pia being integrated ("連携を進めて参ります").
// - Meta newsroom JP 2026-09-09: Muse US launch; Muse Secure VM; Sentinel
//   controls internet access; Stripe Link checkout, one-time card numbers;
//   Shop Pay coming; shopping list from saved Instagram reels; cannot see
//   passwords or payment methods.
// - Meta for Developers, web crawlers page: FacebookExternalHit (link
//   previews, may bypass robots.txt for security/integrity), Meta-WebIndexer
//   ("improve Meta AI search result quality"; "Allowing Meta-WebIndexer in
//   your robots.txt file helps us cite and link to your content in Meta AI's
//   responses"), Meta-ExternalAds, Meta-ExternalAgent (training foundation
//   models or improving products by indexing content directly),
//   Meta-ExternalFetcher (user-initiated fetches, agentic tasks, may bypass
//   robots.txt). Changes take up to 24 hours.
// - The Decoder 2024-04-20: Meta AI used Bing, now Google as well.
// - Search Engine Land (2024): answers with Google/Bing results; "Sources"
//   links beneath the answer.
// - SEJ 2024-10-30: The Information report (2024-10-28) of Meta building its
//   own index.
// - PPC Land 2026-08-29: Meta-WebIndexer, robots token meta-webindexer, added
//   to ai.robots.txt registry 2025-09-08.
// Top articles read 2026-12-11: WebFX (2025-12-16, upd 2026-07-06), Botify
// (2024-12-02, upd 2025-02-04), Hashmeta (2026-02-13, upd 2026-12-02), Social
// Media Examiner (2026-09-08), Web担当者Forum (2025-11-26), gori.me
// (2026-10-23, upd 11-20), ECのミカタ (2026-10-23), 訪日ラボ (2026-11-02, partly
// paywalled), TaTap (2026-11-17), サングローブ (2026-04-10, upd 09-25), 一創
// (2026-08-09, upd 11-27). ADSx could not be read.
// Not stated on purpose: how Meta AI picks businesses (engagement, verified
// badges - unsourced in the articles), whether Meta AI in Japan shows web
// sources today, whether Google/Bing are still used in December 2026, which
// crawler Muse uses when it browses, referrer names in analytics, Meta AI
// user numbers in Japan, Muse's Japanese subscription prices.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  metaJa: "https://about.fb.com/ja/news/2025/11/meta-ai-gradual-rollout-begins-in-japan/",
  museJa: "https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/",
  museIntro: "https://about.fb.com/ja/news/2026/09/introducing-muse-personal-ai-agent/",
  crawlers: "https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers",
  decoder: "https://the-decoder.com/meta-ai-uses-google-and-bing-algorithms-for-web-searches",
  sel: "https://searchengineland.com/meta-ai-google-search-results-439825",
  sej: "https://www.searchenginejournal.com/meta-takes-step-to-remove-google-from-ai-search/531200/",
  ppc: "https://ppc.land/meta-webindexer/",
};

const ROBOTS = `# Meta AI の回答で引用・リンクされるためのクローラー
User-agent: meta-webindexer
Allow: /
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# 学習・製品のための索引（止めるかはお店・会社が決める）
# User-agent: meta-externalagent
# Disallow: /`;

const ROBOTS_EN = `# Crawler Meta uses to cite and link pages in Meta AI answers
User-agent: meta-webindexer
Allow: /
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# Training and product indexing (your decision)
# User-agent: meta-externalagent
# Disallow: /`;

const FILTER = `<?php
// Nurevo AEO の robots.txt に meta-webindexer を足す
add_filter('webmcp_canary_robots_search_agents', function (array $agents) {
    $agents[] = 'meta-webindexer';
    return $agents;
});`;

const FILTER_EN = `<?php
// Add meta-webindexer to the robots.txt rules Nurevo AEO writes
add_filter('webmcp_canary_robots_search_agents', function (array $agents) {
    $agents[] = 'meta-webindexer';
    return $agents;
});`;

const LOG = `【Meta AI の確認記録】2026年◯月◯日

質問（毎月同じ文で、meta.ai で聞く）
1. 「◯◯市で◯◯を頼むならどこがいい？」
2. 「◯◯（店名）の営業時間と定休日は？」
3. 「◯◯（店名）の料金はいくら？」

質問ごとに記録すること
・店名が出たか：はい／いいえ（代わりに出た店：◯◯）
・出典のリンクが出たか：はい（リンク先：◯◯）／いいえ
・事実の間違い：なし／あり（どこが、どう違ったか）
・サーバーのログ：meta-webindexer の取得 ◯回（先月 ◯回）`;

const LOG_EN = `Meta AI check log - <date>

Questions (same wording each month, asked on meta.ai)
1. "Where should I go for <service> in <city>?"
2. "What are <business name>'s opening hours and closing days?"
3. "How much does <business name> charge for <service>?"

For each question, record
- Business named: yes / no (named instead: <name>)
- Source link shown: yes (to: <URL>) / no
- Wrong facts: none / yes (what and how)
- Server logs: meta-webindexer fetches <n> (last month <n>)`;

export default {
  slug: "meta-ai-muse-ai-search",
  targetQueries: [
    "Meta AI 対策 店舗",
    "Meta AI 検索 表示 企業",
    "Muse Meta 日本 店舗 対策",
    "how to show up in Meta AI answers",
    "Meta AI search optimization business",
    "meta-webindexer robots.txt",
  ],
  related: ["robots-txt-ai-crawlers", "bing-webmaster-ai-performance", "ai-agent-ready-website", "measure-ai-visibility", "gemini-claude-citations"],
  locales: {
    ja: {
      title: "Meta AI・MuseのAI検索対策：日本の店や会社が整えること | Nurevo",
      description: "Meta AI（Instagram・Facebook）とMuseで店や会社が正しく出るために、クローラーの許可、WordPressの設定、Instagramの事実、予約・購入の通り道、測り方を確かめた手順。",
      h1: "Meta AI・MuseのAI検索対策：日本の店や会社が整えること",
      lead: "Meta AI の回答で自分の店や会社のページが引用されやすくするために、まずやることは、サイトの robots.txt で Meta のクローラー「meta-webindexer」を止めていないか確かめることです。Meta は開発者向けのページで、このクローラーを許可すると Meta AI の回答で内容を引用・リンクしやすくなると書いています。そのうえで、サイト・Instagram・Facebook の事実（営業時間・料金・場所）をそろえ、2026年10月に日本で始まったAIエージェント「Muse」が予約や購入を進められるよう、フォームと決済の通り道を整えます。この記事では、Meta が公式に書いていることと、まだ分かっていないことを分けたうえで、WordPress での手順と、手で測る方法をまとめます。",
      intro: [
        "作成日：2026年12月11日（JST）。対象は、Instagram や Facebook で集客している店舗・会社と、そのサイトを預かる制作会社の方です。Meta の公式の発表と開発者向けのページは、この日に読んだ内容です。",
        "ここに書く作業をしても、Meta AI や Muse の回答に必ず出るわけではありません。AIの回答は日や聞き方で変わります。この記事は、Meta のAIに自分の事実を正しく読んでもらうための土台づくりとして書いています。",
      ],
      sections: [
        {
          heading: "上位の記事と、足りないこと",
          paragraphs: [
            "「Meta AI 対策」「Meta AI visibility」「how to get recommended by Meta AI」などで上位に出る日本語7本・英語4本を、2026年12月11日に読みました。英語は WebFX（2025年12月、2026年7月更新）、Botify（2024年12月、2025年2月更新）、Hashmeta（2026年2月、12月更新）、Social Media Examiner（2026年9月）。日本語は Web担当者Forum（2025年11月）、gori.me（2026年10月）、ECのミカタ（2026年10月）、訪日ラボ（2026年11月、後半は会員限定）と、店舗のAI検索対策を扱う TaTap・サングローブ・一創の記事です。",
            "英語の記事は Meta AI を扱っていても日本の話がなく、日本語の記事は Meta AI と Muse の発表を伝えるニュースか、Google のAIとマップを中心にした店舗対策で、Meta AI に向けて何をするかは書かれていませんでした。",
          ],
          table: {
            head: ["足りない点", "この記事で書いていること"],
            rows: [
              ["Meta AI と Muse の違いが整理されていない", "日本での開始日・使える場所・できることの表（Meta の発表で確認）"],
              ["「Meta AI はエンゲージメントや認証バッジで店を選ぶ」といった説明に出典がない", "Meta が公式に書いていることと、書いていないことの区別"],
              ["Meta のクローラーの名前と役割がない、または古い", "開発者向けページにある5つのクローラーと、robots.txt での扱い"],
              ["WordPress での具体的な設定がない", "robots.txt の確認、Nurevo AEO で meta-webindexer を足すコード、ログの見方"],
              ["Muse（エージェント）が予約や購入をするときの備えがない", "フォーム・決済・承認の流れから見た、サイトの点検"],
              ["測り方が「ときどき聞いてみる」だけ", "毎月同じ質問で記録する表と、サーバーのログの数字"],
            ],
            caption: "上位の記事にあった利用者数や効果の数字のうち、出典が示されていないものは使っていません。",
          },
        },
        {
          heading: "Meta AI と Muse は別のもの",
          paragraphs: [
            "日本で使える Meta のAIは、いま2つあります。対策を考える前に、どちらの話かを分けてください。",
          ],
          table: {
            head: ["", "Meta AI", "Muse"],
            rows: [
              ["日本での開始", "2025年11月25日から段階的に", "2026年10月23日（北米以外で初）"],
              ["使える場所", "Instagram・Facebook・Messenger・WhatsApp のアプリ内と meta.ai", "iOS・Android のアプリと muse.ai"],
              ["何をするか", "おすすめや助言、日常の質問への回答、画像づくりなど", "メールの送信や旅行の予約などの作業。ブラウザを開いてフォームに入力し、送信や購入の前に利用者の承認を取る"],
              ["つながるサービス", "（発表には記載なし）", "Gmail・Googleカレンダー・Instagram・Stripe・Shopify・Trip.com・Agoda・Klook。メルカリ・マネーフォワード ME・チケットぴあとは連携を進めていると発表"],
              ["料金", "（発表には記載なし）", "基本機能の多くは無料。たくさん使う人向けの有料プランあり"],
              ["出典", `[Meta の発表（2025年11月）](${SRC.metaJa})`, `[Meta の発表（2026年10月）](${SRC.museJa})、[Muse の紹介（2026年9月）](${SRC.museIntro})`],
            ],
          },
          after: [
            "Meta AI は「店をすすめてもらう・質問に答えてもらう」側、Muse は「代わりに予約や購入を進めてもらう」側です。前者には、サイトや投稿の事実を読ませる準備が、後者には、AIが操作しても止まらないフォームと決済の準備が効きます。",
          ],
        },
        {
          heading: "Meta AI はどこから答えを作るのか：分かっていること・分かっていないこと",
          paragraphs: [
            `2024年4月の報道では、Meta AI は最新の情報が必要な質問に、Microsoft の Bing と Google の検索結果を使っていました（[The Decoder、2024年4月20日](${SRC.decoder})）。その頃の Meta AI は、回答の下に「出典（Sources）」としてリンクを出していたと [Search Engine Land](${SRC.sel}) は伝えています。2024年10月には、Meta が自前の検索の索引を作っていると報じられました（[Search Engine Journal](${SRC.sej})）。`,
            `いま Meta 自身が書いているのは、クローラー「Meta-WebIndexer」が Meta AI の検索結果の質を上げるためにWebを巡回していること、そして robots.txt でこのクローラーを許可すると Meta AI の回答で内容を引用・リンクしやすくなる、ということです（[Meta for Developers](${SRC.crawlers})）。`,
          ],
          list: [
            "分かっていること：Meta AI の検索結果の質を上げるためにWebを巡回するクローラーがあり、その名前は meta-webindexer。許可すると引用とリンクにつながる、と Meta が書いている。",
            "分かっていること：robots.txt の変更が反映されるまで、最大24時間かかる。",
            "分かっていないこと：2026年12月の時点で、Meta AI が Google や Bing の検索結果をまだ使っているか。",
            "分かっていないこと：日本の Meta AI が、回答にいつも出典のリンクを付けるか。発表にはWeb検索の説明がありません。",
            "分かっていないこと：Meta AI が店や会社をどんな基準で選ぶか。上位の記事にある「エンゲージメントが多い店が選ばれる」「認証バッジが効く」といった説明は、どれも出典がありませんでした。",
          ],
          after: [
            `このため、やることは2つに分かれます。1つは meta-webindexer を止めずに自前の索引に入れてもらうこと。もう1つは、Bing と Google の両方で正しく索引されている状態を保つことです（Bing の確認は [Bing Webmaster Tools のAIの数字](/guide/bing-webmaster-ai-performance) を参照）。`,
          ],
        },
        {
          heading: "Meta のクローラーと robots.txt",
          paragraphs: [
            "Meta の開発者向けページには、次の5つのクローラーが載っています。止めてよいもの・止めないほうがよいものが分かれるので、名前ごとに決めてください。",
          ],
          table: {
            head: ["名前（robots.txt に書く名前）", "Meta が書いている役割", "おすすめの扱い"],
            rows: [
              ["meta-webindexer", "Meta AI の検索結果の質を上げるための巡回。許可すると Meta AI の回答で引用・リンクされやすくなる", "Meta AI に出たいなら止めない"],
              ["meta-externalagent", "基盤モデルの学習、または内容を直接索引して製品を良くするため", "学習に使われたくないなら止めてもよい。ただし「製品のための索引」にも使われる点を考えて決める"],
              ["meta-externalfetcher", "利用者の依頼で個別のリンクを取得。AIエージェントの作業にも使う", "robots.txt を守らないことがあると書かれている"],
              ["facebookexternalhit", "シェアされたリンクのタイトル・説明・画像を取得", "止めると Facebook や Instagram でのリンクの表示が崩れることがある。安全確認のときは robots.txt を守らないことがある"],
              ["meta-externalads", "広告やビジネス向けの製品・サービスを良くするため", "広告を使うなら止めない"],
            ],
            caption: `出典：[Meta for Developers：Meta のウェブクローラー](${SRC.crawlers})。名前は増えたり変わったりするので、設定する前にリンク先を確かめてください。`,
          },
          after: [
            `meta-webindexer の名前が知られるようになったのは2025年9月ごろで（[PPC Land](${SRC.ppc})）、それより前に作った「AIのクローラーをまとめて止める」設定には入っていないことがあります。逆に、ボット対策のサービスやセキュリティのプラグインで、知らない名前としてまとめて止めていることもあります。robots.txt 全体の考え方は [AIクローラーと robots.txt](/guide/robots-txt-ai-crawlers) にまとめています。`,
          ],
        },
        {
          heading: "WordPress での手順",
          list: [
            "ブラウザで「サイトのURL/robots.txt」を開き、meta-webindexer や meta-externalagent の行、「User-agent: *」に「Disallow: /」がないかを確かめる。",
            "SEOプラグイン（Yoast SEO・Rank Math・All in One SEO など）の robots.txt の編集画面や、サーバーに置いた robots.txt のファイルに、Meta の名前を止める行がないか見る。",
            "セキュリティのプラグインや、CDN・サーバーのボット対策の設定で、Meta のクローラーをまとめて止めていないか確かめる。",
            "止めていたら外す。Meta AI に引用されたいなら、meta-webindexer を明示して許可してもよい（下の例）。",
            "サーバーのアクセスログ（レンタルサーバーの管理画面から取れることが多い）で、「meta-webindexer」を含む取得があるかを、変更の24時間後以降に見る。",
            "Bing Webmaster Tools と Google Search Console で、主なページが索引されているかを確かめる。",
          ],
          code: ROBOTS,
        },
        {
          heading: "Nurevo AEO を使っている場合",
          paragraphs: [
            "Nurevo AEO は、AI検索のクローラー（OAI-SearchBot・ChatGPT-User・Claude-SearchBot・Claude-User・PerplexityBot・Perplexity-User）を robots.txt で許可し、サイトの「User-agent: *」の規則（/wp-admin/ など）もそのまま繰り返します。2026年12月の時点で、Meta のクローラーは最初の一覧に入っていません。何も書かなければ、サイトの「User-agent: *」の規則がそのまま meta-webindexer にも効きます。",
            "明示して許可したい場合は、子テーマの functions.php か、コードを足すためのプラグインに次の数行を入れると、Nurevo AEO が書く robots.txt に meta-webindexer の許可が加わります。",
          ],
          code: FILTER,
          after: [
            `プラグインは [WordPress.org から無料で入れてみる](${WP_ORG}) ことができます。サイトの住所・電話・営業時間を構造化データ（LocalBusiness）で出し、llms.txt を作るので、Meta AI に限らず、AIが読む事実の土台になります。SEO SIMPLE PACK や VK All in One Expansion Unit とも、構造化データを重ねずに併用できます。`,
          ],
        },
        {
          heading: "Instagram・Facebook のページで整えること",
          paragraphs: [
            "Meta AI は Instagram や Facebook の中で使われるので、そこにある店や会社のページも大事だと考えたくなります。ただ、Meta の発表には、Facebook ページや Instagram のプロフィールの情報を Meta AI の回答にどう使うかは書かれていません。そこで、次のように「どこを読まれても同じ事実になっている」状態をめざします。",
          ],
          list: [
            "プロフィールのWebサイトのリンクを、店や会社の公式サイトのトップか、予約・問い合わせのページにする。",
            "営業時間・定休日・住所・電話番号を、サイト・Googleビジネスプロフィール・Instagram・Facebook で同じにする。年末年始や臨時休業は、すべてに同じ日に入れる。",
            "料金やメニューを画像だけで投稿せず、サイトに文字で書いたページを用意して、投稿や固定の案内からリンクする。",
            "キャンペーンの投稿には期間を書き、終わったら終了と分かるようにする（古い価格がAIの回答に残る原因になります）。",
            "Muse は利用者の Instagram とつながり、保存したリールから買い物のリストを作れると紹介されています。商品やレシピの投稿では、商品名・分量・価格の手がかりを文字でも書いておくと、利用者のAIが読み違えにくくなります。",
          ],
        },
        {
          heading: "Muse（AIエージェント）に向けて：予約と購入の通り道",
          paragraphs: [
            "Muse は利用者に代わってブラウザを開き、フォームに入力し、送信や購入の前に利用者の承認を取ります。支払いは Stripe Link を通し、使い捨てのカード番号を使う仕組みが紹介されています。お店や会社の側から見ると、Muse が来たときに途中で止まらないサイトにしておくことが準備になります。",
          ],
          list: [
            "予約・問い合わせのフォームの項目名を、画面に文字で書く（入力欄の中の薄い文字だけにしない）。",
            "必須の項目と、入力の形（電話番号のハイフンの有無など）を、入力の前に書いておく。",
            "料金の総額・キャンセルの規則・受け取りや来店の方法を、申し込みの前のページに書く。",
            "画像認証やログインが必要な場合は、その前に電話や別の方法で申し込めることを書いておく。",
            "Shopify や Stripe を使っているネットショップは、商品名・価格・在庫・送料を正しく保つ（Muse のつながるサービスに両方が入っています）。",
          ],
          after: [
            "どのクローラーの名前で Muse がサイトを見るのかは、発表には書かれていません。Meta のページでは、meta-externalfetcher が利用者の依頼で個別のリンクを取り、エージェントの作業にも使うとされています。フォームの点検の詳しい手順は [AIエージェントが操作できるサイトにする手順](/guide/ai-agent-ready-website) にまとめています。",
          ],
        },
        {
          heading: "測り方：毎月同じ質問で記録する",
          paragraphs: [
            "Meta AI に店や会社がどれだけ出ているかを、Meta は数字で教えてくれません。上位の記事も「ときどき聞いてみる」以上の方法を書いていませんでした。そこで、毎月同じ日に、同じ質問を meta.ai で聞き、結果を記録します。回答は日によって変わるので、1回の結果で判断せず、3か月ほどの並びで見てください。",
          ],
          code: LOG,
          after: [
            `ほかのAI（ChatGPT・Perplexity・Google のAI）も含めた測り方は [AIでの登場率の測り方](/guide/measure-ai-visibility) にあります。なお、Nurevo の無料のAIチェックと Pro（月14,800円〜）のAI登場率の計測は、いまは Perplexity で測っていて（ChatGPT は設定され次第）、Meta AI は対象外です。Meta AI は上の記録のように手で確かめてください。`,
          ],
        },
        {
          heading: "やらないほうがいいこと",
          list: [
            "すべてのAIのクローラーをまとめて止める設定を、名前を確かめずに入れる（meta-webindexer も止まります）。",
            "facebookexternalhit を止める（シェアされたリンクの表示が崩れることがあります）。",
            "Meta AI 向けに、事実と違う「おすすめ」の文章や、地名だけ替えたページを量産する。",
            "口コミやいいねを買う・自作する（各サービスの規約で禁じられていることが多く、信頼も失います）。",
            "出典のない「Meta AI の順位を上げる」サービスの説明を、そのまま信じて契約する。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "robots.txt で meta-webindexer を止めていない。",
            "meta-externalagent（学習・製品のための索引）を止めるかどうかを、自分で決めて記録した。",
            "facebookexternalhit を止めていない。",
            "ボット対策・セキュリティのプラグインで、Meta のクローラーをまとめて止めていない。",
            "サーバーのログで meta-webindexer の取得を確かめた。",
            "Bing と Google の両方で、主なページが索引されている。",
            "サイト・Googleビジネスプロフィール・Instagram・Facebook の営業時間・住所・電話番号が同じ。",
            "料金やメニューが、画像だけでなく文字でサイトに書いてある。",
            "予約・問い合わせのフォームが、項目名と必須の項目を文字で示している。",
            "毎月同じ質問で meta.ai に聞き、結果を記録している。",
          ],
        },
      ],
      faqs: [
        { q: "Meta AI に店を載せる申し込みの窓口はありますか？", a: "2026年12月11日の時点で、Meta の発表や開発者向けのページに、Meta AI の回答に店を載せるための申し込みの窓口は見当たりません。Meta が書いているのは、クローラー meta-webindexer を robots.txt で許可すると、Meta AI の回答で引用・リンクされやすくなるということです。" },
        { q: "meta-externalagent を止めると Meta AI に出なくなりますか？", a: "Meta は Meta AI の検索のためのクローラーを meta-webindexer と別に書いているので、meta-externalagent を止めても meta-webindexer は止まりません。ただし meta-externalagent は学習だけでなく「製品のための索引」にも使うと書かれているので、影響がまったくないとは言えません。学習に使われたくないかどうかとあわせて決めてください。" },
        { q: "Instagram のフォロワーが多いと Meta AI に選ばれやすいですか？", a: "Meta はそのような基準を公表していません。上位の記事にはそう書いているものがありましたが、出典はありませんでした。確かめられることとして、プロフィールとサイトの事実をそろえ、料金やメニューを文字で書いておくことをおすすめします。" },
        { q: "Muse に予約してもらうには、どのサービスとつながればいいですか？", a: "Muse は Gmail・Googleカレンダー・Instagram・Stripe・Shopify・Trip.com・Agoda・Klook とつながり、メルカリ・マネーフォワード ME・チケットぴあとは連携を進めていると発表されています。それ以外のサイトでは、Muse がブラウザを開いてフォームに入力するので、フォームが分かりやすく、途中で止まらないことが準備になります。" },
        { q: "robots.txt を直したら、すぐに Meta AI に出ますか？", a: "Meta のページでは、robots.txt の変更の反映に最大24時間かかるとされています。そのあと巡回され、回答に使われるかどうかは Meta の側で決まり、時期も保証されません。ログで meta-webindexer の取得があるかを確かめながら、毎月の記録で様子を見てください。" },
        { q: "Meta AI からサイトに来た人を GA4 で見分けられますか？", a: "Meta は参照元にどんな名前が記録されるかを公表していません。Instagram や Facebook のアプリ内のブラウザで開かれると、ほかの経路と区別しにくいこともあります。数字で追うなら、サーバーのログの meta-webindexer の取得と、毎月の質問の記録を組み合わせるのが確実です。" },
      ],
      relatedHeading: "関連するガイド",
      cta: {
        heading: "AIのクローラーが、あなたのサイトを読めるか確認",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ（住所・電話・営業時間）・llms.txt・AIのクローラーの扱いを確かめられます。robots.txt を直す前と後の確認に使えます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
      },
      footnote: "Meta、Meta AI、Muse、Instagram、Facebook、Messenger、WhatsApp は Meta Platforms, Inc. の商標です。ChatGPTはOpenAI、ClaudeはAnthropic, PBC、PerplexityはPerplexity AI、Google、Gmail、Googleカレンダー、GA4、Search ConsoleはGoogle LLC、BingはMicrosoft Corporationの商標です。Stripe、Shopify、Trip.com、Agoda、Klook、メルカリ、マネーフォワード ME、チケットぴあ、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。WordPressは WordPress Foundation の商標です。Nurevoはこれらの会社と提携しておらず、推奨を受けていません。",
    },
    en: {
      title: "Meta AI and Muse optimization: what businesses should set up | Nurevo",
      description: "How a business gets cited by Meta AI (Instagram, Facebook, meta.ai) and ready for Muse: Meta crawlers, WordPress robots.txt steps, profile facts, forms and measuring.",
      h1: "Meta AI and Muse optimization: what a business should set up",
      lead: "The first thing to do if you want Meta AI to cite your business's pages is to check that your robots.txt does not block Meta's crawler meta-webindexer. Meta's developer documentation says that allowing this crawler helps Meta cite and link to your content in Meta AI's responses. After that, keep your facts (hours, prices, location) the same on your website, Instagram and Facebook, and make your forms and checkout usable by Muse, the personal AI agent Meta launched in Japan in October 2026, so it can book or buy on a customer's behalf. This guide separates what Meta has actually stated from what is still unknown, then gives WordPress steps and a way to measure by hand.",
      intro: [
        "Written 11 December 2026 (JST). For shops and companies that get customers through Instagram or Facebook, and for the agencies that look after their websites. Meta's announcements and developer pages were read on this date. Examples are from Japan, where both products are available, but the crawler and WordPress steps apply anywhere.",
        "None of this guarantees that you will appear in Meta AI or Muse answers. AI answers change by day and by wording. Treat this as the groundwork that lets Meta's AI read your facts correctly.",
      ],
      sections: [
        {
          heading: "What the top articles cover, and what they miss",
          paragraphs: [
            "On 11 December 2026 we read the top results for searches such as \"Meta AI visibility\", \"how to get recommended by Meta AI\" and the Japanese equivalents: four in English and seven in Japanese. In English: WebFX (December 2025, updated July 2026), Botify (December 2024, updated February 2025), Hashmeta (February 2026, updated December 2026) and Social Media Examiner (September 2026). In Japanese: news coverage from Web担当者Forum, gori.me, ECのミカタ and 訪日ラボ, and local-business AI search guides from TaTap, Sungrove and Issoh.",
            "The English articles that do cover Meta AI say nothing about Japan, and the Japanese ones either report the Meta AI and Muse launches or focus on Google's AI and Maps. None of them says what to actually do for Meta AI.",
          ],
          table: {
            head: ["Gap", "What this guide covers"],
            rows: [
              ["Meta AI and Muse are not told apart", "A table of launch dates, where each runs and what each does, checked against Meta's announcements"],
              ["Claims such as \"Meta AI picks businesses by engagement or verified badges\" have no source", "A clear split between what Meta has stated and what it has not"],
              ["Meta's crawler names and roles are missing or out of date", "The five crawlers on Meta's developer page and how to treat each in robots.txt"],
              ["No concrete WordPress setup", "Checking robots.txt, a snippet that adds meta-webindexer to Nurevo AEO, and reading server logs"],
              ["Nothing on preparing for Muse, an agent that books and buys", "A site check based on how Muse fills forms, pays and asks for approval"],
              ["Measurement is \"ask it now and then\"", "A monthly log with fixed questions, plus crawler fetches from server logs"],
            ],
            caption: "User numbers and results figures in those articles that had no stated source are not used here.",
          },
        },
        {
          heading: "Meta AI and Muse are different products",
          paragraphs: [
            "Meta currently offers two AI products in Japan. Before you plan anything, be clear which one you mean.",
          ],
          table: {
            head: ["", "Meta AI", "Muse"],
            rows: [
              ["Launch in Japan", "Gradual rollout from 25 November 2025", "23 October 2026 (the first market outside North America)"],
              ["Where it runs", "Inside Instagram, Facebook, Messenger and WhatsApp, and at meta.ai", "iOS and Android apps, and muse.ai"],
              ["What it does", "Recommendations, advice, everyday questions, image creation", "Tasks such as sending email and booking travel; opens a browser and fills in forms; asks the user for approval before sending or buying"],
              ["Connected services", "(not mentioned in the announcement)", "Gmail, Google Calendar, Instagram, Stripe, Shopify, Trip.com, Agoda, Klook; integrations with Mercari, Money Forward ME and Ticket Pia announced as in progress"],
              ["Price", "(not mentioned in the announcement)", "Many basic features free, with paid plans for heavier use"],
              ["Source", `[Meta announcement (November 2025, Japanese)](${SRC.metaJa})`, `[Meta announcement (October 2026, Japanese)](${SRC.museJa}), [Introducing Muse (September 2026)](${SRC.museIntro})`],
            ],
          },
          after: [
            "Meta AI is where people ask for recommendations and answers. Muse is where people hand over a booking or a purchase. The first rewards readable facts on your site and posts; the second rewards forms and checkout that an AI can get through without stalling.",
          ],
        },
        {
          heading: "Where Meta AI's answers come from: known and unknown",
          paragraphs: [
            `In April 2024, Meta AI answered questions that needed current information with search results from Microsoft Bing and, newly, Google ([The Decoder, 20 April 2024](${SRC.decoder})). [Search Engine Land](${SRC.sel}) reported that it showed tappable \"Sources\" links beneath the answer at the time. In October 2024 Meta was reported to be building its own search index ([Search Engine Journal](${SRC.sej})).`,
            `What Meta states today is that its crawler Meta-WebIndexer navigates the web to improve Meta AI search result quality, and that allowing it in robots.txt helps Meta cite and link to your content in Meta AI's responses ([Meta for Developers](${SRC.crawlers})).`,
          ],
          list: [
            "Known: a crawler named meta-webindexer crawls the web to improve Meta AI search results, and Meta says allowing it leads to citations and links.",
            "Known: robots.txt changes can take up to 24 hours to take effect.",
            "Unknown: whether Meta AI still uses Google or Bing results as of December 2026.",
            "Unknown: whether Meta AI in Japan always attaches source links to answers. The Japanese announcement does not describe web search at all.",
            "Unknown: how Meta AI chooses which businesses to mention. Claims in the top articles, such as high engagement or verified badges helping, came with no source.",
          ],
          after: [
            `So the work splits in two: let meta-webindexer into your site so you are in Meta's own index, and stay correctly indexed in both Bing and Google (for Bing, see [AI performance in Bing Webmaster Tools](/guide/bing-webmaster-ai-performance)).`,
          ],
        },
        {
          heading: "Meta's crawlers and robots.txt",
          paragraphs: [
            "Meta's developer page lists five crawlers. Some are safe to block and some are not, so decide name by name.",
          ],
          table: {
            head: ["Name (robots.txt token)", "Role as Meta describes it", "Suggested handling"],
            rows: [
              ["meta-webindexer", "Crawls to improve Meta AI search results; allowing it helps your content get cited and linked in Meta AI answers", "Do not block if you want to appear in Meta AI"],
              ["meta-externalagent", "Training foundation AI models, or improving products by indexing content directly", "You may block it if you do not want your content used for training, but note it is also used for product indexing"],
              ["meta-externalfetcher", "Fetches individual links at a user's request, including for AI agent tasks", "Meta says it may bypass robots.txt"],
              ["facebookexternalhit", "Fetches the title, description and image of shared links", "Blocking it can break link previews on Facebook and Instagram; it may bypass robots.txt for security or integrity checks"],
              ["meta-externalads", "Improving advertising and other business products and services", "Leave it open if you advertise with Meta"],
            ],
            caption: `Source: [Meta for Developers: web crawlers](${SRC.crawlers}). Names get added and changed, so check the page before you edit anything.`,
          },
          after: [
            `meta-webindexer became widely known around September 2025 ([PPC Land](${SRC.ppc})), so \"block all AI crawlers\" lists written before then may not mention it. The opposite also happens: bot-protection services and security plugins sometimes block it as an unknown bot. For robots.txt in general, see [AI crawlers and robots.txt](/guide/robots-txt-ai-crawlers).`,
          ],
        },
        {
          heading: "Steps in WordPress",
          list: [
            "Open yoursite/robots.txt in a browser. Look for lines naming meta-webindexer or meta-externalagent, and for \"Disallow: /\" under \"User-agent: *\".",
            "Check the robots.txt editor in your SEO plugin (Yoast SEO, Rank Math, All in One SEO and so on) and any physical robots.txt file on the server for lines blocking Meta.",
            "Check security plugins and your CDN or host's bot protection for rules that block Meta's crawlers in bulk.",
            "Remove any block. If you want Meta AI to cite you, you can also allow meta-webindexer explicitly (example below).",
            "At least 24 hours later, search your server access logs (most hosting control panels provide them) for requests containing \"meta-webindexer\".",
            "Confirm in Bing Webmaster Tools and Google Search Console that your main pages are indexed.",
          ],
          code: ROBOTS_EN,
        },
        {
          heading: "If you use Nurevo AEO",
          paragraphs: [
            "Nurevo AEO allows the AI search crawlers OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User in robots.txt, repeating your site's own \"User-agent: *\" rules (such as /wp-admin/) for them. As of December 2026, Meta's crawlers are not in that default list. If you add nothing, your \"User-agent: *\" rules apply to meta-webindexer as they are.",
            "To allow it explicitly, add these lines to a child theme's functions.php or to a code-snippets plugin. Nurevo AEO will then add an allow group for meta-webindexer to the robots.txt it writes.",
          ],
          code: FILTER_EN,
          after: [
            `You can [install the plugin free from WordPress.org](${WP_ORG}). It publishes your address, phone and hours as LocalBusiness structured data and builds an llms.txt file, which gives any AI, Meta's included, a clean set of facts to read. It works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate structured data.`,
          ],
        },
        {
          heading: "What to tidy on Instagram and Facebook",
          paragraphs: [
            "Because Meta AI lives inside Instagram and Facebook, it is tempting to assume your profiles there matter most. But Meta's announcements do not say how Facebook Page or Instagram profile information is used in Meta AI answers. So aim for a state where your facts are the same wherever they are read.",
          ],
          list: [
            "Point the website link in your profiles to your official home page or to your booking or contact page.",
            "Keep hours, closing days, address and phone identical on your site, Google Business Profile, Instagram and Facebook. Enter holiday and temporary closures everywhere on the same day.",
            "Do not publish prices or menus only as images. Put them on a text page on your site and link to it from posts and pinned information.",
            "Give every campaign post its dates and mark it as ended when it ends; stale prices are a common source of wrong AI answers.",
            "Meta says Muse connects to the user's Instagram and can turn saved reels into a shopping list. In product or recipe posts, write the product name, quantity and price in text as well, so the customer's AI is less likely to misread them.",
          ],
        },
        {
          heading: "Preparing for Muse: the path to booking and buying",
          paragraphs: [
            "Muse opens a browser for the user, fills in forms, and asks the user for approval before sending or buying. Meta describes checkout through Stripe Link with one-time card numbers. From a business's side, preparing for Muse means a site where an agent does not get stuck halfway.",
          ],
          list: [
            "Label booking and contact form fields with visible text, not just placeholder text inside the box.",
            "State required fields and expected formats (for example, phone numbers with or without hyphens) before the form.",
            "Show the total price, cancellation rules and pickup or visit details before the user commits.",
            "If a CAPTCHA or login is required, say beforehand how to book by phone or another route.",
            "If your shop runs on Shopify or Stripe, keep product names, prices, stock and shipping accurate; both are among Muse's connected services.",
          ],
          after: [
            "Meta has not said which crawler name Muse uses when it browses. Its developer page says meta-externalfetcher fetches individual links at a user's request and supports agent tasks. For a detailed form check, see [making your website usable by AI agents](/guide/ai-agent-ready-website).",
          ],
        },
        {
          heading: "Measuring: the same questions every month",
          paragraphs: [
            "Meta gives businesses no numbers on how often they appear in Meta AI, and the top articles offer nothing beyond \"ask it now and then\". Instead, ask the same questions on meta.ai on the same day each month and log the results. Answers vary from day to day, so judge by a three-month trend rather than one result.",
          ],
          code: LOG_EN,
          after: [
            `For measuring across ChatGPT, Perplexity and Google's AI, see [how to measure AI visibility](/guide/measure-ai-visibility). Note that Nurevo's free AI check and the AI visibility measurement in Pro (from USD 99/month) currently run on Perplexity (ChatGPT once configured); Meta AI is not covered, so check it by hand as above.`,
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Install a \"block all AI crawlers\" rule without reading the names; it will block meta-webindexer too.",
            "Block facebookexternalhit; shared link previews may break.",
            "Mass-produce pages for Meta AI with recommendations that are not true, or pages that only swap place names.",
            "Buy or fake reviews or likes; platform rules commonly forbid it, and it costs trust.",
            "Sign up for a \"Meta AI ranking\" service on the strength of claims that cite no source.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "robots.txt does not block meta-webindexer.",
            "You have decided, and written down, whether to block meta-externalagent (training and product indexing).",
            "facebookexternalhit is not blocked.",
            "No security plugin or bot-protection rule blocks Meta's crawlers in bulk.",
            "Server logs show meta-webindexer fetching your pages.",
            "Your main pages are indexed in both Bing and Google.",
            "Hours, address and phone match across your site, Google Business Profile, Instagram and Facebook.",
            "Prices and menus are on your site as text, not only images.",
            "Booking and contact forms show field labels and required fields in text.",
            "You ask meta.ai the same questions each month and log the answers.",
          ],
        },
      ],
      faqs: [
        { q: "Is there a way to submit my business to Meta AI?", a: "As of 11 December 2026, neither Meta's announcements nor its developer pages describe a submission process for Meta AI answers. What Meta does say is that allowing the meta-webindexer crawler in robots.txt helps it cite and link to your content in Meta AI's responses." },
        { q: "If I block meta-externalagent, will I disappear from Meta AI?", a: "Meta lists the crawler for Meta AI search, meta-webindexer, separately, so blocking meta-externalagent does not block meta-webindexer. But Meta says meta-externalagent is also used to improve products by indexing content, so the effect may not be zero. Decide together with whether you want your content used for training." },
        { q: "Do more Instagram followers make Meta AI recommend me?", a: "Meta has not published any such criterion. Some top articles claim it, without a source. What you can control is keeping your profile and website facts consistent and writing prices and menus as text." },
        { q: "Which services should I connect to so Muse can book with me?", a: "Meta lists Gmail, Google Calendar, Instagram, Stripe, Shopify, Trip.com, Agoda and Klook as connected, with Mercari, Money Forward ME and Ticket Pia integrations in progress in Japan. For other sites, Muse opens a browser and fills in the form, so a clear form that does not stall is the preparation." },
        { q: "Once I fix robots.txt, will I show up in Meta AI right away?", a: "Meta says robots.txt changes can take up to 24 hours. Whether and when your pages are then crawled and used in answers is up to Meta and not guaranteed. Watch your logs for meta-webindexer and follow your monthly log." },
        { q: "Can I see Meta AI visitors in GA4?", a: "Meta has not published what referrer is recorded. Pages opened in the Instagram or Facebook in-app browser can be hard to tell apart from other traffic. For numbers you can trust, combine meta-webindexer fetches in your server logs with your monthly question log." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether AI crawlers can read your site",
        body: "The free check needs no sign-up: enter a URL to see its structured data (address, phone, hours), llms.txt and AI crawler access. Use it before and after you change robots.txt.",
        label: "Check AI readability for free",
        href: "/check",
      },
      footnote: "Meta, Meta AI, Muse, Instagram, Facebook, Messenger and WhatsApp are trademarks of Meta Platforms, Inc.; ChatGPT of OpenAI; Claude of Anthropic, PBC; Perplexity of Perplexity AI; Google, Gmail, Google Calendar, GA4 and Search Console of Google LLC; Bing of Microsoft Corporation. Stripe, Shopify, Trip.com, Agoda, Klook, Mercari, Money Forward ME, Ticket Pia, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
