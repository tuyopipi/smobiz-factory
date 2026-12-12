// Content page (agency): do cookie consent banners, consent walls and age
// gates stop AI search from reading a client's site? Which implementations are
// harmless, which hide facts (full-page walls, redirects to a consent page,
// facts that only appear after "Accept" via JavaScript, age-gate redirects),
// how to check with curl / view-source / Search Console, WordPress consent
// plugin settings to look at, Core Web Vitals, browser AI agents and consent,
// and what to put in a care plan.
//
// Separate from agency-ai-crawler-blocking-audit (CDN/WAF refusing the crawler
// with 403/429), ai-crawlers-javascript-rendering (JavaScript in general),
// ai-agent-ready-website (forms and buttons agents can use), gated-content-
// whitepaper-ai-search (forms in front of downloads) and the unmerged liquor
// shop article (#194, what an alcohol shop writes). This page is only about the
// consent / age layer that sits on top of an otherwise readable page.
//
// Written 2026-12-12 14時 (JST).
//
// Nurevo AEO facts (experiments/webmcp-canary/wordpress-plugin/webmcp-canary/
// readme.txt, Stable tag 0.9.2):
// - "All of it is rendered on your own server, so crawlers that never run
//   JavaScript still see it." (JSON-LD, llms.txt, AI crawler rules)
// - The browser tag is opt-in, off by default; while off no script is
//   enqueued; if on, a script from https://nurevo.jp/tag.js loads on public
//   pages and reports form structure and submission outcomes, designed not to
//   send typed values; "You do not need it for AEO."
// - Free diagnosis reads the public front page, /robots.txt and /llms.txt. We do
//   NOT claim it detects cookie banners or age gates.
//
// Outside facts and where they were read (2026-12-12):
// - Google Search Central, avoid intrusive interstitials (ja, last updated
//   2026-12-08): use banners instead of interstitials; unless legally required,
//   don't cover the whole page and don't redirect users to another page for
//   consent or input; legally required interstitials (age checks) are exempt
//   but: keep at least part of the content indexable, don't redirect requests
//   to a separate page, for adult-content age verification let Googlebot crawl
//   without triggering the check after verifying Googlebot. The page does not
//   single out cookie consent and says nothing about AI crawlers.
// - web.dev "Cookie notice best practices" (Hempenius, Pollard; updated
//   2024-06-13): notices rarely the LCP element except large mobile text
//   blocks; very common CLS cause when pushed in at top; reserve space / fixed
//   footer / overlay; load script async, from the main HTML not a tag manager;
//   preconnect; footer placement usually preferred; "Accept" click can raise
//   INP when many third-party scripts load at once.
// - Search Engine Roundtable 2020-01-16 (Mueller): cookie banners are fine; an
//   interstitial that replaces content means Google won't see the content.
// - 総務省 資料39-1「利用者情報の外部送信規律の遵守に関するとりまとめ骨子（案）」
//   (2026-05-26, draft): the rule covers only 4 service types; websites a
//   company sets up for its own information or selling its own goods are not
//   電気通信事業 (unless they also provide information to others); minimum is
//   notice or publication (通知・公表); opt-in not necessarily required;
//   non-covered sites are encouraged to follow the spirit.
// - Vercel 2024-12-17 (with MERJ): major AI crawlers (OAI-SearchBot,
//   ChatGPT-User, GPTBot, ClaudeBot, PerplexityBot) do not render JavaScript;
//   Gemini uses Googlebot's infrastructure (already used in
//   ai-crawlers-javascript-rendering, 2026-11-26).
// - Cookiebot support (updated 2026-08-18): banner not shown to crawlers,
//   served as if full consent; banner text not indexed; automatic blocking
//   loads synchronously, manual mode async. Vendor claim, detection method not
//   stated.
// - Pandectes help (Shopify app, updated 2026-10-27): default bots follow the
//   normal flow; option "Hide the banner and treat as consent given" for known
//   bots by user agent only; per-bot rules incl. "treat as consent denied";
//   disguised user agents may not be detected; nothing recorded in consent
//   records.
// - CookieYes KB (2026-09-01): skipping a banner is not accepting; some agents
//   don't run JS so the banner and Consent Mode may not run at all.
// - CookieYes blog agent readiness (2026-08-10): an agent's click is not
//   automatically valid consent.
// - ja.wordpress.org tag "cookie-consent" (read 2026-12-12): Complianz and
//   CookieYes 1,000,000+ installs each; GDPR Cookie Compliance 300,000+;
//   WPConsent 200,000+; Real Cookie Banner and Cookiebot 100,000+.
// Top articles read 2026-12-12: CookieYes (2024-10-11), CookieScript
// (2025-09-19), SER (2020-01-16), Cookiebot support (2026-08-18), Pendium
// (2026-05-25), Pravin Kumar (2026-10-27), OneTrust (2021-11-11), brandlight,
// Cookie Information (2026-07-06); ja: WPForms ja (2026-07-07), Seahawk /ja/
// (served the English page, 2026-06-26), web.dev ja, Google ja.
// Not stated on purpose: how individual WordPress consent plugins treat bots
// (wordpress.org plugin pages could not be read this run), whether OpenAI /
// Perplexity treat consent walls specially (no official statement found),
// GDPR / 個人情報保護法 details beyond the 総務省 outline (not legal advice),
// performance numbers from vendor articles (secondhand).
const WP_ORG = "https://wordpress.org/plugins/nurevo-webmcp/";
const PARTNER = "https://nurevo.jp/partner/";
const SRC = {
  google: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials?hl=ja",
  googleEn: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials",
  webdev: "https://web.dev/articles/cookie-notice-best-practices?hl=ja",
  webdevEn: "https://web.dev/articles/cookie-notice-best-practices",
  ser: "https://www.seroundtable.com/google-cookie-banners-are-fine-for-search-28842.html",
  soumu: "https://www.soumu.go.jp/main_content/001074356.pdf",
  vercel: "https://vercel.com/blog/the-rise-of-the-ai-crawler",
  cookiebot: "https://support.cookiebot.com/hc/en-us/articles/360005114894-Does-using-Cookiebot-affect-my-website-s-performance-SEO-ranking-and-indexation-of-content",
  pandectes: "https://help.pandectes.io/en/article/bots-blocking-new-version-y6ex3x/",
  cyGcm: "https://www.cookieyes.com/knowledge-base/google-consent-mode/how-does-gcm-behave-when-agent-skips-banner/",
  cyAgent: "https://www.cookieyes.com/blog/agent-readiness-websites/",
  cySeo: "https://www.cookieyes.com/blog/cookie-consent-and-seo/",
  cookieScript: "https://cookie-script.com/guides/seo-impact-2026",
  pendium: "https://pendium.ai/learn/how-your-shopify-cookie-banner-blocks-chatgpt-and-the-fix",
  pravin: "https://www.pravinkumar.co/blog/how-ai-search-reads-a-page-behind-a-cookie-banner-2026",
  onetrust: "https://www.onetrust.com/blog/cookie-consent-performance-seo-availability/",
  cookieInfo: "https://support.cookieinformation.com/articles/faq/will-the-consent-banner-impact-my-seo/",
  wpformsJa: "https://wpforms.com/ja/best-cookie-consent-plugins-for-wordpress/",
  wpTag: "https://ja.wordpress.org/plugins/tags/cookie-consent/",
  openaiBots: "https://developers.openai.com/api/docs/bots",
  perplexityBots: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
};

