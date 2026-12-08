// Content page (industry): AI search (AEO) for 高齢者等終身サポート事業 -
// businesses that act as 身元保証 (guarantor / emergency contact for hospital and
// care-home admission), provide 日常生活支援 and carry out 死後事務 for older people
// living alone. Angle: the facts a person (or their child, or a care manager)
// asks an AI about before signing - what is covered, what each fee is for and
// when it is paid, how the 預託金 (prepaid deposit) is held, how donations and
// bequests are handled, what happens on cancellation or when judgement declines,
// and who to complain to - written in the terms of the national guideline, with
// the business's own disclosure on the website. Separate from
// estate-cleanout-junk-removal-ai-search (遺品整理 work), nursing-care-facility-
// ai-search (the facility side), administrative-scrivener-office-ai-search and
// judicial-scrivener-office-ai-search (licensed professionals, outside the
// guideline's scope), and the unmerged #88 (funeral homes).
//
// Written 2026-12-08 11時 (JST).
//
// Nurevo facts (plugin source, as in estate-cleanout-junk-removal-ai-search):
// wizard card "その他" (Other) leaves the type empty and publishes LocalBusiness
// when address, phone or hours are set; services up to 20 (Service + Offer, also
// in llms.txt); filter webmcp_canary_llms_txt_lines; FAQ block / [nurevo_faq];
// free monthly check: three questions to Perplexity from business type and area,
// never the name; Pro measurement (beta) on Perplexity. 0.9.1+ coexists with SEO
// SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY /
// USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-08):
// - 高齢者等終身サポート事業者ガイドライン (令和6年6月; 内閣官房・内閣府・金融庁・
//   消費者庁・総務省・法務省・厚生労働省・経済産業省・国土交通省): definition (p.5),
//   three services (身元保証等・死後事務・日常生活支援, 表1), scope = businesses that
//   provide 身元保証等 and 死後事務 under a contract with the person as a business;
//   弁護士・司法書士・行政書士 etc. outside scope (p.6). 重要事項説明書 with 12 items
//   (p.9-12). Fees shown 「包括的に示すのではなく、入会金や預託金などを区分して示す」
//   (p.10). Website disclosure 「事業者のホームページ等で公表しておくことが重要」
//   (p.35-36): basic info / financial statements, services and fees, payment, who
//   cannot use, how performance is checked, cancellation and refund, deposit
//   management, donation/bequest policy, personal information, contact point;
//   publishing terms (約款) desirable. Deposit kept separate from operating funds,
//   periodic reports; 信託銀行又は信託会社 trust desirable; separate account may not
//   give bankruptcy remoteness (p.29-31). Donation / 死因贈与 as a contract condition
//   or package: 「避けることが重要」, 遺贈 by 公正証書遺言 desirable (p.18-20).
//   Cancellation fee: 消費者契約法 第9条第1項第1号 / 第2項 (p.11). Judgement decline:
//   成年後見制度 (p.31-33). Single contact point, on website and 重要事項説明書 (p.38).
//   Checklist of 30 items (annex). Certification system 「検討」 (p.40).
// - 厚生労働省 介護保険最新情報 Vol.1273 (令和6年6月11日): notice of the guideline.
// - 総務省行政評価局 調査結果報告書 (令和5年8月), body pages 13-71: 412 businesses
//   identified, 204 answered; 重要事項説明書 confirmed at 28 of 132 (21.2%); website
//   disclosure (表6): 相談窓口・連絡先 86.2%, サービスごとの費用 48.3%, 支払方法 43.7%,
//   寄附・遺贈の受取方針 26.4%, 財務状況 18.4%; deposit 157 (77.0%); complaint desk
//   66 (32.4%); 「直接規律・監督する法令・制度等はなく」.
// - 全終協 slides (2026-10-09, posted on the 厚労省 site; industry body, not a
//   government scheme): 一般社団法人全国高齢者等終身サポート事業者協会, founded
//   2025-08; certification reviews the guideline checklist plus its own 107 items
//   with external interviewers, renewed every 2 years; 8 businesses certified as
//   正会員 on 2026-09-25.
// Top articles (see PR): office-tree 選び方 (2026-03-26, upd 11-23), office-tree
// 契約書 (2026-04-01, upd 12-07), tomorrowstax (upd 2026-09-02), @DIME
// (2026-01-23), uravation 葬儀・終活のAI活用 (2026-05-12, upd 09-22), ニッセイ基礎研
// (2024-08-14), 全終協 PR TIMES (2026-09-11) / Marchex (2025-08-15), Senior Housing
// News (2026-11-20; 2025-11-26), Ranktracker (2026-02-16), HawkSEM (upd
// 2026-08-04), Mannix (upd 2026-06-22), Care.com (upd 2026-01-14).
// Not stated (not verified): market fee ranges (articles give 50万〜200万円 etc.
// without sources and disagree), the "400 businesses" count beyond the 総務省
// figure, the 2026 成年後見 law change and 公証人手数料 (not opened), anything about
// a government certification scheme beyond 「検討」.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  guideline: "https://www.mhlw.go.jp/content/001262636.pdf",
  mhlwNotice: "https://www.mhlw.go.jp/content/001262630.pdf",
  soumu: "https://www.soumu.go.jp/main_content/000895034.pdf",
  zenshukyo: "https://www.mhlw.go.jp/content/12602000/001756938.pdf",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  localBusiness: "https://schema.org/LocalBusiness",
  service: "https://schema.org/Service",
  officeTreeSelect: "https://office-tree.jp/blog/shukatsu/guarantor-company-selection/",
  officeTreeContract: "https://office-tree.jp/blog/shukatsu/guarantor-contract-checklist/",
  tomorrows: "https://tomorrowstax.com/gh/blog/mimoto-hosho-erabikata/",
  dime: "https://dime.jp/genre/2073562/",
  uravation: "https://uravation.com/media/funeral-shukatsu-ai-guide-2026/",
  nli: "https://www.nli-research.co.jp/files/topics/79355_ext_18_0.pdf?site=nli",
  prtimes: "https://prtimes.jp/main/html/rd/p/000000009.000156090.html",
  marchex: "https://www.marchex.com/chatgpt-suggested-your-facility-for-my-mom-the-new-era-of-ai-powered-senior-care-research/",
  shn2026: "https://seniorhousingnews.com/2026/11/20/senior-living-marketers-prepare-for-zero-click-move-ins-as-prospects-use-ai-tools/",
  shn2025: "https://seniorhousingnews.com/2025/11/26/how-ai-searches-are-changing-senior-living-digital-marketing/",
  ranktracker: "https://www.ranktracker.com/blog/senior-living-marketing-strategies-ai-world",
  hawksem: "https://hawksem.com/blog/seo-for-senior-living/",
  mannix: "https://www.mannixmarketing.com/blog/the-impact-of-generative-ai-on-senior-living-marketing/",
  carecom: "https://www.care.com/c/what-is-an-aging-life-care-manager/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.jp/#organization",
      "name": "例終身サポート協会（例）",
      "description": "◯◯市でひとり暮らしの高齢の方の身元保証（入院・入所の手続きと緊急連絡先）、日常生活の支援、亡くなった後の事務を、ご本人との契約で行う一般社団法人です。国の高齢者等終身サポート事業者ガイドラインに沿って、重要事項説明書をお渡ししてから契約します。預託金は信託会社との信託契約で、当法人の運営資金と分けて管理します。寄附や遺贈を契約の条件にはしていません。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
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
      "name": "身元保証（入院・入所の手続きと緊急連絡先）",
      "serviceType": "高齢者等終身サポート",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "220000",
        "priceCurrency": "JPY",
        "description": "契約時に1回（税込）。入院・入所1回ごとの付き添いは別料金で、1時間◯円（税込）。預託金は含みません。解約のときの返金の計算方法は料金表のページに書いています。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#organization",
      "name": "Example Lifetime Support Association",
      "description": "A non-profit association in Example City that, under a contract with the person, acts as guarantor and emergency contact for hospital and care-home admission, helps with daily life, and carries out arrangements after death for older people living alone. We give a written statement of key terms before signing. Prepaid deposits are held in a trust with a trust company, separate from our operating funds. Donations or bequests are never a condition of the contract.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "areaServed": ["Example City"],
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Guarantor and emergency contact for hospital and care-home admission",
      "serviceType": "Lifetime support for older people",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "1500",
        "priceCurrency": "USD",
        "description": "One-off fee at signing. Accompanying you at each admission is charged separately per hour. The prepaid deposit is not included. How refunds are calculated on cancellation is set out on our fees page."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 料金・重要事項説明書・預託金・寄附の方針・相談窓口のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 身元保証・終身サポートの契約の前に';
    $lines[] = '';
    $lines[] = '- [料金表：入会金・身元保証・日常生活支援・死後事務・預託金を分けて（税込・確認日つき）](https://example.jp/fees/)';
    $lines[] = '- [重要事項説明書の見本と契約約款](https://example.jp/terms/)';
    $lines[] = '- [預託金の管理のしかたと、毎年のご報告](https://example.jp/deposit/)';
    $lines[] = '- [寄附・遺贈についての方針（契約の条件にしません）](https://example.jp/donation-policy/)';
    $lines[] = '- [解約と返金、判断能力が下がったときの対応](https://example.jp/cancellation/)';
    $lines[] = '- [法人の情報・財務諸表・相談窓口](https://example.jp/about/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the fees, key terms, deposit, donation policy and complaints pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Before you sign a lifetime support contract';
    $lines[] = '';
    $lines[] = '- [Fees: membership, guarantor, daily support, after-death arrangements and deposit, itemised (date checked)](https://example.com/fees/)';
    $lines[] = '- [Sample statement of key terms and our standard contract](https://example.com/terms/)';
    $lines[] = '- [How the prepaid deposit is held and reported every year](https://example.com/deposit/)';
    $lines[] = '- [Our policy on donations and bequests (never a condition)](https://example.com/donation-policy/)';
    $lines[] = '- [Cancellation, refunds, and what happens if judgement declines](https://example.com/cancellation/)';
    $lines[] = '- [About us, financial statements and complaints contact](https://example.com/about/)';
    return $lines;
});`;

export default {
  slug: "lifetime-support-guarantor-service-ai-search",
  targetQueries: [
    "身元保証 サービス AI検索対策",
    "終身サポート 事業者 集客 ChatGPT",
    "身元保証会社 ホームページ 公表",
    "senior guarantor service AI search",
    "elder care contract services ChatGPT visibility",
    "end-of-life planning services AEO",
  ],
  related: ["nursing-care-facility-ai-search", "estate-cleanout-junk-removal-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "fix-business-listings-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "身元保証・終身サポート事業のAI検索対策：料金と預託金 | Nurevo",
      description: "身元保証・死後事務・生活支援を行う事業者のAI検索対策。国のガイドラインがホームページでの公表を求める料金の内訳・預託金・寄附の方針・解約と返金・相談窓口の書き方と、構造化データ・WordPressの手順。",
      h1: "身元保証・終身サポート事業のAI検索対策：料金の内訳・預託金・寄附の方針・解約をAIに正しく読ませる手順",
      lead: "身元保証や死後事務を行う高齢者等終身サポート事業者のAI検索対策（AEO）でいちばん大事なのは、国のガイドラインが「ホームページ等で公表しておくことが重要」としている事実、つまり料金の内訳、預託金の管理のしかた、寄附・遺贈の方針、解約と返金、相談窓口を、区分して時点つきでページに書くことです。AIに「身元保証人がいない、どこに頼めばいい？」「身元保証会社の費用は？」「預託金は安全？」と聞く本人や家族、ケアマネジャーは、安心できる根拠を探しています。総務省の調査では、サービスごとの費用をホームページで示していた事業者は48.3%、寄附・遺贈の方針は26.4%にとどまっていました。書いてあるだけで、AIが比べるときの材料になります。",
      intro: [
        "作成日：2026年12月8日（JST）。高齢者等終身サポート事業者ガイドライン、厚生労働省の周知の通知、総務省行政評価局の調査結果報告書、全国高齢者等終身サポート事業者協会の資料、本文で取り上げた上位記事は、2026年12月8日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事業者の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。契約書や重要事項説明書の内容は、ガイドライン本文と、必要に応じて弁護士などの専門家に確かめてください。",
      ],
      sections: [
        {
          heading: "本人・家族・ケアマネジャーがAIに聞くこと：6つの質問の型",
          paragraphs: [
            "身元保証のサービスを探すのは、本人だけではありません。遠方に住む子ども、入院先の相談員、担当のケアマネジャーが、入院や施設への入所の直前に急いで探すこともあります。質問は「どこに頼めるか」から始まり、すぐに「お金は安全か」「やめたらどうなるか」に移ります。質問の型と、AIが答えるのに必要な事実は次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["頼み先", "「身元保証人がいない。入院のとき誰に頼める？」", "対応する地域、提供するサービス（身元保証等・日常生活支援・死後事務）、法人の種類と所在地"],
              ["費用", "「身元保証会社の費用はいくら？」", "入会金・サービスごとの料金・預託金を分けた金額（税込）、都度払いのもの、支払いの時期"],
              ["お金の安全", "「預託金を預けて、会社がつぶれたら？」", "預託金の管理のしかた（信託・分別管理など）、管理の報告の頻度、財務諸表の公開"],
              ["寄附・遺贈", "「遺贈しないと契約できない？」", "寄附・遺贈の方針（契約の条件にしないこと）、受け取る場合の手続き"],
              ["解約・その後", "「途中でやめたら返金される？認知症になったら？」", "解約の方法、返金の計算方法、判断能力が下がったときの対応（成年後見制度へのつなぎ方）"],
              ["信頼", "「ちゃんとした事業者か見分けるには？」", "重要事項説明書の有無、ガイドラインのチェックリストへの対応、相談窓口、業界団体の認定の有無と時点"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月8日に、「身元保証 サービス 選び方」「身元保証 終活 集客 AI」「高齢者等終身サポート ガイドライン」「senior care AI search」などで上位の記事を日本語と英語で14本読みました。日本語の上位は、[行政書士法人Treeの選び方の記事](${SRC.officeTreeSelect})（2026年11月23日更新）と[契約書の確認の記事](${SRC.officeTreeContract})（2026年12月7日更新）、[行政書士法人トゥモローズ](${SRC.tomorrows})（2026年9月2日更新）、[@DIME](${SRC.dime})（2026年1月23日）、[ニッセイ基礎研究所のレター](${SRC.nli})（2024年8月14日）など、利用する側の「選び方」が中心です。チェックの観点は役に立ちますが、預託金の相場として「50万〜200万円」のような幅が出典なしで書かれ、記事の中でも食い違っていました。`,
            `事業者の側の集客にAIを使う記事としては[uravation](${SRC.uravation})（2026年9月22日更新）がありますが、葬儀社の問い合わせ対応などの業務での使い方が中心で、ホームページの書き方は扱っていません。英語の上位（[Marchex](${SRC.marchex})、[Senior Housing News 2026年11月20日](${SRC.shn2026})・[2025年11月26日](${SRC.shn2025})、[Ranktracker](${SRC.ranktracker})、[HawkSEM](${SRC.hawksem})、[Mannix Marketing](${SRC.mannix})、[Care.com](${SRC.carecom})）は高齢者向け住宅の集客の話で、契約・料金・預託金をどう公開するかには触れていません。この記事は、国のガイドラインがホームページでの公表を求める項目と、総務省の調査で実際にどれだけ公開されていたかを使い、事業者のページに何をどう書けばAIが正しく答えられるかに絞りました。`,
          ],
        },
        {
          heading: "国のガイドラインが求める「ホームページでの公表」",
          paragraphs: [
            `2024年6月、内閣官房・内閣府・金融庁・消費者庁・総務省・法務省・厚生労働省・経済産業省・国土交通省は[高齢者等終身サポート事業者ガイドライン](${SRC.guideline})をまとめました（厚生労働省は2024年6月11日の[介護保険最新情報 Vol.1273](${SRC.mhlwNotice})で自治体に周知）。ガイドラインは、身元保証や死後事務、日常生活支援などのサービスを行う事業を「高齢者等終身サポート事業」と呼び、身元保証等と死後事務を、本人との契約で、事業として続けて提供する事業者を対象にしています。弁護士・司法書士・行政書士など、業法で規律される士業は対象外ですが、参考にはなるとしています。`,
            "ガイドラインは、利用者が事業者を選べるよう、次のような事項を「事業者のホームページ等で公表しておくことが重要である」としています。この一覧が、そのままAIに読ませたい事実の一覧になります。",
          ],
          table: {
            head: ["ホームページに書く事項", "書き方の要点"],
            rows: [
              ["法人の基本情報と財務諸表", "法人の種類・所在地・代表者・設立年と、最新の財務諸表（決算期を明記）"],
              ["サービスの内容と費用", "身元保証等・日常生活支援・死後事務ごとに、入会金・預託金などを区分して税込で"],
              ["支払方法", "一括・分割・都度払いの別、預託金から差し引くもの"],
              ["利用できない人", "対応しない地域、契約できない場合の条件"],
              ["履行状況の確認方法", "どのサービスを行ったかを、本人や指定した人にどう報告するか"],
              ["解約・返金", "解約の方法と、返金の計算方法"],
              ["預託金の管理", "誰の名義で、どこで、どう分けて管理し、どのくらいの頻度で報告するか"],
              ["寄附・遺贈の方針", "契約の条件にしないこと、受け取る場合の手続き"],
              ["個人情報の取り扱い", "基本方針と管理の体制"],
              ["相談窓口", "苦情も受ける窓口の連絡先と受付時間"],
            ],
            caption: "ガイドライン（35〜36ページ）の公表事項を、この記事でまとめ直したものです。正確な文言はガイドライン本文で確かめてください。ガイドラインは、約款など利用者向けの規程をホームページで公表することも望ましいとしています。",
          },
          after: [
            `総務省行政評価局の[調査結果報告書](${SRC.soumu})（2023年8月）では、全国で412の事業者が把握され、204の事業者から回答がありました。ホームページで公開していた割合は、相談窓口・連絡先が86.2%だったのに対し、サービスごとの費用は48.3%、費用の支払方法は43.7%、寄附・遺贈の受取方針は26.4%、財務状況がわかる資料は18.4%でした。重要事項説明書をつくっていることが確認できたのは、契約関係の書類を入手できた132事業者のうち28事業者（21.2%）です。報告書は、この事業を「直接規律・監督する法令・制度等はなく」と書いています。調査はガイドラインより前のものですが、公開していない事業者が多いぶん、書いてあること自体が違いになります。`,
          ],
        },
        {
          heading: "料金：入会金・サービスごと・預託金を分けて書く",
          paragraphs: [
            "ガイドラインは費用について「包括的に示すのではなく、入会金や預託金などを区分して示す」ことが重要とし、都度払いの費用はその旨をはっきり示すとしています。「総額◯◯万円〜」だけのページは、AIが内訳を取り違えたり、預託金を手数料と混ぜて答えたりする原因になります。",
          ],
          table: {
            head: ["項目", "ページに書くこと", "避けたい書き方"],
            rows: [
              ["入会金・契約金", "金額（税込）と、解約したときに返るかどうか", "「入会金：別途」だけ"],
              ["身元保証等", "契約時の料金と、入院・入所ごとの付き添いなど都度払いの単価", "「身元保証パック◯◯万円〜」の中身がない"],
              ["日常生活支援", "通院の付き添い・買い物などの1時間あたりの料金と、交通費の扱い", "「ご相談に応じて」だけ"],
              ["死後事務", "葬儀の手配・役所の手続き・解約の手続きなど、含む事務と料金", "葬儀そのものの費用と事務の料金が区別されていない"],
              ["預託金", "金額、何に使うお金か、差し引いたときの報告、追加で預ける時期と条件", "預託金を「費用」と同じ表に混ぜる"],
              ["時点", "料金を確かめた日と、改定したときの扱い", "日付がない"],
            ],
            caption: "表は書き方の例です。相場を示すものではありません。",
          },
          after: [
            "上位の記事には相場の数字がいくつも出てきますが、出典のある調査は見つかりませんでした。相場を書くより、自分の料金を内訳つきで書くほうが、AIにとっても読む人にとっても確かな情報です。",
          ],
        },
        {
          heading: "預託金・寄附・解約：AIが「安全か」と聞かれたときの答えの材料",
          paragraphs: [
            "ガイドラインは預託金について、事業者自身の運営資金などとは明確に区分して管理し、管理の状況を利用者に定期的に報告することが望ましいとしています。保全の方法としては、信託銀行または信託会社との信託契約を使うことが望ましいとし、別の口座に分けるだけでは倒産のときに守られない可能性があることにも触れています。総務省の調査では、預託金を受け取る事業者は157（77.0%）で、管理は自社専用の口座が108、信託口座が29でした。ページには「信託」「分別管理」という言葉だけでなく、名義・預け先の種類・報告の頻度を書きます。",
            "寄附や遺贈については、ガイドラインは契約の条件にしたり、ほかのサービスとセットにしたりすることを「避けることが重要」とし、遺贈を受ける場合は公正証書遺言によることが望ましいとしています。「寄附・遺贈を契約の条件にしていません」という1文と、受け取る場合の手続きをページに書いておくと、AIに「遺贈が必要か」と聞かれたときの答えの根拠になります。",
            "解約については、消費者契約法により、平均的な損害の額を超える解約料はその部分が無効になること、事業者には解約料の算定の根拠の概要を説明する努力義務があることをガイドラインが説明しています。返金の計算方法を例つきで書き、判断能力が下がったときは成年後見制度（任意後見監督人の選任の請求など）につなぐ方針を書きます。",
          ],
        },
        {
          heading: "信頼の示し方：チェックリスト・認定・相談窓口を時点つきで",
          paragraphs: [
            "ガイドラインの末尾には、事業者が自分で点検するための30項目のチェックリストがあります。点検した日と結果をページに書くと、AIにも読む人にも、ガイドラインを意識していることが伝わります。ただし、ガイドラインのチェックリストは自己点検で、国の認定ではありません。ガイドラインは、認定の制度などについては今後「検討」するとしています。",
            `業界の自主的な認定もあります。[一般社団法人全国高齢者等終身サポート事業者協会（全終協）の資料](${SRC.zenshukyo})（2026年10月9日、厚生労働省のサイトに掲載）によると、同協会は2025年8月に設立され、ガイドラインのチェックリストに加えて独自の107項目を審査し、外部の審査員の面接を経て、2026年9月25日に8事業者を正会員として認定しました。認定は2年ごとに継続審査されます。認定を受けている場合は、団体名・認定日・次の審査の時期を書き、「国の認定」と誤解される書き方はしないようにします。受けていない場合に、受けているように見える表現を使わないのは当然です。`,
            "相談窓口は、ガイドラインが「利用者からの相談を一元的に対応できる窓口」の設置と、連絡先をホームページと重要事項説明書に載せることを望ましいとしています。総務省の調査で苦情の受付窓口を整えていた事業者は66（32.4%）でした。電話番号・受付時間・担当の部署を、会社概要のページとは別に、料金や契約のページからも見えるようにします。",
          ],
        },
        {
          heading: "構造化データ：LocalBusiness と、サービスごとの Service で",
          paragraphs: [
            `schema.orgには身元保証の事業者だけのための型はありません。事業者は [LocalBusiness](${SRC.localBusiness}) で出し、身元保証等・日常生活支援・死後事務をそれぞれ [Service](${SRC.service}) と Offer で出して、本文の料金表と同じ事実を渡すのが素直な形です。説明（description）には、対応地域、ガイドラインに沿って重要事項説明書を渡すこと、預託金の管理のしかた、寄附・遺贈を条件にしないことを書きます。`,
            `Offer の price には金額が決まっているものを入れ、都度払いの料金・預託金を含まないこと・返金の扱いは description に書きます。Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。下の例の金額は書き方の例で、相場を示すものではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの事業者のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていれば LocalBusiness として出力されます。",
            "名前・住所・電話番号を、Googleビジネスプロフィールと同じ表記で入れます。説明には、対応地域、提供するサービス、重要事項説明書を渡してから契約すること、預託金の管理のしかた、寄附・遺贈を条件にしないことを1〜3文で書きます。",
            "身元保証等・日常生活支援・死後事務を「サービス」に分けて登録します（最大20件）。価格には契約時の料金を入れ、説明に都度払いの単価・預託金を含まないこと・返金の扱いを書きます。サービスはllms.txtにも載ります。",
            "「預託金はどう管理していますか」「遺贈は必要ですか」「途中で解約したら返金されますか」「認知症になったらどうなりますか」「苦情はどこに言えばいいですか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を料金や契約のページに置きます。よくある質問の作り方は[FAQページのAI検索対策](/guide/faq-page-ai-search/)にまとめています。",
            "料金・重要事項説明書・預託金・寄附の方針・解約・相談窓口のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。料金や財務諸表を更新したら、ページの確認日も書き換えます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも、確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。料金の書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "身元保証等・日常生活支援・死後事務のどれを提供するかと、対応する地域が書かれている。",
            "入会金・サービスごとの料金・預託金が区分され、税込で、都度払いのものと確認した日が書かれている。",
            "預託金の管理のしかた（名義・預け先の種類・分け方）と、報告の頻度が書かれている。",
            "寄附・遺贈を契約の条件にしないことと、受け取る場合の手続きが書かれている。",
            "解約の方法と返金の計算方法が、例つきで書かれている。",
            "判断能力が下がったときの対応（成年後見制度へのつなぎ方）が書かれている。",
            "重要事項説明書の見本か項目の一覧、約款が公開されている。",
            "法人の基本情報と最新の財務諸表（決算期つき）が公開されている。",
            "相談・苦情の窓口の連絡先と受付時間が、料金や契約のページからも見える。認定や自己点検を書く場合は、団体名と日付があり、国の認定と誤解される表現がない。",
            "名前・住所・電話番号がGoogleビジネスプロフィールと同じで、構造化データ（LocalBusiness＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、本人や家族が聞きそうな質問をAIに投げます。「◯◯市 身元保証 サービス」「◯◯市 ひとり暮らし 高齢者 入院 保証人 いない」「身元保証 預託金 信託 ◯◯県」のような質問で事業者の名前が出るか、出たときに料金の内訳・預託金の管理・寄附の方針・相談窓口を正しく答えているかを見ます。AIが預託金を手数料として答えていたり、古い料金を答えていたり、遺贈が必要と答えていたりしたら、どのページの書き方が原因かを探して直します。間違いの直し方は[AIが情報を間違えるときの直し方](/guide/fix-business-listings-ai-search/)にまとめています。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業者の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "身元保証・終身サポートの事業者のAI検索対策は、何から始めればいいですか？", a: "国のガイドラインがホームページでの公表を求める事項から書きます。入会金・サービスごとの料金・預託金を分けた料金表、預託金の管理のしかた、寄附・遺贈の方針、解約と返金、相談窓口、法人の情報と財務諸表です。そのあと、同じ事実を構造化データ（LocalBusiness＋Service）とllms.txtに出します。" },
        { q: "ガイドラインに従わないと違法になりますか？", a: "ガイドラインは法律ではありません。総務省の調査報告書も、この事業を直接規律・監督する法令や制度はないと書いています。ただし、消費者契約法などの法律はかかります。ガイドラインは、解約料のうち平均的な損害の額を超える部分は無効になることなどを説明しています。" },
        { q: "預託金の管理について、ページに何を書けばいいですか？", a: "誰の名義で、どこに（信託会社との信託契約か、別の口座か）、事業者の運営資金とどう分けて管理し、どのくらいの頻度で利用者に報告するかを書きます。ガイドラインは信託契約による保全を望ましいとし、口座を分けるだけでは倒産のときに守られない可能性があるとしています。" },
        { q: "遺贈を受けている場合は、ページに書かないほうがいいですか？", a: "書いたほうが誤解を減らせます。ガイドラインは寄附や遺贈を契約の条件にすることを避けるよう求め、遺贈は公正証書遺言によることが望ましいとしています。「契約の条件にしない」ことと、受け取る場合の手続きを書いておくと、AIが「遺贈が必要」と答えにくくなります。" },
        { q: "業界団体の認定は、AI検索対策になりますか？", a: "認定を受けていれば、事実として書く価値があります。団体名・認定日・次の審査の時期を書き、国の認定ではないことがわかる書き方にします。認定があるだけでAIに選ばれるわけではないので、料金や預託金の事実とあわせて書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、料金・預託金・寄附の方針・相談窓口をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事業者のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOでサービスごとの料金と、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Senior Guarantor Services: Fees, Deposits | Nurevo",
      description: "AEO for guarantor and lifetime support services for older people: publish itemised fees, deposit handling, donation policy, refunds and a complaints contact.",
      h1: "AI search for lifetime support and guarantor services for older people: itemised fees, deposits, donation policy and cancellation that AI can read correctly",
      lead: "AI search optimization (AEO) for a business that acts as guarantor for older people living alone, helps with daily life and carries out arrangements after death comes down to publishing, itemised and dated, the facts that Japan's national guideline says should be on your website: what each fee is for, how the prepaid deposit is held, your policy on donations and bequests, cancellation and refunds, and who handles complaints. People who ask an AI \"I have no one to sign as my guarantor for hospital, who can help?\", \"How much do guarantor services cost?\" or \"Is my deposit safe?\" - older people, their children, care managers - are looking for reasons to trust a provider. In a government survey, only 48.3% of providers showed fees per service on their websites, and 26.4% their policy on donations and bequests. Simply writing these facts down gives AI something to compare.",
      intro: [
        "Written 8 December 2026 (JST). Japan's Guidelines for Lifetime Support Service Providers for Older People, the Ministry of Health, Labour and Welfare notice, the Ministry of Internal Affairs and Communications survey report, the industry association's slides and the top-ranking articles discussed below were checked on 8 December 2026.",
        "This guide uses Japan's rules as its worked example, because Japan has a national guideline for this kind of business; the same facts are what any provider of guarantor, daily support or after-death services needs to publish. AI answers change by day and by wording. This work makes your facts readable to AI; it does not guarantee that you will appear in AI answers or rank higher. It is not legal advice: check your contract and key-terms statement against the guideline and, where needed, with a lawyer.",
      ],
      sections: [
        {
          heading: "What older people, families and care managers ask AI: six question types",
          paragraphs: [
            "The person searching is not always the older person. A child living far away, a hospital social worker or a care manager may be searching in a hurry just before an admission. Questions start with \"who can do this\" and quickly move to \"is the money safe\" and \"what if we stop\". The question types and the facts AI needs to answer them:",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Who to ask", "\"I have no guarantor for hospital admission. Who can help?\"", "Area served, services offered (guarantor, daily support, after-death arrangements), type of organisation and address"],
              ["Cost", "\"How much do guarantor services cost?\"", "Membership fee, fee per service and deposit shown separately, pay-as-you-go items, when each is paid"],
              ["Money safety", "\"What happens to my deposit if the company goes under?\"", "How the deposit is held (trust, segregated account), how often you report on it, published financial statements"],
              ["Donations and bequests", "\"Do I have to leave them money in my will?\"", "Your policy (never a condition of the contract) and the procedure if someone chooses to give"],
              ["Cancellation and after", "\"Will I get a refund if I cancel? What if I develop dementia?\"", "How to cancel, how refunds are calculated, what you do if judgement declines (referral to adult guardianship)"],
              ["Trust", "\"How do I tell a reliable provider?\"", "Whether you issue a key-terms statement, your self-check against the guideline's checklist, complaints contact, any industry certification and its date"],
            ],
            caption: "The example questions illustrate this guide; they are not measured question frequencies.",
          },
        },
        {
          heading: "What the top-ranking articles leave out",
          paragraphs: [
            `On 8 December 2026 we read 14 top-ranking articles in Japanese and English for searches such as "guarantor service how to choose", "end-of-life service marketing AI", "lifetime support guideline" and "senior care AI search". The Japanese results are mostly buyer's guides written by law offices - [Tree's guide to choosing a provider](${SRC.officeTreeSelect}) (updated 23 November 2026) and [its contract checklist](${SRC.officeTreeContract}) (updated 7 December 2026), [Tomorrows](${SRC.tomorrows}) (updated 2 September 2026), [@DIME](${SRC.dime}) (23 January 2026), and a [NLI Research letter](${SRC.nli}) (14 August 2024). Their checks are useful, but deposit "market ranges" such as 500,000 to 2,000,000 yen appear without a source and disagree within the same article.`,
            `[Uravation](${SRC.uravation}) (updated 22 September 2026) covers AI for funeral and end-of-life businesses, but as a tool for handling enquiries, not how to write the website. The English results ([Marchex](${SRC.marchex}), [Senior Housing News, 20 November 2026](${SRC.shn2026}) and [26 November 2025](${SRC.shn2025}), [Ranktracker](${SRC.ranktracker}), [HawkSEM](${SRC.hawksem}), [Mannix Marketing](${SRC.mannix}), [Care.com](${SRC.carecom})) are about marketing senior living communities and do not discuss publishing contract terms, fees or deposits. This guide uses the items the guideline says to publish, and the government survey of how many providers actually did, to set out what to write so AI can answer correctly.`,
          ],
        },
        {
          heading: "What the national guideline says to publish on your website",
          paragraphs: [
            `In June 2024, nine Japanese government bodies - the Cabinet Secretariat, Cabinet Office, Financial Services Agency, Consumer Affairs Agency, Ministry of Internal Affairs and Communications, Ministry of Justice, Ministry of Health, Labour and Welfare, Ministry of Economy, Trade and Industry and Ministry of Land, Infrastructure, Transport and Tourism - issued the [Guidelines for Lifetime Support Service Providers for Older People](${SRC.guideline}) (in Japanese; the health ministry circulated it to local governments on 11 June 2024 in [notice Vol.1273](${SRC.mhlwNotice})). The guideline covers businesses that provide guarantor-type services and after-death arrangements under a contract with the person, as an ongoing business; daily-life support is often included. Lawyers, judicial scriveners and other regulated professions are outside its scope, though it can serve as a reference for them.`,
            "The guideline says it is important to publish the following on the provider's website so that people can choose. This list doubles as the list of facts you want AI to read.",
          ],
          table: {
            head: ["What to publish", "How to write it"],
            rows: [
              ["Basic information and financial statements", "Type of organisation, address, representative, year founded, latest financial statements (with the financial year)"],
              ["Services and fees", "For guarantor, daily support and after-death services separately, with membership fee and deposit itemised, tax included"],
              ["Payment", "Lump sum, instalments or pay-as-you-go, and what is deducted from the deposit"],
              ["Who cannot use the service", "Areas not served and conditions under which you cannot contract"],
              ["How performance is checked", "How you report what you did to the person or someone they name"],
              ["Cancellation and refunds", "How to cancel and how refunds are calculated"],
              ["Deposit handling", "In whose name, where, how it is kept separate, how often you report"],
              ["Donations and bequests", "Never a condition of the contract; the procedure if someone chooses to give"],
              ["Personal information", "Your policy and how it is managed"],
              ["Contact point", "A contact that also takes complaints, with hours"],
            ],
            caption: "Our summary of the guideline's disclosure items (pages 35-36); check the exact wording in the guideline. It also recommends publishing your standard terms for users.",
          },
          after: [
            `A [survey report](${SRC.soumu}) by the Ministry of Internal Affairs and Communications (August 2023) identified 412 providers in Japan, of which 204 responded. On their websites, 86.2% showed a contact point, but only 48.3% showed fees per service, 43.7% how to pay, 26.4% their policy on receiving donations and bequests, and 18.4% anything showing their financial position. A key-terms statement could be confirmed at 28 of the 132 providers whose contract documents were obtained (21.2%). The report notes that there are no laws or systems that directly regulate or supervise this business. The survey predates the guideline, but because so many providers publish little, simply publishing these facts sets you apart.`,
          ],
        },
        {
          heading: "Fees: membership, each service and the deposit, shown separately",
          paragraphs: [
            "The guideline says fees should be shown itemised - membership fee, deposit and so on - rather than as one bundled figure, and that pay-as-you-go charges should be clearly marked. A page with only \"packages from ...\" invites AI to mix up the breakdown or report the deposit as a fee.",
          ],
          table: {
            head: ["Item", "What to write", "What to avoid"],
            rows: [
              ["Membership or contract fee", "Amount (tax included) and whether it is refunded on cancellation", "\"Membership fee: separate\" and nothing more"],
              ["Guarantor services", "Fee at signing and the unit price of pay-as-you-go items such as accompanying each admission", "A \"guarantor package\" price with no contents"],
              ["Daily support", "Hourly rate for accompanying hospital visits, shopping and so on, and how travel costs are charged", "\"Price on request\" only"],
              ["After-death arrangements", "Which tasks are included (arranging the funeral, official notifications, cancelling contracts) and the fee", "Funeral costs and your fee for the tasks not separated"],
              ["Deposit", "Amount, what it will pay for, how deductions are reported, when and why more may be needed", "The deposit listed in the same table as fees"],
              ["Date", "The date prices were checked and what happens when they change", "No date"],
            ],
            caption: "The table shows how to write the page; it does not show market rates.",
          },
          after: [
            "The top articles quote several \"market rates\", but we found no sourced survey behind them. Publishing your own itemised fees is more reliable, for AI and for readers, than quoting a range.",
          ],
        },
        {
          heading: "Deposits, donations and cancellation: what AI needs when asked \"is it safe?\"",
          paragraphs: [
            "On deposits, the guideline says they should be clearly separated from the provider's own operating funds, with regular reports to the person. As the way to protect them it prefers a trust contract with a trust bank or trust company, and notes that a separate account alone may not protect the money if the provider becomes insolvent. In the survey, 157 providers (77.0%) took deposits; 108 held them in their own dedicated account and 29 in a trust account. On your page, go beyond the words \"trust\" or \"segregated\": say in whose name, with what kind of institution, and how often you report.",
            "On donations and bequests, the guideline says it is important to avoid making them a condition of the contract or bundling them with other services, and recommends that any bequest be made by notarised will. One sentence - \"Donations and bequests are never a condition of our contract\" - plus the procedure if someone chooses to give, is what lets AI answer \"Do I have to leave them money?\" correctly.",
            "On cancellation, the guideline explains that under Japan's Consumer Contract Act, any cancellation fee above the average loss to the business is void to that extent, and that the business should try to explain how its cancellation fee is calculated. Write out the refund calculation with an example, and state that if judgement declines you will refer the person to adult guardianship (for example, by applying for a supervisor under a voluntary guardianship contract).",
          ],
        },
        {
          heading: "Showing trust: checklist, certification and complaints contact, with dates",
          paragraphs: [
            "The guideline ends with a 30-item checklist for providers to check themselves against. Publishing the date and result of your self-check tells AI and readers that you work to the guideline. It is a self-check, not government approval; the guideline says a certification system is still to be \"considered\".",
            `There is also a voluntary industry certification. According to [slides from the National Association of Lifetime Support Providers for Older People (Zenshukyo)](${SRC.zenshukyo}) (9 October 2026, posted on the health ministry's website), the association was founded in August 2025, reviews members against the guideline's checklist plus 107 items of its own with interviews by external reviewers, and certified 8 providers as full members on 25 September 2026, with a renewal review every two years. If you hold it, give the body's name, the date and the next review, and avoid wording that suggests government certification. If you do not hold it, do not use wording that suggests you do.`,
            "The guideline recommends a single contact point that can handle all enquiries from users, with its details on your website and in your key-terms statement. In the survey, 66 providers (32.4%) had a complaints desk. Show the phone number, hours and department not only on your About page but also from your fees and contract pages.",
          ],
        },
        {
          heading: "Structured data: LocalBusiness plus a Service for each service",
          paragraphs: [
            `schema.org has no type just for guarantor or lifetime support providers. Publish the business as [LocalBusiness](${SRC.localBusiness}) and each of guarantor, daily support and after-death services as a [Service](${SRC.service}) with an Offer, carrying the same facts as your fee table. In the description, state the area served, that you give a key-terms statement before signing, how the deposit is held, and that donations and bequests are not a condition.`,
            `Put fixed amounts in the Offer's price, and pay-as-you-go rates, the fact that the deposit is not included and refund terms in its description. Google says there is no special structured data for appearing in AI Overviews or AI Mode, and asks that structured data match the visible text on the page ([Google: AI features and your website](${SRC.googleAiEn})). The amounts in the example are for illustration and are not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and similar plugins keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Other\". This leaves the business type unset, and the business is published as LocalBusiness once an address, phone number or opening hours are entered.",
            "Enter your name, address and phone number exactly as on your Google Business Profile. In the description, write in one to three sentences the area served, the services you offer, that you give a key-terms statement before signing, how the deposit is held, and that donations and bequests are not a condition.",
            "Register guarantor, daily support and after-death services as separate Services (up to 20). Put the fee at signing in the price, and pay-as-you-go rates, the exclusion of the deposit and refund terms in the description. Services also appear in llms.txt.",
            "Add answers to \"How is the deposit held?\", \"Do I have to leave a bequest?\", \"Will I get a refund if I cancel?\", \"What happens if I develop dementia?\" and \"Where do I complain?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fees and contract pages. See [FAQ pages for AI search](/guide/faq-page-ai-search/) for how to write them.",
            "To group your fees, key terms, deposit, donation policy, cancellation and complaints pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
            "Open /llms.txt to check it, run the diagnosis on the AEO score screen and fill in what is missing. When you update fees or financial statements, update the date checked on the page.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not built on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see the state of your structured data, llms.txt and AI crawler access. For writing fees, see also [pricing pages for AI search](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Pre-publication checklist",
          list: [
            "Which of guarantor, daily support and after-death services you offer, and the area served, are stated.",
            "Membership fee, each service's fee and the deposit are separated, tax included, with pay-as-you-go items and the date checked.",
            "How the deposit is held (name, type of institution, separation) and how often you report are stated.",
            "That donations and bequests are not a condition, and the procedure if someone chooses to give, are stated.",
            "How to cancel and how refunds are calculated are stated, with an example.",
            "What you do if judgement declines (referral to adult guardianship) is stated.",
            "A sample key-terms statement or its list of items, and your standard terms, are published.",
            "Basic information about the organisation and the latest financial statements (with financial year) are published.",
            "The enquiries and complaints contact, with hours, is visible from the fees and contract pages. Any certification or self-check is shown with the body's name and a date, with no wording that suggests government certification.",
            "Name, address and phone match your Google Business Profile, and the structured data (LocalBusiness + Service) matches the page. [What is llms.txt?](/guide/llms-txt/)",
          ],
        },
        {
          heading: "Checking whether AI shows you, and answers correctly",
          paragraphs: [
            "Once the pages are in place, ask AI the questions people would ask: \"guarantor service for older people in [city]\", \"living alone, no guarantor for hospital admission, [city]\", \"guarantor service deposit held in trust\". See whether your name appears and, if it does, whether the AI gets your fee breakdown, deposit handling, donation policy and complaints contact right. If it reports the deposit as a fee, quotes old prices or says a bequest is required, find the page that caused it and fix it. See [fixing wrong business information in AI answers](/guide/fix-business-listings-ai-search/).",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions built from your business type and area (never your name) to Perplexity once a month and record whether your name or site appeared. The Pro plan (from $99/month) adds AI visibility measurement in beta, with comparisons and trends (currently on Perplexity). Both look at a sample of answers, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a guarantor or lifetime support provider start with AI search?", a: "Start with what the national guideline says to publish: a fee table that separates membership, each service and the deposit; how the deposit is held; your donation and bequest policy; cancellation and refunds; your complaints contact; and information about the organisation with financial statements. Then publish the same facts in structured data (LocalBusiness + Service) and llms.txt." },
        { q: "Is it illegal not to follow the guideline?", a: "The guideline is not a law, and the government survey report notes that no law or system directly regulates or supervises this business. Laws such as Japan's Consumer Contract Act still apply; the guideline explains, for example, that a cancellation fee above the average loss to the business is void to that extent." },
        { q: "What should we write about the deposit?", a: "In whose name it is held, where (a trust contract with a trust company or a separate account), how it is kept apart from your operating funds, and how often you report to the person. The guideline prefers protection by trust contract and notes that a separate account alone may not protect the money in an insolvency." },
        { q: "We do receive bequests. Should we leave that off the website?", a: "Writing it down reduces misunderstanding. The guideline asks providers to avoid making donations or bequests a condition of the contract, and recommends that bequests be made by notarised will. State that they are never a condition, and the procedure if someone chooses to give, so AI is less likely to say a bequest is required." },
        { q: "Does an industry certification help with AI search?", a: "If you hold one, it is a fact worth publishing. Give the body's name, the date and the next review, and make clear it is not government certification. A certification alone does not get you chosen by AI, so publish it alongside your fee and deposit facts." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type, address, hours, services and FAQ structured data, llms.txt, AI crawler rules, the AEO score and the monthly free AI check are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends us?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees, deposit handling, donation policy and complaints contact in a form AI can read, and keep checking whether it shows you and answers correctly." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services with fees and your FAQs for free.",
        label: "Check your AI readiness for free",
        href: "/check",
        secondary: { label: "Try it free on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
