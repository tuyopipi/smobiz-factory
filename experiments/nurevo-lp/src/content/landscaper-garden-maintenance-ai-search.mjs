// Content page (industry): AI search (AEO) for 造園・植木屋 (landscapers and
// garden-maintenance / tree-pruning businesses). Angle: the facts a homeowner
// settles before asking someone to prune garden trees - how the price is built
// (tree height x number of trees, hedges by length, species that cost extra,
// pruned-branch disposal as its own line), who disposes of the branches and
// where (business pruned branches are 一般廃棄物; the pruner is the discharger),
// how pesticide spraying is handled under the 2013 MAFF/MOE residential-area
// notice (prior notice, records), which licence matters (建設業許可 造園工事業
// above 500万円 incl. tax; 剪定 is usually not a 建設工事), felling of forest
// land (伐採届), and season / annual contracts written without promises.
// Separate from demolition-contractor-ai-search (whole-building work),
// estate-cleanout-junk-removal-ai-search (household goods), house-cleaning
// (indoor), emergency-home-repair (repairs), pricing-page-ai-search (linked).
//
// Written 2026-12-12 11時 (JST).
//
// Nurevo facts (plugin source includes/setup-wizard.php, as used in
// demolition-contractor-ai-search): wizard "Professional services" (ja: 専門
// サービス) sets ProfessionalService; the "Business type (schema.org type)"
// setting accepts HomeAndConstructionBusiness. Services up to 20 (Service +
// Offer, also in llms.txt). Filter webmcp_canary_llms_txt_lines. Free monthly
// check: three questions to Perplexity from business type and area, never the
// name. Pro measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE
// PACK / VK All in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY /
// USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-12):
// - MAFF 25消安第175号・環水大土発第1304261号 (2013-04-26) 住宅地等における農薬
//   使用について: stop routine spraying, early detection and physical control
//   (pruning off damaged parts, hand-catching), non-spray methods where possible,
//   label rules, no 現地混用, low wind / drift-reducing nozzles, prior notice to
//   residents (purpose, date and time, pesticide, contact) with ample time and
//   widely, schools, signs, records (date, place, plant, pesticide, rate or
//   dilution) kept for a period; Nara summary: 少なくとも数年間. No fixed days.
// - 世田谷クリーン通信 第15号 (2020-06-30): 剪定枝 is 一般廃棄物; whoever prunes is
//   the discharger; unlicensed collection is an offence. さいたま市 PDF (令和7年4月
//   現在): 剪定枝・刈草 are 一般廃棄物 (except from site-preparation work for
//   structures); businesses take them to licensed 一般廃棄物処分業 facilities.
//   岡山市 leaflet: 植栽管理 pruned wood → licensed recycling contractors.
// - 大阪府 建設工事の業種区分: 造園工事 definition and examples; 「剪定、清掃等に
//   ついては、通常、建設工事とは認められず」 (経審 context). 関東地方整備局 手引き
//   (令和7年12月更新): 軽微な建設工事 under 500万円 incl. tax (non-建築一式);
//   造園工事業 is one of 7 指定建設業.
// - 林野庁 伐採及び伐採後の造林の届出: owners / buyers of standing trees, 90 to 30
//   days before, to the 市町村長; small 危険木・支障木 exempt from 令和8年4月.
//   青森県 (2026-09-02): 地域森林計画の対象森林; check boundaries on the GIS or ask.
// - ミツモア 山口県 庭木の剪定 (updated 2026-12-12, its own quotes over two years):
//   2〜3m 1本 2,550〜3,600円 + 剪定ゴミ回収 850〜1,000円; hedges per metre.
// - SuperDupr 5-city test (2026-10-16, Perplexity Sonar): "best landscaper" -
//   43 of 50 cited sources marketplaces/directories; service-specific queries
//   ("xeriscape landscaper in Austin") cited landscapers' own sites 10 of 10.
// - Google AI features page (checked 2026-12-07 in demolition article).
// Top articles (see PR): uravation 造園 (2026-09-05), sungrove (upd 2026-08-20),
// キャククル (upd 2026-10-30), stock-sun (upd 2026-09-14) / Durable (2025-06-27),
// BizIQ (2026-06-29), SuperDupr (upd 2026-11-11), Texta (2025-03), MarketKeep
// (upd 2026-04-14), Halstead (undated), Enrich Labs (upd 2026-11-29).
// Not stated (not verified): national price levels, 剪定 market statistics,
// seasons for each species, penalties beyond Setagaya's description, schema.org
// type list (schema.org was not readable today).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  maffPesticide: "https://www.maff.go.jp/j/nouyaku/n_tekisei/jutakuti/20130426tuchi.html",
  naraPesticide: "https://www.pref.nara.jp/secure/42654/6_spray_around_residential_areas.pdf",
  setagaya: "https://www.city.setagaya.lg.jp/documents/456/15.pdf",
  saitama: "https://www.city.saitama.lg.jp/001/006/008/001/p005226_d/fil/ichiran.pdf",
  okayama: "https://www.city.okayama.jp/kurashi/cmsfiles/contents/0000048/48353/sentei.pdf",
  osakaGyoshu: "https://www.pref.osaka.lg.jp/documents/8344/kennsetukoujinosyurui.pdf",
  ktrTebiki: "https://www.ktr.mlit.go.jp/ktr_content/content/000877206.pdf",
  rinya: "https://www.rinya.maff.go.jp/j/keikaku/todokede/batsuzoutodokede.html",
  aomori: "https://www.pref.aomori.lg.jp/soshiki/nourin/rinsei/bassai.html",
  meetsmore: "https://meetsmore.com/services/tree-trimming/yamaguchi",
  superdupr: "https://superdupr.com/blog/landscaping-seo.md",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  homeConstruction: "https://schema.org/HomeAndConstructionBusiness",
  service: "https://schema.org/Service",
  uravation: "https://uravation.com/llmo/zouen-uekiya-llmo-taisaku/",
  sungrove: "https://www.sungrove.co.jp/uekiya-marketing/",
  kyakukuru: "https://www.shopowner-support.net/attracting_customers/construction/exterior/landscaping/",
  stocksun: "https://stock-sun.com/column/llmo/",
  durable: "https://durable.com/blog/how-landscapers-appear-in-chatgpt-ai-search-results",
  biziq: "https://biziq.com/blog/seo-for-landscapers-the-ultimate-guide-to-local-seo-ai-search-optimization-and-more-landscaping-leads/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/home-services/landscaping",
  marketkeep: "https://marketkeep.com/how-to-rank-a-landscaping-company-in-ai-search/",
  enrich: "https://www.enrichlabs.ai/blog/landscaping-seo-complete-guide-2026",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例植木（例）",
      "description": "◯◯市の植木屋です。個人のお宅の庭木の剪定、生垣の刈り込み、草刈り、消毒、年間の庭の管理を受けています。剪定した枝は当社が持ち帰り、市の許可を受けた処分業者でリサイクルします。消毒は薬剤を使わない方法を先に考え、散布する場合は前日までにご近所へお知らせします。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Sa 08:00-17:00",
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
      "name": "庭木の剪定（高さ3mまでの木・1本あたり）",
      "serviceType": "庭木の剪定",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "4400",
        "priceCurrency": "JPY",
        "description": "当社の料金の例（税込、1本あたり）。剪定と、木の周りの掃除を含みます。剪定した枝の持ち帰りと処分は1本あたり1,100円で別です。マツ・マキの手入れ、脚立が立てられない場所、電線に近い木は、現地で見てからお見積もりします。出張費は◯◯市内は無料です。"
      }
    },
    {
      "@type": "Service",
      "name": "生垣の刈り込み（高さ2mまで・長さ1mあたり）",
      "serviceType": "生垣の刈り込み",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "1650",
        "priceCurrency": "JPY",
        "description": "当社の料金の例（税込、片面・長さ1mあたり）。両面と上面は2倍です。刈った枝葉の処分は別です（量によって、現地でお伝えします）。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Garden Care",
      "description": "Garden-tree pruning, hedge trimming, mowing, spraying and year-round garden care for homes in Example City. We take the pruned branches away and recycle them at a licensed facility. We try non-chemical methods first; if we must spray, we tell the neighbours by the day before.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Sa 08:00-17:00",
      "areaServed": ["Example City", "Example County"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "EX",
        "addressLocality": "Example City",
        "streetAddress": "1-2-3 Example Street"
      }
    },
    {
      "@type": "Service",
      "name": "Garden-tree pruning (trees up to 3 m, per tree)",
      "serviceType": "Tree pruning",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "30",
        "priceCurrency": "USD",
        "description": "Our example price per tree, tax included. Covers pruning and tidying under the tree. Taking away and disposing of the branches is USD 8 per tree, extra. Pines, spots where a ladder cannot stand and trees near power lines are quoted after a site visit. No call-out fee within Example City."
      }
    },
    {
      "@type": "Service",
      "name": "Hedge trimming (up to 2 m high, per metre)",
      "serviceType": "Hedge trimming",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "11",
        "priceCurrency": "USD",
        "description": "Our example price per metre of one face, tax included. Both faces plus the top cost double. Disposal of clippings is extra and depends on volume; we tell you on site."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 料金・処分・消毒・時期と年間管理のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 庭木の剪定の料金・処分・消毒';
    $lines[] = '';
    $lines[] = '- [料金：木の高さと本数、生垣の長さ、処分費の決め方](https://example.jp/price/)';
    $lines[] = '- [剪定した枝の持ち帰りと処分の方法](https://example.jp/disposal/)';
    $lines[] = '- [消毒と農薬：使う前に考えること、ご近所へのお知らせ](https://example.jp/spray/)';
    $lines[] = '- [作業の時期、年間管理の契約、対応エリア](https://example.jp/plan/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the price, disposal, spraying and season pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Tree pruning: prices, disposal and spraying';
    $lines[] = '';
    $lines[] = '- [Prices: tree height and count, hedge length, disposal fee](https://example.com/price/)';
    $lines[] = '- [How we take away and dispose of pruned branches](https://example.com/disposal/)';
    $lines[] = '- [Spraying: what we try first and how we tell the neighbours](https://example.com/spray/)';
    $lines[] = '- [Seasons, annual care contracts and service area](https://example.com/plan/)';
    return $lines;
});`;

export default {
  slug: "landscaper-garden-maintenance-ai-search",
  targetQueries: [
    "造園 植木屋 AI検索対策",
    "植木屋 LLMO",
    "庭木 剪定 料金 ChatGPT",
    "landscaping company AI search optimization",
    "landscaper ChatGPT visibility",
    "tree pruning business AEO",
  ],
  related: ["demolition-contractor-ai-search", "estate-cleanout-junk-removal-ai-search", "pricing-page-ai-search", "house-cleaning-housekeeping-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "造園・植木屋のAI検索対策：剪定の料金・処分・消毒をAIに | Nurevo",
      description: "造園業・植木屋のAI検索対策。木の高さと本数で決まる剪定の料金、剪定枝の処分の方法、住宅地での消毒の決まり、建設業許可の範囲を、構造化データとWordPressの手順つきで。",
      h1: "造園・植木屋のAI検索対策：剪定の料金の決め方、剪定枝の処分、消毒のルールをAIに正しく読ませる手順",
      lead: "植木屋・造園業のAI検索対策（AEO）でいちばん大事なのは、「木の高さと本数でいくらになり、切った枝の処分はいくらで誰がどこへ運び、消毒をするならどう知らせ、どの地域のどんな作業を受けるのか」を、自社のページに条件つきで書くことです。AIに「庭の木を切ってほしい。いくらかかる？どこに頼めばいい？」と聞く人は、会社の歴史より、自分の庭の木で総額がいくらになりそうかと、頼んで困らない相手かどうかを知りたがっています。こうした事実を公式の決まりとそろえて書き、同じ内容を構造化データとllms.txtにも出すと、AIが料金や作業の範囲を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月12日（JST）。農林水産省・林野庁・自治体の公式のページ、本文で取り上げた上位の記事は、リンク先で2026年12月12日に確認しました。剪定枝の処分の方法や受け入れ先は市区町村ごとに違うので、営業する地域の市区町村のページで必ず確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが店の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。",
      ],
      sections: [
        {
          heading: "庭木の手入れを頼む人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "植木屋に頼む人の多くは、毎年の手入れの時期が来た、木が大きくなって自分では届かない、隣の家や道路に枝がはみ出して困っている、空き家の庭が荒れた、のどれかの場面にいます。頼む回数は年に1〜2回ほどで、相手を比べる手がかりが少ないため、AIへの質問は「いくらか」と「何をしてくれるか」に集中します。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["料金の総額", "「庭木3本の剪定はいくら？高さ4mの木もある」", "高さの区分ごとの1本の料金、生垣の長さの料金、別料金になる木や条件、出張費、税込か"],
              ["枝の処分", "「切った枝は持って帰ってくれる？処分費は別？」", "持ち帰るか、処分費の決め方（本数・量）、どこで処分するか"],
              ["消毒・農薬", "「庭木の消毒をしてほしい。近所への影響は？」", "薬剤を使う前に考える方法、散布の前のお知らせ、使った薬剤の記録"],
              ["作業の範囲", "「草刈りや伐採、庭づくりも頼める？」", "受ける作業の一覧、受けない作業、大きな工事のときの許可の有無"],
              ["時期と予定", "「今月頼んだらいつ来てくれる？」", "繁忙期と予約の目安、雨の日の扱い、年間管理の契約"],
              ["対応エリアと人", "「◯◯市で来てくれる植木屋は？」", "対応する市区町村、作業する人と経験、連絡の方法"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月12日に、「造園 植木屋 AI検索対策」「植木屋 LLMO」「植木屋 集客」「landscaping company AI search」「SEO for landscapers」などで上位の記事を、日本語と英語で11本読みました。造園業のAI検索対策をいちばん具体的に扱っていたのは、日本語の[uravationの記事](${SRC.uravation})（2026年9月5日更新）です。料金を「樹種×高さ×作業」で書くこと、許可や伐採の届出、処分の区分まで触れています。一方で、構造化データのコード、WordPressの手順、住宅地での消毒の決まりはありません。[サングローブの記事](${SRC.sungrove})（2026年8月20日更新）と[キャククル](${SRC.kyakukuru})（2026年10月30日更新）は集客の手段の比較で、AI検索はほとんど扱っていません。[StockSunの記事](${SRC.stocksun})（2026年9月14日更新）はLLMO全般で、数字の多くに出典がありません。`,
            `英語では、[BizIQ](${SRC.biziq})（2026年6月29日）と[Enrich Labs](${SRC.enrich})（2026年11月29日更新）がローカルSEOとAI検索を広く扱い、調査の数字を出典つきで引いていますが、構造化データはコードがなく、許可や廃棄物、農薬には触れていません。[Durable](${SRC.durable})（2025年6月27日）、[MarketKeep](${SRC.marketkeep})（2026年4月14日更新）、[Texta](${SRC.texta})（2025年3月）は一般的な手順で、Textaは口コミの件数の基準を出典なしで示しています。この記事では、料金の分け方の表、剪定枝の処分の書き方、消毒の書き方、許可の範囲、構造化データ、WordPressの手順、AIでの出方の確かめ方を足しました。`,
          ],
        },
        {
          heading: "AIは「植木屋のサイト」より「比較サイト」を読みがち：だから作業ごとのページを持つ",
          paragraphs: [
            `米国の制作会社SuperDuprは、2026年10月16日に、5つの都市で「best landscaper（いちばんいい造園業者）」をPerplexityのAPIに1回ずつ聞き、引用された出典を数えました。50の出典のうち43が比較サイトや業者の一覧のサイトで、造園業者自身のサイトはわずかでした。一方、「オースティンのゼリスケープ（乾燥に強い庭）の業者」のように作業を絞った質問では、10の出典すべてが業者自身のサイトでした（[SuperDupr：5都市のテスト](${SRC.superdupr})、2026年11月11日更新。1回ずつの小さな試験で、日を変えると結果が変わることを本人も書いています）。`,
            "日本の植木屋にそのまま当てはまるかは確かめられていませんが、考え方は参考になります。「◯◯市 植木屋 おすすめ」のような広い質問では一覧のサイトが強くても、「◯◯市 松の手入れ 料金」「◯◯市 生垣 刈り込み 処分込み」のように作業と条件を絞った質問では、その作業の料金と条件をいちばんはっきり書いているページが選ばれやすくなります。トップページに作業をまとめて並べるだけでなく、剪定・生垣・草刈り・消毒・伐採・年間管理のように、作業ごとに料金と条件を書いたページ（または見出し）を持つことが、植木屋のAI検索対策の土台です。",
          ],
        },
        {
          heading: "料金：「1本いくら」を高さで分け、処分費を別の行にする",
          paragraphs: [
            `庭木の剪定の料金は、多くの業者が木の高さと本数で決めています。たとえば、見積もりのマッチングサイトのミツモアは、山口県の庭木の剪定の費用を、同サイトで過去2年に出た見積もりから、高さの区分ごとに示しています。高さ2〜3mの木では1本2,550〜3,600円、剪定ゴミの回収料金は1本850〜1,000円で、剪定の料金と回収の料金が別の列になっています。生垣は長さ1mあたりで別の表です（[ミツモア：山口県の庭木の剪定](${SRC.meetsmore})、2026年12月12日更新。地域と時期によって変わる、1つのサイトの数字で、全国の相場ではありません）。`,
            "AIに「剪定はいくら？」と聞かれたとき、ページに「剪定 1本3,000円〜」としか書いていないと、AIは処分費や出張費を含めた総額と取り違えたり、高い木にも同じ値段を当てはめたりします。比較サイトがこの形で数字を出している以上、自社のページも同じ軸で書いておくと、AIが比べるときに自社の数字を正しく並べられます。",
          ],
          table: {
            head: ["料金を分ける軸", "書き方の例", "金額が動く条件"],
            rows: [
              ["木の高さ（1本あたり）", "「3mまで◯円、3〜5m◯円、5m以上は現地で見積もり」（税込）", "脚立で届くか、高所作業車が要るか"],
              ["生垣（長さあたり）", "「高さ2mまで、片面1mあたり◯円。両面と上面は◯倍」", "高さ、厚み、両面か片面か"],
              ["別料金になる木と作業", "「マツ・マキの手入れ、つる植物、電線の近くの木は別に見積もり」", "樹種、作業の手間、安全の確保"],
              ["剪定枝・刈草の処分", "「持ち帰りと処分は1本◯円／軽トラック1台◯円」", "量、木の太さ、草の量"],
              ["出張費・最低料金", "「◯◯市内は出張費なし。1回の最低料金は◯円」", "距離、作業の量"],
              ["草刈り・除草", "「草刈り 1㎡◯円（処分別）。除草剤を使う場合はご相談」", "面積、草の高さ、刈った草の量"],
            ],
            caption: "項目は書き方の例です。金額は自社の実際の料金にしてください。",
          },
          after: [
            "総額のイメージが伝わるように、「高さ3mの木3本と、長さ10mの生垣（片面）、処分込みで◯円」のような、条件を決めた例を1〜2つ添えると、AIもその例をそのまま説明できます。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "剪定枝の処分：誰が出したごみで、どこへ運ぶかを書く",
          paragraphs: [
            `「切った枝は持って帰ってくれる？」は、依頼する人がいちばん気にすることの1つです。自治体の案内では、業者の作業から出た剪定枝は一般廃棄物として扱われています。世田谷区の資料は、剪定枝は一般廃棄物で、剪定をした人が出した人（排出者）になるので、造園業者が剪定すれば造園業者が排出者だとしています。許可なく他人の一般廃棄物を集めたり処分したりすることは犯罪にあたる、とも書いています（[世田谷区：世田谷クリーン通信 第15号](${SRC.setagaya})、2020年6月30日）。さいたま市は、剪定枝と刈草を一般廃棄物とし（建物などをつくったり取り除いたりする際の土地の整備から出たものを除く）、事業者は市の一般廃棄物の処分業の許可を受けた施設でリサイクルするよう案内しています（[さいたま市：剪定枝・大型木製品等の木くず及び刈草類（一般廃棄物）の適正処理とリサイクル](${SRC.saitama})、令和7年4月現在）。岡山市も、植栽の管理から出る剪定枝を、市の許可業者でリサイクルするよう事業者に求めています（[岡山市：剪定枝などのリサイクル](${SRC.okayama})）。`,
            "ページには、「剪定した枝は当社が持ち帰り、◯◯市の許可を受けた◯◯（施設の名前）でチップにしてリサイクルします」のように、誰が運び、どこで処分するかを書きます。持ち帰らない場合は「枝はまとめて置いていきます。市のごみの出し方は◯◯市のページをご覧ください」と、依頼する人がすることを書きます。持ち帰りの方法は自治体の決まりと自社の許可の状況によって違うので、自社でできることだけを書き、受け入れ先の名前は自治体のページに合わせます。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも依頼する人にも正しく伝わる書き方"],
            rows: [
              ["「ゴミもすべて処分します」", "「剪定した枝は当社が持ち帰り、◯◯市の許可施設でリサイクルします。処分費は1本◯円です」"],
              ["「処分費込み」（条件なし）", "「軽トラック1台分までの枝は料金に含みます。超えた分は1台◯円です」"],
              ["「家の不用品も一緒に引き取ります」（許可の確認なし）", "「庭の枝と草のほかのごみはお引き受けできません。家財の整理は別の業者をご案内します」"],
            ],
            caption: "書き換えの例です。自社の許可と自治体の決まりに合わせてください。",
          },
        },
        {
          heading: "消毒・農薬：使う前に考える方法と、散布の前のお知らせを書く",
          paragraphs: [
            `住宅地で庭木や生垣に農薬を使うときの決まりは、農林水産省と環境省の通知「住宅地等における農薬使用について」（平成25年4月26日、25消安第175号・環水大土発第1304261号）にまとまっています。通知は、病害虫の有無に関係なく定期的に散布するのをやめ、日ごろの観察で早く見つけて、被害を受けた枝の剪定や捕殺などの物理的な方法で防ぐことに最大限努めるよう求めています。散布するしかない場合も、散布以外の方法（塗布や樹幹注入など）を検討し、ラベルに書かれた使用回数・使用量・濃度を守り、風のないときに散布し、周辺の住民に、使う目的・散布の日時・農薬の種類・連絡先を、十分な時間の余裕をもって広く知らせるよう求めています。使った年月日・場所・対象の植物・農薬の種類または名称・使用量または希釈倍数は記録して、一定の期間保管します（[農林水産省：住宅地等における農薬使用について](${SRC.maffPesticide})）。奈良県のまとめでは、記録の保管は少なくとも数年間とされています（[奈良県：住宅地等における農薬使用について](${SRC.naraPesticide})）。`,
            "AIに「庭木の消毒をしてほしいけど、子どもやペットが心配」と聞く人に答えられるように、ページには「まず枝を切って病害虫の出た部分を取り除き、それでも必要なときだけ薬剤を使います」「散布する場合は、前日までにご近所へ、日時と薬剤の名前と当社の連絡先をお知らせします」「使った薬剤は記録して、お客様にもお渡しします」のように、手順を書きます。「無農薬で安心」「人体に無害」のような、根拠を示せない言い方は避けます。通知は日数を決めていないので、お知らせの時期は自社で決めている実際の運用を書きます。",
          ],
        },
        {
          heading: "許可と届出：大きな工事のときに何が要るかを分けて書く",
          paragraphs: [
            `庭の植栽工事や庭園づくりなどの造園工事は、建設業法の工事の種類の1つです。大阪府の業種区分の資料は、造園工事の例として植栽工事・地被工事・景石工事・園路工事・屋上等緑化工事・緑地育成工事などを挙げる一方、剪定や清掃などは通常は建設工事と認められないとしています（[大阪府：建設工事の種類と内容](${SRC.osakaGyoshu})。経営事項審査の完成工事高の説明の中の記述です）。建設業の許可は、1件の請負金額が500万円（税込）に満たない軽微な工事だけを受けるなら要りません（建築一式工事以外の場合。[関東地方整備局：建設業許可の手引き](${SRC.ktrTebiki})、令和7年12月更新）。`,
            `山林の木を切る場合は別の決まりがあります。地域森林計画の対象の森林で木を伐採するときは、森林の所有者や立木を買った人が、伐採を始める90日前から30日前までに、市町村長に届け出ます（[林野庁：伐採及び伐採後の造林の届出](${SRC.rinya})）。対象の森林かどうかは、都道府県の地図の公開システムや市町村の林務の窓口で確かめられる、と青森県は案内しています（[青森県：立木を伐採する皆さんへ](${SRC.aomori})、2026年9月2日更新）。`,
            "ページでは、「庭木の剪定・草刈りは許可なくお受けしています。500万円（税込）以上の造園工事は、建設業許可（造園工事業、◯◯県知事許可 第◯◯号）で受けています」のように、持っている許可と受ける作業の範囲を書きます。許可がない場合は、受ける工事の金額の上限を書きます。山林や広い敷地の伐採を受ける場合は、「届出が必要な森林かどうかを市町村に確かめ、届出は所有者様にお願いしています（書類の作成はお手伝いします）」のように、誰が何をするかを分けます。",
          ],
        },
        {
          heading: "時期・年間管理・対応エリア：約束ではなく、目安と条件で書く",
          paragraphs: [
            "「いつ来てくれる？」は、年末や梅雨の前など、混みやすい時期ほど多く聞かれます。ページには、「11〜12月は予約が混み合い、お申し込みから作業まで1か月ほどかかることがあります」のように、自社の実績にもとづく目安を条件つきで書き、雨の日や強風の日の扱い（延期の連絡の方法）も書きます。木の種類ごとの手入れの時期は、自社で実際に案内している時期を書き、一般論を出典なしに断定しないようにします。",
            "年間管理の契約を受ける場合は、年に何回、何をするか（剪定・草刈り・消毒・落ち葉の掃除）、料金に含むもの・含まないもの、途中で解約するときの扱いを書きます。対応エリアは、市区町村の名前で並べ、「◯◯市の一部（◯◯地区）は出張費◯円」のように条件があれば書きます。名前・住所・電話番号・営業時間は、Googleビジネスプロフィールや比較サイトの登録と同じ表記にそろえます。そろえ方は[AIが店の情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "構造化データ：HomeAndConstructionBusiness と、作業ごとの Service で",
          paragraphs: [
            `この記事では、植木屋・造園業の会社を住宅・建設関係の [HomeAndConstructionBusiness](${SRC.homeConstruction}) で出し、庭木の剪定・生垣の刈り込み・草刈り・消毒・年間管理などを [Service](${SRC.service}) と Offer で出して、本文の料金表と同じ事実を渡す形を使います。説明（description）には、受ける作業、剪定枝の処分の方法、消毒の考え方を書き、AIが作業の範囲を取り違えないようにします。`,
            `Offer の price には条件を決めた例の金額を入れ、含むもの・別のもの・追加の条件は description に書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})、2026年12月7日に確認）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの植木屋・造園業のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選び、設定画面の「業種（schema.org型）」を HomeAndConstructionBusiness にします。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、主な作業、対応エリア、剪定枝の処分の方法、消毒の考え方を1〜2文で書きます。",
            "庭木の剪定（高さの区分ごと）・生垣の刈り込み・草刈り・消毒・伐採・年間管理などを「サービス」に登録します（最大20件）。名前に条件（高さ・長さ・面積）を入れ、価格・URL・説明を入れて、説明に含むもの・別のもの（処分費・出張費）・追加の条件を書きます。サービスはllms.txtにも載ります。",
            "「切った枝は持って帰ってもらえますか」「消毒の前に近所に知らせますか」「雨の日はどうなりますか」「年間管理は何をしてくれますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金や作業のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "料金・処分・消毒・時期のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "剪定の料金が木の高さの区分ごとに、税込で、1本あたりで書かれている。高い木や特別な木は「現地で見積もり」と条件が書かれている。",
            "生垣の料金が長さあたりで書かれ、片面・両面・上面の扱いがわかる。",
            "剪定枝・刈草の処分費が別の行で書かれ、誰が運び、どこで処分するかがわかる。",
            "出張費・最低料金・対応エリアが市区町村の名前で書かれている。",
            "条件を決めた総額の例が1〜2つある。",
            "消毒について、薬剤を使う前に考える方法、散布の前のお知らせ（日時・薬剤・連絡先）、記録の扱いが書かれ、「人体に無害」のような根拠のない言い方がない。",
            "持っている許可と受ける工事の範囲、許可がない場合は受ける金額の上限が書かれている。山林の伐採を受ける場合は、届出の分担が書かれている。",
            "繁忙期の予約の目安、雨の日の扱い、年間管理の内容と解約の扱いが書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールや比較サイトの登録と同じで、構造化データ（HomeAndConstructionBusiness＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "剪定枝の受け入れ先や出し方を、営業する市区町村のページで確かめ、確認した日を書いた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、依頼する人が聞きそうな質問をAIに投げます。「◯◯市 庭木 剪定 料金」「◯◯市 生垣 刈り込み 処分込み」「◯◯市 植木屋 消毒」のような、地域と作業を組み合わせた質問で店の名前が出るか、出たときに料金の区分、処分費、消毒の手順、対応エリアを正しく答えているかを見ます。処分費が込みだと答えていたり、受けていない作業を受けると答えていたり、比較サイトの数字を自社の料金として答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "植木屋・造園業のAI検索対策は、何から始めればいいですか？", a: "まず、木の高さごとの剪定の料金、生垣の長さあたりの料金、剪定枝の処分費と処分の方法、消毒の手順、対応エリアを、作業ごとのページか見出しに書きます。そのあと、同じ事実を構造化データ（HomeAndConstructionBusiness＋Service）とllms.txtに出します。" },
        { q: "剪定の料金は「1本◯円〜」だけでもいいですか？", a: "「〜」だけでは、AIが高い木や処分費を含めた総額と取り違えます。高さの区分ごとに税込の1本の料金を書き、処分費・出張費を別の行に、別料金になる木や条件を添えるほうが正確に伝わります。条件を決めた総額の例もあると、さらに伝わりやすくなります。" },
        { q: "剪定した枝の処分は、どう書けばいいですか？", a: "誰が運び、どこで処分するか、処分費をどう決めるかを書きます。世田谷区やさいたま市などの案内では、業者の作業から出た剪定枝は一般廃棄物で、剪定をした業者が排出者になります。受け入れ先や方法は市区町村ごとに違うので、営業する地域のページで確かめて書きます。" },
        { q: "消毒について、何を書けばいいですか？", a: "農林水産省と環境省の通知にそって、まず剪定など薬剤を使わない方法を考えること、散布する場合は周辺の住民に目的・日時・農薬の種類・連絡先を前もって知らせること、使った農薬を記録することを、自社の実際の手順として書きます。根拠のない「無害」「安心」は避けます。" },
        { q: "植木屋に建設業許可は必要ですか？", a: "1件の請負金額が500万円（税込）に満たない工事だけなら、建設業の許可は要りません。大阪府の資料では、剪定は通常は建設工事と認められないとされています。大きな庭園工事などを受ける場合は、造園工事業の許可の番号と受ける範囲を書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、料金の決め方・処分・消毒・作業の範囲の事実をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが店のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで剪定や草刈りなどのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ミツモアは、それぞれの権利者の商標です。Nurevoはこれらの会社や、記事で触れた会社と提携していません。",
    },
    en: {
      title: "AI Search for Landscapers: Pruning Price, Waste, Spraying | Nurevo",
      description: "AEO for landscapers and tree-pruning businesses: price by tree height and count, list disposal separately, explain spraying and neighbour notices, and state your licence.",
      h1: "AI search for landscapers and garden-care businesses: getting AI to read your pruning prices, branch disposal and spraying rules correctly",
      lead: "AI search optimization (AEO) for a landscaper or tree-pruning business comes down to writing, with conditions, \"what it costs by tree height and number of trees, what disposal of the branches costs and who takes them where, how you handle spraying and tell the neighbours, and which areas and jobs you cover\". People who ask an AI \"I need my garden trees cut back. How much, and whom should I call?\" want to know what their own garden will cost in total and whether you are easy to deal with, more than your company history. Write those facts alongside the official rules, and publish the same facts in structured data and llms.txt, so AI is less likely to get your prices or scope wrong.",
      intro: [
        "Written December 12, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's rules on pruned-branch waste, pesticide use in residential areas and construction licences. We checked the Ministry of Agriculture, Forestry and Fisheries, the Forestry Agency, local government pages and the top-ranking articles cited here on December 12, 2026. The page structure applies to landscapers anywhere; check the rules of your own country and local authority.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring someone for their garden: six facts",
          paragraphs: [
            "Most people who call a tree-pruning business have reached the yearly trimming season, have trees that have grown out of reach, have branches hanging over a neighbour's fence or the road, or own an empty house with an overgrown garden. They hire once or twice a year and have little to compare, so their questions to AI centre on price and on what you will actually do. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Total cost", "\"How much to prune three garden trees? One is 4 m tall.\"", "Price per tree by height band, hedge price per length, trees or conditions that cost extra, call-out fee, tax included or not"],
              ["Branch disposal", "\"Will they take the branches away? Is disposal extra?\"", "Whether you take them, how the fee is set (per tree, per load), where they go"],
              ["Spraying", "\"I want my trees sprayed. What about the neighbours?\"", "Methods you try before chemicals, notice before spraying, records of what was used"],
              ["Scope of work", "\"Do they also mow, fell trees or build gardens?\"", "Jobs you take, jobs you don't, licence for larger works"],
              ["Timing", "\"If I book this month, when can they come?\"", "Busy seasons and lead time, what happens when it rains, annual care contracts"],
              ["Area and people", "\"Which landscapers cover my town?\"", "Towns covered, who does the work and their experience, how to reach you"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 12, 2026 we read eleven top-ranking articles in Japanese and English for searches such as "landscaping company AI search", "SEO for landscapers", "造園 植木屋 AI検索対策" and "植木屋 LLMO". The most specific Japanese one, from [uravation](${SRC.uravation}) (updated September 5, 2026), recommends pricing by species, height and task and touches on licences, felling notices and waste categories, but has no structured data code, no WordPress steps and nothing on pesticide rules in residential areas. Other Japanese pieces from [Sungrove](${SRC.sungrove}) (updated August 20, 2026) and [Kyakukuru](${SRC.kyakukuru}) (updated October 30, 2026) compare marketing channels and barely touch AI search; [StockSun](${SRC.stocksun}) (updated September 14, 2026) covers LLMO in general, with most figures unsourced.`,
            `In English, [BizIQ](${SRC.biziq}) (June 29, 2026) and [Enrich Labs](${SRC.enrich}) (updated November 29, 2026) cover local SEO and AI search broadly and cite survey figures, but give no structured data code and say nothing about licences, waste or pesticides. [Durable](${SRC.durable}) (June 27, 2025), [MarketKeep](${SRC.marketkeep}) (updated April 14, 2026) and [Texta](${SRC.texta}) (March 2025) give general steps; Texta states review-count thresholds without a source. This guide adds a pricing table, how to describe branch disposal and spraying, licence scope, structured data, WordPress steps and a way to check how AI answers.`,
          ],
        },
        {
          heading: "AI tends to read directories, not landscapers' sites: so give each job its own page",
          paragraphs: [
            `On October 16, 2026, the US agency SuperDupr asked Perplexity's API "best landscaper" once in each of five cities and counted the cited sources. 43 of the 50 were marketplaces or directories, and few were landscapers' own sites. But for a narrow question such as "xeriscape landscaper in Austin, TX", all 10 cited sources were the landscapers' own sites ([SuperDupr: five-city test](${SRC.superdupr}), updated November 11, 2026; a small, one-run test, and the author notes another day may give other names).`,
            "We have not verified that this holds for Japanese searches, but the idea is useful. Broad questions like \"best landscaper in my town\" may favour directories, while narrow ones like \"pine pruning price in my town\" or \"hedge trimming with disposal included\" favour the page that states that job's price and conditions most clearly. Rather than only listing jobs on your home page, give pruning, hedges, mowing, spraying, felling and annual care each a page (or at least a heading) with its own prices and conditions. That is the foundation of AI search for a landscaper.",
          ],
        },
        {
          heading: "Prices: split per-tree prices by height, and put disposal on its own line",
          paragraphs: [
            `Many businesses price garden-tree pruning by tree height and number of trees. The Japanese quote-matching site Meetsmore, for example, shows pruning costs in Yamaguchi Prefecture by height band, based on quotes on its site over the past two years: for a 2 to 3 m tree, 2,550 to 3,600 yen per tree, with rubbish collection a separate column at 850 to 1,000 yen per tree. Hedges are a separate table priced per metre ([Meetsmore: tree pruning in Yamaguchi](${SRC.meetsmore}), updated December 12, 2026; one site's figures for one region, not a national rate).`,
            "If your page says only \"pruning from 3,000 yen\", AI may confuse it with a total including disposal and call-out fees, or apply it to tall trees. When comparison sites already publish numbers on these axes, writing your own page the same way lets AI line your figures up correctly when it compares.",
          ],
          table: {
            head: ["Pricing axis", "Example wording", "What changes the price"],
            rows: [
              ["Tree height (per tree)", "\"Up to 3 m: X; 3 to 5 m: Y; over 5 m: quoted on site\" (tax included)", "Whether a ladder reaches, or an aerial platform is needed"],
              ["Hedges (per length)", "\"Up to 2 m high, one face, per metre: X. Both faces plus top: double\"", "Height, depth, one or both faces"],
              ["Trees and jobs priced separately", "\"Pines, climbers and trees near power lines are quoted separately\"", "Species, effort, safety measures"],
              ["Disposal of branches and grass", "\"Removal and disposal: X per tree / Y per truckload\"", "Volume, branch thickness, amount of grass"],
              ["Call-out fee and minimum", "\"No call-out fee in our town. Minimum charge per visit: X\"", "Distance, size of job"],
              ["Mowing and weeding", "\"Mowing: X per m² (disposal extra). Ask us about weedkiller\"", "Area, grass height, clippings volume"],
            ],
            caption: "Example wording. Use your own real prices.",
          },
          after: [
            "To convey the total, add one or two worked examples such as \"three 3 m trees and a 10 m hedge (one face), disposal included: X\". AI can then repeat the example as it is. For pricing pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Branch disposal: say whose waste it is and where it goes",
          paragraphs: [
            `\"Will you take the branches away?\" is one of the things customers care about most. In Japan, local governments treat branches pruned by a business as general (municipal) waste. Setagaya City says pruned branches are general waste and the person who pruned them is the discharger, so if a landscaper prunes, the landscaper is the discharger; collecting or disposing of other people's general waste without a licence is an offence ([Setagaya City: Clean newsletter No. 15](${SRC.setagaya}), June 30, 2020). Saitama City treats pruned branches and grass as general waste (except material from site preparation for building or removing structures) and asks businesses to recycle them at facilities licensed by the city ([Saitama City: pruned branches and grass](${SRC.saitama}), as of April 2025). Okayama City likewise asks businesses to take branches from planting maintenance to its licensed recyclers ([Okayama City: recycling pruned branches](${SRC.okayama})).`,
            "On your page, say who carries the branches and where they are processed, for example \"We take pruned branches away and recycle them as wood chips at (facility name), licensed by (city)\". If you don't take them, say what the customer does: \"We bundle the branches and leave them; see the city's page for how to put them out.\" Rules and your own licences vary, so write only what you can actually do, and match facility names to the local government's page.",
          ],
          table: {
            head: ["Wording to avoid", "Wording AI and customers read correctly"],
            rows: [
              ["\"We dispose of all the rubbish\"", "\"We take pruned branches away and recycle them at a facility licensed by (city). Disposal is X per tree\""],
              ["\"Disposal included\" (no conditions)", "\"Branches up to one small truckload are included. Each extra load is X\""],
              ["\"We'll take household junk too\" (licence not checked)", "\"We can't take waste other than garden branches and grass. For household clear-outs we can refer you to another firm\""],
            ],
            caption: "Example rewrites. Match them to your own licences and local rules.",
          },
        },
        {
          heading: "Spraying: what you try before chemicals, and the notice before you spray",
          paragraphs: [
            `In Japan, rules for using pesticides on garden trees and hedges in residential areas are set out in a joint notice from the Ministry of Agriculture, Forestry and Fisheries and the Ministry of the Environment, \"Pesticide use in residential areas\" (April 26, 2013). It asks users to stop spraying on a schedule regardless of whether pests are present, to find pests early by watching, and to do their utmost to control them physically, for example by pruning off damaged parts or picking pests off. Where spraying is unavoidable, it asks them to consider methods other than spraying (such as painting or trunk injection), follow the label's number of uses, amount and concentration, spray when there is no wind, and tell nearby residents the purpose, date and time, pesticide and a contact, widely and with enough time in advance. The date, place, target plant, pesticide type or name and the amount or dilution are recorded and kept for a period ([MAFF: pesticide use in residential areas](${SRC.maffPesticide}), in Japanese). Nara Prefecture's summary says records are kept for at least several years ([Nara Prefecture summary](${SRC.naraPesticide}), in Japanese).`,
            "So that AI can answer someone who asks \"I want my trees sprayed, but I have children and pets\", describe your steps on the page: \"We first prune away the affected parts and use chemicals only if still needed\", \"If we spray, we tell the neighbours the date, time, product name and our contact by the day before\", \"We record what we use and give you a copy.\" Avoid claims you cannot back up, such as \"chemical-free and safe\" or \"harmless to people\". The notice sets no number of days, so state the lead time you actually use.",
          ],
        },
        {
          heading: "Licences and notices: what larger jobs require, written separately",
          paragraphs: [
            `In Japan, landscaping works such as planting schemes and garden construction are one of the construction work types under the Construction Business Act. Osaka Prefecture's guide lists examples such as planting, ground cover, stone setting, garden paths, rooftop greening and green-space cultivation, while saying that pruning and cleaning are usually not recognised as construction work ([Osaka Prefecture: construction work types](${SRC.osakaGyoshu}), in Japanese; the remark appears in the explanation of completed-work figures for business assessment). A construction licence is not needed if you only take minor jobs under 5 million yen per contract, tax included (for work other than whole-building construction; [Kanto Regional Development Bureau licence guide](${SRC.ktrTebiki}), updated December 2025, in Japanese).`,
            `Felling trees in forests follows separate rules. For forests covered by a regional forest plan, the forest owner or the buyer of the standing trees notifies the mayor of the municipality 90 to 30 days before felling starts ([Forestry Agency: felling and reforestation notice](${SRC.rinya}), in Japanese). Aomori Prefecture says you can check whether land is covered on the prefecture's public map system or by asking the municipal forestry office ([Aomori Prefecture: before felling trees](${SRC.aomori}), updated September 2, 2026, in Japanese).`,
            "On your page, state the licences you hold and the work they cover, for example \"We prune and mow without a licence; landscaping works of 5 million yen or more are taken under our construction licence (landscaping, No. X)\". If you have no licence, state the maximum contract size you take. If you fell trees on forest land, split who does what: \"We check with the municipality whether a notice is required; the owner files it, and we help with the paperwork.\"",
          ],
        },
        {
          heading: "Seasons, annual care and service area: ranges and conditions, not promises",
          paragraphs: [
            "\"When can you come?\" is asked most in busy seasons. Write lead times based on your own record, with conditions, such as \"November and December are busy; it can take about a month from booking to the visit\", and say what happens in rain or strong wind (how you tell customers about postponement). For when each species should be pruned, give the timing you actually recommend, and don't state general rules as fact without a source.",
            "If you offer annual care contracts, state how many visits a year and what each includes (pruning, mowing, spraying, leaf clearing), what is and isn't included in the price, and how cancellation works. List the towns you cover by name, with any conditions such as \"part of X district: call-out fee Y\". Keep your name, address, phone number and hours identical to your Google Business Profile and directory listings. See [how to fix wrong business information in AI](/guide/fix-business-listings-ai-search/).",
          ],
        },
        {
          heading: "Structured data: HomeAndConstructionBusiness plus a Service per job",
          paragraphs: [
            `In this guide we publish the business as [HomeAndConstructionBusiness](${SRC.homeConstruction}) and each job, such as tree pruning, hedge trimming, mowing, spraying and annual care, as a [Service](${SRC.service}) with an Offer, carrying the same facts as the price table on the page. Use the description to state the jobs you take, how you dispose of branches and how you approach spraying, so AI doesn't misread your scope.`,
            `Put a conditioned example price in the Offer's price, and the inclusions, extras and conditions in its description. Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn}), checked December 7, 2026). The amounts below show the format; they are not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setup steps on a WordPress landscaping site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data no longer overlaps with SEO SIMPLE PACK or VK All in One Expansion Unit).`,
            "In the setup wizard, choose \"Professional services\" (lawyers, accountants, agencies and trades), then set \"Business type (schema.org type)\" to HomeAndConstructionBusiness in the settings.",
            "Enter your name, address, phone number and hours exactly as on your Google Business Profile. In the description, state your main jobs, service area, branch disposal and approach to spraying in one or two sentences.",
            "Register tree pruning (by height band), hedge trimming, mowing, spraying, felling and annual care as Services (up to 20). Put the conditions (height, length, area) in the name, add price, URL and description, and use the description for inclusions, extras (disposal, call-out fee) and conditions. Services also appear in llms.txt.",
            "Enter answers to questions such as \"Will you take the branches away?\", \"Do you tell the neighbours before spraying?\", \"What happens if it rains?\" and \"What does annual care include?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your price and job pages. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "To group the price, disposal, spraying and season pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check its contents, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, the same items apply. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "Pruning prices are given per tree, by height band, tax included, with tall or special trees marked \"quoted on site\".",
            "Hedge prices are given per length, with one face, both faces and top explained.",
            "Disposal of branches and grass is a separate line, and it is clear who carries them and where they go.",
            "Call-out fee, minimum charge and the towns you cover are stated by name.",
            "There are one or two conditioned examples of a total.",
            "Spraying is described: what you try before chemicals, the notice before spraying (date, product, contact) and records, with no unsupported claims such as \"harmless\".",
            "Licences held and work covered are stated, or the maximum contract size if unlicensed. If you fell trees on forest land, the split of the notice is stated.",
            "Busy-season lead times, rain policy, and annual care contents and cancellation are stated.",
            "Name, address, phone number and hours match your Google Business Profile and directory listings, and structured data (HomeAndConstructionBusiness + Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You checked branch drop-off and collection rules on your local government's page and wrote the date you checked.",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it gets the facts right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions customers would ask. Try combinations of area and job such as \"tree pruning price in (town)\", \"hedge trimming with disposal in (town)\" or \"garden spraying service in (town)\", and see whether your name appears and whether the answer gets your height bands, disposal fee, spraying steps and service area right. If it says disposal is included when it isn't, says you take jobs you don't, or gives a directory's figures as your price, find the page wording behind it and fix it.",
            "AI answers change from run to run, so ask the same questions several times over a period and keep a record. Nurevo AEO's Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appeared. The Pro plan (from USD 99/month) adds beta AI visibility measurement with comparisons and trends (currently Perplexity). Both sample a subset of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a landscaper start with AI search?", a: "First, write per-tree pruning prices by height, hedge prices per length, the disposal fee and method, your spraying steps and your service area on pages or headings for each job. Then publish the same facts in structured data (HomeAndConstructionBusiness + Service) and llms.txt." },
        { q: "Is \"pruning from X per tree\" enough?", a: "\"From\" alone leads AI to confuse it with a total including tall trees or disposal. Give a tax-inclusive price per tree for each height band, put disposal and call-out fees on separate lines, and note trees or conditions that cost extra. A worked example of a total helps further." },
        { q: "How should I describe branch disposal?", a: "Say who carries the branches, where they are processed and how the fee is set. Japanese cities such as Setagaya and Saitama treat branches pruned by a business as general waste, with the business that pruned them as the discharger. Rules and drop-off sites differ by municipality, so check your local government's page." },
        { q: "What should I write about spraying?", a: "Following Japan's joint ministry notice, describe as your own practice that you consider non-chemical methods such as pruning first, that if you spray you tell nearby residents the purpose, date and time, pesticide and a contact in advance, and that you record what you used. Avoid unsupported \"harmless\" or \"safe\" claims." },
        { q: "Does a tree-pruning business need a construction licence?", a: "In Japan, not if every contract is under 5 million yen including tax. Osaka Prefecture's guide says pruning is usually not recognised as construction work. If you take larger landscaping works, state your landscaping licence number and the work it covers." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your pricing, disposal, spraying and scope facts in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your pruning and mowing services and FAQs for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and Meetsmore are trademarks of their respective owners. Nurevo is not affiliated with these companies or with any company mentioned in this article.",
    },
  },
};
