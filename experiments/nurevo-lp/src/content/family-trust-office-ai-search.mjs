// Content page (industry): AI search (AEO) for offices that take enquiries about
// 家族信託・民事信託 (ja) and living trusts / estate planning (en).
// Angle: what the office CANNOT decide (the bank's trust account, loans, tax
// rates with an end date, care decisions) must be written next to what it does.
// Separate from judicial-scrivener-office-ai-search (相続登記),
// adult-guardianship-office-ai-search (成年後見, unmerged #274),
// lifetime-support-guarantor-service-ai-search (身元保証).
//
// Written 2026-12-17 11時 (JST).
//
// Nurevo facts: as in judicial-scrivener-office-ai-search (readme 0.9.2 and the
// setup wizard: "Professional services" sets ProfessionalService; the type field
// is free text; Services up to 20; webmcp_canary_llms_txt_lines; free monthly
// check with three questions on Perplexity; Pro measurement on Perplexity).
//
// Outside facts, read 2026-12-17:
// - 日司連「民事信託支援業務の執務ガイドライン」(2024-11): 信託 is not a 身上保護
//   system; compare 法定後見・任意後見・財産管理等委任・遺言・死後事務委任・生前贈与;
//   公正証書 recommended; ask the bank beforehand, banks often want 公正証書 and a
//   review of the draft; 司法書士 cannot be trustee (信託業法3条); 遺留分 must be
//   explained; estimate of costs; tax specialist; work does not end at signing.
// - 東京地判 2021-09-17: lawyer's commentary (Gold Online, 2025-08-02: about 1.7M
//   yen, 司法書士) and 杉山苑子 (2025-02-20, on 信託協会's site). Not the judgment.
// - 公証人手数料令 22条の2 (in force 2025-10-01): +13,000 yen for a trust deed,
//   not when the trust property exceeds 100M yen. Read verbatim on sn-hoki.co.jp.
// - 信託の計算書: trustee, by 31 January (NTA 23100054).
// - Land trust registration 0.3% until 2029-03-31 (base 0.4%): secondary pages
//   only (takasho-bysell 2026-11-29, itami110ban 2026-03-09). The NTA and 法務局
//   pages could not be opened. The article says so.
// - 三井住友信託銀行 slides dated 2019-08-01 in MHLW 000651514.pdf.
// - US: AG pages of CA, WA, MN, MI; California RPC 7.1 and 7.4.
// Not stated (not verified): market rates, the 3万円 exemption for 信託の計算書,
// the notary fee table, the 2026 US estate tax exemption (IRS page not opened),
// Google's AI features page (not opened today).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  guideline: "https://www.shiho-shoshi.or.jp/c4b8ab40b728505734ac88e3806935efd5a21761.pdf",
  gold: "https://gentosha-go.com/articles/-/70504?page=3",
  sugiyama: "https://shintaku-kyokai.or.jp/archives/021/202503/20250220.pdf",
  notaryOrder: "https://www.sn-hoki.co.jp/data/pickup_hourei/onct/KOUSHOUNINTESURYOU-REI20250718-263-1.html",
  trustReport: "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hotei/23100054.htm",
  takasho: "https://www.takasho-bysell.net/blog/entry-728783/",
  itami: "https://itami110ban.com/4397/",
  smtb2019: "https://www.mhlw.go.jp/content/12200000/000651514.pdf",
  sbiCost: "https://go.sbisec.co.jp/consult/inheritance_column/column_detail_9614.html",
  daylight: "https://www.daylight-law.jp/inheritance/archive/qa2/request/",
  serai: "https://serai.jp/living/1198184",
  massets: "https://m-assets.com/lp/inheritance/blog/family-trust-cost-expert-choice-2026",
  uravation: "https://uravation.com/llmo/shiho-gyoseishoshi-llmo-taisaku/",
  shopowner: "https://www.shopowner-support.net/attracting_customers/legal-industry/judicial_scrivener/family-trust/",
  moj: "https://www.moj.go.jp/MINJI/minji07_00410.html",
  legal: "https://schema.org/LegalService",
  ca: "https://oag.ca.gov/consumers/general/living_trust_mills",
  wa: "https://atg.wa.gov/living-trust-scams",
  mn: "https://ag.state.mn.us/Consumer/Publications/LivingTrustMills.asp",
  mi: "https://www.michigan.gov/en/consumerprotection/Protect-Yourself/consumer-alerts/shopping/living-trusts",
  calRules: "https://www.calbar.ca.gov/sites/default/files/portals/0/documents/rules/Rules-of-Professional-Conduct-7.pdf",
  olivier: "https://christopholivierconsulting.com/get-cited-by-chatgpt-estate-planning-attorneys/",
  clio: "https://clio.com/blog/geo-for-law-firms",
  wealth: "https://info.wealthcounsel.com/blog/how-ai-is-changing-the-way-clients-find-attorneys",
  nifty: "https://niftymarketing.com/seo-for-estate-planning-lawyers/",
};

