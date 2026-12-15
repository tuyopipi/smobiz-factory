// Content page (every industry): a company, shop or product changes its name -
// what to do before, on and after the day so that AI search stops answering
// with the old one. The point of the page: the old name is not erased, it is
// turned into a dated bridge; and two decisions are easy to get wrong - the
// Google Business Profile (a real rename means closing the profile and making
// a new one) and the domain (changing it is a separate, optional move).
// Distinct from site-renewal-ai-search (URL changes in a redesign),
// fix-business-listings-ai-search (wrong facts in listings), the unmerged
// business-name-variations-ai-search (several spellings in use at once, no
// date), ai-visibility-drop-causes (diagnosing a fall over time).
//
// Written 2026-12-15 20時 (JST).
//
// Outside facts, read 2026-12-15:
// - Google Business Profile guidelines (answer/3038177): a "minor name
//   change", with the proper nouns, services and category unchanged, may keep
//   the profile; otherwise it is a new business, the old profile must be
//   marked closed and a new one created. Name = as on signs, site, stationery.
// - Google Business Profile "Edit your Business Profile" (answer/14368911):
//   edits are reviewed; a verified business that changes its name might need
//   to verify again. No time given.
// - Google site names (last updated 2026-12-09): automatic, cannot be set by
//   hand; WebSite markup on the home page; days to weeks; URL Inspection to
//   ask for a recrawl; a redirecting home page takes the target's name;
//   alternateName and, last in the list, the domain as fallbacks.
// - Google Organization markup (last updated 2026-12-11): alternateName =
//   another name the organization is commonly known by; legalName = registered
//   name when it differs from name.
// - Google site move with URL changes (last updated 2026-12-08): 301/308, keep
//   at least 1 year, at most 3 hops advised, no mass redirect to the home
//   page, most pages of a small or medium site take several weeks.
// - Change of Address tool (answer/9370220): domain or subdomain moves only;
//   180 days; owner of both properties on one account; every variant of the
//   old domain; keep paying for the old domain for at least a year; no chains.
// - OpenAI crawlers: OAI-SearchBot = search, GPTBot = training.
// - 法務省 minji06_00090: after a name-change registration the registry tells
//   the NTA; published in principle at 16:00 that day or 11:00 the next
//   working day, may be late; no separate filing for the number.
// - 国税庁 overview PDF (令和5年7月): the English form is not updated by the
//   registry change. Use pamphlet: change history is shown on the site.
//
// Nurevo facts (nurevo-webmcp.php, worker/aeo-sov.mjs, worker/pro-report.mjs):
// - The saved "Name" and URL fields win over the WordPress site title; they
//   are not overwritten when the site title changes. Saving the settings
//   clears the llms.txt cache. No field for alternateName: filter
//   webmcp_canary_business_node.
// - The tables of matches are the real output of buildBrandProfile() and
//   mentionsBrand() on the fictional names, 2026-12-15.
// - The Pro trend is keyed on engine, language and questions, so a rename does
//   not restart the line, but what counts as "named" changes that day.
//
// Not stated on purpose: how long AI answers take (no source gives data),
// whether reviews move to a new profile, the registration deadline and fee,
// whether Bing's Site Move tool still exists, that the 法人番号 never changes.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  gbp: "https://support.google.com/business/answer/3038177?hl=en",
  gbpJa: "https://support.google.com/business/answer/3038177?hl=ja",
  gbpEdit: "https://support.google.com/business/answer/14368911?hl=en",
  gbpEditJa: "https://support.google.com/business/answer/14368911?hl=ja",
  siteName: "https://developers.google.com/search/docs/appearance/site-names",
  siteNameJa: "https://developers.google.com/search/docs/appearance/site-names?hl=ja",
  org: "https://developers.google.com/search/docs/appearance/structured-data/organization",
  orgJa: "https://developers.google.com/search/docs/appearance/structured-data/organization?hl=ja",
  move: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
  moveJa: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=ja",
  coa: "https://support.google.com/webmasters/answer/9370220?hl=en",
  coaJa: "https://support.google.com/webmasters/answer/9370220?hl=ja",
  openai: "https://developers.openai.com/api/docs/bots",
  moj: "https://www.moj.go.jp/MINJI/minji06_00090.html",
  nta: "https://www.houjin-bangou.nta.go.jp/pc/oshirase/r05/images/houjinbangou_gaiyou.pdf",
  validator: "https://validator.schema.org/",
};

const jsonld = (o) => `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "${o.url}#organization",
      "name": "${o.name}",
      "alternateName": "${o.old}",
      "legalName": "${o.legal}",
      "url": "${o.url}"
    },
    {
      "@type": "WebSite",
      "@id": "${o.url}#website",
      "name": "${o.name}",
      "alternateName": ["${o.old}", "${o.domain}"],
      "url": "${o.url}",
      "publisher": { "@id": "${o.url}#organization" }
    }
  ]
}
</script>`;

const JSONLD_JA = jsonld({ url: "https://example.jp/", domain: "example.jp", name: "アサギファニチャー", old: "あさぎ工房", legal: "株式会社アサギファニチャー" });
const JSONLD_EN = jsonld({ url: "https://example.com/", domain: "example.com", name: "Larkhall Furniture", old: "Fernway Studio", legal: "Larkhall Furniture Ltd" });

const filter = (comment, old) => `// ${comment}
add_filter('webmcp_canary_business_node', function (array $node, array $settings) {
    $node['alternateName'] = '${old}';
    return $node;
}, 10, 2);`;

const htaccess = (comment, old, next) => `# ${comment}
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\\.)?${old.replace(/\./g, "\\.")}$ [NC]
RewriteRule ^(.*)$ https://${next}/$1 [R=301,L]`;

