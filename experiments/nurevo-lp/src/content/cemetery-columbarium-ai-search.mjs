// Content page: AI search (AEO) for cemeteries, columbaria (納骨堂) and
// 永代供養墓 / 樹木葬 operators. Industry page.
// Angle: the operator, not the stone shop. What AI needs to answer is who runs
// the place and under what permit, what is paid up front / every year / later,
// and the conditions of 永代供養: after how many years remains move to a shared
// grave (合祀), how many people a plot holds, when the annual fee stops, what
// happens on cancellation, and religious conditions. Separate from
// butsudan-gravestone-shop-ai-search (the stone shop's work and prices), from
// funeral homes (PR #88, unmerged), pricing-page-ai-search, faq-page-ai-search,
// access-directions-parking-ai-search and business-hours-holidays-ai-search.
//
// Written 2026-12-01 8時 (JST). Nurevo AEO facts from the plugin source
// (experiments/webmcp-canary/wordpress-plugin/webmcp-canary, 0.9.2): the wizard
// card "その他" (Other) leaves the type empty; with an address, phone or hours
// the business node is LocalBusiness (webmcp_canary_business_schema_type);
// any schema.org type name typed into 業種（schema.org型） is published as is;
// the webmcp_canary_business_node filter runs after normalisation, so an
// additionalType URL set there is published. Services up to 20 as Service +
// Offer with provider = the business node, also listed in llms.txt.
// Free monthly check: three questions to Perplexity built from type and area,
// never the name. Pro measurement (beta) on Perplexity. Prices: Free 0,
// Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-01):
// - 墓地、埋葬等に関する法律 (MHLW copy of the current text): 第2条5項 墓地 =
//   区域 with the governor's (市長・区長) permit; 第2条6項 納骨堂 = facility
//   holding cremated remains on others' behalf with permit; 第10条1項 operating
//   a 墓地・納骨堂・火葬場 requires the governor's permit.
// - MHLW「墓地経営・管理の指針等について」(生衛発第1764号, 2000-12-06):
//   「契約のうち重要な事項についても書面を作成し」; 標準契約約款に沿った契約条項
//   が「望ましい」; 埋蔵管理委託型 第2条2項「前項の埋蔵から○年を経過したときは、
//   経営者は所定の合葬墓又は納骨堂に焼骨を移すことができる。」; a private survey
//   found 229 cemeteries handling 永代供養墓 in Feb 2000; 使用権型 第5条 管理料,
//   第9条2項1号「○年間管理料を支払わなかった場合」(after a demand and written notice).
// - 国民生活センター 墓・葬儀サービス (更新 2026-07-31, data to 2026-05-31):
//   墓 consultations 2023年度 1,046 / 2024年度 1,018 / 2025年度 1,077. Case:
//   moving parents' remains out of a distant temple's 永代供養墓 → high 離檀料.
// - 鎌倉新書 第16回お墓の消費者全国実態調査 (2025-03-14): survey 2025-01-17〜31,
//   n=1,475 people who bought via いいお墓 in 2024. Bought: 樹木葬 48.5%, 一般墓
//   17.0%, 納骨堂 16.1%, 合祀墓・合葬墓 14.6%. Averages: 一般墓 155.7万円, 樹木葬
//   67.8万円, 納骨堂 79.3万円. Portal buyers only.
// - Google「AI 機能とウェブサイト」(更新 2025-12-31): no extra requirements for
//   AI Overviews / AI Mode; structured data should match visible text.
// - 5W Public Relations, Funeral Services AI Visibility Index 2026 (v2,
//   published 2026-04-04, updated 2026-10-29; measured 2026-10-28): 288 answers
//   (24 questions × 3 runs × ChatGPT, Claude, Gemini, Perplexity); company /
//   brand sites 1,095 of 2,434 citations (45%); AI Overview on 58 of 59 Google
//   searches. US, funeral-focused; no cemetery-specific result.
// - schema-dts 2.1.0 / Google's Cemetery reference: Cemetery extends
//   CivicStructure (a place); no Columbarium type.
// Top articles read 2026-12-01: uravation 霊園・墓石 LLMO (2026-09-27),
// キャククル 霊園・墓地の集客 (upd 2026-10-29), キャククル 納骨堂・永代供養墓
// (2020-08-20, upd 2026-10-29), sungrove 石材店 (upd 2025-10-29), renue 墓石×AI
// (2026-09-16); 5WPR (above), Tribute Technology (2025-07-10), Funeral Guide UK
// (2025-11-04), Parting Pro / Ring Ring Marketing (2026-06-23), PlotBox (2023-08-03),
// webcemeteries (mod 2025-02-14), Texta funeral services & cemeteries (undated).
// Not verified, so not stated: a Google Business Profile category for
// cemeteries, any survey of people using AI to choose a grave, consumption-tax
// treatment of 永代使用料, how long 合祀 usually happens after, whether remains
// can be taken out after 合祀, average 年間管理費, the latest 衛生行政報告例 totals
// (the MHLW figure PDF could not be checked against e-Stat).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  law: "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei15",
  shishin: "https://www.mhlw.go.jp/topics/0104/tp0413-2.html",
  kokusen: "https://www.kokusen.go.jp/soudan_topics/data/sougi.html",
  kamakura: "https://www.kamakura-net.co.jp/newstopics/11248/",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-overviews?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-overviews",
  fiveW: "https://www.5wpr.com/research/funeral-services-ai-visibility-index-2026/",
  cemetery: "https://schema.org/Cemetery",
  gbpGuidelines: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpGuidelinesEn: "https://support.google.com/business/answer/3038177?hl=en",
  uravation: "https://uravation.com/llmo/reien-boseki-llmo-taisaku/",
  caqucle: "https://www.shopowner-support.net/attracting_customers/ceremony/cemetery/",
  caqucleNokotsu: "https://www.shopowner-support.net/?p=16968",
  tribute: "https://www.tributetech.com/ai-is-changing-the-way-families-search-the-web-are-you-ready",
  funeralGuide: "https://www.funeralguide.co.uk/blog/how-funeral-directors-can-appear-ai-assistants",
  plotbox: "https://plotbox.com/blog/3-things-cemeteries-need-to-know-about-seo",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "additionalType": "https://schema.org/Cemetery",
      "@id": "https://example.jp/#organization",
      "name": "例霊園（例）",
      "description": "宗教法人◯◯寺が経営する霊園です（◯◯市の墓地経営許可）。一般墓・樹木葬・永代供養墓があり、宗旨宗派は問いません。永代供養墓は納骨から13年後に合祀墓へ移します。年間管理費と合祀の条件は料金ページに載せています。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "永代供養墓（個別安置13年・その後合祀）",
      "serviceType": "永代供養墓",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "500000",
        "priceCurrency": "JPY",
        "description": "1名分。永代供養料・納骨1回・銘板の彫刻を含みます。年間管理費はかかりません。2名目は1名ごとに◯◯万円。納骨の日から13年後に合祀墓へ移し、合祀のあとは遺骨をお返しできません。法要のお布施は含みません。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "additionalType": "https://schema.org/Cemetery",
      "@id": "https://example.com/#organization",
      "name": "Example Memorial Park",
      "description": "Cemetery and columbarium in Example City, run by the Example Cemetery Trust under a municipal permit. Family plots, niches and a memorial garden; open to all faiths. Annual fees and what happens when a term ends are on our fees page.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Columbarium niche, 20-year term",
      "serviceType": "Columbarium niche",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "3800",
        "priceCurrency": "USD",
        "description": "Holds up to 2 urns. Includes the niche for 20 years, one inurnment and the name plate. Annual care fee $60, stopped once the term ends. After 20 years the ashes are moved to the shared memorial garden unless the family renews; they cannot be returned after that move."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、子テーマ・コードスニペットのプラグインに追加します。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['additionalType'] = 'https://schema.org/Cemetery';
    return $node;
}, 10, 2);`;

const PHP_EN = `// Add to your child theme's functions.php or a code-snippets plugin.
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['additionalType'] = 'https://schema.org/Cemetery';
    return $node;
}, 10, 2);`;

export default {
  slug: "cemetery-columbarium-ai-search",
  targetQueries: [
    "霊園 AI検索対策",
    "納骨堂 永代供養 集客 ChatGPT",
    "樹木葬 LLMO 霊園 ホームページ",
    "cemetery AI search optimization",
    "columbarium get recommended by ChatGPT",
    "cemetery website pricing schema markup",
  ],
  related: ["butsudan-gravestone-shop-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "access-directions-parking-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "霊園・納骨堂のAI検索対策：永代供養の費用と条件 | Nurevo",
      description: "霊園・納骨堂・樹木葬のAI検索対策。経営主体と許可、最初に払うお金・毎年のお金、合祀までの年数、人数、管理費の止まり方、解約を、AIに正しく読ませる書き方と構造化データ・WordPressの設定例。",
      h1: "霊園・納骨堂のAI検索対策：永代供養の費用と、合祀までの年数・人数・管理費の条件をAIに正しく読ませる手順",
      lead: "霊園・納骨堂・樹木葬のAI検索対策（AEO）でいちばん大事なのは、「永代供養◯万円」という値段だけでなく、その値段で何年・何人まで・どの形で納められ、いつ合祀になり、年間管理費がいつまでかかるのかを、区画の種類ごとに文字で書くことです。あわせて、誰が経営する、どの許可を受けた施設かと、宗旨宗派の条件を書きます。そのうえで、同じ事実をGoogleビジネスプロフィールと構造化データ（LocalBusiness＋Cemetery、区画はService）に出します。",
      intro: [
        "作成日：2026年12月1日（JST）。厚生労働省・国民生活センター・鎌倉新書・Googleのページは、本文に記したリンク先で2026年12月1日に確認しました。この記事は法的な助言ではありません。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが霊園や納骨堂の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "霊園・納骨堂がAIに聞かれること",
          paragraphs: [
            `お墓の選ばれ方は変わっています。鎌倉新書が「いいお墓」でお墓を買った人に聞いた2025年の調査（有効回答1,475件）では、買ったお墓は樹木葬が48.5%、一般墓が17.0%、納骨堂が16.1%、合祀墓・合葬墓が14.6%でした。平均の購入価格は、一般墓155.7万円、樹木葬67.8万円、納骨堂79.3万円です。[鎌倉新書「第16回 お墓の消費者全国実態調査（2025年）」（2025年3月14日）](${SRC.kamakura})。ポータル経由で買った人の調査なので全体の割合ではありませんが、跡継ぎのいらないお墓を比べる人が多いことはわかります。`,
            "跡継ぎのいらないお墓は、霊園ごとに条件が大きく違います。そのため、AIに聞かれるのは値段だけでなく「その値段で何がどこまで含まれるか」です。墓石の工事や価格は石材店が答えることなので（[仏壇店・石材店のAI検索対策](/guide/butsudan-gravestone-shop-ai-search/)）、この記事では、霊園・納骨堂・樹木葬を経営する側が答えるべきことに絞ります。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["総額", "「◯◯市の永代供養墓はいくら？ほかにかかるお金は？」", "最初に払うお金の内訳、毎年のお金、あとで払うお金（追加の納骨・彫刻）"],
              ["合祀の時期", "「◯◯霊園の樹木葬は、何年で合祀される？」", "個別に安置する年数、合祀の場所、合祀のあとに遺骨を取り出せるか"],
              ["人数", "「夫婦で入れる納骨堂は？ペットも一緒に入れる？」", "1区画に入れる人数、追加の料金、ペットの扱い"],
              ["管理費", "「年間管理費はいつまで払う？払えなくなったら？」", "金額、払う期間、一括で払う方法、払わなかったときの扱い"],
              ["宗教の条件", "「宗派が違っても入れる？お寺の檀家にならないといけない？」", "宗旨宗派の条件、檀家になる必要の有無、法要の扱い"],
              ["見学・アクセス", "「◯◯霊園は車で行ける？見学は予約がいる？」", "見学の方法、開園時間、駐車場、送迎、バリアフリー"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月1日に、日本語と英語で「霊園 AI検索対策」「納骨堂 集客」「cemetery AI search」などの上位記事を12本読みました。日本語でいちばん近い[uravationの霊園・墓石の記事](${SRC.uravation})（2026年9月）は、総額の内訳や改葬の手続きを詳しく扱っていますが、中心は一般墓の区画で、永代供養墓・樹木葬・納骨堂の「合祀までの年数」「人数」「管理費の止まり方」の書き方はほとんどありません。構造化データは型の名前に触れるだけで、WordPressでの手順もありません。[キャククルの霊園の集客の記事](${SRC.caqucle})と[納骨堂・永代供養墓の記事](${SRC.caqucleNokotsu})は広告の選び方が中心で、AI検索には触れていません。厚生労働省の「墓地経営・管理の指針」と標準契約約款を手がかりにした記事は見つかりませんでした。`,
            `英語では、葬儀の分野のAI登場率を調べた[5W Public Relationsのレポート](${SRC.fiveW})がいちばん具体的で、2026年10月28日にChatGPT・Claude・Gemini・Perplexityの回答288件を調べ、引用の45%（2,434件中1,095件）が企業やブランドのサイト、Googleでは59回の検索のうち58回にAIによる概要が出たと報告しています。ただし米国の葬儀社が中心で、霊園についての結果はありません。[Tribute Technology](${SRC.tribute})（2025年7月）や[Funeral Guide](${SRC.funeralGuide})（2025年11月）は葬儀社向けの一般的な助言で、[PlotBox](${SRC.plotbox})の霊園のSEO記事は2023年のものでAIに触れていません。どの記事にも、永代供養の条件の表、構造化データの例、WordPressの設定、AIの答えの確かめ方はありません。この記事は、これらを埋めます。`,
          ],
        },
        {
          heading: "まず「誰が経営する、どんな施設か」を書く",
          paragraphs: [
            `墓地や納骨堂を経営するには、都道府県知事（市や特別区では市長・区長）の許可が必要です。墓地埋葬法は、納骨堂を「他人の委託をうけて焼骨を収蔵するために、納骨堂として都道府県知事の許可を受けた施設」と定めています。[墓地、埋葬等に関する法律（厚生労働省）](${SRC.law})。民営の霊園では、販売や管理を石材店や会社が受け持ち、経営主体は宗教法人や公益法人ということがよくあります。お客様にとっても、AIにとっても「誰と契約するのか」は大事な事実です。`,
          ],
          list: [
            "経営主体の正式な名前（宗教法人◯◯寺、公益財団法人◯◯など）と、販売・管理を受け持つ会社の名前を分けて書きます。",
            "墓地・納骨堂として許可を受けた自治体の名前を書きます。許可番号を公開している場合はそれも書きます。",
            "施設の種類を、一般墓・樹木葬（区画型・合祀型）・納骨堂（ロッカー型・仏壇型・自動搬送式など）・永代供養墓（合祀墓）のように、実際にあるものだけ並べます。",
            "お寺の境内墓地なら、檀家になる必要があるか、宗旨宗派の条件、法要をお寺に頼む必要があるかを書きます。「宗派不問」と書く場合は、納骨のときの読経などの条件があるかもいっしょに書きます。",
          ],
        },
        {
          heading: "費用は「最初」「毎年」「あとで」の3つに分けて書く",
          paragraphs: [
            "霊園の費用は、払う時期が違うお金が重なっています。「永代供養◯万円〜」だけを大きく書くと、AIはそれを総額として答えてしまうことがあります。区画の種類ごとに、次の3つに分けて書きます。",
          ],
          table: {
            head: ["分け方", "書く項目", "書き方の例"],
            rows: [
              ["最初に払うお金", "永代使用料・永代供養料、墓石や銘板・プレートの代金、納骨の手数料", "樹木葬（2名用区画）：使用料◯◯万円＋プレート彫刻◯万円＝◯◯万円。消費税の扱いも書く"],
              ["毎年払うお金", "年間管理費、護持会費・会費", "年間管理費◯,◯◯◯円（税込）。合祀したあとはかかりません"],
              ["あとで払うお金", "2人目以降の納骨、追加彫刻、法要、期間の延長", "2人目の納骨◯万円、戒名の追加彫刻◯万円、13年の期間を延長する場合は1年ごとに◯万円"],
              ["含まれないもの", "お寺へのお布施、石材店の工事、改葬の手続き", "納骨法要のお布施は含みません（お寺に直接お渡しください）"],
              ["総額の例", "よくある組み合わせ", "夫婦2名で樹木葬・13年安置・管理費なしの場合：◯◯万円"],
            ],
            caption: "項目と金額は書き方の例です。自分の霊園の実際の料金と名前を書いてください。",
          },
          after: [
            `国民生活センターに寄せられた「墓」の相談は、2023年度1,046件、2024年度1,018件、2025年度1,077件で、事例には、遠方のお寺の永代供養墓から遺骨を近くの霊園へ移そうとして高額な離檀料を求められた、というものがあります。[国民生活センター：墓・葬儀サービス（2026年7月31日更新）](${SRC.kokusen})。あとで払う可能性のあるお金を先に書いておくことは、お客様の不安を減らし、AIの答えの取り違えも減らします。料金ページの書き方全般は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)をご覧ください。`,
          ],
        },
        {
          heading: "永代供養の条件：合祀までの年数・人数・管理費・解約",
          paragraphs: [
            `厚生労働省の「墓地経営・管理の指針」（2000年12月6日）は、契約書だけでなく「契約のうち重要な事項についても書面を作成し」、利用者が理解し納得したうえで契約できるよう説明することを求め、標準契約約款に沿った契約条項が「望ましい」としています。永代供養墓のための「埋蔵管理委託型」の約款には「前項の埋蔵から○年を経過したときは、経営者は所定の合葬墓又は納骨堂に焼骨を移すことができる。」という条項があります。[厚生労働省「墓地経営・管理の指針等について」](${SRC.shishin})。この「○年」に入る数字こそ、お客様がAIに聞く事実です。契約書の重要事項を、サイトにも同じ言葉で書きます。`,
          ],
          table: {
            head: ["条件", "書くこと", "書き方の例"],
            rows: [
              ["個別に安置する期間", "何年か、何から数えるか", "最後の方の納骨から13年（十三回忌まで）"],
              ["合祀の場所と形", "どこに、どう移すか", "境内の合祀墓に、骨壺から出して他の方と一緒に埋蔵します"],
              ["合祀のあと", "遺骨を取り出せるか、名前を残すか", "合祀のあとは遺骨をお返しできません。お名前は合祀墓の銘板に残ります"],
              ["人数", "1区画・1区画あたりの上限、ペット", "1区画2名まで。ペットの遺骨はお受けしていません"],
              ["年間管理費の止まり方", "いつまで払うか、一括払い", "合祀するまで毎年。最初に◯年分を一括で払うこともできます"],
              ["払えなくなったとき", "何年でどうなるか、通知の方法", "◯年続けて未払いの場合は、書面でお知らせしたうえで合祀墓に移します"],
              ["解約・返金", "納骨前・納骨後の返金の有無", "納骨前の解約は使用料の◯割を返金、納骨後は返金なし"],
              ["延長", "期間を延ばせるか", "期間の終わりに1年ごとに延長できます（1年◯万円）"],
            ],
            caption: "数字と文は書き方の例です。標準契約約款の「○年」と同じく、実際の契約の数字を書いてください。",
          },
          after: [
            "指針の標準契約約款では、管理料を払わないときの使用契約の解除も、相当の期間を定めた催告と書面での通知を前提にしています。サイトでも「どうなるか」だけでなく「どう知らせるか」を書いておくと、AIが条件つきで答えられます。",
          ],
        },
        {
          heading: "樹木葬・納骨堂は、種類ごとに別のページか別の表にする",
          paragraphs: [
            "「樹木葬」「納骨堂」という同じ名前でも、形は霊園ごとに違います。種類をひとまとめにした料金表は、AIが別の種類の条件を混ぜて答える原因になります。種類ごとに、次のことを書いた表かページを作ります。",
          ],
          list: [
            "樹木葬：区画型（区画ごとに埋蔵）か合祀型（最初から他の方と一緒）か、シンボルツリーか区画ごとの木か、骨壺のまま埋めるか土に還すか、プレートや墓標の有無。",
            "納骨堂：ロッカー型・仏壇型・自動搬送式などの形、屋内か、参拝できる時間、お花やお線香の決まり、建物の管理（停電や点検で参拝できない日の扱い）。",
            "永代供養墓（合祀墓）：最初から合祀か、一定の期間ののちに合祀か、供養の行事（春秋の彼岸、お盆の合同法要など）と参加の方法。",
            "写真と大きさ：区画の大きさ（cm）、骨壺がいくつ入るか、写真に写っている区画が料金表のどの区画かを、キャプションで書きます。",
          ],
        },
        {
          heading: "見学・アクセス・お盆の開園時間を、サイトとGoogleビジネスプロフィールでそろえる",
          paragraphs: [
            `霊園は見学してから決める人が多い施設なので、見学の方法（予約制か、当日でもよいか）、管理事務所の受付時間、開園時間、最寄り駅とバス、送迎の有無、駐車場の台数、園内の坂や段差を書きます。お盆・お彼岸・年末年始の開園時間と、混雑の時期の駐車場の案内も、決まったら早めにサイトとGoogleビジネスプロフィールの両方に書きます。Googleのガイドラインでは、ビジネス名に「永代供養」「樹木葬」のような説明の言葉を足すことは認められていません。[Google：ビジネス情報のガイドライン](${SRC.gbpGuidelines})`,
          ],
          list: [
            "霊園が複数ある場合は、霊園ごとのページを作り、ページごとに住所・許可・区画の種類・料金を書きます。",
            "道順と駐車場の書き方は[アクセスと駐車場のAI検索対策](/guide/access-directions-parking-ai-search/)、開園時間は[営業時間と休業日のAI検索対策](/guide/business-hours-holidays-ai-search/)をご覧ください。",
            "ポータルサイトに載っている料金や条件が古い場合は、自社のページを先に直してから、掲載先に更新を頼みます。[ポータル・比較サイトの自社情報の直し方](/guide/fix-business-listings-ai-search/)",
          ],
        },
        {
          heading: "構造化データ：LocalBusiness＋Cemetery、区画はServiceで",
          paragraphs: [
            `schema.orgには[Cemetery](${SRC.cemetery})という型がありますが、これは墓地という「場所」（CivicStructure）の型で、料金や契約を持つ事業者の型ではありません。納骨堂の専用の型もありません（schema-dts 2.1.0で確認、2026年12月1日）。そこで、霊園を運営する事業者を LocalBusiness で出し、additionalType に Cemetery のURLを入れて「墓地である」ことを補い、区画の種類ごとの料金と条件を Service と Offer で書く形にします。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件はないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています。[Google：AI 機能とウェブサイト](${SRC.googleAiJa})。構造化データだけに条件を書くのではなく、本文の表と同じ内容にします。`,
          ],
          code: SCHEMA_JA,
          after: [
            "お布施のように霊園が受け取らないお金や、石材店に払う工事の代金は、Offer の価格に入れないでください。合祀までの年数や人数のような条件は、Offer の説明（description）に本文と同じ言葉で書きます。",
          ],
        },
        {
          heading: "WordPressの霊園・納骨堂のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（構造化データは重複しません）。`,
            "初回の設定ウィザードで「その他」を選びます。住所・電話番号・営業時間を入れると、業種（schema.org型）は LocalBusiness になります。",
            "霊園の名前・住所・電話番号・開園時間（管理事務所の受付時間）を、Googleビジネスプロフィールと同じ表記で入れます。説明には、経営主体と許可を受けた自治体、区画の種類、宗旨宗派の条件を1〜2文で書きます。",
            "区画の種類（一般墓・樹木葬・納骨堂・永代供養墓など）と、期間の延長や追加の納骨を「サービス」に登録します（最大20件）。名前・料金・見学予約のURL・説明を入れ、説明に人数・合祀までの年数・年間管理費・含まれないものを書きます。サービスは構造化データ（Service）とllms.txtに載ります。",
            "Cemetery であることを構造化データでも示したい場合は、下の webmcp_canary_business_node フィルターで additionalType を足します。",
            "合祀のあとの扱い・管理費を払えなくなったとき・解約と返金・宗派の条件・ペットの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金ページに置きます。書き方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)をご覧ください。",
            "/llms.txt を開き、料金・区画の種類ごとのページ・見学・よくある質問のページが載っているか確かめます。AEOスコアの画面で診断を実行し、不足を直します。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "経営主体の名前、販売・管理の会社の名前、許可を受けた自治体が書かれている。",
            "区画の種類ごとに、最初に払うお金・毎年のお金・あとで払うお金・含まれないものが分けて書かれ、総額の例がある。",
            "永代供養・樹木葬・納骨堂ごとに、個別に安置する年数と、何から数えるかが書かれている。",
            "合祀の場所と、合祀のあとに遺骨を取り出せるかが書かれている。",
            "1区画の人数の上限、追加の料金、ペットの扱いが書かれている。",
            "年間管理費の金額と止まる時期、払えなくなったときの扱いと通知の方法が書かれている。",
            "解約・返金・延長の条件が書かれている。",
            "宗旨宗派の条件、檀家になる必要の有無が書かれている。",
            "見学の方法・開園時間・駐車場・お盆の開園時間が、サイトとGoogleビジネスプロフィールで同じ。",
            "構造化データが LocalBusiness（＋Cemetery）＋Service で、料金と条件が本文と同じ。llms.txtに主なページが載っている。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯市 永代供養墓」「◯◯駅 近く 納骨堂」「◯◯市 樹木葬 夫婦」のような地域＋種類の質問で名前が出るかに加えて、霊園の名前を入れて「永代供養の費用は？」「何年で合祀される？」「年間管理費はかかる？」と聞き、答えがサイトの事実と合っているかを見ます。石材店の工事代やお布施が霊園の料金として答えられていないか、もう募集していない区画が出ていないかも確かめます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（霊園の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "霊園のAI検索対策は、何から始めればいいですか？", a: "まず、区画の種類ごとに、最初に払うお金・毎年のお金・あとで払うお金を分けて書きます。次に、永代供養なら合祀までの年数、人数、年間管理費の止まり方、解約の条件を、契約書の重要事項と同じ言葉で書きます。そのうえで、Googleビジネスプロフィールとそろえ、構造化データとllms.txtで出します。" },
        { q: "永代供養の料金をサイトに載せると不利になりませんか？", a: "料金を載せると紹介されにくくなる、という公式の情報はありません。値段と、その値段に含まれる年数・人数・管理費の条件がそろっていれば、AIは「何がどこまで含まれていくらか」を条件つきで答えられます。" },
        { q: "合祀までの年数は、どう書けばいいですか？", a: "「13年」のような数字に加えて、何から数えるか（最初の納骨か、最後の方の納骨か）、どこに移すか、移したあとに遺骨を取り出せるかを書きます。契約書の数字と同じにしてください。" },
        { q: "霊園の構造化データの型は何にすればいいですか？", a: "schema.orgの Cemetery は墓地という場所の型で、料金や契約を持つ事業者の型ではありません。霊園を運営する事業者を LocalBusiness で出し、additionalType に https://schema.org/Cemetery を入れ、区画の種類ごとの料金と条件を Service と Offer で書く形をおすすめします。" },
        { q: "お寺の境内墓地でも、同じ対策が必要ですか？", a: "はい。とくに、檀家になる必要があるか、宗旨宗派の条件、法要をお寺に頼む必要があるか、お布施が料金に含まれるかを書くことが大事です。国民生活センターには、永代供養墓から遺骨を移すときの離檀料の相談も寄せられています。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・開園時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、費用と永代供養の条件をAIが読みやすい形で出し、出ているか・正しいかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがあなたの霊園のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで区画の種類ごとの料金と条件、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Cemeteries & Columbaria: Fees and Terms | Nurevo",
      description: "AEO for cemeteries, columbaria and memorial gardens: state the operator, up-front and annual fees, term, capacity and end-of-term terms so AI gets them right.",
      h1: "AI search for cemeteries and columbaria: getting AI to read your fees, term lengths, capacity and end-of-term conditions correctly",
      lead: "AI search optimization (AEO) for a cemetery, columbarium or memorial garden comes down to one thing: never publish a price on its own. For each type of plot or niche, write as text what the price covers, how many people or urns it holds, how long the term runs, when annual fees stop, what happens to the remains when the term ends, and what is not included. Add who operates the site, under which permit, and any religious conditions. Then publish the same facts in your Google Business Profile and in structured data (LocalBusiness typed as a Cemetery, with each plot type as a Service).",
      intro: [
        "Written December 1, 2026 (JST). Several examples come from Japan, where fixed-term plots that later move remains into a shared grave are now very common, and where we checked the public records on December 1, 2026. Cemetery, permit and consumer rules differ by country and by site, so check the ones that apply to you. This article is not legal advice.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about cemeteries and columbaria",
          paragraphs: [
            `In many countries people are moving away from traditional family graves toward options that need no one to look after them. Japan is a clear example: in a 2025 survey by Kamakura Shinsho of 1,475 people who bought a grave through its portal, 48.5% bought a tree burial plot, 17.0% a traditional grave, 16.1% a columbarium niche and 14.6% a place in a shared grave. [Kamakura Shinsho, 16th national survey of grave buyers (March 14, 2025, Japanese)](${SRC.kamakura}). It covers portal buyers only, not the whole market, but it shows how many people now compare options whose conditions vary widely from site to site.`,
            "That is why the questions people put to AI are rarely just \"how much\". They are \"what does that price include, for how long, and for how many people\". Headstone work and prices are for the monument mason to answer ([AI search for monument masons](/guide/butsudan-gravestone-shop-ai-search/)); this article covers what the operator of a cemetery, columbarium or memorial garden should answer.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs to answer"],
            rows: [
              ["Total cost", "\"How much is a columbarium niche in Example City, and what else will I pay?\"", "What is paid up front, every year and later (extra inurnments, inscriptions)"],
              ["Term", "\"How long do the ashes stay in their own place at Example Memorial Park?\"", "Length of the term, what happens at the end, whether remains can be returned afterwards"],
              ["Capacity", "\"Can a couple share a niche? Can our dog's ashes go in too?\"", "How many people or urns per plot or niche, extra fees, pets"],
              ["Annual fees", "\"How long do I pay the yearly care fee? What if I stop?\"", "Amount, how long it runs, paying in advance, what happens if it is unpaid"],
              ["Religion", "\"Do we have to belong to the temple or church?\"", "Faith conditions, membership, who can conduct services"],
              ["Visiting", "\"Can I drive there? Do I need to book a visit?\"", "Visit booking, opening hours, parking, shuttle, step-free access"],
            ],
            caption: "The example questions illustrate the point; we did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On December 1, 2026 we read twelve top articles in Japanese and English for searches such as "cemetery AI search" and the Japanese equivalents. The most concrete English source is [5W Public Relations' funeral services AI visibility index](${SRC.fiveW}): on October 28, 2026 it checked 288 answers from ChatGPT, Claude, Gemini and Perplexity, found that company and brand sites supplied 45% of citations (1,095 of 2,434), and saw a Google AI Overview on 58 of 59 searches. It focuses on US funeral providers, though, and reports nothing specific to cemeteries.`,
            `[Tribute Technology](${SRC.tribute}) (July 2025) and [Funeral Guide](${SRC.funeralGuide}) (November 2025) give general advice for funeral directors. [PlotBox's cemetery SEO article](${SRC.plotbox}) dates from 2023 and does not cover AI. The closest Japanese article, from [uravation](${SRC.uravation}) (September 2026), covers fee breakdowns for traditional plots in detail but says little about term lengths, capacity or when annual fees stop, gives no structured data example and no WordPress steps. None of the articles offers a table of end-of-term conditions, a structured data example, WordPress steps or a way to check what AI says. This article fills those gaps.`,
          ],
        },
        {
          heading: "First, say who runs the site and what kind of place it is",
          paragraphs: [
            `Running a cemetery or columbarium usually needs a permit. In Japan, for example, the burial law defines a columbarium as a facility that holds cremated remains on behalf of others under a prefectural permit, and requires a permit to operate a cemetery, columbarium or crematorium. [Act on Graveyards and Burials, Japan (Ministry of Health, Labour and Welfare, Japanese)](${SRC.law}). Many privately run sites are owned by a religious body or a non-profit, with a separate company handling sales and day-to-day management. Who the family actually contracts with matters to them, and to AI.`,
          ],
          list: [
            "Give the full legal name of the operator and, separately, the company that sells or manages plots.",
            "Name the authority that issued the permit, and the permit number if you publish it.",
            "List only the options you really offer: traditional plots, tree or memorial garden burial (individual or shared), columbarium niches (indoor, outdoor, automated), and shared graves.",
            "If the site belongs to a temple or church, say whether families must become members, which faiths are accepted, and whether services must be conducted by your clergy. If you write \"all faiths welcome\", add any conditions that still apply at inurnment.",
          ],
        },
        {
          heading: "Split fees into up front, every year and later",
          paragraphs: [
            "Cemetery fees are paid at different times. If the headline \"Niche from $3,000\" is all you write, AI may repeat it as the total cost. For each plot or niche type, split the fees into these groups.",
          ],
          table: {
            head: ["Group", "What to list", "Example wording"],
            rows: [
              ["Paid up front", "Right of interment or niche fee, memorial or name plate, first inurnment", "Two-person garden plot: right of interment $X + name plate $Y = $Z. State how tax applies"],
              ["Paid every year", "Annual care or maintenance fee, membership dues", "Annual care fee $60, including tax; it stops when the term ends"],
              ["Paid later", "Second inurnment, extra inscription, services, term extension", "Second inurnment $X; extra inscription $Y; extending the 20-year term costs $Z a year"],
              ["Not included", "Clergy offerings, monument work, transfer paperwork", "Offerings for services are not included and are paid to the officiant directly"],
              ["Worked example", "A common combination", "Couple, garden plot, 20-year term, no annual fee: $Z in total"],
            ],
            caption: "Items and amounts show the wording only. Use your own fees and names.",
          },
          after: [
            `Japan's National Consumer Affairs Center received 1,046 consultations about graves in FY2023, 1,018 in FY2024 and 1,077 in FY2025; one of its examples is a family asked for a large \"leaving fee\" by a distant temple when they tried to move their parents' remains from its shared grave to a cemetery near home. [National Consumer Affairs Center of Japan, graves and funeral services (updated July 31, 2026, Japanese)](${SRC.kokusen}). Writing down every fee a family may face later reduces their worry, and reduces AI mix-ups. For pricing pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "End-of-term conditions: years, capacity, annual fees, cancellation",
          paragraphs: [
            `Japan's Ministry of Health, Labour and Welfare issued guidelines for cemetery operators in December 2000. They ask operators to put the important terms of the contract in writing, not just the contract itself, and to explain them so that families understand and agree before signing, and they recommend following a standard contract. The standard contract for fixed-term plots says that once a stated number of years has passed after interment, the operator may move the remains to a shared grave or columbarium. [MHLW, cemetery management guidelines (Japanese)](${SRC.shishin}). That number of years is exactly what families ask AI. Whatever your country's rules, write the key contract terms on your site in the same words as the contract.`,
          ],
          table: {
            head: ["Condition", "What to write", "Example wording"],
            rows: [
              ["Individual term", "How many years, counted from when", "20 years from the last inurnment in the niche"],
              ["Where remains go next", "Where and how they are moved", "To the shared memorial garden, taken out of the urn and placed with others"],
              ["After the move", "Can remains be returned; is the name kept", "Remains cannot be returned after the move. Names stay on the memorial wall"],
              ["Capacity", "Maximum per plot or niche, pets", "Up to 2 urns per niche. We cannot accept pets' ashes"],
              ["When annual fees stop", "Until when; paying in advance", "Every year until the term ends; you may prepay any number of years"],
              ["If fees go unpaid", "After how long, and how you notify", "After X years unpaid, and after written notice, remains are moved to the shared garden"],
              ["Cancellation and refunds", "Before and after inurnment", "Before inurnment, X% of the niche fee is refunded; after inurnment, no refund"],
              ["Extension", "Can the term be extended", "Yearly extensions at the end of the term, $X a year"],
            ],
            caption: "Numbers and wording are examples. Use the actual figures in your contract.",
          },
          after: [
            "In the Japanese standard contract, even ending a contract for unpaid fees assumes a demand with a reasonable deadline and written notice first. On your site, say not only what happens but how you will tell the family, so AI can answer with the conditions attached.",
          ],
        },
        {
          heading: "Give each plot or niche type its own page or table",
          paragraphs: [
            "\"Memorial garden\" or \"columbarium\" means something different at every site. One price table mixing every option is a common reason AI blends the conditions of two different products. For each type, write the following.",
          ],
          list: [
            "Tree or garden burial: individual plot or shared from the start, one shared tree or a tree per plot, urn buried intact or ashes returned to the soil, plaque or marker.",
            "Columbarium: niche style (locker, cabinet, automated retrieval), indoor or outdoor, visiting hours, rules on flowers and incense, and what happens on maintenance days.",
            "Shared grave: shared from the start or after a term, memorial services held for everyone and how families can attend.",
            "Photos and sizes: plot or niche dimensions, how many urns fit, and a caption saying which priced option each photo shows.",
          ],
        },
        {
          heading: "Keep visits, directions and holiday hours identical on your site and Google Business Profile",
          paragraphs: [
            `Most families visit before deciding, so write how to book a visit (or whether walk-ins are fine), office hours, gate hours, the nearest station and bus, any shuttle, parking spaces, and slopes or steps inside the grounds. Publish holiday and festival hours, and parking arrangements for busy days, on both your site and your Google Business Profile as soon as they are set. Google's guidelines do not allow descriptive words such as \"memorial garden\" or \"perpetual care\" to be added to the business name. [Google: guidelines for representing your business](${SRC.gbpGuidelinesEn})`,
          ],
          list: [
            "If you run several sites, give each its own page with address, permit, plot types and fees.",
            "For directions and parking, see [AI search for access and parking](/guide/access-directions-parking-ai-search/); for hours, [AI search for business hours and holidays](/guide/business-hours-holidays-ai-search/).",
            "If directory or comparison sites show old fees or conditions, fix your own page first, then ask each listing to update. [Fixing your listings for AI search](/guide/fix-business-listings-ai-search/)",
          ],
        },
        {
          heading: "Structured data: LocalBusiness typed as a Cemetery, plot types as Service",
          paragraphs: [
            `schema.org has a [Cemetery](${SRC.cemetery}) type, but it describes a place (a CivicStructure), not a business that sets fees and signs contracts, and there is no columbarium type (checked in schema-dts 2.1.0 on December 1, 2026). So publish the operator as LocalBusiness, add the Cemetery type URL as additionalType, and describe each plot or niche type, with its fee and conditions, as a Service with an Offer.`,
            `Google says there are no extra requirements to appear in AI Overviews or AI Mode, and asks that structured data match the text visible on the page. [Google: AI features and your website](${SRC.googleAiEn}). Do not put conditions only in structured data; keep them identical to the table in your page text.`,
          ],
          code: SCHEMA_EN,
          after: [
            "Do not put money the cemetery does not receive, such as clergy offerings or monument work, into an Offer price. Put conditions such as term length and capacity in the Offer description, in the same words as your page.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). It works alongside Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Other\". Once you enter an address, phone number or hours, the business type (schema.org type) becomes LocalBusiness.",
            "Enter the site name, address, phone number and office or gate hours exactly as on your Google Business Profile. In the description, say in one or two sentences who operates the site, which authority issued the permit, the plot types and any faith conditions.",
            "Add each plot or niche type, plus term extensions and extra inurnments, as Services (up to 20). Give each a name, fee, visit-booking URL and a description that states capacity, term length, annual fee and exclusions. Services are published as structured data (Service) and in llms.txt.",
            "To mark the site as a Cemetery in structured data too, add additionalType with the webmcp_canary_business_node filter below.",
            "Add FAQs on what happens at the end of the term, unpaid fees, cancellation and refunds, faith conditions and pets, then place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees page. See [AI search for FAQ pages](/guide/faq-page-ai-search/).",
            "Open /llms.txt and check that the fees page, each plot type, visit booking and FAQs are listed. Run a check on the AEO score screen and fix what is missing.",
          ],
          code: PHP_EN,
          after: [
            "On sites not built with WordPress, the things to check are the same. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publish checklist",
          list: [
            "The operator, the sales or management company and the permit authority are named.",
            "For each plot type, up-front, yearly and later fees and exclusions are listed separately, with a worked total.",
            "For each fixed-term option, the term length and what it is counted from are stated.",
            "Where remains go at the end of the term, and whether they can be returned afterwards, are stated.",
            "Maximum people or urns per plot, extra fees and the pet policy are stated.",
            "The annual fee, when it stops, what happens if it is unpaid and how you notify families are stated.",
            "Cancellation, refund and extension terms are stated.",
            "Faith conditions and any membership requirement are stated.",
            "Visit booking, hours, parking and holiday hours match on your site and Google Business Profile.",
            "Structured data is LocalBusiness (with Cemetery) plus Service, with fees and conditions matching the page text, and llms.txt lists your main pages. [What llms.txt is](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Check whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the facts are in place, ask AI what families would ask. Check local questions such as \"columbarium near Example Station\" or \"garden burial for a couple in Example City\" for whether you are named. Then ask about your site by name, for example \"How much is a niche?\", \"How long before the ashes go to the shared garden?\" or \"Is there an annual fee?\", and compare the answers with your page. Look out for monument costs or clergy offerings being presented as your fees, and for options you no longer sell.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your business type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with competitor comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a cemetery start with AI search?", a: "For each plot or niche type, split fees into up-front, yearly and later costs. Then write the end-of-term conditions in the same words as your contract: term length, capacity, when annual fees stop, cancellation. After that, match your Google Business Profile and publish the facts in structured data and llms.txt." },
        { q: "Will publishing our fees put us at a disadvantage?", a: "There is no official information saying that published fees make a site less likely to be recommended. When the price comes with the term, capacity and annual fee conditions, AI can answer what is included and for how much, with the conditions attached." },
        { q: "How should we write the term before remains move to a shared grave?", a: "Give the number of years and what it is counted from (the first or the last inurnment), where remains go next, and whether they can be returned after the move. Use the same figures as your contract." },
        { q: "Which structured data type should a cemetery use?", a: "schema.org's Cemetery type describes a place, not a business with fees and contracts. We suggest publishing the operator as LocalBusiness with additionalType set to https://schema.org/Cemetery, and each plot type's fee and conditions as a Service with an Offer." },
        { q: "Does this apply to a temple or church graveyard?", a: "Yes. It matters even more to state whether families must become members, which faiths are accepted, whether services must be held by your clergy and whether offerings are included in your fees." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your business type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees and end-of-term conditions in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your cemetery's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes each plot type's fees and conditions and your FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, Claude of Anthropic, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
