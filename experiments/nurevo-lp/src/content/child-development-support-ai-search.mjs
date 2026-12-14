// Content page: AI search (AEO) for 児童発達支援・放課後等デイサービス
// (day services for children with disabilities or developmental needs in Japan).
// Industry page.
//
// Written 2026-12-14 (JST). Every claim about Nurevo AEO is one the plugin's
// readme makes (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/readme.txt,
// 0.9.2) or the setup wizard (includes/setup-wizard.php: the "Other" card sets
// no type, so the plugin publishes LocalBusiness when an address, phone or
// hours are set). Pro measurement runs on Perplexity.
//
// Outside facts, checked 2026-12-14 on the primary pages linked in the copy:
// - Okinawa Prefecture (updated 2025-04-01): from 2024-04-01 児童発達支援・放課後等
//   デイサービス・居宅訪問型児童発達支援 must write and publish a 支援プログラム;
//   five domains 健康・生活／運動・感覚／認知・行動／言語・コミュニケーション／人間関係・
//   社会性; publishing on SNS only also needs sending it to parents or posting it
//   where it can be seen; filing goes to the authority that designated the office.
// - Chiba Prefecture (updated 2025-01-24): from 2025-04-01 an office that has not
//   published and filed it gets 支援プログラム未公表減算 = 100分の85 of 所定単位数.
//   Sakai City (2025-07-22): same 85%; city-designated offices file with the city.
// - Okinawa Prefecture Q&A on 自己評価 (令和7年度): publish to parents about once a
//   year or more, by website or newsletter: 自己評価結果, 保護者からの事業所評価の
//   集計結果, 自己評価総括表; not filing the method and content -> 15% 減算; being
//   on the 情報公表システム does not replace per-office publication.
// - MHLW 障害児の利用者負担 and Nerima City (2025-07-10): in principle 10% of the
//   cost; monthly caps 0 / 0 / 4,600 / 37,200 yen; 一般1 = 所得割28万円未満
//   (roughly household income up to 9.2 million yen); free for 児童発達支援 etc.
//   from 2019-10-01, from the first April 1 after turning 3 until primary school;
//   放課後等デイサービス is not on Nerima's list; meals etc. are outside it.
// - Osaka Prefecture: 障害福祉サービス等情報公表システム, searchable by map, name,
//   address, service area; reporting is a legal duty (障害者総合支援法76条の3・
//   児童福祉法33条の18), update yearly; 未報告減算 100分の5 for 児童発達支援・
//   放課後等デイサービス.
// - schema-dts 2.1.0 (2026-12-14): ChildCare = "A Childcare center"; no type for
//   disability day services for children.
// - Google's "AI features and your website" and local business pages: as checked
//   for nursing-care-facility-ai-search (2026-11-14). No new Google claim here.
// Re-check these when you update the page, and update the date with them.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  googleLocal: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  okinawaProgram: "https://www.pref.okinawa.jp/kyoiku/shogaifukushi/1007022/1018793/1031873.html",
  chibaProgram: "https://www.pref.chiba.lg.jp/shoji/jigyoushamuke/jidou/shienprogram.html",
  sakaiProgram: "https://www.city.sakai.lg.jp/kosodate/hughug/shogai/jigyoshashitei/program.html",
  okinawaEvalQa: "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/038/146/01r7qa.pdf",
  mhlwFutan: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/shougaishahukushi/service/hutan2.html",
  nerimaFutan: "https://www.city.nerima.tokyo.jp/hokenfukushi/shogai/shogaiji/tuusyoriyousyafutan.html",
  osakaKouhyou: "https://www.pref.osaka.lg.jp/jigyoshido/jiritu_top/jyouhoukouhyou.html",
  localBusiness: "https://schema.org/LocalBusiness",
  childCare: "https://schema.org/ChildCare",
};

