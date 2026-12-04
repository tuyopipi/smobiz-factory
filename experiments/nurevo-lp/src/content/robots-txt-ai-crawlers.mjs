// Content page: robots.txt for AI crawlers - how to stop AI training while
// staying readable for AI search (ChatGPT search, Claude, Perplexity, Google,
// Apple). Bot table by purpose with vendor sources, the "named group replaces
// the * group" trap (RFC 9309), longest match, templates by goal, what
// robots.txt cannot do (user-triggered fetchers, 4xx/5xx, caching, ~24 h),
// the shared AI-training signal (AIPREF) and Cloudflare Content-Signal lines,
// WordPress virtual vs physical robots.txt, Nurevo's robots rules and filters,
// how to check, checklist, FAQ.
//
// Written 2026-12-04 (JST). Product facts come from the plugin:
// - readme.txt (0.9.2): AI crawler rules allow OAI-SearchBot, ChatGPT-User,
//   Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User; existing
//   rules such as /wp-admin/ keep applying. Training crawlers (GPTBot,
//   ClaudeBot, Google-Extended, Applebot-Extended, CCBot) are left to the
//   site's robots.txt by default; allow or block in one click; blocking does
//   not affect the AEO score. The AEO diagnosis fetches /robots.txt.
// - nurevo-webmcp.php webmcp_canary_allow_ai_crawlers_robots_txt(): runs on
//   the core robots_txt filter only when the site is public; copies the
//   Allow/Disallow path lines of the "User-agent: *" group into each added
//   group (comment: a crawler that finds a group naming it ignores "*").
// - docs/developers.md: webmcp_canary_robots_search_agents /
//   webmcp_canary_robots_training_agents filters (example adds
//   MistralAI-User, removes CCBot with array_diff).
//
// Outside facts and where they were read (2026-12-04 unless noted):
// - OpenAI "Overview of OpenAI Crawlers" (no date shown): OAI-SearchBot =
//   search, opted-out sites not shown in ChatGPT search answers, ~24 hours
//   to adjust; GPTBot = training opt-out; each setting independent;
//   ChatGPT-User = user-initiated, robots.txt rules may not apply, not used
//   to decide Search inclusion; OAI-AdsBot = ad landing pages.
// - Perplexity crawlers doc (no date): PerplexityBot surfaces and links
//   sites in search results, not used for foundation-model training;
//   Perplexity-User generally ignores robots.txt; up to 24 hours.
// - Google common crawlers page (read 2026-11-19, last updated 2026-10-30;
//   not reachable on 2026-12-04): Google-Extended is a token with no own
//   user agent; training + Gemini Apps grounding; no effect on Search;
//   AIPREF (__usage_ai-training) support planned early 2027.
// - Anthropic help 8896518 (read 2026-11-19; not reachable 2026-12-04):
//   ClaudeBot / Claude-SearchBot / Claude-User, all honour robots.txt;
//   recognises the aipref no-training signal since 2026-10-30, a robots.txt
//   group naming ClaudeBot takes precedence.
// - RFC 9309 (2022-09): 2.2.1 case-insensitive product token, matching
//   groups combined, "*" only if no group matches; 2.2.2 most octets wins,
//   allow on tie; 2.3.1.3 4xx = may access anything; 2.3.1.4 5xx = assume
//   complete disallow; 2.4 cache max 24 h; 1 not access authorization.
// - Apple "About Applebot" (2026-09-04): Applebot-Extended does not crawl,
//   only governs training use of Applebot data; content remains
//   discoverable in Spotlight, Siri and Safari; if a file names Googlebot
//   but not Applebot, Applebot follows the Googlebot rules.
// - Meta web crawlers: meta-externalagent (training foundation models or
//   indexing), meta-externalfetcher (user links, may bypass robots.txt),
//   facebookexternalhit (may bypass for security/integrity checks); up to
//   24 hours.
// - Common Crawl CCBot page: opt-out with User-agent: CCBot / Disallow: /;
//   fake CCBots exist; reverse DNS *.crawl.commoncrawl.org.
// - WordPress do_robots() / robots_txt filter: default "User-agent: *",
//   "Disallow: /wp-admin/", "Allow: /wp-admin/admin-ajax.php"; $public from
//   blog_public; since 5.3 no "Disallow: /" when discouraged.
// - Search Console robots.txt report: fetch status, issues; lines with
//   errors are ignored; domain properties; Google crawlers only.
// - Cloudflare managed robots.txt (last updated 2026-11-02): prepends
//   Content-signal: search=yes, ai-train=no and Disallow groups for AI
//   crawlers; all plans; Search Console may say "Syntax not understood".
// - Top articles read: koukoku GMO (2026-08-02, upd 11-27), Zenn yuta_yokoi
//   (04-29, upd 06-03), alejandrorioja ja (11-09), uravation x2 (07-08 upd
//   09-05 / 10-31), issoh (08-15, upd 12-04), inblog (06-05) / Flavio Copes
//   (08-07, upd 09-18), Cloudflare blog (09-15), jangwook dev.to, SEJ list
//   (2025-12-05), Playwire (2025-12-08), Contently (05-06), Hostinger
//   (11-06, upd 11-17), SEJ Anthropic (02-25).
// Not stated on purpose: shares of bot traffic, crawl-to-refer ratios,
// "percent of sites blocking", OpenAI/Microsoft AIPREF timing (not read in a
// primary source), whether a physical file beats the virtual one is stated
// as standard server behaviour, not a WordPress doc quote.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  openai: "https://developers.openai.com/api/docs/bots",
  perplexity: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
  google: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers?hl=en",
  anthropic: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
  anthropicJa: "https://support.claude.com/ja/articles/8896518",
  rfc: "https://www.rfc-editor.org/rfc/rfc9309.html",
  apple: "https://support.apple.com/en-us/119829",
  meta: "https://developers.facebook.com/docs/sharing/webmasters/web-crawlers",
  ccbot: "https://commoncrawl.org/ccbot",
  wpDoRobots: "https://developer.wordpress.org/reference/functions/do_robots/",
  wpFilter: "https://developer.wordpress.org/reference/hooks/robots_txt/",
  gscJa: "https://support.google.com/webmasters/answer/6062598?hl=ja",
  gscEn: "https://support.google.com/webmasters/answer/6062598?hl=en",
  cloudflare: "https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/",
};

