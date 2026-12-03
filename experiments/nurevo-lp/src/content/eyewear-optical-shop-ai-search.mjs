// Content page (industry): AI search (AEO) for eyewear / optical shops (メガネ店・
// 眼鏡店). Angle: the facts a customer decides on before walking in - the total
// price (frame + lenses) and when lens upgrades cost extra, turnaround (same day
// or days, and what changes it), the eye test (what is measured, how long, who
// does it, booking), warranties (period, what is covered, cost), bringing an
// eye-doctor prescription, children's glasses (Japan's 療養費 for treatment
// glasses under 9, 医療費控除), and what changes if the shop also sells contact
// lenses or hearing aids. Separate from eye-clinic-ai-search (clinic side:
// insurance / 選定療養, contact lens prescription), ent-clinic-ai-search
// (hearing tests, 補聴器相談医), pricing-page-ai-search and
// local-business-schema-seo-plugins (linked, not repeated).
//
// Written 2026-12-03 17時 (JST).
//
// Nurevo facts (plugin 0.9.2 source, experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary): setup wizard "Retail shop" sets business type Store; the
// "Business type (schema.org type)" setting is free text and any value matching
// ^[A-Za-z][A-Za-z0-9]*$ (e.g. Optician) is published as is for a local business
// (webmcp_canary_business_schema_type). Services up to 20 (Service + Offer, also
// in llms.txt). Filter webmcp_canary_llms_txt_lines. Free monthly check: three
// questions to Perplexity from business type and area, never the name. Pro
// measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All
// in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-03):
// - MHLW press release newpage_20375 and 技能検定制度 index: 眼鏡作製職種 added to
//   技能検定 in FY2021 (令和3年度); exams in 1級 and 2級 from FY2022 (令和4年度);
//   指定試験機関 公益社団法人日本眼鏡技術者協会; passers may call themselves 「技能士」.
//   Pages do not say it is required to make or sell glasses (not stated).
// - 港区 小児弱視等の治療用眼鏡等 (updated 2026-05-25): under 9; 弱視・斜視・先天白内障
//   術後の屈折矯正; documents: 領収書 (original), 保険医の眼鏡の処方せんの写し, 検査結果;
//   renewal: under 5 after 1 year of wear, 5+ after 2 years. (Cap percentage
//   differs between sources - not written.)
// - 国税庁 質疑応答 「眼鏡の購入費用」 (05/53, 令和8年8月1日現在) and タックスアンサー
//   No.1122: ordinary myopia / hyperopia correction not deductible; deductible when
//   needed for a doctor's treatment currently being given (弱視・斜視・白内障・緑内障,
//   listed 難治性疾患), with the prescribed form naming the disease.
// - FTC press release (dateline 2024-06-27): Eyeglass Rule update - prescriber
//   gives the prescription immediately after a refractive eye exam; those with a
//   financial interest in selling eyewear request a signed confirmation and keep
//   it 3 years; digital copy with verifiable affirmative consent; cannot require a
//   purchase first.
// - MHLW おしゃれ用カラーコンタクトレンズ: from 2009-11-04 non-corrective colour
//   lenses are 高度管理医療機器; selling needs 都道府県知事の販売業の許可 and a
//   販売管理者.
// - Hearing aids: 認定補聴器技能者 / 認定補聴器専門店 certified by テクノエイド協会
//   (滋賀県 page, as used in ent-clinic-ai-search).
// - schema-dts 2.1.0 type definitions: Optician is a MedicalBusiness subtype
//   (extends LocalBusinessBase), described as "A store that sells reading glasses
//   and similar devices for improving vision." Audiology is also a MedicalBusiness.
// - CommercePick (2026-11-12): vendor survey by プレティアジャパン, 10 chains, 80
//   questions, 4 AIs, 3,758 valid answers; after-purchase questions (n=1,168): 眼鏡
//   市場 mentioned 85.6%, official-site citation 50.8%. Vendor-run.
// - Google "AI features and your website" (as cited in florist article, updated
//   2025-12-10): no special schema.org markup; structured data must match visible
//   text. (Not re-read today: fetch blocked.)
// Top articles read 2026-12-03: uravation 眼鏡店・補聴器店 (2026-09-20), GMO 店舗AIO
// ローカルAIO集客術 (2026-08-07, upd 11-27), CommercePick 106754 (2026-11-12), 0120
// aio-172 (2026-11-24), innovaTopia GMO店舗AIO (2026-07-04); bili-ai optometrists
// (2026-03-11), Avenue Z eyewear brands (2026-04-29), INSIDEA local AEO (2025-09-12,
// upd 2026-11-20), Eyesmart / Optical Near Me (2026-05-22), Texta optometry
// (undated, about books). stellagent redirected to another domain; firstsales
// returned an index page.
// Not stated (not verified): market size, share of eyeglass purchases influenced
// by AI, whether 眼鏡作製 qualification is required to sell glasses, the payment cap
// for children's treatment glasses, the Eyeglass Rule's effective date.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  mhlwGinou: "https://www.mhlw.go.jp/stf/newpage_20375.html",
  mhlwGinouIndex: "https://www.mhlw.go.jp/bunya/nouryoku/ginoukentei/",
  minatoChild: "https://www.city.minato.tokyo.jp/kyufu/kurashi/hoken/kenkohoken/k-kyufu/shounizyakushi.html",
  ntaGlasses: "https://www.nta.go.jp/law/shitsugi/shotoku/05/53.htm",
  nta1122: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1122.htm",
  ftcEyeglass: "https://www.ftc.gov/news-events/news/press-releases/2024/06/ftc-announces-final-eyeglass-rule-implementing-updates-promote-competition-expand-consumer-choice",
  mhlwColorCl: "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/colorcontact/index.html",
  shigaHearing: "https://www.pref.shiga.lg.jp/ed00/4536.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  optician: "https://schema.org/Optician",
  commercepick: "https://www.commercepick.com/archives/106754",
  uravation: "https://uravation.com/llmo/megane-hochoki-llmo-taisaku/",
  gmo: "https://www.koukoku.jp/service/suketto/marketer/?p=29451",
  aio172: "https://0120.co.jp/blog/aio-172/",
  bili: "https://bili-ai-nextjsnl-p.netlify.app/blog/how-optometrists-and-eye-doctors-can-appear-in-ai-search-recommendations",
  avenuez: "https://avenuez.com/blog/ai-search-optimization-consumer-how-eyewear-brands-get-recommended/",
  insidea: "https://insidea.com/blog/seo/aeo/local-seo-meets-aeo",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Optician",
      "@id": "https://example.jp/#organization",
      "name": "例めがね店（例）",
      "description": "◯◯駅前のメガネ店です。視力測定は1人30〜40分（予約優先）。単焦点レンズはフレーム価格に含まれ、在庫のある度数なら当日40分でお渡しします。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo,Tu,Th-Su 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "視力測定とメガネの作製",
      "serviceType": "視力測定",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "JPY",
        "description": "視力測定は無料。1人30〜40分。眼科の処方箋をお持ちの場合は、その度数で作ります。"
      }
    },
    {
      "@type": "Service",
      "name": "遠近両用レンズ（フレーム価格への追加）",
      "serviceType": "レンズの追加料金",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "5500",
        "priceCurrency": "JPY",
        "description": "フレーム価格に5,500円（税込）を追加。お渡しは5〜7日後。見え方が合わない場合、お渡しから3か月以内に1回、無料で度数を交換します。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Optician",
      "@id": "https://example.com/#organization",
      "name": "Example Optical",
      "description": "Optical shop by Example Station. Eye tests take 30 to 40 minutes (bookings first). Single-vision lenses are included in the frame price and ready in 40 minutes when the prescription is in stock.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo,Tu,Th-Su 10:00-19:00",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Vision check and glasses fitting",
      "serviceType": "Vision check",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "description": "Free vision check, 30 to 40 minutes. Bring a prescription from your eye doctor and we will make your glasses to it."
      }
    },
    {
      "@type": "Service",
      "name": "Progressive lenses (added to the frame price)",
      "serviceType": "Lens upgrade",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "45",
        "priceCurrency": "USD",
        "description": "$45 on top of the frame price. Ready in 5 to 7 days. If they do not suit you, one free prescription change within 3 months of pick-up."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 料金・納期・保証のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 料金・納期・保証';
    $lines[] = '';
    $lines[] = '- [レンズの料金と追加料金の条件](https://example.jp/price/lenses/)';
    $lines[] = '- [お渡しまでの日数（即日・取り寄せ）](https://example.jp/price/turnaround/)';
    $lines[] = '- [保証の期間と対象（度数交換・破損）](https://example.jp/warranty/)';
    $lines[] = '- [子どものメガネと治療用眼鏡の書類](https://example.jp/kids/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists your price, turnaround and warranty pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Prices, turnaround and warranty';
    $lines[] = '';
    $lines[] = '- [Lens prices and when upgrades cost extra](https://example.com/price/lenses/)';
    $lines[] = '- [Turnaround: same day or ordered in](https://example.com/price/turnaround/)';
    $lines[] = '- [Warranty: period and what is covered](https://example.com/warranty/)';
    $lines[] = '- [Children\\'s glasses](https://example.com/kids/)';
    return $lines;
});`;

export default {
  slug: "eyewear-optical-shop-ai-search",
  targetQueries: [
    "メガネ店 AI検索対策",
    "眼鏡店 LLMO",
    "メガネ店 ChatGPT 集客",
    "optical shop AI search optimization",
    "eyewear store ChatGPT",
    "optician schema markup",
  ],
  related: ["eye-clinic-ai-search", "ent-clinic-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "local-business-schema-seo-plugins", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "メガネ店のAI検索対策：料金・納期・保証・視力測定をAIに | Nurevo",
      description: "メガネ店・眼鏡店のAI検索対策。レンズの追加料金、お渡しまでの日数、保証、視力測定、子どもの治療用眼鏡の書類を、AIに正しく読ませる書き方と構造化データ（Optician）・WordPressの手順。",
      h1: "メガネ店のAI検索対策：総額・お渡しの日数・保証・視力測定をAIに正しく読ませる手順",
      lead: "メガネ店・眼鏡店のAI検索対策（AEO）でいちばん大事なのは、「結局いくらで、いつ受け取れて、合わなかったらどうなるか」を文字で書くことです。AIに「◯◯駅の近くで今日メガネを作れる店は？」「遠近両用だと追加料金はいくら？」と聞く人は、フレームの写真よりも、総額の決まり方・お渡しまでの日数・保証の条件を知りたがっています。これを店のページに条件つきで書き、同じ事実を構造化データ（Optician）とllms.txtにも出すと、AIが店の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月3日（JST）。厚生労働省・国税庁・港区・米国FTCのページと、本文で取り上げた上位記事は、リンク先で2026年12月3日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIがメガネ店の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "メガネ店がAIに聞かれること：買う前に決める6つの事実",
          paragraphs: [
            "メガネは、価格も受け取りの日も、度数とレンズの種類で変わります。そのため、AIへの質問は「おしゃれなフレームは？」よりも、「自分の場合はいくらで、いつ受け取れるか」に寄ります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["総額", "「レンズ込みでいくら？薄型にすると高くなる？」", "フレーム価格に含まれるレンズ、追加料金がかかる条件と金額"],
              ["お渡しの日数", "「今日中に受け取れるメガネ屋は？」", "即日の条件（度数・レンズの種類）、取り寄せの日数、受け取りの方法"],
              ["視力測定", "「予約なしで視力測定できる？どれくらいかかる？」", "測る内容、所要時間、予約の要否、誰が測るか、眼科の受診を勧める場合"],
              ["保証", "「見え方が合わなかったら交換してもらえる？」", "度数交換・破損の保証の期間、回数、費用、対象外"],
              ["処方箋と子ども", "「眼科の処方箋で作れる？子どもの治療用眼鏡は？」", "処方箋の持ち込み、治療用眼鏡の書類、医療費控除の領収書"],
              ["ほかの商品", "「コンタクトや補聴器も買える？」", "販売の許可、眼科の受診の案内、補聴器の相談の体制"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "参考になる調査：AIは「買ったあと」の質問で公式サイトを引いていた",
          paragraphs: [
            `メガネチェーン10社について、80の質問をChatGPT・Gemini・GoogleのAIモード・AIによる概要に投げた調査があります（[CommercePick](${SRC.commercepick})、2026年11月12日、GEOの支援会社による調査）。有効な回答3,758件のうち、保証・調整など「買ったあと」の25問（1,168件）では、回答に名前が出た割合が最も高かった眼鏡市場で85.6%、その公式サイトが出典として引かれた割合は50.8%でした。`,
            "支援会社自身の調査で、質問の一覧や数え方は公開されておらず、記事自身も「名前が出ること＝推薦ではない」と断っています。それでも、保証や調整のような条件の質問では、AIが店の公式ページを出典として使う場面が多いことがわかります。小さな店でも、保証・お渡しの日数・料金の条件を自分のページに書いておけば、AIが答えに使える材料になります。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月3日に、「メガネ店 AI検索対策」「optical shop AI search」などで上位の記事を、日本語と英語で12本選び、10本を読みました。日本語でいちばん近い[uravationの眼鏡店・補聴器店の記事](${SRC.uravation})（2026年9月20日）は、資格の書き方や補聴器の医療費控除まで詳しい一方、料金・保証・日数は「◯◯円」の型だけで、構造化データのコードとWordPressの手順はありません。また、同記事に書かれた2026年の試験日程は、すでに過ぎています。[GMOのローカルAIOの記事](${SRC.gmo})（2026年11月27日更新）や[課題解決プラットフォームのLLMOの記事](${SRC.aio172})（2026年11月24日）は店舗全般・LLMO全般の解説で、メガネ店に固有の事実は扱っていません。`,
            `英語では、[bili.aiの検眼医向けの記事](${SRC.bili})（2026年3月11日）が保険とメガネの価格を載せるかを論じていますが、書き方の例はありません。[Avenue Z](${SRC.avenuez})（2026年4月29日）は保証・試着・返品をそろえるよう勧めていますが、具体的な書き方や数字の出典はありません。[INSIDEA](${SRC.insidea})（2026年11月20日更新）は地域の店舗全般の手順です。この記事では、料金・日数・保証の書き方の表、Optician のJSON-LD、WordPressの手順、子どもの治療用眼鏡と医療費控除の公的な条件、確かめ方を足しました。`,
          ],
        },
        {
          heading: "料金：「フレーム価格にどのレンズが含まれ、何で増えるか」を表にする",
          paragraphs: [
            "「メガネ一式◯◯円〜」だけでは、AIは「自分の度数でもその価格か」に答えられません。フレーム価格に含まれるレンズと、追加料金がかかる条件を、1つの表にまとめます。条件は、お客様が自分で当てはめられる言葉（度数の数字、レンズの名前）で書きます。",
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["含まれるもの", "フレーム価格に含まれるレンズの種類と加工", "単焦点の非球面レンズ（屈折率1.60）・UVカット・視力測定・加工・ケース"],
              ["薄型", "追加になる度数の目安と金額", "強い度数（目安：S±6.00以上）で1.67を選ぶ場合 +3,300円"],
              ["遠近両用・中近", "追加の金額と、日数が変わること", "+5,500円。お渡しは5〜7日後"],
              ["機能レンズ", "カラー・調光・ブルーライト対策などの金額", "調光レンズ +8,800円（取り寄せ）"],
              ["持ち込み", "他店のフレームへのレンズ入れの可否と金額", "他店で買ったフレームはレンズ代＋加工料2,200円。破損しても補償できない旨を事前に説明"],
              ["総額の例", "よくある組み合わせの合計", "フレーム9,900円＋遠近両用5,500円＝15,400円（税込）"],
            ],
            caption: "金額・度数・屈折率は書き方の例です。実際の条件を書いてください。",
          },
          after: [
            "価格は税込で書き、セールの価格には期間を書きます。終わったキャンペーンが残っていると、AIが古い価格を答えます。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "お渡しの日数：「即日」には条件を書く",
          paragraphs: [
            "「最短30分でお渡し」は、店内に在庫があるレンズで、度数が範囲内のときだけ、という店がほとんどです。条件を書かないと、AIは「どんなメガネでも当日に受け取れる」と答えかねません。次の4つを書きます。",
          ],
          list: [
            "即日の条件：レンズの種類（単焦点のみ等）、度数の範囲、乱視の強さ、受付の締切の時刻（例：18時までの受付で当日お渡し）。",
            "取り寄せの日数：遠近両用・薄型・調光などの目安の日数と、年末年始・連休の前後で延びる場合。",
            "受け取りの方法：店頭のみか、郵送できるか（郵送の料金）。",
            "混雑：土日や新学期の前に待ち時間が長くなる場合と、予約で短くなるか。",
          ],
        },
        {
          heading: "視力測定と処方箋：何を、どれくらいの時間で、誰が測るか",
          paragraphs: [
            "視力測定のページには、測る内容（自覚的な測定・他覚的な測定・両眼のバランス・装用テストなど）、所要時間、予約の要否と方法、料金を書きます。痛みや急な見え方の変化がある場合など、眼科の受診を勧める場合も書いておくと、AIが「まず眼科か、メガネ店か」に答えるときの材料になります。",
            `測る人の資格を書く場合は、正しい名前で書きます。厚生労働省は、2021年度に国家検定の「技能検定」に眼鏡作製職種を新設し、2022年度から1級と2級の試験を行っています（指定試験機関は日本眼鏡技術者協会）。合格者は「技能士」と名乗れます（[厚生労働省の発表](${SRC.mhlwGinou})、[技能検定制度](${SRC.mhlwGinouIndex})）。「在籍しています」だけでなく、どの店舗・曜日にいるかまで書くと、AIが店舗ごとの事実として扱えます。持っていない資格や、すでに使われなくなった呼び方を書かないようにします。`,
            "眼科の処方箋を持ち込めるか、処方箋どおりに作るか、有効期限の扱い、処方箋の度数で作ったあとの保証の範囲も書きます。眼科の側の書き方は[眼科のAI検索対策](/guide/eye-clinic-ai-search/)をご覧ください。",
          ],
        },
        {
          heading: "保証：期間・対象・回数・費用を1行ずつ",
          paragraphs: [
            "「安心の保証つき」では、AIは「合わなかったら無料で交換できるか」に答えられません。保証ごとに次の表の形で書き、対象外も書きます。",
          ],
          table: {
            head: ["保証", "書くこと", "書き方の例"],
            rows: [
              ["度数交換", "期間、回数、費用、対象のレンズ", "お渡しから3か月以内に1回、無料。遠近両用も対象"],
              ["破損", "期間、費用、フレームとレンズのどちらか", "1年以内の破損は同じ商品を半額で交換（1回）"],
              ["調整・修理", "無料の範囲、他店で買ったメガネも受けるか", "鼻パッドの交換・フィッティングは無料。他店のメガネも可"],
              ["対象外", "紛失、故意の破損、処方箋どおりに作った場合の扱い", "紛失は対象外。眼科の処方箋で作った場合の度数交換は、処方の変更があるときのみ"],
              ["手続き", "必要なもの", "保証書（またはレシート）と、作ったメガネを持参"],
            ],
            caption: "期間・回数・費用は書き方の例です。実際の条件を書いてください。",
          },
        },
        {
          heading: "子どものメガネ：治療用眼鏡の書類と医療費控除を正しく案内する",
          paragraphs: [
            `子どもの弱視などの治療に使う眼鏡は、条件を満たせば健康保険の療養費として一部が払い戻されます。たとえば[港区の案内](${SRC.minatoChild})（2026年5月25日更新）では、対象は9歳未満で、弱視・斜視・先天白内障術後の屈折矯正のための眼鏡とされ、申請には領収書（原本）、保険医が作成した眼鏡の処方せんの写し、医療機関の検査結果が必要です。作り直しは、5歳未満は前の眼鏡を1年以上、5歳以上は2年以上使っていることが条件です。手続きは加入している健康保険ごとに違うため、店では「どの書類を出せるか」を書き、払い戻しの可否は保険者に確認するよう案内します。`,
            `医療費控除は、一般的な近視や遠視を矯正するためのメガネは対象になりません。国税庁は、医師による治療が現に行われていて、治療のために直接必要な眼鏡（弱視・斜視・白内障・緑内障や、決められた難治性疾患など）で、病名などを書いた所定の処方せんがある場合を対象としています（[国税庁：眼鏡の購入費用](${SRC.ntaGlasses})、[No.1122](${SRC.nta1122})）。店のページには「控除の対象になります」と書くのではなく、「処方せんに基づいて作った場合、医療費控除の申告に使える領収書を発行します」のように、店ができることだけを書きます。`,
          ],
        },
        {
          heading: "コンタクトレンズ・補聴器も扱う場合",
          paragraphs: [
            `コンタクトレンズは、視力補正を目的としないカラーコンタクトも含めて高度管理医療機器で（カラーコンタクトは2009年11月4日から）、販売には都道府県知事の販売業の許可と販売管理者の設置が必要です（[厚生労働省](${SRC.mhlwColorCl})）。販売しているなら、許可を受けていること、眼科の受診と処方の案内、定期検査の勧めを書き、メガネとは別のページにします。`,
            `補聴器を扱う場合は、認定補聴器技能者の在籍（テクノエイド協会の認定。[滋賀県の案内](${SRC.shigaHearing})）、試聴・貸し出しの期間、調整の回数と費用、耳鼻咽喉科の受診を勧めていることを書きます。医療機関の側の書き方と医療費控除の書類は[耳鼻咽喉科のAI検索対策](/guide/ent-clinic-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "海外の例：米国では、検眼後に処方箋を渡すことが決まっている",
          paragraphs: [
            `米国のFTCは2024年6月に「Eyeglass Rule」の改正を発表しました。屈折の検査のあと、すぐに（メガネを売る話をする前に）処方箋を渡すこと、メガネを売って利益を得る検眼医・眼科医は処方箋を受け取ったことの署名による確認を求めて3年間保存すること、本人の同意があれば電子で渡せること、処方箋を渡す条件としてメガネの購入を求めてはいけないことなどが決められています（[FTC](${SRC.ftcEyeglass})）。米国で検眼と販売を一緒に行う店は、「検査のあと処方箋をお渡しします。他店で作ることもできます」とサイトに書いておくと、AIが「処方箋だけもらえる？」に答えられます。国ごとに決まりは違うので、営業する国のルールを確認してください。`,
          ],
        },
        {
          heading: "構造化データ：Optician と、視力測定・レンズの追加料金を Service で",
          paragraphs: [
            `schema.orgにはメガネ店の型 [Optician](${SRC.optician}) があり、「読書用メガネなど、視力を補う器具を売る店」と説明されています。MedicalBusiness の下、つまり LocalBusiness の仲間です（schema-dts 2.1.0で確認、2026年12月3日）。店の主体を Optician で出し、視力測定・遠近両用レンズ・保証などを Service と Offer で出すと、本文の表と同じ事実をAIに渡せます。補聴器の専門の部門が別の店として営業しているなら、その部門は Audiology で別に出します。`,
            `Googleは、AIによる概要やAIモードに表示されるための追加の要件や特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。構造化データだけに書いて本文にない価格や保証は出さないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressのメガネ店のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「小売店」を選びます（業種は Store になります）。設定画面の「業種（schema.org型）」の欄を Optician に書き換えると、そのまま Optician として出ます。",
            "名前・住所・電話番号・営業時間・定休日を、Googleビジネスプロフィールと同じ表記で入れます。説明には、視力測定の時間と、即日でお渡しできる条件を1〜2文で書きます。",
            "視力測定・遠近両用・薄型・調光・他店フレームへのレンズ入れ・保証などを「サービス」に登録します（最大20件）。名前・価格・URL・説明を入れ、説明に日数と条件を書きます。サービスはllms.txtにも載ります。",
            "「予約なしで測れますか」「今日受け取れますか」「合わなかったら交換できますか」「子どもの治療用眼鏡の書類は出せますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金・保証のページに置きます。",
            "料金・日数・保証・子どものメガネのページを llms.txt にまとめて載せたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "フレーム価格に含まれるレンズと、追加料金がかかる条件と金額が、税込で表になっている。",
            "よくある組み合わせの総額の例がある。セールの価格には期間が書かれ、終わったセールが残っていない。",
            "即日でお渡しできる条件（レンズの種類・度数・受付の締切）と、取り寄せの日数が書かれている。",
            "視力測定の内容・所要時間・予約の要否・料金と、眼科の受診を勧める場合が書かれている。",
            "資格は正しい名前で、在籍する店舗・曜日まで書かれている。持っていない資格は書いていない。",
            "度数交換・破損の保証の期間・回数・費用・対象外・手続きが書かれている。",
            "眼科の処方箋の持ち込みと、他店のフレームへのレンズ入れの可否と金額が書かれている。",
            "子どもの治療用眼鏡で出せる書類と、医療費控除の領収書の扱いが、店ができることだけで書かれている。",
            "コンタクトレンズ・補聴器を扱う場合、許可・資格・受診の案内がメガネとは別のページにある。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（Optician＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、お客様が聞きそうな質問をAIに投げます。「◯◯駅 メガネ 即日」「◯◯市 遠近両用 メガネ店」「◯◯ 子ども メガネ 弱視 作れる」のような地域＋条件の質問で名前が出るか、出たときに価格・日数・保証を正しく答えているかを見ます。間違っていたら、どのページのどの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（店の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "メガネ店のAI検索対策は、何から始めればいいですか？", a: "まず、フレーム価格に含まれるレンズと追加料金の条件、即日でお渡しできる条件と取り寄せの日数、保証の期間と対象を、それぞれ1つの表にして店のページに書きます。そのあと、同じ事実を構造化データ（Optician＋Service）とllms.txtに出します。" },
        { q: "メガネ店の構造化データの型は何にすればいいですか？", a: "schema.orgにはメガネ店の型 Optician があり、MedicalBusiness の下の、LocalBusiness の仲間です。店の主体を Optician で出し、視力測定・レンズの追加料金・保証を Service と Offer で出します。本文と同じ内容にします。" },
        { q: "「最短30分」と書いてもいいですか？", a: "書いてかまいませんが、条件を一緒に書きます。レンズの種類、度数の範囲、受付の締切の時刻、取り寄せになる場合の日数です。条件がないと、AIがどんなメガネでも当日に受け取れると答えるおそれがあります。" },
        { q: "子どものメガネは医療費控除の対象になると書いていいですか？", a: "一般的な近視や遠視の矯正のためのメガネは対象になりません。医師の治療に直接必要で、病名などを書いた所定の処方せんがある場合が対象です。店のページには、処方せんに基づいて作った場合に出せる領収書や書類など、店ができることだけを書き、判断は税務署や保険者に確認するよう案内します。" },
        { q: "スタッフの資格はどう書けばいいですか？", a: "眼鏡作製は2021年度に国の技能検定の職種になり、2022年度から1級・2級の試験が行われています。合格者は技能士と名乗れます。持っている資格を正しい名前で、在籍する店舗・曜日とともに書き、持っていない資格や使われなくなった呼び方は書かないようにします。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、料金・日数・保証・視力測定の条件をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがメガネ店のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで視力測定・レンズの追加料金・保証などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。眼鏡市場、Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Optical Shops: Prices, Turnaround, Warranty | Nurevo",
      description: "AEO for optical and eyewear shops: publish lens upgrade prices, turnaround, warranties, eye test details and prescription rules so AI answers correctly.",
      h1: "AI search for optical shops: getting AI to read your total price, turnaround, warranty and eye tests correctly",
      lead: "AI search optimization (AEO) for an optical shop comes down to one thing: write, as plain text, what a pair of glasses will cost in the end, when the customer can pick them up, and what happens if they do not suit. People who ask an AI \"Where near Example Station can I get glasses today?\" or \"How much extra are progressive lenses?\" want how the total is worked out, the turnaround and the warranty terms more than frame photos. Put those facts on your pages with their conditions, and publish the same facts in structured data (Optician) and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 3, 2026 (JST). We checked the regulator pages (Japan's labour ministry and tax agency, a Tokyo ward, the US FTC) and the top-ranking articles cited here on December 3, 2026. Examples come from Japan, where Nurevo is based, and the United States; check the rules where you trade.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere.",
      ],
      sections: [
        {
          heading: "What people ask AI about optical shops: six facts they settle before buying",
          paragraphs: [
            "With glasses, both the price and the pick-up day depend on the prescription and the lens type. So questions to AI lean less towards \"stylish frames\" and more towards \"what will it cost me, and when can I have them?\". Here are the question types and the facts an AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example", "Facts the AI needs"],
            rows: [
              ["Total price", "\"How much with lenses? Do thinner lenses cost more?\"", "Lenses included in the frame price, when extras apply and how much"],
              ["Turnaround", "\"Which optician can do glasses today?\"", "Same-day conditions (prescription range, lens type), order-in times, pick-up options"],
              ["Eye test", "\"Can I get a vision check without booking? How long does it take?\"", "What is tested, how long, booking, who tests, when you refer to an eye doctor"],
              ["Warranty", "\"Can I swap them if I can't see well?\"", "Prescription-change and breakage cover: period, how many times, cost, exclusions"],
              ["Prescriptions and children", "\"Can you make glasses from my eye doctor's prescription? What about my child?\"", "Bringing a prescription, documents for treatment glasses, receipts"],
              ["Other products", "\"Do you sell contact lenses or hearing aids?\"", "Licences, referral to an eye doctor, hearing aid staff"],
            ],
            caption: "The example questions illustrate this guide. They are not measured question frequencies.",
          },
        },
        {
          heading: "A useful survey: for after-purchase questions, AI cited the chains' own sites",
          paragraphs: [
            `One survey put 80 questions about 10 Japanese eyewear chains to ChatGPT, Gemini, Google AI Mode and AI Overviews ([CommercePick](${SRC.commercepick}), November 12, 2026, run by a generative engine optimization firm). Of 3,758 valid answers, the 25 \"after purchase\" questions about warranties and adjustments (1,168 answers) named the chain Megane Ichiba most often, in 85.6% of answers, and cited its official site in 50.8%.`,
            "The firm ran the survey itself and did not publish the question list or how mentions were counted, and the article itself notes that being named is not a recommendation. Still, it suggests that for conditional questions such as warranties and adjustments, AI often uses a shop's own pages as the source. A small shop that writes its warranty, turnaround and price conditions on its own pages gives AI something to use.",
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 3, 2026 we picked 12 top-ranking Japanese and English articles for queries such as \"optical shop AI search\" and \"メガネ店 AI検索対策\" and read 10. The closest Japanese one, [Uravation on eyewear and hearing aid shops](${SRC.uravation}) (September 20, 2026), covers how to describe qualifications and the tax treatment of hearing aids in detail, but gives price, warranty and turnaround only as blank templates, with no structured data code or WordPress steps, and the 2026 exam dates it lists have already passed. [GMO's local AIO guide](${SRC.gmo}) (updated November 27, 2026) and [an LLMO explainer](${SRC.aio172}) (November 24, 2026) are general and say nothing specific to optical shops.`,
            `In English, [bili.ai's guide for optometrists](${SRC.bili}) (March 11, 2026) discusses whether to show insurance and glasses prices but gives no wording. [Avenue Z](${SRC.avenuez}) (April 29, 2026) advises standardizing warranties, try-on and returns, with no wording and no sourced figures. [INSIDEA](${SRC.insidea}) (updated November 20, 2026) covers local businesses in general. This guide adds wording tables for prices, turnaround and warranties, Optician JSON-LD, WordPress steps, official conditions for children's treatment glasses and tax relief in Japan, the US prescription release rule, and a way to check results.`,
          ],
        },
        {
          heading: "Prices: show which lenses the frame price includes and what adds to it",
          paragraphs: [
            "\"Complete glasses from $99\" does not let an AI answer \"is that the price for my prescription?\". Put the lenses included in the frame price and the conditions for extras in one table, in terms customers can apply themselves (prescription numbers, lens names).",
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Included", "Lens type and processing in the frame price", "Single-vision aspheric lenses (index 1.60), UV protection, vision check, fitting, case"],
              ["Thinner lenses", "Roughly which prescriptions, and the price", "Strong prescriptions (about ±6.00 sphere and over) in 1.67 index: +$25"],
              ["Progressives", "The extra cost and the longer turnaround", "+$45. Ready in 5 to 7 days"],
              ["Special lenses", "Tints, photochromic, blue-light filters", "Photochromic +$60 (ordered in)"],
              ["Your own frame", "Whether you fit lenses to other frames, and the fee", "Frames bought elsewhere: lens price + $15 fitting. We explain before fitting that we cannot cover breakage"],
              ["Total example", "A common combination", "Frame $79 + progressives $45 = $124 (tax included)"],
            ],
            caption: "Amounts, prescription values and indexes are example wording. Write your own terms.",
          },
          after: [
            "State whether prices include tax, and give dates for sale prices. Old promotions left on the site lead AI to quote old prices. See [AI search for pricing pages](/guide/pricing-page-ai-search/) for the full approach.",
          ],
        },
        {
          heading: "Turnaround: put conditions on \"same day\"",
          paragraphs: [
            "\"Ready in 30 minutes\" usually applies only to lenses in stock and prescriptions within a range. Without the conditions, AI may say any glasses can be picked up the same day. Write four things.",
          ],
          list: [
            "Same-day conditions: lens type (single vision only, for example), prescription range, astigmatism limits, and the cut-off time (orders by 6 pm ready the same day).",
            "Order-in times: typical days for progressives, thin or photochromic lenses, and when holidays add to them.",
            "Pick-up: in store only, or by post (and the postage).",
            "Busy times: when waits get longer (weekends, before the school year) and whether booking shortens them.",
          ],
        },
        {
          heading: "Eye tests and prescriptions: what is measured, how long it takes, who does it",
          paragraphs: [
            "On the eye test page, write what is measured (subjective and objective refraction, binocular balance, a trial frame), how long it takes, whether and how to book, and the fee. Also say when you send people to an eye doctor first, such as pain or a sudden change in vision. That gives AI material for the question \"should I go to an eye doctor or an optician?\".",
            `If you list qualifications, use their correct names and rules for your country. In Japan, for example, the labour ministry added eyeglass making (眼鏡作製) to the national trade skills tests in fiscal 2021, with grade 1 and grade 2 exams from fiscal 2022, with the 日本眼鏡技術者協会 (an industry association) as the designated exam body; those who pass may call themselves 技能士 (certified skilled workers) ([MHLW announcement](${SRC.mhlwGinou}), [skills test overview](${SRC.mhlwGinouIndex})). Rather than just \"qualified staff\", say which shop and which days they work, so AI can treat it as a fact about each shop. Do not list qualifications you do not hold, or titles that are no longer used.`,
            "Say whether customers can bring an eye doctor's prescription, whether you make glasses exactly to it, how you treat its expiry, and what the warranty covers for glasses made to an outside prescription. For the clinic side, see [AI search for eye clinics](/guide/eye-clinic-ai-search/).",
          ],
        },
        {
          heading: "Warranty: period, cover, number of claims and cost, one line each",
          paragraphs: [
            "\"Peace-of-mind guarantee\" does not let AI answer \"can I swap them for free if they don't suit me?\". Write each warranty in the shape below, including what is not covered.",
          ],
          table: {
            head: ["Warranty", "What to write", "Example wording"],
            rows: [
              ["Prescription change", "Period, number of times, cost, lenses covered", "Once, free, within 3 months of pick-up. Progressives included"],
              ["Breakage", "Period, cost, frame or lenses", "Breakage within 1 year: same item replaced at half price (once)"],
              ["Adjustments and repairs", "What is free, whether you adjust glasses bought elsewhere", "Nose pad replacement and fitting are free, including glasses bought elsewhere"],
              ["Exclusions", "Loss, deliberate damage, glasses made to an outside prescription", "Loss is not covered. For glasses made to an eye doctor's prescription, prescription changes are covered only if the prescription changes"],
              ["How to claim", "What to bring", "Warranty card (or receipt) and the glasses"],
            ],
            caption: "Periods, counts and costs are example wording. Write your own terms.",
          },
        },
        {
          heading: "Children's glasses: point to the right documents, not to promises",
          paragraphs: [
            `In Japan, glasses used to treat a child's amblyopia and similar conditions can be partly refunded by health insurance. [Minato City's page](${SRC.minatoChild}) (updated May 25, 2026), for example, covers children under 9, for glasses that correct refraction for amblyopia, strabismus or after congenital cataract surgery. The claim needs the original receipt, a copy of the glasses prescription written by an insurance doctor, and the clinic's test results. A replacement pair is covered after at least 1 year of wear for children under 5 and 2 years for children 5 and over. Because procedures differ by insurer, a shop should say which documents it can issue and tell parents to check eligibility with their insurer.`,
            `For Japan's medical expense deduction, glasses for ordinary short- or long-sightedness do not qualify. The National Tax Agency allows glasses that are directly needed for treatment a doctor is currently giving (amblyopia, strabismus, cataract, glaucoma and certain listed conditions), with the prescribed form naming the condition ([NTA: cost of glasses](${SRC.ntaGlasses}), [No.1122](${SRC.nta1122})). On your site, do not say \"this is tax deductible\"; say only what the shop does, such as \"for glasses made to that prescription, we issue a receipt you can use for the deduction claim\". Other countries have different rules.`,
          ],
        },
        {
          heading: "If you also sell contact lenses or hearing aids",
          paragraphs: [
            `In Japan, contact lenses, including colour lenses that do not correct vision (since November 4, 2009), are highly controlled medical devices, and selling them needs a prefectural sales licence and a designated sales manager ([MHLW](${SRC.mhlwColorCl})). If you sell them, say that you hold the licence, explain the eye doctor visit and prescription, recommend regular check-ups, and keep this on a page separate from glasses. Rules differ by country.`,
            `If you sell hearing aids, state whether certified hearing aid technicians work there (in Japan, certified by the Association for Technical Aids; see [Shiga Prefecture](${SRC.shigaHearing})), trial or loan periods, how many adjustments are included and at what cost, and that you recommend an ear, nose and throat check-up. The clinic side and tax documents are covered in [AI search for ENT clinics](/guide/ent-clinic-ai-search/).`,
          ],
        },
        {
          heading: "In the US: prescriptions must be released after an eye exam",
          paragraphs: [
            `In June 2024 the US Federal Trade Commission announced updates to the Eyeglass Rule. The prescription must be given immediately after a refractive eye exam, before any offer to sell glasses. Optometrists and ophthalmologists with a financial interest in selling eyewear must ask the patient to sign a confirmation of receipt and keep it for three years. A digital copy is allowed with the patient's verifiable consent. Prescribers still cannot require a glasses purchase before releasing the prescription ([FTC](${SRC.ftcEyeglass})). A US shop that tests eyes and sells glasses can write \"We give you your prescription after the exam; you are free to have glasses made elsewhere\", which lets AI answer \"can I just get my prescription?\".`,
          ],
        },
        {
          heading: "Structured data: Optician, plus eye tests and lens upgrades as Service",
          paragraphs: [
            `schema.org has a type for optical shops, [Optician](${SRC.optician}), described as a store that sells reading glasses and similar devices for improving vision. It sits under MedicalBusiness, so it is a kind of LocalBusiness (checked in schema-dts 2.1.0 on December 3, 2026). Publish the shop as Optician, and the eye test, progressive lenses and warranty as Service with Offer, so AI gets the same facts as your tables. If a hearing aid department trades as a separate shop, publish it separately as Audiology.`,
            `Google says there are no additional requirements or special schema.org markup needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Do not put prices or warranty terms in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress optical shop site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (since 0.9.1 there is no duplicate structured data with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Retail shop\" (this sets the business type to Store). In Settings, change \"Business type (schema.org type)\" to Optician; it is published as Optician.",
            "Enter your name, address, phone number, opening hours and closing days exactly as they appear on your Google Business Profile. In the description, give the eye test time and your same-day conditions in one or two sentences.",
            "Add the eye test, progressives, thin lenses, photochromic lenses, fitting lenses to other frames and your warranties as Services (up to 20), with name, price, URL and a description that includes turnaround and conditions. Services are listed in llms.txt too.",
            "Enter answers to \"Can I get a vision check without booking?\", \"Can I pick them up today?\", \"Can I swap them if they don't suit me?\" and similar questions as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your price and warranty pages.",
            "To group your price, turnaround, warranty and children's pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, then run a diagnosis on the AEO score screen and fill in anything missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check), no sign-up needed, to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The lenses included in the frame price, and when extras apply and how much, are in a table with tax stated.",
            "There is a total price example for a common combination. Sale prices carry dates, and ended sales are gone.",
            "Same-day conditions (lens type, prescription range, cut-off time) and order-in times are written.",
            "What the eye test covers, how long it takes, booking, fees and when you refer to an eye doctor are written.",
            "Qualifications use their correct names, with the shop and days each person works. None you do not hold.",
            "Prescription-change and breakage warranties show period, number of claims, cost, exclusions and how to claim.",
            "Whether you accept outside prescriptions and fit lenses to other frames, and the fee, are written.",
            "Documents you can issue for children's treatment glasses and receipts for tax claims are described as what the shop does, not as promises.",
            "If you sell contact lenses or hearing aids, licences, staff and referral advice are on separate pages.",
            "Name, address, phone and hours match your Google Business Profile, and structured data (Optician + Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions customers would ask: \"glasses same day near Example Station\", \"optician for progressives in Example City\", \"glasses for a child with amblyopia in Example City\". Check whether your name appears and, if it does, whether price, turnaround and warranty are right. If something is wrong, find which page and which wording caused it, and fix that.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should an optical shop start with AI search?", a: "Put three tables on your pages: the lenses included in the frame price and when extras apply, same-day conditions and order-in times, and warranty periods and cover. Then publish the same facts in structured data (Optician + Service) and llms.txt." },
        { q: "Which schema.org type should an optical shop use?", a: "schema.org has Optician, a MedicalBusiness subtype and so a kind of LocalBusiness. Publish the shop as Optician and the eye test, lens upgrades and warranties as Service with Offer, matching the visible text." },
        { q: "Can I say \"ready in 30 minutes\"?", a: "Yes, with the conditions: lens type, prescription range, the cut-off time and how long it takes when lenses must be ordered in. Without them, AI may say any glasses can be collected the same day." },
        { q: "Can I say children's glasses are tax deductible?", a: "In Japan, glasses for ordinary short- or long-sightedness are not deductible; glasses directly needed for a doctor's current treatment, with the prescribed form, are. On your site, describe only what the shop does, such as the receipts and documents you issue, and point parents to the tax office or their insurer. Rules differ by country." },
        { q: "In the US, do I have to give customers their prescription?", a: "Under the FTC Eyeglass Rule, prescribers must give the prescription immediately after a refractive eye exam and cannot require a glasses purchase first; those with a financial interest in selling eyewear must also request a signed confirmation and keep it for three years. Saying this on your site helps AI answer \"can I just get my prescription?\"." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends my shop?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your prices, turnaround, warranty and eye test conditions in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your optical shop site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your eye test, lens upgrades, warranties and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Megane Ichiba, Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
