// Content page: for web agencies / WordPress care companies - how to propose
// web accessibility work and AI search work (AEO/GEO/LLMO) together: which
// tasks overlap (semantic HTML, headings, alt text, labels, text not locked in
// images/PDF/JS), which do not (contrast, focus, structured data, llms.txt),
// the legal background in Japan / US / EU, what not to promise, how to check,
// and WordPress steps with Nurevo.
//
// Written 2026-12-04 (JST). Product facts come from the plugin readme
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt, 0.9.2)
// and the plugin source:
// - The Nurevo FAQ block / [nurevo_faq] renders one <details><summary> per
//   question ("so it works without script", nurevo-webmcp.php), and FAQPage
//   is published only on the page that shows the questions.
// - Nurevo publishes structured data, /llms.txt and AI crawler rules; it does
//   NOT change alt text, headings, contrast or keyboard behaviour. Said openly.
// - Works with Yoast SEO, Rank Math, AIOSEO, Slim SEO, and from 0.9.1 with
//   SEO SIMPLE PACK and VK All in One Expansion Unit without duplicate data.
// - The diagnosis fetches the public front page, /robots.txt and /llms.txt
//   after consent. AI visibility measurement (Pro) is a beta, Perplexity.
// Outside facts (read 2026-12-04):
// - Cabinet Office white paper R6 ch.1: from 2024-04-01, reasonable
//   accommodation by businesses changed from effort duty to duty; prior
//   environment improvements (barrier-free, human support, improving
//   information accessibility etc.) are an effort duty. The page does not
//   use the word "web". Cabinet Office press release 2024-05-20.
// - ada.gov Title II web rule + Federal Register 2026-07663 (2026-04-20):
//   compliance dates moved to 2027-04-26 (50,000+) and 2028-04-26 (smaller
//   entities, special districts); standard WCAG 2.1 AA. State and local
//   governments only.
// - Travers Smith (2025-06-27): EAA enforceable from 2025-06-28; e-commerce
//   services in scope; microenterprises (<10 staff, <EUR 2m turnover) exempt
//   from some requirements.
// - OpenAI publishers FAQ on Atlas and ARIA: NOT read directly (fetch not
//   permitted); stated only as quoted in Adrian Roselli's post (2025-10-22,
//   updated 2026-06-03), with both links.
// - AudioEye agent study (via Stacker, 2026-11-12/24): vendor research,
//   1,560 agents, completion fell by up to 68% before fixes. Labelled as a
//   vendor study. No other statistics are used.
// Not stated on purpose: WCAG 2.2 details, JIS X 8341-3 details, Digital
// Agency guidebook contents, WebAIM figures, Google image guidance wording
// (pages could not be fetched); prices for accessibility work; any claim that
// accessibility work raises AI citations (no independent evidence found).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  caoWhite: "https://www8.cao.go.jp/shougai/whitepaper/r06hakusho/gaiyou/h01.html",
  caoPress: "https://www.cao.go.jp/press/new_wave/20240520.html",
  adaGov: "https://www.ada.gov/title-ii-web-rule/",
  fedReg: "https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web",
  eaa: "https://www.traverssmith.com/knowledge/knowledge-container/a-new-milestone-for-accessibility-the-european-accessibility-act-now-applies/",
  openaiFaq: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  roselli: "https://adrianroselli.com/2025/10/openai-aria-and-seo-making-the-web-worse.html",
  audioeye: "https://stacker.com/stories/business-economy/accessibility-and-ai-readiness-what-answer-engines-and-ai-agents-need-your",
};

const HTML_JA = `<!-- 料金を画像にせず、表として書く -->
<h2 id="price">料金</h2>
<table>
  <caption>カット料金（税込、2026年12月時点）</caption>
  <thead><tr><th scope="col">メニュー</th><th scope="col">料金</th></tr></thead>
  <tbody>
    <tr><th scope="row">カット</th><td>4,400円</td></tr>
    <tr><th scope="row">カット＋カラー</th><td>9,900円〜（長さで変わります）</td></tr>
  </tbody>
</table>

<!-- 写真の代替テキストは「何が写っていて、なぜ載せたか」 -->
<img src="/img/shop-front.jpg"
     alt="店の入口。1階が花屋で、右の階段から2階へ上がります">

<!-- ボタンには見える文字。アイコンだけなら名前を付ける -->
<button type="submit">予約の空きを見る</button>
<a href="tel:+81-3-0000-0000" aria-label="電話で予約する">📞</a>`;

const HTML_EN = `<!-- Prices as a table, not an image -->
<h2 id="price">Prices</h2>
<table>
  <caption>Haircut prices (tax included, as of December 2026)</caption>
  <thead><tr><th scope="col">Service</th><th scope="col">Price</th></tr></thead>
  <tbody>
    <tr><th scope="row">Cut</th><td>USD 30</td></tr>
    <tr><th scope="row">Cut and colour</th><td>From USD 70 (depends on length)</td></tr>
  </tbody>
</table>

<!-- Alt text says what is shown and why it is there -->
<img src="/img/shop-front.jpg"
     alt="Shop entrance: a florist on the ground floor; take the stairs on the right to the first floor">

<!-- Buttons carry visible text; an icon-only link gets a name -->
<button type="submit">See open appointments</button>
<a href="tel:+1-555-0100" aria-label="Call to book">📞</a>`;

