// Content page: AI search (AEO) for 計画相談支援・障害児相談支援の事業所
// (designated consultation support offices for disability services in Japan).
// Industry page.
//
// Written 2026-12-18 (JST). Every claim about Nurevo AEO is one the plugin's
// readme makes (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt,
// 0.9.2) or the setup wizard ("Other" sets no type; LocalBusiness is published
// when an address, phone or hours are set). Pro measurement runs on Perplexity.
//
// Outside facts, checked 2026-12-18 on the pages linked in the copy:
// - Yokohama City soudan-jigyosha page (last updated 2026-11-27): publishes an
//   acceptance list (受入可能状況リスト) in Excel/PDF/text; the page says the list
//   is as of R8.10, while the PDF ukeire0808 is titled R8.8. Legend ◎○△×; free
//   notes such as "障害児は受け入れ不可". Text list columns: 実施地域, 対応障害種別,
//   営業日. Disclaimer: listed as acceptable may still not be able to contract.
// - Kyoto City 計画相談支援Q&A: no user charge regardless of income; 35 users per
//   specialist as the standard; users may use an office designated by another
//   municipality; monitoring periods are set by the municipality; self-plans
//   need no monitoring; phone/email only without meeting the person cannot be billed.
// - MHLW 障害福祉サービス等報酬改定検討チーム 第68回 (2026-11-05) 資料1: billing
//   offices (R8.4) 計画相談 11,264 / users 290,475; 障害児相談 7,654 / 138,796;
//   staff shortage 33.1% / 36.3%; 計画相談 in deficit 54.2%; monitoring (R7.3)
//   計画相談 毎月5.4% / 3か月35.7% / 6か月52.0%; "のぞまないセルフプラン" wording.
// - MHLW 第41回 (2023-10-30) 資料1: self-plan rate R4.3 計画 15.6% / 障害児 28.9%.
// - NDIS "How to find a support coordinator": five example questions.
// NOT written (not confirmed verbatim): self-plan rate for R7.3, 2027 revision
// details, after-hours contact requirements, regional shortages by area.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleLocal: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  yokohama: "https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/fukushi-kaigo/fukushi/annai/madoguchi/sogo/soudan-jigyosha.html",
  yokohamaPdf: "https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/fukushi-kaigo/fukushi/annai/madoguchi/sogo/soudan-jigyosha.files/ukeire0808.pdf",
  kyotoQa: "https://www.city.kyoto.lg.jp/hokenfukushi/cmsfiles/contents/0000167/167348/R0307keikakusoudannqa.pdf",
  mhlw68: "https://www.mhlw.go.jp/content/12401000/001765970.pdf",
  mhlw41: "https://www.mhlw.go.jp/content/12401000/001162186.pdf",
  ndis: "https://www.ndis.gov.au/participants/working-providers/support-coordinators-and-plan-managers/how-find-support-coordinator",
};

const schema = (c) => `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#office",
      "name": "${c.name}",
      "description": "${c.desc}",
      "url": "https://example.com/",
      "telephone": "+81-00-0000-0000",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "${c.street}",
        "addressLocality": "${c.city}",
        "addressRegion": "${c.region}",
        "postalCode": "000-0000",
        "addressCountry": "JP"
      }
    },
    {
      "@type": "Service",
      "name": "${c.s1}",
      "provider": { "@id": "https://example.com/#office" },
      "areaServed": ["${c.a1}", "${c.a2}"],
      "url": "https://example.com/keikaku-soudan/"
    },
    {
      "@type": "Service",
      "name": "${c.s2}",
      "provider": { "@id": "https://example.com/#office" },
      "areaServed": "${c.a1}",
      "url": "https://example.com/shogaiji-soudan/"
    }
  ]
}
</script>`;

const SCHEMA_JA = schema({
  name: "相談支援センター○○",
  desc: "○○市の指定特定相談支援事業所・指定障害児相談支援事業所。サービス等利用計画・障害児支援利用計画の作成とモニタリングを行います。",
  street: "○○町1-2-3", city: "○○市", region: "○○県",
  s1: "計画相談支援", s2: "障害児相談支援",
  a1: "○○市", a2: "△△町",
});
const SCHEMA_EN = schema({
  name: "Example Consultation Support Center",
  desc: "Designated consultation support office in Example City. We write and review service plans (keikaku sodan shien) for adults and children with disabilities.",
  street: "1-2-3 Example-cho", city: "Example City", region: "Example Prefecture",
  s1: "Service plan support for adults (keikaku sodan shien)", s2: "Service plan support for children (shogaiji sodan shien)",
  a1: "Example City", a2: "Example Town",
});

