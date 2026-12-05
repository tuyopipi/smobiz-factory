// Content page (industry): AI search (AEO) for 行政書士 (administrative scrivener,
// "gyoseishoshi") offices. Angle: the facts a business owner or applicant settles
// before contacting an office - the total cost split into the office's fee and
// the government's own fees/taxes (which many office pages blur), what the
// office does and does not do for each permit, how long it takes (office prep vs
// the authority's review), what happens if refused, which work belongs to other
// professions (業際), and registration that can be checked. Separate from
// tax-accountant-office-ai-search, labor-social-security-attorney-ai-search,
// agency-regulated-industry-clients-ai-search (agency side), pricing-page-ai-search,
// person-profile-page-ai-search (linked, not repeated).
//
// Written 2026-12-05 11時 (JST).
//
// Nurevo facts (plugin source, as used in labor-social-security-attorney-ai-search):
// setup wizard "Professional services" (ja: 専門サービス) sets ProfessionalService;
// "Business type (schema.org type)" is free text published as is. Services up to
// 20 (Service + Offer, also in llms.txt). Filter webmcp_canary_llms_txt_lines.
// Free monthly check: three questions to Perplexity from type and area, never the
// name. Pro measurement (beta) on Perplexity. 0.9.1+ coexists with SEO SIMPLE
// PACK / VK All in One Expansion Unit. Prices: Free 0, Standard 3,000 JPY / USD 20,
// Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-05):
// - 総務省 行政書士制度 page: 改正法 令和7年法律第65号 (議員立法) 施行 令和8年1月1日;
//   第1条 使命; 第1条の2 職責 (品位, 公正かつ誠実, デジタル社会の進展を踏まえ…努力義務);
//   第1条の4 特定行政書士 (研修課程修了者) 不服申立て代理; 第19条第1項 業務の制限:
//   「手数料」「コンサルタント料」等いかなる名目によるかを問わず対価を受領して…;
//   第21条: 1年以下の拘禁刑 or 100万円以下の罰金 (+ 法人等にも100万円以下の罰金);
//   第6条 登録: 都道府県の行政書士会を経由して日本行政書士会連合会に.
// - 衆議院 法律案要綱 (衆法 第217回国会 36): 特定行政書士 「作成した」→「作成する
//   ことができる」(新第1条の4第1項第2号); 第19条第1項 「他人の依頼を受けいかなる名目に
//   よるかを問わず報酬を得て」; 両罰規定 (第23条の3); 施行 令和8年1月1日.
// - 日本行政書士会連合会「令和７年度報酬額統計調査の結果」(令和８年１月実施) PDF:
//   amounts include consumption tax, exclude 立替金. 建設業許可申請（法人・新規）知事:
//   平均151,341 最頻値165,000 回答者512 (min 30,000 max 365,000). 古物商許可申請:
//   平均53,688 最頻値55,000 回答者261. (在留資格 rows only read in summary - not used.)
// - 国土交通省 建設業許可 手数料 page: 知事 新規 9万円 (収入証紙 or 現金, 都道府県による);
//   大臣 新規 登録免許税15万円; 更新・追加 5万円.
// - schema-dts 2.1.0 (checked for the labor article the same day): ProfessionalService
//   deprecated note; LegalService "legally-oriented services, advice and
//   representation, e.g. law firms".
// - Google "AI features and your website": no special markup; structured data
//   must match visible text.
// Top articles read 2026-12-05: uravation 司法書士・行政書士 (2026-08-03), uravation
// 士業のAIO (2026-07-20, upd 09-05), GMO AIかんたん集客 中小企業のAIO (2026-09-11, upd
// 11-27), マネーフォワード AIO対策 (2026-08-21), サポート行政書士法人 (2026-08-31, partial);
// Nifty Marketing immigration lawyers (2026-03-31), Texta immigration law (2025-03),
// Best Lawyers schema for law firms (2026-11-24), Contently GEO for legal
// (2026-04-06), Rankings.io GEO for law firms (2025-08-20, upd 2026-03-04). jinrai
// failed (client error); Law Journal Newsletters paywalled (not counted).
// Not stated (not verified): 第10条の2 wording (Act text could not be fetched),
// 申請取次 rules (MOJ page failed), 守秘義務 article, standard processing periods,
// number of registered 行政書士, 行政書士会 advertising rules.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  soumu: "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/gyouseishoshi/index.html",
  youkou: "https://www.shugiin.go.jp/internet/itdb_gian.nsf/html/gian/honbun/youkou/g21705036.htm",
  law: "https://laws.e-gov.go.jp/law/326AC1000000004",
  stats: "https://www.gyosei.or.jp/sites/default/files/1786077606/%E4%BB%A4%E5%92%8C%EF%BC%97%E5%B9%B4%E5%BA%A6%E5%A0%B1%E9%85%AC%E9%A1%8D%E7%B5%B1%E8%A8%88%E8%AA%BF%E6%9F%BB%E3%81%AE%E7%B5%90%E6%9E%9C.pdf",
  mlitFee: "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000086.html",
  googleAiJa: "https://developers.google.com/search/docs/appearance/ai-features?hl=ja",
  googleAiEn: "https://developers.google.com/search/docs/appearance/ai-features",
  professional: "https://schema.org/ProfessionalService",
  legal: "https://schema.org/LegalService",
  uravation: "https://uravation.com/llmo/shiho-gyoseishoshi-llmo-taisaku/",
  uravationShigyo: "https://uravation.com/llmo/shigyo-aio-taisaku/",
  gmo: "https://www.koukoku.jp/service/suketto/marketer/?p=33462",
  mf: "https://biz.moneyforward.com/ai/basic/7039/",
  nifty: "https://niftymarketing.com/ai-seo-for-immigration-lawyers/",
  texta: "https://www.texta.ai/how-to-rank-business-on-ai/professional-services/immigration-law",
  bestLawyers: "https://www.bestlawyers.com/article/schema-markup-for-law-firms/8639",
  contently: "https://contently.com/2026/04/06/geo-for-legal/",
  rankings: "https://rankings.io/blog/geo-for-law-firms/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.jp/#organization",
      "name": "例行政書士事務所（例）",
      "description": "◯◯県◯◯市の行政書士事務所です。所属行政書士2名（うち特定行政書士1名、◯◯県行政書士会）。建設業許可・産業廃棄物収集運搬業許可・古物商許可と、会社設立の書類作成を受けています。面談は事務所かオンライン。登記・税務申告は提携する司法書士・税理士をご紹介します。",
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
      "name": "建設業許可申請（知事・新規・法人）",
      "serviceType": "建設業許可",
      "provider": { "@id": "https://example.jp/#organization" },
      "areaServed": "◯◯県",
      "offers": {
        "@type": "Offer",
        "price": "165000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。このほかに、許可行政庁に納める申請手数料9万円と、証明書の取得費用（実費）がかかります。要件の確認の結果、申請をお勧めしない場合があります。"
      }
    },
    {
      "@type": "Service",
      "name": "古物商許可申請",
      "serviceType": "古物商許可",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "55000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込）。警察署に納める申請手数料と証明書の取得費用は別です。営業所の要件を確認してから受けます。"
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
      "name": "Example Permit & Licensing Office",
      "description": "Licensed permit and application filing office in Example City. Two registered practitioners, one accredited to represent clients in administrative appeals. Construction business licences, waste transport permits and second-hand dealer licences, plus incorporation paperwork. Meetings at the office or online. For company registration and tax returns we refer clients to partner professionals.",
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
      "name": "Construction business licence application (state, new, company)",
      "serviceType": "Construction licence application",
      "provider": { "@id": "https://example.com/#organization" },
      "areaServed": "Example State",
      "offers": {
        "@type": "Offer",
        "price": "1100",
        "priceCurrency": "USD",
        "description": "Our fee. The government application fee and the cost of certificates are paid on top, at cost. After checking eligibility we may advise you not to apply."
      }
    },
    {
      "@type": "Service",
      "name": "Second-hand dealer licence application",
      "serviceType": "Second-hand dealer licence",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "380",
        "priceCurrency": "USD",
        "description": "Our fee. The application fee paid to the police and certificate costs are separate. We check the premises requirements before taking the work."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 許認可ごとの報酬・総額のページを llms.txt の決まった見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 許認可ごとの報酬と総額';
    $lines[] = '';
    $lines[] = '- [建設業許可：報酬・申請手数料・日数・不許可の場合](https://example.jp/kensetsu/)';
    $lines[] = '- [古物商許可：報酬・申請手数料・営業所の要件](https://example.jp/kobutsu/)';
    $lines[] = '- [当事務所で受けない業務と、ご紹介する専門家](https://example.jp/scope/)';
    $lines[] = '- [所属する行政書士と登録番号](https://example.jp/staff/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the per-permit fee pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Fees and totals by permit';
    $lines[] = '';
    $lines[] = '- [Construction licence: our fee, government fee, timing, if refused](https://example.com/construction/)';
    $lines[] = '- [Second-hand dealer licence: fees and premises requirements](https://example.com/secondhand/)';
    $lines[] = '- [Work we do not take, and who we refer you to](https://example.com/scope/)';
    $lines[] = '- [Our registered practitioners](https://example.com/staff/)';
    return $lines;
});`;

export default {
  slug: "administrative-scrivener-office-ai-search",
  targetQueries: [
    "行政書士事務所 AI検索対策",
    "行政書士 LLMO",
    "行政書士 ChatGPT 集客",
    "permit expediter AI search optimization",
    "visa paperwork service ChatGPT visibility",
    "LegalService schema permit filing firm",
  ],
  related: ["tax-accountant-office-ai-search", "labor-social-security-attorney-ai-search", "pricing-page-ai-search", "person-profile-page-ai-search", "agency-regulated-industry-clients-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "行政書士事務所のAI検索対策：報酬と手数料・業務範囲をAIに | Nurevo",
      description: "行政書士事務所のAI検索対策。許認可ごとの報酬と官公署の手数料を分けた総額、日数、不許可のときの扱い、他の士業との業務の境目、登録している行政書士を、AIに正しく読ませる書き方と構造化データ・WordPressの手順。",
      h1: "行政書士事務所のAI検索対策：許認可ごとの報酬と手数料・業務の範囲・担当者をAIに正しく読ませる手順",
      lead: "行政書士事務所のAI検索対策（AEO）でいちばん大事なのは、許認可ごとのページに「事務所の報酬」と「役所に納める手数料・税」を分けて書き、合計でいくらかかるか、どこまで事務所がやり、何日かかり、不許可ならどうなるかを条件つきで書くことです。AIに「建設業許可を行政書士に頼むと全部でいくら？」と聞く人は、報酬だけでなく総額を知りたがっています。報酬と手数料が混ざったページや、「◯万円〜」だけのページでは、AIは総額を取り違えます。同じ事実を構造化データとllms.txtにも出すと、AIが事務所の事実を読み違えにくくなります。",
      intro: [
        "作成日：2026年12月5日（JST）。行政書士法の改正（2026年1月1日施行）、日本行政書士会連合会の報酬額統計、国土交通省の手数料のページ、本文で取り上げた上位記事は、リンク先で2026年12月5日に確認しました。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事務所の事実を正しく読める状態をつくるもので、AIの回答に必ず表示される・順位が上がることを保証するものではありません。また、この記事は法律の助言ではありません。広告の書き方は、所属する行政書士会の会則・規程で必ず確かめてください。",
      ],
      sections: [
        {
          heading: "行政書士を探す人がAIに聞くこと：依頼の前に決める6つの事実",
          paragraphs: [
            "行政書士への依頼は、税理士や社労士のような毎月の顧問より、「この許可を1回取りたい」というスポットの依頼が中心です。そのため、AIへの質問は最初から具体的です。「◯◯市で建設業許可に強い行政書士は？」「古物商許可を頼むと全部でいくら？」「自分でやるのと何が違う？」。質問の型と、AIが答えるのに必要な事実を並べると次のとおりです。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["総額", "「建設業許可を行政書士に頼むと、手数料も含めて全部でいくら？」", "事務所の報酬（税込）、役所に納める手数料・税、証明書などの実費、それぞれの金額"],
              ["取れるかどうか", "「経営経験が◯年でも建設業許可は取れる？」", "要件の確認の進め方、確認の料金、申請を勧めない場合があるか"],
              ["日数", "「飲食店の営業許可は何日で取れる？」", "事務所の準備の日数と、役所の審査の日数を分けた目安、急ぎの対応"],
              ["事務所がやる範囲", "「書類集めもやってもらえる？役所に行く必要は？」", "事務所がやること・依頼者が用意するもの、提出の代理、立ち会いの要否"],
              ["他の士業との境目", "「会社設立の登記も行政書士に頼める？」", "受けない業務（登記・税務申告など）と、紹介する専門家"],
              ["誰が担当するか", "「この事務所の行政書士は登録している？」", "所属行政書士の氏名・登録番号・所属行政書士会、特定行政書士かどうか"],
            ],
            caption: "質問の例は、この記事の説明のための例です。実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の解説記事に足りないこと",
          paragraphs: [
            `2026年12月5日に、「行政書士事務所 AI検索対策」「行政書士 LLMO」「immigration lawyer AI search」「law firm GEO」などで上位の記事を日本語と英語で12本選び、10本を読みました（1本は取得できず、1本は有料のため本文を読めていません）。日本語でいちばん近い[uravationの司法書士・行政書士の記事](${SRC.uravation})（2026年8月3日）は、報酬と実費を分ける、「自分でできますか」に答えるページを作る、業際と断定を書かない、という考え方がよくまとまっています。ただ、報酬の文例や数字の根拠、構造化データのコード、WordPressの手順、2026年1月の行政書士法の改正への言及はありません。[同じサイトの士業のAIO対策](${SRC.uravationShigyo})（2026年9月5日更新）も、料金を表にすることは勧めていますが、金額は仮置きです。[GMO AIかんたん集客](${SRC.gmo})（2026年11月27日更新）と[マネーフォワード](${SRC.mf})（2026年8月21日）は中小企業全般のAIO対策で、測り方の章はあるものの、士業の報酬や法令には触れていません。`,
            `英語では、[Best Lawyers の法律事務所の構造化データの記事](${SRC.bestLawyers})（2026年11月24日）が LegalService の JSON-LD の例と検証の方法を具体的に書いていますが、料金の書き方とWordPressの手順はありません。[Nifty Marketing](${SRC.nifty})（2026年3月31日）・[Contently](${SRC.contently})（2026年4月6日）・[Rankings.io](${SRC.rankings})（2026年3月4日更新）は、ページの書き直しやFAQを勧める一般論で、料金・資格の照合・測り方の具体的な方法はありません。[Texta](${SRC.texta})は2025年3月の更新で、レビューの件数の目安に出典がありません。この記事では、報酬と手数料を分けた総額の表（国土交通省の手数料と、日本行政書士会連合会の統計の読み方つき）、許認可ごとのページの項目、2026年1月施行の改正を踏まえた業務の範囲の書き方、構造化データのJSON-LD、WordPressの手順、確かめ方を足しました。`,
          ],
        },
        {
          heading: "報酬：「事務所の報酬」と「役所に納めるお金」を分けて、総額を書く",
          paragraphs: [
            `行政書士の依頼で依頼者が払うお金は、事務所の報酬と、役所に納める手数料・税、証明書の取得などの実費に分かれます。たとえば建設業許可の新規申請では、都道府県知事の許可なら申請手数料9万円（都道府県の収入証紙か現金で納めることが多い）、国土交通大臣の許可なら登録免許税15万円を、事務所の報酬とは別に納めます（[国土交通省：建設業の許可の手数料](${SRC.mlitFee})）。ページに「建設業許可 16.5万円」とだけ書くと、AIは「行政書士に16.5万円払えば許可が取れる」と答えかねません。`,
            `日本行政書士会連合会は、会員への調査をもとに[報酬額の統計](${SRC.stats})を公表しています。令和7年度の調査（2026年1月実施）では、建設業許可申請（法人・新規・知事）の報酬の平均は151,341円、最も多かった金額は165,000円（回答者512人）、古物商許可申請は平均53,688円、最も多かった金額は55,000円（回答者261人）でした。統計の金額は消費税を含み、立替金を含みません。つまり、役所に納める手数料はこの金額の外です。統計は事務所の報酬を決めるものではなく、ページには自分の事務所の金額と、その中に何が含まれるかを書きます。`,
          ],
          table: {
            head: ["項目", "書くこと", "書き方の例（建設業許可・知事・新規・法人）"],
            rows: [
              ["事務所の報酬", "税込の金額と、含まれる作業", "165,000円（税込）。要件の確認、書類の作成、役所への提出、補正の対応を含む"],
              ["役所に納めるお金", "種類・金額・納め方", "申請手数料90,000円（◯◯県の収入証紙）。報酬とは別に、依頼者の負担"],
              ["実費", "証明書・郵送・交通費など", "登記事項証明書・納税証明書などの取得費用は実費。概算◯円"],
              ["総額の例", "よくある条件の合計", "報酬165,000円＋手数料90,000円＋実費◯円＝約◯円"],
              ["追加の料金", "追加になる条件", "経営経験の証明に過去の書類の取り寄せが多い場合は◯円を加算（事前にお見積り）"],
              ["不許可・取下げ", "許可されなかったときの報酬", "要件の確認のあと申請して不許可になった場合、報酬の◯％をお返しします／お返ししません"],
            ],
            caption: "事務所の報酬・実費・加算・返金の条件は書き方の例です。相場を示すものではありません。手数料の金額は申請先と時点で変わるため、公式の案内で確かめてください。",
          },
          after: [
            `統計の平均を「相場」として自分のページに書き写すのは避けます。平均は事務所ごとの作業の範囲の違いをならした数字で、AIがその数字を事務所の料金と取り違えるおそれがあります。料金ページの書き方の全体は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)にまとめています。`,
          ],
        },
        {
          heading: "許認可ごとのページ：要件・日数・依頼者が用意するもの",
          paragraphs: [
            "行政書士の事務所は扱う許認可が多く、トップページに「建設業・産廃・古物・飲食・在留資格・会社設立…」と並べただけでは、AIはどの許認可でどこまでできるかを答えられません。よく受ける許認可は1つずつページを分け、次の項目を書きます。",
          ],
          list: [
            "要件の確認：何を確かめるか（経営経験・専任の技術者・営業所・資金など）と、確認だけの料金。確認の結果、申請を勧めない場合があること。",
            "日数：事務所が書類をそろえるまでの目安と、役所の審査の目安を分けて書きます。役所の審査の日数は申請先が公表している目安を出典つきで書き、「最短◯日」のような事務所の都合の言い方は避けます。",
            "依頼者が用意するもの：本人でないと取れない書類、押印、面談の回数。役所に依頼者が行く必要があるかどうか。",
            "提出の方法：紙・電子申請のどちらで出すか、提出の代理をするか。",
            "許可のあと：更新の時期、変更の届出、毎年の報告など、許可を取ったあとに続く手続きと、その報酬。",
            "対応する地域：申請先の役所の範囲（どの都道府県まで受けるか）と、オンラインでの対応。",
          ],
          after: [
            "在留資格の申請を扱う事務所では、出入国在留管理庁への申請の取次ぎの届出をしているかどうか、本人や会社が用意するもの、結果が出るまでの間に依頼者がすることも書きます。取次ぎの条件は出入国在留管理庁の案内で確かめてから書いてください。",
          ],
        },
        {
          heading: "業務の範囲：2026年1月の改正を踏まえて、できること・しないことを書く",
          paragraphs: [
            `行政書士法の一部を改正する法律（令和7年法律第65号）が2026年1月1日に施行されました。総務省によると、主な内容は、行政書士の使命と職責（第1条・第1条の2。職責には、デジタル社会の進展を踏まえた業務の改善・進歩への努力も含まれます）、特定行政書士が代理できる不服申立ての範囲を、行政書士が「作成した」書類から「作成することができる」書類に関する許認可等に広げたこと（第1条の4）、業務の制限（第19条第1項）の趣旨の明確化、両罰規定の整備です（[総務省：行政書士制度](${SRC.soumu})、[衆議院：法律案要綱](${SRC.youkou})）。`,
            "第19条第1項の改正では、行政書士または行政書士法人でない者が、他人の依頼を受け「いかなる名目によるかを問わず報酬を得て」業務を行うことが禁じられることがはっきりしました。総務省は、「手数料」や「コンサルタント料」などの名目でも対価を受け取って官公署に提出する書類を作れば違反になりうる、と説明しています。違反は1年以下の拘禁刑または100万円以下の罰金で、法人などにも100万円以下の罰金がありえます（第21条など、総務省のページ）。",
            "AIは「書類作成込みのコンサルティング」のようなサービスと行政書士の業務を区別せずに答えることがあります。事務所のページには、登録している行政書士が書類を作成・提出すること、特定行政書士がいるなら不服申立ての代理を受けるかどうか、そして受けない業務を書きます。たとえば、会社の登記は司法書士、税務申告は税理士、労働保険・社会保険の手続きは社労士、争いになっている事案は弁護士の業務になるため、「設立の書類（定款）は当事務所、登記は提携する司法書士」のように、誰が何をするかを分けて書きます。",
          ],
          table: {
            head: ["避けたい書き方", "AIにも法令にも向いた書き方"],
            rows: [
              ["「許可取得率100％」", "「2026年に当事務所が申請した建設業許可◯件のうち◯件が許可（2026年11月時点）」（数え方と時点つき、根拠を残す）"],
              ["「不許可なら全額返金」とだけ書く", "「要件の確認のあと申請して不許可になった場合は、報酬の◯％をお返しします。役所の手数料は戻りません」"],
              ["「会社設立ワンストップ」", "「定款の作成は当事務所、設立の登記は提携する司法書士、税務の届出は提携する税理士が担当します」"],
              ["「最短即日で許可」", "「書類がそろってから申請までは当事務所で◯営業日。審査の日数は申請先の目安（◯日程度）によります」"],
            ],
            caption: "書き換えの例です。件数・率・日数は例で、所属する行政書士会の規程に合っているかはご自身で確かめてください。",
          },
        },
        {
          heading: "担当する行政書士：登録していることを、照合できる形で書く",
          paragraphs: [
            `行政書士になるには、都道府県の行政書士会を経由して日本行政書士会連合会に登録を受ける必要があります（第6条、[総務省：行政書士制度](${SRC.soumu})、[行政書士法](${SRC.law})）。AIや依頼者が照合できるように、所属する行政書士の氏名・登録番号・所属する行政書士会、特定行政書士かどうか、行政書士法人なら正式な名称を書きます。補助者やスタッフが書類の準備を手伝う場合は、行政書士の役割と分けて書きます。`,
            "得意な許認可は、扱った件数を書くなら数え方と時点を添え、依頼者が特定される事例は書きません。一人ひとりのプロフィールページの作り方は[人物紹介ページのAI検索対策](/guide/person-profile-page-ai-search/)にまとめています。",
          ],
        },
        {
          heading: "構造化データ：LegalService と、許認可ごとの Service",
          paragraphs: [
            `schema.orgには、行政書士事務所にぴったり合う型はありません。[LegalService](${SRC.legal}) は「法律に関するサービス・助言・代理」の事業、[ProfessionalService](${SRC.professional}) は「専門的なサービスの提供者」とされ、ProfessionalService には、Service と混同されやすいことから地域の事業の型としては非推奨になった、という注記があります（schema-dts 2.1.0 で確認）。どちらでも意味は伝わります。大事なのは中身で、事務所を LegalService（または ProfessionalService・LocalBusiness）で出し、許認可ごとの業務を Service と Offer で出して、本文の表と同じ事実を渡します。`,
            "Offer の price には事務所の報酬だけを入れ、役所の手数料と実費は description に「別」と書きます。手数料を足した総額を price に入れると、報酬なのか総額なのかがAIにも依頼者にもわからなくなります。",
            `Googleは、AIによる概要やAIモードに表示されるための特別な構造化データはないとしたうえで、構造化データをページに表示されるテキストと一致させるよう求めています（[Google：AI機能とウェブサイト](${SRC.googleAiJa})）。本文にない金額や根拠のない件数を、構造化データだけに書かないようにします。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの行政書士事務所のサイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」（士業、会計事務所、代理店、工事・修理業）を選びます。業種は ProfessionalService になります。LegalService にしたい場合は、設定画面の「業種（schema.org型）」の欄を書き換えると、その型で出ます。",
            "名前・住所・電話番号・営業時間を、Googleビジネスプロフィールと同じ表記で入れます。説明には、所属行政書士の人数と所属行政書士会、特定行政書士の有無、主に扱う許認可、受けない業務と紹介先を1〜2文で書きます。",
            "よく受ける許認可を「サービス」に登録します（最大20件）。名前・価格（事務所の報酬）・URL・説明を入れ、説明に役所の手数料と実費が別であること、加算の条件、不許可のときの扱いを書きます。サービスはllms.txtにも載ります。",
            "「役所の手数料は報酬に含まれますか」「自分で役所に行く必要はありますか」「不許可のとき報酬はどうなりますか」「登記もお願いできますか」などの答えをよくある質問に入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を許認可ごとのページに置きます。",
            "許認可ごとのページ・受けない業務・所属行政書士のページを llms.txt にまとめたい場合は、下の webmcp_canary_llms_txt_lines フィルターで見出しを足します。",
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
            "許認可ごとのページで、事務所の報酬（税込）と、役所に納める手数料・税、実費が分けて書かれている。",
            "よくある条件の総額の例と、追加の料金がかかる条件がある。",
            "要件の確認の進め方と料金、申請を勧めない場合があることが書かれている。",
            "日数は、事務所の準備と役所の審査を分け、審査の目安には出典がある。",
            "不許可・取下げのときの報酬の扱いと、役所の手数料が戻らないことが書かれている。",
            "「取得率100％」「最短即日」のような根拠のない表現がない。件数を書くなら数え方と時点がある。",
            "受けない業務（登記・税務申告・労働社会保険の手続き・争いのある事案など）と、紹介先が書かれている。",
            "所属行政書士の氏名・登録番号・所属行政書士会、特定行政書士かどうか、法人の正式名称が書かれ、補助者の役割と分けてある。",
            "名前・住所・電話番号・営業時間がGoogleビジネスプロフィールと同じで、構造化データ（LegalService＋Service）が本文と同じ内容。Offer の price は報酬だけ。[llms.txtとは](/guide/llms-txt/)",
            "広告の書き方について、所属する行政書士会の最新の会則・規程で確かめた。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "整えたあとは、依頼者が聞きそうな質問をAIに投げます。「◯◯市 建設業許可 行政書士 費用」「古物商許可 行政書士 全部でいくら ◯◯県」「◯◯市 行政書士 会社設立 登記も」のような、許認可・地域・条件を組み合わせた質問で事務所の名前が出るか、出たときに報酬と手数料を分けて答えているか、受けない業務を受けると答えていないかを見ます。報酬と手数料を足し間違えていたり、古い金額を答えていたりしたら、どのページの書き方が原因かを探して直します。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめ、結果を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、回答に名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるもので、すべての回答を見ているわけではありません。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。ほかの士業は[税理士事務所](/guide/tax-accountant-office-ai-search/)・[社労士事務所](/guide/labor-social-security-attorney-ai-search/)の記事も参考になります。",
          ],
        },
      ],
      faqs: [
        { q: "行政書士事務所のAI検索対策は、何から始めればいいですか？", a: "よく受ける許認可から1つずつページを作り、事務所の報酬（税込）と役所に納める手数料・実費を分けて書き、総額の例、日数、不許可のときの扱いを書きます。そのあと、同じ事実を構造化データ（LegalService＋Service）とllms.txtに出します。" },
        { q: "料金に役所の手数料を含めて書くべきですか？", a: "分けて書き、そのうえで合計の例を出すのがわかりやすい形です。日本行政書士会連合会の報酬額の統計も、消費税を含み立替金を含まない金額です。報酬と手数料が混ざると、AIが総額を取り違えます。" },
        { q: "日本行政書士会連合会の統計の平均を、相場として載せてもいいですか？", a: "統計は出典つきで紹介できますが、自分の事務所の料金の代わりにはなりません。平均は作業の範囲の違う事務所をならした数字なので、ページには自分の金額と、その中に何が含まれるかを書きます。" },
        { q: "2026年1月の行政書士法の改正で、何が変わりましたか？", a: "総務省によると、使命と職責の規定、特定行政書士が代理できる不服申立ての範囲の拡大、業務の制限（第19条第1項）の趣旨の明確化（いかなる名目でも報酬を得て書類作成などをすることを禁止）、両罰規定の整備です。施行は2026年1月1日です。" },
        { q: "構造化データの型は何にすればいいですか？", a: "行政書士にぴったりの型はありません。LegalService か ProfessionalService、または LocalBusiness で事務所を出し、許認可ごとの業務を Service と Offer で出します。Offer の price には事務所の報酬だけを入れ、手数料は説明に別と書きます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも、表示や順位は保証できません。できるのは、報酬と手数料・業務の範囲・担当する行政書士をAIが読める形で出し、出ているか・正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで許認可ごとのサービスと、よくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleおよびGeminiはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Permit Filing Firms: Fees, Scope, Staff | Nurevo",
      description: "AEO for permit and licensing filing firms: split your fee from government fees, show totals, timing, refusal terms and registered staff so AI answers correctly.",
      h1: "AI search for permit and licensing filing firms: getting AI to read your fees, government fees, scope and registered staff correctly",
      lead: "AI search optimization (AEO) for a firm that prepares and files permit and licence applications comes down to one habit: on each permit's page, separate your own fee from the fees and taxes paid to the government, then state the total, what you do, how long it takes and what happens if the application is refused. People who ask an AI \"How much does it cost in total to have a firm get a construction licence?\" want the total, not just your fee. A page that mixes the two, or shows only \"from X\", leads AI to get the total wrong. Publish the same facts in structured data and llms.txt and AI is less likely to misread them.",
      intro: [
        "Written December 5, 2026 (JST). Nurevo is based in Japan, so the examples use Japan's licensed administrative scriveners (gyoseishoshi), who prepare and file permit and licence applications for businesses and individuals, and the law that governs them, amended from January 1, 2026. The amendment, the national federation's fee survey, the Ministry of Land, Infrastructure, Transport and Tourism's fee page and the top-ranking articles cited here were checked on December 5, 2026. The page structure applies to permit expediters, licensing consultants and visa paperwork services anywhere; check your own jurisdiction's rules.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that an AI will mention you or rank you anywhere. This guide is not legal advice.",
      ],
      sections: [
        {
          heading: "What applicants ask AI before hiring a filing firm: six facts",
          paragraphs: [
            "Unlike tax or HR retainers, permit work is mostly one-off: \"I need this licence once.\" So questions to AI are specific from the start: \"Which firm in Example City is good with construction licences?\", \"What does a second-hand dealer licence cost in total?\", \"What is the difference if I do it myself?\". Here are the question types and the facts AI needs to answer them.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Total cost", "\"How much is a construction licence in total, including government fees, if I use a firm?\"", "Your fee, the government fee or tax, certificates and other costs, each with an amount"],
              ["Eligibility", "\"Can I get a construction licence with X years of management experience?\"", "How you check eligibility, what the check costs, whether you may advise against applying"],
              ["Timing", "\"How long does a restaurant permit take?\"", "Your preparation time and the authority's review time, stated separately; rush options"],
              ["What you do", "\"Will you collect the documents? Do I need to go to the office?\"", "What you do, what the client must provide, whether you file on their behalf, whether they must attend"],
              ["Other professions", "\"Can the same firm register my company too?\"", "Work you do not take (registration, tax returns) and who you refer to"],
              ["Who does the work", "\"Is this firm's practitioner registered?\"", "Names, registration numbers and association of practitioners; any extra accreditation"],
            ],
            caption: "The example questions illustrate this guide. We did not measure how often they are asked.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `On December 5, 2026 we picked 12 top-ranking Japanese and English articles for searches such as "gyoseishoshi AI search", "immigration lawyer AI search" and "law firm GEO", and read 10 (one could not be fetched, one is paywalled). The closest Japanese article, [Uravation's guide for judicial and administrative scriveners](${SRC.uravation}) (August 3, 2026), is good on separating fees from costs, answering \"Can I do it myself?\" and staying within professional boundaries. But it has no fee wording with a basis for the numbers, no structured data code, no WordPress steps and no mention of the January 2026 amendment. [Its professional-firm AIO guide](${SRC.uravationShigyo}) (updated September 5, 2026) recommends fee tables but uses placeholder amounts. [GMO's small-business AIO guide](${SRC.gmo}) (updated November 27, 2026) and [Money Forward's](${SRC.mf}) (August 21, 2026) cover measurement but not professional fees or law.`,
            `In English, [Best Lawyers on schema for law firms](${SRC.bestLawyers}) (November 24, 2026) gives a LegalService JSON-LD example and validation steps, but nothing on fee wording or WordPress. [Nifty Marketing](${SRC.nifty}) (March 31, 2026), [Contently](${SRC.contently}) (April 6, 2026) and [Rankings.io](${SRC.rankings}) (updated March 4, 2026) recommend rewriting pages and adding FAQs, with no concrete method for fees, credential checks or measurement. [Texta](${SRC.texta}) was last updated in March 2025 and gives review-count targets without a source. This guide adds a fee-versus-government-fee total table (with an official fee page and how to read the federation's survey), the items for each permit page, scope wording that reflects the 2026 amendment, JSON-LD, WordPress steps and a way to check the results.`,
          ],
        },
        {
          heading: "Fees: separate your fee from what is paid to the government, and show the total",
          paragraphs: [
            `What a client pays splits into your fee, the government's fees or taxes, and costs such as certificates. For a new construction business licence in Japan, for example, a prefectural licence carries an application fee of 90,000 yen (often paid with prefectural revenue stamps or cash), and a national licence a registration and licence tax of 150,000 yen, both on top of the firm's fee ([MLIT: construction licence fees](${SRC.mlitFee}), in Japanese). A page that says only \"Construction licence: 165,000 yen\" invites AI to answer \"Pay the firm 165,000 yen and you get the licence\".`,
            `Japan's national federation of gyoseishoshi publishes [a survey of members' fees](${SRC.stats}) (in Japanese). In the fiscal 2025 survey (run in January 2026), the average fee for a new prefectural construction licence for a company was 151,341 yen and the most common amount 165,000 yen (512 respondents); for a second-hand dealer licence, the average was 53,688 yen and the most common 55,000 yen (261 respondents). The amounts include consumption tax and exclude disbursements, so government fees are outside them. A survey does not set your fee: on your page, state your own amount and what it covers.`,
          ],
          table: {
            head: ["Item", "What to write", "Example wording (construction licence, new, company)"],
            rows: [
              ["Your fee", "Amount and what it covers", "$1,100. Includes the eligibility check, preparing documents, filing and handling corrections"],
              ["Government fee", "Type, amount and how it is paid", "Application fee paid to the state, on top of our fee, paid by the client"],
              ["Costs", "Certificates, postage, travel", "Company and tax certificates at cost, about $X"],
              ["Total example", "A total for a common case", "Our fee + government fee + costs = about $X"],
              ["Extra charges", "When the price goes up", "Plus $X if proving management experience needs many past records (quoted first)"],
              ["Refused or withdrawn", "What you charge if it fails", "If we apply after the eligibility check and it is refused, we refund X% of our fee / no refund"],
            ],
            caption: "Fees, costs, extras and refund terms are example wording, not market rates. Government fees vary by authority and over time; check the official page.",
          },
          after: [
            `Avoid copying a survey average onto your page as \"the going rate\". An average smooths over firms that do different amounts of work, and AI may mistake it for your price. For fee pages in general, see [AI search for pricing pages](/guide/pricing-page-ai-search/).`,
          ],
        },
        {
          heading: "One page per permit: requirements, timing, what the client provides",
          paragraphs: [
            "Filing firms handle many permit types, and a home page that lists \"construction, waste, second-hand, restaurant, visas, incorporation…\" does not tell AI how far you go with each. Give each permit you often handle its own page with these items.",
          ],
          list: [
            "Eligibility check: what you check (management experience, qualified staff, premises, funds) and what a check alone costs; that you may advise against applying.",
            "Timing: your preparation time and the authority's review time, separately. Cite the authority's published estimate for the review, and avoid \"as fast as same day\".",
            "What the client provides: documents only they can obtain, seals or signatures, how many meetings, and whether they must visit the authority.",
            "How it is filed: on paper or online, and whether you file on their behalf.",
            "After approval: renewal dates, change notifications, annual reports, and your fee for them.",
            "Area: which authorities you file with, and whether you work online.",
          ],
          after: [
            "If you handle visa or residence status applications, say whether you are registered to submit applications on clients' behalf, what the person or employer must provide, and what they need to do while waiting. Check the conditions with the immigration authority before you write them.",
          ],
        },
        {
          heading: "Scope: what you do and what you do not, after the 2026 amendment",
          paragraphs: [
            `In Japan, an amendment to the Administrative Scrivener Act (Act No. 65 of 2025) took effect on January 1, 2026. According to the Ministry of Internal Affairs and Communications, it added a mission and duties clause (Articles 1 and 1-2; the duties include working to improve practice in light of digitalization), widened the administrative appeals a specified gyoseishoshi may handle from permits involving documents the gyoseishoshi \"prepared\" to those involving documents a gyoseishoshi \"may prepare\" (Article 1-4), clarified the purpose of the restriction on practice (Article 19(1)) and added penalties for organizations ([MIC: the gyoseishoshi system](${SRC.soumu}); [House of Representatives bill outline](${SRC.youkou}), both in Japanese).`,
            "The revised Article 19(1) makes clear that anyone who is not a gyoseishoshi or gyoseishoshi corporation may not do this work for others \"for remuneration under any name\". The Ministry explains that receiving payment labelled as a \"fee\" or \"consulting fee\" for preparing documents for submission to government offices can be a violation. Penalties are up to one year's imprisonment or a fine of up to 1 million yen, with fines of up to 1 million yen for organizations too (Article 21 and others, per the Ministry's page).",
            "AI may answer without distinguishing \"consulting with paperwork included\" from licensed filing work. On your pages, say that registered practitioners prepare and file the documents, whether a specified practitioner takes administrative appeals, and what you do not take. In Japan, company registration is judicial scriveners' work, tax returns are tax accountants', labour and social insurance filings are sharoushi's, and disputes are lawyers'. So write who does what: \"We draft the articles of incorporation; a partner judicial scrivener handles registration.\"",
          ],
          table: {
            head: ["Wording to avoid", "Wording that suits AI and the law"],
            rows: [
              ["\"100% approval rate\"", "\"Of the X construction licence applications we filed in 2026, Y were approved (as of November 2026)\" (with how and when counted, and evidence kept)"],
              ["\"Full refund if refused\" with nothing else", "\"If we apply after the eligibility check and it is refused, we refund X% of our fee. Government fees are not refunded\""],
              ["\"One-stop incorporation\"", "\"We draft the articles; a partner judicial scrivener registers the company; a partner tax accountant files tax notifications\""],
              ["\"Licence as fast as same day\"", "\"X business days from complete documents to filing. Review time depends on the authority (about X days)\""],
            ],
            caption: "Example rewrites. Counts, rates and days are examples; check them against your professional body's rules.",
          },
        },
        {
          heading: "Who does the work: make registration verifiable",
          paragraphs: [
            `To practise as a gyoseishoshi you must register with the Japan Federation of Gyoseishoshi Associations through your prefectural association (Article 6; [MIC](${SRC.soumu}); [the Act on e-Gov](${SRC.law}), in Japanese). So that AI and clients can check, list each practitioner's name, registration number and association, whether they are a specified gyoseishoshi, and the firm's legal name if it is a corporation. If assistants help prepare documents, describe their role separately.`,
            "If you give case counts for permits you know well, say how and when they were counted, and never publish cases that identify a client. For individual profile pages, see [AI search for person profile pages](/guide/person-profile-page-ai-search/).",
          ],
        },
        {
          heading: "Structured data: LegalService, plus each permit as a Service",
          paragraphs: [
            `schema.org has no type made for permit filing firms. [LegalService](${SRC.legal}) describes \"legally-oriented services, advice and representation\", and [ProfessionalService](${SRC.professional}) is a \"provider of professional services\", with a note that it was deprecated as a local business type because it was confused with Service (checked in schema-dts 2.1.0). Either conveys the meaning; what matters is the content. Publish the firm as LegalService (or ProfessionalService, or LocalBusiness), and each permit as a Service with an Offer, matching the tables on the page.`,
            "Put only your own fee in the Offer price, and say in the description that government fees and costs are extra. If you put the total in price, neither AI nor clients can tell whether it is your fee or the total.",
            `Google says there is no special structured data needed to appear in AI Overviews or AI Mode, and asks that structured data match the visible text ([Google: AI features and your website](${SRC.googleAiEn})). Do not put amounts or counts in structured data that are not on the page.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress filing firm site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService, change the \"Business type (schema.org type)\" field in the settings; it is published as entered.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, say in one or two sentences how many registered practitioners you have and their association, whether one is a specified practitioner, the permits you mainly handle, and what you refer elsewhere.",
            "Add the permits you often handle as Services (up to 20), with name, price (your fee), URL and a description saying government fees and costs are extra, when extra charges apply and what happens if refused. Services also appear in llms.txt.",
            "Add answers to questions such as \"Is the government fee included?\", \"Do I need to visit the office?\", \"What do I pay if it is refused?\" and \"Can you register the company too?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on each permit page.",
            "To group the permit pages, the scope page and the staff page in llms.txt, add a heading with the webmcp_canary_llms_txt_lines filter below.",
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
            "Each permit page shows your fee, the government fee or tax and other costs separately.",
            "There is a total for a common case and a list of what triggers extra charges.",
            "How you check eligibility, what it costs and that you may advise against applying are stated.",
            "Timing separates your preparation from the authority's review, with a source for the review estimate.",
            "What you charge if the application is refused or withdrawn, and that government fees are not refunded, are stated.",
            "No unsupported claims such as \"100% approval\" or \"same day\". Any counts say how and when they were counted.",
            "Work you do not take (registration, tax returns, labour and social insurance filings, disputes) and who you refer to are stated.",
            "Practitioners' names, registration numbers, associations and accreditations, and the firm's legal name, are listed, with assistants' roles kept separate.",
            "Name, address, phone and hours match your Google Business Profile, and the structured data (LegalService + Service) matches the page, with only your fee in Offer price. [What is llms.txt](/guide/llms-txt/)",
            "You have checked the wording against your professional body's current rules.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Once the pages are in place, ask AI the questions applicants would ask: \"construction licence filing firm Example City cost\", \"second-hand dealer licence total cost with a firm\", \"incorporation firm Example City registration included\". Check whether your firm appears and, if it does, whether AI keeps your fee and the government fee apart and does not say you take work you refer elsewhere. If it adds them up wrongly or quotes an old amount, find which page caused it and fix that.",
            "AI answers change from one run to the next, so repeat the same questions over time and keep a record. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both sample a slice of answers; neither sees every answer. See [how to measure AI visibility](/guide/measure-ai-visibility/), and for other professions, [tax accountants](/guide/tax-accountant-office-ai-search/) and [HR and payroll firms](/guide/labor-social-security-attorney-ai-search/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a permit filing firm start with AI search?", a: "Build one page per permit you often handle, showing your fee and the government fees and costs separately, a total for a common case, timing and what happens if refused. Then publish the same facts in structured data (LegalService + Service) and llms.txt." },
        { q: "Should our price include the government fee?", a: "Show them separately, then give a total for a common case. Even Japan's national fee survey reports fees including consumption tax but excluding disbursements. If your fee and government fees are mixed, AI gets the total wrong." },
        { q: "Can we quote a national fee survey's average as the going rate?", a: "You can cite it with a source, but it is not a substitute for your own price. An average smooths over firms doing different amounts of work, so state your own amount and what it covers." },
        { q: "What changed in Japan's Administrative Scrivener Act in January 2026?", a: "According to the Ministry of Internal Affairs and Communications: a mission and duties clause, wider administrative appeal work for specified gyoseishoshi, a clarified Article 19(1) (no one else may do the work for remuneration under any name) and penalties for organizations. It took effect on January 1, 2026." },
        { q: "Which schema.org type should a filing firm use?", a: "There is no exact type. Use LegalService, ProfessionalService or LocalBusiness for the firm, and Service with Offer for each permit. Put only your fee in the Offer price and say in the description that government fees are extra." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our firm?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your fees, government fees, scope and registered practitioners in a form AI can read, and keep checking whether you appear and whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your firm's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your permit services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google and Gemini of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
