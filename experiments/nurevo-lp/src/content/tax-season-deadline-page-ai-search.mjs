// Content page: the tax-season intake page of a tax office (確定申告の時期の
// 受付・締切ページ). One question: how to write, switch and retire the page that
// says "are you still taking returns, until when, what do I bring, what if I am
// late" so AI answers with this year's facts. Distinct from
// tax-accountant-office-ai-search (retainer fees, scope, who is registered),
// business-hours-holidays-ai-search (hours and closures), pricing-page-ai-search,
// and the unmerged campaign-pages-ai-search (#196: sales, 景品表示法).
//
// Written 2026-12-16 17時 (JST).
//
// Outside facts and where they were read (2026-12-16):
// - NTA 国税広報参考資料 令和9年2月 (campaign/r9/Feb/01.htm): 令和8年分 intake
//   2027-02-16 (Tue) to 03-15 (Mon); payment 03-15; 振替日 04-23; refund returns
//   accepted before 02-15 too; venue consultation by LINE online booking; tax
//   offices do not take consultations or returns on weekends and holidays.
// - NTA 納期限・振替日 table [令和8年分]: income tax 03-15 / 04-23; consumption tax
//   (sole proprietors) 03-31 / 04-30.
// - NTA 暮らしの税情報 (令和8年度版): gift tax 2027-02-01 to 03-15.
// - NTA Tokyo venue page: LINE booking asked for consultation, not for handing in.
// - NTA No.2024 (law as of 2026-04-01): late filing, 5% 無申告加算税 when filed
//   before the audit notice, exemption within 1 month under conditions, tax due on
//   the day of filing, 延滞税.
// - NTA 税理士制度Q&A 問6-1: non-税理士 may not do 税務相談 / 税務書類の作成 as
//   business, paid or not; listed exceptions.
// - GOV.UK Self Assessment deadlines (updated 2026-12-02): paper 2026-10-31,
//   online and payment 2027-01-31 11:59pm; nothing said about weekends.
// - US 2027-04-15 / 10-15 and "IRS has not announced the opening date": Newsweek
//   2026-12-08 and TaxAct 2026-11-03 (no IRS page with 2027 dates was read).
//   "extra time to file, not additional time to pay": IRS IR-2026-52.
// - Meetsmore 241551 (upd 2026-10-27): own platform data, 2022-08 to 2023-07,
//   about half of yearly requests in Jan-Feb, peak last week of Feb / first of Mar.
// - Haynie CPAs, Strout Associates, Wegner CPAs, 道濟会計事務所: real firm pages.
// - schema.org OpeningHoursSpecification: validFrom / validThrough, special hours.
// - Google Business Profile help 6303076: special hours, up to 6 days closed.
// - SERoundtable 2026-07-29: unavailable_after and changed dates (Gary Illyes).
// Not read (permission not answered): schema.org/Offer, Google ai-features,
// publication-dates, local-business. Offer availability dates are not described.
// jinrai.co.jp: robots.txt unreachable.
// Nurevo facts: readme and plugin source (llms.txt up to 30 posts/pages by last
// modified, per-page FAQ, opening hours field, Services publish price and
// description, no intake dates). The PHP shortcode was run with a stubbed
// wp_date() on five dates; not tried on a live WordPress.
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const SRC = {
  nta: "https://www.nta.go.jp/publication/pamph/koho/campaign/r9/Feb/01.htm",
  ntaDue: "https://www.nta.go.jp/taxes/nozei/nofu/24200042/noufu_kigen.htm",
  ntaKurashi: "https://www.nta.go.jp/publication/pamph/koho/kurashi/html/06_1.htm",
  ntaTokyo: "https://www.nta.go.jp/information/other/data/r08/kakushin_kaijo/tokyo.htm",
  nta2024: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2024.htm",
  ntaQa: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/qa/06.htm",
  govuk: "https://www.gov.uk/self-assessment-tax-returns/deadlines",
  irs: "https://www.irs.gov/newsroom/if-you-need-more-time-to-file-request-an-extension",
  newsweek: "https://newsweek.com/irs-issues-tax-warning-americans-2027-deadline-12805625",
  taxact: "https://blog.taxact.com/important-tax-dates-and-deadlines-2027/",
  meetsmore: "https://meetsmore.com/services/tax-return-accountant/media/241551",
  haynie: "https://www.hayniecpas.com/?p=39779",
  strout: "https://sites.google.com/site/destroutcpa/new-clients",
  wegner: "https://www.wegnercpas.com/tax-hub/",
  schema: "https://schema.org/OpeningHoursSpecification",
  gbpJa: "https://support.google.com/business/answer/6303076?hl=ja",
  gbp: "https://support.google.com/business/answer/6303076?hl=en",
  ser: "https://www.seroundtable.com/google-unavailable_after-date-41771.html",
};

const TEXT_JA = `令和8年分（2026年分）の確定申告の受付状況
最終更新：2027年1月12日

新規のご依頼：受付中です（2027年2月12日（金）まで。20件に達したら早めに締め切ります）
書類の締切：2027年2月19日（金）必着。3月15日（月）の期限までに申告するための、当事務所の締切です
受けている申告：個人事業、不動産の貸付、副業のある会社員
受けていない申告：暗号資産の取引、海外の所得
料金：事業所得 55,000円（税込）から。領収書の集計をご依頼の場合は別料金です
申し込み：この下のフォーム。2営業日以内に、お受けできるかをお返事します
法律上の期限：所得税の申告と納付は2027年3月15日（月）まで、
個人事業者の消費税は2027年3月31日（水）まで`;

const TEXT_EN = `2026 tax returns (filed in 2027): are we taking new clients?
Last updated: January 12, 2027

New clients: open until Friday, February 12, 2027, or until 40 places are filled
Documents due: Friday, March 12, 2027. This is our office cutoff for filing by April 15
After March 12: we will ask you about filing an extension. You still need to pay by April 15
We prepare: self-employment, rental income, returns in up to two states
We do not prepare: crypto trading, foreign income
Fee: from $450 for a self-employed return. Sorting receipts costs extra
How to start: use the form below. We reply within 2 business days to say yes or no
Legal deadline: Thursday, April 15, 2027 for filing and payment`;

