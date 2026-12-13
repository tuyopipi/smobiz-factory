// Content page (industry): AI search (AEO) for シロアリ防除・駆除業者 (termite
// control companies). Angle: the facts a homeowner settles before letting a
// company under the floor - how the inspection is offered (no door-to-door
// "free inspection" pitch, photos with date and place, no same-day contract,
// cooling-off explained), who does the work (しろあり防除施工士, a 日本しろあり対策協会
// registration valid 3 years), which chemical and how residents, children and
// pets are protected (協会-approved chemicals, the standard spec's duty to
// explain), what the warranty covers and on what conditions (the spec's
// re-treatment "5年を目途", drywood termites not warranted by injection alone),
// and how the price is built.
// Separate from emergency-home-repair-ai-search (urgent call-outs incl. pests:
// price display and arrival times, linked), pricing-page-ai-search (linked),
// demolition-contractor-ai-search. No open PR covers termites (checked
// 2026-12-13: #232-#255).
//
// Written 2026-12-13 8時 (JST).
//
// Nurevo facts (as in the other trade articles, plugin includes/setup-wizard.php):
// wizard "Professional services" (ja: 専門サービス) sets ProfessionalService; the
// "Business type (schema.org type)" setting accepts HomeAndConstructionBusiness.
// Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-13):
// - 国民生活センター「点検商法」(2018-03-01): visitors offer free roof/underfloor
//   inspections and sell unneeded work; 訪問販売 consultations FY2016 2,400;
//   契約者 70代 31.6%, 80代 27%, 60代 20.6%; advice: don't answer visitors who ask
//   to inspect, don't sign on the spot, cooling-off possible.
// - 大阪府 FAQ (updated 2026-11-13): 床下点検の訪問販売で「シロアリがいる」と言われ
//   駆除 → 特定商取引法: 8 days including the day the 書面 was received; without
//   the 契約書面, cooling-off at any time. 188.
// - 滋賀県 (updated 2025-10-24): visitor showed 「シロアリに食われた柱の写真」, sold
//   treatment + 床下換気扇 + 調湿剤; 8 days from receipt of the 法定書面, not from the
//   contract date. (URL fetched 346920; the page identifies itself as 17196.)
// - 日本しろあり対策協会 倫理綱領 (令和7年12月22日): 「虚偽や誤解を招くような表示・
//   広告・説明等を行わない」, 「契約内容・施工方法・保証条件等を明確にし」.
// - しろあり防除施工士規程: registered by the 協会 after its exam; valid 3 years
//   (first registration 3年6ヶ月); renewal needs the 防除施工講習 within 6 months
//   before expiry.
// - 薬剤・工法認定 規程集 (令和8年9月): 認定 after 性能及び安全性の審査 (木材保存剤等
//   審査会) and 認定委員会 review of 効力や安全性; types 予防駆除剤・予防剤・駆除剤・
//   土壌処理剤; approvals expire (on 12月31日) and lapse without renewal.
// - 防除施工標準仕様書 (rev. 平成26年12月4日): 「5年を目途に再処理」; wood within
//   1 m of the 基礎天端 (大壁造); 居住者に施工内容・使用薬剤などを充分に説明; pets and
//   houseplants moved away.
// - 乾材シロアリの総合管理システム (平成20年3月): 穿孔注入・塗布吹付けだけでは
//   「防除効果に対する保証は行わない」; inspections every 1-3 months in the year of
//   treatment, then at least yearly.
// - Marketplaces (aumo 2026-07-06, ミツモア, くらしのマーケット): 5-year warranties
//   commonly advertised (platform/company claims, not official).
// Top articles (see PR): uravation 害虫駆除 (2026-08-31), StockSun (2026-11-11),
// aumo (2026-07-06), Fyve (2026-03-27), ミツモア, くらしのマーケット / Cube Creative
// (upd 2026-12), Texta (2025-03), Scorpion (2025-07-23), Jobber (upd 2026-09-18),
// Ignite Digital (2026-07-10), Think Profits (undated), eesel (2026-01-27).
// adsx not readable. e-Gov/wikibooks text of 建築基準法施行令 第49条 not readable:
// not cited.
// Not stated (not verified): price ranges as fact, swarming months, a legal
// licence for termite work, the 2023 consultation increase quoted by uravation,
// that any chemical is harmless.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  kokusen: "https://www.kokusen.go.jp/news/data/n-20180301_1.html",
  osaka: "https://www.pref.osaka.lg.jp/faq/faq_002103.html",
  shiga: "https://www.pref.shiga.lg.jp/shohi/jirei/346920.html",
  rinri: "https://www.hakutaikyo.or.jp/contents/uploads/rinri_kouryou.pdf",
  sekoshi: "https://hakutaikyo.or.jp/contents/uploads/sekoshikitei.pdf",
  yakuzai: "https://www.hakutaikyo.or.jp/contents/uploads/yakuzai_kitei.pdf",
  shiyousho: "https://www.hakutaikyo.or.jp/contents/uploads/h21shiyousho.pdf",
  kanzai: "https://www.hakutaikyo.or.jp/boujo/files/sougoukanri.pdf",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  homeConstruction: "https://schema.org/HomeAndConstructionBusiness",
  service: "https://schema.org/Service",
  uravation: "https://uravation.com/llmo/gaichu-kujo-llmo-taisaku/",
  stocksun: "https://stock-sun.com/?p=157876",
  aumo: "https://aumo.jp/articles/1938921",
  fyve: "https://fyve.co.jp/blog/ai-search-era-sme-hp-strategy",
  meetsmore: "https://meetsmore.com/services/termite-control",
  curama: "https://curama.jp/pest/termite/chiba/42/3/",
  cube: "https://cubecreative.design/blog/pest-control-marketing/ai-engine-optimization",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/pest-and-wildlife-control/termite-control-services",
  scorpion: "https://www.scorpion.co/pest-control/insights/blog/verticals/pest-control/how-ai-is-changing-pest-control-seo-and-what-to-/",
  jobber: "https://getjobber.com/academy/pest-control/pest-control-seo/",
  ignite: "https://ignitedigital.com/?p=148136",
  thinkprofits: "https://thinkprofits.com/aeo-services/pest-control/",
  eesel: "https://www.eesel.ai/blog/seo-for-pest-control",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例白蟻防除株式会社（例）",
      "description": "◯◯市のシロアリ防除の会社です。公益社団法人日本しろあり対策協会の登録施工業者で、施工はしろあり防除施工士（在籍3名）が行います。床下の点検はご依頼を受けてから伺い、飛び込みの訪問はしていません。使う薬剤は協会の認定薬剤で、製品名と認定番号を見積書に書きます。",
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
      "name": "既存住宅のシロアリ予防・駆除（薬剤の散布・注入、床面積60㎡まで）",
      "serviceType": "シロアリ防除",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯市",
      "offers": {
        "@type": "Offer",
        "price": "99000",
        "priceCurrency": "JPY",
        "description": "当社の料金の例（税込）。床下の木部の処理と、基礎の内側の土壌の処理を含みます。床下点検口の新設、防湿シート、被害を受けた木材の交換は別です。保証は施工の日から5年で、再発したときの再施工が対象です。年1回の無料点検を受けていることが条件です。"
      }
    },
    {
      "@type": "Service",
      "name": "床下の点検と報告書（写真つき）",
      "serviceType": "シロアリ点検",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "JPY",
        "description": "ご依頼を受けて伺います。撮影した日と場所を書いた写真の報告書をお渡しし、その日に契約をお願いすることはありません。"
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
      "name": "Example Termite Control Co.",
      "description": "Termite control company in Example City. Member of the national termite control association; all work is done by our three certified termite technicians. We inspect only when you ask us to and never canvass door to door. We use association-approved products and write the product name and approval number on every quote.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Sa 09:00-18:00",
      "areaServed": ["Example City", "Example Town"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Termite prevention and treatment for an existing house (up to 60 m² floor area)",
      "serviceType": "Termite control",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example City",
      "offers": {
        "@type": "Offer",
        "price": "650",
        "priceCurrency": "USD",
        "description": "Example of our price, tax included. Covers treatment of the timber under the floor and of the soil inside the foundation. A new crawl-space hatch, a moisture barrier and replacing damaged timber are extra. Five-year warranty from the treatment date, covering re-treatment if termites return, on condition that the free yearly inspection is kept."
      }
    },
    {
      "@type": "Service",
      "name": "Under-floor inspection with photo report",
      "serviceType": "Termite inspection",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "description": "On request only. You receive a photo report with the date and place of each photo, and we never ask you to sign on the day."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 点検・資格・薬剤・保証・料金のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## シロアリ防除の点検・薬剤・保証';
    $lines[] = '';
    $lines[] = '- [床下の点検の受け方と、報告書の見本](https://example.jp/inspection/)';
    $lines[] = '- [施工する人の資格と、協会の登録](https://example.jp/staff/)';
    $lines[] = '- [使う薬剤と、施工の日の過ごし方](https://example.jp/chemicals/)';
    $lines[] = '- [保証の期間・対象・条件と、定期点検](https://example.jp/warranty/)';
    $lines[] = '- [料金の決まり方と、別になる費用](https://example.jp/price/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the inspection, staff, chemicals, warranty and price pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Termite control: inspection, chemicals and warranty';
    $lines[] = '';
    $lines[] = '- [How we inspect, with a sample report](https://example.com/inspection/)';
    $lines[] = '- [Who does the work: certifications and association membership](https://example.com/staff/)';
    $lines[] = '- [The products we use, and your day of treatment](https://example.com/chemicals/)';
    $lines[] = '- [Warranty: length, scope, conditions and inspections](https://example.com/warranty/)';
    $lines[] = '- [How the price is built, and what costs extra](https://example.com/price/)';
    return $lines;
});`;

export default {
  slug: "termite-pest-control-ai-search",
  targetQueries: [
    "シロアリ駆除 AI検索対策",
    "シロアリ業者 LLMO",
    "シロアリ 点検 業者 選び方 ChatGPT",
    "termite control company AI search optimization",
    "pest control ChatGPT recommendations",
    "termite company SEO schema",
  ],
  related: ["emergency-home-repair-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "agency-reviews-testimonials-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "シロアリ防除業者のAI検索対策：点検・薬剤・保証をAIに | Nurevo",
      description: "シロアリ防除・駆除業者のAI検索対策。点検の受け方と点検商法との違い、しろあり防除施工士、認定薬剤と施工の日の安全、保証の期間・対象・条件、料金の決まり方を、構造化データとWordPressの手順つきで。",
      h1: "シロアリ防除・駆除業者のAI検索対策：点検の受け方、資格、薬剤の安全、保証の条件をAIに正しく読ませる手順",
      lead: "シロアリ防除の会社のAI検索対策（AEO）でいちばん大事なのは、「点検はどう頼めばよく、その場で契約を迫られないか」「誰が、どの薬剤で、家族やペットにどう気をつけて施工するのか」「保証は何年で、何が対象で、どんな条件があるのか」を、会社のページに条件つきで書くことです。シロアリは「無料で床下を点検します」という訪問販売のトラブルが多い分野なので、AIに業者を聞く人は、安さより先に、信用していい会社かどうかを知りたがっています。公的な機関と業界団体の公開資料にそってこれを書き、同じ事実を構造化データとllms.txtにも出すと、AIが会社の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月13日（JST）。国民生活センター・大阪府・滋賀県のページと、公益社団法人日本しろあり対策協会の公開資料、本文で取り上げた上位の記事は、リンク先で2026年12月13日に確認しました。協会の規程や仕様書は改定されることがあるので、ページに書く前に最新のものを確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが会社の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。",
      ],
      sections: [
        {
          heading: "シロアリの業者を探す人がAIに聞くこと：頼む前に確かめる6つの事実",
          paragraphs: [
            "シロアリの業者を探す人は、羽アリを見た、床がきしむ、新築から5年たった、売却の前に調べたい、訪問してきた業者に「床下にシロアリがいる」と言われた、のどれかの場面にいます。最後の場面では、その業者が本当のことを言っているかをAIに確かめようとします。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["点検と勧誘", "「無料で床下を点検すると言われた。頼んで大丈夫？」", "点検は依頼を受けてからか、写真の見せ方、その場で契約を求めないこと、クーリング・オフの説明"],
              ["誰が施工するか", "「シロアリ駆除に資格はある？この会社は？」", "しろあり防除施工士の人数、協会の登録施工業者かどうか"],
              ["薬剤の安全", "「子どもや犬がいるけど、薬剤は大丈夫？」", "使う薬剤の製品名と認定番号、散布する場所、施工の日の過ごし方"],
              ["保証", "「保証は何年？再発したらどうなる？」", "期間、対象（再施工か、修理費の補償か）、条件（定期点検）、対象外"],
              ["費用", "「シロアリ予防はいくら？見積もりに何が入る？」", "面積と工法で決まる式、含むもの・別のもの、再処理の費用"],
              ["時期", "「前の処理から何年で、もう一度やるべき？」", "再処理の目安（協会の仕様書では5年が目途）と、定期点検の頻度"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月13日に、「シロアリ駆除 AI検索対策」「害虫駆除 LLMO」「シロアリ駆除 業者 選び方」「pest control AI search」「termite control SEO」などで上位の記事を、日本語と英語で15本選び、14本を読みました（1本は取得できず）。害虫駆除のAI検索対策をいちばん具体的に扱っていたのは、[uravationの記事](${SRC.uravation})（2026年8月31日）です。害虫ごとにページを分ける、料金を「総額が決まる式」で書く、再発保証を「何をやり直すか」で定義する、「100%安全」と書かない、という方針は的確です。一方で、構造化データのコードとWordPressの手順はなく、シロアリに固有の点検商法の問題、協会の資格や認定薬剤、保証の年数には触れていません。`,
            `[StockSun](${SRC.stocksun})（2026年11月11日更新）は集客の手段を9つ比べていますが、AI検索はほとんど扱っていません。[aumo](${SRC.aumo})（2026年7月6日更新）の業者の選び方は「料金の明記・見積書・アフターサポート・事前調査」を挙げていますが、料金の表は2022年のもので、各社の自己申告です。[ミツモア](${SRC.meetsmore})と[くらしのマーケット](${SRC.curama})は比較サイトで、相場の数字に公的な出典はありません。[Fyve](${SRC.fyve})（2026年3月27日）は中小企業全般の話です。英語では、[Cube Creative](${SRC.cube})（2026年12月更新）がAIが業者を選ぶときに見る点を調査の出典つきで整理し、[Jobber](${SRC.jobber})（2026年9月18日更新）がSEOの9つの手順を書いていますが、どちらも構造化データのコード、薬剤の安全、保証の書き方はありません。[Texta](${SRC.texta})（2025年3月）は口コミの件数と星の基準を出典なしで示し、[Ignite Digital](${SRC.ignite})（2026年7月10日）は数字の多くに出典がありません。[Scorpion](${SRC.scorpion})（2025年7月23日）、[Think Profits](${SRC.thinkprofits})、[eesel](${SRC.eesel})（2026年1月27日）も、従来のローカルSEOとAI検索の基本です。この記事では、点検の受け方の書き方、協会の資格と認定薬剤、施工の日の安全、保証の期間・対象・条件の表、料金の式、構造化データ、WordPressの手順、確かめ方を、公的な機関と協会の資料にそって足しました。`,
          ],
        },
        {
          heading: "点検の受け方：点検商法と違うことを、ページで先に書く",
          paragraphs: [
            `国民生活センターは、「無料で点検する」と訪ねてきて不安をあおり、必要のない工事やサービスを契約させる「点検商法」に注意を呼びかけています。床下の点検のあとに防虫などを勧める例も挙げ、訪問販売の相談は2016年度に2,400件、契約した人の年代は70代が31.6%、80代が27%、60代が20.6%でした。助言として、「点検させてほしい」と訪ねてくる業者には応対しない、その場で契約しない、クーリング・オフができる、を挙げています（[国民生活センター：点検商法](${SRC.kokusen})、2018年3月1日）。`,
            `大阪府は、床下点検に来た訪問販売の業者に「床下にシロアリがいる」と言われて駆除を頼んだ相談に、特定商取引法により、契約書面か申込書面を受け取った日を含む8日以内ならクーリング・オフでき、契約書面を受け取っていなければいつでもできる、と答えています（[大阪府：よくある質問](${SRC.osaka})、2026年11月13日更新）。滋賀県は、訪問してきた人が床下に入ったあと「シロアリに食われた柱の写真」を見せ、駆除と床下換気扇と調湿剤を契約させた例を紹介しています（[滋賀県：様々な点検商法](${SRC.shiga})、2025年10月24日更新）。`,
            "こうした情報がAIの回答にも出てくる以上、まじめな会社ほど、自社がどう違うかをページで先に書いておくことが大事です。AIに「この会社の点検は大丈夫？」と聞かれたとき、ページに書いてある方針がそのまま答えの材料になります。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも依頼する人にも伝わる書き方"],
            rows: [
              ["「近くで工事中なので、無料で点検します」（チラシ・訪問）", "「点検は、お電話かフォームでご依頼をいただいてから伺います。こちらから飛び込みで訪問することはありません」"],
              ["「床下は被害だらけでした」（写真だけ）", "「報告書の写真には、撮影した日と場所（床下の位置図）を書きます。被害がない場合も、そのままお伝えします」"],
              ["「今日決めれば半額」", "「点検の日に契約をお願いすることはありません。見積書をお持ち帰りいただき、ご家族と相談してください」"],
              ["（クーリング・オフに触れない）", "「訪問販売にあたる契約では、書面を受け取った日を含めて8日以内ならクーリング・オフできます。書面にも記載しています」"],
            ],
            caption: "書き換えの例です。クーリング・オフの対象かどうかは契約の形によって変わるので、消費生活センターや弁護士に確かめてください。",
          },
        },
        {
          heading: "誰が施工するか：しろあり防除施工士と、協会の登録",
          paragraphs: [
            `シロアリ防除の資格としてよく挙がるのは、公益社団法人日本しろあり対策協会の「しろあり防除施工士」です。協会の規程では、協会の資格検定試験に合格して登録した人で、登録は3年間有効（最初の登録は3年6か月）、更新には期限前6か月以内に協会の防除施工講習を受ける必要があります（[しろあり防除施工士規程](${SRC.sekoshi})）。これは協会の登録で、法律で施工に義務づけられた免許ではありません。ページでは「法律で必要な資格」と書かず、協会の登録であることと、在籍する人数、登録の有効期限を書きます。`,
            `協会は2025年12月22日に定めた倫理綱領で、「虚偽や誤解を招くような表示・広告・説明等を行わない」こと、「契約内容・施工方法・保証条件等を明確に」することを掲げています（[日本しろあり対策協会 倫理綱領](${SRC.rinri})）。会員である会社は、ページの書き方そのものをこの綱領にそろえると、AIにも依頼する人にも一貫した会社として伝わります。会員でない会社は、会員であるかのような書き方を避け、自社の研修や施工の基準を具体的に書きます。`,
          ],
        },
        {
          heading: "薬剤の安全：「無害」と書かず、製品名と施工の日の過ごし方を書く",
          paragraphs: [
            `協会は、シロアリ防除の薬剤を、審査会による性能と安全性の審査と、認定委員会による現場での効力や安全性などの審査を経て認定しています。種類は予防駆除剤・予防剤・駆除剤・土壌処理剤に分かれ、認定には有効期限があり、更新しなければ失効します（[薬剤・工法認定 規程集](${SRC.yakuzai})、2026年9月）。ページには「協会の認定薬剤を使用」とだけ書くより、使う製品名と認定番号を書き、期限の切れた認定を書いたままにしないようにします。`,
            `協会の防除施工標準仕様書は、既存の住宅では「居住者に対して、施工内容、使用薬剤などを充分に説明してから施工する」こととし、ペットや観葉植物を移すことも定めています（[防除施工標準仕様書](${SRC.shiyousho})、2014年12月4日改定版）。AIに「子どもや犬がいても大丈夫？」と聞かれたときに答えられるよう、施工の日の過ごし方を具体的に書きます。「人体に無害」「100%安全」のような断定は、根拠を示せないので避けます。`,
          ],
          list: [
            "使う薬剤：製品名、薬剤の種類（予防駆除剤・土壌処理剤など）、協会の認定番号と有効期限。ベイト工法なども使うなら、工法ごとに分けて書く。",
            "散布・注入する場所：床下の木部、基礎の内側の土壌など。室内に散布しないなら、そう書く。",
            "施工の日に頼むこと：ペット・観葉植物・水槽を移す、窓を開ける・換気する時間、床下点検口のまわりを空ける。",
            "においや体調が気になるときの連絡先と、製品の安全データシート（SDS）を見せられるかどうか。",
          ],
        },
        {
          heading: "保証：年数だけでなく、対象・条件・対象外を表にする",
          paragraphs: [
            `協会の防除施工標準仕様書は、新築・既存の住宅とも「5年を目途に再処理」するとしています（[防除施工標準仕様書](${SRC.shiyousho})）。比較サイトでも5年の保証を掲げる業者が多く見られますが（例：[aumo](${SRC.aumo})、[ミツモア](${SRC.meetsmore})）、これは各社の条件で、公的に決まった保証ではありません。AIが「5年保証」とだけ答えると、修理費まで補償されると受け取る人もいるので、保証の中身を分けて書きます。`,
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["期間", "いつからいつまでか", "「施工の日から5年」"],
              ["対象", "再発したときの再施工か、被害を受けた木材や家の修理費の補償か、その上限", "「再発したときの再施工（無料）。建物の修理費の補償は上限◯万円まで」"],
              ["条件", "定期点検を受けること、増改築や床下の工事をしたときの扱い", "「年1回の無料点検を受けていること。床下に手を入れる工事をした場合はご連絡ください」"],
              ["対象外", "保証しない種類や工法", "「乾材シロアリ（アメリカカンザイシロアリなど）は、この保証の対象外です」"],
              ["保証書", "誰が発行し、売却や相続のときに引き継げるか", "「保証書は当社が発行します。家を売るときの引き継ぎはご相談ください」"],
            ],
            caption: "書き方の例です。期間・上限・条件は自社の保証書とそろえてください。",
          },
          after: [
            `乾材シロアリは、床下から上がってくる種類とは防除の方法が違います。協会の「乾材シロアリの総合管理システム」は、穿孔注入や塗布・吹付けだけの処理では「防除効果に対する保証は行わない」とし、処理の年は1〜3か月に1回、その後も年1回以上の点検を求めています（[乾材シロアリの総合管理システム](${SRC.kanzai})、2008年3月）。乾材シロアリも扱う会社は、通常の保証と分けて書くと、AIが取り違えにくくなります。`,
          ],
        },
        {
          heading: "料金：相場の数字より、決まり方の式と別になる費用を書く",
          paragraphs: [
            "AIに「シロアリ予防はいくら？」と聞かれたとき、AIは比較サイトの坪単価などを答えることはできても、あなたの会社でいくらかは答えられません。全国の公的な相場の統計も見当たりません。会社のページでは、料金が何で決まり、何が含まれ、何が別になるかを、税込の例と一緒に書きます。",
          ],
          table: {
            head: ["料金を決める軸", "書くこと"],
            rows: [
              ["面積", "1階の床面積（㎡か坪）あたりの単価か、面積の区切りごとの金額。どの面積で測るか"],
              ["工法", "薬剤の散布・注入、土壌の処理、ベイト工法など、工法ごとの料金と、それぞれの保証"],
              ["予防か駆除か", "被害がないときの予防と、被害があるときの駆除で、料金や作業が変わるか"],
              ["別になる費用", "床下点検口の新設、防湿シート・防カビ、被害を受けた木材の交換、床下に入れない場所の処理"],
              ["再処理・定期点検", "5年後の再処理の料金、保証期間中の点検が無料か"],
            ],
            caption: "軸は書き方の例です。自社の見積書の項目名とそろえてください。",
          },
          after: [
            "床下に入れない、点検口がないなど、現地を見ないと決まらない条件は、「点検のあとに見積書を出します」と書いたうえで、決まり方を説明します。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)に、ハチやネズミなど急ぎの駆除の料金の表示は[駆けつけ修理のAI検索対策](/guide/emergency-home-repair-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "構造化データ：HomeAndConstructionBusiness と、工法ごとの Service で",
          paragraphs: [
            `schema.orgには、シロアリや害虫の防除の会社だけのための型は見当たりません。会社は住宅関係の [HomeAndConstructionBusiness](${SRC.homeConstruction}) で出し、既存住宅の予防・駆除、新築の防蟻処理、床下の点検などを [Service](${SRC.service}) と Offer で出して、本文の表と同じ事実を渡すのが素直な形です。説明（description）には、協会の登録、施工士の人数、依頼を受けてから点検に伺う方針、使う薬剤の扱いを書きます。`,
            `Offer の description には、含むもの・別のもの・保証の期間と条件を書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressのシロアリ防除の会社のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選び、設定画面の「業種（schema.org型）」を HomeAndConstructionBusiness にします。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、協会の登録、施工士の人数、対応エリア、依頼を受けてから点検に伺うことを1〜2文で書きます。",
            "既存住宅の予防・駆除、新築の防蟻処理、ベイト工法、床下の点検などを「サービス」に登録します（最大20件）。名前に条件（工法・面積）を入れ、価格・URL・説明を入れて、説明に含むもの・別のもの・保証の期間と条件を書きます。サービスはllms.txtにも載ります。",
            "「点検の日に契約しないといけませんか」「子どもやペットがいても大丈夫ですか」「保証は何が対象ですか」「前の処理から何年で再処理しますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を点検や保証のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "点検・資格・薬剤・保証・料金のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。お客様の声の載せ方は[口コミ・お客様の声のAI検索対策](/guide/agency-reviews-testimonials-ai-search/)を参考にしてください。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "点検は依頼を受けてから伺うこと、飛び込みで訪問しないこと、点検の日に契約を求めないことが書かれている。",
            "点検の報告書の写真に撮影した日と場所を書くこと、被害がなければそう伝えることが書かれている。",
            "訪問販売にあたる契約でのクーリング・オフ（書面を受け取った日を含めて8日以内）に触れている。",
            "しろあり防除施工士の人数と、協会の登録であること（法律の免許ではないこと）が正しく書かれている。会員でないのに会員のように見える表現がない。",
            "使う薬剤の製品名・種類・認定番号と有効期限が書かれ、期限の切れた認定が残っていない。",
            "施工の日の過ごし方（ペット・換気・連絡先）が書かれ、「無害」「100%安全」の断定がない。",
            "保証の期間・対象・条件・対象外が表で書かれ、乾材シロアリの扱いがわかる。",
            "料金の決まり方と、別になる費用、再処理の料金が税込で書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（HomeAndConstructionBusiness＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "協会の規程・仕様書・自治体の案内を確かめた日を書いた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、依頼する人が聞きそうな質問をAIに投げます。「◯◯市 シロアリ 予防 業者」「◯◯市 シロアリ 点検 信頼できる」「シロアリ 薬剤 ペット ◯◯市」のような、地域と心配ごとを組み合わせた質問で会社の名前が出るか、出たときに点検の方針、資格、薬剤、保証の条件を正しく答えているかを見ます。保証の対象を広く答えていたり、協会の登録を法律の免許と答えていたり、比較サイトの相場を会社の料金として答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（会社の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "シロアリ防除の会社のAI検索対策は、何から始めればいいですか？", a: "まず、点検の受け方（依頼を受けてから伺う、その日に契約を求めない）、施工する人の資格、使う薬剤と施工の日の過ごし方、保証の期間・対象・条件、料金の決まり方を、会社のページに書きます。そのあと、同じ事実を構造化データ（HomeAndConstructionBusiness＋Service）とllms.txtに出します。" },
        { q: "点検商法と間違われないために、何を書けばいいですか？", a: "点検は依頼を受けてから伺い、飛び込みで訪問しないこと、報告書の写真に撮影した日と場所を書くこと、点検の日に契約を求めないこと、訪問販売にあたる契約ではクーリング・オフ（書面を受け取った日を含めて8日以内）ができることを書きます。" },
        { q: "しろあり防除施工士は、法律で必要な資格ですか？", a: "日本しろあり対策協会が試験と講習で登録する資格で、登録は3年間有効です（最初は3年6か月）。法律で施工に義務づけられた免許ではないので、「協会の登録」と正しく書き、在籍する人数と有効期限を添えます。" },
        { q: "薬剤の安全は、どう書けばいいですか？", a: "「無害」と断定せず、使う製品名・種類・協会の認定番号、散布する場所、施工の日に頼むこと（ペットや観葉植物を移す、換気）と連絡先を書きます。協会の標準仕様書も、施工内容と使用薬剤を居住者に説明してから施工するよう定めています。" },
        { q: "保証は5年と書けば十分ですか？", a: "足りません。期間に加えて、対象（再発時の再施工か、修理費の補償とその上限か）、条件（定期点検を受けることなど）、対象外（乾材シロアリなど）を表で書きます。協会の仕様書は5年を目途に再処理するとしていますが、保証の中身は各社が決めるものです。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、点検の方針・資格・薬剤・保証の事実をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが会社のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでシロアリ防除のサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社や、記事で触れた会社・団体と提携していません。",
    },
    en: {
      title: "AI Search for Termite Control: Inspection, Safety, Warranty | Nurevo",
      description: "AEO for termite and pest control companies: show how you inspect, who is certified, which products you use and how residents stay safe, and what your warranty covers.",
      h1: "AI search for termite control companies: getting AI to read your inspection policy, certifications, chemical safety and warranty terms correctly",
      lead: "AI search optimization (AEO) for a termite control company comes down to writing, with conditions, \"how to book an inspection and whether anyone will push you to sign\", \"who does the work, with which product, and how family and pets are protected\", and \"how long the warranty runs, what it covers and on what conditions\". Termite control is a field with many complaints about door-to-door \"free under-floor inspections\", so people who ask AI for a company want to know whether it can be trusted before they ask what it costs. Write those facts in line with public agencies and the industry association, and publish the same facts in structured data and llms.txt, so AI is less likely to get your facts wrong.",
      intro: [
        "Written December 13, 2026 (JST). Nurevo is based in Japan, so the examples use Japanese sources: the National Consumer Affairs Center of Japan, Osaka and Shiga prefectures, and the Japan Termite Control Association (日本しろあり対策協会), whose rules and specifications are public. We checked them and the top-ranking articles cited here on December 13, 2026. The page structure applies to termite and pest control companies anywhere; check the licensing, chemical and consumer rules of your own country.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a termite company: six facts",
          paragraphs: [
            "People looking for a termite company have usually seen swarmers, noticed a soft or creaking floor, reached five years since the house was built, want a check before selling, or were told by a visiting salesperson that \"there are termites under your floor\". In that last case they ask AI whether the visitor is telling the truth. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Inspection and sales pressure", "\"Someone offered a free under-floor inspection. Is that safe?\"", "Whether you inspect only on request, how photos are shown, no same-day contract, cooling-off explained"],
              ["Who does the work", "\"Is there a qualification for termite control? Does this company have it?\"", "Number of certified technicians, association membership"],
              ["Chemical safety", "\"We have kids and a dog. Is the treatment safe?\"", "Product name and approval number, where it is applied, what to do on the day"],
              ["Warranty", "\"How many years is the warranty? What if they come back?\"", "Length, scope (re-treatment or repair costs), conditions (inspections), exclusions"],
              ["Cost", "\"How much is termite prevention? What does the quote include?\"", "How the price is built from area and method, what is included or extra, re-treatment cost"],
              ["Timing", "\"How many years after the last treatment should we redo it?\"", "Re-treatment interval (about five years in the association's specification), inspection frequency"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 13, 2026 we picked 15 top-ranking Japanese and English articles for queries such as "pest control AI search", "termite control SEO" and their Japanese equivalents, and read 14 (one could not be fetched). The most specific on AI search for pest control is a Japanese article by [Uravation](${SRC.uravation}) (August 31, 2026). Its advice to split pages by pest, publish the formula that sets the total price, define a re-treatment warranty by what is redone, and avoid "100% safe" is sound. But it has no structured data code or WordPress steps, and does not cover the inspection scams typical of termite work, the association's certification and approved products, or warranty length.`,
            `[StockSun](${SRC.stocksun}) (updated November 11, 2026) compares nine marketing channels but barely mentions AI search. [aumo](${SRC.aumo}) (updated July 6, 2026) lists what to compare when choosing a company, but its price table dates from 2022 and is self-reported. [Meetsmore](${SRC.meetsmore}) and [Curama](${SRC.curama}) are marketplaces whose price ranges have no official source, and [Fyve](${SRC.fyve}) (March 27, 2026) covers small businesses in general. In English, [Cube Creative](${SRC.cube}) (updated December 2026) sets out what AI checks before naming a company, with sourced surveys, and [Jobber](${SRC.jobber}) (updated September 18, 2026) gives nine SEO steps; neither has schema code or anything on chemical safety or warranty wording. [Texta](${SRC.texta}) (March 2025) gives review thresholds without sources, and most figures in [Ignite Digital](${SRC.ignite}) (July 10, 2026) are unsourced. [Scorpion](${SRC.scorpion}) (July 23, 2025), [Think Profits](${SRC.thinkprofits}) and [eesel](${SRC.eesel}) (January 27, 2026) cover classic local SEO and AI basics. This guide adds inspection-policy wording, the association's certification and product approval, safety on treatment day, a warranty table with scope and conditions, a pricing formula, JSON-LD, WordPress steps and a way to check results, all based on public sources.`,
          ],
        },
        {
          heading: "How you inspect: say up front how you differ from inspection scams",
          paragraphs: [
            `Japan's National Consumer Affairs Center warns about "inspection scams": visitors offer a free check of the roof or under the floor, stoke fear and sell work that is not needed. Its examples include pest-control pitches after an under-floor check. Door-to-door sales complaints in this category numbered 2,400 in fiscal 2016, and 31.6% of the people who signed were in their 70s, 27% in their 80s and 20.6% in their 60s. Its advice: do not deal with visitors who ask to inspect, do not sign on the spot, and remember that cooling-off is possible ([National Consumer Affairs Center: inspection scams](${SRC.kokusen}), March 1, 2018).`,
            `Osaka Prefecture answers a case in which a door-to-door salesperson said "there are termites under your floor": under the Act on Specified Commercial Transactions, the contract can be cancelled within eight days counting the day the written contract or application was received, and at any time if no written contract was given ([Osaka Prefecture FAQ](${SRC.osaka}), updated November 13, 2026). Shiga Prefecture describes a visitor who crawled under the floor, showed "a photo of a pillar eaten by termites" and sold treatment, an under-floor fan and a moisture absorber ([Shiga Prefecture: inspection scams](${SRC.shiga}), updated October 24, 2025).`,
            "Because this information also shows up in AI answers, honest companies gain the most by stating on their own pages how they differ. When someone asks AI \"is this company's inspection safe?\", the policy written on your page is what the answer is built from.",
          ],
          table: {
            head: ["Wording to avoid", "Wording that works for AI and customers"],
            rows: [
              ["\"We're working nearby, so we'll inspect for free\" (flyers, visits)", "\"We inspect only after you call or fill in the form. We never visit uninvited.\""],
              ["\"Your floor is full of damage\" (photos alone)", "\"Every photo in our report shows the date and the location under the floor. If there is no damage, we tell you so.\""],
              ["\"Half price if you decide today\"", "\"We never ask you to sign on inspection day. Take the quote home and talk it over with your family.\""],
              ["(no mention of cooling-off)", "\"Where a contract counts as a door-to-door sale, you can cancel within eight days counting the day you received the paperwork. This is also written on the contract.\""],
            ],
            caption: "Example rewrites. Whether cooling-off applies depends on the contract; confirm with a consumer center or lawyer.",
          },
        },
        {
          heading: "Who does the work: certified technicians and association membership",
          paragraphs: [
            `The qualification most often cited in Japan is the Japan Termite Control Association's "certified termite control technician" (しろあり防除施工士). Under the association's rules, technicians are registered after passing its exam; registration is valid for three years (three and a half for the first), and renewal requires the association's training course within six months before expiry ([technician rules](${SRC.sekoshi})). This is an association registration, not a licence the law requires for the work. Do not call it "legally required": state that it is an association registration, how many technicians you employ and when their registrations expire.`,
            `The association's code of ethics, adopted December 22, 2025, commits members not to make false or misleading claims in displays, advertising or explanations, and to make contract terms, methods and warranty conditions clear ([code of ethics](${SRC.rinri})). Members who write their pages to that standard come across as consistent to both AI and customers. Non-members should avoid wording that implies membership and describe their own training and standards instead.`,
          ],
        },
        {
          heading: "Chemical safety: name the product and the day's routine instead of saying \"harmless\"",
          paragraphs: [
            `The association approves termite control products after a review panel examines performance and safety and an approval committee reviews efficacy and safety in the field. Products are classed as prevention-and-treatment, prevention, treatment and soil-treatment agents; approvals expire and lapse unless renewed ([product and method approval rules](${SRC.yakuzai}), September 2026). Rather than writing only "we use approved products", list the product name and approval number, and never leave an expired approval on the page.`,
            `The association's standard treatment specification says that in existing homes, work begins only after the method and the products have been fully explained to the residents, and that pets and houseplants are moved away ([standard specification](${SRC.shiyousho}), revision of December 4, 2014). Describe the day of treatment concretely so AI can answer "is it safe with kids and a dog?". Avoid absolute claims such as "harmless to people" or "100% safe", which you cannot back up.`,
          ],
          list: [
            "Products used: product name, type (prevention and treatment, soil treatment and so on), approval number and expiry. If you also use bait systems, describe each method separately.",
            "Where it is applied: timber under the floor, soil inside the foundation and so on. If nothing is applied indoors, say so.",
            "What you ask of residents on the day: moving pets, houseplants and aquariums, when to open windows and ventilate, clearing the area around the crawl-space hatch.",
            "Whom to contact about odours or feeling unwell, and whether you can show the product's safety data sheet (SDS).",
          ],
        },
        {
          heading: "Warranty: tabulate scope, conditions and exclusions, not just the years",
          paragraphs: [
            `The association's standard specification calls for re-treatment "after about five years" in both new and existing homes ([standard specification](${SRC.shiyousho})). Many companies on comparison sites advertise five-year warranties (for example [aumo](${SRC.aumo}) and [Meetsmore](${SRC.meetsmore})), but these are each company's own terms, not an official warranty. If AI just says "five-year warranty", some readers assume repair costs are covered too, so spell out what the warranty contains.`,
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Length", "From when to when", "\"Five years from the treatment date\""],
              ["Scope", "Re-treatment if termites return, or compensation for damaged timber or house repairs, and its cap", "\"Free re-treatment if termites return. Building repairs covered up to a cap of [amount]\""],
              ["Conditions", "Keeping inspections, and what happens after renovations or under-floor work", "\"Valid while you keep the free yearly inspection. Tell us before any under-floor work.\""],
              ["Exclusions", "Species or methods you do not warrant", "\"Drywood termites (such as the western drywood termite) are not covered by this warranty.\""],
              ["Certificate", "Who issues it, and whether it transfers on sale or inheritance", "\"We issue the warranty certificate. Ask us about transferring it when you sell.\""],
            ],
            caption: "Example wording. Match length, caps and conditions to your own warranty certificate.",
          },
          after: [
            `Drywood termites are controlled differently from the species that come up from the soil. The association's integrated management system for drywood termites states that injection or surface application alone carries no warranty of control, and calls for inspections every one to three months in the treatment year and at least yearly after that ([drywood termite management system](${SRC.kanzai}), March 2008). If you also treat drywood termites, describe that separately from your standard warranty so AI does not mix them up.`,
          ],
        },
        {
          heading: "Price: publish the formula and the extras, not a market rate",
          paragraphs: [
            "When asked \"how much is termite prevention?\", AI can quote per-area prices from comparison sites but cannot say what your company charges. There is no official nationwide price statistic either. On your pages, explain what sets the price, what is included and what is extra, with tax-inclusive examples.",
          ],
          table: {
            head: ["What sets the price", "What to write"],
            rows: [
              ["Area", "Rate per square metre (or tsubo) of ground-floor area, or a price per area band, and which area you measure"],
              ["Method", "Price and warranty for each method: spraying or injection, soil treatment, bait systems"],
              ["Prevention or treatment", "Whether price or work differs between prevention with no damage and treatment of active damage"],
              ["Extras", "A new crawl-space hatch, moisture barrier or anti-mould treatment, replacing damaged timber, areas you cannot crawl into"],
              ["Re-treatment and inspections", "The price of re-treatment after five years, and whether inspections during the warranty are free"],
            ],
            caption: "Example items. Match them to the line items on your quotes.",
          },
          after: [
            "For conditions that only a site visit can settle, such as no crawl-space access, say \"we quote after the inspection\" and explain how the price will be decided. Our [pricing page guide](/guide/pricing-page-ai-search/) covers pricing pages in full, and the [emergency home repair guide](/guide/emergency-home-repair-ai-search/) covers price display for urgent jobs such as wasps and rats.",
          ],
        },
        {
          heading: "Structured data: HomeAndConstructionBusiness plus a Service for each method",
          paragraphs: [
            `schema.org does not appear to have a type made for termite or pest control companies. A straightforward approach is to publish the company as [HomeAndConstructionBusiness](${SRC.homeConstruction}) and existing-home prevention and treatment, pre-construction treatment and inspections as [Service](${SRC.service}) with Offer, carrying the same facts as the tables on the page. In the description, state your association membership, the number of certified technicians, your inspect-on-request policy and how you handle products.`,
            `Put what is included, what is extra and the warranty length and conditions in the Offer description. Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text of the page ([Google: AI features and your website](${SRC.googleAiEn})). Prices in the example below illustrate the format and are not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setup steps on a WordPress site for a termite control company",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit).`,
            "In the setup wizard choose \"Professional services\" (lawyers, accountants, agencies and trades), then set \"Business type (schema.org type)\" to HomeAndConstructionBusiness.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, state your association membership, number of technicians, service area and that you inspect only on request, in one or two sentences.",
            "Add existing-home prevention and treatment, pre-construction treatment, bait systems and inspections as Services (up to 20). Put conditions (method, area) in the name, add price, URL and description, and write what is included, what is extra and the warranty terms in the description. Services also appear in llms.txt.",
            "Enter answers to questions such as \"Do I have to sign on inspection day?\", \"Is it safe with children and pets?\", \"What does the warranty cover?\" and \"How many years before re-treatment?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your inspection and warranty pages. See the [FAQ page guide](/guide/faq-page-ai-search/).",
            "To group the inspection, staff, chemical, warranty and price pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see the state of your structured data, llms.txt and AI crawler access. For publishing customer reviews, see the [reviews and testimonials guide](/guide/agency-reviews-testimonials-ai-search/).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "You state that you inspect only on request, never visit uninvited and never ask for a contract on inspection day.",
            "You state that report photos show date and location, and that you say so when there is no damage.",
            "Cooling-off for contracts that count as door-to-door sales (eight days counting the day the paperwork was received) is mentioned.",
            "The number of certified technicians is given, correctly described as an association registration rather than a legal licence. Nothing implies membership you do not have.",
            "Product names, types, approval numbers and expiry dates are listed, with no expired approvals left.",
            "The treatment-day routine (pets, ventilation, contact) is described, with no \"harmless\" or \"100% safe\" claims.",
            "Warranty length, scope, conditions and exclusions are in a table, including how drywood termites are handled.",
            "How the price is built, the extras and the re-treatment price are given with tax included.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (HomeAndConstructionBusiness plus Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You noted the date you checked the association's rules and specifications and the local guidance.",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it gets you right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions customers would ask: \"termite prevention company [city]\", \"trustworthy termite inspection [city]\", \"termite treatment safe for pets [city]\". See whether your company appears, and if it does, whether AI states your inspection policy, certifications, products and warranty conditions correctly. If it describes the warranty too broadly, calls an association registration a legal licence, or quotes a comparison site's rate as your price, find the page wording behind it and fix it.",
            "AI answers change from one run to the next, so ask the same questions several times over a period and keep a record. Nurevo AEO's Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appears. The Pro plan (from USD 99/month) adds beta AI visibility measurement for comparisons and trends (currently Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a termite control company start with AI search?", a: "Write your inspection policy (on request only, no contract on the day), your technicians' certifications, the products you use and the treatment-day routine, your warranty length, scope and conditions, and how your price is built on your pages. Then publish the same facts in structured data (HomeAndConstructionBusiness plus Service) and llms.txt." },
        { q: "What should we write so we are not mistaken for an inspection scam?", a: "State that you inspect only on request and never canvass, that report photos show date and location, that you never ask for a contract on inspection day, and that contracts counting as door-to-door sales can be cancelled within eight days counting the day the paperwork was received." },
        { q: "Is the certified termite control technician a legal requirement?", a: "In Japan it is a registration by the Japan Termite Control Association after its exam and training, valid for three years (three and a half the first time). It is not a licence the law requires for the work, so describe it as an association registration and give the number of technicians and expiry dates." },
        { q: "How should we describe chemical safety?", a: "Do not claim \"harmless\". Give the product name, type and approval number, where it is applied, what residents should do on the day (move pets and plants, ventilate) and whom to contact. The association's standard specification also requires explaining the method and products to residents before work." },
        { q: "Is \"five-year warranty\" enough?", a: "No. Besides the length, tabulate the scope (re-treatment, or repair costs and their cap), conditions (such as keeping inspections) and exclusions (such as drywood termites). The association's specification calls for re-treatment after about five years, but warranty terms are set by each company." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for business type, address, hours, services and FAQs, llms.txt, AI crawler settings, the AEO score and a free monthly AI check are all in the free plan. Paid plans add always-current rules (Standard, USD 20/month) and beta AI visibility measurement (Pro, from USD 99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee placement or ranking. What you can do is publish your inspection policy, certifications, products and warranty in a form AI can read, and keep checking whether you appear and whether the answer is right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your company site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your termite control services and FAQs for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with these companies or with the companies and organisations mentioned in this guide.",
    },
  },
};
