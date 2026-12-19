// Content page (all industries, B2B-leaning): how to write certifications,
// licences, memberships and awards (Privacy Mark, ISO 9001/27001, awards,
// "No.1" claims) so that AI search answers repeat them correctly - with the
// registration number, scope, validity and a link the reader can check - and
// what to do when they expire.
// Different from: company-profile-page-ai-search (the company page as a whole),
// person-profile-page-ai-search (people's qualifications), media-coverage-page
// -ai-search (press coverage), comparison-pages-ai-search (vs competitors),
// industry articles (licences specific to one trade). This one is about
// third-party marks and awards across industries.
//
// Written 2026-12-19 17時 (JST).
//
// Nurevo AEO facts (plugin 0.9.2 source and docs/developers.md):
// - The business node is built from name, url, description, address,
//   telephone, opening hours, email and the custom logo
//   (webmcp_canary_own_schema_bundle). There is no award / certification field
//   in the settings.
// - Filter webmcp_canary_business_node lets a site add properties; with Yoast
//   SEO, Rank Math, AIOSEO or Slim SEO active, the properties are merged into
//   that plugin's business node and values that plugin already sets win.
//
// Outside facts and where they were read (2026-12-18/19):
// - schema.org (development version V30.1, 2026-09-16): Organization has
//   award (Text, "An award won by or for this item"), hasCredential,
//   hasCertification (range Certification; used on Organization, Person,
//   Place, Product, Service), memberOf (Organization, ProgramMembership,
//   MemberProgramTier). schema.org/Certification itself could not be read, so
//   its properties are not listed in the article.
// - ISO help 375997 (2026-05-07): only ISO, members and TCs may use the ISO
//   logo; organizations should not use it to show certification status; use
//   the certification body's mark; wording like "certified to ISO 9001:2015";
//   do not imply ISO certified you.
// - iso.org/certification: ISO does not certify or issue certificates;
//   external certification bodies do; check with IAF CertSearch or the
//   certification / accreditation body.
// - JIPDEC PMK600 プライバシーマーク使用規約 (rev 1.5, 2024-02-19, in force
//   2024-05-08): registration number must be visible; on a website link the
//   mark to https://privacymark.jp/; partial grant needs scope wording; must
//   not suggest products/services/facilities are certified; former holders
//   must stop using it.
// - SGS (2026-09-30): certify the system, not the product; remove marks when
//   a certificate expires, is suspended or withdrawn.
// - 消費者庁 No.1表示に関する実態調査報告書 published 2024-09-26 (notice page).
//   The report's points as summarised by ネットショップ担当者フォーラム
//   (2024-10-09): fair comparison set, appropriate respondents, fair method,
//   claim matches results. The CAA survey page itself could not be read.
// Top articles read 2026-12-19: (en) Search Engine Land awards page
// (2023-01-09), Semrush AI search trust signals (2025-12-17), Yext brand
// certified facts (2026-04-17), BBB accreditation and AI search (undated),
// IMPACT 19 AI trust signals (upd 2026-12-07), Crazy Egg trust badges
// (2025-02-25), SGS (2026-09-30). (ja) 仁頼 E-E-A-T と GEO (upd 2026-12-07),
// freee Pマーク (upd 2025-10-23), ネットショップ担当者フォーラム No.1表示
// (2024-10-09).
// Not stated on purpose: how much certifications raise AI citation rates (no
// independent figure; Yext's own A/B test is a vendor test of its product and
// is only mentioned as such), Pマーク fees (the table seen is labelled
// 2019-10-01 and may be outdated), legal advice.

const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  schemaOrg: "https://schema.org/Organization",
  schemaHasCert: "https://schema.org/hasCertification",
  isoLogo: "https://help.iso.org/en/articles/375997-can-i-use-the-iso-logo",
  isoCert: "https://www.iso.org/certification.html",
  iafCertSearch: "https://www.iafcertsearch.org/",
  pmk600: "https://www.privacymark.jp/system/about/PMK600.pdf",
  pmark: "https://privacymark.jp/",
  caaNo1: "https://www.caa.go.jp/notice/entry/039459/",
  netshopNo1: "https://netshop.impress.co.jp/node/12962",
  sgs: "https://www.sgs.com/en-ae/news/2026/09/how-to-market-your-iso-management-system-certification",
  yext: "https://www.yext.com/blog/increase-your-trust-signal-to-llms-brand-certified-facts",
  sel: "https://searchengineland.com/create-awards-page-391081",
};

const JSONLD_JA = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.co.jp/#organization",
  "name": "株式会社サンプル",
  "url": "https://example.co.jp/",
  "award": [
    "○○市ものづくり大賞 優秀賞（2025年、○○市）",
    "○○協会 デザイン賞 入選（2024年）"
  ],
  "memberOf": {
    "@type": "Organization",
    "name": "一般社団法人○○協会",
    "url": "https://example-association.or.jp/"
  }
}
</script>`;

const JSONLD_EN = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Example Ltd",
  "url": "https://example.com/",
  "award": [
    "City of Example Manufacturing Award, Excellence Prize (2025, City of Example)",
    "Example Association Design Award, Shortlist (2024)"
  ],
  "memberOf": {
    "@type": "Organization",
    "name": "Example Trade Association",
    "url": "https://example-association.org/"
  }
}
</script>`;

const FILTER_JA = `// テーマの functions.php か、自作の小さなプラグインに書きます。
// Nurevo AEO の事業者のノードに、受賞歴と加盟団体を足す例。
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['award'] = array(
        '○○市ものづくり大賞 優秀賞（2025年、○○市）',
    );
    $node['memberOf'] = array(
        '@type' => 'Organization',
        'name'  => '一般社団法人○○協会',
        'url'   => 'https://example-association.or.jp/',
    );
    return $node;
}, 10, 2);
// 期限が切れた・脱退したら、ページの本文と同じ日にここからも消します。`;

