// Content page (store owners on Shopify): how a Shopify store reaches AI
// answers, through two separate paths (AI crawlers reading the storefront,
// and Shopify Catalog feeding the AI channels of agentic storefronts), which
// channels a store that sells only in Japan is eligible for, what to check in
// Sales channels > Agentic, Catalog requirements and excluded categories,
// product data, /agents.md and /llms.txt, knowledge base, and how to measure.
// Distinct from agency-non-wordpress-client-sites-ai-search (agency view,
// five platforms, robots/llms/schema only), chatgpt-shopping-product-feed
// (OpenAI feeds, WooCommerce) and online-shop-ai-search (product pages in
// general).
//
// Written 2026-12-10 (JST). Outside facts (Shopify Help Center pages show no
// update date; read as stored copies retrieved 2026-12-07..12-10):
// - agentic-storefronts: channels ChatGPT, Google AI Mode and Gemini,
//   Microsoft Copilot, Meta; active by default for eligible stores; every
//   channel needs Catalog-eligible products and Terms of service, Privacy
//   policy, Return and refund policy in Settings > Policies; each channel has
//   its own requirements such as countries sold to; orders show channel or
//   referrer attribution; Agentic plan stores: agentic checkout off by default.
// - chatgpt: must sell to customers in the US, can be based outside; no fees
//   beyond payment processing; opt-out of Catalog access can take up to 7
//   days; legal disclosures in the first 6,000 characters of descriptions;
//   products in OpenAI's prohibited list don't display.
// - google: must sell to US, Canada or Australia; GMC account linked; rolling
//   out; otherwise status "Referring customers to your store".
// - meta: sell to at least one of AU, CA, JP, MX, SG, UK, US; checkout only
//   shown to customers there; Muse orders labelled "Meta AI and Muse".
// - microsoft: must sell to US customers.
// - agentic-home: "Manage for me" default vs "Manual"; "Automatically enable
//   new channels"; permission "Manage and install apps and channels";
//   performance data (sales, orders, sessions, conversion) per channel, not for
//   headless or Agentic plan stores; Explore report; search preview tool with
//   listing completeness (description, images, reviews, price competitiveness
//   within 15%, variant option names, policies), described as directional.
// - shopify-catalog/requirements: Starter plan or higher, not private; title,
//   at least 1 image, price > 0, published to Online Store/Hydrogen/Headless,
//   not Unlisted; account verification and standing; excluded categories list.
// - products: listed with title, description, options, images, price,
//   shipping prices, availability; carrier-calculated and app rates not
//   shared; up to two shipping options per variant; Channel mapping
//   (metafields, metaobjects, tag prefixes); B2B-only excluded; robots.txt
//   blocking affects only open-web discovery, not Catalog; /agents.md
//   canonical, /llms.txt and /llms-full.txt can serve the same; default
//   content: store name, URL, sitemap, policies, discovery endpoints; templates
//   agents.md.liquid / llms.txt.liquid / llms-full.txt.liquid.
// - knowledge-base: replacing the Knowledge Base app (deprecated 2027-01-15);
//   up to 1,000 facts; published facts public via Ask MCP; language list not
//   stated.
// - optimizing-products (ja): fields AI platforms consider; optimizing "may"
//   improve placement.
// - OpenAI help 20001241 (ja): checkout happens on the merchant's store;
//   OpenAI cannot manage merchant catalogs or order reports.
// - Shopify newsroom 2026-03-24; Netshop Impress 2026-03-30 (US buyers).
// - Community: May 2026 change to /llms.txt (thread 629150, Consentmo
//   2026-05-29); a September community measurement says /llms.txt is served
//   as a mirror (HTTP 200), not a redirect. Written as "reported by users".
// - shopify.dev llms.txt.liquid (read 2026-12-08 for the agency article):
//   official advice is that most stores don't need it.
// Product facts: Nurevo plugin is WordPress only; /check works on any URL.
// Not stated on purpose: AI traffic statistics from vendor articles,
// Shopify plan prices, Japanese-language support of the knowledge base,
// any date for ChatGPT/Google/Copilot channels opening to Japanese buyers.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";

const H = "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts";
const SRC = {
  agentic: H,
  chatgpt: `${H}/chatgpt`,
  google: `${H}/google`,
  meta: `${H}/meta`,
  microsoft: `${H}/microsoft`,
  home: `${H}/agentic-home`,
  products: `${H}/products`,
  kb: `${H}/knowledge-base`,
  catalogReq: "https://help.shopify.com/en/manual/shopify-catalog/requirements",
  optimizeJa: "https://help.shopify.com/ja/manual/shopify-catalog/optimizing-products",
  jpPage: "https://www.shopify.com/jp/agentic-storefronts",
  openaiJa: "https://help.openai.com/ja-jp/articles/20001241-shopping-from-shopify-merchants-in-chatgpt",
  momentum: "https://www.shopify.com/news/agentic-commerce-momentum",
  netshop: "https://netshop.impress.co.jp/n/2026/03/30/15829",
  shopLlms: "https://shopify.dev/docs/storefronts/themes/architecture/templates/llms-txt-liquid",
  shopSchema: "https://www.shopify.com/jp/blog/ecommerce-schema",
  community: "https://community.shopify.com/t/shopify-just-killed-llms-txt-for-all-stores-heres-what-to-do/629150",
  consentmo: "https://www.consentmo.com/blog-posts/shopifys-new-ai-discovery-files",
  shopAeo: "https://www.shopify.com/blog/aeo-for-ecommerce",
  fudge: "https://www.fudge.ai/guides/shopify-chatgpt-search-optimization/",
  fastlane: "https://ecommercefastlane.com/ai-search-visibility-for-shopify-stores/",
  useamp: "https://useamp.com/blog/shopify-ai-search-optimization-guide/",
  sufio: "https://sufio.com/blog/llm-optimization-shopify-guide/",
  digitalsuits: "https://digitalsuits.co/blog/top-10-llmo-techniques-for-shopify-merchants-the-complete-llm-optimization-guide/",
  airev: "https://ai-revolution.co.jp/media/shopify-ai-search-traffic/",
  shopGeoJa: "https://www.shopify.com/jp/blog/generative-engine-optimization",
  salesforce: "https://www.salesforce.com/jp/commerce/ai/ai-readiness-seo-checklist/",
};