const STATUS_JA = `新規の受け付け状況（2026年12月18日 時点。毎月1日と、変わったときに更新）

計画相談支援（18歳以上）：受け付け中。○○市の全域、△△町は□□地区のみ
障害児相談支援（18歳未満）：受け付けを一時停止中。次の受け付け再開は2027年2月の予定
対応できる障害：身体・知的・精神・発達障害・難病。医療的ケアのある方は、まずご相談ください
最初の面談：ご自宅、または事務所で。申し込みから面談まで、いまはおよそ2週間
利用料：かかりません（所得にかかわらず無料）

受け付け中でも、担当の人数によってはお受けできない場合があります。
問い合わせ：000-000-0000（平日9時〜17時）`;

const STATUS_EN = `New referrals, as of December 18, 2026 (updated on the 1st of each month and whenever something changes)

Adults (keikaku sodan shien, 18 and over): open. All of Example City; Example Town, north district only
Children (shogaiji sodan shien, under 18): paused. We expect to reopen in February 2027
Disabilities we support: physical, intellectual, mental health, developmental, intractable diseases. If medical care is needed, please ask first
First meeting: at your home or at our office. About two weeks from request to meeting at present
Cost to you: none (free whatever your income)

Even when we are open, we may not be able to take you on, depending on current caseloads.
Contact: 000-000-0000 (weekdays 9:00-17:00)`;