const PHP_JA = `add_shortcode( 'intake_status', function () {
	// 「この日から」 => 「表示する文」。日付の古い順に書く
	$lines = array(
		'2027-01-05' => '令和8年分の新規のご依頼：受付中（2月12日まで）',
		'2027-02-13' => '令和8年分の新規のご依頼：受付を終了しました',
		'2027-03-16' => '令和8年分の申告期限は過ぎました。期限後の申告はご相談ください',
	);
	$today = wp_date( 'Y-m-d' ); // WordPressの［設定］＞［一般］のタイムゾーン
	$text  = '令和8年分の受付は、2027年1月5日に始めます';
	foreach ( $lines as $from => $line ) {
		if ( $from <= $today ) {
			$text = $line;
		}
	}
	return '<p><strong>' . esc_html( $text ) . '</strong></p>';
} );`;

const PHP_EN = `add_shortcode( 'intake_status', function () {
	// 'from this date' => 'show this line', oldest first
	$lines = array(
		'2027-01-05' => '2026 returns, new clients: open until February 12',
		'2027-02-13' => '2026 returns, new clients: closed',
		'2027-04-16' => 'The April 15 deadline has passed. Contact us about late returns',
	);
	$today = wp_date( 'Y-m-d' ); // uses the timezone in Settings > General
	$text  = 'We start taking 2026 returns on January 5, 2027';
	foreach ( $lines as $from => $line ) {
		if ( $from <= $today ) {
			$text = $line;
		}
	}
	return '<p><strong>' . esc_html( $text ) . '</strong></p>';
} );`;

const schema = (name, url, tz) => `{
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": "${url}#organization",
  "name": "${name}",
  "url": "${url}",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  "specialOpeningHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Saturday",
    "opens": "10:00",
    "closes": "16:00",
    "validFrom": "${tz[0]}",
    "validThrough": "${tz[1]}"
  }
}`;
const SCHEMA_JA = schema("例税理士事務所（例）", "https://example.jp/", ["2027-02-01", "2027-03-15"]);
const SCHEMA_EN = schema("Example Tax & Accounts", "https://example.com/", ["2027-02-01", "2027-04-15"]);

