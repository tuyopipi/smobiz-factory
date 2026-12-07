// Content page: how a business or website appears in ChatGPT answers - the two
// routes (what the model learned vs ChatGPT search), what OpenAI documents and
// does not, the four OpenAI crawlers, "named" vs "cited", the facts a page
// needs by business type, shopping and ads in one paragraph each, WordPress
// steps with Nurevo AEO, how to check by hand / utm_source / server logs, and
// what to do when ChatGPT gets you wrong.
//
// Rewritten 2026-12-07 (JST, Monday skyscraper rewrite of the 2026-10 short
// six-step page). Slug stays "appear-in-chatgpt"; the file name is historical.
// Kept separate from perplexity-citations, google-ai-overviews-citations,
// gemini-claude-citations (other engines), robots-txt-ai-crawlers (all bots),
// chatgpt-shopping-product-feed (shopping feeds), ai-search-ads-vs-aeo (ads),
// measure-ai-visibility (measurement in general) and fix-business-listings-ai-search.
//
// Product facts (plugin readme 0.9.2, nurevo-webmcp.php):
// - AI crawler rules allow OAI-SearchBot and ChatGPT-User (and the Claude /
//   Perplexity search crawlers) in the virtual robots.txt; the site's own rules
//   such as /wp-admin/ are repeated in those groups; training crawlers
//   (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) are left to
//   the site's robots.txt by default, one-click allow or block.
// - Site types Local business / Online shop / B2B-SaaS decide what is
//   published; adds missing facts into Yoast / Rank Math / AIOSEO / Slim SEO
//   graphs; SEO SIMPLE PACK and VK All in One Expansion Unit supported since
//   0.9.1 without duplicate structured data; Nurevo FAQ block -> FAQPage only
//   on the page that shows it; llms.txt.
// - Free AI check (Free/Standard): Perplexity, three unbranded questions a
//   month. Pro AI visibility (beta, from 14,800 JPY / USD 99 a month):
//   Perplexity now, ChatGPT once configured. ChatGPT is NOT measured today -
//   stated in the copy.
// - aeo-signals-ai-answers-study: 62 local businesses, rho = 0.03 between the
//   on-site score and Perplexity appearance.
//
// Outside facts:
// - OpenAI help 9237897 "ChatGPT search" (read 2026-12-07, "updated over a
//   month ago"): searches automatically when a question may benefit from web
//   information, or manually; inline citations, Sources button; may share
//   disassociated queries with third-party search providers such as Bing;
//   general location from IP may be shared with providers. Nothing on local
//   data sources, ranking, or how sites get in.
// - OpenAI "Overview of OpenAI crawlers" (developers.openai.com/api/docs/bots):
//   could not be re-fetched on 2026-12-07 (permission prompt timed out); the
//   points used were read on 2026-12-04 for robots-txt-ai-crawlers and
//   2026-11-22 for chatgpt-shopping-product-feed / ai-search-ads-vs-aeo:
//   OAI-SearchBot decides ChatGPT search results, opted-out sites not shown in
//   ChatGPT search answers, ~24 hours; GPTBot training, independent;
//   ChatGPT-User user-initiated, robots.txt may not apply, not used to decide
//   search inclusion; OAI-AdsBot only visits pages submitted as ads.
// - OpenAI Publishers and Developers FAQ 12627856: utm_source=chatgpt.com
//   (confirmed earlier for measure-ai-visibility; not re-fetched today).
// - OpenAI ads posts (read 2026-11-22 for ai-search-ads-vs-aeo): "Ads do not
//   influence the answers ChatGPT gives you" (2026-01-16); launched in Japan
//   for Free and Go (2026-08-11 update).
// - chatgpt.com/merchants (read 2026-11-22): shopping live for US users;
//   merchants apply (Japan in HQ list); feed not required if crawled.
// - Ahrefs "How to rank on ChatGPT" (2026-03-13, read via summary 2026-12-07):
//   75,000-brand correlation study (YouTube mentions strongest), SparkToro
//   (<1 in 100 chance of the same brand list), freshness study. Stated as
//   Ahrefs' figures, correlation only.
// - Top articles read 2026-12-07: GMO koukoku.jp x3 (2026-09-07 upd 11-27;
//   07-18 upd 10-26; 08-15 upd 10-26), issoh 3166 (upd 2026-11-01), Ahrefs ja
//   track-ai-visibility (upd 09-21), Meltwater jp LLMO (upd 09-10) / HubSpot
//   (upd 2026-07-29), Semrush (2026-01-28), Ahrefs (2026-03-13), SEO.com
//   (upd 09-17), Thrive (09-02), Rankability (09-09), The Plus Addons
//   (05-27).
// Not stated on purpose: the "87% of citations match Bing's top 20" figure
// (no linked source in any article read), market shares, "3-6 months",
// ranking weights, which index or map data ChatGPT uses for places, whether
// ChatGPT reads llms.txt or schema (no official statement found).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  search: "https://help.openai.com/en/articles/9237897-chatgpt-search",
  bots: "https://developers.openai.com/api/docs/bots",
  faq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  ads: "https://openai.com/index/our-approach-to-advertising-and-expanding-access/",
  merchants: "https://chatgpt.com/merchants/",
  ahrefs: "https://ahrefs.com/blog/how-to-rank-on-chatgpt",
};

const ROBOTS_JA = `# ChatGPTの検索に出たいが、学習には使わせない場合の例
User-agent: OAI-SearchBot
Allow: /
Disallow: /wp-admin/

User-agent: ChatGPT-User
Allow: /
Disallow: /wp-admin/

User-agent: GPTBot
Disallow: /

# 学習も許可する場合は、GPTBot のグループを消すか Allow: / にします。
# 名前のグループを作ると、そのクローラーは User-agent: * の決まりを見なくなるため、
# /wp-admin/ などの決まりも各グループに書き直します。`;

