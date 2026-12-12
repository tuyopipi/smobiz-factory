// Content page (industry): AI search (AEO) for eyelash salons (まつげエクステ・
// まつげパーマ) and nail salons. Angle: the facts a first-time client checks before
// booking a service done close to the eyes or on the nails - whether the staff
// hold a 美容師免許 and the shop is a registered 美容所 (lash work), what hygiene
// rules the nail salon follows (MHLW guideline), what each visit really costs
// (本数・デザイン・オフ・リペア・他店オフ), how long it takes, what the salon asks
// before the service and what happens if the eyes or skin react. Separate from
// hair-salon-ai-search (HairSalon menus and reviews in general) and
// esthetic-salon-ai-search (contracts, course totals, cancellation of 特定継続的役務).
//
// Written 2026-12-12 8時 (JST).
//
// Nurevo facts (plugin source): wizard card "Beauty salon" (ja: 美容サロン) sets
// BeautySalon and keeps BeautySalon / HairSalon / NailSalon / DaySpa /
// HealthAndBeautyBusiness (includes/setup-wizard.php); Settings "Business type
// (schema.org type)" accepts NailSalon. Services up to 20 (Service + Offer, booking
// URL as a reservation action, one llms.txt line each). FAQ block / [nurevo_faq].
// Free monthly check: three questions to Perplexity built from business type and
// area, never the name. Pro measurement (beta) on Perplexity. 0.9.1+ coexists with
// SEO SIMPLE PACK / VK All in One Expansion Unit. Prices: Free 0, Standard 3,000
// JPY / USD 20, Pro from 14,800 JPY / USD 99.
//
// Outside facts and where they were read (2026-12-12 unless noted):
// - 厚生労働省「まつ毛エクステンションの危害」: 施術は美容師法の「美容」に該当し、
//   施術者には美容師の免許が必要; 美容師は美容所で美容を行う; 届出されていない美容所
//   では施術できない; 被害時は皮膚科・眼科を受診、美容師でない人の施術は消費生活センター
//   へ; notices of 平成20年3月7日, 平成22年2月18日, 平成24年11月28日, 平成25年6月28日,
//   平成27年6月4日. No case counts on the page -> none stated.
// - 厚生労働省 通知 健衛発第0307001号 (平成20年3月7日)「まつ毛エクステンションによる
//   危害防止の徹底について」.
// - 厚生労働省「美容師法の概要」: 厚生労働大臣の免許; 「染毛やまつ毛エクステンション
//   も美容行為に含まれる」; 美容所の開設は都道府県知事（保健所設置市は市長・区長）へ
//   届出、使用前の検査確認; 美容所以外での美容は限られた場合だけ; 管理美容師;
//   立入検査・閉鎖命令. The page does not mention nails -> article does not claim
//   whether a licence is needed for nails.
// - 堺市「ネイルサロンにおける衛生管理に関する指針について」(更新 2026-03-26):
//   厚生労働省 平成22年9月15日付通知の指針; consumer advice (連用を避ける、接着剤・溶剤
//   のかぶれ・化学やけど・引火、異常時は皮膚科). Guideline PDF: 衛生管理責任者 (第4),
//   施術前後の手洗い, 1客ごとの器具・タオル, 消毒の方法 (第6), 施術前の問診 (アレルギー・
//   皮膚疾患・服薬, 第7-3), リスク説明と同意 (第7-5). The city page calls it a
//   guideline to follow; uravation describes it as 技術的助言 -> article says
//   「指針」 and does not call it a legal duty.
// - 国税庁 タックスアンサー 6902 (checked 2026-11-01 for hair-salon-ai-search):
//   総額表示.
// - Google "AI features and your website" (read 2026-11-18 for
//   google-ai-overviews-citations): no special markup; structured data should match
//   visible text.
// - schema.org NailSalon / BeautySalon are HealthAndBeautyBusiness subtypes
//   (Google's mirror of the schema.org types; same check as hair-salon-ai-search).
// Top articles (see PR): uravation ネイル (2026-10-06), uravation 美容室・サロン
// (2026-08-03, upd 09-05), 0120.co.jp 美容サロンAIO (2026-05-26, upd 10-20),
// GMO koukoku ローカルAIO (2026-08-07, upd 11-27) / Booksy (upd 2026-09-24),
// Professional Beauty (2026-05-13), Texta (2025-03), Bili AI lash & brow
// (2026-03-11), GlossGenius (2026-11-12), The Salon Business (2025-04-30).
// lancers and firstsales could not be used (error / unrelated page).
// Not stated (not verified): harm case counts, whether nail work needs a licence,
// how long extensions or gel last, price ranges, rules outside Japan.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  mhlwLash: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000124086.html",
  mhlwLashNotice: "https://www.mhlw.go.jp/content/001409488.pdf",
  mhlwBiyoshi: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000124874.html",
  sakaiNail: "https://www.city.sakai.lg.jp/kenko/kankyoeisei/taisaku/nailsalon.html",
  ntaTotal: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6902.htm",
  googleAi: "https://developers.google.com/search/docs/appearance/ai-features",
  nailSalon: "https://schema.org/NailSalon",
  beautySalon: "https://schema.org/BeautySalon",
};

