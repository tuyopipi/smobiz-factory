// Content page: refund, cancellation and guarantee terms for AI search ("Can I
// get my money back?", "Until when can I cancel for free?", "What does the
// guarantee cover?"). All-industry page, services first. Angle: keep the three
// promises apart (cancel before / refund after / guarantee when something
// breaks), write each as one sentence that keeps its condition, and remove
// conflicting copies. Separate from online-shop-ai-search (a shop's return
// policy and its markup; this page only links there), pricing-page-ai-search
// (amounts), agency-time-limited-facts-review (an agency's periodic review)
// and faq-page-ai-search.
//
// Written 2026-12-17 08時 (JST). Nurevo AEO facts come from the plugin readme
// and includes (site-types: the return policy page of an online shop becomes
// hasMerchantReturnPolicy with merchantReturnLink; no such field for local
// businesses or B2B). Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-17):
// - 九州経済産業局 PDF: mail order without a return clause can be returned within
//   8 days counting the day of receipt, buyer pays postage; a clause prevails;
//   no statutory cooling-off for mail order. No page date shown.
// - 埼玉県 (掲載日 2026-02-26): same, and the clause is to be shown clearly on the
//   final order screen.
// - 消費者庁 説明資料 (2026-06-18): Consumer Contract Act Art. 9(1)(i) voids the part
//   of a cancellation fee above the average loss; Art. 9(2) duty of effort to
//   explain the outline of the basis when asked.
// - 内閣府消費者委員会 資料 (中間取りまとめ, 2026-09-10): Art. 9(1)(i) is not revised this
//   time; strengthening the explanation duties is the direction. Not law yet.
// - 16 CFR 239.3 / 239.4 (Cornell LII; eCFR itself could not be opened).
// - Your Europe returns (last checked 2026-04-28) and guarantees (2024-09-24).
// - Moffatt v. Air Canada, 2024 BCCRT 149 (the decision itself).
// - Google return policy docs: one page, Organization level, not every page;
//   merchantReturnLink alone is one of the two options; about purchased products.
// - ZeroRank figures (Retail Customer Experience, 2026-12-07): vendor data, the
//   categories and assistants covered are not disclosed.
// Top articles read: Retail Customer Experience, The Keyword, Shopify Community
// x2, Solo Creators, Recomaze, Chargeflow, U.S. Chamber, WooCommerce, 17TRACK;
// freee, Square, @SOHO, NEC, ClickUp, Jicoo. Parcel Perform redirected to
// another host and was not read.
// Not verified, so not stated: typical cancellation fee percentages, any effect
// of policy pages on sales, Google's current wording on AI features.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  meti: "https://www.kyushu.meti.go.jp/seisaku/shohisya/oshirase/241023_1_3.pdf",
  saitama: "https://www.pref.saitama.lg.jp/b0304/shohisoudan/jirei/tsuhan/henpinkoukan.html",
  caa: "https://www.caa.go.jp/policies/policy/consumer_system/meeting_materials/assets/consumer_system_cms205_260617_02.pdf",
  cao: "https://www.cao.go.jp/consumer/iinkai/2026/502/doc/20261110_shiryou1-4.pdf",
  ftc3: "https://www.law.cornell.edu/cfr/text/16/239.3",
  ftc4: "https://www.law.cornell.edu/cfr/text/16/239.4",
  euReturns: "https://europa.eu/youreurope/citizens/consumers/shopping/returns",
  euGuarantee: "https://europa.eu/youreurope/guarantee_en",
  moffatt: "https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do",
  google: "https://developers.google.com/search/docs/appearance/structured-data/return-policy",
  googleJa: "https://developers.google.com/search/docs/appearance/structured-data/return-policy?hl=ja",
  rce: "https://www.retailcustomerexperience.com/blogs/ai-shopping-assistants-are-grading-your-return-policy/",
  shopifyCheck: "https://community.shopify.com/t/725302",
  recomaze: "https://audit.recomaze.ai/blog/trust-pages-shipping-returns-warranty-ai-recommendations",
  chargeflow: "https://www.chargeflow.io/blog/policy-pages-ai-agents-chargeback-disputes",
  chamber: "https://www.uschamber.com/co/grow/customers/how-to-write-refund-and-return-policy?utm_id=574",
  woo: "https://woocommerce.com/posts/how-to-write-a-return-policy/",
  track: "https://www.17track.net/en/blog/how-to-write-a-return-policy-clauses-exceptions-and-a-copy-ready-template",
  freee: "https://www.freee.co.jp/kb/kb-reservation-management/cancellation-policy/",
  square: "https://squareup.com/jp/ja/townsquare/how-to-write-a-cancellation-policy",
  atsoho: "https://atsoho.com/blog/cancellation-policy",
  jicoo: "https://www.jicoo.com/magazine/blog/reservation-no-show-cancellation-policy-template",
};

const HTML_JA = `<h1>キャンセル・返金・保証の条件（例クリーニング）</h1>
<p>ご予約の2日前の18時までは、無料でキャンセルできます。作業後の仕上がりに不備があれば、
7日以内のご連絡で無料でやり直します。やり直しても直らない場合は、その箇所の料金を返金します。</p>
<p>最終更新：2026年12月17日。この日以降のご予約に適用します。</p>

<h2>キャンセル（作業の前）</h2>
<table>
  <caption>エアコンクリーニング・水回りの清掃に共通（税込の作業料金に対する割合）</caption>
  <thead><tr><th>ご連絡の時期</th><th>キャンセル料</th></tr></thead>
  <tbody>
    <tr><th>予約日の2日前の18時まで</th><td>無料</td></tr>
    <tr><th>それより後、予約日の前日まで</th><td>作業料金の20%</td></tr>
    <tr><th>当日</th><td>作業料金の50%</td></tr>
  </tbody>
</table>
<p>例外：台風や大雪で当社が伺えない場合は無料です。日程の変更は1回まで無料です。</p>

<h2>返金とやり直し（作業の後）</h2>
<p>対象は、ご依頼いただいた箇所の汚れ残りです。経年の変色や傷は対象外です。</p>

<h2>損害の補償（ものが壊れたとき）</h2>
<p>当社の作業が原因でものが壊れた場合は、作業日から30日以内にご連絡ください。</p>`;