const CURL = `# 1. HTML as fetched, without running JavaScript
curl -sL https://example.com/price/ -o price.html

# 2. Are the price and the hours in the HTML text?
grep -c "4,400" price.html

# 3. Images without alt, and the heading outline
grep -o '<img[^>]*>' price.html | grep -vc 'alt='
grep -o '<h[1-6][^>]*>' price.html`;

export default {
  slug: "agency-web-accessibility-ai-search",
  targetQueries: [
    "アクセシビリティ AI検索対策",
    "ウェブアクセシビリティ LLMO",
    "アクセシビリティ AIO 制作会社 提案",
    "web accessibility AI search optimization",
    "accessibility GEO AEO agency",
    "does accessibility help AI citations",
  ],
  related: ["agency-new-site-build-ai-search", "ai-crawlers-javascript-rendering", "images-video-ai-search", "agency-aeo-estimate-work-hours", "agency-aeo-monthly-service"],
  locales: {
    ja: {
      title: "アクセシビリティ対応とAI検索対策を一緒に提案する方法（制作会社向け） | Nurevo",
      description: "Webアクセシビリティ対応とAI検索対策（AEO・GEO）で重なる作業・重ならない作業の表、日本・米国・EUの法令の現状、約束してはいけないこと、確かめ方、WordPressでの手順。",
      h1: "アクセシビリティ対応とAI検索対策を一緒に提案する方法：重なる作業、重ならない作業、約束しないこと（制作会社向け）",
      lead: "Webアクセシビリティ対応とAI検索対策は、作業の半分ほどが重なります。意味の通るHTML、順番どおりの見出し、画像の代替テキスト、ボタンやフォームの名前、画像やPDFやJavaScriptに閉じ込めない本文は、画面を読み上げる人にも、ページを取りに来るAIにも同じように効きます。一方で、色のコントラストやキーボード操作はAIの読み取りにはほぼ関係がなく、構造化データやllms.txtは障害のある利用者の助けにはなりません。制作会社は、重なる作業を1回の改修で済ませる形で提案し、「アクセシビリティ対応をすればAIに引用される」とは約束しないのが安全です。",
      intro: [
        "作成日：2026年12月4日（JST）。対象は、アクセシビリティ対応の相談を受けている、またはAI検索対策をメニューにしている制作会社・WordPress保守会社・フリーランスです。新しくサイトを作るときの全体の流れは[新規制作でのAI検索対策](/guide/agency-new-site-build-ai-search)、値付けは[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)で扱っています。この記事は、2つの作業をどう束ね、何を分けて説明するかに絞ります。",
        "AIの回答は日や聞き方によって変わります。どんな改修でも、ChatGPTやPerplexityに必ず表示される、順位が上がる、といった約束はできません。この記事は法律の助言でもありません。",
      ],
      sections: [
        {
          heading: "上位の記事に書かれていないこと",
          paragraphs: [
            `「アクセシビリティ AI検索」「accessibility GEO」などで上位に出る英語7本・日本語6本を読みました（2026年12月4日）。英語の記事の多くはアクセシビリティの診断ツールや改修を売る会社のブログで（[accessiBe](https://accessibe.com/blog/aeo-and-web-accessibility)、[Level Access](https://www.levelaccess.com/blog/future-proof-your-brand-with-geo-accessibility/)、[Accessibility.Works](https://www.accessibility.works/blog/value-of-accessibility-compliance-for-aeo-in-agentic-web-era/)、[AudioEye](${SRC.audioeye})、[AltText.ai](https://alttext.ai/blog/ai-search-visibility-guide)など）、日本語の記事は法律の解説（[Zenn ymrl](https://zenn.dev/ymrl/articles/62f90ebcce7637)、[Web担当者Forum](https://webtan.impress.co.jp/e/2024/04/25/46799)）と、AI検索の点検の記事（[jangwook.net](https://jangwook.net/ja/blog/ja/ai-search-seo-accessibility-checklist/)、[Forbes JAPAN](https://forbesjapan.com/articles/detail/86311)）に分かれていました。`,
          ],
          table: {
            head: ["抜けていた点", "なぜ困るか"],
            rows: [
              ["「アクセシブルなサイトはAIに引用されやすい」の根拠", "主張の多くは根拠が示されていないか、売り手自身の調査。引用との関係を第三者が測った資料は見当たらなかった"],
              ["重ならない作業の区別", "全部が両方に効くように書かれ、コントラストや構造化データの位置づけが混ざっている"],
              ["法令の現状", "英語の記事はADAやEAAに一言触れる程度。日本の記事は法律だけで、AIの話につながっていない"],
              ["WordPressでの手順", "どの記事にも、管理画面のどこで何を直すかがない"],
              ["確かめ方", "AI側の変化の測り方がない。あっても売り手のツール"],
              ["制作会社としての売り方", "見積もりの分け方、約束してよいこと・いけないことがない"],
            ],
            caption: "読んだ記事の個別の評価ではなく、2つの作業を一緒に提案するときに抜けやすい点を挙げています。",
          },
        },
        {
          heading: "重なる作業、重ならない作業",
          paragraphs: [
            "AIの検索や回答の仕組みは、多くの場合ページのHTMLを取得し、その文字を読みます。画面を読み上げるソフトも、HTMLの構造と文字から内容を組み立てます。両者が同じものを頼りにしている部分が「重なる作業」です。",
          ],
          table: {
            head: ["作業", "アクセシビリティ", "AI検索", "重なり"],
            rows: [
              ["見出しを h1→h2→h3 の順で使う", "読み上げで見出しから移動できる", "どこに何の答えがあるかが分かる", "重なる"],
              ["料金・営業時間・地図の説明を文字で書く（画像にしない）", "画像の文字は読み上げられない", "画像の中の文字は答えに使われにくい", "重なる"],
              ["画像の代替テキスト（alt）", "見えない人に内容を伝える", "画像の意味を文字で渡せる", "重なる"],
              ["ボタン・リンク・フォームの名前", "何をする部品かが分かる", "予約や問い合わせの手順をAIのエージェントが追える", "重なる"],
              ["表を本物の表（table）で書く", "行と列の関係が読み上げられる", "料金表などの対応関係が崩れない", "重なる"],
              ["ページの言語（html の lang）", "読み上げの発音が正しくなる", "どの言語のページかがはっきりする", "重なる"],
              ["PDFだけの資料をHTMLにもする", "PDFは作り方しだいで読めない", "HTMLの方が取得・引用しやすい", "重なる"],
              ["動画の字幕・書き起こし", "聞こえない人に必要", "話した内容が文字になる", "重なる"],
              ["本文をJavaScriptなしでも出す", "支援技術との相性が良くなることが多い", "JavaScriptを実行しない取得でも読める", "ほぼ重なる"],
              ["色のコントラスト・文字の拡大", "必要", "ほぼ関係しない", "重ならない"],
              ["キーボードだけで操作できる・フォーカスの表示", "必要", "読み取りには関係しない（操作するエージェントには関係することがある）", "一部だけ"],
              ["構造化データ（JSON-LD）・llms.txt・robots.txt", "利用者には見えない", "事実を機械に渡す", "重ならない"],
            ],
            caption: "一般的な整理です。AIの種類や取得の仕方によって、どれがどこまで効くかは変わります。",
          },
          after: [
            "JavaScriptで本文を後から出すサイトの扱いは[AIのクローラーとJavaScript](/guide/ai-crawlers-javascript-rendering)、画像と動画の書き方は[画像・動画のAI検索対策](/guide/images-video-ai-search)にまとめています。",
          ],
        },
        {
          heading: "AIのエージェントとARIA：足しすぎない",
          paragraphs: [
            `AIがページを読むだけでなく、ボタンを押して予約や購入まで進める「エージェント」の使い方が増えています。Adrian Roselli氏の記事（2025年10月22日、2026年6月3日更新）によると、[OpenAIの発行者向けFAQ](${SRC.openaiFaq})は、サイトをアクセシブルにするとChatGPTのAtlasのエージェントがサイトを理解しやすくなり、エージェントはARIAを使ってページの構造と操作できる部品を読み取る、と説明しています（[Roselli氏の記事](${SRC.roselli})。この記事ではOpenAIのページそのものは読めておらず、同氏の引用に基づきます）。`,
            "同じ記事でRoselli氏は、これをきっかけに「AIのためにARIAを足す」使い方が広がり、かえって使いにくいサイトが増えることを心配しています。ARIAは、ネイティブのHTML（button、a、label、table、details など）で表せないときの補いです。AIのために role や aria-label を大量に足すのではなく、まず正しいHTMLの部品を使うのが、利用者にもエージェントにも安全です。",
            `支援会社のAudioEyeは、自社の調査（エージェント1,560回、6つのモデル、13の作業）で、改修前のサイトでは作業の完了率が最大68%下がったと書いています（[Stacker 掲載の記事](${SRC.audioeye})）。対象のサイトやモデルの名前は示されておらず、売り手自身の調査である点に注意して読みます。`,
          ],
        },
        {
          heading: "法令の現状（2026年12月時点）",
          table: {
            head: ["地域", "決まり", "ウェブサイトとの関係"],
            rows: [
              ["日本", "改正障害者差別解消法（2024年4月1日施行）。事業者の合理的配慮の提供が努力義務から義務になった", "バリアフリー化や情報アクセシビリティの向上などの「環境の整備」は、事業者の努力義務のまま。ウェブサイトを名指しした義務ではない"],
              ["米国", "ADA第II編のウェブの規則（州・地方政府が対象）。基準は WCAG 2.1 AA", "2026年4月20日の暫定最終規則で、期限が人口5万人以上の団体は2027年4月26日、それ未満と特別区は2028年4月26日に延びた。民間企業向けの規則ではない"],
              ["EU", "欧州アクセシビリティ法（EAA）。2025年6月28日から各国が執行できる", "ネットでの商品・サービスの販売（eコマース）が対象。従業員10人未満かつ売上200万ユーロ未満の小規模事業者は一部の要件が免除される"],
            ],
            caption: "出典は下の段落のリンク。国ごとの細かな義務や例外は、その国の法令と専門家で確かめてください。",
          },
          after: [
            `日本の内容は[令和6年版 障害者白書（概要）第1章](${SRC.caoWhite})と[内閣府の発表（2024年5月20日）](${SRC.caoPress})、米国は[ADA.gov](${SRC.adaGov})と[連邦官報 2026-07663](${SRC.fedReg})、EUは[Travers Smith の解説（2025年6月27日）](${SRC.eaa})によります。`,
            "日本の制作会社がお客様に説明するときは、「法律でウェブの対応が義務になった」とは言わず、「合理的配慮の求めに応じやすくする準備（環境の整備）で、努力義務」と正確に伝えます。EUに向けて販売しているネットショップのお客様は、EAAの対象かどうかを先に確かめてもらいます。",
          ],
        },
        {
          heading: "提案の組み立て方：1回の改修で両方を済ませる",
          paragraphs: [
            "お客様にとって分かりやすいのは、「同じ箇所を2回直さない」ことです。代表的なページを選び、重なる作業を1回でまとめて直し、重ならない作業はそれぞれ別の行で見積もります。",
          ],
          table: {
            head: ["段階", "作業", "成果物"],
            rows: [
              ["1. 点検", "トップ・料金・アクセス・予約・よくある質問など代表5ページを、取得したHTML・キーボード操作・読み上げの3つで確認", "問題の一覧（ページ・箇所・重なる/重ならない）"],
              ["2. 重なる改修", "見出しの順、画像の文字を本文へ、代替テキスト、ボタンとフォームの名前、表、lang、PDFのHTML化", "改修前後のHTMLの差分"],
              ["3. アクセシビリティだけの改修", "コントラスト、フォーカスの表示、動きを止める操作など", "確認の記録"],
              ["4. AI検索だけの作業", "構造化データ、llms.txt、AIクローラーの許可、事実の書き直し", "公開されるファイルの一覧"],
              ["5. 毎月の確認", "新しい記事・画像の代替テキストと見出し、同じ質問でのAIの答え", "月次の報告"],
            ],
          },
          after: [
            "見積もりは段階ごとに分けます。2はどちらの目的にも効くので、お客様が片方しか頼まない場合でも説明しやすい部分です。金額は自社の作業時間から組み立てます（[見積もりの出し方](/guide/agency-aeo-estimate-work-hours)）。毎月の作業にする場合は[月額サービスにする方法](/guide/agency-aeo-monthly-service)を参考にしてください。",
          ],
        },
        {
          heading: "約束してよいこと、いけないこと",
          table: {
            head: ["言ってよいこと", "言ってはいけないこと"],
            rows: [
              ["代表ページの〇〇の問題を直す", "サイト全体が法令に適合する（適合の確認は基準と範囲を決めた試験が要る）"],
              ["画像の中にあった料金を本文の文字にした", "これでAIに引用される・表示される"],
              ["改修前後で、同じ質問へのAIの答えを記録する", "AIでの登場率が〇%上がる"],
              ["自動の点検ツールで見つかる問題と、人が確かめた問題を分けて報告する", "ツールの点数が満点なのでアクセシブル"],
            ],
          },
          after: [
            "JavaScriptで画面に後から読み上げ用の機能を足す「オーバーレイ」型の製品は、HTMLそのものを直すわけではありません。JavaScriptを実行しないAIの取得では、足された部分が見えない可能性があります。お客様が導入を検討しているときは、元のHTMLの改修とは別物として説明します。",
          ],
        },
        {
          heading: "例：料金とアクセスのHTML",
          paragraphs: [
            "架空の美容室の例です。料金を画像にせず表で書き、写真の代替テキストに道順の手がかりを入れ、アイコンだけのリンクに名前を付けています。",
          ],
          code: HTML_JA,
          after: [
            "代替テキストに検索語を並べるのは逆効果です。読み上げで聞く人に意味が伝わる文にすると、AIにも同じ意味が伝わります。飾りの画像は alt=\"\"（空）にして読み上げさせません。",
          ],
        },
        {
          heading: "WordPressでの手順（Nurevoを使う場合）",
          list: [
            "画像：メディアライブラリと画像ブロックの「代替テキスト」を埋める。料金表・メニュー・地図の画像は、同じ内容を本文の文字や表ブロックでも書く。",
            "見出し：見出しブロックのレベルを h2→h3 の順にする。テーマが記事のタイトルを h1 で出すので、本文では h1 を使わない。デザインのために見出しのレベルを飛ばさない。",
            "言語：［設定］→［一般］→［サイトの言語］を正しく選ぶ。多くのテーマは html の lang にこの値を出す。",
            "PDF：料金表や案内をPDFだけで置かず、同じ内容のページを作ってPDFはその補足にする。",
            "よくある質問：Nurevoの設定で質問と答えを入れ、「Nurevo FAQ」ブロック（または [nurevo_faq] ショートコード）をページに置く。質問は details と summary の要素で出るので、JavaScriptなしで開閉でき、FAQPage の構造化データはそのページにだけ出る。",
            `構造化データとllms.txt：無料のプラグインを入れて事業者の情報を入れる（[WordPress.org](${WP_ORG})）。Yoast SEO・Rank Math・All in One SEO・Slim SEO、0.9.1 からは SEO SIMPLE PACK・VK All in One Expansion Unit と併用しても構造化データは重複しない。`,
            "注意：Nurevoは代替テキスト、見出し、コントラスト、キーボード操作を直しません。これらはテーマとページの作り方で直す作業として、別に見積もります。",
          ],
        },
        {
          heading: "確かめ方",
          paragraphs: [
            "アクセシビリティとAI検索は確かめ方も分けます。HTMLの確認は両方に共通です。",
          ],
          code: CURL,
          list: [
            "取得したHTML：上のように、JavaScriptを実行しない状態で料金・営業時間・住所の文字があるか、alt のない画像がないか、見出しの順を見る。",
            "キーボード：Tabキーだけで予約や問い合わせの最後まで進めるか、今どこにいるかが見えるか。",
            "読み上げ：VoiceOver（Mac・iPhone）やNVDA（Windows）で、見出しの一覧と、ボタンの名前を聞く。",
            "自動の点検：ブラウザの開発者ツールなどの点検は一部の問題しか見つけない前提で、人の確認と分けて記録する。",
            "AIの答え：改修の前と後で、同じAIに同じ質問を同じ回数聞き、答えと出典を記録する。Nurevoの無料AIチェック（月3問、Perplexity）やProの計測（ベータ、Perplexity）も使える。AIの答えは日によって変わるので、1回の結果で判断しない。",
          ],
        },
        {
          heading: "始める前のチェックリスト",
          list: [
            "代表5ページを選び、取得したHTML・キーボード・読み上げの3つで点検した。",
            "問題を「重なる」「アクセシビリティだけ」「AI検索だけ」に分けた。",
            "料金・営業時間・地図の説明など、画像にしかない事実を本文の文字にした。",
            "画像の代替テキストを、検索語の羅列ではなく意味の文で書いた。",
            "ボタン・リンク・フォームに見える名前を付け、ARIAは補いにとどめた。",
            "PDFだけの資料に、同じ内容のHTMLページを用意した。",
            "お客様に、日本の法律の位置づけ（合理的配慮は義務、環境の整備は努力義務）を正確に伝えた。",
            "EUに販売しているお客様には、EAAの対象かを確かめてもらった。",
            "見積もりを段階ごとに分け、AIでの表示や法令の適合を保証しないと書いた。",
            "改修前のAIの答えを記録し、同じ条件で後から比べる日を決めた。",
          ],
        },
      ],
      faqs: [
        { q: "アクセシビリティ対応をすると、AIに引用されやすくなりますか？", a: "重なる作業（見出し、画像の文字を本文に、代替テキスト、表など）で、AIがページの事実を読み取りやすくなることは期待できます。ただ、アクセシビリティ対応と引用の増加の関係を第三者が測った資料は見当たらず、引用されるとは約束できません。" },
        { q: "日本でウェブアクセシビリティは義務ですか？", a: "2024年4月1日から、事業者の合理的配慮の提供は義務になりました。一方、情報アクセシビリティの向上などの「環境の整備」は努力義務のままで、ウェブサイトの対応を名指しした義務ではありません。" },
        { q: "構造化データを入れればアクセシビリティ対応になりますか？", a: "なりません。構造化データ（JSON-LD）は機械向けの情報で、画面を読み上げる人には届きません。見える本文とHTMLの部品を直す作業は別に必要です。" },
        { q: "AIのためにARIAをたくさん付けた方がよいですか？", a: "勧めません。ARIAは正しいHTMLの部品で表せないときの補いです。button や label など本来の部品を使うのが、利用者にもAIのエージェントにも安全です。" },
        { q: "オーバーレイ型のツールを入れれば十分ですか？", a: "HTMLそのものは変わらないため、JavaScriptを実行しないAIの取得では効果が見えない可能性があります。元のHTMLの改修とは別物として説明し、判断はお客様と一緒にします。" },
        { q: "Nurevoはアクセシビリティの問題を直しますか？", a: "直しません。Nurevoは構造化データ、llms.txt、AIクローラーの設定、よくある質問の表示（JavaScriptなしで開閉できる details 要素）を扱います。代替テキストや見出し、コントラストはテーマとページの作り方で直します。" },
        { q: "どのページから始めればよいですか？", a: "お客様に聞かれることが多い事実（料金、営業時間、場所、予約の仕方）が載っているページからです。そこは読み上げで使う人にとっても、AIが答えに使ううえでも、最初に正しくしたい場所です。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず1つのお客様のサイトを、AIの側から点検する",
        body: "無料のAI読み取りチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIクローラーの許可の状態が分かります。アクセシビリティの点検と並べて提案に使えます。",
        label: "無料でAI読み取りチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "ChatGPT・AtlasはOpenAI、PerplexityはPerplexity AIの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、WordPress、VoiceOver、NVDA、accessiBe、Level Access、AudioEyeはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Accessibility and AI Search Work: An Agency Guide | Nurevo",
      description: "Which accessibility tasks also help AI search (AEO, GEO), which do not, the law in Japan, the US and the EU, what not to promise, how to check, and WordPress steps.",
      h1: "Proposing web accessibility and AI search work together: what overlaps, what does not, and what not to promise (for agencies)",
      lead: "About half of web accessibility work and AI search work is the same job. Meaningful HTML, headings in order, alt text, named buttons and form fields, and copy that is not locked inside images, PDFs or JavaScript help a screen reader user and an AI that fetches the page in the same way. Colour contrast and keyboard focus barely matter to how AI reads a page, and structured data or llms.txt do nothing for disabled visitors. Agencies do best by fixing the overlapping items once, in one round of work, and by not promising that accessibility work will get a client cited by AI.",
      intro: [
        "Written 4 December 2026 (JST). This guide is for web agencies, WordPress care providers and freelancers who are asked about accessibility or already sell AI search work. The overall flow for a new build is in [AI search on a new site build](/guide/agency-new-site-build-ai-search), and pricing in [how to estimate AEO work](/guide/agency-aeo-estimate-work-hours). This one is about how to bundle the two kinds of work and what to explain separately.",
        "AI answers change by day and by wording. No change can promise that ChatGPT or Perplexity will show a business or rank it higher. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `We read seven English and six Japanese pages that rank for queries such as "accessibility GEO" and "アクセシビリティ AI検索" (4 December 2026). Most English pages are blogs of companies selling accessibility audits or remediation ([accessiBe](https://accessibe.com/blog/aeo-and-web-accessibility), [Level Access](https://www.levelaccess.com/blog/future-proof-your-brand-with-geo-accessibility/), [Accessibility.Works](https://www.accessibility.works/blog/value-of-accessibility-compliance-for-aeo-in-agentic-web-era/), [AudioEye](${SRC.audioeye}), [AltText.ai](https://alttext.ai/blog/ai-search-visibility-guide)). The Japanese pages split into legal explainers ([Zenn, ymrl](https://zenn.dev/ymrl/articles/62f90ebcce7637), [Web担当者Forum](https://webtan.impress.co.jp/e/2024/04/25/46799)) and AI search checklists ([jangwook.net](https://jangwook.net/ja/blog/ja/ai-search-seo-accessibility-checklist/), [Forbes JAPAN](https://forbesjapan.com/articles/detail/86311)).`,
          ],
          table: {
            head: ["Missing", "Why it matters"],
            rows: [
              ["Evidence that accessible sites get cited more", "Most claims cite nothing or the seller's own research. We found no independent measurement of accessibility against AI citations"],
              ["Which tasks do not overlap", "Everything is presented as helping both, mixing up contrast and structured data"],
              ["The current law", "English pages mention the ADA or the EAA in a line; Japanese pages cover the law but do not connect it to AI"],
              ["WordPress steps", "No page says where in wp-admin to fix what"],
              ["How to check", "No method for measuring change on the AI side, or only the seller's tool"],
              ["How an agency should sell it", "Nothing on splitting the estimate or on what can and cannot be promised"],
            ],
            caption: "Not a review of any single page: these are the gaps that tend to appear when the two kinds of work are proposed together.",
          },
        },
        {
          heading: "Tasks that overlap, and tasks that do not",
          paragraphs: [
            "AI search and answer systems usually fetch a page's HTML and read its text. Screen readers also build their picture of a page from its HTML structure and text. Where both rely on the same thing, the work overlaps.",
          ],
          table: {
            head: ["Task", "Accessibility", "AI search", "Overlap"],
            rows: [
              ["Headings in order, h1 → h2 → h3", "Screen reader users jump by heading", "Shows where each answer is", "Yes"],
              ["Prices, hours and directions as text, not images", "Text in images is not read out", "Text in images is rarely used in answers", "Yes"],
              ["Image alt text", "Tells people who cannot see the image", "Passes the image's meaning as text", "Yes"],
              ["Names for buttons, links and form fields", "Says what each control does", "Lets AI agents follow booking and contact steps", "Yes"],
              ["Tables as real tables", "Row and column relations are read out", "Keeps price tables intact", "Yes"],
              ["Page language (lang on html)", "Correct pronunciation", "Makes the page language explicit", "Yes"],
              ["HTML versions of PDF-only documents", "PDFs may not be readable", "HTML is easier to fetch and cite", "Yes"],
              ["Captions and transcripts for video", "Needed by deaf viewers", "Turns speech into text", "Yes"],
              ["Main content without JavaScript", "Often works better with assistive tech", "Readable by fetchers that run no JavaScript", "Mostly"],
              ["Colour contrast, text resizing", "Needed", "Hardly relevant", "No"],
              ["Keyboard operation, visible focus", "Needed", "Not for reading (sometimes for agents that act)", "Partly"],
              ["Structured data (JSON-LD), llms.txt, robots.txt", "Invisible to visitors", "Hands facts to machines", "No"],
            ],
            caption: "A general mapping. How much each item helps depends on the AI system and how it fetches pages.",
          },
          after: [
            "For sites that render content with JavaScript, see [AI crawlers and JavaScript](/guide/ai-crawlers-javascript-rendering); for images and video, see [images and video in AI search](/guide/images-video-ai-search).",
          ],
        },
        {
          heading: "AI agents and ARIA: do not overdo it",
          paragraphs: [
            `AI is increasingly used not only to read pages but as an agent that presses buttons to book or buy. According to Adrian Roselli's post (22 October 2025, updated 3 June 2026), [OpenAI's publishers and developers FAQ](${SRC.openaiFaq}) says that making a site more accessible helps the ChatGPT agent in Atlas understand it, and that the agent uses ARIA to interpret page structure and interactive elements ([Roselli's post](${SRC.roselli}); we could not read OpenAI's page itself and rely on his quotation).`,
            "In the same post Roselli worries that this will encourage adding ARIA for AI's sake and make sites harder to use. ARIA is a fallback for what native HTML (button, a, label, table, details and so on) cannot express. Rather than piling role and aria-label attributes on for AI, use the right HTML elements first. That is safer for people and agents alike.",
            `AudioEye, an accessibility vendor, reports from its own study (1,560 agent runs, six models, 13 tasks) that task completion fell by up to 68% on sites before fixes ([as published on Stacker](${SRC.audioeye})). The sites and models are not named, and it is the vendor's own research; read it with that in mind.`,
          ],
        },
        {
          heading: "The legal picture (December 2026)",
          table: {
            head: ["Region", "Rule", "What it means for websites"],
            rows: [
              ["Japan", "Amended Act for Eliminating Discrimination against Persons with Disabilities (in force 1 April 2024). Reasonable accommodation by businesses changed from an effort duty to a duty", "Advance 'environment improvements', such as barrier-free measures and better information accessibility, remain an effort duty for businesses. Websites are not named as a duty"],
              ["United States", "ADA Title II web rule (state and local governments). Standard: WCAG 2.1 AA", "An interim final rule of 20 April 2026 moved the deadlines to 26 April 2027 for entities of 50,000 people or more, and 26 April 2028 for smaller entities and special districts. It is not a rule for private businesses"],
              ["European Union", "European Accessibility Act (EAA), enforceable by member states from 28 June 2025", "Covers e-commerce services. Microenterprises with fewer than ten employees and under EUR 2 million turnover are exempt from some requirements"],
            ],
            caption: "Sources are linked below. Check detailed duties and exceptions against each country's law and with a qualified adviser.",
          },
          after: [
            `Japan: [Cabinet Office white paper 2024, chapter 1](${SRC.caoWhite}) and [Cabinet Office release of 20 May 2024](${SRC.caoPress}). US: [ADA.gov](${SRC.adaGov}) and [Federal Register 2026-07663](${SRC.fedReg}). EU: [Travers Smith briefing, 27 June 2025](${SRC.eaa}).`,
            "When explaining this to a Japanese client, do not say web accessibility became mandatory; say it is preparation that makes reasonable accommodation easier, and an effort duty. Clients selling online into the EU should first check whether the EAA applies to them.",
          ],
        },
        {
          heading: "Structuring the proposal: one round of work for both",
          paragraphs: [
            "Clients understand 'we will not fix the same thing twice'. Pick the key pages, fix the overlapping items in one pass, and estimate the non-overlapping work on separate lines.",
          ],
          table: {
            head: ["Stage", "Work", "Deliverable"],
            rows: [
              ["1. Audit", "Check five key pages (home, prices, access, booking, FAQ) three ways: fetched HTML, keyboard, screen reader", "List of issues by page and place, tagged overlap / accessibility only / AI only"],
              ["2. Overlapping fixes", "Heading order, text out of images, alt text, control names, tables, lang, HTML for PDFs", "Before/after HTML diff"],
              ["3. Accessibility-only fixes", "Contrast, visible focus, controls to stop motion", "Test record"],
              ["4. AI-search-only work", "Structured data, llms.txt, AI crawler access, rewriting facts", "List of published files"],
              ["5. Monthly check", "Alt text and headings on new posts and images; the AI's answer to the same questions", "Monthly report"],
            ],
          },
          after: [
            "Split the estimate by stage. Stage 2 serves both goals, so it is easy to justify even when a client buys only one. Price from your own time per task ([how to estimate AEO work](/guide/agency-aeo-estimate-work-hours)); for recurring work see [offering AEO as a monthly service](/guide/agency-aeo-monthly-service).",
          ],
        },
        {
          heading: "What you can promise, and what you cannot",
          table: {
            head: ["Fine to say", "Do not say"],
            rows: [
              ["We will fix these issues on the key pages", "The whole site complies with the law (conformance needs a test with a defined standard and scope)"],
              ["The prices that were in an image are now text", "AI will now cite or show the business"],
              ["We will record the AI's answer to the same questions before and after", "Your AI visibility will rise by X%"],
              ["We report tool-found issues and human-checked issues separately", "The tool scored 100, so the site is accessible"],
            ],
          },
          after: [
            "Overlay products that add accessibility features with JavaScript do not change the underlying HTML. Fetchers that run no JavaScript may not see what they add. If a client is considering one, explain it as something different from fixing the HTML itself.",
          ],
        },
        {
          heading: "Example: prices and directions in HTML",
          paragraphs: [
            "A made-up hair salon. Prices are a table, not an image; the photo's alt text carries the directions; the icon-only link has a name.",
          ],
          code: HTML_EN,
          after: [
            "Stuffing keywords into alt text backfires. Write a sentence that makes sense when heard, and it makes the same sense to AI. Give decorative images an empty alt=\"\" so they are skipped.",
          ],
        },
        {
          heading: "WordPress steps (with Nurevo)",
          list: [
            "Images: fill in 'Alternative Text' in the Media Library and the Image block. For images of price lists, menus or maps, write the same content as text or a Table block too.",
            "Headings: set Heading block levels in order (h2 → h3). Most themes print the post title as h1, so do not use h1 in the body, and do not skip levels for styling.",
            "Language: choose the right Site Language under Settings → General. Most themes print it as the lang attribute.",
            "PDFs: do not publish price lists or guides only as PDF; make a page with the same content and keep the PDF as a supplement.",
            "FAQ: enter questions and answers in Nurevo's settings and place the 'Nurevo FAQ' block (or the [nurevo_faq] shortcode) on the page. Questions are output as details and summary elements, so they open and close without JavaScript, and FAQPage structured data is published on that page only.",
            `Structured data and llms.txt: install the free plugin and enter the business details ([WordPress.org](${WP_ORG})). It works alongside Yoast SEO, Rank Math, All in One SEO and Slim SEO, and from 0.9.1 alongside SEO SIMPLE PACK and VK All in One Expansion Unit, without duplicate structured data.`,
            "Note: Nurevo does not fix alt text, headings, contrast or keyboard behaviour. Those are theme and content work; estimate them separately.",
          ],
        },
        {
          heading: "How to check",
          paragraphs: [
            "Check accessibility and AI search separately. Looking at the fetched HTML serves both.",
          ],
          code: CURL,
          list: [
            "Fetched HTML: as above, confirm without JavaScript that prices, hours and address are in the text, that no image lacks alt, and that headings are in order.",
            "Keyboard: can you reach the end of booking or contact with Tab alone, and can you see where you are?",
            "Screen reader: with VoiceOver (Mac, iPhone) or NVDA (Windows), listen to the heading list and the button names.",
            "Automated checks: tools such as the browser's developer tools find only part of the issues; record them separately from human checks.",
            "AI answers: before and after, ask the same AI the same questions the same number of times and record answers and sources. Nurevo's free AI check (three questions a month, Perplexity) and Pro measurement (beta, Perplexity) can help. Answers change day to day, so do not judge from a single run.",
          ],
        },
        {
          heading: "Checklist before you start",
          list: [
            "Picked five key pages and checked them via fetched HTML, keyboard and screen reader.",
            "Tagged each issue as overlap, accessibility only or AI search only.",
            "Moved facts that existed only in images (prices, hours, directions) into text.",
            "Wrote alt text as meaningful sentences, not keyword lists.",
            "Gave buttons, links and form fields visible names, using ARIA only as a fallback.",
            "Made HTML pages for PDF-only documents.",
            "Explained the law accurately to Japanese clients (accommodation is a duty, environment improvement an effort duty).",
            "Asked clients selling into the EU to check whether the EAA applies.",
            "Split the estimate by stage and wrote that neither AI visibility nor legal conformance is guaranteed.",
            "Recorded the AI's current answers and set a date to compare under the same conditions.",
          ],
        },
      ],
      faqs: [
        { q: "Does accessibility work make AI cite a site more?", a: "The overlapping work (headings, text out of images, alt text, tables) makes a page's facts easier for AI to read. But we found no independent measurement linking accessibility to more citations, so it cannot be promised." },
        { q: "Is web accessibility mandatory in Japan?", a: "Since 1 April 2024 businesses must provide reasonable accommodation. Advance 'environment improvements', including better information accessibility, remain an effort duty, and websites are not named as a duty." },
        { q: "Does adding structured data count as accessibility work?", a: "No. Structured data (JSON-LD) is for machines and does not reach screen reader users. Fixing the visible text and HTML controls is separate work." },
        { q: "Should we add lots of ARIA for AI?", a: "We advise against it. ARIA is a fallback for what native HTML cannot express. Using real elements such as button and label is safer for people and for AI agents." },
        { q: "Is an overlay tool enough?", a: "It does not change the HTML itself, so fetchers that run no JavaScript may not see its effect. Present it as different from fixing the HTML and decide with the client." },
        { q: "Does Nurevo fix accessibility issues?", a: "No. Nurevo handles structured data, llms.txt, AI crawler rules and an FAQ display that opens without JavaScript (details elements). Alt text, headings and contrast are fixed in the theme and content." },
        { q: "Which pages should we start with?", a: "The pages with the facts clients are asked about most: prices, hours, location and how to book. Those are the first places to get right for screen reader users and for AI answers alike." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Start by checking one client site from the AI side",
        body: "The free AI readability check needs no sign-up: enter a URL to see the state of structured data, llms.txt and AI crawler access. Put it next to your accessibility audit in a proposal.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "See the partner program", href: PARTNER },
      },
      footnote: "ChatGPT and Atlas are trademarks of OpenAI, and Perplexity of Perplexity AI. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, WordPress, VoiceOver, NVDA, accessiBe, Level Access and AudioEye are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies.",
    },
  },
};