const SCHEMA_JA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://example.jp/#organization",
      "name": "例司法書士事務所（例）",
      "description": "◯◯市の司法書士事務所です。家族信託の設計、契約書案の作成、信託の登記と、任意後見・遺言との比較の相談を受けています。当事務所は受託者にはなりません。",
      "url": "https://example.jp/",
      "telephone": "+81-00-0000-0000",
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": "◯◯市、◯◯町",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "◯◯県",
        "addressLocality": "◯◯市",
        "streetAddress": "◯◯町1-2-3"
      }
    },
    {
      "@type": "Service",
      "name": "家族信託の設計と契約書案の作成",
      "serviceType": "家族信託の設計と契約書案の作成",
      "provider": { "@id": "https://example.jp/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "440000",
        "priceCurrency": "JPY",
        "description": "当事務所の報酬（税込、自宅1件と預金の場合）。公証人の手数料、登録免許税、登記の報酬、税理士の費用は別です。信託口口座を開けるか、融資を受けられるかは金融機関が決めます。"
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
      "name": "Example Estate Planning Law Office",
      "description": "Estate planning law firm in Example City. Our attorneys advise on living trusts, wills and powers of attorney, and help clients move assets into the trust. We do not sell annuities or insurance.",
      "url": "https://example.com/",
      "telephone": "+1-000-000-0000",
      "openingHours": "Mo-Fr 09:00-17:00",
      "areaServed": "Example County",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "Example State",
        "addressLocality": "Example City",
        "streetAddress": "1 Example Road"
      }
    },
    {
      "@type": "Service",
      "name": "Living trust plan for one person",
      "serviceType": "Living trust preparation",
      "provider": { "@id": "https://example.com/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "3000",
        "priceCurrency": "USD",
        "description": "Flat fee for a living trust, a will and powers of attorney, plus the deed for one home. County recording fees, deeds for other property and tax returns are separate."
      }
    }
  ]
}`;

const PHP_JA = `// テーマの functions.php か、コードスニペット用のプラグインに追加します。
// 家族信託のページを llms.txt の1つの見出しの下に並べます。
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## 家族信託の相談';
    $lines[] = '';
    $lines[] = '- [家族信託でできること・できないこと](https://example.jp/family-trust/scope/)';
    $lines[] = '- [費用：当事務所の報酬・公証人の手数料・税金（確認日つき）](https://example.jp/family-trust/fees/)';
    $lines[] = '- [信託口口座と融資：契約の前に金融機関へ確かめること](https://example.jp/family-trust/bank/)';
    $lines[] = '- [契約のあとに受託者がすること](https://example.jp/family-trust/after/)';
    return $lines;
});`;

const PHP_EN = `// Add to your theme's functions.php or a code snippets plugin.
// Lists the living trust pages under one heading in llms.txt.
add_filter('webmcp_canary_llms_txt_lines', function (array $lines) {
    $lines[] = '## Living trusts';
    $lines[] = '';
    $lines[] = '- [What a living trust does and does not do](https://example.com/living-trust/scope/)';
    $lines[] = '- [Fees: our flat fee and what is separate](https://example.com/living-trust/fees/)';
    $lines[] = '- [Moving assets into the trust: who does what](https://example.com/living-trust/funding/)';
    $lines[] = '- [After signing: reviews and changes](https://example.com/living-trust/after/)';
    return $lines;
});`;

export default {
  slug: "family-trust-office-ai-search",
  targetQueries: [
    "家族信託 司法書士 AI検索対策",
    "家族信託 集客 ホームページ",
    "民事信託 事務所 LLMO",
    "estate planning attorney AI search",
    "living trust lawyer ChatGPT visibility",
    "estate planning law firm GEO",
  ],
  related: ["judicial-scrivener-office-ai-search", "tax-accountant-office-ai-search", "lifetime-support-guarantor-service-ai-search", "pricing-page-ai-search", "agency-time-limited-facts-review", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "家族信託の相談を受ける事務所のAI検索対策：費用・口座・範囲 | Nurevo",
      description: "家族信託の相談を受ける司法書士・弁護士・税理士などのAI検索対策。信託口口座や融資など事務所が決められないこと、期限のある税率、契約後の支援を、AIに正しく読ませる書き方とWordPressの手順。",
      h1: "家族信託の相談を受ける事務所のAI検索対策：「できること」と「約束できないこと」をAIに正しく読ませる手順",
      lead: "家族信託の相談を受ける事務所がAI検索対策（AEO）で最初にすることは、「事務所がすること」と「金融機関や税務署など、ほかの人が決めること」を同じページに分けて書くことです。信託口口座を開けるか、融資を受けられるかは金融機関しだいで、税金の軽減には期限があります。条件を書かずに「家族信託なら安心」とだけ載せると、AIはその条件を補えません。確認日と条件のある説明が、家族にもAIにも誤解されにくい材料になります。",
      intro: [
        "作成日：2026年12月17日（JST）。日本司法書士会連合会のガイドライン、公証人手数料令、国税庁の手続のページ、裁判例の解説と、本文で取り上げた記事は、この日に確認しました。対象は、家族信託（民事信託）の相談を受ける司法書士・弁護士・行政書士・税理士などの事務所です。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は事務所の事実をAIが読める状態にするもので、表示や順位を保証するものではありません。また、法律や税務の助言ではありません。掲載の前に、最新の公式資料と所属する会の規程を確かめてください。",
      ],
      sections: [
        {
          heading: "家族がAIに聞くこと：6つの質問と、答えに必要な事実",
          paragraphs: [
            "家族信託を調べる人の多くは、まだ契約すると決めていません。「うちに必要か」「誰に頼むか」「失敗しないか」の順に聞くと考えて、それぞれに答える文章を用意します。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが答えに必要な事実"],
            rows: [
              ["必要か", "「親が認知症になる前に家族信託をしたほうがいい？」", "向いている場合、後見や遺言のほうが合う場合"],
              ["間に合うか", "「もの忘れが始まった母でも契約できる？」", "契約の内容を本人が理解できることが前提で、診断名だけでは決まらないこと、早めの面談の案内"],
              ["費用", "「自宅と預金で家族信託をすると全部でいくら？」", "事務所の報酬、公証人の手数料、登録免許税、税理士の費用"],
              ["口座と融資", "「信託口口座はどの銀行で作れる？アパートの借り換えは？」", "金融機関が決めること、契約の前に確かめる順番"],
              ["誰に頼むか", "「司法書士と弁護士と税理士、どこに相談する？」", "事務所の資格で受ける範囲と、つなぐ先"],
              ["契約のあと", "「受託者になった息子は毎年何をする？」", "帳簿や書類、税務署への提出、事務所の支援の範囲と料金"],
            ],
            caption: "質問の例は説明のために作ったもので、実際の質問の頻度を調べたものではありません。",
          },
        },
        {
          heading: "上位の記事に足りないこと",
          paragraphs: [
            `費用の記事は多いのに、金額の根拠がありません。「相場」は、[SBI証券のサイトのコラム](${SRC.sbiCost})（2025年4月30日更新）が50万〜100万円、[デイライト法律事務所](${SRC.daylight})（2025年6月4日更新）が弁護士費用として30万〜100万円、[サライ.jp](${SRC.serai})（2024年8月28日公開）がコンサルティング費用として30万〜100万円ほどと書いていますが、どの記事にも調査の出典は見当たりませんでした。[辻総合会計グループの記事](${SRC.massets})（2026年6月2日公開）は、見積書で確かめる点と参照した公的資料を並べていて参考になります。`,
            `事務所の集客の記事では、[キャククル](${SRC.shopowner})（2026年11月5日更新）が紹介と広告の組み立てを、[uravation](${SRC.uravation})（2026年8月3日公開）が司法書士・行政書士のAI検索対策を説明しています。前者はAI検索に、後者は家族信託に踏み込んでいません。この記事では、約束できないことの書き方、期限のある数字の扱い、構造化データのコード、WordPressの手順、AIの答えの確かめ方を足しました。`,
          ],
        },
        {
          heading: "信託口口座と融資：「開けます」ではなく「先に確かめます」と書く",
          paragraphs: [
            `信託口口座は、受託者が信託のお金を自分のお金と分けて管理するための口座です。ここは書き方を間違えると、家族の期待と結果が大きくずれます。2021年9月17日の東京地方裁判所の判決では、信託の契約を作ったのに信託口口座と信託内融資を使えなかった件で、契約書を作った司法書士の責任が認められました。[弁護士の解説](${SRC.gold})によると、裁判所は、契約を結んでも融資や口座の開設を受けられないリスクがあると説明する義務を認め、賠償は約170万円でした。[杉山苑子弁護士の資料](${SRC.sugiyama})（2025年2月20日）も、情報提供とリスク説明の義務に違反したとされた裁判例として取り上げています。`,
            `日本司法書士会連合会の[民事信託支援業務の執務ガイドライン](${SRC.guideline})（2024年11月）は、依頼者が希望する金融機関の対応を事前に調べる必要があるとし、公正証書や契約書の案の事前審査を求める金融機関が多いことも挙げています。ページには、次の順番をそのまま載せられます。`,
          ],
          list: [
            "希望する金融機関に、信託口口座を扱っているか、条件は何かを聞く。",
            "契約書の案を、公正証書にする前に金融機関に見てもらう。",
            "ローンや担保がある不動産は、貸し手の同意が必要かを先に確かめる。",
            "開設や融資を断られた場合にどうするか（別の金融機関、設計の見直し、信託をしない）を、契約の前に決めておく。",
            "「◯年◯月に◯◯銀行◯◯支店で確認」と、確かめた日と相手を記録する。",
          ],
          after: [
            `金融機関の条件を一覧にするときは、確認日が欠かせません。たとえば三井住友信託銀行の[2019年8月1日の資料](${SRC.smtb2019})には、契約書は公正証書に限る、原則として3,000万円以上の取引が見込まれること、といった条件が載っています。これは当時の条件で、いまも同じとは限りません。古い条件を日付なしで転載すると、AIが現在の条件として答えるおそれがあります。`,
            "書き換えの例：「信託口口座の開設までサポートします」→「契約の前に、ご希望の金融機関へ条件を確かめます。口座を開けるか、融資を受けられるかは金融機関が決めるため、お断りされる場合があります」。",
          ],
        },
        {
          heading: "できること・できないこと：後見・遺言と比べられる表にする",
          paragraphs: [
            `[ガイドライン](${SRC.guideline})は、信託は財産管理の制度で、身上保護の制度ではないと述べ、後見制度との併用も考えるよう求めています。比べる候補として挙げているのは、法定後見、任意後見契約、財産管理等委任契約、遺言、死後事務委任契約、生前贈与などです。「家族信託だけですべて解決」という書き方は避け、次のような表を置きます。`,
          ],
          table: {
            head: ["家族の希望", "家族信託でできるか", "ページに書き添えること"],
            rows: [
              ["親の自宅を、将来子どもが売って施設の費用にあてたい", "自宅を信託し、売る権限を契約に入れておけば検討できる", "売却の条件、税金は税理士に確かめること"],
              ["施設の入所契約や介護の手続きを任せたい", "信託だけでは足りない", "任意後見などとの組み合わせ"],
              ["信託していない預金や年金も管理したい", "信託した財産だけが対象", "対象になる財産と、ならない財産の例"],
              ["特定の子にすべて渡したい", "遺留分（相続人に保障された取り分）の問題が残る", "遺留分の説明を必ずすること"],
              ["相続税を減らしたい", "節税を目的にした方法として書かない", "税務は税理士と確かめること"],
              ["専門家に受託者になってほしい", "司法書士は受託者になれない", "家族の中で誰が受託者になるか、信託会社などの選択肢"],
            ],
            caption: "一般的な整理です。結論は家族の財産と契約の内容によって変わります。",
          },
          after: [
            `遺留分は、軽く書くと危ない点です。東京地方裁判所の2018年9月12日の判決では、収入が見込めない不動産を信託に入れた部分が、遺留分の制度を免れる意図によるものとして無効とされました（[杉山弁護士の資料](${SRC.sugiyama})）。「家族信託なら遺留分の対策になる」とは書かないでください。`,
            `成年後見の説明にも日付を入れます。後見・保佐・補助を見直す法律は2026年6月17日に成立しましたが、成年後見の部分が始まる日は政令で決まります（[法務省](${SRC.moj})、2026年12月16日確認）。「後見は一度始めるとやめられないので家族信託を」という勧め方は、いまの制度の話なのか改正後の話なのかが伝わりません。`,
          ],
        },
        {
          heading: "費用：誰に払うかで分け、期限のある数字に日付を付ける",
          paragraphs: [
            "「家族信託30万円〜」だけでは、AIは税金や公証人の手数料が含まれているかを判断できません。支払う相手ごとに行を分けます。",
          ],
          table: {
            head: ["支払うもの", "この記事で確かめられたこと", "ページに書くこと"],
            rows: [
              ["事務所の報酬", "事務所ごとに決める", "税込の金額、含まれる作業、財産の額や件数で変わる条件"],
              ["公証人の手数料", "2025年10月1日から、信託の公正証書は通常の額に13,000円を加算。信託財産が1億円を超えるときは加算なし", "財産の額ごとの例と、公証役場で確かめた日"],
              ["登録免許税（土地の信託の登記）", "本来は0.4％、軽減で0.3％。軽減は2029年3月31日までと説明されている", "税率、期限、確かめた日、国税庁か法務局へのリンク"],
              ["登記の報酬", "事務所ごとに決める", "契約書の報酬に含むか、別か"],
              ["税理士の費用", "内容によって違う", "必要になる場合と、紹介の有無"],
              ["契約のあとの支援", "事務所ごとに決める", "月額・年額か、相談ごとか、何もしない場合はその旨"],
            ],
          },
          after: [
            `公証人の手数料は[公証人手数料令](${SRC.notaryOrder})第22条の2によります。登録免許税の期限は、[不動産会社の記事](${SRC.takasho})（2026年11月29日）と[信託登記の解説](${SRC.itami})（2026年3月9日）で確かめました。今回は国税庁と法務局のページを開けなかったため、掲載の前に必ず公式のページで確かめてください。`,
            `この税率は、期限のある数字が残り続ける例でもあります。先ほどの[SBI証券のサイトのコラム](${SRC.sbiCost})は、更新された2025年4月の時点の期限である「2026年3月31日まで」のままでした。期限そのものは書いてあるので人は気づけますが、期限を省いたページでは、AIにも読者にも古いかどうかが分かりません。自分のサイトにも同じ記述が残っていないか、「0.3」「2026年3月31日」で検索してください。管理の方法は[期限つきの事実の見直し](/guide/agency-time-limited-facts-review/)にまとめています。`,
            "相場を書くなら、調査の名前と年を添えます。出典がなければ書かず、「自宅1件と預金2,000万円の場合の、当事務所の総額の例」を示すほうが役に立ちます。書き方は[料金ページのAI検索対策](/guide/pricing-page-ai-search/)も参考になります。",
          ],
        },
        {
          heading: "業務の範囲と担当者：資格・つなぐ先・利益の関係を書く",
          paragraphs: [
            "「家族信託の専門家」という言葉だけでは、AIは何の資格の人かを説明できません。担当する人の氏名、資格、登録番号、所属する会を、公式の名簿と照合できる形で書き、次の点を足します。",
          ],
          list: [
            "受ける仕事：設計の相談、契約書の案、公証役場や金融機関との調整、信託の登記など。資格によって受けられる範囲が違うので、所属する会の案内で確かめてから書く。",
            `つなぐ仕事：税務は税理士、争いになっている相続は弁護士など。[ガイドライン](${SRC.guideline})も、事案に応じて税務の専門家と連携する必要があるとしている。`,
            "誰のために働くか：財産を預ける親（委託者）の意思を最も重視することと、親に直接会って意思を確かめること。相談に来るのは子どもでも、契約するのは親だと最初に伝える。",
            "受託者にはならないこと：司法書士の事務所なら、はっきり書く。",
            "紹介料：金融機関や不動産会社から受け取る関係があれば、所属する会の規程を確かめたうえで、隠さず書く。",
          ],
        },
        {
          heading: "契約のあと：受託者がすることを年表にする",
          paragraphs: [
            `契約は始まりです。[ガイドライン](${SRC.guideline})も、信託を設定すれば業務が終わると考えるべきではないとし、定期的な見直しが望ましいとしています。上位の記事は契約までで終わるものが多いので、ここは違いが出ます。`,
          ],
          list: [
            "契約のすぐあと：信託の登記、信託口口座への入金、火災保険や賃貸の契約の名義の確認。",
            "日々：信託のお金と自分のお金を分け、領収書と記録を残す。",
            `毎年1月：受託者は「信託の計算書」を翌年1月31日までに税務署へ出す（[国税庁](${SRC.trustReport})、信託会社などを除く受託者の場合）。出さなくてよい場合もあるため、条件は税務署か税理士に確かめる。`,
            "数年ごと：家族の状況、受託者の健康、法律や税金の変更を見て、契約を見直す。",
            "終わるとき：残った財産を誰に渡すか、登記と税金の手続き。",
          ],
          after: [
            "それぞれの行に「当事務所が手伝うこと」「ご家族がすること」「別料金になること」を添えると、「契約したあとも相談できる事務所は？」という質問に答える材料になります。",
          ],
        },
        {
          heading: "構造化データ：LegalService と、相談ごとの Service",
          paragraphs: [
            `司法書士・弁護士の事務所には [LegalService](${SRC.legal}) が近い型です。税理士の事務所は AccountingService、それ以外は ProfessionalService を使います。家族信託の設計、任意後見契約の相談などを Service と Offer で出し、price には事務所の報酬だけを入れます。口座や融資は金融機関が決めることも、description に入れます。金額や説明は、ページに見えている内容と必ず一致させてください。下の金額は例で、相場ではありません。`,
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressの事務所サイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unitなどはそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unitとも構造化データが重なりません）。`,
            "初回の設定ウィザードで「専門サービス」を選びます。業種は ProfessionalService になります。LegalService などにしたい場合は、設定画面の「業種（schema.org型）」の欄を書き換えます。",
            "名前・住所・電話番号・営業時間をGoogleビジネスプロフィールと同じ表記で入れ、説明に、担当する人の資格、対応する地域、受託者にはならないことを1〜2文で書きます。",
            "「家族信託の設計と契約書案の作成」「任意後見契約の相談」「契約後の受託者の支援」などを「サービス」に登録します（最大20件）。価格は事務所の報酬だけにし、別にかかる費用を説明に書きます。サービスはllms.txtにも載ります。",
            "「認知症と診断されたあとでも契約できますか」「信託口口座は必ず作れますか」「全部でいくらかかりますか」の答えをよくある質問に入れ、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を家族信託のページに置きます。",
            "範囲・費用・口座・契約後のページをllms.txtにまとめる場合は、下のフィルターを足します。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、不足している項目を埋めます。",
          ],
          code: PHP_JA,
          after: [
            "WordPress以外のサイトでも確かめる項目は同じです。登録不要の[無料チェック](/check)にURLを入れると、構造化データ・llms.txt・AIクローラの許可の状態がわかります。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "信託口口座と融資は金融機関が決めることを、断られる場合も含めて書いた。",
            "金融機関の条件に、確かめた日と相手を付けた。",
            "家族信託が身上保護の制度ではないことと、後見との組み合わせを書いた。",
            "遺留分の説明があり、「遺留分の対策になる」と書いていない。",
            "費用を、事務所・公証人・税金・税理士に分けた。",
            "登録免許税の税率に、期限と確認日と公式ページへのリンクがある。",
            "出典のない「相場」を書いていない。",
            "担当する人の氏名・資格・所属する会を、公式の名簿と照合できる。",
            "契約のあとに受託者がすることと、事務所の支援の料金を書いた。",
            "「必ず」「安心」「完全に解決」などの言葉を見直した。",
            "構造化データの金額と説明が、ページの表と一致している。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "質問を2つに分けて聞きます。地域の質問（「◯◯市で家族信託を相談できる司法書士は？」）では、事務所の名前と資格が正しく出るかを見ます。制度の質問（「信託口口座は必ず作れる？」「土地の信託登記の税率はいつまで？」）では、条件や期限が落ちていないか、どのページが出典になっているかを見ます。自分の事務所の古い記事が誤りのもとなら、その記事を直すか、新しいページへの案内を先頭に入れます。",
            "AIの回答は回ごとに変わるので、同じ質問を期間をあけて確かめ、日付と出典を記録します。Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事務所の名前は含めません）をPerplexityに投げ、名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるものです。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "家族信託の相談を受ける事務所のAI検索対策は、何から始めればいいですか？", a: "家族信託でできること・できないことの表を1ページに作り、信託口口座と融資は金融機関が決めることを書くことから始めます。次に、費用を支払う相手ごとに分け、税率の期限と確認日を付けます。" },
        { q: "「信託口口座の開設までサポート」と書いてもいいですか？", a: `手伝う内容は書けますが、開けると約束はできません。契約の前に金融機関へ確かめること、断られる場合があることを一緒に書きます。リスクの説明が足りなかったとして、契約書を作った司法書士の責任を認めた判決があります（[弁護士の解説](${SRC.gold})）。` },
        { q: "司法書士は家族信託の受託者になれますか？", a: `日本司法書士会連合会のガイドラインは、信託業法第3条を挙げて、司法書士は受託者になれないとしています。信託監督人や受益者代理人として関わる方法は挙げられています（[ガイドライン](${SRC.guideline})）。` },
        { q: "費用の相場は載せたほうがいいですか？", a: "出典のない相場は載せないことをおすすめします。それより、財産の例を決めて、事務所の報酬・公証人の手数料・税金を分けた総額の例を、確認日つきで示してください。" },
        { q: "家族信託と成年後見は、ページを分けるべきですか？", a: "相談が両方あるなら分けます。家族信託のページには比べる表と後見のページへのリンクを置き、後見の手続きや費用は後見のページに書きます。同じ説明を2か所に書くと、片方だけ古くなりやすくなります。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種・住所・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコア、月1回の無料AIチェックは無料プランで使えます。有料プランでは、常に最新のルール（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）が加わります。[WordPress.orgのNurevo AEO](${WP_ORG})` },
        { q: "この対策で、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変わるもので、どの道具や方法でも表示や順位は保証できません。できるのは、範囲・費用・条件をAIが読める形で出し、正しく答えているかを確かめ続けることです。" },
      ],
      relatedHeading: "関連するガイド",
      cta: {
        heading: "まず、AIが事務所のサイトをどう読んでいるか確かめる",
        body: "無料チェックでは、構造化データ・llms.txt・AIクローラの許可の状態が、登録なしでわかります。WordPressなら、Nurevo AEOで相談のサービスとよくある質問を無料で出せます。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "WordPress.orgで無料で入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAIの、PerplexityはPerplexity AIの、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unitは、それぞれの権利者の商標です。そのほかの会社名・サービス名も各権利者に帰属します。Nurevoはこれらの会社と提携していません。",
    },
    en: {
      title: "AI Search for Estate Planning Law Firms: Living Trust Pages | Nurevo",
      description: "AEO for estate planning attorneys: write living trust pages that state limits, funding steps, itemized fees and dated figures, with schema and WordPress steps.",
      h1: "AI search for estate planning law firms: living trust pages that AI can repeat without getting them wrong",
      lead: "If your firm prepares living trusts, AI search optimization (AEO) starts with one page that separates what your attorneys do from what the trust cannot do on its own. Say that property left out of the trust may still go through probate, who moves each asset, what your fee leaves out, and when you last checked any tax figure. A page that only says \"avoid probate and protect your family\" gives AI nothing to quote when someone asks about the conditions.",
      intro: [
        "Written 17 December 2026 (JST). The attorney general pages of California, Washington, Minnesota and Michigan, California's rules on lawyer communications, the Japanese sources and the articles discussed below were checked that day. The guide is for attorneys and law firms that advise on living trusts, and for the agencies that run their websites.",
        "Trust law, tax and lawyer advertising rules differ by state and country, so check your own before you publish. AI answers change by day and by wording. This work makes your facts readable to AI; it does not guarantee that you will appear or rank higher, and it is not legal or tax advice.",
      ],
      sections: [
        {
          heading: "What people ask AI about living trusts: six question types",
          paragraphs: [
            "Most people who look up living trusts have not decided to buy one. Assume they ask whether they need it, then who to trust, then what could go wrong, and prepare an answer for each.",
          ],
          table: {
            head: ["Question type", "Example question", "Facts AI needs"],
            rows: [
              ["Need", "\"Do I need a living trust or is a will enough?\"", "When a trust fits, and when a will or a beneficiary designation is enough"],
              ["Timing", "\"My mother has early dementia. Can she still sign a trust?\"", "That she must be able to understand what she signs, that a diagnosis alone does not settle it, and how to book an early meeting"],
              ["Cost", "\"What does a living trust cost with one house?\"", "Your fee, what it includes, recording fees, extra deeds"],
              ["Funding", "\"Does my house go into the trust automatically?\"", "Who prepares the deed, who contacts the bank, what is left to the client"],
              ["Trust in the seller", "\"Is this free lunch seminar about living trusts legitimate?\"", "Who the attorney is, where they are licensed, whether you sell investments"],
              ["After signing", "\"What do I do with the trust when I buy another house?\"", "Review schedule, the cost of changes, who to call"],
            ],
            caption: "The example questions illustrate this guide; they are not measured question frequencies.",
          },
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            `[Christoph Olivier Consulting](${SRC.olivier}) (updated 18 October 2026) is the most complete guide written for estate planning firms, and the only one we read that names the ABA rules on lawyer advertising. [Clio](${SRC.clio}) (13 March 2026) explains AI search for law firms in general and how to test prompts. [WealthCounsel](${SRC.wealth}) (12 June 2026) is useful on the risks of publishing AI-written legal content, and [Nifty Marketing](${SRC.nifty}) (6 April 2026) covers local search.`,
            "What none of them shows is the living trust page itself: how to word its limits, who does the funding, how to itemize the fee, and how to keep tax figures from going stale. This guide covers those, with structured data code, WordPress steps and a way to check the answers.",
          ],
        },
        {
          heading: "Funding: write \"who moves what\", not \"we handle everything\"",
          paragraphs: [
            `This is the condition that gets lost most easily. Minnesota's attorney general warns that if you fail to transfer all your property into a living trust, "[the untransferred property must still go through probate](${SRC.mn})". Washington's says that if the document is filled out improperly, "[you may end up going through probate anyway](${SRC.wa})". So "a living trust avoids probate", with no condition attached, is incomplete. Put a list like this on the page:`,
          ],
          list: [
            "Home: who prepares and records the new deed, and whether a lender or insurer should be told first.",
            "Bank and brokerage accounts: whether you write to the institution or the client does, and that each institution has its own forms.",
            "Retirement accounts and life insurance: that these usually need separate beneficiary advice, and who gives it.",
            "Property bought later: that it is not in the trust unless it is put there.",
            "Proof: whether the client gets a written list of what has and has not been moved, and when.",
          ],
          after: [
            `Institutions make their own decisions, and that is worth saying. Japan offers a pointed example. In a 2021 Tokyo District Court case, a judicial scrivener drafted a family trust, but the client could not get the trust account and loan that the plan depended on. According to [a lawyer's commentary](${SRC.gold}) (in Japanese), the court held that the scrivener had a duty to explain that risk beforehand, and awarded about 1.7 million yen. The law is different where you are, but the writing lesson is the same: name what a bank or lender decides.`,
            "Before and after: \"We take care of the whole process\" becomes \"We prepare and record the deed for your home. You send the bank forms, using the letters we give you. The bank decides whether to accept them. We check the list with you after 60 days.\"",
          ],
        },
        {
          heading: "Does and does not: a table AI can quote",
          paragraphs: [
            "Write the limits in the same table as the benefits, so that a quoted row carries both. Adjust each row to your state's law.",
          ],
          table: {
            head: ["What the client hopes for", "Can a living trust do it?", "What to add on your page"],
            rows: [
              ["Avoid probate", "For property properly moved into the trust", "What happens to property left out; your state's small-estate rules"],
              ["Protect assets from nursing home costs", "Do not promise this", "That rules on public benefits are separate and need specific advice"],
              ["Lower taxes", "Do not present it as a tax-saving product", "The tax that applies, the year of the figure, who advises on it"],
              ["Have someone manage money during illness", "For trust property, if the document names a successor trustee", "That other property and health care decisions need their own documents"],
              ["Never think about it again", "No", "When to review, and what a change costs"],
            ],
            caption: "A general outline. The answer depends on state law, the assets and the document.",
          },
          after: [
            `The nursing home row matters. The [Minnesota page](${SRC.mn}) warns about claims that a trust will protect assets if you need nursing home care, and says a living trust may affect whether you qualify for Medical Assistance. It also lists simpler tools, such as joint tenancy or naming a beneficiary. A firm that says when a trust is not needed gives AI a reason to cite it for the question "will or trust?".`,
          ],
        },
        {
          heading: "Fees and tax figures: itemize by who is paid, and date every number",
          paragraphs: [
            "\"Living trusts from $1,500\" does not tell AI whether the deed is included. Give each payee a row.",
          ],
          table: {
            head: ["Cost", "Who sets it", "What to write on your page"],
            rows: [
              ["Your fee", "Your firm", "Flat or hourly, for one person or a couple, the documents included"],
              ["Deeds and recording", "Your firm, plus the county", "How many properties are included; a link to the county's fee page"],
              ["Notary or witnesses", "Varies by state", "Included or not"],
              ["Tax advice and returns", "You or a CPA", "When it is needed, and whether you refer"],
              ["Later changes", "Your firm", "A typical amendment fee, or \"quoted each time\""],
              ["Ongoing trustee help", "Your firm or a trust company", "Whether you offer it, and the basis of the charge"],
            ],
          },
          after: [
            `Tax thresholds are where old numbers live longest. The [Minnesota page](${SRC.mn}) still gives that state's estate tax thresholds for 2018 and 2019. Because the years are written there, a reader can see that the figures are old. With no year, neither a reader nor an AI system could. So write "federal basic exclusion for [year]: [amount], checked on [date]" and link to the IRS. We could not open the IRS page while writing this, so we give no amount here.`,
            `Japan shows the same problem with a tax rate. Two recent articles ([1](${SRC.takasho}), [2](${SRC.itami}), in Japanese) say the reduced 0.3% rate for registering land in a trust now runs to 31 March 2029, while [a column on a broker's site](${SRC.sbiCost}), last updated in April 2025, still shows the earlier end date of 31 March 2026. Search your own site for old years and amounts, and see [reviewing time-limited facts](/guide/agency-time-limited-facts-review/).`,
            "If you quote a \"typical cost\", name the survey and its year. Otherwise publish your own worked example: one person, one home, two bank accounts. See [pricing pages for AI search](/guide/pricing-page-ai-search/).",
          ],
        },
        {
          heading: "Show who the attorney is, and what you do not sell",
          paragraphs: [
            `State attorneys general warn about sellers who pose as estate planners. [California](${SRC.ca}) describes people calling themselves trust advisors or senior estate planners, and tells consumers to watch out for companies that sell trusts and also try to sell annuities. [Michigan](${SRC.mi}) tells them to check with the State Bar that the lawyer is licensed. [Washington](${SRC.wa}) says its law bars anyone other than an attorney, or a professional employed by one, from marketing living trusts and wills. Families who have read this advice, or been given it by AI, will look for these facts:`,
          ],
          list: [
            "Each attorney's name, bar number and state, with a link to the official lookup page.",
            "Who meets the client, who drafts and who signs off.",
            "Whether anyone at the firm sells annuities, insurance or investments, or earns a referral fee. If the answer is no, say so in one plain sentence.",
            "What you refer out: tax returns, contested estates, property in other states.",
            `Claims you may make. California's [Rule 7.1](${SRC.calRules}) bars false or misleading communications. Its comments treat an express guarantee of results as misleading, and say that testimonials suggesting the same result for others may be. Rule 7.4 limits calling yourself a "certified specialist". Check your own state's version.`,
          ],
        },
        {
          heading: "After signing: publish the timeline",
          paragraphs: [
            `Many guides stop at the signature. Japan's federation of judicial scriveners says in its [2024 practice guideline](${SRC.guideline}) (in Japanese) that the work should not be considered finished once the trust is set up, and that periodic review is desirable. That is good advice anywhere, and it answers a question few firms cover: "Which firm will still help me in five years?"`,
          ],
          list: [
            "First 60 days: deeds recorded, accounts moved, the list of trust property checked.",
            "Every year: the client reviews new accounts and property; say whether you send a reminder.",
            "After a life event: marriage, divorce, a birth, a death, a move to another state, a new home.",
            "If the client can no longer manage: what the successor trustee does first, and what you can help with.",
            "At death: the trustee's first steps, notices and tax filings, and your fee basis.",
          ],
          after: [
            "For each line, state what your firm does, what the family does, and what costs extra.",
          ],
        },
        {
          heading: "Structured data: LegalService plus a Service for each plan",
          paragraphs: [
            `[LegalService](${SRC.legal}) is the closest type for a law firm. Publish each plan as a Service with an Offer, put only your own fee in price, and name the separate costs in the description. The amounts and descriptions must match what visitors can see on the page. The figures below are examples, not market rates.`,
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit keep working (from 0.9.1, structured data does not overlap with SEO SIMPLE PACK or VK All in One Expansion Unit either).`,
            "In the setup wizard choose \"Professional services\". The business type becomes ProfessionalService. To use LegalService, change the \"Business type (schema.org type)\" field in the settings.",
            "Enter name, address, phone and hours exactly as on your Google Business Profile. In the description, say where your attorneys are licensed, the area you serve and that you do not sell investments (if true), in one or two sentences.",
            "Add \"Living trust plan for one person\", \"Living trust plan for a couple\", \"Trust review\" and so on as Services (up to 20). Put only your fee in the price, and the separate costs in the description. Services also appear in llms.txt.",
            "Add answers to \"Does my house go into the trust automatically?\", \"Will or trust?\" and \"What does it cost in total?\" as FAQs, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on your living trust page.",
            "To group the scope, fee, funding and after-signing pages in llms.txt, add the filter below.",
            "Open /llms.txt to check it, then run the diagnosis on the AEO score screen and fill in what is missing.",
          ],
          code: PHP_EN,
          after: [
            "The same checks apply to sites not on WordPress. Enter your URL in the [free check](/check) (no sign-up) to see your structured data, llms.txt and AI crawler access.",
          ],
        },
        {
          heading: "Pre-publication checklist",
          list: [
            "Every \"avoids probate\" sentence carries its condition: property moved into the trust.",
            "The page says who moves each kind of asset, and what the bank or lender decides.",
            "There is a \"does not do\" row for nursing home costs, taxes and health care decisions.",
            "The page says when a will or a beneficiary designation is enough.",
            "Your fee, county fees, tax advice and later changes are separate rows.",
            "Every tax figure has its year, the date checked and an official link.",
            "No \"typical cost\" appears without a named survey and year.",
            "Attorney names, bar numbers and states can be checked on an official site.",
            "Referral fees and product sales are disclosed, or their absence is stated.",
            "Testimonials and claims have been checked against your state's advertising rules.",
            "Amounts and descriptions in the structured data match the page.",
          ],
        },
        {
          heading: "Checking whether AI mentions you, and whether it is right",
          paragraphs: [
            "Ask two kinds of question. Local ones, such as \"living trust attorney in Example City who also records the deed\", show whether your firm appears and whether its license and area are right. Rule questions, such as \"does a living trust protect assets from nursing home costs in Example State?\", show whether the conditions survived and which page was cited. If an old post of yours is the source of an error, correct it or put a pointer to the current page at the top.",
            "AI answers change from one run to the next, so repeat the same questions over time and record the date and the sources cited. With Nurevo AEO, even the Free and Standard plans send three questions a month to Perplexity, built from your type and area (never your name), and record whether your name or site appears. The Pro plan (from $99 a month) adds beta AI visibility measurement with comparison and trends (currently on Perplexity). Both look at a sample of answers. See [how to measure AI visibility](/guide/measure-ai-visibility/).",
          ],
        },
      ],
      faqs: [
        { q: "Where should an estate planning firm start with AI search?", a: "Start with one living trust page that has a does-and-does-not table and a list of who moves each asset. Then itemize your fee, date every tax figure, and publish the same facts in structured data and llms.txt." },
        { q: "Can we write \"a living trust avoids probate\"?", a: `Add the condition. Minnesota's attorney general points out that property not transferred into the trust must still go through probate. Write "property you move into the trust" and explain how it is moved. [Minnesota Attorney General](${SRC.mn})` },
        { q: "Should we publish our living trust fee?", a: "If your rules allow it, a worked example helps most: one person, one home, two accounts, with the county fees and extras on separate rows. If the fee varies, publish what changes it. Avoid market averages without a source." },
        { q: "How do we show that we are not a \"living trust mill\"?", a: `Give facts that can be checked: attorney names, bar numbers, states of license, who meets the client, and whether you sell annuities or take referral fees. State attorneys general tell consumers to confirm that the adviser is licensed, and to be wary of anyone who also sells annuities. [California Attorney General](${SRC.ca})` },
        { q: "Can we call ourselves specialists?", a: `It depends on the state. In California, Rule 7.4 limits "certified specialist" to lawyers certified by an approved body, and the certifying organization must be named. Check your own state's rule before you use the word on a page or in structured data. [California Rules, chapter 7](${SRC.calRules})` },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your type, address, hours, services and FAQs, plus llms.txt, AI crawler settings, the AEO score and a free monthly AI check are on the free plan. Paid plans add always-current rules (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee that ChatGPT recommends our firm?", a: "No. AI answers change, and no tool or method can guarantee appearance or ranking. What you can do is publish your scope, fees and conditions in a form AI can read, and keep checking whether the answers are right." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your firm's site",
        body: "The free check shows your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your services and FAQs for free.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install free from WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Other company and service names belong to their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