const ROBOTS_EN = `# Appear in ChatGPT search, but keep content out of training
User-agent: OAI-SearchBot
Allow: /
Disallow: /wp-admin/

User-agent: ChatGPT-User
Allow: /
Disallow: /wp-admin/

User-agent: GPTBot
Disallow: /

# To allow training as well, delete the GPTBot group or change it to Allow: /.
# A crawler that finds a group with its own name ignores "User-agent: *",
# so repeat rules such as /wp-admin/ inside each named group.`;

const CURL_JA = `# 1) robots.txt に OpenAI のクローラーの行があるか
curl -s https://example.jp/robots.txt | grep -i -A3 "OAI-SearchBot\\|ChatGPT-User\\|GPTBot"

# 2) OAI-SearchBot を名乗ったアクセスに 200 が返るか（名前で止めていないかの確認）
curl -s -o /dev/null -w "%{http_code}\\n" \\
  -A "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot" \\
  https://example.jp/

# 3) アクセスログに来ているか、エラーになっていないか（ログの場所はサーバーによって違います）
grep -E "OAI-SearchBot|ChatGPT-User" access.log | awk '{print $9}' | sort | uniq -c`;

const CURL_EN = `# 1) Does robots.txt have lines for OpenAI's crawlers?
curl -s https://example.com/robots.txt | grep -i -A3 "OAI-SearchBot\\|ChatGPT-User\\|GPTBot"

# 2) Does a request that says it is OAI-SearchBot get a 200? (checks blocking by name only)
curl -s -o /dev/null -w "%{http_code}\\n" \\
  -A "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot" \\
  https://example.com/

# 3) Are they in your access log, and do they get errors? (log location depends on your host)
grep -E "OAI-SearchBot|ChatGPT-User" access.log | awk '{print $9}' | sort | uniq -c`;

const FOOT_JA = "ChatGPTはOpenAIの商標です。Bing・CopilotはMicrosoft Corporation、Google・YouTubeはGoogle LLC、PerplexityはPerplexity AI、AhrefsはAhrefs Pte. Ltd.の商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WooCommerce、WordPressはそれぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。";
const FOOT_EN = "ChatGPT is a trademark of OpenAI. Bing and Copilot are trademarks of Microsoft Corporation, Google and YouTube of Google LLC, Perplexity of Perplexity AI and Ahrefs of Ahrefs Pte. Ltd. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WooCommerce and WordPress are trademarks or registered trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.";

