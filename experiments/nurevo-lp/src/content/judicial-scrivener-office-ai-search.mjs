// Content page (industry): AI search (AEO) for 司法書士 (judicial scrivener)
// offices. Angle: the facts a person settles before asking an office to handle
// an inheritance registration - the legal deadline (相続登記の申請義務化, since
// 2024-04-01, 3 years, 過料 up to 10万円, older inheritances by 2027-03-31, 相続人
// 申告登記 as the simple option, 住所等変更登記 from 2026-04-01), the total cost
// split into the office's fee, 登録免許税 (4/1000, exemptions to 2027-03-31) and
// out-of-pocket costs, what a 司法書士 may and may not do (第3条, 簡裁訴訟代理等
// 関係業務 by certified scriveners up to 140万円, referral to tax accountants and
// lawyers), and registration that can be checked (第8条, 第73条第3項, 日司連の検索).
// Separate from administrative-scrivener-office-ai-search (行政書士, permits),
// tax-accountant-office-ai-search, labor-social-security-attorney-ai-search,
// pricing-page-ai-search and person-profile-page-ai-search (linked, not repeated).
//
// Written 2026-12-06 8時 (JST).
//
// Nurevo facts (plugin source, as used in the other professional-office articles):
// setup wizard "Professional services" (ja: 専門サービス) sets ProfessionalService;
// the "Business type (schema.org type)" setting is free text published as is.
// Services up to 20 (Service + Offer, also in llms.txt). Filter
// webmcp_canary_llms_txt_lines. Free monthly check: three questions to Perplexity
// from business type and area, never the name. Pro measurement (beta) on
// Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All in One Expansion
// Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-06):
// - MOJ minji05_00599 (令和6年3月28日): 施行日 令和6年4月1日; 知った日から3年以内;
//   10万円以下の過料; inheritances before the start date: by 令和9年3月31日;
//   正当な理由 examples (相続人が極めて多数, 遺言の有効性・遺産の範囲の争い, 重病,
//   経済的困窮); 相続人申告登記 satisfies only the basic duty, not the duty after
//   遺産分割.
// - MOJ minji05_00602 (令和8年3月24日): 相続人申告登記 - no 登録免許税, can be filed
//   online in a browser without seal or e-signature; 法定相続情報一覧図 can replace
//   戸籍.
// - MOJ minji05_00693 (令和7年10月30日): 住所等変更登記 duty from 令和8年4月1日,
//   2年以内, 5万円以下の過料, earlier changes by 令和10年3月31日; スマート変更登記.
// - NTA No.7191 (令和8年4月1日現在法令等): 相続による所有権の移転 1,000分の4; base
//   in principle the 固定資産課税台帳 price. Exemptions (land only) to 令和9年3月31日:
//   MOJ page7_000017 (更新日2026年4月1日) - land of a person who died before
//   registering; land of 100万円以下 (nationwide since 令和7年度改正).
// - 司法書士法 (read on hourei.net mirror, latest amendment 令和元年法律第37号; e-Gov
//   linked): 第1条 使命; 第3条第1項第1号 登記・供託の代理, 第5号 相談, 第6号 簡裁;
//   第3条第2項 簡裁訴訟代理等関係業務 limited to certified scriveners; 第8条 名簿
//   at 日本司法書士会連合会; 第73条第1項 non-members may not do 第3条第1項1-5号;
//   第73条第3項 name restriction (第79条 100万円以下の罰金).
// - courts.go.jp 下級裁判所: 簡易裁判所 handles claims not over 140万円.
// - MOJ minji115: only scriveners certified by the 法務大臣 may do 簡裁訴訟代理等関係業務.
// - 日司連 報酬 page: each scrivener sets fees freely. 日司連 司法書士検索 (データ
//   更新日2026年11月24日): search by 会・name・location, 法人, option for 認定.
// - Advertising: no 日司連-wide advertising regulation found; 神奈川県司法書士会会則
//   第92条 forbids false or exaggerated ads (so the article says "your 司法書士会の
//   会則・規程").
// Top articles read 2026-12-06 (see PR): uravation 司法書士・行政書士 (2026-08-03),
// uravation 士業AIO (07-20, upd 09-05), バズ部 司法書士のSEO (upd 2025-05-02),
// 0120 士業のAIO (07-18, upd 10-22), jinrai 弁護士LLMO (05-27, upd 12-03),
// Nifty probate (07-06), Texta estate planning (2025-03), Foster Web Marketing
// (undated, 2026), Justia Onward (undated), WealthCounsel (06-12), Christoph
// Olivier (07-17, upd 10-18). stellagent redirected to another host (not read).
// Not stated (not verified): 日司連 報酬アンケート figures (PDF not read), when
// fees were liberalised, fees of 戸籍・登記事項証明書, 法定相続情報証明制度 details
// beyond the 相続人申告登記 page, rules on 補助者.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  duty: "https://www.moj.go.jp/MINJI/minji05_00599.html",
  declare: "https://www.moj.go.jp/MINJI/minji05_00602.html",
  address: "https://www.moj.go.jp/MINJI/minji05_00693.html",
  tax: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7191.htm",
  exempt: "https://houmukyoku.moj.go.jp/homu/page7_000017.html",
  law: "https://laws.e-gov.go.jp/law/325AC1000000197",
  courts: "https://www.courts.go.jp/about/sosiki/kakyusaibansyo/index.html",
  certified: "https://www.moj.go.jp/MINJI/minji115.html",
  fees: "https://www.shiho-shoshi.or.jp/about/remuneration/",
  search: "https://www.shiho-shoshi.or.jp/search/",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  legal: "https://schema.org/LegalService",
  uravation: "https://uravation.com/llmo/shiho-gyoseishoshi-llmo-taisaku/",
  uravationShigyo: "https://uravation.com/llmo/shigyo-aio-taisaku/",
  bazubu: "https://lucy.ne.jp/bazubu/?p=53265",
  aio0120: "https://0120.co.jp/blog/aio-146/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/27/law-firm-llmo-three-fatal-mistakes/",
  nifty: "https://niftymarketing.com/probate-lawyer-seo-for-ai-search/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/real-estate/estate-planning-law",
  foster: "https://www.fosterwebmarketing.com/blog/when-the-great-wealth-transfer-meets-ai-search.cfm",
  olivier: "https://christopholivierconsulting.com/?p=7678",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.jp/#organization",
      "name": "例司法書士事務所（例）",
      "description": "◯◯市の司法書士事務所です。所属司法書士2名（うち簡裁訴訟代理等関係業務の認定を受けた司法書士1名、◯◯司法書士会）。相続登記・相続人申告登記・住所変更登記と、売買・贈与の登記を受けています。面談は事務所かオンライン。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "◯◯県",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "相続登記（土地1筆・建物1棟、相続人3人まで）",
      "serviceType": "相続登記",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "88000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。戸籍の収集と遺産分割協議書の作成を含みます。登録免許税（固定資産税評価額の1,000分の4）と、戸籍・登記事項証明書などの実費は別にかかります。"
      }
    },
    {
      "@type": "Service",
      "name": "相続人申告登記",
      "serviceType": "相続人申告登記",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "22000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込、相続人1人あたり）。登録免許税はかかりません。遺産分割が決まったあとは、別に相続登記が必要です。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.com/#organization",
      "name": "Example Title & Estate Registration Office",
      "description": "Property registration office in Example City. Two licensed practitioners, one also certified to represent clients in small-claims court. Inheritance registrations, heir declarations, address updates, and sale and gift transfers. Meetings at the office or online.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "Example State",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Inheritance registration (one plot and one building, up to three heirs)",
      "serviceType": "Inheritance registration",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "650",
        "priceCurrency": "USD",
        "description": "Our fee. Includes collecting family registers and drafting the estate division agreement. Registration tax (0.4% of the assessed value) and certificate fees are paid separately."
      }
    },
    {
      "@type": "Service",
      "name": "Heir declaration filing",
      "serviceType": "Heir declaration",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "160",
        "priceCurrency": "USD",
        "description": "Our fee per heir. No registration tax is charged. Once the estate is divided, a full inheritance registration is still needed."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 期限・費用・業務の範囲・所属司法書士のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 相続登記の期限と費用';
    $lines[] = '';
    $lines[] = '- [相続登記の義務化：期限と、間に合わないときの相続人申告登記](https://example.jp/deadline/)';
    $lines[] = '- [費用の内訳：報酬・登録免許税・実費と総額の例](https://example.jp/fees/)';
    $lines[] = '- [受ける業務と、税理士・弁護士につなぐ場合](https://example.jp/scope/)';
    $lines[] = '- [所属する司法書士と登録番号・認定の有無](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the deadline, cost, scope and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Inheritance registration: deadlines and costs';
    $lines[] = '';
    $lines[] = '- [The filing deadline, and the heir declaration if you cannot meet it](https://example.com/deadline/)';
    $lines[] = '- [Cost breakdown: our fee, registration tax, other costs and a worked total](https://example.com/fees/)';
    $lines[] = '- [What we handle, and when we refer you to a tax accountant or lawyer](https://example.com/scope/)';
    $lines[] = '- [Our practitioners, registration numbers and certifications](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "judicial-scrivener-office-ai-search",
  targetQueries: [
    "司法書士事務所 AI検索対策",
    "司法書士 LLMO",
    "相続登記 司法書士 ChatGPT",
    "estate registration firm AI search",
    "probate property transfer ChatGPT visibility",
    "LegalService schema law office",
  ],
  related: ["administrative-scrivener-office-ai-search", "tax-accountant-office-ai-search", "labor-social-security-attorney-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "司法書士事務所のAI検索対策：相続登記の期限と費用をAIに | Nurevo",
      description: "司法書士事務所のAI検索対策。相続登記の義務化の期限、報酬・登録免許税・実費を分けた総額、簡裁代理を含む業務の範囲、登録している司法書士を、AIが正しく答えられる形で書く方法と、構造化データ・WordPressの手順。",
      h1: "司法書士事務所のAI検索対策：相続登記の期限・費用の内訳・業務の範囲をAIに正しく読ませる手順",
      lead: "司法書士事務所のAI検索対策（AEO）でいちばん大事なのは、「いつまでに何をしないといけないのか、全部でいくらかかって、そのうち事務所の報酬はいくらか、この事務所に何を頼めて、誰が担当するのか」を、事務所のページに条件つきで書くことです。AIに「相続登記はいつまでにしないといけない？」「司法書士に頼むと全部でいくら？」と聞く人は、事務所の理念よりも、期限と費用の内訳を知りたがっています。法務省・国税庁の公式の情報と合わせてこれを書き、同じ事実を構造化データとllms.txtにも出すと、AIが事務所の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月6日（JST）。法務省・国税庁・裁判所・日本司法書士会連合会のページと司法書士法、本文で取り上げた上位記事は、リンク先で2026年12月6日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。広告の書き方は、所属する司法書士会の会則・規程で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "司法書士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "司法書士に相続登記を頼む人の多くは、親が亡くなってしばらくたち、「放っておいていいのか」「自分でできるのか」「頼むといくらか」を調べている段階です。AIへの質問は「おすすめの司法書士は？」より、期限と費用の質問から始まり、そのあとに事務所の名前を聞く流れになります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["期限", "「相続登記はいつまでにしないといけない？罰則はある？」", "義務化の開始日、3年の数え方、昔の相続の期限、間に合わないときの方法"],
              ["費用の総額", "「土地と家の相続登記を司法書士に頼むと全部でいくら？」", "報酬・登録免許税・実費の内訳、評価額を入れた総額の例"],
              ["自分でできるか", "「相続登記は自分でできる？司法書士に頼む違いは？」", "事務所が代わりにする作業の一覧、自分でする場合の注意"],
              ["業務の範囲", "「相続税の申告も司法書士に頼める？」「兄弟ともめていても頼める？」", "受ける業務と、税理士・弁護士につなぐ場合"],
              ["地域と方法", "「実家が遠方でも頼める？オンラインで相談できる？」", "対応する地域、遠方の不動産の扱い、面談・郵送・オンラインの方法"],
              ["誰が担当するか", "「この事務所の司法書士は登録している？簡裁の代理もできる？」", "所属司法書士の氏名・登録番号・所属司法書士会、認定の有無、法人の名称"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月6日に、「司法書士 LLMO」「司法書士 AIO対策」「probate lawyer AI search」などで上位の記事を、日本語と英語で12本選び、11本を読みました（1本は別のサイトに転送され、読んでいません）。日本語でいちばん近い[uravationの司法書士・行政書士の記事](${SRC.uravation})（2026年8月3日）は、相続登記の義務化の期限と過料、登録免許税の税率を公式の情報へのリンクつきで書き、報酬と実費を分ける考え方も示しています。一方で、評価額を入れた総額の計算例、構造化データのコード、WordPressの手順はなく、簡裁訴訟代理の説明も短めです。[uravationの士業のAIO対策](${SRC.uravationShigyo})と[0120の士業のAIO対策](${SRC.aio0120})は士業全般の内容で、相続登記の義務化はほとんど扱っていません。[バズ部の司法書士のSEO](${SRC.bazubu})（2025年5月2日更新）は従来のSEOの記事で、AI検索には触れていません。弁護士向けの[仁頼の記事](${SRC.jinrai})は測り方が具体的ですが、司法書士と相続登記の話はありません。`,
            `英語では、相続・遺言の分野の[Nifty Marketing](${SRC.nifty})（2026年7月6日）と[Christoph Olivier Consulting](${SRC.olivier})（2026年10月18日更新）が、AIに選ばれる考え方と広告の規則への注意を書いていますが、費用の書き方の例やコードはありません。[Texta](${SRC.texta})と[Foster Web Marketing](${SRC.foster})は一般論か市場の話です。この記事では、期限を日付と条件で書く文例、報酬・登録免許税・実費を分けた総額の表と計算例、司法書士法に沿った「何を頼めて、何を頼めないか」、照合できる登録の書き方、構造化データのJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "相続登記の義務化：期限を「日付と条件」で書く",
          paragraphs: [
            `法務省によると、相続登記の申請の義務化は2024年（令和6年）4月1日に始まり、相続で不動産を取得した人は、取得を知った日から3年以内に相続登記を申請しなければなりません。正当な理由なく申請しない場合は、10万円以下の過料の対象になります。2024年4月1日より前に起きた相続も対象で、その場合の期限は2027年（令和9年）3月31日です（[法務省：相続登記の申請義務化について](${SRC.duty})）。`,
            `期限までに遺産分割の話がまとまらない場合のために、相続人申告登記という手続きがあります。相続が始まったことと、自分が相続人であることを登記官に申し出るもので、登録免許税はかからず、オンラインでも申し出られます（[法務省：相続人申告登記](${SRC.declare})）。ただし、これで果たせるのは基本の義務だけで、そのあと遺産分割が決まったら、そこから3年以内に相続登記をする必要があります（[法務省](${SRC.duty})）。また、2026年（令和8年）4月1日からは、住所や氏名が変わったときの変更登記も、変わった日から2年以内の申請が義務になっています（正当な理由なく申請しない場合は5万円以下の過料。それより前の変更は2028年3月31日まで。[法務省：住所等変更登記の申請義務化](${SRC.address})）。`,
            "事務所のページには、この期限を、公式のページへのリンクと確認した日つきで書き、そのうえで「事務所としてどう対応するか」を書きます。AIは期限の一般論を公式の情報から答え、事務所の名前を出すときには、事務所のページの対応の書き方を使うことがあります。",
          ],
          list: [
            "期限の要約：「相続を知った日から3年以内。2024年4月1日より前の相続は2027年3月31日まで」と1行で書き、法務省のページにリンクします。",
            "間に合わない場合：遺産分割がまとまらないときの相続人申告登記を、相続登記との違い（あとで相続登記が必要）とあわせて書きます。",
            "事務所の対応：期限が近い依頼の受け方（先に相続人申告登記をするか）、戸籍の収集にかかるおおよその期間（事務所の実績の範囲で、条件つき）。",
            "あおらない：「過料を取られます」とだけ書かず、「正当な理由がない場合に、過料の対象になります」と、法務省の言い方に合わせます。",
          ],
        },
        {
          heading: "費用：報酬・登録免許税・実費を分けて、総額の例を書く",
          paragraphs: [
            `相続登記の費用は、事務所の報酬、国に納める登録免許税、戸籍や登記事項証明書などの実費の3つに分かれます。司法書士の報酬は、それぞれの司法書士が自由に決めることになっています（[日本司法書士会連合会：報酬について](${SRC.fees})）。登録免許税は、相続による所有権の移転では、不動産の価額（原則として固定資産課税台帳の価格）の1,000分の4です（[国税庁 No.7191 登録免許税の税額表](${SRC.tax})）。「相続登記 ◯円〜」と報酬の最低額だけを書くと、AIは「全部でいくらか」という質問に答えられず、登録免許税を含めた額と取り違えることもあります。`,
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["報酬", "事務所に払う金額と、何で増えるか", "土地1筆・建物1棟・相続人3人までで88,000円（税込）。不動産が1件増えるごとに◯円、相続人が1人増えるごとに◯円"],
              ["報酬に含まれる作業", "報酬の中でする作業", "戸籍の収集、相続関係説明図・遺産分割協議書の作成、登記の申請、完了後の書類の返却"],
              ["登録免許税", "国に納める税と計算のしかた", "固定資産税評価額の1,000分の4。評価額が合計2,000万円なら8万円"],
              ["実費", "事務所の報酬ではない費用", "戸籍・住民票・登記事項証明書などの手数料と郵送料。かかった額をそのまま請求"],
              ["免税になる場合", "登録免許税がかからない場合", "条件を満たす土地は2027年3月31日まで免税（下の段落）。該当するかは事務所で確認"],
              ["総額の例", "よくある条件の合計", "土地1筆・建物1棟（評価額2,000万円）・相続人3人：報酬88,000円＋登録免許税80,000円＋実費（◯円程度）"],
            ],
            caption: "報酬の金額・区切りは書き方の例です。相場を示すものではありません。登録免許税の計算は国税庁の税率によるもので、実際の税額は端数の処理などで変わることがあります。",
          },
          after: [
            `登録免許税には、2027年（令和9年）3月31日までの免税の措置があります。相続で土地を取得した人が登記をしないまま亡くなった場合の、その人への相続登記と、不動産の価額が100万円以下の土地の相続登記です（どちらも土地だけ。[法務局：相続登記の登録免許税の免税措置](${SRC.exempt})）。期限のある措置なので、事務所のページに書くときは期限と確認した日を入れ、措置が終わったら書き換えます。`,
            `報酬は税込で書き、最初の相談が無料かどうか、見積もりを出す時点、支払いの時期も書きます。「業界最安」のような言い方より、条件と内訳で書くほうがAIには使いやすく、会則の上でも安全です。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "業務の範囲：頼めること・頼めないことと、つなぐ先を書く",
          paragraphs: [
            `司法書士法は、司法書士の業務として、登記や供託の手続きの代理、法務局などに出す書類の作成、それらの相談などを定めています（第3条第1項）。簡易裁判所での訴訟の代理など（簡裁訴訟代理等関係業務）は、法務大臣の認定を受けた司法書士だけができます（第3条第2項、[司法書士法](${SRC.law})、[法務省：簡裁訴訟代理等関係業務の認定](${SRC.certified})）。簡易裁判所が扱うのは、訴訟の目的の価額が140万円を超えない請求です（[裁判所：下級裁判所](${SRC.courts})）。`,
            "相続の相談では、AIは「相続税の申告も頼める？」「相続人どうしでもめていても頼める？」という質問にも答えようとします。事務所のページで「相続のことは何でもご相談ください」とだけ書くと、AIは司法書士が相続税の申告や相続人どうしの争いの代理までできるかのように答えかねません。受ける業務と、ほかの専門家につなぐ場合を分けて書きます。",
          ],
          list: [
            "受ける業務：相続登記、相続人申告登記、住所・氏名の変更登記、遺産分割協議書の作成、売買・贈与・抵当権抹消の登記、（扱うなら）成年後見・遺言の手続き。",
            "認定司法書士が受ける業務：簡易裁判所での訴訟の代理など。認定を受けている司法書士の名前と、140万円を超える場合は受けられないこと。",
            "つなぐ先：相続税の申告は税理士、相続人どうしの争いの交渉や訴訟は弁護士に紹介する、と書きます。提携先がある場合は、紹介料の有無も含めて事実だけを書きます。",
            "自分でする人への情報：自分で申請する場合の法務局の窓口や手順のページにリンクし、事務所に頼むと何が変わるか（戸籍の収集、書類の作成、補正の対応）を書きます。",
          ],
        },
        {
          heading: "担当する司法書士：登録と認定を、照合できる形で書く",
          paragraphs: [
            `司法書士になるには、日本司法書士会連合会に備える司法書士名簿に登録を受ける必要があり（第8条）、司法書士でない人が「司法書士」やまぎらわしい名称を使うことは禁じられています（第73条第3項、違反は100万円以下の罰金。[司法書士法](${SRC.law})）。日本司法書士会連合会は、所属する司法書士会・氏名・事務所の所在地で司法書士を探せる[検索のページ](${SRC.search})を公開していて、簡裁訴訟代理等関係業務の認定を受けた司法書士で絞り込むこともできます（データ更新日2026年11月24日）。`,
            "AIや相談者が照合できるように、事務所のページには、所属する司法書士の氏名・登録番号・所属する司法書士会、簡裁訴訟代理等関係業務の認定の有無、司法書士法人なら正式な名称を書きます。司法書士でないスタッフがいる場合は、役割を分けて書きます。一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも会則にも向いた書き方"],
            rows: [
              ["「相続のことは何でもおまかせ」", "「相続登記と遺産分割協議書の作成を受けます。相続税の申告は提携の税理士を紹介します（紹介料はいただきません）」"],
              ["「過料を取られる前に今すぐ」", "「相続を知った日から3年以内の申請が義務です（2024年4月1日より前の相続は2027年3月31日まで）。法務省のページ」"],
              ["「相続登記 3万円〜」（報酬だけ）", "「報酬88,000円（税込、条件つき）＋登録免許税（評価額の1,000分の4）＋実費。評価額2,000万円の例では総額◯円」"],
              ["「相続登記の実績No.1」", "「2025年に当事務所が申請した相続登記は◯件（数え方：申請の件数）」（時点と数え方つき、根拠を残す）"],
            ],
            caption: "書き換えの例です。金額・件数は例で、所属する司法書士会の会則・規程に合っているかはご自身で確かめてください。",
          },
        },
        {
          heading: "対応エリア・方法・相談の受付",
          list: [
            "対応エリア：面談できる地域と、遠方の不動産（全国の法務局へのオンライン申請・郵送）を受けるか。出張の費用の扱い。",
            "方法：事務所・オンライン・出張の面談、郵送での書類のやり取り、平日以外の対応。",
            "相談の受付：最初の相談の時間と料金、見積もりを出すまでに必要な資料（固定資産税の納税通知書など）、依頼から登記の完了までの流れ。",
            "よくある場合ごとのページ：数次相続（相続登記をしないまま次の相続が起きた場合）、相続人に海外在住の人がいる場合、遺言がある場合など、事務所が受ける場合を分けて書きます。依頼者が特定される事例は書きません。",
          ],
        },
        {
          heading: "構造化データ：LegalService と、相続登記・相続人申告登記を Service で",
          paragraphs: [
            `schema.orgには、司法書士事務所だけのための型はありません。法律事務所などの [LegalService](${SRC.legal}) は「法律に関するサービス・助言・代理」の事業で、登記の代理を業務とする司法書士事務所にはこちらが近い型です。[ProfessionalService](${SRC.professional}) も使えますが、Service と混同されやすいことから地域の事業の型としては非推奨、という注記があります（schema-dts 2.1.0で確認）。大事なのは型の名前より中身で、事務所を LegalService で出し、相続登記・相続人申告登記などを Service と Offer で出して、本文の表と同じ事実を渡します。`,
            `Offer の price には事務所の報酬だけを入れ、登録免許税や実費は description に「別にかかる」と書きます。報酬と税を合わせた額を price に入れると、AIが「報酬が高い」と取り違えたり、本文の表と食い違ったりします。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの司法書士事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。LegalService にしたい場合は、設定画面の「業種（schema.org型）」の欄を LegalService に書き換えると、その型で出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属司法書士の人数と所属司法書士会、認定を受けた司法書士の有無、主な業務、対応の方法を1〜2文で書きます。",
            "相続登記・相続人申告登記・住所変更登記・遺産分割協議書の作成・売買や贈与の登記などを「サービス」に登録します（最大20件）。名前・価格（報酬だけ）・URL・説明を入れ、説明に報酬に含まれる作業と、登録免許税・実費が別にかかることを書きます。サービスはllms.txtにも載ります。",
            "「相続登記はいつまでに必要ですか」「全部でいくらかかりますか」「相続税の申告も頼めますか」「遠方の不動産も頼めますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を費用のページに置きます。",
            "期限・費用・業務の範囲・所属司法書士のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "相続登記の期限（3年、2024年4月1日より前の相続は2027年3月31日まで）が、法務省のページへのリンクと確認した日つきで書かれている。",
            "相続人申告登記を、相続登記との違い（あとで相続登記が必要、登録免許税はかからない）とあわせて書いている。",
            "費用が、報酬・登録免許税・実費に分けて税込で書かれ、評価額を入れた総額の例がある。",
            "登録免許税の免税の措置を書く場合、2027年3月31日の期限と確認した日が入っている。",
            "受ける業務と、税理士・弁護士につなぐ場合が分けて書かれ、「何でもおまかせ」のような表現がない。",
            "簡裁訴訟代理等関係業務を受ける場合、認定を受けた司法書士の名前と、140万円を超える請求は受けられないことが書かれている。",
            "所属司法書士の氏名・登録番号・所属司法書士会、法人の正式名称が書かれ、司法書士でないスタッフの役割と分けてある。",
            "件数を書く場合は数え方と時点があり、根拠を残してある。依頼者が特定される書き方をしていない。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（LegalService＋Service、price は報酬だけ）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "広告の書き方について、所属する司法書士会の最新の会則・規程で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、相談者が聞きそうな質問をAIに投げます。「◯◯市 司法書士 相続登記 費用」「◯◯市 相続人申告登記 司法書士」「実家が遠方 相続登記 オンライン 司法書士」のような、地域や条件を組み合わせた質問で事務所の名前が出るか、出たときに期限・費用の内訳・業務の範囲・担当する司法書士を正しく答えているかを見ます。報酬と登録免許税を合わせた額を「報酬」と答えていたり、行政書士と取り違えていたり、免税の措置の期限が古かったりしたら、どのページの書き方が原因かを探して直します。行政書士事務所との違いは[行政書士事務所のAI検索対策](/guide/administrative-scrivener-office-ai-search/)も参考になります。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "司法書士事務所のAI検索対策は、何から始めればいいですか？", a: "まず、相続登記の期限（法務省のページへのリンクつき）、費用の内訳（報酬・登録免許税・実費）と総額の例、受ける業務とつなぐ先、所属司法書士の氏名と登録番号を、事務所のページに書きます。そのあと、同じ事実を構造化データ（LegalService＋Service）とllms.txtに出します。" },
        { q: "相続登記の費用は、どう書けばAIに正しく伝わりますか？", a: "事務所の報酬、登録免許税（相続による所有権の移転は固定資産税評価額の1,000分の4）、実費を分けて書き、評価額を入れた総額の例を1つ添えます。構造化データの price には報酬だけを入れ、税と実費は別にかかると説明に書きます。" },
        { q: "相続登記の期限は、事務所のページにどう書けばいいですか？", a: "「相続を知った日から3年以内。2024年4月1日より前の相続は2027年3月31日まで。正当な理由なく申請しない場合は10万円以下の過料の対象」と、法務省のページへのリンクと確認した日つきで書きます。不安をあおる言い方は避けます。" },
        { q: "司法書士事務所の構造化データの型は何にすればいいですか？", a: "登記の代理などを業務とする司法書士事務所には、法律に関するサービスを表す LegalService が近い型です。相続登記・相続人申告登記などは Service と Offer で出します。型の名前より、本文と同じ事実を出すことのほうが大切です。" },
        { q: "認定司法書士かどうかは書いたほうがいいですか？", a: "簡易裁判所での訴訟の代理などを受けるなら、書いたほうがいいです。簡裁訴訟代理等関係業務は法務大臣の認定を受けた司法書士だけができ、簡易裁判所が扱うのは140万円を超えない請求です。誰が認定を受けているかと、受けられない場合を書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、期限・費用の内訳・業務の範囲・担当する司法書士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで相続登記などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Property Registration Offices: Deadlines, Costs | Nurevo",
      description: "AEO for offices that register inherited property: state the filing deadline, split costs into your fee, registration tax and other costs, and show your scope and staff.",
      h1: "AI search for property and inheritance registration offices: getting AI to read your deadlines, cost breakdown and scope of work correctly",
      lead: "AI search optimization (AEO) for an office that registers inherited property comes down to writing, with conditions, \"by when must this be done, what will it cost in total, how much of that is your fee, what can you handle, and who will do the work\". People who ask an AI \"Is there a deadline to register an inherited house?\" or \"What does it cost to have a professional do it?\" want the deadline and the cost breakdown more than a mission statement. Write those facts alongside the official government information, and publish the same facts in structured data and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 6, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's judicial scriveners (shiho shoshi), the licensed professionals who handle property registration, and the rules that apply to them, checked on the sites of the Ministry of Justice, the National Tax Agency, the courts and the Japan Federation of Shiho-Shoshi's Associations on December 6, 2026, along with the top-ranking articles cited here. The page structure applies to conveyancing, title and estate registration offices anywhere; check the rules of your own jurisdiction and professional body.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a registration office: six facts",
          paragraphs: [
            "Most people who hire someone to register an inherited property are some months past a parent's death and are working out whether they can leave it, whether they can do it themselves and what it costs. Their questions to AI start with deadlines and costs, and only then ask for an office. Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Deadline", "\"Is there a deadline to register an inherited house? Is there a penalty?\"", "When the duty started, how the period is counted, the deadline for older inheritances, what to do if you cannot meet it"],
              ["Total cost", "\"What does it cost in total to have a professional register inherited land and a house?\"", "Fee, registration tax and other costs, and a worked total with a property value"],
              ["Doing it yourself", "\"Can I register it myself? What does an office add?\"", "The work the office does for you, and what to watch for if you do it yourself"],
              ["Scope of work", "\"Can you also file inheritance tax?\" \"Can you help if my siblings disagree?\"", "What you handle, and when you refer to a tax accountant or lawyer"],
              ["Area and method", "\"The property is far away. Can we do this online?\"", "Area served, how distant properties are handled, meetings by post or online"],
              ["Who does the work", "\"Is this practitioner registered? Can they represent me in small-claims court?\"", "Names, registration numbers and association of practitioners, certifications, the firm's legal name"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 6, 2026 we picked 12 top-ranking Japanese and English articles for searches such as "shiho shoshi LLMO", "shiho shoshi AIO" and "probate lawyer AI search", and read 11 (one redirected to another site). The closest Japanese article, [Uravation's guide for scrivener offices](${SRC.uravation}) (August 3, 2026), gives the inheritance registration deadline, the penalty and the registration tax rate with links to official sources, and separates fees from costs. But it has no worked total with a property value, no structured data code and no WordPress steps, and it covers small-claims representation only briefly. [Uravation's general guide for professional firms](${SRC.uravationShigyo}) and [0120's](${SRC.aio0120}) are generic and barely touch the registration duty. [Bazubu's SEO guide for scriveners](${SRC.bazubu}) (updated May 2, 2025) is classic SEO with nothing on AI search. [Jinrai's article for law firms](${SRC.jinrai}) is specific about measurement but has nothing on scriveners or inheritance registration.`,
            `In English, [Nifty Marketing](${SRC.nifty}) (July 6, 2026) and [Christoph Olivier Consulting](${SRC.olivier}) (updated October 18, 2026), both on estate and probate practices, explain how AI picks firms and warn about advertising rules, but give no fee wording or code. [Texta](${SRC.texta}) and [Foster Web Marketing](${SRC.foster}) are general or about the market. This guide adds deadline wording with dates and conditions, a cost table that separates fee, registration tax and other costs with a worked example, what a practitioner may and may not do under the law, verifiable registration details, JSON-LD, WordPress steps and a way to check the results.`,
          ],
        },
        {
          heading: "The registration duty: write the deadline with dates and conditions",
          paragraphs: [
            `According to Japan's Ministry of Justice, the duty to apply for inheritance registration started on April 1, 2024. Anyone who acquires real estate by inheritance must apply within three years of learning of the acquisition, and failing to do so without good reason can lead to a non-penal fine of up to 100,000 yen. Inheritances that happened before April 1, 2024 are covered too, with a deadline of March 31, 2027 ([Ministry of Justice: the inheritance registration duty](${SRC.duty}), in Japanese).`,
            `For heirs who cannot agree on dividing the estate in time, there is a simpler filing, the heir declaration: you tell the registrar that the inheritance has started and that you are an heir. No registration tax is charged and it can be filed online ([Ministry of Justice: heir declaration](${SRC.declare}), in Japanese). It only meets the basic duty, though; once the estate is divided, a full registration is due within three years of that ([Ministry of Justice](${SRC.duty})). And since April 1, 2026, a change of address or name must also be registered within two years of the change (up to 50,000 yen if not done without good reason; earlier changes by March 31, 2028; [Ministry of Justice: address change duty](${SRC.address}), in Japanese).`,
            "On your office's pages, state these deadlines with a link to the official page and the date you checked it, then say how your office handles them. AI tends to answer the general rule from official sources, and to use your wording on how you handle it when it names your office.",
          ],
          list: [
            "One-line summary: \"Within three years of learning of the inheritance; for inheritances before April 1, 2024, by March 31, 2027\", linked to the official page.",
            "If you cannot meet it: the heir declaration, and how it differs from full registration (a full registration is still needed later).",
            "Your handling: how you take urgent cases (for example, filing the heir declaration first) and roughly how long gathering family records takes, within your own experience and with conditions.",
            "No scare tactics: instead of \"You will be fined\", follow the official wording: \"can be subject to a fine if there is no good reason\".",
          ],
        },
        {
          heading: "Costs: separate your fee, registration tax and other costs, and give a worked total",
          paragraphs: [
            `The cost of an inheritance registration has three parts: your fee, the registration tax paid to the state, and other costs such as certificates of family records and of registered matters. In Japan, each scrivener sets their own fee ([Japan Federation of Shiho-Shoshi's Associations: fees](${SRC.fees}), in Japanese). Registration tax for a transfer of ownership by inheritance is 4/1000 of the property's value, in principle the value in the fixed asset tax register ([National Tax Agency No.7191](${SRC.tax}), in Japanese). If you only write \"from X\" for your fee, AI cannot answer \"how much in total?\", and may mix your fee up with the amount including tax.`,
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["Fee", "What clients pay you, and what makes it go up", "$650 for one plot, one building and up to three heirs; $X per extra property, $X per extra heir"],
              ["Work included", "What the fee covers", "Collecting family records, drafting the family tree and estate division agreement, filing, returning documents after completion"],
              ["Registration tax", "The tax paid to the state and how it is worked out", "4/1000 of the assessed value: 80,000 yen on a combined value of 20 million yen"],
              ["Other costs", "Costs that are not your fee", "Fees for family records, resident records and registry certificates, and postage, charged at cost"],
              ["Exemptions", "When no registration tax is due", "Qualifying land is exempt until March 31, 2027 (see below); we check whether it applies"],
              ["Total example", "A total for a common case", "One plot and one building (assessed at 20 million yen), three heirs: fee + 80,000 yen tax + other costs (about X)"],
            ],
            caption: "Fee amounts and bands are example wording, not market rates. The tax figure uses the official rate; the actual amount can differ slightly with rounding.",
          },
          after: [
            `Registration tax has exemptions until March 31, 2027: registering land to a person who inherited it but died before registering, and inheritance registration of land valued at 1 million yen or less (both land only; [Legal Affairs Bureau: tax exemptions](${SRC.exempt}), in Japanese). Because they expire, put the end date and the date you checked on your page, and update it when they end.`,
            `State prices including tax where that is the local norm, and say whether the first consultation is free, when you give a quote and when payment is due. Conditions and breakdowns work better for AI than \"cheapest in town\", and are safer under professional rules. For fee pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "Scope of work: what clients can and cannot ask you, and where you refer them",
          paragraphs: [
            `Japan's Judicial Scrivener Act lists the profession's work as acting in registration and deposit procedures, preparing documents for the Legal Affairs Bureau and similar offices, and advising on these (Article 3(1)). Representing clients in summary court proceedings is reserved to scriveners certified by the Minister of Justice (Article 3(2); [the Act on e-Gov](${SRC.law}), [Ministry of Justice: certification](${SRC.certified}), both in Japanese). Summary courts hear claims of no more than 1.4 million yen ([Courts in Japan: lower courts](${SRC.courts}), in Japanese).`,
            "In inheritance questions, AI also tries to answer \"Can they file inheritance tax too?\" and \"Can they help if the heirs are in dispute?\". If your page only says \"we handle everything about inheritance\", AI may say you can file tax returns or represent one heir against another. Write what you take on separately from what you refer elsewhere.",
          ],
          list: [
            "What you take on: inheritance registration, heir declarations, address and name changes, estate division agreements, sale, gift and mortgage-release registrations, and (if you do them) guardianship and will procedures.",
            "Work for certified practitioners: summary court representation and related work; name who is certified, and say that claims above 1.4 million yen are outside it.",
            "Referrals: say that inheritance tax returns go to a tax accountant, and negotiations or lawsuits between heirs to a lawyer. If you have referral partners, state the facts, including whether any referral fee is paid.",
            "For people doing it themselves: link to the registry office's own guidance and say what changes if they hire you (collecting records, drafting documents, handling corrections).",
          ],
        },
        {
          heading: "Who does the work: make registration and certification verifiable",
          paragraphs: [
            `To practise as a scrivener in Japan you must be entered in the register kept by the Japan Federation of Shiho-Shoshi's Associations (Article 8), and anyone who is not a scrivener may not use the title or a confusingly similar one (Article 73(3), with a fine of up to 1 million yen; [the Act](${SRC.law})). The federation publishes [a search page](${SRC.search}) where anyone can find a scrivener by association, name and office location, and filter for those certified for summary court work (data updated November 24, 2026).`,
            "So that AI and prospective clients can check, list each practitioner's name, registration number and association, whether they hold the summary court certification, and the firm's legal name if it is a corporation. If non-registered staff work in the office, describe their roles separately. For building individual profile pages, see [AI search for person profile pages](/guide/person-profile-page-ai-search/).",
          ],
          table: {
            head: ["Wording to avoid", "Wording that suits AI and professional rules"],
            rows: [
              ["\"We handle everything about inheritance\"", "\"We handle inheritance registration and estate division agreements. For inheritance tax we refer you to a partner tax accountant (we receive no referral fee)\""],
              ["\"Act now before you get fined\"", "\"You must apply within three years of learning of the inheritance (for inheritances before April 1, 2024, by March 31, 2027). Official page\""],
              ["\"Inheritance registration from $200\" (fee only)", "\"Fee $650 (with conditions) + registration tax (4/1000 of assessed value) + other costs. For a 20 million yen property, about X in total\""],
              ["\"No.1 for inheritance registration\"", "\"We filed X inheritance registrations in 2025 (counted as filings)\" (with date and method, and evidence kept)"],
            ],
            caption: "Example rewrites. Amounts and counts are examples; check them against your professional body's rules.",
          },
        },
        {
          heading: "Area, methods and consultations",
          list: [
            "Area: where you meet clients, and whether you take properties anywhere in the country (online filing or by post); how travel is charged.",
            "Methods: meetings at the office, online or at the client's home; documents by post; availability outside weekdays.",
            "Consultations: length and fee of the first consultation, what you need to give a quote (such as the property tax notice), and the steps from instruction to completed registration.",
            "Pages for common situations: successive inheritances (when the next death happens before the first is registered), heirs living abroad, cases with a will, and so on. Do not publish examples that identify a client.",
          ],
        },
        {
          heading: "Structured data: LegalService, plus registrations as Service",
          paragraphs: [
            `schema.org has no type made for registration offices. [LegalService](${SRC.legal}) describes \"legally-oriented services, advice and representation\" such as law firms, and is the closest fit for an office that acts in registrations. [ProfessionalService](${SRC.professional}) also works, but it carries a note that it was deprecated as a local business type because it was confused with Service (checked in schema-dts 2.1.0). What matters more is the content: publish the office as LegalService, and inheritance registration, heir declarations and other work as Service with Offer, matching the tables on the page.`,
            `Put only your fee in the Offer's price, and say in the description that registration tax and other costs are extra. If you put fee plus tax in price, AI may report your fee as higher than it is, and it will not match the page. Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})).`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress registration office site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService, change the \"Business type (schema.org type)\" field in the settings to LegalService; it is published as entered.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, say in one or two sentences how many registered practitioners you have and their association, whether one is certified for summary court work, your main work and how you work.",
            "Add inheritance registration, heir declarations, address changes, estate division agreements and sale or gift registrations as Services (up to 20), with name, price (your fee only), URL and a description of what is included and that registration tax and other costs are extra. Services also appear in llms.txt.",
            "Add answers to questions such as \"When must it be registered?\", \"What does it cost in total?\", \"Can you file inheritance tax too?\" and \"Can you handle a distant property?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your cost page.",
            "To group the deadline, cost, scope and staff pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The registration deadline (three years; for inheritances before April 1, 2024, by March 31, 2027) is stated with a link to the official page and the date checked.",
            "The heir declaration is explained, with how it differs from full registration (a full registration is still needed; no registration tax).",
            "Costs are split into fee, registration tax and other costs, with tax shown as is normal locally, and there is a worked total with a property value.",
            "If you mention the tax exemptions, the March 31, 2027 end date and the date checked are there.",
            "What you take on and when you refer to a tax accountant or lawyer are stated separately, with no \"we handle everything\".",
            "If you take summary court work, the certified practitioner is named and claims above 1.4 million yen are stated as outside it.",
            "Practitioners' names, registration numbers and associations, and the firm's legal name, are listed, with non-registered staff roles kept separate.",
            "Any counts say how and when they were counted, with evidence kept, and no client can be identified.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (LegalService + Service, price is your fee only) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You have checked the wording against your professional body's current rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions clients would ask: \"inheritance registration cost Example City\", \"heir declaration help Example City\", \"register inherited house far away online\". Check whether your office appears and, if it does, whether the deadline, cost breakdown, scope and practitioners are right. If AI reports fee plus tax as your fee, confuses you with a different profession, or quotes an expired exemption date, find which page caused it and fix that. For how this differs for permit specialists, see [AI search for administrative scrivener offices](/guide/administrative-scrivener-office-ai-search/).",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a registration office start with AI search?", a: "Put on your pages the registration deadline (linked to the official page), the cost breakdown (fee, registration tax, other costs) with a worked total, what you take on and where you refer, and each practitioner's name and registration number. Then publish the same facts in structured data (LegalService + Service) and llms.txt." },
        { q: "How should we describe costs so AI gets them right?", a: "Separate your fee, the registration tax (in Japan, 4/1000 of the assessed value for an inheritance transfer) and other costs, and add one worked total with a property value. In structured data, put only your fee in price and say in the description that tax and other costs are extra." },
        { q: "How should we state the deadline?", a: "\"Within three years of learning of the inheritance; for inheritances before April 1, 2024, by March 31, 2027; failing to apply without good reason can lead to a fine of up to 100,000 yen\", with a link to the Ministry of Justice page and the date you checked. Avoid scare wording." },
        { q: "Which schema.org type should a registration office use?", a: "LegalService, which covers legally-oriented services, is the closest fit for an office that acts in registrations. Publish inheritance registration and other work as Service with Offer. Matching the visible facts matters more than the type name." },
        { q: "Should we say whether a practitioner is certified for summary court work?", a: "Yes, if you take that work. In Japan only scriveners certified by the Minister of Justice may represent clients in summary court, which hears claims of no more than 1.4 million yen. Name who is certified and say what is outside it." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our office?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your deadlines, cost breakdown, scope and registered practitioners in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your registration services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