const WRONG_JA = `# よくある失敗：GPTBot のグループを作ったら、/wp-admin/ の決まりが GPTBot に効かなくなった
User-agent: *
Disallow: /wp-admin/
Disallow: /members/

User-agent: OAI-SearchBot
Allow: /
# ← OAI-SearchBot はこのグループだけを見る。
#   /members/ も読んでよい、という意味になる`;

const WRONG_EN = `# Common mistake: after adding a named group, the site-wide rules stop applying to that bot
User-agent: *
Disallow: /wp-admin/
Disallow: /members/

User-agent: OAI-SearchBot
Allow: /
# <- OAI-SearchBot now reads only this group,
#    so /members/ is allowed for it`;

const TEMPLATE_JA = `# 目的：AIの検索・回答には読ませる。AIの学習には使わせない。
# （2026年12月4日時点。名前と役割は各社の公式ページで確かめた）

User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# AI検索で読んで出典に出すもの（* の決まりを書き写す）
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Allow: /

# 学習用（止めても各社の検索には影響しない、と各社が説明）
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Applebot-Extended
User-agent: CCBot
Disallow: /

# Google-Extended は止めるかどうかを別に決める（下の説明）
Sitemap: https://example.jp/sitemap.xml`;

const TEMPLATE_EN = `# Goal: AI search and answers may read the site. AI training may not.
# (As of 2026-12-04. Names and roles checked against each vendor's page.)

User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# Read pages for AI search and cite them (repeat the * rules)
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Allow: /

# Training (each vendor says blocking these does not affect its search)
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Applebot-Extended
User-agent: CCBot
Disallow: /

# Decide Google-Extended separately (see below)
Sitemap: https://example.com/sitemap.xml`;

const FILTER_PHP = `// functions.php または小さなプラグインに書く（Nurevo AEO 0.9.2）
// 学習用の「ブロック」から Google-Extended だけ外す
// （Geminiアプリの出典には出たいが、ほかの学習は止めたい場合）
add_filter('webmcp_canary_robots_training_agents', function (array $agents) {
    return array_values(array_diff($agents, array('Google-Extended')));
});

// AI検索側の許可に、別のクローラーを足す
add_filter('webmcp_canary_robots_search_agents', function (array $agents) {
    $agents[] = 'MistralAI-User';
    return $agents;
});`;

const FILTER_PHP_EN = `// In functions.php or a small plugin (Nurevo AEO 0.9.2)
// Leave Google-Extended out of the training "block"
// (you want to be a source in the Gemini app but block other training)
add_filter('webmcp_canary_robots_training_agents', function (array $agents) {
    return array_values(array_diff($agents, array('Google-Extended')));
});

// Add another crawler to the AI search allow list
add_filter('webmcp_canary_robots_search_agents', function (array $agents) {
    $agents[] = 'MistralAI-User';
    return $agents;
});`;

const CHECK_JA = `# 1) いま配信されている robots.txt を見る（キャッシュを避けて取得）
curl -s -H "Cache-Control: no-cache" https://example.jp/robots.txt

# 2) 応答コード。200 か 404 なら読める。5xx は「全部禁止」と同じ扱いになる
curl -s -o /dev/null -w "%{http_code}\\n" https://example.jp/robots.txt

# 3) 名前ごとのグループに /wp-admin/ などが書き写されているか
curl -s https://example.jp/robots.txt | grep -i -A6 "oai-searchbot"

# 4) そのクローラーを名乗ったアクセスがページで 200 になるか（403・503 は要確認）
curl -s -o /dev/null -w "%{http_code}\\n" -A "OAI-SearchBot" https://example.jp/

# 5) 実際に来ているか（ログの場所はサーバーによって違う）
grep -E "OAI-SearchBot|ChatGPT-User|Claude-SearchBot|PerplexityBot|GPTBot|ClaudeBot" access.log | tail -20`;

const CHECK_EN = `# 1) The robots.txt being served right now (ask caches for a fresh copy)
curl -s -H "Cache-Control: no-cache" https://example.com/robots.txt

# 2) Status code. 200 or 404 is readable; a 5xx is treated as "disallow everything"
curl -s -o /dev/null -w "%{http_code}\\n" https://example.com/robots.txt

# 3) Are /wp-admin/ and similar rules repeated inside each named group?
curl -s https://example.com/robots.txt | grep -i -A6 "oai-searchbot"

# 4) Does a request with that user agent get a 200 on a page? (check 403 or 503)
curl -s -o /dev/null -w "%{http_code}\\n" -A "OAI-SearchBot" https://example.com/

# 5) Are they actually visiting? (the log location depends on your server)
grep -E "OAI-SearchBot|ChatGPT-User|Claude-SearchBot|PerplexityBot|GPTBot|ClaudeBot" access.log | tail -20`;

const FOOT_JA = "ChatGPTはOpenAI、ClaudeはAnthropic, PBC、PerplexityはPerplexity AI、Google、Gemini、Google 検索、Search ConsoleはGoogle LLC、Apple、Siri、Spotlight、SafariはApple Inc.、MetaはMeta Platforms, Inc.、CloudflareはCloudflare, Inc.、Common CrawlはCommon Crawl Foundationの商標です。WordPressはWordPress Foundationの商標です。Nurevoはこれらの企業・団体と提携・協賛関係にありません。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI, Claude of Anthropic, PBC, Perplexity of Perplexity AI, Google, Gemini, Google Search and Search Console of Google LLC, Apple, Siri, Spotlight and Safari of Apple Inc., Meta of Meta Platforms, Inc., Cloudflare of Cloudflare, Inc. and Common Crawl of the Common Crawl Foundation. WordPress is a trademark of the WordPress Foundation. Nurevo is not affiliated with or endorsed by any of these companies or organizations.";