const CURL = `# 確かめたいページ（トップ・料金・アクセス・予約など）
URL="https://example.com/price/"

# 1) リダイレクトの行き先を見る（同意ページ・年齢確認ページに飛ばしていないか）
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\\n' "$URL"
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\\n' -A "OAI-SearchBot/1.0" "$URL"

# 2) JavaScriptを実行しないで受け取るHTMLに、大事な事実が入っているか
#    （料金・住所・電話・営業時間など、ページに書いてあるはずの言葉で調べる）
curl -sL -A "OAI-SearchBot/1.0" "$URL" > raw.html
grep -c "税込" raw.html
grep -o "〒[0-9-]*[^<]*" raw.html | head -3

# 3) 同意ツールが本文を差し替えていないか（本文の文字数の目安）
sed -e 's/<script[^>]*>.*<\\/script>//g' -e 's/<[^>]*>//g' raw.html | tr -d ' \\n' | wc -m

# 4) 同意ツールのスクリプトの読み込み方（async・defer があるか）
grep -oE '<script[^>]*(cookie|consent|cmp)[^>]*>' raw.html | head`;

const CURL_EN = `# The page to check (home, prices, location, booking ...)
URL="https://example.com/prices/"

# 1) Where does it redirect? (a consent page or an age-check page?)
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\\n' "$URL"
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\\n' -A "OAI-SearchBot/1.0" "$URL"

# 2) Are the key facts in the HTML you get without running JavaScript?
#    (search for words that must be on the page: prices, address, hours)
curl -sL -A "OAI-SearchBot/1.0" "$URL" > raw.html
grep -c "incl. tax" raw.html
grep -oiE "opening hours[^<]*" raw.html | head -3

# 3) Has the consent tool replaced the body? (rough body-text length)
sed -e 's/<script[^>]*>.*<\\/script>//g' -e 's/<[^>]*>//g' raw.html | tr -d ' \\n' | wc -m

# 4) How is the consent script loaded? (async or defer?)
grep -oE '<script[^>]*(cookie|consent|cmp)[^>]*>' raw.html | head`;

const REPORT = `【Cookieバナー・年齢確認の点検結果】◯◯様サイト（2026年◯月◯日）

1. 表示の形
   ・Cookieバナー：画面下の帯（本文は隠れない）／全面を覆う／別ページへ移動
   ・年齢確認：なし／同じURLの上に重ねる／別ページへ移動
2. JavaScriptを実行しないで読めるか（主なページ5つ）
   ・料金・住所・電話・営業時間：すべてHTMLにある／◯◯ページの◯◯がない
   ・同意のあとにだけ出る部分：地図・口コミ・予約カレンダー（中身の事実は本文にも書いてある／ない）
3. ボットの扱い（同意ツールの設定）
   ・ボットに同意ありとして扱う設定：使っていない／使っている（理由：◯◯）
4. 表示速度
   ・バナーによるレイアウトのずれ：なし／あり（◯◯ページ）
   ・同意ツールのスクリプト：async／同期
5. 変えたこと／お客様に決めていただきたいこと
   ・◯◯`;

const REPORT_EN = `Cookie banner and age gate check - <client> (<date>)

1. How they appear
   - Cookie banner: bar at the bottom (content visible) / covers the page / separate page
   - Age gate: none / overlay on the same URL / separate page
2. Readable without JavaScript? (five key pages)
   - Prices, address, phone, hours: all in the HTML / missing on <page>: <fact>
   - Shown only after consent: map, reviews, booking calendar (facts also written in text: yes / no)
3. Bot handling in the consent tool
   - "Treat bots as consented": not used / used (reason: ...)
4. Speed
   - Layout shift caused by the banner: none / yes (<page>)
   - Consent script: async / synchronous
5. What we changed / what we need you to decide
   - ...`;