export default {
  slug: "child-development-support-ai-search",
  targetQueries: [
    "child development center AI search optimization",
    "pediatric therapy center ChatGPT visibility",
    "after-school program for children with disabilities schema",
    "放課後等デイサービス AI検索対策",
    "児童発達支援 ChatGPT 表示",
    "放課後等デイサービス ホームページ 集客",
  ],
  related: ["nursing-care-facility-ai-search", "faq-page-ai-search", "measure-ai-visibility", "appear-in-chatgpt", "local-business-schema-seo-plugins"],
  locales: {
    ja: {
      title: "放課後等デイサービス・児童発達支援のAI検索対策：支援内容と空き | Nurevo",
      description: "放課後等デイ・児童発達支援のAI検索対策は、支援プログラムと自己評価の公表、費用の上限と無償化、送迎、空き状況を本文で正確に書き、構造化データとそろえること。手順を解説。",
      h1: "放課後等デイサービス・児童発達支援のAI検索対策：支援プログラム・費用・送迎・空き状況をAIに正しく読ませる手順",
      lead: "放課後等デイサービスと児童発達支援のAI検索対策の中心は、保護者や相談支援専門員がAIに聞く「どんな支援をしているか」「月にいくらかかるか」「学校まで迎えに来てくれるか」「いま空きがあるか」に、ページ本文で条件と数字を書いて答えることです。この業種には、支援プログラム（5領域）と自己評価・保護者評価の結果を公表する決まりがあり、公表していないと報酬が減算されます。その公表ページをPDFだけで終わらせず、要点をHTMLの本文にも書くことが、AIに読まれる近道になります。",
      intro: [
        "作成日：2026年12月14日（JST）。都道府県・市・厚生労働省のページとschema.orgの型の一覧は同日に確認しました。制度の細かい運用は、指定を受けた自治体ごとに違うことがあります。必ず自分の事業所の指定権者の案内で確かめてください。",
        "AIの回答は日や聞き方によって変わります。この記事の対策は、AIが事業所の事実を正しく読める状態をつくるものです。AIの回答に必ず表示される・順位が上がることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "保護者と相談支援専門員はAIに何を聞くか",
          paragraphs: [
            "放課後等デイサービスや児童発達支援を探すのは、多くの場合、保護者と、計画を一緒につくる相談支援専門員です。AIへの質問は「◯◯市で土曜日も開いている放課後等デイ」「小学校まで迎えに来てくれるところ」「言葉の遅れがある3歳の子が通える児童発達支援」「医療的ケアが必要な子を受け入れる事業所」「いま空きがあるところ」のように、地域・年齢・支援の内容・送迎・空きが重なったものになりがちです。",
            "AIがこうした質問に事業所名を挙げるには、その条件を満たすことが文字で読み取れる必要があります。「一人ひとりに寄り添う療育」だけで支援の中身がない、送迎は「あり」だけで範囲がない、空きは「お問い合わせください」だけ、というページは、条件つきの質問の答えに使いにくくなります。",
            `Googleは、AI OverviewsやAI Modeに出るための追加の要件や特別な構造化データはなく、通常のSEOの基本が大切だとしています。[Google：AI features and your website](${SRC.googleAi})。この業種のAI検索対策も、裏技ではなく、保護者が判断に使う事実を正確に書くことが本体です。`,
          ],
        },
        {
          heading: "上位の記事に足りないこと",
          paragraphs: [
            "「放課後等デイサービス 集客」で上位に出る記事を読むと、ホームページ・Googleビジネスプロフィール・SNS・ポータルサイト・相談支援事業所への営業といった集客の手段はよく整理されています。一方で、AI検索（ChatGPTやPerplexityでの出方）、構造化データ、WordPressでの具体的な設定、そして支援プログラムや自己評価の公表義務をサイトでどう生かすかには、ほとんど触れていませんでした。英語圏の療育施設向けの記事も、地域SEOとレビュー集めが中心で、AIでの出方や子どもの写真の扱いには触れていないものが多くありました。",
            "この記事では、制度で公表が求められている情報を、そのまま「AIが読める事業所の説明」に使う、という順番で整理します。",
          ],
        },
        {
          heading: "公開しておきたい事実と、書き方",
          paragraphs: [
            "まず、サービスの種類を正式な名前で書きます。「児童発達支援（未就学児）」「放課後等デイサービス（小学生〜高校生）」「多機能型（児童発達支援・放課後等デイサービス）」のように、対象と組み合わせがわかる書き方にします。そのうえで、次の事実を本文に書きます。",
          ],
          table: {
            head: ["事実", "ページ本文での書き方", "注意点"],
            rows: [
              ["サービスの種類と定員", "児童発達支援・放課後等デイサービス・多機能型の別と、1日の定員", "「療育施設」だけだと、AIはどの制度のサービスか推測するしかない"],
              ["対象の年齢・学年", "「2歳〜就学前」「小学1年生〜高校3年生」など", "受け入れる障害や特性の範囲も、可・相談・対象外で分けて書く"],
              ["営業日と時間", "平日の放課後の時間、学校の長期休み・土曜日の時間、休業日", "学校がある日とない日で時間が違うなら、両方を書く"],
              ["送迎", "送迎する範囲（市区町村・学校名）、学校への迎え、自宅への送り", "「送迎あり」だけにせず、範囲外の扱いも書く"],
              ["支援の内容", "1日の流れと、5領域に沿った支援の例。支援プログラムへのリンク", "「必ず伸びる」など効果を約束する言い方はしない"],
              ["医療的ケアの受け入れ", "看護職員の配置の有無と、受け入れられるケアの種類", "受け入れられないケアも書く"],
              ["職員", "児童発達支援管理責任者、保育士・児童指導員、理学療法士・作業療法士・言語聴覚士などの職種と配置", "個人名は不要。資格の種類と人数で書く"],
              ["費用", "原則1割負担、月の上限額、3〜5歳の無償化の対象かどうか、おやつ代・教材費などの実費", "上限額は世帯の所得で決まると書き、具体額は公的な出典にリンク"],
              ["空き状況", "曜日ごとの空きの有無と、その情報の更新日", "更新日のない「空きあり」は古い情報と区別できない"],
              ["見学・体験・相談", "申し込み方法、所要時間、受給者証がなくても相談できるか", "相談支援事業所からの問い合わせ窓口も書く"],
            ],
          },
          after: [
            "支援の内容は、写真よりも文章が大切です。AIは写真の雰囲気からは「何をしているか」を読み取りにくく、保護者も文章で比べます。",
          ],
        },
        {
          heading: "支援プログラムの公表：義務のページを、AIが読める説明にする",
          paragraphs: [
            `児童発達支援・放課後等デイサービス・居宅訪問型児童発達支援の事業所は、2024年4月1日から、5つの領域（健康・生活、運動・感覚、認知・行動、言語・コミュニケーション、人間関係・社会性）とのつながりを明らかにした「支援プログラム」を作り、公表することが義務になりました。[沖縄県：支援プログラムの作成及び公表について](${SRC.okinawaProgram})`,
            `2025年4月1日以降、支援プログラムを公表して指定権者に届け出ていない事業所には「支援プログラム未公表減算」がかかり、所定単位数の100分の85で算定されます。[千葉県：支援プログラムの作成・公表](${SRC.chibaProgram})・[堺市：支援プログラム](${SRC.sakaiProgram})。届出先は事業所を指定した自治体（県・政令市・中核市など）です。沖縄県の案内では、SNSだけで公表する場合は保護者への送付などもあわせて行うよう求めています。`,
            "AI検索の面から見ると、支援プログラムは「この事業所はどんな支援をするのか」に答える、いちばん信頼できる一次情報です。ところが、様式に記入したPDFを1つ置くだけのサイトが少なくありません。PDFもAIに読まれることはありますが、要点が見出しのない表の中に埋もれると、保護者にもAIにも拾いにくくなります。次の形がおすすめです。",
          ],
          list: [
            "「支援プログラム」という固定ページをつくり、5領域ごとに見出しを立てて、日々の活動の具体例を2〜3文ずつ書く。",
            "作成日・見直し日を本文に書き、届出済みの様式PDFにもリンクする（PDFとHTMLの内容をそろえる）。",
            "トップページ・サービス紹介のページから「支援プログラム」へリンクし、llms.txtにもこのページを載せる。",
            "多機能型なら、サービスごとに分けて書く（沖縄県の案内では、サービスごとの作成が必要とされています）。",
          ],
        },
        {
          heading: "自己評価・保護者評価の結果も、年に1回以上公表する",
          paragraphs: [
            `児童発達支援・放課後等デイサービスでは、事業所の自己評価と保護者による評価の結果も、おおむね年に1回以上、ホームページや会報などで公表することになっています。沖縄県の令和7年度のQ&Aでは、公表するのは「自己評価結果」「保護者からの事業所評価の集計結果」「自己評価総括表」の3つで、公表の方法と内容を県に届け出ていないと所定単位数の15%が減算されるとしています。また、障害福祉サービス等情報公表システムで公表していても、事業所ごとの公表と届出は別に必要とされています。[沖縄県：自己評価結果等の公表に関するQ&A（PDF）](${SRC.okinawaEvalQa})`,
            "保護者評価の集計は、AIにとっても保護者にとっても、事業所の実際を知る数少ない材料です。数字だけでなく、「評価で指摘された点と、今年度どう改善したか」を本文に1段落で書いておくと、改善の姿勢まで伝わります。良い結果だけを抜き出したり、集計を書き換えたりしないでください。",
          ],
        },
        {
          heading: "費用の書き方：上限額と無償化を正確に",
          paragraphs: [
            `障害児通所支援の利用者負担は、原則としてサービスにかかった費用の1割で、世帯の所得に応じて月の上限額が決まっています。通所の場合、生活保護世帯と市町村民税非課税世帯は0円、市町村民税の所得割が28万円未満の世帯（収入がおおむね920万円以下）は4,600円、それ以外は37,200円です。[厚生労働省：障害児の利用者負担](${SRC.mhlwFutan})`,
            `また、2019年10月1日から、3歳から5歳までの子どもの児童発達支援などの利用者負担は無償化されています。期間は、満3歳になって初めての4月1日から小学校入学までの3年間です。おやつ代などの利用者負担以外の費用は対象外です。練馬区の案内では、無償化の対象に放課後等デイサービスは含まれていません。[練馬区：障害児通所支援の利用者負担](${SRC.nerimaFutan})`,
            "AIに「放課後等デイサービスはいくらかかる？」と聞かれたとき、事業所のページに「無料で通えます」とだけ書いてあると、誤った答えの材料になりかねません。「上限額は世帯の所得で決まります（0円・4,600円・37,200円）」「3〜5歳の児童発達支援は無償化の対象です」「おやつ代として1日◯円をいただきます」のように、条件と実費を分けて書きます。",
          ],
        },
        {
          heading: "公的な情報とサイトの事実をそろえる",
          paragraphs: [
            `事業所の情報は、障害福祉サービス等情報公表システム（WAM NET）にも載っています。地図・名称・所在地・サービス提供地域などで全国の事業所を検索できる仕組みで、事業者には都道府県等に報告する法律上の義務があり、登録内容は年に1回更新します。大阪府の案内では、報告していない場合の減算（児童発達支援・放課後等デイサービスは100分の5）も示されています。[大阪府：障がい福祉サービス等情報公表制度](${SRC.osakaKouhyou})`,
            "AIは、公表システム・自治体の事業所一覧・ポータルサイト・Googleビジネスプロフィール・自社サイトなど、複数の場所の情報を組み合わせて答えることがあります。事業所名の表記（「◯◯キッズ」と「◯◯kids」など）、住所、電話番号、営業時間、定員、サービスの種類が場所によって違うと、別の事業所として扱われたり、古い情報が答えに使われたりするおそれがあります。年1回の公表システムの更新と同じ日に、サイトとGoogleビジネスプロフィールも見直す、と決めておくと漏れが減ります。",
          ],
        },
        {
          heading: "書かないこと・載せないこと",
          list: [
            "「必ず発達が追いつく」「◯か月で話せるようになる」のような、効果を約束する言い方。",
            "保護者の同意を確かめていない子どもの写真・作品・名前。後ろ姿や手元でも、特定できるなら同意を取る。",
            "実在しない保護者の声や、本人の了承を得ていない体験談。",
            "他の事業所を名指しで比べたり、劣っているように書いたりすること。",
            "診断名だけを並べて「◯◯の子が対象」と言い切ること。受け入れの判断は面談で行うことも書く。",
          ],
          after: [
            "AIは、サイトに書かれた言葉をそのまま要約に使うことがあります。誇張した表現は、そのまま誤解を広げる材料になります。表現の規制や個人情報の扱いは、指定権者のガイドラインや専門家の助言で確かめてください。",
          ],
        },
        {
          heading: "構造化データ：障害児の通所支援を表す専用の型はない",
          paragraphs: [
            `schema.orgには、児童発達支援や放課後等デイサービスを表す専用の型がありません（2026年12月14日にschema.orgの型の一覧で確認）。[ChildCare](${SRC.childCare})という型はありますが、説明は「保育施設」で、障害福祉の通所支援とは制度も役割も違います。誤解を避けるため、事業所は[LocalBusiness](${SRC.localBusiness})として名前・住所・電話・営業時間・URLを出し、児童発達支援・放課後等デイサービスはサービスとして紐づけ、詳しい中身は本文に書くのが安全です。Googleのローカルビジネスの構造化データでは、nameとaddressが必須です。[Google：ローカルビジネスの構造化データ](${SRC.googleLocal})`,
            "空き状況や費用の細かい内容は変わりやすく、構造化データに入れる決まった場所もないため、本文の表で更新日と一緒に書くのが現実的です。",
          ],
        },
        {
          heading: "WordPressの事業所サイトでの設定手順",
          list: [
            `[WordPress.org](${WP_ORG})からNurevo AEO（無料）をインストールして有効化します。Yoast SEO・Rank Math・All in One SEO・Slim SEOはそのまま使えます。0.9.1からはSEO SIMPLE PACKやVK All in One Expansion Unitとも、構造化データを重複させずに併用できます。`,
            "初回の設定ウィザードで「その他」を選びます。業種の型を指定しない設定で、住所・電話番号・営業時間のどれかが入っていればLocalBusinessとして出力されます。事業所名・住所・電話番号・説明を、公表システムの登録内容と同じ表記で確認します。空欄の項目だけが既存の設定から補われ、入力済みの値は上書きされません。",
            "営業時間には、学校がある日の時間を入れ、長期休みや土曜日の時間は本文に書きます。",
            "設定画面で、児童発達支援・放課後等デイサービス・保育所等訪問支援など、提供しているサービスを登録し、保護者からよく聞かれる質問をFAQに入れます。FAQは、Nurevo FAQブロック（または[nurevo_faq]ショートコード）を置いたページのFAQPageに追加されます。",
            "「支援プログラム」「自己評価・保護者評価の結果」「費用と送迎」「空き状況（更新日つき）」を固定ページの本文に書き、届出済みのPDFにもリンクします。",
            "AEOスコアの画面で診断を実行し、不足をワンクリック修正で直します。外からどう見えるかは[無料のAI可読性チェック](/check)で確かめます。",
          ],
          after: [
            "SEOプラグインと一緒に使う場合、Nurevo AEOは2つ目の構造化データを出さず、SEOプラグインのグラフに足りない住所・電話番号・営業時間だけを足します。詳しくは[Yoast・Rank Math・AIOSEOに店舗情報を追加する方法](/guide/local-business-schema-seo-plugins)をご覧ください。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "サービスの種類（児童発達支援・放課後等デイサービス・多機能型）と定員が、正式な名前で書かれている。",
            "対象の年齢・学年と、受け入れの範囲（相談・対象外を含む）が書かれている。",
            "学校がある日・長期休み・土曜日の営業時間と休業日が書かれている。",
            "送迎の範囲（市区町村・学校名）と、範囲外の扱いが書かれている。",
            "支援プログラムが5領域ごとの見出しつきでHTMLの本文にもあり、作成日・見直し日と届出済みのPDFへのリンクがある。",
            "自己評価・保護者評価の結果（3つの資料）が、今年度の日付で公表されている。",
            "費用は、1割負担・月の上限額・無償化の条件・実費を分けて書き、公的な出典にリンクしている。",
            "空き状況に更新日がある。",
            "事業所名・住所・電話番号・営業時間が、公表システム・Googleビジネスプロフィール・構造化データで一致している。",
            "子どもの写真・作品は保護者の同意を確かめたものだけで、効果を約束する言い方がない。",
          ],
        },
        {
          heading: "AIに出ているかを確かめる",
          paragraphs: [
            "整えたあとは、保護者が聞きそうな質問を、地域・年齢・支援の内容・送迎・曜日の組み合わせで5〜10個つくり、ChatGPTやPerplexityに投げて、事業所が名前やURLで出るか、費用や送迎の範囲が正しく書かれているかを記録します。AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。測り方の詳細は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
            "Nurevo AEOでは、Free・Standardプランでも月に1回、業種と地域から作った3つの質問（事業所名は含めません）をPerplexityに投げ、回答に事業所の名前やサイトが出たかを記録します。Proプラン（月14,800円〜）では、ベータ版のAI登場率の計測で、AIの回答に事業所が出る割合を競合との比較・推移とあわせて見られます（現在の計測対象はPerplexity）。どちらも回答のサンプルを見るもので、すべての回答を観測するものではありません。",
          ],
        },
      ],
      faqs: [
        { q: "放課後等デイサービスのAI検索対策は、何から始めればいいですか？", a: "支援プログラムを5領域ごとの見出しつきでHTMLの本文に書くことと、対象年齢・営業時間・送迎の範囲・費用・空き状況（更新日つき）を文字で書くことからです。そのうえで、事業所名・住所・電話番号を公表システム・Googleビジネスプロフィール・構造化データでそろえます。" },
        { q: "支援プログラムはPDFで公表していれば十分ですか？", a: "公表の方法は指定権者の案内に従ってください。AIと保護者に読まれやすくするには、PDFに加えて、要点を5領域ごとの見出しで本文にも書き、PDFと内容をそろえておくのがおすすめです。" },
        { q: "構造化データの型は何を使えばいいですか？", a: "schema.orgには障害児の通所支援を表す専用の型がないため、LocalBusinessを使い、児童発達支援・放課後等デイサービスはサービスとして紐づけるのがおすすめです。ChildCareは保育施設を表す型なので、制度の違うこの業種には向きません。" },
        { q: "「無料で通えます」と書いてもいいですか？", a: "世帯の所得によって月の上限額が0円になる場合はありますが、すべての家庭が無料ではありません。3〜5歳の児童発達支援などは無償化の対象ですが、練馬区の案内では放課後等デイサービスは対象外で、おやつ代などの実費も対象外です。条件を分けて書いてください。" },
        { q: "空き状況を毎日更新できません。書かないほうがいいですか？", a: "曜日ごとの「空きあり」「キャンセル待ち」のような状態と、その情報の更新日を書くだけでも役に立ちます。更新できる頻度に合わせた書き方にしてください。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。事業所の住所・連絡先・営業時間・サービス・FAQの構造化データ、llms.txt、AIクローラ設定、AEOスコアは無料プランで使えます。有料プランは常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を追加するものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策すればChatGPTに事業所が必ず出ますか？", a: "いいえ。AIの回答は変動し、どのツールや対策でも表示や順位は保証できません。できるのは、AIが事業所の事実を正しく読める状態をつくり、出ているかを継続して確かめることです。" },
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
      title: "AEO for Child Development & After-School Day Services | Nurevo",
      description: "AEO for child development and after-school day services: publish your support program, evaluations, fees, transport and openings as text, and match your structured data.",
      h1: "AI search for child development and after-school day services: getting your support program, fees, transport and openings read correctly",
      lead: "For a child development center or an after-school day service for children with disabilities, AI search optimization comes down to answering, in plain text on your pages, what parents and care coordinators ask AI: what support you provide, what it costs each month, whether you pick children up from school, and whether you have openings. In Japan, these services must publish a support program covering five domains and the results of a yearly self-evaluation and parent evaluation, with fee reductions for offices that do not. Publishing those as readable HTML, not only as a PDF form, is one of the most direct ways to be understood by AI.",
      intro: [
        "Written December 14, 2026 (JST). The prefectural, city and Ministry of Health, Labour and Welfare pages and the schema.org type list were checked the same day. This guide uses Japan's system for 児童発達支援 (child development support) and 放課後等デイサービス (after-school day services). Local rules differ between the authorities that designate each office, so always check your own authority's guidance. The approach of writing verifiable facts as text applies anywhere.",
        "AI answers change from day to day and with how a question is phrased. The steps here make your facts readable to AI. They do not guarantee that you appear in AI answers or rank higher.",
      ],
      sections: [
        {
          heading: "What parents and care coordinators ask AI",
          paragraphs: [
            "The people looking for these services are usually parents and the care coordinator (相談支援専門員) who writes the child's service plan with them. Their questions combine several conditions: \"an after-school day service in my city that is open on Saturdays\", \"one that picks children up from school\", \"a child development center for a three-year-old with delayed speech\", \"one that accepts children who need medical care\", \"one with openings now\".",
            "For AI to name your office in answer to such a question, it has to be able to read that you meet those conditions. A page that says only \"support tailored to each child\" with no content, \"transport available\" with no area, or \"please contact us\" about openings is hard to use as an answer to a question with conditions.",
            `Google says there are no extra requirements or special structured data for appearing in AI Overviews or AI Mode, and that the usual SEO fundamentals apply. [Google: AI features and your website](${SRC.googleAi}). For these services, too, the work is not a trick: it is writing down, accurately, the facts parents use to decide.`,
          ],
        },
        {
          heading: "What the top-ranking guides leave out",
          paragraphs: [
            "The Japanese guides that rank for marketing an after-school day service cover the channels well: the website, the Google Business Profile, social media, directory sites and visits to care coordinators. They say little or nothing about AI search, structured data, concrete WordPress settings, or how to use the required publications on your own site. The English guides for ABA and pediatric therapy centers focus on local SEO and reviews, and most do not cover AI answers or consent for photos of children.",
            "This guide takes the information the rules already require you to publish and turns it into a description of your office that AI can read.",
          ],
        },
        {
          heading: "The facts to publish, and how to write them",
          paragraphs: [
            "Start by naming the service type exactly: child development support (preschool children), after-school day service (primary to high-school students), or a multi-function office that offers both. Then write the following on your pages.",
          ],
          table: {
            head: ["Fact", "How to write it on the page", "Watch out for"],
            rows: [
              ["Service type and capacity", "Which service(s) you provide and the daily capacity", "\"Therapy center\" alone leaves AI to guess which service it is"],
              ["Ages and grades", "\"Age 2 to school entry\", \"Grade 1 to the final year of high school\"", "Also state which needs you accept, consider case by case, or cannot serve"],
              ["Days and hours", "After-school hours on school days, hours in school holidays and on Saturdays, closed days", "If school days and holidays differ, write both"],
              ["Transport", "The area you cover (towns, school names), pick-up from school, drop-off at home", "Do not stop at \"transport available\"; say what happens outside the area"],
              ["Support content", "A typical day and examples for each of the five domains, linked to your support program", "Never promise outcomes such as \"your child will catch up\""],
              ["Medical care", "Whether a nurse is on staff and which kinds of care you can provide", "List the care you cannot provide, too"],
              ["Staff", "Roles and numbers: service manager, nursery teachers and child instructors, physical, occupational and speech therapists", "No personal names needed; give qualifications and counts"],
              ["Fees", "The 10% co-payment, the monthly cap, whether free care for ages 3 to 5 applies, and extra costs such as snacks", "Say the cap depends on household income and link the official source"],
              ["Openings", "Openings by weekday and the date this was last updated", "\"Openings available\" with no date cannot be told apart from stale information"],
              ["Visits and trials", "How to apply, how long it takes, whether families can consult before they have a certificate", "Give a contact route for care coordinators, too"],
            ],
          },
          after: [
            "For support content, text matters more than photos. AI cannot read what you actually do from the mood of a picture, and parents compare in words too.",
          ],
        },
        {
          heading: "The support program: turn a required page into something AI can read",
          paragraphs: [
            `Since April 1, 2024, offices providing child development support, after-school day services and home-visit child development support in Japan must write and publish a \"support program\" that shows how their support relates to five domains: health and daily living; movement and the senses; cognition and behavior; language and communication; and relationships and social skills. [Okinawa Prefecture: writing and publishing the support program (Japanese)](${SRC.okinawaProgram})`,
            `From April 1, 2025, an office that has not published its program and filed it with its designating authority has its fee calculated at 85% of the standard units. [Chiba Prefecture (Japanese)](${SRC.chibaProgram}) · [Sakai City (Japanese)](${SRC.sakaiProgram}). The filing goes to whichever authority designated the office (the prefecture or a designated or core city). Okinawa Prefecture adds that if you publish only on social media, you must also send the program to parents or post it where they can see it.`,
            "From an AI search point of view, the support program is the most reliable first-hand answer to \"what support does this office provide?\". Yet many sites only upload the filled-in PDF form. AI can read PDFs at times, but key points buried in a form with no headings are hard for both parents and AI to pick out. We suggest the following.",
          ],
          list: [
            "Create a \"Support program\" page with a heading for each of the five domains and two or three sentences of concrete everyday activities under each.",
            "State the date it was written and last reviewed, and link the filed PDF (keep the PDF and the HTML consistent).",
            "Link the page from your home page and service pages, and list it in llms.txt.",
            "If you run a multi-function office, write it separately for each service (Okinawa Prefecture's guidance requires one per service).",
          ],
        },
        {
          heading: "Publish your self-evaluation and parent evaluation at least once a year",
          paragraphs: [
            `These services must also publish the results of the office's self-evaluation and of the parents' evaluation, roughly once a year or more, on the website or in a newsletter. Okinawa Prefecture's 2025 Q&A lists three documents to publish (the self-evaluation results, the tally of parents' evaluations and the self-evaluation summary sheet) and says that not filing how and what you published leads to a 15% reduction in the standard units. It also says that listing on the national disclosure system does not replace publication and filing for each office. [Okinawa Prefecture: Q&A on publishing self-evaluation results (Japanese, PDF)](${SRC.okinawaEvalQa})`,
            "The parents' evaluation is one of the few sources, for AI and for parents, on what an office is really like. Add one paragraph in the page text about what the evaluation pointed out and what you changed this year. Do not pick out only the good results or alter the tally.",
          ],
        },
        {
          heading: "Writing fees accurately: the monthly cap and free care",
          paragraphs: [
            `The co-payment for day services for children with disabilities is in principle 10% of the cost, with a monthly cap set by household income. For day services, the cap is 0 yen for households on public assistance and those exempt from municipal resident tax, 4,600 yen for households whose income-based municipal tax is under 280,000 yen (roughly an annual income up to 9.2 million yen), and 37,200 yen for others. [MHLW: co-payments for children with disabilities (Japanese)](${SRC.mhlwFutan})`,
            `Since October 1, 2019, the co-payment for child development support and similar services for children aged 3 to 5 has been free, from the first April 1 after the child turns three until primary school entry. Costs other than the co-payment, such as snacks, are not covered. Nerima City's list of covered services does not include after-school day services. [Nerima City: co-payments for day services for children (Japanese)](${SRC.nerimaFutan})`,
            "If your page only says \"attendance is free\", it can become material for a wrong AI answer to \"how much does an after-school day service cost?\". Keep the conditions and extra costs apart: \"The monthly cap depends on household income (0, 4,600 or 37,200 yen)\", \"Child development support for ages 3 to 5 is free\", \"Snacks cost X yen per day\".",
          ],
        },
        {
          heading: "Keep the official record and your site consistent",
          paragraphs: [
            `Your office is also listed on Japan's disclosure system for disability welfare services (WAM NET), which lets anyone search offices nationwide by map, name, address and service area. Reporting to it is a legal duty, and the entry is updated once a year. Osaka Prefecture's guidance also lists a reduction for offices that do not report (5% for child development support and after-school day services). [Osaka Prefecture: disclosure system (Japanese)](${SRC.osakaKouhyou})`,
            "AI may combine information from several places: the disclosure system, the city's list of offices, directory sites, your Google Business Profile and your own site. If your name (for example in kana versus Latin letters), address, phone, hours, capacity or service type differs between them, you risk being treated as two offices or having outdated details used in answers. Decide to review your site and Business Profile on the same day you update the disclosure system each year.",
          ],
        },
        {
          heading: "What not to write or show",
          list: [
            "Promises of outcomes, such as \"your child will catch up\" or \"talking within X months\".",
            "Photos, artwork or names of children without confirmed parental consent. Get consent even for photos from behind or of hands if the child can be identified.",
            "Parent testimonials that do not exist, or stories used without the family's permission.",
            "Naming other offices in comparisons or describing them as worse.",
            "Listing diagnoses alone as \"who we serve\". Say that acceptance is decided in an interview.",
          ],
          after: [
            "AI sometimes uses the words on your site as they are in its summaries, so exaggeration spreads misunderstanding. Check advertising and privacy rules with your designating authority's guidelines or a qualified adviser.",
          ],
        },
        {
          heading: "Structured data: there is no type for these services",
          paragraphs: [
            `schema.org has no type for child development support or after-school day services for children with disabilities (checked against the schema.org type list on December 14, 2026). [ChildCare](${SRC.childCare}) exists, but it is described as a childcare center, which is a different service under different rules. To avoid confusion, mark up the office as a [LocalBusiness](${SRC.localBusiness}) with its name, address, phone, hours and URL, link the services you provide, and explain the details in the page text. Google's local business structured data requires name and address. [Google: local business structured data](${SRC.googleLocal})`,
            "Openings and fee details change often and have no set place in structured data, so a table in the page text with an update date is the practical choice.",
          ],
        },
        {
          heading: "Setting it up on a WordPress site",
          list: [
            `Install and activate Nurevo AEO (free) from [WordPress.org](${WP_ORG}). Yoast SEO, Rank Math, All in One SEO and Slim SEO keep working. From 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Other\". It sets no business type, and the plugin publishes LocalBusiness once an address, phone number or opening hours are set. Check the name, address, phone and description, written exactly as on the disclosure system. Only empty fields are filled from existing settings; values you entered are never overwritten.",
            "Enter your school-day hours as opening hours, and give holiday and Saturday hours in the page text.",
            "In the settings, add the services you provide (child development support, after-school day service, nursery visit support and so on) and put the questions parents ask most into the FAQ. The FAQ is added to the FAQPage on any page with the Nurevo FAQ block (or the [nurevo_faq] shortcode).",
            "Write \"Support program\", \"Self-evaluation and parent evaluation\", \"Fees and transport\" and \"Openings (with update date)\" as page text, and link the filed PDFs.",
            "Run the diagnosis on the AEO score screen and fix gaps with one-click fixes. See how your site looks from outside with the [free AI readability check](/check).",
          ],
          after: [
            "If you use an SEO plugin, Nurevo AEO does not output a second set of structured data. It only adds the address, phone and hours missing from the SEO plugin's graph. See [how to add local business details to Yoast, Rank Math and AIOSEO](/guide/local-business-schema-seo-plugins).",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The service type (child development support, after-school day service or multi-function) and capacity are named exactly.",
            "Ages and grades, and which needs you accept, consider or cannot serve, are stated.",
            "Hours on school days, in school holidays and on Saturdays, and closed days, are stated.",
            "The transport area (towns, school names) and what happens outside it are stated.",
            "The support program is in the page text with a heading per domain, a written and reviewed date, and a link to the filed PDF.",
            "The self-evaluation and parent evaluation results (three documents) are published with this year's date.",
            "Fees separate the 10% co-payment, the monthly cap, the conditions for free care and extra costs, with a link to an official source.",
            "Openings carry an update date.",
            "Name, address, phone and hours match across the disclosure system, Google Business Profile and structured data.",
            "Photos and artwork of children are used only with confirmed parental consent, and nothing promises outcomes.",
          ],
        },
        {
          heading: "Checking whether you appear in AI answers",
          paragraphs: [
            "Once the facts are in place, write five to ten questions a parent would ask, combining area, age, type of support, transport and days. Put them to ChatGPT and Perplexity and record whether your office appears by name or URL, and whether fees and the transport area are stated correctly. Answers change each time, so repeat the same questions at intervals. Our guide to [measuring AI visibility](/guide/measure-ai-visibility) explains how.",
            "Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your office's name) are put to Perplexity, and the plugin records whether the answers named you or cited your site. The Pro plan (from $99/month) adds AI visibility measurement in beta, showing how often you appear in AI answers, compared with competitors and over time (currently measured on Perplexity). Both look at samples of answers; neither observes every answer.",
          ],
        },
      ],
      faqs: [
        { q: "Where should an after-school day service start with AI search?", a: "Write your support program in the page text with a heading for each of the five domains, and state ages, hours, the transport area, fees and openings (with an update date) as text. Then make your name, address and phone match across the disclosure system, Google Business Profile and structured data." },
        { q: "Is publishing the support program as a PDF enough?", a: "Follow your designating authority's guidance on how to publish. To make it easy for AI and parents to read, also write the key points in the page text with a heading per domain, and keep the PDF and the page consistent." },
        { q: "Which structured data type should we use?", a: "schema.org has no type for these services, so use LocalBusiness and link child development support or after-school day services as services. ChildCare describes a childcare center, which is a different service under different rules." },
        { q: "Can we say attendance is free?", a: "The monthly cap is 0 yen for some households, but not for all. Child development support for ages 3 to 5 is free, but Nerima City's list does not include after-school day services, and extra costs such as snacks are not covered. Keep the conditions separate." },
        { q: "We cannot update openings every day. Should we leave them out?", a: "Showing a status by weekday, such as \"openings\" or \"waiting list\", with the date it was last updated is already useful. Choose a format you can keep current." },
        { q: "Is Nurevo AEO free?", a: `Yes. Structured data for your address, contact details, hours, services and FAQ, plus llms.txt, AI crawler rules and the AEO score, are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee our office appears in ChatGPT?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your facts easy for AI to read and keep checking whether you appear." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your office's website",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, no sign-up required. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK and VK All in One Expansion Unit are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