const SCHEMA = `{
  "@context": "https://schema.org",
  "@type": "NailSalon",
  "name": "Nail Studio Example",
  "address": {
    "@type": "PostalAddress",
    "postalCode": "000-0000",
    "addressRegion": "Osaka",
    "addressLocality": "Sakai",
    "streetAddress": "1-2-3 Example 2F"
  },
  "telephone": "+81-72-000-0000",
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
    "opens": "10:00",
    "closes": "19:00"
  }],
  "makesOffer": [{
    "@type": "Offer",
    "price": "6600",
    "priceCurrency": "JPY",
    "itemOffered": {
      "@type": "Service",
      "name": "Gel nail, one color (hands, removal of our own gel included)"
    }
  }]
}`;

export default {
  slug: "eyelash-nail-salon-ai-search",
  targetQueries: [
    "まつげサロン AI検索対策",
    "ネイルサロン AI検索 対策",
    "まつエク ChatGPT 集客",
    "AI search optimization for lash salons",
    "nail salon ChatGPT visibility",
    "NailSalon schema",
  ],
  related: ["hair-salon-ai-search", "esthetic-salon-ai-search", "pricing-page-ai-search", "faq-page-ai-search", "images-video-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "まつげ・ネイルサロンのAI検索対策：免許・衛生・料金 | Nurevo",
      description: "まつげエクステ・ネイルサロンのAI検索対策は、美容師免許と美容所の届出、衛生と施術前の確認、オフ・リペア込みの料金を本文に書くことから。WordPressの手順付き。",
      h1: "まつげエクステ・ネイルサロンのAI検索対策：免許・衛生・オフ込みの料金をAIに正しく読ませる手順",
      lead: "まつげエクステ・まつげパーマ・ネイルのサロンがAI検索で選ばれるために書くべきことは、「誰が・どんな届出のある店で・どんな衛生ルールで施術し、オフやリペアを含めて1回いくらかかり、何分かかるか」です。とくにまつげエクステは、厚生労働省が美容師法の「美容」に当たり、美容師の免許を持つ人が、届出をした美容所で行うものと案内しています。この事実と料金の内訳を本文に文字で書き、NailSalonやBeautySalonの構造化データと同じ値にそろえると、ChatGPT・Perplexity・GoogleのAIが推測せずに答えられる材料になります。",
      intro: [
        "作成日：2026年12月12日（JST）。厚生労働省の2つのページと、堺市のネイルサロンの衛生管理のページは同日に確認しました。国税庁の総額表示は2026年11月1日、Googleの「AI機能とウェブサイト」は2026年11月18日に確認した内容です。",
        "AIの回答は、日や聞き方によって変わります。この記事は、AIがサロンの事実を正しく読める状態をつくるための手順で、AIの回答に必ず出ること・順位が上がることを約束するものではありません。この記事は法律の助言ではありません。届出や表示で迷うときは、サロンの所在地の保健所に確かめてください。",
        "美容室全体のメニューと口コミの扱いは[美容室・サロンのAI検索対策](/guide/hair-salon-ai-search)、エステのコース契約と解約は[エステ・脱毛サロンのAI検索対策](/guide/esthetic-salon-ai-search)で書いています。この記事は、目の近くや爪に施術するサロンが、初めてのお客様に聞かれることに絞ります。",
      ],
      sections: [
        {
          heading: "初めてのお客様がAIに聞くこと：質問の型6つ",
          paragraphs: [
            "まつげやネイルは、仕上がりだけでなく「目に入らないか」「爪が傷まないか」「結局いくらになるか」が気になる施術です。AIに聞かれる質問は、場所とメニューに、安全と総額の条件が重なった形になりがちです。下の表は、質問の型と、答えるためにAIが必要とする事実の対応です。",
          ],
          table: {
            head: ["質問の型", "質問の例", "AIが必要とする事実"],
            rows: [
              ["場所×メニュー", "「◯◯駅の近くでまつげパーマができるサロン」", "住所・最寄り駅、メニュー名（まつげパーマ、パリジェンヌラッシュリフトなど店の呼び名と一般名の両方）"],
              ["資格・届出", "「まつエクは資格がいる？」「この店は美容所の届出をしている？」", "施術者の美容師免許、美容所の届出（どの保健所か）"],
              ["総額", "「ジェルネイルは他店オフ込みでいくら？」「まつエク120本でいくら？」", "税込の料金、本数・デザイン・オフ・リペア・他店オフの料金の分け方"],
              ["時間", "「仕事帰りの19時から間に合う？」", "営業時間、最終受付、メニューごとの所要時間"],
              ["安全", "「目がしみたらどうする？」「かぶれやすいけど大丈夫？」", "施術前の問診、接着剤や薬剤の説明、異常があったときの店の対応"],
              ["やり直し・キャンセル", "「すぐ取れたら直してもらえる？」", "お直しの期間と条件、キャンセル料の決まり"],
            ],
            caption: "質問の例は、この記事のために作った典型例です。実際の検索回数の調査ではありません。",
          },
          after: [
            "上位の記事の多くは、デザイン写真・口コミ・Googleビジネスプロフィールの充実を中心に書いています。それも大切ですが、表の2行目と5行目（資格と安全）は、写真や口コミでは答えられません。サロン自身が文字で書かない限り、AIは他のページから推測するしかありません。",
          ],
        },
        {
          heading: "まつげエクステ・まつげパーマ：免許と美容所の事実を書く",
          paragraphs: [
            `厚生労働省は、まつ毛エクステンションの施術は美容師法にもとづく「美容」に当たり、施術者には美容師の免許が必要で、美容師は美容所で美容を行わなければならず、届出をしていない美容所では施術できないと説明しています（2026年12月12日確認）。[厚生労働省：まつ毛エクステンションの危害](${SRC.mhlwLash})。この考え方は、平成20年3月7日の通知「まつ毛エクステンションによる危害防止の徹底について」（健衛発第0307001号）などで都道府県に伝えられています。[通知（PDF）](${SRC.mhlwLashNotice})`,
            `「美容師法の概要」のページでは、美容師は厚生労働大臣の免許を受けること、「染毛やまつ毛エクステンションも美容行為に含まれる」こと、美容所を開くときは都道府県知事（保健所を設置する市・特別区では市長・区長）に届け出て、使う前に検査と確認を受けることが書かれています。美容所以外の場所で美容を行えるのは、限られた場合だけです。[厚生労働省：美容師法の概要](${SRC.mhlwBiyoshi})`,
            "お客様にとっては大事な判断材料なのに、サロンのサイトに書かれていないことが多い事実です。次のように、確かめられる形で書きます。",
          ],
          list: [
            "「当店は美容所として◯◯保健所に届出をしています」のように、届出先を書く（届出番号を出すかどうかは店の判断で。書く場合は正確に）。",
            "施術者のプロフィールに「美容師免許あり」と書く。人数の多い店は「まつげの施術はすべて美容師免許を持つスタッフが担当します」と1文でまとめてもよい。",
            "出張で施術をしていないなら、そう書く。出張を受ける場合は、美容所以外で行えるのは限られた場合だけなので、所在地の保健所に確かめたうえで、どんな場合に受けるかを書く。",
            "使っている接着剤・薬剤の種類と、パッチテストを受けられるかどうか（行っている店だけ）。",
          ],
        },
        {
          heading: "ネイル：衛生管理の指針に沿った「実際にしていること」を書く",
          paragraphs: [
            `ネイルサロンについては、厚生労働省が平成22年9月15日の通知で「ネイルサロンにおける衛生管理に関する指針」を示しています。堺市は、この指針にもとづいて衛生管理を行うよう案内し、お客様向けに、連続して施術を受けず爪を休ませること、ネイル用の接着剤や溶剤がかぶれ・化学やけど・引火の原因になること、異常を感じたらすぐ皮膚科を受診することを書いています（2026年12月12日確認、ページの更新日は2026年3月26日）。[堺市：ネイルサロンにおける衛生管理に関する指針について](${SRC.sakaiNail})`,
            "指針には、店ごとの衛生管理責任者、施術の前後の手洗い、1人のお客様ごとに器具やタオルを替えること、器具の消毒の方法、施術前にアレルギー・皮膚の病気・服用中の薬を聞くこと、リスクを説明して同意をもらうこと、などが並んでいます。上位の記事の一部も「清潔」と書くより実施内容を書くよう勧めていますが、この指針の項目にそって書くと、根拠のある書き方になります。",
          ],
          table: {
            head: ["指針の項目（要旨）", "サイトでの書き方の例"],
            rows: [
              ["衛生管理責任者を置く", "「衛生管理の責任者：◯◯（ネイリスト歴◯年）」"],
              ["お客様ごとに器具・タオルを替える", "「ファイルなど使い捨ての器具はお客様ごとに新しいものを使います」"],
              ["器具の消毒", "「金属の器具はお客様ごとに消毒します（方法：◯◯）」と、実際に使っている方法を書く"],
              ["施術前の問診", "「初回はアレルギー・皮膚の状態・服用中のお薬をお聞きします」"],
              ["リスクの説明と同意", "「爪や皮膚の状態によっては施術をお断りすることがあります」と理由とあわせて"],
            ],
            caption: "左の列は、堺市が公開している厚生労働省の指針の項目を短くまとめたもの。右の列は書き方の例で、店が実際に行っていることだけを書きます。",
          },
          after: [
            "まつげのサロンでも、同じ形で書けます。どの施術でも、実際にしていないことを書かないことが前提です。",
          ],
        },
        {
          heading: "料金：本数・デザイン・オフ・リペアを分けて税込で書く",
          paragraphs: [
            `国税庁は、消費者にあらかじめ価格を表示するときは、媒体を問わず消費税込みの総額で表示するよう定めています（2026年11月1日確認）。[国税庁：総額表示](${SRC.ntaTotal})。まつげとネイルでは、それに加えて「何で金額が変わるか」をAIが読める形にすることが大切です。最低価格だけを大きく出すと、AIは「◯円から」とだけ答え、お客様の総額とずれます。`,
          ],
          table: {
            head: ["料金を分ける軸", "まつげの例", "ネイルの例"],
            rows: [
              ["量・範囲", "本数（80本・120本など）、上下", "手・足、本数（1本だけの補修）"],
              ["デザイン", "カールの種類、カラーエクステ", "ワンカラー、アート、パーツ、持ち込みデザイン"],
              ["オフ（取り外し）", "自店のエクステのオフ、他店のエクステのオフ", "自店のジェルのオフ、他店のジェルのオフ"],
              ["付け足し", "リペア（来店の間隔の条件つき）", "長さ出し、爪の補強"],
              ["そのほか", "まつげパーマとの組み合わせ", "ケアのみのメニュー"],
            ],
            caption: "軸と例は書き方の型です。金額はお店ごとに決め、税込で書いてください。",
          },
          after: [
            "それぞれを1行のメニューにして、「メニュー名・税込料金・所要時間・条件」を書きます。リペアの「前回から◯週間以内」のような条件は、料金のすぐ横に書きます。料金ページの作り方は[料金ページのAI検索対策](/guide/pricing-page-ai-search)にまとめています。",
          ],
        },
        {
          heading: "安全とトラブル時の対応：お客様とAIが探す1段落",
          paragraphs: [
            `厚生労働省は、お客様向けに、健康被害のリスクについて十分な説明を受け、トラブルがあったときの対処方法も確認すること、異常があればすぐに皮膚科や眼科などの医療機関を受診すること、美容師ではない人が施術していると思われたら消費生活センターに相談することを呼びかけています。[厚生労働省：まつ毛エクステンションの危害](${SRC.mhlwLash})`,
            "この呼びかけに、サロンの側から答える1段落をサイトに置きます。「施術中や施術後に目の痛み・充血・かゆみが出たら、すぐに眼科を受診してください。ご連絡いただければ、使った接着剤の名前をお伝えします」のように、店がすることを具体的に書きます。ネイルなら「赤み・かゆみ・痛みが出たら皮膚科へ」と同じ形です。効果や安全を「必ず」「絶対に」と言い切る書き方は避けます。医療の判断をしているように見える書き方もしません。",
            "この段落は、FAQの1問としても置けます。「目がしみたらどうすればいいですか？」という質問と答えをページに見える形で書けば、AIも人も同じ答えを読みます。",
          ],
        },
        {
          heading: "デザイン写真をAIが読める形にする",
          paragraphs: [
            "まつげやネイルのサイトは写真が中心になりがちですが、AIが確かに読めるのは文字です。写真ごとに、メニュー名・本数やデザインの種類・その写真のメニューの税込料金を、写真の下の文章か代替テキスト（alt）に書きます。「おしゃれなネイル」ではなく「ワンカラーのジェルネイル（手・10本）、税込◯円」のように、メニュー表と同じ名前を使います。",
            "お客様の目元や手の写真は、掲載の同意をもらったものだけを使います。キャラクターやブランドのロゴを描いたデザインは権利の確認が必要なので、「持ち込みデザインを受けられる範囲」を書くときにあわせて書いておきます。画像全般の扱いは[画像・動画のAI検索対策](/guide/images-video-ai-search)にまとめています。",
          ],
        },
        {
          heading: "構造化データ：NailSalonかBeautySalonで、本文と同じ値を",
          paragraphs: [
            `schema.orgには、ネイルサロン向けの[NailSalon](${SRC.nailSalon})と、美容サロン向けの[BeautySalon](${SRC.beautySalon})があり、どちらもHealthAndBeautyBusiness（LocalBusinessの一種）です。まつげ専門の型はないため、まつげのサロンはBeautySalonを使い、メニューをServiceとして書くのが実態に近い書き方です。まつげとネイルの両方を行う店は、売上や看板の中心に合わせてどちらか1つを選び、もう一方はメニューで表します。`,
            `Googleは、AI OverviewsやAI Modeのための特別な構造化データはなく、構造化データをページの見える文章と一致させることが大切だとしています（2026年11月18日確認）。[Google：AI機能とウェブサイト](${SRC.googleAi})。下は、ネイルサロンの最小限の例です。住所・電話番号・料金は、自分の店の値に置き換えてください。`,
          ],
          code: SCHEMA,
          after: [
            "美容師免許や美容所の届出は、構造化データで無理に表すより、ページ本文に1文で書くほうが確実です。構造化データの値（営業時間・料金）が本文と違っていると、どちらが正しいかAIにも人にもわからなくなります。",
          ],
        },
        {
          heading: "WordPressでの手順（Nurevo AEO）",
          list: [
            `[WordPress.org](${WP_ORG})から Nurevo AEO（無料）を入れて有効化します。Yoast SEO・Rank Math・All in One SEO・SEO SIMPLE PACK・VK All in One Expansion Unit はそのまま使えます（0.9.1から、SEO SIMPLE PACK・VK All in One Expansion Unit と一緒に使っても構造化データは重複しません）。`,
            "設定ウィザードで「美容サロン」を選びます。業種はBeautySalonになります。ネイルが中心の店は、設定画面の「業種（schema.org型）」をNailSalonにします。店名・住所・電話番号・営業時間・最終受付を確認します。",
            "設定画面で、上の料金の表にそってメニューを1つずつサービスとして登録します。サービス名・所要時間（分）・税込料金（数字だけ）・通貨（JPY）・予約URL・説明（オフの有無、リペアの条件など）を入れると、店に紐づいたServiceとOfferとして構造化データに出て、llms.txtにもメニューの1行として載ります。",
            "免許と美容所の届出、衛生の取り組み、トラブル時の対応を書いた「当店について」や「安全について」のページを作り、本文に文字で書きます。",
            "よくある質問を入力し、Nurevo FAQブロック（または[nurevo_faq]ショートコード）をそのページに置きます。ページに見えている質問がFAQPageとして出ます。",
            "AEOスコアの診断を実行して不足を直し、[無料のAI可読性チェック](/check)で外からの見え方を確かめます。Googleビジネスプロフィールと予約サイトの営業時間・料金も同じ値にそろえます。",
          ],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "まつげの施術について、施術者の美容師免許と美容所の届出先が、本文に文字で書かれている。",
            "出張施術をしているかどうかが書かれている（している場合は、保健所に確かめた範囲だけ）。",
            "衛生の取り組みが「清潔」ではなく、実際にしていること（器具を替える、消毒の方法、問診）で書かれている。",
            "料金が税込で、本数・デザイン・オフ・他店オフ・リペアが別々に書かれ、リペアの条件が料金の横にある。",
            "メニューごとの所要時間と、最終受付の時刻が書かれている。",
            "目や皮膚に異常があったときの案内（受診先と店の対応）が、1段落かFAQで書かれている。",
            "「必ず」「絶対に」など、効果や安全を言い切る表現がない。",
            "デザイン写真に、メニュー名と料金の文章が添えられ、掲載の同意を取った写真だけを使っている。",
            "構造化データの型がNailSalonかBeautySalonで、営業時間と料金がページの値と同じ。",
            "Googleビジネスプロフィール・予約サイト・サイトの営業時間と料金が一致している。",
          ],
        },
        {
          heading: "AIに出ているかを確かめる",
          paragraphs: [
            "整えたら、お客様が聞きそうな質問（「◯◯駅 まつげパーマ 19時以降」「他店オフ込みのジェルネイル ◯◯市」など）をAIに投げ、店の名前やURLが出るか、出たときに料金や営業時間が正しいかを記録します。AIの回答は回ごとに変わるので、同じ質問を期間をあけて何度か確かめます。記録の方法は[AIでの登場率の測り方](/guide/measure-ai-visibility)にまとめています。",
            "Nurevo AEOでは、FreeとStandardのプランでも月に1回、業種と地域から作った3つの質問（店名は入れません）をPerplexityに投げ、回答に店の名前やサイトが出たかを記録します。Proプラン（月14,800円〜、ベータ版）では、AIの回答に店が出る割合を、競合との比較や推移とあわせて見られます（いまの計測先はPerplexity）。どちらも回答の一部を見るもので、すべての回答を見るものではありません。",
          ],
        },
      ],
      faqs: [
        { q: "まつげエクステのサロンは、AI検索対策で何から書けばいいですか？", a: "施術者の美容師免許と美容所の届出先、メニューごとの税込料金と所要時間、オフやリペアの料金と条件、目に異常が出たときの案内です。厚生労働省は、まつげエクステは美容師の免許を持つ人が、届出をした美容所で行うものと説明しています。この事実を本文に文字で書いてから、構造化データとllms.txtで同じ値を出します。" },
        { q: "ネイルサロンの衛生は、どう書けばAIに伝わりますか？", a: "「清潔なサロンです」ではなく、実際にしていることを書きます。厚生労働省の「ネイルサロンにおける衛生管理に関する指針」には、衛生管理責任者、お客様ごとの器具やタオルの交換、器具の消毒、施術前の問診、リスクの説明と同意などの項目があります。このうち店が行っていることを、項目ごとに1文で書きます。" },
        { q: "まつげサロンの構造化データの型は何を使えばいいですか？", a: "schema.orgにまつげ専門の型はないため、BeautySalonを使い、まつげエクステやまつげパーマをServiceとして書くのが実態に近い書き方です。ネイル専門ならNailSalonがあります。どちらもHealthAndBeautyBusinessの一種です。" },
        { q: "料金は「◯円〜」だけではだめですか？", a: "最低価格だけだと、AIはその金額だけを答え、オフや他店オフ、本数で変わる総額が伝わりません。本数・デザイン・オフ・リペアを別のメニューにして、税込の金額と条件を書くと、AIも人も総額を計算できます。" },
        { q: "Instagramに写真を載せていれば、サイトは要りませんか？", a: "写真は仕上がりを伝えますが、免許・届出・衛生・料金の条件・トラブル時の対応は、文字で書かないとAIが読めません。サイトは、これらの事実をいちばん詳しく正確に出せる場所です。サイトとSNS、予約サイトの情報をそろえておくのが確実です。" },
        { q: "Nurevo AEOは無料で使えますか？", a: `はい。業種（BeautySalonやNailSalon）・住所・営業時間・メニュー（サービス）・FAQの構造化データ、llms.txt、AIクローラーの設定、AEOスコアは無料プランで使えます。有料プランは、常に最新のルールセット（Standard、月3,000円）と、ベータ版のAI登場率の計測（Pro、月14,800円〜）を加えるものです。[Nurevo AEO（WordPress.org）](${WP_ORG})` },
        { q: "対策をすれば、ChatGPTにサロンが必ず出ますか？", a: "いいえ。AIの回答は変わり、どのツールや対策でも表示や順位は約束できません。できるのは、AIがサロンの事実を正しく読める状態をつくり、出ているか・正しく出ているかを続けて確かめることです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "まず、AIがサロンのサイトをどう読んでいるか確認",
        body: "登録不要の無料チェックで、構造化データ・llms.txt・AIクローラーの許可の状態がわかります。WordPressなら、Nurevo AEOでメニューとFAQを無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "ChatGPTはOpenAI、PerplexityはPerplexity AI、GoogleはGoogle LLCの商標です。Yoast SEO、Rank Math、All in One SEO、SEO SIMPLE PACK、VK All in One Expansion Unit、Instagram、WordPressはそれぞれの権利者の商標です。Nurevoはこれらの企業と提携・協賛関係にありません。この記事は法律上の助言ではありません。",
    },

    en: {
      title: "AI Search for Lash & Nail Salons: Licences, Hygiene, Prices | Nurevo",
      description: "AEO for lash and nail salons: publish who does the work and where it is registered, your hygiene routine, and full prices including removal and refills. WordPress steps.",
      h1: "AI search for eyelash and nail salons: licences, hygiene and full prices that AI can read correctly",
      lead: "For an eyelash or nail salon, the facts that decide whether AI can recommend you are simple to list: who does the work, in what kind of registered premises, under what hygiene routine, what one visit really costs once removal and refills are included, and how long it takes. In Japan, the Ministry of Health, Labour and Welfare (MHLW) says eyelash extensions count as beauty work under the Hairdressers Act, so they must be done by a licensed hairdresser (biyoshi) in registered beauty premises. Write those facts and your price breakdown as text, keep NailSalon or BeautySalon structured data in step with them, and ChatGPT, Perplexity and Google's AI can answer without guessing.",
      intro: [
        "Written 12 December 2026 (JST). The two MHLW pages and Sakai City's page on nail salon hygiene were read that day. Japan's total-price rule was checked on 1 November 2026 and Google's \"AI features and your website\" on 18 November 2026.",
        "AI answers vary by day and by how a question is asked. This guide helps AI read your salon's facts correctly; it does not promise that you will appear in AI answers or rank anywhere. It is not legal advice. The licensing and hygiene rules quoted here are Japan's; if your salon is elsewhere, check what your local authority requires and write that instead.",
        "Menus and reviews for salons in general are covered in [AI search for hair and beauty salons](/guide/hair-salon-ai-search), and course contracts and cancellations in [AI search for esthetic and hair removal salons](/guide/esthetic-salon-ai-search). This guide focuses on what first-time clients ask about work done near the eyes or on the nails.",
      ],
      sections: [
        {
          heading: "What first-time clients ask AI: six kinds of question",
          paragraphs: [
            "Lashes and nails are services where people worry about more than the look: will it sting my eyes, will it damage my nails, what will it cost in the end. So the questions people put to AI tend to combine place and service with safety and total cost. The table pairs each kind of question with the facts an AI needs to answer it.",
          ],
          table: {
            head: ["Kind of question", "Example", "Facts AI needs"],
            rows: [
              ["Place × service", "\"A salon near the station that does lash lifts\"", "Address and nearest station; service names (your own name for it and the generic one)"],
              ["Licence and registration", "\"Do you need a licence for lash extensions?\" \"Is this salon registered?\"", "Staff licences; which authority the premises are registered with"],
              ["Total cost", "\"How much is a gel manicure including removal of another salon's gel?\"", "Prices including tax, split by quantity, design, removal, refills and removal of other salons' work"],
              ["Time", "\"Can I make it after work at 7pm?\"", "Opening hours, last booking time, duration of each service"],
              ["Safety", "\"What if my eyes sting?\" \"I have sensitive skin, is that OK?\"", "Questions asked before the service, which adhesives and products are used, what the salon does if there is a reaction"],
              ["Fixes and cancellations", "\"Will you fix it if they fall out early?\"", "Touch-up period and conditions, cancellation fees"],
            ],
            caption: "The examples were written for this guide as typical questions. They are not taken from search-volume data.",
          },
          after: [
            "Most of the top-ranking articles on this topic concentrate on design photos, reviews and a complete Google Business Profile. Those matter, but rows two and five (licences and safety) cannot be answered by photos or reviews. Unless the salon writes them down, AI can only guess from other pages.",
          ],
        },
        {
          heading: "Eyelash extensions and lifts: state the licence and the registered premises",
          paragraphs: [
            `MHLW explains that eyelash extension work is \"beauty\" work under the Hairdressers Act, that the person doing it needs a hairdresser's licence, that hairdressers must work in registered beauty premises (biyosho), and that the work cannot be done in premises that have not been registered (checked 12 December 2026). [MHLW: harm from eyelash extensions (Japanese)](${SRC.mhlwLash}). This position was sent to prefectures in a notice of 7 March 2008 (Kenei-hatsu No. 0307001) and later notices. [Notice, PDF (Japanese)](${SRC.mhlwLashNotice})`,
            `MHLW's overview of the Hairdressers Act adds that hairdressers are licensed by the Minister, that \"hair dyeing and eyelash extensions are also included in beauty work\", and that anyone opening beauty premises must notify the prefectural governor (or the mayor or ward head in cities and wards with their own public health centre) and have the premises inspected before use. Beauty work outside registered premises is allowed only in limited cases. [MHLW: outline of the Hairdressers Act (Japanese)](${SRC.mhlwBiyoshi})`,
            "These facts matter to clients but are often missing from salon websites. Write them in a form people can check:",
          ],
          list: [
            "Say where the premises are registered, for example \"registered as beauty premises with the X public health centre\". Whether to show a registration number is your choice; if you show one, make sure it is exact.",
            "Add \"licensed hairdresser\" to each lash technician's profile, or, in a larger salon, one sentence such as \"All lash services are done by licensed hairdressers.\"",
            "If you do not offer home or mobile visits, say so. If you do, check with your public health centre first, because work outside registered premises is only allowed in limited cases, and describe only what they confirmed.",
            "Name the type of adhesive or solution you use and say whether a patch test is available (only if you actually offer one).",
          ],
        },
        {
          heading: "Nails: describe what you actually do, following the hygiene guideline",
          paragraphs: [
            `For nail salons, MHLW issued a \"Guideline on hygiene management in nail salons\" in a notice of 15 September 2010. Sakai City asks salons to manage hygiene according to it, and tells clients to avoid back-to-back treatments and let nails rest, that nail adhesives and solvents can cause rashes, chemical burns and fires, and to see a dermatologist at once if anything feels wrong (checked 12 December 2026; page updated 26 March 2026). [Sakai City: nail salon hygiene guideline (Japanese)](${SRC.sakaiNail})`,
            "The guideline lists items such as a hygiene manager for each salon, hand washing before and after each client, fresh tools and towels for every client, how tools are disinfected, asking about allergies, skin conditions and medication before the service, and explaining risks and getting consent. Some top articles already advise describing what you do rather than writing \"clean\"; following the guideline's items gives that description a recognised basis.",
          ],
          table: {
            head: ["Guideline item (summary)", "How it might read on your site"],
            rows: [
              ["A hygiene manager", "\"Hygiene manager: [name], nail technician for [n] years\""],
              ["Fresh tools and towels for every client", "\"Files and other disposable tools are new for every client.\""],
              ["Disinfecting tools", "\"Metal tools are disinfected after every client (method: ...)\", naming the method you really use"],
              ["Questions before the service", "\"On your first visit we ask about allergies, your skin and any medication you take.\""],
              ["Explaining risks and consent", "\"We may decline a service depending on the condition of your nails or skin\", with the reason"],
            ],
            caption: "The left column summarises items of the MHLW guideline as published by Sakai City. The right column shows example wording; write only what your salon actually does.",
          },
          after: [
            "Lash salons can use the same format. In every case, never describe a practice you do not follow.",
          ],
        },
        {
          heading: "Prices: split quantity, design, removal and refills, including tax",
          paragraphs: [
            `Japan's National Tax Agency requires prices shown to consumers in advance to include consumption tax, in any medium (checked 1 November 2026). [National Tax Agency: total price display (Japanese)](${SRC.ntaTotal}). Outside Japan, show prices as your local rules require. For lashes and nails it also matters that AI can read what changes the price. If only the lowest price is prominent, AI will answer \"from X\" and the client's real total will differ.`,
          ],
          table: {
            head: ["What changes the price", "Lashes", "Nails"],
            rows: [
              ["Quantity or area", "Number of lashes (e.g. 80 or 120), upper and lower", "Hands or feet, a single-nail repair"],
              ["Design", "Curl type, coloured extensions", "One colour, art, parts, a design the client brings"],
              ["Removal", "Removal of your own extensions, removal of another salon's", "Removal of your own gel, removal of another salon's"],
              ["Additions", "Refills (with a time condition)", "Length extension, reinforcement"],
              ["Other", "Combined with a lash lift", "Care-only menus"],
            ],
            caption: "The rows show a way to structure prices. Set the amounts yourself and show them as your local rules require.",
          },
          after: [
            "Make each one a separate menu line with its name, price, duration and conditions. Put conditions such as \"within N weeks of your last visit\" right next to the refill price. See also [AI search for pricing pages](/guide/pricing-page-ai-search).",
          ],
        },
        {
          heading: "Safety and what happens if something goes wrong: the paragraph clients and AI look for",
          paragraphs: [
            `MHLW advises clients to get a full explanation of the health risks and of what to do if there is a problem, to see a medical institution such as a dermatologist or ophthalmologist straight away if anything is wrong, and to contact a consumer affairs centre if they think the person doing the work is not a licensed hairdresser. [MHLW: harm from eyelash extensions (Japanese)](${SRC.mhlwLash})`,
            "Answer that advice from the salon's side with one paragraph on your site. Say concretely what the salon does: \"If your eyes hurt, turn red or itch during or after the service, see an eye doctor straight away. Contact us and we will tell you the name of the adhesive we used.\" For nails: \"If you notice redness, itching or pain, see a dermatologist.\" Avoid wording that promises results or safety (\"always\", \"completely safe\"), and avoid wording that sounds like medical advice.",
            "The same paragraph can be an FAQ entry. If the question \"What should I do if my eyes sting?\" and its answer are visible on the page, AI and people read the same answer.",
          ],
        },
        {
          heading: "Make design photos readable for AI",
          paragraphs: [
            "Lash and nail sites lean on photos, but what AI reliably reads is text. For each photo, add the menu name, the number of lashes or the design type, and the price of that menu, in a caption or in the image's alt text. Use the same names as your menu: not \"cute nails\" but \"one-colour gel manicure (hands, 10 nails), [price] including tax\".",
            "Use photos of clients' eyes or hands only with their consent. Designs showing characters or brand logos need rights clearance, so mention that when you describe which client-brought designs you accept. For images in general, see [AI search for images and video](/guide/images-video-ai-search).",
          ],
        },
        {
          heading: "Structured data: NailSalon or BeautySalon, with the same values as the page",
          paragraphs: [
            `schema.org has [NailSalon](${SRC.nailSalon}) for nail salons and [BeautySalon](${SRC.beautySalon}) for beauty salons; both are kinds of HealthAndBeautyBusiness, a LocalBusiness. There is no lash-specific type, so a lash salon is best described as a BeautySalon with lash extensions and lifts as Services. A salon doing both lashes and nails should pick the one that is its main business and show the other through its menu.`,
            `Google says there is no special structured data for AI Overviews or AI Mode, and that structured data should match the visible text (checked 18 November 2026). [Google: AI features and your website](${SRC.googleAi}). Below is a minimal example for a nail salon; replace the address, phone and price with your own.`,
          ],
          code: SCHEMA,
          after: [
            "A hairdresser's licence or premises registration is more reliably stated in one sentence of page text than forced into structured data. If the values in structured data (hours, prices) differ from the page, neither AI nor people can tell which is right.",
          ],
        },
        {
          heading: "On WordPress (Nurevo AEO)",
          list: [
            `Install Nurevo AEO (free) from [WordPress.org](${WP_ORG}) and activate it. You can keep Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK or VK All in One Expansion Unit; from 0.9.1 it works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data.`,
            "In the setup wizard, choose \"Beauty salon\". The business type becomes BeautySalon; for a nail-focused salon, change \"Business type (schema.org type)\" in Settings to NailSalon. Check the name, address, phone, opening hours and last booking time.",
            "Under Settings, add each menu line from the price table above as a service: name, duration in minutes, price (digits only), currency, booking URL and a description (whether removal is included, refill conditions). Each is published as a Service with an Offer linked to your salon, and as a menu line in llms.txt.",
            "Create an \"About us\" or \"Safety\" page that states licences and registration, your hygiene routine and what happens if there is a reaction, as page text.",
            "Enter your FAQ and place the Nurevo FAQ block (or the [nurevo_faq] shortcode) on that page. The questions visible there are published as FAQPage.",
            "Run the AEO Score diagnosis and fix what it lists, then use the [free AI readability check](/check) to see your site from outside. Make sure your Google Business Profile and booking sites show the same hours and prices.",
          ],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "For lash services, staff licences and where the premises are registered are written as text.",
            "The page says whether you offer mobile visits (and, if you do, only what your public health centre confirmed).",
            "Hygiene is described by what you do (fresh tools, disinfection method, questions before the service), not by \"clean\".",
            "Prices include tax where required, with quantity, design, removal, removal of other salons' work and refills listed separately, and refill conditions next to the price.",
            "Each service shows its duration, and the last booking time is stated.",
            "There is a paragraph or FAQ on what to do if eyes or skin react (where to get care and what the salon does).",
            "No wording promises results or safety.",
            "Design photos have text with the menu name and price, and only photos with consent are used.",
            "Structured data uses NailSalon or BeautySalon, with hours and prices matching the page.",
            "Hours and prices match across your site, Google Business Profile and booking sites.",
          ],
        },
        {
          heading: "Checking whether you appear in AI answers",
          paragraphs: [
            "Once this is in place, ask AI what your clients would ask (\"lash lift near [station] after 7pm\", \"gel nails including removal in [city]\") and record whether your salon's name or URL appears and whether prices and hours are right when it does. Answers change between runs, so repeat the same questions over time. See [how to measure AI visibility](/guide/measure-ai-visibility).",
            "Nurevo AEO's Free and Standard plans include a monthly check: three questions built from your business type and area (never your salon's name) are put to Perplexity, and the plugin records whether the answers named your salon or cited your site. The Pro plan (from $99/month, beta) shows how often your salon appears in AI answers, with competitor comparison and history (currently measured on Perplexity). Both look at a sample of answers, not every answer.",
          ],
        },
      ],
      faqs: [
        { q: "Where should a lash salon start with AI search?", a: "With staff licences and where the premises are registered, the price and duration of each service including tax, removal and refill prices and conditions, and what to do if the eyes react. In Japan, MHLW says eyelash extensions must be done by a licensed hairdresser in registered beauty premises. Write these as page text first, then publish the same values in structured data and llms.txt." },
        { q: "How should a nail salon describe its hygiene so AI understands it?", a: "Describe what you do rather than calling the salon clean. Japan's MHLW guideline on nail salon hygiene lists items such as a hygiene manager, fresh tools and towels for every client, disinfecting tools, questions before the service, and explaining risks and getting consent. Write one sentence for each item your salon actually follows." },
        { q: "Which structured data type should a lash salon use?", a: "schema.org has no lash-specific type, so BeautySalon with lash extensions and lifts as Services is the closest description. Nail salons have NailSalon. Both are kinds of HealthAndBeautyBusiness." },
        { q: "Isn't a \"from\" price enough?", a: "With only a lowest price, AI repeats that figure and clients miss the real total once removal, removal of another salon's work or the number of lashes are added. List quantity, design, removal and refills as separate menu lines with prices and conditions, so AI and people can work out the total." },
        { q: "My photos are on Instagram. Do I still need a website?", a: "Photos show the result, but licences, registration, hygiene, price conditions and what happens after a reaction have to be written as text for AI to read them. Your site is where you can publish those facts in the most detail and most accurately. Keep your site, social accounts and booking sites in agreement." },
        { q: "Is Nurevo AEO free?", a: `Yes. Business type (BeautySalon, NailSalon and others), address, hours, services and FAQ structured data, llms.txt, AI crawler rules and the AEO score are on the free plan. The paid plans add an always-current ruleset (Standard, $20/month) and AI visibility measurement in beta (Pro, from $99/month). [Nurevo AEO on WordPress.org](${WP_ORG})` },
        { q: "Will this guarantee my salon appears in ChatGPT?", a: "No. AI answers change, and no tool or technique can guarantee a mention or a position. What you can do is make your facts easy for AI to read and keep checking whether you appear, and whether you appear correctly." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "First, see how AI reads your salon's site",
        body: "The free check shows the state of your structured data, llms.txt and AI crawler access, with no sign-up. On WordPress, Nurevo AEO publishes your menu and FAQ for free.",
        label: "Run the free AI readability check",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "ChatGPT is a trademark of OpenAI, Perplexity of Perplexity AI, and Google of Google LLC. Yoast SEO, Rank Math, All in One SEO, SEO SIMPLE PACK, VK All in One Expansion Unit, Instagram and WordPress are trademarks of their respective owners. Nurevo is not affiliated with them. This article is not legal advice.",
    },
  },
};
