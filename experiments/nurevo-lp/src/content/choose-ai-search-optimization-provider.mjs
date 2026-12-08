// Content page: for business owners (shops, clinics, offices, small B2B) who
// are about to hire someone for "AI search optimisation" (LLMO / AEO / GEO /
// AIO): the four kinds of provider, what the published price data says and
// how far it can be trusted, what Google itself says about hiring, ten
// questions to ask with good and worrying answers, promises to refuse, what
// to fix in the quote and contract (accounts, measurement definition, term,
// what remains after cancellation), how to check results yourself, WordPress
// access hygiene, and when not to outsource at all.
// Distinct from aeo-tools-comparison (tools), agency-aeo-estimate-work-hours
// (the agency writing a quote), agency-aeo-first-audit-proposal (the agency's
// proposal), agency-ai-search-manipulation-risks (the agency refusing tricks)
// and measure-ai-visibility (measurement in general): this page is the
// buyer's side.
//
// Written 2026-12-08 20時 (JST).
//
// Outside facts and where they were read:
// - Google "Do you need an SEO?" (en last updated 2026-06-05, ja 2026-06-10),
//   read 2026-11-15 for agency-aeo-first-audit-proposal (could not be
//   re-fetched today, permission timeout): "No one can guarantee a #1 ranking
//   on Google"; services include optimising for generative AI; asks whether
//   AEO/GEO advice matches Google's generative AI optimisation guidance and
//   whether the provider cites official documentation; interview questions on
//   results and timeframe, how success is measured, sharing all changes.
// - Google "guidance on using third-party SEO tools, services, and advice"
//   (English only), read 2026-11-15: Google does not evaluate third-party
//   services; predictions may not happen; a tool does not guarantee ranking
//   success; good advice labels opinions or cites official guidance.
// - Google "Optimizing your website for generative AI features" (2026-07,
//   read 2026-11-18 for google-ai-overviews-citations): AEO/GEO are still SEO
//   from Google's view; llms.txt ignored by Google Search; no special markup.
// - Search Engine Roundtable 41331 (2026-05-15), read 2026-11-21: Google's
//   spam policies documentation now states it applies to generative AI
//   responses in Google Search.
// - Search Console generative AI performance report available to all sites
//   as of 2026-08-31 (read 2026-11-10).
// - AI検索ドック (Stellagent) "公開料金95件" (checked 2026-10-06, updated
//   2026-11-08), read for agency-aeo-estimate-work-hours: monthly support 27
//   public prices, min 1万 / median 27.5万 / max 70万; one-off diagnosis 17,
//   median 15万 (1万〜90万); domestic measurement tools 10, median 39,900円;
//   minimum term among 27 monthly entries: 6 months 10, 3 months 1, 1 month 3,
//   not stated 13.
// - 課題解決プラットフォーム (0120.co.jp aio-37): PRIZMA survey 2026-07, 418
//   people at firms with 30+ employees outsourcing LLMO: over half 月30〜50万.
// - HubSpot "How much does AEO cost?" (updated 2026-09-08): audit/sprint from
//   about $3,000; ongoing about $9,000–$15,000+/mo; self-serve tools about
//   $29–$489/mo. HubSpot's own estimate.
// Top articles read 2026-12-08 (for the PR, not quoted): fyve (2026-11-23),
// uravation (07-13), souzoh (08-12), ITトレンド (11-20), jinrai osusume and
// hiyou (12-07 updated), renue (11-24); WebFX (05-06 / mod. 10-19), SEO.com
// (10-07), Stacker (WebFX syndication), Digitaloft (08-21), AlchemyLeads
// (12-03). stock-sun could not be fetched. Most are written by providers and
// list themselves; fee ranges are mostly unsourced.
// Not stated on purpose: legal conclusions on cooling-off for business
// contracts, a "market rate" of our own, provider names or rankings.
//
// Nurevo facts (terms, readme 0.9.2, LP): terms art. 3 no guarantee of
// display or ranking in any AI service; art. 5 cancel any time, effective at
// period end, no refund; art. 6 prohibits making AI read facts that differ
// from reality. Free 0 / Standard 3,000円 (USD 20) / Pro from 14,800円
// (USD 99) a month; Pro AI visibility measurement on Perplexity now (ChatGPT
// once configured); free AI check three unbranded questions a month on
// Perplexity. Settings export as JSON (keys, tokens, plan never included);
// after leaving Standard the plugin keeps running on the ruleset it shipped.
// Nurevo is a plugin, not an agency.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const TERMS = "https://nurevo.jp/terms";
const SRC = {
  hireEn: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
  hireJa: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=ja",
  thirdParty: "https://developers.google.com/search/docs/fundamentals/third-party-seo",
  optGuide: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  spamJa: "https://developers.google.com/search/docs/essentials/spam-policies?hl=ja",
  spam: "https://developers.google.com/search/docs/essentials/spam-policies",
  ser: "https://www.seroundtable.com/google-spam-policies-apply-ai-responses-41331.html",
  gscReportJa: "https://support.google.com/webmasters/answer/16984139?hl=ja",
  gscReportEn: "https://support.google.com/webmasters/answer/16984139?hl=en",
  stellagent: "https://stellagent.ai/ja/ai-search-dock/blog/ai-search-cost",
  kadai: "https://0120.co.jp/blog/aio-37/",
  hubspot: "https://blog.hubspot.com/marketing/how-much-does-aeo-cost",
};

