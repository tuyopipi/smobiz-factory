// Content page (industry): AI search (AEO) for 外壁塗装・屋根塗装会社 (exterior and
// roof painting contractors). Angle: the facts a homeowner settles before
// signing a repaint - which 建設業許可 the company holds (塗装工事業・防水工事業・
// 屋根工事業 are separate types; contracts under 500万円 incl. tax are 軽微な工事),
// a quote split into items (scaffolding, washing, 下地補修, coats, paint product
// names), warranties split into 工事保証 / メーカー保証 / リフォーム瑕疵保険, and
// how a legitimate company writes about 訪問販売・点検商法 and 「保険金で直せる」
// solicitation so that AI can tell it apart from the patterns the 国民生活センター
// warns about. Separate from demolition-contractor-ai-search (demolition),
// emergency-home-repair-ai-search (urgent repairs), pricing-page-ai-search (price
// pages in general) and open PR #79 home-builder-renovation-ai-search (builders
// and general renovation).
//
// Written 2026-12-10 11時 (JST).
//
// Nurevo facts (plugin source): wizard "Professional services" (ja: 専門サービス)
// sets ProfessionalService; the "Business type (schema.org type)" setting is a
// text field and accepts any schema.org type name (e.g. HousePainter). Services
// up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion Unit.
// Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-10 unless noted):
// - 福岡県「建設業の許可が必要な工事について」(updated 2025-10-30): 請負額に消費税を
//   含む; 建築一式以外は1件500万円未満が軽微な工事; 29業種 incl. 塗装工事業（塗装・
//   溶射・路面標示）, 防水工事業（シーリング等）, 屋根工事業（屋根ふき）; 知事許可 /
//   大臣許可 (2つ以上の都道府県に営業所). 有効期間 not on page → not stated.
// - 関東地方整備局「建設業の許可について」: 軽微な建設工事のみ除き許可が必要.
// - 国民生活センター「訪問販売によるリフォーム工事・点検商法」(updated 2026-07-31,
//   counts as of 2026-05-31): 訪問販売によるリフォーム工事 (屋根・壁・増改築・塗装・
//   内装) 2023 11,879 / 2024 9,839 / 2025 5,544; 点検商法 2023 12,550 / 2024
//   19,249 / 2025 19,696. Cases: roof "浮き上がっている" "今日なら割り引く".
// - 国民生活センター 2021-09-02: 「保険金が使える」住宅修理 — 相談が急増; case with
//   40% fee; advice: 安易に契約しない, 請求は加入者自身でできる, うその理由で請求しない,
//   消費生活センター (188). 2018-09-06: 2017年度 1,177件, 60歳以上 75%.
// - 国交省 リフォームかし保険: 検査と保証がセット; 建築士の第三者検査員の現場検査;
//   事業者は保険法人へ事業者登録; 倒産時は発注者に保険金. Search: 住宅瑕疵担保責任
//   保険協会 登録事業者等検索サイト (kashihoken.or.jp).
// - 大阪府 FAQ recid=220 (verified for emergency-home-repair-ai-search): 訪問販売は
//   法定書面を受け取ってから8日以内ならクーリング・オフ.
// - 環境省 石綿事前調査結果の報告 (read 2026-12-07 for demolition article):
//   改造・補修 100万円以上 is reported; 神奈川県: qualified survey from 2023-10-01.
// - Google HousePainter reference (Gmail markup docs) confirms the type exists.
// Top articles (see PR): uravation (2026-08-31), assist-all 外壁塗装店
// (2026-01-30), fyve (2026-11-23), assist-all 修繕工事 (2026-01-30) / BizIQ
// (2026-06-19), ServiceTitan (2025-03-16), Texta (2025-03), RYNO (2025-12-18),
// Codedesign (undated). firstsales returned an unrelated page.
// Not stated (not verified): paint durability years by grade, market price per
// tsubo, municipal subsidy amounts, 許可の有効期間, 消費者庁 特商法ガイド wording.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  fukuoka: "https://www.pref.fukuoka.lg.jp/contents/kensetugyoukyokagaiyou.html",
  ktr: "https://www.ktr.mlit.go.jp/kensan/index00000003.html",
  kokusenReform: "https://www.kokusen.go.jp/soudan_topics/data/reformtenken.html",
  kokusenInsurance: "https://www.kokusen.go.jp/news/data/n-20210902_2.html",
  kokusenInsurance2018: "https://www.kokusen.go.jp/news/data/n-20180906_1.html",
  mlitKashi: "https://www.mlit.go.jp/jutakukentiku/jutaku-kentiku.files/kashitanpocorner/consumer/reform_insurance.html",
  mlitSearch: "https://www.mlit.go.jp/jutakukentiku/jutaku-kentiku.files/kashitanpocorner/consumer/reform_business_search.html",
  osaka: "https://www.pref.osaka.lg.jp/annai/qa/detail.php?recid=220",
  envAsbestos: "https://www.env.go.jp/air/asbestos/post_87.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  housePainter: "https://schema.org/HousePainter",
  service: "https://schema.org/Service",
  uravation: "https://uravation.com/llmo/gaiheki-tosou-llmo-taisaku/",
  assistAll: "https://assist-all.co.jp/note/?p=4320",
  fyve: "https://fyve.co.jp/web/blog/painting-reform-ai-search",
  biziq: "https://biziq.com/blog/seo-for-painting-contractors-in-2026-the-definitive-guide-to-winning-local-leads-and-ai-search/",
  servicetitan: "https://www.servicetitan.com/blog/seo-for-painters",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/home-improvement-interior-and-renovation/exterior-painting",
  codedesign: "https://codedesign.org/painting-drywall-plumbing-and-cleaning-services-chatgpt-and-gemini-how-appear-reference/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HousePainter",
      "@id": "https://example.jp/#organization",
      "name": "例塗装株式会社（例）",
      "description": "◯◯市の外壁塗装・屋根塗装の会社です。建設業許可（塗装工事業・防水工事業、◯◯県知事許可 第◯◯号）。戸建住宅とアパートの外壁・屋根の塗り替え、シーリングの打ち替えを自社の職人が施工します。訪問による営業はしていません。リフォーム瑕疵保険の登録事業者です。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Sa 09:00-18:00",
      "areaServed": ["◯◯市", "◯◯町"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "戸建住宅の外壁塗装（2階建・外壁面積120㎡まで・シリコン系塗料・3回塗り）",
      "serviceType": "外壁塗装",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "1100000",
        "priceCurrency": "JPY",
        "description": "当社の工事費の例（税込）。足場と飛散防止ネット、高圧洗浄、ひび割れの補修、下塗り1回・中塗り1回・上塗り1回（塗料の製品名は見積書に記載）、付帯部の塗装を含みます。シーリングの打ち替え、屋根、下地の大きな補修は別です。現地調査のうえ見積書を出します。工事保証は外壁5年（保証書の範囲と条件による）。"
      }
    },
    {
      "@type": "Service",
      "name": "外壁のシーリング打ち替え（目地のみ・足場を外壁塗装と共用）",
      "serviceType": "シーリング工事",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "1650",
        "priceCurrency": "JPY",
        "description": "1メートルあたりの当社の費用の例（税込、撤去と打ち替え）。長さは現地で測り、見積書に書きます。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HousePainter",
      "@id": "https://example.com/#organization",
      "name": "Example Painting Co.",
      "description": "Exterior and roof painting contractor in Example City. Licensed for painting and waterproofing work (state licence no. 0000). Repaints of houses and small apartment buildings and joint sealant replacement, done by our own crew. We do not sell door to door. Registered for third-party defect insurance on renovation work.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Sa 09:00-18:00",
      "areaServed": ["Example City", "Example County"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "House exterior repaint (two storeys, up to 120 m² of wall, silicone-based paint, three coats)",
      "serviceType": "Exterior painting",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "7500",
        "priceCurrency": "USD",
        "description": "Example of our price. Includes scaffolding and mesh, pressure washing, crack repair, one primer coat, one middle coat and one top coat (paint product names on the quote) and trim. Sealant replacement, the roof and major substrate repair are extra. Written quote after a site visit. Workmanship warranty: 5 years on walls, within the terms of the warranty document."
      }
    },
    {
      "@type": "Service",
      "name": "Joint sealant replacement (joints only, scaffolding shared with a repaint)",
      "serviceType": "Sealant work",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "11",
        "priceCurrency": "USD",
        "description": "Example of our price per metre (removal and new sealant). We measure the length on site and put it on the quote."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 許可、見積もりの項目、塗料、保証、営業の方針のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 外壁塗装の許可・見積もり・保証';
    $lines[] = '';
    $lines[] = '- [建設業許可の業種と番号](https://example.jp/license/)';
    $lines[] = '- [見積もりの項目と、追加になる条件](https://example.jp/price/)';
    $lines[] = '- [使う塗料の製品名と塗り回数](https://example.jp/paint/)';
    $lines[] = '- [保証の種類・期間・対象外](https://example.jp/warranty/)';
    $lines[] = '- [営業の方針：訪問営業と保険金の申請について](https://example.jp/policy/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the licence, quote, paint, warranty and sales policy pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Painting: licence, quotes and warranties';
    $lines[] = '';
    $lines[] = '- [Licence types and numbers](https://example.com/license/)';
    $lines[] = '- [Quote items and what costs extra](https://example.com/price/)';
    $lines[] = '- [Paint products and number of coats](https://example.com/paint/)';
    $lines[] = '- [Warranties: types, length and exclusions](https://example.com/warranty/)';
    $lines[] = '- [Sales policy: door-to-door visits and insurance claims](https://example.com/policy/)';
    return $lines;
});`;

export default {
  slug: "exterior-painting-contractor-ai-search",
  targetQueries: [
    "外壁塗装 AI検索対策",
    "外壁塗装 LLMO",
    "外壁塗装 業者 ChatGPT",
    "painting contractor AI search optimization",
    "house painter ChatGPT visibility",
    "exterior painting company schema HousePainter",
  ],
  related: ["demolition-contractor-ai-search", "emergency-home-repair-ai-search", "pricing-page-ai-search", "agency-reviews-testimonials-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "外壁塗装会社のAI検索対策：許可・見積もり・保証をAIに | Nurevo",
      description: "外壁塗装・屋根塗装の会社のAI検索対策。塗装工事業の許可、項目に分けた見積もりと塗料の製品名、工事保証と瑕疵保険の違い、訪問営業と保険金の勧誘への方針を、構造化データとWordPressの手順つきで。",
      h1: "外壁塗装会社のAI検索対策：許可・見積もりの内訳・保証・営業の方針をAIに正しく読ませる手順",
      lead: "外壁塗装・屋根塗装の会社のAI検索対策（AEO）でいちばん大事なのは、「どの建設業許可を持ち、見積もりには何が何回分入っていて、保証は誰が何年・何を対象にし、訪問営業や保険金の勧誘をするのかしないのか」を、会社のページに条件つきで書くことです。AIに「外壁塗装はどこに頼めばいい？悪い業者の見分け方は？」と聞く人は、会社の紹介文よりも、安心して頼めるかと総額がいくらかを知りたがっています。国民生活センターが注意を呼びかけている手口と、あなたの会社のやり方が違うことを事実で示し、同じ事実を構造化データとllms.txtでも出せば、AIが会社の情報を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月10日（JST）。国土交通省・国民生活センター・都道府県の公式のページと、本文で取り上げた上位の記事は、リンク先で2026年12月10日に確認しました（石綿の報告の対象は2026年12月7日に環境省のページで確認）。許可や助成の制度、届出の窓口は自治体によって違うので、営業する地域の都道府県・市区町村のページで必ず確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが会社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。",
      ],
      sections: [
        {
          heading: "外壁塗装を頼む人がAIに聞くこと：契約の前に決める6つの事実",
          paragraphs: [
            "外壁塗装は何年かに一度の買い物で、金額は大きく、出来の良し悪しは数年たたないとわかりません。そのため、AIへの質問は「どこに頼めば失敗しないか」と「この見積もりは妥当か」に集まります。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["頼んでいい会社か", "「外壁塗装の業者に許可は必要？この会社は大丈夫？」", "建設業許可の業種（塗装工事業など）と番号、自社施工か下請けか"],
              ["見積もりは妥当か", "「30坪の家の外壁塗装の見積もり、何が入っているべき？」", "足場・洗浄・下地補修・塗り回数・塗料の製品名・付帯部を項目に分けた例"],
              ["塗料の選び方", "「シリコンとフッ素、どっちがいい？」", "扱う塗料の製品名とメーカー、何回塗るか、メーカーの資料へのリンク"],
              ["保証", "「外壁塗装の保証は何年が普通？」", "工事保証・メーカー保証・リフォーム瑕疵保険の違いと、自社が出すものの範囲と対象外"],
              ["訪問営業・保険金", "「突然来た業者に屋根が傷んでいると言われた」「火災保険で無料で塗れる？」", "自社が訪問営業をするか、保険金の申請をどう扱うか、クーリング・オフの案内"],
              ["期間と近隣", "「何日かかる？雨の日は？」", "工程の段階、延びる条件、足場・洗浄・臭いへの近隣の配慮"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月10日に、「外壁塗装 AI検索対策」「外壁塗装 LLMO」「painting contractor AI search」などで上位の記事を、日本語と英語で10本選び、9本を読みました（1本は別のページが表示されました）。いちばん具体的だったのは[uravationの記事](${SRC.uravation})（2026年8月31日）で、期待耐用年数・工事保証・メーカー保証・瑕疵保険を分けて書くことや、塗料を製品名で比べることを勧めています。[Fyveの記事](${SRC.fyve})（2026年11月23日）は、福岡の質問をAIに110回聞いた自社の実測で、測り方がもっとも詳しい記事でした。[アシストオールの記事](${SRC.assistAll})（2026年1月30日）は安売りに頼らない見せ方を扱っていますが、数字や出典はありません。`,
            `英語では、[BizIQ](${SRC.biziq})（2026年6月19日更新）がGoogleマップと地域ページ、構造化データの例を、[ServiceTitan](${SRC.servicetitan})（2025年3月16日）が従来のSEOを、[Texta](${SRC.texta})（2025年3月更新）と[Codedesign](${SRC.codedesign})が口コミと会社情報の整え方を扱っています。英語の記事の数字は出典が書かれていないか、二次的な引用のものが多く見られました。どの記事にも、建設業許可の業種と500万円の線、国民生活センターが注意している訪問販売・点検商法・保険金の勧誘と自社の方針の書き分け、WordPressでの設定手順はありませんでした。この記事ではそこを埋めます。`,
          ],
        },
        {
          heading: "建設業許可：どの業種を持っているかを番号つきで書く",
          paragraphs: [
            `建設業を営むには、軽微な建設工事だけを請け負う場合を除いて、建設業の許可が必要です（[関東地方整備局：建設業の許可について](${SRC.ktr})）。福岡県の案内によると、建築一式工事以外では、工事1件の請負額が500万円未満なら軽微な工事で、この請負額には消費税を含みます。許可は29の業種に分かれていて、外壁・屋根の塗装は「塗装工事業」、シーリングは「防水工事業」、屋根のふき替えは「屋根工事業」です。営業所が1つの都道府県だけなら知事許可、2つ以上なら国土交通大臣の許可になります（[福岡県：建設業の許可が必要な工事について](${SRC.fukuoka})、2025年10月30日更新）。`,
            "戸建住宅の塗り替えは500万円未満のことも多く、許可がなくても違法ではありません。だからこそ、許可を持っている会社は、業種・番号・知事か大臣か・一般か特定かをページに書くと、AIが「許可を持つ会社」と読み分けられます。許可がない場合も、請け負う工事の範囲（500万円未満）を正直に書き、ほかの資格（塗装の技能士など、持っているもの）を名前のとおりに書きます。",
          ],
          table: {
            head: ["書くこと", "書き方の例", "避けたい書き方"],
            rows: [
              ["許可の業種と番号", "「建設業許可：塗装工事業・防水工事業（◯◯県知事許可（般-◯）第◯◯号）」", "「各種許可取得」だけ"],
              ["施工の体制", "「自社の職人が施工します。足場は協力会社（◯◯）が組みます」", "「完全自社施工」（実際は下請けがいる場合）"],
              ["屋根の工事", "「屋根の塗装は当社、ふき替えは屋根工事業の許可を持つ◯◯社に依頼します」", "塗装と屋根のふき替えを区別しない"],
              ["持っている資格", "「1級塗装技能士 2名（氏名は施工者紹介のページ）」", "人数や名前のない「有資格者多数」"],
            ],
            caption: "許可の区分は福岡県の案内による要約です。申請の窓口と手続きは都道府県ごとに確かめてください。",
          },
        },
        {
          heading: "見積もり：総額ではなく、項目・数量・塗り回数・製品名を書く",
          paragraphs: [
            "AIに「外壁塗装はいくら？」と聞かれても、AIは一般論の幅しか答えられません。公的にまとまった坪単価の統計は見当たらず、出典のない相場がAIの回答で繰り返されがちです。会社のページでは、条件を決めた例の金額（税込）と、見積書の項目、追加になる条件を書きます。見積もりの比べ方を知りたい人にとっても、そのままAIが引用できる答えになります。",
          ],
          table: {
            head: ["見積もりの項目", "書くこと", "金額が動く条件"],
            rows: [
              ["足場・飛散防止ネット", "㎡数と単価、外壁と屋根で共用するか", "建物の高さ、隣家との距離、道路の使用"],
              ["高圧洗浄", "含むか、方法（水だけか、薬剤を使うか）", "コケ・カビの量"],
              ["下地補修", "ひび割れ・欠けの補修の方法と、数量の決め方", "傷みの量（調査のあとに写真で説明）"],
              ["シーリング", "打ち替えか増し打ちか、メートル数", "目地の長さ、サッシ回りを含むか"],
              ["塗装（外壁・屋根）", "下塗り・中塗り・上塗りの回数、塗料のメーカーと製品名、㎡数", "塗料の種類、壁の材質、色の数"],
              ["付帯部", "雨どい・破風・軒天・水切りなど、どこを塗るか", "部位の数と長さ"],
              ["諸経費・保証", "何が入るか、保証書を出すか", "—"],
            ],
            caption: "項目は書き方の例です。自社の見積書の項目名とそろえてください。",
          },
          after: [
            "「一式」の多い見積もりは、AIにも施主にも中身がわかりません。塗り回数と塗料の製品名を見積書と同じ表記で書き、塗料のメーカーの公式の資料にリンクしておくと、AIがメーカーの情報と会社の情報を結びつけやすくなります。塗料の耐用年数は、メーカーが示す条件つきの数字を、その条件と一緒に書き、自社で「◯年もつ」と言い切らないようにします。",
          ],
        },
        {
          heading: "保証：工事保証・メーカー保証・リフォーム瑕疵保険を分けて書く",
          paragraphs: [
            `「保証10年」の一言では、AIは誰が何を保証するのかを答えられません。会社が出す工事保証（はがれ・ふくれなど、対象と期間を保証書に書いたもの）、塗料メーカーの保証（ある場合）、リフォーム瑕疵保険を分けて書きます。国土交通省によると、リフォーム瑕疵保険はリフォームのときの検査と保証がセットになった保険で、加入する事業者は住宅瑕疵担保責任保険法人に事業者登録します。建築士の第三者検査員が現場を検査し、あとで欠陥が見つかれば補修費用などの保険金が事業者に、事業者が倒産している場合は発注者に支払われます（[国土交通省：リフォームかし保険について](${SRC.mlitKashi})）。`,
            `登録事業者は、住宅瑕疵担保責任保険協会の「登録事業者等検索サイト」で調べられます（[国土交通省：リフォーム事業者の検索について](${SRC.mlitSearch})）。登録している会社は、そのことと、保険を使うかどうかは工事ごとに施主と決めること（費用がかかる場合はその扱い）を書いておくと、AIが「保証の裏づけがある会社」と読めます。`,
          ],
          table: {
            head: ["保証の種類", "誰が出すか", "ページに書くこと"],
            rows: [
              ["工事保証", "会社", "部位ごとの期間、対象（はがれ・ふくれ等）、対象外（地震・台風などの災害、建物の動きによるひび割れ等）、保証書を渡すか"],
              ["メーカー保証", "塗料メーカー（制度がある場合）", "対象の製品と条件、会社が手続きをするか"],
              ["リフォーム瑕疵保険", "保険法人（会社は登録事業者）", "登録しているか、工事ごとに加入するか、第三者検査があること"],
              ["定期点検", "会社", "点検の時期と内容、費用がかかるか"],
            ],
            caption: "対象外の例は書き方の例です。自社の保証書の文言とそろえてください。",
          },
        },
        {
          heading: "訪問営業と保険金の勧誘：自社の方針を書いて、AIに見分けてもらう",
          paragraphs: [
            `国民生活センターは、訪問販売によるリフォーム工事と点検商法の相談を集計しています。屋根工事・壁工事・塗装工事などを合わせた訪問販売によるリフォーム工事の相談は、2023年11,879件、2024年9,839件、2025年5,544件、点検商法は2023年12,550件、2024年19,249件、2025年19,696件でした（2026年5月31日までの登録分、[国民生活センター：訪問販売によるリフォーム工事・点検商法](${SRC.kokusenReform})、2026年7月31日更新）。相談の例には、「屋根が浮き上がっているのが見えた。今日なら割り引く」と言われた、というものがあります。`,
            `「保険金が使える」と勧誘する住宅修理サービスについても、国民生活センターは2021年9月2日に注意を呼びかけ、保険金の請求は加入者自身でできること、うその理由で請求しないことなどを助言しています（[国民生活センター：保険金で住宅修理ができると勧誘する事業者に注意](${SRC.kokusenInsurance})）。2018年の発表では、この種の相談は2017年度に1,177件で、60歳以上が75%でした（[2018年9月6日の発表](${SRC.kokusenInsurance2018})）。`,
            "AIに「突然来た業者に屋根の傷みを指摘された」と相談する人は、どの会社が信頼できるかを知りたがっています。正規の会社は、この話題を避けるより、自社の方針を短く書くほうが伝わります。",
          ],
          list: [
            "訪問による営業をしているか、していないか。している場合は、社員証の提示や、その場で契約を急がせないことなど、自社の決まり。",
            "屋根に上る点検は、施主の立ち会いか写真・動画の提示のうえで行うこと。",
            `訪問販売に当たる契約では、法律で決められた書面を受け取ってから8日以内ならクーリング・オフできること（[大阪府](${SRC.osaka})）。自社が書面を渡すこと。`,
            "火災保険などの保険金の請求は施主が保険会社に行うもので、会社は見積書や写真を用意するだけで、申請の代行や「無料で直せる」といった約束をしないこと。",
            "迷ったときの相談先として、消費者ホットライン188を案内すること。",
          ],
        },
        {
          heading: "石綿（アスベスト）と工程：条件と延びる理由を書く",
          paragraphs: [
            `環境省によると、建築物の改造・補修の工事も石綿の事前調査の対象で、請負代金の合計が100万円以上の改造・補修は、結果を報告する対象になります（[環境省：石綿事前調査結果の報告](${SRC.envAsbestos})、2026年12月7日に確認）。古い建物の外壁の仕上げ材を削る工事などで、誰が調べ、どう報告するかを書いておきます。自社の工事がどこまで当たるかは、自治体の窓口で確かめてください。くわしい制度の説明は[解体工事会社のAI検索対策](/guide/demolition-contractor-ai-search/)にまとめています。`,
            "工程は、足場の設置、高圧洗浄と乾燥、下地補修とシーリング、下塗り・中塗り・上塗り、付帯部、点検と足場の解体、の段階で書き、各段階の日数は「2階建・外壁120㎡まで・晴れが続いた場合で◯日程度」のように条件つきにします。雨や気温・湿度で塗れない日があること、塗料ごとに乾燥の時間が決まっていることも書くと、AIが「何日かかる？」に条件つきで答えられます。",
          ],
        },
        {
          heading: "構造化データ：HousePainter と、工事ごとの Service で",
          paragraphs: [
            `schema.orgには、住宅の塗装業者のための [HousePainter](${SRC.housePainter}) という型があり、住宅・建設関係の HomeAndConstructionBusiness の仲間です。会社は HousePainter で出し、外壁塗装・屋根塗装・シーリングなどを [Service](${SRC.service}) に分けます。Offer の price には条件を決めた例の金額を入れ、含むもの・別のもの・保証は description に書きます。`,
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしつつ、構造化データの内容はページに見えている内容と一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。本文にない価格や保証を構造化データだけに書かないでください。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの塗装会社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitと構造化データが重複しません）。`,
            "初回の設定ウィザードで「専門サービス」を選び、設定画面の「業種（schema.org型）」に HousePainter と入力します。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、許可の業種と番号、主な工事、対応エリア、自社施工かどうか、訪問営業の方針を1〜2文で書きます。",
            "外壁塗装・屋根塗装・シーリング・付帯部の塗装などを「サービス」に登録します（最大20件）。名前に条件（階数・面積・塗料の種類・塗り回数）を入れ、価格・URL・説明を入れて、説明に含むもの・別のもの・保証を書きます。",
            "「見積もりに何が入っていますか」「保証は何年で、何が対象外ですか」「訪問営業はしていますか」「火災保険で塗装できますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）でページに表示します。",
            "許可・見積もり・塗料・保証・営業の方針のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "建設業許可の業種（塗装工事業など）・番号・知事か大臣かが書かれ、許可がない場合は請け負う範囲（500万円・税込未満）が正直に書かれている。",
            "自社施工か、どこを協力会社に頼むかが書かれている。",
            "見積もりの例が税込で、足場・洗浄・下地補修・シーリング・塗り回数・塗料の製品名・付帯部に分かれている。",
            "塗料の耐用年数を言い切らず、メーカーの条件つきの数字と出典を書いている。",
            "工事保証・メーカー保証・リフォーム瑕疵保険が分けて書かれ、対象外と保証書の有無がある。",
            "訪問営業の方針、点検の立ち会い、クーリング・オフの案内、保険金の請求は施主が行うことが書かれている。",
            "「今日だけ」「無料で直せる」など、国民生活センターが注意している勧誘と同じ言葉を使っていない。",
            "工程を1つの日数で約束せず、段階と延びる条件（雨・気温・乾燥時間）を書いている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（HousePainter＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "許可・助成・石綿の扱いを、営業する自治体のページで確かめ、確認した日を書いた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、施主が聞きそうな質問をAIに投げます。「◯◯市 外壁塗装 おすすめ」「◯◯市 屋根塗装 見積もり 内訳」「◯◯市 外壁塗装 保証 何年」のような、地域と悩みを組み合わせた質問で会社の名前が出るか、出たときに許可・保証・見積もりの説明が正しいかを記録します。間違っていたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社の名前は含めません）をPerplexityに聞いて、会社が出たかを確かめます。Proプラン（月14,800円〜）では、質問を増やしてAIでの登場率を継続して計測します（ベータ、現在はPerplexity）。測り方の全体は[AIでの登場率の測り方](/guide/measure-ai-visibility/)にまとめています。",
          ],
        },
      ],
      faqs: [
        { q: "外壁塗装会社のAI検索対策は、何から始めればいいですか？", a: "まず、建設業許可の業種と番号、見積もりの項目と塗り回数・塗料の製品名、保証の種類と対象外、訪問営業と保険金の申請への方針、工程の段階を、会社のページに書きます。そのうえで、同じ事実を構造化データ（HousePainter＋Service）とllms.txtで出します。" },
        { q: "外壁塗装に建設業許可は必要ですか？", a: "建築一式工事以外では、工事1件の請負額が500万円（消費税を含む）未満なら軽微な工事で、許可がなくても請け負えます。許可は業種ごとで、塗装は塗装工事業、シーリングは防水工事業、屋根のふき替えは屋根工事業です（福岡県の案内）。持っている会社は業種と番号を書くと、AIが読み分けられます。" },
        { q: "坪単価を書いたほうがいいですか？", a: "坪単価だけだと、AIが足場や下地補修、付帯部を含めた総額と取り違えます。階数・面積・塗料・塗り回数などの条件を決めた例の金額を税込で書き、項目ごとに含むもの・別のもの・追加の条件を書きます。" },
        { q: "保証は何年と書けばいいですか？", a: "年数より先に、誰が何を保証するかを分けます。会社の工事保証（部位ごとの期間・対象・対象外）、塗料メーカーの保証（ある場合）、リフォーム瑕疵保険（登録事業者か、工事ごとに加入するか）を分けて書き、保証書を渡すかも書きます。" },
        { q: "訪問販売や火災保険の話は、サイトに書かないほうがいいですか？", a: "書いたほうが伝わります。国民生活センターは訪問販売によるリフォーム工事や点検商法、「保険金が使える」という勧誘に注意を呼びかけています。自社が訪問営業をするか、点検の立ち会い、クーリング・オフの案内、保険金の請求は施主が行うことを短く書くと、AIがあなたの会社とそうした手口を区別しやすくなります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard 月3,000円）や、AIでの登場率の計測（Pro 月14,800円〜、ベータ）が使えます。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、許可・見積もりの内訳・保証・営業の方針の事実をAIが読める形で出し、出ているか、正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが会社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで外壁塗装などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ServiceTitanは、それぞれの権利者の商標です。Nurevoはこれらの会社や、記事で取り上げた会社とは関係がありません。",
    },
    en: {
      title: "AI Search for Painters: Licence, Quotes, Warranties | Nurevo",
      description: "AEO for painting contractors: state your licence, itemise quotes with coats and paint products, split warranties, and publish your door-to-door and insurance policy.",
      h1: "AI search for painting contractors: getting AI to read your licence, quote breakdown, warranties and sales policy correctly",
      lead: "AI search optimization (AEO) for an exterior or roof painting contractor comes down to writing, with conditions, \"which licence you hold, what your quote includes and how many coats of which paint, who warrants what for how long, and whether you knock on doors or talk about insurance claims\". People who ask an AI \"Who should I hire to paint my house, and how do I spot a bad contractor?\" want to know whether a company is safe to hire and what the total will be, more than they want a company profile. Show with facts that the way you work differs from the patterns consumer agencies warn about, and publish the same facts in structured data and llms.txt, so AI is less likely to get your facts wrong.",
      intro: [
        "Written December 10, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's rules: construction licences by trade, consumer-agency data on door-to-door renovation sales, cooling-off, and defect insurance for renovation work. We checked the Ministry of Land, Infrastructure, Transport and Tourism, Japan's National Consumer Affairs Center, prefectural pages and the top-ranking articles cited here on December 10, 2026 (the asbestos reporting threshold on December 7, 2026). The page structure applies to painting contractors anywhere; check the licensing and consumer rules of your own country and state.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What homeowners ask AI before hiring a painter: six facts",
          paragraphs: [
            "An exterior repaint happens only every several years, costs a lot, and its quality only shows years later. So questions to AI centre on \"whom can I trust?\" and \"is this quote reasonable?\". Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Safe to hire?", "\"Does a house painter need a licence? Is this one licensed?\"", "Licence type (painting, waterproofing) and number, own crew or subcontractors"],
              ["Is the quote fair?", "\"What should a quote for painting a two-storey house include?\"", "An itemised example: scaffolding, washing, repairs, coats, paint product names, trim"],
              ["Choosing paint", "\"Silicone or fluoropolymer paint?\"", "The products and makers you use, number of coats, links to maker data sheets"],
              ["Warranty", "\"How long should a paint job be warranted?\"", "Workmanship warranty vs maker warranty vs defect insurance, scope and exclusions"],
              ["Door-to-door and insurance", "\"A man at my door said my roof is damaged\" / \"Can insurance pay for my repaint?\"", "Whether you sell door to door, how you handle insurance claims, cooling-off information"],
              ["Time and neighbours", "\"How many days? What if it rains?\"", "Stages of work, what slows it, scaffolding, washing and odour for neighbours"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 10, 2026 we picked ten top results in Japanese and English for searches such as \"外壁塗装 AI検索対策\", \"外壁塗装 LLMO\" and \"painting contractor AI search\", and read nine (one returned an unrelated page). The most concrete was [uravation's Japanese guide](${SRC.uravation}) (August 31, 2026), which recommends separating expected durability, workmanship warranty, maker warranty and defect insurance, and comparing paints by product name. [Fyve](${SRC.fyve}) (November 23, 2026) measured 110 AI answers for Fukuoka questions and has the most detailed measurement method. [Assist All](${SRC.assistAll}) (January 30, 2026) covers positioning without price-cutting but cites no data.`,
            `In English, [BizIQ](${SRC.biziq}) (updated June 19, 2026) covers Google Maps, local pages and a structured data example, [ServiceTitan](${SRC.servicetitan}) (March 16, 2025) covers classic SEO, and [Texta](${SRC.texta}) (updated March 2025) and [Codedesign](${SRC.codedesign}) cover reviews and business details. Many figures in the English guides were unsourced or second-hand. None of the guides covered licence types and the contract-size threshold, how to write your own policy against the door-to-door, inspection and insurance-claim patterns that consumer agencies warn about, or WordPress setup. This guide fills those gaps.`,
          ],
        },
        {
          heading: "Licence: state which trade licence you hold, with the number",
          paragraphs: [
            `In Japan, anyone running a construction business needs a licence unless they only take minor work ([Kanto Regional Development Bureau: construction licences](${SRC.ktr}), Japanese). According to Fukuoka Prefecture, outside whole-building work, a single contract under 5 million yen is minor work, and that amount includes consumption tax. Licences are split into 29 trades: exterior and roof painting falls under painting work, sealant under waterproofing work and re-roofing under roofing work. A company with offices in one prefecture gets a governor's licence; offices in two or more need a national licence ([Fukuoka Prefecture: work that needs a construction licence](${SRC.fukuoka}), Japanese, updated October 30, 2025).`,
            "Many house repaints come in under the threshold, so working without a licence is not illegal. That is exactly why a licensed company should list the trade, number, issuing authority and class: it lets AI tell licensed companies apart. If you are not licensed, say honestly what contract size you take, and list other qualifications you actually hold by their exact names.",
          ],
          table: {
            head: ["What to write", "Example", "Avoid"],
            rows: [
              ["Licence trade and number", "\"Construction licence: painting and waterproofing work (state licence no. 0000)\"", "Just \"fully licensed\""],
              ["Who does the work", "\"Our own crew paints; scaffolding is put up by partner company X\"", "\"100% in-house\" when subcontractors are used"],
              ["Roof work", "\"We paint roofs; re-roofing is done by X, which holds a roofing licence\"", "Treating painting and re-roofing as the same"],
              ["Qualifications", "\"Two certified painters (names on the team page)\"", "\"Many qualified staff\" with no names or numbers"],
            ],
            caption: "The licence categories summarise Fukuoka Prefecture's guidance for Japan. Check the licensing rules of your own state or country.",
          },
        },
        {
          heading: "Quotes: write items, quantities, coats and product names, not just a total",
          paragraphs: [
            "Asked \"How much does exterior painting cost?\", AI can only give a general range. We found no official price-per-area statistics, so unsourced \"average prices\" tend to repeat in AI answers. On your pages, give conditioned example prices, the items on your quotes and what adds cost. That also gives AI an answer it can quote to people who want to compare quotes.",
          ],
          table: {
            head: ["Quote item", "What to write", "What changes the price"],
            rows: [
              ["Scaffolding and mesh", "Area and unit price, shared between walls and roof or not", "Building height, distance to neighbours, road use"],
              ["Pressure washing", "Included or not, water only or with cleaner", "Amount of moss and mould"],
              ["Substrate repair", "How cracks and chips are repaired and how quantity is set", "Extent of damage (shown with photos after inspection)"],
              ["Sealant", "Full replacement or overlay, metres", "Joint length, whether window frames are included"],
              ["Painting (walls, roof)", "Number of primer, middle and top coats, paint maker and product, area", "Paint type, wall material, number of colours"],
              ["Trim", "Gutters, fascia, soffits, flashing: which are painted", "Number and length of parts"],
              ["Overheads and warranty", "What is included, whether a warranty document is issued", "—"],
            ],
            caption: "These items are examples. Match the names to the items on your own quotes.",
          },
          after: [
            "A quote full of \"lump sum\" lines tells neither AI nor homeowners what is in it. Write the coats and paint product names exactly as they appear on your quotes, and link to the maker's official data sheets so AI can connect the maker's information with yours. For durability, quote the maker's figures together with their conditions instead of promising \"lasts X years\" yourself.",
          ],
        },
        {
          heading: "Warranties: separate workmanship, maker warranty and defect insurance",
          paragraphs: [
            `\"10-year warranty\" alone does not tell AI who warrants what. List separately your workmanship warranty (peeling, blistering and so on, with scope and length in a written document), any paint maker warranty, and defect insurance. In Japan, according to the Ministry of Land, Infrastructure, Transport and Tourism, renovation defect insurance combines an inspection with cover: participating businesses register with a designated insurer, an architect acting as third-party inspector checks the site, and if a defect is found later the payout goes to the business, or to the client if the business has gone bankrupt ([MLIT: renovation defect insurance](${SRC.mlitKashi}), Japanese).`,
            `Registered businesses can be looked up on the insurers' association search site ([MLIT: finding renovation businesses](${SRC.mlitSearch}), Japanese). If you are registered, say so, and say that whether a job is insured is agreed with the client job by job (and how any cost is handled). That lets AI read you as a company whose warranty is backed.`,
          ],
          table: {
            head: ["Type", "Who provides it", "What to write"],
            rows: [
              ["Workmanship warranty", "Your company", "Length by part, what is covered (peeling, blistering), exclusions (storms, earthquakes, cracks from building movement), whether you issue a document"],
              ["Maker warranty", "Paint maker (where a scheme exists)", "Products and conditions, whether you handle the paperwork"],
              ["Defect insurance", "Insurer (you are a registered business)", "Whether you are registered, whether each job is insured, that there is a third-party inspection"],
              ["Follow-up inspections", "Your company", "When and what, and whether there is a charge"],
            ],
            caption: "The exclusions are examples. Match them to the wording of your own warranty document.",
          },
        },
        {
          heading: "Door-to-door sales and insurance claims: publish your policy so AI can tell you apart",
          paragraphs: [
            `Japan's National Consumer Affairs Center counts complaints about door-to-door renovation sales and \"free inspection\" sales. Door-to-door renovation work, including roofing, walls and painting, drew 11,879 complaints in 2023, 9,839 in 2024 and 5,544 in 2025; inspection-based sales drew 12,550, 19,249 and 19,696 in the same years (records as of May 31, 2026, [National Consumer Affairs Center](${SRC.kokusenReform}), Japanese, updated July 31, 2026). One example: a visitor said the roof was visibly lifting and offered a discount \"if you sign today\".`,
            `On September 2, 2021 the Center also warned about home repair services that promise \"insurance will pay\", advising that policyholders can claim on their own and must never claim on false grounds ([National Consumer Affairs Center warning](${SRC.kokusenInsurance}), Japanese). Its 2018 release counted 1,177 such complaints in fiscal 2017, 75% from people aged 60 or over ([September 6, 2018 release](${SRC.kokusenInsurance2018}), Japanese).`,
            "People who ask AI \"a contractor came to my door and said my roof is damaged\" want to know whom they can trust. A legitimate company gets further by stating its own policy briefly than by avoiding the subject.",
          ],
          list: [
            "Whether you sell door to door. If you do, your rules, such as showing staff ID and never pressing for a same-day contract.",
            "That roof inspections happen with the owner present, or with photos and video shown to them.",
            `For contracts that count as door-to-door sales in Japan, the consumer can cancel within eight days of receiving the legally required document ([Osaka Prefecture](${SRC.osaka}), Japanese), and you hand over that document.`,
            "That insurance claims are made by the homeowner to the insurer; you only provide quotes and photos, and you do not file claims on their behalf or promise \"free repairs\".",
            "Where to get advice if in doubt (in Japan, the consumer hotline 188; elsewhere, your local consumer protection agency).",
          ],
        },
        {
          heading: "Asbestos and timelines: write conditions and what causes delays",
          paragraphs: [
            `In Japan, according to the Ministry of the Environment, alteration and repair work on buildings is also subject to an asbestos pre-survey, and alteration or repair contracts of 1 million yen or more must report the result ([Ministry of the Environment](${SRC.envAsbestos}), Japanese, checked December 7, 2026). If your work grinds or removes old wall finishes, write who surveys and how you report. Check with your local authority which of your jobs are covered. We explain the rules in more detail in [AI search for demolition contractors](/guide/demolition-contractor-ai-search/).`,
            "Write the timeline in stages: scaffolding, washing and drying, repairs and sealant, primer, middle and top coats, trim, inspection and scaffolding removal, with day counts given under conditions such as \"two storeys, up to 120 m² of wall, about X days in dry weather\". Saying that rain, temperature and humidity stop work, and that each paint has a set drying time, lets AI answer \"how many days?\" with conditions.",
          ],
        },
        {
          heading: "Structured data: HousePainter plus a Service per job type",
          paragraphs: [
            `schema.org has a [HousePainter](${SRC.housePainter}) type for house painters, in the same family as HomeAndConstructionBusiness. Publish the company as HousePainter and split exterior painting, roof painting and sealant work into [Service](${SRC.service}) entries. Put a conditioned example amount in the Offer price, and write inclusions, extras and the warranty in the description.`,
            `Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible content of the page ([Google: AI features and your website](${SRC.googleAiEn})). Do not put prices or warranties in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a painting contractor's WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not duplicate SEO SIMPLE PACK or VK All in One Expansion Unit).`,
            "In the setup wizard, choose \"Professional services\", then type HousePainter in the \"Business type (schema.org type)\" setting.",
            "Enter your name, address, phone and hours exactly as on your Google Business Profile. In the description, write your licence trade and number, main work, service area, whether your own crew paints and your door-to-door policy in one or two sentences.",
            "Add exterior painting, roof painting, sealant and trim painting as Services (up to 20). Put the conditions (storeys, area, paint type, coats) in the name, add price, URL and description, and list inclusions, extras and the warranty in the description.",
            "Add answers to \"What does the quote include?\", \"How long is the warranty and what is excluded?\", \"Do you sell door to door?\" and \"Can insurance pay for painting?\" as FAQs, and show them on the page with the Nurevo FAQ block (or the [nurevo_faq] shortcode).",
            "To group your licence, quote, paint, warranty and sales policy pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill any gaps it shows.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, the checks are the same. Enter your URL in the [free check](/check) (no sign-up) to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before publishing",
          list: [
            "Your licence trade (painting and so on), number and issuing authority are listed, or, if unlicensed, the contract size you take is stated honestly.",
            "You say whether your own crew paints and what partners do.",
            "Example quotes include tax and are split into scaffolding, washing, repairs, sealant, coats, paint product names and trim.",
            "You quote the maker's conditioned durability figures with sources instead of promising years yourself.",
            "Workmanship warranty, maker warranty and defect insurance are listed separately, with exclusions and whether a document is issued.",
            "Your door-to-door policy, inspection with the owner present, cooling-off information and the fact that the homeowner files insurance claims are on the page.",
            "You do not use the same phrases as the sales patterns consumer agencies warn about (\"today only\", \"free with insurance\").",
            "You do not promise a single number of days; you give stages and what slows them (rain, temperature, drying time).",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (HousePainter plus Service) matches the page. [What is llms.txt?](/guide/llms-txt/)",
            "You checked licensing, subsidies and asbestos rules on your local authority's pages and wrote the date you checked.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions homeowners would ask: \"best exterior painter in [city]\", \"roof painting quote breakdown [city]\", \"how long is a house painting warranty [city]\". Record whether your company appears and whether the licence, warranty and quote details are right. When they are wrong, find which page caused it and fix that page.",
            "AI answers vary from one run to the next, so ask the same questions several times over a period and keep a record. On the Free and Standard plans, Nurevo AEO asks Perplexity three questions built from your business type and area (never your name) once a month and checks whether you appear. The Pro plan (from USD 99/month) adds more questions and tracks your AI visibility continuously (beta, currently on Perplexity). The full method is in [How to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a painting contractor start with AI search?", a: "Write your licence trade and number, quote items with coats and paint product names, warranty types and exclusions, your policy on door-to-door sales and insurance claims, and your stages of work on your pages. Then publish the same facts in structured data (HousePainter plus Service) and llms.txt." },
        { q: "Does a house painter need a licence?", a: "In Japan, outside whole-building work, a single contract under 5 million yen including tax is minor work that needs no licence. Licences are per trade: painting work for painting, waterproofing for sealant, roofing for re-roofing (Fukuoka Prefecture's guidance). If you hold one, list the trade and number so AI can tell you apart. Rules differ by country and state." },
        { q: "Should I publish a price per square metre?", a: "A per-area price alone gets confused with a total that includes scaffolding, repairs and trim. Give conditioned examples with tax included (storeys, area, paint, coats), and list what each item includes, what is extra and what changes it." },
        { q: "How should I write the warranty?", a: "Before the number of years, separate who warrants what: your workmanship warranty (length by part, scope, exclusions), any paint maker warranty, and defect insurance (whether you are registered, whether each job is insured). Say whether you issue a written warranty." },
        { q: "Should I avoid mentioning door-to-door sales or insurance on my site?", a: "Mentioning them works better. Japan's National Consumer Affairs Center warns about door-to-door renovation sales, inspection-based sales and \"insurance will pay\" pitches. Briefly stating whether you sell door to door, that inspections happen with the owner present, cooling-off information, and that homeowners file insurance claims themselves helps AI tell your company apart from those patterns." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your licence, quote breakdown, warranty and sales policy facts in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your company site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your painting services and FAQs for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and ServiceTitan are trademarks of their respective owners. Nurevo is not affiliated with these companies or with any company mentioned in this article.",
    },
  },
};