export default {
  slug: "company-rename-rebrand-ai-search",
  targetQueries: [
    "社名変更 AI検索 対策",
    "ChatGPT 旧社名 表示される",
    "店名変更 Googleビジネスプロフィール 手順",
    "rebrand AI search checklist",
    "ChatGPT still shows old company name",
    "company name change SEO and AI",
  ],
  related: ["site-renewal-ai-search", "fix-business-listings-ai-search", "company-profile-page-ai-search", "wikipedia-wikidata-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "社名変更・店名変更のAI検索対策：前後の作業手順 | Nurevo",
      description: "社名・店名・ブランド名を変えたあと、AIが古い名前で答え続けるのを減らす手順。告知ページの文例、Googleビジネスプロフィールの扱い、ドメインと転送、構造化データ、測り方。",
      h1: "社名変更・店名変更・ブランド変更のAI検索対策：変更の60日前から1年後までの作業手順",
      lead: "名前を変えたら、旧名をサイトから全部消すのではなく、「いつ、何から何に変わり、何は変わっていないか」を書いた告知ページを1つ作り、ずっと残してください。旧名で調べた人とAIが、新しい名前にたどり着く橋になります。そのうえで、名前の欄（サイトのタイトル、構造化データの name、SNSなど）は変更日にまとめて新しい名前に替えます。間違えやすいのは2つです。店名が大きく変わる場合、Googleビジネスプロフィールは名前の編集ではなく「閉業にして作り直し」が公式のルールであること。そして、ドメインの変更は社名変更と同じ日にしなくてよいことです。",
      intro: [
        "作成日：2026年12月15日（JST）。Google・OpenAI・法務省・国税庁の説明は、同じ日に確かめた内容です。",
        "AIの回答は日や聞き方で変わります。この手順は古い名前が出続ける原因を減らすためのもので、いつまでに新しい名前に替わるかは約束できません。例に出てくる会社と店は架空です。",
      ],
      sections: [
        {
          heading: "AIが古い名前で答える理由は3つ。直せるのは2つ",
          paragraphs: [
            "「ChatGPTがまだ旧社名を言う」と気づいたら、まず回答に出典のリンクがあるかを見ます。出典があるかないかで、打てる手が違います。",
          ],
          table: {
            head: ["理由", "見分け方", "できること"],
            rows: [
              ["自分のページに古い名前が残っている", "出典が自社サイト", "その日のうちに直せる。告知ページへのリンクも足す"],
              ["社外のページが古い（地図、名簿、取材記事など）", "出典が他社のサイト", "編集か依頼で直す。直らないものは告知ページで補う"],
              ["AIが学習した時点の情報で答えている", "出典がない。検索をオンにして聞き直すと答えが変わる", "直接は直せない。検索される情報を正しくして待つ"],
            ],
            caption: "Nurevo作成。1つの回答に複数の理由が重なることもあります。",
          },
          after: [
            `OpenAIは、検索用のクローラー（OAI-SearchBot）と学習用のクローラー（GPTBot）を分けて説明しています（[OpenAIの説明](${SRC.openai})）。社名変更のあとに大事なのは、新しい名前のページを検索用のクローラーが読めることです。ドメインを変える場合は、旧ドメインの robots.txt でクローラーを止めていないかも見てください。止めていると、転送に気づいてもらえません。`,
          ],
        },
        {
          heading: "最初に、どの変更かを決める：種類で作業が変わる",
          table: {
            head: ["変更の種類", "例（架空）", "変えるもの", "変えないもの"],
            rows: [
              ["会社名だけ", "株式会社あさぎ工房 → 株式会社アサギホールディングス。店名は同じ", "会社概要、法令に基づく表記、legalName", "店のビジネスプロフィール、店名、name"],
              ["店名・ブランド名", "あさぎ工房 → アサギファニチャー", "name、サイトのタイトル、地図、SNS", "住所・電話など、実際に変わっていない事実"],
              ["商品・サービス名", "「あさぎの椅子」→「ASAGI Chair」", "商品ページ、商品の構造化データ、取扱店の表記", "会社と店の名前。URLも変えずに済むなら変えない"],
              ["合併・事業の引き継ぎ", "別の会社が店を引き継いだ", "運営会社の記載、問い合わせ先、契約の案内", "店名が同じなら店の名前"],
            ],
          },
          after: [
            "この記事は、作業がいちばん多い「店名・ブランド名」を中心に説明します。ほかの3つは、表の「変えるもの」だけを同じ順番で進めてください。契約・登記・許認可の手続きは、司法書士や所管の窓口に確認してください。",
          ],
        },
        {
          heading: "先に決めること①：Googleビジネスプロフィールは編集か、作り直しか",
          paragraphs: [
            `「プロフィールの名前も新しくする」とだけ書いた解説もありますが、Googleのガイドラインは、名前の変わり方で扱いを分けています（[ガイドライン](${SRC.gbpJa})）。`,
          ],
          table: {
            head: ["名前の変わり方", "例（架空）", "Googleの扱い", "すること"],
            rows: [
              ["小さな変更：固有名詞とサービスの語が同じで、カテゴリも同じ", "家具工房あさぎ → あさぎ家具工房", "今のプロフィールのまま変更できる", "ビジネス情報の編集で名前を直す"],
              ["それ以外の変更", "あさぎ工房 → アサギファニチャー", "新しいビジネスとみなされる", "今のプロフィールを閉業にして、新しい名前で作る"],
            ],
            caption: "複数の拠点があるビジネスには別の条件もあります。判断の前にガイドラインの原文を確かめてください。例の当てはめはNurevoによるものです。",
          },
          after: [
            `プロフィールの名前は「看板などで実際に使っている名前」と決められています。看板がまだ古いうちに、先に新しい名前へ変えないでください。変更はGoogleの審査を経て反映され、オーナー確認をもう一度求められることがあります（[プロフィールの編集](${SRC.gbpEditJa})）。看板の写真や新しい名前の入った書類を手元に用意しておくと、確認に備えられます。`,
            "作り直しになる場合、クチコミがどう扱われるかは、このガイドラインには書かれていません。クチコミが多い店は、閉業にする前にGoogleのサポートへ問い合わせてください。",
          ],
        },
        {
          heading: "先に決めること②：ドメインも変えるか",
          paragraphs: [
            "社名が変わっても、ドメインは変えなくて構いません。変えなければ、URLの転送もSearch Consoleの申請も要りません。旧名がそのままドメインに入っていて、名刺や看板に載せるのに困る場合に、変更を考えます。",
            "変えるなら、名前の変更と同じ日にサイトの作り直しまで重ねないことをおすすめします。AIの回答や検索の表示が変わったときに、どれが原因かわからなくなるからです。URLごとの転送表の作り方は[サイトリニューアルのAI検索対策](/guide/site-renewal-ai-search)にあります。",
          ],
          list: [
            `転送は301か308で、ページごとに新しい同じ内容のページへ。全部をトップページに送らない。最低1年は続ける（[Googleのサイト移転の説明](${SRC.moveJa})）。`,
            `Search Consoleの「アドレス変更ツール」は、ドメインかサブドメインが変わるときだけ使う。旧ドメインは、www ありとなしを含めて、すべての形で申請する（[ツールの説明](${SRC.coaJa})）。`,
            "申請の前に、新旧どちらのドメインも同じGoogleアカウントで所有者の確認をすませる。ツールの効果は申請から180日間。",
            "旧ドメインの契約は、少なくとも1年は続けることをGoogleがすすめている。取引先の古いリンクや名刺が残る間は、それより長く持つほうが安全。",
          ],
          code: htaccess("旧ドメイン側の .htaccess（Apache）。WordPressの記述より上に書く", "old-example.jp", "example.jp"),
          after: [
            "この例は、パスをそのまま引き継ぐ場合だけに使えます。URLの形も変わるなら、1ページずつ対応を書きます。公開前に、トップ・料金・問い合わせの3ページで転送先を確かめてください。",
          ],
        },
        {
          heading: "告知ページの書き方：6つの事実と文例",
          paragraphs: [
            "お知らせの一覧に流れてしまう記事や、PDF1枚だけの告知では、半年後に旧名で調べた人に届きにくくなります。会社概要の下などに、消さない固定ページとして作ります。書くのは次の6つです。",
          ],
          list: [
            "変更日（年月日）。「このたび」だけで終わらせない",
            "旧名と新名。ふりがなと英語表記も",
            "変わったもの：会社名、店名、ドメイン、メールアドレスなど",
            "変わっていないもの：運営会社、住所、電話番号、担当者、契約、保証、ポイントなど",
            "理由を1〜2文",
            "旧名で予約・契約・購入した人がすること（何もしなくてよいなら、そう書く）",
          ],
          code: `あさぎ工房は、2026年4月1日に、店名を「アサギファニチャー」へ変更しました。

アサギファニチャー（英語表記：Asagi Furniture）は、あさぎ工房と同じ店です。
運営会社、住所、電話番号、職人は変わっていません。
変わったのは、店名、ロゴ、メールアドレスの3つです。

椅子のほかに机や棚の注文が増えたため、家具全般の店だと伝わる名前にしました。

あさぎ工房の名前でお渡しした保証書は、そのままお使いいただけます。
お客様の手続きは必要ありません。`,
          after: [
            "1文目だけを抜き出されても意味が通るように、旧名・新名・日付を1つの文に入れています。「旧あさぎ工房」と小さく添えるだけでは、いつ変わったのか、同じ店なのかがわかりません。",
            "予告を出すなら、「4月1日に変更します」と書いた文を、変更日に「変更しました」へ直す予定も入れておきます。未来の形の文が残ると、AIも人も、まだ変わっていないと読みます。",
          ],
        },
        {
          heading: "新しい名前に替える場所と、旧名を残す場所",
          paragraphs: [
            "一括置換で旧名をすべて消すと、橋も一緒に消えます。反対に、どこにでも「（旧あさぎ工房）」を付けると、どちらが今の名前かがぼやけます。場所で分けます。",
          ],
          table: {
            head: ["場所", "変更日からの書き方"],
            rows: [
              ["サイトのタイトル、ロゴ、ロゴの代替テキスト、フッター", "新しい名前だけ"],
              ["トップページの説明文", "新しい名前。「2026年4月にあさぎ工房から店名を変更しました」を1文だけ入れ、告知ページへリンク"],
              ["会社概要・沿革", "新しい名前と、変更した年月、旧名"],
              ["問い合わせ・予約・料金のページ", "新しい名前だけ。振込先の名義が違う期間は、その旨と期限を書く"],
              ["過去のお知らせ・プレスリリース", "本文は当時のまま。冒頭に「この記事の『あさぎ工房』は、現在の『アサギファニチャー』です」と足す"],
              ["お客様の声・取材記事の引用", "書き換えない。必要なら外側に注を付ける"],
              ["自動返信メール、請求書、PDF、求人票", "新しい名前。見落としが多いので一覧を作る"],
            ],
          },
        },
        {
          heading: "構造化データ：name を替え、旧名は alternateName へ",
          paragraphs: [
            `name に新しい名前、alternateName に旧名、legalName に登記の名前を入れます。Googleは alternateName を「組織の通称として知られている別の名前」、legalName を name と違うときの登記上の名前と説明しています（[Organizationの説明](${SRC.orgJa})）。旧名で呼ぶ人がいる間は、旧名も実際に知られている別の名前です。`,
          ],
          code: JSONLD_JA,
          after: [
            `検索結果に出る「サイト名」は、Googleが自動で決めるので、手で切り替えることはできません。トップページの WebSite の name を新しくし、Search ConsoleのURL検査でトップページの再クロールを頼みます。変わるまで数日から数週間かかることがあります（[サイト名の説明](${SRC.siteNameJa})）。例のように alternateName の最後にドメイン名を入れておくと、新しい名前が選ばれないときの予備の候補になります。`,
            "ドメインを変えていないなら、@id の文字列は替えません。同じ会社の情報が続いていると示すためです。",
            `書き終えたら、[Schema Markup Validator](${SRC.validator}) で文法を確かめます。旧名は、構造化データだけでなく、告知ページなど人が読む本文にも書いてあるようにします。`,
          ],
        },
        {
          heading: "60日前から1年後までの作業表",
          table: {
            head: ["時期", "すること", "できたと言える状態"],
            rows: [
              ["60〜30日前", "変更の種類、ビジネスプロフィールの扱い、ドメインを決める。旧名で検索し、載っている場所を一覧にする。AIに6つの質問をして答えを保存する", "一覧に「自分で直す・頼む・直せない」の印がある"],
              ["30〜7日前", "告知ページ、構造化データ、メールの文面を下書きする。転送をテスト環境で試す。取引先・業界団体へ変更日を知らせる", "変更日に公開するものが全部下書きにある"],
              ["変更日", "告知ページを公開。サイトのタイトル、name、ロゴ、フッター、自動返信メールを替える。SNSの名前を替える。ドメインを変えるなら転送を始める", "トップ・会社概要・告知ページの3つが新しい名前で一致している"],
              ["翌日〜7日", "トップと告知ページの再クロールを頼む。看板を替えたらビジネスプロフィールの作業をする。予約サイト、地図、求人、決済画面の店名を直す", "一覧の「自分で直す」が全部終わっている"],
              ["2〜4週間後", "業界団体、商店街、仕入先、取材記事へ修正をお願いする。AIに同じ6問を聞き、出典の古いページを一覧に足す", "頼んだ日と返事の記録がある"],
              ["3か月後・6か月後", "6問を聞き直す。旧名だけの答えの出典を直す", "旧名だけの答えが減っているか、原因がわかっている"],
              ["1年後", "旧ドメインへのアクセスを見て、契約を続けるか決める。告知ページは残す", "転送を止める・続けるの理由が書いてある"],
            ],
            caption: "時期はNurevoの目安です。登記や許認可の期限ではありません。",
          },
          after: [
            `日本の会社が商号の変更を登記すると、法務局から国税庁へ通知され、法人番号公表サイトには、原則として登記完了日の16時か翌稼働日の11時に載ります。法人番号のための別の届け出は要りません（[法務省](${SRC.moj})）。ただし英語表記は登記の変更では直らず、会社が登録し直す必要があります（[国税庁の資料](${SRC.nta})）。`,
            "掲載先ごとの直し方は[AIの答えの間違いを直す手順](/guide/fix-business-listings-ai-search)に、Wikipediaやウィキデータに項目がある場合の注意は[WikipediaとウィキデータのAI検索対策](/guide/wikipedia-wikidata-ai-search)にまとめています。",
          ],
        },
        {
          heading: "WordPressでの手順",
          list: [
            "バックアップを取る。旧名の入った投稿を、管理画面の検索欄で探して一覧にする。一括置換は、沿革や引用まで変えてしまうので最初の手段にしない。",
            "固定ページで告知ページを作り、下書きにしておく。変更日の朝に公開するなら予約投稿を使う。",
            "「設定 → 一般」の「サイトのタイトル」と「キャッチフレーズ」を新しくする。",
            "SEOプラグインの、サイト名・組織名・別名の欄を直す。タイトルのひな形に旧名を直接書いていないかも見る。",
            "ロゴ画像を替え、代替テキストも直す。フッターの文字は、テーマの設定やウィジェットに入っていることが多い。",
            "お問い合わせフォームの自動返信、ネットショップの注文メール、送信者名を直し、自分あてに1通送って確かめる。",
            "キャッシュを消し、ログアウトした状態でトップページのソースを開いて、旧名を検索する。残っているのが、意図した場所だけなら終わり。",
          ],
          after: [
            `[Nurevo AIO（無料）](${WP_ORG})を使っている場合は、プラグインの設定の「名前」も直してください。保存してある名前は、WordPressのサイトのタイトルを変えても自動では変わりません。この欄の値が、会社・店の構造化データの name と llms.txt の見出しになります。ドメインを変えたときは、サイトのURLの欄も直します。設定を保存すると、llms.txt は新しい内容で作り直されます。`,
            "旧名を入れる欄はないので、必要なら上のコードを子テーマの functions.php などに足します。Yoast SEO・Rank Math・All in One SEO・Slim SEO を使っていて、そちらで別名を入れられるなら、コードは要りません。SEO SIMPLE PACK、VK All in One Expansion Unit とは0.9.1から併用できます。",
          ],
          code: filter("会社・店の情報に、旧名を別名として足す", "あさぎ工房"),
        },
        {
          heading: "切り替わりの測り方：「出た・出ない」ではなく4つに分ける",
          paragraphs: [
            "社名変更のあとは、名前が出たかどうかだけを数えると間違えます。旧名で紹介された答えも、自分の店が選ばれてはいるからです。変更の前、1か月後、3か月後、6か月後に、次の6問をChatGPT・Perplexity・GoogleのAIモードで聞き、答えを4つに分けて記録します。",
          ],
          list: [
            "「あさぎ工房はどんな店？」（旧名）",
            "「アサギファニチャーはどんな店？」（新名）",
            "「あさぎ工房は閉店した？」（閉業と間違われていないか）",
            "「あさぎ工房とアサギファニチャーは同じ店？」（つながり）",
            "「あさぎ工房の電話番号は？」（古い連絡先が出ないか）",
            "「○○市で木の家具を注文できる店は？」（名前を入れない質問）",
          ],
          table: {
            head: ["答えの種類", "意味", "次にすること"],
            rows: [
              ["新名だけ", "切り替わった", "そのまま"],
              ["両方（「旧あさぎ工房」など）", "つながりが伝わっている", "変更日と住所が合っているかを見る"],
              ["旧名だけ", "まだ古い情報を使っている", "出典を開く。自社なら直し、社外なら依頼する"],
              ["どちらも出ない", "名前以外の問題かもしれない", "変更前の答えと比べる"],
            ],
            caption: "切り替わりの割合 ＝（新名だけ＋両方）÷（新名だけ＋両方＋旧名だけ）。例：18回のうち新名だけ6・両方4・旧名だけ5・なし3なら、10÷15で約67%。数字は計算の例です。",
          },
          after: [
            "質問の数が少ないので、割合は数ポイントの上下で判断せず、旧名だけの答えの出典が減ったかを見てください。回数や質問の選び方は[AIでの登場率の測り方](/guide/measure-ai-visibility)で説明しています。",
          ],
        },
        {
          heading: "計測ツールを使う人へ：名前を替えた日に、数え方も変わる",
          paragraphs: [
            "登場率を自動で測るツールは、登録した名前が答えの中にあるかを調べています。名前を登録し直すと、同じ答えでも数え方が変わります。Nurevoの照合プログラムに架空の店を登録して、実際に動かした結果が次の表です（2026年12月15日）。ドメインは asagi-kobo のまま変えていません。",
          ],
          table: {
            head: ["AIの答えの中の書き方", "旧名で登録", "新名で登録し直した後"],
            rows: [
              ["「あさぎ工房」は、木の家具を作る会社です。", "○", "×"],
              ["「アサギファニチャー」（旧：あさぎ工房）は…", "○", "○"],
              ["アサギファニチャーは家具の会社です。", "×", "○"],
              ["詳しくは asagi-kobo の公式サイトを…", "○", "○"],
            ],
            caption: "○は「名前が出た」と数えた答え。Nurevoの照合の結果で、AIの側の判断ではありません。",
          },
          after: [
            "新しい名前に替えた直後は、AIがまだ旧名で紹介していると、登場率が急に下がって見えることがあります。店が選ばれなくなったとは限りません。変更日をグラフの横に書き、旧名で紹介された答えは手で数えて補ってください。",
            "ドメインに旧名が入っている場合は、反対のことも起こります。ドメインの名前も照合に使うので、旧名がローマ字だと、旧名だけの答えを「出た」と数えることがあります。",
            "Nurevoの無料のAIチェック（接続したFree・Standardのサイトで月1回、Perplexityに3問）とPro（月14,800円〜、ベータ版）は、店名を入れない質問で、名前が出たかを数えます。Proの計測は現在Perplexityが対象で、ChatGPTは設定され次第です。",
          ],
        },
        {
          heading: "よくある失敗",
          list: [
            "旧名をサイトから全部消した：旧名で聞かれたAIが頼れるのが、社外の古いページだけになる。",
            "告知がお知らせの1記事かSNSの投稿だけ：時間がたつと見つけにくい。固定ページにする。",
            "看板より先に地図の名前を変えた：実際に使っている名前という決まりに合わない。",
            "旧ドメインをすぐ解約した：転送が止まり、他社のサイトからのリンクも切れる。",
            "旧名のSNSアカウントを放置した：2つの店があるように見える。名前を変えられるなら変え、変えられないなら最後の投稿とプロフィールに移転先を書く。",
            "「日本初」「旧名より大幅に充実」などの宣伝を告知ページに詰め込んだ：必要なのは日付と事実。",
          ],
        },
        {
          heading: "チェックリスト",
          list: [
            "会社名・店名・商品名のどれが変わるのかを決めた",
            "ビジネスプロフィールを編集するか作り直すかを、ガイドラインで確かめた",
            "ドメインを変えるかどうかを、名前の変更とは別に決めた",
            "告知ページに、変更日・旧名・新名・変わったもの・変わっていないものがある",
            "告知ページは固定ページで、トップページか会社概要からリンクしている",
            "構造化データの name が新しい名前、alternateName に旧名がある",
            "サイトのタイトル、SEOプラグイン、Nurevoの「名前」が同じ",
            "自動返信メール、請求書、PDF、求人票も見た",
            "変更前の6問の答えを保存した",
            "旧ドメインの更新日と、転送を続ける期間を決めた",
          ],
        },
      ],
      faqs: [
        { q: "社名を変えてから、AIの答えが新しい名前になるまでどのくらいかかりますか？", a: "決まった期間はありません。AIの各社は期間を公開しておらず、解説記事にある「60〜120日」「3〜6か月」などの数字にも、根拠のデータは見つかりませんでした。Googleの検索結果のサイト名は、数日から数週間かかることがあると公式に説明されています。1か月後、3か月後、6か月後に同じ質問をして、出典を見ながら進めてください。" },
        { q: "旧社名は、いつまでサイトに残せばよいですか？", a: "告知ページと沿革には、期限を決めずに残すことをおすすめします。古い名刺や記事で旧名を知った人は、何年たっても旧名で調べるからです。一方、タイトル・ロゴ・フッター・プロフィールの名前の欄は、変更日から新しい名前だけにします。" },
        { q: "ChatGPTに「社名が変わりました」と伝えれば直りますか？", a: "会話の中で伝えても、ほかの人への答えが変わるとは限りません。回答の評価ボタンで間違いを知らせることはできますが、いつ直るかは示されていません。自社の告知ページと、出典に出てくる社外のページを直すほうを先に進めてください。" },
        { q: "ドメインを変えないと、AI検索で不利になりますか？", a: "不利になるという公式の説明は見つかりませんでした。旧名の入ったドメインのままでも、トップページと告知ページに新しい名前とのつながりを書けば、人にもAIにも事実は伝えられます。ドメインを変えるかどうかは、名刺や看板での使いやすさと、転送を長く続けられるかで決めてください。" },
        { q: "店名の変更と同時に、移転や業種の変更もします。告知は1ページでよいですか？", a: "1ページで構いませんが、名前・住所・業種のそれぞれについて、変更日と変更前後を分けて書いてください。「リニューアルしました」だけでは、どの情報が古くなったのかが伝わりません。移転で地図の住所を変えると、オーナー確認を求められます。" },
        { q: "旧名を別の会社が使い始めたら、どうすればよいですか？", a: "告知ページに「2026年4月以降の『あさぎ工房』という名前の店は、当店とは関係ありません」のように、日付を区切って事実だけを書きます。相手を悪く書く必要はありません。商標や契約の問題は、弁理士や弁護士に相談してください。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "変更の前と後に、AIがサイトをどう読めるか確かめる",
        body: "登録不要の無料チェックにURLを入れると、会社・店の構造化データと llms.txt があるか、AI検索のクローラーが読めるかがわかります。変更日の前と後に1回ずつ使うと、抜けに気づけます。WordPressなら、無料のプラグインで新しい名前を構造化データと llms.txt にそろえて出せます。",
        label: "無料でサイトをチェック",
        href: "/check",
        secondary: { label: "WordPressプラグインを無料で入れてみる", href: WP_ORG },
      },
      footnote: "Google、Googleビジネスプロフィール、Search Console は Google LLC、ChatGPTは OpenAI、Perplexityは Perplexity AI の商標です。WordPress、Yoast SEO、Rank Math、All in One SEO、Slim SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、ならびに本文で紹介した各社の名称は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業と提携・協賛関係にありません。例に使った会社名・店名は架空のものです。",
    },
    en: {
      title: "Rebrand and AI Search: Company Name Change Checklist | Nurevo",
      description: "Changed your company, shop or brand name? How to stop AI answering with the old one: announcement page, Google Business Profile, domain, schema and tracking.",
      h1: "Changing your company or brand name: an AI search checklist from 60 days before to one year after",
      lead: "When you rename a business, do not delete every trace of the old name. Publish one permanent page that says when the name changed, from what to what, and what stayed the same. It is the bridge that takes people and AI from the old name to the new one. Then switch every name field (site title, name in structured data, social profiles) to the new name on the same day. Two decisions are easy to get wrong. Under Google's rules, a real change of shop name means closing your Business Profile and creating a new one, not editing it. And a new name does not force you to change your domain.",
      intro: [
        "Written December 15, 2026 (JST). The Google and OpenAI pages cited here were read the same day.",
        "AI answers change from day to day and with the wording of the question. These steps remove reasons for the old name to keep appearing. They cannot promise a date by which it will stop. The businesses in the examples are fictional.",
      ],
      sections: [
        {
          heading: "Why AI still uses your old name: three causes, two you can fix",
          paragraphs: [
            "If ChatGPT still calls you by your former name, first look for a source link in the answer. What you can do depends on whether there is one.",
          ],
          table: {
            head: ["Cause", "How to recognise it", "What you can do"],
            rows: [
              ["Your own pages still carry the old name", "The cited source is your site", "Fix it today, and link to the announcement page"],
              ["Other sites are out of date (maps, directories, articles)", "The cited source is someone else's site", "Edit it or ask. Let the announcement page cover what never gets fixed"],
              ["The AI is answering from what it learned in training", "No source. The answer changes when you turn search on and ask again", "Nothing directly. Correct what search can find, then wait"],
            ],
            caption: "Compiled by Nurevo. One answer can have more than one cause.",
          },
          after: [
            `OpenAI describes separate crawlers for search (OAI-SearchBot) and for training (GPTBot) ([OpenAI](${SRC.openai})). After a rename, what matters most is that the search crawler can read the pages with your new name. If you move to a new domain, check the robots.txt on the old one too. A crawler that is blocked there never sees the redirect.`,
          ],
        },
        {
          heading: "Name the kind of change first",
          table: {
            head: ["Kind", "Example (fictional)", "What changes", "What stays"],
            rows: [
              ["Company name only", "Fernway Studio Ltd becomes Fernway Group Ltd. The shop name is the same", "About page, legal notices, legalName", "The shop's Business Profile, shop name and name"],
              ["Shop or brand name", "Fernway Studio becomes Larkhall Furniture", "name, site title, maps, social profiles", "Address, phone and every other fact that did not change"],
              ["Product or service name", "Fernway Chair becomes Larkhall One", "Product page, product markup, retailer listings", "Company and shop names, and the URL if you can keep it"],
              ["Merger or new owner", "Another company takes over the shop", "Who runs it, contact details, contract notices", "The shop name, if it is unchanged"],
            ],
          },
          after: [
            "This guide follows the second row, which involves the most work. For the others, do only what the third column lists, in the same order. Check registration, licences and contracts with a lawyer or the relevant authority.",
          ],
        },
        {
          heading: "Decision 1: edit your Google Business Profile or replace it?",
          paragraphs: [
            `Some rebrand checklists stop at "update your Business Profile". Google's guidelines treat two kinds of name change differently ([guidelines](${SRC.gbp})).`,
          ],
          table: {
            head: ["Change", "Example (fictional)", "How Google treats it", "What to do"],
            rows: [
              ["Minor: the proper nouns, the services in the name and the category all stay the same", "Fernway Studio becomes The Fernway Studio", "The same profile can be kept", "Edit the name in your business information"],
              ["Anything else", "Fernway Studio becomes Larkhall Furniture", "It is considered a new business", "Mark the existing profile as closed, then create one with the new name"],
            ],
            caption: "Businesses with several locations have further conditions, so read the original before deciding. The examples are our own reading of the rule.",
          },
          after: [
            `The profile name has to be the one you really use on signs and stationery, so do not change it while the old sign is still up. Google reviews edits before they go live, and a verified business that changes its name might have to verify again ([editing your profile](${SRC.gbpEdit})). Have photos of the new sign and documents with the new name ready.`,
            "The guidelines do not say what happens to reviews when you replace a profile. If yours matter to you, ask Google support before you mark anything as closed.",
          ],
        },
        {
          heading: "Decision 2: do you need a new domain?",
          paragraphs: [
            "You can keep your domain after a rename. If you do, there are no redirects to build and nothing to file in Search Console. Consider a move when the old name is in the domain and you would not want it on a business card.",
            "If you do move, we suggest not redesigning the site on the same day. When answers or rankings shift, you will want to know which change caused it. For a page-by-page redirect map, see [AI search and site redesigns](/guide/site-renewal-ai-search).",
          ],
          list: [
            `Redirect each page to its equivalent with a 301 or 308, not everything to the home page, and keep the redirects for at least a year ([Google on site moves](${SRC.move})).`,
            `Use Search Console's Change of Address tool only when the domain or subdomain changes, and submit every variant of the old domain, with and without www ([tool help](${SRC.coa})).`,
            "Verify ownership of both domains under the same Google account first. The tool's effect lasts 180 days from the request.",
            "Google recommends paying for the old domain for at least a year. Keep it longer while old links and printed cards are still in circulation.",
          ],
          code: htaccess("Old domain's .htaccess (Apache), above any WordPress rules", "old-example.com", "example.com"),
          after: [
            "This works only when the paths stay the same. If your URLs change shape, map them one by one. Test the home, pricing and contact pages before launch.",
          ],
        },
        {
          heading: "The announcement page: six facts and a template",
          paragraphs: [
            "A news post that scrolls out of sight, or a single PDF, will be hard to find when someone looks up the old name six months later. Make a permanent page, for example under About, and include these six things.",
          ],
          list: [
            "The date of the change: day, month and year",
            "The old name and the new name, with any other-language forms",
            "What changed: company name, shop name, domain, email addresses",
            "What did not: owner, address, phone, team, contracts, warranties",
            "The reason, in a sentence or two",
            "What people who booked, signed or bought under the old name need to do, even if the answer is nothing",
          ],
          code: `Fernway Studio changed its name to Larkhall Furniture on April 1, 2026.

Larkhall Furniture is the same shop as Fernway Studio.
The owner, address, phone number and makers have not changed.
The name, the logo and our email addresses have.

We now make tables and shelving as well as chairs,
and wanted a name that covers all of it.

Warranties issued by Fernway Studio remain valid.
You do not need to do anything.`,
          after: [
            "The first sentence holds the old name, the new name and the date, so it still makes sense if an AI quotes nothing else. A small \"formerly Fernway Studio\" does not say when the change happened or whether it is the same shop.",
            "If you announce early, plan to change \"will become\" to \"became\" on the day. A sentence left in the future tense tells readers and AI that the change has not happened yet.",
          ],
        },
        {
          heading: "Where the new name goes and where the old one stays",
          paragraphs: [
            "Replacing the old name everywhere removes the bridge. Adding \"formerly\" everywhere blurs which name is current. Decide by place.",
          ],
          table: {
            head: ["Place", "From the day of the change"],
            rows: [
              ["Site title, logo, logo alt text, footer", "New name only"],
              ["Home page introduction", "New name, plus one sentence: \"We changed our name from Fernway Studio in April 2026\", linked to the announcement"],
              ["About page and company history", "New name, date of the change, old name"],
              ["Contact, booking and pricing pages", "New name only. If the bank account still shows the old name, say so and until when"],
              ["Past news and press releases", "Leave the text. Add a line on top: \"Fernway Studio is now Larkhall Furniture\""],
              ["Customer reviews and quoted articles", "Do not rewrite them. Put a note outside the quote if needed"],
              ["Automatic emails, invoices, PDFs, job ads", "New name. These are easy to miss, so list them"],
            ],
          },
        },
        {
          heading: "Structured data: new name in name, old name in alternateName",
          paragraphs: [
            `Put the new name in name, the old one in alternateName and the registered name in legalName. Google describes alternateName as another name your organization is commonly known by, and legalName as the registered name when it differs from name ([Organization markup](${SRC.org})). As long as people still call you by the old name, it is a name you are known by.`,
          ],
          code: JSONLD_EN,
          after: [
            `The site name shown in Google results is chosen automatically, so you cannot switch it by hand. Update name in the WebSite markup on your home page, then ask for a recrawl of that page with URL Inspection in Search Console. It can take days to weeks ([site names](${SRC.siteName})). Listing your domain last in alternateName, as above, gives Google a fallback if it does not pick the new name.`,
            "If the domain is the same, leave the @id values as they are. They show that this is still the same organization.",
            `Check the syntax with the [Schema Markup Validator](${SRC.validator}). The old name should also appear in text people can read, such as the announcement page, and not only in the markup.`,
          ],
        },
        {
          heading: "Timeline: 60 days before to one year after",
          table: {
            head: ["When", "What to do", "Done when"],
            rows: [
              ["60 to 30 days before", "Decide the kind of change, the Business Profile route and the domain. Search for the old name and list where it appears. Ask AI the six questions below and save the answers", "Every entry is marked edit, ask or cannot fix"],
              ["30 to 7 days before", "Draft the announcement, structured data and emails. Test redirects on a staging site. Tell partners and trade bodies the date", "Everything for the day exists as a draft"],
              ["The day", "Publish the announcement. Change the site title, name, logo, footer, automatic emails and social profiles. Start redirects if the domain changes", "Home, About and announcement pages agree"],
              ["Days 1 to 7", "Request a recrawl of the home and announcement pages. Once the sign is up, do the Business Profile work. Fix booking sites, maps, job ads and the name on card payments", "Everything marked edit is finished"],
              ["Weeks 2 to 4", "Ask trade bodies, suppliers and publishers for corrections. Ask AI the same six questions and add outdated sources to the list", "You have a record of who was asked and when"],
              ["Months 3 and 6", "Ask again. Fix the sources behind old-name-only answers", "Those answers are fewer, or you know why not"],
              ["One year", "Look at traffic to the old domain and decide whether to renew it. Keep the announcement page", "The reason for your decision is written down"],
            ],
            caption: "These periods are Nurevo's suggestion, not legal deadlines.",
          },
          after: [
            "For fixing individual listings, see [correcting wrong facts in AI answers](/guide/fix-business-listings-ai-search). If you have an entry on Wikipedia or Wikidata, read [Wikipedia, Wikidata and AI search](/guide/wikipedia-wikidata-ai-search) before you edit anything about your own business.",
          ],
        },
        {
          heading: "WordPress steps",
          list: [
            "Take a backup. Search the admin screens for posts with the old name and list them. Do not start with a bulk replace, because it also rewrites your history and quotes.",
            "Create the announcement as a page and keep it as a draft, or schedule it for the morning of the change.",
            "Update Site Title and Tagline under Settings > General.",
            "Update the site name, organization name and alternate name fields in your SEO plugin, and look for the old name typed into title templates.",
            "Replace the logo and its alt text. Footer text is often kept in the theme options or a widget.",
            "Update contact form replies, shop order emails and the sender name, then send yourself a test.",
            "Clear the cache, open the home page source while logged out and search for the old name. You are finished when it appears only where you meant it to.",
          ],
          code: filter("Add the old name to the business as another name", "Fernway Studio"),
          after: [
            `If you use [Nurevo AIO (free)](${WP_ORG}), change the Name field in its settings as well. A saved name does not follow a change of the WordPress site title. The field supplies name in your business structured data and the heading of llms.txt. If you moved domains, update the site URL field too. Saving the settings rebuilds llms.txt.`,
            "There is no field for a former name, so use the code above in a child theme's functions.php if you need it. You do not need it if Yoast SEO, Rank Math, All in One SEO or Slim SEO already publishes your alternate name. Since 0.9.1 the plugin also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit.",
          ],
        },
        {
          heading: "How to measure the switch: four kinds of answer",
          paragraphs: [
            "After a rename, counting only whether your name appeared is misleading, because an answer with the old name still recommends your business. Before the change, then one, three and six months after it, ask these six questions in ChatGPT, Perplexity and Google's AI Mode and sort the answers into four kinds.",
          ],
          list: [
            "\"What is Fernway Studio?\" (old name)",
            "\"What is Larkhall Furniture?\" (new name)",
            "\"Has Fernway Studio closed?\" (is the rename mistaken for a closure?)",
            "\"Are Fernway Studio and Larkhall Furniture the same shop?\" (the connection)",
            "\"What is Fernway Studio's phone number?\" (outdated contact details)",
            "\"Where can I order wooden furniture in Leeds?\" (no name)",
          ],
          table: {
            head: ["Answer", "What it means", "Next step"],
            rows: [
              ["New name only", "The switch has happened", "None"],
              ["Both, such as \"formerly Fernway Studio\"", "The connection is understood", "Check that the date and address are right"],
              ["Old name only", "Outdated information is still in use", "Open the source. Fix it if it is yours, ask if it is not"],
              ["Neither", "The problem may not be the name", "Compare with the answers from before the change"],
            ],
            caption: "Switch rate = (new only + both) / (new only + both + old only). Example: 18 answers with 6 new only, 4 both, 5 old only and 3 neither give 10 / 15, about 67%. The figures only illustrate the sum.",
          },
          after: [
            "The sample is small, so do not read much into a few points either way. Watch whether the sources behind old-name-only answers are disappearing. [Measuring AI visibility](/guide/measure-ai-visibility) covers how many times to ask and how to choose questions.",
          ],
        },
        {
          heading: "If you use a tracking tool: the count changes on the day you rename",
          paragraphs: [
            "Tools that measure AI visibility look for the name you registered. Register a new one and the same answers are counted differently. We ran Nurevo's own matching code on the fictional shop on December 15, 2026:",
          ],
          table: {
            head: ["Wording in the AI answer", "Old name, old domain", "New name, old domain", "New name, new domain"],
            rows: [
              ["Fernway Studio is a furniture maker in Leeds.", "Yes", "Yes (matches the domain)", "No"],
              ["Larkhall Furniture (formerly Fernway Studio) is…", "Yes", "Yes", "Yes"],
              ["Larkhall Furniture is a furniture maker in Leeds.", "No", "Yes", "Yes"],
            ],
            caption: "Yes = counted as naming the business. Domains used: fernway-studio and larkhall-furniture. This is how Nurevo's matching behaves, not how any AI decides.",
          },
          after: [
            "So if your domain changes too, the rate can appear to fall right after the switch while AI still recommends you by the old name. That does not mean you have stopped being recommended. If you keep a domain that contains the old name, the opposite happens: old-name-only answers are still counted. Either way, note the date of the change next to the chart and count old-name answers by hand.",
            "Nurevo's free AI check (three questions to Perplexity, once a month, for connected Free and Standard sites) and Pro (from USD 99 a month, beta) ask questions without your name in them and count whether it appears. Pro currently measures Perplexity, with ChatGPT once it is configured.",
          ],
        },
        {
          heading: "Common mistakes",
          list: [
            "Removing the old name from the whole site. An AI asked about it then has only other people's outdated pages to use.",
            "Announcing it only in a news post or on social media. Both get harder to find with time, so make a permanent page.",
            "Changing the name on maps before the sign changes. The rule is the name in real use.",
            "Letting the old domain lapse. Redirects stop, and links from other sites break.",
            "Leaving the old social account as it was. It looks like a second business. Rename it, or point to the new account in the profile and last post.",
            "Filling the announcement with marketing copy. It needs dates and facts.",
          ],
        },
        {
          heading: "Checklist",
          list: [
            "You know whether the company, shop or product name is changing",
            "You checked Google's guidelines on editing or replacing the Business Profile",
            "The domain decision was made separately from the name",
            "The announcement has the date, both names, what changed and what did not",
            "It is a permanent page, linked from the home or About page",
            "Structured data has the new name in name and the old one in alternateName",
            "The site title, SEO plugin and Nurevo Name field agree",
            "Automatic emails, invoices, PDFs and job ads have been checked",
            "Answers to the six questions were saved before the change",
            "You know when the old domain renews and how long redirects will stay",
          ],
        },
      ],
      faqs: [
        { q: "How long does it take for AI to use our new name?", a: "There is no set period. AI companies do not publish one, and the figures in other guides, such as 60 to 120 days or three to six months, come without data we could check. For the site name in Google's results, Google says days to weeks. Ask the same questions after one, three and six months and work through the sources." },
        { q: "How long should the old name stay on our website?", a: "We suggest keeping it on the announcement page and in your company history with no end date, because people with an old card or article will search for it for years. Titles, logos, footers and profile names should carry only the new name from the day of the change." },
        { q: "Can I just tell ChatGPT that we changed our name?", a: "Telling it in a chat does not necessarily change what other people see. You can report a wrong answer with the feedback buttons, but there is no stated time for a correction. Fix your own pages and the outside pages cited in answers first." },
        { q: "Will keeping our old domain hurt us in AI search?", a: "We found no official statement that it does. You can explain the connection on the home and announcement pages whatever the domain says. Decide by how the domain looks on a card or sign, and by whether you can keep redirects running for a long time." },
        { q: "We are moving and changing our name at the same time. Is one page enough?", a: "Yes, but give the date, the old value and the new value for the name and the address separately. \"We have relaunched\" does not tell anyone which facts are out of date. Changing the address on a verified Business Profile also means verifying again." },
        { q: "What if another business starts using our old name?", a: "State the fact with a date on the announcement page, for example: \"Any shop trading as Fernway Studio after April 2026 is not connected with us.\" There is no need to criticise them. Ask a trademark lawyer about your rights in the name." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check how AI can read your site before and after the change",
        body: "Enter your URL in the free check, with no sign-up, to see whether your site has business structured data and llms.txt and whether AI search crawlers can read it. Run it once before the change and once after to catch what was missed. On WordPress, the free plugin publishes the new name in both structured data and llms.txt.",
        label: "Check your site for free",
        href: "/check",
        secondary: { label: "Install the free WordPress plugin", href: WP_ORG },
      },
      footnote: "Google, Google Business Profile and Search Console are trademarks of Google LLC, ChatGPT of OpenAI and Perplexity of Perplexity AI. WordPress, Yoast SEO, Rank Math, All in One SEO, Slim SEO, SEO SIMPLE PACK, VK All in One Expansion Unit and the names of other companies cited in this guide are trademarks or registered trademarks of their respective owners. Nurevo is not affiliated with or endorsed by any of these companies. The businesses used as examples are fictional.",
    },
  },
};
