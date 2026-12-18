// Content page: articles written on note, Medium or LinkedIn and AI search.
// Does AI cite them, which copy gets cited when the same article is on your
// own site too, what Google says about canonical vs noindex for syndicated
// copies, what each platform lets you set, and a WordPress-first workflow.
// Distinct from brand-mentions-off-site-ai-search (unmerged #235: earning
// mentions on outside sites in general), blog-articles-ai-citations (writing
// the article itself) and agency-press-release-ai-search (press releases):
// this page is about where to publish your own writing and how to handle the
// same article in two places.
//
// Written 2026-12-18 20時 (JST).
//
// Outside facts and where they were read (2026-12-18):
// - Google "rel=canonical などを利用して正規 URL を指定する方法" (ja, last
//   updated 2026-12-07): no syndication section; within one site, noindex is
//   not recommended to steer canonical selection (blocks the page from
//   Search); rel=canonical preferred; do not use robots.txt for
//   canonicalization. English version not read (fetch not permitted).
// - Search Engine Roundtable, 2023-05-03: Google removed "to manage
//   syndicated content" from the canonical doc and added to the
//   troubleshooting doc that the canonical link element is not recommended
//   against duplication by syndication partners; partners should block
//   indexing.
// - Search Engine Roundtable, 2023-07-10: Danny Sullivan: require partners
//   to use noindex; canonical is designed primarily for near duplicates.
// - Google SEO office hours, June 2023 (last updated 2023-06-07): canonical
//   is a hint; to keep syndicated versions out of Search, they should carry
//   a noindex robots meta tag.
// - Google News Publisher Center help 9606800: partners use
//   Googlebot-News noindex (or Googlebot noindex for Search too); canonical
//   not recommended because syndicated articles often differ; same-site
//   duplicates may use rel=canonical.
// - Medium help "Set a canonical link": only the author can set it; import
//   tool adds it automatically; manual: More settings > Advanced Settings >
//   "This story was originally published elsewhere". Medium help "Importing
//   a post": import backdates and adds canonical; import only content you
//   have the right to.
// - note help (900000581326, 2024-09-03) and the note pro settings section
//   (page 1 titles): nothing on canonical or noindex; note pro custom domain
//   redirects note.com URLs to the custom domain.
// - LinkedIn: no official help page on canonical for articles was read, so
//   the page says it was not confirmed.
// - Semrush, 2026-03-10 (with LinkedIn): Jan-Feb 2026, 325,000 prompts,
//   ChatGPT Search / Google AI Mode / Perplexity, 89,000 LinkedIn URLs; 11%
//   of responses reference LinkedIn (Perplexity 5.3%, AI Mode 13.5%,
//   ChatGPT Search 14.3%); about 95% of cited posts original.
// - Meltwater, 2026-05-12 (updated 2026-12-08, with LinkedIn): 9.5M
//   citations, six platforms; share of all citations YouTube 1.52%, LinkedIn
//   0.53%, Reddit 0.44%, Medium 0.21%; original 72%, reshares 28%.
// - maxaeo (vendor), 2026-07-07 (updated 11-14): June 2026 pilot, 18 B2B
//   SaaS articles republished in full on Medium and LinkedIn; of 143
//   citations to a tested version: original 101 (70.6%), Medium 18 (12.6%),
//   LinkedIn 16 (11.2%), multiple 8 (5.6%). Self-described narrow test.
// - GSQi (Glenn Gabe), 2025-09-16: nine publishers syndicating to Yahoo/MSN;
//   syndicated copies sometimes cited instead of originals; noindex "still
//   the safest bet". No counts.
// - Netshop Impress, 2025-12-01 / Web担当者Forum, 2026-04-09 (Valuesccg x
//   note): zero-click 63.5% (Sept 2025); note AI-referred inflow about 4x
//   what its search inflow predicts; AI-inflow articles average 6,000+
//   characters (note internal data). Web担's page is a republication whose
//   canonical points to the note original (biz.note.com).
// - Web担当者Forum, 2026-03-19 (住太陽): cross-posting WordPress articles to
//   note/Hatena not recommended for search traffic to the main site, fine
//   for reader reach.
// Not read: prtimes note guide (fetch not permitted), Google's English
// canonical docs. Hatena Blog's settings were not checked and are not named
// as having or lacking a canonical setting.
//
// Nurevo facts (plugin source 0.9.2 / readme): on a single post Nurevo
// publishes BlogPosting with url, datePublished, dateModified (from
// get_the_modified_date), author (display name) and mainEntityOfPage = the
// permalink; llms.txt lists up to 30 published posts/pages ordered by last
// modified; the business node can be extended with the
// webmcp_canary_business_node filter (docs/developers.md). Nurevo does not
// output rel=canonical and cannot change anything on note, Medium or
// LinkedIn.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleCanonJa: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=ja",
  ser2023May: "https://www.seroundtable.com/google-updates-canonicalization-help-documentation-35329.html",
  ser2023Jul: "https://seroundtable.com/google-seo-guidance-syndication-partners-35673.html",
  officeHours: "https://developers.google.com/search/help/office-hours/2023/june",
  googleNews: "https://support.google.com/news/publisher-center/answer/9606800?hl=en-GB",
  mediumCanon: "https://help.medium.com/hc/en-us/articles/360033930293",
  mediumImport: "https://help.medium.com/hc/en-us/articles/214550207",
  noteHelp: "https://www.help-note.com/hc/ja/articles/900000581326",
  notePro: "https://www.help-note.com/hc/ja/sections/25000855411353-note-pro%E6%A9%9F%E8%83%BD%E3%81%AE%E8%A8%AD%E5%AE%9A-%E5%A4%89%E6%9B%B4",
  semrush: "https://www.semrush.com/blog/linkedin-ai-visibility-study/",
  meltwater: "https://www.meltwater.com/en/blog/linkedin-ai-visibility-study",
  maxaeo: "https://maxaeo.ai/blog/content-syndication-ai-citations/",
  gsqi: "https://www.gsqi.com/marketing-blog/ai-search-and-syndicated-content/",
  netshop: "https://netshop.impress.co.jp/n/2025/12/01/15208",
  webtanNote: "https://webtan.impress.co.jp/e/2026/04/09/52380",
  webtanRepost: "https://webtan.impress.co.jp/e/2026/03/19/52318",
};

