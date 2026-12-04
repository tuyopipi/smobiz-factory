// Content page (industry): AI search (AEO) for tax accountant / accounting offices
// (税理士事務所・会計事務所・税理士法人). Angle: the facts a prospective client
// settles before contacting an office - how the monthly advisory fee is worked
// out and what it includes (bookkeeping, year-end filing, payroll, 年末調整, tax
// audit attendance), one-off work (確定申告, 相続税申告) and how those fees are
// set, specialist fields and industries, area / online, who the registered tax
// accountants are (verifiable on 日本税理士会連合会's search site), and how to
// write all of it inside the tax accountant associations' advertising rules
// (規程 第3条, six prohibited types). Separate from agency-regulated-industry-
// clients-ai-search (the agency side), pricing-page-ai-search, person-profile-
// page-ai-search and faq-page-ai-search (linked, not repeated).
//
// Written 2026-12-04 11時 (JST).
//
// Nurevo facts (plugin source, experiments/webmcp-canary/wordpress-plugin/
// webmcp-canary): setup wizard "Professional services" (ja: 専門サービス, hint
// 士業、会計事務所、代理店、工事・修理業) sets ProfessionalService, and its family
// includes AccountingService. The "Business type (schema.org type)" setting is
// free text published as is. Services up to 20 (Service + Offer, also in
// llms.txt). Filter webmcp_canary_llms_txt_lines. Free monthly check: three
// questions to Perplexity from business type and area, never the name. Pro
// measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE PACK / VK All
// in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20, Pro from
// 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-04):
// - NTA 税理士制度 (seido2.htm): non-税理士 / non-税理士法人 cannot do 税理士業務
//   (penalties apply); 税理士 must be registered in the 名簿 kept by 日本税理士会
//   連合会; 税理士法第42条 limits ex-officials for 1 year; registrants 81,696 at end
//   of FY2024 (令和6年度).
// - NTA 税理士制度のQ&A (as of 令和8年7月1日): 法第2条 three services 税務代理・
//   税務書類の作成・税務相談; 「業とする」 = 反復継続, not necessarily paid;
//   法第52条 text.
// - NTA 税理士をお探しの方へ: all registered 税理士 / 税理士法人 viewable on
//   日本税理士会連合会's 税理士情報検索サイト (zeirishikensaku.jp).
// - 近畿税理士会 data13-4.pdf (answers to 釜山地方税務士会, undated): 綱紀規則第24条
//   (may advertise except where rules prohibit); 会員の業務の広告に関する規程
//   第3条 six prohibited types; 第10条 proof of accuracy; 報酬規定 abolished by
//   the 2001 reform (報酬に関する規則 repealed with effect from 2002-04-01);
//   綱紀規則第29条 fees must rest on a reasonable basis; very low advertised fees
//   later cut can risk 第3条第3号. These are 近畿税理士会's rules; other
//   associations' rules are similar but not verified - article says "check your
//   own association".
// - プリズムゲート release on テレ東プラス (PR TIMES, 2026-08-07, survey 2026-07-29):
//   1,000 tax office sites, own criteria; 5.8% judged ready; structured data
//   16.5%, llms.txt 4.3%, FAQPage 1.0%; address shown 94.9% but structured 3.5%;
//   FAQ shown 30.5%, structured 3.3%. Vendor-run; measures preparation, not citation.
// - schema-dts 2.1.0: AccountingService "Accountancy business", a FinancialService
//   (LocalBusiness); FinancialService has feesAndCommissionsSpecification
//   (Text | URL). (schema.org page not fetched: permission timed out.)
// - Google "AI features and your website" (updated 2025-12-10, as cited in earlier
//   articles): no special markup needed; structured data must match visible text.
// Top articles read 2026-12-04: uravation 税理士・会計事務所 (2026-08-01, upd 09-05),
// uravation 士業のAIO (2026-07-20, upd 09-05), 仁頼 税理士・社労士のLLMO
// (2026-05-29, upd 12-03), プリズムゲート release (2026-08-07); Accounting Today
// Patel (2026-09-07), Intuit Tax Pro Center (2025-08-20), CPA Practice Advisor
// Livingston (2026-10-13), INSIDEA accounting (2026-05-12, upd 10-19), TaxProMarketer
// (2026-03-16), PrimeGlobal (2026-08-19). stellagent redirected to another host;
// webtan release returned an error; Accounting Today "optimizing for bots" paywalled.
// Not stated (not verified): US Circular 230 advertising details (eCFR fetch timed
// out), typical fee levels, share of clients who use AI to find a tax accountant,
// the exact rule on ex-国税 titles in advertising.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  ntaSeido: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/seido2.htm",
  ntaQa: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/qa/pdf/all.pdf",
  ntaSearch: "https://www.nta.go.jp/taxes/zeirishi/search/search.htm",
  kensaku: "https://www.zeirishikensaku.jp/",
  kinzei: "https://www.kinzei.or.jp/sites/default/files/document/data13-4.pdf",
  prism: "https://www.tv-tokyo.co.jp/plus/external-pr/entry/204993.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  accounting: "https://schema.org/AccountingService",
  uravation: "https://uravation.com/llmo/zeirishi-kaikei-llmo-taisaku/",
  uravationShigyo: "https://uravation.com/llmo/shigyo-aio-taisaku/",
  jinrai: "https://jinrai.co.jp/blog/2026/05/29/tax-accountant-llmo-advisory-contract/",
  cpaPa: "https://www.cpapracticeadvisor.com/2026/10/13/from-seo-to-geo-the-next-evolution-of-search-for-accounting-firms/191569/",
  insidea: "https://insidea.com/blog/seo/aeo/guide-for-accounting-firms",
  intuit: "https://accountants.intuit.com/taxprocenter/practice-management/will-chatgpt-recommend-your-firm/",
  accToday: "https://www.accountingtoday.com/news/your-next-client-is-asking-chatgpt-not-google",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AccountingService",
      "@id": "https://example.jp/#organization",
      "name": "例税理士事務所（例）",
      "description": "◯◯市の税理士事務所です。所属税理士2名（◯◯税理士会）。飲食店と建設業の法人・個人事業の顧問、確定申告、相続税申告を受けています。面談は事務所かオンライン。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "◯◯県",
      "feesAndCommissionsSpecification": "https://example.jp/fees/",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "法人の顧問（月次の記帳を含まない）",
      "serviceType": "税務顧問",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "22000",
        "priceCurrency": "JPY",
        "description": "年間売上5,000万円未満の法人の月額（税込）。毎月のオンライン面談と税務相談を含みます。決算・申告は別に年1回。記帳を当事務所が行う場合は月額が加わります。"
      }
    },
    {
      "@type": "Service",
      "name": "個人の確定申告（スポット）",
      "serviceType": "確定申告",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "55000",
        "priceCurrency": "JPY",
        "description": "事業所得の帳簿がある場合の基本料金（税込）。帳簿の作成から行う場合と、不動産所得・譲渡所得がある場合は加算。受付は2月10日まで。"
      }
    }
  ]
}`;

const SCHEMA_EN = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AccountingService",
      "@id": "https://example.com/#organization",
      "name": "Example Tax & Accounts",
      "description": "Tax accountants in Example City. Two registered tax accountants. Monthly retainers for restaurants and builders, personal tax returns and inheritance tax. Meetings at the office or online.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "Example State",
      "feesAndCommissionsSpecification": "https://example.com/fees/",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Company retainer (bookkeeping not included)",
      "serviceType": "Tax advisory retainer",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "180",
        "priceCurrency": "USD",
        "description": "Monthly fee for companies with annual sales under $500,000. Includes a monthly online meeting and tax questions. Year-end accounts and filing billed once a year. Bookkeeping by us is extra."
      }
    },
    {
      "@type": "Service",
      "name": "Personal tax return (one-off)",
      "serviceType": "Tax return preparation",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "450",
        "priceCurrency": "USD",
        "description": "Base fee when your business records are ready. Extra if we prepare the records or if you have rental or capital gains income. New clients accepted until February 10."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 報酬・業務の範囲・担当する税理士のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 報酬と業務の範囲';
    $lines[] = '';
    $lines[] = '- [顧問料の決まり方と含まれる業務](https://example.jp/fees/)';
    $lines[] = '- [確定申告・相続税申告の報酬（スポット）](https://example.jp/fees/spot/)';
    $lines[] = '- [所属税理士と登録番号](https://example.jp/staff/)';
    $lines[] = '- [新規のご依頼の受付時期と流れ](https://example.jp/flow/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists your fee, scope and staff pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Fees and scope of work';
    $lines[] = '';
    $lines[] = '- [How the monthly fee is set and what it includes](https://example.com/fees/)';
    $lines[] = '- [One-off work: tax returns and inheritance tax](https://example.com/fees/spot/)';
    $lines[] = '- [Our registered tax accountants](https://example.com/staff/)';
    $lines[] = '- [When we take new clients, and how it works](https://example.com/flow/)';
    return $lines;
});`;