export default {
  slug: "tax-season-deadline-page-ai-search",
  targetQueries: [
    "確定申告 受付 締切 ページ 税理士事務所",
    "確定申告 今から 税理士 間に合う AI検索",
    "税理士 繁忙期 ホームページ 受付終了 書き方",
    "tax season page for accounting firm website",
    "tax preparer still accepting new clients AI search",
    "document cutoff date CPA website wording",
  ],
  related: ["tax-accountant-office-ai-search", "business-hours-holidays-ai-search", "pricing-page-ai-search", "sitemap-lastmod-indexnow-ai-search", "faq-page-ai-search", "measure-ai-visibility"],
  locales: {
    ja: {
      title: "確定申告の受付・締切ページのAI検索対策：書き方と更新 | Nurevo",
      description: "「今からでも確定申告を頼める？」にAIが今年の事実で答えられるように。税理士事務所の受付状況、書類の締切、法律上の期限の書き方と、期限後の直し方を、文例とWordPressの手順で説明します。",
      h1: "確定申告の受付・締切ページのAI検索対策：受付状況・書類の締切・期限後の案内の書き方",
      lead: "確定申告の時期に「今からでも頼める税理士は？」と聞かれたAIが答えるには、事務所のページに、新規を受け付けているか、いつまでか、書類はいつまでに要るかが、年と日付つきで書いてある必要があります。書くときは、事務所の締切と法律上の期限を分け、「令和8年分（2026年分、2027年に提出）」のように何年分かを省かないことが大切です。受付が終わったらその日のうちに書き換え、ページは同じURLのまま翌年も使います。",
      intro: [
        "作成日：2026年12月16日（JST）。国税庁・英国政府の期限と、本文で紹介する事務所のページは、同日に読んで確かめました。文例の事務所・料金・件数は、説明のために作ったものです。",
        "この記事は、税理士事務所・会計事務所の「繁忙期の受付の案内」に絞っています。顧問料や業務の範囲、税理士会の広告の規程は[税理士事務所のAI検索対策](/guide/tax-accountant-office-ai-search)で扱っています。",
        "AIの回答は日や聞き方によって変わります。ここで説明するのは、AIが事務所の事実を正しく読める状態を作る方法で、回答に出ることを保証するものではありません。また、税務の助言ではありません。",
      ],
      sections: [
        {
          heading: "1月から3月に聞かれること：依頼の半分がこの時期に集まる",
          paragraphs: [
            `税理士などを探せるサービスのミツモアは、自社への確定申告の依頼のうち、約半分が1〜2月に集まり、2月の最終週と3月の第1週が最も多かったと公表しています（2022年8月〜2023年7月の依頼、[ミツモア](${SRC.meetsmore})）。1社の3年以上前のデータですが、探す人が短い期間に集中することがわかります。`,
            "この時期の質問は「良い税理士は？」よりも、「まだ間に合うか」に寄ります。質問と、答えに要る事実を並べます。",
          ],
          table: {
            head: ["質問の例", "答えに要る事実", "ないと起きやすいこと"],
            rows: [
              ["「今からでも確定申告を頼める税理士は？」", "新規を受け付けているか、いつまでか", "受付が終わった事務所に問い合わせが来る。空いている事務所が候補に入らない"],
              ["「税理士に書類はいつまでに渡せばいい？」", "事務所の書類の締切", "3月15日が書類の締切だと受け取られる"],
              ["「個人の確定申告だけでも受けてくれる？」", "単発の依頼を受けるか、受けない申告の種類", "顧問だけの事務所だと思われる"],
              ["「何を用意すればいい？」", "申告の種類ごとの書類の一覧", "他の事務所や古い年の一覧で答えられる"],
              ["「期限を過ぎたけど、頼める？」", "期限後の申告を受けるか、連絡の方法", "相談先が見つからず、申告がさらに遅れる"],
            ],
            caption: "質問は説明のための例です。聞かれる回数を調べたものではありません。",
          },
        },
        {
          heading: "事務所のページと解説記事を読んでわかったこと",
          paragraphs: [
            "この記事を書くために、確定申告の時期や会計事務所の集客を扱う日本語と英語の記事15本と、事務所や団体のページを読みました。解説記事は、申告の期限・費用の相場・サイトに載せる項目をよく説明しています。一方で、事務所が自分の受付状況や書類の締切をどう書き、終わったらどう直すかを説明したものは見当たりませんでした。",
            "実際の事務所のページには、参考になる書き方があります。",
          ],
          list: [
            `締切を「期限の何か月前」で決める：米国の Haynie CPAs は、依頼した情報はすべて申告期限の1か月前までに届くようにと書き、2025年分は2026年3月20日と日付も示しています（[Haynie CPAs](${SRC.haynie})）。`,
            `遅れた場合にどうなるかを書く：Strout Associates は、3月1日より後に届いた書類は期限の延長を申請すると書き、延長しても税金は元の期限までに払う必要があると添えています（[Strout Associates](${SRC.strout})）。`,
            `税目ごとの期限と書類の締切を1ページにまとめる：Wegner CPAs は、申告の期限の表と書類の締切を同じページに載せています（[Wegner CPAs](${SRC.wegner})）。`,
          ],
          after: [
            "ただ、日本の1件と米国の3件を読んだ範囲では、「いま新規を受け付けているか」を日付つきで書いたページはありませんでした。少ない例なので割合は言えませんが、ここを書くだけでも、他の事務所のページにない事実になります。",
          ],
        },
        {
          heading: "法律上の期限を正しく書く：令和8年分の日付",
          paragraphs: [
            "事務所の締切だけでなく、法律上の期限も同じページに書きます。国税庁が案内している令和8年分の日付は次のとおりです。",
          ],
          table: {
            head: ["税目", "申告・納付の期限", "あわせて書くとよいこと"],
            rows: [
              ["所得税・復興特別所得税", "2027年3月15日（月）", "申告の受付は2月16日（火）から。還付の申告は2月15日（月）以前でも提出できる。口座振替の日は4月23日（金）"],
              ["贈与税", "2027年3月15日（月）", "申告の受付は2月1日（月）から"],
              ["個人事業者の消費税", "2027年3月31日（水）", "口座振替の日は4月30日（金）"],
            ],
            caption: "出典：国税庁。2026年12月16日に確認。",
          },
          after: [
            `出典は、国税庁の[令和8年分の確定申告の案内](${SRC.nta})、[納期限と振替日の表](${SRC.ntaDue})、[暮らしの税情報](${SRC.ntaKurashi})です。自分のページに写すときも、国税庁のページへのリンクを付けておくと、読む人が確かめられます。`,
            `税務署の会場と取り違えられないようにもします。国税庁は、会場で相談したい人にLINEでのオンライン事前予約を案内していて、たとえば東京国税局のページでは、提出だけなら予約は不要としています（[国税庁：東京国税局の確定申告会場](${SRC.ntaTokyo})）。「当事務所へのご依頼は下のフォームから。税務署の会場の予約とは別です」と1行書けば、区別がつきます。`,
          ],
        },
        {
          heading: "年の書き方：「2026年の確定申告」は2つの意味に読める",
          paragraphs: [
            "確定申告には、所得があった年と提出する年があります。「2026年の確定申告」は、2026年に提出する令和7年分とも、2026年の所得を2027年に提出する令和8年分とも読めます。去年のページが残っていると、どちらの年の話かを見分ける手がかりがなくなります。",
          ],
          table: {
            head: ["避けたい書き方", "直した書き方"],
            rows: [
              ["今年の確定申告の受付を始めました", "令和8年分（2026年1〜12月の所得、2027年に提出）の受付を始めました"],
              ["2/19締切", "2027年2月19日（金）必着"],
              ["受付終了間近", "新規のご依頼は2027年2月12日（金）まで（1月12日時点で受付中）"],
              ["期限は3月15日です", "所得税の申告と納付の期限は2027年3月15日（月）、当事務所の書類の締切は2月19日（金）"],
            ],
          },
        },
        {
          heading: "そのまま使える文例：ページの冒頭に置く受付状況",
          paragraphs: [
            "ページのいちばん上に、次のような文章を置きます。画像やPDFにせず、本文の文字で書きます。日付・件数・料金・受ける申告の種類は、自分の事務所の事実に置き換えてください。",
          ],
          code: TEXT_JA,
          after: [
            "「受けていない申告」まで書くのは、断る問い合わせを減らすためです。件数の上限は、本当に決めている場合だけ書きます。決めていない上限や「残りわずか」を、急がせるために書いてはいけません。",
            `だれが申告書を作り、相談に答えるかも書きます。国税庁のQ&Aは、税理士または税理士法人でない人が税務相談や税務書類の作成を業として行うことは、決められた例外を除いてできず、無料でも業に当たりうると説明しています（[国税庁：税理士制度のQ&A](${SRC.ntaQa})）。相談会の案内を出す団体も、担当する税理士がだれかを書いておくと誤解がありません。`,
          ],
        },
        {
          heading: "書類の一覧は、申告の種類ごとに分けて書く",
          paragraphs: [
            "「必要書類はお問い合わせください」では、AIは他のサイトの一覧で答えるしかありません。かといって、全員分を1つの長い一覧にすると、自分に要るものがわからなくなります。見出しを申告の種類で分けます。下は整理の例で、実際に要る書類は事務所の判断で決めてください。",
          ],
          table: {
            head: ["見出し", "一覧に入れるものの例", "添える一言"],
            rows: [
              ["はじめて依頼する方（共通）", "前年の申告書の控え、本人確認の書類、還付金の受取口座", "前年の控えがない場合の連絡方法"],
              ["個人事業の方", "売上と経費の記録、請求書と領収書、会計ソフトのデータ", "集計を頼む場合の料金と、早めの締切"],
              ["不動産を貸している方", "家賃の入金の記録、管理会社の明細、借入金の返済予定表", "年の途中で買った・売った場合は事前に相談"],
              ["会社員で副業がある方", "源泉徴収票、副業の支払いの記録", "受ける副業の種類"],
              ["医療費などの控除がある方", "医療費の明細、寄附金や保険料の証明書", "控除だけの申告を受けるか"],
            ],
          },
          after: [
            "渡し方（郵送・持ち込み・オンライン）と、届いたことをどう知らせるかも書きます。マイナンバーや申告書を普通のメールで送ってもらう案内は避け、事務所が使っている安全な受け渡しの方法を1つ示します。",
          ],
        },
        {
          heading: "状況が変わるたびの書き換え：5つの状態",
          paragraphs: [
            "受付の案内は、時期によって正しい答えが変わります。先に5つの状態の文章を作っておけば、忙しい時期でも差し替えるだけで済みます。",
          ],
          table: {
            head: ["状態", "冒頭に書くこと", "直す場所"],
            rows: [
              ["受付の前（12月まで）", "令和8年分の受付は2027年1月5日（火）に始めます", "このページ、トップページのお知らせ"],
              ["受付中", "2月12日（金）まで受付中。書類は2月19日（金）必着", "このページ、料金ページ、Googleビジネスプロフィールの投稿"],
              ["新規は終了", "令和8年分の新規は2月12日に終了しました。書類をお預かりした方の申告は進めています", "このページ、申し込みフォーム（閉じる）、トップページ"],
              ["期限の後", "申告の期限は過ぎました。期限後の申告は受けています／受けていません", "このページ、よくある質問"],
              ["来年の準備（4月以降）", "令和8年分は終わりました。令和9年分の受付は2028年1月の予定です", "このページ、確定申告に触れた過去のお知らせ"],
            ],
          },
          after: [
            "見落としやすいのはフォームとお知らせです。ページに「終了」と書いても、フォームが開いたままなら問い合わせは来ます。トップページの「受付開始」のお知らせが残っていれば、AIが読む事実も2つになります。",
          ],
        },
        {
          heading: "期限を過ぎた人への案内：あわてさせず、正しい事実を書く",
          paragraphs: [
            `国税庁は、確定申告を忘れていたと気づいたら、できるだけ早く申告するよう案内しています。期限後の申告では無申告加算税がかかることがあり、税務署の調査の通知より前に自分から申告した場合は5%です。期限から1か月以内に自主的に申告し、税金を期限までに納めていたなどの条件を満たせば、かからない場合もあります。納める税金は申告書を出した日が納期限になり、延滞税もかかります（[国税庁 No.2024](${SRC.nta2024})、2026年4月1日現在の法令）。`,
            "事務所のページには、この説明を国税庁へのリンクと一緒に短く書き、期限後の申告を受けるか、いつ返事ができるかを続けます。「必ず加算税がかかりません」「まだ間に合います」のような言い切りは、条件を知らない人を誤らせるので避けます。",
          ],
        },
        {
          heading: "ページのURLは1つにして、毎年使う",
          paragraphs: [
            "「/2027-kakutei/」「/2028-kakutei/」と毎年ページを増やすと、去年の締切が検索やAIに残ります。/kakutei-shinkoku/ のような年のないURLを1つ決め、毎年書き換えます。去年分の案内が別のページにあるなら、今のページへ転送するか、冒頭に「令和7年分の案内です。受付は終了しました」と書いて今のページへリンクします。",
            `Google には、指定した日のあとに検索結果に出さないよう伝える unavailable_after という指定があります。ただ、毎年使うページには向きません。Google の Gary Illyes 氏は、日付を後ろへ変えること自体は問題ないものの、新しい日付を知るにはもう一度ページを読む必要があると説明しています（[Search Engine Roundtable](${SRC.ser})、2026年7月29日）。1回だけの相談会のお知らせなど、本当に終わるページに限って考えます。`,
          ],
        },
        {
          heading: "WordPressでの手順",
          list: [
            "固定ページを1つ作る：URLは年を入れない（例：/kakutei-shinkoku/）。タイトルは「確定申告の受付状況と締切」。年は本文と見出しに書く。",
            "冒頭に受付状況と最終更新日を置く：上の文例を使い、続けて書類の一覧、料金、期限後の案内、よくある質問の順にする。",
            "5つの状態の文章を下書きに保存しておく：切り替える日を事務所のカレンダーに入れ、担当者を1人決める。",
            "日付で決まる切り替えは自動にしてもよい：次の項のコードを使う。件数で締め切る場合は、手で直す。",
            "申し込みフォームに終了日を決める：フォームのプラグインに期限の機能がなければ、終了日にフォームを外し、終了の文章に替える。",
            "料金ページ・トップページ・過去のお知らせから、このページへリンクする：日付は他のページに写さず、このページだけに書く。直す場所が1つで済む。",
            "保存したらキャッシュを消す：ログアウトした状態で開き、新しい文章が出ているかを見る。更新を検索に知らせる方法は[サイトの更新をAI検索に早く届ける方法](/guide/sitemap-lastmod-indexnow-ai-search)を参照。",
          ],
        },
        {
          heading: "日付で受付状況を切り替えるコード",
          paragraphs: [
            "「2月12日まで」のように日付で決まる切り替えは、短いコードで自動にできます。ページに [intake_status] と書くと、その日に合う文章がサーバー側で出ます。JavaScriptで差し替える方法と違い、HTMLだけを読むクローラーにも同じ文章が見えます。子テーマの functions.php か、コードを追加するプラグインに入れます。",
          ],
          code: PHP_JA,
          after: [
            "このコードは、日付を変えて各文章が切り替わることをPHPで確かめましたが、実際のWordPressサイトでは試していません。先にテスト環境で動かしてください。",
            "注意が2つあります。ページのキャッシュが残っていると、日付が変わっても古い文章が出続けるので、切り替えの日にキャッシュを消します。また、コードで文章が変わっても、WordPressの更新日時は動きません。最終更新日とサイトマップの日時も新しくするには、切り替えの日にページを開いて内容を確かめ、保存します。",
          ],
        },
        {
          heading: "土曜も開ける場合：営業時間と構造化データ",
          paragraphs: [
            `繁忙期だけ土曜も受け付けるなら、本文に「2027年2月1日〜3月15日は、土曜も10:00〜16:00に受け付けます」と書き、Googleビジネスプロフィールにも、開ける土曜の日付ごとに特別営業時間を入れます（[Google ビジネス プロフィール ヘルプ](${SRC.gbpJa})）。構造化データでは、schema.org の specialOpeningHoursSpecification に、期間を validFrom と validThrough で書けます（[schema.org](${SRC.schema})）。`,
          ],
          code: SCHEMA_JA,
          after: [
            "構造化データは本文と同じ内容にし、期間が過ぎたら消します。書いたからといってAIに引用されるわけではなく、本文の事実を機械にも読みやすくする補助です。受付状況そのものは、まず本文の文字で書きます。祝日や休業の書き方は[営業時間・臨時休業をAIに正しく読ませる書き方](/guide/business-hours-holidays-ai-search)にまとめています。",
          ],
        },
        {
          heading: "Nurevo AEOでできること・できないこと",
          paragraphs: [
            "Nurevo AEO（WordPressプラグイン、Freeは0円）は、設定に入れた事務所の名前・住所・電話・営業時間・サービスを、構造化データと /llms.txt に出します。/llms.txt には公開中の投稿と固定ページを更新日時の新しい順に最大30件載せるので、受付状況のページも、直して保存すると上に来ます。ページごとのよくある質問を登録し、そのページだけに FAQPage として出すこともできます。",
            "一方で、受付中か終了かを自動で判断したり、締切の日に文章を替えたりはしません。期間の決まった土曜営業を入れる専用の欄もないので、上の構造化データは自分で足します。サービスの説明に締切を書いた場合は、終了の日に設定画面でも直してください。",
            "SEO SIMPLE PACK と VK All in One Expansion Unit とは、0.9.1 から構造化データを重複させずに一緒に使えます。有料のプランは、Standard が月3,000円、Pro が月14,800円からです。",
            `今のサイトをAIが読める状態かは、[無料のチェック](/check)で確かめられます。WordPressなら、[WordPress.orgから無料で入れてみる](${WP_ORG})こともできます。`,
          ],
        },
        {
          heading: "AIの答えを確かめる：切り替えの前後に同じ質問をする",
          list: [
            "質問を4つ決める：「（事務所名）は令和8年分の確定申告を受け付けている？」「（事務所名）の書類の締切は？」「（市の名前）で今から確定申告を頼める税理士は？」「（事務所名）は期限後の申告を受けている？」",
            "受付を始めた週、終了した翌日、期限の翌週に、同じ質問をする。日付、AIの名前、答え、出典のURLを記録する。",
            "古い締切で答えられたら、出典のページを見る。自分のサイトの古いお知らせなら直し、外部の掲載先なら修正を頼む。",
            "1回の答えで決めない。同じ質問でも答えは変わるので、日を変えて何度か聞く。",
          ],
          after: ["質問の選び方と数字の読み方は[AIでの登場率の測り方](/guide/measure-ai-visibility)にあります。"],
        },
        {
          heading: "公開前のチェックリスト",
          list: [
            "冒頭で、新規を受け付けているかと、いつまでかを答えている",
            "「令和8年分」と提出する年の両方を書いた",
            "事務所の書類の締切と、法律上の期限を分けて書いた",
            "法律上の期限に、国税庁へのリンクを付けた",
            "受ける申告と受けない申告を書いた",
            "書類の一覧を、申告の種類ごとに分けた",
            "件数の上限や「残りわずか」は、本当のことだけを書いた",
            "期限後の申告を受けるかを書いた",
            "終了した日に、ページ・フォーム・お知らせを直す担当者を決めた",
            "去年の案内を転送するか、終了と書いた",
            "最終更新日が、実際に直した日になっている",
          ],
        },
      ],
      faqs: [
        { q: "受付を終了したら、ページを非公開にしたほうがいいですか？", a: "残して「終了しました」と書くほうが役に立ちます。ページを消すと、「受け付けているか」の答えがサイトからなくなり、古いお知らせや外部の情報で答えられやすくなります。期限後の申告を受けるか、次の受付がいつかも書いておきます。" },
        { q: "事務所の締切は、申告期限の何日前にすればいいですか？", a: "決まった日数はありません。米国の事務所には、期限の1か月前までと書いている例があります。1件にかかる時間と、書類の不足を確かめるやり取りの時間から逆算して決め、理由も一言添えると伝わりやすくなります。" },
        { q: "混み具合がまだわからない12月は、何を書けばいいですか？", a: "受付を始める日、受ける申告の種類、書類の一覧、去年までと変わった点を書きます。締切が決まっていなければ「1月5日にこのページでお知らせします」と、いつ決まるかを書きます。" },
        { q: "「まだ間に合います」と書いてもいいですか？", a: "日付のない「まだ」は、期限が過ぎても残ると誤りになります。「2027年2月12日（金）まで新規のご依頼を受け付けています」のように、条件と日付で書いてください。" },
        { q: "受付状況をSNSだけで知らせるのでは足りませんか？", a: "SNSの投稿は流れていき、どれが最新かがわかりにくくなります。サイトの受付状況のページを正とし、SNSからはそこへリンクします。" },
        { q: "税理士事務所以外でも使えますか？", a: "受付の期間と締切がある仕事なら、考え方は同じです。事務所の締切と制度の期限を分け、何年度の話かを書き、終わったら同じ日に直します。補助金の申請支援については[補助金申請支援のAI検索対策](/guide/subsidy-application-support-ai-search)を参照してください。" },
        { q: "このページを作れば、AIの答えに必ず出ますか？", a: "いいえ。どのページを出典に選ぶかは各AIが決め、答えは日によって変わります。できるのは、聞かれたときに今年の正しい事実が読める状態にしておくことです。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "受付を始める前に、AIが事務所のサイトを読めるか確認",
        body: "登録不要の無料チェックで、構造化データやllms.txt、AI検索のクローラーの許可など、AIが読む情報の状態がわかります。WordPressなら、Nurevo AEOで不足分を無料で整えられます。",
        label: "無料でAI可読性をチェック",
        href: "/check",
        secondary: { label: "WordPress.orgでNurevo AEOを入手", href: WP_ORG },
      },
      footnote: "Google、Googleビジネスプロフィール、ChatGPT、Perplexity、WordPress、LINE、ミツモア、Haynie CPAs、Strout Associates、Wegner CPAs、SEO SIMPLE PACK、VK All in One Expansion Unitおよび各製品名・事務所名は、それぞれの権利者の商標または登録商標です。Nurevoはこれらの企業・事務所と提携・協賛関係にありません。",
    },

    en: {
      title: "Tax Season Deadline Pages: AI Search Guide for Firms | Nurevo",
      description: "Help AI answer \"who can still do my taxes?\" with this year's facts: wording for intake status, document cutoffs and late returns, plus WordPress steps to keep it current.",
      h1: "Tax season deadline pages for AI search: how to state intake status, document cutoffs and late-return help",
      lead: "When someone asks an AI \"which tax preparer is still taking new clients?\", it can only answer from what firms have published. Your page needs to say, with a year and a date, whether you are taking new clients, until when, and when documents are due. Keep your office cutoff separate from the legal deadline, and always name the tax year, such as \"2026 returns, filed in 2027\". When intake closes, change the page that day, and keep using the same URL next year.",
      intro: [
        "Written December 16, 2026 (JST). The Japanese and UK government deadlines, and the firm pages mentioned here, were read that day. The 2027 US dates come from news and tax-software sources, as noted below. The firm, fees and client numbers in the sample wording are invented.",
        "This guide covers one page: a tax or accounting office's busy-season intake notice. For retainers, scope of work and who is registered, see [AI search for tax accountants](/guide/tax-accountant-office-ai-search).",
        "AI answers change from day to day and with the wording of the question. These steps help AI read your facts correctly. They do not guarantee a mention, and nothing here is tax advice.",
      ],
      sections: [
        {
          heading: "What people ask in tax season",
          paragraphs: [
            `Meetsmore, a Japanese service that matches people with tax accountants and other professionals, reports that about half of its yearly tax-return requests arrived in January and February, with the peak in the last week of February and the first week of March. Japan's deadline is March 15 ([Meetsmore](${SRC.meetsmore}), in Japanese; requests from August 2022 to July 2023). It is one company's data and more than three years old, but it shows how tightly demand bunches up before a deadline.`,
            "At that point the question is less \"who is good?\" and more \"is there still time?\" Here are typical questions and the facts needed to answer them.",
          ],
          table: {
            head: ["Example question", "Facts needed", "What tends to happen without them"],
            rows: [
              ["\"Which tax preparers are still taking new clients?\"", "Whether intake is open, and until when", "Full firms get calls, and firms with room are not considered"],
              ["\"When do I need to give my accountant my documents?\"", "Your office's document cutoff", "People assume the filing deadline is the document deadline"],
              ["\"Will they do just a personal return?\"", "Whether you take one-off returns, and which types you decline", "You look like a retainer-only firm"],
              ["\"What should I bring?\"", "A document list for each type of return", "The answer comes from another firm's list, or an old one"],
              ["\"I missed the deadline. Can someone still help?\"", "Whether you take late returns, and how to reach you", "The person finds no one and files even later"],
            ],
            caption: "The questions are illustrations, not a study of how often each is asked.",
          },
        },
        {
          heading: "What we found in existing guides and firm pages",
          paragraphs: [
            "For this guide we read 15 Japanese and English articles on tax season and marketing for accounting firms, plus pages from firms and public bodies. The articles cover filing dates, typical fees and what a firm's website should include. We found none that explain how a firm should word its own intake status and document cutoff, or what to do with the page afterwards.",
            "Some firms' own pages offer good models:",
          ],
          list: [
            `Tie the cutoff to the deadline. Haynie CPAs asks for all requested information at least one month before the filing deadline and gives a date: March 20, 2026 for 2025 individual returns ([Haynie CPAs](${SRC.haynie})).`,
            `Say what happens to late documents. Strout Associates says it files an extension for documents received after March 1, and reminds clients that any tax is still due by the original deadline ([Strout Associates](${SRC.strout})).`,
            `Put filing deadlines and document dates together. Wegner CPAs lists both on one tax hub page ([Wegner CPAs](${SRC.wegner})).`,
          ],
          after: [
            "None of the four firm pages we read (three in the US, one in Japan) gave a dated statement of whether the firm was taking new clients. Four pages say nothing about firms in general, but a dated status line is a useful fact that others may not be publishing.",
          ],
        },
        {
          heading: "State the legal deadline correctly",
          paragraphs: [
            "Put the legal deadline on the same page as your own cutoff, with a link to the tax authority. These are the main dates for individuals in the coming season.",
          ],
          table: {
            head: ["Country", "Return", "Deadline", "Note"],
            rows: [
              ["United States", "2026 federal individual return (Form 1040)", "Thursday, April 15, 2027", "October 15, 2027 if an extension is requested by April 15"],
              ["United Kingdom", "Self Assessment, tax year 2025 to 2026", "Online return and payment: 11:59pm, January 31, 2027", "The paper deadline was October 31, 2026"],
              ["Japan", "2026 income tax", "Monday, March 15, 2027", "Filing period opens February 16; refund claims can be filed earlier"],
              ["Japan", "2026 consumption tax (sole proprietors)", "Wednesday, March 31, 2027", "Direct debit on April 30"],
            ],
            caption: "Checked December 16, 2026. Sources are linked below.",
          },
          after: [
            `US: we did not find an IRS page with the 2027 dates, so they come from [Newsweek](${SRC.newsweek}) (December 8, 2026) and [TaxAct](${SRC.taxact}) (November 3, 2026). Both said the IRS had not yet announced when it would start accepting returns. Confirm the dates with the IRS before you publish. On extensions, the IRS says they give "extra time to file, not additional time to pay" ([IRS](${SRC.irs}), April 2026). UK: [GOV.UK](${SRC.govuk}). January 31, 2027 is a Sunday, and the page does not mention moving the deadline, so do not tell clients it moves. Japan: the National Tax Agency's [filing notice](${SRC.nta}) and [payment date table](${SRC.ntaDue}), both in Japanese.`,
          ],
        },
        {
          heading: "Name the tax year: \"2026 taxes\" can mean two things",
          paragraphs: [
            "A return has the year the income was earned and the year it is filed. \"2026 tax season\" can mean 2025 returns filed in 2026, or 2026 returns filed in 2027. If last year's page is still online, nothing tells a reader or an AI which one you mean.",
          ],
          table: {
            head: ["Avoid", "Write instead"],
            rows: [
              ["Now booking for this tax season", "Now booking 2026 returns (income from January to December 2026, filed in 2027)"],
              ["Documents due 3/12", "Documents due Friday, March 12, 2027"],
              ["Spots filling fast", "New clients until Friday, February 12, 2027 (open as of January 12)"],
              ["The deadline is April 15", "The IRS deadline is April 15, 2027. Our document cutoff is March 12, 2027"],
            ],
          },
        },
        {
          heading: "Sample wording for the top of the page",
          paragraphs: [
            "Put a block like this first, as page text and not as an image or PDF. Replace the dates, limits, fees and return types with your own. The example is for a US firm.",
          ],
          code: TEXT_EN,
          after: [
            "Listing what you do not prepare saves both sides a call. Mention a client limit only if you really have one. Do not invent a limit, or write \"almost full\", to hurry people.",
            "Say who prepares the return and what credentials they hold. In Japan, for example, only licensed tax accountants may prepare returns or give individual tax advice as a business, with limited exceptions, and that applies even when the service is free " + `([National Tax Agency](${SRC.ntaQa}), in Japanese). Check the rules where you work.`,
          ],
        },
        {
          heading: "List documents by type of return",
          paragraphs: [
            "If your page says \"contact us for a document list\", an AI can only use someone else's. One long list for everybody is not much better, because readers cannot tell what applies to them. Use a heading for each type of return. This is a way to organize the list; decide the actual documents yourself.",
          ],
          table: {
            head: ["Heading", "Examples to list", "Add a line about"],
            rows: [
              ["All new clients", "Last year's return, ID, bank details for a refund", "What to do if last year's return is missing"],
              ["Self-employed", "Income and expense records, invoices and receipts, bookkeeping file", "The fee for sorting records, and an earlier cutoff"],
              ["Landlords", "Rent received, property manager statements, loan statements", "Contacting you first if a property was bought or sold"],
              ["Employees with side income", "Wage statements, records of side payments", "Which kinds of side income you handle"],
              ["Deductions and credits", "Medical, donation and insurance records", "Whether you take returns filed only to claim these"],
            ],
          },
          after: [
            "Say how to send documents and how you confirm they arrived. Avoid asking for tax ID numbers or returns by ordinary email; name the one secure method your office uses.",
          ],
        },
        {
          heading: "Five states, written in advance",
          paragraphs: [
            "The right answer changes during the season. If you write all five versions beforehand, updating the page takes a minute even in your busiest week.",
          ],
          table: {
            head: ["State", "What the top of the page says", "Where to change it"],
            rows: [
              ["Before intake", "We start taking 2026 returns on January 5, 2027", "This page, home page notice"],
              ["Open", "Open to new clients until February 12. Documents due March 12", "This page, pricing page, Google Business Profile post"],
              ["Closed to new clients", "New-client intake for 2026 returns closed on February 12. We are still working on returns for existing clients", "This page, intake form (close it), home page"],
              ["After the deadline", "The April 15 deadline has passed. We do / do not take late and extended returns", "This page, FAQ"],
              ["Off season", "2026 returns are finished. We expect to open for 2027 returns in January 2028", "This page, old news posts that mention tax season"],
            ],
          },
          after: [
            "The form and the news posts are easy to forget. If the page says \"closed\" but the form still works, people will keep applying. If a \"now open\" notice stays on the home page, your site states two different facts.",
          ],
        },
        {
          heading: "Help for people who missed the deadline",
          paragraphs: [
            "Say whether you take late returns, how soon you can reply, and where the official rules are. Keep the explanation short and link to the tax authority, because penalties depend on the person's situation and the country.",
            `In Japan, the National Tax Agency tells people who forgot to file to do so as soon as they can. The penalty for not filing on time is 5% if the person files voluntarily before notice of an audit, and it can be waived if they file within one month and meet other conditions, including having paid on time. Late-payment interest also applies ([National Tax Agency No. 2024](${SRC.nta2024}), in Japanese, law as of April 1, 2026).`,
            "Avoid flat statements such as \"no penalty\" or \"you still have time\". They mislead anyone who does not meet the conditions.",
          ],
        },
        {
          heading: "Use one URL every year",
          paragraphs: [
            "If you add /2027-taxes/ and then /2028-taxes/, last year's cutoff stays available to search engines and AI. Choose one address without a year, such as /tax-season/, and rewrite it each season. If an older page exists, redirect it, or open it with \"This is the notice for 2025 returns. Intake has closed\" and link to the current page.",
            `Google supports an unavailable_after tag, which asks it to stop showing a page after a given date. It does not suit a page you reuse. Google's Gary Illyes said moving the date later is fine, but Google has to crawl the page again to see the new date ([Search Engine Roundtable](${SRC.ser}), July 29, 2026). Consider it only for pages that really end, such as a one-time workshop notice.`,
          ],
        },
        {
          heading: "WordPress steps",
          list: [
            "Create one page with no year in the URL, such as /tax-season/. Title it \"Tax season: intake status and deadlines\", and put the year in the text and headings.",
            "Start with the status block and a last-updated date. Follow with the document lists, fees, help for late filers and FAQ.",
            "Save all five versions of the status text in a draft. Put the switch dates in the office calendar and name one person responsible.",
            "Automate only the changes that depend on a date, using the code in the next section. If you close when a limit is reached, change the page by hand.",
            "Give the intake form an end date. If your form plugin cannot do that, remove the form on closing day and put the \"closed\" text in its place.",
            "Link to this page from your pricing page, home page and old posts. Do not copy the dates there, so you have only one place to update.",
            "Clear the cache after saving, then open the page while logged out to confirm the new text. To let search engines know, see [getting site updates into AI search](/guide/sitemap-lastmod-indexnow-ai-search).",
          ],
        },
        {
          heading: "Code that switches the status line by date",
          paragraphs: [
            "A short piece of code can handle changes that depend on a date. Put [intake_status] on the page, and the server prints the line that applies that day. Crawlers that read only the HTML see the same text, which is not always true when JavaScript swaps it. Add the code to a child theme's functions.php or with a code snippets plugin.",
          ],
          code: PHP_EN,
          after: [
            "We ran this code in PHP with different dates to confirm that each line appears, but not on a live WordPress site. Try it on a staging site first.",
            "Two cautions. A cached page keeps showing the old line after the date changes, so clear the cache on each switch date. Also, when the code changes the text, WordPress does not change the page's modified time. To update the last-updated date and the sitemap, open the page that day, check it and save it.",
          ],
        },
        {
          heading: "Opening on Saturdays: hours and structured data",
          paragraphs: [
            `If you open on Saturdays during the season, say so in the text: "From February 1 to April 15, 2027 we are also open Saturdays, 10:00 to 16:00." In Google Business Profile, set special hours for the date of each Saturday you open ([Google Business Profile Help](${SRC.gbp})). In structured data, schema.org's specialOpeningHoursSpecification takes a period through validFrom and validThrough ([schema.org](${SRC.schema})).`,
          ],
          code: SCHEMA_EN,
          after: [
            "Keep the structured data the same as the visible text, and remove it when the period ends. It makes your facts easier for machines to read, but it does not earn citations by itself. State your intake status in the page text first. For holidays and closures, see [business hours and AI search](/guide/business-hours-holidays-ai-search).",
          ],
        },
        {
          heading: "What Nurevo AEO does and does not do",
          paragraphs: [
            "Nurevo AEO is a WordPress plugin with a free plan. It publishes your firm's name, address, phone, opening hours and services as structured data and in /llms.txt. That file lists up to 30 published posts and pages, most recently modified first, so your intake page moves to the top when you update and save it. You can also add questions and answers for a single page and publish them as FAQPage there.",
            "It does not decide whether you are open or closed, or change your text on a cutoff date. It has no field for seasonal Saturday hours, so you would add the structured data above yourself. If you put a cutoff in a service description, remember to change it in the settings too.",
            "From version 0.9.1 it also works alongside SEO SIMPLE PACK and VK All in One Expansion Unit without duplicating structured data. Paid plans are Standard at USD 20 a month and Pro from USD 99 a month.",
            `The [free check](/check) shows whether AI can read your site today. On WordPress, you can [try Nurevo AEO free from WordPress.org](${WP_ORG}).`,
          ],
        },
        {
          heading: "Check AI answers before and after each change",
          list: [
            "Choose four questions: \"Is [firm] taking new clients for 2026 returns?\", \"When does [firm] need my documents?\", \"Who in [city] can still do my tax return?\" and \"Does [firm] take late returns?\"",
            "Ask them in the week you open, the day after you close and the week after the deadline. Record the date, the AI service, the answer and the source URLs.",
            "If an answer gives an old cutoff, open the source it cites. Fix it if it is your own old notice, or ask the other site to correct it.",
            "Do not judge from one answer. The same question can get different replies, so ask again on other days.",
          ],
          after: ["For choosing questions and reading the results, see [how to measure AI visibility](/guide/measure-ai-visibility)."],
        },
        {
          heading: "Checklist before you publish",
          list: [
            "The opening says whether you are taking new clients, and until when",
            "Both the tax year and the filing year are stated",
            "Your document cutoff and the legal deadline are stated separately",
            "The legal deadline links to the tax authority",
            "The returns you take and decline are listed",
            "Documents are listed by type of return",
            "Any client limit or \"almost full\" wording is true",
            "The page says whether you take late returns",
            "One person is responsible for changing the page, form and notices on closing day",
            "Last year's notice redirects here or is marked as closed",
            "The last-updated date is the day you really changed the page",
          ],
        },
      ],
      faqs: [
        { q: "Should we unpublish the page once intake closes?", a: "It is more useful to keep it and say that intake has closed. If you remove it, your site no longer answers the question, and AI is more likely to rely on old notices or other sites. Also say whether you take late returns and when intake opens again." },
        { q: "How long before the filing deadline should our document cutoff be?", a: "There is no standard number of days. One US firm we read asks for everything a month ahead. Work back from how long a return takes you and how often you need to chase missing documents, and give the reason in a short sentence." },
        { q: "What should the page say in December, before we know how busy we will be?", a: "Give the date intake opens, the returns you take, the document lists and anything that has changed since last year. If the cutoff is not decided, say when it will be, such as \"we will post our cutoff here on January 5\"." },
        { q: "Can we write \"there is still time\"?", a: "\"Still\" has no date, so it becomes wrong if the page is not changed. Write the condition and the date: \"We are taking new clients until Friday, February 12, 2027.\"" },
        { q: "Is posting our status on social media enough?", a: "Posts scroll away, and it is hard to tell which is the latest. Treat the page on your site as the official version and link to it from your posts." },
        { q: "Does this work for firms that do not prepare tax returns?", a: "Yes, for any work with an intake period and an outside deadline. Separate your cutoff from the official one, name the year, and update the page on the day things change. For grant and subsidy applications, see [AI search for subsidy application support](/guide/subsidy-application-support-ai-search)." },
        { q: "Will this page guarantee that AI recommends our firm?", a: "No. Each AI service chooses its own sources, and answers vary. What you control is whether this year's correct facts are there to be read." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Before intake opens, check whether AI can read your site",
        body: "A free check with no sign-up shows the state of what AI reads: structured data, llms.txt and access for AI search crawlers. On WordPress, Nurevo AEO fills the gaps for free.",
        label: "Check AI readability for free",
        href: "/check",
        secondary: { label: "Get Nurevo AEO on WordPress.org", href: WP_ORG },
      },
      footnote: "Google, Google Business Profile, ChatGPT, Perplexity, WordPress, Meetsmore, Haynie CPAs, Strout Associates, Wegner CPAs, TaxAct, Newsweek, SEO SIMPLE PACK, VK All in One Expansion Unit and other product and firm names are trademarks of their respective owners. Nurevo is not affiliated with them.",
    },
  },
};