export default {
  slug: "syndication-note-medium-linkedin-ai-search",
  targetQueries: [
    "note 自社ブログ どっち AI検索",
    "note 転載 自社サイト 重複 AI",
    "LinkedIn Medium 記事 AI検索 引用",
    "should I publish on Medium or my own site for AI search",
    "content syndication AI citations canonical",
    "LinkedIn articles cited by ChatGPT",
  ],
  related: ["blog-articles-ai-citations", "appear-in-chatgpt", "measure-ai-visibility", "llms-txt", "person-profile-page-ai-search"],
  locales: {
    ja: {
      title: "note・Medium・LinkedInの記事はAI検索に効く？自社サイトとの使い分け | Nurevo",
      description: "AIはnoteやLinkedInの記事も引用しますが、同じ記事を2か所に載せると転載側が引用されることも。原本を自社サイトに置く理由、canonicalとnoindexの考え方、WordPressでの手順。",
      h1: "note・Medium・LinkedInに書いた記事はAI検索に効く？自社サイトとの使い分けと、転載で原本を守る手順",
      lead: "効きます。ただし「自社サイトの代わり」にはなりません。ChatGPTやGoogleのAIモードはLinkedInやnote、Mediumの記事も出典に使いますが、料金・営業時間・対応地域のような事実を聞かれたときに引用してほしいのは自社サイトのページです。おすすめは、原本（全文）は自社サイトに置き、外部には要約や別の切り口の記事を載せて原本にリンクすることです。全文を転載するなら、Mediumの読み込み機能のように原本を正規URL（canonical）として指定できる場所に限るのが安全です。",
      intro: [
        "作成日：2026年12月18日（JST）。Googleの重複URLの文書、Google ニュースのヘルプ、Medium・noteのヘルプは同日に確かめました。調査の数字はそれぞれの公開元のページで読んだ値です。",
        "この記事は「自分の書いた記事をどこに置くか」と「同じ記事を2か所に載せるときの扱い」に絞っています。記事そのものの書き方は[AIに引用されるブログ記事の書き方](/guide/blog-articles-ai-citations)、ChatGPTに店や会社が出る仕組みの全体像は[ChatGPTに自社が出る仕組み](/guide/appear-in-chatgpt)にまとめています。",
        "どの方法も、AIの回答に必ず出ることを約束するものではありません。AIの回答は質問の言い方や日によって変わります。",
      ],
      sections: [
        {
          heading: "よく読まれている記事が答えていることと、足りないこと",
          paragraphs: [
            "日本語と英語で「noteと自社ブログのどちらに書くか」「Medium・LinkedInへの転載とAI検索」を調べ、上位の記事を15本ほど読みました。主な傾向は次のとおりです。",
          ],
          table: {
            head: ["よくある記事", "答えていること", "足りないこと"],
            rows: [
              ["SEO相談の回答（日本語）", "自社サイトへの検索流入を増やしたいなら転載は勧めない、読者を増やしたいなら有効", "AI検索の話がない。canonical・noindexやnoteの設定に触れていない"],
              ["note運用・LLMOの解説（日本語）", "noteはAI経由の流入が多い、深掘り記事が読まれる", "数字がnote自身のデータで、件数や方法が書かれていない。転載の扱いがない"],
              ["LinkedInの引用調査（英語）", "LinkedInは引用されやすい、オリジナルの記事が多い", "自社サイトとの関係や、同じ記事を2か所に置いたときの扱いがない"],
              ["転載とAI引用の検証（英語）", "転載側が引用されることがある、noindexが安全", "プラットフォームごとに何が設定できるかの確認がない。WordPress側の手順がない"],
              ["プラットフォーム比較（英語）", "Medium・Substack・自社サイトの長所短所", "データや出典がほとんどない"],
            ],
          },
          after: [
            "この記事では、上の答えをすべて押さえたうえで、Googleの公式の考え方、note・Medium・LinkedInで実際に設定できること（確かめられなかったことは確かめられなかったと書きます）、WordPressを原本にする手順、転載側が引用されていたときの直し方を足しています。",
          ],
        },
        {
          heading: "数字で見る：AIは外部プラットフォームの記事を引用するか",
          paragraphs: [
            `Semrushは2026年1〜2月に、ChatGPTの検索・GoogleのAIモード・Perplexityへの32万5,000件の質問を調べ、回答の平均11%がLinkedInのページを参照していたと報告しています（ChatGPTの検索14.3%、AIモード13.5%、Perplexity 5.3%）。引用された投稿の約95%は、他人の投稿の共有ではなくオリジナルでした（[Semrush](${SRC.semrush})。LinkedInとの共同調査）。`,
            `Meltwaterは6つのAIの引用950万件を調べ、引用全体に占める割合をYouTube 1.52%、LinkedIn 0.53%、Reddit 0.44%、Medium 0.21%としています（[Meltwater](${SRC.meltwater})。こちらもLinkedInとの共同調査）。Semrushの「回答の11%」とは数え方が違うため、2つの数字は比べられません。`,
            `日本では、ヴァリューズとnoteの共同調査が、noteへのAI経由の流入は検索からの流入をもとにした予想の約4倍で、AI経由で読まれた記事は平均6,000字を超えると紹介しています（[ネットショップ担当者フォーラム](${SRC.netshop})、[Web担当者Forum](${SRC.webtanNote})）。ただし数字はnote自身のデータで、件数や計算の方法は公開されていません。`,
            "つまり、外部プラットフォームの記事はAIの出典になり得ます。問題は、同じ記事を自社サイトにも載せたとき、どちらが引用されるかです。",
          ],
        },
        {
          heading: "同じ記事を2か所に載せると、どちらが引用されるか",
          paragraphs: [
            `AEOツールのmaxaeoは2026年6月、B2B SaaSの記事18本をMediumとLinkedInに全文転載し、AIが試した版のどれかを引用した143件を数えました。原本（自社ドメイン）が101件（70.6%）、Mediumが18件（12.6%）、LinkedInが16件（11.2%）、1つの回答に複数の版が出たのが8件（5.6%）です（[maxaeo](${SRC.maxaeo})）。ベンダー自身の小さな試験で、本人も「幅広い基準ではない」と書いています。`,
            `SEOコンサルタントのGlenn Gabe氏は、YahooやMSNに記事を配信している9つの媒体を調べ、ChatGPT・Perplexity・Claude・Geminiが原本ではなく転載側を引用する例を報告しました。件数の集計はありませんが、結論は「転載側をnoindexにするのが今もいちばん安全」です（[GSQi](${SRC.gsqi})）。`,
            "2つを合わせると、原本が引用されることが多い一方で、3割前後は転載側に引用が流れることがある、と読めます。お客様が「◯◯市 ◯◯ 料金」とAIに聞いたとき、引用先がLinkedInの記事だと、予約フォームや最新の料金表にはたどり着けません。",
          ],
        },
        {
          heading: "Googleの考え方：転載にはcanonicalよりnoindex",
          paragraphs: [
            `Googleは2023年5月、正規URLの文書から「転載したコンテンツの管理」という用途を外し、転載先との重複を避けたい場合にcanonicalは勧めない、転載先がインデックスされないようにするのがいちばん効果的、と書き換えました（[Search Engine Roundtable](${SRC.ser2023May})）。同年7月にはGoogleのDanny Sullivan氏が「転載先にはnoindexを求めることを勧める」「canonicalは主にほぼ同じページのためのもの」と説明しています（[Search Engine Roundtable](${SRC.ser2023Jul})）。`,
            `Google ニュースのヘルプも、転載先には noindex のメタタグを使い、canonicalは「転載された記事は原本と全体の内容が大きく違うことが多いため」勧めないとしています。同じサイトの中の重複には rel="canonical" を使ってよい、とも書いています（[Google ニュース パブリッシャー センター](${SRC.googleNews})）。2023年6月のGoogle SEO オフィスアワーでも、canonicalは「ヒント」で、転載側を検索に出したくないなら転載側に noindex を、と答えています（[Google](${SRC.officeHours})）。`,
            `一方、Googleの正規URLの文書（2026年12月7日更新）は、1つのサイトの中では noindex で正規ページの選択を操作するのは勧めず、rel="canonical" を使うよう書いています（[Google 検索セントラル](${SRC.googleCanonJa})）。まとめると、自社サイトの中の重複はcanonical、他のサイトへの転載はnoindex（それができないならcanonical）が基本です。これはGoogle検索の話ですが、AIの検索機能の多くも検索の索引を土台にしているため、同じ考え方で整えておくのが無難です。`,
          ],
        },
        {
          heading: "note・Medium・LinkedInで設定できること",
          paragraphs: [
            "自分のアカウントで書く場合、転載先にnoindexを入れられるかどうかはプラットフォーム次第です。2026年12月18日に公式ヘルプで確かめた範囲は次のとおりです。",
          ],
          table: {
            head: ["プラットフォーム", "原本を指定する方法（canonical）", "noindex", "全文転載するなら"],
            rows: [
              ["Medium", "あり。読み込み（Import）機能を使うと原本のURLが自動でcanonicalになり、公開日も原本の日付になる。手動ではMore settings → Advanced Settingsで設定。設定できるのは著者だけ", "ヘルプでは確かめていない", "読み込み機能で転載し、ページのソースで canonical を確かめる"],
              ["note", "ヘルプとnote proの設定の一覧に、canonicalの設定は見当たらなかった", "同上、見当たらなかった", "全文転載は避け、要約や別の切り口の記事にして原本にリンクする"],
              ["LinkedIn（記事）", "公式ヘルプで確かめられなかった", "確かめられなかった", "全文転載は避け、要約や一部の引用にして原本にリンクする"],
            ],
            caption: "Medium・noteの公式ヘルプ（2026年12月18日に確認）をもとに作成。",
          },
          after: [
            `出典：[Medium：canonicalの設定](${SRC.mediumCanon})、[Medium：記事の読み込み](${SRC.mediumImport})、[noteヘルプ](${SRC.noteHelp})、[note proの設定](${SRC.notePro})。`,
            "note proで独自ドメインを使うと、note.comの記事のURLは独自ドメインへ転送されます（noteヘルプ）。この場合も「自社のWordPressとnoteの両方に同じ記事がある」状態は変わらないため、扱いは上の表と同じです。",
            `参考までに、Web担当者Forumはnoteの記事を許可を得て転載する際、ページのcanonicalをnoteの原本に向けています（[Web担当者Forum](${SRC.webtanNote})）。他社の媒体に記事を載せてもらう場合は、このように転載先の側でcanonicalかnoindexを入れてもらうよう、事前に依頼しておきます。`,
          ],
        },
        {
          heading: "何をどこに書くか：使い分けの表",
          table: {
            head: ["書く内容", "原本を置く場所", "外部プラットフォームでの扱い"],
            rows: [
              ["料金・営業時間・対応地域・サービス内容などの事実", "自社サイト（必ず）", "載せるなら「最新は公式サイトで」と書いてリンク。数字の写しは古くなりやすい"],
              ["手順・比較・よくある質問の答え", "自社サイト", "要約（3〜5行）と原本へのリンク"],
              ["事例・調査・独自のデータ", "自社サイト", "発表の背景や感想を外部で書き、データの本体は原本へ"],
              ["代表の考え・経験・業界の話題", "どちらでもよい", "noteやLinkedInで書き下ろしてよい。自社サイトの著者ページにまとめてリンクする"],
              ["採用・社内の雰囲気", "どちらでもよい", "note・LinkedInが向く。自社サイトの採用ページからリンク"],
            ],
          },
          after: [
            `Web担当者Forumの回答も、自社サイトへの検索流入を増やしたいなら転載は勧めず、読者を増やすことが目的なら外部への転載は有効、という整理です（[Web担当者Forum](${SRC.webtanRepost})）。AI検索でも同じで、「AIにお客様を自社サイトへ案内してほしい内容」は自社サイトに、「名前を知ってもらう内容」は外部にも、と分けるとぶれません。`,
          ],
        },
        {
          heading: "やり方の比較：要約・書き下ろし・全文転載",
          table: {
            head: ["やり方", "AIに引用されるのは", "向いている場面", "注意"],
            rows: [
              ["要約＋原本へのリンク", "主に自社サイト。外部は入口", "note・LinkedInの多く", "要約だけで答えが完結しないよう、詳しい手順や数字は原本に残す"],
              ["別の切り口で書き下ろし", "それぞれが別の質問の出典になる", "経験談・考え方をnoteやLinkedInで", "同じ文章の言い換えにしない。答える質問を変える"],
              ["全文転載（canonicalあり）", "多くは原本。ただし転載側に流れることもある", "Mediumの読み込み機能", "自社サイトで公開してから。ソースで canonical を確かめる"],
              ["全文転載（canonicalなし）", "どちらになるかわからない", "勧めない", "やむを得ないときは、原本の公開から間をあけ、冒頭に原本へのリンクを置く"],
            ],
          },
        },
        {
          heading: "WordPressを原本にする手順",
          list: [
            "先に自社サイトで公開する：記事はWordPressで公開し、外部に載せるのはそのあと。公開日を本文に表示する。",
            "canonicalを確かめる：公開した記事のページのソースを開き、rel=\"canonical\" がその記事自身のURLを指しているか確かめる（WordPress本体またはSEOプラグインが出します）。",
            "著者と日付を構造化データにそろえる：記事の著者名・公開日・更新日が、本文の表示と構造化データ（BlogPosting）で一致しているか確かめる。",
            "llms.txtに載っているか確かめる：/llms.txt を開き、原本の記事が載っているか確かめる。",
            "外部の記事の冒頭（または末尾）に原本へのリンクを置く：「この記事は◯◯（会社名）の公式サイトに掲載した記事の要約です」と書き、URLを載せる。",
            "外部のプロフィールから自社サイトへリンクする：note・Medium・LinkedInのプロフィール欄に公式サイトのURLを入れる。",
            "自社サイトから外部のアカウントへリンクする：会社概要や著者ページに、note・LinkedInのアカウントへのリンクを置く。構造化データの sameAs に入れられるなら入れる。",
            "記録する：どの記事を、いつ、どこに、どのやり方（要約・書き下ろし・全文転載）で載せたかを表に残す。",
          ],
        },
        {
          heading: "転載側が引用されていたときの確かめ方と直し方",
          paragraphs: [
            "まず、決めた質問（例：「◯◯ 選び方」「◯◯市 ◯◯ 料金」）をChatGPT・Perplexity・GoogleのAIモードに聞き、出典のURLを記録します。原本と転載のどちらが出ているかを、日付つきで残します。測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
          ],
          table: {
            head: ["わかったこと", "直し方"],
            rows: [
              ["Mediumの転載が引用されている", "ページのソースで canonical が原本を指しているか確かめる。指していなければ設定し直す"],
              ["note・LinkedInの全文転載が引用されている", "外部の記事を要約に書き換えて原本へのリンクを置く。原本には、外部にない手順・表・最新の数字を足す"],
              ["他社の媒体の転載が引用されている", "転載先にnoindex（またはcanonical）の設定を依頼する。契約や依頼の文面にも入れておく"],
              ["原本が出てこない", "原本が検索に載っているか（Search ConsoleのURL検査）、AIのクローラーをrobots.txtで止めていないかを確かめる"],
            ],
          },
          after: [
            "直したあとも、AIの回答がすぐ変わるとは限りません。数週間おいて同じ質問で確かめます。",
          ],
        },
        {
          heading: "やってはいけないこと",
          list: [
            "同じ記事を、noteにもLinkedInにもはてなブログにも、canonicalなしで全文コピーする",
            "外部にしか料金や営業時間を書かない（自社サイトにないと、AIは古い写しを答えやすくなる）",
            "原本を公開する前に外部へ転載する",
            "他人の記事を、許可なく自分のアカウントに転載する（Mediumのヘルプも、権利のある内容だけを読み込むよう求めています）",
            "AIに引用させるためだけに、同じ内容を言い回しだけ変えて量産する",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEOは、WordPressの投稿に、記事のURL・公開日・更新日・著者名・mainEntityOfPage（記事自身のURL）を入れた構造化データ（BlogPosting）を出します。llms.txtには、公開中の投稿と固定ページを更新順に最大30件載せます。原本の記事が「このサイトのこのURLにある」ことを、AIが読める形で示す部分を担当します。",
            "一方で、rel=\"canonical\" はWordPress本体やSEOプラグインが出すもので、Nurevo AEOは変えません。note・Medium・LinkedIn側の設定も変えられません。会社の構造化データに外部アカウント（sameAs）を足したい場合は、SEOプラグインの設定か、Nurevo AEOのフィルター（開発者向け文書の webmcp_canary_business_node）を使います。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "料金・営業時間などの事実は、自社サイトに最新の内容がある",
            "記事は自社サイトで先に公開している",
            "原本のページの canonical が、その記事自身のURLを指している",
            "本文の著者・公開日・更新日と、構造化データの値が一致している",
            "/llms.txt に原本の記事が載っている",
            "note・LinkedInには要約か書き下ろしを載せ、原本へリンクしている",
            "Mediumに全文転載するときは読み込み機能を使い、canonicalを確かめた",
            "他社の媒体への転載は、noindexかcanonicalを依頼した",
            "外部のプロフィールと自社サイトが、お互いにリンクしている",
            "決めた質問でAIの出典URLを記録し、数週間ごとに確かめている",
          ],
        },
      ],
      faqs: [
        { q: "noteに書いた記事はAIに引用されますか？", a: "引用されることはあります。ヴァリューズとnoteの共同調査は、noteへのAI経由の流入が予想より多いと紹介しています（件数や方法は非公開）。ただ、料金や営業時間のような事実は、お客様が予約や問い合わせに進める自社サイトに置くのが基本です。" },
        { q: "自社ブログとnote、どちらに書けばいいですか？", a: "事実・手順・事例のように、AIにお客様を自社サイトへ案内してほしい内容は自社サイトに。代表の考えや経験談、採用の話はnoteで書き下ろしてもよく、その場合は自社サイトからもリンクします。" },
        { q: "同じ記事をnoteに転載しても大丈夫ですか？", a: "今回確かめた範囲では、noteにcanonicalやnoindexを設定する機能は見当たりませんでした。全文転載すると、どちらが引用されるかを選べません。要約にして原本へリンクするか、別の切り口で書き下ろすのが安全です。" },
        { q: "Mediumに転載するときの注意は？", a: "読み込み（Import）機能を使うと、原本のURLが自動でcanonicalになります。手動で載せた場合はAdvanced Settingsで設定します。公開後にページのソースで canonical を確かめてください。" },
        { q: "LinkedInの記事は引用されやすいのですか？", a: "Semrushの調査では、ChatGPTの検索・AIモード・Perplexityの回答の平均11%がLinkedInを参照していました。ただ、LinkedInの記事に原本を指定する方法は公式ヘルプで確かめられなかったため、全文転載より要約＋リンクを勧めます。" },
        { q: "canonicalを入れればAIは必ず原本を引用しますか？", a: "いいえ。Googleもcanonicalは「ヒント」だと説明しており、転載側を検索から外すならnoindexを勧めています。AIの引用はさらに変わりやすいため、定期的に出典URLを確かめます。" },
        { q: "Nurevo AEOでcanonicalを設定できますか？", a: "できません。canonicalはWordPress本体やSEOプラグインが出します。Nurevo AEOは記事の構造化データ（BlogPosting）とllms.txtで、原本の記事のURL・日付・著者をAIが読める形にします。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、自社サイトがAIに読める状態か確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AI検索のクローラーへの対応を確かめられます。WordPressなら、Nurevo AEOで足りない部分を無料で整えられます。",
        label: "無料でAI対応をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "note、Medium、LinkedIn、Google、Google ニュース、Search Console、ChatGPT、OpenAI、Perplexity、Claude、Gemini、Yahoo、MSN、YouTube、Reddit、Semrush、Meltwater、maxaeo、WordPressおよび各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },
    en: {
      title: "Do Medium, LinkedIn and note posts help AI search? | Nurevo",
      description: "AI cites LinkedIn and Medium posts, but with the same article in two places the copy can win. Where to keep the original, canonical vs noindex, and a WordPress workflow.",
      h1: "Do articles on Medium, LinkedIn or note help you in AI search? Where to publish, and how to syndicate without losing the citation",
      lead: "Yes, but they are not a substitute for your own site. ChatGPT and Google AI Mode cite LinkedIn, Medium and note articles, yet when someone asks about your prices, hours or service area, the page you want cited is on your own site. The safe pattern: keep the full original on your site, publish a summary or a different angle elsewhere, and link back. If you republish in full, do it only where you can set the original as the canonical URL, as Medium's import tool does.",
      intro: [
        "Written December 18, 2026 (JST). Google's duplicate URL documentation, Google News help, and Medium's and note's help pages were checked that day. Study figures are as published on each source's page.",
        "This guide is about where to put your own writing and how to handle the same article in two places. For writing the article itself, see [blog posts AI cites](/guide/blog-articles-ai-citations); for how businesses appear in ChatGPT overall, see [how to appear in ChatGPT](/guide/appear-in-chatgpt).",
        "Nothing here guarantees a place in AI answers. AI answers vary with wording and from day to day.",
      ],
      sections: [
        {
          heading: "What the top-ranking guides cover, and what they leave out",
          paragraphs: [
            "We searched in English and Japanese for \"Medium or my own site for AI visibility\", \"LinkedIn articles cited by AI\" and \"cross-posting to note\", and read about fifteen top results.",
          ],
          table: {
            head: ["Typical guide", "What it answers", "What it misses"],
            rows: [
              ["SEO Q&A columns", "Cross-posting hurts search traffic to your site; it helps reach readers", "No AI search; no canonical or noindex; no platform settings"],
              ["Platform-led explainers (note)", "note gets a lot of AI-referred traffic; in-depth posts do well", "Figures come from the platform itself with no counts or method; nothing on duplicates"],
              ["LinkedIn citation studies", "LinkedIn is cited often; original posts dominate", "Nothing on how this relates to your own site, or duplicates"],
              ["Syndication tests", "Copies are sometimes cited instead of originals; noindex is safest", "No check of what each platform lets you set; no WordPress steps"],
              ["Platform comparisons", "Pros and cons of Medium, Substack and owned sites", "Little or no data or sources"],
            ],
          },
          after: [
            "This guide covers all of those questions and adds Google's own guidance, what note, Medium and LinkedIn actually let you set (and what we could not confirm), a WordPress-first workflow, and what to do when the copy is the one being cited.",
          ],
        },
        {
          heading: "The numbers: does AI cite articles on outside platforms?",
          paragraphs: [
            `Semrush analysed 325,000 prompts to ChatGPT Search, Google AI Mode and Perplexity in January-February 2026 and found that on average 11% of responses referenced LinkedIn (ChatGPT Search 14.3%, AI Mode 13.5%, Perplexity 5.3%). About 95% of the cited posts were original rather than reshares ([Semrush](${SRC.semrush}), a joint study with LinkedIn).`,
            `Meltwater analysed 9.5 million citations across six AI platforms and put the share of all citations at 1.52% for YouTube, 0.53% for LinkedIn, 0.44% for Reddit and 0.21% for Medium ([Meltwater](${SRC.meltwater}), also with LinkedIn). It counts differently from Semrush's "11% of responses", so the two figures cannot be compared.`,
            `In Japan, a joint study by Valuesccg and note reported that AI-referred traffic to note was about four times what its search traffic would predict, and that articles read via AI averaged over 6,000 characters ([Netshop Impress](${SRC.netshop}), [Web Tantousha Forum](${SRC.webtanNote})). The figures are note's own data; counts and method are not published.`,
            "So outside platforms can be AI sources. The real question is which copy gets cited when the same article is on your site too.",
          ],
        },
        {
          heading: "Same article in two places: which one gets cited?",
          paragraphs: [
            `In June 2026 the AEO vendor maxaeo republished 18 B2B SaaS articles in full on Medium and LinkedIn and counted 143 AI citations to one of the tested versions: the original on the brand's domain 101 (70.6%), Medium 18 (12.6%), LinkedIn 16 (11.2%) and more than one version in the same answer 8 (5.6%) ([maxaeo](${SRC.maxaeo})). It is the vendor's own small test, and it says so.`,
            `SEO consultant Glenn Gabe looked at nine publishers syndicating to Yahoo and MSN and found ChatGPT, Perplexity, Claude and Gemini citing the syndicated copy instead of the original in several cases. He gives no totals, but concludes that noindexing the syndicated copy is "still the safest bet" ([GSQi](${SRC.gsqi})).`,
            "Read together: the original usually wins, but something like a third of citations can go to copies. If a customer asks AI about your prices and the source is your LinkedIn article, they never reach your booking form or your current price list.",
          ],
        },
        {
          heading: "Google's position: noindex, not canonical, for syndication",
          paragraphs: [
            `In May 2023 Google removed "managing syndicated content" from its canonical documentation and added that the canonical link element is not recommended for avoiding duplication by syndication partners; the most effective solution is for partners to block indexing ([Search Engine Roundtable](${SRC.ser2023May})). In July 2023 Google's Danny Sullivan said the recommendation is to require partners to use noindex, and that canonical is designed primarily for near-duplicate pages ([Search Engine Roundtable](${SRC.ser2023Jul})).`,
            `Google News help says the same: partners should use a noindex meta tag, and canonical is not recommended because syndicated articles often differ a lot from the original; within the same site, rel="canonical" is fine ([Google News Publisher Center](${SRC.googleNews})). In the June 2023 SEO office hours, Google called canonical "a hint" and recommended noindex on syndicated versions you want kept out of Search ([Google](${SRC.officeHours})).`,
            `Google's duplicate URL documentation (updated December 7, 2026) says that within one site, noindex should not be used to steer canonical selection; use rel="canonical" instead ([Google Search Central, Japanese](${SRC.googleCanonJa})). In short: canonical for duplicates within your own site, noindex for copies elsewhere (or canonical where noindex is not available). This is Google Search guidance, but many AI search features build on search indexes, so aligning with it is the sensible default.`,
          ],
        },
        {
          heading: "What note, Medium and LinkedIn let you set",
          paragraphs: [
            "When you post from your own account, whether you can mark a copy noindex depends on the platform. Here is what we could confirm in official help on December 18, 2026.",
          ],
          table: {
            head: ["Platform", "Point to the original (canonical)", "noindex", "If you republish in full"],
            rows: [
              ["Medium", "Yes. The Import tool sets the source URL as canonical automatically and backdates the post. Manually: More settings > Advanced Settings. Only the author can set it", "Not checked in help", "Use Import, then check canonical in the page source"],
              ["note", "No canonical setting found in note's help or the note pro settings list", "Not found either", "Avoid full copies; publish a summary or a different angle and link to the original"],
              ["LinkedIn (articles)", "Could not confirm in official help", "Could not confirm", "Avoid full copies; publish a summary or excerpt and link to the original"],
            ],
            caption: "Based on Medium's and note's official help, checked December 18, 2026.",
          },
          after: [
            `Sources: [Medium: set a canonical link](${SRC.mediumCanon}), [Medium: importing a post](${SRC.mediumImport}), [note help](${SRC.noteHelp}), [note pro settings](${SRC.notePro}).`,
            "With a custom domain on note pro, note.com article URLs redirect to that domain (note help). You still have the same article on WordPress and on note, so treat it as in the table.",
            `For reference, when Web Tantousha Forum republished a note article with permission, it pointed the page's canonical at the note original ([Web Tantousha Forum](${SRC.webtanNote})). When another publisher runs your article, ask them in advance to add canonical or noindex in the same way.`,
          ],
        },
        {
          heading: "What goes where",
          table: {
            head: ["Content", "Where the original lives", "On outside platforms"],
            rows: [
              ["Facts: prices, hours, service area, what you offer", "Your site, always", "If mentioned, say \"see our site for current details\" and link. Copied figures go stale"],
              ["How-tos, comparisons, answers to common questions", "Your site", "A 3-5 line summary and a link"],
              ["Case studies, research, original data", "Your site", "Write the backstory or takeaways outside; keep the data on the original"],
              ["Founder's views, experience, industry topics", "Either", "Fine to write natively on note or LinkedIn; link them from your author page"],
              ["Hiring and culture", "Either", "note and LinkedIn suit it; link from your careers page"],
            ],
          },
          after: [
            `A Web Tantousha Forum column draws the same line: do not cross-post if your goal is search traffic to your site; cross-posting is fine if the goal is reaching readers ([Web Tantousha Forum](${SRC.webtanRepost})). For AI search, put what you want AI to send customers to on your site, and use outside platforms for what makes your name known.`,
          ],
        },
        {
          heading: "Options compared: summary, native piece, full copy",
          table: {
            head: ["Approach", "What AI tends to cite", "Good for", "Watch out"],
            rows: [
              ["Summary + link to original", "Mostly your site; the copy is a doorway", "Most note and LinkedIn posts", "Keep the full steps and figures on the original so the summary does not answer everything"],
              ["A different angle, written natively", "Each can be a source for a different question", "Experience and opinion on note or LinkedIn", "Not a reworded copy; answer a different question"],
              ["Full copy with canonical", "Usually the original, but citations can leak", "Medium's Import tool", "Publish on your site first; check canonical in the source"],
              ["Full copy without canonical", "Unpredictable", "Not recommended", "If unavoidable, wait after the original goes live and put a link to it at the top"],
            ],
          },
        },
        {
          heading: "A WordPress-first workflow",
          list: [
            "Publish on your site first, then outside. Show the publication date on the page.",
            "Check canonical: view the source of the published post and confirm rel=\"canonical\" points to the post's own URL (WordPress core or your SEO plugin outputs it).",
            "Match author and dates: confirm the author, published and modified dates agree between the visible page and the structured data (BlogPosting).",
            "Check llms.txt: open /llms.txt and confirm the original is listed.",
            "Link back from the copy: at the top or bottom of the outside post, write \"This is a summary of an article on [company]'s website\" with the URL.",
            "Link from your profiles: add your website to your note, Medium and LinkedIn profiles.",
            "Link out from your site: put your note and LinkedIn accounts on your about or author page, and in structured data sameAs if you can.",
            "Keep a record: which article went where, when, and how (summary, native or full copy).",
          ],
        },
        {
          heading: "When the copy is being cited: how to check and fix it",
          paragraphs: [
            "Ask ChatGPT, Perplexity and Google AI Mode a fixed set of questions and record the cited URLs with dates, noting whether the original or a copy appears. See [measuring AI visibility](/guide/measure-ai-visibility) for a method.",
          ],
          table: {
            head: ["What you find", "What to do"],
            rows: [
              ["The Medium copy is cited", "Check in the source that canonical points to the original; set it if not"],
              ["A full copy on note or LinkedIn is cited", "Rewrite the outside post as a summary with a link; add steps, tables or current figures to the original that the copy lacks"],
              ["Another publisher's copy is cited", "Ask them to add noindex (or canonical); put it in your agreement next time"],
              ["The original never appears", "Check it is indexed (Search Console URL Inspection) and that robots.txt does not block AI crawlers"],
            ],
          },
          after: [
            "Even after a fix, AI answers may not change right away. Recheck with the same questions after a few weeks.",
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Copy the same article in full to note, LinkedIn and other blogs with no canonical",
            "Put prices or hours only on outside platforms (without them on your site, AI is more likely to repeat an old copy)",
            "Republish outside before the original is live",
            "Republish someone else's article on your account without permission (Medium's help also limits imports to content you have the right to use)",
            "Mass-produce reworded versions of the same piece just to get cited",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "On WordPress posts, Nurevo AEO publishes BlogPosting structured data with the URL, published and modified dates, author name and mainEntityOfPage (the post's own URL). llms.txt lists up to 30 published posts and pages, most recently updated first. Its part is to show AI, in a readable form, that the original lives at this URL on your site.",
            "rel=\"canonical\" comes from WordPress core or your SEO plugin; Nurevo AEO does not change it, and it cannot change anything on note, Medium or LinkedIn. To add your outside accounts (sameAs) to your business structured data, use your SEO plugin's settings or Nurevo AEO's filter (webmcp_canary_business_node in the developer docs).",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Current prices, hours and other facts are on your own site",
            "Articles are published on your site first",
            "The original's canonical points to its own URL",
            "Visible author and dates match the structured data",
            "/llms.txt lists the original",
            "note and LinkedIn carry summaries or native pieces that link to the original",
            "Full copies on Medium use Import, and canonical was checked",
            "Other publishers were asked to add noindex or canonical",
            "Outside profiles and your site link to each other",
            "You record cited URLs for fixed questions and recheck every few weeks",
          ],
        },
      ],
      faqs: [
        { q: "Do AI assistants cite LinkedIn articles?", a: "Yes. In Semrush's study, 11% of ChatGPT Search, AI Mode and Perplexity responses referenced LinkedIn on average. We could not confirm a way to set a canonical on LinkedIn articles in official help, so summaries with a link are safer than full copies." },
        { q: "Should I publish on Medium or my own site?", a: "Put facts, how-tos and case studies, the things you want AI to send customers to, on your own site. Use Medium for reach, ideally with the Import tool so the original is set as canonical." },
        { q: "Is cross-posting to note safe?", a: "We found no canonical or noindex setting in note's help. With a full copy you cannot choose which version gets cited, so summarise and link, or write a different piece." },
        { q: "Does canonical guarantee AI cites my original?", a: "No. Google calls canonical a hint and recommends noindex to keep syndicated copies out of Search. AI citations vary even more, so check cited URLs regularly." },
        { q: "How long should I wait before republishing?", a: "We found no official figure. What matters is that the original is published and indexed first; check it with Search Console URL Inspection before republishing." },
        { q: "What about Substack or other blogs?", a: "We did not check their settings for this guide. Apply the same rule: look for a canonical setting in official help; if there is none, publish a summary with a link." },
        { q: "Can Nurevo AEO set canonical tags?", a: "No. Canonical comes from WordPress core or your SEO plugin. Nurevo AEO makes the original's URL, dates and author readable to AI through BlogPosting structured data and llms.txt." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, check whether AI can read your own site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "note, Medium, LinkedIn, Substack, Google, Google News, Search Console, ChatGPT, OpenAI, Perplexity, Claude, Gemini, Yahoo, MSN, YouTube, Reddit, Semrush, Meltwater, maxaeo, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