const HTML_EN = `<h1>Cancellation, refund and guarantee terms (Example Cleaning)</h1>
<p>You can cancel free of charge until 6 pm two days before your booking. If something we
cleaned is not right, tell us within 7 days and we redo it free. If the redo does not fix it,
we refund the price of that item.</p>
<p>Last updated December 17, 2026. Applies to bookings made from this date.</p>

<h2>Cancellation (before the work)</h2>
<table>
  <caption>Same for air-conditioner and bathroom cleaning (share of the price incl. tax)</caption>
  <thead><tr><th>When you tell us</th><th>Cancellation fee</th></tr></thead>
  <tbody>
    <tr><th>Until 6 pm two days before</th><td>Free</td></tr>
    <tr><th>After that, until the day before</th><td>20% of the price</td></tr>
    <tr><th>On the day</th><td>50% of the price</td></tr>
  </tbody>
</table>
<p>Exceptions: free if a storm or snow stops us from coming. One change of date is free.</p>

<h2>Refund and redo (after the work)</h2>
<p>Covers dirt left on the items you booked. Discolouration and scratches from age are not covered.</p>

<h2>Damage (when something breaks)</h2>
<p>If our work breaks something, contact us within 30 days of the visit.</p>`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## キャンセル・返金・保証の条件';
    $lines[] = '';
    $lines[] = '- [キャンセル・返金・保証の条件（2026年12月17日更新）](https://example.jp/terms/cancel-refund/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Cancellation, refund and guarantee terms';
    $lines[] = '';
    $lines[] = '- [Cancellation, refund and guarantee terms (updated 2026-12-17)](https://example.com/cancel-refund/)';
    return $lines;
});`;

export default {
  slug: "refund-cancellation-guarantee-policy-ai-search",
  targetQueries: [
    "refund policy page AI search",
    "cancellation policy ChatGPT wrong answer",
    "how to write a guarantee page AI can quote",
    "キャンセルポリシー 書き方 AI検索",
    "返金 保証 ページ AI検索対策",
    "返金保証 書き方 LLMO",
  ],
  related: ["pricing-page-ai-search", "faq-page-ai-search", "online-shop-ai-search", "agency-time-limited-facts-review", "switching-pages-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "キャンセル・返金・保証のAI検索対策：条件の書き方 | Nurevo",
      description: "AIに「返金できる？」「いつまで無料でキャンセルできる？」と聞かれたとき、条件を落とさず正しく答えてもらう書き方。3つの約束の分け方、文例、日本・米国・EUのルール、WordPressの手順。",
      h1: "キャンセル・返金・保証のページのAI検索対策：条件を落とさずAIに答えてもらう書き方",
      lead: "AIに条件を正しく答えてもらうには、「キャンセル（始まる前にやめる）」「返金（受けた後に戻す）」「保証（不具合を直す）」の3つを分け、それぞれを、期限・金額・例外まで入った1文で書きます。その文を1つのページにまとめて更新日を付け、料金ページや予約画面に残った古い条件を同じ内容にそろえます。「返金保証あり」とだけ書くと、AIは条件を省いて答えるか、ほかのサイトの情報で補うことがあります。",
      intro: [
        "作成日：2026年12月17日（JST）。法律のルールは、本文にリンクした公的なページや資料で確認したものです。この記事は法的な助言ではありません。自社の規約や表示が問題ないかは、専門家に確認してください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、条件についての質問に、AIが自社サイトの正しい事実で答えられる状態をつくるもので、AIの回答に表示されることや順位を保証するものではありません。",
      ],
      sections: [
        {
          heading: "条件の質問は、申し込む直前に来る",
          paragraphs: [
            "「合わなかったら返金してもらえる？」「子どもが熱を出したら、当日でもキャンセルできる？」。こうした質問をする人は、もうほとんど申し込むつもりで、損をしないかを確かめています。ここでAIが「条件は見つかりませんでした」と答えたり、古い条件を答えたりすると、申し込みをやめる理由にも、後のもめごとの種にもなります。",
            `AIが条件を読んで店を比べることもあります。AI検索の計測サービスを売るZeroRankの代表は、購入直前の質問へのAIの回答およそ95,000件のうち、返品・配送・保証・お試しの具体的な条件に触れたものは3.4%だったと書いています。同じ調べで、引用元が返品・配送・保証のページだった割合は、それぞれ0.1%以下でした（[Retail Customer Experience、2026年12月7日](${SRC.rce})）。自社の計測で、対象の業種やAIの種類は公表されていないので、目安として読んでください。それでも、「条件のページを作るだけでは足りず、申し込みを決めるページにも同じ条件を書く」という方針の参考になります。`,
          ],
        },
        {
          heading: "まず、3つの約束を分ける",
          paragraphs: [
            "AIの答えが混ざりやすいのは、元のページで混ざっているときです。「保証」という1つの言葉で、返金の話と修理の話を両方書いていないか確かめてください。",
          ],
          table: {
            head: ["約束", "いつの話か", "お客さまの質問", "必ず書くこと"],
            rows: [
              ["キャンセル", "サービスや発送が始まる前", "「いつまで無料？」「当日は何%？」", "期限（日と時刻）、料金、連絡の方法、例外"],
              ["返金・返品", "受け取った後、使った後", "「合わなかったら戻る？」「送料は誰が払う？」", "対象、期限と数え始める日、戻る金額、戻る時期、送料や手数料"],
              ["保証", "不具合や故障が起きたとき", "「何年保証？」「何が対象外？」", "期間、対象、対象外、直すのか交換か返金か、連絡先"],
              ["中途解約", "続いている契約の途中", "「途中でやめたら残りは？」", "申し出の期限、違約金、残りの金額の計算方法"],
            ],
            caption: "中途解約は、月額・回数券・スクールなど、続く契約がある場合だけ足します。",
          },
          after: [
            "もう1つ分けたいのが、「店が自分で決めた約束」と「法律で決まっている権利」です。店の返金保証に期限があっても、法律上の権利までその期限で終わるとは限りません。「この保証は、法律で認められた権利を制限するものではありません」と添え、店の条件がすべての場合の限度に見えないようにします。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月17日に、日本語と英語の上位記事やコミュニティの投稿を16本読みました。英語では、[Recomaze](${SRC.recomaze})がAI向けの返品・保証ページの書き方を、[Chargeflow](${SRC.chargeflow})が返金条件と商品フィードの項目の対応を、[WooCommerce](${SRC.woo})が実際の対応と規約のずれの見つけ方を、[17TRACK](${SRC.track})が任意の返品と法律上の権利の分け方を説明しています。[米国商工会議所](${SRC.chamber})は、サービス業の前金とキャンセルも扱っています。日本語では、[freee](${SRC.freee})・[Square](${SRC.square})・[@SOHO](${SRC.atsoho})・[Jicoo](${SRC.jicoo})が、飲食店や美容室のひな形と消費者契約法を詳しく説明しています。`,
            `足りないのは、その間です。AI向けの記事はほぼネットショップの返品だけで、予約や工事のようなサービスの例がほとんどありません。キャンセルポリシーの記事は、AIにどう読まれるかに触れていません。WordPressでの作り方を手順で示した記事もありませんでした。AIの答えの確かめ方は、[Shopifyコミュニティの投稿](${SRC.shopifyCheck})が7つの質問で示していますが、ネットショップの配送・返品・支払いが対象です。この記事はそこを埋めます。`,
          ],
        },
        {
          heading: "条件が落ちない1文の書き方",
          paragraphs: [
            "AIはページの一部だけを抜き出して答えることがあります。条件が次の段落や、ページの下の注釈にあると、抜き出した文から落ちます。「対象＋期限＋してもらえること＋例外」を1文か、続いた2文に入れます。",
          ],
          table: {
            head: ["よくある書き方", "困ること", "書き換えの例"],
            rows: [
              ["全額返金保証！※条件あり", "条件がなく、「無条件で全額返金」と読める", "初回のレッスンのあと7日以内にご連絡いただければ、入会金と初月の月謝を全額返金します。教材費は対象外です。"],
              ["キャンセルはお早めに", "期限も料金もわからない", "予約日の2日前の18時までは無料、それより後は施術料金の50%をいただきます。"],
              ["安心の10年保証", "何の保証かわからない", "塗膜のはがれを、工事完了日から10年間、無料で直します。台風や地震による傷みは対象外です。"],
              ["いかなる場合も返金できません", "こちらの不備まで断るように読める", "お客さまのご都合による返金はお受けしていません。当店の不備の場合は、やり直すか返金します。"],
              ["14日以内に返品可", "注文日からか、届いた日からかわからない", "商品が届いた日を1日目として14日以内にご連絡ください。未使用に限り、返送料はお客さまのご負担です。"],
            ],
            caption: "例は説明のために作ったもので、金額や日数の相場を示すものではありません。",
          },
          after: [
            "「原則」「場合により」「要相談」だけで終わる文は、AIもお客さまも判断に使えません。個別に決める部分が残るときは、「見積書に書いた日付までは無料です」のように、どこを見ればわかるかを書きます。",
          ],
        },
        {
          heading: "業種ごとに、書き足したい条件",
          table: {
            head: ["業種", "聞かれそうなこと", "ページに書く事実の例"],
            rows: [
              ["美容室・サロン", "仕上がりが気に入らないときは？遅刻したら？", "やり直しを受ける日数、対象のメニュー、何分の遅刻から短縮やキャンセルになるか"],
              ["飲食店", "コースの人数を減らしたい。席だけの予約は？", "人数変更の期限、コースと席だけの予約の違い、連絡が取れる時間"],
              ["工事・修理", "契約した後にやめたら？直らなかったら？", "材料を発注した後の扱い、出張費と見積もり費、保証の対象と期間"],
              ["教室・スクール", "途中でやめたら残りの月謝は？", "退会の申し出の期限、残りの金額の計算、休会の扱い"],
              ["制作会社・BtoB", "途中で止めたら、どこまで払う？", "段階ごとの支払い、直しの回数、納品後の不具合を直す期間"],
              ["ネットショップ", "開けてしまっても返品できる？", "状態の条件、返送料、セール品や受注生産の扱い、返金の時期"],
            ],
            caption: "質問は例です。実際に電話やメールで聞かれた質問に置き換えるのが確実です。業種によっては、ここに書いていない法律のルールがあります。",
          },
        },
        {
          heading: "日本・米国・EUで、最低限知っておきたいルール",
          paragraphs: [
            "ページに書いた条件が、法律でそのまま通るとは限りません。公的な資料で確かめられた範囲をまとめます。",
          ],
          list: [
            `日本（通信販売の返品）：返品の特約がなければ、商品を受け取った日を含めて8日以内なら、消費者が送料を負担して返品できます。特約があれば、特約に従います。通信販売に、法律上のクーリング・オフはありません（[九州経済産業局の資料](${SRC.meti})）。埼玉県は、返品特約は注文の最終申込画面にわかりやすく表示することとされている、と説明しています（[埼玉県、2026年2月26日](${SRC.saitama})）。つまり、規約のページに書くだけでは足りません。`,
            `日本（キャンセル料）：消費者との契約では、キャンセル料のうち「平均的な損害の額」を超える部分は無効です。消費者に聞かれたときに、金額の根拠の概要を説明する努力義務もあります（[消費者庁の説明資料、2026年6月18日](${SRC.caa})）。「100%いただきます」と書けば必ず通る、というものではありません。`,
            `日本（見直しの動き）：消費者庁の検討会の中間取りまとめ（2026年9月10日）は、この無効の規定は今回は見直さず、解約料の説明を充実させる方向を示しています（[内閣府消費者委員会の資料](${SRC.cao})）。まだ法律の改正ではありません。金額の理由を1文書いておくと、どちらに進んでも役に立ちます。`,
            `米国（返金保証の広告）：連邦取引委員会（FTC）の指針は、「Satisfaction Guarantee」「Money Back Guarantee」といった表現は、購入者が求めれば購入代金の全額を返す場合にだけ使うべきで、重要な制限や条件ははっきり目立つように示すべきだとしています（[16 CFR 239.3](${SRC.ftc3})）。「lifetime（生涯）」の保証は、何の寿命なのかを示すべきだとしています（[16 CFR 239.4](${SRC.ftc4})）。`,
            `EU（ネットでの購入）：原則として14日以内なら理由なく撤回できますが、特定の日のホテルの予約やコンサートのチケット、注文生産の品などは例外です（[Your Europe：返品](${SRC.euReturns})）。商品には最低2年の法定の保証があり、店が付ける保証で、それを減らしたり外したりはできません（[Your Europe：保証](${SRC.euGuarantee})）。`,
          ],
          after: [
            "訪問販売、エステや語学教室などの長い契約、宿泊、旅行には、別のルールがあります。この記事では扱っていないので、当てはまる場合は専門家か、地域の消費者行政の窓口に確認してください。",
          ],
        },
        {
          heading: "食い違いをなくす：条件が書いてある場所の棚卸し",
          paragraphs: [
            `条件が2か所で違うと、AIがどちらを読むかは選べません。自社サイトのチャットボットでも同じ問題が起きます。カナダのブリティッシュコロンビア州の民事紛争審判所は2024年2月14日、エア・カナダのチャットボットが、規約のページと違う払い戻しの条件を案内した件で、会社は自社サイトのすべての情報に責任を負い、それが固定のページの情報でもチャットボットの情報でも違いはないと判断し、合計812.02カナダドルの支払いを命じました（[Moffatt v. Air Canada, 2024 BCCRT 149](${SRC.moffatt})）。ChatGPTのような外部のAIの誤答について判断したものではありませんが、自社の中の食い違いを放置しない理由になります。`,
            "次の場所を開いて、期限・金額・例外を1行ずつ表に書き出します。",
          ],
          list: [
            "規約、特定商取引法に基づく表記、キャンセルポリシーのページ",
            "料金ページ、サービスや商品のページ、申し込みや予約の画面、注文の最終確認の画面",
            "よくある質問、ブログの古いお知らせ、終わったキャンペーンのページ",
            "予約の確認メール、チャットボットの回答、電話で使う説明のメモ",
            "PDFの約款やパンフレット、Googleビジネスプロフィール、予約サイトやモールの店舗ページ",
          ],
          after: [
            "正しい内容を1つのページに決め、ほかの場所は「要点の1文＋そのページへのリンク」にします。予約サイト経由だけ条件が違うときは、消さずに「予約サイトからのご予約は、そのサイトの条件が適用されます」と書き分けます。条件を変えたら、いつからの申し込みに適用するかを書き、前の版も社内に残します。",
          ],
        },
        {
          heading: "条件のページの例（HTML）",
          paragraphs: [
            "架空の清掃会社の例です。冒頭の2〜3文で3つの約束を答え、そのあとに表と例外を置いています。金額と日数は説明のための例なので、自社の実際の損害や作業に合わせて決めてください。",
          ],
          code: HTML_JA,
          after: [
            "画像やPDFだけにせず、本文の文字で書きます。折りたたみの中に入れるなら、開く前のHTMLにも文字が入っているかを、ブラウザの「ページのソースを表示」で確かめます。",
          ],
        },
        {
          heading: "構造化データ：返品には型がある。キャンセル料は本文で書く",
          list: [
            `ネットショップの返品は、MerchantReturnPolicyで表せます。Googleは、返品の情報をサイトの1ページにまとめ、組織（Organization）の構造化データに入れることを勧めていて、すべてのページに入れる必要はないとしています。返品ページのURL（merchantReturnLink）だけを書く形も選べます（[Google：返品に関するポリシーの構造化データ](${SRC.googleJa})）。`,
            "この説明は、購入した商品の返品についてのものです。予約のキャンセル料や、工事の保証を、返品の型に無理に入れないでください。サービスの条件は、本文の文と表で書きます。",
            "条件についての質問と答えは、そのページのFAQとして出せます。本文に見えている内容と同じにします。",
          ],
          after: [
            "ショップ全体の構造化データは[ネットショップのAI検索対策](/guide/online-shop-ai-search/)で説明しています。",
          ],
        },
        {
          heading: "WordPressで作る手順",
          list: [
            "固定ページを1つ作り、URLを /cancel-refund/ のように内容がわかるものにします。WooCommerceの店で返金ポリシーのページがすでにあれば、新しく作らず、それを直します。",
            "冒頭に3つの約束の結論を書き、見出しを「キャンセル」「返金」「保証」に分け、料金は「テーブル」ブロックで作ります。更新日と、いつからの申し込みに適用するかを書きます。",
            "料金ページ、サービスのページ、予約の画面に要点の1文を入れ、このページにリンクします。同じ文を使い回すなら、ブロックエディターの同期パターンにしておくと、1か所の修正が全部に反映されます。",
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）を入れます。サイトの種類が「ネットショップ」なら、設定に返品・返金ポリシーのページのURLを入れると、ショップのMerchantReturnPolicy（そのページへのリンク）として出力され、llms.txtにも載ります。お店やBtoBの種類には、この欄はありません。`,
            "条件のページのサイドバーの「Nurevo AEO」パネルで、そのページだけの質問と答えを入れ、Nurevo FAQブロックを「このページの質問」にして置きます（ショートコードなら [nurevo_faq source=\"post\"]）。",
            "お店やBtoBのサイトで、llms.txtに条件のページを目立たせたいときは、下のコードで見出しを足します。",
            "終わったキャンペーンの返金条件など、古いページは非公開にするか、「終了しました」と日付を書きます。ページの設定でllms.txtから外すこともできます。",
          ],
          code: PHP_JA,
          after: [
            "Yoast SEO・Rank Math・All in One SEO・Slim SEO・SEO SIMPLE PACK・VK All in One Expansion Unitは、そのまま一緒に使えます。WordPress以外のサイトでも、[無料チェック](/check)で構造化データ・llms.txt・AIクローラーの許可の状態を見られます。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "キャンセル・返金・保証が別の見出しになっている。",
            "冒頭の2〜3文だけ読んでも、期限と主な例外がわかる。",
            "期限に、日と時刻と、数え始める日が書いてある。",
            "料金が「何に対する何%」か、税込かどうかがわかる。",
            "対象外のものが、対象と同じ段落か表にある。",
            "お客さまの都合の場合と、こちらの不備の場合を分けている。",
            "キャンセル料の根拠を、聞かれたら説明できる。",
            "「全額」「無条件」「生涯」を、その通りに実行する場合だけ使っている。",
            "料金ページ・予約画面・確認メール・チャットボットの条件が同じ。",
            "更新日と、適用を始める日が書いてある。",
          ],
        },
        {
          heading: "AIの答えで確かめる",
          paragraphs: [
            "公開したら、ChatGPT・Perplexity・Google AIに、名前を入れて聞きます。「（自社名）は前日にキャンセルするといくら？」「（自社名）の返金保証の対象外は？」「（自社名）の保証は何年で、何が対象？」の3つで十分です。答えを「合っている」「条件が落ちている」「違う」「見つからないと言われた」の4つに分け、出典のURLと日付を記録します。",
            "条件が落ちているなら、例外を同じ文に移します。違うなら、出典のページを開いて直します。他社のサイトが出典なら、運営者に訂正を頼みます。見つからないと言われたら、料金ページからリンクがあるか、クローラーを止めていないかを見ます。答えは毎回変わるので、直した後は日を空けて数回聞き直します。",
            "Nurevo AEOのFree・Standardプランの月1回のAIチェックは、業種と地域から作った3つの質問をPerplexityに聞き、名前やサイトが出たかを見るもので、条件の正しさは判定しません。条件の質問は、上の手順で人が確かめてください。登場率の測り方は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "キャンセル・返金・保証は、1ページにまとめるべきですか？", a: "小さな会社や店なら、1ページにまとめ、見出しで分けるのが管理しやすい形です。商品ごとに保証が大きく違う場合は、保証だけ別のページにして、互いにリンクします。大切なのは、同じ条件を2か所で別々に管理しないことです。" },
        { q: "厳しい条件を書くと、AIに不利に扱われませんか？", a: "AIが店を比べるとき、条件を良い点や悪い点として挙げることはあります。ただし、隠しても良くはなりません。書いていなければ、AIはほかの情報で補うか、わからないと答えます。厳しい条件には理由を1文添え、日程の変更は無料にするなど、代わりにできることを書くのが現実的です。" },
        { q: "キャンセル料は何%にすればいいですか？", a: "この記事では相場を示しません。消費者との契約では、平均的な損害を超える部分は無効になるので、他社の割合を写すのではなく、自社の過去のキャンセルで実際に出た損害から決めてください。計算のメモを残しておくと、聞かれたときに説明できます。" },
        { q: "「返金保証」と書いても大丈夫ですか？", a: "条件をすぐ近くに書き、その通りに返金するなら書けます。対象・期限・対象外・戻る金額を同じ段落に入れてください。米国向けの広告では、FTCの指針が、求めに応じて全額を返す場合に使うべき表現だとしているので、一部だけを返す制度には別の言葉を使います。" },
        { q: "AIが間違った返金条件を答えていたら、どうすればいいですか？", a: "まず、答えの出典を開きます。自社の古いページなら直すか非公開にし、他社のサイトなら運営者に訂正を依頼します。出典がない場合は、正しい条件を1文で書いたページを用意し、日を空けて聞き直します。AIの答えをすぐに直せる方法はありません。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。構造化データ、llms.txt、そのページだけのFAQ、AIクローラーの設定、AEOスコア、月1回のAIチェックは無料プランで使えます。常に最新のルールセットはStandard（月3,000円）、ベータ版のAI登場率の計測はPro（月14,800円〜、現在の計測対象はPerplexity）です。返金やキャンセルの条件の文章を作る機能や、法律に合っているかを判定する機能はありません。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "条件を整えれば、AIに必ず引用されますか？", a: "いいえ。AIの回答は変わり続け、表示や引用はどのツールでも保証できません。できるのは、正しい条件を読みやすく書き、食い違いをなくし、答えを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラーの状態がわかります。WordPressなら、Nurevo AEOで条件のページのFAQやllms.txtを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。WordPressはWordPress Foundationの商標です。WooCommerce、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ZeroRank、Recomaze、Chargeflow、17TRACK、Shopify、freee、Square、@SOHO、Jicoo、エア・カナダは、それぞれの権利者の商標または名称です。Nurevoはこれらの企業・団体と提携・承認の関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "Refund, Cancellation & Guarantee Pages for AI Search | Nurevo",
      description: "How to write refund, cancellation and guarantee terms so AI answers keep the conditions: three separate promises, example wording, key rules and WordPress steps.",
      h1: "Refund, cancellation and guarantee pages for AI search: terms that AI answers without dropping the conditions",
      lead: "To have AI state your terms correctly, separate three promises: cancellation (stopping before it starts), refund (money back afterwards) and guarantee (putting a fault right). Write each one as a single sentence that includes its deadline, amount and main exception. Keep those sentences on one dated page, and make the older terms left on your pricing page and booking form match. If a page only says \"money-back guarantee\", AI may leave out the conditions or fill the gap from other sites.",
      intro: [
        "Written December 17, 2026 (JST). The legal rules come from the official pages, documents and published regulation texts linked in the article. This guide is not legal advice; have your own terms checked by a professional where you sell.",
        "AI answers change from day to day and with the wording of the question. This guide helps AI answer questions about your terms with the correct facts from your own site. It does not guarantee that you will appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "Questions about terms come just before people commit",
          paragraphs: [
            "\"Can I get my money back if it doesn't suit me?\" \"If my child is ill, can I cancel on the day?\" People who ask this have almost decided, and they are checking what they could lose. If AI replies that it found no terms, or quotes old ones, it gives them a reason to stop, or it plants a dispute for later.",
            `AI also compares businesses on their terms. The head of ZeroRank, which sells AI search tracking, writes that of roughly 95,000 AI answers to purchase-stage questions, 3.4% named a specific return, shipping, warranty or trial term. Returns, shipping and warranty pages each drew 0.1% or less of the citations ([Retail Customer Experience, December 7, 2026](${SRC.rce})). This is the company's own tracking, and it does not say which categories or AI assistants it covers, so read it as a rough indication. It still supports one practical point: a terms page alone is not enough, so put the same terms on the pages where people decide.`,
          ],
        },
        {
          heading: "First, separate the three promises",
          paragraphs: [
            "AI tends to mix terms up when the source page mixes them up. Check whether your site uses the one word \"guarantee\" for both getting money back and having something repaired.",
          ],
          table: {
            head: ["Promise", "When it applies", "What customers ask", "What to state"],
            rows: [
              ["Cancellation", "Before the service or shipping starts", "\"Until when is it free?\" \"What do I pay on the day?\"", "Deadline (day and time), fee, how to tell you, exceptions"],
              ["Refund or return", "After receiving or using it", "\"Do I get my money back?\" \"Who pays the postage?\"", "What is covered, deadline and the day it starts, amount returned, when it is paid, postage or fees"],
              ["Guarantee or warranty", "When something is faulty or breaks", "\"How many years?\" \"What isn't covered?\"", "Length, what is covered and not covered, whether you repair, replace or refund, contact"],
              ["Early termination", "During an ongoing contract", "\"If I quit midway, what happens to the rest?\"", "Notice deadline, any charge, how the remainder is calculated"],
            ],
            caption: "Add early termination only if you sell ongoing contracts, such as monthly plans, multi-visit passes or courses.",
          },
          after: [
            "Separate one more pair: promises you chose to make, and rights the law gives. Your money-back offer may end after 30 days, but that does not mean the customer's legal rights end with it. Add a sentence such as \"This guarantee does not limit your rights under the law\", so that your own terms do not read as the limit in every case.",
          ],
        },
        {
          heading: "What the top guides leave out",
          paragraphs: [
            `On December 17, 2026 we read sixteen top-ranking articles and community posts in English and Japanese. In English, [Recomaze](${SRC.recomaze}) covers return and warranty pages for AI, [Chargeflow](${SRC.chargeflow}) maps refund terms to product feed fields, [WooCommerce](${SRC.woo}) shows how to find where practice has drifted from policy, and [17TRACK](${SRC.track}) separates voluntary returns from legal rights. The [U.S. Chamber of Commerce](${SRC.chamber}) also covers deposits and cancellations for service businesses. In Japanese, [freee](${SRC.freee}), [Square](${SRC.square}), [@SOHO](${SRC.atsoho}) and [Jicoo](${SRC.jicoo}) give detailed templates for restaurants and salons and explain the Consumer Contract Act.`,
            `The gap lies between the two groups. The AI guides are almost entirely about returns in online shops, with few examples for bookings or building work. The cancellation policy guides do not discuss how AI reads them. None sets out steps for building the page in WordPress. One [Shopify Community post](${SRC.shopifyCheck}) does give a seven-question check of AI answers, but for a shop's shipping, returns and payments. This guide covers those.`,
          ],
        },
        {
          heading: "Write sentences that keep their conditions",
          paragraphs: [
            "AI may lift only part of a page. If a condition sits in the next paragraph or in a footnote, it is lost from the lifted sentence. Put what is covered, the deadline, what the customer gets and the exception into one sentence, or two in a row.",
          ],
          table: {
            head: ["Common wording", "The problem", "Example rewrite"],
            rows: [
              ["100% money-back guarantee! *Conditions apply", "With no conditions, it reads as an unconditional refund", "Tell us within 7 days of your first lesson and we refund the joining fee and first month in full. Course materials are not included."],
              ["Please cancel as early as possible", "No deadline and no fee", "Cancel free until 6 pm two days before your booking. After that we charge 50% of the treatment price."],
              ["10-year peace-of-mind guarantee", "It does not say what is guaranteed", "We repair peeling paint free for 10 years from the completion date. Storm and earthquake damage is not covered."],
              ["No refunds under any circumstances", "It seems to refuse even when you are at fault", "We do not refund for a change of mind. If the fault is ours, we redo the work or refund it."],
              ["Returns within 14 days", "From the order date or from delivery?", "Contact us within 14 days, counting the delivery day as day 1. Items must be unused, and you pay the return postage."],
            ],
            caption: "These examples were written for this guide. They do not show typical amounts or periods.",
          },
          after: [
            "Sentences that stop at \"in principle\", \"in some cases\" or \"please ask\" help neither AI nor customers. Where something is decided case by case, say where to find the answer, for example \"free until the date written on your quote\".",
          ],
        },
        {
          heading: "Terms worth adding, by industry",
          table: {
            head: ["Industry", "Likely questions", "Facts to put on the page"],
            rows: [
              ["Hair and beauty", "What if I don't like the result? What if I'm late?", "Days allowed for a redo, which services it covers, how late means a shorter visit or a cancellation"],
              ["Restaurants", "Can we reduce the number of guests? What about table-only bookings?", "Deadline for changing numbers, set menus versus table-only bookings, hours when you answer"],
              ["Building and repairs", "What if I cancel after signing? What if it isn't fixed?", "What happens once materials are ordered, call-out and quote fees, what the guarantee covers and for how long"],
              ["Classes and schools", "If I leave midway, what about the fees I've paid?", "Notice deadline, how the remainder is calculated, pausing"],
              ["Agencies and B2B", "If we stop midway, how much do we owe?", "Payment by stage, number of revisions, how long you fix faults after delivery"],
              ["Online shops", "Can I return it once opened?", "Condition of the item, return postage, sale and made-to-order items, when the refund is paid"],
            ],
            caption: "The questions are examples. Replace them with ones you actually receive by phone and email. Some industries have legal rules not covered here.",
          },
        },
        {
          heading: "Basic rules in Japan, the US and the EU",
          paragraphs: [
            "Writing a term on your page does not make it valid. This is what we could confirm in official documents and regulation texts.",
          ],
          list: [
            `United States (advertising a refund guarantee): the Federal Trade Commission's guides say terms such as "Satisfaction Guarantee" and "Money Back Guarantee" should be used only if the full purchase price is refunded at the purchaser's request, and that material limitations or conditions should be disclosed clearly and prominently ([16 CFR 239.3](${SRC.ftc3})). A "lifetime" claim should say which life it refers to (the product's or the buyer's, for example) ([16 CFR 239.4](${SRC.ftc4})).`,
            `European Union (buying online): customers can generally withdraw within 14 days without giving a reason, with exceptions such as hotel bookings, concert tickets and goods made to order ([Your Europe: returns](${SRC.euReturns})). Goods carry a minimum 2-year legal guarantee, and a guarantee you offer yourself cannot exclude or reduce it ([Your Europe: guarantees](${SRC.euGuarantee})).`,
            `Japan (mail-order returns): if the seller states no return terms, a consumer can return goods within 8 days, counting the day of receipt, and pays the postage. If the seller does state terms, those apply. There is no statutory cooling-off period for mail order ([Kyushu Bureau of Economy, Trade and Industry](${SRC.meti}), Japanese). Saitama Prefecture explains that return terms are to be shown clearly on the final order screen ([Saitama Prefecture, February 26, 2026](${SRC.saitama}), Japanese), so a separate policy page is not enough.`,
            `Japan (cancellation fees): in consumer contracts, the part of a cancellation fee above the "average loss" is void, and businesses have a duty of effort to explain the outline of how the fee was set when a consumer asks ([Consumer Affairs Agency document, June 18, 2026](${SRC.caa}), Japanese). An interim report of September 10, 2026 leaves that rule as it is for now and points towards better explanation of fees ([Cabinet Office Consumer Commission material](${SRC.cao}), Japanese). It is not a change in the law.`,
          ],
          after: [
            "Door-to-door sales, long beauty or language-school contracts, accommodation and travel can have their own rules. They are outside this guide, so check with a professional or your local consumer authority if they apply to you.",
          ],
        },
        {
          heading: "Remove conflicts: list every place your terms appear",
          paragraphs: [
            `If your terms differ in two places, you cannot choose which one AI reads. The same happens with a chatbot on your own site. On February 14, 2024, the Civil Resolution Tribunal in British Columbia, Canada, decided a case in which Air Canada's chatbot described refund terms that differed from the airline's own web page. It found that the company is responsible for all the information on its website, whether it comes from a static page or a chatbot, and ordered it to pay a total of CAD 812.02 ([Moffatt v. Air Canada, 2024 BCCRT 149](${SRC.moffatt})). The decision is not about wrong answers from outside AI such as ChatGPT, but it is a good reason not to leave conflicts on your own site.`,
            "Open each of these places and write the deadline, amount and exceptions into a table, one row per place.",
          ],
          list: [
            "Terms of service, legal notices and the cancellation policy page",
            "Pricing page, service and product pages, booking or application form, final order screen",
            "FAQ, old announcements on the blog, pages for offers that have ended",
            "Booking confirmation emails, chatbot answers, notes your staff use on the phone",
            "PDF terms and brochures, Google Business Profile, your pages on booking sites and marketplaces",
          ],
          after: [
            "Choose one page as the correct version, and reduce the others to one key sentence plus a link to it. If bookings through a booking site have different terms, do not hide that: write \"Bookings made through a booking site follow that site's terms\". When you change the terms, say which bookings the new version applies to, and keep the old version on file.",
          ],
        },
        {
          heading: "An example terms page (HTML)",
          paragraphs: [
            "This is a fictional cleaning company. The first few sentences answer all three promises, and the table and exceptions follow. The amounts and periods are only examples; set yours from your actual losses and the work you do.",
          ],
          code: HTML_EN,
          after: [
            "Write the terms as text in the page, not only as an image or PDF. If you put them in a collapsible section, use your browser's \"View page source\" to check that the text is in the HTML before the section is opened.",
          ],
        },
        {
          heading: "Structured data: returns have a type; put cancellation fees in the text",
          list: [
            `Returns in an online shop can be described with MerchantReturnPolicy. Google recommends putting return information on a single page and adding it to your Organization markup; it does not need to be on every page. Giving only the URL of the returns page (merchantReturnLink) is one of the accepted options ([Google: merchant return policy structured data](${SRC.google})).`,
            "That documentation is about returning purchased products. Do not force booking cancellation fees or a building guarantee into the return policy type. State service terms in sentences and tables in the body.",
            "Questions and answers about your terms can be published as that page's own FAQ. Keep them the same as the text visitors see.",
          ],
          after: [
            "For a shop's structured data as a whole, see [AI search for online shops](/guide/online-shop-ai-search/).",
          ],
        },
        {
          heading: "Building the page in WordPress",
          list: [
            "Create one page with a descriptive URL such as /cancel-refund/. If your WooCommerce shop already has a refund policy page, edit that one instead of adding another.",
            "State the three promises at the top, use separate headings for cancellation, refund and guarantee, and build the fees with a Table block. Add the update date and the bookings it applies to.",
            "Put the key sentence on your pricing page, service pages and booking page, and link to this page. If you reuse the same sentence, make it a synced pattern in the block editor, so that one edit updates every place.",
            `Install Nurevo AEO (free) from [WordPress.org](${WP_ORG}). If your site type is Online shop, enter the URL of your return and refund policy page in the settings. It is published as the shop's MerchantReturnPolicy (a link to that page) and listed in llms.txt. The Local business and B2B types do not have this field.`,
            "In the Nurevo AEO panel in the sidebar of the terms page, enter questions and answers for that page, and place the Nurevo FAQ block set to \"This page's own questions\" (or the [nurevo_faq source=\"post\"] shortcode).",
            "On a local business or B2B site, use the code below if you want the terms page to have its own heading in llms.txt.",
            "Unpublish old pages, such as refund terms for an offer that has ended, or mark them as ended with the date. You can also leave a page out of llms.txt in its settings.",
          ],
          code: PHP_EN,
          after: [
            "Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working alongside it. For sites not built on WordPress, the [free check](/check) also shows your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "Cancellation, refund and guarantee have separate headings.",
            "The first two or three sentences alone give the deadlines and main exceptions.",
            "Deadlines give the day, the time and the day counting starts.",
            "Fees say what the percentage is a percentage of, and whether tax is included.",
            "What is not covered is in the same paragraph or table as what is.",
            "A change of mind and a fault on your side are treated separately.",
            "You can explain how the cancellation fee was set if someone asks.",
            "\"Full\", \"unconditional\" and \"lifetime\" appear only where you do exactly that.",
            "The pricing page, booking form, confirmation email and chatbot give the same terms.",
            "The update date and the date the terms start to apply are stated.",
          ],
        },
        {
          heading: "Check the AI answers",
          paragraphs: [
            "Once the page is live, ask ChatGPT, Perplexity and Google AI with your name in the question. Three questions are enough: \"What does (your business) charge if I cancel the day before?\", \"What isn't covered by (your business)'s refund guarantee?\" and \"How long is (your business)'s guarantee and what does it cover?\". Sort each answer into correct, condition missing, wrong or not found, and record the cited URL and the date.",
            "If a condition is missing, move the exception into the same sentence. If the answer is wrong, open the cited page and fix it; if it belongs to another site, ask its owner for a correction. If nothing was found, check that your pricing page links to the terms page and that you are not blocking crawlers. Answers vary each time, so after a fix ask again several times on different days.",
            "The monthly AI check in Nurevo AEO's Free and Standard plans asks Perplexity three questions built from your business type and area, and looks at whether your name or site appeared. It does not judge whether your terms were stated correctly, so check those by hand as above. For measuring how often you appear, see [How to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Should cancellation, refund and guarantee terms be on one page?", a: "For a small business, one page with separate headings is the easiest to maintain. If guarantees differ a lot between products, give them their own page and link the two. What matters is not maintaining the same term separately in two places." },
        { q: "Will strict terms count against us in AI answers?", a: "AI may list terms as a strength or weakness when it compares businesses. Hiding them does not help: if nothing is written, AI fills the gap from elsewhere or says it does not know. A practical approach is to add one sentence explaining a strict term and to say what you can offer instead, such as a free change of date." },
        { q: "What percentage should a cancellation fee be?", a: "This guide does not give a going rate. In Japan, for example, the part above the average loss is void in consumer contracts. Set the fee from the losses your own past cancellations caused, not by copying another business, and keep your calculation so you can explain it." },
        { q: "Can we write \"money-back guarantee\"?", a: "Yes, if the conditions are right next to it and you refund exactly as stated. Put what is covered, the deadline, what is not covered and the amount in one paragraph. For advertising in the US, the FTC's guides reserve the phrase for a refund of the full purchase price on request, so use different words for a partial refund." },
        { q: "What should we do if AI states the wrong refund terms?", a: "Open the source it cites. If it is an old page of yours, correct or unpublish it; if it is another site, ask the owner to correct it. If no source is given, publish the correct term in one clear sentence and ask again on another day. There is no way to correct an AI answer instantly." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data, llms.txt, a page's own FAQ, AI crawler settings, the AEO score and the monthly AI check are in the free plan. Standard (USD 20 a month) adds the always-current rule set, and Pro (from USD 99 a month) adds beta AI visibility measurement, currently on Perplexity. It does not write your refund or cancellation terms or judge whether they are lawful. [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "If our terms are in order, will AI always cite us?", a: "No. AI answers keep changing, and no tool can guarantee that you appear or are cited. What you can do is write the correct terms clearly, remove conflicts and keep checking the answers." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check (no sign-up) shows your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO sets up your terms page's FAQ and llms.txt for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI and Google of Google LLC. WordPress is a trademark of the WordPress Foundation. WooCommerce, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, ZeroRank, Recomaze, Chargeflow, 17TRACK, Shopify, freee, Square, @SOHO, Jicoo and Air Canada are trademarks or names of their respective owners. Nurevo is not affiliated with or endorsed by these companies and organisations. This guide is not legal advice.",
    },
  },
};