export default {
  slug: "consultation-support-office-ai-search",
  targetQueries: [
    "相談支援事業所 AI検索対策",
    "計画相談支援 事業所 ホームページ 受け入れ状況",
    "障害児相談支援 事業所 探し方 LLMO",
    "disability support coordination provider AI search",
    "support coordinator website ChatGPT visibility",
    "consultation support office Japan website",
  ],
  related: ["nursing-care-facility-ai-search", "business-hours-holidays-ai-search", "faq-page-ai-search", "local-business-schema-seo-plugins", "measure-ai-visibility", "fix-business-listings-ai-search"],
  locales: {
    ja: {
      title: "相談支援事業所のAI検索対策：受け入れ状況と担当地域 | Nurevo",
      description: "計画相談支援・障害児相談支援の事業所のAI検索対策。新規の受け付け状況を日付つきで書く方法、実施地域・対応障害・利用料0円の書き方、市の一覧とそろえる手順とWordPressの設定。",
      h1: "計画相談支援・障害児相談支援の事業所のAI検索対策：受け入れ状況と担当地域を正しく読ませる手順",
      lead: "相談支援事業所のAI検索対策（AEO）で最初にすることは、「いま新規を受け付けているか」を日付つきで、計画相談支援（大人）と障害児相談支援（子ども）に分けて書くことです。次に、実施地域、対応できる障害と年齢、利用料がかからないことを本文の文字で書き、市の事業所一覧と同じ表記にそろえます。探している人がいちばん知りたいのは「この事業所は自分を担当してくれるか」で、その答えがサイトにない事業所が多いからです。",
      intro: [
        "作成日：2026年12月18日（JST）。厚生労働省と自治体の資料は、この日に確認しました。対象は、障害者総合支援法の指定特定相談支援事業所と、児童福祉法の指定障害児相談支援事業所です。運用は市町村によって違うので、掲載の前に指定を受けた市町村の案内で確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、事業所の事実をAIが読める状態にするもので、回答への表示や順位を保証するものではありません。",
      ],
      sections: [
        {
          heading: "なぜ相談支援事業所は「受け入れ状況」が要なのか",
          paragraphs: [
            `障害福祉サービスを使うには、サービス等利用計画（子どもは障害児支援利用計画）が必要です。計画を作る相談支援事業所が見つからないと、本人や家族が自分で計画を作る「セルフプラン」になります。厚生労働省の資料では、2022年3月末のセルフプランの割合は計画相談支援で15.6%、障害児相談支援で28.9%でした（[厚生労働省、2023年10月](${SRC.mhlw41})）。最新の資料は、近くに事業所がないためにやむを得ず作られる「のぞまないセルフプラン」の解消を課題に挙げています（[厚生労働省、2026年11月](${SRC.mhlw68})）。`,
            `同じ資料では、人材が「やや不足」以上と答えた事業所が計画相談支援で33.1%、障害児相談支援で36.3%でした。相談支援専門員1人あたりの担当は月平均35件が標準とされており（[京都市 Q&A](${SRC.kyotoQa})）、事業所は「いっぱいで受けられない」状態になりやすい業種です。だから「受けられるかどうか」が、探す人にとって最初の、そしていちばん大事な情報になります。`,
          ],
        },
        {
          heading: "誰がAIに何を聞くか",
          paragraphs: [
            "相談支援事業所を探すのは、本人や家族だけではありません。病院の相談員や、サービス事業所の職員が代わりに探すこともあります。質問ごとに、答えになるページを決めます。",
          ],
          table: {
            head: ["聞く人", "質問の例", "答えになるページ"],
            rows: [
              ["本人・家族", "「○○市で計画相談を新しく受けてくれる事業所は？」「相談支援はお金がかかる？」", "受け付け状況、利用料"],
              ["子どもの保護者", "「児童発達支援を使いたいけど、障害児相談支援の事業所が見つからない」", "障害児相談支援のページ、セルフプランとの違い"],
              ["病院の相談員", "「退院後に精神障害の人の計画を作ってくれる事業所」", "対応できる障害、最初の面談までの日数"],
              ["サービス事業所の職員", "「△△町まで来てくれる相談支援事業所は？」", "実施地域（町名・地区まで）"],
            ],
          },
          after: [
            `Googleは、AI OverviewsやAI Modeに出るための特別な構造化データや追加の要件はなく、通常のSEOの基本が当てはまると説明しています（[AI features and your website](${SRC.googleAi})）。地域と条件の重なった質問に、文章で答えているページを持つことが対策の中心です。`,
          ],
        },
        {
          heading: "受け付け状況の書き方：日付、大人と子どもの区別、条件",
          paragraphs: [
            `横浜市は、市内の指定特定相談支援事業所の受け入れ可能状況を一覧にして公開しています。「◎十分に空きがあり受入可能」「○空きがあり受入可能」「△ほぼ定員に達しているが状況により受入可能」「×定員に達しており受入不可」の4段階に、「障害児は受け入れ不可」のような自由記述が付きます（[横浜市の受入可能状況リスト](${SRC.yokohamaPdf})）。探す人にとって、とても役に立つ形です。`,
            `一方で、こうした一覧は時点がずれやすいものです。2026年12月18日に確認したとき、横浜市のページには「令和8年10月時点」とあり、同じページから開いたPDFの表題は「令和8年8月時点」でした（[横浜市](${SRC.yokohama})）。市の一覧は数か月ごとに作られるため、自社のサイトに日付つきの最新の状況があれば、AIも読む人も新しいほうを選べます。市の一覧と同じ4段階の言葉を使うと、比べやすくなります。次の文面は、画像やPDFにせず、本文の文字としてそのまま使えます。`,
          ],
          code: STATUS_JA,
          after: [
            "受け付けを止めているときもページは消さず、「一時停止中（日付）」と再開の見込み、ほかの相談先（市の窓口や基幹相談支援センター）を書きます。古い「受け付け中」がAIの回答や外の掲載情報に残っていても、日付で見分けられます。",
          ],
        },
        {
          heading: "利用料・実施地域・対応できる障害を言い切る",
          paragraphs: [
            "AIへの質問で多いのは、条件を重ねた質問です。次の事実を、それぞれ1文で答えられるように書きます。",
          ],
          table: {
            head: ["書くこと", "決まっていること", "ページでの書き方"],
            rows: [
              ["利用料", `計画の作成とモニタリングに利用者負担は発生せず、所得にかかわらず無料（[京都市 Q&A](${SRC.kyotoQa})）`, "「利用料はかかりません」と最初の画面に書く。交通費などを求めないことも"],
              ["実施地域", `利用者は、住んでいる市町村以外が指定した事業所も使える（[京都市 Q&A](${SRC.kyotoQa})）`, "市町村名と、町・地区の範囲。隣の市の人を受けるかどうか"],
              ["対応できる障害と年齢", "事業所によって、子どものみ・大人のみ・障害の種別を限る場合がある", "計画相談支援・障害児相談支援のどちらを行うか、障害の種別、医療的ケアへの対応"],
              ["面談の方法", `電話やメールだけで本人と面談していない場合は報酬を算定できない（[京都市 Q&A](${SRC.kyotoQa})）`, "最初の面談は自宅か事務所か。オンラインを使う場面があればその範囲"],
              ["モニタリング", `期間は市町村が決める。2025年3月末で、計画相談支援は6か月ごと52.0%、3か月ごと35.7%、毎月5.4%（[厚生労働省](${SRC.mhlw68})）`, "「頻度は市が決め、受給者証に書かれます」と説明し、訪問の流れを書く"],
            ],
          },
          after: [
            "受け入れの範囲は、できないことも書きます。「医療的ケア児の計画は、いまは担当できる職員がいません」「△△町は月1回の訪問までです」のような文です。できないことを書くと合わない問い合わせが減り、AIも条件つきの質問に正確に答えられます。",
          ],
        },
        {
          heading: "セルフプランとの違いを書いたページを作る",
          paragraphs: [
            `「相談支援事業所が見つからない」「セルフプランでもいいの？」は、よく検索される悩みです。事業所のサイトで、中立に答えるページを作ります。セルフプランを出した場合はモニタリングが不要になること（[京都市 Q&A](${SRC.kyotoQa})）、つまり定期的に一緒に計画を見直す人がいなくなることを、事実として書きます。そのうえで、自分の事業所が受けられないときの相談先（市の障害福祉の窓口、基幹相談支援センター）を書きます。`,
            "このページは、受け付けを止めているときにも役に立ちます。「いまは受けられないが、ここに相談できる」という答えは、AIにも探す人にも誠実な答えです。",
          ],
        },
        {
          heading: "市の一覧・外の掲載情報と表記をそろえる",
          paragraphs: [
            `横浜市の一覧のテキスト版には、事業所名・住所・電話番号・FAX番号に加えて、実施地域・対応障害種別・営業日の列があります（[横浜市](${SRC.yokohama})）。AIは、自社のサイトと、こうした自治体の一覧、障害福祉サービス等情報公表システム、Googleビジネスプロフィールを読み比べます。表記がずれていると、どちらが正しいか判断できません。`,
          ],
          list: [
            "事業所の名前は、指定の届け出と同じ表記にする（「相談支援センター」「相談支援事業所」の違いも合わせる）。",
            "実施地域・対応障害・営業日を、市の一覧と同じ言葉で書く。違う場合は、市の窓口に変更を届け出る。",
            "市が受け入れ状況を集めるときに出した内容を、サイトにも同じ日に反映する。",
            "休止・廃止・移転のときは、サイトの1行目に書き、外の掲載情報も直す。",
          ],
        },
        {
          heading: "事例と職員紹介：特定されない書き方",
          list: [
            "相談支援専門員の人数、主任相談支援専門員の有無、持っている資格（社会福祉士・精神保健福祉士など）を書く。担当の人数は、受け入れの余裕を説明する根拠になる。",
            "支援の事例は、本人と家族の許可を取り、年齢・地域・障害名を組み合わせて特定されないように書く。許可を取った日を記録する。",
            "実在しない利用者の声や、生成AIで作った「利用者」の写真は使わない。作った例を載せるなら、例だと書く。",
            "「必ず希望のサービスにつなげます」「支給量を増やせます」のような結果の約束はしない。支給の決定は市町村が行う。",
          ],
        },
        {
          heading: "構造化データ：事業所をLocalBusiness、2つの相談支援をServiceで表す",
          paragraphs: [
            `schema.orgに、相談支援事業所を表す専用の型は見当たりません。事業所をLocalBusinessとして出し、計画相談支援と障害児相談支援をそれぞれServiceとして、providerでつなぐ形が無理のない方法です。実施地域はareaServedに入れます。Googleのローカルビジネスの構造化データでは、nameとaddressが必須です（[Google](${SRC.googleLocal})）。`,
            "受け付け状況は変わりやすいので、構造化データには入れず、更新日のある本文に書きます。次の例の○○と0の部分を、自分の事業所の情報に置き換えてください。",
          ],
          code: SCHEMA_JA,
        },
        {
          heading: "WordPressでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・Slim SEOはそのまま使えます。0.9.1からは、SEO SIMPLE PACKやVK All in One Expansion Unitとも、構造化データを重複させずに併用できます。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていればLocalBusinessとして出力されます。",
            "名称・住所・電話番号を、指定の届け出や市の一覧と同じ表記で入れます。説明の1文目に「○○市の指定特定相談支援事業所・指定障害児相談支援事業所」と書きます。",
            "サービスには「計画相談支援」「障害児相談支援」など、実際に行っているものだけを登録します。",
            "固定ページを「受け付け状況」「利用料と流れ」「実施地域」「対応できる障害」「セルフプランとの違いと相談先」「職員紹介」に分けます。受け付け状況のページは、更新する人と日を決めます。",
            "よくある質問を登録し、利用料のページなどにNurevo FAQブロック（または[nurevo_faq]ショートコード）を置きます。",
            "/llms.txt を開いて内容を確かめ、AEOスコアの画面で診断を実行して、足りない項目を埋めます。外からの見え方は[無料のAI可読性チェック](/check)で確かめます。",
          ],
          after: [
            "SEOプラグインを使っている場合、Nurevo AEOは2つ目の構造化データを出さず、足りない住所・電話番号・営業時間を既存のデータに足します。くわしくは[SEOプラグインに店舗情報を追加する方法](/guide/local-business-schema-seo-plugins)をご覧ください。上のJSON-LDの例は、プラグインを使わないサイト向けです。両方を入れると重複します。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "トップページの1文目に、計画相談支援・障害児相談支援のどちらを行うかと、地域がある。",
            "新規の受け付け状況が、大人と子どもに分けて、日付つきの文字で書かれている。",
            "受け付けを止めているときの再開の見込みと、ほかの相談先が書かれている。",
            "「利用料はかかりません」が、最初の画面で読める。",
            "実施地域が、市町村名と町・地区の範囲で書かれている。",
            "対応できる障害と年齢、医療的ケアへの対応が書かれている。",
            "最初の面談の場所と、申し込みからの目安の日数が書かれている。",
            "事業所名・実施地域・営業日が、市の一覧と同じ表記になっている。",
            "セルフプランとの違いを中立に説明したページがある。",
            "事例に許可の記録があり、本人が特定されない。",
          ],
        },
        {
          heading: "AIに出ているか、正しく答えているかを確かめる",
          paragraphs: [
            "「○○市 計画相談 新規受け付け」「○○市 障害児相談支援 空き」「△△町 相談支援事業所 精神障害」のように、地域と条件を組み合わせた質問を5〜10個作り、月に1回、ChatGPTやPerplexityに聞きます。名前が出たかだけでなく、受け付けの状態と日付、大人と子どもの区別、利用料が正しいかも記録します。間違いがあれば、回答の出典を開き、自社の古いページか、外の一覧かを見分けて直します。問い合わせの電話で「何を見て知りましたか」と聞くことも続けます。",
            "Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業所の名前は含めません）をPerplexityに投げ、名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、競合との比較と推移を見られます（現在はPerplexity）。どちらも回答の一部を見本として調べるものです。くわしくは[AIでの登場率の測り方](/guide/measure-ai-visibility)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "相談支援事業所のAI検索対策は、何から始めればいいですか？", a: "新規の受け付け状況を、計画相談支援と障害児相談支援に分けて、日付つきで本文に書くことからです。次に、実施地域、対応できる障害、利用料がかからないことを書き、名前・住所・電話番号を市の一覧や外の掲載情報とそろえます。" },
        { q: "計画相談支援に利用料はかかりますか？", a: `かかりません。サービス等利用計画の作成とモニタリングに利用者負担はなく、所得にかかわらず無料です。ページの最初の画面に書いておくと、AIにも探す人にも伝わります。[京都市：計画相談支援Q&A](${SRC.kyotoQa})` },
        { q: "受け付けを止めているときは、ページを消したほうがいいですか？", a: "残すことをおすすめします。「一時停止中（日付）」と再開の見込み、ほかの相談先を書いておくと、AIや外の一覧に残った古い「受け付け中」と見分けられ、探している人も次の行動がわかります。" },
        { q: "隣の市の人を担当できますか？", a: `利用者は、住んでいる市町村以外が指定した事業所も使えます（[京都市 Q&A](${SRC.kyotoQa})）。実際に訪問できる範囲を、市町村名と町・地区まで書いておくのが確実です。` },
        { q: "市の受け入れ状況の一覧に載っていれば、サイトに書かなくてもいいですか？", a: "両方あるのが理想です。市の一覧は時点がずれやすく、横浜市でもページとPDFで時点が違っていました。自社のサイトに日付つきの最新の状況があれば、AIも読む人も新しいほうを選べます。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。住所・連絡先・サービス・FAQの構造化データ、llms.txt、AIクローラの設定、AEOスコアは無料プランで使えます。有料プランは、常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すれば、ChatGPTに必ず紹介されますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、事業所の事実を正しく読める状態にして、出ているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIが事業所のサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラの状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unitはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・協賛関係にありません。この記事は法的な助言ではありません。",
    },
    en: {
      title: "AI Search for Disability Support Coordination Offices | Nurevo",
      description: "How a disability support coordination office gets dated intake status, service area, disabilities served and cost read correctly by AI search, with WordPress steps.",
      h1: "AI search for disability support coordination offices: getting intake status and service area read correctly",
      lead: "For an office that writes service plans for people with disabilities, AI search optimization (AEO) starts with one line: whether you are taking new people now, with a date, split into adults and children. Then state your service area, the disabilities and ages you support and what it costs, in plain text, using the same wording as your local authority's provider list. The first thing people want to know is \"will this office take me on?\", and most office websites do not answer it.",
      intro: [
        "Written December 18, 2026 (JST). The Japanese ministry and city documents cited here were checked that day. The rules described are those for Japan's designated consultation support offices: keikaku sodan shien (計画相談支援) for adults and shogaiji sodan shien (障害児相談支援) for children. If you run support coordination elsewhere, such as under Australia's NDIS, the intake template, page structure and checks still apply; replace the Japanese rules with your own scheme's.",
        "AI answers change from day to day and with the wording of the question. These steps make your facts readable. They do not guarantee that you appear in an answer or rank higher.",
      ],
      sections: [
        {
          heading: "Why intake status is the key fact for these offices",
          paragraphs: [
            `In Japan, using disability services requires a service plan. When no consultation support office can take someone on, the person or family writes the plan themselves, known as a \"self-plan\". At the end of March 2022, self-plans made up 15.6% of adult plans and 28.9% of children's plans ([Ministry of Health, Labour and Welfare, October 2023](${SRC.mhlw41})). The ministry's latest papers name ending \"unwanted self-plans\", written only because there is no office nearby, as a goal ([MHLW, November 2026](${SRC.mhlw68})).`,
            `In the same papers, 33.1% of adult offices and 36.3% of children's offices said they were at least somewhat short of staff. The standard is one specialist for an average of 35 people a month ([Kyoto City Q&A](${SRC.kyotoQa})), so offices fill up easily. That is why "can you take me?" is the first and most important fact for anyone searching.`,
          ],
        },
        {
          heading: "Who asks AI, and what they ask",
          paragraphs: [
            "It is not only people with disabilities and their families who look for an office. Hospital social workers and staff at service providers search on their behalf too. Decide which page answers each question.",
          ],
          table: {
            head: ["Who asks", "Example question", "Page that answers it"],
            rows: [
              ["The person or family", "\"Which offices in Example City are taking new people?\" \"Does a service plan cost anything?\"", "Intake status; cost"],
              ["Parents of a child", "\"We want to use a children's day service but cannot find an office to write the plan\"", "Children's service page; self-plan explained"],
              ["Hospital social worker", "\"An office that can write a plan for someone with a mental illness after discharge\"", "Disabilities supported; time to first meeting"],
              ["Service provider staff", "\"Is there an office that will visit Example Town?\"", "Service area, down to district"],
            ],
          },
          after: [
            `Google says there is no special structured data and no extra requirement for appearing in AI Overviews or AI Mode, and that ordinary SEO fundamentals apply ([AI features and your website](${SRC.googleAi})). The core of the work is having pages that answer questions combining area and conditions in plain text.`,
            `The NDIS gives participants similar questions to ask a support coordinator, including "How much do they charge?", "Do they work with people with your disability?" and "What is their cancellation policy?" ([NDIS](${SRC.ndis})). Your site should answer each of them before anyone has to call.`,
          ],
        },
        {
          heading: "Intake status: a date, adults and children apart, and conditions",
          paragraphs: [
            `Yokohama City publishes a list of how far each consultation support office in the city can take new people. It uses four levels: plenty of room, room, nearly full but possible depending on the case, and full. Free-text notes such as "we cannot take children" are added ([Yokohama City acceptance list](${SRC.yokohamaPdf})). For anyone searching, it is a very useful format.`,
            `Lists like this drift out of date. When we checked on December 18, 2026, Yokohama's page said the list was as of October 2026, while the PDF opened from the same page was titled as of August 2026 ([Yokohama City](${SRC.yokohama})). Authority lists are compiled every few months. A dated, current status on your own site lets both AI and readers pick the newer one. Using the same four levels as your authority makes comparison easy. Use the text below as page text, not as an image or a PDF.`,
          ],
          code: STATUS_EN,
          after: [
            "When you pause intake, keep the page. Write \"paused\" with the date, when you expect to reopen, and where else to ask (the city disability office or the core consultation support center). If an old \"open\" lingers in an AI answer or an outside listing, the date tells readers which is current.",
          ],
        },
        {
          heading: "Be exact about cost, area and the disabilities you support",
          paragraphs: [
            "Most questions to AI stack several conditions. Write each of these facts so that it can be answered in one sentence.",
          ],
          table: {
            head: ["What to state", "What the rules say (Japan)", "How to write it"],
            rows: [
              ["Cost", `Writing and reviewing the plan costs the user nothing, whatever their income ([Kyoto City Q&A](${SRC.kyotoQa}))`, "Put \"no charge to you\" on the first screen, and say you do not ask for travel costs"],
              ["Service area", `People may use an office designated by a municipality other than their own ([Kyoto City Q&A](${SRC.kyotoQa}))`, "Municipalities and the districts within them; whether you take people from the next town"],
              ["Disabilities and ages", "Some offices serve only children, only adults, or certain disabilities", "Which of the two services you run, which disabilities, and whether you can support medical care needs"],
              ["How you meet", `A plan cannot be billed if the specialist has only used phone or email and never met the person ([Kyoto City Q&A](${SRC.kyotoQa}))`, "Whether the first meeting is at home or at the office, and where online meetings are used, if at all"],
              ["Reviews (monitoring)", `The municipality sets the interval. At the end of March 2025, 52.0% of adult plans were reviewed every six months, 35.7% every three months and 5.4% every month ([MHLW](${SRC.mhlw68}))`, "Explain that the city sets the interval and it appears on the recipient certificate, then describe a review visit"],
            ],
          },
          after: [
            "Say what you cannot do as well: \"We currently have no specialist for children who need medical care\", \"Example Town: one visit a month at most\". This cuts enquiries that would not work out, and gives AI an accurate basis for questions with conditions.",
          ],
        },
        {
          heading: "Write a page that explains self-plans fairly",
          paragraphs: [
            `"I can't find an office" and "is a self-plan OK?" are common searches. Answer them neutrally on your own site. State the fact that with a self-plan there is no monitoring ([Kyoto City Q&A](${SRC.kyotoQa})), which means nobody reviews the plan with the family at set intervals. Then say where to turn when your office cannot take someone: the city disability office or the core consultation support center.`,
            "This page earns its place even when your intake is paused. \"We can't take you now, but you can ask here\" is an honest answer for AI and for readers.",
          ],
        },
        {
          heading: "Match the authority's list and other listings",
          paragraphs: [
            `The text version of Yokohama's list has columns for name, address, phone, fax, service area, disabilities supported and opening days ([Yokohama City](${SRC.yokohama})). AI compares your site with lists like this, the public information system for disability services and your Google Business Profile. When the wording differs, it cannot tell which is right.`,
          ],
          list: [
            "Use the office name exactly as it was registered for designation.",
            "Describe service area, disabilities and opening days in the same words as the authority's list. If they differ, file a change with the authority.",
            "When the authority asks for your intake status, put the same status on your site the same day.",
            "When you pause, close or move, say so in the first line of your site and fix outside listings too.",
          ],
        },
        {
          heading: "Case stories and staff: write so no one can be identified",
          list: [
            "State how many specialists you have, whether you have a senior specialist, and their qualifications (such as certified social worker or psychiatric social worker). Staff numbers explain how much room you have.",
            "Publish case stories only with permission from the person and family, and avoid combining age, area and diagnosis in a way that identifies someone. Record the date of permission.",
            "Do not use testimonials from people who do not exist, or AI-generated photos of \"clients\". If you show an invented example, say so.",
            "Do not promise outcomes such as \"we will get you the service you want\" or \"we can increase your hours\". In Japan the municipality decides what is granted.",
          ],
        },
        {
          heading: "Structured data: LocalBusiness for the office, a Service for each type of plan",
          paragraphs: [
            `We found no schema.org type made for consultation support offices. A sound approach is to publish the office as LocalBusiness and each of the two services as a Service, joined by provider, with the service area in areaServed. Google's local business structured data requires name and address ([Google](${SRC.googleLocal})).`,
            "Intake status changes often, so keep it out of the structured data and in page text with an update date. Replace the example values below with your own.",
          ],
          code: SCHEMA_EN,
        },
        {
          heading: "Setting it up in WordPress",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO and Slim SEO keep working. From 0.9.1 it also runs alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard choose \"Other\". This sets no business type, and the plugin publishes LocalBusiness when an address, phone number or opening hours are filled in.",
            "Enter the name, address and phone number exactly as registered with the authority. Start the description with the services you run and your area.",
            "Register only the services you actually run, such as service plans for adults or for children.",
            "Make separate pages for intake status, cost and steps, service area, disabilities supported, self-plans and where else to ask, and staff. Name the person and the day for updating intake status.",
            "Add your common questions, and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on pages such as cost.",
            "Open /llms.txt and read it, then run the diagnosis on the AEO score screen and fill the gaps. See how your site looks from outside with the [free AI readability check](/check).",
          ],
          after: [
            "When an SEO plugin is active, Nurevo AEO does not output a second set of structured data. It adds the missing address, phone and opening hours to what is already there. See [adding business details to SEO plugins](/guide/local-business-schema-seo-plugins). The JSON-LD above is for sites without such a plugin. Using both would duplicate it.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The first sentence of the home page says which services you run and where.",
            "Intake status is in text, with a date, separately for adults and children.",
            "When intake is paused, the expected reopening and other places to ask are given.",
            "\"No charge to you\" can be read on the first screen.",
            "The service area is given as municipalities and districts.",
            "Disabilities and ages supported, and medical care needs, are stated.",
            "Where the first meeting happens and roughly how long it takes to arrange are stated.",
            "Office name, area and opening days match the authority's list.",
            "There is a page that explains self-plans fairly.",
            "Case stories have a permission record and identify no one.",
          ],
        },
        {
          heading: "Check whether AI names you, and whether it is right",
          paragraphs: [
            "Write 5 to 10 questions that combine area and conditions, such as \"office in Example City taking new people for service plans\", \"children's service plan office with room in Example City\" or \"consultation support office in Example Town for mental illness\". Ask ChatGPT and Perplexity once a month. Record more than whether you were named: note whether the intake status and its date, the adult/child split and the cost were right. If something is wrong, open the source the answer cites and see whether it is an old page of yours or an outside list, then fix that. Keep asking callers how they found you.",
            "On the Free and Standard plans, Nurevo AEO asks Perplexity three questions built from your business type and area (never your name) once a month and records whether you were named or your site cited. The Pro plan (from $99 a month) adds beta AI visibility measurement with competitors and trends, on Perplexity for now. Both look at samples, not every answer. See [how to measure AI visibility](/guide/measure-ai-visibility).",
          ],
        },
      ],
      faqs: [
        { q: "Where should a consultation support office start with AI search?", a: "Start by writing your intake status in page text, with a date, separately for adults and children. Then state your service area, the disabilities you support and that there is no charge, and match your name, address and phone number with the authority's list and outside listings." },
        { q: "Does a service plan cost anything in Japan?", a: `No. Writing and reviewing the plan costs the user nothing, whatever their income. Saying so on the first screen helps both AI and readers. [Kyoto City: consultation support Q&A](${SRC.kyotoQa})` },
        { q: "Should we remove the page while intake is paused?", a: "We recommend keeping it. \"Paused\" with a date, the expected reopening and other places to ask lets readers tell your page from an old \"open\" left in an AI answer or an outside list, and tells them what to do next." },
        { q: "Can we take people from the next town?", a: `In Japan, people may use an office designated by a municipality other than their own ([Kyoto City Q&A](${SRC.kyotoQa})). Write the area you actually visit, down to municipality and district.` },
        { q: "If we are on the authority's intake list, do we still need it on our site?", a: "Ideally both. Authority lists drift out of date; in Yokohama the page and the PDF gave different dates. A dated, current status on your own site lets AI and readers pick the newer one." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for address, contact details, services and FAQ, plus llms.txt, AI crawler settings and the AEO score, are on the free plan. Paid plans add the always-current rule set (Standard, $20 a month) and beta AI visibility measurement (Pro, from $99 a month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will ChatGPT be sure to recommend us?", a: "No. AI answers vary, and no tool or method can guarantee appearance or ranking. What you can do is make your facts readable and keep checking whether you appear." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's site",
        body: "The free check needs no sign-up and shows the state of your structured data, llms.txt and AI crawler access. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI and Google of Google LLC. NDIS is a program of the Australian Government. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies or bodies. This article is not legal advice.",
    },
  },
};