export default {
  slug: "tax-accountant-office-ai-search",
  targetQueries: [
    "税理士事務所 AI検索対策",
    "会計事務所 LLMO",
    "税理士 ChatGPT 集客",
    "accounting firm AI search optimization",
    "tax accountant ChatGPT visibility",
    "AccountingService schema",
  ],
  related: ["pricing-page-ai-search", "person-profile-page-ai-search", "faq-page-ai-search", "agency-regulated-industry-clients-ai-search", "local-business-schema-seo-plugins", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "税理士事務所のAI検索対策：顧問料・業務の範囲・担当税理士をAIに | Nurevo",
      description: "税理士事務所・会計事務所のAI検索対策。顧問料の決まり方と含まれる業務、確定申告・相続のスポット報酬、得意分野、登録している税理士を、広告の規程の中でAIに正しく読ませる書き方と構造化データ・WordPressの手順。",
      h1: "税理士事務所のAI検索対策：顧問料の決まり方・業務の範囲・担当する税理士をAIに正しく読ませる手順",
      lead: "税理士事務所・会計事務所のAI検索対策（AEO）でいちばん大事なのは、「うちの規模だと月いくらで、何までやってもらえて、誰が担当するのか」を、事務所のページに条件つきで書くことです。AIに「◯◯市で飲食店に強い税理士は？」「顧問料に記帳代行は含まれる？」と聞く人は、事務所の理念よりも、報酬の決まり方・業務の範囲・登録している税理士を知りたがっています。これを税理士会の広告の規程に沿って書き、同じ事実を構造化データ（AccountingService）とllms.txtにも出すと、AIが事務所の事実を取り違えにくくなります。",
      intro: [
        "作成日：2026年12月4日（JST）。国税庁と近畿税理士会の資料、本文で取り上げた調査と上位記事は、リンク先で2026年12月4日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は税務や法律の助言ではありません。広告の規程は所属する税理士会で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "税理士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "税理士の報酬は、売上の規模・記帳を誰がするか・面談の回数などで大きく変わります。そのため、AIへの質問は「おすすめの税理士は？」から、すぐに「自分の場合はいくらで、何をしてもらえるか」に移ります。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["顧問料", "「年商3,000万円の法人だと顧問料はいくら？」", "月額の決まり方（売上・仕訳数・面談の頻度）、決算料が別か"],
              ["業務の範囲", "「顧問料に記帳代行や年末調整は含まれる？」", "含まれる業務と別料金の業務の一覧"],
              ["スポット", "「確定申告だけ頼める？相続税の申告はいくら？」", "単発で受ける業務、報酬の決まり方、受付の締切"],
              ["得意分野", "「飲食店に強い税理士は？」「相続に詳しい事務所は？」", "業種・分野ごとの担当、扱っている件数の目安（事実のみ）"],
              ["地域と方法", "「オンラインで全国対応の税理士は？」", "対応エリア、面談の方法、訪問の有無と交通費"],
              ["誰が担当するか", "「この事務所の税理士は登録している？」", "所属税理士の氏名・登録番号・所属税理士会、税理士法人の名称"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "参考になる調査：税理士サイトの多くは、書いてある事実をAIが読める形にしていない",
          paragraphs: [
            `Web制作会社のプリズムゲートが、全国の税理士事務所・税理士法人のサイト1,000件を調べた結果を公表しています（[PR TIMESのリリース、テレ東プラスに掲載](${SRC.prism})、2026年8月7日、調査日は7月29日）。同社の独自の基準で「AI検索に対応できている」と判定されたのは5.8%でした。項目ごとでは、住所はほぼすべて（94.9%）のサイトに書かれていたのに、構造化データで出していたのは3.5%、よくある質問は30.5%が載せていたのに、構造化データにしていたのは3.3%、llms.txtは4.3%でした。`,
            "LLMO対策を売る会社自身の調査で、判定の基準は同社が決めたものです。また、リリース自身が「準備の状態を見たもので、AIに実際に引用される割合ではない」と断っています。それでも、多くの事務所は事実をページに書いてはいるのに、AIが読み取りやすい形には出していないことがわかります。書き足すより先に、すでにある事実を整えるだけで差がつく分野です。",
          ],
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月4日に、「税理士事務所 AI検索対策」「accounting firm AI search」などで上位の記事を、日本語と英語で12本選び、10本を読みました。日本語でいちばん近い[uravationの税理士・会計事務所の記事](${SRC.uravation})（2026年8月1日、9月5日更新）は、広告の規程と両立させる言い換えの表や、報酬の公開の段階まで詳しい一方、報酬は「月額◯円」の型だけで、構造化データのコードとWordPressの手順はありません。[仁頼の記事](${SRC.jinrai})（2026年12月3日更新）は AccountingService などの型の名前を挙げていますが、コードや報酬の具体的な書き方はなく、規程の条文にも触れていません。`,
            `英語では、[CPA Practice Advisor](${SRC.cpaPa})（2026年10月13日）がサービスのページを質問の形に書き直す例と、月1回AIで確かめる手順を示していますが、報酬の書き方や構造化データはありません。[INSIDEA](${SRC.insidea})（2026年10月19日更新）と[Intuit Tax Pro Center](${SRC.intuit})（2025年8月20日）は、コンテンツや口コミの一般論です。この記事では、顧問料の決まり方と業務の範囲の表、規程の6項目に沿った書き方の表、登録の照合のしかた、AccountingService のJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "顧問料：「何で決まり、何が含まれるか」を表にする",
          paragraphs: [
            `税理士の報酬は、2001年の税理士法の改正にともなって報酬の規定が廃止され（2002年4月1日から）、各事務所が決めるものになっています。そのかわり、報酬は合理的な算定の根拠によることが求められています（[近畿税理士会の資料](${SRC.kinzei})、綱紀規則第29条）。だからこそ、「顧問料 月◯円〜」の最低額だけでなく、何で金額が決まるかをページに書く意味があります。根拠が書いてあれば、AIも「年商3,000万円なら」という質問に、条件つきで答えられます。`,
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例"],
            rows: [
              ["月額の決まり方", "金額を決める要素と区切り", "年間売上5,000万円未満／1億円未満／それ以上の3段階。仕訳が月300件を超える場合は相談"],
              ["含まれる業務", "月額に含まれるもの", "月1回のオンライン面談、メールでの税務相談、月次の試算表の確認"],
              ["別料金", "決算料・記帳・給与・年末調整など", "決算・申告は年1回、月額の◯か月分。記帳代行・給与計算・年末調整は別表"],
              ["税務調査", "立会いの扱いと料金", "顧問先は1日あたり◯円。顧問先以外は受けていない、など"],
              ["会計ソフト", "対応しているソフトと、事務所が入力するか", "クラウド会計ソフト2種に対応。お客様の入力を毎月確認"],
              ["総額の例", "よくある条件の年間の合計", "年商3,000万円・記帳はお客様：月額22,000円×12＋決算110,000円＝374,000円（税込）"],
            ],
            caption: "金額・区切り・件数は書き方の例です。相場を示すものではありません。実際の条件を書いてください。",
          },
          after: [
            `報酬は税込で書き、最初の面談が無料かどうかも書きます。近畿税理士会の資料は、安い報酬を広告したあとで大きく値下げする場合などに、規程の「誇大又は過度な期待を抱かせる広告」に当たるおそれがあると答えています（[同資料](${SRC.kinzei})）。「業界最安」より、条件と根拠で書くほうが、AIにも規程にも向いています。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "スポットの業務：確定申告・相続税申告は「受付の締切」と「加算の条件」を書く",
          paragraphs: [
            "確定申告や相続税の申告は、AIに「今から頼める？」と聞かれやすい業務です。単発で受けるかどうか、基本料金と加算の条件、受付の締切を書きます。とくに確定申告の時期は、受付を止める事務所が多いため、締切が書かれていないと、AIが「受け付けています」と答えるおそれがあります。",
          ],
          list: [
            "確定申告：帳簿がある場合とない場合の料金、不動産所得・譲渡所得・医療費控除などの加算、受付の締切日、必要な書類の一覧。",
            "相続税の申告：報酬の決まり方（遺産の総額の段階、土地の数、相続人の数など）、申告の期限から逆算した相談の目安、相続税がかからない場合の扱い。",
            "顧問先以外の単発の相談：受けるか、時間あたりの料金、オンラインでできるか。",
            "受けていない業務：受けない業務を書くと、AIが合わない依頼を紹介しにくくなります（例：個人の確定申告は顧問先のみ）。",
          ],
        },
        {
          heading: "得意分野と事例：数字は事実だけ、顧問先の名前は出さない",
          paragraphs: [
            "「飲食店に強い」「相続に詳しい」とだけ書いても、AIには裏づけがありません。業種や分野ごとにページを分け、その分野で何をしているか（よくある相談、手続き、担当の税理士）を書きます。扱っている件数を書く場合は、数え方と時点を添えて事実だけを書きます（例：2026年11月時点で飲食店の顧問先32件）。",
            `近畿税理士会の「会員の業務の広告に関する規程」第3条は、事実に合致していない広告、誤導・誤認のおそれのある広告、誇大または過度な期待を抱かせる広告、特定の会員や事務所と比較した広告、法令や会則に違反する広告、税理士の品位・信用を損なうおそれのある広告の6つを禁じています。第10条では、税理士会が広告の内容の証明を求めることができ、証明できない場合は「事実に合致していない広告」とみなされることがあります（[近畿税理士会の資料](${SRC.kinzei})）。数字には根拠を残しておきます。ほかの税理士会の規程も同じ形とは限らないので、所属する税理士会で確かめてください。`,
            "事例は、顧問先が特定されない形にします。業種・規模・課題・行ったこと・結果のうち、事実として言えるものだけを書き、「◯◯万円節税できた」のように期待をあおる書き方は避けます。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも規程にも向いた書き方"],
            rows: [
              ["「必ず節税できます」", "「設立1年目の法人には、役員報酬の決め方と消費税の届出の時期を最初の面談で確認します」"],
              ["「地域No.1の実績」", "「2026年11月時点で、◯◯市内の飲食店の顧問先は32件です」"],
              ["「他の事務所より安い」", "「年間売上5,000万円未満の法人は月額22,000円（税込）。決算料は別」"],
              ["「税務調査に強い」", "「顧問先の税務調査には担当の税理士が立ち会います。立会いの料金は1日◯円です」"],
            ],
            caption: "書き換えの例です。所属する税理士会の規程に合っているかは、ご自身で確かめてください。",
          },
        },
        {
          heading: "担当する税理士：登録していることを、照合できる形で書く",
          paragraphs: [
            `税理士または税理士法人でない人は税理士業務（税務代理・税務書類の作成・税務相談）を行えず、違反には罰則があります（[国税庁：税理士制度](${SRC.ntaSeido})、[税理士制度のQ&A](${SRC.ntaQa})、令和8年7月1日現在）。税理士は日本税理士会連合会の名簿に登録されていて、登録しているすべての税理士と税理士法人は、同会の[税理士情報検索サイト](${SRC.kensaku})で調べられます（[国税庁の案内](${SRC.ntaSearch})）。`,
            "AIや相談者が照合できるように、事務所のページには、所属する税理士の氏名・登録番号・所属税理士会、税理士法人なら正式な名称と主たる事務所・従たる事務所を書きます。税理士でないスタッフ（記帳や給与計算の担当）がいる場合は、役割を分けて書きます。一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。",
            `以前に税務署に勤めていた税理士は、税理士法第42条により、離職から1年間は、離職前1年以内に担当した事務にあたる事案の税理士業務を行えません（[国税庁](${SRC.ntaSeido})）。経歴をどう書くかは規程にもかかわるため、所属する税理士会に確かめます。`,
          ],
        },
        {
          heading: "対応エリア・面談の方法・新規の受付",
          list: [
            "対応エリア：訪問できる地域と、オンラインなら全国か。訪問の交通費の扱い。",
            "面談の方法：事務所・訪問・オンライン、平日夜や土曜の可否。",
            "新規の受付：受け付けている時期と止めている時期（確定申告の前など）、最初の面談の時間と料金、依頼までの流れ。",
            "やり取りの方法：チャット・メール・電話、資料の受け渡しの方法。",
          ],
        },
        {
          heading: "構造化データ：AccountingService と、顧問・確定申告を Service で",
          paragraphs: [
            `schema.orgには会計事務所の型 [AccountingService](${SRC.accounting}) があり、FinancialService の下、つまり LocalBusiness の仲間です（schema-dts 2.1.0で確認、2026年12月4日）。FinancialService には、報酬や手数料の説明（またはそのページのURL）を入れる feesAndCommissionsSpecification があります。事務所を AccountingService で出し、報酬のページを feesAndCommissionsSpecification で示し、顧問・確定申告・相続税申告を Service と Offer で出すと、本文の表と同じ事実をAIに渡せます。`,
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。本文にない金額や、根拠のない件数を構造化データだけに書かないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの税理士事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます（業種は ProfessionalService になります）。設定画面の「業種（schema.org型）」の欄を AccountingService に書き換えると、そのまま AccountingService として出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属税理士の人数と所属税理士会、得意な業種・分野、面談の方法を1〜2文で書きます。",
            "顧問（売上の段階ごと）・決算申告・記帳代行・給与計算・年末調整・確定申告・相続税申告などを「サービス」に登録します（最大20件）。名前・価格・URL・説明を入れ、説明に含まれる業務と加算の条件を書きます。サービスはllms.txtにも載ります。",
            "「顧問料に記帳は含まれますか」「確定申告だけ頼めますか」「オンラインで全国対応ですか」「今から相続税の申告を頼めますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を報酬のページに置きます。",
            "報酬・業務の範囲・所属税理士・受付の流れのページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "顧問料の決まり方（売上の段階など）と、月額に含まれる業務・別料金の業務が、税込で表になっている。",
            "よくある条件の年間の総額の例があり、最初の面談の料金が書かれている。",
            "確定申告・相続税申告などスポットの業務の基本料金・加算の条件・受付の締切が書かれ、終わった受付が残っていない。",
            "受けていない業務が書かれている。",
            "得意分野のページは、件数に数え方と時点が添えられ、根拠を残してある。顧問先が特定される書き方をしていない。",
            "「必ず」「No.1」「他の事務所より」のような、規程の6項目に当たるおそれのある表現がない。",
            "所属税理士の氏名・登録番号・所属税理士会、税理士法人の正式名称が書かれ、税理士情報検索サイトの登録と一致している。",
            "対応エリア・面談の方法・新規の受付の時期が書かれている。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（AccountingService＋Service）が本文と同じ内容。[llms.txtとは](/guide/llms-txt/)",
            "広告の規程について、所属する税理士会の最新の規程で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、相談者が聞きそうな質問をAIに投げます。「◯◯市 税理士 飲食店」「◯◯市 相続税 申告 税理士」「オンライン 税理士 顧問料 記帳代行込み」のような、地域や分野と条件を組み合わせた質問で事務所の名前が出るか、出たときに報酬・業務の範囲・担当する税理士を正しく答えているかを見ます。古い報酬や、受けていない業務を答えていたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "税理士事務所のAI検索対策は、何から始めればいいですか？", a: "まず、顧問料の決まり方と月額に含まれる業務・別料金の業務、確定申告などスポットの業務の料金と受付の締切、所属税理士の氏名と登録番号を、事務所のページに書きます。そのあと、同じ事実を構造化データ（AccountingService＋Service）とllms.txtに出します。" },
        { q: "報酬をサイトに載せてもいいのですか？", a: "報酬の規定は2002年4月1日から廃止され、各事務所が決めています。そのかわり、合理的な算定の根拠によることが求められています。最低額だけでなく、何で金額が決まるかと含まれる業務を書くと、AIも条件つきで答えられます。広告の書き方は所属する税理士会の規程で確かめてください。" },
        { q: "税理士事務所の構造化データの型は何にすればいいですか？", a: "schema.orgの AccountingService を使います。FinancialService の下、つまり LocalBusiness の仲間で、報酬のページのURLを feesAndCommissionsSpecification で示せます。顧問や確定申告は Service と Offer で出し、本文と同じ内容にします。" },
        { q: "「相続に強い」と書いてもいいですか？", a: "言葉だけでは裏づけにならず、規程の「誤導又は誤認のおそれのある広告」などに当たるおそれもあります。相続のページで、何をしているか、担当の税理士、扱っている件数（数え方と時点つき）など、証明できる事実で書くほうが、AIにも規程にも向いています。" },
        { q: "AIが、うちの事務所の古い報酬を答えています。", a: "古い報酬が残っているページ（キャンペーン、古いブログ記事、ポータルサイトの掲載など）を探して直すか、日付と「現在の報酬は◯◯のページ」を添えます。構造化データとllms.txtの金額も本文と合わせます。直したあとも、AIの回答に反映されるまで時間がかかることがあります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、報酬・業務の範囲・担当する税理士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで顧問・確定申告などのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Tax Accountants: Fees, Scope and Staff | Nurevo",
      description: "AEO for tax and accounting firms: publish how fees are set, what the retainer covers, one-off work, specialisms and registered staff so AI answers correctly.",
      h1: "AI search for tax accountants: getting AI to read your fees, scope of work and registered staff correctly",
      lead: "AI search optimization (AEO) for a tax or accounting firm comes down to writing, with conditions, \"what will it cost a business my size each month, what is included, and who will do the work\". People who ask an AI \"Which tax accountant in Example City knows restaurants?\" or \"Does the monthly fee include bookkeeping?\" want how fees are worked out, the scope of work and the registered professionals more than a mission statement. Write those facts within your professional body's advertising rules, and publish the same facts in structured data (AccountingService) and llms.txt, so AI is less likely to get them wrong.",
      intro: [
        "Written December 4, 2026 (JST). We checked the Japanese National Tax Agency and tax accountant association documents, and the survey and top-ranking articles cited here, on December 4, 2026. Nurevo is based in Japan, so the rule examples come from Japan; the page structure applies anywhere, but check the rules of the professional body you belong to.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not tax or legal advice.",
      ],
      sections: [
        {
          heading: "What people ask AI before hiring a tax accountant: six facts",
          paragraphs: [
            "Tax accountants' fees vary a lot with turnover, who does the bookkeeping and how often you meet. So questions to AI move quickly from \"recommend a tax accountant\" to \"what would it cost me, and what do I get?\". Here are the question types and the facts an AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example", "Facts the AI needs"],
            rows: [
              ["Monthly fee", "\"What does a retainer cost for a company with $300k sales?\"", "How the fee is set (turnover, transactions, meetings), whether year-end is extra"],
              ["Scope", "\"Does the monthly fee include bookkeeping and payroll?\"", "What is included and what is billed separately"],
              ["One-off work", "\"Can I hire you just for my tax return? What does inheritance tax cost?\"", "Which one-off jobs you take, how fees are set, deadlines for new work"],
              ["Specialisms", "\"Which accountant knows restaurants?\" \"Who handles estates?\"", "Who handles which industry or field, case counts (facts only)"],
              ["Area and method", "\"Is there an accountant who works online nationwide?\"", "Area covered, meeting methods, visits and travel costs"],
              ["Who does the work", "\"Are the accountants at this firm registered?\"", "Names, registration numbers and professional body of each accountant"],
            ],
            caption: "The example questions illustrate this guide. They are not measured question frequencies.",
          },
        },
        {
          heading: "A useful survey: most tax firm sites state the facts but not in a form AI reads easily",
          paragraphs: [
            `Prismgate, a Japanese web firm, published a check of 1,000 tax accountant and tax corporation sites across Japan ([PR TIMES release, carried by TV Tokyo Plus](${SRC.prism}), August 7, 2026; checked July 29). Under the firm's own criteria, 5.8% were judged ready for AI search. Almost every site (94.9%) showed its address, but only 3.5% published it as structured data; 30.5% had FAQs, but 3.3% marked them up; 4.3% had llms.txt.`,
            "The firm sells LLM optimization services and set its own criteria, and the release itself says it measured preparation, not how often AI actually cites these sites. Still, it shows that many firms already have the facts on their pages but have not published them in a form AI reads easily. Tidying what you already have goes a long way.",
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 4, 2026 we picked 12 top-ranking Japanese and English articles for queries such as \"accounting firm AI search\" and \"税理士事務所 AI検索対策\" and read 10. [CPA Practice Advisor](${SRC.cpaPa}) (October 13, 2026) gives a good example of rewriting a service page around client questions and a monthly AI check, but nothing on fees or structured data. [INSIDEA](${SRC.insidea}) (updated October 19, 2026) names FAQ and Article schema without code, with UK-centred examples. [Intuit Tax Pro Center](${SRC.intuit}) (August 20, 2025) and [Accounting Today](${SRC.accToday}) (September 7, 2026) explain why AI recommendations matter but give no wording.`,
            `In Japanese, [Uravation](${SRC.uravation}) (updated September 5, 2026) has a useful table of compliant rewording but gives fees only as blank templates, with no structured data code or WordPress steps; [Jinrai](${SRC.jinrai}) (updated December 3, 2026) names AccountingService but gives no code. This guide adds tables for how fees are set and what they include, wording that fits advertising rules, how to make registration verifiable, AccountingService JSON-LD, WordPress steps and a way to check results.`,
          ],
        },
        {
          heading: "Monthly fees: show what sets the amount and what it includes",
          paragraphs: [
            `In Japan, the fixed fee scale for tax accountants was abolished with the 2001 reform (from April 1, 2002), so each firm sets its own fees, which must rest on a reasonable basis ([Kinki tax accountants' association document](${SRC.kinzei}), Code of Conduct article 29). That is exactly why it is worth writing what drives your fee, not just \"from $X a month\". With the basis on the page, AI can answer \"what about a company with $300k sales?\" with the right conditions. The same holds wherever fees are set firm by firm.`,
          ],
          table: {
            head: ["Item", "What to write", "Example wording"],
            rows: [
              ["How the fee is set", "The factors and bands", "Three bands: annual sales under $500k / under $1m / above. Over 300 transactions a month: ask us"],
              ["Included", "What the monthly fee covers", "One online meeting a month, tax questions by email, monthly review of management accounts"],
              ["Billed separately", "Year-end, bookkeeping, payroll", "Year-end accounts and filing once a year at X months' fee. Bookkeeping and payroll: see table"],
              ["Tax inspections", "Whether you attend and the fee", "We attend for retained clients at $X a day; we do not take inspections for non-clients"],
              ["Accounting software", "Which software, and who enters data", "Two cloud accounting packages supported; we review your entries monthly"],
              ["Total example", "A common case for a year", "$300k sales, client does bookkeeping: $180 × 12 + $900 year-end = $3,060 a year"],
            ],
            caption: "Amounts, bands and counts are example wording, not market rates. Write your own terms.",
          },
          after: [
            `State whether fees include tax, and whether the first meeting is free. The Kinki association's document notes that advertising a very low fee and then cutting it sharply can risk breaching the rule against exaggerated advertising ([same document](${SRC.kinzei})). Conditions and a basis suit both AI and advertising rules better than \"cheapest in town\". See [AI search for pricing pages](/guide/pricing-page-ai-search/) for the full approach.`,
          ],
        },
        {
          heading: "One-off work: give deadlines and what adds to the fee",
          paragraphs: [
            "Tax returns and inheritance tax filings are the jobs people ask AI about with \"can I still hire someone?\". Say whether you take them as one-offs, the base fee and what adds to it, and the deadline for new work. Many firms stop taking returns near the filing deadline; if your page does not say so, AI may say you are still accepting them.",
          ],
          list: [
            "Personal tax returns: fees with and without records, extras for rental income, capital gains or medical expense claims, the last day you take new returns, and the documents needed.",
            "Inheritance tax: how fees are set (estate value bands, number of properties, number of heirs), when to contact you relative to the filing deadline, and what happens if no tax is due.",
            "One-off advice for non-clients: whether you offer it, the hourly fee, and whether it can be online.",
            "Work you do not take: saying so stops AI sending you jobs that do not fit (for example: personal returns for retained clients only).",
          ],
        },
        {
          heading: "Specialisms and case studies: facts only, no client names",
          paragraphs: [
            "\"Strong in restaurants\" on its own gives AI nothing to rely on. Make a page per industry or field, saying what you do there (typical questions, procedures, the accountant in charge). If you give a count, add how it was counted and when, and state only facts (for example: 32 restaurant clients as of November 2026).",
            `In Japan, the Kinki tax accountants' association's advertising rules (article 3) prohibit six kinds of advertising: untrue, misleading, exaggerated or raising excessive expectations, comparing with specific members or offices, breaching laws or association rules, and damaging the dignity or credibility of tax accountants. Under article 10, the association can ask for proof, and advertising that cannot be proven may be treated as untrue ([Kinki association document](${SRC.kinzei})). Keep evidence for every number. Other associations and other countries' professional bodies have their own rules, so check yours.`,
            "Write case studies so clients cannot be identified: industry, size, the problem, what you did and the outcome, only as far as you can state them as facts. Avoid promises such as \"we saved them $50,000 in tax\".",
          ],
          table: {
            head: ["Wording to avoid", "Wording that suits AI and the rules"],
            rows: [
              ["\"We guarantee to cut your tax\"", "\"For companies in their first year, we review directors' pay and tax registration timing at the first meeting\""],
              ["\"No.1 in the area\"", "\"As of November 2026, we act for 32 restaurants in Example City\""],
              ["\"Cheaper than other firms\"", "\"Companies with sales under $500k: $180 a month. Year-end billed separately\""],
              ["\"Experts at tax inspections\"", "\"The accountant in charge attends tax inspections for retained clients, at $X a day\""],
            ],
            caption: "Rewording examples. Check them against your own professional body's rules.",
          },
        },
        {
          heading: "Who does the work: make registration verifiable",
          paragraphs: [
            `In Japan, only registered tax accountants and tax accountant corporations may provide tax services (acting as tax agent, preparing tax documents and giving tax advice), with penalties for others who do ([NTA: tax accountant system](${SRC.ntaSeido}), [NTA Q&A](${SRC.ntaQa}), as of July 1, 2026). Tax accountants are registered with the Japan Federation of Certified Public Tax Accountants' Associations, and every registered accountant and corporation can be looked up on its [search site](${SRC.kensaku}) ([NTA](${SRC.ntaSearch})). Many countries have similar public registers for accountants or tax practitioners.`,
            "So that AI and prospective clients can check, list each accountant's name, registration number and professional body, and for a corporation its full registered name and offices. If staff who are not registered handle bookkeeping or payroll, describe their roles separately. For individual profile pages, see [AI search for profile pages](/guide/person-profile-page-ai-search/).",
            `Japan also limits former tax officials: for one year after leaving, they may not provide tax services on matters they handled in their last year in office (Tax Accountant Act article 42, [NTA](${SRC.ntaSeido})). How to present that background is also an advertising question, so check with your association.`,
          ],
        },
        {
          heading: "Area, meeting methods and new clients",
          list: [
            "Area: where you visit, and whether you work online nationwide. How travel costs are charged.",
            "Meetings: at the office, at the client's premises or online; evenings or Saturdays.",
            "New clients: when you take them and when you pause (before filing deadlines), the length and fee of the first meeting, and the steps to engage you.",
            "Communication: chat, email or phone, and how documents are exchanged.",
          ],
        },
        {
          heading: "Structured data: AccountingService, plus retainers and returns as Service",
          paragraphs: [
            `schema.org has [AccountingService](${SRC.accounting}) for accountancy businesses. It sits under FinancialService, so it is a kind of LocalBusiness (checked in schema-dts 2.1.0 on December 4, 2026). FinancialService has feesAndCommissionsSpecification, which takes a description of fees or the URL of your fee page. Publish the firm as AccountingService, point feesAndCommissionsSpecification to your fee page, and publish retainers, tax returns and inheritance tax work as Service with Offer, so AI gets the same facts as your tables.`,
            `Google says there is no special schema.org markup needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Do not put fees or counts in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress tax firm site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (since 0.9.1 there is no duplicate structured data with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard, choose \"Professional services\" (lawyers, accountants, agencies and trades); this sets the business type to ProfessionalService. In Settings, change \"Business type (schema.org type)\" to AccountingService; it is published as AccountingService.",
            "Enter your name, address, phone number and opening hours exactly as they appear on your Google Business Profile. In the description, give the number of registered accountants, your professional body, your main industries and how you meet, in one or two sentences.",
            "Add retainers (per sales band), year-end accounts, bookkeeping, payroll, tax returns and inheritance tax as Services (up to 20), with name, price, URL and a description that says what is included and what adds to the fee. Services are listed in llms.txt too.",
            "Enter answers to \"Does the monthly fee include bookkeeping?\", \"Can I hire you just for my tax return?\", \"Do you work online nationwide?\" and similar questions as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your fee page.",
            "To group your fee, scope, staff and onboarding pages in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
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
            "How the monthly fee is set (sales bands or similar), and what is included and billed separately, are in a table with tax stated.",
            "There is a yearly total for a common case, and the first-meeting fee is stated.",
            "One-off work shows base fees, what adds to them and deadlines for new work; closed intake periods are not left showing as open.",
            "Work you do not take is listed.",
            "Specialism pages give counts with how and when they were counted, with evidence kept. Clients cannot be identified.",
            "No wording such as \"guaranteed\", \"No.1\" or \"better than other firms\" that may breach advertising rules.",
            "Each accountant's name, registration number and professional body, and the corporation's registered name, match the public register.",
            "Area, meeting methods and when you take new clients are written.",
            "Name, address, phone and hours match your Google Business Profile, and structured data (AccountingService + Service) matches the page. [What is llms.txt](/guide/llms-txt/)",
            "You have checked the advertising wording against your professional body's current rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions prospective clients would ask: \"tax accountant for restaurants in Example City\", \"inheritance tax accountant Example City\", \"online accountant monthly fee including bookkeeping\". Check whether your firm appears and, if it does, whether fees, scope and staff are right. If AI quotes an old fee or work you do not take, find which page caused it and fix that.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a tax firm start with AI search?", a: "Put on your pages how the monthly fee is set and what it includes, fees and deadlines for one-off work such as tax returns, and each accountant's name and registration number. Then publish the same facts in structured data (AccountingService + Service) and llms.txt." },
        { q: "Is it all right to publish our fees?", a: "In Japan the fixed fee scale was abolished from April 1, 2002, and each firm sets its own fees on a reasonable basis. Writing what drives the fee and what it includes, not just a minimum, lets AI answer with conditions. Check the wording against your professional body's advertising rules." },
        { q: "Which schema.org type should a tax firm use?", a: "AccountingService, a FinancialService and so a kind of LocalBusiness. Its feesAndCommissionsSpecification property can point to your fee page. Publish retainers and tax returns as Service with Offer, matching the visible text." },
        { q: "Can we say we are \"experts in inheritance tax\"?", a: "On its own it proves nothing to AI, and in Japan it may risk the rule against misleading advertising. On your inheritance page, describe what you do, who handles it and counts with how and when they were counted. Facts you can prove suit both AI and the rules." },
        { q: "AI is quoting our old fees. What should we do?", a: "Find the pages where old fees remain (old campaigns, blog posts, directory listings) and fix them, or add a date and a link to the current fee page. Make sure structured data and llms.txt show the same figures as the page. It can take time for AI answers to reflect the change." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our firm?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees, scope and registered staff in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your firm's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your retainers, tax return services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