export default {
  slug: "appear-in-chatgpt",
  targetQueries: [
    "ChatGPT 載る方法",
    "ChatGPT 自社 表示 対策",
    "ChatGPT 検索 引用される",
    "how to appear in ChatGPT",
    "how to get cited by ChatGPT",
    "get my business to show up in ChatGPT",
  ],
  related: ["robots-txt-ai-crawlers", "measure-ai-visibility", "perplexity-citations", "fix-business-listings-ai-search", "chatgpt-shopping-product-feed", "ai-search-ads-vs-aeo"],
  locales: {
    ja: {
      title: "ChatGPTに自社が載る方法：検索の仕組みと3つのクローラー | Nurevo",
      description: "ChatGPTが会社や店を答える2つの経路、OAI-SearchBot・ChatGPT-User・GPTBotの違い、業種別に本文に書く事実、WordPressの手順、載っているかの確かめ方。",
      h1: "ChatGPTに自社が載る方法：検索の仕組み、3つのクローラー、確かめ方",
      lead: "ChatGPTが会社や店の名前を挙げる経路は、学習した知識と、その場のウェブ検索の2つです。新しい事実や地域の店を出したいなら、検索の経路が中心になります。やることは、①検索用のクローラー OAI-SearchBot と、質問に応じてページを読む ChatGPT-User を止めていないかを確かめ、②答えになる事実を本文の文字で書き、外部の掲載先とそろえ、③社名を入れない質問で、名前が出たか・出典に出たかを繰り返し記録することです。",
      intro: [
        "作成日：2026年12月7日（JST）。2026年10月に公開した6項目の短い版を、上位の記事13本と OpenAI の資料を読み直して全面的に書き直しました。Perplexity は[Perplexityに引用される仕組み](/guide/perplexity-citations)、GoogleのAIによる概要は[AIによる概要に出典として出る条件](/guide/google-ai-overviews-citations)、Gemini と Claude は[GeminiとClaudeの出典](/guide/gemini-claude-citations)で扱っています。",
        "AIの回答は、日・聞き方・ログインの有無・地域によって変わります。この記事の手順は、ChatGPT が自社の事実を読めて、正しく答えられる状態にするためのもので、回答に出ることや順番を保証するものではありません。",
      ],
      sections: [
        {
          heading: "ChatGPTが会社や店を答える2つの経路",
          paragraphs: [
            `ChatGPTの回答は、検索をせずにモデルが学習した知識だけで答える場合と、ウェブを検索して読んだページをもとに答える場合があります。OpenAIのヘルプは、質問がウェブの情報で良くなりそうなときは自動で検索し、ユーザーが検索を選ぶこともできる、と説明しています（[OpenAI：ChatGPT search](${SRC.search})）。`,
          ],
          table: {
            head: ["", "学習した知識で答える", "ウェブを検索して答える"],
            rows: [
              ["情報の時点", "学習した時点まで。新しい料金や移転は反映されない", "検索した時点のページ"],
              ["出典のリンク", "付かない", "本文の中の出典と、回答の下の「情報源（Sources）」の一覧が付く"],
              ["関係するクローラー", "GPTBot（学習用）", "OAI-SearchBot（検索用）、ChatGPT-User（質問に応じた取得）"],
              ["サイト側でできること", "直接は直せない。サイトと外部の記述を正しくしておく", "クローラーを止めない、答えになる事実を本文に書く"],
              ["向いている質問", "有名な会社・一般的な知識", "「◯◯市で土曜に診療している歯科」「最新の料金」「比較」"],
            ],
          },
          after: [
            "地域の店や中小の会社は、学習した知識に十分に入っていないことが多く、名前が出るとすれば主に検索の経路です。この記事は検索の経路を中心に書きます。",
          ],
        },
        {
          heading: "OpenAIの資料で分かっていること・分かっていないこと",
          paragraphs: [
            "上位の記事には「ChatGPTの順位の決め方」が書かれていることがありますが、OpenAIは出典の選び方を公開していません。この記事では、OpenAIの資料で確かめられることだけを事実として扱います。",
          ],
          table: {
            head: ["項目", "資料にあるか", "内容"],
            rows: [
              ["検索に出るためのクローラー", "ある", `OAI-SearchBot を robots.txt で拒否したサイトは、ChatGPT の検索の回答に出ない。変更の反映は約24時間（[OpenAI：クローラーの概要](${SRC.bots})）`],
              ["学習用と検索用の関係", "ある", "GPTBot（学習）と OAI-SearchBot（検索）の設定はそれぞれ独立している。学習を断っても検索には出られる"],
              ["ChatGPT-User", "ある", "ユーザーの操作に応じてページを読むもので、robots.txt が当てはまらない場合がある。検索に出すかどうかの判断には使わない"],
              ["検索の提供元", "一部ある", `検索語を、Bing などの第三者の検索の提供元に、個人と結び付かない形で渡すことがある（[ChatGPT search](${SRC.search})）。Bing だけを使うとは書かれていない`],
              ["位置の扱い", "ある", "IPアドレスから大まかな位置を取り、検索の提供元に渡すことがある。「近くの◯◯」の答えは地域で変わる"],
              ["ChatGPTから来た訪問の見分け方", "ある", `検索結果のリンクに utm_source=chatgpt.com を付ける（[OpenAI：パブリッシャー向けFAQ](${SRC.faq})）`],
              ["広告と回答の関係", "ある", `広告は回答に影響しない、と説明（[OpenAI：広告の方針](${SRC.ads})）`],
              ["出典を選ぶ基準・件数・順番", "ない", "公開されていない"],
              ["地図・店舗情報のデータの出どころ", "見つからず", "どの地図や店舗情報のデータを使うかは、読んだ資料に書かれていない"],
              ["llms.txt・構造化データを使うか", "見つからず", "ChatGPTが出典選びに使うという公式の説明は見つからなかった"],
            ],
          },
        },
        {
          heading: "上位の記事でよく見る主張と、根拠の強さ",
          paragraphs: [
            "「ChatGPT 載る方法」「how to appear in ChatGPT」などで上位に出る日本語6本・英語7本を読みました。「答えを先に書く」「クローラーを止めない」「外部での言及を増やす」はほぼ共通しています。一方で、数字の多くは原典のリンクがないか、書いた会社自身の調査でした。",
          ],
          table: {
            head: ["よく見る主張", "根拠の強さ", "この記事での扱い"],
            rows: [
              ["「引用の87%がBingの上位20件と一致」", "複数の記事が調査会社の名前を挙げるが、原典のリンクがなく確認できなかった", "使わない"],
              ["「Bing Webmaster Tools に登録すれば出る」", "OpenAIは検索の提供元の例として Bing を挙げている。登録で出るという根拠はない", "インデックスの確認の手段として勧める（害はない）"],
              ["「YouTubeでの言及が一番効く」", `Ahrefs の約7.5万ブランドの調査で相関が一番強かった（[Ahrefs](${SRC.ahrefs})）。相関で、原因とは限らない`, "外部での言及の一例として扱う"],
              ["「新しいページほど引用される」", "Ahrefs の調査で、AIに引用されたページは検索結果のページより新しい傾向。中身を変えずに日付だけ変える効果を示すものではない", "事実が変わったら本文と更新日を直す"],
              ["「同じ質問なら同じ答えが出る」", "Ahrefs が紹介する SparkToro の調査では、同じブランドの一覧が出る確率は100回に1回未満", "1回の結果で判断しない"],
              ["「3〜6か月で効果が出る」", "出典がない", "使わない"],
              ["「FAQの構造化データで引用が増える」", "OpenAIの説明はない", "本文の質問と答えに添えるもの、として扱う"],
            ],
          },
          after: [
            "13本のうち、OAI-SearchBot・ChatGPT-User・GPTBot の3つを分けて説明していたのは数本、utm_source=chatgpt.com に触れた記事は0本、WordPressの手順は1本、日本の地域の店に向けた手順は0本でした。以下はそこを中心に書きます。",
          ],
        },
        {
          heading: "OpenAIのクローラー：何を止めると何が起きるか",
          paragraphs: [
            "OpenAIの資料には、目的の違うクローラーが並んでいます。ChatGPTに出たいのに検索用を止めている、あるいは学習を断るつもりで検索用まで止めている、という間違いがよくあります。",
          ],
          table: {
            head: ["クローラー", "目的", "止めると"],
            rows: [
              ["OAI-SearchBot", "ChatGPT の検索の結果に出すページを集める", "ChatGPT の検索の回答に出なくなる"],
              ["ChatGPT-User", "ユーザーが質問したときや、リンクを渡したときにページを読む", "その場でページを読めない。robots.txt が当てはまらない場合があるため、止めるならWAFなど"],
              ["GPTBot", "モデルの学習に使うページを集める", "以後の学習に使われなくなる。検索の結果には影響しない"],
              ["OAI-AdsBot", "広告として出したページを確かめる", "広告の審査に影響する。通常の回答とは関係しない"],
            ],
          },
          code: ROBOTS_JA,
          after: [
            "robots.txt を直しても、レンタルサーバーやCDNのボット対策、セキュリティ用のプラグイン、海外からのアクセス制限が先に拒否していることがあります。robots.txt の書き方の全体は[AIクローラーのrobots.txt](/guide/robots-txt-ai-crawlers)にまとめています。",
          ],
        },
        {
          heading: "「名前が出る」と「出典に出る」は別のもの",
          paragraphs: [
            "ChatGPTの回答に自社が出る形は2つあります。回答の本文で名前を挙げられる（推薦）ことと、回答の出典の一覧に自社のページが出る（引用）ことです。片方だけ起きることもよくあります。",
          ],
          table: {
            head: ["", "名前が出る（推薦）", "出典に出る（引用）"],
            rows: [
              ["例", "「◯◯市で土曜も開いている歯科なら、A歯科、B歯科…」", "回答の根拠として自社のページのリンクが付く"],
              ["材料になるもの", "自社サイトに加えて、比較サイト・地図・口コミ・記事など、他のサイトに書かれた自社の情報", "自社のページの本文"],
              ["手を入れる場所", "外部の掲載先の事実をそろえる、比較・紹介の記事に正しく載る", "答えになる事実を自社のページの文字で書く"],
              ["測り方", "回答の本文に社名があるか", "情報源の一覧に自社のURLがあるか、utm_source=chatgpt.com の訪問"],
            ],
          },
          after: [
            `外部の掲載先の直し方は[掲載先の情報の直し方](/guide/fix-business-listings-ai-search)にまとめています。Bing の店舗情報は[Bing Placesの手順](/guide/bing-places-ai-search)にありますが、ChatGPT がどの店舗情報を使うかは公開されていないため、「登録すれば ChatGPT に出る」とは言えません。`,
          ],
        },
        {
          heading: "業種ごとに、本文に書いておく事実",
          paragraphs: [
            "ChatGPTに聞かれる質問は、条件つきのものが多くなります（「駐車場がある」「土曜」「法人向け」「◯万円以下」）。条件に当てはまるかを判断できる事実が本文にないと、答えの材料になりません。",
          ],
          table: {
            head: ["業種", "聞かれやすい質問の例", "本文に書いておく事実"],
            rows: [
              ["店舗（歯科・美容室・飲食・整骨院など）", "「◯◯駅の近くで、日曜に予約できる美容室は？」", "住所と最寄り駅、曜日ごとの営業時間、予約の方法、料金の目安、駐車場、対応しないこと"],
              ["士業・相談窓口", "「◯◯市で相続の相談を土曜に受ける司法書士は？」", "扱う手続き、対応地域、相談料、受付の曜日と時間、オンライン対応の有無"],
              ["ネットショップ", "「送料無料で、明日届く◯◯は？」", "商品ごとの価格・在庫・送料・届くまでの日数・返品の条件"],
              ["BtoB・SaaS", "「従業員50人の会社に向いた勤怠管理は？」", "対象の規模・業種、料金の表、他の製品とのつながり、導入事例、解約の条件"],
              ["制作会社・代理店", "「WordPressのAI検索対策を頼める会社は？」", "できる作業と料金、対応地域、事例、契約の形"],
            ],
          },
          after: [
            "書き方の基本は、見出しのすぐ下の1〜2文で答えること、数字に時点（「2026年12月改定」）を付けること、画像やPDFだけにしないこと、1ページで扱う質問を絞ることです。業種ごとの詳しい手順は[ガイドの一覧](/guide)にあります。",
          ],
        },
        {
          heading: "ネットショップと広告について",
          paragraphs: [
            `ChatGPTのショッピングは、OpenAIの案内では米国のユーザー向けに提供されていて、ChatGPTがすでにサイトを読んでいれば商品データの登録は必須ではない、とされています（[ChatGPT merchants](${SRC.merchants})）。日本のショップが今できることと商品データの形は[ChatGPTのショッピングと商品データ](/guide/chatgpt-shopping-product-feed)にまとめています。`,
            `ChatGPTの広告は、日本でも無料版と Go の利用者向けに始まっています。OpenAIは広告が回答に影響しないと説明しています（[OpenAI](${SRC.ads})）。広告を出すことと、回答の中で名前が出たり引用されたりすることは別に考えてください。違いは[AI検索の広告とAEOの違い](/guide/ai-search-ads-vs-aeo)で扱っています。`,
          ],
        },
        {
          heading: "WordPressでの手順",
          paragraphs: [
            "WordPressは、サイトの直下に robots.txt のファイルがない場合、WordPress自身が robots.txt を作って返します（仮想の robots.txt）。プラグインで足す決まりはこちらに入るため、サーバーに robots.txt のファイルを置いていると反映されません。",
          ],
          list: [
            "ブラウザで https://自社のドメイン/robots.txt を開き、OAI-SearchBot・ChatGPT-User を止める行や、User-agent: * の Disallow: / がないかを見る。",
            `[Nurevo AEO（無料）](${WP_ORG})を入れると、AI検索のクローラーを許可する設定で、OAI-SearchBot と ChatGPT-User（Claude・Perplexity の検索用クローラーも）を許可する行が仮想の robots.txt に入ります。/wp-admin/ などのサイトの決まりは、そのグループにも書き直されます。GPTBot などの学習用クローラーは初期設定では変えず、管理画面で許可・拒否を選べます。`,
            "セキュリティ用のプラグイン、レンタルサーバーのWAF、CDNのボット対策で、OpenAIのクローラーや海外からのアクセスを止めていないかを確かめる。",
            "Nurevo AEO の設定でサイトの種類（店舗・ネットショップ・BtoB/SaaS）と事業の事実（名前・住所・電話・営業時間・サービス）を入れる。Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っていればその構造化データに足りない事実を足し、SEO SIMPLE PACK・VK All in One Expansion Unit とも重複させずに使えます（0.9.1から）。",
            "よく聞かれる質問と答えを設定に入れ、表示したいページに「Nurevo FAQ」ブロックを置く。FAQの構造化データは、質問を表示したページにだけ出ます。",
            "/llms.txt も自動で作られます。ChatGPT が使うという公式の説明はないため、主なページへの入口と事実の要約として扱ってください。",
            "下のコマンドで、robots.txt と応答とアクセスログを確かめる。",
          ],
          code: CURL_JA,
          after: [
            "2つ目のコマンドは名前で止めていないかだけを見るもので、IPアドレスで止める設定の確認にはなりません。本当に来ているかは3つ目のログで見ます。OAI-SearchBot に 403 や 503 が返っていれば、どこかで止まっています。ChatGPT-User が来ていれば、誰かの質問でページが読まれた印です。",
          ],
        },
        {
          heading: "載っているかの確かめ方",
          paragraphs: [
            "ChatGPTの回答は聞くたびに変わるため、1回で判断しないでください。次の3つを組み合わせます。",
          ],
          table: {
            head: ["方法", "分かること", "注意"],
            rows: [
              ["手で聞いて記録する", "社名を入れない質問で、名前が出たか、「情報源」の一覧に自社のURLがあるか", "同じ質問を日を変えて複数回。検索が使われたか、ログインの有無、プラン、地域をそろえて記録する"],
              ["アクセス解析（GA4など）", "utm_source=chatgpt.com の付いた訪問（どのページに来たか）", "クリックされなかった引用や、名前だけの登場は分からない"],
              ["サーバーのアクセスログ", "OAI-SearchBot・ChatGPT-User が来ているか、どのページを読んだか、エラーがないか", "読まれたことと、回答に使われたことは別"],
            ],
          },
          after: [
            "社名を入れた質問（「A歯科の日曜の営業時間は？」）は、事実を正しく答えられるかの確認に使い、登場率からは外します。社名を入れれば出るのが当たり前だからです。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。",
            "Nurevo の無料のAIチェック（無料プラン・Standard）と Pro のAI登場率の計測（月14,800円〜、ベータ）は、いまは Perplexity で測っています。ChatGPT は設定され次第の対応で、現時点では測っていません。ChatGPT は上の手順で手で記録してください。Nurevo が地域の事業者62件で調べたところ、サイトの中のAEO対策のスコアと、Perplexity に出る割合の間に関係は見られませんでした（[調査の詳細](/guide/aeo-signals-ai-answers-study)）。サイトの手入れは「読める・正しく答えられる」ための土台と考えてください。",
          ],
        },
        {
          heading: "ChatGPTが自社について間違えるとき",
          list: [
            "回答の「情報源」を開き、どのページの記述をもとにしているかを見る。",
            "自社サイトの古い記述（移転前の住所、前の料金）なら、本文を直す。古いページが残っていれば、新しいページへ転送するか、古い情報だと分かるように書き直す。",
            "比較サイト・地図・ポータルの記述なら、掲載元の手順で直す。",
            "情報源が付かない回答は、学習した知識から答えている可能性がある。サイトと外部の記述を正しくしておくことしかできず、いつ直るかは決まっていない。",
            "直した日を記録し、OAI-SearchBot の反映（約24時間）より後に、同じ質問で確かめる。",
          ],
          after: [
            "回答そのものを外から書き換える方法はありません。原因ごとの整理は[AIでの登場が減ったときの原因](/guide/ai-visibility-drop-causes)も参考にしてください。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "robots.txt で OAI-SearchBot と ChatGPT-User を止めていない（User-agent: * の Disallow: / も含めて）",
            "学習（GPTBot）を許可するか断るかを、検索とは別に決めた",
            "名前のグループを作った場合、/wp-admin/ などの決まりもそのグループに書いた",
            "WAF・CDN・セキュリティ用プラグインで OpenAI のクローラーを止めていない",
            "アクセスログに OAI-SearchBot が来ていて、エラーになっていない",
            "条件つきの質問に答える事実（時間・地域・料金・対象・対応しないこと）が本文の文字にある",
            "数字に時点がある",
            "社名・住所・電話・営業時間が、サイト内と外部の掲載先でそろっている",
            "社名なしの質問を決め、同じ条件で複数回聞いて、名前と出典を分けて記録している",
            "utm_source=chatgpt.com の訪問をアクセス解析で見ている",
          ],
        },
      ],
      faqs: [
        { q: "ChatGPTにお金を払えば、回答に載せてもらえますか？", a: "回答の出典をお金で選んでもらう仕組みは公表されていません。ChatGPTには広告がありますが、OpenAIは広告が回答に影響しないと説明しています。" },
        { q: "OAI-SearchBot を許可すれば、ChatGPTに出ますか？", a: "出るとは限りません。許可は検索の結果に入るための前提で、どのページを出典にするかは ChatGPT が決め、その基準は公開されていません。" },
        { q: "GPTBot を拒否すると、ChatGPTの検索に出なくなりますか？", a: "OpenAIの資料では、GPTBot（学習）と OAI-SearchBot（検索）の設定は独立しています。GPTBot を拒否しても、OAI-SearchBot を止めていなければ検索の結果には出られます。" },
        { q: "Bing に登録すれば ChatGPT に出ますか？", a: "OpenAIは検索の提供元の例として Bing を挙げていますが、Bing に登録すれば ChatGPT に出るという説明はありません。Bing Webmaster Tools でページが読まれているかを確かめる手段としては役に立ちます。" },
        { q: "robots.txt を直したら、いつ反映されますか？", a: "OpenAIの資料では、OAI-SearchBot の設定の反映に約24時間かかるとされています。回答に出るかどうかは別の話で、時期は決まっていません。" },
        { q: "ChatGPTからの訪問はどう見分けますか？", a: "OpenAIは、ChatGPTの検索結果のリンクに utm_source=chatgpt.com を付けるとしています。GA4などで、この値の付いた訪問と、着地したページを見てください。" },
        { q: "llms.txt を置くと ChatGPT に載りやすくなりますか？", a: "ChatGPT が llms.txt を使うという公式の説明は見つかりませんでした。置く場合は、主なページと事実の要約として扱ってください。詳しくは[llms.txtのガイド](/guide/llms-txt)にあります。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "ChatGPTが自社サイトを読めるか確かめる",
        body: "無料チェックは登録不要です。URLを入れると、AIクローラーの許可、構造化データ、llms.txt の状態が分かります。WordPressなら無料のプラグインで、OAI-SearchBot と ChatGPT-User を許可する設定と、事業の事実の構造化データをまとめて整えられます。",
        label: "AI対応を無料でチェック",
        href: "/check",
        secondary: { label: "無料のWordPressプラグインを入れてみる", href: WP_ORG },
      },
      footnote: FOOT_JA,
    },
    en: {
      title: "How to Appear in ChatGPT: Search, Crawlers and Checks | Nurevo",
      description: "The two ways ChatGPT names a business, OAI-SearchBot vs ChatGPT-User vs GPTBot, the facts each business type should state, WordPress steps and how to check.",
      h1: "How to appear in ChatGPT: how its search works, the crawlers, and how to check",
      lead: "ChatGPT names a business in one of two ways: from what the model learned, or from a live web search. If you want new facts or a local business to show up, search is the route that matters. The work is: (1) make sure you are not blocking OAI-SearchBot, the crawler for ChatGPT search, or ChatGPT-User, which reads pages when someone asks; (2) state the facts that answer questions as plain text on your pages and keep them consistent with your listings elsewhere; (3) ask questions that do not include your name, repeatedly, and record whether you were named and whether you were cited.",
      intro: [
        "Written December 7, 2026 (JST). This replaces the short six-step version from October 2026, rewritten after reading 13 top-ranking articles and OpenAI's own documentation. Perplexity is covered in [how Perplexity cites websites](/guide/perplexity-citations), Google's AI Overviews in [getting cited in AI Overviews](/guide/google-ai-overviews-citations), and Gemini and Claude in [Gemini and Claude citations](/guide/gemini-claude-citations).",
        "AI answers change with the day, the wording, whether the user is signed in and where they are. These steps make sure ChatGPT can read your facts and answer correctly about you; they cannot guarantee that you appear or where.",
      ],
      sections: [
        {
          heading: "The two ways ChatGPT answers about a business",
          paragraphs: [
            `ChatGPT either answers from what the model learned, without searching, or searches the web and answers from the pages it read. OpenAI's help center says ChatGPT searches automatically when a question might benefit from web information, and that users can also choose to search ([OpenAI: ChatGPT search](${SRC.search})).`,
          ],
          table: {
            head: ["", "Answers from what it learned", "Answers from a web search"],
            rows: [
              ["How current", "Up to when the model was trained; new prices or a move are missing", "The pages as of the search"],
              ["Source links", "None", "Inline citations and a Sources list under the answer"],
              ["Crawlers involved", "GPTBot (training)", "OAI-SearchBot (search), ChatGPT-User (fetches on request)"],
              ["What you can do", "Nothing directly; keep your site and listings accurate", "Don't block the crawlers; state the answering facts on your pages"],
              ["Typical questions", "Well-known companies, general knowledge", "\"Dentist open on Saturdays in [town]\", \"current price\", comparisons"],
            ],
          },
          after: [
            "Local shops and smaller companies are often barely present in what a model learned, so when they are named it is mostly through search. This guide focuses on the search route.",
          ],
        },
        {
          heading: "What OpenAI documents, and what it does not",
          paragraphs: [
            "Some top articles describe \"ChatGPT's ranking factors\", but OpenAI does not publish how it chooses sources. This guide treats as fact only what OpenAI's own documentation says.",
          ],
          table: {
            head: ["Topic", "Documented?", "What it says"],
            rows: [
              ["Crawler for search", "Yes", `Sites that disallow OAI-SearchBot in robots.txt are not shown in ChatGPT search answers; changes take about 24 hours ([OpenAI: overview of crawlers](${SRC.bots}))`],
              ["Training vs search", "Yes", "GPTBot (training) and OAI-SearchBot (search) settings are independent; you can refuse training and still appear in search"],
              ["ChatGPT-User", "Yes", "Fetches pages in response to a user's action; robots.txt rules may not apply; not used to decide search inclusion"],
              ["Search providers", "Partly", `ChatGPT may share disassociated search queries with third-party search providers such as Bing ([ChatGPT search](${SRC.search})). It does not say Bing is the only one`],
              ["Location", "Yes", "General location from the IP address may be shared with search providers, so \"near me\" answers vary by place"],
              ["Spotting ChatGPT visits", "Yes", `Links in ChatGPT search results carry utm_source=chatgpt.com ([OpenAI: publishers and developers FAQ](${SRC.faq}))`],
              ["Ads and answers", "Yes", `OpenAI says ads do not influence ChatGPT's answers ([OpenAI: our approach to advertising](${SRC.ads}))`],
              ["How sources are chosen, how many, in what order", "No", "Not published"],
              ["Where map and place data comes from", "Not found", "The documentation we read does not say which map or place data is used"],
              ["Whether llms.txt or schema is used", "Not found", "We found no official statement that ChatGPT uses them to choose sources"],
            ],
          },
        },
        {
          heading: "Common claims in top articles, and how strong the evidence is",
          paragraphs: [
            "We read six Japanese and seven English articles that rank for \"how to appear in ChatGPT\" and similar searches. Nearly all agree on three things: answer first, don't block the crawlers, earn mentions elsewhere. Most of the numbers, though, either had no linked source or came from the publisher's own research.",
          ],
          table: {
            head: ["Common claim", "Evidence", "How this guide treats it"],
            rows: [
              ["\"87% of citations match Bing's top 20\"", "Several articles name a research firm but none link the original; we could not verify it", "Not used"],
              ["\"Register with Bing Webmaster Tools and you'll appear\"", "OpenAI names Bing as an example provider; nothing shows registration leads to appearing", "Recommended as a way to check indexing (it does no harm)"],
              ["\"YouTube mentions matter most\"", `In Ahrefs' study of about 75,000 brands, YouTube mentions had the strongest correlation ([Ahrefs](${SRC.ahrefs})). Correlation, not proof of cause`, "Treated as one example of off-site mentions"],
              ["\"Fresher pages get cited more\"", "Ahrefs found AI-cited pages tend to be newer than search results. It does not show that changing only the date helps", "Update the text and date when facts change"],
              ["\"The same question gives the same answer\"", "A SparkToro study cited by Ahrefs: under a 1-in-100 chance of getting the same brand list", "Never judge from one run"],
              ["\"Results in 3 to 6 months\"", "No source", "Not used"],
              ["\"FAQ schema increases citations\"", "No statement from OpenAI", "Treated as an addition to questions and answers that are on the page"],
            ],
          },
          after: [
            "Of the 13, only a few separated OAI-SearchBot, ChatGPT-User and GPTBot; none mentioned utm_source=chatgpt.com; one had WordPress steps; none had steps for local businesses outside the US. The rest of this guide focuses on those gaps.",
          ],
        },
        {
          heading: "OpenAI's crawlers: what blocking each one does",
          paragraphs: [
            "OpenAI lists crawlers with different jobs. Two mistakes are common: blocking the search crawler while wanting to appear, and blocking search along with training when only training was meant.",
          ],
          table: {
            head: ["Crawler", "Purpose", "If you block it"],
            rows: [
              ["OAI-SearchBot", "Collects pages for ChatGPT search results", "You are not shown in ChatGPT search answers"],
              ["ChatGPT-User", "Reads a page when a user asks a question or shares a link", "ChatGPT cannot read the page on the spot; robots.txt may not apply, so use a firewall rule to block it"],
              ["GPTBot", "Collects pages for model training", "Your content is not used in future training; search results are not affected"],
              ["OAI-AdsBot", "Checks pages submitted as ads", "Affects ad review only; unrelated to normal answers"],
            ],
          },
          code: ROBOTS_EN,
          after: [
            "Even with a correct robots.txt, your host's or CDN's bot protection, a security plugin or a country block may refuse the request first. The full robots.txt walkthrough is in [robots.txt for AI crawlers](/guide/robots-txt-ai-crawlers).",
          ],
        },
        {
          heading: "Being named and being cited are different",
          paragraphs: [
            "You can appear in a ChatGPT answer in two ways: your name in the answer text (a recommendation), or your page in the answer's sources (a citation). One often happens without the other.",
          ],
          table: {
            head: ["", "Named (recommended)", "Cited (source)"],
            rows: [
              ["Example", "\"For a dentist open on Saturdays in [town]: A Dental, B Dental…\"", "A link to your page as evidence for the answer"],
              ["What feeds it", "Your site plus what other sites say about you: comparison sites, maps, reviews, articles", "The text of your own page"],
              ["Where to work", "Make your facts consistent on listings; be listed correctly in comparison and roundup articles", "State the answering facts as text on your page"],
              ["How to measure", "Is your name in the answer text?", "Is your URL in the Sources list? Visits with utm_source=chatgpt.com"],
            ],
          },
          after: [
            "Fixing listings elsewhere is covered in [correcting your business listings](/guide/fix-business-listings-ai-search). Bing's business listings are covered in [Bing Places](/guide/bing-places-ai-search), but because OpenAI does not say which place data ChatGPT uses, nobody can promise that listing there puts you in ChatGPT.",
          ],
        },
        {
          heading: "The facts to state on your pages, by business type",
          paragraphs: [
            "Questions put to ChatGPT usually carry conditions: \"with parking\", \"on Saturday\", \"for companies\", \"under $X\". If your pages don't state the facts that show whether you meet the condition, there is nothing for the answer to use.",
          ],
          table: {
            head: ["Business type", "Example question", "Facts to state on the page"],
            rows: [
              ["Local business (dentist, salon, restaurant, clinic)", "\"Hair salon near [station] I can book on Sunday?\"", "Address and nearest station, hours by day, how to book, typical prices, parking, what you don't do"],
              ["Professional office", "\"Estate lawyer in [town] who sees clients on Saturday?\"", "Matters handled, area served, consultation fee, days and hours, online meetings"],
              ["Online shop", "\"[Product] with free shipping that arrives tomorrow?\"", "Price, stock, shipping cost, delivery time and return terms for each product"],
              ["B2B and SaaS", "\"Time-tracking software for a 50-person company?\"", "Target size and industries, a pricing table, integrations, case studies, cancellation terms"],
              ["Web agencies", "\"Who can do AI search work on WordPress sites?\"", "Services and prices, area served, examples, contract terms"],
            ],
          },
          after: [
            "The basics: answer in the first one or two sentences under a heading, date your numbers (\"prices from December 2026\"), don't leave facts only in images or PDFs, and keep each page to a few questions. Step-by-step guides by business type are in the [guide index](/guide).",
          ],
        },
        {
          heading: "Online shops and ads",
          paragraphs: [
            `OpenAI's merchant page says shopping in ChatGPT is live for users in the US, and that a product feed is not required if ChatGPT already crawls your site ([ChatGPT merchants](${SRC.merchants})). What shops can do today and what the feed looks like are in [ChatGPT shopping and product feeds](/guide/chatgpt-shopping-product-feed).`,
            `ChatGPT now shows ads to Free and Go users in a number of countries. OpenAI says ads do not influence ChatGPT's answers ([OpenAI](${SRC.ads})). Treat buying ads and being named or cited in answers as separate things; the difference is covered in [AI search ads vs AEO](/guide/ai-search-ads-vs-aeo).`,
          ],
        },
        {
          heading: "Steps on WordPress",
          paragraphs: [
            "If there is no robots.txt file at the root of your site, WordPress generates one itself (a virtual robots.txt). Rules that plugins add go into that virtual file, so a physical robots.txt on the server overrides them.",
          ],
          list: [
            "Open https://your-domain/robots.txt in a browser and look for lines that block OAI-SearchBot or ChatGPT-User, and for Disallow: / under User-agent: *.",
            `Install [Nurevo AEO (free)](${WP_ORG}). Its AI search crawler setting adds lines that allow OAI-SearchBot and ChatGPT-User (and the Claude and Perplexity search crawlers) to the virtual robots.txt, repeating your existing rules such as /wp-admin/ in those groups. Training crawlers such as GPTBot are left as they are by default, and you can allow or block them in the admin screen.`,
            "Check that a security plugin, your host's firewall or your CDN's bot protection is not blocking OpenAI's crawlers or traffic from abroad.",
            "In Nurevo AEO's settings, choose your site type (local business, online shop or B2B/SaaS) and enter your business facts (name, address, phone, hours, services). With Yoast SEO, Rank Math, All in One SEO or Slim SEO it adds the missing facts to their structured data; since 0.9.1 it also works with SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate markup.",
            "Enter common questions and answers in the settings and place the \"Nurevo FAQ\" block on the page where they should appear. FAQ structured data is published only on the page that shows the questions.",
            "An /llms.txt file is built automatically. There is no official statement that ChatGPT uses it, so treat it as an entry point to your main pages and a summary of your facts.",
            "Run the commands below to check robots.txt, the response and your access log.",
          ],
          code: CURL_EN,
          after: [
            "The second command only shows whether you block by name; it does not test IP-based rules. The log in the third step shows whether the crawlers really arrive. A 403 or 503 for OAI-SearchBot means something is blocking it. ChatGPT-User in the log means someone's question led ChatGPT to read the page.",
          ],
        },
        {
          heading: "How to check whether you appear",
          paragraphs: [
            "ChatGPT's answers change every time, so never judge from a single run. Combine three methods.",
          ],
          table: {
            head: ["Method", "What it shows", "Caveats"],
            rows: [
              ["Ask and record by hand", "For questions without your name: whether you were named, and whether your URL is in the Sources list", "Repeat the same question on different days. Record whether search was used, sign-in, plan and location"],
              ["Analytics (GA4 or similar)", "Visits tagged utm_source=chatgpt.com and the pages they landed on", "Citations nobody clicked and name-only mentions don't show up"],
              ["Server access log", "Whether OAI-SearchBot and ChatGPT-User visit, which pages they read, any errors", "Being read is not the same as being used in an answer"],
            ],
          },
          after: [
            "Use questions that include your name (\"What are A Dental's Sunday hours?\") to check that facts come back correctly, and leave them out of the appearance rate, since naming yourself makes appearing almost certain. The full method is in [how to measure AI visibility](/guide/measure-ai-visibility).",
            "Nurevo's free AI check (Free and Standard plans) and Pro AI visibility measurement (from USD 99 a month, beta) currently measure Perplexity. ChatGPT will be added once it is configured; it is not measured today, so record ChatGPT by hand as above. In Nurevo's study of 62 local businesses, there was no relationship between the on-site AEO score and how often a business appeared in Perplexity ([study details](/guide/aeo-signals-ai-answers-study)). Treat site work as the groundwork for being readable and answered correctly.",
          ],
        },
        {
          heading: "When ChatGPT gets your business wrong",
          list: [
            "Open the answer's Sources and see which page the wrong statement came from.",
            "If it is an old statement on your own site (the old address, last year's price), fix the text. If an old page is still live, redirect it to the current one or mark it clearly as out of date.",
            "If it comes from a comparison site, map or portal, correct it through that site's process.",
            "If the answer has no sources, it may come from what the model learned. All you can do is keep your site and listings accurate; there is no set time for it to change.",
            "Note the date of your fix and ask the same question again after OAI-SearchBot's roughly 24-hour update window.",
          ],
          after: [
            "There is no way to edit an answer from outside. For a cause-by-cause list, see also [why AI visibility drops](/guide/ai-visibility-drop-causes).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "robots.txt does not block OAI-SearchBot or ChatGPT-User (including Disallow: / under User-agent: *)",
            "You decided on training (GPTBot) separately from search",
            "Any named group also repeats rules such as /wp-admin/",
            "No firewall, CDN or security plugin blocks OpenAI's crawlers",
            "OAI-SearchBot appears in your access log without errors",
            "The facts that answer conditional questions (hours, area, price, who it's for, what you don't do) are on the page as text",
            "Numbers carry a date",
            "Name, address, phone and hours match on your site and on outside listings",
            "You have a fixed set of questions without your name, asked repeatedly under the same conditions, with named and cited recorded separately",
            "You watch visits tagged utm_source=chatgpt.com in analytics",
          ],
        },
      ],
      faqs: [
        { q: "Can I pay to appear in ChatGPT's answers?", a: "No way to pay for being chosen as a source has been published. ChatGPT does show ads, but OpenAI says ads do not influence its answers." },
        { q: "If I allow OAI-SearchBot, will I appear in ChatGPT?", a: "Not necessarily. Allowing it is a precondition for being in search results; ChatGPT decides which pages to cite and does not publish how." },
        { q: "If I block GPTBot, will I disappear from ChatGPT search?", a: "According to OpenAI, GPTBot (training) and OAI-SearchBot (search) settings are independent. Blocking GPTBot does not stop you appearing in search as long as OAI-SearchBot is allowed." },
        { q: "Does registering with Bing put me in ChatGPT?", a: "OpenAI names Bing as an example of a search provider, but says nothing about Bing registration leading to ChatGPT. Bing Webmaster Tools is still useful for checking that your pages are indexed." },
        { q: "How long until a robots.txt change takes effect?", a: "OpenAI says OAI-SearchBot adjusts to changes in about 24 hours. Whether you then appear in answers is a separate matter with no set timeline." },
        { q: "How do I recognise visits from ChatGPT?", a: "OpenAI says links in ChatGPT search results carry utm_source=chatgpt.com. Look for that value, and the landing pages, in GA4 or your analytics tool." },
        { q: "Does an llms.txt file help me appear in ChatGPT?", a: "We found no official statement that ChatGPT uses llms.txt. If you publish one, treat it as a map of your main pages and a summary of your facts. See the [llms.txt guide](/guide/llms-txt)." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check whether ChatGPT can read your site",
        body: "The free check needs no sign-up. Enter a URL to see AI crawler access, structured data and llms.txt. On WordPress, the free plugin allows OAI-SearchBot and ChatGPT-User and publishes your business facts as structured data in one place.",
        label: "Run the free AI readiness check",
        href: "/check",
        secondary: { label: "Try the free WordPress plugin", href: WP_ORG },
      },
      footnote: FOOT_EN,
    },
  },
};