export default {
  slug: "robots-txt-ai-crawlers",
  targetQueries: [
    "robots.txt AIクローラー 学習 拒否 検索 許可",
    "GPTBot OAI-SearchBot 違い robots.txt",
    "AIクローラー 一覧 robots.txt 書き方",
    "robots.txt block AI training allow AI search",
    "GPTBot vs OAI-SearchBot robots.txt",
    "AI crawler user agents robots.txt WordPress",
  ],
  related: ["agency-ai-crawler-blocking-audit", "gemini-claude-citations", "perplexity-citations", "llms-txt", "ai-crawlers-javascript-rendering"],
  locales: {
    ja: {
      title: "AIの学習は止めて検索には出るrobots.txtの書き方 | Nurevo",
      description: "GPTBotとOAI-SearchBotなどAIクローラーを学習用・検索用・ユーザーの取得に分けた一覧と、目的別のrobots.txt、名前のグループの落とし穴、WordPressでの手順と確かめ方。",
      h1: "AIの学習は止めて、AI検索には出るrobots.txtの書き方：クローラー別の一覧と例",
      lead: "できます。AIの会社の多くは、学習に使うクローラーと、検索や回答のためにページを読むクローラーに別の名前を付けているので、robots.txt で GPTBot・ClaudeBot・Applebot-Extended・CCBot などの学習用だけを Disallow にし、OAI-SearchBot・Claude-SearchBot・PerplexityBot などの検索用は止めない、と書けば分けられます。いちばん多い失敗は、クローラーの名前でグループを作ったときに「User-agent: *」の決まり（/wp-admin/ など）がそのクローラーに効かなくなることで、名前のグループには共通の決まりを書き写す必要があります。例外は Google-Extended で、止めると Gemini の学習だけでなく Gemini アプリの回答の根拠にも使われなくなります。",
      intro: [
        "作成日：2026年12月4日（JST）。クローラーの名前と役割は、各社の公式ページ（OpenAI・Perplexity・Apple・Meta・Common Crawl は2026年12月4日、Google と Anthropic は2026年11月19日に読んだもの）で確かめました。名前は増えたり変わったりするので、設定する前に表の出典を開いてください。",
        "CloudflareやWAFがクローラーを止めていないかの確かめ方は[制作会社向けの点検手順](/guide/agency-ai-crawler-blocking-audit)、GeminiとClaudeの詳しい扱いは[GeminiとClaudeに出る仕組み](/guide/gemini-claude-citations)にまとめました。この記事は robots.txt の書き方そのものに絞ります。robots.txt はクローラーが読めるかを決めるだけで、AIの回答に出ることや順位を保証するものではありません。AIの回答は日や聞き方によって変わります。",
      ],
      sections: [
        {
          heading: "目的別の早見表",
          paragraphs: [
            "先に、よくある4つの目的ごとに何を書けばよいかを並べます。どれを選んでも、検索エンジン（Googlebot・Bingbot）は止めないのが前提です。GoogleのAIによる概要・AIモードは Googlebot が読んだページから作られるので、Googlebot を止めると通常の検索結果ごと消えます。",
          ],
          table: {
            head: ["目的", "書くこと", "注意"],
            rows: [
              ["AIの検索にも学習にも使ってよい", "何も書かなくてよい（AIの名前を書かなければ「User-agent: *」の決まりが使われる）", "* のグループで / を止めていないか確かめる"],
              ["AIの検索には出たい・学習は止めたい（いちばん多い）", "学習用の名前だけ Disallow: /。検索用は書かないか、書くなら * の決まりを書き写す", "Google-Extended を止めると Gemini アプリの根拠からも外れる"],
              ["AIにはまったく読ませたくない", "検索用・学習用・ユーザーの取得の名前をすべて Disallow: /", "ChatGPT・Claude・Perplexity の検索で出典に出なくなる。ユーザーの取得は robots.txt を守らないものがある"],
              ["一部のページだけAIに読ませたくない（会員ページなど）", "* と各グループに Disallow: /members/ などを書く", "robots.txt は鍵ではない。見せたくないページはログインで守る"],
            ],
          },
        },
        {
          heading: "AIクローラーの一覧：学習用・検索用・ユーザーの取得",
          paragraphs: [
            "AIの会社のクローラーは、役割で3つに分かれます。①学習用（AIモデルを作るために集める）、②検索用（AIの検索の索引を作り、回答で出典に出す）、③ユーザーの取得（利用者の質問やリンクに応じて、その場でページを読む）です。止めたいのが①だけなら、①の名前だけを書きます。",
          ],
          table: {
            head: ["会社", "名前", "役割", "robots.txt との関係（各社の説明）"],
            rows: [
              ["OpenAI", "GPTBot", "学習用", "Disallow で学習に使わない意思表示になる。各設定は互いに独立"],
              ["OpenAI", "OAI-SearchBot", "検索用（ChatGPTの検索）", "止めたサイトは ChatGPT の検索の回答に出ない。変更の反映に約24時間"],
              ["OpenAI", "ChatGPT-User", "ユーザーの取得", "利用者の操作によるため robots.txt が適用されないことがある。検索に出るかの判断には使わない"],
              ["Anthropic", "ClaudeBot", "学習用", "robots.txt に従う"],
              ["Anthropic", "Claude-SearchBot", "検索用（Claudeの検索の品質）", "robots.txt に従う"],
              ["Anthropic", "Claude-User", "ユーザーの取得", "robots.txt に従う。止めると利用者の検索で出にくくなる、と説明"],
              ["Perplexity", "PerplexityBot", "検索用", "基盤モデルの学習には使わない、と明記。反映に最大24時間"],
              ["Perplexity", "Perplexity-User", "ユーザーの取得", "利用者の依頼による取得のため robots.txt を一般に無視する"],
              ["Google", "Googlebot", "検索（AIによる概要・AIモードを含む）", "止めると Google 検索そのものから外れる"],
              ["Google", "Google-Extended", "学習とGeminiアプリの根拠（名前だけで、専用のクローラーはない）", "Google 検索への掲載・順位には影響しない"],
              ["Apple", "Applebot", "Siri・Spotlight などの検索", "Applebot の名前がなく Googlebot の名前があれば、Googlebot の決まりに従う"],
              ["Apple", "Applebot-Extended", "学習の可否だけ（クロールはしない）", "止めても Spotlight・Siri・Safari では引き続き見つかる、と明記"],
              ["Meta", "meta-externalagent", "基盤モデルの学習や、製品のための索引", "robots.txt で止める対象として案内されている。反映に最大24時間"],
              ["Meta", "meta-externalfetcher", "ユーザーの取得", "robots.txt を守らないことがある"],
              ["Common Crawl", "CCBot", "誰でも使える公開のクロールデータ", "User-agent: CCBot と Disallow: / で止められる。CCBot を名乗る偽物もある"],
            ],
          },
          after: [
            `出典：[OpenAI](${SRC.openai})、[Anthropic](${SRC.anthropic})（[日本語版](${SRC.anthropicJa})）、[Perplexity](${SRC.perplexity})、[Google（2026-10-30更新）](${SRC.google})、[Apple（2026-09-04）](${SRC.apple})、[Meta](${SRC.meta})、[Common Crawl](${SRC.ccbot})。上位の記事には、Anthropic の古い名前（anthropic-ai・Claude-Web）を今も使えるものとして載せていたり、Applebot-Extended を「検索用なので許可」としていたりするものがありました。Apple の説明では Applebot-Extended はクロールをせず、学習に使うかどうかだけを決める名前です。`,
          ],
        },
        {
          heading: "いちばん多い失敗：名前のグループを作ると「*」の決まりが効かなくなる",
          paragraphs: [
            `robots.txt の標準（[RFC 9309](${SRC.rfc}) 2.2.1）では、クローラーは自分の名前に合うグループを探し、合うものがなかったときだけ「User-agent: *」のグループに従います。つまり、OAI-SearchBot の名前でグループを作った時点で、OAI-SearchBot は * のグループを読まなくなります。* に書いた /wp-admin/ や会員ページの Disallow は、そのクローラーには効きません。`,
          ],
          code: WRONG_JA,
          after: [
            "直し方は、名前のグループの中にも同じ Disallow を書き写すことです。もうひとつの方法は、検索用の名前をそもそも書かないことです。名前がなければ * の決まりがそのまま使われるので、「学習用だけ止める」なら学習用の名前だけを書くのがいちばん事故が少ない書き方です。",
            "同じ RFC の 2.2.2 では、Allow と Disallow のどちらが効くかは「パスがより長く一致した行」で決まり、同じ長さなら Allow が使われます。書いた順番は関係ありません。上位の記事には「Allow が Disallow より優先」と書くものがありましたが、「Disallow: /wp-admin/」と「Allow: /」が並んでいれば、/wp-admin/ のほうが長く一致するので /wp-admin/ は止まったままです。名前の大文字・小文字は区別されません。",
          ],
        },
        {
          heading: "テンプレート：AIの検索には出る・学習は止める",
          paragraphs: [
            "WordPress の標準の robots.txt に、検索用と学習用のグループを足した例です。検索用の6つは1つのグループに User-agent 行を並べ、* の決まりを書き写しています。学習用は1つのグループでまとめて Disallow: / にしています。",
          ],
          code: TEMPLATE_JA,
          after: [
            "Google-Extended をこのテンプレートに入れていないのは、Google の説明では Google-Extended が「Gemini の学習」と「Gemini アプリなどでの回答の根拠（グラウンディング）」をまとめて管理していて、片方だけを止められないからです。Gemini アプリで出典として出たいなら止めない、学習を止めることを優先するなら Disallow にする、のどちらかを選びます。どちらにしても Google 検索の AIによる概要・AIモードには影響しません。",
            "meta-externalagent も、Meta の説明では学習だけでなく「製品のための索引」にも使われるため、止めるかどうかは Meta のサービスでの見え方とあわせて決めてください。ここに挙げていない学習用の名前も多くあります。名前の一覧を丸ごと貼るより、各社の公式ページで役割を確かめた名前だけを書くほうが、間違って検索用を止める事故を防げます。",
          ],
        },
        {
          heading: "robots.txt でできないこと",
          list: [
            `鍵の代わりにはならない：RFC 9309 は「この決まりはアクセスの許可の仕組みではない」としています（[第1章](${SRC.rfc})）。従うかどうかはクローラー次第です。`,
            "ユーザーの取得は止まらないことがある：ChatGPT-User は robots.txt が適用されないことがあり、Perplexity-User は一般に無視し、meta-externalfetcher も守らないことがある、と各社が書いています。確実に止めたいページは、ログインやサーバー側の制限で守ります。",
            "すぐには反映されない：OpenAI は約24時間、Perplexity と Meta は最大24時間としています。RFC 9309 でもクローラーは robots.txt を最大24時間キャッシュしてよいとされています。",
            "robots.txt 自体のエラーに注意：robots.txt が 404 などの4xxならクローラーはどこでも読んでよい扱い、500 などの5xxなら「全部禁止」と同じ扱いになります（RFC 9309 2.3.1.3・2.3.1.4）。サーバーが重いときに5xxを返すと、意図せずAIの検索から外れます。",
            "ページの中身の使い方までは決められない：AIの回答で引用する長さなどは robots.txt では指定できません。Google の検索では nosnippet などのメタタグが別にあります。",
          ],
        },
        {
          heading: "新しい動き：学習の可否を伝える共通の書き方（AIPREF）と Cloudflare の Content-Signal",
          paragraphs: [
            "IETF で、学習に使ってよいかを会社ごとの名前ではなく共通の書き方で伝える仕組み（AIPREF）の草案が議論されています。Google は2027年の初めにこの共通の信号（「user-agent: __usage_ai-training」）に対応する予定とし、Anthropic は2026年10月30日からこの信号を認識し始めたうえで、ClaudeBot を名指しした robots.txt の決まりがあればそちらを優先するとしています（どちらも2026年11月19日に読んだ公式ページ）。まだ草案で、対応する会社も時期もそろっていないため、当面は会社ごとの名前で書き、共通の書き方は足すとしても補いにとどめるのが安全です。",
            `Cloudflare の「管理された robots.txt」（[2026-11-02更新](${SRC.cloudflare})）を有効にすると、サイトの robots.txt の前に「Content-signal: search=yes, ai-train=no」という行と、GPTBot・ClaudeBot・Google-Extended・Applebot-Extended・CCBot・meta-externalagent などの Disallow が足されます。全プランで使えます。Cloudflare 自身が、Search Console が Content-Signal の行を「構文を認識できない」と表示することがあると書いています。自分で書いた robots.txt と Cloudflare が足した行が食い違っていないか、実際に配信されている robots.txt で確かめてください。`,
          ],
        },
        {
          heading: "WordPress での手順",
          paragraphs: [
            `WordPress は、サーバーに robots.txt のファイルがなければ、/robots.txt へのアクセスにその場で中身を作って返します（仮想 robots.txt）。標準の中身は「User-agent: *」「Disallow: /wp-admin/」「Allow: /wp-admin/admin-ajax.php」で、プラグインやテーマは robots_txt フィルターで行を足せます（[do_robots()](${SRC.wpDoRobots})・[robots_txt フィルター](${SRC.wpFilter})）。「検索エンジンがサイトをインデックスしないようにする」にチェックを入れても、5.3 以降は robots.txt に「Disallow: /」は出ず、ページのメタタグで伝える形に変わっています。`,
            "一方、サーバーの公開フォルダに robots.txt の実ファイルを置くと、通常の WordPress のサーバー設定ではそのファイルがそのまま返され、仮想 robots.txt もプラグインが足す行も使われません。SEOプラグインの robots.txt 編集画面には、実ファイルを書き換えるものと、仮想 robots.txt に行を足すものがあります。どれが効いているかは、ブラウザで /robots.txt を開いて確かめるのが確実です。",
          ],
          list: [
            "ブラウザで /robots.txt を開き、実際に配信されている中身を保存しておく（変更前の記録）",
            "サーバーに robots.txt の実ファイルがあるか確かめる。あれば、そのファイルを直接編集するか、消して仮想 robots.txt に任せるかを決める",
            "SEOプラグイン・セキュリティプラグイン・Cloudflare が robots.txt に行を足していないか確かめる",
            "学習用だけ止めるなら、学習用の名前だけを Disallow: / で書く。検索用の名前を書く場合は * の決まりを書き写す",
            "Google-Extended と meta-externalagent を止めるかどうかを、Gemini アプリ・Meta での見え方とあわせて決める",
            "下の確かめ方で、配信された中身と応答コードを確認する",
            "変更した日をメモし、1〜2日あけてアクセスログで検索用のクローラーが来ているかを見る",
          ],
        },
        {
          heading: "Nurevo AEO を使う場合",
          paragraphs: [
            "Nurevo AEO（無料のWordPressプラグイン）は、上のテンプレートと同じ考え方で仮想 robots.txt に行を足します。AI検索で使われる6つ（OAI-SearchBot・ChatGPT-User・Claude-SearchBot・Claude-User・PerplexityBot・Perplexity-User）にはグループを作って Allow: / とし、そのとき * のグループにある Allow・Disallow の行（/wp-admin/ など）を各グループに自動で書き写します。上で説明した「名前のグループを作ると * が効かなくなる」事故を防ぐためです。",
            "学習用（GPTBot・ClaudeBot・Google-Extended・Applebot-Extended・CCBot）は、初期設定では何も書かず、サイトの robots.txt に任せます。設定画面で「許可」か「ブロック」をワンクリックで選べ、ブロックしても AEO スコアは下がりません。ただし「ブロック」には Google-Extended も含まれるので、Gemini アプリの出典には出たい場合は、次のフィルターで Google-Extended だけ外せます。検索用の名前を足すこともできます。",
          ],
          code: FILTER_PHP,
          after: [
            "サイトが「検索エンジンがサイトをインデックスしないようにする」になっているとき、または robots.txt の実ファイルがあるときは、Nurevo が足す行は出ません。無料のAI対応チェックと、プラグインの診断は、公開されている /robots.txt を実際に取得して、AI検索のクローラーを止めていないかを確かめます。",
          ],
        },
        {
          heading: "確かめ方",
          paragraphs: [
            "見るのは、①実際に配信されている robots.txt の中身、②その応答コード、③名前のグループへの書き写し、④クローラーを名乗ったアクセスへの応答、⑤アクセスログの5つです。④で 403 や 503、確認画面が返るなら、robots.txt ではなく WAF やセキュリティの設定が止めています（[点検手順](/guide/agency-ai-crawler-blocking-audit)）。",
          ],
          code: CHECK_JA,
          after: [
            `Google Search Console の [robots.txt レポート](${SRC.gscJa})では、Google が最後に robots.txt を取得した日時・応答・エラーのある行が分かります。エラーのある行は無視されます。ただし見られるのは Google のクローラーの取得だけで、OpenAI や Anthropic の名前の決まりが意図どおりかは、上の①〜⑤で確かめます。ログのアクセスが本物かは、各社が公開しているIPの一覧（OpenAI・Perplexity・Anthropic）や逆引きDNS（Common Crawl）で照らし合わせます。`,
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "Googlebot・Bingbot を止めていない",
            "学習用（GPTBot・ClaudeBot・Applebot-Extended・CCBot など）と検索用（OAI-SearchBot・Claude-SearchBot・PerplexityBot など）を分けて書いた",
            "名前のグループに、* の Disallow（/wp-admin/ や会員ページ）を書き写した",
            "Google-Extended を止めるかどうかを、Gemini アプリへの影響を踏まえて決めた",
            "古い名前（anthropic-ai・Claude-Web）だけに頼っていない",
            "robots.txt が 200 で返り、5xx を返していない",
            "robots.txt の実ファイル・SEOプラグイン・Cloudflare のどれが中身を決めているか分かっている",
            "見せたくないページは robots.txt ではなくログインで守っている",
            "WAF・セキュリティプラグインが検索用のクローラーに 403 を返していない",
            "変更した日を記録し、24時間以上あけてログと回答を確かめる",
          ],
        },
      ],
      faqs: [
        { q: "GPTBot を止めると、ChatGPT の検索に出なくなりますか？", a: "OpenAI の説明では、GPTBot は学習用で、ChatGPT の検索に出るかは OAI-SearchBot で決まり、各設定は互いに独立しています。OAI-SearchBot を止めていなければ、GPTBot を止めても検索の読み込みは続きます。" },
        { q: "「User-agent: *」で全部許可していれば、AIのクローラーの名前は書かなくてよいですか？", a: "はい。名前のグループがなければ、クローラーは * のグループに従います。AIにすべて読ませてよいなら書く必要はありません。名前を書くのは、学習用を止めたいときや、特定のクローラーだけ扱いを変えたいときです。" },
        { q: "Google-Extended を止めると、AIによる概要から消えますか？", a: "Google は、Google-Extended は Google 検索への掲載にも順位にも影響しないとしています。AIによる概要・AIモードは Googlebot が読んだページから作られます。影響するのは Gemini の学習と Gemini アプリなどでの回答の根拠です。" },
        { q: "Applebot-Extended を止めると、Siri や Spotlight に出なくなりますか？", a: "Apple の説明では、Applebot-Extended はクロールをせず、Applebot が集めたデータを学習に使うかどうかだけを決めます。止めても Spotlight・Siri・Safari では引き続き見つかる、と明記されています。" },
        { q: "Perplexity-User や ChatGPT-User を robots.txt で止められますか？", a: "Perplexity は Perplexity-User が robots.txt を一般に無視するとし、OpenAI も ChatGPT-User には robots.txt が適用されないことがあるとしています。どちらも利用者の依頼でその場でページを読むためです。確実に止めたいページはログインなどで守ってください。" },
        { q: "robots.txt を変えてから、どれくらいで反映されますか？", a: "OpenAI は約24時間、Perplexity と Meta は最大24時間としています。RFC 9309 でもキャッシュは最大24時間が目安です。AIの回答に出るかどうかは設定とは別にAIが決めるので、変更日を記録して数日あけて確かめます。" },
        { q: "WordPress で robots.txt を書き換えたのに、変わりません。", a: "サーバーに robots.txt の実ファイルがあると、仮想 robots.txt やプラグインが足す行は使われません。Cloudflare の管理された robots.txt が行を足していることもあります。ブラウザで /robots.txt を開き、実際に配信されている中身を確かめてください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "AIのクローラーを止めていないか確かめる",
        body: "無料チェックは登録不要です。URLを入れると、公開されている robots.txt を実際に読み、AI検索のクローラーを止めていないか、構造化データと llms.txt の状態とあわせて分かります。WordPressなら無料のプラグインで、検索用の6つの許可（/wp-admin/ などの決まりも書き写す）と、学習用の許可・ブロックの選択をまとめて設定できます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "robots.txt for AI Bots: Block Training, Stay in AI Search | Nurevo",
      description: "AI crawlers split into training, search and user fetchers, robots.txt templates by goal, the named-group trap that drops your * rules, WordPress steps and how to check.",
      h1: "robots.txt for AI crawlers: block AI training and stay in AI search, bot by bot",
      lead: "Yes, you can. Most AI companies use different names for the crawler that collects training data and the crawler that reads pages for search and answers, so you can disallow only the training names (GPTBot, ClaudeBot, Applebot-Extended, CCBot and so on) and leave the search names (OAI-SearchBot, Claude-SearchBot, PerplexityBot and so on) alone. The most common mistake is creating a group for a named crawler and forgetting that it then ignores your \"User-agent: *\" rules, such as /wp-admin/, so those rules must be repeated inside the named group. The exception is Google-Extended: blocking it stops use for Gemini training and also for grounding answers in the Gemini app.",
      intro: [
        "Written December 4, 2026 (JST). Crawler names and roles were checked against each vendor's own page (OpenAI, Perplexity, Apple, Meta and Common Crawl on December 4, 2026; Google and Anthropic on November 19, 2026). Names get added and changed, so open the sources in the table before you change anything.",
        "How to check that Cloudflare or a WAF is not blocking crawlers is covered in [the audit steps for agencies](/guide/agency-ai-crawler-blocking-audit), and Gemini and Claude in detail in [how Gemini and Claude cite websites](/guide/gemini-claude-citations). This guide is only about writing robots.txt. robots.txt decides whether crawlers may read your pages; it does not guarantee that you appear in AI answers or where. AI answers vary by day and by how the question is asked.",
      ],
      sections: [
        {
          heading: "Quick answer by goal",
          paragraphs: [
            "Here is what to write for the four most common goals. In every case, search engines (Googlebot, Bingbot) stay allowed. Google's AI Overviews and AI Mode are built from pages Googlebot has read, so blocking Googlebot removes you from regular search results too.",
          ],
          table: {
            head: ["Goal", "What to write", "Watch out for"],
            rows: [
              ["AI may use the site for search and training", "Nothing. Without AI names, crawlers use your \"User-agent: *\" rules", "Make sure the * group does not disallow /"],
              ["Stay in AI search, block training (most common)", "Disallow: / for the training names only. Leave the search names out, or repeat the * rules if you list them", "Blocking Google-Extended also removes you from grounding in the Gemini app"],
              ["Keep AI out entirely", "Disallow: / for the search, training and user-fetch names", "You will not be cited in ChatGPT, Claude or Perplexity search. Some user fetchers do not follow robots.txt"],
              ["Keep AI off some pages (e.g. members' area)", "Disallow: /members/ in * and in every named group", "robots.txt is not a lock. Protect private pages with a login"],
            ],
          },
        },
        {
          heading: "AI crawler list: training, search and user fetchers",
          paragraphs: [
            "AI company crawlers fall into three roles: (1) training, collecting content to build models; (2) search, building an index for AI search and citing pages in answers; and (3) user fetchers, reading a page on the spot because a user asked or shared a link. If you only want to stop (1), list only the names in (1).",
          ],
          table: {
            head: ["Company", "Name", "Role", "robots.txt (as the vendor describes it)"],
            rows: [
              ["OpenAI", "GPTBot", "Training", "Disallowing it signals that content should not be used for training. Each setting is independent"],
              ["OpenAI", "OAI-SearchBot", "Search (ChatGPT search)", "Opted-out sites are not shown in ChatGPT search answers. About 24 hours to take effect"],
              ["OpenAI", "ChatGPT-User", "User fetcher", "User-initiated, so robots.txt rules may not apply. Not used to decide search inclusion"],
              ["Anthropic", "ClaudeBot", "Training", "Follows robots.txt"],
              ["Anthropic", "Claude-SearchBot", "Search (Claude search quality)", "Follows robots.txt"],
              ["Anthropic", "Claude-User", "User fetcher", "Follows robots.txt. Blocking it may reduce visibility in user-directed search"],
              ["Perplexity", "PerplexityBot", "Search", "Explicitly not used for foundation-model training. Up to 24 hours to take effect"],
              ["Perplexity", "Perplexity-User", "User fetcher", "Generally ignores robots.txt because a user requested the fetch"],
              ["Google", "Googlebot", "Search (including AI Overviews and AI Mode)", "Blocking it removes you from Google Search itself"],
              ["Google", "Google-Extended", "Training and Gemini app grounding (a token only, no crawler of its own)", "No effect on inclusion or ranking in Google Search"],
              ["Apple", "Applebot", "Search in Siri, Spotlight and more", "If Applebot is not named but Googlebot is, Applebot follows the Googlebot rules"],
              ["Apple", "Applebot-Extended", "Training use only (does not crawl)", "Content stays discoverable in Spotlight, Siri and Safari"],
              ["Meta", "meta-externalagent", "Training foundation models or indexing for products", "Given as the crawler to disallow. Up to 24 hours"],
              ["Meta", "meta-externalfetcher", "User fetcher", "May bypass robots.txt"],
              ["Common Crawl", "CCBot", "Open crawl data anyone can use", "User-agent: CCBot with Disallow: / opts out. Fake CCBots exist"],
            ],
          },
          after: [
            `Sources: [OpenAI](${SRC.openai}), [Anthropic](${SRC.anthropic}), [Perplexity](${SRC.perplexity}), [Google (updated 2026-10-30)](${SRC.google}), [Apple (2026-09-04)](${SRC.apple}), [Meta](${SRC.meta}), [Common Crawl](${SRC.ccbot}). Some top-ranking articles still list Anthropic's old names (anthropic-ai, Claude-Web) as current, or put Applebot-Extended under "search crawlers to allow". Apple says Applebot-Extended does not crawl at all; it only decides whether Applebot's data may be used for training.`,
          ],
        },
        {
          heading: "The most common mistake: a named group drops your * rules",
          paragraphs: [
            `Under the robots.txt standard ([RFC 9309](${SRC.rfc}) section 2.2.1), a crawler looks for a group matching its name and only falls back to "User-agent: *" when none matches. So as soon as you write a group for OAI-SearchBot, OAI-SearchBot stops reading the * group, and the /wp-admin/ or members-area rules you wrote there no longer apply to it.`,
          ],
          code: WRONG_EN,
          after: [
            "The fix is to repeat the same Disallow lines inside the named group. The other fix is not to name the search crawlers at all: with no named group they keep using the * rules, so \"block training only\" is safest when you list only the training names.",
            "Section 2.2.2 of the same RFC says the line with the longest matching path wins, and Allow wins a tie; the order of lines does not matter. Some top articles say \"Allow beats Disallow\", but with \"Disallow: /wp-admin/\" and \"Allow: /\" in one group, /wp-admin/ is the longer match and stays blocked. Names are matched case-insensitively.",
          ],
        },
        {
          heading: "Template: stay in AI search, block training",
          paragraphs: [
            "This is WordPress's default robots.txt with a search group and a training group added. The six search names share one group (several User-agent lines may start a group) with the * rules repeated. The training names share one group with Disallow: /.",
          ],
          code: TEMPLATE_EN,
          after: [
            "Google-Extended is left out because, according to Google, it covers Gemini training and grounding in the Gemini app and similar products together; you cannot block one and keep the other. If you want to be a source in the Gemini app, leave it allowed; if blocking training matters more, disallow it. Either way, Google Search's AI Overviews and AI Mode are not affected.",
            "Meta says meta-externalagent is used for indexing content for its products as well as training, so decide on it together with how you want to appear in Meta's services. There are many other training names. Listing only names whose role you have checked on the vendor's page avoids blocking a search crawler by mistake, which pasting a long list from elsewhere often does.",
          ],
        },
        {
          heading: "What robots.txt cannot do",
          list: [
            `It is not a lock: RFC 9309 says the rules "are not a form of access authorization" ([section 1](${SRC.rfc})). Compliance is up to the crawler.`,
            "User fetchers may not stop: vendors say ChatGPT-User's robots.txt rules may not apply, Perplexity-User generally ignores robots.txt and meta-externalfetcher may bypass it. Protect pages that must stay private with a login or server-side restrictions.",
            "It is not instant: OpenAI says about 24 hours, Perplexity and Meta up to 24 hours. RFC 9309 also lets crawlers cache robots.txt for up to 24 hours.",
            "Errors on robots.txt itself matter: a 4xx such as 404 means crawlers may read anything; a 5xx means they must assume everything is disallowed (RFC 9309 sections 2.3.1.3 and 2.3.1.4). A server returning 5xx under load can drop you out of AI search by accident.",
            "It does not control how content is used in answers: robots.txt cannot set quote lengths. In Google Search that is what nosnippet and similar meta tags are for.",
          ],
        },
        {
          heading: "What's new: a shared training signal (AIPREF) and Cloudflare's Content-Signal",
          paragraphs: [
            "The IETF is discussing a draft (AIPREF) for stating training preferences in one shared way rather than per company. Google plans to support the shared signal (\"user-agent: __usage_ai-training\") in early 2027, and Anthropic says it began recognising the signal on October 30, 2026, with a robots.txt rule naming ClaudeBot taking precedence (both from official pages read on November 19, 2026). It is still a draft and support and timing differ by company, so keep writing per-company names for now and treat the shared form as an addition at most.",
            `Turning on Cloudflare's managed robots.txt ([updated 2026-11-02](${SRC.cloudflare})) prepends a \"Content-signal: search=yes, ai-train=no\" line and Disallow groups for GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, meta-externalagent and others to your own robots.txt. It is available on all plans. Cloudflare notes that Search Console may report the Content-Signal lines as \"Syntax not understood\". Check the robots.txt actually being served to make sure your own rules and Cloudflare's lines do not contradict each other.`,
          ],
        },
        {
          heading: "Steps on WordPress",
          paragraphs: [
            `When there is no robots.txt file on the server, WordPress builds one on the fly for requests to /robots.txt (the virtual robots.txt). By default it contains "User-agent: *", "Disallow: /wp-admin/" and "Allow: /wp-admin/admin-ajax.php", and plugins and themes can add lines through the robots_txt filter ([do_robots()](${SRC.wpDoRobots}), [robots_txt filter](${SRC.wpFilter})). Since WordPress 5.3, ticking \"Discourage search engines from indexing this site\" no longer writes \"Disallow: /\"; a robots meta tag is used instead.`,
            "If you put a physical robots.txt file in the web root, a standard WordPress server setup serves that file as is, and neither the virtual robots.txt nor lines added by plugins are used. Some SEO plugins' robots.txt editors rewrite a physical file and others add lines to the virtual one. The reliable way to know which is in effect is to open /robots.txt in a browser.",
          ],
          list: [
            "Open /robots.txt in a browser and save what is served now (your before snapshot)",
            "Check whether a physical robots.txt exists. If so, decide whether to edit it directly or delete it and use the virtual one",
            "Check whether SEO or security plugins, or Cloudflare, add lines to robots.txt",
            "To block training only, list only the training names with Disallow: /. If you list search names, repeat the * rules",
            "Decide on Google-Extended and meta-externalagent with the Gemini app and Meta's services in mind",
            "Check the served file and status codes with the commands below",
            "Note the date and, a day or two later, look for search crawlers in your access logs",
          ],
        },
        {
          heading: "If you use Nurevo AEO",
          paragraphs: [
            "Nurevo AEO, a free WordPress plugin, adds lines to the virtual robots.txt in the same way as the template above. It writes a group with Allow: / for the six crawlers AI search uses (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) and automatically copies the Allow and Disallow lines of your * group, such as /wp-admin/, into each one, which prevents the named-group mistake described above.",
            "Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) get nothing by default, so your own robots.txt decides. In Settings you can allow or block them in one click, and blocking does not lower your AEO score. The block includes Google-Extended, so if you want to stay a source in the Gemini app, remove it with the filter below. You can also add search crawlers.",
          ],
          code: FILTER_PHP_EN,
          after: [
            "Nurevo adds no lines when the site is set to discourage search engines or when a physical robots.txt exists. The free AI readiness check and the plugin's diagnosis fetch your public /robots.txt and check that AI search crawlers are not blocked.",
          ],
        },
        {
          heading: "How to check",
          paragraphs: [
            "Check five things: (1) the robots.txt actually served, (2) its status code, (3) whether rules are repeated in named groups, (4) the response to a request using a crawler's user agent, and (5) your access logs. If (4) returns 403, 503 or a challenge page, a WAF or security setting is blocking the crawler, not robots.txt ([audit steps](/guide/agency-ai-crawler-blocking-audit)).",
          ],
          code: CHECK_EN,
          after: [
            `Google Search Console's [robots.txt report](${SRC.gscEn}) shows when Google last fetched robots.txt, the response and any lines with errors (lines with errors are ignored). It only covers Google's crawlers, so check the OpenAI, Anthropic and other groups with steps (1) to (5). To confirm a logged visit is genuine, compare it with the IP lists the vendors publish (OpenAI, Perplexity, Anthropic) or reverse DNS (Common Crawl).`,
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Googlebot and Bingbot are not blocked",
            "Training names (GPTBot, ClaudeBot, Applebot-Extended, CCBot and so on) and search names (OAI-SearchBot, Claude-SearchBot, PerplexityBot and so on) are handled separately",
            "Named groups repeat the * Disallow lines (/wp-admin/, members' pages)",
            "You decided on Google-Extended knowing its effect on the Gemini app",
            "You do not rely only on old names (anthropic-ai, Claude-Web)",
            "robots.txt returns 200, never a 5xx",
            "You know whether a physical file, an SEO plugin or Cloudflare decides what is served",
            "Private pages are protected by a login, not robots.txt",
            "No WAF or security plugin returns 403 to search crawlers",
            "You recorded the change date and check logs and answers after 24 hours or more",
          ],
        },
      ],
      faqs: [
        { q: "If I block GPTBot, will I disappear from ChatGPT search?", a: "OpenAI says GPTBot is for training, appearing in ChatGPT search depends on OAI-SearchBot, and each setting is independent. If OAI-SearchBot is allowed, blocking GPTBot does not stop reading for search." },
        { q: "If \"User-agent: *\" allows everything, do I need to list AI crawlers at all?", a: "No. With no named group, crawlers follow the * group. If AI may read everything, you do not need to name them. Name them when you want to block training or treat one crawler differently." },
        { q: "Will blocking Google-Extended remove me from AI Overviews?", a: "Google says Google-Extended does not affect inclusion or ranking in Google Search. AI Overviews and AI Mode are built from pages Googlebot reads. Google-Extended affects Gemini training and grounding in the Gemini app and similar products." },
        { q: "Will blocking Applebot-Extended remove me from Siri or Spotlight?", a: "Apple says Applebot-Extended does not crawl; it only decides whether data Applebot collected may be used for training. Apple states that your content remains discoverable in Spotlight, Siri and Safari." },
        { q: "Can robots.txt stop Perplexity-User or ChatGPT-User?", a: "Perplexity says Perplexity-User generally ignores robots.txt, and OpenAI says robots.txt rules may not apply to ChatGPT-User, because both fetch a page on a user's request. Protect pages that must stay private with a login." },
        { q: "How long do robots.txt changes take?", a: "OpenAI says about 24 hours; Perplexity and Meta say up to 24 hours. RFC 9309 also suggests caching for at most 24 hours. Whether you appear in AI answers is decided by the AI separately, so note the date and check a few days later." },
        { q: "I changed robots.txt in WordPress but nothing changed.", a: "If a physical robots.txt file exists on the server, the virtual robots.txt and lines added by plugins are not used. Cloudflare's managed robots.txt may also add lines. Open /robots.txt in a browser to see what is actually served." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check that you are not blocking AI crawlers",
        body: "The free check needs no sign-up. Enter a URL and it reads your public robots.txt to see whether AI search crawlers are blocked, along with your structured data and llms.txt. On WordPress, the free plugin allows the six search crawlers (with your /wp-admin/ rules copied in) and lets you allow or block training crawlers in one place.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