const FILTER_EN = `// In your theme's functions.php or a small site plugin.
// Adds an award and a membership to Nurevo AEO's business node.
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['award'] = array(
        'City of Example Manufacturing Award, Excellence Prize (2025, City of Example)',
    );
    $node['memberOf'] = array(
        '@type' => 'Organization',
        'name'  => 'Example Trade Association',
        'url'   => 'https://example-association.org/',
    );
    return $node;
}, 10, 2);
// When something expires or you leave, remove it here on the same day
// you remove it from the page.`;

export default {
  slug: "certifications-awards-page-ai-search",
  targetQueries: [
    "認証 資格 受賞歴 ホームページ 書き方 AI検索",
    "プライバシーマーク ISO ホームページ 掲載 ルール",
    "受賞歴 No.1表示 AI 引用",
    "certifications page website AI search",
    "how to display ISO certification on website",
    "awards schema markup organization",
  ],
  related: ["company-profile-page-ai-search", "media-coverage-page-ai-search", "person-profile-page-ai-search", "comparison-pages-ai-search", "local-business-schema-seo-plugins"],
  locales: {
    ja: {
      title: "認証・資格・受賞歴のAI検索対策：Pマーク・ISOの書き方 | Nurevo",
      description: "Pマーク・ISO・許認可・受賞歴は、名前だけでなく発行元・番号・範囲・有効期限・確かめられるリンクを本文に書くと、AIに正しく伝わります。各制度の表示ルール、No.1表示の注意、構造化データ、期限切れの扱い。",
      h1: "認証・資格・受賞歴をAI検索に正しく伝える：Pマーク・ISO・受賞・No.1表示の書き方",
      lead: "認証や受賞歴をAIに正しく答えてもらうには、ロゴの画像を並べるのではなく、「何の認証か・誰が出したか・番号・対象の範囲・有効期限」を本文の文字で書き、発行元の検索ページなど第三者が確かめられる場所へリンクします。Pマークは登録番号を見える形で示し、ISOは「ISO 9001:2015 の認証を取得（認証機関名）」のように規格の版と認証機関まで書きます。期限が切れたものや、根拠の弱い「No.1」は載せないことが、AIに古い情報や誤った情報を答えさせない近道です。",
      intro: [
        "作成日：2026年12月19日（JST）。対象は、会社・店舗・医院・事務所のサイトを自分で更新している方と、それを任されている制作会社です。会社概要のページ全体の作り方は[会社概要ページのAI検索対策](/guide/company-profile-page-ai-search)、代表者や専門家の資格は[人物プロフィールのAI検索対策](/guide/person-profile-page-ai-search)、メディア掲載は[メディア掲載のページのAI検索対策](/guide/media-coverage-page-ai-search)にまとめています。この記事は、第三者から受けた「認証・登録・加盟・受賞」の書き方に絞ります。",
        "「Pマークを持っている会社を教えて」「ISO 27001 を取っている制作会社は？」のような質問に、AIの回答は日や聞き方によって変わります。この記事の手順は、AIが読む材料を正確にするためのもので、回答に出ることを保証するものではありません。法律の判断が要る場合は、制度の窓口や専門家に確かめてください。",
      ],
      sections: [
        {
          heading: "よく読まれている記事と、足りないこと",
          paragraphs: [
            "「受賞歴 ホームページ 書き方」「プライバシーマーク 掲載」「certifications page」「AI search trust signals」などで上位に出る日本語3本・英語7本を、2026年12月19日に読みました。英語では、Search Engine Land の受賞ページの作り方（2023年1月9日）、Semrush のAI検索の信頼のシグナル（2025年12月17日）、Yext（2026年4月17日）、BBB（日付なし）、IMPACT（2026年12月7日更新）、Crazy Egg のトラストバッジ（2025年2月25日）、SGS のISO認証の宣伝の仕方（2026年9月30日）。日本語では、仁頼の E-E-A-T と GEO（2026年12月7日更新）、freee のPマークの解説（2025年10月23日更新）、ネットショップ担当者フォーラムのNo.1表示の記事（2024年10月9日）です。",
            "「信頼の証拠を見せよう」「認証は機械が読める形で」という点はどの記事も共通していました。一方で、次の点は1本の記事では揃っていませんでした。",
          ],
          table: {
            head: ["足りない点", "この記事で書いていること"],
            rows: [
              ["「ロゴを並べる」で終わり、AIが読める文字の書き方がない", "認証1件ごとに書く6項目（名称・発行元・番号・範囲・期間・確かめ先）と、良い例・悪い例"],
              ["ISO・Pマークなど、制度ごとの表示のルールに触れていない（SGS以外）", "ISOのロゴを使わない、Pマークは登録番号を見せる、などを一次情報のリンクつきで"],
              ["受賞歴や「No.1」の根拠の示し方と、景品表示法の注意がない（AI検索の記事では皆無）", "消費者庁の調査報告（2024年9月26日公表）の要点と、AIに渡す前に確かめること"],
              ["期限が切れたとき・取り消されたときの扱いがない", "期限の台帳と、切れた日にページ・構造化データ・画像から消す手順"],
              ["構造化データは「schema を入れる」まで。WordPressでの入れ方がない", "award・memberOf・hasCertification の使い分けと、Nurevo AEO のフィルターでの足し方"],
            ],
            caption: "「認証を載せるとAIへの引用が◯%増える」という第三者の検証は見つかりませんでした。Yext は自社の製品の A/B テストの結果を公表していますが（[Yext](" + SRC.yext + ")、2026年4月17日）、販売元による自社製品のテストなので、この記事では数字を使っていません。",
          },
        },
        {
          heading: "答え：AIは認証や受賞歴をどう扱うか（分かっている範囲）",
          paragraphs: [
            "ChatGPT・Perplexity・GoogleのAIによる概要などは、検索で集めたページの本文を読んで答えを作ります。どのAIも「この認証を何点として扱う」とは公表していません。分かっているのは、AIがページの文字を読むこと、画像の中の文字やロゴの形は読まれないことがあること、同じ事実が複数の場所で一致しているほうが取り違えにくいこと、くらいです。",
            "そのため、やるべきことは「AIが読んでも、人が読んでも、同じ事実が取り出せる形にする」ことに尽きます。とくに認証には、名前が似ているもの（ISO 9001 と ISO 27001、Pマークと ISMS）や、会社の一部だけが対象のもの、期限があるものが多く、ロゴだけだとAIは「何を」「どこまで」「いつまで」を取り違えます。",
          ],
          list: [
            "名前だけ書く → 別の規格や別の会社と混ざる。",
            "画像だけ → 中の文字が読まれないことがある。代替テキストも「ロゴ」だけでは足りない。",
            "範囲を書かない → 「全社で取得」と読まれる（実際は1つの事業所だけ、など）。",
            "期限を書かない・消し忘れる → 期限切れの認証を、今も持っているものとして答えられる。",
          ],
        },
        {
          heading: "手順1：認証・登録・受賞を1件ずつ、6つの項目で書く",
          paragraphs: [
            "まず、持っているものを全部書き出します。許認可（建設業許可、古物商許可など）、第三者認証（ISO、Pマーク、ISMS）、公的な登録や認定、業界団体への加盟、受賞歴、資格を持つ人数です。1件ごとに次の6項目をそろえ、ページの本文に文字で書きます。",
          ],
          table: {
            head: ["項目", "書くこと", "例"],
            rows: [
              ["名称", "正式な名前と、規格なら版（年）", "ISO 9001:2015"],
              ["発行元", "認証機関・登録機関・主催者の正式名", "○○認証機構（認証機関）"],
              ["番号", "登録番号・認証番号・許可番号", "登録番号 第12345678号"],
              ["範囲", "対象の事業所・部門・業務", "本社および大阪事業所の○○の設計・製造"],
              ["期間", "取得日・有効期限（更新したら書き換える）", "初回 2019年4月、有効期限 2027年3月31日"],
              ["確かめ先", "発行元の検索ページや公表の一覧へのリンク", "認証機関の登録組織の検索"],
            ],
          },
          after: [
            "悪い例は「ISO取得」「各種認証取得」「受賞多数」です。AIはこの文から何も確かめられず、聞かれたときに推測で補うことになります。良い例は「ISO 9001:2015 の認証を取得しています（認証機関：○○認証機構、登録番号 ○○、対象：本社の○○の設計・製造、有効期限 2027年3月31日）。」のように、一文に6項目が入っている形です。",
          ],
        },
        {
          heading: "手順2：制度ごとの表示のルールを守る",
          paragraphs: [
            "認証や登録には、表示の仕方のルールがあるものが多く、守らないと使用の停止などの対象になります。AI検索のために書き方を変えるときも、このルールの範囲内で行います。代表的なものを、2026年12月に読んだ一次情報で確かめました。",
          ],
          table: {
            head: ["制度", "ルールの要点", "AI検索のために書き足すこと"],
            rows: [
              ["ISO（9001・14001・27001など）", "ISOは認証を行わず、認証書も出さない。認証は外部の認証機関が行う（[ISO](" + SRC.isoCert + ")）。認証を示すのにISOのロゴは使わず、認証機関のマークを使う。表記は「certified to ISO 9001:2015」のように規格番号と版を書き、ISOに認証されたと受け取れる書き方をしない（[ISOヘルプ](" + SRC.isoLogo + ")、2026年5月7日）", "認証機関の名前、対象の範囲、IAF CertSearch など確かめられる場所（[IAF CertSearch](" + SRC.iafCertSearch + ")）"],
              ["プライバシーマーク", "表示するときは登録番号を目で読める状態にする。ウェブサイトではマークを privacymark.jp へリンクする。事業の一部だけが対象なら範囲を書く。施設・商品・サービスそのものが認証されたように見せない。付与事業者でなくなったら使えない（[JIPDEC 使用規約 PMK600](" + SRC.pmk600 + ")、2024年5月8日施行）", "マークの画像の近くに、登録番号と対象の範囲を文字でも書く"],
              ["ISO認証の対象", "認証されるのはマネジメントシステムで、製品そのものではない。期限切れ・一時停止・取り消しのときはマークをすぐ外す（[SGS](" + SRC.sgs + ")、2026年9月30日）", "「この製品はISO認証品」ではなく「この製品を作る工場の品質マネジメントシステムが認証を受けている」と書く"],
              ["許認可（業法の許可・登録）", "業種ごとの法令や窓口の定めに従う（各業種の記事を参照）", "許可の種類・番号・許可した行政機関・有効期限"],
              ["受賞・表彰", "主催者のルールがあればそれに従う", "主催者・年・部門・賞の段階（大賞・入選など）と、主催者の発表ページへのリンク"],
            ],
            caption: "ルールは改定されることがあります。載せる前に、その制度の最新の規約を確かめてください。",
          },
        },
        {
          heading: "手順3：「No.1」「満足度◯%」は根拠を確かめてから載せる",
          paragraphs: [
            "受賞歴と並んでよく載っているのが「顧客満足度No.1」「地域で選ばれる店No.1」のような表示です。消費者庁は2024年9月26日に「No.1表示に関する実態調査報告書」を公表しました（[消費者庁](" + SRC.caaNo1 + ")）。報告書の考え方をまとめた記事では、合理的な根拠と言えるために、比較する商品やサービスの選び方、調査に答える人の選び方、調査の方法が適切で、表示の内容が調査の結果と合っていることが求められると整理されています（[ネットショップ担当者フォーラム](" + SRC.netshopNo1 + ")、2024年10月9日）。",
            "AI検索ではこの問題が大きくなります。ページに書いた「No.1」は、調査の条件（いつ・誰に・何と比べたか）が落ちたまま、AIの答えの中で「◯◯で一番の会社」とそのまま言い直されることがあるからです。条件を書かずに出した表示は、AIを通して条件のない主張として広がります。",
          ],
          list: [
            "調査の主体・時期・対象者・比較の範囲を、表示のすぐ近くに文字で書けないなら、載せない。",
            "イメージ調査（「使ってみたいと思う」など）を、実際に使った人の評価のように書かない。",
            "古い調査の「No.1」を何年も使い続けない。調査の年を書き、期限の台帳に入れる。",
            "判断に迷う表示は、消費者庁の資料を確かめ、必要なら専門家に相談する。",
          ],
        },
        {
          heading: "手順4：期限の台帳を作り、切れた日に全部の場所から消す",
          paragraphs: [
            "認証や許可には有効期限があり、更新しなければ使えなくなります。期限切れの表示が1か所でも残っていると、AIはそれを読んで「今も取得している」と答えることがあります。表示している場所は本文だけではありません。",
          ],
          table: {
            head: ["表示している場所", "見落としやすい点"],
            rows: [
              ["会社概要・認証のページの本文", "更新後の新しい有効期限への書き換え"],
              ["フッター・サイドバーのロゴ", "全ページに出るので、1か所直せば済むが、消し忘れると全ページに残る"],
              ["PDF（会社案内・カタログ・提案書）", "サイトに置いたままの古いPDF。検索やAIに読まれる"],
              ["構造化データ（award・memberOf など）", "ページの文字を消しても、JSON-LD に残っていることがある"],
              ["Googleビジネスプロフィール・ポータルサイト・SNSのプロフィール", "サイトの外は別に直す必要がある"],
              ["llms.txt", "手で書いた要約に認証を入れていれば、そこも直す"],
            ],
          },
          after: [
            "台帳には、名称・番号・有効期限・更新の審査の時期・表示している場所を書きます。期限の数か月前に更新の準備を始め、更新できたら新しい期限に書き換え、更新しなかったら期限の日に全部の場所から外します。",
          ],
        },
        {
          heading: "手順5：認証のページを1つ作り、ほかのページからリンクする",
          paragraphs: [
            "認証が3件以上ある場合や、取引先から審査で聞かれることが多い業種（BtoBの製造・ITサービス・個人情報を扱う業務）では、「認証・取り組み」のような1ページにまとめると、人にもAIにも読みやすくなります。Search Engine Land の記事も、受賞が多い場合は専用のページを作ることを勧めています（[Search Engine Land](" + SRC.sel + ")、2023年1月9日）。",
          ],
          list: [
            "ページの冒頭に、1〜2文で「何を持っているか」を書く（例：「当社は ISO 9001:2015 と ISO/IEC 27001:2022 の認証、プライバシーマークの付与を受けています。」）。",
            "その下に、手順1の6項目を1件ずつ、見出しか表で並べる。",
            "ロゴの画像には、名称と番号が分かる代替テキストを付ける（例：「プライバシーマーク 登録番号 第○○号」）。",
            "会社概要・サービスのページ・フッターから、このページにリンクする。",
            "よく聞かれる質問（「対象は全社ですか」「証明書の写しはもらえますか」）を、ページの下に短く書く。",
            "最終更新日を書き、認証を更新したら日付も変える。",
          ],
        },
        {
          heading: "構造化データ：award・memberOf・hasCertification の使い分け",
          paragraphs: [
            "schema.org の Organization には、受賞歴を書く award（文字）、加盟団体を書く memberOf、資格を書く hasCredential、認証を書く hasCertification（値は Certification 型。Organization・Person・Place・Product・Service に使える）があります（[schema.org Organization](" + SRC.schemaOrg + ")、[hasCertification](" + SRC.schemaHasCert + ")、2026年12月に確認）。",
            "これらは、検索結果の見た目を変えるためのものではなく、ページに書いた事実を機械で読める形でも渡すためのものです。どのAIがこれらのプロパティをどの程度使っているかは公表されていないので、本文を先に正しく書き、構造化データは本文と同じ内容だけを入れます。本文にない受賞を構造化データだけに書くことはしません。",
          ],
          code: JSONLD_JA,
          after: [
            "hasCertification は比較的新しいプロパティで、Certification 型の細かい項目は schema.org の Certification のページで確かめてから使ってください。分からない場合は、award と本文の6項目だけでも十分です。",
          ],
        },
        {
          heading: "WordPressでの手順",
          list: [
            "認証のページは固定ページで作り、6項目は表ブロックか見出しと段落で書く。画像だけのブロックにしない。",
            "フッターのロゴは、テーマのウィジェットやブロックで入れていることが多い。期限の台帳に「フッター」と書いておく。",
            "SEOプラグインの組織の設定（Yoast SEO・Rank Math など）には、受賞や認証の欄がないことが多い。足りないものは構造化データとして別に足す。",
            "[Nurevo AEO（無料のプラグイン）](" + WP_ORG + ")の管理画面には、受賞や認証の入力欄はありません。事業者のノードに足すときは、開発者向けのフィルター webmcp_canary_business_node を使います（下の例）。Yoast SEO・Rank Math・All in One SEO・Slim SEO が有効な場合は、そのプラグインの事業者のノードにまとめられ、そのプラグインがすでに出している値が優先されます。",
          ],
          code: FILTER_JA,
          after: [
            "書いたあとは、ページのソースか schema.org のバリデーター（validator.schema.org）で、本文と同じ内容が出ているかを確かめます。構造化データの重複や壊れの確かめ方は[SEOプラグインと店舗の構造化データ](/guide/local-business-schema-seo-plugins)にまとめています。",
          ],
        },
        {
          heading: "確かめ方",
          table: {
            head: ["確かめること", "やり方"],
            rows: [
              ["本文に6項目が文字で書かれているか", "ページを開き、画像を除いた文字だけで名称・番号・範囲・期限が分かるか読む"],
              ["発行元で確かめられるか", "書いたリンク先（認証機関の検索、IAF CertSearch、privacymark.jp）で番号を検索する"],
              ["期限切れのものが残っていないか", "台帳と、サイト内検索・PDF・構造化データを突き合わせる"],
              ["AIがどう答えるか", "ChatGPT・Perplexityで「（会社名）はプライバシーマークを持っていますか」「（会社名）のISOの認証の範囲は」と聞き、答えと出典を記録する"],
              ["サイトの外と一致しているか", "Googleビジネスプロフィール・業界団体の会員一覧・ポータルサイトの記載を見比べる"],
            ],
          },
          after: [
            "AIの答えが間違っていたら、出典として示されたページを見ます。自社の古いページやPDFが出典なら自社で直し、外のサイトなら、そのサイトの運営者に訂正を頼みます。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "持っている認証・許可・登録・加盟・受賞を、台帳に全部書き出した。",
            "1件ごとに、名称・発行元・番号・範囲・期間・確かめ先を本文に文字で書いた。",
            "ISOのロゴを使わず、規格番号と版、認証機関の名前を書いた。",
            "Pマークは登録番号を見える形で示し、privacymark.jp にリンクした。",
            "一部の事業所・部門だけが対象なら、その範囲を書いた。",
            "「No.1」「満足度◯%」は、調査の主体・時期・対象・比較の範囲を近くに書けるものだけにした。",
            "ロゴの画像に、名称と番号が分かる代替テキストを付けた。",
            "構造化データには、本文と同じ内容だけを入れた。",
            "期限の台帳に、表示している場所（本文・フッター・PDF・構造化データ・サイトの外）を書いた。",
            "ChatGPT・Perplexityで認証について聞き、答えと出典を記録した。",
          ],
        },
      ],
      faqs: [
        { q: "ロゴの画像を載せていれば、AIは認証を読み取れますか？", a: "読み取れないことがあります。画像の中の文字やマークの形は、AIに読まれるとは限りません。名称・番号・範囲・有効期限を本文に文字で書き、画像には内容が分かる代替テキストを付けてください。" },
        { q: "「ISO認証取得」と書くのはだめですか？", a: "規格が分からないので、AIも人も何の認証か判断できません。ISOのヘルプは「certified to ISO 9001:2015」のように規格番号と版を書くことを勧めています。ISOは自分では認証を行わないので、認証機関の名前も書いてください。" },
        { q: "構造化データに受賞歴を書けば、AIに出やすくなりますか？", a: "そうなるとは言えません。どのAIが award などのプロパティをどの程度使うかは公表されていません。本文に正しく書くことが先で、構造化データは同じ事実を機械で読める形でも渡すための補助です。" },
        { q: "期限が切れた認証は、「過去に取得」と書いて残してもいいですか？", a: "制度の規約を確かめてください。たとえばプライバシーマークは、付与事業者でなくなった者は使用してはならないと定められています。マークを外したうえで文章で触れる場合も、今は持っていないことがはっきり分かる書き方にしないと、AIが今も持っていると答えるおそれがあります。" },
        { q: "支店の1つだけが認証を受けています。どう書けばいいですか？", a: "対象の事業所・部門・業務を、認証の名前のすぐ近くに書きます。Pマークの使用規約も、一部だけが対象の場合は範囲を示すよう求めています。範囲を書かないと「全社で取得」と読まれやすくなります。" },
        { q: "業界団体への加盟も書いたほうがいいですか？", a: "加盟していることが事実で、団体の会員一覧などで確かめられるなら、書いておく価値があります。構造化データでは memberOf で表せます。脱退したら、本文と構造化データの両方から同じ日に外してください。" },
        { q: "他社の「No.1」の表示がAIの答えに出て、自社が比べられて困っています。", a: "他社の表示の当否はこの記事では判断できません。自社のページでは、比べられたときに確かめられる事実（認証の範囲、料金、対応地域など）を正確に書いておくことが、できる対策です。比較のページの書き方は別の記事にまとめています。" },
      ],
      relatedHeading: "あわせて読みたい",
      cta: {
        heading: "認証や会社の情報が、AIにどう読まれているか確かめる",
        body: "無料の診断は登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの扱いの状態がわかります。認証のページを直したあとの確認に使ってください。",
        label: "AIの読みやすさを無料で確かめる",
        href: "/check",
        secondary: { label: "無料のプラグインを入れてみる", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。ISOは国際標準化機構の名称です。プライバシーマークは一般財団法人日本情報経済社会推進協会（JIPDEC）の登録商標です。WordPressは WordPress Foundation、Yoast SEOは Yoast BV、Rank Mathは Rank Math の商標です。Nurevoはこれらの団体・企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Certifications and Awards in AI Search: ISO and Seals | Nurevo",
      description: "Write the issuer, number, scope, expiry and a link to check each certification or award in the page text so AI states it right. Also: marking rules, No.1 claims, schema.",
      h1: "Getting certifications, licences and awards right in AI search: how to write ISO, seals, awards and \"No.1\" claims",
      lead: "To have AI answers repeat your certifications and awards correctly, don't rely on a row of logos: write, in the page text, what the certification is, who issued it, its number, what it covers and when it expires, and link to a place where a third party can check it, such as the issuer's register. For ISO, write the standard and its edition and name the certification body (\"certified to ISO 9001:2015 by …\"). Leaving off expired marks and weakly supported \"No.1\" claims is the shortest way to keep AI from repeating old or wrong facts about you.",
      intro: [
        "Written 19 December 2026 (JST). For people who update their own company, shop, clinic or practice website, and the agencies that do it for them. For the company page as a whole see [company profile pages and AI search](/guide/company-profile-page-ai-search); for the qualifications of people see [person profile pages](/guide/person-profile-page-ai-search); for press coverage see [media coverage pages](/guide/media-coverage-page-ai-search). This guide covers only certifications, registrations, memberships and awards granted by third parties.",
        "AI answers to questions such as \"which agencies are ISO 27001 certified?\" change by day and by wording. The steps here make the material AI reads accurate; they do not guarantee that you will appear in an answer. Where a legal judgement is involved, check with the scheme operator or a professional.",
      ],
      sections: [
        {
          heading: "What the top articles cover, and what they miss",
          paragraphs: [
            "On 19 December 2026 we read seven English and three Japanese articles ranking for queries such as \"certifications page\", \"AI search trust signals\" and \"how to display ISO certification\": Search Engine Land on awards pages (9 January 2023), Semrush on AI search trust signals (17 December 2025), Yext (17 April 2026), BBB (undated), IMPACT (updated 7 December 2026), Crazy Egg on trust badges (25 February 2025) and SGS on marketing ISO certification (30 September 2026); in Japanese, Jinrai on E-E-A-T and GEO (updated 7 December 2026), freee on the Privacy Mark (updated 23 October 2025) and Netshop Tanto-sha Forum on \"No.1\" claims (9 October 2024).",
            "All of them agree that proof of trust should be visible and machine-readable. None of them puts the following together in one place.",
          ],
          table: {
            head: ["What is missing", "What this guide adds"],
            rows: [
              ["They stop at \"show the badges\" and say nothing about text AI can read", "Six facts to write for every certification (name, issuer, number, scope, dates, where to check), with good and bad examples"],
              ["Scheme rules for ISO, seals and marks are not covered (except by SGS)", "Don't use the ISO logo, show the Privacy Mark registration number and similar rules, linked to primary sources"],
              ["No guidance on backing up awards or \"No.1\" claims (none at all in the AI search articles)", "The points of Japan's Consumer Affairs Agency report (published 26 September 2024) and what to check before AI repeats a claim"],
              ["Nothing on what to do when a certificate expires or is withdrawn", "An expiry register and the places to remove it from on the day"],
              ["Structured data stops at \"add schema\"; no WordPress steps", "When to use award, memberOf and hasCertification, and how to add them with Nurevo AEO's filter"],
            ],
            caption: "We found no independent test showing that certifications raise AI citations by a given percentage. Yext has published an A/B test of its own product ([Yext](" + SRC.yext + "), 17 April 2026); because it is a vendor testing its own product, we do not use its figures here.",
          },
        },
        {
          heading: "The answer: how AI handles certifications and awards (as far as is known)",
          paragraphs: [
            "ChatGPT, Perplexity and Google's AI Overviews build answers from the text of pages they retrieve. None of them publishes how much weight a certification carries. What is known is that AI reads the text of a page, that text inside images and the shape of a logo may not be read, and that a fact stated the same way in several places is harder to get wrong.",
            "So the job comes down to making sure the same facts can be taken from the page by a person and by AI alike. Certifications make this harder than most facts: many have similar names (ISO 9001 and ISO/IEC 27001, the Privacy Mark and ISMS), many cover only part of a company, and all of them expire. With only a logo, AI can easily get the what, the how far and the until when wrong.",
          ],
          list: [
            "Name only: mixed up with another standard or another company.",
            "Image only: the text inside may not be read, and alt text that says \"logo\" does not help.",
            "No scope: read as \"the whole company is certified\" when only one site is.",
            "No expiry, or left up after expiry: the certificate is reported as current.",
          ],
        },
        {
          heading: "Step 1: write each certification, registration and award with six facts",
          paragraphs: [
            "Start by listing everything you hold: licences required by law in your trade, third-party certifications (ISO, the Privacy Mark, ISMS), official registrations, trade association memberships, awards and the number of qualified staff. For each item, write these six facts in the page text.",
          ],
          table: {
            head: ["Fact", "What to write", "Example"],
            rows: [
              ["Name", "The full name, and the edition (year) for a standard", "ISO 9001:2015"],
              ["Issuer", "The full name of the certification body, register or award organiser", "Example Certification Ltd (certification body)"],
              ["Number", "Registration, certificate or licence number", "Certificate no. 12345678"],
              ["Scope", "The sites, divisions or activities covered", "Design and manufacture of … at the head office and the Osaka site"],
              ["Dates", "First granted and expiry (update when renewed)", "First certified April 2019, valid until 31 March 2027"],
              ["Where to check", "A link to the issuer's search page or public list", "The certification body's register of certified organisations"],
            ],
          },
          after: [
            "Bad: \"ISO certified\", \"various certifications\", \"many awards\". AI can check nothing in these and has to guess when asked. Good: \"We are certified to ISO 9001:2015 (certification body: Example Certification Ltd, certificate no. …, scope: design and manufacture of … at the head office, valid until 31 March 2027).\" One sentence, six facts.",
          ],
        },
        {
          heading: "Step 2: follow each scheme's marking rules",
          paragraphs: [
            "Most certifications and registrations come with rules on how they may be shown, and breaking them can lead to suspension of use. Any rewording for AI search has to stay inside those rules. We checked the main ones against primary sources in December 2026.",
          ],
          table: {
            head: ["Scheme", "Key rules", "What to add for AI search"],
            rows: [
              ["ISO (9001, 14001, 27001 and others)", "ISO does not certify or issue certificates; external certification bodies do ([ISO](" + SRC.isoCert + ")). Do not use the ISO logo to show certification; use your certification body's mark. Write the standard and edition, as in \"certified to ISO 9001:2015\", and do not suggest ISO certified you ([ISO help](" + SRC.isoLogo + "), 7 May 2026)", "The certification body, the scope, and a place to check, such as [IAF CertSearch](" + SRC.iafCertSearch + ")"],
              ["Privacy Mark (Japan)", "When shown, the registration number must be legible. On a website, link the mark to privacymark.jp. If only part of the business is covered, state the scope. Do not make facilities, products or services look certified in themselves. A former holder may not use it ([JIPDEC rules PMK600](" + SRC.pmk600 + "), in force 8 May 2024)", "Write the registration number and scope in text next to the mark"],
              ["What ISO certification covers", "The management system is certified, not the product. Remove marks promptly if a certificate expires, is suspended or is withdrawn ([SGS](" + SRC.sgs + "), 30 September 2026)", "Write \"the quality management system of the plant that makes this product is certified\", not \"an ISO-certified product\""],
              ["Licences and registrations required by law", "Follow the law and the authority for your trade (see our industry guides)", "Type of licence, number, issuing authority and expiry"],
              ["Awards", "Follow the organiser's rules, if any", "Organiser, year, category and level (winner, shortlist) with a link to the organiser's announcement"],
            ],
            caption: "Rules change. Check the current rules of each scheme before publishing.",
          },
        },
        {
          heading: "Step 3: check the basis of \"No.1\" and \"98% satisfied\" before publishing",
          paragraphs: [
            "Next to awards, many sites carry claims like \"No.1 in customer satisfaction\" or \"the local favourite\". On 26 September 2024 Japan's Consumer Affairs Agency published a fact-finding report on No.1 claims ([CAA](" + SRC.caaNo1 + ")). A summary of the report explains that, for a claim to have a reasonable basis, the choice of what is compared, the choice of respondents and the survey method must all be appropriate, and the claim must match the results ([Netshop Tanto-sha Forum](" + SRC.netshopNo1 + "), 9 October 2024). Other countries have their own advertising rules; check the ones that apply to you.",
            "AI search makes this matter more. A \"No.1\" on your page can be restated in an AI answer as \"the best company for …\" with the survey conditions (when, who, compared with what) dropped. A claim published without its conditions spreads through AI as a claim without conditions.",
          ],
          list: [
            "If you cannot write who ran the survey, when, whom it asked and what it compared, right next to the claim, leave the claim off.",
            "Do not present an impression survey (\"would like to try\") as a rating by actual customers.",
            "Do not keep an old survey's \"No.1\" for years. Write the survey year and put it in the expiry register.",
            "When in doubt, read the regulator's material and ask a professional.",
          ],
        },
        {
          heading: "Step 4: keep an expiry register and remove expired items everywhere on the day",
          paragraphs: [
            "Certifications and licences expire, and once they lapse they may no longer be shown. If an expired mark survives in even one place, AI may read it and say you still hold it. The page text is not the only place it lives.",
          ],
          table: {
            head: ["Where it appears", "What is easy to miss"],
            rows: [
              ["The company or certifications page", "Updating the new expiry date after renewal"],
              ["Logos in the footer or sidebar", "Shown on every page, so one fix covers all, and one miss leaves it everywhere"],
              ["PDFs (brochures, catalogues, proposals)", "Old PDFs left on the site are read by search and AI"],
              ["Structured data (award, memberOf and so on)", "Removed from the text but still in the JSON-LD"],
              ["Google Business Profile, directories, social profiles", "Off-site copies must be fixed separately"],
              ["llms.txt", "If a hand-written summary mentions the certification, fix it there too"],
            ],
          },
          after: [
            "Record the name, number, expiry, renewal audit window and every place it is shown. Start renewal months ahead; when renewed, update the expiry; if not renewed, remove it from every place on the expiry date.",
          ],
        },
        {
          heading: "Step 5: put certifications on one page and link to it",
          paragraphs: [
            "If you hold three or more, or your customers ask about them in supplier reviews (B2B manufacturing, IT services, anyone handling personal data), one \"Certifications\" page is easier for people and AI to read. Search Engine Land also recommends a dedicated page when there are many awards ([Search Engine Land](" + SRC.sel + "), 9 January 2023).",
          ],
          list: [
            "Open with one or two sentences saying what you hold (for example: \"We are certified to ISO 9001:2015 and ISO/IEC 27001:2022.\").",
            "Below that, list each item with the six facts from Step 1, as headings or a table.",
            "Give each logo alt text that names the scheme and number.",
            "Link to the page from the company page, service pages and the footer.",
            "Answer common questions briefly at the bottom (\"Does it cover the whole company?\", \"Can we get a copy of the certificate?\").",
            "Show a last-updated date and change it when you renew.",
          ],
        },
        {
          heading: "Structured data: award, memberOf and hasCertification",
          paragraphs: [
            "schema.org's Organization has award (text) for awards, memberOf for memberships, hasCredential for credentials, and hasCertification (value type Certification; usable on Organization, Person, Place, Product and Service) for certifications ([schema.org Organization](" + SRC.schemaOrg + "), [hasCertification](" + SRC.schemaHasCert + "), checked December 2026).",
            "These do not change how search results look; they hand the facts on the page over in a machine-readable form as well. No AI provider says how much it uses these properties, so get the page text right first and put only the same facts in structured data. Never mark up an award that is not on the page.",
          ],
          code: JSONLD_EN,
          after: [
            "hasCertification is fairly new; check the Certification type's properties on schema.org before using it. If unsure, award plus the six facts in the text is enough.",
          ],
        },
        {
          heading: "WordPress steps",
          list: [
            "Build the certifications page as a regular page and write the six facts in a table block or headings and paragraphs, not an image-only block.",
            "Footer logos are often in a theme widget or block. Write \"footer\" in the expiry register.",
            "The organisation settings of SEO plugins (Yoast SEO, Rank Math and others) often have no fields for awards or certifications, so add them as structured data separately.",
            "[Nurevo AEO (free plugin)](" + WP_ORG + ") has no award or certification fields in its settings. To add them to its business node, use the developer filter webmcp_canary_business_node (example below). With Yoast SEO, Rank Math, All in One SEO or Slim SEO active, the properties are merged into that plugin's business node, and values that plugin already sets win.",
          ],
          code: FILTER_EN,
          after: [
            "Then check the page source or the schema.org validator (validator.schema.org) to see that the same facts as the text are output. For duplicates and errors, see [SEO plugins and local business structured data](/guide/local-business-schema-seo-plugins).",
          ],
        },
        {
          heading: "How to check",
          table: {
            head: ["What to check", "How"],
            rows: [
              ["The six facts are in the text", "Read the page ignoring images: can you tell the name, number, scope and expiry?"],
              ["The issuer confirms it", "Search the number at the link you gave (the certification body's register, IAF CertSearch, privacymark.jp)"],
              ["Nothing expired is left", "Compare the register with site search, PDFs and structured data"],
              ["What AI says", "Ask ChatGPT and Perplexity \"Is (company) ISO 27001 certified?\" or \"What does (company)'s ISO certification cover?\" and note the answer and sources"],
              ["Off-site copies agree", "Compare Google Business Profile, association member lists and directories"],
            ],
          },
          after: [
            "If an answer is wrong, look at the page cited as the source. If it is your own old page or PDF, fix it; if it is another site, ask its owner for a correction.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "Every licence, certification, registration, membership and award is in a register.",
            "Each has its name, issuer, number, scope, dates and where to check written in the page text.",
            "No ISO logo; the standard, edition and certification body are named.",
            "The Privacy Mark (if held) shows its registration number and links to privacymark.jp.",
            "If only some sites or divisions are covered, the scope says so.",
            "\"No.1\" and \"% satisfied\" claims appear only with who, when, whom and what was compared.",
            "Logos have alt text naming the scheme and number.",
            "Structured data holds only what the text says.",
            "The expiry register lists every place each item is shown (text, footer, PDFs, structured data, off-site).",
            "You asked ChatGPT and Perplexity about your certifications and recorded the answers and sources.",
          ],
        },
      ],
      faqs: [
        { q: "If we show the logo, can AI read the certification?", a: "Not reliably. Text inside images and the shape of a mark may not be read. Write the name, number, scope and expiry in text and give the image alt text that says what it is." },
        { q: "Is \"ISO certified\" wrong?", a: "It does not say which standard, so neither AI nor people can tell what it means. ISO's help recommends wording such as \"certified to ISO 9001:2015\". ISO does not certify anyone itself, so name the certification body too." },
        { q: "Will marking up awards make us appear more in AI answers?", a: "That cannot be said. No AI provider publishes how much it uses award or similar properties. The page text comes first; structured data is a supporting, machine-readable copy of the same facts." },
        { q: "Can we keep an expired certification as \"previously certified\"?", a: "Check the scheme's rules. The Privacy Mark rules, for example, say a former holder must not use the mark. If you mention it in text after removing the mark, make it unmistakable that you no longer hold it, or AI may report it as current." },
        { q: "Only one of our branches is certified. How do we write it?", a: "Put the sites, divisions or activities covered right next to the name. The Privacy Mark rules also require the scope to be shown when only part of the business is covered. Without a scope, it reads as company-wide." },
        { q: "Should we list trade association memberships?", a: "If the membership is real and can be checked, for example in the association's member list, it is worth writing. In structured data it is memberOf. When you leave, remove it from the text and the structured data on the same day." },
        { q: "A competitor's \"No.1\" claim shows up in AI answers and we are compared unfavourably.", a: "This guide cannot judge another company's claim. What you can do is state checkable facts accurately on your own pages (scope of certification, prices, service area) so a comparison has correct material to work from." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your certifications and company details",
        body: "The free check needs no sign-up: enter a URL to see the state of its structured data, llms.txt and AI crawler access. Use it after you rewrite your certifications page.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Try the free plugin", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI; Perplexity of Perplexity AI; Google of Google LLC. ISO is the name of the International Organization for Standardization. The Privacy Mark is a registered trademark of JIPDEC. WordPress is a trademark of the WordPress Foundation; Yoast SEO of Yoast BV; Rank Math of Rank Math. Nurevo is not affiliated with or endorsed by these organisations or companies.",
    },
  },
};