export default {
  slug: "agency-cookie-banner-age-gate-ai-search",
  targetQueries: [
    "Cookieバナー AI検索 影響",
    "クッキー同意 ポップアップ SEO ChatGPT 読めない",
    "年齢確認 ページ AIクローラー",
    "cookie consent banner AI crawlers ChatGPT",
    "age gate SEO AI search crawler",
    "consent wall blocks content crawlers agency",
  ],
  related: ["agency-ai-crawler-blocking-audit", "ai-crawlers-javascript-rendering", "agency-aeo-monthly-service", "ai-agent-ready-website", "agency-new-site-build-ai-search"],
  locales: {
    ja: {
      title: "Cookieバナー・年齢確認がAI検索を邪魔していないか：制作会社の点検手順 | Nurevo",
      description: "画面下のCookieバナーはAI検索の妨げになりにくい一方、全面の同意画面・同意ページへの移動・同意後にだけ出る事実は、AIが本文を読めない原因になります。見分け方とcurlでの確かめ方、WordPressの設定。",
      h1: "Cookieバナーと年齢確認がAI検索を邪魔していないか：制作会社のための見分け方と点検の手順",
      lead: "画面の一部に出るCookieの同意バナーは、それだけでAI検索の妨げになることはほとんどありません。困るのは、ページ全体を覆う同意画面、同意や年齢確認のための別ページへの移動、そして「同意する」を押したあとにJavaScriptで出てくる部分に料金や住所などの事実を置いている場合です。ChatGPTやPerplexityの主なクローラーはJavaScriptを実行しないと報告されており、ボタンも押しません。この記事では、お客様のサイトがどの形かを見分ける表と、curlで確かめる手順、WordPressの同意プラグインで見る設定、保守に入れる項目をまとめます。",
      intro: [
        "作成日：2026年12月12日（JST）。対象は、お客様のサイトにCookieの同意バナーや年齢確認を入れる・保守する制作会社、WordPressの保守会社、フリーランスの方です。法律でどこまで必要かは、お客様の事業と訪問者の国で変わるため、この記事では判断しません。お客様と、必要に応じて専門家と決めてください。",
        "AIの回答は日や聞き方によって変わります。本文を読める形にすることは引用されるための前提で、AIの回答に出ることを保証するものではありません。",
      ],
      sections: [
        {
          heading: "よく読まれている記事と、足りないこと",
          paragraphs: [
            "「Cookieバナー SEO」「cookie consent banner SEO」「cookie banner ChatGPT」などで上位に出る英語9本・日本語2本を、2026年12月12日に読みました。英語は、[CookieYes](" + SRC.cySeo + ")（2024年10月11日）、[CookieScript](" + SRC.cookieScript + ")（2025年9月19日）、[Search Engine Roundtable](" + SRC.ser + ")（2020年1月16日）、[Cookiebotのヘルプ](" + SRC.cookiebot + ")（2026年8月18日更新）、[Pendium](" + SRC.pendium + ")（5月25日）、[Pravin Kumar](" + SRC.pravin + ")（10月27日）、[OneTrust](" + SRC.onetrust + ")（2021年11月11日）、brandlight、[Cookie Information](" + SRC.cookieInfo + ")（7月6日更新）。日本語は、[WPFormsの日本語版](" + SRC.wpformsJa + ")（7月7日更新）と、Seahawkの日本語のURL（中身は英語）でした。日本語で、Cookieバナーと検索・AIの関係を正面から扱った記事は見つかりませんでした。",
            "多くの記事は「バナーはSEOの問題にならない」で一致していますが、同意ツールの会社の記事が中心で、制作会社が点検するときに要る次の点が抜けていました。",
          ],
          table: {
            head: ["足りない点", "この記事で書いていること"],
            rows: [
              ["Googleの話だけで、JavaScriptを実行しないAIのクローラーへの影響がない", "Googleと、JavaScriptを実行しないクローラーを分けた見分け方の表"],
              ["「同意後にだけ出る部分」（地図・口コミ・予約カレンダー）に事実を置く問題に触れていない", "同意ツールが止める部分の中身を本文にも書く手順"],
              ["年齢確認（酒・成人向け）の扱いがない", "Googleの公式の書き方（2026年12月8日更新）と、別ページへ移動させない形"],
              ["確かめ方がない、または「ChatGPTに聞く」だけ", "curlでリダイレクト・本文・スクリプトの読み込み方を見る手順"],
              ["日本の外部送信規律と、バナーを入れる理由の整理がない", "総務省の資料（2026年5月26日、案）にある対象の範囲"],
              ["ボットを「同意あり」として扱う設定の注意がない", "同意ツールの設定の選び方と、記録・計測への影響"],
            ],
          },
        },
        {
          heading: "結論：見た目の形ごとの影響",
          paragraphs: [
            "Googleは、インタースティシャル（全面を覆う画面）ではなくバナーを使うこと、法律で義務付けられている場合を除いて「インタースティシャルでページ全体を覆わないようにする」「同意や入力のために、ユーザーを別のページにリダイレクトしないようにする」ことを勧めています（[Google 検索セントラル](" + SRC.google + ")、2026年12月8日更新）。Googleのジョン・ミューラー氏も、Cookieのバナーは問題ないが、本文を差し替える画面ではGoogleが本文を見られないと答えています（[Search Engine Roundtable](" + SRC.ser + ")、2020年）。",
            "AIのクローラーについては、OpenAI・Perplexityの公式文書（[OpenAI](" + SRC.openaiBots + ")、[Perplexity](" + SRC.perplexityBots + ")）に同意画面の扱いは書かれていません。手がかりは、OAI-SearchBot・ChatGPT-User・GPTBot・ClaudeBot・PerplexityBot などの主なAIのクローラーがJavaScriptを実行していなかったというVercelの集計です（[Vercel](" + SRC.vercel + ")、2024年12月17日）。そこから、次のように考えると点検しやすくなります。",
          ],
          table: {
            head: ["形", "Google", "JavaScriptを実行しないAIのクローラー", "判定"],
            rows: [
              ["画面の下か上の帯。本文はHTMLにあり、帯の後ろで読める", "問題になりにくい", "本文をそのまま読める", "このままでよい（表示速度だけ見る）"],
              ["全面を覆う画面。ただし本文はHTMLにある", "勧められない（法律で必要な場合を除く）", "HTMLの本文は読める", "帯に変えられないか相談"],
              ["全面を覆い、本文は「同意する」のあとにJavaScriptで出る", "本文を見られないおそれ", "本文を読めない", "直す"],
              ["同意や年齢確認のための別のURLへ移動させる", "そのページしか取得できない", "そのページしか取得できない", "直す"],
              ["本文は読めるが、地図・口コミ・予約カレンダーが同意後にだけ出る", "埋め込みの中身はもともと読まれにくい", "その部分は読めない", "中身の事実を本文にも書く"],
            ],
          },
          after: [
            "いちばん多いのは最後の形です。同意ツールは、同意の前にGoogleマップやYouTube、口コミや予約のウィジェットを止めて、代わりの枠を出します。止めること自体は同意ツールの役目ですが、「営業時間は予約カレンダーの中」「料金は埋め込みの表の中」というサイトでは、AIはその事実を読めません。",
          ],
        },
        {
          heading: "お客様がバナーを入れる理由を整理する",
          paragraphs: [
            "日本の電気通信事業法の外部送信規律について、総務省の資料（[とりまとめ骨子（案）](" + SRC.soumu + ")、2026年5月26日）は、規律の対象をメッセージ、SNS・掲示板・ネットショッピングモールなど、検索、ニュースや各種情報の提供という4つの種類のサービスに限っています。企業が自社の情報発信や自社商品の販売のために置くサイトは電気通信事業に当たらず、他者の情報も提供している場合に対象になる、と書かれています。対象のサービスでも、求められる最低限は「通知または公表」で、同意を必ず取る（オプトイン）ことまでは求めていません。対象外のサイトにも、同じ考え方で公表することを勧めています。",
            "一方、EUなど海外の訪問者を受けるサイトでは、別の決まりで同意が要る場合があります。どこまで必要かはお客様の事業によって違い、制作会社が決めることではありません。点検の前に、次の3つをお客様と確かめておくと、直し方を選びやすくなります。",
          ],
          list: [
            "なぜ入れたか（外部送信の公表のため、海外の訪問者のため、広告の計測のため、なんとなく）。",
            "全面の画面や、同意するまで計測しない設定が、本当に必要か（必要なら、その形のまま本文を読める形にする）。",
            "誰が決めたか（お客様、法務、制作会社の提案）。変えるときに確認する相手。",
          ],
        },
        {
          heading: "確かめる手順：4つを順に見る",
          paragraphs: [
            "ブラウザで見るだけでは、同意を押した状態の記憶（Cookie）が残っていて、初めての訪問者やクローラーと同じ画面になりません。シークレットウィンドウと、JavaScriptを実行しないで受け取るHTMLの両方で確かめます。",
          ],
          code: CURL,
          after: [
            "1つ目で、ブラウザの名前でもAIのクローラーの名前でも 200 が返り、別のURLへ移動していないことを確かめます。301・302で同意ページや年齢確認ページに飛ぶ場合は、上の表の「直す」に当たります。",
            "2つ目では、ページに書いてあるはずの事実（料金の「税込」、郵便番号、電話番号、営業時間など）がHTMLの中にあるかを調べます。ブラウザでは見えるのにHTMLにない場合、その部分はJavaScriptで出ています。同意のあとに出る部分か、もともとJavaScriptで出る部分かは、ブラウザの開発者ツールでJavaScriptを止めて再読み込みすると見分けられます。",
            "3つ目は、同意ツールが本文をまるごと差し替えていないかの目安です。数十文字しかなければ、本文が読めていません。4つ目は表示速度の確認で、後の節で説明します。",
            "Googleについては、Search Consoleの「URL検査」で「公開URLをテスト」し、取得されたHTMLとスクリーンショットで本文が見えるかを確かめます。curlで名乗ったユーザーエージェントは本物のクローラーではないので、IPアドレスで判定する仕組みがあると結果が変わることがあります。本物の応答はアクセスログで見ます（[CDNやWAFの確かめ方](/guide/agency-ai-crawler-blocking-audit)）。",
          ],
        },
        {
          heading: "直し方：形ごとの手順",
          list: [
            "全面の画面を帯に変える：同意ツールの表示位置を「画面下のバー」などに変えます。法律上全面が必要とお客様が判断した場合も、本文はHTMLに入れたまま、上に重ねるだけにします。",
            "別ページへの移動をやめる：同意ページや年齢確認ページにリダイレクトする作りは、同じURLの上に重ねる形に変えます。",
            "同意の後にだけ出る事実を本文にも書く：地図の下に住所・最寄り駅・駐車場、予約カレンダーの横に受付時間と予約のルール、口コミのウィジェットの近くに件数ではなく「何を評価されているか」を文章で書きます。",
            "構造化データを同意に関係なく出す：JSON-LDを同意ツールの止める対象にしたり、タグマネージャーで同意後に足したりしないようにします。サーバー側でHTMLに入れるのが確実です。",
            "同意ツールの「止めるスクリプト」の一覧を見直す：計測や広告のタグを止めるのは正しい使い方ですが、本文やFAQを出すスクリプトまで止めていないかを確かめます。",
          ],
        },
        {
          heading: "年齢確認（酒・成人向けなど）の扱い",
          paragraphs: [
            "法律で求められる年齢確認のような画面は、Googleの「煩わしいインタースティシャル」の対象外です。そのうえでGoogleは、少なくとも一部のコンテンツをインデックスできるようにすること、同意や情報を得るために別のページへリダイレクトしないこと、成人向けのコンテンツでは、Googlebotからのアクセスであることを確かめたうえで、年齢確認なしでクロールさせることを勧めています（[Google 検索セントラル](" + SRC.google + ")）。",
            "AIのクローラーについて、各社の公式文書に年齢確認の扱いは見つかりませんでした。酒のネットショップのように、本文は誰に見せても問題ないが確認の画面を出したい場合は、同じURLの上に重ねる形にして、商品名・容量・価格などの事実はHTMLに入れておくのが、Google・AIのどちらにも読める形です。成人向けのように本文を見せられない場合は、AIのクローラーに読ませない判断も含めて、お客様と決めてください。",
          ],
        },
        {
          heading: "ボットを「同意あり」として扱う設定の注意",
          paragraphs: [
            "同意ツールには、ボットにはバナーを出さない設定があります。Cookiebotは、検索エンジンのクローラーにはバナーを出さず、すべて同意した状態として扱うため、内容をすべてインデックスできると書いています（[Cookiebot](" + SRC.cookiebot + ")）。どのボットをどう見分けるかは書かれていません。ShopifyのアプリのPandectesは、初期状態ではボットも人と同じ流れで、「既知のボットにはバナーを隠し、同意ありとして扱う」設定を選べます。見分け方はユーザーエージェントだけで、偽装されたものは見分けられない場合があり、同意の記録にも残らないと書かれています（[Pandectes](" + SRC.pandectes + ")、2026年10月27日更新）。",
            "本文がHTMLにある形なら、この設定はAI検索のためにはほとんど要りません。使う場合は、次の点をお客様と確かめてください。",
          ],
          list: [
            "「同意あり」にすると、ボットのアクセスで計測や広告のタグが動き、アクセス解析の数字にボットが混ざることがあります。選べるなら「バナーを隠し、同意なしとして扱う」の方が、計測への影響が小さくなります。",
            "人とボットで本文が違う形（ボットにだけ本文を見せる）にはしないでください。見せる内容は同じで、バナーの有無だけが違う形にします。",
            "ブラウザを操作するAIエージェントがバナーを押しても、それが本人の有効な同意になるとは限らず、バナーを飛ばしたことは同意したことにならない、とCookieYesは説明しています（[CookieYes](" + SRC.cyGcm + ")、[CookieYes](" + SRC.cyAgent + ")）。エージェントのために同意の扱いを変える必要はありません。",
          ],
        },
        {
          heading: "表示速度：バナーで遅くしない",
          paragraphs: [
            "web.devの解説（[Cookieに関する通知のベストプラクティス](" + SRC.webdev + ")、2024年6月13日更新）では、Cookieの通知はレイアウトのずれ（CLS）のよくある原因で、ページの上に差し込むと本文が押し下げられるとしています。対策として、通知のスクリプトを async で、タグマネージャーではなくHTMLから直接読み込むこと、場所はふつう画面下が望ましいこと、スマートフォンで大きな文章の通知が最も大きな要素（LCP）になる場合があること、「同意する」を押したときに多くのタグが一度に動いて操作の反応（INP）が悪くなることが書かれています。",
          ],
          list: [
            "上の手順の4つ目で、同意ツールのスクリプトに async か defer が付いているか確かめる。",
            "PageSpeed Insights をシークレットウィンドウの状態（同意前）で測り、バナーによるずれがないか見る。",
            "通知の文章を短くし、詳しい説明はプライバシーポリシーのページに置く。",
          ],
        },
        {
          heading: "WordPressでの点検",
          paragraphs: [
            "日本語の WordPress.org の「cookie-consent」タグの一覧では、2026年12月12日時点で Complianz と CookieYes がそれぞれ有効インストール100万以上、GDPR Cookie Compliance が30万以上、WPConsent が20万以上、Real Cookie Banner と Cookiebot が10万以上でした（[WordPress.org](" + SRC.wpTag + ")）。プラグインごとに画面の名前は違いますが、見る場所は共通です。",
          ],
          list: [
            "表示の形：バナーの位置（画面下・上・中央の全面）と、同意するまで本文を隠す設定（「Cookieウォール」など）を使っていないか。",
            "止めるスクリプトと埋め込み：Googleマップ・YouTube・口コミ・予約のウィジェットを止めている場合、その中身の事実を本文にも書いたか。",
            "ボットの扱い：ボットへの表示の設定があるか、ある場合はどれを選んでいるか（上の節）。",
            "地域ごとの表示：EUの訪問者だけに出すなどの設定を使っている場合、日本からのアクセスとクローラーへの表示がどうなるか。",
            "読み込み方：スクリプトが同期で読み込まれていないか。キャッシュのプラグインと組み合わせたときに、初回の表示が崩れていないか。",
            "更新のあと：同意プラグインの更新で既定の表示が変わることがあるので、更新後に上のcurlをもう一度実行する。",
          ],
        },
        {
          heading: "Nurevo AEOを使う場合",
          paragraphs: [
            `無料のプラグイン[Nurevo AEO](${WP_ORG})は、構造化データ（JSON-LD）・llms.txt・AIのクローラーのルールをサーバー側で出すため、JavaScriptを実行しないクローラーにも、同意バナーの有無に関係なく読まれます。同意ツールの止める対象に入れる必要はありません。`,
            "任意のブラウザ用のタグ（tag.js）は初期状態で切ってあり、AEOには不要です。入れる場合は、公開ページで nurevo.jp からスクリプトを読み込み、フォームの構造と送信の結果を送ります（入力された値は送らない設計です）。お客様のプライバシーポリシーや外部送信の公表に載せるか、同意ツールでどう扱うかを、お客様と決めてください。",
            "無料のAEOの診断は、公開されているトップページ・/robots.txt・/llms.txt を読みます。Cookieバナーや年齢確認の形は判定しないので、この記事の手順で別に確かめてください。",
          ],
        },
        {
          heading: "お客様への報告と、保守に入れる項目",
          paragraphs: [
            `同意ツールは、プラグインの更新や担当者の設定変更で形が変わります。月額の保守に入れておくと、気づくのが早くなります（[月額サービスにする方法](/guide/agency-aeo-monthly-service)）。紹介の仕組みを使って保守と組み合わせる場合は、[パートナープログラム](${PARTNER})も参考にしてください。報告は次の形にすると、お客様に決めていただくことがはっきりします。`,
          ],
          code: REPORT,
        },
        {
          heading: "点検のチェックリスト",
          list: [
            "お客様がバナーや年齢確認を入れた理由と、決めた人を確かめた。",
            "主なページが、ブラウザの名前でもAIのクローラーの名前でも 200 で、別のURLへ移動しない。",
            "バナーや年齢確認は、同じURLの上に重ねる形になっている。",
            "料金・住所・電話・営業時間が、JavaScriptを実行しないHTMLに入っている。",
            "同意のあとにだけ出る地図・口コミ・予約の中身を、本文にも書いた。",
            "構造化データを、同意ツールやタグマネージャーで止めていない。",
            "ボットの扱いの設定を確かめ、人とボットで本文が同じになっている。",
            "Search Consoleの「公開URLをテスト」で、本文が見えている。",
            "同意ツールのスクリプトが async か defer で、バナーによるずれがない。",
            "同意プラグインの更新のあとに、同じ確認をする予定を保守に入れた。",
          ],
        },
      ],
      faqs: [
        { q: "Cookieのバナーを入れると、AI検索に出にくくなりますか？", a: "画面の一部に出る帯で、本文がHTMLにあれば、ほとんど影響しないと考えられます。困るのは、全面の同意画面で本文を隠す形、同意ページへの移動、同意のあとにだけ事実が出る形です。" },
        { q: "ChatGPTのクローラーは「同意する」を押しますか？", a: "押しません。主なAIのクローラーはJavaScriptを実行していなかったと報告されており（Vercel、2024年）、最初に受け取ったHTMLを読みます。ボタンの後ろにある内容は読めないものとして考えてください。" },
        { q: "日本の会社のサイトに、Cookieのバナーは必要ですか？", a: "総務省の資料（2026年5月、案）では、自社の情報発信や自社商品の販売のサイトは外部送信規律の対象外とされていますが、他者の情報も提供している場合や、海外の訪問者を受ける場合は別の判断が要ります。お客様と、必要に応じて専門家と決めてください。" },
        { q: "ボットにはバナーを出さない設定にしても、問題ありませんか？", a: "本文が人とボットで同じなら問題になりにくい形です。ただし「同意あり」として扱うと、ボットのアクセスで計測のタグが動くことがあります。選べるなら「同意なし」として扱う方が計測への影響は小さくなります。" },
        { q: "酒のネットショップの年齢確認は、どう作ればよいですか？", a: "同じURLの上に確認の画面を重ね、商品名・容量・価格などの事実はHTMLに入れておく形が、GoogleにもAIのクローラーにも読める形です。別の確認ページへリダイレクトする作りは避けます。" },
        { q: "Googleマップを同意ツールで止めています。住所は伝わりますか？", a: "地図の中身はもともとクローラーに読まれにくいので、地図の近くに住所・最寄り駅・駐車場を文章で書いてください。構造化データにも住所を入れておくと確実です。" },
        { q: "直せば、AIの回答に出るようになりますか？", a: "保証はできません。本文を読める形にすることは前提で、AIの回答は日や聞き方、ページに書かれている事実の量によって変わります。" },
      ],
      relatedHeading: "あわせて読みたい",
      cta: {
        heading: "お客様のサイトを、AIがどう読んでいるか確認",
        body: "無料のチェックは登録不要です。URLを入れると、構造化データ・llms.txt・AIのクローラーの扱いを確かめられます。Cookieバナーや年齢確認の形は、この記事の手順とあわせて確かめてください。",
        label: "無料でAIの読みやすさをチェック",
        href: "/check",
        secondary: { label: "パートナープログラムを見る", href: PARTNER },
      },
      footnote: "GoogleはGoogle LLC、ChatGPT・GPTBot・OAI-SearchBotはOpenAI、PerplexityはPerplexity AI、ClaudeはAnthropic、CookiebotはUsercentrics、CookieYesはCookieYes Limited、ShopifyはShopify Inc.の商標です。WordPressは WordPress Foundation の商標です。その他の名称は各社の商標です。Nurevoはこれらの企業と提携・承認の関係にありません。",
    },
    en: {
      title: "Cookie banners, age gates and AI search: an agency check | Nurevo",
      description: "A consent bar rarely stops AI search; full-page walls, consent or age redirects and facts shown only after Accept do. How to tell, with curl checks and WordPress steps.",
      h1: "Are cookie banners and age gates hiding your client's site from AI search? An agency check",
      lead: "A cookie consent banner that covers part of the screen almost never stops AI search from reading a page. The problems start with consent walls that cover the whole page, redirects to a separate consent or age-check page, and facts such as prices or the address that only appear after the visitor clicks Accept, because JavaScript adds them. The main ChatGPT and Perplexity crawlers have been reported not to run JavaScript, and they do not click buttons. This guide gives agencies a table for telling which pattern a client's site uses, curl checks, the WordPress consent-plugin settings to look at, and what to add to a care plan.",
      intro: [
        "Written 12 December 2026 (JST). For web agencies, WordPress care-plan providers and freelancers who add or maintain consent banners and age gates on client sites. What the law requires depends on the client's business and where their visitors are; this guide does not decide that. Agree it with the client and, where needed, a legal adviser.",
        "AI answers change by day and by how the question is asked. Making the content readable is a precondition for being cited, not a guarantee of appearing in AI answers.",
      ],
      sections: [
        {
          heading: "What the top articles cover, and what they miss",
          paragraphs: [
            "On 12 December 2026 we read nine English and two Japanese articles that rank for queries such as \"cookie consent banner SEO\" and \"cookie banner ChatGPT\": [CookieYes](" + SRC.cySeo + ") (11 Oct 2024), [CookieScript](" + SRC.cookieScript + ") (19 Sep 2025), [Search Engine Roundtable](" + SRC.ser + ") (16 Jan 2020), [Cookiebot's help centre](" + SRC.cookiebot + ") (updated 18 Aug 2026), [Pendium](" + SRC.pendium + ") (25 May 2026), [Pravin Kumar](" + SRC.pravin + ") (27 Oct 2026), [OneTrust](" + SRC.onetrust + ") (11 Nov 2021), brandlight and [Cookie Information](" + SRC.cookieInfo + ") (updated 6 Jul 2026), plus the Japanese edition of [WPForms](" + SRC.wpformsJa + ") (updated 7 Jul 2026) and Seahawk's Japanese URL, which served the English page. We found no Japanese article that deals directly with consent banners and AI search.",
            "Most agree that \"banners are fine for SEO\". Most are written by consent-tool vendors, and they leave out what an agency needs for a site check:",
          ],
          table: {
            head: ["Gap", "What this guide adds"],
            rows: [
              ["Only Google is discussed, not AI crawlers that do not run JavaScript", "A table that treats Google and non-rendering crawlers separately"],
              ["No mention of facts placed in content shown only after consent (maps, reviews, booking calendars)", "Steps for writing those facts into the page text"],
              ["Age gates (alcohol, adult content) are not covered", "Google's guidance (updated 8 Dec 2026) and the same-URL pattern"],
              ["No way to check, or only \"ask ChatGPT\"", "curl checks for redirects, body text and how the script loads"],
              ["Japan's external-transmission rule and why clients add banners", "The scope in the Ministry of Internal Affairs and Communications outline (26 May 2026, draft)"],
              ["No caution about treating bots as having consented", "How to choose the setting, and its effect on records and analytics"],
            ],
          },
        },
        {
          heading: "The short answer: impact by pattern",
          paragraphs: [
            "Google recommends banners rather than interstitials and, unless the law requires it, advises against interstitials that cover the whole page and against redirecting users to another page for consent or input ([Google Search Central](" + SRC.googleEn + "), updated 8 Dec 2026). Google's John Mueller has said cookie banners are fine, but an interstitial that replaces the page content means Google won't see the content ([Search Engine Roundtable](" + SRC.ser + "), 2020).",
            "The OpenAI and Perplexity crawler documents ([OpenAI](" + SRC.openaiBots + "), [Perplexity](" + SRC.perplexityBots + ")) say nothing about consent screens. The best evidence is Vercel's data showing that the main AI crawlers, including OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot and PerplexityBot, did not execute JavaScript ([Vercel](" + SRC.vercel + "), 17 Dec 2024). That gives a practical way to judge each pattern:",
          ],
          table: {
            head: ["Pattern", "Google", "AI crawlers that don't run JavaScript", "Verdict"],
            rows: [
              ["A bar at the top or bottom; the content is in the HTML behind it", "Unlikely to be a problem", "Reads the content as normal", "Fine (check speed only)"],
              ["A full-page overlay, but the content is in the HTML", "Discouraged unless legally required", "Reads the HTML content", "Ask whether a bar would do"],
              ["A full-page wall; content is added by JavaScript after Accept", "May not see the content", "Cannot read the content", "Fix"],
              ["A redirect to a separate consent or age-check URL", "Gets only that page", "Gets only that page", "Fix"],
              ["Content readable, but map, reviews or booking calendar load only after consent", "Embedded content is hard to read anyway", "Cannot read that part", "Write those facts in the text too"],
            ],
          },
          after: [
            "The last pattern is the most common. Consent tools block Google Maps, YouTube, review widgets and booking widgets until consent and show a placeholder. Blocking them is the tool's job, but on a site where the opening hours live only inside the booking calendar, or the prices only in an embedded table, AI cannot read those facts.",
          ],
        },
        {
          heading: "Why the client has a banner in the first place",
          paragraphs: [
            "For Japan's external-transmission rule under the Telecommunications Business Act, the Ministry of Internal Affairs and Communications outline ([draft outline](" + SRC.soumu + "), 26 May 2026, in Japanese) limits the rule to four kinds of service: messaging; social networks, forums, online shopping malls and similar; search; and news or other information services. It says a website a company runs to publish its own information or sell its own goods is not a telecommunications business, unless it also provides other parties' information. Where the rule does apply, the minimum is notice or publication; opt-in consent is not necessarily required. The outline encourages sites outside the rule to publish the same information anyway.",
            "Sites that serve visitors from the EU and other regions may need consent under other rules. How much a client needs is their decision, not the agency's. Settle three things with the client before the check; it makes the fix easier to choose:",
          ],
          list: [
            "Why the banner was added (Japanese disclosure, overseas visitors, ad measurement, or no clear reason).",
            "Whether a full-page screen or \"no tracking until consent\" is really needed. If it is, keep it and make the content readable underneath.",
            "Who decided, and who has to approve a change.",
          ],
        },
        {
          heading: "How to check: four steps",
          paragraphs: [
            "A normal browser remembers that you already clicked Accept, so it does not show what a first-time visitor or a crawler gets. Check in a private window and in the HTML you receive without running JavaScript.",
          ],
          code: CURL_EN,
          after: [
            "Step 1 confirms that both a browser user agent and an AI crawler user agent get 200 without being sent elsewhere. A 301 or 302 to a consent page or age-check page is a \"Fix\" in the table above.",
            "Step 2 searches the HTML for facts that must be on the page: prices, postcode, phone number, opening hours. If you see them in the browser but not in the HTML, JavaScript added them. To tell whether they come from the consent flow or from other JavaScript, turn JavaScript off in the browser's developer tools and reload.",
            "Step 3 is a rough check that the consent tool has not swapped out the whole body; a few dozen characters means the content is not readable. Step 4 is about speed, covered below.",
            "For Google, run URL Inspection in Search Console, choose Test live URL, and check that the fetched HTML and screenshot show the content. A user agent set with curl is not the real crawler, so results can differ where bot protection checks IP addresses. Confirm what the real crawlers get in the access logs ([checking CDNs and WAFs](/guide/agency-ai-crawler-blocking-audit)).",
          ],
        },
        {
          heading: "Fixes, pattern by pattern",
          list: [
            "Turn a full-page wall into a bar: set the consent tool to a bottom bar or similar. If the client decides a full-page screen is legally needed, keep the content in the HTML and only overlay it.",
            "Stop redirecting: replace redirects to a consent or age-check page with an overlay on the same URL.",
            "Write post-consent facts into the text: put the address, nearest station and parking under the map, booking hours and rules next to the calendar, and a written summary of what customers praise near the review widget.",
            "Output structured data regardless of consent: don't put JSON-LD on the consent tool's block list or inject it through a tag manager after consent. Rendering it into the HTML on the server is the reliable way.",
            "Review the consent tool's list of blocked scripts: blocking analytics and ad tags is the right use, but make sure it is not also blocking scripts that render content or FAQs.",
          ],
        },
        {
          heading: "Age gates (alcohol, adult content)",
          paragraphs: [
            "Legally required screens such as age checks are exempt from Google's intrusive-interstitial guidance. Even so, Google recommends keeping at least part of the content indexable, not redirecting requests to a separate page for consent or information, and, for adult content, verifying that a request comes from Googlebot and then letting it crawl without the age check ([Google Search Central](" + SRC.googleEn + ")).",
            "We found nothing about age gates in the AI companies' crawler documents. Where the content is fine for anyone to see but the client wants a confirmation screen, as with an online liquor shop, an overlay on the same URL with the product name, size and price in the HTML can be read by both Google and AI crawlers. Where the content cannot be shown, as with adult content, decide with the client, including the option of not letting AI crawlers read it at all.",
          ],
        },
        {
          heading: "Be careful with \"treat bots as consented\"",
          paragraphs: [
            "Some consent tools can hide the banner from bots. Cookiebot says it does not show the banner to search engine crawlers and treats them as having given full consent, so they can index all content ([Cookiebot](" + SRC.cookiebot + ")); it does not say how it identifies them. Pandectes, a Shopify app, lets bots follow the normal flow by default and offers \"Hide the banner and treat as consent given\" for known bots. It identifies bots by user agent only, may miss disguised user agents, and records nothing in the consent log ([Pandectes](" + SRC.pandectes + "), updated 27 Oct 2026).",
            "If the content is already in the HTML, AI search rarely needs this setting. If you use it, agree these points with the client:",
          ],
          list: [
            "\"Consent given\" lets analytics and ad tags fire on bot visits, which can mix bots into the analytics. Where available, \"hide the banner and treat as consent denied\" has less effect on measurement.",
            "Never serve bots different content from people. The content should be identical; only the banner differs.",
            "CookieYes explains that a click by a browser-operating AI agent is not automatically valid consent, and that skipping a banner is not accepting it ([CookieYes](" + SRC.cyGcm + "), [CookieYes](" + SRC.cyAgent + ")). There is no need to change consent handling for agents.",
          ],
        },
        {
          heading: "Speed: don't let the banner slow the page",
          paragraphs: [
            "web.dev's [cookie notice best practices](" + SRC.webdevEn + ") (updated 13 Jun 2024) call cookie notices a very common cause of layout shift (CLS) when they push content down from the top. They recommend loading the notice script async and directly from the HTML rather than through a tag manager, and say a footer position is usually preferred. They also note that a large block of text in a notice can become the largest element (LCP) on mobile, and that clicking Accept can hurt responsiveness (INP) when many tags start at once.",
          ],
          list: [
            "Use step 4 above to confirm the consent script has async or defer.",
            "Run PageSpeed Insights as a first-time visitor (before consent) and look for shifts caused by the banner.",
            "Keep the notice short and put the detail on the privacy policy page.",
          ],
        },
        {
          heading: "Checking a WordPress site",
          paragraphs: [
            "On 12 December 2026 the WordPress.org \"cookie-consent\" tag listing showed Complianz and CookieYes with more than 1 million active installations each, GDPR Cookie Compliance with 300,000+, WPConsent with 200,000+, and Real Cookie Banner and Cookiebot with 100,000+ ([WordPress.org](" + SRC.wpTag + ")). Screen names differ by plugin, but the things to check are the same:",
          ],
          list: [
            "Display: banner position (bottom, top or full-page) and whether a setting hides the content until consent (often called a cookie wall).",
            "Blocked scripts and embeds: if Google Maps, YouTube, reviews or booking widgets are blocked, the facts inside them are also written in the text.",
            "Bot handling: whether there is a setting for bots and which option is selected (see above).",
            "Region rules: if the banner shows only to EU visitors, what visitors from Japan and crawlers get.",
            "Loading: the script is not loaded synchronously, and the first view is not broken when combined with a caching plugin.",
            "After updates: plugin updates can change the default display, so run the curl checks again after each update.",
          ],
        },
        {
          heading: "If the site uses Nurevo AEO",
          paragraphs: [
            `The free [Nurevo AEO](${WP_ORG}) plugin renders structured data (JSON-LD), llms.txt and AI crawler rules on the server, so crawlers that never run JavaScript read them whether or not a consent banner is shown. There is no need to add them to the consent tool's block list.`,
            "The optional browser tag (tag.js) is off by default and not needed for AEO. If it is turned on, it loads a script from nurevo.jp on public pages and reports form structure and submission outcomes; it is designed not to send what visitors type. Decide with the client whether to list it in the privacy policy or disclosure, and how the consent tool should treat it.",
            "The free AEO check reads the public front page, /robots.txt and /llms.txt. It does not judge cookie banners or age gates, so use the steps in this guide for those.",
          ],
        },
        {
          heading: "Reporting to the client and adding it to the care plan",
          paragraphs: [
            `Consent tools change with plugin updates and with settings someone else edits. Adding the check to a monthly care plan catches changes early ([turning AEO into a monthly service](/guide/agency-aeo-monthly-service)). If you combine it with referrals, see the [partner programme](${PARTNER}). A report in this form makes clear what the client needs to decide:`,
          ],
          code: REPORT_EN,
        },
        {
          heading: "Checklist",
          list: [
            "Confirmed why the client added the banner or age gate, and who decided.",
            "Key pages return 200 to both a browser and an AI crawler user agent, without redirecting.",
            "The banner or age gate is an overlay on the same URL.",
            "Prices, address, phone and opening hours are in the HTML received without JavaScript.",
            "Facts inside maps, reviews and booking widgets shown only after consent are also in the text.",
            "Structured data is not blocked by the consent tool or added by a tag manager after consent.",
            "Bot handling has been checked, and people and bots get the same content.",
            "Search Console's live URL test shows the content.",
            "The consent script is async or defer, and the banner causes no layout shift.",
            "The same check is scheduled after consent plugin updates.",
          ],
        },
      ],
      faqs: [
        { q: "Does a cookie banner make a site less likely to appear in AI search?", a: "A bar that covers part of the screen, with the content in the HTML, should make little difference. The problems are full-page walls that hide the content, redirects to a consent page, and facts that only appear after consent." },
        { q: "Does ChatGPT's crawler click Accept?", a: "No. The main AI crawlers were reported not to run JavaScript (Vercel, 2024), and they read the HTML they first receive. Treat anything behind the button as unreadable." },
        { q: "Does a Japanese company's website need a cookie banner?", a: "The Ministry of Internal Affairs and Communications outline (May 2026, draft) says sites that publish a company's own information or sell its own goods are outside the external-transmission rule. Sites that also provide other parties' information, or serve overseas visitors, need a separate judgement. Decide with the client and, where needed, a legal adviser." },
        { q: "Is it fine to hide the banner from bots?", a: "If people and bots get the same content, it is unlikely to cause problems. Treating bots as having consented can make analytics tags fire on bot visits; where available, treating them as not consenting has less effect on measurement." },
        { q: "How should an online liquor shop build its age check?", a: "Overlay the check on the same URL and keep product names, sizes and prices in the HTML. Both Google and AI crawlers can read that. Avoid redirecting to a separate age-check page." },
        { q: "Our consent tool blocks Google Maps. Will the address still get through?", a: "Map content is hard for crawlers to read anyway, so write the address, nearest station and parking in text near the map. Including the address in structured data as well makes it more reliable." },
        { q: "Will fixing this get the site into AI answers?", a: "It cannot be guaranteed. Readable content is a precondition; AI answers vary by day, by how the question is asked and by how many facts the page states." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "See how AI reads your client's site",
        body: "The free check needs no sign-up. Enter a URL to see structured data, llms.txt and AI crawler rules. Check banners and age gates with the steps in this guide.",
        label: "Run the free AI readiness check",
        href: "/check",
        secondary: { label: "See the partner programme", href: PARTNER },
      },
      footnote: "Google is a trademark of Google LLC; ChatGPT, GPTBot and OAI-SearchBot of OpenAI; Perplexity of Perplexity AI; Claude of Anthropic; Cookiebot of Usercentrics; CookieYes of CookieYes Limited; Shopify of Shopify Inc. WordPress is a trademark of the WordPress Foundation. Other names are trademarks of their respective owners. Nurevo is not affiliated with or endorsed by these companies.",
    },
  },
};