export default {
  slug: "choose-ai-search-optimization-provider",
  targetQueries: [
    "LLMO対策 会社 選び方",
    "AI検索対策 外注 注意点 費用",
    "GEO対策 業者 契約 確認",
    "how to choose a GEO agency",
    "AEO agency questions to ask red flags",
    "AI search optimization agency contract",
  ],
  related: ["aeo-tools-comparison", "measure-ai-visibility", "agency-ai-search-manipulation-risks", "aeo-vs-seo-vs-geo", "llms-txt"],
  locales: {
    ja: {
      title: "AI検索対策の会社の選び方：契約前の質問10と断るべき約束 | Nurevo",
      description: "LLMO・AEO・GEOの支援を頼む前に。依頼先の4つの形、公開料金の集計、Googleが示す注意、契約前に聞く10の質問、見積書と契約書で決めること、成果を自分で確かめる方法。",
      h1: "AI検索対策（LLMO・AEO・GEO）の会社の選び方：契約前に聞く10の質問と、断るべき約束",
      lead: "AI検索対策の依頼先は、「何をして、どう測って、契約が終わったら何が残るか」を数字と文書で答えられるかで選びます。AIの回答は日や聞き方で変わるため、「ChatGPTに必ず出す」「◯位以内を保証」という約束は誰にもできません。Googleも、検索で一番上に載ることは誰にも保証できないと書いています。比べるときは料金の安さより、作業の中身・計測の定義・アカウントの名義・解約の条件をそろえて見るのが確実です。",
      intro: [
        "作成日：2026年12月8日（JST）。料金の集計とGoogleの文書は、出典に書いた日付で確かめた内容です。",
        "この記事は、店舗・医院・事務所・中小のBtoB企業など、AI検索対策を「頼む側」に向けています。ツールの比べ方は[AEOツールの比較と選び方](/guide/aeo-tools-comparison)、制作会社が見積もりを作る側の話は[AI検索対策の見積もりの作り方（制作会社向け）](/guide/agency-aeo-estimate-work-hours)にまとめています。",
        "検索で上位に出る「LLMO対策会社の選び方」の記事は、その多くが支援会社自身によって書かれ、自社を比較の最初に載せています。それ自体は悪いことではありませんが、料金の相場が出典なしで書かれていることも多いため、この記事では出典のある数字だけを使い、特定の会社を薦めません。Nurevo自身もWordPress用のプラグインを提供する立場なので、その点も含めて正直に書きます。",
      ],
      sections: [
        {
          heading: "依頼先は4つの形に分かれる",
          paragraphs: [
            "「AI検索対策をやります」という会社は、得意なことがかなり違います。まず相手がどの形かを知ると、聞くべきことが決まります。",
          ],
          table: {
            head: ["依頼先の形", "向いている人", "強み", "確かめたい点"],
            rows: [
              ["SEO会社がAI検索の支援を足した形", "すでに検索からの集客があり、記事やサイトの改善を続けたい", "検索の基本（クロール・索引・内容）がわかっている。GoogleのAI機能はSEOの延長", "AIの回答をどう測るか。SEOの作業に名前を付け替えただけになっていないか"],
              ["AI検索の専門をうたう支援会社", "AIでの見え方を定期的に測り、記事や外部の掲載まで頼みたい", "AIごとの計測や回答の分析に時間を割いている", "測り方（質問・回数・AIの種類）を開示するか。成果の保証や、AI向けの特殊なファイルだけを売っていないか"],
              ["ホームページの制作会社・保守会社", "サイトの土台（構造化データ、営業時間などの事実、表示速度）を直したい", "サイトの中を直接直せる。作業後もサイトを見続けてくれる", "AI検索の計測までするのか、サイトを直すだけか。範囲を分けて見積もってもらう"],
              ["ツール＋自分で（または今の制作会社と）", "月額の支援費を払う前に、まず土台と現状を知りたい", "安い。自分の手元に記録が残る", "ツールが何を測り、何を測らないか。直す作業は誰がするか"],
            ],
            caption: "Nurevo作成。どの形が良い・悪いではなく、目的と予算で選びます。",
          },
          after: [
            "店舗や小さな事務所なら、まず営業時間・料金・住所・対応できることがサイトとGoogleビジネスプロフィールで正しくそろっているかを直すのが先です。月額の支援を検討するのは、そのあとで構いません。",
          ],
        },
        {
          heading: "料金の目安：出典のある数字だけを見る",
          paragraphs: [
            "AI検索対策の料金には、公的な統計はありません。民間の集計と調査が示すのは、次のような幅です。集計の仕方がそれぞれ違うので、数字どうしをそのまま比べず、「この幅のどこに、なぜ当てはまるか」を見積もりで説明してもらう材料に使います。",
          ],
          table: {
            head: ["何の数字か", "値", "出典"],
            rows: [
              ["公開されている月額の支援の料金（27件）", "最安1万円・中央値27.5万円・最高70万円", "AI検索ドック（ステラジェント）の公開料金95件の集計、2026年11月8日更新"],
              ["1回の診断の料金（17件）", "中央値15万円（1万〜90万円）", "同上"],
              ["国内の計測ツール（10件）", "中央値 月39,900円", "同上"],
              ["LLMO対策を外注している企業（従業員30人以上）の担当者418人", "半数以上が月30万〜50万円と回答", "PRIZMA調査（2026年7月）、課題解決プラットフォームの記事"],
              ["米国の目安（HubSpotの見積もり）", "診断や短期の作業は約3,000ドルから、継続の支援は月9,000〜15,000ドル以上、ツールは月29〜489ドル程度", "HubSpot（2026年9月8日更新）"],
            ],
            caption: "いずれも民間の集計・調査で、すべての会社を網羅したものではありません。",
          },
          after: [
            "出典：[AI検索ドック 公開料金95件](" + SRC.stellagent + ")、[課題解決プラットフォーム](" + SRC.kadai + ")、[HubSpot](" + SRC.hubspot + ")。",
            "同じ集計では、月額の支援27件のうち最低契約期間を書いていないものが13件、6か月としていたものが10件でした。料金と同じくらい、期間と解約の条件を最初に確かめる必要があります。",
            "料金が安い・高いだけでは良し悪しは決まりません。月額1万円でも作業の中身と記録がはっきりしていれば十分なことがありますし、月50万円でも「何をしたか」が報告されなければ判断できません。",
          ],
        },
        {
          heading: "Googleが「SEOを頼むとき」に示している注意",
          paragraphs: [
            `Googleは、SEOの専門家に頼むかどうかを考える人向けのページを公開しています（[SEO の専門家が必要かどうか](${SRC.hireJa})、2026年6月更新、11月15日に確認）。そこでは「Google で一番上に掲載されることは誰にも保証できません」と書かれ、専門家が提供するサービスの例に生成AI向けの最適化が含まれています。あわせて、AEO・GEOについての助言がGoogleの生成AI向けの公式な案内と合っているか、公式の文書を根拠に示しているかを確かめるよう勧めています。面談では、成果とその時期、成功をどう測るか、行った変更をすべて共有してくれるかを聞くよう挙げています。`,
            `別のページ（[第三者のSEOツール・サービス・助言についての案内](${SRC.thirdParty})、英語）では、Googleは第三者のサービスを評価していないこと、予測どおりになるとは限らないこと、ツールを使っても順位は保証されないこと、良い助言は「データや経験にもとづく意見」なのか「公式の案内」なのかを区別して示すことが書かれています。`,
            `さらにGoogleは、生成AI向けの最適化の案内（[英語](${SRC.optGuide})、2026年7月更新）で、AEOやGEOもGoogleから見ればSEOであり、llms.txt はGoogle検索では使わず、AI向けの特別なマークアップも要らないと説明しています。「llms.txtを置けばGoogleのAIに出る」という提案は、少なくともGoogleについては根拠がありません（llms.txt自体の役割は[llms.txtの書き方](/guide/llms-txt)を参照）。`,
          ],
        },
        {
          heading: "契約前に聞く10の質問",
          paragraphs: [
            "面談や見積もりの段階で、次の10個を聞いてください。答えの良し悪しは、言葉のうまさではなく、具体的な数字・手順・文書で答えるかで判断します。",
          ],
          table: {
            head: ["質問", "安心できる答え", "注意したい答え"],
            rows: [
              ["1. 最初の1か月で何をしますか", "現状の診断の項目と、直す順番を書面で出す", "「お任せください」だけで、作業の名前が出てこない"],
              ["2. AIでの見え方をどう測りますか", "質問の一覧、使うAI、1つの質問を何回聞くか、頻度を決めて記録する", "毎回違う質問で、1回だけ聞いた画面の写しを成果として出す"],
              ["3. どのAIを対象にしますか", "ChatGPT・Perplexity・GoogleのAI機能など、対象と対象外をはっきり言う", "「すべてのAIに対応」と言うが、測っているのは一部だけ"],
              ["4. サイトの何を、誰が直しますか", "構造化データ、営業時間などの事実、よくある質問など、変更点を一覧で共有する", "変更内容を見せない。「独自の手法なので」と説明しない"],
              ["5. サイトの外で何をしますか", "Googleビジネスプロフィールや業界の掲載先の事実を正しくそろえる、など", "自作自演のおすすめ記事、口コミの依頼代行、AI向けの隠し文字"],
              ["6. 成果を保証しますか", "AIの回答は変動するので表示は保証しない。作業と記録を約束する", "「必ず出す」「◯位以内」「出なければ全額返金」を前面に出す"],
              ["7. アカウントは誰の名義ですか", "Search Console・GA4・Googleビジネスプロフィール・計測ツールはこちら（依頼主）の名義で、相手には権限を付与する", "相手の名義で作り、解約すると記録ごと渡してもらえない"],
              ["8. 最低契約期間と解約の条件は", "期間・解約の申し出の時期・違約金の有無が見積書に書いてある", "「契約書で」と言って見積もりに書かない。その場での即決を求める"],
              ["9. 解約したら何が残りますか", "直したサイト、記事、記録表、設定はこちらに残る", "解約すると構造化データや記事が消える仕組みを説明しない"],
              ["10. 同じ地域の同業も担当していますか", "担当の有無を伝え、利益が重なる場合の扱いを説明する", "答えない"],
            ],
            caption: "Nurevo作成。Googleの「SEO の専門家が必要かどうか」で挙げられた面談の質問（成果と時期、測り方、変更の共有）を、AI検索の依頼向けに広げています。",
          },
        },
        {
          heading: "断るべき約束とやり方",
          paragraphs: [
            "次のような提案は、その場で断るか、少なくとも根拠を文書で求めてください。",
          ],
          list: [
            "「ChatGPTに必ず出します」「AI検索で1位を保証」：AIの回答は日や聞き方で変わり、誰も保証できません。",
            "「llms.txtを置くだけ」で高額：Googleは使わないと明言しており、他のAIでも効果は公表されていません。",
            "AIにだけ見せる文章や隠し文字、AI向けの別ページ：Googleのスパムに関するポリシーは、Google検索の生成AIの回答にも当てはまると明記されました（[Search Engine Roundtable、2026年5月15日](" + SRC.ser + ")、[スパムに関するポリシー](" + SRC.spamJa + ")）。",
            "自社を1位にした「おすすめ◯選」を別サイトで量産する、口コミを代わりに書く：独立した情報源のように見せる手口で、見つかれば信用を失います。",
            "成果の報告が「AIの画面の写し1枚」：同じ質問を何回聞いて何回出たか、の記録でなければ、たまたま出た回を見せているだけかもしれません。",
            "「今日決めれば割引」：AI検索対策で、その日に決めなければならない理由はありません。",
          ],
          after: [
            "業者に頼む側がこうしたやり方を求めてしまうこともあります。制作会社や支援会社の立場からの考え方は[AI検索の不正な操作を頼まれたとき（制作会社向け）](/guide/agency-ai-search-manipulation-risks)にまとめています。",
          ],
        },
        {
          heading: "見積書と契約書で決めておくこと",
          paragraphs: [
            "口頭の説明は、担当者が変わると消えます。次の項目は見積書か契約書に書いてもらいます。",
          ],
          table: {
            head: ["項目", "書いておく内容"],
            rows: [
              ["作業の範囲", "初回診断・サイトの修正・記事・サイトの外の作業・報告を分け、それぞれの回数や本数"],
              ["成果物", "診断の報告書、変更した箇所の一覧、月次の記録表など、手元に残るもの"],
              ["計測の定義", "質問の一覧（例：20問）、対象のAI、1問を何回聞くか、頻度、「出た」とみなす基準（名前が出る／出典としてリンクされる）"],
              ["アカウントの名義", "Search Console、GA4、Googleビジネスプロフィール、計測ツール、WordPressの管理者は依頼主の名義。相手には必要な権限だけを付与"],
              ["期間と解約", "最低契約期間、解約の申し出の期限、違約金、解約後の引き継ぎの範囲"],
              ["保証しないこと", "AIでの表示や順位は保証しないこと、その代わりに約束する作業と記録"],
              ["再委託", "作業を別の会社に出すか、出す場合の範囲"],
              ["禁止すること", "隠し文字、事実と違う構造化データ、偽の口コミ、自作自演の記事をしないこと"],
            ],
          },
          after: [
            `参考までに、Nurevoの[利用規約](${TERMS})は、特定のAIサービスでの表示や上位化を保証しないこと（第3条）、いつでも解約でき請求期間の末日に効力が生じること（第5条）、実体と異なる情報をAIに意図的に読み取らせる行為の禁止（第6条）を定めています。依頼先の契約にも、同じくらい具体的な線が引かれているかを見てください。`,
          ],
        },
        {
          heading: "成果を自分で確かめる方法",
          paragraphs: [
            "報告を受け取るだけでなく、月に1回、依頼主の側でも確かめると、報告とのずれに早く気づけます。",
          ],
          list: [
            "質問を10〜20個決めて固定する（例：「◯◯市 歯医者 土曜 診療」）。店名を入れない質問を中心にする。",
            "ChatGPT・Perplexityなどで、同じ質問を日を変えて数回聞き、出た回数・出典として自社のURLが出たか・事実の誤りを表に記録する。",
            `GoogleのAI機能は、Search Consoleの生成AIのパフォーマンスのレポートで表示回数を見る（[ヘルプ](${SRC.gscReportJa})、2026年8月31日からすべてのサイトで利用可能）。`,
            "アクセス解析で、chatgpt.com や perplexity.ai からの流入と、その後の問い合わせを見る。",
            "業者の報告と自分の記録を並べ、質問・回数・AIがそろっているかを確かめる。",
          ],
          after: [
            "測り方の詳しい手順と記録表は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。AIの回答は毎回変わるので、1回の結果で一喜一憂せず、数か月の傾向で見ます。",
          ],
        },
        {
          heading: "WordPressのサイトなら：依頼の前後に自分でできること",
          paragraphs: [
            "サイトがWordPressなら、依頼の前に土台の状態を自分で確かめておくと、診断の見積もりが妥当かを判断しやすくなります。",
          ],
          list: [
            "[無料のAI読み取りチェック](/check)にURLを入れ、構造化データ・llms.txt・AI検索のクローラーが読めるかを確かめる（登録不要）。",
            "業者に管理画面を渡すときは、管理者を共有せず、相手専用のユーザーを作る。作業が終わったら権限を下げるか削除する。",
            "プラグインの追加やテーマの変更は、事前に連絡してもらう約束をする。作業前にバックアップを取る。",
            "構造化データを出すプラグインが重なっていないか（SEOプラグインとテーマの両方など）を、作業後にもう一度チェックする。",
          ],
          after: [
            `Nurevo AEO は、構造化データ・llms.txt・AIクローラーの設定をWordPressの中で整えるプラグインで、支援会社ではありません。Freeは0円、Standardは月3,000円、Proは月14,800円からで、ProのAIでの登場率の計測は現在 Perplexity が対象です（ChatGPTは設定され次第）。設定はJSONで書き出せ（鍵や契約の情報は含みません）、Standardをやめても、それまでのルールで出力は動き続けます。記事を書く・サイトの外の掲載を直すといった人の作業は含まないので、そこは今の制作会社や支援会社に頼む、という分け方もできます（[WordPress.orgから無料で入れる](${WP_ORG})）。`,
          ],
        },
        {
          heading: "外注しなくてよい場合、したほうがよい場合",
          table: {
            head: ["状況", "考え方"],
            rows: [
              ["営業時間・料金・住所がサイトと外部の掲載でずれている", "まず自分で直す。月額の支援より先にやること"],
              ["サイトがWordPressで、構造化データが入っていない", "プラグインと無料のチェックで土台を整え、そのうえで必要なら依頼"],
              ["記事を書く人手がない、比較や事例のページが足りない", "記事の作成を、本数と内容を決めて依頼する価値がある"],
              ["複数の店舗・地域・言語がある、競合の多い業種", "計測と改善を続ける支援を検討してよい。計測の定義を必ず契約に入れる"],
              ["社内に担当者がいて、時間だけが足りない", "診断だけを1回頼み、作業は社内で進める形もある"],
            ],
          },
        },
        {
          heading: "契約前のチェックリスト",
          list: [
            "依頼先の形（SEO会社・AI検索専門・制作会社・ツール）と、得意な作業がわかった",
            "料金の根拠を、作業の範囲と回数で説明してもらった",
            "AIでの見え方の測り方（質問・AI・回数・頻度・基準）が書面にある",
            "表示や順位の保証をしていない、または保証の根拠を文書で確かめた",
            "Search Console・GA4・Googleビジネスプロフィール・ツールは自社の名義",
            "最低契約期間・解約の申し出の期限・違約金が見積書にある",
            "解約後に残るもの（サイトの変更、記事、記録）が書いてある",
            "隠し文字・偽の口コミ・自作自演の記事をしないと約束している",
            "WordPressの管理者を共有せず、専用のユーザーで渡す準備がある",
            "自分でも月1回、同じ質問で記録をつける段取りができた",
          ],
        },
      ],
      faqs: [
        { q: "LLMO対策・AEO・GEO・AIOは別のサービスですか？", a: "呼び方の違いで、中身は大きく重なります。どの名前で売られていても、作業の範囲と測り方で比べてください。用語の違いは「AEO・GEO・SEOの違い」の記事にまとめています。" },
        { q: "月額の相場はいくらですか？", a: "公的な統計はありません。民間の集計では、公開されている月額の支援27件の中央値が27.5万円（最安1万円・最高70万円）、外注している企業の担当者への調査では半数以上が月30万〜50万円でした。幅が大きいので、作業の範囲で説明してもらうことが大切です。" },
        { q: "成果報酬型なら安心ですか？", a: "何を成果とするかの定義次第です。どの質問を、どのAIに、何回聞いて、何を「出た」とみなすかを先に決めないと、たまたま出た回で請求されることがあります。" },
        { q: "どのくらいで効果が出ますか？", a: "決まった期間はありません。検索エンジンがページを読み直す時期や、AIの回答に反映される時期は各社が決め、回答も日々変わります。事実の誤りを直すことは比較的早く確かめやすく、記事の追加は数か月の傾向で見ます。" },
        { q: "SEO会社とAI検索専門の会社、どちらに頼むべきですか？", a: "Googleは、AEOやGEOもSEOの一部と説明しています。すでに頼んでいるSEO会社があれば、AIでの見え方の測り方を追加できるかを先に聞くのが近道です。測り方を開示しない会社は、名前に関係なく避けます。" },
        { q: "llms.txtを作るだけの提案は意味がありますか？", a: "Google検索は llms.txt を使わないと明言しています。ほかのAIでも効果は公表されていません。作ること自体は悪くありませんが、それだけに高い費用を払う理由は弱いです。" },
        { q: "Nurevoは代わりに対策をしてくれる会社ですか？", a: "いいえ。Nurevo AEO はWordPressのプラグインで、構造化データ・llms.txt・AIクローラーの設定を整え、ProではPerplexityでの登場率を測ります。記事の作成やサイトの外の作業は含みません。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "頼む前に、いまの状態を無料で確かめる",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AI検索のクローラーが読めるかがわかります。見積もりを比べる前の基準として使えます。WordPressなら、Nurevo AEO で足りない部分を無料で整えられます。",
        label: "AIの読み取りを無料でチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで Nurevo AEO を入れる", href: WP_ORG },
      },
      footnote: "Google、Search Console、Googleビジネスプロフィール、GA4、ChatGPT、OpenAI、Perplexity、HubSpot、WordPress および各製品名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。",
    },
    en: {
      title: "How to Choose an AI Search (GEO/AEO) Agency: 10 Questions | Nurevo",
      description: "Before hiring GEO/AEO help: four kinds of provider, published prices, what Google says, ten questions to ask, contract terms, and checking results yourself.",
      h1: "How to choose an AI search optimisation (GEO / AEO / LLMO) provider: 10 questions to ask and promises to refuse",
      lead: "Choose an AI search provider by whether it can answer three things in numbers and in writing: what it will do, how it will measure, and what you keep when the contract ends. AI answers change by day and by wording, so nobody can promise that you will \"always appear in ChatGPT\" or rank in a given position, and Google itself says no one can guarantee a #1 ranking. When you compare offers, line up the scope of work, the measurement definition, account ownership and cancellation terms rather than the price alone.",
      intro: [
        "Written 8 December 2026 (JST). The price data and Google's pages are as checked on the dates given in the sources.",
        "This guide is for the buyer: shops, clinics, professional offices and small B2B companies about to hire help. For comparing tools, see [AEO tools compared](/guide/aeo-tools-comparison); for the agency writing the quote, see [how agencies estimate AI search work](/guide/agency-aeo-estimate-work-hours).",
        "Most of the top-ranking \"how to choose a GEO agency\" articles are written by agencies that put themselves first on the list, and many give price ranges with no source. That is not wrong in itself, but this guide uses only numbers with a source and recommends no particular company. Nurevo makes a WordPress plugin, so we say plainly where that fits and where it does not.",
      ],
      sections: [
        {
          heading: "Providers come in four kinds",
          paragraphs: [
            "Companies that say they \"do AI search optimisation\" are good at quite different things. Knowing which kind you are talking to tells you what to ask.",
          ],
          table: {
            head: ["Kind of provider", "Suits you if", "Strengths", "What to check"],
            rows: [
              ["An SEO agency that added AI search", "You already get search traffic and want ongoing content and site work", "Understands crawling, indexing and content; Google treats its AI features as part of SEO", "How it measures AI answers, and whether it is the same SEO work with a new label"],
              ["A specialist AI search (GEO/AEO) agency", "You want AI visibility measured regularly, plus content and off-site work", "Spends its time on per-engine measurement and answer analysis", "Whether it discloses its method (questions, runs, engines), and whether it sells guarantees or just a special AI file"],
              ["Your web design or WordPress care company", "You need the foundation fixed: structured data, hours and prices, speed", "Can change the site directly and keeps looking after it", "Whether it measures AI answers or only fixes the site; get the two quoted separately"],
              ["A tool plus yourself (or your current web company)", "You want to know where you stand before paying a monthly retainer", "Cheap, and the records stay with you", "What the tool measures and what it does not, and who does the fixes"],
            ],
            caption: "Made by Nurevo. None is better in general; choose by goal and budget.",
          },
          after: [
            "For a shop or a small office, the first job is making sure hours, prices, address and services are correct and consistent on the website and the Google Business Profile. A monthly retainer can wait until that is done.",
          ],
        },
        {
          heading: "What it costs: only numbers with a source",
          paragraphs: [
            "There are no official statistics on AI search optimisation fees. Private tallies and surveys show these ranges. Each counts differently, so do not compare them directly; use them to ask the provider where its quote sits in the range and why.",
          ],
          table: {
            head: ["What was counted", "Value", "Source"],
            rows: [
              ["Published monthly support prices in Japan (27)", "Lowest 10,000 JPY, median 275,000 JPY, highest 700,000 JPY", "AI Search Dock (Stellagent) tally of 95 published prices, updated 8 Nov 2026"],
              ["One-off diagnosis (17)", "Median 150,000 JPY (10,000–900,000 JPY)", "Same"],
              ["Japanese measurement tools (10)", "Median 39,900 JPY a month", "Same"],
              ["418 staff at Japanese firms (30+ employees) outsourcing LLMO", "Over half answered 300,000–500,000 JPY a month", "PRIZMA survey (July 2026), via 課題解決プラットフォーム"],
              ["US guide (HubSpot's own estimate)", "Audits or sprints from about USD 3,000; ongoing programs about USD 9,000–15,000+ a month; self-serve tools about USD 29–489 a month", "HubSpot (updated 8 Sep 2026)"],
            ],
            caption: "All are private tallies or surveys and do not cover every provider.",
          },
          after: [
            "Sources: [AI Search Dock, 95 published prices](" + SRC.stellagent + ") (Japanese), [課題解決プラットフォーム](" + SRC.kadai + ") (Japanese), [HubSpot](" + SRC.hubspot + ").",
            "In the same tally, 13 of the 27 monthly offers did not state a minimum term and 10 set it at six months. Check the term and the exit conditions as early as the price.",
            "Price alone does not tell you quality. A cheap plan can be enough if the work and records are clear; an expensive one cannot be judged if it never reports what was done.",
          ],
        },
        {
          heading: "What Google says about hiring help",
          paragraphs: [
            `Google publishes a page for people deciding whether to hire an SEO ([Do you need an SEO?](${SRC.hireEn}), updated June 2026, checked 15 November). It says \"No one can guarantee a #1 ranking on Google\", lists optimising for generative AI among the services an SEO may offer, and suggests checking whether advice about AEO or GEO matches Google's own guidance on generative AI and whether the provider points to official documentation. For the interview it suggests asking about expected results and timeframe, how success is measured, and whether every change and its reasoning will be shared.`,
            `A second page ([guidance on third-party SEO tools, services and advice](${SRC.thirdParty})) says Google does not evaluate third-party services, that predictions may not come true, that using a tool does not guarantee ranking success, and that good advice makes clear whether a claim is an opinion based on data or experience or comes from official guidance.`,
            `In its guide to optimising for generative AI features ([Google](${SRC.optGuide}), updated July 2026), Google also explains that, from its point of view, AEO and GEO are still SEO, that Google Search does not use llms.txt, and that no special AI markup is needed. A pitch that says \"add llms.txt and you will appear in Google's AI\" has no basis for Google at least (for what llms.txt is for, see [how to write llms.txt](/guide/llms-txt)).`,
          ],
        },
        {
          heading: "Ten questions to ask before you sign",
          paragraphs: [
            "Ask these in the first meeting or with the quote. Judge the answers by whether they come with numbers, steps and documents, not by how polished they sound.",
          ],
          table: {
            head: ["Question", "Reassuring answer", "Worrying answer"],
            rows: [
              ["1. What will you do in the first month?", "A written list of what the audit covers and the order of fixes", "\"Leave it to us\" with no named tasks"],
              ["2. How will you measure AI visibility?", "A fixed question set, named engines, how many runs per question, how often, all recorded", "A screenshot of one run of a different question each month"],
              ["3. Which AI engines are in scope?", "Names which are in and which are out, such as ChatGPT, Perplexity, Google's AI features", "\"All AI\", while only one is actually measured"],
              ["4. What on the site will you change, and who does it?", "A shared list of changes: structured data, hours and prices, FAQs", "Will not show changes because the method is \"proprietary\""],
              ["5. What will you do off the site?", "Correcting facts on the Business Profile and industry listings", "Self-written \"best of\" lists, review writing, hidden text for AI"],
              ["6. Do you guarantee results?", "No guarantee of appearing, because AI answers vary; a promise of work and records instead", "\"Guaranteed to appear\", \"top three\", \"money back if not\" as the headline"],
              ["7. Whose name are the accounts in?", "Search Console, GA4, Business Profile and tools in your name, with access granted to them", "Accounts in their name, records not handed over on exit"],
              ["8. What is the minimum term and how do I cancel?", "Term, notice period and any fee written on the quote", "\"It's in the contract\", or pressure to sign today"],
              ["9. What stays with me if I cancel?", "The site changes, content, records and settings stay with you", "Does not explain that structured data or content will disappear"],
              ["10. Do you work for competitors in my area?", "Says whether it does and how conflicts are handled", "Will not answer"],
            ],
            caption: "Made by Nurevo, extending the interview questions in Google's \"Do you need an SEO?\" (results and timeframe, measurement, sharing changes) to AI search work.",
          },
        },
        {
          heading: "Promises and tactics to refuse",
          paragraphs: [
            "Turn these down on the spot, or at least ask for the evidence in writing.",
          ],
          list: [
            "\"We guarantee you will appear in ChatGPT\" or \"number one in AI search\": AI answers change by day and wording, and nobody can guarantee them.",
            "A high fee for \"just adding llms.txt\": Google says it does not use the file and other engines have not published any effect.",
            "Text shown only to AI, hidden text, or separate pages for AI: Google's spam policies documentation now states that it applies to generative AI responses in Google Search ([Search Engine Roundtable, 15 May 2026](" + SRC.ser + "), [spam policies](" + SRC.spam + ")).",
            "Mass-producing \"top ten\" lists that rank you first on other sites, or writing reviews for you: it poses as independent sources, and trust is lost when it is found.",
            "Reports that are a single screenshot of an AI answer: without a record of how many times the same question was asked and how often you appeared, it may just be the lucky run.",
            "\"Sign today for a discount\": nothing in AI search requires a same-day decision.",
          ],
          after: [
            "Sometimes it is the client who asks for these tactics. The provider's side of that conversation is in [when a client asks you to game AI search](/guide/agency-ai-search-manipulation-risks).",
          ],
        },
        {
          heading: "What to put in the quote and the contract",
          paragraphs: [
            "Verbal explanations disappear when the account manager changes. Get these in the quote or contract.",
          ],
          table: {
            head: ["Item", "What to write down"],
            rows: [
              ["Scope", "Audit, site fixes, content, off-site work and reporting listed separately, with counts"],
              ["Deliverables", "Audit report, list of changes made, monthly record sheet: things you keep"],
              ["Measurement definition", "The question set (for example 20 questions), engines, runs per question, frequency, and what counts as appearing (named, or linked as a source)"],
              ["Account ownership", "Search Console, GA4, Business Profile, tools and the WordPress administrator in your name; the provider gets only the access it needs"],
              ["Term and exit", "Minimum term, notice deadline, any fee, and what handover is included"],
              ["What is not guaranteed", "No guarantee of display or ranking in AI, and the work and records promised instead"],
              ["Subcontracting", "Whether work is passed to another company, and which parts"],
              ["Prohibited tactics", "No hidden text, no structured data that differs from the facts, no fake reviews, no self-written \"independent\" articles"],
            ],
          },
          after: [
            `For reference, Nurevo's own [terms](${TERMS}) state that it does not guarantee display or ranking in any AI service (article 3), that paid plans can be cancelled at any time with effect at the end of the billing period (article 5), and that deliberately making AI read information that differs from reality is prohibited (article 6). Check whether your provider's contract draws lines that are just as specific.`,
          ],
        },
        {
          heading: "How to check the results yourself",
          paragraphs: [
            "Do not rely on the report alone. A monthly check on your side shows quickly whether it matches reality.",
          ],
          list: [
            "Fix 10 to 20 questions (for example \"Saturday dentist in [your town]\"), mostly without your business name.",
            "Ask each in ChatGPT, Perplexity and others several times on different days, and record how often you appear, whether your URL is cited, and any wrong facts.",
            `For Google's AI features, see impressions in Search Console's generative AI performance report ([help](${SRC.gscReportEn}); available to all sites since 31 August 2026).`,
            "In your analytics, look at visits from chatgpt.com and perplexity.ai and the enquiries that follow.",
            "Put the provider's report next to your own record and check that the questions, runs and engines match.",
          ],
          after: [
            "Detailed steps and a record sheet are in [how to measure AI visibility](/guide/measure-ai-visibility). AI answers change every time, so judge the trend over months, not a single result.",
          ],
        },
        {
          heading: "If your site runs on WordPress: before and after you hire",
          paragraphs: [
            "On WordPress, checking the foundation yourself first makes it easier to judge whether a quote for an audit is reasonable.",
          ],
          list: [
            "Run the [free AI readability check](/check) on your URL to see whether structured data, llms.txt and AI search crawlers are in order (no sign-up).",
            "Do not share your administrator login. Create a separate user for the provider, and lower or remove its role when the work ends.",
            "Agree that new plugins or theme changes are announced first, and take a backup before work starts.",
            "After the work, check again that two plugins (for example an SEO plugin and the theme) are not both publishing structured data.",
          ],
          after: [
            `Nurevo AEO is a WordPress plugin that sets up structured data, llms.txt and AI crawler settings inside WordPress; it is not an agency. Free costs nothing, Standard is USD 20 a month and Pro starts at USD 99 a month; Pro's AI visibility measurement currently covers Perplexity (ChatGPT once configured). Settings can be exported as JSON (keys and plan details are never included), and if you leave Standard the output keeps running on the rules it already had. It does not include human work such as writing content or fixing off-site listings, so one sensible split is to keep that with your web company or agency ([install free from WordPress.org](${WP_ORG})).`,
          ],
        },
        {
          heading: "When not to outsource, and when to",
          table: {
            head: ["Situation", "What to do"],
            rows: [
              ["Hours, prices or address differ between your site and outside listings", "Fix it yourself first, before any retainer"],
              ["WordPress site with no structured data", "Set up the foundation with a plugin and the free check, then hire if needed"],
              ["No one to write content; missing comparison or case-study pages", "Worth hiring for content, with the number and subject of pages agreed"],
              ["Several locations, regions or languages, or a crowded category", "An ongoing measurement and improvement service can make sense; put the measurement definition in the contract"],
              ["You have someone in-house who lacks only time", "Buy a one-off audit and do the work in-house"],
            ],
          },
        },
        {
          heading: "Checklist before you sign",
          list: [
            "You know which kind of provider it is and what it is good at",
            "The price is explained by scope and counts of work",
            "The measurement method (questions, engines, runs, frequency, criteria) is in writing",
            "No guarantee of display or ranking, or the basis for one is documented",
            "Search Console, GA4, Business Profile and tools are in your name",
            "Minimum term, notice deadline and any fee are on the quote",
            "What stays with you after cancelling (site changes, content, records) is written down",
            "The provider commits to no hidden text, fake reviews or self-written \"independent\" articles",
            "You are ready to give WordPress access through a separate user, not the admin login",
            "You have set up your own monthly record with the same questions",
          ],
        },
      ],
      faqs: [
        { q: "Are LLMO, AEO, GEO and AIO different services?", a: "They are different names for largely overlapping work. Whatever the label, compare offers by scope and measurement method. The terms are explained in our guide to AEO vs GEO vs SEO." },
        { q: "What does it usually cost per month?", a: "There are no official statistics. A tally of 27 published monthly offers in Japan had a median of 275,000 JPY (from 10,000 to 700,000 JPY), and HubSpot estimates ongoing US programs at about USD 9,000–15,000+ a month. The spread is wide, so ask for the price to be explained by scope." },
        { q: "Is pay-for-results safer?", a: "It depends on how a result is defined. Unless the questions, engines, number of runs and what counts as appearing are agreed first, you may be billed for a lucky run." },
        { q: "How long until it works?", a: "There is no fixed time. Each company decides when pages are re-read and when answers change, and answers vary daily. Fixing wrong facts is relatively quick to verify; new content is judged on the trend over months." },
        { q: "Should I hire an SEO agency or an AI search specialist?", a: "Google describes AEO and GEO as part of SEO. If you already have an SEO agency, first ask whether it can add AI visibility measurement. Avoid any provider, whatever its name, that will not disclose how it measures." },
        { q: "Is a proposal that only adds llms.txt worth it?", a: "Google says Google Search does not use llms.txt, and other engines have not published an effect. Having one does no harm, but it is a weak reason to pay a high fee." },
        { q: "Is Nurevo an agency that does this for me?", a: "No. Nurevo AEO is a WordPress plugin that sets up structured data, llms.txt and AI crawler settings, and on Pro measures appearance on Perplexity. It does not include writing content or off-site work." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before you hire, check where you stand for free",
        body: "A free check with no sign-up shows whether structured data, llms.txt and AI search crawlers are in order, a baseline for comparing quotes. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Search Console, Google Business Profile, GA4, ChatGPT, OpenAI, Perplexity, HubSpot, WordPress and their product names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