export default {
  slug: "shopify-store-ai-search",
  targetQueries: [
    "Shopify AI検索対策",
    "Shopify ChatGPT 掲載 日本",
    "Shopify llms.txt agents.md",
    "Shopify AI search optimization",
    "Shopify agentic storefronts eligibility countries",
    "Shopify Catalog requirements AI channels",
  ],
  related: ["online-shop-ai-search", "chatgpt-shopping-product-feed", "agency-non-wordpress-client-sites-ai-search", "llms-txt", "robots-txt-ai-crawlers"],
  locales: {
    ja: {
      title: "ShopifyストアのAI検索対策：日本の店が設定で確かめること | Nurevo",
      description: "Shopify の店がAIの回答に出る2つの通り道（AIのクローラーと Shopify Catalog）と、日本だけで売る店が対象になるAIチャネル、管理画面で確かめる手順をまとめました。",
      h1: "ShopifyストアのAI検索対策：日本の店が管理画面で確かめることと、商品データの整え方",
      lead: "Shopify の店の情報がAIに届く通り道は2つあります。1つは ChatGPT や Perplexity などのクローラーがストアのページを読む通常の道、もう1つは Shopify Catalog が商品データを ChatGPT・Google の AI モードと Gemini・Microsoft Copilot・Meta に渡す「エージェンティックストアフロント」です。2つ目は要件を満たすストアで最初から有効ですが、ChatGPT と Copilot はアメリカの客に売っていること、Google はアメリカ・カナダ・オーストラリアのどれかに売っていることが条件で、日本だけで売る店が対象になるのは Meta だけです。日本の店は、まず1つ目の通り道（ページの本文・構造化データ・robots.txt）を整え、そのうえで管理画面の「販売チャネル > Agentic」で自分の店の状態を確かめます。",
      intro: [
        "作成日：2026年12月10日（JST）。対象は、Shopify でネットショップを運営している店主と担当者です。Shopify のヘルプには更新日が表示されないため、この記事の内容は2026年12月7日〜10日に読んだ時点のものです。チャネルの対象国や画面の名前は変わることがあるので、作業の前に自分の管理画面とヘルプで確かめてください。",
        "この記事の作業をしても、AIの回答に店や商品が出ることは約束できません。AIの回答は聞き方や日によって変わり、どの商品を出すかは各AIの会社が決めます。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「Shopify AI検索対策」「Shopify LLMO」「Shopify AI search optimization」などで上位に出る記事を9本と、Shopify コミュニティ・ニュースの記事を5本読みました（2026年12月10日）。英語では [Shopify ブログ（12月2日）](${SRC.shopAeo})、[Fudge（12月2日更新）](${SRC.fudge})、[eCommerce Fastlane（10月24日更新）](${SRC.fastlane})、[AMP（2月）](${SRC.useamp})、[Sufio（2025年7月）](${SRC.sufio})、[DigitalSuits（2025年11月）](${SRC.digitalsuits})、日本語では [AI革命（11月20日更新）](${SRC.airev})、[Shopify 日本のブログ（6月5日）](${SRC.shopGeoJa})、[Salesforce（11月17日更新）](${SRC.salesforce})です。`,
            "新しい英語の記事は管理画面の操作まで書いていますが、アメリカの店が前提です。日本語の記事は、6月の時点の情報のまま（エージェンティックストアフロントはアメリカだけの先行提供）だったり、Shopify に限らない一般論だったりしました。",
          ],
          table: {
            head: ["抜けていた点", "なぜ店が困るか"],
            rows: [
              ["日本だけで売る店が、どのチャネルの対象か", "ヘルプのチャネルごとのページに「売り先の国」の条件があるが、まとめた記事がない。対象外のチャネルの設定を何時間も探すことになる"],
              ["通り道が2つあることの区別", "robots.txt でAIのボットを止めても Catalog 経由の掲載は止まらない。逆に Catalog を整えても、ページの本文が薄ければ通常のAI検索では読まれない"],
              ["Shopify Catalog の対象外の商品", "酒・医薬品・花火・生き物など、対象外の分野の一覧を書いた記事がない。対象外の商品の説明を直しても Catalog には載らない"],
              ["/llms.txt の現状", "古い記事は「アプリで llms.txt を置く」と勧めるが、2026年5月から Shopify が /agents.md と同じ中身を出している。アプリを入れる前に、今何が出ているかを見る手順が要る"],
              ["測り方", "多くは「AIに聞いてみる」だけ。管理画面のチャネル別の数字、検索プレビュー、GA4 の参照元を分けて書いた記事は少ない"],
            ],
            caption: "個別の記事の評価ではなく、日本の店がこの作業をするときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "まず結論：AIに届く通り道は2つ",
          paragraphs: [
            "Shopify の店の情報は、次の2つの道でAIに届きます。仕組みも、設定する場所も、日本の店にとっての意味も違います。",
          ],
          table: {
            head: ["", "① AIのクローラーがストアのページを読む", "② Shopify Catalog → エージェンティックストアフロント"],
            rows: [
              ["どのAI", "ChatGPT の検索、Perplexity、Google の AI による概要など、ウェブを読むAI全般", "ChatGPT、Google の AI モードと Gemini、Microsoft Copilot、Meta（Meta AI と Muse）"],
              ["何が読まれる", "商品ページ・コレクション・ブログ・会社情報の本文、構造化データ、robots.txt、/llms.txt など", "Catalog に入った商品データ（タイトル・説明・オプション・画像・価格・送料・在庫など）と、ストアのポリシー"],
              ["設定する場所", "商品・ページの編集画面、テーマ、オンラインストアの設定", "管理画面の「販売チャネル > Agentic」と、設定の「ポリシー」"],
              ["日本だけで売る店", "対象（国の条件はない）", "Meta だけが対象。ChatGPT・Copilot はアメリカ、Google はアメリカ・カナダ・オーストラリアへの販売が条件"],
              ["止め方", "robots.txt（ただし②は止まらない）", "チャネルごとの「Shopify Catalog へのアクセス」をオフ、または商品を「非公開（Unlisted）」に"],
            ],
            caption: `出典：Shopify ヘルプ（[エージェンティックストアフロント](${SRC.agentic})、[商品](${SRC.products})、各チャネルのページ）。2026年12月に確認。`,
          },
          after: [
            "日本の店にとって、いま効き目が大きいのは①です。②は対象のチャネルが広がったときに効くので、要件（ポリシーと商品データ）を先に満たしておくのが現実的な順番です。",
          ],
        },
        {
          heading: "チャネルごとの条件：日本だけで売る店はどれが対象か",
          paragraphs: [
            "Shopify のヘルプは、どのチャネルにも共通する条件として、商品が Shopify Catalog の要件を満たすこと、設定の「ポリシー」で利用規約・プライバシーポリシー・返品と返金のポリシーを書いていることを挙げています。そのうえでチャネルごとに「どの国の客に売っているか」の条件があります。",
          ],
          table: {
            head: ["チャネル", "売り先の国の条件", "日本だけで売る店", "主な注意"],
            rows: [
              [`[ChatGPT](${SRC.chatgpt})`, "アメリカの客に売っていること（ストアはアメリカ国外にあってよい）", "対象外", "手数料は通常の決済手数料のみ。説明文の最初の6,000文字以内に法的な表示を書くよう求めている"],
              [`[Google AI モードと Gemini](${SRC.google})`, "アメリカ・カナダ・オーストラリアのどれかに売っていること（ストアの国は問わない）", "対象外（状態は「ストアに顧客を紹介」になる）", "Google Merchant Center のアカウントをつなぐ必要がある。順次提供中"],
              [`[Microsoft Copilot](${SRC.microsoft})`, "アメリカの客に売っていること", "対象外", "Catalog へのアクセスをオフにすると、エージェントによる決済もオフになる"],
              [`[Meta（Meta AI・Muse）](${SRC.meta})`, "オーストラリア・カナダ・日本・メキシコ・シンガポール・イギリス・アメリカのどれかに売っていること", "対象", "Meta 上の決済が表示されるのは、これらの国の客だけ。Muse 経由の注文は販売チャネル「Meta AI and Muse」として表示"],
            ],
            caption: "各チャネルの Shopify ヘルプ（英語版、2026年12月7日〜10日に読んだ写し）。ヘルプに更新日の表示はありません。",
          },
          after: [
            `ChatGPT のショッピングについては OpenAI のヘルプも、購入手続きはマーチャントのオンラインストアで行われ、OpenAI はマーチャントの商品や注文のレポートを管理できないと説明しています（[OpenAI ヘルプ](${SRC.openaiJa})）。Shopify が2026年3月24日に「数百万の店が ChatGPT で売れるようになった」と発表したときも、日本の報道はアメリカの購入者向けと伝えていました（[Shopify ニュース](${SRC.momentum})、[ネットショップ担当者フォーラム（3月30日）](${SRC.netshop})）。日本の購入者への提供時期は、確かめた範囲では発表されていません。`,
            "海外にも売っている日本の店は話が変わります。マーケットの設定でアメリカに売っていれば ChatGPT と Copilot の対象になり得るので、英語の商品情報と送料の設定が大事になります。",
          ],
        },
        {
          heading: "管理画面で確かめる手順（約15分）",
          paragraphs: [
            `手順は Shopify ヘルプの[エージェンティックストアフロントの管理](${SRC.home})と各チャネルのページによります。設定を変えるには「アプリと販売チャネルの管理とインストール」の権限が要ります（ストアのオーナーは最初から持っています）。`,
          ],
          list: [
            "設定 >「ポリシー」を開き、利用規約・プライバシーポリシー・返品と返金のポリシーの3つが空でないことを確かめる。どのチャネルでも条件になっている。",
            "設定 >「マーケット」で、どの国に売っているかを確かめる。上の表と照らして、対象になり得るチャネルを書き出す。",
            "管理画面の「販売チャネル > Agentic」を開く。「設定 > 販売チャネル」の一覧に Agentic が出ていなくても、オプトアウトしたという意味ではないとヘルプは説明している。",
            "「チャネル」の欄でチャネルごとの状態を見る。売り先の国が条件に合わないチャネルは、販売ではなく「ストアに顧客を紹介」のような状態になる。",
            "チャネル設定のアイコンを開き、「Manage for me」（Shopify に任せる。初期状態）か「Manual」（手動）かを確かめる。任せる場合は、新しいチャネルや機能にも自動で参加する。",
            "手動にする場合は、チャネルごとに「Shopify Catalog へのアクセス」と「エージェントによる決済」のオン・オフを選び、「新しいチャネルを自動で有効にする」をどうするかも決める。",
            "「ソース > Shopify Catalog」で、Catalog に入っている商品と、対象外の理由が出ていないかを見る。",
          ],
          after: [
            "ChatGPT と Copilot では、Catalog へのアクセスをオフにしても、データの共有が止まるまで最大7日かかるとされています。特定の商品だけをどこにも出したくないときは、商品を「非公開（Unlisted）」にする方法がありますが、検索エンジンやストア内の検索からも外れる点に注意します。",
          ],
        },
        {
          heading: "Shopify Catalog に載る条件と、対象外の商品",
          paragraphs: [
            `[Catalog の要件](${SRC.catalogReq})は、ストアと商品とアカウントの3つに分かれています。ストアは Starter プラン以上で、パスワードで保護されていないこと。商品は、タイトルと1枚以上の画像があり、価格が0より大きく（無料の商品は載らない）、オンラインストアなどの販売チャネルに公開され、非公開になっていないこと。アカウントは、メールの確認・2段階認証・本人と事業の確認が済み、実際の販売と発送の実績、チャージバックの少なさなどで「時間をかけて審査される」とされています。`,
            "対象外の分野も決まっています。日本のネットショップに関係しそうなものを抜き出すと次のとおりです（全部ではありません）。管理画面のカテゴリだけでなく、商品の情報から判断されるとされています。",
          ],
          list: [
            "酒類、たばこ・電子たばこ、CBD のサプリメントを含む喫煙関連",
            "処方薬・医療用の製品",
            "武器とその付属品、エアガン・アーチェリーなど娯楽用の武器、花火",
            "燃料・農薬・消火器・薪などの危険物",
            "成人向けの商品、避妊具などの性の健康に関する商品",
            "地金・記念硬貨・仮想通貨などのお金に関わる商品、延長保証や設置などの付帯サービス、イベントのチケット、生き物",
          ],
          after: [
            "これらを扱う店は、②の通り道にはそもそも載らないので、①（ページの本文と構造化データ）に力を入れます。B2B だけで売る商品も対象外で、B2B と一般の両方に売る商品は一般向けの価格で表示されます。",
          ],
        },
        {
          heading: "商品データの整え方：AIのチャネルが使う項目",
          paragraphs: [
            `Shopify の日本語のヘルプは、AIのプラットフォームが見る項目として、タイトル、説明、画像、タイプ・販売元・コレクション・タグ、バーコード（JAN・GTIN など）、オプション名を含むバリエーションを挙げ、明確で正確かつ詳しい説明を勧めています。ただし整えれば必ず上位に出るとは書いておらず、他の要素も結果に影響するとしています（[AI プラットフォーム向けの商品の最適化](${SRC.optimizeJa})）。`,
          ],
          table: {
            head: ["項目", "整え方", "ヘルプにある注意"],
            rows: [
              ["タイトル", "商品名・ブランド・主な仕様（容量・サイズ・色など）を文字で", "区切り文字やタグの接頭辞は「チャネルマッピング」で扱いを決められる"],
              ["説明", "素材・サイズ・使い方・対象の人・注意事項を本文で。画像の中だけに書かない", "ChatGPT は法的な表示を最初の6,000文字以内に"],
              ["オプション名", "「S/M/L」より「サイズ」、色のコードより色の名前", "検索プレビューは大文字3文字以内のコードを指摘する"],
              ["バーコード", "JAN コードがある商品は入れる", "—"],
              ["価格", "通常価格と割引前価格のどちらを出すか決める", "表示する価格はチャネルマッピングで選べる"],
              ["送料", "定額・価格別・重量別の送料で設定する", "配送業者の計算やアプリの送料、店頭受け取りは共有されない。1つのバリエーションにつき最大2つ（最安と最速）"],
              ["メタフィールド", "素材・原産国などをメタフィールドに持っているなら、チャネルマッピングで Catalog に渡す", "—"],
            ],
            caption: `出典：Shopify ヘルプ（[商品](${SRC.products})、[ChatGPT](${SRC.chatgpt})、[管理](${SRC.home})）。`,
          },
          after: [
            "この整え方は①にもそのまま効きます。商品ページの本文が詳しく正確なら、クローラーが読むページも、Catalog が渡すデータも良くなるからです。商品ページの書き方そのものは「[ネットショップのAI検索対策](/guide/online-shop-ai-search)」にまとめています。",
          ],
        },
        {
          heading: "/agents.md と /llms.txt：アプリを入れる前に今の中身を見る",
          paragraphs: [
            `Shopify のヘルプによると、すべてのストアが /agents.md を自動で出し、/llms.txt と /llms-full.txt も同じ中身を出せます。既定の中身は、ストア名・URL・サイトマップへのリンク・ストアのポリシーと、ほかの情報を取りに行くための入口で、サードパーティのアプリは要りません。変えたいときはテーマに agents.md.liquid（3つすべてに効く）や llms.txt.liquid（/llms.txt だけ）を足します（[商品のページ](${SRC.products})）。開発者向けの文書は、ほとんどのストアでは llms.txt.liquid を足す必要はないとしています（[shopify.dev](${SRC.shopLlms})、2026年12月8日に確認）。`,
            `この変更は2026年5月ごろに入り、それまで自分で /llms.txt を置いていた店から「上書きされた」という声が出ました（[Shopify コミュニティ](${SRC.community})、[Consentmo（5月29日）](${SRC.consentmo})）。9月のコミュニティの測定では、/llms.txt は転送ではなく /agents.md と同じ中身をそのまま返していたと報告されています。`,
            "手順は、ブラウザで自分のストアの /agents.md と /llms.txt を開き、店名・ポリシーが正しく出ているかを見るだけです。llms.txt を置くことがAIの回答に出る条件になる、という公式の説明はどのAIの会社からも出ていないので、llms.txt のためだけにアプリを入れる必要は薄いと考えます。テンプレートを足すなら、足す前の中身を保存しておきます。",
          ],
        },
        {
          heading: "robots.txt と構造化データ：①の通り道を整える",
          paragraphs: [
            `Shopify のヘルプは、robots.txt でAIのクローラーを止めても、影響するのはウェブ上での発見だけで、Shopify Catalog 経由の掲載は止まらないと説明しています（[商品のページ](${SRC.products})）。逆に言えば、日本の店が①でAIに読まれたいなら、robots.txt で ChatGPT の検索用（OAI-SearchBot）や PerplexityBot を止めていないことが大事です。Shopify の robots.txt は既定のままで足りる店がほとんどです。ボットごとの違いは「[robots.txt でAIクローラーを許可する方法](/guide/robots-txt-ai-crawlers)」で説明しています。`,
            `構造化データは、テーマによって商品と記事のページに基本のものが自動で出ます（[Shopify 日本のブログ](${SRC.shopSchema})）。SEO アプリを入れている店は、テーマとアプリが同じ Product を二重に出していないか、商品ページのソースで「application/ld+json」を探して確かめます。会社情報のページには、店名・住所（特定商取引法の表示と同じもの）・問い合わせ先を文字で書いておくと、AIが店そのものについて答えるときの材料になります。`,
          ],
        },
        {
          heading: "ナレッジベース：返品や配送の答えをAIに渡す",
          paragraphs: [
            `「販売チャネル > Agentic > ナレッジベース」では、ストアについての事実（店について、ポリシー、問い合わせ、支払い、返品と保証、配送など）を1,000件まで登録できます。公開されたストアから自動で下書きが作られ、承認したものだけが公開されます。公開した事実は Shop やほかのAIのチャネルが使えるよう公開されるので、社外に出せないことは書きません。これまでの Shopify Knowledge Base アプリは2027年1月15日に廃止され、この機能に置き換わります（[Shopify ヘルプ：ナレッジベース](${SRC.kb})）。`,
            "対応する言語はヘルプに書かれておらず、日本語の事実がどう使われるかは確かめられませんでした。いずれにしても、同じ答え（送料・返品の期限・発送までの日数）をストアのポリシーとよくある質問のページに文字で書いておけば、①の通り道でも読まれます。",
          ],
        },
        {
          heading: "測り方：3つの場所で見る",
          table: {
            head: ["どこで", "何が分かるか", "注意"],
            rows: [
              ["販売チャネル > Agentic の実績", "AIのチャネルごとの売上・注文数・ストアのセッション・コンバージョン", "売上は、紹介経由とエージェントによる決済の合計。ヘッドレスのストアと Agentic プランでは出ない"],
              ["Agentic の検索プレビュー", "Catalog での商品の見え方と、説明・画像・レビュー・価格・オプション名・ポリシーの充実度", "ヘルプ自身が「目安」としている。価格は同じ通貨の最安値から15%以内かを見る"],
              ["GA4 の参照元", "chatgpt.com・perplexity.ai などからストアに来た人数と購入", "①の通り道の結果。アプリ内ブラウザなどで参照元が消えることがある"],
            ],
            caption: `出典：Shopify ヘルプ（[管理](${SRC.home})）。AIでの登場率の測り方は「[AIでの登場率の測り方](/guide/measure-ai-visibility)」も参考にしてください。`,
          },
          after: [
            "これに加えて、月に1回、買い手が聞きそうな質問（「〇〇のおすすめの通販」「〇〇 送料無料 日本製」など）を10個ほど決めて、ChatGPT・Perplexity・Google で聞き、店や商品が出たか、内容が正しいかを表に残します。AIの回答は毎回変わるので、1回の結果ではなく数か月の傾向で見ます。",
          ],
        },
        {
          heading: "Nurevo でできること・できないこと",
          paragraphs: [
            `Nurevo のプラグイン（[WordPress.org で無料](${WP_ORG})）は WordPress 専用で、Shopify には入れられません。Shopify の店は、この記事の手順で Shopify の管理画面から作業します。`,
            "登録不要の[無料チェック](/check)は、Shopify のストアでも URL を入れれば使えます。①の通り道で大事な、構造化データ・/llms.txt・AIのクローラーの許可の状態をまとめて確かめられるので、テーマやアプリを変えた後の確認に使えます。Catalog やエージェンティックストアフロントの状態は Nurevo からは見えないので、管理画面で確かめてください。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "設定 > ポリシーで、利用規約・プライバシーポリシー・返品と返金のポリシーを書いた。",
            "設定 > マーケットで売り先の国を確かめ、対象になり得るチャネルを書き出した。",
            "販売チャネル > Agentic を開き、Manage for me か Manual かを確かめた。",
            "Shopify Catalog の欄で、対象外の商品と理由を確かめた。",
            "対象外の分野（酒・医薬品など）の商品は、①の通り道（ページの本文）で対策することにした。",
            "商品のタイトル・説明・オプション名・バーコードを整えた。",
            "送料を、共有される方式（定額・価格別・重量別）で設定しているか確かめた。",
            "/agents.md と /llms.txt を開き、中身が正しいことを確かめた。",
            "/robots.txt で、AI検索のクローラーを止めていないことを確かめた。",
            "月に1回、決めた質問でAIの回答を記録し、管理画面の実績と GA4 の参照元を見ている。",
          ],
        },
      ],
      faqs: [
        { q: "日本だけで売っている Shopify の店は、ChatGPT のショッピングに出ますか？", a: "Shopify の ChatGPT チャネルは、アメリカの客に売っていることが条件なので、日本だけで売る店は対象外です。ただ、ChatGPT の検索がストアのページを読んで答えに使うことはあり得るので、ページの本文と robots.txt を整えておく意味はあります。" },
        { q: "エージェンティックストアフロントは、自分でオンにする必要がありますか？", a: "要りません。Shopify のヘルプによると、要件を満たすストアでは最初から有効です。店がするのは、ポリシーと商品データを整え、販売チャネル > Agentic で状態を確かめることです。" },
        { q: "AIのチャネルで売ると手数料がかかりますか？", a: "Shopify のヘルプは、ChatGPT・Google・Meta・Copilot のどれについても、追加の手数料はなく通常の決済手数料だけと説明しています（2026年12月に確認）。" },
        { q: "llms.txt のアプリを入れたほうがいいですか？", a: "2026年5月ごろから、Shopify はすべてのストアで /agents.md と同じ中身を /llms.txt に出しています。まず自分のストアの /llms.txt を開いて中身を確かめ、足りないものがはっきりあるときだけテンプレートやアプリを検討します。llms.txt があればAIに出る、という公式の説明はありません。" },
        { q: "robots.txt で GPTBot を止めると、ChatGPT への掲載も止まりますか？", a: "Shopify Catalog 経由の掲載は止まりません。Catalog への共有を止めたいときは、販売チャネル > Agentic でチャネルごとに「Shopify Catalog へのアクセス」をオフにします。ChatGPT と Copilot は止まるまで最大7日かかるとされています。" },
        { q: "お酒を売っていますが、Catalog に載せるにはどうすればいいですか？", a: "酒類は Shopify Catalog の対象外の分野に入っているので、説明を直しても載りません。商品ページの本文と構造化データを整え、AIのクローラーに読まれる通り道で対策します。" },
        { q: "Meta のチャネルは日本の客にも使われますか？", a: "Shopify のヘルプでは、Meta のエージェントによる決済が表示される国に日本が入っています。どれだけ使われるかは分からないので、販売チャネル > Agentic の実績で「Meta AI and Muse」の注文が出ているかを見ます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "ストアのページが、AIにどう読まれているかを確かめる",
        body: "無料のAI読み取りチェックは登録不要です。Shopify のストアの URL を入れると、構造化データ・llms.txt・AIのクローラーの許可の状態が分かります。",
        label: "無料でAI読み取りチェック",
        href: "/check",
      },
      footnote: "Shopify、ChatGPT、OpenAI、Google、Gemini、Microsoft Copilot、Meta、Perplexity、WordPress は、それぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "AI Search for Shopify Stores: What to Check by Country | Nurevo",
      description: "The two paths from a Shopify store to AI answers (crawlers and Shopify Catalog), which AI channels a store selling outside the US can use, and the admin checks.",
      h1: "AI search for Shopify stores: the two paths to AI answers, channel eligibility by country, and what to check in your admin",
      lead: "A Shopify store reaches AI answers by two separate paths. One is the ordinary web: crawlers from ChatGPT search, Perplexity and others read your storefront pages. The other is agentic storefronts: Shopify Catalog sends your product data to ChatGPT, Google AI Mode and Gemini, Microsoft Copilot and Meta. The second path is on by default for eligible stores, but each channel has a country rule: ChatGPT and Copilot need you to sell to US customers, Google needs the US, Canada or Australia, and Meta covers seven countries including Japan. Fix the first path (page text, structured data, robots.txt) for every market, then check Sales channels > Agentic to see which channels your store actually qualifies for.",
      intro: [
        "Written 10 December 2026 (JST). This guide is for owners and staff of Shopify stores, especially stores that sell mainly outside the United States. Shopify's Help Center pages show no update date; everything here reflects the pages as read between 7 and 10 December 2026. Channel countries and screen names change, so confirm in your own admin and the help pages before you act.",
        "None of this guarantees that your store or products will appear in AI answers. Answers change with the wording and the day, and each AI company decides which products to show.",
      ],
      sections: [
        {
          heading: "What the popular articles leave out",
          paragraphs: [
            `On 10 December 2026 we read nine articles that rank for searches like "Shopify AI search optimization" and "Shopify LLMO", plus five Shopify Community and news pages. In English: [Shopify's blog (2 December)](${SRC.shopAeo}), [Fudge (updated 2 December)](${SRC.fudge}), [eCommerce Fastlane (updated 24 October)](${SRC.fastlane}), [AMP (February)](${SRC.useamp}), [Sufio (July 2025)](${SRC.sufio}) and [DigitalSuits (November 2025)](${SRC.digitalsuits}). In Japanese: [AI Revolution (updated 20 November)](${SRC.airev}), [Shopify Japan's blog (5 June)](${SRC.shopGeoJa}) and [Salesforce Japan (updated 17 November)](${SRC.salesforce}).`,
            "The newest English articles walk through admin screens, but assume a US store. The Japanese ones were either still on June information (agentic storefronts as US-only early access) or general advice not specific to Shopify.",
          ],
          table: {
            head: ["Missing piece", "Why it matters to a store"],
            rows: [
              ["Which channels a store selling outside the US qualifies for", "Each channel's help page has a country rule, but no article puts them side by side. Stores spend time on settings for channels they cannot use"],
              ["The difference between the two paths", "Blocking AI bots in robots.txt does not stop Catalog listings. And a tidy Catalog does not help ordinary AI search if the product pages are thin"],
              ["Products Shopify Catalog excludes", "No article listed the excluded categories (alcohol, medicines, fireworks, live animals and more). Rewriting the description of an excluded product will not get it listed"],
              ["Where /llms.txt stands now", "Older articles recommend an app to add llms.txt, but since around May 2026 Shopify serves the same content as /agents.md there. You need to look at what is served before installing anything"],
              ["Measurement", "Most stop at \"ask the AI\". Few separate the per-channel numbers in the admin, the search preview, and GA4 referrers"],
            ],
            caption: "This is not a rating of any single article; it lists what a store tends to miss when doing this work.",
          },
        },
        {
          heading: "The short answer: two paths to AI",
          paragraphs: [
            "Your store's information reaches AI in two ways. They work differently, are set in different places, and mean different things depending on where you sell.",
          ],
          table: {
            head: ["", "① AI crawlers read your storefront", "② Shopify Catalog → agentic storefronts"],
            rows: [
              ["Which AI", "Any AI that reads the web: ChatGPT search, Perplexity, Google's AI Overviews and others", "ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, Meta (Meta AI and Muse)"],
              ["What is read", "Text of product, collection, blog and about pages; structured data; robots.txt; /llms.txt", "Product data in Catalog (title, description, options, images, price, shipping, availability) and your store policies"],
              ["Where you set it", "Product and page editors, theme, Online Store settings", "Sales channels > Agentic in the admin, and Settings > Policies"],
              ["Store selling only outside the US, Canada and Australia", "Eligible (no country rule)", "Only Meta, and only if you sell to one of its seven countries"],
              ["How to opt out", "robots.txt (this does not stop ②)", "Turn off \"Shopify Catalog access\" per channel, or set products to Unlisted"],
            ],
            caption: `Sources: Shopify Help Center ([agentic storefronts](${SRC.agentic}), [products](${SRC.products}), and each channel page), checked December 2026.`,
          },
          after: [
            "For a store that does not sell to the US, path ① has the bigger effect today. Path ② pays off when channels open to your buyers, so the practical order is to meet its requirements (policies and product data) now and fix the pages first.",
          ],
        },
        {
          heading: "Channel rules: which channels your store qualifies for",
          paragraphs: [
            "Shopify's help lists two requirements shared by every channel: products must meet the Shopify Catalog requirements, and your Terms of service, Privacy policy and Return and refund policy must be completed in Settings > Policies. On top of that, each channel has its own rule about which countries you sell to.",
          ],
          table: {
            head: ["Channel", "Country rule", "Store selling only in Japan (example)", "Main notes"],
            rows: [
              [`[ChatGPT](${SRC.chatgpt})`, "You must sell to customers in the US; the store can be based outside the US", "Not eligible", "No fees beyond standard payment processing. Put any legal disclosures in the first 6,000 characters of the description"],
              [`[Google AI Mode and Gemini](${SRC.google})`, "You must sell to customers in the US, Canada or Australia; the store can be based anywhere", "Not eligible (status shows as referring customers to your store)", "Needs a linked Google Merchant Center account. Still rolling out"],
              [`[Microsoft Copilot](${SRC.microsoft})`, "You must sell to customers in the US", "Not eligible", "Turning off Catalog access also turns off agentic checkout"],
              [`[Meta (Meta AI and Muse)](${SRC.meta})`, "You must sell to at least one of Australia, Canada, Japan, Mexico, Singapore, the UK or the US", "Eligible", "Meta's checkout is shown only to customers in those countries. Muse orders appear under the sales channel \"Meta AI and Muse\""],
            ],
            caption: "Shopify Help Center channel pages (English), read as copies from 7 to 10 December 2026. The pages show no update date.",
          },
          after: [
            `For ChatGPT shopping, OpenAI's help also says checkout happens on the merchant's online store and that OpenAI cannot manage a merchant's products or order reporting ([OpenAI help](${SRC.openaiJa})). When Shopify announced on 24 March 2026 that millions of merchants could sell in ChatGPT, Japanese trade press reported it as aimed at US buyers ([Shopify news](${SRC.momentum}), [Netshop Impress, 30 March](${SRC.netshop})). We found no announced date for other buyer countries.`,
            "If you already sell to the US through Markets, ChatGPT and Copilot may apply to you, and English product information and correct shipping rates for the US become important.",
          ],
        },
        {
          heading: "Checking your admin (about 15 minutes)",
          paragraphs: [
            `These steps follow Shopify's help on [managing agentic storefronts](${SRC.home}) and each channel page. Changing settings needs the "Manage and install apps and channels" permission, which store owners have by default.`,
          ],
          list: [
            "Open Settings > Policies and confirm the Terms of service, Privacy policy and Return and refund policy are filled in. Every channel requires them.",
            "Open Settings > Markets and note which countries you sell to. Compare with the table above to see which channels could apply.",
            "Open Sales channels > Agentic. Shopify notes that Agentic not appearing in Settings > Sales channels does not mean you have opted out.",
            "In the Channels section, check each channel's status. Channels whose country rule you do not meet show a referral status rather than selling.",
            "Open the channel settings icon and see whether it says \"Manage for me\" (the default) or \"Manual\". Manage for me also enrolls you in new channels and features automatically.",
            "If you switch to Manual, choose \"Shopify Catalog access\" and \"Agentic checkout\" per channel, and decide on \"Automatically enable new channels\".",
            "Under Sources > Shopify Catalog, look for products that are excluded and the reasons given.",
          ],
          after: [
            "For ChatGPT and Copilot, Shopify says it can take up to 7 days for sharing to stop after you turn off Catalog access. To keep a single product off every channel, you can set it to Unlisted, but that also removes it from search engines and your store search.",
          ],
        },
        {
          heading: "Shopify Catalog requirements and excluded products",
          paragraphs: [
            `The [Catalog requirements](${SRC.catalogReq}) cover the store, the products and the account. The store must be on the Starter plan or higher and not password protected. Each product needs a title and at least one image, a price above zero (free products are not included), publication to the Online Store or another storefront channel, and must not be Unlisted. The account needs verified email, two-step authentication, identity and business verification, and a record of genuine sales, prompt fulfillment and low chargebacks; Shopify says eligibility is reviewed over time.`,
            "Some categories are excluded. The ones most likely to matter to a small online store are below (not the full list). Shopify classifies products from their information, not only the category you picked.",
          ],
          list: [
            "Alcohol, tobacco and vaping, and smoking accessories including CBD supplements",
            "Prescription and medical products",
            "Weapons and accessories, recreational weapons such as airsoft and archery, and fireworks",
            "Hazardous materials such as fuels, pesticides, fire extinguishers and firewood",
            "Adult content and sexual health products",
            "Money-related products such as bullion, collectible coins and virtual currency; add-ons such as extended warranties and installation; event tickets; live animals",
          ],
          after: [
            "If you sell these, path ② is closed to those products, so put your effort into path ① (page text and structured data). B2B-only products are excluded too; products sold to both B2B and consumers show consumer pricing.",
          ],
        },
        {
          heading: "Product data: the fields the AI channels use",
          paragraphs: [
            `Shopify's help lists the fields AI platforms consider: title, description, images, type, vendor, collections and tags, barcode (GTIN, UPC, ISBN and similar), and variants including option names. It recommends clear, accurate and detailed descriptions, while saying optimization may improve placement and other factors also matter ([optimizing products for AI platforms](${SRC.optimizeJa})).`,
          ],
          table: {
            head: ["Field", "What to do", "Notes from Shopify's help"],
            rows: [
              ["Title", "Product name, brand and key specs (size, volume, colour) as text", "Separators and tag prefixes can be handled on the Channel mapping page"],
              ["Description", "Materials, size, how to use, who it is for, cautions, in text rather than inside images", "For ChatGPT, legal disclosures within the first 6,000 characters"],
              ["Option names", "\"Size\" rather than \"S/M/L\" alone; colour names rather than codes", "The search preview flags codes of up to three capital letters"],
              ["Barcode", "Add GTIN/UPC/JAN where the product has one", "—"],
              ["Price", "Decide whether to show the price or the compare-at price", "Selectable on the Channel mapping page"],
              ["Shipping", "Use flat, price-based or weight-based rates", "Carrier-calculated and app rates, and local pickup, are not shared. At most two options per variant (cheapest and fastest)"],
              ["Metafields", "If you keep material or origin in metafields, map them to Catalog", "—"],
            ],
            caption: `Sources: Shopify Help Center ([products](${SRC.products}), [ChatGPT](${SRC.chatgpt}), [managing agentic storefronts](${SRC.home})).`,
          },
          after: [
            "This work helps path ① as well: a detailed, accurate product page improves both what crawlers read and what Catalog sends. For writing product pages in general, see [AI search for online shops](/guide/online-shop-ai-search).",
          ],
        },
        {
          heading: "/agents.md and /llms.txt: look before you install an app",
          paragraphs: [
            `Per Shopify's help, every store automatically serves /agents.md, and /llms.txt and /llms-full.txt can serve the same content. By default it contains the store name and URL, a sitemap link, store policies and discovery endpoints for other store information, with no third-party app needed. To change it, add agents.md.liquid (affects all three) or llms.txt.liquid (only /llms.txt) to your theme ([products page](${SRC.products})). The developer docs say most stores do not need llms.txt.liquid ([shopify.dev](${SRC.shopLlms}), checked 8 December 2026).`,
            `The change arrived around May 2026, and merchants who had placed their own /llms.txt reported it being replaced ([Shopify Community](${SRC.community}), [Consentmo, 29 May](${SRC.consentmo})). A community measurement in September reported that /llms.txt returns the /agents.md content directly rather than redirecting.`,
            "The check is simple: open /agents.md and /llms.txt on your store and see that the name and policies are right. No AI company has said that having an llms.txt is a condition for appearing in answers, so an app just for llms.txt is rarely worth it. If you add a template, save the current output first.",
          ],
        },
        {
          heading: "robots.txt and structured data: tidying path ①",
          paragraphs: [
            `Shopify's help says blocking AI crawlers in robots.txt affects only discovery on the open web and does not stop Shopify Catalog listings ([products page](${SRC.products})). Put the other way round: if you want AI search to read your store through path ①, make sure robots.txt does not block ChatGPT's search crawler (OAI-SearchBot) or PerplexityBot. Shopify's default robots.txt is fine for most stores. Bot-by-bot differences are covered in [allowing AI crawlers in robots.txt](/guide/robots-txt-ai-crawlers).`,
            `Many themes output basic structured data on product and article pages automatically ([Shopify Japan blog](${SRC.shopSchema})). If you also run an SEO app, search a product page's source for "application/ld+json" and check that the theme and app are not both outputting Product. On your about or contact page, write the business name, address and contact details as text; that is what AI uses when it answers questions about the store itself.`,
          ],
        },
        {
          heading: "Knowledge base: answers about returns and shipping",
          paragraphs: [
            `Under Sales channels > Agentic > Knowledge base you can keep up to 1,000 facts about your store (about the store, policies, contact, payment, returns and warranty, fulfillment and more). Drafts are generated from your public storefront and only approved facts are published. Published facts are made available to Shop and other AI channels, so do not include anything you would not publish. The older Shopify Knowledge Base app is being replaced and is deprecated on 15 January 2027 ([Shopify help: knowledge base](${SRC.kb})).`,
            "The help page does not list supported languages, so we could not confirm how facts in languages other than English are used. Either way, writing the same answers (shipping costs, return windows, dispatch times) as text on your policy and FAQ pages means path ① can read them too.",
          ],
        },
        {
          heading: "Measurement: three places to look",
          table: {
            head: ["Where", "What it shows", "Caveats"],
            rows: [
              ["Sales channels > Agentic performance", "Sales, orders, online store sessions and conversion per AI channel", "Sales combine referral-based sales and agentic checkout. Not available for headless stores or the Agentic plan"],
              ["Agentic search preview", "How products appear in Catalog, and completeness of description, images, reviews, price, option names and policies", "Shopify calls it directional. Price is compared with the lowest same-currency price within 15%"],
              ["GA4 referrers", "Visits and purchases from chatgpt.com, perplexity.ai and others", "This is path ①. In-app browsers can drop the referrer"],
            ],
            caption: `Source: Shopify Help Center ([managing agentic storefronts](${SRC.home})). For measuring AI visibility more broadly, see [how to measure AI visibility](/guide/measure-ai-visibility).`,
          },
          after: [
            "Once a month, also pick about ten questions a buyer would ask (\"best online shop for …\", \"… with free shipping\"), ask them in ChatGPT, Perplexity and Google, and record whether your store or products appear and whether the details are right. Answers change every time, so read the trend over several months rather than one result.",
          ],
        },
        {
          heading: "What Nurevo can and cannot do here",
          paragraphs: [
            `Nurevo's plugin ([free on WordPress.org](${WP_ORG})) is for WordPress only and cannot be installed on Shopify. On Shopify, follow the steps in this guide in your Shopify admin.`,
            "The free [check](/check) needs no sign-up and works on a Shopify store URL. It shows the state of structured data, /llms.txt and AI crawler access, the things that matter for path ①, so it is useful after changing a theme or app. Nurevo cannot see your Catalog or agentic storefront status; check those in your admin.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Terms of service, Privacy policy and Return and refund policy are filled in under Settings > Policies.",
            "Countries you sell to are confirmed in Settings > Markets, and the channels that could apply are noted.",
            "Sales channels > Agentic opened, and Manage for me or Manual confirmed.",
            "Excluded products and their reasons checked in the Shopify Catalog section.",
            "Products in excluded categories (alcohol, medicines and so on) are handled through path ① instead.",
            "Product titles, descriptions, option names and barcodes tidied.",
            "Shipping set with a method that is shared (flat, price-based or weight-based).",
            "/agents.md and /llms.txt opened and their content confirmed.",
            "/robots.txt confirmed not to block AI search crawlers.",
            "AI answers to a fixed set of questions recorded monthly, alongside the Agentic performance numbers and GA4 referrers.",
          ],
        },
      ],
      faqs: [
        { q: "My Shopify store sells only in Japan. Will it appear in ChatGPT shopping?", a: "Shopify's ChatGPT channel requires that you sell to US customers, so a store selling only in Japan is not eligible. ChatGPT search can still read your store pages and use them in answers, so tidying page text and robots.txt is still worthwhile." },
        { q: "Do I need to turn on agentic storefronts?", a: "No. Shopify's help says it is active by default for eligible stores. Your job is to complete policies and product data and check the status in Sales channels > Agentic." },
        { q: "Are there fees for selling through AI channels?", a: "Shopify's help says there are no additional fees for ChatGPT, Google, Meta or Copilot beyond standard payment processing (checked December 2026)." },
        { q: "Should I install an llms.txt app?", a: "Since around May 2026 Shopify serves the same content as /agents.md at /llms.txt for every store. Open your /llms.txt first and only consider a template or app if something specific is missing. No AI company has said llms.txt is required to appear in answers." },
        { q: "If I block GPTBot in robots.txt, are my products removed from ChatGPT?", a: "Not from Shopify Catalog listings. To stop Catalog sharing, turn off \"Shopify Catalog access\" for that channel in Sales channels > Agentic. For ChatGPT and Copilot it can take up to 7 days to take effect." },
        { q: "I sell alcohol. How do I get it into Catalog?", a: "Alcohol is an excluded category in Shopify Catalog, so rewriting the description will not list it. Work on the product page text and structured data so AI crawlers can read it through the ordinary web." },
        { q: "Is the Meta channel used by customers outside the US?", a: "Shopify's help lists seven countries where Meta's agentic checkout is shown, including Japan, the UK and Singapore. How much it is used is not known, so check whether \"Meta AI and Muse\" orders appear in your Agentic performance numbers." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your store pages",
        body: "The free AI readability check needs no sign-up. Enter your Shopify store URL to see the state of structured data, llms.txt and AI crawler access.",
        label: "Run the free AI check",
        href: "/check",
      },
      footnote: "Shopify, ChatGPT, OpenAI, Google, Gemini, Microsoft Copilot, Meta, Perplexity and WordPress are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
